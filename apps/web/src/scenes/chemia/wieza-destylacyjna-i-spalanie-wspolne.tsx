/**
 * Pomocniki zespołu C8 (chemia kl. VIII: paliwa, alkany, alkohole) – SVG, BEZ three.js.
 * Używają ich sceny `wieza-destylacyjna-i-spalanie`, `alkany-i-alkohole` i `denaturacja-bialka`.
 *
 * - `useSzeroko` – układ szeroki (komputer) albo wąski (telefon) z proporcji sceny,
 * - `Tx` – napis z indeksami w zapisie `CH_{3}–CH_{2}`, `C_{n}H_{2n+2}`, `SO_{2}`, `OH^{−}`,
 * - `Rownanie` – równanie reakcji z prawdziwymi indeksami (współczynniki mogą mieć osobny kolor),
 * - `rownanieSpalania` – zbilansowane równanie spalania alkanu CₙH₂ₙ₊₂ albo alkoholu CₙH₂ₙ₊₁OH (całkowite, do CO,
 *   do sadzy), liczone z bilansu atomów (C → H → O, ułamek przed O₂ → mnożymy przez 2) – zgodne z tablicami z lekcji,
 * - `policz` – liczba atomów pierwiastków po jednej stronie równania (do linijki „C: 2 = 2, H: …”),
 * - `Plomien`, `Palnik` – płomień zależny od dopływu tlenu (żółty kopcący → niebieski) i palnik z pierścieniem
 *   regulującym dopływ powietrza,
 * - `PiktogramPalny` – romb GHS02 (substancja łatwopalna),
 * - `Strzalka` (z fizyki).
 *
 * Kolory znaczeniowe (te same w trzech scenach): akcent portalu – to, na co patrzymy (wynik, wybrany składnik);
 * ciepło – pomarańcz (`C.hot`), chłód – błękit (`C.cold`), płomień spalania całkowitego – niebieski (`NIEBIESKI`),
 * płomień świecący sadzą – żółty (`ZOLTY`), sadza – grafit (`SADZA`).
 */
import type { ReactElement } from "react";
import { useStageAspect } from "../biologia/svg-wspolne";
import { C, FONT, clamp, mieszajKolor } from "./svg-wspolne";

export { STYL_GUZIKA, Strzalka } from "../fizyka/rozpad-jadra-wspolne";
export { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";

export const ZOLTY = "#ffc94d";
export const NIEBIESKI = "#4f8dff";
export const SADZA = "#2a2a33";
/** ciecz „olej / frakcja ropy” po skropleniu */
export const OLEJ = "#d8b46a";

/** Układ szeroki (proporcje sceny ≥ 1,25) albo wąski (telefon). */
export function useSzeroko() {
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  return { ref, wide: aspect >= 1.25 };
}

/* ───────────────────────── napisy z indeksami ───────────────────────── */

type Kaw = { t: string; poz: 0 | 1 | -1; fill?: string; weight?: number };

/** „CH_{3}–OH” → kawałki: zwykłe, dolne (_{…}) i górne (^{…}). */
function rozbierz(s: string, fill?: string): Kaw[] {
  const out: Kaw[] = [];
  const re = /([_^])\{([^}]*)\}/g;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > i) out.push({ t: s.slice(i, m.index), poz: 0, fill });
    out.push({ t: m[2]!, poz: m[1] === "_" ? 1 : -1, fill });
    i = m.index + m[0].length;
  }
  if (i < s.length) out.push({ t: s.slice(i), poz: 0, fill });
  return out;
}

/** Zwykły wzór „C2H5OH” (cyfry po literze → indeks dolny) na kawałki. */
function zWzoru(s: string, fill?: string): Kaw[] {
  return rozbierz(s.replace(/([A-Za-z)])(\d+)/g, "$1_{$2}"), fill);
}

function tspany(k: Kaw[]): ReactElement[] {
  let shift = 0;
  return k.map((p, i) => {
    const target = p.poz === 1 ? 0.3 : p.poz === -1 ? -0.42 : 0;
    const dy = target - shift;
    shift = target;
    return (
      <tspan key={i} dy={dy ? `${dy}em` : undefined} fontSize={p.poz ? "0.7em" : undefined} fill={p.fill} fontWeight={p.weight}>
        {p.t}
      </tspan>
    );
  });
}

