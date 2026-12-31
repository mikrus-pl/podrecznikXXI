import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { bend, noise, weld } from '../mesh';

/**
 * Drzewo, na które patrzy oko: stoi na kępie trawy, ma wysokość 1,2, a początek układu u podstawy pnia. Ta sama siatka jest rzeczą przed okiem,
 * odwróconym obrazem na jego dnie i tym, co na końcu widzi mózg. `seen` podaje jego barwę w danym miejscu, dla pojedynczych czujników.
 */
type Vec = THREE.Vector3;
/** Kule liści: jedna duża w środku i kłęby dookoła, od spodu płasko. Środek i promień. */
const CROWN: number[][] = (() => {
  const r = rng(12), out = [[0, 0.8, 0, 0.27]];
  for (let i = 0; i < 25; i++) {
    const u = 1 - (i + 0.5) / 15.5, a = i * 2.39996 + r() * 0.5, w = Math.sqrt(Math.max(0, 1 - u * u)), k = 0.26 + 0.05 * r();
    out.push([Math.cos(a) * w * k, 0.8 + u * 0.27, Math.sin(a) * w * k, 0.105 + 0.055 * r()]);
  }
  return out;
})();
const FORKS: Vec[][] = [[V(-0.01, 0.4, 0), V(-0.1, 0.52, 0.03), V(-0.2, 0.68, 0.05)], [V(0, 0.38, 0), V(0.09, 0.5, -0.02), V(0.2, 0.68, -0.03)], [V(0, 0.42, 0), V(0.01, 0.52, 0.1), V(0, 0.68, 0.2)], [V(0, 0.44, 0), V(0.02, 0.55, -0.1), V(0.03, 0.68, -0.2)], [V(0, 0.45, 0), V(0.01, 0.65, 0), V(0, 0.9, 0)]];

/** Gałąź: rura, której grubość podaje `r` (0 = początek, 1 = koniec). */
function branch(points: Vec[], r: (k: number) => number, n: number, round: number): THREE.BufferGeometry {
  const c = new THREE.CatmullRomCurve3(points), q = V(0, 0, 0);
  return bend(new THREE.TubeGeometry(c, n, 1, round), (p, i) => { const k = Math.floor(i / (round + 1)) / n; c.getPointAt(k, q); p.sub(q).multiplyScalar(r(k)).add(q); });
}
/** Barwa każdego wierzchołka z jego miejsca i normalnej. */
function paint(g: THREE.BufferGeometry, f: (c: THREE.Color, p: Vec, n: Vec) => void): THREE.BufferGeometry {
  const at = g.attributes.position, nrm = g.attributes.normal, out = new Float32Array(at.count * 3), c = new THREE.Color(), p = V(0, 0, 0), n = V(0, 0, 0);
  for (let i = 0; i < at.count; i++) { f(c, p.fromBufferAttribute(at, i), n.fromBufferAttribute(nrm, i)); c.toArray(out, i * 3); }
  return g.setAttribute('color', new THREE.BufferAttribute(out, 3));
}

