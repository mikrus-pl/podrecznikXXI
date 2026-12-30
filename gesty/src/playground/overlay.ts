import type { Feedback } from '../adapters/space';
import type { Hand, Rect } from '../core/tracker';
import type { P3 } from '../core/smoothing';
import { HandPainter, MONO } from '../ui/hands';
import { FINGER } from './recorder/panel';
import type { Item, World } from './world';

/** Warstwa nad sceną 3D: dłonie wycięte z obrazu, szkielet i podpisy. */
export class Overlay extends HandPainter {
  private anchors = new WeakMap<object, { x: number; y: number }>();

  draw(stage: World, video: HTMLVideoElement, rect: Rect, hands: Hand[], fb: Feedback<Item>) {
    this.begin();
    this.labels(stage, fb);
    if (fb.joining) this.joining(...fb.joining);
    // Prawdziwa dłoń przed przedmiotami: bez tego obiekty wyglądają jak naklejone na ekran.
    for (const h of hands) this.cutout(h, video, rect);
    for (const h of hands) this.skeleton(h, fb.hands.get(h.id));
    if (fb.axis && fb.pins[0]) this.axis(fb.pins[0], fb.axis);
    for (const p of fb.pins) this.nail(p);
  }

  /** Widok nagrywarki: same dłonie, a przy nagrywanej odstępy kciuka od czubków palców. */
  measure(video: HTMLVideoElement | null, rect: Rect, hands: { pts: P3[]; main: boolean; gaps: number[] }[]) {
    const c = this.ctx;
    this.begin();
    for (const h of hands) {
      if (video) this.cutout(h, video, rect);
      c.globalAlpha = h.main ? 1 : 0.3;
      this.bones(h.pts, '#ffffff', (i) => (i > 0 && i % 4 === 0 ? 5 : 3));
      c.globalAlpha = 1;
      if (!h.main) continue;
      const size = Math.hypot(h.pts[0].x - h.pts[9].x, h.pts[0].y - h.pts[9].y);
      FINGER.forEach((f, k) => {
        const a = h.pts[4], b = h.pts[(k + 2) * 4];
        c.strokeStyle = f.color;
        c.lineWidth = 2;
        c.setLineDash([3, 5]);
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
        c.setLineDash([]);
        // Liczba za czubkiem palca, na przedłużeniu: tam nie zasłania dłoni.
        const m = h.pts[0], len = Math.hypot(b.x - m.x, b.y - m.y) || 1;
        const off = Math.max(22, size * 0.2);
        this.text(h.gaps[k].toFixed(2).replace('.', ','), b.x + ((b.x - m.x) / len) * off, b.y + ((b.y - m.y) / len) * off + 5, 14, f.color, 'center');
      });
    }
  }

  /** Linia między dłońmi, które mają się złożyć. */
  private joining(a: P3, b: P3) {
    const c = this.ctx;
    c.save();
    c.strokeStyle = '#43f0a0';
    c.lineWidth = 2;
    c.setLineDash([7, 7]);
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.stroke();
    c.restore();
  }

  /** Oś, na której obraca się obiekt. */
  private axis(p: { x: number; y: number }, axis: 'x' | 'y') {
    const c = this.ctx;
    const l = this.h * 0.3;
    c.save();
    c.strokeStyle = '#ffffff';
    c.globalAlpha = 0.55;
    c.lineWidth = 1.5;
    c.setLineDash([2, 7]);
    c.beginPath();
    if (axis === 'y') { c.moveTo(p.x, p.y - l); c.lineTo(p.x, p.y + l); } else { c.moveTo(p.x - l, p.y); c.lineTo(p.x + l, p.y); }
    c.stroke();
    c.restore();
  }

  /** Miejsce, w którym obiekt jest przypięty do palców. */
  private nail(p: { x: number; y: number }) {
    const c = this.ctx;
    c.save();
    c.strokeStyle = c.fillStyle = '#fff';
    c.shadowColor = '#ff7a3d';
    c.shadowBlur = 16;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(p.x, p.y, 4, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(p.x, p.y, 13, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  /** Opisy części oglądanego poziomu, ustawione w kolumnach po bokach jak w atlasie. */
  private parts(stage: World) {
    const { item, level } = stage.at!;
    const l = item.levels[level - 1];
    // Podpisy pojawiają się dopiero, gdy kamera dojedzie.
    const shown = Math.max(0, 1 - Math.abs(item.level - level) * 4) * Math.min(1, stage.settled * 1.4 - 0.4);
    if (shown <= 0.02) return;
    const c = this.ctx;
    const center = stage.toScreen(l.anchor);
    const r = Math.min(stage.apparent(item), this.w * 0.4);
    const spots = l.labels.map((x) => ({ text: x.text, ...stage.toScreen(x.at) }));
    for (const side of [-1, 1]) {
      const column = spots.filter((p) => (p.x < center.x ? -1 : 1) === side).sort((a, b) => a.y - b.y);
      let last = -Infinity;
      for (const p of column) {
        const y = Math.max(last + 30, p.y);
        last = y;
        const x = Math.max(16, Math.min(this.w - 16, center.x + side * (r + 46)));
        c.globalAlpha = shown * 0.8;
        c.strokeStyle = '#fff';
        c.lineWidth = 1;
        c.beginPath();
        c.arc(p.x, p.y, 3, 0, Math.PI * 2);
        c.moveTo(p.x, p.y);
        c.lineTo(x - side * 18, y);
        c.lineTo(x, y);
        c.stroke();
        c.globalAlpha = shown;
        c.font = `500 13px ${MONO}`;
        const width = c.measureText(p.text).width;
        // Gdy obok brakuje miejsca, podpis cofa się do środka zamiast wychodzić za ekran.
        const from = side > 0 ? Math.min(x + 6, this.w - width - 12) : Math.max(x - 6, width + 12);
        this.text(p.text, from, y + 4, 13, '#fff', side > 0 ? 'left' : 'right');
      }
    }
    c.globalAlpha = 1;
  }

  /** Podpis na cienkiej kresce odchodzącej od przedmiotu. */
  private labels(stage: World, fb: Feedback<Item>) {
    const c = this.ctx;
    if (stage.at?.item.levels.length) this.parts(stage);
    for (const it of stage.items) {
      if (stage.at && (stage.deep || (it === stage.at.item && it.levels.length))) continue;
      const s = stage.project(it);
      if (s.depth < 0.4 || it.reveal < 0.4) continue;
      const strong = it === fb.hovered || it.glow > 0.3;
      // Kotwica płynie za kształtem, żeby podpis nie skakał, gdy obiekt się obraca.
      const to = stage.corner(it);
      const at = this.anchors.get(it) ?? to;
      at.x += (to.x - at.x) * 0.15;
      at.y += (to.y - at.y) * 0.15;
      this.anchors.set(it, at);
      const x = at.x + 4, y = at.y - 4, ex = Math.min(x + 26, this.w - 112), ey = y - 26;
      c.globalAlpha = strong ? 1 : 0.5;
      c.strokeStyle = '#fff';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(ex, ey);
      c.lineTo(ex + 96, ey);
      c.stroke();
      this.text(it.name, ex + 4, ey - 7, strong ? 15 : 12, '#fff', 'left');
      if (strong) this.text(it.note, ex + 4, ey + 16, 11, '#c9c4b8', 'left');
      c.globalAlpha = 1;
    }
  }

}
