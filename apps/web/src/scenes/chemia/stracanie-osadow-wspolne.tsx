/**
 * Wspólne rzeczy scen zespołu L4 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `chemia/stracanie-osadow`, `chemia/synteza-i-wydajnosc`, `chemia/stechiometria-waga`.
 *
 * - `BARWA` – prawdziwe barwy roztworów i osadów z lekcji (roztwór CuSO₄ błękitny, FeCl₃ żółtobrązowy; osad Cu(OH)₂
 *   niebieski, Fe(OH)₃ czerwonobrunatny, AgCl / CaCO₃ / BaSO₄ białe, PbI₂ intensywnie żółty, CuO czarny),
 * - `Jon` – drobina jonu: prosty jon to `Atom` z `svg-wspolne`, złożony (SO₄²⁻, NO₃⁻, OH⁻, CO₃²⁻) – kółko w kolorze
 *   pierwszego atomu wzoru, ze wzorem w środku i ładunkiem w kółeczku jak w `Atom`,
 * - `Rownanie` – zapis z wieloma indeksami górnymi i dolnymi: `t={["Cu^2+", "+", "2OH^-", "→", "Cu(OH)2↓"]}`
 *   (każdy element tablicy to jeden „wyraz” w rozumieniu `rozbierzWzor`; przecinek jako osobny element),
 * - `Probowka` – probówka z cieczą (barwa), zawiesiną i warstwą osadu (galaretowaty / serowaty / krystaliczny),
 * - `PiktogramZracy` – uproszczony znak GHS05 (substancja żrąca),
 * - `FS` – wielkości napisów na planszy 600 × 600 (na telefonie 600 j. ≈ 340 px, więc 23 j. ≈ 13 px).
 * Przycisk i odtwarzacz: `Guzik`, `usePlay` z `biologia/kosc-laboratorium-wspolne.tsx` (bez three.js).
 */
import { useId, type ReactElement } from "react";
import { Atom, C, FONT, ciemnyTekst, kolorPierwiastka, promien, rozbierzWzor } from "./svg-wspolne";

export const VB = "0 0 600 600";
export const FS = { big: 27, eq: 24, txt: 23, small: 21 } as const;

/** Barwy z lekcji (roztwory: kolor + krycie, osady: kolor kryjący). */
export const BARWA = {
  /** roztwór z jonami Cu²⁺ – niebieski (błękitny) */
  miedz: "#3f8fe6",
  /** roztwór z jonami Fe³⁺ – żółtobrązowy */
  zelazo3: "#c98d2c",
  /** osady */
  CuOH2: "#5fa4ea",
  FeOH3: "#9a4a24",
  AgCl: "#ecebe4",
  PbI2: "#f2d22e",
  CaCO3: "#f1f0ea",
  BaSO4: "#f1f0ea",
  CuO: "#17171c",
} as const;

export type Wyglad = "galaretowaty" | "serowaty" | "krystaliczny";

/** Jon prosty (`f` = symbol pierwiastka) albo złożony (`f` = „SO4”, „NO3”, „OH”, „CO3”). */
export function Jon({ x, y, f, q, r, wyroznij = false, opacity = 1 }: { x: number; y: number; f: string; q: number; r?: number; wyroznij?: boolean; opacity?: number }) {
  const els = f.match(/[A-Z][a-z]?/g) ?? [f];
  const prosty = els.length === 1 && !/\d/.test(f);
  if (prosty) return <Atom x={x} y={y} el={f} r={r ?? promien(f, 18)} ladunek={q} wyroznij={wyroznij} opacity={opacity} />;
  const rr = r ?? 23;
  const fill = kolorPierwiastka(els[0]!);
  const txt = ciemnyTekst(fill) ? C.ink : C.text;
  const znak = `${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "−"}`;
  const rb = Math.max(7, rr * 0.42);
  const fs = rr * 0.7;
  const parts = rozbierzWzor(f);
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={rr} fill={fill} stroke={wyroznij ? C.accent : "rgba(255,255,255,0.35)"} strokeWidth={wyroznij ? 3 : 1.2} />
      <text x={x} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={txt} fontFamily={FONT}>
        {parts.map((p, i) => (
          <tspan key={i} dy={p.poz === "dolny" ? fs * 0.25 : i > 0 && parts[i - 1]!.poz === "dolny" ? -fs * 0.25 : undefined} fontSize={p.poz === "dolny" ? fs * 0.7 : undefined}>
            {p.t}
          </tspan>
        ))}
      </text>
      <circle cx={x + rr * 0.78} cy={y - rr * 0.78} r={rb} fill={C.ink} stroke={q > 0 ? C.plus : C.minus} strokeWidth={1.6} />
      <text x={x + rr * 0.78} y={y - rr * 0.78 + rb * 0.38} textAnchor="middle" fontSize={rb * (znak.length > 1 ? 0.95 : 1.15)} fontWeight={700} fill={q > 0 ? C.plus : C.minus} fontFamily={FONT}>
        {znak}
      </text>
    </g>
  );
}

