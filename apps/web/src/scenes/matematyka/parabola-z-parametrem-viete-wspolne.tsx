/**
 * Plik pomocniczy scen zespołu R2b (bez `.scene`, więc nie jest sceną; bez three.js):
 * `parabola-z-parametrem-viete`, `dwa-moduly-lamana`, `uklad-paraboli-i-prostej`.
 *
 * - `ulamekLubPrzyblizenie` – liczba jako ułamek zwykły o małym mianowniku (−1/2, 3/2) albo „≈ 1,76”,
 * - `trojmian` – zapis ax² + bx + c z liczbami po polsku (0,5x² − 2x + 1),
 * - `useDragSvg` – przeciąganie uchwytu w SVG (zatrzymuje kliknięcie, żeby nie przełączać przewodnika w „Odkrywaj”),
 * - `<Osie>` – siatka, osie ze strzałkami, podziałka i podpisy (osobne skale x i y).
 */
import { useRef, type PointerEvent, type RefObject } from "react";
import { FONT, P, liczba, svgPoint } from "./plansza";

/** Ułamek zwykły, gdy liczba ma mały mianownik (−1/2, 3, 2/3); inaczej „≈ 1,76”. */
export function ulamekLubPrzyblizenie(v: number, maxMian = 12): string {
  if (!Number.isFinite(v)) return "—";
  for (let d = 1; d <= maxMian; d++) {
    const p = Math.round(v * d);
    if (Math.abs(v * d - p) < 1e-9) {
      if (d === 1) return liczba(p, 0);
      return `${p < 0 ? "−" : ""}${Math.abs(p)}/${d}`;
    }
  }
  return `≈ ${liczba(v, 2)}`;
}

/** To samo, ale bez „≈” (do par współrzędnych w nawiasach). */
export const ulamekKrotko = (v: number) => ulamekLubPrzyblizenie(v).replace("≈ ", "");

/** Zapis trójmianu w zmiennej `z`: 2x² − 5x − 3, x² − 9, −x² + 4x, 0,5x² + 2x + 0,5. */
export function trojmian(a: number, b: number, c: number, z = "x"): string {
  const parts: string[] = [];
  const term = (k: number, s: string) => {
    if (Math.abs(k) < 1e-12) return;
    const abs = Math.abs(k);
    const coef = abs === 1 && s ? "" : liczba(abs);
    if (!parts.length) parts.push(`${k < 0 ? "−" : ""}${coef}${s}`);
    else parts.push(`${k < 0 ? "−" : "+"} ${coef}${s}`);
  };
  term(a, `${z}²`);
  term(b, z);
  term(c, "");
  return parts.length ? parts.join(" ") : "0";
}

/** Liczba w nawiasie, gdy ujemna (do podstawiania we wzór): (−3). */
export const wNawiasie = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

/**
 * Przeciąganie w SVG: `onMove` dostaje położenie wskaźnika w układzie viewBox (także przy samym kliknięciu).
 * Kliknięcie nie wędruje do `SvgPart` ani do tła (nie przełącza przewodnika w tryb „Odkrywaj”).
 */
export function useDragSvg(svgRef: RefObject<SVGSVGElement | null>, onMove: (pt: { x: number; y: number }) => void) {
  const on = useRef(false);
  const move = (e: PointerEvent<SVGElement>) => {
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (pt) onMove(pt);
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
    onClick: (e: { stopPropagation(): void }) => e.stopPropagation(),
    style: { cursor: "grab", touchAction: "none" as const },
  };
}

/** Wielokrotności `krok` w przedziale [od; do] (bez błędów zaokrągleń). */
export function podzialka(od: number, doV: number, krok: number): number[] {
  const out: number[] = [];
  const k0 = Math.ceil(od / krok - 1e-9);
  const k1 = Math.floor(doV / krok + 1e-9);
  for (let k = k0; k <= k1; k++) out.push(Math.round(k * krok * 1e6) / 1e6);
  return out;
}

/** Krok podziałki tak, żeby podpisy nie wchodziły na siebie: 1, 2, 5, 10, 20… */
export function krokPodpisow(zakres: number, px: number, minPx: number): number {
  for (const k of [0.5, 1, 2, 5, 10, 20, 50, 100]) if ((px / zakres) * k >= minPx) return k;
  return 200;
}

