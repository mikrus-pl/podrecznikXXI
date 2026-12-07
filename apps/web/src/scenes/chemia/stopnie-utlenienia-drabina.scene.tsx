// zespół: c2b
/**
 * Drabina stopni utlenienia (SVG, bez three.js) – chemia LO, zakres rozszerzony, kl. II: lekcje „Stopnie utlenienia,
 * utleniacz i reduktor…” i „Bilans elektronowo-jonowy…” (redukcja MnO₄⁻ w trzech środowiskach).
 *
 * Pionowa oś stopni utlenienia jednego pierwiastka; na szczeblach drobiny z lekcji (S, N, Mn, Cr, Cl, C, O).
 * Dwa tryby (`tryb`):
 *  "rola"    – wybrana drobina (`wybor`, klik w drobinę na drabinie): strzałka w górę = może oddać elektrony
 *              (utlenianie, czyli być reduktorem), w dół = może je przyjąć (redukcja, czyli być utleniaczem).
 *              Na najwyższym szczeblu jest tylko strzałka w dół (tylko utleniacz), na najniższym – tylko w górę.
 *  "reakcja" – przemiana z lekcji (`reakcja`): strzałki od substratu do produktów z liczbą elektronów,
 *              typ przemiany i równanie. Dysproporcjonowanie: z jednego szczebla w górę i w dół naraz;
 *              synproporcjonowanie: z dwóch szczebli do jednego pośredniego; "chromian" – ten sam szczebel (nie redoks).
 *              "mno4" – redukcja MnO₄⁻ zależnie od `srodowisko`: kwasowe → Mn²⁺ (5e⁻), obojętne → MnO₂ (3e⁻),
 *              zasadowe → MnO₄²⁻ (1e⁻); obok probówka z barwą produktu.
 * Kolory: utlenianie (stopień rośnie) – różowy jak ładunek dodatni, redukcja (stopień maleje) – niebieski jak elektron;
 * akcent – wybrana drobina. Barwy drobin Mn i Cr jak w lekcjach (MnO₄⁻ fioletowy, MnO₄²⁻ zielony, MnO₂ brunatny,
 * Mn²⁺ bladoróżowy; Cr₂O₇²⁻ pomarańczowy, CrO₄²⁻ żółty, Cr³⁺ zielony). Odstępy między szczeblami równe (umowne).
 *
 * Elementy (id → YAML `parts`): "drabina", "strzalki", "opis".
 * Stan (`params` / `state` / `controls`):
 *   tryb        ("rola")   – "rola" | "reakcja"
 *   pierwiastek ("S")      – rola: "S" | "N" | "Mn" | "Cr" | "Cl" | "C" | "O"
 *   wybor       ("")       – rola: wzór drobiny na start kroku, np. "SO2", "NH3", "MnO4^-" ("" – nic)
 *   reakcja     ("cl2-zimno") – "cl2-zimno" | "cl2-goraco" | "no2" | "h2o2" | "claus" | "nh4no3" | "mno4" | "chromian"
 *   srodowisko  ("kwasowe") – mno4: "kwasowe" | "obojetne" | "zasadowe"
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { szerokoscWzoru } from "./sole-skladanka-wspolne";
import { Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";
import { C, Wzor } from "./svg-wspolne";

const VB = "0 0 600 600";
const UTL = C.plus;
const RED = C.minus;

type Drob = { wz: string; kolor?: string };
interface Pierw {
  sym: string;
  nazwa: string;
  min: number;
  max: number;
  szczeble: Record<number, Drob[]>;
}

const MN = { vii: "#9046c8", vi: "#2f9e57", iv: "#6e4a2a", ii: "#e7c6d3" };
const CR = { vi2: "#e8832a", vi: "#e6c229", iii: "#3f9a55", ii: "#5a7fd6" };

const PIERW: Record<string, Pierw> = {
  S: { sym: "S", nazwa: "siarka", min: -2, max: 6, szczeble: { [-2]: [{ wz: "H2S" }, { wz: "Na2S" }], 0: [{ wz: "S" }], 4: [{ wz: "SO2" }, { wz: "Na2SO3" }], 6: [{ wz: "SO3" }, { wz: "H2SO4" }] } },
  N: {
    sym: "N",
    nazwa: "azot",
    min: -3,
    max: 5,
    szczeble: { [-3]: [{ wz: "NH3" }, { wz: "NH4^+" }], 0: [{ wz: "N2" }], 1: [{ wz: "N2O" }], 2: [{ wz: "NO" }], 3: [{ wz: "HNO2" }, { wz: "NaNO2" }], 4: [{ wz: "NO2" }], 5: [{ wz: "HNO3" }, { wz: "NO3^-" }] },
  },
  Mn: {
    sym: "Mn",
    nazwa: "mangan",
    min: 0,
    max: 7,
    szczeble: { 0: [{ wz: "Mn", kolor: C.metal }], 2: [{ wz: "Mn^2+", kolor: MN.ii }], 4: [{ wz: "MnO2", kolor: MN.iv }], 6: [{ wz: "MnO4^2-", kolor: MN.vi }], 7: [{ wz: "MnO4^-", kolor: MN.vii }] },
  },
  Cr: {
    sym: "Cr",
    nazwa: "chrom",
    min: 0,
    max: 6,
    szczeble: { 0: [{ wz: "Cr", kolor: C.metal }], 2: [{ wz: "Cr^2+", kolor: CR.ii }], 3: [{ wz: "Cr^3+", kolor: CR.iii }, { wz: "Cr2O3", kolor: "#4d7f43" }], 6: [{ wz: "CrO4^2-", kolor: CR.vi }, { wz: "Cr2O7^2-", kolor: CR.vi2 }] },
  },
  Cl: {
    sym: "Cl",
    nazwa: "chlor",
    min: -1,
    max: 7,
    szczeble: { [-1]: [{ wz: "Cl^-" }, { wz: "HCl" }], 0: [{ wz: "Cl2" }], 1: [{ wz: "ClO^-" }], 5: [{ wz: "ClO3^-" }], 7: [{ wz: "ClO4^-" }, { wz: "HClO4" }] },
  },
  C: { sym: "C", nazwa: "węgiel", min: -4, max: 4, szczeble: { [-4]: [{ wz: "CH4" }], [-2]: [{ wz: "CH3OH" }], 0: [{ wz: "HCHO" }], 2: [{ wz: "HCOOH" }], 4: [{ wz: "CO2" }] } },
  O: { sym: "O", nazwa: "tlen", min: -2, max: 2, szczeble: { [-2]: [{ wz: "H2O" }], [-1]: [{ wz: "H2O2" }], 0: [{ wz: "O2" }], 2: [{ wz: "OF2" }] } },
};

const RZ = ["0", "I", "II", "III", "IV", "V", "VI", "VII"];
const stopien = (n: number) => (n === 0 ? "0" : `${n > 0 ? "+" : "−"}${RZ[Math.abs(n)]}`);

/* ───────────────────────── przemiany z lekcji ───────────────────────── */

