/**
 * Zakres tolerancji (2D, SVG): krzywa tolerancji wobec temperatury wody i reakcja organizmów na suwak.
 *
 * Oś pozioma – temperatura wody 0…40 °C, oś pionowa – kondycja populacji (0 = nie przeżywa, szczyt = optimum).
 * Pod wykresem pas stref: strefa śmierci, strefa stresu (pesimum), optimum, strefa stresu, strefa śmierci,
 * podpisane granice (minimum, maksimum) i klamra „zakres tolerancji”. Obok – woda z organizmami:
 * w optimum dorosłe ryby i narybek (rozmnażają się), w strefie stresu mniej ryb i bez narybku, poza zakresem
 * – pusto. Koralowce w strefie stresu blakną (bielenie), poza zakresem są martwe i białe.
 *
 * Gatunki z lekcji (wartości przybliżone, uproszczone – model, nie pomiar):
 *   pstrąg potokowy – minimum 0 °C, optimum 7–15 °C, maksimum 22 °C (wąski zakres, zimnolubny;
 *                     lekcja: „zwykle ok. 4–16 °C”, przy 23 °C nie przeżywa),
 *   karaś pospolity – minimum 0 °C, optimum 18–28 °C, maksimum 37 °C (szeroki zakres),
 *   koralowce rafowe – minimum 18 °C, optimum 23–28 °C, maksimum 30 °C (ogrzanie o 2 °C ponad optimum zabija).
 * Kondycja w strefie stresu – gładkie przejście (smoothstep) od granicy do brzegu optimum.
 *
 * Elementy (id → YAML `parts`): krzywa, optimum, stres, minimum, maksimum, zakres, srodowisko, temperatura.
 * Stan (`state` / `controls` / `params`):
 *   gatunek     ("pstrag") – "pstrag" | "karas" | "koralowiec" | "porownanie" (pstrąg i karaś razem),
 *   temperatura (12)       – temperatura wody w °C (0…40); uczeń może też kliknąć / przeciągnąć po wykresie,
 *   ukryj       (false)    – zakrywa nazwy stref i odczyt (powtórka: „przypomnij → sprawdź”);
 *                            przycisk w scenie „Pokaż strefy” odsłania.
 */
import { useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useStageAspect } from "./svg-wspolne";

type SpeciesId = "pstrag" | "karas" | "koralowiec";
type Mode = SpeciesId | "porownanie";

interface Species {
  name: string;
  short: string;
  min: number;
  oLo: number;
  oHi: number;
  max: number;
  color: string;
}

const SPECIES: Record<SpeciesId, Species> = {
  pstrag: { name: "pstrąg potokowy", short: "pstrąg", min: 0, oLo: 7, oHi: 15, max: 22, color: B.cyan },
  karas: { name: "karaś pospolity", short: "karaś", min: 0, oLo: 18, oHi: 28, max: 37, color: B.sun },
  koralowiec: { name: "koralowce rafowe", short: "koralowce", min: 18, oLo: 23, oHi: 28, max: 30, color: B.pink },
};

const T_MAX = 40;
const smooth = (u: number) => {
  const x = clamp(u, 0, 1);
  return x * x * (3 - 2 * x);
};

/** kondycja populacji 0…1 (0 na granicach i poza zakresem) */
function condition(s: Species, t: number) {
  if (t < s.min || t > s.max) return 0;
  if (t < s.oLo) return smooth((t - s.min) / (s.oLo - s.min));
  if (t > s.oHi) return smooth((s.max - t) / (s.max - s.oHi));
  return 1;
}

type Zone = "pod" | "minimum" | "stres-dol" | "optimum" | "stres-gora" | "maksimum" | "nad";

function zoneOf(s: Species, t: number): Zone {
  if (t < s.min - 0.25) return "pod";
  if (t <= s.min + 0.5) return "minimum";
  if (t > s.max + 0.25) return "nad";
  if (t >= s.max - 0.5) return "maksimum";
  if (t < s.oLo) return "stres-dol";
  if (t > s.oHi) return "stres-gora";
  return "optimum";
}

const alive = (z: Zone) => z !== "pod" && z !== "nad";

