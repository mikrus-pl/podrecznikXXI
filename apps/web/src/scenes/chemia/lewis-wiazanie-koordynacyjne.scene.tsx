/**
 * Wzory elektronowe Lewisa i wiązanie koordynacyjne – skąd pochodzi każdy elektron (SVG, bez three.js).
 * Chemia LO, zakres rozszerzony (zespół: C1a). Lekcja: `wiazania-chemiczne-elektroujemnosc-i-wzory-lewisa`.
 *
 * Każdy elektron walencyjny to kropka w kolorze atomu, od którego pochodzi (H jasny, N niebieski, O czerwony,
 * S żółty, C szary; elektron z ładunku anionu – pomarańczowy). Drobina składa się w czterech etapach (`etap`):
 *   0 "atomy"         – osobne atomy z elektronami walencyjnymi; pod spodem bilans N = Σ elektronów walencyjnych
 *                       (z poprawką na ładunek jonu) i liczba par,
 *   1 "wiazania"      – zwykłe wiązania kowalencyjne: w każdej wspólnej parze jeden elektron od każdego atomu;
 *                       przyszła para koordynacyjna jest jeszcze wolną parą donora, a akceptor ma pusty orbital
 *                       (przerywane kółko; H⁺ nie ma żadnego elektronu),
 *   2 "koordynacyjne" – wolna para donora przechodzi między atomy: oba elektrony pary mają kolor donora,
 *                       limonkowa strzałka biegnie od donora do akceptora,
 *   3 "wzor"          – wzór elektronowy: wspólne pary jako kreski, wiązanie koordynacyjne jako strzałka →,
 *                       wolne pary jako kropki, jon w nawiasie kwadratowym z ładunkiem.
 * Zmiana etapu przesuwa kropki płynnie. Drobiny (`drobina`): "NH4+", "H3O+", "CO", "O3", "SO2", "SO3", "HNO3",
 * "H2SO4", "NO3-" – w modelu oktetowym, jak w tabeli lekcji (dla S dopuszczalny jest też zapis z S=O).
 * Bilans pod rysunkiem (elektrony, pary wiążące w tym koordynacyjne, wolne pary) jest liczony z kropek.
 * Układ atomów jak we wzorze na kartce – wzór Lewisa nie pokazuje kształtu cząsteczki.
 *
 * Elementy (`parts`): "donor", "akceptor", "para-koordynacyjna", "pary-wiazace", "wolne-pary", "luka" (pusty orbital
 *   akceptora, etap 1), "bilans".
 * Klucze stanu (`controls` / `state` / `params`): drobina ("NH4+"), etap (0–3 albo "atomy" | "wiazania" |
 *   "koordynacyjne" | "wzor"; domyślnie 0).
 */
import { useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Wzor, clamp, kolorPierwiastka, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;

/* ───────────────────────── dane drobin (układ jak na kartce, oś y w górę, długość wiązania = 1) ───────────────────────── */

interface AtomD {
  el: string;
  x: number;
  y: number;
  /** jon wodoru H⁺ (bez elektronów) */
  hplus?: boolean;
}
interface Drob {
  wzor: string;
  nazwa: string;
  atomy: AtomD[];
  /** [a, b, krotność] – zwykłe wiązania (para: elektron od a i od b) */
  wiazania: [number, number, 1 | 2 | 3][];
  /** [donor, akceptor] – wiązania koordynacyjne */
  koord: [number, number][];
  /** wolne pary w gotowym wzorze: [atom, kąt w stopniach (0 = w prawo, 90 = w górę), elektron z ładunku jonu?] */
  wolne: [number, number, boolean?][];
  ladunek: number;
}

const s3 = Math.sqrt(3) / 2;
const DROBINY: Record<string, Drob> = {
  "NH4+": {
    wzor: "NH4^+", nazwa: "kation amonowy",
    atomy: [{ el: "N", x: 0, y: 0 }, { el: "H", x: -1, y: 0 }, { el: "H", x: 0, y: 1 }, { el: "H", x: 0, y: -1 }, { el: "H", x: 1, y: 0, hplus: true }],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], koord: [[0, 4]], wolne: [], ladunek: 1,
  },
  "H3O+": {
    wzor: "H3O^+", nazwa: "kation oksoniowy",
    atomy: [{ el: "O", x: 0, y: 0 }, { el: "H", x: -1, y: 0 }, { el: "H", x: 0, y: -1 }, { el: "H", x: 1, y: 0, hplus: true }],
    wiazania: [[0, 1, 1], [0, 2, 1]], koord: [[0, 3]], wolne: [[0, 90]], ladunek: 1,
  },
  CO: {
    wzor: "CO", nazwa: "tlenek węgla(II)",
    atomy: [{ el: "C", x: -0.65, y: 0 }, { el: "O", x: 0.65, y: 0 }],
    wiazania: [[0, 1, 2]], koord: [[1, 0]], wolne: [[0, 180], [1, 0]], ladunek: 0,
  },
  O3: {
    wzor: "O3", nazwa: "ozon",
    atomy: [{ el: "O", x: 0, y: 0.25 }, { el: "O", x: -s3, y: -0.25 }, { el: "O", x: s3, y: -0.25 }],
    wiazania: [[0, 1, 2]], koord: [[0, 2]], wolne: [[0, 90], [1, 150], [1, 270], [2, 60], [2, 330], [2, 240]], ladunek: 0,
  },
  SO2: {
    wzor: "SO2", nazwa: "tlenek siarki(IV)",
    atomy: [{ el: "S", x: 0, y: 0.25 }, { el: "O", x: -s3, y: -0.25 }, { el: "O", x: s3, y: -0.25 }],
    wiazania: [[0, 1, 2]], koord: [[0, 2]], wolne: [[0, 90], [1, 150], [1, 270], [2, 60], [2, 330], [2, 240]], ladunek: 0,
  },
  SO3: {
    wzor: "SO3", nazwa: "tlenek siarki(VI)",
    atomy: [{ el: "S", x: 0, y: 0 }, { el: "O", x: 0, y: 1 }, { el: "O", x: -s3, y: -0.5 }, { el: "O", x: s3, y: -0.5 }],
    wiazania: [[0, 1, 2]], koord: [[0, 2], [0, 3]],
    wolne: [[1, 30], [1, 150], [2, 120], [2, 210], [2, 300], [3, 60], [3, 330], [3, 240]], ladunek: 0,
  },
  HNO3: {
    wzor: "HNO3", nazwa: "kwas azotowy(V)",
    atomy: [{ el: "N", x: 0.3, y: 0 }, { el: "O", x: 0.3 - s3, y: 0.5 }, { el: "H", x: 0.3 - 2 * s3, y: 0 }, { el: "O", x: 0.3 + s3, y: 0.5 }, { el: "O", x: 0.3, y: -1 }],
    wiazania: [[1, 2, 1], [0, 1, 1], [0, 3, 2]], koord: [[0, 4]],
    wolne: [[1, 70], [1, 140], [3, 80], [3, 340], [4, 180], [4, 270], [4, 0]], ladunek: 0,
  },
  H2SO4: {
    wzor: "H2SO4", nazwa: "kwas siarkowy(VI)",
    atomy: [{ el: "S", x: 0, y: 0 }, { el: "O", x: -1, y: 0 }, { el: "H", x: -2, y: 0 }, { el: "O", x: 1, y: 0 }, { el: "H", x: 2, y: 0 }, { el: "O", x: 0, y: 1 }, { el: "O", x: 0, y: -1 }],
    wiazania: [[1, 2, 1], [0, 1, 1], [3, 4, 1], [0, 3, 1]], koord: [[0, 5], [0, 6]],
    wolne: [[1, 90], [1, 270], [3, 90], [3, 270], [5, 0], [5, 90], [5, 180], [6, 0], [6, 270], [6, 180]], ladunek: 0,
  },
  "NO3-": {
    wzor: "NO3^-", nazwa: "anion azotanowy(V)",
    atomy: [{ el: "N", x: 0, y: 0 }, { el: "O", x: 0, y: 1 }, { el: "O", x: -s3, y: -0.5 }, { el: "O", x: s3, y: -0.5 }],
    wiazania: [[0, 1, 2], [0, 2, 1]], koord: [[0, 3]],
    wolne: [[1, 30], [1, 150], [2, 120], [2, 210, true], [2, 300], [3, 60], [3, 330], [3, 240]], ladunek: -1,
  },
};

