/**
 * Wspólne kawałki scen SVG o grawitacji i kosmosie (działo Newtona, tranzyt planety, rozszerzanie Wszechświata)
 * – BEZ three.js.
 *
 *  - `useRun`, `runLabel`, `Btn` – jeden przebieg animacji z przyciskiem start / pauza / dalej,
 *  - `Lines`, `grot`, `Strzalka` – napisy i strzałki,
 *  - `tor(v, …)` – tor kuli z działa Newtona liczony numerycznie z prawa powszechnego ciążenia.
 */
import { useEffect, useState } from "react";
import { F, FONT } from "./svg-wspolne";

export type Pt = { x: number; y: number };

/* ───────────────────────── odtwarzanie: start, pauza, dalej ───────────────────────── */

export interface Run {
  /** czas animacji w sekundach (0 … dur) */
  t: number;
  playing: boolean;
  /** przycisk w scenie: w trakcie – pauza, po pauzie – dalej, po końcu – od początku */
  toggle: () => void;
}

/**
 * Jeden przebieg animacji. Rusza sam przy zmianie `key` (wejście w krok, nowe ustawienie), potem stoi.
 * Przycisk może go zatrzymać w dowolnej chwili i wznowić od tego miejsca. `enabled = false` (ograniczenie
 * ruchu) – od razu stan końcowy.
 */
export function useRun(key: string, dur: number, enabled: boolean): Run {
  const [st, setSt] = useState({ key, t: enabled ? 0 : dur, playing: enabled, id: 0 });
  // nowy klucz – nowy przebieg od zera (stan wyliczany w trakcie renderu, bez klatki ze starym czasem)
  if (st.key !== key) setSt({ key, t: enabled ? 0 : dur, playing: enabled, id: st.id + 1 });
  const from = st.key === key ? st.t : 0;
  useEffect(() => {
    if (!enabled) {
      setSt((s) => (s.t === dur && !s.playing ? s : { ...s, t: dur, playing: false }));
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
      if (s.playing) return { ...s, playing: false };
      if (s.t >= dur) return { ...s, t: 0, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  const t = st.key === key ? st.t : enabled ? 0 : dur;
  return { t: Math.min(Math.max(0, t), dur), playing: st.playing, toggle };
}

/** Napis przycisku odtwarzania: w trakcie „pauza”, zatrzymany w połowie „dalej”, na końcu – nazwa akcji. */
export function runLabel(run: Run, dur: number, akcja: string): { label: string; icon: "play" | "pause" } {
  if (run.playing) return { label: "pauza", icon: "pause" };
  if (run.t > 0 && run.t < dur) return { label: "dalej", icon: "play" };
  return { label: akcja, icon: "play" };
}

/** Przycisk w scenie (40 px wysokości). */
export function Btn({ x, y, w, label, on, icon }: { x: number; y: number; w: number; label: string; on: () => void; icon?: "play" | "pause" }) {
  const ix = x + 22;
  const iy = y + 20;
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={0}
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
      <rect x={x} y={y} width={w} height={40} rx={20} fill="#1c2412" stroke={F.accent} strokeWidth={1.6} />
      {icon === "play" && <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={F.accent} />}
      {icon === "pause" && (
        <>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
        </>
      )}
      <text x={icon ? x + w / 2 + 9 : x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.accent} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/* ───────────────────────── napisy i strzałki ───────────────────────── */

export interface Linia {
  t: string;
  c?: string;
  b?: boolean;
}

export function Lines({ x, y, lines, anchor = "start", size = 16, gap }: { x: number; y: number; lines: Linia[]; anchor?: "start" | "end" | "middle"; size?: number; gap?: number }) {
  const g = gap ?? Math.round(size * 1.42);
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * g} textAnchor={anchor} fontSize={size} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {l.t}
        </text>
      ))}
    </>
  );
}

