// zespół: c2a
/**
 * Równowaga N₂O₄ ⇌ 2 NO₂ i reguła przekory (SVG, bez three.js) – chemia LO kl. 2 (rozszerzona), lekcja
 * `rownowaga-chemiczna-stala-k-i-regula-przekory`.
 *
 * U góry z lewej – naczynie z tłokiem (strzykawka): drobiny N₂O₄ (jasne, „bezbarwny gaz”) i NO₂ (brunatne); im większe
 * stężenie NO₂, tym ciemniejszy gaz. Liczba narysowanych drobin odpowiada liczbie moli w naczyniu (umownie: 1 drobina
 * ≈ 0,0033 mola), gęstość drobin – stężeniu. Z prawej: stężenia, iloraz reakcji Q = [NO₂]²/[N₂O₄], stała K i dwa paski
 * szybkości: v₁ (rozpad N₂O₄, w prawo) i v₂ (łączenie NO₂, w lewo). Na dole wykres stężeń w czasie.
 * Przycisk (start / pauza / dalej / od nowa) wprowadza zaburzenie i pokazuje, jak układ dochodzi do nowej równowagi.
 *
 * Model (liczby z modelu, nie z rysunku):
 *   K(25 °C) = 4,6·10⁻³ mol/dm³, ΔH = +58 kJ (jak w lekcji); K(T) z równania van 't Hoffa: K(0 °C) ≈ 5,4·10⁻⁴,
 *   K(70 °C) ≈ 9,9·10⁻². Łączne stężenie (licząc wszystko jako N₂O₄) 0,040 mol/dm³ w 1 dm³.
 *   Kinetyka: v₁ = k₁[N₂O₄], v₂ = k₂[NO₂]², k₁/k₂ = K; k₁ rośnie z temperaturą (Eₐ = 58 kJ/mol), k₂ stałe.
 *   Stężenia całkowane numerycznie (RK4). Czas w skali umownej – jednostka dobrana tak, żeby każdy przebieg mieścił się
 *   na wykresie (oś czasu bez liczb). Katalizator mnoży k₁ i k₂ przez 3: te same stężenia końcowe, krótszy czas;
 *   przebieg bez katalizatora zostaje na wykresie jako linia przerywana.
 *
 * Elementy (id → YAML `parts`): "naczynie", "stezenia", "iloraz", "szybkosci", "wykres".
 * Stan (`params` / `controls` / `state`):
 *   zmiana      – "start" (sam N₂O₄ w 25 °C, dochodzenie do równowagi) | "no2" (dodanie 0,020 mol NO₂) |
 *                 "n2o4" (dodanie 0,020 mol N₂O₄) | "sprezanie" (objętość 1 → 0,5 dm³) | "ogrzanie" (25 → 70 °C) |
 *                 "oziebienie" (25 → 0 °C); domyślnie "no2",
 *   katalizator – true: szybsze dochodzenie do równowagi (domyślnie false),
 *   gotowe      – true: przed kliknięciem pokaż cały przebieg (stan końcowy), domyślnie false.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, Guzik, Wzor, clamp, lerp, usePlay } from "./svg-wspolne";
import { Napis, S, StrzalkaRownowagi, dziesietnie, sci } from "./rownowaga-wspolne";

const W = 540;
const H = 560;
const DUR = 6;

/* ───────────────────────── model ───────────────────────── */

const RG = 8.314;
const DH = 58000;
const K25 = 4.6e-3;
const EA1 = 58000;
const K1_25 = 0.084;
const C0 = 0.04;
const TK = (t: number) => t + 273.15;
const Kc = (T: number) => K25 * Math.exp((-DH / RG) * (1 / TK(T) - 1 / 298.15));
const k1T = (T: number) => K1_25 * Math.exp((-EA1 / RG) * (1 / TK(T) - 1 / 298.15));

/** Stężenia równowagowe dla łącznego stężenia c0 (liczonego jako N₂O₄): 4x² = K(c0 − x). */
function rownowaga(c0: number, K: number) {
  const x = (-K + Math.sqrt(K * K + 16 * K * c0)) / 8;
  return { A: c0 - x, B: 2 * x };
}

