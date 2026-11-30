/**
 * Pomocniki scen zespołu M3 (matematyka, LO kl. III): `wykladnicza-hiperbola-i-ciagi` i `trygonometria-polokregu-0-180`.
 * Plik pomocniczy (bez `.scene`, więc nie jest sceną), bez three.js.
 *
 * - `osie`: przeliczanie współrzędnych (x, y) ↔ piksele viewBox w prostokącie wykresu (opcjonalnie te same
 *   jednostki na obu osiach),
 * - `<Siatka>`: krata, osie ze strzałkami i podziałką (liczby po polsku),
 * - `krokPodzialki`: „ładny” krok podziałki (1, 2, 5 · 10ᵏ),
 * - `kwota`: liczba po polsku z odstępami tysięcy (32 071,35),
 * - `useDrag`: przeciąganie punktu (pointer capture) z położeniem wskaźnika w układzie viewBox,
 * - `indeks`: cyfry dolne do podpisów (a₁₂).
 */
import { useId, useRef, type PointerEvent, type RefObject } from "react";
import { FONT, P, liczba, svgPoint } from "./plansza";

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Liczba z YAML-a (także napis z przecinkiem dziesiętnym); `d`, gdy się nie da. */
export function num(v: unknown, d: number): number {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v.replace(",", ".").replace("−", "-")) : NaN;
  return Number.isFinite(n) ? n : d;
}

const NBSP = " ";

/** Liczba po polsku z odstępami co trzy cyfry (od 10 000), np. 32 071,35; −1 234 bez odstępu. */
export function kwota(v: number, d = 2): string {
  const s = liczba(v, d);
  const neg = s.startsWith("−");
  const [calk, ulam] = (neg ? s.slice(1) : s).split(",");
  const c = calk!.length >= 5 ? calk!.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) : calk!;
  return (neg ? "−" : "") + c + (ulam ? `,${ulam}` : "");
}

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", n: "ₙ" };
/** Indeks dolny cyframi Unicode: indeks(12) = "₁₂", indeks("n+1") = "ₙ₊₁". */
export const indeks = (s: string | number) =>
  String(s)
    .split("")
    .map((c) => SUB[c] ?? c)
    .join("");

/** „Ładny” krok podziałki: 1, 2 albo 5 razy potęga dziesiątki, tak żeby działek było najwyżej `maks`. */
export function krokPodzialki(rozpietosc: number, maks: number): number {
  const surowy = Math.max(1e-9, rozpietosc / Math.max(1, maks));
  const rzad = 10 ** Math.floor(Math.log10(surowy));
  for (const m of [1, 2, 5, 10]) if (m * rzad >= surowy - 1e-12) return m * rzad;
  return 10 * rzad;
}

