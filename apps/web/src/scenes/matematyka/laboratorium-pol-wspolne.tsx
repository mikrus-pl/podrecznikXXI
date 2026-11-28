/**
 * Wspólne narzędzia scen o polach wielokątów (laboratorium-pol, figury-zlozone) – plik pomocniczy, bez `.scene`.
 *
 * - geometria na kratce: punkty w jednostkach kratki (oś y do góry), obrót, rzut prostokątny, obwiednia,
 * - dopasowanie kratki do płótna (`dopasuj`) i zamiana na współrzędne viewBox,
 * - płynne przejście wartości (`useTween`) – suwak 0–100% można zatrzymać w połowie, a skok z kroku przewodnika
 *   odtwarza się jako krótka animacja (przy ograniczeniu ruchu od razu stan końcowy),
 * - kratka w tle, znaczek kąta prostego, napis z obwódką (czytelny na kratce).
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FONT, P, liczba } from "./plansza";

export type Pt = [number, number];

/** Kolory znaczeniowe wspólne dla wszystkich scen o polach: podstawa i wysokość zawsze tak samo. */
export const K = {
  podstawa: P.x, // podstawa (i przekątna e rombu)
  wysokosc: P.y, // wysokość (i przekątna f rombu)
  ruch: P.accent, // to, co przesuwamy, obracamy, dokładamy
  minus: P.warn, // to, co odejmujemy
} as const;

export const rot = (p: Pt, c: Pt, ang: number): Pt => {
  const s = Math.sin(ang);
  const co = Math.cos(ang);
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + dx * co - dy * s, c[1] + dx * s + dy * co];
};
export const add = (p: Pt, q: Pt): Pt => [p[0] + q[0], p[1] + q[1]];
export const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

/** Spodek prostopadłej z punktu `p` na prostą QR oraz położenie spodka na odcinku (0 = Q, 1 = R). */
export function spodek(p: Pt, q: Pt, r: Pt): { f: Pt; s: number } {
  const dx = r[0] - q[0];
  const dy = r[1] - q[1];
  const s = ((p[0] - q[0]) * dx + (p[1] - q[1]) * dy) / (dx * dx + dy * dy);
  return { f: [q[0] + s * dx, q[1] + s * dy], s };
}

export interface Box {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}
export function obwiednia(pts: Pt[]): Box {
  const b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
  pts.forEach(([x, y]) => {
    b.x0 = Math.min(b.x0, x);
    b.x1 = Math.max(b.x1, x);
    b.y0 = Math.min(b.y0, y);
    b.y1 = Math.max(b.y1, y);
  });
  return b;
}

/** Układ: skala kratki `k` (px viewBox na jednostkę) i położenie początku – figura wyśrodkowana w prostokącie `obszar`. */
export interface Uklad {
  k: number;
  X: (u: number) => number;
  Y: (v: number) => number;
  S: (p: Pt) => Pt;
  /** z viewBox do kratki */
  odwrotnie: (x: number, y: number) => Pt;
}
export function dopasuj(
  b: Box,
  obszar: { l: number; t: number; r: number; b: number },
  kMax = 64,
): Uklad {
  const bw = Math.max(1e-6, b.x1 - b.x0);
  const bh = Math.max(1e-6, b.y1 - b.y0);
  const k = Math.min(
    kMax,
    (obszar.r - obszar.l) / bw,
    (obszar.b - obszar.t) / bh,
  );
  const ox = (obszar.l + obszar.r) / 2 - ((b.x0 + b.x1) / 2) * k;
  const oy = (obszar.t + obszar.b) / 2 + ((b.y0 + b.y1) / 2) * k;
  const X = (u: number) => ox + u * k;
  const Y = (v: number) => oy - v * k;
  return {
    k,
    X,
    Y,
    S: (p) => [X(p[0]), Y(p[1])],
    odwrotnie: (x, y) => [(x - ox) / k, (oy - y) / k],
  };
}

