import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { bend, copies, type Copy, noise, shuffle, sparse, weld } from '../mesh';
import { human } from './czlowiek';
import { film } from './film';
import { mitochondrion } from './mitochondrium';
import { lesson } from './pokaz';
import { traffic } from './rozwozka';

/**
 * Komórka zwierzęca w przekroju, 1 jednostka = 10 µm. Cztery poziomy w prawdziwej skali względem siebie:
 * komórka 20 µm, mitochondrium 3 µm, brzeg fałdu ok. 0,2 µm, syntaza ATP ok. 20 nm.
 */
const TAU = Math.PI * 2;
/** Kierunek, z którego komórka jest rozcięta, i odległość cięcia od środka. */
const FACE = V(0.1, 0.34, 0.93).normalize(), DEPTH = 0.1;
const NUCLEUS = { at: V(-0.2, 0.06, -0.06), r: 0.39 };
const PAINT = { skin: '#8d6fc4', skinIn: '#3f3a78', er: '#6f8fe6', nucleus: '#7a4fc0', chromatin: '#b27ae8', nucleolus: '#e07ab8', golgi: '#e27ba6', mito: '#e8703a', lyso: '#5fb58a', vesicle: '#7fd0d8', tubule: '#9fb6c8' };

const across = (() => { const u = V(1, 0, 0).addScaledVector(FACE, -FACE.x).normalize(); return { u, v: FACE.clone().cross(u) }; })();
/** Odległość brzegu komórki od środka w kierunku d. */
const hull = (d: THREE.Vector3) => 0.93 / Math.hypot(d.x / 1.06, d.y / 0.9, d.z / 0.86) * (1 + 0.055 * noise(d.x * 1.7 + 3, d.y * 1.7, d.z * 1.7) + 0.02 * noise(d.x * 5, d.y * 5 + 7, d.z * 5));
const nuclear = (d: THREE.Vector3) => NUCLEUS.r * (1 + 0.05 * noise(d.x * 2 + 5, d.y * 2, d.z * 2));
const height = (p: THREE.Vector3) => p.dot(FACE) - DEPTH;

const G = (v: THREE.Vector3) => `vec3(${v.x.toFixed(5)}, ${v.y.toFixed(5)}, ${v.z.toFixed(5)})`;
/** Wspólne cięcie i cytoplazma: im głębiej pod cięciem, tym bardziej wszystko tonie w jej barwie. */
const HEAD = /* glsl */ `
  float over(vec3 p) { return dot(p, ${G(FACE)}) - ${DEPTH.toFixed(3)}; }
  vec3 deep(vec3 p, vec3 c) { return mix(c, vec3(0.05, 0.045, 0.13), 0.8 * (1.0 - exp(min(0.0, over(p) + 0.05) * 1.9))); }`;
const DEEP = 'vec3 tint(vec3 p, vec3 c, float px) { return deep(p, c); }';
const BUMPS = 'float relief(vec3 p, float px) { return 0.0055 * fbm(p * 26.0, 2, px * 26.0); }';

const LOOK: Look = { top: '#20203c', bottom: '#07070f', key: '#fff0e0', power: 3.1, sky: '#b8c4ff', ground: '#3a2350', ambient: 0.75, env: 0.5, hollow: 1, blur: 0.55, glow: 0.18, exposure: 1.05 };

/** Bryła obrotowa z szumem, opisana promieniem w każdym kierunku. */
function ball(radius: (d: THREE.Vector3) => number, center: THREE.Vector3, w: number, h: number): THREE.BufferGeometry {
  const d = V(0, 0, 0);
  return bend(new THREE.SphereGeometry(1, w, h), (p) => { d.copy(p).normalize(); p.copy(d).multiplyScalar(radius(d)).add(center); });
}

/** Zamknięte mitochondrium widziane z zewnątrz: wygięty walec o zaokrąglonych końcach. */
function sausage(at: THREE.Vector3, dir: THREE.Vector3, length: number, radius: number, seed: number): THREE.BufferGeometry {
  const side = V(noise(seed, 1, 2), noise(seed, 5, 2), noise(seed, 9, 2)).cross(dir).normalize(), up = dir.clone().cross(side);
  const curl = noise(seed * 3.1, 0.5, 0.5) * 0.7;
  return bend(new THREE.CylinderGeometry(1, 1, 1, 18, 30, true), (p) => {
    const u = Math.sin(p.y * Math.PI), a = Math.atan2(p.z, p.x);
    const r = radius * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 5)) * (1 + 0.16 * noise(u * 3 + seed, Math.cos(a), Math.sin(a)));
    p.copy(at).addScaledVector(dir, (u * length) / 2).addScaledVector(side, Math.cos(a) * r + curl * length * (u * u - 0.4) * 0.5).addScaledVector(up, Math.sin(a) * r);
  });
}

