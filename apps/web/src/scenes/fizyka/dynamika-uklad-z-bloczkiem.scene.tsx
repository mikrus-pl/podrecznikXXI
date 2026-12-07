/**
 * Układ dwóch ciał połączonych nicią przez bloczek (SVG, bez three.js). zespół: F1b
 *
 * Klocek 1 (masa m₁) leży na stole (`kat` = 0) albo na równi o kącie `kat` i jest połączony nieważką,
 * nierozciągliwą nicią przez lekki bloczek bez tarcia z wiszącym klockiem 2 (masa m₂). Wszystko liczone z modelu
 * (g = 10 m/s²), nic nie jest wpisane na sztywno:
 *   N = m₁g·cos α, Q₁∥ = m₁g·sin α, siła „ciągnąca” w stronę bloczka D = m₂g − m₁g·sin α,
 *   |D| ≤ μs·N  → układ stoi: a = 0, F_n = m₂g, tarcie statyczne T_s = |D| (przeciwnie do tendencji ruchu),
 *   |D| > μs·N  → układ rusza w stronę D: T_k = μk·N, a = (|D| − T_k)/(m₁ + m₂),
 *                 F_n = m₂(g − a), gdy klocek 2 opada, albo F_n = m₂(g + a), gdy klocek 2 się wznosi.
 * Na każdym klocku osobno rysujemy siły, które na niego działają (ciężar fioletowy, reakcja podłoża żółta, tarcie
 * pomarańczowe, naciąg nici błękitny – ta sama wartość po obu stronach bloczka) oraz przyspieszenie (limonkowe,
 * ta sama wartość dla obu klocków). Strzałki sił są w skali – w każdym ustawieniu innej (najdłuższy ciężar ≈ 85 px).
 * Przycisk „puść” (pauza / dalej) uruchamia ruch: przemieszczenie s = ½at², film zwolniony 2 razy, najwyżej 1 m
 * drogi (na rysunku 60 px, na telefonie 40 px – rysunek nie zachowuje skali odległości).
 *
 * Elementy (id → YAML `parts`): "klocek-1", "klocek-2", "nic", "bloczek", "podloze", "rachunek".
 *
 * Stan (`params` / `state` / `controls`):
 *   m1 (3) kg, m2 (2) kg, mus (0.3), muk (0.2) – współczynniki tarcia klocka 1 o podłoże,
 *   kat (0) – kąt nachylenia równi w stopniach (0 = poziomy stół; 0–60),
 *   sily (true) – strzałki sił i przyspieszeń,
 *   skladowe (false) – przy równi: składowe ciężaru klocka 1 (wzdłuż i w poprzek równi), linią przerywaną.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, rad } from "./svg-wspolne";
import { useStage } from "./wozek-sily-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const G = 10;
/** film zwolniony tyle razy */
const ZW = 2;
/** największa droga w modelu, m (na rysunku 70 px) */
const S_MAX = 1;

const KOL = { q: F.violet, n: F.light, t: F.hot, fn: F.cold, a: F.accent } as const;

/** liczba po polsku bez zbędnych zer: 14,4 zamiast 14,40 */
const lb = (x: number, d = 1) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toLocaleString("pl-PL", { maximumFractionDigits: d });
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

