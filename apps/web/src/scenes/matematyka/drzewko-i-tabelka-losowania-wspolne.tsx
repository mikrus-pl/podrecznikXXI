/**
 * Pomocnik sceny `matematyka/drzewko-i-tabelka-losowania` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * - ułamki (skracanie), odmiana liczebników, szacowanie szerokości napisów,
 * - doświadczenia losowe z lekcji kl. VIII: moneta, kostka, dwie monety, dwie kostki, jedna kula z urny,
 *   dwie kule ze zwracaniem i bez zwracania – wyniki elementarne i zdarzenia (prawdopodobieństwo liczone
 *   dokładnie: m wyników sprzyjających z n równie prawdopodobnych),
 * - deterministyczny ciąg wyników (`seeded` z zestawu) i skumulowane trafienia (częstość po każdej próbie),
 * - drobne rysunki: ścianka kostki, moneta, kula, ułamek piętrowy, przycisk w scenie.
 */
import type { ReactNode } from "react";
import { seeded } from "../kit";
import { FONT, P } from "./plansza";

/* ───────────────────────── liczby i napisy ───────────────────────── */

export const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** Ułamek m/n po skróceniu (0/n → 0/1). */
export function skroc(m: number, n: number): [number, number] {
  if (n === 0) return [0, 1];
  if (m === 0) return [0, 1];
  const d = nwd(m, n);
  return [m / d, n / d];
}

/** Odmiana: 1 zestaw, 2–4 zestawy (ale 12–14 zestawów), 5+ zestawów. */
export function forma(n: number, f: readonly [string, string, string]): string {
  if (n === 1) return f[0];
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? f[1] : f[2];
}

/** Przybliżona szerokość napisu w kroju Inter (jednostki viewBox). */
export const szer = (s: string, fs: number) => s.length * fs * 0.56;

/** Rozmiar czcionki, przy którym napis zmieści się w `maxW` (nie mniej niż `min`). */
export const dopasuj = (s: string, fs: number, maxW: number, min = 13) => Math.max(min, Math.min(fs, maxW / Math.max(1, s.length * 0.56)));

/* ───────────────────────── kule w urnie ───────────────────────── */

export type KolorKuli = "czerwona" | "zielona" | "niebieska" | "biala" | "czarna";

/** Kolory kul – stonowane, odróżnialne od akcentu (limonkowego). */
export const KULA: Record<KolorKuli, { kolor: string; skrot: string; formy: readonly [string, string, string] }> = {
  czerwona: { kolor: "#e8707a", skrot: "C", formy: ["czerwona", "czerwone", "czerwonych"] },
  zielona: { kolor: "#5fd3a3", skrot: "Z", formy: ["zielona", "zielone", "zielonych"] },
  niebieska: { kolor: "#7d93e0", skrot: "N", formy: ["niebieska", "niebieskie", "niebieskich"] },
  // kule białe i czarne (lekcje liceum, zespół M4) – „czarna” jest ciemnoszara, żeby była widoczna na ciemnym tle
  biala: { kolor: "#ecebf4", skrot: "B", formy: ["biała", "białe", "białych"] },
  czarna: { kolor: "#77758f", skrot: "Cz", formy: ["czarna", "czarne", "czarnych"] },
};

/** Etykieta kuli o numerze `i` w urnie, np. „C2” (numerujemy kule każdego koloru osobno, jak w lekcji). */
export function etykietaKuli(kule: KolorKuli[], i: number): string {
  const k = kule[i]!;
  let nr = 0;
  for (let j = 0; j <= i; j++) if (kule[j] === k) nr++;
  return `${KULA[k].skrot}${nr}`;
}

/* ───────────────────────── doświadczenia i zdarzenia ───────────────────────── */

export type DoswId = "moneta" | "kostka" | "dwie-monety" | "dwie-kostki" | "kula" | "dwie-kule";
export const DOSWIADCZENIA: DoswId[] = ["moneta", "kostka", "dwie-monety", "dwie-kostki", "kula", "dwie-kule"];

export interface Dosw {
  id: DoswId;
  /** jeden etap (jeden rzut, jedna kula) albo dwa etapy (para wyników) */
  etapy: 1 | 2;
  /** liczba wyników jednego etapu: moneta 2, kostka 6, urna – liczba kul */
  k: number;
  /** dwie kule bez zwracania – para (ta sama kula, ta sama kula) jest niemożliwa */
  bez: boolean;
  /** kolor kuli o numerze i (urna) */
  kule: KolorKuli[];
}

