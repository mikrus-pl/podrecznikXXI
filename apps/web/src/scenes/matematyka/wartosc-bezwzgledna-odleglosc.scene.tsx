/**
 * Wartość bezwzględna jako odległość na osi (SVG) – lekcje LO 2 „Wartość bezwzględna jako odległość”
 * i „Równania i nierówności z wartością bezwzględną” (zespół M2).
 *
 * Tryby (`tryb`):
 * - "odleglosc": dwa punkty – środek a (niebieski) i liczba x (biała). Łuk nad osią to odległość |x − a|.
 *   U góry rachunek z podstawionymi liczbami (|7 − (−4)| = |11| = 11), pod nim zapis ogólny z odczytanym
 *   środkiem (|x + 3| = |x − (−3)| – odległość od −3), u dołu ta sama odległość liczona w drugą stronę
 *   (|a − x|). Punkt x przeciąga się po osi.
 * - "rownanie": |x − a| ⋈ r. Przyciski znaku w scenie (=, <, ≤, >, ≥) zmieniają relację; rozwiązanie
 *   rysuje się od razu na osi (dwa punkty / odcinek / dwie półproste, kółka pełne albo puste) i zapisuje
 *   jako zbiór (nawiasy kwadratowe jak w lekcji). Strzałki promienia r od środka w obie strony.
 *   Przypadki brzegowe r = 0 i r < 0 liczone uczciwie: {a}, ∅, ℝ \ {a}, ℝ – z komentarzem, że odległość
 *   nie bywa ujemna. Opcjonalny punkt próbny x (`punkt: true`) – „czy ta liczba spełnia?”.
 *   Środek a przeciąga się po osi, promień – za groty strzałek.
 *
 * Elementy (id → YAML `parts`): "os", "srodek", "punkt", "odleglosc", "zapis", "promien", "rozwiazanie",
 *   "znaki", "sprawdzenie".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("odleglosc" | "rownanie"), a (środek), r (promień, także 0 i ujemny), x (punkt), znak ("=" | "<" |
 *   "<=" | ">" | ">="; w YAML-u w cudzysłowie, np. znak: ">="), punkt (bool – punkt próbny w trybie
 *   „rownanie”), ukryj (bool – rozwiązanie zakryte: „x ∈ ?”, do pytań w powtórce), od, do (zakres osi,
 *   domyślnie −10…10), krok (dokładność przeciągania, domyślnie 1).
 *   Przeciąganie środka i promienia przestawia `a` i `r` przez setValue – w lekcji muszą być suwakami
 *   `controls`. Punkt x i przyciski znaku zmieniają stan lokalnie (wraca do ustawień kroku przy zmianie kroku),
 *   a znak – dodatkowo przez setValue, gdy osadzenie ma kontrolkę `znak`.
 */
import { type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useStepLocal } from "./zegar-skoki-wspolne";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku } from "./wartosc-bezwzgledna-odleglosc-wspolne";

const H = 440;
const TLO = "#0b0a17";

type Znak = "=" | "<" | "<=" | ">" | ">=";
const ZNAKI: { k: Znak; t: string; slowo: string }[] = [
  { k: "=", t: "=", slowo: "równa" },
  { k: "<", t: "<", slowo: "mniejsza niż" },
  { k: "<=", t: "≤", slowo: "nie większa niż" },
  { k: ">", t: ">", slowo: "większa niż" },
  { k: ">=", t: "≥", slowo: "nie mniejsza niż" },
];

function normZnak(v: unknown): Znak {
  const s = String(v ?? "").trim();
  if (s === "<" || s === "lt") return "<";
  if (s === "<=" || s === "≤" || s === "le") return "<=";
  if (s === ">" || s === "gt") return ">";
  if (s === ">=" || s === "≥" || s === "ge") return ">=";
  return "=";
}

const spelnia = (d: number, z: Znak, r: number) =>
  z === "=" ? Math.abs(d - r) < 1e-9 : z === "<" ? d < r - 1e-9 : z === "<=" ? d <= r + 1e-9 : z === ">" ? d > r + 1e-9 : d >= r - 1e-9;

/** Liczba w nawiasie, gdy ujemna: (−4). */
const nw = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

