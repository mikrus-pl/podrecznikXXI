import * as THREE from 'three';
import { fading, rng } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { noise } from '../mesh';
import { BOTTOM, type Dials, f, FLOOR, G, fbm, HALF, HEAT, noiseTexture, profile, RIM, SHAPES, TEXNOISE, way } from './wspolne';

/** Zbocza, przekrój przez skały i potoki lawy. */
const N = 512, SIDE = 1.08, STEP = (SIDE * 2) / (N - 1);
const TAU = Math.PI * 2;

/** Stożki pasożytnicze: jeden na ścianie A (przecięty), drugi cały na lewym zboczu. */
export const PARASITE = { a: HALF, r: 0.5, size: 0.105, h: 0.068 };
const SECOND = { a: -1.62, r: 0.6, size: 0.075, h: 0.046 };

interface Flow { a: number; r: number; length: number; width: number; hot: number; seed: number }
const FLOWS: Flow[] = [
  { a: -1.22, r: RIM * 0.8, length: 0.66, width: 0.0135, hot: 1, seed: 3 },
  { a: -1.95, r: RIM * 1.0, length: 0.34, width: 0.011, hot: 0.8, seed: 8 },
  { a: -1.0, r: 0.2, length: 0.5, width: 0.02, hot: 0.2, seed: 5 },
  { a: -1.5, r: 0.66, length: 0.24, width: 0.016, hot: 0.22, seed: 14 },
  { a: -2.6, r: 0.1, length: 0.7, width: 0.022, hot: 0.2, seed: 21 },
  { a: 2.2, r: RIM * 0.9, length: 0.5, width: 0.013, hot: 0.9, seed: 31 },
  { a: 1.35, r: 0.3, length: 0.5, width: 0.022, hot: 0.2, seed: 44 },
];

export interface Ground { height: (x: number, z: number) => number; h: Float32Array; heat: Float32Array; s: Float32Array; w: Float32Array; paths: THREE.Vector3[][] }

function bilinear(m: Float32Array, x: number, z: number): number {
  const u = Math.max(0, Math.min(N - 1.001, (x + SIDE) / STEP)), v = Math.max(0, Math.min(N - 1.001, (z + SIDE) / STEP));
  const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = i + j * N;
  return (m[o] * (1 - a) + m[o + 1] * a) * (1 - b) + (m[o + N] * (1 - a) + m[o + N + 1] * a) * b;
}

