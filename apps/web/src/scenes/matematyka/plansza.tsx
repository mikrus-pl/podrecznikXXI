/**
 * Wspólne narzędzia scen 2D (SVG) dla liceum (plik pomocniczy – bez `.scene`, więc nie jest sceną).
 *
 * - `useStage`: rozmiar płótna w pikselach – sceny dobierają szerokość viewBox do proporcji płótna,
 *   więc na telefonie rysunek się nie kurczy, tylko układa węziej (wysokość viewBox jest stała),
 * - spokojna paleta portalu (jeden akcent + dwa przygaszone kolory znaczeniowe),
 * - liczby po polsku (przecinek dziesiętny, znak minus „−”),
 * - zamiana położenia wskaźnika na współrzędne viewBox (przeciąganie punktów).
 */
import { useEffect, useRef, useState, type RefObject } from "react";

/** Paleta: zgodna z global.css (bez neonu). */
export const P = {
  accent: "#c8f257", // akcent: to, na co teraz patrzymy
  x: "#6fcde6", // wszystko, co czytamy z osi x (argumenty)
  y: "#9d8cf5", // wszystko, co czytamy z osi y (wartości)
  warn: "#ec7aa2", // pułapka, błąd – oszczędnie
  text: "#f2f1f8",
  muted: "#aeacc4",
  dim: "#7c7a95",
  line: "rgba(242,241,248,0.78)",
  faint: "rgba(242,241,248,0.22)",
  grid: "rgba(242,241,248,0.07)",
  panel: "rgba(10,9,26,0.86)",
} as const;

export const FONT = "Inter, system-ui, sans-serif";
export const FONT_DISPLAY = "Unbounded, Inter, sans-serif";

/** Liczba po polsku: przecinek dziesiętny, prawdziwy minus, bez zbędnych zer. */
export function liczba(v: number, maxDigits = 2): string {
  if (!Number.isFinite(v)) return "—";
  const r = Math.round(v * 10 ** maxDigits) / 10 ** maxDigits;
  let s = Math.abs(r).toFixed(maxDigits);
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  s = s.replace(".", ",");
  return (r < 0 && s !== "0" ? "−" : "") + s;
}

/** Rozmiar elementu w pikselach (ResizeObserver). */
export function useElementSize<T extends Element>(): [RefObject<T | null>, { w: number; h: number }] {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (!r) return;
      setSize((s) => (Math.abs(s.w - r.width) < 1 && Math.abs(s.h - r.height) < 1 ? s : { w: r.width, h: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

/**
 * Szerokość viewBox dla stałej wysokości `H`, dopasowana do proporcji płótna (w granicach minW–maxW).
 * Dopóki płótno nie zostało zmierzone, zwraca `fallback`.
 */
export function viewWidth(size: { w: number; h: number }, H: number, minW: number, maxW: number, fallback = maxW) {
  if (!size.w || !size.h) return fallback;
  return Math.round(Math.min(maxW, Math.max(minW, (H * size.w) / size.h)));
}

/** Położenie wskaźnika w układzie viewBox danego <svg>. */
export function svgPoint(svg: SVGSVGElement | null, clientX: number, clientY: number): { x: number; y: number } | null {
  const m = svg?.getScreenCTM();
  if (!svg || !m) return null;
  const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
}

/** Wykładnik zapisany cyframi górnymi (np. "−3" → "⁻³"), do podpisów w SVG. */
const SUP: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "−": "⁻", "-": "⁻", ",": "˒", "/": "ᐟ",
};
export const sup = (s: string | number) =>
  String(s)
    .split("")
    .map((c) => SUP[c] ?? c)
    .join("");
