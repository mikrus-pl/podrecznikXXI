/**
 * Strącanie osadów (2D, SVG) – zmieszanie dwóch klarownych roztworów elektrolitów na dwóch poziomach naraz:
 * - z lewej probówki (poziom makro): roztwór B wlewa się do A, pojawia się zmętnienie, osad opada na dno; barwy
 *   roztworów i osadów jak w lekcji (CuSO₄ niebieski, FeCl₃ żółtobrązowy; Cu(OH)₂ niebieski galaretowaty, Fe(OH)₃
 *   czerwonobrunatny galaretowaty, AgCl biały serowaty, PbI₂ intensywnie żółty, CaCO₃ i BaSO₄ białe drobnokrystaliczne),
 * - z prawej powiększenie (poziom drobin): dwie porcje roztworu łączą się w jedną, cztery rodzaje jonów mieszają się,
 *   kation z A i anion z B łączą się w obojętne „jednostki” osadu i opadają, jony widzowie dalej pływają.
 *   Kolory drobin – umowne kolory pierwiastków (jak w innych scenach chemii), ładunek w kółeczku.
 * - pod spodem panel: krzyżówka jonów z tabeli rozpuszczalności (R / T / N, nowe pary podświetlone), równania
 *   (cząsteczkowe i jonowe skrócone, jony widzowie) albo karta obserwacji (obserwacja ↔ wniosek, jak w laboratorium).
 * Przycisk „Zmieszaj” (pauza / dalej / od nowa) odtwarza przebieg; przy ograniczeniu ruchu od razu stan końcowy.
 * Liczba drobin = małe wielokrotności wzoru (stosunek jonów jak we wzorach), roztwory zmieszane stechiometrycznie.
 *
 * Elementy (id → YAML `parts`): "probowki", "jony-widzowie", "osad", "tabela", "rownania", "obserwacje"
 *   (panel widać jeden naraz – według `panel`).
 * Stan (`controls` / `state` / `params`):
 *   para  ("cuso4-naoh") – "cuso4-naoh" | "fecl3-naoh" | "agno3-nacl" | "pbno32-ki" | "cacl2-na2co3" |
 *                          "bacl2-na2so4" | "nacl-kno3" (próba kontrolna – osad nie powstaje),
 *   etap  (0)            – stan bez odtwarzania: 0 osobne roztwory, 1 zmieszane jony (przed strąceniem), 2 osad,
 *   panel ("tabela")     – "tabela" | "rownania" | "obserwacje" | "brak",
 *   bhp   (false)        – piktogram substancji żrącej przy NaOH i AgNO₃ (laboratorium).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, clamp, lerp, losowe } from "./svg-wspolne";
import { BARWA, FS, Jon, PiktogramZracy, Probowka, Rownanie, Tekst, VB, promienJonu, type Wyglad } from "./stracanie-osadow-wspolne";

type Rozp = "R" | "T" | "N";

interface Sol {
  wzor: string;
  kat: string;
  qk: number;
  nk: number;
  an: string;
  qa: number;
  na: number;
  /** ile „jednostek wzoru” w modelu */
  ile: number;
  barwa?: string;
}

interface Para {
  A: Sol;
  B: Sol;
  /** osad = kation z A + anion z B (we wszystkich parach z lekcji); null – próba kontrolna */
  osad: null | { wzor: string; nk: number; na: number; ile: number; barwa: string; wyglad: Wyglad };
  /** krzyżówka: kation A + anion B, kation B + anion A */
  AB: { wzor: string; r: Rozp };
  BA: { wzor: string; r: Rozp };
  czast: string[];
  skroc: string[] | null;
  widzowie: string[];
  obs0: string[];
  obs: string[];
  wniosek: string[];
  /** substancja żrąca (piktogram w laboratorium) */
  bhp?: "A" | "B";
}

const BEZB = ["A i B: klarowne, bezbarwne"];

