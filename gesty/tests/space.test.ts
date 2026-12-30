import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { type Feedback, SpaceGestures } from '../src/adapters/space';
import type { Pose } from '../src/core/recognize';
import type { Hand } from '../src/core/tracker';
import { MISSIONS, MissionTracker } from '../src/playground/missions';
import { type Item, World } from '../src/playground/world';

const W = 1280, H = 720;
interface Extra { size?: number; wx?: number; wy?: number; world?: number[][]; born?: number; spread?: number }
type Spec = [id: number, pose: Pose, x: number, y: number, extra?: Extra];

/** Świat pola treningowego i dłonie podawane wprost: pozą i miejscem na ekranie. */
class Rig {
  world = new World();
  gestures = new SpaceGestures<Item>(this.world);
  now = 1e5;
  fb!: Feedback<Item>;
  private since = new Map<number, { pose: Pose; at: number }>();

  constructor() {
    this.world.setSize(W, H);
    this.run(150, () => []);
  }

  private hand([id, pose, x, y, o = {}]: Spec): Hand {
    if (this.since.get(id)?.pose !== pose) this.since.set(id, { pose, at: this.now });
    const pts = Array.from({ length: 21 }, () => ({ x, y, z: 0 }));
    pts[0] = { x: o.wx ?? x, y: o.wy ?? y + 100, z: 0 };
    const spread = o.spread ?? (pose === 'stop' ? 0.26 : pose === 'palm' ? 0.42 : 0.35);
    return {
      id, pose, poseSince: this.since.get(id)!.at, pts, size: o.size ?? 0.2, seenAt: this.now, bornAt: o.born ?? 0,
      shape: { gaps: [1, 1, 1], spread: [spread, spread, spread], bends: Array(15).fill(0.4), facing: [0, 0, 1] },
      raw: { side: '', score: 1, img: [], world: o.world ?? Array.from({ length: 21 }, () => [0, 0, 0]) },
    };
  }

  step(hands: Spec[]) {
    this.now += 16;
    for (const id of this.since.keys()) if (!hands.some((h) => h[0] === id)) this.since.delete(id);
    this.fb = this.gestures.update(hands.map((h) => this.hand(h)), this.now, 0.016);
    this.world.step(this.now, 0.016);
  }

  /** `at` dostaje postęp 0–1. */
  run(frames: number, at: (k: number) => Spec[]) { for (let i = 1; i <= frames; i++) this.step(at(i / frames)); }
  wait(frames = 120) { this.run(frames, () => []); }
  item(name: string): Item { return this.world.items.find((i) => i.name === name)!; }
  on(it: Item) { return this.world.project(it); }
  /** Punkt przyklejony do obiektu: zwraca funkcję mówiącą, gdzie jest teraz na ekranie. */
  pin(it: Item, x: number, y: number, depth = this.world.depthOf(this.world.surface(it, x, y))) {
    const local = this.world.unproject(x, y, depth).sub(it.pos).applyQuaternion(it.quat.clone().invert()).divideScalar(it.scale);
    return () => {
      const w = local.clone().multiplyScalar(it.root.scale.x).applyQuaternion(it.root.quaternion).add(it.root.position).project(this.world.camera);
      return { x: (w.x * 0.5 + 0.5) * W, y: (0.5 - w.y * 0.5) * H };
    };
  }
}
const near = (a: number, b: number, by: number, what = '') => assert.ok(Math.abs(a - b) <= by, `${what} ${a} zamiast ${b}`);
const away = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
const inView = (r: Rig) => r.world.items.every((i) => { const p = r.on(i); return p.x - p.r > 0 && p.x + p.r < W && p.y - p.r > 0 && p.y + p.r < H; });

test('łapie tylko to, co jest pod palcami', () => {
  const r = new Rig();
  for (const i of r.world.items) { const p = r.on(i); assert.equal(r.world.pick(p.x, p.y), i, i.name); }
  const dna = r.item('DNA'), p = r.on(dna);
  assert.notEqual(r.world.pick(p.x - p.r * 0.4 - 80, p.y), dna);
});

