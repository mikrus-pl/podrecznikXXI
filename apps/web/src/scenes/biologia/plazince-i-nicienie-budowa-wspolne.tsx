/**
 * Wspólne rzeczy scen zespołu B6a (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/plazince-i-nicienie-budowa`, `biologia/pierscienice-budowa-i-ruch`, `biologia/mieczaki-trzy-gromady`.
 *
 * - `Z` – kolory wspólne dla trzech scen (ciało, jelito, pokarm, woda, mięśnie…): to samo = ten sam kolor,
 * - `gladka` – miękka krzywa przez punkty (Catmull–Rom → Bézier), `lamana`, `naLinii`, `dlugosc` – droga po łamanej,
 * - `wstega` – ciało o zmiennej grubości wzdłuż osi (robak, ramię, syfon),
 * - `Txt` – napis w kroju portalu, `Podpis` – napis z kreską prowadzącą do elementu.
 *
 * zespół: B6a
 */
import type { ReactNode } from "react";
import { B, FONT } from "./svg-wspolne";

export type Pt = [number, number];

/** Kolory – stonowane; limonka (`B.accent`) zostaje dla elementu, o którym mowa w kroku. */
export const Z = {
  linia: "#b9b6cc", // kontur ciała
  cialo: "#d9d3c4", // jasne, miękkie ciało (wypławek, glista)
  jelito: "#b58a5c", // przewód pokarmowy
  jelitoCiemne: "#5c4630",
  pokarm: B.sun, // pokarm
  resztki: "#8a8794", // niestrawione resztki
  woda: B.cyan, // woda, płyn
  miesien: "#c9858f", // mięśnie
  oskorek: "#e9dfc8", // oskórek nicienia
  gleba: "#4a3f36",
  glebaJasna: "#6b5c4e",
  oko: "#15141d",
} as const;

export const f1 = (v: number) => v.toFixed(1);

/** łamana jako ścieżka SVG */
export function lamana(pts: Pt[], close = false): string {
  return "M" + pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" L") + (close ? " Z" : "");
}

/** miękka krzywa przez punkty (Catmull–Rom zamieniony na krzywe Béziera) */
export function gladka(pts: Pt[], close = false, napiecie = 1): string {
  const n = pts.length;
  if (n < 3) return lamana(pts, close);
  const at = (i: number): Pt => (close ? pts[((i % n) + n) % n]! : pts[Math.min(n - 1, Math.max(0, i))]!);
  let d = `M${f1(pts[0]![0])},${f1(pts[0]![1])}`;
  const last = close ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * napiecie, p1[1] + ((p2[1] - p0[1]) / 6) * napiecie];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * napiecie, p2[1] - ((p3[1] - p1[1]) / 6) * napiecie];
    d += ` C${f1(c1[0])},${f1(c1[1])} ${f1(c2[0])},${f1(c2[1])} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d + (close ? " Z" : "");
}

/** długość łamanej */
export function dlugosc(pts: Pt[]): number {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
  return l;
}

/** punkt w ułamku `f` (0…1) drogi po łamanej */
export function naLinii(pts: Pt[], f: number): Pt {
  const total = dlugosc(pts);
  let rest = Math.min(1, Math.max(0, f)) * total;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (rest <= l || i === pts.length - 1) {
      const u = l > 0 ? Math.min(1, rest / l) : 0;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
    rest -= l;
  }
  return pts[pts.length - 1]!;
}

/** równomierne próbkowanie funkcji osi: n + 1 punktów dla s = 0…1 */
export function probki(os: (s: number) => Pt, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => os(i / n));
}

/**
 * Ciało o zmiennej grubości wzdłuż osi: zwraca punkty obu brzegów i gotowy, zamknięty kontur.
 * `pol(s)` – półgrubość w miejscu s (0…1).
 */
export function wstega(os: Pt[], pol: (s: number) => number): { gora: Pt[]; dol: Pt[]; d: string } {
  const n = os.length;
  const gora: Pt[] = [];
  const dol: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = os[Math.max(0, i - 1)]!;
    const b = os[Math.min(n - 1, i + 1)]!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l;
    const ny = (b[0] - a[0]) / l;
    const w = pol(i / (n - 1));
    const p = os[i]!;
    // normalna (nx, ny) dla osi biegnącej w prawo wskazuje w dół ekranu; „góra” to strona przeciwna
    gora.push([p[0] - nx * w, p[1] - ny * w]);
    dol.push([p[0] + nx * w, p[1] + ny * w]);
  }
  return { gora, dol, d: lamana([...gora, ...[...dol].reverse()], true) };
}

/** Tekst SVG w kroju portalu (nie przechwytuje kliknięć). */
export function Txt({
  x,
  y,
  children,
  size = 23,
  color = B.muted,
  weight = 400,
  anchor = "middle",
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

/** Napis z cienką kreską prowadzącą do elementu rysunku. */
export function Podpis({
  x,
  y,
  to,
  children,
  size = 23,
  color = B.text,
  anchor = "start",
  weight = 500,
}: {
  x: number;
  y: number;
  to: Pt;
  children: ReactNode;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const lx = anchor === "start" ? x - size * 0.3 : anchor === "end" ? x + size * 0.3 : x;
  const ly = anchor === "middle" ? (to[1] < y ? y - size * 0.95 : y + size * 0.35) : y - size * 0.32;
  return (
    <g pointerEvents="none">
      <line x1={lx} y1={ly} x2={to[0]} y2={to[1]} stroke={color} strokeOpacity={0.55} strokeWidth={size * 0.07} />
      <circle cx={to[0]} cy={to[1]} r={size * 0.13} fill={color} />
      <Txt x={x} y={y} size={size} color={color} anchor={anchor} weight={weight}>
        {children}
      </Txt>
    </g>
  );
}

/** odmiana: 1 porcja, 2–4 porcje, 5+ porcji */
export function odmiana(n: number, jedna: string, kilka: string, wiele: string): string {
  if (n === 1) return jedna;
  const d = n % 10;
  const s = n % 100;
  if (d >= 2 && d <= 4 && !(s >= 12 && s <= 14)) return kilka;
  return wiele;
}
