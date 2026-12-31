import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { bend } from '../mesh';
import { ring, sign, WARM } from '../znaki';
import { facing, type Film } from './pokaz';

/**
 * Skąd jest nasz atom: ołówek stawia na kartce kropkę, a potem oglądamy ją coraz bliżej, aż widać pojedyncze atomy ułożone
 * w sześciokąty. Kartka, kropka i daleki arkusz atomów to jeden rysunek: każdy szczegół pojawia się, gdy jest większy od piksela.
 */
/** Odległość sąsiednich atomów w graficie: 142 pm, w jednostkach modelu po 150 pm. */
const BOND = 142 / 150;
/** Ile jednostek modelu ma milimetr: najpierw w kadrze jest 6 cm kartki, na końcu kilka atomów, 50 milionów razy bliżej. */
const TIMES = 5e7, NEAR = 1e9 / 150, FAR = NEAR / TIMES;
/** Promień kropki w milimetrach. */
const DOT = 0.35;

/** Atomy grafitu wokół naszego, który jest w zerze; arkusz leży poziomo. */
function honeycomb(reach: number): THREE.Vector3[] {
  const list: THREE.Vector3[] = [], n = Math.ceil(reach / BOND);
  for (let j = -n; j <= n; j++) for (let i = -2 * n; i <= 2 * n; i++) for (const b of [0, 1]) {
    const p = V((i + j / 2) * Math.sqrt(3) * BOND, 0, -(j * 1.5 + b) * BOND);
    if (p.length() < reach) list.push(p);
  }
  return list.sort((a, b) => a.length() - b.length());
}

/** Kropki naszego atomu i ich wielkość na ekranie: z tych samych kropek są wszystkie inne atomy. */
export interface Dust { places: Float32Array; size: THREE.IUniform }
const EACH = 420;

/**
 * Inne atomy: miękka chmura, jasny środek i kropki, jak w naszym, tylko mniej. `spread` rozsuwa cały arkusz, gdy się do niego zbliżamy;
 * kropki, każda wielkości `grain`, dostaje pierwszych `dotted` atomów z listy.
 */