test('szczypnięcie zaczęte w pustce niczego nie łapie, nawet po wjechaniu na obiekt', () => {
  const r = new Rig(), was = r.world.items.map((i) => i.pos.clone()), p = r.on(r.item('ATOM WĘGLA'));
  r.run(5, () => [[1, 'pinch', 640, 350]]);
  r.run(30, () => [[1, 'pinch', p.x, p.y]]);
  r.world.items.forEach((i, k) => near(i.pos.distanceTo(was[k]), 0, 1e-3));
});

test('świeżo wykryta dłoń nie łapie od razu', () => {
  const r = new Rig(), it = r.item('SFERA'), p = r.on(it), was = it.pos.clone();
  r.step([[1, 'pinch', p.x, p.y, { born: r.now }]]);
  r.step([[1, 'pinch', p.x + 90, p.y, { born: r.now - 20 }]]);
  near(it.pos.distanceTo(was), 0, 1e-6);
});

test('przeciągane miejsce idzie dokładnie za palcami, a puszczenie go nie przesuwa', () => {
  const r = new Rig(), it = r.item('SFERA'), p = r.on(it), pin = r.pin(it, p.x, p.y);
  r.step([[1, 'pinch', p.x, p.y]]);
  r.run(60, (k) => [[1, 'pinch', p.x + 100 * k, p.y + 60 * k]]);
  r.run(40, () => [[1, 'pinch', p.x + 100, p.y + 60]]);
  near(away(pin(), { x: p.x + 100, y: p.y + 60 }), 0, 1);
  const rest = it.pos.clone();
  // Otwierając palce, dłoń zwykle odjeżdża o kilkanaście pikseli.
  r.run(4, (k) => [[1, 'pinch', p.x + 100 + 24 * k, p.y + 60 + 24 * k]]);
  r.step([[1, 'none', p.x + 130, p.y + 90]]);
  near(it.pos.distanceTo(rest), 0, 0.01);
});

test('druga ręka dołącza tylko przy obiekcie i trzyma go w dwóch punktach', () => {
  const r = new Rig(), it = r.item('ATOM WĘGLA'), p = r.on(it), scale = it.scale;
  const a = { x: p.x - 60, y: p.y + 20 }, b = { x: p.x + 70, y: p.y - 15 };
  r.step([[1, 'pinch', a.x, a.y]]);
  r.run(20, () => [[1, 'pinch', a.x, a.y], [2, 'pinch', 120, 650]]);
  near(it.scale, scale, 1e-6, 'daleka ręka zmieniła skalę');
  r.run(3, () => [[1, 'pinch', a.x, a.y], [2, 'point', b.x, b.y]]);
  r.step([[1, 'pinch', a.x, a.y], [2, 'pinch', b.x, b.y]]);
  const depth = (r.world.depthOf(r.world.surface(it, a.x, a.y)) + r.world.depthOf(r.world.surface(it, b.x, b.y))) / 2;
  const pa = r.pin(it, a.x, a.y, depth), pb = r.pin(it, b.x, b.y, depth);
  let off = 0, A = a, B = b;
  r.run(60, (k) => { A = { x: a.x - 60 * k, y: a.y + 90 * k }; B = { x: b.x + 40 * k, y: b.y - 100 * k }; return [[1, 'pinch', A.x, A.y], [2, 'pinch', B.x, B.y]]; });
  off = Math.max(away(pa(), A), away(pb(), B));
  near(off, 0, 1.5, 'odchylenie punktów');
  near(it.scale / scale, away(A, B) / away(a, b), 0.01, 'skala');
  const pos = it.pos.clone(), size = it.scale;
  r.run(3, () => [[1, 'pinch', A.x, A.y]]);
  near(it.pos.distanceTo(pos), 0, 1e-3);
  assert.equal(it.scale, size);
});

