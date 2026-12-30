import * as THREE from 'three';
import { rng } from '../playground/objects/shapes';
import { surface } from './mesh';

/**
 * Białka jako powierzchnie cząsteczek: reszty aminokwasowe układamy w helisy i kłębki, a powierzchnia obejmuje je
 * tak, jak robią to programy do oglądania białek. Długości w nanometrach.
 */
export interface Bead { p: THREE.Vector3; r: number }

const UP = new THREE.Vector3(0, 1, 0);

/** Helisa alfa od a do b: 0,15 nm i 100° na resztę, z łańcuchami bocznymi na zewnątrz. */
export function helix(a: THREE.Vector3, b: THREE.Vector3, r = 0.27, turn = 0): Bead[] {
  const d = b.clone().sub(a), l = d.length();
  d.normalize();
  const u = (Math.abs(d.y) < 0.9 ? UP.clone() : new THREE.Vector3(1, 0, 0)).cross(d).normalize(), v = d.clone().cross(u);
  const n = Math.max(2, Math.round(l / 0.15));
  return Array.from({ length: n }, (_, i) => {
    const q = turn + (i * 100 * Math.PI) / 180, out = 0.36 + 0.1 * Math.sin(i * 2.7 + turn);
    return { p: a.clone().addScaledVector(d, (i / (n - 1)) * l).addScaledVector(u, Math.cos(q) * out).addScaledVector(v, Math.sin(q) * out), r: r + 0.05 * Math.sin(i * 1.9) };
  });
}

/** Helisa po łuku przez kilka punktów. */
export function bentHelix(points: THREE.Vector3[], r = 0.27): Bead[] {
  const c = new THREE.CatmullRomCurve3(points), n = Math.max(2, Math.round(c.getLength() / 1.2));
  const p = c.getSpacedPoints(n);
  return p.slice(1).flatMap((q, i) => helix(p[i], q, r, i * 2.2));
}

/** Zwarta domena: helisy i pętle wypełniające kształt `inside` (ujemny w środku). */
export function domain(seed: number, inside: (p: THREE.Vector3) => number, center: THREE.Vector3, reach: number, residues: number): Bead[] {
  const r = rng(seed), out: Bead[] = [], p = new THREE.Vector3();
  let guard = 0;
  while (out.length < residues && guard++ < residues * 6) {
    p.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).multiplyScalar(reach).add(center);
    if (inside(p) > -0.35) continue;
    const d = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    const a = p.clone(), b = p.clone();
    while (inside(b) < -0.3 && b.distanceTo(p) < 1.6) b.addScaledVector(d, 0.2);
    while (inside(a) < -0.3 && a.distanceTo(p) < 1.6) a.addScaledVector(d, -0.2);
    if (a.distanceTo(b) < 0.7) continue;
    out.push(...helix(a, b, 0.29, r() * 6));
  }
  return out;
}

export const ellipsoid = (c: THREE.Vector3, r: THREE.Vector3) => (p: THREE.Vector3) => {
  const x = (p.x - c.x) / r.x, y = (p.y - c.y) / r.y, z = (p.z - c.z) / r.z;
  return (Math.hypot(x, y, z) - 1) * Math.min(r.x, r.y, r.z);
};

/** Gładka powierzchnia obejmująca kulki. `cell` to oczko siatki: im mniejsze, tym więcej szczegółu. */
export function molecule(beads: Bead[], cell = 0.22, soft = 1.25): THREE.BufferGeometry {
  const box = new THREE.Box3();
  for (const b of beads) box.expandByPoint(b.p);
  box.expandByScalar(1.1);
  const size = box.getSize(new THREE.Vector3());
  const n = [size.x, size.y, size.z].map((s) => Math.max(2, Math.ceil(s / cell))) as [number, number, number];
  const [nx, ny, nz] = n, wx = nx + 1, wy = ny + 1;
  const sx = size.x / nx, sy = size.y / ny, sz = size.z / nz;
  const v = new Float32Array(wx * wy * (nz + 1));
  for (const b of beads) {
    const s = b.r * soft, reach = s * 2.6, k = 1 / (2 * s * s);
    const x = b.p.x - box.min.x, y = b.p.y - box.min.y, z = b.p.z - box.min.z;
    for (let c = Math.max(0, Math.ceil((z - reach) / sz)); c <= Math.min(nz, (z + reach) / sz); c++)
      for (let j = Math.max(0, Math.ceil((y - reach) / sy)); j <= Math.min(ny, (y + reach) / sy); j++)
        for (let i = Math.max(0, Math.ceil((x - reach) / sx)); i <= Math.min(nx, (x + reach) / sx); i++) {
          const q = (i * sx - x) ** 2 + (j * sy - y) ** 2 + (c * sz - z) ** 2;
          v[i + wx * (j + wy * c)] += Math.exp(-q * k);
        }
  }
  // Powierzchnia pyta o wartości w węzłach i pół oczka obok (do normalnych), więc wystarczy odczyt z uśrednieniem.
  const at = (x: number, y: number, z: number) => {
    const fx = Math.min(nx - 1e-6, Math.max(0, (x - box.min.x) / sx)), fy = Math.min(ny - 1e-6, Math.max(0, (y - box.min.y) / sy)), fz = Math.min(nz - 1e-6, Math.max(0, (z - box.min.z) / sz));
    const i = Math.floor(fx), j = Math.floor(fy), k = Math.floor(fz), a = fx - i, b = fy - j, c = fz - k;
    const o = i + wx * (j + wy * k), l = (m: number) => v[o + m] * (1 - a) + v[o + m + 1] * a;
    const plane = (m: number) => l(m) * (1 - b) + l(m + wx) * b;
    return 0.6 - (plane(0) * (1 - c) + plane(wx * wy) * c);
  };
  return surface(at, box.min, box.max, n);
}
