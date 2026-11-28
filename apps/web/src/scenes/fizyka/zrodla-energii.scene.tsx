/**
 * Źródła energii elektrycznej na wspólnych osiach (SVG) – scena do lekcji „Ochrona klimatu oraz odnawialne
 * i nieodnawialne źródła energii” (LO 1, dział VI).
 *
 * Trzy widoki (`widok`):
 *   emisje – emisja CO₂ w całym cyklu życia, g CO₂ na 1 kWh – liczby z tabeli lekcji (węgiel 820, gaz 490,
 *            biomasa 230, fotowoltaika 40–48, geotermia 38, woda 24, atom 12, wiatr 11–12). Kolor = typ źródła
 *            (odnawialne / nieodnawialne). Kliknięcie wiersza porównuje źródło z węglem („ile razy mniej CO₂”).
 *   miks   – miks energetyczny z suwaków: udział źródeł w produkcji energii, ich udział w emisji CO₂,
 *            średnia emisja miksu (średnia ważona udziałami) i licznik dla mieszkania zużywającego 1000 kWh
 *            (zadanie 1 z lekcji). Suwaki ustawiają proporcje – scena przelicza je na procenty (suma 100 %).
 *            Fotowoltaika liczona środkiem przedziału z lekcji (44 g/kWh), wiatr – 12 g/kWh (jak w zadaniu).
 *   doba   – produkcja i zapotrzebowanie w ciągu doby (lato / zima, wieje / cisza, magazyn energii).
 *            Lekcja nie podaje tu liczb, więc widok jest JAKOŚCIOWY: kształty krzywych są umowne, oś mocy bez
 *            wartości. Prawdziwe są zależności: słońce świeci tylko w dzień i zimą słabo (o 19:00 zimą – zero),
 *            wiatr bywa i znika, elektrownia sterowalna (tu: jądrowa) daje stałą moc niezależnie od pogody.
 *            Luka (produkcja < zapotrzebowanie) musi pokryć źródło sterowalne albo magazyn; nadwyżka może
 *            trafić do magazynu, który oddaje wieczorem ok. 78 % przyjętej energii (lekcja: 75–80 %).
 *
 * Elementy (id → YAML `parts`):
 *   emisje: "os", "slupki", "typy", "pogoda", "porownanie"
 *   miks:   "udzialy", "udzialy-emisji", "emisja-miksu", "licznik", "zalezne"
 *   doba:   "zapotrzebowanie", "slonce", "wiatr", "baza", "luka", "nadwyzka", "magazyn", "godzina"
 * Stan (`params` / `controls` / `state`):
 *   widok   – "emisje" | "miks" | "doba" (domyślnie "emisje")
 *   wybor   – id źródła wybranego w widoku emisji: wegiel | gaz | biomasa | pv | geotermia | woda | atom | wiatr
 *   pogoda  – true: zaznacz źródła zależne od pogody (widok emisji), domyślnie false
 *   wegiel, gaz, atom, wiatr, slonce – proporcje miksu (liczby ≥ 0, domyślnie 70, 10, 0, 15, 5)
 *   pora    – "lato" | "zima" (widok doby, domyślnie "zima")
 *   wieje   – true: wieje wiatr, false: bezwietrzna cisza (domyślnie true)
 *   magazyn – true: nadwyżka ładuje magazyn, który oddaje energię w luce po nadwyżce (domyślnie false)
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;

/* ───────────────────────── dane z lekcji ───────────────────────── */

type Id = "wegiel" | "gaz" | "biomasa" | "pv" | "geotermia" | "woda" | "atom" | "wiatr";

interface Zrodlo {
  id: Id;
  nazwa: string;
  krotko: string;
  odn: boolean;
  /** emisja w cyklu życia [g CO₂/kWh]; przy przedziale – środek */
  e: number;
  lo?: number;
  hi?: number;
  /** zależne od pogody (niska sterowalność) */
  pogoda?: boolean;
}

const ZRODLA: Zrodlo[] = [
  { id: "wegiel", nazwa: "węgiel", krotko: "węgiel", odn: false, e: 820 },
  { id: "gaz", nazwa: "gaz ziemny", krotko: "gaz", odn: false, e: 490 },
  { id: "biomasa", nazwa: "biomasa", krotko: "biomasa", odn: true, e: 230 },
  { id: "pv", nazwa: "fotowoltaika", krotko: "słońce (PV)", odn: true, e: 44, lo: 40, hi: 48, pogoda: true },
  { id: "geotermia", nazwa: "geotermia", krotko: "geotermia", odn: true, e: 38 },
  { id: "woda", nazwa: "hydroenergia", krotko: "woda", odn: true, e: 24 },
  { id: "atom", nazwa: "energetyka jądrowa", krotko: "atom", odn: false, e: 12 },
  { id: "wiatr", nazwa: "energetyka wiatrowa", krotko: "wiatr", odn: true, e: 12, lo: 11, hi: 12, pogoda: true },
];
const BY_ID = Object.fromEntries(ZRODLA.map((z) => [z.id, z])) as Record<Id, Zrodlo>;

