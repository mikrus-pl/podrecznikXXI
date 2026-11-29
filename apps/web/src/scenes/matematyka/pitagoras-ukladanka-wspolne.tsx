/**
 * Wspólne elementy scen o twierdzeniu Pitagorasa i trójkątach szczególnych (plik pomocniczy – nie scena, bez three.js).
 *
 * - kolory boków: przyprostokątna a – niebieska, przyprostokątna b – fioletowa, przeciwprostokątna c – akcent,
 * - drobna geometria (dopasowanie rysunku do pola, kwadrat na boku, znaczek kąta prostego, łuk kąta),
 * - `RysunekModelu`: „ukryty trójkąt prostokątny” w figurze albo w sytuacji z życia (drabina, dach, ekran) –
 *   kontekst, trójkąt, podpisy boków i rachunek w trzech wierszach; modele budują funkcje `model…`.
 */
import type { ReactNode } from "react";
import { SvgPart } from "../kit";
import { FONT, P, liczba } from "./plansza";

export const KP = { a: P.x, b: P.y, c: P.accent } as const;

export interface Pt {
  x: number;
  y: number;
}

export const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const calk = (v: number) => Math.abs(v - Math.round(v)) < 1e-6;
/** Liczba w nawiasie, gdy ujemna (do rachunków typu 4 − (−2)). */
export const wNawiasie = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

/** „√64 = 8” albo „√20 ≈ 4,47” – równość tylko wtedy, gdy wynik ma najwyżej dwie cyfry po przecinku. */
export function pierw(v: number): string {
  const r = Math.sqrt(v);
  const dokladny = Math.abs(r * 100 - Math.round(r * 100)) < 1e-7;
  return `√${liczba(v)} ${dokladny ? "=" : "≈"} ${liczba(r)}`;
}
/** Sama wartość pierwiastka ze znakiem „=” albo „≈”. */
export function wartoscPierw(v: number): string {
  const r = Math.sqrt(v);
  const dokladny = Math.abs(r * 100 - Math.round(r * 100)) < 1e-7;
  return `${dokladny ? "=" : "≈"} ${liczba(r)}`;
}

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Dopasowuje punkty modelu (oś y w górę) do prostokąta na ekranie; zwraca skalę i odwzorowanie. */
export function dopasuj(pts: Pt[], box: Box, maxU = Infinity) {
  let minx = Infinity;
  let maxx = -Infinity;
  let miny = Infinity;
  let maxy = -Infinity;
  for (const p of pts) {
    minx = Math.min(minx, p.x);
    maxx = Math.max(maxx, p.x);
    miny = Math.min(miny, p.y);
    maxy = Math.max(maxy, p.y);
  }
  const w = Math.max(maxx - minx, 1e-6);
  const h = Math.max(maxy - miny, 1e-6);
  const u = Math.min((box.x1 - box.x0) / w, (box.y1 - box.y0) / h, maxU);
  const cx = (box.x0 + box.x1) / 2;
  const cy = (box.y0 + box.y1) / 2;
  const mx = (minx + maxx) / 2;
  const my = (miny + maxy) / 2;
  return { u, m: (p: Pt): Pt => ({ x: cx + (p.x - mx) * u, y: cy - (p.y - my) * u }) };
}

/** Kwadrat zbudowany na odcinku PQ po stronie przeciwnej niż punkt `od`. */
export function kwadratNa(p: Pt, q: Pt, od: Pt): [Pt, Pt, Pt, Pt] {
  let n = { x: -(q.y - p.y), y: q.x - p.x };
  if (n.x * (od.x - p.x) + n.y * (od.y - p.y) > 0) n = { x: -n.x, y: -n.y };
  return [p, q, { x: q.x + n.x, y: q.y + n.y }, { x: p.x + n.x, y: p.y + n.y }];
}

export const sciezka = (pts: Pt[], zamknij = true) =>
  pts.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + (zamknij ? " Z" : "");

export const srodek = (pts: Pt[]): Pt => ({
  x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
  y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
});

const jedn = (a: Pt, b: Pt): Pt => {
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / l, y: (b.y - a.y) / l };
};

