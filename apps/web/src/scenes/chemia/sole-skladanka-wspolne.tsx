/**
 * Pomocnik sceny `chemia/sole-skladanka` (SVG, bez three.js): dane jonów i soli z lekcji chemii kl. VIII
 * („Sole: kation metalu spotyka anion reszty kwasowej”, „Dziewięć soli, które zbudowały nasz świat”),
 * układanie wzoru (reguła krzyża, skracanie, nawias, kolejność w octanach), nazwa soli i rysunki anionów.
 *
 * Rzeczy, które warto kiedyś przenieść do `svg-wspolne.tsx`: `Anion` (model drobinowy anionu reszty kwasowej
 * z ładunkiem całej grupy) i `szerokoscWzoru` (przybliżona szerokość wzoru – do rysowania strzałek obok wzorów).
 */
import { Atom, C, FONT, Wiazanie, promien, rozbierzWzor } from "./svg-wspolne";

export const RZYM = ["", "I", "II", "III", "IV"];

/* ───────────────────────── kationy metali (te z lekcji) ───────────────────────── */

export interface Metal {
  sym: string;
  /** wartościowość = ładunek kationu */
  v: number;
  /** nazwa metalu w dopełniaczu (do nazwy soli i kationu) */
  dop: string;
  /** zmienna wartościowość – w nazwie cyfra rzymska w nawiasie */
  zmienna: boolean;
  /** skąd stała wartościowość (do podpisu pod nazwą) */
  skad: string;
}

export const METALE: Record<string, Metal> = {
  na: { sym: "Na", v: 1, dop: "sodu", zmienna: false, skad: "sód (1. grupa)" },
  k: { sym: "K", v: 1, dop: "potasu", zmienna: false, skad: "potas (1. grupa)" },
  ca: { sym: "Ca", v: 2, dop: "wapnia", zmienna: false, skad: "wapń (2. grupa)" },
  mg: { sym: "Mg", v: 2, dop: "magnezu", zmienna: false, skad: "magnez (2. grupa)" },
  al: { sym: "Al", v: 3, dop: "glinu", zmienna: false, skad: "glin" },
  fe: { sym: "Fe", v: 3, dop: "żelaza", zmienna: true, skad: "żelazo" },
  cu: { sym: "Cu", v: 2, dop: "miedzi", zmienna: true, skad: "miedź" },
};

/** „żelaza(III)”, „sodu” */
export const metalWNazwie = (m: Metal) => `${m.dop}${m.zmienna ? `(${RZYM[m.v]})` : ""}`;
/** zapis kationu do `Wzor`/`Zdanie`: „Al^3+” */
export const kation = (m: Metal) => `${m.sym}^${m.v > 1 ? m.v : ""}+`;

/* ───────────────────────── aniony reszt kwasowych (te z lekcji) ───────────────────────── */

type AtomModelu = { el: string; x: number; y: number; r: number };

export interface Reszta {
  /** wzór reszty bez ładunku */
  wz: string;
  v: number;
  /** nazwa rodziny soli (pierwszy człon nazwy) */
  sol: string;
  /** przymiotnik anionu: l. poj. i l. mn. („siarczanowy(VI)”, „siarczanowe(VI)”) */
  przym: [string, string];
  /** reszta z jednego atomu (bez nawiasu) */
  jednoatomowa: boolean;
  /** octany: metal na końcu wzoru */
  metalNaKoncu?: boolean;
  /** model drobinowy (umowne położenia, środek grupy w 0,0) */
  atomy: AtomModelu[];
  wiazania: [number, number][];
  /** promień obwódki grupy */
  rg: number;
}

const O = (x: number, y: number): AtomModelu => ({ el: "O", x, y, r: 12.5 });
const trzyO = (d: number) => [O(0, -d), O(d * 0.866, d * 0.5), O(-d * 0.866, d * 0.5)];
const czteryO = (d: number) => [O(d * 0.707, -d * 0.707), O(d * 0.707, d * 0.707), O(-d * 0.707, d * 0.707), O(-d * 0.707, -d * 0.707)];

