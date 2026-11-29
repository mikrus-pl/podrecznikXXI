/**
 * Laboratorium: otrzymywanie, zbieranie i identyfikacja H₂, O₂ i CO₂ (2D, SVG, bez three.js) – chemia kl. I LO,
 * lekcja „Laboratorium: otrzymujemy i porównujemy H₂, O₂ i CO₂”.
 *
 * Dwa etapy jednej sceny (`etap`):
 * 1. "zbieranie" – po lewej probówka reakcyjna w statywie z lejkiem i rurką odprowadzającą: na dnie ciało stałe
 *    (granulki Zn / czarny proszek MnO₂ / kawałki marmuru CaCO₃), lejkiem wpływa ciecz (HCl / H₂O₂ / HCl).
 *    Przycisk „Zbieraj gaz” (start / pauza / dalej / od nowa): pęcherzyki w naczyniu, drobiny gazu w rurce i probówka
 *    do zbierania ustawiona tak, jak wybrano (`zbieranie`): dnem do góry, dnem do dołu albo nad wodą (wanna).
 *    W probówce rysunek drobinowy: 8 miejsc, zapełnianych gazem od zamkniętego dna; reszta to powietrze
 *    (6 × N₂, 2 × O₂ – umownie ok. 4 : 1) albo woda. Gaz źle zbierany ucieka z probówki (drobiny wylatują wylotem).
 *    Nagłówek: M gazu z mas atomowych (H₂ 2 u, O₂ 32 u, CO₂ 44 u) wobec M powietrza ≈ 29 u (jak w lekcji)
 *    i stosunek (29 : 2 = 14,5×; 32 : 29 ≈ 1,1×; 44 : 29 ≈ 1,5×).
 *    Ile gazu zostaje (umowne, bez liczb w scenie): H₂ – dnem do góry prawie pełna, dnem do dołu ucieka, nad wodą pełna;
 *    O₂ – dnem do dołu zostaje trochę powietrza, dnem do góry powoli wypływa, nad wodą czysty (najdokładniej);
 *    CO₂ – dnem do dołu prawie pełna, dnem do góry „wylewa się”, nad wodą część się rozpuszcza.
 * 2. "proba" – probówka z zebranym gazem (zawartość zależy od `zbieranie`) i próba (`proba`):
 *    "plonace" – płonące łuczywko: H₂ – „szczeknięcie” przy wylocie probówki trzymanej dnem do góry, O₂ – płomień
 *    jaśnieje, CO₂ – gaśnie; "zarzace" – żarzące się łuczywko: O₂ – rozpala się jasnym płomieniem, CO₂ – żar gaśnie,
 *    H₂ – scena przypomina, że wodór bada się płonącym łuczywkiem; "wapienna" – gaz z rurki przez wodę wapienną:
 *    tylko CO₂ powoduje białe zmętnienie (osad CaCO₃). Gdy w probówce zostało głównie powietrze – „brak zmian”.
 *    Przycisk „Wykonaj próbę” (start / pauza / dalej / od nowa).
 * Bezpieczeństwo (z lekcji): okulary i rękawice; piktogram „łatwopalny” przy wodorze, „żrący” przy HCl.
 *
 * Elementy (id → YAML `parts`): "naczynie", "rurka", "probowka", "wanna", "masa", "rownanie", "lucywko",
 *   "woda-wapienna", "bhp".
 * Stan (`controls` / `state` / `params`):
 *   etap       ("zbieranie")   – "zbieranie" | "proba",
 *   gaz        ("H2")          – "H2" | "O2" | "CO2",
 *   zbieranie  ("dnem-do-gory") – "dnem-do-gory" | "dnem-do-dolu" | "nad-woda",
 *   proba      ("plonace")     – "plonace" | "zarzace" | "wapienna",
 *   gotowe     (false)         – stan po doświadczeniu (bez animacji), zanim uczeń kliknie przycisk,
 *   masy       (true)          – czy w nagłówku widać porównanie mas cząsteczkowych z powietrzem,
 *   opisy      (true)          – czy pod rysunkiem widać obserwacje i wnioski (false – zagadka w powtórce).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Babelek, Napis, Rown, naOdcinkach, ulamek } from "./ogniwo-volty-i-daniella-wspolne";
import { PiktogramZracy, Rownanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { C, FONT, Wzor, clamp, fmt, kolorPierwiastka, lerp, losowe } from "./svg-wspolne";
import { Drobina, FS, Plomien, PiktogramPalny, Probowka, Rurka, WnetrzeProbowki, masaCzasteczkowa, type WzorDrobiny } from "./gazy-powietrza-lab-wspolne";

const VB = "0 0 600 600";

type Gaz = "H2" | "O2" | "CO2";
type Sposob = "dnem-do-gory" | "dnem-do-dolu" | "nad-woda";
type Proba = "plonace" | "zarzace" | "wapienna";
type Ocena = "ok" | "zle" | "czesc";

const M_POW = 29;

interface DaneGazu {
  nazwa: string;
  ciecz: string;
  cialo: "Zn" | "MnO2" | "CaCO3";
  rownanie: string[];
  nad?: string;
  babelki: number;
  tempo: number;
  bhp: string;
  palny: boolean;
}
const GAZY: Record<Gaz, DaneGazu> = {
  H2: { nazwa: "wodór", ciecz: "HCl", cialo: "Zn", rownanie: ["Zn", "+", "2 HCl", "->", "ZnCl2", "+", "H2↑"], babelki: 10, tempo: 0.55, bhp: "wodór jest palny!", palny: true },
  O2: { nazwa: "tlen", ciecz: "H2O2", cialo: "MnO2", rownanie: ["2 H2O2", "->", "2 H2O", "+", "O2↑"], nad: "MnO2", babelki: 18, tempo: 0.85, bhp: "H₂O₂ drażni oczy", palny: false },
  CO2: { nazwa: "dwutlenek węgla", ciecz: "HCl", cialo: "CaCO3", rownanie: ["CaCO3", "+", "2 HCl", "->", "CaCl2", "+", "H2O", "+", "CO2↑"], babelki: 14, tempo: 0.7, bhp: "HCl jest żrący", palny: false },
};

/** Ile gazu (ułamek 8 miejsc w probówce) zostaje po zbieraniu – umowne, zgodne z kierunkiem z lekcji. */
const ZEBRANE: Record<Gaz, Record<Sposob, { f: number; ocena: Ocena; obs: string; dlaczego: string }>> = {
  H2: {
    "dnem-do-gory": { f: 1, ocena: "ok", obs: "wodór zostaje w probówce", dlaczego: "lżejszy H_{2} wypycha powietrze w dół" },
    "dnem-do-dolu": { f: 0, ocena: "zle", obs: "wodór ucieka do góry", dlaczego: "w probówce zostaje powietrze" },
    "nad-woda": { f: 1, ocena: "ok", obs: "wodór wypiera wodę", dlaczego: "H_{2} prawie nie rozpuszcza się w wodzie" },
  },
  O2: {
    "dnem-do-gory": { f: 0.25, ocena: "zle", obs: "tlen powoli wypływa w dół", dlaczego: "O_{2} jest trochę cięższy od powietrza" },
    "dnem-do-dolu": { f: 0.75, ocena: "ok", obs: "tlen wypycha powietrze górą", dlaczego: "mała różnica gęstości – zostaje trochę powietrza" },
    "nad-woda": { f: 1, ocena: "ok", obs: "czysty tlen – najdokładniej", dlaczego: "O_{2} słabo rozpuszcza się w wodzie" },
  },
  CO2: {
    "dnem-do-gory": { f: 0, ocena: "zle", obs: "ciężki CO_{2} wylewa się w dół", dlaczego: "w probówce zostaje powietrze" },
    "dnem-do-dolu": { f: 1, ocena: "ok", obs: "CO_{2} wypełnia probówkę od dna", dlaczego: "cięższy gaz wypycha powietrze górą" },
    "nad-woda": { f: 0.5, ocena: "czesc", obs: "część CO_{2} rozpuszcza się w wodzie", dlaczego: "zbierzesz mniej gazu – lepiej dnem do dołu" },
  },
};

