/**
 * Mapa narządów człowieka (2D, warstwowe SVG). Sylwetka od głowy do ud, w niej 13 narządów z lekcji
 * „Mapa narządów człowieka”: mózg, rdzeń kręgowy, serce, naczynia krwionośne, płuca, żołądek, wątroba, trzustka,
 * nerki, pęcherz moczowy oraz – zależnie od wyboru – jajniki i macica albo jądra.
 *
 * Położenie zgodne z anatomią i z lekcją:
 *   – osoba stoi przodem do patrzącego, więc JEJ prawa strona jest po lewej stronie rysunku (podpisy „PRAWA” / „LEWA”
 *     obracają się razem z postacią, gdy uczeń przełącza widok przód / tył),
 *   – wątroba po prawej stronie ciała, żołądek po lewej, serce niemal pośrodku z koniuszkiem w lewo,
 *   – trzustka głęboko ZA żołądkiem, nerki wysoko z tyłu przy kręgosłupie pod dolnymi żebrami (prawa nieco niżej),
 *     macica za pęcherzem. Głębokość oddają warstwy: w widoku z przodu bliższą warstwę tworzą wątroba, żołądek,
 *     pęcherz i jelita (szare tło, poza trzynastką), w widoku z tyłu – żebra, kręgosłup z rdzeniem i nerki.
 *     Suwak `warstwa` robi bliższą warstwę przezroczystą – zostaje po niej przerywany obrys (widać, co zasłaniało
 *     trzustkę i nerki). Narząd wybrany, a zasłonięty, rysuje się dodatkowo przez bliższą warstwę („prześwit”).
 *     W widoku z tyłu narządy od strony brzucha są bledsze – są dalej od patrzącego.
 *   – podpis na dole mówi wprost, po której stronie rysunku jest prawa strona ciała osoby; po kliknięciu – nazwa
 *     narządu i jego układ (rolę pisze lekcja w `parts`).
 * Kolor = układ narządów (te same odcienie w obu lekcjach); żółta obwódka = narząd wydziela hormony.
 *
 * Tryb `wysilek` (lekcja „Organizm – współpraca wszystkich układów”): postać jest mniejsza, obok kolumna odczytów.
 * Dochodzą mięśnie szkieletowe, skóra i nadnercza, a suwak wysiłku synchronizuje pracę układów – serce bije
 * w prawdziwym tempie od ok. 70 do 150 uderzeń na minutę (jedyne liczby z lekcji), oddech przyspiesza i pogłębia się,
 * mięśnie pracują, naczynia w mięśniach się rozszerzają, skóra czerwienieje i pojawia się pot, trawienie zwalnia,
 * a nerki oszczędzają wodę (mniej moczu). Dla tych wielkości scena pokazuje tylko kierunek zmian (pasek, ↑/↓, słowo).
 * Odczyt jest jasny, gdy podświetlono jego układ albo jego narząd.
 * Rytm animuje się przez kilka sekund po zmianie suwaka albo kroku, ciągle przy `odtwarzaj` (wyłączenie zatrzymuje
 * go od razu); przy ograniczeniu ruchu stoi.
 *
 * Elementy (id → YAML `parts`): "mozg", "rdzen", "serce", "naczynia", "pluca", "zoladek", "watroba", "trzustka",
 *   "nerki", "pecherz", "jadra", "jajniki", "macica"; w trybie wysiłku także "nadnercza", "miesnie", "skora", "odczyty".
 *   Narząd, którego nie ma w `parts`, jest rysowany, ale nie reaguje na kliknięcie. Znaczniki mają tylko narządy
 *   widoczne; wybranie z listy jąder (albo jajników, macicy) samo przełącza `plec`.
 * Stan (`controls` / `state` / `params`):
 *   tryb      ("mapa")      – "mapa" | "wysilek",
 *   widok     ("przod")     – "przod" | "tyl",
 *   warstwa   (0)           – przezroczystość bliższej warstwy w procentach (0–100),
 *   plec      ("k")         – "k" | "m": które narządy rozrodcze pokazać (tylko tryb mapy),
 *   uklad     ("wszystkie") – podświetlony układ: "nerwowy" | "krwionosny" | "oddechowy" | "pokarmowy" | "wydalniczy" |
 *                             "rozrodczy" | "hormonalny" | "ruchu" | "powlokowy",
 *   wyroznij  ("")          – lista id po przecinku do podświetlenia (dla kroków przewodnika),
 *   wysilek   (0)           – wysiłek 0–100 (tryb wysiłku),
 *   odtwarzaj (false)       – ciągła animacja rytmu serca i oddechu (tryb wysiłku).
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useStageAspect } from "./svg-wspolne";

type Sys = "nerwowy" | "krwionosny" | "oddechowy" | "pokarmowy" | "wydalniczy" | "rozrodczy" | "hormonalny" | "ruchu" | "powlokowy";

/** Kolor układu narządów – jeden odcień na układ. */
const SYS: Record<Sys, { c: string; label: string }> = {
  nerwowy: { c: "#b9a6ee", label: "nerwowy" },
  krwionosny: { c: "#e8707a", label: "krwionośny" },
  oddechowy: { c: "#8fc7dc", label: "oddechowy" },
  pokarmowy: { c: "#d59a6c", label: "pokarmowy" },
  wydalniczy: { c: "#7cc9a6", label: "wydalniczy" },
  rozrodczy: { c: "#e39ac0", label: "rozrodczy" },
  hormonalny: { c: "#ecc35a", label: "hormonalny" },
  ruchu: { c: "#c9858f", label: "ruchu" },
  powlokowy: { c: "#d8d4ea", label: "powłokowy" },
};

