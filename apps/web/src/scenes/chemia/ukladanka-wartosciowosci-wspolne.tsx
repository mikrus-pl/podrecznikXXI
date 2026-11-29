/**
 * Pomocnik sceny `chemia/ukladanka-wartosciowosci` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * - `PIERW` – pierwiastki z lekcji o wartościowości (kl. VII): nazwa, dopełniacz, wartościowości (I–VI), czy w nazwie
 *   związku podajemy wartościowość w nawiasie, nazwa „-ek” (tlenek, chlorek, siarczek…) i ładunek jonu prostego,
 * - `czytajPare("C(IV)-O")`, `czytajJon("Al3+")`, `czytajWzor("FeCl3")` – odczyt kluczy z YAML-u,
 * - `nazwaZwiazku`, `nazwaJonowego` – nazewnictwo związków dwupierwiastkowych jak w lekcji
 *   (tlenek węgla(IV), tlenek glinu, chlorek żelaza(III); woda, amoniak, metan, chlorowodór, siarkowodór),
 * - `ukladRak` – „metoda rąk”: atomy dwóch pierwiastków łączą ręce po kolei (zachłannie) i układają się
 *   jak we wzorze strukturalnym (atom o wyższej wartościowości w środku, łańcuch O=Al–O–Al=O), wolne ręce zostają,
 * - `STRUKTURY`, `lancuch` – wzory strukturalne z lekcji (siatka jak w zapisie z kreskami w podręczniku),
 * - `Czasteczka` – rysunek: atomy (`Atom`), kreski wiązań (`Wiazanie`), wolne ręce i półkreski czekające na partnera.
 */
import type { ReactNode } from "react";
import { Atom, C, FONT, Wiazanie, clamp, kolorPierwiastka, promien, rozbierzWzor } from "./svg-wspolne";

export const RZYM = ["0", "I", "II", "III", "IV", "V", "VI", "VII"];
export const rzym = (n: number) => RZYM[n] ?? String(n);

export interface Pierw {
  sym: string;
  nazwa: string;
  /** dopełniacz: „tlenek węgla”, „kation sodu” */
  dop: string;
  /** wartościowości z lekcji (pierwsza = domyślna) */
  wart: number[];
  /** w nazwie związku podajemy wartościowość w nawiasie (pierwiastek o zmiennej wartościowości) */
  zmienna: boolean;
  metal: boolean;
  /** nazwa związku, gdy pierwiastek stoi we wzorze na drugim miejscu */
  ek?: string;
  /** wartościowość w tej roli (siarka w siarczkach – II) */
  ekWart?: number;
  /** ładunek jonu prostego (z lekcji) */
  jon?: number;
}

const p = (sym: string, nazwa: string, dop: string, wart: number[], o: Partial<Pierw> = {}): Pierw => ({
  sym,
  nazwa,
  dop,
  wart,
  zmienna: false,
  metal: false,
  ...o,
});

/** Pierwiastki z tabeli wartościowości (lekcja „Wartościowość…”) i z przykładów lekcji o wzorach. */
export const PIERW: Record<string, Pierw> = {
  H: p("H", "wodór", "wodoru", [1], { ek: "wodorek", ekWart: 1, jon: 1 }),
  Li: p("Li", "lit", "litu", [1], { metal: true, jon: 1 }),
  Na: p("Na", "sód", "sodu", [1], { metal: true, jon: 1 }),
  K: p("K", "potas", "potasu", [1], { metal: true, jon: 1 }),
  Mg: p("Mg", "magnez", "magnezu", [2], { metal: true, jon: 2 }),
  Ca: p("Ca", "wapń", "wapnia", [2], { metal: true, jon: 2 }),
  Ba: p("Ba", "bar", "baru", [2], { metal: true, jon: 2 }),
  Al: p("Al", "glin", "glinu", [3], { metal: true, jon: 3 }),
  Fe: p("Fe", "żelazo", "żelaza", [2, 3], { metal: true, zmienna: true }),
  Cu: p("Cu", "miedź", "miedzi", [1, 2], { metal: true, zmienna: true }),
  C: p("C", "węgiel", "węgla", [2, 4], { zmienna: true }),
  N: p("N", "azot", "azotu", [3, 5], { zmienna: true, ek: "azotek", ekWart: 3, jon: -3 }),
  // w kl. VII tylko V, ale w nazwie tlenku fosforu wartościowość podajemy (lekcja: „tlenek fosforu(V)”)
  P: p("P", "fosfor", "fosforu", [5], { zmienna: true }),
  S: p("S", "siarka", "siarki", [2, 4, 6], { zmienna: true, ek: "siarczek", ekWart: 2, jon: -2 }),
  O: p("O", "tlen", "tlenu", [2], { ek: "tlenek", ekWart: 2, jon: -2 }),
  F: p("F", "fluor", "fluoru", [1], { ek: "fluorek", ekWart: 1, jon: -1 }),
  Cl: p("Cl", "chlor", "chloru", [1], { ek: "chlorek", ekWart: 1, jon: -1 }),
  Br: p("Br", "brom", "bromu", [1], { ek: "bromek", ekWart: 1, jon: -1 }),
  I: p("I", "jod", "jodu", [1], { ek: "jodek", ekWart: 1, jon: -1 }),
};

