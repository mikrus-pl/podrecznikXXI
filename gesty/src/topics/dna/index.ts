import * as THREE from 'three';
import backbone from '../../playground/objects/backbone.json' with { type: 'json' };
import { BASES, HYDROGEN, SUGAR } from '../../playground/objects/dna';
import { between, type Body, fading, type Level, type Look, mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { A, type Atom, ladder, MIDDLE, PAIR, RISE, step, TWIST } from './drabina';
import { film } from './film';
import { lesson } from './pokaz';

/**
 * DNA w formie B, atom po atomie: zasady z układu odniesienia Olsona i in. (2001), szkielet policzony z długości
 * wiązań i kątów. 1 jednostka = 46 Å. Poziomy: helisa z atomów pełnej wielkości, siedem par z widocznymi
 * wiązaniami, jedna para G–C, która co jakiś czas się rozchyla.
 */
const ORDER = 'CTAGGATGCATTCGCGAATGCAGTACCGATTGCTTAGCA';
const MATE: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const NEAR = 3;

const ELEMENT: Record<string, string> = { C: '#5f6b78', N: '#3f74ff', O: '#f2402f', P: '#ff9420', H: '#c4ccd6' };
const FULL: Record<string, number> = { C: 1.7, N: 1.55, O: 1.5, P: 1.85, H: 1.1 };
const BALL: Record<string, number> = { C: 0.36, N: 0.36, O: 0.36, P: 0.48, H: 0.22 };
const STRAND = ['#4aa8ff', '#ffa63d'];
/** Ta sama barwa rozjaśniona: połówki dorobione w pokazie kopiowania. */
const FRESH = ['#bcd6ea', '#ecd3b0'];
export const LETTER: Record<string, string> = { A: '#e2574c', T: '#e8b53c', G: '#3fa0e8', C: '#3fcf95' };

/** Punkt pary zasad w zwykłej, skręconej cząsteczce. */
function put(x: number, y: number, pair: number): THREE.Vector3 {
  const a = (pair - PAIR) * TWIST;
  return V((x * Math.cos(a) - y * Math.sin(a)) * A, (pair - MIDDLE) * RISE * A, -(x * Math.sin(a) + y * Math.cos(a)) * A);
}

const LOOK: Look = { top: '#17222e', bottom: '#05070b', power: 3, ambient: 0.7, env: 0.55, blur: 0.8, glow: 0.18 };

export function dna(): Body {
  const root = new THREE.Group();
  const letter = (s: number, i: number) => (s ? MATE[ORDER[i]] : ORDER[i]);
  const units = [0, 1].map((s) => [...ORDER].map((_, i) => {
    const m = new Map<string, Atom>();
    const add = (name: string, x: number, y: number, z: number) => m.set(name, { el: name[0], name, at: V(x, y, z), pair: i, strand: s, side: s, rail: name in backbone });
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

  const shape = ladder(), { now, where } = shape;

  const updates: (() => void)[] = [];
  const m4 = new THREE.Matrix4(), none = new THREE.Quaternion(), p = V(0, 0, 0), q = V(0, 0, 0), size = V(1, 1, 1), turn = new THREE.Quaternion(), UP = V(0, 1, 0), d = V(0, 0, 0);
  const paint = (o: { rough?: number; rim?: string } = {}) => matter({ roughness: o.rough ?? 0.42, wet: 0.35, rim: o.rim ?? '#141a22' });
  const color = new THREE.Color();

  /** Gromada atomów; `where` podaje bieżące położenie. */
  const balls = (list: Atom[], radius: (a: Atom) => number, tint: (a: Atom) => string, place = where, detail = 3) => {
    const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, detail), paint(), list.length);
    list.forEach((a, i) => mesh.setColorAt(i, color.set(tint(a))));
    const update = () => {
      list.forEach((a, i) => mesh.setMatrixAt(i, m4.compose(place(a, p), none, size.setScalar(radius(a) * A))));
      mesh.instanceMatrix.needsUpdate = true;
    };
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    updates.push(() => { if (mesh.visible) update(); });
    update();
    return mesh;
  };
  /** Wiązania: każda połówka pręta ma barwę swojego atomu. */
  const rods = (list: [Atom, Atom][], radius: number, place = where, tint = (a: Atom) => ELEMENT[a.el]) => {
    const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 14, 1, true), paint(), list.length * 2);
    list.forEach(([a, b], i) => { mesh.setColorAt(i * 2, color.set(tint(a))); mesh.setColorAt(i * 2 + 1, color.set(tint(b))); });
    const update = () => {
      list.forEach(([a, b], i) => {
        place(a, p);
        place(b, q);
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
  const isLetter = (a: Atom) => !a.rail && a.name !== "C1'";
  const skin = (a: Atom) => {
    if (isLetter(a)) return LETTER[letter(a.strand, a.pair)];
    // Szkielet w barwie swojej nici, a tlen i fosfor odrobinę inne: widać, że to osobne atomy.
    const c = new THREE.Color((a.side === a.strand ? STRAND : FRESH)[a.strand]);
    return `#${(a.el === 'P' ? c.lerp(new THREE.Color('#ffffff'), 0.35) : a.el === 'O' ? c.multiplyScalar(0.8) : c).getHexString()}`;
  };
  const inner = (a: Atom) => Math.abs(a.pair - PAIR) <= NEAR;
  /** Do którego poziomu widać atomy pełnej wielkości. W ostatnim kroku pokazu znikają i zostaje sam człowiek. */
  const until = (to: number, share = () => 1) => { const f = between(0, to); return (level: number) => f(level) * share() * (1 - show.now.gone); };
  // Nowe połówki dołączają w pokazie do rozpiętych starych.
  const fresh = fading(balls(every.map((a) => ({ ...a, side: 1 - a.strand })), (a) => FULL[a.el] * shape.grown(a), skin), until(1.4, () => show.now.copy));
  fresh.userData.untouchable = true;
  root.add(
    fading(balls(every.filter((a) => !inner(a)), (a) => FULL[a.el], skin), until(2.35)),
    fading(balls(every.filter(inner), (a) => FULL[a.el], skin), until(1.4)), fresh,
  );

  // --- poziom 2: siedem par z wiązaniami ---
  const seven = every.filter((a) => inner(a) && a.pair !== PAIR);
  const links = bondsOf(PAIR - NEAR, PAIR + NEAR);
  const others = links.filter(([a, b]) => a.pair !== PAIR || b.pair !== PAIR);
  const show2 = between(1.65, 2.4);
  // Zasady trochę w barwie swojej litery, szkielet w barwach pierwiastków.
  const mixed = (a: Atom) => (isLetter(a) && a.el === 'C' ? `#${new THREE.Color(ELEMENT.C).lerp(new THREE.Color(LETTER[letter(a.strand, a.pair)]), 0.62).getHexString()}` : ELEMENT[a.el]);
  root.add(fading(balls(seven, (a) => BALL[a.el], mixed), show2), fading(rods(others, 0.14, where, mixed), show2));
  // Płytki pierścieni: po nich poznaje się zasady z daleka.
  const plates: Atom[] = [], plateColor: number[] = [];
  for (const s of [0, 1]) for (let i = PAIR - NEAR; i <= PAIR + NEAR; i++) {
    color.set(LETTER[letter(s, i)]);
    for (const ring of BASES[letter(s, i)].rings) for (let k = 1; k < ring.length - 1; k++) for (const n of [ring[0], ring[k], ring[k + 1]]) {
      plates.push(at(s, i, n));
      plateColor.push(color.r, color.g, color.b);
    }
  }
  const plate = new THREE.BufferGeometry();
  plate.setAttribute('position', new THREE.Float32BufferAttribute(plates.flatMap((a) => where(a, p).toArray()), 3));
  plate.setAttribute('color', new THREE.Float32BufferAttribute(plateColor, 3));
  plate.computeVertexNormals();
  const rings = fading(new THREE.Mesh(plate, matter({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.5 })), between(1.65, 2.35));
  rings.castShadow = rings.receiveShadow = true;
  rings.frustumCulled = false;
  root.add(rings);
  updates.push(() => {
    if (!rings.visible) return;
    const a = plate.attributes.position as THREE.BufferAttribute;
    plates.forEach((x, i) => { where(x, q); a.setXYZ(i, q.x, q.y, q.z); });
    a.needsUpdate = true;
  });

  // --- poziom 3: jedna para, która się rozchyla ---
  /** Rozchylenie połówek pary w ångströmach i lekkie drgania. */
  let gap = 0, wide = 0;
  const open = (a: Atom, o: THREE.Vector3) => {
    where(a, o);
    const k = (a.strand ? 1 : -1) * A, wag = 0.035 * Math.sin(now.time * 5.1 + a.strand * 2) + 0.02 * Math.sin(now.time * 8.3 + a.strand);
    const [c, s] = shape.turn(PAIR), out = gap * 0.5 + wag, slip = gap * 0.12;
    o.x += k * (s * out + c * slip);
    o.y += k * gap * 0.07;
    o.z += k * (c * out - s * slip);
    return o;
  };
  const pair = [0, 1].flatMap((s) => [...units[s][PAIR].values()]);
  const hydrogens: Atom[] = [], hBonds: [Atom, Atom][] = [];
  for (const s of [0, 1]) for (const [to, x, y] of BASES[letter(s, PAIR)].hydrogens) {
    const h: Atom = { el: 'H', name: 'H', at: V(x, y, 0), pair: PAIR, strand: s, side: s, rail: false };
    hydrogens.push(h);
    hBonds.push([at(s, PAIR, to), h]);
  }
  const own = links.filter(([a, b]) => a.pair === PAIR && b.pair === PAIR);
  root.add(fading(balls(pair, (a) => BALL[a.el], mixed, open, 4), between(1.65, 3)), fading(rods(own, 0.14, open, mixed), between(1.65, 3)));
  root.add(fading(balls(hydrogens, (a) => BALL[a.el], (a) => ELEMENT[a.el], open, 4), between(2.6, 3)), fading(rods(hBonds, 0.11, open), between(2.6, 3)));

  // Wiązania wodorowe: pasmo przyciągania między wodorem a tlenem albo azotem drugiej zasady. Im dalej, tym słabsze.
  let bold = 0;
  const many: { a: Atom; b: Atom; main: boolean }[] = [];
  for (let i = PAIR - NEAR; i <= PAIR + NEAR; i++) for (const [a, b] of hydrogenBonds(i)) many.push({ a, b, main: i === PAIR });
  const beam = (list: typeof many, fade: (l: number) => number, place: typeof where, thick: number, dashed = true) => {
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
      place(a, p);
      place(b, q);
      d.copy(q).sub(p);
      const l = d.length(), mid = p.add(q).multiplyScalar(0.5);
      meshes[i].position.copy(mid);
      meshes[i].quaternion.setFromUnitVectors(UP, d.divideScalar(l || 1));
      const w = thick * (dashed ? 1 : 1 + 1.7 * bold) * A;
      meshes[i].scale.set(w, l * (dashed ? 0.86 : 0.6), w);
    });
    update();
    updates.push(() => { if (group.visible) update(); });
    root.add(fading(group, fade));
    return strength;
  };
  beam(many.filter((x) => !x.main), show2, where, 0.2, false);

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
  const rest = (a: Atom) => where(a, V(0, 0, 0)), detour = (h: Atom, a: Atom, b: Atom) => rest(h).distanceTo(rest(a)) + rest(h).distanceTo(rest(b));
  const bridge = hydrogenBonds(PAIR).map(([a, b]) => ({ a, b, h: hydrogens.reduce((x, h) => (detour(h, a, b) < detour(x, a, b) ? h : x)) }));
  beam(many.filter((x) => x.main), between(1.65, 2.35), where, 0.2, false);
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
  const near = (a: Atom) => spot(() => where(a, s1));
  const nearPair = (a: Atom) => spot(() => open(a, s1));
  const ringOf = (s: number) => {
    const ring = BASES[letter(s, PAIR)].rings.at(-1)!.map((n) => at(s, PAIR, n));
    return spot(() => { s2.set(0, 0, 0); for (const a of ring) s2.add(open(a, s1)); return s2.divideScalar(ring.length); });
  };
  const middle = (i: number, k = 0) => { const [a, b] = hydrogenBonds(i)[k]; const o = V(0, 0, 0); return spot(() => where(a, o).add(where(b, s2)).multiplyScalar(0.5)); };
  const groove = (x: number, i: number) => near({ el: '', name: '', at: V(x, 0, 0), pair: i, strand: 0, side: 0, rail: false });
  const center = mark(root, put(0, 0, PAIR));
  /** Końce szczebla z bliska: tabliczki mają stać nad nim albo pod nim, żeby było widać go całego. */
  const rung = [0, 1].flatMap((s) => ['P', "C5'", "C3'", "C1'"].map((n) => nearPair(at(s, PAIR, n))));

  const show = film({ shape, letter, tint: LETTER, strand: STRAND, follow: near, hook: middle, rings: [ringOf(0), ringOf(1)], center });
  const words = lesson(show, { hydrogen: nearPair(bridge[0].h), oxygen: nearPair(bridge[0].a) });
  root.add(show.group);

  root.userData.tick = (t: number, level: number, dt = 0) => {
    show.tick(t, dt);
    now.time = t;
    // Im głębiej, tym spokojniej: cząsteczka nie może uciekać z kadru.
    now.calm = (1 - 0.75 * step(level - 1)) * show.now.calm;
    shape.set();
    const beat = t % 11, part = show.playing ? show.now.pull : step((beat - 4) / 1.6) * (1 - step((beat - 7.6) / 1.6));
    wide += Math.max(-dt * 1.6, Math.min(dt * 1.6, part - wide));
    gap = step(level - 2.3) * 2.6 * wide;
    force.value = Math.max(0, 1 - gap / 1.5);
    bold = show.now.hooks;
    for (const u of updates) u();
    show.place();
    for (const s of spots) s.o.position.copy(s.p());
  };
  root.userData.tick(0, 1);

  const pairOf = (kind: string) => { for (let k = 1; k <= NEAR; k++) for (const i of [PAIR + k, PAIR - k]) if ('AT'.includes(ORDER[i]) === (kind === 'AT')) return i; return PAIR + 1; };
  const back = put(-1, 0, PAIR).sub(put(0, 0, PAIR)).normalize();
  const levels: Level[] = [
      {
        show: 'Skąd ciało wie, jak ma wyglądać?',
        name: 'DNA, czyli przepis na ciało', note: 'W prawie każdej komórce ciała jest taka nitka. To skręcona drabinka, na której zapisano, jak zbudować Twoje ciało. Każda kulka na modelu to jeden atom.',
        model: 'Kolory wybraliśmy sami. Najmniejszych atomów (wodoru) nie narysowaliśmy.',
        anchor: mark(root, V(0, 0, 0)), radius: 0.72, view: V(0.25, 0.1, 1), up: V(-0.42, 1, 0), look: LOOK,
        labels: [
          { text: 'szczebel drabinki DNA', at: groove(5.5, PAIR), enter: true }, { text: 'bok drabinki DNA', more: 'DNA to drabinka z przepisem na Twoje ciało. Wzdłuż boku stoją cztery rodzaje cząsteczek. Ich kolejność coś znaczy, tak jak kolejność liter w słowie.', at: near(at(0, 23, 'P')) }, { text: 'drugi bok drabinki DNA', more: 'DNA to drabinka z przepisem na Twoje ciało. Oba jej boki pasują do siebie jak klucz do zamka, więc komórka potrafi z jednego odtworzyć drugi.', at: near(at(1, 13, 'P')) },
          { text: 'szerszy rowek w skręconym DNA', more: 'DNA to skręcona drabinka z przepisem na ciało. Wzdłuż niej biegną dwa rowki. Przez ten szerszy białka, takie maszynki w komórce, czytają przepis bez rozkręcania drabinki.', at: groove(8.5, 21) }, { text: 'węższy rowek w skręconym DNA', more: 'DNA to skręcona drabinka z przepisem na ciało. Wzdłuż niej biegną dwa rowki, szeroki i wąski. W ten wąski wsuwają się niektóre leki.', at: groove(-8, 17) },
        ],
      },
      {
        show: 'Dlaczego litery DNA pasują do siebie?',
        name: 'Szczeble drabinki DNA', note: 'DNA to drabinka z przepisem na Twoje ciało. Każdy szczebel składa się z dwóch połówek, zwanych literami: A pasuje tylko do T, a G tylko do C.',
        model: 'Widać tylko środki atomów i to, co je łączy. Naprawdę atomy się stykają i nie ma między nimi pustych miejsc.',
        anchor: center, radius: 0.32, view: V(0.75, 0.12, 0.7), up: V(-0.1, 1, 0), look: { ...LOOK, blur: 0.7 },
        labels: [
          { text: 'szczebel DNA z liter G i C', at: middle(PAIR, 1), enter: true }, { text: 'łącznik w boku drabinki DNA (fosforan)', more: 'DNA to drabinka z przepisem na Twoje ciało. Jej bok to długi łańcuch, a ten kawałek łączy jego ogniwa.', at: near(at(0, PAIR + 1, 'P')) }, { text: 'cukier w boku drabinki DNA', more: 'DNA to drabinka z przepisem na Twoje ciało. W jej bokach jest cukier, deoksyryboza. To od niego pochodzi litera D w nazwie DNA.', at: near(at(1, PAIR + 1, "C4'")) },
          { text: 'słabszy szczebel DNA: litery A i T', more: 'DNA to drabinka z przepisem na ciało, a połówki jej szczebli nazywamy literami. A i T łączą tylko dwa zaczepy, a nie trzy, więc tu drabinka rozpina się najłatwiej.', at: middle(pairOf('AT')) }, { text: 'mocniejszy szczebel DNA: litery G i C', more: 'DNA to drabinka z przepisem na ciało, a połówki jej szczebli nazywamy literami. G i C łączą aż trzy zaczepy, a nie dwa, więc ten szczebel trudniej rozpiąć.', at: middle(pairOf('GC'), 1) },
        ],
      },
      {
        pace: 0.8, show: 'Co trzyma litery DNA razem?', play: words.alone,
        name: 'Jeden szczebel DNA: litery G i C', note: 'DNA to drabinka z przepisem na Twoje ciało. Ten szczebel ma dwie połówki, G i C. Trzymają się lekko, jak rzep, żeby drabinkę dało się rozpiąć i odczytać.',
        model: 'Kulki to atomy: tlen jest czerwony, azot niebieski, fosfor pomarańczowy, wodór biały, a węgiel ma kolor swojej połówki. Naprawdę ruch jest dużo szybszy.',
        anchor: center, radius: 0.168, view: back.clone().multiplyScalar(0.55).add(V(0, 1, 0)), up: back.clone().negate(), look: { ...LOOK, blur: 0.3, from: [-0.4, 0.9, 0.8] },
        labels: [
          { text: 'litera G z DNA (guanina)', more: 'DNA to drabinka z przepisem na ciało, zapisanym czterema rodzajami cząsteczek. Nazywamy je literami: A, T, G i C. To jest G, większa część szczebla.', at: ringOf(first) }, { text: 'litera C z DNA (cytozyna)', more: 'DNA to drabinka z przepisem na ciało, a części jej szczebli nazywamy literami. C to mniejsza część. Zawsze łączy się z większą, G, więc drabinka wszędzie jest tak samo szeroka.', at: ringOf(1 - first) }, { text: 'zaczep w szczeblu DNA (wiązanie wodorowe)', more: 'Trzyma razem dwie połówki szczebla, ale lekko, jak rzep. Dzięki temu komórka może rozpiąć drabinkę DNA, odczytać z niej przepis na ciało i znowu ją zapiąć.', at: middle(PAIR, 0) },
          { text: 'atom wodoru, który spina DNA', more: 'DNA to drabinka z przepisem na ciało, a każdy jej szczebel ma dwie połówki. Ten atom siedzi w jednej połówce, ale przyciąga go też druga, więc obie trzymają się razem.', at: nearPair(bridge[2].h) }, { text: 'cukier w boku drabinki DNA', more: 'DNA to skręcona drabinka z przepisem na ciało. Jej boki są zrobione z takich cukrów. Każdy cukier trzyma jedną połówkę szczebla, czyli jedną „literę” przepisu.', at: nearPair(at(first, PAIR, "C3'")) }, { text: 'łącznik w boku drabinki DNA (fosforan)', more: 'DNA to skręcona drabinka z przepisem na ciało. Ten łącznik spina dwa sąsiednie kawałki jej boku. To atom fosforu otoczony czterema atomami tlenu.', at: nearPair(at(1 - first, PAIR, 'P')) },
        ].map((l) => ({ ...l, clear: rung })),
      },
    ];
  return { root, levels, show: words.show };
}
