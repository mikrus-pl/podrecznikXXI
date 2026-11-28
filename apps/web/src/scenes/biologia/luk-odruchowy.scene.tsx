/**
 * Łuk odruchowy ze stoperem (2D, SVG). Dłoń dotyka gorącego garnka: receptor w skórze wysyła impuls neuronem
 * czuciowym do rdzenia kręgowego (przekrój), tam neuron pośredniczący przekazuje go neuronowi ruchowemu,
 * a ten – mięśniowi dwugłowemu ramienia (efektor), który zgina łokieć i odciąga dłoń. Równocześnie neuron
 * pośredniczący wysyła kopię sygnału w górę rdzenia do wzgórza i kory czuciowej – dopiero tam powstaje
 * świadome „parzy!”. Stoper pokazuje czas od dotknięcia w milisekundach, ruch jest w zwolnionym tempie (25×).
 *
 * Model czasu (ms, w granicach podanych w lekcji: odruch 30–50 ms, ból 200–300 ms):
 *   0–15 neuron czuciowy · 15–21 neuron pośredniczący · 21–34 neuron ruchowy · od 34 skurcz mięśnia,
 *   40 – dłoń odrywa się od garnka; 21–120 droga w górę rdzenia do wzgórza, 140–180 do kory,
 *   180–250 przetwarzanie w korze, 250 – świadome odczucie bólu.
 * Przerwany neuron czuciowy: impuls staje w miejscu przerwania – nie ma ani odruchu, ani bólu.
 * Przerwany neuron ruchowy: dłoń zostaje na garnku, ale ból dociera do kory po 250 ms.
 *
 * Elementy (id → YAML `parts`): "garnek", "receptor", "neuron-czuciowy", "neuron-posredniczacy",
 *   "neuron-ruchowy", "efektor", "rdzen", "droga-do-mozgu", "kora", "stoper".
 * Stan (`controls` / `state` / `params`):
 *   czas              (0)     – ms od dotknięcia garnka (0–300); przycisk „Dotknij garnka” odtwarza 0 → 300,
 *   przerwijCzuciowy  (false) – neuron czuciowy przerwany,
 *   przerwijRuchowy   (false) – neuron ruchowy przerwany,
 *   odtwarzaj         (false) – odtwarzanie (ustawia przycisk w scenie; zmiana kroku je zatrzymuje).
 * Kolory jak w scenie `biologia/synapsa`: neurony jasnoniebieskie / jasnofioletowe, impuls bursztynowy.
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useAutoplay, useStageAspect } from "./svg-wspolne";

type Pt = [number, number];

const C_SENS = "#9fb4ec"; // neuron czuciowy (jak „neuron przekazujący” w synapsie)
const C_MOT = "#b9a6ee"; // neuron ruchowy (jak „neuron odbierający”)
const C_INT = "#e2ddf5"; // neuron pośredniczący i droga do mózgu
const C_SPIKE = "#ecc35a"; // impuls – jak w synapsie
const C_MUSCLE = "#c9858f";
const C_ARM = "#2f2d42";
const C_ARM_EDGE = "#5a5774";

const T = { sens: 15, inter: 21, motor: 34, withdraw: 40, thal: 120, thalOut: 140, cortex: 180, pain: 250, max: 300 };
const MAX_ANGLE = 38; // o ile stopni zgina się łokieć
const SLOW = 25; // zwolnienie: 2 ms modelu co 50 ms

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
  const d = clamp(f, 0, 1) * p.total;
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
/** fragment ścieżki od ułamka f0 do f1 jako lista punktów dla <polyline> */
function sub(p: Path, f0: number, f1: number): string {
  if (f1 <= f0) return "";
  const out: Pt[] = [at(p, f0)];
  for (let i = 1; i < p.pts.length - 1; i++) {
    const f = p.L[i]! / p.total;
    if (f > f0 && f < f1) out.push(p.pts[i]!);
  }
  out.push(at(p, f1));
  return out.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
}
const frac = (p: Path, i: number) => p.L[i]! / p.total;

// łokieć – oś obrotu przedramienia
const E: Pt = [330, 466];
const CORD: Pt = [545, 400];

