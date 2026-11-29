/**
 * Pomocnik scen `chemia/skala-ph-i-zobojetnianie` i `chemia/dysocjacja` (kwasy, zasady, odczyn) – BEZ three.js.
 *
 * - `barwaWskaznika(wskaznik, pH)` – barwa czterech wskaźników z lekcji w zależności od pH (zakresy zmiany barwy
 *   zgodne z chemią: fenoloftaleina od ok. 8,2; oranż metylowy 3,1–4,4; papierek uniwersalny i wywar z czerwonej
 *   kapusty – skale barw),
 * - `phMiareczkowania(k, N, odwrotnie)` – pH podczas wkraplania mocnego kwasu do mocnej zasady (albo odwrotnie),
 *   liczone z nadmiaru jonów; dokładnie 7 w punkcie zobojętnienia,
 * - `Rownanie` – równanie reakcji z prawdziwymi indeksami i strzałką (opcjonalnie z H₂O nad strzałką),
 * - `Zdanie` – napis mieszający zwykły tekst i wzory,
 * - `PiktogramZracy` – uproszczony piktogram „substancja żrąca”,
 * - małe drobiny do „lupy”: `JonH`, `JonOH`, `CzasteczkaWody`.
 */
import type { ReactElement } from "react";
import { Atom, C, FONT, Wiazanie, clamp, mieszajKolor, rozbierzWzor } from "./svg-wspolne";

/* ───────────────────────── wskaźniki ───────────────────────── */

export type Wskaznik = "brak" | "papierek" | "fenoloftaleina" | "oranz" | "kapusta";

export const NAZWA_WSKAZNIKA: Record<Wskaznik, string> = {
  brak: "bez wskaźnika",
  papierek: "papierek uniwersalny",
  fenoloftaleina: "fenoloftaleina",
  oranz: "oranż metylowy",
  kapusta: "wywar z czerwonej kapusty",
};

type Stop = [number, string];

function gradient(stops: Stop[], ph: number): string {
  if (ph <= stops[0]![0]) return stops[0]![1];
  for (let i = 1; i < stops.length; i++) {
    const [p1, c1] = stops[i]!;
    const [p0, c0] = stops[i - 1]!;
    if (ph <= p1) return mieszajKolor(c0, c1, (ph - p0) / (p1 - p0));
  }
  return stops[stops.length - 1]![1];
}

/** skala barw papierka uniwersalnego: czerwony → pomarańczowy → żółty → żółtozielony (7) → zielony → niebieski → granat */
const PAPIEREK: Stop[] = [
  [0, "#d7263d"],
  [2, "#e5482f"],
  [4, "#f08a24"],
  [5.5, "#f2c829"],
  [7, "#a8c93a"],
  [8.5, "#3fa27a"],
  [10, "#2c7fb8"],
  [12, "#27408b"],
  [14, "#4b2a7b"],
];

/** wywar z czerwonej kapusty (antocyjany): czerwony → różowy → fioletowy (7) → niebieski → zielony → żółty */
const KAPUSTA: Stop[] = [
  [0, "#d7263d"],
  [3, "#e0457b"],
  [5, "#b0509e"],
  [7, "#7b4fa3"],
  [8.5, "#3a8fa8"],
  [10, "#2e9e6a"],
  [12, "#8fbf3f"],
  [14, "#e6d23a"],
];

const MALINOWA = "#e0218a";
const ORANZ_CZ = "#e5383b";
const ORANZ_POM = "#f08a24";
const ORANZ_ZP = "#f5b02a";
const ORANZ_ZO = "#f2d02e";

export interface Barwa {
  /** kolor #rrggbb albo `null`, gdy roztwór jest bezbarwny */
  kolor: string | null;
  /** nasycenie barwy 0–1 (fenoloftaleina tuż za progiem jest blada) */
  moc: number;
  nazwa: string;
}

