// zespół: c3a
/**
 * Wypieranie fluorowców z roztworów halogenków i ekstrakcja do cykloheksanu (SVG, bez three.js) – chemia LO kl. 3
 * (rozszerzona), lekcja `niemetale-fluorowce-i-otrzymywanie-gazow` (doświadczenie obowiązkowe).
 *
 * Z lewej probówka: na dole wodny roztwór halogenku potasu (`sol`: KCl, KBr, KI) z dodanym fluorowcem
 * (`fluorowiec`: woda chlorowa, woda bromowa, roztwór jodu), na górze bezbarwny cykloheksan (mniejsza gęstość).
 * Po każdej zmianie ok. 2,6 s przebiegu: probówka się kołysze (wstrząśnięcie), potem warstwy się rozdzielają.
 * W wodzie 3 cząsteczki dodanego X₂ i 6 jonów Y⁻ z soli. Gdy X₂ jest silniejszym utleniaczem (wyżej w szeregu),
 * każda cząsteczka X₂ zabiera elektrony dwóm jonom Y⁻: powstają 2 X⁻ i jedna cząsteczka Y₂ (X₂ + 2Y⁻ → 2X⁻ + Y₂).
 * Niepolarne cząsteczki fluorowca – nowego albo, gdy reakcji nie było, dodanego – przechodzą do niepolarnego
 * cykloheksanu i barwią górną warstwę: Cl₂ bladożółtozielono, Br₂ pomarańczowobrunatno, I₂ fioletowo (jak w lekcji).
 * Z prawej szereg E°(X₂/X⁻) z lekcji: F₂ +2,87 V (poza skalą – w wodzie się go nie bada), Cl₂ +1,36 V, Br₂ +1,07 V,
 * I₂ +0,54 V; kółka – względna wielkość atomów (mniejszy atom silniej przyciąga dodatkowy elektron). Strzałka e⁻
 * od jonów soli do dodanego fluorowca – ciągła, gdy reakcja zachodzi, przekreślona, gdy nie.
 *
 * Elementy (id → YAML `parts`): "probowka", "warstwa", "szereg", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   fluorowiec ("Cl") – dodany fluorowiec: "Cl" | "Br" | "I",
 *   sol        ("Br") – anion soli potasu: "Cl" | "Br" | "I".
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { useRun } from "../fizyka/rozpad-jadra-wspolne";
import { Rown } from "./ogniwo-volty-i-daniella-wspolne";
import { Probowka, WnetrzeProbowki } from "./gazy-powietrza-lab-wspolne";
import { Rownanie, Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, Wiazanie, clamp, lerp } from "./svg-wspolne";

const W = 480;
const H = 520;
const DUR = 2.6;

type X = "Cl" | "Br" | "I";
type Kawalek = string | { w: string; kolor?: string };

const E0: Record<X, number> = { Cl: 1.36, Br: 1.07, I: 0.54 };
/** względne promienie atomów (pm: F 71, Cl 99, Br 114, I 133) */
const R_ATOMU: Record<X | "F", number> = { F: 9, Cl: 12.5, Br: 14.5, I: 17 };
const WODA_NAZWA: Record<X, string> = { Cl: "woda chlorowa", Br: "woda bromowa", I: "roztwór jodu" };
/** barwa w cykloheksanie (górna warstwa) i w wodzie */
const BARWA_ORG: Record<X, { kolor: string; krycie: number; nazwa: string }> = {
  Cl: { kolor: "#c9dd7a", krycie: 0.32, nazwa: "bladożółtozielona" },
  Br: { kolor: "#d0641e", krycie: 0.78, nazwa: "pomarańczowobrunatna" },
  I: { kolor: "#9a3fd0", krycie: 0.82, nazwa: "fioletowa" },
};
const BARWA_WODY: Record<X, { kolor: string; krycie: number }> = {
  Cl: { kolor: "#cfe08a", krycie: 0.2 },
  Br: { kolor: "#e8a03a", krycie: 0.55 },
  I: { kolor: "#c08a3a", krycie: 0.45 },
};

/* ───────────────────────── geometria ───────────────────────── */

const TX = 88;
const TR = 42;
const WYLOT = 98;
const DNO = 418;
const G_TOP = 178; // górna granica cykloheksanu
const GRANICA = 250; // granica warstw

const R_IONU = 7.5;
const r_at = (x: X) => R_ATOMU[x] * 0.62;

