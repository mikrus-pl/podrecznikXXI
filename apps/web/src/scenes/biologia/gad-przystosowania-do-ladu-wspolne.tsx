/**
 * Wspólne rzeczy scen zespołu B6d (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/gad-przystosowania-do-ladu`, `biologia/ptak-przystosowania-do-lotu`, `biologia/ptak-dzioby-i-nogi`,
 * `biologia/ssak-cechy-i-konczyny`, `biologia/ssak-lozysko`.
 *
 * - `gladka` – miękka krzywa przez podane punkty (Catmull–Rom → Bézier); punkt z trzecią współrzędną 1 to ostry róg,
 * - `Z` – kolory znaczeniowe wspólne dla scen zespołu (to samo = ten sam kolor),
 * - `VB`, `FS` – plansza 600 × 560 i wielkości napisów (na telefonie 600 j. ≈ 330 px, więc 24 j. ≈ 13 px),
 * - `Napis`, `Karta`, `Strzalka`, `Kropla` – drobne elementy rysunku,
 * - `usePlynnie` – wartość, która po zmianie stanu płynnie dochodzi do celu i staje (bez pętli w spoczynku).
 * zespół: B6d
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { B, FONT } from "./svg-wspolne";

/** Punkt krzywej; trzecia współrzędna 1 = ostry róg (krzywa nie wygładza tego punktu). */
export type Pt = [number, number] | [number, number, 1];

const f1 = (v: number) => Math.round(v * 10) / 10;

/** Miękka krzywa przez punkty. `k` – „napięcie” (1 = zwykłe, mniej = bliżej łamanej). */
export function gladka(pts: readonly Pt[], zamknieta = false, k = 1): string {
  const n = pts.length;
  if (n < 2) return "";
  const p = (i: number): Pt => (zamknieta ? pts[((i % n) + n) % n]! : pts[Math.max(0, Math.min(n - 1, i))]!);
  let d = `M${f1(pts[0]![0])},${f1(pts[0]![1])}`;
  const m = zamknieta ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1 = p1[2] ? [p1[0], p1[1]] : [p1[0] + ((p2[0] - p0[0]) * k) / 6, p1[1] + ((p2[1] - p0[1]) * k) / 6];
    const c2 = p2[2] ? [p2[0], p2[1]] : [p2[0] - ((p3[0] - p1[0]) * k) / 6, p2[1] - ((p3[1] - p1[1]) * k) / 6];
    d += ` C${f1(c1[0]!)},${f1(c1[1]!)} ${f1(c2[0]!)},${f1(c2[1]!)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return zamknieta ? `${d} Z` : d;
}

/** Przesunięcie i skala listy punktów. */
export const przesun = (pts: readonly Pt[], dx: number, dy: number, s = 1): Pt[] =>
  pts.map((p) => (p[2] ? [p[0] * s + dx, p[1] * s + dy, 1] : [p[0] * s + dx, p[1] * s + dy]) as Pt);

/** Plansza prawie kwadratowa – tak wygląda płótno sceny i na telefonie, i obok panelu kroków. */
export const VB = { W: 600, H: 560 } as const;
export const FS = { big: 26, txt: 24, small: 22 } as const;

/** Kolory znaczeniowe – jedno znaczenie = jeden kolor we wszystkich scenach zespołu. */
export const Z = {
  akcent: B.accent, // to, o czym mowa w kroku
  linia: "#b9b6cc", // kontury
  ciemny: "#1e1c28", // oczy, pazury
  tlo: "#12111c",
  woda: B.cyan, // woda, płyn, śluz
  powietrze: "#a9bdf0", // powietrze, tlen
  pokarm: B.sun, // zapas pokarmu (żółtko), składniki odżywcze
  kosc: "#e3d8bf",
  koscCien: "#a99c7e",
  miesien: "#c9858f",
  krew: "#e0707f",
  gad: "#8f9a6a",
  gadCien: "#5f6a45",
  plaz: "#7fa06e",
  rog: "#c2ad77", // wytwory rogowe: łuski, pazury, dziób
  skora: "#c79a8a", // skóra na przekrojach
  skoraCien: "#8f6a62",
  tluszcz: "#e2c98a",
  ziemia: "#7d6f58",
} as const;

export function Napis({
  x,
  y,
  children,
  anchor = "start",
  color = B.text,
  size = FS.txt,
  weight = 400,
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  weight?: number;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

/** Ramka z nagłówkiem (np. „płaz” / „gad”). `mocna` – ramka w kolorze akcentu. */
export function Karta({ x, y, w, h, tytul, mocna = false, children }: { x: number; y: number; w: number; h: number; tytul?: string; mocna?: boolean; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={B.panel} stroke={mocna ? Z.akcent : B.line} strokeOpacity={mocna ? 0.55 : 1} strokeWidth={2} />
      {tytul && (
        <Napis x={x + 14} y={y + 30} weight={700} color={mocna ? B.text : B.muted}>
          {tytul}
        </Napis>
      )}
      {children}
    </g>
  );
}

/** Prosta strzałka (linia z grotem). `stop` – zamiast grotu poprzeczka (ruch zatrzymany). */
export function Strzalka({ x1, y1, x2, y2, color, w = 3.5, stop = false, dash }: { x1: number; y1: number; x2: number; y2: number; color: string; w?: number; stop?: boolean; dash?: string }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const g = 3 * w;
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={stop ? x2 : x2 - ux * g * 0.8} y2={stop ? y2 : y2 - uy * g * 0.8} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {stop ? (
        <line x1={x2 - uy * g} y1={y2 + ux * g} x2={x2 + uy * g} y2={y2 - ux * g} stroke={color} strokeWidth={w} strokeLinecap="round" />
      ) : (
        <path d={`M${f1(x2)},${f1(y2)} L${f1(x2 - ux * g * 1.5 - uy * g * 0.8)},${f1(y2 - uy * g * 1.5 + ux * g * 0.8)} L${f1(x2 - ux * g * 1.5 + uy * g * 0.8)},${f1(y2 - uy * g * 1.5 - ux * g * 0.8)} Z`} fill={color} />
      )}
    </g>
  );
}

/** Kropla (woda, pot, mleko). */
export function Kropla({ x, y, r = 6, color = Z.woda, opacity = 1 }: { x: number; y: number; r?: number; color?: string; opacity?: number }) {
  return <path d={`M${f1(x)},${f1(y - r * 1.5)} C${f1(x + r * 0.5)},${f1(y - r * 0.6)} ${f1(x + r)},${f1(y - r * 0.1)} ${f1(x + r)},${f1(y + r * 0.2)} A${r},${r} 0 1 1 ${f1(x - r)},${f1(y + r * 0.2)} C${f1(x - r)},${f1(y - r * 0.1)} ${f1(x - r * 0.5)},${f1(y - r * 0.6)} ${f1(x)},${f1(y - r * 1.5)} Z`} fill={color} opacity={opacity} pointerEvents="none" />;
}

/**
 * Płynne dojście do wartości `cel` w czasie `ms` (po zmianie stanu), potem animacja staje.
 * `ruch = false` (ograniczenie ruchu) – od razu wartość końcowa.
 */
export function usePlynnie(cel: number, ms: number, ruch: boolean) {
  const [v, setV] = useState(cel);
  const akt = useRef(cel);
  useEffect(() => {
    const od = akt.current;
    if (!ruch || od === cel) {
      akt.current = cel;
      setV(cel);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, now - t0) / ms);
      const e = p * p * (3 - 2 * p);
      akt.current = od + (cel - od) * e;
      setV(akt.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cel, ms, ruch]);
  return v;
}
