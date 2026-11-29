/**
 * Synteza i wydajność (2D, SVG) – dwa widoki (`widok`):
 *
 * 1. "linia" – linia technologiczna dwuetapowej syntezy CuO z lekcji, siedem etapów (`etap` 1–7):
 *    1 obliczenia i odważenie (waga z tarą), 2 roztwory w wodzie destylowanej, 3 strącenie niebieskiego,
 *    galaretowatego Cu(OH)₂, 4 ogrzewanie 70–90 °C – osad czernieje (CuO) + próba kompletności strącenia,
 *    5 dekantacja i sączenie na zważonym sączku, 6 przemywanie małymi porcjami wody (pH przesączu / rachunek
 *    płukania), 7 suszenie do stałej masy i ważenie → W = m_rzecz / m_teor · 100%.
 *    Pasek u dołu: masa CuO, którą da miedź pozostała w obiegu – straty odpadają na etapach 5 i 6 (podział strat
 *    między te etapy jest umowny; lekcja podaje stratę łączną), a niedosuszony osad (`wilgotny`) dokłada wodę
 *    ponad m_teor (W > 100%). Liczby z lekcji według `przyklad`:
 *      "lab"   – 2,00 g CuO z 6,28 g CuSO₄·5H₂O, sączek 0,64 g, sączek z osadem 2,46 g → 1,82 g, W = 91,0%,
 *      "4g"    – 4,0 g CuO z 8,0 g CuSO₄ i 4,0 g NaOH (roztwory 10%: 40 g i 80 g), zważono 3,40 g → W = 85,0%,
 *                przy `wilgotny` 4,30 g → 107,5%,
 *      "ogolny" – bez liczb: po co jest każdy etap, rachunek przemywania 100 mg soli (`porcje` 1 × 18 cm³ → 10 mg,
 *                3 × 6 cm³ → 1,6 mg; osad trzyma 2 cm³ roztworu).
 *    Przyciski: kółka etapów u góry i „Dalej” (krótkie przejście, samo staje).
 * 2. "rozdzial" – dobór metody rozdziału mieszaniny poreakcyjnej: dekantacja (ciężki osad), sączenie (drobny lub
 *    galaretowaty osad), odparowanie i krystalizacja (produkt rozpuszczony); klik w kolumnę wybiera `metoda`.
 *
 * Elementy (id → YAML `parts`):
 *   linia:    "etapy", "aparatura", "dane", "masa", "wydajnosc"
 *   rozdzial: "dekantacja", "saczenie", "krystalizacja"
 * Stan (`controls` / `state` / `params`):
 *   widok     ("linia")  – "linia" | "rozdzial",
 *   etap      (1)        – 1–7 (kółka i „Dalej” przestawiają tę wartość),
 *   przyklad  ("lab")    – "lab" | "4g" | "ogolny",
 *   wilgotny  (false)    – osad zważony niedosuszony (tylko przyklad "4g", etap 7),
 *   porcje    (3)        – 1 | 3 – przemywanie jedną dużą albo trzema małymi porcjami (przyklad "ogolny", etap 6),
 *   metoda    ("saczenie") – "dekantacja" | "saczenie" | "krystalizacja" (widok "rozdzial").
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Guzik } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, MONO, clamp, fmt, lerp, mieszajKolor, Zlewka } from "./svg-wspolne";
import { BARWA, FS, PiktogramZracy, Rownanie, Tekst, VB } from "./stracanie-osadow-wspolne";

const ROZTWOR_CU = "rgba(63,143,230,0.42)";

const TYTULY = [
  "1. Obliczenia i odważenie",
  "2. Roztwory w wodzie destylowanej",
  "3. Strącanie Cu(OH)2",
  "4. Ogrzewanie: Cu(OH)2 → CuO",
  "5. Dekantacja i sączenie",
  "6. Przemywanie osadu",
  "7. Suszenie i ważenie",
];

/** Linia z „!” na początku – ostrzeżenie / strata (kolor różowy). */
type Linie = string[];

interface Przyklad {
  mTeor: number | null;
  mRzecz: number | null;
  mMokry?: number;
  dig: number;
  hydrat: boolean;
  waga1: string;
  waga7: string;
  waga7Mokry?: string;
  linie: Linie[];
  linie7Mokry?: Linie;
}

