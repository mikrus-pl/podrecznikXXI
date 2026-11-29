/**
 * Pomocnik sceny `przekroje-graniastoslupa-i-ostroslupa` (plik pomocniczy – bez `.scene`, więc nie jest sceną).
 * Bez three.js: bryły rysujemy w SVG własnym rzutem równoległym (obrót wokół osi pionowej + pochylenie kamery).
 *
 * - wektory i rzut (`rzut`, `kierunekWidza`), bryły wypukłe (`ostroslupK`, `graniastoslupK`, `analiza`),
 * - długości zapisane dokładnie (`dokladnie`: 13, 5√2, 4√3/3) i z przybliżeniem (`wart`),
 * - napisy SVG z indeksem dolnym (`Tekst`: "h_b" → h z małym b) i przycisk (`Guzik`).
 */
import type { ReactNode } from "react";
import { FONT, P, liczba } from "./plansza";

export type V3 = [number, number, number];
export type P2 = [number, number];
export const RAD = Math.PI / 180;

export const dodaj = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const odejmij = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const razy = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const skalarny = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const wektorowy = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dlugosc = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const jednostkowy = (a: V3): V3 => {
  const d = dlugosc(a) || 1;
  return [a[0] / d, a[1] / d, a[2] / d];
};
export const srodek = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
export const srednia = (pts: V3[]): V3 => razy(pts.reduce<V3>((s, p) => dodaj(s, p), [0, 0, 0]), 1 / Math.max(1, pts.length));

/** Kamera: `az` – obrót modelu wokół osi pionowej, `el` – wzniesienie kamery nad poziom (radiany). */
export interface Kamera {
  az: number;
  el: number;
}

/** Rzut równoległy: [x w prawo, y w dół, głębia w stronę widza] w jednostkach modelu. */
export function rzut(p: V3, k: Kamera): V3 {
  const ca = Math.cos(k.az);
  const sa = Math.sin(k.az);
  const ce = Math.cos(k.el);
  const se = Math.sin(k.el);
  const x = p[0] * ca + p[2] * sa;
  const z = -p[0] * sa + p[2] * ca;
  return [x, z * se - p[1] * ce, z * ce + p[1] * se];
}

/** Kierunek „do widza” we współrzędnych modelu (głębia punktu p to p · d). */
export function kierunekWidza(k: Kamera): V3 {
  return [-Math.sin(k.az) * Math.cos(k.el), Math.sin(k.el), Math.cos(k.az) * Math.cos(k.el)];
}

/** Światło: od widza, trochę z góry i z lewej (we współrzędnych modelu). */
export function swiatlo(k: Kamera): V3 {
  const d = kierunekWidza(k);
  const prawo: V3 = [Math.cos(k.az), 0, Math.sin(k.az)];
  return jednostkowy([d[0] - 0.55 * prawo[0], d[1] + 0.9, d[2] - 0.55 * prawo[2]]);
}

/* ───────────────────────── bryły wypukłe ───────────────────────── */

export interface Kawalek {
  pts: V3[];
  faces: number[][];
}

/** Wierzchołki n-kąta foremnego o boku `a` na wysokości `y`; bok 0 (A–B) leży z przodu, równolegle do osi x. */
export function podstawa(n: number, a: number, y = 0): V3[] {
  const R = a / (2 * Math.sin(Math.PI / n));
  return Array.from({ length: n }, (_, j) => {
    const t = -Math.PI / n + (2 * Math.PI * j) / n;
    return [R * Math.sin(t), y, R * Math.cos(t)] as V3;
  });
}

export function ostroslupK(base: V3[], apex: V3): Kawalek {
  const n = base.length;
  return {
    pts: [...base, apex],
    faces: [base.map((_, i) => i), ...base.map((_, i) => [i, (i + 1) % n, n])],
  };
}

export function graniastoslupK(dol: V3[], gora: V3[]): Kawalek {
  const n = dol.length;
  return {
    pts: [...dol, ...gora],
    faces: [dol.map((_, i) => i), gora.map((_, i) => n + i), ...dol.map((_, i) => [i, (i + 1) % n, n + ((i + 1) % n), n + i])],
  };
}

export const przesun = (k: Kawalek, v: V3): Kawalek => ({ pts: k.pts.map((p) => dodaj(p, v)), faces: k.faces });