const WAL: Record<string, number> = { H: 1, C: 4, N: 5, O: 6, S: 6 };
const NAZWA_EL: Record<string, string> = { H: "H", C: "C", N: "N", O: "O", S: "S" };
const KOLOR_E: Record<string, string> = { C: "#a3a8c2" };
const kolorE = (el: string) => KOLOR_E[el] ?? kolorPierwiastka(el);
const OBCY = "#ff8a3d"; // elektron z ładunku anionu

const ETAPY = ["atomy", "wiazania", "koordynacyjne", "wzor"] as const;
const NAZWY_ETAPOW = ["elektrony walencyjne", "zwykłe wiązania", "wiązanie koordynacyjne", "wzór elektronowy"];

/* ───────────────────────── model: położenia kropek w każdym etapie ───────────────────────── */

type Pt = [number, number];
interface Elektron {
  /** atom pochodzenia (−1 = z ładunku jonu) */
  od: number;
  rodzaj: "wiazanie" | "koord" | "wolna";
  /** położenia w etapach 0…3 (jednostki wzoru) */
  p: [Pt, Pt, Pt, Pt];
}

/** odstępy kropek w jednostkach wzoru: wolna para od środka atomu, połowa odstępu kropek w parze, odstęp wierszy wiązania */
interface Odstepy {
  rlp: number;
  roz: number;
  wiersz: number;
}
const dirOf = (deg: number): Pt => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const norm = (a: Pt): Pt => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const katDo = (a: Pt): number => (Math.atan2(a[1], a[0]) * 180) / Math.PI;

/** położenia atomów w etapach 0…3 (etap 0 – rozsunięte, etap 1 – akceptor bez innych wiązań jeszcze z dala) */
function atomyEtapow(d: Drob) {
  const A: Pt[] = d.atomy.map((a) => [a.x, a.y]);
  const n = A.length;
  const cx = A.reduce((s, p) => s + p[0], 0) / n;
  const cy = A.reduce((s, p) => s + p[1], 0) / n;
  const samotny = new Set(d.koord.filter(([, b]) => !d.wiazania.some(([x, y]) => x === b || y === b)).map(([, b]) => b));
  const odsun: Pt[] = A.map((p, i) => {
    if (!samotny.has(i)) return [0, 0];
    const don = d.koord.find(([, b]) => b === i)![0];
    return [(p[0] - A[don]![0]) * 0.5, (p[1] - A[don]![1]) * 0.5];
  });
  const A0: Pt[] = A.map((p) => [cx + (p[0] - cx) * 1.35, cy + (p[1] - cy) * 1.35]);
  const A1: Pt[] = A.map((p, i) => add(p, odsun[i]!));
  return [A0, A1, A, A] as [Pt[], Pt[], Pt[], Pt[]];
}

