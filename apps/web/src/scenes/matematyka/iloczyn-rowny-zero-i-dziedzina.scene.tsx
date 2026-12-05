/**
 * Iloczyn równy zero, x² = a kontra x³ = b i dziedzina równania wymiernego (SVG) – lekcje LO 2
 * „Równania wielomianowe w postaci iloczynowej” i „Równania wymierne i dziedzina”. Scena spoza listy briefu, zespół: M2.
 *
 * Tryby (`tryb`):
 * - "czynniki": równanie z lekcji w postaci iloczynu (`rownanie`). Każdy czynnik w osobnym wierszu: „czynnik = 0”
 *   i jego rozwiązania (stała ≠ 0 – nic; x² + 9 – brak, bo kwadrat ≥ 0; x³ + 27 – jedno, ujemne). Rozwiązania
 *   czynników spadają na wspólną oś liczbową; „lub” = suma zbiorów. Klik w wiersz (albo przycisk „Dalej”)
 *   odsłania kolejne czynniki (`etap` = ile odsłonięto; domyślnie wszystkie).
 * - "potega": dlaczego x² = a ma 2, 1 albo 0 rozwiązań, a x³ = b zawsze jedno: wykres y = x² (albo y = x³)
 *   i pozioma prosta y = a – rozwiązania to punkty przecięcia (`stopien` 2 | 3, `a` – prawa strona).
 * - "dziedzina": równanie wymierne z lekcji (`rownanie`). Etapy: 0 – równanie, 1 – dziedzina (dziurki na osi
 *   w miejscach zerowych mianowników), 2 – na krzyż (albo licznik = 0), 3 – kandydaci spadają na oś,
 *   4 – konfrontacja: kandydat w dziurce to pierwiastek obcy (odrzucamy), reszta to rozwiązania.
 *
 * Elementy (id → YAML `parts`):
 *   czynniki: "rownanie", "czynniki", "os", "pierwiastki", "rozwiazanie", "przyciski";
 *   potega: "wykres", "prosta", "przeciecia", "rozwiazanie";
 *   dziedzina: "rownanie", "dziurki", "na-krzyz", "kandydaci", "obcy", "rozwiazanie", "przyciski".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("czynniki" | "potega" | "dziedzina"), etap, rownanie (czynniki: "potwor" | "liniowe" | "x4-9x2" |
 *   "pusty-nawias" | "wszystko"; dziedzina: "rowerzysta" | "kwadratowe" | "obcy" | "zero-ok" | "zero-obcy" |
 *   "wspolny-czynnik" – (x − 3)(x + 2)/((x − 3)(x − 1)) = 0, LO 1 rozszerzony, zespół M1b),
 *   stopien (2 | 3), a (prawa strona w trybie „potega”).
 * Przyciski sceny (i klik w wiersz czynnika) przestawiają `etap` przez setValue – w lekcji `etap` musi być
 * kontrolką `controls`, inaczej przestawiony etap „przykleiłby się” do kolejnych kroków.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;
const TLO = "#0b0a17";

/* ───────────────────────── dane z lekcji ───────────────────────── */

interface Rozw {
  v: number;
  t: string;
}
interface Czynnik {
  t: string;
  /** krótki rachunek: „2x + 5 = 0 → x = −5/2” */
  r: string;
  roz: Rozw[];
  /** dlaczego brak (stała, kwadrat) */
  brak?: string;
}