const PARY: Record<string, Para> = {
  "cuso4-naoh": {
    A: { wzor: "CuSO4", kat: "Cu", qk: 2, nk: 1, an: "SO4", qa: -2, na: 1, ile: 3, barwa: BARWA.miedz },
    B: { wzor: "NaOH", kat: "Na", qk: 1, nk: 1, an: "OH", qa: -1, na: 1, ile: 6 },
    osad: { wzor: "Cu(OH)2", nk: 1, na: 2, ile: 3, barwa: BARWA.CuOH2, wyglad: "galaretowaty" },
    AB: { wzor: "Cu(OH)2", r: "N" },
    BA: { wzor: "Na2SO4", r: "R" },
    czast: ["CuSO4", "+", "2NaOH", "→", "Cu(OH)2↓", "+", "Na2SO4"],
    skroc: ["Cu^2+", "+", "2OH^-", "→", "Cu(OH)2↓"],
    widzowie: ["Na^+", "i", "SO4^2-"],
    obs0: ["A: klarowny, niebieski", "B: klarowny, bezbarwny"],
    obs: ["niebieski, galaretowaty osad;", "ciecz nad osadem bezbarwna"],
    wniosek: ["jony", "Cu^2+", "i", "OH^-", "tworzą", "osad", "Cu(OH)2↓"],
    bhp: "B",
  },
  "fecl3-naoh": {
    A: { wzor: "FeCl3", kat: "Fe", qk: 3, nk: 1, an: "Cl", qa: -1, na: 3, ile: 2, barwa: BARWA.zelazo3 },
    B: { wzor: "NaOH", kat: "Na", qk: 1, nk: 1, an: "OH", qa: -1, na: 1, ile: 6 },
    osad: { wzor: "Fe(OH)3", nk: 1, na: 3, ile: 2, barwa: BARWA.FeOH3, wyglad: "galaretowaty" },
    AB: { wzor: "Fe(OH)3", r: "N" },
    BA: { wzor: "NaCl", r: "R" },
    czast: ["FeCl3", "+", "3NaOH", "→", "Fe(OH)3↓", "+", "3NaCl"],
    skroc: ["Fe^3+", "+", "3OH^-", "→", "Fe(OH)3↓"],
    widzowie: ["Na^+", "i", "Cl^-"],
    obs0: ["A: klarowny, żółtobrązowy", "B: klarowny, bezbarwny"],
    obs: ["czerwonobrunatny (rdzawy), galaretowaty", "osad; ciecz nad nim jaśnieje"],
    wniosek: ["jony", "Fe^3+", "i", "OH^-", "tworzą", "osad", "Fe(OH)3↓"],
    bhp: "B",
  },
  "agno3-nacl": {
    A: { wzor: "AgNO3", kat: "Ag", qk: 1, nk: 1, an: "NO3", qa: -1, na: 1, ile: 4 },
    B: { wzor: "NaCl", kat: "Na", qk: 1, nk: 1, an: "Cl", qa: -1, na: 1, ile: 4 },
    osad: { wzor: "AgCl", nk: 1, na: 1, ile: 4, barwa: BARWA.AgCl, wyglad: "serowaty" },
    AB: { wzor: "AgCl", r: "N" },
    BA: { wzor: "NaNO3", r: "R" },
    czast: ["AgNO3", "+", "NaCl", "→", "AgCl↓", "+", "NaNO3"],
    skroc: ["Ag^+", "+", "Cl^-", "→", "AgCl↓"],
    widzowie: ["Na^+", "i", "NO3^-"],
    obs0: BEZB,
    obs: ["biały, serowaty (kłaczkowaty) osad;", "na świetle stopniowo szarzeje"],
    wniosek: ["jony", "Ag^+", "i", "Cl^-", "tworzą", "osad", "AgCl↓"],
    bhp: "A",
  },
  "pbno32-ki": {
    A: { wzor: "Pb(NO3)2", kat: "Pb", qk: 2, nk: 1, an: "NO3", qa: -1, na: 2, ile: 2 },
    B: { wzor: "KI", kat: "K", qk: 1, nk: 1, an: "I", qa: -1, na: 1, ile: 4 },
    osad: { wzor: "PbI2", nk: 1, na: 2, ile: 2, barwa: BARWA.PbI2, wyglad: "krystaliczny" },
    AB: { wzor: "PbI2", r: "N" },
    BA: { wzor: "KNO3", r: "R" },
    czast: ["Pb(NO3)2", "+", "2KI", "→", "PbI2↓", "+", "2KNO3"],
    skroc: ["Pb^2+", "+", "2I^-", "→", "PbI2↓"],
    widzowie: ["K^+", "i", "NO3^-"],
    obs0: BEZB,
    obs: ["gęsta, intensywnie żółta zawiesina,", "żółty krystaliczny osad"],
    wniosek: ["jony", "Pb^2+", "i", "I^-", "tworzą", "osad", "PbI2↓"],
  },
  "cacl2-na2co3": {
    A: { wzor: "CaCl2", kat: "Ca", qk: 2, nk: 1, an: "Cl", qa: -1, na: 2, ile: 3 },
    B: { wzor: "Na2CO3", kat: "Na", qk: 1, nk: 2, an: "CO3", qa: -2, na: 1, ile: 3 },
    osad: { wzor: "CaCO3", nk: 1, na: 1, ile: 3, barwa: BARWA.CaCO3, wyglad: "krystaliczny" },
    AB: { wzor: "CaCO3", r: "N" },
    BA: { wzor: "NaCl", r: "R" },
    czast: ["CaCl2", "+", "Na2CO3", "→", "CaCO3↓", "+", "2NaCl"],
    skroc: ["Ca^2+", "+", "CO3^2-", "→", "CaCO3↓"],
    widzowie: ["Na^+", "i", "Cl^-"],
    obs0: BEZB,
    obs: ["ciecz mętnieje, opada biały,", "drobnokrystaliczny (proszkowy) osad"],
    wniosek: ["jony", "Ca^2+", "i", "CO3^2-", "tworzą", "osad", "CaCO3↓"],
  },
  "bacl2-na2so4": {
    A: { wzor: "BaCl2", kat: "Ba", qk: 2, nk: 1, an: "Cl", qa: -1, na: 2, ile: 3 },
    B: { wzor: "Na2SO4", kat: "Na", qk: 1, nk: 2, an: "SO4", qa: -2, na: 1, ile: 3 },
    osad: { wzor: "BaSO4", nk: 1, na: 1, ile: 3, barwa: BARWA.BaSO4, wyglad: "krystaliczny" },
    AB: { wzor: "BaSO4", r: "N" },
    BA: { wzor: "NaCl", r: "R" },
    czast: ["BaCl2", "+", "Na2SO4", "→", "BaSO4↓", "+", "2NaCl"],
    skroc: ["Ba^2+", "+", "SO4^2-", "→", "BaSO4↓"],
    widzowie: ["Na^+", "i", "Cl^-"],
    obs0: BEZB,
    obs: ["biały, drobnokrystaliczny osad,", "ciężki – szybko opada na dno"],
    wniosek: ["jony", "Ba^2+", "i", "SO4^2-", "tworzą", "osad", "BaSO4↓"],
  },
  "nacl-kno3": {
    A: { wzor: "NaCl", kat: "Na", qk: 1, nk: 1, an: "Cl", qa: -1, na: 1, ile: 4 },
    B: { wzor: "KNO3", kat: "K", qk: 1, nk: 1, an: "NO3", qa: -1, na: 1, ile: 4 },
    osad: null,
    AB: { wzor: "NaNO3", r: "R" },
    BA: { wzor: "KCl", r: "R" },
    czast: ["NaCl", "+", "KNO3", "→", "reakcja", "nie", "zachodzi"],
    skroc: null,
    widzowie: ["Na^+", ",", "K^+", ",", "Cl^-", ",", "NO3^-"],
    obs0: BEZB,
    obs: ["brak widocznych zmian – ciecz", "klarowna i bezbarwna"],
    wniosek: ["wszystkie", "nowe", "pary", "to", "R", "–", "jony", "pływają", "swobodnie"],
  },
};