test('ta sama ręka przechodzi ze szczypnięcia w dziubek i z powrotem, nie puszczając', () => {
  const r = new Rig(), it = r.item('SFERA'), p = r.on(it);
  r.step([[1, 'pinch', p.x, p.y]]);
  r.run(50, () => [[1, 'pinch', p.x + 100, p.y]]);
  const pos = it.pos.clone(), quat = it.quat.clone();
  r.run(30, (k) => [[1, 'bunch', p.x + 100 + 70 * k, p.y]]);
  near(it.pos.distanceTo(pos), 0, 1e-6, 'obiekt uciekł');
  assert.ok(it.quat.angleTo(quat) > 0.4);
  r.step([[1, 'pinch', p.x + 170, p.y]]);
  r.run(40, () => [[1, 'pinch', p.x + 230, p.y]]);
  assert.ok(it.pos.distanceTo(pos) > 0.2);
});

test('„stop” drugą ręką zmienia głębię, a drżenie nie', () => {
  const r = new Rig(), it = r.item('PIRAMIDA'), p = r.on(it), pin = r.pin(it, p.x, p.y);
  const both = (size: number): Spec[] => [[1, 'pinch', p.x, p.y], [2, 'stop', 300, 400, { size }]];
  r.step([[1, 'pinch', p.x, p.y]]);
  r.run(20, () => both(0.2));
  const d = r.on(it).depth;
  r.run(20, () => both(0.208));
  near(r.on(it).depth, d, 1e-3);
  r.run(60, () => both(0.26));
  assert.ok(r.on(it).depth > d * 1.3);
  near(away(pin(), p), 0, 2, 'miejsce uciekło spod palców');
  r.run(60, () => both(0.15));
  assert.ok(r.on(it).depth < d * 0.8);
});

test('gwoździk: obiekt obraca się o tyle, o ile dziubek obszedł szczypnięcie, a nadgarstek nic nie znaczy', () => {
  const r = new Rig(), it = r.item('PIRAMIDA'), c = r.on(it), p = { x: c.x + c.r * 0.4, y: c.y - c.r * 0.1 };
  r.run(10, () => [[1, 'pinch', p.x, p.y]]);
  const pin = r.pin(it, p.x, p.y), quat = it.quat.clone(), yaw = r.world.view.yaw;
  const lever = (a: number, o: Extra = {}): Spec[] => [[1, 'pinch', p.x, p.y], [2, 'bunch', p.x - 300 * Math.cos(a), p.y - 300 * Math.sin(a) - 100, o]];
  r.step(lever(0));
  r.run(40, (k) => lever(k));
  r.run(60, () => lever(1));
  near(it.quat.angleTo(quat), 1, 0.02, 'obrót');
  near(away(pin(), p), 0, 1, 'przytrzymane miejsce');
  near(r.world.view.yaw, yaw, 1e-3);
  const held = it.quat.clone(), w = { wx: p.x - 300 * Math.cos(1), wy: p.y - 300 * Math.sin(1) };
  r.run(40, (k) => { const s = lever(1); s[1] = [2, 'bunch', s[1][2] + 60 * Math.sin(k * 20), s[1][3] - 40 * Math.cos(k * 16), { ...w, size: 0.2 * (1 + 0.1 * Math.sin(k * 13)) }]; return s; });
  near(it.quat.angleTo(held), 0, 0.02, 'nadgarstek ruszył obiekt');
});

/** Dłoń jak na butelce: wnętrze patrzy w pionie (oś y) albo w bok (oś x), skręcona o `t`. */
function bottle(axis: 'x' | 'y', t: number): number[][] {
  const w = Array.from({ length: 21 }, () => [0, 0, 0]);
  const c = Math.cos(t), s = Math.sin(t);
  const along = axis === 'y' ? [-s, 0, -c] : [0, -c, -s], across = axis === 'y' ? [c, 0, -s] : [0, -s, c];
  for (const [i, k] of [[9, 0], [5, 0.03], [17, -0.03]]) w[i] = along.map((v, a) => v * 0.09 + across[a] * k);
  return w;
}

