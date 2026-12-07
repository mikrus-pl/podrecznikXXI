// zespół: c2b
/**
 * Amfoteryczność i hydroksokompleksy (SVG, bez three.js) – chemia LO, zakres rozszerzony, kl. II:
 * lekcje „Wodorotlenki zasadowe i amfoteryczne…” i „Tlenki i wodorki: charakter chemiczny…”.
 *
 * Dwa tryby (`tryb`):
 *  "nadmiar"  – do roztworu soli metalu dolewamy coraz więcej NaOH. Suwak `oh` = liczba moli OH⁻ na 1 mol kationu
 *     (0–5). Probówka: osad przybywa, a przy wodorotlenku amfoterycznym w nadmiarze zasady znika
 *     (Al³⁺ i Cr³⁺: najwięcej osadu przy 3, brak od 4; Zn²⁺: najwięcej przy 2, brak od 4 – liczba koordynacyjna 4,
 *     jak w lekcji). Wykres: część metalu w osadzie od `oh` – „trójkąt” u amfoterycznych, „schodek” u zasadowych
 *     (Mg²⁺, Cu²⁺, Fe³⁺). Pod spodem łańcuch drobin: kation → obojętny wodorotlenek (osad) → jon hydroksokompleksu
 *     (w roztworze); pełnym kolorem te, które są teraz w probówce, akcentem ta, która właśnie powstaje.
 *     Zakwaszanie roztworu kompleksu to ruch w lewo po tej samej osi (mol H⁺ zobojętnia mol OH⁻).
 *     `zagadka: true` – wykres urwany w bieżącym punkcie, a w miejscu trzeciej drobiny łańcucha znak zapytania
 *     (pytanie w powtórce: co będzie dalej?).
 *  "probowki" – świeżo strącony wodorotlenek albo proszek tlenku w dwóch probówkach: A + HCl, B + nadmiar NaOH
 *     (SiO₂: stężony NaOH na gorąco). Przycisk „Dodaj” (pauza / dalej / od nowa) albo `etap: 1` z kroku: osad
 *     roztwarza się albo zostaje; pod probówkami równania jonowe i wniosek o charakterze chemicznym.
 *
 * Barwy z lekcji: Al(OH)₃, Zn(OH)₂, Mg(OH)₂ białe galaretowate; Cr(OH)₃ szarozielony; Cu(OH)₂ niebieski;
 * Fe(OH)₃ czerwonobrunatny; roztwór Cu²⁺ niebieski, Fe³⁺ żółtobrązowy, [Cr(OH)₄]⁻ intensywnie zielony; CuO czarny.
 * Umowność: ilości liczone stechiometrycznie (całkowite strącanie i roztwarzanie), barwy i wielkość drobin przybliżone.
 *
 * Elementy (id → YAML `parts`): "probowka", "wykres", "lancuch" (nadmiar);
 *   "probowka-a", "probowka-b", "rownania", "wniosek" (probowki).
 * Stan (`params` / `state` / `controls`):
 *   tryb       ("nadmiar") – "nadmiar" | "probowki"
 *   metal      ("al")      – nadmiar: "al" | "zn" | "cr" | "mg" | "cu" | "fe"
 *   oh         (0)         – nadmiar: mol OH⁻ na 1 mol kationu, 0–5
 *   zagadka    (false)     – nadmiar: wykres tylko do bieżącego punktu
 *   substancja ("aloh3")   – probowki: "aloh3" "znoh2" "croh3" "mgoh2" "cuoh2" "feoh3" | "cuo" "zno" "al2o3" "sio2"
 *   etap       (0)         – probowki: 0 przed dodaniem odczynników, 1 po
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { STYL_GUZIKA } from "../fizyka/rozpad-jadra-wspolne";
import { LadunekGrupy } from "./sole-skladanka-wspolne";
import { BARWA, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";
import { Atom, C, Guzik, Wzor, clamp, fmt, mieszajKolor, usePlay } from "./svg-wspolne";

const VB = "0 0 600 600";
const BIALY = "#ecebe4";
const CR_OSAD = "#8d9f82";
const CR_JON = "#6f9a83";
const CR_KOMPLEKS = "#2fa553";

/* ───────────────────────── dane: tryb „nadmiar” ───────────────────────── */

