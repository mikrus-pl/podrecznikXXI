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
 *
 * Dodatkowa wartość `funkcja: "logarytm"` (zespół R2a, LO 2 rozsz. „funkcja-logarytmiczna-i-symetrie-wykresow”;
 * pozostałe wartości działają bez zmian): wykres f(x) = log_a x (biały) z suwakiem podstawy `podstawa`
 * (także a < 1; a = 1 – ostrzeżenie), stałe punkty (1, 0) i (a, 1), asymptota x = 0. Obraz (akcent):
 * g(x) = sy · f(sx · (x − p)) – `odbicie` ("brak" | "ox" → −f(x) | "oy" → f(−x) | "oba" → −f(−x)) i przesunięcie
 * poziome `p` (np. log₂(−x + 3) = log₂(−(x − 3)): odbicie względem OY, potem 3 w prawo). Przejście jest animowane:
 * każdy punkt (x, y) wykresu jedzie do (p + sx·x, sy·y), więc widać, która współrzędna zmienia znak.
 * `px` – punkt P = (px, f(px)) i jego obraz P′ ze strzałką (punkt P można też przeciągać po wykresie).
 * `porownaj` – druga funkcja log_b x o podstawie `porownaj` (fiolet), np. 10 – kontrprzykład z laboratorium.
 * `srodek` – x środka kadru (domyślnie 3; przy odbiciach względem OY np. 0,5).
 * Elementy: "wykres", "obraz", "asymptota", "punkt-1-0", "punkt-a-1", "punkt", "dziedzina", "drugi", "os-x", "os-y".
 *
 * Dodatkowa wartość `funkcja: "pierwiastek"` (zespół M1c, LO 1 rozsz. „przeksztalcenia-wykresow-i-zlozenia-funkcji”;
 * pozostałe wartości działają bez zmian): wykres f(x) = √x (biały) i trzy punkty z lekcji (0, 0), (1, 1), (4, 2).
 * Obraz (akcent): y = sy · √(sx · (x − p)) + q – `odbicie` ("brak" | "ox" | "oy" | "oba", jak wyżej), przesunięcie
 * poziome `p` i pionowe `q`. Każdy punkt (x, y) jedzie do (p + sx·x, sy·y + q) – przejście animowane, strzałki od
 * punktów do ich obrazów, obrazy podpisane współrzędnymi. Dziedzina obrazu – niebieski pas na osi x, zbiór wartości –
 * fioletowy pas na osi y, oba też w zapisie pod wykresem. `odbicie0`, `p0`, `q0` – poprzedni etap ciągu przekształceń
 * (przerywany wykres): strzałki biegną wtedy od jego punktów, a nie od punktów f (etapy przykładu z lekcji).
 * `srodek` – x środka kadru (domyślnie 0). Elementy: "wykres", "obraz", "poprzedni", "punkty", "dziedzina",
 * "zbior-wartosci", "os-x", "os-y".
 */
import { useMemo, useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useStepLocal } from "./zegar-skoki-wspolne";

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