/** Siatka, osie ze strzałkami i podpisy. Oś x leży na y = 0 (albo na dole kadru), oś y na x = 0 (albo z lewej). */
export function Osie({
  L,
  R,
  T,
  B,
  X,
  Y,
  xmin,
  xmax,
  ymin,
  ymax,
  dx = 1,
  dy = 1,
  lx = 1,
  ly = 1,
  fs = 14,
  xName = "x",
  yName = "y",
  zero = true,
}: {
  L: number;
  R: number;
  T: number;
  B: number;
  X: (v: number) => number;
  Y: (v: number) => number;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  /** co ile linie siatki */
  dx?: number;
  dy?: number;
  /** co ile podpisy (wielokrotność, nie liczba linii) */
  lx?: number;
  ly?: number;
  fs?: number;
  xName?: string;
  yName?: string;
  /** podpis „0” przy początku układu */
  zero?: boolean;
}) {
  const yAx = ymin <= 0 && ymax >= 0 ? Y(0) : B;
  const xAx = xmin <= 0 && xmax >= 0 ? X(0) : L;
  const gx = podzialka(xmin, xmax, dx);
  const gy = podzialka(ymin, ymax, dy);
  const tx = podzialka(xmin, xmax, lx).filter((v) => Math.abs(v) > 1e-9 && X(v) < R - 18);
  const ty = podzialka(ymin, ymax, ly).filter((v) => Math.abs(v) > 1e-9 && Y(v) > T + 14 && Y(v) < B - 4);
  return (
    <g pointerEvents="none">
      {gx.map((v) => (
        <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
      ))}
      {gy.map((v) => (
        <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
      ))}
      {/* oś x */}
      <line x1={L} x2={R} y1={yAx} y2={yAx} stroke={P.line} strokeWidth={2.2} />
      <path d={`M${R + 2},${yAx} l-13,-6.5 v13 Z`} fill={P.line} />
      <text x={R - 4} y={yAx - 10} textAnchor="end" fontSize={fs + 3} fontWeight={700} fill={P.x} fontFamily={FONT}>
        {xName}
      </text>
      {tx.map((v) => (
        <g key={`tx${v}`}>
          <line x1={X(v)} x2={X(v)} y1={yAx - 4} y2={yAx + 4} stroke={P.line} strokeWidth={1.4} />
          <text x={X(v)} y={yAx + fs + 5} textAnchor="middle" fontSize={fs} fill={P.muted} fontFamily={FONT}>
            {liczba(v)}
          </text>
        </g>
      ))}
      {/* oś y */}
      <line x1={xAx} x2={xAx} y1={B} y2={T - 4} stroke={P.line} strokeWidth={2.2} />
      <path d={`M${xAx},${T - 8} l-6.5,13 h13 Z`} fill={P.line} />
      <text x={xAx + 10} y={T + 6} fontSize={fs + 3} fontWeight={700} fill={P.y} fontFamily={FONT}>
        {yName}
      </text>
      {ty.map((v) => (
        <g key={`ty${v}`}>
          <line x1={xAx - 4} x2={xAx + 4} y1={Y(v)} y2={Y(v)} stroke={P.line} strokeWidth={1.4} />
          <text x={xAx - 7} y={Y(v) + fs * 0.35} textAnchor="end" fontSize={fs} fill={P.muted} fontFamily={FONT}>
            {liczba(v)}
          </text>
        </g>
      ))}
      {zero && xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0 && (
        <text x={xAx - 6} y={yAx + fs + 5} textAnchor="end" fontSize={fs} fill={P.muted} fontFamily={FONT}>
          0
        </text>
      )}
    </g>
  );
}

/**
 * Ścieżka wykresu y = f(x) na przedziale [od; do]. Wartości przycinamy do ±`ylim` (podaj kilka razy więcej niż kadr –
 * resztę chowa clipPath); przerwa tylko tam, gdzie f nie istnieje (`ok` = false). Gałęzie hiperboli rysuj osobno.
 */
export function sciezka(
  f: (x: number) => number,
  od: number,
  doV: number,
  X: (v: number) => number,
  Y: (v: number) => number,
  ylim: number,
  n = 240,
  ok: (x: number) => boolean = () => true,
): string {
  let d = "";
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const x = od + ((doV - od) * i) / n;
    const y = f(x);
    if (!ok(x) || !Number.isFinite(y)) {
      pen = false;
      continue;
    }
    const yc = Math.max(-ylim, Math.min(ylim, y));
    d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(yc).toFixed(1)}`;
    pen = true;
  }
  return d;
}
