/**
 * Wspólne klocki scen o ruchu (SVG, BEZ three.js): `wozek-sily` i `ruch-wykresy`.
 *
 *   useSim      – symulacja krok po kroku (całkowanie w małych krokach czasu) z przyciskiem start / pauza / dalej;
 *                 sama staje, gdy `done`, a przy ograniczeniu ruchu od razu pokazuje stan końcowy.
 *   useStage    – viewBox dopasowany do rozmiaru płótna (1 jednostka ≈ 1 px, na bardzo wąskim ekranie lekko mniej).
 *   Guzik       – przycisk w scenie (`<g role="button" aria-label=…>`), wysokość 40.
 *   Wykres      – osie, siatka i serie rysowane z próbek symulacji.
 *   Strzalka, Indeks, ladnaOs, liczbaPl – drobiazgi rysunkowe i liczby po polsku.
 */
import { useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import { F, FONT, useElementSize } from "./svg-wspolne";

/* ───────────────────────── liczby ───────────────────────── */

/** Liczba po polsku bez zbędnych zer: 2 → „2”, 2,5 → „2,5”, −3 → „−3”. */
export function liczbaPl(x: number, max = 2): string {
  const r = Math.abs(x) < 0.5 * 10 ** -max ? 0 : x;
  return r.toLocaleString("pl-PL", { maximumFractionDigits: max }).replace("-", "−");
}

/** Zakres osi: najmniejsza „okrągła” wartość ≥ potrzebnej oraz krok podziałki. */
export function ladnaOs(potrzeba: number): { max: number; step: number } {
  const need = Math.max(potrzeba, 1e-6);
  for (const dek of [0.01, 0.1, 1, 10, 100, 1000]) {
    for (const [mnoz, krok] of [[1, 0.25], [1.5, 0.5], [2, 0.5], [3, 1], [4, 1], [5, 1], [6, 2], [8, 2]] as const) {
      if (mnoz * dek >= need * 0.999) return { max: mnoz * dek, step: krok * dek };
    }
  }
  return { max: need, step: need / 4 };
}

/* ───────────────────────── płótno ───────────────────────── */

/** viewBox w pikselach płótna; bardzo małe płótno pomniejszamy, bardzo duże powiększamy. */
export function useStage(minW = 300, minH = 330, maxW = 780) {
  const [ref, size] = useElementSize<SVGSVGElement>();
  let W = 640;
  let H = 440;
  if (size.w && size.h) {
    let k = 1;
    if (size.w * k > maxW) k = maxW / size.w;
    if (size.h * k < minH) k = minH / size.h;
    if (size.w * k < minW) k = minW / size.w;
    W = Math.round(size.w * k);
    H = Math.round(size.h * k);
  }
  return { ref, W, H };
}

/* ───────────────────────── symulacja ───────────────────────── */

export interface SimOpts<S> {
  /** zmiana klucza = nowy przebieg od zera */
  key: string;
  init: () => S;
  /** jeden mały krok całkowania o `dt` (w jednostkach czasu symulacji) */
  step: (s: S, dt: number) => void;
  done: (s: S) => boolean;
  /** czy przebieg ma ruszyć sam po zmianie klucza (wejście w krok przewodnika) */
  autoplay: boolean;
  /** false = ograniczenie ruchu: od razu stan końcowy, bez animacji */
  motion: boolean;
  /** ile jednostek czasu symulacji mija w sekundę (domyślnie 1) */
  rate?: number;
  /** największy krok całkowania (domyślnie 1/240) */
  hmax?: number;
  /** czy stary przebieg warto zachować jako „poprzedni” (do porównania na wykresie) */
  keep?: (s: S) => boolean;
}

export interface Sim<S> {
  s: S;
  prev: S | null;
  playing: boolean;
  done: boolean;
  /** start → pauza → dalej; po końcu: od nowa i start */
  toggle: () => void;
  reset: () => void;
}

export function useSim<S>(opts: SimOpts<S>): Sim<S> {
  const o = useRef(opts);
  o.current = opts;
  const box = useRef<{ key: string; s: S; prev: S | null } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [gen, setGen] = useState(0);
  const [, bump] = useReducer((x: number) => x + 1, 0);

  const advance = (s: S, dt: number) => {
    const h = o.current.hmax ?? 1 / 240;
    let rem = dt;
    let guard = 0;
    while (rem > 1e-9 && !o.current.done(s) && guard++ < 200000) {
      const d = Math.min(rem, h);
      o.current.step(s, d);
      rem -= d;
    }
  };
  const fresh = (): S => {
    const s = o.current.init();
    if (!o.current.motion) advance(s, 1e6);
    return s;
  };
  const replace = () => {
    const old = box.current;
    const prev = old && (o.current.keep?.(old.s) ?? false) ? old.s : (old?.prev ?? null);
    box.current = { key: o.current.key, s: fresh(), prev };
  };
  if (!box.current || box.current.key !== opts.key) replace();

  useEffect(() => {
    setPlaying(o.current.autoplay && o.current.motion);
    setGen((g) => g + 1);
  }, [opts.key]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    // pętla należy do jednego przebiegu: po zmianie klucza (nowy krok) stara pętla nie może ruszyć nowego stanu,
    // zanim React ją posprząta
    const wlasny = box.current;
    const tick = (now: number) => {
      const b = box.current;
      if (!b || b !== wlasny) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)) * (o.current.rate ?? 1);
      last = now;
      advance(b.s, dt);
      bump();
      if (o.current.done(b.s)) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, gen]);

  const b = box.current!;
  const done = opts.done(b.s);
  return {
    s: b.s,
    prev: b.prev,
    playing: playing && !done,
    done,
    toggle: () => {
      if (!o.current.motion) return;
      if (o.current.done(box.current!.s)) {
        replace();
        setGen((g) => g + 1);
        setPlaying(true);
      } else setPlaying((p) => !p);
    },
    reset: () => {
      replace();
      setPlaying(false);
      bump();
    },
  };
}

