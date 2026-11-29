/**
 * Elektroliza wody i wodór (2D, SVG) – trzy widoki jednej sceny (`widok`):
 *
 * 1. "elektroliza" – aparat Hofmanna: woda z dodatkiem elektrolitu, dwie elektrody i zasilacz prądu stałego.
 *    Przycisk „Włącz prąd” (włącz / wyłącz / od nowa; przebieg 12 s): przy katodzie (−, lewa rurka) wydziela się
 *    wodór, przy anodzie (+, prawa rurka) tlen. Objętości liczone z równania 2 H₂O → 2 H₂ + O₂: V(O₂) = V(H₂) / 2,
 *    wodoru przybywa do 20 cm³ (koniec podziałki), tlenu do 10 cm³. Pęcherzyków wodoru jest dwa razy więcej.
 *    Wypierana woda podnosi się w środkowym zbiorniku (wysokość umowna). Drobiny w rurkach: jedna cząsteczka na
 *    każde 2,5 cm³ gazu (umownie) – po 20 cm³ wodoru 8 cząsteczek H₂, a w 10 cm³ tlenu 4 cząsteczki O₂.
 * 2. "cykl" – łańcuch wodorowy z paskiem energii (wykres Sankeya, pas = energia, pomarańczowe odnogi = ciepło):
 *    prąd z OZE → elektrolizer → magazyn i transport (700 barów) → ogniwo paliwowe → silnik i koła.
 *    Liczby z lekcji: ze 100 kWh prądu do kół dociera 30–35 kWh (wodór) albo 70–75 kWh (akumulator).
 *    Podział strat między etapy jest orientacyjny (typowe sprawności: elektrolizer 70 %, sprężanie i transport 88 %,
 *    ogniwo paliwowe 55 %, silnik 95 % → 32 kWh; sieć z ładowarką, akumulator i silnik po 90 % → 73 kWh) –
 *    lekcja podaje tylko początek i koniec, więc scena pisze liczby tylko na początku i na końcu.
 *    `wodor: szary` – wodór z gazu ziemnego (reforming parowy): bez pasa energii, z chmurą CO₂ w fabryce
 *    (lekcja: ok. 9–10 kg CO₂ na 1 kg wodoru), a z rury auta i tak leci tylko woda.
 * 3. "laboratorium" – otrzymywanie wodoru z cynku i rozcieńczonego kwasu solnego, zbieranie do probówki
 *    dnem do góry (wodór wypiera powietrze w dół) albo nad wodą (wypiera wodę) – model drobinowy w probówce;
 *    potem próba z łuczywkiem: probówkę odsuwamy od źródła gazu, zbliżamy płonące łuczywko – „szczeknięcie”
 *    i kropelki wody na szkle (2 H₂ + O₂ → 2 H₂O). Dwa przyciski kolejno: „Dolej kwasu”, „Zbliż łuczywko”.
 *    Zasady bezpieczeństwa z lekcji w dolnej linii, piktogram „łatwopalne” przy tytule.
 *
 * Elementy (id → YAML `parts`):
 *   elektroliza:  "katoda", "anoda", "wodor", "tlen", "elektrolit", "zbiornik", "zasilacz", "rownanie", "stosunek"
 *   cykl:         "zrodlo", "wytwarzanie", "magazyn", "ogniwo-paliwowe", "odbiornik", "siec", "akumulator",
 *                 "energia", "straty", "co2", "porownanie"
 *   laboratorium: "reakcja", "rurka", "zbieranie", "luczywko", "bhp", "obserwacje"
 * Stan (`controls` / `state` / `params`):
 *   widok     ("elektroliza") – "elektroliza" | "cykl" | "laboratorium",
 *   etap      – elektroliza: "start" | "praca" | "koniec" (stan bez ruchu, zanim uczeń kliknie przycisk);
 *               cykl: "start" (pas pusty) | "koniec" (pełny, domyślnie);
 *               laboratorium: "start" | "zbieranie" | "zebrany" | "odsuniety" | "koniec",
 *   podpisy   (true)  – elektroliza: nazwy gazów i drobiny (false – zagadka „która rurka to wodór?”),
 *   drobiny   (true)  – elektroliza: cząsteczki w rurkach,
 *   energia   (false) – elektroliza: napis „energia elektryczna → energia chemiczna”,
 *   droga     ("wodor") – cykl: "wodor" | "bateria",
 *   wodor     ("zielony") – cykl: "zielony" | "szary",
 *   straty    (true)  – cykl: pas energii i odnogi ciepła (tylko dla zielonego wodoru i baterii),
 *   porownaj  (false) – cykl: słupki „do kół dociera” dla obu dróg,
 *               (`podpisy: false` w cyklu ukrywa podtytuł i napisy o CO₂ – do powtórki),
 *   zbieranie ("powietrze") – laboratorium: "powietrze" (dnem do góry) | "woda" (nad wodą),
 *   proba     (true)  – laboratorium: po zebraniu gazu przycisk „Zbliż łuczywko” (false – tylko zbieranie).
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, clamp, fmt, kolorPierwiastka, lerp } from "./svg-wspolne";
import { Babelek, FS, Napis, Rown, naOdcinkach, ulamek } from "./ogniwo-volty-i-daniella-wspolne";
import {
  Blysk,
  Dwuatom,
  IkonaAkumulator,
  IkonaElektrolizer,
  IkonaGaz,
  IkonaKolo,
  IkonaOgniwo,
  IkonaOze,
  IkonaReforming,
  IkonaSiec,
  IkonaZbiornik,
  Kropla,
  Luczywko,
  PiktogramPalny,
  Woda,
  pasStraty,
} from "./elektroliza-i-wodor-wspolne";

const VB = "0 0 600 600";
const K_H = kolorPierwiastka("H");
const K_O = kolorPierwiastka("O");

export default function ElektrolizaIWodor() {
  const widok = String(useSceneValue<string>("widok", "elektroliza"));
  if (widok === "cykl") return <Cykl />;
  if (widok === "laboratorium") return <Laboratorium />;
  return <Elektroliza />;
}

/* ═════════════════════════ 1. aparat Hofmanna ═════════════════════════ */

