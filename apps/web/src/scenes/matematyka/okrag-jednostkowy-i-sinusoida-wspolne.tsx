/**
 * Wspólne narzędzia scen trygonometrii zespołu R3a (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * okrag-jednostkowy-i-sinusoida, wzory-sumy-katow, trojkat-sinusow-i-cosinusow. Bez three.js.
 *
 * - kadr sceny: na telefonie viewBox o stałej szerokości 380 i wysokości dobranej do płótna (układ pionowy),
 * - miara łukowa zapisana ułamkiem π (dla wielokrotności 15°) i wartości dokładne funkcji dla kątów z tabeli,
 * - „odwijanie” kąta przy przeciąganiu punktu po okręgu (kąty ujemne i większe od pełnego),
 * - ramka z rachunkiem (wiersze należące do elementów rysunku) i uchwyt do przeciągania.
 *
 * Kolory (te same we wszystkich scenach trygonometrii): P.y (fiolet) – sinus / współrzędna y, P.x (błękit) – cosinus /
 * współrzędna x, P.accent – kąt i to, na co patrzymy, P.warn – druga seria rozwiązań / pułapka, biel – promień, boki.
 */
import type { ReactNode } from "react";
import { SvgPart } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { RAD } from "./trygonometria-trojkata-wspolne";

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
export const wybor = <T extends string>(v: unknown, dozwolone: readonly T[], domyslna: T): T =>
  (dozwolone as readonly string[]).includes(String(v)) ? (String(v) as T) : domyslna;

/**
 * Kadr. Układ pionowy (`tel`) – na telefonie i wszędzie tam, gdzie płótno jest wąskie albo prawie kwadratowe
 * (np. obok panelu kroków): viewBox ma szerokość płótna (380–640) i wysokość dobraną do jego proporcji, żeby
 * rysunki sprzężone stały jeden pod drugim i wypełniały całą wysokość. Na szerokim płótnie: stała wysokość `Hd`
 * i szerokość 600–940 (rysunki obok siebie).
 */
export function useKadr(Hd = 460) {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const tel = size.w > 0 && size.h > 0 && (size.w < 520 || size.w / size.h < 1.3);
  const W = tel ? clamp(Math.round(size.w), 380, 640) : viewWidth(size, Hd, 600, 940);
  const H = tel ? clamp(Math.round((W * size.h) / size.w), 400, 700) : Hd;
  return { ref, W, H, tel };
}

const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** Miara łukowa jako ułamek π dla wielokrotności 15° (np. 150 → „5π/6”); dla innych kątów `null`. */
export function ulamekPi(deg: number): string | null {
  const n = deg / 15;
  if (Math.abs(n - Math.round(n)) > 1e-6) return null;
  let l = Math.round(n);
  let m = 12;
  if (l === 0) return "0";
  const g = nwd(l, m);
  l /= g;
  m /= g;
  const a = Math.abs(l);
  return `${l < 0 ? "−" : ""}${a === 1 ? "" : a}π${m === 1 ? "" : `/${m}`}`;
}

/** Miara łukowa do podpisu: ułamek π albo przybliżenie dziesiętne. */
export const radiany = (deg: number, d = 2) => ulamekPi(deg) ?? liczba(deg * RAD, d);

const SIN_T: Record<number, string> = { 0: "0", 30: "½", 45: "√2/2", 60: "√3/2", 90: "1" };
const TG_T: Record<number, string> = { 0: "0", 30: "√3/3", 45: "1", 60: "√3" };

/** Wartość dokładna funkcji dla kątów z tabeli (dowolna ćwiartka); `null` – brak w tabeli albo tg nie istnieje. */
export function dokladna(fn: "sin" | "cos" | "tg", deg: number): string | null {
  if (Math.abs(deg - Math.round(deg)) > 1e-6) return null;
  let d = ((Math.round(deg) % 360) + 360) % 360;
  if (fn === "tg") {
    const m = d % 180;
    const ref = m <= 90 ? m : 180 - m;
    const v = TG_T[ref];
    if (v === undefined) return null;
    return v === "0" ? "0" : (m > 90 ? "−" : "") + v;
  }
  if (fn === "cos") d = (d + 90) % 360;
  const ref = d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
  const v = SIN_T[ref];
  if (v === undefined) return null;
  return v === "0" ? "0" : (d > 180 ? "−" : "") + v;
}