function zoneText(z: Zone, coral: boolean): { title: string; lines: string[] } {
  switch (z) {
    case "pod":
      return { title: "poniżej minimum", lines: coral ? ["za zimno –", "rafa nie przeżywa"] : ["za zimno –", "nie przeżywa"] };
    case "nad":
      return { title: "powyżej maksimum", lines: coral ? ["za ciepło – martwa,", "biała rafa"] : ["za ciepło –", "nie przeżywa"] };
    case "minimum":
      return { title: "minimum", lines: ["najniższa wartość,", "przy której przeżywa"] };
    case "maksimum":
      return { title: "maksimum", lines: ["najwyższa wartość,", "przy której przeżywa"] };
    case "stres-dol":
      return { title: "strefa stresu", lines: coral ? ["za zimno: słabnie,", "wolno rośnie"] : ["za zimno: słabnie,", "nie rozmnaża się"] };
    case "stres-gora":
      return { title: "strefa stresu", lines: coral ? ["za ciepło: blaknie", "(bielenie)"] : ["za ciepło: słabnie,", "nie rozmnaża się"] };
    case "optimum":
      return { title: "optimum", lines: coral ? ["najlepsza kondycja,", "rafa rośnie"] : ["najlepsza kondycja,", "rozmnaża się"] };
  }
}

const fmtT = (t: number) => `${String(Math.round(t * 10) / 10).replace(".", ",")} °C`;

/* ───────────────────────── rysunki organizmów ───────────────────────── */

