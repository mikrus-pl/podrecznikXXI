/**
 * Przesuwanie wykresu, własności paraboli i optymalizacja (SVG) – lekcje LO 2 „Przesuwanie wykresów
 * y = f(x − a) + b”, „Wierzchołek, oś symetrii, zbiór wartości…” i „Zadania optymalizacyjne” (zespół M2).
 *
 * Tryby (`tryb`):
 * - "przesuniecie": wykres f (przerywany, przygaszony) i g(x) = f(x − a) + b (biały). Punkt kontrolny
 *   (x₀, f(x₀)) jedzie najpierw w bok o a (niebieska strzałka), potem w pionie o b (fioletowa) do
 *   (x₀ + a, f(x₀) + b). Rachunek „g(3) = f(3 − 3) − 2 = f(0) − 2” pokazuje, dlaczego x − 3 przesuwa
 *   w PRAWO: żeby w nawiasie wyszło x₀, trzeba wziąć x o 3 większe. Te same jednostki na obu osiach.
 *   `tabela: true` – strzałki dla kilku punktów naraz (tabela z lekcji), `wlasnosci: true` – dziedzina
 *   (pas na osi x), zbiór wartości (pas na osi y) i miejsca zerowe g wraz z zapisem; dziedzina zależy
 *   tylko od a, zbiór wartości tylko od b.
 *   Funkcje f (`f`): "x2" (x²), "abs" (|x|), "lamana" (przykład z lekcji: D = [−2; 4], ZW = [−1; 3],
 *   miejsca zerowe −1 i 3, maksimum 3 dla x = 1), "hiperbola" (2/x – punkt wyłączony z dziedziny też się przesuwa).
 * - "parabola": f(x) = a(x − p)² + q (tu `a` to współczynnik!) i jej postać ogólna. Wierzchołek W(p, q),
 *   oś symetrii x = p, zbiór wartości i monotoniczność. `d` > 0 – dwa punkty p − d i p + d na tej samej
 *   wysokości (symetria, bo (−d)² = d²). `alfa`, `beta` – przedział domknięty [α; β]: łuk nad przedziałem,
 *   kandydaci f(α), f(β) i – tylko gdy p ∈ [α; β] – f(p); największa i najmniejsza wartość.
 * - "dzialka": ogródek przy ścianie z siatki o długości `siatka` (60 m): dwa boki x prostopadłe do ściany
 *   i bok siatka − 2x wzdłuż niej (rysunek w skali). Obok wykres pola P(x) = x(siatka − 2x): punkt (x, P(x))
 *   wędruje po paraboli, przebyta droga świeci, wierzchołek oznaczony. `sciana` > 0 – ściana ma tylko tyle
 *   metrów: dziedzina praktyczna kurczy się do [ (siatka − sciana)/2 ; siatka/2 ), a największe pole
 *   wypada na krańcu dziedziny (wierzchołek poza nią).
 *
 * Elementy (id → YAML `parts`):
 *   przesuniecie: "wykres-f", "wykres-g", "punkt", "wektor", "rachunek", "dziedzina", "zbior-wartosci",
 *     "miejsca-zerowe", "osie";
 *   parabola: "parabola", "wierzcholek", "os-symetrii", "symetria", "przedzial", "ekstrema", "opis", "osie";
 *   dzialka: "sciana", "ogrodek", "boki", "wykres-pola", "punkt-pola", "wierzcholek-pola", "dziedzina-praktyczna", "rachunek-pola".
 * Stan (`params` / `state` / `controls`):
 *   przesuniecie: f, a, b (przesunięcie), x0 (punkt kontrolny; domyślnie wierzchołek/maksimum), tabela, wlasnosci,
 *     ukryj (bool – widać tylko f i wzór g: pytanie „dokąd?” w powtórce),
 *     cx, cy (środek kadru, domyślnie 0 i 1);
 *   parabola: a (≠ 0), p, q, d (0 – bez punktów symetrycznych), alfa, beta (brak – bez przedziału);
 *   dzialka: x (bok prostopadły do ściany; w lekcji suwak, bo przeciąganie punktu go przestawia), siatka (60),
 *     sciana (0 – ściana bardzo długa).
 */
import { type PointerEvent, type RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { zapisZbioru, zbiorZWarunku, type Zbior } from "./wartosc-bezwzgledna-odleglosc-wspolne";

const H = 460;
const TLO = "#0b0a17";

/* ───────────────────────── funkcje f ───────────────────────── */

const LAMANA: [number, number][] = [
  [-2, -1],
  [-1, 0],
  [1, 3],
  [3, 0],
  [4, -1],
];

type FKey = "x2" | "abs" | "lamana" | "hiperbola";

const F: Record<FKey, { f: (x: number) => number; x0: number; nazwa: string }> = {
  x2: { f: (x) => x * x, x0: 0, nazwa: "f(x) = x²" },
  abs: { f: (x) => Math.abs(x), x0: 0, nazwa: "f(x) = |x|" },
  lamana: {
    f: (x) => {
      if (x < -2 - 1e-9 || x > 4 + 1e-9) return NaN;
      for (let i = 0; i + 1 < LAMANA.length; i++) {
        const [x1, y1] = LAMANA[i]!;
        const [x2, y2] = LAMANA[i + 1]!;
        if (x <= x2 + 1e-9) return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
      }
      return NaN;
    },
    x0: 1,
    nazwa: "f – łamana z przykładu",
  },
  hiperbola: { f: (x) => (Math.abs(x) < 1e-9 ? NaN : 2 / x), x0: 1, nazwa: "f(x) = 2/x" },
};

/** Liczba w nawiasie, gdy ujemna. */
const nw = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));
/** „x − 3”, „x + 4”, „x”. */
const xMinus = (a: number) => (Math.abs(a) < 1e-9 ? "x" : a > 0 ? `x − ${liczba(a)}` : `x + ${liczba(-a)}`);
/** „ − 2”, „ + 5”, „”. */
const plusB = (b: number) => (Math.abs(b) < 1e-9 ? "" : b > 0 ? ` + ${liczba(b)}` : ` − ${liczba(-b)}`);
/** Punkt: (1, 3) albo (1,5; 3) przy ułamkach. */
const pkt = (x: number, y: number) => {
  const calk = Number.isInteger(Math.round(x * 1e6) / 1e6) && Number.isInteger(Math.round(y * 1e6) / 1e6);
  return `(${liczba(x)}${calk ? ", " : "; "}${liczba(y)})`;
};

