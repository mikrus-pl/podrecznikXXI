/**
 * Wspólne rzeczy dla scen SVG chemii – BEZ three.js (nie importuj tu `fizyka/lab`, `fizyka/em`, `@react-three/*`:
 * scena SVG nie może ładować three.js nawet pośrednio; pilnuje tego `npm run check:bundle`).
 *
 * Język wizualny chemii (ten sam we wszystkich scenach – te same drobiny wyglądają zawsze tak samo):
 * - pierwiastki: kolory inspirowane konwencją CPK, przygaszone pod ciemne tło portalu (`kolorPierwiastka`),
 *   H jasny, C grafitowy z jasną obwódką, O czerwony, N niebieski, Cl zielony, S żółty, metale – odcienie metalu;
 * - cząstki elementarne jak w fizyce: proton różowy (+), neutron szary, elektron niebieski (−);
 * - ładunek jonu zawsze jako znak w kółku przy drobinie (`Atom` z `ladunek`), nie jako kolor;
 * - woda / roztwór – chłodny błękit o niskim kryciu, energia i „to, na co patrzymy” – akcent portalu (limonka).
 * Spokojnie: 2–3 kolory znaczeniowe na scenę, bez poświat i gradientów tęczowych.
 *
 * Zapis wzorów: `<Wzor x y s="H2SO4" />`, `s="SO4^2-"`, `s="Ca(OH)2"`, `s="Na^+"` – cyfry po symbolu lub nawiasie
 * idą do indeksu dolnego, część po `^` do górnego. Liczby po polsku: `fmt(0.5, 1)` → „0,5”.
 */
import type { ReactElement } from "react";
import { F, FONT, MONO, clamp, fmt, lerp } from "../fizyka/svg-wspolne";

export { FONT_DISPLAY, liczba, svgPoint, useElementSize, viewWidth } from "../fizyka/svg-wspolne";
export { clamp, fmt, lerp, FONT, MONO };
/**
 * Gotowe odtwarzacze z pauzą (bez three.js) – nie pisz własnego:
 * `usePlayer(klucz, sekundy, włączony)` → { t, running, paused, toggle } + przycisk SVG `Guzik` (fizyka),
 * `useStanKroku` – stan lokalny, który wraca do ustawień kroku przy zmianie kroku,
 * `usePlay` – start / pauza / dalej / od nowa (biologia).
 */
