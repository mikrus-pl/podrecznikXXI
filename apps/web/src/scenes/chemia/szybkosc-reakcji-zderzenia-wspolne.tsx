/**
 * Pomocnik sceny `chemia/szybkosc-reakcji-zderzenia` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * - `DOSWIADCZENIA` – pięć doświadczeń z lekcji (te same liczby co w tabelach):
 *     pomiar        – kreda + ocet, objętość CO₂ odczytywana co 10 s: 0, 22, 38, 48, 53, 55, 55 cm³ (lekcja „Laboratorium…”),
 *     temperatura   – czas zaniku tabletki musującej: 10 °C 120 s, 20 °C 62 s, 40 °C 25 s, 60 °C 12 s,
 *     stezenie      – czas zebrania 50 cm³ CO₂ (1 g kredy, 50 cm³ octu): 3% 88 s, 6% 45 s, 10% 26 s,
 *     rozdrobnienie – czas zaniku 2 g CaCO₃ w 10% occie: bryłka 145 s, grudki 64 s, proszek 19 s,
 *     katalizator   – tlen z 20 cm³ 3% H₂O₂: bez dodatku < 1 cm³ w 15 s, MnO₂ 50 cm³ już po 8 s, ziemniak 42 cm³ w 15 s.
 *   Kształt krzywej między pomiarami jest modelem (gładka krzywa przez punkty z tabeli albo „zwalniający” przebieg),
 *   końce przebiegów – dokładnie z tabel.
 * - `bryly` – ciało stałe w powiększeniu (kreda, tabletka, ziarna katalizatora) przy danym stopniu przereagowania,
 * - `nowaSym` / `krok` – deterministyczny model drobinowy: drobiny odbijają się od ścianek i od ciała stałego;
 *   zderzenie drobiny „z dość dużą energią” z powierzchnią jest skuteczne (błysk + pęcherzyk gazu), pozostałe – nie.
 *   Liczba skutecznych zderzeń idzie za postępem reakcji (`ileSkutecznych`: ta sama porcja substancji = ta sama
 *   liczba zderzeń skutecznych, więc w szybszej próbie błyski są częstsze). Gdy przypadkowych trafień jest za mało,
 *   najbliższa powierzchni drobina z dość dużą energią kieruje się na nią („nurkuje”).
 */
import { seeded } from "../kit";
import { clamp } from "./svg-wspolne";

export type DoswId = "pomiar" | "temperatura" | "stezenie" | "rozdrobnienie" | "katalizator";
export type Wielkosc = "gaz" | "tabletka" | "masa";
export type Typ = "kreda" | "tabletka" | "mno2" | "ziemniak";

export interface Wariant {
  id: string;
  /** podpis na wykresie */
  etykieta: string;
  /** koniec pomiaru (czas modelu, s) */
  koniec: number;
  /** mierzona wielkość w chwili t (s): cm³ gazu, % tabletki albo g kredy */
  y: (t: number) => number;
  /** liczba ruchomych drobin w powiększeniu */
  n: number;
  /** ile z nich ma dość energii, żeby zderzenie było skuteczne */
  en: number;
  /** mnożnik prędkości drobin (temperatura; w modelu różnice powiększone) */
  v: number;
  /** wynik do napisu pod sceną (zapis dla `Wzor`) */
  wynik: string;
}

export interface Doswiadczenie {
  id: DoswId;
  wielkosc: Wielkosc;
  /** zbierany gaz (doświadczenia z cylindrem) */
  gaz?: "CO2" | "O2";
  yMax: number;
  yTicks: number[];
  /** opis osi pionowej (zapis dla `Wzor`) */
  yTytul: string;
  tMax: number;
  tTicks: number[];
  /** ile sekund modelu mija w sekundzie animacji – ta sama skala dla wszystkich wariantów doświadczenia */
  k: number;
  /** zapis reakcji (dla `Wzor`) */
  reakcja: string;
  /** stałe warunki (dla `Wzor`) */
  warunki: string;
  /** podpis ruchomej drobiny w legendzie (dla `Wzor`) */
  drobina: string;
  warianty: Wariant[];
}

/* ───────────────────────── przebiegi ───────────────────────── */