export const pierw = (sym: string): Pierw => PIERW[sym] ?? p(sym, sym, sym, [1]);

export const nwd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : nwd(b, a % b));

/** Kolor napisów i przycisków pierwiastka – grafitowy węgiel byłby na ciemnym tle nieczytelny. */
export const kolorNapisu = (sym: string) => (sym === "C" ? "#b9bccd" : sym === "Ba" ? "#c9b6e6" : kolorPierwiastka(sym));

/** Wzór dwupierwiastkowy do `Wzor`: („Al”, 2, „O”, 3) → „Al2O3”. */
export const wzorDwu = (a: string, na: number, b: string, nb: number) => `${a}${na > 1 ? na : ""}${b}${nb > 1 ? nb : ""}`;

/* ───────────────────────── odczyt kluczy z YAML-u ───────────────────────── */

const RZYM_NA_LICZBE: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 };

function czytajCzlon(s: string, drugi: boolean): { el: Pierw; v: number } | null {
  const m = /^([A-Z][a-z]?)(?:\((I|II|III|IV|V|VI|VII)\))?$/.exec(s.trim());
  if (!m || !PIERW[m[1]!]) return null;
  const el = PIERW[m[1]!]!;
  const v = m[2] ? RZYM_NA_LICZBE[m[2]]! : drugi ? (el.ekWart ?? el.wart[0]!) : el.wart[0]!;
  return { el, v };
}

/** „C(IV)-O” → węgiel o wartościowości IV i tlen (II). Pierwiastek bez nawiasu ma swoją pierwszą wartościowość. */
export function czytajPare(s: unknown): { a: Pierw; va: number; b: Pierw; vb: number } {
  const [x, y] = String(s ?? "").split("-");
  const a = czytajCzlon(x ?? "", false);
  const b = czytajCzlon(y ?? "", true);
  if (!a || !b) return { a: PIERW.H!, va: 1, b: PIERW.O!, vb: 2 };
  return { a: a.el, va: a.v, b: b.el, vb: b.v };
}

/** „Al3+” → glin, +3; „O2-” → tlen, −2; „Fe” → żelazo bez ładunku (null). */
export function czytajJon(s: unknown): { el: Pierw; q: number | null } {
  const m = /^([A-Z][a-z]?)(\d?)([+-])?$/.exec(String(s ?? "").trim());
  const el = (m && PIERW[m[1]!]) || PIERW.Na!;
  if (!m || !m[3]) return { el, q: null };
  const n = m[2] ? Number(m[2]) : 1;
  return { el, q: m[3] === "+" ? n : -n };
}

/** „FeCl3” → Fe ×1, Cl ×3 (dwa pierwiastki). */
export function czytajWzor(s: unknown): { a: Pierw; na: number; b: Pierw; nb: number } | null {
  const m = /^([A-Z][a-z]?)(\d*)([A-Z][a-z]?)(\d*)$/.exec(String(s ?? "").trim());
  if (!m || !PIERW[m[1]!] || !PIERW[m[3]!]) return null;
  return { a: PIERW[m[1]!]!, na: m[2] ? Number(m[2]) : 1, b: PIERW[m[3]!]!, nb: m[4] ? Number(m[4]) : 1 };
}

/* ───────────────────────── nazewnictwo ───────────────────────── */

/** Wodorki niemetali o nazwach zwyczajowych (lekcja „Wzory i nazwy…”, ramka „Zapamiętaj”). */
const ZWYCZAJOWE: Record<string, string> = {
  H2O: "woda",
  NH3: "amoniak",
  CH4: "metan",
  HCl: "chlorowodór",
  H2S: "siarkowodór",
  HBr: "bromowodór",
  HF: "fluorowodór",
  HI: "jodowodór",
};

