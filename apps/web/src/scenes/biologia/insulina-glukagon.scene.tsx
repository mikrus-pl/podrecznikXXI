/**
 * Insulina i glukagon – pętla regulacji glukozy (2D, SVG). Krew krąży w pętli przez jelito cienkie,
 * wątrobę, mięśnie i trzustkę (z jelita krew płynie najpierw do wątroby). Żółte romby to glukoza we krwi,
 * fioletowe kropki – insulina, różowe – glukagon (im więcej znaczków, tym większe stężenie). Wątroba i mięśnie
 * mają magazyn glikogenu (sześciokąty), mięśnie – „drzwi” dla glukozy, które otwiera insulina (albo praca
 * mięśni). Pod spodem wykres stężenia glukozy w ciągu 4 godzin z pasmem normy na czczo 70–99 mg/dl.
 * Przyciski „Posiłek / Głód / Trening” uruchamiają przebieg (ten sam przycisk go zatrzymuje i wznawia).
 * Tryb „insulinooporność”: komórki słabo reagują na insulinę („zardzewiały zamek”), trzustka wydziela jej
 * dużo więcej, a glukoza po posiłku rośnie wyżej i dłużej wraca do normy; przerywana linia – zdrowa osoba.
 *
 * Model (minuty, deterministyczny, liczony z góry): glukoza = dopływ z jelita + uwalnianie z wątroby
 * (∝ glukagon) − zużycie mózgu − pobieranie przez mięśnie (∝ insulina × wrażliwość) − magazynowanie
 * w wątrobie (∝ insulina × wrażliwość) − praca mięśni. Insulina rośnie, gdy glukozy przybywa, glukagon,
 * gdy jej ubywa (sprzężenie zwrotne ujemne, opóźnienie ok. 12 min). Krzywe są umowne – z lekcji pochodzi
 * tylko pasmo 70–99 mg/dl i kierunki zmian; wartości szczytowe nie są podpisane liczbami.
 *
 * Elementy (id → YAML `parts`): "jelito", "watroba", "miesnie", "trzustka", "krew", "hormony", "wykres".
 * Stan (`controls` / `state` / `params`):
 *   tryb       ("zdrowa")   – "zdrowa" | "insulinoopornosc",
 *   zdarzenie  ("posilek")  – "posilek" | "glod" | "trening": przebieg pokazany w kroku,
 *   od, do     (0, 240)     – odcinek przebiegu (minuty) odtwarzany w kroku przewodnika.
 * Przyciski w scenie zmieniają zdarzenie tylko lokalnie (zmiana kroku wraca do zdarzenia z kroku).
 */
