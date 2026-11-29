/**
 * Oddychanie komórkowe w komórce mięśniowej (2D, SVG). U góry naczynie włosowate: krwinki czerwone niosą tlen,
 * osocze – glukozę. Jedna „runda” (6 s, w biegu szybciej) śledzi jedną cząsteczkę glukozy:
 *   0–30%  dostawa: glukoza (z osocza) i 6 cząsteczek tlenu (z krwinek) przechodzą przez błonę do mitochondrium,
 *   30–70% rozkład w mitochondrium krok po kroku (enzymy): przy każdym z 4 kroków uwalnia się mała porcja energii,
 *          ubywa tlenu, przybywa CO₂ i wody,
 *   70–100% odbiór: 6 CO₂ wraca do krwi, 6 cząsteczek wody zostaje w komórce, porcje energii trafiają do włókienek
 *          kurczliwych (ruch) albo zamieniają się w ciepło.
 * Proporcje cząsteczek jak w reakcji C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O (lekcja zapisuje ją słownie).
 * Liczba porcji energii (4) jest umowna – pokazuje tylko, że energia uwalnia się stopniowo, a nie naraz jak w ognisku.
 * Kolory jak w scenie `transport-we-krwi`: tlen czerwony, CO₂ fioletowy, glukoza – żółte romby; woda błękitna,
 * energia – limonkowe błyskawice, ciepło – pomarańczowe fale.
 *
 * Elementy (id → YAML `parts`): "naczynie-wlosowate", "blona", "jadro", "mitochondrium", "energia", "ruch",
 *   "cieplo", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   czas    (0)           – chwila rundy w sekundach (0–6); suwak w `controls` – przycisk w scenie przesuwa go sam
 *                           (3 rundy, potem stop; w trakcie – pauza, po pauzie – dalej),
 *   wysilek ("spoczynek") – "spoczynek" | "bieg": w biegu runda trwa krócej, krew oddaje więcej tlenu,
 *                           mięśnie mocniej się kurczą i wytwarzają więcej ciepła.
 */
import { type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useSceneValue } from "../kit";
import { B, clamp, mix } from "./svg-wspolne";
import {
  C_CO2,
  C_DEOX,
  C_GLUKOZA,
  C_KRWINKA_PUSTA,
  C_O2,
  C_WODA,
  Guzik,
  Napis,
  type Pt,
  droga,
  miedzy,
  napisGuzika,
  ss,
  useGlowica,
  useRozmiar,
  wDrodze,
} from "./mechanika-oddechu-wspolne";

const RUNDA = 6; // s
const U1 = 0.3; // koniec dostawy
const U2 = 0.7; // koniec rozkładu
const KROKI = [0.34, 0.44, 0.54, 0.64]; // chwile uwolnienia porcji energii
const C_MITO = "#e0995e";
const C_CIEPLO = "#f0a35e";
const C_JADRO = "#9d8cf5";

const M: Pt = [380, 380]; // środek mitochondrium
const KAP_Y = 80;

// droga glukozy z osocza do mitochondrium
const D_GLU = droga([
  [292, KAP_Y],
  [300, 150],
  [340, 290],
  [372, 372],
]);
// miejsca cząsteczek w mitochondrium
const W_MITO = (i: number, n: number, r = 46): Pt => {
  const a = (i / n) * Math.PI * 2 + 0.4;
  return [M[0] + r * 1.7 * Math.cos(a), M[1] + r * 0.62 * Math.sin(a)];
};
// woda rozchodzi się po cytoplazmie
const W_WODA: Pt[] = [
  [214, 330],
  [250, 470],
  [560, 420],
  [520, 486],
  [300, 506],
  [586, 350],
];
// cele porcji energii: 0 i 2 – włókienka (ruch), 1 i 3 – ciepło
const CEL_E: Pt[] = [
  [290, 560],
  [640, 340],
  [470, 560],
  [660, 400],
];