const S7 = Math.sqrt(7);
const ROWNANIA: Record<string, { zapis: string; przed?: string; cz: Czynnik[]; od: number; do: number }> = {
  potwor: {
    zapis: "(x − 3)(2x + 5)(x² − 7)(x³ + 8) = 0",
    cz: [
      { t: "x − 3", r: "x = 3", roz: [{ v: 3, t: "3" }] },
      { t: "2x + 5", r: "2x = −5 → x = −5/2", roz: [{ v: -2.5, t: "−5/2" }] },
      { t: "x² − 7", r: "x² = 7 → x = −√7 lub √7", roz: [{ v: -S7, t: "−√7" }, { v: S7, t: "√7" }] },
      { t: "x³ + 8", r: "x³ = −8 → x = −2 (tylko jedno)", roz: [{ v: -2, t: "−2" }] },
    ],
    od: -4,
    do: 4,
  },
  liniowe: {
    zapis: "−4(x − 3)(2x + 5)(7 − x) = 0",
    cz: [
      { t: "−4", r: "stała ≠ 0 – nie daje rozwiązań", roz: [], brak: "stała" },
      { t: "x − 3", r: "x = 3", roz: [{ v: 3, t: "3" }] },
      { t: "2x + 5", r: "2x = −5 → x = −5/2", roz: [{ v: -2.5, t: "−5/2" }] },
      { t: "7 − x", r: "x = 7", roz: [{ v: 7, t: "7" }] },
    ],
    od: -4,
    do: 8,
  },
  "x4-9x2": {
    zapis: "x²(x² − 9) = 0",
    przed: "x⁴ − 9x² = 0  →  wyłączamy x² przed nawias",
    cz: [
      { t: "x²", r: "x = 0 (ginie przy dzieleniu przez x²!)", roz: [{ v: 0, t: "0" }] },
      { t: "x² − 9", r: "x² = 9 → x = −3 lub 3", roz: [{ v: -3, t: "−3" }, { v: 3, t: "3" }] },
    ],
    od: -5,
    do: 5,
  },
  "pusty-nawias": {
    zapis: "(x − 3)(x² + 4) = 0",
    cz: [
      { t: "x − 3", r: "x = 3", roz: [{ v: 3, t: "3" }] },
      { t: "x² + 4", r: "x² = −4 – brak (kwadrat nie bywa ujemny)", roz: [], brak: "kwadrat" },
    ],
    od: -5,
    do: 5,
  },
  wszystko: {
    zapis: "−2x³(3x − 6)(x² − 7)(x² + 9)(x³ + 27) = 0",
    cz: [
      { t: "−2", r: "stała ≠ 0 – nic", roz: [], brak: "stała" },
      { t: "x³", r: "x = 0", roz: [{ v: 0, t: "0" }] },
      { t: "3x − 6", r: "3x = 6 → x = 2", roz: [{ v: 2, t: "2" }] },
      { t: "x² − 7", r: "x² = 7 → x = −√7 lub √7", roz: [{ v: -S7, t: "−√7" }, { v: S7, t: "√7" }] },
      { t: "x² + 9", r: "x² = −9 – brak rozwiązań", roz: [], brak: "kwadrat" },
      { t: "x³ + 27", r: "x³ = −27 → x = −3", roz: [{ v: -3, t: "−3" }] },
    ],
    od: -4,
    do: 4,
  },
};

interface Wymierne {
  zapis: string;
  zm: string;
  mian: { t: string; zero: number; tz: string }[];
  krzyz: string[];
  kand: Rozw[];
  od: number;
  do: number;
}

