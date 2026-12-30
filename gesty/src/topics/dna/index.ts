import * as THREE from 'three';
import backbone from '../../playground/objects/backbone.json' with { type: 'json' };
import { BASES, HYDROGEN, SUGAR } from '../../playground/objects/dna';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { lesson } from './pokaz';

/**
 * DNA w formie B, atom po atomie: zasady z układu odniesienia Olsona i in. (2001), szkielet policzony z długości
 * wiązań i kątów. 1 jednostka = 46 Å. Poziomy: helisa z atomów pełnej wielkości, siedem par z widocznymi
 * wiązaniami, jedna para G–C, która co jakiś czas się rozchyla.
 */
const ORDER = 'CTAGGATGCATTCGCGAATGCAGTACCGATTGCTTAGCA';
const MATE: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const PAIR = 15, NEAR = 3;
const TWIST = (34.5 * Math.PI) / 180, RISE = 3.38, MIDDLE = 19;
const A = 1 / 46;

const ELEMENT: Record<string, string> = { C: '#5f6b78', N: '#3f74ff', O: '#f2402f', P: '#ff9420', H: '#c4ccd6' };
const FULL: Record<string, number> = { C: 1.7, N: 1.55, O: 1.5, P: 1.85, H: 1.1 };
const BALL: Record<string, number> = { C: 0.36, N: 0.36, O: 0.36, P: 0.48, H: 0.22 };
const STRAND = ['#4aa8ff', '#ffa63d'];
export const LETTER: Record<string, string> = { A: '#e2574c', T: '#e8b53c', G: '#3fa0e8', C: '#3fcf95' };

interface Atom { el: string; name: string; p: THREE.Vector3; pair: number; strand: number }

/** Z układu pary zasad do obiektu. Druga nić to obrót o 180° wokół osi x, więc biegnie w przeciwną stronę. */
function put(x: number, y: number, z: number, pair: number, strand: number): THREE.Vector3 {
  if (strand) { y = -y; z = -z; }
  const a = (pair - PAIR) * TWIST, u = x * Math.cos(a) - y * Math.sin(a), v = x * Math.sin(a) + y * Math.cos(a);
  return V(u * A, (z + (pair - MIDDLE) * RISE) * A, -v * A);
}

const LOOK: Look = { top: '#17222e', bottom: '#05070b', power: 3, ambient: 0.7, env: 0.55, blur: 0.8, glow: 0.18 };