interface Kat {
  sym: string;
  /** ładunek kationu = liczba OH⁻ w wodorotlenku */
  n: number;
  /** liczba koordynacyjna w hydroksokompleksie (null – wodorotlenek nie jest amfoteryczny) */
  lk: number | null;
  sol: string;
  wod: string;
  kompleks: string | null;
  osad: string;
  /** barwa roztworu kationu i kompleksu (null – bezbarwny) */
  jon: [string, number] | null;
  komp: [string, number] | null;
}

const KATIONY: Record<string, Kat> = {
  al: { sym: "Al", n: 3, lk: 4, sol: "AlCl3", wod: "Al(OH)3", kompleks: "[Al(OH)4]^-", osad: BIALY, jon: null, komp: null },
  zn: { sym: "Zn", n: 2, lk: 4, sol: "ZnSO4", wod: "Zn(OH)2", kompleks: "[Zn(OH)4]^2-", osad: BIALY, jon: null, komp: null },
  cr: { sym: "Cr", n: 3, lk: 4, sol: "Cr2(SO4)3", wod: "Cr(OH)3", kompleks: "[Cr(OH)4]^-", osad: CR_OSAD, jon: [CR_JON, 0.35], komp: [CR_KOMPLEKS, 0.6] },
  mg: { sym: "Mg", n: 2, lk: null, sol: "MgCl2", wod: "Mg(OH)2", kompleks: null, osad: BIALY, jon: null, komp: null },
  cu: { sym: "Cu", n: 2, lk: null, sol: "CuSO4", wod: "Cu(OH)2", kompleks: null, osad: BARWA.CuOH2, jon: [BARWA.miedz, 0.5], komp: null },
  fe: { sym: "Fe", n: 3, lk: null, sol: "FeCl3", wod: "Fe(OH)3", kompleks: null, osad: BARWA.FeOH3, jon: [BARWA.zelazo3, 0.5], komp: null },
};

/** Części metalu: w kationie, w osadzie, w kompleksie – przy x mol OH⁻ na 1 mol kationu. */
function udzialy(k: Kat, x: number) {
  const kation = clamp(1 - x / k.n, 0, 1);
  if (x <= k.n) return { kation, osad: clamp(x / k.n, 0, 1), komp: 0 };
  if (k.lk === null) return { kation: 0, osad: 1, komp: 0 };
  const komp = clamp((x - k.n) / (k.lk - k.n), 0, 1);
  return { kation: 0, osad: 1 - komp, komp };
}

/* ───────────────────────── drobiny w łańcuchu ───────────────────────── */

/** Grupa OH (O z H na zewnątrz) w kierunku `kat` od środka (cx, cy). */
function GrupaOH({ cx, cy, kat, d = 37 }: { cx: number; cy: number; kat: number; d?: number }) {
  const ux = Math.cos(kat);
  const uy = Math.sin(kat);
  return (
    <g pointerEvents="none">
      <line x1={cx} y1={cy} x2={cx + ux * d} y2={cy + uy * d} stroke="rgba(255,255,255,0.55)" strokeWidth={2.6} />
      <Atom x={cx + ux * (d + 13)} y={cy + uy * (d + 13)} el="H" r={7.5} podpis={false} />
      <Atom x={cx + ux * d} y={cy + uy * d} el="O" r={11.5} podpis={false} />
    </g>
  );
}

const KATY: Record<number, number[]> = {
  2: [Math.PI, 0],
  3: [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6],
  4: [(-3 * Math.PI) / 4, -Math.PI / 4, Math.PI / 4, (3 * Math.PI) / 4],
};