/** Dla każdej ściany: normalna na zewnątrz i czy ściana jest zwrócona do widza. */
export function analiza(k: Kawalek, d: V3) {
  const c = srednia(k.pts);
  const normals = k.faces.map((f) => {
    const p0 = k.pts[f[0]!]!;
    let nrm = jednostkowy(wektorowy(odejmij(k.pts[f[1]!]!, p0), odejmij(k.pts[f[2]!]!, p0)));
    const fc = srednia(f.map((i) => k.pts[i]!));
    if (skalarny(nrm, odejmij(fc, c)) < 0) nrm = razy(nrm, -1);
    return nrm;
  });
  const front = normals.map((nrm) => skalarny(nrm, d) > 1e-6);
  const edges = new Map<string, { a: number; b: number; front: boolean }>();
  k.faces.forEach((f, fi) => {
    f.forEach((i, j) => {
      const q = f[(j + 1) % f.length]!;
      const key = i < q ? `${i}-${q}` : `${q}-${i}`;
      const e = edges.get(key);
      if (e) e.front = e.front || front[fi]!;
      else edges.set(key, { a: i, b: q, front: front[fi]! });
    });
  });
  return { centroid: c, normals, front, edges: [...edges.values()] };
}

/** Kolor #rrggbb przyciemniony współczynnikiem f (0–1). */
export function cien(hex: string, f: number): string {
  const v = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(Math.min(255, ((v >> s) & 255) * f));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

/* ───────────────────────── liczby ───────────────────────── */

const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : a);

export interface Zapis {
  txt: string;
  /** true – liczba „zwykła” (najwyżej dwie cyfry po przecinku), bez pierwiastka */
  prosta: boolean;
}

/** Długość zapisana dokładnie: 13, 2,5, 5√2, 4√3/3; gdy się nie da – przybliżenie do dwóch miejsc. */
export function dokladnie(v: number): Zapis {
  if (!Number.isFinite(v)) return { txt: "—", prosta: true };
  if (Math.abs(v * 100 - Math.round(v * 100)) < 1e-4) return { txt: liczba(v), prosta: true };
  const s = v * v * 36;
  const N = Math.round(s);
  if (N > 0 && Math.abs(s - N) < 0.03) {
    let m = 1;
    for (let i = Math.floor(Math.sqrt(N)); i > 1; i--)
      if (N % (i * i) === 0) {
        m = i;
        break;
      }
    const r = N / (m * m);
    const g = nwd(m, 6);
    const num = m / g;
    const den = 6 / g;
    if (r > 1) return { txt: `${num > 1 ? num : ""}√${r}${den > 1 ? `/${den}` : ""}`, prosta: false };
  }
  return { txt: `≈ ${liczba(v)}`, prosta: false };
}

/** Długość z przybliżeniem: „13”, „√194 ≈ 13,93”. */
export function wart(v: number): string {
  const d = dokladnie(v);
  return d.prosta || d.txt.startsWith("≈") ? d.txt : `${d.txt} ≈ ${liczba(v)}`;
}

/** Składnik równania Pitagorasa: „12²”, „(5√2)²”. */
export function kwadratZapis(v: number): string {
  const d = dokladnie(v);
  const t = d.txt.replace(/^≈ /, "");
  return d.prosta ? `${t}²` : `(${t})²`;
}

/** Wartość kwadratu (zaokrąglona do setnych – kwadraty długości z lekcji są „ładne”). */
export const kwadrat = (v: number) => liczba(v * v);

/* ───────────────────────── napisy i przycisk ───────────────────────── */

/** Zamienia „h_b”, „P_p” na tspany z indeksem dolnym. */
export function indeksy(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /_([a-zA-Z0-9])/g;
  let last = 0;
  let wraca = false;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    out.push(
      <tspan key={i++} dy={wraca ? "-0.28em" : undefined}>
        {s.slice(last, m.index)}
      </tspan>,
    );
    out.push(
      <tspan key={i++} dy="0.38em" fontSize="0.74em">
        {m[1]}
      </tspan>,
    );
    wraca = true;
    last = m.index + 2;
  }
  out.push(
    <tspan key={i++} dy={wraca ? "-0.28em" : undefined}>
      {s.slice(last) || "​"}
    </tspan>,
  );
  return out;
}

/** Przybliżona szerokość napisu (bez znaczników indeksu). */
export const szer = (s: string, size: number) => s.replace(/_/g, "").length * size * 0.56;

export function Tekst({
  x,
  y,
  children,
  size = 15,
  fill = P.text,
  anchor = "middle",
  weight = 600,
  halo = true,
  opacity = 1,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  halo?: boolean;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      dy="0.35em"
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      fillOpacity={opacity}
      fontFamily={FONT}
      stroke={halo ? "#0d0b22" : "none"}
      strokeWidth={halo ? 4 : 0}
      strokeLinejoin="round"
      paintOrder="stroke"
      pointerEvents="none"
    >
      {indeksy(children)}
    </text>
  );
}

export function Guzik({ x, y, w, label, onClick }: { x: number; y: number; w: number; label: string; onClick: () => void }) {
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeOpacity={0.75} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 20} dy="0.35em" textAnchor="middle" fontSize={15} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}
