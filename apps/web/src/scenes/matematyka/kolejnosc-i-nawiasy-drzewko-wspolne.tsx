/**
 * Model dla sceny `kolejnosc-i-nawiasy-drzewko` (plik pomocniczy – bez `.scene`, bez three.js).
 *
 * - liczby wymierne bez zaokrągleń (`Q`: licznik/mianownik), żeby 2⁻³ = 1/8 i (2/3)² = 4/9 wychodziły dokładnie,
 * - wyrażenie jako drzewo (`E`): liczba, działanie dwuargumentowe, potęga, pierwiastek, minus przed potęgą, kreska ułamkowa;
 *   nawiasy są cechą węzła (`nw`): okrągły, kwadratowy albo „zły” – nawias, który po cichu dokłada błędny odczyt,
 * - wybór następnego działania (najpierw najgłębszy nawias / licznik / to, co pod pierwiastkiem; potem potęgi
 *   i pierwiastki, mnożenie i dzielenie, dodawanie i odejmowanie; w grupie od lewej) i powód tego wyboru,
 * - zestaw wyrażeń z lekcji (klasa VI, warsztat klasy VII, kalkulator) i układ zapisu w jednej linijce (SVG).
 */

/* ───────────────────────── liczby wymierne ───────────────────────── */

export interface Q {
  n: number;
  d: number;
}

const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export const q = (n: number, d = 1): Q => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
};
const zDziesietnej = (v: number): Q => q(Math.round(v * 1e6), 1e6);
const plus = (a: Q, b: Q) => q(a.n * b.d + b.n * a.d, a.d * b.d);
const minus = (a: Q, b: Q) => q(a.n * b.d - b.n * a.d, a.d * b.d);
const razy = (a: Q, b: Q) => q(a.n * b.n, a.d * b.d);
const przez = (a: Q, b: Q) => q(a.n * b.d, a.d * b.n);
const potega = (a: Q, k: number): Q => (k >= 0 ? q(a.n ** k, a.d ** k) : q(a.d ** -k, a.n ** -k));
function pierwiastek(a: Q, st: 2 | 3): Q {
  const r = (x: number) => {
    const s = Math.sign(x) * Math.round(Math.abs(x) ** (1 / st));
    return s ** st === x ? s : NaN;
  };
  const n = r(a.n);
  const d = r(a.d);
  return Number.isNaN(n) || Number.isNaN(d) ? zDziesietnej((Math.sign(a.n) * Math.abs(a.n / a.d) ** (1 / st))) : q(n, d);
}
export const calkowita = (v: Q) => v.d === 1;

/* ───────────────────────── wyrażenie ───────────────────────── */

export type Op = "+" | "−" | "·" | ":";
/** "(" i "[" – nawiasy z zapisu; "zly" – nawias, który dokłada błędny odczyt (rysowany przerywaną linią). */
export type Nawias = "(" | "[" | "zly";
/** Jak pokazać liczbę: całkowita, dziesiętna, ułamek zwykły, liczba mieszana. */
export type Forma = "int" | "dec" | "frac" | "mixed";

export type E =
  | { k: "num"; id: string; v: Q; f: Forma; nw?: Nawias }
  | { k: "bin"; id: string; op: Op; a: E; b: E; nw?: Nawias }
  | { k: "pow"; id: string; a: E; e: number; nw?: Nawias }
  | { k: "root"; id: string; a: E; st: 2 | 3; nw?: Nawias }
  | { k: "neg"; id: string; a: E; nw?: Nawias }
  | { k: "frac"; id: string; a: E; b: E; nw?: Nawias };

export const kids = (e: E): E[] =>
  e.k === "num" ? [] : e.k === "bin" || e.k === "frac" ? [e.a, e.b] : [e.a];

export const gotowy = (e: E) => e.k !== "num" && kids(e).every((c) => c.k === "num");

/** Klasa w kolejności działań: 2 – potęgi, pierwiastki, minus przed potęgą; 3 – mnożenie i dzielenie;
 *  4 – dodawanie i odejmowanie; 5 – kreska ułamkowa. */
export const klasa = (e: E) =>
  e.k === "pow" || e.k === "root" || e.k === "neg" ? 2 : e.k === "bin" ? (e.op === "·" || e.op === ":" ? 3 : 4) : e.k === "frac" ? 5 : 0;

