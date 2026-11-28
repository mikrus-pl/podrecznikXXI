/**
 * Wspólne narzędzia scen ułamkowych zespołu O5 (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * `wspolny-mianownik`, `siatka-mnozenia-ulamkow`, `nalewanie-kubkow`.
 *
 * - `Wzor`: wzór w SVG złożony z napisów i piętrowych ułamków (licznik nad kreską, mianownik pod nią),
 * - `Siatka`: prostokąt pocięty na kratki – „stare” cięcia ciągłą linią, „nowe” (dołożone) przerywaną,
 * - arytmetyka ułamków: `nwd`, `nww`, `skroc`, `mieszana`,
 * - `useLinear`: płynne przejście ze stałą prędkością (nalewanie kubek po kubku).
 *
 * Kolory znaczeniowe (te same we wszystkich trzech scenach):
 * pierwszy ułamek / pionowe paski – `P.x` (błękit), drugi ułamek / poziome pasy – `P.y` (fiolet),
 * wynik (część wspólna, iloczyn, napełnione kubki) – `P.accent`.
 */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { FONT, P } from "./plansza";

/* ───────────────────────── arytmetyka ───────────────────────── */

export const nwd = (a: number, b: number): number => {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) [a, b] = [b, a % b];
  return a || 1;
};
export const nww = (a: number, b: number) => (a * b) / nwd(a, b);

/** Ułamek skrócony do postaci nieskracalnej. */
export function skroc(l: number, m: number): [number, number] {
  const g = nwd(l, m);
  return [l / g, m / g];
}

/** Ułamek zwykły (licznik, mianownik, opcjonalnie całości). Licznik i mianownik mogą być napisami, np. "2·3". */
export interface Fr {
  l: number | string;
  m: number | string;
  c?: number;
  color?: string;
}

/** Postać nieskracalna z wyłączonymi całościami; liczba całkowita → `c` bez ułamka (l = 0). */
export function mieszana(l: number, m: number): Fr {
  const [a, b] = skroc(l, m);
  const c = Math.floor(a / b);
  return { c, l: a - c * b, m: b };
}

/** Liczba całkowita z ułamka (gdy mianownik dzieli licznik). */
export const calkowita = (l: number, m: number) => (l % m === 0 ? l / m : null);

/** Odmiana rzeczownika po liczebniku: 1 kratka, 2 kratki, 5 kratek (12–14 → forma „wiele”). */
export function odm(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? few : many;
}
const KR = ["kratka", "kratki", "kratek"] as const;
/** „12 kratek”, „24 kratki”. */
export const kratek = (n: number) => `${n} ${odm(n, ...KR)}`;

export const clampInt = (v: unknown, lo: number, hi: number, fallback = lo) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : fallback;
};

/** "2/3" → [2, 3]; "2" → [2, 1]. */
export function parseFr(v: unknown, fallback: [number, number]): [number, number] {
  if (typeof v === "number" && Number.isFinite(v)) return [v, 1];
  const s = String(v ?? "").trim();
  const m = /^(\d+)\s*\/\s*(\d+)$/.exec(s);
  if (m) return [Number(m[1]), Math.max(1, Number(m[2]))];
  if (/^\d+$/.test(s)) return [Number(s), 1];
  return fallback;
}

/**
 * Przelicznik „piksele na ekranie → jednostki viewBox”: na małym płótnie rysunek jest pomniejszony,
 * więc napisy dostają w viewBox odpowiednio większy rozmiar (tak, by na telefonie miały ok. tyle pikseli, ile chcemy).
 */
export function fontScale(size: { w: number; h: number }, W: number, H: number) {
  const s = size.w && size.h ? Math.min(size.w / W, size.h / H) : 1;
  const k = 1 / Math.min(1, Math.max(0.62, s));
  return (px: number) => px * k;
}

/* ───────────────────────── wzór ───────────────────────── */

/** Element wzoru: napis, liczba, ułamek albo napis z własnym kolorem / skalą (np. duży nawias). */
export type Tok = string | number | Fr | { t: string; color?: string; scale?: number; weight?: number; dy?: number };