export function dna(): Body {
  const root = new THREE.Group();
  const letter = (s: number, i: number) => (s ? MATE[ORDER[i]] : ORDER[i]);
  const units = [0, 1].map((s) => [...ORDER].map((_, i) => {
    const m = new Map<string, Atom>();
    const add = (name: string, x: number, y: number, z: number) => m.set(name, { el: name[0], name, p: put(x, y, z, i, s), pair: i, strand: s });
    for (const [n, x, y] of BASES[letter(s, i)].atoms) add(n, x, y, 0);
    for (const [n, [x, y, z]] of Object.entries(backbone) as [string, number[]][]) add(n, x, y, z);
    return m;
  }));
  const at = (s: number, i: number, n: string) => units[s][i].get(n)!;
  const bondsOf = (from: number, to: number): [Atom, Atom][] => {
    const out: [Atom, Atom][] = [];
    for (const s of [0, 1]) for (let i = from; i <= to; i++) {
      const base = BASES[letter(s, i)];
      for (const ring of base.rings) ring.forEach((x, k) => out.push([at(s, i, x), at(s, i, ring[(k + 1) % ring.length])]));
      for (const [x, y] of [...base.bonds, ...SUGAR]) out.push([at(s, i, x), at(s, i, y)]);
      const next = s ? i - 1 : i + 1;
      if (next >= from && next <= to) out.push([at(s, i, "O3'"), at(s, next, 'P')]);
    }
    return out;
  };
  const hydrogenBonds = (i: number): [Atom, Atom][] => {
    const first = 'AG'.includes(ORDER[i]) ? 0 : 1;
    return HYDROGEN[letter(first, i)].map(([a, b]) => [at(first, i, a), at(1 - first, i, b)]);
  };

  /** Łagodne wyginanie i skręcanie całej cząsteczki, jak od uderzeń cząsteczek wody. */
  let time = 0, calm = 1;
  const flex = (p: THREE.Vector3, o: THREE.Vector3) => {
    const y = p.y - (PAIR - MIDDLE) * RISE * A, k = calm;
    const twist = 0.1 * k * Math.sin(time * 0.7 + y * 2.2) * y;
    const c = Math.cos(twist), s = Math.sin(twist);
    return o.set(
      p.x * c + p.z * s + 0.05 * k * y * y * Math.sin(time * 0.53) + 0.02 * k * Math.sin(time * 1.1 + y * 4) * y, p.y,
      -p.x * s + p.z * c + 0.045 * k * y * y * Math.cos(time * 0.41 + 1) + 0.02 * k * Math.cos(time * 0.9 + y * 4) * y);
  };

  const updates: (() => void)[] = [];
  const m4 = new THREE.Matrix4(), none = new THREE.Quaternion(), p = V(0, 0, 0), q = V(0, 0, 0), size = V(1, 1, 1), turn = new THREE.Quaternion(), UP = V(0, 1, 0), d = V(0, 0, 0);
  const paint = (o: { rough?: number; rim?: string } = {}) => matter({ roughness: o.rough ?? 0.42, wet: 0.35, rim: o.rim ?? '#141a22' });
  const color = new THREE.Color();

  /** Gromada atomów; `where` podaje bieżące położenie. */
  const balls = (list: Atom[], radius: (a: Atom) => number, tint: (a: Atom) => string, where: (a: Atom, o: THREE.Vector3) => THREE.Vector3, detail = 3) => {
    const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, detail), paint(), list.length);
    list.forEach((a, i) => mesh.setColorAt(i, color.set(tint(a))));
    const update = () => {
      list.forEach((a, i) => mesh.setMatrixAt(i, m4.compose(where(a, p), none, size.setScalar(radius(a) * A))));
      mesh.instanceMatrix.needsUpdate = true;
    };
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    updates.push(() => { if (mesh.visible) update(); });
    update();
    return mesh;
  };
  /** Wiązania: każda połówka pręta ma barwę swojego atomu. */
  const rods = (list: [Atom, Atom][], radius: number, where: (a: Atom, o: THREE.Vector3) => THREE.Vector3, tint = (a: Atom) => ELEMENT[a.el]) => {
    const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 14, 1, true), paint(), list.length * 2);
    list.forEach(([a, b], i) => { mesh.setColorAt(i * 2, color.set(tint(a))); mesh.setColorAt(i * 2 + 1, color.set(tint(b))); });
    const update = () => {
      list.forEach(([a, b], i) => {
        where(a, p);
        where(b, q);
        d.copy(q).sub(p);
        const l = d.length();
        turn.setFromUnitVectors(UP, d.divideScalar(l || 1));
        size.set(radius * A, l / 2, radius * A);
        mesh.setMatrixAt(i * 2, m4.compose(p.addScaledVector(d, l * 0.25), turn, size));
        mesh.setMatrixAt(i * 2 + 1, m4.compose(p.addScaledVector(d, l * 0.5), turn, size));
      });
      mesh.instanceMatrix.needsUpdate = true;
    };
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    updates.push(() => { if (mesh.visible) update(); });
    update();
    return mesh;
  };

  // --- poziom 1: atomy pełnej wielkości ---
  const every = units.flatMap((s) => s.flatMap((n) => [...n.values()]));
  const isBase = (a: Atom) => !(a.name in backbone);
  const skin = (a: Atom) => {
    if (isBase(a) && a.name !== "C1'") return LETTER[letter(a.strand, a.pair)];
    // Szkielet w barwie swojej nici, a tlen i fosfor odrobinę inne: widać, że to osobne atomy.
    const c = new THREE.Color(STRAND[a.strand]);
    return `#${(a.el === 'P' ? c.lerp(new THREE.Color('#ffffff'), 0.35) : a.el === 'O' ? c.multiplyScalar(0.8) : c).getHexString()}`;
  };
  const inner = (a: Atom) => Math.abs(a.pair - PAIR) <= NEAR;
  const surface = [
    fading(balls(every.filter((a) => !inner(a)), (a) => FULL[a.el], skin, (a, o) => flex(a.p, o)), between(0, 2.35)),
    fading(balls(every.filter(inner), (a) => FULL[a.el], skin, (a, o) => flex(a.p, o)), between(0, 1.4)),
  ];
  // Pokaz kopiowania: druga nitka rysuje te same atomy, więc nic nie kosztuje w liczeniu, i odsuwa się od pierwszej.
  const single = new THREE.Group(), twin = new THREE.Group();
  let double = false, apart = 0;
  single.add(...surface);
  for (const o of surface) {
    const c = new THREE.InstancedMesh(o.geometry, o.material, o.count);
    c.instanceMatrix = o.instanceMatrix;
    c.instanceColor = o.instanceColor;
    c.frustumCulled = false;
    c.castShadow = c.receiveShadow = true;
    twin.add(fading(c, o.userData.fade));
  }
  twin.userData.untouchable = true;
  fading(twin, () => (apart > 0 ? 1 : 0));
  root.add(single, twin);

  // --- poziom 2: siedem par z wiązaniami ---
  const seven = every.filter((a) => inner(a) && a.pair !== PAIR);
  const chain = (a: Atom, o: THREE.Vector3) => flex(a.p, o);
  const links = bondsOf(PAIR - NEAR, PAIR + NEAR);
  const others = links.filter(([a, b]) => a.pair !== PAIR || b.pair !== PAIR);
  const show2 = between(1.65, 2.4);
  // Zasady trochę w barwie swojej litery, szkielet w barwach pierwiastków.
  const mixed = (a: Atom) => (isBase(a) && a.name !== "C1'" && a.el === 'C' ? `#${new THREE.Color(ELEMENT.C).lerp(new THREE.Color(LETTER[letter(a.strand, a.pair)]), 0.62).getHexString()}` : ELEMENT[a.el]);
  root.add(fading(balls(seven, (a) => BALL[a.el], mixed, chain), show2), fading(rods(others, 0.14, chain, mixed), show2));
  // Płytki pierścieni: po nich poznaje się zasady z daleka.
  const plates: number[] = [], plateColor: number[] = [];
  for (const s of [0, 1]) for (let i = PAIR - NEAR; i <= PAIR + NEAR; i++) {
    color.set(LETTER[letter(s, i)]);
    for (const ring of BASES[letter(s, i)].rings) for (let k = 1; k < ring.length - 1; k++) for (const n of [ring[0], ring[k], ring[k + 1]]) {
      plates.push(...at(s, i, n).p.toArray());
      plateColor.push(color.r, color.g, color.b);
    }
  }
  const plate = new THREE.BufferGeometry();
  plate.setAttribute('position', new THREE.Float32BufferAttribute(plates, 3));
  plate.setAttribute('color', new THREE.Float32BufferAttribute(plateColor, 3));
  plate.computeVertexNormals();
  const plateBase = plate.attributes.position.array.slice();
  const rings = fading(new THREE.Mesh(plate, matter({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5 })), between(1.65, 2.35));
  rings.castShadow = rings.receiveShadow = true;
  rings.frustumCulled = false;
  root.add(rings);
  updates.push(() => {
    if (!rings.visible) return;
    const a = plate.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < a.count; i++) { flex(p.fromArray(plateBase, i * 3), q); a.setXYZ(i, q.x, q.y, q.z); }
    a.needsUpdate = true;
  });

  // --- poziom 3: jedna para, która się rozchyla ---
  /** Rozchylenie połówek pary w ångströmach i lekkie drgania. */
  let gap = 0, forced: number | null = null, wide = 0;
  const open = (a: Atom, o: THREE.Vector3) => {
    flex(a.p, o);
    const sign = a.strand ? 1 : -1, wag = 0.035 * Math.sin(time * 5.1 + a.strand * 2) + 0.02 * Math.sin(time * 8.3 + a.strand);
    o.z += sign * (gap * 0.5 + wag) * A;
    o.x += sign * gap * 0.12 * A;
    o.y += sign * gap * 0.07 * A;
    return o;
  };
  const pair = [0, 1].flatMap((s) => [...units[s][PAIR].values()]);
  const hydrogens: Atom[] = [], hBonds: [Atom, Atom][] = [];
  for (const s of [0, 1]) for (const [to, x, y] of BASES[letter(s, PAIR)].hydrogens) {
    const h: Atom = { el: 'H', name: 'H', p: put(x, y, 0, PAIR, s), pair: PAIR, strand: s };
    hydrogens.push(h);
    hBonds.push([at(s, PAIR, to), h]);
  }
  const own = links.filter(([a, b]) => a.pair === PAIR && b.pair === PAIR);
  root.add(fading(balls(pair, (a) => BALL[a.el], mixed, open, 4), between(1.65, 3)), fading(rods(own, 0.14, open, mixed), between(1.65, 3)));
  root.add(fading(balls(hydrogens, (a) => BALL[a.el], (a) => ELEMENT[a.el], open, 4), between(2.6, 3)), fading(rods(hBonds, 0.11, open), between(2.6, 3)));

  // Wiązania wodorowe: pasmo przyciągania między wodorem a tlenem albo azotem drugiej zasady. Im dalej, tym słabsze.
  const many: { a: Atom; b: Atom; main: boolean }[] = [];
  for (let i = PAIR - NEAR; i <= PAIR + NEAR; i++) for (const [a, b] of hydrogenBonds(i)) many.push({ a, b, main: i === PAIR });
  const beam = (list: typeof many, fade: (l: number) => number, where: (a: Atom, o: THREE.Vector3) => THREE.Vector3, thick: number, dashed = true) => {
    const strength = { value: 1 };
    const group = new THREE.Group();
    const meshes = list.map(() => {
      const m = veil(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), {
        add: true, uniforms: { uStrength: strength }, side: THREE.DoubleSide,
        vertex: 'varying vec3 vN, vV; varying float vY; void main() { vY = position.y + 0.5; float w = 0.55 + 0.45 * cos((position.y) * 6.2831853); vec4 mv = modelViewMatrix * vec4(position * vec3(w, 1.0, w), 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
        fragment: `varying vec3 vN, vV; varying float vY; uniform float uTime, uFade, uStrength;
          void main() {
            float face = abs(dot(normalize(vN), normalize(vV)));
            float dash = ${dashed ? 'smoothstep(0.18, 0.5, abs(fract(vY * 4.0) - 0.5) * 2.0)' : '0.8'};
            float ends = smoothstep(0.0, 0.12, vY) * smoothstep(1.0, 0.88, vY);
            gl_FragColor = vec4(vec3(0.45, 0.85, 1.0) * 1.5, face * face * dash * ends * uStrength * uFade);
          }`,
      });
      group.add(m);
      return m;
    });
    const update = () => list.forEach(({ a, b }, i) => {
      where(a, p);
      where(b, q);
      d.copy(q).sub(p);
      const l = d.length(), mid = p.add(q).multiplyScalar(0.5);
      meshes[i].position.copy(mid);
      meshes[i].quaternion.setFromUnitVectors(UP, d.divideScalar(l || 1));
      meshes[i].scale.set(thick * A, l * (dashed ? 0.86 : 0.6), thick * A);
    });
    update();
    updates.push(() => { if (group.visible) update(); });
    root.add(fading(group, fade));
    return strength;
  };
  beam(many.filter((x) => !x.main), show2, chain, 0.2, false);

  // Ładunki, które się przyciągają: wodór trochę dodatni, tlen i azot trochę ujemne.
  const halos: { a: Atom; m: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> }[] = [];
  const charge = (a: Atom, tint: string) => {
    const m = veil(new THREE.SphereGeometry(1, 40, 28), {
      add: true, uniforms: { uColor: { value: new THREE.Color(tint) } },
      fragment: `varying vec3 vN, vV; uniform vec3 uColor; uniform float uFade;
        void main() { float e = max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))); gl_FragColor = vec4(uColor, (0.05 + 0.5 * pow(e, 2.6)) * uFade); }`,
    });
    m.scale.setScalar(FULL[a.el] * 0.78 * A);
    halos.push({ a, m });
    root.add(fading(m, between(2.7, 3)));
  };
  const first = 'AG'.includes(ORDER[PAIR]) ? 0 : 1;
  /** Wodór leżący na danym wiązaniu wodorowym: najbliższy linii między atomami. */
  const bridge = hydrogenBonds(PAIR).map(([a, b]) => ({ a, b, h: hydrogens.reduce((x, h) => (h.p.distanceTo(a.p) + h.p.distanceTo(b.p) < x.p.distanceTo(a.p) + x.p.distanceTo(b.p) ? h : x)) }));
  beam(many.filter((x) => x.main), between(1.65, 2.35), chain, 0.2, false);
  // Z bliska: od wodoru do tlenu albo azotu drugiej zasady.
  const force = beam(bridge.map(({ a, b, h }) => ({ a: h, b: h.strand === a.strand ? b : a, main: true })), between(2.6, 3), open, 0.42);
  for (const { a, b, h } of bridge) {
    charge(h, '#ff8a6a');
    charge(h.strand === a.strand ? b : a, '#6a9cff');
  }
  updates.push(() => { for (const { a, m } of halos) if (m.visible) open(a, m.position); });

  // --- miejsca podpisów wędrują razem z atomami ---
  const spots: { o: THREE.Object3D; p: () => THREE.Vector3 }[] = [];
  const spot = (f: () => THREE.Vector3) => { const o = mark(root, f()); spots.push({ o, p: f }); return o; };
  const s1 = V(0, 0, 0), s2 = V(0, 0, 0);
  const near = (a: Atom) => spot(() => flex(a.p, s1));
  const nearPair = (a: Atom) => spot(() => open(a, s1));
  const ringOf = (s: number) => {
    const ring = BASES[letter(s, PAIR)].rings.at(-1)!.map((n) => at(s, PAIR, n));
    return spot(() => { s2.set(0, 0, 0); for (const a of ring) s2.add(open(a, s1)); return s2.divideScalar(ring.length); });
  };
  const middle = (i: number, k = 0) => { const [a, b] = hydrogenBonds(i)[k]; const o = V(0, 0, 0); return spot(() => flex(a.p, o).add(flex(b.p, s2)).multiplyScalar(0.5)); };
  const groove = (x: number, i: number) => { const g = put(x, 0, 0, i, 0); return spot(() => flex(g, s1)); };
  const center = mark(root, put(0, 0, 0, PAIR, 0));
  const step = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };

  root.userData.tick = (t: number, level: number, dt = 0) => {
    time = t;
    apart += Math.max(-dt * 1.2, Math.min(dt * 0.22, (double ? 1 : 0) - apart));
    single.position.x = -0.4 * step(apart);
    twin.position.x = 0.4 * step(apart);
    // Im głębiej, tym spokojniej: cząsteczka nie może uciekać z kadru.
    calm = 1 - 0.75 * step(level - 1);
    const beat = t % 11;
    const usual = step((beat - 4) / 1.6) * (1 - step((beat - 7.6) / 1.6));
    wide = forced === null ? usual : wide + Math.max(-dt * 0.6, Math.min(dt * 0.6, forced - wide));
    gap = step(level - 2.3) * 2.6 * (forced === null ? usual : step(wide));
    force.value = Math.max(0, 1 - gap / 1.5);
    for (const u of updates) u();
    for (const s of spots) s.o.position.copy(s.p());
  };
  root.userData.tick(0, 1);

  const pairOf = (kind: string) => { for (let k = 1; k <= NEAR; k++) for (const i of [PAIR + k, PAIR - k]) if ('AT'.includes(ORDER[i]) === (kind === 'AT')) return i; return PAIR + 1; };
  const back = put(-1, 0, 0, PAIR, 0).sub(put(0, 0, 0, PAIR, 0)).normalize();
  const levels: Level[] = [
      {
        show: 'Skąd ciało wie, jak ma wyglądać?',
        name: 'DNA', note: 'Skręcona drabinka z instrukcją, jak zbudować ciało. Każda kulka to jeden atom.',
        model: 'Barwy nici i zasad są umowne. Atomów wodoru nie narysowano.',
        anchor: mark(root, V(0, 0, 0)), radius: 0.72, view: V(0.25, 0.1, 1), up: V(-0.42, 1, 0), look: LOOK,
        labels: [
          { text: 'jeden szczebel drabinki', at: groove(5.5, PAIR), enter: true }, { text: 'jeden bok drabinki', more: 'Litery ułożone wzdłuż tego boku to treść instrukcji. Kolejność ma znaczenie, tak jak w zdaniu.', at: near(at(0, 23, 'P')) }, { text: 'drugi bok', more: 'Pasuje do pierwszego jak zamek do klucza. Z jednego boku da się odtworzyć drugi.', at: near(at(1, 13, 'P')) },
          { text: 'szerszy rowek', more: 'Tędy białka „czytają” litery bez rozkręcania całej drabinki.', at: groove(8.5, 21) }, { text: 'węższy rowek', more: 'Druga strona tej samej drabinki. Wsuwają się tu niektóre leki.', at: groove(-8, 17) },
        ],
      },
      {
        show: 'Co tu się dzieje?',
        name: 'Szczeble drabinki', note: 'Każdy szczebel to para liter. A zawsze łączy się z T, a G z C.',
        model: 'Pokazano środki atomów i wiązania między nimi. W środku drabiny nie ma pustki: atomy naprawdę się stykają.',
        anchor: center, radius: 0.32, view: V(0.75, 0.12, 0.7), up: V(-0.1, 1, 0), look: { ...LOOK, blur: 0.7 },
        labels: [
          { text: 'para G i C', at: middle(PAIR, 1), enter: true }, { text: 'łącznik (fosforan)', more: 'Spina kolejne części boku drabinki w jeden długi łańcuch.', at: near(at(0, PAIR + 1, 'P')) }, { text: 'cukier', more: 'Trzyma swoją literę. To od jego nazwy pochodzi litera D w skrócie DNA.', at: near(at(1, PAIR + 1, "C4'")) },
          { text: 'para A i T: dwa zaczepy', more: 'Trzyma słabiej, bo ma tylko dwa zaczepy. W takich miejscach drabinka rozpina się najłatwiej.', at: middle(pairOf('AT')) }, { text: 'para G i C: trzy zaczepy', more: 'Trzyma mocniej, bo ma trzy zaczepy. Tu drabinkę rozpiąć trudniej.', at: middle(pairOf('GC'), 1) },
        ],
      },
      {
        pace: 0.8, show: 'Co tu się dzieje?',
        name: 'Jedna para liter: G i C', note: 'Dwie litery trzymają się na lekkich zaczepach. Puszczają, gdy drabinka ma się rozpiąć, a potem łapią z powrotem.',
        model: 'Węgiel ma barwę zasady, azot jest niebieski, tlen czerwony, fosfor pomarańczowy, wodór biały. Tempo jest umowne.',
        anchor: center, radius: 0.168, view: back.clone().multiplyScalar(0.55).add(V(0, 1, 0)), up: back.clone().negate(), look: { ...LOOK, blur: 0.3, from: [-0.4, 0.9, 0.8] },
        labels: [
          { text: 'litera G', more: 'Większa z tych dwóch. Nazwa ze szkoły: guanina.', at: ringOf(first) }, { text: 'litera C', more: 'Mniejsza. Duża zawsze łączy się z małą, więc drabinka wszędzie jest tak samo szeroka. Nazwa ze szkoły: cytozyna.', at: ringOf(1 - first) }, { text: 'zaczep (wiązanie wodorowe)', more: 'Trzyma lekko, jak rzep. Dzięki temu drabinkę można rozpiąć i jej nie zniszczyć.', at: middle(PAIR, 0) },
          { text: 'wodór', more: 'Należy do jednej litery, ale ciągnie go też do drugiej. Dlatego obie trzymają się razem.', at: nearPair(bridge[2].h) }, { text: 'cukier', more: 'Trzyma swoją zasadę, a z sąsiednimi cukrami łączą go fosforany. Tak powstaje nić.', at: nearPair(at(first, PAIR, "C3'")) }, { text: 'fosforan', more: 'Atom fosforu otoczony czterema atomami tlenu. Spina cukry sąsiednich nukleotydów.', at: nearPair(at(1 - first, PAIR, 'P')) },
        ],
      },
    ];
  return { root, levels, show: lesson({ open: (part) => { forced = part; }, twins: (on) => { double = on; }, at: { pair: middle(pairOf('AT')), left: ringOf(first), right: ringOf(1 - first) }, tint: LETTER }) };
}