const DUR_E = 12;
const LX = 150; // rurka z wodorem (katoda)
const MX = 300; // zbiornik środkowy
const RX = 450; // rurka z tlenem (anoda)
const HW = 23; // połowa szerokości rurki
const T_TOP = 118;
const T_BOT = 440;
const Y0 = 124; // wewnętrzny wierzch rurki – tu zaczyna się gaz
const VMAX = 20; // cm³ wodoru na końcu
const SK = 10; // jednostek rysunku na 1 cm³
const EL_TOP = 352;
const EL_BOT = 424;
const STUB = 410; // wysokość wyprowadzenia elektrody
const BULB_Y = 124;
const BULB_R = 36;
const SRC_Y = 504;

function rurka(x: number) {
  return `M${x - HW},${T_BOT} L${x - HW},${T_TOP + 10} Q${x - HW},${T_TOP} ${x - HW + 10},${T_TOP} L${x + HW - 10},${T_TOP} Q${x + HW},${T_TOP} ${x + HW},${T_TOP + 10} L${x + HW},${T_BOT}`;
}

function Elektroliza() {
  const scene = useScene();
  const clipId = useId().replace(/:/g, "");
  const etap = String(useSceneValue<string>("etap", "start"));
  const podpisy = Boolean(useSceneValue<boolean>("podpisy", true));
  const drobiny = Boolean(useSceneValue<boolean>("drobiny", true));
  const energia = Boolean(useSceneValue<boolean>("energia", false));
  const play = usePlay(`e|${scene.step}|${etap}`, DUR_E, scene.motion > 0);
  const t = play.faza === "idle" ? (etap === "koniec" ? DUR_E : etap === "praca" ? DUR_E / 2 : 0) : play.t;
  const p = t / DUR_E;
  const vH = VMAX * p;
  const vO = vH / 2; // z równania: 2 cząsteczki H₂ na 1 cząsteczkę O₂
  const yH = Y0 + SK * vH;
  const yO = Y0 + SK * vO;
  const yM = lerp(132, 98, p); // poziom wody w zbiorniku (umowny)
  const prad = play.faza === "run" || (play.faza === "idle" && etap === "praca");
  const pokazPecherzyki = prad && t > 0 && t < DUR_E;
  const kolorDrutu = prad ? C.accent : C.metal;
  const btn = play.faza === "run" ? "Wyłącz prąd" : play.faza === "done" || (play.faza === "idle" && etap === "koniec") ? "Od nowa" : "Włącz prąd";
  const nazwaL = podpisy ? "H2" : "?";
  const nazwaP = podpisy ? "O2" : "?";

  // pęcherzyki: wodoru dwa razy więcej niż tlenu
  const pecherzyki = (x: number, yGaz: number, n: number, seed: number) =>
    pokazPecherzyki
      ? Array.from({ length: n }, (_, i) => {
          const f = ulamek(i / n + t * 0.55 + seed);
          const y = lerp(EL_TOP + 14, yGaz + 8, f);
          const bx = x - 13 + 26 * ulamek(i * 0.618 + seed);
          return <Babelek key={i} x={bx} y={y} r={2.6 + (i % 3)} opacity={f > 0.88 ? (1 - f) / 0.12 : 1} />;
        })
      : null;

  const czastki = (x: number, el: string, v: number, r: number) =>
    drobiny && podpisy
      ? Array.from({ length: 8 }, (_, k) =>
          v >= 2.5 * k + 1.6 ? <Dwuatom key={k} x={x + (k % 2 ? 8 : -8)} y={Y0 + 12.5 + 25 * k} el={el} r={r} kat={k % 4 === 1 ? 18 : k % 4 === 3 ? -18 : 0} /> : null,
        )
      : null;

  const podzialka = (x: number, strona: 1 | -1) => (
    <g pointerEvents="none">
      {Array.from({ length: 11 }, (_, i) => {
        const v = i * 2;
        const y = Y0 + SK * v;
        const dl = v % 10 === 0 ? 10 : 5;
        const x0 = x + strona * HW;
        return <line key={i} x1={x0} y1={y} x2={x0 + strona * dl} y2={y} stroke={C.szklo} strokeWidth={1.3} />;
      })}
      {[0, 10, 20].map((v) => (
        <text key={v} x={x + strona * (HW + 14)} y={Y0 + SK * v + 7} textAnchor={strona > 0 ? "start" : "end"} fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          {v === 20 ? "20 cm³" : String(v)}
        </text>
      ))}
    </g>
  );

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={`Elektroliza wody w aparacie Hofmanna. ${podpisy ? `Wodór: ${fmt(vH, 1)} cm³, tlen: ${fmt(vO, 1)} cm³` : `lewa rurka: ${fmt(vH, 1)} cm³, prawa rurka: ${fmt(vO, 1)} cm³`}.`}
    >
      <defs>
        <clipPath id={`${clipId}-bulb`}>
          <circle cx={MX} cy={BULB_Y} r={BULB_R - 3} />
        </clipPath>
      </defs>
      <Napis x={14} y={32} color={C.text} size={FS.txt} weight={700}>
        Elektroliza wody
      </Napis>
      {energia && (
        <>
          <Napis x={586} y={32} anchor="end" color={C.accent} weight={600}>
            energia elektryczna
          </Napis>
          <Napis x={586} y={58} anchor="end" color={C.accent} weight={600}>
            → energia chemiczna
          </Napis>
        </>
      )}

      <SvgPart id="stosunek" anchor={[250, 54]}>
        {vH > 0.05 ? (
          <Rown x={14} y={60} s={podpisy ? "V(H_{2}) : V(O_{2}) = 2 : 1" : "lewa : prawa = 2 : 1"} anchor="start" color={C.text} weight={600} />
        ) : (
          <Napis x={14} y={60}>
            gazu jeszcze nie ma
          </Napis>
        )}
      </SvgPart>

      {/* elektrolit: woda w rurkach i w łączniku */}
      <SvgPart id="elektrolit" anchor={[MX, T_BOT + 11]}>
        <rect x={LX - HW + 2} y={yH} width={2 * HW - 4} height={T_BOT - yH + 2} fill={C.woda} />
        <rect x={RX - HW + 2} y={yO} width={2 * HW - 4} height={T_BOT - yO + 2} fill={C.woda} />
        <rect x={LX - HW + 2} y={T_BOT} width={RX - LX + 2 * HW - 4} height={20} fill={C.woda} />
        <line x1={LX - HW + 2} y1={yH} x2={LX + HW - 2} y2={yH} stroke={C.wodaBrzeg} strokeWidth={2} />
        <line x1={RX - HW + 2} y1={yO} x2={RX + HW - 2} y2={yO} stroke={C.wodaBrzeg} strokeWidth={2} />
      </SvgPart>

      {/* zbiornik środkowy – woda wypierana przez gazy */}
      <SvgPart id="zbiornik" anchor={[MX + 44, BULB_Y - 24]}>
        <rect x={MX - 12} y={Math.max(yM, BULB_Y + BULB_R - 6)} width={24} height={T_BOT - Math.max(yM, BULB_Y + BULB_R - 6) + 2} fill={C.woda} />
        {yM < BULB_Y + BULB_R && <rect x={MX - BULB_R} y={yM} width={2 * BULB_R} height={BULB_Y + BULB_R - yM} fill={C.woda} clipPath={`url(#${clipId}-bulb)`} />}
        <line x1={yM < BULB_Y + BULB_R - 6 ? MX - Math.sqrt(Math.max(0, (BULB_R - 3) ** 2 - (yM - BULB_Y) ** 2)) : MX - 12} y1={yM} x2={yM < BULB_Y + BULB_R - 6 ? MX + Math.sqrt(Math.max(0, (BULB_R - 3) ** 2 - (yM - BULB_Y) ** 2)) : MX + 12} y2={yM} stroke={C.wodaBrzeg} strokeWidth={2} />
        <path d={`M${MX - 14},${T_BOT} L${MX - 14},${BULB_Y + BULB_R - 4}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        <path d={`M${MX + 14},${T_BOT} L${MX + 14},${BULB_Y + BULB_R - 4}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        <path d={`M${MX - 14},${BULB_Y + BULB_R - 4} A${BULB_R},${BULB_R} 0 0 1 ${MX - 7},${BULB_Y - BULB_R + 1} L${MX - 7},${BULB_Y - BULB_R - 10}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        <path d={`M${MX + 14},${BULB_Y + BULB_R - 4} A${BULB_R},${BULB_R} 0 0 0 ${MX + 7},${BULB_Y - BULB_R + 1} L${MX + 7},${BULB_Y - BULB_R - 10}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
      </SvgPart>

      {/* gazy */}
      <SvgPart id="wodor" anchor={[LX, Y0 + 44]}>
        <rect x={LX - HW + 2} y={Y0 - 4} width={2 * HW - 4} height={Math.max(0, yH - Y0 + 4)} fill="rgba(233,233,242,0.08)" />
        {czastki(LX, "H", vH, 6.5)}
        {podzialka(LX, 1)}
        <Rown x={14} y={164} s={podpisy ? "H_{2}" : "?"} anchor="start" size={FS.big} color={podpisy ? K_H : C.text} weight={700} />
        <Napis x={14} y={190}>
          {podpisy ? "wodór" : "gaz"}
        </Napis>
        <text x={14} y={220} fontSize={FS.txt} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`${fmt(vH, 1)} cm³`}
        </text>
      </SvgPart>
      <SvgPart id="tlen" anchor={[RX, Y0 + 44]}>
        <rect x={RX - HW + 2} y={Y0 - 4} width={2 * HW - 4} height={Math.max(0, yO - Y0 + 4)} fill="rgba(240,100,90,0.08)" />
        {czastki(RX, "O", vO, 7.5)}
        {podzialka(RX, -1)}
        <Rown x={586} y={164} s={podpisy ? "O_{2}" : "?"} anchor="end" size={FS.big} color={podpisy ? K_O : C.text} weight={700} />
        <Napis x={586} y={190} anchor="end">
          {podpisy ? "tlen" : "gaz"}
        </Napis>
        <text x={586} y={220} textAnchor="end" fontSize={FS.txt} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`${fmt(vO, 1)} cm³`}
        </text>
      </SvgPart>

      {/* szkło: rurki boczne z kranikami, łącznik */}
      <g pointerEvents="none">
        {[LX, RX].map((x) => (
          <g key={x}>
            <path d={rurka(x)} fill="none" stroke={C.szklo} strokeWidth={2.2} />
            <line x1={x} y1={T_TOP} x2={x} y2={96} stroke={C.szklo} strokeWidth={4} />
            <rect x={x - 15} y={98} width={30} height={7} rx={3} fill={C.ink} stroke={C.szklo} strokeWidth={1.8} />
          </g>
        ))}
        <path d={`M${LX - HW},${T_BOT} L${LX - HW},${T_BOT + 12} Q${LX - HW},${T_BOT + 22} ${LX - HW + 10},${T_BOT + 22} L${RX + HW - 10},${T_BOT + 22} Q${RX + HW},${T_BOT + 22} ${RX + HW},${T_BOT + 12} L${RX + HW},${T_BOT}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        <line x1={LX + HW} y1={T_BOT} x2={MX - 14} y2={T_BOT} stroke={C.szklo} strokeWidth={2.2} />
        <line x1={MX + 14} y1={T_BOT} x2={RX - HW} y2={T_BOT} stroke={C.szklo} strokeWidth={2.2} />
      </g>

      {/* elektrody */}
      <SvgPart id="katoda" anchor={[LX, EL_TOP - 24]}>
        <rect x={LX - 5} y={EL_TOP} width={10} height={EL_BOT - EL_TOP} rx={2} fill={C.metal} />
        <line x1={LX - 5} y1={STUB} x2={95} y2={STUB} stroke={kolorDrutu} strokeWidth={3} />
        {pecherzyki(LX, yH, 8, 0)}
        <Napis x={14} y={382} color={C.minus} weight={700}>
          katoda
        </Napis>
        <Napis x={14} y={438} color={C.minus} weight={700} size={FS.big}>
          (−)
        </Napis>
      </SvgPart>
      <SvgPart id="anoda" anchor={[RX, EL_TOP - 24]}>
        <rect x={RX - 5} y={EL_TOP} width={10} height={EL_BOT - EL_TOP} rx={2} fill={C.metal} />
        <line x1={RX + 5} y1={STUB} x2={505} y2={STUB} stroke={kolorDrutu} strokeWidth={3} />
        {pecherzyki(RX, yO, 4, 0.31)}
        <Napis x={586} y={382} anchor="end" color={C.plus} weight={700}>
          anoda
        </Napis>
        <Napis x={586} y={438} anchor="end" color={C.plus} weight={700} size={FS.big}>
          (+)
        </Napis>
      </SvgPart>

      {/* zasilacz prądu stałego */}
      <SvgPart id="zasilacz" anchor={[300, SRC_Y - 30]}>
        <polyline points={`95,${STUB} 95,${SRC_Y} 200,${SRC_Y}`} fill="none" stroke={kolorDrutu} strokeWidth={3} />
        <polyline points={`505,${STUB} 505,${SRC_Y} 400,${SRC_Y}`} fill="none" stroke={kolorDrutu} strokeWidth={3} />
        <rect x={200} y={SRC_Y - 24} width={200} height={48} rx={9} fill={C.ink} stroke={prad ? C.accent : C.metal} strokeWidth={2} />
        <Napis x={216} y={SRC_Y + 9} color={C.minus} weight={800} size={FS.big}>
          −
        </Napis>
        <Napis x={384} y={SRC_Y + 9} anchor="end" color={C.plus} weight={800} size={FS.big}>
          +
        </Napis>
        <Napis x={300} y={SRC_Y + 7} anchor="middle" color={prad ? C.accent : C.muted} weight={600}>
          {prad ? "prąd płynie" : "prąd stały"}
        </Napis>
      </SvgPart>

      <SvgPart id="rownanie" anchor={[560, 572]}>
        <Rown x={352} y={586} s="2H_{2}O" anchor="end" size={FS.txt} />
        <line x1={360} y1={578} x2={404} y2={578} stroke={C.text} strokeWidth={2} />
        <path d="M398,573 L406,578 L398,583" fill="none" stroke={C.text} strokeWidth={2} />
        <Napis x={382} y={566} anchor="middle" size={FS.small}>
          prąd
        </Napis>
        <Rown x={414} y={586} s="2H_{2} + O_{2}" anchor="start" size={FS.txt} />
      </SvgPart>

      <Guzik x={14} y={544} w={200} h={50} label={btn} onClick={play.toggle} />
    </SvgStage>
  );
}

/* ═════════════════════════ 2. cykl wodorowy ═════════════════════════ */

const DUR_C = 7;
const ROWS = [104, 182, 260, 338, 416];
const BX = 360; // lewa krawędź pasa energii (1 kWh = 1 jednostka szerokości)
const ETA_H2 = [0.7, 0.88, 0.55, 0.95];
const ETA_BAT = [0.9, 0.9, 0.9];

function energie(eta: number[]): number[] {
  const e = [100];
  for (const k of eta) e.push(e[e.length - 1]! * k);
  return e;
}
const E_H2 = energie(ETA_H2); // 100 → 32,2 kWh (lekcja: 30–35)
const E_BAT = energie(ETA_BAT); // 100 → 72,9 kWh (lekcja: 70–75)

interface Ogniwo {
  id: string;
  nazwa: string;
  opis: string;
  rown?: boolean;
  ikona: (kat: number) => ReactElement;
}

function Cykl() {
  const scene = useScene();
  const clipId = useId().replace(/:/g, "");
  const bateria = String(useSceneValue<string>("droga", "wodor")) === "bateria";
  const wodorZ = String(useSceneValue<string>("wodor", "zielony"));
  const szary = !bateria && wodorZ === "szary";
  const straty = Boolean(useSceneValue<boolean>("straty", true));
  const porownaj = Boolean(useSceneValue<boolean>("porownaj", false));
  const podpisy = Boolean(useSceneValue<boolean>("podpisy", true));
  const etap = String(useSceneValue<string>("etap", "koniec"));
  const play = usePlay(`c|${scene.step}|${bateria}|${szary}|${etap}`, DUR_C, scene.motion > 0);
  const t = play.faza === "idle" ? (etap === "start" ? 0 : DUR_C) : play.t;
  const p = t / DUR_C;
  const ruch = play.faza === "run";
  const kat = t * 140;
  const pas = straty && !szary;

  const ogniwa: Ogniwo[] = bateria
    ? [
        { id: "zrodlo", nazwa: "prąd z OZE", opis: "wiatr i słońce", ikona: (k) => <IkonaOze x={44} y={ROWS[0]!} kat={k} /> },
        { id: "siec", nazwa: "sieć i ładowarka", opis: "przesył prądu", ikona: () => <IkonaSiec x={44} y={ROWS[1]!} /> },
        { id: "akumulator", nazwa: "akumulator", opis: "ładowanie, jazda", ikona: () => <IkonaAkumulator x={44} y={ROWS[2]!} poziom={0.25 + 0.6 * clamp(p * 1.6, 0, 1)} /> },
        { id: "odbiornik", nazwa: "silnik i koła", opis: "napęd auta", ikona: (k) => <IkonaKolo x={44} y={ROWS[3]!} kat={k} /> },
      ]
    : [
        szary
          ? { id: "zrodlo", nazwa: "gaz ziemny", opis: "metan CH_{4}", rown: true, ikona: () => <IkonaGaz x={44} y={ROWS[0]!} /> }
          : { id: "zrodlo", nazwa: "prąd z OZE", opis: "wiatr i słońce", ikona: (k) => <IkonaOze x={44} y={ROWS[0]!} kat={k} /> },
        szary
          ? { id: "wytwarzanie", nazwa: "reforming parowy", opis: "metan + para wodna", ikona: () => <IkonaReforming x={44} y={ROWS[1]!} /> }
          : { id: "wytwarzanie", nazwa: "elektrolizer", opis: "2H_{2}O → 2H_{2} + O_{2}", rown: true, ikona: () => <IkonaElektrolizer x={44} y={ROWS[1]!} /> },
        { id: "magazyn", nazwa: "magazyn i transport", opis: "sprężony do 700 barów", ikona: () => <IkonaZbiornik x={44} y={ROWS[2]!} /> },
        { id: "ogniwo-paliwowe", nazwa: "ogniwo paliwowe", opis: "2H_{2} + O_{2} → 2H_{2}O", rown: true, ikona: () => <IkonaOgniwo x={44} y={ROWS[3]!} /> },
        { id: "odbiornik", nazwa: "silnik i koła", opis: "z rury: tylko woda", ikona: (k) => <IkonaKolo x={44} y={ROWS[4]!} kat={k} /> },
      ];
  const n = ogniwa.length;
  const E = bateria ? E_BAT : E_H2;
  const nosniki = bateria ? ["prąd", "prąd", "prąd"] : [szary ? "metan" : "prąd", "H₂", "H₂", "prąd"];
  const kolorNosnika = (s: string) => (s === "prąd" ? C.accent : s === "H₂" ? K_H : C.metal);
  const yTop = ROWS[0]! - 18;
  const yBot = ROWS[n - 1]! + 18;
  const yOdkryte = lerp(yTop, yBot, p);
  const doszlo = (i: number) => yOdkryte >= ROWS[i]! - 18 || t >= DUR_C;
  const tytul = bateria ? "Auto na baterie" : szary ? "Szary wodór" : "Zielony wodór";
  const podtytul = bateria ? "prąd prosto do akumulatora" : szary ? "z gazu ziemnego – CO₂ w fabryce" : "prąd z OZE – bez emisji CO₂";
  const btn = napisGuzika(play.faza, "Puść energię", "Jeszcze raz");
  const koniecTekst = bateria ? "70–75 kWh" : "30–35 kWh";

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${tytul}: ${ogniwa.map((o) => o.nazwa).join(" → ")}.${pas ? ` Ze 100 kWh do kół dociera ${koniecTekst}.` : ""}`}>
      <defs>
        <clipPath id={`${clipId}-pas`}>
          <rect x={0} y={0} width={600} height={yOdkryte + (t >= DUR_C ? 60 : 0)} />
        </clipPath>
      </defs>
      <Napis x={14} y={32} color={C.text} size={FS.txt} weight={700}>
        {tytul}
      </Napis>
      {podpisy && (
        <Napis x={14} y={60} color={szary ? C.plus : C.mint}>
          {podtytul}
        </Napis>
      )}

      {/* ogniwa łańcucha */}
      {ogniwa.map((o, i) => {
        const y = ROWS[i]!;
        const lit = doszlo(i);
        return (
          <SvgPart key={o.id} id={o.id} anchor={[18, y - 30]}>
            <rect x={12} y={y - 32} width={64} height={64} rx={12} fill={C.panel} stroke={lit ? C.line : "rgba(255,255,255,0.06)"} strokeWidth={1.5} />
            <g opacity={lit ? 1 : 0.45}>{o.ikona(ruch && lit ? kat : 0)}</g>
            <Napis x={88} y={y - 6} color={C.text} weight={700} size={FS.txt}>
              {o.nazwa}
            </Napis>
            {o.rown ? <Rown x={88} y={y + 21} s={o.opis} anchor="start" color={C.muted} weight={500} /> : <Napis x={88} y={y + 21}>{o.opis}</Napis>}
          </SvgPart>
        );
      })}
      {/* nośnik energii między ogniwami */}
      {nosniki.map((s, i) => {
        const y1 = ROWS[i]! + 33;
        const y2 = ROWS[i + 1]! - 33;
        const k = kolorNosnika(s);
        return (
          <g key={i} pointerEvents="none" opacity={doszlo(i + 1) ? 1 : 0.4}>
            <line x1={44} y1={y1} x2={44} y2={y2 - 4} stroke={k} strokeWidth={3} strokeDasharray={s === "prąd" ? undefined : "5 4"} strokeDashoffset={-t * 24} />
            <path d={`M38,${y2 - 7} L44,${y2} L50,${y2 - 7}`} fill="none" stroke={k} strokeWidth={2.5} strokeLinejoin="round" />
            <Napis x={56} y={(y1 + y2) / 2 + 7} color={k} size={FS.small} weight={600}>
              {s}
            </Napis>
          </g>
        );
      })}

      {/* pas energii (Sankey): węzły i przejścia */}
      {pas && (
        <g clipPath={`url(#${clipId}-pas)`}>
          <SvgPart id="straty" anchor={[560, ROWS[n - 2]! + 40]}>
            {E.slice(0, -1).map((e, i) => (
              <path key={i} d={pasStraty(BX + E[i + 1]!, BX + e, ROWS[i]! + 18, 6, 548)} fill={C.hot} fillOpacity={0.55} stroke={C.hot} strokeOpacity={0.8} strokeWidth={1} />
            ))}
            <Napis x={586} y={ROWS[n - 2]! + 14} anchor="end" color={C.hot} weight={600}>
              ciepło
            </Napis>
          </SvgPart>
          <SvgPart id="energia" anchor={[BX + 50, ROWS[0]! - 30]}>
            {E.map((e, i) => (
              <g key={i}>
                <rect x={BX} y={ROWS[i]! - 18} width={e} height={36} fill={C.accent} fillOpacity={0.55} stroke={C.accent} strokeWidth={1.2} />
                {i < n - 1 && <rect x={BX} y={ROWS[i]! + 18} width={E[i + 1]!} height={ROWS[i + 1]! - ROWS[i]! - 36} fill={C.accent} fillOpacity={0.3} />}
              </g>
            ))}
            <Napis x={BX + 110} y={ROWS[0]! + 8} color={C.text} weight={700} size={FS.txt}>
              100 kWh
            </Napis>
            {t >= DUR_C - 0.05 && (
              <Napis x={BX + E[n - 1]! + 10} y={ROWS[n - 1]! + 8} color={C.accent} weight={700} size={FS.txt}>
                {koniecTekst}
              </Napis>
            )}
          </SvgPart>
        </g>
      )}

      {/* CO₂ przy produkcji */}
      {!bateria && !pas && podpisy && (
        <SvgPart id="co2" anchor={[548, ROWS[1]! - 34]}>
          {szary ? (
            <>
              {[
                [-26, 6, 20],
                [0, -6, 26],
                [28, 4, 20],
                [8, 14, 18],
              ].map(([dx, dy, r], i) => (
                <circle key={i} cx={480 + dx!} cy={ROWS[1]! - 8 + dy!} r={r} fill="rgba(170,172,196,0.22)" />
              ))}
              <Rown x={480} y={ROWS[1]! + 2} s="CO_{2}" size={FS.big} color={C.text} weight={700} />
              <Napis x={480} y={ROWS[1]! + 46} anchor="middle" color={C.plus} weight={600}>
                ok. 9–10 kg CO₂
              </Napis>
              <Napis x={480} y={ROWS[1]! + 70} anchor="middle" color={C.muted}>
                na 1 kg wodoru
              </Napis>
            </>
          ) : (
            <Napis x={480} y={ROWS[1]! + 8} anchor="middle" color={C.mint} weight={700}>
              bez CO₂
            </Napis>
          )}
          <Napis x={480} y={ROWS[4]! + 8} anchor="middle" color={C.mint} weight={600}>
            na ulicy: 0 CO₂
          </Napis>
        </SvgPart>
      )}

      {/* słupki porównania albo legenda */}
      {porownaj ? (
        <SvgPart id="porownanie" anchor={[560, 482]}>
          <Napis x={14} y={468} color={C.text} weight={600}>
            ze 100 kWh do kół dociera:
          </Napis>
          {[
            { nazwa: "wodór", e: E_H2[E_H2.length - 1]!, txt: "30–35 kWh", y: 480, ten: !bateria },
            { nazwa: "bateria", e: E_BAT[E_BAT.length - 1]!, txt: "70–75 kWh", y: 508, ten: bateria },
          ].map((s) => (
            <g key={s.nazwa}>
              <Napis x={14} y={s.y + 16} color={s.ten ? C.text : C.muted} weight={s.ten ? 700 : 500}>
                {s.nazwa}
              </Napis>
              <rect x={110} y={s.y} width={250} height={20} rx={4} fill="rgba(255,255,255,0.05)" />
              <rect x={110} y={s.y} width={2.5 * s.e} height={20} rx={4} fill={C.accent} fillOpacity={s.ten ? 0.75 : 0.4} />
              <Napis x={120 + 2.5 * s.e} y={s.y + 16} color={s.ten ? C.accent : C.muted} weight={700}>
                {s.txt}
              </Napis>
            </g>
          ))}
        </SvgPart>
      ) : (
        pas && (
          <g pointerEvents="none">
            <rect x={14} y={480} width={26} height={16} rx={3} fill={C.accent} fillOpacity={0.55} />
            <Napis x={48} y={495}>
              energia użyteczna
            </Napis>
            <rect x={268} y={480} width={26} height={16} rx={3} fill={C.hot} fillOpacity={0.55} />
            <Napis x={302} y={495}>
              ciepło – straty
            </Napis>
          </g>
        )
      )}

      <Guzik x={14} y={544} w={240} h={50} label={btn} onClick={play.toggle} />
    </SvgStage>
  );
}

