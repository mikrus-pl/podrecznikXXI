/**
 * Pomocnik sceny `chemia/budowa-atomu-i-izotopy` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * - `PIERWIASTKI_20` – pierwiastki o Z = 1…20: symbol, polska nazwa, dopełniacz („jon sodu”), średnia masa atomowa,
 *   trwałe izotopy i typowy ładunek jonu prostego (dane z układu okresowego, zaokrąglone jak w tablicach szkolnych),
 * - `stanJadra(Z, N)` – czy jądro o takim składzie jest trwałe (ostrożnie: twierdzimy tylko to, co pewne),
 * - `nazwaDrobiny`, `symbolJonu`, `zapisTekstem`, `nuklidZKlucza` – nazwy i zapisy drobin,
 * - `typyRowno` – równomierne wymieszanie protonów z neutronami w krążku (dodanie jednej cząstki nie tasuje całości),
 * - `ZapisDrobiny` – zapis ᴬ_Z E z ładunkiem jonu w prawym górnym rogu,
 * - `Licznik` – przyciski „−” i „+” z liczbą cząstek pośrodku.
 */
import { Guzik, Nuklid, szerNuklidu, typyNukleonow } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT } from "./svg-wspolne";

export interface Pierwiastek {
  Z: number;
  sym: string;
  nazwa: string;
  /** dopełniacz: „jądro węgla”, „kation sodu” */
  dop: string;
  /** średnia masa atomowa w unitach (jak w układzie okresowym) */
  masa: number;
  /** liczby masowe trwałych izotopów występujących w przyrodzie */
  trwale: number[];
  /** typowy ładunek jonu prostego (0 – brak typowego jonu prostego) */
  jon: number;
}

const P = (Z: number, sym: string, nazwa: string, dop: string, masa: number, trwale: number[], jon = 0): Pierwiastek => ({ Z, sym, nazwa, dop, masa, trwale, jon });

/** Pierwiastki o Z = 1…20. */
export const PIERWIASTKI_20: Pierwiastek[] = [
  P(1, "H", "wodór", "wodoru", 1.008, [1, 2], 1),
  P(2, "He", "hel", "helu", 4.003, [3, 4]),
  P(3, "Li", "lit", "litu", 6.94, [6, 7], 1),
  P(4, "Be", "beryl", "berylu", 9.012, [9], 2),
  P(5, "B", "bor", "boru", 10.81, [10, 11]),
  P(6, "C", "węgiel", "węgla", 12.01, [12, 13]),
  P(7, "N", "azot", "azotu", 14.01, [14, 15], -3),
  P(8, "O", "tlen", "tlenu", 16.0, [16, 17, 18], -2),
  P(9, "F", "fluor", "fluoru", 19.0, [19], -1),
  P(10, "Ne", "neon", "neonu", 20.18, [20, 21, 22]),
  P(11, "Na", "sód", "sodu", 22.99, [23], 1),
  P(12, "Mg", "magnez", "magnezu", 24.31, [24, 25, 26], 2),
  P(13, "Al", "glin", "glinu", 26.98, [27], 3),
  P(14, "Si", "krzem", "krzemu", 28.09, [28, 29, 30]),
  P(15, "P", "fosfor", "fosforu", 30.97, [31], -3),
  P(16, "S", "siarka", "siarki", 32.06, [32, 33, 34, 36], -2),
  P(17, "Cl", "chlor", "chloru", 35.45, [35, 37], -1),
  P(18, "Ar", "argon", "argonu", 39.95, [36, 38, 40]),
  P(19, "K", "potas", "potasu", 39.1, [39, 41], 1),
  // ⁴⁸Ca rozpada się tak wolno (czas połowicznego rozpadu ok. 10¹⁹ lat), że w tablicach szkolnych jest trwały
  P(20, "Ca", "wapń", "wapnia", 40.08, [40, 42, 43, 44, 46, 48], 2),
];

export const Z_MAX = PIERWIASTKI_20.length;
export const pierwiastek = (Z: number): Pierwiastek => PIERWIASTKI_20[Math.min(Z_MAX, Math.max(1, Math.round(Z))) - 1]!;

/** Znane izotopy promieniotwórcze z lekcji (klucz „Z-A”). */
const PROMIENIOTWORCZE: Record<string, string> = {
  "1-3": "Tryt – promieniotwórczy izotop wodoru.",
  "6-14": "Węgiel-14 służy do datowania znalezisk.",
  "19-40": "Potas-40 występuje naturalnie w skałach.",
};