function wartosc(e: E): Q {
  switch (e.k) {
    case "num":
      return e.v;
    case "bin": {
      const a = wartosc(e.a);
      const b = wartosc(e.b);
      return e.op === "+" ? plus(a, b) : e.op === "−" ? minus(a, b) : e.op === "·" ? razy(a, b) : przez(a, b);
    }
    case "pow":
      return potega(wartosc(e.a), e.e);
    case "root":
      return pierwiastek(wartosc(e.a), e.st);
    case "neg":
      return q(-wartosc(e.a).n, wartosc(e.a).d);
    case "frac":
      return przez(wartosc(e.a), wartosc(e.b));
  }
}
export { wartosc };

/** Forma wyniku: ułamek/mieszana, gdy w składnikach był ułamek; dziesiętna przy dziesiętnych; inaczej całkowita albo ułamek. */
function formaWyniku(e: E, v: Q, mieszane: boolean): Forma {
  if (calkowita(v)) return "int";
  const f = kids(e).map((c) => (c.k === "num" ? c.f : "int"));
  if (f.includes("mixed") || (mieszane && Math.abs(v.n) > v.d)) return "mixed";
  if (f.includes("frac")) return "frac";
  if (f.includes("dec")) return "dec";
  return "frac";
}

/** Zamienia węzeł `id` na liczbę (zachowuje id – płynne przejście w rysunku). */
export function zwin(e: E, id: string, mieszane: boolean): E {
  if (e.id === id) {
    const v = wartosc(e);
    return { k: "num", id: e.id, v, f: formaWyniku(e, v, mieszane) };
  }
  switch (e.k) {
    case "num":
      return e;
    case "bin":
    case "frac":
      return { ...e, a: zwin(e.a, id, mieszane), b: zwin(e.b, id, mieszane) };
    default:
      return { ...e, a: zwin(e.a, id, mieszane) } as E;
  }
}

/** Kreska z dwiema liczbami całkowitymi, która nie daje liczby całkowitej, to już po prostu ułamek (np. 4/3). */
export function normalizuj(e: E, mieszane: boolean): E {
  if (e.k === "frac" && e.a.k === "num" && e.b.k === "num" && calkowita(e.a.v) && calkowita(e.b.v)) {
    const v = wartosc(e);
    if (!calkowita(v)) return { k: "num", id: e.id, v, f: mieszane && Math.abs(v.n) > v.d ? "mixed" : "frac" };
  }
  switch (e.k) {
    case "num":
      return e;
    case "bin":
    case "frac":
      return { ...e, a: normalizuj(e.a, mieszane), b: normalizuj(e.b, mieszane) };
    default:
      return { ...e, a: normalizuj(e.a, mieszane) } as E;
  }
}

export function znajdz(e: E, id: string): E | null {
  if (e.id === id) return e;
  for (const c of kids(e)) {
    const f = znajdz(c, id);
    if (f) return f;
  }
  return null;
}

/* ───────────────────────── kolejność ───────────────────────── */

export type RodzajGrupy = "(" | "[" | "zly" | "licznik" | "mianownik" | "pierwiastek";
export interface Grupa {
  rodzaj: RodzajGrupy;
  id: string;
  start: number;
}
export interface Kandydat {
  e: E;
  drzewo: number;
  grupy: Grupa[];
  poz: number;
  rodzic: E | null;
}

/** Wszystkie węzły drzewa z grupami (nawiasami), w których leżą, i pozycją w zapisie. */
export function wezly(root: E, drzewo: number): Kandydat[] {
  const out: Kandydat[] = [];
  let pos = 0;
  const walk = (e: E, grupy: Grupa[], rodzic: E | null) => {
    const own = e.nw && e.k !== "num" ? [...grupy, { rodzaj: e.nw, id: e.id, start: pos }] : grupy;
    switch (e.k) {
      case "num":
        pos++;
        break;
      case "bin":
        walk(e.a, own, e);
        pos++;
        walk(e.b, own, e);
        break;
      case "frac":
        walk(e.a, [...own, { rodzaj: "licznik", id: `${e.id}-l`, start: pos }], e);
        pos++;
        walk(e.b, [...own, { rodzaj: "mianownik", id: `${e.id}-m`, start: pos }], e);
        break;
      case "root":
        pos++;
        walk(e.a, [...own, { rodzaj: "pierwiastek", id: `${e.id}-r`, start: pos }], e);
        break;
      case "neg":
        pos++;
        walk(e.a, own, e);
        break;
      case "pow":
        walk(e.a, own, e);
        pos++;
        break;
    }
    out.push({ e, drzewo, grupy: own, poz: pos, rodzic });
  };
  walk(root, [], null);
  return out;
}

const kluczKolejnosci = (c: Kandydat): number[] => [-c.grupy.length, c.grupy.at(-1)?.start ?? -1, klasa(c.e), c.poz];
const mniej = (a: number[], b: number[]) => {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i]! < b[i]!;
  return false;
};

