/**
 * Sprzężenie zwrotne ujemne (2D, SVG): oś podwzgórze → przysadka → gruczoł (tarczyca albo kora nadnerczy).
 * Każdy narząd wydziela hormon pobudzający następny (kropki płynące strzałkami – im gęściej, tym więcej
 * hormonu), a hormon końcowy we krwi hamuje podwzgórze i przysadkę (różowe przerywane linie). Wykres
 * pokazuje, jak poziom hormonu końcowego wraca do normy po zakłóceniu – albo ucieka w górę bez hamowania.
 *
 * Elementy (id → YAML `parts`): podwzgorze, przysadka, gruczol, krew, hamowanie, wykres.
 * Stan (`state` / `controls`):
 *   os          ("tarczyca") – "tarczyca" (TRH → TSH → tyroksyna) | "nadnercza" (CRH → ACTH → kortyzol),
 *   bodziec       (false)    – zimno (tarczyca) albo stres (nadnercza) silniej pobudza podwzgórze,
 *   hamowanie      (true)    – czy hormon końcowy hamuje podwzgórze i przysadkę,
 *   sprawnosc       (100)    – sprawność gruczołu w procentach (np. uszkodzona tarczyca),
 * Model: trzy równania z opóźnieniem (każdy poziom dąży do wartości zadanej przez poprzedni), hamowanie
 * typu 1/(1 + G³). Poziom 1 = norma. Liczby umowne; kierunki zmian – zgodne z fizjologią.
 */
