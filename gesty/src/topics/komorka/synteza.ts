import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { along, copies } from '../mesh';
import { type Bead, bentHelix, domain, ellipsoid, helix, molecule } from '../molecule';
import type { Film } from './film';
import { type Count, extras, RIM } from './turbina';

/**
 * Syntaza ATP ssaka w nanometrach: oś pionowa, środek błony na y = 0, macierz mitochondrium u góry.
 * Pierścień z ośmiu podjednostek c i trzon obracają się; głowa α₃β₃ i boczna podpora stoją.
 * Osiem protonów to jeden obrót, a jeden obrót to trzy ATP. Patrząc z góry, od macierzy, obrót idzie w lewo.
 */
export const COLORS = {
  ring: '#4fb0e8', ringAlt: '#2f86c8', rotor: '#7fd6f2', a: '#c58ae0', alpha: '#e2604c', beta: '#f2b54a', stalk: '#7fc08a', head: '#d8cfa8', tail: '#8d7a4e', proton: '#ffffff',
};
const TAU = Math.PI * 2;
const polar = (r: number, a: number, y: number) => V(Math.cos(a) * r, y, Math.sin(a) * r);
/** Miejsce kontaktu pierścienia z podjednostką a: z boku, trochę ku widzowi. */
export const GATE = 0.35;
const STALK = GATE + 0.12;

function hairpin(i: number): Bead[] {
  const a = (i / 8) * TAU;
  return [
    ...helix(polar(1.35, a, -3.1), polar(1.25, a + 0.05, 3.3), 0.25, i),
    ...helix(polar(2.35, a + 0.28, 3.2), polar(2.45, a + 0.33, -3), 0.26, i * 2),
    ...helix(polar(1.4, a, 3.3), polar(2.3, a + 0.27, 3.5), 0.25),
  ];
}

const rotorBeads = () => {
  // Dwie splecione helisy γ sięgające w głąb głowy oraz „stopa” δ i ε na pierścieniu.
  const strand = (turn: number, from: number, to: number) => bentHelix(Array.from({ length: 7 }, (_, i) => polar(0.62, turn + i * 0.55, from + ((to - from) * i) / 6)));
  const foot = V(0.7, 5.2, 0.4), side = V(2.2, 6.2, -0.8);
  return [
    ...strand(0, 4.4, 15.6), ...strand(Math.PI, 4.6, 13.4),
    ...domain(3, ellipsoid(foot, V(2.6, 1.6, 2.3)), foot, 2.6, 190),
    ...domain(5, ellipsoid(side, V(1.7, 2.2, 1.6)), side, 2.2, 110),
  ];
};

/** Jedna z sześciu cząstek głowy: korona u góry, środek wiążący nukleotyd i ruchoma część dolna. */
function headBeads(seed: number, low: boolean): Bead[] {
  const wedge = (y0: number, y1: number, r0: number, r1: number) => (p: THREE.Vector3) => {
    const r = Math.hypot(p.x, p.z), a = Math.atan2(p.z, p.x);
    return Math.max(y0 - p.y, p.y - y1, r0 - r, r - r1, (Math.abs(a) - 0.47) * r);
  };
  const crown = wedge(13.6, 16.9, 1.8, 4.5), middle = wedge(9.6, 14, 1.35, 5.4), bottom = wedge(6.9, 9.9, 1.75, 5);
  return low ? domain(seed + 9, bottom, V(3.3, 8.4, 0), 2.6, 130)
    : [...domain(seed, crown, V(3.2, 15.2, 0), 2.6, 140), ...domain(seed + 4, middle, V(3.5, 11.8, 0), 3, 250)];
}

export interface Synthase {
  group: THREE.Group;
  /** Kąt pierścienia w radianach i czas w sekundach. */
  turn: (angle: number, t: number) => void;
  marks: Record<string, THREE.Object3D>;
  count: Count;
}