type Zmiana = "start" | "no2" | "n2o4" | "sprezanie" | "ogrzanie" | "oziebienie";
interface Scen {
  T0: number;
  T1: number;
  V1: number;
  dA: number;
  dB: number;
  start: boolean;
  /** podpis zaburzenia na wykresie (zapis dla `Wzor`) */
  napis: string;
  guzik: string;
}
const SCEN: Record<Zmiana, Scen> = {
  start: { T0: 25, T1: 25, V1: 1, dA: 0, dB: 0, start: true, napis: "start: sam N2O4", guzik: "Start" },
  no2: { T0: 25, T1: 25, V1: 1, dA: 0, dB: 0.02, start: false, napis: "+ NO2", guzik: "Dodaj" },
  n2o4: { T0: 25, T1: 25, V1: 1, dA: 0.02, dB: 0, start: false, napis: "+ N2O4", guzik: "Dodaj" },
  sprezanie: { T0: 25, T1: 25, V1: 0.5, dA: 0, dB: 0, start: false, napis: "V : 2", guzik: "Ściśnij" },
  ogrzanie: { T0: 25, T1: 70, V1: 1, dA: 0, dB: 0, start: false, napis: "70 °C", guzik: "Ogrzej" },
  oziebienie: { T0: 25, T1: 0, V1: 1, dA: 0, dB: 0, start: false, napis: "0 °C", guzik: "Oziębij" },
};

interface Probka {
  A: number;
  B: number;
  v1: number;
  v2: number;
}
interface Przebieg {
  td: number;
  tMax: number;
  tau: number;
  p: Probka[];
  vMax: number;
  K0: number;
  K1: number;
}

const N = 480;

function symuluj(z: Scen, kat: number): Przebieg {
  const K0 = Kc(z.T0);
  const K1 = Kc(z.T1);
  const eq0 = rownowaga(C0, K0);
  const A1 = (z.start ? C0 : eq0.A) / z.V1 + z.dA;
  const B1 = (z.start ? 0 : eq0.B) / z.V1 + z.dB;
  const kon = rownowaga(A1 + B1 / 2, K1);
  const tau = 1 / (k1T(z.T1) * (1 + (4 * kon.B) / K1)); // skala czasu bez katalizatora
  const td = z.start ? 0 : 2 * tau;
  const tMax = td + 6 * tau;
  const dt = tMax / N;
  const kf0 = k1T(z.T0) * kat;
  const kr0 = kf0 / K0;
  const kf = k1T(z.T1) * kat;
  const kr = kf / K1;
  const f = (A: number, B: number) => kf * A - kr * B * B;
  const p: Probka[] = [];
  let A = A1;
  let B = B1;
  let zaczete = false;
  for (let i = 0; i <= N; i++) {
    const t = i * dt;
    if (t < td - 1e-9) {
      p.push({ A: eq0.A, B: eq0.B, v1: kf0 * eq0.A, v2: kr0 * eq0.B * eq0.B });
      continue;
    }
    if (!zaczete) {
      zaczete = true;
    } else {
      const M = 6;
      const h = dt / M;
      for (let s = 0; s < M; s++) {
        const r1 = f(A, B);
        const r2 = f(A - (h / 2) * r1, B + h * r1);
        const r3 = f(A - (h / 2) * r2, B + h * r2);
        const r4 = f(A - h * r3, B + 2 * h * r3);
        const r = (r1 + 2 * r2 + 2 * r3 + r4) / 6;
        A -= h * r;
        B += 2 * h * r;
      }
    }
    p.push({ A, B, v1: kf * A, v2: kr * B * B });
  }
  const vMax = Math.max(...p.map((q) => Math.max(q.v1, q.v2)));
  return { td, tMax, tau, p, vMax, K0, K1 };
}

/* ───────────────────────── rysunek ───────────────────────── */

const JASNY = "#c9d3ea"; // N₂O₄ – gaz bezbarwny
const BRAZ = "#d98a4e"; // NO₂ – gaz brunatny

/* naczynie */
const X0 = 16;
const Y0 = 62;
const BW = 230;
const BH = 170;
/* wykres */
const GX0 = 76;
const GX1 = 524;
const GY0 = 318;
const GY1 = 470;
const CMAX = 0.08;
const gy = (c: number) => GY1 - (clamp(c, 0, CMAX) / CMAX) * (GY1 - GY0);

const SC = 300; // drobin na mol w naczyniu (umownie)

function DrobinaNO2({ x, y, r }: { x: number; y: number; r: number }) {
  const a1 = r - 1.08;
  const a2 = r + 1.08;
  return (
    <g fill={BRAZ} stroke="rgba(0,0,0,0.4)" strokeWidth={1}>
      <circle cx={x + 8.5 * Math.cos(a1)} cy={y + 8.5 * Math.sin(a1)} r={4.4} />
      <circle cx={x + 8.5 * Math.cos(a2)} cy={y + 8.5 * Math.sin(a2)} r={4.4} />
      <circle cx={x} cy={y} r={5.4} />
    </g>
  );
}

