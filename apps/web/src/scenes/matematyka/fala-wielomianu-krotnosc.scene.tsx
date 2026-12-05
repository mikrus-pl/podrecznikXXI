/**
 * Fala wielomianu: krotność pierwiastków, wężyk znaków, reszta z dzielenia przez (x − a) i wyrażenia wymierne (SVG).
 * Zespół R2a, lekcje LO 2 (rozszerzony): „rozklad-wielomianow-rownania-i-nierownosci”,
 * „dzielenie-wielomianu-twierdzenie-bezouta-i-reszta”, „dzialania-na-wyrazeniach-wymiernych”.
 *
 * Tryby (`tryb`):
 * - "znaki" (domyślny): wielomian (albo iloraz) w postaci iloczynowej z przykładu `przyklad`. Krzywa to „wężyk”:
 *   wykres f(x)·s(x), gdzie s(x) > 0 jest gładkie – miejsca zerowe, znak i krotność (przebicie / odbicie, spłaszczenie)
 *   są dokładnie te same co w f, tylko wysokości łuków są wyrównane, żeby każdy łuk był widoczny (umowność nazwana
 *   w podpisie: „wysokości łuków nie są w skali”). Suwaki `k1`–`k4` zmieniają krotności kolejnych czynników,
 *   `znak` – znak współczynnika wiodącego. Na osi: znaki „+”/„−” przedziałów, pierwiastki (pełne kółko – należy
 *   do rozwiązania, puste – nie), miejsca zerowe mianownika (zawsze puste, przerywana asymptota) i rozwiązanie
 *   nierówności `nierownosc` (">" | "≥" | "<" | "≤" | "=" | "brak") – grube odcinki w akcencie i zapis zbioru.
 *   Przycisk „Rysuj wężyk” rysuje krzywą od prawej (tam znak = znak współczynnika wiodącego) do lewej;
 *   przy każdym pierwiastku napis „przebija” (k nieparzyste) albo „odbija się” (k parzyste). W trakcie – „Pauza”.
 * - "bezout": prawdziwy wykres wielomianu W o współczynnikach z przykładu; punkt (a, W(a)) i pionowy odcinek
 *   R = W(a) – reszta z dzielenia przez (x − a) to wysokość wykresu nad a. Schemat Hornera dla bieżącego a
 *   i zapis W(x) = (x − a)·Q(x) + R. `obniz` – wykres W(x) − R (przerywany): przechodzi przez (a, 0), więc dzieli się
 *   przez (x − a). `kandydaci` – dzielniki wyrazu wolnego zaznaczone na osi (pierwiastki wśród nich – w akcencie).
 * - "wymierne": prawdziwy wykres wyrażenia wymiernego po skróceniu; wartości wykluczone z dziedziny wyjściowego
 *   wyrażenia to puste kółka („dziurki”) albo asymptoty pionowe. Nad wykresem wyrażenie wyjściowe i skrócone,
 *   pod nim dziedzina i (w przykładzie z dzieleniem) skąd się bierze każda wykluczona liczba – z mianowników
 *   albo z licznika dzielnika (róż). `porownaj` – przerywany wykres wyrażenia skróconego bez dziurek.
 *
 * Przykłady (`przyklad`):
 *   znaki:    "zysk" (x − 1)(x + 2)(x − 3) > 0, "krotnosc" x(x − 1)²(x + 2) ≤ 0, "rownanie4" x(x − 2)(x − 3)(x + 3) = 0,
 *             "wymierna" (x − 2)(x + 2)/(x + 1) ≥ 0, "mianownik" (x − 3)/(x + 1) > 0;
 *             dla LO 1 rozszerzonego (zespół M1b): "x3-4x" x(x − 2)(x + 2) > 0, "izolowany" x²(x − 1)(x − 4) ≤ 0
 *             (punkt izolowany 0), "ukryty-minus" −(x − 3)(x + 2)²(x − 1) ≥ 0 (czyli (3 − x)(x + 2)²(x − 1));
 *             bez `znak` znak współczynnika wiodącego bierze się z przykładu;
 *   bezout:   "przyklad1" 2x³ − 5x² + 7 (a = 2, R = 3), "kandydaci" x³ − 2x² − 5x + 6, "parametr" x³ − 2x² + mx − 5 (`m`);
 *   wymierne: "dziurka" (x² − 4)/(x − 2), "szesciany" (x³ − 8)/(x² − 4), "dzielenie" (przykład 2 z lekcji),
 *             "odejmowanie" (przykład 3 z lekcji); dla lekcji LO 2 (zakres podstawowy, zespół mlo):
 *             "mnozenie-p" (x² − 1)/(3x) · 6x²/(x + 1) = 2x(x − 1), "dzielenie-p" (x² − 4)/(x² + 3x) : (x − 2)/(x + 3).
 *
 * Elementy (id → YAML `parts`):
 *   wspólne: "wzor", "wykres", "os";
 *   znaki: "pierwiastki", "znaki", "rozwiazanie", "asymptota", "rysuj";
 *   bezout: "punkt", "reszta", "horner", "obnizony", "kandydaci";
 *   wymierne: "dziurki", "asymptota", "dziedzina", "porownanie".
 * Stan (`params` / `state` / `controls`): tryb, przyklad, k1–k4 (1–4), znak ("+" | "−"), nierownosc,
 *   a (bezout), m (przykład „parametr”), obniz, kandydaci, porownaj (bool).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";

const H = 460;
const TLO = "#0b0a17";

/* ───────────────────────── model: iloczyn czynników ───────────────────────── */

/** (x − r)^k w liczniku albo (mian) w mianowniku */
interface Lin {
  r: number;
  k: number;
  mian?: boolean;
}
/** x² + px + q bez pierwiastków rzeczywistych (Δ < 0) */
interface Kw {
  p: number;
  q: number;
  mian?: boolean;
}
interface Fn {
  a: number;
  lin: Lin[];
  kw?: Kw[];
  /** liczby wykluczone z dziedziny wyrażenia wyjściowego (po skróceniu – „dziurki”) */
  wykl?: number[];
}

const wartosc = (F: Fn, x: number) => {
  let v = F.a;
  for (const c of F.lin) {
    const t = (x - c.r) ** c.k;
    v = c.mian ? v / t : v * t;
  }
  for (const c of F.kw ?? []) {
    const t = x * x + c.p * x + c.q;
    v = c.mian ? v / t : v * t;
  }
  return v;
};

