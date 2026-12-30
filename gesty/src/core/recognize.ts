import { DEFAULT_TUNING, type Tuning } from './tuning';

/**
 * Rozpoznawanie pozy dłoni w trzech krokach, ustalonych na nagraniach z nagrywarki:
 *   1. czy palce są zaciśnięte: ruch czubków względem kciuka, nie sztywny próg,
 *   2. jeśli tak, szczypnięcie czy dziubek: odstęp trzech palców od kciuka,
 *   3. jeśli nie, co robi otwarta dłoń: zgięcia wszystkich kostek i rozstaw palców.
 */
export type Pose = 'none' | 'pinch' | 'bunch' | 'point' | 'stop' | 'palm' | 'fist';
export type Points = number[][];

export interface Shape {
  /** Odstęp kciuka od wskazującego, środkowego i serdecznego, jak widać go w obrazie. */
  gaps: [number, number, number];
  /** Zgięcia 15 kostek w radianach, po trzy na palec od kciuka. */
  bends: number[];
  /** Odstępy między czubkami sąsiednich palców. */
  spread: [number, number, number];
  /** Kierunek, w który patrzy wnętrze dłoni. */
  facing: number[];
}

const sub = (a: number[], b: number[]) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (v: number[]) => Math.hypot(v[0], v[1], v[2]);
const FINGERS = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [0, 9, 10, 11, 12], [0, 13, 14, 15, 16], [0, 17, 18, 19, 20]];

export function shapeOf(img: Points, world: Points, aspect: number): Shape {
  const p = img.map(([x, y, z]) => [x * aspect, y, z * aspect]);
  const palm = len(sub(p[9], p[0])) || 1;
  const gap = (k: number) => Math.hypot(p[4][0] - p[k][0], p[4][1] - p[k][1]) / palm;
  const real = len(sub(world[9], world[0])) || 1;
  const apart = (a: number, b: number) => len(sub(world[a], world[b])) / real;
  const bends = FINGERS.flatMap((f) => [0, 1, 2].map((i) => {
    const u = sub(world[f[i + 1]], world[f[i]]), v = sub(world[f[i + 2]], world[f[i + 1]]);
    const c = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (len(u) * len(v) || 1);
    return Math.acos(Math.max(-1, Math.min(1, c)));
  }));
  const a = sub(world[5], world[0]), c = sub(world[17], world[0]);
  const n = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
  const facing = n.map((v) => v / (len(n) || 1));
  return { facing, gaps: [gap(8), gap(12), gap(16)], bends, spread: [apart(8, 12), apart(12, 16), apart(16, 20)] };
}

/** Cechy, po których odróżniamy dziubek od szczypnięcia; małe odstępy rozciąga logarytm. */
export const bunchFeatures = (gaps: number[]) => gaps.map((g) => Math.log(g + 0.05));
/** Powyżej zera: dziubek, poniżej: szczypnięcie. */
export const bunchness = (gaps: number[], m: Tuning['bunch']) => bunchFeatures(gaps).reduce((s, x, i) => s + m.w[i] * x, m.b);

/** Jak bardzo palec jest zgięty łącznie w dwóch dalszych kostkach. */
const curl = (s: Shape, finger: number) => s.bends[finger * 3 + 1] + s.bends[finger * 3 + 2];

export const curls = (s: Shape) => [1, 2, 3, 4].map((f) => curl(s, f));

/**
 * Pięść: wszystkie palce mocno zgięte. W dziubku są tylko lekko ugięte, a przy szczypnięciu
 * z podwiniętymi palcami wskazujący zostaje prostszy i styka się z kciukiem.
 */
export function isFist(s: Shape, t: Tuning = DEFAULT_TUNING): boolean {
  const c = curls(s), f = t.shape.fist;
  const average = (c[0] + c[1] + c[2] + c[3]) / 4;
  return average > f.average && Math.min(c[1], c[2], c[3]) > f.others && (c[0] > f.sure || (c[0] > f.index && s.gaps[0] > f.gap));
}

export const spreadOf = (s: Shape) => (s.spread[0] + s.spread[1] + s.spread[2]) / 3;

/** Rozcapierzona, lekko zgięta dłoń, jakby trzymała butelkę. Sama w sobie podobna do luźnej, liczy się tylko obok szczypnięcia. */
export function isCup(s: Shape, t: Tuning = DEFAULT_TUNING): boolean {
  const c = curls(s);
  return s.gaps[0] > 0.42 && spreadOf(s) > 0.2 && (c[0] + c[1] + c[2] + c[3]) / 4 < 1.9 && !isFist(s, t);
}

export function openPose(s: Shape, t: Tuning = DEFAULT_TUNING): Pose {
  if (isFist(s, t)) return 'fist';
  const c = curls(s);
  const { point, stop } = t.shape;
  if (c[0] < point.index && c.slice(1).every((v) => v > c[0] + point.apart)) return 'point';
  // „Stop” jest regułą, a nie wzorcem z nagrania: ma działać tak samo dla obu rąk.
  if (c[0] < stop.index && c[1] < stop.middle && c[2] < stop.ring && c[3] < stop.little && s.gaps[0] > stop.gap) {
    const wide = spreadOf(s);
    if (wide < stop.together) return 'stop';
    if (wide > stop.together + 0.03) return 'palm';
  }
  return 'none';
}

const clamp = (v: number) => Math.max(-4, Math.min(4, v));
const median = (a: number, b: number, c: number) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), c));