function DrobinaN2O4({ x, y, r }: { x: number; y: number; r: number }) {
  const c = Math.cos(r);
  const s = Math.sin(r);
  const pt = (dx: number, dy: number) => [x + dx * c - dy * s, y + dx * s + dy * c] as const;
  const atomy: [number, number, number][] = [];
  for (const kier of [-1, 1]) {
    const nx = 4.8 * kier;
    for (const ka of [-0.9, 0.9]) {
      const [ox, oy] = pt(nx + kier * 7.6 * Math.cos(ka), 7.6 * Math.sin(ka));
      atomy.push([ox, oy, 4.2]);
    }
  }
  const [n1x, n1y] = pt(-4.8, 0);
  const [n2x, n2y] = pt(4.8, 0);
  return (
    <g fill={JASNY} stroke="rgba(0,0,0,0.4)" strokeWidth={1}>
      {atomy.map(([ax, ay, ar], i) => (
        <circle key={i} cx={ax} cy={ay} r={ar} />
      ))}
      <circle cx={n1x} cy={n1y} r={5.2} />
      <circle cx={n2x} cy={n2y} r={5.2} />
    </g>
  );
}

export default function RownowagaLeChatelier() {
  const scene = useScene();
  const zmianaIn = String(useSceneValue("zmiana", "no2"));
  const katalizator = !!useSceneValue("katalizator", false);
  const gotowe = !!useSceneValue("gotowe", false);
  const zmiana: Zmiana = zmianaIn in SCEN ? (zmianaIn as Zmiana) : "no2";
  const z = SCEN[zmiana];

  const bieg = useMemo(() => symuluj(z, katalizator ? 3 : 1), [z, katalizator]);
  const duch = useMemo(() => (katalizator ? symuluj(z, 1) : null), [z, katalizator]);
  const play = usePlay(`${zmiana}|${katalizator}|${scene.step}`, DUR, scene.motion > 0);

  const sloty = useMemo(() => {
    const rnd = seeded(29);
    const out: { u: number; v: number; r: number }[] = [];
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 6; i++) out.push({ u: (i + 0.5 + (rnd() - 0.5) * 0.55) / 6, v: (j + 0.5 + (rnd() - 0.5) * 0.5) / 6, r: rnd() * Math.PI * 2 });
    for (let i = out.length - 1; i > 0; i--) {
      const k = Math.floor(rnd() * (i + 1));
      [out[i], out[k]] = [out[k]!, out[i]!];
    }
    return out;
  }, []);

  // chwila na osi czasu modelu
  const tIdle = gotowe ? bieg.tMax : Math.max(0, bieg.td - bieg.tMax / N);
  const t = play.faza === "idle" ? tIdle : (play.t / DUR) * bieg.tMax;
  const dt = bieg.tMax / N;
  const idx = clamp(Math.floor(t / dt + 1e-9), 0, N);
  const q = bieg.p[idx]!;
  const zaburzone = !z.start && t >= bieg.td - 1e-9 && (play.faza !== "idle" || gotowe);
  const pokazPo = z.start ? play.faza !== "idle" || gotowe : zaburzone;
  const T = pokazPo ? z.T1 : z.T0;
  const K = pokazPo ? bieg.K1 : bieg.K0;
  const Vpis = pokazPo ? z.V1 : 1;
  const V = !z.start && pokazPo ? lerp(1, z.V1, smooth(clamp((t - bieg.td) / (0.35 * bieg.tau), 0, 1))) : 1;
  const A = q.A;
  const B = q.B;
  const Q = A > 0 ? (B * B) / A : Infinity;
  const r = Math.log10(Q / K);
  const rownowagaTeraz = Math.abs(r) < 0.012;

  // drobiny: liczba ∝ liczbie moli w naczyniu (stężenie × objętość)
  const nA = Math.round(A * Vpis * SC);
  const nB = Math.round(B * Vpis * SC);
  const bw = BW * V;
  const ruch = play.faza === "run";
  const drob = (k: number, typ: "A" | "B") => {
    const s = sloty[k % sloty.length]!;
    const jx = ruch ? 2.4 * Math.sin(play.t * 9 + k * 1.7) : 0;
    const jy = ruch ? 2.4 * Math.cos(play.t * 8 + k * 2.3) : 0;
    const x = X0 + 16 + s.u * (bw - 32) + jx;
    const y = Y0 + 16 + s.v * (BH - 32) + jy;
    return typ === "A" ? <DrobinaN2O4 key={`a${k}`} x={x} y={y} r={s.r} /> : <DrobinaNO2 key={`b${k}`} x={x} y={y} r={s.r} />;
  };

  // wykres
  const gx = (tt: number) => GX0 + (tt / bieg.tMax) * (GX1 - GX0);
  const linia = (pp: Probka[], key: "A" | "B", doI: number) => {
    let d = "";
    for (let i = 0; i <= doI; i++) d += `${i ? "L" : "M"}${gx(i * dt).toFixed(1)},${gy(pp[i]![key]).toFixed(1)}`;
    return d;
  };
  const doI = idx;

  const tint = clamp(B / 0.05, 0, 1) * 0.62;
  const kapiel = !z.start && pokazPo && z.T1 !== z.T0 ? (z.T1 > z.T0 ? C.hot : C.cold) : null;
  const vMaxW = 196;
  const werdykt = rownowagaTeraz ? "Q = K: równowaga" : r > 0 ? "Q > K: reakcja w lewo" : "Q < K: reakcja w prawo";
  const etykieta = napisGuzika(play.faza, gotowe ? "Od nowa" : z.guzik, "Od nowa");

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Równowaga N2O4 i NO2 w ${T} stopniach. Stężenie N2O4 ${dziesietnie(A)}, NO2 ${dziesietnie(B)} mola na decymetr sześcienny. ${werdykt}.`}
    >
      {/* równanie */}
      <Wzor x={16} y={36} s="N2O4" size={S.txt} />
      <StrzalkaRownowagi x={86} y={28} w={40} />
      <Wzor x={136} y={36} s="2NO2" size={S.txt} color={BRAZ} />
      <Napis x={270} y={36} color={C.muted}>
        ΔH = +58 kJ
      </Napis>

      {/* naczynie z tłokiem */}
      <SvgPart id="naczynie" anchor={[X0 + 10, Y0 + 10]}>
        {kapiel && <rect x={X0 - 8} y={Y0 - 8} width={BW + 16} height={BH + 16} rx={14} fill={kapiel} opacity={0.16} />}
        <rect x={X0} y={Y0} width={bw} height={BH} fill={`rgba(176,92,38,${tint.toFixed(3)})`} />
        {Array.from({ length: nA }, (_, k) => drob(k, "A"))}
        {Array.from({ length: nB }, (_, k) => drob(sloty.length - 1 - k, "B"))}
        <path d={`M${X0 + bw + 2},${Y0} L${X0},${Y0} L${X0},${Y0 + BH} L${X0 + bw + 2},${Y0 + BH}`} fill="none" stroke={C.szklo} strokeWidth={2.4} />
        <line x1={X0 + bw + 2} y1={Y0} x2={X0 + BW + 12} y2={Y0} stroke={C.szklo} strokeWidth={2.4} opacity={0.45} />
        <line x1={X0 + bw + 2} y1={Y0 + BH} x2={X0 + BW + 12} y2={Y0 + BH} stroke={C.szklo} strokeWidth={2.4} opacity={0.45} />
        <rect x={X0 + bw} y={Y0 + 2} width={10} height={BH - 4} rx={3} fill="#8a8fa8" />
        <rect x={X0 + bw + 10} y={Y0 + BH / 2 - 4} width={BW + 22 - bw} height={8} rx={3} fill="#8a8fa8" />
        <Napis x={X0} y={Y0 + BH + 34} color={kapiel ?? C.muted} size={S.small}>
          {`${T} °C, V = ${Vpis === 1 ? "1" : "0,5"} dm³`}
        </Napis>
      </SvgPart>

      {/* stężenia */}
      <SvgPart id="stezenia" anchor={[W - 14, 66]}>
        <Wzor x={270} y={78} s={`[N2O4] = ${dziesietnie(A)}`} size={S.txt} color={JASNY} />
        <Wzor x={270} y={110} s={`[NO2] = ${dziesietnie(B)}`} size={S.txt} color={BRAZ} />
      </SvgPart>

      {/* iloraz reakcji i stała */}
      <SvgPart id="iloraz" anchor={[W - 14, 140]}>
        <Wzor x={270} y={148} s={`Q = ${sci(Q)}`} size={S.txt} color={rownowagaTeraz ? C.text : C.accent} />
        <Wzor x={270} y={180} s={`K = ${sci(K)}`} size={S.txt} color={K !== bieg.K0 ? C.accent : C.text} />
        <Napis x={270} y={212} size={S.small} color={rownowagaTeraz ? C.muted : C.accent} weight={600}>
          {werdykt}
        </Napis>
      </SvgPart>

      {/* szybkości reakcji w prawo i w lewo */}
      <SvgPart id="szybkosci" anchor={[W - 14, 236]}>
        {[
          { y: 240, v: q.v1, l: "v₁ →" },
          { y: 268, v: q.v2, l: "v₂ ←" },
        ].map((b) => (
          <g key={b.l}>
            <Napis x={270} y={b.y + 8} size={S.small} color={C.muted}>
              {b.l}
            </Napis>
            <rect x={326} y={b.y - 6} width={vMaxW} height={14} rx={7} fill="rgba(255,255,255,0.06)" />
            <rect x={326} y={b.y - 6} width={Math.max(3, (vMaxW * b.v) / bieg.vMax)} height={14} rx={7} fill={rownowagaTeraz ? C.muted : C.text} />
          </g>
        ))}
      </SvgPart>

      {/* wykres stężeń w czasie */}
      <SvgPart id="wykres" anchor={[GX0 + 14, GY0 + 14]}>
        <Napis x={16} y={GY0 - 14} size={S.small} color={C.muted}>
          c, mol/dm³
        </Napis>
        <line x1={300} y1={GY0 - 22} x2={326} y2={GY0 - 22} stroke={JASNY} strokeWidth={3.5} />
        <Wzor x={332} y={GY0 - 14} s="N2O4" size={S.small} color={JASNY} />
        <line x1={420} y1={GY0 - 22} x2={446} y2={GY0 - 22} stroke={BRAZ} strokeWidth={3.5} />
        <Wzor x={452} y={GY0 - 14} s="NO2" size={S.small} color={BRAZ} />
        <line x1={GX0} y1={GY0} x2={GX0} y2={GY1} stroke={C.muted} strokeWidth={1.4} />
        <line x1={GX0} y1={GY1} x2={GX1} y2={GY1} stroke={C.muted} strokeWidth={1.4} />
        {[0, 0.04, 0.08].map((c) => (
          <g key={c}>
            <line x1={GX0 - 5} y1={gy(c)} x2={GX1} y2={gy(c)} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
            <text x={GX0 - 9} y={gy(c) + 8} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
              {c === 0 ? "0" : dziesietnie(c, 1)}
            </text>
          </g>
        ))}
        <text x={GX1} y={GY1 + 28} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
          czas →
        </text>
        {!z.start && (
          <g opacity={zaburzone ? 1 : 0.35}>
            <line x1={gx(bieg.td)} y1={GY0} x2={gx(bieg.td)} y2={GY1} stroke={C.accent} strokeWidth={1.6} strokeDasharray="5 5" />
            <Wzor x={gx(bieg.td) + 8} y={GY0 + 24} s={z.napis} size={S.small} color={C.accent} />
          </g>
        )}
        {z.start && <Wzor x={GX0 + 10} y={GY0 + 24} s={z.napis} size={S.small} color={C.muted} />}
        {duch && (
          <g opacity={0.55}>
            <path d={linia(duch.p, "A", doI)} fill="none" stroke={JASNY} strokeWidth={2} strokeDasharray="6 6" />
            <path d={linia(duch.p, "B", doI)} fill="none" stroke={BRAZ} strokeWidth={2} strokeDasharray="6 6" />
          </g>
        )}
        <path d={linia(bieg.p, "A", doI)} fill="none" stroke={JASNY} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={linia(bieg.p, "B", doI)} fill="none" stroke={BRAZ} strokeWidth={3.4} strokeLinejoin="round" />
        <circle cx={gx(idx * dt)} cy={gy(A)} r={5} fill={JASNY} />
        <circle cx={gx(idx * dt)} cy={gy(B)} r={5} fill={BRAZ} />
      </SvgPart>

      <Guzik x={16} y={494} w={200} h={58} fs={S.txt} label={etykieta} onClick={play.toggle} />
      {katalizator && (
        <g>
          <line x1={240} y1={516} x2={276} y2={516} stroke={C.muted} strokeWidth={2.4} strokeDasharray="6 6" />
          <Napis x={286} y={524} size={S.small} color={C.muted}>
            bez katalizatora
          </Napis>
        </g>
      )}
    </SvgStage>
  );
}