/** Do jakich układów należy element (kolejność jak w tabeli w lekcji). */
const SYSTEMS_OF: Record<string, Sys[]> = {
  mozg: ["nerwowy"],
  rdzen: ["nerwowy"],
  serce: ["krwionosny"],
  naczynia: ["krwionosny"],
  pluca: ["oddechowy"],
  zoladek: ["pokarmowy"],
  watroba: ["pokarmowy"],
  trzustka: ["pokarmowy", "hormonalny"],
  nerki: ["wydalniczy"],
  pecherz: ["wydalniczy"],
  jadra: ["rozrodczy", "hormonalny"],
  jajniki: ["rozrodczy", "hormonalny"],
  macica: ["rozrodczy"],
  nadnercza: ["hormonalny"],
  miesnie: ["ruchu"],
  skora: ["powlokowy"],
};

const C_VEIN = "#7d93e0"; // krew odtlenowana – jak w scenie „transport we krwi”
const C_HEART = "#d9606c";
const C_LIVER = "#b9774d";
const C_STOMACH = "#dcae7a";
const C_PANCREAS = "#eccf9a";
const C_BLADDER = "#a5dcc2";
const C_GONAD = "#f0bdd6";
const C_BODY = "#2f2d42";
const C_EDGE = "#5a5774";
const C_GUT = "#3d3a52";
const C_SWEAT = "#bfe3f2";
const INK = "rgba(8,8,22,0.55)";

/** Kolor obrysu narządu z przezroczystej warstwy. */
const OUTLINE: Record<string, string> = {
  zoladek: C_STOMACH,
  watroba: "#d89a72",
  pecherz: C_BLADDER,
  nerki: SYS.wydalniczy.c,
  nadnercza: SYS.hormonalny.c,
  rdzen: SYS.nerwowy.c,
};
const OUTLINE_CSS =
  ".mn-obrys path,.mn-obrys ellipse,.mn-obrys rect,.mn-obrys line,.mn-obrys polyline{fill:none;stroke:currentColor;stroke-width:2.5px;stroke-dasharray:7 6}";

const BW = 400; // szerokość układu współrzędnych sylwetki (oś ciała: x = 200)
const VH = 750; // wysokość viewBox w trybie mapy
const VH_EFFORT = 666; // w trybie wysiłku (bez paska na dole)
const K_EFFORT = 0.82; // w trybie wysiłku postać jest mniejsza, żeby obok zmieściła się kolumna odczytów
const EFFORT_W = 676; // postać (328) + kolumna odczytów (324) + odstępy
const BURST = 5; // s – tyle trwa rytm po zmianie suwaka, gdy „odtwarzaj” jest wyłączone

/* Kolejność rysowania = głębokość. Widok z przodu: od pleców ku przodowi; widok z tyłu: odwrotnie. */
const FAR_FRONT = ["mozg", "rdzen", "nerki", "nadnercza", "trzustka", "naczynia", "pluca", "macica", "jajniki", "serce", "jadra"];
const NEAR_FRONT = ["jelita", "zoladek", "watroba", "pecherz"];
const FAR_BACK = ["jadra", "jelita", "pecherz", "watroba", "zoladek", "serce", "macica", "jajniki", "pluca", "naczynia", "trzustka", "mozg"];
const NEAR_BACK = ["nerki", "nadnercza", "rdzen"];
/** narządy zasłonięte w widoku z przodu – wybrane dostają „prześwit” */
const HIDDEN_FRONT = new Set(["trzustka", "nerki", "nadnercza", "macica", "rdzen"]);

/** Znaczniki (współrzędne widoku z przodu). */
const ANCHOR: Record<string, [number, number]> = {
  mozg: [200, 50],
  rdzen: [200, 152],
  pluca: [148, 275],
  serce: [224, 306],
  naczynia: [60, 470],
  watroba: [146, 398],
  zoladek: [264, 404],
  trzustka: [212, 438],
  nerki: [156, 476],
  pecherz: [200, 580],
  macica: [200, 530],
  jajniki: [252, 540],
  jadra: [200, 634],
};
const ANCHOR_EFFORT: Record<string, [number, number]> = {
  ...ANCHOR,
  watroba: [136, 388],
  zoladek: [272, 440],
  nadnercza: [242, 398],
  nerki: [156, 474],
  miesnie: [148, 660],
  skora: [304, 176],
};

type Pt = [number, number];
const poly = (a: Pt[]) => a.map((q) => q.join(",")).join(" ");

/* ───── naczynia: tętnice (czerwone) i żyły (niebieskie) biegną obok siebie po całym ciele ───── */
const ARTERIES: { pts: Pt[]; limb: boolean }[] = [
  { pts: [[214, 266], [214, 244], [206, 236], [205, 252], [205, 500]], limb: false },
  { pts: [[206, 238], [207, 160], [214, 112]], limb: false },
  { pts: [[205, 500], [158, 590], [150, 770]], limb: true },
  { pts: [[205, 500], [246, 590], [254, 770]], limb: true },
  { pts: [[206, 238], [160, 198], [98, 196], [72, 400], [56, 580]], limb: true },
  { pts: [[206, 238], [240, 198], [302, 196], [328, 400], [344, 580]], limb: true },
];
const VEINS: { pts: Pt[]; limb: boolean }[] = [
  { pts: [[194, 292], [194, 500]], limb: false },
  { pts: [[194, 268], [194, 160], [187, 112]], limb: false },
  { pts: [[194, 500], [150, 590], [141, 770]], limb: true },
  { pts: [[194, 500], [238, 590], [245, 770]], limb: true },
  { pts: [[194, 246], [160, 207], [90, 205], [63, 400], [47, 580]], limb: true },
  { pts: [[194, 246], [240, 207], [310, 205], [337, 400], [353, 580]], limb: true },
];