/** Napis z indeksami: `s="C_{n}H_{2n+2}"`. Zwykłe cyfry zostają zwykłe. */
export function Tx({
  x,
  y,
  s,
  size = 18,
  color = C.text,
  weight = 500,
  anchor = "start",
  opacity,
}: {
  x: number;
  y: number;
  s: string;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} opacity={opacity}>
      {tspany(rozbierz(s))}
    </text>
  );
}

/** Szacowana szerokość napisu (em ≈ 0,56 rozmiaru; indeksy węższe) – do układania w poziomie. */
export function szer(s: string, size: number): number {
  const k = rozbierz(s);
  return k.reduce((a, p) => a + p.t.length * (p.poz ? 0.4 : 0.56), 0) * size;
}

/* ───────────────────────── równania ───────────────────────── */

export type Czlon = [number, string];

/** Równanie: człony [współczynnik, wzór] po lewej i prawej. Współczynnik 1 pomijamy. */
export function Rownanie({
  x,
  y,
  lewa,
  prawa,
  size = 22,
  color = C.text,
  kolorWsp = C.accent,
  anchor = "middle",
  weight = 600,
}: {
  x: number;
  y: number;
  lewa: Czlon[];
  prawa: Czlon[];
  size?: number;
  color?: string;
  kolorWsp?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const k: Kaw[] = [];
  const strona = (cz: Czlon[]) =>
    cz.forEach(([n, s], i) => {
      if (i > 0) k.push({ t: " + ", poz: 0, fill: C.muted });
      if (n !== 1) k.push({ t: `${n} `, poz: 0, fill: kolorWsp, weight: 750 });
      k.push(...zWzoru(s, color));
    });
  strona(lewa);
  k.push({ t: " → ", poz: 0, fill: C.muted });
  strona(prawa);
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor}>
      {tspany(k)}
    </text>
  );
}

/** Szacowana szerokość równania (do dobrania rozmiaru czcionki). */
export function szerRownania(lewa: Czlon[], prawa: Czlon[], size: number): number {
  const s = [...lewa, ...prawa].map(([n, w]) => (n !== 1 ? `${n} ` : "") + w.replace(/\d/g, "")).join(" + ");
  const cyfry = [...lewa, ...prawa].reduce((a, [, w]) => a + (w.match(/\d/g)?.length ?? 0), 0);
  return (s.length * 0.58 + cyfry * 0.4 + 2) * size;
}

/** Atomy pierwiastków w jednym wzorze („C2H5OH” → C 2, H 6, O 1). */
export function atomyWzoru(s: string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const m of s.matchAll(/([A-Z][a-z]?)(\d*)/g)) out[m[1]!] = (out[m[1]!] ?? 0) + (m[2] ? Number(m[2]) : 1);
  return out;
}

/** Atomy po jednej stronie równania (ze współczynnikami). */
export function policz(cz: Czlon[]): Record<string, number> {
  const out: Record<string, number> = {};
  cz.forEach(([n, s]) => Object.entries(atomyWzoru(s)).forEach(([el, a]) => (out[el] = (out[el] ?? 0) + n * a)));
  return out;
}

export type Spalanie = "calkowite" | "co" | "sadza";

export interface WynikSpalania {
  lewa: Czlon[];
  prawa: Czlon[];
  /** atomy O z cząsteczek O₂ potrzebne dla jednej cząsteczki paliwa (nieparzyste → ułamek → × 2) */
  tlenNaJedna: number;
  razy2: boolean;
}

/**
 * Zbilansowane spalanie alkanu CₙH₂ₙ₊₂ (alkohol = false) albo alkoholu CₙH₂ₙ₊₁OH. Kolejność jak w lekcji: C → H → O;
 * gdy na jedną cząsteczkę paliwa wychodzi nieparzysta liczba atomów O, mnożymy całe równanie przez 2.
 */
export function rownanieSpalania(n: number, alkohol: boolean, typ: Spalanie): WynikSpalania {
  const wzor = alkohol ? (n === 1 ? "CH3OH" : `C${n}H${2 * n + 1}OH`) : n === 1 ? "CH4" : `C${n}H${2 * n + 2}`;
  const H = 2 * n + 2;
  const wody = H / 2;
  const oNaC = typ === "calkowite" ? 2 : typ === "co" ? 1 : 0;
  const tlen = n * oNaC + wody - (alkohol ? 1 : 0);
  const razy2 = tlen % 2 === 1;
  const m = razy2 ? 2 : 1;
  const produktC = typ === "calkowite" ? "CO2" : typ === "co" ? "CO" : "C";
  return {
    lewa: [
      [m, wzor],
      [(tlen * m) / 2, "O2"],
    ],
    prawa: [
      [n * m, produktC],
      [wody * m, "H2O"],
    ],
    tlenNaJedna: tlen,
    razy2,
  };
}