export const RESZTY: Record<string, Reszta> = {
  cl: { wz: "Cl", v: 1, sol: "chlorek", przym: ["chlorkowy", "chlorkowe"], jednoatomowa: true, atomy: [{ el: "Cl", x: 0, y: 0, r: 27 }], wiazania: [], rg: 27 },
  no3: {
    wz: "NO3",
    v: 1,
    sol: "azotan(V)",
    przym: ["azotanowy(V)", "azotanowe(V)"],
    jednoatomowa: false,
    atomy: [{ el: "N", x: 0, y: 0, r: 14.5 }, ...trzyO(27)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    rg: 42,
  },
  so4: {
    wz: "SO4",
    v: 2,
    sol: "siarczan(VI)",
    przym: ["siarczanowy(VI)", "siarczanowe(VI)"],
    jednoatomowa: false,
    atomy: [{ el: "S", x: 0, y: 0, r: 17 }, ...czteryO(28)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
    rg: 44,
  },
  co3: {
    wz: "CO3",
    v: 2,
    sol: "węglan",
    przym: ["węglanowy", "węglanowe"],
    jednoatomowa: false,
    atomy: [{ el: "C", x: 0, y: 0, r: 14.5 }, ...trzyO(27)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    rg: 42,
  },
  po4: {
    wz: "PO4",
    v: 3,
    sol: "fosforan(V)",
    przym: ["fosforanowy(V)", "fosforanowe(V)"],
    jednoatomowa: false,
    atomy: [{ el: "P", x: 0, y: 0, r: 17 }, ...czteryO(28)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
    rg: 44,
  },
  ch3coo: {
    wz: "CH3COO",
    v: 1,
    sol: "octan",
    przym: ["octanowy", "octanowe"],
    jednoatomowa: false,
    metalNaKoncu: true,
    atomy: [
      { el: "C", x: -13, y: 0, r: 13 },
      { el: "C", x: 12, y: 0, r: 13 },
      { el: "O", x: 27, y: -17, r: 12 },
      { el: "O", x: 27, y: 17, r: 12 },
      { el: "H", x: -23, y: -18, r: 7.5 },
      { el: "H", x: -34, y: 0, r: 7.5 },
      { el: "H", x: -23, y: 18, r: 7.5 },
    ],
    wiazania: [
      [0, 1],
      [1, 2],
      [1, 3],
      [0, 4],
      [0, 5],
      [0, 6],
    ],
    rg: 44,
  },
};

/* ── wodorosole (LO, zakres rozszerzony – lekcja „Klasyfikacja i nazewnictwo związków nieorganicznych”) ──
 * Anion zachowuje część kwasowych atomów wodoru: H przyczepiony do jednego z atomów tlenu (umowne położenia).
 * Indeksy atomów: 0 – atom centralny, 1… – tlen, dalej wodory. */
const Hh = (x: number, y: number): AtomModelu => ({ el: "H", x, y, r: 8 });

Object.assign(RESZTY, {
  hco3: {
    wz: "HCO3",
    v: 1,
    sol: "wodorowęglan",
    przym: ["wodorowęglanowy", "wodorowęglanowe"],
    jednoatomowa: false,
    atomy: [{ el: "C", x: 0, y: 0, r: 14.5 }, O(0, -26), O(22.5, 13), O(-22.5, 13), Hh(-35.5, 20.5)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [3, 4],
    ],
    rg: 50,
  },
  hso3: {
    wz: "HSO3",
    v: 1,
    sol: "wodorosiarczan(IV)",
    przym: ["wodorosiarczanowy(IV)", "wodorosiarczanowe(IV)"],
    jednoatomowa: false,
    atomy: [{ el: "S", x: 0, y: 0, r: 16 }, O(0, -27), O(23.4, 13.5), O(-23.4, 13.5), Hh(-36.4, 21)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [3, 4],
    ],
    rg: 50,
  },
  hso4: {
    wz: "HSO4",
    v: 1,
    sol: "wodorosiarczan(VI)",
    przym: ["wodorosiarczanowy(VI)", "wodorosiarczanowe(VI)"],
    jednoatomowa: false,
    atomy: [{ el: "S", x: 0, y: 0, r: 16 }, ...czteryO(27), Hh(-30, 30)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [3, 5],
    ],
    rg: 50,
  },
  h2po4: {
    wz: "H2PO4",
    v: 1,
    sol: "diwodorofosforan(V)",
    przym: ["diwodorofosforanowy(V)", "diwodorofosforanowe(V)"],
    jednoatomowa: false,
    atomy: [{ el: "P", x: 0, y: 0, r: 16 }, ...czteryO(27), Hh(-30, 30), Hh(30, 30)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [3, 5],
      [2, 6],
    ],
    rg: 50,
  },
  hpo4: {
    wz: "HPO4",
    v: 2,
    sol: "wodorofosforan(V)",
    przym: ["wodorofosforanowy(V)", "wodorofosforanowe(V)"],
    jednoatomowa: false,
    atomy: [{ el: "P", x: 0, y: 0, r: 16 }, ...czteryO(27), Hh(-30, 30)],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [3, 5],
    ],
    rg: 50,
  },
} satisfies Record<string, Reszta>);

/** Anion wodorotlenkowy OH⁻ – trzeci rodzaj jonu w hydroksosolach (parametr `oh` sceny). */
export const RESZTA_OH: Reszta = {
  wz: "OH",
  v: 1,
  sol: "wodorotlenek",
  przym: ["wodorotlenkowy", "wodorotlenkowe"],
  jednoatomowa: false,
  atomy: [
    { el: "O", x: -6, y: -3, r: 15 },
    { el: "H", x: 12, y: 10, r: 9 },
  ],
  wiazania: [[0, 1]],
  rg: 30,
};

/** zapis anionu do `Wzor`/`Zdanie`: „SO4^2-” */
export const anion = (r: Reszta) => `${r.wz}^${r.v > 1 ? r.v : ""}-`;

/* ───────────────────────── hydroksosole ───────────────────────── */

const MNOZNIK = ["", "", "di", "tri", "tetra"];

/** Wzór hydroksosoli: metal, (OH) zaraz po metalu, potem reszta – „Cu2(OH)2CO3”, „Al(OH)Cl2”, „Mg(OH)NO3”. */
export function wzorHydroksosoli(m: Metal, r: Reszta, nk: number, noh: number, na: number): string {
  const M = `${m.sym}${nk > 1 ? nk : ""}`;
  const OH = `(OH)${noh > 1 ? noh : ""}`;
  const R = na > 1 ? (r.jednoatomowa ? `${r.wz}${na}` : `(${r.wz})${na}`) : r.wz;
  return `${M}${OH}${R}`;
}

/** Nazwa jak w lekcji: „hydroksochlorek magnezu”, „dihydroksowęglan miedzi(II)”, „hydroksodichlorek glinu”. */
export function nazwaHydroksosoli(m: Metal, r: Reszta, noh: number, na: number): string {
  return `${MNOZNIK[noh] ?? ""}hydrokso${MNOZNIK[na] ?? ""}${r.sol} ${metalWNazwie(m)}`;
}

/** Najmniejsze liczby kationów i reszt (1–4), dla których nk·v = noh + na·v_reszty; null – brak takiej pary. */
export function ulozHydroksosol(m: Metal, r: Reszta, noh: number): { nk: number; na: number } | null {
  for (let nk = 1; nk <= 4; nk++)
    for (let na = 1; na + noh <= 4; na++) if (nk * m.v === noh + na * r.v) return { nk, na };
  return null;
}

/* ───────────────────────── wzór i nazwa ───────────────────────── */

const nwd = (a: number, b: number): number => (b === 0 ? a : nwd(b, a % b));

export interface Sol {
  /** liczba kationów i anionów we wzorze (po skróceniu) */
  nk: number;
  na: number;
  /** indeksy „na krzyż” przed skróceniem */
  ik: number;
  ia: number;
  /** przez ile skrócono (1 = nie skracamy) */
  dzielnik: number;
  wzor: string;
  wzorPrzedSkroceniem: string;
  nazwa: string;
  nawias: boolean;
}

/** Wzór soli dla podanej liczby kationów i anionów (indeks 1 nie jest pisany, nawias tylko przy reszcie wieloatomowej). */
export function zapiszWzor(m: Metal, r: Reszta, nk: number, na: number): string {
  const M = `${m.sym}${nk > 1 ? nk : ""}`;
  const R = na > 1 ? (r.jednoatomowa ? `${r.wz}${na}` : `(${r.wz})${na}`) : r.wz;
  return r.metalNaKoncu ? `${R}${M}` : `${M}${R}`;
}

export function ulozSol(m: Metal, r: Reszta): Sol {
  const ik = r.v;
  const ia = m.v;
  const d = nwd(ik, ia);
  const nk = ik / d;
  const na = ia / d;
  return {
    nk,
    na,
    ik,
    ia,
    dzielnik: d,
    wzor: zapiszWzor(m, r, nk, na),
    wzorPrzedSkroceniem: zapiszWzor(m, r, ik, ia),
    nazwa: `${r.sol} ${metalWNazwie(m)}`,
    nawias: !r.jednoatomowa && na > 1,
  };
}

/** Pary, które da się zapisać, ale w wodzie taka sól się nie tworzy (rozkłada się) – uczciwa uwaga w scenie. */
export function tylkoZapis(mId: string, rId: string): boolean {
  return rId === "co3" && (mId === "al" || mId === "fe");
}

/** „1 kation glinu”, „2 kationy glinu”, „3 aniony siarczanowe(VI)” (do 4 sztuk). */
export function podpisKationow(m: Metal, n: number): string {
  return n === 1 ? `kation ${metalWNazwie(m)}` : `${n} kationy ${metalWNazwie(m)}`;
}
export function podpisAnionow(r: Reszta, n: number): string {
  return n === 1 ? `anion ${r.przym[0]}` : `${n} aniony ${r.przym[1]}`;
}

/* ───────────────────────── szerokość wzoru (przybliżona) ───────────────────────── */

function znak(ch: string): number {
  if (ch === " ") return 0.28;
  if (ch === "(" || ch === ")") return 0.37;
  if (/[A-Z]/.test(ch)) return ch === "I" ? 0.3 : 0.7;
  if (/[0-9+−-]/.test(ch)) return 0.64;
  return ch === "l" || ch === "i" ? 0.28 : 0.58;
}

/** Przybliżona szerokość wzoru zapisanego `Wzor` w danym rozmiarze pisma (krój Inter). */
export function szerokoscWzoru(s: string, size: number): number {
  return rozbierzWzor(s).reduce((a, p) => a + [...p.t].reduce((b, ch) => b + znak(ch), 0) * size * (p.poz === "zwykly" ? 1 : 0.68), 0);
}

/* ───────────────────────── rysunki drobin ───────────────────────── */

/** Znaczek ładunku całej grupy (jak w scenie dysocjacji). */
export function LadunekGrupy({ x, y, n, r = 15 }: { x: number; y: number; n: number; r?: number }) {
  const z = `${Math.abs(n) > 1 ? Math.abs(n) : ""}${n > 0 ? "+" : "−"}`;
  const kol = n > 0 ? C.plus : C.minus;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={C.ink} stroke={kol} strokeWidth={2} />
      <text x={x} y={y + r * 0.4} textAnchor="middle" fontSize={r * (z.length > 1 ? 1.05 : 1.3)} fontWeight={700} fill={kol} fontFamily={FONT}>
        {z}
      </text>
    </g>
  );
}

/** Kation metalu w środku (0,0); promień jak w innych scenach chemii. */
export function Kation({ m, r }: { m: Metal; r?: number }) {
  return <Atom x={0} y={0} el={m.sym} r={r ?? promien(m.sym, 22)} ladunek={m.v} />;
}

/** Anion reszty kwasowej w środku (0,0): jeden atom z ładunkiem albo grupa atomów w przerywanej obwódce z ładunkiem grupy. */
export function Anion({ r: rs, podpisy = true }: { r: Reszta; podpisy?: boolean }) {
  if (rs.jednoatomowa) {
    const a = rs.atomy[0]!;
    return <Atom x={0} y={0} el={a.el} r={a.r} ladunek={-rs.v} podpis={podpisy} />;
  }
  return (
    <g>
      <circle cx={0} cy={0} r={rs.rg} fill="rgba(74,168,255,0.06)" stroke={C.minus} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="5 5" />
      {rs.wiazania.map(([a, b], i) => (
        <Wiazanie key={i} x1={rs.atomy[a]!.x} y1={rs.atomy[a]!.y} x2={rs.atomy[b]!.x} y2={rs.atomy[b]!.y} width={2.4} />
      ))}
      {rs.atomy.map((a, i) => (
        <Atom key={i} x={a.x} y={a.y} el={a.el} r={a.r} podpis={podpisy && a.r >= 12} />
      ))}
      <LadunekGrupy x={rs.rg * 0.74} y={-rs.rg * 0.74} n={-rs.v} />
    </g>
  );
}

/** Mała drobina do zlewki (bez podpisu): kation albo anion – kolor atomu centralnego, znak ładunku. */
export function MalyJon({ x, y, el, ladunek }: { x: number; y: number; el: string; ladunek: number }) {
  return <Atom x={x} y={y} el={el} r={9.5} ladunek={ladunek} podpis={false} />;
}


/* ───────────────────────── dziewięć soli z lekcji „Dziewięć soli…” ───────────────────────── */

export type Rozp = "dobrze" | "slabo" | "nie";

export interface SolCodzienna {
  id: string;
  metal: string;
  reszta: string;
  /** krótki przykład użycia na karcie */
  karta: string;
  /** nazwa zwyczajowa (pod nazwą systematyczną) */
  zwyczajowa?: string;
  rozp: Rozp;
  /** kluczowa cecha (dwa krótkie wiersze) – jak w tabeli „Ściągawka” */
  cecha: [string, string];
  /** szkoda dla środowiska w nadmiarze (z ramki „Kiedy pomocne sole szkodzą środowisku?”) */
  koszt?: [string, string];
}

export const SOLE9: SolCodzienna[] = [
  { id: "nacl", metal: "na", reszta: "cl", karta: "sól kuchenna", zwyczajowa: "sól kuchenna, kamienna", rozp: "dobrze", cecha: ["słona; roztwór 0,9% to", "sól fizjologiczna"], koszt: ["sól drogowa zasala glebę", "i niszczy drzewa przy drogach"] },
  { id: "cacl2", metal: "ca", reszta: "cl", karta: "odladzanie", rozp: "dobrze", cecha: ["higroskopijny: chłonie wodę", "z powietrza; topi lód w mrozie"] },
  { id: "kno3", metal: "k", reszta: "no3", karta: "saletra – nawóz", zwyczajowa: "saletra potasowa", rozp: "dobrze", cecha: ["źródło azotu i potasu;", "przy ogrzewaniu wydziela tlen"], koszt: ["wypłukany z pól do wód:", "eutrofizacja (zakwit glonów)"] },
  { id: "caso4", metal: "ca", reszta: "so4", karta: "gips", zwyczajowa: "gips", rozp: "slabo", cecha: ["wyprażony i zmieszany z wodą", "szybko twardnieje"] },
  { id: "mgso4", metal: "mg", reszta: "so4", karta: "sól gorzka", zwyczajowa: "sól gorzka, Epsom", rozp: "dobrze", cecha: ["gorzka; źródło magnezu", "dla roślin (chlorofil)"] },
  { id: "na2co3", metal: "na", reszta: "co3", karta: "soda – szkło", zwyczajowa: "soda kalcynowana", rozp: "dobrze", cecha: ["obniża temperaturę topnienia", "piasku – wytop szkła"] },
  { id: "caco3", metal: "ca", reszta: "co3", karta: "kreda, marmur", zwyczajowa: "wapień, marmur, kreda", rozp: "nie", cecha: ["reaguje z kwasami –", "odkwasza glebę"] },
  { id: "na3po4", metal: "na", reszta: "po4", karta: "odtłuszczanie", rozp: "dobrze", cecha: ["odtłuszcza; wiąże jony Ca²⁺", "i Mg²⁺ – zmiękcza wodę"], koszt: ["fosforany w ściekach:", "eutrofizacja jezior i rzek"] },
  { id: "ca3po42", metal: "ca", reszta: "po4", karta: "kości i zęby", zwyczajowa: "fosforyty", rozp: "nie", cecha: ["twardy – budulec kości", "i szkliwa zębów"] },
];

export const ROZP_OPIS: Record<Rozp, string> = {
  dobrze: "w wodzie: dobrze się rozpuszcza",
  slabo: "w wodzie: słabo się rozpuszcza",
  nie: "w wodzie: nie rozpuszcza się",
};

/** Atom „centralny” anionu do małych drobin w zlewce (S dla SO₄²⁻, C dla CO₃²⁻ …). */
export const atomCentralny = (r: Reszta) => (r.wz === "CH3COO" ? "C" : r.atomy[0]!.el);
