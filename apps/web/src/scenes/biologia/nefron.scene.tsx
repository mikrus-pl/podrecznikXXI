/**
 * Nefron – filtracja i odzyskiwanie (2D, SVG). Schemat jednego nefronu „rozprostowany” na płaszczyźnie:
 * tętniczka wprowadza krew do kłębuszka (kłębek naczyń włosowatych w kubeczku – początku kanalika),
 * stamtąd przez „sitko” do kanalika przechodzą drobne cząsteczki (woda, sole, glukoza, mocznik), a krwinki
 * i duże białka płyną dalej naczyniem. Naczynie włosowate oplata kanalik: wraca do niego cała glukoza,
 * większość wody i potrzebna część soli. W kanaliku zostaje mocznik, nadmiar soli i trochę wody – mocz
 * ostateczny spływa do miarki. Przełącznik nawodnienia zmienia, ile wody wraca do krwi: ilość i barwę moczu.
 * Przebieg „porcji krwi” (postęp 0–1) uruchamia przycisk w scenie (start / pauza / dalej / jeszcze raz),
 * a krok przewodnika odtwarza swój odcinek przebiegu.
 *
 * Etapy przebiegu: 0–0,25 krew wpływa do kłębuszka · 0,25–0,45 filtracja · 0,45–0,75 odzyskiwanie
 * w kanaliku · 0,75–1 mocz ostateczny spływa, krew oczyszczona odpływa do żyły.
 *
 * Elementy (id → YAML `parts`): "tetniczka", "klebuszek", "kanalik", "naczynie", "mocz", "bilans".
 * Stan (`controls` / `state` / `params`):
 *   nawodnienie ("norma")    – "odwodnienie" | "norma" | "duzo": ile wody zostaje w moczu (1 / 2 / 4 kropki),
 *   pokaz       ("wszystko") – "wszystko" | "krwinki" | "glukoza" | "mocznik" | "woda": które cząsteczki
 *                              śledzić (pozostałe bledną),
 *   od, do      (0, 1)       – odcinek przebiegu odtwarzany w kroku przewodnika.
 * Liczby (150–180 l płynu wstępnego, ok. 1,5 l moczu na dobę, ok. 99% wody wraca) – z lekcji. Kropek jest
 * umownie mało: liczba kropek wody nie oddaje proporcji 99 : 1 (mówi o tym podpis sceny).
 */
