/**
 * Podróż kęsa przez przewód pokarmowy (2D, SVG) – trzy widoki jednej sceny:
 *
 *  • `droga` – schemat człowieka (głowa z boku, tułów od przodu – stąd wątroba po lewej stronie rysunku).
 *    Przewód pokarmowy: jama ustna → gardło → przełyk → żołądek → dwunastnica → jelito cienkie → jelito grube → odbyt;
 *    gruczoły obok: ślinianki, wątroba z pęcherzykiem żółciowym, trzustka (soki płyną przewodami, kęs nigdy przez nie
 *    nie przechodzi). Kęs przesuwa się od przystanku do przystanku; w rurze za nim zaciska się fala skurczu
 *    (ruchy perystaltyczne). Przy gardle lupa z nagłośnią, która zamyka krtań. Na przystankach: ślina ze ślinianek,
 *    mieszanie w żołądku, żółć i sok trzustkowy spływające do dwunastnicy, wchłanianie w jelicie cienkim,
 *    odzyskiwanie wody i bakterie w jelicie grubym.
 *  • `nozyczki` – ten sam przystanek na małej mapie, a obok „co jest w kęsie”: skrobia (łańcuch glukoz),
 *    białko (łańcuch aminokwasów), tłuszcz (kropla), błonnik, woda z solami i witaminami. Enzymy (limonkowe nożyczki)
 *    tną łańcuchy tam, gdzie mówi lekcja: skrobię – ślina, potem sok trzustkowy i jelito cienkie; białka – sok
 *    żołądkowy, potem sok trzustkowy i jelito cienkie; tłuszcz najpierw rozbija żółć na kropelki (bez cięcia),
 *    dopiero potem enzymy tną go na kwasy tłuszczowe i glicerol. Małe cegiełki wchłaniają się w jelicie cienkim
 *    (glukoza, aminokwasy → krew; kwasy tłuszczowe i glicerol → limfa); błonnika ludzkie enzymy nie tną –
 *    rozkładają go bakterie jelita grubego, które wytwarzają witaminy K i B; jelito grube odzyskuje wodę.
 *  • `kosmek` – zbliżenie kosmka jelitowego: nabłonek z jednej warstwy komórek z mikrokosmkami, w środku
 *    sieć naczyń krwionośnych i naczynie limfatyczne. Cząstki wchodzą przez nabłonek: glukoza, aminokwasy, woda,
 *    sole i witaminy – do krwi (dalej do wątroby), kwasy tłuszczowe i glicerol łączą się w komórce w kropelki
 *    tłuszczu i trafiają do limfy; błonnik zostaje w świetle jelita.
 *
 * Proporcje umowne (jelito cienkie ma naprawdę ok. 5–6 m, jelito grube ok. 1,5 m – rysunek ich nie zachowuje).
 *
 * Elementy (id → YAML `parts`):
 *   droga:    "kes", "jama-ustna", "slinianki", "gardlo", "naglosnia", "przelyk", "zoladek", "watroba", "pecherzyk",
 *             "trzustka", "dwunastnica", "jelito-cienkie", "jelito-grube", "odbyt"
 *   nozyczki: "skrobia", "bialka", "tluszcze", "blonnik", "male-czasteczki", "mapa"
 *   kosmek:   "kosmek", "nablonek", "mikrokosmki", "naczynia-krwionosne", "naczynie-limfatyczne", "swiatlo-jelita"
 * Stan (`controls` / `state` / `params`):
 *   widok     ("droga")    – "droga" | "nozyczki" | "kosmek",
 *   etap      (0)          – przystanek 0…7: 0 kęs kanapki (przed ustami), 1 jama ustna, 2 gardło, 3 przełyk,
 *                            4 żołądek, 5 dwunastnica, 6 jelito cienkie, 7 jelito grube (do odbytu);
 *                            przycisk w scenie „Start / Pauza / Dalej / Od nowa” sam przesuwa ten suwak
 *                            (w osadzeniu `etap` powinien być suwakiem w `controls`),
 *   odtwarzaj (false)      – podróż trwa (ustawia przycisk; zmiana kroku przewodnika ją zatrzymuje),
 *   pokaz     ("trasa")    – widok `droga`: "trasa" | "podzial" (przewód pokarmowy a gruczoły trawienne),
 *   ladunek   ("wszystko") – widok `kosmek`: "wszystko" | "glukoza" | "aminokwasy" | "tluszcze" | "male" | "blonnik".
 */
import { useEffect, useMemo, useRef, useState, type ReactElement, type RefObject } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, mix, useAutoplay, useStageAspect } from "./svg-wspolne";
import {
  Bacterium,
  Bead,
  Drop,
  Hex,
  K,
  Scissors,
  SvgButton,
  Txt,
  atDist,
  dirAt,
  path,
  ptsStr,
  subPts,
  useClock,
  useSince,
  type Path,
  type Pt,
} from "./podroz-kesa-wspolne";

type View = "droga" | "nozyczki" | "kosmek";
type Load = "wszystko" | "glukoza" | "aminokwasy" | "tluszcze" | "male" | "blonnik";

const MAX = 7;
const ST_NAME = ["kęs kanapki", "jama ustna", "gardło", "przełyk", "żołądek", "dwunastnica", "jelito cienkie", "jelito grube"];
const ST_PART = ["kes", "jama-ustna", "gardlo", "przelyk", "zoladek", "dwunastnica", "jelito-cienkie", "jelito-grube"];
/** krótkie hasła przystanków (z lekcji „Podróż kanapki”) – tylko w szerokim układzie */
const ST_NOTE: string[][] = [
  ["kanapka z serem", "i pomidorem"],
  ["zęby rozdrabniają", "ślina nawilża kęs", "enzym tnie skrobię"],
  ["nagłośnia zamyka krtań", "kęs omija tchawicę"],
  ["ok. 25 cm", "fala skurczów pcha kęs", "działa i do góry nogami"],
  ["miesza 2–4 godziny", "kwas solny", "trawienie białek"],
  ["żółć: kropelki tłuszczu", "sok trzustkowy: enzymy", "kęs omija gruczoły"],
  ["ok. 5–6 m", "koniec trawienia", "wchłanianie"],
  ["ok. 1,5 m", "odzyskuje wodę i sole", "bakterie · kał"],
];

/* ═════════════════════════ geometria ciała (jednostki rysunku 400 × 720) ═════════════════════════ */

const HEAD =
  "M172,252 L172,180 C152,174 136,164 130,148 L124,140 L130,133 L122,126 L130,118 L120,104 L131,92 C132,58 150,28 190,16 C232,4 274,24 284,62 C294,98 286,134 264,156 C248,170 236,178 230,192 L230,252";
const TORSO =
  "M172,250 C140,252 92,258 72,282 C58,302 60,344 66,384 C72,432 76,482 72,542 C68,604 78,664 104,712 L296,712 C322,664 332,604 328,542 C324,482 328,432 334,384 C340,344 342,302 328,282 C308,258 260,252 230,250";
const LIVER = "M80,348 C86,322 150,312 236,326 C252,330 252,346 238,356 C212,374 178,394 142,410 C112,422 84,406 80,380 Z";
const STOMACH =
  "M232,340 C250,328 304,330 322,356 C342,384 338,430 308,454 C284,472 246,468 226,456 C218,450 222,440 232,440 C256,444 280,432 288,410 C294,390 282,372 258,368 C246,366 234,358 232,340 Z";
const PANCREAS =
  "M184,486 C188,470 226,470 258,466 C290,462 314,458 324,468 C328,478 312,486 288,488 C258,490 228,496 206,502 C190,506 182,498 184,486 Z";
const TONGUE = "M134,134 C148,126 184,124 202,132 C206,142 198,150 186,152 L142,150 C134,148 130,140 134,134 Z";

const T_PHARYNX: Pt[] = [[198, 124], [208, 136], [212, 152], [212, 184]];
const T_ESO: Pt[] = [[212, 184], [212, 300], [213, 326], [224, 342], [238, 347]];
const T_DUO: Pt[] = [[228, 450], [214, 452], [190, 458], [176, 472], [173, 490], [178, 508], [196, 518], [220, 518], [238, 508]];
const T_SMALL: Pt[] = [
  [238, 508], [264, 542], [288, 564], [132, 564], [122, 576], [132, 588], [290, 588], [298, 600], [290, 612], [132, 612],
  [122, 624], [132, 636], [262, 636], [272, 646], [252, 656], [130, 658], [104, 666],
];
const T_COLON: Pt[] = [[100, 676], [98, 620], [98, 560], [110, 540], [200, 536], [300, 536], [312, 550], [312, 600], [312, 650], [298, 676], [244, 684], [214, 690]];
const T_RECTUM: Pt[] = [[214, 690], [208, 703], [204, 716]];
const D_SALIVA: Pt[][] = [
  [[236, 114], [212, 117], [188, 118]],
  [[182, 157], [166, 146], [152, 138]],
  [[156, 151], [150, 140]],
];
const D_BILE: Pt[] = [[166, 414], [180, 410], [186, 446], [182, 486]];
const D_HEPATIC: Pt[] = [[196, 380], [180, 410]];
const D_PANC: Pt[] = [[304, 474], [250, 480], [206, 486], [183, 489]];