const isFr = (t: Tok): t is Fr => typeof t === "object" && "l" in t && "m" in t;
const DIGIT = 0.6; // szerokość cyfry w em (Inter)
const textW = (s: string, fs: number) =>
  [...s].reduce((w, ch) => w + (ch === " " ? 0.28 : /[·:]/.test(ch) ? 0.42 : /[=+−<>]/.test(ch) ? 0.66 : /[()]/.test(ch) ? 0.36 : /[¹²³⁴]/.test(ch) ? 0.4 : DIGIT) * fs, 0);

function tokW(t: Tok, fs: number): number {
  if (isFr(t)) {
    const nf = fs * 0.82;
    const lw = textW(String(t.l), nf);
    const mw = textW(String(t.m), nf);
    const whole = t.c ? textW(String(t.c), fs) + fs * 0.08 : 0;
    const showFrac = !(t.c && t.l === 0);
    return whole + (showFrac ? Math.max(lw, mw) + fs * 0.34 : 0);
  }
  if (typeof t === "object") return textW(t.t, fs * (t.scale ?? 1));
  return textW(String(t), fs);
}

export interface WzorProps {
  x: number;
  /** linia bazowa zwykłego tekstu; kreska ułamkowa jest nieco wyżej (na wysokości znaku „=”) */
  y: number;
  tokens: Tok[];
  fs?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  /** maksymalna szerokość – większy wzór zostanie proporcjonalnie zmniejszony */
  maxW?: number;
  weight?: number;
  gap?: number;
}

/** Szerokość wzoru w jednostkach viewBox (do układania kilku wzorów obok siebie). */
export function wzorWidth(tokens: Tok[], fs: number, gap = 0.22) {
  return tokens.reduce<number>((w, t, i) => w + tokW(t, fs) + (i ? gap * fs : 0), 0);
}

export function Wzor({ x, y, tokens, fs: fs0 = 22, color = P.text, anchor = "middle", maxW, weight = 700, gap = 0.22 }: WzorProps) {
  let fs = fs0;
  let total = wzorWidth(tokens, fs, gap);
  if (maxW && total > maxW) {
    fs = (fs * maxW) / total;
    total = maxW;
  }
  let cx = anchor === "start" ? x : anchor === "end" ? x - total : x - total / 2;
  const axis = y - fs * 0.32;
  const out: ReactNode[] = [];
  tokens.forEach((t, i) => {
    if (i) cx += gap * fs;
    const w = tokW(t, fs);
    if (isFr(t)) {
      const col = t.color ?? color;
      const nf = fs * 0.82;
      let fx = cx;
      if (t.c) {
        out.push(
          <text key={`${i}c`} x={fx} y={y} fontSize={fs} fontWeight={weight} fill={col} fontFamily={FONT}>
            {t.c}
          </text>,
        );
        fx += textW(String(t.c), fs) + fs * 0.08;
      }
      if (!(t.c && t.l === 0)) {
        const fw = Math.max(textW(String(t.l), nf), textW(String(t.m), nf)) + fs * 0.34;
        const mid = fx + fw / 2;
        out.push(
          <g key={i} fill={col} fontFamily={FONT} fontWeight={weight} fontSize={nf} textAnchor="middle">
            <text x={mid} y={axis - fs * 0.16}>
              {t.l}
            </text>
            <rect x={fx + fs * 0.06} y={axis - fs * 0.045} width={fw - fs * 0.12} height={Math.max(1.6, fs * 0.075)} rx={1} />
            <text x={mid} y={axis + fs * 0.16 + nf * 0.74}>
              {t.m}
            </text>
          </g>,
        );
      }
    } else {
      const o = typeof t === "object" ? t : { t: String(t) };
      const s = o.scale ?? 1;
      out.push(
        <text
          key={i}
          x={cx}
          y={y + (s !== 1 ? (s - 1) * fs * 0.28 : 0) + (o.dy ?? 0) * fs}
          fontSize={fs * s}
          fontWeight={o.weight ?? (s > 1 ? 300 : weight)}
          fill={o.color ?? color}
          fontFamily={FONT}
        >
          {o.t}
        </text>,
      );
    }
    cx += w;
  });
  return <g pointerEvents="none">{out}</g>;
}

/* ───────────────────────── siatka ───────────────────────── */

