/**
 * Pomocniki sceny `matematyka/rownanie-krok-po-kroku` (plik pomocniczy – bez `.scene`, bez three.js).
 *
 * - zapis matematyczny w SVG: ułamki piętrowe `[licznik;mianownik]`, kursywa niewiadomych, wyróżnienie `{…}`,
 *   przybliżone szerokości znaków (do układania wyrazów bez mierzenia DOM),
 * - zapis wyrazów równania w „języku kroków” (`Tok`): `tekst#id<źródło1,źródło2!?~`
 *   (#id – nazwa wyrazu, <… – z którego wyrazu poprzedniego wiersza powstaje, ! – akcent, ? – pułapka ze znakiem,
 *   ~ – bez odstępu przed wyrazem, np. nawias),
 * - przykłady z lekcji kl. VII: przekształcanie równań etapami (`ETAPY`) i sprawdzanie L = P (`SPRAWDZ`).
 */
import type { ReactNode } from "react";
import { FONT, P } from "./plansza";

/* ───────────────────────── zapis matematyczny ───────────────────────── */

export type Seg = { t: string; hi?: boolean } | { fr: [string, string]; hi?: boolean };

/** „L = 3 · {[2;3]} − 1” → odcinki tekstu i ułamków; {…} = wyróżnienie (wstawiona liczba, wynik). */
export function parseSegs(s: string): Seg[] {
  const out: Seg[] = [];
  let hi = false;
  let buf = "";
  const flush = () => {
    if (buf) out.push({ t: buf, hi });
    buf = "";
  };
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === "{") {
      flush();
      hi = true;
    } else if (c === "}") {
      flush();
      hi = false;
    } else if (c === "[") {
      flush();
      const j = s.indexOf("]", i);
      const inner = s.slice(i + 1, j < 0 ? s.length : j);
      const [n = "", d = ""] = inner.split(";");
      out.push({ fr: [n, d], hi });
      i = j < 0 ? s.length : j;
    } else buf += c;
  }
  flush();
  return out;
}

/** Przybliżona szerokość znaku (w em) – krój Inter / systemowy. */
function cw(c: string): number {
  if (/[0-9]/.test(c)) return 0.62;
  if (c === " ") return 0.28;
  if ("+−=·:<>≠×→".includes(c)) return 0.66;
  if ("()|".includes(c)) return 0.36;
  if ("²³".includes(c)) return 0.42;
  if (",.;".includes(c)) return 0.28;
  if (c === "✓" || c === "✗") return 0.8;
  if (c === "–") return 0.6;
  if (/[a-ząćęłńóśźż]/.test(c)) return 0.56;
  if (/[A-ZĄĆĘŁŃÓŚŹŻ]/.test(c)) return 0.68;
  return 0.62;
}
export const tw = (s: string, fs: number) => [...s].reduce((a, c) => a + cw(c), 0) * fs * 0.96;

/** Wielkość cyfr w ułamku względem tekstu. */
const FR = 0.88;
export const segW = (g: Seg, fs: number) =>
  "fr" in g ? Math.max(tw(g.fr[0], fs * FR), tw(g.fr[1], fs * FR)) + 0.32 * fs : tw(g.t, fs);
export const segsW = (gs: Seg[], fs: number) => gs.reduce((a, g) => a + segW(g, fs), 0);
export const hasFrac = (gs: Seg[]) => gs.some((g) => "fr" in g);
/** Wysokość nad linią bazową i pod nią (w em) – wiersz z ułamkiem jest wyższy. */
export const ascent = (frac: boolean) => (frac ? 1.14 : 0.8);
export const descent = (frac: boolean) => (frac ? 0.64 : 0.3);

const LETTER = /[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;

/** Tekst z kursywą pojedynczych liter (niewiadome: x, y, k, r, t, d) – słowa zostają proste. */
function italicRuns(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  let buf = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    // tylko litery niewiadomych z lekcji – nie „i”, „w”, „z” (polskie słowa jednoliterowe)
    const isVar = /[xykrtd]/.test(c) && !LETTER.test(s[i - 1] ?? "") && !LETTER.test(s[i + 1] ?? "");
    if (isVar) {
      if (buf) out.push(buf);
      buf = "";
      out.push(
        <tspan key={i} fontStyle="italic">
          {c}
        </tspan>,
      );
    } else buf += c;
  }
  if (buf) out.push(buf);
  return out;
}

