/**
 * Wspólne narzędzia scen geometrii płaskiej zespołu H7 (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * trygonometria-trojkata, podobienstwo-i-skala, kat-wpisany, dwa-okregi. Bez three.js.
 *
 * - kąty w stopniach w układzie „matematycznym” (oś y w górę) → współrzędne ekranu SVG,
 * - łuk kąta, znak kąta prostego, ścieżka wycinka,
 * - przycisk w scenie (<g role="button">, min. 40 px wysokości),
 * - napis z obwódką w kolorze tła (czytelny na liniach rysunku),
 * - stopniowe odsłanianie (licznik rosnący w czasie, stoi przy ograniczeniu ruchu).
 *
 * Kolory (te same we wszystkich czterech scenach):
 *   P.accent – kąt, na który patrzymy / wynik,
 *   P.y      – bok naprzeciw kąta, kąt wpisany, pierwszy okrąg,
 *   P.x      – bok przy kącie, kąt środkowy, drugi okrąg,
 *   P.warn   – pułapka (np. pole rośnie k² razy, a nie k razy) – oszczędnie.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FONT, P } from "./plansza";

export const RAD = Math.PI / 180;

/** Punkt na okręgu: kąt w stopniach przeciwnie do ruchu wskazówek zegara (oś y ekranu w dół). */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  return [cx + r * Math.cos(deg * RAD), cy - r * Math.sin(deg * RAD)];
}

/** Kąt (stopnie, 0–360) wektora od (cx, cy) do (x, y) w układzie z osią y w górę. */
export function angleOf(cx: number, cy: number, x: number, y: number): number {
  const a = Math.atan2(cy - y, x - cx) / RAD;
  return (a + 360) % 360;
}

/** Różnica kątów a1 − a0 sprowadzona do [0, 360). */
export const ccw = (a0: number, a1: number) => (((a1 - a0) % 360) + 360) % 360;

/** Łuk okręgu od kąta a0 do a1 (przeciwnie do ruchu wskazówek zegara). */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const span = a1 - a0 >= 359.999 ? 360 : ccw(a0, a1);
  if (span < 1e-6) return "";
  if (span > 359.999) {
    const [x0, y0] = polar(cx, cy, r, a0);
    const [xm, ym] = polar(cx, cy, r, a0 + 180);
    return `M${x0},${y0} A${r},${r} 0 1 0 ${xm},${ym} A${r},${r} 0 1 0 ${x0},${y0}`;
  }
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0},${y0} A${r},${r} 0 ${span > 180 ? 1 : 0} 0 ${x1},${y1}`;
}

/** Wycinek koła (łuk + dwa promienie). */
export function sectorPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const span = a1 - a0 >= 359.999 ? 360 : ccw(a0, a1);
  if (span > 359.999) return arcPath(cx, cy, r, a0, a0 + 360) + " Z";
  if (span < 1e-6) return "";
  return `M${cx},${cy} L${arcPath(cx, cy, r, a0, a1).slice(1)} Z`;
}

/** Znak kąta prostego w wierzchołku (x, y) między kierunkami d1 i d2 (wektory jednostkowe na ekranie). */
export function RightMark({
  x,
  y,
  d1,
  d2,
  size = 14,
  color = P.line,
}: {
  x: number;
  y: number;
  d1: [number, number];
  d2: [number, number];
  size?: number;
  color?: string;
}) {
  const p1: [number, number] = [x + d1[0] * size, y + d1[1] * size];
  const p2: [number, number] = [x + d2[0] * size, y + d2[1] * size];
  const p3: [number, number] = [p1[0] + d2[0] * size, p1[1] + d2[1] * size];
  return (
    <g pointerEvents="none">
      <path d={`M${p1[0]},${p1[1]} L${p3[0]},${p3[1]} L${p2[0]},${p2[1]}`} fill="none" stroke={color} strokeWidth={1.8} />
      <circle cx={x + (d1[0] + d2[0]) * size * 0.5} cy={y + (d1[1] + d2[1]) * size * 0.5} r={1.8} fill={color} />
    </g>
  );
}

/** Napis z obwódką w kolorze tła – czytelny także na liniach rysunku. */
export function Label({
  x,
  y,
  children,
  color = P.text,
  size = 15,
  anchor = "middle",
  weight = 600,
  italic = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  italic?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      dy="0.35em"
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fontStyle={italic ? "italic" : undefined}
      fill={color}
      fontFamily={FONT}
      stroke="#0b0a1c"
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
      pointerEvents="none"
    >
      {children}
    </text>
  );
}

/** Przycisk w scenie (wzór: waga-rownan). */
export function Btn({
  x,
  y,
  w,
  label,
  aria,
  on,
  onClick,
  size = 15,
  color = P.accent,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  aria?: string;
  on?: boolean;
  onClick: () => void;
  size?: number;
  color?: string;
}) {
  return (
    <g
      role="button"
      aria-label={aria ?? label}
      aria-pressed={on}
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={color} fillOpacity={on ? 0.3 : 0.1} stroke={color} strokeOpacity={on ? 1 : 0.6} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 20} dy="0.35em" textAnchor="middle" fontSize={size} fontWeight={on ? 700 : 600} fill={on ? color : P.text} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/**
 * Licznik odsłaniania: po zmianie `target` (albo `replay`) rośnie od `from` do `target` w czasie ok. `ms`.
 * Przy `animate = false` (ograniczenie ruchu) od razu zwraca `target`.
 */
export function useReveal(target: number, from: number, ms: number, animate: boolean, replay: unknown = 0): number {
  const [n, setN] = useState(target);
  const nRef = useRef(target);
  useEffect(() => {
    if (!animate || target <= from) {
      nRef.current = target;
      setN(target);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    nRef.current = from;
    setN(from);
    const tick = (now: number) => {
      const v = Math.min(target, from + Math.floor((Math.max(0, now - t0) / ms) * (target - from + 1)));
      if (v !== nRef.current) {
        nRef.current = v;
        setN(v);
      }
      if (v < target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, from, ms, animate, replay]);
  return n;
}

/** Stopnie po polsku: 30°, 37,5°. */
export const stopnie = (v: number, d = 1) => {
  const r = Math.round(v * 10 ** d) / 10 ** d;
  return `${String(r).replace(".", ",").replace("-", "−")}°`;
};
