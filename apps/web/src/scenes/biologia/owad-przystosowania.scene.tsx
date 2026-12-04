/**
 * Aparaty gębowe owadów (2D, SVG) – pięć typów z lekcji `stawonogi-owady-mistrzowie-przystosowan`, każdy na głowie
 * owada, który go ma, i z pokarmem, który pobiera:
 *   gryzący        – konik polny (głowa z przodu, po bokach przedplecze i przednie odnóża): żuwaczki jak obcęgi
 *                    odcinają kawałek liścia,
 *   ssący          – motyl (z boku): trąbka zwinięta w spiralę rozwija się i wysysa nektar z głębi kwiatu,
 *   kłująco-ssący  – komar, samica (z boku): kłujka przebija skórę i wysysa krew z naczynia,
 *   liżący         – mucha domowa (z boku): poduszeczka zwilża cukier śliną, potem zlizuje powstały płyn,
 *   gryząco-liżący – pszczoła miodna (z boku): żuwaczki (do wosku) i długi języczek zlizujący nektar.
 * Aparat gębowy jest zawsze limonkowy, głowa – przygaszona. Przycisk „Pokaż pobieranie pokarmu”
 * (start / pauza / dalej / jeszcze raz) odtwarza jeden przebieg; potem rysunek stoi w stanie końcowym.
 * Rysunki są schematyczne: widać tylko głowę i początek tułowia, skala umowna (głowa owada ogromnie powiększona
 * względem kwiatu i skóry), kolory umowne. U komara pokazana jest sama kłujka – pochewka, która ją osłania, jest pominięta.
 *
 * Elementy (id → YAML `parts`): "gryzacy", "ssacy", "klujaco-ssacy", "lizacy", "gryzaco-lizacy" – aparat gębowy
 *   danego typu; wybranie elementu samo przełącza rysunek na ten typ.
 * Stan (`controls` / `state` / `params`):
 *   aparat ("gryzacy") – "gryzacy" | "ssacy" | "klujaco-ssacy" | "lizacy" | "gryzaco-lizacy",
 *   koniec (false)     – stan końcowy (aparat w trakcie pobierania pokarmu) bez animacji – dla kroków przewodnika,
 *   postep (0)         – dowolny moment przebiegu bez animacji, 0…1 (np. 0.5 u muchy: ślina spływa na cukier).
 *
 * zespół: B6b
 */
import type { ReactElement, ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, mix } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Czlony, HL, LINIA, gladka, type Pt } from "./stawonogi-plan-budowy-wspolne";

type Typ = "gryzacy" | "ssacy" | "klujaco-ssacy" | "lizacy" | "gryzaco-lizacy";
const TYPY: Typ[] = ["gryzacy", "ssacy", "klujaco-ssacy", "lizacy", "gryzaco-lizacy"];

/** `linie` – opis działania w dwóch krótkich wierszach (czytelne także na telefonie), `przyklady` – do opisu dostępności */
const OPIS: Record<Typ, { nazwa: string; owad: string; linie: [string, string]; przyklady: string }> = {
  gryzacy: { nazwa: "aparat gryzący", owad: "konik polny", linie: ["Żuwaczki odcinają i rozdrabniają", "stały pokarm, np. liście."], przyklady: "chrząszcze, konik polny, pasikonik, mrówka, ważka" },
  ssacy: { nazwa: "aparat ssący", owad: "bielinek kapustnik", linie: ["Trąbka rozwija się i wysysa", "nektar z głębi kwiatu."], przyklady: "motyle: bielinek kapustnik, paź królowej, rusałka pawik" },
  "klujaco-ssacy": { nazwa: "aparat kłująco-ssący", owad: "komar (samica)", linie: ["Kłujka przebija skórę lub roślinę", "i wysysa krew albo soki."], przyklady: "komar (samica), mszyca, pluskwa" },
  lizacy: { nazwa: "aparat liżący", owad: "mucha domowa", linie: ["Poduszeczka zwilża pokarm śliną", "i zlizuje powstały płyn."], przyklady: "mucha domowa" },
  "gryzaco-lizacy": { nazwa: "aparat gryząco-liżący", owad: "pszczoła miodna", linie: ["Żuwaczki formują wosk,", "a języczek zlizuje nektar."], przyklady: "pszczoła miodna, trzmiel" },
};

/** czas jednego przebiegu (s) */
const T = 4;
const TLO = "#15131f";
const OKO = "#2a2230";
const K = {
  konik: "#7f8c58",
  konikJasny: "#98a56c",
  motyl: "#77706a",
  skrzydlo: "#e6e4dc",
  komar: "#857a70",
  mucha: "#6c6b78",
  muchaOko: "#8a4c40",
  pszczola: "#b3954f",
  pszczolaCiemny: "#5d4a2a",
  lisc: "#5c8a58",
  platek: "#9a8ac8",
  nektar: B.sun,
  krew: "#cf5766",
  slina: B.cyan,
  skora: "#c8a392",
  cukier: "#e9e6f2",
} as const;

const rad = Math.PI / 180;