/** Znaczek kąta prostego w wierzchołku v (współrzędne ekranu), ramiona w stronę p i q. */
export function KatProsty({ v, p, q, r = 13, kolor = P.text }: { v: Pt; p: Pt; q: Pt; r?: number; kolor?: string }) {
  const e1 = jedn(v, p);
  const e2 = jedn(v, q);
  const d = `M ${v.x + e1.x * r} ${v.y + e1.y * r} L ${v.x + (e1.x + e2.x) * r} ${v.y + (e1.y + e2.y) * r} L ${v.x + e2.x * r} ${v.y + e2.y * r}`;
  return (
    <g pointerEvents="none">
      <path d={d} fill="none" stroke={kolor} strokeWidth={1.8} />
      <circle cx={v.x + (e1.x + e2.x) * r * 0.5} cy={v.y + (e1.y + e2.y) * r * 0.5} r={1.8} fill={kolor} />
    </g>
  );
}

/** Łuk kąta w wierzchołku v między ramionami do p i q (krótszy łuk) z opcjonalnym podpisem. */
export function LukKata({ v, p, q, r = 22, kolor = P.text, tekst, fs = 14, odsun = 16 }: { v: Pt; p: Pt; q: Pt; r?: number; kolor?: string; tekst?: string; fs?: number; odsun?: number }) {
  const e1 = jedn(v, p);
  const e2 = jedn(v, q);
  const cross = e1.x * e2.y - e1.y * e2.x;
  const b = jedn({ x: 0, y: 0 }, { x: e1.x + e2.x, y: e1.y + e2.y });
  return (
    <g pointerEvents="none">
      <path
        d={`M ${v.x + e1.x * r} ${v.y + e1.y * r} A ${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${v.x + e2.x * r} ${v.y + e2.y * r}`}
        fill="none"
        stroke={kolor}
        strokeWidth={1.8}
      />
      {tekst && (
        <text x={v.x + b.x * (r + odsun)} y={v.y + b.y * (r + odsun)} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={600} fill={kolor} fontFamily={FONT}>
          {tekst}
        </text>
      )}
    </g>
  );
}

/** Podpis boku: obok środka odcinka, odsunięty prostopadle (strona = +1 / −1 względem kierunku a→b na ekranie). */
export function PodpisBoku({ a, b, tekst, kolor, strona = 1, fs = 15, odsun = 0 }: { a: Pt; b: Pt; tekst: string; kolor: string; strona?: number; fs?: number; odsun?: number }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = Math.hypot(dx, dy) || 1;
  // napis jest szeroki, nie wysoki – przy boku pionowym odsuwamy go mocniej
  const off = 13 + (tekst.length * fs * 0.27) * Math.abs(dy / l) + odsun;
  return (
    <text
      x={(a.x + b.x) / 2 + (-dy / l) * off * strona}
      y={(a.y + b.y) / 2 + (dx / l) * off * strona}
      textAnchor="middle"
      dy="0.35em"
      fontSize={fs}
      fontWeight={700}
      fill={kolor}
      fontFamily={FONT}
      pointerEvents="none"
      stroke="rgba(10,9,26,0.85)"
      strokeWidth={3}
      paintOrder="stroke"
    >
      {tekst}
    </text>
  );
}

/** Wiersze rachunku pod rysunkiem; ostatni wiersz (wniosek) w kolorze akcentu. */
export function Wiersze({ wiersze, x, y, fs, krok = 24, kolory }: { wiersze: string[]; x: number; y: number; fs: number; krok?: number; kolory?: (string | undefined)[] }) {
  return (
    <g fontFamily={FONT} pointerEvents="none">
      {wiersze.map((w, i) => (
        <text key={i} x={x} y={y + i * krok} textAnchor="middle" fontSize={fs} fontWeight={i === wiersze.length - 1 ? 700 : 500} fill={kolory?.[i] ?? (i === wiersze.length - 1 ? P.accent : P.text)}>
          {w}
        </text>
      ))}
    </g>
  );
}

/* ───────────────────────── modele: ukryty trójkąt prostokątny ───────────────────────── */

