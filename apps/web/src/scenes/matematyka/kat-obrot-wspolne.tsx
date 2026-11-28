/**
 * Wspólne narzędzia scen geometrii kl. IV zespołu O7 (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * kat-obrot, ekierka-i-linijka, punkty-i-odcinki, kolo-i-okrag, wielokaty.
 *
 * - geometria płaska w układzie SVG (oś y w dół; kąty „matematyczne” – 0° w prawo, 90° w górę ekranu),
 * - wycinki i łuki kątów, płynne dochodzenie liczby do celu (bez animacji w spoczynku),
 * - przeciąganie elementów SVG, stan lokalny zerowany przy zmianie kroku przewodnika,
 * - podpis w „pigułce” i zapis długości po polsku (np. „4 cm 3 mm”).
 *
 * Kolory (te same we wszystkich pięciu scenach):
 *   P.accent – to, co uczeń teraz porusza / rysuje (ruchome ramię, nowa prosta, cięciwa),
 *   P.x      – rzeczy stałe, od których mierzymy (stałe ramię, prosta k, linijka-szyna, promień),
 *   P.y      – przyrząd lub wzorzec (wzorzec kąta prostego, ekierka, przekątne),
 *   P.warn   – pułapka, błąd.
 */
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useScene } from "../kit";
import { FONT, P, liczba, svgPoint } from "./plansza";

export interface Pt {
  x: number;
  y: number;
}

export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
export const add = (a: Pt, b: Pt, k = 1): Pt => ({ x: a.x + b.x * k, y: a.y + b.y * k });

/** Punkt w odległości r od środka pod kątem matematycznym `a` (stopnie). */
export function polar(c: Pt, r: number, a: number): Pt {
  return { x: c.x + r * Math.cos(rad(a)), y: c.y - r * Math.sin(rad(a)) };
}

/** Kąt matematyczny (0–360) kierunku od `c` do `p`. */
export function dirDeg(c: Pt, p: Pt): number {
  return (deg(Math.atan2(-(p.y - c.y), p.x - c.x)) + 360) % 360;
}

