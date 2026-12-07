// zespół: c4b
/**
 * Aminokwas w roztworach o różnym pH: formy jonowe, jon obojnaczy, punkt izoelektryczny i elektroforeza
 * (SVG, bez three.js) – chemia LO kl. 4 (rozszerzona), lekcja `aminokwasy-szeregu-l-i-jony-obojnacze`
 * (i powtórka klasy IV).
 *
 * U góry – forma, której w danym pH jest najwięcej (wzór półstrukturalny wokół atomu Cα; grupy z ładunkiem dodatnim
 * różowe, z ujemnym – niebieskie). W środku – udział form (kation, jon obojnaczy, anion…) w funkcji pH 0–14 liczony
 * z wartości pKₐ z lekcji (kolejne równowagi kwasowo-zasadowe, 25 °C):
 *   alanina           – pKₐ₁ = 2,34 (–COOH), pKₐ₂ = 9,69 (–NH₃⁺)                                → pI = 6,02,
 *   kwas asparaginowy – pKₐ₁ = 1,88 (α-COOH), pKₐR = 3,65 (–COOH łańcucha), pKₐ₂ = 9,60 (–NH₃⁺) → pI = 2,77,
 *   lizyna            – pKₐ₁ = 2,18 (–COOH), pKₐ₂ = 8,95 (α-NH₃⁺), pKₐR = 10,53 (–NH₃⁺ łańcucha) → pI = 9,74.
 * pI = średnia dwóch pKₐ otaczających formę o ładunku 0 (jak w lekcji). Kropkowane linie na wykresie – wartości pKₐ.
 * Na dole pasek bibuły do elektroforezy: plama odsuwa się od linii startu o odcinek proporcjonalny do średniego
 * ładunku drobin (Σ udział · ładunek) – w stronę katody (−) przy pH < pI, stoi przy pH = pI, w stronę anody (+)
 * przy pH > pI. Umowność: przesunięcie jak po stałym czasie, bez skali; ruchliwość zależy tylko od ładunku.
 *
 * Elementy (`parts`): "forma", "wykres", "pi", "elektroforeza".
 * Stan (`controls` / `state` / `params`):
 *   aminokwas – "ala" | "asp" | "lys" (domyślnie "ala"),
 *   ph        – 0–14 (domyślnie 7),
 *   wniosek   – true; false zakrywa formę (zamiast niej wzór bez ładunków), krzywe wykresu i wynik elektroforezy
 *               (pytanie w kroku powtórki).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, clamp, fmt, mieszajKolor } from "./svg-wspolne";

const W = 540;
const H = 560;
const S = { big: 27, txt: 24, small: 23 } as const;

interface Forma {
  z: number;
  /** grupa aminowa, karboksylowa, łańcuch boczny */
  n: string;
  c: string;
  r: string;
}
interface Aminokwas {
  nazwa: string;
  pka: number[];
  /** indeksy dwóch pKₐ otaczających formę o ładunku 0 */
  piPara: [number, number];
  formy: Forma[];
  /** wzór bez ładunków (zapis cząsteczkowy) – pokazywany, gdy wynik jest zakryty */
  bezLadunku: Forma;
}