function crumbs(list: { at: THREE.Vector3; size?: number; tint?: string }[], dust: Dust, grain: number, spread = { value: 1 }, dotted = list.length) {
  const quad = new THREE.PlaneGeometry(2, 2), c = new THREE.Color(), group = new THREE.Group();
  const spot = new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(({ at, size }) => [at.x, at.y, at.z, size ?? 0.66])), 4);
  const tint = new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(({ tint: t }) => c.set(t ?? '#2f9fc4').toArray())), 3);
  const copies = (position: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, index: THREE.BufferAttribute | null, count: number) => {
    const g = new THREE.InstancedBufferGeometry();
    g.setIndex(index);
    for (const [name, a] of [['position', position], ['spot', spot], ['tint', tint]] as const) g.setAttribute(name, a);
    g.instanceCount = count;
    return g;
  };
  const head = 'attribute vec4 spot; attribute vec3 tint; uniform float uSpread; varying vec3 vTint;';
  const cloud = veil(copies(quad.attributes.position, quad.index, list.length), {
    add: true, uniforms: { uSpread: spread },
    vertex: /* glsl */ `
      ${head}
      varying vec2 vP;
      void main() {
        vP = position.xy; vTint = tint;
        vec4 mv = modelViewMatrix * vec4(spot.xyz * uSpread, 1.0);
        mv.xy += position.xy * spot.w * uSpread * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP; varying vec3 vTint;
      uniform float uFade;
      void main() {
        float d = dot(vP, vP);
        if (d > 1.0) discard;
        gl_FragColor = vec4(vTint * (1.0 - d) * (1.0 - d) * 0.5 + vec3(1.0, 0.8, 0.56) * exp(-d * 90.0) * 1.3, uFade);
      }`,
  });
  const dots = new THREE.Points(copies(new THREE.BufferAttribute(dust.places.slice(0, EACH * 3), 3), null, dotted), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uSpread: spread, uSize: dust.size, uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      ${head}
      uniform float uSize;
      varying float vLight;
      void main() {
        // Każdy atom jest obrócony inaczej, żeby nie było widać powtórzeń.
        float a = fract(sin(dot(spot.xyz, vec3(12.99, 78.23, 37.72))) * 43758.5) * 6.2831853, r = length(position), full = smoothstep(0.5, 0.95, uSpread);
        vec3 p = vec3(cos(a) * position.x - sin(a) * position.z, position.y, sin(a) * position.x + cos(a) * position.z);
        vec4 mv = modelViewMatrix * vec4((spot.xyz + p * spot.w * 1.05) * uSpread, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * ${grain} / max(1e-6, -mv.z), 1.5, 12.0);
        vTint = mix(tint, vec3(1.0), 0.45);
        vLight = 0.75 * full * smoothstep(1.05, 0.7, r);
      }`,
    fragmentShader: 'varying vec3 vTint; varying float vLight; uniform float uFade; void main() { gl_FragColor = vec4(vTint, max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0) * vLight * uFade); }',
  }));
  for (const o of [cloud, dots]) o.frustumCulled = false;
  dots.userData.untouchable = true;
  group.add(cloud, dots);
  return group;
}

/** Zwykły ołówek w milimetrach, rysikiem w zerze i wzdłuż osi Y. */
function pencil() {
  const long = 80, g = bend(new THREE.CylinderGeometry(1, 1, long, 72, 150, true).translate(0, long / 2, 0), (p) => {
    // Rzędy siatki są gęste przy rysiku, a rzadkie na prostym końcu.
    const y = 0.004 + (p.y * p.y) / long, a = Math.atan2(p.z, p.x), r = Math.min(3.4 / Math.cos(((a + 7) % (Math.PI / 3)) - Math.PI / 6), Math.min(0.24, Math.sqrt(0.5 * y)) + y * 0.2);
    p.set(Math.cos(a) * r, y, Math.sin(a) * r);
  });
  const m = matter({
    color: '#ffffff', roughness: 0.42,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      float a = atan(p.z, p.x) + 7.0, side = 3.4 / cos(mod(a, 1.0471976) - 0.5235988), cone = 0.24 + p.y * 0.2;
      float grain = noise3(vec3(cos(a) * 9.0, p.y * 0.35, sin(a) * 9.0));
      vec3 wood = vec3(0.68, 0.44, 0.24) * (1.0 + 0.13 * grain), paint = vec3(0.86, 0.42, 0.05), lead = vec3(0.055, 0.058, 0.066) * (1.0 + 0.5 * grain);
      wood = mix(lead, wood, smoothstep(-px, px, p.y - 4.6 - 0.25 * sin(a * 3.0)));
      return mix(wood, paint, smoothstep(-px, px, cone - side));
    }`,
  });
  return new THREE.Mesh(g, m);
}