const NAZWA_PROBY: Record<Proba, string> = { plonace: "próba: płonące łuczywko", zarzace: "próba: żarzące się łuczywko", wapienna: "próba: woda wapienna" };

/* czasy (s) */
const DUR_Z = 8;
const T_WLEW = 1.2;
const T_R0 = 1.0;
const T_F0 = 1.8;
const T_F1 = 7.2;
const DUR_L = 5;
const T_K = 1.8;
const DUR_W = 6.5;

/* geometria */
const VX = 95;
const VTOP = 176;
const VH = 200;
const VBOT = VTOP + VH;
const VR = 28;
const CX = 440;
const KX = CX - 22; // rurka w probówce przy lewej ściance
const N_MIEJSC = 8;
/** powietrze: 6 × N₂, 2 × O₂ (umownie ok. 4 : 1, jak 78 % : 21 %) */
const POWIETRZE: WzorDrobiny[] = ["N2", "N2", "O2", "N2", "N2", "N2", "O2", "N2"];

interface Uklad {
  wylot: number;
  dno: number;
  sciezka: [number, number][];
}
const START: [number, number] = [VX + 11, VTOP - 12];
const UKLADY: Record<Sposob, Uklad> = {
  "dnem-do-dolu": { wylot: 150, dno: 362, sciezka: [START, [VX + 11, 118], [KX, 118], [KX, 330]] },
  "dnem-do-gory": { wylot: 300, dno: 100, sciezka: [START, [VX + 11, 130], [300, 130], [300, 352], [KX, 352], [KX, 288]] },
  "nad-woda": { wylot: 372, dno: 140, sciezka: [START, [VX + 11, 130], [312, 130], [312, 394], [KX, 394], [KX, 356]] },
};
const WANNA = { x1: 290, x2: 590, gora: 300, dol: 412, lustro: 318 };

