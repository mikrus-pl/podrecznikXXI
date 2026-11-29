/**
 * Rysunki do sceny `biologia/rosliny-ladowe` (SVG, bez three.js – plik pomocniczy, nie scena):
 * `R` – kolory, `PedMchu`, `LiscPaproci` (cały pierzasty liść), `SpodLiscia` (odcinek liścia paproci od spodu
 * z zarodniami), `Luska` (łuska szyszki sosny z dwoma nagimi nasionami), `PrzekrojJablka` (owoc w poprzek),
 * `Podpis` (napis z kreską do wskazywanego miejsca).
 */
import type { ReactElement, ReactNode } from "react";
import { B, FONT } from "./svg-wspolne";

export const R = {
  zielen: "#5fae62",
  zielenCiemna: "#2f6b3c",
  zielenJasna: "#a9d596",
  drewno: "#b08a5a", // pień, kłącze, łuska szyszki
  drewnoCiemne: "#6f5334",
  zarodnik: "#d8a657", // zarodnie i zarodniki
  nasiono: "#5a3d24",
  skrzydelko: "#e9d9b5",
  woda: B.cyan,
  platek: B.pink,
  pylek: B.sun,
  owoc: "#e07a6a",
  miazsz: "#f3e7c4",
  chwytnik: "#c9b08a",
} as const;

type Pt = [number, number];

/** Napis z kreską prowadzącą do punktu `to`. */
export function Podpis({
  x,
  y,
  to,
  children,
  anchor = "start",
  size = 23,
  color = B.text,
}: {
  x: number;
  y: number;
  to?: Pt;
  children: string;
  anchor?: "start" | "middle" | "end";
  size?: number;
  color?: string;
}) {
  const w = children.length * size * 0.52;
  const mx = anchor === "start" ? x + w / 2 : anchor === "end" ? x - w / 2 : x;
  let from: Pt | null = null;
  if (to) {
    if (to[1] > y + 10) from = [mx, y + 8];
    else if (to[1] < y - size) from = [mx, y - size + 2];
    else from = to[0] > mx ? [mx + w / 2 + 6, y - size * 0.32] : [mx - w / 2 - 6, y - size * 0.32];
  }
  return (
    <g pointerEvents="none">
      {to && from && <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={B.muted} strokeWidth={1.5} />}
      {to && <circle cx={to[0]} cy={to[1]} r={3.5} fill={B.muted} />}
      <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontFamily={FONT}>
        {children}
      </text>
    </g>
  );
}

/** Pęd mchu: łodyżka z drobnymi listkami, chwytniki pod ziemią; opcjonalnie trzonek z zarodnią. */
export function PedMchu({ x, y0, h, s = 1, zarodnia = false }: { x: number; y0: number; h: number; s?: number; zarodnia?: boolean }) {
  const listki: ReactElement[] = [];
  const n = Math.floor(h / (11 * s));
  for (let i = 1; i <= n; i++) {
    const y = y0 - i * 11 * s;
    const L = 17 * s * (i > n - 2 ? 0.7 : 1);
    listki.push(<line key={`l${i}`} x1={x} y1={y} x2={x - L} y2={y - L * 0.7} stroke={R.zielen} strokeWidth={4.5 * s} strokeLinecap="round" />);
    listki.push(<line key={`r${i}`} x1={x} y1={y - 5 * s} x2={x + L} y2={y - 5 * s - L * 0.7} stroke={R.zielen} strokeWidth={4.5 * s} strokeLinecap="round" />);
  }
  const top = y0 - h;
  return (
    <g>
      {[-14, -6, 3, 12].map((d, i) => (
        <path key={i} d={`M${x},${y0} q${d * s * 0.3},${14 * s} ${d * s},${(26 + (i % 2) * 10) * s} t${d * s * 0.4},${12 * s}`} fill="none" stroke={R.chwytnik} strokeWidth={1.6 * s} strokeLinecap="round" />
      ))}
      <line x1={x} y1={y0} x2={x} y2={top} stroke={R.zielenCiemna} strokeWidth={5 * s} strokeLinecap="round" />
      {listki}
      {zarodnia && (
        <>
          <line x1={x} y1={top} x2={x} y2={top - 62 * s} stroke={R.drewno} strokeWidth={2.5 * s} />
          <ellipse cx={x} cy={top - 76 * s} rx={11 * s} ry={17 * s} fill={R.zarodnik} stroke={R.drewnoCiemne} strokeWidth={1.5} />
        </>
      )}
    </g>
  );
}

const bez = (a: Pt, c: Pt, b: Pt, u: number): Pt => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];

/** Punkty osi liścia paproci (krzywa od nasady a przez punkt kontrolny c do wierzchołka b). */
export function osLiscia(a: Pt, c: Pt, b: Pt, n = 20): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => bez(a, c, b, i / n));
}