function Fish({ x, y, s, kind, vigor, flip }: { x: number; y: number; s: number; kind: "pstrag" | "karas"; vigor: number; flip?: boolean }) {
  const col = kind === "pstrag" ? SPECIES.pstrag.color : SPECIES.karas.color;
  const body = mix("#20303a", col, 0.35 + 0.5 * vigor);
  const edge = mix(col, "#ffffff", 0.2);
  // pstrąg – wydłużony, karaś – wysoki, krępy
  const h = kind === "pstrag" ? 9 : 13;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(flip ? -s : s).toFixed(3)} ${s.toFixed(3)})`} opacity={0.45 + 0.55 * vigor}>
      <path d={`M-26 0 C-18 ${-h} 10 ${-h - 2} 24 0 C10 ${h + 2} -18 ${h} -26 0 Z`} fill={body} stroke={edge} strokeWidth={1.4} />
      <path d="M-24 0 L-38 -10 L-35 0 L-38 10 Z" fill={body} stroke={edge} strokeWidth={1.4} strokeLinejoin="round" />
      {kind === "karas" && <path d={`M-6 ${-h - 1} L4 ${-h - 7} L12 ${-h + 2}`} fill={body} stroke={edge} strokeWidth={1.2} />}
      {kind === "pstrag" &&
        [
          [-10, -3],
          [-2, -5],
          [6, -3],
          [-6, 2],
          [2, 1],
        ].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={1.4} fill="#16222a" opacity={0.8} />)}
      <circle cx={16} cy={-2} r={2} fill="#0d141a" />
    </g>
  );
}

function Fry({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={5} ry={2.2} fill={color} opacity={0.9} />
      <path d="M-5 0 L-9 -3 L-9 3 Z" fill={color} opacity={0.9} />
    </g>
  );
}

/** gałązka koralowca: barwa od żywej (optimum) do białej (bielenie), martwa – szara i przygaszona */
function Coral({ x, y, s, health, dead }: { x: number; y: number; s: number; health: number; dead: boolean }) {
  const fill = dead ? "#cfcbc2" : mix("#f3efe6", mix(SPECIES.koralowiec.color, "#d98a4e", 0.35), health);
  const stroke = dead ? "#8e8a82" : mix("#bdb6a8", "#7a3d55", health);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dead ? 0.6 : 1}>
      <path
        d="M0 0 C-2 -18 -4 -30 -16 -44 M0 0 C2 -20 4 -36 2 -58 M0 0 C4 -14 14 -24 22 -40 M2 -36 C8 -42 14 -46 16 -56 M-6 -24 C-14 -26 -22 -28 -28 -36"
        fill="none"
        stroke={stroke}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M0 0 C-2 -18 -4 -30 -16 -44 M0 0 C2 -20 4 -36 2 -58 M0 0 C4 -14 14 -24 22 -40 M2 -36 C8 -42 14 -46 16 -56 M-6 -24 C-14 -26 -22 -28 -28 -36"
        fill="none"
        stroke={fill}
        strokeWidth={6.5}
        strokeLinecap="round"
      />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

const ADULT = [
  [0.22, 0.3, false],
  [0.62, 0.22, true],
  [0.4, 0.5, false],
  [0.78, 0.55, true],
  [0.25, 0.75, true],
] as const;
/** dwa gatunki w jednej wodzie: każdy w swojej połowie, najwyżej 3 dorosłe ryby */
const ADULT_HALF = [
  [0.15, 0.25, false],
  [0.62, 0.7, true],
  [0.9, 0.15, false],
] as const;
const FRY = [
  [0.52, 0.72],
  [0.6, 0.8],
  [0.68, 0.7],
  [0.12, 0.55],
] as const;

export default function ZakresTolerancji() {
  const scene = useScene();
  const raw = useSceneValue<string>("gatunek", "pstrag");
  const mode: Mode = raw === "karas" || raw === "koralowiec" || raw === "porownanie" ? raw : "pstrag";
  const temp = clamp(Number(useSceneValue<number>("temperatura", 12)) || 0, 0, T_MAX);
  const hide = !!useSceneValue("ukryj", false);
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;
  const anim = scene.motion > 0;
  const dragging = useRef(false);

  const list: SpeciesId[] = mode === "porownanie" ? ["pstrag", "karas"] : [mode];
  const coral = mode === "koralowiec";
  const main = SPECIES[list[0]!];

  const L = wide
    ? { vb: "0 0 960 540", x0: 74, x1: 600, y0: 58, y1: 290, fs: 19, big: 34, tick: 18, panel: { x: 634, y: 24, w: 304, h: 300 }, read: { x: 640, y: 372, w: 300, dy: 26 } }
    : { vb: "0 0 600 600", x0: 60, x1: 568, y0: 40, y1: 214, fs: 23, big: 34, tick: 22, panel: { x: 12, y: 360, w: 288, h: 232 }, read: { x: 318, y: 394, w: 270, dy: 28 } };
  const X = (t: number) => L.x0 + (t / T_MAX) * (L.x1 - L.x0);
  const Y = (g: number) => L.y1 - g * (L.y1 - L.y0 - 24);
  const stripY = L.y1 + (wide ? 42 : 38);
  const stripH = 30;

  const setTemp = (clientX: number) => {
    const svg = ref.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return;
    const p = new DOMPoint(clientX, 0).matrixTransform(m.inverse());
    const t = clamp(Math.round(((p.x - L.x0) / (L.x1 - L.x0)) * T_MAX), 0, T_MAX);
    if (t !== Math.round(temp)) scene.setValue("temperatura", t);
  };

  const curvePath = (s: Species) => {
    let d = `M${X(s.min).toFixed(1)} ${Y(0).toFixed(1)}`;
    for (let t = s.min; t <= s.max + 1e-9; t += 0.1) d += ` L${X(t).toFixed(1)} ${Y(condition(s, t)).toFixed(1)}`;
    return d + ` L${X(s.max).toFixed(1)} ${Y(0).toFixed(1)}`;
  };

  /* ───── pas stref pod wykresem (jeden gatunek) ───── */
  const segs = (s: Species) =>
    [
      { a: 0, b: s.min, kind: "smierc" as const },
      { a: s.min, b: s.oLo, kind: "stres" as const },
      { a: s.oLo, b: s.oHi, kind: "optimum" as const },
      { a: s.oHi, b: s.max, kind: "stres" as const },
      { a: s.max, b: T_MAX, kind: "smierc" as const },
    ].filter((g) => g.b - g.a > 0.01);

  const segFill = (kind: "smierc" | "stres" | "optimum", s: Species) =>
    kind === "optimum" ? mix("#1b1a26", s.color, 0.55) : kind === "stres" ? mix("#1b1a26", s.color, 0.22) : "rgba(255,255,255,0.04)";
  const segLabel = (kind: "smierc" | "stres" | "optimum") => (kind === "optimum" ? "optimum" : kind === "stres" ? "stres" : "giną");

  const zones = list.map((id) => ({ id, s: SPECIES[id], z: zoneOf(SPECIES[id], temp), g: condition(SPECIES[id], temp) }));

  /* ───── organizmy w wodzie ───── */
  const P = L.panel;
  const fishScale = wide ? 1.05 : 0.95;
  const renderFish = (id: "pstrag" | "karas", z: Zone, g: number, band: [number, number], fryOn: boolean) => {
    if (!alive(z)) return null;
    const half = band[1] - band[0] < 0.9;
    const pool = half ? ADULT_HALF : ADULT;
    const n = Math.max(1, Math.round(pool.length * g));
    const vigor = 0.35 + 0.65 * g;
    const slots = pool.slice(0, n);
    return (
      <g style={{ transition: anim ? "opacity 0.5s ease" : undefined }}>
        {slots.map(([u, v, flip], i) => (
          <Fish
            key={`${id}${i}`}
            kind={id}
            x={P.x + 30 + u * (P.w - 60)}
            y={P.y + 40 + (band[0] + v * (band[1] - band[0])) * (P.h - 92)}
            s={fishScale * (half ? 0.85 : 1)}
            vigor={vigor}
            flip={flip}
          />
        ))}
        {fryOn &&
          FRY.map(([u, v], i) => (
            <Fry key={`f${id}${i}`} x={P.x + 30 + u * (P.w - 60)} y={P.y + 40 + (band[0] + v * (band[1] - band[0])) * (P.h - 92)} color={SPECIES[id].color} />
          ))}
      </g>
    );
  };

  const ariaZones = zones.map((q) => `${q.s.name}: ${hide ? "strefa zakryta" : zoneText(q.z, coral).title}`).join("; ");

  return (
    <SvgStage ref={ref} viewBox={L.vb} role="img" aria-label={`Krzywa tolerancji wobec temperatury wody. Temperatura ${fmtT(temp)}. ${ariaZones}.`}>
      {/* osie i siatka */}
      <g fontFamily={FONT}>
        {[0, 10, 20, 30, 40].map((t) => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={L.y0} y2={L.y1} stroke={B.line} strokeWidth={1} />
            <text x={t === T_MAX ? X(t) + 12 : X(t)} y={L.y1 + (wide ? 24 : 26)} textAnchor={t === T_MAX ? "end" : "middle"} fontSize={L.tick} fill={B.muted}>
              {t === T_MAX ? `${t} °C` : t}
            </text>
          </g>
        ))}
        <line x1={L.x0} x2={L.x1} y1={L.y1} y2={L.y1} stroke={B.muted} strokeWidth={1.5} />
        <line x1={L.x0} x2={L.x0} y1={L.y0 - 8} y2={L.y1} stroke={B.muted} strokeWidth={1.5} />
        <text x={L.x0 + 10} y={L.y0 - 14} fontSize={L.fs} fill={B.muted}>
          kondycja populacji
        </text>
      </g>

      {/* pole do klikania / przeciągania – pod krzywymi */}
      <rect
        x={L.x0}
        y={L.y0 - 10}
        width={L.x1 - L.x0}
        height={L.y1 - L.y0 + 30}
        fill="transparent"
        style={{ cursor: "ew-resize", touchAction: "none" }}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
          setTemp(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) setTemp(e.clientX);
        }}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      />

      {/* krzywe tolerancji */}
      <SvgPart id="krzywa" anchor={[X((main.oLo + main.oHi) / 2) + 18, Y(1) + 26]}>
        {list.map((id) => {
          const s = SPECIES[id];
          return (
            <g key={id}>
              <path d={curvePath(s)} fill={s.color} fillOpacity={0.1} stroke={s.color} strokeWidth={3.5} strokeLinejoin="round" pointerEvents="none" />
              {mode === "porownanie" ? (
                <text x={X((s.oLo + s.oHi) / 2)} y={Y(1) - 10} textAnchor="middle" fontSize={L.fs} fontWeight={700} fill={s.color} fontFamily={FONT}>
                  {s.short}
                </text>
              ) : (
                !hide && (
                  <text x={X((s.oLo + s.oHi) / 2)} y={Y(1) - 10} textAnchor="middle" fontSize={L.fs - 3} fontWeight={700} fill={s.color} fontFamily={FONT}>
                    optimum
                  </text>
                )
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* granice: minimum i maksimum (przerywane pionowe linie) */}
      {mode !== "porownanie" && (
        <>
          <SvgPart id="minimum" anchor={[X(main.min) + (main.min === 0 ? 22 : 0), L.y0 + 30]}>
            <line x1={X(main.min)} x2={X(main.min)} y1={L.y0 + 4} y2={stripY + stripH} stroke={B.text} strokeWidth={1.6} strokeDasharray="5 5" opacity={0.7} />
          </SvgPart>
          <SvgPart id="maksimum" anchor={[X(main.max), L.y0 + 30]}>
            <line x1={X(main.max)} x2={X(main.max)} y1={L.y0 + 4} y2={stripY + stripH} stroke={B.text} strokeWidth={1.6} strokeDasharray="5 5" opacity={0.7} />
          </SvgPart>
        </>
      )}

      {/* pas stref */}
      {mode !== "porownanie" ? (
        <g fontFamily={FONT}>
          {segs(main).map((g, i) => {
            const x = X(g.a);
            const w = X(g.b) - X(g.a);
            const id = g.kind === "optimum" ? "optimum" : g.kind === "stres" ? "stres" : undefined;
            const body = (
              <g>
                <rect x={x + 1} y={stripY} width={Math.max(0, w - 2)} height={stripH} rx={6} fill={segFill(g.kind, main)} stroke={g.kind === "optimum" ? main.color : B.line} strokeWidth={g.kind === "optimum" ? 1.6 : 1} />
                {!hide && w >= segLabel(g.kind).length * (L.fs - (wide ? 2 : 3)) * 0.56 + 8 && (
                  <text x={x + w / 2} y={stripY + stripH / 2 + L.fs * 0.36} textAnchor="middle" fontSize={L.fs - (wide ? 2 : 3)} fontWeight={g.kind === "optimum" ? 700 : 500} fill={g.kind === "smierc" ? B.dim : B.text} pointerEvents="none">
                    {segLabel(g.kind)}
                  </text>
                )}
              </g>
            );
            return id ? (
              <SvgPart key={i} id={id} anchor={[x + w / 2, stripY - 2]}>
                {body}
              </SvgPart>
            ) : (
              <g key={i}>{body}</g>
            );
          })}
          {/* podpisy granic */}
          {!hide && (
            <g fontSize={L.fs - (wide ? 2 : 3)} fill={B.text}>
              <text x={X(main.min)} y={stripY + stripH + 25} textAnchor={main.min === 0 ? "start" : "middle"}>
                min. {fmtT(main.min)}
              </text>
              <text x={X(main.max)} y={stripY + stripH + 25} textAnchor={main.max > 34 ? "end" : "middle"}>
                maks. {fmtT(main.max)}
              </text>
            </g>
          )}
          <SvgPart id="zakres" anchor={[(X(main.min) + X(main.max)) / 2, stripY + stripH + 48]}>
            <path
              d={`M${X(main.min)} ${stripY + stripH + 33} v8 H${X(main.max)} v-8`}
              fill="none"
              stroke={main.color}
              strokeWidth={2}
            />
            {!hide && (
              <text x={(X(main.min) + X(main.max)) / 2} y={stripY + stripH + (wide ? 64 : 60)} textAnchor="middle" fontSize={L.fs - 1} fontWeight={700} fill={main.color} fontFamily={FONT}>
                zakres tolerancji
              </text>
            )}
          </SvgPart>
        </g>
      ) : (
        <SvgPart id="zakres" anchor={[X(30), stripY + 8]}>
          {list.map((id, i) => {
            const s = SPECIES[id];
            const y = stripY + 4 + i * 48;
            return (
              <g key={id} fontFamily={FONT}>
                {!hide && (
                  <text x={X(s.min) + 4} y={y + 14} fontSize={L.fs - (wide ? 2 : 4)} fill={s.color} fontWeight={600}>
                    {s.short}: {s.min}–{s.max} °C
                  </text>
                )}
                <rect x={X(s.min)} y={y + 22} width={X(s.max) - X(s.min)} height={8} rx={4} fill={s.color} opacity={0.45} />
                <rect x={X(s.oLo)} y={y + 18} width={X(s.oHi) - X(s.oLo)} height={16} rx={6} fill={s.color} />
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* aktualna temperatura */}
      <SvgPart id="temperatura" anchor={[X(temp) + (temp > 34 ? -30 : 30), L.y0 + 4]}>
        <g pointerEvents="none">
          <line x1={X(temp)} x2={X(temp)} y1={L.y0 - 4} y2={L.y1} stroke={B.accent} strokeWidth={2.5} />
          {zones.map((q) => (
            <circle key={q.id} cx={X(temp)} cy={Y(q.g)} r={7} fill={alive(q.z) ? q.s.color : "#1b1a26"} stroke={B.accent} strokeWidth={2.5} />
          ))}
          <circle cx={X(temp)} cy={L.y1} r={wide ? 11 : 13} fill={B.accent} stroke="#1b1a26" strokeWidth={2} />
        </g>
      </SvgPart>

      {/* woda z organizmami */}
      <SvgPart id="srodowisko" anchor={[P.x + P.w - 26, P.y + 26]}>
        <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={16} fill={coral ? "#123a55" : "#16384a"} stroke={B.line} />
        {/* dno */}
        <path
          d={`M${P.x} ${P.y + P.h - 36} q${P.w * 0.25} -12 ${P.w * 0.5} 0 t${P.w * 0.5} 0 V${P.y + P.h - 16} q0 16 -16 16 H${P.x + 16} q-16 0 -16 -16 Z`}
          fill={coral ? "#8a7d5e" : "#3d3a2c"}
          opacity={0.9}
        />
        {coral ? (
          (() => {
            const q = zones[0]!;
            const dead = !alive(q.z);
            const health = dead ? 0 : q.g;
            return (
              <g style={{ transition: anim ? "opacity 0.5s ease" : undefined }}>
                {[0.2, 0.42, 0.63, 0.84].map((u, i) => (
                  <Coral key={i} x={P.x + u * P.w} y={P.y + P.h - 30 + (i % 2) * 6} s={(wide ? 1.25 : 1.05) * (i % 2 ? 0.85 : 1)} health={health} dead={dead} />
                ))}
                {!dead &&
                  q.z === "optimum" &&
                  (
                    [
                      [0.3, 0.3],
                      [0.7, 0.24],
                    ] as const
                  ).map(([u, v], i) => <Fry key={i} x={P.x + u * P.w} y={P.y + v * P.h} color={B.sun} />)}
              </g>
            );
          })()
        ) : mode === "porownanie" ? (
          <>
            {renderFish("pstrag", zones[0]!.z, zones[0]!.g, [0, 0.45], zones[0]!.z === "optimum")}
            {renderFish("karas", zones[1]!.z, zones[1]!.g, [0.5, 1], zones[1]!.z === "optimum")}
          </>
        ) : (
          renderFish(mode, zones[0]!.z, zones[0]!.g, [0, 1], zones[0]!.z === "optimum")
        )}
        {zones.every((q) => !alive(q.z)) && (
          <text x={P.x + P.w / 2} y={P.y + P.h / 2 - 6} textAnchor="middle" fontSize={L.fs} fill={B.muted} fontFamily={FONT}>
            {coral ? "" : "brak ryb"}
          </text>
        )}
        <text x={P.x + 14} y={P.y + (wide ? 28 : 30)} fontSize={L.fs - (wide ? 2 : 3)} fill={B.muted} fontFamily={FONT}>
          {coral ? "rafa" : "potok"}
        </text>
      </SvgPart>

      {/* odczyt */}
      <g fontFamily={FONT}>
        <text x={L.read.x} y={L.read.y} fontSize={L.big} fontWeight={700} fill={B.accent}>
          {fmtT(temp)}
        </text>
        {zones.map((q, i) => {
          const zt = zoneText(q.z, coral);
          const y0 = L.read.y + L.read.dy * (1.4 + i * (mode === "porownanie" ? 2.2 : 0));
          return (
            <g key={q.id}>
              <text x={L.read.x} y={y0} fontSize={L.fs} fontWeight={700} fill={q.s.color}>
                {q.s.name}
              </text>
              {hide ? (
                <text x={L.read.x} y={y0 + L.read.dy} fontSize={L.fs} fill={B.muted}>
                  strefa: ?
                </text>
              ) : (
                <>
                  <text x={L.read.x} y={y0 + L.read.dy} fontSize={L.fs} fontWeight={700} fill={B.text}>
                    {zt.title}
                  </text>
                  {mode !== "porownanie" &&
                    zt.lines.map((ln, k) => (
                      <text key={k} x={L.read.x} y={y0 + L.read.dy * (2 + k)} fontSize={L.fs} fill={B.muted}>
                        {ln}
                      </text>
                    ))}
                </>
              )}
            </g>
          );
        })}
      </g>

      {/* powtórka: odsłonięcie stref */}
      {hide && (
        <g
          role="button"
          tabIndex={0}
          aria-label="Pokaż strefy"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            scene.setValue("ukryj", false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              scene.setValue("ukryj", false);
            }
          }}
        >
          {(() => {
            const w = wide ? 220 : 240;
            const h = wide ? 46 : 54;
            const x = L.read.x;
            const y = wide ? 476 : 540;
            return (
              <>
                <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={B.accent} fillOpacity={0.14} stroke={B.accent} strokeWidth={2} />
                <text x={x + w / 2} y={y + h / 2 + L.fs * 0.36} textAnchor="middle" fontSize={L.fs} fontWeight={700} fill={B.accent} fontFamily={FONT} pointerEvents="none">
                  Pokaż strefy
                </text>
              </>
            );
          })()}
        </g>
      )}
    </SvgStage>
  );
}