/** Uwagi o izotopach trwałych omawianych w lekcji (klucz „Z-A”). */
const UWAGI: Record<string, string> = {
  "1-1": "Prot – jedyne jądro bez neutronu.",
  "1-2": "Deuter – rzadki, trwały izotop wodoru.",
  "6-12": "To ok. 99% węgla na Ziemi.",
  "6-13": "To ok. 1% węgla na Ziemi.",
  "17-35": "To ok. 3/4 chloru w przyrodzie.",
  "17-37": "To ok. 1/4 chloru w przyrodzie.",
};

export type KlasaJadra = "trwale" | "promieniotworcze" | "nietrwale" | "bez-neutronow";

export interface StanJadra {
  klasa: KlasaJadra;
  /** jedno albo dwa krótkie zdania o trwałości */
  opis: string[];
  /** uwaga o izotopie (z lekcji) albo "" */
  uwaga: string;
}

const duza = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Trwałość jądra o Z protonach i N neutronach (Z = 1…20). Każde jądro spoza listy trwałych izotopów jest nietrwałe –
 * to pewne; nie twierdzimy natomiast, jak szybko się rozpada ani czy w ogóle da się je wytworzyć.
 */
export function stanJadra(Z: number, N: number): StanJadra {
  const el = pierwiastek(Z);
  const A = Z + N;
  const k = `${Z}-${A}`;
  const kto = `${duza(el.nazwa)}-${A}`;
  if (el.trwale.includes(A)) return { klasa: "trwale", opis: [`${kto}: jądro trwałe.`], uwaga: UWAGI[k] ?? "" };
  if (PROMIENIOTWORCZE[k]) return { klasa: "promieniotworcze", opis: [`${kto}: jądro nietrwałe (promieniotwórcze).`], uwaga: PROMIENIOTWORCZE[k]! };
  if (N === 0) return { klasa: "bez-neutronow", opis: ["Same protony się odpychają – bez neutronów", "takie jądro nie utrzyma się w całości."], uwaga: "" };
  return { klasa: "nietrwale", opis: [`${kto}: jądro nietrwałe – samo się rozpada.`], uwaga: "" };
}

/** Izotopy pokazywane do wyboru: trwałe oraz promieniotwórcze znane z lekcji. */
export function izotopyDoWyboru(Z: number): { A: number; trwaly: boolean }[] {
  const el = pierwiastek(Z);
  const extra = Object.keys(PROMIENIOTWORCZE)
    .map((k) => k.split("-").map(Number) as [number, number])
    .filter(([z]) => z === Z)
    .map(([, A]) => A);
  return [...el.trwale.map((A) => ({ A, trwaly: true })), ...extra.map((A) => ({ A, trwaly: false }))].sort((a, b) => a.A - b.A);
}

const ANIONY: Record<number, string> = { 1: "wodorkowy", 7: "azotkowy", 8: "tlenkowy", 9: "fluorkowy", 15: "fosforkowy", 16: "siarczkowy", 17: "chlorkowy" };

/** „atom obojętny”, „kation sodu”, „anion chlorkowy” – z ładunku wypadkowego q = Z − e. */
export function nazwaDrobiny(Z: number, q: number): string {
  const el = pierwiastek(Z);
  if (q === 0) return "atom obojętny";
  if (q > 0) return `kation ${el.dop}`;
  const typowy = el.jon === q || (Z === 1 && q === -1);
  return typowy && ANIONY[Z] ? `anion ${ANIONY[Z]}` : `anion ${el.dop}`;
}

/** Ładunek jonu zapisany po chemicznemu: najpierw liczba, potem znak („2+”, „−”); 0 → "". */
export function zapisLadunku(q: number): string {
  if (q === 0) return "";
  return `${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "−"}`;
}

/** Zapis do `Wzor`: „Na^+”, „O^2-”, „C”. */
export function symbolJonu(Z: number, q: number): string {
  const s = pierwiastek(Z).sym;
  return q === 0 ? s : `${s}^${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "-"}`;
}

/** Liczba ze znakiem: +6, −6, 0. */
export const zeZnakiem = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

const GORNE = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const DOLNE = "₀₁₂₃₄₅₆₇₈₉";
const indeks = (n: number, znaki: string) =>
  String(n)
    .split("")
    .map((c) => znaki[Number(c)] ?? c)
    .join("");

/** Zapis jądra zwykłym tekstem: ¹⁴₆C (do zdań w scenie). */
export const zapisTekstem = (Z: number, A: number) => `${indeks(A, GORNE)}${indeks(Z, DOLNE)}${pierwiastek(Z).sym}`;

