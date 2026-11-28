/**
 * Laboratorium obwodów (SVG): źródło napięcia, jedna albo dwie żarówki (szeregowo / równolegle), amperomierz
 * i woltomierz wpinane w wybrane miejsca – także błędnie.
 *
 * Co pokazuje: prądy, napięcia i jasność żarówek liczone z prawa Ohma i praw Kirchhoffa (metoda potencjałów
 * węzłowych, funkcja `rozwiaz`), a nie wpisane na sztywno. Niebieskie kropki to elektrony: płyną od bieguna „−”
 * przez żarówki do „+”, w każdym przewodzie w tempie proporcjonalnym do natężenia prądu w tym przewodzie
 * (w węźle kropki rozdzielają się w stosunku prądów gałęzi). Żarówka świeci tym jaśniej, im większa jej moc P = U·I.
 *
 * Model (nazwij go w `caption`): przewody bez oporu; źródło trzyma napięcie U, ale nie da więcej niż 20 A;
 * amperomierz ma 0,001 Ω i bezpiecznik 10 A, woltomierz 10 MΩ. Błędy:
 *   – amperomierz równolegle do żarówki („zarowka1”) w układzie z jedną żarówką lub równoległym zwiera źródło:
 *     prąd rośnie do granicy źródła, żarówki gasną, po chwili przepala się bezpiecznik miernika (miernik staje się
 *     przerwą); w układzie szeregowym tylko omija żarówkę 1,
 *   – woltomierz szeregowo („szeregowo”): prąd spada do ułamków mikroampera, żarówki gasną, miernik pokazuje
 *     prawie całe napięcie źródła.
 *
 * Elementy (id → YAML `parts`): "bateria", "zarowka-1", "zarowka-2", "przewody", "ladunki", "bilans", "tabela",
 * "amperomierz", "woltomierz".
 *
 * Stan (`params` / `state` / `controls`):
 *   uklad        "jedna" | "szeregowy" | "rownolegly"                    (domyślnie "jedna")
 *   napiecie     napięcie źródła w woltach                               (4,5)
 *   opor1, opor2 opory żarówek w omach                                   (15, 15)
 *   przepalona   żarówka 1 przepalona (przerwa)                          (false)
 *   ruch         ruch elektronów; scena sama go włącza po każdej zmianie i wyłącza po 20 s (true)
 *   mierniki     true = tryb mierników (karty mierników na dole, bez tabeli – wartości trzeba zmierzyć)   (false)
 *   moc          true = kolumna mocy P = U·I i stoper energii E = P·t     (false)
 *   amperomierz  "brak" | "glowny" | "miedzy" | "galaz1" | "galaz2" | "powrot" | "zarowka1"   ("brak")
 *   woltomierz   "brak" | "zarowka1" | "zarowka2" | "bateria" | "szeregowo"                   ("brak")
 *   narzedzie    "" | "A" | "V" – miernik, którego gniazda są pokazane                        ("")
 * Wpięcia wykonane kliknięciem w scenie są lokalne: wracają do ustawień kroku przy zmianie kroku albo układu.
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { KOL, Przycisk, STYL_PRZYCISKOW, Tabliczka, amper, useKrokLokalny, usePetla, useWidoczny, wolt } from "./laboratorium-obwodow-wspolne";

const H = 440;
const FS = 15.5;

/* ───────────────────────── model fizyczny ───────────────────────── */

const R_A = 0.001; // opór amperomierza [Ω]
const R_V = 1e7; // opór woltomierza [Ω]
const I_ZRODLA = 20; // największy prąd, jaki daje źródło [A]
const I_BEZPIECZNIKA = 10; // bezpiecznik amperomierza [A]
const P_POL = 4; // moc, przy której żarówka świeci w scenie na ok. 70% pełnej jasności [W]

type Uklad = "jedna" | "szeregowy" | "rownolegly";
type MiejsceA = "glowny" | "miedzy" | "galaz1" | "galaz2" | "powrot" | "zarowka1";
type MiejsceV = "zarowka1" | "zarowka2" | "bateria" | "szeregowo";

const MIEJSCA_A: Record<Uklad, MiejsceA[]> = {
  jedna: ["glowny", "powrot", "zarowka1"],
  szeregowy: ["glowny", "miedzy", "powrot", "zarowka1"],
  rownolegly: ["glowny", "galaz1", "galaz2", "powrot", "zarowka1"],
};
const MIEJSCA_V: Record<Uklad, MiejsceV[]> = {
  jedna: ["zarowka1", "bateria", "szeregowo"],
  szeregowy: ["zarowka1", "zarowka2", "bateria", "szeregowo"],
  rownolegly: ["zarowka1", "zarowka2", "bateria", "szeregowo"],
};
const OPIS_A: Record<MiejsceA, string> = {
  glowny: "przewód od bieguna minus",
  miedzy: "między żarówkami",
  galaz1: "gałąź żarówki 1",
  galaz2: "gałąź żarówki 2",
  powrot: "przewód do bieguna plus",
  zarowka1: "zaciski żarówki 1",
};
/** Co pokazuje poprawnie wpięty amperomierz – zależy od miejsca. */
const CO_MIERZY_A: Record<Uklad, Partial<Record<MiejsceA, string>>> = {
  jedna: { glowny: "prąd żarówki", powrot: "ten sam prąd za żarówką" },
  szeregowy: { glowny: "prąd obu żarówek", miedzy: "prąd obu żarówek", powrot: "prąd obu żarówek" },
  rownolegly: { glowny: "cały prąd ze źródła", powrot: "prąd wracający do źródła", galaz1: "prąd żarówki 1", galaz2: "prąd żarówki 2" },
};
const OPIS_V: Record<MiejsceV, string> = {
  zarowka1: "zaciski żarówki 1",
  zarowka2: "zaciski żarówki 2",
  bateria: "zaciski źródła",
  szeregowo: "w przerwie przewodu",
};

interface Wej {
  uklad: Uklad;
  U: number;
  R1: number;
  R2: number;
  przepalona: boolean;
  amp: MiejsceA | null;
  /** przepalony bezpiecznik: amperomierz jest przerwą */
  ampPrzerwa: boolean;
  volt: MiejsceV | null;
}

interface Wynik {
  /** napięcia i prądy żarówek */
  U1: number;
  I1: number;
  U2: number;
  I2: number;
  /** prąd źródła i napięcie na jego zaciskach */
  I: number;
  Uz: number;
  /** prąd płynący przez amperomierz i napięcie na woltomierzu */
  IA: number;
  UV: number;
  /** źródło doszło do granicy 20 A (zwarcie) */
  ograniczone: boolean;
}

