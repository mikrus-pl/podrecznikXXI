/**
 * Wspólne narzędzia scen o kątach, trójkątach i czworokątach kl. V (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * geometria płaska w układzie SVG (oś y w dół, kąty „matematyczne” – przeciwnie do ruchu wskazówek zegara),
 * łuki i wycinki kątów, płynne dochodzenie liczby do celu oraz przeciąganie punktów.
 *
 * Kolory kątów – te same we wszystkich scenach tego rozdziału:
 *   K.a (błękit) – kąt α, K.b (fiolet) – kąt β, K.c (bursztyn) – kąt γ, K.d (mięta) – kąt δ.
 */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { svgPoint } from "./plansza";

export const K = {
  a: "#6fcde6",
  b: "#9d8cf5",
  c: "#e9b872",
  d: "#7fd6a8",
} as const;

export interface Pt {
  x: number;
  y: number;
}

export const rad = (deg: number) => (deg * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

/** Punkt w odległości r od środka pod kątem matematycznym `a` (stopnie; 0 = w prawo, 90 = w górę ekranu). */
export function polar(c: Pt, r: number, a: number): Pt {
  return { x: c.x + r * Math.cos(rad(a)), y: c.y - r * Math.sin(rad(a)) };
}

/** Kąt matematyczny (stopnie, 0–360) kierunku od `c` do `p`. */
export function dirDeg(c: Pt, p: Pt): number {
  const a = deg(Math.atan2(-(p.y - c.y), p.x - c.x));
  return (a + 360) % 360;
}

export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

/** Miara kąta wewnętrznego przy wierzchołku `v` między ramionami do `p` i `q` (stopnie, 0–180). */
export function angleAt(v: Pt, p: Pt, q: Pt): number {
  const a = Math.atan2(p.y - v.y, p.x - v.x);
  const b = Math.atan2(q.y - v.y, q.x - v.x);
  let d = Math.abs(a - b);
  if (d > Math.PI) d = 2 * Math.PI - d;
  return deg(d);
}

/** Ścieżka wycinka koła: środek `c`, promień `r`, od kąta `a0` do `a1` (stopnie, w stronę rosnących kątów). */
export function sectorPath(c: Pt, r: number, a0: number, a1: number): string {
  const span = Math.max(0, a1 - a0);
  if (span >= 359.99) return `M ${c.x - r} ${c.y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
  const p0 = polar(c, r, a0);
  const p1 = polar(c, r, a1);
  return `M ${c.x} ${c.y} L ${p0.x} ${p0.y} A ${r} ${r} 0 ${span > 180 ? 1 : 0} 0 ${p1.x} ${p1.y} Z`;
}

/** Sam łuk (bez ramion) – do oznaczania kąta. */
export function arcPath(c: Pt, r: number, a0: number, a1: number): string {
  const span = Math.max(0, a1 - a0);
  const p0 = polar(c, r, a0);
  const p1 = polar(c, r, a1);
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${span > 180 ? 1 : 0} 0 ${p1.x} ${p1.y}`;
}

/**
 * Wycinek kąta wewnętrznego przy wierzchołku `v` między kierunkami do `p` i `q`:
 * zwraca kąt początkowy i rozpiętość (stopnie) tak, żeby łuk szedł krótszą drogą.
 */
export function wedge(v: Pt, p: Pt, q: Pt): { a0: number; span: number } {
  const a = dirDeg(v, p);
  const b = dirDeg(v, q);
  const d = (b - a + 360) % 360;
  return d <= 180 ? { a0: a, span: d } : { a0: b, span: 360 - d };
}

/** Trzy (albo cztery) miary zaokrąglone do całych stopni tak, żeby suma wyszła dokładnie `total`. */
export function roundSum(values: number[], total: number): number[] {
  const out = values.map((v) => Math.round(v));
  const diff = total - out.reduce((s, v) => s + v, 0);
  if (diff !== 0) {
    // poprawkę dostaje kąt, którego zaokrąglenie było „najbardziej naciągane”
    let best = 0;
    let bestErr = -Infinity;
    values.forEach((v, i) => {
      const err = (v - out[i]!) * Math.sign(diff);
      if (err > bestErr) {
        bestErr = err;
        best = i;
      }
    });
    out[best] = out[best]! + diff;
  }
  return out;
}

/** Rodzaj kąta po mierze w stopniach. */
export function rodzajKata(k: number): string {
  if (k <= 0) return "kąt zerowy";
  if (k < 90) return "kąt ostry";
  if (k === 90) return "kąt prosty";
  if (k < 180) return "kąt rozwarty";
  if (k === 180) return "kąt półpełny";
  if (k < 360) return "kąt wklęsły";
  return "kąt pełny";
}

/**
 * Liczba płynnie dochodząca do `target` (requestAnimationFrame; zatrzymuje się po dojściu – scena w spoczynku nic nie liczy).
 * `enabled = false` (ograniczenie ruchu) – od razu wartość docelowa.
 */
export function useSmooth(target: number, rate = 7, enabled = true): number {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  const tgt = useRef(target);
  tgt.current = target;
  useEffect(() => {
    if (!enabled) {
      ref.current = target;
      setCur(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-rate * dt);
      const next = ref.current + (tgt.current - ref.current) * k;
      const done = Math.abs(next - tgt.current) < 0.002 * Math.max(1, Math.abs(tgt.current));
      ref.current = done ? tgt.current : next;
      setCur(ref.current);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, rate]);
  return cur;
}

/** Uchwyty przeciągania dla elementu SVG: `onMove` dostaje położenie wskaźnika we współrzędnych viewBox. */
export function useSvgDrag(svg: { current: SVGSVGElement | null }, onMove: (p: Pt) => void) {
  const dragging = useRef(false);
  const cb = useRef(onMove);
  cb.current = onMove;
  const move = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svg.current, e.clientX, e.clientY);
    if (p) cb.current(p);
  };
  return {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      move(e);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (dragging.current) move(e);
    },
    onPointerUp: (e: PointerEvent<SVGElement>) => {
      dragging.current = false;
      (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
    },
    onPointerCancel: () => {
      dragging.current = false;
    },
    style: { cursor: "grab", touchAction: "none" as const },
  };
}

/** Przecięcie prostych p + t·d oraz q + s·e (null, gdy równoległe). */
export function lineHit(p: Pt, d: Pt, q: Pt, e: Pt): Pt | null {
  const den = d.x * e.y - d.y * e.x;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((q.x - p.x) * e.y - (q.y - p.y) * e.x) / den;
  return { x: p.x + d.x * t, y: p.y + d.y * t };
}