/** Następne działanie w drzewie (albo null, gdy zostały same liczby). */
export function nastepne(root: E, drzewo = 0): Kandydat | null {
  let best: Kandydat | null = null;
  for (const c of wezly(root, drzewo)) if (gotowy(c.e) && (!best || mniej(kluczKolejnosci(c), kluczKolejnosci(best)))) best = c;
  return best;
}

const NAZWA: Record<Op, string> = { "+": "dodawanie", "−": "odejmowanie", "·": "mnożenie", ":": "dzielenie" };
const NARZ: Record<Op, string> = { "+": "dodawaniem", "−": "odejmowaniem", "·": "mnożeniem", ":": "dzieleniem" };

/** Dlaczego teraz to działanie – krótko, do podpisu pod rysunkiem. */
export function powod(c: Kandydat, root: E): string {
  const wszystkie = wezly(root, c.drzewo);
  const ops = wszystkie.filter((w) => w.e.k !== "num");
  const e = c.e;
  if (e.k === "neg") return "minus działa dopiero na wynik potęgi";
  if (e.k === "pow" && e.e < 0) return "wykładnik ujemny: odwrotność potęgi";
  if (ops.length === 1) return e.k === "frac" ? "kreska ułamkowa: licznik dzielimy przez mianownik" : "zostało ostatnie działanie";
  const g = c.grupy.at(-1);
  if (g) {
    const nawiasowe = c.grupy.filter((x) => x.rodzaj === "(" || x.rodzaj === "[");
    if ((g.rodzaj === "(" || g.rodzaj === "[") && nawiasowe.length >= 2) return "nawiasy od środka: najpierw ten najgłębszy";
    const wGrupie = (w: Kandydat) => w.grupy.some((x) => x.id === g.id);
    if (wszystkie.some((w) => gotowy(w.e) && !wGrupie(w))) {
      switch (g.rodzaj) {
        case "(":
        case "[":
          return "najpierw wnętrze nawiasu";
        case "licznik":
          return "kreska to ukryty nawias: najpierw cały licznik";
        case "mianownik":
          return "kreska to ukryty nawias: cały mianownik";
        case "pierwiastek":
          return "daszek pierwiastka to ukryty nawias";
        case "zly":
          return "";
      }
    }
  }
  // pozostałe działania w tej samej grupie (bez tych w głębszych nawiasach)
  const reszta = ops.filter((w) => w.e.id !== e.id && (g ? w.grupy.at(-1)?.id === g.id : w.grupy.length === 0));
  const prefix = !g ? "" : g.rodzaj === "licznik" ? "w liczniku: " : g.rodzaj === "mianownik" ? "w mianowniku: " : g.rodzaj === "pierwiastek" ? "pod pierwiastkiem: " : "w nawiasie: ";
  let core: string;
  if (e.k === "pow" || e.k === "root") {
    const co = e.k === "pow" ? "potęga" : "pierwiastek";
    core = reszta.some((w) => w.e.k === "neg") ? `najpierw ${co}, minus czeka` : reszta.some((w) => klasa(w.e) >= 3) ? `najpierw ${co}` : `teraz ${co}`;
  } else if (e.k === "bin") {
    const p = c.rodzic;
    const lancuch = p?.k === "bin" && klasa(p) === klasa(e) && p.a.id === e.id;
    if (klasa(e) === 3) {
      if (lancuch) core = "mnożenie i dzielenie – od lewej do prawej";
      else {
        const nizej = (["+", "−"] as Op[]).filter((o) => reszta.some((w) => w.e.k === "bin" && w.e.op === o));
        core = nizej.length ? `${NAZWA[e.op]} przed ${nizej.map((o) => NARZ[o]).join(" i ")}` : `teraz ${NAZWA[e.op]}`;
      }
    } else core = lancuch ? "dodawanie i odejmowanie – od lewej do prawej" : `teraz ${NAZWA[e.op]}`;
  } else core = "kreska ułamkowa: licznik dzielimy przez mianownik";
  return prefix + core;
}