const PRZYKLADY: Record<string, Przyklad> = {
  lab: {
    mTeor: 2.0,
    mRzecz: 1.82,
    dig: 2,
    hydrat: true,
    waga1: "6,28 g",
    waga7: "2,46 g",
    linie: [
      ["cel: 2,00 g CuO", "CuSO4·5H2O: 6,28 g", "sączek: 0,64 g", "NaOH 10%: 25,0 g", "(ok. 24% nadmiaru)"],
      ["6,28 g kryształów", "+ 34 cm³ wody", "NaOH: 2,50 g", "+ 22,5 cm³ wody", "= 25,0 g roztworu"],
      ["Cu^2+ + 2OH^- → Cu(OH)2↓", "niebieski,", "galaretowaty osad"],
      ["Cu(OH)2 → CuO + H2O", "70–90 °C, mieszanie", "niebieski → czarny", "kropla NaOH:", "brak zmętnienia"],
      ["zlewamy ciecz", "znad osadu,", "osad na zważonym", "sączku", "!straty: ścianki, ziarna"],
      ["3–4 porcje", "po 5–10 cm³ wody", "przesącz: pH ≈ 7", "NaOH i Na2SO4", "wypłukane"],
      ["sączek z osadem: 2,46 g", "− sączek: 0,64 g", "CuO: 1,82 g", "(stała masa)"],
    ],
  },
  "4g": {
    mTeor: 4.0,
    mRzecz: 3.4,
    mMokry: 4.3,
    dig: 2,
    hydrat: false,
    waga1: "8,0 g",
    waga7: "3,40 g",
    waga7Mokry: "4,30 g",
    linie: [
      ["cel: 4,0 g CuO", "CuSO4: 8,0 g", "(bezwodny, biały)", "NaOH: 4,0 g"],
      ["NaOH: 4,0 g", "+ 36 cm³ wody = 40 g", "CuSO4: 8,0 g", "+ 72 cm³ wody = 80 g", "oba roztwory 10%"],
      ["Cu^2+ + 2OH^- → Cu(OH)2↓", "niebieski,", "galaretowaty osad"],
      ["Cu(OH)2 → CuO + H2O", "niebieski → czarny", "osad ciężki,", "szybko opada"],
      ["zlewamy ciecz", "znad osadu,", "osad na sączku", "!straty: ścianki,", "!bagietka, ziarna"],
      ["małe porcje wody", "wypłukują jony", "widzów: Na^+ , SO4^2-", "!straty: pory sączka"],
      ["zważono: 3,40 g", "suchy, czarny CuO", "(stała masa)"],
    ],
    linie7Mokry: ["!zważono: 4,30 g", "!osad niedosuszony –", "!na wadze jest", "!też woda"],
  },
  ogolny: {
    mTeor: null,
    mRzecz: null,
    dig: 2,
    hydrat: false,
    waga1: "0,00 g",
    waga7: "– – –",
    linie: [
      ["masy z równania", "+ nadmiar tańszego", "odczynnika (10–20%)", "TARE: zerujemy", "wagę z naczyniem"],
      ["woda destylowana:", "bez obcych jonów", "(kranówka: Ca^2+ , Mg^2+ )", "jony w roztworze", "zderzają się szybko"],
      ["łączymy roztwory", "powoli, mieszając", "Cu^2+ + 2OH^- → Cu(OH)2↓"],
      ["kropla odczynnika", "do cieczy nad osadem:", "brak zmętnienia =", "strącanie zakończone"],
      ["ciężki osad: najpierw", "dekantacja, potem", "zważony sączek", "!straty: ścianki, ziarna"],
      ["osad trzyma 2 cm³", "roztworu ze 100 mg", "soli ubocznej;", "ta sama woda: 18 cm³"],
      ["suszenie, studzenie,", "ważenie – i jeszcze raz", "dwa równe wyniki", "= stała masa"],
    ],
  },
};

/* ───── układ planszy ───── */
const TRACK_Y = 36;
const tx = (i: number) => 50 + i * 83.3;
const INFO_X = 314;
const BAR_X = 24;
const BAR_W = 470; // szerokość paska dla m_teor
const BAR_Y = 448;
const BAR_H = 34;

/** napis z indeksami dolnymi w tekście: [["m"], ["teor", "sub"], [" = 4,00 g"]] */
function Linia({ x, y, seg, size = 22, color = C.text, anchor = "start", weight = 500 }: { x: number; y: number; seg: [string, ("sub" | string)?][]; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number }) {
  let shift = 0;
  const nodes: ReactElement[] = [];
  seg.forEach(([t, s], i) => {
    const sub = s === "sub";
    const target = sub ? 0.28 * size : 0;
    const dy = target - shift;
    shift = target;
    nodes.push(
      <tspan key={i} dy={dy || undefined} fontSize={sub ? size * 0.68 : undefined} fill={s && !sub ? s : undefined}>
        {t}
      </tspan>,
    );
  });
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontFamily={FONT} fontWeight={weight} textAnchor={anchor} pointerEvents="none">
      {nodes}
    </text>
  );
}

export default function SyntezaIWydajnosc() {
  const widok = String(useSceneValue("widok", "linia"));
  return widok === "rozdzial" ? <Rozdzial /> : <LiniaSyntezy />;
}

/* ═══════════════════ widok 1: linia syntezy ═══════════════════ */