test('butelka obraca na osi, w którą patrzy wnętrze dłoni', () => {
  for (const axis of ['y', 'x'] as const) {
    const r = new Rig(), it = r.item('PIRAMIDA'), p = r.on(it);
    let t = 0.3, pose: Pose = 'none';
    const hands = (): Spec[] => [[1, 'pinch', p.x, p.y], [2, pose, 500, 600, { world: bottle(axis, t) }]];
    r.step([[1, 'pinch', p.x, p.y]]);
    r.run(40, hands);
    const quat = it.quat.clone();
    r.run(20, hands);
    near(it.quat.angleTo(quat), 0, 1e-6, 'nieruchoma dłoń obróciła obiekt');
    // Skręcona dłoń bywa przez chwilę brana za „stop”; to nie może przełączyć gestu na głębię.
    for (let i = 0; i < 40; i++) { t += 0.02; pose = i % 12 > 9 ? 'stop' : 'none'; r.step(hands()); assert.ok(!r.fb.active.has('depth')); }
    r.run(40, hands);
    const cam = r.world.camera.quaternion;
    const d = cam.clone().invert().multiply(it.quat.clone().multiply(quat.invert())).multiply(cam);
    assert.ok(d[axis] > 0.2, `${axis}: obrót w złą stronę`);
    near(Math.hypot(axis === 'y' ? d.x : d.y, d.z), 0, 1e-3, 'obrót wokół innej osi');
  }
});

test('dwa dziubki: liczy się relacja dłoni, nie nadgarstek', () => {
  const r = new Rig(), v = r.world.view, atom = r.item('ATOM WĘGLA');
  const two = (o: { ay?: number; by?: number; a?: number; b?: number; wag?: number } = {}): Spec[] => [
    [1, 'bunch', 300 + (o.wag ?? 0), 500, { wx: 300, wy: o.ay ?? 500, size: o.a ?? 0.2 }], [2, 'bunch', 980, 500, { wx: 980, wy: o.by ?? 500, size: o.b ?? 0.2 }]];
  r.run(10, () => two());
  const was = { ...v };
  r.run(60, (k) => two({ wag: 50 * Math.sin(k * 12), a: 0.2 * (1 + 0.06 * Math.sin(k * 10)) }));
  near(Math.abs(v.yaw - was.yaw) + Math.abs(v.pitch - was.pitch) + Math.abs(v.roll - was.roll), 0, 0.02);
  r.run(90, () => two({ ay: 400, by: 600 }));
  near(v.roll, Math.atan2(200, 680), 0.02, 'przechył');
  r.run(90, () => two());
  const depth = r.world.depthOf(atom.root.position);
  r.run(120, () => two({ a: 0.18, b: 0.28 }));
  assert.ok(r.world.depthOf(atom.root.position) > depth + 0.3, 'prawa ręka w stronę ekranu ma odepchnąć prawą stronę');
  const pitch = v.pitch;
  r.run(90, () => two({ ay: 300, by: 300, a: 0.18, b: 0.28 }));
  assert.ok(Math.abs(v.pitch - pitch) > 0.2);
});

test('pięść otwarta w „stop” i pchnięta oddala scenę, a samo „stop” nie', () => {
  const r = new Rig(), d = r.world.distance;
  const one = (pose: Pose, size: number): Spec[] => [[1, pose, 700, 400, { size }]];
  r.run(20, () => one('stop', 0.2));
  r.run(20, () => one('stop', 0.28));
  assert.equal(r.world.distance, d);
  r.run(20, () => one('fist', 0.2));
  r.run(4, () => one('none', 0.2));
  r.run(10, () => one('stop', 0.205));
  near(r.world.distance, d, d * 0.02, 'otwarcie bez pchnięcia');
  r.run(10, () => one('stop', 0.26));
  assert.ok(r.world.distance > d * 1.4);
  r.run(10, () => one('stop', 0.17));
  assert.ok(r.world.distance < d);
});