function miejsce(u: Uklad, k: number): [number, number] {
  const dol = u.dno > u.wylot;
  const y = dol ? u.dno - 24 - k * 22 : u.dno + 24 + k * 22;
  return [CX + 7 + (k % 2 ? 6 : -4), y];
}

/* ───────────────────────── rysunki ───────────────────────── */

function Statyw() {
  return (
    <g pointerEvents="none">
      <rect x={8} y={404} width={168} height={10} rx={3} fill={C.panel} stroke={C.line} />
      <line x1={26} y1={104} x2={26} y2={404} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
      <line x1={26} y1={238} x2={VX - VR} y2={238} stroke={C.dim} strokeWidth={4} />
      <rect x={VX - VR - 8} y={230} width={10} height={16} rx={2} fill={C.dim} />
    </g>
  );
}

function CialoStale({ gaz, postep }: { gaz: Gaz; postep: number }) {
  const g = GAZY[gaz];
  if (g.cialo === "MnO2") {
    // katalizator – nie ubywa
    return (
      <g pointerEvents="none">
        <ellipse cx={VX} cy={VBOT - 12} rx={20} ry={6} fill="#24232c" stroke="rgba(255,255,255,0.3)" />
        {[-12, -4, 5, 13].map((dx) => (
          <circle key={dx} cx={VX + dx} cy={VBOT - 16 + (dx % 3)} r={2.4} fill="#24232c" />
        ))}
      </g>
    );
  }
  const s = 1 - (g.cialo === "Zn" ? 0.15 : 0.3) * postep;
  if (g.cialo === "Zn") {
    const fill = kolorPierwiastka("Zn");
    return (
      <g pointerEvents="none">
        {[
          [-11, -14],
          [8, -12],
          [-1, -28],
        ].map(([dx, dy], i) => (
          <ellipse key={i} cx={VX + dx!} cy={VBOT + dy!} rx={9 * s} ry={7 * s} fill={fill} stroke="rgba(255,255,255,0.5)" strokeWidth={1.2} />
        ))}
      </g>
    );
  }
  return (
    <g pointerEvents="none">
      {[
        [-10, -14, 0],
        [9, -13, 1],
        [0, -30, 2],
      ].map(([dx, dy, k]) => (
        <path
          key={k}
          d={`M${VX + dx! - 10 * s},${VBOT + dy! + 4 * s} L${VX + dx! - 6 * s},${VBOT + dy! - 7 * s} L${VX + dx! + 7 * s},${VBOT + dy! - 8 * s} L${VX + dx! + 10 * s},${VBOT + dy! + 5 * s} Z`}
          fill={C.osad}
          stroke="rgba(255,255,255,0.5)"
          strokeWidth={1.2}
        />
      ))}
    </g>
  );
}

/** Probówka reakcyjna z lejkiem, korkiem, cieczą i pęcherzykami. `t` – czas od początku doświadczenia. */
function Naczynie({ gaz, t, koniec }: { gaz: Gaz; t: number; koniec: number }) {
  const g = GAZY[gaz];
  const lev = clamp(t / T_WLEW, 0, 1) * 0.42;
  const ly = VBOT - VH * lev;
  const tau = t - T_R0;
  const postep = clamp(tau / (koniec - T_R0), 0, 1);
  const rnd = losowe(gaz.length * 31 + g.babelki);
  const babelki: ReactElement[] = [];
  if (tau > 0 && lev > 0.1) {
    for (let i = 0; i < g.babelki; i++) {
      const phi = rnd();
      const xo = (rnd() * 2 - 1) * (VR * 0.6);
      const br = 2.5 + rnd() * 3;
      const s = g.tempo * (0.75 + rnd() * 0.5);
      const u = tau * s + phi;
      const f = ulamek(u);
      if ((Math.floor(u) - phi) / s < 0) continue;
      babelki.push(<Babelek key={i} x={VX + xo * (0.5 + 0.5 * f)} y={lerp(VBOT - 14, ly + 3, f)} r={br} opacity={f > 0.85 ? (1 - f) / 0.15 : 1} />);
    }
  }
  // piana nad roztworem H₂O₂ (szybki rozkład)
  const piana: ReactElement[] = [];
  if (gaz === "O2" && tau > 0) {
    const n = Math.round(clamp(tau / 1.2, 0, 1) * 9);
    for (let i = 0; i < n; i++) piana.push(<Babelek key={`p${i}`} x={VX - VR + 7 + i * 5.6} y={ly - 3 - (i % 3) * 4} r={3.2} />);
  }
  const strumien = t > 0 && t < T_WLEW;
  return (
    <g>
      <Statyw />
      <CialoStale gaz={gaz} postep={postep} />
      {lev > 0 && <WnetrzeProbowki cx={VX} wylot={VTOP} dno={VBOT} r={VR} y1={ly} y2={VBOT} fill={C.woda} />}
      {lev > 0 && <line x1={VX - VR + 2} y1={ly} x2={VX + VR - 2} y2={ly} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />}
      {babelki}
      {piana}
      <Probowka cx={VX} wylot={VTOP} dno={VBOT} r={VR} />
      {/* lejek */}
      <path d={`M${VX - 38},86 L${VX + 18},86 L${VX - 6},114 L${VX - 14},114 Z`} fill={t < T_WLEW ? C.woda : "none"} stroke={C.szklo} strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />
      <line x1={VX - 10} y1={114} x2={VX - 10} y2={VBOT - 56} stroke={C.szklo} strokeWidth={6} strokeLinecap="round" pointerEvents="none" />
      {strumien && <line x1={VX - 10} y1={116} x2={VX - 10} y2={ly} stroke={C.wodaBrzeg} strokeWidth={3} pointerEvents="none" />}
      {/* korek */}
      <rect x={VX - VR - 3} y={VTOP - 12} width={VR * 2 + 6} height={24} rx={4} fill="#7d6e5c" stroke="rgba(255,255,255,0.25)" pointerEvents="none" />
      {/* niewidoczne pole kliknięcia */}
      <rect x={VX - 46} y={84} width={92} height={VH + 120} fill="transparent" />
    </g>
  );
}