import { useEffect, useMemo, useRef, type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import { J, RunButton, atDist, mkPath, pointsAttr, runLabel, useSegmentRun, useStageK, type Path, type Pt } from "./nefron-wspolne";

const W = 640;
const H = 660;

type Kind = "krwinka" | "bialko" | "glukoza" | "mocznik" | "woda" | "sol";
type Group = "krwinki" | "glukoza" | "mocznik" | "woda";
type Hyd = "odwodnienie" | "norma" | "duzo";

const GROUP: Record<Kind, Group> = { krwinka: "krwinki", bialko: "krwinki", glukoza: "glukoza", mocznik: "mocznik", woda: "woda", sol: "woda" };
/** ile kropek wody (z 8) zostaje w moczu */
const WATER_OUT: Record<Hyd, number> = { odwodnienie: 1, norma: 2, duzo: 4 };
const URINE: Record<Hyd, { color: string; amount: string; name: string }> = {
  odwodnienie: { color: "#d9922c", amount: "mocz: mniej niż 1,5 l", name: "kolor: ciemnożółty" },
  norma: { color: "#e8cf6e", amount: "mocz ok. 1,5 l", name: "kolor: jasnosłomkowy" },
  duzo: { color: "#f4efcf", amount: "mocz: więcej niż 1,5 l", name: "kolor: bardzo jasny" },
};

/* ───── geometria ───── */
const C: Pt = [170, 140]; // środek kłębuszka
const R_CAP = 78; // ścianka kubeczka (początek kanalika)
const polar = (a: number, r: number): Pt => [C[0] + r * Math.cos((a * Math.PI) / 180), C[1] + r * Math.sin((a * Math.PI) / 180)];

const AFF: Pt[] = [
  [40, -14],
  [40, 64],
  [76, 104],
  [126, 124],
];
const KNOT_ANGLES = [200, 240, 280, 320, 360, 400, 440, 480, 520];
const KNOT: Pt[] = KNOT_ANGLES.map((a) => polar(a, 26));
const KNOT_EXIT: Pt = [127, 156];
const EFF: Pt[] = [
  [100, 170],
  [66, 170],
  [66, 290],
];
const CAP: Pt[] = [
  [66, 290],
  [530, 290],
  [548, 308],
  [548, 374],
  [530, 392],
  [-14, 392],
];
const OUTLET: Pt = [220, 200];
const TUB: Pt[] = [
  OUTLET,
  [250, 232],
  [560, 232],
  [600, 272],
  [600, 410],
  [560, 450],
  [240, 450],
  [205, 485],
  [205, 556],
];
const CAP_PATH = mkPath(CAP);
const TUB_PATH = mkPath(TUB);

/** miejsce w kanaliku (odległość od ujścia kubeczka) → punkt naprzeciwko w naczyniu i jego odległość w naczyniu */
function across(s: number): { tub: Pt; cap: Pt; capD: number } {
  const tub = atDist(TUB_PATH, s);
  if (tub[1] < 240) {
    const x = tub[0];
    return { tub, cap: [x, 290], capD: x - 66 };
  }
  if (tub[0] > 590) {
    const y = clamp(tub[1], 308, 374);
    return { tub, cap: [548, y], capD: 464 + 25.46 + (y - 308) };
  }
  const x = tub[0];
  return { tub, cap: [x, 392], capD: CAP_PATH.L[4]! + (530 - x) };
}
/** odległość w kanaliku dla punktu w rzędzie górnym (x), na zakręcie (y) i w rzędzie dolnym (x) */
const sRow1 = (x: number) => TUB_PATH.L[1]! + (x - 250);
const sTurn = (y: number) => TUB_PATH.L[3]! + (y - 272);
const sRow2 = (x: number) => TUB_PATH.L[5]! + (560 - x);

/* ───── cząsteczki: trasy i rozkład w czasie ───── */
interface Particle {
  kind: Kind;
  lane: number;
  path: Path;
  /** pary (postęp przebiegu, odległość na trasie) */
  keys: [number, number][];
  out: boolean; // trafia do moczu
}

function build(parts: Pt[][]) {
  const pts: Pt[] = [];
  const marks: number[] = [];
  for (const part of parts) {
    for (const q of part) {
      const last = pts[pts.length - 1];
      if (!last || Math.hypot(last[0] - q[0], last[1] - q[1]) > 0.01) pts.push(q);
    }
    marks.push(mkPath(pts).total);
  }
  return { path: mkPath(pts), marks };
}

const VIAL = { x: 140, y: 556, w: 130, h: 90 };
const vialSlot = (i: number): Pt => [VIAL.x + 18 + (i % 4) * 31.5, VIAL.y + VIAL.h - 15 - Math.floor(i / 4) * 24];

function makeParticles(hyd: Hyd): Particle[] {
  const kinds: Kind[] = [];
  const add = (k: Kind, n: number) => {
    for (let i = 0; i < n; i++) kinds.push(k);
  };
  add("krwinka", 3);
  add("bialko", 2);
  add("glukoza", 3);
  add("mocznik", 3);
  add("sol", 3);
  add("woda", 8);
  // kolejka w tętniczce: rodzaje przemieszane, żeby krew wyglądała jak mieszanina
  const order = [0, 5, 8, 11, 14, 3, 1, 6, 9, 15, 12, 16, 2, 7, 4, 17, 10, 18, 13, 19, 20, 21];
  const waterOut = WATER_OUT[hyd];

  // miejsca odzyskiwania: glukoza – na początku kanalika, woda i sole – na całej długości
  const glucoseSites = [sRow1(330), sRow1(390), sRow1(450)];
  const saltSites = [sRow1(500), sTurn(330)];
  const waterSites = [sRow1(300), sRow1(420), sRow1(540), sTurn(300), sTurn(360), sRow2(500), sRow2(400), sRow2(310)];

  const affLen = mkPath(AFF).total;
  const lanes = [-9, 0, 9];
  const finalCount = [0, 0, 0];
  let urineIdx = 0;
  let saltIdx = 0;
  let waterIdx = 0;
  let glucoseIdx = 0;
  let smallIdx = 0;
  const list: Particle[] = [];

  order.forEach((ki, q) => {
    const kind = kinds[ki]!;
    const laneI = q % 3;
    const lane = lanes[laneI]!;
    const qd = affLen - 8 - Math.floor(q / 3) * 21; // miejsce w kolejce na starcie
    const big = kind === "krwinka" || kind === "bialko";
    let out = false;
    let site = 0;
    if (kind === "mocznik") out = true;
    if (kind === "sol") {
      if (saltIdx < 2) site = saltSites[saltIdx]!;
      else out = true;
      saltIdx++;
    }
    if (kind === "woda") {
      // pierwsze kropki wody (w kolejności miejsc) wracają, ostatnie zostają w moczu
      const back = 8 - waterOut;
      if (waterIdx < back) site = waterSites[Math.round((waterIdx * (waterSites.length - 1)) / Math.max(1, back - 1))]!;
      else out = true;
      waterIdx++;
    }
    if (kind === "glukoza") site = glucoseSites[glucoseIdx++]!;

    // końcowe miejsce we krwi: w naczyniu przy wyjściu do żyły, w trzech pasach
    const finalD = () => CAP_PATH.total - 24 - finalCount[laneI]!++ * 30;

    if (big) {
      const r = build([AFF, [...KNOT, KNOT_EXIT], EFF, CAP]);
      const [mAff, mKnot, mEff] = r.marks as [number, number, number];
      const d025 = mAff + (mKnot - mAff) * (0.55 + 0.1 * (q % 4));
      const keys: [number, number][] = [
        [0, qd],
        [0.25, d025],
        [0.45, mEff + 40 + (q % 5) * 28],
        [0.75, mEff + 500 + (q % 5) * 50],
        [1, mEff + finalD()],
      ];
      list.push({ kind, lane, path: r.path, keys, out: false });
      return;
    }

    // drobne cząsteczki: z kłębka promieniście do kubeczka, łukiem do ujścia, potem kanalikiem
    const exitA = [320, 360, 400, 440][smallIdx % 4]!;
    const kIdx = KNOT_ANGLES.indexOf(exitA);
    const knotPart = KNOT.slice(0, kIdx + 1);
    // łukiem w przestrzeni kubeczka do ujścia kanalika (kąt 50° = 410°)
    const arc: Pt[] = [];
    const dir = exitA < 410 ? 20 : -20;
    for (let a = exitA; dir > 0 ? a < 410 : a > 410; a += dir) arc.push(polar(a, 62));
    arc.push(polar(410, 62));
    const posAt045 = 22 + (smallIdx % 9) * 13; // ciasno na początku kanalika
    smallIdx++;
    if (out) {
      const slot = vialSlot(urineIdx++);
      const r = build([AFF, knotPart, arc, TUB, [slot]]);
      const [mAff, mKnot] = r.marks as [number, number];
      const tubStart = r.marks[2]!;
      const keys: [number, number][] = [
        [0, qd],
        [0.25, mAff + (mKnot - mAff) * 0.85],
        [0.45, tubStart + posAt045],
        [0.75, tubStart + sRow2(470 - (urineIdx % 4) * 45)],
        [1, r.path.total],
      ];
      list.push({ kind, lane, path: r.path, keys, out: true });
      return;
    }
    const x = across(site);
    const capRest = between(x.capD);
    const r = build([AFF, knotPart, arc, TUB_PATH.pts.slice(0, segIndex(site) + 1).concat([x.tub]), [x.cap], capRest]);
    const [mAff, mKnot, , mTub, mCross] = r.marks as [number, number, number, number, number, number];
    const tubStart = r.marks[2]!;
    const fin = finalD();
    const keys: [number, number][] = [
      [0, qd],
      [0.25, mAff + (mKnot - mAff) * 0.85],
      [0.45, Math.min(tubStart + posAt045, mTub - 4)],
      [0.75, mCross + Math.min(40, Math.max(0, fin - x.capD - 10))],
      [1, mCross + (fin - x.capD)],
    ];
    list.push({ kind, lane, path: r.path, keys, out: false });
  });
  return list;
}

/** indeks ostatniego wierzchołka kanalika przed odległością s */
function segIndex(s: number) {
  let i = 0;
  while (i + 1 < TUB_PATH.L.length && TUB_PATH.L[i + 1]! <= s) i++;
  return i;
}
/** dalsza część naczynia od odległości d do wyjścia */
function between(d: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 1; i < CAP_PATH.pts.length; i++) if (CAP_PATH.L[i]! > d + 0.5) out.push(CAP_PATH.pts[i]!);
  return out;
}