function LiniaSyntezy() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 1))), 1, 7);
  const przId = String(useSceneValue("przyklad", "lab"));
  const pr = PRZYKLADY[przId] ?? PRZYKLADY.lab!;
  const wilgotny = !!useSceneValue("wilgotny", false) && pr.mMokry != null;
  const porcje = Number(useSceneValue("porcje", 3)) === 1 ? 1 : 3;
  const anim = scene.motion > 0;
  const [cur] = useTween([etap], 3.2, anim) as [number];
  const f = clamp(cur - (etap - 1), 0, 1); // postęp wejścia w bieżący etap (przejście z poprzedniego)

  const linie = etap === 7 && wilgotny && pr.linie7Mokry ? pr.linie7Mokry : pr.linie[etap - 1]!;
  const idz = (e: number) => {
    if (e !== etap) scene.setValue("etap", e);
  };

  return (
    <SvgStage viewBox={VB}>
      {/* ───── kółka etapów ───── */}
      <SvgPart id="etapy" anchor={[574, 74]}>
        <line x1={tx(0)} y1={TRACK_Y} x2={tx(6)} y2={TRACK_Y} stroke={C.line} strokeWidth={3} />
        <line x1={tx(0)} y1={TRACK_Y} x2={tx(clamp(cur - 1, 0, 6))} y2={TRACK_Y} stroke={C.accent} strokeWidth={3} opacity={0.7} />
        {Array.from({ length: 7 }, (_, i) => {
          const n = i + 1;
          const teraz = n === etap;
          const byl = n < etap;
          return (
            <g
              key={n}
              role="button"
              tabIndex={0}
              aria-label={`Etap ${n}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                idz(n);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  idz(n);
                }
              }}
            >
              <rect x={tx(i) - 40} y={TRACK_Y - 34} width={80} height={68} fill="transparent" />
              <circle cx={tx(i)} cy={TRACK_Y} r={23} fill={teraz ? C.accent : C.ink} stroke={teraz || byl ? C.accent : C.dim} strokeWidth={2.2} />
              <text x={tx(i)} y={TRACK_Y + 8} textAnchor="middle" fontSize={22} fontWeight={800} fill={teraz ? C.ink : byl ? C.accent : C.muted} fontFamily={FONT} pointerEvents="none">
                {n}
              </text>
            </g>
          );
        })}
      </SvgPart>
      <Rownanie x={16} y={104} t={TYTULY[etap - 1]!.split(" ")} size={25} weight={700} />

      {/* ───── aparatura ───── */}
      <SvgPart id="aparatura" anchor={[30, 140]}>
        <rect x={8} y={118} width={296} height={276} fill="transparent" />
        {etap === 1 && <Waga odczyt={pr.waga1} tara={przId === "ogolny"} zawartosc={pr.hydrat ? "hydrat" : przId === "ogolny" ? "nic" : "bezwodny"} />}
        {etap === 2 && <Roztwory />}
        {etap === 3 && <Stracanie f={f} />}
        {etap === 4 && <Ogrzewanie f={f} kontrola={przId !== "4g"} />}
        {etap === 5 && (
          <g>
            <Dekantacja x={0} y={150} />
            <Saczenie x={150} y={150} />
          </g>
        )}
        {etap === 6 && (przId === "ogolny" ? <Plukanie porcje={porcje} /> : <Przemywanie ph={przId === "lab"} />)}
        {etap === 7 && <Waga odczyt={wilgotny ? pr.waga7Mokry! : pr.waga7} tara={false} zawartosc={przId === "lab" ? "sączek" : wilgotny ? "mokry" : przId === "ogolny" ? "nic" : "CuO"} />}
      </SvgPart>

      {/* ───── dane etapu ───── */}
      <SvgPart id="dane" anchor={[572, 140]}>
        {linie.map((l, i) => {
          const ostrz = l.startsWith("!");
          return <Rownanie key={`${etap}-${i}`} x={INFO_X} y={150 + i * 32} t={(ostrz ? l.slice(1) : l).split(" ")} size={l.length > 21 ? 20 : 22} weight={500} color={ostrz ? C.plus : C.text} />;
        })}
      </SvgPart>
      <Guzik x={404} y={322} w={184} h={66} label={etap === 7 ? "Od początku" : "Dalej ›"} onClick={() => idz(etap === 7 ? 1 : etap + 1)} />

      {/* ───── pasek masy i wydajność ───── */}
      <PasekMasy pr={pr} cur={cur} etap={etap} wilgotny={wilgotny} />
    </SvgStage>
  );
}

function PasekMasy({ pr, cur, etap, wilgotny }: { pr: Przyklad; cur: number; etap: number; wilgotny: boolean }) {
  const id = useId().replace(/:/g, "");
  const liczby = pr.mTeor != null && pr.mRzecz != null;
  const mT = pr.mTeor ?? 1;
  const mR = pr.mRzecz ?? 0.85;
  const L = (mT - mR) / mT; // ułamek strat
  const ubytek = L * (0.75 * clamp(cur - 4, 0, 1) + 0.25 * clamp(cur - 5, 0, 1));
  const prod = 1 - ubytek;
  const woda = wilgotny && pr.mMokry ? ((pr.mMokry - mR) / mT) * clamp(cur - 6, 0, 1) : 0;
  const xT = BAR_X + BAR_W;
  const xP = BAR_X + BAR_W * prod;
  const W = pr.mRzecz != null && pr.mTeor != null ? ((wilgotny && pr.mMokry ? pr.mMokry : pr.mRzecz) / pr.mTeor) * 100 : null;
  const t = (v: number) => fmt(v, pr.dig);
  return (
    <g>
      <rect x={8} y={404} width={584} height={190} rx={14} fill={C.panel} stroke={C.line} pointerEvents="none" />
      <SvgPart id="masa" anchor={[574, 430]}>
        <defs>
          <pattern id={`kr-${id}`} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={9} stroke={C.plus} strokeWidth={3} opacity={0.75} />
          </pattern>
        </defs>
        <Tekst x={BAR_X} y={432} size={FS.small} color={C.muted}>
          produkt: miedź z odważki w przeliczeniu na CuO
        </Tekst>
        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={BAR_H} rx={6} fill="rgba(255,255,255,0.04)" stroke={C.line} />
        <rect x={BAR_X} y={BAR_Y} width={xP - BAR_X} height={BAR_H} rx={6} fill={C.accent} opacity={0.85} />
        {ubytek > 0.002 && <rect x={xP} y={BAR_Y} width={xT - xP} height={BAR_H} fill={`url(#kr-${id})`} stroke={C.plus} strokeWidth={1.2} />}
        {woda > 0.002 && <rect x={xP} y={BAR_Y} width={BAR_W * woda} height={BAR_H} rx={4} fill={C.minus} opacity={0.75} />}
        {woda > 0.2 && (
          <Tekst x={xP + (BAR_W * woda) / 2} y={BAR_Y + 24} anchor="middle" size={20} weight={700} color={C.ink}>
            woda
          </Tekst>
        )}
        <Tekst x={BAR_X + 12} y={BAR_Y + 24} size={20} weight={700} color={C.ink}>
          CuO
        </Tekst>
        <line x1={xT} y1={BAR_Y - 8} x2={xT} y2={BAR_Y + BAR_H + 8} stroke={C.text} strokeWidth={2} strokeDasharray="5 4" />
        <Linia x={xT} y={BAR_Y + BAR_H + 30} seg={[["m"], ["teor", "sub"]]} anchor="middle" size={20} color={C.muted} />
      </SvgPart>
      <SvgPart id="wydajnosc" anchor={[574, 560]}>
        {etap < 5 && (
          <Linia
            x={BAR_X}
            y={554}
            seg={liczby ? [["m"], ["teor", "sub"], [` = ${t(mT)} g – tyle CuO da cała miedź`]] : [["m"], ["teor", "sub"], [" – tyle CuO da cała odważona miedź"]]}
            size={21}
            color={C.text}
          />
        )}
        {(etap === 5 || etap === 6) && (
          <Linia x={BAR_X} y={554} seg={[["straty: osad zostaje na szkle i w sączku"]]} size={21} color={C.plus} />
        )}
        {etap === 7 &&
          (liczby && W != null ? (
            <>
              <Linia
                x={BAR_X}
                y={560}
                seg={[["W = "], ["m"], ["rzecz", "sub"], [" : "], ["m"], ["teor", "sub"], [" · 100% = "], [`${t(wilgotny && pr.mMokry ? pr.mMokry : mR)} g : ${t(mT)} g · 100%`]]}
                size={20}
              />
              <Linia x={BAR_X} y={588} seg={[["W = "], [`${fmt(W, 1)}%`, W > 100 ? C.plus : C.accent], [W > 100 ? "  – więcej niż teoria: błąd!" : ""]]} size={23} weight={700} />
            </>
          ) : (
            <Linia x={BAR_X} y={566} seg={[["W = "], ["m"], ["rzecz", "sub"], [" : "], ["m"], ["teor", "sub"], [" · 100%"]]} size={24} weight={700} />
          ))}
      </SvgPart>
    </g>
  );
}

/* ───── rysunki aparatury (pole x 8–304, y 118–394) ───── */

function Waga({ odczyt, tara, zawartosc }: { odczyt: string; tara: boolean; zawartosc: "hydrat" | "bezwodny" | "sączek" | "CuO" | "mokry" | "nic" }) {
  const krysztal = zawartosc === "hydrat" ? "#4f9de8" : "#ecebe4";
  return (
    <g pointerEvents="none">
      <rect x={34} y={322} width={250} height={64} rx={12} fill="#262638" stroke={C.line} strokeWidth={1.5} />
      <rect x={98} y={338} width={128} height={34} rx={6} fill={C.ink} stroke={C.line} />
      <text x={162} y={363} textAnchor="middle" fontSize={23} fontFamily={MONO} fontWeight={700} fill={C.accent}>
        {odczyt}
      </text>
      <rect x={236} y={342} width={40} height={26} rx={5} fill="rgba(255,255,255,0.06)" stroke={tara ? C.accent : C.line} strokeWidth={tara ? 2 : 1} />
      <text x={256} y={360} textAnchor="middle" fontSize={13} fontFamily={FONT} fontWeight={700} fill={tara ? C.accent : C.muted}>
        TARE
      </text>
      <rect x={70} y={308} width={180} height={12} rx={4} fill="#5b5e74" />
      {(zawartosc === "hydrat" || zawartosc === "bezwodny" || zawartosc === "nic") && (
        <g>
          <Zlewka x={118} y={226} w={84} h={80} poziom={0} podzialka={false} />
          {zawartosc !== "nic" && <path d="M122,304 Q160,268 198,304 Z" fill={krysztal} />}
          {zawartosc === "hydrat" &&
            [
              [140, 296],
              [158, 288],
              [176, 296],
              [150, 300],
              [168, 300],
            ].map(([x, y], i) => <rect key={i} x={x! - 5} y={y! - 5} width={10} height={10} fill="#79b6f0" transform={`rotate(30 ${x} ${y})`} />)}
        </g>
      )}
      {(zawartosc === "sączek" || zawartosc === "CuO" || zawartosc === "mokry") && (
        <g>
          <path d="M88,306 Q160,288 232,306 Z" fill="rgba(220,230,255,0.25)" stroke={C.szklo} strokeWidth={1.5} />
          {zawartosc === "sączek" && <ellipse cx={160} cy={300} rx={58} ry={8} fill="#e8e4d6" />}
          <path d={zawartosc === "sączek" ? "M126,300 Q160,280 194,300 Z" : "M118,304 Q160,276 202,304 Z"} fill={BARWA.CuO} stroke="rgba(255,255,255,0.35)" />
          {zawartosc === "mokry" &&
            [
              [140, 290],
              [168, 284],
              [186, 296],
            ].map(([x, y], i) => <path key={i} d={`M${x},${y! - 9} q5,7 0,10 q-5,-3 0,-10 Z`} fill={C.minus} />)}
        </g>
      )}
    </g>
  );
}

function Roztwory() {
  return (
    <g pointerEvents="none">
      <Zlewka x={30} y={196} w={118} h={150} poziom={0.6} ciecz={ROZTWOR_CU} />
      <line x1={122} y1={170} x2={70} y2={336} stroke={C.szklo} strokeWidth={4} strokeLinecap="round" />
      <Zlewka x={176} y={226} w={100} h={120} poziom={0.5} />
      <Rownanie x={89} y={378} t={["CuSO4"]} anchor="middle" size={22} />
      <Rownanie x={226} y={378} t={["NaOH"]} anchor="middle" size={22} />
      <PiktogramZracy x={262} y={208} s={34} />
    </g>
  );
}

/** zlewka z osadem przy dnie (wysokość `h0` od dna), ciecz i zawiesina */
function ZlewkaOsad({ x, y, w, h, poziom, ciecz, osadKol, osadH, zaw = 0, galaret = false }: { x: number; y: number; w: number; h: number; poziom: number; ciecz?: string; osadKol: string; osadH: number; zaw?: number; galaret?: boolean }) {
  const id = useId().replace(/:/g, "");
  const top = y + h - h * 0.92 * poziom;
  const oTop = y + h - osadH;
  const fala = galaret
    ? `M${x},${oTop + 5} Q${x + w * 0.17},${oTop - 6} ${x + w * 0.33},${oTop + 4} Q${x + w * 0.5},${oTop - 7} ${x + w * 0.67},${oTop + 4} Q${x + w * 0.83},${oTop - 6} ${x + w},${oTop + 5} L${x + w},${y + h} L${x},${y + h} Z`
    : `M${x},${oTop} L${x + w},${oTop} L${x + w},${y + h} L${x},${y + h} Z`;
  return (
    <g>
      <defs>
        <clipPath id={`zo-${id}`}>
          <path d={`M${x + 1},${y} L${x + 1},${y + h - 10} Q${x + 1},${y + h - 1} ${x + 10},${y + h - 1} L${x + w - 10},${y + h - 1} Q${x + w - 1},${y + h - 1} ${x + w - 1},${y + h - 10} L${x + w - 1},${y} Z`} />
        </clipPath>
      </defs>
      <Zlewka x={x} y={y} w={w} h={h} poziom={poziom} ciecz={ciecz} />
      <g clipPath={`url(#zo-${id})`}>
        {zaw > 0.01 && <rect x={x} y={top} width={w} height={y + h - top} fill={osadKol} opacity={0.7 * zaw} />}
        {osadH > 0.5 && <path d={fala} fill={osadKol} stroke={osadKol === BARWA.CuO ? "rgba(255,255,255,0.3)" : "none"} />}
      </g>
    </g>
  );
}

function Stracanie({ f }: { f: number }) {
  return (
    <g pointerEvents="none">
      <ZlewkaOsad x={36} y={196} w={170} h={160} poziom={0.72} ciecz={`rgba(63,143,230,${lerp(0.42, 0.12, f)})`} osadKol={BARWA.CuOH2} osadH={lerp(0, 58, f)} zaw={0.55 * Math.sin(Math.PI * Math.min(1, f * 1.4))} galaret />
      {/* zlewka z NaOH – przechylona nad główną */}
      <g transform="rotate(38 262 196)">
        <Zlewka x={226} y={136} w={72} h={60} poziom={0.35 * (1 - f) + 0.08} />
      </g>
      {f < 0.98 && <path d="M232,176 Q214,190 200,246" fill="none" stroke={C.wodaBrzeg} strokeWidth={4} strokeLinecap="round" opacity={1 - f} />}
      <Rownanie x={121} y={384} t={["Cu(OH)2↓"]} anchor="middle" size={22} color={f > 0.5 ? C.text : C.dim} />
    </g>
  );
}

function Ogrzewanie({ f, kontrola }: { f: number; kontrola: boolean }) {
  const kol = mieszajKolor(BARWA.CuOH2, BARWA.CuO, f);
  return (
    <g pointerEvents="none">
      <ZlewkaOsad x={44} y={170} w={170} h={160} poziom={0.72} ciecz="rgba(74,168,255,0.12)" osadKol={kol} osadH={lerp(58, 26, f)} galaret={f < 0.5} zaw={0.3 * (1 - f)} />
      {/* płyta grzejna */}
      <rect x={24} y={332} width={212} height={26} rx={6} fill="#33334a" stroke={C.line} />
      <line x1={44} y1={338} x2={216} y2={338} stroke={C.hot} strokeWidth={3} opacity={0.85} strokeDasharray="14 8" />
      {/* termometr */}
      <line x1={186} y1={128} x2={170} y2={300} stroke={C.szklo} strokeWidth={7} strokeLinecap="round" />
      <line x1={184} y1={150} x2={171} y2={296} stroke={C.hot} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={170} cy={302} r={7} fill={C.hot} />
      <Tekst x={196} y={146} size={21} color={C.hot} weight={600}>
        70–90 °C
      </Tekst>
      {kontrola && f > 0.95 && (
        <g>
          <rect x={94} y={128} width={12} height={46} rx={4} fill="rgba(220,230,255,0.25)" stroke={C.szklo} strokeWidth={1.5} />
          <path d="M100,184 q5,7 0,10 q-5,-3 0,-10 Z" fill={C.wodaBrzeg} />
          <Tekst x={30} y={124} size={20} color={C.muted}>
            kropla NaOH
          </Tekst>
        </g>
      )}
      <Rownanie x={129} y={386} t={[f > 0.5 ? "CuO↓" : "Cu(OH)2↓"]} anchor="middle" size={22} />
    </g>
  );
}

/** Dekantacja: przechylona zlewka (obrót wokół prawego dolnego rogu), ciecz po bagietce do drugiej zlewki. */
function Dekantacja({ x, y, osad = BARWA.CuO }: { x: number; y: number; osad?: string }) {
  const id = useId().replace(/:/g, "");
  const bx = x + 14;
  const by = y + 6;
  const w = 66;
  const h = 86;
  const kat = 38;
  const px = bx + w;
  const py = by + h;
  const rad = (kat * Math.PI) / 180;
  const sx = px + h * Math.sin(rad);
  const sy = py - h * Math.cos(rad);
  const wnetrze = `M${bx},${by} L${bx},${by + h - 8} Q${bx},${by + h} ${bx + 8},${by + h} L${bx + w - 8},${by + h} Q${bx + w},${by + h} ${bx + w},${by + h - 8} L${bx + w},${by} Z`;
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={`dk-${id}`}>
          <path d={wnetrze} transform={`rotate(${kat} ${px} ${py})`} />
        </clipPath>
      </defs>
      <g clipPath={`url(#dk-${id})`}>
        <rect x={x} y={sy + 6} width={200} height={200} fill={C.woda} />
        <rect x={x} y={py - 28} width={200} height={60} fill={osad} stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} />
      </g>
      <path d={wnetrze.replace(/ Z$/, "")} transform={`rotate(${kat} ${px} ${py})`} fill="none" stroke={C.szklo} strokeWidth={2.2} />
      {/* bagietka i strużka */}
      <line x1={sx - 4} y1={sy - 10} x2={sx - 14} y2={y + 196} stroke={C.szklo} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={sx - 2} y1={sy + 2} x2={sx - 12} y2={y + 190} stroke={C.wodaBrzeg} strokeWidth={3} strokeLinecap="round" />
      <Zlewka x={sx - 50} y={y + 130} w={76} h={96} poziom={0.35} podzialka={false} />
    </g>
  );
}

/** Sączenie: lejek z sączkiem na statywie, przesącz kapie do zlewki. */
function Saczenie({ x, y, osad = BARWA.CuO, ileOsadu = 1, przemywanie = false }: { x: number; y: number; osad?: string; ileOsadu?: number; przemywanie?: boolean }) {
  const cx = x + 75;
  return (
    <g pointerEvents="none">
      {/* statyw */}
      <line x1={x + 140} y1={y - 20} x2={x + 140} y2={y + 236} stroke={C.dim} strokeWidth={4} />
      <line x1={cx + 30} y1={y + 40} x2={x + 140} y2={y + 40} stroke={C.dim} strokeWidth={4} />
      {/* lejek */}
      <path d={`M${cx - 58},${y} L${cx - 6},${y + 74} L${cx - 6},${y + 128} L${cx + 6},${y + 128} L${cx + 6},${y + 74} L${cx + 58},${y} Z`} fill="rgba(220,230,255,0.08)" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
      {/* sączek */}
      <path d={`M${cx - 50},${y + 4} L${cx},${y + 70} L${cx + 50},${y + 4} Z`} fill="#e8e4d6" opacity={0.9} />
      <path d={`M${cx - 26},${y + 38} L${cx},${y + 70} L${cx + 26},${y + 38} Q${cx},${y + 30} ${cx - 26},${y + 38} Z`} fill={osad} opacity={ileOsadu} stroke="rgba(255,255,255,0.25)" />
      {/* krople przesączu */}
      <path d={`M${cx},${y + 140} q5,7 0,10 q-5,-3 0,-10 Z`} fill={C.wodaBrzeg} />
      <Zlewka x={cx - 42} y={y + 152} w={84} h={84} poziom={przemywanie ? 0.5 : 0.4} podzialka={false} />
    </g>
  );
}

function Przemywanie({ ph }: { ph: boolean }) {
  return (
    <g pointerEvents="none">
      <Saczenie x={10} y={160} przemywanie />
      {/* tryskawka */}
      <g>
        <rect x={214} y={190} width={62} height={96} rx={20} fill="rgba(220,230,255,0.12)" stroke={C.szklo} strokeWidth={2} />
        <rect x={214} y={232} width={62} height={54} rx={18} fill={C.woda} />
        <path d="M245,190 L245,170 L202,152" fill="none" stroke={C.szklo} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M200,152 Q140,140 104,186" fill="none" stroke={C.wodaBrzeg} strokeWidth={2.5} strokeDasharray="6 5" />
      </g>
      {ph && (
        <g>
          <rect x={222} y={316} width={16} height={56} rx={3} fill="#e8e4d6" />
          <rect x={222} y={316} width={16} height={22} rx={3} fill="#6cc46a" />
          <Tekst x={246} y={340} size={21} color={C.text}>
            pH 7
          </Tekst>
        </g>
      )}
    </g>
  );
}

/** Rachunek przemywania: osad trzyma 2 cm³ roztworu ze 100 mg soli; porcja v rozcieńcza 2/(2 + v) razy. */
function Plukanie({ porcje }: { porcje: 1 | 3 }) {
  const jedna = [100, (100 * 2) / 20];
  const trzy = [100, 25, 6.25, 1.5625];
  const skala = 1.15; // j./mg
  const pas = (vals: number[], y0: number, aktywny: boolean, tytul: string) => (
    <g opacity={aktywny ? 1 : 0.42}>
      <Tekst x={16} y={y0} size={21} weight={700} color={aktywny ? C.accent : C.muted}>
        {tytul}
      </Tekst>
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={16} y={y0 + 12 + i * 28} width={Math.max(2.5, v * skala)} height={20} rx={4} fill={C.light} opacity={0.85} />
          <Tekst x={24 + Math.max(2.5, v * skala)} y={y0 + 29 + i * 28} size={20} color={C.text}>
            {`${i === 0 ? "start" : `po ${i}.`}: ${fmt(v, v >= 10 ? 0 : 1)} mg`}
          </Tekst>
        </g>
      ))}
    </g>
  );
  return (
    <g pointerEvents="none">
      {pas(jedna, 146, porcje === 1, "1 porcja: 18 cm³")}
      {pas(trzy, 250, porcje === 3, "3 porcje po 6 cm³")}
    </g>
  );
}