/** Liczba z tabeli wartości (0, ±½, ±√2/2, ±√3/2, ±1) najbliższa `c` – gdy różnica jest mniejsza niż 0,004. */
export function zTabeli(c: number): { v: number; nazwa: string } | null {
  const T: [number, string][] = [
    [0, "0"],
    [0.5, "½"],
    [Math.SQRT1_2, "√2/2"],
    [Math.sqrt(3) / 2, "√3/2"],
    [1, "1"],
  ];
  for (const [v, n] of T) {
    if (Math.abs(Math.abs(c) - v) < 0.004) return { v: c < 0 ? -v : v, nazwa: v === 0 ? "0" : (c < 0 ? "−" : "") + n };
  }
  return null;
}

/** sin i cos w stopniach, z wyzerowaniem szumu numerycznego (sin 180° = 0, a nie 1,2e−16). */
export function sinCos(deg: number): [number, number] {
  let s = Math.sin(deg * RAD);
  let c = Math.cos(deg * RAD);
  if (Math.abs(s) < 1e-12) s = 0;
  if (Math.abs(c) < 1e-12) c = 0;
  return [s, c];
}

/**
 * Kąt po przeciągnięciu punktu: `raw` (0–360, z położenia wskaźnika) „odwinięty” tak, żeby był najbliżej bieżącego
 * kąta `cur` (dzięki temu da się przekręcić ramię poza 360° i poniżej 0°), w granicach [min, max]. Przyciąga do
 * wielokrotności 15°.
 */
export function odwin(raw: number, cur: number, min: number, max: number): number {
  let v = raw + 360 * Math.round((cur - raw) / 360);
  if (v > max) v = max - v > -90 ? max : v - 360;
  if (v < min) v = min - v < 90 ? min : v + 360;
  v = clamp(v, min, max);
  const k15 = Math.round(v / 15) * 15;
  return Math.abs(v - k15) < 3 ? clamp(k15, min, max) : Math.round(v);
}

/** Łuk kąta skierowanego od 0 do `deg` (także ujemnego i większego od 360°) – spirala o lekko rosnącym promieniu. */
export function spirala(cx: number, cy: number, r0: number, deg: number, skok = 5): string {
  if (Math.abs(deg) < 0.01) return "";
  const n = Math.max(2, Math.ceil(Math.abs(deg) / 4));
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = (deg * i) / n;
    const r = r0 + (skok * Math.abs(t)) / 360;
    d += `${i ? "L" : "M"}${(cx + r * Math.cos(t * RAD)).toFixed(2)},${(cy - r * Math.sin(t * RAD)).toFixed(2)}`;
  }
  return d;
}

export interface Wiersz {
  t: ReactNode;
  c?: string;
  /** element, do którego należy wiersz (fokus na nim nie przygasza tego wiersza) */
  part?: string;
  /** znacznik „Odkrywaj” przy wierszu */
  znacznik?: boolean;
}

/** Ramka z rachunkiem; wiersz może należeć do elementu rysunku (np. wiersz sinusa do „sinus”). */
export function Panel({ x, y, w, rows, fs, rowH }: { x: number; y: number; w: number; rows: Wiersz[]; fs: number; rowH: number }) {
  if (rows.length === 0) return null;
  const h = rows.length * rowH + 12;
  return (
    <g fontFamily={FONT}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={P.panel} stroke={P.faint} pointerEvents="none" />
      {rows.map((r, i) => {
        const yy = y + 6 + rowH * (i + 0.5);
        const txt = (
          <text x={x + 12} y={yy} dy="0.35em" fontSize={fs} fontWeight={600} fill={r.c ?? P.text} pointerEvents="none">
            {r.t}
          </text>
        );
        return r.part ? (
          <SvgPart key={i} id={r.part} anchor={r.znacznik ? [x + w - 20, yy] : undefined}>
            <rect x={x + 4} y={yy - rowH / 2} width={w - 8} height={rowH} fill="transparent" />
            {txt}
          </SvgPart>
        ) : (
          <g key={i}>{txt}</g>
        );
      })}
    </g>
  );
}

/** Wysokość ramki `Panel` o danej liczbie wierszy. */
export const wysPanelu = (n: number, rowH: number) => (n > 0 ? n * rowH + 12 : 0);