/**
 * Obwód jako sieć oporów między węzłami. Puste gniazdo w przewodzie = przewód (węzły sklejone), miernik w gnieździe
 * = opór miernika. Biegun „−” ma potencjał 0, biegun „+” potencjał U; pozostałe potencjały z równań Kirchhoffa
 * (suma prądów w każdym węźle = 0), prądy z prawa Ohma.
 */
function rozwiaz(w: Wej): Wynik {
  const rodzic = new Map<string, string>();
  const korzen = (x: string): string => {
    let r = x;
    for (;;) {
      const p = rodzic.get(r);
      if (!p || p === r) return r;
      r = p;
    }
  };
  const zlacz = (a: string, b: string) => {
    const ra = korzen(a);
    const rb = korzen(b);
    if (ra !== rb) rodzic.set(ra, rb);
  };
  type El = { a: string; b: string; g: number; kto: "Z1" | "Z2" | "A" | "V" };
  const el: El[] = [];
  const gA = w.ampPrzerwa ? 0 : 1 / R_A;
  const gniazdo = (a: string, b: string, mA: MiejsceA | null, mV = false) => {
    if (mA && w.amp === mA) el.push({ a, b, g: gA, kto: "A" });
    else if (mV && w.volt === "szeregowo") el.push({ a, b, g: 1 / R_V, kto: "V" });
    else zlacz(a, b);
  };
  let z1: [string, string];
  let z2: [string, string] | null = null;
  // kolejność węzłów = droga elektronów od bieguna „−” (N) do „+” (P)
  if (w.uklad === "szeregowy") {
    gniazdo("N", "a", "glowny");
    gniazdo("b", "c", "miedzy");
    gniazdo("d", "e", null, true);
    gniazdo("e", "P", "powrot");
    z1 = ["a", "b"];
    z2 = ["c", "d"];
  } else if (w.uklad === "rownolegly") {
    gniazdo("N", "t", "glowny");
    gniazdo("t", "g1", "galaz1");
    gniazdo("t", "g2", "galaz2");
    gniazdo("q", "r", null, true);
    gniazdo("r", "P", "powrot");
    z1 = ["g1", "q"];
    z2 = ["g2", "q"];
  } else {
    gniazdo("N", "a", "glowny");
    gniazdo("b", "c", null, true);
    gniazdo("c", "P", "powrot");
    z1 = ["a", "b"];
  }
  el.push({ a: z1[0], b: z1[1], g: w.przepalona ? 0 : 1 / w.R1, kto: "Z1" });
  if (z2) el.push({ a: z2[0], b: z2[1], g: 1 / w.R2, kto: "Z2" });
  if (w.amp === "zarowka1") el.push({ a: z1[0], b: z1[1], g: gA, kto: "A" });
  if (w.volt === "zarowka1") el.push({ a: z1[0], b: z1[1], g: 1 / R_V, kto: "V" });
  if (w.volt === "zarowka2" && z2) el.push({ a: z2[0], b: z2[1], g: 1 / R_V, kto: "V" });
  if (w.volt === "bateria") el.push({ a: "N", b: "P", g: 1 / R_V, kto: "V" });

  const kN = korzen("N");
  const kP = korzen("P");
  const wezly: string[] = [];
  for (const e of el)
    for (const n of [korzen(e.a), korzen(e.b)]) if (n !== kN && n !== kP && !wezly.includes(n)) wezly.push(n);
  const n = wezly.length;
  // macierz przewodności [G | prawa strona]
  const M: number[][] = Array.from({ length: n }, () => Array.from({ length: n + 1 }, () => 0));
  for (let i = 0; i < n; i++) M[i]![i] = 1e-12; // znikomy upływ: węzeł „wiszący” nie psuje rachunku
  for (const e of el) {
    if (e.g <= 0) continue;
    const pary: [string, string][] = [
      [korzen(e.a), korzen(e.b)],
      [korzen(e.b), korzen(e.a)],
    ];
    for (const [x, y] of pary) {
      const ix = wezly.indexOf(x);
      if (ix < 0) continue;
      M[ix]![ix]! += e.g;
      const iy = wezly.indexOf(y);
      if (iy >= 0) M[ix]![iy]! -= e.g;
      else if (y === kP) M[ix]![n]! += e.g * w.U;
    }
  }
  // eliminacja Gaussa z wyborem elementu głównego
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r]![c]!) > Math.abs(M[p]![c]!)) p = r;
    [M[c], M[p]] = [M[p]!, M[c]!];
    const d = M[c]![c]! || 1e-30;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r]![c]! / d;
      if (f === 0) continue;
      for (let k = c; k <= n; k++) M[r]![k]! -= f * M[c]![k]!;
    }
  }
  const pot = (name: string): number => {
    const k = korzen(name);
    if (k === kN) return 0;
    if (k === kP) return w.U;
    const i = wezly.indexOf(k);
    return i < 0 ? 0 : M[i]![n]! / (M[i]![i]! || 1e-30);
  };
  const napiecie = (e: El) => pot(e.b) - pot(e.a);
  // prąd źródła: suma prądów elementów dotykających bieguna „+”
  let I = 0;
  for (const e of el) {
    const ka = korzen(e.a);
    const kb = korzen(e.b);
    if ((ka === kP) !== (kb === kP)) I += e.g * Math.abs(napiecie(e));
  }
  // źródło nie da więcej niż I_ZRODLA: sieć jest liniowa, więc wszystkie napięcia i prądy maleją w tym samym stosunku
  const k = I > I_ZRODLA ? I_ZRODLA / I : 1;
  const wynik: Wynik = { U1: 0, I1: 0, U2: 0, I2: 0, I: I * k, Uz: w.U * k, IA: 0, UV: 0, ograniczone: k < 1 };
  let z1policzona = false;
  for (const e of el) {
    const u = Math.abs(napiecie(e)) * k;
    if (e.kto === "Z1" && !z1policzona) {
      wynik.U1 = u;
      wynik.I1 = u * e.g;
      z1policzona = true;
    } else if (e.kto === "Z2") {
      wynik.U2 = u;
      wynik.I2 = u * e.g;
    } else if (e.kto === "A") wynik.IA = u * e.g;
    else if (e.kto === "V") wynik.UV = u;
  }
  return wynik;
}