interface Strz {
  od: number;
  do: number;
  /** podpis przy strzałce, np. "2e⁻" */
  e: string;
}
interface Przem {
  el: string;
  typ: string;
  /** wyróżnione drobiny (substraty i produkty) */
  drob: string[];
  strz: Strz[];
  /** zdania o utlenianiu i redukcji */
  utl: string;
  red: string;
  rown: string[];
  /** barwa w probówce po reakcji: [ciecz, krycie, osad?] */
  probowka?: [string, number, string?];
}

const PRZEM: Record<string, Przem> = {
  "cl2-zimno": {
    el: "Cl",
    typ: "dysproporcjonowanie (na zimno)",
    drob: ["Cl2", "Cl^-", "ClO^-"],
    strz: [
      { od: 0, do: 1, e: "1e⁻" },
      { od: 0, do: -1, e: "1e⁻" },
    ],
    utl: "utlenianie: Cl(0) → Cl(+I), oddaje 1e⁻",
    red: "redukcja: Cl(0) → Cl(−I), przyjmuje 1e⁻",
    rown: ["Cl2", "+", "2OH^-", "→", "Cl^-", "+", "ClO^-", "+", "H2O"],
  },
  "cl2-goraco": {
    el: "Cl",
    typ: "dysproporcjonowanie (na gorąco)",
    drob: ["Cl2", "Cl^-", "ClO3^-"],
    strz: [
      { od: 0, do: 5, e: "5e⁻" },
      { od: 0, do: -1, e: "5 · 1e⁻" },
    ],
    utl: "utlenianie: Cl(0) → Cl(+V), oddaje 5e⁻",
    red: "redukcja: 5 atomów Cl(0) → Cl(−I), po 1e⁻",
    rown: ["3Cl2", "+", "6OH^-", "→", "5Cl^-", "+", "ClO3^-", "+", "3H2O"],
  },
  no2: {
    el: "N",
    typ: "dysproporcjonowanie",
    drob: ["NO2", "HNO2", "HNO3"],
    strz: [
      { od: 4, do: 5, e: "1e⁻" },
      { od: 4, do: 3, e: "1e⁻" },
    ],
    utl: "utlenianie: N(+IV) → N(+V), oddaje 1e⁻",
    red: "redukcja: N(+IV) → N(+III), przyjmuje 1e⁻",
    rown: ["2NO2", "+", "H2O", "→", "HNO2", "+", "HNO3"],
  },
  h2o2: {
    el: "O",
    typ: "dysproporcjonowanie",
    drob: ["H2O2", "H2O", "O2"],
    strz: [
      { od: -1, do: 0, e: "2 · 1e⁻" },
      { od: -1, do: -2, e: "2 · 1e⁻" },
    ],
    utl: "utlenianie: 2 O(−I) → O₂(0), oddają 2e⁻",
    red: "redukcja: 2 O(−I) → 2 O(−II), przyjmują 2e⁻",
    rown: ["2H2O2", "→", "2H2O", "+", "O2"],
  },
  claus: {
    el: "S",
    typ: "synproporcjonowanie",
    drob: ["H2S", "SO2", "S"],
    strz: [
      { od: -2, do: 0, e: "2 · 2e⁻" },
      { od: 4, do: 0, e: "4e⁻" },
    ],
    utl: "utlenianie: 2 S(−II) → 2 S(0), oddają 4e⁻",
    red: "redukcja: S(+IV) → S(0), przyjmuje 4e⁻",
    rown: ["2H2S", "+", "SO2", "→", "3S", "+", "2H2O"],
  },
  nh4no3: {
    el: "N",
    typ: "synproporcjonowanie",
    drob: ["NH4^+", "NO3^-", "N2O"],
    strz: [
      { od: -3, do: 1, e: "4e⁻" },
      { od: 5, do: 1, e: "4e⁻" },
    ],
    utl: "utlenianie: N(−III) → N(+I), oddaje 4e⁻",
    red: "redukcja: N(+V) → N(+I), przyjmuje 4e⁻",
    rown: ["NH4NO3", "→", "N2O", "+", "2H2O"],
  },
  chromian: {
    el: "Cr",
    typ: "to nie jest reakcja redoks",
    drob: ["CrO4^2-", "Cr2O7^2-"],
    strz: [],
    utl: "chrom ma +VI przed reakcją i po niej –",
    red: "żaden stopień utlenienia się nie zmienia",
    rown: ["2CrO4^2-", "+", "2H^+", "→", "Cr2O7^2-", "+", "H2O"],
  },
};