/** Rysuje odcinki od lewej krawędzi `x` na linii bazowej `y` (ciągi tekstu jako jeden <text> – dokładne odstępy). */
export function Segs({
  segs,
  x,
  y,
  fs,
  color,
  hiColor = P.accent,
  weight = 600,
  opacity = 1,
}: {
  segs: Seg[];
  x: number;
  y: number;
  fs: number;
  color: string;
  hiColor?: string;
  weight?: number;
  opacity?: number;
}) {
  let cx = x;
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < segs.length) {
    const g = segs[i]!;
    if ("fr" in g) {
      const w = segW(g, fs);
      const col = g.hi ? hiColor : color;
      const bar = y - 0.3 * fs;
      const m = cx + w / 2;
      nodes.push(
        <g key={`f${i}`}>
          <text x={m} y={bar - 0.2 * fs} textAnchor="middle" fontSize={fs * FR} fontWeight={weight} fill={col} fontFamily={FONT}>
            {italicRuns(g.fr[0])}
          </text>
          <line x1={cx + 0.1 * fs} x2={cx + w - 0.1 * fs} y1={bar} y2={bar} stroke={col} strokeWidth={Math.max(1.4, fs * 0.075)} strokeLinecap="round" />
          <text x={m} y={bar + 0.78 * fs} textAnchor="middle" fontSize={fs * FR} fontWeight={weight} fill={col} fontFamily={FONT}>
            {italicRuns(g.fr[1])}
          </text>
        </g>,
      );
      cx += w;
      i++;
      continue;
    }
    const start = cx;
    const runs: ReactNode[] = [];
    while (i < segs.length && !("fr" in segs[i]!)) {
      const t = segs[i] as { t: string; hi?: boolean };
      runs.push(
        <tspan key={i} fill={t.hi ? hiColor : color}>
          {italicRuns(t.t)}
        </tspan>,
      );
      cx += tw(t.t, fs);
      i++;
    }
    nodes.push(
      <text key={`t${i}`} x={start} y={y} fontSize={fs} fontWeight={weight} fill={color} fontFamily={FONT} style={{ whiteSpace: "pre", fontVariantNumeric: "tabular-nums" }}>
        {runs}
      </text>,
    );
  }
  return <g opacity={opacity}>{nodes}</g>;
}

/* ───────────────────────── wyrazy równania (etapy) ───────────────────────── */

export interface Tok {
  id?: string;
  from: string[];
  segs: Seg[];
  text: string;
  tone?: "a" | "w";
  tight: boolean;
  kind: "x" | "n" | "o" | "eq";
}

