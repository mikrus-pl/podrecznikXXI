import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { copies, type Copy, noise, pipe, weld } from '../mesh';
import { ring, stream, WARM } from '../znaki';
import { seen } from './drzewo';
import { dusk } from './okolica';
import type { Act } from './pokaz';

/**
 * Dno oka z bliska i jeden pręcik. 1 jednostka = ok. 15 µm, światło biegnie w stronę +X, cięcie leży w z = 0.
 * Kolejność warstw jest prawdziwa: światło najpierw mija przewody i komórki pośrednie, a dopiero na końcu trafia w czujniki.
 */
type Vec = THREE.Vector3;
const PAINT = { rod: '#b05fae', rodBody: '#e2b4d2', core: '#7d5aa8', fibre: '#d9b9cf', middle: '#3fa7a0', send: '#e0a545', dark: '#33180f' };
export const HERO = { from: 17.8, to: 23.2, r: 0.4 };
const DISCS = 46;
/** Który pośrednik i który nadawca leżą na drodze z pokazu. */
const MIDWAY = -2, SENDER = -1;
const { min, max } = Math;
const ease = (x: number) => { const t = min(1, max(0, x)); return t * t * (3 - 2 * t); };

/** Bryła obrotowa wokół osi X z barwą zależną od miejsca. */
function spun(profile: [number, number, string][], round: number, close = 3): THREE.BufferGeometry {
  const c = new THREE.CatmullRomCurve3(profile.map(([x, r]) => V(x, r, 0)), false, 'centripetal'), n = profile.length * close, pts = c.getPoints(n);
  const pos: number[] = [], col: number[] = [], idx: number[] = [], a = new THREE.Color(), b = new THREE.Color(), row = round + 1;
  pts.forEach((p, i) => {
    const f = (i / n) * (profile.length - 1), k = min(profile.length - 2, Math.floor(f));
    a.set(profile[k][2]).lerp(b.set(profile[k + 1][2]), f - k);
    for (let j = 0; j <= round; j++) { const t = (j / round) * Math.PI * 2, r = max(0.0001, p.y); pos.push(p.x, Math.cos(t) * r, Math.sin(t) * r); col.push(a.r, a.g, a.b); }
  });
  for (let i = 0; i < n; i++) for (let j = 0; j < round; j++) { const q = i * row + j, w = q + row; idx.push(q, q + 1, w, q + 1, w + 1, w); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const rodShape = (nucleus: number, round: number) => spun([
  [10.7, 0.02, PAINT.fibre], [10.85, 0.3, PAINT.fibre], [11.3, 0.3, PAINT.fibre], [11.6, 0.1, PAINT.fibre], [nucleus - 0.75, 0.11, PAINT.fibre], [nucleus - 0.42, 0.36, PAINT.core], [nucleus, 0.45, PAINT.core], [nucleus + 0.42, 0.36, PAINT.core],
  [nucleus + 0.75, 0.13, PAINT.fibre], [14.95, 0.14, PAINT.fibre], [15.25, 0.35, PAINT.rodBody], [16.2, 0.39, PAINT.rodBody], [17.15, 0.36, PAINT.rodBody], [17.42, 0.13, PAINT.rodBody], [17.68, 0.13, PAINT.rod],
  [17.85, 0.37, PAINT.rod], [19, 0.4, PAINT.rod], [22.6, 0.4, PAINT.rod], [23.05, 0.33, PAINT.rod], [23.2, 0.02, PAINT.rod],
], round);
const coneShape = (round: number) => spun([
  [10.4, 0.02, '#ffffff'], [10.6, 0.46, '#ffffff'], [11.2, 0.42, '#ffffff'], [11.6, 0.14, '#ffffff'], [13.4, 0.15, '#ffffff'], [13.8, 0.45, '#8a7a9a'], [14.2, 0.52, '#8a7a9a'], [14.6, 0.44, '#8a7a9a'], [14.95, 0.36, '#ffffff'],
  [15.7, 0.6, '#ffffff'], [16.8, 0.6, '#ffffff'], [17.4, 0.4, '#ffffff'], [17.6, 0.24, '#ffffff'], [17.8, 0.38, '#ffffff'], [19, 0.3, '#ffffff'], [20.4, 0.19, '#ffffff'], [21, 0.02, '#ffffff'],
], round);

/** Blask wiadomości: fala biegnie od czujnika w lewo (x), a potem przewodem w dół (w). Trzy zdarzenia naraz. */
const SIGNAL = /* glsl */ `
  float one(vec3 p, vec4 e) {
    float dx = (p.x - e.x) / 0.75, dy = (p.y - e.y) / 1.15, w = (p.y - e.w) / 1.5, far = p.x < 1.7 ? 1.0 : 0.0;
    return e.z * (exp(-dx * dx - dy * dy) * smoothstep(-6.0, -3.5, p.z) + 1.2 * far * exp(-w * w));
  }
  vec3 shine(vec3 p, vec3 c) {
    // W pokazie: komórki na drodze wiadomości wychodzą z cienia, a czujniki świecą, gdy pracują.
    float wide = p.x > 10.2 ? 1.9 : 1.35, way = uWay.x * smoothstep(wide, wide - 0.2, abs(p.y - uWay.y)) * smoothstep(-1.5, -1.2, p.z) * smoothstep(1.3, 1.8, p.x);
    return vec3(1.0, 0.7, 0.24) * 0.95 * (one(p, uOne) + one(p, uTwo) + one(p, uThree)) + c * (6.5 * way + uWork * smoothstep(17.2, 18.0, p.x));
  }`;
/** Nocą barwy znikają. */
const GREY = 'vec3 tint(vec3 p, vec3 c, float px) { return mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * 0.9, uNight); }';

export function retina(act: Act) {
  const group = new THREE.Group(), r = rng(41);
  const events = [new THREE.Vector4(0, 0, 0, 99), new THREE.Vector4(0, 0, 0, 99), new THREE.Vector4(0, 0, 0, 99)];
  const way = { value: new THREE.Vector2(0, 0) }, dark = { value: 0 }, still = { value: 0 }, coneWork = { value: 0 }, rodWork = { value: 0 }, time = { value: 0 };
  const uniforms = { uOne: { value: events[0] }, uTwo: { value: events[1] }, uThree: { value: events[2] }, uWay: way, uNight: dark, uWork: still };
  const layers = fading(new THREE.Group(), between(1.6, 3.3));
  group.add(layers);

  // --- czujniki: smukłe (pręciki) i grubsze (czopki), w ciasnych rzędach ---
  const rods: Copy[][] = [[], [], []], cones: Copy[] = [], tones = ['#e0705c', '#62b56a', '#5b83e0'];
  const spots: { y: number; z: number; cone: boolean }[] = [];
  for (let row = 0; row < 6; row++) for (let i = -21; i <= 21; i++) {
    const y = i * 0.98 + (row % 2) * 0.49, z = -row * 0.86 - 0.02, first = row === 0 && i === 0;
    if (first) continue;
    const cone = !first && (row === 0 ? i % 5 === 2 || i === -7 : (i * 7 + row * 3) % 9 === 0);
    spots.push({ y, z, cone });
    const at = V(0, y, z), color = new THREE.Color().setHSL(0, 0, 0.92 + r() * 0.16);
    if (cone) cones.push({ at, color: new THREE.Color(tones[cones.length % 7 === 3 ? 2 : cones.length % 2]) });
    else rods[(i + row * 2 + 60) % 3].push({ at, color });
  }
  const skin = (work: { value: number }, o: Partial<Parameters<typeof matter>[0]> = {}) => matter({ vertexColors: true, roughness: 0.42, wet: 0.5, rim: '#3a1a40', uniforms: { ...uniforms, uWork: work }, shine: SIGNAL, tint: GREY, relief: 'float relief(vec3 p, float px) { return 0.016 * noise3(p * 6.0) * (1.0 - smoothstep(0.3, 0.8, px * 6.0)); }', ...o });
  // Z bliska widać tylko dwa pierwsze rzędy; dalsze mogą mieć prostszy kształt.
  const many = [12.7, 13.5, 14.25].flatMap((n, i) => [true, false].map((close) => copies(rodShape(n, close ? 26 : 12), skin(rodWork), rods[i].filter((c) => c.at.z > -1 === close))));
  layers.add(...many, copies(coneShape(22), skin(coneWork), cones));
  let screen = 0;
  /** Dalsze warstwy: na poziomie pręcika są poza kadrem, a w pokazie odsłaniają czujniki od przodu. */
  const here = between(1.6, 2.44), rest = fading(new THREE.Group(), (level) => here(level) * (1 - screen));
  group.add(rest);
  // Ten, do którego wejdziemy, znika dopiero, gdy pojawia się jego przekrój.
  const plain = fading(new THREE.Mesh(rodShape(13.5, 28), skin(rodWork)), between(1.6, 2.2));
  group.add(plain);

  // --- pokaz: dalsze rzędy czujników i odwrócone drzewo, które na nich leży; każdy czujnik ma jedną barwę ---
  const board = fading(new THREE.Group(), (level) => here(level) * screen), more: Copy[] = [], caps: Copy[] = [], shade = rng(5), ROWS = 34, MIDDLE = -14.5, PICTURE = 0.047, LEVEL = 0.53;
  group.add(board);
  for (let row = 0; row < ROWS; row++) for (let i = -23; i <= 23; i++) {
    const at = V(0, i * 0.98 + (row % 2) * 0.49, -row * 0.86 - 0.02);
    if (row > 5) more.push({ at, color: new THREE.Color().setHSL(0, 0, 0.86 + shade() * 0.2) });
    // Koniec grubego czujnika jest większy, więc i kropka na nim.
    const big = row < 6 && cones.some((c) => c.at.y === at.y && c.at.z === at.z);
    caps.push({ at: at.clone().setX(big ? 10.7 : 10.78), size: big ? V(0.5, 0.52, 0.52) : V(0.34, 0.45, 0.45), color: seen((at.z - MIDDLE) * -PICTURE, LEVEL - at.y * PICTURE, new THREE.Color()) });
  }
  const seenAll = { value: 0 }, simple = spun([[10.7, 0.02, PAINT.fibre], [11, 0.3, PAINT.fibre], [11.6, 0.1, PAINT.fibre], [12.8, 0.12, PAINT.fibre], [13.5, 0.45, PAINT.core], [14.3, 0.13, PAINT.fibre], [15.3, 0.36, PAINT.rodBody], [17.2, 0.36, PAINT.rodBody], [17.8, 0.36, PAINT.rod], [23, 0.36, PAINT.rod], [23.2, 0.02, PAINT.rod]], 8, 1);
  board.add(copies(simple, skin(rodWork), more), copies(new THREE.SphereGeometry(1, 14, 9), matter({
    roughness: 0.4, wet: 0.4, uniforms: { uSeen: seenAll, uNight: dark, uTime: time },
    head: 'float lit(vec3 p) { float row = floor(-p.z / 0.86 + 0.5), h = hash3(vec3(floor((p.y - mod(row, 2.0) * 0.49) / 0.98 + 0.5), row, 3.0)); return smoothstep(h, h + 0.12, uSeen) * (0.86 + 0.14 * sin(uTime * 2.4 + h * 40.0)); }',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * vec3(0.8, 0.9, 1.05), uNight); return mix(vec3(0.05, 0.03, 0.07), c * 0.6, lit(p)); }',
    shine: 'vec3 shine(vec3 p, vec3 c) { return c * lit(p) * 1.1; }',
  }), caps));

  // --- komórki pośrednie: łączą po kilka czujników ---
  /** Jedna droga wiadomości, zapamiętana dla pokazu: końce czujników, potem pośrednik i nadawca z przewodem. */
  const route: Vec[][] = [];
  const wires: THREE.BufferGeometry[] = [], bodies: Copy[] = [], bow = (a: Vec, b: Vec, k: number, size: number) => pipe([a, a.clone().lerp(b, 0.35).add(V(0, (r() - 0.5) * k, (r() - 0.5) * k)), a.clone().lerp(b, 0.7).add(V(0, (r() - 0.5) * k, (r() - 0.5) * k)), b], size, 12, 7);
  for (let row = 0; row < 3; row++) for (let i = -10; i <= 10; i++) {
    const y = i * 2 + (row % 2) * 0.9 + (r() - 0.5) * 0.3, z = -0.35 - row * 1.55, at = V(7.9 + r() * 1.1, y, z);
    bodies.push({ at, size: V(0.62, 0.46, 0.46) });
    const near = spots.filter((s) => Math.abs(s.y - y) < 1.5 && Math.abs(s.z - z) < 1.1).slice(0, 5);
    const fork = V(9.7, y, z);
    wires.push(bow(at, fork, 0.2, 0.1));
    for (const s of near) wires.push(bow(fork, V(10.62, s.y, s.z), 0.25, 0.055));
    const foot = V(5.6, y + (r() - 0.5) * 0.5, z);
    wires.push(bow(at, foot, 0.4, 0.09));
    if (row === 0 && i === MIDWAY) route.push(near.map((s) => V(10.7, s.y, s.z)), [fork, at, foot]);
    for (let k = 0; k < 3; k++) wires.push(bow(foot, foot.clone().add(V(-0.5 - r() * 0.4, (r() - 0.5) * 1.1, (r() - 0.5) * 0.8)), 0.2, 0.05));
  }
  const middle = { color: PAINT.middle, roughness: 0.42, wet: 0.5, rim: '#0c3a3a', uniforms, shine: SIGNAL };
  rest.add(new THREE.Mesh(weld(wires), matter(middle)), copies(new THREE.SphereGeometry(1, 28, 20), matter(middle), bodies));

  // --- nadawcy: ich długie wypustki to przewody, które schodzą się w nerw ---
  const trees: THREE.BufferGeometry[] = [], big: Copy[] = [];
  for (let row = 0; row < 2; row++) for (let i = -4; i <= 4; i++) {
    const at = V(2.75 + (r() - 0.5) * 0.4, i * 4.4 + row * 2.1 + (r() - 0.5) * 0.6, -0.7 - row * 2.1);
    big.push({ at, size: V(0.85, 1.05, 0.95) });
    for (let k = 0; k < 6; k++) {
      const y = at.y + (k - 2.5) * 0.72, knee = V(3.9 + r() * 0.3, y, at.z + (r() - 0.5) * 1.2);
      trees.push(bow(at, knee, 0.3, 0.12));
      for (let q = 0; q < 2; q++) trees.push(bow(knee, V(4.75 + r() * 0.5, y + (r() - 0.5) * 0.9, knee.z + (r() - 0.5) * 0.7), 0.2, 0.055));
    }
    const x = 0.45 + r() * 0.7, z = at.z + (r() - 0.5) * 0.6;
    if (row === 0 && i === SENDER) route.push([V(4.1, at.y + 0.3, at.z + 0.3), at, V(1.5, at.y - 0.5, at.z), V(x, at.y - 1.9, z), V(x, at.y - 5, z), V(x + 0.05, -15, z)]);
    trees.push(pipe([at, V(1.5, at.y - 0.5, at.z), V(x, at.y - 1.9, z), V(x, at.y - 5, z), V(x + 0.1, -21, z), V(x, -23, z)], 0.15, 60, 9));
  }
  for (let i = 0; i < 34; i++) { const x = 0.25 + r() * 1.0, z = -0.1 - r() * 4.6; trees.push(pipe([22, 11, 0, -11, -23].map((y, k) => V(x + 0.14 * noise(i, k, 1), y, z + 0.3 * noise(i, k, 7))), 0.11 + r() * 0.05, 44, 7)); }
  const send = { color: PAINT.send, roughness: 0.42, wet: 0.5, rim: '#4a2c08', uniforms, shine: SIGNAL };
  rest.add(new THREE.Mesh(weld(trees), matter(send)), copies(new THREE.SphereGeometry(1, 36, 26), matter(send), big));

  // --- ciemne tło za czujnikami, naczynia i biała ściana oka ---
  const tiles: Copy[] = [];
  for (let k = 0; k < 7; k++) for (let i = -16; i <= 16; i++) tiles.push({ at: V(24.15, i * 1.36 + (k % 2) * 0.68, -k * 1.18 + 0.1), turn: new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(1, 0, 0)), color: new THREE.Color(PAINT.dark).multiplyScalar(0.75 + r() * 0.5) });
  const slab = (x0: number, x1: number, z: number) => new THREE.BoxGeometry(x1 - x0, 48, 7, 1, 1, 1).translate((x0 + x1) / 2, 0, z - 3.5);
  const vessels: THREE.BufferGeometry[] = [];
  for (const [x, size] of [[26.3, 0.5], [28.4, 0.85], [31.4, 1.1], [35.6, 1.5], [40.6, 1.7]] as const) {
    const run = Array.from({ length: 13 }, (_, i) => V(x + 0.75 * noise(i * 0.7, x, 1), -24 + i * 4, -0.75 + 0.7 * noise(i * 0.8, x, 5)));
    vessels.push(pipe(run, size, 150, 18));
    // Boczne gałązki do sąsiedniego naczynia.
    if (x < 34) for (let i = 1; i < 12; i += 2) vessels.push(pipe([run[i], V(x + 1.4, run[i].y + 0.9, -0.5), V(x + 3, run[i].y + 1.6, -0.9)], size * 0.6, 18, 12));
  }
  const behind = [
    copies(new THREE.CylinderGeometry(0.76, 0.76, 1.15, 6, 1), matter({ roughness: 0.75, relief: 'float relief(vec3 p, float px) { return 0.05 * fbm(p * 7.0, 3, px * 7.0); }' }), tiles),
    new THREE.Mesh(slab(24.7, 45, -0.35), matter({ color: '#5e1d1a', roughness: 0.65, wet: 0.25, relief: 'float relief(vec3 p, float px) { return 0.12 * fbm(p * 1.4, 4, px * 1.4); }', tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.6 * fbm(p * 0.9, 3, px * 0.9)); }' })),
    new THREE.Mesh(weld(vessels), matter({ color: '#a32820', roughness: 0.4, wet: 0.5, rim: '#400c0a' })),
    new THREE.Mesh(slab(45, 100, -0.2), matter({ color: '#e3d8c8', roughness: 0.6, wet: 0.2, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.95 + 0.4 * fbm(vec3(p.x * 1.6, p.y * 0.25, p.z), 3, px * 1.6)); }' })),
  ];
  layers.add(behind[0], behind[1]);
  rest.add(behind[2], behind[3]);
  for (const g of [layers, rest]) g.traverse((o) => { o.castShadow = o.receiveShadow = true; });
  plain.castShadow = plain.receiveShadow = true;

  // --- pokaz: jedna droga wiadomości wychodzi z cienia ---
  const { czujniki, rodzaje, krazki, droga } = act.beats, [ends, middleRun, sendRun] = route;
  group.add(dusk('#667088', (level) => here(level) * dark.value), dusk('#4a5060', (level) => here(level) * droga.on));
  const line = (points: Vec[], from: number, long: number, gap = 1.5) => {
    const o = stream(points.map((q) => q.clone().add(V(0, 0, 0.45))), { color: WARM, width: 0.17, gap, time, speed: 0.9, over: true });
    group.add(fading(o, (level) => (droga.clock > from ? droga.on * here(level) : 0)));
    // Po przyciemnieniu, żeby droga świeciła.
    o.renderOrder = 7;
    o.userData.tick = () => { o.reach.value = ease((droga.clock - from) / long); };
  };
  for (const q of ends) line([V(21.5, q.y, q.z), V(14, q.y, q.z), q, middleRun[0]], 0.5, 1);
  line([...middleRun, sendRun[0], sendRun[1]], 1.3, 0.8);
  line(sendRun.slice(1), 2, 0.8);

  // Każdy czujnik dostaje światło z innego miejsca drzewa, więc w innej barwie.
  for (const [u, v] of [[0.02, 0.82], [0.28, 0.72], [0, 0.4], [0.5, 0.45], [0.42, 1.08]]) {
    const row = Math.round((-MIDDLE + u / PICTURE) / 0.86), y = (Math.round(((LEVEL - v) / PICTURE - (row % 2) * 0.49) / 0.98) + (row % 2) / 2) * 0.98, z = -row * 0.86 - 0.02, tone = seen(u, v, new THREE.Color()).multiplyScalar(2.6);
    const o = stream([V(-9, y, z), V(10.4, y, z)], { color: '#ffffff', width: 0.26, gap: 2.4, time, speed: 1 });
    (o.material.uniforms.uColor.value as THREE.Color).copy(tone);
    group.add(fading(o, (level) => here(level) * czujniki.on * ease((czujniki.clock - 0.3) / 0.6)));
  }

  const single = fading(ring(0.85, WARM, time, { over: true }), (level) => here(level) * czujniki.on * ease(czujniki.clock - 1.5));
  single.position.set(10.4, -2.94, 0.1);
  group.add(single);

  // --- światło na poziomie 2: krótkie smugi ---
  const FLASH = 9, streaks = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), veil(new THREE.SphereGeometry(1, 4, 4), { add: true, fragment: `
    varying vec3 vAt, vN, vV; uniform float uFade;
    void main() { float g = max(0.0, abs(dot(normalize(vN), normalize(vV)))); gl_FragColor = vec4(vec3(1.0, 0.95, 0.75) * 2.2, g * g * uFade); }` }).material, FLASH);
  streaks.frustumCulled = false; streaks.userData.untouchable = true;
  layers.add(streaks);

  // --- jeden pręcik w przekroju ---
  const rod = fading(new THREE.Group(), between(2.6, 3.43));
  group.add(rod);
  const flash = { value: V(0, 0, 0) };
  const membrane = new THREE.Mesh(rodShape(13.5, 64), matter({
    vertexColors: true, side: THREE.DoubleSide, inside: '#8d5f94', roughness: 0.35, wet: 0.6, rim: '#5a2a60', uniforms: { uFlash: flash },
    keep: 'float keep(vec3 p) { return max(-0.02 - p.z, 14.55 - p.x); }',
    relief: 'float relief(vec3 p, float px) { return 0.01 * noise3(p * 11.0); }',
    // Po trafieniu wiadomość biegnie ścianą czujnika na jego drugi koniec.
    shine: 'vec3 shine(vec3 p, vec3 c) { float d = (p.x - uFlash.z) / 0.55; return vec3(1.0, 0.74, 0.28) * 1.5 * uFlash.y * exp(-d * d); }',
  }));
  const gap = (HERO.to - HERO.from - 0.5) / DISCS, disc = new THREE.LatheGeometry([[0.0001, -0.022], [0.3, -0.022], [0.332, -0.014], [0.342, 0], [0.332, 0.014], [0.3, 0.022], [0.0001, 0.022]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
  const lie = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(1, 0, 0)), pile = Array.from({ length: DISCS }, (_, i) => ({ at: V(HERO.from + 0.22 + i * gap, 0, 0), turn: lie, size: V(1, 1, 1), color: new THREE.Color(PAINT.rod).offsetHSL((r() - 0.5) * 0.015, 0, (r() - 0.5) * 0.05) }));
  /** Dokąd doszło światło i jak mocno je widać. */
  const passed = { value: new THREE.Vector2(0, 0) };
  const discs = copies(disc, matter({
    roughness: 0.36, wet: 0.6, rim: '#4a1a52', uniforms: { uFlash: flash, uPassed: passed },
    relief: 'float relief(vec3 p, float px) { return 0.004 * fbm(p * 34.0, 3, px * 34.0); }',
    shine: `vec3 shine(vec3 p, vec3 c) { return p.x > uFlash.x - ${(gap / 2).toFixed(4)} && p.x < uFlash.x + ${(gap / 2).toFixed(4)} ? vec3(1.0, 0.85, 0.5) * (0.35 + 1.3 * exp(-dot(p.yz, p.yz) * 14.0)) * step(0.001, uFlash.x) * smoothstep(0.0, 1.0, uFlash.y) : c * 0.7 * uPassed.y * step(p.x, uPassed.x); }`,
  }), pile);
  const plants: Copy[] = [];
  for (let i = 0; i < 22; i++) { const a = r() * Math.PI * 2, q = 0.06 + r() * 0.17; plants.push({ at: V(15.9 + r() * 1.15, Math.cos(a) * q, -Math.abs(Math.sin(a)) * q - 0.02), size: V(0.26 + r() * 0.12, 0.052, 0.052) }); }
  const power = copies(new THREE.SphereGeometry(1, 24, 16), matter({ color: '#e8703a', roughness: 0.45, wet: 0.5, rim: '#5a1c08', relief: 'float relief(vec3 p, float px) { return 0.006 * fbm(p * 40.0, 2, px * 40.0); }' }), plants);
  const stalk = new THREE.Mesh(weld(Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return pipe([V(16.95, Math.cos(a) * 0.05, Math.sin(a) * 0.05 - 0.02), V(17.55, Math.cos(a) * 0.06, Math.sin(a) * 0.06 - 0.02), V(18.0, Math.cos(a) * 0.07 + 0.24, Math.sin(a) * 0.07 - 0.14)], 0.013, 16, 6); })), matter({ color: '#f6e0b0', roughness: 0.4 }));
  rod.add(membrane, discs, power, stalk);
  rod.traverse((o) => { o.castShadow = o.receiveShadow = true; });
  // W pokazie światło widać na całej drodze: mija krążki, aż jeden je złapie.
  const LOOP = 7, ENTRY = 14.9, CAUGHT = pile[27].at.x, light = fading(stream([V(ENTRY, 0.03, 0.4), V(CAUGHT, 0.03, 0.4)], { color: WARM, width: 0.05, gap: 0.34, time, speed: 1.4 }), () => passed.value.y), hitRing = fading(ring(0.62, WARM, time, { pulse: 1.3, over: true }), () => krazki.on * (caught() ? 1 : 0));
  hitRing.position.set(CAUGHT, 0.03, 0.4);
  const caught = () => act.scene === 'krazki' && krazki.clock % LOOP > 1.9 && krazki.clock % LOOP < 6.3;
  rod.add(light, hitRing);
  const BOLTS = 3, bolts = new THREE.InstancedMesh(streaks.geometry, (streaks.material as THREE.ShaderMaterial).clone(), BOLTS);
  bolts.frustumCulled = false; bolts.userData.untouchable = true;
  rod.add(bolts);

  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), size = V(1, 1, 1), none = new THREE.Quaternion();
  /** Powtarzalny los dla kolejnych zdarzeń. */
  const luck = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const target = pile[20].at, signal = mark(group, V(16, 0, 0));
  const at = (x: number, y: number, z: number) => mark(group, V(x, y, z)), over = (v: Vec, z: number) => at(v.x, v.y, z);
  return {
    group, target,
    marks: {
      center: at(12.6, 0, -0.5), rods: at(20.3, 0, 0.3), cone: at(16.4, 1.96, 0.5), middle: over(bodies[8].at, 0.1), send: over(big[3].at, 0.3), wires: at(0.7, -9, 0.1), dark: at(24.2, -7, 0.4), signal,
      rod: at(19.2, 0, 0), discs: at(target.x, 0.1, 0.33), wall: at(19.2, 0.39, -0.04), neck: at(17.56, 0.02, 0.02), power: at(16.75, -0.14, 0), end: at(15, 0.1, 0.05),
      // Do pokazu: ekran z czujników, dwa rodzaje, stos krążków i droga wiadomości.
      board: at(11, -0.5, MIDDLE + 3), trunk: at(10.4, 5.5, MIDDLE), one: at(10.5, -2.94, 0.2), pair: at(15.2, 6.6, -1), fat: at(19, 6.86, 0.25), thin: at(20.6, 3.92, 0.35),
      pile: at(20, 0, 0), light: at(18.5, 0.03, 0.4), caught: at(CAUGHT, 0.36, 0.05),
      road: at(11.4, -4.8, -0.4), sensor: at(19.5, ends[0].y, 0.4), between: over(middleRun[1], 0.2), sender: over(sendRun[1], 0.4), wire: at(sendRun[4].x, sendRun[4].y - 4, sendRun[4].z + 0.3),
    },
    is: { night: () => dark.value > 0.5, caught },
    tick(t: number, level: number, dt: number) {
      time.value = t;
      const show = act.scene, on = show === 'czujniki' || show === 'rodzaje' ? 1 : 0, go = (now: number, aim: number, speed = 3) => now + (aim - now) * min(1, dt * speed);
      // Najpierw dzień, potem noc: grube czujniki przestają pracować, a z obrazu znikają barwy.
      const hour = rodzaje.clock % 11, night = show === 'rodzaje' ? ease((hour - 5) / 1.2) * (1 - ease((hour - 9.8) / 1.2)) : 0, rain = show === 'droga' || show === 'czujniki' ? 0 : 1 - 0.7 * night;
      screen = go(screen, on);
      dark.value = show === 'rodzaje' ? night : go(dark.value, 0);
      seenAll.value = show === 'czujniki' ? 1.2 * ease((czujniki.clock + 0.3) / 2) : go(seenAll.value, on * 1.2, 5);
      coneWork.value = go(coneWork.value, show === 'rodzaje' ? 1 - night : 0);
      // Blask rośnie razem z ciemnością nad nim, więc w połowie przejścia nic się nie prześwietla.
      rodWork.value = show === 'rodzaje' ? (0.75 * night) / (1 - 0.85 * night) : go(rodWork.value, 0);
      way.value.set((0.075 * droga.on) / (1 - 0.925 * droga.on), middleRun[1].y - 0.1);
      if (level > 1.4 && level < 3.4) {
        for (let i = 0; i < FLASH; i++) {
          const s = t * 0.42 + i / FLASH * 1, n = Math.floor(s), f = s - n, y = (luck(n, i) - 0.5) * 34, end = 18.4 + luck(i, n) * 3.4, x = -16 + (end + 16) * min(1, f / 0.62);
          const k = rain * ease(f * 12) * (1 - ease((f - 0.6) / 0.05));
          streaks.setMatrixAt(i, m4.compose(p.set(x, Math.round(y / 0.98) * 0.98, 0.25), none, size.set(1.5 * k + 1e-4, 0.075 * k + 1e-4, 0.075 * k + 1e-4)));
        }
        streaks.instanceMatrix.needsUpdate = true;
        events.forEach((e, i) => {
          // Za każdym razem inny czujnik: błysk, fala w lewo przez dwie komórki, a na końcu przewodem w dół.
          const s = t / 6 + i / 3, n = Math.floor(s), f = (s - n) * 6, y = [-6.9, 5.9, 0, 9.8, -2.9][(n * 2 + i) % 5];
          const x = f < 0.6 ? 20 : max(1, 20 - (f - 0.6) * 7.6), down = f > 3.1 ? y - (f - 3.1) * 9 : 99;
          e.set(x, y, rain * ease(f / 0.35) * (1 - ease((f - (f > 3.1 ? 5.4 : 3.05)) / 0.5)), down);
          if (i === 0) signal.position.set(max(4, x), y, 0.3);
        });
      }
      if (level > 2.4) {
        // Światło mija krążek za krążkiem, aż któryś je złapie.
        const s = t / 4.2, n = Math.floor(s), f = (s - n) * 4.2, hit = pile[[20, 33, 12, 27, 40, 8][((n % 6) + 6) % 6]].at.x, x = 12.5 + (hit - 12.5) * min(1, f / 1.5), free = show === 'krazki' ? 0 : rain;
        for (let i = 0; i < BOLTS; i++) {
          const k = i ? 0 : free * ease(f * 6) * (1 - ease((f - 1.45) / 0.1));
          bolts.setMatrixAt(i, m4.compose(p.set(x, 0.05, 0.36), none, size.set(0.42 * k + 1e-4, 0.028 * k + 1e-4, 0.028 * k + 1e-4)));
        }
        bolts.instanceMatrix.needsUpdate = true;
        flash.value.set(hit, free * ease((f - 1.5) / 0.15) * (1 - ease((f - 2.4) / 1.2)), hit - max(0, f - 1.7) * 3.4);
        // W pokazie zawsze ten sam krążek i cała droga światła naraz.
        const c = krazki.clock % LOOP, far = min(1, max(0, c - 0.4) / 1.5);
        light.reach.value = far;
        passed.value.set(ENTRY + (CAUGHT - ENTRY) * far - 0.1, krazki.on * (1 - ease((c - 6.3) / 0.5)));
        if (krazki.on > 0.02) flash.value.set(CAUGHT, krazki.on * ease((c - 1.9) / 0.15) * (1 - ease((c - 6.2) / 0.3)), -99);
      }
    },
  };
}
