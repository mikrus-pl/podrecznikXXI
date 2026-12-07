// zespół: c3a
/**
 * Redukcja MnO₄⁻ w trzech środowiskach i Cr₂O₇²⁻ w kwasowym – barwa probówki i to, co dzieje się z jonem
 * (SVG, bez three.js) – chemia LO kl. 3 (rozszerzona), lekcja `reakcje-metali-z-kwasami-i-redukcja-mno4-cr2o7`.
 *
 * U góry cztery probówki jak w doświadczeniu z lekcji: fioletowy KMnO₄ z H₂SO₄ (1), z wodą (2), ze stężonym KOH (3)
 * oraz pomarańczowy K₂Cr₂O₇ z H₂SO₄ (4). Suwak `reduktor` (0–100%) – ile reduktora (np. Na₂SO₃) dodano do każdej
 * probówki: 1 – fiolet znika (Mn²⁺, w rozcieńczeniu bezbarwne), 2 – fiolet znika i opada brunatny osad MnO₂,
 * 3 – roztwór zielenieje (MnO₄²⁻), 4 – pomarańcz przechodzi w zieleń (Cr³⁺).
 * Na dole zbliżenie jonu z wybranej probówki (`uklad`, także kliknięciem w probówkę): z lewej nadchodzą elektrony
 * od reduktora (5, 3, 1 albo 6), a atomy tlenu odchodzą: w kwasowym wszystkie, każdy z dwoma H⁺ jako H₂O
 * (MnO₄⁻ → Mn²⁺, Cr₂O₇²⁻ → 2Cr³⁺), w obojętnym dwa – z wodą tworzą 4 OH⁻ (zostaje MnO₂), w zasadowym żaden
 * (MnO₄⁻ przyjmuje jeden elektron → MnO₄²⁻). Obok stopnie utlenienia i liczba elektronów, pod spodem równanie
 * połówkowe z lekcji. Mechanizm z lekcji: im więcej H⁺, tym więcej tlenu można związać w wodę i tym głębiej
 * redukuje się mangan. Rozmieszczenie drobin jest umowne (rysunek płaski).
 *
 * Elementy (id → YAML `parts`): "probowki", "jon", "bilans", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   uklad    ("kwasowe") – "kwasowe" | "obojetne" | "zasadowe" | "dichromian",
 *   reduktor (0)         – ile reduktora dodano, 0–100 (%).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Elektron, Rown } from "./ogniwo-volty-i-daniella-wspolne";
import { Probowka, WnetrzeProbowki } from "./gazy-powietrza-lab-wspolne";
import { Rownanie, Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, Wiazanie, clamp, lerp, losowe, mieszajKolor } from "./svg-wspolne";

const W = 480;
const H = 520;

type Uklad = "kwasowe" | "obojetne" | "zasadowe" | "dichromian";
const UKLADY: Uklad[] = ["kwasowe", "obojetne", "zasadowe", "dichromian"];

const FIOLET = "#a23cc0";
const POMARANCZ = "#f0862a";
const ZIELEN_MN = "#23793d";
const ZIELEN_CR = "#7a9e78";
const BRAZ = "#7a4a22";

interface Dane {
  dodatek: string;
  przed: string;
  po: string;
  el: string;
  st: [string, string];
  e: number;
  /** ile atomów O odchodzi i w co się zamieniają */
  odchodzi: number;
  tlen: (string | { w: string; kolor?: string })[];
  barwa: (string | { w: string; kolor?: string })[];
  czesci: string[];
}

