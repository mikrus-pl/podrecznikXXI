/**
 * Zbiory liczb na osi liczbowej – pomocnik scen zespołu M2 (plik pomocniczy, bez `.scene`, bez three.js).
 * Używają go: wartosc-bezwzgledna-odleglosc, parabola-i-delta (nierówność kwadratowa), przedzialy (działania),
 * iloczyn-rowny-zero-i-dziedzina.
 *
 * Zbiór = posortowana lista rozłącznych kawałków {l, ld, r, rd}: przedział od l do r (l może być −∞, r +∞),
 * ld / rd – czy kraniec należy. Pojedyncza liczba to kawałek z l = r (oba krańce domknięte).
 * - `zbiorZWarunku` – zbiór liczb spełniających warunek (sprawdza punkty krytyczne i liczby między nimi),
 * - `zapisZbioru` – zapis po polsku: ∅, ℝ, ℝ \ {3}, {−7, 3}, (−∞; −4] ∪ [2; +∞) (nawiasy kwadratowe albo ostre),
 * - `<ZbiorNaOsi>` – rysunek zbioru na osi: gruba kreska, kółko pełne (kraniec należy) / puste (nie należy),
 *   grot przy nieskończoności.
 */
import { liczba } from "./plansza";

export interface Kawalek {
  l: number;
  ld: boolean;
  r: number;
  rd: boolean;
}
export type Zbior = Kawalek[];

const EPS = 1e-9;

/** Zbiór liczb x spełniających `warunek` – wystarczy podać liczby, w których warunek może się zmieniać. */
export function zbiorZWarunku(warunek: (x: number) => boolean, krytyczne: number[]): Zbior {
  const pts = [...new Set(krytyczne.filter(Number.isFinite).map((v) => Math.round(v * 1e9) / 1e9))].sort((a, b) => a - b);
  if (!pts.length) return warunek(0) ? [{ l: -Infinity, ld: false, r: Infinity, rd: false }] : [];
  // elementy na osi po kolei: luka przed p0, p0, luka, p1, …, pn, luka po pn
  type El = { typ: "luka" | "punkt"; l: number; r: number; w: boolean };
  const els: El[] = [];
  for (let i = 0; i <= pts.length; i++) {
    const l = i === 0 ? -Infinity : pts[i - 1]!;
    const r = i === pts.length ? Infinity : pts[i]!;
    const probe = l === -Infinity ? r - 1 : r === Infinity ? l + 1 : (l + r) / 2;
    els.push({ typ: "luka", l, r, w: warunek(probe) });
    if (i < pts.length) els.push({ typ: "punkt", l: pts[i]!, r: pts[i]!, w: warunek(pts[i]!) });
  }
  const out: Zbior = [];
  let cur: Kawalek | null = null;
  for (const e of els) {
    if (e.w) {
      if (!cur) cur = { l: e.l, ld: e.typ === "punkt", r: e.r, rd: e.typ === "punkt" };
      else {
        cur.r = e.r;
        cur.rd = e.typ === "punkt";
      }
    } else if (cur) {
      out.push(cur);
      cur = null;
    }
  }
  if (cur) out.push(cur);
  return out;
}

/** Czy liczba należy do zbioru. */
export function nalezy(Z: Zbior, x: number): boolean {
  return Z.some((k) => (k.ld ? x >= k.l - EPS : x > k.l + EPS) && (k.rd ? x <= k.r + EPS : x < k.r - EPS));
}

export type Nawiasy = "kwadratowe" | "ostre";