/** Kartka w świetle lampy, kropka i to, co widać w niej z coraz bliższa. */
const PAPER = /* glsl */ `
  varying vec2 vQ;
  uniform float uScale, uDot, uTip, uFade;
  uniform vec2 uLean;
  uniform float uRise;
  float triangle(vec2 p) {
    vec2 c = vec2(p.x / 1.7320508 - p.y / 3.0, p.y / 1.5), i = floor(c);
    float best = 9.0;
    for (int k = 0; k < 4; k++) {
      vec2 n = i + vec2(k & 1, k >> 1), q = p - vec2((n.x + n.y * 0.5) * 1.7320508, n.y * 1.5);
      best = min(best, dot(q, q));
    }
    return best;
  }
  void main() {
    float level = log2(uScale), base = floor(level), grain = 0.0, px = max(length(dFdx(vQ)), length(dFdy(vQ)));
    // Włókna papieru i płatki grafitu: zawsze te warstwy, które w tej skali mają rozmiar od ułamka do kilku jednostek.
    for (int i = 0; i < 6; i++) {
      float n = base + float(i), f = exp2(n - level), w = sin(3.1415927 * clamp((n - level + 1.0) / 6.0, 0.0, 1.0)), turn = n * 2.4;
      // Każda warstwa jest obrócona, więc nie widać kratki, na której liczy się szum.
      grain += w * w * (1.0 - smoothstep(0.25, 0.8, px * f * 3.2)) * noise3(vec3(mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vQ * f * 3.2, n * 5.31));
    }
    vec2 p = vQ / uScale;
    float r = length(p), pool = exp(-dot(vQ, vQ) * 0.075);
    // Cień ołówka: smuga, która zaczyna się pod rysikiem i mięknie tam, gdzie ołówek jest wyżej.
    vec2 q = p - vec2(0.5, -0.12) * uTip, way = normalize(uLean + vec2(0.5, -0.12) * uRise);
    float run = dot(q, way), off = abs(dot(q, vec2(-way.y, way.x))), high = uTip + max(0.0, run) * 0.7;
    float shade = smoothstep(-0.4 - 0.5 * high, 0.6 + 0.3 * high, run) * smoothstep(min(3.4, 0.3 + max(0.0, run) * 0.16) + 0.25 * high, 0.0, off);
    vec3 paper = vec3(0.46, 0.415, 0.345) * (1.0 + 0.085 * grain) * (1.0 - 0.62 * shade / (1.0 + 0.05 * high)) * pool;
    float edge = uDot * (1.0 + 0.16 * noise3(vec3(p * 9.0, 2.0))), soft = 0.12 * uDot + px / uScale;
    float mark = uDot > 0.0 ? smoothstep(edge + soft, edge - soft, r + 0.018 * grain) : 0.0;
    vec3 lead = vec3(0.05, 0.055, 0.065) * (1.0 + 0.9 * grain + 0.8 * max(0.0, grain) * max(0.0, grain));
    vec3 col = mix(paper, max(vec3(0.004), lead), mark);
    // Arkusz atomów widziany z daleka.
    float bond = uScale / ${(NEAR / BOND).toFixed(1)}, seen = smoothstep(2.0, 9.0, bond / px);
    vec2 h = vQ / max(bond, 1e-9);
    float d = seen > 0.0 ? min(triangle(h), triangle(h - vec2(0.0, 1.0))) : 1.0;
    col = mix(col, vec3(0.05, 0.3, 0.42) * smoothstep(0.36, 0.0, d) + vec3(0.9, 0.75, 0.55) * exp(-d * 34.0), seen);
    gl_FragColor = vec4(col, uFade * smoothstep(0.34, 0.12, bond) * smoothstep(0.02, 0.3, pool));
  }`;

