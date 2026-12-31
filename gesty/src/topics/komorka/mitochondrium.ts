import * as THREE from 'three';
import { between, type Fade, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { bend, copies, type Copy, noise, shuffle, sparse, weld } from '../mesh';
import { domain, ellipsoid, molecule } from '../molecule';
import { APART, crest, profile, SKIN, sway } from './fald';
import type { Film } from './film';
import { section } from './przekroj';
import { delivery } from './rozwozka';
import { bilayer, smallParts, synthase } from './synteza';
import type { Count } from './turbina';

/**
 * Mitochondrium w mikrometrach (długie na 3 µm), a w nim jeden fałd w nanometrach i jedna syntaza ATP.
 * Skala jest prawdziwa: od całego mitochondrium do syntazy zbliżamy się ok. 130 razy.
 */
const HALF = 1.5, WIDE = 0.43;
/** Płaszczyzna rozcięcia: zostaje to, co ma mniejsze z. */
const CUT = 0.1;
const NM = 1e-3;
const TAU = Math.PI * 2;
const PAINT = { outer: '#e0602c', outerIn: '#a8401f', inner: '#f08a35', fold: '#ff9d3f', lumen: '#ffd98f' };

const spine = (x: number) => V(x, 0.1 * Math.sin(x * 1.25 + 0.4), 0.05 * Math.sin(x * 1.7));
const girth = (x: number) => WIDE * Math.max(0, 1 - Math.abs(x / HALF) ** 3.2) ** 0.5 * (1 + 0.05 * Math.sin(x * 4.1 + 1));

/** Podłużna powłoka wokół osi mitochondrium, `less` niżej niż błona zewnętrzna. */
function shell(less: number, rough: number): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(1, 1, 1, 128, 180, true);
  return bend(g, (p) => {
    const u = p.y * 2, a = Math.atan2(p.z, p.x);
    // Zagęszczenie wierszy na końcach, gdzie powłoka się zamyka.
    const x = Math.sin((u * Math.PI) / 2) * (HALF - less * 0.9), r = Math.max(0.0005, girth(x * HALF / (HALF - less * 0.9)) - less);
    const c = spine(x), w = rough * (noise(x * 5, Math.cos(a) * 1.6, Math.sin(a) * 1.6 + 9) + 0.4 * noise(x * 13, Math.cos(a) * 4, Math.sin(a) * 4));
    p.set(c.x, c.y + Math.cos(a) * (r + w), c.z + Math.sin(a) * (r + w));
  });
}