/** trasa kęsa – przystanki w kolejności 0…7 */
const ROUTE_SEG: Pt[][] = [
  [[96, 140]],
  [[112, 132], [126, 125], [150, 124]],
  [[176, 122], [198, 124], [208, 138], [212, 160]],
  [[212, 190], [212, 230], [212, 270], [212, 300]],
  [[213, 326], [224, 342], [244, 350], [280, 352], [306, 366], [318, 396], [312, 424]],
  [[292, 442], [262, 451], [236, 449], [214, 452], [190, 458], [176, 472], [173, 490]],
  [[178, 508], [196, 518], [220, 518], [238, 508], [264, 542], [288, 564], [132, 564], [122, 576], [132, 588], [290, 588], [298, 600], [290, 612], [132, 612], [122, 624], [132, 636], [180, 636]],
  [[262, 636], [272, 646], [252, 656], [130, 658], [104, 666], [98, 620], [98, 560], [110, 540], [200, 536], [300, 536], [312, 550], [312, 600], [312, 650], [298, 676], [244, 684], [214, 690]],
];
const ROUTE = path(ROUTE_SEG.flat());
const ST_D: number[] = (() => {
  const out: number[] = [];
  let n = -1;
  for (const seg of ROUTE_SEG) {
    n += seg.length;
    out.push(ROUTE.L[n]!);
  }
  return out;
})();
/** czas przejazdu do przystanku (s) – długie jelita trochę dłużej */
const MOVE = [0.6, 0.9, 1.0, 1.3, 1.4, 1.3, 2.2, 2.4];
const ACT = 2.6; // ile trwa „praca” na przystanku po dojechaniu
const SINCE = 5.2;

/** w którym odcinku rury jest kęs (do fali skurczu): przełyk, dwunastnica, jelita */
function inTube(d: number) {
  return d > ST_D[2]! + 10 && d < ST_D[3]! + 30 ? "eso" : d > ST_D[5]! - 60 ? "gut" : null;
}

/* bakterie w jelicie grubym (stałe położenia) */
const COLON_P = path(T_COLON);
const BACT = (() => {
  const r = seeded(42);
  return Array.from({ length: 12 }, () => {
    const d = 20 + r() * (COLON_P.total - 40);
    const [x, y] = atDist(COLON_P, d);
    const [dx, dy] = dirAt(COLON_P, d);
    const off = (r() - 0.5) * 9;
    return { x: x - dy * off, y: y + dx * off, rot: (Math.atan2(dy, dx) * 180) / Math.PI + (r() - 0.5) * 50 };
  });
})();

/* ═════════════════════════ stany cząsteczek w widoku „nożyczki” ═════════════════════════ */

interface Chain {
  pieces: number[];
  /** cegiełki przechodzą przez ścianę jelita (przesunięte w stronę strzałki „do krwi”) */
  out?: boolean;
  /** już wchłonięte – w treści jelita ich nie ma */
  gone?: boolean;
}
const ch = (pieces: number[], o: Partial<Chain> = {}): Chain => ({ pieces, ...o });
const ONE = [1, 1, 1, 1, 1, 1, 1, 1];
const STARCH: Chain[] = [ch([8]), ch([3, 3, 2]), ch([3, 3, 2]), ch([3, 3, 2]), ch([3, 3, 2]), ch([2, 1, 2, 2, 1]), ch(ONE, { out: true }), ch(ONE, { gone: true })];
const PROTEIN: Chain[] = [ch([8]), ch([8]), ch([8]), ch([8]), ch([3, 3, 2]), ch([2, 1, 2, 2, 1]), ch(ONE, { out: true }), ch(ONE, { gone: true })];
type FatState = "kropla" | "kropelki" | "czastki" | "brak";
const FAT: FatState[] = ["kropla", "kropla", "kropla", "kropla", "kropla", "kropelki", "czastki", "brak"];
/** ile małych cząsteczek (woda, sole, witaminy) już wchłonięto */
const SMALL_GONE = [0, 0, 0, 0, 0, 0, 5, 9];

type TagKind = "enzym" | "zolc" | "bakterie" | "krew";
interface Tag {
  kind: TagKind;
  label: string;
}
const TAGS: Record<number, Partial<Record<RowId, Tag>>> = {
  1: { skrobia: { kind: "enzym", label: "ślina" } },
  4: { bialka: { kind: "enzym", label: "sok żołądkowy" } },
  5: { skrobia: { kind: "enzym", label: "sok trzustkowy" }, bialka: { kind: "enzym", label: "sok trzustkowy" }, tluszcze: { kind: "zolc", label: "żółć" } },
  6: { skrobia: { kind: "enzym", label: "enzymy" }, bialka: { kind: "enzym", label: "enzymy" }, tluszcze: { kind: "enzym", label: "enzymy" }, "male-czasteczki": { kind: "krew", label: "do krwi" } },
  7: { blonnik: { kind: "bakterie", label: "bakterie" }, "male-czasteczki": { kind: "krew", label: "do krwi" } },
};
type RowId = "skrobia" | "bialka" | "tluszcze" | "blonnik" | "male-czasteczki";
const ROWS: { id: RowId; name: string; color: string }[] = [
  { id: "skrobia", name: "skrobia", color: K.wegle },
  { id: "bialka", name: "białko", color: K.bialka },
  { id: "tluszcze", name: "tłuszcz", color: K.tluszcze },
  { id: "blonnik", name: "błonnik", color: K.blonnik },
  { id: "male-czasteczki", name: "woda, sole, witaminy", color: K.woda },
];
function status(id: RowId, s: number): { text: string; lit: boolean } {
  if (id === "skrobia")
    return s === 0
      ? { text: "za duża, by przejść do krwi", lit: false }
      : s <= 4
        ? { text: "krótsze kawałki", lit: false }
        : s === 5
          ? { text: "coraz krótsze kawałki", lit: false }
          : s === 6
            ? { text: "glukoza → do krwi", lit: true }
            : { text: "wchłonięta jako glukoza", lit: true };
  if (id === "bialka")
    return s <= 3
      ? { text: "za duża, by przejść do krwi", lit: false }
      : s === 4
        ? { text: "krótsze kawałki", lit: false }
        : s === 5
          ? { text: "coraz krótsze kawałki", lit: false }
          : s === 6
            ? { text: "aminokwasy → do krwi", lit: true }
            : { text: "wchłonięte jako aminokwasy", lit: true };
  if (id === "tluszcze")
    return s <= 4
      ? { text: "duża kropla", lit: false }
      : s === 5
        ? { text: "drobne kropelki – żółć nie tnie", lit: false }
        : s === 6
          ? { text: "kwasy tłuszczowe i glicerol → limfa", lit: true }
          : { text: "wchłonięte do limfy", lit: true };
  if (id === "blonnik")
    return s <= 6 ? { text: "ludzkie enzymy go nie tną", lit: false } : { text: "rozkładają go bakterie (wit. K i B)", lit: true };
  return s <= 5 ? { text: "małe – nie trzeba ich trawić", lit: false } : s === 6 ? { text: "część → do krwi", lit: true } : { text: "woda i sole wracają do krwi", lit: true };
}

/* ═════════════════════════ kosmek (jednostki kadru 640 × 660) ═════════════════════════ */

const VX = 300; // oś kosmka
const VW = 105; // pół szerokości
const VTOP = 157; // środek łuku szczytu
const VBASE = 540;
const EPI = 28; // grubość nabłonka
/** obrys kosmka w odległości `off` do środka od powierzchni (lewa ściana w górę, łuk, prawa w dół) */
function villusLine(off: number): Pt[] {
  const r = VW - off;
  const out: Pt[] = [[VX - r, VBASE]];
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI + (Math.PI * i) / 24;
    out.push([VX + r * Math.cos(a), VTOP + r * Math.sin(a)]);
  }
  out.push([VX + r, VBASE]);
  return out;
}
const V_OUT = path(villusLine(0));
const V_MID = path(villusLine(EPI / 2));
const V_IN = path(villusLine(EPI));
const CAP_L = VX - 55;
const CAP_R = VX + 55;
const CAPILLARY: Pt[] = [
  [CAP_L, 600], [CAP_L, VTOP], ...Array.from({ length: 13 }, (_, i): Pt => {
    const a = Math.PI + (Math.PI * i) / 12;
    return [VX + 55 * Math.cos(a), VTOP + 55 * Math.sin(a)];
  }), [CAP_R, VTOP], [CAP_R, 600],
];
const CAP_LINKS = [230, 320, 410, 495];
const LACTEAL = { x: VX, w: 22, top: 188 };