export default function UkladZBloczkiem() {
  const scene = useScene();
  // viewBox w pikselach płótna (na telefonie najwyżej ok. 1,17 raza większy – napisy zostają czytelne)
  const { ref: svgRef, W, H } = useStage(340, 340, 860);
  const kompakt = H < 420;
  /** droga 1 m na rysunku, px */
  const pxNaM = kompakt ? 40 : 60;
  const motion = scene.motion > 0;

  const m1 = clamp(num(useSceneValue("m1", 3), 3), 0.1, 20);
  const m2 = clamp(num(useSceneValue("m2", 2), 2), 0.1, 20);
  const mus = clamp(num(useSceneValue("mus", 0.3), 0.3), 0, 2);
  const mukIn = clamp(num(useSceneValue("muk", 0.2), 0.2), 0, 2);
  const katDeg = clamp(num(useSceneValue("kat", 0), 0), 0, 60);
  const sily = !!useSceneValue("sily", true);
  const skladowe = !!useSceneValue("skladowe", false);
  const muk = Math.min(mukIn, mus);

  // ── fizyka ──
  const al = rad(katDeg);
  const Q1 = m1 * G;
  const Q2 = m2 * G;
  const Q1r = Q1 * Math.sin(al); // składowa ciężaru wzdłuż równi (w dół równi)
  const N1 = Q1 * Math.cos(al);
  const D = Q2 - Q1r; // > 0: tendencja ku bloczkowi (klocek 2 w dół)
  const Tsmax = mus * N1;
  const stoi = Math.abs(D) <= Tsmax + 1e-9;
  const kier = stoi ? 0 : Math.sign(D); // +1: klocek 1 jedzie do bloczka, −1: zsuwa się od bloczka
  const Tk = muk * N1;
  const a = stoi ? 0 : (Math.abs(D) - Tk) / (m1 + m2);
  const Fn = stoi ? Q2 : kier > 0 ? m2 * (G - a) : m2 * (G + a);
  const T = stoi ? Math.abs(D) : Tk; // wartość tarcia
  // zwrot tarcia wzdłuż u (u – w górę równi, ku bloczkowi): przeciwny do ruchu albo do tendencji
  const zwrotT = stoi ? (D > 0 ? -1 : D < 0 ? 1 : 0) : -kier;

  // ── czas ──
  const tKon = a > 0 ? Math.sqrt((2 * S_MAX) / a) : 1;
  const dur = Math.min(6, tKon * ZW);
  const run = useRun(`${m1}|${m2}|${mus}|${muk}|${katDeg}|${scene.step}`, dur, motion);
  const tm = run.t / ZW;
  const sM = stoi ? 0 : Math.min(S_MAX, 0.5 * a * tm * tm);
  const sPx = kier * sM * pxNaM; // przesunięcie klocka 1 w stronę bloczka (px)
  const btn = runLabel(run, dur, "puść");

  // ── geometria ──
  const u: Pt = { x: Math.cos(al), y: -Math.sin(al) }; // wzdłuż równi, ku bloczkowi
  const n: Pt = { x: Math.sin(al), y: Math.cos(al) }; // prostopadle, w głąb podłoża
  const fs = 15;
  const gap = kompakt ? 19 : W < 470 ? 20 : 22;
  const r = kompakt ? 11 : 13;
  const nLinii = kompakt ? 3 : katDeg > 0.5 ? 5 : 4;
  const Lmax = kompakt ? 44 : 64; // najdłuższa strzałka siły, px
  const C: Pt = { x: W - (kompakt ? 92 : 112), y: 24 + (nLinii - 1) * gap + 6 + 20 + Lmax + 33 };
  const Tp: Pt = { x: C.x - r * n.x, y: C.y - r * n.y }; // punkt styczności nici z bloczkiem
  const yG = H - (kompakt ? 62 : 56);
  const wb = kompakt ? 50 : 62;
  const hb = kompakt ? 32 : 40;
  const X = (d: number, off = 0): Pt => ({ x: Tp.x - d * u.x + off * n.x, y: Tp.y - d * u.y + off * n.y });
  const dFront = (kompakt ? 80 : 100) - sPx; // odległość przedniej ściany klocka 1 od bloczka (wzdłuż nici)
  const B1 = X(dFront + wb / 2);
  const dEnd = 14;
  const dGround = katDeg > 0.5 ? (yG - Tp.y - (hb / 2) * Math.cos(al)) / Math.sin(al) : Infinity;
  const dLeft = Math.min(dGround, (Tp.x - 14) / Math.max(0.3, Math.cos(al)));
  const pEnd = X(dEnd, hb / 2);
  const pLeft = X(dLeft, hb / 2);
  const w2 = kompakt ? 28 : 32;
  const h2 = kompakt ? 32 : 40;
  const x2 = C.x + r;
  const y2top = C.y + (kier < 0 ? (kompakt ? 62 : 90) : kompakt ? 22 : 30) + kier * sM * pxNaM;
  const B2: Pt = { x: x2, y: y2top + h2 / 2 };

  // skala sił
  const kF = Lmax / Math.max(Q1, Q2, 1);
  const add = (p: Pt, d: Pt, len: number): Pt => ({ x: p.x + d.x * len, y: p.y + d.y * len });

  const rogi = (c: Pt) => {
    const hw = wb / 2;
    const hh = hb / 2;
    const pts = [
      add(add(c, u, -hw), n, -hh),
      add(add(c, u, hw), n, -hh),
      add(add(c, u, hw), n, hh),
      add(add(c, u, -hw), n, hh),
    ];
    return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  };

  // ── napisy ──
  const linie: Napis[] = [];
  const mu = `μ_s = ${fmt(mus, 2)}, μ_k = ${fmt(muk, 2)}`;
  linie.push({ t: `m_1 = ${lb(m1)} kg, m_2 = ${lb(m2)} kg${katDeg > 0.5 ? `, α = ${lb(katDeg)}°` : `, ${mu}`}`, c: F.muted });
  if (katDeg > 0.5) linie.push({ t: `${mu}, m_1g·sin α = ${lb(Q1r)} N, N = ${lb(N1)} N`, c: F.muted });
  const ciag = katDeg > 0.5 ? (kompakt ? `nadwyżka ${lb(Math.abs(D))} N` : `|Q_2 − m_1g·sin α| = ${lb(Math.abs(D))} N`) : `Q_2 = ${lb(Q2)} N`;
  linie.push({ t: `${ciag} ${stoi ? "≤" : ">"} μ_s·N = ${lb(Tsmax, 2)} N → ${stoi ? "stoi" : "rusza"}`, b: true, c: stoi ? F.text : F.accent });
  linie.push(
    stoi
      ? { t: `tarcie statyczne T_s = ${lb(T, 2)} N, a = 0`, c: KOL.t }
      : { t: `T_k = μ_k·N = ${lb(Tk, 2)} N, a = ${lb(a, 2)} m/s²`, c: KOL.a, b: true },
  );
  linie.push({ t: `F_n = ${lb(Fn, 2)} N z obu stron bloczka`, c: KOL.fn });

  // podłoże: stół albo równia
  const podloze =
    katDeg > 0.5 ? (
      <polygon
        points={[pEnd, pLeft, { x: pLeft.x, y: yG }, { x: pEnd.x, y: yG }].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}
        fill="rgba(255,255,255,0.06)"
        stroke={F.metal}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    ) : (
      <g>
        <rect x={pLeft.x} y={pEnd.y} width={pEnd.x - pLeft.x} height={12} rx={2} fill="rgba(255,255,255,0.08)" stroke={F.metal} strokeWidth={1.6} />
        <rect x={pLeft.x + 16} y={pEnd.y + 12} width={9} height={yG - pEnd.y - 12} fill="rgba(255,255,255,0.06)" />
        <rect x={pEnd.x - 25} y={pEnd.y + 12} width={9} height={yG - pEnd.y - 12} fill="rgba(255,255,255,0.06)" />
      </g>
    );

  // nić: od przedniej ściany klocka 1 do bloczka i w dół do klocka 2
  const front = X(dFront);
  const luk = `M${Tp.x.toFixed(1)},${Tp.y.toFixed(1)} A${r},${r} 0 0 1 ${(C.x + r).toFixed(1)},${C.y.toFixed(1)}`;

  // punkty przyłożenia
  const kontakt = add(B1, n, hb / 2);
  const tZ = add(kontakt, u, zwrotT * 4);
  const wektory = sily && (
    <g>
      {/* klocek 1 */}
      <Wektor from={B1} to={{ x: B1.x, y: B1.y + Q1 * kF }} color={KOL.q} label="Q_1" size={14} />
      {skladowe && katDeg > 0.5 && (
        <g opacity={0.85} strokeDasharray="5 4">
          <line x1={B1.x} y1={B1.y} x2={add(B1, u, -Q1r * kF).x} y2={add(B1, u, -Q1r * kF).y} stroke={KOL.q} strokeWidth={2.4} />
          <line x1={B1.x} y1={B1.y} x2={add(B1, n, N1 * kF).x} y2={add(B1, n, N1 * kF).y} stroke={KOL.q} strokeWidth={2.4} />
        </g>
      )}
      <Wektor from={add(B1, n, -hb / 2)} to={add(B1, n, -hb / 2 - N1 * kF)} color={KOL.n} label="N" size={14} />
      {T > 0.01 && zwrotT !== 0 && <Wektor from={tZ} to={add(tZ, u, zwrotT * T * kF)} color={KOL.t} label={stoi ? "T_s" : "T_k"} size={14} dy={zwrotT > 0 ? -16 : 14} />}
      <Wektor from={front} to={add(front, u, Fn * kF)} color={KOL.fn} label="F_n" size={14} dy={-14} />
      {a > 0 && (
        // przyspieszenie klocka 1: za jego tylną ścianą, na wysokości środka
        <Wektor
          from={add(B1, u, -wb / 2 - 14 - (kier > 0 ? clamp(a * 14, 14, 60) : 0))}
          to={add(B1, u, -wb / 2 - 14 - (kier > 0 ? 0 : clamp(a * 14, 14, 60)))}
          color={KOL.a}
          label="a"
          size={14}
          width={3}
          dy={-14}
        />
      )}
      {/* klocek 2 */}
      <Wektor from={{ x: x2, y: y2top + h2 }} to={{ x: x2, y: y2top + h2 + Q2 * kF }} color={KOL.q} label="Q_2" size={14} />
      <Wektor from={{ x: x2, y: y2top }} to={{ x: x2, y: y2top - Fn * kF }} color={KOL.fn} label="F_n" size={14} dx={14} dy={8} />
      {a > 0 && <Wektor from={{ x: x2 + w2 / 2 + 16, y: B2.y }} to={{ x: x2 + w2 / 2 + 16, y: B2.y + kier * clamp(a * 14, 14, 60) }} color={KOL.a} label="a" size={14} width={3} dx={10} />}
    </g>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <SvgPart id="rachunek">
        <Napisy x={16} y={24} lines={kompakt ? linie.slice(-3) : linie} size={fs} gap={gap} />
      </SvgPart>
      <SvgPart id="podloze" anchor={[pLeft.x + 40, Math.min(yG - 20, pLeft.y + 30)]}>
        {podloze}
      </SvgPart>
      <SvgPart id="bloczek" anchor={[C.x + 26, C.y - 22]}>
        <line x1={C.x} y1={C.y} x2={pEnd.x - 2} y2={pEnd.y + 6} stroke={F.metal} strokeWidth={4} strokeLinecap="round" />
        <circle cx={C.x} cy={C.y} r={r} fill="#191826" stroke={F.metal} strokeWidth={2.4} />
        <circle cx={C.x} cy={C.y} r={2.6} fill={F.metal} />
      </SvgPart>
      <SvgPart id="nic" anchor={[(front.x + Tp.x) / 2, (front.y + Tp.y) / 2 - 16]}>
        <line x1={front.x} y1={front.y} x2={Tp.x} y2={Tp.y} stroke={F.text} strokeWidth={1.8} />
        <path d={luk} fill="none" stroke={F.text} strokeWidth={1.8} />
        <line x1={C.x + r} y1={C.y} x2={x2} y2={y2top} stroke={F.text} strokeWidth={1.8} />
      </SvgPart>
      <SvgPart id="klocek-1" anchor={[B1.x - 20, B1.y - hb / 2 - 34]}>
        <polygon points={rogi(B1)} fill="#2b2943" stroke={F.metal} strokeWidth={2} strokeLinejoin="round" />
        <text x={add(B1, u, -wb / 2 + 13).x} y={add(B1, u, -wb / 2 + 13).y + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={F.text} fontFamily={FONT}>
          1
        </text>
      </SvgPart>
      <SvgPart id="klocek-2" anchor={[x2 + w2 / 2 + 26, y2top + 4]}>
        <rect x={x2 - w2 / 2} y={y2top} width={w2} height={h2} rx={4} fill="#2b2943" stroke={F.metal} strokeWidth={2} />
        <text x={x2} y={y2top + h2 / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={F.text} fontFamily={FONT}>
          2
        </text>
      </SvgPart>
      {wektory}
      {stoi ? (
        <text x={16} y={H - 22} fontSize={15} fill={F.muted} fontFamily={FONT}>
          układ stoi
        </text>
      ) : (
        <Btn x={16} y={H - 48} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />
      )}
    </SvgStage>
  );
}
