/**
 * Obrazki do pokazów: SVG jako tekst, więc modele dalej działają bez przeglądarki. Każdy ma pole 560 × 420 i napisy nie mniejsze
 * niż 26, żeby dały się czytać na telefonie i z daleka. Kolory, kolejność pojawiania się (`r1`–`r6`) i ruch opisuje `view.css`.
 * Obrazek pokazuje rzecz znaną z domu (kran, lampkę, butelkę), a model obok to samo naprawdę.
 */
export const pic = (...parts: string[]) => `<svg viewBox="0 0 560 420">${parts.join('')}</svg>`;
type Anchor = 'start' | 'middle' | 'end';
export const text = (x: number, y: number, s: string, size = 28, cls = '', anchor: Anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="${cls}">${s}</text>`;
export const path = (d: string, cls = '', extra = '') => `<path d="${d}" class="${cls}" ${extra}/>`;
export const circle = (x: number, y: number, r: number, cls = '', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}" ${extra}/>`;
export const rect = (x: number, y: number, w: number, h: number, r = 0, cls = '', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cls}" ${extra}/>`;
export const group = (cls: string, ...parts: string[]) => `<g class="${cls}">${parts.join('')}</g>`;
export const at = (x: number, y: number, k: number, ...parts: string[]) => `<g transform="translate(${x} ${y}) scale(${k})">${parts.join('')}</g>`;
/** Grupa w ruchu: nazwa animacji z `view.css`, czas w sekundach, środek obrotu i przesunięcie w czasie. */
export const moving = (name: string, seconds: number, [x, y]: [number, number], parts: string, late = 0, more = 'linear infinite') =>
  `<g style="animation:topic-${name} ${seconds}s ${more} ${late}s;transform-origin:${x}px ${y}px">${parts}</g>`;
/** Strzałka z grotem na końcu. */
export function arrow(x0: number, y0: number, x1: number, y1: number, cls = '', width = 6): string {
  const a = Math.atan2(y1 - y0, x1 - x0), s = width * 2.7, p = (k: number) => `${(x1 - s * Math.cos(a + k)).toFixed(1)} ${(y1 - s * Math.sin(a + k)).toFixed(1)}`;
  return `<g class="arrow ${cls}"><path d="M${x0} ${y0}L${(x1 - s * 0.6 * Math.cos(a)).toFixed(1)} ${(y1 - s * 0.6 * Math.sin(a)).toFixed(1)}" stroke-width="${width}"/><path d="M${x1} ${y1}L${p(0.5)}L${p(-0.5)}z" class="tip"/></g>`;
}

// --- rzeczy z domu ---

/** Lampka: świeci = jest sygnał. */
export function lamp(x: number, y: number, on: boolean, r = 34): string {
  const rays = on ? Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); return s > 0.8 ? '' : path(`M${(x + c * r * 1.25).toFixed(1)} ${(y + s * r * 1.25).toFixed(1)}L${(x + c * r * 1.55).toFixed(1)} ${(y + s * r * 1.55).toFixed(1)}`, 'ray'); }).join('') : '';
  return rays + rect(x - r * 0.42, y + r * 0.8, r * 0.84, r * 0.62, r * 0.14, 'metal') + circle(x, y, r, on ? 'lamp-on' : 'lamp-off');
}
/** Bateryjka: pełna albo pusta. */
export const battery = (x: number, y: number, full: boolean, w = 60) => {
  const h = w * 1.7;
  return rect(x - w * 0.2, y - h / 2 - w * 0.14, w * 0.4, w * 0.2, 4, 'metal') + rect(x - w / 2, y - h / 2, w, h, w * 0.16, 'case')
    + (full ? rect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, w * 0.1, 'warm-fill') + path(`M${x + w * 0.08} ${y - h * 0.3}L${x - w * 0.2} ${y + h * 0.05}h${w * 0.18}L${x - w * 0.06} ${y + h * 0.3}L${x + w * 0.22} ${y - h * 0.05}h${-w * 0.18}z`, 'bolt') : rect(x - w / 2 + 6, y + h / 2 - 6 - h * 0.14, w - 12, h * 0.14, w * 0.08, 'low'));
};
/** Człowiek o wzroście `h`, stopy w (x, y); głowa to jedna siódma wzrostu. */
export const person = (x: number, y: number, h: number, cls = 'person') => group(cls, circle(x, y - h * 0.925, h * 0.074),
  `<path d="M${x} ${y - h * 0.75}V${y - h * 0.52}" stroke-width="${h * 0.19}"/><path d="M${x - h * 0.115} ${y - h * 0.79}L${x - h * 0.15} ${y - h * 0.48}M${x + h * 0.115} ${y - h * 0.79}L${x + h * 0.15} ${y - h * 0.48}" stroke-width="${h * 0.062}"/><path d="M${x - h * 0.05} ${y - h * 0.5}V${y - h * 0.04}M${x + h * 0.05} ${y - h * 0.5}V${y - h * 0.04}" stroke-width="${h * 0.082}"/>`);
export const sun = (x: number, y: number, r = 40) => circle(x, y, r * 1.35, 'halo') + circle(x, y, r, 'warm-fill');
export const earth = (x: number, y: number, r = 20) => circle(x, y, r, 'earth') + path(`M${x - r * 0.6} ${y - r * 0.35}q${r * 0.4} ${-r * 0.5} ${r * 0.7} ${-r * 0.1}t${r * 0.1} ${r * 0.6}q${-r * 0.5} ${r * 0.1} ${-r * 0.8} ${-r * 0.5}z`, 'land');
/** Butelka napoju; dno w (x, y + 300), szerokość 130. */
export const bottle = (x: number, y: number, open: boolean) => {
  const bubbles = open ? [[-38, 0, 9], [-12, 0.6, 12], [18, 1.3, 9], [40, 0.3, 11], [4, 1.8, 14], [-28, 2.2, 10]].map(([d, late, r]) => moving('rise', 2.6, [x + d, y + 280], circle(x + d, y + 280, r, 'bubble'), -late, 'ease-in infinite')).join('') : '';
  return path(`M${x - 62} ${y + 130}q0 -8 0 -8h124q0 0 0 8v148a20 20 0 0 1 -20 20h-84a20 20 0 0 1 -20 -20z`, 'soda') + bubbles
    + path(`M${x - 22} ${y + 6}v44c0 30-42 38-42 78v150a22 22 0 0 0 22 22h84a22 22 0 0 0 22-22V${y + 128}c0-40-42-48-42-78V${y + 6}z`, 'glass') + (open ? '' : rect(x - 28, y - 14, 56, 26, 6, 'warm-fill'));
};
