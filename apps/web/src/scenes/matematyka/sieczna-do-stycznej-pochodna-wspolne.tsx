/**
 * Wspólne klocki scen analizy (SVG, bez three.js; plik pomocniczy – nie scena; zespół R4a):
 * `sieczna-do-stycznej-pochodna`, `optymalizacja-puszka-i-pole`, `reguly-pochodnych-prostokat-i-lancuch`.
 *
 * - `skala` – przeliczenie współrzędnych wykresu na viewBox i z powrotem,
 * - `sciezka` – wykres liczony z wzoru; w punktach nieciągłości (`przerwy`) i poza dziedziną linia się urywa,
 * - `Osie` – siatka, osie z podziałką i nazwami,
 * - `Wiersze` – panel z rachunkiem (napisy same się zwężają, gdy brakuje miejsca),
 * - `uchwyt` – przeciąganie punktu (zwraca położenie wskaźnika w viewBox),
 * - `prosta` – zapis równania prostej y = ax + b po polsku.
 */
import type { PointerEvent, RefObject } from "react";
import { FONT, P, liczba, svgPoint } from "./plansza";

export const TLO = "#0b0a17";
/** Kolory znaczeniowe wspólne dla scen analizy: funkcja rośnie / maleje. */
export const ROSNIE = P.accent;
export const MALEJE = P.warn;

export type Okno = { xa: number; xb: number; ya: number; yb: number };
export type Ramka = { L: number; T: number; R: number; B: number };

export function skala(o: Okno, r: Ramka) {
  const X = (x: number) => r.L + ((x - o.xa) / (o.xb - o.xa)) * (r.R - r.L);
  const Y = (y: number) => r.B - ((y - o.ya) / (o.yb - o.ya)) * (r.B - r.T);
  const invX = (px: number) => o.xa + ((px - r.L) / (r.R - r.L)) * (o.xb - o.xa);
  return { X, Y, invX };
}