/** Gładka, monotoniczna krzywa przez punkty pomiarowe (Fritsch–Carlson) – przechodzi dokładnie przez punkty tabeli. */
function przezPunkty(pts: [number, number][]): (t: number) => number {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1]! - ys[i]!) / (xs[i + 1]! - xs[i]!));
  const m: number[] = new Array<number>(n).fill(0);
  m[0] = d[0]!;
  m[n - 1] = d[n - 2]!;
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1]! * d[i]! <= 0 ? 0 : (d[i - 1]! + d[i]!) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i]! / d[i]!;
    const b = m[i + 1]! / d[i]!;
    const s = a * a + b * b;
    if (s > 9) {
      const tau = 3 / Math.sqrt(s);
      m[i] = tau * a * d[i]!;
      m[i + 1] = tau * b * d[i]!;
    }
  }
  return (t: number) => {
    if (t <= xs[0]!) return ys[0]!;
    if (t >= xs[n - 1]!) return ys[n - 1]!;
    let i = 0;
    while (t > xs[i + 1]!) i++;
    const h = xs[i + 1]! - xs[i]!;
    const u = (t - xs[i]!) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ys[i]! + (u3 - 2 * u2 + u) * h * m[i]! + (-2 * u3 + 3 * u2) * ys[i + 1]! + (u3 - u2) * h * m[i + 1]!;
  };
}

/** Lekko zwalniający przebieg od 0 do 1 (x = 0…1); `a` – jak bardzo zwalnia. */
const zwalnia = (x: number, a: number) => (1 - Math.exp(-a * clamp(x, 0, 1))) / (1 - Math.exp(-a));

/** Tabela z lekcji „Laboratorium…”: objętość CO₂ co 10 s. */
export const ODCZYTY: [number, number][] = [
  [0, 0],
  [10, 22],
  [20, 38],
  [30, 48],
  [40, 53],
  [50, 55],
  [60, 55],
];
const POMIAR = przezPunkty(ODCZYTY);
/** 1 g CaCO₃ = 0,01 mola → 0,01 mola CO₂ ≈ 240 cm³ w 20 °C (do ubytku kredy w doświadczeniu ze stężeniem). */
const CO2_Z_1G_KREDY = 240;
const KONIEC_GAZU_POMIAR = 55;

/** Prędkość drobin: w modelu różnice powiększone (naprawdę średnia prędkość rośnie od 10 do 60 °C o ok. 9%). */
const predkosc = (T: number) => 1 + (0.6 * (T - 10)) / 50;

const TEMP: [number, number, number][] = [
  [10, 120, 1],
  [20, 62, 2],
  [40, 25, 5],
  [60, 12, 10],
];
const STEZ: [number, number, number, number][] = [
  [3, 88, 6, 2],
  [6, 45, 12, 4],
  [10, 26, 20, 7],
];
const ROZDR: [string, string, number][] = [
  ["brylka", "bryłka", 145],
  ["grudki", "grudki", 64],
  ["proszek", "proszek", 19],
];