/** Źródła w miksie (klucz suwaka → źródło). */
const MIKS: { key: string; id: Id; def: number; nazwa: string }[] = [
  { key: "wegiel", id: "wegiel", def: 70, nazwa: "węgiel" },
  { key: "gaz", id: "gaz", def: 10, nazwa: "gaz" },
  { key: "atom", id: "atom", def: 0, nazwa: "atom" },
  { key: "wiatr", id: "wiatr", def: 15, nazwa: "wiatr" },
  { key: "slonce", id: "pv", def: 5, nazwa: "słońce" },
];
/** Wiatr w miksie: 12 g/kWh (jak w zadaniu z lekcji), słońce: środek przedziału 40–48. */
const E_MIKS: Record<Id, number> = { ...Object.fromEntries(ZRODLA.map((z) => [z.id, z.e])), wiatr: 12 } as Record<Id, number>;

const ZUZYCIE_KWH = 1000; // mieszkanie przez pół roku (zadanie 1 z lekcji)
const SPRAWNOSC_MAGAZYNU = 0.78; // elektrownia szczytowo-pompowa: ok. 75–80 %

/* ───────────────────────── kolory ───────────────────────── */

const ODN = F.mint; // odnawialne
const NIEODN = F.violet; // nieodnawialne
const kolorTypu = (z: Zrodlo) => (z.odn ? ODN : NIEODN);

/* ───────────────────────── liczby po polsku ───────────────────────── */

const liczbaPL = (v: number, d = 0) =>
  v.toLocaleString("pl-PL", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true }).replace(/ /g, " ");

function wartoscZ(z: Zrodlo) {
  return z.lo !== undefined && z.hi !== undefined ? `${z.lo}–${z.hi}` : `${z.e}`;
}

/** „68–75 razy” albo „18 razy” – ile razy mniej CO₂ niż węgiel. */
function ileRazy(z: Zrodlo): string {
  const w = BY_ID.wegiel.e;
  const a = Math.round(w / (z.hi ?? z.e));
  const b = Math.round(w / (z.lo ?? z.e));
  if (a === b) return `${a} ${a === 1 ? "raz" : "razy"}`;
  return `${a}–${b} razy`;
}

/* ───────────────────────── stan lokalny kroku ───────────────────────── */