test('oddalanie puszcza po rozłożeniu palców i niczego przy tym nie przesuwa', () => {
  const start = () => {
    const r = new Rig();
    const one = (pose: Pose, size: number, spread?: number) => () => [[1, pose, 700, 400, { size, spread }]] as Spec[];
    r.run(20, one('fist', 0.2)); r.run(4, one('none', 0.2)); r.run(20, one('stop', 0.25)); r.run(20, one('stop', 0.25));
    assert.ok(r.fb.active.has('zoom'));
    return { r, one, set: r.world.distance };
  };
  // Palce rozkładają się stopniowo, a dłoń w obrazie wtedy rośnie; zaraz potem ręka się cofa.
  const a = start();
  a.r.run(8, (k) => [[1, k > 0.7 ? 'palm' : 'stop', 700, 400, { size: 0.25 + 0.03 * k, spread: 0.26 + 0.16 * k }]]);
  a.r.run(60, (k) => [[1, 'palm', 700, 400, { size: 0.28 - 0.12 * k }]]);
  assert.ok(!a.r.fb.active.has('zoom'), 'gest trzyma mimo rozłożonych palców');
  near(a.r.world.distance, a.set, a.set * 0.01, 'puszczenie przesunęło scenę');
  a.r.run(40, a.one('stop', 0.16));
  near(a.r.world.distance, a.set, a.set * 0.01, 'bez nowej pięści gest wrócił');
  // Lekkie rozłożenie wystarcza, nawet jeśli wciąż wygląda na „stop”.
  const b = start();
  b.r.run(12, b.one('stop', 0.25, 0.345));
  assert.ok(!b.r.fb.active.has('zoom'));
  // Drżenie palców i krótkie zgubienie pozy nie puszczają.
  const c = start();
  c.r.run(60, (k) => [[1, 'stop', 700, 400, { size: 0.25, spread: 0.26 + 0.04 * Math.abs(Math.sin(k * 30)) }]]);
  c.r.run(6, c.one('none', 0.25, 0.28));
  c.r.run(10, c.one('stop', 0.3));
  assert.ok(c.r.fb.active.has('zoom') && c.r.world.distance > c.set * 1.2);
  // Pięść też kończy, a nowa pięść zaczyna od miejsca, w którym scena została.
  c.r.run(30, c.one('fist', 0.2));
  const left = c.r.world.distance;
  c.r.run(10, c.one('stop', 0.205));
  near(c.r.world.distance, left, left * 0.02);
});

const point = (r: Rig, it: Item) => r.run(70, () => { const p = r.world.toScreen(it.root); return [[1, 'point', p.x, p.y]]; });
const pray = (r: Rig) => {
  r.run(20, () => [[1, 'stop', 300, 360], [2, 'stop', 980, 360]]);
  r.run(30, (k) => [[1, 'none', 300 + 330 * k, 360], [2, 'none', 980 - 330 * k, 360]]);
  r.wait();
};
const level = (r: Rig) => r.world.at?.level ?? 0;

test('palec schodzi po jednym poziomie, a złożenie dłoni wychodzi po jednym', () => {
  const r = new Rig(), atom = r.item('ATOM WĘGLA');
  point(r, atom); point(r, atom);
  assert.equal(level(r), 1, 'dłuższe trzymanie nie może przeskakiwać dalej');
  r.wait(); point(r, atom); r.wait(); point(r, atom); r.wait(); point(r, atom);
  assert.equal(level(r), 3);
  assert.ok(r.world.items.every((i) => i === atom || i.presence < 0.01), 'w środku widać inne obiekty');
  const seen: number[] = [];
  for (let i = 0; i < 4; i++) { pray(r); seen.push(level(r)); }
  assert.deepEqual(seen, [2, 1, 0, 0]);
  assert.ok(r.world.items.every((i) => i.presence > 0.99));
});