const sup = (k: number) => (k === 1 ? "" : String(k).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]!));
const czynnikTekst = (c: Lin) => {
  if (c.r === 0) return `x${sup(c.k)}`;
  const s = `(x ${c.r > 0 ? "−" : "+"} ${liczba(Math.abs(c.r))})`;
  return s + sup(c.k);
};
const kwTekst = (c: Kw) => `(x²${c.p ? ` ${c.p > 0 ? "+" : "−"} ${Math.abs(c.p) === 1 ? "" : liczba(Math.abs(c.p))}x` : ""} ${c.q >= 0 ? "+" : "−"} ${liczba(Math.abs(c.q))})`;
function iloczynTekst(F: Fn, mian: boolean) {
  const lin = F.lin.filter((c) => !!c.mian === mian).map(czynnikTekst);
  const kw = (F.kw ?? []).filter((c) => !!c.mian === mian).map(kwTekst);
  const parts = [...lin, ...kw];
  if (!mian) {
    const pre = F.a === 1 ? "" : F.a === -1 ? "−" : liczba(F.a);
    if (!parts.length) return liczba(F.a);
    // pojedynczy czynnik „x + 2” bez nawiasu
    if (parts.length === 1 && !pre && F.lin.filter((c) => !c.mian).length === 1 && F.lin[0]!.k === 1 && F.lin[0]!.r !== 0) return parts[0]!.slice(1, -1);
    return pre + parts.join("");
  }
  if (parts.length === 1 && F.lin.filter((c) => c.mian).length === 1 && F.lin.find((c) => c.mian)!.k === 1 && F.lin.find((c) => c.mian)!.r !== 0) return parts[0]!.slice(1, -1);
  return parts.join("");
}

/* ───────────────────────── przykłady z lekcji ───────────────────────── */

type Nier = ">" | "≥" | "<" | "≤" | "=" | "brak";

const ZNAKI: Record<string, { F: Fn; nier: Nier }> = {
  zysk: { F: { a: 1, lin: [{ r: 1, k: 1 }, { r: -2, k: 1 }, { r: 3, k: 1 }] }, nier: ">" },
  krotnosc: { F: { a: 1, lin: [{ r: 0, k: 1 }, { r: 1, k: 2 }, { r: -2, k: 1 }] }, nier: "≤" },
  rownanie4: { F: { a: 1, lin: [{ r: 0, k: 1 }, { r: 2, k: 1 }, { r: 3, k: 1 }, { r: -3, k: 1 }] }, nier: "=" },
  wymierna: { F: { a: 1, lin: [{ r: 2, k: 1 }, { r: -2, k: 1 }, { r: -1, k: 1, mian: true }] }, nier: "≥" },
  mianownik: { F: { a: 1, lin: [{ r: 3, k: 1 }, { r: -1, k: 1, mian: true }] }, nier: ">" },
  // zespół M1b – LO 1 rozszerzony „Nierówności wielomianowe krok po kroku”
  "x3-4x": { F: { a: 1, lin: [{ r: 0, k: 1 }, { r: 2, k: 1 }, { r: -2, k: 1 }] }, nier: ">" },
  izolowany: { F: { a: 1, lin: [{ r: 0, k: 2 }, { r: 1, k: 1 }, { r: 4, k: 1 }] }, nier: "≤" },
  "ukryty-minus": { F: { a: -1, lin: [{ r: 3, k: 1 }, { r: -2, k: 2 }, { r: 1, k: 1 }] }, nier: "≥" },
};

interface Wielomian {
  wsp: (m: number) => number[];
  x: [number, number];
  y: [number, number];
  nazwa: string;
}
const BEZOUT: Record<string, Wielomian> = {
  przyklad1: { wsp: () => [2, -5, 0, 7], x: [-2.5, 4], y: [-10, 18], nazwa: "W(x) = 2x³ − 5x² + 7" },
  kandydaci: { wsp: () => [1, -2, -5, 6], x: [-6.5, 6.5], y: [-12, 12], nazwa: "W(x) = x³ − 2x² − 5x + 6" },
  parametr: { wsp: (m) => [1, -2, m, -5], x: [-3, 4], y: [-36, 14], nazwa: "W(x) = x³ − 2x² + mx − 5" },
};

type Token = string | [string, string];
interface Wymierne {
  F: Fn;
  oryg: Token[];
  upr: Token[];
  x: [number, number];
  y: [number, number];
  zrodla?: { t: string; v: number[]; pulapka?: boolean }[];
}
const WYMIERNE: Record<string, Wymierne> = {
  dziurka: {
    F: { a: 1, lin: [{ r: -2, k: 1 }], wykl: [2] },
    oryg: [["x² − 4", "x − 2"]],
    upr: ["x + 2"],
    x: [-5, 5],
    y: [-3, 7],
  },
  szesciany: {
    F: { a: 1, lin: [{ r: -2, k: 1, mian: true }], kw: [{ p: 2, q: 4 }], wykl: [2] },
    oryg: [["x³ − 8", "x² − 4"]],
    upr: [["x² + 2x + 4", "x + 2"]],
    x: [-7, 5],
    y: [-12, 10],
  },
  dzielenie: {
    F: { a: 1, lin: [{ r: -3, k: 1 }, { r: 2, k: 1 }, { r: 0, k: 1, mian: true }, { r: 3, k: 1, mian: true }], wykl: [-2, 2] },
    oryg: [["x² − 9", "x² + 2x"], ":", ["x² − 6x + 9", "x² − 4"]],
    upr: [["(x + 3)(x − 2)", "x(x − 3)"]],
    x: [-6, 6],
    y: [-5, 5],
    zrodla: [
      { t: "mianownik x(x + 2)", v: [0, -2] },
      { t: "mianownik (x − 2)(x + 2)", v: [2, -2] },
      { t: "licznik dzielnika (x − 3)²", v: [3], pulapka: true },
    ],
  },
  odejmowanie: {
    F: { a: 1, lin: [{ r: -2, k: 1 }, { r: 0, k: 1, mian: true }, { r: -1, k: 1, mian: true }], wykl: [1] },
    oryg: [["x + 3", "x² − 1"], "−", ["2", "x² − x"]],
    upr: [["x + 2", "x(x + 1)"]],
    x: [-4, 4],
    y: [-5, 5],
  },
  // zespół mlo – lekcja LO 2 (zakres podstawowy) „Mnożenie i dzielenie wyrażeń wymiernych”
  "mnozenie-p": {
    F: { a: 2, lin: [{ r: 0, k: 1 }, { r: 1, k: 1 }], wykl: [0, -1] },
    oryg: [["x² − 1", "3x"], "·", ["6x²", "x + 1"]],
    upr: ["2x(x − 1)"],
    x: [-3, 4],
    y: [-2, 8],
    zrodla: [
      { t: "mianownik 3x", v: [0] },
      { t: "mianownik x + 1", v: [-1] },
    ],
  },
  "dzielenie-p": {
    F: { a: 1, lin: [{ r: -2, k: 1 }, { r: 0, k: 1, mian: true }], wykl: [-3, 2] },
    oryg: [["x² − 4", "x² + 3x"], ":", ["x − 2", "x + 3"]],
    upr: [["x + 2", "x"]],
    x: [-6, 5],
    y: [-5, 6],
    zrodla: [
      { t: "mianownik x(x + 3)", v: [0, -3] },
      { t: "mianownik x + 3", v: [-3] },
      { t: "licznik dzielnika x − 2", v: [2], pulapka: true },
    ],
  },
};