/** Wartość, którą uczeń zmienia kliknięciem; wraca do wartości z kroku przy zmianie kroku albo stanu. */
function useStepLocal<T>(initial: T, key: string): [T, (v: T) => void] {
  const scene = useScene();
  const [v, setV] = useState(initial);
  const sig = `${scene.step}|${key}`;
  const last = useRef(sig);
  useEffect(() => {
    if (last.current !== sig) {
      last.current = sig;
      setV(initial);
    }
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return [v, setV];
}

/* ───────────────────────── doba: krzywe (umowne) ───────────────────────── */

const N = 97; // próbki co 15 minut, 0:00–24:00
const HOURS = Array.from({ length: N }, (_, i) => i / 4);

/** Zapotrzebowanie: punkty (godzina, moc umowna). Zimą wyższe, ze szczytem wieczornym. */
const POPYT: Record<string, [number, number][]> = {
  zima: [[0, 62], [4, 58], [6, 66], [8, 84], [12, 82], [16, 86], [18, 100], [20, 94], [22, 78], [24, 62]],
  lato: [[0, 50], [4, 46], [6, 54], [8, 68], [12, 76], [16, 74], [19, 80], [21, 76], [23, 60], [24, 50]],
};

function piecewise(pts: [number, number][], h: number) {
  for (let i = 1; i < pts.length; i++) {
    const [h1, v1] = pts[i]!;
    const [h0, v0] = pts[i - 1]!;
    if (h <= h1) return v0 + ((v1 - v0) * (h - h0)) / (h1 - h0);
  }
  return pts[pts.length - 1]![1];
}

/** Słońce: tylko między wschodem a zachodem; zimą krócej i dużo słabiej. */
function slonceAt(h: number, pora: string) {
  const [a, b, peak] = pora === "lato" ? [5, 21, 78] : [7.5, 16, 22];
  if (h <= a || h >= b) return 0;
  return peak * Math.sin((Math.PI * (h - a)) / (b - a)) ** 2;
}

const wiatrAt = (h: number, wieje: boolean) => (wieje ? 30 + 6 * Math.sin((2 * Math.PI * h) / 24 + 1) : 2);
const BAZA = 34; // elektrownia sterowalna (jądrowa): stała moc
const YMAX = 155;

interface Doba {
  popyt: number[];
  baza: number[];
  wiatr: number[];
  slonce: number[];
  /** energia oddana przez magazyn w każdej próbce (moc umowna) */
  zMagazynu: number[];
  /** czy w próbce magazyn się ładuje */
  laduje: boolean[];
  stored: number;
}

function liczDobe(pora: string, wieje: boolean, magazyn: boolean): Doba {
  const popyt = HOURS.map((h) => piecewise(POPYT[pora] ?? POPYT.zima!, h));
  const baza = HOURS.map(() => BAZA);
  const wiatr = HOURS.map((h) => wiatrAt(h, wieje));
  const slonce = HOURS.map((h) => slonceAt(h, pora));
  const supply = HOURS.map((_, i) => baza[i]! + wiatr[i]! + slonce[i]!);
  const surplus = supply.map((s, i) => Math.max(0, s - popyt[i]!));
  const zMagazynu = HOURS.map(() => 0);
  const laduje = surplus.map((s) => magazyn && s > 1e-6);
  let stored = 0;
  if (magazyn) {
    // energia = moc × czas (krok 0,25 h); magazyn oddaje SPRAWNOSC × przyjętej energii
    stored = surplus.reduce((a, s) => a + s * 0.25, 0);
    let left = stored * SPRAWNOSC_MAGAZYNU;
    const lastSurplus = surplus.reduce((acc, s, i) => (s > 1e-6 ? i : acc), -1);
    if (lastSurplus >= 0) {
      // rozładowanie: od końca nadwyżki (popołudnie, wieczór), potem noc i ranek – aż do wyczerpania
      for (let k = 1; k < N && left > 1e-6; k++) {
        const i = (lastSurplus + k) % N;
        const need = Math.max(0, popyt[i]! - supply[i]!);
        const give = Math.min(need, left / 0.25);
        zMagazynu[i] = give;
        left -= give * 0.25;
      }
    }
  }
  return { popyt, baza, wiatr, slonce, zMagazynu, laduje, stored };
}

/* ───────────────────────── scena ───────────────────────── */

export default function ZrodlaEnergii() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "emisje"));
  const wyborP = String(useSceneValue("wybor", ""));
  const pogoda = Boolean(useSceneValue("pogoda", false));
  const [wybor, setWybor] = useStepLocal(wyborP, wyborP);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;
  // niskie płótno (telefon): większe napisy, żeby po przeskalowaniu viewBox miały ok. 13 px
  const k = size.h > 0 ? clamp(424 / size.h, 1, 1.3) : 1;
  const anim = scene.motion > 0;

  /* miks */
  const parts = MIKS.map((m) => Math.max(0, Number(useSceneValue(m.key, m.def)) || 0)); // eslint-disable-line react-hooks/rules-of-hooks
  const sum = parts.reduce((a, b) => a + b, 0);
  const shares = parts.map((p) => (sum > 0 ? p / sum : 0));
  const emis = shares.map((s, i) => s * E_MIKS[MIKS[i]!.id]);
  const avg = emis.reduce((a, b) => a + b, 0);
  const emisShares = emis.map((e) => (avg > 0 ? e / avg : 0));
  const pogodaShare = shares[3]! + shares[4]!;

  /* doba */
  const pora = String(useSceneValue("pora", "zima")) === "lato" ? "lato" : "zima";
  const wieje = Boolean(useSceneValue("wieje", true));
  const magazyn = Boolean(useSceneValue("magazyn", false));
  const doba = liczDobe(pora, wieje, magazyn);

  // płynne przejścia: udziały miksu i krzywe doby
  const twMix = useTween([...shares, ...emisShares, avg], 7, anim);
  const twDoba = useTween([...doba.popyt, ...doba.wiatr, ...doba.slonce, ...doba.zMagazynu], 6, anim);

  const sel = (ZRODLA.find((z) => z.id === wybor) ?? null) as Zrodlo | null;
  const pick = (id: Id) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setWybor(wybor === id ? "" : id);
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis(widok, sel, avg)}>
      <defs>
        <pattern id="ze-kreski-luka" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={F.plus} fillOpacity={0.14} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={F.plus} strokeWidth={3} strokeOpacity={0.6} />
        </pattern>
        <pattern id="ze-kreski-nadwyzka" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={F.accent} strokeWidth={2} strokeOpacity={0.75} />
        </pattern>
      </defs>
      {widok === "miks" ? (
        <Miks k={k} W={W} narrow={narrow} tw={twMix} shares={shares} sum={sum} pogodaShare={pogodaShare} />
      ) : widok === "doba" ? (
        <DobaView k={k} W={W} narrow={narrow} doba={doba} tw={twDoba} pora={pora} wieje={wieje} magazyn={magazyn} />
      ) : (
        <Emisje k={k} W={W} narrow={narrow} sel={sel} pick={pick} pogoda={pogoda} />
      )}
    </SvgStage>
  );
}

function opis(widok: string, sel: Zrodlo | null, avg: number) {
  if (widok === "miks") return `Miks energetyczny: średnia emisja ${Math.round(avg)} g CO₂ na kilowatogodzinę`;
  if (widok === "doba") return "Produkcja i zapotrzebowanie na energię w ciągu doby";
  return `Emisja CO₂ w cyklu życia różnych źródeł energii${sel ? `; wybrano: ${sel.nazwa}` : ""}`;
}

/* ───────────────────────── widok: emisje ───────────────────────── */

