import type { Pose } from '../core/recognize';
import type { P3 } from '../core/smoothing';
import type { Hand, Rect } from '../core/tracker';

const FINGERS = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
const PALM = [0, 1, 5, 9, 13, 17];
export const POSE_COLOR: Record<Pose, string> = {
  none: '#ffffff', palm: '#ffffff', fist: '#ffffff', point: '#6fc3ff', pinch: '#ffb02e', bunch: '#ff7a3d', stop: '#43f0a0',
};
export const MONO = '"SF Mono", ui-monospace, Menlo, Consolas, monospace';

/** Rysuje na płótnie dłonie: wycięte z obrazu kamery, ze szkieletem i podpisem. Bez zależności od sceny. */
export class HandPainter {
  readonly ctx: CanvasRenderingContext2D;
  private cut = document.createElement('canvas');
  private cutCtx = this.cut.getContext('2d')!;
  private dpr = 1;
  w = 1;
  h = 1;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
  }

  resize(w: number, h: number) {
    // Na bardzo dużym ekranie pełna gęstość dłoni i podpisów kosztuje więcej, niż widać.
    this.dpr = Math.min(window.devicePixelRatio, 2, Math.max(1, Math.sqrt(6e6 / (w * h))));
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
  }

  /** Czyści płótno przed nową klatką. */
  begin() {
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.clearRect(0, 0, this.w, this.h);
  }

  /**
   * Dłoń wycięta z obrazu kamery. `tight` (0–1): jak ciasno. Na widocznym tle brzeg jest szeroki i miękki, a na ciemnym zostawiałby
   * wokół palców kawałki pokoju, więc tam kończy się tuż przy skórze, a dłoń ma pełną nasadę zamiast szpica w nadgarstku.
   */
  cutout(h: { pts: P3[] }, video: HTMLVideoElement, rect: Rect, tight = 0) {
    const size = Math.hypot(h.pts[0].x - h.pts[9].x, h.pts[0].y - h.pts[9].y, h.pts[0].z - h.pts[9].z);
    const pad = size * 0.4;
    const xs = h.pts.map((p) => p.x), ys = h.pts.map((p) => p.y);
    const x0 = Math.max(0, Math.min(...xs) - pad), y0 = Math.max(0, Math.min(...ys) - pad);
    const x1 = Math.min(this.w, Math.max(...xs) + pad), y1 = Math.min(this.h, Math.max(...ys) + pad);
    if (x1 - x0 < 4 || y1 - y0 < 4) return;
    const m = this.cutCtx;
    this.cut.width = Math.ceil(x1 - x0);
    this.cut.height = Math.ceil(y1 - y0);
    // Rysujemy poza płótnem, a zostaje sam rozmyty cień: miękka maska także w Safari.
    const far = 10000;
    m.shadowColor = '#fff';
    m.shadowBlur = size * (0.1 - 0.06 * tight);
    m.shadowOffsetX = far;
    m.translate(-x0 - far, -y0);
    m.lineCap = m.lineJoin = 'round';
    m.fillStyle = m.strokeStyle = '#fff';
    m.lineWidth = size * (0.2 - 0.06 * tight);
    // Nasada dłoni: nadgarstek ma szerokość, a model podaje tylko jego środek. Szerokość bierzemy z kostek, więc maleje, gdy dłoń stoi bokiem.
    const [wrist, , , , , index, , , , middle, , , , , , , , pinky] = h.pts, wx = (index.x - pinky.x) * 0.3 * tight, wy = (index.y - pinky.y) * 0.3 * tight;
    const ux = (middle.x - wrist.x) * 0.16 * tight, uy = (middle.y - wrist.y) * 0.16 * tight;
    const palm = [{ x: wrist.x + wx, y: wrist.y + wy }, ...PALM.slice(1).map((i) => h.pts[i]), { x: wrist.x - wx * 1.15 + ux, y: wrist.y - wy * 1.15 + uy }, { x: wrist.x - wx, y: wrist.y - wy }];
    m.beginPath();
    palm.forEach((p, k) => (k ? m.lineTo(p.x, p.y) : m.moveTo(p.x, p.y)));
    m.closePath();
    m.fill();
    m.stroke();
    m.lineWidth = size * (0.17 - 0.01 * tight);
    for (const f of FINGERS) {
      m.beginPath();
      f.forEach((i, k) => (k ? m.lineTo(h.pts[i].x, h.pts[i].y) : m.moveTo(h.pts[i].x, h.pts[i].y)));
      m.stroke();
    }
    m.setTransform(1, 0, 0, 1, 0, 0);
    m.shadowColor = 'transparent';
    m.globalCompositeOperation = 'source-in';
    m.translate(rect.x + rect.w - x0, rect.y - y0);
    m.scale(-1, 1);
    m.drawImage(video, 0, 0, rect.w, rect.h);
    m.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.globalAlpha = 0.82;
    this.ctx.drawImage(this.cut, x0, y0);
    this.ctx.globalAlpha = 1;
  }

  skeleton(h: Hand, info?: { label: string; progress: number }) {
    const c = this.ctx;
    const p = h.pts;
    const color = POSE_COLOR[h.pose];
    this.bones(p, color, (i) => (i === 8 || (i === 4 && h.pose !== 'point') || (h.pose === 'bunch' && i % 4 === 0 && i > 0) ? 6.5 : 3));
    c.save();
    c.lineCap = 'round';
    c.shadowColor = color;
    c.shadowBlur = 14;
    c.strokeStyle = '#fff';
    c.lineWidth = 2;
    // Kreska między palcami pokazuje, ile brakuje do szczypnięcia.
    if (h.pose !== 'bunch' && h.pose !== 'point' && (h.shape?.gaps[0] ?? 9) < 0.7) {
      c.setLineDash(h.pose === 'pinch' ? [] : [2, 6]);
      c.beginPath();
      c.moveTo(p[4].x, p[4].y);
      c.lineTo(p[8].x, p[8].y);
      c.stroke();
      c.setLineDash([]);
    }
    if (info?.progress) {
      const at = p[8];
      c.strokeStyle = color;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(at.x, at.y, 22, -Math.PI / 2, -Math.PI / 2 + info.progress * Math.PI * 2);
      c.stroke();
    }
    c.restore();
    if (info) {
      const y = Math.min(this.h - 14, Math.max(p[0].y, p[17].y) + 30);
      this.text(info.label, p[0].x, y, 13, color, 'center');
    }
  }

  bones(p: P3[], color: string, radius: (i: number) => number) {
    const c = this.ctx;
    c.save();
    c.lineCap = c.lineJoin = 'round';
    c.shadowColor = color;
    c.shadowBlur = 14;
    c.strokeStyle = '#fff';
    c.lineWidth = 2;
    c.beginPath();
    PALM.forEach((i, k) => (k ? c.lineTo(p[i].x, p[i].y) : c.moveTo(p[i].x, p[i].y)));
    c.closePath();
    for (const i of [9, 13]) { c.moveTo(p[0].x, p[0].y); c.lineTo(p[i].x, p[i].y); }
    for (const f of FINGERS) f.forEach((i, k) => (k ? c.lineTo(p[i].x, p[i].y) : c.moveTo(p[i].x, p[i].y)));
    c.stroke();
    c.fillStyle = color;
    for (let i = 0; i < 21; i++) {
      c.beginPath();
      c.arc(p[i].x, p[i].y, radius(i), 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  text(s: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign) {
    const c = this.ctx;
    c.save();
    c.font = `500 ${size}px ${MONO}`;
    c.textAlign = align;
    c.shadowColor = '#000';
    c.shadowBlur = 6;
    c.fillStyle = color;
    c.fillText(s, x, y);
    c.restore();
  }
}
