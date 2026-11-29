/**
 * Pomocniki scen „punkty-procentowe” i „lokata-i-podatek” (SVG, kl. VII) – plik pomocniczy, nie scena.
 * Bez three.js: importuje tylko `./plansza`.
 *
 * - kwoty i procenty po polsku (przecinek dziesiętny, odstępy co trzy cyfry od pięciu cyfr, „121,50 zł”),
 * - napis z kolorowych kawałków dopasowany do szerokości (`Linia`), klamry z podpisem,
 * - kolory znaczeniowe wspólne dla obu scen (`K`): ta sama rzecz = ten sam kolor.
 */
import type { ReactNode } from "react";
import { FONT, P, liczba } from "./plansza";

export const NBSP = " ";

/**
 * Kolory znaczeniowe:
 * - poziom / kwota, którą znamy – jasny neutralny,
 * - zmiana (dodany albo odjęty kawałek), szukana całość, pieniądze „na rękę” – akcent,
 * - baza 100% („od czego liczymy procent”) – niebieski,
 * - podatek i tempo zmian (stopa w %) – fioletowy,
 * - pułapka, ukryty koszt – różowy (oszczędnie).
 */
export const K = {
  poziom: "rgba(242,241,248,0.2)",
  poziomMocny: "rgba(242,241,248,0.34)",
  zmiana: P.accent,
  baza: P.x,
  podatek: P.y,
  tempo: P.y,
  pulapka: P.warn,
  ciemny: "#0b0a17",
} as const;

export const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : d;
};
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const r2 = (v: number) => Math.round(v * 100) / 100;

const grupuj = (ip: string) => (ip.length > 4 ? ip.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) : ip);

/** Liczba po polsku z odstępami co trzy cyfry (od pięciu cyfr), do `maxDigits` miejsc po przecinku. */
export function kw(v: number, maxDigits = 2): string {
  const s = liczba(v, maxDigits);
  const neg = s.startsWith("−");
  const [ip, dp] = (neg ? s.slice(1) : s).split(",");
  return (neg ? "−" : "") + grupuj(ip ?? "0") + (dp ? `,${dp}` : "");
}

/** Kwota w złotych: całe złote bez przecinka, inaczej dwa miejsca po przecinku (121,50 zł). */
export function zl(v: number): string {
  const r = r2(v);
  if (Number.isInteger(r)) return `${kw(r, 0)} zł`;
  const [ip, dp] = Math.abs(r).toFixed(2).split(".");
  return `${r < 0 ? "−" : ""}${grupuj(ip ?? "0")},${dp} zł`;
}

/** Wielkość z jednostką: złote jak `zl`, inne jednostki (km, kg) bez zbędnych zer. */
export function ile(v: number, jedn: string): string {
  if (jedn === "zł") return zl(v);
  return jedn ? `${kw(v, 2)} ${jedn}` : kw(v, 2);
}

/** Procent: „12%”, „2,5%”, „116,48%”. */
export const pct = (v: number, d = 2) => `${kw(v, d)}%`;

/** Mnożnik zmiany: 1,2 · 0,8 · 1,1648. */
export const mn = (v: number) => liczba(v, 4);

/** Środek napisu przesunięty tak, żeby napis (o szacowanej szerokości) nie wyszedł poza [lo, hi]. */
export function srodek(x: number, t: string, fs: number, lo: number, hi: number, bold = true) {
  const half = Math.min(hi - lo, t.length * fs * (bold ? 0.58 : 0.54)) / 2;
  return clamp(x, lo + half, hi - half);
}

/** Rozmiar czcionki, przy którym napis zmieści się w szerokości `w`. */
export const fit = (t: string, base: number, w: number, bold = false) => Math.min(base, w / (Math.max(1, t.length) * (bold ? 0.58 : 0.54)));

/** Kawałek linii: `c` – kolor, `b: false` – zwykła grubość, `opc` – można go pominąć, gdy linia jest za ciasna. */
export type Kaw = { s: string; c?: string; b?: boolean; opc?: boolean };

