import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { NOISE } from '../matter';
import { ARRIVAL, flow } from './oplyw';
import type { World } from './swiaty';
import { SITE, type sun } from './slonce';

/**
 * Burza słoneczna: Słońce z lewej, Ziemia z prawej, a między nimi chmura gazu, która wybuchła na Słońcu. Odległość jest skrócona,
 * a tarcza Ziemi mniejsza niż naprawdę, żeby wszystko zmieściło się w jednym kadrze.
 */
/** Gdzie stoi Ziemia, w osiach modelu, i ile ma promienia razem z promieniem Słońca. */
export const STAGE = V(0.46, 0, 0);
const EARTH = 0.036, STAR = 0.125;

/** Co się dzieje w danym kroku pokazu. Zawsze to samo, także po cofnięciu. */
interface Act {
  /** Co ile sekund powtarza się wybuch i od której sekundy zacząć; bez tego nic nie wybucha. */
  every?: number; from?: number;
  /** Chmura zwalnia i zawisa tuż przed Ziemią. */
  short?: boolean;
  /** Skręcenie pętli, gdy nic nie wybucha: stałe albo narastające w podanym czasie. */
  twist?: number; wind?: number;
  /** Czy widać tarczę, czy działa, przekrój Ziemi, Mars zamiast Ziemi, siła zorzy. */
  shield?: number; guard?: number; cut?: number; guest?: number; aurora?: number;
  /** Jak bardzo przygasić linie, gdy ważniejsze jest coś innego. */
  faint?: number;
}
export const ACTS = {
  zwykle: { every: 14, shield: 1 },
  spokoj: { twist: 0.12 },
  skret: { wind: 7 },
  pekniecie: { every: 7.5, from: -1.4 },
  lot: { every: 8.4, from: 0.2, short: true },
  oplyw: { every: 11.5, from: 1.2 },
  tarcza: { twist: 0.3, shield: 1 },
  uderzenie: { every: 11, from: 1.6, shield: 1 },
  rdzen: { twist: 0.3, shield: 1, cut: 1, faint: 0.35 },
  zorza: { every: 11, from: 3.2, shield: 1, aurora: 1, faint: 0.72 },
  mars: { every: 10, from: 1.6, guard: 0, guest: 1 },
  calosc: { every: 12, from: 1.2, shield: 1, aurora: 0.7 },
} satisfies Record<string, Act>;
export type ActName = keyof typeof ACTS;

/** Wnętrze Ziemi odsłonięte po wycięciu klina: płaskie ściany przekroju i kula płynnego żelaza. */
function core(time: { value: number }) {
  const group = new THREE.Group();
  const paint = (geometry: THREE.BufferGeometry, fragment: string, side: THREE.Side) => {
    const m = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      side, uniforms: { uTime: time, uFade: { value: 1 } },
      vertexShader: 'varying vec3 vAt, vN, vV; void main() { vAt = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec3 vAt, vN, vV; uniform float uTime, uFade;\n${NOISE}\n${fragment}`,
    }));
    m.userData.untouchable = true;
    group.add(m);
    return m;
  };
  const wall = /* glsl */ `
    void main() {
      float r = length(vAt.xy), f = noise3(vec3(vAt.xy * 9.0, 1.0)) + 0.5 * noise3(vec3(vAt.xy * 23.0, 4.0));
      vec3 c = mix(vec3(0.62, 0.15, 0.03), vec3(0.2, 0.055, 0.03), smoothstep(0.55, 0.93, r)) * (1.0 + 0.16 * f);
      c *= 1.0 - 0.25 * smoothstep(0.012, 0.0, abs(r - 0.895));
      c = mix(c, vec3(0.16, 0.13, 0.11), smoothstep(0.972, 0.982, r));
      c += vec3(1.0, 0.3, 0.05) * 0.42 * exp(-max(0.0, r - 0.546) * 10.0);
      gl_FragColor = vec4(c, uFade);
    }`;
  const faces = [0, 1].map(() => paint(new THREE.CircleGeometry(0.997, 96, -Math.PI / 2, Math.PI), wall, THREE.DoubleSide));
  // Płynne żelazo unosi się i opada w wirach ustawionych wzdłuż osi.
  paint(new THREE.SphereGeometry(0.546, 96, 64), /* glsl */ `
    void main() {
      vec3 n = normalize(vAt);
      float a = uTime * 0.06, c = cos(a), s = sin(a);
      vec3 q = vec3(n.x * c - n.z * s, n.y * 0.55, n.x * s + n.z * c);
      vec3 w = vec3(noise3(q * 3.0 + vec3(0.0, uTime * 0.12, 0.0)), noise3(q * 3.0 + 9.0), noise3(q * 3.0 + vec3(17.0, -uTime * 0.1, 0.0)));
      float f = noise3(q * 4.6 + 1.7 * w) + 0.5 * noise3(q * 10.0 + 2.6 * w + uTime * 0.05), vein = pow(max(0.0, 1.0 - abs(noise3(q * 5.0 + 2.2 * w))), 5.0);
      float mu = max(0.0, dot(normalize(vN), normalize(vV)));
      vec3 col = mix(vec3(0.5, 0.06, 0.006), vec3(1.0, 0.33, 0.045), smoothstep(-0.55, 0.65, f));
      col = mix(col, vec3(1.0, 0.62, 0.22), 0.7 * vein);
      gl_FragColor = vec4(col * (0.16 + 0.95 * mu), uFade);
    }`, THREE.FrontSide);
  return { group, faces };
}