/* ───────────────────────── płomień i palnik ───────────────────────── */

/** Obrys płomienia (kropla do góry) o podstawie w (x, y). */
export function sciezkaPlomienia(x: number, y: number, w: number, h: number, przechyl = 0): string {
  const tx = x + przechyl;
  return `M${x - w / 2},${y} C${x - w / 2},${y - h * 0.42} ${tx - w * 0.2},${y - h * 0.72} ${tx},${y - h} C${tx + w * 0.2},${y - h * 0.72} ${x + w / 2},${y - h * 0.42} ${x + w / 2},${y} Q${x},${y + w * 0.32} ${x - w / 2},${y} Z`;
}

/**
 * Płomień zależny od dopływu tlenu `tlen` (0–1): mało tlenu – wysoki, żółty, świecący (rozżarzona sadza),
 * dużo tlenu – niższy, niebieski, z wyraźnym wewnętrznym stożkiem. `skala` – wielkość (1 ≈ 120 jednostek wysokości).
 */
export function Plomien({ x, y, tlen, skala = 1, opacity = 1 }: { x: number; y: number; tlen: number; skala?: number; opacity?: number }) {
  const t = clamp(tlen, 0, 1);
  const h = (128 - 40 * t) * skala;
  const w = (46 - 14 * t) * skala;
  const zew = mieszajKolor(ZOLTY, "#7fa6ff", clamp((t - 0.25) / 0.6, 0, 1));
  const kryj = 0.9 - 0.5 * clamp((t - 0.3) / 0.6, 0, 1);
  const stozek = clamp((t - 0.2) / 0.6, 0, 1);
  return (
    <g opacity={opacity} pointerEvents="none">
      <path d={sciezkaPlomienia(x, y, w, h, (1 - t) * 6 * skala)} fill={zew} fillOpacity={kryj} />
      {t < 0.75 && <path d={sciezkaPlomienia(x, y - 2 * skala, w * 0.62, h * 0.72, (1 - t) * 4 * skala)} fill="#fff1c4" fillOpacity={0.55 * (1 - t / 0.75)} />}
      {stozek > 0 && <path d={sciezkaPlomienia(x, y, w * 0.55, h * (0.28 + 0.14 * stozek))} fill={NIEBIESKI} fillOpacity={0.35 + 0.55 * stozek} />}
    </g>
  );
}

/**
 * Palnik gazowy: rura z otworami powietrza u dołu i obrotowym pierścieniem. `tlen` 0–1 – jaka część otworów jest
 * odsłonięta. (x, y) – środek wylotu rury u góry.
 */
