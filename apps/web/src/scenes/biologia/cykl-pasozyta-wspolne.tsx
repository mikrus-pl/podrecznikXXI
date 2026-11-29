/**
 * Rysunki do sceny `biologia/cykl-pasozyta` (SVG, bez three.js – plik pomocniczy, nie scena).
 * Ikony są schematyczne i spokojne (bez realistycznych szczegółów): człowiek z zaznaczonym jelitem, krowa,
 * trawa, mięso, skóra nocą, ręka, pościel, usta, gleba, warzywa, woda, płuca, jaja.
 * Kolor stadiów pasożyta (jaja, wągry, larwy, dorosłe) – róż, jak drobnoustroje w `drogi-zakazenia`;
 * ochrona – akcent (limonka).
 */
import type { ReactElement } from "react";
import { B } from "./svg-wspolne";

export type Pt = [number, number];

export const CP = {
  pasozyt: B.pink,
  linia: "#b9b6cc",
  cialo: "rgba(255,255,255,0.07)",
  jelito: "#8e7d86",
  trawa: "#6fae6a",
  gleba: "#8a6a48",
  krowa: "#c9c3b4",
  mieso: "#b96a6e",
  woda: B.cyan,
  zatrzymane: "#7c7a95",
} as const;

/** Punkty krzywej Béziera drugiego stopnia (do strzałek i ruchu jaj). */
export function luk(a: Pt, c: Pt, b: Pt, n = 18): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]] as Pt;
  });
}

/** Punkt na łamanej w ułamku `f` jej długości. */
export function naLamanej(pts: Pt[], f: number): Pt {
  const d: number[] = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const L = d[d.length - 1]! * Math.min(1, Math.max(0, f));
  for (let i = 1; i < pts.length; i++) {
    if (d[i]! >= L) {
      const s = (L - d[i - 1]!) / (d[i]! - d[i - 1]! || 1);
      return [pts[i - 1]![0] + (pts[i]![0] - pts[i - 1]![0]) * s, pts[i - 1]![1] + (pts[i]![1] - pts[i - 1]![1]) * s];
    }
  }
  return pts[pts.length - 1]!;
}

/** Strzałka po łamanej (szara, z grotem). */
export function Strzalka({ pts, kolor = CP.linia }: { pts: Pt[]; kolor?: string }) {
  const a = pts[pts.length - 2]!;
  const b = pts[pts.length - 1]!;
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g pointerEvents="none">
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={kolor} strokeWidth={2.5} strokeDasharray="2 7" strokeLinecap="round" opacity={0.8} />
      <path d="M-11,-7 L2,0 L-11,7" transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`} fill="none" stroke={kolor} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Stadium pasożyta na drodze: jajo, wągier (pęcherzyk z główką) albo larwa. */
export function Stadium({ x, y, forma, zatrzymane = false }: { x: number; y: number; forma: "jajo" | "wagier" | "larwa"; zatrzymane?: boolean }) {
  const k = zatrzymane ? CP.zatrzymane : CP.pasozyt;
  if (forma === "wagier")
    return (
      <g pointerEvents="none">
        <circle cx={x} cy={y} r={8} fill={k} fillOpacity={0.25} stroke={k} strokeWidth={2.5} />
        <circle cx={x + 2} cy={y - 1} r={2.6} fill={k} />
      </g>
    );
  if (forma === "larwa") return <path d={`M${x - 9},${y + 3} q4,-8 9,-2 q5,6 9,-2`} fill="none" stroke={k} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />;
  return <ellipse cx={x} cy={y} rx={7.5} ry={5.5} fill={k} stroke="#1b1a24" strokeWidth={1.5} pointerEvents="none" />;
}

/** Człowiek z zaznaczonym jelitem (cienkim albo grubym) i schematycznym pasożytem w środku. */
export function Czlowiek({ x, y, jelito, pasozyt }: { x: number; y: number; jelito: "cienkie" | "grube"; pasozyt: "tasiemiec" | "owsik" | "glista" }) {
  const p = CP.pasozyt;
  let robak: ReactElement;
  if (pasozyt === "tasiemiec")
    robak = (
      <g>
        <path d={`M${x - 14},${y + 2} q8,-8 14,0 t14,0 q6,8 0,16 t-14,6`} fill="none" stroke={p} strokeWidth={4} strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={x - 10 + i * 7} y1={y - 3} x2={x - 10 + i * 7} y2={y + 5} stroke="#1b1a24" strokeWidth={1.2} />
        ))}
      </g>
    );
  else if (pasozyt === "owsik")
    robak = (
      <g>
        {[
          [x - 12, y + 26],
          [x + 8, y + 30],
          [x + 14, y + 4],
        ].map(([a, b], i) => (
          <path key={i} d={`M${a},${b} q3,-4 6,0`} fill="none" stroke={p} strokeWidth={2.5} strokeLinecap="round" />
        ))}
      </g>
    );
  else
    robak = (
      <g>
        <path d={`M${x - 14},${y - 2} q10,-10 22,-2 q8,8 -2,18`} fill="none" stroke={p} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${x - 10},${y + 22} q12,6 22,-4`} fill="none" stroke={p} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y - 42} r={15} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <rect x={x - 26} y={y - 24} width={52} height={70} rx={20} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      {jelito === "cienkie" ? (
        <path d={`M${x - 16},${y - 6} q8,-8 16,0 t16,0 M${x - 16},${y + 10} q8,-8 16,0 t16,0 M${x - 16},${y + 26} q8,-8 16,0 t16,0`} fill="none" stroke={CP.jelito} strokeWidth={5} strokeLinecap="round" />
      ) : (
        <path d={`M${x - 16},${y + 36} L${x - 16},${y - 8} L${x + 16},${y - 8} L${x + 16},${y + 36}`} fill="none" stroke={CP.jelito} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {robak}
    </g>
  );
}

