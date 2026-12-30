import type { Profile } from '../core/profile';
import { bunchFeatures, bunchness, curls, HandReader, type Pose, type Shape, shapeOf, spreadOf } from '../core/recognize';
import { copyTuning, DEFAULT_TUNING, type Tuning } from '../core/tuning';
import { SCAN_STEPS, type Scan, type StepId } from './steps';

/**
 * Autokalibracja: szuka progów, przy których skan jednej osoby jest rozpoznawany najlepiej.
 * Trzy zasady:
 *   1. dopasowuje się program, nie człowiek: żaden wynik nie jest „źle zrobionym gestem”,
 *   2. zmiana progów musi się obronić na części skanu, której dopasowanie nie widziało,
 *   3. im dalej od wartości domyślnych, tym większy musi być zysk.
 */

/** Jeden ciąg klatek tej samej dłoni. */
interface Run { step: StepId; frames: { t: number; shape: Shape }[]; length: number; closed: boolean[] | null }

const quantile = (values: number[], q: number) => {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.round((s.length - 1) * q)] ?? NaN;
};
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const isGrip = (p: Pose) => p === 'pinch' || p === 'bunch';
const WANT: Record<StepId, Pose | 'cycle' | 'nothing'> = {
  loose: 'nothing', pinch: 'pinch', grab: 'cycle', bunch: 'bunch', fist: 'fist', point: 'point', stop: 'stop', scale: 'pinch',
};
/** Tyle po starcie ćwiczenia i po każdej zmianie nie oceniamy: człowiek i program potrzebują chwili. */
const SETTLE = 400, LATENCY = 140;

function median3(v: number[]) {
  return v.map((x, i) => { const a = v[Math.max(0, i - 1)], b = v[Math.min(v.length - 1, i + 1)]; return Math.max(Math.min(a, x), Math.min(Math.max(a, x), b)); });
}

/**
 * Kiedy palce były zwarte w ćwiczeniu „łap i puszczaj”. Granicę wyznaczają same dane: dzieli odstępy
 * na dwie najbardziej różne grupy. Zwraca null, gdy ruchu nie było.
 */
export function closedParts(gaps: number[], times: number[]): boolean[] | null {
  const g = median3(gaps);
  let best = 0, cut = NaN;
  const lo = quantile(g, 0.02), hi = quantile(g, 0.98);
  for (let i = 1; i < 40; i++) {
    const c = lo + ((hi - lo) * i) / 40;
    const a = g.filter((x) => x < c), b = g.filter((x) => x >= c);
    if (!a.length || !b.length) continue;
    const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;
    const between = a.length * b.length * (mean(a) - mean(b)) ** 2;
    if (between > best) { best = between; cut = c; }
  }
  const near = quantile(g.filter((x) => x < cut), 0.5), far = quantile(g.filter((x) => x >= cut), 0.5);
  if (!(far - near > 0.1)) return null;
  const closed = g.map((x) => x < cut);
  // Drgnięcia krótsze niż 100 ms nie są osobnym chwytem.
  for (let i = 0; i < closed.length;) {
    let j = i;
    while (j < closed.length && closed[j] === closed[i]) j++;
    if (i > 0 && j < closed.length && times[j] - times[i] < 100) closed.fill(!closed[i], i, j);
    i = j;
  }
  return closed;
}

function runsOf(scan: Scan): Run[] {
  const runs: Run[] = [];
  for (const step of SCAN_STEPS) {
    const frames = scan.steps[step.id];
    if (!frames?.length) continue;
    const by = new Map<number, Run['frames']>();
    for (const f of frames) for (const h of f.hands) {
      // W ćwiczeniach na jedną rękę druga mogła leżeć na stole; liczy się tylko ta właściwa.
      if (step.hands === 1 && step.id !== 'loose' && h.id !== f.main) continue;
      if (!by.has(h.id)) by.set(h.id, []);
      by.get(h.id)!.push({ t: f.t, shape: shapeOf(h.img, h.world, scan.aspect) });
    }
    for (const list of by.values()) {
      if (list.length < 20) continue;
      const run: Run = { step: step.id, frames: list, length: frames[frames.length - 1].t, closed: null };
      if (WANT[step.id] === 'cycle') {
        run.closed = closedParts(list.map((h) => h.shape.gaps[0]), list.map((h) => h.t));
        if (!run.closed) continue;
      }
      runs.push(run);
    }
  }
  return runs;
}

export interface Score { loss: number; accuracy: number; steps: Partial<Record<StepId, number>> }