/** Grot strzałki w punkcie M, skierowany wzdłuż jednostkowego d. */
export function grot(M: Pt, d: Pt, s = 1) {
  const px = -d.y;
  const py = d.x;
  const a = { x: M.x + d.x * 8 * s, y: M.y + d.y * 8 * s };
  const b = { x: M.x - d.x * 5 * s + px * 5.5 * s, y: M.y - d.y * 5 * s + py * 5.5 * s };
  const c = { x: M.x - d.x * 5 * s - px * 5.5 * s, y: M.y - d.y * 5 * s - py * 5.5 * s };
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${c.x.toFixed(1)},${c.y.toFixed(1)} Z`;
}

/** Strzałka od `from` do `to` (grot kończy się w `to`). Za krótka (< 5 px) nie jest rysowana. */
export function Strzalka({ from, to, color, width = 3, opacity = 1 }: { from: Pt; to: Pt; color: string; width?: number; opacity?: number }) {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  if (len < 5) return null;
  const d = { x: (to.x - from.x) / len, y: (to.y - from.y) / len };
  const s = Math.min(1, len / 16);
  const base = { x: to.x - d.x * 8 * s, y: to.y - d.y * 8 * s };
  return (
    <g opacity={opacity}>
      <line x1={from.x} y1={from.y} x2={base.x - d.x * 3 * s} y2={base.y - d.y * 3 * s} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={grot(base, d, s)} fill={color} />
    </g>
  );
}

/** Czas po ludzku: minuty, godziny albo doby. */
export function czas(sek: number): string {
  const min = sek / 60;
  const pl = (n: number, d: number) => n.toLocaleString("pl-PL", { minimumFractionDigits: d, maximumFractionDigits: d });
  if (min < 1) return `${Math.round(sek)} s`;
  if (min < 120) return `${pl(min, 1)} min`;
  const h = min / 60;
  if (h < 48) return `${pl(h, 1)} h`;
  return `${pl(h / 24, 1)} doby`;
}

/* ───────────────────────── działo Newtona: tor z prawa ciążenia ───────────────────────── */

/** promień Ziemi, km */
export const RZ = 6370;
/** szczyt góry z działem: 5% promienia nad powierzchnią (ok. 320 km – już ponad atmosferą) */
export const R0 = RZ * 1.05;
/** pierwsza prędkość kosmiczna z lekcji, km/s */
export const V1 = 7.9;
/**
 * Stała przyciągania modelu (GM, km³/s²) dobrana tak, żeby orbita kołowa ze szczytu góry wymagała dokładnie
 * podręcznikowych 7,9 km/s; prędkość ucieczki wychodzi wtedy √2 · 7,9 ≈ 11,2 km/s. (Prawdziwa wartość dla Ziemi
 * jest o ok. 5% mniejsza: 7,9 km/s liczy się tuż przy powierzchni, a nie 320 km nad nią.)
 */
export const GM = V1 * V1 * R0;

export interface PunktToru {
  /** położenie względem środka Ziemi, km (y w górę; działo w (0, R0), strzał w prawo) */
  x: number;
  y: number;
  /** prędkość, km/s */
  vx: number;
  vy: number;
  /** czas od wystrzału, s */
  t: number;
  /** czy w tym punkcie działa jeszcze grawitacja */
  g: boolean;
}

export interface Tor {
  pts: PunktToru[];
  /** "ziemia" – kula spadła; "orbita" – zamknęła okrążenie; "ucieczka" – nie wróci; "prosta" – leci bez grawitacji */
  koniec: "ziemia" | "orbita" | "ucieczka" | "prosta";
  /** czas całego toru, s (do upadku / pełnego okrążenia / wyjścia poza kadr) */
  czas: number;
  /** kąt zakreślony wokół środka Ziemi, rad */
  kat: number;
  /** zasięg mierzony po powierzchni Ziemi, km (dla "ziemia") */
  zasieg: number;
  /** największa i najmniejsza odległość od środka Ziemi, km */
  rMax: number;
  rMin: number;
  /** indeks punktu, w którym wyłączono grawitację (albo −1) */
  ciecie: number;
}

const R_KONIEC = 14 * R0;

/**
 * Tor kuli wystrzelonej poziomo ze szczytu góry z prędkością `v` (km/s). Całkowanie numeryczne równań ruchu
 * w polu grawitacyjnym Ziemi (przyspieszenie GM/r² ku środkowi) metodą „żabiego skoku”; krok czasu maleje blisko
 * Ziemi i rośnie daleko od niej. `katCiecia` (rad): po zakreśleniu takiego kąta grawitacja znika i kula leci dalej
 * bez sił.
 */
export function tor(v: number, katCiecia: number | null = null): Tor {
  let x = 0;
  let y = R0;
  let vx = v;
  let vy = 0;
  let t = 0;
  let kat = 0;
  let g = true;
  let ciecie = -1;
  let rMax = R0;
  let rMin = R0;
  const pts: PunktToru[] = [{ x, y, vx, vy, t, g }];
  let koniec: Tor["koniec"] = "ucieczka";
  let zasieg = 0;
  let ostatni = pts[0]!;
  for (let i = 0; i < 400000; i++) {
    const r = Math.hypot(x, y);
    if (g && katCiecia !== null && kat >= katCiecia) {
      g = false;
      ciecie = pts.length;
      pts.push({ x, y, vx, vy, t, g });
      ostatni = pts[pts.length - 1]!;
    }
    const dt = g ? 0.003 * Math.sqrt((r * r * r) / GM) : (0.02 * r) / Math.hypot(vx, vy);
    // pół kroku prędkości, cały krok położenia, pół kroku prędkości
    if (g) {
      const a = -GM / (r * r * r);
      vx += a * x * dt * 0.5;
      vy += a * y * dt * 0.5;
    }
    const nx = x + vx * dt;
    const ny = y + vy * dt;
    const nr = Math.hypot(nx, ny);
    if (g) {
      const a = -GM / (nr * nr * nr);
      vx += a * nx * dt * 0.5;
      vy += a * ny * dt * 0.5;
    }
    // kąt zakreślony zgodnie z ruchem wskazówek zegara
    kat += Math.atan2(x * ny - y * nx, x * nx + y * ny) * -1;
    if (nr < RZ) {
      // upadek: punkt przecięcia z powierzchnią (interpolacja liniowa na ostatnim kroku)
      const f = (r - RZ) / Math.max(1e-9, r - nr);
      x += (nx - x) * f;
      y += (ny - y) * f;
      t += dt * f;
      pts.push({ x, y, vx, vy, t, g });
      koniec = "ziemia";
      const fi = Math.atan2(x, y);
      const pelny = fi < 0 ? fi + 2 * Math.PI : fi;
      zasieg = pelny * RZ;
      kat = pelny;
      break;
    }
    x = nx;
    y = ny;
    t += dt;
    rMax = Math.max(rMax, nr);
    rMin = Math.min(rMin, nr);
    if (Math.hypot(x - ostatni.x, y - ostatni.y) > 0.012 * nr) {
      pts.push({ x, y, vx, vy, t, g });
      ostatni = pts[pts.length - 1]!;
    }
    if (g && kat >= 2 * Math.PI) {
      pts.push({ x, y, vx, vy, t, g });
      koniec = "orbita";
      break;
    }
    if (nr > R_KONIEC && (!g || 0.5 * (vx * vx + vy * vy) - GM / nr >= 0)) {
      pts.push({ x, y, vx, vy, t, g });
      koniec = g ? "ucieczka" : "prosta";
      break;
    }
  }
  if (!g) koniec = koniec === "ziemia" ? "ziemia" : "prosta";
  return { pts, koniec, czas: t, kat, zasieg, rMax, rMin, ciecie };
}

/** Punkt toru w chwili `t` (interpolacja liniowa między zapisanymi punktami) i indeks ostatniego punktu przed nim. */
export function punktToru(T: Tor, t: number): { p: PunktToru; i: number } {
  const pts = T.pts;
  if (t <= 0) return { p: pts[0]!, i: 0 };
  const last = pts[pts.length - 1]!;
  if (t >= last.t) return { p: last, i: pts.length - 1 };
  let a = 0;
  let b = pts.length - 1;
  while (b - a > 1) {
    const m = (a + b) >> 1;
    if (pts[m]!.t <= t) a = m;
    else b = m;
  }
  const A = pts[a]!;
  const B = pts[b]!;
  const f = (t - A.t) / Math.max(1e-9, B.t - A.t);
  return {
    p: { x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f, vx: A.vx + (B.vx - A.vx) * f, vy: A.vy + (B.vy - A.vy) * f, t, g: A.g },
    i: a,
  };
}
