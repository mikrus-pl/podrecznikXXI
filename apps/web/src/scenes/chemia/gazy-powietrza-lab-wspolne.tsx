/**
 * Pomocniki scen zespołu L3 (chemia kl. I LO, dział „Powietrze”) – BEZ three.js (plik pomocniczy, nie scena):
 * `chemia/gazy-powietrza-lab`, `chemia/kwasne-opady-i-ocean`, `chemia/pyly-pm`.
 *
 * - `Drobina` – mała cząsteczka z atomów `Atom` (H₂, O₂, N₂, CO₂, SO₂, H₂O) w kolorach pierwiastków z `svg-wspolne`,
 * - `Plomien` – płomień łuczywka (rośnie zawsze w górę, niezależnie od kierunku patyczka),
 * - `PiktogramPalny` – uproszczony piktogram GHS02 „substancja łatwopalna” (płomień w czerwonym rombie),
 * - `Rurka` – szklana rurka odprowadzająca po łamanej (pusta w środku),
 * - `Probowka` – obrys probówki ustawionej dnem do dołu albo dnem do góry,
 * - `M_ATOM`, `masaCzasteczkowa` – masy atomowe z lekcji (H 1 u, C 12 u, N 14 u, O 16 u, S 32 u) i masa cząsteczki,
 * - `FS` – wielkości napisów w planszy 600 × 600 (na telefonie 23 j. ≈ 13 px).
 */
import type { ReactElement } from "react";
import { Atom, C, Wiazanie } from "./svg-wspolne";

export const FS = { big: 30, txt: 23, small: 21, tiny: 19 } as const;

/** Masy atomowe (zaokrąglone, jak w lekcjach): u. */
export const M_ATOM: Record<string, number> = { H: 1, C: 12, N: 14, O: 16, S: 32 };

/** Masa cząsteczkowa z prostego wzoru bez nawiasów, np. „CO2” → 44. */
export function masaCzasteczkowa(wzor: string): number {
  let m = 0;
  for (const [, el, n] of wzor.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
    m += (M_ATOM[el!] ?? 0) * (n ? Number(n) : 1);
  }
  return m;
}

export type WzorDrobiny = "H2" | "O2" | "N2" | "CO2" | "SO2" | "H2O";

/**
 * Cząsteczka z kółek-atomów. `s` – skala (1 ≈ atom tlenu o promieniu 7,5 j.), `podpisy` – symbole na atomach
 * (dopiero od skali ok. 1,6, gdy kółka są dość duże).
 */
export function Drobina({ wzor, x, y, s = 1, opacity = 1, podpisy = false }: { wzor: WzorDrobiny; x: number; y: number; s?: number; opacity?: number; podpisy?: boolean }) {
  const A = (el: string, dx: number, dy: number, r: number) => <Atom key={`${el}${dx}${dy}`} x={x + dx * s} y={y + dy * s} el={el} r={r * s} podpis={podpisy} />;
  const kreska = (x1: number, y1: number, x2: number, y2: number, k: 1 | 2 = 1) =>
    podpisy ? <Wiazanie key={`w${x1}${y1}${x2}`} x1={x + x1 * s} y1={y + y1 * s} x2={x + x2 * s} y2={y + y2 * s} krotnosc={k} width={1.6 * s} /> : null;
  let atomy: (ReactElement | null)[] = [];
  if (wzor === "H2") atomy = [kreska(-6, 0, 6, 0), A("H", -5.5, 0, 5.5), A("H", 5.5, 0, 5.5)];
  else if (wzor === "O2") atomy = [kreska(-8, 0, 8, 0, 2), A("O", -6.5, 0, 7.5), A("O", 6.5, 0, 7.5)];
  else if (wzor === "N2") atomy = [A("N", -6.5, 0, 7.5), A("N", 6.5, 0, 7.5)];
  else if (wzor === "CO2") atomy = [kreska(-12, 0, 0, 0, 2), kreska(0, 0, 12, 0, 2), A("O", -12, 0, 6.8), A("O", 12, 0, 6.8), A("C", 0, 0, 7)];
  else if (wzor === "SO2") atomy = [kreska(-11, 6, 0, -3, 2), kreska(0, -3, 11, 6, 2), A("O", -11, 6, 6.8), A("O", 11, 6, 6.8), A("S", 0, -3, 8.4)];
  else atomy = [kreska(-8, 6, 0, 0), kreska(0, 0, 8, 6), A("H", -8, 6.5, 5), A("H", 8, 6.5, 5), A("O", 0, 0, 7.8)];
  return (
    <g opacity={opacity} pointerEvents="none">
      {atomy}
    </g>
  );
}