/** Puszcza skan przez rozpoznawanie. `from` i `to` to ułamki czasu ćwiczenia, które liczą się do oceny. */
function measure(runs: Run[], tuning: Tuning, from = 0, to = 1): Score {
  const parts: Partial<Record<StepId, { good: number; all: number; loss: number; n: number }>> = {};
  for (const run of runs) {
    const want = WANT[run.step];
    const reader = new HandReader(tuning);
    let good = 0, all = 0, breaks = 0, grabs = 0, was: Pose = 'none', changed = -Infinity, expected = 0;
    run.frames.forEach((f, i) => {
      const pose = reader.read(f.shape, f.t);
      if (run.closed && i && run.closed[i] !== run.closed[i - 1]) changed = f.t;
      const counts = f.t >= Math.max(SETTLE, from * run.length) && f.t <= to * run.length;
      if (counts) {
        if (run.closed && i && run.closed[i] && !run.closed[i - 1]) expected++;
        if (isGrip(pose) && !isGrip(was)) grabs++;
        if (isGrip(was) && !isGrip(pose)) breaks++;
        if (f.t - changed > LATENCY) {
          all++;
          if (want === 'nothing') good += Number(!isGrip(pose));
          else if (want === 'cycle') good += Number(run.closed![i] ? pose === 'pinch' : !isGrip(pose));
          else good += Number(pose === want);
        }
      }
      was = pose;
    });
    if (!all) continue;
    const share = good / all;
    // Przypadkowy chwyt i zgubiony obiekt bolą bardziej, niż wynika z samego czasu, przez który trwały.
    const events = want === 'nothing' ? grabs * 0.2 : want === 'cycle' ? Math.abs(grabs - expected) * 0.15
      : isGrip(want) ? breaks * 0.12 : grabs * 0.15;
    const p = (parts[run.step] ??= { good: 0, all: 0, loss: 0, n: 0 });
    p.good += good; p.all += all; p.loss += 1 - share + events; p.n++;
  }
  const steps: Score['steps'] = {};
  let loss = 0, sum = 0;
  const list = Object.entries(parts) as [StepId, { good: number; all: number; loss: number; n: number }][];
  for (const [id, p] of list) {
    steps[id] = p.good / p.all;
    sum += p.good / p.all;
    loss += p.loss / p.n;
  }
  return { loss: loss / (list.length || 1), accuracy: sum / (list.length || 1), steps };
}

/** Ocena dowolnych ustawień na skanie; przydaje się w testach i w narzędziach. */
export const evaluate = (scan: Scan, tuning: Tuning): Score => measure(runsOf(scan), tuning);

type Samples = { step: StepId; at: number; gaps: number[]; curls: number[]; spread: number; closed: boolean | null }[];

function samplesOf(runs: Run[]): Samples {
  return runs.flatMap((run) => run.frames.flatMap((f, i) => {
    if (f.t < SETTLE) return [];
    const s = f.shape;
    return [{ step: run.step, at: f.t / run.length, gaps: s.gaps, curls: curls(s), spread: spreadOf(s), closed: run.closed?.[i] ?? null }];
  }));
}

/**
 * Granica między szczypnięciem a dziubkiem: regresja logistyczna przyciągana do wartości domyślnych.
 * Oceniamy ją wprost po dobrze podzielonych klatkach, bo przy złych progach łapania
 * wynik całego rozpoznawania nie drgnie, choćby podział był dużo lepszy.
 */
function fitBunch(samples: Samples, base: Tuning['bunch']): Tuning['bunch'] {
  const pinch = samples.filter((s) => s.step === 'pinch' || s.step === 'scale' || (s.step === 'grab' && s.closed));
  const bunch = samples.filter((s) => s.step === 'bunch');
  const wrong = (m: Tuning['bunch']) => pinch.filter((s) => bunchness(s.gaps, m) > 0).length / pinch.length
    + bunch.filter((s) => bunchness(s.gaps, m) <= 0).length / bunch.length;
  if (pinch.length < 30 || bunch.length < 30) return base;
  const x = [...pinch, ...bunch].map((s) => bunchFeatures(s.gaps));
  const y = [...pinch.map(() => 0), ...bunch.map(() => 1)];
  const weight = y.map((v) => 0.5 / (v ? bunch.length : pinch.length));
  const w = [...base.w], start = [...base.w, base.b];
  let b = base.b;
  for (let k = 0; k < 600; k++) {
    const g = [0, 0, 0, 0];
    x.forEach((f, i) => {
      const p = 1 / (1 + Math.exp(-(f[0] * w[0] + f[1] * w[1] + f[2] * w[2] + b)));
      const e = (p - y[i]) * weight[i];
      for (let j = 0; j < 3; j++) g[j] += e * f[j];
      g[3] += e;
    });
    for (let j = 0; j < 3; j++) w[j] -= 2.5 * (g[j] + 0.002 * (w[j] - start[j]));
    b -= 2.5 * (g[3] + 0.002 * (b - start[3]));
  }
  const found: Tuning['bunch'] = { w: w as [number, number, number], b };
  // Drobna poprawa podziału nie jest warta odchodzenia od sprawdzonych wag.
  return wrong(found) < wrong(base) - 0.08 ? found : base;
}

