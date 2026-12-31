import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { copies, type Copy, weld } from '../mesh';
import { bar, block, PATTERN, type Rect, rod } from './miary';
import { COPPER, GRAINS } from './warstwy';

/**
 * Poziom 3 w nanometrach: komórka NAND z czterech tranzystorów, a wokół niej zwykłe komórki tej samej wysokości.
 *
 * Osie: X wzdłuż żeberek, Z w poprzek (rośnie ku widzowi), Y w górę, 0 to powierzchnia izolacji między żeberkami.
 * Bramka A leży w x = 0, B w x = 57. Szyna masy: z = 45, szyna zasilania: z = −195.
 *
 * Połączenia (dyfuzje d0, d1, d2 leżą w x = −28,5; 28,5; 85,5):
 *   n: masa – d0 – [A] – d1 – [B] – d2 – wyjście           (szeregowo, d1 bez styku)
 *   p: zasilanie – d0 – [A] – d1 – wyjście, zasilanie – d2 – [B] – d1   (równolegle)
 *   wyjście: styk p d1 → M0 (z = −115) → M1 (x = 85,5) → M0 (z = −35) → styk n d2
 */
export const CPP = 57, ROW = 240, FIN = { w: 6, h: 52 }, GATE = { l: 18, top: 74 }, SPACER = 6;
const N = [0, -30], P = [-120, -150], VSS = 45, VDD = -195, D = [-28.5, 28.5, 85.5];
const M0 = { y: 108, h: 35, w: 20 }, M1 = { y: 165, h: 40, w: 24 };
/** Zakres podłogi z tranzystorami: tyle, ile odsłania wykop z poziomu 2. */
const FLOOR: Rect = { x0: -2340, x1: 1340, z0: -1100, z1: 4640 };
/** To, co zasłaniałoby przekrój tranzystora z poziomu 4. */
const dropped = (x: number, z: number) => z > 20 || (x > -66 && z > -60);

export const TINT = { n: '#5b8fc9', p: '#c9768f', cobalt: '#9aa3b4', gate: '#b9a06a', spacer: '#7d8c9c', oxide: '#26324a' };

/** Dwa zrośnięte kryształy epitaksji na parze żeberek; długie na 1 wzdłuż X, środek pary w z = 0. */
function gems(): THREE.BufferGeometry {
  const one = (z: number) => {
    const s = new THREE.Shape([[-4, 4], [4, 4], [15.2, 27], [15.2, 33], [5, 58], [-5, 58], [-15.2, 33], [-15.2, 27]].map(([a, y]) => new THREE.Vector2(a, y)));
    return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5).rotateY(Math.PI / 2).translate(0, 0, z);
  };
  return weld([one(15), one(-15)]);
}

export const amber = 'vec3(1.0, 0.36, 0.035)';
const slow = (k: number) => k * k * (3 - 2 * k);

export interface Gate {
  group: THREE.Group; marks: Record<string, THREE.Object3D>;
  tick: (t: number, level: number) => void;
  /** Teksty podpisów zmieniające się w czasie. */
  says: { a: string; b: string; y: string; n: string; p: string };
  /** Pokaz ustawia wejścia sam; `null` oddaje bramkę zwykłemu rytmowi. */
  put: (inputs: [number, number] | null) => void;
  /** Pokaz: `hush` przygasza sąsiadów, `clear` zdejmuje przód razem z naszą komórką, żeby w jej miejscu stanęły krany rozcięte jak na poziomie 4. */
  mood: { hush: number; clear: number };
}

