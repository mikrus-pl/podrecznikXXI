import type { Hand } from './tracker';

/** Zapis dłoni klatka po klatce: surowe punkty z modelu, bez obrazu z kamery. */
export interface HandFrame { id: number; side: string; score: number; img: number[][]; world: number[][] }
export interface Frame { t: number; main: number | null; hands: HandFrame[] }

const round = (v: number) => Math.round(v * 1e5) / 1e5;

/** Zapisuje dłonie widziane w tej klatce; zgubione na chwilę mają zostać dziurą, a nie powtórką. */
export function toFrame(hands: Hand[], t: number, main: number | null, now: number): Frame {
  return {
    t: Math.round(t), main,
    hands: hands.filter((h) => h.seenAt === now).map((h) => ({
      id: h.id, side: h.raw.side, score: round(h.raw.score),
      img: h.raw.img.map((p) => p.map(round)), world: h.raw.world.map((p) => p.map(round)),
    })),
  };
}

export const mainHand = (f: Frame): HandFrame | undefined => f.hands.find((h) => h.id === f.main);

/** Część dłoni wychodzi poza obraz. */
export const isCut = (h: HandFrame) => h.img.some(([x, y]) => x < 0 || x > 1 || y < 0 || y > 1);

/**
 * Wybiera dłoń, której dotyczy ćwiczenie: trzymaną najwyżej, bo ta na myszce albo na stole leży niżej.
 * Raz wybranej trzyma się także wtedy, gdy kamera zgubi ją na chwilę.
 */
export class MainHand {
  id: number | null = null;
  private lostAt = 0;
  update(hands: Hand[], now: number, locked: boolean) {
    if (hands.some((h) => h.id === this.id)) { this.lostAt = now; if (locked) return; }
    if (locked && this.id !== null && now - this.lostAt < 500) return;
    this.id = [...hands].sort((a, b) => a.pts[9].y - b.pts[9].y)[0]?.id ?? null;
  }
}
