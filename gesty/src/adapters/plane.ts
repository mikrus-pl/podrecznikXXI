import type { Hand } from '../core/tracker';
import { PalmsTogether } from './palms';

/**
 * Gesty dla płaskiego widoku: mapy, tablicy, diagramu. Bez trójwymiaru i bez wiedzy o tym, co jest na mapie.
 *   szczypnięcie na elemencie    przeciąganie; krótkie, bez ruchu = wybór
 *   szczypnięcie w pustce        przesuwanie mapy
 *   dwa szczypnięcia             przybliżanie i przesuwanie, dokładnie pod palcami
 *   wskazanie, przytrzymanie     otwarcie elementu
 *   dwa „stop” i złożenie dłoni  cofnięcie
 * Współrzędne są w tych samych pikselach, w których `HandTracker.update` dostał prostokąt obrazu.
 */
export interface PlaneTarget {
  /** Identyfikator elementu pod punktem albo null. */
  hit(x: number, y: number): string | null;
  hover?(id: string | null): void;
  select?(id: string | null): void;
  open?(id: string): void;
  back?(): void;
  dragStart?(id: string): void;
  drag?(id: string, dx: number, dy: number): void;
  dragEnd?(id: string): void;
  pan?(dx: number, dy: number): void;
  /** Skala względem poprzedniej klatki i punkt, który ma zostać w miejscu. */
  zoom?(factor: number, x: number, y: number): void;
}

const DWELL = 900, TAP_MS = 350, TAP_PX = 14, MIN_AGE = 150;
const pinchPoint = (h: Hand) => ({ x: (h.pts[4].x + h.pts[8].x) / 2, y: (h.pts[4].y + h.pts[8].y) / 2 });

interface Grip { id: number; since: number; at: number; x: number; y: number; path: number; element: string | null; dragging: boolean }

export class PlaneGestures {
  private grips = new Map<number, Grip>();
  private pair: { key: string; x: number; y: number; d: number } | null = null;
  private dwell: { id: string; at: number; done: boolean } | null = null;
  private hovered: string | null = null;
  private palms = new PalmsTogether();

  constructor(private target: PlaneTarget) {}

  clear() {
    for (const g of this.grips.values()) if (g.dragging) this.target.dragEnd?.(g.element!);
    this.grips.clear();
    this.pair = this.dwell = null;
    this.palms.clear();
    this.hover(null);
  }

  private hover(id: string | null) {
    if (id === this.hovered) return;
    this.hovered = id;
    this.target.hover?.(id);
  }

  /** Zwraca postęp przytrzymania palca (0–1) do narysowania przy dłoni. */
  update(hands: Hand[], now: number): { dwell: number } {
    const pinching = hands.filter((h) => h.pose === 'pinch' && now - h.bornAt >= MIN_AGE);
    for (const [id, g] of this.grips) {
      if (pinching.some((h) => h.id === id && h.poseSince === g.since)) continue;
      this.grips.delete(id);
      if (g.dragging) this.target.dragEnd?.(g.element!);
      else if (!this.pair && now - g.at < TAP_MS && g.path < TAP_PX) this.target.select?.(g.element);
    }
    for (const h of pinching) {
      if (this.grips.has(h.id)) continue;
      const p = pinchPoint(h);
      this.grips.set(h.id, { id: h.id, since: h.poseSince, at: now, ...p, path: 0, element: this.target.hit(p.x, p.y), dragging: false });
    }

    if (pinching.length === 2) this.two(pinching);
    else {
      if (this.pair) {
        // Została jedna ręka: liczymy od jej obecnego miejsca, żeby nic nie skoczyło, i nie bierzemy tego za kliknięcie.
        this.pair = null;
        for (const h of pinching) Object.assign(this.grips.get(h.id)!, pinchPoint(h), { path: TAP_PX });
      }
      if (pinching[0]) this.one(pinching[0]);
    }

    const { joined } = this.grips.size ? { joined: false } : this.palms.update(hands, now);
    if (joined) this.target.back?.();
    return { dwell: this.grips.size ? this.rest() : this.point(hands, now) };
  }

  private rest(): number {
    this.dwell = null;
    this.palms.clear();
    this.hover(null);
    return 0;
  }

  private one(h: Hand) {
    const g = this.grips.get(h.id)!;
    const p = pinchPoint(h);
    const dx = p.x - g.x, dy = p.y - g.y;
    g.path += Math.hypot(dx, dy);
    // Dopóki nie wiadomo, czy to kliknięcie, czy ruch, element stoi w miejscu.
    if (g.path < TAP_PX) return;
    if (g.element !== null && !g.dragging) { g.dragging = true; this.target.dragStart?.(g.element); }
    if (g.element !== null) this.target.drag?.(g.element, dx, dy);
    else this.target.pan?.(dx, dy);
    g.x = p.x;
    g.y = p.y;
  }

  private two([a, b]: Hand[]) {
    const p = pinchPoint(a), q = pinchPoint(b);
    const x = (p.x + q.x) / 2, y = (p.y + q.y) / 2, d = Math.max(30, Math.hypot(p.x - q.x, p.y - q.y));
    const key = `${Math.min(a.id, b.id)}-${Math.max(a.id, b.id)}`;
    if (this.pair?.key === key) {
      this.target.pan?.(x - this.pair.x, y - this.pair.y);
      this.target.zoom?.(d / this.pair.d, x, y);
    } else {
      // Druga ręka zamienia przeciąganie w skalowanie widoku.
      for (const g of this.grips.values()) if (g.dragging) { g.dragging = false; this.target.dragEnd?.(g.element!); }
    }
    this.pair = { key, x, y, d };
  }

  private point(hands: Hand[], now: number): number {
    const h = hands.find((x) => x.pose === 'point');
    const id = h ? this.target.hit(h.pts[8].x, h.pts[8].y) : null;
    this.hover(id);
    if (id === null) { this.dwell = null; return 0; }
    if (this.dwell?.id !== id) this.dwell = { id, at: now, done: false };
    if (this.dwell.done) return 0;
    const progress = Math.min(1, (now - this.dwell.at) / DWELL);
    if (progress === 1) { this.dwell.done = true; this.target.open?.(id); }
    return progress;
  }
}
