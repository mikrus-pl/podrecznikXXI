import assert from 'node:assert/strict';
import { test } from 'node:test';
import { best, columns, type Dot, hides } from '../src/topics/miejsce';

/** Tabliczka tak duża jak na stronie: kolumny po bokach, pod paskiem miejsc i nad opisem poziomu. */
function screen(W: number, H: number, h: number) {
  const w = Math.min(449, W * 0.34), top = Math.min(110, H * 0.2);
  return { w, h, left: { x: 14, top, bottom: Math.max(top, H * 0.74 - h) }, right: { x: W - w - 14, top, bottom: Math.max(top, H * 0.92 - h) } };
}

test('tabliczka nigdy nie zasłania miejsca, o którym mówi', () => {
  for (const [W, H, h] of [[1920, 1080, 200], [1440, 900, 174], [1024, 768, 171], [844, 390, 215], [720, 1100, 230]]) {
    const { w, left, right } = screen(W, H, h);
    for (let x = 0; x <= W; x += W / 40) for (let y = 0; y <= H; y += H / 30) {
      const keep: Dot[] = [{ x, y, r: 30 }], [own, other] = x < W / 2 ? [left, right] : [right, left];
      const p = best(columns(own, other, y - h / 2, H), w, h, keep, []);
      assert.equal(hides(keep, p.x, p.y, w, h), 0, `${W}×${H}: miejsce ${Math.round(x)},${Math.round(y)} jest pod tabliczką`);
    }
  }
});

test('tabliczka staje na wysokości swojego miejsca, a ustępuje tylko tyle, ile trzeba', () => {
  const { w, h, left, right } = screen(1440, 900, 174), seat = (x: number, y: number, others: Dot[] = [], more: Dot[] = []) => {
    const [own, other] = x < 720 ? [left, right] : [right, left];
    return best(columns(own, other, y - h / 2, 900), w, h, [{ x, y, r: 30 }, ...more], others);
  };
  // Miejsce na środku modelu: tabliczka obok, na tej samej wysokości.
  assert.deepEqual([seat(600, 450).x, seat(600, 450).y], [left.x, 450 - h / 2]);
  assert.deepEqual([seat(860, 450).x, seat(860, 450).y], [right.x, 450 - h / 2]);
  // Miejsce w kolumnie: ta sama strona, tuż nad nim albo pod nim.
  const near = seat(1200, 500);
  assert.equal(near.x, right.x);
  assert.ok(Math.min(Math.abs(near.y - 530), Math.abs(near.y + h - 470)) <= 6, `tabliczka stoi na ${near.y}`);
  // Druga opisana rzecz w tej kolumnie też zostaje odsłonięta, jeśli wystarczy się odsunąć.
  const other: Dot = { x: 1150, y: 440, r: 24 };
  assert.equal(hides([other], seat(860, 450, [other]).x, seat(860, 450, [other]).y, w, h), 0);
  // Wybuch leci w prawo przez całą kolumnę: zostaje druga strona.
  const path = [1030, 1150, 1310].flatMap((x) => [250, 330, 440, 560, 650].map((y) => ({ x, y, r: 12 })));
  assert.equal(seat(940, 416, [], path).x, left.x);
});