const DANE: Record<Uklad, Dane> = {
  kwasowe: {
    dodatek: "H2SO4",
    przed: "MnO4^-",
    po: "Mn^2+",
    el: "Mn",
    st: ["+VII", "+II"],
    e: 5,
    odchodzi: 4,
    tlen: ["4 O + 8 ", { w: "H^+" }, " → 4 ", { w: "H2O" }],
    barwa: [{ w: "Mn^2+" }, " – bezbarwny"],
    czesci: ["MnO4^-", "+", "8 H^+", "+", "5 e^-", "->", "Mn^2+", "+", "4 H2O"],
  },
  obojetne: {
    dodatek: "H2O",
    przed: "MnO4^-",
    po: "MnO2",
    el: "Mn",
    st: ["+VII", "+IV"],
    e: 3,
    odchodzi: 2,
    tlen: ["2 O + 2 ", { w: "H2O" }, " → 4 ", { w: "OH^-" }],
    barwa: [{ w: "MnO2" }, " – brunatny osad"],
    czesci: ["MnO4^-", "+", "2 H2O", "+", "3 e^-", "->", "MnO2↓ ", "+", "4 OH^-"],
  },
  zasadowe: {
    dodatek: "KOH",
    przed: "MnO4^-",
    po: "MnO4^2-",
    el: "Mn",
    st: ["+VII", "+VI"],
    e: 1,
    odchodzi: 0,
    tlen: ["tlen zostaje w jonie"],
    barwa: [{ w: "MnO4^2-" }, " – zielony"],
    czesci: ["MnO4^-", "+", "e^-", "->", "MnO4^2-"],
  },
  dichromian: {
    dodatek: "H2SO4",
    przed: "Cr2O7^2-",
    po: "Cr^3+",
    el: "Cr",
    st: ["+VI", "+III"],
    e: 6,
    odchodzi: 7,
    tlen: ["7 O + 14 ", { w: "H^+" }, " → 7 ", { w: "H2O" }],
    barwa: [{ w: "Cr^3+" }, " – zielony"],
    czesci: ["Cr2O7^2-", "+", "14 H^+", "+", "6 e^-", "->", "2 Cr^3+", "+", "7 H2O"],
  },
};

/* ───────────────────────── probówki ───────────────────────── */

const T_Y0 = 82; // wylot
const T_Y1 = 232; // dno
const T_R = 24;
const LUSTRO = 118;
const tx = (i: number) => 66 + i * 116;

function barwaCieczy(u: Uklad, p: number): { kolor: string; krycie: number } {
  if (u === "kwasowe") return { kolor: FIOLET, krycie: 0.75 * (1 - p) };
  if (u === "obojetne") return { kolor: mieszajKolor(FIOLET, "#8a6a4a", p), krycie: lerp(0.75, 0.12, p) };
  if (u === "zasadowe") return { kolor: mieszajKolor(FIOLET, ZIELEN_MN, p), krycie: 0.75 };
  return { kolor: mieszajKolor(POMARANCZ, ZIELEN_CR, p), krycie: 0.72 };
}