/* ═══════════════════ widok 2: metody rozdziału ═══════════════════ */

const METODY = [
  { id: "dekantacja", pytanie: ["osad ciężki,", "szybko opada"], nazwa: ["Dekantacja"], przyklad: ["np.", "BaSO4"], opis: ["Czekamy, aż osad opadnie, i zlewamy", "ciecz po bagietce – osad zostaje na dnie."] },
  { id: "saczenie", pytanie: ["osad drobny", "lub galaretowaty"], nazwa: ["Sączenie"], przyklad: ["np.", "Cu(OH)2"], opis: ["Osad zostaje na zważonym sączku,", "klarowny przesącz spływa do zlewki."] },
  { id: "krystalizacja", pytanie: ["produkt", "rozpuszczony"], nazwa: ["Odparowanie", "i krystalizacja"], przyklad: ["np.", "NaCl"], opis: ["Odparowujemy część wody, studzimy –", "wydzielają się kryształy produktu."] },
] as const;

function Rozdzial() {
  const scene = useScene();
  const metoda = String(useSceneValue("metoda", "saczenie"));
  const wybierz = (m: string) => {
    if (m !== metoda) scene.setValue("metoda", m);
  };
  const sel = METODY.find((m) => m.id === metoda) ?? METODY[1];
  return (
    <SvgStage viewBox={VB}>
      <Tekst x={300} y={36} anchor="middle" size={FS.txt} weight={700}>
        Jaki jest produkt w mieszaninie poreakcyjnej?
      </Tekst>
      {METODY.map((m, i) => {
        const x0 = 8 + i * 196;
        const cx = x0 + 96;
        const on = m.id === metoda;
        return (
          <SvgPart key={m.id} id={m.id} anchor={[x0 + 168, 72]}>
            <g
              role="button"
              tabIndex={0}
              aria-label={m.nazwa.join(" ")}
              style={{ cursor: "pointer" }}
              onClick={() => wybierz(m.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  wybierz(m.id);
                }
              }}
            >
              <rect x={x0} y={52} width={192} height={470} rx={14} fill={on ? "rgba(200,242,87,0.06)" : "rgba(255,255,255,0.025)"} stroke={on ? C.accent : C.line} strokeWidth={on ? 2.2 : 1.2} />
              <g opacity={on ? 1 : 0.6}>
                {m.pytanie.map((l, k) => (
                  <Tekst key={k} x={cx} y={84 + k * 26} anchor="middle" size={21} color={C.muted}>
                    {l}
                  </Tekst>
                ))}
                <g>
                  {m.id === "dekantacja" && <Dekantacja x={x0 + 22} y={150} osad={BARWA.BaSO4} />}
                  {m.id === "saczenie" && <Saczenie x={x0 + 14} y={160} osad={BARWA.CuOH2} />}
                  {m.id === "krystalizacja" && <Parownica cx={cx} y={150} />}
                </g>
                {m.nazwa.map((l, k) => (
                  <Tekst key={k} x={cx} y={440 + k * 28} anchor="middle" size={m.nazwa.length > 1 ? 22 : 25} weight={800} color={on ? C.accent : C.text}>
                    {l}
                  </Tekst>
                ))}
                <Rownanie x={cx} y={508} t={[...m.przyklad]} anchor="middle" size={22} weight={500} color={C.muted} />
              </g>
            </g>
          </SvgPart>
        );
      })}
      {sel.opis.map((l, k) => (
        <Tekst key={`${sel.id}-${k}`} x={300} y={556 + k * 28} anchor="middle" size={21} color={C.text}>
          {l}
        </Tekst>
      ))}
    </SvgStage>
  );
}