/** Krótki zapis w jednej linijce (podpisy, dymki): 3², ∛(−27), 2/3, 1 1/2. */
export function zapis(e: E, razyZnak = "·", pierwszy = true): string {
  switch (e.k) {
    case "num": {
      const s = liczbaTxt(e.v, e.f);
      const ujemna = e.v.n < 0;
      return e.nw || (ujemna && !pierwszy) ? `(${s})` : s;
    }
    case "bin": {
      const iloczyn = e.op === "·" || e.op === ":";
      const s = `${zapis(e.a, razyZnak, (e.nw ? true : pierwszy) && !iloczyn)} ${e.op === "·" ? razyZnak : e.op} ${zapis(e.b, razyZnak, false)}`;
      return e.nw === "[" ? `[${s}]` : e.nw ? `(${s})` : s;
    }
    case "pow": {
      const a = e.a;
      const base = a.k === "num" && !a.nw && (a.v.n < 0 || !calkowita(a.v)) && a.f !== "dec" ? `(${liczbaTxt(a.v, a.f)})` : zapis(a, razyZnak, pierwszy);
      return `${base}${SUP(e.e)}`;
    }
    case "root": {
      const inner = e.a.k === "num" ? zapis(e.a, razyZnak, true) : `(${zapis(e.a, razyZnak, true)})`;
      const s = `${e.st === 3 ? "∛" : "√"}${inner.startsWith("−") ? `(${inner})` : inner}`;
      return e.nw ? `(${s})` : s;
    }
    case "neg":
      return `−${e.a.k === "num" ? `(${zapis(e.a, razyZnak, true)})` : zapis(e.a, razyZnak, true)}`;
    case "frac": {
      const w = (x: E) => (x.k === "bin" || x.k === "frac" ? `(${zapis(x, razyZnak, true)})` : zapis(x, razyZnak, true));
      return `${w(e.a)}/${w(e.b)}`;
    }
  }
}

const SUPS: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻" };
const SUP = (k: number) =>
  String(k)
    .split("")
    .map((c) => SUPS[c] ?? c)
    .join("");

/** Liczba po polsku: przecinek dziesiętny, „−”, ułamek jako a/b, mieszana jako „2 1/4”. */
export function liczbaTxt(v: Q, f: Forma): string {
  const zn = v.n < 0 ? "−" : "";
  const n = Math.abs(v.n);
  if (v.d === 1) return zn + String(n);
  if (f === "dec") {
    const s = String(Math.round((n / v.d) * 1e6) / 1e6).replace(".", ",");
    return zn + s;
  }
  if (f === "mixed" && n > v.d) return `${zn}${Math.floor(n / v.d)} ${n % v.d}/${v.d}`;
  return `${zn}${n}/${v.d}`;
}

/* ───────────────────────── zestaw wyrażeń z lekcji ───────────────────────── */

type Bez<T> = T extends unknown ? Omit<T, "id"> : never;
type Szkic = Bez<E> & { a?: Szkic; b?: Szkic };

const N = (v: number, nw?: Nawias): Szkic => ({ k: "num", v: Number.isInteger(v) ? q(v) : zDziesietnej(v), f: Number.isInteger(v) ? "int" : "dec", nw });
const F = (n: number, d: number, nw?: Nawias): Szkic => ({ k: "num", v: q(n, d), f: "frac", nw });
const M = (c: number, n: number, d: number, nw?: Nawias): Szkic => ({ k: "num", v: q(c * d + n, d), f: "mixed", nw });
const B = (op: Op, a: Szkic, b: Szkic, nw?: Nawias): Szkic => ({ k: "bin", op, a, b, nw }) as Szkic;
const Pw = (a: Szkic, e: number, nw?: Nawias): Szkic => ({ k: "pow", a, e, nw }) as Szkic;
const R = (a: Szkic, st: 2 | 3 = 2): Szkic => ({ k: "root", a, st }) as Szkic;
const Ng = (a: Szkic): Szkic => ({ k: "neg", a }) as Szkic;
const Fr = (a: Szkic, b: Szkic): Szkic => ({ k: "frac", a, b }) as Szkic;

/** Nadaje id w kolejności przejścia (unikalne w całym zestawie drzew). */
function nadaj(szkice: Szkic[], prefix: string): E[] {
  let i = 0;
  const go = (s: Szkic): E => {
    const id = `${prefix}${i++}`;
    const base = { ...s, id } as E & { a?: Szkic; b?: Szkic };
    if (s.k === "bin" || s.k === "frac") return { ...base, a: go(s.a as Szkic), b: go(s.b as Szkic) } as E;
    if (s.k === "pow" || s.k === "root" || s.k === "neg") return { ...base, a: go(s.a as Szkic) } as E;
    return base as E;
  };
  return szkice.map(go);
}

export interface Zestaw {
  drzewa: E[];
  /** podpisy pod drzewkami (gdy drzew jest kilka) */
  podpisy?: string[];
  /** które podpisy oznaczają błąd (kolor ostrzeżenia) */
  zlePodpisy?: number[];
  /** błędny odczyt tego samego zapisu (inne drzewo) i krótki opis błędu */
  zle?: { drzewa: E[]; powod: string };
  /** wniosek po policzeniu kilku drzew */
  wniosek?: string;
  razy?: "·" | "×";
  /** ułamki większe od 1 pokazuj jako liczby mieszane */
  mieszane?: boolean;
}

