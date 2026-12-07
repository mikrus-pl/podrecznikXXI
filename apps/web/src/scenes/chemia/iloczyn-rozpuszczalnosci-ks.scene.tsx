// zespół: c2a
/**
 * Iloczyn rozpuszczalności: kiedy wytrąca się osad (SVG, bez three.js) – chemia LO kl. 2 (rozszerzona), lekcja
 * `iloczyn-rozpuszczalnosci-i-reakcje-stracania`.
 *
 * Wykres stężeń jonów w skali logarytmicznej: oś pozioma – stężenie anionu, pionowa – kationu. Linia Q = Kₛ to
 * wszystkie roztwory nasycone; pod nią roztwory nienasycone (osad się nie wytrąca), nad nią – przesycone (wytrąca się
 * osad). Punkt to roztwór po zmieszaniu albo po dodaniu soli; jego położenie względem linii rozstrzyga o strącaniu.
 * Po włączeniu `rownowaga` punkt przesuwa się po drodze strącania: z roztworu ubywa tyle samo moli kationu i anionu
 * (stosunek 1 : 1 jak we wzorze AB), aż iloczyn stężeń spadnie do Kₛ – droga na wykresie jest krzywa, bo osie są
 * logarytmiczne.
 *
 * Przykłady (liczby z lekcji, 25 °C):
 *   "baso4"      – Przykład 2: BaCl₂ 2,0·10⁻⁴ + Na₂SO₄ 4,0·10⁻⁵ mol/dm³ (równe objętości) → [Ba²⁺] = 1,0·10⁻⁴,
 *                  [SO₄²⁻] = 2,0·10⁻⁵, Q = 2,0·10⁻⁹ > Kₛ = 1,1·10⁻¹⁰ → osad; po strąceniu [Ba²⁺] ≈ 8,1·10⁻⁵,
 *                  [SO₄²⁻] ≈ 1,4·10⁻⁶ (wynik równania kwadratowego),
 *   "baso4-rozc" – te same roztwory rozcieńczone 100 razy: Q = 2,0·10⁻¹³ < Kₛ → roztwór nienasycony, brak osadu,
 *   "agcl-nacl"  – Przykład 3: nasycony AgCl w czystej wodzie (S = 1,34·10⁻⁵), potem NaCl do 0,10 mol/dm³
 *                  (dodatek bez zmiany objętości) → Q = 1,3·10⁻⁶ > Kₛ = 1,8·10⁻¹⁰; po strąceniu [Ag⁺] = 1,8·10⁻⁹.
 *
 * Elementy (id → YAML `parts`): "linia", "nienasycony", "przesycony", "punkt", "odczyt".
 * Stan (`params` / `controls` / `state`):
 *   przyklad  – "baso4" | "baso4-rozc" | "agcl-nacl" (domyślnie "baso4"),
 *   rownowaga – true: pokaż strącanie aż do Q = Kₛ (domyślnie false).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp } from "./svg-wspolne";
import { S, Tekst, sciCzesci } from "./rownowaga-wspolne";

const W = 540;
const H = 540;

type Cz = [string, "n" | "d" | "g"];

interface Przyklad {
  ks: number;
  /** stan wyjściowy (opcjonalnie – roztwór nasycony przed dodaniem soli) */
  przed?: { a: number; k: number };
  /** stężenia jonów po zmieszaniu / dodaniu (przed strąceniem): a – anion, k – kation */
  a0: number;
  k0: number;
  kation: Cz[];
  anion: Cz[];
  osad: Cz[];
}

const BA: Cz[] = [["Ba", "n"], ["2+", "g"]];
const SO4: Cz[] = [["SO", "n"], ["4", "d"], ["2−", "g"]];
const AG: Cz[] = [["Ag", "n"], ["+", "g"]];
const CL: Cz[] = [["Cl", "n"], ["−", "g"]];

const S_AGCL = Math.sqrt(1.8e-10);
const PRZYKLADY: Record<string, Przyklad> = {
  baso4: { ks: 1.1e-10, a0: 2.0e-5, k0: 1.0e-4, kation: BA, anion: SO4, osad: [["BaSO", "n"], ["4", "d"]] },
  "baso4-rozc": { ks: 1.1e-10, a0: 2.0e-7, k0: 1.0e-6, kation: BA, anion: SO4, osad: [["BaSO", "n"], ["4", "d"]] },
  "agcl-nacl": { ks: 1.8e-10, przed: { a: S_AGCL, k: S_AGCL }, a0: 0.1 + S_AGCL, k0: S_AGCL, kation: AG, anion: CL, osad: [["AgCl", "n"]] },
};