const AMINOKWASY: Record<string, Aminokwas> = {
  ala: {
    nazwa: "alanina",
    pka: [2.34, 9.69],
    piPara: [0, 1],
    bezLadunku: { z: 0, n: "H2N", c: "COOH", r: "CH3" },
    formy: [
      { z: 1, n: "H3N^+", c: "COOH", r: "CH3" },
      { z: 0, n: "H3N^+", c: "COO^-", r: "CH3" },
      { z: -1, n: "H2N", c: "COO^-", r: "CH3" },
    ],
  },
  asp: {
    nazwa: "kwas asparaginowy",
    pka: [1.88, 3.65, 9.6],
    piPara: [0, 1],
    bezLadunku: { z: 0, n: "H2N", c: "COOH", r: "CH2–COOH" },
    formy: [
      { z: 1, n: "H3N^+", c: "COOH", r: "CH2–COOH" },
      { z: 0, n: "H3N^+", c: "COO^-", r: "CH2–COOH" },
      { z: -1, n: "H3N^+", c: "COO^-", r: "CH2–COO^-" },
      { z: -2, n: "H2N", c: "COO^-", r: "CH2–COO^-" },
    ],
  },
  lys: {
    nazwa: "lizyna",
    pka: [2.18, 8.95, 10.53],
    piPara: [1, 2],
    bezLadunku: { z: 0, n: "H2N", c: "COOH", r: "(CH2)4–NH2" },
    formy: [
      { z: 2, n: "H3N^+", c: "COOH", r: "(CH2)4–NH3^+" },
      { z: 1, n: "H3N^+", c: "COO^-", r: "(CH2)4–NH3^+" },
      { z: 0, n: "H2N", c: "COO^-", r: "(CH2)4–NH3^+" },
      { z: -1, n: "H2N", c: "COO^-", r: "(CH2)4–NH2" },
    ],
  },
};

const NAZWA_FORMY: Record<number, string> = { 2: "kation (2+)", 1: "kation", 0: "jon obojnaczy", [-1]: "anion", [-2]: "anion (2−)" };
const NEUTR = "#d9d6ee";
const kolorLadunku = (z: number) => (z > 0 ? C.plus : z < 0 ? C.minus : NEUTR);
const znak = (z: number) => (z > 0 ? `+${z}` : z < 0 ? `−${-z}` : "0");

/** Udziały form (od najbardziej sprotonowanej) w danym pH – kolejne stałe dysocjacji, liczone w logarytmach. */
function udzialy(pka: number[], ph: number): number[] {
  const n = pka.length;
  let suma = 0;
  const logi = Array.from({ length: n + 1 }, (_, i) => {
    const l = -(n - i) * ph - suma;
    if (i < n) suma += pka[i]!;
    return l;
  });
  const m = Math.max(...logi);
  const e = logi.map((l) => 10 ** (l - m));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / s);
}

/* wykres */
const PX0 = 56;
const PX1 = 524;
const PY0 = 288;
const PY1 = 386;
const xPH = (ph: number) => PX0 + (clamp(ph, 0, 14) / 14) * (PX1 - PX0);
const yU = (u: number) => PY1 - u * (PY1 - PY0);
/* pasek elektroforezy */
const EY = 456;
const EH = 56;
const START = 270;
const SKALA = 100; // przesunięcie plamy na jednostkę ładunku

