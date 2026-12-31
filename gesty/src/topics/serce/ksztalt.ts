import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { matter, shadowOf } from '../matter';
import { blend, noise, surface, weld } from '../mesh';

/**
 * Kształt serca i jego ruch. 1 jednostka = ok. 6,5 cm, patrzymy od przodu: lewa strona człowieka jest po prawej stronie ekranu.
 * Bryłę opisuje funkcja odległości: mięsień, przedsionki i naczynia z zewnątrz minus to samo od środka, a z przodu cięcie.
 */
export type Vec = THREE.Vector3;
type Num = (x: number, y: number, z: number) => number;

// --- miejsca, z których korzystają też zastawki i krew ---
export const PLACE = {
  mitral: V(0.365, 0.15, -0.01), tricuspid: V(-0.275, 0.05, 0.0), aortic: V(0.155, 0.145, -0.03), pulmonary: V(0.0, 0.34, 0.2),
  /** Miejsce, które samo wysyła sygnał do bicia, i czubek serca: stąd prąd wraca w górę po ścianach komór. */
  spark: V(-0.42, 0.5, 0.06), tip: V(0.47, -0.87, 0.05),
};
export const AORTA = [V(0.18, 0.07, -0.01), V(0.12, 0.25, -0.06), V(0.02, 0.46, -0.09), V(-0.035, 0.66, -0.05), V(0.03, 0.84, -0.07), V(0.17, 0.93, -0.15), V(0.33, 0.9, -0.29), V(0.43, 0.76, -0.41), V(0.47, 0.5, -0.47), V(0.47, 0.22, -0.48)];
export const LUNG = [V(-0.03, 0.2, 0.17), V(0.0, 0.34, 0.2), V(0.07, 0.5, 0.17), V(0.17, 0.63, 0.05), V(0.24, 0.68, -0.06)];
export const LUNG_R = [V(0.24, 0.68, -0.06), V(0.06, 0.65, -0.27), V(-0.3, 0.61, -0.3), V(-0.76, 0.57, -0.27)];
export const LUNG_L = [V(0.24, 0.68, -0.06), V(0.44, 0.69, -0.17), V(0.82, 0.69, -0.2)];
export const CAVA = [V(-0.45, 1.02, -0.06), V(-0.465, 0.72, -0.05), V(-0.46, 0.38, -0.05)];
export const CAVA_LOW = [V(-0.47, -0.42, -0.18), V(-0.48, -0.14, -0.13), V(-0.46, 0.14, -0.08)];
export const VEINS = [[V(0.93, 0.49, -0.15), V(0.56, 0.44, -0.12)], [V(0.9, 0.26, -0.18), V(0.56, 0.33, -0.14)], [V(-0.8, 0.42, -0.37), V(-0.2, 0.43, -0.38), V(0.28, 0.42, -0.22)], [V(-0.78, 0.25, -0.36), V(-0.2, 0.3, -0.37), V(0.28, 0.34, -0.22)]];

const { max, min, exp, sqrt } = Math;
/** `Math.hypot` jest kilka razy wolniejsze, a liczymy to miliony razy. */
const hypot = (x: number, y: number, z: number) => sqrt(x * x + y * y + z * z);
const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Odległość od odcinka o zmiennym promieniu. */
function cone(a: Vec, b: Vec, ra: number, rb: number): Num {
  const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z, l = bx * bx + by * by + bz * bz;
  return (x, y, z) => {
    const px = x - a.x, py = y - a.y, pz = z - a.z, h = clamp((px * bx + py * by + pz * bz) / l);
    return hypot(px - bx * h, py - by * h, pz - bz * h) - ra - (rb - ra) * h;
  };
}
const egg = (c: Vec, rx: number, ry: number, rz: number): Num => (x, y, z) => (hypot((x - c.x) / rx, (y - c.y) / ry, (z - c.z) / rz) - 1) * min(rx, ry, rz);

/** Naczynie: łamana o gładko zaokrąglonych załamaniach i prosto uciętym końcu. */
function vessel(points: Vec[], r: number, open: [boolean, boolean], count = points.length * 3): { d: Num; ends: Num } {
  const p = new THREE.CatmullRomCurve3(points).getSpacedPoints(count), box = new THREE.Box3().setFromPoints(p).expandByScalar(r + 0.12);
  const parts = p.slice(1).map((q, i) => cone(p[i], q, 0, 0));
  const cap = (end: Vec, before: Vec): Num => { const n = end.clone().sub(before).normalize(), k = n.dot(end); return (x, y, z) => x * n.x + y * n.y + z * n.z - k; };
  const caps = [open[0] ? cap(p[0], p[1]) : null, open[1] ? cap(p[count], p[count - 1]) : null].filter((c) => c !== null);
  return {
    // Daleko od naczynia wystarczy odległość od jego pudełka.
    d: (x, y, z) => {
      const o = hypot(max(box.min.x - x, x - box.max.x, 0), max(box.min.y - y, y - box.max.y, 0), max(box.min.z - z, z - box.max.z, 0));
      if (o > 0.02) return o + r + 0.1;
      let d = 9;
      for (let i = 0; i < parts.length; i++) { const e = parts[i](x, y, z); if (e < d) d = e; }
      return d;
    },
    ends: (x, y, z) => { let d = -9; for (const c of caps) d = max(d, c(x, y, z)); return d; },
  };
}