export function cell(): Body {
  const root = new THREE.Group();
  const r = rng(2024);
  const out = fading(new THREE.Group(), between(0, 2.35));
  root.add(out);
  const time = { value: 0 }, show = film();

  // --- błona komórkowa ---
  const skin = new THREE.Mesh(ball(hull, V(0, 0, 0), 220, 140), matter({
    color: PAINT.skin, inside: PAINT.skinIn, side: THREE.DoubleSide, roughness: 0.5, wet: 0.45, rim: '#2c1a5a', head: HEAD, uniforms: { uT: time },
    move: 'vec3 move(vec3 p) { return normalize(p) * 0.006 * noise3(p * 3.0 + vec3(0.0, uT * 0.25, 0.0)); }',
    keep: 'float keep(vec3 p) { return -over(p); }',
    relief: 'float relief(vec3 p, float px) { return 0.015 * fbm(p * 9.0, 3, px * 9.0); }',
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      if (gl_FrontFacing) return c * (1.0 + 0.3 * fbm(p * 5.0, 2, px * 5.0));
      // Od środka widać sieć włókien aktynowych pod błoną.
      float w = min(abs(noise3(p * 11.0)), abs(noise3(p * 13.0 + 31.0)));
      return deep(p, c * 1.5 + vec3(0.12, 0.1, 0.24) * smoothstep(0.09, 0.0, w));
    }`,
  }));
  out.add(skin);
  // Brzeg przecięcia: błona pokazana grubiej niż w rzeczywistości, inaczej byłaby niewidoczna.
  const edge: THREE.Vector3[] = [];
  for (let i = 0; i < 240; i++) {
    const a = (i / 240) * TAU, d = across.u.clone().multiplyScalar(Math.cos(a)).addScaledVector(across.v, Math.sin(a));
    let lo = 0.2, hi = 1.4;
    const p = V(0, 0, 0);
    for (let k = 0; k < 22; k++) {
      const m = (lo + hi) / 2;
      p.copy(d).multiplyScalar(m).addScaledVector(FACE, DEPTH);
      if (p.length() < hull(p.clone().normalize())) lo = m; else hi = m;
    }
    edge.push(p.clone());
  }
  const lip = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge, true), 900, 0.017, 14, true), matter({ color: '#a98be0', roughness: 0.38, wet: 0.7, rim: '#4a32a0', relief: 'float relief(vec3 p, float px) { return 0.004 * fbm(p * 34.0, 3, px * 34.0); }' }));
  out.add(lip);

  // --- jądro: podwójna otoczka z porami, chromatyna i jąderko ---
  const slice = 'float keep(vec3 p) { return 0.015 - over(p); }';
  const wall = (less: number, color: string, inside: string) => new THREE.Mesh(ball((d) => nuclear(d) - less, NUCLEUS.at, 128, 90), matter({
    color, inside, side: THREE.DoubleSide, roughness: 0.45, wet: 0.4, rim: '#3a1d78', head: HEAD, keep: slice, relief: BUMPS,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return gl_FrontFacing ? deep(p, c * (1.0 + 0.25 * fbm(p * 9.0, 3, px * 9.0))) : c; }',
  }));
  const shells = [wall(0, PAINT.nucleus, '#5a3aa0'), wall(0.012, '#9a6fe0', '#38206e')];
  out.add(...shells);
  const pores: Copy[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 420; i++) {
    const y = 1 - (i / 419) * 2, q = Math.sqrt(1 - y * y), d = V(Math.cos(golden * i) * q, y, Math.sin(golden * i) * q);
    const at = d.clone().multiplyScalar(nuclear(d) + 0.001).add(NUCLEUS.at);
    if (height(at) > 0) continue;
    pores.push({ at, turn: new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d) });
  }
  out.add(copies(new THREE.TorusGeometry(0.0085, 0.0034, 6, 8), matter({ color: '#d9b6ff', roughness: 0.4, head: HEAD, tint: DEEP }), pores));
  // Chromatyna: długie, zwinięte nici; gęściej pod otoczką i przy jąderku.
  const core = NUCLEUS.at.clone().add(V(0.09, -0.05, 0.05));
  const threads: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 74; k++) {
    const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(NUCLEUS.r * (k % 3 ? 0.88 : 0.4 + r() * 0.4)).add(NUCLEUS.at);
    const go = V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), pts: THREE.Vector3[] = [];
    for (let i = 0; i < 46; i++) {
      pts.push(p.clone());
      go.add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.5)).normalize();
      const c = p.clone().sub(NUCLEUS.at), over = c.length() / (NUCLEUS.r * 0.9), n = p.clone().sub(core);
      if (over > 0.92) go.addScaledVector(c.normalize(), -(over - 0.9) * 9);
      if (n.length() < 0.1) go.addScaledVector(n.normalize(), 1.2);
      if (height(p) > -0.02) go.addScaledVector(FACE, -1.2);
      p.addScaledVector(go.normalize(), 0.021);
    }
    threads.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 150, 0.0062 + r() * 0.003, 5));
  }
  const chromatin = new THREE.Mesh(weld(threads), matter({ color: PAINT.chromatin, roughness: 0.5, wet: 0.2, rim: '#3a1470', head: HEAD, tint: DEEP, relief: 'float relief(vec3 p, float px) { return 0.002 * fbm(p * 110.0, 2, px * 110.0); }' }));
  const nucleolus = new THREE.Mesh(ball((d) => 0.095 * (1 + 0.14 * noise(d.x * 3, d.y * 3, d.z * 3 + 2)), core, 72, 48), matter({
    color: PAINT.nucleolus, roughness: 0.55, wet: 0.25, rim: '#5a1a48', relief: 'float relief(vec3 p, float px) { return 0.007 * fbm(p * 42.0, 4, px * 42.0); }',
  }));
  out.add(chromatin, nucleolus);

  // --- mitochondrium, do którego wejdziemy: z przodu, rozcięte ---
  const mito = mitochondrion(show);
  const TARGET = V(0.53, -0.16, 0.12);
  mito.group.position.copy(TARGET);
  mito.group.scale.setScalar(0.1);
  // Rozcięcie (+Z mitochondrium) patrzy na widza, oś leży ukośnie.
  const zAxis = V(-0.12, 0.38, 0.9).normalize(), xAxis = V(0.62, 0.72, 0).addScaledVector(zAxis, -V(0.62, 0.72, 0).dot(zAxis)).normalize();
  mito.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, zAxis.clone().cross(xAxis), zAxis));
  root.add(mito.group);

  /** Miejsca zajęte: nic nie może się przenikać. */
  const taken: { p: THREE.Vector3; r: number }[] = [
    { p: NUCLEUS.at, r: NUCLEUS.r + 0.02 }, ...[-0.12, -0.04, 0.04, 0.12].map((k) => ({ p: TARGET.clone().addScaledVector(xAxis, k), r: 0.075 })),
  ];
  const free = (p: THREE.Vector3, size: number, gap = 0.01) => p.length() < hull(p.clone().normalize()) - size - 0.03 && taken.every((q) => q.p.distanceTo(p) > q.r + size + gap);
  const claim = (p: THREE.Vector3, size: number) => taken.push({ p: p.clone(), r: size });

  // --- aparat Golgiego: stos spłaszczonych woreczków, a z brzegów odrywają się pęcherzyki ---
  const GOLGI = V(0.2, -0.5, -0.02);
  claim(GOLGI, 0.17);
  const gFrame = new THREE.Matrix4().makeBasis(V(0.9, 0.25, 0.1).normalize(), V(-0.25, 0.8, 0.55).normalize(), V(0.05, -0.5, 0.85).normalize());
  const stack: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 6; k++) {
    const g = new THREE.SphereGeometry(1, 72, 30), size = 0.15 - Math.abs(k - 2.3) * 0.012;
    stack.push(bend(g, (p) => {
      const a = Math.atan2(p.z, p.x), rad = Math.hypot(p.x, p.z), s = Math.sign(p.y) || 1;
      const wide = size * (1 + 0.14 * noise(Math.cos(a) * 1.8 + k * 3, Math.sin(a) * 1.8, k)) * (1 + 0.06 * noise(Math.cos(a) * 7, Math.sin(a) * 7, k * 2));
      // Płaski w środku, rozdęty na brzegu.
      const thick = (0.0045 + 0.0075 * rad ** 6) * Math.sqrt(Math.max(0, 1 - rad ** 10));
      const x = Math.cos(a) * rad * wide, z = Math.sin(a) * rad * wide * 0.72;
      p.set(x, (k - 2.5) * 0.024 + s * thick + (x * x + z * z) * 2.6 + 0.004 * noise(x * 30, z * 30, k), z);
    }).applyMatrix4(gFrame).translate(GOLGI.x, GOLGI.y, GOLGI.z));
  }
  const golgi = new THREE.Mesh(weld(stack), matter({ color: PAINT.golgi, roughness: 0.42, wet: 0.5, rim: '#5a1a3c', relief: BUMPS, head: HEAD, tint: DEEP }));
  out.add(golgi);

  // --- siateczka śródplazmatyczna: warstwy wokół jądra usiane rybosomami i rurki dalej od niego ---
  const sheets: THREE.BufferGeometry[] = [];
  const dots: Copy[] = [];
  for (let k = 0; k < 6; k++) {
    const nu = 200, nv = 110, pos: number[] = [], idx: number[] = [], ok: number[] = [];
    const d = V(0, 0, 0), p = V(0, 0, 0);
    for (const face of [1, -1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const a = (i / nu) * TAU, b = (j / nv) * Math.PI;
      d.set(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b));
      const base = nuclear(d) + 0.03 + k * 0.031 + 0.022 * noise(d.x * 4, d.y * 4, d.z * 4 + 11) * (k * 0.35 + 0.5) + 0.006 * noise(d.x * 11, d.y * 11, d.z * 11 + k * 5);
      // Warstwa istnieje tylko miejscami; dalsze są coraz bardziej poszarpane.
      const mask = 0.44 - k * 0.075 + 0.62 * noise(d.x * 1.6 + 4, d.y * 1.6 + k * 0.23, d.z * 1.6) + 0.22 * noise(d.x * 6, d.y * 6 + k * 2, d.z * 6);
      p.copy(d).multiplyScalar(base).add(NUCLEUS.at);
      const room = Math.min(mask * 3, (hull(p.clone().normalize()) - p.length() - 0.05) * 20, (TARGET.distanceTo(p) - 0.17) * 20, (GOLGI.distanceTo(p) - 0.17) * 20);
      const h = 0.0062 * Math.sqrt(Math.max(0, Math.min(1, room)));
      p.addScaledVector(d, face * h);
      ok.push(room);
      p.toArray(pos, pos.length);
      if (face > 0 && room > 0.1 && height(p) < -0.005 && r() < 0.42) dots.push({ at: p.clone().addScaledVector(d, 0.002), size: 0.0034 + r() * 0.0008 });
    }
    const row = nu + 1, half = row * (nv + 1);
    for (let s = 0; s < 2; s++) for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = s * half + j * row + i, b = a + 1, c = a + row, e = c + 1;
      if (ok[a] <= 0 && ok[b] <= 0 && ok[c] <= 0 && ok[e] <= 0) continue;
      if (s) idx.push(a, c, b, b, c, e); else idx.push(a, b, c, b, e, c);
    }
    // Brzeg warstwy: węzły tuż za nim dosuwamy do miejsca, w którym się kończy, inaczej byłby poszarpany w trójkąty.
    const was = pos.slice();
    for (let s = 0; s < 2; s++) for (let j = 1; j < nv; j++) for (let i = 0; i <= nu; i++) {
      const a = s * half + j * row + i;
      if (ok[a] > 0) continue;
      let best = -1;
      for (const b of [i > 0 ? a - 1 : a, i < nu ? a + 1 : a, a - row, a + row]) if (ok[b] > 0 && (best < 0 || ok[b] > ok[best])) best = b;
      if (best < 0) continue;
      const f = ok[best] / (ok[best] - ok[a]);
      for (let c = 0; c < 3; c++) pos[a * 3 + c] = was[best * 3 + c] + (was[a * 3 + c] - was[best * 3 + c]) * f;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx.filter((_, i) => { const o = i - (i % 3); return [0, 1, 2].some((c) => ok[idx[o + c]] > 0); }));
    g.computeVertexNormals();
    sheets.push(g);
  }
  const erPaint = () => matter({
    color: PAINT.er, inside: '#c6d4ff', side: THREE.DoubleSide, roughness: 0.45, wet: 0.4, rim: '#1c2c7a', head: HEAD, keep: 'float keep(vec3 p) { return -over(p) - 0.004; }', relief: BUMPS,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return gl_FrontFacing ? deep(p, c) : c; }',
  });
  const er = new THREE.Mesh(weld(sheets), erPaint());
  const ribosomes = new THREE.Group();
  // Tylko te w pobliżu mitochondrium oglądamy z bliska; reszta może mieć prostszy kształt.
  shuffle(dots);
  for (const close of [true, false]) ribosomes.add(sparse(copies(new THREE.IcosahedronGeometry(1, close ? 1 : 0), matter({ color: '#ffd9a8', roughness: 0.6, head: HEAD, tint: DEEP }), dots.filter((q) => (q.at.distanceTo(TARGET) < 0.5) === close))));
  out.add(er, ribosomes);
  const knots: THREE.Vector3[] = [];
  for (let i = 0; i < 4000 && knots.length < 150; i++) {
    const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
    const n = p.distanceTo(NUCLEUS.at);
    if (height(p) > -0.05 || n < NUCLEUS.r + 0.17 || !free(p, 0.01) || (p.distanceTo(TARGET) < 0.24 && height(p) > -0.2) || knots.some((q) => q.distanceTo(p) < 0.085)) continue;
    knots.push(p);
  }
  const tubes: THREE.BufferGeometry[] = [], linked = new Set<string>();
  knots.forEach((p, i) => {
    const near = knots.map((q, j) => ({ j, d: q.distanceTo(p) })).filter((x) => x.j !== i && x.d < 0.24).sort((a, b) => a.d - b.d).slice(0, 3);
    for (const { j } of near) {
      const key = [Math.min(i, j), Math.max(i, j)].join();
      if (linked.has(key)) continue;
      linked.add(key);
      const q = knots[j], l = p.distanceTo(q), jog = () => V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(l * 0.3);
      const c = new THREE.CatmullRomCurve3([p, p.clone().lerp(q, 0.33).add(jog()), p.clone().lerp(q, 0.68).add(jog()), q]);
      // Rurka zwęża się między węzłami i łączy z nimi łagodnie.
      const g = new THREE.TubeGeometry(c, 22, 1, 9), a = g.attributes.position as THREE.BufferAttribute, o = V(0, 0, 0), w = V(0, 0, 0);
      for (let n = 0; n < a.count; n++) {
        const k = Math.floor(n / 10) / 22;
        c.getPointAt(k, o);
        w.fromBufferAttribute(a, n).sub(o).multiplyScalar(0.0046 + 0.0052 * (2 * k - 1) ** 6).add(o);
        a.setXYZ(n, w.x, w.y, w.z);
      }
      tubes.push(g);
    }
    tubes.push(new THREE.SphereGeometry(0.0106, 12, 9).translate(p.x, p.y, p.z));
  });
  const smooth = new THREE.Mesh(weld(tubes), matter({ color: '#86a6f0', roughness: 0.42, wet: 0.4, rim: '#1c2c7a', head: HEAD, tint: DEEP }));
  out.add(smooth);

  // --- pozostałe mitochondria ---
  const others: THREE.BufferGeometry[] = [], plants = [TARGET];
  for (let i = 0; i < 9000 && others.length < 38; i++) {
    const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1), h = height(p);
    const length = 0.17 + r() * 0.15, size = 0.036 + r() * 0.01;
    if (h > -0.02 || h < -0.55 || p.distanceTo(NUCLEUS.at) < NUCLEUS.r + 0.16) continue;
    if (p.distanceTo(TARGET) < 0.42 && h > -0.3) continue;
    const dir = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(p).normalize();
    const parts = [-0.35, 0, 0.35].map((k) => p.clone().addScaledVector(dir, k * length));
    if (!parts.every((q) => free(q, size + 0.012) && height(q) < -0.01)) continue;
    parts.forEach((q) => claim(q, size + 0.012));
    others.push(sausage(p, dir, length, size, i * 0.37));
    if (h > -0.34) plants.push(p.clone());
  }
  const glow = { value: 0 }, reach = { value: 9 };
  const rest = new THREE.Mesh(weld(others), matter({
    color: PAINT.mito, roughness: 0.45, wet: 0.5, rim: '#5a1c08', head: HEAD, relief: BUMPS, uniforms: { uGlow: glow, uReach: reach },
    // W pokazie zapalają się po kolei, zaczynając od tej, do której wejdziemy.
    shine: `vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.2, 0.02) * uGlow * smoothstep(0.0, 0.3, uReach - distance(p, ${G(TARGET)})); }`,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return deep(p, c * (1.0 + 0.3 * fbm(p * 24.0, 3, px * 24.0))); }',
  }));
  out.add(rest);

  // --- lizosomy i peroksysomy ---
  const bags: Copy[] = [];
  for (let i = 0; i < 4000 && bags.length < 20; i++) {
    const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1), size = 0.024 + r() * 0.022;
    if (height(p) > -0.01 || !free(p, size)) continue;
    claim(p, size);
    bags.push({ at: p, size, color: new THREE.Color(bags.length % 3 ? PAINT.lyso : '#b9c25a') });
  }
  const lysosomes = copies(new THREE.SphereGeometry(1, 36, 24), matter({
    roughness: 0.4, wet: 0.6, rim: '#123a2a', head: HEAD, relief: 'float relief(vec3 p, float px) { return 0.0035 * fbm(p * 60.0, 3, px * 60.0); }',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return deep(p, c * (0.9 + 0.6 * fbm(p * 45.0, 3, px * 45.0))); }',
  }), bags);
  out.add(lysosomes);

  // --- centrosom i mikrotubule, po których białka silnikowe ciągną pęcherzyki ---
  const CENTER = V(0.27, 0.12, -0.02);
  const barrel: THREE.BufferGeometry[] = [];
  for (const [at, dir] of [[CENTER, V(0.8, 0.5, 0.2)], [CENTER.clone().add(V(0.012, 0.045, 0.01)), V(-0.4, 0.4, 0.85)]] as const) {
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.clone().normalize());
    for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) {
      const a = (i / 9) * TAU + k * 0.2, rad = 0.013 + k * 0.0034;
      barrel.push(new THREE.CylinderGeometry(0.0022, 0.0022, 0.05, 6).translate(Math.cos(a) * rad, 0, Math.sin(a) * rad).applyQuaternion(q).translate(at.x, at.y, at.z));
    }
  }
  const centrioles = new THREE.Mesh(weld(barrel), matter({ color: '#ffe3a0', roughness: 0.4, rim: '#4a3a10' }));
  const roads: THREE.CatmullRomCurve3[] = [], rods: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 400 && roads.length < 46; i++) {
    const d = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize(), end = d.clone().multiplyScalar(hull(d) - 0.05);
    if (height(end) > -0.05 || end.distanceTo(CENTER) < 0.35) continue;
    // Żadna mikrotubula nie biegnie przed mitochondrium, do którego wchodzimy.
    if ([0.4, 0.55, 0.7, 0.85, 1].some((k) => { const q = CENTER.clone().lerp(end, k).sub(TARGET); return q.addScaledVector(FACE, -q.dot(FACE)).length() < 0.2; })) continue;
    const pts = Array.from({ length: 9 }, (_, k) => {
      const p = CENTER.clone().lerp(end, k / 8).add(V(noise(i, k * 0.4, 1), noise(i, k * 0.4, 5), noise(i, k * 0.4, 9)).multiplyScalar(0.05 * Math.sin((Math.PI * k) / 8)));
      // Jądro i cięcie trzeba ominąć.
      const c = p.clone().sub(NUCLEUS.at), l = c.length(), least = NUCLEUS.r + 0.2;
      if (l < least && k > 1) p.copy(NUCLEUS.at).addScaledVector(c.divideScalar(l), least);
      const h = height(p);
      if (h > -0.03) p.addScaledVector(FACE, -h - 0.03);
      return p;
    });
    // Ani przed jądrem: od strony cięcia zasłaniałaby je kreska.
    if (pts.some((q) => { const o = q.clone().sub(NUCLEUS.at); return height(q) > -0.3 && o.addScaledVector(FACE, -o.dot(FACE)).length() < NUCLEUS.r + 0.03; })) continue;
    const c = new THREE.CatmullRomCurve3(pts);
    roads.push(c);
    rods.push(new THREE.TubeGeometry(c, 60, 0.0021, 5));
  }
  const tubules = new THREE.Mesh(weld(rods), matter({ color: PAINT.tubule, roughness: 0.5, head: HEAD, tint: DEEP }));
  out.add(centrioles, tubules);

  const LOAD = 90;
  const loads = Array.from({ length: LOAD }, (_, i) => ({ road: roads[i % roads.length], phase: r(), speed: (0.75 + r() * 0.5) * (r() < 0.6 ? 1 : -1), size: 0.009 + r() * 0.011, off: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize() }));
  const cargo = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), matter({ color: PAINT.vesicle, roughness: 0.35, wet: 0.6, rim: '#12484e', head: HEAD, tint: DEEP }), LOAD);
  cargo.frustumCulled = false;
  out.add(cargo);
  // Pęcherzyki przy aparacie Golgiego i wolne rybosomy w cytoplazmie.
  const buds: Copy[] = Array.from({ length: 46 }, () => {
    const a = r() * TAU, q = 0.15 + r() * 0.05;
    return { at: V(Math.cos(a) * q, (r() - 0.5) * 0.13 + q * q * 2.4, Math.sin(a) * q * 0.74).applyMatrix4(gFrame).add(GOLGI), size: 0.006 + r() * 0.007 };
  }).filter((b) => height(b.at) < 0.06);
  const budding = copies(new THREE.SphereGeometry(1, 16, 12), matter({ color: '#f2a0c0', roughness: 0.4, wet: 0.5, rim: '#5a1a3c' }), buds);
  const loose: Copy[] = [];
  for (let i = 0; i < 30000 && loose.length < 5200; i++) {
    const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
    if (height(p) > -0.01 || p.distanceTo(NUCLEUS.at) < NUCLEUS.r + 0.02 || p.length() > hull(p.clone().normalize()) - 0.03 || TARGET.distanceTo(p) < 0.1) continue;
    loose.push({ at: p, size: 0.0028 + r() * 0.0012 });
  }
  const free_ = new THREE.Group();
  for (const close of [true, false]) free_.add(sparse(copies(new THREE.IcosahedronGeometry(1, close ? 1 : 0), matter({ color: '#c9b6e8', roughness: 0.6, head: HEAD, tint: DEEP }), loose.filter((q) => (q.at.distanceTo(TARGET) < 0.45) === close))));
  out.add(budding, free_);

  for (const o of out.children) { o.receiveShadow = true; o.castShadow = o !== free_ && o !== ribosomes; }

  // --- dodatki pokazu: człowiek z drobin, bateryjki i przygaszenie wszystkiego poza elektrowniami ---
  const man = human(show, time);
  root.add(man.group);
  /** Dokąd lecą bateryjki: tuż pod przekrojem, z dala od błony i jądra. Jedna, większa, przelatuje przed jądrem na drugi koniec komórki. */
  const roomy = (p: THREE.Vector3) => { const h = height(p); return h > -0.14 && h < 0 && p.length() < hull(p.clone().normalize()) - 0.07 && p.distanceTo(NUCLEUS.at) > NUCLEUS.r + 0.03; };
  const fleet = traffic(show, plants, roomy, FACE, [V(0.42, 0.4, 0.02), V(0.2, 0.26, 0.2), V(-0.2, -0.08, 0.27), V(-0.5, -0.36, 0.26), V(-0.6, -0.5, 0.2)]);
  const calm = show.soft(() => (show.is('elektrownie', 'dostawa', 'falda', 'roznosza', 'sila') ? 0.26 : 1), 3), light = show.soft(() => (show.act === 'elektrownie' ? 0.42 : show.is('roznosza', 'sila') ? 0.2 : 0), 3);
  const paints: { to: THREE.Color; from: THREE.Color }[] = [];
  out.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
    if (m && o !== rest) for (const to of [m.color, m.userData.uniforms.uRim.value, m.userData.uniforms.uInside.value] as THREE.Color[]) paints.push({ to, from: to.clone() });
  });
  let dim = 1;
  out.add(fleet.group);

  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), size = V(1, 1, 1), none = new THREE.Quaternion();
  root.userData.tick = (t: number, level: number, dt: number) => {
    time.value = t;
    show.tick(t, dt);
    if (level < 2.2) {
      loads.forEach((l, i) => {
        // Rzeczywista prędkość kinezyny to ok. 1 µm/s, czyli 0,1 jednostki na sekundę; z krótkimi postojami.
        const s = t * 0.1 * l.speed + l.phase * 3, k = ((s + 0.06 * Math.sin(s * 14 + i)) % 1 + 1) % 1;
        l.road.getPoint(k, p).addScaledVector(l.off, l.size + 0.002);
        cargo.setMatrixAt(i, m4.compose(p, none, size.setScalar(l.size * Math.max(0.01, Math.min(1, k / 0.05, (1 - k) / 0.05)))));
      });
      cargo.instanceMatrix.needsUpdate = true;
    }
    if (dim !== calm()) { dim = calm(); for (const c of paints) c.to.copy(c.from).multiplyScalar(dim); }
    glow.value = light();
    mito.glow.value = 0.8 * glow.value;
    reach.value = show.act === 'elektrownie' ? show.t * 0.5 : 9;
    man.tick();
    fleet.tick(t);
    mito.tick(t, level, dt);
  };
  root.userData.tick(0, 1, 0);

  // Elektrownia do pokazania obok tej, do której wejdziemy: najwyższa z prawej.
  const plant = plants.slice(1).reduce((a, b) => (b.x + b.y > a.x + a.y && height(b) > -0.12 ? b : a));
  const m: Record<string, THREE.Object3D> = { ...mito.marks, c_whole: mark(root, V(0, 0, 0)), c_plant: mark(root, plant.clone().addScaledVector(FACE, 0.03)) }, turn = mito.group.quaternion;
  // Kierunki patrzenia mitochondrium podaje we własnych osiach.
  const { views } = mito;
  for (const v of Object.values(views)) v.applyQuaternion(turn);
  const on = (d: THREE.Vector3, rad: number) => mark(root, d.normalize().multiplyScalar(rad).add(NUCLEUS.at));
  const S = { ...LOOK };
  const levels: Level[] = [
      {
        show: 'Skąd masz siłę?',
        name: 'Komórka ciała', note: 'Twoje ciało jest zbudowane z bilionów takich maleńkich komórek. Każda żyje: je, pracuje i sprząta po sobie. Pomarańczowe kształty to jej elektrownie.',
        model: 'Kolory wybraliśmy sami. Osłonkę komórki i jej najdrobniejsze części pogrubiliśmy, żeby było je widać.',
        anchor: mark(root, V(0, 0.0, 0)), radius: 0.92, view: V(0.06, 0.3, 1).normalize(), look: S,
        labels: [
          { text: 'elektrownia komórki (mitochondrium)', at: m.center, enter: true }, { text: 'biblioteka komórki (jądro)', more: 'W samym środku komórki ciała leży DNA, czyli instrukcja budowy całego ciała. Poza tę bibliotekę wychodzą tylko jej kopie.', at: on(V(-0.45, 0.35, 0.35), 0.3) }, { text: 'warsztat komórki (siateczka)', more: 'Ciało składa się z maleńkich komórek. W tym miejscu komórka robi swoje nowe części: białka i tłuszcze. Nazwa ze szkoły: siateczka śródplazmatyczna.', at: on(V(-0.85, -0.45, 0.15), 0.47) },
          { text: 'poczta komórki (aparat Golgiego)', more: 'Ciało składa się z maleńkich komórek. Ta część komórki pakuje to, co w niej powstało, i wysyła tam, gdzie trzeba.', at: mark(root, GOLGI.clone().addScaledVector(FACE, 0.05)) }, { text: 'śmieciarka komórki (lizosom)', more: 'Ciało składa się z maleńkich komórek. Tu komórka rozkłada swoje stare, zużyte części na kawałki, z których zrobi coś nowego.', at: mark(root, bags.map((b) => b.at).reduce((a, b) => (b.distanceTo(V(0.55, -0.6, 0.2)) < a.distanceTo(V(0.55, -0.6, 0.2)) ? b : a))) }, { text: 'osłonka komórki (błona komórkowa)', more: 'Ciało składa się z maleńkich komórek. Każdą otacza taka cienka warstwa i pilnuje, co wchodzi do środka, a co wychodzi.', at: mark(root, edge[52]) },
          { text: 'wytwórnia maszynek w komórce (jąderko)', more: 'Tu komórka ciała robi maleńkie maszynki. Potem składają one białka, czyli części, z których są mięśnie, skóra i włosy.', at: mark(root, core.clone().addScaledVector(FACE, 0.09)) },
        ],
      },
      {
        pace: 0.6, show: 'Po co komórce elektrownie?',
        name: 'Elektrownia w komórce, czyli mitochondrium', note: 'Twoje ciało składa się z maleńkich komórek, a w nich pracują takie elektrownie. Na pofałdowanej ścianie w środku tysiące maszynek ładują bateryjki, z których masz siłę.',
        model: 'Żółte kropki to bateryjki, czyli cząsteczki ATP, które przenoszą energię. Naprawdę są ok. 10 razy mniejsze.',
        anchor: m.center, radius: 0.122, view: views.inside, up: views.insideUp,
        // W pokazie dalsza część komórki tonie w mroku, żeby było widać tylko elektrownię.
        look: { ...S, top: '#2a1a26', bottom: '#0a0609', blur: 0.8, get fog(): [number, number] { return show.is('dostawa', 'falda') ? [1.04, 1.5] : [0, 0]; }, exposure: 1.2, from: [0.75, 0.45, 0.9], shadow: 0.75, ambient: 0.95 },
        labels: [
          { text: 'maszynki, które ładują bateryjki ciała', at: m.fold, enter: true }, { text: 'zewnętrzna ściana elektrowni komórki', more: 'W komórkach ciała są maleńkie elektrownie. Ta ściana otacza jedną z nich i wpuszcza do środka drobne rzeczy, np. okruchy jedzenia, z których bierze się energia.', at: m.outer }, { text: 'instrukcja elektrowni komórki (własne DNA)', more: 'W komórkach ciała są maleńkie elektrownie. Pochodzą prawdopodobnie od bakterii, które dawno temu zamieszkały w komórkach. Dlatego każda ma własną instrukcję budowy.', at: m.dna },
          { text: 'wnętrze elektrowni komórki', more: 'Elektrownia w komórce ciała bierze tu energię z okruchów jedzenia, powoli i bez ognia. Dzięki tej energii możesz się ruszać, rosnąć i myśleć.', at: m.matrix }, { text: 'bateryjki, które zasilają ciało (ATP)', more: 'To cząsteczki, które każda komórka ciała ładuje energią jak bateryjki. Rozwożą energię tam, gdzie jest potrzebna, i dzięki temu mięśnie i mózg mogą pracować.', at: m.atp },
        ],
      },
      {
        pace: 0.7, show: 'Po co w komórce pompy i turbiny?',
        name: 'Pompy i turbiny w elektrowni komórki', note: 'W komórkach ciała są maleńkie elektrownie. Fioletowe pompy tłoczą drobinki, białe kulki, na drugą stronę ściany, a te wracają przez żółte turbiny i kręcą nimi. Stąd masz energię.',
        model: 'Białe kulki to te drobinki, protony, narysowane dużo większe niż naprawdę. Ruch jest zwolniony.',
        anchor: m.f_center, radius: 0.0068, view: views.fold, up: views.foldUp,
        // Na przekrój w pokazie patrzymy trochę od dołu, więc potrzebuje światła z tamtej strony i ostrego tła.
        look: {
          ...S, top: '#2c1a14', bottom: '#0b0605', fog: [1.2, 3], shadow: 0.7,
          get blur() { return show.playing ? 0.1 : 1; }, get exposure() { return show.playing ? 1.3 : 1.1; }, get ambient() { return show.playing ? 1.5 : S.ambient; }, get ground() { return show.playing ? '#b9b4d6' : S.ground; },
        },
        labels: [
          { text: 'turbina, która ładuje bateryjki ciała', at: m.f_head, enter: true }, { text: 'pompa w elektrowni komórki', more: 'W komórkach ciała są maleńkie elektrownie. Ta pompa bierze energię z jedzenia i przepycha drobinki, protony, za ścianę. Gdy stamtąd wracają, kręcą turbiną.', at: m.f_pump }, { text: 'ścisk drobinek w elektrowni komórki', more: 'W komórkach ciała są maleńkie elektrownie. Pompy upchnęły tu drobinki, protony. Napierają na ścianę jak woda na tamę, a gdy uciekają, kręcą turbiną.', at: m.f_lumen }, { text: 'szczelna ściana w elektrowni komórki', more: 'W komórkach ciała są maleńkie elektrownie. Pompy wypychają za tę ścianę drobinki, protony. Wrócić mogą tylko przez turbinę: kręcą nią i tak powstaje zapas energii dla ciała.', at: m.f_membrane },
        ],
      },
      {
        pace: 0.6, show: 'Jak działa turbina w komórce?',
        name: 'Maleńka turbina w komórce ciała', note: 'W komórkach Twojego ciała kręcą się takie maleńkie turbiny. Popychają je przepływające drobinki, a każdy obrót ładuje energią trzy cząsteczki, które działają jak bateryjki. Stąd masz siłę.',
        model: 'Naprawdę turbina kręci się ok. tysiąc razy szybciej. Kształty uproszczono, a przód jest przezroczysty.',
        anchor: m.s_center, radius: 0.00133, view: views.synthase, up: views.synthaseUp, look: { ...S, top: '#17263a', bottom: '#05080e', get blur() { return show.playing ? 0.1 : 0.7; }, fog: [1.3, 2.4], exposure: 1.05 },
        labels: [
          { text: 'koło turbiny w komórce ciała', more: 'W komórkach ciała kręcą się maleńkie turbiny i stąd masz energię. Białe kulki, czyli protony, wsiadają na to koło i popychają je jedna po drugiej. Osiem kulek to jeden obrót.', at: m.s_subunit }, { text: 'oś turbiny w komórce ciała', more: 'W komórkach ciała kręcą się maleńkie turbiny. Ta oś przenosi obrót z dołu na górę, a tam ładują się cząsteczki, które jak bateryjki dają Ci siłę.', at: m.s_rotor }, { text: 'góra turbiny: tu ładują się bateryjki', more: 'W komórkach ciała kręcą się maleńkie turbiny. Obracająca się oś ściska tu po kolei trzy kieszenie i w każdej ładuje cząsteczkę, która niesie energię jak bateryjka.', at: m.s_head },
          { text: 'podpora turbiny w komórce ciała', more: 'W komórkach ciała kręcą się maleńkie turbiny. Podpora trzyma górę turbiny w miejscu. Bez niej góra kręciłaby się razem z dołem i nie powstałby zapas energii dla ciała.', at: m.s_stalk }, { text: 'wejście do turbiny w komórce ciała', more: 'W ścianie elektrowni w komórce ciała kręci się maleńka turbina. Tędy wpada drobinka (proton), jedzie na kole prawie cały obrót i wypada po drugiej stronie ściany.', at: m.s_way }, { text: 'bateryjka, która daje siłę ciału (ATP)', more: 'To cząsteczka, którą maleńka turbina w komórce ciała ładuje energią. Dzięki takim bateryjkom mięśnie i mózg mogą pracować.', at: m.s_atp },
        ],
      },
    ];
  return { root, levels, show: lesson(show, { ...m, ...man.marks, courier: fleet.courier }, views, mito.count, fleet) };
}