/** Drobiny gazu płynące rurką (dwie naraz, cyklicznie). */
function DrobinyWRurce({ gaz, sciezka, tau, widoczne }: { gaz: Gaz; sciezka: [number, number][]; tau: number; widoczne: boolean }) {
  if (!widoczne || tau <= 0) return null;
  return (
    <g>
      {[0, 0.5].map((k) => {
        const u = ulamek(tau * 0.32 + k);
        const [x, y] = naOdcinkach(sciezka, u);
        return <Drobina key={k} wzor={gaz} x={x} y={y} s={0.62} />;
      })}
    </g>
  );
}

/** Drobiny gazu uciekające wylotem źle ustawionej probówki. */
function Ucieczka({ gaz, u: uk, tau, widoczne }: { gaz: Gaz; u: Uklad; tau: number; widoczne: boolean }) {
  if (!widoczne || tau <= 0) return null;
  const koniec = uk.sciezka[uk.sciezka.length - 1]!;
  const wGore = gaz === "H2";
  const out: ReactElement[] = [];
  for (let i = 0; i < 3; i++) {
    const f = ulamek(tau * 0.45 + i / 3);
    const y0 = koniec[1];
    const y1 = wGore ? Math.min(uk.wylot, uk.dno) - 70 : Math.max(uk.wylot, uk.dno) + 80;
    const x = lerp(koniec[0] + 14, CX + (i - 1) * 16, f);
    const y = lerp(y0, y1, smooth(f));
    out.push(<Drobina key={i} wzor={gaz} x={x} y={y} s={0.8} opacity={f > 0.7 ? (1 - f) / 0.3 : 1} />);
  }
  return <g>{out}</g>;
}

/** Zawartość probówki do zbierania: 8 miejsc od zamkniętego dna – gaz, a dalej powietrze albo woda. */
function Zawartosc({ gaz, uk, f, woda, gazOpacity = 1 }: { gaz: Gaz; uk: Uklad; f: number; woda: boolean; gazOpacity?: number }) {
  const dol = uk.dno > uk.wylot;
  const n = f * N_MIEJSC;
  const out: ReactElement[] = [];
  if (woda) {
    // woda od granicy gazu do wylotu (probówka odwrócona w wannie)
    const dl = Math.abs(uk.wylot - uk.dno);
    const granica = uk.dno + (dol ? -1 : 1) * Math.min(dl, 10 + (f * (dl - 10)));
    out.push(<WnetrzeProbowki key="w" cx={CX} wylot={uk.wylot} dno={uk.dno} y1={granica} y2={uk.wylot} fill={C.woda} />);
    if (f < 0.999) out.push(<line key="l" x1={CX - 32} y1={granica} x2={CX + 32} y2={granica} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />);
  }
  for (let k = 0; k < N_MIEJSC; k++) {
    const [x, y] = miejsce(uk, k);
    if (k < n - 0.5) out.push(<Drobina key={k} wzor={gaz} x={x} y={y} s={0.85} opacity={gazOpacity} />);
    else if (!woda) out.push(<Drobina key={k} wzor={POWIETRZE[k]!} x={x} y={y} s={0.85} opacity={0.75} />);
  }
  return <g>{out}</g>;
}

