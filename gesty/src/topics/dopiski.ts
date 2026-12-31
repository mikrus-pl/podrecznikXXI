import type { Note } from '../playground/objects/shapes';
import { el } from './card';
import type { TopicStage } from './stage';

const SVG = 'http://www.w3.org/2000/svg';
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface Spot {
  note: Note; e: HTMLElement; line: SVGPolylineElement; dot: SVGCircleElement;
  text: string; w: number; h: number; side: number; x: number | null; y: number;
}
/** Wolne miejsce: dół nad słowami pokazu i zajęty lewy górny róg strony. */
export interface Free { bottom: number; corner: { right: number; bottom: number } }

/**
 * Dopiski pokazu. Stoją obok tego, na co patrzymy, a kreska prowadzi dokładnie do miejsca, o którym mowa, więc niczego nie zasłaniają.
 * Pojawiają się, gdy kamera stanie, i przez cały krok są po tej samej stronie. Na telefonie stoją nad i pod modelem.
 */
export class Notes {
  readonly el = el('div', 'topic-pins');
  private svg = document.createElementNS(SVG, 'svg');
  private spots: Spot[] = [];
  private landed = false;

  constructor() {
    this.svg.setAttribute('aria-hidden', 'true');
    this.el.append(this.svg);
  }

  set(notes: Note[]) {
    for (const s of this.spots) for (const e of [s.e, s.line, s.dot]) e.remove();
    this.landed = false;
    this.spots = notes.map((note) => {
      const text = typeof note.text === 'string' ? note.text : note.text(), e = el('span', '', text);
      const line = document.createElementNS(SVG, 'polyline'), dot = document.createElementNS(SVG, 'circle');
      dot.setAttribute('r', '4.5');
      for (const x of [e, line, dot]) x.dataset.tone = note.tone ?? '';
      this.svg.append(line, dot);
      this.el.append(e);
      return { note, e, line, dot, text, w: 0, h: 0, side: 0, x: null, y: 0 };
    });
    this.measure();
  }

  measure() { for (const s of this.spots) { s.w = s.e.offsetWidth; s.h = s.e.offsetHeight; } }

  /** Ustawia napisy i kreski; `true`, gdy któryś jeszcze dojeżdża na miejsce. */
  place(s: TopicStage, free: Free, dt: number): boolean {
    const on = !s.flying, first = on && !this.landed;
    this.el.toggleAttribute('data-on', on);
    this.landed = on;
    if (!on) return false;
    const narrow = s.width < 720, c = s.toScreen(s.seen.anchor), out = Math.min(s.span * (s.seen.wide ?? 1), s.width * 0.4) + 26, k = 1 - Math.exp(-dt * 8);
    /** Jak wysoko może stanąć napis: omija powrót po lewej i „×” po prawej. */
    const top = (x: number, w: number) => (x < free.corner.right ? Math.max(12, free.corner.bottom) : x + w > s.width - 62 ? 62 : 12);
    const set: { x: number; y: number; w: number; h: number }[] = [];
    let moving = false;
    const order = this.spots.map((q) => ({ q, p: s.toScreen(q.note.at) })).sort((a, b) => a.p.y - b.p.y);
    for (const { q, p } of order) {
      const text = typeof q.note.text === 'string' ? q.note.text : q.note.text();
      if (text !== q.text) { q.e.textContent = q.text = text; q.w = Math.max(q.w, q.e.offsetWidth); q.e.style.minWidth = `${q.w}px`; }
      const off = !!q.note.when && !q.note.when();
      for (const e of [q.e, q.line, q.dot]) e.toggleAttribute('data-off', off);
      if (first || !q.side) {
        const right = this.spots.filter((x) => x !== q && x.side > 0).length, left = this.spots.filter((x) => x !== q && x.side < 0).length, dx = p.x - c.x;
        q.side = q.note.side ?? (Math.abs(dx) > out * 0.12 ? Math.sign(dx) : right <= left ? 1 : -1);
        q.x = null;
      }
      const beside = !narrow && !q.note.near;
      let x: number, y: number;
      if (beside) {
        x = lim(q.side > 0 ? Math.max(c.x + out, p.x + 40) : Math.min(c.x - out, p.x - 40) - q.w, 16, s.width - q.w - 16);
        y = p.y - q.h / 2;
        // Gdy z boku brakuje miejsca, napis staje nad swoim miejscem.
        if (p.x > x - 14 && p.x < x + q.w + 14) y = p.y - q.h - 44;
      } else {
        x = lim(p.x - q.w / 2, 8, s.width - q.w - 8);
        y = q.note.near ? (q.note.near === 'below' ? p.y + 32 : p.y - q.h - 32) : p.y <= c.y ? Math.min(p.y - q.h - 30, c.y - s.span - q.h - 10) : Math.max(p.y + 30, c.y + s.span + 10);
        if (y < top(x, q.w)) y = q.note.near ? p.y + 32 : top(x, q.w);
        if (q.note.near && y + q.h > free.bottom - 8) y = p.y - q.h - 32;
      }
      y = lim(y, top(x, q.w), Math.max(top(x, q.w), free.bottom - q.h - 8));
      // Napisy nie nachodzą na siebie: kolejny schodzi niżej, a gdy tam nie ma miejsca, staje wyżej.
      // Ukryty dopisek nie zajmuje miejsca, więc dwa, które się zmieniają, mogą stać dokładnie tak samo.
      for (let i = 0; i < 4 && !off; i++) {
        const hit = set.find((o) => x < o.x + o.w + 8 && x + q.w + 8 > o.x && y < o.y + o.h + 8 && y + q.h + 8 > o.y);
        if (!hit) break;
        y = hit.y + hit.h + 9;
        if (y + q.h > free.bottom - 8) { y = Math.min(...set.map((o) => o.y)) - q.h - 9; break; }
      }
      y = Math.max(6, y);
      if (!off) set.push({ x, y, w: q.w, h: q.h });
      const was = q.x ?? x, y0 = q.x === null ? y : q.y;
      if (Math.hypot(x - was, y - y0) > 0.5) moving = true;
      q.x = was + (x - was) * k;
      q.y = y0 + (y - y0) * k;
      q.e.style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`;
      const mid = q.y + q.h / 2, ex = q.side > 0 ? q.x - 4 : q.x + q.w + 4;
      // Obok: poziomy początek i prosto do celu. Nad i pod: kreska z krawędzi napisu.
      const level = beside && (p.x < q.x - 14 || p.x > q.x + q.w + 14);
      const from = level ? `${(ex - q.side * 16).toFixed(1)},${mid.toFixed(1)} ${ex.toFixed(1)},${mid.toFixed(1)}`
        : `${lim(p.x, q.x + 12, q.x + q.w - 12).toFixed(1)},${(p.y > mid ? q.y + q.h + 3 : q.y - 3).toFixed(1)}`;
      q.line.setAttribute('points', `${p.x.toFixed(1)},${p.y.toFixed(1)} ${from}`);
      q.dot.setAttribute('cx', p.x.toFixed(1));
      q.dot.setAttribute('cy', p.y.toFixed(1));
    }
    return moving;
  }
}