// neuron czuciowy: receptor → przedramię → łokieć → ramię → bark → zwój → róg grzbietowy
const SENS = path([
  [88, 466],
  [124, 458],
  [166, 456],
  E,
  [316, 440],
  [316, 330],
  [334, 302],
  [382, 304],
  [440, 320],
  [512, 354],
]);
const SENS_ELBOW = frac(SENS, 3);
const SENS_CUT = frac(SENS, 7);
// neuron pośredniczący: róg grzbietowy → róg brzuszny
const INTER = path([
  [512, 354],
  [522, 386],
  [503, 436],
]);
// neuron ruchowy: róg brzuszny → korzeń brzuszny → mięsień dwugłowy
const MOTOR = path([
  [503, 436],
  [484, 456],
  [440, 462],
  [396, 455],
  [356, 400],
  [344, 392],
]);
const MOTOR_CUT = frac(MOTOR, 3);
// droga w górę: neuron pośredniczący → w górę rdzenia → wzgórze → kora czuciowa
const ASC = path([
  [522, 386],
  [545, 368],
  [545, 308],
  [545, 160],
]);
const ASC2 = path([
  [545, 148],
  [575, 100],
  [606, 46],
]);

/** położenie impulsu na ścieżce między czasami t0 i t1 (null – impulsu tu nie ma) */
function spike(t: number, t0: number, t1: number, stopAt = 1): { f: number; on: boolean; stuck: boolean } {
  const f = clamp((t - t0) / (t1 - t0), 0, 1);
  if (f >= stopAt) return { f: stopAt, on: t >= t0, stuck: stopAt < 1 && t >= t0 };
  return { f, on: t >= t0 && t < t1, stuck: false };
}