/** Nazwa związku dwupierwiastkowego o najprostszym wzorze `wzor`: „tlenek węgla(IV)”, „tlenek glinu”; "" – brak nazwy. */
export function nazwaZwiazku(a: Pierw, va: number, b: Pierw, wzor: string): string {
  if (ZWYCZAJOWE[wzor]) return ZWYCZAJOWE[wzor]!;
  if (!b.ek || a.sym === "H" || a.sym === b.sym) return "";
  return `${b.ek} ${a.dop}${a.zmienna ? `(${rzym(va)})` : ""}`;
}

/** Nazwa związku jonowego z kationu (ładunek q) i anionu: „chlorek żelaza(III)”, „siarczek wapnia”. */
export function nazwaJonowego(kat: Pierw, q: number, an: Pierw): string {
  if (!an.ek) return "";
  return `${an.ek} ${kat.dop}${kat.zmienna ? `(${rzym(Math.abs(q))})` : ""}`;
}

/** Ładunek po chemicznemu: „3+”, „−”, „2−”. */
export const zapisLadunku = (q: number) => (q === 0 ? "0" : `${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "−"}`);
/** Jon do `Wzor`: („Al”, 3) → „Al^3+”. */
export const jonDoWzoru = (sym: string, q: number) => (q === 0 ? sym : `${sym}^${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "-"}`);
/** Liczba ze znakiem po polsku (minus typograficzny): +6, −6, 0. */
export const zeZnakiem = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

/** Szacunkowa szerokość wzoru w SVG (do układania wiersza: wzór, strzałka, nazwa). */
export function szerWzoru(s: string, size: number): number {
  let w = 0;
  for (const k of rozbierzWzor(s)) {
    const f = k.poz === "zwykly" ? size : size * 0.68;
    for (const ch of k.t) w += f * (/[A-Z]/.test(ch) ? 0.76 : /[a-z]/.test(ch) ? 0.52 : 0.58);
  }
  return w;
}
/** Szacunkowa szerokość zwykłego napisu (Inter): strzałka i znaki działań są szersze od liter. */
export function szerNapisu(s: string, size: number): number {
  let w = 0;
  for (const ch of s) w += size * (ch === " " ? 0.28 : ch === "→" ? 1 : /[÷=+−–]/.test(ch) ? 0.66 : /[0-9]/.test(ch) ? 0.6 : /[A-ZĄĆĘŁŃÓŚŹŻ]/.test(ch) ? 0.68 : 0.53);
  return w;
}

/* ───────────────────────── rysunek cząsteczki ───────────────────────── */

export interface AtomG {
  el: string;
  /** położenie w kratkach siatki */
  gx: number;
  gy: number;
  /** wolne ręce, które nie czekają na żadnego partnera (metoda rąk) */
  wolne: number;
  /** liczba w kółeczku przy atomie (kontrola kresek) */
  znaczek?: number | null;
  wyroznij?: boolean;
}

export interface WiazanieG {
  i: number;
  j: number;
  /** krotność docelowa (1–3) */
  k: number;
  /** ile kresek już narysowanych w całości; reszta – półkreski wyciągnięte od obu atomów */
  pelne: number;
  /** od której kreski zaczynają się „nowe” (pojawiają się płynnie) */
  noweOd?: number;
}

/** Atom o wartościowości `v` w danej cząsteczce: ile kresek ma w sumie. */
export function kreskiAtomu(i: number, w: WiazanieG[], tylkoPelne = false): number {
  return w.reduce((s, b) => s + (b.i === i || b.j === i ? (tylkoPelne ? b.pelne : b.k) : 0), 0);
}

const odl = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

/** Kierunki (stopnie; 0 = w prawo, 90 = w górę) dla `n` wolnych rąk – jak najdalej od kresek i od siebie. */
export function kierunkiRak(zajete: number[], n: number): number[] {
  const kand = [0, 180, 90, 270, 45, 135, 225, 315];
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    let best = kand.find((c) => !out.includes(c)) ?? 0;
    let bestD = -1;
    for (const c of kand) {
      if (out.includes(c)) continue;
      const all = [...zajete, ...out];
      const d = all.length ? Math.min(...all.map((u) => odl(u, c))) : 360;
      if (d > bestD + 0.01) {
        bestD = d;
        best = c;
      }
    }
    out.push(best);
  }
  return out;
}