/** Wynik etapu: moneta 0 = orzeł, 1 = reszka; kostka 1–6; urna – numer kuli 0…k−1. */
export const odKtorej = (d: Dosw) => (d.id === "kostka" || d.id === "dwie-kostki" ? 1 : 0);

export function zbudujDosw(
  id: DoswId,
  kule: { czerwone: number; zielone: number; niebieskie: number; biale?: number; czarne?: number },
  zwracanie: boolean,
): Dosw {
  const urna: KolorKuli[] = [
    ...Array<KolorKuli>(kule.czerwone).fill("czerwona"),
    ...Array<KolorKuli>(kule.zielone).fill("zielona"),
    ...Array<KolorKuli>(kule.niebieskie).fill("niebieska"),
    ...Array<KolorKuli>(kule.biale ?? 0).fill("biala"),
    ...Array<KolorKuli>(kule.czarne ?? 0).fill("czarna"),
  ];
  if (id === "moneta") return { id, etapy: 1, k: 2, bez: false, kule: urna };
  if (id === "kostka") return { id, etapy: 1, k: 6, bez: false, kule: urna };
  if (id === "dwie-monety") return { id, etapy: 2, k: 2, bez: false, kule: urna };
  if (id === "dwie-kostki") return { id, etapy: 2, k: 6, bez: false, kule: urna };
  const u = urna.length ? urna : (["czerwona"] as KolorKuli[]);
  if (id === "kula") return { id, etapy: 1, k: u.length, bez: false, kule: u };
  // bez zwracania potrzebne są co najmniej dwie kule
  const u2 = u.length >= 2 ? u : (["czerwona", "niebieska"] as KolorKuli[]);
  return { id, etapy: 2, k: u2.length, bez: !zwracanie, kule: u2 };
}

export const mozliwy = (d: Dosw, w: number[]) => !(d.bez && w[0] === w[1]);

/** Wszystkie pary (albo pojedyncze wyniki), także niemożliwe przy losowaniu bez zwracania. */
export function wszystkieWyniki(d: Dosw): number[][] {
  const o = odKtorej(d);
  const out: number[][] = [];
  for (let i = 0; i < d.k; i++) {
    if (d.etapy === 1) out.push([o + i]);
    else for (let j = 0; j < d.k; j++) out.push([o + i, o + j]);
  }
  return out;
}

export const ileWynikow = (d: Dosw) => (d.etapy === 1 ? d.k : d.bez ? d.k * (d.k - 1) : d.k * d.k);

export interface Zdarzenie {
  id: string;
  dla: DoswId;
  /** po „A: …” w nagłówku */
  nazwa: string;
  test: (w: number[], d: Dosw) => boolean;
  /** w tabelce 6 × 6 wpisujemy iloczyny zamiast sum */
  iloczyn?: boolean;
}

const pierwsza = (v: number) => v === 2 || v === 3 || v === 5;
const kolor = (d: Dosw, i: number | undefined) => d.kule[i ?? 0];