/** Pierzasty liść paproci: oś i odcinki po obu stronach, coraz krótsze ku wierzchołkowi. */
export function LiscPaproci({ a, c, b, L = 36, n = 15 }: { a: Pt; c: Pt; b: Pt; L?: number; n?: number }) {
  const os = osLiscia(a, c, b);
  const piora: ReactElement[] = [];
  for (let i = 2; i <= n; i++) {
    const u = i / (n + 1);
    const p = bez(a, c, b, u);
    const q = bez(a, c, b, u + 0.01);
    const tl = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const tx = (q[0] - p[0]) / tl;
    const ty = (q[1] - p[1]) / tl;
    const len = L * (1.05 - u * 0.85) * Math.min(1, u * 5);
    for (const sgn of [-1, 1]) {
      const dx = -ty * sgn * 0.9 + tx * 0.42;
      const dy = tx * sgn * 0.9 + ty * 0.42;
      piora.push(<line key={`${i}${sgn}`} x1={p[0]} y1={p[1]} x2={p[0] + dx * len} y2={p[1] + dy * len} stroke={R.zielen} strokeWidth={7} strokeLinecap="round" />);
    }
  }
  return (
    <g>
      {piora}
      <polyline points={os.map((p) => p.join(",")).join(" ")} fill="none" stroke={R.zielenCiemna} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** Położenia skupień zarodni na odcinku liścia (środek cx, cy; skala s). */
export function zarodnieNaOdcinku(cx: number, cy: number, s: number): Pt[] {
  const out: Pt[] = [];
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const x = cx + i * 30 * s - Math.sign(i) * 8 * s;
    for (const sgn of [-1, 1]) {
      out.push([x - 6 * s, cy + sgn * 20 * s]);
      out.push([x + 6 * s, cy + sgn * 40 * s]);
    }
  }
  return out;
}

/** Odcinek liścia paproci widziany od spodu: oś, płaty i brązowe skupienia zarodni. */
export function SpodLiscia({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g>
      {[-3, -2, -1, 1, 2, 3].map((i) => {
        const x = cx + i * 30 * s - Math.sign(i) * 8 * s;
        return (
          <g key={i}>
            <ellipse cx={x} cy={cy - 32 * s} rx={13 * s} ry={34 * s} fill={R.zielen} fillOpacity={0.55} stroke={R.zielen} />
            <ellipse cx={x} cy={cy + 32 * s} rx={13 * s} ry={34 * s} fill={R.zielen} fillOpacity={0.55} stroke={R.zielen} />
          </g>
        );
      })}
      <line x1={cx - 100 * s} y1={cy} x2={cx + 100 * s} y2={cy} stroke={R.zielenCiemna} strokeWidth={5 * s} strokeLinecap="round" />
      {zarodnieNaOdcinku(cx, cy, s).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6 * s} fill={R.zarodnik} stroke={R.drewnoCiemne} strokeWidth={1} />
      ))}
    </g>
  );
}

/**
 * Łuska szyszki sosny widziana od góry (od strony osi szyszki): przy nasadzie leżą dwa nagie nasiona,
 * każde z błoniastym skrzydełkiem. Rysunek w układzie 0…240 × 0…340 (nasada na dole), przesuwany `x`, `y`, skalą `s`.
 */
export function Luska({ x, y, s = 1, zaznacz = false }: { x: number; y: number; s?: number; zaznacz?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M104,336 C70,230 8,140 12,58 Q120,6 228,58 C232,140 170,230 136,336 Z" fill={R.drewno} fillOpacity={0.5} stroke={R.drewno} strokeWidth={3} />
      <path d="M22,62 Q120,22 218,62" fill="none" stroke={R.drewnoCiemne} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {[0, 1].map((i) => {
        const m = i === 0 ? -1 : 1;
        return (
          <g key={i}>
            <ellipse cx={120 + m * 44} cy={170} rx={27} ry={86} transform={`rotate(${m * 9} ${120 + m * 44} 170)`} fill={R.skrzydelko} fillOpacity={0.45} stroke={R.skrzydelko} strokeWidth={1.5} />
            <ellipse cx={120 + m * 26} cy={266} rx={15} ry={22} transform={`rotate(${m * 12} ${120 + m * 26} 266)`} fill={R.nasiono} stroke={zaznacz ? B.accent : "#2b1c10"} strokeWidth={zaznacz ? 4 : 1.5} />
          </g>
        );
      })}
    </g>
  );
}

/** Położenia pięciu komór gniazda nasiennego (środek 0,0; kąt w stopniach). */
export const KOMORY = [0, 1, 2, 3, 4].map((k) => {
  const a = ((-90 + 72 * k) * Math.PI) / 180;
  return { x: 46 * Math.cos(a), y: 46 * Math.sin(a), kat: -90 + 72 * k + 90 };
});

/** Jabłko przekrojone w poprzek: skórka, owocnia (miąższ), gniazdo nasienne z pięcioma komorami i nasionami. Promień 165·s. */
export function PrzekrojJablka({ x, y, s = 1, zaznacz = false }: { x: number; y: number; s?: number; zaznacz?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={165} fill={R.miazsz} fillOpacity={0.22} stroke={R.owoc} strokeWidth={7} />
      <circle r={86} fill="none" stroke={R.miazsz} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="4 6" />
      {KOMORY.map((k, i) => (
        <g key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.kat})`}>
          <ellipse rx={19} ry={33} fill="#1b1826" fillOpacity={0.55} stroke={R.drewno} strokeWidth={2} />
          <ellipse cy={3} rx={8.5} ry={15} fill={R.nasiono} stroke={zaznacz ? B.accent : "#2b1c10"} strokeWidth={zaznacz ? 4 : 1.5} />
        </g>
      ))}
    </g>
  );
}

/** Ikona lupy (do nagłówka widoku „pod lupą”). */
export function Lupa({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={15} fill="rgba(255,255,255,0.05)" stroke={B.muted} strokeWidth={3.5} />
      <line x1={x + 11} y1={y + 11} x2={x + 24} y2={y + 24} stroke={B.muted} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

export function Wiersz({ x, y, children, size = 21, color = B.muted, weight = 400, anchor = "start" }: { x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}