function Probowki({ uklad, p, wybierz }: { uklad: Uklad; p: number; wybierz: (u: Uklad) => void }) {
  return (
    <g>
      {UKLADY.map((u, i) => {
        const x = tx(i);
        const d = DANE[u];
        const on = u === uklad;
        const b = barwaCieczy(u, p);
        const rnd = losowe(31 + i);
        const osad: ReactElement[] = [];
        if (u === "obojetne" && p > 0.02) {
          const n = Math.round(p * 16);
          for (let k = 0; k < n; k++) {
            const ox = (rnd() * 2 - 1) * (T_R - 7);
            const oy = T_Y1 - 6 - rnd() * 14 * (Math.abs(ox) < 10 ? 1 : 0.5);
            osad.push(<circle key={k} cx={x + ox} cy={oy} r={3 + rnd() * 2} fill={BRAZ} pointerEvents="none" />);
          }
        }
        return (
          <g
            key={u}
            role="button"
            tabIndex={0}
            aria-label={`Probówka ${i + 1}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              wybierz(u);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                wybierz(u);
              }
            }}
          >
            <rect x={x - 56} y={22} width={112} height={T_Y1 - 22 + 60} rx={14} fill={on ? "rgba(200,242,87,0.07)" : "transparent"} stroke={on ? C.accent : "transparent"} strokeWidth={2} />
            <Zdanie x={x} y={52} czesci={[{ w: d.dodatek, kolor: on ? C.accent : C.muted }]} size={22} />
            <WnetrzeProbowki cx={x} wylot={T_Y0} dno={T_Y1} r={T_R} y1={LUSTRO} y2={T_Y1} fill={C.woda} />
            <g opacity={b.krycie}>
              <WnetrzeProbowki cx={x} wylot={T_Y0} dno={T_Y1} r={T_R} y1={LUSTRO} y2={T_Y1} fill={b.kolor} />
            </g>
            {osad}
            <line x1={x - T_R + 2} y1={LUSTRO} x2={x + T_R - 2} y2={LUSTRO} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />
            <Probowka cx={x} wylot={T_Y0} dno={T_Y1} r={T_R} color={on ? C.accent : C.szklo} />
            <Zdanie x={x} y={T_Y1 + 38} czesci={[{ w: p > 0.5 ? (u === "obojetne" ? "MnO2" : d.po) : d.przed, kolor: on ? C.text : C.muted }]} size={22} />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── jon w zbliżeniu ───────────────────────── */

const JX = 104;
const JY = 392;
/** miejsca, do których odpływają H₂O / OH⁻ (siatka 2 × 4) */
const PARKING: [number, number][] = [
  [194, 322],
  [238, 340],
  [194, 358],
  [238, 376],
  [194, 394],
  [238, 412],
  [194, 430],
  [238, 448],
];

function Woda({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x} y1={y} x2={x - 11} y2={y + 11} width={2} />
      <Wiazanie x1={x} y1={y} x2={x + 11} y2={y + 11} width={2} />
      <Atom x={x - 11} y={y + 11} el="H" r={6} podpis={false} />
      <Atom x={x + 11} y={y + 11} el="H" r={6} podpis={false} />
      <Atom x={x} y={y} el="O" r={11} podpis={false} />
    </g>
  );
}

function Hydroksyl({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x} y1={y} x2={x + 12} y2={y + 9} width={2} />
      <Atom x={x + 12} y={y + 9} el="H" r={6} podpis={false} />
      <Atom x={x} y={y} el="O" r={11} podpis={false} ladunek={-1} />
    </g>
  );
}

/** Położenia atomów jonu: centra (Mn albo 2 × Cr) i atomy tlenu z informacją, przy którym centrum leżą. */
function budowa(u: Uklad): { centra: [number, number][]; tleny: { x: number; y: number; c: number }[] } {
  if (u === "dichromian") {
    const c1: [number, number] = [JX - 34, JY + 8];
    const c2: [number, number] = [JX + 34, JY + 8];
    const d = 36;
    const at = (c: [number, number], deg: number) => ({ x: c[0] + d * Math.cos((deg * Math.PI) / 180), y: c[1] - d * Math.sin((deg * Math.PI) / 180) });
    return {
      centra: [c1, c2],
      tleny: [
        { ...at(c2, 20), c: 1 },
        { ...at(c2, -60), c: 1 },
        { x: JX, y: JY - 18, c: 0 },
        { ...at(c2, 100), c: 1 },
        { ...at(c1, 80), c: 0 },
        { ...at(c1, -120), c: 0 },
        { ...at(c1, 200), c: 0 },
      ],
    };
  }
  const d = 42;
  const at = (deg: number) => ({ x: JX + d * Math.cos((deg * Math.PI) / 180), y: JY - d * Math.sin((deg * Math.PI) / 180), c: 0 });
  // kolejność odchodzenia: najpierw dwa z prawej
  return { centra: [[JX, JY]], tleny: [at(35), at(-35), at(145), at(-145)] };
}

function Jon({ uklad, p }: { uklad: Uklad; p: number }) {
  const d = DANE[uklad];
  const { centra, tleny } = budowa(uklad);
  const n = d.odchodzi;
  const out: ReactElement[] = [];
  const produkty: ReactElement[] = [];
  // wiązania i tlen
  tleny.forEach((o, i) => {
    const c = centra[o.c]!;
    const odchodzi = i < n;
    const a = 0.22 + (0.5 * i) / Math.max(1, n);
    const q = odchodzi ? smooth(clamp((p - a) / 0.3, 0, 1)) : 0;
    if (q < 1) {
      out.push(<Wiazanie key={`w${i}`} x1={c[0]} y1={c[1]} x2={o.x} y2={o.y} width={2.6} color={`rgba(255,255,255,${(0.6 * (1 - q)).toFixed(3)})`} />);
      if (uklad === "dichromian" && i === 2) {
        // tlen mostkowy – wiązanie także z drugim chromem
        const c2 = centra[1]!;
        out.push(<Wiazanie key="w-most" x1={c2[0]} y1={c2[1]} x2={o.x} y2={o.y} width={2.6} color={`rgba(255,255,255,${(0.6 * (1 - q)).toFixed(3)})`} />);
      }
    }
    if (!odchodzi || q <= 0) {
      out.push(<Atom key={`o${i}`} x={o.x} y={o.y} el="O" r={14} />);
      return;
    }
    const [px, py] = PARKING[i % PARKING.length]!;
    const x = lerp(o.x, px, q);
    const y = lerp(o.y, py, q);
    if (uklad === "obojetne") {
      // tlen + cząsteczka wody → 2 OH⁻
      const [px2, py2] = PARKING[i + 2]!;
      produkty.push(<Hydroksyl key={`h${i}`} x={x} y={y} />);
      produkty.push(<Hydroksyl key={`h2${i}`} x={lerp(px2 + 30, px2, q)} y={lerp(py2 - 30, py2, q)} opacity={q} />);
    } else {
      produkty.push(<Woda key={`w2${i}`} x={x} y={y} />);
    }
  });
  // centra (Mn / Cr) – ładunek po reakcji
  const koniec = p > 0.75;
  const ladunekPo = uklad === "kwasowe" ? 2 : uklad === "dichromian" ? 3 : undefined;
  centra.forEach((c, i) => {
    const rozsun = uklad === "dichromian" ? smooth(clamp((p - 0.7) / 0.3, 0, 1)) * (i ? 10 : -10) : 0;
    out.push(<Atom key={`c${i}`} x={c[0] + rozsun} y={c[1]} el={d.el} r={20} ladunek={koniec ? ladunekPo : undefined} wyroznij={p > 0.05 && p < 0.98} />);
  });
  // elektrony od reduktora
  const elektrony: ReactElement[] = [];
  for (let k = 0; k < d.e; k++) {
    const a = 0.04 + (0.55 * k) / Math.max(1, d.e);
    const q = clamp((p - a) / 0.28, 0, 1);
    if (q <= 0 || q >= 1) continue;
    const cel = centra[k % centra.length]!;
    const sx = 22;
    const sy = 330 + (k % 3) * 22;
    elektrony.push(<Elektron key={k} x={lerp(sx, cel[0], smooth(q))} y={lerp(sy, cel[1], smooth(q))} r={7} />);
  }
  const wzor = p > 0.75 ? (uklad === "dichromian" ? "2 Cr^3+" : d.po) : d.przed;
  return (
    <g>
      {out}
      {produkty}
      {elektrony}
      <Zdanie x={JX} y={JY + 78} czesci={[{ w: wzor, kolor: C.text }]} size={24} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function Mno4RedukcjaAOdczyn() {
  const scene = useScene();
  const uRaw = String(useSceneValue<string>("uklad", "kwasowe"));
  const uklad: Uklad = uRaw === "obojetne" || uRaw === "zasadowe" || uRaw === "dichromian" ? uRaw : "kwasowe";
  const cel = clamp(Number(useSceneValue<number>("reduktor", 0)) || 0, 0, 100);
  const [pp] = useTween([cel], 2.4, scene.motion !== 0) as [number];
  const p = clamp(pp / 100, 0, 1);
  const d = DANE[uklad];
  const opis = clamp((p - 0.15) / 0.3, 0, 1);

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cztery probówki: manganian(VII) potasu w środowisku kwasowym, obojętnym i zasadowym oraz dichromian(VI) potasu w kwasowym; pod spodem zbliżenie jonu podczas redukcji.">
      <SvgPart id="probowki" anchor={[462, 150]}>
        <Probowki uklad={uklad} p={p} wybierz={(u) => scene.setValue("uklad", u)} />
      </SvgPart>
      <line x1={14} y1={300} x2={W - 14} y2={300} stroke={C.line} strokeWidth={2} />

      <SvgPart id="jon" anchor={[30, 470]}>
        <rect x={0} y={304} width={256} height={190} fill="transparent" />
        <Rown x={14} y={326} s="e^{-} od reduktora" size={22} color={C.minus} weight={600} anchor="start" opacity={p > 0.01 && p < 0.9 ? 1 : 0.45} />
        <Jon uklad={uklad} p={p} />
      </SvgPart>

      <SvgPart id="bilans" anchor={[462, 330]}>
        <rect x={262} y={304} width={210} height={150} fill="transparent" />
        <text x={270} y={340} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
          {`${uklad === "dichromian" ? "2 Cr" : "Mn"}: ${d.st[0]}`}
          <tspan fill={C.accent} opacity={opis}>{` → ${d.st[1]}`}</tspan>
        </text>
        <g opacity={opis}>
          <Rown x={270} y={374} s={`przyjmuje ${d.e} e^{-}`} size={22} color={C.accent} weight={700} anchor="start" />
          <Zdanie x={270} y={408} czesci={d.tlen} size={22} anchor="start" />
          <Zdanie x={270} y={442} czesci={d.barwa} size={22} anchor="start" />
        </g>
        {p < 0.15 && (
          <text x={270} y={392} fontSize={22} fill={C.muted} fontFamily={FONT} pointerEvents="none">
            dodaj reduktor
          </text>
        )}
      </SvgPart>

      <SvgPart id="rownanie" anchor={[20, 492]}>
        <Rownanie x={W / 2} y={502} czesci={d.czesci} size={23} maxW={W - 24} />
      </SvgPart>
    </SvgStage>
  );
}