export function Palnik({ x, y, tlen, skala = 1, plomien = true, powietrze = true }: { x: number; y: number; tlen: number; skala?: number; plomien?: boolean; powietrze?: boolean }) {
  const s = skala;
  const rw = 22 * s;
  const rh = 118 * s;
  const yb = y + rh;
  const otw = { y: yb - 34 * s, h: 14 * s };
  const t = clamp(tlen, 0, 1);
  return (
    <g>
      {/* podstawa */}
      <path d={`M${x - 46 * s},${yb + 16 * s} L${x - 34 * s},${yb} L${x + 34 * s},${yb} L${x + 46 * s},${yb + 16 * s} Z`} fill="#3b3a4c" stroke="rgba(255,255,255,0.25)" strokeWidth={1.2} />
      {/* rura */}
      <rect x={x - rw / 2} y={y} width={rw} height={rh} rx={3 * s} fill="#5a5c70" stroke="rgba(255,255,255,0.3)" strokeWidth={1.2} />
      {/* otwory powietrza */}
      <rect x={x - rw / 2 + 4 * s} y={otw.y} width={rw - 8 * s} height={otw.h} rx={2} fill={C.ink} />
      {/* pierścień – zasłania otwory tym bardziej, im mniejszy dopływ */}
      <rect x={x - rw / 2 - 4 * s} y={otw.y - 4 * s + otw.h * t} width={rw + 8 * s} height={otw.h * (1 - t) + 8 * s} rx={3 * s} fill="#8a8ca3" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
      {/* doprowadzenie gazu */}
      <path d={`M${x + rw / 2},${yb - 12 * s} L${x + 70 * s},${yb - 12 * s}`} stroke="#5a5c70" strokeWidth={9 * s} strokeLinecap="round" />
      {powietrze &&
        t > 0.04 &&
        [-1, 1].map((d) => (
          <g key={d} opacity={0.35 + 0.65 * t}>
            <line x1={x + d * (rw / 2 + 40 * s)} y1={otw.y + otw.h / 2} x2={x + d * (rw / 2 + 12 * s)} y2={otw.y + otw.h / 2} stroke={C.cold} strokeWidth={2 + 2.5 * t} strokeLinecap="round" />
            <path d={`M${x + d * (rw / 2 + 6 * s)},${otw.y + otw.h / 2} l${d * 10 * s},${-6 * s} l0,${12 * s} Z`} fill={C.cold} />
          </g>
        ))}
      {plomien && <Plomien x={x} y={y} tlen={t} skala={s} />}
    </g>
  );
}

/** Drobinki sadzy nad płomieniem (stałe położenia – scena w spoczynku nie migocze). */
export function Sadza({ x, y, ile, skala = 1 }: { x: number; y: number; ile: number; skala?: number }) {
  const n = Math.round(clamp(ile, 0, 1) * 18);
  const pts = Array.from({ length: 18 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 6 + (i % 6) * 5;
    return { x: x + Math.cos(a) * r * 0.8 + Math.sin(i * 1.7) * 6, y: y - 8 - i * 4.2 - Math.abs(Math.sin(a)) * 6, r: 2.2 + (i % 3) * 0.9 };
  });
  return (
    <g pointerEvents="none">
      {pts.slice(0, n).map((p, i) => (
        <circle key={i} cx={x + (p.x - x) * skala} cy={y + (p.y - y) * skala} r={p.r * skala} fill={SADZA} stroke="rgba(255,255,255,0.18)" strokeWidth={0.6} />
      ))}
    </g>
  );
}

/* ───────────────────────── piktogram ───────────────────────── */

/** Romb GHS02 „substancja łatwopalna” (czerwona ramka, czarny płomień na białym tle). (x, y) – środek. */
export function PiktogramPalny({ x, y, r }: { x: number; y: number; r: number }) {
  const s = r / 30;
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d={`M0,${-r} L${r},0 L0,${r} L${-r},0 Z`} fill="#fafafa" stroke="#e3342f" strokeWidth={Math.max(2, r * 0.12)} strokeLinejoin="round" />
      <g transform={`scale(${s})`}>
        <path d="M-2,10 C-12,8 -12,-2 -6,-8 C-6,-2 -3,-1 -2,-3 C-4,-10 0,-16 4,-19 C3,-12 10,-8 9,1 C8,8 4,10 -2,10 Z" fill="#111" />
        <rect x={-12} y={12} width={24} height={3.2} fill="#111" />
      </g>
    </g>
  );
}

/** Ramka z krótką zasadą bezpieczeństwa (ikona ⚠ w kółku + tekst w 1–2 liniach). */
export function Zasada({ x, y, w, linie, fs }: { x: number; y: number; w: number; linie: string[]; fs: number }) {
  const h = fs * (0.9 + 1.3 * linie.length);
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx={10} fill="rgba(240,106,142,0.1)" stroke="rgba(240,106,142,0.55)" strokeWidth={1.4} />
      <circle cx={x + fs * 1.05} cy={y + h / 2} r={fs * 0.62} fill="none" stroke={C.plus} strokeWidth={1.8} />
      <text x={x + fs * 1.05} y={y + h / 2 + fs * 0.32} textAnchor="middle" fontSize={fs * 0.9} fontWeight={800} fill={C.plus} fontFamily={FONT}>
        !
      </text>
      {linie.map((l, i) => (
        <text key={i} x={x + fs * 2.1} y={y + fs * (1.25 + 1.3 * i)} fontSize={fs} fill={C.text} fontFamily={FONT}>
          {l}
        </text>
      ))}
    </g>
  );
}