/** Fałd: spłaszczony worek o zaokrąglonych brzegach, stojący w poprzek mitochondrium. `top` to najwyższe z, do którego sięga. */
interface Fold { x: number; side: number; top: number; seed: number; thick: number }
const RINGS = 26, ROUND = 72;
function foldPoint(f: Fold, q: number, a: number, face: number, out: THREE.Vector3): THREE.Vector3 {
  const r = girth(f.x) - 0.032;
  const c = spine(f.x);
  // Obrys: prawie cały przekrój, z jednej strony dosunięty do błony, z drugiej odsunięty.
  const wob = 1 + 0.05 * noise(Math.cos(a) * 1.5 + f.seed, Math.sin(a) * 1.5, f.seed * 3);
  let y = Math.cos(a) * r * 0.93 * wob * q - f.side * r * 0.05, z = Math.sin(a) * r * 0.95 * wob * q;
  if (z > f.top) z = f.top - (z - f.top) * 0.02;
  // Grubość: płasko w środku, zaokrąglony i odrobinę szerszy brzeg.
  const half = f.thick * Math.sqrt(Math.max(0, 1 - q ** 14)) * (1 + 0.25 * q ** 8);
  const wave = 0.05 * noise(y * 3.4 + f.seed, z * 3.4, f.seed * 1.7) + 0.02 * noise(y * 9, z * 9 + f.seed, 4) + 0.05 * f.side * y;
  return out.set(f.x + wave + face * half, c.y + y, c.z + z);
}
function foldMesh(f: Fold): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [], p = V(0, 0, 0);
  for (const face of [1, -1]) for (let i = 0; i <= RINGS; i++) for (let j = 0; j < ROUND; j++) {
    const q = Math.sin(((i / RINGS) * Math.PI) / 2);
    foldPoint(f, q, (j / ROUND) * TAU, face, p).toArray(pos, pos.length);
  }
  const row = (RINGS + 1) * ROUND;
  for (let s = 0; s < 2; s++) for (let i = 0; i < RINGS; i++) for (let j = 0; j < ROUND; j++) {
    const o = s * row, a = o + i * ROUND + j, b = o + i * ROUND + ((j + 1) % ROUND), c = a + ROUND, d = b + ROUND;
    if (s) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const KEEP = `float keep(vec3 p) { return ${CUT} - p.z + 0.012 * noise3(p * vec3(7.0, 9.0, 1.0)); }`;
const GRAIN = /* glsl */ `float relief(vec3 p, float px) { return px < 0.001 ? 0.003 * fbm(p * 90.0, 2, px * 90.0) : 0.0045 * fbm(p * 30.0, 2, px * 30.0); }`;

export interface Mitochondrion {
  group: THREE.Group;
  tick: (t: number, level: number, dt: number) => void;
  /** Miejsca podpisów i środki poziomów. */
  marks: Record<string, THREE.Object3D>;
  /** Kierunki patrzenia na całość, na fałd, na jego przekrój i na jedną syntazę, w osiach mitochondrium. */
  views: Record<'inside' | 'insideUp' | 'fold' | 'foldUp' | 'section' | 'wide' | 'sectionUp' | 'synthase' | 'wheel' | 'pocket' | 'above' | 'synthaseUp', THREE.Vector3>;
  /** Własne światło całego mitochondrium w pokazie. */
  glow: { value: number };
  count: Count;
}

export function mitochondrion(film: Film): Mitochondrion {
  const group = new THREE.Group();
  const r = rng(12);

  // --- błony ---
  /** Własne światło całej elektrowni i jednej fałdy; niezerowe tylko w pokazie. */
  const glow = { value: 0 }, fold = { value: 0 }, picked = film.only('falda'), SHINE = 'vec3 shine(vec3 p, vec3 c) { return c * uGlow; }';
  const body = new THREE.Group();
  group.add(body);
  const outer = new THREE.Mesh(shell(0, 0.012), matter({
    color: PAINT.outer, inside: PAINT.outerIn, side: THREE.DoubleSide, roughness: 0.48, wet: 0.5, rim: '#4a1606', keep: KEEP, relief: GRAIN,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.35 * noise3(p * 6.0) * 0.6); }', shine: SHINE, uniforms: { uGlow: glow },
  }));
  const inner = new THREE.Mesh(shell(0.026, 0.01), matter({
    color: PAINT.inner, inside: '#b8501f', side: THREE.DoubleSide, roughness: 0.4, rim: '#4a1c06', keep: KEEP, relief: GRAIN,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.3 * noise3(p * 8.0) * 0.6); }', shine: SHINE, uniforms: { uGlow: glow },
  }));
  body.add(outer, inner);

  // --- fałdy ---
  const TARGET_X = 0.16;
  const folds: Fold[] = [];
  for (let x = -1.32, i = 0; x < 1.34; x += 0.076 + r() * 0.02, i++) {
    if (x - TARGET_X > -0.085 && x - TARGET_X < 0.21) continue;
    // Część fałdów nie sięga rozcięcia, więc widać ich całe, zaokrąglone brzegi.
    const low = r() < 0.42;
    folds.push({ x, side: i % 2 ? 1 : -1, top: low ? CUT - 0.03 - r() * 0.13 : 1, seed: i * 1.37 + 2, thick: 0.013 + r() * 0.003 });
  }
  const target: Fold = { x: TARGET_X, side: 1, top: CUT - 0.035, seed: 50.3, thick: 0.013 };
  const paint = (light: { value: number }) => matter({
    color: PAINT.fold, inside: PAINT.lumen, side: THREE.DoubleSide, roughness: 0.36, rim: '#5a2607', keep: KEEP, relief: GRAIN,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return gl_FrontFacing ? c * (1.0 + 0.28 * noise3(p * 9.0) * 0.6) : c; }', shine: SHINE, uniforms: { uGlow: light },
  });
  // Na poziomie 3 liczą się tylko najbliżsi sąsiedzi; reszta i tak ginie w głębi, a kosztowałaby najwięcej.
  const beside = (f: Fold) => Math.abs(f.x - TARGET_X) < 0.33;
  const all = new THREE.Mesh(weld(folds.filter(beside).map(foldMesh)), paint(glow));
  const distant = fading(new THREE.Mesh(weld(folds.filter((f) => !beside(f)).map(foldMesh)), paint(glow)), between(0, 2.35));
  const one = fading(new THREE.Mesh(foldMesh(target), paint(fold)), between(0, 2.35));
  body.add(all, distant, one);

  // --- to, co pływa w macierzy ---
  const inside = (p: THREE.Vector3, gap: number) => { const c = spine(p.x); return Math.hypot(p.y - c.y, p.z - c.z) < girth(p.x) - gap && p.z < CUT - gap * 0.3; };
  /** Przed fałdem, do którego wejdziemy, zostaje wolna przestrzeń: nic nie może go zasłaniać. */
  const clear = (p: THREE.Vector3) => p.x < TARGET_X - 0.03 || p.x > TARGET_X + 0.3 || p.z < CUT - 0.3;
  const spots = (n: number, gap: number) => {
    const out: THREE.Vector3[] = [];
    while (out.length < n) { const p = V((r() * 2 - 1) * HALF, (r() * 2 - 1) * 0.55, (r() * 2 - 1) * 0.5); if (inside(p, gap) && clear(p)) out.push(p); }
    return out;
  };
  // W pokazie sąsiednie fałdy i drobnica nie schodzą głębiej: przy przekroju odciągałyby wzrok, a w locie zasłaniały drogę.
  const alone = film.soft(() => (film.playing ? 1 : 0)), aside = <T extends THREE.Object3D>(o: T, fade: Fade = () => 1) => fading(o, (level) => fade(level) * (1 - alone() * (1 - between(0, 2.3)(level))));
  const ribosomes = copies(new THREE.IcosahedronGeometry(1, 1), matter({ color: '#8f4a86', roughness: 0.6, rim: '#2a1026', relief: 'float relief(vec3 p, float px) { return 0.0035 * fbm(p * 170.0, 3, px * 170.0); }' }), spots(1500, 0.05).map((at) => ({ at, size: 0.0095 + r() * 0.003 })));
  const granules = copies(new THREE.IcosahedronGeometry(1, 2), matter({ color: '#4a2a3c', roughness: 0.35, wet: 0.5 }), spots(46, 0.07).map((at) => ({ at, size: 0.016 + r() * 0.008 })));
  body.add(aside(ribosomes), aside(granules));
  aside(all);

  // Kolisty DNA mitochondrium, zwinięty w kłębek.
  const loops = [-0.62, 0.72].map((x, k) => {
    const c = spine(x).add(V(0, 0.06 - k * 0.14, CUT - 0.09));
    const pts = Array.from({ length: 34 }, (_, i) => {
      const a = (i / 34) * TAU;
      return c.clone().add(V(0.055 * Math.sin(a * 3 + k), 0.075 * Math.cos(a * 2) * (1 + 0.3 * Math.sin(a * 5)), 0.045 * Math.sin(a * 5 + 1)));
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 260, 0.0045, 6, true);
  });
  const dna = new THREE.Mesh(weld(loops), matter({ color: '#49b6ff', roughness: 0.4, rim: '#123a66' }));
  body.add(dna);

  // --- główki syntaz w rzędach na brzegach fałdów, prawdziwej wielkości (10 nm) ---
  const p = V(0, 0, 0), q = V(0, 0, 0);
  const rows = (f: Fold) => {
    const steps = Math.round((TAU * girth(f.x)) / 0.013), list: Copy[] = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * TAU;
      foldPoint(f, 1, a, 0, p);
      if (p.z > CUT - 0.004) continue;
      // Tylko wolny brzeg: po stronie styku z błoną wewnętrzną syntaz nie ma.
      if (Math.cos(a) * f.side < -0.72) continue;
      foldPoint(f, 0.9, a, 0, q);
      const out = p.clone().sub(q).normalize();
      for (const s of [1, -1]) list.push({ at: p.clone().addScaledVector(out, 0.008).add(V(s * 0.012, 0, 0)), size: 0.0055 });
    }
    return list;
  };
  const heads = folds.flatMap(rows);
  const crown = aside(sparse(copies(new THREE.IcosahedronGeometry(1, 1), matter({ color: '#ffe08a', roughness: 0.4, rim: '#5a3d08' }), shuffle(heads))), between(1.6, 4));
  body.add(crown);
  // Fałda, do której wejdziemy, ma z daleka maszynki tylko w pokazie: poza nim zastępuje je dokładny model poziomu 3.
  body.add(fading(copies(crown.geometry, crown.material as THREE.Material, rows(target)), (level) => picked() * between(1.5, 2.4)(level)));

  // --- ATP wypływające do komórki ---
  const FLOW = 150;
  const flow = fading(new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0095, 2), matter({
    color: '#fff2a0', roughness: 0.4, shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.78, 0.2) * 1.5; }',
  }), FLOW), (level) => (film.is('dostawa', 'falda') ? 0 : between(1.7, 2.1)(level)));
  flow.frustumCulled = false;
  flow.userData.untouchable = true;
  const starts = Array.from({ length: FLOW }, () => {
    const f = folds[Math.floor(r() * folds.length)], a = r() * TAU;
    const from = foldPoint(f, 1, a, 0, V(0, 0, 0)).clone();
    const c = spine(from.x), way = V(0, from.y - c.y, Math.min(from.z - c.z, 0) - 0.12).normalize();
    return { from, way, phase: r(), bend: r() * TAU };
  });
  group.add(flow);

  for (const o of [outer, inner, all, distant, one, ribosomes, granules, dna, crown]) { o.receiveShadow = true; o.castShadow = o !== crown; }

  // --- poziom 3: brzeg jednego fałdu w nanometrach ---
  const rim = foldPoint(target, 1, Math.PI / 2, 0, V(0, 0, 0)).clone();
  const ridge = new THREE.Group();
  // Wzdłuż grzbietu biegnie oś Y mitochondrium, a grzbiet patrzy ku rozcięciu (+Z).
  ridge.position.copy(rim).add(V(0, 0, -0.012));
  ridge.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 1, 0), V(0, 0, 1), V(1, 0, 0)));
  ridge.scale.setScalar(NM);
  group.add(ridge);
  const edge = foldEdge(film);
  ridge.add(edge.group);

  const marks: Record<string, THREE.Object3D> = {
    center: mark(group, V(0, 0, 0)), fold: ridge,
    outer: mark(group, V(-1.0, spine(-1).y + girth(-1) * 0.98, 0.02)), inner: mark(group, V(-0.5, spine(-0.5).y - girth(0.5) * 0.93, CUT - 0.02)),
    dna: mark(group, loops.length ? spine(0.72).add(V(0, -0.08, CUT - 0.05)) : V(0, 0, 0)), matrix: mark(group, V(-0.2, 0.2, CUT - 0.06)), atp: mark(group, V(0, 0, 0)),
    ...edge.marks,
  };

  // Osie ekranu, gdy patrzymy na całą elektrownię: ku widzowi, w górę i w prawo.
  const near = V(-0.62, -0.3, 1).normalize(), tall = V(0.42, 1, 0), upward = tall.clone().addScaledVector(near, -tall.dot(near)).normalize(), clock = { value: 0 };
  const supply = delivery(film, clock, upward.clone().cross(near), upward, near);
  group.add(supply.group);
  Object.assign(marks, supply.marks);
  const row = V(TARGET_X - 0.42, 0.14, CUT);
  marks.row = mark(group, heads.reduce((a, b) => (b.at.distanceTo(row) < a.at.distanceTo(row) ? b : a)).at.clone());

  const ofFold = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(ridge.quaternion), ofMachine = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(edge.turn).applyQuaternion(ridge.quaternion);
  const m4 = new THREE.Matrix4(), one3 = V(1, 1, 1), none = new THREE.Quaternion();
  return {
    group, marks, count: edge.count, glow,
    views: {
      inside: near, insideUp: tall,
      fold: ofFold(0.8, 0.42, 1), foldUp: ofFold(0.12, 1, 0), section: ofFold(-1, 0.14, -0.2), wide: ofFold(-1, 0.12, 0.12), sectionUp: ofFold(0, 1, 0),
      synthase: ofMachine(0.12, 0.12, 1), wheel: ofMachine(0.12, 0.72, 1), pocket: ofMachine(-0.36, 0.16, 1), above: ofMachine(0.1, 0.62, 1), synthaseUp: ofMachine(0, 1, 0),
    },
    tick(t, level, dt) {
      clock.value = t;
      supply.tick(t);
      fold.value = 0.7 * picked() * (1 + 0.25 * Math.sin(t * 2.6));
      if (level > 1.2 && level < 2.8) {
        starts.forEach((s, i) => {
          const k = ((t * 0.1 + s.phase) % 1 + 1) % 1;
          p.copy(s.from).addScaledVector(s.way, k * k * 0.75);
          p.x += Math.sin(s.bend + k * 5) * 0.05 * k;
          if (i === 0) marks.atp.position.copy(p);
          flow.setMatrixAt(i, m4.compose(p, none, one3.setScalar(Math.max(0.001, Math.sin(Math.PI * k) ** 0.5))));
        });
        flow.instanceMatrix.needsUpdate = true;
      }
      edge.tick(t, level, dt);
    },
  };
}