export const DOSWIADCZENIA: Record<DoswId, Doswiadczenie> = {
  pomiar: {
    id: "pomiar",
    wielkosc: "gaz",
    gaz: "CO2",
    yMax: 60,
    yTicks: [0, 20, 40, 60],
    yTytul: "V CO2, cm³",
    tMax: 60,
    tTicks: [0, 10, 20, 30, 40, 50, 60],
    k: 6,
    reakcja: "kreda (CaCO3) + ocet → CO2↑ + …",
    warunki: "gaz wypiera wodę z cylindra · odczyt co 10 s",
    drobina: "kwas",
    warianty: [{ id: "kreda", etykieta: "kreda", koniec: 60, y: POMIAR, n: 12, en: 4, v: predkosc(20), wynik: "" }],
  },
  temperatura: {
    id: "temperatura",
    wielkosc: "tabletka",
    yMax: 100,
    yTicks: [0, 50, 100],
    yTytul: "tabletka, %",
    tMax: 120,
    tTicks: [0, 30, 60, 90, 120],
    k: 12,
    reakcja: "tabletka musująca + woda → CO2↑ + …",
    warunki: "te same: tabletka i 150 cm³ wody",
    drobina: "drobina",
    warianty: TEMP.map(([T, czas, en]) => ({
      id: String(T),
      etykieta: `${T} °C`,
      koniec: czas,
      y: (t: number) => 100 * (1 - clamp(t / czas, 0, 1)) ** 2,
      n: 12,
      en,
      v: predkosc(T),
      wynik: `Tabletka znikła po ${czas} s`,
    })),
  },
  stezenie: {
    id: "stezenie",
    wielkosc: "gaz",
    gaz: "CO2",
    yMax: 60,
    yTicks: [0, 25, 50],
    yTytul: "V CO2, cm³",
    tMax: 90,
    tTicks: [0, 30, 60, 90],
    k: 9,
    reakcja: "kreda (CaCO3) + ocet → CO2↑ + …",
    warunki: "te same: 1 g kredy, 50 cm³ octu, 20 °C",
    drobina: "kwas",
    warianty: STEZ.map(([c, czas, n, en]) => ({
      id: String(c),
      etykieta: `${c}%`,
      koniec: czas,
      y: (t: number) => 50 * zwalnia(t / czas, 0.25),
      n,
      en,
      v: predkosc(20),
      wynik: `50 cm³ CO2 po ${czas} s`,
    })),
  },
  rozdrobnienie: {
    id: "rozdrobnienie",
    wielkosc: "masa",
    yMax: 2,
    yTicks: [0, 1, 2],
    yTytul: "masa kredy, g",
    tMax: 150,
    tTicks: [0, 50, 100, 150],
    k: 14.5,
    reakcja: "kreda (CaCO3) + ocet → CO2↑ + …",
    warunki: "te same: 2 g CaCO3, 50 cm³ octu 10%, 20 °C",
    drobina: "kwas",
    warianty: ROZDR.map(([id, etykieta, czas]) => ({
      id,
      etykieta,
      koniec: czas,
      y: (t: number) => 2 * (1 - clamp(t / czas, 0, 1)) ** 3,
      n: 12,
      en: 4,
      v: predkosc(20),
      wynik: `Kreda znikła po ${czas} s`,
    })),
  },
  katalizator: {
    id: "katalizator",
    wielkosc: "gaz",
    gaz: "O2",
    yMax: 60,
    yTicks: [0, 25, 50],
    yTytul: "V O2, cm³",
    tMax: 15,
    tTicks: [0, 5, 10, 15],
    k: 1.5,
    reakcja: "2H2O2 → 2H2O + O2↑",
    warunki: "te same: 20 cm³ wody utlenionej 3%, 20 °C",
    drobina: "H2O2",
    warianty: [
      { id: "brak", etykieta: "bez dodatku", koniec: 15, y: (t: number) => 0.04 * clamp(t, 0, 15), n: 12, en: 0, v: predkosc(20), wynik: "Po 15 s: poniżej 1 cm³ O2" },
      { id: "mno2", etykieta: "MnO₂", koniec: 8, y: (t: number) => 50 * zwalnia(t / 8, 0.3), n: 12, en: 9, v: predkosc(20), wynik: "50 cm³ O2 już po 8 s" },
      { id: "ziemniak", etykieta: "ziemniak", koniec: 15, y: (t: number) => 42 * zwalnia(t / 15, 0.3), n: 12, en: 9, v: predkosc(20), wynik: "Po 15 s: 42 cm³ O2" },
    ],
  },
};

/** Ile ciała stałego jeszcze zostało (0…1) przy zmierzonej wartości `y`. */
export function zostalo(d: Doswiadczenie, y: number): number {
  if (d.id === "pomiar") return clamp(1 - y / KONIEC_GAZU_POMIAR, 0, 1);
  if (d.id === "stezenie") return clamp(1 - y / CO2_Z_1G_KREDY, 0, 1);
  if (d.id === "temperatura") return clamp(y / 100, 0, 1);
  if (d.id === "rozdrobnienie") return clamp(y / 2, 0, 1);
  return 1; // katalizator się nie zużywa
}

