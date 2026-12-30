import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calibrate, closedParts, evaluate } from '../src/calibration/fit';
import { HandScan, type StepView } from '../src/calibration/scan';
import { SCAN_STEPS, type Scan } from '../src/calibration/steps';
import { parseProfile } from '../src/core/profile';
import type { Hand } from '../src/core/tracker';
import { copyTuning, DEFAULT_TUNING } from '../src/core/tuning';
import { ASPECT, film, makeHand, noise, type Person, TYPICAL } from './hand';

/** Pełny skan wymyślonej osoby. */
function scanOf(person: Person, seed = 1): Scan {
  const r = noise(seed);
  const turn = (t: number) => 0.45 * Math.sin(t * 1.4);
  const one = (shape: Parameters<typeof makeHand>[0], s: number) => film(s, (t) => [makeHand(shape, r, person, { turn: turn(t), x: 0.4 + 0.1 * Math.sin(t) })]);
  return {
    aspect: ASPECT,
    steps: {
      loose: film(5, (t) => [makeHand('loose', r, person, { turn: turn(t), x: 0.4 + 0.15 * Math.sin(t * 2) })]),
      pinch: one('pinch', 4), bunch: one('bunch', 4), fist: one('fist', 3), point: one('point', 3),
      grab: film(6, (t) => [makeHand(t % 1.2 < 0.6 ? 'open' : 'pinch', r, person)]),
      stop: film(3, () => [makeHand('stop', r, person, { x: 0.3 }), makeHand('stop', r, person, { x: 0.7, id: 2 })]),
      scale: film(5, (t) => { const d = 0.2 + 0.1 * Math.sin(t * 2.5); return [makeHand('pinch', r, person, { x: 0.5 - d }), makeHand('pinch', r, person, { x: 0.5 + d, id: 2 })]; }),
    },
  };
}

test('typowa osoba jest rozpoznawana dobrze już bez dopasowania i dopasowanie jej nie psuje', async () => {
  const fit = await calibrate(scanOf(TYPICAL));
  assert.ok(fit.accuracy.before > 0.95, `przed ${fit.accuracy.before}`);
  assert.ok(fit.accuracy.after >= fit.accuracy.before - 1e-9);
});

test('osoba, której palce nie stykają się w obrazie, zyskuje także na nagraniu spoza skanu', async () => {
  const person = { gap: 0.2, fist: 0.72 };
  const fit = await calibrate(scanOf(person, 1));
  const other = scanOf(person, 77);
  const before = evaluate(other, DEFAULT_TUNING).accuracy, after = evaluate(other, fit.tuning).accuracy;
  assert.ok(before < 0.85, `przed ${before}`);
  assert.ok(after > 0.93, `po ${after}`);
});

test('dopasowanie nie zaczyna łapać luźnej dłoni', async () => {
  for (const gap of [0, 0.12, 0.2]) {
    const fit = await calibrate(scanOf({ gap, fist: 1 }));
    assert.ok(evaluate(scanOf({ gap, fist: 1 }, 5), fit.tuning).steps.loose! > 0.98, `gap ${gap}`);
  }
});

test('pominięte ćwiczenia i pusty skan zostawiają ustawienia domyślne', async () => {
  const empty = await calibrate({ aspect: ASPECT, steps: {} });
  assert.deepEqual(empty.tuning, DEFAULT_TUNING);
  const { pinch } = scanOf(TYPICAL).steps;
  assert.ok((await calibrate({ aspect: ASPECT, steps: { pinch } })).accuracy.after > 0.9);
});

test('granice gwałtownych ruchów leżą powyżej zwykłego rozsuwania rąk', async () => {
  const r = noise(4), scan = scanOf(TYPICAL);
  scan.steps.scale = film(5, (t) => { const d = 0.05 + 0.32 * (0.5 + 0.5 * Math.sin(t * 2)); return [makeHand('pinch', r, TYPICAL, { x: 0.5 - d }), makeHand('pinch', r, TYPICAL, { x: 0.5 + d, id: 2 })]; });
  const { motion } = (await calibrate(scan)).tuning;
  assert.ok(motion.out.to > 0.74 && motion.out.to <= 0.8);
  assert.ok(motion.in.from >= motion.out.to);
});

test('wykrywa rytm łapania z samych danych', () => {
  const times = Array.from({ length: 300 }, (_, i) => i * 16);
  const closed = closedParts(times.map((t) => (t % 1000 < 500 ? 0.5 : 0.2)), times)!;
  assert.equal(closed.filter((c, i) => c && !closed[i - 1]).length, 5);
  assert.equal(closedParts(times.map(() => 0.4), times), null, 'bez ruchu nie ma rytmu');
});

/**
 * Prowadzi skan tak, jak robi to ekran; `see` mówi, co widzi kamera, a `press` naciska przyciski.
 * Domyślna osoba czyta każde polecenie 5 sekund i ogląda każde nagranie.
 */