/** Jasność żarówki 0–1 z mocy P = U·I: rośnie z mocą coraz wolniej i nigdy się nie „zatyka” (skala umowna). */
const jasnosc = (P: number) => (P <= 0 ? 0 : Math.sqrt(P / (P + P_POL)));

/* ───────────────────────── geometria schematu ───────────────────────── */

type Pt = [number, number];

interface Zar {
  x: number;
  y: number;
  /** żarówka w przewodzie pionowym */
  pion: boolean;
}

interface Kraw {
  id: "glowna" | "z1" | "most" | "g1a" | "g1b" | "g2";
  od: string;
  do: string;
  pts: Pt[];
  dl: number[]; // skumulowane długości
  len: number;
}

const D = 34; // odległość zacisków żarówki od jej środka
const MOST = 48; // odsunięcie miernika włączonego równolegle

function krawedz(id: Kraw["id"], od: string, dokad: string, pts: Pt[]): Kraw {
  const dl = [0];
  for (let i = 1; i < pts.length; i++) dl.push(dl[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { id, od, do: dokad, pts, dl, len: dl[dl.length - 1]! };
}

function punkt(k: Kraw, s: number): Pt {
  const t = clamp(s, 0, k.len);
  let i = 1;
  while (i < k.dl.length - 1 && k.dl[i]! < t) i++;
  const a = k.pts[i - 1]!;
  const b = k.pts[i]!;
  const seg = k.dl[i]! - k.dl[i - 1]! || 1;
  const f = (t - k.dl[i - 1]!) / seg;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

const sciezka = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");

/** Przewody miernika włączonego równolegle do żarówki (albo do źródła) i miejsce jego obudowy. */
function mostek(z: Zar): { pts: Pt[]; srodek: Pt } {
  if (z.pion)
    return {
      pts: [
        [z.x, z.y - D],
        [z.x - MOST, z.y - D],
        [z.x - MOST, z.y + D],
        [z.x, z.y + D],
      ],
      srodek: [z.x - MOST, z.y],
    };
  return {
    pts: [
      [z.x - D, z.y],
      [z.x - D, z.y - MOST],
      [z.x + D, z.y - MOST],
      [z.x + D, z.y],
    ],
    srodek: [z.x, z.y - MOST],
  };
}

function geometria(W: number, uklad: Uklad, zM: boolean) {
  const w = Math.min(W - 86, 440);
  const x0 = (W - w) / 2 + 3;
  const x1 = x0 + w;
  const yT = zM ? 124 : 104;
  const yB = zM ? 322 : 300;
  const yc = (yT + yB) / 2;
  const yZ = zM ? yT + 100 : yc;
  let z1: Zar;
  let z2: Zar | null = null;
  const gniazdaA: Partial<Record<MiejsceA, Pt>> = {};
  let vSzer: Pt;
  const kraw: Kraw[] = [];
  let wezly: Pt[] = [];
  if (uklad === "szeregowy") {
    z1 = { x: x0 + 0.4 * w, y: yT, pion: false };
    z2 = { x: x0 + 0.8 * w, y: yT, pion: false };
    gniazdaA.glowny = [x0 + 0.17 * w, yT];
    gniazdaA.miedzy = [x0 + 0.6 * w, yT];
    gniazdaA.powrot = [x0 + 0.5 * w, yB];
    vSzer = [x1, yc];
    kraw.push(
      krawedz("z1", "L", "R", [
        [z1.x - D, yT],
        [z1.x + D, yT],
      ]),
      krawedz("glowna", "R", "L", [
        [z1.x + D, yT],
        [x1, yT],
        [x1, yB],
        [x0, yB],
        [x0, yT],
        [z1.x - D, yT],
      ]),
    );
  } else if (uklad === "rownolegly") {
    const xb = x0 + 0.52 * w;
    z1 = { x: xb, y: yZ, pion: true };
    z2 = { x: x1, y: yZ, pion: true };
    gniazdaA.glowny = [x0 + 0.26 * w, yT];
    gniazdaA.galaz1 = [xb, yT + 36];
    gniazdaA.galaz2 = [x1, yT + 36];
    gniazdaA.powrot = [x0 + 0.2 * w, yB];
    vSzer = [x0 + 0.39 * w, yB];
    wezly = [
      [xb, yT],
      [xb, yB],
    ];
    kraw.push(
      krawedz("glowna", "JB", "JT", [
        [xb, yB],
        [x0, yB],
        [x0, yT],
        [xb, yT],
      ]),
      krawedz("g1a", "JT", "L", [
        [xb, yT],
        [xb, yZ - D],
      ]),
      krawedz("z1", "L", "R", [
        [xb, yZ - D],
        [xb, yZ + D],
      ]),
      krawedz("g1b", "R", "JB", [
        [xb, yZ + D],
        [xb, yB],
      ]),
      krawedz("g2", "JT", "JB", [
        [xb, yT],
        [x1, yT],
        [x1, yB],
        [xb, yB],
      ]),
    );
  } else {
    z1 = { x: x1, y: yZ, pion: true };
    gniazdaA.glowny = [x0 + 0.4 * w, yT];
    gniazdaA.powrot = [x0 + 0.28 * w, yB];
    vSzer = [x0 + 0.68 * w, yB];
    kraw.push(
      krawedz("z1", "L", "R", [
        [x1, yZ - D],
        [x1, yZ + D],
      ]),
      krawedz("glowna", "R", "L", [
        [x1, yZ + D],
        [x1, yB],
        [x0, yB],
        [x0, yT],
        [x1, yT],
        [x1, yZ - D],
      ]),
    );
  }
  const mostZ1 = mostek(z1);
  const mostZ2 = z2 ? mostek(z2) : null;
  const mostBat: { pts: Pt[]; srodek: Pt } = {
    pts: [
      [x0, yc - 46],
      [x0 + MOST, yc - 46],
      [x0 + MOST, yc + 46],
      [x0, yc + 46],
    ],
    srodek: [x0 + MOST, yc],
  };
  return { w, x0, x1, yT, yB, yc, z1, z2, gniazdaA, vSzer, kraw, wezly, mostZ1, mostZ2, mostBat };
}

type Geo = ReturnType<typeof geometria>;

/* ───────────────────────── elektrony ───────────────────────── */

const ODSTEP = 20; // odstęp kropek w przewodzie [jedn. viewBox]
const PREDKOSC = 70; // jedn. viewBox na sekundę na każdy amper
const I_PRED_MAX = 6; // powyżej tego prądu kropki już nie przyspieszają (zwarcie)
const CZAS_RUCHU = 20; // po tylu sekundach bez zmian ruch sam się zatrzymuje

interface Czastka {
  e: number;
  s: number;
}

function zasiej(kraw: Kraw[]): Czastka[] {
  const out: Czastka[] = [];
  kraw.forEach((k, e) => {
    const n = Math.max(1, Math.round(k.len / ODSTEP));
    for (let i = 0; i < n; i++) out.push({ e, s: ((i + 0.5) * k.len) / n });
  });
  return out;
}

function pradKrawedzi(id: Kraw["id"], s: Wynik, uklad: Uklad, mostA: boolean): number {
  const most = mostA ? s.IA : 0;
  switch (id) {
    case "z1":
      return s.I1;
    case "most":
      return most;
    case "g1a":
    case "g1b":
      return s.I1 + most;
    case "g2":
      return s.I2;
    case "glowna":
      return uklad === "szeregowy" ? s.I2 : uklad === "rownolegly" ? s.I1 + most + s.I2 : s.I1 + most;
  }
}

/* ───────────────────────── zapis liczb ───────────────────────── */

const ZNAK = (v: number, d: number) => (Math.abs(Math.round(v * 10 ** d) / 10 ** d - v) <= 6e-4 * Math.abs(v) + 1e-9 ? "=" : "≈");
const miejscaI = (i: number) => (Math.abs(i) < 0.0995 && Math.abs(i) >= 0.0005 ? 3 : 2);
const ampery = (i: number) => `${liczba(i, miejscaI(i))} A`;
const wolty = (u: number) => `${liczba(u, 2)} V`;
const omy = (r: number) => `${liczba(r, 2)} Ω`;
const waty = (p: number) => `${liczba(p, 2)} W`;
/** Dwa składniki zaokrąglone tak, żeby ich suma zgadzała się z zaokrągloną całością. */
function para(a: number, b: number): [number, number] {
  const r = (v: number) => Math.round(v * 100) / 100;
  const ra = r(a);
  return [ra, r(r(a + b) - ra)];
}

/* ───────────────────────── rysunki elementów ───────────────────────── */

function Zarowka({ z, j, przepalona, halo }: { z: Zar; j: number; przepalona: boolean; halo: string }) {
  const zar = przepalona ? F.dim : j < 0.02 ? "#6c6a8c" : `rgb(${Math.round(150 + 105 * j)},${Math.round(140 + 100 * j)},${Math.round(150 + 40 * j)})`;
  return (
    <g transform={`translate(${z.x} ${z.y})${z.pion ? " rotate(90)" : ""}`}>
      {j > 0.02 && <circle r={26 + 30 * j} fill={`url(#${halo})`} opacity={0.3 + 0.6 * j} pointerEvents="none" />}
      <circle r={24} fill={KOL.szklo} stroke={przepalona ? F.dim : F.metal} strokeWidth={2} />
      <circle r={22} fill={KOL.swiatlo} opacity={0.9 * j} pointerEvents="none" />
      {przepalona ? (
        <g stroke={zar} strokeWidth={2.2} fill="none" strokeLinecap="round">
          <path d="M-24 0 L-13 0 L-8 -8 L-4 -1" />
          <path d="M5 -6 L8 -8 L13 0 L24 0" />
          <path d="M-3 7 L3 13 M3 7 L-3 13" stroke={KOL.awaria} strokeWidth={2.4} />
        </g>
      ) : (
        <path d="M-24 0 L-13 0 L-8 -8 L-3 4 L3 -8 L8 4 L13 0 L24 0" stroke={zar} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
}

function Bateria({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 14} y={y - 30} width={28} height={60} rx={7} fill="#1d1c36" stroke={F.metal} strokeWidth={2} />
      <rect x={x - 6} y={y - 36} width={12} height={7} rx={2} fill={F.metal} />
      {/* biegun „−” u góry (niebieski), „+” na dole (różowy) – kod kolorów ładunków jak w całej fizyce */}
      <rect x={x - 14} y={y - 30} width={28} height={22} rx={7} fill={F.minus} opacity={0.3} />
      <rect x={x - 14} y={y + 8} width={28} height={22} rx={7} fill={F.plus} opacity={0.3} />
      <text x={x} y={y - 14} textAnchor="middle" fontSize={19} fontWeight={800} fill={F.minus} fontFamily={FONT}>
        −
      </text>
      <text x={x} y={y + 25} textAnchor="middle" fontSize={18} fontWeight={800} fill={F.plus} fontFamily={FONT}>
        +
      </text>
    </g>
  );
}

function Miernik({ p, litera, kolor, przerwany = false, duch = false }: { p: Pt; litera: string; kolor: string; przerwany?: boolean; duch?: boolean }) {
  const c = przerwany ? KOL.awaria : kolor;
  return (
    <g pointerEvents="none">
      <circle cx={p[0]} cy={p[1]} r={19} fill={KOL.tlo} fillOpacity={duch ? 0.82 : 1} stroke={c} strokeWidth={duch ? 1.8 : 2.6} strokeDasharray={duch ? "5 4" : undefined} />
      <text x={p[0]} y={p[1]} dy="0.36em" textAnchor="middle" fontSize={19} fontWeight={800} fill={c} fillOpacity={duch ? 0.75 : 1} fontFamily={FONT}>
        {litera}
      </text>
      {przerwany && <path d={`M${p[0] - 12} ${p[1] + 12} L${p[0] + 12} ${p[1] - 12}`} stroke={c} strokeWidth={2.6} strokeLinecap="round" />}
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function LaboratoriumObwodow() {
  const scene = useScene();
  const ukladRaw = String(useSceneValue("uklad", "jedna"));
  const uklad: Uklad = ukladRaw === "szeregowy" || ukladRaw === "rownolegly" ? ukladRaw : "jedna";
  const U = clamp(Number(useSceneValue("napiecie", 4.5)) || 0, 0, 24);
  const R1 = clamp(Number(useSceneValue("opor1", 15)) || 15, 1, 200);
  const R2 = clamp(Number(useSceneValue("opor2", 15)) || 15, 1, 200);
  const przepalona = !!useSceneValue("przepalona", false);
  const ruch = !!useSceneValue("ruch", true);
  const zM = !!useSceneValue("mierniki", false);
  const zMoca = !!useSceneValue("moc", false);
  const ampIn = String(useSceneValue("amperomierz", "brak"));
  const voltIn = String(useSceneValue("woltomierz", "brak"));
  const toolIn = String(useSceneValue("narzedzie", ""));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const widoczny = useWidoczny(svgRef);
  const W = viewWidth(size, H, 380, 720, 500);
  const haloId = `lo-halo-${useId().replace(/[^a-z0-9]/gi, "")}`;

  /* ── mierniki: wpięcia lokalne, wracają do ustawień kroku ── */
  const kluczLok = `${uklad}|${ampIn}|${voltIn}|${toolIn}`;
  const [ampL, setAmp] = useKrokLokalny<string>(ampIn, kluczLok);
  const [voltL, setVolt] = useKrokLokalny<string>(voltIn, kluczLok);
  const [toolL, setTool] = useKrokLokalny<string>(toolIn, kluczLok);
  const amp: MiejsceA | null = zM && (MIEJSCA_A[uklad] as string[]).includes(ampL) ? (ampL as MiejsceA) : null;
  const volt: MiejsceV | null = zM && (MIEJSCA_V[uklad] as string[]).includes(voltL) ? (voltL as MiejsceV) : null;
  const tool = zM && (toolL === "A" || toolL === "V") ? toolL : "";

  // przepalony bezpiecznik amperomierza – pamiętany dla konkretnego wpięcia (przełożenie miernika = nowy bezpiecznik)
  const kluczA = `${scene.step}|${uklad}|${amp ?? "-"}`;
  const [przepalonyDla, setPrzepalonyDla] = useState<string | null>(null);
  const przepalony = amp !== null && przepalonyDla === kluczA;

  const wej: Wej = { uklad, U, R1, R2, przepalona, amp, ampPrzerwa: przepalony, volt };
  const sol = useMemo(() => rozwiaz(wej), [uklad, U, R1, R2, przepalona, amp, przepalony, volt]); // eslint-disable-line react-hooks/exhaustive-deps
  const zwarcie = amp !== null && !przepalony && sol.IA > I_BEZPIECZNIKA;

  const ruchomo = scene.motion > 0;
  useEffect(() => {
    if (!zwarcie) return;
    if (!ruchomo) {
      setPrzepalonyDla(kluczA);
      return;
    }
    const id = window.setTimeout(() => setPrzepalonyDla(kluczA), 1700);
    return () => window.clearTimeout(id);
  }, [zwarcie, kluczA, ruchomo]);

  /* ── geometria i elektrony ── */
  const mostA = amp === "zarowka1";
  const geo = useMemo(() => geometria(W, uklad, zM), [W, uklad, zM]);
  const kraw = useMemo<Kraw[]>(() => (mostA ? [...geo.kraw, krawedz("most", "L", "R", geo.mostZ1.pts)] : geo.kraw), [geo, mostA]);
  const ziarna = useMemo(() => zasiej(kraw), [kraw]);
  const prady = kraw.map((k) => pradKrawedzi(k.id, sol, uklad, mostA));

  const kropki = useRef<SVGGElement>(null);
  const czastki = useRef<Czastka[]>([]);
  const akum = useRef<number[]>([]);
  const dane = useRef({ kraw, prady });
  dane.current = { kraw, prady };
  useEffect(() => {
    czastki.current = ziarna.map((z) => ({ ...z }));
    akum.current = kraw.map(() => 0);
    // kropki wracają na miejsca startowe także w DOM (React nie nadpisuje atrybutów, których sam nie zmienił)
    const g = kropki.current;
    ziarna.forEach((z, i) => {
      const p = punkt(kraw[z.e]!, z.s);
      g?.children[i]?.setAttribute("cx", p[0].toFixed(1));
      g?.children[i]?.setAttribute("cy", p[1].toFixed(1));
    });
  }, [ziarna, kraw]);

  // ruch: po każdej zmianie w obwodzie scena włącza go na CZAS_RUCHU sekund, potem sama wyłącza
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const czas = useRef(0);
  const [sek, setSek] = useState(0);
  const zmiana = `${uklad}|${U}|${R1}|${R2}|${przepalona}|${amp}|${volt}|${przepalony}|${scene.step}`;
  useEffect(() => {
    czas.current = 0;
    setSek(0);
    setValue.current("ruch", true);
  }, [zmiana]);
  useEffect(() => {
    if (ruch && czas.current >= CZAS_RUCHU) {
      czas.current = 0;
      setSek(0);
    }
  }, [ruch]);

  usePetla(ruchomo && ruch && widoczny, (dt) => {
    const { kraw: K, prady: P } = dane.current;
    const g = kropki.current;
    const cz = czastki.current;
    for (let i = 0; i < cz.length; i++) {
      const c = cz[i]!;
      let k = K[c.e];
      if (!k) continue;
      const v = PREDKOSC * Math.min(P[c.e] ?? 0, I_PRED_MAX);
      if (v < 0.02) continue;
      c.s += v * dt;
      for (let straz = 0; c.s >= k.len && straz < 4; straz++) {
        // koniec przewodu: w węźle kropka wybiera gałąź w stosunku prądów (kolejno, bez losowania)
        const wezel: string = k.do;
        let suma = 0;
        for (let j = 0; j < K.length; j++) if (K[j]!.od === wezel && (P[j] ?? 0) > 1e-5) suma += P[j]!;
        if (suma <= 0) {
          c.s = k.len - 0.01;
          break;
        }
        let wybor = -1;
        for (let j = 0; j < K.length; j++) {
          if (K[j]!.od !== wezel || (P[j] ?? 0) <= 1e-5) continue;
          akum.current[j] = (akum.current[j] ?? 0) + P[j]! / suma;
          if (wybor < 0 || akum.current[j]! > akum.current[wybor]!) wybor = j;
        }
        akum.current[wybor]! -= 1;
        c.s -= k.len;
        c.e = wybor;
        k = K[wybor]!;
      }
      const el = g?.children[i];
      if (el) {
        const p = punkt(k, c.s);
        el.setAttribute("cx", p[0].toFixed(1));
        el.setAttribute("cy", p[1].toFixed(1));
      }
    }
    czas.current += dt;
    if (zMoca) {
      const s = Math.min(CZAS_RUCHU, Math.floor(czas.current));
      setSek((old) => (old === s ? old : s));
    }
    if (czas.current >= CZAS_RUCHU) setValue.current("ruch", false);
  });

  /* ── wielkości do pokazania ── */
  const P1 = sol.U1 * sol.I1;
  const P2 = sol.U2 * sol.I2;
  const dwie = uklad !== "jedna";
  const j1 = przepalona ? 0 : jasnosc(P1);
  const j2 = jasnosc(P2);
  const vSzer = volt === "szeregowo";
  const Rz = sol.I > 1e-9 ? sol.Uz / sol.I : Infinity;
  const [u1, u2] = para(sol.U1, sol.U2);
  const [i1, i2] = para(sol.I1, sol.I2);

  /* ── komunikaty nad schematem (krótkie – muszą się mieścić na telefonie) ── */
  const mierzyZ1 = volt === "zarowka1" && amp !== null && amp !== "zarowka1" && (uklad !== "rownolegly" || amp === "galaz1") && sol.IA > 1e-6;
  let linie: { t: string; k: string }[] = [];
  if (zwarcie)
    linie = [
      { t: "Zwarcie! Prąd płynie przez amperomierz.", k: KOL.awaria },
      { t: `I ${ZNAK(sol.IA, 1)} ${liczba(sol.IA, 1)} A > ${I_BEZPIECZNIKA} A – za dużo dla bezpiecznika`, k: KOL.awaria },
    ];
  else if (przepalony)
    linie = [
      { t: `Bezpiecznik miernika (${I_BEZPIECZNIKA} A) przepalony.`, k: KOL.awaria },
      { t: "Amperomierz jest teraz przerwą – wyjmij go.", k: F.muted },
    ];
  else if (vSzer)
    linie = [
      { t: `Woltomierz ma ${liczba(R_V / 1e6, 0)} MΩ – to prawie przerwa.`, k: KOL.awaria },
      { t: `I = ${amper(sol.I)} – ${dwie ? "żarówki nie świecą" : "żarówka nie świeci"}`, k: F.muted },
    ];
  else if (mostA && uklad === "szeregowy")
    linie = [
      { t: "Prąd omija żarówkę 1 przez amperomierz.", k: KOL.awaria },
      { t: `Na żarówce 2 całe napięcie: ${wolty(sol.U2)}`, k: F.muted },
    ];
  else if (przepalona)
    linie =
      uklad === "rownolegly"
        ? [
            { t: "Żarówka 1 przepalona: gałąź 1 przerwana.", k: KOL.awaria },
            { t: "Żarówka 2 ma własną drogę – świeci dalej.", k: F.muted },
          ]
        : [
            { t: "Żarówka 1 przepalona – obwód przerwany.", k: KOL.awaria },
            { t: "Nie ma innej drogi: prąd nie płynie.", k: F.muted },
          ];
  else if (zM) {
    if (!amp && !volt) linie = [{ t: tool ? "Kliknij przerywane kółko w obwodzie." : "Wybierz miernik, potem miejsce w obwodzie.", k: F.muted }];
    else if (mierzyZ1)
      linie = [
        { t: "Dwa mierniki naraz – policz opór żarówki:", k: F.muted },
        { t: `R = U : I = ${wolty(sol.UV)} : ${ampery(sol.IA)} ${ZNAK(sol.UV / sol.IA, 2)} ${omy(sol.UV / sol.IA)}`, k: F.text },
      ];
    else {
      if (amp) linie.push({ t: `Amperomierz mierzy ${CO_MIERZY_A[uklad][amp] ?? "prąd"}.`, k: KOL.prad });
      if (volt) linie.push({ t: `Woltomierz mierzy napięcie ${volt === "bateria" ? "źródła" : !dwie ? "na żarówce" : volt === "zarowka2" ? "na żarówce 2" : "na żarówce 1"}.`, k: KOL.napiecie });
    }
  } else if (zMoca)
    linie = [
      { t: `I = U : R = ${wolty(U)} : ${omy(R1)} ${ZNAK(sol.I1, 2)} ${ampery(sol.I1)}`, k: F.text },
      { t: `P = U · I = ${wolty(sol.U1)} · ${ampery(sol.I1)} ${ZNAK(P1, 2)} ${waty(P1)}`, k: KOL.energia },
    ];
  else if (uklad === "jedna") linie = [{ t: `I = U : R = ${wolty(U)} : ${omy(R1)} ${ZNAK(sol.I1, miejscaI(sol.I1))} ${ampery(sol.I1)}`, k: F.text }];
  else if (uklad === "szeregowy")
    linie = [
      { t: `prąd: wszędzie ten sam, ${ZNAK(sol.I, miejscaI(sol.I)) === "=" ? "" : "ok. "}${ampery(sol.I)}`, k: KOL.prad },
      { t: `napięcia: ${wolty(u1)} + ${wolty(u2)} = ${wolty(u1 + u2)}`, k: KOL.napiecie },
    ];
  else
    linie = [
      { t: `napięcie: na każdej gałęzi ${wolty(sol.Uz)}`, k: KOL.napiecie },
      { t: `prądy: ${liczba(i1, 2)} A + ${liczba(i2, 2)} A = ${liczba(i1 + i2, 2)} A`, k: KOL.prad },
    ];

  /* ── wpinanie mierników ── */
  const wepnijA = (m: MiejsceA) => {
    setAmp(amp === m ? "brak" : m);
    if (m === "zarowka1" && volt === "zarowka1") setVolt("brak");
  };
  const wepnijV = (m: MiejsceV) => {
    setVolt(volt === m ? "brak" : m);
    if (m === "zarowka1" && amp === "zarowka1") setAmp("brak");
  };
  const miejsceV = (m: MiejsceV): { pts: Pt[] | null; srodek: Pt } =>
    m === "szeregowo" ? { pts: null, srodek: geo.vSzer } : m === "bateria" ? geo.mostBat : m === "zarowka2" && geo.mostZ2 ? geo.mostZ2 : geo.mostZ1;
  const miejsceA = (m: MiejsceA): { pts: Pt[] | null; srodek: Pt } => (m === "zarowka1" ? geo.mostZ1 : { pts: null, srodek: geo.gniazdaA[m] ?? [0, 0] });

  const gniazdo = (key: string, aria: string, m: { pts: Pt[] | null; srodek: Pt }, litera: string, kolor: string, zajete: boolean, on: () => void) => (
    <g
      key={key}
      className="g1-btn"
      role="button"
      tabIndex={0}
      aria-label={aria}
      style={{ cursor: "pointer", outline: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        on();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          on();
        }
      }}
    >
      <circle cx={m.srodek[0]} cy={m.srodek[1]} r={24} fill="transparent" />
      {!zajete && m.pts && <path d={sciezka(m.pts)} fill="none" stroke={kolor} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.7} />}
      {!zajete && <Miernik p={m.srodek} litera={litera} kolor={kolor} duch />}
    </g>
  );

  /* ── tabela bilansu ── */
  const wiersze: { nazwa: ReactNode; R: string; U: string; I: string; P: string }[] = [];
  wiersze.push({
    nazwa: dwie ? "żarówka 1" : "żarówka",
    R: przepalona ? "przerwa" : omy(R1),
    U: wolty(uklad === "szeregowy" ? u1 : sol.U1),
    I: uklad === "rownolegly" ? `${liczba(i1, 2)} A` : ampery(sol.I1),
    P: waty(P1),
  });
  if (dwie) {
    wiersze.push({
      nazwa: "żarówka 2",
      R: omy(R2),
      U: wolty(uklad === "szeregowy" ? u2 : sol.U2),
      I: uklad === "rownolegly" ? `${liczba(i2, 2)} A` : ampery(sol.I2),
      P: waty(P2),
    });
    wiersze.push({
      nazwa: "cały obwód",
      R: Number.isFinite(Rz) ? omy(Rz) : "przerwa",
      U: wolty(sol.Uz),
      I: uklad === "rownolegly" ? `${liczba(i1 + i2, 2)} A` : ampery(sol.I),
      P: waty(sol.Uz * sol.I),
    });
  }
  const kolumny: ("R" | "U" | "I" | "P")[] = zMoca ? ["R", "U", "I", "P"] : ["R", "U", "I"];
  const kolKolor = { R: F.muted, U: KOL.napiecie, I: KOL.prad, P: KOL.energia } as const;
  const tabX0 = Math.max(12, W / 2 - 250);
  const tabX1 = Math.min(W - 12, W / 2 + 250);
  const tabW = tabX1 - tabX0;
  const etyk = 98;
  const kolX = (i: number) => tabX0 + etyk + ((tabW - etyk) * (i + 1)) / kolumny.length - 6;
  const tabY = geo.yB + 32;
  const wierszH = 22;
  const krotkie = (tabW - etyk) / kolumny.length < 86;
  const NAGLOWEK = { R: "opór R", U: "napięcie U", I: "prąd I", P: "moc P" } as const;

  const { x0, x1, yT, yB, yc, z1, z2 } = geo;
  const karty: { id: "A" | "V"; x: number; nazwa: string; kolor: string }[] = zM
    ? [
        { id: "A", x: 10, nazwa: "amperomierz", kolor: KOL.prad },
        { id: "V", x: W / 2 + 5, nazwa: "woltomierz", kolor: KOL.napiecie },
      ]
    : [];
  const kartaW = W / 2 - 15;
  const kartaY = 368;
  const tagZar = (z: Zar): { x: number; y: number; kotwica: "middle" | "end" } =>
    z.pion ? (z.x > W - 90 ? { x: z.x + 26, y: z.y + (zM ? 60 : 58), kotwica: "end" } : { x: z.x, y: z.y + (zM ? 60 : 58), kotwica: "middle" }) : { x: z.x, y: z.y + 46, kotwica: "middle" };
  const t1 = tagZar(z1);
  const t2 = z2 ? tagZar(z2) : null;

  const opis =
    `Obwód: ${uklad === "jedna" ? "jedna żarówka" : uklad === "szeregowy" ? "dwie żarówki szeregowo" : "dwie żarówki równolegle"}, napięcie ${wolty(U)}. ` +
    `Prąd źródła ${amper(sol.I)}.` +
    (amp ? ` Amperomierz: ${przepalony ? "przepalony bezpiecznik" : amper(sol.IA)}.` : "") +
    (volt ? ` Woltomierz: ${wolt(sol.UV)}.` : "");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>
      <defs>
        <radialGradient id={haloId}>
          <stop offset="0%" stopColor={KOL.swiatlo} stopOpacity={0.85} />
          <stop offset="45%" stopColor={KOL.swiatlo} stopOpacity={0.28} />
          <stop offset="100%" stopColor={KOL.swiatlo} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* ── komunikaty / prawa ── */}
      <SvgPart id="bilans" anchor={[W - 28, 30]}>
        <rect x={8} y={4} width={W - 16} height={54} fill="transparent" />
        {linie.map((l, i) => (
          <text key={i} x={W / 2} y={linie.length === 1 ? 36 : 24 + i * 23} textAnchor="middle" fontSize={W < 430 ? FS : 16.5} fontWeight={i === 0 ? 650 : 500} fill={l.k} fontFamily={FONT} pointerEvents="none">
            {l.t}
          </text>
        ))}
      </SvgPart>

      {/* ── przewody ── */}
      <SvgPart id="przewody" anchor={[x0, yT]}>
        {kraw.map((k) => (
          <g key={k.id}>
            <path d={sciezka(k.pts)} fill="none" stroke="transparent" strokeWidth={16} />
            <path d={sciezka(k.pts)} fill="none" stroke={k.id === "most" ? KOL.prad : KOL.przewod} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" opacity={k.id === "most" ? 0.75 : 1} />
          </g>
        ))}
        {geo.wezly.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={5} fill={KOL.przewod} />
        ))}
      </SvgPart>

      {/* ── elektrony ── */}
      <SvgPart id="ladunki" anchor={[x0, yB]}>
        <path d={`M${x0 + 16} ${yB} L${x0 + geo.w * 0.5} ${yB}`} stroke="transparent" strokeWidth={18} fill="none" />
        <g ref={kropki} pointerEvents="none">
          {ziarna.map((c, i) => {
            const p = punkt(kraw[c.e]!, c.s);
            return <circle key={i} cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={3.3} fill={KOL.prad} />;
          })}
        </g>
      </SvgPart>

      {/* ── źródło ── */}
      <SvgPart id="bateria" anchor={[x0 - 16, yc - 58]}>
        <Bateria x={x0} y={yc} />
        <Tabliczka x={x0 - 40} y={yc + 62} szer={92} kotwica="start" kolor={KOL.napiecie}>
          {`U = ${wolty(U)}`}
        </Tabliczka>
      </SvgPart>

      {/* ── żarówki ── */}
      <SvgPart id="zarowka-1" anchor={z1.pion ? [z1.x + 32, z1.y - 26] : [z1.x + 34, z1.y + 26]}>
        <Zarowka z={z1} j={j1} przepalona={przepalona} halo={haloId} />
        <Tabliczka x={t1.x} y={t1.y} szer={przepalona ? 104 : 96} kotwica={t1.kotwica} kolor={przepalona ? KOL.awaria : F.text}>
          {przepalona ? "przepalona" : `R${dwie ? "₁" : ""} = ${omy(R1)}`}
        </Tabliczka>
      </SvgPart>
      {z2 && t2 && (
        <SvgPart id="zarowka-2" anchor={z2.pion ? [z2.x - 34, z2.y - 26] : [z2.x + 34, z2.y + 26]}>
          <Zarowka z={z2} j={j2} przepalona={false} halo={haloId} />
          <Tabliczka x={t2.x} y={t2.y} szer={96} kotwica={t2.kotwica}>
            {`R₂ = ${omy(R2)}`}
          </Tabliczka>
        </SvgPart>
      )}

      {/* ── mierniki wpięte w obwód ── */}
      {volt &&
        (() => {
          const m = miejsceV(volt);
          return (
            <g pointerEvents="none">
              {m.pts && <path d={sciezka(m.pts)} fill="none" stroke={KOL.napiecie} strokeWidth={1.8} strokeLinejoin="round" opacity={0.85} />}
              <Miernik p={m.srodek} litera="V" kolor={KOL.napiecie} />
            </g>
          );
        })()}
      {amp && <Miernik p={miejsceA(amp).srodek} litera="A" kolor={KOL.prad} przerwany={przepalony} />}

      {/* ── gniazda wybranego miernika ── */}
      {tool === "A" && MIEJSCA_A[uklad].map((m) => gniazdo(`a-${m}`, `Amperomierz: ${OPIS_A[m]}`, miejsceA(m), "A", KOL.prad, amp === m, () => wepnijA(m)))}
      {tool === "V" && MIEJSCA_V[uklad].map((m) => gniazdo(`v-${m}`, `Woltomierz: ${OPIS_V[m]}`, miejsceV(m), "V", KOL.napiecie, volt === m, () => wepnijV(m)))}

      {/* ── karty mierników ── */}
      {karty.map((k) => {
        const wpiety = k.id === "A" ? amp !== null : volt !== null;
        const wybrany = tool === k.id;
        const odczyt = k.id === "A" ? (przepalony ? "– – –" : amper(sol.IA)) : wolt(sol.UV);
        const alarm = k.id === "A" && (zwarcie || przepalony);
        return (
          <SvgPart key={k.id} id={k.id === "A" ? "amperomierz" : "woltomierz"} anchor={[k.x + kartaW - 22, kartaY + 16]}>
            <Przycisk x={k.x} y={kartaY} w={kartaW} h={60} aria={k.id === "A" ? "Amperomierz" : "Woltomierz"} kolor={wybrany ? KOL.energia : k.kolor} wypelnienie={wybrany ? 0.16 : 0.07} onClick={() => setTool(wybrany ? "" : k.id)}>
              <circle cx={k.x + 27} cy={kartaY + 30} r={16} fill={KOL.tlo} stroke={alarm ? KOL.awaria : k.kolor} strokeWidth={2.4} pointerEvents="none" />
              <text x={k.x + 27} y={kartaY + 30} dy="0.36em" textAnchor="middle" fontSize={17} fontWeight={800} fill={alarm ? KOL.awaria : k.kolor} fontFamily={FONT} pointerEvents="none">
                {k.id}
              </text>
              <text x={k.x + 52} y={kartaY + 23} fontSize={FS} fill={wybrany ? KOL.energia : F.muted} fontFamily={FONT} pointerEvents="none">
                {wybrany ? "wybierz miejsce" : k.nazwa}
              </text>
              <text x={k.x + 52} y={kartaY + 48} fontSize={wpiety ? 21 : FS} fontWeight={wpiety ? 700 : 500} fill={!wpiety ? F.dim : alarm ? KOL.awaria : k.kolor} fontFamily={wpiety ? MONO : FONT} pointerEvents="none">
                {wpiety ? odczyt : "odłożony"}
              </text>
            </Przycisk>
          </SvgPart>
        );
      })}

      {/* ── tabela: opór, napięcie, prąd (i moc) ── */}
      {!zM && (
        <SvgPart id="tabela" anchor={[tabX0 + 6, tabY - 12]}>
          <rect x={tabX0} y={tabY - 16} width={tabW} height={(wiersze.length + 1) * wierszH + 8} rx={10} fill={F.panel} stroke={F.line} />
          <g fontFamily={FONT} fontSize={FS} pointerEvents="none">
            {kolumny.map((c, i) => (
              <text key={c} x={kolX(i)} y={tabY} dy="0.36em" textAnchor="end" fontWeight={700} fill={kolKolor[c]}>
                {krotkie ? c : NAGLOWEK[c]}
              </text>
            ))}
            {wiersze.map((r, ri) => {
              const y = tabY + (ri + 1) * wierszH;
              const calosc = dwie && ri === 2;
              return (
                <g key={ri}>
                  {calosc && <line x1={tabX0 + 8} x2={tabX1 - 8} y1={y - wierszH / 2} y2={y - wierszH / 2} stroke={F.line} />}
                  <text x={tabX0 + 10} y={y} dy="0.36em" fill={calosc ? F.text : F.muted} fontWeight={calosc ? 650 : 500}>
                    {r.nazwa}
                  </text>
                  {kolumny.map((c, i) => (
                    <text key={c} x={kolX(i)} y={y} dy="0.36em" textAnchor="end" fill={c === "R" ? F.text : kolKolor[c]} fontWeight={calosc ? 700 : 500} style={{ fontVariantNumeric: "tabular-nums" }}>
                      {r[c]}
                    </text>
                  ))}
                </g>
              );
            })}
          </g>
          {zMoca && (
            <text x={W / 2} y={tabY + (wiersze.length + 1) * wierszH + 22} textAnchor="middle" fontSize={FS} fontWeight={600} fill={KOL.energia} fontFamily={FONT} pointerEvents="none">
              {`po ${sek} s:  E = P · t = ${waty(P1)} · ${sek} s ${ZNAK(P1 * sek, 1)} ${liczba(P1 * sek, 1)} J`}
            </text>
          )}
        </SvgPart>
      )}
      {!zM && !dwie && !zMoca && (
        <text x={W / 2} y={tabY + 2 * wierszH + 30} textAnchor="middle" fontSize={FS} fill={F.muted} fontFamily={FONT} pointerEvents="none">
          {sol.I1 > 1e-6 ? `R = U : I = ${wolty(sol.U1)} : ${ampery(sol.I1)} ${ZNAK(sol.U1 / sol.I1, 2)} ${omy(sol.U1 / sol.I1)}` : "R = U : I – bez prądu nie da się policzyć"}
        </text>
      )}
    </SvgStage>
  );
}