function WykresDobaLiniowa() {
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

/* ═════════════════════════ funkcja logarytmiczna i odbicia wykresu ═════════════════════════ */

const LH = 480;
/** (4, 2) dla liczb całkowitych (jak w lekcji), (0,5; −1) dla ułamków dziesiętnych */
const punktTxt = (q: [number, number]) => {
  const t = q.map((v) => liczba(v));
  return q.every((v) => Math.abs(v - Math.round(v)) < 1e-9) ? `(${t[0]}, ${t[1]})` : `(${t[0]}; ${t[1]})`;
};
/** zapis podstawy: 1/2, 1/3, 10, 2, 0,8 … */
function podst(a: number): string {
  for (const d of [2, 3, 4, 5, 10]) if (Math.abs(a * d - 1) < 1e-6) return `1/${d}`;
  return liczba(a, 2);
}
function LogTxt({ a, inner, fs, minus = false }: { a: number; inner: string; fs: number; minus?: boolean }) {
  const paren = inner !== "x";
  return (
    <>
      {minus ? "−" : ""}log
      <tspan baselineShift="sub" fontSize={fs * 0.66}>
        {podst(a)}
      </tspan>
      {paren ? `(${inner})` : ` ${inner}`}
    </>
  );
}

function WykresLogarytmu() {
  const scene = useScene();
  const aRaw = Number(useSceneValue("podstawa", 2));
  const odb = String(useSceneValue("odbicie", "brak"));
  const pIn = Number(useSceneValue("p", 0)) || 0;
  const pxIn = Number(useSceneValue("px", 0)) || 0;
  const por = Number(useSceneValue("porownaj", 0)) || 0;
  const xcIn = Number(useSceneValue("srodek", 3));
  const [pxLoc, setPxLoc] = useStepLocal<number | null>(null, `${odb}|${pIn}|${pxIn}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, LH, 360, 960);
  const narrow = W < 640;
  const a = Math.max(0.1, Math.min(10, aRaw || 2));
  const zlaPodstawa = Math.abs(a - 1) < 0.02;
  const sxT = odb === "oy" || odb === "oba" ? -1 : 1;
  const syT = odb === "ox" || odb === "oba" ? -1 : 1;
  const tw = useTween([sxT, syT, pIn], 3.2, scene.motion !== 0);
  const sx = tw[0] ?? sxT;
  const sy = tw[1] ?? syT;
  const p = tw[2] ?? pIn;
  const jestObraz = sxT !== 1 || syT !== 1 || Math.abs(pIn) > 1e-9 || Math.abs(sx - 1) > 1e-3 || Math.abs(sy - 1) > 1e-3 || Math.abs(p) > 1e-3;
  const f = (x: number) => Math.log(x) / Math.log(a);

  /* ── układ: te same jednostki na obu osiach ── */
  const L = 16;
  const R = W - 16;
  const T = narrow ? 92 : 78;
  const B = LH - (narrow ? 70 : 56);
  const pw = R - L;
  const ph = B - T;
  const unit = Math.min(pw / 15, ph / 9);
  const xc = Number.isFinite(xcIn) ? xcIn : 3; // środek kadru (stały w całym osadzeniu – osie nie skaczą)
  const xr: [number, number] = [xc - pw / unit / 2, xc + pw / unit / 2];
  const yr: [number, number] = [-ph / unit / 2, ph / unit / 2];
  const X = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * pw;
  const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * ph;
  const x0 = X(0);
  const y0 = Y(0);
  const clampY = (v: number) => Math.max(yr[0] - 2, Math.min(yr[1] + 2, v));

  // próbki wykresu f: gęsto przy zerze (asymptota)
  const probki: [number, number][] = [];
  const xMax = Math.max(Math.abs(xr[0]), Math.abs(xr[1])) + Math.abs(pIn) + 1;
  const n = 260;
  for (let i = 0; i <= n; i++) {
    const x = Math.exp(Math.log(1e-4) + (Math.log(xMax) - Math.log(1e-4)) * (i / n));
    probki.push([x, f(x)]);
  }
  const sciezka = (map: (q: [number, number]) => [number, number]) =>
    zlaPodstawa ? "" : probki.map((q, i) => {
      const [u, v] = map(q);
      return `${i ? "L" : "M"}${X(u).toFixed(1)},${Y(clampY(v)).toFixed(1)}`;
    }).join("");
  const dF = sciezka((q) => q);
  const dG = sciezka(([x, y]) => [p + sx * x, sy * y]);
  const dPor = por > 0 && Math.abs(por - 1) > 0.02 ? probki.map(([x], i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(clampY(Math.log(x) / Math.log(por))).toFixed(1)}`).join("") : "";

  // punkt P i jego obraz
  const pxDom = pxLoc ?? pxIn;
  const pokazP = pxDom > 0;
  const Pf: [number, number] = [pxDom, pokazP ? f(pxDom) : 0];
  const Pg: [number, number] = [p + sx * Pf[0], sy * Pf[1]];
  const dragging = useRef(false);
  const ustawP = (cx: number, cy: number) => {
    const q = svgPoint(svgRef.current, cx, cy);
    if (!q) return;
    const v = xr[0] + ((q.x - L) / pw) * (xr[1] - xr[0]);
    const r = Math.round(Math.max(0.25, Math.min(xr[1] - 0.5, v)) * 4) / 4;
    if (r !== pxDom) setPxLoc(r);
  };

  /* ── siatka ── */
  const xt: number[] = [];
  for (let v = Math.ceil(xr[0]); v <= xr[1]; v++) if (v !== 0) xt.push(v);
  const yt: number[] = [];
  for (let v = Math.ceil(yr[0]); v <= yr[1]; v++) if (v !== 0) yt.push(v);
  const labelEvery = unit < 26 ? 2 : 1;

  /* ── opis obrazu ── */
  const sxs = sxT === -1;
  const inner = sxs ? (pIn ? `−x + ${liczba(pIn)}` : "−x") : pIn ? `x ${pIn > 0 ? "−" : "+"} ${liczba(Math.abs(pIn))}` : "x";
  const dziedz = sxs ? `(−∞; ${liczba(pIn)})` : `(${liczba(pIn)}; +∞)`;
  const zero = pIn + sxT;
  const fsF = narrow ? 18 : 21;
  const fsI = narrow ? 14 : 16;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${LH}`}
      role="img"
      aria-label={`Wykres funkcji logarytmicznej o podstawie ${podst(a)}${jestObraz ? " i jego obraz" : ""}`}
      style={{ touchAction: "none" }}
    >
      <defs>
        <clipPath id="wf-log-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
        <marker id="wf-log-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill={P.accent} />
        </marker>
      </defs>

      {/* wzory */}
      <text x={narrow ? W / 2 : 20} y={34} textAnchor={narrow ? "middle" : "start"} fontSize={fsF} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        f(x) = <LogTxt a={a} inner="x" fs={fsF} />
        {!narrow && jestObraz && (
          <tspan fill={P.accent} dx={28}>
            g(x) = <LogTxt a={a} inner={inner} fs={fsF} minus={syT === -1} />
          </tspan>
        )}
      </text>
      {narrow && jestObraz && (
        <text x={W / 2} y={62} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
          g(x) = <LogTxt a={a} inner={inner} fs={fsF} minus={syT === -1} />
        </text>
      )}
      {!narrow && (
        <text x={20} y={60} fontSize={14} fill={zlaPodstawa ? P.warn : P.muted} fontFamily={FONT} pointerEvents="none">
          {zlaPodstawa ? "a = 1: każda potęga jedynki to 1 – logarytm nie istnieje" : `a = ${podst(a)} ${a > 1 ? "> 1: f rośnie" : "< 1: f maleje"}`}
        </text>
      )}

      {/* tło – przeciąganie punktu P */}
      <rect
        x={L}
        y={T}
        width={pw}
        height={ph}
        fill="transparent"
        style={{ cursor: pokazP ? "ew-resize" : "default" }}
        onPointerDown={(e) => {
          if (!pokazP) return;
          e.stopPropagation();
          dragging.current = true;
          (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
          ustawP(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (dragging.current) ustawP(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      />

      {/* siatka */}
      <g clipPath="url(#wf-log-plot)" pointerEvents="none">
        {xt.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
        ))}
        {yt.map((v) => (
          <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
        ))}
      </g>

      {/* dziedzina obrazu na osi x */}
      {jestObraz && (
        <SvgPart id="dziedzina" anchor={[sxs ? X(p) - 40 : X(p) + 40, y0 + 34]}>
          <line x1={sxs ? L : X(p)} x2={sxs ? X(p) : R} y1={y0} y2={y0} stroke={P.accent} strokeWidth={7} opacity={0.35} pointerEvents="none" />
        </SvgPart>
      )}

      {/* osie */}
      <SvgPart id="os-x" anchor={[R - 16, y0 - 30]}>
        <g pointerEvents="none">
          <line x1={L} x2={R} y1={y0} y2={y0} stroke={P.line} strokeWidth={2} />
          {xt.map((v, i) =>
            i % labelEvery === 0 || v === 1 ? (
              <g key={v}>
                <line x1={X(v)} x2={X(v)} y1={y0 - 4} y2={y0 + 4} stroke={P.line} />
                <text x={X(v)} y={y0 + 20} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ) : null,
          )}
        </g>
      </SvgPart>
      <SvgPart id="os-y" anchor={[x0 + 26, T + 12]}>
        <g pointerEvents="none">
          <line x1={x0} x2={x0} y1={T} y2={B} stroke={P.line} strokeWidth={2} />
          {yt.map((v) => (
            <text key={v} x={x0 - 6} y={Y(v) + 5} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT}>
              {liczba(v)}
            </text>
          ))}
        </g>
      </SvgPart>

      {/* asymptoty: x = 0 dla f, x = p dla obrazu */}
      <SvgPart id="asymptota" anchor={[x0 + 22, B - 18]}>
        <g pointerEvents="none">
          <line x1={x0} x2={x0} y1={T} y2={B} stroke={P.warn} strokeWidth={2} strokeDasharray="7 6" opacity={0.75} />
          {jestObraz && Math.abs(p) > 1e-3 && <line x1={X(p)} x2={X(p)} y1={T} y2={B} stroke={P.warn} strokeWidth={2} strokeDasharray="7 6" />}
        </g>
      </SvgPart>

      {/* druga podstawa do porównania */}
      {dPor && (
        <SvgPart id="drugi" anchor={[X(Math.min(xr[1] - 1, 7)), Y(clampY(Math.log(Math.min(xr[1] - 1, 7)) / Math.log(por))) + 26]}>
          <g clipPath="url(#wf-log-plot)">
            <path d={dPor} fill="none" stroke={P.y} strokeWidth={3} strokeLinejoin="round" />
          </g>
          <text x={X(Math.min(xr[1] - 1.2, 7))} y={Y(clampY(Math.log(Math.min(xr[1] - 1.2, 7)) / Math.log(por))) + 24} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.y} fontFamily={FONT} pointerEvents="none">
            <LogTxt a={por} inner="x" fs={15} />
          </text>
        </SvgPart>
      )}

      {/* wykres f */}
      <SvgPart id="wykres" anchor={[X(Math.min(xr[1] - 1, 6)), Y(clampY(f(Math.min(xr[1] - 1, 6)))) - 28]}>
        <g clipPath="url(#wf-log-plot)">
          <path d={dF} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinejoin="round" opacity={jestObraz ? 0.75 : 1} />
          <path d={dF} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      {/* obraz g */}
      {jestObraz && (
        <SvgPart id="obraz" anchor={[X(p + sx * 6), Y(clampY(sy * f(6))) + (sy * f(6) > 0 ? -28 : 28)]}>
          <g clipPath="url(#wf-log-plot)">
            <path d={dG} fill="none" stroke={P.accent} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={dG} fill="none" stroke="transparent" strokeWidth={20} />
          </g>
        </SvgPart>
      )}

      {/* stałe punkty f: (1, 0) i (a, 1) */}
      {!zlaPodstawa && (
        <>
          <SvgPart id="punkt-1-0" anchor={[X(1) + 24, y0 + 36]}>
            <g pointerEvents="none">
              <circle cx={X(1)} cy={y0} r={7} fill={P.text} stroke="#0b0a17" strokeWidth={2} />
              {jestObraz && <circle cx={X(p + sx)} cy={y0} r={7} fill={P.accent} stroke="#0b0a17" strokeWidth={2} />}
            </g>
          </SvgPart>
          <SvgPart id="punkt-a-1" anchor={[X(a) + 22, Y(1) - 22]}>
            <g pointerEvents="none">
              {a <= xr[1] && (
                <>
                  <line x1={X(a)} x2={X(a)} y1={y0} y2={Y(1)} stroke={P.x} strokeWidth={1.5} strokeDasharray="4 5" />
                  <circle cx={X(a)} cy={Y(1)} r={6} fill={P.x} />
                  <text x={X(a) + 9} y={Y(1) - 9} fontSize={14} fontWeight={700} fill={P.x} fontFamily={FONT} stroke="#0b0a17" strokeWidth={3} paintOrder="stroke">
                    {`(${podst(a)}, 1)`}
                  </text>
                </>
              )}
            </g>
          </SvgPart>
        </>
      )}

      {/* punkt P i obraz P′ */}
      {pokazP && !zlaPodstawa && (
        <SvgPart id="punkt" anchor={[X(Pf[0]) + 26, Y(clampY(Pf[1])) - 30]}>
          <g pointerEvents="none">
            {jestObraz && (
              <line x1={X(Pf[0])} y1={Y(clampY(Pf[1]))} x2={X(Pg[0])} y2={Y(clampY(Pg[1]))} stroke={P.accent} strokeWidth={2} strokeDasharray="6 5" markerEnd="url(#wf-log-arr)" />
            )}
            <circle cx={X(Pf[0])} cy={Y(clampY(Pf[1]))} r={9} fill={P.text} stroke="#0b0a17" strokeWidth={2.5} />
            <text x={X(Pf[0]) + 12} y={Y(clampY(Pf[1])) + (Pf[1] >= 0 ? -12 : 24)} fontSize={15} fontWeight={700} fill={P.text} fontFamily={FONT} stroke="#0b0a17" strokeWidth={3} paintOrder="stroke">
              {`P${punktTxt(Pf)}`}
            </text>
            {jestObraz && (
              <>
                <circle cx={X(Pg[0])} cy={Y(clampY(Pg[1]))} r={9} fill={P.accent} stroke="#0b0a17" strokeWidth={2.5} />
                <text x={X(Pg[0]) + (Pg[0] < xc ? -12 : 12)} y={Y(clampY(Pg[1])) + (Pg[1] >= 0 ? -12 : 24)} textAnchor={Pg[0] < xc ? "end" : "start"} fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke="#0b0a17" strokeWidth={3} paintOrder="stroke">
                  {`P′${punktTxt(Pg)}`}
                </text>
              </>
            )}
          </g>
        </SvgPart>
      )}

      {/* opis pod wykresem */}
      <text x={W / 2} y={LH - (narrow ? 38 : 22)} textAnchor="middle" fontSize={fsI} fontWeight={600} fill={jestObraz ? P.accent : P.muted} fontFamily={FONT} pointerEvents="none">
        {zlaPodstawa
          ? "a = 1 – logarytm nie istnieje"
          : jestObraz
            ? `D = ${dziedz} · asymptota x = ${liczba(pIn)} · miejsce zerowe ${liczba(zero)}`
            : "D = (0; +∞) · asymptota x = 0 · miejsce zerowe 1"}
      </text>
      {narrow && (
        <text x={W / 2} y={LH - 14} textAnchor="middle" fontSize={13} fill={zlaPodstawa ? P.warn : P.muted} fontFamily={FONT} pointerEvents="none">
          {zlaPodstawa ? "każda potęga jedynki to 1" : `a = ${podst(a)} ${a > 1 ? "> 1: f rośnie" : "< 1: f maleje"}`}
        </text>
      )}
    </SvgStage>
  );
}

/* ═════════════════════════ pierwiastek kwadratowy: odbicia i przesunięcia (zespół M1c) ═════════════════════════ */

type Odb = { sx: number; sy: number };
const odbicieZnaki = (o: string): Odb => ({ sx: o === "oy" || o === "oba" ? -1 : 1, sy: o === "ox" || o === "oba" ? -1 : 1 });
/** y = −√(−x + 4) + 2, √(x − 3), √x … */
function wzorPierwiastka(sx: number, sy: number, p: number, q: number): string {
  const pz = Math.abs(p) < 1e-9 ? "" : `${(sx === -1 ? p > 0 : p < 0) ? " + " : " − "}${liczba(Math.abs(p))}`;
  const inner = `${sx === -1 ? "−x" : "x"}${pz}`;
  const pierw = inner === "x" ? "√x" : `√(${inner})`;
  const qz = Math.abs(q) < 1e-9 ? "" : `${q > 0 ? " + " : " − "}${liczba(Math.abs(q))}`;
  return `${sy === -1 ? "−" : ""}${pierw}${qz}`;
}
const PUNKTY_PIERW: [number, number][] = [
  [0, 0],
  [1, 1],
  [4, 2],
];

function WykresPierwiastka() {
  const scene = useScene();
  const odb = String(useSceneValue("odbicie", "brak"));
  const pIn = Number(useSceneValue("p", 0)) || 0;
  const qIn = Number(useSceneValue("q", 0)) || 0;
  const odb0In = useSceneValue<unknown>("odbicie0", null);
  const p0 = Number(useSceneValue("p0", 0)) || 0;
  const q0 = Number(useSceneValue("q0", 0)) || 0;
  const xcIn = Number(useSceneValue("srodek", 0));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, LH, 360, 960);
  const narrow = W < 640;
  // większe litery, gdy płótno jest mniejsze od viewBox (telefon): ok. 13 px na ekranie
  const fz = Math.max(1, Math.min(1.55, 0.95 / (size.w ? size.w / W : 1)));
  const { sx: sxT, sy: syT } = odbicieZnaki(odb);
  const tw = useTween([sxT, syT, pIn, qIn], 3.2, scene.motion !== 0);
  const sx = tw[0] ?? sxT;
  const sy = tw[1] ?? syT;
  const p = tw[2] ?? pIn;
  const q = tw[3] ?? qIn;
  const jestObraz = sxT !== 1 || syT !== 1 || Math.abs(pIn) > 1e-9 || Math.abs(qIn) > 1e-9 || Math.abs(sx - 1) > 1e-3 || Math.abs(sy - 1) > 1e-3 || Math.abs(p) > 1e-3 || Math.abs(q) > 1e-3;
  const pop = odb0In === null || odb0In === undefined || odb0In === "" ? null : { ...odbicieZnaki(String(odb0In)), p: p0, q: q0 };

  /* ── układ: te same jednostki na obu osiach ── */
  const L = 16;
  const R = W - 16;
  const T = narrow ? 92 : 78;
  const B = LH - (narrow ? 70 : 56);
  const pw = R - L;
  const ph = B - T;
  const unit = Math.min(pw / 17, ph / 9);
  const xc = Number.isFinite(xcIn) ? xcIn : 0;
  const xr: [number, number] = [xc - pw / unit / 2, xc + pw / unit / 2];
  const yr: [number, number] = [-ph / unit / 2, ph / unit / 2];
  const X = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * pw;
  const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * ph;
  const x0 = X(0);
  const y0 = Y(0);
  const clampY = (v: number) => Math.max(yr[0] - 2, Math.min(yr[1] + 2, v));
  const wKadrze = ([u, v]: [number, number]) => u >= xr[0] && u <= xr[1] && v >= yr[0] && v <= yr[1];

  // próbki √x: gęściej przy zerze (pionowa styczna w początku)
  const probki: [number, number][] = [];
  const xMax = Math.max(Math.abs(xr[0]), Math.abs(xr[1])) + Math.abs(pIn) + Math.abs(p0) + 2;
  for (let i = 0; i <= 220; i++) {
    const x = xMax * (i / 220) ** 2;
    probki.push([x, Math.sqrt(x)]);
  }
  const sciezka = (map: (q: [number, number]) => [number, number]) =>
    probki
      .map((pt, i) => {
        const [u, v] = map(pt);
        return `${i ? "L" : "M"}${X(u).toFixed(1)},${Y(clampY(v)).toFixed(1)}`;
      })
      .join("");
  const naObraz = (pt: [number, number]): [number, number] => [p + sx * pt[0], sy * pt[1] + q];
  const naObrazDocelowy = (pt: [number, number]): [number, number] => [pIn + sxT * pt[0], syT * pt[1] + qIn];
  const naPoprzedni = (pt: [number, number]): [number, number] => (pop ? [pop.p + pop.sx * pt[0], pop.sy * pt[1] + pop.q] : pt);
  const dF = sciezka((pt) => pt);
  const dG = sciezka(naObraz);
  const dPop = pop ? sciezka(naPoprzedni) : "";

  /* ── siatka ── */
  const xt: number[] = [];
  for (let v = Math.ceil(xr[0]); v <= xr[1]; v++) if (v !== 0) xt.push(v);
  const yt: number[] = [];
  for (let v = Math.ceil(yr[0]); v <= yr[1]; v++) if (v !== 0) yt.push(v);
  const labelEvery = unit < 26 * fz ? 2 : 1;

  /* ── dziedzina i zbiór wartości tego, co jest teraz „obrazem” ── */
  const sxD = jestObraz ? sxT : 1;
  const syD = jestObraz ? syT : 1;
  const pD = jestObraz ? pIn : 0;
  const qD = jestObraz ? qIn : 0;
  const dziedzTxt = sxD === -1 ? `(−∞; ${liczba(pD)}]` : `[${liczba(pD)}; +∞)`;
  const zwTxt = syD === -1 ? `(−∞; ${liczba(qD)}]` : `[${liczba(qD)}; +∞)`;
  const dPas: [number, number] = sxD === -1 ? [X(xr[0]), X(pD)] : [X(pD), X(xr[1])];
  const zwPas: [number, number] = syD === -1 ? [Y(qD), Y(yr[0])] : [Y(yr[1]), Y(qD)];

  const fsF = narrow ? 18 * fz : 21;
  const fsP = 15 * fz;
  const wzorObrazu = wzorPierwiastka(sxT, syT, pIn, qIn);
  const punktTxt2 = ([u, v]: [number, number]) => `(${liczba(u)}, ${liczba(v)})`;
  /*
   * Podpisy punktów: dla każdego punktu sprawdzamy kilka miejsc wokół niego (w bok, nad, pod) i bierzemy to, które
   * najmniej nachodzi na wykresy, strzałki, podpisy osi i wcześniej położone podpisy (liczone w pikselach viewBox).
   */
  const przeszkody: [number, number][] = [];
  const dodajSciezke = (map: (q: [number, number]) => [number, number]) => {
    for (let i = 0; i < probki.length; i += 2) {
      const [u, v] = map(probki[i]!);
      if (u >= xr[0] && u <= xr[1] && v >= yr[0] && v <= yr[1]) przeszkody.push([X(u), Y(v)]);
    }
  };
  dodajSciezke((q) => q);
  if (jestObraz) dodajSciezke(naObrazDocelowy);
  if (pop) dodajSciezke(naPoprzedni);
  const etykiety = jestObraz ? PUNKTY_PIERW.map(naObrazDocelowy) : PUNKTY_PIERW;
  const zrodla = PUNKTY_PIERW.map((pt) => (pop ? naPoprzedni(pt) : pt));
  for (let i = 0; i < 3; i++) {
    const a = zrodla[i]!;
    const b = jestObraz ? etykiety[i]! : a;
    for (let k = 0; k <= 12; k++) przeszkody.push([X(a[0] + ((b[0] - a[0]) * k) / 12), Y(a[1] + ((b[1] - a[1]) * k) / 12)]);
    przeszkody.push([X(PUNKTY_PIERW[i]![0]), Y(PUNKTY_PIERW[i]![1])], [X(b[0]), Y(b[1])]);
  }
  const zajete: { x0: number; x1: number; y0: number; y1: number }[] = [];
  const kara = (bx: { x0: number; x1: number; y0: number; y1: number }) => {
    let k = 0;
    for (const [px, py] of przeszkody) if (px > bx.x0 - 3 && px < bx.x1 + 3 && py > bx.y0 - 3 && py < bx.y1 + 3) k += 1;
    for (const z of zajete) if (bx.x0 < z.x1 && bx.x1 > z.x0 && bx.y0 < z.y1 && bx.y1 > z.y0) k += 50;
    // podpisy liczb pod osią x i z lewej strony osi y
    if (bx.y1 > y0 + 2 && bx.y0 < y0 + 20 * fz) k += 6;
    if (bx.x1 > x0 - 30 * fz && bx.x0 < x0 + 2) k += 6;
    if (bx.x0 < L || bx.x1 > R || bx.y0 < T || bx.y1 > B) k += 100;
    return k;
  };
  const ulozone = etykiety.map((pt) => {
    const t = punktTxt2(pt);
    const w = t.length * fsP * 0.55;
    const h = fsP;
    const px = X(pt[0]);
    const py = Y(pt[1]);
    const kandydaci = [
      { dx: -11, dy: -12, a: "end" as const },
      { dx: 11, dy: -12, a: "start" as const },
      { dx: 11, dy: 12 + h * 0.7, a: "start" as const },
      { dx: -11, dy: 12 + h * 0.7, a: "end" as const },
      { dx: 14, dy: h * 0.35, a: "start" as const },
      { dx: -14, dy: h * 0.35, a: "end" as const },
    ];
    let best = kandydaci[0]!;
    let bestK = Infinity;
    for (const c of kandydaci) {
      const x0b = c.a === "end" ? px + c.dx - w : px + c.dx;
      const box = { x0: x0b, x1: x0b + w, y0: py + c.dy - h * 0.8, y1: py + c.dy + h * 0.2 };
      const k = kara(box);
      if (k < bestK) {
        bestK = k;
        best = c;
      }
    }
    const x0b = best.a === "end" ? px + best.dx - w : px + best.dx;
    zajete.push({ x0: x0b, x1: x0b + w, y0: py + best.dy - h * 0.8, y1: py + best.dy + h * 0.2 });
    return { pt, t, x: px + best.dx, y: py + best.dy, a: best.a };
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${LH}`} role="img" aria-label={`Wykres funkcji f(x) = √x${jestObraz ? ` i wykres y = ${wzorObrazu}` : ""}`}>
      <defs>
        <clipPath id="wf-pierw-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
        <marker id="wf-pierw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill={P.accent} />
        </marker>
      </defs>

      {/* wzory */}
      <text x={narrow ? W / 2 : 20} y={34} textAnchor={narrow ? "middle" : "start"} fontSize={fsF} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        f(x) = √x
        {!narrow && jestObraz && (
          <tspan fill={P.accent} dx={28}>
            y = {wzorObrazu}
          </tspan>
        )}
      </text>
      {narrow && jestObraz && (
        <text x={W / 2} y={64} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
          y = {wzorObrazu}
        </text>
      )}
      {!narrow && pop && (
        <text x={20} y={60} fontSize={14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          przerywany: poprzedni etap y = {wzorPierwiastka(pop.sx, pop.sy, pop.p, pop.q)}
        </text>
      )}

      {/* siatka */}
      <g clipPath="url(#wf-pierw-plot)" pointerEvents="none">
        {xt.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
        ))}
        {yt.map((v) => (
          <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
        ))}
      </g>

      {/* dziedzina (pas na osi x) i zbiór wartości (pas na osi y) */}
      <SvgPart id="dziedzina" anchor={[Math.max(L + 24, Math.min(R - 24, (dPas[0] + dPas[1]) / 2)), y0 + 34]}>
        <line x1={Math.max(L, dPas[0])} x2={Math.min(R, dPas[1])} y1={y0} y2={y0} stroke={P.x} strokeWidth={8} opacity={0.45} pointerEvents="none" />
      </SvgPart>
      <SvgPart id="zbior-wartosci" anchor={[x0 - 30, Math.max(T + 20, Math.min(B - 20, (zwPas[0] + zwPas[1]) / 2))]}>
        <line x1={x0} x2={x0} y1={Math.max(T, zwPas[0])} y2={Math.min(B, zwPas[1])} stroke={P.y} strokeWidth={8} opacity={0.5} pointerEvents="none" />
      </SvgPart>

      {/* osie */}
      <SvgPart id="os-x" anchor={[R - 16, y0 - 30]}>
        <g pointerEvents="none">
          <line x1={L} x2={R} y1={y0} y2={y0} stroke={P.line} strokeWidth={2} />
          {xt.map((v) =>
            v % labelEvery === 0 ? (
              <g key={v}>
                <line x1={X(v)} x2={X(v)} y1={y0 - 4} y2={y0 + 4} stroke={P.line} />
                <text x={X(v)} y={y0 + 18 * fz} textAnchor="middle" fontSize={13 * fz} fill={P.muted} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ) : null,
          )}
        </g>
      </SvgPart>
      <SvgPart id="os-y" anchor={[x0 + 26, T + 12]}>
        <g pointerEvents="none">
          <line x1={x0} x2={x0} y1={T} y2={B} stroke={P.line} strokeWidth={2} />
          {yt.map((v) =>
            v % labelEvery === 0 ? (
              <text key={v} x={x0 - 6} y={Y(v) + 5} textAnchor="end" fontSize={13 * fz} fill={P.dim} fontFamily={FONT}>
                {liczba(v)}
              </text>
            ) : null,
          )}
        </g>
      </SvgPart>

      {/* poprzedni etap (przerywany) */}
      {pop && (
        <SvgPart id="poprzedni" anchor={[X(naPoprzedni([4, 2])[0]) + (pop.sx === 1 ? 30 : -30), Y(clampY(naPoprzedni([4, 2])[1])) + 26]}>
          <g clipPath="url(#wf-pierw-plot)">
            <path d={dPop} fill="none" stroke={P.muted} strokeWidth={2.6} strokeDasharray="8 6" strokeLinejoin="round" />
          </g>
        </SvgPart>
      )}

      {/* wykres f */}
      <SvgPart id="wykres" anchor={[X(Math.min(xr[1] - 1, 6)), Y(clampY(Math.sqrt(Math.min(xr[1] - 1, 6)))) - 28]}>
        <g clipPath="url(#wf-pierw-plot)">
          <path d={dF} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinejoin="round" opacity={jestObraz ? 0.6 : 1} />
          <path d={dF} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      {/* obraz */}
      {jestObraz && (
        <SvgPart id="obraz" anchor={[X(naObraz([6, Math.sqrt(6)])[0]), Y(clampY(naObraz([6, Math.sqrt(6)])[1])) + (sy > 0 ? -28 : 28)]}>
          <g clipPath="url(#wf-pierw-plot)">
            <path d={dG} fill="none" stroke={P.accent} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={dG} fill="none" stroke="transparent" strokeWidth={20} />
          </g>
        </SvgPart>
      )}

      {/* trzy punkty z lekcji i ich obrazy */}
      <SvgPart id="punkty" anchor={[X(naObraz([1, 1])[0]) + 30, Y(clampY(naObraz([1, 1])[1])) + (sy > 0 ? 30 : -30)]}>
        <g pointerEvents="none">
          {PUNKTY_PIERW.map((pt, i) => {
            const zrodlo = pop ? naPoprzedni(pt) : pt;
            const cel = naObraz(pt);
            const celD = naObrazDocelowy(pt);
            const rusza = Math.hypot(zrodlo[0] - celD[0], zrodlo[1] - celD[1]) > 1e-6;
            return (
              <g key={i}>
                <circle cx={X(pt[0])} cy={Y(pt[1])} r={6} fill={P.text} stroke="#0b0a17" strokeWidth={2} opacity={jestObraz ? 0.7 : 1} />
                {pop && wKadrze(zrodlo) && <circle cx={X(zrodlo[0])} cy={Y(zrodlo[1])} r={5.5} fill="#0b0a17" stroke={P.muted} strokeWidth={2.2} />}
                {jestObraz && rusza && (
                  <line x1={X(zrodlo[0])} y1={Y(clampY(zrodlo[1]))} x2={X(cel[0])} y2={Y(clampY(cel[1]))} stroke={P.accent} strokeWidth={1.8} strokeDasharray="5 5" markerEnd="url(#wf-pierw-arr)" opacity={0.85} />
                )}
                {jestObraz && wKadrze(cel) && <circle cx={X(cel[0])} cy={Y(cel[1])} r={7.5} fill={P.accent} stroke="#0b0a17" strokeWidth={2.2} />}
              </g>
            );
          })}
          {ulozone.map((e, i) =>
            wKadrze(e.pt) ? (
              <text key={i} x={e.x} y={e.y} textAnchor={e.a} fontSize={fsP} fontWeight={700} fill={jestObraz ? P.accent : P.text} fontFamily={FONT} stroke="#0b0a17" strokeWidth={4} paintOrder="stroke">
                {e.t}
              </text>
            ) : null,
          )}
        </g>
      </SvgPart>

      {/* zapis pod wykresem */}
      <text x={W / 2} y={LH - (narrow ? 38 : 22)} textAnchor="middle" fontSize={narrow ? 14 * fz : 16} fontWeight={600} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        <tspan fill={P.x}>D = {dziedzTxt}</tspan>
        {"   ·   "}
        <tspan fill={P.y}>ZW = {zwTxt}</tspan>
      </text>
      {narrow && pop && (
        <text x={W / 2} y={LH - 12} textAnchor="middle" fontSize={12.5 * fz} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          przerywany: y = {wzorPierwiastka(pop.sx, pop.sy, pop.p, pop.q)}
        </text>
      )}
    </SvgStage>
  );
}

export default function WykresFunkcji() {
  const funkcja = String(useSceneValue("funkcja", "doba"));
  return funkcja === "logarytm" ? <WykresLogarytmu /> : funkcja === "pierwiastek" ? <WykresPierwiastka /> : <WykresDobaLiniowa />;
}