/** nerka w kształcie fasoli; s = +1: wnęka zwrócona w stronę +x */
function kidney(cx: number, cy: number, s: number) {
  const x = (d: number) => cx + s * d;
  return `M${x(-2)},${cy - 34} C${x(20)},${cy - 34} ${x(22)},${cy - 12} ${x(10)},${cy} C${x(22)},${cy + 12} ${x(20)},${cy + 34} ${x(-2)},${cy + 34} C${x(-24)},${cy + 34} ${x(-24)},${cy - 34} ${x(-2)},${cy - 34} Z`;
}
// prawa nerka (po lewej stronie rysunku w widoku z przodu) leży nieco niżej – nad nią jest wątroba
const KID_R: Pt = [158, 446];
const KID_L: Pt = [242, 436];

const SWEAT: Pt[] = [
  [170, 34],
  [232, 44],
  [188, 138],
  [118, 200],
  [284, 204],
  [128, 300],
  [274, 308],
  [200, 176],
  [140, 520],
  [262, 524],
];

const DROP = "M0,-7 C4,-1 5,3 0,6 C-5,3 -4,-1 0,-7 Z";

export default function MapaNarzadow() {
  const scene = useScene();
  const effort = String(useSceneValue("tryb", "mapa")) === "wysilek";
  const widok = String(useSceneValue("widok", "przod")) === "tyl" ? 1 : 0;
  const warstwa = clamp(Number(useSceneValue<number>("warstwa", 0)), 0, 100) / 100;
  const plec = String(useSceneValue("plec", "k")) === "m" ? "m" : "k";
  const uklad = String(useSceneValue("uklad", "wszystkie"));
  const wyroznij = String(useSceneValue("wyroznij", ""));
  const wysilekIn = useSceneValue<number>("wysilek", 0);
  const w = effort ? clamp(Number(wysilekIn), 0, 100) / 100 : 0;
  const play = !!useSceneValue("odtwarzaj", false);
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const motion = scene.motion > 0;

  /* ───── kliknięcie narządu rozrodczego z listy przełącza zestaw narządów ───── */
  const plecRef = useRef(plec);
  plecRef.current = plec;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    const a = scene.active;
    if (a === "jadra" && plecRef.current !== "m") setValue.current("plec", "m");
    if ((a === "jajniki" || a === "macica") && plecRef.current !== "k") setValue.current("plec", "k");
  }, [scene.active]);

  /* ───── obrót postaci przód ↔ tył ───── */
  const [turn, setTurn] = useState<number>(widok);
  const turnRef = useRef<number>(widok);
  useEffect(() => {
    const from = turnRef.current;
    if (from === widok) return;
    if (!motion) {
      turnRef.current = widok;
      setTurn(widok);
      return;
    }
    let raf = 0;
    let t0: number | null = null;
    const loop = (now: number) => {
      if (t0 === null) t0 = now;
      const k = clamp(Math.max(0, now - t0) / 650, 0, 1);
      const v = from + (widok - from) * smooth(k);
      turnRef.current = v;
      setTurn(v);
      if (k < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [widok, motion]);
  const back = turn >= 0.5;
  const cosT = Math.cos(Math.PI * turn);
  const sx = Math.max(0.03, Math.abs(cosT));
  const settled = turn === 0 || turn === 1;

  /* ───── rytm: serce, oddech, kroki (tylko tryb wysiłku) ───── */
  const ph = useRef({ h: 0, b: 0, c: 0, s: 0 });
  const [, setTick] = useState(0);
  const wRef = useRef(w);
  wRef.current = w;
  const animOn = effort && motion;
  const wasPlaying = useRef(play);
  useEffect(() => {
    // wyłączenie „odtwarzaj” zatrzymuje rytm od razu (bez kilkusekundowego wybiegu)
    const stopped = wasPlaying.current && !play;
    wasPlaying.current = play;
    if (!animOn || stopped) {
      if (stopped) {
        ph.current = { h: 0, b: 0, c: 0, s: 0 };
        setTick((n) => n + 1);
      }
      return;
    }
    let raf = 0;
    let last: number | null = null;
    let elapsed = 0;
    const loop = (now: number) => {
      const dt = last === null ? 0 : clamp((now - last) / 1000, 0, 0.05);
      last = now;
      elapsed += dt;
      const ww = wRef.current;
      const p = ph.current;
      p.h += (dt * (70 + 80 * ww)) / 60; // tętno: 70 → 150 uderzeń na minutę (z lekcji)
      p.b += (dt * (14 + 26 * ww)) / 60; // oddech: tylko tempo animacji, bez liczby na ekranie
      p.c += dt * (0.6 + 2 * ww);
      p.s += dt;
      if (play || elapsed < BURST) {
        setTick((n) => n + 1);
        raf = requestAnimationFrame(loop);
      } else {
        ph.current = { h: 0, b: 0, c: 0, s: 0 };
        setTick((n) => n + 1);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [animOn, play, w, scene.step]);
  const P = animOn ? ph.current : { h: 0, b: 0, c: 0, s: 0 };
  const beat = Math.pow(Math.max(0, Math.sin(2 * Math.PI * P.h)), 4);
  const breath = 0.5 - 0.5 * Math.cos(2 * Math.PI * P.b);
  const heartS = 1 + (0.045 + 0.05 * w) * beat;
  const lungS = 1 + (0.015 + 0.05 * w) * breath;
  const stride = w > 0.25 ? Math.sin(2 * Math.PI * P.c) : 0;

  /* ───── co jest widoczne i co podświetlone ───── */
  const has = (id: string) => scene.parts.has(id);
  const visible = (id: string) => {
    if (id === "jadra") return !effort && plec === "m";
    if (id === "jajniki" || id === "macica") return !effort && plec === "k";
    if (id === "nadnercza") return effort;
    return true;
  };
  const lit = new Set<string>();
  if (uklad !== "wszystkie") for (const [id, s] of Object.entries(SYSTEMS_OF)) if (s.includes(uklad as Sys)) lit.add(id);
  for (const id of wyroznij.split(",")) if (id.trim()) lit.add(id.trim());
  const isLit = (id: string) => lit.size === 0 || lit.has(id);
  const selected = scene.active ?? scene.focus;

  const nearOpacity = 1 - 0.88 * warstwa;
  const nearClickable = nearOpacity > 0.45;

  /* ───── układ na płótnie ───── */
  // mapa: sama postać (400) – na telefonie viewBox jest węższy, więc rysunek i napisy są większe;
  // wysiłek: postać + kolumna odczytów (720)
  const vh = effort ? VH_EFFORT : VH;
  const k = effort ? K_EFFORT : 1;
  const vbW = clamp(Math.round(vh * aspect), effort ? EFFORT_W : 600, 1100);
  const ox = (vbW - EFFORT_W) / 2;
  const bodyX = effort ? ox + 6 : (vbW - BW) / 2;
  const fs = 30;
  const fsS = 28;
  const mx = (x: number) => (back ? BW - x : x);
  const sideX = effort ? 110 : 118; // odległość podpisów PRAWA / LEWA od osi ciała (podpisy mają stały rozmiar)

  const text = (x: number, y: number, s: string, opts: { anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean } = {}) => (
    <text x={x} y={y} textAnchor={opts.anchor ?? "start"} fontSize={opts.size ?? fs} fontWeight={opts.bold ? 700 : 400} fill={opts.color ?? B.muted} fontFamily={FONT} pointerEvents="none">
      {s}
    </text>
  );

  /* ───── sylwetka ───── */
  const flush = clamp((w - 0.3) / 0.7, 0, 1);
  const skinLit = lit.has("skora");
  const flushEdge = mix(C_EDGE, "#c9788a", 0.75 * flush); // przy wysiłku skóra czerwienieje
  const edge = skinLit ? mix(flushEdge, "#ffffff", 0.4) : flushEdge;
  const TORSO =
    "M178,148 C150,160 110,160 92,180 L104,240 C112,320 126,380 124,430 C120,470 104,500 104,560 L104,602 L296,602 L296,560 C296,500 280,470 276,430 C274,380 288,320 296,240 L308,180 C290,160 250,160 222,148 Z";
  const silhouette = (pass: "edge" | "fill") => {
    const e = pass === "edge";
    const c = e ? edge : C_BODY;
    const g = e ? (skinLit ? 9 : 5) : 0; // o tyle grubszy obrys
    return (
      <g fill={c} stroke={c} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="88,198 64,400 50,580" fill="none" strokeWidth={40 + g} />
        <polyline points="312,198 336,400 350,580" fill="none" strokeWidth={40 + g} />
        <circle cx={48} cy={600} r={21 + g / 2} stroke="none" />
        <circle cx={352} cy={600} r={21 + g / 2} stroke="none" />
        <line x1={150} y1={596} x2={146} y2={790} strokeWidth={84 + g} />
        <line x1={250} y1={596} x2={254} y2={790} strokeWidth={84 + g} />
        <rect x={180} y={116} width={40} height={50} strokeWidth={g} />
        <ellipse cx={200} cy={70} rx={50} ry={60} strokeWidth={g} />
        <path d={TORSO} strokeWidth={g} />
      </g>
    );
  };

  /* ───── kształty narządów (współrzędne widoku z przodu) ───── */
  const hormonal = { stroke: SYS.hormonalny.c, strokeWidth: 3 };
  const ink = { stroke: INK, strokeWidth: 1.5 };
  const limbW = 3.4 + 2.6 * w; // naczynia w mięśniach rozszerzają się podczas wysiłku
  const shape = (id: string): ReactNode => {
    switch (id) {
      case "mozg":
        return (
          <>
            <path d="M162,60 C160,30 184,16 204,18 C228,18 242,36 240,58 C240,74 226,84 208,84 C196,88 180,88 172,80 C165,76 162,68 162,60 Z" fill={SYS.nerwowy.c} {...ink} />
            <path d="M176,44 C188,36 196,48 208,40 M186,66 C198,58 208,70 222,62 M212,30 C222,32 228,42 226,50" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case "rdzen":
        return (
          <>
            {/* kręgosłup z kanałem kręgowym – tło dla rdzenia */}
            <rect x={188} y={122} width={24} height={466} rx={9} fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
            {Array.from({ length: 22 }, (_, i) => (
              <line key={i} x1={189} x2={211} y1={142 + i * 20} y2={142 + i * 20} stroke="rgba(255,255,255,0.16)" strokeWidth={1.5} />
            ))}
            <line x1={200} y1={86} x2={200} y2={470} stroke={SYS.nerwowy.c} strokeWidth={8} strokeLinecap="round" />
          </>
        );
      case "pluca": {
        const lung = (d: string, cx: number) => (
          <g transform={`translate(${cx} 215) scale(${lungS.toFixed(4)}) translate(${-cx} -215)`}>
            <path d={d} fill={SYS.oddechowy.c} fillOpacity={0.9} {...ink} />
          </g>
        );
        return (
          <>
            <path d="M200,156 L200,214 M200,214 L184,232 M200,214 L216,232" fill="none" stroke={SYS.oddechowy.c} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
            {lung("M190,205 C170,190 140,205 128,250 C118,290 116,330 122,352 C150,346 176,350 190,340 C194,300 194,240 190,205 Z", 160)}
            {lung("M210,205 C230,190 260,205 272,250 C282,290 284,330 278,352 C264,348 254,350 246,352 C252,330 246,300 230,290 C218,282 212,260 210,205 Z", 240)}
          </>
        );
      }
      case "serce":
        return (
          <g transform={`translate(216 304) scale(${heartS.toFixed(4)}) translate(-216 -304)`}>
            <path d="M192,276 C196,262 216,258 226,268 C242,272 252,290 250,310 C248,328 242,340 236,348 C220,342 200,330 192,312 C186,300 186,286 192,276 Z" fill={C_HEART} {...ink} />
          </g>
        );
      case "naczynia":
        return (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {VEINS.map((v, i) => (
              <polyline key={`v${i}`} points={poly(v.pts)} stroke={C_VEIN} strokeWidth={v.limb ? limbW : 5} />
            ))}
            {ARTERIES.map((a, i) => (
              <polyline key={`a${i}`} points={poly(a.pts)} stroke={SYS.krwionosny.c} strokeWidth={a.limb ? limbW : 5} />
            ))}
            {/* szersze, niewidoczne pole do kliknięcia */}
            {ARTERIES.map((a, i) => (
              <polyline key={`h${i}`} points={poly(a.pts)} stroke="transparent" strokeWidth={22} pointerEvents="stroke" />
            ))}
          </g>
        );
      case "jelita":
        return (
          <g pointerEvents="none">
            <rect x={122} y={424} width={156} height={100} rx={30} fill={C_GUT} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
            <path d="M140,450 C170,438 230,438 260,450 M142,474 C172,486 228,486 258,474 M146,500 C176,490 224,490 254,500" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={9} strokeLinecap="round" />
          </g>
        );
      case "zoladek":
        // wpust u góry przy kręgosłupie, dno żołądka uwypuklone ku lewej stronie ciała (w prawo na rysunku),
        // krzywizna mniejsza od strony wątroby, odźwiernik zwęża się ku prawej stronie ciała
        return (
          <>
            <path d="M208,352 L214,374" stroke={C_STOMACH} strokeWidth={7} strokeLinecap="round" />
            <path d="M214,372 C220,354 258,348 276,366 C292,384 292,424 274,446 C258,462 226,462 206,454 L194,452 C188,448 188,440 194,438 C214,436 230,428 236,410 C240,394 230,382 214,372 Z" fill={C_STOMACH} {...ink} />
          </>
        );
      case "watroba":
        return <path d="M116,378 C130,362 170,360 200,366 C222,368 240,374 246,384 C236,398 214,408 196,420 C176,436 150,452 128,452 C114,440 110,400 116,378 Z" fill={C_LIVER} {...ink} />;
      case "trzustka":
        return <path d="M176,436 C178,424 194,422 206,428 C226,432 250,420 272,412 C280,412 282,420 276,424 C254,436 228,448 204,446 C190,450 176,446 176,436 Z" fill={C_PANCREAS} {...hormonal} />;
      case "nerki":
        return (
          <>
            {/* moczowody – droga moczu do pęcherza */}
            <path d={`M${KID_R[0] + 12},${KID_R[1] + 4} C186,480 192,530 196,560 M${KID_L[0] - 12},${KID_L[1] + 4} C214,480 208,530 204,560`} fill="none" stroke={SYS.wydalniczy.c} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
            <path d={kidney(KID_R[0], KID_R[1], 1)} fill={SYS.wydalniczy.c} {...ink} />
            <path d={kidney(KID_L[0], KID_L[1], -1)} fill={SYS.wydalniczy.c} {...ink} />
          </>
        );
      case "nadnercza":
        return (
          <>
            <path d={`M${KID_R[0] - 14},${KID_R[1] - 31} C${KID_R[0] - 8},${KID_R[1] - 48} ${KID_R[0] + 8},${KID_R[1] - 48} ${KID_R[0] + 14},${KID_R[1] - 33} Z`} fill={SYS.hormonalny.c} {...ink} />
            <path d={`M${KID_L[0] - 14},${KID_L[1] - 33} C${KID_L[0] - 8},${KID_L[1] - 48} ${KID_L[0] + 8},${KID_L[1] - 48} ${KID_L[0] + 14},${KID_L[1] - 31} Z`} fill={SYS.hormonalny.c} {...ink} />
          </>
        );
      case "pecherz":
        return <path d="M200,552 C216,552 224,562 222,576 C220,588 210,594 200,596 C190,594 180,588 178,576 C176,562 184,552 200,552 Z" fill={C_BLADDER} {...ink} />;
      case "macica":
        return <path d="M176,528 C186,516 214,516 224,528 C228,546 212,562 207,582 L193,582 C188,562 172,546 176,528 Z" fill={SYS.rozrodczy.c} {...ink} />;
      case "jajniki":
        return (
          <>
            {/* jajowody – tylko jako cienkie połączenie z macicą */}
            <path d="M178,526 C168,518 158,522 154,532 M222,526 C232,518 242,522 246,532" fill="none" stroke={SYS.rozrodczy.c} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
            <ellipse cx={152} cy={540} rx={12} ry={8.5} fill={C_GONAD} {...hormonal} />
            <ellipse cx={248} cy={540} rx={12} ry={8.5} fill={C_GONAD} {...hormonal} />
          </>
        );
      case "jadra":
        return (
          <>
            {/* moszna – poza jamą brzuszną */}
            <ellipse cx={200} cy={624} rx={25} ry={21} fill={C_BODY} stroke={C_EDGE} strokeWidth={3} />
            <ellipse cx={190} cy={624} rx={8.5} ry={12.5} fill={C_GONAD} {...hormonal} />
            <ellipse cx={210} cy={624} rx={8.5} ry={12.5} fill={C_GONAD} {...hormonal} />
          </>
        );
      default:
        return null;
    }
  };

  // w widoku z tyłu narządy leżące przy brzuchu są dalej od patrzącego – rysujemy je bledziej
  // (chyba że uczeń je wybrał albo krok je podświetla), żeby nerki, kręgosłup i żebra były „bliżej”
  const farBack = back ? new Set(FAR_BACK) : null;
  const organ = (id: string) => {
    if (!visible(id)) return null;
    const body = shape(id);
    const depth = farBack?.has(id) && selected !== id && !lit.has(id) ? 0.5 : 1;
    const dimStyle = { opacity: (isLit(id) || id === "jelita" ? 1 : 0.2) * depth, transition: "opacity 0.35s" };
    return (
      <g key={id} style={dimStyle}>
        {id !== "jelita" && has(id) ? <SvgPart id={id}>{body}</SvgPart> : <g pointerEvents="none">{body}</g>}
      </g>
    );
  };

  /* ───── żebra i przepona (tło, bez klikania) ───── */
  const ribs = back ? (
    <g fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={3.5} strokeLinecap="round" pointerEvents="none">
      {Array.from({ length: 10 }, (_, i) => {
        const y = 196 + i * 23;
        const r = 80 + Math.min(i, 5) * 2.4;
        return <path key={i} d={`M188,${y} C150,${y - 6} ${200 - r},${y + 2} ${200 - r - 4},${y + 22} M212,${y} C250,${y - 6} ${200 + r},${y + 2} ${200 + r + 4},${y + 22}`} />;
      })}
      {/* dwie ostatnie pary żeber są krótkie – górne bieguny nerek leżą pod nimi */}
      <path d="M188,426 C166,424 148,432 138,446 M212,426 C234,424 252,432 262,446" />
      <path d="M188,449 C174,448 162,454 154,464 M212,449 C226,448 238,454 246,464" />
    </g>
  ) : (
    <g fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={3.5} strokeLinecap="round" pointerEvents="none">
      <line x1={200} y1={196} x2={200} y2={350} strokeWidth={12} stroke="rgba(255,255,255,0.12)" />
      {Array.from({ length: 7 }, (_, i) => {
        const y = 204 + i * 23;
        const r = 78 + Math.min(i, 4) * 3;
        return <path key={i} d={`M194,${y} C160,${y - 8} ${200 - r},${y} ${200 - r - 4},${y + 22} M206,${y} C240,${y - 8} ${200 + r},${y} ${200 + r + 4},${y + 22}`} />;
      })}
      {/* łuk żebrowy */}
      <path d="M196,352 C170,366 136,392 118,424 M204,352 C230,366 264,392 282,424" />
    </g>
  );
  const diaphragm = <path d="M112,374 C140,350 172,350 200,364 C228,350 260,350 288,374" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" pointerEvents="none" />;

  /* ───── mięśnie szkieletowe i pot (tryb wysiłku) ───── */
  const muscleC = mix("#6d4a58", SYS.ruchu.c, 0.25 + 0.75 * w);
  const muscles = effort ? (
    <g style={{ opacity: isLit("miesnie") ? 1 : 0.2, transition: "opacity 0.35s" }}>
      {(() => {
        const m = (
          <>
            <ellipse cx={77} cy={300} rx={12 + 1.5 * w} ry={54} fill={muscleC} transform="rotate(7 77 300)" />
            <ellipse cx={323} cy={300} rx={12 + 1.5 * w} ry={54} fill={muscleC} transform="rotate(-7 323 300)" />
            <ellipse cx={148} cy={690} rx={27 + 3 * w * Math.max(0, stride)} ry={84} fill={muscleC} />
            <ellipse cx={252} cy={690} rx={27 + 3 * w * Math.max(0, -stride)} ry={84} fill={muscleC} />
          </>
        );
        return has("miesnie") ? <SvgPart id="miesnie">{m}</SvgPart> : <g pointerEvents="none">{m}</g>;
      })()}
    </g>
  ) : null;
  const sweatN = Math.round(clamp((w - 0.25) / 0.75, 0, 1) * SWEAT.length);
  const sweat = effort ? (
    <g pointerEvents="none" fill={C_SWEAT}>
      {SWEAT.slice(0, sweatN).map(([x, y], i) => {
        const slide = animOn ? (P.s * 14 + i * 5) % 22 : 8;
        return <path key={i} d={DROP} transform={`translate(${x} ${y + slide})`} opacity={animOn ? 1 - slide / 30 : 0.9} />;
      })}
    </g>
  ) : null;

  const far = back ? FAR_BACK : FAR_FRONT;
  const near = back ? NEAR_BACK : NEAR_FRONT;
  const mirror = back ? `translate(${BW} 0) scale(-1 1)` : undefined;

  // „prześwit”: wybrany albo podświetlony narząd, który zasłania bliższa warstwa
  const ghosts = !back && nearOpacity > 0.5 ? [...HIDDEN_FRONT].filter((id) => visible(id) && (selected === id || lit.has(id))) : [];

  /* ───── podpis na dole: nazwa wybranego elementu i układ albo zdanie o stronach ciała ───── */
  const selInfo = selected ? scene.parts.get(selected) : undefined;
  const selSys = selected ? (SYSTEMS_OF[selected] ?? []) : [];
  const line1 = selInfo ? selInfo.name : back ? "Osoba stoi tyłem do Ciebie." : "Osoba stoi przodem do Ciebie.";
  const line2 = selInfo
    ? selSys.length
      ? `układ ${selSys.map((s) => SYS[s].label).join(" i ")}`
      : ""
    : back
      ? "Jej prawa strona jest po Twojej prawej."
      : "Jej prawa strona jest po Twojej lewej.";

  /* ───── wskaźniki wysiłku ───── */
  const lvl = w < 0.15 ? 0 : w < 0.7 ? 1 : 2;
  const gauges: { label: string; sys: Sys; organs: string[]; fill: number; dir: "↑" | "↓"; words: [string, string, string] }[] = [
    { label: "oddech", sys: "oddechowy", organs: ["pluca"], fill: 0.18 + 0.82 * w, dir: "↑", words: ["spokojny", "szybszy", "głęboki i szybki"] },
    { label: "tętno", sys: "krwionosny", organs: ["serce", "naczynia"], fill: 0.18 + 0.82 * w, dir: "↑", words: ["ok. 70 na minutę", "przyspiesza", w >= 0.95 ? "nawet 150 na minutę" : "szybkie"] },
    { label: "mięśnie", sys: "ruchu", organs: ["miesnie"], fill: 0.08 + 0.92 * w, dir: "↑", words: ["odpoczywają", "pracują", "pracują mocno"] },
    { label: "pot", sys: "powlokowy", organs: ["skora"], fill: 0.04 + 0.96 * clamp((w - 0.25) / 0.75, 0, 1), dir: "↑", words: ["prawie brak", w < 0.25 ? "prawie brak" : "pojawia się", "obfity – chłodzi"] },
    { label: "trawienie", sys: "pokarmowy", organs: ["zoladek"], fill: 1 - 0.7 * w, dir: "↓", words: ["pracuje", "wolniej", "zwalnia"] },
    { label: "mocz", sys: "wydalniczy", organs: ["nerki"], fill: 0.7 - 0.45 * w, dir: "↓", words: ["zwykła ilość", "mniej", "nerki oszczędzają wodę"] },
  ];
  // odczyt jest jasny, gdy nic nie podświetlono albo podświetlono jego układ lub jego narząd
  const gaugeLit = (g: (typeof gauges)[number]) => lit.size === 0 || uklad === g.sys || g.organs.some((id) => lit.has(id));
  const GX = ox + 358;
  const GW = 300;

  const bar = (x: number, y: number, wd: number) => (
    <g pointerEvents="none">
      <rect x={x} y={y} width={wd} height={84} rx={18} fill="rgba(14,13,28,0.86)" stroke={B.line} />
      {text(x + wd / 2, line2 ? y + 34 : y + 52, line1, { anchor: "middle", color: B.text, bold: !!selInfo, size: line1.length * fs * 0.52 > wd - 24 ? 24 : fs })}
      {(() => {
        // kropki w kolorach układów stoją tuż przed podpisem „układ …” (szerokość tekstu – z grubsza)
        const size = selInfo && line2.length * fsS * 0.56 + selSys.length * 24 > wd - 30 ? 23 : fsS;
        const dots = selInfo ? selSys.length * 24 + 6 : 0;
        const tw = line2.length * size * 0.56;
        const x0 = x + wd / 2 - (tw + dots) / 2;
        return (
          <>
            {selInfo && selSys.map((s, i) => <circle key={s} cx={x0 + 8 + i * 24} cy={y + 59} r={8} fill={SYS[s].c} />)}
            {text(x0 + dots + tw / 2, y + 68, line2, { anchor: "middle", size })}
          </>
        );
      })()}
    </g>
  );

  const aria = `Mapa narządów człowieka, widok z ${back ? "tyłu" : "przodu"}. ${back ? "Prawa strona ciała osoby jest po prawej stronie rysunku." : "Prawa strona ciała osoby jest po lewej stronie rysunku."}${selInfo ? ` Wybrano: ${selInfo.name}.` : ""}${effort ? ` Wysiłek ${Math.round(w * 100)} procent.` : ""}`;

  const anchors = effort ? ANCHOR_EFFORT : ANCHOR;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${vbW} ${vh}`} role="img" aria-label={aria}>
      <style>{OUTLINE_CSS}</style>
      <g transform={`translate(${bodyX} 0)${k !== 1 ? ` scale(${k})` : ""}`}>
        {/* postać – obraca się wokół osi ciała przy zmianie widoku */}
        <g transform={`translate(200 0) scale(${sx.toFixed(4)} 1) translate(-200 0)`}>
          {has("skora") ? (
            <SvgPart id="skora">
              {silhouette("edge")}
              {silhouette("fill")}
            </SvgPart>
          ) : (
            <g pointerEvents="none">
              {silhouette("edge")}
              {silhouette("fill")}
            </g>
          )}
          {/* twarz – tylko w widoku z przodu, żeby było widać, w którą stronę patrzy postać */}
          {!back && (
            <g pointerEvents="none" stroke={C_EDGE} strokeWidth={3} strokeLinecap="round" fill="none">
              <circle cx={182} cy={100} r={3.5} fill={C_EDGE} stroke="none" />
              <circle cx={218} cy={100} r={3.5} fill={C_EDGE} stroke="none" />
              <path d="M190,116 Q200,122 210,116" />
            </g>
          )}
          <g transform={mirror}>
            {muscles}
            {far.map(organ)}
            {diaphragm}
            <g opacity={nearOpacity} pointerEvents={nearClickable ? undefined : "none"} style={{ transition: "opacity 0.25s" }}>
              {near.map(organ)}
              {ribs}
            </g>
            {/* przezroczysta warstwa zostawia obrys – widać, CO zasłaniało narządy leżące głębiej */}
            {warstwa > 0.05 && (
              <g className="mn-obrys" opacity={Math.min(1, warstwa * 1.4)} pointerEvents="none">
                {near
                  .filter((id) => id !== "jelita" && visible(id))
                  .map((id) => (
                    <g key={`o-${id}`} style={{ color: OUTLINE[id] ?? B.muted, opacity: isLit(id) ? 0.85 : 0.25 }}>
                      {shape(id)}
                    </g>
                  ))}
              </g>
            )}
            {ghosts.map((id) => (
              <g key={`g-${id}`} pointerEvents="none" opacity={0.6} strokeDasharray="5 5">
                {shape(id)}
              </g>
            ))}
            {sweat}
          </g>
        </g>

      </g>

      {/* strony ciała osoby – podpisy wędrują razem z obracającą się postacią (poza skalowaniem: stały rozmiar) */}
      <g pointerEvents="none">
        {text(bodyX + 200 * k - cosT * sideX, 50, "PRAWA", { anchor: "middle", color: B.accent, bold: true, size: fs })}
        {text(bodyX + 200 * k - cosT * sideX, 82, "strona", { anchor: "middle", color: B.accent, size: fsS })}
        {text(bodyX + 200 * k + cosT * sideX, 50, "LEWA", { anchor: "middle", color: B.text, bold: true, size: fs })}
        {text(bodyX + 200 * k + cosT * sideX, 82, "strona", { anchor: "middle", color: B.text, size: fsS })}
      </g>

      {/* znaczniki – osobno, na wierzchu, żeby było je widać także nad zasłoniętymi narządami */}
      {settled &&
        Object.entries(anchors).map(([id, a]) =>
          has(id) && visible(id) ? (
            <SvgPart key={`m-${id}`} id={id} anchor={[bodyX + mx(a[0]) * k, a[1] * k]}>
              <g />
            </SvgPart>
          ) : null,
        )}

      {effort ? (
        <>
          {(() => {
            // klikalne jest tło panelu z nagłówkiem; same odczyty leżą nad nim bez przygaszania przez zestaw,
            // żeby liczby i słowa dało się czytać także wtedy, gdy wybrano narząd
            const frame = <rect x={GX - 12} y={10} width={GW + 24} height={634} rx={20} fill={B.panel} stroke={B.line} />;
            return has("odczyty") ? (
              <SvgPart id="odczyty" anchor={[GX + GW / 2, 644]}>
                {frame}
              </SvgPart>
            ) : (
              <g pointerEvents="none">{frame}</g>
            );
          })()}
          <g pointerEvents="none">
            {text(GX, 48, "wysiłek:", { size: fsS })}
            {text(GX + GW, 48, ["spoczynek", "trucht", "sprint"][lvl]!, { anchor: "end", color: B.accent, bold: true })}
            {gauges.map((g, i) => {
              const y = 60 + i * 94;
              const changed = lvl > 0 && !(g.label === "pot" && w < 0.25);
              return (
                <g key={g.label} style={{ opacity: gaugeLit(g) ? 1 : 0.45, transition: "opacity 0.35s" }}>
                  {text(GX, y + 28, g.label, { color: SYS[g.sys].c, bold: true })}
                  {changed && text(GX + GW, y + 28, g.dir, { anchor: "end", color: B.text, bold: true })}
                  <rect x={GX} y={y + 40} width={GW} height={13} rx={6.5} fill="rgba(255,255,255,0.1)" />
                  <rect x={GX} y={y + 40} width={GW * clamp(g.fill, 0, 1)} height={13} rx={6.5} fill={SYS[g.sys].c} />
                  {text(GX, y + 82, g.words[lvl]!, { color: B.text, size: Math.min(fsS, Math.floor(GW / (g.words[lvl]!.length * 0.53))) })}
                </g>
              );
            })}
          </g>

        </>
      ) : (
        bar((vbW - Math.min(700, vbW - 24)) / 2, 656, Math.min(700, vbW - 24))
      )}
    </SvgStage>
  );
}
