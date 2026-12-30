import type { Frame, HandFrame } from '../src/core/frames';

/**
 * Sztuczna dłoń: 21 punktów złożonych z palców o znanych zgięciach. Dzięki niej rozpoznawanie
 * i kalibrację można sprawdzać bez nagrań prawdziwych osób.
 */
export type Shape = 'pinch' | 'bunch' | 'fist' | 'point' | 'stop' | 'loose' | 'open';
/** Cechy osoby: o ile kciuk nie dochodzi do palców (w długościach dłoni) i jak mocno zaciska pięść. */
export interface Person { gap: number; fist: number }
export const TYPICAL: Person = { gap: 0, fist: 1 };

/** Zgięcia nasady i dwóch dalszych kostek oraz odchylenie na boki, dla palców od wskazującego. */
const POSES: Record<Shape, { bend: [number, number][]; fan: number[]; gap: number }> = {
  pinch: { bend: [[0.75, 1.2], [0.3, 0.9], [0.2, 0.7], [0.2, 0.9]], fan: [-0.1, 0, 0.15, 0.3], gap: 0.09 },
  open: { bend: [[0.3, 0.8], [0.25, 0.7], [0.2, 0.6], [0.2, 0.7]], fan: [-0.1, 0, 0.15, 0.3], gap: 0.55 },
  bunch: { bend: [[0.75, 1.2], [0.75, 1.25], [0.75, 1.2], [0.6, 1]], fan: [0.17, 0, -0.17, -0.42], gap: 0.16 },
  fist: { bend: [[1.5, 2.7], [1.5, 3], [1.5, 2.8], [1.5, 2.8]], fan: [0, 0, 0, 0], gap: 0.34 },
  point: { bend: [[0.1, 0.5], [1.4, 2.5], [1.4, 2.3], [1.4, 2.4]], fan: [-0.05, 0, 0, 0], gap: 0.85 },
  stop: { bend: [[0.1, 0.6], [0.1, 0.45], [0.1, 0.4], [0.1, 0.5]], fan: [0.03, 0, -0.03, -0.05], gap: 0.75 },
  loose: { bend: [[0.4, 1.1], [0.4, 1], [0.4, 1], [0.4, 1]], fan: [-0.05, 0, 0.06, 0.12], gap: 0.6 },
};
const ROOT = [[-0.3, -0.93], [0, -1], [0.24, -0.93], [0.44, -0.8]];
const BONE = [[0.46, 0.27, 0.21], [0.52, 0.31, 0.22], [0.48, 0.29, 0.22], [0.37, 0.21, 0.2]];

/** Dłoń w przestrzeni, w długościach śródręcza; y w dół, wnętrze dłoni w stronę kamery (−z). */
function skeleton(shape: Shape, person: Person, squeeze: number): number[][] {
  const pose = POSES[shape];
  const p: number[][] = Array.from({ length: 21 }, () => [0, 0, 0]);
  ROOT.forEach(([x, y], f) => {
    let at = [x, y, 0], bend = pose.bend[f][0];
    p[5 + f * 4] = at;
    const [, far] = pose.bend[f];
    const curl = shape === 'fist' ? far * person.fist : far;
    BONE[f].forEach((l, k) => {
      if (k) bend += curl / 2;
      const flat = Math.cos(bend) * l;
      at = [at[0] + Math.sin(pose.fan[f]) * flat, at[1] - Math.cos(pose.fan[f]) * flat, at[2] - Math.sin(bend) * l];
      p[6 + f * 4 + k] = at;
    });
  });
  const near = [8, 12, 16].map((i) => p[i]);
  // Kciuk celuje w wskazujący, a w dziubku w środek wszystkich czubków.
  const goal = shape === 'bunch' ? [0, 1, 2].map((a) => near.reduce((s, v) => s + v[a], 0) / 3) : p[8];
  const gap = pose.gap * squeeze + person.gap;
  p[1] = [-0.25, -0.2, 0];
  p[4] = [goal[0] - gap * 0.75, goal[1] + gap * 0.66, goal[2]];
  p[2] = [p[1][0] - 0.16, p[1][1] - 0.22, -0.05];
  p[3] = [(p[2][0] + p[4][0]) / 2 - 0.08, (p[2][1] + p[4][1]) / 2, (p[2][2] + p[4][2]) / 2];
  return p;
}

/** Powtarzalny szum, żeby testy zawsze dawały ten sam wynik. */
export function noise(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296 - 0.5;
  };
}

export interface Placing { x?: number; y?: number; size?: number; turn?: number; id?: number; squeeze?: number }
export const ASPECT = 16 / 9;

export function makeHand(shape: Shape, r: () => number, person = TYPICAL, { x = 0.5, y = 0.5, size = 0.2, turn = 0, id = 1, squeeze = 1 }: Placing = {}): HandFrame {
  const c = Math.cos(turn), s = Math.sin(turn);
  const spun = skeleton(shape, person, squeeze).map(([a, b, d]) => [a * c + d * s, b, -a * s + d * c]);
  const j = (k: number) => r() * k;
  return {
    id, side: id === 1 ? 'Left' : 'Right', score: 0.95,
    img: spun.map(([a, b, d]) => [x + (a * size + j(0.0012)) / ASPECT, y + (b + 0.5) * size + j(0.0012), (d * size) / ASPECT]),
    world: spun.map(([a, b, d]) => [a * 0.09 + j(0.0008), b * 0.09 + j(0.0008), d * 0.09 + j(0.0012)]),
  };
}

/** Ciąg klatek 60 razy na sekundę; `at` mówi, jakie dłonie są w danej chwili. */
export function film(seconds: number, at: (t: number) => HandFrame[]): Frame[] {
  return Array.from({ length: Math.round(seconds * 60) }, (_, i) => {
    const t = (i * 1000) / 60;
    const hands = at(t / 1000);
    return { t: Math.round(t), main: hands[0]?.id ?? null, hands };
  });
}