/** Wnętrze kresek z odczytanym środkiem: x − 3, x + 3, x. */
function wnetrze(a: number) {
  if (Math.abs(a) < 1e-9) return "x";
  return a > 0 ? `x − ${liczba(a)}` : `x + ${liczba(-a)}`;
}

export default function WartoscBezwzglednaOdleglosc() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "rownanie")) === "odleglosc" ? "odleglosc" : "rownanie";
  const odP = Number(useSceneValue("od", -10));
  const doP = Number(useSceneValue("do", 10));
  const krok = Math.max(0.1, Number(useSceneValue("krok", 1)) || 1);
  const aIn = Number(useSceneValue("a", 3));
  const rIn = Number(useSceneValue("r", 4));
  const xIn = Number(useSceneValue("x", 5));
  const znakIn = normZnak(useSceneValue("znak", "<="));
  const punktOn = !!useSceneValue("punkt", false);
  const ukryj = !!useSceneValue("ukryj", false);
  const [xLoc, setXLoc] = useStepLocal<number | null>(null, `${tryb}|${xIn}`);
  const [znakLoc, setZnakLoc] = useStepLocal<Znak | null>(null, `${tryb}|${znakIn}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 960);
  const narrow = W < 640;

  const od = Math.min(odP, doP - 4);
  const doV = Math.max(doP, od + 4);
  const a = Math.min(doV, Math.max(od, aIn));
  const r = rIn;
  const x = Math.min(doV, Math.max(od, xLoc ?? xIn));
  const znak = znakLoc ?? znakIn;
  const zn = ZNAKI.find((z) => z.k === znak)!;

  /* ── oś ── */
  const L = narrow ? 30 : 46;
  const R = W - (narrow ? 30 : 46);
  const Y0 = tryb === "rownanie" ? 268 : 250;
  const X = (v: number) => L + ((v - od) / (doV - od)) * (R - L);
  const V = (px: number) => od + ((px - L) / (R - L)) * (doV - od);
  const zaokr = (v: number) => Math.round(v / krok) * krok;
  const zakres = doV - od;
  const co = (R - L) / zakres < (narrow ? 34 : 30) ? 2 : 1;

  /* ── zbiór rozwiązań ── */
  const Z = zbiorZWarunku((t) => spelnia(Math.abs(t - a), znak, r), [a - r, a + r, a]);
  const zapisZ = zapisZbioru(Z);
  const d = Math.abs(x - a);
  const xOk = spelnia(d, znak, r);
  const granice = ukryj ? [] : r > 0 ? [a - r, a + r] : r === 0 ? [a] : [];

  /* ── przeciąganie ── */
  const drag = (key: "a" | "r" | "x") => {
    let on = false;
    const set = (e: PointerEvent<SVGElement>) => {
      const p = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (!p) return;
      const v = Math.min(doV, Math.max(od, zaokr(V(p.x))));
      if (key === "x") {
        if (v !== x) setXLoc(v);
      } else if (key === "a") {
        if (v !== a) scene.setValue("a", v);
      } else {
        const nr = Math.min(zakres, zaokr(Math.abs(v - a)));
        if (nr !== r) scene.setValue("r", nr);
      }
    };
    return {
      onPointerDown: (e: PointerEvent<SVGElement>) => {
        e.stopPropagation();
        on = true;
        (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
        set(e);
      },
      onPointerMove: (e: PointerEvent<SVGElement>) => {
        if (on || (e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) set(e);
      },
      onPointerUp: () => (on = false),
      onPointerCancel: () => (on = false),
      onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
      style: { cursor: "ew-resize", touchAction: "none" as const },
    };
  };
  const tloDrag = tryb === "odleglosc" || punktOn ? drag("x") : drag("a");

  const fsBig = narrow ? 30 : 32;
  const fsMid = narrow ? 19 : 19;

  /* ── napisy ── */
  let gora = "";
  let srodkowa = "";
  let dolna = "";
  let dolnaKolor: string = P.muted;
  if (tryb === "odleglosc") {
    const roz = x - a;
    gora = roz < 0 ? `|${liczba(x)} − ${nw(a)}| = |${liczba(roz)}| = ${liczba(d)}` : `|${liczba(x)} − ${nw(a)}| = ${liczba(d)}`;
    srodkowa =
      Math.abs(a) < 1e-9
        ? "|x| = |x − 0| – odległość x od zera"
        : a < 0
          ? `|${wnetrze(a)}| = |x − ${nw(a)}| – odległość x od ${liczba(a)}`
          : `|${wnetrze(a)}| – odległość x od ${liczba(a)}`;
    const odw = a - x;
    dolna = `w drugą stronę: |${liczba(a)} − ${nw(x)}| = ${odw < 0 ? `|${liczba(odw)}| = ` : ""}${liczba(d)} – ta sama odległość`;
  } else {
    gora = `|${wnetrze(a)}| ${zn.t} ${liczba(r)}`;
    srodkowa =
      r < 0
        ? `odległość nie bywa ujemna (zawsze ≥ 0)`
        : `odległość x od ${liczba(a)} jest ${zn.slowo} ${liczba(r)}`;
    if (punktOn) {
      dolna = `x = ${liczba(x)}:  |${liczba(x)} − ${nw(a)}| = ${liczba(d)} ${xOk ? zn.t : "✗"} ${liczba(r)} – ${xOk ? "spełnia" : "nie spełnia"}`;
      dolnaKolor = xOk ? P.accent : P.warn;
    } else if (r === 0) {
      dolna = znak === "<" ? "odległość mniejsza od 0 – nie ma takich liczb" : znak === ">" ? `każda liczba oprócz ${liczba(a)} ma odległość dodatnią` : `odległość 0 ma tylko sam środek ${liczba(a)}`;
      if (znak === ">=") dolna = "odległość jest zawsze ≥ 0 – każda liczba";
    } else if (r < 0) {
      dolna = znak === ">" || znak === ">=" ? `każda odległość (≥ 0) jest większa od ${liczba(r)}` : `odległość nie może być ${znak === "=" ? "równa" : "mniejsza od"} ${liczba(r)}`;
    } else {
      dolna = znak === "=" ? "dwa punkty: a − r i a + r" : znak === "<" || znak === "<=" ? "wnętrze: bliżej środka niż r" : "zewnętrze: dalej od środka niż r";
      if (znak === "<=") dolna = "wnętrze: nie dalej od środka niż r";
      if (znak === ">=") dolna = "zewnętrze: co najmniej r od środka";
    }
  }
  if (tryb === "rownanie" && ukryj && !punktOn) dolna = "jaki zbiór? pomyśl, potem przejdź dalej";

  /* ── przyciski znaku ── */
  const bw = narrow ? 64 : 58;
  const bh = 46;
  const bgap = narrow ? 10 : 10;
  const bx0 = W / 2 - (ZNAKI.length * bw + (ZNAKI.length - 1) * bgap) / 2;
  const by = 98;

  const arcH = Math.min(110, Math.abs(X(x) - X(a)) * 0.55 + 18);
  const promY = Y0 - 42;
  const tick = (v: number) => (
    <g key={v}>
      <line x1={X(v)} x2={X(v)} y1={Y0 - (v === 0 ? 10 : 6)} y2={Y0 + (v === 0 ? 10 : 6)} stroke={P.line} strokeWidth={v === 0 ? 2.5 : 1.5} />
      {(Math.round(v) % co === 0 || v === 0) && !granice.some((g) => Math.abs(X(g) - X(v)) < 24) && (
        <text x={X(v)} y={Y0 + 30} textAnchor="middle" fontSize={narrow ? 17 : 15} fill={v === 0 ? P.text : P.muted} fontWeight={v === 0 ? 700 : 400} fontFamily={FONT}>
          {liczba(v)}
        </text>
      )}
    </g>
  );
  const ticks: number[] = [];
  for (let v = Math.ceil(od); v <= doV + 1e-9; v++) ticks.push(v);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "odleglosc" ? `Odległość liczby ${liczba(x)} od ${liczba(a)}: ${liczba(d)}` : `${gora}, rozwiązanie ${zapisZ}`} style={{ touchAction: "none" }}>
      {/* napisy u góry */}
      <SvgPart id="zapis" anchor={[W / 2 + Math.min(W / 2 - 30, gora.length * fsBig * 0.3 + 26), 30]}>
        <text x={W / 2} y={42} textAnchor="middle" fontSize={Math.min(fsBig, (W - 30) / Math.max(1, gora.length * 0.56))} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {gora}
        </text>
        <text x={W / 2} y={76} textAnchor="middle" fontSize={Math.min(fsMid, (W - 24) / Math.max(1, srodkowa.length * 0.5))} fill={r < 0 && tryb === "rownanie" ? P.warn : P.muted} fontFamily={FONT}>
          {srodkowa}
        </text>
      </SvgPart>

      {/* przyciski znaku */}
      {tryb === "rownanie" && (
        <SvgPart id="znaki" anchor={[bx0 + ZNAKI.length * (bw + bgap) + 12, by + bh / 2]}>
          {ZNAKI.map((z, i) => {
            const on = z.k === znak;
            const bx = bx0 + i * (bw + bgap);
            return (
              <g
                key={z.k}
                role="button"
                aria-label={`znak ${z.t}`}
                aria-pressed={on}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (z.k !== znak) {
                    setZnakLoc(z.k);
                    scene.setValue("znak", z.k);
                  }
                }}
              >
                <rect x={bx} y={by} width={bw} height={bh} rx={14} fill={on ? P.accent : "transparent"} fillOpacity={on ? 0.18 : 0} stroke={on ? P.accent : P.faint} strokeWidth={on ? 2.2 : 1.4} />
                <text x={bx + bw / 2} y={by + bh / 2} dy="0.36em" textAnchor="middle" fontSize={26} fontWeight={700} fill={on ? P.accent : P.muted} fontFamily={FONT}>
                  {z.t}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* oś */}
      <SvgPart id="os" anchor={[R - 6, Y0 + 52]}>
        <rect x={L - 20} y={Y0 - 26} width={R - L + 40} height={52} fill="transparent" {...tloDrag} />
        <g pointerEvents="none">
          <line x1={L - 18} x2={R + 16} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
          <path d={`M${R + 24},${Y0} l-14,-7 v14 Z`} fill={P.line} />
          {ticks.map(tick)}
        </g>
      </SvgPart>

      {/* rozwiązanie */}
      {tryb === "rownanie" && (
        <SvgPart id="rozwiazanie" anchor={[W / 2 + Math.min(W / 2 - 30, zapisZ.length * 8 + 40), H - 60]}>
          {!ukryj && <ZbiorNaOsi Z={Z} X={X} y={Y0} od={od} do={doV} kolor={P.accent} tlo={TLO} />}
          {granice.map((g) =>
            g >= od - 1e-9 && g <= doV + 1e-9 ? (
              <text key={g} x={X(g)} y={Y0 + 32} textAnchor="middle" fontSize={narrow ? 19 : 17} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
                {liczba(g)}
              </text>
            ) : null,
          )}
          <text x={W / 2} y={H - 50} textAnchor="middle" fontSize={narrow ? 27 : 27} fontWeight={700} fill={Z.length ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
            {ukryj ? "x ∈ ?" : `x ∈ ${zapisZ}`}
          </text>
        </SvgPart>
      )}

      {/* promień: strzałki od środka w obie strony */}
      {tryb === "rownanie" && r > 0 && (
        <SvgPart id="promien" anchor={[Math.min(R - 10, X(a + r) + 26), promY - 22]}>
          {[-1, 1].map((s) => {
            const xe = X(a + s * r);
            const vis = a + s * r >= od - 1e-9 && a + s * r <= doV + 1e-9;
            const xc = Math.max(L - 10, Math.min(R + 10, xe));
            return (
              <g key={s}>
                <line x1={X(a)} x2={xc - s * 9} y1={promY} y2={promY} stroke={P.x} strokeWidth={2.5} />
                {vis && <path d={`M${xe},${promY} l${-s * 12},-7 v14 Z`} fill={P.x} />}
                {vis && <line x1={xe} x2={xe} y1={promY + 6} y2={Y0 - 12} stroke={P.x} strokeWidth={1.5} strokeDasharray="4 4" />}
                <text x={(X(a) + xc) / 2} y={promY - 10} textAnchor="middle" fontSize={narrow ? 19 : 17} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
                  {`r = ${liczba(r)}`}
                </text>
                {vis && <circle cx={xe} cy={promY} r={22} fill="transparent" {...drag("r")} />}
              </g>
            );
          })}
        </SvgPart>
      )}
      {tryb === "rownanie" && r <= 0 && (
        <g>
          <circle cx={X(a) + 34} cy={promY} r={20} fill="transparent" {...drag("r")} />
          <text x={X(a) + 34} y={promY + 6} textAnchor="middle" fontSize={16} fill={P.x} fontFamily={FONT} pointerEvents="none">
            ↔
          </text>
        </g>
      )}

      {/* odległość (tryb odleglosc) */}
      {tryb === "odleglosc" && (
        <SvgPart id="odleglosc" anchor={[(X(a) + X(x)) / 2 + 30, Y0 - arcH - 26]}>
          {d > 1e-9 && (
            <g pointerEvents="none">
              <path d={`M${X(a)},${Y0 - 8} Q${(X(a) + X(x)) / 2},${Y0 - arcH * 2 + 8} ${X(x)},${Y0 - 8}`} fill="none" stroke={P.accent} strokeWidth={3.5} />
              <line x1={X(a)} x2={X(x)} y1={Y0} y2={Y0} stroke={P.accent} strokeWidth={7} opacity={0.55} />
              <text x={(X(a) + X(x)) / 2} y={Y0 - arcH - 12} textAnchor="middle" fontSize={narrow ? 24 : 22} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                {liczba(d)}
              </text>
            </g>
          )}
        </SvgPart>
      )}

      {/* środek a */}
      <SvgPart id="srodek" anchor={[X(a) - 30, Y0 + (tryb === "odleglosc" ? 62 : -70)]}>
        <g pointerEvents="none">
          <rect x={X(a) - 8} y={Y0 - 8} width={16} height={16} rx={3} transform={`rotate(45 ${X(a)} ${Y0})`} fill={P.x} stroke={TLO} strokeWidth={2.5} />
          <text x={X(a)} y={tryb === "odleglosc" ? Y0 + 58 : promY - 36} textAnchor="middle" fontSize={narrow ? 19 : 17} fontWeight={700} fill={P.x} fontFamily={FONT}>
            {`a = ${liczba(a)}`}
          </text>
        </g>
        <circle cx={X(a)} cy={Y0} r={22} fill="transparent" {...drag("a")} />
      </SvgPart>

      {/* punkt x */}
      {(tryb === "odleglosc" || punktOn) && (
        <SvgPart id="punkt" anchor={[X(x) + 30, Y0 + (Math.abs(X(x) - X(a)) < 80 && tryb === "odleglosc" ? 86 : 62)]}>
          <g pointerEvents="none">
            <line x1={X(x)} x2={X(x)} y1={Y0 - 20} y2={Y0 + 20} stroke={tryb === "rownanie" ? (xOk ? P.accent : P.warn) : P.text} strokeWidth={2.5} strokeDasharray="4 4" />
            <circle cx={X(x)} cy={Y0} r={8} fill={P.text} stroke={TLO} strokeWidth={3} />
            <text x={X(x)} y={Y0 + (Math.abs(X(x) - X(a)) < 80 && tryb === "odleglosc" ? 84 : 58)} textAnchor="middle" fontSize={narrow ? 19 : 17} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {`x = ${liczba(x)}`}
            </text>
          </g>
          <circle cx={X(x)} cy={Y0} r={24} fill="transparent" {...drag("x")} />
        </SvgPart>
      )}

      {/* dolny wiersz: sprawdzenie / komentarz */}
      <SvgPart id="sprawdzenie" anchor={[W - 30, H - 22]}>
        <text x={W / 2} y={H - 16} textAnchor="middle" fontSize={Math.min(narrow ? 18 : 17, (W - 24) / Math.max(1, dolna.length * 0.5))} fontWeight={punktOn && tryb === "rownanie" ? 700 : 500} fill={dolnaKolor} fontFamily={FONT} pointerEvents="none">
          {dolna}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