function Wanna() {
  return (
    <g pointerEvents="none">
      <rect x={WANNA.x1 + 2} y={WANNA.lustro} width={WANNA.x2 - WANNA.x1 - 4} height={WANNA.dol - WANNA.lustro - 2} fill={C.woda} />
      <line x1={WANNA.x1 + 2} y1={WANNA.lustro} x2={WANNA.x2 - 2} y2={WANNA.lustro} stroke={C.wodaBrzeg} strokeWidth={2} />
      <path d={`M${WANNA.x1},${WANNA.gora} L${WANNA.x1},${WANNA.dol} L${WANNA.x2},${WANNA.dol} L${WANNA.x2},${WANNA.gora}`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
    </g>
  );
}

function Uchwyt({ y }: { y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={504} y={404} width={86} height={10} rx={3} fill={C.panel} stroke={C.line} />
      <line x1={572} y1={96} x2={572} y2={404} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
      <line x1={CX + 34} y1={y} x2={572} y2={y} stroke={C.dim} strokeWidth={4} />
    </g>
  );
}

/** Łuczywko: patyczek od czubka (tx, ty) w kierunku (dx, dy); płomień / żar na czubku. */
function Luczywko({ tx, ty, dx, dy, L, plomien, zar, jasny }: { tx: number; ty: number; dx: number; dy: number; L: number; plomien: number; zar: number; jasny?: boolean }) {
  return (
    <g pointerEvents="none">
      <line x1={tx} y1={ty} x2={tx + dx * L} y2={ty + dy * L} stroke="#b8925f" strokeWidth={7} strokeLinecap="round" />
      <line x1={tx} y1={ty} x2={tx + dx * 14} y2={ty + dy * 14} stroke="#3a2a20" strokeWidth={7} strokeLinecap="round" />
      {zar > 0.02 && <circle cx={tx} cy={ty} r={5.5} fill="#ff5a2a" stroke={C.hot} strokeWidth={2} opacity={zar} />}
      <Plomien x={tx} y={ty} s={plomien} jasny={jasny} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function GazyPowietrzaLab() {
  const scene = useScene();
  const etap = String(useSceneValue<string>("etap", "zbieranie")) === "proba" ? "proba" : "zbieranie";
  const gRaw = String(useSceneValue<string>("gaz", "H2"));
  const gaz: Gaz = gRaw === "O2" || gRaw === "CO2" ? gRaw : "H2";
  const sRaw = String(useSceneValue<string>("zbieranie", "dnem-do-gory"));
  const sposob: Sposob = sRaw === "dnem-do-dolu" || sRaw === "nad-woda" ? sRaw : "dnem-do-gory";
  const pRaw = String(useSceneValue<string>("proba", "plonace"));
  const proba: Proba = pRaw === "zarzace" || pRaw === "wapienna" ? pRaw : "plonace";
  const gotowe = Boolean(useSceneValue<boolean>("gotowe", false));
  const masy = Boolean(useSceneValue<boolean>("masy", true));
  const opisy = Boolean(useSceneValue<boolean>("opisy", true));

  const dur = etap === "zbieranie" ? DUR_Z : proba === "wapienna" ? DUR_W : DUR_L;
  const play = usePlay(`${etap}|${gaz}|${sposob}|${proba}|${scene.step}`, dur, scene.motion > 0);
  const t = play.faza === "idle" ? (gotowe ? dur : 0) : play.t;
  const koniec = t >= dur - 0.01;
  const g = GAZY[gaz];
  const z = ZEBRANE[gaz][sposob];
  const M = masaCzasteczkowa(gaz);

  /* nagłówek */
  const lzejszy = M < M_POW;
  const stosunek = lzejszy ? M_POW / M : M / M_POW;
  const naglowek = (
    <g>
      <Wzor x={20} y={46} s={gaz} size={38} weight={700} />
      <Napis x={gaz === "CO2" ? 104 : 86} y={44} size={FS.big - 4} color={C.text} weight={600}>
        {g.nazwa}
      </Napis>
      {etap === "proba" && (
        <Napis x={proba === "wapienna" ? 590 : 20} y={84} anchor={proba === "wapienna" ? "end" : "start"} size={FS.small} color={C.muted}>
          {NAZWA_PROBY[proba]}
        </Napis>
      )}
      {etap === "zbieranie" && masy && (
        <SvgPart id="masa" anchor={[568, 96]}>
          <Rown x={590} y={38} s={`M = ${M} u`} size={FS.txt + 2} anchor="end" weight={700} color={C.accent} />
          <Rown x={590} y={70} s={`${fmt(stosunek, 1)}× ${lzejszy ? "lżejszy" : "cięższy"} od powietrza (29 u)`} size={FS.small} anchor="end" color={C.muted} weight={500} />
        </SvgPart>
      )}
    </g>
  );

  /* przycisk i bezpieczeństwo */
  const btn = napisGuzika(play.faza, etap === "zbieranie" ? (gotowe ? "Zbieraj od nowa" : "Zbieraj gaz") : gotowe ? "Próba od nowa" : "Wykonaj próbę", "Od nowa");
  const pikto = g.palny && (etap === "zbieranie" || proba === "plonace") ? "palny" : g.ciecz === "HCl" && (etap === "zbieranie" || proba === "wapienna") ? "zracy" : null;
  const stopka = (
    <g>
      <Guzik x={14} y={528} w={236} h={64} label={btn} onClick={play.toggle} />
      <SvgPart id="bhp" anchor={[576, 506]}>
        <Napis x={pikto ? 526 : 588} y={552} anchor="end" color={C.muted} size={FS.small}>
          okulary i rękawice
        </Napis>
        <Napis x={pikto ? 526 : 588} y={580} anchor="end" color={g.palny ? C.plus : C.muted} size={FS.small} weight={g.palny ? 700 : 500}>
          {g.bhp}
        </Napis>
        {pikto === "palny" && <PiktogramPalny x={562} y={562} r={25} />}
        {pikto === "zracy" && <PiktogramZracy x={562} y={562} r={25} />}
      </SvgPart>
    </g>
  );

  /* opis pod rysunkiem */
  const opisBlok = (obs: string, dlaczego: string, kolor: string) =>
    opisy ? (
      <g>
        <Rown x={300} y={474} s={obs} size={FS.txt} color={kolor} weight={700} />
        <Rown x={300} y={504} s={dlaczego} size={FS.small} color={C.muted} weight={500} />
      </g>
    ) : null;

  /* ───── etap 1: otrzymywanie i zbieranie ───── */
  if (etap === "zbieranie") {
    const uk = UKLADY[sposob];
    const tauF = t - T_F0;
    const fNow = z.f * smooth(clamp(tauF / (T_F1 - T_F0), 0, 1));
    const ruch = t > T_F0 - 0.4 && !koniec;
    const ucieka = z.ocena === "zle" && ruch;
    const czesc = z.ocena === "czesc" && ruch;
    const rnd = losowe(77);
    return (
      <SvgStage viewBox={VB} role="img" aria-label={`Otrzymywanie i zbieranie: ${g.nazwa}, probówka ${sposob === "nad-woda" ? "nad wodą" : sposob.replace(/-/g, " ")}.`}>
        {naglowek}
        <SvgPart id="naczynie" anchor={[150, 330]}>
          <Naczynie gaz={gaz} t={t} koniec={DUR_Z} />
        </SvgPart>
        {sposob === "nad-woda" ? (
          <SvgPart id="wanna" anchor={[566, 344]}>
            <Wanna />
          </SvgPart>
        ) : (
          <Uchwyt y={(uk.wylot + uk.dno) / 2} />
        )}
        <SvgPart id="rurka" anchor={[210, 130]}>
          <Rurka pts={uk.sciezka} />
          <DrobinyWRurce gaz={gaz} sciezka={uk.sciezka} tau={t - (T_F0 - 0.4)} widoczne={ruch} />
        </SvgPart>
        <SvgPart id="probowka" anchor={[CX + 58, Math.min(uk.wylot, uk.dno) + 18]}>
          <Zawartosc gaz={gaz} uk={uk} f={fNow} woda={sposob === "nad-woda"} />
          <Probowka cx={CX} wylot={uk.wylot} dno={uk.dno} />
          <Ucieczka gaz={gaz} u={uk} tau={t - T_F0} widoczne={ucieka} />
          {czesc &&
            [0, 1, 2].map((i) => {
              // pęcherzyki CO₂ maleją w wodzie – część gazu się rozpuszcza
              const f = ulamek((t - T_F0) * 0.6 + i / 3 + rnd() * 0.1);
              return <circle key={i} cx={KX + 4 + i * 9} cy={lerp(354, 330, f)} r={6 * (1 - f)} fill="none" stroke={C.text} strokeWidth={1.4} opacity={0.8} pointerEvents="none" />;
            })}
          <rect x={CX - 40} y={Math.min(uk.wylot, uk.dno) - 8} width={80} height={Math.abs(uk.wylot - uk.dno) + 16} fill="transparent" />
        </SvgPart>
        {opisy && (
          <SvgPart id="rownanie" anchor={[576, 418]}>
            <Rownanie x={300} y={436} czesci={g.rownanie} nad={g.nad} size={24} maxW={540} />
          </SvgPart>
        )}
        {koniec ? (
          opisBlok(z.obs, z.dlaczego, z.ocena === "ok" ? C.accent : z.ocena === "czesc" ? C.light : C.plus)
        ) : (
          opisy && (
            <Napis x={300} y={488} anchor="middle" color={C.muted} size={FS.small}>
              {t > 0 ? "patrz, gdzie zbierają się drobiny gazu" : "kliknij „Zbieraj gaz”"}
            </Napis>
          )
        )}
        {stopka}
      </SvgStage>
    );
  }

  /* ───── etap 2: próba z wodą wapienną ───── */
  if (proba === "wapienna") {
    const sciezka: [number, number][] = [START, [VX + 11, 118], [CX - 10, 118], [CX - 10, 340]];
    const wylot = 150;
    const dno = 362;
    const ly = dno - (dno - wylot) * 0.55;
    const tb = t - 1.6;
    const mety = gaz === "CO2" ? clamp((t - 2.2) / 3.8, 0, 1) * 0.72 : 0;
    const babelki: ReactElement[] = [];
    if (tb > 0 && !koniec) {
      for (let i = 0; i < 6; i++) {
        const f = ulamek(tb * 0.7 + i / 6);
        babelki.push(<Babelek key={i} x={CX - 10 + Math.sin(i * 2.1) * 8 * f} y={lerp(344, ly + 4, f)} r={3 + (i % 3)} />);
      }
    }
    return (
      <SvgStage viewBox={VB} role="img" aria-label={`Próba z wodą wapienną: ${g.nazwa}.`}>
        {naglowek}
        <SvgPart id="naczynie" anchor={[150, 330]}>
          <Naczynie gaz={gaz} t={t} koniec={DUR_W} />
        </SvgPart>
        <Uchwyt y={300} />
        <SvgPart id="woda-wapienna" anchor={[CX + 58, 168]}>
          <WnetrzeProbowki cx={CX} wylot={wylot} dno={dno} y1={ly} y2={dno} fill={C.woda} />
          {mety > 0 && <WnetrzeProbowki cx={CX} wylot={wylot} dno={dno} y1={ly} y2={dno} fill={`rgba(243,241,234,${mety.toFixed(3)})`} />}
          <line x1={CX - 32} y1={ly} x2={CX + 32} y2={ly} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />
          {babelki}
          <Probowka cx={CX} wylot={wylot} dno={dno} />
          <Rown x={CX + 44} y={196} s="woda" size={FS.small} color={C.muted} weight={600} anchor="start" />
          <Rown x={CX + 44} y={222} s="wapienna" size={FS.small} color={C.muted} weight={600} anchor="start" />
          <Rown x={CX + 44} y={250} s="Ca(OH)_{2}" size={FS.small} color={C.muted} weight={600} anchor="start" />
          <rect x={CX - 40} y={wylot - 8} width={80} height={dno - wylot + 16} fill="transparent" />
        </SvgPart>
        <SvgPart id="rurka" anchor={[210, 104]}>
          <Rurka pts={sciezka} />
          <DrobinyWRurce gaz={gaz} sciezka={sciezka} tau={t - 1.2} widoczne={t > 1.2 && !koniec} />
        </SvgPart>
        {t >= DUR_W - 0.01 ? (
          gaz === "CO2" ? (
            opisBlok("woda wapienna mętnieje na biało", "wytrąca się osad CaCO_{3} – to na pewno CO_{2}", C.accent)
          ) : (
            opisBlok("woda wapienna zostaje klarowna", "brak mętnienia – to nie jest CO_{2}", C.text)
          )
        ) : (
          opisy && (
            <Napis x={300} y={488} anchor="middle" color={C.muted} size={FS.small}>
              {t > 0 ? "gaz przepływa przez wodę wapienną" : "kliknij „Wykonaj próbę”"}
            </Napis>
          )
        )}
        {opisy && (
          <SvgPart id="rownanie" anchor={[576, 418]}>
            <Rownanie x={300} y={436} czesci={g.rownanie} nad={g.nad} size={24} maxW={540} />
          </SvgPart>
        )}
        {stopka}
      </SvgStage>
    );
  }

  /* ───── etap 2: próba z łuczywkiem ───── */
  const PX = 250;
  // probówka trzymana tak jak przy zbieraniu (nad wodą: H₂ dnem do góry, O₂ i CO₂ dnem do dołu)
  const dnemDoGory = sposob === "dnem-do-gory" || (sposob === "nad-woda" && gaz === "H2");
  const wylot = dnemDoGory ? 330 : 130;
  const dno = dnemDoGory ? 110 : 352;
  const ukP: Uklad = { wylot, dno, sciezka: [] };
  const pelna = z.f >= 0.5;
  const zlaProba = gaz === "H2" && proba === "zarzace";
  const p = clamp(t / T_K, 0, 1);
  const q = smooth(p);
  const tk = t - T_K; // czas od zetknięcia
  // ruch łuczywka
  const start: [number, number] = dnemDoGory ? [PX + 190, wylot + 40] : [PX + 150, 60];
  const cel: [number, number] = dnemDoGory ? [PX + 2, wylot + 10] : [PX + 4, wylot + 72];
  const kier: [number, number] = dnemDoGory ? [0.92, 0.39] : [0.2, -0.98];
  const dlug = dnemDoGory ? 170 : 230;
  const tx = zlaProba ? start[0] : lerp(start[0], cel[0], q);
  const ty = zlaProba ? start[1] : lerp(start[1], cel[1], q);
  // płomień / żar
  let plomien = proba === "plonace" ? 1 : 0;
  let zar = proba === "zarzace" ? 1 : 0;
  let jasny = false;
  let wybuch = 0;
  let opis: { obs: string; dlaczego: string; kolor: string } | null = null;
  if (zlaProba) {
    opis = { obs: "wodór badamy płonącym łuczywkiem", dlaczego: "przełącz próbę na płonące łuczywko", kolor: C.light };
  } else if (!pelna) {
    opis = { obs: "brak zmian – jak w zwykłym powietrzu", dlaczego: "gaz uciekł – zmień sposób zbierania", kolor: C.plus };
  } else if (gaz === "H2") {
    wybuch = tk > 0 ? clamp(1 - tk / 0.9, 0, 1) : 0;
    opis = { obs: "głośne „szczeknięcie” przy wylocie", dlaczego: "wodór jest palny i lżejszy od powietrza", kolor: C.accent };
  } else if (gaz === "O2") {
    const k = clamp(tk / 0.9, 0, 1);
    if (proba === "zarzace") {
      zar = 1 - k;
      plomien = smooth(k) * 1.5;
      opis = { obs: "żarzące łuczywko rozpala się płomieniem", dlaczego: "tlen nie pali się, ale podtrzymuje spalanie", kolor: C.accent };
    } else {
      plomien = 1 + 0.5 * smooth(k);
      opis = { obs: "płomień staje się jaśniejszy i większy", dlaczego: "tlen nie pali się, ale podtrzymuje spalanie", kolor: C.accent };
    }
    jasny = k > 0.3;
  } else {
    const k = clamp(tk / 0.6, 0, 1);
    if (proba === "zarzace") {
      zar = 1 - k;
      opis = { obs: "żar natychmiast gaśnie", dlaczego: "CO_{2} nie pali się i nie podtrzymuje spalania", kolor: C.accent };
    } else {
      plomien = 1 - k;
      opis = { obs: "płomień natychmiast gaśnie", dlaczego: "CO_{2} nie pali się i nie podtrzymuje spalania", kolor: C.accent };
    }
  }
  const dym = !zlaProba && pelna && gaz === "CO2" && tk > 0.4;
  const wynikGotowy = t >= DUR_L - 0.01 || (zlaProba && t > 0);
  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${NAZWA_PROBY[proba]}: ${g.nazwa}.`}>
      {naglowek}
      <SvgPart id="probowka" anchor={[PX - 62, Math.min(wylot, dno) + 18]}>
        <g transform={`translate(${PX - CX} 0)`}>
          <Zawartosc gaz={gaz} uk={ukP} f={z.f} woda={false} gazOpacity={gaz === "H2" && wybuch > 0 ? 0.3 + 0.7 * (1 - clamp(tk / 0.6, 0, 1)) : gaz === "H2" && pelna && tk > 0.6 ? 0.3 : 1} />
          <Probowka cx={CX} wylot={wylot} dno={dno} />
        </g>
        <Napis x={PX - 54} y={(wylot + dno) / 2 + 8} anchor="end" color={C.muted} size={FS.small}>
          {dnemDoGory ? "dnem do góry" : "dnem do dołu"}
        </Napis>
        <rect x={PX - 40} y={Math.min(wylot, dno) - 8} width={80} height={Math.abs(wylot - dno) + 16} fill="transparent" />
      </SvgPart>
      <SvgPart id="lucywko" anchor={[540, 250]}>
        <Luczywko tx={tx} ty={ty} dx={kier[0]} dy={kier[1]} L={dlug} plomien={plomien} zar={zar} jasny={jasny} />
        {dym && <path d={`M${cel[0]},${cel[1] - 6} q-10,-20 0,-40 q10,-20 0,-44`} fill="none" stroke={C.muted} strokeWidth={3} strokeLinecap="round" opacity={0.6 * clamp((tk - 0.4) / 0.6, 0, 1)} pointerEvents="none" />}
      </SvgPart>
      {wybuch > 0 && (
        <g pointerEvents="none" opacity={wybuch}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const r1 = 16 + 16 * (1 - wybuch);
            const r2 = r1 + 18;
            return <line key={i} x1={PX + Math.cos(a) * r1} y1={wylot + Math.sin(a) * r1} x2={PX + Math.cos(a) * r2} y2={wylot + Math.sin(a) * r2} stroke={C.light} strokeWidth={3} strokeLinecap="round" />;
          })}
        </g>
      )}
      {gaz === "H2" && pelna && !zlaProba && tk > 0 && (
        <text x={PX + 66} y={wylot - 26} fontSize={FS.big} fontWeight={800} fill={C.light} fontFamily={FONT} pointerEvents="none" opacity={clamp(tk / 0.2, 0, 1)}>
          „szczek!”
        </text>
      )}
      {opisy && (
        <SvgPart id="rownanie" anchor={[576, 418]}>
          {gaz === "H2" ? <Rownanie x={300} y={436} czesci={["2 H2", "+", "O2", "->", "2 H2O"]} size={24} maxW={540} /> : <Rownanie x={300} y={436} czesci={g.rownanie} nad={g.nad} size={24} maxW={540} />}
        </SvgPart>
      )}
      {wynikGotowy && opis ? (
        opisBlok(opis.obs, opis.dlaczego, opis.kolor)
      ) : (
        opisy && (
          <Napis x={300} y={488} anchor="middle" color={C.muted} size={FS.small}>
            {t > 0 ? "obserwuj płomień" : "kliknij „Wykonaj próbę”"}
          </Napis>
        )
      )}
      {stopka}
    </SvgStage>
  );
}
