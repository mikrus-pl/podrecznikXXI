/**
 * Plik pomocniczy scen geometrycznych zespołu R2b (bez `.scene`, bez three.js):
 * `tales-ramiona-kata` i `srodkowe-i-dwusieczna-trojkata`.
 *
 * - wektory na płaszczyźnie (V = [x, y] w „centymetrach” rysunku, oś y w górę),
 * - `useKadr` – dopasowanie figury do prostokąta na ekranie z równymi jednostkami,
 * - `<Odcinek>` z podpisem długości po zewnętrznej stronie figury, `<Punkt>` z nazwą,
 * - `trojkatZBokow` – wierzchołki trójkąta o danych bokach (podstawa pozioma),
 * - `stosunekTxt` – „4 : 6 = 2/3”, `rowne` – porównanie stosunków,
 * - `<Uchwyt>` – kółko do przeciągania (poza elementami `parts`).
 */
import type { ReactNode } from "react";
import { FONT, P, liczba } from "./plansza";
import { ulamekLubPrzyblizenie } from "./parabola-z-parametrem-viete-wspolne";

export type V = [number, number];
export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: V, k: number): V => [a[0] * k, a[1] * k];
export const len = (a: V) => Math.hypot(a[0], a[1]);
export const lerp = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const dist = (a: V, b: V) => len(sub(a, b));
export const cross = (a: V, b: V) => a[0] * b[1] - a[1] * b[0];
export const TLO = "#0b0a17";

/** Czy odcinki pq i rs są równoległe (kąt między nimi poniżej ~0,05°). */
export function rownolegle(p: V, q: V, r: V, s: V): boolean {
  const u = sub(q, p);
  const w = sub(s, r);
  return Math.abs(cross(u, w)) < 1e-3 * len(u) * len(w);
}

/** Kąt między odcinkami pq i rs w stopniach (0–90). */
export function katMiedzy(p: V, q: V, r: V, s: V): number {
  const u = sub(q, p);
  const w = sub(s, r);
  const c = Math.abs(u[0] * w[0] + u[1] * w[1]) / (len(u) * len(w) || 1);
  return (Math.acos(Math.min(1, c)) * 180) / Math.PI;
}

/** Trójkąt o bokach: podstawa |PQ| = c (pozioma, P w (0, 0)), |PR| = b, |QR| = a; R nad podstawą. */
export function trojkatZBokow(a: number, b: number, c: number): { P: V; Q: V; R: V; ok: boolean } {
  const x = (b * b - a * a + c * c) / (2 * c);
  const y2 = b * b - x * x;
  return { P: [0, 0], Q: [c, 0], R: [x, Math.sqrt(Math.max(0, y2))], ok: y2 > 1e-9 && a + b > c && a + c > b && b + c > a };
}

/** Odwzorowanie figury (punkty `pts`) w prostokąt [L, R] × [T, B] z równymi jednostkami i marginesem `m` (px). */
export function kadr(pts: V[], L: number, R: number, T: number, B: number, m = 30) {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const s = Math.min((R - L - 2 * m) / Math.max(1e-6, x1 - x0), (B - T - 2 * m) / Math.max(1e-6, y1 - y0));
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const mx = (L + R) / 2;
  const my = (T + B) / 2;
  const toS = (p: V): V => [mx + (p[0] - cx) * s, my - (p[1] - cy) * s];
  const fromS = (q: { x: number; y: number }): V => [cx + (q.x - mx) / s, cy - (q.y - my) / s];
  return { s, toS, fromS };
}

/** Stosunek „4 : 6 = 2/3” (liczby po polsku, wynik jako ułamek, gdy się da). */
export function stosunekTxt(a: number, b: number): string {
  return `${liczba(a)} : ${liczba(b)} = ${ulamekLubPrzyblizenie(a / b)}`;
}
export const rowne = (r1: number, r2: number) => Math.abs(r1 - r2) < 1e-6;

/** Ścieżka wielokąta w pikselach. */
export const wielokat = (ps: V[]) => ps.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z";

/**
 * Odcinek p–q (współrzędne ekranowe) z opcjonalnym podpisem długości. Podpis stoi po tej stronie odcinka,
 * która jest dalej od punktu `od` (zwykle środek figury), w odległości `odst` px.
 */