export interface Ksztalt {
  pts: Pt[];
  zamkniety?: boolean;
  kolor?: string;
  grubosc?: number;
  kreski?: boolean;
  wypelnienie?: string;
  /** linia pomocnicza (wysokość, przekątna) – pojawia się od pokaz ≥ 1 */
  pomocnicza?: boolean;
}
export interface Bok {
  a: Pt;
  b: Pt;
  rola: "a" | "b" | "c";
  tekst: string;
  /** napis, dopóki wynik jest zakryty (pokaz < 2), np. „h = ?” */
  ukryty?: string;
  strona: number;
  odsun?: number;
  /** od którego etapu `pokaz` widać podpis (domyślnie 0) */
  od?: number;
}
export interface Napis {
  p: Pt;
  tekst: string;
  kolor?: string;
  dx?: number;
  dy?: number;
}
export interface Model {
  ksztalty: Ksztalt[];
  /** trójkąt prostokątny: [wierzchołek kąta prostego, koniec przyprostokątnej a, koniec przyprostokątnej b] */
  tr: [Pt, Pt, Pt];
  boki: Bok[];
  napisy?: Napis[];
  rachunek: string[];
  wniosek?: string;
  blad?: string;
  aria: string;
  /** dodatkowe punkty do kadru (żeby rysunek nie skakał przy suwaku) */
  kadr?: Pt[];
}

const m2 = (v: number) => liczba(v * v);

/** Drabina długości L oparta o ścianę, dół odsunięty o d. */
export function modelDrabina(L: number, d: number): Model {
  const ok = d < L - 1e-9 && d > 0;
  const h = ok ? Math.sqrt(L * L - d * d) : 0;
  const szczeble: Ksztalt[] = [];
  if (ok) {
    const ex = -d / L;
    const ey = h / L;
    for (let s = 0.5; s < L - 0.2; s += 0.5) {
      const px = d + ex * s;
      const py = ey * s;
      szczeble.push({ pts: [{ x: px - ey * 0.16, y: py + ex * 0.16 }, { x: px + ey * 0.16, y: py - ex * 0.16 }], kolor: P.accent, grubosc: 2 });
    }
  }
  return {
    ksztalty: [
      { pts: [{ x: -0.3, y: 0 }, { x: 0, y: 0 }, { x: 0, y: L + 0.3 }, { x: -0.3, y: L + 0.3 }], zamkniety: true, kolor: P.faint, wypelnienie: "rgba(242,241,248,0.12)" },
      { pts: [{ x: -0.3, y: 0 }, { x: L + 0.2, y: 0 }], kolor: P.line, grubosc: 2.5 },
      ...szczeble,
    ],
    tr: [{ x: 0, y: 0 }, { x: d, y: 0 }, { x: 0, y: h }],
    boki: [
      { a: { x: 0, y: 0 }, b: { x: d, y: 0 }, rola: "a", tekst: `${liczba(d)} m`, strona: 1 },
      { a: { x: 0, y: h }, b: { x: 0, y: 0 }, rola: "b", tekst: `h ${wartoscPierw(L * L - d * d)} m`, ukryty: "h = ?", strona: 1, odsun: 10 },
      { a: { x: d, y: 0 }, b: { x: 0, y: h }, rola: "c", tekst: `drabina ${liczba(L)} m`, strona: 1, odsun: 8 },
    ],
    rachunek: [`h² = ${liczba(L)}² − ${liczba(d)}²`, `h² = ${m2(L)} − ${m2(d)} = ${liczba(L * L - d * d)}`],
    wniosek: `h = ${pierw(L * L - d * d)} m`,
    blad: ok ? undefined : "Drabina nie sięga do ściany – dół stoi za daleko.",
    aria: `Drabina ${liczba(L)} m, dół ${liczba(d)} m od ściany`,
    kadr: [{ x: -2.6, y: 0 }, { x: L + 0.2, y: L + 0.3 }],
  };
}