/* ───────────────────────── rozwiązanie nierówności ───────────────────────── */

const fx = (v: number) => liczba(v, 2);
/** separator elementów zbioru: przecinek dla liczb całkowitych (jak w lekcjach), średnik, gdy są ułamki dziesiętne */
const sep = (vs: number[]) => (vs.every((v) => Number.isInteger(v)) ? ", " : "; ");

/** Zbiór rozwiązań nierówności f(x) ⋈ 0 na podstawie punktów krytycznych (zera licznika, zera mianownika, wykluczenia). */
function rozwiaz(F: Fn, nier: Nier) {
  const zera = [...new Set(F.lin.filter((c) => !c.mian).map((c) => c.r))];
  const wykl = new Set([...F.lin.filter((c) => c.mian).map((c) => c.r), ...(F.wykl ?? [])]);
  const kryt = [...new Set([...zera, ...wykl])].sort((p, q) => p - q);
  if (nier === "brak") return { tekst: "", odcinki: [] as { od: number; do: number; l: boolean; p: boolean }[], punkty: new Set<number>(), kryt };
  if (nier === "=") {
    const pkt = zera.filter((z) => !wykl.has(z)).sort((p, q) => p - q);
    return { tekst: pkt.length ? `x ∈ {${pkt.map(fx).join(sep(pkt))}}` : "brak rozwiązań", odcinki: [], punkty: new Set(pkt), kryt };
  }
  const chcemy = nier === ">" || nier === "≥" ? 1 : -1;
  const nieostra = nier === "≥" || nier === "≤";
  // elementy: przedział I_0, punkt c_1, przedział I_1, …
  type El = { typ: "I"; od: number; do: number; ok: boolean } | { typ: "P"; v: number; ok: boolean };
  const el: El[] = [];
  const mid = (i: number) => {
    if (!kryt.length) return 0;
    if (i === 0) return kryt[0]! - 1;
    if (i === kryt.length) return kryt[kryt.length - 1]! + 1;
    return (kryt[i - 1]! + kryt[i]!) / 2;
  };
  for (let i = 0; i <= kryt.length; i++) {
    const od = i === 0 ? -Infinity : kryt[i - 1]!;
    const dok = i === kryt.length ? Infinity : kryt[i]!;
    el.push({ typ: "I", od, do: dok, ok: Math.sign(wartosc(F, mid(i))) === chcemy });
    if (i < kryt.length) {
      const v = kryt[i]!;
      el.push({ typ: "P", v, ok: nieostra && !wykl.has(v) && zera.includes(v) });
    }
  }
  // scalanie sąsiednich elementów należących do rozwiązania
  const kawalki: string[] = [];
  const odcinki: { od: number; do: number; l: boolean; p: boolean }[] = [];
  const punkty = new Set<number>();
  let i = 0;
  while (i < el.length) {
    if (!el[i]!.ok) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < el.length && el[j + 1]!.ok) j++;
    const s = el[i]!;
    const e = el[j]!;
    if (i === j && s.typ === "P") {
      kawalki.push(`{${fx(s.v)}}`);
      punkty.add(s.v);
    } else {
      const lo = s.typ === "I" ? s.od : s.v;
      const hi = e.typ === "I" ? e.do : e.v;
      const lZ = s.typ === "P";
      const pZ = e.typ === "P";
      const L = lo === -Infinity ? "(−∞" : `${lZ ? "[" : "("}${fx(lo)}`;
      const Rr = hi === Infinity ? "+∞)" : `${fx(hi)}${pZ ? "]" : ")"}`;
      kawalki.push(`${L}; ${Rr}`);
      odcinki.push({ od: lo, do: hi, l: lZ, p: pZ });
      for (let t = i; t <= j; t++) {
        const x = el[t]!;
        if (x.typ === "P") punkty.add(x.v);
      }
    }
    i = j + 1;
  }
  const tekst = kawalki.length ? `x ∈ ${kawalki.join(" ∪ ")}` : "brak rozwiązań (∅)";
  return { tekst, odcinki, punkty, kryt };
}

/* ───────────────────────── „wężyk”: wyrównanie wysokości łuków ───────────────────────── */

/**
 * Dodatnia, gładka waga s(x): na każdym ograniczonym łuku (między sąsiednimi pierwiastkami, bez bieguna na brzegu)
 * s ≈ 1 / (największa |f| na łuku); między łukami – gładkie przejście (średnia ważona logarytmów, jądro Gaussa).
 * f·s ma te same miejsca zerowe, znaki i krotności co f.
 */
function wagaFali(F: Fn, kryt: number[], bieguny: Set<number>) {
  const luki: { m: number; sig: number; lc: number }[] = [];
  for (let i = 0; i + 1 < kryt.length; i++) {
    const p = kryt[i]!;
    const q = kryt[i + 1]!;
    if (bieguny.has(p) || bieguny.has(q)) continue;
    let mx = 0;
    for (let t = 1; t < 40; t++) mx = Math.max(mx, Math.abs(wartosc(F, p + ((q - p) * t) / 40)));
    if (mx > 0 && Number.isFinite(mx)) luki.push({ m: (p + q) / 2, sig: Math.max(0.5, (q - p) * 0.55), lc: -Math.log(mx) });
  }
  if (!luki.length) {
    // brak ograniczonych łuków – jedna stała skala z wartości obok punktów krytycznych
    const probki: number[] = [];
    const lo = kryt.length ? kryt[0]! : 0;
    const hi = kryt.length ? kryt[kryt.length - 1]! : 0;
    for (const x of [lo - 1, hi + 1, ...kryt.slice(0, -1).map((c, i) => (c + kryt[i + 1]!) / 2)]) {
      const v = Math.abs(wartosc(F, x));
      if (Number.isFinite(v) && v > 0) probki.push(v);
    }
    probki.sort((p, q) => p - q);
    const med = probki[Math.floor(probki.length / 2)] ?? 1;
    return () => 1 / med;
  }
  return (x: number) => {
    let s = 0;
    let w = 0;
    for (const l of luki) {
      const k = Math.exp(-(((x - l.m) / l.sig) ** 2)) + 1e-9;
      s += k * l.lc;
      w += k;
    }
    return Math.exp(s / w);
  };
}

/* ───────────────────────── Horner ───────────────────────── */

