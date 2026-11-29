/**
 * Wspólne rzeczy scen o roztworach (kl. VIII): `chemia/roztwor-i-rozpuszczalnosc` i `chemia/stezenie-procentowe`.
 * BEZ three.js.
 *
 * - `SOLE`, `rozpuszczalnosc(sol, T)` – krzywe rozpuszczalności KNO₃, NaCl i bezwodnego CuSO₄ (g / 100 g wody);
 *   wartości w 0, 20, 40, 60 i 80 °C są z tabeli w lekcji „Rozpuszczalność i jej krzywe”, wartości pośrednie
 *   (10, 30, 50, 70 °C) – zaokrąglone dane tablicowe; między punktami gładka interpolacja monotoniczna,
 * - `KOL` – kolory drobin: woda niebieska, cukier/sól kremowe (białe kryształy), etanol fioletowy,
 * - `Drobina` – jedna drobina modelu drobinowego (woda: małe kółko, substancja: większy kształt),
 * - `halton` – równomierne, powtarzalne rozmieszczenie drobin w cieczy,
 * - `stos` – ułożenie kryształków osadu na dnie naczynia,
 * - `Napis` – tekst SVG z indeksami dolnymi: `m_s`, `c_p`, `m_{wody}`,
 * - `Przycisk` – przycisk w scenie (`<g role="button" aria-label=…>`),
 * - `gramy`, `procent` – liczby po polsku bez zbędnych zer.
 */
import type { ReactElement } from "react";
import { C, FONT, clamp, fmt } from "./svg-wspolne";

/** Plansza prawie kwadratowa (tak wygląda płótno i na telefonie, i obok panelu kroków). */
export const VB = 600;
/** Wielkości napisów w jednostkach viewBox (600 j. ≈ 340 px na telefonie). */
export const FS = { big: 30, txt: 22, small: 20 } as const;

export const KOL = {
  woda: C.minus,
  cukier: C.osad,
  etanol: C.violet,
  sol: C.osad,
} as const;

export type SolId = "KNO3" | "NaCl" | "CuSO4";

export const SOLE: Record<SolId, { wzor: string; kolor: string; R: number[] }> = {
  // co 10 °C od 0 do 80 °C
  KNO3: { wzor: "KNO3", kolor: C.violet, R: [13, 21, 32, 46, 64, 85, 110, 138, 169] },
  NaCl: { wzor: "NaCl", kolor: C.mint, R: [35.7, 35.8, 36.0, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4] },
  CuSO4: { wzor: "CuSO4", kolor: C.cold, R: [14, 17, 21, 25, 29, 33, 40, 47, 56] },
};

export function solId(v: unknown): SolId {
  return v === "NaCl" || v === "CuSO4" ? v : "KNO3";
}