function model(d: Drob, Apos: [Pt[], Pt[], Pt[], Pt[]], o: Odstepy) {
  const [A0, A1, A] = Apos;
  const n = A.length;
  const R_LP = o.rlp;
  const ROZ = o.roz;

  const el: Elektron[] = [];
  // pary wiążące: wiersze między tą samą parą atomów (koordynacyjna w środku)
  const pary = new Map<string, { a: number; b: number; rodzaj: "wiazanie" | "koord"; od: [number, number] }[]>();
  const klucz = (a: number, b: number) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  for (const [a, b, k] of d.wiazania) {
    const l = pary.get(klucz(a, b)) ?? [];
    for (let i = 0; i < k; i++) l.push({ a, b, rodzaj: "wiazanie", od: [a, b] });
    pary.set(klucz(a, b), l);
  }
  for (const [a, b] of d.koord) {
    const l = pary.get(klucz(a, b)) ?? [];
    l.splice(Math.floor(l.length / 2), 0, { a, b, rodzaj: "koord", od: [a, a] });
    pary.set(klucz(a, b), l);
  }
  const wiersz = (A2: Pt[], a: number, b: number, r: number, m: number, kto: 0 | 1): Pt => {
    const u = norm(sub(A2[b]!, A2[a]!));
    const nrm: Pt = [-u[1], u[0]];
    const mid: Pt = [(A2[a]![0] + A2[b]![0]) / 2, (A2[a]![1] + A2[b]![1]) / 2];
    const off = (r - (m - 1) / 2) * o.wiersz;
    return add(add(mid, nrm, off), u, kto === 0 ? -ROZ * 1.3 : ROZ * 1.3);
  };
  const wolnaPoz = (A2: Pt[], at: number, kat: number, kto: 0 | 1): Pt => {
    const dd = dirOf(kat);
    const nrm: Pt = [-dd[1], dd[0]];
    return add(add(A2[at]!, dd, R_LP), nrm, kto === 0 ? -ROZ : ROZ);
  };
  for (const l of pary.values()) {
    l.forEach((pr, r) => {
      for (const kto of [0, 1] as const) {
        const fin = (A2: Pt[]) => wiersz(A2, pr.a, pr.b, r, l.length, kto);
        let p1: Pt;
        if (pr.rodzaj === "koord") {
          // etap 1: wolna para donora skierowana ku akceptorowi
          p1 = wolnaPoz(A1, pr.a, katDo(sub(A1[pr.b]!, A1[pr.a]!)), kto);
        } else p1 = fin(A1);
        el.push({ od: pr.od[kto], rodzaj: pr.rodzaj, p: [[0, 0], p1, fin(A), fin(A)] });
      }
    });
  }
  for (const [at, kat, obcy] of d.wolne) {
    for (const kto of [0, 1] as const) {
      el.push({ od: obcy && kto === 1 ? -1 : at, rodzaj: "wolna", p: [[0, 0], wolnaPoz(A1, at, kat, kto), wolnaPoz(A, at, kat, kto), wolnaPoz(A, at, kat, kto)] });
    }
  }
  // etap 0: elektrony każdego atomu na czterech bokach (najpierw po jednym, potem w pary), dopasowane kątem do etapu 2
  for (let at = 0; at < n; at++) {
    const moje = el.filter((e) => e.od === at);
    const k = moje.length;
    if (!k) continue;
    // cztery boki (jak we wzorze kropkowym: najpierw po jednym elektronie, potem pary); wybieramy te boki, które
    // najlepiej pasują do miejsc elektronów w gotowym wzorze (np. elektron wodoru od strony partnera)
    const boki = [90, 0, 270, 180];
    const katEl = moje.map((e) => katDo(sub(e.p[2], A[at]!)));
    const kolejE = moje.map((_, i) => i).sort((a, b) => katEl[a]! - katEl[b]!);
    const warianty: number[][] = [];
    for (let maska = 0; maska < 16; maska++) {
      const bity = boki.map((_, i) => (maska >> i) & 1);
      const suma = bity.reduce((x, y) => x + y, 0);
      if (k <= 4 && suma === k) warianty.push(bity); // które boki mają po jednym elektronie
      if (k > 4 && suma === k - 4) warianty.push(bity.map((b) => b + 1)); // które boki mają parę
    }
    let najlepsze: Pt[] = [];
    let kosztMin = Infinity;
    for (const ile of warianty) {
      const sloty: Pt[] = [];
      boki.forEach((kat, i) => {
        const dd = dirOf(kat);
        const nrm: Pt = [-dd[1], dd[0]];
        if (ile[i] === 1) sloty.push(add(A0[at]!, dd, R_LP));
        else if (ile[i] === 2) {
          sloty.push(add(add(A0[at]!, dd, R_LP), nrm, -ROZ));
          sloty.push(add(add(A0[at]!, dd, R_LP), nrm, ROZ));
        }
      });
      const katSlot = sloty.map((p) => katDo(sub(p, A0[at]!)));
      const kolejS = sloty.map((_, i) => i).sort((a, b) => katSlot[a]! - katSlot[b]!);
      for (let sh = 0; sh < k; sh++) {
        let koszt = 0;
        for (let i = 0; i < k; i++) koszt += Math.abs(((katEl[kolejE[i]!]! - katSlot[kolejS[(i + sh) % k]!]! + 540) % 360) - 180);
        if (koszt < kosztMin - 1e-6) {
          kosztMin = koszt;
          najlepsze = kolejE.map((_, i) => sloty[kolejS[(i + sh) % k]!]!);
        }
      }
    }
    for (let i = 0; i < k; i++) moje[kolejE[i]!]!.p[0] = najlepsze[i]!;
  }
  // elektron z ładunku anionu – w etapie 0 obok atomu, który go przyjmie
  for (const e of el) {
    if (e.od !== -1) continue;
    const at = d.wolne.find((w) => w[2])![0];
    e.p[0] = add(A0[at]!, [0.05, R_LP + 0.3]);
  }
  return el;
}

/* ───────────────────────── scena ───────────────────────── */