/** położenie cząsteczki w chwili t (postęp 0–1) */
function place(p: Particle, t: number): { q: Pt; d: number } {
  const k = p.keys;
  let d = k[0]![1];
  for (let i = 1; i < k.length; i++) {
    const [t0, d0] = k[i - 1]!;
    const [t1, d1] = k[i]!;
    if (t <= t1 || i === k.length - 1) {
      d = d0 + (d1 - d0) * smooth((t - t0) / (t1 - t0));
      break;
    }
  }
  const q = atDist(p.path, d);
  // przesunięcie w bok (trzy pasy w naczyniu); w miarce znika
  const ahead = atDist(p.path, Math.min(p.path.total, d + 3));
  const behind = atDist(p.path, Math.max(0, d - 3));
  const dx = ahead[0] - behind[0];
  const dy = ahead[1] - behind[1];
  const len = Math.hypot(dx, dy) || 1;
  const f = p.out ? clamp((p.path.total - d - 20) / 40, 0, 1) : 1;
  return { q: [q[0] + (-dy / len) * p.lane * f, q[1] + (dx / len) * p.lane * f], d };
}

function Shape({ kind, x, y, s = 1, opacity = 1 }: { kind: Kind; x: number; y: number; s?: number; opacity?: number }) {
  switch (kind) {
    case "krwinka":
      return (
        <g opacity={opacity}>
          <ellipse cx={x} cy={y} rx={9.5 * s} ry={7 * s} fill={J.cell} stroke="rgba(0,0,0,0.35)" strokeWidth={1} />
          <ellipse cx={x} cy={y} rx={4.5 * s} ry={3 * s} fill="#b23f52" />
        </g>
      );
    case "bialko":
      return <path d={blob(x, y, 9 * s)} fill={J.protein} stroke="rgba(0,0,0,0.35)" strokeWidth={1} opacity={opacity} />;
    case "glukoza":
      return <rect x={x - 6 * s} y={y - 6 * s} width={12 * s} height={12 * s} transform={`rotate(45 ${x} ${y})`} fill={J.glucose} opacity={opacity} />;
    case "mocznik":
      return <path d={`M${x},${y - 9 * s} L${x + 8.5 * s},${y + 6 * s} L${x - 8.5 * s},${y + 6 * s} Z`} fill={J.urea} opacity={opacity} />;
    case "woda":
      return <circle cx={x} cy={y} r={5.5 * s} fill={J.water} opacity={opacity} />;
    case "sol":
      return <rect x={x - 4.5 * s} y={y - 4.5 * s} width={9 * s} height={9 * s} fill={J.salt} opacity={opacity} />;
  }
}
/** duże białko: nieregularny, „pofałdowany” kłębek */
function blob(x: number, y: number, r: number) {
  const n = 7;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (i % 2 ? 0.82 : 1.08);
    d += `${i ? "L" : "M"}${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}

/** łuk okręgu kubeczka od kąta a0 do a1 (zgodnie z ruchem wskazówek zegara na ekranie) */
function arcPath(a0: number, a1: number, r: number) {
  const p0 = polar(a0, r);
  const p1 = polar(a1, r);
  const large = (((a1 - a0) % 360) + 360) % 360 > 180 ? 1 : 0;
  return `M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r} 0 ${large} 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
}

