/**
 * Dwie proste i nierówność liniowa (SVG).
 *
 * Trzy tryby (`tryb`):
 * - „uklad” – układ dwóch równań liniowych jako dwie proste w układzie współrzędnych (te same jednostki na obu osiach).
 *   Prosta I: a1·x + b1·y = c1 (z `params`/`state`, domyślnie x + 2y = 7), prosta II: a2·x + b2·y = c2 (suwaki).
 *   Scena sama rozpoznaje: jeden punkt wspólny (oznaczony – podaje parę x, y), proste równoległe (sprzeczny –
 *   rachunek „II − k·I” daje fałsz 0 = …) albo pokrywające się (nieoznaczony – 0 = 0).
 * - „lustro” – dlaczego mnożenie przez −1 odwraca znak: punkty 2 i 5 na osi, etap 1 – oba „obracają się” wokół zera
 *   na −2 i −5; kolejność się zamienia: 2 < 5, ale −2 > −5.
 * - „nierownosc” – rozwiązywanie nierówności liniowej z lekcji (`przyklad`): etap 0 – nierówność i punkt próbny x
 *   (przeciągany po osi albo suwakiem) z odpowiedzią „prawda/fałsz”, etap 1 – wyrazy z x na jedną stronę,
 *   etap 2 – dzielenie przez współczynnik (przy ujemnym znak się odwraca) i zbiór rozwiązań jako półprosta.
 *
 * Elementy (id → YAML `parts`): prosta-1, prosta-2, punkt-wspolny, rachunek, osie (uklad); punkty, lustro (lustro);
 * nierownosc, punkt-probny, polprosta, kraniec (nierownosc).
 * Stan: tryb ("uklad" | "lustro" | "nierownosc"), a1, b1, c1, a2, b2, c2 (liczby), etap (0–2),
 * przyklad ("5-3x<=17" | "3x<=-12" | "4-2x<10" | "2(x-3)>=5x+3" | "-2x>6" | "3x>6" – dwa ostatnie: zespół M1b,
 * LO 1 rozszerzony), x (punkt próbny).
 */
import { useRef, type PointerEvent, type RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 480;

/** Ułamek zwykły, gdy mianownik jest mały (7/3, −1/2); inaczej przybliżenie. */
function ulamek(v: number): string {
  for (let d = 1; d <= 12; d++) {
    const p = Math.round(v * d);
    if (Math.abs(v * d - p) < 1e-9) return d === 1 ? liczba(p, 0) : `${p < 0 ? "−" : ""}${Math.abs(p)}/${d}`;
  }
  return `≈ ${liczba(v, 2)}`;
}

/** Wyrażenie a·x + b·y (bez zer i jedynek): „x + 2y”, „3x − y”, „−2y”. */
function lewa(a: number, b: number): string {
  const out: string[] = [];
  const term = (k: number, s: string) => {
    if (k === 0) return;
    const abs = Math.abs(k);
    const coef = abs === 1 ? "" : liczba(abs);
    out.push(out.length ? `${k < 0 ? "−" : "+"} ${coef}${s}` : `${k < 0 ? "−" : ""}${coef}${s}`);
  };
  term(a, "x");
  term(b, "y");
  return out.length ? out.join(" ") : "0";
}
const rownanie = (a: number, b: number, c: number) => `${lewa(a, b)} = ${liczba(c)}`;

/* ───────── nierówności z lekcji: p1·x + q1  znak  p2·x + q2 ───────── */
type Znak = "<" | "<=" | ">" | ">=";
const PRZYKLADY: Record<string, { tekst: string; p1: number; q1: number; znak: Znak; p2: number; q2: number; krok1: string }> = {
  "5-3x<=17": { tekst: "5 − 3x ≤ 17", p1: -3, q1: 5, znak: "<=", p2: 0, q2: 17, krok1: "| − 5" },
  "3x<=-12": { tekst: "3x ≤ −12", p1: 3, q1: 0, znak: "<=", p2: 0, q2: -12, krok1: "" },
  "4-2x<10": { tekst: "4 − 2x < 10", p1: -2, q1: 4, znak: "<", p2: 0, q2: 10, krok1: "| − 4" },
  "2(x-3)>=5x+3": { tekst: "2(x − 3) ≥ 5x + 3", p1: 2, q1: -6, znak: ">=", p2: 5, q2: 3, krok1: "| − 5x + 6" },
  // zespół M1b – LO 1 rozszerzony: (m − 2)x > 6 dla m = 0 i m = 5
  "-2x>6": { tekst: "−2x > 6", p1: -2, q1: 0, znak: ">", p2: 0, q2: 6, krok1: "" },
  "3x>6": { tekst: "3x > 6", p1: 3, q1: 0, znak: ">", p2: 0, q2: 6, krok1: "" },
};
const ZN: Record<Znak, string> = { "<": "<", "<=": "≤", ">": ">", ">=": "≥" };
const FLIP: Record<Znak, Znak> = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };
const holds = (l: number, z: Znak, r: number) => (z === "<" ? l < r : z === "<=" ? l <= r + 1e-9 : z === ">" ? l > r : l >= r - 1e-9);
const wspX = (k: number) => (k === 1 ? "x" : k === -1 ? "−x" : `${liczba(k)}x`);

