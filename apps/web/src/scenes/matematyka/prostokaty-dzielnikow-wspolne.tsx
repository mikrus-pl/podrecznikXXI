/**
 * Wspólne narzędzia scen o podzielności kl. V (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * prostokaty-dzielnikow, sito-eratostenesa, skrzynie-99, drzewko-czynnikow, nwd-nww.
 *
 * - arytmetyka: dzielniki, liczby pierwsze, rozkład na czynniki, NWD, NWW,
 * - napis SVG z cyframi o stałej szerokości, przycisk SVG (klik i klawiatura),
 * - kolory znaczeniowe: pierwsza liczba (a) – niebieska, druga (b) – bursztynowa; akcent – to, na co patrzymy.
 */
import type { ReactNode } from "react";
import { FONT, P } from "./plansza";

/** Kolor drugiej liczby (b): spokojny bursztyn – odróżnia się od akcentu (limonka) i od a (niebieski). */
export const KOLOR_B = "#e9b85c";
/** Kolor pierwszej liczby (a). */
export const KOLOR_A = P.x;

export const clampInt = (v: unknown, min: number, max: number, fallback: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function dzielniki(n: number): number[] {
  const out: number[] = [];
  for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d);
  return out;
}

export function pierwsza(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** Najmniejszy dzielnik większy od 1 (dla liczby pierwszej – ona sama). */
export function najmniejszyCzynnik(n: number): number {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return d;
  return n;
}

/** Rozkład na czynniki pierwsze, rosnąco. */
export function czynniki(n: number): number[] {
  const out: number[] = [];
  let m = n;
  while (m > 1) {
    const p = najmniejszyCzynnik(m);
    out.push(p);
    m /= p;
  }
  return out;
}

export const nwd = (a: number, b: number): number => (b === 0 ? a : nwd(b, a % b));
export const nww = (a: number, b: number) => (a / nwd(a, b)) * b;

/** Zapis z potęgami: [2,2,3,5] → "2² · 3 · 5". */
const SUP = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
export function zPotegami(f: number[]): string {
  const m = new Map<number, number>();
  f.forEach((p) => m.set(p, (m.get(p) ?? 0) + 1));
  return [...m.entries()].map(([p, k]) => (k > 1 ? `${p}${String(k).split("").map((c) => SUP[Number(c)]).join("")}` : String(p))).join(" · ");
}

/** Odmiana: 1 dzielnik, 2–4 dzielniki, 5+ dzielników. */
export function odm(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const t = n % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
}

/** Napis SVG (cyfry o stałej szerokości, bez przechwytywania kliknięć). */
export function T({
  x,
  y,
  fs = 16,
  fill = P.text,
  anchor = "middle",
  weight = 400,
  opacity,
  children,
}: {
  x: number;
  y: number;
  fs?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={fs} fill={fill} textAnchor={anchor} fontWeight={weight} opacity={opacity} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
      {children}
    </text>
  );
}

/** Przycisk w rysunku SVG (działa myszą, palcem i klawiaturą). */
export function Btn({
  x,
  y,
  w,
  h = 36,
  label,
  onClick,
  disabled,
  primary,
  fs = 16,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  onClick(): void;
  disabled?: boolean;
  primary?: boolean;
  fs?: number;
}) {
  return (
    <g
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      style={{ cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.38 : 1 }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick();
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={primary ? P.accent : "rgba(242,241,248,0.08)"} fillOpacity={primary ? 0.16 : 1} stroke={primary ? P.accent : P.faint} strokeWidth={1.5} />
      <T x={x + w / 2} y={y + h / 2 + fs * 0.36} fs={fs} fill={primary ? P.accent : P.text} weight={600}>
        {label}
      </T>
    </g>
  );
}