import { useMemo, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { J, RunButton, at, mkPath, pointsAttr, useSegmentRun, useStageK, type Pt } from "./nefron-wspolne";

const W = 640;
const H = 660;
const T_END = 240;

type Ev = "posilek" | "glod" | "trening";
type Mode = "zdrowa" | "ir";
const EVENTS: { id: Ev; name: string }[] = [
  { id: "posilek", name: "Posiłek" },
  { id: "glod", name: "Głód" },
  { id: "trening", name: "Trening" },
];

/* ───── model ───── */
const MODES: Record<Mode, { S: number; SL: number; kI: number }> = {
  zdrowa: { S: 1, SL: 1, kI: 1 },
  ir: { S: 0.18, SL: 0.25, kI: 1.7 },
};
const R0 = 0.9; // dopływ z poprzedniego posiłku, który w czasie głodu ustaje
const gutMeal = (t: number) => (t < 0 ? 0 : ((190 * t) / (24 * 24)) * Math.exp(-t / 24));
/** trening: od 10. do 70. minuty, z łagodnym początkiem i końcem */
function exercise(t: number) {
  if (t < 10 || t > 70) return 0;
  return 1.3 * Math.min(1, (t - 10) / 8, (70 - t) / 8);
}

interface Sample {
  G: number; // glukoza, mg/dl
  I: number; // insulina (1 ≈ spoczynek)
  A: number; // glukagon (1 ≈ spoczynek)
  Lg: number; // glikogen w wątrobie 0–1
  Mg: number; // glikogen w mięśniach 0–1
  gut: number; // wchłanianie z jelita
  store: number; // magazynowanie w wątrobie
  rel: number; // uwalnianie z wątroby
  musc: number; // pobieranie przez mięśnie (insulina)
  ex: number; // zużycie przez pracujące mięśnie
}
interface State {
  G: number;
  I: number;
  A: number;
}

function rates(s: State, t: number, ev: Ev | "none", m: (typeof MODES)[Mode]) {
  const gut = (ev !== "glod" ? R0 : 0) + (ev === "posilek" ? gutMeal(t) : 0);
  const ex = ev === "trening" ? exercise(t) : 0;
  const musc = 0.35 * m.S * s.I * (s.G / 85);
  const store = 0.35 * m.SL * s.I * (s.G / 85);
  const rel = 0.9 * s.A;
  const It = 0.4 + (m.kI * Math.max(0, s.G - 78)) / 12;
  const At = 0.3 + Math.max(0, 92 - s.G) / 9;
  return { gut, ex, musc, store, rel, dG: gut + rel - 0.9 - musc - store - ex, dI: (It - s.I) / 12, dA: (At - s.A) / 12 };
}

const cache = new Map<string, Sample[]>();
function simulate(ev: Ev, mode: Mode): Sample[] {
  const key = `${ev}|${mode}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const m = MODES[mode];
  const dt = 0.25;
  let s: State = { G: 85, I: 1, A: 1 };
  for (let i = 0; i < 4000; i++) {
    const r = rates(s, -1, "none", m);
    s = { G: s.G + r.dG * dt, I: s.I + r.dI * dt, A: s.A + r.dA * dt };
  }
  const r0 = rates(s, -1, "none", m);
  let Lg = 0.5;
  let Mg = 0.5;
  const out: Sample[] = [];
  for (let n = 0; n <= T_END / dt; n++) {
    const t = n * dt;
    const r = rates(s, t, ev, m);
    if (n % 4 === 0) out.push({ G: s.G, I: s.I, A: s.A, Lg, Mg, gut: r.gut, store: r.store, rel: r.rel, musc: r.musc, ex: r.ex });
    // glikogen: zmiana względem stanu spoczynku (magazynowanie − uwalnianie)
    Lg = clamp(Lg + 0.0025 * (r.store - r0.store - (r.rel - r0.rel)) * dt, 0.08, 1);
    Mg = clamp(Mg + 0.004 * ((r.musc - r0.musc) * 0.5 - r.ex * 0.7) * dt, 0.08, 1);
    s = { G: s.G + r.dG * dt, I: s.I + r.dI * dt, A: s.A + r.dA * dt };
  }
  cache.set(key, out);
  return out;
}
function sampleAt(tr: Sample[], t: number): Sample {
  const i = clamp(Math.floor(t), 0, tr.length - 1);
  const j = Math.min(tr.length - 1, i + 1);
  const u = clamp(t - i, 0, 1);
  const a = tr[i]!;
  const b = tr[j]!;
  const l = (x: number, y: number) => x + (y - x) * u;
  return { G: l(a.G, b.G), I: l(a.I, b.I), A: l(a.A, b.A), Lg: l(a.Lg, b.Lg), Mg: l(a.Mg, b.Mg), gut: l(a.gut, b.gut), store: l(a.store, b.store), rel: l(a.rel, b.rel), musc: l(a.musc, b.musc), ex: l(a.ex, b.ex) };
}

/* ───── układ ───── */
const BOX_W = 220;
const BOX_H = 96;
const BOX = {
  watroba: { x: 12, y: 8 },
  miesnie: { x: 408, y: 8 },
  jelito: { x: 12, y: 236 },
  trzustka: { x: 408, y: 236 },
};
// pętla krwi zgodnie z ruchem wskazówek zegara: jelito → wątroba → mięśnie → trzustka → jelito
const RING = mkPath([
  [122, 284],
  [122, 56],
  [518, 56],
  [518, 284],
  [122, 284],
]);
const GRAPH = { x: 16, y: 430, w: 608, h: 224, x0: 76, x1: 610, top: 470, bottom: 618, vmin: 60, vmax: 170 };
const GX = (m: number) => GRAPH.x0 + (m / T_END) * (GRAPH.x1 - GRAPH.x0);
const GY = (v: number) => GRAPH.bottom - ((clamp(v, GRAPH.vmin, GRAPH.vmax) - GRAPH.vmin) / (GRAPH.vmax - GRAPH.vmin)) * (GRAPH.bottom - GRAPH.top);

/** kolejność „bitowo odwrócona” – kolejne widoczne znaczki rozkładają się równo po pętli */
function spreadOrder(n: number) {
  const bits = Math.ceil(Math.log2(n));
  const out: number[] = [];
  for (let i = 0; i < 1 << bits; i++) {
    let r = 0;
    for (let b = 0; b < bits; b++) if (i & (1 << b)) r |= 1 << (bits - 1 - b);
    if (r < n) out.push(r);
  }
  return out;
}
const ORDER48 = spreadOrder(48);
const ORDER32 = spreadOrder(32);
const ORDER16 = spreadOrder(16);

function hexPath(x: number, y: number, r: number) {
  let d = "";
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    d += `${i ? "L" : "M"}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}
const diamond = (x: number, y: number, r: number, color: string, key?: string | number, opacity = 1) => (
  <rect key={key} x={x - r} y={y - r} width={2 * r} height={2 * r} transform={`rotate(45 ${x} ${y})`} fill={color} opacity={opacity} />
);

export default function InsulinaGlukagon() {
  const scene = useScene();
  const mode: Mode = useSceneValue<string>("tryb", "zdrowa") === "insulinoopornosc" ? "ir" : "zdrowa";
  const rawEv = useSceneValue<string>("zdarzenie", "posilek");
  const stepEv: Ev = rawEv === "glod" || rawEv === "trening" ? rawEv : "posilek";
  const od = clamp(Number(useSceneValue<number>("od", 0)), 0, T_END);
  const doo = clamp(Number(useSceneValue<number>("do", T_END)), od, T_END);
  const motion = scene.motion > 0;
  const { ref, k } = useStageK<SVGSVGElement>(W, H);

  // przycisk w scenie wybiera inne zdarzenie tylko do zmiany kroku
  const baseKey = `${scene.step}|${stepEv}|${od}|${doo}`;
  const [pick, setPick] = useState<{ key: string; ev: Ev; n: number } | null>(null);
  const local = pick && pick.key === baseKey ? pick : null;
  const ev = local ? local.ev : stepEv;
  const from = local ? 0 : od;
  const to = local ? T_END : doo;
  // „Odkrywaj”: od razu cały przebieg (pełna krzywa); przycisk zdarzenia odtwarza go od nowa
  const run = useSegmentRun({ from, to, rate: 16, runKey: `${baseKey}|${local ? `${local.ev}${local.n}` : ""}`, motion, startAtEnd: scene.step < 0 && !local });
  const t = run.t;

  const tr = useMemo(() => simulate(ev, mode), [ev, mode]);
  const ref0 = useMemo(() => (mode === "ir" ? simulate(ev, "zdrowa") : null), [ev, mode]);
  const s = sampleAt(tr, t);
  const base = tr[0]!;

  const fs = 25 * k;
  const fsS = 24 * k;
  const text = (x: number, y: number, str: string, anchor: "start" | "middle" | "end" = "start", color: string = B.muted, size = fs, weight = 400) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {str}
    </text>
  );

  /* ───── znaczki płynące z krwią ───── */
  const phase = t * 0.016;
  const flow: ReactElement[] = [];
  const nG = clamp(Math.round((s.G - 40) / 3.2), 0, 48);
  for (let i = 0; i < nG; i++) {
    const slot = ORDER48[i]!;
    const [x, y] = at(RING, (slot / 48 + phase) % 1);
    flow.push(diamond(x, y, 7, J.glucose, `g${i}`));
  }
  const nI = clamp(Math.round(s.I * 3), 0, 32);
  for (let i = 0; i < nI; i++) {
    const slot = ORDER32[i]!;
    const [x, y] = at(RING, (slot / 32 + 0.5 / 32 + phase) % 1);
    flow.push(<circle key={`i${i}`} cx={x + 6} cy={y + 6} r={5} fill={J.insulin} />);
  }
  const nA = clamp(Math.round(s.A * 4.5), 0, 16);
  for (let i = 0; i < nA; i++) {
    const slot = ORDER16[i]!;
    const [x, y] = at(RING, (slot / 16 + 0.25 / 16 + phase) % 1);
    flow.push(<circle key={`a${i}`} cx={x - 6} cy={y - 6} r={5} fill={J.glucagon} />);
  }

  /* ───── stan narządów ───── */
  const ir = mode === "ir";
  const liverNet = s.store - base.store - (s.rel - base.rel);
  const liverStatus = liverNet > 0.12 ? "robi glikogen" : liverNet < -0.12 ? "oddaje glukozę" : "równowaga";
  // drzwi otwiera insulina (przy insulinooporności tylko trochę, nawet przy dużej ilości insuliny) albo praca mięśni
  const muscleOpen = clamp(Math.max(Math.min(1, (s.I - 0.6) / 2.4) * (0.25 + 0.75 * MODES[mode].S), s.ex / 1.1), 0, 1);
  const muscleStatus = s.ex > 0.2 ? "pracują" : ir && s.I > 3 ? "słabo reagują" : s.musc - base.musc > 0.15 ? "biorą glukozę" : "równowaga";
  const gutStatus = s.gut - R0 > 0.25 ? "glukoza → krew" : ev === "glod" ? "pusto" : "równowaga";
  const pancStatus = s.I > 5 ? "dużo insuliny" : s.I > base.I + 0.4 ? "insulina ↑" : s.A > base.A + 0.25 ? "glukagon ↑" : "równowaga";
  const feedback = s.G > base.G + 6 ? "glukoza ↑ → insulina ↑" : s.G < base.G - 4 ? "glukoza ↓ → glukagon ↑" : "glukoza w równowadze";
  const status = s.G > 99.5 ? "ponad normą" : s.G < 69.5 ? "poniżej normy" : "w normie";

  const box = (id: keyof typeof BOX, name: string, st: string, anchor: Pt, content: ReactElement) => {
    const b = BOX[id];
    return (
      <SvgPart id={id} anchor={anchor}>
        <rect x={b.x} y={b.y} width={BOX_W} height={BOX_H} rx={16} fill="#121126" stroke={B.line} strokeWidth={1.5} />
        {text(b.x + 14, b.y + 28, name, "start", B.text, fs, 700)}
        {text(b.x + 14, b.y + 54, st, "start", st === "równowaga" ? B.dim : B.muted, fsS)}
        {content}
      </SvgPart>
    );
  };
  const glycogen = (x: number, y: number, level: number, n: number) => {
    const full = Math.round(level * n);
    return Array.from({ length: n }, (_, i) => (
      <path key={i} d={hexPath(x + i * 19.5, y, 8.5)} fill={i < full ? J.glucose : "none"} fillOpacity={0.55} stroke={J.glucose} strokeOpacity={i < full ? 0.9 : 0.3} strokeWidth={1.5} />
    ));
  };

  // jelito: pofalowana rurka, z której glukoza wchodzi do krwi
  const jb = BOX.jelito;
  const wave = Array.from({ length: 9 }, (_, i) => [jb.x + 20 + i * 22, jb.y + 82 + (i % 2 ? -5 : 5)] as Pt);
  // wchłonięta glukoza płynie nad jelitem w stronę krwi (romby przesuwają się w prawo)
  const nGut = clamp(Math.round((s.gut - R0) * 2.4), 0, 7);
  const gutDots = Array.from({ length: nGut }, (_, i) => {
    const u = (i / 7 + phase * 4) % 1;
    return diamond(jb.x + 24 + u * 176, jb.y + 68, 5.5, J.glucose, i, 0.5 + 0.5 * Math.sin(Math.PI * u));
  });

  // mięśnie: drzwi dla glukozy (rozchylają się) i – przy insulinooporności – „zardzewiały zamek”
  const mb = BOX.miesnie;
  const dx = mb.x + 186;
  const dy = mb.y + 24;
  const gap = 3 + 14 * muscleOpen;

  // trzustka: wysepki – komórki wydzielające insulinę (fioletowe) i glukagon (różowe)
  const pb = BOX.trzustka;
  const iGlow = clamp((s.I - 0.4) / 4, 0.12, 1);
  const aGlow = clamp((s.A - 0.3) / 1.6, 0.12, 1);

  // wykres
  const upto = Math.floor(t);
  const curve = (arr: Sample[], end: number) =>
    arr
      .slice(0, end + 1)
      .map((p, i) => `${i ? "L" : "M"}${GX(i).toFixed(1)},${GY(p.G).toFixed(1)}`)
      .join(" ") + (end < T_END ? ` L${GX(t).toFixed(1)},${GY(s.G).toFixed(1)}` : "");

  const barX = 150;
  const barW = 340;
  const bar = (y: number, v: number, max: number, basal: number, color: string, name: string) => (
    <g>
      {text(barX, y - 8, name, "start", color, fsS, 700)}
      <rect x={barX} y={y} width={barW} height={14} rx={7} fill="rgba(255,255,255,0.07)" />
      <rect x={barX} y={y} width={Math.max(6, (clamp(v, 0, max) / max) * barW)} height={14} rx={7} fill={color} opacity={0.9} />
      <line x1={barX + (basal / max) * barW} x2={barX + (basal / max) * barW} y1={y - 4} y2={y + 18} stroke={B.text} strokeWidth={2} />
    </g>
  );

  const label = (e: Ev, name: string) => (e !== ev ? name : run.playing ? "Pauza" : !run.atStart && !run.done ? "Dalej" : name);
  const press = (e: Ev) => {
    // krok bez odcinka (od = do) – przycisk odtwarza całe 4 godziny
    if (e === ev && to > from) run.toggle();
    else setPick({ key: baseKey, ev: e, n: (pick?.n ?? 0) + 1 });
  };

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Regulacja glukozy, ${ir ? "insulinooporność" : "zdrowa osoba"}. Zdarzenie: ${EVENTS.find((x) => x.id === ev)!.name}. Minuta ${Math.round(t)}: glukoza ${status}, ${feedback}.`}
    >
      {/* ───── pętla krwi ───── */}
      <SvgPart id="krew" anchor={[250, 30]}>
        <polyline points={pointsAttr(RING.pts)} fill="none" stroke={J.vesselEdge} strokeWidth={32} strokeLinejoin="round" strokeOpacity={0.8} />
        <polyline points={pointsAttr(RING.pts)} fill="none" stroke={J.vessel} strokeWidth={27} strokeLinejoin="round" />
        {(
          [
            [[122, 170], -90],
            [[320, 56], 0],
            [[518, 170], 90],
            [[320, 284], 180],
          ] as [Pt, number][]
        ).map(([q, a], i) => (
          <path key={i} d="M-6,-8 L5,0 L-6,8" transform={`translate(${q[0]} ${q[1]}) rotate(${a})`} fill="none" stroke={B.muted} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        ))}
        {text(320, 30, "krew", "middle", B.muted, fsS)}
      </SvgPart>
      <g pointerEvents="none">{flow}</g>

      {/* ───── narządy ───── */}
      {box(
        "watroba",
        "wątroba",
        liverStatus,
        [BOX.watroba.x + BOX_W - 18, BOX.watroba.y + 22],
        <g>
          {glycogen(BOX.watroba.x + 24, BOX.watroba.y + 77, s.Lg, 10)}
          {ir && <circle cx={BOX.watroba.x + 200} cy={BOX.watroba.y + 48} r={9} fill="none" stroke={J.rust} strokeWidth={3} />}
        </g>,
      )}
      {box(
        "miesnie",
        "mięśnie",
        muscleStatus,
        [mb.x + 150, mb.y + 28],
        <g>
          {glycogen(mb.x + 24, mb.y + 77, s.Mg, 10)}
          {/* drzwi dla glukozy w błonie komórki mięśniowej */}
          <line x1={dx} x2={dx} y1={dy - 16} y2={dy - gap / 2} stroke={B.text} strokeWidth={4} strokeLinecap="round" />
          <line x1={dx} x2={dx} y1={dy + gap / 2} y2={dy + 16} stroke={B.text} strokeWidth={4} strokeLinecap="round" />
          {muscleOpen > 0.35 && diamond(dx - 12, dy, 5, J.glucose)}
          {ir && <circle cx={dx + 14} cy={dy} r={8} fill="none" stroke={J.rust} strokeWidth={3} />}
        </g>,
      )}
      {box(
        "jelito",
        "jelito cienkie",
        gutStatus,
        [jb.x + BOX_W - 18, jb.y + 22],
        <g>
          <polyline points={pointsAttr(wave)} fill="none" stroke="#c9858f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
          {gutDots}
        </g>,
      )}
      {box(
        "trzustka",
        "trzustka",
        pancStatus,
        [pb.x + 186, pb.y + 28],
        <g>
          {[0, 1, 2].map((i) => (
            <circle key={`b${i}`} cx={pb.x + 150 + i * 22} cy={pb.y + 76} r={8} fill={J.insulin} opacity={iGlow} />
          ))}
          {[0, 1].map((i) => (
            <circle key={`c${i}`} cx={pb.x + 161 + i * 22} cy={pb.y + 57} r={8} fill={J.glucagon} opacity={aGlow} />
          ))}
        </g>,
      )}

      {/* ───── hormony we krwi ───── */}
      <SvgPart id="hormony" anchor={[516, 140]}>
        {bar(128, s.I, 10, base.I, J.insulin, "insulina")}
        {bar(174, s.A, 3, base.A, J.glucagon, "glukagon")}
        {text(320, 222, feedback, "middle", B.text, fsS, 700)}
      </SvgPart>

      {/* ───── przyciski zdarzeń ───── */}
      {EVENTS.map((e, i) => (
        <RunButton
          key={e.id}
          x={12 + i * 210}
          y={344}
          w={196}
          h={76}
          fs={25 * k}
          label={label(e.id, e.name)}
          icon={e.id === ev && run.playing ? "pause" : "play"}
          active={e.id === ev}
          muted={e.id !== ev}
          on={() => press(e.id)}
        />
      ))}

      {/* ───── wykres glukozy ───── */}
      <SvgPart id="wykres" anchor={[GRAPH.x + GRAPH.w - 22, GRAPH.y + 22]}>
        <rect x={GRAPH.x} y={GRAPH.y} width={GRAPH.w} height={GRAPH.h} rx={14} fill={B.panel} stroke={B.line} />
        {text(GRAPH.x + 12, GRAPH.y + 28, "glukoza we krwi (mg/dl)", "start", B.muted, fsS)}
        {text(GRAPH.x + GRAPH.w - 46, GRAPH.y + 28, status, "end", status === "w normie" ? B.text : J.glucose, fsS, 700)}
        <rect x={GRAPH.x0} y={GY(99)} width={GRAPH.x1 - GRAPH.x0} height={GY(70) - GY(99)} fill="rgba(200,242,87,0.1)" />
        <line x1={GRAPH.x0} x2={GRAPH.x1} y1={GY(99)} y2={GY(99)} stroke={B.accent} strokeOpacity={0.35} strokeDasharray="4 4" />
        <line x1={GRAPH.x0} x2={GRAPH.x1} y1={GY(70)} y2={GY(70)} stroke={B.accent} strokeOpacity={0.35} strokeDasharray="4 4" />
        {text(GRAPH.x0 - 8, GY(99) + 6, "99", "end", B.muted, 20 * k)}
        {text(GRAPH.x0 - 8, GY(70) + 8, "70", "end", B.muted, 20 * k)}
        {ev === "trening" && <rect x={GX(10)} y={GRAPH.top} width={GX(70) - GX(10)} height={GRAPH.bottom - GRAPH.top} fill="rgba(255,255,255,0.05)" />}
        {ev === "trening" && text((GX(10) + GX(70)) / 2, GRAPH.top + 16, "trening", "middle", B.dim, 19 * k)}
        {ev === "posilek" && text(GX(0) + 4, GRAPH.top + 16, "posiłek", "start", B.dim, 19 * k)}
        <line x1={GRAPH.x0} x2={GRAPH.x1} y1={GRAPH.bottom} y2={GRAPH.bottom} stroke={B.line} />
        {[0, 60, 120, 180, 240].map((m) => (
          <g key={m}>
            <line x1={GX(m)} x2={GX(m)} y1={GRAPH.bottom} y2={GRAPH.bottom + 6} stroke={B.muted} strokeOpacity={0.6} />
            {text(GX(m), GRAPH.bottom + 26, m === 0 ? "0" : `${m / 60} h`, "middle", B.muted, 20 * k)}
          </g>
        ))}
        {ref0 && <path d={curve(ref0, T_END)} fill="none" stroke={B.muted} strokeWidth={2} strokeDasharray="6 5" opacity={0.7} />}
        <path d={curve(tr, upto)} fill="none" stroke={J.glucose} strokeWidth={3.5} strokeLinejoin="round" />
        <line x1={GX(t)} x2={GX(t)} y1={GRAPH.top - 4} y2={GRAPH.bottom} stroke={B.text} strokeOpacity={0.25} />
        <circle cx={GX(t)} cy={GY(s.G)} r={6} fill={J.glucose} stroke="#0d0c18" strokeWidth={2} />
        {ref0 && (
          <g>
            <line x1={GRAPH.x1 - 168 * k - 34} x2={GRAPH.x1 - 168 * k - 8} y1={GRAPH.top + 10} y2={GRAPH.top + 10} stroke={B.muted} strokeWidth={2} strokeDasharray="6 5" />
            {text(GRAPH.x1 - 4, GRAPH.top + 16, "zdrowa osoba", "end", B.muted, 19 * k)}
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}