/** Pięść, wskazanie i „stop”: poszerza granice tylko tam, gdzie dłoń tej osoby się w nich nie mieści. */
function fitShape(samples: Samples, base: Tuning['shape']): Tuning['shape'] {
  const t = structuredClone(base);
  const of = (id: StepId, f: (s: Samples[number]) => number) => samples.filter((s) => s.step === id).map(f);
  const enough = (id: StepId) => samples.filter((s) => s.step === id).length >= 30;
  const average = (s: Samples[number]) => (s.curls[0] + s.curls[1] + s.curls[2] + s.curls[3]) / 4;
  const others = (s: Samples[number]) => Math.min(s.curls[1], s.curls[2], s.curls[3]);
  const lower = (was: number, seen: number, floor: number) => Math.max(floor, Math.min(was, seen));
  const raise = (was: number, seen: number, top: number) => Math.min(top, Math.max(was, seen));
  if (enough('fist')) {
    const low = quantile(of('fist', average), 0.05);
    t.fist.average = lower(t.fist.average, low - 0.12, 1.4);
    // Pięść nie może wejść w zakres, w którym ta sama osoba robi dziubek.
    if (enough('bunch')) {
      const high = quantile(of('bunch', average), 0.95);
      if (high > t.fist.average) t.fist.average = clamp((high + low) / 2, 1.4, Math.max(low - 0.05, 1.4));
    }
    t.fist.others = lower(t.fist.others, quantile(of('fist', others), 0.05) - 0.1, 1);
    t.fist.index = lower(t.fist.index, quantile(of('fist', (s) => s.curls[0]), 0.05) - 0.1, 1.1);
    t.fist.sure = lower(t.fist.sure, quantile(of('fist', (s) => s.curls[0]), 0.3), 1.8);
  }
  if (enough('point')) {
    t.point.index = raise(t.point.index, quantile(of('point', (s) => s.curls[0]), 0.95) + 0.1, 1.5);
    t.point.apart = lower(t.point.apart, quantile(of('point', (s) => others(s) - s.curls[0]), 0.05) - 0.1, 0.35);
  }
  if (enough('stop')) {
    const q = (i: number) => quantile(of('stop', (s) => s.curls[i]), 0.95) + 0.1;
    t.stop.index = raise(t.stop.index, q(0), 1.55);
    t.stop.middle = raise(t.stop.middle, q(1), 1.25);
    t.stop.ring = raise(t.stop.ring, q(2), 1.2);
    t.stop.little = raise(t.stop.little, q(3), 1.35);
    t.stop.gap = lower(t.stop.gap, quantile(of('stop', (s) => s.gaps[0]), 0.05) - 0.05, 0.36);
    t.stop.together = raise(t.stop.together, quantile(of('stop', (s) => s.spread), 0.95) + 0.03, 0.42);
  }
  return t;
}

/** Progi łapania, które warto dopasowywać, i zakres, z którego nie wychodzą. */
const KNOBS: [keyof Tuning['grip'], number, number][] = [
  ['closed', 0.2, 0.62], ['closedMean', 0.18, 0.5], ['touch', 0.1, 0.42], ['touchMean', 0.14, 0.44], ['open', 0.09, 0.34], ['drop', 0.06, 0.24],
  ['lost', 0.45, 0.95], ['turnIn', 0.05, 0.35], ['turn', 0.08, 0.5], ['edge', 0.08, 0.5], ['confirmMs', 20, 90], ['touchMs', 110, 320], ['followMs', 200, 650],
];
const FACTORS = [0.6, 0.72, 0.85, 1.18, 1.4, 1.7];
/** Cena oddalania się od wartości domyślnych. */
const LEASH = 0.012;

const pause = () => new Promise<void>((done) => setTimeout(done, 0));

async function fitGrip(runs: Run[], tuning: Tuning, from: number, to: number, onProgress: (done: number) => void): Promise<Tuning> {
  const t = copyTuning(tuning);
  const cost = () => measure(runs, t, from, to).loss
    + LEASH * KNOBS.reduce((s, [k]) => s + Math.log(t.grip[k] / DEFAULT_TUNING.grip[k]) ** 2, 0);
  let best = cost();
  const passes = 3;
  for (let pass = 0; pass < passes; pass++) {
    let changed = false;
    for (const [i, [k, lo, hi]] of KNOBS.entries()) {
      const was = t.grip[k];
      let keep = was;
      for (const f of FACTORS) {
        t.grip[k] = clamp(was * f, lo, hi);
        const c = cost();
        if (c < best - 1e-6) { best = c; keep = t.grip[k]; changed = true; }
      }
      t.grip[k] = keep;
      onProgress((pass + (i + 1) / KNOBS.length) / passes);
      await pause();
    }
    if (!changed) break;
  }
  return t;
}