/* ═════════════════════════ 3. laboratorium ═════════════════════════ */

const DUR_A = 8; // dolewanie kwasu i zbieranie gazu
const DUR_B = 6.5; // odsunięcie probówki i próba z łuczywkiem
const T_KWAS = 1.2;
const T_POP = 3.6;
const AX = 130;
const A_TOP = 214;
const A_BOT = 440;
const A_LIQ = 330;
const BX0 = 430;

function Laboratorium() {
  const scene = useScene();
  const etap = String(useSceneValue<string>("etap", "start"));
  const woda = String(useSceneValue<string>("zbieranie", "powietrze")) === "woda";
  const proba = Boolean(useSceneValue<boolean>("proba", true));
  const key = `${scene.step}|${etap}|${woda}`;
  const playA = usePlay(`a|${key}`, DUR_A, scene.motion > 0);
  const playB = usePlay(`b|${key}`, DUR_B, scene.motion > 0);
  const tA = etap === "start" || etap === "zbieranie" ? (playA.faza === "idle" ? (etap === "zbieranie" ? 4.6 : 0) : playA.t) : DUR_A;
  const tBstat = etap === "koniec" ? DUR_B : etap === "odsuniety" ? 2.1 : 0;
  const fazaB = tA >= DUR_A && proba;
  const tB = !fazaB ? 0 : playB.faza === "idle" ? tBstat : playB.t;

  // probówka B: położenie (zbieranie → odsunięcie)
  const top0 = woda ? 230 : 200;
  const mouth0 = woda ? 440 : 420;
  const lift = woda ? 90 : 40;
  const sLift = smooth(clamp(tB / 0.8, 0, 1));
  const sMove = smooth(clamp((tB - 0.8) / 1.2, 0, 1));
  const bx = BX0 + 100 * sMove;
  const dy = -lift * sLift;
  const top = top0 + dy;
  const mouth = mouth0 + dy;
  const kwas = clamp(tA / T_KWAS, 0, 1);
  const fill = clamp((tA - 1.6) / 5.6, 0, 1);
  const reaguje = tA > T_KWAS && tA < DUR_A && !fazaB;
  const yI = lerp(top0 + 4, mouth0, fill);
  const pop = tB >= T_POP;
  const korek = tB > 0.05 && tB < 2.2;
  const luczX = lerp(620, bx + 2, smooth(clamp((tB - 2.2) / 1.4, 0, 1)));
  const luczY = mouth + 30;
  const krople = pop ? Math.floor(clamp((tB - T_POP) / 1.8, 0, 1) * 10) : 0;

  let btn: string;
  let klik: () => void;
  if (!fazaB) {
    btn = napisGuzika(playA.faza, "Dolej kwasu");
    klik = playA.toggle;
  } else {
    btn = playB.faza === "idle" ? (etap === "koniec" ? "Jeszcze raz" : "Zbliż łuczywko") : napisGuzika(playB.faza, "Zbliż łuczywko", "Jeszcze raz");
    klik = playB.toggle;
  }

  // drobiny w probówce B: 10 miejsc (2 kolumny × 5 rzędów) od dna (u góry) do wylotu
  const nH = pop ? 0 : Math.round(fill * 10);
  const miejsca = Array.from({ length: 10 }, (_, k) => {
    const j = Math.floor(k / 2);
    const c = k % 2;
    return { x: bx + (c ? 15 : -15), y: top + 30 + (j * (mouth0 - top0 - 50)) / 4, k };
  });

  const rurka: [number, number][] = [
    [AX, A_TOP - 14],
    [AX, 150],
    [330, 150],
    [330, 470],
    [BX0, 470],
    [BX0, woda ? 456 : 400],
  ];
  const rurkaD = rurka.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

  const obs1 = !fazaB
    ? tA <= 0
      ? "probówka z cynkiem"
      : tA < T_KWAS
        ? "dolewamy kwasu"
        : fill < 1
          ? "pęcherzyki wodoru"
          : "probówka pełna wodoru"
    : pop
      ? ""
      : tB <= 0
        ? "probówka pełna wodoru"
        : tB < 2.2
          ? "odsuwamy od źródła gazu"
          : "zbliżamy łuczywko";
  const obs2 = !fazaB || tB <= 0 ? "gaz jest bezbarwny" : pop ? "kropelki wody na szkle" : "probówka dnem do góry";

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Otrzymywanie wodoru z cynku i kwasu solnego, zbieranie ${woda ? "nad wodą" : "do probówki dnem do góry"}. ${pop ? "Próba z łuczywkiem: szczeknięcie i kropelki wody." : ""}`}>
      <Napis x={14} y={32} color={C.text} size={FS.txt} weight={700}>
        Wodór w pracowni
      </Napis>
      <Napis x={14} y={60}>
        {woda ? "zbieramy nad wodą" : "zbieramy: probówka dnem do góry"}
      </Napis>

      <SvgPart id="bhp" anchor={[520, 82]}>
        <PiktogramPalny x={566} y={42} s={22} />
        <Napis x={536} y={50} anchor="end" color={C.text} weight={600}>
          łatwopalny
        </Napis>
        <Napis x={586} y={526} anchor="end" color={C.plus} weight={600}>
          {fazaB ? "BHP: ogień z dala od źródła gazu" : "BHP: okulary, mała porcja gazu"}
        </Napis>
      </SvgPart>

      {/* krystalizator z wodą */}
      {woda && (
        <g pointerEvents="none">
          <rect x={302} y={412} width={256} height={76} fill={C.woda} />
          <line x1={302} y1={412} x2={558} y2={412} stroke={C.wodaBrzeg} strokeWidth={2} />
          <path d="M300,398 L300,480 Q300,490 310,490 L550,490 Q560,490 560,480 L560,398" fill="none" stroke={C.szklo} strokeWidth={2.2} />
          <Napis x={552} y={480} anchor="end" size={FS.small}>
            woda
          </Napis>
        </g>
      )}

      {/* probówka z cynkiem i kwasem */}
      <SvgPart id="reakcja" anchor={[AX + 44, 390]}>
        <line x1={40} y1={170} x2={40} y2={452} stroke={C.dim} strokeWidth={4} />
        <rect x={20} y={450} width={74} height={8} rx={3} fill={C.dim} />
        <line x1={40} y1={262} x2={AX - 26} y2={262} stroke={C.dim} strokeWidth={4} />
        <path d={`M${AX - 25},${A_LIQ + (A_BOT - A_LIQ) * (1 - kwas)} L${AX - 25},${A_BOT - 25} A25,25 0 0 0 ${AX + 25},${A_BOT - 25} L${AX + 25},${A_LIQ + (A_BOT - A_LIQ) * (1 - kwas)} Z`} fill="rgba(200,242,87,0.10)" opacity={kwas > 0 ? 1 : 0} />
        {kwas > 0 && <line x1={AX - 24} y1={A_LIQ + (A_BOT - A_LIQ) * (1 - kwas)} x2={AX + 24} y2={A_LIQ + (A_BOT - A_LIQ) * (1 - kwas)} stroke="rgba(200,242,87,0.5)" strokeWidth={1.6} />}
        {[
          [-12, 430, 9],
          [6, 433, 8],
          [-2, 420, 7],
          [14, 424, 6],
        ].map(([dx, y, r], i) => (
          <circle key={i} cx={AX + dx!} cy={y!} r={r! * (1 - 0.12 * clamp((tA - T_KWAS) / (DUR_A - T_KWAS), 0, 1))} fill={kolorPierwiastka("Zn")} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
        ))}
        {reaguje &&
          Array.from({ length: 7 }, (_, i) => {
            const f = ulamek(i / 7 + tA * 0.8);
            return <Babelek key={i} x={AX - 16 + 32 * ulamek(i * 0.618)} y={lerp(415, A_LIQ + 6, f)} r={2.5 + (i % 3)} opacity={f > 0.85 ? (1 - f) / 0.15 : 1} />;
          })}
        <path d={`M${AX - 25},${A_TOP} L${AX - 25},${A_BOT - 25} A25,25 0 0 0 ${AX + 25},${A_BOT - 25} L${AX + 25},${A_TOP}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        <rect x={AX - 19} y={A_TOP - 16} width={38} height={22} rx={4} fill="#a07850" />
        <Napis x={AX} y={482} anchor="middle" color={C.text} weight={600}>
          cynk +
        </Napis>
        <Napis x={AX} y={506} anchor="middle">
          rozc. kwas solny
        </Napis>
      </SvgPart>

      {/* rurka odprowadzająca */}
      <SvgPart id="rurka" anchor={[232, 150]}>
        <path d={rurkaD} fill="none" stroke={C.szklo} strokeWidth={9} strokeLinejoin="round" />
        <path d={rurkaD} fill="none" stroke="#1b1a2e" strokeWidth={5} strokeLinejoin="round" />
        {reaguje &&
          fill < 1 &&
          Array.from({ length: 5 }, (_, i) => {
            const [x, y] = naOdcinkach(rurka, ulamek(i / 5 + tA * 0.35));
            return <circle key={i} cx={x} cy={y} r={2.4} fill={K_H} />;
          })}
      </SvgPart>

      {/* probówka zbierająca */}
      <SvgPart id="zbieranie" anchor={[bx, top - 24]}>
        {woda && !fazaB && <rect x={bx - 25} y={yI} width={50} height={mouth - yI} fill={C.woda} />}
        {woda && !fazaB && <line x1={bx - 25} y1={yI} x2={bx + 25} y2={yI} stroke={C.wodaBrzeg} strokeWidth={2} />}
        {miejsca.map((m) => {
          if (m.k < nH) {
            if (woda && m.y > yI - 6) return null;
            return <Dwuatom key={m.k} x={m.x} y={m.y} el="H" r={5.5} kat={m.k % 3 === 1 ? 30 : 0} />;
          }
          if (woda || pop) return null;
          return <Dwuatom key={m.k} x={m.x} y={m.y} el={m.k % 5 === 3 ? "O" : "N"} r={6} kat={m.k % 3 === 2 ? -30 : 0} />;
        })}
        {/* powietrze wypychane w dół */}
        {!woda &&
          !fazaB &&
          fill > 0 &&
          fill < 1 &&
          [0, 1].map((i) => {
            const f = ulamek(tA * 0.45 + i / 2);
            return <Dwuatom key={`w${i}`} x={bx + (i ? 12 : -12)} y={mouth + 12 + 34 * f} el={i ? "O" : "N"} r={6} opacity={1 - f} />;
          })}
        {/* nad wodą: pęcherzyki z rurki */}
        {woda &&
          reaguje &&
          fill < 1 &&
          [0, 1, 2].map((i) => {
            const f = ulamek(tA * 0.9 + i / 3);
            return <Babelek key={`b${i}`} x={bx - 4 + 8 * i} y={lerp(452, yI + 6, f)} r={3 + (i % 2)} />;
          })}
        {/* po próbie: cząsteczki wody i kropelki na ściankach */}
        {pop &&
          [0, 1, 2].map((i) => <Woda key={`h2o${i}`} x={bx + (i === 1 ? 8 : -6)} y={top + 50 + i * 52} r={6} opacity={clamp((tB - T_POP) / 0.8, 0, 1)} />)}
        {Array.from({ length: krople }, (_, i) => (
          <Kropla key={`k${i}`} x={bx + (i % 2 ? 22 : -22)} y={top + 26 + Math.floor(i / 2) * 36 + (i % 2) * 16} r={3 + (i % 3) * 0.6} />
        ))}
        <path d={`M${bx - 28},${mouth} L${bx - 28},${top + 28} A28,28 0 0 1 ${bx + 28},${top + 28} L${bx + 28},${mouth}`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
        {korek && <rect x={bx - 22} y={mouth - 4} width={44} height={16} rx={4} fill="#a07850" />}
        {fazaB ? (
          !pop && <Rown x={bx - 40} y={top + 44} s="H_{2}" anchor="end" size={FS.big} color={K_H} weight={700} />
        ) : (
          <>
            <Rown x={bx + 40} y={top + 44} s="H_{2}" anchor="start" size={FS.big} color={K_H} weight={700} />
            <Napis x={bx + 40} y={top + 70}>
              wodór
            </Napis>
            {!woda && fill < 1 && (
              <Napis x={bx + 40} y={mouth + 34}>
                powietrze
              </Napis>
            )}
          </>
        )}
      </SvgPart>

      {/* łuczywko i „szczeknięcie” */}
      <SvgPart id="luczywko" anchor={[540, 470]}>
        {fazaB && tB > 2.2 && <Luczywko x={luczX} y={luczY} dl={120} />}
        {pop && <Blysk x={bx} y={mouth - 6} r={34} opacity={clamp(1 - (tB - T_POP) / 1.2, 0, 1)} />}
        {pop && (
          <Napis x={586} y={top - 18} anchor="end" color={C.light} weight={700} size={FS.txt}>
            „szczeknięcie”!
          </Napis>
        )}
      </SvgPart>

      <SvgPart id="obserwacje" anchor={[560, 566]}>
        {fazaB && pop ? <Rown x={280} y={566} s="2H_{2} + O_{2} → 2H_{2}O" anchor="start" size={FS.txt} /> : <Napis x={280} y={566} color={C.text} weight={600} size={FS.txt}>{obs1}</Napis>}
        <Napis x={280} y={592}>
          {obs2}
        </Napis>
      </SvgPart>

      <Guzik x={14} y={544} w={250} h={50} label={btn} onClick={klik} />
    </SvgStage>
  );
}
