/**
 * Transport we krwi i limfie (2D, SVG). Schemat dwóch obiegów: serce jako podwójna pompa (widok od przodu –
 * prawa połowa serca jest po lewej stronie rysunku), u góry płuca z pęcherzykami, na dole tkanki ciała
 * z dwiema sieciami naczyń włosowatych: mięśnie i jelito cienkie. Po lewej osobna, jednokierunkowa droga
 * limfy (zastawki, węzeł chłonny), która uchodzi do dużej żyły przy sercu.
 * Ładunki oznaczone kolorem: erytrocyty z tlenem (jaskrawoczerwone) i bez tlenu (ciemne), CO₂ jako jony HCO₃⁻
 * w osoczu (fioletowe kropki), glukoza w osoczu (żółte romby), tłuszcze w limfie (kremowe kropelki).
 * Suwak wysiłku przyspiesza tętno, oddech i przepływ; mięśnie zabierają więcej tlenu.
 * Animacja przepływu biegnie tylko przy `odtwarzaj` albo przez kilka sekund po zmianie ustawień.
 *
 * Elementy (id → YAML `parts`): "pluca", "prawa-polowa", "lewa-polowa", "obieg-plucny",
 *   "obieg-ustrojowy", "miesnie", "jelito", "limfa", "wezel", "odczyty".
 * Stan (`controls` / `state` / `params`):
 *   wysilek   (0)          – wysiłek fizyczny w procentach (0–100),
 *   ladunek   ("wszystko") – "wszystko" | "tlen" | "co2" | "glukoza" | "limfa": który ładunek pokazać,
 *   odtwarzaj (false)      – ciągła animacja przepływu.
 * Wartości: tętno 70 → 180 /min, oddechy 14 → 45 /min, przepływ krwi ok. 5 → 19 l/min (typowe dla
 * młodej, zdrowej osoby; lekcja ich nie podaje). Udziały ładunków – z tabeli w lekcji.
 */
import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useStageAspect } from "./svg-wspolne";

type Pt = [number, number];
type Load = "wszystko" | "tlen" | "co2" | "glukoza" | "limfa";

const C_OX = "#e8707a"; // krew utlenowana, erytrocyt z tlenem
const C_DEOX = "#7d93e0"; // krew odtlenowana (umownie niebieska)
const C_RBC_EMPTY = "#6f3448"; // erytrocyt, który oddał tlen
const C_HCO3 = B.violet;
const C_GLU = B.sun;
const C_FAT = "#f3e7c4";
const C_LYMPH = B.mint;