const WYMIERNE: Record<string, Wymierne> = {
  rowerzysta: {
    zapis: "20/(v − 5) = 30/(v + 5)",
    zm: "v",
    mian: [
      { t: "v − 5", zero: 5, tz: "5" },
      { t: "v + 5", zero: -5, tz: "−5" },
    ],
    krzyz: ["20(v + 5) = 30(v − 5)", "20v + 100 = 30v − 150", "250 = 10v"],
    kand: [{ v: 25, t: "25" }],
    od: -10,
    do: 30,
  },
  kwadratowe: {
    zapis: "(3x − 4)/(x − 2) = 2x/(x + 1)",
    zm: "x",
    mian: [
      { t: "x − 2", zero: 2, tz: "2" },
      { t: "x + 1", zero: -1, tz: "−1" },
    ],
    krzyz: ["(3x − 4)(x + 1) = 2x(x − 2)", "x² + 3x − 4 = 0", "Δ = 25, √Δ = 5"],
    kand: [
      { v: -4, t: "−4" },
      { v: 1, t: "1" },
    ],
    od: -6,
    do: 6,
  },
  obcy: {
    zapis: "(x + 2)/(x − 3) = (3x − 2)/(2x − 6)",
    zm: "x",
    mian: [
      { t: "x − 3", zero: 3, tz: "3" },
      { t: "2x − 6", zero: 3, tz: "3" },
    ],
    krzyz: ["(x + 2)(2x − 6) = (3x − 2)(x − 3)", "x² − 9x + 18 = 0", "Δ = 9, √Δ = 3"],
    kand: [
      { v: 3, t: "3" },
      { v: 6, t: "6" },
    ],
    od: -3,
    do: 8,
  },
  "zero-ok": {
    zapis: "(2x − 6)/(x + 1) = 0",
    zm: "x",
    mian: [{ t: "x + 1", zero: -1, tz: "−1" }],
    krzyz: ["ułamek = 0 ⇔ licznik = 0", "2x − 6 = 0"],
    kand: [{ v: 3, t: "3" }],
    od: -4,
    do: 5,
  },
  "zero-obcy": {
    zapis: "(x − 3)/(2x − 6) = 0",
    zm: "x",
    mian: [{ t: "2x − 6", zero: 3, tz: "3" }],
    krzyz: ["ułamek = 0 ⇔ licznik = 0", "x − 3 = 0"],
    kand: [{ v: 3, t: "3" }],
    od: -4,
    do: 5,
  },
  // zespół M1b – LO 1 rozszerzony „Nierówności wymierne i pułapka mianownika” (przykład wprowadzający)
  "wspolny-czynnik": {
    zapis: "(x − 3)(x + 2)/((x − 3)(x − 1)) = 0",
    zm: "x",
    mian: [
      { t: "x − 3", zero: 3, tz: "3" },
      { t: "x − 1", zero: 1, tz: "1" },
    ],
    krzyz: ["ułamek = 0 ⇔ licznik = 0", "(x − 3)(x + 2) = 0"],
    kand: [
      { v: -2, t: "−2" },
      { v: 3, t: "3" },
    ],
    // wąski zakres: podpisy „mianownik = 0” nad 1 i 3 nie mogą na siebie wejść
    od: -2.5,
    do: 4,
  },
};

