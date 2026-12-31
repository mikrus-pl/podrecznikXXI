import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { CALM, sign, stream, WARM } from '../znaki';
import { cable, digit, lamp, type Light, sketch, toward } from './lampki';

/**
 * Pokaz na poziomie 2: liczby z lampek na odsłoniętych drutach dziesiątego piętra (co 76 nm; wymiary w mikrometrach). Każda lampka stoi
 * na końcu własnego kabelka i świeci, gdy dobiegnie nim sygnał. Trzy rzędy to dodawanie pod kreską: dwie liczby i wynik.
 */
const PITCH = 0.076, TOP = 1.195, EDGE = 7.45, WORTH = [4, 2, 1], HOLD = 2.4;
/** Kolejne rzędy przesunięte o dwa druty, żeby kabelki dalszych mijały lampki bliższych. */
const ROWS = [7.66, 8.5, 9.34], colOf = (row: number, i: number) => (4 + i * 8 + row * 2) * PITCH, SUM = colOf(0, 2) + 0.56;

export type NumbersAct = 'licz' | 'dodaj';

/** Pytanie i odpowiedź nad kostką z poziomu 1, w milimetrach. Napis stoi w scenie jak tablica, a nie obraca się do widza. */
export function equation() {
  const group = new THREE.Group(), high = 4.6;
  let act: 'pytanie' | 'odpowiedz' | null = null, shown = 0, solved = 0;
  const put = (text: string, x: number, color: string, on: () => number) => {
    const s = sign(text, high, { color }) as THREE.Sprite;
    if (!s.isSprite) return;
    const m = new THREE.MeshBasicMaterial({ map: s.material.map, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: false });
    m.userData.opacity = 0.999;
    const o = fading(new THREE.Mesh(new THREE.PlaneGeometry(s.scale.x, s.scale.y), m), on);
    o.position.x = x;
    o.userData.untouchable = true;
    group.add(o);
  };
  put('2 + 2 =', -2.4, CALM, () => shown);
  put('?', 8.1, WARM, () => shown * (1 - solved));
  put('4', 8.1, WARM, () => shown * solved);
  group.position.set(-1.5, 6.6, -9.6);
  group.rotation.x = -0.14;
  return {
    group, middle: mark(group, V(0, -4.2, 5.4)),
    play(name: typeof act) { act = name; if (name) solved = name === 'odpowiedz' ? 1 : 0; },
    tick(dt: number) { shown = toward(shown, act ? 1 : 0, dt * 1.6); },
  };
}

export function numbers(time: Light) {
  const group = new THREE.Group(), seen = [0, 0, 0], heart = TOP + 0.42;
  let act: NumbersAct | null = null, shown = 0, sum = 0, clock = 0, flow = 0;
  const add = (home: THREE.Object3D, o: THREE.Object3D, x: number, y: number, z: number) => { o.position.set(x, y, z); home.add(o); return o; };
  const rows = ROWS.map((z, r) => {
    const home = fading(new THREE.Group(), () => seen[r]);
    group.add(home);
    return WORTH.map((_, i) => {
      const l = lamp(0.2, 1, true), x = colOf(r, i), c = cable([V(x, TOP - 0.012, EDGE), V(x, TOP - 0.012, z)], 0.026, time, 1.6);
      add(home, l.group, x, TOP, z);
      home.add(c.mesh);
      return { l, c };
    });
  });
  // Ile jest warta każda kolumna: przy liczeniu nad środkowym rzędem, przy dodawaniu nad pierwszym.
  const worth = ([1, 0] as const).map((r) => WORTH.map((w, i) => {
    const d = digit(String(w), 0.26);
    add(group, fading(d.sign, () => (act === (r ? 'licz' : 'dodaj') ? 1 : 0)), colOf(r, i), TOP + 0.8, ROWS[r]);
    return d;
  }));
  // Po prawej to samo zwykłą cyfrą.
  const write = (text: string, r: number, x: number, color: string, on: () => boolean) => add(group, fading(digit(text, 0.36, color).sign, () => (on() ? 1 : 0)), SUM + x + r * 0.075, heart, ROWS[r]);
  write('=', 1, 0, CALM, () => act === 'licz' && sum > 0);
  for (const n of [1, 2, 3, 4]) write(String(n), 1, 0.32, WARM, () => act === 'licz' && sum === n);
  const adding = () => act === 'dodaj';
  write('2', 0, 0.32, WARM, adding); write('2', 1, 0.32, WARM, adding); write('+', 1, 0, CALM, adding); write('=', 2, 0, CALM, adding);
  write('?', 2, 0.32, CALM, () => adding() && sum !== 4); write('4', 2, 0.32, WARM, () => adding() && sum === 4);
  const rule = sketch(new THREE.BoxGeometry(2.5, 0.018, 0.018), { value: 0 });
  add(group, fading(rule, () => seen[2]), 1.6, TOP + 0.66, ROWS[2]);
  // Światło dwóch dwójek spotyka się w jednej czwórce.
  const four = V(colOf(2, 0), heart, ROWS[2]), joins = [0, 1].map((r) => {
    const from = V(colOf(r, 1), heart, ROWS[r]), mid = from.clone().lerp(four, 0.5).add(V(r ? 0.05 : -0.16, 0.34, 0));
    const s = stream([from.clone().lerp(mid, 0.3), mid, four.clone().lerp(mid, 0.2)], { color: WARM, width: 0.05, time, gap: 0.2, speed: 1.4, over: true });
    group.add(fading(s, () => flow));
    return s;
  });
  const light = (r: number, n: number, dt: number) => rows[r].forEach(({ l, c }, i) => { l.on.value += (c.step(n & WORTH[i], dt) - l.on.value) * Math.min(1, dt * 9); });
  const move = (dt: number) => {
    clock += dt;
    if (act === 'licz') {
      const n = (at: number) => (at < 0 ? 0 : 1 + (Math.floor(at / HOLD) % 4));
      light(1, n(clock), dt);
      sum = n(clock - 0.62);
      worth[0].forEach((d, i) => d.set(rows[1][i].l.on.value));
      return;
    }
    // Najpierw widać dwie dwójki, potem ich światło łączy się w czwórkę; po chwili od nowa.
    const c = clock % 13, reach = c < 1.8 || c > 12.4 ? 0 : Math.min(1, (c - 1.8) / 1.1);
    light(0, 2, dt); light(1, 2, dt);
    flow = toward(flow, reach > 0 ? 1 : 0, dt * 4);
    for (const s of joins) s.reach.value = Math.max(0.02, reach);
    light(2, reach >= 1 ? 4 : 0, dt);
    sum = rows[2][0].l.on.value > 0.5 ? 4 : 0;
    worth[1].forEach((d, i) => d.set(i === 1 ? 1 : 0));
  };
  return {
    group: fading(group, () => shown),
    get on() { return act !== null; },
    marks: { middle: mark(group, V(1.4, 1.5, 8.36)), row: mark(group, V(1.36, 1.64, 8.36)), worth: mark(group, V(colOf(1, 0) - 0.1, TOP + 0.8, ROWS[1])) },
    play(name: NumbersAct | null) {
      act = name;
      clock = flow = sum = 0;
      if (name) for (const { l } of rows.flat()) l.on.value = 0;
    },
    tick(dt: number) {
      shown = toward(shown, act ? 1 : 0, dt * 3);
      seen[1] = shown;
      for (const r of [0, 2]) seen[r] = toward(seen[r], act === 'dodaj' ? 1 : 0, dt * 2.5);
      if (act) move(dt);
    },
  };
}