const SKIN = /* glsl */ `float relief(vec3 p, float px) { return 0.055 * fbm(p * 2.6, 3, px * 2.6); }`;
const skin = (color: string, o: Parameters<typeof matter>[0] = {}) => matter({
  color, roughness: 0.46, wet: 0.35, relief: SKIN, rim: new THREE.Color(color).multiplyScalar(0.28), rimPower: 2.6, ...o,
});

/** Kształty wspólne dla wielu małych syntaz na fałdzie: część stojąca i obracająca się, z niewielką liczbą trójkątów. */
export function smallParts() {
  const still: Bead[] = [], spin: Bead[] = [];
  for (let i = 0; i < 6; i++) for (const low of [false, true]) for (const b of headBeads(20 + (i % 2) * 40, low)) {
    still.push({ p: b.p.clone().applyAxisAngle(V(0, 1, 0), (i / 6) * TAU), r: b.r });
  }
  const support = stalkBeads();
  for (let i = 0; i < 8; i++) spin.push(...hairpin(i));
  spin.push(...rotorBeads());
  return { head: molecule(still, 0.7, 1.7), support: molecule([...support, ...aBeads()], 0.7, 1.7), spin: molecule(spin, 0.65, 1.7) };
}

function stalkBeads(): Bead[] {
  const at = (r: number, y: number, d = 0) => polar(r, STALK + d, y);
  const osc = at(1.2, 18), low = at(6.3, 7.5);
  return [
    ...bentHelix([at(4.6, -2.6, 0.3), at(5.4, 2.5, 0.22), at(6.5, 7, 0.12), at(6.6, 12, 0.02), at(5, 16.4), at(2.4, 18.4)]),
    ...bentHelix([at(5.6, 3.4, -0.08), at(6.9, 8, -0.06), at(6.9, 13, -0.1), at(4.9, 16.6, -0.18)]),
    ...domain(71, ellipsoid(osc, V(2.6, 1.7, 2.2)), osc, 2.6, 170),
    ...domain(72, ellipsoid(low, V(1.2, 3.2, 1.5)), low, 3.2, 100),
  ];
}

function aBeads(): Bead[] {
  // Długie helisy podjednostki a leżą w błonie ukośnie i przylegają do pierścienia.
  const at = (r: number, d: number, y: number) => polar(r, GATE + d, y);
  return [
    ...bentHelix([at(3.75, -0.62, -0.9), at(3.55, 0, -0.1), at(3.8, 0.62, 1.2)]),
    ...bentHelix([at(3.9, -0.55, 0.9), at(4.5, 0.05, 1.7), at(4.6, 0.55, 2.6)]),
    ...bentHelix([at(4.5, -0.45, -2.4), at(4.6, 0.1, -1.7), at(4.7, 0.5, -0.8)]),
    ...helix(at(5.5, -0.3, -2.8), at(5.4, -0.22, 2.9)), ...helix(at(5.6, 0.12, 2.9), at(5.8, 0.18, -2.9)), ...helix(at(5.3, 0.5, -2.8), at(5.5, 0.44, 2.8)),
  ];
}

const GHOST = /* glsl */ `
  varying vec3 vN, vV;
  uniform float uFade;
  void main() {
    float edge = max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV))));
    gl_FragColor = vec4(vec3(1.0, 0.5, 0.42) * (0.02 + 0.42 * pow(edge, 3.0)), uFade);
  }`;

