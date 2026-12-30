import type { P3 } from '../core/smoothing';
import type { Hand } from '../core/tracker';

/** Ile czasu na zbliżenie dłoni oraz od i do jakiej odległości (w długościach dłoni). */
const JOIN = { ms: 1800, ready: 180, apart: 1.7, touch: 0.85, lost: 1.8 };
const palmLength = (h: Hand) => Math.max(20, Math.hypot(h.pts[9].x - h.pts[0].x, h.pts[9].y - h.pts[0].y));

/**
 * Dwie dłonie „stop”, potem złożenie ich razem jak do modlitwy.
 * Złożone dłonie zasłaniają się nawzajem i kamera zwykle gubi jedną z nich,
 * więc zniknięcie dłoni tuż przed zetknięciem też liczy się jako złożenie.
 */
export class PalmsTogether {
  private state: { since: number; seen: number; start: number; last: number } | null = null;

  get armed(): boolean { return this.state !== null; }
  clear() { this.state = null; }

  /** `pair` to dłonie, które właśnie się zbliżają; `joined` jest prawdą przez jedną klatkę. */
  update(hands: Hand[], now: number): { joined: boolean; pair: [P3, P3] | null } {
    const [a, b] = hands;
    const gap = a && b ? Math.hypot(a.pts[9].x - b.pts[9].x, a.pts[9].y - b.pts[9].y) / Math.max(palmLength(a), palmLength(b)) : null;
    const flat = gap !== null && [a, b].every((h) => h.pose === 'stop' || h.pose === 'palm');
    if (flat && gap > JOIN.apart) {
      this.state ??= { since: now, seen: now, start: gap, last: gap };
      this.state.seen = now;
      this.state.start = Math.max(this.state.start, gap);
    }
    const s = this.state;
    if (!s) return { joined: false, pair: null };
    if (now - s.seen > JOIN.ms) { this.state = null; return { joined: false, pair: null }; }
    if (gap !== null) s.last = gap;
    const close = gap !== null ? gap < JOIN.touch : s.last < JOIN.lost && s.last < s.start * 0.7;
    if (s.seen - s.since >= JOIN.ready && close) { this.state = null; return { joined: true, pair: null }; }
    return { joined: false, pair: gap === null ? null : [a.pts[9], b.pts[9]] };
  }
}