export function Czlony({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`rotate(${-14 + i * 14} ${x - 30 + i * 30} ${y})`}>
          <rect x={x - 42 + i * 30} y={y - 12} width={24} height={24} rx={5} fill={CP.cialo} stroke={CP.pasozyt} strokeWidth={2.5} />
          {(
            [
              [-6, -4],
              [4, -5],
              [-3, 5],
              [6, 4],
            ] as Pt[]
          ).map(([dx, dy], j) => (
            <circle key={j} cx={x - 30 + i * 30 + dx} cy={y + dy} r={2.4} fill={CP.pasozyt} />
          ))}
        </g>
      ))}
    </g>
  );
}

export function Trawa({ x, y, jaja = true }: { x: number; y: number; jaja?: boolean }) {
  return (
    <g pointerEvents="none">
      <line x1={x - 60} x2={x + 60} y1={y + 20} y2={y + 20} stroke={CP.gleba} strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 13 }, (_, i) => {
        const bx = x - 54 + i * 9;
        const h = 22 + ((i * 7) % 5) * 5;
        return <path key={i} d={`M${bx},${y + 19} q${i % 2 ? 5 : -5},${-h / 2} ${i % 2 ? 2 : -2},${-h}`} fill="none" stroke={CP.trawa} strokeWidth={3} strokeLinecap="round" />;
      })}
      {jaja &&
        [
          [x - 30, y + 2],
          [x + 6, y - 6],
          [x + 34, y + 6],
        ].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={5} ry={4} fill={CP.pasozyt} />)}
    </g>
  );
}