// --- brzeg fałdu ---

const LONG = 150, DEEP = 190;

function sheet(offset: number): THREE.BufferGeometry {
  const total = APART * Math.PI + DEEP * 2, ns = 220, nx = 110;
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= ns; i++) for (let j = 0; j <= nx; j++) {
    const u = (i / ns) * 2 - 1, s = (Math.sign(u) * Math.abs(u) ** 1.35 * total) / 2, x = ((j / nx) * 2 - 1) * LONG, c = profile(s);
    pos.push(x, c.y + c.ny * offset + crest(x), c.z + c.nz * offset + sway(x, c.y));
  }
  for (let i = 0; i < ns; i++) for (let j = 0; j < nx; j++) { const a = i * (nx + 1) + j, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function foldEdge(film: Film) {
  const group = new THREE.Group(), marks: Record<string, THREE.Object3D> = {};
  const r = rng(5);
  const near = fading(new THREE.Group(), between(2.6, 4));
  group.add(near);

  // Przedni arkusz jest wycięty przy prawym końcu: widać środek fałdu z protonami.
  // Wokół syntazy, którą oglądamy na poziomie 4, prosta błona ustępuje błonie z pojedynczych lipidów.
  // W pokazie wszystko przed `uSlice` jest odcięte, żeby było widać obie strony ściany; wtedy okna z boku nie ma.
  const hole = { value: new THREE.Vector4(0, 0, 0, 0) }, slice = { value: -1e6 };
  const window_ = 'float keep(vec3 p) { if (uHole.w > 0.0 && distance(p, uHole.xyz) < uHole.w) return -1.0; float e = 30.0 + 5.0 * noise3(p * 0.09); return min(p.x - uSlice, p.z < 0.0 || uSlice > -1e5 ? 1.0 : max(e - p.x + max(0.0, p.y + 12.0) * 6.0, -p.y - 78.0 - 6.0 * noise3(p * 0.07))); }';
  const lipids = /* glsl */ `
    float relief(vec3 p, float px) {
      float seen = 1.0 - smoothstep(0.12, 0.5, px);
      float h = 0.3 * noise3(p * 0.2);
      if (seen > 0.0) h += seen * 0.17 * noise3(p * 2.1);
      return h;
    }`;
  const speck = 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.96 + 0.18 * noise3(p * 0.07)); }';
  const SKINS = [['#e58b3c', '#8d4a1c'], ['#b56a30', '#ffcf86']].map((x) => x.map((c) => new THREE.Color(c)));
  const skins = [SKIN, -SKIN].map((o, i) => {
    const m = new THREE.Mesh(sheet(o), matter({
      color: SKINS[i][0], inside: SKINS[i][1], side: THREE.DoubleSide, roughness: 0.42, wet: 0.45, rim: '#4a2208', relief: lipids, tint: speck, keep: window_, uniforms: { uHole: hole, uSlice: slice },
    }));
    near.add(m);
    return m;
  });
  // Dalej od nas ten sam fałd jest zwykłą błoną poziomu 2, więc tu wystarczą końce przekroju.
  for (const end of [-1, 1]) {
    const s: number[] = [], idx: number[] = [], total = APART * Math.PI + DEEP * 2, n = 160;
    for (let i = 0; i <= n; i++) {
      const c = profile(((i / n) * 2 - 1) * total / 2), x = end * LONG;
      for (const o of [SKIN, -SKIN]) s.push(x, c.y + c.ny * o + crest(x), c.z + c.nz * o + sway(x, c.y));
      if (i) { const a = i * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(s, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    near.add(fading(new THREE.Mesh(g, matter({ color: '#d8b878', side: THREE.DoubleSide, roughness: 0.6 })), () => (part.on ? 0 : 1)));
  }

  // --- rzędy podwójnych syntaz na grzbiecie ---
  const parts = smallParts();
  const PITCH = 13.5, COUNT = Math.floor((LONG * 2 - 20) / PITCH) * 2 + 2;
  const places: { at: THREE.Vector3; turn: THREE.Quaternion; phase: number; speed: number }[] = [];
  for (let i = 0; i < COUNT; i++) {
    const row = i % 2 ? 1 : -1, x = (Math.floor(i / 2) - (COUNT / 2 - 1) / 2) * PITCH + (r() - 0.5) * 1.6;
    // Dwie syntazy pary odchylają się od siebie o ok. 90°.
    const a = row * (0.76 + (r() - 0.5) * 0.08);
    const at = V(x, Math.cos(a) * (APART) + crest(x), Math.sin(a) * APART + sway(x, 0));
    const turn = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), a).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), row > 0 ? 0 : Math.PI));
    places.push({ at, turn, phase: r() * TAU, speed: 0.75 + r() * 0.5 });
  }
  // Ta jedna, do której wchodzimy: z przedniego rzędu, blisko środka.
  const chosen = places.reduce((best, p, i) => (p.at.z > 0 && Math.abs(p.at.x + 6) < Math.abs(places[best].at.x + 6) ? i : best), 1);
  const relief = 'float relief(vec3 p, float px) { return 0.14 * fbm(p * 1.1, 3, px * 1.1); }';
  const paints = { head: '#f0a03c', support: '#7fc08a', spin: '#5cb8ee' };
  const crowd = (['head', 'support', 'spin'] as const).map((k) => {
    const m = copies(parts[k], matter({ color: paints[k], roughness: 0.45, wet: 0.3, relief, rim: new THREE.Color(paints[k]).multiplyScalar(0.2) }), places.map((p) => ({ at: p.at, turn: p.turn, color: new THREE.Color('#ffffff') })));
    m.frustumCulled = false;
    near.add(m);
    return m;
  });
  // W przybliżeniu na zmianę kolory cząstek α i β.
  const wheels = crowd[2];

  // --- pompy protonowe na płaskich ścianach ---
  const pumpShapes = [
    { color: '#8f7fe0', beads: [...domain(301, ellipsoid(V(0, 6, 0), V(2.8, 7, 2.8)), V(0, 6, 0), 7, 420), ...domain(302, ellipsoid(V(5, 0, 0), V(8.5, 2.9, 2.6)), V(5, 0, 0), 8.6, 420)] },
    { color: '#58a7c9', beads: [...domain(303, ellipsoid(V(-3.2, 1.5, 0), V(3.2, 6.2, 3)), V(-3.2, 1.5, 0), 6.4, 330), ...domain(304, ellipsoid(V(3.2, 1.5, 0), V(3.2, 6.2, 3)), V(3.2, 1.5, 0), 6.4, 330)] },
    { color: '#5fbf8f', beads: domain(305, ellipsoid(V(0, 0.5, 0), V(3.4, 5, 3)), V(0, 0.5, 0), 5.4, 330) },
  ];
  const pumps: { x: number; y: number; side: number }[] = [];
  const spotsFor = pumpShapes.map(() => [] as Copy[]);
  for (let i = 0; i < 5000 && pumps.length < 190; i++) {
    const side = r() < 0.5 ? 1 : -1, x = (r() * 2 - 1) * (LONG - 14), y = -26 - r() * 150;
    if (pumps.some((q) => q.side === side && Math.hypot(q.x - x, q.y - y) < 13.5)) continue;
    if (side > 0 && x > 16 && y > -96) continue;
    const z = side * (APART + 1.5 * (1 - Math.exp(y / 30))) + sway(x, y);
    const turn = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(0, 0, side)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * TAU));
    spotsFor[pumps.length % 3].push({ at: V(x, y, z), turn });
    pumps.push({ x, y, side });
  }
  const machines = pumpShapes.map((s, i) => {
    const m = copies(molecule(s.beads, 0.55, 1.5), matter({ color: s.color, roughness: 0.45, wet: 0.3, relief, rim: new THREE.Color(s.color).multiplyScalar(0.2) }), spotsFor[i]);
    near.add(m);
    return m;
  });

  // --- protony: pompa wpycha je do środka fałdu, a one wędrują ku grzbietowi, do syntaz ---
  const PROTONS = 420;
  const protons = new THREE.InstancedMesh(new THREE.SphereGeometry(0.85, 12, 9), matter({ color: '#fff', roughness: 0.3, shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.36, 0.3) * 0.75; }' }), PROTONS);
  protons.frustumCulled = false;
  // Druga maszynka tej samej pary stoi w sąsiednim rzędzie.
  const part = section(film, [places[chosen], places[chosen - 1]]);
  near.add(part.group);
  fading(protons, (level) => (part.on ? 0 : between(2.6, 3.35)(level)));
  near.add(protons);
  const trips = Array.from({ length: PROTONS }, () => {
    const from = pumps[Math.floor(r() * pumps.length)], to = places[Math.floor(r() * places.length)];
    return { from, to, phase: r(), slow: 0.045 + r() * 0.03, w: r() * 40 };
  });

  const only = [...skins, ...crowd, ...machines];
  for (const o of only) o.castShadow = o.receiveShadow = true;

  // --- poziom 4: jedna syntaza z bliska ---
  const spot = places[chosen];
  const crowded = places.map((_, i) => i).filter((i) => Math.abs(places[i].at.x - spot.at.x) < 34);
  const close = fading(new THREE.Group(), between(3.6, 4));
  close.position.copy(spot.at);
  close.quaternion.copy(spot.turn);
  group.add(close);
  const big = synthase(film);
  const membrane = bilayer(17, (x, z) => z < 0.4 + 0.25 * Math.abs(x) * 0.6);
  close.add(big.group, membrane);
  for (const [k, m] of Object.entries(big.marks)) marks[`s_${k}`] = m;

  const at = (x: number, s: number, o = 0) => { const c = profile(s); return mark(near, V(x, c.y + c.ny * o + crest(x), c.z + c.nz * o + sway(x, c.y))); };
  const front = pumps.filter((q) => q.side > 0 && q.x < 0).sort((a, b) => Math.hypot(a.x + 45, a.y + 45) - Math.hypot(b.x + 45, b.y + 45))[0];
  marks.f_center = mark(near, V(4, -20, 0));
  marks.f_head = mark(near, spot.at.clone().add(V(0, 12, 0).applyQuaternion(spot.turn)));
  marks.f_pump = mark(near, V(front.x, front.y, APART + 8));
  marks.f_lumen = mark(near, V(62, -42, 0));
  marks.f_membrane = at(-86, 74, SKIN);
  for (const [k, m] of Object.entries(part.marks)) marks[`c_${k}`] = m;

  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), size = V(1, 1, 1), q = new THREE.Quaternion(), spin = new THREE.Quaternion(), none = new THREE.Quaternion(), UP = V(0, 1, 0);
  const zero = V(0, 0, 0).setScalar(0.0001), full = V(1, 1, 1), shade = new THREE.Color();
  /** Pierścień rusza się skokami, po jednym protonie, z krótkim odpoczynkiem. */
  const step = (x: number) => { const n = TAU / 8, k = x / n, i = Math.floor(k), f = k - i; return (i + Math.min(1, f / 0.62) ** 2 * (3 - 2 * Math.min(1, f / 0.62))) * n; };
  let hidden = false, opened = false, lit = 1;
  return {
    group, marks, count: big.count,
    /** Obrót syntazy, do której wchodzimy: jej oś jest odchylona od grzbietu. */
    turn: spot.turn,
    tick(t: number, level: number, dt: number) {
      if (level < 2.3) return;
      part.tick(t, dt, level > 3.5);
      if (level < 3.9) {
        places.forEach((pl, i) => {
          const angle = part.on && (i === chosen || i === chosen - 1) ? part.angle : pl.phase + t * 1.5 * pl.speed;
          wheels.setMatrixAt(i, m4.compose(pl.at, q.copy(pl.turn).multiply(spin.setFromAxisAngle(UP, angle)), part.on && pl.at.x < part.cut - 3 ? zero : full));
        });
        wheels.instanceMatrix.needsUpdate = true;
        if (!part.on) trips.forEach((w, i) => {
          const k = ((t * w.slow + w.phase) % 1 + 1) % 1;
          // Przez pompę w głąb ściany, potem błądzenie w szczelinie i na koniec do syntazy.
          const into = Math.min(1, k / 0.12), up = Math.max(0, (k - 0.12) / 0.88);
          const s = up * up * (3 - 2 * up);
          const wild = Math.sin(Math.PI * up);
          p.set(
            w.from.x + (w.to.at.x - w.from.x) * s + wild * 12 * Math.sin(w.w + t * 0.5),
            w.from.y + (w.to.at.y - 7 - w.from.y) * s + wild * 9 * Math.sin(w.w * 2 + t * 0.7),
            (1 - into) * w.from.side * (APART + 8) + into * wild * 5 * Math.sin(w.w * 3 + t * 0.9) + sway(w.from.x, w.from.y) * (1 - s));
          protons.setMatrixAt(i, m4.compose(p, none, size.setScalar(Math.max(0.001, Math.min(1, k / 0.04, (1 - k) / 0.04)))));
        });
        protons.instanceMatrix.needsUpdate = true;
      }
      const hide = level > 3.5, dark = film.playing ? 0.32 : 1;
      if (hide !== hidden || part.on !== opened || dark !== lit) {
        hidden = hide;
        opened = part.on;
        lit = dark;
        // W pokazie to, o czym nie mowa, jest przygaszone i matowe.
        if (hide || dark === 1) skins.forEach(({ material: m }, i) => {
          m.color.copy(SKINS[i][0]).multiplyScalar(dark < 1 ? 0.2 : 1);
          m.userData.uniforms.uInside.value.copy(SKINS[i][1]).multiplyScalar(dark * dark);
          m.roughness = dark < 1 ? 0.95 : 0.42;
          (m as THREE.MeshPhysicalMaterial).clearcoat = dark < 1 ? 0.01 : 0.45;
        });
        // Z bliska prosty model ustępuje dokładnemu, w tym samym miejscu, a na przekroju znika to, co stoi przed cięciem.
        for (const m of crowd) {
          places.forEach((pl, i) => {
            m.setMatrixAt(i, m4.compose(pl.at, pl.turn, (hide && crowded.includes(i)) || (opened && pl.at.x < part.cut - 3) ? zero : full));
            m.setColorAt(i, shade.setScalar(i === chosen || i === chosen - 1 ? 1 : dark));
          });
          m.instanceMatrix.needsUpdate = m.instanceColor!.needsUpdate = true;
        }
        machines.forEach((m, k) => { spotsFor[k].forEach((o, i) => m.setMatrixAt(i, m4.compose(o.at, o.turn!, opened && o.at.x < part.cut + 60 ? zero : full))); m.instanceMatrix.needsUpdate = true; });
        hole.value.set(spot.at.x, spot.at.y, spot.at.z, hide ? 16.5 : 0);
        slice.value = opened ? part.cut : -1e6;
      }
      if (hide) for (const i of crowded) wheels.setMatrixAt(i, m4.compose(places[i].at, places[i].turn, zero));
      // W pokazie każdy krok zaczyna obrót od tego samego miejsca: kulka po kulce, potem od chwili, gdy do kieszeni wpada pusta bateryjka, a na końcu szybko i równo.
      if (level > 2.9) big.turn(film.act === 'kolo' ? step(film.t * 1.5) : film.act === 'kieszen' ? 4.3 + film.t * 1.1 : film.act === 'trzy' ? film.t * 1.9 : step(t * 0.8), t);
    },
  };
}

