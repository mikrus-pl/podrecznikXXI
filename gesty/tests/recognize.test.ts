import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_TUNING } from '../src/core/tuning';
import { HandReader, isCup, shapeOf, type Pose } from '../src/core/recognize';
import { WORLD_TUNING } from '../src/topics/tuning';
import { ASPECT, makeHand, noise, type Placing, type Shape } from './hand';

/** Pokazuje kolejne ułożenia i zwraca pozy, przez które przeszło rozpoznawanie. */
function show(parts: [Shape, number, Placing?][], seed = 1, tuning = DEFAULT_TUNING) {
  const reader = new HandReader(tuning), r = noise(seed), seen: { pose: Pose; at: number }[] = [];
  let t = 0;
  for (const [shape, ms, place] of parts) for (const end = t + ms; t < end; t += 1000 / 60) {
    const h = makeHand(shape, r, undefined, place);
    const pose = reader.push(h.img, h.world, ASPECT, t);
    if (pose !== seen.at(-1)?.pose) seen.push({ pose, at: t });
  }
  return seen;
}
const last = (s: ReturnType<typeof show>) => s.at(-1)!.pose;

test('rozpoznaje każdą pozę', () => {
  assert.equal(last(show([['open', 400], ['pinch', 600]])), 'pinch');
  assert.equal(last(show([['open', 400], ['bunch', 600]])), 'bunch');
  for (const pose of ['fist', 'point', 'stop'] as const) assert.equal(last(show([[pose, 600]])), pose);
  assert.equal(last(show([['loose', 800]])), 'none');
});

test('progi „Świata 3D” rozpoznają wszystkie pozy i nie łapią luźnej dłoni', () => {
  const pose = (parts: Parameters<typeof show>[0]) => last(show(parts, 1, WORLD_TUNING));
  assert.equal(pose([['open', 400], ['pinch', 600]]), 'pinch');
  assert.equal(pose([['open', 400], ['bunch', 600]]), 'bunch');
  for (const p of ['fist', 'point', 'stop'] as const) assert.equal(pose([[p, 600]]), p);
  // Luźna albo otwarta dłoń niczego nie trzyma.
  for (const p of [pose([['loose', 800]]), pose([['open', 400], ['pinch', 500], ['open', 500]])]) assert.ok(p !== 'pinch' && p !== 'bunch', p);
});

test('nie zależy od obrotu dłoni ani odległości od kamery', () => {
  for (const turn of [-0.6, -0.3, 0.3, 0.6]) for (const size of [0.12, 0.3]) {
    assert.equal(last(show([['open', 400, { turn, size }], ['pinch', 600, { turn, size }]])), 'pinch', `${turn} ${size}`);
    assert.equal(last(show([['fist', 600, { turn, size }]])), 'fist', `${turn} ${size}`);
  }
});

test('łapie i puszcza szybko', () => {
  const s = show([['open', 500], ['pinch', 500], ['open', 500]]);
  const grab = s.find((x) => x.pose === 'pinch')!.at, drop = s.find((x) => x.at > grab && x.pose !== 'pinch')!.at;
  assert.ok(grab - 500 < 130, `chwyt po ${grab - 500} ms`);
  assert.ok(drop - 1000 < 100, `puszczenie po ${drop - 1000} ms`);
});

test('palce tylko zbliżone, które stoją w miejscu, nie łapią', () => {
  assert.equal(last(show([['pinch', 1500, { squeeze: 3.2 }]])), 'none');
});

test('szczypnięcie przechodzi w dziubek i z powrotem bez puszczania', () => {
  const s = show([['open', 400], ['pinch', 600], ['bunch', 600], ['pinch', 600]]).filter((x) => x.at > 420).map((x) => x.pose);
  assert.deepEqual(s, ['pinch', 'bunch', 'pinch']);
});

test('pięść nie jest dziubkiem i puszcza chwyt', () => {
  assert.equal(last(show([['open', 400], ['bunch', 500], ['fist', 500]])), 'fist');
});

test('dłoń jak na butelce to nie pięść ani dziubek', () => {
  const cup = (shape: Shape) => { const h = makeHand(shape, noise(3)); return isCup(shapeOf(h.img, h.world, ASPECT)); };
  assert.ok(cup('loose'));
  assert.ok(!cup('fist') && !cup('bunch') && !cup('pinch'));
});