export const ZDARZENIA: Zdarzenie[] = [
  { id: "orzel", dla: "moneta", nazwa: "wypadnie orzeł", test: (w) => w[0] === 0 },
  { id: "reszka", dla: "moneta", nazwa: "wypadnie reszka", test: (w) => w[0] === 1 },

  { id: "szostka", dla: "kostka", nazwa: "wypadnie 6 oczek", test: (w) => w[0] === 6 },
  { id: "parzysta", dla: "kostka", nazwa: "liczba parzysta", test: (w) => w[0]! % 2 === 0 },
  { id: "pierwsza", dla: "kostka", nazwa: "liczba pierwsza", test: (w) => pierwsza(w[0]!) },
  { id: "podzielna-3", dla: "kostka", nazwa: "liczba podzielna przez 3", test: (w) => w[0]! % 3 === 0 },
  { id: "wieksza-2", dla: "kostka", nazwa: "więcej niż 2 oczka", test: (w) => w[0]! > 2 },
  { id: "mniej-6", dla: "kostka", nazwa: "mniej niż 6 oczek", test: (w) => w[0]! < 6 },
  { id: "5-lub-6", dla: "kostka", nazwa: "5 lub 6 oczek", test: (w) => w[0]! >= 5 },
  { id: "siedem", dla: "kostka", nazwa: "wypadnie 7 oczek", test: (w) => w[0] === 7 },
  { id: "1-6", dla: "kostka", nazwa: "od 1 do 6 oczek", test: (w) => w[0]! >= 1 && w[0]! <= 6 },

  { id: "dwa-orly", dla: "dwie-monety", nazwa: "dwa orły", test: (w) => w[0] === 0 && w[1] === 0 },
  { id: "orzel-i-reszka", dla: "dwie-monety", nazwa: "orzeł i reszka", test: (w) => w[0] !== w[1] },
  { id: "co-najmniej-orzel", dla: "dwie-monety", nazwa: "co najmniej jeden orzeł", test: (w) => w[0] === 0 || w[1] === 0 },
  { id: "dwie-reszki", dla: "dwie-monety", nazwa: "dwie reszki", test: (w) => w[0] === 1 && w[1] === 1 },

  { id: "suma-7", dla: "dwie-kostki", nazwa: "suma oczek = 7", test: (w) => w[0]! + w[1]! === 7 },
  { id: "suma-2", dla: "dwie-kostki", nazwa: "suma oczek = 2", test: (w) => w[0]! + w[1]! === 2 },
  { id: "suma-12", dla: "dwie-kostki", nazwa: "suma oczek = 12", test: (w) => w[0]! + w[1]! === 12 },
  { id: "suma-wieksza-9", dla: "dwie-kostki", nazwa: "suma oczek > 9", test: (w) => w[0]! + w[1]! > 9 },
  { id: "suma-min-9", dla: "dwie-kostki", nazwa: "suma oczek ≥ 9", test: (w) => w[0]! + w[1]! >= 9 },
  { id: "dublet", dla: "dwie-kostki", nazwa: "dublet (te same oczka)", test: (w) => w[0] === w[1] },
  { id: "obie-parzyste", dla: "dwie-kostki", nazwa: "obie liczby parzyste", test: (w) => w[0]! % 2 === 0 && w[1]! % 2 === 0, iloczyn: true },
  { id: "iloczyn-parzysty", dla: "dwie-kostki", nazwa: "iloczyn oczek parzysty", test: (w) => (w[0]! * w[1]!) % 2 === 0, iloczyn: true },
  { id: "szostka-min-1", dla: "dwie-kostki", nazwa: "co najmniej jedna 6", test: (w) => w[0] === 6 || w[1] === 6 },
  { id: "rozne-oczka", dla: "dwie-kostki", nazwa: "różne liczby oczek", test: (w) => w[0] !== w[1] },
  { id: "pierwsza-wieksza", dla: "dwie-kostki", nazwa: "na 1. kostce więcej oczek niż na 2.", test: (w) => w[0]! > w[1]! },

  { id: "czerwona", dla: "kula", nazwa: "kula czerwona", test: (w, d) => kolor(d, w[0]) === "czerwona" },
  { id: "zielona", dla: "kula", nazwa: "kula zielona", test: (w, d) => kolor(d, w[0]) === "zielona" },
  { id: "niebieska", dla: "kula", nazwa: "kula niebieska", test: (w, d) => kolor(d, w[0]) === "niebieska" },
  { id: "nie-zielona", dla: "kula", nazwa: "kula NIE zielona", test: (w, d) => kolor(d, w[0]) !== "zielona" },
  { id: "zolta", dla: "kula", nazwa: "kula żółta", test: () => false },
  { id: "biala", dla: "kula", nazwa: "kula biała", test: (w, d) => kolor(d, w[0]) === "biala" },

  { id: "dwie-czerwone", dla: "dwie-kule", nazwa: "dwie czerwone", test: (w, d) => kolor(d, w[0]) === "czerwona" && kolor(d, w[1]) === "czerwona" },
  { id: "dwie-zielone", dla: "dwie-kule", nazwa: "dwie zielone", test: (w, d) => kolor(d, w[0]) === "zielona" && kolor(d, w[1]) === "zielona" },
  { id: "dwie-niebieskie", dla: "dwie-kule", nazwa: "dwie niebieskie", test: (w, d) => kolor(d, w[0]) === "niebieska" && kolor(d, w[1]) === "niebieska" },
  { id: "dwie-biale", dla: "dwie-kule", nazwa: "dwie białe", test: (w, d) => kolor(d, w[0]) === "biala" && kolor(d, w[1]) === "biala" },
  { id: "dwie-czarne", dla: "dwie-kule", nazwa: "dwie czarne", test: (w, d) => kolor(d, w[0]) === "czarna" && kolor(d, w[1]) === "czarna" },
  { id: "rozne-kolory", dla: "dwie-kule", nazwa: "kule różnych kolorów", test: (w, d) => kolor(d, w[0]) !== kolor(d, w[1]) },
  { id: "ten-sam-kolor", dla: "dwie-kule", nazwa: "kule tego samego koloru", test: (w, d) => kolor(d, w[0]) === kolor(d, w[1]) },
];