/** miejsca w wodzie: 3 cząsteczki, 6 jonów; miejsca w cykloheksanie: 3 cząsteczki */
const CZ_WODA: [number, number][] = [
  [TX - 14, 290],
  [TX + 14, 338],
  [TX - 10, 386],
];
const JONY: [number, number][] = (() => {
  const rnd = seeded(5);
  return [
    [TX + 22, 272],
    [TX - 24, 318],
    [TX + 24, 306],
    [TX - 22, 362],
    [TX + 20, 376],
    [TX + 4, 406],
  ].map(([x, y]) => [x! + (rnd() - 0.5) * 6, y! + (rnd() - 0.5) * 6] as [number, number]);
})();
const CZ_ORG: [number, number][] = [
  [TX - 20, 196],
  [TX + 18, 208],
  [TX - 4, 233],
];

function Czasteczka({ x, y, el, opacity = 1, kat = 0 }: { x: number; y: number; el: X; opacity?: number; kat?: number }) {
  const r = r_at(el);
  const dx = Math.cos(kat) * r * 0.85;
  const dy = Math.sin(kat) * r * 0.85;
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x - dx} y1={y - dy} x2={x + dx} y2={y + dy} width={2} />
      <Atom x={x - dx} y={y - dy} el={el} r={r} podpis={false} />
      <Atom x={x + dx} y={y + dy} el={el} r={r} podpis={false} />
    </g>
  );
}

/* ───────────────────────── szereg E° ───────────────────────── */

const SX = 330; // kółka atomów
const yE = (e: number) => 420 - (e - 0.4) * 215;
const Y_F = 140;

