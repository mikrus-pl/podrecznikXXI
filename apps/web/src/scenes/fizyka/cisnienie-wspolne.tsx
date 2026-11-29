/**
 * Wspólne klocki scen `fizyka/archimedes` i `fizyka/cisnienie` (SVG, BEZ three.js – plik pomocniczy, nie scena).
 *
 * Kod kolorów (ten sam w obu scenach):
 *   ciecz (woda, napój, olej w podnośniku) – niebieska (`F.minus`, jak woda w innych scenach fizyki),
 *   ciężar / siła ciężkości F_g – fioletowa (jak energia potencjalna grawitacji w scenie `kolejka-energii`),
 *   siła wyporu F_w i strzałki ciśnienia – akcent portalu (to, na co patrzymy),
 *   pozostałe siły (nić siłomierza, dno, tłok) – neutralne, jasnoszare.
 *
 * - `useRun` / `runLabel` / `Btn` – jednorazowy przebieg animacji po zmianie stanu, z przyciskiem
 *   start → pauza → dalej (przycisk, który uruchamia animację, umie ją też zatrzymać),
 * - `useFollow` – wartość płynnie goniąca cel (sama staje), z możliwością skoku bez animacji,
 * - `Strzalka`, `Rich` (napis z indeksami dolnymi: „F_w” → F z małym „w”), `Napis`.
 */
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { F, FONT } from "./svg-wspolne";

export const K = {
  ciecz: F.minus,
  ciezar: F.violet,
  wypor: F.accent,
  cisnienie: F.accent,
  sila: "#d9d7ea",
  szklo: "#b9c0e6",
} as const;

export const G = 10; // N/kg – tak liczą lekcje

/** Liczba po polsku bez zbędnych zer, z odstępem tysięcy: 18000 → „18 000”, 2,5 → „2,5”. */
export function pl(x: number, max = 1): string {
  const r = Math.abs(x) < 0.5 * 10 ** -max ? 0 : x;
  return r.toLocaleString("pl-PL", { maximumFractionDigits: max, useGrouping: Math.abs(r) >= 10000 }).replace("-", "−");
}