/** „C-14” → { Z: 6, N: 8 } (tylko pierwiastki o Z ≤ 20; inaczej null). */
export function nuklidZKlucza(klucz: unknown): { Z: number; N: number } | null {
  const m = /^([A-Za-z]{1,2})-(\d{1,2})$/.exec(String(klucz ?? "").trim());
  if (!m) return null;
  const el = PIERWIASTKI_20.find((p) => p.sym === m[1]);
  const A = Number(m[2]);
  return el && A >= el.Z ? { Z: el.Z, N: A - el.Z } : null;
}

/**
 * Które miejsca krążka zajmują protony: Z protonów rozłożonych równomiernie między neutronami. W odróżnieniu od
 * losowego tasowania dodanie jednej cząstki zmienia układ tylko nieznacznie.
 */
export function typyRowno(Z: number, A: number): boolean[] {
  if (A <= 4) return typyNukleonow(Z, A);
  return Array.from({ length: A }, (_, i) => Math.floor(((i + 1) * Z) / A) > Math.floor((i * Z) / A));
}

/**
 * Zapis drobiny wyśrodkowany w `cx`: pełny ᴬ_Z E (liczba Z w kolorze protonów) albo sam symbol; ładunek jonu
 * w prawym górnym rogu – dodatni różowy, ujemny niebieski.
 */
export function ZapisDrobiny({ cx, y, Z, A, q, fs, pelny }: { cx: number; y: number; Z: number; A: number; q: number; fs: number; pelny: boolean }) {
  const sym = pierwiastek(Z).sym;
  const wS = pelny ? szerNuklidu(A, Z, sym, fs) : sym.length * fs * 0.66;
  const lad = zapisLadunku(q);
  const fl = fs * 0.6;
  const wL = lad ? lad.length * fl * 0.62 + 3 : 0;
  const x0 = cx - (wS + wL) / 2;
  return (
    <g>
      {pelny ? (
        <Nuklid x={x0} y={y} A={A} Z={Z} sym={sym} fs={fs} fill={C.text} kolorZ={C.proton} />
      ) : (
        <text x={x0} y={y} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {sym}
        </text>
      )}
      {lad && (
        <text x={x0 + wS + 3} y={y - fs * 0.42} fontSize={fl} fontWeight={700} fill={q > 0 ? C.plus : C.minus} fontFamily={FONT}>
          {lad}
        </text>
      )}
    </g>
  );
}

/**
 * Licznik cząstek: podpis w kolorze cząstki, pod nim „−”, liczba, „+”. Przy `blokada` przyciski są przygaszone,
 * ale kliknięcie nadal trafia do `onZmiana(0)` – scena może wtedy wyjaśnić, dlaczego nic się nie zmienia.
 */
export function Licznik({
  x,
  y,
  w,
  podpis,
  kolor,
  wartosc,
  min,
  max,
  blokada = false,
  nazwaCzastki,
  onZmiana,
}: {
  x: number;
  y: number;
  w: number;
  podpis: string;
  kolor: string;
  wartosc: number;
  min: number;
  max: number;
  blokada?: boolean;
  /** biernik liczby pojedynczej do opisu przycisku: „proton”, „neutron”, „elektron” */
  nazwaCzastki: string;
  onZmiana: (delta: number) => void;
}) {
  const bw = Math.min(54, Math.max(38, w * 0.34));
  const bh = 44;
  return (
    <g>
      <rect x={x} y={y - 18} width={w} height={bh + 26} fill="transparent" />
      <circle cx={x + w / 2 - podpis.length * 4.3 - 9} cy={y - 5} r={5} fill={kolor} />
      <text x={x + w / 2 + 6} y={y} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={kolor} fontFamily={FONT}>
        {podpis}
      </text>
      <Guzik x={x} y={y + 8} w={bw} h={bh} label="−" opis={`usuń ${nazwaCzastki}`} onClick={() => onZmiana(blokada || wartosc <= min ? 0 : -1)} kolor={kolor} wyl={blokada || wartosc <= min} fs={24} />
      <text x={x + w / 2} y={y + 8 + bh / 2 + 8} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {wartosc}
      </text>
      <Guzik x={x + w - bw} y={y + 8} w={bw} h={bh} label="+" opis={`dodaj ${nazwaCzastki}`} onClick={() => onZmiana(blokada || wartosc >= max ? 0 : 1)} kolor={kolor} wyl={blokada || wartosc >= max} fs={24} />
    </g>
  );
}