function zestaw(klucz: string, drzewa: Szkic[], reszta: Omit<Zestaw, "drzewa" | "zle"> & { zle?: { drzewa: Szkic[]; powod: string } } = {}): Zestaw {
  return {
    ...reszta,
    drzewa: nadaj(drzewa, `${klucz}-`),
    zle: reszta.zle ? { drzewa: nadaj(reszta.zle.drzewa, `${klucz}-z`), powod: reszta.zle.powod } : undefined,
  };
}

export const ZESTAWY: Record<string, Zestaw> = {
  /* ── klasa VI: „Potęgi ułamków, nawiasy i bezpieczna kolejność działań” ── */
  // 20 − 12 : 4 + 2 · 3²  (= 35; „po kolei” wychodzi 36)
  wstep: zestaw("wstep", [B("+", B("−", N(20), B(":", N(12), N(4))), B("·", N(2), Pw(N(3), 2)))], {
    zle: {
      drzewa: [B("·", B("+", B(":", B("−", N(20), N(12), "zly"), N(4)), N(2), "zly"), Pw(N(3), 2))],
      powod: "po kolei od lewej – bez zasad",
    },
  }),
  // 30 − [2 + 3 · (5 − 2)²]  (= 1)
  cebula: zestaw("cebula", [B("−", N(30), B("+", N(2), B("·", N(3), Pw(B("−", N(5), N(2), "("), 2)), "["))]),
  // (2 + 3 · 4) / (10 − 3²)  (= 14)
  kreska: zestaw("kreska", [Fr(B("+", N(2), B("·", N(3), N(4))), B("−", N(10), Pw(N(3), 2)))]),
  // 24 : 6 · 2  (= 8; błąd: 24 : 12 = 2)
  "od-lewej": zestaw("odl", [B("·", B(":", N(24), N(6)), N(2))], {
    zle: { drzewa: [B(":", N(24), B("·", N(6), N(2), "zly"))], powod: "błąd: mnożenie nie wygrywa z dzieleniem" },
  }),
  // 15 − 7 + 3  (= 11; błąd: 15 − 10 = 5)
  dodawanie: zestaw("dod", [B("+", B("−", N(15), N(7)), N(3))], {
    zle: { drzewa: [B("−", N(15), B("+", N(7), N(3), "zly"))], powod: "błąd: dodawanie nie wygrywa z odejmowaniem" },
  }),
  // (−2)², −2², (−2)³
  minus: zestaw("minus", [Pw(N(-2, "("), 2), Ng(Pw(N(2), 2)), Pw(N(-2, "("), 3)], {
    podpisy: ["minus w nawiasie", "minus przed potęgą", "trzy minusy"],
    wniosek: "nawias decyduje, czy minus też idzie do potęgi",
  }),
  // (2/3)², 2²/3, 2/3²
  ulamek: zestaw("ul", [Pw(F(2, 3, "("), 2), Fr(Pw(N(2), 2), N(3)), Fr(N(2), Pw(N(3), 2))], {
    podpisy: ["cały ułamek", "tylko licznik", "tylko mianownik"],
    wniosek: "nawias mówi, czego dotyczy wykładnik",
  }),
  // (2/3)² i 2²/3 – wersja z dwoma drzewkami (powtórka)
  "ulamek-dwa": zestaw("ud", [Pw(F(2, 3, "("), 2), Fr(Pw(N(2), 2), N(3))], {
    podpisy: ["cały ułamek", "tylko licznik"],
    wniosek: "nawias mówi, czego dotyczy wykładnik",
  }),
  // (1 1/2)² oraz błędne 1² + (1/2)²
  mieszana: zestaw("mix", [Pw(M(1, 1, 2, "("), 2), B("+", Pw(N(1), 2), Pw(F(1, 2, "("), 2))], {
    podpisy: ["jedna liczba do kwadratu", "błąd: osobno 1 i 1/2"],
    zlePodpisy: [1],
    wniosek: "liczba mieszana to jedna liczba: 1 1/2 = 3/2",
    mieszane: true,
  }),
  /* ── klasa VII: „Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków” ── */
  // (−3)² − √64 + 2⁻¹ · 4  (= 3)
  przyklad1: zestaw("p1", [B("+", B("−", Pw(N(-3, "("), 2), R(N(64))), B("·", Pw(N(2), -1), N(4)))]),
  // (1/3)⁻² + ∛(−27) · (5 − 2³)  (= 18)
  przyklad3: zestaw("p3", [B("+", Pw(F(1, 3, "("), -2), B("·", R(N(-27), 3), B("−", N(5), Pw(N(2), 3), "(")))]),
  // (−3)² i −3²
  minus7: zestaw("m7", [Pw(N(-3, "("), 2), Ng(Pw(N(3), 2))], {
    podpisy: ["minus w nawiasie", "minus przed potęgą"],
    wniosek: "nawias decyduje, czy minus też idzie do potęgi",
  }),
  // 2⁻³ i (1/3)⁻²
  wykladnik: zestaw("wy", [Pw(N(2), -3), Pw(F(1, 3, "("), -2)], {
    podpisy: ["odwrotność 2³", "odwrotność (1/3)²"],
    wniosek: "wykładnik ujemny daje odwrotność, nie liczbę ujemną",
  }),
  // √(9 + 16)  (= 5; błąd: √9 + √16 = 7)
  pierwiastek: zestaw("pi", [R(B("+", N(9), N(16)))], {
    zle: { drzewa: [B("+", R(N(9)), R(N(16)))], powod: "błąd: √ sumy to nie suma pierwiastków" },
  }),
  /* ── szacowanie i kalkulator ── */
  // 2 + 3 × 4  (= 14; prosty kalkulator: 20)
  kalkulator: zestaw("kal", [B("+", N(2), B("·", N(3), N(4)))], {
    razy: "×",
    zle: { drzewa: [B("·", B("+", N(2), N(3), "zly"), N(4))], powod: "prosty kalkulator liczy po kolei, od lewej" },
  }),
};