/** Promień jonu na rysunku (umowny): jony złożone większe, proste według `promien`. */
export function promienJonu(f: string, skala = 1): number {
  const els = f.match(/[A-Z][a-z]?/g) ?? [f];
  if (els.length === 1 && !/\d/.test(f)) return promien(f, 17.5) * skala;
  return (f === "OH" ? 21 : 23.5) * skala;
}

const BEZ_SPACJI = new Set([",", ".", ")", ":"]);

/**
 * Zapis z wieloma indeksami: elementy tablicy `t` rozdzielane spacją (przecinek doklejany bez spacji).
 * Przesunięcia indeksów liczone w jednostkach rysunku (bez dryfu linii bazowej). `skresl` – numery elementów
 * do przekreślenia, `kolory` – barwa wybranych elementów.
 */
export function Rownanie({
  x,
  y,
  t,
  size = FS.eq,
  color = C.text,
  weight = 600,
  anchor = "start",
  skresl = [],
  kolory = {},
}: {
  x: number;
  y: number;
  t: string[];
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  skresl?: number[];
  kolory?: Record<number, string>;
}) {
  const nodes: ReactElement[] = [];
  let shift = 0; // bieżące przesunięcie linii bazowej (w jednostkach rysunku)
  let k = 0;
  t.forEach((tok, i) => {
    if (i > 0 && !BEZ_SPACJI.has(tok)) {
      nodes.push(
        <tspan key={k++} dy={shift ? -shift : undefined}>
          {" "}
        </tspan>,
      );
      shift = 0;
    }
    const parts = /\d|\^/.test(tok) ? rozbierzWzor(tok) : [{ t: tok, poz: "zwykly" as const }];
    for (const p of parts) {
      const target = p.poz === "dolny" ? 0.3 * size : p.poz === "gorny" ? -0.42 * size : 0;
      const dy = target - shift;
      shift = target;
      nodes.push(
        <tspan
          key={k++}
          dy={dy ? dy : undefined}
          fontSize={p.poz === "zwykly" ? undefined : size * 0.68}
          fill={kolory[i]}
          textDecoration={skresl.includes(i) ? "line-through" : undefined}
        >
          {p.t}
        </tspan>,
      );
    }
  });
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} pointerEvents="none">
      {nodes}
    </text>
  );
}