const MNO4: Record<string, Przem> = {
  kwasowe: {
    el: "Mn",
    typ: "kwasowe: roztwór się odbarwia",
    drob: ["MnO4^-", "Mn^2+"],
    strz: [{ od: 7, do: 2, e: "5e⁻" }],
    utl: "redukcja: Mn(+VII) → Mn(+II), przyjmuje 5e⁻",
    red: "produkt: bladoróżowy, prawie bezbarwny Mn²⁺",
    rown: ["MnO4^-", "+", "8H^+", "+", "5e^-", "→", "Mn^2+", "+", "4H2O"],
    probowka: [MN.ii, 0.25],
  },
  obojetne: {
    el: "Mn",
    typ: "obojętne: brunatny osad",
    drob: ["MnO4^-", "MnO2"],
    strz: [{ od: 7, do: 4, e: "3e⁻" }],
    utl: "redukcja: Mn(+VII) → Mn(+IV), przyjmuje 3e⁻",
    red: "produkt: brunatny osad MnO₂",
    rown: ["MnO4^-", "+", "2H2O", "+", "3e^-", "→", "MnO2", "+", "4OH^-"],
    probowka: [MN.iv, 0.12, MN.iv],
  },
  zasadowe: {
    el: "Mn",
    typ: "zasadowe: roztwór zielony",
    drob: ["MnO4^-", "MnO4^2-"],
    strz: [{ od: 7, do: 6, e: "1e⁻" }],
    utl: "redukcja: Mn(+VII) → Mn(+VI), przyjmuje 1e⁻",
    red: "produkt: zielony jon MnO₄²⁻",
    rown: ["MnO4^-", "+", "e^-", "→", "MnO4^2-"],
    probowka: [MN.vi, 0.6],
  },
};

/* ───────────────────────── rysunek ───────────────────────── */