/* ───────────────────────── zapis w linijce (układ SVG) ───────────────────────── */

export type Prim =
  | { k: "t"; x: number; y: number; s: string; fs: number; id: string; rola: "num" | "op" }
  | { k: "p"; x: number; y: number; d: string; id: string; rola: "nawias" | "ukryty" | "zly" | "op"; w: number }
  | { k: "r"; x: number; y: number; w: number; h: number; id: string; rola: "num" | "op" };

export interface Rect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Uklad {
  w: number;
  asc: number;
  desc: number;
  prims: Prim[];
  /** prostokąty znaków działań (klikanie) */
  hits: Rect[];
  /** zasięg każdego działania (podświetlenie) */
  ext: Rect[];
  /** zasięg ukrytych nawiasów (kreska, pierwiastek) */
  ukryte: Rect[];
}

const CW: Record<string, number> = { "·": 0.3, ":": 0.3, ",": 0.28, "(": 0.36, ")": 0.36, " ": 0.28, "1": 0.5, "×": 0.56 };
export const szer = (s: string, fs: number) => s.split("").reduce((a, c) => a + (CW[c] ?? 0.6), 0) * fs;

function przesun(u: Uklad, dx: number, dy: number): Uklad {
  const mv = (r: Rect) => ({ ...r, x: r.x + dx, y: r.y + dy });
  return {
    ...u,
    prims: u.prims.map((p) => ({ ...p, x: p.x + dx, y: p.y + dy })),
    hits: u.hits.map(mv),
    ext: u.ext.map(mv),
    ukryte: u.ukryte.map(mv),
  };
}

const pusty = (): Uklad => ({ w: 0, asc: 0, desc: 0, prims: [], hits: [], ext: [], ukryte: [] });

function tekst(s: string, fs: number, id: string, rola: "num" | "op"): Uklad {
  const w = szer(s, fs);
  return {
    w,
    asc: 0.72 * fs,
    desc: 0.2 * fs,
    prims: [{ k: "t", x: 0, y: 0, s, fs, id, rola }],
    hits: rola === "op" ? [{ id, x: -0.1 * fs, y: -0.8 * fs, w: w + 0.2 * fs, h: 1.1 * fs }] : [],
    ext: [],
    ukryte: [],
  };
}

function wiersz(czesci: (Uklad | number)[]): Uklad {
  let x = 0;
  let out = pusty();
  out.asc = 0;
  out.desc = 0;
  for (const c of czesci) {
    if (typeof c === "number") {
      x += c;
      continue;
    }
    const m = przesun(c, x, 0);
    out = {
      w: 0,
      asc: Math.max(out.asc, c.asc),
      desc: Math.max(out.desc, c.desc),
      prims: [...out.prims, ...m.prims],
      hits: [...out.hits, ...m.hits],
      ext: [...out.ext, ...m.ext],
      ukryte: [...out.ukryte, ...m.ukryte],
    };
    x += c.w;
  }
  out.w = x;
  return out;
}