/** „Ładny” odstęp podziałki: 1, 2 albo 5 razy potęga dziesięciu. */
export function krok(span: number, maxTicks: number): number {
  const raw = span / Math.max(1, maxTicks);
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

/**
 * Wykres funkcji jako ścieżka SVG. Linia urywa się w każdym punkcie z `przerwy` (asymptota, skok, dziura)
 * i tam, gdzie wartość nie istnieje. Wartości daleko poza oknem są obcinane (resztę chowa clipPath).
 */
export function sciezka(
  f: (x: number) => number,
  o: Okno,
  X: (x: number) => number,
  Y: (y: number) => number,
  przerwy: number[] = [],
  od = o.xa,
  doX = o.xb,
  n = 360,
): string {
  const span = o.yb - o.ya;
  const lo = o.ya - 2 * span;
  const hi = o.yb + 2 * span;
  const ciecia = [od, ...przerwy.filter((b) => b > od && b < doX).sort((u, v) => u - v), doX];
  const eps = (o.xb - o.xa) * 1e-6;
  let d = "";
  for (let k = 0; k + 1 < ciecia.length; k++) {
    const s = ciecia[k]! + (k > 0 || przerwy.includes(ciecia[k]!) ? eps : 0);
    const e = ciecia[k + 1]! - (k + 2 < ciecia.length || przerwy.includes(ciecia[k + 1]!) ? eps : 0);
    const m = Math.max(24, Math.round((n * (e - s)) / (doX - od)));
    let pen = false;
    for (let i = 0; i <= m; i++) {
      const x = s + ((e - s) * i) / m;
      const y = f(x);
      if (!Number.isFinite(y)) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(Math.max(lo, Math.min(hi, y))).toFixed(1)}`;
      pen = true;
    }
  }
  return d;
}

/** Siatka i osie z podziałką. Oś leży w zerze, a gdy zera nie ma w oknie – na brzegu ramki. */
export function Osie({
  o,
  r,
  nx = "x",
  ny = "y",
  fs = 14,
  maxX = 8,
  maxY = 6,
  jx,
  jy,
}: {
  o: Okno;
  r: Ramka;
  nx?: string;
  ny?: string;
  fs?: number;
  maxX?: number;
  maxY?: number;
  /** wymuszony odstęp podziałki */
  jx?: number;
  jy?: number;
}) {
  const { X, Y } = skala(o, r);
  const kx = jx ?? krok(o.xb - o.xa, maxX);
  const ky = jy ?? krok(o.yb - o.ya, maxY);
  const xs: number[] = [];
  for (let v = Math.ceil(o.xa / kx - 1e-9) * kx; v <= o.xb + 1e-9; v += kx) if (Math.abs(v) > 1e-9) xs.push(Math.round(v * 1e6) / 1e6);
  const ys: number[] = [];
  for (let v = Math.ceil(o.ya / ky - 1e-9) * ky; v <= o.yb + 1e-9; v += ky) if (Math.abs(v) > 1e-9) ys.push(Math.round(v * 1e6) / 1e6);
  const ax = X(Math.max(o.xa, Math.min(o.xb, 0)));
  const ay = Y(Math.max(o.ya, Math.min(o.yb, 0)));
  const pod = ay + fs + 6 <= r.B + fs + 8;
  return (
    <g pointerEvents="none">
      {xs.map((v) => (
        <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={r.T} y2={r.B} stroke={P.grid} />
      ))}
      {ys.map((v) => (
        <line key={`gy${v}`} x1={r.L} x2={r.R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
      ))}
      <line x1={r.L} x2={r.R + 4} y1={ay} y2={ay} stroke={P.line} strokeWidth={2} />
      <path d={`M${r.R + 8},${ay} l-12,-6 v12 Z`} fill={P.line} />
      <line x1={ax} x2={ax} y1={r.B} y2={r.T - 4} stroke={P.line} strokeWidth={2} />
      <path d={`M${ax},${r.T - 8} l-6,12 h12 Z`} fill={P.line} />
      {xs
        .filter((v) => X(v) < r.R - 6)
        .map((v) => (
          <g key={`tx${v}`}>
            <line x1={X(v)} x2={X(v)} y1={ay - 4} y2={ay + 4} stroke={P.line} strokeWidth={1.4} />
            <text x={X(v)} y={pod ? ay + fs + 5 : ay - 8} textAnchor="middle" fontSize={fs} fill={P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          </g>
        ))}
      {ys
        .filter((v) => Y(v) > r.T + 8)
        .map((v) => (
          <g key={`ty${v}`}>
            <line x1={ax - 4} x2={ax + 4} y1={Y(v)} y2={Y(v)} stroke={P.line} strokeWidth={1.4} />
            <text x={ax - 8} y={Y(v) + fs * 0.35} textAnchor="end" fontSize={fs} fill={P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          </g>
        ))}
      <text x={r.R + 6} y={ay - 10} textAnchor="end" fontSize={fs + 3} fontWeight={700} fill={P.x} fontFamily={FONT}>
        {nx}
      </text>
      <text x={ax + 10} y={r.T + 4} fontSize={fs + 3} fontWeight={700} fill={P.y} fontFamily={FONT}>
        {ny}
      </text>
    </g>
  );
}

export type Wiersz = { t: string; c?: string; b?: boolean };

/** Panel z rachunkiem: wiersze tekstu, które zwężają czcionkę, gdy napis nie mieści się w szerokości `w`. */
export function Wiersze({ rows, x, y, w, fs, rowH, srodek }: { rows: Wiersz[]; x: number; y: number; w: number; fs: number; rowH: number; srodek?: boolean }) {
  return (
    <>
      {rows.map((r, i) => (
        <text
          key={i}
          x={srodek ? x + w / 2 : x}
          y={y + i * rowH}
          textAnchor={srodek ? "middle" : "start"}
          fontSize={Math.max(12, Math.min(fs, (w - 6) / Math.max(1, r.t.length * 0.54)))}
          fontWeight={r.b ? 700 : 500}
          fill={r.c ?? P.text}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {r.t}
        </text>
      ))}
    </>
  );
}

/** Przeciąganie uchwytu: `na(x, y)` dostaje położenie wskaźnika we współrzędnych viewBox. */
export function uchwyt(svgRef: RefObject<SVGSVGElement | null>, na: (x: number, y: number) => void, kursor = "ew-resize") {
  let ciagnie = false;
  const ustaw = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (p) na(p.x, p.y);
  };
  return {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      ciagnie = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      ustaw(e);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (ciagnie || (e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) ustaw(e);
    },
    onPointerUp: () => {
      ciagnie = false;
    },
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
    style: { cursor: kursor, touchAction: "none" as const },
  };
}

/** Równanie prostej po polsku: „y = 4x − 4”, „y = −x + 2”, „y = 3”. */
export function prosta(a: number, b: number, d = 2): string {
  const za = Math.abs(a) < 1e-9 ? 0 : a;
  const zb = Math.abs(b) < 1e-9 ? 0 : b;
  if (za === 0) return `y = ${liczba(zb, d)}`;
  const wsp = Math.abs(Math.abs(za) - 1) < 1e-9 ? (za < 0 ? "−" : "") : liczba(za, d);
  if (zb === 0) return `y = ${wsp}x`;
  return `y = ${wsp}x ${zb < 0 ? "−" : "+"} ${liczba(Math.abs(zb), d)}`;
}

/**
 * Mnożnik czcionek drobnych podpisów: gdy płótno jest mniejsze od viewBox (telefon), rysunek się kurczy –
 * podpisy osi i pasków powiększamy tak, żeby na ekranie miały ok. 13 px (najwyżej 1,4 raza).
 */
export function powiekszenie(size: { w: number; h: number }, W: number, H: number): number {
  if (!size.w || !size.h) return 1;
  return wPrzedziale(1 / Math.min(size.w / W, size.h / H), 1, 1.4);
}

/** Liczba w nawiasie, gdy ujemna (do podstawiania we wzór). */
export const nw = (v: number, d = 2) => (v < 0 ? `(${liczba(v, d)})` : liczba(v, d));

/** Przycięcie do przedziału. */
export const wPrzedziale = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Odcinek prostej o nachyleniu `a` przez punkt (x0, y0), przycięty do okna (końce w jednostkach wykresu). */
export function odcinekWOknie(a: number, x0: number, y0: number, o: Okno): [number, number, number, number] {
  let xa = o.xa;
  let xb = o.xb;
  if (Math.abs(a) > 1e-9) {
    const t1 = x0 + (o.ya - y0) / a;
    const t2 = x0 + (o.yb - y0) / a;
    xa = Math.max(xa, Math.min(t1, t2));
    xb = Math.min(xb, Math.max(t1, t2));
  }
  return [xa, y0 + a * (xa - x0), xb, y0 + a * (xb - x0)];
}