/** Zapis zbioru po polsku. `fmt` – zapis liczby (domyślnie przecinek dziesiętny i znak „−”). */
export function zapisZbioru(Z: Zbior, nawiasy: Nawiasy = "kwadratowe", fmt: (v: number) => string = (v) => liczba(v)): string {
  if (!Z.length) return "∅";
  const lewyD = nawiasy === "ostre" ? "⟨" : "[";
  const prawyD = nawiasy === "ostre" ? "⟩" : "]";
  const pierwszy = Z[0]!;
  const ostatni = Z[Z.length - 1]!;
  if (Z.length === 1 && pierwszy.l === -Infinity && pierwszy.r === Infinity) return "ℝ";
  const punkty = Z.every((k) => k.l === k.r);
  const sep = (vs: number[]) => (vs.every((v) => Number.isInteger(Math.round(v * 1e6) / 1e6)) ? ", " : "; ");
  if (punkty) {
    const vs = Z.map((k) => k.l);
    return `{${vs.map(fmt).join(sep(vs))}}`;
  }
  // ℝ bez kilku liczb: od −∞ do +∞ z pojedynczymi dziurami
  if (pierwszy.l === -Infinity && ostatni.r === Infinity && Z.every((k) => k.l !== k.r)) {
    let dziury = true;
    const vs: number[] = [];
    for (let i = 0; i + 1 < Z.length; i++) {
      const a = Z[i]!;
      const b = Z[i + 1]!;
      if (Math.abs(a.r - b.l) > EPS || a.rd || b.ld) dziury = false;
      vs.push(a.r);
    }
    if (dziury && vs.length) return `ℝ \\ {${vs.map(fmt).join(sep(vs))}}`;
  }
  return Z.map((k) => {
    if (k.l === k.r) return `{${fmt(k.l)}}`;
    const l = k.l === -Infinity ? "(−∞" : `${k.ld ? lewyD : "("}${fmt(k.l)}`;
    const r = k.r === Infinity ? "+∞)" : `${fmt(k.r)}${k.rd ? prawyD : ")"}`;
    return `${l}; ${r}`;
  }).join(" ∪ ");
}

/** Rysunek zbioru na osi: kreska w kolorze `kolor`, krańce jako kółka, groty przy ±∞. */
export function ZbiorNaOsi({
  Z,
  X,
  y,
  od,
  do: doV,
  kolor,
  tlo = "#0b0a17",
  grubosc = 9,
  promien = 9,
}: {
  Z: Zbior;
  X: (v: number) => number;
  y: number;
  od: number;
  do: number;
  kolor: string;
  tlo?: string;
  grubosc?: number;
  promien?: number;
}) {
  const zakres = doV - od;
  const lewyBrzeg = od - zakres * 0.035;
  const prawyBrzeg = doV + zakres * 0.035;
  return (
    <g pointerEvents="none">
      {Z.map((k, i) => {
        if (k.l === k.r) {
          if (k.l < od - EPS || k.l > doV + EPS) return null;
          return <circle key={i} cx={X(k.l)} cy={y} r={promien} fill={kolor} stroke={tlo} strokeWidth={2.5} />;
        }
        const l = Math.max(k.l, lewyBrzeg);
        const r = Math.min(k.r, prawyBrzeg);
        if (r <= l) return null;
        const lInf = k.l < lewyBrzeg;
        const rInf = k.r > prawyBrzeg;
        const x1 = X(l) + (lInf ? 12 : 0);
        const x2 = X(r) - (rInf ? 12 : 0);
        return (
          <g key={i}>
            <line x1={x1} x2={x2} y1={y} y2={y} stroke={kolor} strokeWidth={grubosc} strokeLinecap="butt" opacity={0.92} />
            {lInf && <path d={`M${X(l) - 4},${y} l18,-11 v22 Z`} fill={kolor} />}
            {rInf && <path d={`M${X(r) + 4},${y} l-18,-11 v22 Z`} fill={kolor} />}
            {!lInf && <circle cx={X(k.l)} cy={y} r={promien} fill={k.ld ? kolor : tlo} stroke={kolor} strokeWidth={3.5} />}
            {!rInf && <circle cx={X(k.r)} cy={y} r={promien} fill={k.rd ? kolor : tlo} stroke={kolor} strokeWidth={3.5} />}
          </g>
        );
      })}
    </g>
  );
}