function horner(wsp: number[], a: number) {
  const b: number[] = [];
  let acc = 0;
  for (const c of wsp) {
    acc = acc * a + c;
    b.push(acc);
  }
  const R = b.pop()!;
  return { q: b, R };
}
const dziel = (v: number) => liczba(Math.round(v * 1000) / 1000, 3);
function wielomianTekst(wsp: number[]) {
  const n = wsp.length - 1;
  let s = "";
  wsp.forEach((c, i) => {
    const e = n - i;
    if (Math.abs(c) < 1e-12) return;
    const abs = Math.abs(c);
    const coef = abs === 1 && e > 0 ? "" : dziel(abs);
    const xs = e === 0 ? "" : e === 1 ? "x" : `x${sup(e)}`;
    if (!s) s = (c < 0 ? "−" : "") + coef + xs;
    else s += ` ${c < 0 ? "−" : "+"} ${coef}${xs}`;
  });
  return s || "0";
}
const dzielnikiCalk = (n: number) => {
  const m = Math.abs(Math.round(n));
  const out: number[] = [];
  for (let d = 1; d <= m; d++) if (m % d === 0) out.push(d, -d);
  return out.sort((p, q) => p - q);
};

/* ───────────────────────── rysowanie ułamków ───────────────────────── */

function Wyrazenie({ x, y, tokens, fs, color, anchor }: { x: number; y: number; tokens: Token[]; fs: number; color: string; anchor: "start" | "middle" }) {
  const cw = fs * 0.56;
  const widths = tokens.map((t) => (typeof t === "string" ? t.length * cw + fs * 0.8 : Math.max(t[0].length, t[1].length) * cw + fs * 0.6));
  const total = widths.reduce((p, q) => p + q, 0);
  let cur = anchor === "middle" ? x - total / 2 : x;
  const out: ReactNode[] = [];
  tokens.forEach((t, i) => {
    const w = widths[i]!;
    const mx = cur + w / 2;
    if (typeof t === "string")
      out.push(
        <text key={i} x={mx} y={y + fs * 0.35} textAnchor="middle" fontSize={fs} fontWeight={600} fill={color} fontFamily={FONT}>
          {t}
        </text>,
      );
    else
      out.push(
        <g key={i}>
          <text x={mx} y={y - fs * 0.32} textAnchor="middle" fontSize={fs} fontWeight={600} fill={color} fontFamily={FONT}>
            {t[0]}
          </text>
          <line x1={cur + fs * 0.15} x2={cur + w - fs * 0.15} y1={y} y2={y} stroke={color} strokeWidth={1.6} />
          <text x={mx} y={y + fs * 1.02} textAnchor="middle" fontSize={fs} fontWeight={600} fill={color} fontFamily={FONT}>
            {t[1]}
          </text>
        </g>,
      );
    cur += w;
  });
  return <g pointerEvents="none">{out}</g>;
}

/* ═════════════════════════ scena ═════════════════════════ */

