/**
 * Wspólne drobiazgi scen o pierwiastkach (plik pomocniczy – bez `.scene`, bez three.js):
 * dokładne „podłogi” pierwiastków, zapis √ / ∛ w podpisach SVG, nagłówek z rachunkiem i klamra z podpisem.
 */
import { SvgPart } from "../kit";
import { FONT, P, liczba } from "./plansza";

/** n do potęgi stopnia pierwiastka (2 albo 3). */
export const potega = (n: number, st: number) => (st === 3 ? n * n * n : n * n);

/** Wartość pierwiastka (dla stopnia 3 także z liczb ujemnych). */
export const pierwiastek = (a: number, st: number) => (st === 3 ? Math.cbrt(a) : Math.sqrt(Math.max(0, a)));

/** Największa liczba całkowita n, dla której n^st ≤ a – liczona na liczbach całkowitych, bez błędu zaokrągleń. */
export function podloga(a: number, st: number): number {
  let n = Math.floor(pierwiastek(a, st));
  while (potega(n + 1, st) <= a) n++;
  while (potega(n, st) > a) n--;
  return n;
}

/** Zapis pierwiastka w podpisie: √50, ∛30, √(9 + 16), ∛(−50). */
export function znakP(x: string | number, st = 2): string {
  const s = typeof x === "number" ? liczba(x) : x;
  return `${st === 3 ? "∛" : "√"}${/[ −]/.test(s) ? `(${s})` : s}`;
}

/** Odmiana: 1 płytka, 2–4 płytki, 5+ płytek (12–14 płytek). */
export function odmiana(n: number, formy: [string, string, string]): string {
  if (n === 1) return formy[0];
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? formy[1] : formy[2];
}

export interface Linia {
  t: string;
  c?: string;
}

/** Dwie linie rachunku u góry sceny (element „zapis”). */
export function Naglowek({ id = "zapis", W, narrow, lines }: { id?: string; W: number; narrow: boolean; lines: Linia[] }) {
  const fs = narrow ? 17.5 : 19;
  return (
    <SvgPart id={id} anchor={[W - 26, 24]}>
      <g fontFamily={FONT} pointerEvents="none">
        {lines.map((l, i) => (
          <text key={i} x={W / 2} y={(narrow ? 28 : 32) + i * (fs + 9)} textAnchor="middle" fontSize={fs} fontWeight={i === 0 ? 700 : 500} fill={l.c ?? (i === 0 ? P.text : P.muted)}>
            {l.t}
          </text>
        ))}
      </g>
    </SvgPart>
  );
}

/** Pozioma klamra (odcinek z końcówkami) z podpisem pod spodem. */
export function Klamra({ x1, x2, y, text, color = P.accent, size = 15, dash = false }: { x1: number; x2: number; y: number; text: string; color?: string; size?: number; dash?: boolean }) {
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      <path d={`M${x1},${y - 5} v10 M${x2},${y - 5} v10 M${x1},${y} H${x2}`} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={dash ? "6 5" : undefined} strokeLinecap="round" />
      <text x={(x1 + x2) / 2} y={y + size + 6} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {text}
      </text>
    </g>
  );
}