/** Czas (model), w którym rosnąca albo malejąca wielkość osiąga `cel` (bisekcja). */
export function czasDla(y: (t: number) => number, cel: number, T: number): number {
  const rosnie = y(T) >= y(0);
  let a = 0;
  let b = T;
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    const v = y(m);
    if (rosnie ? v < cel : v > cel) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** Chwile (model) wypuszczenia kolejnych pęcherzyków w naczyniu: co 1,5 cm³ gazu albo co 1/30 ciała stałego. */
export function chwilePecherzykow(d: Doswiadczenie, w: Wariant): number[] {
  const out: number[] = [];
  if (d.wielkosc === "gaz") {
    const koniec = w.y(w.koniec);
    for (let j = 1; j * 1.5 <= koniec; j++) out.push(czasDla(w.y, j * 1.5, w.koniec));
  } else {
    const y0 = w.y(0);
    for (let j = 1; j < 30; j++) out.push(czasDla(w.y, y0 * (1 - j / 30), w.koniec));
  }
  return out;
}

/* ───────────────────────── powiększenie: ciało stałe ───────────────────────── */

/** Ramka modelu drobinowego (współrzędne planszy). */
export const Z = { x0: 16, x1: 284, y0: 106, y1: 306 } as const;
export const R_DROB = 7;

export interface Bryla {
  x: number;
  y: number;
  w: number;
  h: number;
  typ: Typ;
}

/** Ziarna proszku: siatka 16 × 4 z drobnym przesunięciem (powtarzalnym). */
const PROSZEK = (() => {
  const rnd = seeded(77);
  const out: [number, number][] = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 16; c++) out.push([22 + 16 * (c + 0.5) + (rnd() - 0.5) * 5, 206 + 24 * (r + 0.5) + (rnd() - 0.5) * 8]);
  return out;
})();

const MNO2: [number, number][] = [
  [38, 14],
  [74, 12],
  [110, 16],
  [150, 13],
  [188, 15],
  [226, 12],
  [262, 14],
];

/**
 * Ciało stałe w powiększeniu przy ułamku `f` pozostałej masy. Kawałki maleją jak sześciany: krawędź ∝ ∛f.
 * Bryłka, 4 grudki i 64 ziarna proszku mają tę samą łączną powierzchnię przekroju (tę samą masę), a obwód
 * rośnie 1 : 2 : 8 – tak jak powierzchnia jednej kostki, 8 kostek o połowę mniejszych i 512 ziaren 8 razy mniejszych.
 */
export function bryly(d: Doswiadczenie, w: Wariant, f: number): Bryla[] {
  const s = Math.cbrt(clamp(f, 0, 1));
  const naDnie = (cx: number, a: number, b: number, typ: Typ): Bryla => ({ x: cx - a / 2, y: Z.y1 - b, w: a, h: b, typ });
  if (s < 0.02 && d.id !== "katalizator") return [];
  switch (d.id) {
    case "pomiar":
    case "stezenie":
      return [naDnie(150, 120 * s, 60 * s, "kreda")];
    case "temperatura":
      return [naDnie(150, 150 * s, 40 * s, "tabletka")];
    case "rozdrobnienie":
      if (w.id === "grudki") return [52, 118, 184, 250].map((cx) => naDnie(cx, 36 * s, 36 * s, "kreda"));
      if (w.id === "proszek") return PROSZEK.map(([cx, cy]) => ({ x: cx - 4.5 * s, y: cy - 4.5 * s, w: 9 * s, h: 9 * s, typ: "kreda" as Typ }));
      return [naDnie(150, 72 * s, 72 * s, "kreda")];
    case "katalizator":
      if (w.id === "mno2") return MNO2.map(([cx, a]) => naDnie(cx, a, a * 0.85, "mno2"));
      if (w.id === "ziemniak") return [naDnie(150, 76, 24, "ziemniak")];
      return [];
  }
}

/** Ile razy większy obwód (w modelu = powierzchnia styku) niż jednej bryłki. */
export function powierzchnia(w: Wariant): number {
  return w.id === "grudki" ? 2 : w.id === "proszek" ? 8 : 1;
}

/* ───────────────────────── powiększenie: drobiny ───────────────────────── */