const tube = (pts: Pt[], width: number, inner: string, edge: string, key?: string) => (
  <g key={key}>
    <polyline points={pointsAttr(pts)} fill="none" stroke={edge} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" strokeOpacity={0.8} />
    <polyline points={pointsAttr(pts)} fill="none" stroke={inner} strokeWidth={width - 5} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

const PHASES: [number, string][] = [
  [0.25, "1. krew wpływa"],
  [0.45, "2. filtracja"],
  [0.75, "3. odzyskiwanie"],
  [1.01, "4. mocz ostateczny"],
];

export default function Nefron() {
  const scene = useScene();
  const rawHyd = useSceneValue<string>("nawodnienie", "norma");
  const hyd: Hyd = rawHyd === "odwodnienie" || rawHyd === "duzo" ? rawHyd : "norma";
  const rawShow = useSceneValue<string>("pokaz", "wszystko");
  const show: Group | "wszystko" = (["krwinki", "glukoza", "mocznik", "woda"] as const).includes(rawShow as Group) ? (rawShow as Group) : "wszystko";
  const from = clamp(Number(useSceneValue<number>("od", 0)), 0, 1);
  const to = clamp(Number(useSceneValue<number>("do", 1)), from, 1);
  const motion = scene.motion > 0;
  const { ref, k } = useStageK<SVGSVGElement>(W, H);

  // w trybie „Odkrywaj” od razu cały przebieg (miarka pełna), przycisk odtwarza go od nowa
  const run = useSegmentRun({ from, to, rate: 0.11, runKey: `${scene.step}|${from}|${to}`, motion, startAtEnd: scene.step < 0 });
  const t = run.t;

  // zmiana nawodnienia po przebiegu: odtwórz jeszcze raz odzyskiwanie i mocz
  const prevHyd = useRef(hyd);
  useEffect(() => {
    if (prevHyd.current === hyd) return;
    prevHyd.current = hyd;
    if (run.t > 0.45) run.jump(Math.max(from, 0.45), true);
  }, [hyd]); // eslint-disable-line react-hooks/exhaustive-deps

  const particles = useMemo(() => makeParticles(hyd), [hyd]);

  const fs = 25 * k;
  const fsS = 23 * k;
  const label = (x: number, y: number, s: string, anchor: "start" | "middle" | "end" = "start", color: string = B.muted, size = fs, weight = 400) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {s}
    </text>
  );

  /* ───── cząsteczki w chwili t ───── */
  const placed = particles.map((p) => ({ p, ...place(p, t) }));
  const dimmed = (p: Particle) => show !== "wszystko" && GROUP[p.kind] !== show;
  const shapes: ReactElement[] = [];
  // najpierw przygaszone, na wierzchu śledzone
  for (const pass of [true, false])
    placed.forEach(({ p, q }, i) => {
      if (dimmed(p) !== pass) return;
      if (q[1] < -10 || q[0] < -10) return;
      shapes.push(<Shape key={i} kind={p.kind} x={q[0]} y={q[1]} s={1.22} opacity={pass ? 0.16 : 1} />);
    });

  // miarka: poziom moczu rośnie, gdy spływa woda
  const urine = URINE[hyd];
  const fill = clamp((t - 0.8) / 0.2, 0, 1);
  const level = (40 + 11 * WATER_OUT[hyd]) * smooth(fill);
  const phase = PHASES.find(([end]) => t <= end + 1e-6)?.[1] ?? PHASES[3]![1];
  const filtering = t > 0.24 && t < 0.47;
  const recovering = t > 0.44 && t < 0.78;

  const chevron = (q: Pt, angle: number, on: boolean, key: string) => (
    <path
      key={key}
      d="M-7,-6 L0,4 L7,-6"
      transform={`translate(${q[0]} ${q[1]}) rotate(${angle})`}
      fill="none"
      stroke={on ? B.text : B.muted}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={on ? 0.95 : 0.35}
    />
  );

  const btn = { x: 392, y: 8, w: 240, h: 78 };
  const legend: { kind: Kind; name: string }[] = [
    { kind: "krwinka", name: "krwinki" },
    { kind: "bialko", name: "białka" },
    { kind: "glukoza", name: "glukoza" },
    { kind: "mocznik", name: "mocznik" },
    { kind: "woda", name: "woda" },
    { kind: "sol", name: "sole" },
  ];

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Nefron: ${phase}. Nawodnienie: ${hyd === "duzo" ? "dużo wody" : hyd}. ${urine.amount}, ${urine.name}.`}
    >
      {/* ───── kłębuszek w kubeczku ───── */}
      <SvgPart id="klebuszek" anchor={[246, 70]}>
        <circle cx={C[0]} cy={C[1]} r={R_CAP - 3} fill={J.tube} />
        <path d={arcPath(58, 152, R_CAP)} fill="none" stroke={J.tubeEdge} strokeWidth={6} strokeLinecap="round" />
        <path d={arcPath(212, 402, R_CAP)} fill="none" stroke={J.tubeEdge} strokeWidth={6} strokeLinecap="round" />
        {/* splątane naczynia włosowate kłębka */}
        <polyline points={pointsAttr([[126, 124], ...KNOT, KNOT_EXIT])} fill="none" stroke={J.vesselEdge} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" strokeOpacity={0.85} />
        <polyline points={pointsAttr([[126, 124], ...KNOT, KNOT_EXIT])} fill="none" stroke={J.vessel} strokeWidth={19} strokeLinejoin="round" strokeLinecap="round" />
        {[30, 150, 270].map((a) => {
          const q = polar(a, 30);
          return <circle key={a} cx={q[0]} cy={q[1]} r={11} fill="none" stroke={J.vesselEdge} strokeWidth={3} strokeOpacity={0.6} />;
        })}
        {/* filtracja: strzałki z kłębka do kubeczka */}
        {[300, 345, 30, 75].map((a) => chevron(polar(a, 52), a - 90, filtering, `f${a}`))}
        {label(C[0] + 4, 44, "kłębuszek", "middle", B.text, fs, 700)}
      </SvgPart>

      {/* ───── tętniczka doprowadzająca ───── */}
      <SvgPart id="tetniczka" anchor={[22, 128]}>
        {tube(AFF, 34, J.vessel, J.vesselEdge)}
        {label(64, 24, "krew", "start", B.text, fs, 700)}
      </SvgPart>

      {/* ───── naczynie oplatające kanalik ───── */}
      <SvgPart id="naczynie" anchor={[300, 316]}>
        {tube([KNOT_EXIT, ...EFF], 28, J.vessel, J.vesselEdge)}
        {tube(CAP, 28, J.vessel, J.vesselEdge)}
        {label(298, 352, "naczynie włosowate", "middle", B.muted, fsS)}
        {label(8, 436, "← do żyły", "start", B.text, fs, 700)}
      </SvgPart>

      {/* ───── kanalik ───── */}
      <SvgPart id="kanalik" anchor={[612, 340]}>
        {tube(TUB, 36, J.tube, J.tubeEdge)}
        {label(262, 206, "kanalik", "start", B.text, fs, 700)}
        {/* odzyskiwanie: strzałki z kanalika do naczynia */}
        {[310, 410, 510].map((x) => chevron([x, 262], 0, recovering, `a${x}`))}
        {[330, 370].map((y) => chevron([575, y], 90, recovering, `b${y}`))}
        {[500, 400, 300].map((x) => chevron([x, 422], 180, recovering, `c${x}`))}
      </SvgPart>

      {/* ───── mocz ostateczny ───── */}
      <SvgPart id="mocz" anchor={[250, 532]}>
        <rect x={VIAL.x} y={VIAL.y} width={VIAL.w} height={VIAL.h} rx={12} fill="rgba(255,255,255,0.04)" />
        <rect
          x={VIAL.x + 3}
          y={VIAL.y + VIAL.h - 3 - level}
          width={VIAL.w - 6}
          height={level}
          rx={9}
          fill={urine.color}
          fillOpacity={0.55}
        />
        <path
          d={`M${VIAL.x},${VIAL.y} L${VIAL.x},${VIAL.y + VIAL.h - 12} Q${VIAL.x},${VIAL.y + VIAL.h} ${VIAL.x + 12},${VIAL.y + VIAL.h} L${VIAL.x + VIAL.w - 12},${VIAL.y + VIAL.h} Q${VIAL.x + VIAL.w},${VIAL.y + VIAL.h} ${VIAL.x + VIAL.w},${VIAL.y + VIAL.h - 12} L${VIAL.x + VIAL.w},${VIAL.y}`}
          fill="none"
          stroke={B.muted}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </SvgPart>

      {/* cząsteczki */}
      <g pointerEvents="none">{shapes}</g>

      {/* ───── legenda ───── */}
      <g pointerEvents="none">
        {legend.map((r, i) => {
          const y = 486 + i * 29;
          const on = show === "wszystko" || GROUP[r.kind] === show;
          return (
            <g key={r.kind} opacity={on ? 1 : 0.4}>
              <Shape kind={r.kind} x={20} y={y - 7} s={1.15} />
              {label(38, y, r.name, "start", B.text, fsS)}
            </g>
          );
        })}
      </g>

      {/* ───── bilans doby ───── */}
      <SvgPart id="bilans" anchor={[614, 496]}>
        {/* ciemny panel – odsunięty od kanalika (jego dolna krawędź to y ≈ 468) */}
        <rect x={284} y={484} width={350} height={168} rx={14} fill="#0e0d20" stroke={B.line} strokeWidth={1.5} />
        {label(298, 510, "w ciągu doby:", "start", B.muted, fsS)}
        {label(298, 539, "płyn wstępny 150–180 l", "start", B.text, fs)}
        {label(298, 567, "wraca ok. 99% wody", "start", B.text, fs)}
        {label(298, 597, urine.amount, "start", B.text, fs, 700)}
        <rect x={298} y={610} width={22} height={22} rx={5} fill={urine.color} fillOpacity={0.85} />
        {label(328, 628, urine.name, "start", B.text, fs)}
      </SvgPart>

      {/* ───── przycisk przebiegu i nazwa etapu ───── */}
      <RunButton
        x={btn.x}
        y={btn.y}
        w={btn.w}
        h={btn.h}
        fs={26 * k}
        label={runLabel(run, "Przepuść krew")}
        icon={run.playing ? "pause" : "play"}
        active={run.playing}
        on={run.toggle}
      />
      {label(btn.x + btn.w / 2, btn.y + btn.h + 34, phase, "middle", mix(B.muted, B.text, 0.5), fsS)}
    </SvgStage>
  );
}
