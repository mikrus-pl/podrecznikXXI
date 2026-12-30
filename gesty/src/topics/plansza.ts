import type { Label, Level } from '../playground/objects/shapes';

/**
 * Klocki plansz pokazu: rysunki SVG jako tekst, więc modele dalej działają bez przeglądarki. Kolory, kolejność pojawiania się
 * (`r1`–`r6`) i ruch opisuje `view.css`. Napisy mają na planszy szerokiej na 520 co najmniej 18, żeby dały się czytać na telefonie.
 */
export const board = (w: number, h: number, ...parts: string[]) => `<svg viewBox="0 0 ${w} ${h}">${parts.join('')}</svg>`;
export const text = (x: number, y: number, s: string, size = 20, cls = '', anchor: 'start' | 'middle' | 'end' = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="${cls}">${s}</text>`;
export const path = (d: string, cls = '', extra = '') => `<path d="${d}" class="${cls}" ${extra}/>`;
export const circle = (x: number, y: number, r: number, cls = '', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}" ${extra}/>`;
export const group = (cls: string, ...parts: string[]) => `<g class="${cls}">${parts.join('')}</g>`;
/** Grupa w ruchu: nazwa animacji z `view.css`, czas w sekundach, środek obrotu i przesunięcie w czasie. */
export const moving = (name: string, seconds: number, [x, y]: [number, number], parts: string, late = 0, more = 'linear infinite') =>
  `<g style="animation:topic-${name} ${seconds}s ${more} ${late}s;transform-origin:${x}px ${y}px">${parts}</g>`;
/** Strzałka z grotem na końcu. */
export function arrow(x0: number, y0: number, x1: number, y1: number, cls = '', width = 4): string {
  const a = Math.atan2(y1 - y0, x1 - x0), s = width * 2.6, p = (k: number) => `${(x1 - s * Math.cos(a + k)).toFixed(1)} ${(y1 - s * Math.sin(a + k)).toFixed(1)}`;
  return `<g class="arrow ${cls}"><path d="M${x0} ${y0}L${(x1 - s * 0.6 * Math.cos(a)).toFixed(1)} ${(y1 - s * 0.6 * Math.sin(a)).toFixed(1)}" stroke-width="${width}"/><path d="M${x1} ${y1}L${p(0.5)}L${p(-0.5)}z" class="tip"/></g>`;
}

/** Podpisy poziomu po początku tekstu: pokaz zostawia przy modelu tylko te, o których mówi. */
export const pick = (level: Level, ...starts: string[]): Label[] => starts.map((s) => {
  const l = level.labels.find((x) => x.text.startsWith(s));
  if (!l) throw new Error(`${level.name}: nie ma podpisu „${s}”`);
  return l;
});