test('po wyjściu widać wszystkie obiekty, także przesunięte, i gdy kamera zgubi jedną dłoń', () => {
  const r = new Rig();
  r.item('SFERA').pos.set(-9, 4, -3);
  r.world.dive(r.item('PIRAMIDA'));
  r.wait();
  assert.ok(!inView(r));
  r.run(20, () => [[1, 'stop', 300, 360], [2, 'stop', 980, 360]]);
  r.run(27, (k) => [[1, 'none', 300 + 260 * k, 360], [2, 'none', 980 - 260 * k, 360]]);
  r.run(90, () => [[1, 'none', 560, 360]]);
  assert.ok(inView(r));
});

test('samo zabranie ręki albo dłonie od początku razem nie zmieniają poziomu', () => {
  const r = new Rig();
  r.world.dive(r.item('PIRAMIDA')); r.wait();
  r.run(20, () => [[1, 'stop', 300, 360], [2, 'stop', 980, 360]]);
  r.run(60, () => [[1, 'none', 300, 360]]);
  r.wait();
  r.run(40, () => [[1, 'stop', 600, 360], [2, 'stop', 660, 360]]);
  assert.equal(level(r), 1);
});

test('gwałtowne ruchy dwóch szczypnięć zmieniają poziom, a zwykłe powiększanie nie', () => {
  const r = new Rig(), atom = r.item('ATOM WĘGLA'), size = atom.scale;
  const pair = (d: number): Spec[] => [[1, 'pinch', 640 - d * 640, 400], [2, 'pinch', 640 + d * 640, 400]];
  const move = (a: number, b: number, ms: number) => { r.run(15, () => pair(a)); r.run(Math.round(ms / 16), (k) => pair(a + (b - a) * k)); };
  r.world.dive(atom); r.wait();
  move(0.15, 0.3, 450);
  assert.equal(level(r), 1);
  assert.ok(atom.scale > size * 1.5);
  r.wait(20); atom.scale = size; r.world.home(); r.wait(); r.world.dive(atom); r.wait();
  move(0.12, 0.75, 250);
  assert.equal(level(r), 2, 'szeroko i szybko: głębiej');
  near(atom.scale, size, 1e-6, 'obiekt nie wrócił do rozmiaru');
  move(0.75, 0.1, 200);
  assert.equal(level(r), 2, 'bez otwarcia palców nie ma kolejnego skoku');
  r.wait();
  move(0.8, 0.15, 300);
  assert.equal(level(r), 1, 'od brzegów do środka: wyżej');
  r.wait();
  move(0.5, 0.15, 300);
  assert.equal(level(r), 1);
});

test('mocne zmniejszenie dwoma szczypnięciami wychodzi o poziom, także na raty, i oddaje obiektowi rozmiar', () => {
  const r = new Rig(), atom = r.item('ATOM WĘGLA'), size = atom.scale, pos = atom.pos.clone();
  const pair = (d: number): Spec[] => [[1, 'pinch', 640 - d * 640, 360], [2, 'pinch', 640 + d * 640, 360]];
  const squeeze = (a: number, b: number) => { r.run(10, () => pair(a)); r.run(60, (k) => pair(a + (b - a) * k)); };
  r.world.dive(atom); r.world.dive(atom); r.wait();
  const normal = r.world.apparent(atom);
  // Zwykłe zmniejszenie o połowę zostaje na tym samym poziomie.
  squeeze(0.28, 0.14); r.wait(20);
  assert.equal(level(r), 2);
  near(r.world.apparent(atom) / normal, 0.5, 0.05);
  // Drugi chwyt, już mniejszego jądra: robi się maleńkie i widok przeskakuje wyżej.
  squeeze(0.13, 0.03);
  assert.equal(level(r), 1);
  r.run(20, () => pair(0.03));
  assert.equal(level(r), 1, 'trzymanie palców nie może przeskoczyć drugi raz');
  r.wait();
  near(atom.scale, size, 1e-6, 'rozmiar'); near(atom.pos.distanceTo(pos), 0, 1e-6, 'miejsce');
  near(r.world.apparent(atom) / H, 0.34, 0.05, 'poziom wyżej ma zwykłą wielkość');
  // Z pierwszego poziomu tak samo wychodzi się do wszystkich obiektów.
  squeeze(0.28, 0.05); r.wait();
  assert.equal(level(r), 0);
  assert.ok(inView(r));
});