/** Zdarzenie o danym id dla doświadczenia (inne id – pierwsze zdarzenie tego doświadczenia). */
export function znajdzZdarzenie(d: DoswId, id: string): Zdarzenie {
  return ZDARZENIA.find((z) => z.dla === d && z.id === id) ?? ZDARZENIA.find((z) => z.dla === d)!;
}

/* ───────────────────────── powtarzalne losowanie ───────────────────────── */

/** Najwięcej prób w jednym przebiegu (oś wykresu: 1 … 10 000, skala logarytmiczna). */
export const MAX_PROB = 10000;

export interface Ciag {
  a: Uint8Array;
  b: Uint8Array;
}

/**
 * Ciąg MAX_PROB wyników – zawsze ten sam dla tego samego doświadczenia i ziarna (`seeded` z zestawu).
 * Bez zwracania drugą kulę losujemy spośród k − 1 pozostałych (każda uporządkowana para różnych kul
 * ma tę samą szansę).
 */
export function losujCiag(d: Dosw, ziarno: number): Ciag {
  const rnd = seeded((Math.imul(ziarno + 17, 2654435761) ^ 0x5bd1e995) >>> 0);
  for (let i = 0; i < 12; i++) rnd(); // pierwsze wartości generatora xorshift są mało „losowe”
  const o = odKtorej(d);
  const a = new Uint8Array(MAX_PROB);
  const b = new Uint8Array(MAX_PROB);
  for (let i = 0; i < MAX_PROB; i++) {
    const x = Math.floor(rnd() * d.k);
    a[i] = o + x;
    if (d.etapy === 2) {
      if (d.bez) {
        let y = Math.floor(rnd() * (d.k - 1));
        if (y >= x) y++;
        b[i] = o + y;
      } else b[i] = o + Math.floor(rnd() * d.k);
    }
  }
  return { a, b };
}

export const wynikCiagu = (c: Ciag, d: Dosw, i: number): number[] => (d.etapy === 1 ? [c.a[i]!] : [c.a[i]!, c.b[i]!]);

/** Skumulowane trafienia: t[i] = ile razy zdarzenie zaszło w pierwszych i próbach. */
export function trafienia(c: Ciag, d: Dosw, z: Zdarzenie): Uint16Array {
  const t = new Uint16Array(MAX_PROB + 1);
  for (let i = 0; i < MAX_PROB; i++) t[i + 1] = t[i]! + (z.test(wynikCiagu(c, d, i), d) ? 1 : 0);
  return t;
}

/* ───────────────────────── rysunki ───────────────────────── */

const OCZKA: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

/** Ścianka kostki z oczkami (jasna kostka, ciemne oczka), wyśrodkowana w (cx, cy). */
export function Kostka({ cx, cy, s, v, stroke, sw = 2.5, opacity = 1 }: { cx: number; cy: number; s: number; v: number; stroke?: string; sw?: number; opacity?: number }) {
  const d = s * 0.26;
  return (
    <g opacity={opacity}>
      <rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx={s * 0.2} fill="#e9e7f3" stroke={stroke ?? "rgba(0,0,0,0.35)"} strokeWidth={stroke ? sw : 1} />
      {(OCZKA[v] ?? []).map(([x, y], i) => (
        <circle key={i} cx={cx + x * d} cy={cy + y * d} r={s * 0.085} fill="#1b1a30" />
      ))}
    </g>
  );
}