/** Ścieżka wykresu z przerwami (dziury w dziedzinie, skoki, wyjście poza kadr). */
function sciezka(g: (x: number) => number, x0: number, x1: number, X: (v: number) => number, Y: (v: number) => number, yLo: number, yHi: number, n = 320) {
  let d = "";
  let pen = false;
  let prev = NaN;
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const y = g(x);
    const ok = Number.isFinite(y) && y > yLo - 3 && y < yHi + 3 && !(Number.isFinite(prev) && Math.abs(y - prev) > (yHi - yLo) * 0.8);
    if (ok) {
      const yc = Math.max(yLo - 2, Math.min(yHi + 2, y));
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(yc).toFixed(1)}`;
      pen = true;
    } else pen = false;
    prev = y;
  }
  return d;
}

/** Odstęp kresek osi dla zakresu i dostępnego miejsca. */
function krokOsi(span: number, px: number, minPx = 30) {
  for (const s of [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]) if ((px / span) * s >= minPx) return s;
  return 1000;
}

/* ───────────────────────── osie ───────────────────────── */

function Osie({
  X,
  Y,
  xmin,
  xmax,
  ymin,
  ymax,
  L,
  R,
  T,
  B,
  narrow,
  sx,
  sy,
}: {
  X: (v: number) => number;
  Y: (v: number) => number;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  L: number;
  R: number;
  T: number;
  B: number;
  narrow: boolean;
  sx: number;
  sy: number;
}) {
  const xs: number[] = [];
  for (let v = Math.ceil(xmin / sx) * sx; v <= xmax + 1e-9; v += sx) if (Math.abs(v) > 1e-9) xs.push(Math.round(v * 1e6) / 1e6);
  const ys: number[] = [];
  for (let v = Math.ceil(ymin / sy) * sy; v <= ymax + 1e-9; v += sy) if (Math.abs(v) > 1e-9) ys.push(Math.round(v * 1e6) / 1e6);
  const x0 = Math.max(L, Math.min(R, X(0)));
  const y0 = Math.max(T, Math.min(B, Y(0)));
  const fs = narrow ? 18 : 14;
  return (
    <SvgPart id="osie" anchor={[R - 20, y0 - 26]}>
      <g pointerEvents="none">
        {xs.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
        ))}
        {ys.map((v) => (
          <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
        ))}
        <line x1={L} x2={R} y1={y0} y2={y0} stroke={P.line} strokeWidth={2.2} />
        <path d={`M${R + 2},${y0} l-12,-6 v12 Z`} fill={P.line} />
        <line x1={x0} x2={x0} y1={B} y2={T} stroke={P.line} strokeWidth={2.2} />
        <path d={`M${x0},${T - 2} l-6,12 h12 Z`} fill={P.line} />
        {xs.map((v) => (
          <g key={`tx${v}`}>
            <line x1={X(v)} x2={X(v)} y1={y0 - 4} y2={y0 + 4} stroke={P.line} strokeWidth={1.4} />
            <text x={X(v)} y={y0 + 19} textAnchor="middle" fontSize={fs} fill={P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          </g>
        ))}
        {ys.map((v) => (
          <g key={`ty${v}`}>
            <line x1={x0 - 4} x2={x0 + 4} y1={Y(v)} y2={Y(v)} stroke={P.line} strokeWidth={1.4} />
            <text x={x0 - 8} y={Y(v) + 5} textAnchor="end" fontSize={fs} fill={P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          </g>
        ))}
        <text x={R - 4} y={y0 - 10} textAnchor="end" fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.x} fontFamily={FONT}>
          x
        </text>
        <text x={x0 + 10} y={T + 12} fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.y} fontFamily={FONT}>
          y
        </text>
      </g>
    </SvgPart>
  );
}

/* ───────────────────────── panel z wierszami ───────────────────────── */

type Wiersz = { t: string; c?: string; b?: boolean; big?: boolean };

function Panel({ rows, x, y, w, rowH, fs, anchor = "start" }: { rows: Wiersz[]; x: number; y: number; w: number; rowH: number; fs: number; anchor?: "start" | "middle" }) {
  return (
    <g pointerEvents="none">
      {rows.map((r, i) => {
        const size = r.big ? fs * 1.22 : fs;
        const fit = Math.min(size, w / Math.max(1, r.t.length * 0.55));
        return (
          <text key={i} x={x} y={y + i * rowH} textAnchor={anchor} fontSize={fit} fontWeight={r.b || r.big ? 700 : 500} fill={r.c ?? P.text} fontFamily={r.big ? FONT_DISPLAY : FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
            {r.t}
          </text>
        );
      })}
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function PrzesunieciaWykresuIOptymalizacja() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "przesuniecie"));
  const tryb = trybRaw === "parabola" ? "parabola" : trybRaw === "dzialka" ? "dzialka" : "przesuniecie";
  // przesunięcie
  const fKeyRaw = String(useSceneValue("f", "x2"));
  const a = Number(useSceneValue("a", tryb === "parabola" ? 1 : 3));
  const b = Number(useSceneValue("b", 0));
  const x0Raw = useSceneValue<unknown>("x0", null);
  const tabela = !!useSceneValue("tabela", false);
  const wlasnosci = !!useSceneValue("wlasnosci", false);
  const ukryj = !!useSceneValue("ukryj", false);
  const cx = Number(useSceneValue("cx", 0));
  const cy = Number(useSceneValue("cy", 1));
  // parabola
  const p = Number(useSceneValue("p", 0));
  const q = Number(useSceneValue("q", 0));
  const dSym = Math.abs(Number(useSceneValue("d", 0)));
  const alfaRaw = useSceneValue<unknown>("alfa", null);
  const betaRaw = useSceneValue<unknown>("beta", null);
  // działka
  const siatka = Math.max(4, Number(useSceneValue("siatka", 60)));
  const sciana = Math.max(0, Number(useSceneValue("sciana", 0)));
  const xD = Number(useSceneValue("x", 10));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 980);
  const narrow = W < 680;

  if (tryb === "dzialka") return <Dzialka svgRef={svgRef} W={W} narrow={narrow} siatka={siatka} sciana={sciana} x={xD} setX={(v) => scene.setValue("x", v)} />;

  /* ── wspólny układ ── */
  const panelW = narrow ? W - 28 : 320;
  const L = narrow ? 14 : 22;
  const R = narrow ? W - 14 : W - panelW - 36;
  const T = narrow ? (tryb === "parabola" ? 58 : 116) : 26;
  const B = narrow ? (tryb === "parabola" ? 300 : H - 14) : H - 18;
  const pw = R - L;
  const ph = B - T;

  if (tryb === "parabola") {
    return (
      <Parabola
        svgRef={svgRef}
        W={W}
        narrow={narrow}
        geo={{ L, R, T, B, pw, ph, panelW }}
        a={a === 0 ? 1 : a}
        p={p}
        q={q}
        d={dSym}
        alfa={alfaRaw === null || alfaRaw === "" ? null : Number(alfaRaw)}
        beta={betaRaw === null || betaRaw === "" ? null : Number(betaRaw)}
        motion={scene.motion > 0}
      />
    );
  }

  /* ── przesunięcie ── */
  const fKey: FKey = fKeyRaw in F ? (fKeyRaw as FKey) : "x2";
  const fn = F[fKey];
  const f = fn.f;
  const g = (x: number) => f(x - a) + b;
  const x0 = x0Raw === null || x0Raw === "" ? fn.x0 : Number(x0Raw);
  const y0 = f(x0);

  // te same jednostki na obu osiach
  const u = Math.min(pw / 14, ph / 12);
  const xmin = cx - pw / u / 2;
  const xmax = cx + pw / u / 2;
  const ymin = cy - ph / u / 2;
  const ymax = cy + ph / u / 2;
  const X = (v: number) => L + (v - xmin) * u;
  const Y = (v: number) => B - (v - ymin) * u;
  const step = krokOsi(xmax - xmin, pw, narrow ? 34 : 28);

  const dF = sciezka(f, xmin, xmax, X, Y, ymin, ymax);
  const dG = sciezka(g, xmin, xmax, X, Y, ymin, ymax);

  // dziedzina, zbiór wartości, miejsca zerowe
  const Df: Zbior =
    fKey === "lamana" ? [{ l: -2, ld: true, r: 4, rd: true }] : fKey === "hiperbola" ? zbiorZWarunku((t) => t !== 0, [0]) : [{ l: -Infinity, ld: false, r: Infinity, rd: false }];
  const ZWf: Zbior =
    fKey === "lamana" ? [{ l: -1, ld: true, r: 3, rd: true }] : fKey === "hiperbola" ? zbiorZWarunku((t) => t !== 0, [0]) : [{ l: 0, ld: true, r: Infinity, rd: false }];
  const przesun = (Z: Zbior, o: number): Zbior => Z.map((k) => ({ ...k, l: k.l + o, r: k.r + o }));
  const Dg = przesun(Df, a);
  const ZWg = przesun(ZWf, b);
  let zera: number[] = [];
  if (fKey === "x2") zera = b < 0 ? [a - Math.sqrt(-b), a + Math.sqrt(-b)] : b === 0 ? [a] : [];
  else if (fKey === "abs") zera = b < 0 ? [a + b, a - b] : b === 0 ? [a] : [];
  else if (fKey === "hiperbola") zera = b !== 0 ? [a - 2 / b] : [];
  else {
    const s = new Set<number>();
    for (let i = 0; i + 1 < LAMANA.length; i++) {
      const [x1, y1] = LAMANA[i]!;
      const [x2, y2] = LAMANA[i + 1]!;
      const v1 = y1 + b;
      const v2 = y2 + b;
      if (Math.abs(v1) < 1e-9) s.add(x1 + a);
      if (Math.abs(v2) < 1e-9) s.add(x2 + a);
      if (v1 * v2 < 0) s.add(x1 + a + ((x2 - x1) * -v1) / (v2 - v1));
    }
    zera = [...s];
  }
  zera = zera.map((v) => Math.round(v * 1e6) / 1e6).sort((m, n) => m - n);
  const zapisZer = zera.length ? zera.map((v) => (Number.isInteger(v) ? liczba(v) : `≈ ${liczba(v, 2)}`)).join(" i ") : "brak";

  // punkty tabeli
  const punktyTab = fKey === "x2" || fKey === "abs" ? [-2, -1, 0, 1, 2] : fKey === "lamana" ? LAMANA.map((v) => v[0]) : [0.5, 1, 2, 4];

  // napisy
  const wzorG =
    fKey === "x2"
      ? `${Math.abs(a) < 1e-9 ? "x²" : `(${xMinus(a)})²`}${plusB(b)}`
      : fKey === "abs"
        ? `|${xMinus(a)}|${plusB(b)}`
        : fKey === "hiperbola"
          ? `2/${Math.abs(a) < 1e-9 ? "x" : `(${xMinus(a)})`}${plusB(b)}`
          : `f(${xMinus(a)})${plusB(b)}`;
  const xn = x0 + a;
  const rachunek = `g(${liczba(xn)}) = f(${liczba(xn)} − ${nw(a)})${plusB(b)} = f(${liczba(x0)})${plusB(b)} = ${liczba(y0 + b)}`;
  const rows: Wiersz[] = [
    { t: `g(x) = f(${xMinus(a)})${plusB(b)}`, big: true },
    { t: fKey === "lamana" ? `wektor u = [${liczba(a)}, ${liczba(b)}]` : `g(x) = ${wzorG}   u = [${liczba(a)}, ${liczba(b)}]`, c: P.muted },
    { t: rachunek, c: P.accent, b: true },
    {
      t: Math.abs(a) < 1e-9 ? "w nawiasie bez zmian – brak ruchu w bok" : `żeby w nawiasie wyszło ${liczba(x0)}, x = ${liczba(x0)} ${a > 0 ? "+" : "−"} ${liczba(Math.abs(a))} = ${liczba(xn)}`,
      c: P.x,
    },
  ];
  if (ukryj) rows.splice(1, 3, { t: "dokąd przesunie się wykres?", c: P.muted }, { t: `punkt ${pkt(x0, y0)} → ?`, c: P.accent, b: true });
  if (wlasnosci && !ukryj) {
    rows.push({ t: `D: ${zapisZbioru(Df)} → ${zapisZbioru(Dg)}`, c: P.x });
    rows.push({ t: `ZW: ${zapisZbioru(ZWf)} → ${zapisZbioru(ZWg)}`, c: P.y });
    rows.push({ t: `miejsca zerowe g: ${zapisZer}`, c: P.accent });
  }

  const P0ok = Number.isFinite(y0);
  const ax = X(x0);
  const ay = Y(y0);
  const bx = X(xn);
  const by = Y(y0 + b);
  const zbiorNaOsi = (Z: Zbior, pion: boolean, kolor: string, off: number) =>
    Z.map((k, i) => {
      const lo = Math.max(k.l, pion ? ymin : xmin);
      const hi = Math.min(k.r, pion ? ymax : xmax);
      if (hi <= lo) return null;
      const y0a = Math.max(T, Math.min(B, Y(0)));
      const x0a = Math.max(L, Math.min(R, X(0)));
      return pion ? (
        <g key={i}>
          <line x1={x0a + off} x2={x0a + off} y1={Y(lo)} y2={Y(hi)} stroke={kolor} strokeWidth={6} strokeOpacity={0.55} />
          {Number.isFinite(k.l) && k.l >= ymin && <circle cx={x0a + off} cy={Y(k.l)} r={5} fill={k.ld ? kolor : TLO} stroke={kolor} strokeWidth={2} />}
          {Number.isFinite(k.r) && k.r <= ymax && <circle cx={x0a + off} cy={Y(k.r)} r={5} fill={k.rd ? kolor : TLO} stroke={kolor} strokeWidth={2} />}
        </g>
      ) : (
        <g key={i}>
          <line x1={X(lo)} x2={X(hi)} y1={y0a + off} y2={y0a + off} stroke={kolor} strokeWidth={6} strokeOpacity={0.55} />
          {Number.isFinite(k.l) && k.l >= xmin && <circle cx={X(k.l)} cy={y0a + off} r={5} fill={k.ld ? kolor : TLO} stroke={kolor} strokeWidth={2} />}
          {Number.isFinite(k.r) && k.r <= xmax && <circle cx={X(k.r)} cy={y0a + off} r={5} fill={k.rd ? kolor : TLO} stroke={kolor} strokeWidth={2} />}
        </g>
      );
    });

  const lamanaKonce = fKey === "lamana";
  const strzalka = (x1: number, y1: number, x2: number, y2: number, kolor: string, w = 3) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 4) return null;
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    const hx = x2 - ux * 12;
    const hy = y2 - uy * 12;
    return (
      <g>
        <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={kolor} strokeWidth={w} strokeLinecap="round" />
        <path d={`M${x2},${y2} L${hx - uy * 6},${hy + ux * 6} L${hx + uy * 6},${hy - ux * 6} Z`} fill={kolor} />
      </g>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres g(x) = f(${xMinus(a)})${plusB(b)} – przesunięcie o wektor [${liczba(a)}, ${liczba(b)}]`}>
      <defs>
        <clipPath id="pw-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
      </defs>
      <Osie X={X} Y={Y} xmin={xmin} xmax={xmax} ymin={ymin} ymax={ymax} L={L} R={R} T={T} B={B} narrow={narrow} sx={step} sy={step} />

      {/* dziedzina i zbiór wartości */}
      {wlasnosci && !ukryj && (
        <>
          <SvgPart id="dziedzina" anchor={[Math.min(R - 20, Math.max(L + 20, X((Math.max(Dg[0]!.l, xmin) + Math.min(Dg[Dg.length - 1]!.r, xmax)) / 2))), Math.min(B - 12, Y(0) + 40)]}>
            <g clipPath="url(#pw-plot)">{zbiorNaOsi(Dg, false, P.x, 0)}</g>
          </SvgPart>
          <SvgPart id="zbior-wartosci" anchor={[Math.min(R - 20, X(0) + 30), Math.max(T + 16, Math.min(B - 16, Y((Math.max(ZWg[0]!.l, ymin) + Math.min(ZWg[ZWg.length - 1]!.r, ymax)) / 2)))]}>
            <g clipPath="url(#pw-plot)">{zbiorNaOsi(ZWg, true, P.y, 0)}</g>
          </SvgPart>
        </>
      )}

      {/* wykres f */}
      <SvgPart id="wykres-f" anchor={[X(Math.min(xmax - 1, x0 - 2)), Y(Math.max(ymin + 1, Math.min(ymax - 1, f(x0 - 2) || y0)))]}>
        <g clipPath="url(#pw-plot)">
          <path d={dF} fill="none" stroke={P.muted} strokeWidth={2.5} strokeDasharray="7 6" strokeLinejoin="round" />
          {lamanaKonce && [LAMANA[0]!, LAMANA[LAMANA.length - 1]!].map(([px, py]) => <circle key={px} cx={X(px)} cy={Y(py)} r={4.5} fill={P.muted} />)}
          <path d={dF} fill="none" stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>

      {/* wykres g */}
      {!ukryj && <SvgPart id="wykres-g" anchor={[X(Math.min(xmax - 1, xn + 1.6)) + 18, Y(Math.max(ymin + 1, Math.min(ymax - 1, g(xn + 1.6) || y0 + b)))]}>
        <g clipPath="url(#pw-plot)">
          <path d={dG} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          {lamanaKonce && [LAMANA[0]!, LAMANA[LAMANA.length - 1]!].map(([px, py]) => <circle key={px} cx={X(px + a)} cy={Y(py + b)} r={6} fill={P.text} stroke={TLO} strokeWidth={2} />)}
          {fKey === "hiperbola" && (
            <>
              <line x1={X(a)} x2={X(a)} y1={T} y2={B} stroke={P.faint} strokeDasharray="4 6" />
              <line x1={L} x2={R} y1={Y(b)} y2={Y(b)} stroke={P.faint} strokeDasharray="4 6" />
            </>
          )}
          <path d={dG} fill="none" stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>}

      {/* miejsca zerowe g */}
      {wlasnosci && !ukryj && (
        <SvgPart id="miejsca-zerowe" anchor={zera.length ? [X(zera[zera.length - 1]!) + 22, Y(0) - 22] : [R - 40, Y(0) - 22]}>
          {zera
            .filter((v) => v >= xmin && v <= xmax)
            .map((v) => (
              <g key={v} pointerEvents="none">
                <circle cx={X(v)} cy={Y(0)} r={10} fill="none" stroke={P.accent} strokeWidth={3} />
                <circle cx={X(v)} cy={Y(0)} r={4} fill={P.accent} />
              </g>
            ))}
        </SvgPart>
      )}

      {/* strzałki dla kilku punktów (tabela) */}
      {tabela && !ukryj && (
        <g clipPath="url(#pw-plot)" pointerEvents="none" opacity={0.75}>
          {punktyTab.map((t) => {
            const v = f(t);
            if (!Number.isFinite(v)) return null;
            return (
              <g key={t}>
                {strzalka(X(t), Y(v), X(t + a), Y(v + b), P.faint, 2)}
                <circle cx={X(t)} cy={Y(v)} r={4} fill={P.muted} />
                <circle cx={X(t + a)} cy={Y(v + b)} r={4.5} fill={P.text} />
              </g>
            );
          })}
        </g>
      )}

      {/* wektor: najpierw w bok (a), potem w pionie (b) */}
      {P0ok && !ukryj && (
        <SvgPart id="wektor" anchor={[(ax + bx) / 2, ay + (b >= 0 ? 26 : -26)]}>
          <g pointerEvents="none" clipPath="url(#pw-plot)">
            {strzalka(ax, ay, bx, ay, P.x)}
            {strzalka(bx, ay, bx, by, P.y)}
            {Math.abs(a) > 0.2 && (
              <text x={(ax + bx) / 2} y={ay + (b > 0 ? 22 : -10)} textAnchor="middle" fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.x} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                {`${a > 0 ? "+" : "−"}${liczba(Math.abs(a))}`}
              </text>
            )}
            {Math.abs(b) > 0.2 && (
              <text x={bx + 10} y={(ay + by) / 2 + 5} fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.y} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                {`${b > 0 ? "+" : "−"}${liczba(Math.abs(b))}`}
              </text>
            )}
          </g>
        </SvgPart>
      )}

      {/* punkt kontrolny */}
      {P0ok && (
        <SvgPart id="punkt" anchor={[bx + 26, by - 24]}>
          <g pointerEvents="none">
            <circle cx={ax} cy={ay} r={7} fill={P.muted} stroke={TLO} strokeWidth={2} />
            {!ukryj && <circle cx={bx} cy={by} r={8} fill={P.accent} stroke={TLO} strokeWidth={2.5} />}
            <text x={ax - 10} y={ay - 12} textAnchor="end" fontSize={narrow ? 17 : 15} fill={P.muted} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
              {pkt(x0, y0)}
            </text>
            {!ukryj && (
              <text x={bx + 12} y={by - 12} fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.accent} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                {pkt(xn, y0 + b)}
              </text>
            )}
          </g>
          <circle cx={bx} cy={by} r={16} fill="transparent" />
        </SvgPart>
      )}

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={narrow ? [W - 24, 18] : [W - 26, 30]}>
        {narrow ? (
          <Panel rows={wlasnosci ? [rows[0]!, ...rows.slice(4)] : rows.slice(0, 4)} x={W / 2} y={30} w={W - 24} rowH={25} fs={18} anchor="middle" />
        ) : (
          <Panel rows={rows} x={W - panelW - 10} y={52} w={panelW} rowH={34} fs={17} />
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „parabola” ───────────────────────── */

function Parabola({
  svgRef,
  W,
  narrow,
  geo,
  a,
  p,
  q,
  d,
  alfa,
  beta,
  motion,
}: {
  svgRef: RefObject<SVGSVGElement | null>;
  W: number;
  narrow: boolean;
  geo: { L: number; R: number; T: number; B: number; pw: number; ph: number; panelW: number };
  a: number;
  p: number;
  q: number;
  d: number;
  alfa: number | null;
  beta: number | null;
  motion: boolean;
}) {
  const { L, R, T, B, pw, ph, panelW } = geo;
  const f = (x: number) => a * (x - p) ** 2 + q;
  const przedzial = alfa !== null && beta !== null && Number.isFinite(alfa) && Number.isFinite(beta) && beta > alfa;
  const al = przedzial ? alfa! : 0;
  const be = przedzial ? beta! : 0;
  const pIn = przedzial && p >= al - 1e-9 && p <= be + 1e-9;

  // kadr: wierzchołek, przedział i punkty symetryczne w środku; zero osi widoczne
  const xsNeed = [p - 4, p + 4, 0];
  if (przedzial) xsNeed.push(al - 1, be + 1);
  if (d > 0) xsNeed.push(p - d - 1, p + d + 1);
  const xminT = Math.min(...xsNeed);
  const xmaxT = Math.max(...xsNeed);
  const ysNeed = [q, 0, f(p + 2.2)];
  if (przedzial) ysNeed.push(f(al), f(be));
  if (d > 0) ysNeed.push(f(p + d));
  let yminT = Math.min(...ysNeed);
  let ymaxT = Math.max(...ysNeed);
  const pad = Math.max(1.2, (ymaxT - yminT) * 0.12);
  yminT -= pad;
  ymaxT += pad;
  const [xmin, xmax, ymin, ymax] = useTween([xminT, xmaxT, yminT, ymaxT], 5, motion) as [number, number, number, number];
  const X = (v: number) => L + ((v - xmin) / (xmax - xmin)) * pw;
  const Y = (v: number) => B - ((v - ymin) / (ymax - ymin)) * ph;
  const sx = krokOsi(xmax - xmin, pw, narrow ? 34 : 28);
  const sy = krokOsi(ymax - ymin, ph, narrow ? 30 : 26);
  const dP = sciezka(f, xmin, xmax, X, Y, ymin, ymax);
  const dLuk = przedzial ? sciezka(f, al, be, X, Y, ymin, ymax, 120) : "";

  // zapis wzoru
  const wsp = a === 1 ? "" : a === -1 ? "−" : liczba(a);
  const kan = `${Math.abs(p) < 1e-9 ? `${wsp}x²` : `${wsp}(${xMinus(p)})²`}${plusB(q)}`;
  const bb = -2 * a * p;
  const cc = a * p * p + q;
  const ogolna = (() => {
    const parts: string[] = [];
    const term = (k: number, s: string) => {
      if (Math.abs(k) < 1e-9) return;
      const abs = Math.abs(k);
      const coef = abs === 1 && s ? "" : liczba(abs);
      if (!parts.length) parts.push(`${k < 0 ? "−" : ""}${coef}${s}`);
      else parts.push(`${k < 0 ? "−" : "+"} ${coef}${s}`);
    };
    term(a, "x²");
    term(bb, "x");
    term(cc, "");
    return parts.join(" ") || "0";
  })();
  const gora = a > 0;
  const ZW = gora ? `[${liczba(q)}; +∞)` : `(−∞; ${liczba(q)}]`;
  const lewa = `(−∞; ${liczba(p)}]`;
  const prawa = `[${liczba(p)}; +∞)`;

  // kandydaci na przedziale
  type K = { x: number; y: number; t: string };
  const kand: K[] = [];
  if (przedzial) {
    kand.push({ x: al, y: f(al), t: "α" });
    if (pIn) kand.push({ x: p, y: q, t: "p" });
    kand.push({ x: be, y: f(be), t: "β" });
  }
  const yMaxK = kand.length ? Math.max(...kand.map((k) => k.y)) : 0;
  const yMinK = kand.length ? Math.min(...kand.map((k) => k.y)) : 0;
  const kMax = kand.find((k) => Math.abs(k.y - yMaxK) < 1e-9);
  const kMin = kand.find((k) => Math.abs(k.y - yMinK) < 1e-9);

  const rows: Wiersz[] = [{ t: `f(x) = ${kan}`, big: true }];
  if (Math.abs(p) > 1e-9 || Math.abs(q) > 1e-9) rows.push({ t: `= ${ogolna}`, c: P.muted });
  rows.push({ t: `W${pkt(p, q)},  oś x = ${liczba(p)}`, b: true });
  if (!przedzial || !narrow) {
    rows.push({ t: `ZW = ${ZW}`, c: P.y });
    rows.push({ t: gora ? `maleje ${lewa}, rośnie ${prawa}` : `rośnie ${lewa}, maleje ${prawa}`, c: P.x });
  }
  if (d > 0) rows.push({ t: `f(${liczba(p - d)}) = f(${liczba(p + d)}) = ${liczba(f(p + d))}`, c: P.accent, b: true });
  if (przedzial) {
    rows.push({ t: `[${liczba(al)}; ${liczba(be)}]: p = ${liczba(p)} ${pIn ? "∈" : "∉"} przedziału`, c: pIn ? P.accent : P.warn, b: true });
    rows.push({ t: kand.map((k) => `f(${liczba(k.x)}) = ${liczba(k.y)}`).join(",  "), c: P.text });
    rows.push({ t: `min ${liczba(yMinK)} (x = ${liczba(kMin!.x)}),  max ${liczba(yMaxK)} (x = ${liczba(kMax!.x)})`, c: P.accent, b: true });
  }

  const vx = X(p);
  const vy = Y(q);
  const y0 = Math.max(T, Math.min(B, Y(0)));

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Parabola f(x) = ${kan}, wierzchołek ${pkt(p, q)}`}>
      <defs>
        <clipPath id="pw-par">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
      </defs>
      <Osie X={X} Y={Y} xmin={xmin} xmax={xmax} ymin={ymin} ymax={ymax} L={L} R={R} T={T} B={B} narrow={narrow} sx={sx} sy={sy} />

      {/* oś symetrii */}
      <SvgPart id="os-symetrii" anchor={[vx + 22, T + 20]}>
        <line x1={vx} x2={vx} y1={T} y2={B} stroke={P.muted} strokeWidth={1.8} strokeDasharray="6 7" />
        <rect x={vx - 8} y={T} width={16} height={ph} fill="transparent" />
      </SvgPart>

      {/* przedział [α; β] */}
      {przedzial && (
        <SvgPart id="przedzial" anchor={[(X(al) + X(be)) / 2, y0 + 30]}>
          <g pointerEvents="none" clipPath="url(#pw-par)">
            <rect x={X(al)} y={T} width={X(be) - X(al)} height={ph} fill={P.accent} fillOpacity={0.05} />
            <line x1={X(al)} x2={X(al)} y1={T} y2={B} stroke={P.accent} strokeOpacity={0.5} strokeDasharray="3 5" />
            <line x1={X(be)} x2={X(be)} y1={T} y2={B} stroke={P.accent} strokeOpacity={0.5} strokeDasharray="3 5" />
            <line x1={X(al)} x2={X(be)} y1={y0} y2={y0} stroke={P.accent} strokeWidth={6} strokeOpacity={0.7} />
            <circle cx={X(al)} cy={y0} r={6} fill={P.accent} />
            <circle cx={X(be)} cy={y0} r={6} fill={P.accent} />
            <path d={dLuk} fill="none" stroke={P.accent} strokeWidth={7} strokeOpacity={0.45} strokeLinecap="round" />
          </g>
        </SvgPart>
      )}

      {/* parabola */}
      <SvgPart id="parabola" anchor={[X(p + 2.2) + 22, Y(f(p + 2.2))]}>
        <g clipPath="url(#pw-par)">
          <path d={dP} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" />
          <path d={dP} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      {/* punkty symetryczne */}
      {d > 0 && (
        <SvgPart id="symetria" anchor={[X(p + d) + 24, Y(f(p + d)) - 20]}>
          <g pointerEvents="none" clipPath="url(#pw-par)">
            <line x1={X(p - d)} x2={X(p + d)} y1={Y(f(p + d))} y2={Y(f(p + d))} stroke={P.accent} strokeWidth={2} strokeDasharray="6 5" />
            <line x1={vx} x2={X(p - d)} y1={y0 + 16} y2={y0 + 16} stroke={P.x} strokeWidth={2.5} />
            <line x1={vx} x2={X(p + d)} y1={y0 + 16} y2={y0 + 16} stroke={P.x} strokeWidth={2.5} />
            <text x={(vx + X(p - d)) / 2} y={y0 + 36} textAnchor="middle" fontSize={narrow ? 17 : 15} fontWeight={700} fill={P.x} fontFamily={FONT}>{`d = ${liczba(d)}`}</text>
            <text x={(vx + X(p + d)) / 2} y={y0 + 36} textAnchor="middle" fontSize={narrow ? 17 : 15} fontWeight={700} fill={P.x} fontFamily={FONT}>{`d = ${liczba(d)}`}</text>
            {[p - d, p + d].map((t) => (
              <circle key={t} cx={X(t)} cy={Y(f(t))} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
            ))}
          </g>
        </SvgPart>
      )}

      {/* wierzchołek */}
      <SvgPart id="wierzcholek" anchor={[vx - 26, vy + (gora ? 28 : -28)]}>
        <circle cx={vx} cy={vy} r={7.5} fill={P.text} stroke={TLO} strokeWidth={2.5} />
        {!pIn && (
          <text x={vx + 12} y={vy + (gora ? 24 : -14)} fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.text} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT} pointerEvents="none">
            {`W${pkt(p, q)}`}
          </text>
        )}
      </SvgPart>

      {/* ekstrema na przedziale */}
      {przedzial && (
        <SvgPart id="ekstrema" anchor={kMax ? [X(kMax.x) + 26, Y(kMax.y) - 22] : [R - 20, T + 20]}>
          <g pointerEvents="none">
            {kand.map((k) => {
              const isMax = k === kMax;
              const isMin = k === kMin;
              return (
                <g key={k.t}>
                  <circle cx={X(k.x)} cy={Y(k.y)} r={isMax || isMin ? 9 : 6} fill={isMax || isMin ? P.accent : TLO} stroke={P.accent} strokeWidth={3} />
                  {(isMax || isMin) && (
                    <text x={X(k.x) + (k.x >= p ? 12 : -12)} y={Y(k.y) + (isMax ? -12 : 24)} textAnchor={k.x >= p ? "start" : "end"} fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.accent} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                      {`${isMax ? "max" : "min"} ${liczba(k.y)}`}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}

      {/* opis */}
      <SvgPart id="opis" anchor={narrow ? [W - 22, 20] : [W - 24, 26]}>
        {narrow ? (
          <>
            <Panel rows={rows.slice(0, 1)} x={W / 2} y={36} w={W - 24} rowH={26} fs={20} anchor="middle" />
            <Panel rows={(rows.length > 6 ? rows.filter((r) => !r.t.startsWith("= ")) : rows).slice(1, 6)} x={W / 2} y={B + 32} w={W - 24} rowH={26} fs={18} anchor="middle" />
          </>
        ) : (
          <Panel rows={rows} x={W - panelW - 10} y={56} w={panelW} rowH={33} fs={17} />
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „działka” ───────────────────────── */

function Dzialka({
  svgRef,
  W,
  narrow,
  siatka,
  sciana,
  x: xIn,
  setX,
}: {
  svgRef: RefObject<SVGSVGElement | null>;
  W: number;
  narrow: boolean;
  siatka: number;
  sciana: number;
  x: number;
  setX: (v: number) => void;
}) {
  const S = siatka;
  const half = S / 2;
  const x = Math.min(half, Math.max(0, xIn));
  const y = S - 2 * x;
  const Pf = (t: number) => t * (S - 2 * t);
  const pole = Pf(x);
  const pV = half / 2;
  const qV = Pf(pV);
  const scianaOk = sciana > 0;
  const xMinD = scianaOk ? Math.max(0, (S - sciana) / 2) : 0;
  const wDziedzinie = x > 0 && x < half && (!scianaOk || y <= sciana + 1e-9);
  const pIn = !scianaOk || pV >= xMinD;
  const best = pIn ? pV : xMinD;

  /* układ: szeroko – ogródek z lewej, wykres z prawej; wąsko – jeden pod drugim */
  const gL = narrow ? 24 : 30;
  const gR = narrow ? W - 24 : W * 0.44;
  const gT = narrow ? 44 : 70;
  const gScale = Math.min((gR - gL) / S, (narrow ? 140 : 220) / half);
  const gW = S * gScale;
  const gx0 = (gL + gR) / 2 - gW / 2;
  const wallY = gT;
  const rectW = y * gScale;
  const rectH = x * gScale;
  const rx0 = gx0 + (gW - rectW) / 2;
  const scianaW = scianaOk ? Math.min(gW, sciana * gScale) : gW;
  const sx0 = gx0 + (gW - scianaW) / 2;
  const zaDlugi = scianaOk && y > sciana + 1e-9;

  const cL = narrow ? 58 : W * 0.5 + 40;
  const cR = W - (narrow ? 18 : 26);
  const cT = narrow ? 244 : 70;
  const cB = narrow ? H - 110 : H - 120;
  const PX = (t: number) => cL + (t / half) * (cR - cL);
  const PY = (v: number) => cB - (v / (qV * 1.12)) * (cB - cT);
  const krX = krokOsi(half, cR - cL, narrow ? 36 : 30);
  const krY = krokOsi(qV * 1.12, cB - cT, 26);
  const xs: number[] = [];
  for (let t = krX; t <= half + 1e-9; t += krX) xs.push(t);
  const ys: number[] = [];
  for (let v = krY; v <= qV * 1.12; v += krY) ys.push(v);

  let dCurve = "";
  let dTrail = "";
  for (let i = 0; i <= 120; i++) {
    const t = (half * i) / 120;
    dCurve += `${i ? "L" : "M"}${PX(t).toFixed(1)},${PY(Pf(t)).toFixed(1)}`;
  }
  const steps = Math.max(1, Math.round((x / half) * 120));
  for (let i = 0; i <= steps; i++) {
    const t = (x * i) / steps;
    dTrail += `${i ? "L" : "M"}${PX(t).toFixed(1)},${PY(Pf(t)).toFixed(1)}`;
  }

  let dragging = false;
  const ustaw = (e: PointerEvent<SVGElement>) => {
    const pnt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!pnt) return;
    const t = Math.round(Math.min(half, Math.max(0, ((pnt.x - cL) / (cR - cL)) * half)) * 2) / 2;
    if (t !== x) setX(t);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      ustaw(e);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (dragging || (e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) ustaw(e);
    },
    onPointerUp: () => (dragging = false),
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
    style: { cursor: "ew-resize", touchAction: "none" as const },
  };

  const fs = narrow ? 18 : 16;
  const D = scianaOk ? `D = [${liczba(xMinD)}; ${liczba(half)})` : `D = (0; ${liczba(half)})`;
  const rach1 = `x = ${liczba(x)} m,  bok przy ścianie ${liczba(S)} − 2 · ${liczba(x)} = ${liczba(y)} m`;
  const rach2 = `P = ${liczba(x)} · ${liczba(y)} = ${liczba(pole)} m²`;
  const rach3 = !wDziedzinie
    ? zaDlugi
      ? `${liczba(y)} m > ${liczba(sciana)} m ściany – poza dziedziną`
      : "poza dziedziną – bok musi być dodatni"
    : Math.abs(x - best) < 1e-9
      ? pIn
        ? `największe pole: ${liczba(qV)} m² (wierzchołek)`
        : `największe pole: ${liczba(Pf(best))} m² na krańcu dziedziny`
      : pIn
        ? `wierzchołek: x = ${liczba(pV)} m, P = ${liczba(qV)} m²`
        : `wierzchołek x = ${liczba(pV)} ∉ D – szukaj na krańcu`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Ogródek przy ścianie: x = ${liczba(x)} m, pole ${liczba(pole)} m²`} style={{ touchAction: "none" }}>
      {/* ściana */}
      <SvgPart id="sciana" anchor={[sx0 + scianaW + 22, wallY - 16]}>
        <g pointerEvents="none">
          {scianaOk && <line x1={gx0} x2={gx0 + gW} y1={wallY} y2={wallY} stroke={P.faint} strokeWidth={3} strokeDasharray="5 7" />}
          <rect x={sx0} y={wallY - 12} width={scianaW} height={12} fill="rgba(242,241,248,0.18)" stroke={P.muted} strokeWidth={1.5} />
          {Array.from({ length: Math.floor(scianaW / 14) }, (_, i) => (
            <line key={i} x1={sx0 + i * 14 + 2} x2={sx0 + i * 14 + 12} y1={wallY - 1} y2={wallY - 11} stroke={P.muted} strokeWidth={1.2} />
          ))}
          <text x={sx0 + scianaW / 2} y={wallY - 20} textAnchor="middle" fontSize={fs - 1} fill={P.muted} fontFamily={FONT}>
            {scianaOk ? `ściana ${liczba(sciana)} m` : "ściana budynku"}
          </text>
        </g>
      </SvgPart>

      {/* ogródek */}
      <SvgPart id="ogrodek" anchor={[rx0 + rectW / 2, wallY + rectH / 2]}>
        <rect x={rx0} y={wallY} width={Math.max(1, rectW)} height={Math.max(1, rectH)} fill={zaDlugi ? P.warn : P.accent} fillOpacity={0.14} />
        {rectW > 70 && rectH > 30 && (
          <text x={rx0 + rectW / 2} y={wallY + rectH / 2 + 6} textAnchor="middle" fontSize={fs} fontWeight={700} fill={zaDlugi ? P.warn : P.accent} fontFamily={FONT} pointerEvents="none">
            {`${liczba(pole)} m²`}
          </text>
        )}
      </SvgPart>

      {/* boki z siatki */}
      <SvgPart id="boki" anchor={[rx0 - 22, wallY + rectH / 2]}>
        <g pointerEvents="none">
          <path d={`M${rx0},${wallY} V${wallY + rectH} H${rx0 + rectW} V${wallY}`} fill="none" stroke={zaDlugi ? P.warn : P.x} strokeWidth={4} strokeLinejoin="round" />
          {rectH > 14 && (
            <>
              <text x={rx0 - 8} y={wallY + rectH / 2 + 5} textAnchor="end" fontSize={fs} fontWeight={700} fill={P.x} fontFamily={FONT}>{`x`}</text>
              <text x={rx0 + rectW + 8} y={wallY + rectH / 2 + 5} fontSize={fs} fontWeight={700} fill={P.x} fontFamily={FONT}>{`x`}</text>
            </>
          )}
          <text x={rx0 + rectW / 2} y={wallY + rectH + 22} textAnchor="middle" fontSize={fs} fontWeight={700} fill={zaDlugi ? P.warn : P.x} fontFamily={FONT}>
            {`${liczba(S)} − 2x = ${liczba(y)} m`}
          </text>
        </g>
      </SvgPart>

      {/* wykres pola */}
      <SvgPart id="wykres-pola" anchor={[PX(half * 0.82) + 18, PY(Pf(half * 0.82)) - 10]}>
        <g pointerEvents="none">
          {xs.map((t) => (
            <g key={`x${t}`}>
              <line x1={PX(t)} x2={PX(t)} y1={cT} y2={cB} stroke={P.grid} />
              <text x={PX(t)} y={cB + 20} textAnchor="middle" fontSize={fs - 2} fill={P.muted} fontFamily={FONT}>
                {liczba(t)}
              </text>
            </g>
          ))}
          {ys.map((v) => (
            <g key={`y${v}`}>
              <line x1={cL} x2={cR} y1={PY(v)} y2={PY(v)} stroke={P.grid} />
              <text x={cL - 6} y={PY(v) + 5} textAnchor="end" fontSize={fs - 2} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            </g>
          ))}
          <line x1={cL} x2={cR + 6} y1={cB} y2={cB} stroke={P.line} strokeWidth={2} />
          <line x1={cL} x2={cL} y1={cB} y2={cT - 8} stroke={P.line} strokeWidth={2} />
          <text x={cR + 4} y={cB - 8} textAnchor="end" fontSize={fs - 1} fontWeight={700} fill={P.x} fontFamily={FONT}>
            x (m)
          </text>
          <text x={cL + 8} y={cT - 2} fontSize={fs - 1} fontWeight={700} fill={P.y} fontFamily={FONT}>
            P (m²)
          </text>
          <path d={dCurve} fill="none" stroke={P.muted} strokeWidth={2.2} strokeDasharray="6 6" />
          <path d={dTrail} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" />
        </g>
        <rect x={cL} y={cT} width={cR - cL} height={cB - cT} fill="transparent" {...drag} />
      </SvgPart>

      {/* dziedzina praktyczna */}
      <SvgPart id="dziedzina-praktyczna" anchor={[(PX(xMinD) + PX(half)) / 2, cB + 40]}>
        <g pointerEvents="none">
          <line x1={PX(xMinD)} x2={PX(half)} y1={cB} y2={cB} stroke={P.x} strokeWidth={6} strokeOpacity={0.7} />
          <circle cx={PX(xMinD)} cy={cB} r={6} fill={scianaOk && xMinD > 0 ? P.x : TLO} stroke={P.x} strokeWidth={2.5} />
          <circle cx={PX(half)} cy={cB} r={6} fill={TLO} stroke={P.x} strokeWidth={2.5} />
        </g>
      </SvgPart>

      {/* wierzchołek */}
      <SvgPart id="wierzcholek-pola" anchor={[PX(pV) - 26, PY(qV) - 24]}>
        <g pointerEvents="none">
          <line x1={PX(pV)} x2={PX(pV)} y1={PY(qV)} y2={cB} stroke={P.muted} strokeDasharray="4 5" />
          <circle cx={PX(pV)} cy={PY(qV)} r={6} fill={pIn ? P.text : P.warn} stroke={TLO} strokeWidth={2} />
          <text x={PX(pV)} y={PY(qV) - 12} textAnchor="middle" fontSize={fs - 1} fontWeight={700} fill={pIn ? P.text : P.warn} fontFamily={FONT}>
            {`W${pkt(pV, qV)}`}
          </text>
        </g>
      </SvgPart>

      {/* punkt (x, P(x)) */}
      <SvgPart id="punkt-pola" anchor={[PX(x) + 24, PY(pole) + 22]}>
        <line x1={PX(x)} x2={PX(x)} y1={PY(pole)} y2={cB} stroke={wDziedzinie ? P.accent : P.warn} strokeWidth={1.5} strokeDasharray="3 4" pointerEvents="none" />
        <circle cx={PX(x)} cy={PY(pole)} r={9} fill={wDziedzinie ? P.accent : P.warn} stroke={TLO} strokeWidth={2.5} />
        <circle cx={PX(x)} cy={PY(pole)} r={22} fill="transparent" {...drag} />
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="rachunek-pola" anchor={[W - 24, H - 74]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <text x={W / 2} y={H - 66} textAnchor="middle" fontSize={Math.min(fs, (W - 20) / (rach1.length * 0.52))} fill={P.text}>
            {rach1}
          </text>
          <text x={W / 2} y={H - 40} textAnchor="middle" fontSize={fs + 3} fontWeight={700} fill={wDziedzinie ? P.accent : P.warn}>
            {rach2}
            <tspan dx={18} fontSize={fs} fontWeight={600} fill={P.x}>
              {D}
            </tspan>
          </text>
          <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={Math.min(fs, (W - 20) / (rach3.length * 0.52))} fontWeight={600} fill={!wDziedzinie || !pIn ? P.warn : P.muted}>
            {rach3}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