export default function LukOdruchowy() {
  const scene = useScene();
  const t = clamp(Number(useSceneValue<number>("czas", 0)), 0, T.max);
  const cutS = !!useSceneValue("przerwijCzuciowy", false);
  const cutM = !!useSceneValue("przerwijRuchowy", false);
  const playing = useAutoplay("odtwarzaj", "czas", t, { min: 0, max: T.max, inc: 2, ms: 50 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;
  const anim = scene.motion > 0;

  // zmiana kroku przewodnika zatrzymuje odtwarzanie
  const playRef = useRef(playing);
  playRef.current = playing;
  const tRef = useRef(t);
  tRef.current = t;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    if (playRef.current) setValue.current("odtwarzaj", false);
  }, [scene.step]);

  // przycisk w scenie: w trakcie – pauza, zatrzymany w połowie – dalej, na końcu – dotknij jeszcze raz
  const touch = () => {
    if (!anim) {
      setValue.current("czas", T.max);
      return;
    }
    if (playRef.current) {
      setValue.current("odtwarzaj", false);
      return;
    }
    if (tRef.current <= 0 || tRef.current >= T.max) setValue.current("czas", 0);
    setValue.current("odtwarzaj", true);
  };

  /* ───── co działa ───── */
  const reachesCord = !cutS;
  const reflexOk = reachesCord && !cutM;
  const painOk = reachesCord;

  const s = spike(t, 0, T.sens, cutS ? SENS_CUT : 1);
  const it = reachesCord ? spike(t, T.sens, T.inter) : { f: 0, on: false, stuck: false };
  const m = reachesCord ? spike(t, T.inter, T.motor, cutM ? MOTOR_CUT : 1) : { f: 0, on: false, stuck: false };
  const a1 = painOk ? spike(t, T.inter, T.thal) : { f: 0, on: false, stuck: false };
  const a2 = painOk ? spike(t, T.thalOut, T.cortex) : { f: 0, on: false, stuck: false };
  const atThal = painOk && t >= T.thal && t < T.thalOut;
  const cortexBusy = painOk && t >= T.cortex && t < T.pain;
  const pain = painOk && t >= T.pain;
  const contraction = reflexOk ? smooth(clamp((t - T.motor) / 30, 0, 1)) : 0;
  const angle = reflexOk ? MAX_ANGLE * smooth(clamp((t - T.motor) / 50, 0, 1)) : 0;
  const away = reflexOk && t >= T.withdraw;
  const burn = !away && t > T.withdraw ? clamp((t - T.withdraw) / 160, 0, 1) : 0;

  /* ───── układ ───── */
  const fs = wide ? 18 : 28;
  const fsS = wide ? 15 : 24;
  const L = wide
    ? { vb: "0 0 960 600", px: 738, py: 24, pw: 204, narrow: false }
    : { vb: "0 0 720 778", px: 20, py: 604, pw: 680, narrow: true };

  const label = (x: number, y: number, text: string, anchor: "start" | "middle" | "end" = "middle", color: string = B.muted, size = fs) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontFamily={FONT} pointerEvents="none">
      {text}
    </text>
  );

  const fiber = (p: Path, color: string, lit: number, from = 0, to = 1, cutAt?: number) => {
    const end = cutAt ?? to;
    return (
      <>
        <polyline points={sub(p, from, end)} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        {cutAt !== undefined && cutAt < to && (
          <polyline points={sub(p, Math.min(to, cutAt + 0.05), to)} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.3} />
        )}
        {lit > from && (
          <polyline points={sub(p, from, Math.min(lit, end))} fill="none" stroke={C_SPIKE} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        )}
      </>
    );
  };

  const dot = (q: Pt, on: boolean, key: string) =>
    on ? (
      <g key={key} pointerEvents="none">
        <circle cx={q[0]} cy={q[1]} r={13} fill={C_SPIKE} opacity={0.25} />
        <circle cx={q[0]} cy={q[1]} r={7.5} fill={C_SPIKE} />
      </g>
    ) : null;

  const cutMark = (q: Pt) => (
    <g stroke={B.pink} strokeWidth={4} strokeLinecap="round" pointerEvents="none">
      <line x1={q[0] - 10} y1={q[1] - 10} x2={q[0] + 10} y2={q[1] + 10} />
      <line x1={q[0] + 10} y1={q[1] - 10} x2={q[0] - 10} y2={q[1] + 10} />
    </g>
  );

  const sensLit = s.f; // ile neuronu czuciowego przewodziło
  const skin = mix("#3a3550", "#7a3a52", burn);

  // stoper
  const reflexValue = !reflexOk ? (t >= T.withdraw ? "brak" : "…") : t >= T.withdraw ? `${T.withdraw} ms` : "…";
  const painValue = !painOk ? (t >= T.pain ? "brak" : "…") : t >= T.pain ? `${T.pain} ms` : "…";
  const reflexColor = reflexValue === "brak" ? B.pink : B.text;
  const painColor = painValue === "brak" ? B.pink : B.text;
  const tl = { x: L.narrow ? 40 : L.px + 4, w: L.narrow ? 640 : L.pw - 8, y: L.narrow ? L.py + 108 : L.py + 172 };
  const TX = (ms: number) => tl.x + (ms / T.max) * tl.w;
  const btn = L.narrow ? { x: 400, y: L.py + 10, w: 296, h: 60 } : { x: L.px, y: 520, w: L.pw, h: 54 };
  const btnLabel = playing ? "Pauza" : t > 0 && t < T.max ? "Dalej" : t >= T.max ? "Dotknij jeszcze raz" : "Dotknij garnka";

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Łuk odruchowy. Czas od dotknięcia garnka: ${Math.round(t)} ms. Cofnięcie dłoni: ${reflexValue}. Odczucie bólu: ${painValue}.${cutS ? " Neuron czuciowy przerwany." : ""}${cutM ? " Neuron ruchowy przerwany." : ""}`}
    >
      {/* ───── mózg i droga w górę rdzenia ───── */}
      <SvgPart id="kora" anchor={[650, 40]}>
        <path d="M420,170 C398,96 452,18 545,16 C640,18 692,92 670,170 Q545,192 420,170 Z" fill="rgba(255,255,255,0.05)" stroke={B.line} strokeWidth={2} />
        <path d="M470,60 C500,48 520,70 548,56 M600,90 C625,80 640,100 655,92 M450,120 C480,112 495,130 520,120" fill="none" stroke={B.line} strokeWidth={2} />
        <path d="M562,22 C612,24 648,46 664,84" fill="none" stroke={cortexBusy || pain ? C_SPIKE : C_INT} strokeWidth={10} strokeLinecap="round" opacity={cortexBusy ? 0.45 + 0.35 * Math.abs(Math.sin(t / 9)) : pain ? 0.7 : 0.28} />
        {label(545, 80, "kora czuciowa", "middle", B.text)}
        <ellipse cx={545} cy={148} rx={26} ry={13} fill="rgba(255,255,255,0.08)" stroke={atThal ? C_SPIKE : C_INT} strokeWidth={2} opacity={0.9} />
        {label(545, 124, "wzgórze", "middle", B.muted, fsS)}
      </SvgPart>

      <SvgPart id="droga-do-mozgu" anchor={[580, 240]}>
        <rect x={531} y={170} width={28} height={146} rx={12} fill="rgba(255,255,255,0.05)" stroke={B.line} />
        {fiber(ASC, C_INT, a1.f)}
        {fiber(ASC2, C_INT, a2.f)}
        {label(522, 236, "w górę rdzenia", "end", B.muted, fsS)}
        {wide && label(522, 236 + fsS * 1.25, "(dłuższa droga)", "end", B.dim, fsS)}
      </SvgPart>

      {/* ───── rdzeń kręgowy (przekrój) ───── */}
      <SvgPart id="rdzen" anchor={[650, 470]}>
        <ellipse cx={CORD[0]} cy={CORD[1]} rx={120} ry={92} fill="rgba(255,255,255,0.06)" stroke={B.line} strokeWidth={2} />
        <path
          transform={`translate(${CORD[0]} ${CORD[1]})`}
          d="M0,-18 C-15,-25 -30,-50 -48,-62 C-56,-50 -50,-28 -38,-10 C-58,5 -70,35 -62,58 C-40,62 -18,40 0,25 C18,40 40,62 62,58 C70,35 58,5 38,-10 C50,-28 56,-50 48,-62 C30,-50 15,-25 0,-18 Z"
          fill="rgba(255,255,255,0.1)"
          stroke="rgba(255,255,255,0.22)"
        />
        <circle cx={CORD[0]} cy={CORD[1] + 4} r={4} fill={B.dim} />
        {label(600, 528, "rdzeń kręgowy", "middle", B.text)}
      </SvgPart>

      <SvgPart id="neuron-posredniczacy" anchor={[470, 392]}>
        {fiber(INTER, C_INT, it.f)}
        <circle cx={522} cy={386} r={7} fill={C_INT} />
        {wide ? label(600, 528 + fs * 1.35, "neuron pośredniczący", "middle", B.muted) : label(712, 528 + fs * 1.35, "neuron pośredniczący", "end", B.muted)}
      </SvgPart>

      {/* ───── neuron ruchowy ───── */}
      <SvgPart id="neuron-ruchowy" anchor={[440, 486]}>
        {fiber(MOTOR, C_MOT, m.f, 0, 1, cutM ? MOTOR_CUT : undefined)}
        <circle cx={503} cy={436} r={8} fill={C_MOT} />
        {label(372, 528, "neuron ruchowy", "middle", C_MOT)}
      </SvgPart>

      {/* ───── garnek ───── */}
      <SvgPart id="garnek" anchor={[40, 520]}>
        <rect x={20} y={476} width={190} height={108} rx={16} fill="#3a3346" stroke={B.line} strokeWidth={2} />
        <line x1={10} x2={220} y1={476} y2={476} stroke="#6a6280" strokeWidth={8} strokeLinecap="round" />
        <path d="M190,462 C182,446 198,436 190,420 M206,462 C198,446 214,436 206,420" fill="none" stroke={B.pink} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        {label(115, 538, "gorący garnek", "middle", B.muted)}
      </SvgPart>

      {/* ───── ramię: ramię z mięśniem stoi, przedramię z dłonią obraca się w łokciu ───── */}
      <g pointerEvents="none">
        <line x1={E[0]} y1={E[1]} x2={336} y2={300} stroke={C_ARM_EDGE} strokeWidth={52} strokeLinecap="round" />
        <line x1={E[0]} y1={E[1]} x2={336} y2={300} stroke={C_ARM} strokeWidth={48} strokeLinecap="round" />
      </g>
      <SvgPart id="efektor" anchor={[374, 372]}>
        <ellipse cx={336} cy={388} rx={11 + 5 * contraction} ry={52 - 10 * contraction} fill={C_MUSCLE} opacity={0.55 + 0.4 * contraction} />
      </SvgPart>

      <g transform={`rotate(${angle.toFixed(2)} ${E[0]} ${E[1]})`}>
        <g pointerEvents="none">
          <line x1={168} y1={458} x2={E[0]} y2={E[1]} stroke={C_ARM_EDGE} strokeWidth={42} strokeLinecap="round" />
          <line x1={168} y1={458} x2={E[0]} y2={E[1]} stroke={C_ARM} strokeWidth={38} strokeLinecap="round" />
          <path d="M172,444 L104,442 Q70,442 66,458 Q70,474 104,474 L172,474 Z" fill={skin} stroke={C_ARM_EDGE} strokeWidth={2} />
          <ellipse cx={134} cy={442} rx={18} ry={7} fill={skin} stroke={C_ARM_EDGE} strokeWidth={2} />
        </g>
        <SvgPart id="receptor" anchor={[70, 430]}>
          <circle cx={88} cy={466} r={8} fill={t > 0 ? C_SPIKE : C_SENS} stroke={B.text} strokeWidth={1.5} />
        </SvgPart>
        <SvgPart id="neuron-czuciowy">
          {fiber(SENS, C_SENS, sensLit, 0, SENS_ELBOW)}
        </SvgPart>
      </g>
      {label(36, 430, "receptor", "start", B.text)}
      {label(300, 382, "mięsień (efektor)", "end", B.muted)}

      <SvgPart id="neuron-czuciowy" anchor={[392, 280]}>
        {fiber(SENS, C_SENS, sensLit, SENS_ELBOW, 1, cutS ? SENS_CUT : undefined)}
        <ellipse cx={440} cy={320} rx={17} ry={11} fill={C_SENS} opacity={0.9} />
        {label(392, 286, "neuron czuciowy", "middle", C_SENS)}
      </SvgPart>

      {cutS && cutMark(at(SENS, SENS_CUT + 0.025))}
      {cutM && cutMark(at(MOTOR, MOTOR_CUT + 0.03))}

      {/* impulsy */}
      {dot(at(SENS, s.f), s.on || s.stuck, "s")}
      {dot(at(INTER, it.f), it.on, "i")}
      {dot(at(MOTOR, m.f), m.on || m.stuck, "m")}
      {dot(at(ASC, a1.f), a1.on, "a1")}
      {dot(at(ASC2, a2.f), a2.on, "a2")}

      {/* dłoń wciąż na garnku */}
      {burn > 0.05 &&
        label(16, 566, reachesCord ? "dłoń wciąż na garnku!" : "parzy się – i nic nie czuć!", "start", B.pink, fsS)}

      {/* świadome odczucie bólu */}
      {pain && (
        <g pointerEvents="none">
          <rect x={250} y={44} width={150} height={56} rx={18} fill="rgba(236,122,162,0.14)" stroke={B.pink} strokeWidth={2} />
          <path d="M400,72 L420,80 L400,86" fill="rgba(236,122,162,0.14)" stroke={B.pink} strokeWidth={2} />
          {label(325, 81, "„Parzy!”", "middle", B.pink, fs + 4)}
        </g>
      )}

      {/* ───── stoper ───── */}
      <SvgPart id="stoper" anchor={L.narrow ? [372, L.py + 18] : [L.px + L.pw - 18, L.py + 30]}>
        {L.narrow ? (
          <>
            <rect x={10} y={L.py - 6} width={700} height={170} rx={18} fill={B.panel} stroke={B.line} />
            {label(30, L.py + 26, `stoper · zwolnione ${SLOW}×`, "start", B.muted, fsS)}
            <text x={30} y={L.py + 78} fontSize={50} fontWeight={700} fill={B.text} fontFamily={FONT}>
              {Math.round(t)} ms
            </text>
            {/* oś czasu 0–300 ms z dwoma zdarzeniami */}
            <line x1={tl.x} x2={tl.x + tl.w} y1={tl.y} y2={tl.y} stroke={B.line} strokeWidth={8} strokeLinecap="round" />
            <line x1={tl.x} x2={TX(t)} y1={tl.y} y2={tl.y} stroke={C_SPIKE} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
            {[T.withdraw, T.pain].map((ms) => (
              <line key={ms} x1={TX(ms)} x2={TX(ms)} y1={tl.y - 12} y2={tl.y + 12} stroke={B.text} strokeWidth={2} />
            ))}
            <circle cx={TX(t)} cy={tl.y} r={9} fill={C_SPIKE} />
            <text x={TX(T.withdraw) - 10} y={tl.y + 40} fontSize={fsS} fontFamily={FONT} fill={B.muted}>
              dłoń: <tspan fontWeight={700} fill={reflexColor}>{reflexValue}</tspan>
            </text>
            <text x={TX(T.pain) + 60} y={tl.y + 40} textAnchor="end" fontSize={fsS} fontFamily={FONT} fill={B.muted}>
              ból: <tspan fontWeight={700} fill={painColor}>{painValue}</tspan>
            </text>
          </>
        ) : (
          <>
            <rect x={L.px - 14} y={L.py - 10} width={L.pw + 28} height={480} rx={18} fill={B.panel} stroke={B.line} />
            {label(L.px + 6, L.py + 30, "stoper od dotknięcia", "start", B.muted, fsS)}
            <text x={L.px + 6} y={L.py + 92} fontSize={50} fontWeight={700} fill={B.text} fontFamily={FONT}>
              {Math.round(t)} ms
            </text>
            {label(L.px + 6, L.py + 124, `zwolnione ${SLOW} razy`, "start", B.dim, fsS)}
            <line x1={tl.x} x2={tl.x + tl.w} y1={tl.y} y2={tl.y} stroke={B.line} strokeWidth={8} strokeLinecap="round" />
            <line x1={tl.x} x2={TX(t)} y1={tl.y} y2={tl.y} stroke={C_SPIKE} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
            {[T.withdraw, T.pain].map((ms) => (
              <g key={ms}>
                <line x1={TX(ms)} x2={TX(ms)} y1={tl.y - 14} y2={tl.y + 14} stroke={B.text} strokeWidth={2} />
                {label(TX(ms), tl.y + 14 + fsS, String(ms), "middle", B.muted, fsS)}
              </g>
            ))}
            {label(tl.x, tl.y + 14 + fsS, "0", "start", B.dim, fsS)}
            <circle cx={TX(t)} cy={tl.y} r={9} fill={C_SPIKE} />
            {label(L.px + 6, L.py + 262, "cofnięcie dłoni", "start", B.muted, fsS)}
            <text x={L.px + 6} y={L.py + 296} fontSize={28} fontWeight={700} fill={reflexColor} fontFamily={FONT}>
              {reflexValue}
            </text>
            {label(L.px + 6, L.py + 320, "przez rdzeń kręgowy", "start", B.dim, 14)}
            {label(L.px + 6, L.py + 368, "ból „parzy!”", "start", B.muted, fsS)}
            <text x={L.px + 6} y={L.py + 402} fontSize={28} fontWeight={700} fill={painColor} fontFamily={FONT}>
              {painValue}
            </text>
            {label(L.px + 6, L.py + 426, "w korze mózgowej", "start", B.dim, 14)}
          </>
        )}
      </SvgPart>

      {/* przycisk w scenie */}
      <g
        role="button"
        tabIndex={0}
        aria-label={btnLabel}
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          touch();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            touch();
          }
        }}
      >
        <rect x={btn.x} y={btn.y} width={btn.w} height={btn.h} rx={btn.h / 2} fill={B.accent} fillOpacity={playing ? 0.08 : 0.16} stroke={B.accent} strokeWidth={2} />
        <text x={btn.x + btn.w / 2} y={btn.y + btn.h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={B.accent} fontFamily={FONT}>
          {btnLabel}
        </text>
      </g>
    </SvgStage>
  );
}
