/**
 * Pomocniki scen SVG zespołu J5 (`nefron`, `insulina-glukagon`, `gruczoly-dokrewne`) – bez three.js.
 *  - `useStageK`   – mnożnik wielkości napisów: rysunek projektujemy pod telefon (375 px),
 *                    a na większym płótnie napisy maleją, żeby nie były ogromne (nigdy poniżej ok. 13 px),
 *  - `useSegmentRun` – przebieg animacji „od–do” z pauzą: sam staje na końcu, czas liczy od zera,
 *  - `RunButton`   – przycisk w scenie (start / pauza / dalej / jeszcze raz), min. ok. 40 px wysokości,
 *  - ścieżki łamane (`mkPath`, `at`) dla cząsteczek płynących naczyniami.
 */
import { useEffect, useRef, useState } from "react";
import { B, FONT, clamp } from "./svg-wspolne";

export type Pt = [number, number];

/** Szerokość płótna sceny na telefonie (375 px ekranu) – pod nią projektujemy wielkość napisów. */
const PHONE_PX = 336;

/**
 * Mnożnik `k` (0,72–1) dla napisów: na telefonie k = 1 (napis 25 jednostek przy szerokości 640 ≈ 13 px),
 * na szerszym płótnie k maleje tak, żeby napis miał dalej ok. 13–14 px, a nie robił się ogromny.
 */
export function useStageK<T extends Element>(W: number, H: number) {
  const ref = useRef<T>(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const r = e?.contentRect;
      if (!r || r.height < 10 || r.width < 10) return;
      const scale = Math.min(r.width / W, r.height / H);
      const next = Math.round(clamp(((PHONE_PX / W) * 1.04) / scale, 0.72, 1) * 25) / 25;
      setK((old) => (old === next ? old : next));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [W, H]);
  return { ref, k };
}

export interface SegmentRun {
  t: number;
  playing: boolean;
  /** start / pauza / dalej / od nowa */
  toggle(): void;
  /** przeskok do chwili `t` (opcjonalnie z odtwarzaniem do końca odcinka) */
  jump(t: number, play: boolean): void;
  atStart: boolean;
  done: boolean;
}

/**
 * Przebieg od `from` do `to` z prędkością `rate` jednostek na sekundę. Zmiana `runKey` (np. numeru kroku)
 * zaczyna odcinek od nowa i – jeśli `autoplay` – sama go odtwarza; pierwsze wejście nie odtwarza się samo.
 * `startAtEnd` (np. wejście w tryb „Odkrywaj”): po zmianie `runKey` od razu stan końcowy, bez odtwarzania.
 * Bez ruchu (`motion` = false) od razu pokazuje stan końcowy.
 */