export const sciezka = (pts: Pt[], S: (p: Pt) => Pt, zamknij = true) =>
  pts
    .map(
      (p, i) => `${i ? "L" : "M"}${S(p)[0].toFixed(1)},${S(p)[1].toFixed(1)}`,
    )
    .join(" ") + (zamknij ? " Z" : "");

/**
 * Płynne przejście do wartości docelowej. Małe zmiany (przeciąganie suwaka) idą prawie od razu,
 * duże skoki (nowy krok przewodnika) – ok. 0,7 s. `span` = typowy zakres wartości (do skalowania czasu).
 */
export function useTween(
  target: number,
  motion: number,
  span = 1,
  ms = 750,
): number {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    const from = cur.current;
    if (!motion || Math.abs(target - from) < 1e-9) {
      cur.current = target;
      setV(target);
      return;
    }
    const dur = ms * Math.min(1, 0.3 + Math.abs(target - from) / span);
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, now - t0) / dur);
      const e = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
      const x = from + (target - from) * e;
      cur.current = x;
      setV(x);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, motion, span, ms]);
  return v;
}

/** Kratka w tle (linie co 1 jednostkę), wyrównana do początku układu. */
export function Kratka({ W, H, u }: { W: number; H: number; u: Uklad }) {
  const lines: ReactNode[] = [];
  if (u.k < 6) return null;
  const i0 = Math.floor(u.odwrotnie(0, 0)[0]);
  const i1 = Math.ceil(u.odwrotnie(W, 0)[0]);
  const j0 = Math.floor(u.odwrotnie(0, H)[1]);
  const j1 = Math.ceil(u.odwrotnie(0, 0)[1]);
  for (let i = i0; i <= i1; i++)
    lines.push(<line key={`x${i}`} x1={u.X(i)} x2={u.X(i)} y1={0} y2={H} />);
  for (let j = j0; j <= j1; j++)
    lines.push(<line key={`y${j}`} y1={u.Y(j)} y2={u.Y(j)} x1={0} x2={W} />);
  return (
    <g stroke="rgba(242,241,248,0.085)" strokeWidth={1} pointerEvents="none">
      {lines}
    </g>
  );
}

/** Znaczek kąta prostego w punkcie `f` (viewBox), ramiona wzdłuż kierunków `u` i `v` (wektory jednostkowe w kratce). */
export function KatProsty({
  f,
  u,
  v,
  color,
  s = 13,
}: {
  f: Pt;
  u: Pt;
  v: Pt;
  color: string;
  s?: number;
}) {
  // kierunki w kratce → viewBox (oś y odwrócona)
  const ux = u[0] * s;
  const uy = -u[1] * s;
  const vx = v[0] * s;
  const vy = -v[1] * s;
  return (
    <path
      d={`M${f[0] + ux},${f[1] + uy} L${f[0] + ux + vx},${f[1] + uy + vy} L${f[0] + vx},${f[1] + vy}`}
      fill="none"
      stroke={color}
      strokeWidth={2}
      pointerEvents="none"
    />
  );
}

export const jednostkowy = (p: Pt, q: Pt): Pt => {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const l = Math.hypot(dx, dy) || 1;
  return [dx / l, dy / l];
};

/** Napis z ciemną obwódką – czytelny na kratce i na wypełnieniach. */
export function Napis({
  x,
  y,
  children,
  size = 18,
  fill = P.text,
  anchor = "middle",
  weight = 500,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontFamily={FONT}
      fontWeight={weight}
      stroke="rgba(10,9,26,0.9)"
      strokeWidth={5}
      strokeLinejoin="round"
      paintOrder="stroke"
      dominantBaseline="middle"
      pointerEvents="none"
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {children}
    </text>
  );
}

/** Długość z kratki w jednostce lekcji (np. 1 kratka = 5 cm). */
export const dl = (v: number, kratka: number) => liczba(v * kratka, 2);
export const pole = (v: number, kratka: number) =>
  liczba(v * kratka * kratka, 2);