export default function AminokwasJonObojnaczy() {
  const scene = useScene();
  const aaIn = String(useSceneValue("aminokwas", "ala"));
  const phIn = Number(useSceneValue("ph", 7));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;

  const aa = AMINOKWASY[aaIn] ?? AMINOKWASY.ala!;
  const ph = clamp(Number.isFinite(phIn) ? phIn : 7, 0, 14);
  const u = udzialy(aa.pka, ph);
  const q = u.reduce((s, v, i) => s + v * aa.formy[i]!.z, 0);
  const iMax = u.indexOf(Math.max(...u));
  const forma = pokazWniosek ? aa.formy[iMax]! : aa.bezLadunku;
  const [pa, pb] = aa.piPara;
  const pI = Math.round((aa.pka[pa]! + aa.pka[pb]!) * 50 + 1e-6) / 100;
  const [qT] = useTween([pokazWniosek ? q : 0], 5, scene.motion > 0) as [number];

  const krzywe = useMemo(() => {
    const N = 140;
    const pkt = Array.from({ length: N + 1 }, (_, k) => {
      const p = (14 * k) / N;
      return { p, u: udzialy(aa.pka, p) };
    });
    return aa.formy.map((f, i) => {
      let d = "";
      let best = { p: 0, u: 0 };
      pkt.forEach(({ p, u: uu }, k) => {
        const v = uu[i]!;
        if (v > best.u) best = { p, u: v };
        d += `${k ? "L" : "M"}${xPH(p).toFixed(1)},${yU(v).toFixed(1)}`;
      });
      return { d, z: f.z, best };
    });
  }, [aa]);

  const ruch =
    Math.abs(q) < 0.02 ? "stoi na starcie" : q > 0 ? (q < 0.25 ? "← powoli do katody" : "← do katody") : q > -0.25 ? "powoli do anody →" : "do anody →";
  const xPlamy = START - qT * SKALA; // kation (q > 0) – w stronę katody (−) z lewej
  const qTxt = Math.abs(q) < 0.005 ? "0,00" : `${q > 0 ? "+" : "−"}${fmt(Math.abs(q), 2)}`;
  const kolorPlamy = mieszajKolor(NEUTR, qT >= 0 ? C.plus : C.minus, clamp(Math.abs(qT), 0, 1));

  const grupa = (s: string, x: number, y: number, anchor: "start" | "middle" | "end") => (
    <Wzor x={x} y={y} s={s} size={S.big} anchor={anchor} color={pokazWniosek ? (s.endsWith("^+") ? C.plus : s.endsWith("^-") ? C.minus : C.text) : C.muted} />
  );

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${aa.nazwa}, pH ${fmt(ph, 2)}: ${pokazWniosek ? `przeważa ${NAZWA_FORMY[forma.z]}, średni ładunek ${fmt(q, 2)}, plama ${ruch}` : "wynik zakryty"}`}
    >
      {/* nagłówek */}
      <text x={16} y={36} fontSize={S.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {aa.nazwa}
      </text>
      <text x={W - 16} y={36} textAnchor="end" fontSize={S.big} fontWeight={700} fill={C.accent} fontFamily={FONT}>
        {`pH = ${fmt(ph, 2)}`}
      </text>

      {/* forma przeważająca: wzór wokół atomu Cα */}
      <SvgPart id="forma" anchor={[60, 96]}>
        <g pointerEvents="none">
          <line x1={270} y1={100} x2={270} y2={118} stroke="rgba(235,238,255,0.6)" strokeWidth={3} strokeLinecap="round" />
          <line x1={270} y1={158} x2={270} y2={178} stroke="rgba(235,238,255,0.6)" strokeWidth={3} strokeLinecap="round" />
          <line x1={226} y1={138} x2={252} y2={138} stroke="rgba(235,238,255,0.6)" strokeWidth={3} strokeLinecap="round" />
          <line x1={290} y1={138} x2={316} y2={138} stroke="rgba(235,238,255,0.6)" strokeWidth={3} strokeLinecap="round" />
          <text x={270} y={96} textAnchor="middle" fontSize={S.big} fontWeight={650} fill={C.text} fontFamily={FONT}>
            H
          </text>
          <text x={266} y={148} textAnchor="middle" fontSize={S.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
            C<tspan fontSize={17} dy={7}>α</tspan>
          </text>
          {grupa(forma.n, 220, 148, "end")}
          {grupa(forma.c, 322, 148, "start")}
          {grupa(forma.r, 270, 206, "middle")}
        </g>
        <text x={270} y={248} textAnchor="middle" fontSize={S.txt} fontWeight={650} fill={pokazWniosek ? kolorLadunku(forma.z) : C.muted} fontFamily={FONT}>
          {pokazWniosek ? `przeważa: ${NAZWA_FORMY[forma.z]} (ładunek ${znak(forma.z)})` : "która forma przeważa?"}
        </text>
      </SvgPart>

      {/* udział form w funkcji pH */}
      <SvgPart id="wykres" anchor={[PX1 - 10, PY0 + 12]}>
        <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="rgba(255,255,255,0.035)" stroke={C.line} />
        {aa.pka.map((p, i) => (
          <line key={i} x1={xPH(p)} y1={PY0} x2={xPH(p)} y2={PY1} stroke={C.muted} strokeWidth={1.4} strokeDasharray="2 5" />
        ))}
        {pokazWniosek &&
          krzywe.map((k, i) => (
            <g key={i}>
              <path d={k.d} fill="none" stroke={kolorLadunku(k.z)} strokeWidth={Math.abs(k.z) === 2 ? 2.4 : 3.2} strokeDasharray={Math.abs(k.z) === 2 ? "7 5" : undefined} strokeLinejoin="round" />
              <text
                x={clamp(xPH(k.best.p) + (Math.abs(k.best.p - pI) < 0.8 ? (k.best.u < 0.85 ? 15 : 26) : 0), PX0 + 18, PX1 - 18)}
                y={k.best.u < 0.85 ? yU(k.best.u) - 8 : Math.min(yU(k.best.u) + 24, PY1 - 8)}
                textAnchor="middle"
                fontSize={S.small}
                fontWeight={700}
                fill={kolorLadunku(k.z)}
                fontFamily={FONT}
              >
                {znak(k.z)}
              </text>
            </g>
          ))}
        {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
          <g key={p}>
            <line x1={xPH(p)} y1={PY1} x2={xPH(p)} y2={PY1 + 6} stroke={C.muted} strokeWidth={1.4} />
            <text x={xPH(p)} y={PY1 + 28} textAnchor="middle" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
              {String(p)}
            </text>
          </g>
        ))}
        <text x={PX0 - 16} y={PY1 + 28} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          pH
        </text>
        <line x1={xPH(ph)} y1={PY0 - 6} x2={xPH(ph)} y2={PY1} stroke={C.accent} strokeWidth={3} />
      </SvgPart>

      {/* punkt izoelektryczny */}
      {pokazWniosek && (
        <SvgPart id="pi" anchor={[xPH(pI) + 18, PY0 - 22]}>
          <line x1={xPH(pI)} y1={PY0 - 4} x2={xPH(pI)} y2={PY1} stroke={C.text} strokeWidth={1.8} strokeDasharray="8 5" />
          <text x={clamp(xPH(pI), PX0 + 50, PX1 - 50)} y={PY0 - 12} textAnchor="middle" fontSize={S.small} fontWeight={650} fill={C.text} fontFamily={FONT}>
            {`pI = ${fmt(pI, 2)}`}
          </text>
        </SvgPart>
      )}

      {/* elektroforeza */}
      <SvgPart id="elektroforeza" anchor={[W - 30, EY - 14]}>
        <text x={16} y={EY - 12} fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          {pokazWniosek ? `elektroforeza · średni ładunek ${qTxt}` : "elektroforeza · ładunek?"}
        </text>
        <rect x={16} y={EY} width={W - 32} height={EH} rx={12} fill="rgba(255,255,255,0.05)" stroke={C.line} />
        <rect x={16} y={EY} width={46} height={EH} rx={12} fill="rgba(74,168,255,0.22)" stroke={C.minus} strokeWidth={1.6} />
        <text x={39} y={EY + EH / 2 + 11} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.minus} fontFamily={FONT}>
          −
        </text>
        <rect x={W - 62} y={EY} width={46} height={EH} rx={12} fill="rgba(240,106,142,0.22)" stroke={C.plus} strokeWidth={1.6} />
        <text x={W - 39} y={EY + EH / 2 + 11} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.plus} fontFamily={FONT}>
          +
        </text>
        <line x1={START} y1={EY + 4} x2={START} y2={EY + EH - 4} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
        {pokazWniosek && Math.abs(qT) * SKALA > 30 && (
          <line x1={START} y1={EY + EH / 2} x2={xPlamy + Math.sign(qT) * 22} y2={EY + EH / 2} stroke={C.accent} strokeWidth={2.4} strokeDasharray="4 4" />
        )}
        <ellipse cx={xPlamy} cy={EY + EH / 2} rx={22} ry={15} fill={pokazWniosek ? kolorPlamy : "#8d89ad"} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />
        <text x={16} y={EY + EH + 32} fontSize={S.small} fontWeight={650} fill={C.minus} fontFamily={FONT}>
          katoda (−)
        </text>
        <text x={W - 16} y={EY + EH + 32} textAnchor="end" fontSize={S.small} fontWeight={650} fill={C.plus} fontFamily={FONT}>
          anoda (+)
        </text>
        <text x={START} y={EY + EH + 32} textAnchor="middle" fontSize={S.small} fontWeight={700} fill={pokazWniosek ? C.accent : C.muted} fontFamily={FONT}>
          {pokazWniosek ? ruch : "?"}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
