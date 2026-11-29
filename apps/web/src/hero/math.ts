/**
 * Mała matematyka sceny otwarcia: wektory, macierze 3×3 i 4×4 (kolumnami, jak w GLSL) oraz powtarzalny
 * generator liczb losowych. Bez zależności – scena strony głównej nie może dociągać three.js.
 */

export type V3 = [number, number, number];
/** Macierz 3×3 zapisana kolumnami. */
export type M3 = [number, number, number, number, number, number, number, number, number];
/** Macierz 4×4 zapisana kolumnami. */
export type M4 = Float32Array;

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** Dwa wektory jednostkowe prostopadłe do `d` (do budowania rurek wokół krzywej). */
export function basis(d: V3): [V3, V3] {
  const ref: V3 = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = norm(cross(ref, d));
  return [u, cross(d, u)];
}

export const ID3: M3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];

/** Obrót wokół X: dodatni kąt przechyla +Y w stronę +Z (ku widzowi). */
export function rotX(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [1, 0, 0, 0, c, s, 0, -s, c];
}
/** Obrót wokół Y: dodatni kąt przenosi +Z w stronę +X. */
export function rotY(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [c, 0, -s, 0, 1, 0, s, 0, c];
}
/** Obrót wokół Z: dodatni kąt przenosi +X w stronę +Y. */
export function rotZ(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [c, s, 0, -s, c, 0, 0, 0, 1];
}

/** a · b (najpierw b, potem a). */
export function mul3(a: M3, b: M3): M3 {
  const o = [0, 0, 0, 0, 0, 0, 0, 0, 0] as M3;
  for (let c = 0; c < 3; c++)
    for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r]! * b[c * 3]! + a[3 + r]! * b[c * 3 + 1]! + a[6 + r]! * b[c * 3 + 2]!;
  return o;
}

/** Macierz odwrotna do obrotu (transpozycja). */
export const transpose3 = (m: M3): M3 => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];

/** Najkrótszy obrót przenoszący wektor jednostkowy `u` na wektor jednostkowy `v`. */
export function rotBetween(u: V3, v: V3): M3 {
  const k = cross(u, v);
  const c = dot(u, v);
  const s2 = dot(k, k);
  if (s2 < 1e-10) {
    if (c > 0) return ID3;
    // obrót o 180° wokół dowolnej osi prostopadłej do `u`
    const [a] = basis(u);
    return [2 * a[0] * a[0] - 1, 2 * a[0] * a[1], 2 * a[0] * a[2], 2 * a[0] * a[1], 2 * a[1] * a[1] - 1, 2 * a[1] * a[2], 2 * a[0] * a[2], 2 * a[1] * a[2], 2 * a[2] * a[2] - 1];
  }
  const f = (1 - c) / s2;
  const [x, y, z] = k;
  return [1 - f * (y * y + z * z), z + f * x * y, -y + f * x * z, -z + f * x * y, 1 - f * (x * x + z * z), x + f * y * z, y + f * x * z, -x + f * y * z, 1 - f * (x * x + y * y)];
}

export function apply3(m: M3, v: V3): V3 {
  return [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
}

export function perspective(fovY: number, aspect: number, near: number, far: number): M4 {
  const f = 1 / Math.tan(fovY / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) / (near - far);
  m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}

/** Macierz widoku oraz osie kamery (prawo, góra, przód) – osie przydają się w shaderze planety. */
export function lookAt(eye: V3, target: V3, up: V3): { view: M4; right: V3; up: V3; fwd: V3 } {
  const z = norm(sub(eye, target));
  const x = norm(cross(up, z));
  const y = cross(z, x);
  const m = new Float32Array(16);
  m[0] = x[0];
  m[1] = y[0];
  m[2] = z[0];
  m[4] = x[1];
  m[5] = y[1];
  m[6] = z[1];
  m[8] = x[2];
  m[9] = y[2];
  m[10] = z[2];
  m[12] = -dot(x, eye);
  m[13] = -dot(y, eye);
  m[14] = -dot(z, eye);
  m[15] = 1;
  return { view: m, right: x, up: y, fwd: scale(z, -1) };
}

export function mul4(a: M4, b: M4): M4 {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r]! * b[c * 4]! + a[4 + r]! * b[c * 4 + 1]! + a[8 + r]! * b[c * 4 + 2]! + a[12 + r]! * b[c * 4 + 3]!;
  return o;
}

/** Przesunięcie obrazu w przestrzeni ekranu (jak obiektyw z przesuwem): clip.xy += shift · clip.w. */
export function lensShift(m: M4, sx: number, sy: number): M4 {
  for (let c = 0; c < 4; c++) {
    m[c * 4] = m[c * 4]! + sx * m[c * 4 + 3]!;
    m[c * 4 + 1] = m[c * 4 + 1]! + sy * m[c * 4 + 3]!;
  }
  return m;
}

/* ───────────────────────── losowość ───────────────────────── */

export type Rng = () => number;

/** mulberry32 – ten sam układ cząstek przy każdym wejściu (łatwiej dopracować kadr, brak „pechowych” losowań). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rozkład normalny (Box–Muller). */
export function gauss(r: Rng): number {
  let u = r();
  if (u < 1e-9) u = 1e-9;
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** Losowy kierunek na sferze jednostkowej. */
export function onSphere(r: Rng): V3 {
  const y = 2 * r() - 1;
  const a = 2 * Math.PI * r();
  const s = Math.sqrt(Math.max(0, 1 - y * y));
  return [s * Math.cos(a), y, s * Math.sin(a)];
}

export const TAU = Math.PI * 2;