/** Wycinek koła od kąta a0 o rozpiętości `span` (stopnie; span > 0 – przeciwnie do wskazówek zegara). */
export function sectorPath(c: Pt, r: number, a0: number, span: number): string {
  const s = Math.abs(span);
  if (s < 0.01) return "";
  if (s >= 359.99) return `M ${c.x - r} ${c.y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
  const p0 = polar(c, r, a0);
  const p1 = polar(c, r, a0 + span);
  return `M ${c.x} ${c.y} L ${p0.x} ${p0.y} A ${r} ${r} 0 ${s > 180 ? 1 : 0} ${span > 0 ? 0 : 1} ${p1.x} ${p1.y} Z`;
}

/** Sam łuk (bez ramion). */
export function arcPath(c: Pt, r: number, a0: number, span: number): string {
  const s = Math.abs(span);
  if (s < 0.01) return "";
  if (s >= 359.99) return `M ${c.x - r} ${c.y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;
  const p0 = polar(c, r, a0);
  const p1 = polar(c, r, a0 + span);
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${s > 180 ? 1 : 0} ${span > 0 ? 0 : 1} ${p1.x} ${p1.y}`;
}

/** Znak kąta prostego: kwadracik w rogu `v` między kierunkami a1 i a2 (stopnie). */
export function rightMark(v: Pt, a1: number, a2: number, s = 16): string {
  const p1 = polar(v, s, a1);
  const p2 = polar(v, s, a2);
  const q = { x: p1.x + p2.x - v.x, y: p1.y + p2.y - v.y };
  return `M ${p1.x} ${p1.y} L ${q.x} ${q.y} L ${p2.x} ${p2.y}`;
}

/**
 * Liczba płynnie dochodząca do `target` (requestAnimationFrame; zatrzymuje się po dojściu – scena w spoczynku nic nie liczy).
 * `enabled = false` (ograniczenie ruchu albo przeciąganie) – od razu wartość docelowa.
 */
export function useSmooth(target: number, rate = 6, enabled = true): number {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  const tgt = useRef(target);
  tgt.current = target;
  useEffect(() => {
    if (!enabled) {
      ref.current = target;
      setCur(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-rate * dt);
      const next = ref.current + (tgt.current - ref.current) * k;
      const done = Math.abs(next - tgt.current) < 0.003 * Math.max(1, Math.abs(tgt.current));
      ref.current = done ? tgt.current : next;
      setCur(ref.current);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, rate]);
  return cur;
}

export interface DragHandlers {
  onPointerDown: (e: PointerEvent<SVGElement>) => void;
  onPointerMove: (e: PointerEvent<SVGElement>) => void;
  onPointerUp: (e: PointerEvent<SVGElement>) => void;
  onPointerCancel: () => void;
  onClick: (e: { stopPropagation: () => void }) => void;
  style: { cursor: string; touchAction: "none" };
}

/** Uchwyty przeciągania elementu SVG: `onMove` dostaje położenie wskaźnika w układzie viewBox. */
export function useSvgDrag(
  svg: { current: SVGSVGElement | null },
  onMove: (p: Pt) => void,
  onEnd?: () => void,
): { handlers: DragHandlers; dragging: boolean } {
  const [dragging, setDragging] = useState(false);
  const cb = useRef(onMove);
  cb.current = onMove;
  const end = useRef(onEnd);
  end.current = onEnd;
  const move = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svg.current, e.clientX, e.clientY);
    if (p) cb.current(p);
  };
  const stop = () => {
    setDragging(false);
    end.current?.();
  };
  return {
    dragging,
    handlers: {
      onPointerDown: (e: PointerEvent<SVGElement>) => {
        e.stopPropagation();
        setDragging(true);
        (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
        move(e);
      },
      onPointerMove: (e: PointerEvent<SVGElement>) => {
        if ((e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) move(e);
      },
      onPointerUp: (e: PointerEvent<SVGElement>) => {
        (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
        stop();
      },
      onPointerCancel: stop,
      onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
      style: { cursor: "grab", touchAction: "none" as const },
    },
  };
}

/**
 * Stan lokalny (np. położenie przeciąganego punktu), który wraca do wartości `initial`, gdy zmienia się krok
 * przewodnika albo sama wartość początkowa (np. inny `state` kroku). Dzięki temu przeciągnięcie nie „zapisuje się”
 * w stanie widżetu i nie przykrywa ustawień kolejnych kroków.
 */
export function useStepLocal<T>(initial: T, key: string): [T, (v: T) => void] {
  const scene = useScene();
  const [v, setV] = useState(initial);
  const sig = `${scene.step}|${key}`;
  const last = useRef(sig);
  useEffect(() => {
    if (last.current !== sig) {
      last.current = sig;
      setV(initial);
    }
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return [v, setV];
}

/** Długość w milimetrach zapisana po polsku: 43 → „4 cm 3 mm”, 40 → „4 cm”, 7 → „7 mm”. */
export function cmMm(mm: number): string {
  const m = Math.round(mm);
  const sign = m < 0 ? "−" : "";
  const a = Math.abs(m);
  const cm = Math.floor(a / 10);
  const r = a % 10;
  if (cm === 0) return `${sign}${r} mm`;
  return r === 0 ? `${sign}${cm} cm` : `${sign}${cm} cm ${r} mm`;
}

/** Długość w centymetrach z przecinkiem: 4.3 → „4,3 cm”. */
export const cm = (v: number, digits = 1) => `${liczba(v, digits)} cm`;

/** Podpis w zaokrąglonej ramce (czytelny na każdym tle). */
export function Pill({
  x,
  y,
  text,
  color,
  size = 16,
  anchor = "middle",
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  const w = text.length * size * 0.56 + 20;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return (
    <g pointerEvents="none">
      <rect x={x0} y={y - size * 0.95} width={w} height={size * 1.9} rx={size * 0.95} fill={P.panel} stroke={color} strokeWidth={1.6} />
      <text x={x0 + w / 2} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight={600} fill={color} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
}

/** Nagłówek sceny: duży napis i (opcjonalnie) linie pod nim, wyrównane do lewej. */
export function Heading({ x, y, lines, size = 20 }: { x: number; y: number; lines: { t: ReactNode; c?: string }[]; size?: number }) {
  return (
    <g pointerEvents="none">
      {lines.map((l, i) => (
        <text
          key={i}
          x={x}
          y={y + (i === 0 ? 0 : size * 1.25 + (i - 1) * size * 0.98)}
          fontSize={i === 0 ? size : size * 0.78}
          fontWeight={i === 0 ? 700 : 500}
          fill={l.c ?? (i === 0 ? P.text : P.muted)}
          fontFamily={FONT}
        >
          {l.t}
        </text>
      ))}
    </g>
  );
}