export interface Ramka {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Przeliczenie siatki na piksele: kratka `g`, środek rysunku w środku ramki. */
export function dopasuj(atomy: { gx: number; gy: number }[], r: Ramka, gMax: number) {
  const xs = atomy.map((a) => a.gx);
  const ys = atomy.map((a) => a.gy);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const g = Math.min(gMax, r.w / (maxX - minX + 1.3), r.h / (maxY - minY + 1.3));
  const cx = r.x + r.w / 2 - ((minX + maxX) / 2) * g;
  const cy = r.y + r.h / 2 - ((minY + maxY) / 2) * g;
  return { g, px: (gx: number) => cx + gx * g, py: (gy: number) => cy + gy * g };
}

const LINIA = "rgba(255,255,255,0.62)";

/**
 * Cząsteczka (albo „schemat rąk”) na siatce. Kreski pełne – białe; półkreski (ręce wyciągnięte do partnera) i wolne
 * ręce – w kolorze akcentu z kółeczkiem „dłoni” na końcu. `pojaw` (0–1) – płynne pojawianie się nowych kresek i znaczków.
 */
export function Czasteczka({ atomy, wiazania, ramka, gMax = 92, pojaw = 1 }: { atomy: AtomG[]; wiazania: WiazanieG[]; ramka: Ramka; gMax?: number; pojaw?: number }) {
  if (!atomy.length) return null;
  const { g, px, py } = dopasuj(atomy, ramka, gMax);
  const baza = clamp(g * 0.28, 9, 23);
  const R = atomy.map((a) => Math.max(a.el === "H" ? 11 : 12, promien(a.el, baza)));
  const P = atomy.map((a) => ({ x: px(a.gx), y: py(a.gy) }));
  const sw = clamp(g * 0.045, 2, 3);
  const gap = sw * 1.9;
  const reka = (x1: number, y1: number, x2: number, y2: number, key: string, op = 1) => (
    <g key={key} opacity={op}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.accent} strokeWidth={sw * 0.9} strokeLinecap="round" />
      <circle cx={x2} cy={y2} r={sw * 1.25} fill={C.ink} stroke={C.accent} strokeWidth={sw * 0.7} />
    </g>
  );

  const kreski: ReactNode[] = [];
  const zajete: number[][] = atomy.map(() => []);
  wiazania.forEach((b, n) => {
    const a = P[b.i]!;
    const c = P[b.j]!;
    const dx = c.x - a.x;
    const dy = c.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    zajete[b.i]!.push((Math.atan2(-dy, dx) * 180) / Math.PI);
    zajete[b.j]!.push((Math.atan2(dy, -dx) * 180) / Math.PI);
    const k = clamp(b.k, 1, 3);
    const offs = k === 1 ? [0] : k === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
    const pelne = clamp(b.pelne, 0, k);
    const noweOd = b.noweOd ?? k;
    if (pelne === k && noweOd >= k) {
      kreski.push(<Wiazanie key={`w${n}`} x1={a.x} y1={a.y} x2={c.x} y2={c.y} krotnosc={k as 1 | 2 | 3} color={LINIA} width={sw} />);
      return;
    }
    offs.forEach((o, l) => {
      const ox = -uy * o;
      const oy = ux * o;
      const op = l >= noweOd ? pojaw : 1;
      if (l < pelne) {
        kreski.push(<line key={`w${n}-${l}`} x1={a.x + ox} y1={a.y + oy} x2={c.x + ox} y2={c.y + oy} stroke={LINIA} strokeWidth={sw} strokeLinecap="round" opacity={op} />);
      } else {
        // dwie półkreski: każda z rąk wyciągnięta do partnera, z przerwą pośrodku
        const wolneMiejsce = len - R[b.i]! - R[b.j]!;
        const L = clamp(wolneMiejsce / 2 - sw * 2.2, 4, g * 0.3);
        kreski.push(reka(a.x + ux * R[b.i]! + ox, a.y + uy * R[b.i]! + oy, a.x + ux * (R[b.i]! + L) + ox, a.y + uy * (R[b.i]! + L) + oy, `ra${n}-${l}`));
        kreski.push(reka(c.x - ux * R[b.j]! + ox, c.y - uy * R[b.j]! + oy, c.x - ux * (R[b.j]! + L) + ox, c.y - uy * (R[b.j]! + L) + oy, `rb${n}-${l}`));
      }
    });
  });

  // wolne ręce bez partnera (metoda rąk)
  const wolne: ReactNode[] = [];
  atomy.forEach((a, i) => {
    if (!a.wolne) return;
    const L = clamp(g * 0.3, 9, 20);
    kierunkiRak(zajete[i]!, a.wolne).forEach((deg, m) => {
      const ux = Math.cos((deg * Math.PI) / 180);
      const uy = -Math.sin((deg * Math.PI) / 180);
      const r = R[i]!;
      wolne.push(reka(P[i]!.x + ux * r, P[i]!.y + uy * r, P[i]!.x + ux * (r + L), P[i]!.y + uy * (r + L), `f${i}-${m}`));
    });
  });

