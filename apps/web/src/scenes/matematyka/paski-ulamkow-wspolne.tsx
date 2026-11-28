/**
 * Wspólne elementy scen `paski-ulamkow` i `rozmienianie-calosci` (plik pomocniczy – bez `.scene`, więc nie jest sceną).
 *
 * - kolory ułamków klasy IV (te same co w scenach z pizzą i na osi): licznik limonkowy, mianownik błękitny,
 *   części wzięte – limonkowo-miętowy gradient, części niewzięte – przygaszone,
 * - zapis ułamków, liczb mieszanych i całych działań w SVG (ułamek „piętrowy”),
 * - definicje gradientów i kreskowania (z unikalnymi id – na stronie może być kilka scen naraz).
 */
import { useId, type ReactNode } from "react";
import { KOLOR } from "./wspolne-2d";

export const FONT_NUM = "Unbounded, Inter, sans-serif";
export const FONT_TXT = "Inter, system-ui, sans-serif";

export const K = {
  licznik: KOLOR.lime,
  mianownik: KOLOR.cyan,
  text: KOLOR.text,
  muted: KOLOR.muted,
  dim: "rgba(244,242,255,0.38)",
  pusty: "rgba(255,255,255,0.06)",
  obrys: "rgba(244,242,255,0.55)",
  tlo: "#0b0a17",
  akcent: KOLOR.lime,
  /** sun – tylko do jednego wskazania „tu patrz” (np. wspólna długość) */
  wskaz: KOLOR.sun,
} as const;

/** Unikalne id definicji SVG (gradienty, wzory) dla jednego wystąpienia sceny. */
export function useDefsIds(prefix: string) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  return {
    on: `${prefix}-on-${raw}`,
    hatch: `${prefix}-hatch-${raw}`,
    choc: `${prefix}-choc-${raw}`,
  };
}

/** Gradient części wziętych, kreskowanie części dokładanych/zabieranych, czekolada. */
export function FractionDefs({ ids }: { ids: ReturnType<typeof useDefsIds> }) {
  return (
    <defs>
      <linearGradient id={ids.on} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c6ff3d" />
        <stop offset="1" stopColor="#2ee59d" />
      </linearGradient>
      <pattern id={ids.hatch} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" fill="rgba(198,255,61,0.22)" />
        <rect width="6" height="12" fill="#c6ff3d" />
      </pattern>
      <linearGradient id={ids.choc} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a5a3c" />
        <stop offset="1" stopColor="#5a3522" />
      </linearGradient>
    </defs>
  );
}

/* ───────────────────────── zapis działań ───────────────────────── */

export type Tok =
  | { t: "n"; v: string | number; c?: string } // liczba (całości) albo słowo
  | { t: "op"; v: string } // + − = < > ·
  | { t: "f"; n: string | number; d: string | number; c?: number | string; hn?: boolean; hd?: boolean } // ułamek (c = całości → liczba mieszana)
  | { t: "txt"; v: string; c?: string }; // zwykły tekst (mniejszy)

const DIG = 0.74; // szerokość cyfry Unbounded względem rozmiaru czcionki

function tokWidth(t: Tok, fs: number): number {
  if (t.t === "op") return fs * 1.05;
  if (t.t === "n") return String(t.v).length * fs * DIG + 4;
  if (t.t === "txt") return t.v.length * fs * 0.4 + 2;
  const ff = fs * 0.8;
  const w = Math.max(String(t.n).length, String(t.d).length) * ff * DIG + 12;
  const c = t.c !== undefined && t.c !== "" ? String(t.c).length * fs * DIG + 4 : 0;
  return w + c;
}

/** Szerokość zapisu (do centrowania i skalowania). */
export function formulaWidth(toks: Tok[], fs: number) {
  return toks.reduce((s, t) => s + tokWidth(t, fs), 0);
}

/**
 * Działanie zapisane w jednym wierszu, wyśrodkowane w `cx`; `y` to linia kreski ułamkowej.
 * Gdy zapis byłby szerszy niż `maxW`, czcionka się zmniejsza.
 */