/** Jak szeroko i szybko ta osoba zwykle rozsuwa ręce; gwałtowny ruch musi być wyraźnie większy. */
function fitMotion(scan: Scan, base: Tuning['motion']): Tuning['motion'] {
  const spans = (scan.steps.scale ?? []).filter((f) => f.hands.length === 2).map((f) => {
    const [p, q] = f.hands.map((h) => [(h.img[4][0] + h.img[8][0]) / 2, (h.img[4][1] + h.img[8][1]) / 2]);
    return { t: f.t, d: Math.hypot(p[0] - q[0], (p[1] - q[1]) / scan.aspect) };
  });
  if (spans.length < 60) return base;
  const wide = quantile(spans.map((s) => s.d), 0.98);
  let fast = 0;
  spans.forEach((a, i) => { for (let j = i + 1; j < spans.length && spans[j].t - a.t <= base.out.ms; j++) fast = Math.max(fast, spans[j].d - a.d); });
  const t = structuredClone(base);
  t.out.to = clamp(wide + 0.08, base.out.to, 0.8);
  t.out.by = clamp(fast + 0.06, base.out.by, 0.56);
  t.in.from = clamp(wide + 0.1, base.in.from, 0.82);
  return t;
}

export interface FitResult extends Profile {
  /** Co ostatecznie zmieniono względem ustawień domyślnych. */
  kept: 'default' | 'shapes' | 'all';
  steps: { before: Score['steps']; after: Score['steps'] };
}

export async function calibrate(scan: Scan, onProgress: (done: number) => void = () => {}): Promise<FitResult> {
  const runs = runsOf(scan);
  const samples = samplesOf(runs);
  const build = async (from: number, to: number, grip: boolean, report: (d: number) => void) => {
    const seen = samples.filter((s) => s.at >= from && s.at <= to);
    const t = copyTuning(DEFAULT_TUNING);
    const cost = (next: Partial<Tuning>) => measure(runs, { ...t, ...next }, from, to).loss;
    // Nowy podział wchodzi, jeśli nie psuje całości; nowe kształty muszą ją wyraźnie poprawić.
    const bunch = fitBunch(seen, t.bunch);
    if (cost({ bunch }) <= cost({}) + 1e-6) t.bunch = bunch;
    const shape = fitShape(seen, t.shape);
    if (cost({ shape }) < cost({}) - 1e-6) t.shape = shape;
    return grip ? fitGrip(runs, t, from, to, report) : t;
  };
  const before = measure(runs, DEFAULT_TUNING);
  let kept: FitResult['kept'] = 'default';
  let tuning = copyTuning(DEFAULT_TUNING);
  if (runs.length) {
    // Sprawdzian krzyżowy: uczymy na jednej połowie każdego ćwiczenia, oceniamy na drugiej, i odwrotnie.
    const trial = { default: 0, shapes: 0, all: 0 };
    for (const [i, [a, b, c, d]] of ([[0, 0.5, 0.5, 1], [0.5, 1, 0, 0.5]] as const).entries()) {
      const check = (t: Tuning) => measure(runs, t, c, d).loss / 2;
      trial.default += check(DEFAULT_TUNING);
      trial.shapes += check(await build(a, b, false, () => {}));
      trial.all += check(await build(a, b, true, (p) => onProgress((i + p) / 3)));
    }
    const full = { shapes: await build(0, 1, false, () => {}), all: await build(0, 1, true, (d) => onProgress((2 + d) / 3)) };
    const gain = { default: 0, shapes: before.loss - measure(runs, full.shapes).loss, all: before.loss - measure(runs, full.all).loss };
    /** Zysk potwierdzony na drugiej połowie albo duży na całości i bez śladu pogorszenia. */
    const better = (next: 'shapes' | 'all', now: FitResult['kept'], margin: number) =>
      trial[next] < trial[now] - margin || (gain[next] > gain[now] + 0.02 && trial[next] < trial[now] + 0.004);
    if (better('shapes', kept, 0.004)) kept = 'shapes';
    if (better('all', kept, 0.008)) kept = 'all';
    if (kept !== 'default') tuning = full[kept];
    // Ostatnie słowo ma cały skan: nowe progi nie mogą być gorsze od domyślnych.
    if (measure(runs, tuning).loss > before.loss) { kept = 'default'; tuning = copyTuning(DEFAULT_TUNING); }
  }
  tuning.motion = fitMotion(scan, tuning.motion);
  onProgress(1);
  const after = measure(runs, tuning);
  return {
    version: 1, createdAt: new Date().toISOString(), tuning, kept,
    accuracy: { before: before.accuracy, after: after.accuracy }, steps: { before: before.steps, after: after.steps },
  };
}