test('w widoku całości obiekt nie zmniejszy się do niewidocznego', () => {
  const r = new Rig(), it = r.item('SFERA');
  for (let i = 0; i < 4; i++) {
    const p = r.on(it), half = Math.min(60, p.r * 0.8);
    r.run(5, () => [[1, 'pinch', p.x - half, p.y], [2, 'pinch', p.x + half, p.y]]);
    r.run(40, (k) => [[1, 'pinch', p.x - half * (1 - 0.8 * k), p.y], [2, 'pinch', p.x + half * (1 - 0.8 * k), p.y]]);
    r.wait(10);
  }
  assert.ok(r.world.apparent(it) > H * 0.02, String(r.world.apparent(it)));
});

test('odpychanie pięścią i „stop” w środku obiektu też w końcu wychodzi o poziom', () => {
  const r = new Rig(), atom = r.item('ATOM WĘGLA');
  r.world.dive(atom); r.world.dive(atom); r.wait();
  r.run(20, () => [[1, 'fist', 700, 400, { size: 0.15 }]]);
  r.run(4, () => [[1, 'none', 700, 400, { size: 0.15 }]]);
  r.run(60, (k) => [[1, 'stop', 700, 400, { size: 0.15 + 0.2 * k }]]);
  assert.equal(level(r), 1);
  r.run(40, () => [[1, 'stop', 700, 400, { size: 0.35 }]]);
  assert.equal(level(r), 1);
});

test('kamera przejmuje rozciągnięty obiekt bez mrugnięcia', () => {
  const r = new Rig(), it = r.item('ATOM WĘGLA');
  r.world.dive(it); r.wait();
  const scale = it.scale, pos = it.pos.clone();
  it.scale *= 2.4; it.pos.add(new THREE.Vector3(0.3, 0.1, 0));
  r.world.snap(it); r.world.step(r.now, 1e-6);
  const a = r.on(it);
  r.world.handOver(it, scale, pos); r.world.step(r.now, 1e-6);
  const b = r.on(it);
  near(away(a, b), 0, 1);
  near(a.r, b.r, 1);
});

test('wyłączony gest nie działa', () => {
  const r = new Rig(), it = r.item('SFERA'), p = r.on(it), pos = it.pos.clone();
  r.gestures = new SpaceGestures<Item>(r.world, undefined, ['drag']);
  r.step([[1, 'pinch', p.x, p.y]]);
  r.run(30, () => [[1, 'pinch', p.x + 100, p.y]]);
  near(it.pos.distanceTo(pos), 0, 1e-6);
});