function Tekst({ x, y, children, size = 22, color = B.text, weight = 400, anchor = "start" }: { x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** Podpis części aparatu z kreską do rysunku. */
function Podpis({ x, y, tekst, cel, anchor = "end" }: { x: number; y: number; tekst: string; cel: Pt; anchor?: "start" | "end" }) {
  const x0 = anchor === "end" ? x + 8 : x - 8;
  return (
    <g pointerEvents="none">
      <path d={`M${x0},${y - 7} L${cel[0]},${cel[1]}`} stroke={HL} strokeWidth={1.4} strokeOpacity={0.75} fill="none" />
      <Tekst x={x} y={y} size={25} color={HL} weight={600} anchor={anchor}>
        {tekst}
      </Tekst>
    </g>
  );
}

/** Rurka: limonkowa ścianka i ciemny kanał w środku. */
function Rurka({ d, w, kanal = 0.42 }: { d: string; w: number; kanal?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={HL} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={TLO} strokeWidth={w * kanal} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const lamana = (pts: Pt[]) => "M" + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L");

/** Punkt na łamanej w ułamku jej długości (0 = początek, 1 = koniec). */
function naLamanej(pts: Pt[], u: number): Pt {
  const dl = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i]![0], p[1] - pts[i]![1]));
  const calosc = dl.reduce((s, v) => s + v, 0);
  let s = clamp(u, 0, 1) * calosc;
  for (let i = 0; i < dl.length; i++) {
    if (s <= dl[i]! || i === dl.length - 1) {
      const t = dl[i]! > 0 ? s / dl[i]! : 0;
      return [lerp(pts[i]![0], pts[i + 1]![0], t), lerp(pts[i]![1], pts[i + 1]![1], t)];
    }
    s -= dl[i]!;
  }
  return pts[pts.length - 1]!;
}

/** Krople płynu wędrujące w rurce: `kier` = 1 od końca do nasady (ssanie), -1 od nasady do końca (ślina). */
function Krople({ pts, faza, kolor, kier = 1, n = 3, r = 2.6 }: { pts: Pt[]; faza: number; kolor: string; kier?: 1 | -1; n?: number; r?: number }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, j) => {
        const u = (faza + j / n) % 1;
        const p = naLamanej(pts, kier === 1 ? 1 - u : u);
        return <circle key={j} cx={p[0]} cy={p[1]} r={r} fill={kolor} />;
      })}
    </g>
  );
}

/** Maska: tylna część ciała owada blednie ku prawej krawędzi – scena pokazuje głowę i przód ciała. */
function Zanik() {
  return (
    <defs>
      <linearGradient id="b6b-ap-zanik-g" gradientUnits="userSpaceOnUse" x1={468} x2={600} y1={0} y2={0}>
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id="b6b-ap-zanik" maskUnits="userSpaceOnUse" x={-60} y={-60} width={780} height={720}>
        <rect x={-60} y={-60} width={780} height={720} fill="url(#b6b-ap-zanik-g)" />
      </mask>
    </defs>
  );
}

/** kolor konika przyciemniony w stronę tła – dalsze części ciała */
const kryjK = (ile: number) => mix(K.konik, TLO, ile);
const cialo = (kolor: string, w = 1.6) => ({ fill: kolor, stroke: LINIA, strokeWidth: w, strokeLinejoin: "round" as const });
const blona = { fill: K.skrzydlo, fillOpacity: 0.16, stroke: LINIA, strokeWidth: 1.3, strokeOpacity: 0.7, strokeLinejoin: "round" as const };
const zylki = { fill: "none", stroke: K.skrzydlo, strokeWidth: 1, strokeOpacity: 0.35 };

