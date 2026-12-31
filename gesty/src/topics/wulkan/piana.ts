import * as THREE from 'three';
import { fading, rng } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { type Dials, f, HEAT, noiseTexture, once, PIPE, pipe, SHAPES, soften, TEXNOISE } from './wspolne';

/**
 * Komin w powiększeniu, tylko do pokazu: szeroka rura rozcięta razem ze skałami, a w niej bąble, które rosną z wysokością.
 * Magma przyspiesza ku górze, bo rosnące bąble ją rozpychają, więc każdy bąbel ma tam też więcej miejsca.
 */
const H = PIPE.top - PIPE.low, FAST = 3, K = Math.log(FAST), TOP = pipe(0.25), TAU = Math.PI * 2;
/** Na jakiej części wysokości jest coś, co przebyło już część `w` drogi liczonej w czasie. */
export const rise = (w: number) => -Math.log(1 - w * (1 - 1 / FAST)) / K;
/** Jaką część tej drogi magma zwykle przebywa w sekundę. */
export const PACE = 0.11;
/** Rozmiar bąbla na danej wysokości względem największego. */
export const swell = (u: number) => 0.045 + 0.955 * u ** 1.8;

interface Gas { x: number; z: number; at: number; size: number; born: number }
/** Bąble rozstawione dla samej góry, gdzie są największe: najpierw duże, potem coraz drobniejsze w lukach. Niżej tym bardziej się nie zderzą. */
function pack(): Gas[] {
  const r = rng(52), out: Gas[] = [], long = (H * (FAST - 1)) / K / TOP;
  for (const [size, tries] of [[0.5, 400], [0.36, 900], [0.23, 2400], [0.13, 4200]]) for (let i = 0; i < tries; i++) {
    const s = size * (0.84 + 0.32 * r()), a = r() * TAU, d = Math.sqrt(r()) * (0.98 - s), x = Math.sin(a) * d, z = Math.cos(a) * d, at = r();
    const free = out.every((q) => {
      const far = Math.abs(q.at - at) * long, dy = Math.min(far, long - far), least = q.size + s + 0.015;
      return dy > least || (q.x - x) ** 2 + (q.z - z) ** 2 + dy * dy > least * least;
    });
    // Głęboko pęcherzyków prawie nie ma; po drodze rodzą się następne.
    if (free) out.push({ x, z, at, size: s, born: size > 0.3 ? r() * 0.16 : r() * 0.6 });
  }
  return out;
}

/** Bąble gazu: kółka zawsze przodem do widza, cieniowane jak kule. `balls` to położenia i promienie. */
export function gasBalls(count: number, dim = { value: 0 }) {
  const g = new THREE.InstancedBufferGeometry(), balls = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.setAttribute('ball', balls);
  g.instanceCount = count;
  const mesh = veil(g, {
    uniforms: { uDim: dim },
    vertex: /* glsl */ `
      attribute vec4 ball;
      varying vec2 vP;
      void main() {
        float size = length(modelMatrix[0].xyz);
        vec4 mv = modelViewMatrix * vec4(ball.xyz, 1.0);
        vP = position.xy;
        mv.xy += position.xy * ball.w * size;
        gl_Position = projectionMatrix * mv;
        // Kółko z tyłu rury nie może wejść w jej ścianę ani w ścianę krateru: na czas porównania głębi stoi w osi komina.
        vec4 front = projectionMatrix * (mv + vec4(0.0, 0.0, max(0.0, -ball.z) * size, 0.0));
        gl_Position.z = front.z / front.w * gl_Position.w;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP;
      uniform float uFade, uDim;
      void main() {
        float d = length(vP), px = fwidth(d);
        if (d > 1.0) discard;
        vec3 n = vec3(vP, sqrt(max(0.0, 1.0 - d * d)));
        // Środek prześwituje, brzeg jest jasny, a pod nim biegnie ciemniejszy pierścień. Drobne bąble to po prostu jasne kropki.
        float ring = smoothstep(0.80, 0.93, d), dark = smoothstep(0.45, 0.8, d) * (1.0 - ring), small = smoothstep(0.12, 0.35, px);
        float spot = smoothstep(0.93, 0.975, dot(n, normalize(vec3(-0.5, 0.62, 0.62)))), low = smoothstep(0.55, 1.0, dot(n, normalize(vec3(0.45, -0.72, 0.45))));
        vec3 c = mix(vec3(0.98, 0.72, 0.42), vec3(0.42, 0.11, 0.03), dark * 0.85) + ring * vec3(0.55, 0.62, 0.55) + spot * vec3(0.7) + low * vec3(0.2, 0.14, 0.07);
        float a = 0.2 + 0.28 * dark + 0.5 * ring + 0.6 * spot + 0.2 * low;
        gl_FragColor = vec4(mix(c, vec3(1.0, 0.88, 0.68), small) * (1.0 - 0.3 * uDim), clamp(mix(a, 0.95, small), 0.0, 1.0) * smoothstep(1.0, 1.0 - max(0.04, 1.5 * px), d) * uFade);
      }`,
  });
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  return { mesh, balls };
}

