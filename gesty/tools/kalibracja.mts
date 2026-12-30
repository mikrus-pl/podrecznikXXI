/**
 * Próba autokalibracji na nagraniach z samples/: raz na dłoniach takich, jakie są, i raz na dłoniach
 * innych „osób”, które udajemy, przesuwając czubki palców. Wynik liczymy na nagraniach spoza skanu.
 */
import fs from 'node:fs';
import { calibrate, evaluate } from '../src/calibration/fit';
import type { Scan, StepId } from '../src/calibration/steps';
import type { Frame } from '../src/core/frames';
import { DEFAULT_TUNING } from '../src/core/tuning';

const dir = new URL('../samples/', import.meta.url);
const files = fs.readdirSync(dir).sort();
const take = (prefix: string, n = 0) => {
  const found = files.filter((f) => f.startsWith(prefix) && /-20\d\d-\d\d-\d\dt/.test(f))[n];
  return found ? JSON.parse(fs.readFileSync(new URL(found, dir), 'utf8')) as { aspect: number; frames: Frame[] } : null;
};
const only = (frames: Frame[], side: string): Frame[] => frames.map((f) => {
  const hands = f.hands.filter((h) => h.side === side);
  return { ...f, hands, main: hands[0]?.id ?? null };
});

type Person = { name: string; gap: number; stiff: number };
/** Kciuk nie dochodzi do palców o `gap` długości dłoni, a palce zginają się słabiej o ułamek `stiff`. */
function as(p: Person, frames: Frame[], aspect: number): Frame[] {
  if (!p.gap && !p.stiff) return frames;
  return frames.map((f) => ({
    ...f, hands: f.hands.map((h) => {
      const img = h.img.map((v) => [...v]), world = h.world.map((v) => [...v]);
      const palm = Math.hypot((img[0][0] - img[9][0]) * aspect, img[0][1] - img[9][1], (img[0][2] - img[9][2]) * aspect);
      const dx = (img[4][0] - img[8][0]) * aspect, dy = img[4][1] - img[8][1], d = Math.hypot(dx, dy);
      const ux = d > 0.02 * palm ? dx / d : 0.7, uy = d > 0.02 * palm ? dy / d : 0.7;
      img[4][0] += (ux * p.gap * palm) / aspect;
      img[4][1] += uy * p.gap * palm;
      if (p.stiff) for (const m of [5, 9, 13, 17]) for (const k of [2, 3]) for (let a = 0; a < 3; a++) {
        const straight = world[m][a] + (world[m + 1][a] - world[m][a]) * (k === 2 ? 1.6 : 2.1);
        world[m + k][a] += (straight - world[m + k][a]) * p.stiff;
      }
      return { ...h, img, world };
    }),
  }));
}

const PEOPLE: Person[] = [
  { name: 'właściciel', gap: 0, stiff: 0 }, { name: 'grubsze palce', gap: 0.14, stiff: 0 },
  { name: 'sztywniejsze palce', gap: 0.06, stiff: 0.22 }, { name: 'jedno i drugie', gap: 0.2, stiff: 0.15 },
];
const SCAN: [StepId, string, number, string?][] = [
  ['loose', 'luzna-dlon', 0], ['pinch', 'szczypniecie', 0, 'Left'], ['grab', 'lapanie', 0], ['bunch', 'dziubek', 0], ['fist', 'piesc', 0],
  ['point', 'wskazanie', 0], ['stop', 'szczypniecie-i-stop', 0, 'Right'], ['scale', 'dwa-szczypniecia', 0],
];
/** Nagrania, których skan nie widział. */
const OTHER: [StepId, string, number, string][] = [
  ['bunch', 'dwa-dziubki', 0, 'Left'], ['bunch', 'dwa-dziubki', 0, 'Right'], ['bunch', 'gwozdzik', 0, 'Right'], ['pinch', 'gwozdzik', 0, 'Left'],
  ['pinch', 'szczypniecie-i-stop', 0, 'Left'], ['pinch', 'butelka-bok', 0, 'Right'], ['loose', 'butelka-bok', 0, 'Left'], ['loose', 'butelka-pion', 0, 'Left'],
];
const percent = (n: number) => `${Math.round(n * 100)}%`.padStart(4);
for (const p of PEOPLE) {
  const scan: Scan = { aspect: 16 / 9, steps: {} };
  for (const [id, name, n, side] of SCAN) {
    const t = take(name, n);
    if (!t) continue;
    scan.aspect = t.aspect;
    scan.steps[id] = as(p, side ? only(t.frames, side) : t.frames, t.aspect);
  }
  const t0 = performance.now();
  const fit = await calibrate(scan);
  const ms = Math.round(performance.now() - t0);
  const outside = (tuning: typeof DEFAULT_TUNING) => {
    const scores = OTHER.flatMap(([id, name, n, side]) => {
      const t = take(name, n);
      return t ? [evaluate({ aspect: t.aspect, steps: { [id]: as(p, only(t.frames, side), t.aspect) } }, tuning).accuracy] : [];
    });
    return scores.reduce((a, b) => a + b, 0) / scores.length;
  };
  console.log(`${p.name.padEnd(20)} skan ${percent(fit.accuracy.before)} -> ${percent(fit.accuracy.after)} | poza skanem ${percent(outside(DEFAULT_TUNING))} -> ${percent(outside(fit.tuning))} | zmieniono: ${fit.kept}, ${ms} ms`);
  console.log('   ', Object.keys(fit.steps.after).map((k) => `${k} ${percent(fit.steps.before[k as StepId]!)}→${percent(fit.steps.after[k as StepId]!).trim()}`).join('  '));
}
