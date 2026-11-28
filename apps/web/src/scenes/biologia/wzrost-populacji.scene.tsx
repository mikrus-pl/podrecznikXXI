/**
 * Wzrost wykładniczy populacji (2D, SVG): staw widziany z góry zarasta rzęsą wodną. Powierzchnia zajęta
 * przez rzęsę podwaja się każdego dnia, a cały staw zarasta 14. dnia (liczby z lekcji t-ii-1). Obok wykres
 * N(t) – pokrycie stawu w procentach – z tym samym dniem zaznaczonym pionową linią.
 *   – Porównanie ze wzrostem liniowym: rzęsa przybywałaby po równo, 1/14 stawu dziennie, i też zarosłaby
 *     staw 14. dnia – wtedy połowa byłaby 7. dnia (pułapka intuicji z zagadki).
 *   – Opór środowiska: wzrost logistyczny z tym samym tempem na początku (×2 na dzień) i pojemnością
 *     środowiska K = cały staw: N = K / (1 + (K/N₀ − 1)·2^(−t)). Krzywa J przechodzi w krzywą S.
 *   – Bez oporu po 14. dniu model wymagałby więcej niż 100% stawu – wzrost wykładniczy musi się skończyć.
 *
 * Elementy (id → YAML `parts`): staw, odczyt, wykres, krzywa-j, liniowy, pojemnosc, polowa.
 * Stan (`state` / `controls` / `params`):
 *   dzien      (0)     – dzień 0…dni (liczba całkowita),
 *   dni        (14)    – długość osi czasu (14 albo 20 – przy oporze środowiska),
 *   odtwarzaj  (false) – scena sama przechodzi do kolejnych dni,
 *   liniowy    (false) – pokaż wzrost liniowy (+1/14 stawu dziennie) na wykresie i w odczycie,
 *   opor       (false) – opór środowiska (pojemność K): staw zarasta według krzywej S.
 * Model deterministyczny; pokrycie dnia 0: 1/2¹⁴ stawu (jedna kępka).
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useAutoplay, useStageAspect } from "./svg-wspolne";

const FULL_DAY = 14;

const C_EXP = B.accent; // rzęsa i krzywa J – ten sam kolor
const C_LIN = B.cyan;
const C_LOG = B.sun;

/** pokrycie stawu w % */
const expCover = (t: number) => 100 * Math.pow(2, t - FULL_DAY);
const logCover = (t: number) => 100 / (1 + (Math.pow(2, FULL_DAY) - 1) * Math.pow(2, -t));
const linCover = (t: number) => Math.min(100, (100 * t) / FULL_DAY);

/** procent po polsku: 3 cyfry znaczące dla małych wartości, „≈”, gdy zaokrąglamy */
function pct(x: number) {
  let s: string;
  if (x >= 99.95 && x < 100.05) s = "100";
  else if (x >= 10) s = (Math.round(x * 10) / 10).toString();
  else if (x >= 1) s = (Math.round(x * 100) / 100).toString();
  else s = Number(x.toPrecision(3)).toString();
  const exact = Math.abs(Number(s) - x) < 1e-9;
  return `${exact ? "" : "≈ "}${s.replace(".", ",")}%`;
}

/** liście rzęsy: punkty w kole jednostkowym uporządkowane od miejsca, gdzie pojawiła się pierwsza kępka */
function makeLeaves() {
  const rnd = seeded(14);
  const pts: { u: number; v: number; d: number; rot: number; tone: number }[] = [];
  const n = 44;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const u = -1 + (2 * (i + 0.5 + (rnd() - 0.5) * 0.9)) / n;
      const v = -1 + (2 * (j + 0.5 + (rnd() - 0.5) * 0.9)) / n;
      if (u * u + v * v > 1.02) continue;
      const du = u + 0.5;
      const dv = v - 0.35;
      pts.push({ u, v, d: Math.sqrt(du * du + dv * dv) + rnd() * 0.22, rot: rnd() * 180, tone: rnd() });
    }
  pts.sort((a, b) => a.d - b.d);
  return pts;
}