/** Napis głównego przycisku: w trakcie „pauza”, po pauzie „dalej”, przed startem i po końcu – nazwa akcji. */
export function napisStartu(sim: { playing: boolean; done: boolean }, zaczete: boolean, akcja = "start"): { label: string; icon: "play" | "pause" } {
  if (sim.playing) return { label: "pauza", icon: "pause" };
  if (zaczete && !sim.done) return { label: "dalej", icon: "play" };
  return { label: akcja, icon: "play" };
}

/* ───────────────────────── przycisk ───────────────────────── */

export function Guzik({ x, y, w, label, on, icon, aria }: { x: number; y: number; w: number; label?: string; on: () => void; icon?: "play" | "pause" | "reset"; aria?: string }) {
  const ix = label ? x + 22 : x + w / 2;
  const iy = y + 20;
  return (
    <g
      className="ws-btn"
      role="button"
      aria-label={aria ?? label}
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        on();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          on();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={F.accent} fillOpacity={0.12} stroke={F.accent} strokeWidth={1.6} />
      {icon === "play" && <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={F.accent} />}
      {icon === "pause" && (
        <>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
        </>
      )}
      {icon === "reset" && (
        <>
          <path d={`M${ix + 6.5},${iy - 3.5} A7.5,7.5 0 1 0 ${ix + 7.2},${iy + 2.4}`} fill="none" stroke={F.accent} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M${ix + 2.5},${iy - 4.5} L${ix + 8.5},${iy - 2.5} L${ix + 8},${iy - 9} Z`} fill={F.accent} />
        </>
      )}
      {label && (
        <text x={icon ? x + w / 2 + 9 : x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.accent} fontFamily={FONT}>
          {label}
        </text>
      )}
    </g>
  );
}

export const STYL_GUZIKOW = `
  .ws-btn { cursor: pointer; outline: none; }
  .ws-btn:hover rect, .ws-btn:focus-visible rect { fill-opacity: .26; }
`;

/* ───────────────────────── rysunek ───────────────────────── */

/**
 * Litera z indeksem dolnym, np. F z „w” – do użycia wewnątrz <text>. Powrót do linii bazowej niesie spacja
 * (pusty <tspan> nie przesuwa kolejnych znaków); sąsiednie spacje przeglądarka i tak zlewa w jedną.
 */
export function Indeks({ l, i }: { l: string; i: string }) {
  return (
    <>
      <tspan>{l}</tspan>
      <tspan dy={4} fontSize="0.72em">
        {i}
      </tspan>
      <tspan dy={-4}>{" "}</tspan>
    </>
  );
}

/** Pozioma strzałka od `x` o długości `len` (ujemna = w lewo). Bardzo krótka kurczy grot. */
export function Strzalka({ x, y, len, color, width = 5, opacity = 1, dash }: { x: number; y: number; len: number; color: string; width?: number; opacity?: number; dash?: string }) {
  const a = Math.abs(len);
  if (a < 0.5) return null;
  const sgn = len < 0 ? -1 : 1;
  const head = Math.min(13, a);
  const hw = Math.min(8.5, 4 + a * 0.4);
  const x1 = x + sgn * (a - head);
  return (
    <g opacity={opacity}>
      {a > head && <line x1={x} y1={y} x2={x1 + sgn * 1} y2={y} stroke={color} strokeWidth={width} strokeLinecap="butt" strokeDasharray={dash} />}
      <path d={`M${x1},${y - hw} L${x + sgn * a},${y} L${x1},${y + hw} Z`} fill={color} />
    </g>
  );
}

export interface Seria {
  pts: { t: number; y: number }[];
  color: string;
  dash?: string;
  width?: number;
  opacity?: number;
  /** kropka na końcu serii (bieżąca chwila) */
  glowka?: boolean;
  /** kropki w wybranych chwilach (np. co sekundę) */
  kropki?: { t: number; y: number }[];
}

export interface WykresProps {
  x: number;
  y: number;
  w: number;
  h: number;
  tMax: number;
  tStep: number;
  yMin?: number;
  yMax: number;
  yStep: number;
  /** podpis osi pionowej, np. „v, m/s” */
  yLabel: ReactNode;
  /** podpis osi poziomej, np. „t, s” */
  tLabel: string;
  serie: Seria[];
  tFmt?: (t: number) => string;
  children?: (mapa: { px: (t: number) => number; py: (v: number) => number }) => ReactNode;
}

/** Wykres zależności od czasu: lekka siatka, podziałka z liczbami, serie z próbek. */
export function Wykres({ x, y, w, h, tMax, tStep, yMin = 0, yMax, yStep, yLabel, tLabel, serie, tFmt, children }: WykresProps) {
  const L = 34;
  const R = 10;
  const T = 22;
  const B = 20;
  const x0 = x + L;
  const x1 = x + w - R;
  const y0 = y + h - B;
  const y1 = y + T;
  const px = (t: number) => x0 + ((x1 - x0) * t) / tMax;
  const py = (v: number) => y0 - ((y0 - y1) * (v - yMin)) / (yMax - yMin);
  const yt: number[] = [];
  for (let v = Math.ceil(yMin / yStep - 1e-9) * yStep; v <= yMax + 1e-9; v += yStep) yt.push(Math.abs(v) < 1e-9 ? 0 : v);
  // liczby przy osi pionowej: tyle, żeby na siebie nie nachodziły
  const co = Math.max(1, Math.ceil(17 / Math.max(1, (y0 - y1) / Math.max(1, yt.length - 1))));
  const tt: number[] = [];
  for (let t = 0; t <= tMax + 1e-9; t += tStep) tt.push(t);
  const coT = Math.max(1, Math.ceil(26 / Math.max(1, (x1 - x0) / Math.max(1, tt.length - 1))));
  const fT = tFmt ?? ((t: number) => liczbaPl(t));
  const zero = py(Math.max(yMin, 0));
  return (
    <g fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {yt.map((v, i) => (
        <g key={`y${i}`}>
          <line x1={x0} x2={x1} y1={py(v)} y2={py(v)} stroke={F.line} strokeWidth={1} />
          {i % co === 0 && (
            <text x={x0 - 6} y={py(v) + 4.5} textAnchor="end" fontSize={13} fill={F.muted}>
              {liczbaPl(v)}
            </text>
          )}
        </g>
      ))}
      {tt.map((t, i) => (
        <g key={`t${i}`}>
          <line x1={px(t)} x2={px(t)} y1={zero} y2={zero + 4} stroke={F.muted} strokeWidth={1} />
          {i % coT === 0 && px(t) < x1 - 22 && (
            <text x={px(t)} y={y0 + 16} textAnchor="middle" fontSize={13} fill={F.muted}>
              {fT(t)}
            </text>
          )}
        </g>
      ))}
      <line x1={x0} x2={x0} y1={y1 - 4} y2={y0} stroke={F.muted} strokeWidth={1.4} />
      <line x1={x0} x2={x1 + 2} y1={zero} y2={zero} stroke={F.muted} strokeWidth={1.4} />
      <text x={x + 2} y={y + 13} fontSize={13.5} fontWeight={600} fill={F.text}>
        {yLabel}
      </text>
      <text x={x1 + 2} y={y0 + 16} textAnchor="end" fontSize={13.5} fontWeight={600} fill={F.text}>
        {tLabel}
      </text>
      {serie.map((s, i) => {
        if (s.pts.length === 0) return null;
        let d = "";
        for (let k = 0; k < s.pts.length; k++) {
          const p = s.pts[k]!;
          d += `${k ? "L" : "M"}${px(p.t).toFixed(1)},${py(p.y).toFixed(1)}`;
        }
        const last = s.pts[s.pts.length - 1]!;
        return (
          <g key={i} opacity={s.opacity ?? 1}>
            <path d={d} fill="none" stroke={s.color} strokeWidth={s.width ?? 2.6} strokeDasharray={s.dash} strokeLinejoin="round" strokeLinecap="round" />
            {s.kropki?.map((k, j) => <circle key={j} cx={px(k.t)} cy={py(k.y)} r={3.4} fill={F.ink} stroke={s.color} strokeWidth={2} />)}
            {s.glowka && <circle cx={px(last.t)} cy={py(last.y)} r={4.6} fill={s.color} stroke={F.ink} strokeWidth={1.5} />}
          </g>
        );
      })}
      {children?.({ px, py })}
    </g>
  );
}