/** Moneta: O – orzeł, R – reszka. `sy` – spłaszczenie w pionie (obrót monety w locie). */
export function Moneta({ cx, cy, r, v, sy = 1, stroke }: { cx: number; cy: number; r: number; v: number; sy?: number; stroke?: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${Math.max(0.08, sy)})`}>
      <circle r={r} fill="#d8c48a" stroke={stroke ?? "#8f7d48"} strokeWidth={stroke ? 2.5 : 1.5} />
      <circle r={r * 0.8} fill="none" stroke="#8f7d48" strokeWidth={1} strokeOpacity={0.6} />
      <text y={r * 0.36} textAnchor="middle" fontSize={r * 1.0} fontWeight={800} fill="#3b3115" fontFamily={FONT}>
        {v === 0 ? "O" : "R"}
      </text>
    </g>
  );
}

/** Kula w kolorze z urny. */
export function KulaSvg({ cx, cy, r, k, opacity = 1 }: { cx: number; cy: number; r: number; k: KolorKuli; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={r} fill={KULA[k].kolor} stroke="rgba(0,0,0,0.35)" strokeWidth={1} />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.34} r={r * 0.22} fill="#fff" opacity={0.28} />
    </g>
  );
}

/** Szerokość ułamka piętrowego. */
export const szerUlamka = (m: number | string, n: number | string, fs: number) => Math.max(String(m).length, String(n).length) * fs * 0.6 + 8;

/** Ułamek piętrowy: kreska ułamkowa na wysokości `y`, lewy brzeg w `x`. */
export function Ulamek({ x, y, m, n, fs, fill = P.text, weight = 700 }: { x: number; y: number; m: number | string; n: number | string; fs: number; fill?: string; weight?: number }) {
  const w = szerUlamka(m, n, fs);
  const cx = x + w / 2;
  return (
    <g fontFamily={FONT} fontWeight={weight} fill={fill}>
      <text x={cx} y={y - fs * 0.18} textAnchor="middle" fontSize={fs}>
        {m}
      </text>
      <line x1={x + 2} x2={x + w - 2} y1={y} y2={y} stroke={fill} strokeWidth={1.8} />
      <text x={cx} y={y + fs * 0.92} textAnchor="middle" fontSize={fs}>
        {n}
      </text>
    </g>
  );
}

/** Kawałek zapisu: zwykły tekst albo ułamek piętrowy. */
export type Kawalek = { t: string; fill?: string; w?: number } | { m: number | string; n: number | string; fill?: string };

/** Szerokość zapisu złożonego z kawałków. */
export function szerZapisu(k: Kawalek[], fs: number) {
  return k.reduce((s, p) => s + ("t" in p ? szer(p.t, fs) : szerUlamka(p.m, p.n, fs)), 0);
}

/** Zapis w jednej linii: tekst i ułamki piętrowe (np. „P(A) = 6/36 = 1/6 ≈ 0,167”); `y` – linia kresek ułamkowych. */
export function Zapis({ x, y, k, fs, fill = P.text, anchor = "start" }: { x: number; y: number; k: Kawalek[]; fs: number; fill?: string; anchor?: "start" | "middle" | "end" }) {
  const w = szerZapisu(k, fs);
  let cx = anchor === "start" ? x : anchor === "middle" ? x - w / 2 : x - w;
  const out: ReactNode[] = [];
  k.forEach((p, i) => {
    if ("t" in p) {
      out.push(
        <text key={i} x={cx} y={y + fs * 0.36} fontSize={fs} fontWeight={600} fill={p.fill ?? fill} fontFamily={FONT} style={{ whiteSpace: "pre" }}>
          {p.t}
        </text>,
      );
      cx += szer(p.t, fs);
    } else {
      out.push(<Ulamek key={i} x={cx} y={y} m={p.m} n={p.n} fs={fs * 0.92} fill={p.fill ?? fill} />);
      cx += szerUlamka(p.m, p.n, fs);
    }
  });
  return <g>{out}</g>;
}

/** Przycisk w scenie (`<g role="button">`, wysokość ok. 42 j., na telefonie ok. 33 px). */
export function Przycisk({
  x,
  y,
  w,
  h = 42,
  label,
  aria,
  onClick,
  kolor = P.accent,
  wyl = false,
  fs = 18,
  wcisniety = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  aria?: string;
  onClick: () => void;
  kolor?: string;
  wyl?: boolean;
  fs?: number;
  wcisniety?: boolean;
}) {
  const go = () => {
    if (!wyl) onClick();
  };
  return (
    <g
      className={wyl ? undefined : "dtl-btn"}
      role="button"
      tabIndex={wyl ? -1 : 0}
      aria-label={aria ?? label}
      aria-disabled={wyl || undefined}
      aria-pressed={wcisniety || undefined}
      opacity={wyl ? 0.4 : 1}
      onClick={(e) => {
        e.stopPropagation();
        go();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          go();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={kolor} fillOpacity={wcisniety ? 0.3 : 0.12} stroke={kolor} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={kolor} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Styl przycisków (podświetlenie pod kursorem) – wstaw raz w scenie. */
export const STYL_PRZYCISKOW = `
  .dtl-btn { cursor: pointer; }
  .dtl-btn:hover rect { fill-opacity: .26; }
  .dtl-btn:focus-visible rect { stroke-width: 3; }
  .dtl-klik { cursor: pointer; }
  .dtl-fade { transition: opacity .35s ease, fill-opacity .35s ease; }
  @media (prefers-reduced-motion: reduce) { .dtl-fade { transition: none; } }
`;