export function sheet(dust: Dust, film: Film) {
  const group = new THREE.Group(), scale = { value: FAR }, dot = { value: DOT }, tip = { value: 0 }, spread = { value: 1 }, lean = V(0.78, 0.52, -0.36).normalize();
  const plane = veil(new THREE.PlaneGeometry(26, 26).rotateX(-Math.PI / 2), {
    uniforms: { uScale: scale, uDot: dot, uTip: tip, uLean: { value: new THREE.Vector2(lean.x, -lean.z) }, uRise: { value: lean.y } },
    vertex: 'varying vec2 vQ; void main() { vQ = vec2(position.x, -position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragment: PAPER,
  });
  plane.renderOrder = -2;
  const smooth = THREE.MathUtils.smoothstep, seen = { pen: 0, near: 0, ring: 0 };
  const pen = fading(pencil(), () => seen.pen), near = fading(crumbs(honeycomb(24).map((at) => ({ at })), dust, 0.0125, spread, 180), () => seen.near), circle = fading(ring(1, WARM, { value: 0 }, { over: true }), () => seen.ring);
  pen.quaternion.setFromUnitVectors(V(0, 1, 0), lean);
  pen.userData.untouchable = true;
  group.add(plane, pen, near, circle);
  // Kreski dopisków kończą się na kółku, więc nie zasłaniają tego, co jest w środku.
  const left = mark(group, V(0, 0, 0)), right = mark(group, V(0, 0, 0));
  return {
    group, left, right,
    /** Ile razy bliżej jesteśmy niż na początku. */
    times: () => scale.value / FAR,
    tick() {
      if (film.act !== 'kropka' && film.act !== 'okruszki') return;
      // Najpierw, gdy kamera stanie, ołówek stawia kropkę i unosi się, a w następnym kroku lecimy w głąb kropki.
      const down = film.act === 'kropka' ? film.sec - 0.6 : 9, dive = film.act === 'kropka' ? 0 : film.sec, u = smooth(dive, 0.1, 4.4), deep = u > 0.5;
      const high = 16 * (1 - smooth(down, 0, 1)) + 5 * smooth(down, 1.7, 3) + 60 * smooth(dive, 0, 1.6);
      scale.value = FAR * TIMES ** u;
      spread.value = scale.value / NEAR;
      dot.value = DOT * smooth(down, 1, 1.5);
      tip.value = high;
      pen.position.copy(lean).setY(1).multiplyScalar(high * scale.value);
      pen.scale.setScalar(scale.value);
      seen.pen = scale.value < FAR * 6 ? 1 : 0;
      seen.near = smooth(spread.value, 0.16, 0.34);
      // Kółko pokazuje najpierw kropkę, a na końcu ten jeden atom, który obejrzymy.
      seen.ring = deep ? smooth(dive, 4.3, 4.9) : smooth(down, 2, 2.6) * (1 - smooth(dive, 0, 0.5));
      const r = circle.material.uniforms.uR.value = deep ? 0.6 : 0.16;
      left.position.set(-0.94, 0, 0.14).multiplyScalar(r);
      right.position.set(0.94, 0, -0.14).multiplyScalar(r);
    },
  };
}

/**
 * Ołówek, powietrze, woda i złoto obok siebie. Odległości atomów są prawdziwe, a liczba w środku mówi, ile protonów ma jądro.
 * Nasz atom to róg sześciokąta z ołówka.
 */
export function everywhere(dust: Dust) {
  const group = new THREE.Group(), list: { at: THREE.Vector3; size: number; tint: string }[] = [];
  const atom = (count: number, x: number, y: number, size: number, tint: string, high = 0.34) => {
    const at = facing(x, y), s = sign(String(count), high, { plate: '#ff9a4d', over: true });
    list.push({ at, size, tint });
    s.position.copy(at);
    group.add(s);
  };
  for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * (i - 0.5); atom(6, (Math.cos(a) - Math.cos(Math.PI / 6)) * BOND, (Math.sin(a) + 0.5) * BOND, 0.7, '#2f9fc4'); }
  for (const [x, y] of [[-0.5, 0], [0.5, 0], [0, 0.866]]) atom(79, 2.85 + x * 1.92, 0.1 + y * 1.92, 1.05, '#b87c1f', 0.36);
  for (const x of [-0.5, 0.5]) atom(7, -0.8 + x * 0.73, -2.2, 0.66, '#5b86e0');
  atom(8, 2.75, -2, 0.7, '#3f8fd8');
  for (const s of [-1, 1]) atom(1, 2.75 + s * 0.51, -2.4, 0.46, '#9db9cc', 0.26);
  group.add(crumbs(list, dust, 0.022));
  // Kreski dopisków kończą się na brzegu chmury, a nie na liczbie.
  const spot = (x: number, y: number) => mark(group, facing(x, y));
  return { group, center: spot(1.24, 0), pencil: spot(-2, 1.05), air: spot(-1.55, -2.15), water: spot(3.56, -2.22), gold: spot(4.42, 0.15) };
}
