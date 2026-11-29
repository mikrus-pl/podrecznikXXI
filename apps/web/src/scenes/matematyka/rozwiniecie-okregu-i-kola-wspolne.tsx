/**
 * Pomocnik sceny `matematyka/rozwiniecie-okregu-i-kola` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * - ułamki zwykłe: część kąta pełnego (120° : 360° = 1/3) i współczynnik przy π („8π”, „2,4π”, „8/3 π”),
 * - odmiana „obrót / obroty / obrotów”, liczby z zerami na końcu („1,40”),
 * - napisy i ramka z wynikami w kroju portalu (napisy ≥ 16 j. viewBox – na telefonie ok. 13 px),
 * - odtwarzacz z pauzą i przycisk w scenie – gotowe z `biologia/kosc-laboratorium-wspolne` (też bez three.js).
 */
import { FONT, P, liczba } from "./plansza";

export { Guzik, napisGuzika, usePlay, type Faza } from "../biologia/kosc-laboratorium-wspolne";

/** Wielkości napisów (jednostki viewBox; viewBox ma wysokość 440, na telefonie skala ok. 0,8). */
export const FS = { h: 19, txt: 16, small: 15 } as const;

/* ───────────────────────── ułamki ───────────────────────── */

export interface Q {
  n: number;
  d: number;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Ułamek skrócony n/d (mianownik dodatni). */
export function q(n: number, d = 1): Q {
  const nn = Math.round(n);
  const dd = Math.round(d);
  const g = gcd(nn, dd) || 1;
  const s = dd < 0 ? -1 : 1;
  return { n: (s * nn) / g, d: (s * dd) / g };
}
/** Liczba dziesiętna (do trzech miejsc po przecinku) jako ułamek. */
export const qDec = (x: number) => q(Math.round(x * 1000), 1000);
export const qMul = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
export const qVal = (a: Q) => a.n / a.d;

/** Czy ułamek ma skończone rozwinięcie dziesiętne (mianownik tylko z dwójek i piątek). */
function skonczony(d: number) {
  let x = Math.abs(d);
  while (x > 1 && x % 2 === 0) x /= 2;
  while (x > 1 && x % 5 === 0) x /= 5;
  return x === 1;
}

/** Ułamek jako napis: „1/3”, „2”, „0,5” (ułamki dziesiętne tylko, gdy `dziesietny`). */
export function qText(a: Q, dziesietny = false): string {
  if (a.d === 1) return liczba(a.n, 0);
  if (dziesietny && skonczony(a.d)) return liczba(qVal(a), 4);
  return `${a.n}/${a.d}`;
}

/** Współczynnik przy π: 1 → „π”, 8 → „8π”, 12/5 → „2,4π”, 8/3 → „8/3 π”. */
export function piText(a: Q): string {
  if (a.n === 0) return "0";
  if (a.n === a.d) return "π";
  if (skonczony(a.d)) return `${liczba(qVal(a), 4)}π`;
  return `${a.n}/${a.d} π`;
}

/** Liczba z ustaloną liczbą miejsc po przecinku (z zerami na końcu): 1.4 → „1,40”. */
export const fix = (v: number, digits = 2) => v.toFixed(digits).replace(".", ",");

/** Odmiana: 1 obrót, 2–4 obroty (ale 12–14 obrotów), 5 obrotów; ułamek – „obrotu”. */
export function obrotow(n: number): string {
  if (!Number.isInteger(n)) return "obrotu";
  if (n === 1) return "obrót";
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? "obroty" : "obrotów";
}

/** Przybliżona szerokość napisu (do układania podpisów). */
export const szer = (t: string, fs: number = FS.txt) => t.length * fs * 0.55;

/* ───────────────────────── napisy ───────────────────────── */

export interface Linia {
  t: string;
  c?: string;
  b?: boolean;
}

/** Kilka linii tekstu jedna pod drugą (bez przechwytywania kliknięć). */
export function Linie({
  x,
  y,
  lines,
  fs = FS.txt,
  gap = 23,
  anchor = "start",
}: {
  x: number;
  y: number;
  lines: Linia[];
  fs?: number;
  gap?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <g pointerEvents="none">
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * gap} textAnchor={anchor} fontSize={fs} fontWeight={l.b ? 700 : 500} fill={l.c ?? P.text} fontFamily={FONT}>
          {l.t}
        </text>
      ))}
    </g>
  );
}

/** Pojedynczy napis. */
export function Napis({
  x,
  y,
  t,
  c = P.muted,
  fs = FS.txt,
  anchor = "middle",
  b = false,
}: {
  x: number;
  y: number;
  t: string;
  c?: string;
  fs?: number;
  anchor?: "start" | "middle" | "end";
  b?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={b ? 700 : 500} fill={c} fontFamily={FONT} pointerEvents="none">
      {t}
    </text>
  );
}

/** Nagłówek sceny: tytuł i (opcjonalnie) linia pod nim. */
export function Naglowek({ x, y, tytul, pod, podKolor = P.muted }: { x: number; y: number; tytul: string; pod?: string; podKolor?: string }) {
  return (
    <g pointerEvents="none">
      <text x={x} y={y} fontSize={FS.h} fontWeight={700} fill={P.text} fontFamily={FONT}>
        {tytul}
      </text>
      {pod && (
        <text x={x} y={y + 24} fontSize={FS.txt} fontWeight={500} fill={podKolor} fontFamily={FONT}>
          {pod}
        </text>
      )}
    </g>
  );
}

/** Ramka z wynikami (półprzezroczyste tło, linie tekstu). */
export function Ramka({ x, y, w, lines, gap = 23 }: { x: number; y: number; w: number; lines: Linia[]; gap?: number }) {
  const h = lines.length * gap + 14;
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx={14} fill={P.panel} stroke={P.faint} strokeWidth={1} />
      <Linie x={x + 14} y={y + 23} lines={lines} gap={gap} />
    </g>
  );
}