/* ───── plansza ───── */
const BX0 = 158;
const BX1 = 590;
const BY0 = 70;
const BY1 = 386;
const SPLIT = 366; // prawa krawędź porcji A przed zmieszaniem
const BXB = 382; // lewa krawędź porcji B
const T = 7.5; // czas przebiegu (s)

interface Drobina {
  f: string;
  q: number;
  r: number;
  osad: boolean;
  home: [number, number];
  mix: [number, number];
  /** dla jonów osadu: numer jednostki i położenie względem jej środka */
  unit: number;
  off: [number, number];
  ph: number;
}

function wolneMiejsce(rnd: () => number, gotowe: { p: [number, number]; r: number }[], r: number, x0: number, x1: number, y0: number, y1: number): [number, number] {
  let best: [number, number] = [lerp(x0, x1, rnd()), lerp(y0, y1, rnd())];
  let bestD = -Infinity;
  for (let k = 0; k < 160; k++) {
    const p: [number, number] = [lerp(x0 + r, x1 - r, rnd()), lerp(y0 + r, y1 - r, rnd())];
    let d = Infinity;
    for (const g of gotowe) d = Math.min(d, Math.hypot(p[0] - g.p[0], p[1] - g.p[1]) - g.r - r);
    if (d > 7) return p;
    if (d > bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

/** Położenia anionów względem kationu w jednej „jednostce” osadu (d – odległość środków). */
function uklad(z: number, d: number): { kat: [number, number]; an: [number, number][] } {
  if (z === 1) return { kat: [-d / 2, 0], an: [[d / 2, 0]] };
  if (z === 2) return { kat: [0, 0], an: [[-d, 0], [d, 0]] };
  const c = Math.cos(Math.PI / 6);
  return { kat: [0, 0], an: [[0, -d], [d * c, d / 2], [-d * c, d / 2]] };
}

function zbuduj(para: Para, seed: number) {
  const rnd = losowe(seed);
  const dr: Drobina[] = [];
  const gotHome: { p: [number, number]; r: number }[] = [];
  const gotMix: { p: [number, number]; r: number }[] = [];
  const os = para.osad;
  const rk = promienJonu(para.A.kat);
  const ra = promienJonu(para.B.an);
  const d = rk + ra - 2;
  const z = os ? os.na : 0;
  const u = uklad(z || 1, d);
  // stos osadu na dnie: jednostki obok siebie, wyśrodkowane
  const szer = z === 1 ? d + rk + ra : z === 2 ? 2 * d + 2 * ra : 2 * d * Math.cos(Math.PI / 6) + 2 * ra;
  const dolWys = z === 3 ? d / 2 + ra : Math.max(rk, ra);
  const n = os?.ile ?? 0;
  const gap = 8;
  const total = n * szer + (n - 1) * gap;
  const pile: [number, number][] = Array.from({ length: n }, (_, i) => [(BX0 + BX1) / 2 - total / 2 + szer / 2 + i * (szer + gap), BY1 - 8 - dolWys]);
  const yMixMax = os ? BY1 - 104 : BY1 - 6;

  const dodaj = (f: string, q: number, grupa: "A" | "B", osad: boolean, unit: number, off: [number, number]) => {
    const r = promienJonu(f);
    const home = grupa === "A" ? wolneMiejsce(rnd, gotHome, r, BX0 + 4, SPLIT - 4, BY0 + 6, BY1 - 6) : wolneMiejsce(rnd, gotHome, r, BXB + 4, BX1 - 4, BY0 + 6, BY1 - 6);
    gotHome.push({ p: home, r });
    // jony osadu mieszają się w całej objętości, widzowie zostają nad miejscem, w którym osiądzie osad
    const mix = wolneMiejsce(rnd, gotMix, r, BX0 + 4, BX1 - 4, BY0 + 6, osad ? BY1 - 6 : yMixMax);
    gotMix.push({ p: mix, r });
    dr.push({ f, q, r, osad, home, mix, unit, off, ph: rnd() });
  };

  // roztwór A
  let jedn = 0;
  for (let i = 0; i < para.A.ile; i++) {
    for (let k = 0; k < para.A.nk; k++) {
      const w = os && jedn < n;
      dodaj(para.A.kat, para.A.qk, "A", !!w, w ? jedn : -1, w ? u.kat : [0, 0]);
      if (w) jedn++;
    }
    for (let k = 0; k < para.A.na; k++) dodaj(para.A.an, para.A.qa, "A", false, -1, [0, 0]);
  }
  // roztwór B: aniony B rozdzielane między jednostki osadu
  let anJ = 0;
  for (let i = 0; i < para.B.ile; i++) {
    for (let k = 0; k < para.B.nk; k++) dodaj(para.B.kat, para.B.qk, "B", false, -1, [0, 0]);
    for (let k = 0; k < para.B.na; k++) {
      const w = os && anJ < n * z;
      const unit = w ? Math.floor(anJ / z) : -1;
      dodaj(para.B.an, para.B.qa, "B", !!w, unit, w ? u.an[anJ % z]! : [0, 0]);
      if (w) anJ++;
    }
  }
  // miejsce spotkania jednostki: średnia z położeń jej jonów po zmieszaniu
  const meet: [number, number][] = pile.map((_, j) => {
    const own = dr.filter((x) => x.osad && x.unit === j);
    const mx = own.reduce((s, x) => s + x.mix[0], 0) / Math.max(1, own.length);
    const my = own.reduce((s, x) => s + x.mix[1], 0) / Math.max(1, own.length);
    return [clamp(mx, BX0 + szer / 2, BX1 - szer / 2), clamp(my, BY0 + 50, BY1 - 150)];
  });
  const kopiec = n ? { x0: pile[0]![0] - szer / 2 - 14, x1: pile[n - 1]![0] + szer / 2 + 14, y0: BY1 - 8 - dolWys - (z === 3 ? d + ra : Math.max(rk, ra)) - 10 } : null;
  return { dr, pile, meet, kopiec };
}

const ease = (x: number) => smooth(clamp(x, 0, 1));
const opad = (x: number) => {
  const k = clamp(x, 0, 1);
  return k * k;
};

/** szacowana szerokość zapisu (do ustawienia piktogramu za napisem) */
const szerokosc = (t: string[], size: number) => t.join(" ").replace(/\^/g, "").length * size * 0.56;

export default function StracanieOsadow() {
  const scene = useScene();
  const paraId = String(useSceneValue("para", "cuso4-naoh"));
  const para = PARY[paraId] ?? PARY["cuso4-naoh"]!;
  const etap = Number(useSceneValue("etap", 0));
  const panel = String(useSceneValue("panel", "tabela"));
  const bhp = !!useSceneValue("bhp", false);
  const anim = scene.motion > 0;

  const seed = Object.keys(PARY).indexOf(paraId) + 7;
  const model = useMemo(() => zbuduj(para, seed * 7919), [para, seed]);

  const pStat = etap >= 2 ? 1 : etap >= 1 ? 0.42 : 0;
  const play = usePlay(`${paraId}|${etap}|${scene.step}`, T, anim);
  const p = play.faza === "idle" ? pStat : play.t / T;
  const os = para.osad;

  // ruch drobin w trakcie odtwarzania (w spoczynku – bez drgań)
  const env = play.faza !== "idle" && p > 0 && p < 1 ? Math.min(1, p * 8, (1 - p) * 6) : 0;
  const tt = play.t;

  const merge = ease(p / 0.22);
  const e1 = ease((p - 0.06) / 0.28);
  const pozycja = (d: Drobina): [number, number] => {
    const w = env * 6;
    const wx = w * Math.sin(2 * Math.PI * (0.45 * tt + d.ph));
    const wy = w * Math.cos(2 * Math.PI * (0.38 * tt + d.ph * 1.7));
    let x = lerp(d.home[0], d.mix[0], e1);
    let y = lerp(d.home[1], d.mix[1], e1);
    if (!d.osad) return [x + wx, y + wy];
    const e2 = ease((p - 0.46 - 0.035 * d.unit) / 0.13);
    const e3 = opad((p - 0.62 - 0.04 * d.unit) / 0.2);
    const m = model.meet[d.unit]!;
    const pl = model.pile[d.unit]!;
    x = lerp(x + wx, m[0] + d.off[0], e2);
    y = lerp(y + wy, m[1] + d.off[1], e2);
    x = lerp(x, pl[0] + d.off[0], e3);
    y = lerp(y, pl[1] + d.off[1], e3);
    return [x, y];
  };

  // poziom makro
  const pour = ease(p / 0.2);
  const zm = os ? ease((p - 0.46) / 0.14) * (1 - 0.85 * ease((p - 0.66) / 0.3)) : 0;
  const warstwa = os ? ease((p - 0.66) / 0.3) : 0;
  const hOsadu = os ? (os.wyglad === "galaretowaty" ? 0.3 : os.wyglad === "serowaty" ? 0.17 : 0.1) : 0;
  const odbarw = os ? ease((p - 0.5) / 0.4) : 0;
  const kryA = para.A.barwa ? 0.55 * (1 - 0.3 * pour) * (1 - odbarw) : 0;

  const widzowie = model.dr.filter((d) => !d.osad);
  const jonyOsadu = model.dr.filter((d) => d.osad);
  const pokazWynik = p >= 0.3;

  const glowaA = ["A:", para.A.wzor];
  const glowaB = ["B:", para.B.wzor];

  return (
    <SvgStage viewBox={VB}>
      {/* ───── przycisk ───── */}
      <Guzik x={12} y={2} w={136} h={64} label={napisGuzika(play.faza, pStat > 0 ? "Od nowa" : "Zmieszaj", "Od nowa")} onClick={play.toggle} />

      {/* ───── nagłówek: dwa roztwory ───── */}
      <Rownanie x={(BX0 + SPLIT) / 2} y={50} t={glowaA} anchor="middle" size={FS.eq} />
      <Rownanie x={(BXB + BX1) / 2} y={50} t={glowaB} anchor="middle" size={FS.eq} />
      {bhp && para.bhp && (
        <PiktogramZracy x={(para.bhp === "A" ? (BX0 + SPLIT) / 2 : (BXB + BX1) / 2) + szerokosc(para.bhp === "A" ? glowaA : glowaB, FS.eq) / 2 + 24} y={42} s={32} />
      )}

      {/* ───── probówki (makro) ───── */}
      <SvgPart id="probowki" anchor={[80, 372]}>
        <Tekst x={45} y={122} anchor="middle" weight={700}>
          A
        </Tekst>
        <Tekst x={111} y={122} anchor="middle" weight={700} opacity={1 - 0.6 * pour}>
          B
        </Tekst>
        <Probowka
          x={24}
          y={134}
          w={42}
          h={226}
          poziom={0.36 + 0.34 * pour}
          barwa={para.A.barwa}
          krycie={kryA}
          osadBarwa={os?.barwa}
          zawiesina={zm}
          osad={hOsadu * warstwa}
          wyglad={os?.wyglad}
        />
        <Probowka x={90} y={134} w={42} h={226} poziom={0.36 * (1 - pour)} barwa={para.B.barwa} krycie={para.B.barwa ? 0.55 : 0} opacity={1 - 0.55 * pour} />
        {pour > 0.02 && pour < 0.98 && (
          <path d="M111,100 Q78,70 50,100" fill="none" stroke={C.accent} strokeWidth={2.5} opacity={Math.sin(Math.PI * pour)} strokeLinecap="round" />
        )}
        {pour > 0.02 && pour < 0.98 && <path d="M50,100 l-2,-11 m2,11 l10,-5" fill="none" stroke={C.accent} strokeWidth={2.5} strokeLinecap="round" opacity={Math.sin(Math.PI * pour)} />}
      </SvgPart>

      {/* ───── powiększenie: drobiny ───── */}
      <g pointerEvents="none">
        <rect x={BX0} y={BY0} width={lerp(SPLIT - BX0, BX1 - BX0, merge)} height={BY1 - BY0} rx={14} fill={C.woda} stroke={C.wodaBrzeg} strokeWidth={1.6} />
        {para.A.barwa && <rect x={BX0} y={BY0} width={lerp(SPLIT - BX0, BX1 - BX0, merge)} height={BY1 - BY0} rx={14} fill={para.A.barwa} opacity={kryA * 0.45} />}
        {merge < 0.99 && <rect x={BXB} y={BY0} width={BX1 - BXB} height={BY1 - BY0} rx={14} fill={C.woda} stroke={C.wodaBrzeg} strokeWidth={1.6} opacity={1 - merge} />}
        {os && model.kopiec && warstwa > 0.01 && (
          <rect x={model.kopiec.x0} y={model.kopiec.y0} width={model.kopiec.x1 - model.kopiec.x0} height={BY1 - 3 - model.kopiec.y0} rx={22} fill={os.barwa} opacity={0.42 * warstwa} />
        )}
      </g>

      <SvgPart id="jony-widzowie" anchor={[BX1 - 22, BY0 + 22]}>
        {widzowie.map((d, i) => {
          const [x, y] = pozycja(d);
          return <Jon key={i} x={x} y={y} f={d.f} q={d.q} r={d.r} opacity={os && pokazWynik ? 0.8 : 1} />;
        })}
      </SvgPart>

      <SvgPart id="osad" anchor={[(BX0 + BX1) / 2, BY1 - 70]}>
        {jonyOsadu.map((d, i) => {
          const [x, y] = pozycja(d);
          return <Jon key={i} x={x} y={y} f={d.f} q={d.q} r={d.r} wyroznij={pokazWynik} />;
        })}
        {os && warstwa > 0.5 && (
          <Rownanie x={BX1 - 14} y={BY1 - 14 - (model.kopiec ? BY1 - model.kopiec.y0 : 60)} t={[os.wzor + "↓"]} anchor="end" size={FS.eq} color={C.accent} />
        )}
        {!os && p > 0.6 && (
          <Tekst x={(BX0 + BX1) / 2} y={BY1 - 22} anchor="middle" color={C.muted} size={FS.txt}>
            osad nie powstaje
          </Tekst>
        )}
      </SvgPart>

      {/* ───── panel ───── */}
      {panel !== "brak" && <rect x={8} y={398} width={584} height={196} rx={14} fill={C.panel} stroke={C.line} pointerEvents="none" />}
      {panel === "tabela" && <PanelTabela para={para} pokaz={pokazWynik} />}
      {panel === "rownania" && <PanelRownania para={para} pokaz={p >= 0.6} />}
      {panel === "obserwacje" && <PanelObserwacje para={para} po={pokazWynik} wniosek={p >= 0.85} />}
    </SvgStage>
  );
}

/* ═══════════ panele ═══════════ */

function Komorka({ cx, cy, r, wzor, nowa, pokaz, barwa }: { cx: number; cy: number; r: Rozp; wzor: string; nowa: boolean; pokaz: boolean; barwa?: string }) {
  const osad = r !== "R";
  const ukryj = nowa && !pokaz;
  return (
    <g opacity={nowa ? 1 : 0.55}>
      <rect x={cx - 86} y={cy - 23} width={172} height={46} rx={10} fill={!ukryj && osad && barwa ? barwa : "rgba(255,255,255,0.03)"} fillOpacity={!ukryj && osad ? 0.22 : 1} stroke={nowa ? C.accent : C.line} strokeWidth={nowa ? 2 : 1.2} />
      <Tekst x={cx - 62} y={cy + 9} anchor="middle" size={FS.big} weight={800} color={ukryj ? C.muted : osad && nowa ? C.accent : C.text}>
        {ukryj ? "?" : r}
      </Tekst>
      <Rownanie x={cx - 40} y={cy + 8} t={[wzor + (osad && !ukryj ? "↓" : "")]} size={21} weight={500} color={ukryj ? C.dim : C.text} />
    </g>
  );
}

function PanelTabela({ para, pokaz }: { para: Para; pokaz: boolean }) {
  const c1 = 296;
  const c2 = 482;
  const r1 = 498;
  const r2 = 550;
  const bar = para.osad?.barwa;
  return (
    <SvgPart id="tabela" anchor={[568, 424]}>
      <Tekst x={24} y={426} size={FS.small} color={C.muted}>
        tabela rozpuszczalności – nowe pary jonów
      </Tekst>
      <Rownanie x={c1} y={458} t={[`${para.A.kat}^${para.A.qk > 1 ? para.A.qk : ""}+`]} anchor="middle" size={FS.eq} />
      <Rownanie x={c2} y={458} t={[`${para.B.kat}^${para.B.qk > 1 ? para.B.qk : ""}+`]} anchor="middle" size={FS.eq} />
      <Rownanie x={92} y={r1 + 8} t={[`${para.A.an}^${-para.A.qa > 1 ? -para.A.qa : ""}-`]} anchor="middle" size={FS.eq} />
      <Rownanie x={92} y={r2 + 8} t={[`${para.B.an}^${-para.B.qa > 1 ? -para.B.qa : ""}-`]} anchor="middle" size={FS.eq} />
      <Komorka cx={c1} cy={r1} r="R" wzor={para.A.wzor} nowa={false} pokaz />
      <Komorka cx={c2} cy={r1} r={para.BA.r} wzor={para.BA.wzor} nowa pokaz={pokaz} barwa={bar} />
      <Komorka cx={c1} cy={r2} r={para.AB.r} wzor={para.AB.wzor} nowa pokaz={pokaz} barwa={bar} />
      <Komorka cx={c2} cy={r2} r="R" wzor={para.B.wzor} nowa={false} pokaz />
    </SvgPart>
  );
}

function PanelRownania({ para, pokaz }: { para: Para; pokaz: boolean }) {
  const strz = para.czast.indexOf("→");
  const lewa = [...para.czast.slice(0, strz + 1), "?"];
  return (
    <SvgPart id="rownania" anchor={[568, 424]}>
      <Tekst x={24} y={428} size={FS.small} color={C.muted}>
        równanie cząsteczkowe
      </Tekst>
      <Rownanie x={24} y={462} t={pokaz ? para.czast : lewa} size={FS.eq} />
      <Tekst x={24} y={500} size={FS.small} color={C.muted}>
        równanie jonowe skrócone
      </Tekst>
      {para.skroc ? (
        <Rownanie x={24} y={534} t={pokaz ? para.skroc : ["?"]} size={FS.eq} color={C.accent} />
      ) : (
        <Tekst x={24} y={534} size={FS.txt} color={pokaz ? C.text : C.dim}>
          {pokaz ? "brak – żadna para nie tworzy osadu" : "?"}
        </Tekst>
      )}
      {pokaz && <Rownanie x={24} y={576} t={[para.skroc ? "jony" : "wszystkie", para.skroc ? "widzowie:" : "to widzowie:", ...para.widzowie]} size={22} weight={500} color={C.muted} />}
    </SvgPart>
  );
}

function PanelObserwacje({ para, po, wniosek }: { para: Para; po: boolean; wniosek: boolean }) {
  const linie = po ? para.obs : para.obs0;
  return (
    <SvgPart id="obserwacje" anchor={[568, 424]}>
      <Tekst x={24} y={428} size={FS.small} color={C.muted}>
        {po ? "obserwacja (co widać) po zmieszaniu" : "obserwacja przed zmieszaniem"}
      </Tekst>
      {linie.map((l, i) => (
        <Tekst key={i} x={24} y={462 + i * 30}>
          {l}
        </Tekst>
      ))}
      <Tekst x={24} y={538} size={FS.small} color={C.muted}>
        wniosek (poziom drobin)
      </Tekst>
      {wniosek ? (
        <Rownanie x={24} y={574} t={para.wniosek} size={FS.txt} weight={600} color={C.accent} />
      ) : (
        <Tekst x={24} y={574} color={C.dim}>
          najpierw hipoteza z tabeli rozpuszczalności
        </Tekst>
      )}
    </SvgPart>
  );
}