function Oko({ cx, cy, rx, ry, kat = 0, kolor = OKO, obrys = "rgba(12,10,16,0.75)" }: { cx: number; cy: number; rx: number; ry: number; kat?: number; kolor?: string; obrys?: string }) {
  return (
    <g transform={`rotate(${kat} ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={kolor} stroke={obrys} strokeWidth={1.5} />
      {/* fasetki – oko złożone */}
      <path
        d={`M${cx - rx * 0.55},${cy - ry * 0.5} Q${cx},${cy - ry * 0.72} ${cx + rx * 0.55},${cy - ry * 0.5} M${cx - rx * 0.8},${cy} Q${cx},${cy - ry * 0.22} ${cx + rx * 0.8},${cy} M${cx - rx * 0.6},${cy + ry * 0.48} Q${cx},${cy + ry * 0.28} ${cx + rx * 0.6},${cy + ry * 0.48} M${cx},${cy - ry * 0.8} V${cy + ry * 0.8}`}
        fill="none"
        stroke="rgba(255,255,255,0.13)"
        strokeWidth={1.1}
      />
    </g>
  );
}

/** Kwiat w przekroju: rurka korony z nektarem na dnie; (0,0) = powierzchnia nektaru, oś kwiatu w górę. */
function Kwiat({ ubytek, szer = 12, wys = 74 }: { ubytek: number; szer?: number; wys?: number }) {
  const poziom = 2 + ubytek * 9;
  const platek = (s: 1 | -1) =>
    `M${s * (szer + 1)},${-wys + 2} C${s * (szer + 26)},${-wys + 6} ${s * (szer + 58)},${-wys - 4} ${s * (szer + 74)},${-wys - 36} C${s * (szer + 44)},${-wys - 50} ${s * (szer + 10)},${-wys - 34} ${s * (szer - 3)},${-wys - 6} Z`;
  return (
    <g>
      {/* łodyga i kielich */}
      <path d="M0,22 C2,34 -2,44 0,60" fill="none" stroke={K.lisc} strokeWidth={5} strokeLinecap="round" />
      {/* płatek z tyłu */}
      <path d={`M${-szer},${-wys - 4} C${-szer - 14},${-wys - 40} ${szer + 14},${-wys - 40} ${szer},${-wys - 4} Z`} fill={K.platek} fillOpacity={0.4} />
      <path d={platek(-1)} fill={K.platek} fillOpacity={0.8} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.6} />
      <path d={platek(1)} fill={K.platek} fillOpacity={0.8} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.6} />
      {/* rurka korony */}
      <path d={`M${-szer - 2},${-wys} L${-szer + 2},14 Q0,22 ${szer - 2},14 L${szer + 2},${-wys}`} fill={K.platek} fillOpacity={0.3} stroke={LINIA} strokeWidth={1.4} strokeOpacity={0.75} />
      <path d={`M${-szer - 5},-8 C${-szer - 7},14 ${-6},27 0,27 C6,27 ${szer + 7},14 ${szer + 5},-8 C${szer},2 ${-szer},2 ${-szer - 5},-8 Z`} fill={K.lisc} fillOpacity={0.9} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} />
      {/* nektar */}
      <path d={`M${-szer + 2.4},${poziom} L${-szer + 2.6},13 Q0,20 ${szer - 2.6},13 L${szer - 2.4},${poziom} Z`} fill={K.nektar} fillOpacity={0.95} />
    </g>
  );
}

interface RysProps {
  /** postęp pobierania pokarmu 0…1 */
  a: number;
  /** aparat gębowy – scena opakowuje go w `SvgPart` */
  aparat: (dzieci: ReactNode) => ReactElement;
}

/* ───────────── gryzący: konik polny, głowa z przodu ───────────── */

/** prawa połowa głowy konika z przodu: wysoka, „końska” twarz – najszersza przy oczach, zwęża się ku żuwaczkom */
// prettier-ignore
const KONIK_GLOWA: Pt[] = [[0, 46], [26, 48], [48, 60], [64, 84], [70, 118], [66, 158], [58, 196], [50, 226], [40, 246], [0, 250]];
const lustroX = (prawa: Pt[]): Pt[] => [
  ...prawa,
  ...prawa
    .slice(1, -1)
    .reverse()
    .map(([x, y]) => [-x, y] as Pt),
];

function Gryzacy({ a, aparat }: RysProps) {
  // dwa zgryzy: żuwaczki zamykają się przy a = 0,25 i 0,75; po każdym zgryzie w brzegu liścia jest większy ubytek
  const rozwarcie = 15 * Math.abs(Math.cos(2 * Math.PI * a));
  const r = a < 0.25 ? 0 : a < 0.75 ? 13 : 24;
  const ciemna = "rgba(20,24,8,0.45)";
  const strona = (s: 1 | -1) => (
    <g transform={`scale(${s} 1)`}>
      {/* przedplecze (za głową) i odnóże przedniej pary oparte o liść – widać, że głowa należy do owada */}
      <path d="M60,186 C84,178 104,190 108,214 C110,236 102,262 86,276 L60,262 Z" fill={kryjK(0.25)} stroke={LINIA} strokeWidth={1.3} strokeOpacity={0.7} strokeLinejoin="round" />
      <Czlony
        pts={[
          [84, 262],
          [108, 284],
          [116, 314],
          [108, 336],
          [96, 342],
        ]}
        w={[9, 7.5, 5.4, 4.4, 3.6]}
        styl={cialo(kryjK(0.12), 1.2)}
      />
      {/* głaszczek szczękowy – krótki, zwisa obok żuwaczki */}
      <Czlony
        pts={[
          [44, 250],
          [56, 272],
          [58, 294],
          [52, 312],
        ]}
        w={[5.6, 5, 4.6, 4.4]}
        styl={cialo(K.konikJasny, 1.1)}
      />
      {/* czułek nitkowaty: wyrasta między okiem a środkiem czoła, z wielu drobnych członów */}
      <path d="M22,98 C24,74 30,56 44,42 C58,28 80,22 106,22" fill="none" stroke={K.konikJasny} strokeWidth={3.6} strokeLinecap="round" />
      <path d="M24,86 l5,1 M26,74 l5,2 M30,62 l5,2 M37,51 l4,3 M46,41 l4,3 M56,33 l3,4 M68,27 l2,4 M81,23 l2,4 M94,22 l1,4" stroke={ciemna} strokeWidth={1.1} fill="none" />
      <circle cx={22} cy={100} r={4.6} fill={K.konikJasny} stroke={LINIA} strokeWidth={1.1} />
    </g>
  );
  return (
    <g transform="translate(300 34)">
      {/* liść z wygryzionym brzegiem */}
      <path
        d={`M-254,346 C-190,318 -110,312 ${-r},312 ${r > 0 ? `A${r},${r * 0.8} 0 0 0 ${r},312` : ""} C110,312 190,318 240,340 L272,336 L272,344 L242,350 C190,368 100,378 0,378 C-100,378 -190,368 -254,346 Z`}
        fill={K.lisc}
        fillOpacity={0.9}
        stroke={LINIA}
        strokeWidth={1.3}
        strokeOpacity={0.6}
        strokeLinejoin="round"
      />
      <path d="M-240,346 H240 M-156,344 l-26,-15 M-96,344 l-22,-21 M-156,346 l-24,13 M-90,346 l-20,19 M156,344 l26,-15 M96,344 l22,-21 M156,346 l24,13 M90,346 l20,19" stroke="rgba(20,40,20,0.5)" strokeWidth={1.4} fill="none" />
      {strona(1)}
      {strona(-1)}
      {aparat(
        <g>
          {([1, -1] as const).map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              {/* żuwaczka: twarda, z ząbkami na wewnętrznym brzegu; obie zamykają się ku środkowi jak szczęki obcęgów */}
              <path d="M44,226 C58,252 50,286 6,308 L10,297 L18,294 L17,285 L26,281 L25,271 L33,266 L28,240 Z" transform={`rotate(${-rozwarcie} 40 236)`} fill={HL} fillOpacity={0.92} stroke={TLO} strokeWidth={1.2} strokeLinejoin="round" />
            </g>
          ))}
        </g>,
      )}
      {/* głowa: oczy złożone wysoko po bokach, dwa przyoczka przy czułkach, listewki na czole, nadustek i warga górna */}
      <path d={gladka(lustroX(KONIK_GLOWA), true)} {...cialo(K.konik)} />
      <path d="M-8,112 Q-11,160 -7,206 M8,112 Q11,160 7,206 M-30,150 Q-28,190 -22,214 M30,150 Q28,190 22,214" fill="none" stroke={ciemna} strokeWidth={1.2} />
      <Oko cx={-56} cy={110} rx={16} ry={33} kat={9} kolor="#3a3128" />
      <Oko cx={56} cy={110} rx={16} ry={33} kat={-9} kolor="#3a3128" />
      {([-1, 1] as const).map((s) => (
        <ellipse key={s} cx={s * 33} cy={94} rx={2.4} ry={3} fill={K.konikJasny} stroke={ciemna} strokeWidth={0.9} />
      ))}
      <path d="M-38,206 L38,206 L33,228 L-33,228 Z" fill={K.konik} stroke={ciemna} strokeWidth={1.2} strokeLinejoin="round" />
      {/* warga górna zakrywa nasadę żuwaczek */}
      <path d="M-33,228 L33,228 C35,248 24,262 6,264 L0,259 L-6,264 C-24,262 -35,248 -33,228 Z" fill={K.konik} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.8} strokeLinejoin="round" />
      <Podpis x={150} y={226} anchor="start" tekst="żuwaczki" cel={[46, 262]} />
    </g>
  );
}

/* ───────────── ssący: motyl (bielinek kapustnik) ───────────── */

const TR_L = 192;
const TR_N = 56;
const TR_START: Pt = [240, 204];
/** Trąbka: zwinięta w spiralę (a = 0) rozwija się w prawie prostą rurkę (a = 1). */
function trabka(a: number): { pts: Pt[]; kat: number } {
  const ds = TR_L / TR_N;
  const k0 = 1 / 32;
  const k1 = 1 / 9.5;
  let th = lerp(140, 116, a) * rad;
  const pts: Pt[] = [TR_START];
  let [x, y] = TR_START;
  for (let i = 0; i < TR_N; i++) {
    const s = ((i + 0.5) * ds) / TR_L;
    th -= (1 - a) * (k0 + (k1 - k0) * s) * ds;
    th += a * 0.0012 * ds;
    x += Math.cos(th) * ds;
    y += Math.sin(th) * ds;
    pts.push([x, y]);
  }
  return { pts, kat: th / rad };
}
const TR_KONIEC = trabka(1);
// prettier-ignore
const MOTYL_TULOW: Pt[] = [[298, 166], [318, 146], [356, 138], [394, 146], [414, 168], [410, 196], [386, 212], [346, 216], [314, 206], [300, 188]];
/** smukły odwłok motyla – wystaje spod złożonych skrzydeł */
// prettier-ignore
const MOTYL_ODWLOK: Pt[] = [[396, 176], [430, 182], [476, 198], [520, 220], [538, 234], [528, 240], [500, 234], [454, 222], [414, 208], [398, 196]];

function Ssacy({ a, aparat }: RysProps) {
  const rozw = smooth(clamp(a / 0.55, 0, 1));
  const ssie = clamp((a - 0.55) / 0.45, 0, 1);
  const { pts } = trabka(rozw);
  const cel = TR_KONIEC.pts[TR_N]!;
  const noga = cialo("#5f5952", 1.1);
  return (
    <g>
      <g transform={`translate(${cel[0].toFixed(1)} ${cel[1].toFixed(1)}) rotate(${(TR_KONIEC.kat - 90).toFixed(1)}) translate(0 -8)`}>
        <Kwiat ubytek={ssie} />
      </g>
      {/* liść, na którym motyl stoi */}
      <path d="M262,334 C320,318 420,318 486,336 L520,334 L520,342 L486,344 C420,356 320,354 262,334 Z" fill={K.lisc} fillOpacity={0.9} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.55} strokeLinejoin="round" />
      {/* złożone skrzydła: tylne i przednie z ciemnym wierzchołkiem */}
      <path d="M396,158 C450,170 520,166 566,142 C584,182 552,234 486,246 C440,248 408,208 396,158 Z" fill={K.skrzydlo} fillOpacity={0.5} stroke={LINIA} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M338,136 C326,86 352,46 408,40 C470,36 540,58 578,102 C566,140 510,162 440,162 C398,160 360,152 338,136 Z" fill={K.skrzydlo} fillOpacity={0.72} stroke={LINIA} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M520,58 C548,68 570,86 578,102 C571,117 558,126 545,127 C549,102 540,78 520,58 Z" fill="#3a3640" />
      <circle cx={468} cy={104} r={9} fill="#3a3640" />
      <path d="M344,134 C400,120 470,96 540,70 M346,138 C410,134 480,128 566,112 M400,160 C450,180 500,200 548,206" fill="none" stroke="rgba(40,36,48,0.3)" strokeWidth={1.1} />
      {/* odnóża jednej strony */}
      <path d={gladka(MOTYL_ODWLOK, true)} {...cialo(K.motyl, 1.3)} />
      <path d="M440,186 Q436,200 440,214 M470,196 Q466,210 470,224 M498,208 Q494,220 498,232" stroke="rgba(30,26,22,0.45)" strokeWidth={1.1} fill="none" />
      <Czlony pts={[[322, 206], [298, 240], [280, 278], [268, 304]]} w={[4.6, 4, 3.2, 2.2]} styl={noga} />
      <Czlony pts={[[352, 214], [346, 256], [354, 298], [346, 328]]} w={[4.6, 4, 3.2, 2.2]} styl={noga} />
      <Czlony pts={[[384, 210], [414, 250], [426, 294], [444, 328]]} w={[4.6, 4, 3.2, 2.2]} styl={noga} />
      <path d={gladka(MOTYL_TULOW, true)} {...cialo(K.motyl)} />
      <path d="M314,156 l-5,-8 M332,146 l-3,-9 M354,141 l-1,-9 M376,142 l2,-9 M396,150 l5,-8 M318,200 l-6,6 M340,210 l-4,8 M364,212 l-1,9 M388,206 l3,8" stroke={LINIA} strokeWidth={1.1} strokeOpacity={0.5} fill="none" />
      {/* czułek zakończony buławką */}
      <path d="M262,136 C246,106 220,92 190,92" fill="none" stroke={LINIA} strokeWidth={2.6} strokeLinecap="round" />
      <ellipse cx={184} cy={92.5} rx={11} ry={4.6} transform="rotate(-4 184 92.5)" {...cialo(K.motyl, 1.3)} />
      {aparat(
        <g>
          <Rurka d={lamana(pts)} w={6.4} />
          {ssie > 0 && <Krople pts={TR_KONIEC.pts} faza={ssie * 2.5} kolor={K.nektar} r={1.9} />}
        </g>,
      )}
      {/* głowa, głaszczek, oko */}
      <path d="M252,198 C236,200 222,188 220,170 C230,182 242,186 254,186 Z" {...cialo(K.motyl, 1.3)} />
      <ellipse cx={268} cy={168} rx={35} ry={37} {...cialo(K.motyl)} />
      <Oko cx={258} cy={164} rx={21} ry={23} />
      <Podpis x={150} y={246} tekst="trąbka" cel={[pts[16]![0] - 6, pts[16]![1]]} />
    </g>
  );
}

/* ───────────── kłująco-ssący: komar (samica) ───────────── */

// prettier-ignore
const KOMAR_TULOW: Pt[] = [[356, 174], [374, 140], [414, 120], [458, 126], [492, 154], [496, 196], [470, 226], [420, 236], [380, 226], [358, 200]];

function KlujacoSsacy({ a, aparat }: RysProps) {
  const P0: Pt = [318, 198];
  const P1: Pt = [246, 338];
  const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  const u: Pt = [(P1[0] - P0[0]) / L, (P1[1] - P0[1]) / L];
  const wklucie = smooth(clamp(a / 0.35, 0, 1));
  const ssie = clamp((a - 0.35) / 0.65, 0, 1);
  const gleb = 42 * wklucie;
  const koniec: Pt = [P1[0] + u[0] * gleb, P1[1] + u[1] * gleb];
  // krew podnosi się od końca kłujki do głowy
  const dokad = naLamanej([koniec, P0], smooth(ssie));
  const noga = cialo("#6b6259", 1);
  return (
    <g>
      {/* skóra w przekroju: naskórek, niżej naczynie krwionośne */}
      <rect x={36} y={354} width={528} height={54} rx={10} fill={K.skora} fillOpacity={0.3} />
      <rect x={36} y={338} width={528} height={17} rx={8} fill={K.skora} fillOpacity={0.85} />
      <path d="M40,384 C150,366 300,386 560,374" fill="none" stroke={K.krew} strokeWidth={10} strokeOpacity={0.85} strokeLinecap="round" />
      <Tekst x={552} y={328} size={24} color={B.muted} anchor="end">
        skóra
      </Tekst>
      <Tekst x={552} y={403} size={24} color={B.muted} anchor="end">
        naczynie z krwią
      </Tekst>
      <Zanik />
      <g mask="url(#b6b-ap-zanik)">
        {/* wąskie skrzydło i smukły odwłok */}
        <path d="M486,162 C530,170 600,188 664,208 L664,244 C600,238 530,228 480,218 Z" {...cialo(K.komar, 1.4)} />
        <path d="M520,172 L514,226 M556,182 L551,232 M592,192 L588,238" stroke="rgba(30,24,20,0.5)" strokeWidth={1.2} fill="none" />
        <path d="M450,128 C500,132 590,160 668,198 C600,200 520,182 446,150 Z" {...blona} />
        <Czlony pts={[[452, 230], [506, 268], [556, 244], [612, 212]]} w={[4.6, 3.8, 3, 2.2]} styl={noga} />
      </g>
      {/* długie, cienkie odnóża */}
      <Czlony pts={[[384, 224], [350, 260], [322, 308], [304, 337]]} w={[4.6, 3.8, 3, 2.2]} styl={noga} />
      <Czlony pts={[[418, 234], [436, 282], [450, 316], [468, 337]]} w={[4.6, 3.8, 3, 2.2]} styl={noga} />
      <path d={gladka(KOMAR_TULOW, true)} {...cialo(K.komar)} />
      {/* czułek z rzadkimi włoskami, krótki głaszczek */}
      <path d="M322,160 C300,134 270,118 238,110" fill="none" stroke={LINIA} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M302,139 l-1,-11 M302,139 l-10,5 M280,125 l0,-11 M280,125 l-9,6 M259,116 l1,-10 M259,116 l-8,6" stroke={LINIA} strokeWidth={1.1} strokeOpacity={0.7} fill="none" />
      <path d="M314,196 L294,208" stroke="#6b6259" strokeWidth={5} strokeLinecap="round" />
      {aparat(
        <g>
          <Rurka d={lamana([P0, koniec])} w={5.6} kanal={0.46} />
          {ssie > 0 && <path d={lamana([koniec, dokad])} stroke={K.krew} strokeWidth={2.6} strokeLinecap="round" fill="none" />}
        </g>,
      )}
      <ellipse cx={334} cy={180} rx={25} ry={26} {...cialo(K.komar)} />
      <Oko cx={328} cy={178} rx={16} ry={18} />
      <Podpis x={200} y={262} tekst="kłujka" cel={[lerp(P0[0], P1[0], 0.5) - 6, lerp(P0[1], P1[1], 0.5)]} />
    </g>
  );
}

/* ───────────── liżący: mucha domowa ───────────── */

// prettier-ignore
const MUCHA_GLOWA: Pt[] = [[300, 124], [328, 134], [340, 164], [334, 196], [312, 212], [288, 208], [270, 188], [266, 158], [278, 134]];
// prettier-ignore
const MUCHA_TULOW: Pt[] = [[336, 152], [358, 122], [406, 106], [458, 110], [498, 136], [510, 184], [490, 230], [436, 248], [380, 242], [346, 214]];

function Lizacy({ a, aparat }: RysProps) {
  const wysuw = smooth(clamp(a / 0.25, 0, 1));
  const slina = clamp((a - 0.25) / 0.3, 0, 1);
  const ssie = clamp((a - 0.55) / 0.45, 0, 1);
  const nasada: Pt = [296, 206];
  const kolano: Pt = [lerp(290, 288, wysuw), lerp(228, 246, wysuw)];
  const pod: Pt = [lerp(292, 290, wysuw), lerp(252, 293, wysuw)];
  const tor: Pt[] = [nasada, kolano, pod];
  const noga = cialo("#4f4e5a", 1.1);
  return (
    <g>
      {/* blat i grudka cukru */}
      <path d="M70,340 H560" stroke={LINIA} strokeWidth={1.6} strokeOpacity={0.5} strokeLinecap="round" />
      {(
        [
          [262, 318, 24, 0.9],
          [290, 320, 22, 0.9],
          [316, 319, 22, 0.85],
          [276, 300, 22, 0.9],
          [302, 301, 20, 1 - 0.75 * ssie],
        ] as [number, number, number, number][]
      ).map(([x, y, w, op], i) => (
        <rect key={i} x={x - w / 2} y={y} width={w} height={w * 0.9} rx={4} transform={`rotate(${(i % 2 ? -1 : 1) * 7} ${x} ${y + 10})`} fill={K.cukier} fillOpacity={op} stroke={TLO} strokeWidth={1} />
      ))}
      {/* ślina rozpuszcza cukier, potem płyn wędruje w górę */}
      {slina > 0 && <ellipse cx={290} cy={303} rx={10 + 22 * slina} ry={3 + 4 * slina} fill={ssie > 0 ? K.nektar : K.slina} fillOpacity={0.6 * (1 - 0.6 * ssie)} />}
      <Zanik />
      <g mask="url(#b6b-ap-zanik)">
        <path d="M500,150 C560,146 640,170 680,214 C640,250 560,252 494,232 Z" {...cialo(K.mucha, 1.4)} />
        <path d="M546,156 C552,190 548,220 540,244 M596,168 C602,196 598,224 590,246" stroke="rgba(20,20,30,0.5)" strokeWidth={1.2} fill="none" />
        <path d="M446,116 C510,110 600,126 684,160 C692,178 640,198 560,192 C510,186 470,160 446,116 Z" {...blona} />
        <path d="M450,120 C520,130 600,148 676,166 M470,140 C530,156 590,172 640,186 M540,136 L560,190" {...zylki} />
        <Czlony pts={[[464, 240], [500, 274], [528, 308], [552, 338]]} w={[7, 6, 4.6, 3]} styl={noga} />
      </g>
      <Czlony pts={[[374, 238], [350, 274], [338, 308], [326, 338]]} w={[7, 6, 4.6, 3]} styl={noga} />
      <Czlony pts={[[420, 246], [426, 288], [440, 316], [454, 338]]} w={[7, 6, 4.6, 3]} styl={noga} />
      <path d={gladka(MUCHA_TULOW, true)} {...cialo(K.mucha)} />
      <path d="M372,116 l-6,-15 M398,108 l-3,-16 M426,105 l1,-16 M454,108 l5,-15 M480,120 l8,-13 M396,150 C420,140 456,140 480,152 M392,176 C420,168 458,168 486,180" stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} fill="none" />
      {aparat(
        <g>
          <Rurka d={lamana(tor)} w={13} kanal={0.36} />
          {/* poduszeczka z rowkami – działa jak gąbka */}
          <g transform={`translate(${pod[0].toFixed(1)} ${pod[1].toFixed(1)})`}>
            <path d="M-25,0 C-25,-11 25,-11 25,0 C25,10 9,13 0,6 C-9,13 -25,10 -25,0 Z" fill={HL} fillOpacity={0.94} stroke={TLO} strokeWidth={1.2} />
            <path d="M-16,-3 V7 M-9,-5 V8 M9,-5 V8 M16,-3 V7" stroke={TLO} strokeWidth={1.1} strokeOpacity={0.6} fill="none" />
          </g>
          {slina > 0 && slina < 1 && <Krople pts={tor} faza={slina * 2} kolor={K.slina} kier={-1} r={2.3} />}
          {ssie > 0 && <Krople pts={tor} faza={ssie * 2.5} kolor={K.nektar} r={2.3} />}
        </g>,
      )}
      {/* głowa z wielkim okiem i krótkim czułkiem z wicią */}
      <path d={gladka(MUCHA_GLOWA, true)} {...cialo(K.mucha)} />
      <Oko cx={309} cy={164} rx={24} ry={35} kat={6} kolor={K.muchaOko} />
      <path d="M270,148 C262,152 260,168 266,176 C272,172 274,156 270,148 Z" {...cialo(K.mucha, 1.3)} />
      <path d="M265,162 L240,148" stroke={LINIA} strokeWidth={1.3} strokeLinecap="round" />
      <Podpis x={206} y={290} tekst="poduszeczka" cel={[pod[0] - 30, pod[1]]} />
    </g>
  );
}

/* ───────────── gryząco-liżący: pszczoła miodna ───────────── */

// prettier-ignore
const PSZCZOLA_GLOWA: Pt[] = [[302, 116], [326, 124], [338, 150], [334, 184], [318, 206], [296, 208], [280, 194], [274, 162], [282, 130]];
// prettier-ignore
const PSZCZOLA_TULOW: Pt[] = [[336, 152], [358, 120], [404, 104], [456, 108], [494, 136], [504, 186], [484, 230], [430, 246], [378, 240], [346, 212]];

function GryzacoLizacy({ a, aparat }: RysProps) {
  const wysuw = a < 0.3 ? smooth(a / 0.3) : 1 - 0.28 * (0.5 - 0.5 * Math.cos((2 * Math.PI * 3 * (a - 0.3)) / 0.7));
  const ssie = clamp((a - 0.3) / 0.7, 0, 1);
  const pocz: Pt = [292, 250];
  const dl = lerp(24, 108, wysuw);
  const konc: Pt = [pocz[0] - dl * 0.04, pocz[1] + dl];
  const srodek: Pt = [pocz[0] - 4, pocz[1] + dl * 0.5];
  const noga = cialo(K.pszczolaCiemny, 1.1);
  return (
    <g>
      {/* otwarty kwiat z boku: płatki rozchodzą się od dna, na dnie nektar */}
      <path d="M290,384 C292,396 288,404 290,414" fill="none" stroke={K.lisc} strokeWidth={5} strokeLinecap="round" />
      {[-72, 72, -38, 38, 0].map((kat, i) => (
        <ellipse key={kat} cx={290} cy={322} rx={18} ry={50} transform={`rotate(${kat} 290 372)`} fill={K.platek} fillOpacity={i < 2 ? 0.8 : i < 4 ? 0.62 : 0.4} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} />
      ))}
      <path d="M268,366 C272,384 284,390 290,390 C296,390 308,384 312,366 C304,372 276,372 268,366 Z" fill={K.lisc} fillOpacity={0.95} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} />
      <ellipse cx={290} cy={362 + ssie * 2} rx={17 - ssie * 5} ry={5.5 - ssie * 1.5} fill={K.nektar} fillOpacity={0.95} />
      <Zanik />
      <g mask="url(#b6b-ap-zanik)">
        {/* odwłok w pasy, dwie pary błoniastych skrzydeł */}
        <path d="M500,150 C560,140 650,160 690,206 C660,250 570,256 494,232 Z" {...cialo(K.pszczola, 1.4)} />
        <path d="M528,146 C540,178 538,214 526,242 L548,246 C560,214 562,176 550,146 Z M584,152 C598,180 596,216 584,248 L606,246 C618,216 620,182 606,158 Z" fill={K.pszczolaCiemny} fillOpacity={0.85} />
        <path d="M460,128 C520,120 600,126 664,146 C644,172 560,176 480,158 Z" {...blona} />
        <path d="M430,112 C480,72 580,52 684,62 C694,92 620,132 500,142 C470,142 446,132 430,112 Z" {...blona} />
        <path d="M436,114 C500,96 590,76 676,70 M470,134 C540,122 610,104 664,88 M560,84 L572,130" {...zylki} />
        <Czlony pts={[[462, 240], [492, 274], [486, 312], [500, 344]]} w={[7, 8.5, 5.4, 3]} styl={noga} />
      </g>
      <Czlony pts={[[372, 236], [352, 262], [350, 288], [338, 304]]} w={[6, 5.4, 4.4, 2.8]} styl={noga} />
      <Czlony pts={[[420, 246], [410, 280], [388, 304], [368, 322]]} w={[6, 5.4, 4.4, 2.8]} styl={noga} />
      <path d={gladka(PSZCZOLA_TULOW, true)} {...cialo(K.pszczola)} />
      <path d="M366,116 l-6,-12 M390,106 l-3,-13 M416,102 l0,-13 M442,104 l4,-13 M468,112 l7,-11 M364,150 l-7,-6 M380,170 l-8,-4 M400,150 l-6,-8 M420,172 l-7,-7 M444,150 l-5,-8 M462,174 l-6,-7 M384,228 l-4,9 M410,236 l-2,10 M440,236 l2,10" stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} fill="none" />
      {/* czułek kolankowaty: trzonek i biczyk */}
      <path d="M282,158 L258,138" stroke={K.pszczolaCiemny} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M258,138 C244,144 236,160 234,180" fill="none" stroke={K.pszczolaCiemny} strokeWidth={5.6} strokeLinecap="round" />
      {aparat(
        <g>
          {/* języczek: wysuwa się z pochewki i zlizuje nektar */}
          <path d={`M${pocz[0]},${pocz[1]} Q${srodek[0]},${srodek[1].toFixed(1)} ${konc[0].toFixed(1)},${konc[1].toFixed(1)}`} fill="none" stroke={HL} strokeWidth={4.6} strokeLinecap="round" />
          <ellipse cx={konc[0]} cy={konc[1]} rx={4.4} ry={3.2} fill={HL} />
          {/* żuwaczka */}
          <path d="M296,194 C282,192 266,201 262,214 C272,219 288,212 298,203 Z" fill={HL} fillOpacity={0.94} stroke={TLO} strokeWidth={1.2} strokeLinejoin="round" />
        </g>,
      )}
      {/* pochewka języczka */}
      <path d="M292,202 L306,206 L298,254 L288,254 Z" {...cialo(K.pszczolaCiemny, 1.3)} />
      {/* głowa i oko */}
      <path d={gladka(PSZCZOLA_GLOWA, true)} {...cialo(K.pszczola)} />
      <Oko cx={317} cy={160} rx={14} ry={33} kat={10} kolor="#33261f" />
      <Podpis x={206} y={222} tekst="żuwaczki" cel={[262, 212]} />
      <Podpis x={206} y={278} tekst="języczek" cel={[srodek[0] - 5, Math.min(srodek[1] + 4, 290)]} />
    </g>
  );
}

const RYS: Record<Typ, (p: RysProps) => ReactElement> = {
  gryzacy: Gryzacy,
  ssacy: Ssacy,
  "klujaco-ssacy": KlujacoSsacy,
  lizacy: Lizacy,
  "gryzaco-lizacy": GryzacoLizacy,
};

export default function OwadPrzystosowania() {
  const scene = useScene();
  const raw = String(useSceneValue<string>("aparat", "gryzacy"));
  const koniec = !!useSceneValue("koniec", false);
  const postep = clamp(Number(useSceneValue<number>("postep", 0)) || 0, 0, 1);

  const wybrany = scene.active ?? scene.focus;
  let typ: Typ = TYPY.includes(raw as Typ) ? (raw as Typ) : "gryzacy";
  if (wybrany && TYPY.includes(wybrany as Typ)) typ = wybrany as Typ;

  const play = usePlay(`${typ}|${scene.step}|${koniec}|${postep}`, T, scene.motion > 0);
  const a = play.faza === "idle" ? (koniec ? 1 : postep) : play.t / T;

  const O = OPIS[typ];
  const Rys = RYS[typ];

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`${O.nazwa}: ${O.owad}. ${O.linie.join(" ")} Przykłady: ${O.przyklady}.`}>
      <Tekst x={16} y={32} size={26} weight={700}>
        {O.nazwa}
        <tspan fill={B.muted} fontWeight={400}>{` · ${O.owad}`}</tspan>
      </Tekst>

      <Rys a={a} aparat={(dzieci) => <SvgPart id={typ}>{dzieci}</SvgPart>} />

      <rect x={8} y={418} width={584} height={174} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Tekst x={300} y={454} size={26} anchor="middle">
        {O.linie[0]}
      </Tekst>
      <Tekst x={300} y={487} size={26} anchor="middle">
        {O.linie[1]}
      </Tekst>
      <Guzik x={100} y={506} w={400} h={70} label={napisGuzika(play.faza, "Pokaż pobieranie pokarmu", "Jeszcze raz")} onClick={play.toggle} fs={26} />
    </SvgStage>
  );
}