export interface Prostokat {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Osie {
  box: Prostokat;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  X: (v: number) => number;
  Y: (v: number) => number;
  odX: (px: number) => number;
  odY: (py: number) => number;
}

/**
 * Układ współrzędnych w prostokącie `box`. `rowne` – te same jednostki na obu osiach: zakres w osi, której
 * „brakuje” miejsca, zostaje, a drugi rozszerza się symetrycznie wokół środka.
 */
export function osie(box: Prostokat, x0: number, x1: number, y0: number, y1: number, rowne = false): Osie {
  if (rowne) {
    const u = Math.min(box.w / (x1 - x0), box.h / (y1 - y0));
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    x0 = cx - box.w / u / 2;
    x1 = cx + box.w / u / 2;
    y0 = cy - box.h / u / 2;
    y1 = cy + box.h / u / 2;
  }
  const sx = box.w / (x1 - x0);
  const sy = box.h / (y1 - y0);
  return {
    box,
    x0,
    x1,
    y0,
    y1,
    X: (v) => box.x + (v - x0) * sx,
    Y: (v) => box.y + (y1 - v) * sy,
    odX: (px) => x0 + (px - box.x) / sx,
    odY: (py) => y1 - (py - box.y) / sy,
  };
}

/** Wielokrotności kroku w przedziale [lo, hi]. */
export function podzialka(lo: number, hi: number, krok: number): number[] {
  const out: number[] = [];
  const k0 = Math.ceil(lo / krok - 1e-9);
  const k1 = Math.floor(hi / krok + 1e-9);
  for (let k = k0; k <= k1 && out.length < 200; k++) out.push(Math.round(k * krok * 1e9) / 1e9);
  return out;
}

/** Krata, osie ze strzałkami i liczby podziałki. Oś stoi w zerze albo – gdy zera nie widać – przy brzegu. */
export function Siatka({
  o,
  krokX,
  krokY,
  nazwaX = "x",
  nazwaY = "y",
  fs = 13,
  liczbyX = true,
  liczbyY = true,
  krata = true,
}: {
  o: Osie;
  krokX: number;
  krokY: number;
  nazwaX?: string;
  nazwaY?: string;
  fs?: number;
  liczbyX?: boolean;
  liczbyY?: boolean;
  krata?: boolean;
}) {
  const { box, X, Y } = o;
  const ax = o.y0 <= 0 && o.y1 >= 0 ? Y(0) : o.y0 > 0 ? box.y + box.h : box.y;
  const ay = o.x0 <= 0 && o.x1 >= 0 ? X(0) : o.x0 > 0 ? box.x : box.x + box.w;
  const tx = podzialka(o.x0, o.x1, krokX);
  const ty = podzialka(o.y0, o.y1, krokY);
  const right = box.x + box.w;
  const top = box.y;
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      {krata &&
        tx.map((v) => <line key={`gx${v}`} x1={X(v)} y1={box.y} x2={X(v)} y2={box.y + box.h} stroke={P.grid} strokeWidth={1} />)}
      {krata &&
        ty.map((v) => <line key={`gy${v}`} x1={box.x} y1={Y(v)} x2={right} y2={Y(v)} stroke={P.grid} strokeWidth={1} />)}
      <line x1={box.x} y1={ax} x2={right + 6} y2={ax} stroke={P.line} strokeWidth={1.5} />
      <path d={`M${right + 10},${ax} l-9,-4.5 v9 Z`} fill={P.line} />
      <line x1={ay} y1={box.y + box.h} x2={ay} y2={top - 6} stroke={P.line} strokeWidth={1.5} />
      <path d={`M${ay},${top - 10} l-4.5,9 h9 Z`} fill={P.line} />
      <text x={right + 6} y={ax - 10} textAnchor="end" fontSize={fs} fill={P.muted} fontStyle="italic">
        {nazwaX}
      </text>
      <text x={ay + 9} y={top - 2} fontSize={fs} fill={P.muted} fontStyle="italic">
        {nazwaY}
      </text>
      {liczbyX &&
        tx
          .filter((v) => Math.abs(v) > 1e-9 && X(v) < right - 8)
          .map((v) => (
            <text key={`tx${v}`} x={X(v)} y={ax + fs + 3} textAnchor="middle" fontSize={fs - 1} fill={P.dim}>
              {kwota(v, 2)}
            </text>
          ))}
      {liczbyY &&
        ty
          .filter((v) => Math.abs(v) > 1e-9 && Y(v) > top + 8)
          .map((v) => (
            <text key={`ty${v}`} x={ay - 6} y={Y(v)} dy="0.35em" textAnchor="end" fontSize={fs - 1} fill={P.dim}>
              {kwota(v, 2)}
            </text>
          ))}
      {o.x0 <= 0 && o.x1 >= 0 && o.y0 <= 0 && o.y1 >= 0 && (
        <text x={ay - 6} y={ax + fs + 3} textAnchor="end" fontSize={fs - 1} fill={P.dim}>
          0
        </text>
      )}
    </g>
  );
}

/** Identyfikator do `clipPath` – unikalny na stronie (kilka scen naraz), bez dwukropków z `useId`. */
export function useClipId(prefix: string): string {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/** Przeciąganie: `naRuch` dostaje położenie wskaźnika w układzie viewBox (także przy samym dotknięciu). */
export function useDrag(svgRef: RefObject<SVGSVGElement | null>, naRuch: (pt: { x: number; y: number }) => void) {
  const on = useRef(false);
  const move = (e: PointerEvent<SVGElement>) => {
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (pt) naRuch(pt);
  };
  const stop = () => {
    on.current = false;
  };
  return {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      on.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      move(e);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (on.current) move(e);
    },
    onPointerUp: stop,
    onPointerCancel: stop,
    // klik w uchwyt nie wybiera elementu (w przewodniku nie przełącza na „Odkrywaj”)
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
    style: { cursor: "grab", touchAction: "none" } as const,
  };
}

/** Uchwyt punktu do przeciągania: kropka z obwódką i większym, niewidocznym polem chwytu. */
export function Uchwyt({ x, y, kolor = P.accent, r = 8 }: { x: number; y: number; kolor?: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={24} fill="transparent" />
      <circle cx={x} cy={y} r={r + 6} fill={kolor} fillOpacity={0.16} stroke={kolor} strokeOpacity={0.55} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r} fill={kolor} stroke="#0b0a1c" strokeWidth={2.5} />
    </g>
  );
}