/** Powierzchnia cięcia: płaska, a przy tętnicy płucnej wysunięta do przodu, żeby ta tętnica została i też była rozcięta. */
export const cut = (x: number, y: number) => 0.19 * exp(-(((x - 0.0) / 0.125) ** 2) - ((y - 0.4) / 0.2) ** 2);
const KEEP = 'float keep(vec3 p) { vec2 q = vec2(p.x / 0.125, (p.y - 0.4) / 0.2); return 0.19 * exp(-dot(q, q)) - p.z; }';
/** Położenie względem płaszczyzny między przedsionkami a komorami: dodatnie nad nią. */
const above = (x: number, y: number) => (y - 0.095) * 0.989 - (x - 0.045) * 0.148;

function build() {
  const lvTop = cone(V(0.33, 0.02, 0), V(0.4, -0.27, 0.01), 0.33, 0.325), lvTip = cone(V(0.4, -0.27, 0.01), V(0.455, -0.57, 0.03), 0.325, 0.228), lvOut: Num = (x, y, z) => min(lvTop(x, y, z), lvTip(x, y, z)), lvIn = cone(V(0.32, 0.04, 0), V(0.455, -0.6, 0.02), 0.19, 0.06);
  const rvOut = cone(V(-0.18, -0.05, 0.05), V(0.3, -0.56, 0.06), 0.275, 0.185), rvIn = cone(V(-0.17, -0.05, 0.045), V(0.25, -0.52, 0.055), 0.215, 0.1);
  const wayOut = cone(V(-0.08, -0.04, 0.11), V(0.0, 0.33, 0.2), 0.19, 0.14), wayIn = cone(V(-0.07, -0.06, 0.1), V(0.0, 0.34, 0.2), 0.14, 0.1);
  const raOut = egg(V(-0.45, 0.27, -0.03), 0.255, 0.3, 0.25), raIn = egg(V(-0.45, 0.27, -0.03), 0.215, 0.26, 0.21);
  const laOut = egg(V(0.42, 0.41, -0.1), 0.265, 0.225, 0.235), laIn = egg(V(0.42, 0.41, -0.1), 0.225, 0.185, 0.195);
  const earR = cone(V(-0.4, 0.42, 0.1), V(-0.15, 0.44, 0.24), 0.13, 0.055), earL = cone(V(0.6, 0.42, 0.0), V(0.34, 0.33, 0.21), 0.105, 0.04);
  const earRIn = cone(V(-0.4, 0.42, 0.1), V(-0.2, 0.44, 0.22), 0.095, 0.03);
  const doorL = cone(V(0.4, 0.3, -0.05), V(0.355, 0.03, 0), 0.135, 0.135), doorR = cone(V(-0.36, 0.17, -0.02), V(-0.22, -0.07, 0.01), 0.145, 0.145);
  const root = cone(V(0.215, 0.0, 0.0), V(0.15, 0.17, -0.035), 0.085, 0.095), bulb = egg(V(0.142, 0.2, -0.045), 0.125, 0.11, 0.125);
  // Brodawki, od których biegną linki zastawek.
  const pegs = [cone(V(0.6, -0.45, -0.05), V(0.468, -0.2, -0.045), 0.055, 0.028), cone(V(0.33, -0.56, -0.05), V(0.315, -0.24, -0.05), 0.05, 0.026), cone(V(0.16, -0.5, -0.05), V(-0.06, -0.27, -0.045), 0.045, 0.024), cone(V(-0.3, -0.36, -0.06), V(-0.215, -0.22, -0.045), 0.05, 0.024)];

  const aorta = vessel(AORTA, 0.125, [false, true], 18), lung = vessel(LUNG, 0.125, [false, false], 7), lungR = vessel(LUNG_R, 0.09, [false, true], 8), lungL = vessel(LUNG_L, 0.09, [false, true], 5);
  const cava = vessel(CAVA, 0.1, [true, false], 3), low = vessel(CAVA_LOW, 0.11, [true, false], 3), veins = VEINS.map((v) => vessel(v, 0.066, [true, false], v.length === 2 ? 1 : 4));
  const arch = [[V(0.0, 0.88, -0.07), V(-0.06, 1.0, -0.06), V(-0.14, 1.1, -0.05)], [V(0.14, 0.94, -0.13), V(0.13, 1.03, -0.13), V(0.11, 1.13, -0.13)], [V(0.29, 0.92, -0.25), V(0.31, 1.02, -0.25), V(0.37, 1.12, -0.25)]].map((v, i) => ({ ...vessel(v, 0.06, [false, true], 3), r: i ? 0.042 : 0.055 }));

  /** Odległości poszczególnych części, wspólne dla bryły i dla barw. */
  const at = { muscle: 0, atria: 0, red: 0, blue: 0, veinRed: 0, veinBlue: 0, inside: 0, right: 0, left: 0, pipe: 0, strong: 0 };
  const measure = (x: number, y: number, z: number, fine = true) => {
    const lo = lvOut(x, y, z), s = above(x, y);
    at.strong = lo;
    at.muscle = blend(blend(lo, rvOut(x, y, z), 0.1), wayOut(x, y, z), 0.09);
    at.atria = min(blend(raOut(x, y, z), earR(x, y, z), 0.05), blend(laOut(x, y, z), earL(x, y, z), 0.05));
    const a = aorta.d(x, y, z), l = lung.d(x, y, z), lr = min(lungR.d(x, y, z), lungL.d(x, y, z)), c = cava.d(x, y, z), w = low.d(x, y, z);
    let v = 9, ve = -9, b = 9, be = -9, bi = 9;
    for (const q of veins) { const d = q.d(x, y, z); if (d < v) { v = d; ve = q.ends(x, y, z); } }
    for (const q of arch) { const d = q.d(x, y, z) - q.r; if (d < b) { b = d; be = q.ends(x, y, z); bi = d + 0.028; } }
    const aortaOut = max(min(a - 0.122, bulb(x, y, z)), aorta.ends(x, y, z));
    at.red = blend(aortaOut, max(b, be), 0.03);
    at.blue = blend(l - 0.122, max(lr - 0.086, lungR.ends(x, y, z), lungL.ends(x, y, z)), 0.05);
    at.veinBlue = min(max(c - 0.1, cava.ends(x, y, z)), max(w - 0.108, low.ends(x, y, z)));
    at.veinRed = max(v - 0.064, ve);
    // Wnętrze: jamy połączone otworami zastawek. Beleczki mięśnia widać tylko w komorach, głównie na dole.
    const deep = fine ? clamp((-0.05 - y) * 2.6) : 0;
    const ridges = deep > 0 ? deep * 0.03 * (Math.abs(noise(x * 13 + 2, y * 6, z * 13)) + 0.5 * Math.abs(noise(x * 25, y * 11 + 4, z * 25)) - 0.35) : 0;
    let lv = max(min(lvIn(x, y, z), root(x, y, z)), s - 0.03) + ridges, rv = max(rvIn(x, y, z), s - 0.02) + ridges;
    for (let i = 0; i < 4; i++) { const p = pegs[i](x, y, z); if (i < 2) lv = -blend(-lv, p, 0.03); else rv = -blend(-rv, p, 0.03); }
    const aortaIn = min(max(a - 0.094, 0.1 - y), bulb(x, y, z) + 0.03), lungIn = min(l - 0.096, lr - 0.058);
    const ra = min(blend(raIn(x, y, z), earRIn(x, y, z), 0.04), c - 0.072, w - 0.08, doorR(x, y, z));
    const la = min(max(laIn(x, y, z), 0.022 - aortaOut), v - 0.036, max(doorL(x, y, z), 0.02 - aortaOut));
    // Przegroda jest całą ścianą lewej komory: prawa komora ją tylko opasuje.
    const rvAll = min(max(rv, -lo), max(wayIn(x, y, z), 0.02 - aortaOut));
    at.pipe = min(aortaIn, lungIn, bi);
    at.right = min(ra, rvAll, lungIn);
    at.left = min(la, lv, aortaIn, bi);
    // Między jamą a światem zawsze zostaje ściana, także za nasadą aorty, gdzie bryły tylko się stykają.
    if (x > -0.12 && y < 0.36) { const wall = outer() + 0.03 - max(0, y - 0.3) * 9 - max(0, -0.04 - x) * 9; at.right = max(at.right, wall); at.left = max(at.left, wall); }
    at.inside = min(at.right, at.left);
    return at;
  };
  const outer = () => min(blend(at.muscle, at.atria, 0.045), blend(at.red, blend(at.blue, blend(at.veinRed, at.veinBlue, 0.02), 0.02), 0.02));
  return { measure, outer };
}

