import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { crew, LEFT, RIGHT } from './grupka';
import { cable, digit, lamp, type Light, onStage, toward } from './lampki';

/**
 * Pięć grupek, które razem dodają dwie dwójki: prawdziwy układ połączeń. Pierwsza gaśnie, gdy świecą obie dwójki; ostatnia odwraca jej
 * odpowiedź i zapala czwórkę, a trzy pozostałe pilnują, żeby dwójka w wyniku świeciła tylko wtedy, gdy przyszła dokładnie jedna.
 */
const K = 0.8, MID = (LEFT + RIGHT) / 2, OUT = 109, HIGH = 75, EVERY = 9;
/** Skąd idzie sygnał: jedna z dwóch dwójek albo lampka którejś grupki. */
type Net = 'a' | 'b' | 0 | 1 | 2 | 3 | 4;
type Way = [number, number][];
/** Środki grupek widziane z góry i to, co steruje ich kranami. */
const PLAN: { x: number; z: number; from: [Net, Net] }[] = [
  { x: 0, z: -112, from: ['a', 'b'] }, { x: -98, z: 0, from: ['a', 0] }, { x: 98, z: 0, from: [0, 'b'] }, { x: 98, z: 112, from: [1, 2] }, { x: -98, z: 112, from: [0, 0] },
];
/** Miejsce kurka (0 albo 1) i wyjścia grupki `i`. */
const hub = (i: number, k: number) => PLAN[i].x + (57 * k - MID) * K, exit = (i: number) => PLAN[i].x + (OUT - MID) * K;

export function adder(time: Light) {
  const group = new THREE.Group();
  const crews = PLAN.map(({ x, z }) => { const c = crew(time, true); c.group.scale.setScalar(K); c.group.position.set(x - MID * K, 0, z); group.add(c.group); return c; });
  const place = (x: number, z: number, y: number, r: number, text: string, dx: number, dy: number) => {
    const l = lamp(r), d = digit(text, 24);
    l.group.position.set(x, y, z);
    d.sign.position.set(x + dx, y + dy, z);
    group.add(l.group, d.sign);
    return { l, d };
  };
  const ins = [-58, 58].map((x) => place(x, -194, 44, 11.5, '2', 0, 50)), outs = [place(-98, 188, 4, 13, '4', 34, 24), place(98, 188, 4, 13, '2', -34, 24)];
  /** Kabelek nad grupkami: w górę z miejsca startu, poziomo przez kolejne punkty i w dół na wysokość `end`. */
  const run = (way: Way, end: number, speed = 760) => {
    const c = cable([V(way[0][0], 48, way[0][1]), ...way.map(([x, z]) => V(x, HIGH, z)), V(way[way.length - 1][0], end, way[way.length - 1][1])], 2.7, time, speed);
    group.add(c.mesh);
    return c;
  };
  const [z1, z2, z3] = [-108, 4, 116], a: Way = [[-58, -182], [-58, -158]], b: Way = [[58, -182], [58, -158]], first: Way = [[exit(0), z1], [exit(0), -62]];
  /** Do kurka `k` grupki `i`, której środek leży na linii `z`; ostatni odcinek biegnie prosto w stronę widza. */
  const into = (way: Way, i: number, k: number, z: number) => run([...way, [hub(i, k), way[way.length - 1][1]], [hub(i, k), z]], 72);
  const wires = [
    [into(a, 0, 0, z1), into(b, 0, 1, z1)], [into(a, 1, 0, z2), into(first, 1, 1, z2)], [into(first, 2, 0, z2), into(b, 2, 1, z2)],
    [1, 2].map((i, k) => into([[exit(i), z2], [exit(i), 50]], 3, k, z3)), [0, 1].map((k) => into([...first, [2, -62], [2, 66]], 4, k, z3)),
  ];
  // Czwórka ma o jedną grupkę bliżej, więc jej sygnał biegnie wolniej: inaczej przez chwilę świeciłyby razem 4 i 2.
  const ends = ([[4, 190], [3, 760]] as const).map(([i, speed]) => run([[exit(i), z3], [exit(i), 166], [PLAN[i].x, 166], [PLAN[i].x, 180]], 30, speed));
  let shown = 0, on = false, clock = 0;
  const move = (dt: number) => {
    clock += dt;
    // Najpierw świeci jedna dwójka, potem dochodzi druga i widać, jak wynik się zmienia.
    const c = clock % EVERY, ease = Math.min(1, dt * 12), glow = (o: (typeof ins)[number], to: number) => { o.l.on.value += (to - o.l.on.value) * ease; o.d.set(o.l.on.value); };
    glow(ins[0], 1);
    glow(ins[1], c > 0.5 && c < EVERY - 0.8 ? 1 : 0);
    const now = (n: Net) => (n === 'a' ? ins[0].l : n === 'b' ? ins[1].l : crews[n].out).on.value;
    PLAN.forEach(({ from }, i) => crews[i].step(wires[i][0].step(now(from[0]), dt), wires[i][1].step(now(from[1]), dt), dt));
    glow(outs[0], ends[0].step(now(4), dt));
    glow(outs[1], ends[1].step(now(3), dt));
  };
  return {
    group: fading(group, (level) => shown * onStage(level)),
    marks: { middle: mark(group, V(0, 56, 8)), four: outs[0].l.heart, two: outs[1].l.heart },
    /** Wynik, który pokazują lampki; w połowie zmiany żaden. */
    get sum() { const four = outs[0].l.on.value > 0.5, two = outs[1].l.on.value > 0.5; return four === two ? 0 : four ? 4 : 2; },
    play(go: boolean) { on = go; if (go) for (clock = -4; clock < 0;) move(1 / 30); },
    tick(dt: number) { shown = toward(shown, on ? 1 : 0, dt * 4); if (on) move(dt); },
  };
}