/** Nawias wokół układu: okrągły, kwadratowy, ukryty (przerywany, kreska/pierwiastek) albo „zły” (przerywany, błąd). */
function nawias(u: Uklad, rodzaj: "(" | "[" | "ukryty" | "zly", fs: number, id: string): Uklad {
  const pw = 0.34 * fs;
  const top = -u.asc - 0.06 * fs;
  const bot = u.desc + 0.06 * fs;
  const h = bot - top;
  const rola = rodzaj === "ukryty" ? "ukryty" : rodzaj === "zly" ? "zly" : "nawias";
  const l =
    rodzaj === "["
      ? `M${pw * 0.85},${top} L${pw * 0.3},${top} L${pw * 0.3},${bot} L${pw * 0.85},${bot}`
      : `M${pw * 0.85},${top} Q${pw * 0.08},${top + h / 2} ${pw * 0.85},${bot}`;
  const r =
    rodzaj === "["
      ? `M${pw * 0.15},${top} L${pw * 0.7},${top} L${pw * 0.7},${bot} L${pw * 0.15},${bot}`
      : `M${pw * 0.15},${top} Q${pw * 0.92},${top + h / 2} ${pw * 0.15},${bot}`;
  const m = przesun(u, pw, 0);
  return {
    w: u.w + 2 * pw,
    asc: u.asc + 0.08 * fs,
    desc: u.desc + 0.08 * fs,
    prims: [{ k: "p", x: 0, y: 0, d: l, id, rola, w: 0.075 * fs }, ...m.prims, { k: "p", x: pw + u.w, y: 0, d: r, id, rola, w: 0.075 * fs }],
    hits: m.hits,
    ext: m.ext,
    ukryte: rodzaj === "ukryty" ? [...m.ukryte, { id, x: 0, y: top, w: u.w + 2 * pw, h }] : m.ukryte,
  };
}

/** Liczba: całkowita / dziesiętna w linii, ułamek piętrowo, liczba mieszana – całości i ułamek obok. */
export function ukladLiczby(v: Q, f: Forma, fs: number, id: string): Uklad {
  const zn = v.n < 0;
  const n = Math.abs(v.n);
  if (v.d === 1 || f === "dec" || f === "int") return tekst(liczbaTxt(v, f === "int" ? "frac" : f), fs, id, "num");
  const fsF = 0.7 * fs;
  const cale = f === "mixed" && n > v.d ? Math.floor(n / v.d) : 0;
  const licz = cale ? n % v.d : n;
  const sl = String(licz);
  const sm = String(v.d);
  const bw = Math.max(szer(sl, fsF), szer(sm, fsF)) + 0.16 * fs;
  const barY = -0.3 * fs;
  const ulamek: Uklad = {
    w: bw,
    asc: -barY + 0.1 * fs + 0.72 * fsF,
    desc: barY + 0.1 * fs + 0.72 * fsF + 0.1 * fs,
    prims: [
      { k: "t", x: (bw - szer(sl, fsF)) / 2, y: barY - 0.12 * fs, s: sl, fs: fsF, id, rola: "num" },
      { k: "r", x: 0, y: barY - 0.03 * fs, w: bw, h: 0.06 * fs, id, rola: "num" },
      { k: "t", x: (bw - szer(sm, fsF)) / 2, y: barY + 0.1 * fs + 0.72 * fsF, s: sm, fs: fsF, id, rola: "num" },
    ],
    hits: [],
    ext: [],
    ukryte: [],
  };
  const czesci: (Uklad | number)[] = [];
  if (zn) czesci.push(tekst("−", fs, id, "num"), 0.04 * fs);
  if (cale) czesci.push(tekst(String(cale), fs, id, "num"), 0.05 * fs);
  czesci.push(ulamek);
  return wiersz(czesci);
}

export interface OpcjeUkladu {
  razy: string;
  /** czy pokazać ukryte nawiasy (kreska ułamkowa, pierwiastek) */
  nawiasy: boolean;
}