const PAINT = {
  muscle: new THREE.Color('#9a3830'), atria: new THREE.Color('#b5574c'), fat: new THREE.Color('#e6c183'), red: new THREE.Color('#d8655a'), blue: new THREE.Color('#5f78b8'), veinBlue: new THREE.Color('#54699f'), veinRed: new THREE.Color('#c65f58'),
  flesh: new THREE.Color('#9c2f2a'), right: new THREE.Color('#9a5a78'), left: new THREE.Color('#d2706a'), vessel: new THREE.Color('#ecc3b4'),
};

// --- ruch ---
/** Osie i siła ściskania: mięsień prawie nie zmienia objętości, więc gdy jama maleje, ściana grubieje. */
const PULL = { la: V(0.32, 0.1, 0), lb: V(0.49, -0.66, 0.02), lc: 0.034, le: 0.038, ra: V(-0.14, 0.02, 0.05), rb: V(0.24, -0.52, 0.055), rc: 0.021, re: 0.027 };
const G = (v: Vec) => `vec3(${v.x.toFixed(4)}, ${v.y.toFixed(4)}, ${v.z.toFixed(4)})`;
const LA = V(0.42, 0.41, -0.1), RA = V(-0.45, 0.27, -0.03);
/** `uSqueeze`: ściśnięcie komór i przedsionków. `uSpark`: dokąd dobiegł prąd w przedsionkach i od czubka komór, jego siła, przygaszenie reszty. */
export interface Drive extends Record<string, THREE.IUniform> { uSqueeze: { value: THREE.Vector2 }; uSpark: { value: THREE.Vector4 } }
export const BEAT = /* glsl */ `
  vec3 pull(vec3 p, vec3 a, vec3 b, float c, float e) {
    vec3 ab = b - a, d = p - a;
    d -= ab * clamp(dot(d, ab) / dot(ab, ab), 0.0, 1.0);
    return d * (sqrt(max(0.0, 1.0 - c / (dot(d, d) + e))) - 1.0);
  }
  vec3 beat(vec3 p) {
    float s = (p.y - 0.095) * 0.989 - (p.x - 0.045) * 0.148, w = 1.0 - smoothstep(-0.1, 0.1, s);
    // W kroku o prądzie komory ściskają się dopiero za jego czołem, od czubka w górę.
    float v = uSqueeze.x * mix(1.0, smoothstep(0.0, 0.45, uSpark.y - distance(p, ${G(PLACE.tip)})), uSpark.z);
    vec3 q = p + (pull(p, ${G(PULL.la)}, ${G(PULL.lb)}, ${PULL.lc}, ${PULL.le}) + pull(p, ${G(PULL.ra)}, ${G(PULL.rb)}, ${PULL.rc}, ${PULL.re})) * w * v;
    q += vec3(0.013, -0.052, 0.0) * exp(-s * s * 9.0) * v;
    vec3 l = p - ${G(LA)}, r = p - ${G(RA)};
    q -= (l * exp(-dot(l, l) * 14.0) + r * exp(-dot(r, r) * 11.0)) * 0.24 * uSqueeze.y * (1.0 - w);
    return q;
  }`;