interface Particle {
  kind: Exclude<Load, "wszystko">;
  p: Path;
  phase: number;
  /** odległość (ułamek drogi), od której cząstka jest w naczyniu */
  inV: number;
  /** ułamek, od którego tłuszcz jest już kropelką */
  merge: number;
}
const PARTICLES: Particle[] = (() => {
  const r = seeded(7);
  const out: Particle[] = [];
  const kinds: [Particle["kind"], number][] = [
    ["glukoza", 8],
    ["aminokwasy", 8],
    ["tluszcze", 8],
    ["male", 9],
  ];
  let k = 0;
  for (const [kind, n] of kinds) {
    for (let i = 0; i < n; i++) {
      k++;
      const top = r() < 0.28;
      let pts: Pt[];
      const toLymph = kind === "tluszcze";
      if (top) {
        // wejście przez szczyt kosmka
        const a = Math.PI * (1.25 + r() * 0.5);
        const sx = VX + 30 + r() * 240;
        const sy = 18 + r() * 40;
        const e: Pt = [VX + VW * Math.cos(a), VTOP + VW * Math.sin(a)];
        const c: Pt = [VX + (VW - EPI + 4) * Math.cos(a), VTOP + (VW - EPI + 4) * Math.sin(a)];
        const v: Pt = toLymph ? [VX, LACTEAL.top + 4] : [VX + 55 * Math.cos(a), VTOP + 55 * Math.sin(a)];
        const down: Pt = toLymph ? [VX, 600] : [CAP_R, 600];
        pts = toLymph ? [[sx, sy], e, c, v, down] : [[sx, sy], e, c, v, [CAP_R, VTOP], down];
      } else {
        const y = 200 + r() * 320;
        const sx = 440 + r() * 180;
        const sy = clamp(y + (r() - 0.5) * 60, 200, 525);
        const e: Pt = [VX + VW, y];
        const c: Pt = [VX + VW - EPI + 4, y];
        const v: Pt = toLymph ? [VX + LACTEAL.w / 2, y] : [CAP_R, y];
        const down: Pt = toLymph ? [VX, 600] : [CAP_R, 600];
        pts = toLymph ? [[sx, sy], e, c, v, [VX, y], down] : [[sx, sy], e, c, v, down];
      }
      const p = path(pts);
      const inV = (p.L[3] ?? p.total) / p.total;
      const merge = (p.L[2] ?? 0) / p.total;
      out.push({ kind, p, phase: ((k * 0.618) % 1) * 0.999, inV, merge });
    }
  }
  return out;
})();
const FIBRES = [
  { x: 470, y: 250, rot: -20 },
  { x: 560, y: 390, rot: 30 },
  { x: 500, y: 500, rot: -8 },
];

/* ═════════════════════════ scena ═════════════════════════ */