/** ATP i ADP z kulek: zasada, cukier i trzy albo dwa fosforany. */
function nucleotide() {
  const g = new THREE.Group(), ball = new THREE.SphereGeometry(1, 18, 12);
  const paint = (c: string, glow = 0) => matter({ color: c, roughness: 0.35, wet: 0.4, rim: new THREE.Color(c).multiplyScalar(0.3 + glow) });
  const base = paint('#5f86ff'), sugar = paint('#cfd4dc'), phosphate = paint('#ff8a1f', 0.5);
  const put = (m: THREE.Material, x: number, y: number, z: number, r: number, to: THREE.Object3D = g) => {
    const o = new THREE.Mesh(ball, m);
    o.position.set(x, y, z);
    o.scale.setScalar(r);
    to.add(o);
    return o;
  };
  put(base, -0.95, 0.1, 0, 0.26); put(base, -0.7, 0.36, 0.05, 0.24); put(base, -0.62, -0.08, 0, 0.24); put(base, -1.02, 0.42, 0.02, 0.2);
  put(sugar, -0.3, 0.1, 0.08, 0.24); put(sugar, -0.08, -0.05, 0, 0.2);
  put(phosphate, 0.24, 0.05, 0, 0.23); put(phosphate, 0.62, -0.03, 0.03, 0.23);
  const third = put(phosphate, 1, 0.05, 0, 0.23);
  return { g, third };
}