/** To samo co `beat` w shaderze, dla zastawek, krwi i podpisów. */
export function beat(p: Vec, v: number, a: number, out: Vec): Vec {
  const s = above(p.x, p.y), t = clamp((s + 0.1) / 0.2), w = 1 - t * t * (3 - 2 * t);
  out.copy(p);
  if (v > 0) {
    pull(p, PULL.la, PULL.lb, PULL.lc, PULL.le, w * v, out);
    pull(p, PULL.ra, PULL.rb, PULL.rc, PULL.re, w * v, out);
    const k = exp(-s * s * 9) * v;
    out.x += 0.013 * k;
    out.y -= 0.052 * k;
  }
  if (a !== 0) for (const [c, n] of [[LA, 14], [RA, 11]] as const) {
    const x = p.x - c.x, y = p.y - c.y, z = p.z - c.z, k = exp(-(x * x + y * y + z * z) * n) * 0.24 * a * (1 - w);
    out.x -= x * k; out.y -= y * k; out.z -= z * k;
  }
  return out;
}
function pull(p: Vec, a: Vec, b: Vec, c: number, e: number, w: number, out: Vec) {
  const ax = b.x - a.x, ay = b.y - a.y, az = b.z - a.z;
  let x = p.x - a.x, y = p.y - a.y, z = p.z - a.z;
  const h = clamp((x * ax + y * ay + z * az) / (ax * ax + ay * ay + az * az));
  x -= ax * h; y -= ay * h; z -= az * h;
  const k = (sqrt(max(0, 1 - c / (x * x + y * y + z * z + e))) - 1) * w;
  out.x += x * k; out.y += y * k; out.z += z * k;
}
export const MOVE = 'vec3 move(vec3 p) { return beat(p) - p; }';