test('samouczek zalicza zadania po skutku gestu', () => {
  const r = new Rig(), m = new MissionTracker(r.world);
  const play = (frames: number, at: (k: number) => Spec[]) => { let done = false; r.run(frames, (k) => { if (r.fb) done ||= m.update(r.fb); return at(k); }); return done || m.update(r.fb); };
  const s = r.on(r.item('SFERA'));
  assert.ok(!play(60, () => [[1, 'pinch', 640, 350]]), 'szczypnięcie w pustce to nie przeniesienie');
  r.wait(5);
  assert.ok(play(60, (k) => [[1, 'pinch', s.x + 260 * k, s.y]]), 'przeniesienie');
  r.wait(10); m.begin(2);
  const a = r.on(r.item('ATOM WĘGLA'));
  assert.ok(play(60, (k) => [[1, 'bunch', a.x + 200 * k, a.y]]), 'obrót');
  r.wait(120); m.begin(4);
  r.world.dive(r.item('SFERA')); r.wait(5);
  assert.ok(!m.update(r.fb), 'sfera nie ma wnętrza');
  r.world.home(); r.wait(5); r.world.dive(r.item('DNA')); r.world.dive(r.item('DNA')); r.wait(5);
  assert.ok(m.update(r.fb), 'zajrzenie do środka');
  m.begin(5);
  assert.ok(!m.update(r.fb));
  r.world.rise(); r.wait(2);
  assert.ok(m.update(r.fb), 'powrót');
  assert.equal(MISSIONS.length, 6);
});

test('palec najpierw trafia w podpis, a po przytrzymaniu działa raz', () => {
  const r = new Rig();
  let opened = 0, deep = 0;
  const at = r.on(r.item('ATOM WĘGLA'));
  Object.assign(r.world, { aim: (x: number) => (x < 100 ? { key: 'podpis', text: 'WYJAŚNIJ', run: () => { opened++; } } : x < 200 ? { key: 'głębiej', text: 'ZBLIŻ', run: () => { deep++; }, leap: true } : null) });
  r.run(20, () => [[1, 'point', 50, 300]]);
  assert.equal(r.fb.hands.get(1)!.label, 'WYJAŚNIJ');
  assert.ok(r.fb.hands.get(1)!.progress > 0.2 && opened === 0);
  r.run(200, () => [[1, 'point', 50, 300]]);
  assert.equal(opened, 1);
  // Po zmianie poziomu ten sam palec niczego już nie uruchamia, dopóki nie zniknie.
  r.run(80, () => [[1, 'point', 150, 300]]);
  assert.equal(deep, 1);
  r.run(200, () => [[1, 'point', at.x, at.y]]);
  assert.equal(r.world.at, null);
  r.wait(5);
  r.run(80, () => [[1, 'point', at.x, at.y]]);
  assert.equal((r.world.at as World['at'])?.item.name, 'ATOM WĘGLA');
});

for (const pose of ['pinch', 'bunch'] as const) test(`tabliczka idzie za palcami (${pose}), a obiekt pod nią stoi`, () => {
  const r = new Rig(), it = r.item('ATOM WĘGLA'), p = r.on(it), was = it.pos.clone(), turned = it.quat.clone(), way: number[] = [];
  let dropped = 0;
  Object.assign(r.world, { grab: () => ({ move: (x: number) => way.push(x), drop: () => { dropped++; } }) });
  r.run(5, () => [[1, 'loose' as Pose, p.x, p.y]]);
  r.run(40, (k) => [[1, pose, p.x + 200 * k, p.y]]);
  assert.equal(dropped, 0);
  near(way.at(-1)! - way[0], 195, 6, 'droga tabliczki');
  r.run(3, () => [[1, 'palm', p.x + 200, p.y]]);
  assert.equal(dropped, 1);
  near(it.pos.distanceTo(was), 0, 1e-6);
  near(it.quat.angleTo(turned), 0, 1e-6);
});

test('w czasie pokazu dłonie nie ruszają obiektu', () => {
  const r = new Rig(), it = r.item('ATOM WĘGLA'), p = r.on(it), was = it.pos.clone();
  Object.assign(r.world, { busy: true });
  r.run(40, (k) => [[1, 'pinch', p.x + 200 * k, p.y]]);
  r.run(90, () => [[1, 'point', p.x, p.y]]);
  near(it.pos.distanceTo(was), 0, 1e-6);
  assert.equal(r.world.at, null);
});
