/**
 * Wspólne drobiazgi scen zespołu K11 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/gamety`, `biologia/uklad-rozrodczy`, `biologia/dojrzewanie-os`.
 *
 * Wszystkie trzy sceny mają stały viewBox prawie kwadratowy (660 × 640) – płótno sceny jest prawie kwadratowe
 * i na telefonie (ok. 340 px), i na komputerze obok panelu kroków (ok. 530 px), więc ten sam rysunek tylko się skaluje.
 * Napis 26 j. ≈ 13 px na telefonie, ≈ 20 px na komputerze.
 *
 * Kod kolorów (wspólny dla trzech scen):
 *   tkanka narządów – TISSUE (jak endometrium w `cykl-menstruacyjny`), krew/błona śluzowa – BLOOD,
 *   jądro komórkowe – fiolet (jak w scenach komórki kl. VII), mitochondria – pomarańcz,
 *   chromosomy i gameta od matki – różowe, od ojca – błękitne, akcent portalu – „tu dzieje się teraz”.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { smooth } from "../kit";
import { B, FONT } from "./svg-wspolne";

export const W = 660;
export const H = 640;
export const BG = "#16151f";
export const TISSUE = "#e0a08a";
export const BLOOD = "#e0505f";
export const C_NUC = B.violet;
export const C_MITO = "#e8955a";
export const C_MAT = B.pink; // od matki
export const C_PAT = B.cyan; // od ojca

export const FS = 26; // zwykły napis
export const FS_BIG = 30; // nagłówek

/** przybliżona szerokość napisu (Inter) */
export const tw = (s: string, fs: number = FS) => s.length * fs * 0.54;

/** łamanie tekstu na linie o szerokości maxW */
export function wrap(text: string, maxW: number, fs: number = FS) {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (tw(next, fs) > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** liczba po polsku: przecinek dziesiętny, spacja co trzy cyfry */
export function pl(x: number, digits = 3) {
  return x.toLocaleString("pl-PL", { maximumFractionDigits: digits, useGrouping: true }).replace(/ /g, " ");
}

/**
 * Płynne przejście do wartości `target` w `ms` milisekund (tylko po zmianie celu; potem stoi).
 * Przy `enabled === false` (ograniczenie ruchu) od razu stan końcowy.
 */
export function useTween(target: number, ms = 700, enabled = true) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (!enabled || ms <= 0) {
      cur.current = target;
      setV(target);
      return;
    }
    const from = cur.current;
    if (Math.abs(from - target) < 1e-6) return;
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const k = Math.min(1, Math.max(0, now - t0) / ms);
      const x = from + (target - from) * smooth(k);
      cur.current = x;
      setV(x);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      // przerwane przejście: następne zaczyna się od miejsca, w którym stanęło
    };
  }, [target, ms, enabled]);
  return v;
}

/**
 * Jednorazowy przebieg 0 → 1 w `ms` milisekund, uruchamiany zmianą `key` (np. numerem podziału).
 * Zwraca 1, gdy nic się nie dzieje albo ruch jest ograniczony.
 */
export function useOnce(key: string | number, ms: number, enabled = true) {
  const [p, setP] = useState(1);
  const prev = useRef(key);
  useEffect(() => {
    if (prev.current === key) return;
    prev.current = key;
    if (!enabled) {
      setP(1);
      return;
    }
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const k = Math.min(1, Math.max(0, now - t0) / ms);
      setP(k);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setP(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, ms, enabled]);
  return p;
}

/** Przycisk w scenie (`<g role="button">`), wysokość min. ok. 64 j. (≈ 33 px na telefonie). */
export function SvgButton({
  x,
  y,
  w,
  h = 64,
  label,
  onPress,
  dim = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  onPress(): void;
  dim?: boolean;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onPress();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={B.accent} fillOpacity={dim ? 0.06 : 0.16} stroke={B.accent} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + FS * 0.36} textAnchor="middle" fontSize={FS} fontWeight={700} fill={B.accent} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Napis z ciemnym podkładem (czytelny na rysunku). */
export function Label({
  x,
  y,
  children,
  anchor = "start",
  color = B.text,
  fs = FS,
  weight = 400,
  backing = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  fs?: number;
  weight?: number;
  /** szerokość podkładu liczona z tekstu (tylko dla zwykłego napisu) */
  backing?: string | false;
}) {
  const bw = backing ? tw(backing, fs) + 12 : 0;
  const bx = anchor === "start" ? x - 6 : anchor === "middle" ? x - bw / 2 : x - bw + 6;
  return (
    <g pointerEvents="none">
      {backing && <rect x={bx} y={y - fs * 0.82} width={bw} height={fs * 1.1} rx={6} fill={BG} fillOpacity={0.82} />}
      <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={weight} fill={color} fontFamily={FONT}>
        {children}
      </text>
    </g>
  );
}

/** Nagłówek sceny: tytuł i (opcjonalnie) podtytuł pod nim. */
export function Head({ title, sub, subColor = B.muted }: { title: string; sub?: string; subColor?: string }) {
  return (
    <g pointerEvents="none">
      <text x={24} y={44} fontSize={FS_BIG} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {title}
      </text>
      {sub && (
        <text x={24} y={80} fontSize={FS} fill={subColor} fontFamily={FONT}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** Odcinek z grotem (strzałka) – grot rysowany na końcu `to`. */
export function ArrowLine({
  from,
  to,
  color,
  width = 3,
  dash,
  head = 12,
  opacity = 1,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  width?: number;
  dash?: string;
  head?: number;
  opacity?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - Math.cos(a) * head;
  const hy = y2 - Math.sin(a) * head;
  const p1 = [hx + Math.cos(a + Math.PI / 2) * head * 0.55, hy + Math.sin(a + Math.PI / 2) * head * 0.55];
  const p2 = [hx + Math.cos(a - Math.PI / 2) * head * 0.55, hy + Math.sin(a - Math.PI / 2) * head * 0.55];
  return (
    <g opacity={opacity} pointerEvents="none">
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={color} />
    </g>
  );
}

/* ───── łamane: punkt w ułamku długości (droga komórki jajowej, plemników) ───── */

export type Pt = [number, number];
export interface Poly {
  pts: Pt[];
  L: number[];
  total: number;
}
export function poly(pts: Pt[]): Poly {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
export function polyAt(p: Poly, f: number): Pt {
  const d = Math.min(1, Math.max(0, f)) * p.total;
  for (let i = 1; i < p.pts.length; i++) {
    if (d <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = Math.min(1, Math.max(0, (d - p.L[i - 1]!) / seg));
      const a = p.pts[i - 1]!;
      const b = p.pts[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return p.pts[0]!;
}
/** fragment łamanej od f0 do f1 jako atrybut `points` */
export function polySub(p: Poly, f0: number, f1: number) {
  if (f1 <= f0) return "";
  const out: Pt[] = [polyAt(p, f0)];
  for (let i = 1; i < p.pts.length - 1; i++) {
    const f = p.L[i]! / p.total;
    if (f > f0 && f < f1) out.push(p.pts[i]!);
  }
  out.push(polyAt(p, f1));
  return out.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
}

/** Gładka krzywa przez punkty (Catmull-Rom → Bézier) jako lista punktów do łamanej (gęsto próbkowana). */
export function smoothPts(pts: Pt[], per = 10): Pt[] {
  if (pts.length < 3) return pts;
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]!);
  return out;
}
export const ptsAttr = (pts: Pt[]) => pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
