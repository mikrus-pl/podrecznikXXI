// zespół: c4b
/**
 * Wspólne rysowanie cukrów we wzorach Fischera i Hawortha (SVG, bez three.js – plik pomocniczy, nie scena).
 * Używają go: `chemia/fischer-do-hawortha-anomery`, `chemia/glikozyd-disacharydy`.
 *
 * - `KC` – kolory: węzeł szkieletu (atom C), grupa –OH, która w projekcji Fischera stoi po prawej / po lewej stronie
 *   łańcucha, atom H, tlen pierścienia, nowa (anomeryczna) grupa –OH = akcent portalu,
 * - `S` – wielkości napisów na płótnie 540 jednostek szerokości (24 j. ≈ 13 px na telefonie),
 * - `Wezel` – atom węgla szkieletu jako kółko z numerem (C-1…C-6),
 * - `Grupa` – podstawnik zapisany wzorem (OH, H, CH₂OH, O) wyśrodkowany w punkcie,
 * - `Kreska` – wiązanie między dwoma punktami, skrócone o promień węzła albo o połowę napisu,
 * - `szerokosc` – przybliżona szerokość wzoru w jednostkach rysunku.
 */
import { C, FONT, Wzor, rozbierzWzor } from "./svg-wspolne";

export type P = [number, number];

export const S = { big: 27, txt: 24, small: 23, num: 22 } as const;

export const KC = {
  wegiel: "#4a4d5e",
  wegielBrzeg: "rgba(235,238,255,0.55)",
  wiazanie: "rgba(235,238,255,0.72)",
  /** –OH po prawej stronie łańcucha w projekcji Fischera (pomarańczowa) */
  prawa: "#ff9f5a",
  /** –OH po lewej stronie łańcucha w projekcji Fischera (błękitna) */
  lewa: "#6fcde6",
  wodor: "#aeacc4",
  tlen: "#f0645a",
  /** nowa grupa –OH przy węglu anomerycznym, wiązanie glikozydowe – to, na co patrzymy */
  nowa: C.accent,
} as const;

export const R_WEZLA = 16;

/** Przybliżona szerokość wzoru (indeksy są mniejsze). */
export function szerokosc(s: string, size: number): number {
  return rozbierzWzor(s).reduce((w, k) => w + k.t.length * size * (k.poz === "zwykly" ? 0.62 : 0.42), 0);
}

/** Odległość od środka napisu do jego brzegu w kierunku (ux, uy) – prostokąt wokół wzoru. */
export function luka(s: string | null, size: number, ux: number, uy: number): number {
  if (s === null) return R_WEZLA + 3;
  const hw = szerokosc(s, size) / 2 + 3;
  const hh = size * 0.5;
  const tx = Math.abs(ux) > 1e-6 ? hw / Math.abs(ux) : Infinity;
  const ty = Math.abs(uy) > 1e-6 ? hh / Math.abs(uy) : Infinity;
  return Math.min(tx, ty) + 3;
}

/** Wiązanie a–b: `la`, `lb` – napis na końcu (null = węzeł węgla). `krotnosc` 2 – podwójne. */
export function Kreska({
  a,
  b,
  la = null,
  lb = null,
  size = S.txt,
  krotnosc = 1,
  szer = 3.2,
  kolor = KC.wiazanie,
  opacity = 1,
}: {
  a: P;
  b: P;
  la?: string | null;
  lb?: string | null;
  size?: number;
  krotnosc?: 1 | 2;
  szer?: number;
  kolor?: string;
  opacity?: number;
}) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const ga = luka(la, size, ux, uy);
  const gb = luka(lb, size, ux, uy);
  if (ga + gb >= L - 2) return null;
  const x1 = a[0] + ux * ga;
  const y1 = a[1] + uy * ga;
  const x2 = b[0] - ux * gb;
  const y2 = b[1] - uy * gb;
  const offs = krotnosc === 2 ? [-4.2, 4.2] : [0];
  return (
    <g opacity={opacity} pointerEvents="none">
      {offs.map((o, i) => (
        <line key={i} x1={x1 - uy * o} y1={y1 + ux * o} x2={x2 - uy * o} y2={y2 + ux * o} stroke={kolor} strokeWidth={szer} strokeLinecap="round" />
      ))}
    </g>
  );
}

/** Atom węgla szkieletu: kółko z numerem. `wyroznij` – obwódka w kolorze akcentu. */
export function Wezel({ x, y, n, wyroznij = false, opacity = 1 }: { x: number; y: number; n: number; wyroznij?: boolean; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={R_WEZLA} fill={KC.wegiel} stroke={wyroznij ? KC.nowa : KC.wegielBrzeg} strokeWidth={wyroznij ? 3.2 : 1.4} />
      <text x={x} y={y + S.num * 0.36} textAnchor="middle" fontSize={S.num} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
        {String(n)}
      </text>
    </g>
  );
}

/** Podstawnik zapisany wzorem, wyśrodkowany w punkcie (x, y). */
export function Grupa({ x, y, s, kolor = C.text, size = S.txt, opacity = 1, weight = 650 }: { x: number; y: number; s: string; kolor?: string; size?: number; opacity?: number; weight?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wzor x={x} y={y + size * 0.35} s={s} size={size} color={kolor} anchor="middle" weight={weight} />
    </g>
  );
}

/** Zwykły napis w kroju portalu. */
export function Napis({
  x,
  y,
  children,
  size = S.small,
  kolor = C.muted,
  anchor = "start",
  weight = 500,
  opacity,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  kolor?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={kolor} fontFamily={FONT} textAnchor={anchor} fontWeight={weight} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

export const lerpP = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