/** Układ całego wyrażenia w jednej linijce (z ułamkami piętrowymi i pierwiastkami). */
export function uklad(e: E, fs: number, o: OpcjeUkladu, pierwszy = true): Uklad {
  const zewn = (u: Uklad): Uklad => {
    const w = e.nw && e.k !== "num" ? nawias(u, e.nw, fs, e.id) : u;
    if (e.k === "num") return w;
    return { ...w, ext: [...w.ext, { id: e.id, x: 0, y: -w.asc, w: w.w, h: w.asc + w.desc }] };
  };
  const wNawiasie = !!e.nw;
  switch (e.k) {
    case "num": {
      const u = ukladLiczby(e.v, e.f, fs, e.id);
      return e.nw || (e.v.n < 0 && !pierwszy) ? nawias(u, "(", fs, e.id) : u;
    }
    case "bin": {
      const op = e.op === "·" ? o.razy : e.op;
      const g = 0.22 * fs;
      return zewn(wiersz([uklad(e.a, fs, o, wNawiasie || pierwszy), g, tekst(op, fs, e.id, "op"), g, uklad(e.b, fs, o, false)]));
    }
    case "pow": {
      const a = e.a;
      let base = uklad(a, fs, o, pierwszy);
      if (a.k === "num" && !a.nw && (a.v.n < 0 || (!calkowita(a.v) && a.f !== "dec"))) base = nawias(ukladLiczby(a.v, a.f, fs, a.id), "(", fs, a.id);
      const fe = 0.6 * fs;
      const s = String(e.e).replace("-", "−");
      const ew = szer(s, fe);
      const lift = Math.max(0.42 * fs, base.asc - 0.32 * fs);
      const x = base.w + 0.04 * fs;
      return zewn({
        w: x + ew,
        asc: Math.max(base.asc, lift + 0.72 * fe),
        desc: base.desc,
        prims: [...base.prims, { k: "t", x, y: -lift, s, fs: fe, id: e.id, rola: "op" }],
        hits: [...base.hits, { id: e.id, x: x - 0.1 * fs, y: -lift - 0.72 * fe - 0.1 * fs, w: Math.max(ew + 0.2 * fs, 0.5 * fs), h: 0.72 * fe + 0.35 * fs }],
        ext: base.ext,
        ukryte: base.ukryte,
      });
    }
    case "root": {
      let A = uklad(e.a, fs, o, true);
      if (e.a.k !== "num") A = nawias(A, "ukryty", fs, `${e.id}-r`);
      const rw = 0.6 * fs;
      const top = -(A.asc + 0.12 * fs);
      const right = rw + A.w + 0.06 * fs;
      const d = `M0,${-0.3 * fs} L${0.13 * fs},${-0.38 * fs} L${0.3 * fs},${A.desc} L${0.52 * fs},${top} L${right},${top}`;
      const m = przesun(A, rw, 0);
      const prims: Prim[] = [{ k: "p", x: 0, y: 0, d, id: e.id, rola: "op", w: 0.075 * fs }, ...m.prims];
      if (e.st === 3) prims.push({ k: "t", x: 0.02 * fs, y: -0.5 * fs, s: "3", fs: 0.42 * fs, id: e.id, rola: "op" });
      return zewn({
        w: right,
        asc: -top + 0.06 * fs,
        desc: A.desc,
        prims,
        hits: [{ id: e.id, x: -0.05 * fs, y: top - 0.05 * fs, w: 0.6 * fs, h: -top + A.desc + 0.1 * fs }, ...m.hits],
        ext: m.ext,
        ukryte: m.ukryte,
      });
    }
    case "neg": {
      const A = e.a.k === "num" ? nawias(ukladLiczby(e.a.v, e.a.f, fs, e.a.id), "(", fs, e.a.id) : uklad(e.a, fs, o, true);
      return zewn(wiersz([tekst("−", fs, e.id, "op"), 0.04 * fs, A]));
    }
    case "frac": {
      let A = uklad(e.a, fs, o, true);
      let Bv = uklad(e.b, fs, o, true);
      if (e.a.k !== "num") A = nawias(A, "ukryty", fs, `${e.id}-l`);
      if (e.b.k !== "num") Bv = nawias(Bv, "ukryty", fs, `${e.id}-m`);
      const bw = Math.max(A.w, Bv.w) + 0.3 * fs;
      const barY = -0.3 * fs;
      const yA = barY - 0.2 * fs - A.desc;
      const yB = barY + 0.2 * fs + Bv.asc;
      const mA = przesun(A, (bw - A.w) / 2, yA);
      const mB = przesun(Bv, (bw - Bv.w) / 2, yB);
      return zewn({
        w: bw,
        asc: A.asc - yA,
        desc: yB + Bv.desc,
        prims: [...mA.prims, { k: "r", x: 0, y: barY - 0.035 * fs, w: bw, h: 0.07 * fs, id: e.id, rola: "op" }, ...mB.prims],
        hits: [{ id: e.id, x: 0, y: barY - 0.2 * fs, w: bw, h: 0.4 * fs }, ...mA.hits, ...mB.hits],
        ext: [...mA.ext, ...mB.ext],
        ukryte: [...mA.ukryte, ...mB.ukryte],
      });
    }
  }
}