export interface Drobina {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** ma dość energii – zderzenie z powierzchnią jest skuteczne */
  en: boolean;
  /** po skutecznym zderzeniu drobina przereagowała – na chwilę znika, potem z roztworu dopływa nowa */
  ukryta: number;
  /** krótka przerwa między liczonymi zderzeniami */
  cd: number;
  /** prędkość własna drobiny (do niej wraca po „nurkowaniu”) */
  v0: number;
  /** leci prosto na powierzchnię ciała stałego / katalizatora */
  nurek: boolean;
}
export interface Slad {
  x: number;
  y: number;
  t: number;
  ok: boolean;
}
export interface Babel {
  x: number;
  y: number;
  t: number;
}
export interface Sym {
  klucz: string;
  /** czas animacji (s) */
  tau: number;
  d: Drobina[];
  slady: Slad[];
  bable: Babel[];
  /** liczba zderzeń skutecznych od startu */
  skut: number;
  rnd: () => number;
}

export const DT = 1 / 60;
const V0 = 64;
/** prędkość drobiny lecącej na powierzchnię (jednostki planszy na sekundę) */
const NUREK = 230;
const WZNOS = 55;

/** Nowy, powtarzalny układ drobin (ten sam przy każdym starcie danego wariantu). */
export function nowaSym(klucz: string, w: Wariant, start: Bryla[], seed: number): Sym {
  const rnd = seeded(seed);
  const gora = Math.min(Z.y1, ...start.map((b) => b.y)) - R_DROB - 4;
  const d: Drobina[] = [];
  for (let i = 0; i < w.n; i++) {
    let x = 0;
    let y = 0;
    for (let k = 0; k < 60; k++) {
      x = Z.x0 + R_DROB + rnd() * (Z.x1 - Z.x0 - 2 * R_DROB);
      y = Z.y0 + R_DROB + 2 + rnd() * Math.max(10, gora - Z.y0 - R_DROB - 2);
      if (d.every((q) => Math.hypot(q.x - x, q.y - y) > 2 * R_DROB + 6)) break;
    }
    // najszybsze drobiny mają dość energii (pierwsze `en`)
    const szyb = V0 * w.v * (1.3 - (0.6 * i) / Math.max(1, w.n - 1));
    const kat = rnd() * Math.PI * 2;
    d.push({ x, y, vx: szyb * Math.cos(kat), vy: szyb * Math.sin(kat), en: i < w.en, ukryta: 0, cd: 0, v0: szyb, nurek: false });
  }
  return { klucz, tau: 0, d, slady: [], bable: [], skut: 0, rnd };
}

/** Ile zderzeń skutecznych powinno już zajść przy zmierzonej wartości `y` (12–13 na całą porcję). */
export function ileSkutecznych(d: Doswiadczenie, y: number): number {
  if (d.wielkosc === "gaz") return Math.floor(y / 4.2);
  if (d.wielkosc === "tabletka") return Math.floor(((100 - y) / 100) * 12 + 1e-9);
  return Math.floor(((2 - y) / 2) * 12 + 1e-9);
}

/** Najbliższy punkt powierzchni kawałków ciała stałego. */
function najblizszy(x: number, y: number, przeszkody: Bryla[]) {
  let best = { x: 0, y: 0, d: Infinity };
  for (const b of przeszkody) {
    const cx = clamp(x, b.x, b.x + b.w);
    const cy = clamp(y, b.y, b.y + b.h);
    const d = Math.hypot(x - cx, y - cy);
    if (d < best.d) best = { x: cx, y: cy, d };
  }
  return best;
}

const ustawPredkosc = (p: Drobina, s: number) => {
  const v = Math.hypot(p.vx, p.vy) || 1;
  p.vx *= s / v;
  p.vy *= s / v;
};

/**
 * Jeden krok modelu (dt = 1/60 s animacji). `aktywna` – reakcja jeszcze trwa (zderzenia mogą być skuteczne),
 * `cel` – ile zderzeń skutecznych powinno już zajść (z postępu reakcji).
 */
