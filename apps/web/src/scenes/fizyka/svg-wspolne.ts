/**
 * Pomocnicze rzeczy dla scen SVG fizyki – BEZ three.js (nie importuj tu `./lab` ani `./em`: ciągną one R3F,
 * a scena SVG nie może ładować three.js nawet pośrednio; pilnuje tego `npm run check:bundle`).
 *
 * Paleta `F` powtarza kod kolorów scen 3D fizyki (`EM` z `em.tsx`), żeby te same rzeczy wyglądały tak samo:
 * ładunek dodatni różowy, ujemny niebieski, pole elektryczne i światło żółte, pole magnetyczne fioletowe,
 * energia – akcent portalu. Do tego barwy „ciepło” / „zimno” i neutralne tła.
 */
export { FONT_DISPLAY, liczba, sup, svgPoint, useElementSize, viewWidth } from "../matematyka/plansza";

export const F = {
  text: "#f2f1f8",
  muted: "#aeacc4",
  dim: "#77759a",
  line: "rgba(255,255,255,0.14)",
  panel: "rgba(255,255,255,0.045)",
  ink: "#0d0c18",
  /** akcent portalu: energia, wynik, to, na co patrzymy */
  accent: "#c8f257",
  /** ładunek dodatni, błąd, ostrzeżenie */
  plus: "#f06a8e",
  /** ładunek ujemny, elektron, woda */
  minus: "#4aa8ff",
  /** światło, promień, pole elektryczne */
  light: "#f2c14e",
  /** pole magnetyczne, drugi obiekt w porównaniu */
  violet: "#a08bff",
  /** ciepło */
  hot: "#ff8a3d",
  /** zimno */
  cold: "#6fcde6",
  metal: "#b9c0e6",
  copper: "#d98a5a",
  mint: "#5fd3a3",
} as const;

export const FONT = `"Inter Variable", "Inter", system-ui, sans-serif`;
export const MONO = `"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace`;

/** Liczba po polsku: przecinek dziesiętny, stała liczba miejsc po przecinku. */
export function fmt(n: number, digits = 1): string {
  return n.toLocaleString("pl-PL", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rad = (deg: number) => (deg * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