import { useEffect, useRef, useState, type RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";

const WINDOW = 24; // jednostek czasu na wykresie
const UNITS_PER_S = 1.6;
const TICK_MS = 70;
const A = 3; // siła hamowania

const C_TOP = B.violet;
const C_MID = B.cyan;
const C_END = B.accent;
const C_INH = B.pink;

const NAMES = {
  tarczyca: { top: "TRH", mid: "TSH", end: "tyroksyna", gland: "tarczyca", stimulus: "zimno" },
  nadnercza: { top: "CRH", mid: "ACTH", end: "kortyzol", gland: "kora nadnerczy", stimulus: "stres" },
} as const;

interface Levels {
  h: number;
  p: number;
  g: number;
}

const inhibit = (g: number, on: boolean) => (on ? (1 + A) / (1 + A * g * g * g) : 1 + A);
const saturate = (p: number) => (2.6 * p) / (1.6 + p);

function step(l: Levels, dt: number, drive: number, fb: boolean, eff: number): Levels {
  const f = inhibit(l.g, fb);
  const h = l.h + (drive * f - l.h) * (1 - Math.exp(-3 * dt));
  const p = l.p + (h * f - l.p) * (1 - Math.exp(-2 * dt));
  const g = l.g + (eff * saturate(p) - l.g) * (1 - Math.exp(-0.8 * dt));
  return { h, p, g };
}

function useVisible(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? false), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

export default function SprzezenieZwrotne() {
  const scene = useScene();
  const axis = useSceneValue<"tarczyca" | "nadnercza">("os", "tarczyca") === "nadnercza" ? "nadnercza" : "tarczyca";
  const stimulus = !!useSceneValue("bodziec", false);
  const fb = !!useSceneValue("hamowanie", true);
  const eff = clamp(Number(useSceneValue<number>("sprawnosc", 100)), 5, 150) / 100;
  const drive = stimulus ? 2.5 : 1;
  const N = NAMES[axis];

  const svgRef = useRef<SVGSVGElement>(null);
  const visible = useVisible(svgRef);
  const [, force] = useState(0);
  const lv = useRef<Levels>({ h: 1, p: 1, g: 1 });
  const hist = useRef<{ t: number; g: number; p: number }[]>([]);
  const time = useRef(0);
  const params = useRef({ drive, fb, eff });
  params.current = { drive, fb, eff };

  // nowa oś = nowy organizm w stanie równowagi
  useEffect(() => {
    lv.current = { h: 1, p: 1, g: 1 };
    hist.current = [];
    time.current = 0;
  }, [axis]);

  const motion = scene.motion > 0;
  useEffect(() => {
    if (!visible) return;
    if (!motion) {
      // bez animacji: od razu stan ustalony
      let l = lv.current;
      for (let i = 0; i < 600; i++) l = step(l, 0.05, params.current.drive, params.current.fb, params.current.eff);
      lv.current = l;
      hist.current = [{ t: 0, g: l.g, p: l.p }, { t: WINDOW, g: l.g, p: l.p }];
      time.current = WINDOW;
      force((n) => n + 1);
      return;
    }
    // po ustaleniu się poziomów zegar staje (wykres i kropki zamierają) – scena w spoczynku nic nie liczy;
    // każda zmiana ustawień uruchamia go od nowa
    let steady = 0;
    const id = window.setInterval(() => {
      const dt = (TICK_MS / 1000) * UNITS_PER_S;
      const { drive: d, fb: f, eff: e } = params.current;
      const before = lv.current;
      let l = before;
      for (let k = 0; k < 4; k++) l = step(l, dt / 4, d, f, e);
      lv.current = l;
      time.current += dt;
      hist.current.push({ t: time.current, g: l.g, p: l.p });
      while (hist.current.length && hist.current[0]!.t < time.current - WINDOW) hist.current.shift();
      const change = Math.max(Math.abs(l.h - before.h), Math.abs(l.p - before.p), Math.abs(l.g - before.g));
      steady = change < 3e-4 ? steady + 1 : 0;
      if (steady > 60) window.clearInterval(id);
      force((n) => (n + 1) % 1_000_000);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [visible, motion, drive, fb, eff]);

  const l = lv.current;

  /* ───── układ ───── */
  const W = 600;
  const H = 700;
  const nodeX = 40;
  const nodeW = 230;
  const nodeH = 70;
  const rows = [24, 152, 280, 408];
  const barX = 300;
  const barW = 250;
  const gx = 84;
  const gy = 668; // dół wykresu
  const gh = 126;

  const levelBar = (y: number, v: number, color: string, label: string) => {
    const max = 2.6;
    const w = (clamp(v, 0, max) / max) * barW;
    const normX = barX + (1 / max) * barW;
    return (
      <g>
        <text x={barX} y={y - 14} fontSize={22} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {label}
        </text>
        <text x={barX + barW} y={y - 14} textAnchor="end" fontSize={20} fill={B.muted} fontFamily={FONT}>
          {v < 0.8 ? "za mało" : v > 1.25 ? "za dużo" : "norma"}
        </text>
        <rect x={barX} y={y} width={barW} height={18} rx={9} fill="rgba(255,255,255,0.07)" />
        <rect x={barX} y={y} width={Math.max(4, w)} height={18} rx={9} fill={color} opacity={0.9} />
        <line x1={normX} x2={normX} y1={y - 5} y2={y + 23} stroke={B.text} strokeWidth={2} />
      </g>
    );
  };

  /** strumień hormonu: kropki płynące wzdłuż strzałki, gęstość ∝ poziom */
  const flow = (x: number, y1: number, y2: number, v: number, color: string, key: string) => {
    const gap = clamp(26 / Math.max(0.15, v), 7, 120);
    const period = 4 + gap;
    return (
      <g key={key}>
        <line x1={x} x2={x} y1={y1} y2={y2 - 10} stroke={color} strokeWidth={2} opacity={0.35} />
        <path d={`M${x - 8} ${y2 - 14} L${x} ${y2 - 2} L${x + 8} ${y2 - 14}`} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
        <line
          x1={x}
          x2={x}
          y1={y1}
          y2={y2 - 12}
          stroke={color}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray={`0.1 ${period.toFixed(1)}`}
          strokeDashoffset={(-(time.current / UNITS_PER_S) * 40) % period}
        />
      </g>
    );
  };

  const node = (id: string, y: number, title: string, sub: string, anchorX: number) => (
    <SvgPart id={id} anchor={[anchorX, y + 6]}>
      <rect x={nodeX} y={y} width={nodeW} height={nodeH} rx={16} fill="rgba(255,255,255,0.06)" stroke={B.line} strokeWidth={1.5} />
      <text x={nodeX + 18} y={y + 31} fontSize={26} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {title}
      </text>
      <text x={nodeX + 18} y={y + 58} fontSize={19} fill={B.muted} fontFamily={FONT}>
        {sub}
      </text>
    </SvgPart>
  );

  const cx = nodeX + 70;
  const hx = nodeX + nodeW - 24; // linie hamowania po prawej stronie węzłów
  const histPts = hist.current;
  const tEnd = Math.max(WINDOW, time.current);
  const GX = (t: number) => gx + ((t - (tEnd - WINDOW)) / WINDOW) * (W - gx - 30);
  const GY = (v: number) => gy - (clamp(v, 0, 2.6) / 2.6) * gh;
  const line = (key: "g" | "p") => histPts.map((p, i) => `${i ? "L" : "M"}${GX(p.t).toFixed(1)},${GY(p[key]).toFixed(1)}`).join(" ");

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Oś podwzgórze – przysadka – ${N.gland}. Poziom hormonu ${N.end}: ${Math.round(l.g * 100)}% normy. Hamowanie zwrotne ${fb ? "działa" : "wyłączone"}.`}
    >

      {/* strzałki pobudzenia z płynącymi hormonami */}
      {flow(cx, rows[0]! + nodeH, rows[1]!, l.h, C_TOP, "f1")}
      {flow(cx, rows[1]! + nodeH, rows[2]!, l.p, C_MID, "f2")}
      {flow(cx, rows[2]! + nodeH, rows[3]!, l.g, C_END, "f3")}
      <text x={cx + 16} y={(rows[0]! + nodeH + rows[1]!) / 2 + 6} fontSize={21} fontWeight={700} fill={C_TOP} fontFamily={FONT}>
        {N.top}
      </text>
      <text x={cx + 16} y={(rows[1]! + nodeH + rows[2]!) / 2 + 6} fontSize={21} fontWeight={700} fill={C_MID} fontFamily={FONT}>
        {N.mid}
      </text>
      <text x={cx + 16} y={(rows[2]! + nodeH + rows[3]!) / 2 + 6} fontSize={21} fontWeight={700} fill={C_END} fontFamily={FONT}>
        {N.end}
      </text>

      {/* hamowanie zwrotne: hormon końcowy z krwi wraca do podwzgórza i przysadki */}
      <SvgPart id="hamowanie" anchor={[hx + 14, rows[2]! - 30]}>
        <g opacity={fb ? 0.35 + 0.5 * clamp(l.g, 0, 1.4) : 0.18}>
          <path
            d={`M${hx} ${rows[3]!} L${hx} ${rows[0]! + nodeH + 14}`}
            fill="none"
            stroke={C_INH}
            strokeWidth={2.5}
            strokeDasharray="7 6"
          />
          <line x1={hx - 12} x2={hx + 12} y1={rows[0]! + nodeH + 8} y2={rows[0]! + nodeH + 8} stroke={C_INH} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${hx} ${rows[1]! + nodeH + 22} L${hx} ${rows[1]! + nodeH + 14}`} stroke={C_INH} strokeWidth={2.5} />
          <line x1={hx - 12} x2={hx + 12} y1={rows[1]! + nodeH + 8} y2={rows[1]! + nodeH + 8} stroke={C_INH} strokeWidth={4} strokeLinecap="round" />
          <text x={hx + 14} y={rows[2]! - 22} fontSize={19} fontWeight={700} fill={C_INH} fontFamily={FONT}>
            {fb ? "hamuje" : "brak hamowania"}
          </text>
        </g>
        {!fb && (
          <g stroke={C_INH} strokeWidth={3} strokeLinecap="round">
            <line x1={hx - 9} x2={hx + 9} y1={rows[1]! - 49} y2={rows[1]! - 31} />
            <line x1={hx + 9} x2={hx - 9} y1={rows[1]! - 49} y2={rows[1]! - 31} />
          </g>
        )}
      </SvgPart>

      {node("podwzgorze", rows[0]!, "podwzgórze", stimulus ? `${N.stimulus} – pobudzenie` : "część mózgu", nodeX + 200)}
      {node("przysadka", rows[1]!, "przysadka", "gruczoł pod mózgiem", nodeX + 200)}
      {node("gruczol", rows[2]!, N.gland, eff < 0.95 ? `sprawność ${Math.round(eff * 100)}%` : "gruczoł dokrewny", nodeX + 200)}
      {node("krew", rows[3]!, "krew i komórki", `${N.end} we krwi`, nodeX + 200)}

      {/* poziomy hormonów obok narządów, które je wydzielają */}
      {levelBar(rows[0]! + 44, l.h, C_TOP, N.top)}
      {levelBar(rows[1]! + 44, l.p, C_MID, N.mid)}
      {levelBar(rows[3]! + 44, l.g, C_END, N.end)}

      {/* wykres hormonu końcowego w czasie */}
      <SvgPart id="wykres" anchor={[W - 50, gy - gh + 6]}>
        <rect x={24} y={gy - gh - 22} width={W - 48} height={gh + 40} rx={14} fill={B.panel} stroke={B.line} />
        <text x={gx - 40} y={gy - gh - 2} fontSize={18} fill={B.muted} fontFamily={FONT}>
          {N.end} (linia ciągła) i {N.mid} (przerywana) w czasie
        </text>
        <rect x={gx} y={GY(1.2)} width={W - gx - 30} height={GY(0.8) - GY(1.2)} fill="rgba(200,242,87,0.1)" />
        <path d={line("p")} fill="none" stroke={C_MID} strokeWidth={2} strokeDasharray="5 4" opacity={0.8} />
        <path d={line("g")} fill="none" stroke={C_END} strokeWidth={3} />
        <text x={32} y={GY(1) + 6} fontSize={17} fill={B.muted} fontFamily={FONT}>
          norma
        </text>
      </SvgPart>
    </SvgStage>
  );
}