/** Płomień zaczepiony w (x, y) – podstawa płomienia. `s` – wielkość, `jasny` – jaśniejszy, większy (w tlenie). */
export function Plomien({ x, y, s = 1, jasny = false, opacity = 1 }: { x: number; y: number; s?: number; jasny?: boolean; opacity?: number }) {
  if (s <= 0.02 || opacity <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} pointerEvents="none">
      <path d="M0,4 C-11,-2 -12,-20 0,-38 C12,-20 11,-2 0,4 Z" fill={C.hot} fillOpacity={jasny ? 0.95 : 0.85} />
      <path d="M0,2 C-6,-2 -6,-12 0,-22 C6,-12 6,-2 0,2 Z" fill={jasny ? "#fff3c4" : C.light} />
    </g>
  );
}

/** Uproszczony piktogram GHS02 „substancja łatwopalna”. `r` – pół przekątnej rombu. */
export function PiktogramPalny({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  const s = r / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} pointerEvents="none">
      <path d="M0,-24 L24,0 L0,24 L-24,0 Z" fill="#f4f2ea" stroke="#e03a3a" strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M0,8 C-7,5 -8,-3 -2,-12 C-1,-6 2,-6 3,-9 C7,-3 7,5 0,8 Z" fill="#1b1a26" />
      <rect x={-9} y={10} width={18} height={2.6} fill="#1b1a26" />
    </g>
  );
}

/** Szklana rurka odprowadzająca: łamana `pts`, obrys szkła i ciemny środek. */
export function Rurka({ pts, opacity = 1 }: { pts: [number, number][]; opacity?: number }) {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return (
    <g opacity={opacity} pointerEvents="none">
      <path d={d} fill="none" stroke={C.szklo} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#14131f" strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

/**
 * Obrys probówki o promieniu dna `r`. `wylot` – y wylotu, `dno` – y zaokrąglonego dna.
 * Dno niżej niż wylot → probówka „dnem do dołu”, dno wyżej → „dnem do góry”.
 */
export function Probowka({ cx, wylot, dno, r = 34, color = C.szklo }: { cx: number; wylot: number; dno: number; r?: number; color?: string }) {
  const dol = dno > wylot;
  const d = dol
    ? `M${cx - r - 5},${wylot} L${cx - r},${wylot + 5} L${cx - r},${dno - r} A${r},${r} 0 0 0 ${cx + r},${dno - r} L${cx + r},${wylot + 5} L${cx + r + 5},${wylot}`
    : `M${cx - r - 5},${wylot} L${cx - r},${wylot - 5} L${cx - r},${dno + r} A${r},${r} 0 0 1 ${cx + r},${dno + r} L${cx + r},${wylot - 5} L${cx + r + 5},${wylot}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />;
}

/** Wnętrze probówki od `y1` do `y2` (bez zaokrąglenia przy wylocie) – do zalewania cieczą / gazem. */
export function WnetrzeProbowki({ cx, wylot, dno, r = 34, y1, y2, fill }: { cx: number; wylot: number; dno: number; r?: number; y1: number; y2: number; fill: string }) {
  const dol = dno > wylot;
  const a = Math.min(y1, y2);
  const b = Math.max(y1, y2);
  const rr = r - 2;
  if (b - a < 0.5) return null;
  // część prosta + półkole dna (jeśli zakres sięga dna)
  if (dol) {
    const prosta = dno - r;
    if (b <= prosta) return <rect x={cx - rr} y={a} width={rr * 2} height={b - a} fill={fill} pointerEvents="none" />;
    return <path d={`M${cx - rr},${a} L${cx - rr},${prosta} A${rr},${rr} 0 0 0 ${cx + rr},${prosta} L${cx + rr},${a} Z`} fill={fill} pointerEvents="none" />;
  }
  const prosta = dno + r;
  if (a >= prosta) return <rect x={cx - rr} y={a} width={rr * 2} height={b - a} fill={fill} pointerEvents="none" />;
  return <path d={`M${cx - rr},${b} L${cx - rr},${prosta} A${rr},${rr} 0 0 1 ${cx + rr},${prosta} L${cx + rr},${b} Z`} fill={fill} pointerEvents="none" />;
}