/** Naczynia, które karmią sam mięsień serca: punkty na przodzie i na bokach, potem dociśnięte do powierzchni. */
const BRANCHES: { r: [number, number]; vein?: boolean; at: [number, number, number][] }[] = [
  { r: [0.021, 0.009], at: [[0.17, 0.33, 1], [0.2, 0.2, 1], [0.2, 0.04, 1], [0.25, -0.14, 1], [0.3, -0.34, 1], [0.38, -0.55, 1], [0.44, -0.74, 1], [0.47, -0.86, 0.6]] },
  { r: [0.013, 0.005], at: [[0.21, 0.1, 1], [0.34, 0.02, 1], [0.47, -0.12, 1], [0.57, -0.3, 0.8]] },
  { r: [0.012, 0.005], at: [[0.24, -0.1, 1], [0.38, -0.2, 1], [0.49, -0.36, 1], [0.58, -0.52, 0.7]] },
  { r: [0.01, 0.004], at: [[0.3, -0.32, 1], [0.41, -0.44, 1], [0.5, -0.6, 1]] },
  { r: [0.01, 0.004], at: [[0.21, -0.02, 1], [0.1, -0.12, 1], [0.05, -0.26, 1]] },
  { r: [0.009, 0.004], at: [[0.28, -0.26, 1], [0.19, -0.36, 1], [0.15, -0.5, 1]] },
  { r: [0.021, 0.01], at: [[-0.02, 0.27, 1], [-0.13, 0.25, 1], [-0.24, 0.14, 1], [-0.34, -0.01, 1], [-0.4, -0.17, 0.7], [-0.36, -0.32, 0.4], [-0.2, -0.46, 0]] },
  { r: [0.012, 0.005], at: [[-0.36, -0.07, 0.9], [-0.25, -0.2, 1], [-0.12, -0.36, 1], [0.03, -0.52, 1], [0.17, -0.66, 1]] },
  { r: [0.01, 0.004], at: [[-0.27, 0.09, 1], [-0.15, 0.02, 1], [-0.05, -0.1, 1], [-0.0, -0.24, 1]] },
  { r: [0.016, 0.007], at: [[0.24, 0.27, 1], [0.42, 0.2, 1], [0.58, 0.12, 0.7], [0.68, 0.02, 0.1], [0.66, -0.12, -0.5]] },
  { r: [0.011, 0.005], at: [[0.62, 0.07, 0.5], [0.66, -0.1, 0.4], [0.68, -0.28, 0.2], [0.66, -0.48, 0]] },
  { r: [0.019, 0.007], vein: true, at: [[0.3, 0.17, 1], [0.255, 0.05, 1], [0.3, -0.14, 1], [0.355, -0.34, 1], [0.43, -0.54, 1], [0.48, -0.72, 1]] },
  { r: [0.011, 0.005], vein: true, at: [[0.29, -0.06, 1], [0.44, -0.24, 1], [0.54, -0.42, 0.9]] },
  { r: [0.011, 0.005], vein: true, at: [[-0.31, -0.06, 1], [-0.17, -0.2, 1], [-0.02, -0.38, 1], [0.12, -0.56, 1]] },
];

type Test = (x: number, y: number, z: number) => boolean;
/**
 * Lista trójkątów po jednej stronie cięcia. Bez `deep`: te, które w całości leżą za granicą `out`.
 * Z `deep`: pas przy cięciu, czyli bez tych całkiem przed `out` i bez tych całkiem głęboko.
 */
function trim(g: THREE.BufferGeometry, out: Test, deep: Test | null): number[] {
  const p = g.attributes.position as THREE.BufferAttribute, of = (t: Test) => Array.from({ length: p.count }, (_, i) => t(p.getX(i), p.getY(i), p.getZ(i)));
  const gone = of(out), low = deep && of(deep), index = g.index!, list: number[] = [];
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    if (low ? !(gone[a] && gone[b] && gone[c]) && !(low[a] && low[b] && low[c]) : !(gone[a] || gone[b] || gone[c])) list.push(a, b, c);
  }
  return list;
}

/**
 * Obszar, w którym v < 0, na powierzchni cięcia; brzeg wypada dokładnie tam, gdzie v = 0. `v` to siatka o oczku `h` od punktu `lo`,
 * `row` punktów w rzędzie; `step` bierze co drugi. Atrybut `deep` mówi, jak daleko do brzegu.
 */