const AX = 96; // oś
const YT = 92; // najwyższy szczebel
const YB = 412; // najniższy szczebel
const FSZ = 27; // wzory na szczeblach
const XS1 = 404; // pierwsza kolumna strzałek
const XS2 = 470; // druga kolumna strzałek

function Strzalka({ x, y1, y2, kolor, e }: { x: number; y1: number; y2: number; kolor: string; e?: string }) {
  const dol = y2 > y1;
  const g = dol ? -12 : 12;
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y1} x2={x} y2={y2 + g} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x - 10},${y2 + g} L${x},${y2} L${x + 10},${y2 + g} Z`} fill={kolor} />
      <circle cx={x} cy={y1} r={5.5} fill={kolor} />
      {e && (
        <Tekst x={x + 14} y={(y1 + y2) / 2 + 8} size={24} color={kolor} weight={700}>
          {e}
        </Tekst>
      )}
    </g>
  );
}

export default function StopnieUtlenieniaDrabina() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "rola"));
  const pIn = String(useSceneValue("pierwiastek", "S"));
  const rIn = String(useSceneValue("reakcja", "cl2-zimno"));
  const srod = String(useSceneValue("srodowisko", "kwasowe"));
  const wyborIn = String(useSceneValue("wybor", ""));
  const reakcja = tryb === "reakcja";
  const prz = reakcja ? (rIn === "mno4" ? (MNO4[srod] ?? MNO4.kwasowe!) : (PRZEM[rIn] ?? PRZEM["cl2-zimno"]!)) : null;
  const p = PIERW[prz ? prz.el : pIn] ?? PIERW.S!;
  const [klik, setKlik] = useStanKroku<string | null>(`${scene.step}|${p.sym}|${wyborIn}|${tryb}`, () => null);
  const wybor = klik ?? wyborIn;

  const krok = (YB - YT) / (p.max - p.min);
  const yS = (st: number) => YT + (p.max - st) * krok;
  const stWybranej = (() => {
    for (const [st, l] of Object.entries(p.szczeble)) if (l.some((d) => d.wz === wybor)) return Number(st);
    return null;
  })();

  // ───── chipy drobin ─────
  const chipy = [];
  for (let st = p.min; st <= p.max; st++) {
    const lista = p.szczeble[st];
    if (!lista) continue;
    let x = AX + 22;
    for (const d of lista) {
      const wTxt = szerokoscWzoru(d.wz, FSZ);
      const w = wTxt + (d.kolor ? 34 : 26);
      const y = yS(st);
      const on = reakcja ? prz!.drob.includes(d.wz) : d.wz === wybor;
      const klikalna = !reakcja;
      chipy.push(
        <g
          key={`${st}-${d.wz}`}
          role={klikalna ? "button" : undefined}
          tabIndex={klikalna ? 0 : undefined}
          aria-label={klikalna ? `Wybierz ${d.wz}` : undefined}
          style={{ cursor: klikalna ? "pointer" : "default" }}
          onClick={(e) => {
            if (!klikalna) return;
            e.stopPropagation();
            setKlik(d.wz);
          }}
          onKeyDown={(e) => {
            if (klikalna && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setKlik(d.wz);
            }
          }}
          opacity={reakcja && !on ? 0.38 : 1}
        >
          <rect x={x} y={y - 18} width={w} height={36} rx={11} fill={on ? "rgba(200,242,87,0.12)" : C.panel} stroke={on ? C.accent : C.line} strokeWidth={on ? 2.4 : 1.2} />
          {d.kolor && <rect x={x + 6} y={y - 11} width={8} height={22} rx={3} fill={d.kolor} stroke="rgba(255,255,255,0.45)" strokeWidth={1} />}
          <Wzor x={x + (d.kolor ? 21 : 13)} y={y + FSZ * 0.36} s={d.wz} size={FSZ} color={on ? C.accent : C.text} />
        </g>,
      );
      x += w + 10;
    }
  }

  // ───── strzałki ─────
  const strzalki = [];
  if (prz) {
    prz.strz.forEach((s, i) => {
      strzalki.push(<Strzalka key={i} x={i === 0 ? XS1 : XS2} y1={yS(s.od)} y2={yS(s.do)} kolor={s.do > s.od ? UTL : RED} e={s.e} />);
    });
  } else if (stWybranej !== null) {
    if (stWybranej < p.max) strzalki.push(<Strzalka key="u" x={XS1} y1={yS(stWybranej)} y2={yS(p.max)} kolor={UTL} e="utlenianie" />);
    if (stWybranej > p.min) strzalki.push(<Strzalka key="r" x={XS2} y1={yS(stWybranej)} y2={yS(p.min)} kolor={RED} e="redukcja" />);
  }

  // ───── opis ─────
  let l1: string[] = [];
  let l2 = "";
  let l3 = "";
  let rown: string[] | null = null;
  if (prz) {
    l1 = [prz.typ];
    l2 = prz.utl;
    l3 = prz.red;
    rown = prz.rown;
  } else if (stWybranej !== null) {
    const rola = stWybranej === p.max ? "tylko utleniacz" : stWybranej === p.min ? "tylko reduktor" : "utleniacz i reduktor";
    l1 = [wybor, ":", `${p.sym}(${stopien(stWybranej)})`, "–", rola];
    l2 = stWybranej < p.max ? "może oddać e⁻: utlenianie (jako reduktor)" : "nie odda e⁻: wyżej już nie ma szczebla";
    l3 = stWybranej > p.min ? "może przyjąć e⁻: redukcja (jako utleniacz)" : "nie przyjmie e⁻: niżej już nie ma szczebla";
  } else {
    l1 = ["kliknij", "drobinę", "na", "drabinie"];
  }

  const mno4 = prz?.probowka;

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Stopnie utlenienia: ${p.nazwa}. ${prz ? `${prz.typ}.` : wybor ? `Wybrana drobina ${wybor}.` : ""}`}>
      <Tekst x={24} y={38} size={27} weight={700} color={C.text}>
        {`${p.nazwa} (${p.sym}) – stopnie utlenienia`}
      </Tekst>

      <SvgPart id="drabina" anchor={[AX - 64, YT - 34]}>
        <rect x={10} y={YT - 30} width={XS1 - 24} height={YB - YT + 60} fill="transparent" />
        <line x1={AX} y1={YT - 22} x2={AX} y2={YB + 22} stroke={C.muted} strokeWidth={2} />
        <path d={`M${AX - 8},${YT - 14} L${AX},${YT - 30} L${AX + 8},${YT - 14} Z`} fill={C.muted} />
        {Array.from({ length: p.max - p.min + 1 }, (_, i) => p.min + i).map((st) => {
          const ma = !!p.szczeble[st] || st === p.min || st === p.max;
          return (
            <g key={st} pointerEvents="none">
              <line x1={AX - 7} y1={yS(st)} x2={AX + 7} y2={yS(st)} stroke={C.muted} strokeWidth={ma ? 2 : 1.2} />
              {ma && (
                <Tekst x={AX - 14} y={yS(st) + 9} size={26} weight={700} color={st === stWybranej ? C.accent : C.text} anchor="end">
                  {stopien(st)}
                </Tekst>
              )}
            </g>
          );
        })}
        {chipy}
      </SvgPart>

      <SvgPart id="strzalki" anchor={[XS2 + 50, YT]}>
        <rect x={XS1 - 20} y={YT - 24} width={180} height={YB - YT + 48} fill="transparent" />
        {strzalki}
        {mno4 && (
          <g pointerEvents="none">
            <Tekst x={528} y={YT + 4} size={23} color={C.muted} anchor="middle">
              po reakcji
            </Tekst>
            <Probowka x={496} y={YT + 22} w={64} h={200} poziom={0.7} barwa={mno4[0]} krycie={mno4[1]} osadBarwa={mno4[2]} osad={mno4[2] ? 0.14 : 0} zawiesina={mno4[2] ? 0.25 : 0} wyglad="krystaliczny" />
          </g>
        )}
      </SvgPart>

      <SvgPart id="opis" anchor={[24, 470]}>
        <rect x={10} y={444} width={580} height={152} fill="transparent" />
        <line x1={20} y1={446} x2={580} y2={446} stroke={C.line} strokeWidth={1.2} />
        <Rownanie x={24} y={480} t={l1} size={27} weight={700} color={prz || stWybranej !== null ? C.accent : C.muted} anchor="start" />
        {l2 && (
          <Tekst x={24} y={516} size={24} color={!prz ? UTL : prz.strz.length === 0 ? C.text : rIn === "mno4" ? RED : UTL} weight={500}>
            {l2}
          </Tekst>
        )}
        {l3 && (
          <Tekst x={24} y={550} size={24} color={!prz ? RED : prz.strz.length === 0 || rIn === "mno4" ? C.text : RED} weight={500}>
            {l3}
          </Tekst>
        )}
        {rown && <Rownanie x={24} y={588} t={rown} size={25} anchor="start" />}
      </SvgPart>
    </SvgStage>
  );
}