  return (
    <g>
      <g>{kreski}</g>
      <g>{wolne}</g>
      {atomy.map((a, i) => (
        <Atom key={i} x={P[i]!.x} y={P[i]!.y} el={a.el} r={R[i]!} wyroznij={a.wyroznij} />
      ))}
      {atomy.map((a, i) => {
        if (a.znaczek == null) return null;
        const r = R[i]!;
        const bx = P[i]!.x + r * 0.78 + 5;
        const by = P[i]!.y - r * 0.78 - 5;
        return (
          <g key={`z${i}`} opacity={pojaw}>
            <circle cx={bx} cy={by} r={10} fill={C.ink} stroke={C.accent} strokeWidth={1.6} />
            <text x={bx} y={by + 4.8} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.accent} fontFamily={FONT}>
              {a.znaczek}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── metoda rąk: dwa pierwiastki ───────────────────────── */

export interface UkladRak {
  atomy: AtomG[];
  wiazania: WiazanieG[];
  /** wolne ręce pierwszego i drugiego pierwiastka */
  wolneA: number;
  wolneB: number;
  /** liczba osobnych, jednakowych drobin, gdy wszystkie ręce zajęte (np. C₂O₄ = 2 × CO₂) */
  kopie: number;
}

type Slot = [number, number];
const L: Slot = [-1, 0];
const Rr: Slot = [1, 0];
const U: Slot = [0, -1];
const D: Slot = [0, 1];

/**
 * Atomy pierwiastka A (na) i B (nb) łączą ręce po kolei. W środku stają atomy o wyższej wartościowości (przy równej –
 * mniej liczne, potem pierwszy pierwiastek); każdy z nich oddaje swoje ręce kolejnym atomom drugiego pierwiastka.
 * Dzięki temu atom zewnętrzny dzieli najwyżej dwa sąsiednie atomy środkowe, a układ wygląda jak wzór strukturalny
 * z lekcji: H–O–H, O=C=O, O=Al–O–Al=O, O=N(=O)–O–N(=O)=O. Drobiny, które się nie łączą, stoją osobno.
 */
export function ukladRak(sa: string, va: number, na: number, sb: string, vb: number, nb: number, aspekt = 1.7): UkladRak {
  const srodekA = va > vb || (va === vb && na <= nb);
  const nc = srodekA ? na : nb;
  const no = srodekA ? nb : na;
  const vc = srodekA ? va : vb;
  const vo = srodekA ? vb : va;
  const sc = srodekA ? sa : sb;
  const so = srodekA ? sb : sa;
  const zostalo = Array.from({ length: no }, () => vo);
  const wolneC = Array.from({ length: nc }, () => vc);
  const lacza: { c: number; o: number; k: number }[] = [];
  let j = 0;
  for (let c = 0; c < nc; c++) {
    while (wolneC[c]! > 0 && j < no) {
      const k = Math.min(wolneC[c]!, zostalo[j]!);
      lacza.push({ c, o: j, k });
      wolneC[c]! -= k;
      zostalo[j]! -= k;
      if (zostalo[j] === 0) j++;
    }
  }

  // składowe: kolejne atomy środkowe połączone wspólnym atomem zewnętrznym
  const sasiedzi = (o: number) => [...new Set(lacza.filter((l) => l.o === o).map((l) => l.c))];
  const grupy: number[][] = [];
  for (let c = 0; c < nc; c++) {
    const prev = grupy[grupy.length - 1];
    const wspolny = c > 0 && lacza.some((l) => l.c === c && sasiedzi(l.o).includes(c - 1));
    if (prev && wspolny) prev.push(c);
    else grupy.push([c]);
  }

  const atomy: AtomG[] = [];
  const wiazania: WiazanieG[] = [];
  let x0 = 0;
  const skladowe: { od: number; do: number }[] = [];
  const umiesc = (el: string, gx: number, gy: number) => {
    atomy.push({ el, gx, gy, wolne: 0 });
    return atomy.length - 1;
  };
  for (const gr of grupy) {
    const od = atomy.length;
    const idxC = new Map<number, number>();
    const idxO = new Map<number, number>();
    let minX = 0;
    let maxX = 0;
    gr.forEach((c, k) => {
      idxC.set(c, umiesc(sc, x0 + 2 * k, 0));
      maxX = Math.max(maxX, 2 * k);
    });
    gr.forEach((c, k) => {
      const moje = lacza.filter((l) => l.c === c);
      const wolneSloty: Slot[] = [];
      const maPrev = k > 0;
      const maNext = k < gr.length - 1 && moje.some((l) => sasiedzi(l.o).includes(gr[k + 1]!));
      if (gr.length === 1) wolneSloty.push(L, Rr, U, D, [-1, -1], [1, -1], [-1, 1], [1, 1]);
      else {
        if (!maPrev) wolneSloty.push(L);
        if (!maNext) wolneSloty.push(Rr);
        wolneSloty.push(U, D);
        if (!maPrev) wolneSloty.push([-1, -1], [-1, 1]);
        if (!maNext) wolneSloty.push([1, -1], [1, 1]);
      }
      const wlasne = moje.filter((l) => sasiedzi(l.o).length === 1);
      // jedyny sąsiad samotnego atomu środkowego stoi w kolejności wzoru: H–Cl, Mg=O, ale H–O… (środek = drugi)
      if (gr.length === 1 && wlasne.length === 1) wolneSloty.splice(0, 2, srodekA ? Rr : L, srodekA ? L : Rr);
      let dodatkowe = 2;
      wlasne.forEach((l, m) => {
        const s = wolneSloty[m] ?? ([0, m % 2 ? dodatkowe : -dodatkowe++] as Slot);
        const io = umiesc(so, x0 + 2 * k + s[0], s[1]);
        idxO.set(l.o, io);
        minX = Math.min(minX, 2 * k + s[0]);
        maxX = Math.max(maxX, 2 * k + s[0]);
        wiazania.push({ i: idxC.get(c)!, j: io, k: l.k, pelne: l.k });
      });
      if (maNext) {
        const wsp = moje.find((l) => sasiedzi(l.o).includes(gr[k + 1]!))!;
        const io = umiesc(so, x0 + 2 * k + 1, 0);
        idxO.set(wsp.o, io);
        wiazania.push({ i: idxC.get(c)!, j: io, k: wsp.k, pelne: wsp.k });
      }
      if (maPrev) {
        const wsp = moje.find((l) => sasiedzi(l.o).includes(gr[k - 1]!));
        if (wsp) wiazania.push({ i: idxC.get(c)!, j: idxO.get(wsp.o)!, k: wsp.k, pelne: wsp.k });
      }
      atomy[idxC.get(c)!]!.wolne = wolneC[c]!;
    });
    idxO.forEach((ia, o) => {
      atomy[ia]!.wolne = zostalo[o]!;
    });
    // przesunięcie, żeby lewy brzeg składowej był w x0
    if (minX < 0) for (let a = od; a < atomy.length; a++) atomy[a]!.gx -= minX;
    skladowe.push({ od, do: atomy.length });
    x0 += maxX - minX + 2;
  }
  // atomy zewnętrzne, których nikt nie złapał
  for (let o = 0; o < no; o++) {
    if (lacza.some((l) => l.o === o)) continue;
    const od = atomy.length;
    atomy.push({ el: so, gx: x0, gy: 0, wolne: vo });
    skladowe.push({ od, do: od + 1 });
    x0 += 2;
  }

  const wolneCs = wolneC.reduce((s, v) => s + v, 0);
  const wolneOs = zostalo.reduce((s, v) => s + v, 0);
  const wolneA = srodekA ? wolneCs : wolneOs;
  const wolneB = srodekA ? wolneOs : wolneCs;
  const k = nwd(na, nb);
  const kopie = wolneA === 0 && wolneB === 0 ? k : 1;
  return { atomy: zawin(atomy, skladowe, aspekt), wiazania, wolneA, wolneB, kopie };
}

/** Długi rząd składowych łamiemy na 2–3 wiersze, gdy dzięki temu kratka wyjdzie większa (telefon, dużo atomów). */
function zawin(atomy: AtomG[], skladowe: { od: number; do: number }[], ASPEKT: number): AtomG[] {
  if (skladowe.length < 2) return atomy;
  const box = skladowe.map((s) => {
    const a = atomy.slice(s.od, s.do);
    const xs = a.map((t) => t.gx);
    const ys = a.map((t) => t.gy);
    return { x0: Math.min(...xs), w: Math.max(...xs) - Math.min(...xs) + 1, up: -Math.min(...ys, 0), down: Math.max(...ys, 0) };
  });
  const calosc = box.reduce((s, b) => s + b.w, 0) + box.length - 1;
  const wys1 = Math.max(...box.map((b) => b.up)) + Math.max(...box.map((b) => b.down)) + 1;
  // ASPEKT = szerokość : wysokość ramki rysunku – wybieramy liczbę wierszy, przy której kratka jest największa
  let best = { g: Math.min(ASPEKT / (calosc + 1.3), 1 / (wys1 + 1.3)), wiersze: [skladowe.map((_, i) => i)] };
  for (const n of [2, 3]) {
    if (skladowe.length < n) break;
    const cel = calosc / n;
    const wiersze: number[][] = [[]];
    let szer = 0;
    box.forEach((b, i) => {
      const cur = wiersze[wiersze.length - 1]!;
      if (cur.length && szer + 1 + b.w > cel + 0.5 && wiersze.length < n) {
        wiersze.push([i]);
        szer = b.w;
      } else {
        cur.push(i);
        szer += (cur.length > 1 ? 1 : 0) + b.w;
      }
    });
    const szerW = Math.max(...wiersze.map((w) => w.reduce((s, i) => s + box[i]!.w, 0) + w.length - 1));
    const wys = wiersze.reduce((s, w) => s + Math.max(...w.map((i) => box[i]!.up)) + Math.max(...w.map((i) => box[i]!.down)) + 1, 0) + (wiersze.length - 1) * 0.6;
    const g = Math.min(ASPEKT / (szerW + 1.3), 1 / (wys + 1.3));
    if (g > best.g * 1.05) best = { g, wiersze };
  }
  if (best.wiersze.length === 1) return atomy;
  const out = atomy.map((a) => ({ ...a }));
  let y = 0;
  best.wiersze.forEach((w) => {
    const up = Math.max(...w.map((i) => box[i]!.up));
    const down = Math.max(...w.map((i) => box[i]!.down));
    let x = 0;
    w.forEach((i) => {
      const s = skladowe[i]!;
      for (let a = s.od; a < s.do; a++) {
        out[a]!.gx = atomy[a]!.gx - box[i]!.x0 + x;
        out[a]!.gy = atomy[a]!.gy + y + up;
      }
      x += box[i]!.w + 1;
    });
    y += up + down + 1.6;
  });
  // wyśrodkowanie wierszy
  const wiersze = best.wiersze.map((w) => {
    const ids = w.flatMap((i) => Array.from({ length: skladowe[i]!.do - skladowe[i]!.od }, (_, k) => skladowe[i]!.od + k));
    const xs = ids.map((a) => out[a]!.gx);
    return { ids, w: Math.max(...xs) - Math.min(...xs) };
  });
  const maxW = Math.max(...wiersze.map((w) => w.w));
  wiersze.forEach((w) => w.ids.forEach((a) => (out[a]!.gx += (maxW - w.w) / 2)));
  return out;
}

/* ───────────────────────── wzory strukturalne z lekcji ───────────────────────── */

export interface Struktura {
  wzor: string;
  nazwa: string;
  atomy: [string, number, number][];
  wiazania: [number, number, 1 | 2 | 3][];
  /** atom centralny – przy nim liczymy kreski w kontroli */
  centrum?: number;
  /** krótka uwaga pod wzorem (umowność modelu) */
  uwaga?: string;
}

const S = (wzor: string, nazwa: string, atomy: [string, number, number][], wiazania: [number, number, 1 | 2 | 3][], centrum?: number, uwaga?: string): Struktura => ({
  wzor,
  nazwa,
  atomy,
  wiazania,
  centrum,
  uwaga,
});

/** Cząsteczki z lekcji „Rysujemy wzory strukturalne…” i „Wzory strukturalne kwasów…” – ułożone jak w podręczniku. */
export const STRUKTURY: Record<string, Struktura> = {
  h2: S("H2", "wodór", [["H", 0, 0], ["H", 1, 0]], [[0, 1, 1]]),
  cl2: S("Cl2", "chlor", [["Cl", 0, 0], ["Cl", 1, 0]], [[0, 1, 1]]),
  o2: S("O2", "tlen", [["O", 0, 0], ["O", 1, 0]], [[0, 1, 2]]),
  n2: S("N2", "azot", [["N", 0, 0], ["N", 1, 0]], [[0, 1, 3]]),
  hcl: S("HCl", "chlorowodór", [["H", 0, 0], ["Cl", 1, 0]], [[0, 1, 1]]),
  h2o: S("H2O", "woda", [["H", 0, 0], ["O", 1, 0], ["H", 2, 0]], [[0, 1, 1], [1, 2, 1]], 1, "Wzór strukturalny nie pokazuje kształtu: cząsteczka wody jest kątowa."),
  nh3: S("NH3", "amoniak", [["N", 1, 1], ["H", 1, 0], ["H", 0, 1], ["H", 2, 1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], 0),
  co: S("CO", "tlenek węgla(II)", [["C", 0, 0], ["O", 1, 0]], [[0, 1, 2]], 0, "Model szkolny: węgiel II i tlen II, więc dwie kreski."),
  co2: S("CO2", "tlenek węgla(IV)", [["O", 0, 0], ["C", 1, 0], ["O", 2, 0]], [[0, 1, 2], [1, 2, 2]], 1),
  so2: S("SO2", "tlenek siarki(IV)", [["O", 0, 0], ["S", 1, 0], ["O", 2, 0]], [[0, 1, 2], [1, 2, 2]], 1),
  h2so4: S(
    "H2SO4",
    "kwas siarkowy(VI)",
    [["S", 1, 1], ["O", 0, 1], ["O", 2, 1], ["O", 1, 0], ["H", 0, 0], ["O", 1, 2], ["H", 0, 2]],
    [[0, 1, 2], [0, 2, 2], [0, 3, 1], [3, 4, 1], [0, 5, 1], [5, 6, 1]],
    0,
  ),
  hno3: S(
    "HNO3",
    "kwas azotowy(V)",
    [["N", 1, 1], ["O", 0, 1], ["O", 2, 1], ["O", 1, 0], ["H", 0, 0]],
    [[0, 1, 2], [0, 2, 2], [0, 3, 1], [3, 4, 1]],
    0,
    "Szkolny model wartościowości: azot V, czyli 5 kresek.",
  ),
  h2co3: S(
    "H2CO3",
    "kwas węglowy",
    [["C", 1, 1], ["O", 2, 1], ["O", 1, 0], ["H", 0, 0], ["O", 1, 2], ["H", 0, 2]],
    [[0, 1, 2], [0, 2, 1], [2, 3, 1], [0, 4, 1], [4, 5, 1]],
    0,
  ),
  h3po4: S(
    "H3PO4",
    "kwas fosforowy(V)",
    [["P", 2, 1], ["O", 3, 1], ["O", 2, 0], ["H", 1, 0], ["O", 1, 1], ["H", 0, 1], ["O", 2, 2], ["H", 1, 2]],
    [[0, 1, 2], [0, 2, 1], [2, 3, 1], [0, 4, 1], [4, 5, 1], [0, 6, 1], [6, 7, 1]],
    0,
  ),
  ch3cooh: S(
    "CH3COOH",
    "kwas octowy",
    [["C", 1, 1], ["C", 2, 1], ["H", 1, 0], ["H", 0, 1], ["H", 1, 2], ["O", 3, 1], ["O", 2, 2], ["H", 3, 2]],
    [[0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 1, 1], [1, 5, 2], [1, 6, 1], [6, 7, 1]],
  ),
};

const ALKANY = ["metan", "etan", "propan", "butan", "pentan"];
const ALKOHOLE = ["metanol", "etanol"];
export const N_ALKAN = ALKANY.length;
export const N_ALKOHOL = ALKOHOLE.length;

/** Łańcuch węglowy jak w lekcji: n atomów C w rzędzie, wodory nad i pod; alkohol – na końcu grupa –O–H. */
export function lancuch(n: number, alkohol: boolean): Struktura {
  const nn = clamp(Math.round(n), 1, alkohol ? N_ALKOHOL : N_ALKAN);
  const atomy: [string, number, number][] = [["H", 0, 1]];
  const wiazania: [number, number, 1 | 2 | 3][] = [];
  const ci: number[] = [];
  for (let i = 0; i < nn; i++) {
    atomy.push(["C", i + 1, 1]);
    const c = atomy.length - 1;
    ci.push(c);
    atomy.push(["H", i + 1, 0]);
    wiazania.push([c, c + 1, 1]);
    atomy.push(["H", i + 1, 2]);
    wiazania.push([c, c + 2, 1]);
    if (i === 0) wiazania.push([0, c, 1]);
    else wiazania.push([ci[i - 1]!, c, 1]);
  }
  const ost = ci[ci.length - 1]!;
  if (alkohol) {
    atomy.push(["O", nn + 1, 1]);
    wiazania.push([ost, atomy.length - 1, 1]);
    atomy.push(["H", nn + 2, 1]);
    wiazania.push([atomy.length - 2, atomy.length - 1, 1]);
  } else {
    atomy.push(["H", nn + 1, 1]);
    wiazania.push([ost, atomy.length - 1, 1]);
  }
  const wzor = alkohol ? (nn === 1 ? "CH3OH" : `C${nn}H${2 * nn + 1}OH`) : nn === 1 ? "CH4" : `C${nn}H${2 * nn + 2}`;
  return { wzor, nazwa: (alkohol ? ALKOHOLE : ALKANY)[nn - 1]!, atomy, wiazania, centrum: nn === 1 && !alkohol ? 1 : undefined };
}

/** Skróty do łańcuchów o stałej długości. */
export const ALIASY: Record<string, [number, boolean]> = {
  ch4: [1, false],
  c2h6: [2, false],
  c3h8: [3, false],
  c4h10: [4, false],
  ch3oh: [1, true],
  c2h5oh: [2, true],
};
