/**
 * Wyścig tempa zmian klimatu z długością pokoleń (2D, SVG).
 * Wykres: oś pozioma – lata od początku zmiany, oś pionowa – ocieplenie (°C). Żółta prosta to klimat:
 * ocieplenie o 2 °C rozłożone na tyle lat, ile wynika z suwaka tempa. Zielone „schody” to przystosowanie
 * populacji wybranego gatunku: tolerancja na ciepło może się przesunąć tylko raz na pokolenie (dobór naturalny
 * działa z pokolenia na pokolenie), a w jednym pokoleniu – najwyżej o 0,04 °C (umowne założenie modelu:
 * przystosowanie do ocieplenia o 2 °C wymaga ok. 50 pokoleń). Różowy odcinek to rozbieżność między klimatem
 * a tym, do czego populacja zdążyła się przystosować. Panel liczy pokolenia trzech gatunków z lekcji.
 *
 * Czasy pokolenia (z lekcji): owad – 2 pokolenia w roku (0,5 roku), bylina wysokogórska – pierwsze kwitnienie
 * po 12 latach, dąb – pierwsze żołędzie po 30–50 latach (w modelu 40 lat, czyli 2,5 pokolenia na stulecie).
 * Tempo: po epoce lodowcowej ok. 0,1 °C na stulecie, dziś ok. 0,2 °C na dekadę = 2 °C na stulecie.
 *
 * Elementy (id → YAML `parts`): klimat, populacja, rozbieznosc, pokolenia.
 * Stan (`state` / `controls`):
 *   gatunek  ("dab")  – "owad" | "bylina" | "dab",
 *   tempo     (2)     – tempo ocieplenia w °C na 100 lat (0,1…2),
 *   postep   (100)    – ile procent czasu zmiany już minęło (0…100),
 *   odtwarzaj (false) – scena sama przesuwa `postep` od 0 do 100.
 */
import { useEffect } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, useAutoplay, useStageAspect } from "./svg-wspolne";

type SpeciesId = "owad" | "bylina" | "dab";

const SPECIES: Record<SpeciesId, { name: string; gen: number; note: string }> = {
  owad: { name: "owad łąkowy", gen: 0.5, note: "2 pokolenia w roku" },
  bylina: { name: "bylina górska", gen: 12, note: "pokolenie co 12 lat" },
  dab: { name: "dąb", gen: 40, note: "pokolenie co ok. 40 lat" },
};
const ORDER: SpeciesId[] = ["owad", "bylina", "dab"];

/** łączne ocieplenie w modelu (°C) */
const WARM = 2;
/** największe przesunięcie tolerancji w jednym pokoleniu (°C) – 50 pokoleń na 2 °C, założenie umowne */
const STEP = WARM / 50;
/** rozbieżność, do której populacja „nadąża” (°C) */
const OK_GAP = 0.2;

const COL = { climate: B.sun, pop: B.accent, gap: B.pink };

const fmt = (x: number, d = 1) =>
  x
    .toFixed(d)
    .replace(/(\.\d*?)0+$/, "$1")
    .replace(/\.$/, "")
    .replace(".", ",");
const fmtInt = (x: number) => {
  const s = String(Math.round(x));
  return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s;
};

/** liczba pokoleń po polsku */
function genWord(n: number) {
  if (!Number.isInteger(n)) return "pokolenia";
  const d = n % 10;
  const dd = n % 100;
  if (n === 1) return "pokolenie";
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return "pokolenia";
  return "pokoleń";
}
function genCount(years: number, gen: number) {
  const n = years / gen;
  if (n < 10) {
    const r = Math.round(n * 10) / 10;
    return `${fmt(r)} ${genWord(r)}`;
  }
  const r = Math.round(n);
  return `${fmtInt(r)} ${genWord(r)}`;
}

/** przystosowanie po każdym pokoleniu: [czas, ocieplenie, do którego populacja jest przystosowana] */
function adapt(gen: number, T: number) {
  const n = Math.floor(T / gen + 1e-9);
  const pts: [number, number][] = [];
  let opt = 0;
  for (let k = 1; k <= n; k++) {
    const t = k * gen;
    const climate = (WARM * t) / T;
    opt = Math.min(climate, opt + STEP);
    pts.push([t, opt]);
  }
  return pts;
}