/** Ile moli/dm³ każdego jonu wypada w osadzie (typ AB): (a0 − x)(k0 − x) = Kₛ. */
function stracone(p: Przyklad): number {
  if (p.a0 * p.k0 <= p.ks) return 0;
  const b = p.a0 + p.k0;
  return (b - Math.sqrt(b * b - 4 * (p.a0 * p.k0 - p.ks))) / 2;
}

/* wykres log–log */
const PX0 = 86;
const PX1 = 524;
const PY0 = 46;
const PY1 = 366;
const XL0 = -7;
const XL1 = -0.5;
const YL0 = -10;
const YL1 = -3;
const lx = (v: number) => PX0 + ((Math.log10(v) - XL0) / (XL1 - XL0)) * (PX1 - PX0);
const ly = (v: number) => PY1 - ((Math.log10(v) - YL0) / (YL1 - YL0)) * (PY1 - PY0);
const lxL = (l: number) => PX0 + ((l - XL0) / (XL1 - XL0)) * (PX1 - PX0);
const lyL = (l: number) => PY1 - ((l - YL0) / (YL1 - YL0)) * (PY1 - PY0);

const nawias = (cz: Cz[]): Cz[] => [["[", "n"], ...cz, ["]", "n"]];

export default function IloczynRozpuszczalnosciKs() {
  const scene = useScene();
  const pIn = String(useSceneValue("przyklad", "baso4"));
  const rownowaga = !!useSceneValue("rownowaga", false);
  const p = PRZYKLADY[pIn] ?? PRZYKLADY.baso4!;
  const x = stracone(p);
  const [postep] = useTween([rownowaga ? 1 : 0], 3.2, scene.motion > 0) as [number];
  const s = clamp(postep, 0, 1) * x;
  const a = p.a0 - s;
  const k = p.k0 - s;
  const Q = a * k;
  const nasycony = Math.abs(Math.log10(Q / p.ks)) < 0.02;
  const przesycony = !nasycony && Q > p.ks;

  // linia Q = Kₛ (log k = log Kₛ − log a)
  const lks = Math.log10(p.ks);
  const xa = Math.max(XL0, lks - YL1);
  const xb = Math.min(XL1, lks - YL0);
  const liniaKs = `M${lxL(xa)},${lyL(lks - xa)} L${lxL(xb)},${lyL(lks - xb)}`;
  const nad = `${liniaKs} L${lxL(xb)},${PY0} L${lxL(xa)},${PY0} Z`;
  const kat = (Math.atan2(lyL(lks - XL1) - lyL(lks - XL0), lxL(XL1) - lxL(XL0)) * 180) / Math.PI;

  // droga strącania (1 : 1)
  let droga = "";
  if (x > 0) {
    for (let i = 0; i <= 40; i++) {
      const si = (i / 40) * s;
      droga += `${i ? "L" : "M"}${lx(p.a0 - si).toFixed(1)},${ly(p.k0 - si).toFixed(1)}`;
    }
  }

  const relacja = nasycony ? "=" : przesycony ? ">" : "<";
  const werdykt: Cz[] = nasycony
    ? rownowaga && x > 0
      ? [["roztwór nasycony nad osadem ", "n"], ...p.osad]
      : [["roztwór nasycony", "n"]]
    : przesycony
      ? [["Q", "n"], ["s", "d"], [" > K", "n"], ["s", "d"], [": wytrąca się osad ", "n"], ...p.osad]
      : [["Q", "n"], ["s", "d"], [" < K", "n"], ["s", "d"], [": osad się nie wytrąca", "n"]];

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Iloczyn stężeń jonów ${Q.toExponential(1)}, iloczyn rozpuszczalności ${p.ks.toExponential(1)}.`}>
      <defs>
        <clipPath id="ks-pole">
          <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} />
        </clipPath>
      </defs>

      {/* osie i podziałka */}
      <Tekst x={16} y={30} size={S.small} color={C.muted} czesci={nawias(p.kation)} />
      <line x1={PX0} y1={PY0} x2={PX0} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
      <line x1={PX0} y1={PY1} x2={PX1} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
      {[-10, -8, -6, -4].map((l) => (
        <text key={l} x={PX0 - 8} y={lyL(l) + 8} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          {`10${l === -10 ? "⁻¹⁰" : `⁻${-l}`}`}
        </text>
      ))}
      {[-7, -5, -3, -1].map((l) => (
        <text key={l} x={lxL(l)} y={PY1 + 28} textAnchor="middle" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          {`10⁻${-l}`}
        </text>
      ))}
      {Array.from({ length: 7 }, (_, i) => XL0 + i).map((l) => (
        <line key={`x${l}`} x1={lxL(l)} y1={PY0} x2={lxL(l)} y2={PY1} stroke="rgba(255,255,255,0.06)" />
      ))}
      {Array.from({ length: 8 }, (_, i) => YL0 + i).map((l) => (
        <line key={`y${l}`} x1={PX0} y1={lyL(l)} x2={PX1} y2={lyL(l)} stroke="rgba(255,255,255,0.06)" />
      ))}
      <Tekst x={PX1 - 6} y={PY1 - 12} anchor="end" size={S.small} color={C.muted} czesci={[...nawias(p.anion), [" →", "n"]]} />

      {/* obszary */}
      <SvgPart id="przesycony" anchor={[lxL(-2.4), lyL(-3.4)]}>
        <path d={nad} fill={C.osad} opacity={0.08} clipPath="url(#ks-pole)" />
        <text x={lxL(-1.1)} y={lyL(-3.55)} textAnchor="end" fontSize={S.small} fill={C.text} fontFamily={FONT}>
          przesycony: osad
        </text>
      </SvgPart>
      <SvgPart id="nienasycony" anchor={[lxL(-6.6), lyL(-8.4)]}>
        <text x={lxL(-6.85)} y={lyL(-9.35)} fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          nienasycony
        </text>
      </SvgPart>
      <SvgPart id="linia" anchor={[lxL(-3.2), lyL(lks + 3.2) - 26]}>
        <path d={liniaKs} stroke={C.text} strokeWidth={3} clipPath="url(#ks-pole)" />
        <g transform={`translate(${lxL(-2.75)},${lyL(lks + 2.75) - 12}) rotate(${kat})`}>
          <Tekst x={0} y={0} anchor="middle" size={S.small} czesci={[["Q", "n"], ["s", "d"], [" = K", "n"], ["s", "d"]]} />
        </g>
      </SvgPart>

      {/* punkt: roztwór */}
      <SvgPart id="punkt" anchor={[lx(p.a0) - 20, ly(p.k0) - 24]}>
        {p.przed && (
          <g>
            <line x1={lx(p.przed.a)} y1={ly(p.przed.k)} x2={lx(p.a0) - 10} y2={ly(p.k0)} stroke={C.muted} strokeWidth={2} strokeDasharray="6 6" />
            <circle cx={lx(p.przed.a)} cy={ly(p.przed.k)} r={7} fill="none" stroke={C.muted} strokeWidth={2.4} />
          </g>
        )}
        {droga && <path d={droga} fill="none" stroke={C.accent} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />}
        {x > 0 && s > 0 && <circle cx={lx(p.a0)} cy={ly(p.k0)} r={6} fill="none" stroke={C.accent} strokeWidth={2} opacity={0.6} />}
        <circle cx={lx(a)} cy={ly(k)} r={9} fill={C.accent} stroke={C.ink} strokeWidth={2} />
      </SvgPart>

      {/* odczyt */}
      <SvgPart id="odczyt" anchor={[W - 16, 420]}>
        <Tekst x={16} y={430} czesci={[...nawias(p.kation), [" = ", "n"], ...sciCzesci(k), [",  ", "n"], ...nawias(p.anion), [" = ", "n"], ...sciCzesci(a)]} />
        <Tekst x={16} y={464} czesci={[["Q", "n"], ["s", "d"], [" = ", "n"], ...sciCzesci(Q), [` ${relacja} K`, "n"], ["s", "d"], [" = ", "n"], ...sciCzesci(p.ks)]} />
        <Tekst x={16} y={498} color={przesycony ? C.accent : C.text} weight={650} czesci={werdykt} />
        {p.przed && rownowaga && (
          <Tekst
            x={16}
            y={530}
            size={S.small}
            color={C.muted}
            czesci={[["rozpuszczalność: ", "n"], ...sciCzesci(p.przed.k), [" → ", "n"], ...sciCzesci(k), [" mol/dm³", "n"]]}
          />
        )}
      </SvgPart>
    </SvgStage>
  );
}