/** Listki na wierzchu kul. Normalne patrzą głównie na zewnątrz kuli, dzięki czemu korona jest miękka, a nie postrzępiona. */
function leaves(count: number): THREE.BufferGeometry {
  const r = rng(5), pos: number[] = [], nrm: number[] = [], col: number[] = [], idx: number[] = [], all = CROWN.reduce((s, c) => s + c[3] ** 2, 0);
  const out = V(0, 0, 0), p = V(0, 0, 0), face = V(0, 0, 0), long = V(0, 0, 0), wide = V(0, 0, 0), q = V(0, 0, 0), c = new THREE.Color(), any = (v: Vec) => v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
  for (const [x, y, z, R] of CROWN) for (let i = 0; i < (count * R * R) / all; i++) {
    const a = r() * Math.PI * 2, u = r() * 2 - 1, w = Math.sqrt(1 - u * u), deep = r();
    out.set(Math.cos(a) * w, u, Math.sin(a) * w);
    p.set(x, y, z).addScaledVector(out, R * (0.78 + 0.34 * deep));
    if (CROWN.some(([b, d, e, s]) => (p.x - b) ** 2 + (p.y - d) ** 2 + (p.z - e) ** 2 < (s * 0.79) ** 2)) continue;
    face.copy(out).addScaledVector(any(q), 0.6).normalize();
    long.crossVectors(face, any(q)).addScaledVector(q.set(0, -1, 0), 0.5).addScaledVector(face, -0.2).normalize();
    wide.crossVectors(face, long).normalize();
    const l = 0.016 + r() * 0.011, o = pos.length / 3;
    c.setHSL(0.268 + (r() - 0.5) * 0.05, 0.58 + r() * 0.14, Math.max(0.05, 0.1 + 0.1 * deep + 0.045 * out.y + (r() - 0.5) * 0.06));
    out.multiplyScalar(0.7).addScaledVector(face, 0.3).normalize();
    for (const [s, t, h] of [[-1, 0, 0], [-0.1, -0.52, 0.18], [-0.1, 0.52, 0.18], [1, 0, -0.12]]) {
      q.copy(p).addScaledVector(long, s * l).addScaledVector(wide, t * l).addScaledVector(face, h * l);
      pos.push(q.x, q.y, q.z); nrm.push(out.x, out.y, out.z); col.push(c.r, c.g, c.b);
    }
    idx.push(o, o + 1, o + 3, o, o + 3, o + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

/** Kępa trawy, na której stoi: u góry darń, pod spodem ziemia. Na osi jest mały otwór, bo zbiegające się w punkt trójkąty migoczą. */
function ground(): THREE.BufferGeometry[] {
  const r = rng(8), side = [[0.01, 0.012], [0.2, 0.01], [0.38, -0.002], [0.5, -0.025], [0.55, -0.05], [0.53, -0.085], [0.4, -0.135], [0.22, -0.17], [0.03, -0.185]];
  const soil = bend(new THREE.LatheGeometry(side.map(([x, y]) => new THREE.Vector2(x, y)).reverse(), 72), (p) => {
    const k = Math.hypot(p.x, p.z), w = 1 + 0.07 * noise(p.x * 5, 3, p.z * 5) * Math.min(1, k * 3);
    p.set(p.x * w, p.y + (p.y < -0.03 ? 0.022 * noise(p.x * 14, p.y * 14, p.z * 14) : 0.006 * noise(p.x * 9, 0, p.z * 9)), p.z * w);
  });
  paint(soil, (c, p, n) => { const s = noise(p.x * 22, p.y * 22, p.z * 22); if (n.y > 0.25 && p.y > -0.075) c.setHSL(0.25, 0.5, 0.085 + 0.03 * s); else c.setHSL(0.07, 0.38, 0.13 + 0.05 * s); });
  const pos: number[] = [], nrm: number[] = [], col: number[] = [], c = new THREE.Color();
  for (let i = 0; i < 2600; i++) {
    const a = r() * 6.283, k = 0.54 * Math.sqrt(r()), x = Math.cos(a) * k, z = Math.sin(a) * k, y = 0.006 - 0.05 * (k / 0.54) ** 4, t = r() * 6.283, h = 0.022 + r() * 0.03, w = 0.0032;
    c.setHSL(0.245 + r() * 0.045, 0.56, 0.09 + r() * 0.09);
    pos.push(x - Math.cos(t) * w, y, z - Math.sin(t) * w, x + Math.cos(t) * w, y, z + Math.sin(t) * w, x + (r() - 0.5) * 0.022, y + h, z + (r() - 0.5) * 0.022);
    for (let q = 0; q < 3; q++) { nrm.push(0, 1, 0); col.push(c.r, c.g, c.b); }
  }
  const grass = new THREE.BufferGeometry();
  for (const [name, list] of [['position', pos], ['normal', nrm], ['color', col]] as const) grass.setAttribute(name, new THREE.Float32BufferAttribute(list, 3));
  return [soil, grass];
}

/** Całe drzewo jako jedna siatka z barwami w wierzchołkach. */
export function tree(): THREE.BufferGeometry {
  const wood = [branch([V(0.01, -0.02, 0), V(0.012, 0.16, 0.004), V(-0.008, 0.32, -0.002), V(0, 0.5, 0)], (k) => 0.046 - 0.012 * k + 0.04 * Math.exp(-k * 11), 18, 14), ...FORKS.map((f) => branch(f, (k) => 0.026 - 0.015 * k, 8, 8))];
  const bark = paint(weld(wood), (c, p) => { c.setHSL(0.072, 0.36, 0.2 + 0.07 * noise(p.x * 60, p.y * 9, p.z * 60)); });
  // Ciemny środek korony, żeby między listkami nie prześwitywało tło.
  const core = paint(weld(CROWN.map(([x, y, z, R]) => new THREE.IcosahedronGeometry(R * 0.8, 3).translate(x, y, z))), (c, p) => { c.setHSL(0.28, 0.55, 0.05 + 0.015 * noise(p.x * 20, p.y * 20, p.z * 20)); });
  return weld([bark, core, leaves(13000), ...ground()]);
}

/** Co widać na drzewie z boku: `u` w poprzek, `v` w górę. Dookoła jest niebo, a pod kępą ciemność. Pień jest trochę grubszy, żeby zmieścił się na kilku czujnikach. */
export function seen(u: number, v: number, c: THREE.Color): THREE.Color {
  const n = noise(u * 9, v * 9, 4);
  if (CROWN.some(([, y, z, R]) => (u - z) ** 2 + (v - y) ** 2 < (R * 1.06) ** 2)) return c.setHSL(0.29 + 0.02 * n, 0.75, 0.17 + 0.06 * n + 0.08 * (v - 0.75));
  if (v < 0.03) return v > -0.12 ? c.setHSL(0.25, 0.7, 0.15 + 0.04 * n) : v > -0.22 ? c.setHSL(0.06, 0.55, 0.1 + 0.03 * n) : c.setHSL(0.7, 0.2, 0.03);
  if (v < 0.7 && Math.abs(u) < 0.065 + 0.05 * Math.exp(-v * 12)) return c.setHSL(0.055, 0.6, 0.15 + 0.04 * n);
  return c.setHSL(0.575, 0.62, 0.42 + 0.03 * v);
}