export function Odcinek({
  p,
  q,
  kolor = P.text,
  grubosc = 3,
  podpis,
  od,
  fs = 15,
  odst = 15,
  kreska,
  przerywany,
  kolorPodpisu,
}: {
  p: V;
  q: V;
  kolor?: string;
  grubosc?: number;
  podpis?: string;
  od?: V;
  fs?: number;
  odst?: number;
  /** liczba kresek „równej długości” na środku odcinka */
  kreska?: number;
  przerywany?: boolean;
  kolorPodpisu?: string;
}) {
  const m: V = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const d = sub(q, p);
  const l = len(d) || 1;
  let n: V = [-d[1] / l, d[0] / l];
  if (od && dist(add(m, n), od) < dist(sub(m, n), od)) n = mul(n, -1);
  const t: V = [d[0] / l, d[1] / l];
  return (
    <g>
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={kolor} strokeWidth={grubosc} strokeLinecap="round" strokeDasharray={przerywany ? "7 6" : undefined} />
      {kreska
        ? Array.from({ length: kreska }, (_, i) => {
            const c = add(m, mul(t, (i - (kreska - 1) / 2) * 6));
            return <line key={i} x1={c[0] - n[0] * 7} y1={c[1] - n[1] * 7} x2={c[0] + n[0] * 7} y2={c[1] + n[1] * 7} stroke={kolor} strokeWidth={2.2} pointerEvents="none" />;
          })
        : null}
      {podpis && (
        <text
          x={m[0] + n[0] * (odst + fs * 0.35)}
          y={m[1] + n[1] * (odst + fs * 0.35) + fs * 0.35}
          textAnchor="middle"
          fontSize={fs}
          fontWeight={700}
          fill={kolorPodpisu ?? kolor}
          fontFamily={FONT}
          stroke={TLO}
          strokeWidth={4}
          paintOrder="stroke"
          pointerEvents="none"
        >
          {podpis}
        </text>
      )}
    </g>
  );
}

/** Punkt z nazwą (nazwa odsunięta od punktu `od`). */
export function Punkt({ p, nazwa, od, kolor = P.text, fs = 16, r = 5.5 }: { p: V; nazwa?: string; od?: V; kolor?: string; fs?: number; r?: number }) {
  let dir: V = [0, -1];
  if (od) {
    const d = sub(p, od);
    const l = len(d);
    if (l > 1e-6) dir = [d[0] / l, d[1] / l];
  }
  return (
    <g pointerEvents="none">
      <circle cx={p[0]} cy={p[1]} r={r} fill={kolor} stroke={TLO} strokeWidth={2} />
      {nazwa && (
        <text x={p[0] + dir[0] * (fs * 0.95)} y={p[1] + dir[1] * (fs * 0.95) + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={kolor} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
          {nazwa}
        </text>
      )}
    </g>
  );
}

/** Łuk kąta przy wierzchołku `w` między kierunkami do `a` i `b` (piksele); `n` łuków (oznaczenie równych kątów). */
export function LukKata({ w, a, b, r = 26, kolor = P.y, n = 1, wypelnij = false }: { w: V; a: V; b: V; r?: number; kolor?: string; n?: number; wypelnij?: boolean }) {
  const ua = sub(a, w);
  const ub = sub(b, w);
  const a0 = Math.atan2(ua[1], ua[0]);
  let a1 = Math.atan2(ub[1], ub[0]);
  let dA = a1 - a0;
  while (dA > Math.PI) dA -= 2 * Math.PI;
  while (dA < -Math.PI) dA += 2 * Math.PI;
  a1 = a0 + dA;
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const rr = r + i * 5;
    const N = 18;
    let d = "";
    for (let j = 0; j <= N; j++) {
      const t = a0 + (dA * j) / N;
      d += `${j ? "L" : "M"}${(w[0] + rr * Math.cos(t)).toFixed(1)},${(w[1] + rr * Math.sin(t)).toFixed(1)}`;
    }
    if (wypelnij && i === 0) out.push(<path key="f" d={`M${w[0]},${w[1]} ${d.replace("M", "L")} Z`} fill={kolor} fillOpacity={0.18} stroke="none" />);
    out.push(<path key={i} d={d} fill="none" stroke={kolor} strokeWidth={2.2} />);
  }
  return <g pointerEvents="none">{out}</g>;
}

/** Kółko do przeciągania (rysuj poza `SvgPart`, z obsługą z `useDragSvg`). */
export function Uchwyt({ p, kolor = P.accent, aria, handlers }: { p: V; kolor?: string; aria: string; handlers: object }) {
  return (
    <g {...handlers} role="slider" aria-label={aria}>
      <circle cx={p[0]} cy={p[1]} r={22} fill="transparent" />
      <circle cx={p[0]} cy={p[1]} r={11} fill={TLO} stroke={kolor} strokeWidth={3} pointerEvents="none" />
      <circle cx={p[0]} cy={p[1]} r={4} fill={kolor} pointerEvents="none" />
    </g>
  );
}

/** Wiersze panelu: szeroko z prawej, wąsko pod rysunkiem; czcionka zmniejsza się, gdy wiersz jest długi. */
export function Panel({ x, y, w, rowH, fs, rows }: { x: number; y: number; w: number; rowH: number; fs: number; rows: { t: string; c?: string; bold?: boolean }[] }) {
  return (
    <g pointerEvents="none">
      {rows.map((r, i) => (
        <text key={i} x={x} y={y + i * rowH} fontSize={Math.min(fs, w / Math.max(1, r.t.length * 0.56))} fontWeight={r.bold ? 700 : 600} fill={r.c ?? P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {r.t}
        </text>
      ))}
    </g>
  );
}
