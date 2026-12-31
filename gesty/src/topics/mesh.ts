import * as THREE from 'three';

/** Budowanie kształtów: powierzchnie z funkcji odległości, rury i duże gromady kopii. Bez przeglądarki. */

export type Field = (x: number, y: number, z: number) => number;

/**
 * Siatka powierzchni f = 0 (ujemne w środku), metodą „surface nets”: gładka i bez schodków.
 * `n` to liczba oczek w każdym kierunku. Normalne pochodzą z samej funkcji.
 * `skip`: gdy f jest odległością, bloki dalsze od powierzchni niż ich rozmiar plus ten zapas liczy się jednym pomiarem.
 */
export function surface(f: Field, min: THREE.Vector3, max: THREE.Vector3, n: [number, number, number], skip = 0): THREE.BufferGeometry {
  const [nx, ny, nz] = n;
  const sx = (max.x - min.x) / nx, sy = (max.y - min.y) / ny, sz = (max.z - min.z) / nz;
  const wx = nx + 1, wy = ny + 1;
  const v = new Float32Array(wx * wy * (nz + 1));
  const step = skip > 0 ? 5 : nx + ny + nz + 3, far = Math.hypot(sx, sy, sz) * 2.6 + skip;
  for (let c = 0; c <= nz; c += step) for (let b = 0; b <= ny; b += step) for (let a = 0; a <= nx; a += step) {
    const near = skip > 0 ? f(min.x + (a + 2) * sx, min.y + (b + 2) * sy, min.z + (c + 2) * sz) : 0, one = Math.abs(near) > far;
    for (let k = c; k <= nz && k < c + step; k++) for (let j = b; j <= ny && j < b + step; j++) for (let x = a; x <= nx && x < a + step; x++) {
      v[x + wx * (j + wy * k)] = one ? near : f(min.x + x * sx, min.y + j * sy, min.z + k * sz);
    }
  }
  const at = new Int32Array(nx * ny * nz).fill(-1);
  const pos: number[] = [], index: number[] = [], slope: number[] = [];
  const corner = [0, 1, wx, wx + 1, wx * wy, wx * wy + 1, wx * wy + wx, wx * wy + wx + 1];
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const o = i + wx * (j + wy * k);
    let inside = 0;
    for (let c = 0; c < 8; c++) if (v[o + corner[c]] < 0) inside++;
    if (inside === 0 || inside === 8) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of edges) {
      const p = v[o + corner[a]], q = v[o + corner[b]];
      if (p < 0 === q < 0) continue;
      const t = p / (p - q);
      x += (a & 1) + ((b & 1) - (a & 1)) * t;
      y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
      z += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
      m++;
    }
    at[i + nx * (j + ny * k)] = pos.length / 3;
    pos.push(min.x + (i + x / m) * sx, min.y + (j + y / m) * sy, min.z + (k + z / m) * sz);
    if (skip > 0) {
      // Normalna z wartości w rogach oczka: bez sześciu dodatkowych pomiarów na każdy wierzchołek.
      const u = x / m, w = y / m, q = z / m, c = (n: number) => v[o + corner[n]], mix = (a: number, b: number, t: number) => a + (b - a) * t;
      slope.push(mix(mix(c(1) - c(0), c(3) - c(2), w), mix(c(5) - c(4), c(7) - c(6), w), q) / sx, mix(mix(c(2) - c(0), c(3) - c(1), u), mix(c(6) - c(4), c(7) - c(5), u), q) / sy, mix(mix(c(4) - c(0), c(5) - c(1), u), mix(c(6) - c(2), c(7) - c(3), u), w) / sz);
    }
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) index.push(a, c, b, a, d, c); else index.push(a, b, c, a, c, d);
  };
  const cell = (i: number, j: number, k: number) => (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz ? -1 : at[i + nx * (j + ny * k)]);
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const o = i + wx * (j + wy * k), a = v[o] < 0;
    if (i < nx && a !== v[o + 1] < 0) quad(cell(i, j - 1, k - 1), cell(i, j, k - 1), cell(i, j, k), cell(i, j - 1, k), !a);
    if (j < ny && a !== v[o + wx] < 0) quad(cell(i - 1, j, k - 1), cell(i - 1, j, k), cell(i, j, k), cell(i, j, k - 1), !a);
    if (k < nz && a !== v[o + wx * wy] < 0) quad(cell(i - 1, j - 1, k), cell(i, j - 1, k), cell(i, j, k), cell(i - 1, j, k), !a);
  }
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(pos), nrm = new Float32Array(pos.length);
  const e = Math.min(sx, sy, sz) * 0.5;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    const own = skip > 0;
    const a = own ? slope[i] : f(x + e, y, z) - f(x - e, y, z), b = own ? slope[i + 1] : f(x, y + e, z) - f(x, y - e, z), c = own ? slope[i + 2] : f(x, y, z + e) - f(x, y, z - e);
    const l = Math.sqrt(a * a + b * b + c * c) || 1;
    nrm[i] = a / l; nrm[i + 1] = b / l; nrm[i + 2] = c / l;
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setIndex(index);
  return g;
}