function Przycisk({ x, y, w, label, on, disabled }: { x: number; y: number; w: number; label: string; on: () => void; disabled?: boolean }) {
  const col = disabled ? P.dim : P.accent;
  return (
    <g
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      style={{ cursor: disabled ? "default" : "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) on();
      }}
    >
      <rect x={x} y={y} width={w} height={42} rx={21} fill={col} fillOpacity={disabled ? 0.04 : 0.14} stroke={col} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize={17} fontWeight={600} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Oś liczbowa z kreskami co 1 (albo co 2/5 przy długim zakresie). */
function Os({ X, y, od, do: doV, L, R, narrow }: { X: (v: number) => number; y: number; od: number; do: number; L: number; R: number; narrow: boolean }) {
  const span = doV - od;
  const co = (R - L) / span >= (narrow ? 34 : 28) ? 1 : (R - L) / span >= 14 ? 2 : 5;
  const t: number[] = [];
  for (let v = Math.ceil(od); v <= doV; v++) t.push(v);
  return (
    <g pointerEvents="none">
      <line x1={L - 14} x2={R + 14} y1={y} y2={y} stroke={P.line} strokeWidth={2.5} />
      <path d={`M${R + 22},${y} l-13,-7 v14 Z`} fill={P.line} />
      {t.map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={y - (v % co === 0 ? 6 : 3)} y2={y + (v % co === 0 ? 6 : 3)} stroke={P.line} strokeWidth={v === 0 ? 2.2 : 1.3} />
          {v % co === 0 && (
            <text x={X(v)} y={y + 26} textAnchor="middle" fontSize={narrow ? 16 : 14} fill={v === 0 ? P.text : P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function IloczynRownyZeroIDziedzina() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "czynniki"));
  const tryb = trybRaw === "potega" ? "potega" : trybRaw === "dziedzina" ? "dziedzina" : "czynniki";
  const rownanie = String(useSceneValue("rownanie", tryb === "dziedzina" ? "obcy" : "potwor"));
  const etapIn = Number(useSceneValue("etap", 99));
  const stopien = Number(useSceneValue("stopien", 2)) === 3 ? 3 : 2;
  const aIn = Number(useSceneValue("a", 9));
  const [etapLoc, setEtapLoc] = useStepLocal<number | null>(null, `${tryb}|${rownanie}|${etapIn}`);
  const setEtap = (v: number) => {
    setEtapLoc(v);
    scene.setValue("etap", v);
  };
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 940);
  const narrow = W < 640;

  /* ───────────── potęga ───────────── */
  if (tryb === "potega") {
    const a = aIn;
    const L = narrow ? 20 : 40;
    const R = narrow ? W - 20 : W - 340;
    const T = narrow ? 64 : 30;
    const B = narrow ? 312 : H - 24;
    const xm = stopien === 2 ? 5.6 : 3.4;
    const ymax = stopien === 2 ? 29 : 32;
    const ymin = stopien === 2 ? -10 : -32;
    const X = (v: number) => L + ((v + xm) / (2 * xm)) * (R - L);
    const Y = (v: number) => B - ((v - ymin) / (ymax - ymin)) * (B - T);
    const f = (x: number) => (stopien === 2 ? x * x : x * x * x);
    let d = "";
    for (let i = 0; i <= 200; i++) {
      const x = -xm + (2 * xm * i) / 200;
      const y = Math.max(ymin - 2, Math.min(ymax + 2, f(x)));
      d += `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
    }
    const roots = stopien === 2 ? (a > 1e-9 ? [-Math.sqrt(a), Math.sqrt(a)] : Math.abs(a) < 1e-9 ? [0] : []) : [Math.cbrt(a)];
    const dokl = (v: number) => {
      const r = Math.round(v);
      return Math.abs(v - r) < 1e-9 ? liczba(r) : `≈ ${liczba(v, 2)}`;
    };
    const pierw = (v: number) => {
      const s = Math.sqrt(Math.abs(v));
      return Math.abs(s - Math.round(s)) < 1e-9 ? liczba(Math.round(s)) : `√${liczba(Math.abs(v))}`;
    };
    const kub = (v: number) => {
      const c = Math.cbrt(v);
      return Math.abs(c - Math.round(c)) < 1e-9 ? liczba(Math.round(c)) : `∛${nwP(v)}`;
    };
    const naglowek = stopien === 2 ? `x² = ${liczba(a)}` : `x³ = ${liczba(a)}`;
    const czynnik = stopien === 2 ? `x² ${a >= 0 ? "−" : "+"} ${liczba(Math.abs(a))} = 0` : `x³ ${a >= 0 ? "−" : "+"} ${liczba(Math.abs(a))} = 0`;
    const wynik =
      stopien === 2
        ? a > 1e-9
          ? `x = −${pierw(a)} lub x = ${pierw(a)}`
          : Math.abs(a) < 1e-9
            ? "x = 0 – jedno rozwiązanie"
            : "brak rozwiązań – x² ≥ 0"
        : `x = ${kub(a)}${Math.abs(a) > 1e-9 ? ` – jedno, ${a > 0 ? "dodatnie" : "ujemne"}` : ""}`;
    const ile = roots.length;
    const opis =
      stopien === 2
        ? a > 1e-9
          ? "prosta przecina parabolę w 2 punktach"
          : Math.abs(a) < 1e-9
            ? "prosta dotyka paraboli w wierzchołku"
            : "prosta biegnie pod parabolą – 0 punktów"
        : "wykres x³ rośnie od −∞ do +∞ – każdą wysokość mija raz";
    const yA = Math.max(ymin, Math.min(ymax, a));
    const ystep = stopien === 2 ? 5 : 8;
    const yt: number[] = [];
    for (let v = Math.ceil(ymin / ystep) * ystep; v <= ymax; v += ystep) if (v !== 0) yt.push(v);
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${naglowek}: ${wynik}`}>
        <g pointerEvents="none">
          {yt.map((v) => (
            <g key={v}>
              <line x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
              <text x={X(0) - 8} y={Y(v) + 5} textAnchor="end" fontSize={narrow ? 15 : 13} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            </g>
          ))}
          <line x1={L} x2={R} y1={Y(0)} y2={Y(0)} stroke={P.line} strokeWidth={2.2} />
          <line x1={X(0)} x2={X(0)} y1={B} y2={T} stroke={P.line} strokeWidth={2.2} />
          {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]
            .filter((v) => Math.abs(v) < xm)
            .map((v) => (
              <text key={v} x={X(v)} y={Y(0) + 20} textAnchor="middle" fontSize={narrow ? 15 : 13} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            ))}
        </g>
        <SvgPart id="wykres" anchor={[X(xm * 0.72) + 20, Y(Math.min(ymax * 0.8, f(xm * 0.72)))]}>
          <path d={d} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={20} />
          <text x={X(-xm * 0.9)} y={Y(Math.min(ymax * 0.9, f(-xm * 0.9))) + (stopien === 2 ? 0 : -10)} fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            {stopien === 2 ? "y = x²" : "y = x³"}
          </text>
        </SvgPart>
        <SvgPart id="prosta" anchor={[R - 26, Y(yA) - 22]}>
          <line x1={L} x2={R} y1={Y(yA)} y2={Y(yA)} stroke={P.y} strokeWidth={3} />
          <text x={R - 6} y={Y(yA) - 10} textAnchor="end" fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.y} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT} pointerEvents="none">
            {`y = ${liczba(a)}`}
          </text>
        </SvgPart>
        <SvgPart id="przeciecia" anchor={roots.length ? [X(roots[roots.length - 1]!) + 24, Y(0) + 36] : [X(0) + 30, Y(0) + 36]}>
          {roots.map((r) => (
            <g key={r} pointerEvents="none">
              <line x1={X(r)} x2={X(r)} y1={Y(yA)} y2={Y(0)} stroke={P.accent} strokeWidth={2} strokeDasharray="4 4" />
              <circle cx={X(r)} cy={Y(yA)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
              <circle cx={X(r)} cy={Y(0)} r={6} fill={P.accent} />
              <text x={X(r)} y={Y(0) + 40} textAnchor="middle" fontSize={narrow ? 18 : 16} fontWeight={700} fill={P.accent} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                {dokl(r)}
              </text>
            </g>
          ))}
        </SvgPart>
        <SvgPart id="rozwiazanie" anchor={narrow ? [W - 26, 20] : [W - 26, 40]}>
          <g pointerEvents="none" fontFamily={FONT}>
            {narrow ? (
              <>
                <text x={W / 2} y={38} textAnchor="middle" fontSize={24} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
                  {`${czynnik}  ⇔  ${naglowek}`}
                </text>
                <text x={W / 2} y={350} textAnchor="middle" fontSize={22} fontWeight={700} fill={ile ? P.accent : P.warn}>
                  {wynik}
                </text>
                <text x={W / 2} y={382} textAnchor="middle" fontSize={Math.min(18, (W - 20) / (opis.length * 0.52))} fill={P.muted}>
                  {opis}
                </text>
                <text x={W / 2} y={412} textAnchor="middle" fontSize={18} fill={P.muted}>
                  {`rozwiązań: ${ile}`}
                </text>
              </>
            ) : (
              <>
                <text x={W - 320} y={70} fontSize={20} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
                  {czynnik}
                </text>
                <text x={W - 320} y={106} fontSize={20} fontWeight={700} fill={P.text}>
                  {`⇔  ${naglowek}`}
                </text>
                <text x={W - 320} y={150} fontSize={Math.min(19, 300 / (wynik.length * 0.55))} fontWeight={700} fill={ile ? P.accent : P.warn}>
                  {wynik}
                </text>
                <text x={W - 320} y={186} fontSize={Math.min(16, 300 / (opis.length * 0.5))} fill={P.muted}>
                  {opis}
                </text>
                <text x={W - 320} y={220} fontSize={17} fill={P.muted}>
                  {`liczba rozwiązań: ${ile}`}
                </text>
                <text x={W - 320} y={262} fontSize={15} fill={P.dim}>
                  {stopien === 2 ? "kwadrat liczby nigdy nie jest ujemny" : "trzecia potęga zachowuje znak:"}
                </text>
                <text x={W - 320} y={284} fontSize={15} fill={P.dim}>
                  {stopien === 2 ? "(−3)² = 3² = 9 – dwie liczby, ten sam kwadrat" : "(−2)³ = −8, 2³ = 8"}
                </text>
              </>
            )}
          </g>
        </SvgPart>
      </SvgStage>
    );
  }

  /* ───────────── dziedzina ───────────── */
  if (tryb === "dziedzina") {
    const R0 = WYMIERNE[rownanie] ?? WYMIERNE.obcy!;
    const etap = Math.min(4, Math.max(0, etapLoc ?? (etapIn > 4 ? 4 : etapIn)));
    const L = narrow ? 28 : 50;
    const R = W - (narrow ? 28 : 50);
    const Y0 = 250;
    const X = (v: number) => L + ((v - R0.od) / (R0.do - R0.od)) * (R - L);
    const zakazane = [...new Set(R0.mian.map((m) => m.zero))];
    const D = `D = ℝ \\ {${zakazane
      .sort((a, b) => a - b)
      .map((v) => liczba(v))
      .join(", ")}}`;
    const ok = R0.kand.filter((k) => !zakazane.includes(k.v));
    const obce = R0.kand.filter((k) => zakazane.includes(k.v));
    const zbior = ok.length ? `${R0.zm} ∈ {${ok.map((k) => k.t).join(", ")}}` : `${R0.zm} ∈ ∅ – brak rozwiązań`;
    const kandStr = R0.kand.map((k) => `${R0.zm} = ${k.t}`).join(", ");
    const fs = narrow ? 18 : 17;
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Równanie ${R0.zapis}, ${D}`}>
        <SvgPart id="rownanie" anchor={[W - 24, 22]}>
          <text x={W / 2} y={40} textAnchor="middle" fontSize={Math.min(narrow ? 24 : 26, (W - 20) / (R0.zapis.length * 0.58))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
            {R0.zapis}
          </text>
        </SvgPart>
        {etap >= 1 && (
          <SvgPart id="dziurki" anchor={[X(zakazane[0]!) + 26, Y0 - 52]}>
            <g pointerEvents="none" fontFamily={FONT}>
              <text x={W / 2} y={74} textAnchor="middle" fontSize={fs} fill={P.warn}>
                {`1. ${R0.mian.map((m) => `${m.t} ≠ 0 → ${R0.zm} ≠ ${m.tz}`).join(";  ")}`}
              </text>
              <text x={W / 2} y={100} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.warn}>
                {D}
              </text>
              {zakazane.map((v) => (
                <g key={v}>
                  <line x1={X(v)} x2={X(v)} y1={Y0 - 40} y2={Y0 - 14} stroke={P.warn} strokeWidth={1.5} strokeDasharray="3 4" />
                  <text x={X(v)} y={Y0 - 46} textAnchor="middle" fontSize={fs - 2} fill={P.warn}>
                    mianownik = 0
                  </text>
                </g>
              ))}
            </g>
          </SvgPart>
        )}
        {etap >= 2 && (
          <SvgPart id="na-krzyz" anchor={[W - 24, 132]}>
            <g pointerEvents="none" fontFamily={FONT}>
              <text x={W / 2} y={136} textAnchor="middle" fontSize={Math.min(fs, (W - 20) / (R0.krzyz.join("  ⇔  ").length * 0.5))} fill={P.text}>
                {`2. ${R0.krzyz.join("  ⇔  ")}`}
              </text>
              {etap >= 3 && (
                <text x={W / 2} y={166} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.text}>
                  {`3. kandydaci: ${kandStr}`}
                </text>
              )}
            </g>
          </SvgPart>
        )}
        <g>
          <Os X={X} y={Y0} od={R0.od} do={R0.do} L={L} R={R} narrow={narrow} />
          {/* dziedzina: cała oś bez dziurek */}
          {etap >= 1 && (
            <g pointerEvents="none">
              <line x1={L - 10} x2={R + 10} y1={Y0} y2={Y0} stroke={P.x} strokeWidth={6} strokeOpacity={0.45} />
              {zakazane.map((v) => (
                <circle key={v} cx={X(v)} cy={Y0} r={10} fill={TLO} stroke={P.warn} strokeWidth={3} />
              ))}
            </g>
          )}
        </g>
        {etap >= 3 && (
          <SvgPart id="kandydaci" anchor={[X(R0.kand[R0.kand.length - 1]!.v) + 26, Y0 + 52]}>
            <g pointerEvents="none" fontFamily={FONT}>
              {R0.kand.map((k) => {
                const zly = etap >= 4 && zakazane.includes(k.v);
                const dobry = etap >= 4 && !zakazane.includes(k.v);
                const col = zly ? P.warn : dobry ? P.accent : P.text;
                return (
                  <g key={k.t}>
                    <line x1={X(k.v)} x2={X(k.v)} y1={Y0 - 62} y2={Y0 - 16} stroke={col} strokeWidth={1.8} />
                    <path d={`M${X(k.v)},${Y0 - 12} l-6,-10 h12 Z`} fill={col} />
                    <circle cx={X(k.v)} cy={Y0} r={zly ? 6 : 8} fill={col} stroke={TLO} strokeWidth={2} />
                    <text x={X(k.v)} y={Y0 + 50} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={col}>
                      {zly ? `${k.t} ✗` : dobry ? `${k.t} ✓` : k.t}
                    </text>
                  </g>
                );
              })}
            </g>
          </SvgPart>
        )}
        {etap >= 4 && (
          <>
            {obce.length > 0 && (
              <SvgPart id="obcy" anchor={[X(obce[0]!.v) - 26, Y0 + 74]}>
                <text x={W / 2} y={Y0 + 82} textAnchor="middle" fontSize={Math.min(fs, (W - 20) / (34 * 0.52))} fontWeight={700} fill={P.warn} fontFamily={FONT} pointerEvents="none">
                  {`${obce.map((k) => `${R0.zm} = ${k.t}`).join(", ")} ∉ D – pierwiastek obcy, odrzucamy`}
                </text>
              </SvgPart>
            )}
            <SvgPart id="rozwiazanie" anchor={[W - 26, H - 88]}>
              <text x={W / 2} y={H - 72} textAnchor="middle" fontSize={narrow ? 23 : 23} fontWeight={700} fill={ok.length ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
                {zbior}
              </text>
            </SvgPart>
          </>
        )}
        <SvgPart id="przyciski" anchor={[W / 2 + 140, H - 30]}>
          <Przycisk x={W / 2 - 132} y={H - 52} w={124} label="◀ Wstecz" on={() => setEtap(Math.max(0, etap - 1))} disabled={etap === 0} />
          <Przycisk x={W / 2 + 8} y={H - 52} w={124} label={etap >= 4 ? "Od nowa" : "Dalej ▶"} on={() => setEtap(etap >= 4 ? 0 : etap + 1)} />
        </SvgPart>
      </SvgStage>
    );
  }

  /* ───────────── czynniki ───────────── */
  const RW = ROWNANIA[rownanie] ?? ROWNANIA.potwor!;
  const n = RW.cz.length;
  const etap = Math.min(n, Math.max(0, etapLoc ?? Math.min(n, etapIn)));
  const L = narrow ? 26 : 50;
  const R = W - (narrow ? 26 : 50);
  const rowH = n > 4 ? 30 : 34;
  const y0 = RW.przed ? 104 : 84;
  const Y0 = Math.max(y0 + n * rowH + 40, 268);
  const X = (v: number) => L + ((v - RW.od) / (RW.do - RW.od)) * (R - L);
  const pokazane = RW.cz.slice(0, etap);
  const wszystkie = pokazane.flatMap((c) => c.roz).sort((a, b) => a.v - b.v);
  const unikalne = wszystkie.filter((r, i) => i === 0 || Math.abs(r.v - wszystkie[i - 1]!.v) > 1e-9);
  const zbior = etap === 0 ? "" : unikalne.length ? `x ∈ {${unikalne.map((r) => r.t).join(", ")}}` : "x ∈ ∅ (na razie)";
  const fs = narrow ? 18 : 17;
  const kolX = narrow ? L : W / 2 - 250;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Równanie ${RW.zapis}`}>
      <SvgPart id="rownanie" anchor={[W - 24, 22]}>
        <text x={W / 2} y={40} textAnchor="middle" fontSize={Math.min(narrow ? 24 : 26, (W - 20) / (RW.zapis.length * 0.58))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
          {RW.zapis}
        </text>
        {RW.przed && (
          <text x={W / 2} y={70} textAnchor="middle" fontSize={fs - 1} fill={P.muted} fontFamily={FONT}>
            {RW.przed}
          </text>
        )}
      </SvgPart>
      <SvgPart id="czynniki" anchor={[kolX - 14 < 20 ? W - 24 : kolX - 14, y0 - 10]}>
        {RW.cz.map((c, i) => {
          const on = i < etap;
          const brak = c.roz.length === 0;
          const y = y0 + i * rowH;
          const pre = c.brak === "stała" ? `${c.t}:` : `${c.t} = 0:`;
          const t = on ? `${pre}  ${c.r}` : `${pre}  …`;
          return (
            <g
              key={i}
              role="button"
              aria-label={`czynnik ${c.t}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setEtap(on ? i : i + 1);
              }}
            >
              <rect x={kolX - 8} y={y - rowH / 2 - 4} width={Math.min(W - 2 * (kolX - 8), 520)} height={rowH - 2} rx={8} fill={on ? (brak ? P.warn : P.accent) : "transparent"} fillOpacity={0.07} stroke={P.faint} strokeOpacity={on ? 0 : 0.6} />
              <text x={kolX} y={y + 2} fontSize={Math.min(fs, (Math.min(W - 2 * kolX, 500)) / (t.length * 0.5))} fontWeight={on ? 600 : 500} fill={on ? (brak ? P.warn : P.text) : P.dim} fontFamily={FONT}>
                {t}
              </text>
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="os" anchor={[R - 10, Y0 + 44]}>
        <Os X={X} y={Y0} od={RW.od} do={RW.do} L={L} R={R} narrow={narrow} />
      </SvgPart>
      <SvgPart id="pierwiastki" anchor={unikalne.length ? [X(unikalne[unikalne.length - 1]!.v) + 24, Y0 - 40] : [W / 2, Y0 - 40]}>
        <g pointerEvents="none">
          {unikalne.map((r, i) => (
            <g key={r.t}>
              <circle cx={X(r.v)} cy={Y0} r={9} fill={P.accent} stroke={TLO} strokeWidth={2.5} />
              <text x={X(r.v)} y={Y0 - (i % 2 ? 40 : 18)} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.accent} stroke={TLO} strokeWidth={4} paintOrder="stroke" fontFamily={FONT}>
                {r.t}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>
      {etap > 0 && (
        <SvgPart id="rozwiazanie" anchor={[W - 26, H - 86]}>
          <text x={W / 2} y={H - 80} textAnchor="middle" fontSize={Math.min(narrow ? 23 : 24, (W - 20) / (zbior.length * 0.56))} fontWeight={700} fill={unikalne.length ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
            {etap < n ? `${zbior}  …` : zbior}
          </text>
        </SvgPart>
      )}
      <SvgPart id="przyciski" anchor={[W / 2 + 140, H - 30]}>
        <Przycisk x={W / 2 - 132} y={H - 52} w={124} label="◀ Wstecz" on={() => setEtap(Math.max(0, etap - 1))} disabled={etap === 0} />
        <Przycisk x={W / 2 + 8} y={H - 52} w={124} label={etap >= n ? "Od nowa" : "Dalej ▶"} on={() => setEtap(etap >= n ? 0 : etap + 1)} />
      </SvgPart>
    </SvgStage>
  );
}

const nwP = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));