export function Krowa({ x, y, wagry = true }: { x: number; y: number; wagry?: boolean }) {
  return (
    <g pointerEvents="none">
      {[-38, -20, 22, 40].map((d) => (
        <line key={d} x1={x + d} x2={x + d} y1={y + 10} y2={y + 38} stroke={CP.krowa} strokeWidth={7} strokeLinecap="round" />
      ))}
      <rect x={x - 50} y={y - 24} width={100} height={42} rx={18} fill={CP.krowa} fillOpacity={0.85} />
      <ellipse cx={x - 8} cy={y - 8} rx={14} ry={9} fill="#5e5a52" opacity={0.6} />
      <ellipse cx={x + 28} cy={y + 2} rx={10} ry={7} fill="#5e5a52" opacity={0.6} />
      <path d={`M${x - 46},${y - 18} L${x - 68},${y - 26} Q${x - 80},${y - 10} ${x - 70},${y + 4} L${x - 48},${y}`} fill={CP.krowa} />
      <path d={`M${x - 66},${y - 26} q-4,-10 4,-14 M${x - 58},${y - 24} q2,-10 10,-10`} fill="none" stroke="#e8e2d2" strokeWidth={3} strokeLinecap="round" />
      <circle cx={x - 66} cy={y - 14} r={2.4} fill="#1b1a24" />
      <path d={`M${x + 50},${y - 16} q14,6 8,28`} fill="none" stroke={CP.krowa} strokeWidth={3} />
      {/* „okienko” w mięsień uda z wągrami (powiększone) */}
      {wagry && (
        <g>
          <circle cx={x + 30} cy={y - 34} r={20} fill="#3a2a2e" stroke={CP.linia} strokeWidth={1.5} />
          <line x1={x + 22} y1={y - 16} x2={x + 26} y2={y - 6} stroke={CP.linia} strokeWidth={1.5} />
          {(
            [
              [x + 22, y - 38],
              [x + 36, y - 40],
              [x + 30, y - 26],
            ] as Pt[]
          ).map(([a, b], i) => (
            <g key={i}>
              <circle cx={a} cy={b} r={5} fill="none" stroke={CP.pasozyt} strokeWidth={2} />
              <circle cx={a + 1} cy={b} r={1.6} fill={CP.pasozyt} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

export function Mieso({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 38},${y + 4} Q${x - 40},${y - 22} ${x - 6},${y - 22} Q${x + 30},${y - 26} ${x + 38},${y - 4} Q${x + 42},${y + 20} ${x + 6},${y + 20} Q${x - 34},${y + 24} ${x - 38},${y + 4} Z`} fill={CP.mieso} fillOpacity={0.8} stroke={CP.linia} strokeWidth={1.5} />
      <path d={`M${x - 26},${y - 8} q22,-8 48,4`} fill="none" stroke="#efe1d4" strokeWidth={3} opacity={0.6} />
      {(
        [
          [x - 14, y + 4],
          [x + 12, y - 8],
          [x + 18, y + 10],
        ] as Pt[]
      ).map(([a, b], i) => (
        <g key={i}>
          <circle cx={a} cy={b} r={5} fill="none" stroke={CP.pasozyt} strokeWidth={2} />
          <circle cx={a + 1} cy={b} r={1.6} fill={CP.pasozyt} />
        </g>
      ))}
    </g>
  );
}

export function SkoraNoca({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x + 18},${y - 34} a16,16 0 1 0 12,26 a12,12 0 1 1 -12,-26 Z`} fill={B.sun} opacity={0.75} />
      <path d={`M${x - 44},${y + 16} Q${x},${y - 4} ${x + 44},${y + 16}`} fill="none" stroke={CP.linia} strokeWidth={10} strokeLinecap="round" opacity={0.5} />
      {[
        [x - 22, y + 2],
        [x - 6, y - 2],
        [x + 10, y],
        [x + 24, y + 6],
        [x + 2, y + 8],
      ].map(([a, b], i) => (
        <ellipse key={i} cx={a} cy={b} rx={4} ry={3} fill={CP.pasozyt} />
      ))}
    </g>
  );
}

export function Reka({ x, y, jaja = true }: { x: number; y: number; jaja?: boolean }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 16},${y + 24} L${x - 18},${y - 2} Q${x - 30},${y - 10} ${x - 26},${y - 16} Q${x - 20},${y - 18} ${x - 12},${y - 8} L${x - 12},${y - 24} Q${x - 12},${y - 30} ${x - 6},${y - 30} Q${x - 1},${y - 30} ${x - 1},${y - 24} L${x},${y - 28} Q${x + 1},${y - 33} ${x + 6},${y - 32} Q${x + 10},${y - 31} ${x + 10},${y - 26} L${x + 11},${y - 22} Q${x + 13},${y - 26} ${x + 17},${y - 24} Q${x + 21},${y - 22} ${x + 20},${y - 16} L${x + 18},${y + 24} Z`}
        fill={CP.cialo}
        stroke={CP.linia}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {jaja &&
        [
          [x - 6, y - 24],
          [x + 6, y - 26],
          [x + 2, y + 4],
        ].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={3.6} ry={2.8} fill={CP.pasozyt} />)}
    </g>
  );
}

export function Posciel({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 46} y={y - 10} width={92} height={30} rx={6} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <rect x={x - 42} y={y - 26} width={34} height={18} rx={8} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <path d={`M${x - 4},${y - 10} L${x + 46},${y - 10}`} stroke={CP.linia} strokeWidth={2} />
      {[
        [x + 8, y + 2],
        [x + 24, y + 6],
        [x - 24, y - 18],
        [x + 34, y - 2],
      ].map(([a, b], i) => (
        <ellipse key={i} cx={a} cy={b} rx={3.6} ry={2.8} fill={CP.pasozyt} />
      ))}
    </g>
  );
}

export function Usta({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={26} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <circle cx={x - 9} cy={y - 7} r={2.6} fill={CP.linia} />
      <circle cx={x + 9} cy={y - 7} r={2.6} fill={CP.linia} />
      <ellipse cx={x} cy={y + 10} rx={8} ry={5} fill="#1b1a24" stroke={CP.linia} strokeWidth={2} />
    </g>
  );
}

export function Gleba({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 62} y={y - 12} width={124} height={34} rx={8} fill={CP.gleba} fillOpacity={0.55} />
      <path d={`M${x - 62},${y - 12} L${x + 62},${y - 12}`} stroke={CP.trawa} strokeWidth={3} />
      {[
        [x - 40, y + 2],
        [x - 14, y + 10],
        [x + 10, y],
        [x + 36, y + 8],
      ].map(([a, b], i) => (
        <ellipse key={i} cx={a} cy={b} rx={5.5} ry={4} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1} />
      ))}
    </g>
  );
}

export function Warzywa({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 20},${y - 8} L${x + 2},${y - 14} L${x - 22},${y + 18} Z`} fill="#d48a4e" fillOpacity={0.85} />
      <path d={`M${x + 1},${y - 14} l8,-8 M${x + 1},${y - 14} l10,-2`} stroke={CP.trawa} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${x + 10},${y - 4} Q${x + 24},${y - 10} ${x + 26},${y + 4} Q${x + 24},${y + 18} ${x + 14},${y + 18} Q${x + 6},${y + 10} ${x + 10},${y - 4} Z`} fill="#c95c66" fillOpacity={0.85} />
      <path d={`M${x + 10},${y - 4} l4,-6 l4,6`} fill={CP.trawa} />
      <ellipse cx={x - 12} cy={y + 2} rx={3.4} ry={2.6} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1} />
      <ellipse cx={x + 18} cy={y + 8} rx={3.4} ry={2.6} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1} />
    </g>
  );
}

export function Woda({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 16},${y - 20} L${x + 16},${y - 20} L${x + 12},${y + 20} L${x - 12},${y + 20} Z`} fill="none" stroke={CP.linia} strokeWidth={2} />
      <path d={`M${x - 14},${y - 6} L${x + 14},${y - 6} L${x + 12},${y + 20} L${x - 12},${y + 20} Z`} fill={CP.woda} fillOpacity={0.35} />
      <ellipse cx={x - 3} cy={y + 6} rx={3.4} ry={2.6} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1} />
      <ellipse cx={x + 5} cy={y + 13} rx={3.4} ry={2.6} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1} />
    </g>
  );
}

export function Pluca({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y - 30} x2={x} y2={y - 8} stroke={CP.linia} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x - 4},${y - 10} Q${x - 30},${y - 22} ${x - 30},${y + 6} Q${x - 30},${y + 26} ${x - 6},${y + 22} Z`} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <path d={`M${x + 4},${y - 10} Q${x + 30},${y - 22} ${x + 30},${y + 6} Q${x + 30},${y + 26} ${x + 6},${y + 22} Z`} fill={CP.cialo} stroke={CP.linia} strokeWidth={2} />
      <path d={`M${x - 20},${y + 4} q4,-6 8,-1 q4,5 8,-1`} fill="none" stroke={CP.pasozyt} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
}

export function JajaKupka({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      {[
        [x - 16, y + 6],
        [x, y - 4],
        [x + 16, y + 6],
        [x - 6, y + 14],
        [x + 8, y + 16],
      ].map(([a, b], i) => (
        <ellipse key={i} cx={a} cy={b} rx={8} ry={6} fill={CP.pasozyt} stroke="#1b1a24" strokeWidth={1.5} />
      ))}
    </g>
  );
}