/** Miękkie połączenie dwóch brył; `k` to szerokość przejścia. */
export function blend(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

export const capsule = (x: number, y: number, z: number, a: THREE.Vector3, b: THREE.Vector3, r: number): number => {
  const px = x - a.x, py = y - a.y, pz = z - a.z, bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z;
  const h = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1)));
  return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - r;
};

/** Gładki powtarzalny szum −1..1 do kształtów (ten w shaderach jest osobny). */
export function noise(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  const s = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const u = s(x - i), v = s(y - j), w = s(z - k);
  const h = (a: number, b: number, c: number) => {
    let n = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const m = (a: number, b: number, t: number) => a + (b - a) * t;
  return 2 * m(
    m(m(h(i, j, k), h(i + 1, j, k), u), m(h(i, j + 1, k), h(i + 1, j + 1, k), u), v),
    m(m(h(i, j, k + 1), h(i + 1, j, k + 1), u), m(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), u), v), w) - 1;
}

/** Rura wzdłuż punktów. */
export function pipe(points: THREE.Vector3[], radius: number, along = points.length * 4, round = 8, closed = false): THREE.BufferGeometry {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed), along, radius, round, closed);
}

export interface Copy { at: THREE.Vector3; turn?: THREE.Quaternion; size?: number | THREE.Vector3; color?: THREE.Color }

/** Wiele kopii jednego kształtu w jednym rysowaniu. */
export function copies(geometry: THREE.BufferGeometry, material: THREE.Material, list: Copy[]): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, list.length);
  const m = new THREE.Matrix4(), none = new THREE.Quaternion(), s = new THREE.Vector3();
  list.forEach((c, i) => {
    mesh.setMatrixAt(i, m.compose(c.at, c.turn ?? none, typeof c.size === 'object' ? c.size : s.setScalar(c.size ?? 1)));
    if (c.color) mesh.setColorAt(i, c.color);
  });
  mesh.computeBoundingSphere();
  return mesh;
}

/**
 * Gromada drobiazgu, której połowę można pominąć przy niskiej jakości. Kolejność musi być losowa, inaczej zniknęłyby
 * całe okolice zamiast co drugiej sztuki; dlatego listę trzeba wcześniej potasować.
 */
export function sparse<T extends THREE.Object3D>(mesh: T): T {
  mesh.userData.sparse = true;
  return mesh;
}

/** Powtarzalne tasowanie; zwraca tę samą tablicę. */
export function shuffle<T>(list: T[], seed = 1): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Obrót ustawiający oś Y wzdłuż kierunku. */
export const along = (d: THREE.Vector3) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());

/** Skleja kilka siatek w jedną: mniej rysowań przy tej samej liczbie trójkątów. Zostają położenia, normalne i kolory. */
export function weld(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let nv = 0, ni = 0;
  for (const g of parts) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  const colored = parts.every((g) => g.attributes.color);
  const c = colored ? new Float32Array(nv * 3) : null;
  let v = 0, i = 0;
  for (const g of parts) {
    if (!g.attributes.normal) g.computeVertexNormals();
    p.set(g.attributes.position.array, v * 3);
    n.set(g.attributes.normal.array, v * 3);
    c?.set(g.attributes.color.array, v * 3);
    const count = g.attributes.position.count;
    if (g.index) for (let k = 0; k < g.index.count; k++) idx[i++] = g.index.getX(k) + v;
    else for (let k = 0; k < count; k++) idx[i++] = k + v;
    v += count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(p, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  if (c) out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

/** Przesuwa wierzchołki funkcją i liczy normalne od nowa. */
export function bend(g: THREE.BufferGeometry, f: (p: THREE.Vector3, i: number) => void): THREE.BufferGeometry {
  const a = g.attributes.position as THREE.BufferAttribute, p = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { f(p.fromBufferAttribute(a, i), i); a.setXYZ(i, p.x, p.y, p.z); }
  g.computeVertexNormals();
  return g;
}

/** Jednolity kolor zapisany w wierzchołkach, żeby po sklejeniu części zachowały swoje barwy. */
export function dye(g: THREE.BufferGeometry, color: THREE.ColorRepresentation): THREE.BufferGeometry {
  const c = new THREE.Color(color), a = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