export function synthase(film: Film): Synthase {
  const group = new THREE.Group(), spin = new THREE.Group();
  group.add(spin);
  /** Góra maszynki: w pokazie na chwilę znika, żeby było widać koło, a cząsteczki ustępują bateryjkom. */
  const top = film.soft(() => (film.act === 'kolo' ? 0 : 1)), upper = <T extends THREE.Object3D>(o: T) => fading(o, top), plain = film.only('zwykle');

  const wheel = [COLORS.ring, COLORS.ringAlt].map((c) => skin(c));
  const marked = skin('#eaf6ff');
  const pin = molecule(hairpin(0), 0.2);
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(pin, i === 0 ? marked : wheel[i % 2]);
    m.rotation.y = -(i / 8) * TAU;
    spin.add(m);
  }
  const rotor = new THREE.Mesh(molecule(rotorBeads(), 0.21), skin(COLORS.rotor));
  spin.add(upper(rotor));

  // Głowa: cząstka α od strony widza jest pokazana tylko zarysem, żeby było widać obracający się trzon.
  const betas: { low: THREE.Object3D; angle: number }[] = [];
  const heads = [0, 1].map((k) => ({ top: molecule(headBeads(20 + k * 40, false), 0.24), low: molecule(headBeads(20 + k * 40, true), 0.24) }));
  for (let i = 0; i < 6; i++) {
    const beta = i % 2 === 1, a = (i / 6) * TAU + Math.PI / 2, h = heads[i % 2];
    const paint = skin(beta ? COLORS.beta : COLORS.alpha);
    const piece = new THREE.Group();
    piece.rotation.y = -a;
    group.add(upper(piece));
    if (i === 0) {
      piece.add(veil(h.top, { fragment: GHOST, add: true }), veil(h.low, { fragment: GHOST, add: true }));
      continue;
    }
    piece.add(new THREE.Mesh(h.top, paint));
    // Dolna część β otwiera się na zawiasie i zamyka, zależnie od ustawienia trzonu.
    const hinge = new THREE.Group();
    hinge.position.set(3.6, 10, 0);
    const low = new THREE.Mesh(h.low, paint);
    low.position.set(-3.6, -10, 0);
    hinge.add(low);
    piece.add(hinge);
    if (beta) betas.push({ low: hinge, angle: a });
  }

  const support = new THREE.Mesh(molecule(stalkBeads(), 0.22), skin(COLORS.stalk));
  const a = new THREE.Mesh(molecule(aBeads(), 0.2), skin(COLORS.a));
  group.add(upper(support), a);

  // Protony: jeden na każdej podjednostce c, wpuszczany i wypuszczany przy podjednostce a.
  const PROTONS = 30, STEP = TAU / 8;
  const bright = { value: 0.75 }, glow = matter({ color: '#ffffff', roughness: 0.3, rim: '#ffd9c8', uniforms: { uShine: bright }, shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.36, 0.3) * uShine; }' });
  const protons = new THREE.InstancedMesh(new THREE.SphereGeometry(0.27, 16, 12), glow, PROTONS);
  protons.frustumCulled = false;
  group.add(protons);
  const r = rng(77);
  const paths = Array.from({ length: PROTONS }, () => ({ a: r() * TAU, d: 1 + r() * 2.4, w: r() * 9 }));
  const seat = (i: number, angle: number) => (i / 8) * TAU + 0.3 - angle;

  const sites = betas.map((b, i) => {
    const m = nucleotide();
    group.add(fading(m.g, plain));
    return { ...m, angle: b.angle - 0.5, i };
  });

  for (const o of group.children) o.traverse((q) => { q.castShadow = q.receiveShadow = true; });
  const more = extras(film, GATE, betas.map((b) => b.angle));
  group.add(more.group);

  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), one = V(1, 1, 1), none = new THREE.Quaternion();
  const ease = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
  const marks = {
    ring: mark(spin, V(0, -2, 0)), rotor: mark(spin, V(0, 5.6, 0)), head: mark(group, polar(4.6, 2.2, 13)), stalk: mark(group, polar(6.9, STALK, 10)),
    a: mark(group, polar(5.2, GATE + 0.1, 0.4)), way: mark(group, polar(3.3, GATE - 0.25, -3.6)), atp: mark(group, V(0, 0, 0)), center: mark(group, V(0, 7, 0)),
    subunit: mark(spin, polar(2.6, 0.3, -0.4)), ...more.marks,
  };

  const turn = (angle: number, t: number) => {
    more.tick(angle, t);
    // W pokazie kulki są większe i siedzą na wierzchu koła, żeby było je widać.
    const shown = film.playing, grow = shown ? 1.45 : 1, rim = shown ? RIM : 2.95, wide = shown ? 0.58 : 0.42;
    bright.value = shown ? 0.05 : 0.75;
    // Od strony macierzy (z góry) obrót w lewo: w osiach three.js to dodatni kąt wokół osi Y.
    spin.rotation.y = angle;
    for (const b of betas) {
      const phase = (((angle + b.angle) / TAU) % 1 + 1) % 1;
      // Otwarta przez jedną trzecią obrotu, potem zamyka się na substratach.
      const open = ease((phase - 0.02) / 0.12) * (1 - ease((phase - 0.34) / 0.14));
      b.low.rotation.z = -wide * open;
    }
    // Miejsca wiążące: ADP z fosforanem wchodzą, gdy β jest otwarta; łączą się, gdy jest zaciśnięta; ATP wychodzi przy następnym otwarciu.
    sites.forEach((s, i) => {
      const phase = (((angle + betas[i].angle) / TAU) % 1 + 1) % 1;
      const leave = phase < 0.16 ? ease(phase / 0.16) : 0, come = phase >= 0.16 ? 1 - ease((phase - 0.16) / 0.2) : 0;
      const away = Math.max(leave, come);
      const joined = phase < 0.16 ? 1 : ease((phase - 0.62) / 0.1);
      const side = leave > 0 ? 0.5 : -0.35;
      s.g.position.copy(polar(4.35 + away * 7.5, s.angle + away * side, 11.2 + away * (leave > 0 ? 4 : -1.5)));
      s.g.rotation.set(away * 1.5 + Math.sin(t * 0.9 + i) * 0.1, -s.angle + Math.PI, away * 0.9);
      s.g.scale.setScalar(1.3 * Math.max(0.001, 1 - ease((away - 0.7) / 0.3)));
      s.third.position.set(1 + (1 - joined) * 0.55, 0.05 + (1 - joined) * 0.3, 0);
      if (i === 0) marks.atp.position.copy(s.g.position);
    });
    const beat = (x: number) => (((x / STEP) % 1) + 1) % 1;
    for (let i = 0; i < PROTONS; i++) {
      let size = 1;
      if (i < 8) {
        // Miejsce wiązania na podjednostce c. Pierścień wiezie proton prawie cały obrót; między kanałami miejsce jest puste.
        const gap = seat(i, angle) - GATE, near = Math.abs(Math.atan2(Math.sin(gap), Math.cos(gap)));
        p.copy(polar(rim, gap + GATE, 0));
        if (near < 0.2) size = 0;
      } else if (i === 8) {
        // Wsiada od strony wnętrza fałdu dokładnie wtedy, gdy podjeżdża wolne miejsce.
        p.copy(polar(3.5, GATE - 0.32, -5.2)).lerp(polar(rim, GATE - 0.2, 0), ease(beat(angle - 0.15)));
      } else if (i < 12) {
        // Wysiada po stronie macierzy i odpływa.
        const k = beat(angle + 0.25) + i - 9;
        p.copy(polar(rim, GATE + 0.2, 0)).lerp(polar(3.6, GATE + 0.3, 4.4), Math.min(1, k * 1.6));
        if (k > 0.625) p.lerp(polar(9, GATE + 0.75, 8), ease((k - 0.625) / 2.4));
        size = 1 - ease((k - 2.2) / 0.8);
      } else {
        // Tłok protonów wewnątrz fałdu: to on napędza turbinę. W pokazie zastępuje go gęstszy (`extras`).
        const w = paths[i];
        if (shown) size = 0;
        p.copy(polar(1 + w.d * 2.6, w.a + Math.sin(t * 0.3 + w.w) * 0.35, -4.7 - w.d * 0.9 + Math.sin(t * 0.8 + w.w * 3) * 0.4));
      }
      protons.setMatrixAt(i, m4.compose(p, none, one.setScalar(Math.max(0.001, size * grow))));
    }
    protons.instanceMatrix.needsUpdate = true;
  };
  turn(0, 0);
  return { group, turn, marks, count: more.count };
}

