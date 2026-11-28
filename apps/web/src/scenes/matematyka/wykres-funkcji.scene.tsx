/**
 * Wykres funkcji – czytanie jak mapy (SVG).
 *
 * Dwa wykresy do wyboru (`funkcja`):
 * - „doba” – temperatura powietrza o godzinie x (przykład z lekcji): na nim pokazujemy sześć rzeczy, które
 *   odczytuje się z każdego wykresu (dziedzina, zbiór wartości, miejsca zerowe, monotoniczność, znak, ekstrema),
 * - „liniowa” – f(x) = ax + b z suwakami a i b: schodek „+1 w prawo → +a w górę”, punkt (0, b), miejsce zerowe.
 *
 * Zasada dwóch osi jest w kolorach: wszystko, co czytamy z osi x, jest niebieskie; z osi y – fioletowe.
 * Punkt odczytu przeciąga się palcem/myszą (albo suwakiem `x`): najpierw idziemy po osi x, potem w górę do wykresu
 * i w bok do osi y.
 *
 * Elementy (id → YAML `parts`): os-x, os-y, wykres, punkt, dziedzina, zbior-wartosci, miejsca-zerowe,
 * monotonicznosc, znak, ekstrema, wyraz-wolny, schodek.
 * Stan: funkcja ("doba" | "liniowa"), pokaz ("odczyt" | "dziedzina" | "zbior" | "zera" | "monotonicznosc" | "znak" |
 * "ekstrema" | "nic"), x (argument do odczytu), a, b (funkcja liniowa).
 */