export { Guzik, usePlayer, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
export { usePlay } from "../biologia/kosc-laboratorium-wspolne";

export const C = {
  ...F,
  /** cząstki elementarne – jak w scenach fizyki jądrowej */
  proton: F.plus,
  neutron: "#a9aec8",
  elektron: F.minus,
  /** woda i roztwór (tło cieczy), szkło laboratoryjne */
  woda: "rgba(74,168,255,0.16)",
  wodaBrzeg: "rgba(74,168,255,0.55)",
  szklo: "rgba(220,230,255,0.55)",
  /** osad, kryształ, ciało stałe */
  osad: "#d9d4c4",
} as const;

/** Kolory pierwiastków (CPK, przygaszone). Nieznany symbol → neutralny fiolet. */
const KOLORY: Record<string, string> = {
  H: "#e9e9f2",
  C: "#4a4d5e",
  N: "#5b8cff",
  O: "#f0645a",
  F: "#9be37a",
  Cl: "#5fd38a",
  Br: "#c0644a",
  I: "#9a6ad6",
  S: "#f2c14e",
  P: "#ff9a4d",
  He: "#d6f3ff",
  Ne: "#ffb3a0",
  Ar: "#9fdcf0",
  Li: "#c79bff",
  Na: "#a08bff",
  K: "#8f7ae0",
  Mg: "#9fd6a0",
  Ca: "#c6d9a0",
  Al: "#c9ccd8",
  Fe: "#d0864e",
  Cu: "#d98a5a",
  Zn: "#a9b4cf",
  Ag: "#dfe3ee",
  Au: "#f0cf5a",
  Pb: "#7f8499",
  Si: "#d8b98a",
};

export function kolorPierwiastka(sym: string): string {
  return KOLORY[sym] ?? "#c2a6d8";
}

/** Czy na danym kolorze tła lepiej pisać ciemnym tekstem. */
export function ciemnyTekst(kolor: string): boolean {
  const m = /^#([0-9a-f]{6})$/i.exec(kolor);
  if (!m) return false;
  const n = parseInt(m[1]!, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

/** Względne promienie drobin do rysunku (umowne, rosną z wielkością atomu; jony metali mniejsze). */
export function promien(sym: string, bazowy = 18): number {
  const skala: Record<string, number> = { H: 0.7, C: 0.95, N: 0.92, O: 0.9, F: 0.85, Cl: 1.15, Br: 1.25, I: 1.35, S: 1.15, P: 1.12, Na: 1.3, K: 1.45, Mg: 1.2, Ca: 1.35, Fe: 1.15, Cu: 1.1, Zn: 1.1, Al: 1.2 };
  return bazowy * (skala[sym] ?? 1);
}

type Kawalek = { t: string; poz: "zwykly" | "dolny" | "gorny" };

/** Rozbiór zapisu wzoru na kawałki zwykłe / indeksy dolne / górne. „SO4^2-” → S, O, ₄, ²⁻. */
export function rozbierzWzor(s: string): Kawalek[] {
  const out: Kawalek[] = [];
  const [glowna, gorna] = s.split("^");
  const g = glowna ?? "";
  let i = 0;
  while (i < g.length) {
    const ch = g[i]!;
    if (/[0-9]/.test(ch)) {
      const prev = i > 0 ? g[i - 1]! : "";
      // cyfra po literze lub nawiasie zamykającym → indeks dolny; na początku (współczynnik) → zwykła
      const dolny = /[A-Za-z)\]]/.test(prev) || (out.length > 0 && out[out.length - 1]!.poz === "dolny");
      let j = i;
      while (j < g.length && /[0-9]/.test(g[j]!)) j++;
      out.push({ t: g.slice(i, j), poz: dolny ? "dolny" : "zwykly" });
      i = j;
    } else {
      let j = i;
      while (j < g.length && !/[0-9]/.test(g[j]!)) j++;
      out.push({ t: g.slice(i, j), poz: "zwykly" });
      i = j;
    }
  }
  if (gorna) out.push({ t: gorna.replace(/-/g, "−"), poz: "gorny" });
  return out;
}

/**
 * Wzór chemiczny w SVG z prawdziwymi indeksami. Przesunięcia liczone w `em`, więc działa przy każdym rozmiarze.
 * `anchor` jak w `<text textAnchor>`.
 */
export function Wzor({
  x,
  y,
  s,
  size = 22,
  color = C.text,
  weight = 600,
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
  const parts = rozbierzWzor(s);
  const nodes: ReactElement[] = [];
  // Przesunięcia linii bazowej w jednostkach rysunku (nie w `em`: `em` w tspanie z mniejszą czcionką jest mniejsze,
  // więc powrót z indeksu lądowałby za wysoko).
  let shift = 0;
  parts.forEach((p, k) => {
    const target = (p.poz === "dolny" ? 0.32 : p.poz === "gorny" ? -0.45 : 0) * size;
    const dy = target - shift;
    shift = target;
    nodes.push(
      <tspan key={k} dy={dy ? dy : undefined} fontSize={p.poz === "zwykly" ? size : size * 0.68}>
        {p.t}
      </tspan>,
    );
  });
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={font} textAnchor={anchor}>
      {nodes}
    </text>
  );
}

/**
 * Jedna drobina: kółko w kolorze pierwiastka z symbolem, opcjonalnie ładunek jonu w kółeczku (+, 2+, −, 2−).
 * `wyroznij` – obwódka w kolorze akcentu (to, na co patrzymy).
 */
export function Atom({
  x,
  y,
  el,
  r,
  ladunek,
  wyroznij = false,
  podpis = true,
  opacity = 1,
}: {
  x: number;
  y: number;
  el: string;
  r?: number;
  ladunek?: number;
  wyroznij?: boolean;
  podpis?: boolean;
  opacity?: number;
}) {
  const rr = r ?? promien(el);
  const fill = kolorPierwiastka(el);
  const txt = ciemnyTekst(fill) ? C.ink : C.text;
  const znak = ladunek ? `${Math.abs(ladunek) > 1 ? Math.abs(ladunek) : ""}${ladunek > 0 ? "+" : "−"}` : "";
  const rb = Math.max(7, rr * 0.42);
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={rr} fill={fill} stroke={wyroznij ? C.accent : "rgba(255,255,255,0.35)"} strokeWidth={wyroznij ? 3 : 1.2} />
      {podpis && rr >= 9 && (
        <text x={x} y={y + rr * 0.36} textAnchor="middle" fontSize={Math.max(10, rr * 0.95)} fontWeight={700} fill={txt} fontFamily={FONT}>
          {el}
        </text>
      )}
      {znak && (
        <g>
          <circle cx={x + rr * 0.78} cy={y - rr * 0.78} r={rb} fill={C.ink} stroke={ladunek! > 0 ? C.plus : C.minus} strokeWidth={1.6} />
          <text x={x + rr * 0.78} y={y - rr * 0.78 + rb * 0.38} textAnchor="middle" fontSize={rb * (znak.length > 1 ? 0.95 : 1.15)} fontWeight={700} fill={ladunek! > 0 ? C.plus : C.minus} fontFamily={FONT}>
            {znak}
          </text>
        </g>
      )}
    </g>
  );
}