/** błyskawica – porcja energii */
const Blysk = ({ x, y, s = 1, op = 1 }: { x: number; y: number; s?: number; op?: number }) => (
  <path
    d="M-5,-14 L7,-2 L1,-1 L6,14 L-7,1 L-1,0 Z"
    transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})`}
    fill={B.accent}
    stroke="#2a3a0a"
    strokeWidth={1.5}
    opacity={op}
  />
);
const Romb = ({ x, y, r, op = 1 }: { x: number; y: number; r: number; op?: number }) => (
  <rect x={x - r} y={y - r} width={2 * r} height={2 * r} transform={`rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})`} fill={C_GLUKOZA} opacity={op} />
);

export default function OddychanieKomorkowe() {
  const bieg = useSceneValue<string>("wysilek", "spoczynek") === "bieg";
  const ext = clamp(Number(useSceneValue<number>("czas", 0)) || 0, 0, RUNDA);
  const g = useGlowica("czas", ext, { max: RUNDA, sekundy: bieg ? 2.5 : RUNDA, petla: 3, kwant: 0.1, skok: 1 });
  const { ref, maly } = useRozmiar<SVGSVGElement>();
  const t = g.v;
  const u = t / RUNDA;

  const fs = maly ? 30 : 23;
  const fsS = maly ? 28 : 20;

  /* ───── ile już się stało ───── */
  const krok = (i: number) => ss(u, KROKI[i]!, KROKI[i]! + 0.025); // 0 → 1 w chwili i-tego kroku rozkładu
  const ileKrokow = KROKI.reduce((a, _, i) => a + krok(i), 0); // 0 … 4
  const dostawa = smooth(clamp(u / U1, 0, 1));
  const odbior = smooth(clamp((u - U2) / (1 - U2), 0, 1));

  // pulsy po dotarciu porcji energii
  const lot = 0.1;
  const puls = (i: number) => {
    const t0 = KROKI[i]! + lot;
    return ss(u, t0, t0 + 0.02) * (1 - ss(u, t0 + 0.05, t0 + 0.16));
  };
  const skurcz = clamp(Math.max(puls(0), puls(2)) * (bieg ? 1 : 0.6), 0, 1);
  const cieplo = clamp((bieg ? 0.45 : 0.18) + 0.6 * Math.max(puls(1), puls(3)), 0, 1);

  /* ───── naczynie włosowate: krwinki i osocze płyną w prawo ───── */
  const oddaje = bieg ? 0.8 : 0.3; // ile tlenu oddaje krew w tkance
  const sp = 76;
  const przes = (t / RUNDA) * 2 * sp;
  const krwinki: ReactElement[] = [];
  const osocze: ReactElement[] = [];
  for (let i = 0; i < 11; i++) {
    const x = ((((i * sp + przes) % (11 * sp)) + 11 * sp) % (11 * sp)) - 40;
    const fade = clamp(Math.min(x + 30, 790 - x) / 30, 0, 1);
    const col = mix(C_O2, C_KRWINKA_PUSTA, oddaje * ss(x, 320, 470));
    krwinki.push(<ellipse key={`k${i}`} cx={x} cy={KAP_Y - 8 + (i % 2) * 14} rx={16} ry={10} fill={col} stroke="rgba(0,0,0,0.4)" strokeWidth={1} opacity={fade} />);
    const xo = x + sp / 2;
    if (xo < 300 || i % 2 === 0) osocze.push(<Romb key={`g${i}`} x={xo} y={KAP_Y + (i % 2 ? -12 : 14)} r={6} op={fade * (xo < 420 ? 1 : 0.8)} />);
    if (xo > 430) osocze.push(<circle key={`c${i}`} cx={xo + 14} cy={KAP_Y + (i % 2 ? 14 : -14)} r={6} fill={C_CO2} opacity={fade * clamp((xo - 430) / 60, 0, 1)} />);
  }

  /* ───── cząsteczki tej rundy ───── */
  const czastki: ReactElement[] = [];
  // glukoza
  if (u < U2 + 0.02) {
    const p = wDrodze(D_GLU, dostawa * D_GLU.total);
    const r = 13 * (1 - 0.22 * ileKrokow) * (u > U2 ? 1 - ss(u, U2, U2 + 0.02) : 1);
    if (r > 0.5) czastki.push(<Romb key="glu" x={p[0]} y={p[1]} r={r} />);
  }
  // tlen: 6 cząsteczek z krwinek do mitochondrium, zużywane w krokach rozkładu
  for (let i = 0; i < 6; i++) {
    const start: Pt = [338 + i * 22, KAP_Y + 4];
    const cel = W_MITO(i, 6, 52);
    const a = 0.03 + i * 0.025;
    const p = smooth(clamp((u - a) / (U1 - a), 0, 1));
    const q = miedzy(start, cel, p);
    const zuzyty = krok(Math.min(3, Math.floor((i * 4) / 6)));
    const op = (u < a ? 0 : 1) * (1 - zuzyty);
    if (op > 0.02) czastki.push(<circle key={`o${i}`} cx={q[0]} cy={q[1]} r={8} fill={C_O2} opacity={op} />);
  }
  // CO₂ i woda: powstają w krokach rozkładu, potem CO₂ wraca do krwi, woda zostaje w cytoplazmie
  for (let i = 0; i < 6; i++) {
    const pow = krok(Math.min(3, Math.floor((i * 4) / 6)));
    if (pow <= 0.02) continue;
    const w0 = W_MITO(i + 0.5, 6, 40);
    const a = U2 + i * 0.03;
    const p = smooth(clamp((u - a) / (0.92 - a), 0, 1));
    const cel: Pt = [286 + i * 30, KAP_Y + (i % 2 ? 14 : -14)]; // na lewo od przycisku
    const q = miedzy(w0, cel, p);
    czastki.push(<circle key={`c${i}`} cx={q[0]} cy={q[1]} r={7.5} fill={C_CO2} opacity={pow * (1 - ss(u, 0.96, 1))} />);
    const w1 = W_MITO(i + 0.2, 6, 30);
    const qw = miedzy(w1, W_WODA[i]!, odbior);
    czastki.push(<circle key={`w${i}`} cx={qw[0]} cy={qw[1]} r={6.5} fill={C_WODA} opacity={pow} />);
  }
  // porcje energii
  const energia: ReactElement[] = [];
  KROKI.forEach((k0, i) => {
    if (u < k0) return;
    const p = smooth(clamp((u - k0) / lot, 0, 1));
    const z: Pt = [M[0] + (i % 2 ? 110 : -60), M[1] - 30 + (i < 2 ? 0 : 40)];
    const q = miedzy(z, CEL_E[i]!, p);
    const op = 1 - ss(u, k0 + lot, k0 + lot + 0.06);
    if (op > 0.02) energia.push(<Blysk key={`e${i}`} x={q[0]} y={q[1]} s={2} op={op} />);
  });

  /* ───── równanie: co się właśnie dzieje ───── */
  const aktyw = (on: boolean, kol: string) => (on ? kol : B.dim);
  const subst = u < U2;
  const prod = u >= KROKI[0]!;
  const ener = u >= KROKI[0]! && u < U2 + 0.1;

  // włókienka kurczliwe: prążki zbliżają się przy skurczu
  const wlokno = (y: number, key: string) => {
    const kx = 1 - 0.07 * skurcz;
    const out: ReactElement[] = [];
    for (let i = -8; i <= 8; i++) {
      const x = 380 + i * 40 * kx;
      if (x < 46 || x > 714) continue;
      out.push(<rect key={`${key}${i}`} x={x - 9 * kx} y={y - 14} width={18 * kx} height={28} rx={4} fill="#c9858f" opacity={0.35 + 0.4 * skurcz} />);
    }
    return (
      <g key={key}>
        <rect x={40} y={y - 16} width={680} height={32} rx={14} fill="#c9858f" fillOpacity={0.08} stroke="#c9858f" strokeOpacity={0.35} />
        {out}
      </g>
    );
  };

  const fala = (x: number, i: number) => {
    const d: string[] = [];
    for (let k = 0; k <= 12; k++) {
      const y = 360 - k * 8;
      const xx = x + 7 * Math.sin(k * 0.9 + t * 3 + i);
      d.push(`${k ? "L" : "M"}${xx.toFixed(1)},${y}`);
    }
    return <path key={i} d={d.join(" ")} fill="none" stroke={C_CIEPLO} strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.7 * cieplo} />;
  };

  return (
    <SvgStage
      ref={ref}
      viewBox="0 0 760 740"
      role="img"
      aria-label={`Oddychanie komórkowe w komórce mięśniowej${bieg ? " podczas biegu" : " w spoczynku"}. ${u < U1 ? "Glukoza i tlen wnikają do mitochondrium." : u < U2 ? "W mitochondrium glukoza rozkłada się krok po kroku i uwalnia energię." : "Dwutlenek węgla wraca do krwi, woda zostaje w komórce."}`}
    >
      {/* ───── naczynie włosowate ───── */}
      <SvgPart id="naczynie-wlosowate" anchor={[560, 26]}>
        <rect x={-10} y={KAP_Y - 30} width={780} height={60} fill={mix(C_O2, C_DEOX, 0.5)} fillOpacity={0.12} />
        <line x1={-10} x2={770} y1={KAP_Y - 30} y2={KAP_Y - 30} stroke={C_O2} strokeOpacity={0.5} strokeWidth={2} />
        <line x1={-10} x2={770} y1={KAP_Y + 30} y2={KAP_Y + 30} stroke={C_O2} strokeOpacity={0.5} strokeWidth={2} />
        {osocze}
        {krwinki}
        <Napis x={14} y={32} anchor="start" color={B.muted} size={fsS}>
          naczynie włosowate →
        </Napis>
      </SvgPart>

      {/* ───── komórka ───── */}
      <SvgPart id="blona" anchor={[40, 160]}>
        <rect x={14} y={136} width={732} height={512} rx={44} fill="#c9858f" fillOpacity={0.035} stroke="#d9d2ee" strokeOpacity={0.55} strokeWidth={5} />
        <rect x={24} y={146} width={712} height={492} rx={36} fill="none" stroke="#d9d2ee" strokeOpacity={0.2} strokeWidth={2} />
        <Napis x={36} y={628} anchor="start" color={B.dim} size={fsS}>
          komórka mięśniowa
        </Napis>
      </SvgPart>

      <SvgPart id="jadro" anchor={[200, 204]}>
        <ellipse cx={118} cy={236} rx={74} ry={48} fill={C_JADRO} fillOpacity={0.1} stroke={C_JADRO} strokeOpacity={0.4} strokeWidth={2.5} />
        <Napis x={118} y={236 + fsS * 0.35} color={B.muted} size={fsS}>
          jądro
        </Napis>
      </SvgPart>

      <SvgPart id="ruch" anchor={[60, 514]}>
        {wlokno(540, "a")}
        {wlokno(584, "b")}
        <Napis x={720} y={518} anchor="end" color={skurcz > 0.1 ? "#e7a4ad" : B.muted} size={fsS} weight={650}>
          ruch
        </Napis>
      </SvgPart>

      <SvgPart id="cieplo" anchor={[722, 306]}>
        {[600, 640, 680].map((x, i) => fala(x, i))}
        <Napis x={640} y={386} color={C_CIEPLO} size={fsS} weight={650} opacity={0.5 + 0.5 * cieplo}>
          ciepło
        </Napis>
      </SvgPart>

      <SvgPart id="mitochondrium" anchor={[200, 330]}>
        <ellipse cx={150} cy={420} rx={50} ry={22} transform="rotate(-18 150 420)" fill={C_MITO} fillOpacity={0.08} stroke={C_MITO} strokeOpacity={0.35} strokeWidth={2} />
        <ellipse cx={M[0]} cy={M[1]} rx={172} ry={86} fill={C_MITO} fillOpacity={0.1 + 0.08 * (u > U1 && u < U2 ? 1 : 0)} stroke={C_MITO} strokeOpacity={0.8} strokeWidth={3} />
        <ellipse cx={M[0]} cy={M[1]} rx={156} ry={72} fill="none" stroke={C_MITO} strokeOpacity={0.35} strokeWidth={2} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
          const x = M[0] + i * 42;
          const gora = i % 2 === 0;
          const y0 = gora ? M[1] - 70 * Math.sqrt(1 - (i * 42) ** 2 / 156 ** 2) : M[1] + 70 * Math.sqrt(1 - (i * 42) ** 2 / 156 ** 2);
          const y1 = M[1] + (gora ? 18 : -18);
          return <path key={i} d={`M${x - 10},${y0} C${x - 10},${y1} ${x + 10},${y1} ${x + 10},${y0}`} fill="none" stroke={C_MITO} strokeOpacity={0.4} strokeWidth={2.5} />;
        })}
        <Napis x={M[0]} y={M[1] + 86 + fs * 1.1} color={C_MITO} size={fs} weight={700}>
          mitochondrium
        </Napis>
      </SvgPart>

      <g pointerEvents="none">{czastki}</g>
      <SvgPart id="energia" anchor={[560, 300]}>
        {energia}
        {energia.length === 0 && <Blysk x={M[0] + 130} y={M[1] - 54} s={1.4} op={0.25} />}
      </SvgPart>

      {/* ───── równanie słowne ───── */}
      <SvgPart id="rownanie" anchor={[40, 700]}>
        <text x={380} y={706} textAnchor="middle" fontSize={fs} fontWeight={650} fontFamily="Inter Variable, Inter, system-ui, sans-serif">
          <tspan fill={aktyw(subst, C_GLUKOZA)}>glukoza</tspan>
          <tspan fill={B.dim}> + </tspan>
          <tspan fill={aktyw(subst, C_O2)}>tlen</tspan>
          <tspan fill={aktyw(u >= U1 && u < U2, B.text)}> → </tspan>
          <tspan fill={aktyw(prod, C_CO2)}>CO₂</tspan>
          <tspan fill={B.dim}> + </tspan>
          <tspan fill={aktyw(prod, C_WODA)}>woda</tspan>
          <tspan fill={B.dim}> + </tspan>
          <tspan fill={aktyw(ener, B.accent)}>energia</tspan>
        </text>
      </SvgPart>

      <Guzik x={466} y={154} w={266} h={maly ? 88 : 62} fs={fsS} label={napisGuzika(g, "Rozłóż glukozę")} opis="Rozłóż glukozę – start, pauza, dalej" onClick={g.przelacz} />
    </SvgStage>
  );
}