export function foam(eye: THREE.IUniform<THREE.Vector3>, dials: Dials) {
  const group = fading(new THREE.Group(), (l) => (dials.uWide.value > 0 && l < 1.9 ? 1 : 0));
  const uRun = { value: 0 }, uCool = { value: 0 };

  // --- rura: tylna ściana, a na niej żar stopu, przez który patrzymy ---
  const line = Array.from({ length: 121 }, (_, i) => new THREE.Vector2(1, PIPE.low + H * (i / 120)));
  const tube = new THREE.Mesh(new THREE.LatheGeometry(line, 64), matter({
    color: '#000000', roughness: 1, env: 0, side: THREE.BackSide, uniforms: { uEye: eye, uN: { value: noiseTexture() }, uRun, uCool, uWide: dials.uWide, uAge: dials.uAge },
    head: `${TEXNOISE}${HEAT}${SHAPES}
      /** Droga magmy do tej wysokości liczona w czasie: faktura jedzie razem z bąblami. */
      float way(float y) { return (1.0 - exp(${f(-K / H)} * (y - ${f(PIPE.low)}))) * ${f(1 / (1 - 1 / FAST))}; }`,
    move: 'vec3 move(vec3 p) { float k = pipe(p.y, uWide) - 1.0; return vec3(p.x * k, 0.0, p.z * k); }',
    keep: 'float keep(vec3 p) { return once(0.02, uAge) - p.y; }',
    shine: /* glsl */ `vec3 shine(vec3 p, vec3 c) {
      float R = pipe(p.y, uWide);
      vec3 at = vec3(p.x * R, p.y, p.z * R), v = normalize(uEye - at), sum = vec3(0.0);
      // Pośrodku patrzymy przez najgrubszą warstwę magmy, więc tam świeci najmocniej.
      float thick = 2.0 * max(0.0, -dot(vec3(p.x, 0.0, p.z), v)), clear = 1.0;
      for (int i = 0; i < 4; i++) {
        vec3 q = at + v * R * thick * (0.9 - 0.25 * float(i));
        float n = tfbm(vec3(q.x * 34.0, (way(q.y) - uRun) * 26.0, q.z * 34.0), 3), a = 0.16 + 0.34 * smoothstep(-0.35, 0.5, n);
        sum += clear * a * heat(985.0 + 210.0 * n - 200.0 * uCool);
        clear *= 1.0 - a;
      }
      return (sum + clear * heat(880.0 - 160.0 * uCool)) * (0.35 + 0.65 * smoothstep(0.0, 1.1, thick));
    }`,
  }));
  tube.name = 'komin w powiększeniu';
  tube.frustumCulled = false;
  soften(tube.material as THREE.Material, -0.5, -0.484);

  const gas = pack(), { mesh: bubbles, balls } = gasBalls(gas.length + 1, uCool);
  bubbles.name = 'bąble w kominie';
  group.add(tube, bubbles);

  const put = (i: number, x: number, u: number, z: number, size: number) => {
    const y = PIPE.low + H * u, w = dials.uWide.value, R = PIPE.narrow + (pipe(y) - PIPE.narrow) * w;
    balls.setXYZW(i, x * R, y, z * R, size * TOP * w);
  };
  return {
    group, uCool,
    /** `run`: ile razy magma przeszła już cały komin; `grown`: rozmiar bąbli względem zwykłego; `hero`: gdzie jest bąbel, za którym idziemy; `lid`: dokąd sięgają bąble. */
    tick(run: number, { grown = 1, hero = -1, lid = 1 }: { grown?: number; hero?: number; lid?: number }) {
      uRun.value = run;
      const top = once(0.02, dials.uAge.value);
      gas.forEach((q, i) => {
        const w = (((q.at + run) % 1) + 1) % 1, u = rise(w), life = PIPE.low + H * u * lid > top ? 0 : Math.max(0, Math.min(1, (u - q.born) * 9, (1 - u) * 60));
        put(i, q.x, u * lid, q.z, life * Math.max(0.014, q.size * swell(u) * grown));
      });
      put(gas.length, 0, Math.max(0, hero), 0.55, hero < 0 ? 0 : 0.54 * swell(hero));
      balls.needsUpdate = true;
    },
  };
}
