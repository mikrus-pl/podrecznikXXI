/**
 * Pomocniki scen o odbiciu światła (SVG, bez three.js): `prawo-odbicia` i `obraz-w-lustrze`.
 * Wszystko w układzie ekranu SVG (oś y w dół). Wektory to zwykłe obiekty {x, y}.
 */
import type { ReactNode } from "react";
import { F, FONT } from "./svg-wspolne";

export type V = { x: number; y: number };
export const vec = (x: number, y: number): V => ({ x, y });
export const add = (a: V, b: V): V => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: V, b: V): V => ({ x: a.x - b.x, y: a.y - b.y });
export const mul = (a: V, k: number): V => ({ x: a.x * k, y: a.y * k });
export const dot = (a: V, b: V) => a.x * b.x + a.y * b.y;
export const len = (a: V) => Math.hypot(a.x, a.y);
export const unit = (a: V): V => {
  const l = len(a) || 1;
  return { x: a.x / l, y: a.y / l };
};
/** Odbicie kierunku `d` od powierzchni o normalnej `n` (jednostkowej): r = d − 2(d·n)n. */
export const reflect = (d: V, n: V): V => sub(d, mul(n, 2 * dot(d, n)));
/** Kąt między dwoma kierunkami w stopniach (0–180). */
export const angleDeg = (a: V, b: V) => (Math.acos(Math.max(-1, Math.min(1, dot(unit(a), unit(b))))) * 180) / Math.PI;

/** Łuk o środku `c` i promieniu `r` od kierunku `a` do kierunku `b` (krótszą drogą). */
export function arcPath(c: V, r: number, a: V, b: V): string {
  const a1 = Math.atan2(a.y, a.x);
  let dlt = Math.atan2(b.y, b.x) - a1;
  while (dlt > Math.PI) dlt -= 2 * Math.PI;
  while (dlt <= -Math.PI) dlt += 2 * Math.PI;
  const p1 = add(c, mul(unit(a), r));
  const p2 = add(c, mul(unit(b), r));
  return `M${p1.x.toFixed(1)},${p1.y.toFixed(1)} A${r},${r} 0 0 ${dlt > 0 ? 1 : 0} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
}

export const pts = (p: V[]) => p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");

/** Grot strzałki w punkcie `p` skierowany wzdłuż `d`. */
export function Arrowhead({ p, d, color = F.light, size = 9 }: { p: V; d: V; color?: string; size?: number }) {
  const u = unit(d);
  const n = vec(-u.y, u.x);
  const tip = add(p, mul(u, size * 0.6));
  const b1 = add(sub(p, mul(u, size * 0.6)), mul(n, size * 0.55));
  const b2 = add(sub(p, mul(u, size * 0.6)), mul(n, -size * 0.55));
  return <polygon points={pts([tip, b1, b2])} fill={color} />;
}

/**
 * Promień światła: łamana z grotami. `anim` – promień „wybiega” ze źródła (CSS, raz po zamontowaniu);
 * `delay` w sekundach. `arrowAt` – w którym miejscu każdego odcinka narysować grot (0–1).
 */
export function Ray({
  p,
  color = F.light,
  width = 3,
  dashed = false,
  anim = false,
  delay = 0,
  arrowAt = 0.5,
  arrows = true,
  opacity = 1,
}: {
  p: V[];
  color?: string;
  width?: number;
  dashed?: boolean;
  anim?: boolean;
  delay?: number;
  arrowAt?: number;
  arrows?: boolean;
  opacity?: number;
}) {
  if (p.length < 2) return null;
  const d = `M${pts(p).replace(/ /g, " L")}`;
  return (
    <g opacity={opacity} className={anim ? "odb-ray-in" : undefined} style={anim ? { animationDelay: `${delay}s` } : undefined}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? "7 7" : undefined}
        pathLength={anim && !dashed ? 1 : undefined}
        className={anim && !dashed ? "odb-ray-draw" : undefined}
        style={anim && !dashed ? { animationDelay: `${delay}s` } : undefined}
      />
      {arrows &&
        !dashed &&
        p.slice(1).map((q, i) => {
          const a = p[i]!;
          if (len(sub(q, a)) < 26) return null;
          return <Arrowhead key={i} p={add(a, mul(sub(q, a), arrowAt))} d={sub(q, a)} color={color} size={width * 3.4} />;
        })}
    </g>
  );
}

/** Napis z ciemną obwódką – czytelny także na tle promieni. */
export function Label({
  x,
  y,
  children,
  color = F.text,
  size = 16,
  anchor = "middle",
  weight = 600,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={size}
      fontWeight={weight}
      fontFamily={FONT}
      textAnchor={anchor}
      dominantBaseline="middle"
      stroke={F.ink}
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
      style={{ pointerEvents: "none" }}
    >
      {children}
    </text>
  );
}

/** Płaskie lustro: błyszcząca strona (linia) i kreskowany tył po stronie `back` (wektor jednostkowy). */
export function Mirror({ a, b, back, glow = false }: { a: V; b: V; back: V; glow?: boolean }) {
  const t = unit(sub(b, a));
  const L = len(sub(b, a));
  const n = Math.max(2, Math.floor(L / 14));
  const hatch: string[] = [];
  for (let i = 0; i <= n; i++) {
    const p = add(a, mul(t, (i / n) * L));
    const q = add(add(p, mul(back, 11)), mul(t, -8));
    hatch.push(`M${p.x.toFixed(1)},${p.y.toFixed(1)} L${q.x.toFixed(1)},${q.y.toFixed(1)}`);
  }
  return (
    <g>
      <path d={hatch.join(" ")} stroke={F.dim} strokeWidth={1.4} />
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={glow ? F.accent : F.metal} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** Wspólne style animacji promieni (wbieganie raz po zmianie kroku; stoją przy ograniczeniu ruchu). */
export const RAY_CSS = `
  .odb-ray-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: odb-draw .55s ease-out forwards; }
  .odb-ray-in polygon { opacity: 0; animation: odb-fade .2s ease-out forwards; animation-delay: inherit; }
  @keyframes odb-draw { to { stroke-dashoffset: 0; } }
  @keyframes odb-fade { to { opacity: 1; } }
  .odb-still .odb-ray-draw { animation: none; stroke-dashoffset: 0; }
  .odb-still .odb-ray-in polygon { animation: none; opacity: 1; }
  @media (prefers-reduced-motion: reduce) {
    .odb-ray-draw { animation: none; stroke-dashoffset: 0; }
    .odb-ray-in polygon { animation: none; opacity: 1; }
  }
`;