export function krok(sym: Sym, przeszkody: Bryla[], aktywna: boolean, cel: number) {
  const R = R_DROB;
  // brakuje zderzeń skutecznych → najbliższe powierzchni drobiny z dość dużą energią lecą na nią
  const wDrodze = sym.d.filter((p) => p.nurek && p.ukryta <= 0).length;
  let brak = aktywna && przeszkody.length ? cel - sym.skut - wDrodze : 0;
  if (brak > 0) {
    const kandydaci = sym.d
      .filter((p) => p.en && !p.nurek && p.ukryta <= 0)
      .map((p) => ({ p, d: najblizszy(p.x, p.y, przeszkody).d }))
      .sort((a, b) => a.d - b.d);
    for (const k of kandydaci) {
      if (brak <= 0) break;
      k.p.nurek = true;
      brak--;
    }
  }
  for (const p of sym.d) {
    if (p.nurek && p.ukryta <= 0) {
      const c = najblizszy(p.x, p.y, przeszkody);
      if (!aktywna || c.d === Infinity) {
        p.nurek = false;
        ustawPredkosc(p, p.v0);
      } else {
        const s = Math.max(p.v0, NUREK);
        p.vx = ((c.x - p.x) / (c.d || 1)) * s;
        p.vy = ((c.y - p.y) / (c.d || 1)) * s;
      }
    }
    if (p.ukryta > 0) {
      p.ukryta -= DT;
      if (p.ukryta <= 0) {
        // nowa drobina substratu dopływa z głębi roztworu (od góry ramki)
        const s = Math.hypot(p.vx, p.vy);
        const kat = (0.2 + 0.6 * sym.rnd()) * Math.PI;
        p.x = Z.x0 + R + sym.rnd() * (Z.x1 - Z.x0 - 2 * R);
        p.y = Z.y0 + R + 1;
        p.vx = s * Math.cos(kat);
        p.vy = s * Math.sin(kat);
      }
      continue;
    }
    p.cd = Math.max(0, p.cd - DT);
    p.x += p.vx * DT;
    p.y += p.vy * DT;
    if (p.x < Z.x0 + R) {
      p.x = Z.x0 + R;
      p.vx = Math.abs(p.vx);
    } else if (p.x > Z.x1 - R) {
      p.x = Z.x1 - R;
      p.vx = -Math.abs(p.vx);
    }
    if (p.y < Z.y0 + R) {
      p.y = Z.y0 + R;
      p.vy = Math.abs(p.vy);
    } else if (p.y > Z.y1 - R) {
      p.y = Z.y1 - R;
      p.vy = -Math.abs(p.vy);
    }
    for (const b of przeszkody) {
      let cx = clamp(p.x, b.x, b.x + b.w);
      let cy = clamp(p.y, b.y, b.y + b.h);
      const dx = p.x - cx;
      const dy = p.y - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 >= R * R) continue;
      const dist = Math.sqrt(d2);
      let nx = 0;
      let ny = 0;
      if (dist < 1e-6) {
        // środek drobiny w środku kawałka (kawałek właśnie urósł w modelu) – wypchnij najkrótszą drogą
        const l = p.x - b.x;
        const r = b.x + b.w - p.x;
        const t = p.y - b.y;
        const m = Math.min(l, r, t);
        if (m === t) {
          ny = -1;
          cy = b.y;
        } else if (m === l) {
          nx = -1;
          cx = b.x;
        } else {
          nx = 1;
          cx = b.x + b.w;
        }
      } else {
        nx = dx / dist;
        ny = dy / dist;
      }
      p.x = cx + nx * R;
      p.y = cy + ny * R;
      const vn = p.vx * nx + p.vy * ny;
      if (vn < 0) {
        p.vx -= 2 * vn * nx;
        p.vy -= 2 * vn * ny;
      }
      if (p.cd <= 0) {
        p.cd = 0.18;
        const ok = p.en && aktywna;
        sym.slady.push({ x: cx, y: cy, t: sym.tau, ok });
        if (ok) {
          sym.bable.push({ x: cx, y: cy - 6, t: sym.tau });
          sym.skut++;
          p.ukryta = 0.35;
          p.nurek = false;
          ustawPredkosc(p, p.v0);
        }
      }
      break;
    }
  }
  sym.tau += DT;
  sym.slady = sym.slady.filter((s) => sym.tau - s.t < 0.5);
  sym.bable = sym.bable.filter((b) => b.y - WZNOS * (sym.tau - b.t) > Z.y0 + 4);
}

/** Położenie pęcherzyka gazu w powiększeniu. */
export const babelY = (b: Babel, tau: number) => b.y - WZNOS * (tau - b.t);