function slice(v: Float32Array, row: number, lo: Vec, h: number, step = 1): THREE.BufferGeometry {
  const nx = row - 1, ny = v.length / row - 1, pos: number[] = [], deep: number[] = [], index: number[] = [], known = new Map<number, number>();
  const node = (a: number, b: number): number => {
    const key = a === b ? a : min(a, b) * row * (ny + 1) + max(a, b) + row * (ny + 1), was = known.get(key);
    if (was !== undefined) return was;
    const t = a === b ? 0 : v[a] / (v[a] - v[b]), ax = a % row, ay = (a - ax) / row, bx = b % row, by = (b - bx) / row, x = lo.x + (ax + (bx - ax) * t) * h, y = lo.y + (ay + (by - ay) * t) * h;
    pos.push(x, y, cut(x, y));
    deep.push(a === b ? -v[a] : 0);
    known.set(key, pos.length / 3 - 1);
    return pos.length / 3 - 1;
  };
  for (let j = 0; j + step <= ny; j += step) for (let i = 0; i + step <= nx; i += step) {
    const c = [i + row * j, i + step + row * j, i + step + row * (j + step), i + row * (j + step)], ring: number[] = [];
    for (let k = 0; k < 4; k++) {
      const a = c[k], b = c[(k + 1) % 4];
      if (v[a] < 0) ring.push(node(a, a));
      if (v[a] < 0 !== v[b] < 0) ring.push(node(a, b));
    }
    for (let k = 2; k < ring.length; k++) index.push(ring[0], ring[k - 1], ring[k]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('deep', new THREE.Float32BufferAttribute(deep, 1));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Części przekroju, które pokaz potrafi podświetlić: prawa i lewa połowa jam, cienka i gruba ściana komór oraz całe komory. */
export type Part = 'right' | 'left' | 'thin' | 'thick' | 'pumps';
export interface Shape { whole: THREE.Group; half: THREE.Group; parts: Record<Part, THREE.BufferGeometry> }

export function shape(uniforms: Drive): Shape {
  const { measure, outer } = build();
  const MIN = V(-0.86, -0.96, -0.66), MAX = V(0.96, 1.16, 0.46);

  // Naczynia wieńcowe: każdy punkt schodzi po promieniu do powierzchni serca.
  const skin = (x: number, y: number, z: number) => { measure(x, y, z, false); return outer(); };
  const press = (x: number, y: number, side: number): Vec => {
    const p = V(x, y, side * 0.42), e = 0.004;
    for (let i = 0; i < 24; i++) {
      const d = skin(p.x, p.y, p.z) - 0.004;
      if (Math.abs(d) < 0.001) break;
      const gx = skin(p.x + e, p.y, p.z) - d, gy = skin(p.x, p.y + e, p.z) - d, gz = skin(p.x, p.y, p.z + e) - d, l = hypot(gx - 0.004, gy - 0.004, gz - 0.004) || 1;
      p.x -= ((gx - 0.004) / l) * d; p.y -= ((gy - 0.004) / l) * d; p.z -= ((gz - 0.004) / l) * d;
    }
    return p;
  };
  const groove: { p: Vec; r: number }[] = [], tubes: { red: THREE.BufferGeometry[]; blue: THREE.BufferGeometry[] } = { red: [], blue: [] };
  for (const [n, b] of BRANCHES.entries()) {
    const flat = new THREE.CatmullRomCurve3(b.at.map(([x, y, s]) => V(x, y, s))).getSpacedPoints(b.at.length * 7);
    const pts = flat.map((q, i) => press(q.x + 0.013 * noise(i * 0.33, n * 3.1, 0), q.y + 0.013 * noise(i * 0.33, n * 3.1, 7), q.z));
    // Uśrednienie usuwa skoki tam, gdzie promień mija krawędź innego naczynia.
    for (let k = 0; k < 2; k++) for (let i = 1; i < pts.length - 1; i++) pts[i].lerp(pts[i - 1].clone().add(pts[i + 1]).multiplyScalar(0.5), 0.5);
    const c = new THREE.CatmullRomCurve3(pts), along = pts.length * 3, g = new THREE.TubeGeometry(c, along, 1, 10), a = g.attributes.position as THREE.BufferAttribute, o = V(0, 0, 0), w = V(0, 0, 0);
    for (let i = 0; i < a.count; i++) {
      const k = Math.floor(i / 11) / along;
      c.getPointAt(k, o);
      w.fromBufferAttribute(a, i).sub(o).multiplyScalar(b.r[0] + (b.r[1] - b.r[0]) * k).add(o);
      a.setXYZ(i, w.x, w.y, w.z);
    }
    (b.vein ? tubes.blue : tubes.red).push(g);
    pts.forEach((p, i) => { if (i % 2 === 0) groove.push({ p, r: b.r[0] + (b.r[1] - b.r[0]) * (i / pts.length) }); });
  }
  // Rowek między przedsionkami a komorami wypełnia tłuszcz.
  const fat = (x: number, y: number, z: number) => {
    let best = 0;
    for (const { p, r } of groove) { const d = (x - p.x) ** 2 + (y - p.y) ** 2 + (z - p.z) ** 2, q = r * 5; if (d < q * q) best = max(best, (1 - sqrt(d) / (r * 3.4)) * clamp(r * 58)); }
    return best;
  };

  const c = new THREE.Color(), paint = (g: THREE.BufferGeometry, sliced: boolean) => {
    const a = g.attributes.position as THREE.BufferAttribute, out = new Float32Array(a.count * 3);
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i), q = measure(x, y, z), o = outer(), pipe = min(q.red, q.blue, q.veinRed, q.veinBlue), body = min(q.muscle, q.atria);
      const on = Math.abs(o) < Math.abs(q.inside);
      const mix = (to: THREE.Color, k: number) => c.lerp(to, clamp(k));
      if (sliced) {
        // Przekrój: czerwony mięsień, bledsze ściany naczyń i jasny brzeg wyściółki.
        c.copy(PAINT.flesh).lerp(PAINT.vessel, clamp((body - pipe) * 16 + 0.15) * 0.7);
        mix(PAINT.vessel, (0.011 - q.inside) * 90 * 0.75);
      } else if (on) {
        c.copy(PAINT.muscle);
        mix(PAINT.atria, (q.muscle - q.atria) * 30 + 0.5);
        const w = clamp((body - pipe) * 34 + 0.5);
        if (w > 0) { TMP.copy(q.red <= pipe ? PAINT.red : q.blue <= pipe ? PAINT.blue : q.veinRed <= pipe ? PAINT.veinRed : PAINT.veinBlue); c.lerp(TMP, w); }
        mix(PAINT.fat, (fat(x, y, z) - 0.12 + 0.3 * noise(x * 19, y * 19, z * 19)) * 1.25 * (1 - w * 0.8));
      } else {
        c.copy(q.right < q.left ? PAINT.right : PAINT.left);
        mix(PAINT.vessel, (0.03 - q.pipe) * 26);
        // Pod beleczkami widać barwę mięśnia.
        mix(PAINT.flesh, clamp((-0.05 - y) * 2) * 0.45);
      }
      c.toArray(out, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(out, 3));
    return g;
  };
  const size = MAX.clone().sub(MIN), cells = (h: number): [number, number, number] => [Math.round(size.x / h), Math.round(size.y / h), Math.round(size.z / h)];
  // Tylna połowa razem z wnętrzem; przód odcina shader, więc krawędź jest gładka z każdej odległości.
  const halfShape = surface((x, y, z) => { const q = measure(x, y, z); return max(outer(), -q.inside); }, MIN, V(MAX.x, MAX.y, 0.24), [138, 161, 68], 0.04);
  paint(halfShape, false);
  // Tylko wąski pas przy cięciu potrzebuje wycinania w shaderze; reszta jest dzięki temu dużo tańsza.
  const rim = halfShape.clone();
  rim.setIndex(trim(halfShape, (x, y, z) => z > cut(x, y) + 0.002, (x, y, z) => z < cut(x, y) - 0.03));
  halfShape.setIndex(trim(halfShape, (x, y, z) => z > cut(x, y) - 0.03, null));
  // Przekrój, odrobinę szerszy niż ściana, żeby nie było szpary przy brzegu. Z tych samych pomiarów są części do podświetlania.
  const h = 0.0062, nx = Math.ceil(size.x / h), ny = Math.ceil(size.y / h), row = nx + 1, field = () => new Float32Array(row * (ny + 1));
  const walls = field(), flat: Record<Part, Float32Array> = { right: field(), left: field(), thin: field(), thick: field(), pumps: field() };
  for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++, k++) {
    const x = MIN.x + i * h, y = MIN.y + j * h, q = measure(x, y, cut(x, y)), o = outer(), wall = max(o, -q.inside), low = max(wall, above(x, y) + 0.05);
    walls[k] = wall - 0.002;
    flat.right[k] = max(q.right, o);
    flat.left[k] = max(q.left, o);
    flat.thin[k] = max(low, 0.004 - q.strong);
    flat.thick[k] = max(low, q.strong);
    flat.pumps[k] = max(o, above(x, y));
  }
  const face = paint(slice(walls, row, MIN, h), true), part = (k: Part) => slice(flat[k], row, MIN, h, 2);
  const parts = { right: part('right'), left: part('left'), thin: part('thin'), thick: part('thick'), pumps: part('pumps') };
  const wholeShape = paint(surface((x, y, z) => { const q = measure(x, y, z, false); return max(outer() - 0.003, -q.pipe, y > 0.94 || Math.abs(x) > 0.7 || y < -0.34 ? -q.inside : -9); }, MIN, MAX, cells(0.0152), 0.04), false);

  const relief = /* glsl */ `float relief(vec3 p, float px) {
    // Włókna mięśnia biegną skośnie wokół serca.
    vec3 q = vec3(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6, p.z);
    return 0.004 * fbm(vec3(q.x * 16.0, q.y * 62.0, q.z * 30.0), 2, px * 62.0);
  }`;
  const shine = /* glsl */ `
  // Jasne czoło prądu i gasnący za nim ślad; x mówi, jak daleko już dobiegł.
  float wave(float d, float x) { float e = x - d; return smoothstep(-0.05, 0.0, e) * exp(-max(0.0, e) * 5.0); }
  vec3 shine(vec3 p, vec3 c) {
    if (uSpark.z < 0.004) return vec3(0.0);
    float s = (p.y - 0.095) * 0.989 - (p.x - 0.045) * 0.148, d = distance(p, ${G(PLACE.spark)}), up = smoothstep(-0.03, 0.05, s);
    float w = mix(wave(distance(p, ${G(PLACE.tip)}), uSpark.y), wave(d, uSpark.x), up);
    // Prąd biegnie tylko po mięśniu: naczynia (niebieskie i te nad sercem) go nie przewodzą.
    w *= smoothstep(0.62, 0.5, p.y) * smoothstep(0.0, 0.06, c.r - c.b) * (1.0 - up * (smoothstep(0.64, 0.7, p.x) + smoothstep(-0.71, -0.77, p.x)));
    return uSpark.z * (mix(vec3(0.9, 0.3, 0.05), vec3(1.5, 1.05, 0.5), w) * w + vec3(1.5, 1.05, 0.5) * exp(-d * d * 700.0) * exp(-uSpark.x * 2.5));
  }`;
  const look = (sliced: boolean) => matter({
    vertexColors: true, keep: sliced ? KEEP : undefined, roughness: 0.42, wet: 0.55, rim: '#3c0d0c', rimPower: 2.6, head: `${BEAT}`, move: MOVE, moveStep: 0.006, uniforms, relief, shine,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      vec3 q = vec3(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6, p.z);
      return c * (1.0 + 0.24 * fbm(vec3(q.x * 9.0, q.y * 44.0, q.z * 20.0), 2, px * 44.0)) * (1.0 - uSpark.w);
    }`,
  });
  const depth = shadowOf({ head: BEAT, move: MOVE, uniforms }), depthCut = shadowOf({ head: BEAT, move: MOVE, uniforms, keep: KEEP });
  const flesh = matter({
    vertexColors: true, roughness: 0.5, wet: 0.45, rim: '#3c0d0c', head: BEAT, move: MOVE, moveStep: 0.006, uniforms, shine,
    relief: 'float relief(vec3 p, float px) { vec3 q = vec3(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6, p.z); return 0.0022 * fbm(vec3(q.x * 14.0, q.y * 70.0, q.z * 30.0), 3, px * 70.0); }',
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      // Mięsień jest zbudowany z pęczków włókien.
      vec3 q = vec3(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6, p.z);
      return c * (1.0 + 0.4 * fbm(vec3(q.x * 12.0, q.y * 62.0, q.z * 20.0), 3, px * 62.0)) * (1.0 - uSpark.w);
    }`,
  });
  const back = new THREE.Mesh(halfShape, look(false)), edge = new THREE.Mesh(rim, look(true)), slab = new THREE.Mesh(face, flesh), half = new THREE.Group(), front = new THREE.Mesh(wholeShape, look(false));
  half.add(back, edge, slab);
  const thread = (g: THREE.BufferGeometry[], color: string) => new THREE.Mesh(weld(g), matter({ color, roughness: 0.36, wet: 0.7, rim: '#3c0d0c', head: BEAT, move: MOVE, moveStep: 0.004, uniforms, shine, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 - uSpark.w); }' }));
  const whole = new THREE.Group();
  whole.add(front, thread(tubes.red, '#c5362c'), thread(tubes.blue, '#5a5f96'));
  for (const m of [back, edge, slab, ...whole.children] as THREE.Mesh[]) { m.castShadow = m.receiveShadow = true; m.customDepthMaterial = m === edge ? depthCut : depth; m.frustumCulled = false; }
  return { whole, half, parts };
}
const TMP = new THREE.Color();

/** Losowe miejsca na krew we wnętrzu jednej jamy, tuż za cięciem, żeby było ją widać. */
export function pools(count: number): Record<'ra' | 'rv' | 'la' | 'lv', Vec[]> {
  const { measure } = build(), r = rng(77);
  const fill = (c: Vec, w: Vec, up: boolean, right: boolean) => {
    const out: Vec[] = [];
    for (let i = 0; i < 60000 && out.length < count; i++) {
      const p = V(c.x + (r() * 2 - 1) * w.x, c.y + (r() * 2 - 1) * w.y, -0.02 - r() * r() * w.z);
      const q = measure(p.x, p.y, p.z, false), s = above(p.x, p.y);
      if ((right ? q.right : q.left) > -0.024 || (up ? s < 0.07 : s > -0.07)) continue;
      out.push(p);
    }
    return out;
  };
  return { ra: fill(V(-0.45, 0.27, 0), V(0.22, 0.25, 0.15), true, true), rv: fill(V(0, -0.25, 0), V(0.38, 0.4, 0.12), false, true), la: fill(V(0.42, 0.42, 0), V(0.22, 0.18, 0.17), true, false), lv: fill(V(0.4, -0.25, 0), V(0.25, 0.42, 0.14), false, false) };
}