function Szereg({ dodany, sol, reaguje, p }: { dodany: X; sol: X; reaguje: boolean; p: number }) {
  const wiersze: X[] = ["Cl", "Br", "I"];
  const yd = yE(E0[dodany]);
  const ys = yE(E0[sol]);
  const ta = dodany !== sol;
  return (
    <g>
      <text x={SX - 36} y={108} fontSize={22} fontWeight={600} fill={C.muted} fontFamily={FONT}>
        ↑ silniejszy
      </text>
      {/* oś */}
      <line x1={SX - 30} y1={Y_F - 12} x2={SX - 30} y2={yE(0.4)} stroke={C.line} strokeWidth={3} />
      {/* przerwa skali między F₂ a Cl₂ */}
      <path d={`M${SX - 40},${Y_F + 22} l20,-8 M${SX - 40},${Y_F + 30} l20,-8`} stroke={C.dim} strokeWidth={2.4} />
      <g opacity={0.55}>
        <circle cx={SX} cy={Y_F} r={R_ATOMU.F} fill="#9be37a" stroke="rgba(255,255,255,0.35)" />
        <Zdanie x={SX + 22} y={Y_F + 8} czesci={[{ w: "F2" }]} size={22} anchor="start" />
        <text x={W - 10} y={Y_F + 8} textAnchor="end" fontSize={22} fontWeight={600} fill={C.muted} fontFamily={FONT}>
          +2,87
        </text>
      </g>
      {wiersze.map((x) => {
        const y = yE(E0[x]);
        const wazny = x === dodany || x === sol;
        return (
          <g key={x} opacity={wazny ? 1 : 0.5}>
            <circle cx={SX} cy={y} r={R_ATOMU[x]} fill={x === "Cl" ? "#5fd38a" : x === "Br" ? "#c0644a" : "#9a6ad6"} stroke={x === dodany ? C.accent : "rgba(255,255,255,0.35)"} strokeWidth={x === dodany ? 3 : 1.2} />
            <Zdanie x={SX + 24} y={y + 8} czesci={[{ w: `${x}2`, kolor: wazny ? C.text : C.muted }]} size={23} anchor="start" />
            <text x={W - 10} y={y + 8} textAnchor="end" fontSize={22} fontWeight={600} fill={wazny ? C.text : C.muted} fontFamily={FONT}>
              {`+${E0[x].toFixed(2).replace(".", ",")}`}
            </text>
          </g>
        );
      })}
      {/* przepływ elektronów: od jonów soli (Y⁻) do dodanego X₂ */}
      {ta && (
        <g opacity={clamp(p * 2, 0, 1)}>
          <path
            d={`M${SX - 16},${ys} C${SX - 62},${ys} ${SX - 62},${yd} ${SX - 22},${yd}`}
            fill="none"
            stroke={reaguje ? C.accent : C.dim}
            strokeWidth={3.2}
            strokeDasharray={reaguje ? undefined : "4 7"}
          />
          <path d={`M${SX - 30},${yd - 7} L${SX - 20},${yd} L${SX - 30},${yd + 7}`} fill="none" stroke={reaguje ? C.accent : C.dim} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          <Rown x={SX - 62} y={(ys + yd) / 2 + 7} s="e^{-}" size={22} color={reaguje ? C.accent : C.dim} weight={700} anchor="end" />
          {!reaguje && (
            <text x={SX - 44} y={(ys + yd) / 2 + 8} textAnchor="middle" fontSize={24} fontWeight={800} fill={C.plus} fontFamily={FONT}>
              ×
            </text>
          )}
        </g>
      )}
      <text x={W - 6} y={yE(0.4) + 28} textAnchor="end" fontSize={22} fill={C.muted} fontFamily={FONT}>
        E° w woltach
      </text>
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function FluorowceWypieranie() {
  const scene = useScene();
  const fRaw = String(useSceneValue<string>("fluorowiec", "Cl"));
  const dodany: X = fRaw === "Br" || fRaw === "I" ? fRaw : "Cl";
  const sRaw = String(useSceneValue<string>("sol", "Br"));
  const sol: X = sRaw === "Cl" || sRaw === "I" ? sRaw : "Br";
  const t = useRun(`${dodany}|${sol}|${scene.step}`, DUR, scene.motion > 0);

  const reaguje = E0[dodany] > E0[sol];
  const wolny: X = reaguje ? sol : dodany; // fluorowiec, który na końcu barwi górną warstwę
  const qWstrzas = clamp((t - 0.2) / 0.9, 0, 1);
  const kat = Math.sin(qWstrzas * Math.PI * 4) * 7 * Math.sin(qWstrzas * Math.PI);
  const qR = smooth(clamp((t - 0.55) / 0.4, 0, 1)); // reakcja w wodzie
  const qE = smooth(clamp((t - 1.15) / 1.3, 0, 1)); // przejście do cykloheksanu
  const wynik = clamp((t - 1.2) / 0.5, 0, 1);

  /* drobiny */
  const drobiny: ReactElement[] = [];
  const drg = (k: number) => (qWstrzas > 0 && qWstrzas < 1 ? Math.sin(t * 23 + k) * 3 : 0);
  if (reaguje) {
    // X₂ → 2 X⁻ (zostają w wodzie), 2 Y⁻ → Y₂ (przechodzi do cykloheksanu)
    CZ_WODA.forEach(([x, y], i) => {
      drobiny.push(<Czasteczka key={`x${i}`} x={x + drg(i)} y={y} el={dodany} opacity={1 - qR} />);
      const [a, b] = [JONY[2 * i]!, JONY[2 * i + 1]!];
      drobiny.push(<Atom key={`xa${i}`} x={lerp(x, a[0], 0.5) - 12 + drg(i)} y={lerp(y, a[1], 0.5)} el={dodany} r={R_IONU + 1} ladunek={-1} podpis={false} opacity={qR} />);
      drobiny.push(<Atom key={`xb${i}`} x={lerp(x, b[0], 0.5) + 12 + drg(i + 3)} y={lerp(y, b[1], 0.5)} el={dodany} r={R_IONU + 1} ladunek={-1} podpis={false} opacity={qR} />);
      [a, b].forEach(([jx, jy], k) => drobiny.push(<Atom key={`y${i}${k}`} x={jx + drg(2 * i + k)} y={jy} el={sol} r={R_IONU + 1} ladunek={-1} podpis={false} opacity={1 - qR} />));
      const sx = (a[0] + b[0]) / 2;
      const sy = (a[1] + b[1]) / 2;
      const [ox, oy] = CZ_ORG[i]!;
      drobiny.push(<Czasteczka key={`n${i}`} x={lerp(sx, ox, qE)} y={lerp(sy, oy, qE)} el={sol} opacity={qR} kat={0.4 * i} />);
    });
  } else {
    CZ_WODA.forEach(([x, y], i) => {
      const [ox, oy] = CZ_ORG[i]!;
      drobiny.push(<Czasteczka key={`x${i}`} x={lerp(x, ox, qE) + drg(i)} y={lerp(y, oy, qE)} el={dodany} kat={0.4 * i} />);
    });
    JONY.forEach(([x, y], k) => drobiny.push(<Atom key={`y${k}`} x={x + drg(k)} y={y} el={sol} r={R_IONU + 1} ladunek={-1} podpis={false} />));
  }

  /* barwy warstw */
  const org = BARWA_ORG[wolny];
  const wd = BARWA_WODY[dodany];
  const kOrg = org.krycie * qE;
  const kWody = lerp(wd.krycie, 0.06, qE);

  const rownanie: string[] | null = reaguje ? [`${dodany}2`, "+", `2 ${sol}^-`, "->", `2 ${dodany}^-`, "+", `${sol}2`] : null;
  const brak: Kawalek[] = dodany === sol ? ["ten sam fluorowiec – brak reakcji"] : [{ w: `${dodany}2` }, " nie utlenia jonów ", { w: `${sol}^-` }];
  const linia: Kawalek[] = reaguje ? ["zaszła reakcja – wydzielił się ", { w: `${sol}2`, kolor: C.accent }] : ["brak reakcji – barwę daje dodany ", { w: `${dodany}2` }];

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Probówka: ${WODA_NAZWA[dodany]} i roztwór K${sol}, nad nimi cykloheksan; obok szereg aktywności fluorowców.`}>
      <Zdanie x={16} y={34} czesci={[WODA_NAZWA[dodany], " + ", { w: `K${sol}` }]} size={24} anchor="start" color={C.text} weight={600} />
      <g opacity={wynik}>
        <Zdanie x={16} y={66} czesci={linia} size={22} anchor="start" color={reaguje ? C.text : C.muted} weight={600} />
      </g>

      <g transform={`rotate(${kat.toFixed(2)} ${TX} ${DNO})`}>
        <SvgPart id="probowka" anchor={[TX + 56, 360]}>
          <WnetrzeProbowki cx={TX} wylot={WYLOT} dno={DNO} r={TR} y1={GRANICA} y2={DNO} fill={C.woda} />
          <g opacity={kWody}>
            <WnetrzeProbowki cx={TX} wylot={WYLOT} dno={DNO} r={TR} y1={GRANICA} y2={DNO} fill={wd.kolor} />
          </g>
          <rect x={TX - TR - 8} y={GRANICA} width={2 * TR + 16} height={DNO - GRANICA + 8} fill="transparent" />
        </SvgPart>
        <SvgPart id="warstwa" anchor={[TX + 56, G_TOP + 4]}>
          <WnetrzeProbowki cx={TX} wylot={WYLOT} dno={DNO} r={TR} y1={G_TOP} y2={GRANICA} fill="rgba(230,230,240,0.08)" />
          <g opacity={kOrg}>
            <WnetrzeProbowki cx={TX} wylot={WYLOT} dno={DNO} r={TR} y1={G_TOP} y2={GRANICA} fill={org.kolor} />
          </g>
          <line x1={TX - TR + 2} y1={G_TOP} x2={TX + TR - 2} y2={G_TOP} stroke="rgba(230,230,240,0.5)" strokeWidth={2} pointerEvents="none" />
          <rect x={TX - TR - 8} y={G_TOP} width={2 * TR + 16} height={GRANICA - G_TOP} fill="transparent" />
        </SvgPart>
        <line x1={TX - TR + 2} y1={GRANICA} x2={TX + TR - 2} y2={GRANICA} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />
        {drobiny}
        <Probowka cx={TX} wylot={WYLOT} dno={DNO} r={TR} />
      </g>
      <text x={TX + TR + 12} y={G_TOP + 40} fontSize={22} fill={C.muted} fontFamily={FONT} pointerEvents="none">
        cykloheksan
      </text>
      <text x={TX + TR + 12} y={GRANICA + 44} fontSize={22} fill={C.muted} fontFamily={FONT} pointerEvents="none">
        woda
      </text>

      <SvgPart id="szereg" anchor={[300, 96]}>
        <rect x={290} y={88} width={186} height={360} fill="transparent" />
        <Szereg dodany={dodany} sol={sol} reaguje={reaguje} p={wynik} />
      </SvgPart>

      <SvgPart id="rownanie" anchor={[22, 462]}>
        <g opacity={wynik}>
          {rownanie ? <Rownanie x={W / 2} y={474} czesci={rownanie} size={24} maxW={W - 24} /> : <Zdanie x={W / 2} y={474} czesci={brak} size={22} />}
        </g>
      </SvgPart>
      <g opacity={wynik}>
        <Zdanie x={W / 2} y={506} czesci={[`górna warstwa: ${org.nazwa}`]} size={22} color={C.muted} />
      </g>
    </SvgStage>
  );
}