/** Wiązanie między dwoma środkami drobin: pojedyncze, podwójne lub potrójne (kreski równoległe). */
export function Wiazanie({ x1, y1, x2, y2, krotnosc = 1, color = "rgba(255,255,255,0.6)", width = 3 }: { x1: number; y1: number; x2: number; y2: number; krotnosc?: 1 | 2 | 3; color?: string; width?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const gap = width * 1.9;
  const offs = krotnosc === 1 ? [0] : krotnosc === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
  return (
    <g>
      {offs.map((o, i) => (
        <line key={i} x1={x1 + nx * o} y1={y1 + ny * o} x2={x2 + nx * o} y2={y2 + ny * o} stroke={color} strokeWidth={width} strokeLinecap="round" />
      ))}
    </g>
  );
}

/** Mała stała losowość do rozmieszczania drobin (powtarzalna – ten sam rysunek przy każdym renderze). */
export function losowe(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Odcień między dwoma kolorami #rrggbb (np. barwa wskaźnika przy zmianie pH). */
export function mieszajKolor(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const k = clamp(t, 0, 1);
  const ch = (sh: number) => Math.round(lerp((pa >> sh) & 255, (pb >> sh) & 255, k));
  return `#${[16, 8, 0].map((sh) => ch(sh).toString(16).padStart(2, "0")).join("")}`;
}

/** Zlewka (szkic): obrys szkła, ciecz do poziomu `poziom` (0–1), podziałka co 1/5. Zwraca grupę SVG. */
export function Zlewka({ x, y, w, h, poziom, ciecz = C.woda, brzeg = C.wodaBrzeg, podzialka = true }: { x: number; y: number; w: number; h: number; poziom: number; ciecz?: string; brzeg?: string; podzialka?: boolean }) {
  const lvl = clamp(poziom, 0, 1);
  const top = y + h - h * 0.92 * lvl;
  return (
    <g>
      <path d={`M${x},${top} L${x},${y + h - 10} Q${x},${y + h} ${x + 10},${y + h} L${x + w - 10},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 10} L${x + w},${top} Z`} fill={ciecz} />
      <line x1={x} y1={top} x2={x + w} y2={top} stroke={brzeg} strokeWidth={2} />
      <path d={`M${x - 6},${y} L${x},${y + 6} L${x},${y + h - 10} Q${x},${y + h} ${x + 10},${y + h} L${x + w - 10},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 10} L${x + w},${y}`} fill="none" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
      {podzialka &&
        [1, 2, 3, 4].map((i) => <line key={i} x1={x + w - 14} y1={y + h - (h * 0.92 * i) / 5} x2={x + w} y2={y + h - (h * 0.92 * i) / 5} stroke={C.szklo} strokeWidth={1.2} opacity={0.7} />)}
    </g>
  );
}

/** Liczba z jednostką po polsku, np. `jednostka(12.5, "g")` → „12,5 g”. */
export function jednostka(v: number, u: string, digits = 1): string {
  return `${fmt(v, digits)} ${u}`;
}

export { MONO as FONT_MONO };