import { useMemo, useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 540;

/* ───────── temperatura w ciągu doby: gładka krzywa przez punkty węzłowe (monotoniczna – bez „przestrzeleń”) ───────── */

const WEZLY: [number, number][] = [
  [0, 2],
  [4, 0],
  [6, -2],
  [9, 0],
  [15, 8],
  [24, 1],
];

/** Interpolacja Fritscha–Carlsona: między węzłami krzywa tylko rośnie albo tylko maleje. */
function monotonicSpline(pts: [number, number][]) {
  const n = pts.length;
  const dx = pts.slice(1).map((p, i) => p[0] - pts[i]![0]);
  const sec = pts.slice(1).map((p, i) => (p[1] - pts[i]![1]) / dx[i]!);
  const m = pts.map((_, i) => {
    if (i === 0) return sec[0]!;
    if (i === n - 1) return sec[n - 2]!;
    const a = sec[i - 1]!;
    const b = sec[i]!;
    if (a * b <= 0) return 0;
    return (3 * (dx[i - 1]! + dx[i]!)) / ((2 * dx[i]! + dx[i - 1]!) / a + (dx[i]! + 2 * dx[i - 1]!) / b);
  });
  return (x: number) => {
    let i = 0;
    while (i < n - 2 && x > pts[i + 1]![0]) i++;
    const [x0, y0] = pts[i]!;
    const [x1, y1] = pts[i + 1]!;
    const h = x1 - x0;
    const t = (x - x0) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m[i]! + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m[i + 1]!;
  };
}
const temp = monotonicSpline(WEZLY);

/* ───────── pomocnicze ───────── */

function formulaLiniowa(a: number, b: number) {
  const ax = a === 0 ? "" : a === 1 ? "x" : a === -1 ? "−x" : `${liczba(a)}x`;
  if (!ax) return `f(x) = ${liczba(b)}`;
  if (b === 0) return `f(x) = ${ax}`;
  return `f(x) = ${ax} ${b > 0 ? "+" : "−"} ${liczba(Math.abs(b))}`;
}

type Pokaz = "odczyt" | "dziedzina" | "zbior" | "zera" | "monotonicznosc" | "znak" | "ekstrema" | "nic";

export default function WykresFunkcji() {
  const scene = useScene();
  const funkcja = String(useSceneValue("funkcja", "doba")) === "liniowa" ? "liniowa" : "doba";
  const pokaz = String(useSceneValue("pokaz", "odczyt")) as Pokaz;
  const a = Number(useSceneValue("a", 2));
  const b = Number(useSceneValue("b", -6));
  const xVal = Number(useSceneValue("x", funkcja === "doba" ? 14 : 2));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 480, 960);
  const narrow = W < 640;
  const fz = narrow ? 1.25 : 1; // na telefonie rysunek jest pomniejszany – podpisy większe
  const dragging = useRef(false);

  // element widać, gdy pokazuje go krok/kontrolka albo gdy uczeń wybrał go w „Odkrywaj”
  const sel = scene.active ?? scene.focus;
  const show = (what: Pokaz, part: string) => pokaz === what || sel === part;

  /* ── obszar wykresu i skale ── */
  const L = narrow ? 58 : 76;
  const R = W - 26;
  const T = 74;
  const B = H - (narrow ? 112 : 96);
  const pw = R - L;
  const ph = B - T;

  let xr: [number, number];
  let yr: [number, number];
  if (funkcja === "doba") {
    xr = [-1.6, 25.4];
    yr = [-4.6, 10.6];
  } else {
    // te same jednostki na obu osiach, żeby nachylenie prostej było prawdziwe
    const unit = Math.min(pw / 13, ph / 15);
    const xs = pw / unit / 2;
    const ys = ph / unit / 2;
    xr = [-xs, xs];
    yr = [-ys, ys];
  }
  const X = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * pw;
  const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * ph;
  const ux = pw / (xr[1] - xr[0]);
  const x0px = X(0);
  const y0px = Y(0);

  const f = funkcja === "doba" ? temp : (x: number) => a * x + b;
  const domain: [number, number] = funkcja === "doba" ? [0, 24] : [xr[0], xr[1]];

  /* ── krzywa ── */
  const pathFor = (from: number, to: number, n = 120) => {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n;
      d += `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`;
    }
    return d;
  };
  const curve = useMemo(() => pathFor(domain[0], domain[1], funkcja === "doba" ? 240 : 2), [funkcja, a, b, W]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── siatka i podziałka ── */
  const xStep = funkcja === "doba" ? 3 : ux < 26 ? 2 : 1;
  const yStep = funkcja === "doba" ? 2 : ux < 26 ? 2 : 1;
  const xTicks: number[] = [];
  for (let v = Math.ceil(xr[0] / xStep) * xStep; v <= xr[1]; v += xStep) xTicks.push(v);
  const yTicks: number[] = [];
  for (let v = Math.ceil(yr[0] / yStep) * yStep; v <= yr[1]; v += yStep) yTicks.push(v);
  const xLabelEvery = funkcja === "doba" ? (narrow ? 2 : 1) : 1;

  /* ── odczyt ── */
  const inDomain = xVal >= domain[0] - 1e-9 && xVal <= domain[1] + 1e-9;
  const fx = inDomain ? f(xVal) : NaN;
  const px = X(Math.min(xr[1], Math.max(xr[0], xVal)));
  const py = Number.isFinite(fx) ? Y(Math.min(yr[1], Math.max(yr[0], fx))) : y0px;

  const setX = (clientX: number, clientY: number) => {
    const p = svgPoint(svgRef.current, clientX, clientY);
    if (!p) return;
    const raw = xr[0] + ((p.x - L) / pw) * (xr[1] - xr[0]);
    const lo = funkcja === "doba" ? 0 : Math.ceil(xr[0] * 2) / 2;
    const hi = funkcja === "doba" ? 24 : Math.floor(xr[1] * 2) / 2;
    const v = Math.min(hi, Math.max(lo, Math.round(raw * 2) / 2));
    if (v !== xVal) scene.setValue("x", v);
  };
  const dragProps = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setX(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (dragging.current) setX(e.clientX, e.clientY);
    },
    onPointerUp: () => {
      dragging.current = false;
    },
    onPointerCancel: () => {
      dragging.current = false;
    },
  };

  /* ── funkcja liniowa: schodek, punkt (0, b), miejsce zerowe ── */
  // schodek „+1 w prawo, +a w górę”: blisko x = 2, z dala od osi y, cały w kadrze
  let xs0 = 1;
  if (funkcja === "liniowa") {
    const fits = (x: number) => [f(x), f(x + 1)].every((v) => v > yr[0] + 1.2 && v < yr[1] - 1.2);
    const cands: number[] = [];
    for (let x = Math.ceil(xr[0] + 1); x <= Math.floor(xr[1] - 2); x++) if (x !== 0 && x !== -1 && fits(x)) cands.push(x);
    cands.sort((p, q) => Math.abs(p - 2) - Math.abs(q - 2));
    xs0 = cands[0] ?? 1;
  }
  const zeroLin = funkcja === "liniowa" && a !== 0 ? -b / a : null;
  const zeroVisible = zeroLin !== null && zeroLin > xr[0] && zeroLin < xr[1];

  /* ── teksty w pasku pod wykresem ── */
  let info: { t: string; c: string }[] = [];
  if (funkcja === "doba") {
    if (pokaz === "odczyt" || pokaz === "nic")
      info = inDomain
        ? [
            { t: `o godzinie x = ${liczba(xVal)}`, c: P.x },
            { t: `temperatura f(x) ≈ ${liczba(fx, 1)} °C`, c: P.y },
          ]
        : [{ t: "poza dziedziną – funkcja nie ma tu wartości", c: P.warn }];
    if (pokaz === "dziedzina") info = [{ t: "D = ⟨0; 24⟩", c: P.x }, { t: "cień wykresu na osi x", c: P.muted }];
    if (pokaz === "zbior") info = [{ t: "ZW = ⟨−2; 8⟩", c: P.y }, { t: "cień wykresu na osi y", c: P.muted }];
    if (pokaz === "zera") info = [{ t: "miejsca zerowe: x = 4 i x = 9", c: P.x }, { t: "to liczby z osi x, nie punkty", c: P.muted }];
    if (pokaz === "monotonicznosc")
      info = [
        { t: "maleje dla x ∈ ⟨0; 6⟩ i x ∈ ⟨15; 24⟩", c: P.warn },
        { t: "rośnie dla x ∈ ⟨6; 15⟩", c: P.accent },
      ];
    if (pokaz === "znak")
      info = [
        { t: "f(x) > 0 dla x ∈ ⟨0; 4) ∪ (9; 24⟩", c: P.accent },
        { t: "f(x) < 0 dla x ∈ (4; 9)", c: P.warn },
      ];
    if (pokaz === "ekstrema")
      info = [
        { t: "największa: 8 (dla x = 15)", c: P.y },
        { t: "najmniejsza: −2 (dla x = 6)", c: P.y },
      ];
  } else {
    info = [
      { t: a > 0 ? `a = ${liczba(a)} > 0: rośnie` : a < 0 ? `a = ${liczba(a)} < 0: maleje` : "a = 0: stała", c: a > 0 ? P.accent : a < 0 ? P.warn : P.muted },
      { t: zeroLin !== null ? `miejsce zerowe x₀ = ${liczba(zeroLin)}` : b === 0 ? "każde x jest miejscem zerowym" : "brak miejsca zerowego", c: P.x },
    ];
  }

  /* ── znak funkcji: pole między wykresem a osią x ── */
  const areaPath = useMemo(() => {
    if (funkcja !== "doba") return "";
    return `${pathFor(0, 24, 240)}L${X(24).toFixed(1)},${y0px.toFixed(1)}L${X(0).toFixed(1)},${y0px.toFixed(1)}Z`;
  }, [funkcja, W]); // eslint-disable-line react-hooks/exhaustive-deps

  const pill = (x: number, y: number, text: string, color: string, anchor: "start" | "middle" | "end" = "middle") => {
    const fs = 17 * fz;
    const w = text.length * fs * 0.57 + 22;
    const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
    return (
      <g pointerEvents="none">
        <rect x={x0} y={y - fs} width={w} height={fs * 2} rx={fs} fill={P.panel} stroke={color} strokeWidth={2} />
        <text x={x0 + w / 2} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={color} fontFamily={FONT}>
          {text}
        </text>
      </g>
    );
  };

  const monoSegs: { from: number; to: number; up: boolean }[] = [
    { from: 0, to: 6, up: false },
    { from: 6, to: 15, up: true },
    { from: 15, to: 24, up: false },
  ];

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={funkcja === "doba" ? "Wykres temperatury powietrza w ciągu doby" : `Wykres funkcji liniowej ${formulaLiniowa(a, b)}`}
      style={{ touchAction: "none" }}
    >
      <defs>
        <clipPath id="wf-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
        <clipPath id="wf-above">
          <rect x={L} y={T} width={pw} height={Math.max(0, y0px - T)} />
        </clipPath>
        <clipPath id="wf-below">
          <rect x={L} y={y0px} width={pw} height={Math.max(0, B - y0px)} />
        </clipPath>
      </defs>

      {/* tło do przeciągania punktu odczytu – pod wszystkim, żeby nie zasłaniało elementów */}
      <rect x={L} y={T} width={pw} height={ph} fill="transparent" style={{ cursor: "ew-resize" }} {...dragProps} />

      {/* siatka */}
      <g clipPath="url(#wf-plot)" pointerEvents="none">
        {xTicks.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} strokeWidth={1} />
        ))}
        {yTicks.map((v) => (
          <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} strokeWidth={1} />
        ))}
      </g>

      {/* ── znak funkcji ── */}
      {funkcja === "doba" && (
        <SvgPart id="znak" anchor={[X(19.5), Y(2.2)]}>
          <g opacity={show("znak", "znak") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            <path d={areaPath} fill={P.accent} fillOpacity={0.16} clipPath="url(#wf-above)" />
            <path d={areaPath} fill={P.warn} fillOpacity={0.2} clipPath="url(#wf-below)" />
            <text x={X(19)} y={Y(2.4)} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              f(x) &gt; 0
            </text>
            <text x={X(6.5)} y={Y(-3.4)} textAnchor="middle" fontSize={16 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              f(x) &lt; 0
            </text>
          </g>
        </SvgPart>
      )}

      {/* ── dziedzina: cień wykresu na osi x ── */}
      {funkcja === "doba" && (
        <SvgPart id="dziedzina" anchor={[X(12), y0px + 30]}>
          <g opacity={show("dziedzina", "dziedzina") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            <rect x={X(0)} y={T} width={X(24) - X(0)} height={ph} fill={P.x} fillOpacity={0.07} />
            <line x1={X(0)} x2={X(24)} y1={y0px} y2={y0px} stroke={P.x} strokeWidth={8} strokeLinecap="round" opacity={0.9} />
            <circle cx={X(0)} cy={y0px} r={7} fill={P.x} />
            <circle cx={X(24)} cy={y0px} r={7} fill={P.x} />
          </g>
        </SvgPart>
      )}

      {/* ── zbiór wartości: cień wykresu na osi y ── */}
      {funkcja === "doba" && (
        <SvgPart id="zbior-wartosci" anchor={[x0px - 30, Y(3)]}>
          <g opacity={show("zbior", "zbior-wartosci") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            <rect x={x0px} y={Y(8)} width={X(24) - x0px} height={Y(-2) - Y(8)} fill={P.y} fillOpacity={0.09} />
            <line x1={x0px} x2={x0px} y1={Y(8)} y2={Y(-2)} stroke={P.y} strokeWidth={8} strokeLinecap="round" opacity={0.95} />
            <circle cx={x0px} cy={Y(8)} r={7} fill={P.y} />
            <circle cx={x0px} cy={Y(-2)} r={7} fill={P.y} />
          </g>
        </SvgPart>
      )}

      {/* ── osie ── */}
      <SvgPart id="os-x" anchor={[R - 18, y0px - 34]}>
        <line x1={L - 6} x2={R} y1={y0px} y2={y0px} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${R + 2},${y0px} l-14,-7 v14 Z`} fill={P.line} />
        <rect x={L} y={y0px - 12} width={pw} height={24} fill="transparent" />
        {xTicks.map((v, i) =>
          v === 0 ? null : (
            <g key={`tx${v}`} pointerEvents="none">
              <line x1={X(v)} x2={X(v)} y1={y0px - 5} y2={y0px + 5} stroke={P.line} strokeWidth={1.5} />
              {i % xLabelEvery === 0 && (
                <text x={X(v)} y={y0px + 24} textAnchor="middle" fontSize={15 * fz} fill={P.muted} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              )}
            </g>
          ),
        )}
        <text x={R - 4} y={y0px + 28} textAnchor="end" fontSize={17} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
          {funkcja === "doba" && !narrow ? "x (godzina)" : "x"}
        </text>
      </SvgPart>

      <SvgPart id="os-y" anchor={[x0px + 34, T + 8]}>
        <line x1={x0px} x2={x0px} y1={B + 6} y2={T - 8} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${x0px},${T - 12} l-7,14 h14 Z`} fill={P.line} />
        <rect x={x0px - 12} y={T} width={24} height={ph} fill="transparent" />
        {yTicks.map((v) =>
          v === 0 ? null : (
            <g key={`ty${v}`} pointerEvents="none">
              <line x1={x0px - 5} x2={x0px + 5} y1={Y(v)} y2={Y(v)} stroke={P.line} strokeWidth={1.5} />
              <text x={x0px - 10} y={Y(v) + 5} textAnchor="end" fontSize={15 * fz} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            </g>
          ),
        )}
        <text x={x0px + 12} y={T - 2} fontSize={17} fontWeight={700} fill={P.y} fontFamily={FONT} pointerEvents="none">
          {funkcja === "doba" && !narrow ? "y (°C)" : "y"}
        </text>
      </SvgPart>
      <text x={x0px - 8} y={y0px + 22} textAnchor="end" fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        0
      </text>

      {/* ── wykres ── */}
      <SvgPart id="wykres" anchor={funkcja === "doba" ? [X(15), Y(8) - 30] : [X(Math.min(xr[1] - 1, 3)), Y(f(Math.min(xr[1] - 1, 3))) - 30]}>
        <g clipPath="url(#wf-plot)">
          <path d={curve} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <path d={curve} fill="none" stroke="transparent" strokeWidth={22} />
        </g>
        {funkcja === "doba" && (
          <>
            <circle cx={X(0)} cy={Y(f(0))} r={5} fill={P.text} />
            <circle cx={X(24)} cy={Y(f(24))} r={5} fill={P.text} />
          </>
        )}
      </SvgPart>

      {/* ── monotoniczność: przedziały na osi x ── */}
      {funkcja === "doba" && (
        <SvgPart id="monotonicznosc" anchor={[X(10.5), Y(4.5) - 26]}>
          <g opacity={show("monotonicznosc", "monotonicznosc") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            {monoSegs.map((s) => (
              <path key={`c${s.from}`} d={pathFor(s.from, s.to, 90)} fill="none" stroke={s.up ? P.accent : P.warn} strokeWidth={4.5} strokeLinecap="round" />
            ))}
            {monoSegs.map((s) => (
              <line key={s.from} x1={X(s.from) + 3} x2={X(s.to) - 3} y1={y0px} y2={y0px} stroke={s.up ? P.accent : P.warn} strokeWidth={6} strokeLinecap="round" />
            ))}
            <text x={X(10.6)} y={Y(4.4) - 4} textAnchor="end" fontSize={24} fill={P.accent} fontFamily={FONT}>
              ↗
            </text>
            <text x={X(2.4)} y={Y(1.6)} textAnchor="middle" fontSize={24} fill={P.warn} fontFamily={FONT}>
              ↘
            </text>
            <text x={X(19.8)} y={Y(6) - 2} textAnchor="start" fontSize={24} fill={P.warn} fontFamily={FONT}>
              ↘
            </text>
          </g>
        </SvgPart>
      )}

      {/* ── miejsca zerowe ── */}
      {funkcja === "doba" && (
        <SvgPart id="miejsca-zerowe" anchor={[X(6.5), y0px - 40]}>
          <g opacity={show("zera", "miejsca-zerowe") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            {[4, 9].map((z) => (
              <g key={z}>
                <circle cx={X(z)} cy={y0px} r={11} fill="none" stroke={P.x} strokeWidth={3} />
                <circle cx={X(z)} cy={y0px} r={5} fill={P.x} />
                <text x={X(z)} y={y0px - 20} textAnchor="middle" fontSize={16 * fz} fontWeight={700} fill={P.x} fontFamily={FONT}>
                  {z}
                </text>
              </g>
            ))}
          </g>
        </SvgPart>
      )}

      {/* ── wartość największa i najmniejsza ── */}
      {funkcja === "doba" && (
        <SvgPart id="ekstrema" anchor={[X(15) + 34, Y(8) + 2]}>
          <g opacity={show("ekstrema", "ekstrema") ? 1 : 0} style={{ transition: "opacity .4s" }}>
            <line x1={x0px} x2={X(15)} y1={Y(8)} y2={Y(8)} stroke={P.y} strokeWidth={2} strokeDasharray="5 6" />
            <line x1={x0px} x2={X(6)} y1={Y(-2)} y2={Y(-2)} stroke={P.y} strokeWidth={2} strokeDasharray="5 6" />
            <circle cx={X(15)} cy={Y(8)} r={8} fill={P.y} />
            <circle cx={X(6)} cy={Y(-2)} r={8} fill={P.y} />
            <text x={x0px + 10} y={Y(8) - 10} fontSize={16 * fz} fontWeight={700} fill={P.y} fontFamily={FONT}>
              8
            </text>
            <text x={x0px + 10} y={Y(-2) + 22} fontSize={16 * fz} fontWeight={700} fill={P.y} fontFamily={FONT}>
              −2
            </text>
          </g>
        </SvgPart>
      )}

      {/* ── funkcja liniowa: wyraz wolny, schodek, miejsce zerowe ── */}
      {funkcja === "liniowa" && (
        <>
          <SvgPart id="schodek" anchor={[X(xs0 + 1) + 30, Y(f(xs0) + a / 2)]}>
            <g clipPath="url(#wf-plot)">
              <line x1={X(xs0)} x2={X(xs0 + 1)} y1={Y(f(xs0))} y2={Y(f(xs0))} stroke={P.x} strokeWidth={4} strokeLinecap="round" />
              <line x1={X(xs0 + 1)} x2={X(xs0 + 1)} y1={Y(f(xs0))} y2={Y(f(xs0 + 1))} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
            </g>
            <text x={(X(xs0) + X(xs0 + 1)) / 2} y={Y(f(xs0)) + (a >= 0 ? 24 : -12)} textAnchor="middle" fontSize={16 * fz} fontWeight={700} fill={P.x} fontFamily={FONT}>
              +1
            </text>
            <text x={X(xs0 + 1) + 10} y={(Y(f(xs0)) + Y(f(xs0 + 1))) / 2 + 6} fontSize={16 * fz} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {a >= 0 ? `+${liczba(a)}` : liczba(a)}
            </text>
          </SvgPart>
          <SvgPart id="wyraz-wolny" anchor={[x0px - 34, Y(Math.max(yr[0] + 0.6, Math.min(yr[1] - 0.6, b)))]}>
            {b > yr[0] && b < yr[1] && (
              <>
                <circle cx={x0px} cy={Y(b)} r={9} fill={P.y} />
                <text x={x0px + 14} y={Y(b) + (a > 0 ? 22 : -12)} fontSize={16 * fz} fontWeight={700} fill={P.y} fontFamily={FONT}>
                  (0, {liczba(b)})
                </text>
              </>
            )}
          </SvgPart>
          <SvgPart id="miejsca-zerowe" anchor={zeroVisible ? [X(zeroLin!), y0px + 44] : [R - 30, y0px + 44]}>
            {zeroVisible && (
              <>
                <circle cx={X(zeroLin!)} cy={y0px} r={11} fill="none" stroke={P.x} strokeWidth={3} />
                <circle cx={X(zeroLin!)} cy={y0px} r={5} fill={P.x} />
              </>
            )}
          </SvgPart>
        </>
      )}

      {/* ── punkt odczytu: najpierw oś x, potem wykres, potem oś y ── */}
      <SvgPart id="punkt" anchor={[px + 30, py - 34]}>
        <g opacity={show("odczyt", "punkt") || (funkcja === "liniowa" && pokaz !== "nic") ? 1 : 0} style={{ transition: "opacity .35s" }}>
          {Number.isFinite(fx) ? (
            <>
              <line x1={px} x2={px} y1={y0px} y2={py} stroke={P.x} strokeWidth={2.5} strokeDasharray="6 6" />
              <line x1={px} x2={x0px} y1={py} y2={py} stroke={P.y} strokeWidth={2.5} strokeDasharray="6 6" />
              <circle cx={x0px} cy={py} r={6} fill={P.y} />
              <circle cx={px} cy={py} r={11} fill={P.accent} stroke="#0b0a17" strokeWidth={3} />
            </>
          ) : (
            <line x1={px} x2={px} y1={T} y2={B} stroke={P.warn} strokeWidth={2} strokeDasharray="4 8" />
          )}
          <circle cx={px} cy={y0px} r={8} fill={P.x} stroke="#0b0a17" strokeWidth={2.5} />
          {/* uchwyt do przeciągania */}
          <circle cx={px} cy={py} r={26} fill="transparent" style={{ cursor: "grab" }} {...dragProps} />
          <circle cx={px} cy={y0px} r={22} fill="transparent" style={{ cursor: "grab" }} {...dragProps} />
        </g>
      </SvgPart>

      {/* ── nagłówek: wzór ── */}
      <text x={18} y={36} fontSize={narrow ? 19 : 22} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {funkcja === "doba" ? (narrow ? "temperatura o godzinie x" : "f(x) – temperatura o godzinie x") : formulaLiniowa(a, b)}
      </text>
      {funkcja === "liniowa" && (
        <text x={18} y={60} fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          a = {liczba(a)} · b = {liczba(b)}
        </text>
      )}

      {/* ── pasek odczytu pod wykresem ── */}
      <g pointerEvents="none">
        {narrow ? (
          info.map((s, i) => (
            <text key={i} x={W / 2} y={B + 44 + i * 28} textAnchor="middle" fontSize={20} fontWeight={600} fill={s.c} fontFamily={FONT}>
              {s.t}
            </text>
          ))
        ) : (
          <text x={W / 2} y={B + 60} textAnchor="middle" fontSize={17} fontWeight={600} fontFamily={FONT}>
            {info.map((s, i) => (
              <tspan key={i} fill={s.c}>
                {i > 0 ? "   ·   " : ""}
                {s.t}
              </tspan>
            ))}
          </text>
        )}
      </g>
      {/* podpisy odczytu przy osiach */}
      {(show("odczyt", "punkt") || (funkcja === "liniowa" && pokaz !== "nic")) && (
        <>
          {pill(px, Math.min(B + 18, y0px + 50), `x = ${liczba(xVal)}`, P.x)}
          {Number.isFinite(fx) && pill(x0px - 10, py, liczba(fx, 1), P.y, "end")}
        </>
      )}
    </SvgStage>
  );
}