export default function FalaWielomianuKrotnosc() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "znaki"));
  const tryb = trybRaw === "bezout" || trybRaw === "wymierne" ? trybRaw : "znaki";
  const przyklad = String(useSceneValue("przyklad", tryb === "bezout" ? "przyklad1" : tryb === "wymierne" ? "dziurka" : "krotnosc"));
  const kIn = [useSceneValue("k1", 0), useSceneValue("k2", 0), useSceneValue("k3", 0), useSceneValue("k4", 0)].map((v) => Math.round(Number(v) || 0));
  const znakIn = String(useSceneValue("znak", ""));
  const nierIn = String(useSceneValue("nierownosc", ""));
  const aIn = Number(useSceneValue("a", 2));
  const m = Number(useSceneValue("m", -12));
  const obniz = !!useSceneValue("obniz", false);
  const kandydaci = !!useSceneValue("kandydaci", false);
  const porownaj = !!useSceneValue("porownaj", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const wide = W >= 700;

  /* ── funkcja trybu „znaki” (z krotnościami i znakiem z kontrolek) ── */
  const zn = ZNAKI[przyklad] ?? ZNAKI.krotnosc!;
  const Fz: Fn = {
    // bez `znak` – znak współczynnika wiodącego z przykładu (dotąd wszystkie miały a > 0)
    a: (znakIn === "−" || znakIn === "-" ? -1 : znakIn === "+" ? 1 : Math.sign(zn.F.a) || 1) * Math.abs(zn.F.a),
    lin: zn.F.lin.map((c, i) => ({ ...c, k: kIn[i]! >= 1 ? Math.min(4, kIn[i]!) : c.k })),
  };
  const nier: Nier = ([">", "≥", "<", "≤", "=", "brak"] as const).includes(nierIn as Nier) ? (nierIn as Nier) : zn.nier;
  const fKey = `${przyklad}|${Fz.a}|${Fz.lin.map((c) => c.k).join(",")}`;
  const play = usePlay(`${tryb}|${fKey}|${scene.step}`, 4.5, scene.motion !== 0);

  /* ── obszar wykresu ── */
  const L = 26;
  const Rr = W - 26;
  const T = tryb === "wymierne" ? (wide ? 104 : 112) : tryb === "bezout" ? 64 : 78;
  const B = tryb === "znaki" ? H - (wide ? 104 : 128) : tryb === "bezout" ? (wide ? H - 40 : H - 168) : H - (wide ? 100 : 112);
  const GR = tryb === "bezout" && wide ? Math.round(W * 0.58) : Rr; // prawy brzeg wykresu (obok – panel Hornera)

  /* ═════════ tryb „znaki” ═════════ */
  const znaki = () => {
    const sol = rozwiaz(Fz, nier);
    const bieguny = new Set(Fz.lin.filter((c) => c.mian).map((c) => c.r));
    const zera = [...new Set(Fz.lin.filter((c) => !c.mian).map((c) => c.r))];
    const kryt = sol.kryt;
    const lo = Math.min(...kryt);
    const hi = Math.max(...kryt);
    const span = Math.max(6, hi - lo + 3);
    const xr: [number, number] = [(lo + hi) / 2 - span / 2, (lo + hi) / 2 + span / 2];
    const yr: [number, number] = [-2.3, 2.3];
    const X = (v: number) => L + ((v - xr[0]) / (xr[1] - xr[0])) * (GR - L);
    const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * (B - T);
    const y0 = Y(0);
    const s = wagaFali(Fz, kryt, bieguny);
    const g = (x: number) => wartosc(Fz, x) * s(x);
    // krzywa: osobne kawałki między biegunami
    const segs: string[] = [];
    const brk = [xr[0], ...[...bieguny].sort((p, q) => p - q), xr[1]];
    for (let i = 0; i + 1 < brk.length; i++) {
      const p = brk[i]! + (i > 0 ? 1e-3 : 0);
      const q = brk[i + 1]! - (i + 1 < brk.length - 1 ? 1e-3 : 0);
      let d = "";
      const n = 400;
      for (let t = 0; t <= n; t++) {
        const x = p + ((q - p) * t) / n;
        const v = Math.max(yr[0] - 3, Math.min(yr[1] + 3, g(x)));
        d += `${t ? "L" : "M"}${X(x).toFixed(1)},${Y(v).toFixed(1)}`;
      }
      segs.push(d);
    }
    // rysowanie od prawej: odsłaniamy x ≥ xCut
    const anim = play.faza === "run" || play.faza === "pause";
    const frac = anim ? Math.min(1, play.t / 4) : 1;
    const xCut = xr[1] - frac * (xr[1] - xr[0]);
    const penX = Math.max(xr[0], xCut);
    const penY = Y(Math.max(yr[0], Math.min(yr[1], g(penX))));
    const minieto = (r: number) => !anim || xCut <= r;
    // krotność pierwiastka (suma po czynnikach o tym samym r)
    const krot = (r: number, mian = false) => Fz.lin.filter((c) => c.r === r && !!c.mian === mian).reduce((p, c) => p + c.k, 0);
    // napis przy pisaku: ostatnio minięty pierwiastek
    let napisPisaka = "";
    if (anim) {
      const mijane = [...zera, ...bieguny].filter((r) => r >= xCut && r - xCut < (xr[1] - xr[0]) * 0.16);
      if (mijane.length) {
        const r = Math.min(...mijane);
        if (bieguny.has(r)) napisPisaka = krot(r, true) % 2 ? "zmienia znak (mianownik)" : "nie zmienia znaku";
        else napisPisaka = krot(r) % 2 ? "przebija oś" : "odbija się";
      } else if (frac < 0.1) napisPisaka = Fz.a > 0 ? "start nad osią: a > 0" : "start pod osią: a < 0";
    }
    const wzorL = iloczynTekst(Fz, false);
    const wzorM = iloczynTekst(Fz, true);
    const znakNier = nier === "brak" ? "" : ` ${nier} 0`;
    const fsW = wide ? 24 : 19;
    // znaki przedziałów
    const przedzialy: { x: number; z: number }[] = [];
    for (let i = 0; i <= kryt.length; i++) {
      const p = i === 0 ? xr[0] : kryt[i - 1]!;
      const q = i === kryt.length ? xr[1] : kryt[i]!;
      const xm = (p + q) / 2;
      przedzialy.push({ x: xm, z: Math.sign(wartosc(Fz, i === 0 ? kryt[0]! - 0.5 : i === kryt.length ? kryt[kryt.length - 1]! + 0.5 : xm)) });
    }
    const btnW = 176;
    const btnX = wide ? W - 26 - btnW : W / 2 - btnW / 2;
    const btnY = wide ? 20 : H - 52;
    return (
      <>
        <defs>
          <clipPath id="fw-plot">
            <rect x={L} y={T - 6} width={GR - L} height={B - T + 12} />
          </clipPath>
          <clipPath id="fw-anim">
            <rect x={X(xCut)} y={T - 6} width={Math.max(0, GR - X(xCut))} height={B - T + 12} />
          </clipPath>
        </defs>
        {/* wzór */}
        <SvgPart id="wzor" anchor={wide ? [L + 360, 30] : [W - 24, 22]}>
          {wzorM ? (
            <g>
              <Wyrazenie x={wide ? L : W / 2} y={wide ? 38 : 34} tokens={[[wzorL, wzorM], znakNier.trim()].filter(Boolean) as Token[]} fs={wide ? 21 : 17} color={P.text} anchor={wide ? "start" : "middle"} />
            </g>
          ) : (
            <text x={wide ? L : W / 2} y={wide ? 44 : 38} textAnchor={wide ? "start" : "middle"} fontSize={fsW} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
              {wzorL}
              {znakNier}
            </text>
          )}
        </SvgPart>

        {/* oś x = oś liczbowa */}
        <SvgPart id="os" anchor={[GR - 14, y0 - 30]}>
          <g pointerEvents="none">
            <line x1={L - 4} x2={GR + 4} y1={y0} y2={y0} stroke={P.line} strokeWidth={2} />
            <path d={`M${GR + 8},${y0} l-12,-6 v12 Z`} fill={P.line} />
            <text x={GR - 2} y={y0 + 26} textAnchor="end" fontSize={15} fill={P.x} fontWeight={700} fontFamily={FONT}>
              x
            </text>
          </g>
        </SvgPart>

        {/* znaki przedziałów */}
        <SvgPart id="znaki" anchor={[X(przedzialy[0]!.x), Y(1.9)]}>
          <g pointerEvents="none">
            {przedzialy.map((p, i) => (
              <text key={i} x={X(p.x)} y={p.z > 0 ? Y(1.75) : Y(-1.75) + 10} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.muted} fontFamily={FONT} opacity={minieto(p.x) ? 1 : 0}>
                {p.z > 0 ? "+" : "−"}
              </text>
            ))}
          </g>
        </SvgPart>

        {/* rozwiązanie na osi */}
        {nier !== "brak" && (
          <SvgPart id="rozwiazanie" anchor={[W / 2 + 110, B + 34]}>
            <g pointerEvents="none" opacity={anim ? 0.25 : 1}>
              {sol.odcinki.map((o, i) => (
                <line key={i} x1={X(Math.max(xr[0], o.od))} x2={X(Math.min(xr[1], o.do))} y1={y0} y2={y0} stroke={P.accent} strokeWidth={7} strokeLinecap="butt" opacity={0.85} />
              ))}
              <text x={W / 2} y={B + (wide ? 40 : 36)} textAnchor="middle" fontSize={wide ? 20 : 18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                {sol.tekst}
              </text>
            </g>
          </SvgPart>
        )}

        {/* asymptoty (miejsca zerowe mianownika) */}
        {bieguny.size > 0 && (
          <SvgPart id="asymptota" anchor={[X([...bieguny][0]!) + 22, T + 14]}>
            <g pointerEvents="none">
              {[...bieguny].map((r) => (
                <line key={r} x1={X(r)} x2={X(r)} y1={T} y2={B} stroke={P.warn} strokeWidth={1.6} strokeDasharray="6 6" opacity={0.8} />
              ))}
            </g>
          </SvgPart>
        )}

        {/* wężyk */}
        <SvgPart id="wykres" anchor={[X(xr[1] - 0.6), Y(Math.max(yr[0] + 0.3, Math.min(yr[1] - 0.3, g(xr[1] - 0.6)))) - 26]}>
          <g clipPath="url(#fw-plot)">
            <g clipPath={anim ? "url(#fw-anim)" : undefined}>
              {segs.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
              ))}
            </g>
          </g>
          {anim && <circle cx={X(penX)} cy={penY} r={8} fill={P.accent} pointerEvents="none" />}
          {anim && napisPisaka && (
            <text x={Math.max(L + 60, Math.min(GR - 60, X(penX)))} y={penY < (T + B) / 2 ? penY + 34 : penY - 20} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
              {napisPisaka}
            </text>
          )}
        </SvgPart>

        {/* pierwiastki i bieguny na osi */}
        <SvgPart id="pierwiastki" anchor={[X(zera[0] ?? 0) - 22, y0 + 50]}>
          <g pointerEvents="none">
            {kryt.map((r) => {
              const biegun = bieguny.has(r);
              const k = biegun ? krot(r, true) : krot(r);
              const pelne = sol.punkty.has(r);
              const kol = biegun ? P.warn : k % 2 ? P.x : P.y;
              return (
                <g key={r} opacity={minieto(r) ? 1 : 0.35}>
                  <circle cx={X(r)} cy={y0} r={7} fill={pelne ? P.accent : TLO} stroke={biegun ? P.warn : nier === "brak" ? P.text : pelne ? P.accent : P.text} strokeWidth={2.5} />
                  <text x={X(r)} y={y0 + 26} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                    {liczba(r)}
                  </text>
                  <text x={X(r)} y={y0 + 44} textAnchor="middle" fontSize={13} fontWeight={600} fill={kol} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                    {biegun ? "mian." : `k = ${k}`}
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>

        {/* przycisk: rysuj wężyk */}
        <SvgPart id="rysuj" anchor={[btnX + btnW + 18, btnY + 6]}>
          <g
            role="button"
            tabIndex={0}
            aria-label={napisGuzika(play.faza, "Rysuj wężyk", "Rysuj jeszcze raz")}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              play.toggle();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                play.toggle();
              }
            }}
          >
            <rect x={btnX} y={btnY} width={btnW} height={40} rx={20} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeWidth={2} />
            <text x={btnX + btnW / 2} y={btnY + 26} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
              {napisGuzika(play.faza, "Rysuj wężyk", "Rysuj jeszcze raz")}
            </text>
          </g>
        </SvgPart>
        {!wide && (
          <text x={W / 2} y={B + 58} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`${Fz.a > 0 ? "a > 0: z prawej nad osią" : "a < 0: z prawej pod osią"} · k parzyste: odbicie`}
          </text>
        )}
        {wide && (
          <text x={W / 2} y={H - 22} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`współczynnik przy najwyższej potędze ${Fz.a > 0 ? "> 0 – z prawej nad osią" : "< 0 – z prawej pod osią"} · k nieparzyste: przebija, k parzyste: odbija się`}
          </text>
        )}
      </>
    );
  };

  /* ═════════ tryb „bezout” ═════════ */
  const bezout = () => {
    const Wd = BEZOUT[przyklad] ?? BEZOUT.przyklad1!;
    const wsp = Wd.wsp(m);
    const xr = Wd.x;
    const yr = Wd.y;
    const a = Math.max(-12, Math.min(12, aIn));
    const W0 = (x: number) => wsp.reduce((acc, c) => acc * x + c, 0);
    const { q, R } = horner(wsp, a);
    const X = (v: number) => L + 18 + ((v - xr[0]) / (xr[1] - xr[0])) * (GR - L - 18);
    const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * (B - T);
    const y0 = Y(0);
    const x0 = X(0);
    const path = (f: (x: number) => number) => {
      let d = "";
      const n = 220;
      for (let t = 0; t <= n; t++) {
        const x = xr[0] + ((xr[1] - xr[0]) * t) / n;
        const v = Math.max(yr[0] - 40, Math.min(yr[1] + 40, f(x)));
        d += `${t ? "L" : "M"}${X(x).toFixed(1)},${Y(v).toFixed(1)}`;
      }
      return d;
    };
    const ux = (GR - L - 18) / (xr[1] - xr[0]);
    const uy = (B - T) / (yr[1] - yr[0]);
    const xStep = ux >= 34 ? 1 : 2;
    const yStep = [1, 2, 5, 10].find((s) => s * uy >= 24) ?? 10;
    const xt: number[] = [];
    for (let v = Math.ceil(xr[0] / xStep) * xStep; v <= xr[1]; v += xStep) if (v !== 0) xt.push(v);
    const yt: number[] = [];
    for (let v = Math.ceil(yr[0] / yStep) * yStep; v <= yr[1]; v += yStep) if (v !== 0) yt.push(v);
    const inX = a >= xr[0] && a <= xr[1];
    const Rc = Math.max(yr[0], Math.min(yr[1], R));
    const poza = R > yr[1] || R < yr[0];
    const dziel0 = Math.abs(R) < 1e-9;
    const kand = kandydaci ? dzielnikiCalk(wsp[wsp.length - 1]!) : [];
    const qTekst = wielomianTekst(q);
    const aT = a === 0 ? "x" : `x ${a > 0 ? "−" : "+"} ${dziel(Math.abs(a))}`;
    const wzor = `W(x) = (${aT})(${qTekst})${dziel0 ? "" : ` ${R < 0 ? "−" : "+"} ${dziel(Math.abs(R))}`}`;
    // panel Hornera
    const hx0 = wide ? GR + 30 : 26;
    const hy0 = wide ? 150 : B + 50;
    const cols = wsp.length + 1;
    const cw = Math.min(wide ? 62 : 58, ((wide ? W - 20 - hx0 : W - 52) - 0) / cols);
    const fsH = cw < 48 ? 14 : 16;
    return (
      <>
        <defs>
          <clipPath id="fw-plot-b">
            <rect x={L + 18} y={T - 4} width={GR - L - 18} height={B - T + 8} />
          </clipPath>
        </defs>
        <SvgPart id="wzor" anchor={wide ? [W - 30, 26] : [W - 22, 22]}>
          <g pointerEvents="none">
            <text x={wide ? L : W / 2} y={30} textAnchor={wide ? "start" : "middle"} fontSize={wide ? 20 : 16} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
              {przyklad === "parametr" ? `W(x) = ${wielomianTekst(wsp)}  (m = ${dziel(m)})` : Wd.nazwa}
            </text>
            <text x={wide ? L : W / 2} y={54} textAnchor={wide ? "start" : "middle"} fontSize={wide ? 17 : 15} fontWeight={600} fill={dziel0 ? P.accent : P.muted} fontFamily={FONT}>
              {wzor}
            </text>
          </g>
        </SvgPart>
        {/* siatka i osie */}
        <SvgPart id="os" anchor={[GR - 12, y0 - 28]}>
          <g pointerEvents="none">
            {yt.map((v) => (
              <g key={`y${v}`}>
                <line x1={L + 18} x2={GR} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
                <text x={x0 - 7} y={Y(v) + 5} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ))}
            <line x1={L + 14} x2={GR + 4} y1={y0} y2={y0} stroke={P.line} strokeWidth={2} />
            <line x1={x0} x2={x0} y1={T - 4} y2={B + 4} stroke={P.line} strokeWidth={1.6} />
            {xt.map((v) => (
              <g key={`x${v}`}>
                <line x1={X(v)} x2={X(v)} y1={y0 - 4} y2={y0 + 4} stroke={P.line} />
                <text x={X(v)} y={y0 + 20} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ))}
          </g>
        </SvgPart>
        {kandydaci && (
          <SvgPart id="kandydaci" anchor={[X(xr[1] - 0.5), y0 + 46]}>
            <g pointerEvents="none">
              {kand.map((c) => {
                const pierw = Math.abs(W0(c)) < 1e-9;
                if (c < xr[0] || c > xr[1]) return null;
                return (
                  <g key={c}>
                    <path d={`M${X(c)},${y0 - 9} l7,9 l-7,9 l-7,-9 Z`} fill={pierw ? P.accent : TLO} stroke={pierw ? P.accent : P.x} strokeWidth={2} />
                  </g>
                );
              })}
              <text x={L + 22} y={B - 8} fontSize={14} fill={P.x} fontFamily={FONT}>
                {`kandydaci – dzielniki ${dziel(wsp[wsp.length - 1]!)}: ${kand.map((c) => liczba(c)).join(", ")}`}
              </text>
            </g>
          </SvgPart>
        )}
        <SvgPart id="obnizony" anchor={[X(xr[0] + 0.7), Y(Math.max(yr[0] + 1, Math.min(yr[1] - 1, W0(xr[0] + 0.7) - R))) + 24]}>
          {obniz && !dziel0 && (
            <g clipPath="url(#fw-plot-b)" pointerEvents="none">
              <path d={path((x) => W0(x) - R)} fill="none" stroke={P.y} strokeWidth={2.5} strokeDasharray="8 6" />
              {inX && <circle cx={X(a)} cy={y0} r={7} fill={P.y} />}
            </g>
          )}
        </SvgPart>
        <SvgPart id="wykres" anchor={[X(xr[1] - 0.4), Y(Math.max(yr[0] + 1, Math.min(yr[1] - 1, W0(xr[1] - 0.4)))) - 24]}>
          <g clipPath="url(#fw-plot-b)">
            <path d={path(W0)} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
        </SvgPart>
        {inX && (
          <>
            <SvgPart id="reszta" anchor={[X(a) + 26, (y0 + Y(Rc)) / 2]}>
              <g pointerEvents="none">
                <line x1={X(a)} x2={X(a)} y1={y0} y2={Y(Rc)} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
                <text x={X(a) + (X(a) > (L + GR) / 2 ? -12 : 12)} y={(y0 + Y(Rc)) / 2 + 6} textAnchor={X(a) > (L + GR) / 2 ? "end" : "start"} fontSize={17} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  {dziel0 ? "R = 0" : `R = W(${dziel(a)}) = ${dziel(R)}${poza ? " ↕" : ""}`}
                </text>
              </g>
            </SvgPart>
            <SvgPart id="punkt" anchor={[X(a) - 24, Y(Rc) - 26]}>
              <g pointerEvents="none">
                <circle cx={X(a)} cy={Y(Rc)} r={9} fill={P.accent} stroke={TLO} strokeWidth={2.5} />
                <circle cx={X(a)} cy={y0} r={6} fill={P.x} />
                <text x={X(a)} y={y0 + (R >= 0 ? 38 : -14)} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.x} fontFamily={FONT}>
                  {`a = ${dziel(a)}`}
                </text>
              </g>
            </SvgPart>
          </>
        )}
        {/* schemat Hornera */}
        <SvgPart id="horner" anchor={[hx0 + cw * cols - 4, hy0 - 26]}>
          <g pointerEvents="none">
            <text x={hx0} y={hy0 - 22} fontSize={14} fill={P.muted} fontFamily={FONT}>
              schemat Hornera
            </text>
            {wsp.map((c, i) => (
              <text key={`w${i}`} x={hx0 + cw * (i + 1.5)} y={hy0 + 6} textAnchor="middle" fontSize={fsH} fill={P.text} fontFamily={FONT}>
                {dziel(c)}
              </text>
            ))}
            <line x1={hx0 + cw} x2={hx0 + cw * cols} y1={hy0 + 20} y2={hy0 + 20} stroke={P.faint} />
            <line x1={hx0 + cw} x2={hx0 + cw} y1={hy0 - 12} y2={hy0 + 54} stroke={P.faint} />
            <text x={hx0 + cw * 0.5} y={hy0 + 44} textAnchor="middle" fontSize={fsH} fontWeight={700} fill={P.x} fontFamily={FONT}>
              {dziel(a)}
            </text>
            {[...q, R].map((c, i) => (
              <text key={`b${i}`} x={hx0 + cw * (i + 1.5)} y={hy0 + 44} textAnchor="middle" fontSize={fsH} fontWeight={700} fill={i === q.length ? P.accent : P.y} fontFamily={FONT}>
                {dziel(c)}
              </text>
            ))}
            <text x={hx0 + cw} y={hy0 + 74} fontSize={13} fill={P.y} fontFamily={FONT}>
              {`Q(x) = ${qTekst}`}
            </text>
            <text x={hx0 + cw} y={hy0 + 94} fontSize={13} fill={P.accent} fontFamily={FONT}>
              {dziel0 ? `R = 0 → (${aT}) dzieli W(x)` : `R = ${dziel(R)} = W(${dziel(a)})`}
            </text>
          </g>
        </SvgPart>
      </>
    );
  };

  /* ═════════ tryb „wymierne” ═════════ */
  const wymierne = () => {
    const Wy = WYMIERNE[przyklad] ?? WYMIERNE.dziurka!;
    const F = Wy.F;
    const xr = Wy.x;
    const yr = Wy.y;
    const X = (v: number) => L + 18 + ((v - xr[0]) / (xr[1] - xr[0])) * (Rr - L - 18);
    const Y = (v: number) => B - ((v - yr[0]) / (yr[1] - yr[0])) * (B - T);
    const y0 = Y(0);
    const x0 = X(0);
    const bieguny = [...new Set(F.lin.filter((c) => c.mian).map((c) => c.r))].sort((p, q) => p - q);
    const dziurki = (F.wykl ?? []).filter((v) => !bieguny.includes(v));
    const wykluczone = [...new Set([...bieguny, ...(F.wykl ?? [])])].sort((p, q) => p - q);
    const brk = [xr[0], ...bieguny, xr[1]];
    const segs: string[] = [];
    for (let i = 0; i + 1 < brk.length; i++) {
      const p = brk[i]! + (i > 0 ? 1e-3 : 0);
      const q = brk[i + 1]! - (i + 1 < brk.length - 1 ? 1e-3 : 0);
      let d = "";
      const n = 300;
      for (let t = 0; t <= n; t++) {
        const u = t / n;
        const uu = 0.5 - 0.5 * Math.cos(Math.PI * u);
        const x = p + (q - p) * uu;
        const v = Math.max(yr[0] - 50, Math.min(yr[1] + 50, wartosc(F, x)));
        d += `${t ? "L" : "M"}${X(x).toFixed(1)},${Y(v).toFixed(1)}`;
      }
      segs.push(d);
    }
    const ux = (Rr - L - 18) / (xr[1] - xr[0]);
    const uy = (B - T) / (yr[1] - yr[0]);
    const xStep = ux >= 30 ? 1 : 2;
    const yStep = [1, 2, 5, 10].find((s) => s * uy >= 22) ?? 10;
    const xt: number[] = [];
    for (let v = Math.ceil(xr[0] / xStep) * xStep; v <= xr[1]; v += xStep) if (v !== 0) xt.push(v);
    const yt: number[] = [];
    for (let v = Math.ceil(yr[0] / yStep) * yStep; v <= yr[1]; v += yStep) if (v !== 0) yt.push(v);
    const fsE = wide ? 18 : 15;
    const dTekst = `D = ℝ \\ {${wykluczone.map((v) => liczba(v)).join(sep(wykluczone))}}`;
    return (
      <>
        <defs>
          <clipPath id="fw-plot-w">
            <rect x={L + 18} y={T - 4} width={Rr - L - 18} height={B - T + 8} />
          </clipPath>
        </defs>
        <SvgPart id="wzor" anchor={[W - 24, 22]}>
          <Wyrazenie x={wide ? W / 2 - 150 : W / 2} y={wide ? 40 : 30} tokens={Wy.oryg} fs={fsE} color={P.text} anchor="middle" />
          <Wyrazenie x={wide ? W / 2 + 140 : W / 2} y={wide ? 40 : 84} tokens={["=", ...Wy.upr]} fs={fsE} color={P.accent} anchor="middle" />
        </SvgPart>
        <SvgPart id="os" anchor={[Rr - 12, y0 - 28]}>
          <g pointerEvents="none">
            {yt.map((v) => (
              <g key={`y${v}`}>
                <line x1={L + 18} x2={Rr} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
                <text x={x0 - 7} y={Y(v) + 5} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ))}
            <line x1={L + 14} x2={Rr + 4} y1={y0} y2={y0} stroke={P.line} strokeWidth={2} />
            <line x1={x0} x2={x0} y1={T - 4} y2={B + 4} stroke={P.line} strokeWidth={1.6} />
            {xt.map((v) => (
              <g key={`x${v}`}>
                <line x1={X(v)} x2={X(v)} y1={y0 - 4} y2={y0 + 4} stroke={P.line} />
                <text x={X(v)} y={y0 + 20} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
                  {liczba(v)}
                </text>
              </g>
            ))}
          </g>
        </SvgPart>
        {bieguny.length > 0 && (
          <SvgPart id="asymptota" anchor={[X(bieguny[0]!) - 22, T + 16]}>
            <g pointerEvents="none">
              {bieguny.map((r) => (
                <line key={r} x1={X(r)} x2={X(r)} y1={T - 4} y2={B + 4} stroke={P.warn} strokeWidth={1.8} strokeDasharray="6 6" />
              ))}
            </g>
          </SvgPart>
        )}
        <SvgPart id="porownanie" anchor={[X(xr[0] + 0.8), T + 18]}>
          {porownaj && (
            <g clipPath="url(#fw-plot-w)" pointerEvents="none">
              {segs.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={P.y} strokeWidth={7} strokeOpacity={0.35} />
              ))}
            </g>
          )}
        </SvgPart>
        <SvgPart id="wykres" anchor={[X(xr[1] - 0.6), Y(Math.max(yr[0] + 0.5, Math.min(yr[1] - 0.5, wartosc(F, xr[1] - 0.6)))) - 22]}>
          <g clipPath="url(#fw-plot-w)">
            {segs.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={P.text} strokeWidth={3.2} strokeLinejoin="round" />
            ))}
          </g>
        </SvgPart>
        <SvgPart id="dziurki" anchor={[X(dziurki[0] ?? 0) + 22, Y(wartosc(F, dziurki[0] ?? 0)) - 22]}>
          <g pointerEvents="none">
            {dziurki.map((v) => {
              const yv = wartosc(F, v);
              return (
                <g key={v}>
                  <line x1={X(v)} x2={X(v)} y1={y0} y2={Y(yv)} stroke={P.warn} strokeWidth={1.4} strokeDasharray="3 4" />
                  <circle cx={X(v)} cy={Y(yv)} r={7.5} fill={TLO} stroke={P.warn} strokeWidth={3} />
                  <text x={X(v) + 12} y={Y(yv) + (yv >= 0 ? -12 : 22)} fontSize={14} fontWeight={700} fill={P.warn} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                    {`${liczba(v)} ∉ D`}
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>
        <SvgPart id="dziedzina" anchor={[W - 30, B + 30]}>
          <g pointerEvents="none">
            {wykluczone.map((v) => (
              <text key={v} x={X(v)} y={y0 + (Y(0) > B - 30 ? -10 : 38)} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.warn} fontFamily={FONT}>
                ✗
              </text>
            ))}
            <text x={W / 2} y={B + 32} textAnchor="middle" fontSize={wide ? 18 : 16} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {dTekst}
            </text>
            {(Wy.zrodla ?? []).map((z, i) => (
              <text key={i} x={W / 2} y={B + 54 + i * 19} textAnchor="middle" fontSize={14} fontWeight={z.pulapka ? 700 : 500} fill={z.pulapka ? P.warn : P.muted} fontFamily={FONT}>
                {`${z.t}: ${z.v.map((v) => liczba(v)).join(", ")}`}
              </text>
            ))}
          </g>
        </SvgPart>
      </>
    );
  };

  const etykieta =
    tryb === "znaki"
      ? `Wykres znaków (wężyk): ${iloczynTekst(Fz, false)}`
      : tryb === "bezout"
        ? "Reszta z dzielenia wielomianu przez (x − a) to wartość W(a)"
        : "Wykres wyrażenia wymiernego po skróceniu z dziurkami w miejscach spoza dziedziny";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={etykieta}>
      {tryb === "znaki" && znaki()}
      {tryb === "bezout" && bezout()}
      {tryb === "wymierne" && wymierne()}
    </SvgStage>
  );
}