export function Formula({ toks, cx, y, fs: fs0 = 34, maxW = 10000, anchor = "middle" }: { toks: Tok[]; cx: number; y: number; fs?: number; maxW?: number; anchor?: "middle" | "start" }) {
  const w0 = formulaWidth(toks, fs0);
  const fs = w0 > maxW ? (fs0 * maxW) / w0 : fs0;
  const w = formulaWidth(toks, fs);
  let x = anchor === "middle" ? cx - w / 2 : cx;
  const out: ReactNode[] = [];
  toks.forEach((t, i) => {
    const tw = tokWidth(t, fs);
    if (t.t === "op") {
      out.push(
        <text key={i} x={x + tw / 2} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={K.muted} fontFamily={FONT_TXT}>
          {t.v}
        </text>,
      );
    } else if (t.t === "n") {
      out.push(
        <text key={i} x={x + tw / 2} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={t.c ?? K.text} fontFamily={FONT_NUM}>
          {t.v}
        </text>,
      );
    } else if (t.t === "txt") {
      out.push(
        <text key={i} x={x + tw / 2} y={y + fs * 0.3} textAnchor="middle" fontSize={fs * 0.62} fontWeight={600} fill={t.c ?? K.muted} fontFamily={FONT_TXT}>
          {t.v}
        </text>,
      );
    } else {
      const ff = fs * 0.8;
      const hasC = t.c !== undefined && t.c !== "";
      const cw = hasC ? String(t.c).length * fs * DIG + 4 : 0;
      if (hasC)
        out.push(
          <text key={`${i}c`} x={x + cw / 2} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.text} fontFamily={FONT_NUM}>
            {t.c}
          </text>,
        );
      out.push(<Frac key={i} x={x + cw + (tw - cw) / 2} y={y} n={t.n} d={t.d} fs={ff} hn={t.hn} hd={t.hd} />);
    }
    x += tw;
  });
  return <g>{out}</g>;
}

/** Ułamek piętrowy: licznik limonkowy, mianownik błękitny; `y` = kreska ułamkowa. */
export function Frac({ x, y, n, d, fs = 28, hn, hd, opacity }: { x: number; y: number; n: string | number; d: string | number; fs?: number; hn?: boolean; hd?: boolean; opacity?: number }) {
  const w = Math.max(String(n).length, String(d).length) * fs * DIG + 6;
  return (
    <g opacity={opacity}>
      <text x={x} y={y - fs * 0.22} textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.licznik} fontFamily={FONT_NUM}>
        {n}
      </text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={K.text} strokeWidth={Math.max(2, fs * 0.09)} strokeLinecap="round" />
      <text x={x} y={y + fs * 0.92} textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.mianownik} fontFamily={FONT_NUM}>
        {d}
      </text>
      {(hn || hd) && (
        <rect x={x - w / 2 - 6} y={hn ? y - fs * 1.05 : y + fs * 0.12} width={w + 12} height={fs * 0.98} rx={8} fill="none" stroke={K.wskaz} strokeWidth={2} />
      )}
    </g>
  );
}

/** Krótki opis pod rysunkiem – łamany na dwa wiersze, gdy jest za długi na szerokość `maxW`. */
export function Note({ text, x, y, maxW, fs = 15, color = K.muted }: { text: string; x: number; y: number; maxW: number; fs?: number; color?: string }) {
  const per = Math.max(10, Math.floor(maxW / (fs * 0.52)));
  const lines: string[] = [];
  if (text.length <= per) lines.push(text);
  else {
    // łamiemy przy spacji najbliższej środka
    const mid = text.length / 2;
    let cut = -1;
    for (let i = 0; i < text.length; i++) if (text[i] === " " && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
    if (cut < 0) lines.push(text);
    else lines.push(text.slice(0, cut), text.slice(cut + 1));
  }
  const f = lines.some((l) => l.length > per) ? (fs * per) / Math.max(...lines.map((l) => l.length)) : fs;
  return (
    <text x={x} y={y - ((lines.length - 1) * f * 1.25) / 2} textAnchor="middle" fontSize={f} fontWeight={600} fill={color} fontFamily={FONT_TXT}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : f * 1.25}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** NWD – do skracania wyniku. */
export function nwd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

/** Liczba całkowita z zakresu (z wartości YAML-a, która może być napisem). */
export function int(v: unknown, min: number, max: number, def: number) {
  const x = Math.round(Number(v));
  return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : def;
}