export default function PodrozKesa() {
  const scene = useScene();
  const rawView = useSceneValue<string>("widok", "droga");
  const view: View = rawView === "nozyczki" || rawView === "kosmek" ? rawView : "droga";
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, MAX);
  const pokaz = useSceneValue<string>("pokaz", "trasa") === "podzial" ? "podzial" : "trasa";
  const rawLoad = useSceneValue<string>("ladunek", "wszystko");
  const load: Load = (["wszystko", "glukoza", "aminokwasy", "tluszcze", "male", "blonnik"] as const).includes(rawLoad as Load) ? (rawLoad as Load) : "wszystko";
  const anim = scene.motion > 0;
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = view === "droga" && aspect >= 1.3;

  /* ───── podróż: przycisk start / pauza / dalej ───── */
  const playing = useAutoplay("odtwarzaj", "etap", etap, { min: 0, max: MAX, inc: 1, ms: 3600 });
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const playRef = useRef(playing);
  playRef.current = playing;
  useEffect(() => {
    if (playRef.current) setValue.current("odtwarzaj", false);
  }, [scene.step]);
  const pressTrip = () => {
    if (!anim) {
      setValue.current("etap", etap >= MAX ? 0 : etap + 1);
      return;
    }
    if (playRef.current) {
      setValue.current("odtwarzaj", false);
      return;
    }
    setValue.current("odtwarzaj", true);
  };
  const tripLabel = !anim ? (etap >= MAX ? "Od nowa" : "Dalej") : playing ? "Pauza" : etap >= MAX ? "Od nowa" : etap > 0 ? "Dalej" : "Start";

  /* ───── czas od zmiany przystanku ───── */
  const { t, from } = useSince(etap, SINCE, anim);
  const prev = from;
  const stepFwd = etap === prev + 1;
  const moveDur = stepFwd ? MOVE[etap]! : 0.45;
  const mv = smooth(t / moveDur); // 0…1 przejazd
  const ta = Math.max(0, t - moveDur); // czas pracy na przystanku
  const settled = t >= SINCE;
  const dB = stepFwd ? lerp(ST_D[prev]!, ST_D[etap]!, mv) : ST_D[etap]!;
  const appear = stepFwd ? 1 : smooth(t / 0.45);

  if (view === "kosmek") return <Kosmek load={load} anim={anim} svgRef={ref} />;

  /* ═════════════ rysunek ciała (wspólny dla widoków „droga” i „nożyczki”) ═════════════ */
  const fig = view === "droga" ? { s: 0.78, ox: 164, oy: 6 } : { s: 0.5, ox: -20, oy: 40 };
  const M = (p: Pt): Pt => [fig.ox + fig.s * p[0], fig.oy + fig.s * p[1]];
  const TR = `translate(${fig.ox} ${fig.oy}) scale(${fig.s})`;
  const interactive = view === "droga";
  const cur = etap;

  const tube = (pts: Pt[], outer: number, inner: number, color: string, lit: boolean, key?: string) => (
    <g key={key}>
      {lit && <polyline points={ptsStr(pts)} fill="none" stroke={B.accent} strokeOpacity={0.55} strokeWidth={outer + 6} strokeLinejoin="round" strokeLinecap="round" />}
      <polyline points={ptsStr(pts)} fill="none" stroke={color} strokeOpacity={0.75} strokeWidth={outer} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={ptsStr(pts)} fill="none" stroke="#1a1424" strokeWidth={inner} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
  const P = (id: string, anchorFig: Pt, children: ReactElement | ReactElement[], key?: string) =>
    interactive ? (
      <SvgPart key={key ?? id} id={id} anchor={M(anchorFig)}>
        <g transform={TR}>{children}</g>
      </SvgPart>
    ) : (
      <g key={key ?? id} transform={TR} pointerEvents="none">
        {children}
      </g>
    );

  const glandDash = pokaz === "podzial" && view === "droga";
  const glandStroke = glandDash ? { stroke: B.text, strokeWidth: 2.5, strokeDasharray: "6 5" } : {};

  // nagłośnia: zamknięta, gdy kęs przechodzi przez gardło
  const throatClose = (() => {
    const d0 = ST_D[1]! + 20;
    const d1 = ST_D[2]! + 40;
    if (dB < d0 - 25 || dB > d1 + 25) return 0;
    if (dB < d0) return smooth((dB - (d0 - 25)) / 25);
    if (dB > d1) return 1 - smooth((dB - d1) / 25);
    return 1;
  })();
  const epiAng = lerp(-100, -8, throatClose);
  const showInset = view === "droga" && (cur === 2 || scene.active === "naglosnia" || scene.focus === "naglosnia");

  // ślina, żółć, sok trzustkowy – kropelki płyną przewodami po dojechaniu na przystanek
  const flow = (pts: Pt[], color: string, n: number, dur: number, key: string, r = 3.6, freeze = dur * 0.72) => {
    const p = path(pts);
    const out: ReactElement[] = [];
    // w spoczynku – nieruchoma „klatka” z kropelkami w przewodzie (krok przewodnika ma co pokazać)
    const tt = settled ? freeze : ta;
    for (let i = 0; i < n; i++) {
      const u = (tt - i * (dur / n)) / dur;
      if (u <= 0 || u >= 1) continue;
      const [x, y] = atDist(p, u * p.total);
      out.push(<circle key={`${key}${i}`} cx={x} cy={y} r={r} fill={color} opacity={u > 0.85 ? (1 - u) / 0.15 : 1} />);
    }
    return out;
  };
  const working = !settled && ta > 0 && ta < ACT + 0.6;
  const fxOn = working || settled;

  // kęs
  const [bx, by] = atDist(ROUTE, dB);
  const chew = cur === 1 && working ? 1 + 0.12 * Math.sin(ta * 10) : 1;
  const stage = dB < ST_D[4]! ? 0 : dB < ST_D[7]! - 120 ? 1 : 2;
  const colonU = clamp((dB - (ST_D[7]! - 380)) / 380, 0, 1);
  const bolusR = (stage === 0 ? 11 : stage === 1 ? 10 : lerp(10, 7, colonU)) * chew * (view === "nozyczki" ? 1.5 : 1);
  const bolusCol = stage === 0 ? K.kes : stage === 1 ? "#dcc59f" : mix("#dcc59f", "#8a6648", colonU);
  // fala skurczu za kęsem
  const where = inTube(dB);
  const moving = stepFwd && t < moveDur;
  const pinches: ReactElement[] = [];
  if (where && (moving || cur === 3)) {
    const w = where === "eso" ? 9 : dB > ST_D[6]! + 40 ? 13 : 7;
    for (const [k, off] of [
      [0, 17],
      [1, 32],
    ] as const) {
      const [px, py] = atDist(ROUTE, dB - off);
      pinches.push(<circle key={`pin${k}`} cx={px} cy={py} r={w} fill={K.sciana} opacity={k === 0 ? 0.95 : 0.5} />);
    }
  }
  // wchłanianie: kropki wychodzą przez ścianę jelita
  const leaks: ReactElement[] = [];
  const leakOn = (cur === 6 || cur === 7) && (stepFwd || settled) && view === "droga";
  if (leakOn) {
    const rnd = seeded(cur * 13);
    const span = ST_D[cur]! - ST_D[cur - 1]!;
    const n = cur === 6 ? 16 : 12;
    for (let i = 0; i < n; i++) {
      const dd = ST_D[cur - 1]! + span * ((i + 0.5) / n);
      const birth = (dd - ST_D[cur - 1]!) / span; // kiedy kęs tu był (ułamek przejazdu)
      const age = settled ? 0.7 + (i % 3) * 0.2 : (mv - birth) * moveDur + Math.max(0, ta);
      if (age <= 0 || age > 2.2) continue;
      const [x, y] = atDist(ROUTE, dd);
      const [dx, dy] = dirAt(ROUTE, dd);
      const side = rnd() < 0.5 ? -1 : 1;
      const dist = 8 + 22 * smooth(age / 1.2);
      const col = cur === 7 ? K.woda : [K.wegle, K.bialka, K.tluszcze, K.woda][i % 4]!;
      leaks.push(<circle key={`lk${i}`} cx={x - dy * side * dist} cy={y + dx * side * dist} r={3.2} fill={col} opacity={1 - smooth((age - 1.2) / 1)} />);
    }
  }
  // żołądek miesza
  const churn = cur === 4 && working ? Math.sin(ta * 7) * 0.025 * (1 - ta / (ACT + 0.6)) : 0;

  const lit = (i: number) => (view === "nozyczki" || pokaz === "trasa") && cur === i;

  const body = (
    <>
      {/* sylwetka */}
      <g transform={TR} pointerEvents="none">
        <path d={TORSO} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={2.5} />
        <path d={HEAD} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={2.5} />
        {/* tchawica (nie należy do układu pokarmowego) */}
        <polyline points="188,176 188,300" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={13} strokeLinecap="round" />
        <polyline points="188,176 188,300" fill="none" stroke="#14121e" strokeWidth={7} strokeLinecap="round" />
      </g>

      {/* gruczoły – pod przewodem */}
      {P(
        "watroba",
        [110, 352],
        <>
          <path d={LIVER} fill="#7d4652" fillOpacity={0.75} stroke="#b06a78" strokeWidth={2} {...glandStroke} />
          <polyline points={ptsStr(D_HEPATIC)} fill="none" stroke={K.zolc} strokeWidth={3.5} strokeLinecap="round" />
        </>,
      )}
      {P(
        "trzustka",
        [312, 476],
        <>
          <path d={PANCREAS} fill="#c9a46c" fillOpacity={0.6} stroke="#d9b880" strokeWidth={2} {...glandStroke} />
          <polyline points={ptsStr(D_PANC)} fill="none" stroke={K.enzym} strokeOpacity={0.75} strokeWidth={2.6} strokeLinejoin="round" />
        </>,
      )}
      {P(
        "pecherzyk",
        [150, 434],
        <>
          <ellipse cx={166} cy={426} rx={10} ry={15} transform="rotate(-25 166 426)" fill={K.zolc} fillOpacity={0.65} stroke="#b4cf7c" strokeWidth={1.5} {...glandStroke} />
          <polyline points={ptsStr(D_BILE)} fill="none" stroke={K.zolc} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
        </>,
      )}
      {P(
        "slinianki",
        [244, 100],
        <>
          {D_SALIVA.map((d, i) => (
            <polyline key={i} points={ptsStr(d)} fill="none" stroke="#d9b880" strokeOpacity={0.8} strokeWidth={2} strokeLinecap="round" />
          ))}
          <ellipse cx={242} cy={112} rx={12} ry={19} fill="#c9a46c" fillOpacity={0.65} stroke="#d9b880" strokeWidth={1.5} {...glandStroke} />
          <ellipse cx={190} cy={162} rx={15} ry={9} fill="#c9a46c" fillOpacity={0.65} stroke="#d9b880" strokeWidth={1.5} {...glandStroke} />
          <ellipse cx={158} cy={155} rx={11} ry={5.5} fill="#c9a46c" fillOpacity={0.65} stroke="#d9b880" strokeWidth={1.5} {...glandStroke} />
        </>,
      )}

      {/* przewód pokarmowy */}
      {P(
        "jama-ustna",
        [140, 112],
        <>
          {lit(1) && <ellipse cx={164} cy={126} rx={44} ry={17} fill="none" stroke={B.accent} strokeOpacity={0.6} strokeWidth={5} />}
          <ellipse cx={164} cy={125} rx={39} ry={12} fill="#3a2430" stroke={K.sciana} strokeOpacity={0.7} strokeWidth={2} />
          <path d={TONGUE} fill="#b5707c" fillOpacity={0.55} />
          <rect x={127} y={111} width={8} height={6} rx={1.5} fill="#ece7f4" />
          <rect x={127} y={130} width={8} height={6} rx={1.5} fill="#ece7f4" />
        </>,
      )}
      {P("gardlo", [222, 150], tube(T_PHARYNX, 19, 10, K.sciana, lit(2)))}
      {P("przelyk", [224, 262], tube(T_ESO, 16, 8, K.sciana, lit(3)))}
      {P(
        "zoladek",
        [326, 398],
        <g transform={`translate(285 400) scale(${1 + churn} ${1 - churn}) translate(-285 -400)`}>
          {lit(4) && <path d={STOMACH} fill="none" stroke={B.accent} strokeOpacity={0.55} strokeWidth={8} strokeLinejoin="round" />}
          <path d={STOMACH} fill="rgba(201,133,143,0.2)" stroke="#e8dff0" strokeOpacity={0.16} strokeWidth={9} strokeLinejoin="round" />
          <path d={STOMACH} fill="none" stroke={K.sciana} strokeOpacity={0.85} strokeWidth={3} strokeLinejoin="round" />
        </g>,
      )}
      {P("jelito-cienkie", [290, 600], tube(T_SMALL, 13, 6, K.sciana, lit(6)))}
      {P("dwunastnica", [168, 500], tube(T_DUO, 16, 8, K.sciana, lit(5)))}
      {P(
        "jelito-grube",
        [98, 600],
        <>
          {tube(T_COLON, 26, 15, K.sciana, lit(7))}
          {BACT.map((b, i) => (
            <Bacterium key={i} x={b.x} y={b.y} len={8} rot={b.rot} opacity={0.75} />
          ))}
        </>,
      )}
      {P(
        "odbyt",
        [204, 716],
        <>
          {tube(T_RECTUM, 18, 9, K.sciana, false)}
          <ellipse cx={204} cy={716} rx={9} ry={4} fill="none" stroke={K.sciana} strokeWidth={3} />
        </>,
      )}

      {/* nagłośnia w małej skali (powiększenie – w lupie) */}
      {!showInset &&
        P(
          "naglosnia",
          [176, 170],
          <line x1={182} y1={172} x2={182 + 15 * Math.cos((epiAng * Math.PI) / 180)} y2={172 + 15 * Math.sin((epiAng * Math.PI) / 180)} stroke="#e7b6c0" strokeWidth={4} strokeLinecap="round" />,
        )}

      {/* soki */}
      <g transform={TR} pointerEvents="none">
        {cur === 1 && fxOn && D_SALIVA.flatMap((d, i) => flow(d, K.enzym, 3, 1.6, `sl${i}`, 3, 1.25))}
        {cur === 5 && fxOn && (
          <>
            {flow(D_BILE, K.zolc, 5, 2.2, "zo", 4)}
            {flow(D_PANC, K.enzym, 5, 2.2, "tr", 3.6)}
          </>
        )}
        {cur === 4 &&
          fxOn &&
          [
            [262, 344],
            [326, 380],
            [318, 440],
            [262, 462],
          ].map(([x, y], i) => {
            const u = settled ? 0.3 : clamp((ta - i * 0.3) / 1.4, 0, 1);
            if (u <= 0 || u >= 1) return null;
            return <circle key={`gs${i}`} cx={lerp(x!, 300, u * 0.6)} cy={lerp(y!, 410, u * 0.6)} r={3.4} fill={K.enzym} opacity={settled ? 0.85 : 1 - u} />;
          })}
        {pinches}
        {leaks}
        {/* kęs */}
        <g opacity={appear}>
          <circle cx={bx} cy={by} r={bolusR + 3} fill="#000" opacity={0.25} />
          <circle cx={bx} cy={by} r={bolusR} fill={bolusCol} stroke="#6b5040" strokeWidth={1.5} />
          {stage === 0 && (
            <>
              <circle cx={bx - 3} cy={by - 2} r={2.4} fill="#e26b5a" opacity={0.9} />
              <circle cx={bx + 3} cy={by + 3} r={2.2} fill="#f0d070" opacity={0.9} />
            </>
          )}
        </g>
      </g>
      {interactive && (
        <SvgPart id="kes" anchor={[M([bx, by])[0] - 20, M([bx, by])[1] - 18]}>
          <circle cx={M([bx, by])[0]} cy={M([bx, by])[1]} r={Math.max(12, bolusR * fig.s + 6)} fill="transparent" />
        </SvgPart>
      )}
    </>
  );

  if (view === "nozyczki") return <Nozyczki svgRef={ref} body={body} etap={etap} prev={prev} stepFwd={stepFwd} t={t} moveDur={moveDur} settled={settled} anim={anim} tripLabel={tripLabel} pressTrip={pressTrip} M={M} />;

  /* ═════════════ widok „droga” ═════════════ */
  const fs = 24;
  const fsS = 23;
  const label = (lx: number, ly: number, lines: string[], anchor: "start" | "end", target: Pt, i: number | null, key: string) => {
    const on = i !== null && lit(i);
    const color = on ? B.accent : B.text;
    const edge = anchor === "end" ? lx + 6 : lx - 6;
    return (
      <g key={key} pointerEvents="none">
        <line x1={edge} y1={ly - 8} x2={target[0]} y2={target[1]} stroke={on ? B.accent : B.muted} strokeOpacity={on ? 0.8 : 0.4} strokeWidth={1.5} />
        <circle cx={target[0]} cy={target[1]} r={3} fill={on ? B.accent : B.muted} opacity={on ? 1 : 0.6} />
        {lines.map((s, k) => (
          <Txt key={k} x={lx} y={ly + k * (fs + 2)} s={s} size={fs} color={color} anchor={anchor} weight={on ? 700 : 500} />
        ))}
      </g>
    );
  };
  const LX = 200;
  const RX = 440;
  const labels = [
    label(LX, 92, ["jama ustna"], "end", M([126, 122]), 1, "l-usta"),
    label(LX, 292, ["wątroba"], "end", M([100, 360]), null, "l-wat"),
    label(LX, 340, ["pęcherzyk", "żółciowy"], "end", M([160, 430]), null, "l-pech"),
    label(LX, 418, ["dwunastnica"], "end", M([172, 494]), 5, "l-dwu"),
    label(LX, 486, ["jelito", "grube"], "end", M([98, 596]), 7, "l-gru"),
    ...(showInset
      ? []
      : [label(RX, 84, ["ślinianki"], "start", M([248, 104]), null, "l-sli"), label(RX, 136, ["gardło"], "start", M([214, 158]), 2, "l-gar")]),
    label(RX, 284, ["przełyk"], "start", M([214, 296]), 3, "l-prz"),
    label(RX, 330, ["żołądek"], "start", M([328, 392]), 4, "l-zol"),
    label(RX, 390, ["trzustka"], "start", M([318, 474]), null, "l-trz"),
    label(RX, 452, ["jelito", "cienkie"], "start", M([292, 596]), 6, "l-cie"),
    label(RX, 568, ["odbyt"], "start", M([206, 714]), null, "l-odb"),
  ];

  // lupa: gardło i nagłośnia (przekrój z boku; przód – po lewej, jak twarz na rysunku)
  const IX = 452;
  const IY = 16;
  const closeI = cur === 2 ? throatClose : 0.15;
  const inset = (() => {
    if (!showInset) return null;
    const X = (x: number) => IX + x;
    const Y = (y: number) => IY + y;
    const ip = path([
      [X(96), Y(14)],
      [X(110), Y(70)],
      [X(117), Y(118)],
      [X(117), Y(176)],
    ]);
    // kęs w lupie: w drodze z jamy ustnej do gardła i na przystanku „gardło”
    const u = cur === 2 ? (stepFwd ? 0.74 * mv : 0.74) : -1;
    const [ix, iy] = atDist(ip, clamp(u, 0, 1) * ip.total);
    return (
      <g pointerEvents="none">
        <line x1={M([214, 150])[0]} y1={M([214, 150])[1]} x2={IX} y2={Y(110)} stroke={B.muted} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 4" />
        <rect x={IX} y={IY} width={180} height={230} rx={18} fill="#100e1c" stroke={B.line} strokeWidth={2} />
        <clipPath id="pk-inset">
          <rect x={IX + 1} y={IY + 1} width={178} height={196} rx={17} />
        </clipPath>
        <g clipPath="url(#pk-inset)">
          {/* jama gardła */}
          <path d={`M${X(56)},${Y(0)} L${X(150)},${Y(0)} C${X(148)},${Y(50)} ${X(142)},${Y(92)} ${X(134)},${Y(118)} L${X(50)},${Y(118)} Z`} fill="rgba(255,255,255,0.045)" />
          {/* nasada języka */}
          <path d={`M${X(0)},${Y(46)} C${X(34)},${Y(40)} ${X(56)},${Y(60)} ${X(56)},${Y(86)} C${X(56)},${Y(104)} ${X(48)},${Y(114)} ${X(38)},${Y(118)} L${X(0)},${Y(124)} Z`} fill="#b5707c" fillOpacity={0.6} />
          {/* krtań i tchawica – droga powietrza */}
          <rect x={X(50)} y={Y(120)} width={34} height={90} fill="rgba(111,205,230,0.08)" stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
          {[146, 166, 186].map((y) => (
            <line key={y} x1={X(52)} x2={X(82)} y1={Y(y)} y2={Y(y)} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
          ))}
          {/* przełyk – droga pokarmu */}
          <rect x={X(100)} y={Y(120)} width={34} height={90} fill="#1a1424" stroke={K.sciana} strokeOpacity={0.9} strokeWidth={3} />
          {/* tylna ściana gardła */}
          <path d={`M${X(150)},${Y(0)} C${X(148)},${Y(50)} ${X(142)},${Y(92)} ${X(134)},${Y(118)} L${X(134)},${Y(210)}`} fill="none" stroke={K.sciana} strokeOpacity={0.9} strokeWidth={4} />
          {/* powietrze do krtani – tylko gdy nagłośnia otwarta */}
          {closeI < 0.5 && (
            <path d={`M${X(67)},${Y(30)} L${X(67)},${Y(178)} M${X(59)},${Y(168)} L${X(67)},${Y(180)} L${X(75)},${Y(168)}`} fill="none" stroke={B.cyan} strokeOpacity={0.75} strokeWidth={2.5} strokeLinecap="round" />
          )}
          {/* kęs */}
          {u >= 0 && <circle cx={ix} cy={iy} r={14} fill={K.kes} stroke="#6b5040" strokeWidth={1.5} />}
        </g>
        <Txt x={X(48)} y={Y(220)} s="krtań" size={fsS} anchor="middle" color={B.cyan} />
        <Txt x={X(132)} y={Y(220)} s="przełyk" size={fsS} anchor="middle" color={K.sciana} />
      </g>
    );
  })();
  const epiInset = showInset
    ? (() => {
        const ang = (lerp(-82, 14, closeI) * Math.PI) / 180;
        const hx = IX + 50;
        const hy = IY + 121;
        const tx = hx + 40 * Math.cos(ang);
        const ty = hy + 40 * Math.sin(ang);
        return (
          <SvgPart id="naglosnia" anchor={[IX + 24, IY + 72]}>
            <line x1={hx} y1={hy} x2={tx} y2={ty} stroke="#f0c2cc" strokeWidth={9} strokeLinecap="round" />
            <line x1={IX + 40} y1={IY + 40} x2={(hx + tx) / 2} y2={(hy + ty) / 2} stroke={B.accent} strokeOpacity={0.6} strokeWidth={1.5} pointerEvents="none" />
            <Txt x={IX + 12} y={IY + 32} s="nagłośnia" size={fsS} color={B.accent} weight={700} />
          </SvgPart>
        );
      })()
    : null;

  // pasek u dołu (wąski układ) albo panel z prawej (szeroki)
  const info = wide ? (
    <g>
      <Txt x={664} y={46} s={cur === 0 ? "start" : `przystanek ${cur} z ${MAX}`} size={fsS} color={B.muted} />
      <Txt x={664} y={86} s={pokaz === "podzial" ? "dwa zespoły" : ST_NAME[cur]!} size={32} color={B.text} weight={700} />
      {pokaz === "podzial" ? (
        <>
          <rect x={666} y={118} width={34} height={14} rx={7} fill={K.sciana} fillOpacity={0.75} />
          <Txt x={710} y={132} s="przewód pokarmowy" size={fsS} color={B.text} />
          <Txt x={710} y={158} s="tędy przechodzi kęs" size={fsS} color={B.muted} />
          <rect x={666} y={180} width={34} height={20} rx={8} fill="#c9a46c" fillOpacity={0.6} stroke={B.text} strokeDasharray="6 5" strokeWidth={2} />
          <Txt x={710} y={196} s="gruczoły trawienne" size={fsS} color={B.text} />
          <Txt x={710} y={222} s="kęs tu nie wchodzi" size={fsS} color={B.muted} />
        </>
      ) : (
        ST_NOTE[cur]!.map((s, i) => <Txt key={i} x={664} y={126 + i * 30} s={`· ${s}`} size={fsS} color={B.muted} />)
      )}
      {ST_NAME.map((n, i) => (
        <g key={n}>
          <circle cx={674} cy={270 + i * 32} r={i === cur ? 8 : 5} fill={i === cur ? B.accent : i < cur ? B.muted : "none"} stroke={i === cur ? B.accent : B.muted} strokeWidth={1.5} />
          {i < MAX && <line x1={674} y1={278 + i * 32} x2={674} y2={294 + i * 32} stroke={B.line} strokeWidth={2} />}
          <Txt x={694} y={277 + i * 32} s={n} size={fsS} color={i === cur ? B.accent : i < cur ? B.muted : B.dim} weight={i === cur ? 700 : 400} />
        </g>
      ))}
      <SvgButton x={664} y={540} w={300} h={64} label={tripLabel} onClick={pressTrip} fs={26} />
    </g>
  ) : (
    <g>
      {pokaz === "podzial" ? (
        <>
          <rect x={16} y={588} width={34} height={14} rx={7} fill={K.sciana} fillOpacity={0.75} />
          <Txt x={60} y={603} s="przewód pokarmowy" size={fsS} color={B.text} />
          <rect x={16} y={622} width={34} height={20} rx={8} fill="#c9a46c" fillOpacity={0.6} stroke={B.text} strokeDasharray="6 5" strokeWidth={2} />
          <Txt x={60} y={640} s="gruczoły trawienne" size={fsS} color={B.text} />
        </>
      ) : (
        <>
          <Txt x={16} y={606} s={cur === 0 ? "start" : `przystanek ${cur} z ${MAX}`} size={fsS} color={B.muted} />
          <Txt x={16} y={640} s={ST_NAME[cur]!} size={27} color={B.accent} weight={700} />
        </>
      )}
      <SvgButton x={420} y={580} w={208} h={72} label={tripLabel} onClick={pressTrip} fs={27} />
    </g>
  );

  return (
    <SvgStage
      ref={ref}
      viewBox={wide ? "0 0 1000 640" : "0 0 640 660"}
      role="img"
      aria-label={`Przewód pokarmowy człowieka. Kęs kanapki: ${ST_NAME[cur]} (przystanek ${cur} z ${MAX}).`}
    >
      {body}
      {labels}
      {inset}
      {epiInset}
      {info}
    </SvgStage>
  );
}