/** Zwykły napis SVG w kroju portalu (bez przechwytywania kliknięć). */
export function Tekst({
  x,
  y,
  children,
  size = FS.txt,
  color = C.text,
  weight = 400,
  anchor = "start",
  opacity,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

/**
 * Probówka: `poziom` cieczy 0–1 (od dna), `barwa` cieczy (#rrggbb) z kryciem `krycie` (0 = bezbarwna),
 * `zawiesina` 0–1 – zmętnienie barwą osadu, `osad` 0–1 – wysokość warstwy osadu (część wysokości probówki).
 */
export function Probowka({
  x,
  y,
  w,
  h,
  poziom,
  barwa,
  krycie = 0,
  osadBarwa,
  zawiesina = 0,
  osad = 0,
  wyglad = "krystaliczny",
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  poziom: number;
  barwa?: string;
  krycie?: number;
  osadBarwa?: string;
  zawiesina?: number;
  osad?: number;
  wyglad?: Wyglad;
  opacity?: number;
}) {
  const id = useId().replace(/:/g, "");
  const r = w / 2;
  const dno = y + h;
  const kontur = `M${x},${y} L${x},${dno - r} A${r},${r} 0 0 0 ${x + w},${dno - r} L${x + w},${y}`;
  const wnetrze = `M${x + 1.5},${y} L${x + 1.5},${dno - r} A${r - 1.5},${r - 1.5} 0 0 0 ${x + w - 1.5},${dno - r} L${x + w - 1.5},${y} Z`;
  const lvl = Math.max(0, Math.min(1, poziom));
  const top = dno - h * 0.95 * lvl;
  const hOs = h * Math.max(0, Math.min(1, osad));
  const osTop = dno - hOs;
  const brzeg = (() => {
    if (wyglad === "galaretowaty") {
      // falisty, „puszysty” wierzch warstwy
      const n = 4;
      let d = `M${x},${osTop + 4}`;
      for (let i = 0; i < n; i++) {
        const x0 = x + (w * i) / n;
        const x1 = x + (w * (i + 1)) / n;
        d += ` Q${(x0 + x1) / 2},${osTop - 7} ${x1},${osTop + 4}`;
      }
      return `${d} L${x + w},${dno} L${x},${dno} Z`;
    }
    return `M${x},${osTop} L${x + w},${osTop} L${x + w},${dno} L${x},${dno} Z`;
  })();
  return (
    <g opacity={opacity} pointerEvents="none">
      <defs>
        <clipPath id={`pr-${id}`}>
          <path d={wnetrze} />
        </clipPath>
      </defs>
      <g clipPath={`url(#pr-${id})`}>
        {lvl > 0.005 && (
          <>
            <rect x={x} y={top} width={w} height={dno - top} fill={C.woda} />
            {barwa && krycie > 0.005 && <rect x={x} y={top} width={w} height={dno - top} fill={barwa} opacity={krycie} />}
            {osadBarwa && zawiesina > 0.005 && <rect x={x} y={top} width={w} height={dno - top} fill={osadBarwa} opacity={0.85 * zawiesina} />}
            <line x1={x} y1={top} x2={x + w} y2={top} stroke={C.wodaBrzeg} strokeWidth={1.6} />
          </>
        )}
        {osadBarwa && hOs > 0.5 && (
          <g>
            <path d={brzeg} fill={osadBarwa} stroke={osadBarwa === BARWA.CuO ? "rgba(255,255,255,0.35)" : "none"} strokeWidth={1} />
            {wyglad === "serowaty" &&
              [0.2, 0.5, 0.8, 0.35, 0.68].map((fx, i) => (
                <circle key={i} cx={x + w * fx} cy={osTop + (i < 3 ? 2 : -6)} r={w * 0.16} fill={osadBarwa} />
              ))}
            {wyglad === "krystaliczny" &&
              [0.15, 0.4, 0.62, 0.85, 0.28, 0.73].map((fx, i) => (
                <circle key={i} cx={x + w * fx} cy={osTop + 4 + (i % 3) * 4} r={1.4} fill={C.ink} opacity={0.35} />
              ))}
          </g>
        )}
      </g>
      <path d={kontur} fill="none" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={x - 5} y1={y} x2={x + w + 5} y2={y} stroke={C.szklo} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

/** Uproszczony piktogram GHS05 „substancja żrąca”: romb z czerwoną obwódką, krople nad płytką. */
export function PiktogramZracy({ x, y, s = 30 }: { x: number; y: number; s?: number }) {
  const h = s / 2;
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d={`M0,${-h} L${h},0 L0,${h} L${-h},0 Z`} fill="#f4f4f4" stroke="#e5484d" strokeWidth={s * 0.09} strokeLinejoin="round" />
      <path d={`M${-s * 0.16},${-s * 0.2} q${s * 0.05},${s * 0.1} 0,${s * 0.15} q${-s * 0.05},${-s * 0.05} 0,${-s * 0.15} Z`} fill="#111" />
      <path d={`M${s * 0.1},${-s * 0.2} q${s * 0.05},${s * 0.1} 0,${s * 0.15} q${-s * 0.05},${-s * 0.05} 0,${-s * 0.15} Z`} fill="#111" />
      <rect x={-s * 0.24} y={s * 0.06} width={s * 0.48} height={s * 0.09} fill="#111" />
    </g>
  );
}