/** Dach dwuspadowy: dom szerokości s, kalenica na wysokości w ponad strop; krokiew = przeciwprostokątna. */
export function modelDach(s: number, w: number): Model {
  const pol = s / 2;
  const k2 = pol * pol + w * w;
  const dom = Math.min(3, s * 0.3);
  return {
    ksztalty: [
      { pts: [{ x: 0, y: 0 }, { x: 0, y: -dom }, { x: s, y: -dom }, { x: s, y: 0 }], kolor: P.faint, grubosc: 2 },
      { pts: [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: pol, y: w }], zamkniety: true, kolor: P.line, grubosc: 2.5, wypelnienie: "rgba(242,241,248,0.05)" },
      { pts: [{ x: pol, y: 0 }, { x: pol, y: w }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
    ],
    tr: [{ x: pol, y: 0 }, { x: s, y: 0 }, { x: pol, y: w }],
    boki: [
      { a: { x: pol, y: 0 }, b: { x: s, y: 0 }, rola: "a", tekst: `${liczba(pol)} m`, strona: 1, od: 1 },
      { a: { x: pol, y: w }, b: { x: pol, y: 0 }, rola: "b", tekst: `${liczba(w)} m`, strona: 1 },
      { a: { x: s, y: 0 }, b: { x: pol, y: w }, rola: "c", tekst: `k ${wartoscPierw(k2)} m`, ukryty: "k = ?", strona: 1, odsun: 6 },
    ],
    napisy: [{ p: { x: pol, y: -dom }, tekst: `szerokość domu ${liczba(s)} m`, dy: 22 }],
    rachunek: [`k² = ${liczba(pol)}² + ${liczba(w)}²`, `k² = ${m2(pol)} + ${m2(w)} = ${liczba(k2)}`],
    wniosek: `k = ${pierw(k2)} m`,
    aria: `Dach: dom szerokości ${liczba(s)} m, wysokość dachu ${liczba(w)} m`,
  };
}

/** Ekran: znane boki (szer × wys) albo znana przekątna w calach i proporcje 16 : 9; opcjonalna wnęka. */
export function modelEkran(szer: number, wys: number, cale: number, wneka: number): Model {
  const zPrzekatnej = cale > 0;
  const dcm = cale * 2.54;
  const x = dcm / Math.sqrt(337);
  if (zPrzekatnej) {
    szer = 16 * x;
    wys = 9 * x;
  }
  const d2 = szer * szer + wys * wys;
  const ksztalty: Ksztalt[] = [
    { pts: [{ x: 0, y: 0 }, { x: szer, y: 0 }, { x: szer, y: wys }, { x: 0, y: wys }], zamkniety: true, kolor: P.line, grubosc: 2.5, wypelnienie: "rgba(242,241,248,0.05)" },
  ];
  const napisy: Napis[] = [];
  const zaSzeroki = wneka > 0 && szer > wneka;
  if (wneka > 0) {
    const c = szer / 2;
    const kol = zaSzeroki ? P.warn : P.muted;
    ksztalty.push(
      { pts: [{ x: c - wneka / 2, y: -wys * 0.12 }, { x: c - wneka / 2, y: wys * 1.22 }], kolor: kol, grubosc: 2, kreski: true },
      { pts: [{ x: c + wneka / 2, y: -wys * 0.12 }, { x: c + wneka / 2, y: wys * 1.22 }], kolor: kol, grubosc: 2, kreski: true },
    );
    napisy.push({ p: { x: c, y: wys * 1.22 }, tekst: `wnęka ${liczba(wneka)} cm`, kolor: kol, dy: 6 });
  }
  const rach = zPrzekatnej
    ? [`${liczba(cale)} cali = ${liczba(cale)} · 2,54 = ${liczba(dcm, 1)} cm`, `(16x)² + (9x)² = 337x² = ${liczba(dcm, 1)}²`, `x ≈ ${liczba(dcm, 1)} : 18,36 ≈ ${liczba(x)} cm`]
    : [`d² = ${liczba(szer)}² + ${liczba(wys)}²`, `d² = ${m2(szer)} + ${m2(wys)} = ${liczba(d2)}`];
  const wniosek = zPrzekatnej
    ? `16x ≈ ${liczba(szer, 1)} cm${wneka > 0 ? (zaSzeroki ? ` > ${liczba(wneka)} cm – nie zmieści się` : ` ≤ ${liczba(wneka)} cm – zmieści się`) : ""}`
    : `d = ${pierw(d2)} cm ≈ ${liczba(Math.sqrt(d2) / 2.54, 1)} cala`;
  return {
    ksztalty,
    tr: [{ x: szer, y: 0 }, { x: 0, y: 0 }, { x: szer, y: wys }],
    boki: [
      zPrzekatnej
        ? { a: { x: 0, y: 0 }, b: { x: szer, y: 0 }, rola: "a", tekst: `16x ≈ ${liczba(szer, 1)} cm`, ukryty: "16x = ?", strona: 1 }
        : { a: { x: 0, y: 0 }, b: { x: szer, y: 0 }, rola: "a", tekst: `${liczba(szer)} cm`, strona: 1 },
      zPrzekatnej
        ? { a: { x: szer, y: 0 }, b: { x: szer, y: wys }, rola: "b", tekst: "9x", strona: 1 }
        : { a: { x: szer, y: 0 }, b: { x: szer, y: wys }, rola: "b", tekst: `${liczba(wys)} cm`, strona: 1 },
      zPrzekatnej
        ? { a: { x: 0, y: 0 }, b: { x: szer, y: wys }, rola: "c", tekst: `${liczba(cale)}″ = ${liczba(dcm, 1)} cm`, strona: -1, odsun: 4 }
        : { a: { x: 0, y: 0 }, b: { x: szer, y: wys }, rola: "c", tekst: `d ${wartoscPierw(d2)} cm`, ukryty: "d = ?", strona: -1, odsun: 4 },
    ],
    napisy,
    rachunek: rach,
    wniosek,
    aria: `Ekran ${liczba(szer, 1)} na ${liczba(wys, 1)} cm`,
    kadr: wneka > 0 ? [{ x: -szer * 0.12, y: 0 }, { x: szer * 1.3, y: wys * 1.3 }] : [{ x: 0, y: 0 }, { x: szer * 1.22, y: wys }],
  };
}

/** Trójkąt równoramienny: podstawa p, ramię r – wysokość z twierdzenia Pitagorasa. */
export function modelRownoramienny(p: number, r: number): Model {
  const pol = p / 2;
  const ok = r > pol + 1e-9;
  const h2 = r * r - pol * pol;
  const h = ok ? Math.sqrt(h2) : 0;
  return {
    ksztalty: [
      { pts: [{ x: 0, y: 0 }, { x: p, y: 0 }, { x: pol, y: h }], zamkniety: true, kolor: P.line, grubosc: 2.5, wypelnienie: "rgba(242,241,248,0.05)" },
      { pts: [{ x: pol, y: 0 }, { x: pol, y: h }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
    ],
    tr: [{ x: pol, y: 0 }, { x: p, y: 0 }, { x: pol, y: h }],
    boki: [
      { a: { x: pol, y: 0 }, b: { x: p, y: 0 }, rola: "a", tekst: `${liczba(pol)} cm`, strona: 1, od: 1 },
      { a: { x: pol, y: h }, b: { x: pol, y: 0 }, rola: "b", tekst: `h ${wartoscPierw(h2)} cm`, ukryty: "h = ?", strona: 1, od: 1 },
      { a: { x: p, y: 0 }, b: { x: pol, y: h }, rola: "c", tekst: `${liczba(r)} cm`, strona: 1, odsun: 4 },
    ],
    napisy: [{ p: { x: pol * 0.5, y: 0 }, tekst: `podstawa ${liczba(p)} cm`, dy: 22 }],
    rachunek: [`h² = ${liczba(r)}² − ${liczba(pol)}²`, `h² = ${m2(r)} − ${m2(pol)} = ${liczba(h2)}`],
    wniosek: `h = ${pierw(h2)} cm`,
    blad: ok ? undefined : "Ramiona są za krótkie – nie spotkają się nad podstawą.",
    aria: `Trójkąt równoramienny: podstawa ${liczba(p)} cm, ramię ${liczba(r)} cm`,
  };
}

/** Romb o przekątnych d1 (pozioma) i d2 (pionowa): bok z połówek przekątnych. */
export function modelRomb(d1: number, d2: number): Model {
  const p = d1 / 2;
  const q = d2 / 2;
  const a2 = p * p + q * q;
  return {
    ksztalty: [
      { pts: [{ x: -p, y: 0 }, { x: 0, y: -q }, { x: p, y: 0 }, { x: 0, y: q }], zamkniety: true, kolor: P.line, grubosc: 2.5, wypelnienie: "rgba(242,241,248,0.05)" },
      { pts: [{ x: -p, y: 0 }, { x: p, y: 0 }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
      { pts: [{ x: 0, y: -q }, { x: 0, y: q }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
    ],
    tr: [{ x: 0, y: 0 }, { x: p, y: 0 }, { x: 0, y: q }],
    boki: [
      { a: { x: 0, y: 0 }, b: { x: p, y: 0 }, rola: "a", tekst: `${liczba(p)} cm`, strona: 1, od: 1 },
      { a: { x: 0, y: q }, b: { x: 0, y: 0 }, rola: "b", tekst: `${liczba(q)} cm`, strona: 1, od: 1 },
      { a: { x: p, y: 0 }, b: { x: 0, y: q }, rola: "c", tekst: `a ${wartoscPierw(a2)} cm`, ukryty: "a = ?", strona: 1, odsun: 4 },
    ],
    napisy: [
      { p: { x: -p * 0.5, y: 0 }, tekst: `d₁ = ${liczba(d1)} cm`, dy: -10 },
      { p: { x: 0, y: -q * 0.55 }, tekst: `d₂ = ${liczba(d2)} cm`, dx: 8 },
    ],
    rachunek: [`a² = ${liczba(p)}² + ${liczba(q)}²`, `a² = ${m2(p)} + ${m2(q)} = ${liczba(a2)}`],
    wniosek: `a = ${pierw(a2)} cm`,
    aria: `Romb o przekątnych ${liczba(d1)} cm i ${liczba(d2)} cm`,
  };
}

/** Trapez równoramienny: podstawy a > b, ramię c – wysokość z bocznego trójkąta o przyprostokątnej (a − b) : 2. */
export function modelTrapez(a: number, b: number, c: number): Model {
  const e = (a - b) / 2;
  const ok = a > b && c > e + 1e-9;
  const h2 = c * c - e * e;
  const h = ok ? Math.sqrt(h2) : 0;
  return {
    ksztalty: [
      { pts: [{ x: 0, y: 0 }, { x: a, y: 0 }, { x: a - e, y: h }, { x: e, y: h }], zamkniety: true, kolor: P.line, grubosc: 2.5, wypelnienie: "rgba(242,241,248,0.05)" },
      { pts: [{ x: e, y: 0 }, { x: e, y: h }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
      { pts: [{ x: a - e, y: 0 }, { x: a - e, y: h }], kolor: P.muted, grubosc: 2, kreski: true, pomocnicza: true },
    ],
    tr: [{ x: e, y: 0 }, { x: 0, y: 0 }, { x: e, y: h }],
    boki: [
      { a: { x: 0, y: 0 }, b: { x: e, y: 0 }, rola: "a", tekst: `${liczba(e)} cm`, strona: 1, od: 1 },
      { a: { x: e, y: 0 }, b: { x: e, y: h }, rola: "b", tekst: `h ${wartoscPierw(h2)} cm`, ukryty: "h = ?", strona: 1, od: 1 },
      { a: { x: 0, y: 0 }, b: { x: e, y: h }, rola: "c", tekst: `${liczba(c)} cm`, strona: -1, odsun: 4 },
    ],
    napisy: [
      { p: { x: a * 0.6, y: 0 }, tekst: `a = ${liczba(a)} cm`, dy: 22 },
      { p: { x: a / 2, y: h }, tekst: `b = ${liczba(b)} cm`, dy: -10 },
    ],
    rachunek: [`h² = ${liczba(c)}² − ${liczba(e)}²`, `h² = ${m2(c)} − ${m2(e)} = ${liczba(h2)}`],
    wniosek: `h = ${pierw(h2)} cm`,
    blad: ok ? undefined : a > b ? "Ramię jest za krótkie – trapez się nie domknie." : "Dolna podstawa ma być dłuższa od górnej.",
    aria: `Trapez równoramienny: podstawy ${liczba(a)} cm i ${liczba(b)} cm, ramię ${liczba(c)} cm`,
  };
}

/**
 * Rysunek modelu. `pokaz`: 0 – sama sytuacja z danymi; 1 – linie pomocnicze i trójkąt prostokątny, szukany bok „?”;
 * 2 – rachunek i wynik. Elementy: "figura", "kat-prosty", "przyprostokatne", "przeciwprostokatna", "rachunek".
 */
export function RysunekModelu({ model, pokaz, W, H, narrow, extra }: { model: Model; pokaz: number; W: number; H: number; narrow: boolean; extra?: ReactNode }) {
  const fs = narrow ? 16 : 15;
  if (model.blad) {
    return (
      <text x={W / 2} y={H / 2} textAnchor="middle" fontSize={fs + 1} fontWeight={600} fill={P.warn} fontFamily={FONT}>
        {model.blad}
      </text>
    );
  }
  const box: Box = { x0: narrow ? 56 : 80, y0: 40, x1: W - (narrow ? 56 : 80), y1: H - 136 };
  const all = [...model.ksztalty.flatMap((k) => k.pts), ...model.tr, ...(model.kadr ?? [])];
  const { m } = dopasuj(all, box);
  const [v, ea, eb] = model.tr.map(m) as [Pt, Pt, Pt];
  const koniec: Record<"a" | "b" | "c", string> = { a: KP.a, b: KP.b, c: KP.c };
  const bok = (b: Bok) => {
    if ((b.od ?? 0) > pokaz) return null;
    const A = m(b.a);
    const B = m(b.b);
    const tekst = pokaz < 2 && b.ukryty ? b.ukryty : b.tekst;
    return (
      <g key={b.rola}>
        {pokaz >= 1 && <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={koniec[b.rola]} strokeWidth={4.5} strokeLinecap="round" />}
        <PodpisBoku a={A} b={B} tekst={tekst} kolor={koniec[b.rola]} strona={b.strona} fs={fs} odsun={b.odsun} />
      </g>
    );
  };
  const wiersze = pokaz >= 2 ? [...model.rachunek, ...(model.wniosek ? [model.wniosek] : [])] : [];
  const sr = srodek([v, ea, eb]);
  return (
    <>
      <SvgPart id="figura" anchor={[box.x0 - 30, box.y0 + 6]}>
        {model.ksztalty.map((k, i) =>
          k.pomocnicza && pokaz < 1 ? null : (
            <path
              key={i}
              d={sciezka(k.pts.map(m), !!k.zamkniety)}
              fill={k.wypelnienie ?? "none"}
              stroke={k.kolor ?? P.line}
              strokeWidth={k.grubosc ?? 2}
              strokeDasharray={k.kreski ? "6 6" : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ),
        )}
        {(model.napisy ?? []).map((n, i) => {
          const p = m(n.p);
          return (
            <text key={i} x={p.x + (n.dx ?? 0)} y={p.y + (n.dy ?? 0)} textAnchor={n.dx ? "start" : "middle"} fontSize={fs - 1} fill={n.kolor ?? P.muted} fontFamily={FONT} pointerEvents="none">
              {n.tekst}
            </text>
          );
        })}
      </SvgPart>
      {extra}
      <SvgPart id="kat-prosty" anchor={[sr.x, sr.y]}>
        <path d={sciezka([v, ea, eb])} fill={P.accent} opacity={pokaz >= 1 ? 0.14 : 0} style={{ transition: "opacity .4s" }} />
        {pokaz >= 1 && <KatProsty v={v} p={ea} q={eb} />}
      </SvgPart>
      <SvgPart id="przyprostokatne">{model.boki.filter((b) => b.rola !== "c").map(bok)}</SvgPart>
      <SvgPart id="przeciwprostokatna">{model.boki.filter((b) => b.rola === "c").map(bok)}</SvgPart>
      {wiersze.length > 0 && (
        <SvgPart id="rachunek" anchor={[narrow ? 26 : W / 2 - 220, H - 96]}>
          <Wiersze wiersze={wiersze} x={W / 2} y={H - 30 - (wiersze.length - 1) * 26} fs={narrow ? 16 : 16} krok={26} />
        </SvgPart>
      )}
    </>
  );
}