/** Barwa wskaźnika przy danym pH. */
export function barwaWskaznika(w: Wskaznik, ph: number): Barwa {
  if (w === "fenoloftaleina") {
    if (ph < 8.2) return { kolor: null, moc: 0, nazwa: "bezbarwna" };
    const t = clamp((ph - 8.2) / 1.6, 0, 1);
    return { kolor: MALINOWA, moc: 0.25 + 0.75 * t, nazwa: ph < 9.2 ? "lekko malinowa" : "malinowa" };
  }
  if (w === "oranz") {
    if (ph < 3.1) return { kolor: ORANZ_CZ, moc: 1, nazwa: "czerwona" };
    if (ph < 4.4) return { kolor: mieszajKolor(ORANZ_CZ, ORANZ_POM, (ph - 3.1) / 1.3), moc: 1, nazwa: "pomarańczowa" };
    if (ph < 7.5) return { kolor: mieszajKolor(ORANZ_ZP, ORANZ_ZO, (ph - 4.4) / 3.1), moc: 1, nazwa: "żółtopomarańczowa" };
    return { kolor: ORANZ_ZO, moc: 1, nazwa: "żółta" };
  }
  if (w === "papierek") {
    const nazwa =
      ph < 3.2 ? "czerwona" : ph < 4.8 ? "pomarańczowa" : ph < 6.3 ? "żółta" : ph < 7.8 ? "żółtozielona" : ph < 9.2 ? "zielononiebieska" : ph < 10.8 ? "niebieska" : ph < 13 ? "granatowa" : "fioletowa";
    return { kolor: gradient(PAPIEREK, ph), moc: 1, nazwa };
  }
  if (w === "kapusta") {
    const nazwa =
      ph < 3.6 ? "czerwona" : ph < 6 ? "różowa" : ph < 7.4 ? "fioletowa" : ph < 8 ? "fioletowoniebieska" : ph < 9.2 ? "niebieskozielona" : ph < 11.5 ? "zielona" : ph < 13 ? "żółtozielona" : "żółta";
    return { kolor: gradient(KAPUSTA, ph), moc: 1, nazwa };
  }
  return { kolor: null, moc: 0, nazwa: "bezbarwny" };
}

/** Kolor cieczy do `Zlewka` (z kryciem) – bezbarwna = zwykła woda. */
export function kolorCieczy(b: Barwa, krycie = 1): string {
  if (!b.kolor) return C.woda;
  const a = Math.round(255 * (0.18 + 0.5 * b.moc) * krycie);
  return `${b.kolor}${a.toString(16).padStart(2, "0")}`;
}

/* ───────────────────────── model zobojętniania ───────────────────────── */

/**
 * pH w zlewce po wkropleniu `k` kropli. Model: 20 cm³ roztworu mocnej zasady (0,01 mol/dm³), każda kropla
 * (0,05 cm³) mocnego kwasu wnosi 1/N liczby jonów potrzebnych do zobojętnienia. pH liczone z nadmiaru jonów
 * w aktualnej objętości; dla k = N dokładnie 7. `odwrotnie` – w zlewce kwas, wkraplana zasada.
 */
export function phMiareczkowania(k: number, N: number, odwrotnie = false): number {
  const n0 = 0.2; // mmol jonów OH⁻ na początku
  const nadmiar = (n0 * (N - k)) / N; // > 0: zostało jonów z roztworu w zlewce
  const V = 20 + 0.05 * k; // cm³
  let ph: number;
  if (Math.abs(nadmiar) < 1e-9) ph = 7;
  else {
    const p = -Math.log10(Math.abs(nadmiar) / V);
    ph = nadmiar > 0 ? 14 - p : p;
  }
  return odwrotnie ? 14 - ph : ph;
}

export function odczyn(ph: number): "kwasowy" | "obojętny" | "zasadowy" {
  return ph < 6.95 ? "kwasowy" : ph > 7.05 ? "zasadowy" : "obojętny";
}

/** „1 kropla”, „2 krople”, „5 kropli”. */
export function krople(n: number): string {
  if (n === 1) return "1 kropla";
  const d = n % 10;
  const s = n % 100;
  return `${n} ${d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? "krople" : "kropli"}`;
}

/* ───────────────────────── zapis równań ───────────────────────── */

/** przybliżona szerokość znaku w kroju Inter (ułamek rozmiaru pisma) */
function znak(ch: string): number {
  if (ch === " ") return 0.28;
  if (ch === "(" || ch === ")") return 0.37;
  if (/[A-Z]/.test(ch)) return ch === "I" ? 0.3 : 0.7;
  if (/[0-9+−-]/.test(ch)) return 0.64;
  return ch === "l" || ch === "i" ? 0.28 : 0.58;
}

function szerokosc(s: string, size: number): number {
  return rozbierzWzor(s).reduce((a, p) => a + [...p.t].reduce((b, ch) => b + znak(ch), 0) * size * (p.poz === "zwykly" ? 1 : 0.68), 0);
}

/**
 * Równanie wyśrodkowane w `x`. `czesci`: wzory i znaki, np. `["H2SO4", "->", "2 H^+", "+", "SO4^2-"]`;
 * `nad` – napis nad strzałką (np. `"H2O"`). Zmniejsza się samo, żeby zmieścić się w `maxW`.
 */