export interface SiatkaProps {
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  rows: number;
  /** kolor kratki (kolumna, wiersz) albo null */
  fill?: (c: number, r: number) => string | null;
  fillOpacity?: (c: number, r: number) => number;
  /** co ile kolumn / wierszy biegnie „stare” cięcie (ciągłe); pozostałe linie to cięcia dołożone (przerywane) */
  colStep?: number;
  rowStep?: number;
  /** kolor dołożonych cięć */
  newColor?: string;
  /** klucz – zmiana powoduje łagodne pojawienie się dołożonych cięć */
  animKey?: string | number;
  numer?: (c: number, r: number) => number | null;
  numColor?: string;
  rx?: number;
  outline?: string;
  outlineWidth?: number;
}

export function Siatka({
  x,
  y,
  w,
  h,
  cols,
  rows,
  fill,
  fillOpacity,
  colStep = 1,
  rowStep = 1,
  newColor = P.accent,
  animKey,
  numer,
  numColor = "#0b0a17",
  rx = 6,
  outline = P.line,
  outlineWidth = 2.5,
}: SiatkaProps) {
  const uid = useId();
  const cw = w / cols;
  const ch = h / rows;
  const cells: ReactNode[] = [];
  const nums: ReactNode[] = [];
  const nfs = Math.min(cw, ch) * 0.46;
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) {
      const col = fill?.(c, r);
      if (col)
        cells.push(
          <rect key={`${c}-${r}`} x={x + c * cw} y={y + r * ch} width={cw + 0.4} height={ch + 0.4} fill={col} fillOpacity={fillOpacity?.(c, r) ?? 0.6} />,
        );
      const n = numer?.(c, r);
      if (n != null && nfs >= 9)
        nums.push(
          <text key={`n${c}-${r}`} x={x + (c + 0.5) * cw} y={y + (r + 0.5) * ch + nfs * 0.36} textAnchor="middle" fontSize={Math.min(nfs, 20)} fontWeight={700} fill={numColor} fontFamily={FONT}>
            {n}
          </text>,
        );
    }
  const oldLines: ReactNode[] = [];
  const newLines: ReactNode[] = [];
  for (let c = 1; c < cols; c++) {
    const el = <line key={`c${c}`} x1={x + c * cw} x2={x + c * cw} y1={y} y2={y + h} />;
    (c % colStep === 0 ? oldLines : newLines).push(el);
  }
  for (let r = 1; r < rows; r++) {
    const el = <line key={`r${r}`} x1={x} x2={x + w} y1={y + r * ch} y2={y + r * ch} />;
    (r % rowStep === 0 ? oldLines : newLines).push(el);
  }
  const clip = `wm-clip-${uid.replace(/:/g, "")}`;
  return (
    <g>
      <clipPath id={clip}>
        <rect x={x} y={y} width={w} height={h} rx={rx} />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="rgba(242,241,248,0.04)" />
      <g clipPath={`url(#${clip})`}>{cells}</g>
      <g stroke={P.line} strokeOpacity={0.8} strokeWidth={2}>
        {oldLines}
      </g>
      <g key={animKey} className="wm-nowe" stroke={newColor} strokeOpacity={0.85} strokeWidth={1.6} strokeDasharray="5 4">
        {newLines}
      </g>
      <g pointerEvents="none">{nums}</g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={outline} strokeWidth={outlineWidth} />
    </g>
  );
}

/** Styl wspólny: łagodne pojawianie się dołożonych cięć (bez ruchu przy ograniczeniu animacji). */
export const SIATKA_CSS = `
  .wm-nowe { animation: wm-in .6s ease-out both; }
  .wm-fade { transition: opacity .4s; }
  @keyframes wm-in { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .wm-nowe { animation: none; } .wm-fade { transition: none; } }
`;

/* ───────────────────────── ruch ze stałą prędkością ───────────────────────── */

/** Wartość dążąca do `target` ze stałą prędkością `speed` (jednostek na sekundę). Bez ruchu, gdy `enabled` = false. */
export function useLinear(target: number, speed: number, enabled = true): number {
  const [v, setV] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    if (!enabled) {
      ref.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = target - ref.current;
      const s = speed * dt;
      ref.current = Math.abs(d) <= s ? target : ref.current + Math.sign(d) * s;
      setV(ref.current);
      if (ref.current !== target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, speed, enabled]);
  return v;
}