/** Mapa wysokości: stożek, a na nim żleby wyżłobione przez tysiące spływających kropel. */
export function ground(): Ground {
  const h = new Float32Array(N * N), r = rng(77);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -SIDE + i * STEP, z = -SIDE + j * STEP, d = Math.hypot(x, z), a = Math.atan2(x, z);
    const rough = Math.min(1, d * 3);
    const far = 1 - Math.min(1, Math.max(0, (d - 0.55) / 0.5));
    // Nierówne ramiona stożka i pagórki u podnóża.
    // Barranco: żleby biegnące promieniście, drobne u góry, dalej łączą się w głębsze i rzadsze.
    if (d > 1.1) { h[i + j * N] = 0; continue; }
    let cutIn = 0;
    for (const [n, near, far_, deep] of [[82, 0.07, 0.6, 0.012], [37, 0.11, 0.95, 0.03], [15, 0.2, 1.3, 0.052]]) {
      const b = Math.min(1, Math.max(0, (d - near) / (near * 1.3))) * Math.min(1, Math.max(0, (far_ - d) / (far_ * 0.55)));
      if (b <= 0) continue;
      const q = ((a + 0.42 * noise(x * 3.1 + n, 0.7, z * 3.1) + 0.09 * noise(x * 11, n, z * 11)) / TAU) * n, id = Math.floor(q), u = Math.abs(q - id - 0.5) * 2;
      const own = 0.35 + 0.65 * Math.abs(noise(((id % n) + n) % n * 1.7, 4.5, n));
      cutIn += deep * b * own * (1 - u) ** 1.25;
    }
    h[i + j * N] = -cutIn + profile(d * (1 + 0.06 * noise(Math.sin(a) * 1.4 + 3, Math.cos(a) * 1.4, 0.5) * rough))
      + rough * (0.04 * fbm(x * 4 + 5, 0.3, z * 4, 5) * (1.25 - far * 0.55) + 0.006 * noise(Math.sin(a) * 9, d * 3, Math.cos(a) * 9));
  }
  // Erozja: kropla płynie w dół, zabiera grunt tam, gdzie pędzi, i zostawia go tam, gdzie zwalnia.
  const drops = 13000;
  for (let n = 0; n < drops; n++) {
    let x = r() * (N - 3) + 1, z = r() * (N - 3) + 1, dx = 0, dz = 0, speed = 1, water = 1, load = 0;
    for (let k = 0; k < 42; k++) {
      const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, o = i + j * N;
      const a = h[o], b = h[o + 1], c = h[o + N], e = h[o + N + 1];
      const gx = (b - a) * (1 - v) + (e - c) * v, gz = (c - a) * (1 - u) + (e - b) * u, here = (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + e * u) * v;
      dx = dx * 0.12 - gx * 0.88; dz = dz * 0.12 - gz * 0.88;
      const l = Math.hypot(dx, dz);
      if (l < 1e-7) break;
      dx /= l; dz /= l;
      const nx = x + dx, nz = z + dz;
      if (nx < 1 || nz < 1 || nx > N - 3 || nz > N - 3) break;
      const i2 = Math.floor(nx), j2 = Math.floor(nz), u2 = nx - i2, v2 = nz - j2, o2 = i2 + j2 * N;
      const next = (h[o2] * (1 - u2) + h[o2 + 1] * u2) * (1 - v2) + (h[o2 + N] * (1 - u2) + h[o2 + N + 1] * u2) * v2, drop = next - here;
      const can = Math.max(-drop, 0.00006) * speed * water * 5;
      let give: number;
      if (load > can || drop > 0) { give = drop > 0 ? Math.min(drop, load) : (load - can) * 0.3; load -= give; }
      else { give = -Math.min((can - load) * 0.28, -drop); load -= give; }
      const w = give;
      h[o] += w * (1 - u) * (1 - v); h[o + 1] += w * u * (1 - v); h[o + N] += w * (1 - u) * v; h[o + N + 1] += w * u * v;
      speed = Math.sqrt(Math.max(0, speed * speed - drop * 90));
      water *= 0.972;
      x = nx; z = nz;
    }
  }
  const soft = h.slice();
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const o = i + j * N;
    soft[o] = h[o] * 0.5 + (h[o - 1] + h[o + 1] + h[o - N] + h[o + N]) * 0.125;
  }
  // Krater i stożki pasożytnicze powstają na końcu: są świeże, więc prawie bez żlebów.
  const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hill = (x: number, z: number, y: number, c: { a: number; r: number; size: number; h: number }) => {
    const d = Math.hypot(x - Math.sin(c.a) * c.r, z - Math.cos(c.a) * c.r) / c.size;
    if (d > 1.2) return y;
    const top = c.h * Math.max(0, 1 - d * 0.95) ** 1.1, pit = d < 0.24 ? (0.24 - d) * c.h * 2.5 : 0;
    return y + (top - pit) * smooth(1.1, 0.8, d) * (1 + 0.12 * noise(x * 40, 1, z * 40));
  };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = -SIDE + i * STEP, z = -SIDE + j * STEP, d = Math.hypot(x, z), a = Math.atan2(x, z), o = i + j * N;
    let y = soft[o];
    if (d < RIM * 2.7) {
    // Wyłom w brzegu krateru, przez który wylewa się lawa.
    const gap = Math.exp(-(((a + 1.22) / 0.34) ** 2)) + Math.exp(-(((a + 1.95) / 0.3) ** 2)) * 0.6 + Math.exp(-(((a - 2.2) / 0.3) ** 2)) * 0.8;
    const ragged = RIM * (1 + 0.16 * noise(Math.sin(a) * 2.2, 3, Math.cos(a) * 2.2));
    const rimY = profile(RIM) + 0.012 * noise(Math.sin(a) * 3, 7, Math.cos(a) * 3) - 0.022 * gap;
    if (d < ragged * 2.2) y = y + (rimY - y) * smooth(ragged * 2.2, ragged, d);
    if (d < ragged) {
      const k = d / ragged;
      const wall = FLOOR + (rimY - FLOOR) * smooth(0.42, 1, k) ** 0.8;
      y = wall + 0.004 * noise(x * 110, 5, z * 110) * smooth(0.4, 0.7, k);
    }
    }
    y = hill(x, z, y, PARASITE);
    h[o] = hill(x, z, y, SECOND);
  }

  // Potoki lawy: spływają najstromszą drogą i zostawiają podniesione brzegi.
  const heat = new Float32Array(N * N), sMap = new Float32Array(N * N), wMap = new Float32Array(N * N), near = new Float32Array(N * N).fill(9);
  const raise = new Float32Array(N * N), paths: THREE.Vector3[][] = [];
  const slope = (x: number, z: number, e: number) => [bilinear(h, x + e, z) - bilinear(h, x - e, z), bilinear(h, x, z + e) - bilinear(h, x, z - e)];
  for (const q of FLOWS) {
    const p = way(q.a).multiplyScalar(q.r), dir = way(q.a), path: THREE.Vector3[] = [], ds = 0.0028;
    for (let s = 0; s < q.length; s += ds) {
      const [gx, gz] = slope(p.x, p.z, 0.014), l = Math.hypot(gx, gz) || 1, out = Math.hypot(p.x, p.z);
      if (out > 1.03) break;
      dir.set(dir.x * 0.86 - (gx / l) * 0.12 + (p.x / out) * 0.03, 0, dir.z * 0.86 - (gz / l) * 0.12 + (p.z / out) * 0.03).normalize();
      const t = s / q.length, width = q.width * (0.75 + 0.75 * Math.sqrt(t)) * (1 + 0.28 * noise(s * 14, q.seed, 2)) * Math.min(1, Math.sqrt(Math.max(0, 1 - t)) * 2.4 + 0.02);
      path.push(p.clone().setY(width));
      const reach = Math.ceil((width * 2.1) / STEP) + 1, ci = Math.round((p.x + SIDE) / STEP), cj = Math.round((p.z + SIDE) / STEP);
      for (let j = Math.max(0, cj - reach); j <= Math.min(N - 1, cj + reach); j++) for (let i = Math.max(0, ci - reach); i <= Math.min(N - 1, ci + reach); i++) {
        const x = -SIDE + i * STEP - p.x, z = -SIDE + j * STEP - p.z, alongIt = x * dir.x + z * dir.z, across = x * dir.z - z * dir.x, o = i + j * N;
        const d = Math.hypot(across, alongIt) / width;
        if (d > 2.1 || d >= near[o]) continue;
        // Zastygły potok nie przykrywa żywego.
        if (heat[o] > q.hot && near[o] < 1.2) continue;
        near[o] = d;
        heat[o] = q.hot;
        sMap[o] = s + alongIt;
        wMap[o] = across / width;
        const e = Math.abs(across / width);
        raise[o] = q.width * 0.42 * (e < 1 ? (0.62 + 0.38 * smooth(0.45, 0.82, e)) * smooth(1.05, 0.86, e) : 0);
      }
      p.addScaledVector(dir, ds);
    }
    paths.push(path);
  }
  for (let o = 0; o < N * N; o++) h[o] += raise[o];
  const height = (x: number, z: number) => bilinear(h, x, z);
  for (const path of paths) for (const p of path) p.y = height(p.x, p.z);
  return { height, h, heat, s: sMap, w: wMap, paths };
}