function Drobina({ cx, cy, sym, n, oh, kompleks }: { cx: number; cy: number; sym: string; n: number; oh: number; kompleks: boolean }) {
  return (
    <g pointerEvents="none">
      {kompleks && <circle cx={cx} cy={cy} r={60} fill="rgba(74,168,255,0.06)" stroke={C.minus} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="5 5" />}
      {(KATY[oh] ?? []).map((a, i) => (
        <GrupaOH key={i} cx={cx} cy={cy} kat={a} />
      ))}
      <Atom x={cx} y={cy} el={sym} r={oh ? 21 : 26} ladunek={oh ? undefined : n} />
      {kompleks && <LadunekGrupy x={cx + 46} y={cy - 46} n={n - oh} r={15} />}
    </g>
  );
}

/* ───────────────────────── tryb „nadmiar” ───────────────────────── */

const X0 = 262;
const X1 = 576;
const Y0 = 84;
const Y1 = 262;
const XMAX = 5;
const xs = (x: number) => X0 + (x / XMAX) * (X1 - X0);
const ys = (s: number) => Y1 - s * (Y1 - Y0);

function Nadmiar() {
  const mId = String(useSceneValue("metal", "al"));
  const k = KATIONY[mId] ?? KATIONY.al!;
  const x = clamp(Number(useSceneValue("oh", 0)) || 0, 0, XMAX);
  const zagadka = !!useSceneValue<boolean>("zagadka", false);
  const u = udzialy(k, x);
  const amf = k.lk !== null;

  // krzywa: ilość osadu od x (punkty załamania)
  const wezly = amf ? [0, k.n, k.lk!, XMAX] : [0, k.n, XMAX];
  const pts = wezly.filter((w) => !zagadka || w <= x).map((w) => [w, udzialy(k, w).osad] as const);
  if (zagadka) pts.push([x, u.osad]);
  const linia = pts.map(([a, s]) => `${xs(a).toFixed(1)},${ys(s).toFixed(1)}`).join(" ");

  // barwa roztworu nad osadem: kation i kompleks
  const krJon = k.jon ? k.jon[1] * u.kation : 0;
  const krKomp = k.komp ? k.komp[1] * u.komp : 0;
  const barwa = k.jon && k.komp ? mieszajKolor(k.jon[0], k.komp[0], krKomp / Math.max(1e-6, krJon + krKomp)) : (k.jon?.[0] ?? k.komp?.[0]);
  const krycie = Math.max(krJon, krKomp);

  // co właśnie powstaje (akcent w łańcuchu)
  const etap = x <= 0.001 ? 0 : x <= k.n + 1e-6 || !amf ? 1 : 2;
  const jest = [u.kation > 0.001, u.osad > 0.001, u.komp > 0.001];
  const ohTxt = (m: number) => `+ ${m > 1 ? m : ""}OH^-`;
  const kolNapisu = (i: number) => (i === etap && jest[i] ? C.accent : C.text);
  const pr = Math.round(u.osad * 100);

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${k.sol} i NaOH: ${fmt(x, 1)} mola OH⁻ na mol kationu, w osadzie ${pr}% metalu.`}>
      {/* ───── probówka ───── */}
      <SvgPart id="probowka" anchor={[40, 200]}>
        <rect x={20} y={20} width={196} height={350} fill="transparent" />
        <Rownanie x={118} y={48} t={[k.sol, "+", "NaOH"]} size={26} anchor="middle" />
        <Probowka x={73} y={78} w={90} h={280} poziom={0.55 + 0.08 * Math.min(x, 4) / 4} barwa={barwa} krycie={krycie} osadBarwa={k.osad} zawiesina={0.18 * u.osad} osad={0.3 * u.osad} wyglad="galaretowaty" />
      </SvgPart>

      {/* ───── wykres ───── */}
      <SvgPart id="wykres" anchor={[X1 - 6, Y0 - 30]}>
        <rect x={X0 - 60} y={Y0 - 50} width={X1 - X0 + 70} height={Y1 - Y0 + 130} fill="transparent" />
        <Tekst x={X0 - 10} y={Y0 + 8} size={24} color={C.muted} anchor="end">
          100%
        </Tekst>
        <Tekst x={X0 - 10} y={Y1 + 6} size={24} color={C.muted} anchor="end">
          0
        </Tekst>
        <Tekst x={X0} y={Y0 - 26} size={25} color={C.text} weight={600}>
          osad
        </Tekst>
        <Tekst x={X1} y={Y0 - 26} size={25} color={C.accent} weight={700} anchor="end">
          {zagadka ? `${pr}%` : `w osadzie: ${pr}%`}
        </Tekst>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={C.line} strokeWidth={1.2} strokeDasharray="4 6" />
        <line x1={X0} y1={Y0 - 6} x2={X0} y2={Y1} stroke={C.muted} strokeWidth={1.8} />
        <line x1={X0} y1={Y1} x2={X1 + 4} y2={Y1} stroke={C.muted} strokeWidth={1.8} />
        {[0, 1, 2, 3, 4, 5].map((t) => (
          <g key={t}>
            <line x1={xs(t)} y1={Y1} x2={xs(t)} y2={Y1 + 7} stroke={C.muted} strokeWidth={1.6} />
            <Tekst x={xs(t)} y={Y1 + 32} size={24} color={t === k.n || (amf && !zagadka && t === k.lk) ? C.text : C.muted} weight={t === k.n || (amf && !zagadka && t === k.lk) ? 700 : 400} anchor="middle">
              {String(t)}
            </Tekst>
          </g>
        ))}
        <Rownanie x={(X0 + X1) / 2} y={Y1 + 66} t={["mol", "OH^-", "na", "1", "mol", `${k.sym}^${k.n}+`]} size={24} color={C.muted} weight={500} anchor="middle" />
        <polyline points={linia} fill="none" stroke={C.text} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        <line x1={xs(x)} y1={Y1} x2={xs(x)} y2={ys(u.osad)} stroke={C.accent} strokeWidth={1.6} strokeDasharray="4 4" />
        <circle cx={xs(x)} cy={ys(u.osad)} r={8} fill={C.accent} stroke={C.ink} strokeWidth={2} />
      </SvgPart>

      {/* ───── łańcuch drobin ───── */}
      <SvgPart id="lancuch" anchor={[22, 470]}>
        <rect x={10} y={378} width={580} height={214} fill="transparent" />
        <g opacity={jest[0] ? 1 : 0.32}>
          <Drobina cx={92} cy={462} sym={k.sym} n={k.n} oh={0} kompleks={false} />
          <Wzor x={92} y={548} s={`${k.sym}^${k.n}+`} size={28} anchor="middle" color={kolNapisu(0)} />
          <Tekst x={92} y={582} size={24} color={C.muted} anchor="middle">
            w roztworze
          </Tekst>
        </g>
        <Rownanie x={181} y={420} t={[ohTxt(k.n)]} size={24} color={C.minus} anchor="middle" />
        <line x1={138} y1={462} x2={212} y2={462} stroke={C.minus} strokeWidth={2.6} />
        <path d="M212,454 L226,462 L212,470 Z" fill={C.minus} />
        <g opacity={jest[1] ? 1 : 0.32}>
          <Drobina cx={292} cy={462} sym={k.sym} n={k.n} oh={k.n} kompleks={false} />
          <Wzor x={292} y={548} s={k.wod} size={28} anchor="middle" color={kolNapisu(1)} />
          <Tekst x={292} y={582} size={24} color={C.muted} anchor="middle">
            obojętny – osad
          </Tekst>
        </g>
        {zagadka ? (
          <g pointerEvents="none">
            <line x1={356} y1={462} x2={430} y2={462} stroke={C.dim} strokeWidth={2.6} strokeDasharray="6 6" />
            <Tekst x={494} y={482} size={60} weight={700} color={C.muted} anchor="middle">
              ?
            </Tekst>
            <Tekst x={494} y={548} size={25} color={C.muted} anchor="middle">
              w nadmiarze OH⁻
            </Tekst>
          </g>
        ) : amf ? (
          <>
            <Rownanie x={393} y={420} t={[ohTxt(k.lk! - k.n)]} size={24} color={C.minus} anchor="middle" />
            <line x1={356} y1={462} x2={416} y2={462} stroke={C.minus} strokeWidth={2.6} />
            <path d="M416,454 L430,462 L416,470 Z" fill={C.minus} />
            <g opacity={jest[2] ? 1 : 0.32}>
              <Drobina cx={496} cy={462} sym={k.sym} n={k.n} oh={k.lk!} kompleks />
              <Wzor x={496} y={548} s={k.kompleks!} size={28} anchor="middle" color={kolNapisu(2)} />
              <Tekst x={496} y={582} size={24} color={C.muted} anchor="middle">
                jon w roztworze
              </Tekst>
            </g>
          </>
        ) : (
          <g opacity={0.75}>
            <line x1={356} y1={462} x2={430} y2={462} stroke={C.dim} strokeWidth={2.6} strokeDasharray="6 6" />
            <path d={`M472,440 L516,484 M516,440 L472,484`} stroke={C.plus} strokeWidth={3.4} strokeLinecap="round" />
            <Tekst x={494} y={548} size={25} color={C.text} anchor="middle" weight={600}>
              brak kompleksu
            </Tekst>
            <Tekst x={494} y={582} size={24} color={C.muted} anchor="middle">
              osad zostaje
            </Tekst>
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „probówki” ───────────────────────── */

interface Badana {
  wzor: string;
  tlenek: boolean;
  osad: string;
  /** reakcja w probówce A (HCl) i B (NaOH): równanie jonowe, produkt i barwa roztworu po reakcji; null – brak reakcji */
  A: { t: string[]; produkt: string; barwa?: [string, number] } | null;
  B: { t: string[]; produkt: string; barwa?: [string, number] } | null;
  goraco?: boolean;
}

const BADANE: Record<string, Badana> = {
  aloh3: {
    wzor: "Al(OH)3",
    tlenek: false,
    osad: BIALY,
    A: { t: ["Al(OH)3", "+", "3H^+", "→", "Al^3+", "+", "3H2O"], produkt: "Al^3+" },
    B: { t: ["Al(OH)3", "+", "OH^-", "→", "[Al(OH)4]^-"], produkt: "[Al(OH)4]^-" },
  },
  znoh2: {
    wzor: "Zn(OH)2",
    tlenek: false,
    osad: BIALY,
    A: { t: ["Zn(OH)2", "+", "2H^+", "→", "Zn^2+", "+", "2H2O"], produkt: "Zn^2+" },
    B: { t: ["Zn(OH)2", "+", "2OH^-", "→", "[Zn(OH)4]^2-"], produkt: "[Zn(OH)4]^2-" },
  },
  croh3: {
    wzor: "Cr(OH)3",
    tlenek: false,
    osad: CR_OSAD,
    A: { t: ["Cr(OH)3", "+", "3H^+", "→", "Cr^3+", "+", "3H2O"], produkt: "Cr^3+", barwa: [CR_JON, 0.35] },
    B: { t: ["Cr(OH)3", "+", "OH^-", "→", "[Cr(OH)4]^-"], produkt: "[Cr(OH)4]^-", barwa: [CR_KOMPLEKS, 0.6] },
  },
  mgoh2: { wzor: "Mg(OH)2", tlenek: false, osad: BIALY, A: { t: ["Mg(OH)2", "+", "2H^+", "→", "Mg^2+", "+", "2H2O"], produkt: "Mg^2+" }, B: null },
  cuoh2: {
    wzor: "Cu(OH)2",
    tlenek: false,
    osad: BARWA.CuOH2,
    A: { t: ["Cu(OH)2", "+", "2H^+", "→", "Cu^2+", "+", "2H2O"], produkt: "Cu^2+", barwa: [BARWA.miedz, 0.5] },
    B: null,
  },
  feoh3: {
    wzor: "Fe(OH)3",
    tlenek: false,
    osad: BARWA.FeOH3,
    A: { t: ["Fe(OH)3", "+", "3H^+", "→", "Fe^3+", "+", "3H2O"], produkt: "Fe^3+", barwa: [BARWA.zelazo3, 0.5] },
    B: null,
  },
  cuo: { wzor: "CuO", tlenek: true, osad: BARWA.CuO, A: { t: ["CuO", "+", "2H^+", "→", "Cu^2+", "+", "H2O"], produkt: "Cu^2+", barwa: [BARWA.miedz, 0.5] }, B: null },
  zno: {
    wzor: "ZnO",
    tlenek: true,
    osad: BIALY,
    A: { t: ["ZnO", "+", "2H^+", "→", "Zn^2+", "+", "H2O"], produkt: "Zn^2+" },
    B: { t: ["ZnO", "+", "2OH^-", "+", "H2O", "→", "[Zn(OH)4]^2-"], produkt: "[Zn(OH)4]^2-" },
  },
  al2o3: {
    wzor: "Al2O3",
    tlenek: true,
    osad: BIALY,
    A: { t: ["Al2O3", "+", "6H^+", "→", "2Al^3+", "+", "3H2O"], produkt: "Al^3+" },
    B: { t: ["Al2O3", "+", "2OH^-", "+", "3H2O", "→", "2[Al(OH)4]^-"], produkt: "[Al(OH)4]^-" },
  },
  sio2: { wzor: "SiO2", tlenek: true, osad: BIALY, goraco: true, A: null, B: { t: ["SiO2", "+", "2OH^-", "→", "SiO3^2-", "+", "H2O"], produkt: "SiO3^2-" } },
};

const DUR = 2.6;

function Rurka({ x, b, p, prob }: { x: number; b: Badana; p: number; prob: Badana["A"] }) {
  const rozp = prob ? p : 0; // jaka część osadu już się roztworzyła
  const zostaje = 1 - rozp;
  const barwa = prob?.barwa;
  return (
    <Probowka
      x={x}
      y={150}
      w={90}
      h={220}
      poziom={0.42 + 0.3 * p}
      barwa={barwa?.[0]}
      krycie={(barwa?.[1] ?? 0) * rozp}
      osadBarwa={b.osad}
      zawiesina={b.tlenek ? 0 : 0.35 * (1 - p) * zostaje}
      osad={(b.tlenek ? 0.11 : 0.14) * zostaje}
      wyglad={b.tlenek ? "krystaliczny" : "galaretowaty"}
    />
  );
}

function Wynik({ x, prob, gotowe, tlenek }: { x: number; prob: Badana["A"]; gotowe: boolean; tlenek: boolean }) {
  if (!gotowe) return null;
  return prob ? (
    <g pointerEvents="none">
      <Tekst x={x} y={414} size={26} color={C.accent} weight={700} anchor="middle">
        roztwarza się
      </Tekst>
      <Wzor x={x} y={450} s={prob.produkt} size={27} anchor="middle" />
    </g>
  ) : (
    <g pointerEvents="none">
      <Tekst x={x} y={414} size={26} color={C.muted} weight={700} anchor="middle">
        bez zmian
      </Tekst>
      <Tekst x={x} y={450} size={24} color={C.muted} anchor="middle">
        {tlenek ? "proszek zostaje" : "osad zostaje"}
      </Tekst>
    </g>
  );
}

function Probowki() {
  const scene = useScene();
  const sId = String(useSceneValue("substancja", "aloh3"));
  const b = BADANE[sId] ?? BADANE.aloh3!;
  const etap = Number(useSceneValue("etap", 0)) >= 1 ? 1 : 0;
  const play = usePlay(`${scene.step}|${sId}|${etap}`, DUR, scene.motion > 0);
  const p = play.faza === "idle" ? etap : clamp(play.t / DUR, 0, 1);
  const gotowe = p >= 0.999;
  const charakter = b.A && b.B ? "amfoteryczny" : b.A ? "zasadowy" : b.B ? "kwasowy" : "obojętny";
  const etykieta = b.tlenek ? `tlenek ${charakter}` : `wodorotlenek ${charakter}`;
  const label = napisGuzika(play.faza, etap ? "Jeszcze raz" : "Dodaj", "Jeszcze raz");

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${b.wzor}: probówka A z kwasem solnym, probówka B z zasadą sodową.${gotowe ? ` Wniosek: ${etykieta}.` : ""}`}>
      <style>{STYL_GUZIKA}</style>
      <Wzor x={300} y={44} s={b.wzor} size={32} anchor="middle" weight={700} />
      <Tekst x={300} y={78} size={24} color={C.muted} anchor="middle">
        {b.tlenek ? "proszek tlenku w dwóch probówkach" : "świeżo strącony osad w dwóch probówkach"}
      </Tekst>

      <SvgPart id="probowka-a" anchor={[86, 150]}>
        <rect x={40} y={98} width={180} height={370} fill="transparent" />
        <Rownanie x={150} y={130} t={["A:", "+", "HCl"]} size={26} color={C.plus} weight={700} anchor="middle" />
        <Rurka x={105} b={b} p={p} prob={b.A} />
        <Wynik x={150} prob={b.A} gotowe={gotowe} tlenek={b.tlenek} />
      </SvgPart>
      <SvgPart id="probowka-b" anchor={[514, 150]}>
        <rect x={360} y={98} width={200} height={370} fill="transparent" />
        <Rownanie x={450} y={130} t={b.goraco ? ["B:", "+", "NaOH", "(stęż., T)"] : ["B:", "+", "NaOH", "(nadmiar)"]} size={24} color={C.minus} weight={700} anchor="middle" />
        <Rurka x={405} b={b} p={p} prob={b.B} />
        <Wynik x={450} prob={b.B} gotowe={gotowe} tlenek={b.tlenek} />
      </SvgPart>

      <Guzik x={212} y={236} w={176} h={58} fs={26} label={label} opis="Dodaj kwas do probówki A i zasadę do probówki B" onClick={play.toggle} />

      <SvgPart id="rownania" anchor={[22, 500]}>
        <rect x={10} y={476} width={580} height={78} fill="transparent" />
        {gotowe && (
          <>
            {b.A ? (
              <Rownanie x={24} y={500} t={["A:", ...b.A.t]} size={24} anchor="start" kolory={{ 0: C.plus }} />
            ) : (
              <Rownanie x={24} y={500} t={["A:", "brak", "reakcji"]} size={24} color={C.muted} anchor="start" kolory={{ 0: C.plus }} />
            )}
            {b.B ? (
              <Rownanie x={24} y={540} t={["B:", ...b.B.t]} size={24} anchor="start" kolory={{ 0: C.minus }} />
            ) : (
              <Rownanie x={24} y={540} t={["B:", "brak", "reakcji"]} size={24} color={C.muted} anchor="start" kolory={{ 0: C.minus }} />
            )}
          </>
        )}
      </SvgPart>
      <SvgPart id="wniosek" anchor={[300, 560]}>
        <rect x={60} y={556} width={480} height={40} fill="transparent" />
        <Tekst x={300} y={586} size={28} color={gotowe ? C.accent : C.dim} weight={700} anchor="middle">
          {gotowe ? etykieta : "A i B: co się roztworzy?"}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function AmfoterycznoscHydroksokompleksy() {
  const tryb = String(useSceneValue("tryb", "nadmiar"));
  return tryb === "probowki" ? <Probowki /> : <Nadmiar />;
}

