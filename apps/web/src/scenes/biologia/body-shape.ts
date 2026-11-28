/**
 * Sylwetka człowieka z geometrii proceduralnej (bez zewnętrznych modeli): pole odległości (SDF) z kilkunastu
 * kapsuł i elipsoid, łagodnie zlanych ze sobą, zamienione na siatkę algorytmem marching cubes.
 * Plik pomocniczy (bez `.scene`). Układ: człowiek stoi wzdłuż osi Y (od ok. −2,1 do 2,2), przodem do +Z.
 * Lewa strona ciała człowieka = +X (tak jak widzi go osoba stojąca naprzeciwko).
 */
import { BufferGeometry, Float32BufferAttribute, MeshBasicMaterial, Vector3 } from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";

type V3 = [number, number, number];

interface Capsule {
  kind: "capsule";
  a: V3;
  b: V3;
  r: number;
}
interface Ellipsoid {
  kind: "ellipsoid";
  c: V3;
  r: V3;
}
type Prim = Capsule | Ellipsoid;

function mirror(list: Prim[]): Prim[] {
  const out: Prim[] = [];
  for (const p of list) {
    out.push(p);
    if (p.kind === "capsule") out.push({ ...p, a: [-p.a[0], p.a[1], p.a[2]], b: [-p.b[0], p.b[1], p.b[2]] });
    else out.push({ ...p, c: [-p.c[0], p.c[1], p.c[2]] });
  }
  return out;
}

const PRIMS: Prim[] = [
  { kind: "ellipsoid", c: [0, 1.93, 0.01], r: [0.22, 0.28, 0.25] },
  { kind: "capsule", a: [0, 1.56, -0.01], b: [0, 1.74, 0], r: 0.095 },
  { kind: "ellipsoid", c: [0, 1.12, 0], r: [0.42, 0.47, 0.22] },
  { kind: "ellipsoid", c: [0, 0.62, 0], r: [0.33, 0.4, 0.19] },
  { kind: "ellipsoid", c: [0, 0.16, 0], r: [0.36, 0.3, 0.2] },
  { kind: "capsule", a: [-0.36, 1.42, -0.01], b: [0.36, 1.42, -0.01], r: 0.12 },
  ...mirror([
    { kind: "capsule", a: [0.44, 1.38, -0.01], b: [0.59, 0.73, -0.01], r: 0.092 },
    { kind: "capsule", a: [0.59, 0.73, -0.01], b: [0.7, 0.1, 0.04], r: 0.072 },
    { kind: "ellipsoid", c: [0.74, -0.12, 0.05], r: [0.055, 0.13, 0.045] },
    { kind: "capsule", a: [0.18, 0.05, 0], b: [0.2, -0.98, 0], r: 0.165 },
    { kind: "capsule", a: [0.2, -0.98, 0], b: [0.21, -1.9, -0.02], r: 0.1 },
    { kind: "capsule", a: [0.21, -2.0, -0.04], b: [0.23, -2.04, 0.19], r: 0.065 },
  ]),
];

const SMOOTH = 0.1;

function sdCapsule(px: number, py: number, pz: number, c: Capsule) {
  const bax = c.b[0] - c.a[0];
  const bay = c.b[1] - c.a[1];
  const baz = c.b[2] - c.a[2];
  const pax = px - c.a[0];
  const pay = py - c.a[1];
  const paz = pz - c.a[2];
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - c.r;
}

function sdEllipsoid(px: number, py: number, pz: number, e: Ellipsoid) {
  const x = px - e.c[0];
  const y = py - e.c[1];
  const z = pz - e.c[2];
  const k0 = Math.sqrt((x / e.r[0]) ** 2 + (y / e.r[1]) ** 2 + (z / e.r[2]) ** 2);
  const k1 = Math.sqrt((x / (e.r[0] * e.r[0])) ** 2 + (y / (e.r[1] * e.r[1])) ** 2 + (z / (e.r[2] * e.r[2])) ** 2);
  return k1 === 0 ? -Math.min(...e.r) : (k0 * (k0 - 1)) / k1;
}

function smin(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

/** Odległość punktu od powierzchni ciała (ujemna w środku). */
export function bodyDistance(x: number, y: number, z: number) {
  let d = 10;
  for (const p of PRIMS) d = smin(d, p.kind === "capsule" ? sdCapsule(x, y, z, p) : sdEllipsoid(x, y, z, p), SMOOTH);
  return d;
}

/** zakres siatki: x ∈ ±SX, y ∈ ±SY, z ∈ ±SZ (osobne skale osi – człowiek jest wysoki i płaski) */
const SX = 0.95;
const SY = 2.32;
const SZ = 0.4;

let cached: BufferGeometry | null = null;

/** Siatka sylwetki człowieka (liczona raz i zapamiętywana). */
export function bodyGeometry(resolution = 92): BufferGeometry {
  if (cached) return cached;
  const mc = new MarchingCubes(resolution, new MeshBasicMaterial(), false, false, 160000);
  mc.reset();
  mc.isolation = 0;
  const n = mc.size;
  const half = mc.halfsize;
  for (let k = 0; k < n; k++) {
    const z = ((k - half) / half) * SZ;
    for (let j = 0; j < n; j++) {
      const y = ((j - half) / half) * SY;
      for (let i = 0; i < n; i++) {
        const x = ((i - half) / half) * SX;
        mc.field[i + j * n + k * n * n] = -bodyDistance(x, y, z);
      }
    }
  }
  mc.update();
  const count = mc.count;
  const pos = mc.positionArray.slice(0, count * 3);
  const nor = mc.normalArray.slice(0, count * 3);
  const v = new Vector3();
  for (let i = 0; i < nor.length; i += 3) {
    v.set(nor[i]!, nor[i + 1]!, nor[i + 2]!).normalize();
    nor[i] = v.x;
    nor[i + 1] = v.y;
    nor[i + 2] = v.z;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.scale(SX, SY, SZ);
  g.computeBoundingSphere();
  mc.geometry.dispose();
  cached = g;
  return g;
}