export class HandReader {
  pose: Pose = 'none';
  since = 0;
  shape: Shape | null = null;
  private last: number[][] = [];
  private trail: { t: number; index: number; mean: number; facing: number[] }[] = [];
  private held: { index: number; mean: number } | null = null;
  /** Przewaga dziubka (dodatnia) albo szczypnięcia (ujemna), wygładzona w czasie. */
  private lean = 0;
  private fistAt = 0;
  private closingAt = 0;
  private touchAt = 0;
  private openAt = 0;
  private next: Pose = 'none';
  private nextAt = 0;
  private prev = 0;

  constructor(private tuning: Tuning = DEFAULT_TUNING) {}

  push(img: Points, world: Points, aspect: number, now: number): Pose {
    return this.read(shapeOf(img, world, aspect), now);
  }

  /** To samo dla już policzonego kształtu; kalibracja puszcza te same klatki setki razy. */
  read(s: Shape, now: number): Pose {
    this.shape = s;
    // Mediana z trzech klatek usuwa pojedyncze skoki pomiaru.
    this.last = [...this.last.slice(-2), s.gaps];
    const g = this.last.length < 3 ? s.gaps : s.gaps.map((_, i) => median(this.last[0][i], this.last[1][i], this.last[2][i]));
    const index = g[0], mean = (g[0] + g[1] + g[2]) / 3;
    const dt = Math.min(100, now - this.prev);
    this.prev = now;
    this.trail = [...this.trail.filter((q) => now - q.t <= this.tuning.grip.lookback), { t: now, index, mean, facing: s.facing }];

    if (this.held) this.hold(g, index, mean, dt, now);
    else this.wait(g, index, mean, now, s);
    return this.pose;
  }

  private set(p: Pose, now: number) {
    if (p !== this.pose) { this.pose = p; this.since = now; }
  }

  /** O ile radianów dłoń obróciła się w ostatnich `ms`. */
  private turned(ms: number, now: number): number {
    const a = this.trail.find((q) => now - q.t <= ms)!.facing, b = this.shape!.facing;
    return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  }

  /** 0 = wnętrze lub wierzch dłoni do kamery, 1 = kant dłoni do kamery. */
  private edgeOn(): number {
    return Math.max(0, 1 - Math.abs(this.shape!.facing[2]) / 0.6);
  }

  private wait(g: number[], index: number, mean: number, now: number, s: Shape) {
    const wasIndex = Math.max(...this.trail.map((q) => q.index));
    const wasMean = Math.max(...this.trail.map((q) => q.mean));
    const need = this.tuning.grip.drop + this.tuning.grip.turnIn * this.turned(this.tuning.grip.lookback, now);
    const closed = (index < this.tuning.grip.closed && wasIndex - index > need) || (mean < this.tuning.grip.closedMean && wasMean - mean > need);
    const fist = isFist(s, this.tuning);
    this.closingAt = closed && !fist ? this.closingAt || now : 0;
    this.touchAt = (index < this.tuning.grip.touch || mean < this.tuning.grip.touchMean) && !fist ? this.touchAt || now : 0;
    const ready = (this.closingAt && now - this.closingAt >= this.tuning.grip.confirmMs) || (this.touchAt && now - this.touchAt >= this.tuning.grip.touchMs);
    if (ready) {
      this.held = { index, mean };
      this.lean = clamp(bunchness(g, this.tuning.bunch));
      this.closingAt = this.touchAt = this.openAt = this.fistAt = 0;
      this.set(this.lean > 0 ? 'bunch' : 'pinch', now);
      return;
    }
    const raw = openPose(s, this.tuning);
    if (raw === this.pose) { this.next = raw; return; }
    if (raw !== this.next) { this.next = raw; this.nextAt = now; }
    if (now - this.nextAt >= 90) this.set(raw, now);
  }

  private hold(g: number[], index: number, mean: number, dt: number, now: number) {
    const h = this.held!;
    // Przy otwieraniu oddala się nie tylko wskazujący, ale i reszta palców; przy obrocie dłoni zwykle nie.
    const away = index - h.index < 0.06 ? 0 : (index - h.index) * 0.6 + Math.max(0, mean - h.mean) * 0.9;
    // Szczypnięcie z podwiniętymi palcami bywa podobne do pięści, więc przerywa ona tylko dziubek.
    this.fistAt = this.pose === 'bunch' && isFist(this.shape!, this.tuning) ? this.fistAt || now : 0;
    this.openAt = away > this.tuning.grip.open + this.tuning.grip.turn * this.turned(200, now) + this.tuning.grip.edge * this.edgeOn() ? this.openAt || now : 0;
    if ((this.openAt && now - this.openAt >= this.tuning.grip.openMs) || (this.fistAt && now - this.fistAt >= this.tuning.grip.fistMs) || Math.min(index, mean) > this.tuning.grip.lost) {
      this.held = null;
      this.trail = this.trail.slice(-1);
      this.next = 'none';
      this.nextAt = now;
      this.set('none', now);
      return;
    }
    const k = 1 - Math.exp(-dt / this.tuning.grip.followMs);
    // Mocniejsze zaciśnięcie przyjmujemy od razu, rozluźnienie powoli.
    h.index += (index - h.index) * (index < h.index ? 0.5 : k);
    h.mean += (mean - h.mean) * (mean < h.mean ? 0.5 : k);
    // Wskazujący nadal przy kciuku, a reszta palców dochodzi albo odchodzi: zmiana chwytu bez puszczania.
    this.lean += (clamp(bunchness(g, this.tuning.bunch)) - this.lean) * (1 - Math.exp(-dt / this.tuning.grip.switchMs));
    const other = this.pose === 'pinch' ? this.lean > this.tuning.grip.switchAt : this.lean < -this.tuning.grip.switchAt;
    if (other) {
      this.held = { index, mean };
      this.set(this.pose === 'pinch' ? 'bunch' : 'pinch', now);
    }
  }
}