/**
 * Linia złożona z kolorowych kawałków, zmniejszana, gdy nie mieści się w `maxW`.
 * Gdy czcionka spadłaby poniżej `minFs`, kawałki oznaczone `opc` (dopiski w nawiasach) są pomijane.
 */
export function Linia({
  parts: parts0,
  x,
  y,
  fs: fs0,
  maxW,
  anchor = "middle",
  weight = 700,
  minFs = 16,
}: {
  parts: Kaw[];
  x: number;
  y: number;
  fs: number;
  maxW: number;
  anchor?: "middle" | "start" | "end";
  weight?: number;
  minFs?: number;
}) {
  const bold = weight >= 600;
  const pelna = parts0.map((p) => p.s).join("");
  const parts = fit(pelna, fs0, maxW, bold) < minFs ? parts0.filter((p) => !p.opc) : parts0;
  const t = parts.map((p) => p.s).join("");
  const fs = fit(t, fs0, maxW, bold);
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={weight} fontFamily={FONT} pointerEvents="none">
      {parts.map((p, i) => (
        <tspan key={i} fill={p.c ?? P.text} fontWeight={p.b === false ? 500 : undefined}>
          {p.s}
        </tspan>
      ))}
    </text>
  );
}

/** Napis jednokolorowy dopasowany do szerokości; `alt` – krótsza wersja, gdy pełna byłaby mniejsza niż `minFs`. */
export function Napis({
  t: t0,
  alt,
  x,
  y,
  fs,
  maxW,
  c = P.text,
  anchor = "middle",
  weight = 600,
  minFs = 14,
}: {
  t: string;
  alt?: string;
  x: number;
  y: number;
  fs: number;
  maxW: number;
  c?: string;
  anchor?: "middle" | "start" | "end";
  weight?: number;
  minFs?: number;
}) {
  const bold = weight >= 600;
  const t = alt !== undefined && fit(t0, fs, maxW, bold) < minFs ? alt : t0;
  if (!t) return null;
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fit(t, fs, maxW, bold)} fontWeight={weight} fill={c} fontFamily={FONT} pointerEvents="none">
      {t}
    </text>
  );
}

/** Pozioma klamra od x1 do x2 na wysokości y; `dir` = 1 – ramiona w górę (klamra pod czymś), −1 – w dół. */
export function KlamraPozioma({ x1, x2, y, dir = 1, color, children }: { x1: number; x2: number; y: number; dir?: 1 | -1; color: string; children?: ReactNode }) {
  const a = Math.min(x1, x2);
  const b = Math.max(x1, x2);
  const mx = (a + b) / 2;
  return (
    <g pointerEvents="none">
      <path d={`M${a},${y - dir * 8} L${a},${y} L${b},${y} L${b},${y - dir * 8} M${mx},${y} L${mx},${y + dir * 6}`} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
      {children}
    </g>
  );
}

/** Pionowa klamra od y1 do y2 przy x; `dir` = 1 – ramiona w lewo (klamra po prawej stronie słupka), −1 – w prawo. */
export function KlamraPionowa({ x, y1, y2, dir = 1, color }: { x: number; y1: number; y2: number; dir?: 1 | -1; color: string }) {
  const a = Math.min(y1, y2);
  const b = Math.max(y1, y2);
  const my = (a + b) / 2;
  return (
    <path
      d={`M${x - dir * 7},${a} L${x},${a} L${x},${b} L${x - dir * 7},${b} M${x},${my} L${x + dir * 6},${my}`}
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinejoin="round"
      pointerEvents="none"
    />
  );
}

/** Płynne pojawianie się i przesuwanie elementów (bez ruchu przy ograniczeniu animacji). */
export function PpCss() {
  return (
    <style>{`
      .pp-fade { transition: opacity .45s ease; }
      .pp-move { transition: transform .7s cubic-bezier(.3,.7,.2,1); }
      @media (prefers-reduced-motion: reduce) { .pp-fade, .pp-move { transition: none; } }
    `}</style>
  );
}

/** Odmiana: 1 rata, 2–4 raty (ale 12–14 rat), 5+ rat. */
export function odm(n: number, [jeden, kilka, wiele]: [string, string, string]) {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
}