/** Kawałek dwuwarstwy lipidowej wokół syntazy: główki i ogonki prawdziwej wielkości, z wycięciem od strony widza. */
export function bilayer(reach: number, open: (x: number, z: number) => boolean): THREE.Group {
  const r = rng(41), heads = [], tails = [];
  const step = 0.82;
  for (let i = -reach / step; i <= reach / step; i++) for (let j = -reach / step; j <= reach / step; j++) for (const s of [1, -1]) {
    const x = (i + (Math.abs(Math.round(j)) % 2) * 0.5) * step + (r() - 0.5) * 0.25, z = j * step * 0.9 + (r() - 0.5) * 0.25, d = Math.hypot(x, z), a = Math.atan2(z, x);
    if (d > reach || d < 3.15 || !open(x, z)) continue;
    const da = Math.atan2(Math.sin(a - GATE), Math.cos(a - GATE));
    if (d < 6.7 && Math.abs(da) < 0.75) continue;
    const h = 2.15 + (r() - 0.5) * 0.3;
    heads.push({ at: V(x, s * h, z), size: 0.42 + r() * 0.06 });
    for (const k of [-1, 1]) {
      const lean = V((r() - 0.5) * 0.5, -s, (r() - 0.5) * 0.5);
      tails.push({ at: V(x + k * 0.17, s * (h - 1.05), z + (r() - 0.5) * 0.2), turn: along(lean), size: V(1, 1, 1) });
    }
  }
  const g = new THREE.Group();
  const tail = new THREE.CapsuleGeometry(0.13, 1.45, 2, 6);
  g.add(
    copies(new THREE.SphereGeometry(1, 14, 10), matter({ color: COLORS.head, roughness: 0.42, wet: 0.3, rim: '#3a3220' }), heads),
    copies(tail, matter({ color: COLORS.tail, roughness: 0.6, rim: '#2a2110' }), tails),
  );
  g.traverse((o) => { o.castShadow = o.receiveShadow = true; });
  return g;
}

