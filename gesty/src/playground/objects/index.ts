import * as THREE from 'three';
import { carbon } from './atom';
import { blackHole } from './blackhole';
import { dna } from './dna';
import { AMBER, around, cloud, dust, edgesOf, EMBER, group, ICE, type Kind, lines, MINT, PAPER, solid, V } from './shapes';

function globe() {
  const nodes: THREE.Vector3[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 46; i++) {
    const y = 1 - (i / 45) * 2;
    const q = Math.sqrt(1 - y * y);
    nodes.push(V(Math.cos(g * i) * q, y, Math.sin(g * i) * q));
  }
  const arcs: THREE.Vector3[] = [];
  nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b, j) => {
    if (a.distanceTo(b) > 0.95 || (i * 7 + j * 3) % 4 === 0) return;
    let prev = a.clone();
    for (let k = 1; k <= 8; k++) {
      const t = k / 8;
      const q = a.clone().lerp(b, t).normalize().multiplyScalar(1 + Math.sin(Math.PI * t) * 0.12);
      arcs.push(prev, q);
      prev = q.clone();
    }
  }));
  const pts = cloud(5200, (i, r, p, c) => {
    const n = nodes[i % nodes.length];
    const s = 0.025 + r() * 0.13;
    p.set(n.x + (r() - 0.5) * s * 2, n.y + (r() - 0.5) * s * 2, n.z + (r() - 0.5) * s * 2).normalize()
      .multiplyScalar(1 + (r() - 0.5) * 0.04);
    c.copy(PAPER).lerp(ICE, r());
  });
  return group(pts, lines(arcs, PAPER, 0.22));
}

/** Piramida ułożona z cząsteczek: widać warstwy i wnętrze, a krawędzie świecą mocniej. */
function pyramid() {
  const base = 0.92, top = 0.78, floor = -0.52;
  const layers = 15;
  const apex = V(0, top, 0);
  const corners = [V(-base, floor, -base), V(base, floor, -base), V(base, floor, base), V(-base, floor, base)];
  const edges = corners.flatMap((c, i) => [c, corners[(i + 1) % 4], c, apex]);
  const steps: THREE.Vector3[] = [];
  for (let l = 1; l < layers; l += 2) {
    const h = l / layers, w = base * (1 - h), y = floor + (top - floor) * h;
    const c = [V(-w, y, -w), V(w, y, -w), V(w, y, w), V(-w, y, w)];
    c.forEach((p, i) => steps.push(p, c[(i + 1) % 4]));
  }
  const grains = cloud(15000, (i, r, p, c) => {
    if (i % 5 === 0) {
      const k = Math.floor(r() * 8) * 2;
      around(r, edges[k].clone().lerp(edges[k + 1], r()), 0.022, p);
      c.copy(PAPER).lerp(AMBER, r() * 0.5);
      return;
    }
    // Im wyżej, tym mniejsza warstwa, więc trafia tam mniej cząsteczek.
    const l = Math.min(layers - 1, Math.floor(layers * (1 - Math.cbrt(r()))));
    const h = l / layers;
    const w = base * (1 - h);
    const n = Math.max(1, layers - l);
    const cell = (2 * w) / n;
    const snap = () => -w + cell * (Math.floor(r() * n) + 0.5);
    let x = snap(), z = snap();
    // Większość leży na ścianach, reszta wypełnia środek.
    if (r() < 0.72) { const s = r() < 0.5 ? -w + cell / 2 : w - cell / 2; if (r() < 0.5) x = s; else z = s; }
    around(r, V(x, floor + (top - floor) * (h + 0.5 / layers), z), cell * 0.3, p);
    c.copy(EMBER).lerp(AMBER, h * 1.3).lerp(PAPER, h * h * 0.8);
  });
  const g = new THREE.ConeGeometry(base * Math.SQRT2 * 0.96, (top - floor) * 0.96, 4, 1).rotateY(Math.PI / 4).translate(0, (top + floor) / 2, 0);
  return group(solid(g, 0.6), lines(edges, PAPER, 0.75), lines(steps, AMBER, 0.28), grains);
}

/** Heksagon: sześciokątna bryła z coraz mniejszymi sześciokątami w środku. */
function hexagon() {
  const half = 0.2;
  const prism = new THREE.CylinderGeometry(0.98, 0.98, half * 2, 6, 1).rotateX(Math.PI / 2);
  const outer = edgesOf(prism, 20);
  const inner: THREE.Vector3[] = [];
  const corner = (i: number, r: number, z: number, turn = 0) => V(Math.sin((i / 6) * Math.PI * 2 + turn) * r, Math.cos((i / 6) * Math.PI * 2 + turn) * r, z);
  for (const z of [-half, half]) for (let k = 1; k <= 5; k++) for (let i = 0; i < 6; i++) {
    const r = 0.98 * (1 - k * 0.165), turn = k * 0.13;
    inner.push(corner(i, r, z, turn), corner(i + 1, r, z, turn));
  }
  return group(solid(prism, 0.8), lines(outer, MINT, 0.95), lines(inner, MINT, 0.4), dust(outer, 2600, 0.018, MINT, PAPER), dust(inner, 2200, 0.01, MINT, ICE));
}

/** Dwunastościan foremny: 12 pięciokątów, 20 wierzchołków, a w środku mniejszy, odwrócony. */
function dodecahedron() {
  const shape = new THREE.DodecahedronGeometry(0.98);
  const outer = edgesOf(shape);
  const core = edgesOf(new THREE.DodecahedronGeometry(0.42).rotateX(Math.PI));
  const seen = new Map(outer.map((p) => [p.toArray().map((n) => n.toFixed(2)).join(), p]));
  const vertices = [...seen.values()];
  // Przejrzyste ściany: widać tylne krawędzie i bryłę w środku.
  const glass = solid(shape, 0.35);
  glass.material.depthWrite = false;
  const knots = cloud(2600, (i, r, p, c) => {
    around(r, vertices[i % vertices.length], 0.045, p);
    c.copy(PAPER).lerp(AMBER, r());
  }, 5);
  const ties = vertices.flatMap((p) => [p, p.clone().multiplyScalar(0.42 / 0.98)]);
  return group(glass, lines(outer, ICE, 0.95), lines(core, AMBER, 0.8), lines(ties, ICE, 0.16), dust(core, 1500, 0.01, AMBER, PAPER), dust(outer, 2600, 0.014, ICE, PAPER), knots);
}

/** Obiekt bez wnętrza: ma tylko jeden poziom. */
const plain = (root: THREE.Object3D) => ({ root, levels: [] });

export const KINDS: Kind[] = [
  { name: 'SFERA', note: '46 węzłów', build: () => plain(globe()) },
  { name: 'DNA', note: 'podwójna helisa', build: dna },
  { name: 'PIRAMIDA', note: '15 tysięcy cząsteczek', build: () => plain(pyramid()) },
  { name: 'ATOM WĘGLA', note: '6 protonów, 6 neutronów, 6 elektronów', build: carbon },
  { name: 'HEKSAGON', note: '6 boków', build: () => plain(hexagon()) },
  { name: 'DWUNASTOŚCIAN', note: '12 pięciokątów', build: () => plain(dodecahedron()) },
  { name: 'CZARNA DZIURA', note: 'zakrzywia światło', build: blackHole },
];