export default function WzrostPopulacji() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const dni = Number(useSceneValue<number>("dni", 14)) >= 18 ? 20 : 14;
  const day = clamp(Math.round(Number(useSceneValue<number>("dzien", 0))), 0, dni);
  const lin = !!useSceneValue("liniowy", false);
  const opor = !!useSceneValue("opor", false);
  useAutoplay("odtwarzaj", "dzien", day, { min: 0, max: dni, inc: 1, ms: 900 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.3;
  const anim = scene.motion > 0;

  const leaves = useMemo(makeLeaves, []);

  const cover = opor ? logCover : (t: number) => Math.min(100, expCover(t));
  const now = cover(day);
  const prev = day > 0 ? cover(day - 1) : 0;
  const rawExp = expCover(day);
  const overflow = !opor && rawExp > 100.01;
  const nLeaves = (c: number) => (c <= 0 ? 0 : Math.max(1, Math.round((c / 100) * leaves.length)));
  const shown = nLeaves(now);
  const before = day > 0 ? nLeaves(prev) : 0;

  /* ───── układ ───── */
  const L = wide
    ? {
        vb: "0 0 960 540",
        pond: { x: 16, y: 16, w: 470, h: 410, cx: 251, cy: 221, rx: 215, ry: 180 },
        read: { x: 36, y1: 470, y2: 512, w: 430 },
        chart: { x0: 600, x1: 930, y0: 40, y1: 420 },
        fs: 22,
        big: 28,
      }
    : {
        vb: "0 0 600 620",
        pond: { x: 12, y: 8, w: 576, h: 288, cx: 300, cy: 152, rx: 272, ry: 132 },
        read: { x: 22, y1: 338, y2: 372, w: 556 },
        chart: { x0: 96, x1: 570, y0: 404, y1: 566 },
        fs: 23,
        big: 30,
      };
  const P = L.pond;
  const area = Math.PI * P.rx * P.ry;
  const lr = Math.sqrt(area / leaves.length / Math.PI) * 1.3;
  const C = L.chart;
  const yMax = 108;
  const X = (t: number) => C.x0 + (t / dni) * (C.x1 - C.x0);
  const Y = (v: number) => C.y1 - (clamp(v, 0, yMax) / yMax) * (C.y1 - C.y0);
  const path = (f: (t: number) => number, t1: number) => {
    let d = "";
    for (let t = 0; t <= t1 + 1e-9; t += 0.05) {
      const v = f(t);
      d += `${d ? "L" : "M"}${X(t).toFixed(1)},${Y(v).toFixed(1)}`;
      if (v > yMax) break;
    }
    return d;
  };
  const ticksX = dni === 20 ? [0, 5, 10, 14, 20] : [0, 2, 4, 6, 8, 10, 12, 14];

  const leaf = (i: number) => {
    const p = leaves[i]!;
    const x = P.cx + p.u * P.rx;
    const y = P.cy + p.v * P.ry;
    return (
      <ellipse
        key={i}
        cx={x.toFixed(1)}
        cy={y.toFixed(1)}
        rx={lr.toFixed(1)}
        ry={(lr * 0.72).toFixed(1)}
        transform={`rotate(${p.rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`}
        fill={mix(C_EXP, "#4b8a35", 0.25 + p.tone * 0.45)}
        stroke="#203d1c"
        strokeWidth={0.8}
      />
    );
  };

  const mainCurve = opor ? C_LOG : C_EXP;
  const headline = overflow ? "100% – staw pełny" : `${pct(now)} stawu`;
  const sub = overflow
    ? `model wykładniczy: ${pct(rawExp).replace("≈ ", "")} – brak miejsca`
    : day === 0
      ? "pierwsza kępka rzęsy"
      : `w ciągu dnia przybyło +${pct(now - prev).replace("≈ ", "")}`;

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Staw zarastający rzęsą wodną, dzień ${day}. Rzęsa zajmuje ${pct(now)} powierzchni stawu${opor ? " (z oporem środowiska)" : ""}.${lin ? ` Przy wzroście liniowym byłoby ${pct(linCover(day))}.` : ""}`}
    >
      <defs>
        <clipPath id={`${uid}-pond`}>
          <ellipse cx={P.cx} cy={P.cy} rx={P.rx} ry={P.ry} />
        </clipPath>
        <clipPath id={`${uid}-plot`}>
          <rect x={C.x0 - 6} y={C.y0 - 4} width={C.x1 - C.x0 + 12} height={C.y1 - C.y0 + 8} />
        </clipPath>
        <style>{`
          @keyframes ${uid}-in { from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); } }
          .${uid}-new ellipse { transform-box: fill-box; transform-origin: center; animation: ${uid}-in 0.7s ease-out both; }
        `}</style>
      </defs>

      {/* staw z góry */}
      <SvgPart id="staw" anchor={[P.cx + P.rx * 0.62, P.cy - P.ry * 0.7]}>
        <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={18} fill="#1d2a1f" stroke={B.line} />
        <ellipse cx={P.cx} cy={P.cy} rx={P.rx + 6} ry={P.ry + 6} fill="#3a3527" />
        <ellipse cx={P.cx} cy={P.cy} rx={P.rx} ry={P.ry} fill="#163646" />
        <g clipPath={`url(#${uid}-pond)`}>
          {[0.35, 0.6, 0.82].map((k, i) => (
            <ellipse key={i} cx={P.cx + P.rx * 0.15} cy={P.cy + P.ry * 0.1} rx={P.rx * k} ry={P.ry * k} fill="none" stroke="#2b5568" strokeWidth={1.5} opacity={0.6} />
          ))}
          <g>{Array.from({ length: Math.min(before, shown) }, (_, i) => leaf(i))}</g>
          <g key={`d${day}-${opor}`} className={anim ? `${uid}-new` : undefined}>
            {Array.from({ length: Math.max(0, shown - before) }, (_, k) => leaf(before + k))}
          </g>
        </g>
      </SvgPart>

      {/* odczyt pod stawem */}
      <SvgPart id="odczyt" anchor={[L.read.x + L.read.w - 14, L.read.y1 - 30]}>
        <text x={L.read.x} y={L.read.y1} fontSize={L.big} fontWeight={700} fill={B.text} fontFamily={FONT}>
          dzień {day}
        </text>
        <text x={L.read.x + L.read.w} y={L.read.y1} textAnchor="end" fontSize={L.big} fontWeight={700} fill={mainCurve} fontFamily={FONT}>
          {headline}
        </text>
        <text x={L.read.x} y={L.read.y2} fontSize={L.fs} fill={B.muted} fontFamily={FONT}>
          {sub}
        </text>
        {lin && (
          <text x={L.read.x + L.read.w} y={L.read.y2} textAnchor="end" fontSize={L.fs} fontWeight={600} fill={C_LIN} fontFamily={FONT}>
            liniowo: {pct(linCover(day))}
          </text>
        )}
      </SvgPart>

      {/* wykres N(t) */}
      <SvgPart id="wykres" anchor={[C.x0 + 10, C.y0 + 2]}>
        <rect x={C.x0 - (wide ? 70 : 84)} y={C.y0 - (wide ? 30 : 22)} width={C.x1 - C.x0 + (wide ? 92 : 102)} height={C.y1 - C.y0 + (wide ? 100 : 70)} rx={14} fill={B.panel} stroke={B.line} />
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={C.x0} x2={C.x1} y1={Y(v)} y2={Y(v)} stroke={B.line} strokeWidth={1} />
            <text x={C.x0 - 10} y={Y(v) + 8} textAnchor="end" fontSize={L.fs - 1} fill={B.muted} fontFamily={FONT}>
              {v}%
            </text>
          </g>
        ))}
        <line x1={C.x0} x2={C.x0} y1={C.y0} y2={C.y1} stroke={B.muted} strokeWidth={1.5} />
        <line x1={C.x0} x2={C.x1} y1={C.y1} y2={C.y1} stroke={B.muted} strokeWidth={1.5} />
        {ticksX.map((t) => (
          <text key={t} x={X(t)} y={C.y1 + (wide ? 30 : 28)} textAnchor="middle" fontSize={L.fs - 1} fill={t === FULL_DAY ? B.text : B.muted} fontFamily={FONT}>
            {t}
          </text>
        ))}
        {wide && (
          <text x={(C.x0 + C.x1) / 2} y={C.y1 + 58} textAnchor="middle" fontSize={L.fs - 2} fill={B.muted} fontFamily={FONT}>
            dzień · oś pionowa: pokrycie stawu
          </text>
        )}
      </SvgPart>

      <SvgPart id="polowa" anchor={[C.x0 + 160, Y(50) + 16]}>
        <line x1={C.x0} x2={C.x1} y1={Y(50)} y2={Y(50)} stroke={B.text} strokeWidth={1.4} strokeDasharray="6 6" opacity={0.55} />
        <text x={C.x0 + 8} y={Y(50) + 24} fontSize={L.fs - 3} fill={B.muted} fontFamily={FONT}>
          połowa stawu
        </text>
      </SvgPart>

      {opor && (
        <SvgPart id="pojemnosc" anchor={[C.x1 - 150, Y(100) - 16]}>
          <line x1={C.x0} x2={C.x1} y1={Y(100)} y2={Y(100)} stroke={C_LOG} strokeWidth={1.6} strokeDasharray="10 5" />
          <text x={C.x1 - 4} y={Y(100) - 8} textAnchor="end" fontSize={L.fs - 3} fontWeight={700} fill={C_LOG} fontFamily={FONT}>
            K – cały staw
          </text>
        </SvgPart>
      )}

      {/* dzień na wykresie */}
      <line x1={X(day)} x2={X(day)} y1={C.y0} y2={C.y1} stroke={B.text} strokeWidth={1.2} opacity={0.35} />

      <g clipPath={`url(#${uid}-plot)`}>
        {lin && (
          <SvgPart id="liniowy" anchor={[X(4), Y(linCover(4)) - 22]}>
            <path d={path(linCover, dni)} fill="none" stroke={C_LIN} strokeWidth={2} strokeDasharray="7 5" opacity={0.55} />
            <path d={path(linCover, day)} fill="none" stroke={C_LIN} strokeWidth={3} strokeDasharray="7 5" />
            <circle cx={X(day)} cy={Y(linCover(day))} r={6} fill={C_LIN} />
          </SvgPart>
        )}
        <SvgPart id="krzywa-j" anchor={[X(12.2) - 26, Y(expCover(12.2)) - 10]}>
          <path d={path(expCover, dni)} fill="none" stroke={C_EXP} strokeWidth={2} opacity={opor ? 0.3 : 0.32} strokeDasharray={opor ? "4 5" : undefined} />
          {!opor && (
            <>
              <path d={path(expCover, day)} fill="none" stroke={C_EXP} strokeWidth={3.5} />
              {Array.from({ length: Math.min(day, FULL_DAY) + 1 }, (_, t) => (
                <circle key={t} cx={X(t)} cy={Y(expCover(t))} r={t === day ? 7 : 3.5} fill={C_EXP} />
              ))}
            </>
          )}
        </SvgPart>
        {opor && (
          <g>
            <path d={path(logCover, dni)} fill="none" stroke={C_LOG} strokeWidth={2} opacity={0.32} />
            <path d={path(logCover, day)} fill="none" stroke={C_LOG} strokeWidth={3.5} />
            <circle cx={X(day)} cy={Y(logCover(day))} r={7} fill={C_LOG} />
          </g>
        )}
      </g>
      {/* krzywa J ucieka ponad 100% – brak miejsca */}
      {!opor && dni > FULL_DAY && (
        <g>
          <path d={`M${X(14.12)} ${C.y0 + 10} l-7 9 m7 -9 l7 9`} stroke={C_EXP} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* legenda w pustym lewym górnym rogu wykresu */}
      {(() => {
        const rows: { label: string; color: string; dash?: string; dim?: boolean }[] = opor
          ? [
              { label: "z oporem środowiska", color: C_LOG },
              { label: "bez oporu (×2 co dzień)", color: C_EXP, dash: "4 5", dim: true },
            ]
          : [
              { label: "×2 co dzień", color: C_EXP },
              ...(lin ? [{ label: "+1/14 stawu co dzień", color: C_LIN, dash: "7 5" }] : []),
              ...(dni > FULL_DAY ? [{ label: "dzień 15: 200% stawu?", color: C_EXP, dash: "1 7", dim: true }] : []),
            ];
        const lx = C.x0 + 14;
        const ly = Y(100) + (wide ? 26 : 22);
        const dy = wide ? 30 : 27;
        return (
          <g fontFamily={FONT}>
            {rows.map((r, i) => (
              <g key={r.label} opacity={r.dim ? 0.75 : 1}>
                <line x1={lx} x2={lx + 30} y1={ly + i * dy - 7} y2={ly + i * dy - 7} stroke={r.color} strokeWidth={3} strokeDasharray={r.dash} />
                <text x={lx + 40} y={ly + i * dy} fontSize={L.fs - 3} fontWeight={700} fill={r.color}>
                  {r.label}
                </text>
              </g>
            ))}
          </g>
        );
      })()}
    </SvgStage>
  );
}