export function Rownanie({ x, y, czesci, nad, size = 24, maxW = 520, color = C.text }: { x: number; y: number; czesci: string[]; nad?: string; size?: number; maxW?: number; color?: string }) {
  const licz = (sz: number) => {
    const gap = sz * 0.38;
    const ws = czesci.map((c) => (c === "->" ? sz * (nad ? 2.7 : 1.9) : szerokosc(c, sz)));
    return { gap, ws, total: ws.reduce((a, b) => a + b, 0) + gap * (czesci.length - 1) };
  };
  let sz = size;
  let l = licz(sz);
  if (l.total > maxW) {
    sz = (size * maxW) / l.total;
    l = licz(sz);
  }
  let cx = x - l.total / 2;
  const out: ReactElement[] = [];
  czesci.forEach((c, i) => {
    const w = l.ws[i]!;
    if (c === "->") {
      const ay = y - sz * 0.32;
      out.push(
        <g key={i}>
          <line x1={cx + 2} y1={ay} x2={cx + w - 4} y2={ay} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M${cx + w - 12},${ay - 6} L${cx + w - 3},${ay} L${cx + w - 12},${ay + 6}`} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          {nad && <Zdanie x={cx + w / 2 - 3} y={ay - sz * 0.32} czesci={[{ w: nad, kolor: C.minus }]} size={sz * 0.74} anchor="middle" />}
        </g>,
      );
    } else {
      out.push(<Zdanie key={i} x={cx} y={y} czesci={[{ w: c, kolor: color }]} size={sz} anchor="start" />);
    }
    cx += w + l.gap;
  });
  return <g pointerEvents="none">{out}</g>;
}

/** Napis z wplecionymi wzorami: `["reszta kwasowa ", { w: "SO4" }, " – wartościowość II"]`. */
export function Zdanie({
  x,
  y,
  czesci,
  size = 22,
  color = C.muted,
  anchor = "middle",
  weight = 500,
}: {
  x: number;
  y: number;
  czesci: (string | { w: string; kolor?: string })[];
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const nodes: ReactElement[] = [];
  let shift = 0;
  let k = 0;
  const push = (t: string, target: number, maly: boolean, fill?: string, bold?: boolean) => {
    // przesunięcie w jednostkach rysunku (nie w `em` – `em` indeksu jest mniejsze i powrót na linię bazową by się nie zgadzał)
    const dy = (target - shift) * size;
    shift = target;
    nodes.push(
      <tspan key={k++} dy={dy || undefined} fontSize={maly ? size * 0.68 : undefined} fill={fill} fontWeight={bold ? 700 : undefined}>
        {t}
      </tspan>,
    );
  };
  for (const c of czesci) {
    if (typeof c === "string") push(c, 0, false);
    else for (const p of rozbierzWzor(c.w)) push(p.t, p.poz === "dolny" ? 0.32 : p.poz === "gorny" ? -0.45 : 0, p.poz !== "zwykly", c.kolor ?? C.text, true);
  }
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} pointerEvents="none">
      {nodes}
    </text>
  );
}

/* ───────────────────────── bezpieczeństwo ───────────────────────── */

/** Uproszczony piktogram „substancja żrąca”: czerwony romb, kropla z probówki nadżera płytkę. `r` – pół przekątnej. */
export function PiktogramZracy({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  const s = r / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,-24 L24,0 L0,24 L-24,0 Z" fill="#f4f2ea" stroke="#e03a3a" strokeWidth={3.4} strokeLinejoin="round" />
      {/* probówka */}
      <path d="M-11,-11 L-2,-6" stroke="#1b1a26" strokeWidth={4} strokeLinecap="round" />
      {/* kropla */}
      <path d="M0,-3 q-2.6,4 0,5.4 q2.6,-1.4 0,-5.4 Z" fill="#1b1a26" />
      {/* nadżarta płytka */}
      <path d="M-11,10 L-3,10 L-1.5,6.5 L1.5,6.5 L3,10 L11,10 L11,13 L-11,13 Z" fill="#1b1a26" />
    </g>
  );
}

/* ───────────────────────── małe drobiny do „lupy” ───────────────────────── */

/** Kation wodoru H⁺. */
export function JonH({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return <Atom x={x} y={y} el="H" r={11} ladunek={1} opacity={opacity} />;
}

/** Anion wodorotlenkowy OH⁻ (tlen z wodorem, ładunek −). */
export function JonOH({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <Atom x={x - 10} y={y + 5} el="H" r={8} podpis={false} />
      <Atom x={x + 3} y={y} el="O" r={12} ladunek={-1} podpis={false} />
    </g>
  );
}

/** Cząsteczka wody; `nowa` – obwódka w kolorze akcentu (powstała w reakcji zobojętniania). */
export function CzasteczkaWody({ x, y, opacity = 1, nowa = false }: { x: number; y: number; opacity?: number; nowa?: boolean }) {
  return (
    <g opacity={opacity}>
      {nowa && <circle cx={x} cy={y + 2} r={21} fill="none" stroke={C.accent} strokeWidth={2} />}
      <Atom x={x - 10} y={y + 8} el="H" r={7.5} podpis={false} />
      <Atom x={x + 10} y={y + 8} el="H" r={7.5} podpis={false} />
      <Atom x={x} y={y - 1} el="O" r={11.5} podpis={false} />
    </g>
  );
}

export { Wiazanie };