export function nand(): Gate {
  const group = new THREE.Group(), r = rng(8), mood = { hush: 0, clear: 0 };
  /** Część widoczna na poziomach od–do, którą pokaz może zdjąć. */
  const shed = (from: number, to: number) => { const f = between(from, to); return fading(new THREE.Group(), (level) => f(level) * (1 - mood.clear)); };
  const stay = new THREE.Group(), front = shed(0, 3.4), beside = shed(0, 9);
  group.add(stay, front, beside);
  const volt = { A: { value: 0 }, B: { value: 0 }, Y: { value: 1 }, M: { value: 0 }, hi: { value: 1 }, lo: { value: 0 } };
  type Net = keyof typeof volt;

  // --- materiały ---
  const NANO = `${PATTERN}${GRAINS}`;
  /** Sąsiednie komórki są przygaszone, żeby wzrok trafiał na naszą bramkę; w pokazie jeszcze bardziej. */
  const quiet: { m: THREE.MeshStandardMaterial; c: THREE.Color; wet: number }[] = [];
  const dim = (m: THREE.MeshStandardMaterial, k = 0.34) => { m.color.multiplyScalar(k); m.envMapIntensity = 0.6; quiet.push({ m, c: m.color.clone(), wet: m instanceof THREE.MeshPhysicalMaterial ? m.clearcoat : 0 }); return m; };
  const live = (net?: Net, k = 0.5) => (net ? { uniforms: { uV: volt[net] }, shine: `vec3 shine(vec3 p, vec3 c) { return ${amber} * uV * ${(k * 0.42).toFixed(3)}; }` } : {});
  const warm = (net?: Net) => (net ? 'mix(c * 0.32, vec3(1.0, 0.4, 0.06), 0.65 * uV)' : 'c');
  const copper = (net?: Net) => matter({ color: COPPER, metalness: 1, roughness: 0.5, head: NANO, tint: `vec3 tint(vec3 p, vec3 c, float px) { return metal(p, ${warm(net)}, 26.0, px); }`, relief: 'float relief(vec3 p, float px) { return 0.5 * fbm(p * 0.07, 3, px * 0.07); }', ...live(net, 0.3) });
  const cobalt = (net?: Net) => matter({ color: TINT.cobalt, metalness: 0.9, roughness: 0.36, head: NANO, tint: `vec3 tint(vec3 p, vec3 c, float px) { return metal(p, ${warm(net)}, 11.0, px); }`, relief: 'float relief(vec3 p, float px) { return 0.25 * fbm(p * 0.13, 3, px * 0.13); }', ...live(net, 0.34) });
  const gateMetal = (net?: Net) => matter({
    color: TINT.gate, metalness: 0.85, roughness: 0.38, head: NANO,
    // Na zewnątrz złocisty azotek tytanu, w środku wypełnienie z wolframu.
    tint: `vec3 tint(vec3 p, vec3 c, float px) { c = ${warm(net)}; float x = abs(fract(p.x / 57.0 + 0.5) - 0.5) * 57.0; return metal(p, mix(mix(vec3(0.3, 0.31, 0.35), c, 0.45), c, smoothstep(5.2, 6.2, x)), 8.0, px); }`,
    relief: 'float relief(vec3 p, float px) { return 0.2 * fbm(p * 0.2, 3, px * 0.2); }', ...live(net, 0.38),
  });
  const silicon = (kind: 'n' | 'p') => matter({
    color: TINT[kind], roughness: 0.34, metalness: 0.25, wet: 0.35, head: PATTERN,
    relief: 'float relief(vec3 p, float px) { return 0.35 * fbm(p * 0.3, 2, px * 0.3); }',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.9 + 0.22 * fbm(p * vec3(0.05, 0.12, 0.12), 3, px * 0.12)) * smoothstep(-20.0, 45.0, p.y); }',
  });
  const spacer = () => matter({ color: TINT.spacer, roughness: 0.4, wet: 0.3, relief: 'float relief(vec3 p, float px) { return 0.4 * fbm(p * 0.2, 3, px * 0.2); }' });
  const oxide = () => matter({
    color: TINT.oxide, roughness: 0.3, wet: 0.6, head: PATTERN,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.35 * fbm(p * 0.03, 2, px * 0.03)); }',
    relief: 'float relief(vec3 p, float px) { return 0.8 * fbm(p * 0.08, 2, px * 0.08); }',
  });

  /** Prostsze wersje dla tysięcy sąsiednich komórek: bez ziaren i z jedną warstwą faktury. */
  const plain = (color: string, metalness: number, core = false) => matter({
    color, metalness, roughness: 0.42, head: PATTERN,
    tint: `vec3 tint(vec3 p, vec3 c, float px) { ${core ? 'float x = abs(fract(p.x / 57.0 + 0.5) - 0.5) * 57.0; c = mix(vec3(0.75, 0.77, 0.85) * c.r, c, smoothstep(5.2, 6.2, x));' : ''} return px > 9.0 ? c : c * (1.0 + 0.16 * noise3(p * 0.09)); }`,
    relief: 'float relief(vec3 p, float px) { return px > 3.0 ? 0.0 : 0.14 * noise3(p * 0.16); }',
  });

  // --- podłoga: izolacja między żeberkami ---
  const lay = (q: Rect) => block(q.x0, q.x1, -500, 0, q.z0, q.z1);
  stay.add(new THREE.Mesh(weld([lay({ x0: FLOOR.x0 - 200, x1: FLOOR.x1 + 200, z0: FLOOR.z0 - 200, z1: -60 })]), dim(oxide(), 1)));
  beside.add(new THREE.Mesh(lay({ x0: FLOOR.x0 - 200, x1: -70, z0: -60, z1: 20 }), oxide()));
  front.add(new THREE.Mesh(weld([lay({ x0: -70, x1: FLOOR.x1 + 200, z0: -60, z1: 20 }), lay({ x0: FLOOR.x0 - 200, x1: FLOOR.x1 + 200, z0: 20, z1: FLOOR.z1 + 200 })]), oxide()));

  // --- zwykłe komórki dookoła ---
  const S = { gates: [] as Copy[], spacers: [] as Copy[], n: [] as Copy[], p: [] as Copy[], finN: [] as Copy[], finP: [] as Copy[], md: [] as Copy[], wire: [] as Copy[], pin: [] as Copy[] };
  const F: typeof S = { gates: [], spacers: [], n: [], p: [], finN: [], finP: [], md: [], wire: [], pin: [] };
  /** To, co w naszym rzędzie stoi po bokach komórki i zasłaniałoby scenę pokazu; razem z nim znika miedź w tle. */
  const H: typeof S = { gates: [], spacers: [], n: [], p: [], finN: [], finP: [], md: [], wire: [], pin: [] };
  const to = (x: number, z: number, near = Math.abs(x) < 900) => (dropped(x, z) ? F : near && z > -190 && z < 20 ? H : S);
  const inOpen = (x: number, z: number) => x > -640 && x < 740 && z > -640 && z < 570;
  for (let k = Math.ceil((FLOOR.z0 - VSS) / ROW); VSS + (k + 1) * ROW < FLOOR.z1; k++) {
    // Rząd między szynami z0 i z0 + 240; co drugi jest odbity, więc szyny są wspólne.
    const z0 = VSS + k * ROW, even = ((k % 2) + 2) % 2 === 0, mid = z0 + ROW / 2, hero = k === -1;
    const n = even ? [z0 + 45, z0 + 75] : [z0 + 195, z0 + 165], p = even ? [z0 + 195, z0 + 165] : [z0 + 45, z0 + 75];
    for (const z of n) for (const [a, b] of hero ? [[FLOOR.x0, -70], [114, FLOOR.x1]] : [[FLOOR.x0, FLOOR.x1]]) to((a + b) / 2, z, hero).finN.push(rod('x', a, b, z, 0, FIN.w, FIN.h));
    for (const z of p) for (const [a, b] of hero ? [[FLOOR.x0, -60], [114, FLOOR.x1]] : [[FLOOR.x0, FLOOR.x1]]) to((a + b) / 2, z, hero).finP.push(rod('x', a, b, z, 0, FIN.w, FIN.h));
    const nz = (n[0] + n[1]) / 2, pz = (p[0] + p[1]) / 2;
    let left = 0;
    for (let i = Math.ceil(FLOOR.x0 / CPP); i * CPP < FLOOR.x1; i++) {
      const x = i * CPP, own = hero && (i === 0 || i === 1);
      if (!own) {
        const list = to(x, z0 + 12);
        list.gates.push(rod('z', z0 + 7, z0 + ROW - 7, x, 0, GATE.l, GATE.top));
        list.spacers.push(rod('z', z0 + 8, z0 + ROW - 8, x, 0, GATE.l + 2 * SPACER, GATE.top - 3));
      }
      const dx = x + CPP / 2;
      if (hero && i >= -1 && i <= 1) continue;
      const e = V(CPP - GATE.l - 2 * SPACER, 1, 1);
      to(dx, nz).n.push({ at: V(dx, 0, nz), size: e });
      to(dx, pz).p.push({ at: V(dx, 0, pz), size: e });
      if (r() < 0.85) to(dx, nz).md.push(rod('z', nz - 34 - (r() < 0.4 ? 12 : 0), nz + 34, dx, 48, 17, 40));
      if (r() < 0.85) to(dx, pz).md.push(rod('z', pz - 34, pz + 34 + (r() < 0.4 ? 12 : 0), dx, 48, 17, 40));
      if (--left <= 0) left = 2 + Math.floor(r() * 4);
      if (r() < 0.6 && !inOpen(x, mid)) to(x, mid).pin.push({ at: V(x, GATE.top - 2, mid), size: V(15, 36, 15) });
    }
    // Pierwsza warstwa miedzi nad tymi komórkami; nad naszą bramką jest zdjęta.
    for (let t = 0; t < 6; t++) {
      const z = z0 + t * 40, wide = t === 0 ? 34 : 20;
      let x = FLOOR.x0;
      while (x < FLOOR.x1) {
        const e = t === 0 ? FLOOR.x1 : Math.min(FLOOR.x1, x + 45 + r() ** 2 * 420);
        if (t === 0 || r() < 0.78) {
          const cut = z > -640 && z < 570 ? [[x, Math.min(e, -640)], [Math.max(x, 740), e]] : [[x, e]];
          for (const [a, b] of cut) if (b - a > 20) S.wire.push(rod('x', a, b, z, M0.y, wide, M0.h));
        }
        x = e + 18;
      }
    }
  }
  const shape = bar(0.1, 0.02), gem = gems(), finShape = bar(0.05, -0.16), post = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const all: THREE.Object3D[] = [];
  for (const [list, home] of [[S, stay], [F, front], [H, beside]] as const) {
    const add = (g: THREE.BufferGeometry, m: THREE.Material, l: Copy[]) => { if (l.length) { const o = copies(g, m, l); (l === S.wire ? beside : home).add(o); all.push(o); } };
    add(shape, dim(plain(TINT.gate, 0.85, true)), list.gates); add(shape, dim(plain(TINT.spacer, 0)), list.spacers); add(gem, dim(silicon('n')), list.n); add(gem, dim(silicon('p')), list.p);
    add(finShape, dim(silicon('n')), list.finN); add(finShape, dim(silicon('p')), list.finP); add(shape, dim(plain(TINT.cobalt, 0.9)), list.md); add(shape, dim(plain(COPPER, 1), 0.62), list.wire); add(post, dim(plain(TINT.cobalt, 0.9)), list.pin);
  }

  // --- nasza komórka NAND ---
  const cellBack = shed(2, 3.4), cellFront = shed(2, 3.4);
  /** Tylna część bramek i żeberek zostaje w tle poziomu 4; przewody i styki znikają. */
  const cellWall = shed(2, 4);
  group.add(cellBack, cellFront, cellWall);
  const piece = (home: THREE.Group, m: THREE.Material, ...g: THREE.BufferGeometry[]) => { const o = new THREE.Mesh(weld(g), m); home.add(o); all.push(o); return o; };
  const long = (axis: 'x' | 'z', a: number, b: number, across: number, y: number, w: number, h: number, s = shape) => {
    const c = rod(axis, a, b, across, y, w, h);
    return s.clone().applyMatrix4(new THREE.Matrix4().compose(c.at, c.turn ?? new THREE.Quaternion(), c.size as THREE.Vector3));
  };
  const stub = (x: number, z: number, y0: number, y1: number, w = 15) => new THREE.CylinderGeometry(w * 0.56, w * 0.48, y1 - y0, 18).translate(x, (y0 + y1) / 2, z);
  /** Bramka z okienkami nad żeberkami: metal sięga tam tylko 40 nm, więc grzbiety z kanałem wystają. */
  const window_ = (x: number, z0: number, z1: number, lo: [number, number]) => [
    long('z', z0, lo[0], x, 0, GATE.l, GATE.top), long('z', lo[1], z1, x, 0, GATE.l, GATE.top), long('z', lo[0], lo[1], x, 0, GATE.l, 40),
  ];
  const cheeks = (x: number, z0: number, z1: number) => [-1, 1].map((s) => long('z', z0, z1, x + s * (GATE.l / 2 + SPACER / 2), 0, SPACER, 44));
  for (const [x, net] of [[0, 'A'], [CPP, 'B']] as const) {
    piece(cellFront, gateMetal(net), ...window_(x, -60, 38, [-45, 15]));
    piece(cellWall, gateMetal(net), ...window_(x, -188, -60, [-165, -105]));
    piece(cellFront, spacer(), ...cheeks(x, -60, 37)); piece(cellWall, spacer(), ...cheeks(x, -187, -60));
  }
  const gemAt = (x: number, z: number) => gem.clone().scale(CPP - GATE.l - 2 * SPACER, 1, 1).translate(x, 0, z);
  piece(cellFront, silicon('n'), ...N.map((z) => long('x', -70, 114, z, 0, FIN.w, FIN.h, finShape)), ...D.map((x) => gemAt(x, -15)));
  piece(cellWall, silicon('p'), ...P.map((z) => long('x', -60, 114, z, 0, FIN.w, FIN.h, finShape)), ...D.map((x) => gemAt(x, -135)));
  // Styki do źródeł i drenów.
  piece(cellFront, cobalt('lo'), long('z', -46, 52, D[0], 50, 17, 38), stub(D[0], VSS, 86, 110));
  piece(cellBack, cobalt('hi'), long('z', -202, -104, D[0], 50, 17, 38), stub(D[0], VDD, 86, 110), long('z', -202, -104, D[2], 50, 17, 38), stub(D[2], VDD, 86, 110));
  piece(cellBack, cobalt('Y'), long('z', -166, -104, D[1], 50, 17, 38), stub(D[1], -115, 86, 110));
  piece(cellFront, cobalt('Y'), long('z', -46, 16, D[2], 50, 17, 38), stub(D[2], -35, 86, 110));
  piece(cellBack, cobalt('A'), stub(0, -75, GATE.top - 2, 110)); piece(cellBack, cobalt('B'), stub(CPP, -75, GATE.top - 2, 110));
  // Miedź: szyny (szyna masy ucięta, bo zasłoniłaby tranzystory), wejścia i wyjście.
  piece(cellFront, copper('lo'), long('x', -57, -8, VSS, M0.y, 34, M0.h));
  piece(cellBack, copper('hi'), long('x', -57, 114, VDD, M0.y, 34, M0.h));
  piece(cellBack, copper('A'), long('x', -10, 10, -75, M0.y, M0.w, M0.h)); piece(cellBack, copper('B'), long('x', 47, 67, -75, M0.y, M0.w, M0.h));
  piece(cellBack, copper('Y'), long('x', 17, 98, -115, M0.y, M0.w, M0.h), stub(D[2], -115, 141, 167, 17), long('z', -128, -22, D[2], M1.y, M1.w, M1.h));
  piece(cellFront, copper('Y'), long('x', 72, 100, -35, M0.y, M0.w, M0.h), stub(D[2], -35, 141, 167, 17));

  for (const o of all) { o.receiveShadow = true; o.castShadow = true; }

  // --- izolacja: szkliwo, w którym to wszystko jest zatopione ---
  const pane = veil(block(-57, 114, 1, 212, -212, 62), {
    side: THREE.DoubleSide,
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform float uFade;
      void main() {
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 3.0);
        vec3 a = abs(vAt - vec3(28.5, 106.5, -75.0)) / vec3(85.5, 105.5, 137.0);
        // Same krawędzie bryły: tam, gdzie dwie współrzędne naraz dochodzą do brzegu.
        float hi = max(a.x, max(a.y, a.z)), lo = min(a.x, min(a.y, a.z)), mid = a.x + a.y + a.z - hi - lo;
        float edge = smoothstep(0.985, 1.0, mid);
        gl_FragColor = vec4(vec3(0.55, 0.78, 1.0) * (0.5 + edge), (0.025 + 0.1 * rim + 0.16 * edge) * uFade);
      }`,
  });
  const glazing = shed(2.7, 3.3);
  glazing.add(pane);
  group.add(glazing);

  // --- kanały: świecące grzbiety żeberek pod włączoną bramką ---
  const glow = (kind: 'n' | 'p', net: 'A' | 'B', x: number) => {
    const on = { value: 0 };
    const m = matter({
      color: kind === 'n' ? '#4f7fb8' : '#b06a82', roughness: 0.3, wet: 0.5, uniforms: { uOn: on },
      shine: `vec3 shine(vec3 p, vec3 c) { return vec3(0.0, 0.36, 1.0) * uOn * 1.1; }`,
    });
    const mesh = new THREE.Mesh(weld((kind === 'n' ? N : P).map((z) => long('x', x - 9.4, x + 9.4, z, 38, 8.6, 15.4, bar(0.2, -0.02)))), m);
    (kind === 'n' ? cellFront : cellBack).add(mesh);
    return { on, open: (v: number) => (kind === 'n' ? v : 1 - v), net };
  };
  const channels = [glow('n', 'A', 0), glow('n', 'B', CPP), glow('p', 'A', 0), glow('p', 'B', CPP)];

  // --- elektrony: ruszają tylko wtedy, gdy wyjście się przeładowuje ---
  const COUNT = 44;
  const electrons = new THREE.InstancedMesh(new THREE.SphereGeometry(2, 12, 9), matter({ color: '#ffffff', roughness: 0.4, shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(0.6, 0.9, 1.0) * 1.6; }' }), COUNT);
  electrons.frustumCulled = false;
  electrons.userData.untouchable = true;
  glazing.add(electrons);

  // --- tablica prawdy w czasie ---
  const STATE: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]], HOLD = 3.4;
  const says = { a: '', b: '', y: '', n: '', p: '' };
  const m4 = new THREE.Matrix4(), pt = V(0, 0, 0), size = V(1, 1, 1), none = new THREE.Quaternion();
  let last = STATE[0], fixed: { was: [number, number]; now: [number, number]; at: number } | null = null;
  let hushed = 0;
  const tick = (t: number, level: number) => {
    if (fixed && Number.isNaN(fixed.at)) fixed.at = t;
    if (hushed !== mood.hush) {
      hushed = mood.hush;
      for (const { m, c, wet } of quiet) {
        m.color.copy(c).multiplyScalar(1 - 0.8 * hushed);
        // Połysk też gaśnie, ale nie do zera, bo wtedy karta układałaby materiał od nowa.
        if (m instanceof THREE.MeshPhysicalMaterial) { m.clearcoat = wet * (1 - 0.96 * hushed); m.specularIntensity = 1 - 0.9 * hushed; }
      }
    }
    if (level < 2.2) return;
    const k = Math.floor(t / HOLD);
    let f = t - k * HOLD, now = STATE[((k % 4) + 4) % 4], was = STATE[(((k - 1) % 4) + 4) % 4];
    if (fixed) { f = Math.max(0, t - fixed.at); now = fixed.now; was = fixed.was; }
    last = now;
    const ease = slow(Math.min(1, f / 0.35)), a = was[0] + (now[0] - was[0]) * ease, b = was[1] + (now[1] - was[1]) * ease;
    const out = (s: [number, number]) => (s[0] && s[1] ? 0 : 1), y0 = out(was), y1 = out(now), late = slow(Math.max(0, Math.min(1, (f - 0.4) / 1.1)));
    volt.A.value = level > 3.5 ? 0 : a; volt.B.value = level > 3.5 ? 0 : b; volt.Y.value = y0 + (y1 - y0) * late;
    for (const c of channels) c.on.value = c.open(volt[c.net].value);
    says.a = `kabelek A w procesorze: ${now[0] ? 'jest sygnał' : 'nie ma sygnału'}`; says.b = `kabelek B w procesorze: ${now[1] ? 'jest sygnał' : 'nie ma sygnału'}`; says.y = `odpowiedź kranów: kabelek ${(late > 0.5 ? y1 : y0) ? 'świeci' : 'nie świeci'}`;
    says.n = now[0] ? 'kran dla prądu w procesorze: otwarty' : 'kran dla prądu w procesorze: zamknięty';
    says.p = `dwa górne krany dla prądu: ${2 - now[0] - now[1] === 2 ? 'oba otwarte' : now[0] + now[1] === 1 ? 'jeden otwarty' : 'oba zamknięte'}`;
    if (level < 2.6) return;
    const moving = y0 !== y1 && f > 0.3 && f < 1.9;
    for (let i = 0; i < COUNT; i++) {
      const u = (f - 0.3) / 1.1 - (i / COUNT) * 0.45, z = i % 2 ? 0 : -30;
      let s = 0;
      if (moving && u > 0 && u < 1) {
        s = Math.min(1, u / 0.06, (1 - u) / 0.06);
        const j = 3 * Math.sin(i * 2.4 + u * 20);
        if (y1 === 0) pt.set(D[0] + (D[2] - D[0]) * u, 60 + j * 0.6, z + j);
        else {
          // Wyjście wraca do 1: elektrony odpływają z niego przez otwarty tranzystor p do zasilania.
          const way = !now[0] && (now[1] || i % 4 < 2) ? D[0] : D[2];
          pt.set(D[1] + (way - D[1]) * u, 60 + j * 0.6, z - 120 + j);
        }
      }
      electrons.setMatrixAt(i, m4.compose(pt, none, size.setScalar(Math.max(0.0001, s))));
    }
    electrons.instanceMatrix.needsUpdate = true;
  };
  tick(1, 3);

  return {
    group, tick, says, mood,
    put: (inputs) => { fixed = inputs && { was: last, now: inputs, at: NaN }; },
    marks: {
      center: mark(group, V(28, 70, -78)), a: mark(group, V(-4, 143, -75)), b: mark(group, V(52, 143, -67)), y: mark(group, V(D[2], 205, -60)),
      n: mark(group, V(0, 50, 0)), p: mark(group, V(3, 54, -120)), hi: mark(group, V(-50, 143, VDD)), lo: mark(group, V(-40, 143, VSS)),
    },
  };
}