/** Liczba z ustaloną liczbą miejsc po przecinku (odczyty przyrządów). */
export function plf(x: number, digits = 1): string {
  return x.toLocaleString("pl-PL", { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace("-", "−");
}

/* ───────────────────────── odtwarzanie: start, pauza, dalej ───────────────────────── */

export interface Run {
  /** czas animacji w sekundach (0 … dur) */
  t: number;
  playing: boolean;
  /** przycisk w scenie: w trakcie – pauza, po pauzie – dalej, po końcu – od początku */
  toggle: () => void;
}

/**
 * Jeden przebieg animacji. Rusza sam przy zmianie `key` (np. wejście w krok, nowe ustawienia), potem stoi.
 * `enabled = false` (ograniczenie ruchu) – od razu stan końcowy.
 * `auto = false` – po zmianie klucza czeka na początku, aż uczeń naciśnie przycisk (`toggle`).
 */
export function useRun(key: string, dur: number, enabled: boolean, auto = true): Run {
  const start = (id: number) => ({ key, t: auto && !enabled ? dur : 0, playing: auto && enabled, id });
  const [st, setSt] = useState(() => start(0));
  // nowy klucz – nowy przebieg od zera (stan wyliczany w trakcie renderu, bez klatki ze starym czasem)
  if (st.key !== key) setSt(start(st.id + 1));
  const from = st.t;
  useEffect(() => {
    if (!enabled) {
      setSt((s) => (s.playing ? { ...s, playing: false, t: dur } : s));
      return;
    }
    if (!st.playing) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= dur) {
        setSt((s) => ({ ...s, t: dur, playing: false }));
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `from` czytamy tylko przy starcie przebiegu albo wznowieniu (zmiana id / playing)
  }, [st.id, st.playing, enabled, dur]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) => {
      if (!enabled) return { ...s, t: s.t >= dur ? 0 : dur, playing: false, id: s.id + 1 };
      if (s.playing) return { ...s, playing: false };
      if (s.t >= dur) return { ...s, t: 0, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  return { t: Math.min(Math.max(0, st.t), dur), playing: st.playing, toggle };
}

/** Napis przycisku: w trakcie „pauza”, zatrzymany w połowie „dalej”, na końcu – nazwa akcji. */
export function runLabel(run: Run, dur: number, akcja: string): { label: string; icon: "play" | "pause" } {
  if (run.playing) return { label: "pauza", icon: "pause" };
  if (run.t > 0 && run.t < dur) return { label: "dalej", icon: "play" };
  return { label: akcja, icon: "play" };
}

/**
 * Wartość płynnie goniąca `target` (wykładniczo, sama staje). Zmiana `snapKey` albo `enabled = false` – skok od razu.
 * Zwraca bieżącą wartość i informację, czy jeszcze się porusza.
 */
export function useFollow(target: number, rate: number, enabled: boolean, snapKey: string | number = 0): { v: number; moving: boolean } {
  const [st, setSt] = useState({ v: target, snap: snapKey });
  const ref = useRef(target);
  const tgt = useRef(target);
  tgt.current = target;
  let v = st.v;
  if (st.snap !== snapKey || !enabled) {
    v = target;
    if (st.v !== target || st.snap !== snapKey) setSt({ v: target, snap: snapKey });
  }
  ref.current = v;
  useEffect(() => {
    if (!enabled) return;
    if (Math.abs(ref.current - tgt.current) < 1e-4) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const k = 1 - Math.exp(-rate * dt);
      let nv = ref.current + (tgt.current - ref.current) * k;
      const done = Math.abs(nv - tgt.current) < 2e-3;
      if (done) nv = tgt.current;
      ref.current = nv;
      setSt((s) => ({ ...s, v: nv }));
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, rate, snapKey]);
  return { v, moving: Math.abs(v - target) > 1e-4 };
}

/* ───────────────────────── rysunek ───────────────────────── */

/** Przycisk w scenie (wysokość 40 jednostek ≈ 34 px na telefonie, cel dotyku z marginesem 48). */
export function Btn({ x, y, w, label, on, icon }: { x: number; y: number; w: number; label: string; on: () => void; icon?: "play" | "pause" | "reset" }) {
  const ix = x + 22;
  const iy = y + 20;
  return (
    <g
      className="cis-btn"
      role="button"
      aria-label={label}
      tabIndex={0}
      style={{ cursor: "pointer", outline: "none" }}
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
      <rect x={x} y={y - 4} width={w} height={48} fill="transparent" />
      <rect x={x} y={y} width={w} height={40} rx={20} fill={F.ink} fillOpacity={0.72} stroke={F.accent} strokeWidth={1.6} />
      <rect x={x} y={y} width={w} height={40} rx={20} fill={F.accent} fillOpacity={0.12} className="cis-btn-bg" />
      {icon === "play" && <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={F.accent} />}
      {icon === "pause" && (
        <>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
        </>
      )}
      {icon === "reset" && (
        <g fill="none" stroke={F.accent} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${ix - 5.5},${iy - 5} A7.5,7.5 0 1 1 ${ix - 7},${iy + 2.5}`} />
          <path d={`M${ix - 7},${iy - 10} L${ix - 5.5},${iy - 4.8} L${ix - 10.6},${iy - 3.6}`} />
        </g>
      )}
      <text x={icon ? x + w / 2 + 9 : x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.accent} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Strzałka od (x1, y1) do (x2, y2) – grot w punkcie końcowym. `cut` rysuje znak skrócenia (dwie kreski) w połowie. */
export function Strzalka({ x1, y1, x2, y2, c, w = 4, head = 11, cut = false, op = 1 }: { x1: number; y1: number; x2: number; y2: number; c: string; w?: number; head?: number; cut?: boolean; op?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 0.5) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const h = Math.min(head, len * 0.75);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const px = -uy;
  const py = ux;
  const hw = h * 0.55;
  const mx = (x1 + bx) / 2;
  const my = (y1 + by) / 2;
  return (
    <g opacity={op}>
      <line x1={x1} y1={y1} x2={bx + ux * 0.5} y2={by + uy * 0.5} stroke={c} strokeWidth={w} strokeLinecap="butt" />
      <path d={`M${x2},${y2} L${bx + px * hw},${by + py * hw} L${bx - px * hw},${by - py * hw} Z`} fill={c} />
      {cut && (
        <g stroke={F.ink} strokeWidth={4}>
          <line x1={mx - px * 9 - ux * 5} y1={my - py * 9 - uy * 5 + 3} x2={mx + px * 9 - ux * 5} y2={my + py * 9 - uy * 5 - 3} />
          <line x1={mx - px * 9 + ux * 5} y1={my - py * 9 + uy * 5 + 3} x2={mx + px * 9 + ux * 5} y2={my + py * 9 + uy * 5 - 3} />
        </g>
      )}
    </g>
  );
}

/**
 * Tekst z indeksami dolnymi i górnymi: „F_w” → F z indeksem „w”, „ρ_c” → ρ z „c”, „m^2” → m². Indeks to litery/cyfry
 * do pierwszej spacji. Zwraca zawartość <text> (tspany).
 */
export function Rich({ s }: { s: string }) {
  const parts: ReactNode[] = [];
  const re = /([_^])([\p{L}\d]+)/gu;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(<Fragment key={i++}>{s.slice(last, m.index)}</Fragment>);
    const dn = m[1] === "_";
    parts.push(
      <tspan key={i++} fontSize="72%" dy={dn ? "0.32em" : "-0.45em"}>
        {m[2]}
      </tspan>,
    );
    // powrót do linii bazowej – pusty tspan z odwrotnym przesunięciem (z kolejnym znakiem, żeby przeglądarka go nie zgubiła)
    parts.push(
      <tspan key={i++} dy={dn ? "-0.23em" : "0.32em"}>
        {"​"}
      </tspan>,
    );
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(<Fragment key={i++}>{s.slice(last)}</Fragment>);
  return <>{parts}</>;
}

/** Jedna linia tekstu sceny (krój portalu, cyfry tabelaryczne, obsługa indeksów przez `Rich`). */
export function Napis({ x, y, s, fs = 17, c = F.text, w = 500, a = "start", halo = false }: { x: number; y: number; s: string; fs?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; halo?: boolean }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={a}
      fontSize={fs}
      fontWeight={w}
      fill={c}
      fontFamily={FONT}
      style={{ fontVariantNumeric: "tabular-nums" }}
      stroke={halo ? F.ink : undefined}
      strokeWidth={halo ? 4 : undefined}
      strokeOpacity={halo ? 0.85 : undefined}
      paintOrder={halo ? "stroke" : undefined}
      pointerEvents="none"
    >
      <Rich s={s} />
    </text>
  );
}

export const smoothstep = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