function optAt(pts: [number, number][], t: number) {
  // ostatnie pokolenie, które urodziło się do chwili t
  let lo = -1;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi + 1) / 2);
    if (pts[mid]![0] <= t + 1e-9) lo = mid;
    else hi = mid - 1;
  }
  return lo < 0 ? 0 : pts[lo]![1];
}

function niceStep(T: number) {
  for (const s of [10, 20, 25, 50, 100, 200, 250, 500, 1000]) if (T / s <= 5) return s;
  return 1000;
}

export default function TempoZmianKlimatu() {
  const scene = useScene();
  const raw = useSceneValue<string>("gatunek", "dab");
  const sp: SpeciesId = raw === "owad" || raw === "bylina" ? raw : "dab";
  const tempo = clamp(Number(useSceneValue<number>("tempo", 2)) || 2, 0.1, 2);
  const postep = clamp(Number(useSceneValue<number>("postep", 100)), 0, 100);
  const playing = useAutoplay("odtwarzaj", "postep", postep, { min: 0, max: 100, inc: 2, ms: 90 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;

  // ograniczenie ruchu: zamiast odtwarzania od razu stan końcowy
  const motion = scene.motion;
  const setValue = scene.setValue;
  useEffect(() => {
    if (playing && motion === 0) {
      setValue("postep", 100);
      setValue("odtwarzaj", false);
    }
  }, [playing, motion, setValue]);

  const T = (WARM / tempo) * 100; // lata potrzebne na ocieplenie o 2 °C
  const tc = (postep / 100) * T;
  const climateNow = (WARM * tc) / T;

  const L = wide
    ? { vb: "0 0 960 540", gx: 92, gy: 58, gw: 488, gh: 380, px: 630, py: 34, pw: 306, ph: 472, fs: 18, big: 24, row: 92 }
    : { vb: "0 0 600 650", gx: 96, gy: 50, gw: 474, gh: 254, px: 16, py: 392, pw: 568, ph: 246, fs: 24, big: 28, row: 48 };
  const X = (t: number) => L.gx + (t / T) * L.gw;
  const Y = (c: number) => L.gy + L.gh - (c / WARM) * L.gh;

  const all = Object.fromEntries(ORDER.map((id) => [id, adapt(SPECIES[id].gen, T)])) as Record<SpeciesId, [number, number][]>;
  const pts = all[sp];
  const optNow = optAt(pts, tc);
  const gap = climateNow - optNow;
  const gapText = `rozbieżność ${fmt(gap, 1)} °C`;
  const gapLeft = X(tc) - 14 - gapText.length * L.fs * 0.56 > L.gx + 4;

  // schody przystosowania do chwili tc
  const shown = pts.filter((p) => p[0] <= tc + 1e-9);
  let stair = `M${X(0).toFixed(1)} ${Y(0).toFixed(1)}`;
  const dense = shown.length > 120;
  if (dense) {
    const every = Math.ceil(shown.length / 240);
    shown.forEach((p, i) => {
      if (i % every === 0 || i === shown.length - 1) stair += ` L${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`;
    });
  } else {
    let prevY = 0;
    for (const [t, o] of shown) {
      stair += ` L${X(t).toFixed(1)} ${Y(prevY).toFixed(1)} L${X(t).toFixed(1)} ${Y(o).toFixed(1)}`;
      prevY = o;
    }
  }
  stair += ` L${X(tc).toFixed(1)} ${Y(optNow).toFixed(1)}`;

  const step = niceStep(T);
  const ticks: number[] = [];
  for (let t = 0; t <= T + 1e-9; t += step) ticks.push(t);

  const tempoLabel =
    tempo <= 0.1 + 1e-9 ? "jak po epoce lodowcowej" : tempo >= 2 - 1e-9 ? "jak w ostatnich dekadach" : "";
  const sel = SPECIES[sp];

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Ocieplenie o 2 stopnie w ${Math.round(T)} lat. Minęło ${Math.round(tc)} lat. ${sel.name}: ${genCount(tc, sel.gen)}, rozbieżność ${fmt(gap, 2)} stopnia.`}
    >
      {/* siatka i osie */}
      <g fontFamily={FONT}>
        {[0, 0.5, 1, 1.5, 2].map((c) => (
          <g key={c}>
            <line x1={L.gx} x2={L.gx + L.gw} y1={Y(c)} y2={Y(c)} stroke={B.line} strokeWidth={c === 0 ? 2 : 1} />
            <text x={L.gx - 10} y={Y(c) + 6} textAnchor="end" fontSize={L.fs - 2} fill={B.muted}>
              {c === 0 ? "0" : `+${fmt(c)}`}
            </text>
          </g>
        ))}
        <line x1={L.gx} x2={L.gx} y1={L.gy - 6} y2={L.gy + L.gh} stroke={B.line} strokeWidth={2} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={X(t)} x2={X(t)} y1={L.gy + L.gh} y2={L.gy + L.gh + 8} stroke={B.muted} strokeWidth={1.5} />
            <text x={X(t)} y={L.gy + L.gh + 30} textAnchor="middle" fontSize={L.fs - 2} fill={B.muted}>
              {fmtInt(t)}
            </text>
          </g>
        ))}
        <text x={L.gx - 10} y={L.gy - 22} fontSize={L.fs - 2} fill={B.muted}>
          ocieplenie (°C)
        </text>
        <text x={L.gx + L.gw} y={L.gy + L.gh + 58} textAnchor="end" fontSize={L.fs - 2} fill={B.muted}>
          lata od początku zmiany
        </text>
        <text x={L.gx + L.gw} y={L.gy - 22} textAnchor="end" fontSize={L.fs} fontWeight={700} fill={B.text}>
          rok {fmtInt(tc)} z {fmtInt(T)}
        </text>
      </g>

      {/* klimat */}
      <SvgPart id="klimat" anchor={[X(T * 0.62), Y(WARM * 0.62) - 30]}>
        <line x1={X(0)} y1={Y(0)} x2={X(T)} y2={Y(WARM)} stroke={COL.climate} strokeWidth={1.5} strokeDasharray="3 7" opacity={0.55} />
        <line x1={X(0)} y1={Y(0)} x2={X(tc)} y2={Y(climateNow)} stroke={COL.climate} strokeWidth={8} strokeLinecap="round" opacity={0.9} />
        <circle cx={X(tc)} cy={Y(climateNow)} r={7} fill={COL.climate} />
        <text x={X(T * 0.25) - 8} y={Y(WARM * 0.25) - 16} textAnchor="end" fontSize={L.fs} fontWeight={600} fill={COL.climate} fontFamily={FONT}>
          klimat
        </text>
      </SvgPart>

      {/* przystosowanie populacji */}
      <SvgPart id="populacja" anchor={[X(T * 0.85), Y(Math.max(optAt(pts, T * 0.85), 0)) + 30]}>
        <path d={stair} fill="none" stroke={COL.pop} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
        {!dense &&
          shown.map(([t, o], i) => <circle key={i} cx={X(t)} cy={Y(o)} r={shown.length > 60 ? 3 : 5.5} fill={COL.pop} />)}
        <text
          x={L.gx + L.gw - 4}
          y={Y(optNow) + 30 > L.gy + L.gh - 12 ? Y(optNow) - 14 : Y(optNow) + 30}
          textAnchor="end"
          fontSize={L.fs}
          fontWeight={600}
          fill={COL.pop}
          fontFamily={FONT}
        >
          {gap > 0.35 ? `przystosowanie: ${sel.name}` : sel.name}
        </text>
      </SvgPart>

      {/* rozbieżność */}
      <SvgPart id="rozbieznosc" anchor={[X(tc) - 26, (Y(climateNow) + Y(optNow)) / 2]}>
        {gap > 0.03 && (
          <g>
            <line x1={X(tc)} x2={X(tc)} y1={Y(climateNow) + 8} y2={Y(optNow) - 2} stroke={COL.gap} strokeWidth={3} />
            <line x1={X(tc) - 9} x2={X(tc) + 9} y1={Y(climateNow) + 8} y2={Y(climateNow) + 8} stroke={COL.gap} strokeWidth={3} />
            <line x1={X(tc) - 9} x2={X(tc) + 9} y1={Y(optNow) - 2} y2={Y(optNow) - 2} stroke={COL.gap} strokeWidth={3} />
          </g>
        )}
        <text
          x={gapLeft ? X(tc) - 14 : X(tc) + 14}
          y={clamp(Math.min(Y(optNow + gap * 0.3) + 8, Y(optNow) - 44), L.gy + 20, L.gy + L.gh - 50)}
          textAnchor={gapLeft ? "end" : "start"}
          fontSize={L.fs}
          fontWeight={700}
          fill={gap > 0.03 ? COL.gap : B.muted}
          fontFamily={FONT}
        >
          {gap > 0.03 ? gapText : ""}
        </text>
      </SvgPart>

      {/* panel: pokolenia */}
      <SvgPart id="pokolenia" anchor={[L.px + L.pw - 22, L.py + 24]}>
        <rect x={L.px} y={L.py} width={L.pw} height={L.ph} rx={16} fill={B.panel} stroke={B.line} />
        <g fontFamily={FONT}>
          <text x={L.px + 20} y={L.py + (wide ? 40 : 34)} fontSize={L.big - 2} fontWeight={700} fill={B.text}>
            +2 °C w {fmtInt(T)} lat
          </text>
          <text x={L.px + 20} y={L.py + (wide ? 40 : 34) + L.fs + 8} fontSize={wide ? L.fs - 1 : L.fs - 3} fill={B.muted}>
            {fmt(tempo / 10, 2)} °C na dekadę{tempoLabel && wide ? "" : tempoLabel ? ` · ${tempoLabel}` : ""}
          </text>
          {wide && tempoLabel && (
            <text x={L.px + 20} y={L.py + 40 + 2 * (L.fs + 8)} fontSize={L.fs - 1} fill={B.muted}>
              {tempoLabel}
            </text>
          )}
          {wide && (
            <text x={L.px + 20} y={L.py + 150} fontSize={L.fs - 2} fill={B.dim}>
              pokolenia od początku zmiany
            </text>
          )}
          {ORDER.map((id, i) => {
            const s = SPECIES[id];
            const g = climateNow - optAt(all[id], tc);
            const ok = g <= OK_GAP;
            const y0 = L.py + (wide ? 174 : 90) + i * L.row;
            const active = id === sp;
            return (
              <g key={id}>
                {active && (
                  <rect x={L.px + 10} y={y0} width={L.pw - 20} height={L.row - 4} rx={12} fill="rgba(200,242,87,0.08)" stroke={COL.pop} strokeWidth={1.5} />
                )}
                <text x={L.px + 24} y={y0 + (wide ? L.fs + 6 : 32)} fontSize={L.fs} fontWeight={700} fill={active ? COL.pop : B.text}>
                  {s.name}
                </text>
                {wide ? (
                  <>
                    <text x={L.px + 24} y={y0 + 2 * L.fs + 18} fontSize={L.fs - 2} fill={B.muted}>
                      {genCount(tc, s.gen)}
                    </text>
                    <text x={L.px + L.pw - 24} y={y0 + L.fs + 6} textAnchor="end" fontSize={L.fs - 2} fontWeight={600} fill={ok ? B.text : COL.gap}>
                      {ok ? "nadąża" : "w tyle"}
                    </text>
                    <text x={L.px + L.pw - 24} y={y0 + 2 * L.fs + 18} textAnchor="end" fontSize={L.fs - 3} fill={B.dim}>
                      {s.note.replace("pokolenie ", "")}
                    </text>
                  </>
                ) : (
                  <>
                    <text x={L.px + 420} y={y0 + 32} textAnchor="end" fontSize={L.fs - 2} fill={B.muted}>
                      {genCount(tc, s.gen)}
                    </text>
                    <text x={L.px + L.pw - 22} y={y0 + 32} textAnchor="end" fontSize={L.fs - 2} fontWeight={600} fill={ok ? B.text : COL.gap}>
                      {ok ? "nadąża" : "w tyle"}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