/* ═════════════════════════ widok „nożyczki” ═════════════════════════ */

function Nozyczki({
  svgRef,
  body,
  etap,
  prev,
  stepFwd,
  t,
  moveDur,
  settled,
  anim,
  tripLabel,
  pressTrip,
  M,
}: {
  svgRef: RefObject<SVGSVGElement | null>;
  body: ReactElement;
  etap: number;
  prev: number;
  stepFwd: boolean;
  t: number;
  moveDur: number;
  settled: boolean;
  anim: boolean;
  tripLabel: string;
  pressTrip: () => void;
  M: (p: Pt) => Pt;
}) {
  const fs = 24;
  const fsS = 22;
  const X0 = 172;
  const X1 = 632;
  const RH = 112;
  const Y0 = 8;
  // postęp cięcia i wchłaniania po dojechaniu (bez ruchu: od razu stan końcowy)
  const pc = settled || !anim ? 1 : smooth((t - moveDur * 0.7) / 1.3);
  const pa = settled || !anim ? 1 : smooth((t - moveDur * 0.7 - 1.3) / 1.1);
  const fromS = stepFwd ? prev : etap;
  const tags = TAGS[etap] ?? {};

  const SP = 30;
  const GAP = 14;
  const R = 12;
  const unitX = (pieces: number[], i: number) => {
    let acc = 0;
    let cuts = 0;
    for (const n of pieces) {
      if (i < acc + n) break;
      acc += n;
      cuts++;
    }
    return X0 + 18 + i * SP + cuts * GAP;
  };
  const cutsX = (pieces: number[]) => {
    const out: number[] = [];
    let acc = 0;
    for (let k = 0; k < pieces.length - 1; k++) {
      acc += pieces[k]!;
      out.push(unitX(pieces, acc) - (SP + GAP) / 2 + 0);
    }
    return out;
  };
  const isCut = (pieces: number[], acc: number) => {
    let a = 0;
    for (const n of pieces) {
      a += n;
      if (a === acc) return true;
    }
    return false;
  };

  const OUT = 40;
  const outArrow = (y: number, color: string, op: number, text: string) =>
    op > 0.01 ? (
      <g opacity={op} pointerEvents="none">
        <line x1={X1 - 58} y1={y} x2={X1 - 14} y2={y} stroke={color} strokeWidth={3} />
        <path d={`M${X1 - 22},${y - 8} L${X1 - 10},${y} L${X1 - 22},${y + 8}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
        <title>{text}</title>
      </g>
    ) : null;

  const chain = (row: RowId, data: Chain[], y: number, color: string, folded: boolean) => {
    const A = data[fromS]!;
    const Bc = data[etap]!;
    if (A.gone && Bc.gone) return <Txt x={X0 + 18} y={y + 8} s="—" size={fs} color={B.dim} />;
    const out: ReactElement[] = [];
    // przesunięcie „w stronę krwi”: na przystanku z wchłanianiem cegiełki odsuwają się po cięciu
    const shift = lerp(A.out ? 1 : 0, Bc.out ? 1 : 0, Bc.out && !A.out ? pa : pc);
    const fade = Bc.gone && !A.gone ? 1 - pc : 1;
    for (let i = 0; i < 8; i++) {
      const xa = unitX(A.pieces, i);
      const xb = unitX(Bc.pieces, i);
      const x = lerp(xa, xb, pc) + OUT * shift;
      const fa = folded && A.pieces.length === 1 ? 9 * Math.sin(i * 1.3) : 0;
      const fb = folded && Bc.pieces.length === 1 ? 9 * Math.sin(i * 1.3) : 0;
      const yy = y + lerp(fa, fb, pc);
      const op = fade * (1 - 0.35 * shift);
      if (op <= 0.01) continue;
      out.push(row === "skrobia" ? <Hex key={i} x={x} y={yy} r={R} color={color} opacity={op} /> : <Bead key={i} x={x} y={yy} r={R - 2} color={color} opacity={op} />);
      // wiązania między jednostkami jednego kawałka
      if (i < 7 && !isCut(Bc.pieces, i + 1)) {
        const x2 = lerp(unitX(A.pieces, i + 1), unitX(Bc.pieces, i + 1), pc) + OUT * shift;
        const yy2 = y + lerp(folded && A.pieces.length === 1 ? 9 * Math.sin((i + 1) * 1.3) : 0, folded && Bc.pieces.length === 1 ? 9 * Math.sin((i + 1) * 1.3) : 0, pc);
        out.unshift(<line key={`b${i}`} x1={x} y1={yy} x2={x2} y2={yy2} stroke={color} strokeOpacity={0.6 * op} strokeWidth={4} />);
      }
    }
    // nożyczki tam, gdzie powstały nowe cięcia
    const fresh = cutsX(Bc.pieces).filter((_, k) => {
      let acc = 0;
      for (let j = 0; j <= k; j++) acc += Bc.pieces[j]!;
      return !isCut(A.pieces, acc);
    });
    if (stepFwd && !settled && pc < 1)
      for (const [k, cx] of fresh.entries()) {
        out.push(<Scissors key={`s${k}`} x={cx} y={y - 4} size={16} open={1 - pc} opacity={Math.min(1, (1 - pc) * 3)} />);
      }
    const arrowOp = Bc.out ? (A.out ? 1 : pa) : A.out && !Bc.gone ? 1 - pc : 0;
    return (
      <g>
        {out}
        {outArrow(y, K.krew, arrowOp, "krew")}
      </g>
    );
  };

  const fat = (y: number) => {
    const a = FAT[fromS]!;
    const b = FAT[etap]!;
    const rnd = seeded(5);
    const drops = Array.from({ length: 7 }, (_, i) => ({ x: X0 + 30 + i * 46 + rnd() * 10, y: y + (rnd() - 0.5) * 14, r: 8 + rnd() * 3 }));
    const draw = (s: FatState, op: number, key: string, leave = 0) => {
      if (op <= 0.01 || s === "brak") return null;
      if (s === "kropla") return <Drop key={key} x={X0 + 60} y={y} r={20} opacity={op} />;
      if (s === "kropelki") return <g key={key}>{drops.map((d, i) => <Drop key={i} x={d.x} y={d.y} r={d.r} opacity={op} />)}</g>;
      return (
        <g key={key} opacity={op * (1 - 0.35 * leave)} transform={`translate(${OUT * leave} 0)`}>
          {drops.map((d, i) =>
            i % 3 === 2 ? (
              <path key={i} d={`M${d.x - 6},${d.y + 5} L${d.x},${d.y - 6} L${d.x + 6},${d.y + 5} Z`} fill={K.tluszcze} fillOpacity={0.85} stroke="rgba(0,0,0,0.3)" />
            ) : (
              <polyline key={i} points={`${d.x - 12},${d.y + 4} ${d.x - 6},${d.y - 4} ${d.x},${d.y + 4} ${d.x + 6},${d.y - 4} ${d.x + 12},${d.y + 4}`} fill="none" stroke={K.tluszcze} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
            ),
          )}
        </g>
      );
    };
    if (a === b)
      return (
        <>
          {draw(b, 1, "f", b === "czastki" ? 1 : 0)}
          {b === "czastki" && outArrow(y, K.limfa, 1, "limfa")}
        </>
      );
    if (b === "czastki")
      return (
        <>
          {draw(a, 1 - pc, "fa")}
          {draw(b, pc, "fb", pa)}
          {outArrow(y, K.limfa, pa, "limfa")}
        </>
      );
    if (b === "brak")
      return a === "czastki" ? (
        <>
          {draw(a, 1 - pc, "fa", 1)}
          {outArrow(y, K.limfa, 1 - pc, "limfa")}
        </>
      ) : (
        <Txt x={X0 + 18} y={y + 8} s="—" size={fs} color={B.dim} />
      );
    // kropla → kropelki: rozpryskuje się od środka
    if (a === "kropla" && b === "kropelki")
      return (
        <>
          <Drop x={X0 + 60} y={y} r={20 * (1 - pc)} opacity={1 - pc} />
          {drops.map((d, i) => (
            <Drop key={i} x={lerp(X0 + 60, d.x, pc)} y={lerp(y, d.y, pc)} r={d.r * (0.4 + 0.6 * pc)} opacity={pc} />
          ))}
        </>
      );
    return draw(b, 1, "f");
  };

  const fibre = (y: number) => {
    const broken = etap === 7;
    const segs = broken ? [[0, 3], [4, 7], [8, 11]] : [[0, 11]];
    const pr = etap === 7 && fromS !== 7 ? pc : 1;
    return (
      <g>
        {segs.map(([a, b], k) => {
          const pts: string[] = [];
          for (let i = a!; i <= b!; i++) pts.push(`${X0 + 18 + i * 30 + (broken ? k * 14 * pr : 0)},${y + (i % 2 ? -8 : 8)}`);
          return <polyline key={k} points={pts.join(" ")} fill="none" stroke={K.blonnik} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={broken ? 1 - 0.35 * pr : 1} />;
        })}
        {broken && (
          <g opacity={pr}>
            <Bacterium x={X0 + 128} y={y - 18} len={18} rot={-20} />
            <Bacterium x={X0 + 262} y={y + 16} len={18} rot={25} />
            <Bacterium x={X0 + 372} y={y - 14} len={18} rot={-10} />
            <circle cx={X0 + 150} cy={y + 18} r={5} fill={K.woda} />
            <circle cx={X0 + 290} cy={y - 18} r={5} fill={K.woda} />
            <Txt x={X1 - 30} y={y + 8} s="K, B" size={fsS} color={K.woda} weight={700} anchor="end" />
          </g>
        )}
        {!broken && <Scissors x={X0 + 400} y={y + 8} size={15} color={B.dim} open={0.6} />}
        {!broken && <line x1={X0 + 388} y1={y - 8} x2={X0 + 414} y2={y + 18} stroke={B.dim} strokeWidth={2.5} />}
      </g>
    );
  };

  const small = (y: number) => {
    const rnd = seeded(11);
    const gA = SMALL_GONE[fromS]!;
    const gB = SMALL_GONE[etap]!;
    return (
      <g>
        {Array.from({ length: 10 }, (_, i) => {
          const x = X0 + 22 + i * 38 + rnd() * 10;
          const yy = y + (rnd() - 0.5) * 22;
          let dx = 0;
          let op = 1;
          if (i < gA) return null;
          if (i < gB) {
            dx = 60 * pa;
            op = 1 - pa;
          }
          if (op <= 0.01) return null;
          return <circle key={i} cx={x + dx} cy={yy} r={i % 3 === 0 ? 6 : 4.5} fill={K.woda} opacity={op} />;
        })}
      </g>
    );
  };

  const tagEl = (row: RowId, y: number) => {
    const tg = tags[row];
    if (!tg) return null;
    const col = tg.kind === "enzym" ? K.enzym : tg.kind === "zolc" ? K.zolc : tg.kind === "bakterie" ? K.bakterie : K.krew;
    const w = tg.label.length * fsS * 0.56;
    return (
      <g pointerEvents="none">
        {tg.kind === "enzym" && <Scissors x={X1 - w - 18} y={y - 2} size={17} open={0.9} />}
        {tg.kind === "zolc" && <Drop x={X1 - w - 16} y={y - 7} r={7} color={K.zolc} />}
        {tg.kind === "bakterie" && <Bacterium x={X1 - w - 18} y={y - 7} len={18} rot={0} />}
        {tg.kind === "krew" && <Txt x={X1 - w - 8} y={y} s="→" size={fsS} color={col} anchor="end" weight={700} />}
        <Txt x={X1} y={y} s={tg.label} size={fsS} color={col} anchor="end" weight={700} />
      </g>
    );
  };

  const rows = ROWS.map((r, k) => {
    const y = Y0 + k * RH;
    const st = status(r.id, etap);
    const my = y + 57;
    return (
      <SvgPart key={r.id} id={r.id} anchor={[X0 - 4, y + 22]}>
        <rect x={X0 - 10} y={y} width={X1 - X0 + 16} height={RH - 8} rx={14} fill={B.panel} stroke={B.line} />
        <Txt x={X0 + 14} y={y + 27} s={r.name} size={fs} color={r.color} weight={700} />
        {tagEl(r.id, y + 27)}
        {r.id === "skrobia" && chain("skrobia", STARCH, my, K.wegle, false)}
        {r.id === "bialka" && chain("bialka", PROTEIN, my, K.bialka, true)}
        {r.id === "tluszcze" && fat(my)}
        {r.id === "blonnik" && fibre(my)}
        {r.id === "male-czasteczki" && small(my)}
        <Txt x={X0 + 14} y={y + RH - 15} s={st.text} size={fsS} color={st.lit ? (r.id === "tluszcze" && etap === 6 ? K.limfa : B.text) : B.muted} />
      </SvgPart>
    );
  });

  const JUICE: string[][] = [
    ["jeszcze bez", "trawienia"],
    ["ślina"],
    ["bez enzymów"],
    ["bez enzymów"],
    ["sok żołądkowy"],
    ["żółć +", "sok trzustkowy"],
    ["enzymy,", "wchłanianie"],
    ["bakterie,", "odzyskiwanie", "wody"],
  ];

  const [mx0, my0] = M([60, 0]);
  return (
    <SvgStage ref={svgRef} viewBox="0 0 640 660" role="img" aria-label={`Trawienie w kęsie. ${ST_NAME[etap]} (przystanek ${etap} z ${MAX}).`}>
      <SvgPart id="mapa" anchor={[mx0 + 10, my0 + 30]}>
        <rect x={4} y={4} width={156} height={404} rx={14} fill="transparent" />
        {body}
      </SvgPart>
      <Txt x={12} y={440} s={ST_NAME[etap]!.split(" ")[0]!} size={fs} color={B.accent} weight={700} />
      {ST_NAME[etap]!.includes(" ") && <Txt x={12} y={466} s={ST_NAME[etap]!.split(" ").slice(1).join(" ")} size={fs} color={B.accent} weight={700} />}
      {JUICE[etap]!.map((line, i) => (
        <Txt key={i} x={12} y={506 + i * 24} s={line} size={fsS} color={B.muted} />
      ))}
      {rows}
      <Txt x={16} y={612} s={etap === 0 ? "start" : `przystanek ${etap} z ${MAX}`} size={fsS} color={B.muted} />
      <Txt x={16} y={642} s="limonkowe nożyczki = enzym" size={fsS} color={K.enzym} />
      <SvgButton x={420} y={580} w={208} h={72} label={tripLabel} onClick={pressTrip} fs={27} />
    </SvgStage>
  );
}

/* ═════════════════════════ widok „kosmek” ═════════════════════════ */

function Kosmek({ load, anim, svgRef }: { load: Load; anim: boolean; svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  // ile sekund już odtworzono (bez pauz) i od której chwili zegara trwa bieżący odcinek
  const played = useRef(0);
  const from = useRef(0);
  // zmiana kroku zatrzymuje odtwarzanie
  useEffect(() => {
    setPlaying(false);
    setStarted(false);
    played.current = 0;
  }, [scene.step]);
  const burst = useSince(`${load}|${scene.step}`, 4.5, anim);
  const running = anim && (playing || burst.t < 4.5);
  const clock = useClock(running);
  const fs = 24;
  const fsS = 21;
  const T = 7.5; // s – jeden przejazd cząstki
  const LIMIT = 4 * T; // po czterech przejazdach odtwarzanie samo staje (scena w spoczynku nie zużywa procesora)
  useEffect(() => {
    if (playing && played.current + clock - from.current >= LIMIT) {
      played.current = 0;
      setPlaying(false);
      setStarted(false);
    }
  }, [playing, clock, LIMIT]);

  const show = (k: Exclude<Load, "wszystko">) => load === "wszystko" || load === k;

  const particles = useMemo(() => PARTICLES, []);
  const parts: ReactElement[] = [];
  for (const [i, q] of particles.entries()) {
    const u = (((clock / T + q.phase) % 1) + 1) % 1;
    const d = u * q.p.total;
    const [x, y] = atDist(q.p, d);
    const op = (show(q.kind) ? 1 : 0.16) * (u > 0.93 ? (1 - u) / 0.07 : u < 0.04 ? u / 0.04 : 1);
    if (q.kind === "glukoza") parts.push(<Hex key={i} x={x} y={y} r={9} opacity={op} />);
    else if (q.kind === "aminokwasy") parts.push(<Bead key={i} x={x} y={y} r={7} opacity={op} />);
    else if (q.kind === "male") parts.push(<circle key={i} cx={x} cy={y} r={5.5} fill={K.woda} opacity={op} />);
    else {
      // tłuszcze: przed komórką osobno kwasy tłuszczowe i glicerol, w komórce łączą się w kropelkę
      if (u < q.merge + 0.03)
        parts.push(
          <g key={i} opacity={op} transform={`translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})`}>
            <polyline points={`${x - 13},${y - 4} ${x - 8},${y - 9} ${x - 3},${y - 4} ${x + 2},${y - 9}`} fill="none" stroke={K.tluszcze} strokeWidth={3} strokeLinecap="round" />
            <polyline points={`${x - 13},${y + 5} ${x - 8},${y} ${x - 3},${y + 5} ${x + 2},${y}`} fill="none" stroke={K.tluszcze} strokeWidth={3} strokeLinecap="round" />
            <path d={`M${x + 6},${y + 6} L${x + 11},${y - 4} L${x + 16},${y + 6} Z`} fill={K.tluszcze} />
          </g>,
        );
      else parts.push(<Drop key={i} x={x} y={y} r={8} opacity={op} />);
    }
  }

  const micro: ReactElement[] = [];
  for (let d = 6; d < V_OUT.total - 4; d += 7) {
    const [x, y] = atDist(V_OUT, d);
    if (y > VBASE - 4) continue;
    const [dx, dy] = dirAt(V_OUT, d);
    // normalna na zewnątrz: dla obrysu biegnącego „w górę, łuk, w dół” to (−dy, dx)
    micro.push(<line key={d} x1={x} y1={y} x2={x - dy * 10} y2={y + dx * 10} stroke="#e7d8c8" strokeOpacity={0.55} strokeWidth={1.6} />);
  }
  const cells: ReactElement[] = [];
  for (let d = 16; d < V_MID.total - 10; d += 30) {
    const [x, y] = atDist(V_MID, d);
    const [dx, dy] = dirAt(V_MID, d);
    const [x1, y1] = atDist(V_MID, d + 15);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    cells.push(
      <g key={d}>
        <line x1={x - dy * (EPI / 2)} y1={y + dx * (EPI / 2)} x2={x + dy * (EPI / 2)} y2={y - dx * (EPI / 2)} stroke="#2a2236" strokeWidth={2} />
        <ellipse cx={x1} cy={y1} rx={7} ry={4.5} transform={`rotate(${a} ${x1} ${y1})`} fill="#8a7ab8" fillOpacity={0.6} />
      </g>,
    );
  }

  const btnLabel = playing ? "Pauza" : started ? "Dalej" : "Start";
  const leader = (lx: number, ly: number, lines: string[], target: Pt, color: string = B.text) => (
    <g pointerEvents="none">
      <line x1={lx + 6} y1={ly - 8} x2={target[0]} y2={target[1]} stroke={B.muted} strokeOpacity={0.45} strokeWidth={1.5} />
      <circle cx={target[0]} cy={target[1]} r={3} fill={B.muted} />
      {lines.map((s, k) => (
        <Txt key={k} x={lx} y={ly + k * (fs + 2)} s={s} size={fs} color={color} anchor="end" weight={500} />
      ))}
    </g>
  );
  const legend: { kind: Exclude<Load, "wszystko">; lines: string[]; sw: (x: number, y: number) => ReactElement }[] = [
    { kind: "glukoza", lines: ["glukoza"], sw: (x, y) => <Hex x={x} y={y} r={8} /> },
    { kind: "aminokwasy", lines: ["aminokwasy"], sw: (x, y) => <Bead x={x} y={y} r={6.5} /> },
    {
      kind: "tluszcze",
      lines: ["kwasy tłuszczowe", "i glicerol"],
      sw: (x, y) => <polyline points={`${x - 9},${y + 3} ${x - 3},${y - 4} ${x + 3},${y + 3} ${x + 9},${y - 4}`} fill="none" stroke={K.tluszcze} strokeWidth={3.5} strokeLinecap="round" />,
    },
    { kind: "male", lines: ["woda, sole,", "witaminy"], sw: (x, y) => <circle cx={x} cy={y} r={5.5} fill={K.woda} /> },
    { kind: "blonnik", lines: ["błonnik"], sw: (x, y) => <polyline points={`${x - 10},${y + 4} ${x - 4},${y - 4} ${x + 2},${y + 4} ${x + 8},${y - 4}`} fill="none" stroke={K.blonnik} strokeWidth={4} strokeLinecap="round" /> },
  ];
  let ly = 34;

  return (
    <SvgStage ref={svgRef} viewBox="0 0 640 660" role="img" aria-label="Kosmek jelitowy: nabłonek z mikrokosmkami, naczynia krwionośne i naczynie limfatyczne. Glukoza, aminokwasy, woda, sole i witaminy przechodzą do krwi, produkty trawienia tłuszczów do limfy, błonnik zostaje w jelicie.">
      {/* światło jelita */}
      <SvgPart id="swiatlo-jelita" anchor={[600, 560]}>
        <rect x={410} y={232} width={226} height={300} fill="transparent" />
        <Txt x={624} y={526} s="światło jelita" size={fsS} color={B.dim} anchor="end" />
      </SvgPart>
      {/* ściana jelita u podstawy */}
      <rect x={20} y={VBASE} width={600} height={34} rx={10} fill="rgba(201,133,143,0.12)" stroke={B.line} pointerEvents="none" />

      <SvgPart id="kosmek" anchor={[VX - VW - 26, VBASE - 30]}>
        <polygon points={ptsStr(V_OUT.pts)} fill="rgba(201,133,143,0.10)" />
      </SvgPart>
      <SvgPart id="naczynia-krwionosne" anchor={[CAP_L - 2, 450]}>
        <polyline points={ptsStr(CAPILLARY)} fill="none" stroke={K.krew} strokeOpacity={0.85} strokeWidth={6} strokeLinejoin="round" />
        {CAP_LINKS.map((y) => (
          <path key={y} d={`M${CAP_L},${y} C${CAP_L + 20},${y - 14} ${VX - 25},${y + 14} ${VX - LACTEAL.w / 2 - 2},${y} M${VX + LACTEAL.w / 2 + 2},${y + 8} C${VX + 25},${y - 6} ${CAP_R - 20},${y + 20} ${CAP_R},${y + 8}`} fill="none" stroke={K.krew} strokeOpacity={0.6} strokeWidth={3.5} />
        ))}
        <path d={`M${CAP_L},${VBASE + 34} L${CAP_L},${VBASE + 52} M${CAP_L - 7},${VBASE + 44} L${CAP_L},${VBASE + 34} L${CAP_L + 7},${VBASE + 44}`} fill="none" stroke={K.krew} strokeWidth={3} strokeLinecap="round" />
        <path d={`M${CAP_R},${VBASE + 34} L${CAP_R},${VBASE + 56} M${CAP_R - 7},${VBASE + 48} L${CAP_R},${VBASE + 58} L${CAP_R + 7},${VBASE + 48}`} fill="none" stroke={K.krew} strokeWidth={3} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="naczynie-limfatyczne" anchor={[VX + 4, 300]}>
        <rect x={VX - LACTEAL.w / 2} y={LACTEAL.top} width={LACTEAL.w} height={VBASE + 34 - LACTEAL.top} rx={LACTEAL.w / 2} fill={K.limfa} fillOpacity={0.18} stroke={K.limfa} strokeOpacity={0.85} strokeWidth={2.5} />
        <path d={`M${VX},${VBASE + 34} L${VX},${VBASE + 56} M${VX - 7},${VBASE + 48} L${VX},${VBASE + 58} L${VX + 7},${VBASE + 48}`} fill="none" stroke={K.limfa} strokeWidth={3} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="nablonek" anchor={[VX - VW + 14, 380]}>
        <polyline points={ptsStr(V_MID.pts)} fill="none" stroke="#c9b6a8" strokeOpacity={0.32} strokeWidth={EPI} />
        {cells}
        <polyline points={ptsStr(V_IN.pts)} fill="none" stroke="#c9b6a8" strokeOpacity={0.45} strokeWidth={1.5} />
      </SvgPart>
      <SvgPart id="mikrokosmki" anchor={[VX + 64, 62]}>
        {micro}
      </SvgPart>

      {/* błonnik zostaje w świetle jelita */}
      <g pointerEvents="none" opacity={show("blonnik") ? 1 : 0.16}>
        {FIBRES.map((f, i) => {
          const dx = 5 * Math.sin(clock * 0.6 + i * 2);
          return (
            <polyline
              key={i}
              transform={`translate(${f.x + dx} ${f.y}) rotate(${f.rot})`}
              points="-36,0 -24,-9 -12,0 0,-9 12,0 24,-9 36,0"
              fill="none"
              stroke={K.blonnik}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
      <g pointerEvents="none">{parts}</g>

      {/* podpisy budowy */}
      {leader(182, 72, ["mikrokosmki"], [VX - 82, 92])}
      {leader(182, 180, ["nabłonek –", "1 warstwa", "komórek"], [VX - VW + 10, 230])}
      {leader(182, 336, ["naczynia", "krwionośne"], [CAP_L, 340], K.krew)}
      {leader(182, 440, ["naczynie", "limfatyczne"], [VX - 10, 450], K.limfa)}
      <Txt x={VX} y={VBASE + 84} s="limfa" size={fsS} color={K.limfa} anchor="middle" weight={700} />
      <Txt x={CAP_R + 14} y={VBASE + 84} s="krew → wątroba" size={fsS} color={K.krew} weight={700} />

      {/* legenda ładunków */}
      <g pointerEvents="none">
        {legend.map((l) => {
          const y = ly;
          ly += l.lines.length * 25 + 10;
          return (
            <g key={l.kind} opacity={show(l.kind) ? 1 : 0.35}>
              {l.sw(426, y - 7)}
              {l.lines.map((s, k) => (
                <Txt key={k} x={444} y={y + k * 25} s={s} size={fsS} color={B.text} weight={show(l.kind) && load !== "wszystko" ? 700 : 400} />
              ))}
            </g>
          );
        })}
      </g>

      {anim && (
        <SvgButton
          x={12}
          y={582}
          w={200}
          h={72}
          label={btnLabel}
          onClick={() => {
            setStarted(true);
            if (playing) played.current += clock - from.current;
            else from.current = clock;
            setPlaying(!playing);
          }}
          fs={27}
        />
      )}
    </SvgStage>
  );
}