/** „− 2x#b<c!” → wyraz. */
export function parseTok(def: string): Tok {
  const m = /^(.*?)((?:#\w+|<[\w,]+|[!?~])*)$/.exec(def.trim());
  const text = (m?.[1] ?? def).trim();
  const suf = m?.[2] ?? "";
  let id: string | undefined;
  let from: string[] = [];
  let tone: "a" | "w" | undefined;
  let tight = false;
  for (const x of suf.matchAll(/#(\w+)|<([\w,]+)|([!?~])/g)) {
    if (x[1]) id = x[1];
    else if (x[2]) from = x[2].split(",");
    else if (x[3] === "!") tone = "a";
    else if (x[3] === "?") tone = "w";
    else if (x[3] === "~") tight = true;
  }
  const plain = text.replace(/\[[^\]]*\]/g, (f) => f.replace(/[[\];]/g, " "));
  const isVar = /(^|[^A-Za-ząćęłńóśźż])[a-z]([^A-Za-ząćęłńóśźż]|$)/.test(plain);
  const kind: Tok["kind"] = text === "=" ? "eq" : isVar ? "x" : /[0-9]/.test(text) ? "n" : "o";
  return { id, from, segs: parseSegs(text), text, tone, tight, kind };
}

export const parseLine = (def: string) => def.split(" | ").map(parseTok);

export interface StageDef {
  /** co robimy w tym etapie (nagłówek sceny) */
  label: string;
  /** nowe wiersze wyrównane do znaku „=” */
  lines?: string[];
  /** nowe wiersze swobodne (sprawdzenie, obliczenie drugiej niewiadomej) */
  free?: string[];
  /** zapis działania po prawej stronie poprzedniego wiersza, np. „| :3” */
  op?: string;
  /** łuki „mnożę przez każdy wyraz” w poprzednim wierszu: [mnożnik, wyraz] */
  arcs?: [string, string][];
  /** podpisy nad wyrazami poprzedniego wiersza, np. [„a”, „·6”] */
  marks?: [string, string][];
  /** wyrazy poprzedniego wiersza, które się skreślają */
  strike?: string[];
  /** wyrazy poprzedniego wiersza w ramce (co podstawiamy i w miejsce czego) */
  box?: string[];
  /** wniosek pod zapisem */
  verdict?: string[];
  tone?: "a" | "w";
}

export interface EtapyDef {
  start: string[];
  startLabel: string;
  stages: StageDef[];
}

/** Przykłady z lekcji (te same liczby co w tekście). */
export const ETAPY: Record<string, EtapyDef> = {
  // rozwiazywanie-rownan-metoda-rownowazna: przykład z planem w czterech krokach
  nawiasy: {
    startLabel: "równanie z nawiasami",
    start: ["3#m1 | (~ | 2x#a~ | − 4#b | )~ | −#m2 | ( | x#c~ | − 5#d | )~ | = | 2#m3 | (~ | x#e~ | + 1#f | )~ | + 3#g"],
    stages: [
      {
        label: "opuszczamy nawiasy",
        arcs: [["m1", "a"], ["m1", "b"], ["m2", "c"], ["m2", "d"], ["m3", "e"], ["m3", "f"]],
        lines: ["6x#p<a | − 12#q<b | − x#r<c? | + 5#s<d? | = | 2x#t<e | + 2#u<f | + 3#v<g"],
      },
      { label: "redukujemy wyrazy podobne", lines: ["5x#a<p,r! | − 7#b<q,s! | = | 2x#c<t | + 5#d<u,v!"] },
      { label: "przenosimy: x na lewo, liczby na prawo", op: "| −2x, +7", lines: ["5x#a<a | − 2x#b<c! | = | 5#c<d | + 7#d<b!"] },
      { label: "redukujemy", lines: ["3x#a<a,b! | = | 12#b<c,d!"] },
      { label: "dzielimy obie strony przez 3", op: "| :3", lines: ["x#a<a! | = | 4#b<b!"] },
      {
        label: "sprawdzamy w równaniu wyjściowym",
        free: ["L = 3(8 − 4) − (4 − 5) = 12 − (−1) = {13}", "P = 2(4 + 1) + 3 = 10 + 3 = {13}"],
        verdict: ["L = P, więc x = 4 jest rozwiązaniem"],
        tone: "a",
      },
    ],
  },
  ulamki: {
    startLabel: "równanie z ułamkami",
    start: ["[x + 1;2]#a | − [x − 3;3]#b | = | 2#c"],
    stages: [
      {
        label: "mnożymy każdy wyraz przez NWW(2, 3) = 6",
        op: "| ·6",
        marks: [["a", "·6"], ["b", "·6"], ["c", "·6"]],
        lines: ["6 · [x + 1;2]#a<a | − 6 · [x − 3;3]#b<b | = | 6 · 2#c<c!"],
      },
      {
        label: "skracamy – liczniki bierzemy w nawiasy",
        lines: ["3#m1<a! | (~<a | x#p~<a | + 1#q<a | )~<a | − 2#m2<b! | (~<b | x#r~<b | − 3#s<b | )~<b | = | 12#t<c!"],
      },
      {
        label: "opuszczamy nawiasy",
        arcs: [["m1", "p"], ["m1", "q"], ["m2", "r"], ["m2", "s"]],
        lines: ["3x#a<p | + 3#b<q | − 2x#c<r? | + 6#d<s? | = | 12#e<t"],
      },
      { label: "redukujemy wyrazy podobne", lines: ["x#a<a,c! | + 9#b<b,d! | = | 12#c<e"] },
      { label: "odejmujemy 9 od obu stron", op: "| −9", lines: ["x#a<a | = | 3#b<b,c!"] },
      {
        label: "sprawdzamy w równaniu wyjściowym",
        free: ["L = [3 + 1;2] − [3 − 3;3] = 2 − 0 = {2}", "P = {2}"],
        verdict: ["L = P, więc x = 3 jest rozwiązaniem"],
        tone: "a",
      },
    ],
  },
  proporcja: {
    startLabel: "proporcja – równość dwóch ułamków",
    start: ["[x + 2;3]#a | = | [2x − 1;5]#b"],
    stages: [
      {
        label: "mnożymy przez NWW(3, 5) = 15 – „na krzyż”",
        op: "| ·15",
        marks: [["a", "·15"], ["b", "·15"]],
        lines: ["5#m1<b! | (~<a | x#p~<a | + 2#q<a | )~<a | = | 3#m2<a! | (~<b | 2x#r~<b | − 1#s<b | )~<b"],
      },
      {
        label: "opuszczamy nawiasy",
        arcs: [["m1", "p"], ["m1", "q"], ["m2", "r"], ["m2", "s"]],
        lines: ["5x#a<p | + 10#b<q | = | 6x#c<r | − 3#d<s"],
      },
      { label: "przenosimy: liczby na lewo, x na prawo", op: "| −5x, +3", lines: ["10#a<b | + 3#b<d! | = | 6x#c<c | − 5x#d<a!"] },
      { label: "redukujemy", lines: ["13#a<a,b! | = | x#b<c,d!"] },
      { label: "zamieniamy strony", lines: ["x#a<b! | = | 13#b<a!"] },
      {
        label: "sprawdzamy w równaniu wyjściowym",
        free: ["L = [13 + 2;3] = [15;3] = {5}", "P = [26 − 1;5] = [25;5] = {5}"],
        verdict: ["L = P, więc x = 13 jest rozwiązaniem"],
        tone: "a",
      },
    ],
  },
  kwadraty: {
    startLabel: "równanie z x² – czy na pewno drugiego stopnia?",
    start: ["( | x#a~ | + 3#b | )~ | (~ | x#c~ | − 1#d | )~ | = | x²#e | + 5#f"],
    stages: [
      {
        label: "mnożymy nawiasy: każdy wyraz przez każdy",
        arcs: [["a", "c"], ["a", "d"], ["b", "c"], ["b", "d"]],
        lines: ["x²#p<a,c! | − x#q<a,d! | + 3x#r<b,c! | − 3#s<b,d! | = | x²#t<e | + 5#u<f"],
      },
      { label: "redukujemy wyrazy podobne", lines: ["x²#p<p | + 2x#a<q,r! | − 3#b<s | = | x²#t<t | + 5#c<u"] },
      { label: "odejmujemy x² od obu stron – x² znika", op: "| −x²", strike: ["p", "t"], lines: ["2x#a<a | − 3#b<b | = | 5#c<c"] },
      { label: "dodajemy 3 do obu stron", op: "| +3", lines: ["2x#a<a | = | 8#b<b,c!"] },
      { label: "dzielimy obie strony przez 2", op: "| :2", lines: ["x#a<a! | = | 4#b<b!"] },
      {
        label: "sprawdzamy w równaniu wyjściowym",
        free: ["L = (4 + 3)(4 − 1) = 7 · 3 = {21}", "P = 4² + 5 = 16 + 5 = {21}"],
        verdict: ["L = P, więc x = 4 jest rozwiązaniem"],
        tone: "a",
      },
    ],
  },
  tozsamosc: {
    startLabel: "który z trzech finałów?",
    start: ["2#m | (~ | x#a~ | + 3#b | )~ | = | 2x#c | + 6#d"],
    stages: [
      { label: "opuszczamy nawias", arcs: [["m", "a"], ["m", "b"]], lines: ["2x#a<a | + 6#b<b | = | 2x#c<c | + 6#d<d"] },
      { label: "odejmujemy 2x od obu stron – x znika", op: "| −2x", strike: ["a", "c"], lines: ["6#a<b | = | 6#b<d"] },
      { label: "odejmujemy 6 od obu stron", op: "| −6", lines: ["0#a<a! | = | 0#b<b!"] },
      {
        label: "sprawdzamy dowolne liczby",
        free: ["x = 10:  L = 2 · 13 = {26},  P = 20 + 6 = {26}", "x = −1:  L = 2 · 2 = {4},  P = −2 + 6 = {4}"],
        verdict: ["0 = 0 – zawsze prawda: każda liczba pasuje.", "Równanie tożsamościowe."],
        tone: "a",
      },
    ],
  },
  sprzeczne: {
    startLabel: "który z trzech finałów?",
    start: ["2#m | (~ | x#a~ | + 3#b | )~ | = | 2x#c | + 11#d"],
    stages: [
      { label: "opuszczamy nawias", arcs: [["m", "a"], ["m", "b"]], lines: ["2x#a<a | + 6#b<b | = | 2x#c<c | + 11#d<d"] },
      { label: "odejmujemy 2x od obu stron – x znika", op: "| −2x", strike: ["a", "c"], lines: ["6#a<b | = | 11#b<d"] },
      { label: "odejmujemy 6 od obu stron", op: "| −6", lines: ["0#a<a? | = | 5#b<b?"] },
      {
        label: "sprawdzamy dowolne liczby",
        free: ["x = 10:  L = 2 · 13 = {26},  P = 20 + 11 = {31}", "x = −1:  L = 2 · 2 = {4},  P = −2 + 11 = {9}"],
        verdict: ["0 = 5 – zawsze fałsz: żadna liczba nie pasuje.", "Równanie sprzeczne."],
        tone: "w",
      },
    ],
  },
  // dwa-rownania-sprowadzane-do-jednego: zagadka o dwóch liczbach
  liczby: {
    startLabel: "dwie niewiadome – dwa równania",
    start: ["x#a | + y#b | = | 30#c", "y#d | = | 2x + 3#e"],
    stages: [
      { label: "podstawiamy (2x + 3) w miejsce y", box: ["b", "e"], lines: ["x#a<a | + (2x + 3)#e<e! | = | 30#c<c"] },
      { label: "opuszczamy nawias i redukujemy", lines: ["3x#a<a,e! | + 3#b<e | = | 30#c<c"] },
      { label: "odejmujemy 3 od obu stron", op: "| −3", lines: ["3x#a<a | = | 27#b<b,c!"] },
      { label: "dzielimy obie strony przez 3", op: "| :3", lines: ["x#a<a! | = | 9#b<b!"] },
      { label: "obliczamy drugą niewiadomą", free: ["y = 2 · {9} + 3 = {21}"] },
      {
        label: "sprawdzamy oba warunki",
        free: ["x + y = 9 + 21 = 30 ✓", "2x + 3 = 18 + 3 = 21 = y ✓"],
        verdict: ["Liczby 9 i 21 spełniają oba równania"],
        tone: "a",
      },
    ],
  },
  bilety: {
    startLabel: "bilety: liczba sztuk i łączna kwota",
    start: ["x#a | + y#b | = | 24#c", "28x#d | + 20y#e | = | 512#f"],
    stages: [
      { label: "z pierwszego równania wyznaczamy y", box: ["b"], lines: ["y#g<b! | = | 24#h<c | − x#i<a!"] },
      {
        label: "podstawiamy (24 − x) w miejsce y",
        box: ["e"],
        lines: ["28x#j<d | + 20#m<e | (~<h | 24#p~<h! | − x#q<i! | )~<i | = | 512#r<f"],
      },
      { label: "opuszczamy nawias", arcs: [["m", "p"], ["m", "q"]], lines: ["28x#a<j | + 480#b<p | − 20x#c<q | = | 512#d<r"] },
      { label: "redukujemy i odejmujemy 480", op: "| −480", lines: ["8x#a<a,c! | = | 32#b<b,d!"] },
      { label: "dzielimy obie strony przez 8", op: "| :8", lines: ["x#a<a! | = | 4#b<b!"] },
      { label: "obliczamy drugą niewiadomą", free: ["y = 24 − {4} = {20}"] },
      {
        label: "sprawdzamy oba warunki",
        free: ["4 + 20 = 24 ✓", "28 · 4 + 20 · 20 = 112 + 400 = 512 ✓"],
        verdict: ["4 bilety normalne i 20 ulgowych"],
        tone: "a",
      },
    ],
  },
  kury: {
    startLabel: "kury i króliki: głowy i nogi",
    start: ["k#a | + r#b | = | 18#c", "2k#d | + 4r#e | = | 50#f"],
    stages: [
      { label: "z pierwszego równania wyznaczamy k", box: ["a"], lines: ["k#g<a! | = | 18#h<c | − r#i<b!"] },
      {
        label: "podstawiamy (18 − r) w miejsce k",
        box: ["d"],
        lines: ["2#m<d | (~<h | 18#p~<h! | − r#q<i! | )~<i | + 4r#s<e | = | 50#t<f"],
      },
      { label: "opuszczamy nawias", arcs: [["m", "p"], ["m", "q"]], lines: ["36#a<p | − 2r#b<q | + 4r#c<s | = | 50#d<t"] },
      { label: "redukujemy i odejmujemy 36", op: "| −36", lines: ["2r#a<b,c! | = | 14#b<d,a!"] },
      { label: "dzielimy obie strony przez 2", op: "| :2", lines: ["r#a<a! | = | 7#b<b!"] },
      { label: "obliczamy drugą niewiadomą", free: ["k = 18 − {7} = {11}"] },
      {
        label: "sprawdzamy oba warunki",
        free: ["11 + 7 = 18 ✓", "2 · 11 + 4 · 7 = 22 + 28 = 50 ✓"],
        verdict: ["11 kur i 7 królików"],
        tone: "a",
      },
    ],
  },
};

/* ───────────────────────── sprawdzanie L = P ───────────────────────── */

export interface Kandydat {
  /** liczba w zapisie sceny, np. „−2”, „[2;3]”, „0,25” */
  v: string;
  /** wartość (do sprawdzenia rachunku w kodzie) */
  num: number;
  L: string[];
  P: string[];
}

export interface SprawdzDef {
  L: string;
  P: string;
  f: (x: number) => [number, number];
  kandydaci: Kandydat[];
}

/** Przykłady z lekcji „Co to znaczy, że liczba spełnia równanie?” (bez zadań do samodzielnego rozwiązania). */
export const SPRAWDZ: Record<string, SprawdzDef> = {
  "3x-5=7": {
    L: "3x − 5",
    P: "7",
    f: (x) => [3 * x - 5, 7],
    kandydaci: [
      { v: "2", num: 2, L: ["L = 3 · {2} − 5 = 6 − 5 = 1"], P: ["P = 7"] },
      { v: "4", num: 4, L: ["L = 3 · {4} − 5 = 12 − 5 = 7"], P: ["P = 7"] },
    ],
  },
  "x2-5x+6=0": {
    L: "x² − 5x + 6",
    P: "0",
    f: (x) => [x * x - 5 * x + 6, 0],
    kandydaci: [
      { v: "−2", num: -2, L: ["L = {(−2)}² − 5 · {(−2)} + 6", "= 4 + 10 + 6 = 20"], P: ["P = 0"] },
      { v: "2", num: 2, L: ["L = {2}² − 5 · {2} + 6", "= 4 − 10 + 6 = 0"], P: ["P = 0"] },
      { v: "3", num: 3, L: ["L = {3}² − 5 · {3} + 6", "= 9 − 15 + 6 = 0"], P: ["P = 0"] },
    ],
  },
  "x3=-8": {
    L: "x³",
    P: "−8",
    f: (x) => [x ** 3, -8],
    kandydaci: [
      { v: "2", num: 2, L: ["L = {2}³ = 2 · 2 · 2 = 8"], P: ["P = −8"] },
      { v: "−2", num: -2, L: ["L = {(−2)}³", "= (−2) · (−2) · (−2) = −8"], P: ["P = −8"] },
    ],
  },
  "x3-4x=0": {
    L: "x³ − 4x",
    P: "0",
    f: (x) => [x ** 3 - 4 * x, 0],
    kandydaci: [
      { v: "−2", num: -2, L: ["L = {(−2)}³ − 4 · {(−2)}", "= −8 + 8 = 0"], P: ["P = 0"] },
      { v: "0", num: 0, L: ["L = {0}³ − 4 · {0} = 0 − 0 = 0"], P: ["P = 0"] },
      { v: "2", num: 2, L: ["L = {2}³ − 4 · {2} = 8 − 8 = 0"], P: ["P = 0"] },
    ],
  },
  "6x-1=3x+1": {
    L: "6x − 1",
    P: "3x + 1",
    f: (x) => [6 * x - 1, 3 * x + 1],
    kandydaci: [{ v: "[2;3]", num: 2 / 3, L: ["L = 6 · {[2;3]} − 1 = 4 − 1 = 3"], P: ["P = 3 · {[2;3]} + 1 = 2 + 1 = 3"] }],
  },
  "4x+1,5=2x+2": {
    L: "4x + 1,5",
    P: "2x + 2",
    f: (x) => [4 * x + 1.5, 2 * x + 2],
    kandydaci: [{ v: "0,25", num: 0.25, L: ["L = 4 · {0,25} + 1,5", "= 1 + 1,5 = 2,5"], P: ["P = 2 · {0,25} + 2", "= 0,5 + 2 = 2,5"] }],
  },
  "(x-1)/2=-3/4": {
    L: "[x − 1;2]",
    P: "−[3;4]",
    f: (x) => [(x - 1) / 2, -3 / 4],
    kandydaci: [{ v: "−[1;2]", num: -1 / 2, L: ["L = ({−[1;2]} − 1) : 2", "= (−[3;2]) : 2 = −[3;4]"], P: ["P = −[3;4]"] }],
  },
};
