import * as THREE from 'three';
import { between, fading, mark, type Step, V } from '../../playground/objects/shapes';
import { arrow, BODY, type Clock, FORCE, sign } from '../znaki';
import { beads, division, onBody, people } from './dodatki';
import { A, type Atom, COUNT, FLAT, FRONT, HOME, type Ladder, PAIR, RISE, STILL, step } from './drabina';

/**
 * Reżyseria pokazu. Wszystko dzieje się na jednej drabinie, która się rozkręca, pokazuje litery, rozpina i podwaja. Krok pokazu
 * włącza akt, a akt mówi, co widać po tylu sekundach od jego początku. Słowa są w `pokaz.ts`.
 */
/** Stan poza pokazem i punkt wyjścia każdego aktu. */
const REST = {
  // Kształt drabiny; opis w `drabina.ts`.
  upper: 0, lower: 0, fork: COUNT, dock: COUNT, apart: 0, calm: 1,
  // Nowe połówki; litery z prawej, czytane, i z lewej; małe tabliczki do zbliżeń i ich wielkość według litery; alfabet; gotowe trójki.
  copy: 0, text: 0, mate: 0, small: 0, sizes: 0, abc: 0, triple: 0,
  // Człowiek przy nitce i komórka jego ręki; człowiek z trzema komórkami, przy którym nitka znika.
  body: 0, hand: 0, whole: 0, parts: 0, gone: 0,
  // Komórka i jej podział.
  skin: 0, split: 0,
  // Zaczepy między literami: grubsze, rozerwane, ciągnięte.
  hooks: 0, pull: 0, tug: 0,
};
type State = typeof REST;
const KEYS = Object.keys(REST) as (keyof State)[];
/** O ile na sekundę może się zmienić każda wartość: po cofnięciu kroku nic nie skacze. */
const RATE: State = {
  upper: 1.1, lower: 1.1, fork: 30, dock: 60, apart: 1.6, calm: 1, copy: 3, text: 1.6, mate: 1.6, small: 0.9, sizes: 1.2, abc: 2, triple: 9,
  body: 2, hand: 1.6, whole: 2, parts: 3, gone: 2, skin: 1.4, split: 1.6, hooks: 1.4, pull: 1.6, tug: 4,
};
/** Od 0 do 1 między dwiema chwilami: łagodnie albo równo. */
const ramp = (c: number, from: number, to: number) => step((c - from) / (to - from));
const part = (c: number, from: number, to: number) => Math.max(0, Math.min(1, (c - from) / (to - from)));