export default function DwieProste() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "uklad"));
  const tryb = trybRaw === "lustro" || trybRaw === "nierownosc" ? trybRaw : "uklad";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const etap = Math.max(0, Math.round(Number(useSceneValue("etap", 0))));

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "uklad" ? "Dwie proste – układ równań" : tryb === "lustro" ? "Mnożenie nierówności przez minus jeden" : "Nierówność liniowa na osi"}
      style={{ touchAction: tryb === "nierownosc" ? "none" : undefined }}
    >
      {tryb === "uklad" && <Uklad W={W} narrow={narrow} />}
      {tryb === "lustro" && <Lustro W={W} narrow={narrow} etap={Math.min(1, etap)} />}
      {tryb === "nierownosc" && <Nierownosc W={W} narrow={narrow} etap={Math.min(2, etap)} svg={svgRef} />}
    </SvgStage>
  );
}

/* ═════════════════════════ układ równań ═════════════════════════ */

function Uklad({ W, narrow }: { W: number; narrow: boolean }) {
  const a1 = Number(useSceneValue("a1", 1));
  const b1 = Number(useSceneValue("b1", 2));
  const c1 = Number(useSceneValue("c1", 7));
  const a2 = Number(useSceneValue("a2", 3));
  const b2 = Number(useSceneValue("b2", -1));
  const c2 = Number(useSceneValue("c2", 7));

  const L = narrow ? 14 : 24;
  const R = narrow ? W - 14 : W - 330;
  const T = narrow ? 58 : 66;
  const B = narrow ? 288 : H - 24;
  const pw = R - L;
  const ph = B - T;
  // te same jednostki na obu osiach; widok wokół (3, 2), żeby było widać przykłady z lekcji
  const unit = Math.min(pw / 13, ph / 10.5);
  const cxv = 3;
  const cyv = 2.3;
  const X = (v: number) => L + pw / 2 + (v - cxv) * unit;
  const Y = (v: number) => T + ph / 2 - (v - cyv) * unit;
  const xmin = cxv - pw / 2 / unit;
  const xmax = cxv + pw / 2 / unit;
  const ymin = cyv - ph / 2 / unit;
  const ymax = cyv + ph / 2 / unit;
  const x0 = X(0);
  const y0 = Y(0);

  const linia = (a: number, b: number, c: number) => {
    if (b !== 0) {
      const x1 = xmin - 2;
      const x2 = xmax + 2;
      return { x1: X(x1), y1: Y((c - a * x1) / b), x2: X(x2), y2: Y((c - a * x2) / b) };
    }
    if (a !== 0) return { x1: X(c / a), y1: Y(ymin - 2), x2: X(c / a), y2: Y(ymax + 2) };
    return null;
  };
  const l1 = linia(a1, b1, c1);
  const l2 = linia(a2, b2, c2);

  const D = a1 * b2 - a2 * b1;
  let rodzaj: "oznaczony" | "sprzeczny" | "nieoznaczony" | "brak" = "brak";
  let px = 0;
  let py = 0;
  let k = 0;
  if (l1 && l2) {
    if (Math.abs(D) > 1e-9) {
      rodzaj = "oznaczony";
      px = (c1 * b2 - c2 * b1) / D;
      py = (a1 * c2 - a2 * c1) / D;
    } else {
      k = a1 !== 0 ? a2 / a1 : b2 / b1;
      rodzaj = Math.abs(c2 - k * c1) < 1e-9 ? "nieoznaczony" : "sprzeczny";
    }
  }
  const [tx, ty] = useTween([px, py], 6, useScene().motion > 0) as [number, number];
  const inView = rodzaj === "oznaczony" && px > xmin && px < xmax && py > ymin && py < ymax;

  const C1 = P.x;
  const C2 = P.y;
  const kol = rodzaj === "oznaczony" ? P.accent : rodzaj === "nieoznaczony" ? P.y : rodzaj === "sprzeczny" ? P.warn : P.muted;

  const ticks: number[] = [];
  for (let v = Math.ceil(xmin); v <= Math.floor(xmax); v++) if (v !== 0) ticks.push(v);
  const yt: number[] = [];
  for (let v = Math.ceil(ymin); v <= Math.floor(ymax); v++) if (v !== 0) yt.push(v);
  const every = unit < 28 ? 2 : 1;

  /* panel */
  const panelX = narrow ? W / 2 : W - 312;
  const anchor = narrow ? "middle" : "start";
  const py0 = narrow ? 314 : 96;
  const rowH = narrow ? 28 : 31;
  const kTxt = k === 1 ? "II − I" : `II − ${liczba(k)}·I`;
  const rows: { t: string; c: string; bold?: boolean }[] = [
    { t: `I:   ${rownanie(a1, b1, c1)}`, c: C1, bold: true },
    { t: `II:  ${rownanie(a2, b2, c2)}`, c: C2, bold: true },
  ];
  if (rodzaj === "oznaczony") {
    rows.push({ t: "jeden punkt wspólny", c: P.text });
    rows.push({ t: `x = ${ulamek(px)},  y = ${ulamek(py)}`, c: P.accent, bold: true });
  } else if (rodzaj === "sprzeczny") {
    rows.push({ t: "proste równoległe, rozłączne", c: P.text });
    rows.push({ t: `${kTxt}:  0 = ${liczba(c2 - k * c1)}  – fałsz`, c: P.warn, bold: true });
  } else if (rodzaj === "nieoznaczony") {
    rows.push({ t: "proste się pokrywają", c: P.text });
    rows.push({ t: `${kTxt}:  0 = 0  – zawsze prawda`, c: P.y, bold: true });
  } else {
    rows.push({ t: "to równanie nie opisuje prostej", c: P.warn });
  }
  const pills = [
    { k: "oznaczony", t: "oznaczony", n: "1 rozw.", c: P.accent },
    { k: "sprzeczny", t: "sprzeczny", n: "0 rozw.", c: P.warn },
    { k: "nieoznaczony", t: narrow ? "nieozn." : "nieoznacz.", n: "∞ rozw.", c: P.y },
  ];
  const pillW = narrow ? Math.min(130, (W - 40) / 3) : 96;
  const pillsX0 = narrow ? W / 2 - (3 * pillW + 16) / 2 : panelX;
  const pillsY = py0 + rows.length * rowH + (narrow ? 0 : 10);

  /** Punkt na prostej przy brzegu kadru – tam stoi podpis „I”/„II” i znacznik elementu. */
  const labelPt = (l: NonNullable<typeof l1>, side: number): [number, number] | null => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      pts.push([l.x1 + (l.x2 - l.x1) * t, l.y1 + (l.y2 - l.y1) * t]);
    }
    const inside = pts.filter(([x, y]) => x > L + 30 && x < R - 60 && y > T + 40 && y < B - 20);
    return inside[side > 0 ? inside.length - 1 : 0] ?? null;
  };
  const lp1 = l1 ? labelPt(l1, -1) : null;
  const lp2 = l2 ? labelPt(l2, 1) : null;
  const label = (p: [number, number] | null, color: string, text: string, side: number) =>
    p ? (
      <text x={p[0] + (side > 0 ? -8 : 8)} y={p[1] - 12} textAnchor={side > 0 ? "end" : "start"} fontSize={narrow ? 22 : 18} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
        {text}
      </text>
    ) : null;

  return (
    <>
      <defs>
        <clipPath id="dp-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
      </defs>
      <text x={18} y={38} fontSize={narrow ? 24 : 23} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        Układ równań = dwie proste
      </text>

      <SvgPart id="osie" anchor={[R - 20, y0 - 28]}>
        <g clipPath="url(#dp-plot)" pointerEvents="none">
          {ticks.map((v) => (
            <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
          ))}
          {yt.map((v) => (
            <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
          ))}
        </g>
        <line x1={L} x2={R} y1={y0} y2={y0} stroke={P.line} strokeWidth={2.2} />
        <line x1={x0} x2={x0} y1={B} y2={T} stroke={P.line} strokeWidth={2.2} />
        <path d={`M${R + 2},${y0} l-13,-6 v12 Z M${x0},${T - 2} l-6,13 h12 Z`} fill={P.line} />
        {ticks.map((v) =>
          v % every === 0 ? (
            <text key={`tx${v}`} x={X(v)} y={y0 + 22} textAnchor="middle" fontSize={narrow ? 18 : 14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
              {v}
            </text>
          ) : null,
        )}
        {yt.map((v) =>
          v % every === 0 ? (
            <text key={`ty${v}`} x={x0 - 8} y={Y(v) + 6} textAnchor="end" fontSize={narrow ? 18 : 14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
              {v}
            </text>
          ) : null,
        )}
        <text x={R - 4} y={y0 - 10} textAnchor="end" fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          x
        </text>
        <text x={x0 + 10} y={T + 14} fontSize={narrow ? 19 : 16} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          y
        </text>
      </SvgPart>

      {l1 && (
        <SvgPart id="prosta-1" anchor={lp1 ? [lp1[0] + 40, lp1[1] - 22] : undefined}>
          <g clipPath="url(#dp-plot)">
            <line {...l1} stroke={C1} strokeWidth={4} strokeLinecap="round" />
            <line {...l1} stroke="transparent" strokeWidth={20} />
          </g>
        </SvgPart>
      )}
      {l2 && (
        <SvgPart id="prosta-2" anchor={lp2 ? [lp2[0] - 44, lp2[1] - 22] : undefined}>
          <g clipPath="url(#dp-plot)">
            <line {...l2} stroke={C2} strokeWidth={4} strokeLinecap="round" strokeDasharray={rodzaj === "nieoznaczony" ? "14 12" : undefined} />
            <line {...l2} stroke="transparent" strokeWidth={20} />
          </g>
        </SvgPart>
      )}
      {label(lp1, C1, "I", -1)}
      {label(lp2, C2, "II", 1)}

      <SvgPart id="punkt-wspolny" anchor={inView ? [X(tx) + 28, Y(ty) + 30] : [R - 30, T + 30]}>
        {inView && (
          <>
            <line x1={X(tx)} x2={X(tx)} y1={Y(ty)} y2={y0} stroke={P.accent} strokeWidth={1.6} strokeDasharray="5 6" />
            <line x1={X(tx)} x2={x0} y1={Y(ty)} y2={Y(ty)} stroke={P.accent} strokeWidth={1.6} strokeDasharray="5 6" />
            <circle cx={X(tx)} cy={Y(ty)} r={9} fill={P.accent} stroke="#0b0a17" strokeWidth={3} />
            <text x={X(tx) + 14} y={Y(ty) - 12} fontSize={narrow ? 21 : 18} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
              ({ulamek(px)}; {ulamek(py)})
            </text>
          </>
        )}
        {rodzaj === "oznaczony" && !inView && (
          <text x={R - 8} y={T + 20} textAnchor="end" fontSize={narrow ? 18 : 15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            punkt wspólny poza kadrem
          </text>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={narrow ? [W - 26, py0 - 2] : [panelX + 290, py0 - 30]}>
        <rect x={narrow ? 10 : panelX} y={py0 - 22} width={narrow ? W - 20 : 300} height={rows.length * rowH + 64} fill="transparent" />
        {rows.map((r, i) => {
          const fs = Math.min(narrow ? 22 : 18, ((narrow ? W - 24 : 300) - 6) / Math.max(1, r.t.length * 0.55));
          return (
            <text key={i} x={panelX} y={py0 + i * rowH} textAnchor={anchor} fontSize={fs} fontWeight={r.bold ? 700 : 500} fill={r.c} fontFamily={FONT} style={{ whiteSpace: "pre" }}>
              {r.t}
            </text>
          );
        })}
        {pills.map((pl, i) => {
          const on = pl.k === rodzaj;
          const x = pillsX0 + i * (pillW + 8);
          return (
            <g key={pl.k} pointerEvents="none">
              <rect x={x} y={pillsY} width={pillW} height={narrow ? 52 : 46} rx={12} fill={on ? kol : "transparent"} fillOpacity={on ? 0.16 : 0} stroke={on ? kol : P.faint} strokeWidth={on ? 2 : 1.2} />
              <text x={x + pillW / 2} y={pillsY + 22} textAnchor="middle" fontSize={narrow ? 18 : 14} fontWeight={700} fill={on ? pl.c : P.dim} fontFamily={FONT}>
                {pl.t}
              </text>
              <text x={x + pillW / 2} y={pillsY + 43} textAnchor="middle" fontSize={narrow ? 18 : 14} fill={on ? pl.c : P.dim} fontFamily={FONT}>
                {pl.n}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ oś liczbowa (wspólne) ═════════════════════════ */

function useOs(W: number, narrow: boolean) {
  const MIN = narrow ? -7 : -9;
  const MAX = -MIN;
  const L = 30;
  const R = W - 30;
  const X = (v: number) => L + ((v - MIN) / (MAX - MIN)) * (R - L);
  const every = (R - L) / (MAX - MIN) < 30 ? 2 : 1;
  return { MIN, MAX, L, R, X, every };
}

function Os({ W, narrow, y0 }: { W: number; narrow: boolean; y0: number }) {
  const { MIN, MAX, L, R, X, every } = useOs(W, narrow);
  const t: number[] = [];
  for (let v = MIN; v <= MAX; v++) t.push(v);
  return (
    <g pointerEvents="none">
      <line x1={L - 14} x2={R + 12} y1={y0} y2={y0} stroke={P.line} strokeWidth={2.5} />
      <path d={`M${R + 16},${y0} l-13,-6 v12 Z`} fill={P.line} />
      {t.map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={y0 - (v === 0 ? 9 : 6)} y2={y0 + (v === 0 ? 9 : 6)} stroke={P.line} strokeWidth={v === 0 ? 2.5 : 1.5} />
          {(v % every === 0 || v === 0) && (
            <text x={X(v)} y={y0 + 30} textAnchor="middle" fontSize={narrow ? 20 : 15} fill={v === 0 ? P.text : P.muted} fontWeight={v === 0 ? 700 : 400} fontFamily={FONT}>
              {liczba(v)}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

/* ═════════════════════════ lustro: mnożenie przez −1 ═════════════════════════ */

function Lustro({ W, narrow, etap }: { W: number; narrow: boolean; etap: number }) {
  const scene = useScene();
  const p1 = Number(useSceneValue("l1", 2));
  const p2 = Number(useSceneValue("l2", 5));
  const [t] = useTween([etap], 2.6, scene.motion > 0) as [number];
  const { X } = useOs(W, narrow);
  const y0 = 300;
  const r = X(1) - X(0);
  const pos = (v: number) => {
    const th = Math.PI * t;
    return { x: X(0) + v * r * Math.cos(th), y: y0 - Math.abs(v) * r * Math.sin(th) * 0.55 };
  };
  const A = pos(p1);
  const Bp = pos(p2);
  const va = t > 0.5 ? -p1 : p1;
  const vb = t > 0.5 ? -p2 : p2;
  const big = narrow ? 46 : 42;
  const rel = va < vb ? "<" : ">";
  const arc = (v: number) => `M${X(v)},${y0} A${Math.abs(v) * r},${Math.abs(v) * r * 0.55} 0 0 0 ${X(-v)},${y0}`;
  return (
    <>
      <text x={18} y={38} fontSize={narrow ? 24 : 23} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        Mnożenie przez −1
      </text>
      <SvgPart id="lustro" anchor={[W / 2 + (narrow ? 120 : 170), 128]}>
        <rect x={W / 2 - 160} y={80} width={320} height={110} fill="transparent" />
        <text x={W / 2} y={142} textAnchor="middle" fontSize={big} fontWeight={700} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          <tspan fill={P.x}>{liczba(va)}</tspan>
          <tspan fill={P.accent}> {rel} </tspan>
          <tspan fill={P.y}>{liczba(vb)}</tspan>
        </text>
        <text x={W / 2} y={182} textAnchor="middle" fontSize={narrow ? 20 : 18} fill={etap ? P.warn : P.muted} fontWeight={600} fontFamily={FONT}>
          {etap ? (narrow ? "po · (−1) znak się odwrócił" : "po pomnożeniu przez −1 znak się odwrócił") : narrow ? "większa leży bardziej na prawo" : "większa liczba leży bardziej na prawo"}
        </text>
      </SvgPart>
      {/* tory obrotu wokół zera */}
      {etap > 0 && (
        <g pointerEvents="none" opacity={0.6}>
          <path d={arc(p1)} fill="none" stroke={P.x} strokeWidth={1.6} strokeDasharray="5 6" />
          <path d={arc(p2)} fill="none" stroke={P.y} strokeWidth={1.6} strokeDasharray="5 6" />
        </g>
      )}
      <Os W={W} narrow={narrow} y0={y0} />
      <SvgPart id="punkty" anchor={[Bp.x + 26, Bp.y - 34]}>
        {[
          { p: A, v: va, c: P.x },
          { p: Bp, v: vb, c: P.y },
        ].map((d, i) => (
          <g key={i}>
            <circle cx={d.p.x} cy={d.p.y} r={11} fill={d.c} stroke="#0b0a17" strokeWidth={3} />
            <circle cx={d.p.x} cy={d.p.y} r={22} fill="transparent" />
            <text x={d.p.x} y={d.p.y - 20} textAnchor="middle" fontSize={narrow ? 24 : 19} fontWeight={700} fill={d.c} fontFamily={FONT} pointerEvents="none">
              {liczba(d.v)}
            </text>
          </g>
        ))}
      </SvgPart>
      <text x={W / 2} y={y0 + 80} textAnchor="middle" fontSize={narrow ? 20 : 17} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        {narrow
          ? etap
            ? "liczby przeszły na drugą stronę zera"
            : "· (−1) przenosi liczbę za zero"
          : etap
            ? "każda liczba przeszła na drugą stronę zera – kolejność się zamieniła"
            : "· (−1): każda liczba przechodzi na drugą stronę zera"}
      </text>
    </>
  );
}

/* ═════════════════════════ nierówność liniowa ═════════════════════════ */

function Nierownosc({ W, narrow, etap, svg }: { W: number; narrow: boolean; etap: number; svg: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const key = String(useSceneValue("przyklad", "5-3x<=17"));
  const ex = PRZYKLADY[key] ?? PRZYKLADY["5-3x<=17"]!;
  const { MIN, MAX, L, R, X } = useOs(W, narrow);
  const xv = Math.max(MIN, Math.min(MAX, Number(useSceneValue("x", 1))));
  const dragging = useRef(false);

  const Pc = ex.p1 - ex.p2; // współczynnik przy x po przeniesieniu
  const Qc = ex.q2 - ex.q1;
  const kr = Qc / Pc; // kraniec zbioru rozwiązań
  const zKon: Znak = Pc < 0 ? FLIP[ex.znak] : ex.znak;
  const domk = zKon === "<=" || zKon === ">=";
  const wPrawo = zKon === ">" || zKon === ">=";
  const lv = ex.p1 * xv + ex.q1;
  const rv = ex.p2 * xv + ex.q2;
  const ok = holds(lv, ex.znak, rv);

  const y0 = narrow ? 330 : 320;
  const rows: { t: string; note?: string; c: string; nc?: string }[] = [{ t: ex.tekst, c: P.text }];
  // etap 1 (wyrazy z x na lewo) pomijamy, gdy nic nie zmienia – np. „3x ≤ −12” albo „−2x > 6” (bez powtórzonego wiersza)
  const wiersz1 = `${wspX(Pc)} ${ZN[ex.znak]} ${liczba(Qc)}`;
  if (etap >= 1 && !(ex.krok1 === "" && wiersz1 === ex.tekst)) rows.push({ t: wiersz1, note: ex.krok1, c: P.text, nc: P.muted });
  if (etap >= 2)
    rows.push({
      t: `x ${ZN[zKon]} ${ulamek(kr)}`,
      note: Pc === 1 ? "" : Pc < 0 ? `| : (${liczba(Pc)}) – znak się odwraca!` : `| : ${liczba(Pc)} – znak bez zmian`,
      c: P.accent,
      nc: Pc < 0 ? P.warn : P.muted,
    });
  const krS = ulamek(kr);
  const przedzial = wPrawo ? `x ∈ ${domk ? "⟨" : "("}${krS}; +∞)` : `x ∈ (−∞; ${krS}${domk ? "⟩" : ")"}`;

  const setX = (clientX: number, clientY: number) => {
    const p = svgPoint(svg.current, clientX, clientY);
    if (!p) return;
    const raw = MIN + ((p.x - L) / (R - L)) * (MAX - MIN);
    const v = Math.max(MIN, Math.min(MAX, Math.round(raw * 2) / 2));
    if (v !== xv) scene.setValue("x", v);
  };
  const drag = {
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

  const rowY0 = narrow ? 82 : 88;
  const rowH = 44;
  const fsMain = narrow ? 30 : 28;
  const lvS = liczba(lv);
  const rvS = liczba(rv);
  const test = `x = ${liczba(xv)}:  ${lvS} ${ZN[ex.znak]} ${rvS}`;
  const kx = X(Math.max(MIN, Math.min(MAX, kr)));

  return (
    <>
      <text x={18} y={38} fontSize={narrow ? 24 : 23} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        Nierówność liniowa
      </text>

      <SvgPart id="nierownosc" anchor={[W / 2 + (narrow ? 130 : 200), rowY0 - 8]}>
        <rect x={W / 2 - 170} y={rowY0 - 34} width={340} height={rows.length * rowH + 10} fill="transparent" />
        {rows.map((r, i) => (
          <g key={i} pointerEvents="none">
            <text x={W / 2} y={rowY0 + i * rowH} textAnchor="middle" fontSize={i === rows.length - 1 ? fsMain : fsMain * 0.8} fontWeight={700} fill={i === rows.length - 1 ? r.c : P.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {r.t}
            </text>
            {r.note && i === rows.length - 1 && (
              <text x={W / 2} y={rowY0 + i * rowH + (narrow ? 26 : 28)} textAnchor="middle" fontSize={narrow ? 20 : 17} fontWeight={600} fill={r.nc ?? P.muted} fontFamily={FONT}>
                {r.note}
              </text>
            )}
          </g>
        ))}
      </SvgPart>

      {/* półprosta – zbiór rozwiązań */}
      {etap >= 2 && (
        <SvgPart id="polprosta" anchor={[wPrawo ? (kx + R) / 2 : (L + kx) / 2, y0 - 36]}>
          <line x1={kx} x2={wPrawo ? R + 12 : L - 14} y1={y0} y2={y0} stroke={P.accent} strokeWidth={8} strokeLinecap="round" opacity={0.85} />
          <path d={wPrawo ? `M${R + 18},${y0} l-14,-9 v18 Z` : `M${L - 20},${y0} l14,-9 v18 Z`} fill={P.accent} />
          <text x={W / 2} y={y0 + 62} textAnchor="middle" fontSize={narrow ? 26 : 22} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
            {przedzial}
          </text>
        </SvgPart>
      )}

      <Os W={W} narrow={narrow} y0={y0} />
      <rect x={L - 10} y={y0 - 30} width={R - L + 20} height={60} fill="transparent" style={{ cursor: "ew-resize" }} {...drag} />

      {etap >= 2 && (
        <SvgPart id="kraniec" anchor={[kx, y0 + 46]}>
          <circle cx={kx} cy={y0} r={10} fill={domk ? P.accent : "#0b0a17"} stroke={P.accent} strokeWidth={3.5} />
        </SvgPart>
      )}

      {/* punkt próbny */}
      <SvgPart id="punkt-probny" anchor={[X(xv) + 26, y0 - 64]}>
        <line x1={X(xv)} x2={X(xv)} y1={y0 - 40} y2={y0} stroke={ok ? P.accent : P.warn} strokeWidth={2} strokeDasharray="4 5" pointerEvents="none" />
        <circle cx={X(xv)} cy={y0 - 44} r={10} fill={ok ? P.accent : P.warn} stroke="#0b0a17" strokeWidth={3} />
        <circle cx={X(xv)} cy={y0 - 44} r={24} fill="transparent" style={{ cursor: "grab" }} {...drag} />
      </SvgPart>
      <text x={W / 2} y={etap >= 2 ? y0 + 98 : y0 + 70} textAnchor="middle" fontSize={narrow ? 22 : 18} fontWeight={600} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={P.text}>{test}</tspan>
        <tspan fill={ok ? P.accent : P.warn}>{ok ? "  ✓ prawda" : "  ✗ fałsz"}</tspan>
      </text>
      {etap < 2 && (
        <text x={W / 2} y={y0 + 100} textAnchor="middle" fontSize={narrow ? 19 : 16} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {narrow ? "przesuń punkt: gdzie jest prawda?" : "przesuń punkt: dla których x nierówność jest prawdziwa?"}
        </text>
      )}
    </>
  );
}