export function storm(star: ReturnType<typeof sun>, earth: World, time: { value: number }, force: { value: number }) {
  const site = SITE.clone().multiplyScalar(STAR).sub(STAGE).divideScalar(EARTH);
  const stream = flow(site, time);
  stream.group.position.copy(STAGE);
  stream.group.scale.setScalar(EARTH);
  let act: ActName = 'zwykle', began = 0, cut = 0, guest = 0, aurora = 0, shield = 0, guard = 1, faint = 0;
  const inner = core(time);
  earth.planet.holder.add(fading(inner.group, () => (cut > 0.01 ? 1 : 0)));
  const u = earth.planet.mesh.material.uniforms, a = u.uCutA.value as THREE.Vector3, b = u.uCutB.value as THREE.Vector3;
  const turnOf = (angle: number, out: THREE.Vector3) => out.set(Math.cos(angle), 0, -Math.sin(angle));
  const step = THREE.MathUtils.smoothstep;
  return {
    group: stream.group, stream,
    core: mark(inner.group, turnOf(earth.front, V(0, 0, 0)).multiplyScalar(0.5).setY(0.12)),
    get guest() { return guest; },
    play(name: ActName) { act = name; began = time.value; },
    /** Przy wejściu w to miejsce wszystko jest od razu na swoim miejscu, także gdy ruch jest zatrzymany. */
    settle() { const o: Act = ACTS[act]; shield = o.shield ?? 0; guard = o.guard ?? 1; cut = o.cut ?? 0; guest = o.guest ?? 0; faint = o.faint ?? 0; },
    /** `scene`: jesteśmy w miejscu, w którym widać także Ziemię; na samym Słońcu tarczy nie rysujemy. `calm`: Słońce ma tylko świecić. */
    tick(t: number, dt: number, scene: boolean, calm = false) {
      const o: Act = ACTS[calm ? 'spokoj' : act], ease = (now: number, to: number, rate: number) => (Math.abs(to - now) < 0.002 ? to : now + (to - now) * (1 - Math.exp(-dt * rate)));
      let c = -9;
      if (o.every) { c = t - began + (o.from ?? 0); if (c >= o.every) c = (c % o.every); }
      // --- pętle: skręcają się przed wybuchem, a po nim zostają niskie i rozżarzone ---
      const m = star.main, since = c < 0 ? 99 : c, before = o.every ? (c < 0 ? -c : o.every - c) : 99;
      m.twist.value = o.wind ? step(t - began, 0.3, o.wind) * (1 + 0.02 * Math.sin(t * 17)) : o.every ? 0.15 + 0.85 * step(5 - before, 0, 4.9) * (since > 0.3 ? 1 : 1 - since / 0.3) : (o.twist ?? 0.15);
      m.snap.value = since < 0.3 ? since / 0.3 : 1 - step(since, 2.5, 6.5);
      if (!o.every) m.snap.value = 0;
      m.heat.value = Math.exp(-since / 1.9) + 0.16 * m.twist.value;
      star.blast.power.value = since > 20 ? 0 : step(since, 0, 0.14) * (Math.exp(-since / 0.5) + 0.22 * Math.exp(-since / 2.4));
      // --- chmura ---
      const life = o.short ? 1 - step(c, 7.4, 8.2) : 1, stop = 3.35;
      stream.clock.value = c > 0 && life > 0.01 ? (o.short && c > stop ? stop + 0.62 * (1 - Math.exp(-(c - stop) / 0.62)) : c) : -1;
      stream.dim.value = life;
      stream.press.value = o.every && (o.guard ?? 1) > 0 ? step(c, ARRIVAL - 0.7, ARRIVAL + 0.8) * (1 - step(c, ARRIVAL + 2.4, ARRIVAL + 5.6)) : 0;
      // --- tarcza, przekrój, Mars i zorza dochodzą do swoich wartości powoli ---
      shield = scene ? ease(shield, o.shield ?? 0, 1.3) : 0;
      guard = ease(guard, o.guard ?? 1, 4);
      cut = scene ? ease(cut, o.cut ?? 0, 2.2) : 0;
      faint = scene ? ease(faint, o.faint ?? 0, 2) : 0;
      stream.faint.value = faint;
      stream.open.value = cut;
      guest = scene ? ease(guest, o.guest ?? 0, 2.4) : 0;
      const hit = o.every ? step(c, ARRIVAL + 0.2, ARRIVAL + 2) * (1 - step(c, ARRIVAL + 5, o.every)) : 0;
      aurora = ease(aurora, scene ? Math.max((o.aurora ?? 0) * 0.6, hit * (o.aurora ?? 0.6)) : 0, 1.6);
      force.value = aurora;
      stream.show.value = shield;
      stream.guard.value = guard;
      stream.strip.value = guest * (1 - step(guard, 0, 0.5)) * (0.45 + 0.55 * step(c, ARRIVAL - 0.4, ARRIVAL + 1));
      // --- wycięty klin otwiera się w stronę widza ---
      const open = cut * 0.9, turn = earth.planet.spin.rotation.y;
      u.uCut.value = cut;
      turnOf(earth.front - open - turn + Math.PI / 2, a);
      turnOf(earth.front + open - turn - Math.PI / 2, b);
      inner.faces[0].rotation.y = earth.front - open;
      inner.faces[1].rotation.y = earth.front + open;
    },
  };
}