/** Rozkręcona drabina, prawie nieruchoma, żeby dało się czytać. */
const flat = (s: State) => { s.upper = s.lower = 1; s.calm = 0.25; };
/** Coś ciągnie litery w obie strony, zaczepy puszczają, a potem łapią z powrotem. */
const tear = (c: number, s: State) => { const t = c % 7; s.pull = ramp(t, 1.4, 2.5) * (1 - ramp(t, 4.6, 5.7)); s.tug = ramp(t, 0.9, 1.3) * (1 - ramp(t, 4.2, 4.6)); };
/** Dwie gotowe, skręcone drabiny w komórce, która dzieli się na dwie. */
const divide = (split: number, s: State) => { s.fork = s.dock = -12; s.copy = s.skin = 1; s.calm = 0.5; s.split = split; s.apart = 0.86 * split; };
/** Do którego szczebla rozpina się suwak. */
const OPEN = 12.5;
const ACTS = {
  cialo: (c, s) => { s.body = part(c, 0, 0.8); s.hand = part(c, 0.4, 3.2); },
  skrecona: (c, s) => { s.calm = 0.25; s.upper = ramp(c, 1, 4.8); },
  litery: (c, s) => { flat(s); s.lower = ramp(c, 0, 1.8); s.text = part(c, 1.2, 3); s.abc = ramp(c, 2.2, 3); },
  trojki: (c, s) => { flat(s); s.text = 1; s.triple = Math.max(0, Math.min(BEADS.length, (c - 0.7) / 1.35)); },
  pary: (c, s) => { flat(s); s.text = s.small = s.hooks = 1; s.mate = part(c, 0.8, 2); },
  duze: (c, s) => { flat(s); s.text = s.mate = s.small = s.hooks = 1; s.sizes = ramp(c, 0.8, 1.8); },
  rzep: (c, s) => { flat(s); s.text = s.mate = s.small = 1; tear(c, s); },
  suwak: (c, s) => { flat(s); s.text = s.mate = 1; s.fork = 26 - (26 - OPEN) * ramp(c % 20, 0.6, 5.6) * (1 - ramp(c % 20, 17, 19)); },
  // Zaczyna się od drabiny rozpiętej tak, jak zostawił ją suwak. Nowe litery siadają od góry, a rozpinanie ucieka przed nimi.
  kopia: (c, s) => { flat(s); s.text = s.mate = s.copy = 1; s.dock = Math.max(-9, 25 - 1.7 * c - 0.12 * c * c); s.fork = Math.min(OPEN, s.dock - 3.6); },
  podzial: (c, s) => divide(ramp(c, 2, 5.4), s),
  // Obie komórki gasną w całości, a drabina składa się dopiero, gdy już jej nie widać.
  wszedzie: (c, s) => { if (c < 1) divide(1, s); s.whole = s.gone = part(c, 0, 0.8); s.parts = Math.max(0, Math.min(3, (c - 0.6) / 0.9)); },
  // Pokaz samego poziomu 3, w zwykłej, skręconej drabinie.
  magnesy: () => {},
  jednaPara: (c, s) => tear(c, s),
} satisfies Record<string, (c: number, s: State) => void>;
type Act = keyof typeof ACTS;

/** Litery widać od pary `LOW` do `TOP`; pierwsza trójka zaczyna się od pary `FIRST` i idzie w dół. */
const LOW = 5, TOP = 26, FIRST = 21;
/** Wysokość szczebla rozkręconej drabiny. */
const rung = (i: number) => HOME + (i - PAIR) * FLAT * A;
/** Gdzie obok drabiny stoją alfabet i koraliki, a gdzie, z dala od niej, człowiek z ostatniego kroku. */
const ASIDE = 0.56, FAR = -2.8;
/** Barwy koralików, inne niż barwy liter. Ta sama trójka daje zawsze taki sam koralik. */
const BEADS = ['#a98be6', '#cbbd9c', '#dc8fae', '#9c6a45', '#a98be6'];

interface Model {
  shape: Ladder;
  letter: (strand: number, pair: number) => string;
  tint: Record<string, string>;
  strand: string[];
  /** Punkty, które idą za atomem, za zaczepem pary i za literami pary z poziomu 3. */
  follow: (a: Atom) => THREE.Object3D;
  hook: (pair: number, k: number) => THREE.Object3D;
  rings: THREE.Object3D[];
  center: THREE.Object3D;
}

/** Tabliczka rysuje się na wierzchu, ale zapisuje głębię: bez tego obiektyw kładzie na niej cienie atomów spod spodu. */
const plate = (text: string, high: number, color: string) => sign(text, high, { plate: color, over: true });