/** Rozpuszczalność (g / 100 g wody) w temperaturze T (0–80 °C); w węzłach tabeli dokładnie wartość z tabeli. */
export function rozpuszczalnosc(sol: SolId, T: number): number {
  const ys = SOLE[sol].R;
  const n = ys.length;
  const x = clamp(T, 0, 80) / 10;
  const i = Math.min(n - 2, Math.floor(x));
  const t = x - i;
  const d = (k: number) => ys[k + 1]! - ys[k]!;
  const m = (k: number) => {
    if (k <= 0) return d(0);
    if (k >= n - 1) return d(n - 2);
    const a = d(k - 1);
    const b = d(k);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * ys[i]! + (t3 - 2 * t2 + t) * m(i) + (-2 * t3 + 3 * t2) * ys[i + 1]! + (t3 - t2) * m(i + 1);
}

/** Ciąg Haltona: i-ty punkt w (0, 1) dla podstawy `b` – równomiernie i powtarzalnie. */
export function halton(i: number, b: number): number {
  let f = 1;
  let r = 0;
  let k = i;
  while (k > 0) {
    f /= b;
    r += f * (k % b);
    k = Math.floor(k / b);
  }
  return r;
}

/** Masa w gramach bez zbędnych zer: 30 → „30”, 4,5 → „4,5”; `digits` wymusza liczbę miejsc. */
export function gramy(v: number, digits?: number): string {
  if (digits !== undefined) return fmt(v, digits);
  const r = Math.round(v * 10) / 10;
  return fmt(r, Number.isInteger(r) ? 0 : 1);
}

/** Procent z dokładnością do 0,1 (bez „,0”). */
export function procent(v: number): string {
  const r = Math.round(v * 10) / 10;
  return `${fmt(r, Number.isInteger(r) ? 0 : 1)}%`;
}

/** Jedna drobina modelu: woda – małe kółko, cukier – zaokrąglony kwadrat, etanol i sól – większe kółko. */
export function Drobina({ x, y, rodzaj, r = 9, kolor, opacity = 1 }: { x: number; y: number; rodzaj: "woda" | "cukier" | "etanol" | "sol"; r?: number; kolor?: string; opacity?: number }) {
  const obw = "rgba(13,12,24,0.55)";
  if (rodzaj === "cukier") {
    const s = r * 1.55;
    return <rect x={x - s} y={y - s} width={2 * s} height={2 * s} rx={s * 0.3} fill={kolor ?? KOL.cukier} stroke={obw} strokeWidth={1.5} opacity={opacity} />;
  }
  if (rodzaj === "woda") return <circle cx={x} cy={y} r={r} fill={kolor ?? KOL.woda} fillOpacity={0.85} stroke={obw} strokeWidth={1} opacity={opacity} />;
  return <circle cx={x} cy={y} r={r * 1.45} fill={kolor ?? (rodzaj === "etanol" ? KOL.etanol : KOL.sol)} stroke={obw} strokeWidth={1.5} opacity={opacity} />;
}

/**
 * Kryształki osadu ułożone rzędami od dna: `n` kwadracików o boku `s`, najwyżej `wRzedzie` w rzędzie,
 * wyśrodkowane wokół `cx`; `zwez` > 0 zwęża kolejne rzędy (kopczyk).
 */
export function stos(n: number, cx: number, dno: number, s: number, wRzedzie: number, kolor: string, zwez = 0): ReactElement[] {
  const out: ReactElement[] = [];
  let left = n;
  let row = 0;
  while (left > 0 && row < 12) {
    const cap = Math.max(1, wRzedzie - row * zwez);
    const k = Math.min(cap, left);
    const x0 = cx - (k * (s + 2)) / 2 + (row % 2 ? 2 : 0);
    for (let i = 0; i < k; i++) {
      out.push(<rect key={`${row}-${i}`} x={x0 + i * (s + 2)} y={dno - (row + 1) * (s + 1)} width={s} height={s} rx={2} fill={kolor} stroke="rgba(13,12,24,0.5)" strokeWidth={1} />);
    }
    left -= k;
    row++;
  }
  return out;
}

/** Tekst SVG z indeksami dolnymi: „m_s = 30 g”, „c_p”, „m_{wody}”. Nie przechwytuje kliknięć. */
export function Napis({
  x,
  y,
  s,
  size = FS.txt,
  color = C.text,
  weight = 500,
  anchor = "start",
  font = FONT,
}: {
  x: number;
  y: number;
  s: string;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  font?: string;
}) {
  const nodes: ReactElement[] = [];
  const re = /_\{([^}]*)\}|_([A-Za-z0-9])/g;
  let last = 0;
  let shifted = false;
  let k = 0;
  let m: RegExpExecArray | null;
  const push = (t: string, sub: boolean) => {
    if (!t) return;
    const dy = sub ? (shifted ? undefined : "0.28em") : shifted ? "-0.28em" : undefined;
    shifted = sub;
    nodes.push(
      <tspan key={k++} dy={dy} fontSize={sub ? "0.7em" : undefined}>
        {t}
      </tspan>,
    );
  };
  while ((m = re.exec(s))) {
    push(s.slice(last, m.index), false);
    push(m[1] ?? m[2] ?? "", true);
    last = m.index + m[0].length;
  }
  push(s.slice(last), false);
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={font} textAnchor={anchor} pointerEvents="none">
      {nodes}
    </text>
  );
}

/** Przycisk w scenie (ok. 40 px wysokości na telefonie przy h = 64). */
export function Przycisk({ x, y, w, h = 64, label, onClick }: { x: number; y: number; w: number; h?: number; label: string; onClick: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={14} fill="rgba(200,242,87,0.12)" stroke={C.accent} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + FS.txt * 0.35} textAnchor="middle" fontSize={FS.txt} fontWeight={700} fill={C.accent} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}