/** Uchwyt do przeciągania (duże pole dotyku, widoczna obwódka). `handlers` z `useDrag`. */
export function Uchwyt({
  x,
  y,
  handlers,
  aria,
  color = P.accent,
  r = 8,
}: {
  x: number;
  y: number;
  handlers: Record<string, unknown>;
  aria: string;
  color?: string;
  r?: number;
}) {
  return (
    <g {...handlers} aria-label={aria}>
      <circle cx={x} cy={y} r={24} fill="transparent" />
      <circle cx={x} cy={y} r={r + 6} fill={color} fillOpacity={0.2} stroke={color} strokeOpacity={0.6} strokeWidth={1.2} />
      <circle cx={x} cy={y} r={r} fill={color} stroke="#0b0a1c" strokeWidth={2} />
    </g>
  );
}

/** Osie układu i podziałka ±1 wokół okręgu o promieniu `R` pikseli (bez samego okręgu). */
export function Osie({ cx, cy, R, fs, zapas = 0.3 }: { cx: number; cy: number; R: number; fs: number; zapas?: number }) {
  const L = R * (1 + zapas);
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      <line x1={cx - L} y1={cy} x2={cx + L} y2={cy} stroke={P.faint} strokeWidth={1.4} />
      <line x1={cx} y1={cy + L} x2={cx} y2={cy - L} stroke={P.faint} strokeWidth={1.4} />
      <path d={`M${cx + L - 7},${cy - 4} L${cx + L},${cy} L${cx + L - 7},${cy + 4}`} fill="none" stroke={P.faint} strokeWidth={1.4} />
      <path d={`M${cx - 4},${cy - L + 7} L${cx},${cy - L} L${cx + 4},${cy - L + 7}`} fill="none" stroke={P.faint} strokeWidth={1.4} />
      <text x={cx + L - 2} y={cy - 8} textAnchor="end" fontSize={fs - 2} fill={P.dim} fontStyle="italic">
        x
      </text>
      <text x={cx + 9} y={cy - L + 9} fontSize={fs - 2} fill={P.dim} fontStyle="italic">
        y
      </text>
      {[
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].map(([ux, uy]) => (
        <g key={`${ux},${uy}`}>
          <line x1={cx + ux! * R - (uy ? 4 : 0)} y1={cy - uy! * R - (ux ? 4 : 0)} x2={cx + ux! * R + (uy ? 4 : 0)} y2={cy - uy! * R + (ux ? 4 : 0)} stroke={P.dim} strokeWidth={1.4} />
          <text
            x={cx + ux! * R + (ux ? ux * 5 : -8)}
            y={cy - uy! * R + (ux ? fs + 2 : uy! > 0 ? -5 : fs)}
            textAnchor={ux ? (ux > 0 ? "start" : "end") : "end"}
            fontSize={fs - 2}
            fill={P.dim}
          >
            {ux! + uy! > 0 ? "1" : "−1"}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Układ „koło + ramka”: na szerokim płótnie ramka z boku, na telefonie pod kołem. */
export function ukladZRamka(W: number, H: number, tel: boolean, headH: number, panelH: number) {
  if (tel) {
    const R = clamp(Math.min((W - 120) / 2, (H - headH - panelH - 62) / 2), 44, 120);
    return { R, cx: W / 2, cy: headH + 24 + R, px: 12, py: H - panelH - 8, pw: W - 24 };
  }
  const pw = clamp(W * 0.46, 290, 400);
  const availW = W - pw - 30;
  const R = clamp(Math.min((availW - 90) / 2, (H - headH - 76) / 2), 60, 170);
  return { R, cx: 16 + availW / 2, cy: headH + (H - headH) / 2 - 2, px: W - pw - 14, py: Math.max(headH + 4, headH + (H - headH - panelH) / 2 - 6), pw };
}

/** Nagłówek sceny: wynik (akcent) i wiersz objaśnienia. */
export function Naglowek({ l1, l2, fs, tel }: { l1: ReactNode; l2?: ReactNode; fs: number; tel: boolean }) {
  return (
    <g fontFamily={FONT} pointerEvents="none">
      <text x={14} y={tel ? 24 : 28} fontSize={fs + 3} fontWeight={700} fill={P.accent}>
        {l1}
      </text>
      {l2 !== undefined && (
        <text x={14} y={tel ? 45 : 52} fontSize={fs} fill={P.muted}>
          {l2}
        </text>
      )}
    </g>
  );
}