/** Parownica nad płomieniem, kryształki przy brzegu cieczy. */
function Parownica({ cx, y }: { cx: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${cx - 70},${y + 80} Q${cx},${y + 150} ${cx + 70},${y + 80} Z`} fill="rgba(220,230,255,0.1)" stroke={C.szklo} strokeWidth={2.4} />
      <path d={`M${cx - 52},${y + 98} Q${cx},${y + 138} ${cx + 52},${y + 98} Z`} fill={C.woda} />
      {[-40, -26, -10, 8, 24, 40].map((dx, i) => (
        <rect key={i} x={cx + dx - 4} y={y + 94 + (i % 2) * 6} width={8} height={8} fill="#ecebe4" transform={`rotate(20 ${cx + dx} ${y + 98})`} />
      ))}
      {/* para wodna */}
      {[-24, 0, 24].map((dx, i) => (
        <path key={i} d={`M${cx + dx},${y + 70} q-8,-14 0,-28 q8,-14 0,-28`} fill="none" stroke={C.muted} strokeWidth={2} opacity={0.6} strokeLinecap="round" />
      ))}
      {/* trójnóg i płomień */}
      <line x1={cx - 60} y1={y + 128} x2={cx - 74} y2={y + 226} stroke={C.dim} strokeWidth={4} />
      <line x1={cx + 60} y1={y + 128} x2={cx + 74} y2={y + 226} stroke={C.dim} strokeWidth={4} />
      <line x1={cx - 66} y1={y + 128} x2={cx + 66} y2={y + 128} stroke={C.dim} strokeWidth={4} />
      <path d={`M${cx},${y + 150} q14,22 6,40 q-6,12 -12,0 q-8,-18 6,-40 Z`} fill={C.hot} opacity={0.85} />
      <rect x={cx - 12} y={y + 196} width={24} height={30} rx={4} fill="#4a4d5e" />
    </g>
  );
}