export function film({ shape, letter, tint, strand, follow, hook, rings, center }: Model) {
  const group = new THREE.Group(), board = new THREE.Group(), time: Clock = { value: 0 }, now = { ...REST }, goal = { ...REST };
  let act: Act | null = null, began = 0;
  // Znaki leżą w układzie widza: x w prawo, y w górę, z do niego.
  board.rotation.y = Math.atan2(FRONT.x, FRONT.z);
  group.add(board);
  const point = (x: number, y: number, z: number, pair: number, s: number, side = s): Atom => ({ el: '', name: '', at: V(x, y, z), pair, strand: s, side, rail: false });

  // --- litery na szczeblach: stare połówki i nowe, które dołączają przy kopiowaniu ---
  const letters: { o: THREE.Object3D; size: THREE.Vector3; a: Atom; name: string }[] = [];
  for (const s of [0, 1]) for (const side of [s, 1 - s]) {
    const near = between(0, side === s ? 2 : 1), plates = new Map([...'ATGC'].map((n) => [n, plate(n, 0.075, tint[n])]));
    const column = fading(new THREE.Group(), (level) => near(level) * ((side === s ? 1 : now.copy) * (s ? now.text : now.mate) > 0.01 ? 1 : 0));
    for (let i = LOW; i <= TOP; i++) {
      const name = letter(s, i), o = plates.get(name)!.clone();
      column.add(o);
      letters.push({ o, size: o.scale.clone(), a: point(0, 0, 0, i, s, side), name });
    }
    group.add(column);
  }
  // Cały alfabet: cztery duże tabliczki obok drabiny.
  const alphabet = [...'ATGC'].map((name, k) => {
    const o = plate(name, 0.12, tint[name]);
    o.position.set(ASIDE, rung(16.5) + (1.5 - k) * 0.235, 0);
    board.add(fading(o, () => step(now.abc * 2 - k * 0.3)));
    return { o, size: o.scale.clone(), name };
  });

  // --- jedna para z bliska: jej litery i strzałki, które ją rozrywają ---
  const single: Act[] = ['rzep', 'jednaPara', 'magnesy'], close = between(2.6, 3);
  rings.forEach((r, s) => r.add(fading(plate(letter(s, PAIR), 0.02, tint[letter(s, PAIR)]), (level) => (act && single.includes(act) ? close(level) : 0))));
  const tugs = [0, 1].map(() => arrow(FORCE, 0.0022)), from = V(0, 0, 0), way = V(0, 0, 0);
  for (const t of tugs) group.add(fading(new THREE.Group().add(t.group), close));

  // --- człowiek i jego komórki: jedna przy nitce, a na koniec trzy z różnych miejsc ciała ---
  const figure = people(time, strand), you = figure(), all = figure();
  you.group.position.set(-1.62, -1, 0);
  all.group.position.set(FAR, -1, 0);
  const hand = you.cell(BODY.hands[1], V(0.84, 1.02, 0), 0.35, { at: V(1.36, 1, 0.1), high: 0.46 });
  const places = [{ from: BODY.eye, at: V(0.79, 1.56, 0) }, { from: BODY.hands[0], at: V(-0.79, 1.02, 0) }, { from: BODY.feet[1], at: V(0.79, 0.44, 0) }];
  const parts = places.map((p) => all.cell(p.from, p.at, 0.34));

  // --- trójki liter z koralikami i dzieląca się komórka ---
  const chain = beads(BEADS.map((_, k) => rung(FIRST - 1 - 3 * k)), { letters: 3.8 * A, bead: ASIDE - 0.01 }, 3 * FLAT * A - 0.03, BEADS, time), cells = division();
  board.add(you.group, all.group, chain.group, cells.group);

  const tick = (t: number, dt: number) => {
    time.value = t;
    Object.assign(goal, REST);
    if (act) (ACTS[act] as (c: number, s: State) => void)(t - began, goal);
    for (const k of KEYS) now[k] += Math.max(-RATE[k] * dt, Math.min(RATE[k] * dt, goal[k] - now[k]));
    const s = shape.now;
    s.upper = now.upper; s.lower = now.lower; s.fork = now.fork; s.dock = now.dock; s.apart = now.apart;
    you.seen.value = now.body;
    hand.value = now.hand;
    all.seen.value = now.whole;
    parts.forEach((p, k) => { p.value = Math.max(0, Math.min(1, now.parts - k)); });
    chain.seen.value = now.triple;
    chain.tick();
    cells.seen.value = now.skin * (1 - now.gone);
    cells.size.value = 1.92 - 0.33 * now.split;
    cells.apart.value = 1.2 * now.split;
  };

  /** Która litera właśnie rośnie, gdy pokazujemy alfabet, i jak bardzo. */
  const swell = (name: string) => { const c = time.value - began - 3.8, k = Math.floor(c / 1.3); return act === 'litery' && c > 0 && 'ATGC'[k % 4] === name ? Math.sin(Math.PI * Math.min(1, (c / 1.3 - k) * 1.2)) : 0; };
  /** Litery jadą ze swoimi szczeblami, a strzałki stoją przy parze, więc ustawiają się po drabinie. */
  const place = () => {
    if (now.text || now.mate) for (const { o, size, a, name } of letters) {
      const on = a.strand ? now.text : now.mate, there = a.side === a.strand ? step((on * (TOP - LOW + 3) - (TOP - a.pair)) / 2) : shape.grown(a) * on;
      const wide = 1 - 0.6 * now.small + ('AG'.includes(name) ? 0.14 : -0.08) * now.sizes;
      // Z bliska tabliczka odsuwa się ku bokowi, żeby było widać kształt litery.
      a.at.set(-5 + 4 * now.small, 3.8 + now.small, 0);
      shape.where(a, o.position);
      o.scale.copy(size).multiplyScalar(Math.max(0.001, there * wide * (1 + 0.32 * swell(name))));
    }
    for (const { o, size, name } of alphabet) o.scale.copy(size).multiplyScalar(1 + 0.22 * swell(name));
    const [c, s] = shape.turn(PAIR);
    tugs.forEach((t, k) => {
      const out = k ? 1 : -1;
      way.set(s * out, 0, c * out);
      from.set(-c * 0.1, 0, s * 0.1).add(center.position).addScaledVector(way, 0.035 + 0.03 * now.pull);
      t.set(from, way, 0.11 * now.tug, now.tug);
    });
  };

  // --- kadry i miejsca, na które wskazują dopiski ---
  const spot = (x: number, y: number) => mark(board, V(x, y, 0)), up = V(0, 1, 0);
  /** Kadr z przodu; `high` mówi, jak bardzo z góry. */
  const look = (at: THREE.Object3D, radius: number, high = 0.08, wide = 1): NonNullable<Step['focus']> => ({ at, radius, view: FRONT.clone().setY(high), up, wide });
  /** Bok drabiny w przerwie między szczeblami, żeby kreska dopisku nie przecinała liter. */
  const rail = (pair: number, s: number, side = s) => follow(point(-2, 9, s ? -FLAT / 2 : FLAT / 2, pair, s, side));
  return {
    group, now, tick, place,
    get playing() { return act !== null; },
    play: (name: Act) => () => { act = name; began = time.value; },
    end: () => { act = null; },
    focus: {
      person: look(spot(-0.86, 0), 0.95), twisted: look(spot(0, HOME + (STILL - PAIR) * RISE * A), 0.62), reading: look(spot(0.17, rung(16.6)), 0.64),
      pairs: look(spot(0, rung(15.5)), 0.27, 0.62), pair: look(center, 0.155, 1.8, 1.5), whole: look(spot(0, rung(16)), 0.72), cells: look(spot(0, 0), 1.6, 0.08, 1.26), all: look(spot(FAR, 0), 0.96),
      /** Ta sama para tak, jak widać ją na poziomie 3 poza pokazem. */
      usual: { at: center, radius: 0.235, view: V(-0.55, 1, 0), up: V(1, 0, 0) },
    },
    at: {
      you: mark(you.group, onBody(BODY.head).add(V(0, 0.1, 0))), cell: mark(you.group, V(0.84, 1.37, 0)), alphabet: spot(ASIDE + 0.08, rung(16.5) + 0.3525),
      parts: places.map((p) => ({ at: mark(all.group, p.at.clone().add(V(Math.sign(p.at.x) * 0.34, 0, 0))), side: Math.sign(p.at.x) as -1 | 1 })),
      hook, rail, rung: (i: number) => follow(point(0, 0, 0, i, 0)), base: (i: number, s: number) => follow(point(-1, 'AG'.includes(letter(s, i)) ? 3 : 4, 0, i, s)), twisted: follow(point(-2, 9, 0, 11, 0)),
    },
  };
}
export type Film = ReturnType<typeof film>;