export default function LewisWiazanieKoordynacyjne() {
  const scene = useScene();
  const klucz = String(useSceneValue("drobina", "NH4+"));
  const etapIn = useSceneValue<unknown>("etap", 0);
  const etap = clamp(typeof etapIn === "number" ? Math.round(etapIn) : Math.max(0, ETAPY.indexOf(String(etapIn) as (typeof ETAPY)[number])), 0, 3);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 720);
  const compact = W < 470;

  const d = DROBINY[klucz] ?? DROBINY["NH4+"]!;
  const Apos = useMemo(() => atomyEtapow(d), [d]);

  /* skala: wzór mieści się w polu rysunku we wszystkich etapach */
  const fs = compact ? 20 : 16.5;
  const top = compact ? 62 : 58;
  const bottom = compact ? 330 : 340;
  const allPts = [...Apos[0], ...Apos[1], ...Apos[2]];
  const minX = Math.min(...allPts.map((p) => p[0])) - 0.62;
  const maxX = Math.max(...allPts.map((p) => p[0])) + 0.62;
  const minY = Math.min(...allPts.map((p) => p[1])) - 0.62;
  const maxY = Math.max(...allPts.map((p) => p[1])) + 0.62;
  const sk = Math.min(compact ? 88 : 100, (W - 24) / (maxX - minX), (bottom - top) / (maxY - minY));
  const rA = clamp(sk * 0.24, 15, 26);
  const rE = clamp(sk * 0.072, 5, 7);
  // odstępy kropek liczone tak, żeby kropki nie wchodziły na atom ani na siebie nawzajem
  const rlp = Math.max(0.36, (rA + rE + 3) / sk);
  const roz = Math.max(0.075, (rE + 1.2) / sk);
  const wiersz = Math.max(0.16, (2 * rE + 4) / sk);
  const m = useMemo(() => ({ el: model(d, Apos, { rlp, roz, wiersz }) }), [d, Apos, rlp, roz, wiersz]);
  const ox = W / 2 - ((minX + maxX) / 2) * sk;
  const oy = (top + bottom) / 2 + ((minY + maxY) / 2) * sk;
  const X = (p: Pt): Pt => [ox + p[0] * sk, oy - p[1] * sk];

  /* płynne przejścia: atomy, kropki i przenikanie elementów etapu */
  const cel: number[] = [];
  const et = etap as 0 | 1 | 2 | 3;
  for (const p of Apos[et]) cel.push(p[0], p[1]);
  for (const e of m.el) cel.push(e.p[et][0], e.p[et][1]);
  cel.push(etap === 1 ? 1 : 0, etap === 2 ? 1 : 0, etap === 3 ? 1 : 0);
  const tw = useTween(cel, 5, scene.motion !== 0);
  const nA = d.atomy.length;
  const At: Pt[] = d.atomy.map((_, i) => [tw[2 * i]!, tw[2 * i + 1]!]);
  const Ep: Pt[] = m.el.map((_, i) => [tw[2 * nA + 2 * i]!, tw[2 * nA + 2 * i + 1]!]);
  const base = 2 * nA + 2 * m.el.length;
  const fLuka = tw[base]!;
  const fStrz = tw[base + 1]!;
  const fWzor = tw[base + 2]!;

  const donory = new Set(d.koord.map(([a]) => a));
  const akceptory = new Set(d.koord.map(([, b]) => b));

  /* ── bilans ── */
  const licz = new Map<string, number>();
  d.atomy.forEach((a) => {
    if (a.hplus) return;
    licz.set(a.el, (licz.get(a.el) ?? 0) + 1);
  });
  const skladniki = [...licz.entries()].map(([e, k]) => `${k > 1 ? `${k} · ` : ""}${WAL[e]} (${NAZWA_EL[e]})`);
  if (d.atomy.some((a) => a.hplus)) skladniki.push("0 (H⁺)");
  if (d.ladunek < 0) skladniki.push(`${-d.ladunek} (ładunek ${-d.ladunek}−)`);
  const Ne = m.el.length;
  const nKoord = d.koord.length;
  const nWiaz = d.wiazania.reduce((s, w) => s + w[2], 0) + (etap >= 2 ? nKoord : 0);
  const nWolne = d.wolne.length + (etap >= 2 ? 0 : nKoord);
  const parL = (k: number) => (k === 1 ? "para" : k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14) ? "pary" : "par");
  const atomNazwa = (i: number) => (d.atomy[i]!.hplus ? "H⁺" : d.atomy[i]!.el);

  /* ── rysunek ── */
  const wiazLinie: ReactElement[] = [];
  if (fWzor > 0.01) {
    d.wiazania.forEach(([a, b, k], i) => {
      const pa = X(At[a]!);
      const pb = X(At[b]!);
      const u = norm(sub(pb, pa));
      const nrm: Pt = [-u[1], u[0]];
      const wszystkie = (k + d.koord.filter(([x, y]) => (x === a && y === b) || (x === b && y === a)).length) as number;
      for (let r = 0; r < k; r++) {
        // miejsce kreski jak wiersz pary (koordynacyjna w środku)
        const idx = r < Math.floor(k / 2) ? r : r + (wszystkie > k ? 1 : 0);
        const off = (idx - (wszystkie - 1) / 2) * wiersz * sk;
        const s0 = add(add(pa, u, rA + 3), nrm, off);
        const s1 = add(add(pb, u, -rA - 3), nrm, off);
        wiazLinie.push(<line key={`${i}-${r}`} x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke={C.text} strokeWidth={3} strokeLinecap="round" opacity={fWzor} />);
      }
    });
  }
  const strzalki: ReactElement[] = d.koord.map(([a, b], i) => {
    const pa = X(At[a]!);
    const pb = X(At[b]!);
    const u = norm(sub(pb, pa));
    // w etapie 2 strzałka biegnie obok pary (żeby jej nie zasłaniać), we wzorze – w miejscu kreski
    const bok: Pt = [-u[1] * (1 - fWzor) * (2 * rE + 7), u[0] * (1 - fWzor) * (2 * rE + 7)];
    const s0 = add(add(pa, u, rA + 4), bok);
    const s1 = add(add(pb, u, -rA - 6), bok);
    const op = Math.max(fStrz, fWzor);
    const g = 10;
    const nrm: Pt = [-u[1], u[0]];
    const h1 = add(add(s1, u, -g), nrm, g * 0.6);
    const h2 = add(add(s1, u, -g), nrm, -g * 0.6);
    return (
      <g key={i} opacity={op}>
        <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke={C.accent} strokeWidth={fWzor > 0.5 ? 3 : 2.4} strokeLinecap="round" />
        <path d={`M${h1[0]},${h1[1]} L${s1[0]},${s1[1]} L${h2[0]},${h2[1]}`} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  });
  const luki: ReactElement[] = d.koord.map(([a, b], i) => {
    const pa = X(At[a]!);
    const pb = X(At[b]!);
    const u = norm(sub(pa, pb));
    const c = add(pb, u, rA + 11);
    return <circle key={i} cx={c[0]} cy={c[1]} r={9} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="3 3" opacity={fLuka} />;
  });

  const kropka = (e: Elektron, i: number) => {
    const p = X(Ep[i]!);
    const kolor = e.od === -1 ? OBCY : kolorE(d.atomy[e.od]!.el);
    const wiazaca = e.rodzaj === "wiazanie" || (e.rodzaj === "koord" && etap >= 2);
    const op = wiazaca ? 1 - fWzor : 1;
    const neutralne = fWzor > 0.5 && e.rodzaj === "wolna";
    return <circle key={i} cx={p[0]} cy={p[1]} r={rE} fill={neutralne ? C.text : kolor} stroke="rgba(10,10,24,0.8)" strokeWidth={1.2} opacity={op} />;
  };
  const kropkiWiaz = m.el.map((e, i) => (e.rodzaj === "wiazanie" ? kropka(e, i) : null));
  const kropkiKoord = m.el.map((e, i) => (e.rodzaj === "koord" ? kropka(e, i) : null));
  const kropkiWolne = m.el.map((e, i) => (e.rodzaj === "wolna" ? kropka(e, i) : null));

  const atomy = d.atomy.map((a, i) => {
    const p = X(At[i]!);
    const at = <Atom x={p[0]} y={p[1]} el={a.el} r={rA} ladunek={a.hplus && etap < 2 ? 1 : undefined} />;
    if (donory.has(i))
      return (
        <SvgPart key={i} id="donor" anchor={[p[0] - rA - 4, p[1] + rA + 6]}>
          {at}
        </SvgPart>
      );
    if (akceptory.has(i))
      return (
        <SvgPart key={i} id="akceptor" anchor={[p[0] + rA + 4, p[1] + rA + 6]}>
          {at}
        </SvgPart>
      );
    return <g key={i}>{at}</g>;
  });

  /* nawias jonu */
  let nawias: ReactElement | null = null;
  if (d.ladunek !== 0 && etap >= 2) {
    const xs = d.atomy.map((_, i) => X(At[i]!)[0]);
    const ys = d.atomy.map((_, i) => X(At[i]!)[1]);
    const x0 = Math.min(...xs) - rA - 26;
    const x1 = Math.max(...xs) + rA + 26;
    const y0 = Math.min(...ys) - rA - 26;
    const y1 = Math.max(...ys) + rA + 26;
    const zn = `${Math.abs(d.ladunek) > 1 ? Math.abs(d.ladunek) : ""}${d.ladunek > 0 ? "+" : "−"}`;
    nawias = (
      <g pointerEvents="none" opacity={0.85}>
        <path d={`M${x0 + 10},${y0} L${x0},${y0} L${x0},${y1} L${x0 + 10},${y1}`} fill="none" stroke={C.muted} strokeWidth={2.2} />
        <path d={`M${x1 - 10},${y0} L${x1},${y0} L${x1},${y1} L${x1 - 10},${y1}`} fill="none" stroke={C.muted} strokeWidth={2.2} />
        <text x={x1 + 4} y={y0 + 16} fontSize={fs + 5} fontWeight={700} fill={d.ladunek > 0 ? C.plus : C.minus} fontFamily={FONT}>
          {zn}
        </text>
      </g>
    );
  }

  /* bilans pod rysunkiem */
  const by = compact ? 364 : 372;
  const lh = compact ? 27 : 25;
  const don = atomNazwa(d.koord[0]![0]);
  const akc = [...new Set(d.koord.map(([, b]) => atomNazwa(b)))].join(", ");
  const linieBilansu: { t: string; kolor?: string }[] =
    etap === 0
      ? [
          { t: `${compact ? "" : "elektrony walencyjne: "}${skladniki.join(" + ")}` },
          { t: `= ${Ne} e⁻ → ${Ne / 2} ${parL(Ne / 2)}`, kolor: C.text },
        ]
      : etap === 1
        ? [
            { t: `pary wiążące: ${nWiaz} · wolne pary: ${nWolne}` },
            { t: `${akc}: pusty orbital · ${don}: ${nKoord > 1 ? "wolne pary" : "wolna para"}`, kolor: C.muted },
          ]
        : [
            { t: `pary wiążące: ${nWiaz}, w tym ${nKoord} koordynacyjn${nKoord === 1 ? "a" : "e"}` },
            { t: `wolne pary: ${nWolne} · donor ${don} → akceptor ${akc}`, kolor: C.accent },
          ];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${d.nazwa}: etap „${NAZWY_ETAPOW[etap]}”, ${Ne} elektronów walencyjnych.`}>
      {/* nagłówek */}
      <g pointerEvents="none">
        <Wzor x={14} y={compact ? 34 : 36} s={d.wzor} size={compact ? 26 : 26} weight={700} />
        <text x={W - 12} y={compact ? 32 : 34} textAnchor="end" fontSize={fs - 1} fill={C.muted} fontFamily={FONT}>
          {compact ? NAZWY_ETAPOW[etap] : `${d.nazwa} · ${NAZWY_ETAPOW[etap]}`}
        </text>
      </g>

      <SvgPart id="pary-wiazace">{wiazLinie}{kropkiWiaz}</SvgPart>
      <SvgPart id="luka">{luki}</SvgPart>
      {atomy}
      <SvgPart id="wolne-pary">{kropkiWolne}</SvgPart>
      <SvgPart id="para-koordynacyjna">
        {strzalki}
        {kropkiKoord}
      </SvgPart>
      {nawias}

      <SvgPart id="bilans" anchor={[W - 22, by - 6]}>
        <rect x={8} y={by - lh + 2} width={W - 16} height={lh * 2 + 12} rx={12} fill={C.panel} stroke={C.line} />
        {linieBilansu.map((l, i) => (
          <text key={i} x={W / 2} y={by + i * lh} textAnchor="middle" fontSize={fs} fill={l.kolor ?? C.muted} fontFamily={FONT}>
            {l.t}
          </text>
        ))}
      </SvgPart>
    </SvgStage>
  );
}