function Legenda({ x, y, fs }: { x: number; y: number; fs: number }) {
  return (
    <SvgPart id="typy" anchor={[x + 6, y - 14]}>
      <g fontFamily={FONT} fontSize={fs} pointerEvents="none">
        <rect x={x} y={y - 9} width={14} height={14} rx={3} fill={ODN} fillOpacity={0.8} />
        <text x={x + 20} y={y} dy="0.3em" fill={F.text}>odnawialne</text>
        <rect x={x + 20 + fs * 6.4} y={y - 9} width={14} height={14} rx={3} fill={NIEODN} fillOpacity={0.8} />
        <text x={x + 40 + fs * 6.4} y={y} dy="0.3em" fill={F.text}>nieodnawialne</text>
      </g>
    </SvgPart>
  );
}

function Emisje({
  k,
  W,
  narrow,
  sel,
  pick,
  pogoda,
}: {
  k: number;
  W: number;
  narrow: boolean;
  sel: Zrodlo | null;
  pick: (id: Id) => (e: { stopPropagation: () => void }) => void;
  pogoda: boolean;
}) {
  const fs = k * (narrow ? 14 : 15);
  const nameW = (narrow ? 96 : 172) * k;
  const x0 = 12 + nameW;
  const x1 = W - (narrow ? 16 : 28);
  const EMAX = 900;
  const X = (e: number) => x0 + (e / EMAX) * (x1 - x0);
  const top = 74 * k;
  const bottom = H - 58 * k;
  const rowH = (bottom - top) / ZRODLA.length;
  const ticks = [0, 200, 400, 600, 800];

  return (
    <g fontFamily={FONT}>
      <Legenda x={12} y={22 * k} fs={k * (narrow ? 13.5 : 14)} />

      {/* porównanie z węglem */}
      <SvgPart id="porownanie" anchor={[W - 24, 48 * k]}>
        <text x={12} y={50 * k} dy="0.3em" fontSize={k * (narrow ? 14 : 16)} fontWeight={700} fill={sel ? F.accent : F.muted} pointerEvents="none">
          {!sel
            ? narrow
              ? "Kliknij źródło – porównasz je z węglem"
              : "Kliknij wiersz – porównasz źródło z węglem"
            : sel.id === "wegiel"
              ? "węgiel: najwyższa emisja w tabeli"
              : `${sel.krotko}: ${ileRazy(sel)} mniej CO₂ niż węgiel`}
        </text>
      </SvgPart>

      {/* oś emisji */}
      <SvgPart id="os" anchor={[x1 - 8, bottom + 14]}>
        <g pointerEvents="none">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={top - 6} x2={X(t)} y2={bottom} stroke={F.text} strokeOpacity={t === 0 ? 0.5 : 0.08} />
              <text x={X(t)} y={bottom + 18 * k} textAnchor="middle" fontSize={k * (13.5)} fill={F.muted}>
                {t}
              </text>
            </g>
          ))}
          <text x={(x0 + x1) / 2} y={H - 14} textAnchor="middle" fontSize={k * (narrow ? 13.5 : 14)} fill={F.muted}>
            {narrow ? "g CO₂ na 1 kWh (cały cykl życia)" : "emisja w całym cyklu życia: gramy CO₂ na 1 kWh energii"}
          </text>
        </g>
      </SvgPart>

      {/* słupki */}
      <SvgPart id="slupki" anchor={[X(820) - 10, top + rowH / 2 - 18]}>
        {ZRODLA.map((z, r) => {
          const y = top + r * rowH;
          const cy = y + rowH / 2;
          const on = sel?.id === z.id;
          const col = kolorTypu(z);
          const bh = Math.min(22, rowH * 0.56);
          const xEnd = X(z.hi ?? z.e);
          return (
            <g key={z.id} style={{ cursor: "pointer" }} onClick={pick(z.id)} role="button" aria-label={`${z.nazwa}: ${wartoscZ(z)} g CO₂ na kWh`}>
              <rect x={4} y={y + 1} width={W - 8} height={rowH - 2} rx={6} fill={on ? F.accent : "transparent"} fillOpacity={on ? 0.08 : 0} stroke={on ? F.accent : "none"} strokeOpacity={0.6} />
              <text x={12} y={cy} dy="0.34em" fontSize={fs} fontWeight={on ? 700 : 500} fill={on ? F.accent : F.text}>
                {narrow ? z.krotko : z.nazwa}
              </text>
              {/* pełny słupek do dolnej granicy przedziału, jaśniejsza końcówka do górnej */}
              <rect x={x0} y={cy - bh / 2} width={Math.max(2, X(z.lo ?? z.e) - x0)} height={bh} rx={3} fill={col} fillOpacity={on ? 0.95 : 0.75} />
              {z.lo !== undefined && z.hi !== undefined && (
                <rect x={X(z.lo)} y={cy - bh / 2} width={Math.max(1.5, X(z.hi) - X(z.lo))} height={bh} rx={2} fill={col} fillOpacity={0.35} />
              )}
              <text x={xEnd + 6} y={cy} dy="0.34em" fontSize={fs} fontWeight={700} fill={on ? F.accent : F.text} pointerEvents="none">
                {wartoscZ(z)}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* zależne od pogody */}
      {pogoda && (
        <SvgPart id="pogoda" anchor={[X(48) + 60, top + 3 * rowH + rowH / 2 - 16]}>
          <g pointerEvents="none">
            {ZRODLA.filter((z) => z.pogoda).map((z) => {
              const r = ZRODLA.indexOf(z);
              const cy = top + r * rowH + rowH / 2;
              const xt = X(z.hi ?? z.e) + 6 + wartoscZ(z).length * fs * 0.6 + 10;
              return (
                <g key={z.id}>
                  <rect x={x0 - 4} y={cy - rowH / 2 + 4} width={xt - x0 + (narrow ? 132 : 150) * k} height={rowH - 8} rx={6} fill="none" stroke={F.plus} strokeWidth={1.6} strokeDasharray="5 4" />
                  <text x={xt} y={cy} dy="0.34em" fontSize={k * (narrow ? 13 : 14)} fill={F.plus} fontWeight={600}>
                    zależne od pogody
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── widok: miks ───────────────────────── */

function Miks({
  k,
  W,
  narrow,
  tw,
  shares,
  sum,
  pogodaShare,
}: {
  k: number;
  W: number;
  narrow: boolean;
  tw: number[];
  shares: number[];
  sum: number;
  pogodaShare: number;
}) {
  const n = MIKS.length;
  const sh = tw.slice(0, n);
  const es = tw.slice(n, 2 * n);
  const avgT = tw[2 * n] ?? 0;
  const avg = shares.reduce((a, s, i) => a + s * E_MIKS[MIKS[i]!.id], 0);
  const x0 = narrow ? 12 : 24;
  const x1 = W - x0;
  const bw = x1 - x0;
  const fs = k * (narrow ? 13.5 : 15);
  const barH = (narrow ? 30 : 34) * k;

  /** Pasek 100 %: segmenty w kolejności miksu, kolor = typ źródła, jasność odróżnia sąsiadów. */
  const pasek = (vals: number[], y: number) => {
    let acc = 0;
    return MIKS.map((m, i) => {
      const v = vals[i] ?? 0;
      const xa = x0 + acc * bw;
      acc += v;
      const w = v * bw;
      if (w < 0.5) return null;
      const z = BY_ID[m.id];
      const label = `${m.nazwa} ${Math.round(v * 100)} %`;
      const short = `${Math.round(v * 100)} %`;
      const fits = w > label.length * fs * 0.56 + 10;
      const fitsShort = w > short.length * fs * 0.6 + 8;
      return (
        <g key={m.key}>
          <rect x={xa} y={y} width={w} height={barH} fill={kolorTypu(z)} fillOpacity={i % 2 === 0 ? 0.85 : 0.55} stroke={F.ink} strokeWidth={1.5} />
          {(fits || fitsShort) && (
            <text x={xa + w / 2} y={y + barH / 2} dy="0.34em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={F.ink}>
              {fits ? label : short}
            </text>
          )}
        </g>
      );
    });
  };

  // legenda pod pierwszym paskiem: nazwa + udział (z zawijaniem)
  const legend: { x: number; y: number; m: (typeof MIKS)[number]; txt: string }[] = [];
  {
    let lx = x0;
    let ly = 0;
    for (let i = 0; i < n; i++) {
      const m = MIKS[i]!;
      const txt = `${m.nazwa} ${Math.round((shares[i] ?? 0) * 100)} %`;
      const w = 18 + txt.length * fs * 0.56 + 16;
      if (lx + w > x1 && lx > x0) {
        lx = x0;
        ly += 1;
      }
      legend.push({ x: lx, y: ly, m, txt });
      lx += w;
    }
  }
  const legendRows = (legend[legend.length - 1]?.y ?? 0) + 1;

  const yBar1 = 34 * k;
  const yLeg = yBar1 + barH + 20 * k;
  const yBar2 = yLeg + legendRows * 22 * k + 26 * k;
  const yGauge = yBar2 + barH + (narrow ? 50 : 54) * k;
  const EMAX = 900;
  const GX = (e: number) => x0 + (e / EMAX) * bw;
  const yCount = yGauge + (narrow ? 62 : 66) * k;
  const yPog = Math.min(H - 22, yCount + 64 * k);
  const kg = (avg * ZUZYCIE_KWH) / 1000;

  if (sum <= 0) {
    return (
      <text x={W / 2} y={H / 2} textAnchor="middle" fontSize={k * (16)} fill={F.muted} fontFamily={FONT}>
        Ustaw suwakami udziały źródeł w miksie.
      </text>
    );
  }

  return (
    <g fontFamily={FONT}>
      <SvgPart id="udzialy" anchor={[x1 - 10, yBar1 - 12]}>
        <text x={x0} y={yBar1 - 10} fontSize={fs} fill={F.muted} pointerEvents="none">
          udział w produkcji energii
        </text>
        <g pointerEvents="none">{pasek(sh, yBar1)}</g>
        <g fontSize={fs} pointerEvents="none">
          {legend.map((l) => (
            <g key={l.m.key} transform={`translate(${l.x} ${yLeg + l.y * 22 * k})`}>
              <rect x={0} y={-7} width={13} height={13} rx={3} fill={kolorTypu(BY_ID[l.m.id])} fillOpacity={MIKS.indexOf(l.m) % 2 === 0 ? 0.85 : 0.55} />
              <text x={18} y={0} dy="0.32em" fill={F.text}>
                {l.txt}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      <SvgPart id="udzialy-emisji" anchor={[x1 - 10, yBar2 - 12]}>
        <text x={x0} y={yBar2 - 10} fontSize={fs} fill={F.muted} pointerEvents="none">
          udział w emisji CO₂
        </text>
        <g pointerEvents="none">{pasek(es, yBar2)}</g>
      </SvgPart>

      {/* średnia emisja miksu na osi 0–900 g/kWh */}
      <SvgPart id="emisja-miksu" anchor={[GX(avgT), yGauge - 34]}>
        <g pointerEvents="none">
          <text x={x0} y={yGauge - 30 * k} fontSize={fs} fill={F.muted}>
            średnia emisja miksu
          </text>
          <line x1={x0} y1={yGauge} x2={x1} y2={yGauge} stroke={F.text} strokeOpacity={0.35} strokeWidth={2} />
          {[0, 200, 400, 600, 800].map((t) => (
            <g key={t}>
              <line x1={GX(t)} y1={yGauge - 5} x2={GX(t)} y2={yGauge + 5} stroke={F.text} strokeOpacity={0.35} />
              <text x={GX(t)} y={yGauge + 20 * k} textAnchor="middle" fontSize={k * (narrow ? 12.5 : 13)} fill={F.dim}>
                {t}
              </text>
            </g>
          ))}
          {/* odniesienia z lekcji: sam węgiel i sam wiatr */}
          <line x1={GX(820)} y1={yGauge - 12} x2={GX(820)} y2={yGauge + 6} stroke={NIEODN} strokeWidth={2} />
          <line x1={GX(12)} y1={yGauge - 12} x2={GX(12)} y2={yGauge + 6} stroke={ODN} strokeWidth={2} />
          <rect x={x0} y={yGauge - 4} width={Math.max(0, GX(avgT) - x0)} height={8} rx={4} fill={F.accent} fillOpacity={0.85} />
          <circle cx={GX(avgT)} cy={yGauge} r={7} fill={F.accent} />
          <text
            x={clamp(GX(avgT), x0 + 70 * k, x1 - 70 * k)}
            y={yGauge - 14 * k}
            textAnchor="middle"
            fontSize={k * (narrow ? 14 : 15.5)}
            fontWeight={700}
            fill={F.accent}
          >
            {`${liczbaPL(avg)} g CO₂/kWh`}
          </text>
        </g>
      </SvgPart>

      {/* licznik: mieszkanie z zadania */}
      <SvgPart id="licznik" anchor={[x1 - 10, yCount - 24]}>
        <g pointerEvents="none">
          <text x={x0} y={yCount} fontSize={k * (narrow ? 15 : 17)} fill={F.text}>
            {narrow ? "1000 kWh z tego miksu: " : "Mieszkanie zużywa 1000 kWh – emisja z tego miksu: "}
            <tspan fontWeight={700} fill={F.accent}>{`${liczbaPL(kg)} kg CO₂`}</tspan>
          </text>
          <text x={x0} y={yCount + 24 * k} fontSize={k * (narrow ? 13 : 14)} fill={F.muted}>
            {`${narrow ? "" : "dla porównania: "}sam węgiel: ${liczbaPL(BY_ID.wegiel.e)} kg, sam wiatr: ${liczbaPL(E_MIKS.wiatr)} kg`}
          </text>
        </g>
      </SvgPart>

      {/* źródła zależne od pogody */}
      <SvgPart id="zalezne" anchor={[x1 - 10, yPog - 20]}>
        <text x={x0} y={yPog} fontSize={k * (narrow ? 13.5 : 15)} fill={pogodaShare > 0 ? F.plus : F.muted} fontWeight={600} pointerEvents="none">
          {narrow
            ? `zależne od pogody (słońce + wiatr): ${Math.round(pogodaShare * 100)} %`
            : `zależne od pogody (słońce + wiatr): ${Math.round(pogodaShare * 100)} % produkcji – potrzebne magazyny i źródła sterowalne`}
        </text>
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── widok: doba ───────────────────────── */

function DobaView({
  k,
  W,
  narrow,
  doba,
  tw,
  pora,
  wieje,
  magazyn,
}: {
  k: number;
  W: number;
  narrow: boolean;
  doba: Doba;
  tw: number[];
  pora: string;
  wieje: boolean;
  magazyn: boolean;
}) {
  const popyt = tw.slice(0, N);
  const wiatr = tw.slice(N, 2 * N);
  const slonce = tw.slice(2 * N, 3 * N);
  const zMag = tw.slice(3 * N, 4 * N);
  const fs = k * (narrow ? 14 : 14.5);
  const x0 = narrow ? 18 : 40;
  const x1 = W - (narrow ? 12 : 24);
  const top = 106 * k;
  const bottom = H - 44 * k;
  const X = (h: number) => x0 + (h / 24) * (x1 - x0);
  const Y = (v: number) => bottom - (v / YMAX) * (bottom - top);

  const baseTop = doba.baza.map((b) => b);
  const windTop = baseTop.map((b, i) => b + (wiatr[i] ?? 0));
  const sunTop = windTop.map((w, i) => w + (slonce[i] ?? 0));

  const area = (lo: number[], hi: number[]) => {
    let d = "";
    for (let i = 0; i < N; i++) d += `${i ? "L" : "M"}${X(HOURS[i]!).toFixed(1)},${Y(hi[i]!).toFixed(1)}`;
    for (let i = N - 1; i >= 0; i--) d += `L${X(HOURS[i]!).toFixed(1)},${Y(lo[i]!).toFixed(1)}`;
    return d + "Z";
  };
  const line = (v: number[]) => v.map((y, i) => `${i ? "L" : "M"}${X(HOURS[i]!).toFixed(1)},${Y(y).toFixed(1)}`).join("");

  // luka: od produkcji (+ magazyn) do zapotrzebowania; nadwyżka: od zapotrzebowania do produkcji
  const supplyPlusMag = sunTop.map((s, i) => s + (zMag[i] ?? 0));
  const lukaLo = supplyPlusMag.map((s, i) => Math.min(s, popyt[i]!));
  const lukaHi = popyt.map((p) => p);
  const nadLo = popyt.map((p, i) => Math.min(p, sunTop[i]!));
  const nadHi = sunTop.map((s) => s);
  const magLo = sunTop.map((s, i) => Math.min(s, popyt[i]!));
  const magHi = magLo.map((m, i) => m + (zMag[i] ?? 0));

  // gdzie podpisać: największa luka / nadwyżka (z modelu, nie z animacji)
  const supplyT = doba.baza.map((b, i) => b + doba.wiatr[i]! + doba.slonce[i]! + doba.zMagazynu[i]!);
  const gap = doba.popyt.map((p, i) => p - supplyT[i]!);
  const iGap = gap.reduce((best, g, i) => (g > gap[best]! ? i : best), 0);
  const hasGap = gap[iGap]! > 3;
  const sur = doba.popyt.map((p, i) => doba.baza[i]! + doba.wiatr[i]! + doba.slonce[i]! - p);
  const iSur = sur.reduce((best, s, i) => (s > sur[best]! ? i : best), 0);
  const hasSur = sur[iSur]! > 3;
  const magUsed = doba.zMagazynu.some((v) => v > 0.5);
  const iMag = doba.zMagazynu.reduce((best, v, i) => (v > doba.zMagazynu[best]! ? i : best), 0);
  const iSunPeak = doba.slonce.reduce((best, v, i) => (v > doba.slonce[best]! ? i : best), 0);
  const sunPeak = doba.slonce[iSunPeak]!;

  const h19 = X(19);
  const ticks = [0, 3, 6, 9, 12, 15, 18, 21, 24];
  const pill = (x: number, y: number, txt: string, col: string) => {
    const w = txt.length * fs * 0.62 + 16;
    const xc = clamp(x, x0 + w / 2 + 2, x1 - w / 2 - 2);
    return (
      <g pointerEvents="none">
        <rect x={xc - w / 2} y={y - 12 * k} width={w} height={24 * k} rx={12 * k} fill={F.ink} fillOpacity={0.88} stroke={col} strokeOpacity={0.7} />
        <text x={xc} y={y} dy="0.34em" textAnchor="middle" fontSize={fs} fontWeight={600} fill={col}>
          {txt}
        </text>
      </g>
    );
  };

  // legenda w dwóch wierszach: źródła stałe i zapotrzebowanie / zmienne źródła, luka i nadwyżka
  const lfs = k * (narrow ? 13.5 : 14);
  const sw = (fill: string, o: number, stroke: string) => (
    <rect x={0} y={-7} width={14} height={14} rx={3} fill={fill} fillOpacity={o} stroke={stroke} strokeOpacity={0.8} />
  );
  const leg: { x: number; y: number; t: string; sw: ReactNode }[] = [
    { x: 0, y: 44, t: narrow ? "atom (sterowalne)" : "elektrownia jądrowa (sterowalna)", sw: sw(NIEODN, 0.75, NIEODN) },
    { x: 0, y: 68, t: "wiatr", sw: sw(ODN, 0.35, ODN) },
    { x: narrow ? 72 : 80, y: 68, t: "słońce", sw: sw(ODN, 0.8, ODN) },
    { x: narrow ? 160 : 176, y: 68, t: "luka", sw: sw("url(#ze-kreski-luka)", 1, F.plus) },
    { x: narrow ? 226 : 250, y: 68, t: "nadwyżka", sw: sw("url(#ze-kreski-nadwyzka)", 1, F.accent) },
  ];

  return (
    <g fontFamily={FONT}>
      <text x={x0} y={20 * k} dy="0.3em" fontSize={k * (narrow ? 15 : 16)} fontWeight={700} fill={F.text} pointerEvents="none">
        {`${pora === "lato" ? "Letnia" : "Zimowa"} doba${wieje ? ", wieje wiatr" : ", bezwietrzna cisza"}`}
      </text>
      <g fontSize={lfs} pointerEvents="none">
        {leg.map((l, i) => (
          <g key={i} transform={`translate(${x0 + l.x * k} ${l.y * k})`}>
            {l.sw}
            <text x={20} y={0} dy="0.32em" fill={F.text}>
              {l.t}
            </text>
          </g>
        ))}
        <g transform={`translate(${x0 + (narrow ? 170 : 290) * k} ${44 * k})`}>
          <line x1={0} y1={0} x2={18} y2={0} stroke={F.text} strokeWidth={3} />
          <text x={24} y={0} dy="0.32em" fill={F.text}>
            zapotrzebowanie
          </text>
        </g>
      </g>

      {/* oś czasu */}
      <SvgPart id="godzina" anchor={[h19, bottom + 26]}>
        <g pointerEvents="none">
          <line x1={x0} y1={bottom} x2={x1} y2={bottom} stroke={F.text} strokeOpacity={0.5} />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={bottom} x2={X(t)} y2={bottom + 5} stroke={F.text} strokeOpacity={0.5} />
              {(!narrow || t % 6 === 0) && (
                <text x={X(t)} y={bottom + 20 * k} textAnchor={t === 0 ? "start" : t === 24 ? "end" : "middle"} fontSize={k * (narrow ? 14 : 13.5)} fill={F.muted}>
                  {`${t}:00`}
                </text>
              )}
            </g>
          ))}
          <line x1={h19} y1={top - 4} x2={h19} y2={bottom} stroke={F.text} strokeOpacity={0.4} strokeDasharray="4 4" />
          <text x={h19} y={H - 8} textAnchor="middle" fontSize={k * (14)} fill={F.text} fontWeight={700}>
            19:00
          </text>
          <text x={x0} y={top - 10} fontSize={k * (narrow ? 12.5 : 13)} fill={F.dim}>
            moc (umownie)
          </text>
        </g>
      </SvgPart>

      <SvgPart id="baza" anchor={[X(2), Y(BAZA / 2)]}>
        <path d={area(HOURS.map(() => 0), baseTop)} fill={NIEODN} fillOpacity={0.55} />
        {pill(X(narrow ? 5 : 4.5), Y(BAZA / 2), "atom", NIEODN)}
      </SvgPart>
      <SvgPart id="wiatr" anchor={[X(wieje ? 7 : 2), Y(BAZA + (wieje ? 30 : 2)) - 4]}>
        <path d={area(baseTop, windTop)} fill={ODN} fillOpacity={0.3} stroke={ODN} strokeOpacity={0.7} strokeWidth={1.2} />
        {wieje && pill(X(narrow ? 5 : 4.5), Y(BAZA + 16), "wiatr", ODN)}
      </SvgPart>
      <SvgPart id="slonce" anchor={[X(HOURS[iSunPeak]!), Y(sunTop[iSunPeak]!) - 6]}>
        <path d={area(windTop, sunTop)} fill={ODN} fillOpacity={0.75} />
        {sunPeak > 14 && pill(X(HOURS[iSunPeak]!), Y(windTop[iSunPeak]! + sunPeak / 2), "słońce", ODN)}
      </SvgPart>

      {/* nadwyżka nad zapotrzebowaniem */}
      <SvgPart id="nadwyzka" anchor={[X(HOURS[iSur]!) + 14, Y(nadHi[iSur]!) - 4]}>
        <path d={area(nadLo, nadHi)} fill="url(#ze-kreski-nadwyzka)" stroke={F.accent} strokeOpacity={hasSur ? 0.8 : 0} />
        {hasSur && magazyn && pill(X(HOURS[iSur]!), Y(nadHi[iSur]!) - 18, "nadwyżka → do magazynu", F.accent)}
      </SvgPart>

      {/* magazyn oddaje energię */}
      <SvgPart id="magazyn" anchor={[X(HOURS[iMag]!), Y(magHi[iMag]!) + 4]}>
        <path d={area(magLo, magHi)} fill={F.accent} fillOpacity={0.55} />
        {magazyn && magUsed && pill(X(HOURS[iMag]!), Y(magLo[iMag]!) + 16, narrow ? "z magazynu" : "z magazynu (ok. 78 % przyjętej energii)", F.accent)}
        {magazyn && !magUsed && pill((x0 + x1) / 2, top + 10, "magazyn pusty – nie było nadwyżki", F.muted)}
      </SvgPart>

      {/* luka do pokrycia */}
      <SvgPart id="luka" anchor={[X(HOURS[iGap]!) + 14, Y(doba.popyt[iGap]!) + 6]}>
        <path d={area(lukaLo, lukaHi)} fill="url(#ze-kreski-luka)" stroke={F.plus} strokeOpacity={hasGap ? 0.8 : 0} />
      </SvgPart>

      {/* zapotrzebowanie */}
      <SvgPart id="zapotrzebowanie" anchor={[X(1), Y(popyt[4]!) - 14]}>
        <path d={line(popyt)} fill="none" stroke={F.text} strokeWidth={3} strokeLinejoin="round" />
      </SvgPart>
    </g>
  );
}