export function useSegmentRun(opts: {
  from: number;
  to: number;
  rate: number;
  runKey: string;
  motion: boolean;
  autoplay?: boolean;
  startAtEnd?: boolean;
}): SegmentRun {
  const { from, to, rate, runKey, motion, autoplay = true, startAtEnd = false } = opts;
  const [st, setSt] = useState({ key: runKey, t: motion && !startAtEnd ? from : to, playing: false, id: 0 });
  if (st.key !== runKey) {
    const fresh = motion && !startAtEnd;
    setSt({ key: runKey, t: fresh ? from : to, playing: fresh && autoplay && to > from, id: st.id + 1 });
  }
  const start = st.t;
  useEffect(() => {
    if (!motion) {
      setSt((s) => (s.t === to && !s.playing ? s : { ...s, t: to, playing: false }));
      return;
    }
    if (!st.playing) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = start + (Math.max(0, now - t0) / 1000) * rate;
      if (e >= to) {
        setSt((s) => ({ ...s, t: to, playing: false }));
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `start` czytamy tylko przy starcie albo wznowieniu przebiegu (zmiana id / playing)
  }, [st.id, st.playing, motion, to, rate]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) => {
      if (!motion) return { ...s, t: to, playing: false };
      if (s.playing) return { ...s, playing: false };
      if (s.t >= to) return { ...s, t: from, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  const jump = (t: number, play: boolean) =>
    setSt((s) => (motion ? { ...s, t: clamp(t, from, to), playing: play && t < to, id: s.id + 1 } : { ...s, t: to, playing: false }));
  const t = clamp(st.t, Math.min(from, to), to);
  return { t, playing: st.playing, toggle, jump, atStart: t <= from, done: t >= to };
}

/** Napis przycisku przebiegu: w trakcie „Pauza”, po pauzie „Dalej”, na końcu „Jeszcze raz”. */
export function runLabel(run: SegmentRun, name: string) {
  return run.playing ? "Pauza" : run.done ? "Jeszcze raz" : run.atStart ? name : "Dalej";
}

/** Przycisk w scenie SVG (klik i klawiatura). */
export function RunButton(props: { x: number; y: number; w: number; h: number; label: string; on(): void; fs: number; active?: boolean; muted?: boolean; icon?: "play" | "pause" | null }) {
  const { x, y, w, h, label, on, fs, active, muted, icon } = props;
  const col = muted ? B.muted : B.accent;
  const ix = x + h * 0.42;
  const iy = y + h / 2;
  const s = Math.min(9, h * 0.16);
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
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
      <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 26)} fill={col} fillOpacity={active ? 0.2 : 0.1} stroke={col} strokeWidth={2} strokeOpacity={muted ? 0.5 : 1} />
      {icon === "play" && <path d={`M${ix - s * 0.7},${iy - s} L${ix + s},${iy} L${ix - s * 0.7},${iy + s} Z`} fill={col} />}
      {icon === "pause" && (
        <>
          <rect x={ix - s} y={iy - s} width={s * 0.7} height={s * 2} rx={1.5} fill={col} />
          <rect x={ix + s * 0.3} y={iy - s} width={s * 0.7} height={s * 2} rx={1.5} fill={col} />
        </>
      )}
      <text x={icon ? x + w / 2 + s : x + w / 2} y={y + h / 2 + fs * 0.35} textAnchor="middle" fontSize={fs} fontWeight={700} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/* ───── ścieżki łamane ───── */
export interface Path {
  pts: Pt[];
  L: number[];
  total: number;
}
export function mkPath(pts: Pt[]): Path {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
/** punkt w odległości `d` od początku ścieżki */
export function atDist(p: Path, d: number): Pt {
  const dd = clamp(d, 0, p.total);
  for (let i = 1; i < p.pts.length; i++) {
    if (dd <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = clamp((dd - p.L[i - 1]!) / seg, 0, 1);
      const a = p.pts[i - 1]!;
      const b = p.pts[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return p.pts[0]!;
}
/** punkt w ułamku `f` (0–1) długości ścieżki */
export const at = (p: Path, f: number): Pt => atDist(p, clamp(f, 0, 1) * p.total);
/** wierzchołki ścieżki między odległościami d0 i d1 (z końcami) */
export function between(p: Path, d0: number, d1: number): Pt[] {
  const out: Pt[] = [atDist(p, d0)];
  for (let i = 1; i < p.pts.length - 1; i++) if (p.L[i]! > d0 + 0.5 && p.L[i]! < d1 - 0.5) out.push(p.pts[i]!);
  out.push(atDist(p, d1));
  return out;
}
export const pointsAttr = (pts: Pt[]) => pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

/**
 * Kolory wspólne trzech scen – te same rzeczy wyglądają tak samo: glukoza to żółty romb (jak w scenie
 * `transport-we-krwi`), insulina fioletowa, glukagon różowy, krwinki czerwone, woda niebieska.
 */
export const J = {
  vessel: "#3a1f2c", // wnętrze naczynia krwionośnego
  vesselEdge: "#a05a6c",
  tube: "#29261b", // wnętrze kanalika nerki
  tubeEdge: "#b9a66c",
  cell: "#e0606f", // krwinka czerwona
  protein: B.violet,
  glucose: B.sun,
  urea: "#ef8c52",
  water: B.cyan,
  salt: "#dcdaea",
  insulin: B.violet,
  glucagon: B.pink,
  rust: "#c07a4a",
} as const;
