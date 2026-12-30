import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PlaneGestures } from '../src/adapters/plane';
import type { Pose } from '../src/core/recognize';
import type { Hand } from '../src/core/tracker';

function setup() {
  const log: string[] = [], view = { x: 0, y: 0, s: 1 }, card = { x: 0, y: 0 };
  // Jedna karta w prostokącie 100–300 × 100–200.
  const g = new PlaneGestures({
    hit: (x, y) => (x > 100 && x < 300 && y > 100 && y < 200 ? 'karta' : null),
    select: (id) => log.push(`wybór ${id}`), open: (id) => log.push(`otwórz ${id}`), back: () => log.push('wstecz'),
    dragStart: (id) => log.push(`chwyt ${id}`), dragEnd: (id) => log.push(`puść ${id}`),
    drag: (_, dx, dy) => { card.x += dx; card.y += dy; }, pan: (dx, dy) => { view.x += dx; view.y += dy; }, zoom: (f) => { view.s *= f; },
  });
  let now = 1000;
  const since = new Map<number, { pose: Pose; at: number }>();
  const hand = (id: number, pose: Pose, x: number, y: number): Hand => {
    if (since.get(id)?.pose !== pose) since.set(id, { pose, at: now });
    const pts = Array.from({ length: 21 }, () => ({ x, y, z: 0 }));
    pts[0] = { x, y: y + 100, z: 0 };
    return { id, pose, poseSince: since.get(id)!.at, pts, bornAt: 0, seenAt: now } as unknown as Hand;
  };
  const run = (frames: number, at: (k: number) => [number, Pose, number, number][]) => {
    for (let i = 1; i <= frames; i++) { now += 16; g.update(at(i / frames).map((h) => hand(...h)), now); }
  };
  return { log, view, card, run };
}

test('szczypnięcie na karcie przeciąga ją i nie rusza mapy', () => {
  const { log, view, card, run } = setup();
  run(5, () => [[1, 'pinch', 200, 150]]);
  run(30, (k) => [[1, 'pinch', 200 + 120 * k, 150 + 60 * k]]);
  run(3, () => [[1, 'none', 320, 210]]);
  assert.ok(Math.abs(card.x - 120) < 1 && Math.abs(card.y - 60) < 1, `${card.x},${card.y}`);
  assert.deepEqual([view.x, view.y, log], [0, 0, ['chwyt karta', 'puść karta']]);
});

test('szczypnięcie w pustce przesuwa mapę', () => {
  const { view, card, run } = setup();
  run(5, () => [[1, 'pinch', 600, 400]]);
  run(30, (k) => [[1, 'pinch', 600 - 200 * k, 400]]);
  assert.ok(Math.abs(view.x + 200) < 1);
  assert.equal(card.x, 0);
});

test('krótkie szczypnięcie wybiera, a długie bez ruchu nie', () => {
  const { log, run } = setup();
  run(10, () => [[1, 'pinch', 200, 150]]);
  run(3, () => [[1, 'none', 200, 150]]);
  run(60, () => [[1, 'pinch', 200, 150]]);
  run(3, () => [[1, 'none', 200, 150]]);
  assert.deepEqual(log, ['wybór karta']);
});

test('dwa szczypnięcia przybliżają, a puszczenie jednego nie szarpie', () => {
  const { view, log, run } = setup();
  run(5, () => [[1, 'pinch', 500, 400], [2, 'pinch', 700, 400]]);
  run(30, (k) => [[1, 'pinch', 500 - 100 * k, 400], [2, 'pinch', 700 + 100 * k, 400]]);
  assert.ok(Math.abs(view.s - 2) < 0.01, String(view.s));
  const x = view.x;
  run(20, () => [[1, 'pinch', 400, 400]]);
  run(3, () => []);
  assert.ok(Math.abs(view.x - x) < 1);
  assert.deepEqual(log, []);
});

test('przytrzymane wskazanie otwiera raz, a złożenie dłoni cofa', () => {
  const { log, run } = setup();
  run(120, () => [[1, 'point', 200, 150]]);
  run(20, () => [[1, 'stop', 300, 360], [2, 'stop', 980, 360]]);
  run(40, (k) => [[1, 'none', 300 + 320 * k, 360], [2, 'none', 980 - 320 * k, 360]]);
  assert.deepEqual(log, ['otwórz karta', 'wstecz']);
});