async function guided(
  see: (step: string, t: number, tries: number, phase: string) => ReturnType<typeof makeHand>[],
  press = (scan: HandScan, v: StepView, t: number, now: number) => { if ((v.phase === 'read' || v.phase === 'review') && t > 5) scan.go(now); },
  limit = 60 * 240,
) {
  let result: unknown = null;
  const scan = new HandScan((r) => { result = r; });
  const notes = new Set<string>(), tries: Record<string, number> = {}, phases: string[] = [];
  let now = 1000, frame = 0, key = '', since = 0;
  scan.start();
  for (let i = 0; i < limit && scan.view && 'step' in scan.view; i++) {
    now += 1000 / 60;
    const v = scan.view;
    if (`${v.index}${v.phase}` !== key) {
      if (v.phase === 'record') tries[v.step.id] = (tries[v.step.id] ?? 0) + 1;
      phases.push(`${v.step.id} ${v.phase}`);
      key = `${v.index}${v.phase}`; since = now;
    }
    const t = (now - since) / 1000;
    const hands = see(v.step.id, t, tries[v.step.id] ?? 0, v.phase).map((h) => ({
      id: h.id, raw: h, seenAt: now, pts: h.img.map(([x, y, z]) => ({ x: x * 1280, y: y * 720, z })),
    }) as unknown as Hand);
    scan.update(hands, ++frame, ASPECT, now);
    if (scan.view && 'note' in scan.view) notes.add(scan.view.note);
    // Naciska dopiero to, co było na ekranie, zanim przyszła klatka.
    if (key === `${v.index}${v.phase}`) press(scan, v, t, now);
  }
  for (let i = 0; i < 400 && !result && (!scan.view || !('step' in scan.view)); i++) await new Promise((r) => setTimeout(r, 10));
  return { result: result as Awaited<ReturnType<typeof calibrate>> | null, notes, tries, phases, scan };
}
const r = noise(9);
const normal = (step: string, t: number) => {
  const shape = step === 'grab' ? (t % 1.2 < 0.6 ? 'open' : 'pinch') : step === 'scale' ? 'pinch' : step as 'pinch';
  const two = step === 'stop' || step === 'scale';
  return two ? [makeHand(shape, r, TYPICAL, { x: 0.3 }), makeHand(shape, r, TYPICAL, { x: 0.7, id: 2 })] : [makeHand(shape, r)];
};

test('bez znaku nic się nie nagrywa, choćby dłonie były w kadrze przez dwie minuty', async () => {
  const { phases } = await guided(normal, () => {}, 60 * 120);
  assert.deepEqual(phases, ['loose read']);
});

test('każde ćwiczenie: polecenie, odliczanie, nagranie, podgląd', async () => {
  const { result, tries, phases } = await guided(normal);
  assert.deepEqual(Object.keys(tries), SCAN_STEPS.map((s) => s.id));
  assert.deepEqual(phases, SCAN_STEPS.flatMap((s) => ['read', 'ready', 'record', 'review'].map((p) => `${s.id} ${p}`)));
  assert.ok(result && result.accuracy.after > 0.95);
});

test('nagranie przyjęte dopiero po podglądzie; powtórka zastępuje złe', async () => {
  // Pierwsza próba dziubka to pomyłka: ktoś pokazał pięść i sam to zauważył na podglądzie.
  const { result, tries } = await guided(
    (step, t, n) => (step === 'bunch' && n === 1 ? [makeHand('fist', r)] : normal(step, t)),
    (scan, v, t, now) => {
      if (t < 1) return;
      if (v.phase === 'review' && v.step.id === 'bunch' && v.frames[0].hands[0] && !redone) { redone = true; scan.again(now); } else if (v.phase === 'read' || v.phase === 'review') scan.go(now);
    },
  );
  assert.equal(tries.bunch, 2);
  assert.ok(result!.steps.after.bunch! > 0.9);
});
let redone = false;

test('odliczanie czeka na dłonie, a zatrzymanie wraca do polecenia', async () => {
  const { phases } = await guided((_, __, ___, phase) => (phase === 'ready' ? [] : normal('loose', 0)), undefined, 60 * 60);
  assert.deepEqual(phases, ['loose read', 'loose ready']);
  const scan = new HandScan(() => {});
  scan.start(); scan.go(0); assert.ok(scan.taking);
  scan.back(); assert.equal((scan.view as StepView).phase, 'read');
});

test('gdy kamera zgubiła dłoń, nagrania nie da się przyjąć, a pominięcie zostawia ustawienia domyślne', async () => {
  const { result, tries } = await guided(
    (step, t, _, phase) => (step === 'bunch' && phase === 'record' && t % 6 > 1 ? [] : normal(step, t)),
    (scan, v, t, now) => {
      if (t < 1) return;
      if (v.phase === 'review' && !v.usable && tries2++ > 0) scan.skip(); else if (v.phase === 'read' || v.phase === 'review') scan.go(now);
    },
  );
  assert.equal(tries.bunch, 2);
  assert.equal(result!.steps.after.bunch, undefined, 'dziurawe nagranie nie psuje dopasowania');
});
let tries2 = 0;

test('mierzy rękę trzymaną wyżej, a nie tę leżącą na myszce', async () => {
  const { result } = await guided((step, t) => {
    const hands = normal(step, t);
    return hands.length === 1 && step !== 'loose' ? [makeHand('loose', r, TYPICAL, { id: 9, y: 0.85, x: 0.8 }), ...hands] : hands;
  });
  assert.ok(result!.accuracy.after > 0.95);
});

test('profil przetrwa zapis, a uszkodzony plik nie zepsuje progów', () => {
  const tuning = copyTuning(DEFAULT_TUNING);
  tuning.grip.closed = 0.44;
  const p = { version: 1 as const, createdAt: '2026-12-30T00:00:00.000Z', tuning, accuracy: { before: 0.7, after: 0.95 } };
  assert.deepEqual(parseProfile(JSON.parse(JSON.stringify(p))), p);
  assert.equal(parseProfile({ hello: 1 }), null);
  assert.equal(parseProfile(null), null);
  const broken = parseProfile({ version: 1, tuning: { grip: { closed: 'x', open: 9999, drop: null } } })!;
  assert.deepEqual(broken.tuning, DEFAULT_TUNING);
});
