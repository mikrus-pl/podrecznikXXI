import type { Grip } from '../adapters/space';

/**
 * Tabliczka, którą można złapać i odciągnąć: myszką, palcem na ekranie albo dłonią przed kamerą.
 * Puszczona blisko wraca na miejsce, a pociągnięta dalej znika.
 */
export class Pull {
  private from: { x: number; y: number } | null = null;
  private at = { x: 0, y: 0 };

  constructor(readonly el: HTMLElement, private far: () => number, private away: () => void, signal: AbortSignal) {
    let id = -1;
    el.addEventListener('pointerdown', (e) => {
      if (this.from || e.button || (e.target as HTMLElement).closest('button')) return;
      id = e.pointerId;
      el.setPointerCapture(id);
      this.grab(e.clientX, e.clientY);
    }, { signal });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) this.move(e.clientX, e.clientY); }, { signal });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(type, (e) => { if (e.pointerId === id) { id = -1; this.drop(); } }, { signal });
  }

  /** Czy ktoś ją teraz trzyma. */
  get held() { return this.from !== null; }

  /** Uchwyt dla dłoni: pierwszy ruch mówi, skąd ciągnie. */
  grip(): Grip | null {
    if (this.from) return null;
    let on = false;
    return {
      move: (x, y) => { if (on) this.move(x, y); else { on = true; this.grab(x, y); } },
      drop: () => { if (on) this.drop(); },
    };
  }

  /** Z powrotem na miejscu, np. dla następnej tabliczki. */
  reset() {
    this.from = null;
    this.put(0, 0);
    delete this.el.dataset.pulled;
  }

  private put(x: number, y: number) {
    this.at = { x, y };
    this.el.style.translate = x || y ? `${x.toFixed(1)}px ${y.toFixed(1)}px` : '';
    this.el.style.opacity = x || y ? String(Math.max(0.35, 1 - Math.hypot(x, y) / this.far() * 0.4).toFixed(2)) : '';
  }
  private grab(x: number, y: number) { this.from = { x, y }; this.el.dataset.pulled = ''; }
  private move(x: number, y: number) { if (this.from) this.put(x - this.from.x, y - this.from.y); }
  private drop() {
    if (!this.from) return;
    if (Math.hypot(this.at.x, this.at.y) <= this.far()) { this.reset(); return; }
    // Znika tam, gdzie została puszczona, a dopiero potem wraca na swoje miejsce.
    this.from = null;
    delete this.el.dataset.pulled;
    this.el.style.opacity = '0';
    setTimeout(() => { this.away(); this.reset(); }, 160);
  }
}