/* ───── ścieżki ───── */
interface Path {
  pts: Pt[];
  L: number[];
  total: number;
}
function path(pts: Pt[]): Path {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
function at(p: Path, f: number): Pt {
  const d = (((f % 1) + 1) % 1) * p.total;
  for (let i = 1; i < p.pts.length; i++) {
    if (d <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = clamp((d - p.L[i - 1]!) / seg, 0, 1);
      const a = p.pts[i - 1]!;
      const b = p.pts[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return p.pts[0]!;
}
/** ułamek długości ścieżki w połowie odcinka i → i+1 */
const mid = (p: Path, i: number) => (p.L[i]! + p.L[i + 1]!) / 2 / p.total;
const pts = (a: Pt[]) => a.map((q) => q.join(",")).join(" ");

// obieg płucny: prawa komora → pień płucny → naczynia włosowate płuc → żyły płucne → lewy przedsionek → lewa komora
const PP = path([
  [430, 305],
  [470, 280],
  [470, 165],
  [380, 165],
  [380, 86],
  [580, 86],
  [580, 170],
  [530, 170],
  [530, 240],
  [530, 300],
]);
const PP_LUNG = mid(PP, 4);
// obieg ustrojowy przez mięśnie i przez jelito: lewa komora → aorta → naczynia włosowate → żyły główne → prawy przedsionek → prawa komora
const sys = (laneY: number) =>
  path([
    [530, 300],
    [580, 305],
    [740, 305],
    [740, laneY],
    [720, laneY],
    [380, laneY],
    [340, laneY],
    [340, 465],
    [290, 465],
    [290, 245],
    [380, 245],
    [418, 245],
    [430, 305],
  ]);
const SA = sys(430);
const SB = sys(505);
const SA_CAP = mid(SA, 4);
const SB_CAP = mid(SB, 4);
// limfa: z mięśni (przez sieć jelita – w ciele leżą obok siebie) i z jelita → węzeł → duża żyła przy sercu
const LM = path([
  [610, 448],
  [610, 540],
  [400, 540],
  [400, 576],
  [240, 576],
  [240, 300],
  [290, 300],
]);
const LI = path([
  [680, 518],
  [680, 540],
  [400, 540],
  [400, 576],
  [240, 576],
  [240, 300],
  [290, 300],
]);
const NODE: Pt = [240, 430];

/** wartości fizjologiczne dla wysiłku w procentach */
function physiology(w: number) {
  const hr = Math.round(70 + 1.1 * w);
  const rr = Math.round(14 + 0.31 * w);
  const k = (hr / 70) * (1 + 0.5 * (w / 100)); // przepływ względem spoczynku (tętno × objętość wyrzutowa)
  return { hr, rr, k, flow: Math.round(5 * k) };
}

export default function TransportWeKrwi() {
  const scene = useScene();
  const w = clamp(Number(useSceneValue<number>("wysilek", 0)), 0, 100);
  const raw = useSceneValue<string>("ladunek", "wszystko");
  const load: Load = (["wszystko", "tlen", "co2", "glukoza", "limfa"] as const).includes(raw as Load) ? (raw as Load) : "wszystko";
  const play = !!useSceneValue("odtwarzaj", false);
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;
  const anim = scene.motion > 0;
  const P = physiology(w);

  // czas modelu (s) i czas przepływu (przebyta droga w jednostkach rysunku); biegną tylko w czasie animacji
  const clock = useRef({ t: 0, blood: 0, lymph: 0 });
  const [, force] = useState(0);
  const [burst, setBurst] = useState(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setBurst((n) => n + 1);
  }, [w, load]);

  const rates = useRef(P);
  rates.current = P;
  const wRef = useRef(w);
  wRef.current = w;

  useEffect(() => {
    if (!anim) return;
    if (!play && burst === 0) return;
    let raf = 0;
    let last = performance.now();
    let lastDraw = 0;
    const started = last;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const c = clock.current;
      c.t += dt;
      c.blood += dt * 55 * rates.current.k;
      c.lymph += dt * 14 * (0.4 + 1.2 * (wRef.current / 100));
      if (now - lastDraw > 33) {
        lastDraw = now;
        force((n) => (n + 1) % 1_000_000);
      }
      if (play || now - started < 5000) raf = requestAnimationFrame(loop);
      else force((n) => (n + 1) % 1_000_000);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [anim, play, burst]);

  const c = clock.current;
  const beat = anim ? Math.max(0, Math.sin(c.t * Math.PI * 2 * (P.hr / 60))) ** 3 : 0;
  const breath = anim ? Math.sin(c.t * Math.PI * 2 * (P.rr / 60)) : 0;
  const depth = 0.08 + 0.14 * (w / 100);

  /* ───── cząstki ───── */
  const show = (kind: Load) => load === "wszystko" || load === kind;
  const venousRbc = mix(C_OX, C_RBC_EMPTY, 0.3 + 0.7 * (w / 100)); // w spoczynku krew żylna oddała ok. 1/4 tlenu, w biegu – większość
  const gutRbc = mix(C_OX, C_RBC_EMPTY, 0.3);

  const particles = useMemo(() => {
    const list: { p: Path; n: number; key: string }[] = [
      { p: PP, n: 12, key: "pp" },
      { p: SA, n: 16, key: "sa" },
      { p: SB, n: 14, key: "sb" },
    ];
    return list;
  }, []);

  const rbcs: ReactElement[] = [];
  const plasma: ReactElement[] = [];
  for (const { p, n, key } of particles) {
    for (let i = 0; i < n; i++) {
      const f = (i / n + c.blood / p.total) % 1;
      const [x, y] = at(p, f);
      // erytrocyt: z tlenem po płucach, bez (części) tlenu po naczyniach włosowatych tkanek
      let col = C_OX;
      if (p === PP) col = f < PP_LUNG ? venousRbc : C_OX;
      else if (p === SA) col = f < SA_CAP ? C_OX : venousRbc;
      else col = f < SB_CAP ? C_OX : gutRbc;
      rbcs.push(
        <ellipse key={`${key}${i}`} cx={x} cy={y} rx={7} ry={5} fill={col} opacity={show("tlen") ? 1 : 0.35} stroke="rgba(0,0,0,0.35)" strokeWidth={1} />,
      );
      // osocze: przesunięte o pół odstępu
      const g = (f + 0.5 / n) % 1;
      const [px, py] = at(p, g);
      const afterCap = p === PP ? g < PP_LUNG : p === SA ? g > SA_CAP : g > SB_CAP;
      if (show("co2") && afterCap && i % 2 === 0) plasma.push(<circle key={`c${key}${i}`} cx={px} cy={py} r={4} fill={C_HCO3} />);
      const glu = p === PP ? true : p === SA ? g < SA_CAP : g > SB_CAP;
      if (show("glukoza") && glu && i % 2 === 1) plasma.push(<rect key={`g${key}${i}`} x={px - 4} y={py - 4} width={8} height={8} transform={`rotate(45 ${px} ${py})`} fill={C_GLU} />);
    }
  }
  const lymphDots: ReactElement[] = [];
  if (show("limfa")) {
    const n = 9;
    for (let i = 0; i < n; i++) {
      const f1 = (i / n + c.lymph / LI.total) % 1;
      const [x1, y1] = at(LI, f1);
      lymphDots.push(<circle key={`f${i}`} cx={x1} cy={y1} r={5} fill={C_FAT} stroke="rgba(0,0,0,0.3)" />);
      if (i % 2 === 0) {
        const f2 = (i / n + 0.05 + c.lymph / LM.total) % 1;
        const [x2, y2] = at(LM, f2);
        lymphDots.push(<circle key={`m${i}`} cx={x2} cy={y2} r={3.5} fill={C_LYMPH} />);
      }
    }
  }

  /* ───── układ ───── */
  const fs = wide ? 16 : 26;
  const fsS = wide ? 14 : 24;
  const L = wide ? { vb: "190 0 800 600", lx: 810, ly: 36 } : { vb: "190 0 620 768", lx: 205, ly: 616 };

  const text = (x: number, y: number, s: string, anchor: "start" | "middle" | "end" = "middle", color: string = B.muted, size = fs, weight = 400) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {s}
    </text>
  );
  const tube = (a: Pt[], color: string, width = 13, key?: string) => (
    <g key={key}>
      <polyline points={pts(a)} fill="none" stroke={color} strokeOpacity={0.22} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={pts(a)} fill="none" stroke={color} strokeOpacity={0.55} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
  /** grot kierunku przepływu w punkcie q, skierowany wzdłuż (dx, dy) */
  const chevron = (q: Pt, d: Pt, color: string, key: string) => {
    const a = Math.atan2(d[1], d[0]) * (180 / Math.PI);
    return <path key={key} d="M-6,-7 L4,0 L-6,7" transform={`translate(${q[0]} ${q[1]}) rotate(${a})`} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />;
  };
  const chamber = (x: number, y: number, wd: number, h: number, name: string, wall: number, col: string) => (
    <g>
      <rect x={x} y={y} width={wd} height={h} rx={14} fill={col} fillOpacity={0.16} stroke={col} strokeOpacity={0.75} strokeWidth={wall} />
      {text(x + wd / 2, y + h / 2 + fs * 0.35, name, "middle", B.text, fs, 700)}
    </g>
  );

  const legendRows: { c: string; shape: "rbc" | "dot" | "dia" | "fat" | "lym"; a: string; b: string; kind: Load }[] = [
    { c: C_OX, shape: "rbc", a: "O₂ w erytrocytach", b: "ok. 98% – z hemoglobiną", kind: "tlen" },
    { c: C_HCO3, shape: "dot", a: "CO₂ jako HCO₃⁻", b: "ok. 70% – w osoczu", kind: "co2" },
    { c: C_GLU, shape: "dia", a: "glukoza", b: "rozpuszczona w osoczu", kind: "glukoza" },
    { c: C_FAT, shape: "fat", a: "tłuszcze", b: "najpierw w limfie", kind: "limfa" },
  ];
  const swatch = (r: (typeof legendRows)[number], x: number, y: number) =>
    r.shape === "rbc" ? (
      <ellipse cx={x} cy={y} rx={9} ry={6.5} fill={r.c} />
    ) : r.shape === "dot" ? (
      <circle cx={x} cy={y} r={6} fill={r.c} />
    ) : r.shape === "dia" ? (
      <rect x={x - 5.5} y={y - 5.5} width={11} height={11} transform={`rotate(45 ${x} ${y})`} fill={r.c} />
    ) : (
      <circle cx={x} cy={y} r={6.5} fill={r.c} stroke={C_LYMPH} strokeWidth={2} />
    );

  const hs = 1 + 0.035 * beat;
  const alv = 1 + depth * breath;

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Dwa obiegi krwi i limfa. Wysiłek ${Math.round(w)}%: tętno ${P.hr} na minutę, ${P.rr} oddechów na minutę, przepływ krwi ok. ${P.flow} litrów na minutę.`}
    >
      {/* ───── limfa (pod naczyniami krwionośnymi) ───── */}
      <SvgPart id="limfa" anchor={[218, 520]}>
        <polyline points={pts([[680, 518], [680, 540], [400, 540]])} fill="none" stroke={C_LYMPH} strokeOpacity={0.6} strokeWidth={3} />
        <polyline points={pts(LM.pts)} fill="none" stroke={C_LYMPH} strokeOpacity={0.25} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={pts(LM.pts)} fill="none" stroke={C_LYMPH} strokeOpacity={0.7} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {[
          [240, 520],
          [240, 360],
          [330, 576],
        ].map((q, i) => chevron(q as Pt, i < 2 ? [0, -1] : [-1, 0], C_LYMPH, `lv${i}`))}
        {text(252, 520, "limfa", "start", C_LYMPH, fs, 700)}
      </SvgPart>
      <SvgPart id="wezel" anchor={[214, 412]}>
        <ellipse cx={NODE[0]} cy={NODE[1]} rx={15} ry={20} fill={C_LYMPH} fillOpacity={0.22} stroke={C_LYMPH} strokeWidth={2} />
      </SvgPart>

      {/* ───── obieg płucny ───── */}
      <SvgPart id="obieg-plucny" anchor={[350, 140]}>
        {tube([[470, 272], [470, 165], [380, 165], [380, 120]], C_DEOX)}
        {tube([[580, 120], [580, 170], [530, 170], [530, 215]], C_OX)}
        {chevron([425, 165], [-1, 0], C_DEOX, "c1")}
        {chevron([555, 170], [-1, 0], C_OX, "c2")}
        {text(372, 194, "tętnica płucna", "end", B.muted, fsS)}
        {text(592, 194, "żyły płucne", "start", B.muted, fsS)}
      </SvgPart>

      {/* ───── obieg ustrojowy ───── */}
      <SvgPart id="obieg-ustrojowy" anchor={[760, 270]}>
        {tube([[580, 305], [740, 305], [740, 505], [720, 505]], C_OX)}
        {tube([[740, 430], [720, 430]], C_OX)}
        {tube([[380, 430], [340, 430], [340, 505], [380, 505]], C_DEOX)}
        {tube([[340, 465], [290, 465], [290, 245], [380, 245]], C_DEOX)}
        {chevron([660, 305], [1, 0], C_OX, "c3")}
        {chevron([740, 372], [0, 1], C_OX, "c4")}
        {chevron([290, 400], [0, -1], C_DEOX, "c5")}
        {chevron([335, 245], [1, 0], C_DEOX, "c6")}
        {text(732, 290, "aorta", "end", B.muted, fsS)}
        {text(300, 382, "żyły główne", "start", B.muted, fsS)}
      </SvgPart>

      {/* ───── płuca ───── */}
      <SvgPart id="pluca" anchor={[642, 108]}>
        <rect x={330} y={20} width={300} height={100} rx={22} fill="rgba(255,255,255,0.05)" stroke={B.line} strokeWidth={2} />
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={362 + i * 34} cy={40} r={12 * alv} fill="rgba(255,255,255,0.07)" stroke={B.muted} strokeOpacity={0.5} />
        ))}
        <polyline points={pts([[380, 120], [380, 86], [580, 86], [580, 120]])} fill="none" stroke={mix(C_DEOX, C_OX, 0.5)} strokeOpacity={0.35} strokeWidth={11} strokeLinejoin="round" />
        {text(412, 72, "O₂ ↓", "middle", C_OX, fsS, 700)}
        {text(548, 72, "CO₂ ↑", "middle", C_HCO3, fsS, 700)}
        {text(480, 112, "płuca", "middle", B.text, fs, 700)}
      </SvgPart>

      {/* ───── tkanki: mięśnie i jelito ───── */}
      <SvgPart id="miesnie" anchor={[700, 412]}>
        <rect x={360} y={398} width={360} height={66} rx={14} fill="rgba(201,133,143,0.08)" stroke={B.line} />
        <line x1={380} x2={720} y1={430} y2={430} stroke={mix(C_OX, C_DEOX, 0.5)} strokeOpacity={0.3} strokeWidth={10} />
        {text(372, 421, "mięśnie", "start", B.text, fsS, 700)}
        {text(430, 456, "↓ O₂", "middle", C_OX, fsS, 700)}
        {text(660, 456, "CO₂ ↑", "middle", C_HCO3, fsS, 700)}
      </SvgPart>
      <SvgPart id="jelito" anchor={[700, 486]}>
        <rect x={360} y={472} width={360} height={60} rx={14} fill="rgba(236,195,90,0.06)" stroke={B.line} />
        <line x1={380} x2={720} y1={505} y2={505} stroke={mix(C_OX, C_DEOX, 0.5)} strokeOpacity={0.3} strokeWidth={10} />
        {text(372, 495, "jelito cienkie", "start", B.text, fsS, 700)}
        {text(452, 527, "glukoza ↑", "middle", C_GLU, fsS, 700)}
      </SvgPart>
      {/* limfa z mięśni przechodzi nad siecią jelita (w ciele leżą obok siebie) */}
      <polyline points={pts([[610, 448], [610, 540]])} fill="none" stroke="#0d0c18" strokeWidth={8} pointerEvents="none" />
      <polyline points={pts([[610, 448], [610, 540]])} fill="none" stroke={C_LYMPH} strokeOpacity={0.8} strokeWidth={3} pointerEvents="none" />
      <polyline points={pts([[680, 518], [680, 540]])} fill="none" stroke={C_LYMPH} strokeOpacity={0.8} strokeWidth={3} pointerEvents="none" />
      {text(672, 527, "tłuszcze ↓", "end", C_FAT, fsS, 700)}

      {/* ───── serce ───── */}
      <g transform={`translate(480 275) scale(${hs.toFixed(3)}) translate(-480 -275)`}>
          <SvgPart id="prawa-polowa" anchor={[366, 300]}>
            {chamber(380, 215, 75, 53, "PP", 2, C_DEOX)}
            {chamber(380, 272, 96, 63, "PK", 3, C_DEOX)}
          </SvgPart>
          <SvgPart id="lewa-polowa" anchor={[594, 300]}>
            {chamber(485, 215, 95, 53, "LP", 2, C_OX)}
            {chamber(484, 272, 96, 63, "LK", 6, C_OX)}
          </SvgPart>
      </g>

      {/* cząstki */}
      <g pointerEvents="none">
        {plasma}
        {rbcs}
        {lymphDots}
      </g>

      {/* ───── odczyty ───── */}
      <SvgPart id="odczyty" anchor={[318, 24]}>
        {text(200, 34, "tętno", "start", B.muted, fsS)}
        {text(200, 34 + fs * 1.5, `${P.hr} /min`, "start", B.text, fs + 2, 700)}
        {text(200, 34 + fs * 2.8, "oddechy", "start", B.muted, fsS)}
        {text(200, 34 + fs * 4.3, `${P.rr} /min`, "start", B.text, fs + 2, 700)}
        {text(800, 34, "przepływ krwi", "end", B.muted, fsS)}
        {text(800, 34 + fs * 1.5, `≈ ${P.flow} l/min`, "end", B.text, fs + 2, 700)}
      </SvgPart>

      {/* ───── legenda ───── */}
      <g pointerEvents="none">
        {wide ? (
          <>
            {text(L.lx, L.ly, "ładunki", "start", B.muted, fsS)}
            {legendRows.map((r, i) => (
              <g key={r.a} opacity={show(r.kind) ? 1 : 0.35}>
                {swatch(r, L.lx + 10, L.ly + 40 + i * 64)}
                {text(L.lx + 28, L.ly + 46 + i * 64, r.a, "start", B.text, fsS, 700)}
                {text(L.lx + 28, L.ly + 66 + i * 64, r.b, "start", B.muted, 12.5)}
              </g>
            ))}
            {text(L.lx, L.ly + 330, "krew:", "start", B.muted, fsS)}
            <rect x={L.lx} y={L.ly + 344} width={22} height={10} rx={5} fill={C_OX} />
            {text(L.lx + 30, L.ly + 354, "utlenowana", "start", B.text, 13)}
            <rect x={L.lx} y={L.ly + 368} width={22} height={10} rx={5} fill={C_DEOX} />
            {text(L.lx + 30, L.ly + 378, "odtlenowana", "start", B.text, 13)}
          </>
        ) : (
          legendRows.map((r, i) => {
            const x = L.lx + (i % 2) * 300;
            const y = L.ly + Math.floor(i / 2) * 76;
            return (
              <g key={r.a} opacity={show(r.kind) ? 1 : 0.35}>
                {swatch(r, x + 10, y + 10)}
                {text(x + 30, y + 18, r.a, "start", B.text, fsS, 700)}
                {text(x + 30, y + 46, r.b, "start", B.muted, fsS - 2)}
              </g>
            );
          })
        )}
      </g>
    </SvgStage>
  );
}