/** Brzeg wyciętej bryły ziemi: lekko nierówny. */
const border = (a: number) => 1 + 0.02 * noise(Math.sin(a) * 5, 2, Math.cos(a) * 5);
const RINGS = 330, TURNS = 620, SLICE = 240;
const ringAt = (j: number) => { const t = j / RINGS; return 0.12 * t + 0.88 * t * t * (0.55 + 0.45 * t); };

/** Powierzchnia góry między dwoma kierunkami. W kolorach wierzchołków są dane potoków: czy tu jest, droga (zastygłe: +2) i miejsce w poprzek. */
function slopes(g: Ground, from: number, to: number, turns: number): THREE.BufferGeometry {
  const pos = new Float32Array((turns + 1) * (RINGS + 1) * 3), col = new Float32Array(pos.length), idx: number[] = [];
  const rays = Array.from({ length: turns + 1 }, (_, i) => { const a = from + (i / turns) * (to - from), b = border(a); return [Math.sin(a) * b, Math.cos(a) * b]; });
  let o = 0;
  for (let j = 0; j <= RINGS; j++) for (let i = 0; i <= turns; i++) {
    const r = ringAt(j), x = rays[i][0] * r, z = rays[i][1] * r;
    pos[o] = x; pos[o + 1] = g.height(x, z); pos[o + 2] = z;
    // Przebieg potoku bierze się z najbliższego oczka, żeby na brzegu nie mieszał się z sąsiednim.
    const n = Math.round((x + SIDE) / STEP) + N * Math.round((z + SIDE) / STEP);
    if (g.heat[n] > 0) {
      const inner = Math.abs(g.w[n]) < 1.5;
      col[o] = 1; col[o + 1] = (inner ? bilinear(g.s, x, z) : g.s[n]) + (g.heat[n] > 0.5 ? 0 : 2);
      col[o + 2] = Math.max(0, Math.min(1, 0.5 + 0.22 * (inner ? bilinear(g.w, x, z) : g.w[n])));
    }
    o += 3;
    if (j < RINGS && i < turns) { const a0 = j * (turns + 1) + i, b = a0 + turns + 1; idx.push(a0, b, a0 + 1, a0 + 1, b, b + 1); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Dwie ściany klina, bok i spód bryły: górna krawędź dokładnie na powierzchni góry. `slice`: sam bok kawałka, który stąd wyjęto. */
function walls(g: Ground, slice = false): THREE.BufferGeometry {
  const pos: number[] = [], nrm: number[] = [], idx: number[] = [];
  const rows = 10;
  const sheet = (cols: number, at: (i: number) => [number, number, number, THREE.Vector3], flip: boolean) => {
    const base = pos.length / 3;
    for (let i = 0; i <= cols; i++) {
      const [x, y, z, n] = at(i);
      for (let k = 0; k <= rows; k++) { pos.push(x, y + (BOTTOM - y) * (k / rows), z); nrm.push(n.x, n.y, n.z); }
    }
    for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) {
      const a = base + i * (rows + 1) + k, b = a + rows + 1;
      if (flip) idx.push(a, b, a + 1, a + 1, b, b + 1); else idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  };
  for (const s of slice ? [] : [1, -1]) {
    const a = s * HALF, n = way(s * (HALF - Math.PI / 2));
    sheet(RINGS, (i) => { const r = ringAt(i) * border(s > 0 ? HALF : TAU - HALF), x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, g.height(x, z), z, n]; }, s < 0);
  }
  const first = slice ? -HALF : HALF, all = slice ? 2 * HALF : TAU - 2 * HALF, turns = slice ? SLICE : TURNS;
  sheet(turns, (i) => { const a = first + (i / turns) * all, r = border(a), x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, g.height(x, z), z, way(a)]; }, false);
  const mid = pos.length / 3;
  pos.push(0, BOTTOM, 0); nrm.push(0, -1, 0);
  for (let i = 0; i <= 120; i++) { const a = first + (i / 120) * all, r = border(a); pos.push(Math.sin(a) * r, BOTTOM, Math.cos(a) * r); nrm.push(0, -1, 0); if (i) idx.push(mid, mid + i + 1, mid + i); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  geo.setIndex(idx);
  return geo;
}

/** Szczeliny wypełnione magmą albo skałą: łamane na ścianach klina, w układzie (odległość od osi, wysokość). `side` 1 = ściana A. */
interface Dike { side: 1 | -1; hot: number; width: number; way: [number, number][] }
const parasiteTop = profile(PARASITE.r) + 0.03;
export const DIKES: Dike[] = [
  { side: 1, hot: 1, width: 0.0062, way: [[0.03, -0.3], [0.13, -0.2], [0.27, -0.09], [0.4, 0.04], [0.485, 0.12], [PARASITE.r, parasiteTop]] },
  { side: 1, hot: 1, width: 0.011, way: [[0.21, -0.94], [0.175, -0.85], [0.15, -0.74], [0.14, -0.68]] },
  { side: 1, hot: 0, width: 0.0055, way: [[0.33, -0.55], [0.4, -0.38], [0.52, -0.22], [0.58, -0.05], [0.66, 0.03]] },
  { side: 1, hot: 0, width: 0.0045, way: [[0.015, 0.02], [0.08, 0.1], [0.17, 0.165], [0.2, 0.235]] },
  { side: 1, hot: 0.55, width: 0.004, way: [[0.38, -0.56], [0.48, -0.5], [0.6, -0.475], [0.74, -0.47]] },
  { side: -1, hot: 1, width: 0.005, way: [[0.01, 0.06], [0.07, 0.12], [0.13, 0.2], [0.155, 0.27]] },
  { side: -1, hot: 0, width: 0.006, way: [[0.36, -0.56], [0.42, -0.4], [0.4, -0.24], [0.46, -0.08], [0.45, 0.06]] },
  { side: -1, hot: 0.5, width: 0.007, way: [[0.01, -0.21], [0.16, -0.205], [0.3, -0.222], [0.43, -0.215]] },
];

const GEOLOGY = /* glsl */ `
  float gHeat, gHard;
  float bar(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; float h = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0); return length(p - a - d * h); }
  /** x = odległość od najbliższej szczeliny w jej szerokościach, y = czy gorąca, z = grubość. */
  vec3 dikes(vec3 p, float r) {
    vec3 best = vec3(99.0, 0.0, 0.0);
    // Tylko na ścianach klina.
    float onA = abs(dot(p, NA)), onB = abs(dot(p, NB));
    if (min(onA, onB) > 0.002) return best;
    float jag = 0.013 * tn(p * 9.0) + 0.0065 * tn(p * 27.0) + 0.0022 * tn(p * 90.0);
    vec2 q = vec2(r + jag, p.y - 0.7 * jag);
    if (onA < onB) {
      ${dikeCode(1)}
    } else {
      ${dikeCode(-1)}
    }
    best.x *= 1.0 + 0.45 * tn(p * 16.0 + 5.0);
    return best;
  }
  const vec3 PAR = ${G(way(PARASITE.a).multiplyScalar(PARASITE.r))};
  /** Skała w danym miejscu: barwa, a obok twardość (co wystaje) i żar. */
  vec3 rock(vec3 p, bool full) {
    float r = length(p.xz);
    vec3 warp = vec3(tn(p * 5.0), tn(p * 5.0 + 31.0), tn(p * 13.0));
    float fine = rough(p * 55.0, full ? 5 : 4) * 0.55, grit = full ? rough(p * 330.0, 2) : 0.0;
    vec3 c;
    gHard = 0.5;
    float oldLand = -0.055 + 0.022 * warp.x;
    float granite = -0.37 + 0.035 * warp.x + 0.012 * warp.z;
    if (p.y > oldLand) {
      // Stożek: warstwa po warstwie, każda na dawnym zboczu. Lawa twarda i ciemna, popiół i żużel kruche i rdzawe.
      float age = (p.y + ${f(0.112)}) * exp(r / ${f(0.62)}) / ${f(0.52)} + 0.012 * warp.x + 0.005 * warp.z;
      vec3 dp = p - PAR;
      float local = length(dp.xz) / ${f(PARASITE.size)};
      float base = cone(length(PAR.xz) ) + 0.008;
      if (local < 1.1 && p.y > base - 0.02 + 0.045 * local) age = 2.0 + (p.y - base) * 9.0 + local * 0.62;
      // Grubość warstw jest nierówna, a lawa tworzy soczewki: potok zajmuje tylko część zbocza.
      float t = age * 15.0 + 0.55 * sin(age * 21.0) + 0.3 * sin(age * 47.0 + 1.0), id = floor(t), at = fract(t);
      float lens = tn(vec3(p.x * 4.5, id * 3.7 + 0.5, p.z * 4.5) + 0.05 * warp.z);
      float split = clamp(0.36 + 0.75 * lens, 0.0, 0.72);
      bool lava = at < split;
      float k = lava ? at / max(split, 1e-3) : (at - split) / (1.0 - split);
      float los = hash3(vec3(id, lava ? 1.0 : 9.0, 4.0));
      if (lava) {
        c = mix(vec3(0.115, 0.105, 0.105), vec3(0.21, 0.185, 0.175), los) * (1.0 + 1.3 * fine);
        // Spękania słupowe w poprzek warstwy i żużlowa skorupa na wierzchu.
        float col = abs(fract(r * 95.0 + 0.9 * tn(vec3(r * 40.0, id * 5.0, 1.5)) + 0.25 * tn(p * 60.0)) - 0.5) + 0.10 * hash3(vec3(floor(r * 95.0), id, 5.0));
        gHard = 0.95 - 0.35 * smoothstep(0.09, 0.0, col) + 0.5 * fine;
        c *= 0.62 + 0.38 * smoothstep(0.0, 0.11, col);
        c = mix(c, vec3(0.27, 0.115, 0.07), 0.6 * smoothstep(0.72, 1.0, k + 0.25 * fine));
      } else {
        vec3 ash = los < 0.4 ? vec3(0.27, 0.215, 0.16) : los < 0.68 ? vec3(0.23, 0.115, 0.072) : vec3(0.19, 0.17, 0.16);
        float bed = 0.5 + 0.5 * sin(k * (14.0 + 30.0 * los) + 3.0 * warp.z + 5.0 * fine);
        c = ash * (0.70 + 0.30 * bed + 1.3 * fine + 0.35 * grit);
        float stones = smoothstep(0.30, 0.75, tn(p * vec3(230.0, 270.0, 230.0) + id) + 0.5 * fine);
        c = mix(c, vec3(0.13, 0.115, 0.11), stones * 0.75);
        gHard = 0.25 + 0.10 * bed + 0.25 * stones + 0.55 * fine;
      }
      // Przy kominie skały przepalone na czerwono.
      c = mix(c, c * vec3(1.9, 0.85, 0.6), smoothstep(0.085, 0.02, r + 0.02 * warp.z) * 0.85);
    } else if (p.y > granite) {
      // Dawne dno morza: wapienie, margle i piaskowce, lekko pofałdowane i przesunięte uskokami.
      float throwIt = 0.03 * step(0.0, p.x * 0.8 + p.z * 0.3 + p.y * 0.35 - 0.52) - 0.024 * step(0.0, -p.x * 0.7 + p.z * 0.45 - p.y * 0.3 - 0.62);
      float fold = p.y + throwIt + 0.024 * sin(r * 7.0 + p.x * 3.0) + 0.012 * warp.x - 0.05 * exp(-r * 5.0);
      float t = fold * 21.0 + 0.6 * sin(fold * 37.0), id = floor(t), at = fract(t), los = hash3(vec3(id, 13.0, 2.0));
      vec3 bed = los < 0.36 ? vec3(0.47, 0.43, 0.355) : los < 0.62 ? vec3(0.255, 0.255, 0.25) : los < 0.85 ? vec3(0.40, 0.30, 0.205) : vec3(0.32, 0.325, 0.285);
      float thin = 0.5 + 0.5 * sin(at * 40.0 * (0.6 + los) + 4.0 * warp.z);
      c = bed * (0.66 + 0.26 * thin + 0.95 * fine);
      // Miejscami warstwy przerywają soczewki piasku i mułu.
      c = mix(c, vec3(0.24, 0.205, 0.17) * (0.9 + 0.8 * fine), smoothstep(0.18, 0.34, tn(vec3(p.x * 9.0, id * 2.3 + at * 1.6, p.z * 9.0))) * 0.7);
      float seam = smoothstep(0.0, 0.07, at) * smoothstep(1.0, 0.93, at);
      float joint = smoothstep(0.0, 0.035, abs(tn(vec3(p.x * 34.0, id * 3.0 + 0.5, p.z * 34.0))));
      gHard = (los < 0.36 || los > 0.85 ? 0.8 : 0.45) * (0.55 + 0.45 * seam) * (0.7 + 0.3 * joint) + 0.24 * fine;
      c *= (0.5 + 0.5 * seam) * (0.66 + 0.34 * joint) * (1.0 + 0.4 * warp.y + 0.45 * grit);
    } else {
      // Podłoże krystaliczne: gnejsy i granity ze smugami i pęknięciami.
      float band = sin((p.y * 0.8 + 0.4 * p.x + 0.12 * warp.x + 0.1 * warp.y) * 85.0 + 9.0 * fine);
      c = mix(vec3(0.17, 0.155, 0.16), vec3(0.32, 0.27, 0.255), 0.5 + 0.35 * band + 0.6 * fine);
      float vd = abs(fract(dot(p + 0.03 * warp, vec3(0.62, 0.70, -0.35)) * 4.3) - 0.5) + 0.02 * smoothstep(0.1, -0.3, tn(p * 6.0 + 3.0)) + 0.012 * fine;
      float vein = smoothstep(0.016, 0.006, vd);
      c = mix(c, vec3(0.52, 0.45, 0.40), vein * 0.6);
      c *= 0.95 + 0.75 * grit;
      if (full) c = mix(c, vec3(0.055, 0.05, 0.05), smoothstep(0.28, 0.5, tn(p * 610.0 + 9.0) * 0.6) * 0.7);
      // Trzy zestawy prawie równoległych spękań, miejscami zamkniętych.
      vec3 cq = p + 0.012 * warp + 0.004 * fine;
      vec3 j = vec3(dot(cq, vec3(0.93, 0.33, 0.16)) * 15.0, dot(cq, vec3(-0.42, 0.80, 0.43)) * 13.0, dot(cq, vec3(0.25, -0.35, 0.90)) * 14.0);
      vec3 gate = vec3(tn(p * 7.0 + 11.0), tn(p * 8.0 + 23.0), tn(p * 7.5 + 37.0));
      vec3 jd = abs(fract(j) - 0.5) + 0.22 * smoothstep(0.05, -0.25, gate);
      float open = smoothstep(0.0, 0.022, min(jd.x, min(jd.y, jd.z)));
      c *= 0.68 + 0.32 * open;
      gHard = 0.35 + 0.35 * open + 0.42 * fine + 0.06 * band;
    }
    gHeat = 0.0;
    if (!full) return c;
    vec3 d = dikes(p, r);
    if (d.x < 9.0) {
      float rim = smoothstep(1.0, 0.8, d.x);
      vec3 solid = vec3(0.095, 0.09, 0.095) * (1.0 + 0.8 * fine);
      c = mix(c, c * vec3(0.72, 0.5, 0.42), smoothstep(3.2, 1.0, d.x) * 0.8);
      c = mix(c, solid, rim);
      gHard = mix(gHard, 0.75 + 0.2 * fine, rim);
      if (d.y > 0.0) gHeat = d.y * (rim + 0.16 * smoothstep(4.0, 1.0, d.x)) * (1.0 - uWide);
    }
    return c;
  }`;

function dikeCode(side: 1 | -1): string {
  return DIKES.filter((d) => d.side === side).map((d) => {
    const bars = d.way.slice(1).map((b, i) => `bar(q, vec2(${f(d.way[i][0])}, ${f(d.way[i][1])}), vec2(${f(b[0])}, ${f(b[1])}))`);
    return `{ float m = ${bars.reduce((a, b) => `min(${a}, ${b})`)} / ${f(d.width)}; if (m < best.x) best = vec3(m, ${f(d.hot)}, ${f(d.width)}); }`;
  }).join('\n');
}

/** Żywa lawa: ciemna skorupa popękana na płyty, a w szczelinach żar. Płyty jadą w dół i rozchodzą się pośrodku. */
const LAVA = /* glsl */ `
  vec2 crust(vec2 q, float seed) {
    vec3 a = cells(vec3(q, seed));
    return vec2(a.y - a.x, a.z);
  }
  /** x = żar 0..1, y = wysokość skorupy. */
  vec2 lava(float s, float w, float hot, vec3 p) {
    float fast = max(0.0, 1.0 - w * w);
    float sum = 0.0, high = 0.0;
    for (int i = 0; i < 2; i++) {
      float ph = fract(uT / 9.0 + 0.5 * float(i)), k = 1.0 - abs(ph * 2.0 - 1.0);
      vec2 q = vec2(s * 74.0 - fast * (ph - 0.5) * 9.0 * 0.8, w * 2.1);
      q += vec2(1.5 * tn(vec3(q * 0.7, 3.0)) + 0.5 * tn(vec3(q * 2.3, 9.0)), 0.8 * tn(vec3(q * 0.8, 21.0)) + 0.3 * tn(vec3(q * 2.9, 5.0)));
      vec2 c = crust(q, float(i) * 7.0 + 0.5);
      float open = 0.05 + 0.30 * clamp(0.75 - s * 1.4 + 0.9 * tn(vec3(q * 0.45, 40.0)), 0.0, 1.0);
      sum += k * smoothstep(open, 0.0, c.x) * (0.5 + 0.5 * fast);
      high += k * smoothstep(0.0, 0.4, c.x) * (0.7 + 0.5 * c.y);
    }
    // Blisko krateru płynie prawie goły żar, dalej skorupa zakrywa coraz więcej.
    float bare = clamp(1.2 - s * 6.0, 0.0, 1.0) * smoothstep(0.95, 0.25, abs(w));
    float glow = max(sum, bare * (0.72 + 0.4 * tn(vec3(s * 190.0 - uT * 1.1, w * 4.0, 2.0))));
    return vec2(clamp(glow, 0.0, 1.0) * hot, high);
  }`;

export interface Land {
  group: THREE.Group;
  ground: Ground;
  /** Wyjęty kawałek góry: 0 = na swoim miejscu, 1 = odsunięty i niewidoczny. */
  take: (out: number) => void;
}

export function land(time: THREE.IUniform<number>, pulse: THREE.IUniform<number>, { uAge, uFresh, uPour, uWide, uReach, uRunny }: Dials): Land {
  const g = ground(), group = new THREE.Group();
  const uniforms = { uT: time, uN: { value: noiseTexture() }, uPulse: pulse, uAge, uFresh, uPour, uWide, uReach, uRunny };
  const vent = `vec3(0.0, ${f(FLOOR + 0.01)}, 0.0)`;
  const skin = () => matter({
    vertexColors: true, roughness: 0.93, env: 0.35, uniforms,
    head: `${TEXNOISE}${HEAT}${SHAPES}${LAVA}
      float gFlow, gGlow, gCrust, gS, gW, gHot;`,
    // Młodsza góra jest niższa. Żleby słabną przy przekroju i na brzegu, żeby powierzchnia trafiała w krawędzie ścian.
    move: `vec3 move(vec3 p) {
      if (uAge > 3.0) return vec3(0.0);
      float r = length(p.xz), bumps = smoothstep(0.0, 0.22, abs(atan(p.x, p.z)) - ${f(HALF)}) * smoothstep(1.0, 0.8, r);
      return vec3(0.0, min(0.0, once(r, uAge) + 0.7 * bumps * (p.y - cone(r)) - p.y), 0.0);
    }`,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      float r = length(p.xz);
      gW = (c.b - 0.5) / 0.22; gS = c.g; gHot = c.r > 0.995 ? (gS > 1.5 ? 0.2 : 1.0) : 0.0;
      float edge = tn(p * 90.0) * 0.16 + tn(p * 240.0) * 0.1;
      gFlow = gHot > 0.02 ? smoothstep(1.02, 0.86, abs(gW) + edge) : 0.0;
      gGlow = 0.0; gCrust = 0.0;
      vec3 n = cross(dFdx(p), dFdy(p));
      float nl = dot(n, n);
      n = nl > 0.0 ? n * inversesqrt(nl) : vec3(0.0, 1.0, 0.0);
      if (!(abs(n.x) + abs(n.y) + abs(n.z) < 4.0)) n = vec3(0.0, 1.0, 0.0);
      float steep = 1.0 - abs(n.y);
      float big = tfbm(p * 9.0, 4), fine = rough(p * 62.0, 6) * 0.6;
      // Popiół i żużel u góry, starsze lawy niżej, u podnóża zarośla.
      vec3 ash = mix(vec3(0.062, 0.057, 0.058), vec3(0.145, 0.125, 0.115), clamp(0.5 + big, 0.0, 1.0));
      vec3 rust = vec3(0.21, 0.082, 0.05);
      vec3 col = mix(ash, rust, clamp(smoothstep(0.24, 0.05, r + 0.09 * big) * 0.75 + 0.35 * smoothstep(0.1, 0.4, big), 0.0, 0.85));
      col = mix(col, vec3(0.19, 0.168, 0.148), smoothstep(0.42, 0.68, steep + 0.4 * fine) * 0.55);
      float green = smoothstep(0.50, 0.86, r + 0.30 * big + 0.12 * fine) * smoothstep(0.60, 0.30, steep);
      col = mix(col, mix(vec3(0.026, 0.036, 0.020), vec3(0.088, 0.086, 0.050), clamp(0.45 + 1.3 * fine, 0.0, 1.0)), green * 0.85);
      // Stożki pasożytnicze: świeży rdzawy żużel.
      for (int i = 0; i < 2; i++) {
        vec2 at = i == 0 ? ${v2(way(PARASITE.a).multiplyScalar(PARASITE.r))} : ${v2(way(SECOND.a).multiplyScalar(SECOND.r))};
        float d = length(p.xz - at) / (i == 0 ? ${f(PARASITE.size)} : ${f(SECOND.size)});
        col = mix(col, mix(vec3(0.125, 0.09, 0.08), vec3(0.29, 0.115, 0.07), smoothstep(0.7, 0.15, d + 0.4 * fine)), smoothstep(1.05, 0.75, d + 0.25 * fine));
      }
      col *= 1.0 + 0.75 * fine;
      if (gFlow > 0.0) {
        vec3 rockCol = (gHot > 0.5 ? vec3(0.052, 0.047, 0.05) : vec3(0.088, 0.078, 0.078)) * (1.0 + 1.3 * fine);
        if (gHot > 0.5) {
          vec2 l = lava(gS, gW, 1.0, p);
          gGlow = mix(l.x, 1.0, uRunny * (0.62 + 0.3 * tn(vec3(gS * 60.0 - uT * 0.9, gW * 2.0, 5.0)))) * smoothstep(1.0, 0.72, abs(gW)) * gFlow * smoothstep(uReach, uReach - 0.03, gS); gCrust = l.y;
        } else gCrust = 0.5 + 0.5 * tn(p * vec3(150.0, 150.0, 150.0));
        col = mix(col, rockCol, gFlow);
      }
      return col;
    }`,
    relief: /* glsl */ `float relief(vec3 p, float px) {
      float h = 0.0088 * rough(p * 38.0, 6);
      // Zmarszczona skorupa potoków.
      if (gFlow > 0.0) h += gFlow * (0.0035 * tn(p * 130.0) + 0.0022 * abs(tn(p * 260.0)));
      return h;
    }`,
    shine: /* glsl */ `vec3 shine(vec3 p, vec3 c) {
      vec3 e = vec3(0.0);
      if (gGlow > 0.0) e += heat(840.0 + 330.0 * gGlow * (1.0 - 0.32 * smoothstep(0.05, 0.6, gS)) * gHot) * smoothstep(0.08, 0.5, gGlow) * 1.25;
      // Blask lawy z krateru na jego ścianach i brzegach.
      vec3 d = p - ${vent};
      float l = length(d), r = length(p.xz);
      e += c * vec3(8.0, 2.2, 0.4) * exp(-l * 34.0) * (0.8 + 1.6 * uPulse) * smoothstep(${f(RIM * 1.35)}, ${f(RIM * 0.8)}, r);
      // Świeża lawa zbiega jęzorami od wierzchołka i stygnie: od żółtego przez czerwony do ciemnej skały.
      if (uFresh > 0.0) {
        float run = uPour * (0.8 + 0.55 * tn(vec3(normalize(p.xz + 1e-5) * 6.0, 1.5)) + 0.25 * tn(vec3(normalize(p.xz + 1e-5) * 19.0, 6.5)));
        e += heat(690.0 + 400.0 * uFresh * (0.72 + 0.45 * smoothstep(-0.3, 0.5, tfbm(vec3(p.x * 30.0, r * 16.0, p.z * 30.0), 3)))) * smoothstep(0.0, 0.25, uFresh) * smoothstep(run, run - 0.05, r);
      }
      // Odblask żywego potoku na jego brzegach.
      if (gHot > 0.5 && gFlow < 0.9 && gS < min(1.0, uReach)) e += c * vec3(5.0, 1.3, 0.25) * smoothstep(2.0, 0.9, abs(gW)) * exp(-max(0.0, gS) * 3.0) * 0.8;
      return e;
    }`,
  });
  const inside = () => matter({
    roughness: 0.88, env: 0.3, uniforms, head: `${TEXNOISE}${HEAT}${SHAPES}${GEOLOGY}
      float gMush, gOut, gGrain;`,
    // Komin w powiększeniu przecina skały, a nad młodszą górą nic jeszcze nie ma. Bez pokazu żaden z tych warunków niczego nie ucina.
    keep: `float keep(vec3 p) {
      float r = length(p.xz), hole = uWide > 0.0 && p.y > -0.5 ? r - pipe(p.y, uWide) : 1.0;
      return min(min(chamber(p), hole), once(r, uAge) - p.y);
    }`,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      gOut = chamber(p);
      gMush = 0.0;
      // Tuż przy soczewce jest sama kasza, więc skały tam nie liczymy.
      vec3 col = vec3(0.0);
      if (gOut > 0.008) col = rock(p, true); else { gHeat = 0.0; gHard = 0.5; }
      if (gOut < 0.085) {
        // Skały przy komorze przypieczone, a najbliżej niej kasza z kryształów i resztek stopu.
        float width = 0.036 + 0.016 * tn(p * 9.0) + 0.007 * tn(p * 31.0);
        col = mix(col, col * vec3(0.55, 0.36, 0.30), smoothstep(0.085, width, gOut));
        gMush = smoothstep(width + 0.0025, width - 0.0025, gOut);
        if (gMush > 0.0) {
          // Im bliżej soczewki, tym więcej stopu między kryształami i tym jest on gorętszy.
          float hot = smoothstep(width, 0.0, gOut);
          vec3 k = cells(p * 175.0);
          gGrain = k.z;
          float gap = smoothstep(0.06 + 0.16 * hot, 0.01, k.y - k.x);
          vec3 grain = k.z < 0.34 ? vec3(0.115, 0.13, 0.035) : k.z < 0.62 ? vec3(0.036, 0.034, 0.03) : vec3(0.17, 0.16, 0.15);
          col = mix(col, grain * (0.85 + 0.9 * rough(p * 260.0, 3)) * (1.0 - 0.7 * gap), gMush);
          gHeat = max(gHeat * (1.0 - gMush), gMush * (gap * (0.18 + 0.72 * hot) + 0.16 * hot * hot));
          gHard = mix(gHard, 1.0 - gap, gMush);
        }
      }
      return col;
    }`,
    relief: /* glsl */ `float relief(vec3 p, float px) {
      float keepHeat = gHeat, keepHard = gHard, keepMush = gMush;
      if (gMush < 1.0) rock(p, false);
      float h = 0.0036 * gHard + 0.0035 * tfbm(p * 30.0, 3);
      // Każdy kryształ kaszy ma własne pochylenie ściany.
      if (keepMush > 0.0) h = mix(h, 0.75 * dot(p, vec3(gGrain, fract(gGrain * 17.0), fract(gGrain * 61.0)) - 0.5), keepMush);
      gHeat = keepHeat; gHard = keepHard;
      return h;
    }`,
    shine: /* glsl */ `vec3 shine(vec3 p, vec3 c) {
      vec3 e = vec3(0.0);
      if (gHeat > 0.0) {
        float r = length(p.xz);
        float move = tn(vec3(p.x * 60.0, p.y * 60.0 - uT * 0.9, p.z * 60.0));
        e = heat(760.0 + 390.0 * clamp(gHeat, 0.0, 1.0) + 70.0 * move * gHeat) * smoothstep(0.0, 0.4, gHeat);
      }
      float r0 = length(p.xz), side = r0 - (uWide > 0.0 ? pipe(p.y, uWide) : 0.018), up = uFresh > 0.0 ? once(r0, uAge) - p.y : 1.0;
      // Najmłodsza warstwa, ta sama co na zboczach.
      if (up < 0.03) e += heat(690.0 + 420.0 * uFresh) * smoothstep(0.03, 0.015, up) * smoothstep(0.0, 0.25, uFresh) * smoothstep(uPour, 0.8 * uPour, r0);
      // Ciepły blask komory i komina na skałach tuż obok.
      e += c * vec3(2.6, 0.62, 0.1) * (0.9 * exp(-max(0.0, gOut) * 30.0) + 0.55 * exp(-max(0.0, side) * 46.0) * smoothstep(-0.5, -0.4, p.y) * smoothstep(0.42, 0.30, p.y));
      return e;
    }`,
  });
  const slopesMesh = new THREE.Mesh(slopes(g, HALF, TAU - HALF, TURNS), skin()), cut = new THREE.Mesh(walls(g), inside());
  slopesMesh.name = 'zbocza';
  cut.name = 'przekrój';
  for (const m of [slopesMesh, cut]) m.castShadow = m.receiveShadow = true;
  // Kawałek, który stąd wyjęto: w pokazie wraca na chwilę na swoje miejsce.
  let gone = 1;
  const slice = fading(new THREE.Group(), () => 1 - THREE.MathUtils.smoothstep(gone, 0.35, 1));
  slice.add(new THREE.Mesh(slopes(g, -HALF, HALF, SLICE), skin()), new THREE.Mesh(walls(g, true), inside()));
  group.add(slopesMesh, cut, slice);
  return { group, ground: g, take: (out) => { gone = out; slice.position.set(-0.1 * out, 0, 0.42 * out); } };
}

const v2 = (p: THREE.Vector3) => `vec2(${f(p.x)}, ${f(p.z)})`;
