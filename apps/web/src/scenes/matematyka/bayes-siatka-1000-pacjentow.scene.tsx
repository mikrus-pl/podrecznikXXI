/**
 * Siatka zdarzeń: 1000 pacjentów, tabela uczniów i kostki (SVG) – LO kl. IV, zakres rozszerzony:
 * prawdopodobieństwo warunkowe, niezależność, prawdopodobieństwo całkowite i reguła Bayesa. Zespół scen: R4b.
 *
 * Jedna idea we wszystkich trybach: każda kratka to jeden wynik (osoba, uczeń, rzut). Zdarzenie A barwi kratkę
 * (A – kolor, A′ – jasnoszara), zdarzenie B decyduje o jej pełności (B – pełna, B′ – blada). Warunek („wiemy,
 * że zaszło B”) wygasza wszystko spoza B – zostaje mniejszy świat, w którym liczymy udział kolorowych kratek:
 * P(A | B) = |A ∩ B| / |B|. W trybie pacjentów zostające kratki dodatkowo „zjeżdżają się” w powiększoną siatkę,
 * żeby było widać, że wśród wyników dodatnich większość to fałszywe alarmy.
 *
 * Tryby (`tryb`):
 * - "bayes" (domyślnie) – 1000 osób, A = chory (C, róż), B = wynik testu dodatni (+). Suwaki: `czestosc`,
 *   `czulosc`, `swoistosc` (w %). Układ deterministyczny: najpierw chorzy z wynikiem +, chorzy z −, zdrowi z +,
 *   zdrowi z −. Liczby osób = wartości oczekiwane (np. 9,9), siatka zaokrągla do całych kratek („≈ 10”);
 *   P(C | +) liczone dokładnie ze wzoru Bayesa z tych samych ustawień (1%, 99%, 99% → 50%, jak w lekcji).
 * - "tabela" – tabela kontyngencji (`n` osób, `na` = |A|, `nb` = |B|, `ab` = |A ∩ B|; domyślnie lekcja:
 *   200 uczniów, S = 120, W = 110, S ∩ W = 72). Suwak `ab` przy stałych sumach brzegowych pokazuje przejście
 *   od zależności ujemnej przez niezależność (ab = na · nb / n) do dodatniej. Nazwy: `nazwaA`, `nazwaB`, `opisA`, `opisB`.
 * - "kostki" – Ω rzutu jedną (6 kratek) albo dwiema kostkami (tabelka 6 × 6 par). Zdarzenia: `zdarzenieA`,
 *   `zdarzenieB` – jedna kostka: "szostka", "parzysta", "nieparzysta", "wieksza-4", "jedynka";
 *   dwie kostki: "suma-8", "szostka-min-1". Nazwy liter: `nazwaA` (domyślnie A), `nazwaB` (domyślnie B).
 *
 * Elementy (id → YAML `parts`): "a-i-b" (A ∩ B: chorzy z wynikiem +), "a-bez-b" (A ∩ B′: chorzy z −),
 *   "b-bez-a" (A′ ∩ B: zdrowi z wynikiem + – fałszywe alarmy), "reszta" (A′ ∩ B′), "liczby" (panel liczebności),
 *   "wynik" (prawdopodobieństwo w bieżącym świecie), "niezaleznosc" (porównanie z P(A) / test iloczynu), "przycisk".
 * Stan (`params` / `state` / `controls`):
 *   tryb, warunek ("brak" | "B" | "A" | "nieA" | "nieB" – w jakim świecie liczymy), pokaz ("A,B" – które zdarzenia
 *   widać; bez B wszystkie kratki pełne, bez A wszystkie szare), czestosc, czulosc, swoistosc (%), n, na, nb, ab,
 *   zdarzenieA, zdarzenieB, nazwaA, nazwaB, opisA, opisB, niezaleznosc (bool – wiersz porównania z P(A)),
 *   wzor (bool, bayes – wiersz ze wzorem Bayesa na liczbach), powieksz (bool; domyślnie tylko w trybie bayes),
 *   przycisk (bool – przycisk w scenie przełącza `warunek`: brak ↔ B, w trybie tabeli brak ↔ A; `warunek`
 *   musi wtedy być w `controls`).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const C_CHORY = P.warn;
const C_SZARY = "#d9d7e8";
const BLADE = 0.2;

type Grupa = 0 | 1 | 2 | 3; // 0: A∩B, 1: A∩B′, 2: A′∩B, 3: A′∩B′
const GRUPY_ID = ["a-i-b", "a-bez-b", "b-bez-a", "reszta"] as const;
const wA = (g: Grupa) => g === 0 || g === 1;
const wB = (g: Grupa) => g === 0 || g === 2;

interface Komorka {
  g: Grupa;
  /** położenie w układzie bazowym (jednostki siatki) */
  c: number;
  r: number;
  etykieta?: string;
}

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** Ułamek „m/n”, skrócony, z pierwotnym zapisem, gdy się skraca: „2/6 = 1/3”. */
function ulamek(m: number, n: number): string {
  if (n === 0) return "—";
  if (m === 0) return `0/${n} = 0`;
  if (m === n) return `${n}/${n} = 1`;
  const g = nwd(m, n);
  return g > 1 ? `${m}/${n} = ${m / g}/${n / g}` : `${m}/${n}`;
}
/** Procent: 50%, 96,1%, 0,01%. */
function proc(x: number): string {
  const v = x * 100;
  if (v === 0) return "0%";
  if (Math.abs(v - Math.round(v)) < 1e-9) return `${Math.round(v)}%`;
  return `${liczba(v, v < 1 ? 2 : 1)}%`;
}
/** Liczba osób oczekiwana (9,9) – z jednym miejscem po przecinku, gdy nie jest całkowita. */
const osob = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? liczba(Math.round(v), 0) : liczba(v, 1));

/* ───────────────────────── kostki ───────────────────────── */

interface ZdarzenieKostki {
  kostki: 1 | 2;
  opis: string;
  test: (a: number, b: number) => boolean;
}
const ZDARZENIA: Record<string, ZdarzenieKostki> = {
  szostka: { kostki: 1, opis: "wypadła szóstka", test: (a) => a === 6 },
  parzysta: { kostki: 1, opis: "liczba parzysta", test: (a) => a % 2 === 0 },
  nieparzysta: { kostki: 1, opis: "liczba nieparzysta", test: (a) => a % 2 === 1 },
  "wieksza-4": { kostki: 1, opis: "więcej niż 4 oczka", test: (a) => a > 4 },
  jedynka: { kostki: 1, opis: "wypadła jedynka", test: (a) => a === 1 },
  "suma-8": { kostki: 2, opis: "suma oczek 8", test: (a, b) => a + b === 8 },
  "szostka-min-1": { kostki: 2, opis: "co najmniej jedna szóstka", test: (a, b) => a === 6 || b === 6 },
};

/* ───────────────────────── napisy z kolorowymi kawałkami ───────────────────────── */

interface Kaw {
  t: string;
  fill?: string;
  w?: number;
}
function Linia({ x, y, fs, k, anchor = "start", fill = P.text, w = 500 }: { x: number; y: number; fs: number; k: Kaw[]; anchor?: "start" | "middle" | "end"; fill?: string; w?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={w} fontFamily={FONT} fill={fill} style={{ whiteSpace: "pre" }}>
      {k.map((c, i) => (
        <tspan key={i} fill={c.fill} fontWeight={c.w}>
          {c.t}
        </tspan>
      ))}
    </text>
  );
}
const dl = (k: Kaw[]) => k.reduce((s, c) => s + c.t.length, 0);
/** Rozmiar czcionki, przy którym wiersz zmieści się w szerokości `w` (przybliżenie 0,56 em na znak). */
const fsFit = (k: Kaw[], base: number, w: number, min = 12) => Math.max(min, Math.min(base, w / Math.max(1, dl(k) * 0.56)));

export default function BayesSiatka1000Pacjentow() {
  const scene = useScene();
  const trybRaw = String(useSceneValue<unknown>("tryb", "bayes"));
  const tryb = trybRaw === "tabela" || trybRaw === "kostki" ? trybRaw : "bayes";
  const warunekRaw = String(useSceneValue<unknown>("warunek", "brak"));
  const pokaz = String(useSceneValue<unknown>("pokaz", "A,B"));
  const czestosc = clamp(num(useSceneValue<unknown>("czestosc", 1), 1), 0.1, 100);
  const czulosc = clamp(num(useSceneValue<unknown>("czulosc", 99), 99), 0, 100);
  const swoistosc = clamp(num(useSceneValue<unknown>("swoistosc", 99), 99), 0, 100);
  const nT = Math.round(clamp(num(useSceneValue<unknown>("n", 200), 200), 4, 400));
  const naT = Math.round(num(useSceneValue<unknown>("na", 120), 120));
  const nbT = Math.round(num(useSceneValue<unknown>("nb", 110), 110));
  const abT = Math.round(num(useSceneValue<unknown>("ab", 72), 72));
  const zdA = String(useSceneValue<unknown>("zdarzenieA", "szostka"));
  const zdB = String(useSceneValue<unknown>("zdarzenieB", "parzysta"));
  const nazwaARaw = useSceneValue<unknown>("nazwaA", null);
  const nazwaBRaw = useSceneValue<unknown>("nazwaB", null);
  const opisARaw = useSceneValue<unknown>("opisA", null);
  const opisBRaw = useSceneValue<unknown>("opisB", null);
  const niezaleznosc = bool(useSceneValue<unknown>("niezaleznosc", false), false);
  const wzor = bool(useSceneValue<unknown>("wzor", true), true);
  const powieksz = bool(useSceneValue<unknown>("powieksz", tryb === "bayes"), tryb === "bayes");
  const przycisk = bool(useSceneValue<unknown>("przycisk", true), true);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 400 : 440;
  const W = viewWidth(size, VH, 330, 980);
  const wide = W >= 640;

  const pokA = pokaz.includes("A");
  const pokB = pokaz.includes("B");
  const warunek = ["B", "A", "nieA", "nieB"].includes(warunekRaw) ? warunekRaw : "brak";

  /* ── model: komórki i liczności ── */
  const komorki: Komorka[] = [];
  let cols = 40;
  let rows = 25;
  let bloki = true;
  let nazwaA = "C";
  let nazwaB = "+";
  let opisA = "chory";
  let opisB = "wynik +";
  const liczn = [0, 0, 0, 0];
  /** liczności oczekiwane (tryb bayes – mogą być ułamkowe) */
  let oczek = [0, 0, 0, 0];
  let N = 1000;
  let jednaKostka = false;

  if (tryb === "bayes") {
    const p = czestosc / 100;
    const s = czulosc / 100;
    const q = swoistosc / 100;
    oczek = [N * p * s, N * p * (1 - s), N * (1 - p) * (1 - q), N * (1 - p) * q];
    const chorzy = Math.round(N * p);
    const tp = Math.min(chorzy, Math.round(oczek[0]!));
    const fp = Math.min(N - chorzy, Math.round(oczek[2]!));
    liczn[0] = tp;
    liczn[1] = chorzy - tp;
    liczn[2] = fp;
    liczn[3] = N - chorzy - fp;
  } else if (tryb === "tabela") {
    N = nT;
    const na = clamp(naT, 0, N);
    const nb = clamp(nbT, 0, N);
    const ab = clamp(abT, Math.max(0, na + nb - N), Math.min(na, nb));
    liczn[0] = ab;
    liczn[1] = na - ab;
    liczn[2] = nb - ab;
    liczn[3] = N - na - nb + ab;
    oczek = [...liczn];
    cols = N <= 120 ? 12 : 20;
    rows = Math.ceil(N / cols);
    nazwaA = "S";
    nazwaB = "W";
    opisA = "uprawia sport";
    opisB = "śpi ≥ 7 h";
  } else {
    const eA = ZDARZENIA[zdA] ?? ZDARZENIA.szostka!;
    const eB0 = ZDARZENIA[zdB];
    const eB = eB0 && eB0.kostki === eA.kostki ? eB0 : eA.kostki === 1 ? ZDARZENIA.parzysta! : ZDARZENIA["szostka-min-1"]!;
    jednaKostka = eA.kostki === 1;
    nazwaA = "A";
    nazwaB = "B";
    opisA = eA.opis;
    opisB = eB.opis;
    bloki = false;
    if (jednaKostka) {
      N = 6;
      cols = 6;
      rows = 1;
      for (let a = 1; a <= 6; a++) {
        const g = ((eA.test(a, 0) ? 0 : 2) + (eB.test(a, 0) ? 0 : 1)) as Grupa;
        komorki.push({ g, c: a - 1, r: 0, etykieta: String(a) });
      }
    } else {
      N = 36;
      cols = 6;
      rows = 6;
      for (let a = 1; a <= 6; a++)
        for (let b = 1; b <= 6; b++) {
          const g = ((eA.test(a, b) ? 0 : 2) + (eB.test(a, b) ? 0 : 1)) as Grupa;
          komorki.push({ g, c: b - 1, r: a - 1, etykieta: `${a},${b}` });
        }
    }
    for (const k of komorki) liczn[k.g] = (liczn[k.g] ?? 0) + 1;
    oczek = [...liczn];
  }
  if (typeof nazwaARaw === "string" && nazwaARaw) nazwaA = nazwaARaw;
  if (typeof nazwaBRaw === "string" && nazwaBRaw) nazwaB = nazwaBRaw;
  if (typeof opisARaw === "string" && opisARaw) opisA = opisARaw;
  if (typeof opisBRaw === "string" && opisBRaw) opisB = opisBRaw;

  if (tryb !== "kostki") {
    let i = 0;
    ([0, 1, 2, 3] as Grupa[]).forEach((g) => {
      for (let j = 0; j < liczn[g]!; j++, i++) komorki.push({ g, c: i % cols, r: Math.floor(i / cols) });
    });
  }

  /** która grupa należy do „świata” warunku */
  const wSwiecie = (g: Grupa) =>
    warunek === "B" ? wB(g) : warunek === "nieB" ? !wB(g) : warunek === "A" ? wA(g) : warunek === "nieA" ? !wA(g) : true;
  const aktywny = warunek !== "brak";

  /* ── płynne przejście: f – wygaszanie spoza świata, t – zjazd do powiększonej siatki ── */
  const tw = useTween([aktywny ? 1 : 0, aktywny && powieksz ? 1 : 0, pokB ? 1 : 0, pokA ? 1 : 0], 6, scene.motion > 0);
  const f = tw[0]!;
  const t = tw[1]!;
  const bOdkr = tw[2]!;
  const aOdkr = tw[3]!;

  /* ── liczby do panelu ── */
  const kolorA = tryb === "bayes" ? C_CHORY : P.accent;
  const zA = oczek[0]! + oczek[1]!;
  const zB = oczek[0]! + oczek[2]!;
  const nA = N - zA;
  const nB = N - zB;
  const pA = zA / N;
  const pB = zB / N;
  const pAB = oczek[0]! / N;
  const calkowite = tryb !== "bayes";
  const frac = (mm: number, nn: number) => (calkowite ? ulamek(Math.round(mm), Math.round(nn)) : `${osob(mm)}/${osob(nn)}`);
  const lA = nazwaA;
  const lB = nazwaB;
  const negA = `${lA}′`;
  const negB = tryb === "bayes" ? "−" : `${lB}′`;

  let wynikK: Kaw[] = [];
  let pWarunkowe = pA;
  let pOdniesienia = pA;
  if (warunek === "B") {
    pWarunkowe = oczek[0]! / zB;
    wynikK = [{ t: "P(" }, { t: lA, fill: kolorA }, { t: ` | ${lB}) = ${frac(oczek[0]!, zB)}` }];
  } else if (warunek === "nieB") {
    pWarunkowe = oczek[1]! / nB;
    wynikK = [{ t: "P(" }, { t: lA, fill: kolorA }, { t: ` | ${negB}) = ${frac(oczek[1]!, nB)}` }];
  } else if (warunek === "A") {
    pWarunkowe = oczek[0]! / zA;
    pOdniesienia = pB;
    wynikK = [{ t: `P(${lB} | ` }, { t: lA, fill: kolorA }, { t: `) = ${frac(oczek[0]!, zA)}` }];
  } else if (warunek === "nieA") {
    pWarunkowe = oczek[2]! / nA;
    pOdniesienia = pB;
    wynikK = [{ t: `P(${lB} | ${negA}) = ${frac(oczek[2]!, nA)}` }];
  } else if (pokA) {
    wynikK = [{ t: "P(" }, { t: lA, fill: kolorA }, { t: `) = ${frac(zA, N)}` }];
  } else wynikK = [{ t: `Ω: ${N} ${tryb === "kostki" ? (jednaKostka ? "wyników" : "par wyników") : "osób"}` }];
  const pokazProc = !(tryb === "kostki" && !aktywny && !pokA);
  const wynikP = aktywny ? pWarunkowe : pA;
  const wynikPelny: Kaw[] = pokazProc ? [...wynikK, { t: ` ${Math.abs(wynikP * 1000 - Math.round(wynikP * 1000)) < 1e-6 ? "=" : "≈"} ${proc(wynikP)}`, w: 700 }] : wynikK;

  /* wiersze panelu: każdy wiersz to kilka odcinków (próbka koloru + tekst); na wąskim ekranie łączymy je w jeden wiersz */
  interface Odc {
    k: Kaw[];
    swatch?: string;
    part?: string;
  }
  interface Wiersz {
    segs: Odc[];
    fs: number;
    w?: number;
    fill?: string;
    part?: string;
  }
  const wiersze: Wiersz[] = [];
  const fsB = wide ? 16 : 14;
  const fsM = wide ? 15 : 13;
  const proste = (k: Kaw[], fs: number, part?: string, fill?: string, w?: number): Wiersz => ({ segs: [{ k }], fs, part, fill, w });
  /** dwa odcinki z próbkami: na szerokim ekranie w dwóch wierszach, na wąskim obok siebie */
  const para = (o1: Odc, o2: Odc | null) => {
    if (!o2) wiersze.push({ segs: [o1], fs: fsB });
    else if (wide) wiersze.push({ segs: [o1], fs: fsB }, { segs: [o2], fs: fsB });
    else wiersze.push({ segs: [o1, o2], fs: fsB });
  };
  if (tryb === "bayes") {
    if (wide || !pokB) wiersze.push(proste([{ t: `${N} osób · chorych: ${osob(zA)} (${proc(pA)})` }], fsB, "liczby", P.muted));
    if (pokB) {
      const ok = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? "" : ` ≈ ${Math.round(v)}`);
      const kr = !wide;
      if (warunek === "A" || warunek === "nieA") {
        const g = warunek === "A" ? 0 : 2;
        const ile = warunek === "A" ? zA : nA;
        para({ k: [{ t: `${warunek === "A" ? "chorzy" : "zdrowi"} z wynikiem +: ${osob(oczek[g]!)}${ok(oczek[g]!)} z ${osob(ile)}` }], swatch: g === 0 ? C_CHORY : C_SZARY, part: GRUPY_ID[g] }, null);
      } else
        para(
          { k: [{ t: `${kr ? "chorzy +" : "chorzy z wynikiem +"}: ${osob(oczek[0]!)}${ok(oczek[0]!)}` }], swatch: C_CHORY, part: "a-i-b" },
          { k: [{ t: `${kr ? "zdrowi +" : "zdrowi z wynikiem +"}: ${osob(oczek[2]!)}${ok(oczek[2]!)}` }], swatch: C_SZARY, part: "b-bez-a" },
        );
    }
  } else if (tryb === "tabela") {
    wiersze.push({ segs: [{ k: [{ t: `${N} osób · ` }, { t: `${lA}: ${zA}`, fill: kolorA }, { t: ` · ${lB}: ${zB}` }] }], fs: fsB, fill: P.muted, part: "liczby" });
    wiersze.push(proste([{ t: `${lA} – ${opisA}, ${lB} – ${opisB}` }], fsM, undefined, P.muted));
    para({ k: [{ t: `${lA} i ${lB}: ${oczek[0]}` }], swatch: kolorA, part: "a-i-b" }, { k: [{ t: `${negA} i ${lB}: ${oczek[2]}` }], swatch: C_SZARY, part: "b-bez-a" });
  } else {
    if (wide) wiersze.push(proste([{ t: `Ω: ${N} ${jednaKostka ? "wyników" : "par"} jednakowo prawdopodobnych` }], fsB, "liczby", P.muted));
    if (pokA) wiersze.push({ segs: [{ k: [{ t: `${lA}: `, fill: kolorA, w: 700 }, { t: `${opisA} (${zA})` }], swatch: kolorA, part: "a-i-b" }], fs: fsB });
    if (pokB) wiersze.push({ segs: [{ k: [{ t: `${lB}: `, w: 700 }, { t: `${opisB} (${zB})` }], swatch: C_SZARY, part: "b-bez-a" }], fs: fsB });
  }
  // główny wynik
  wiersze.push(proste(wynikPelny, wide ? 21 : 18, "wynik", undefined, 600));
  // wzór Bayesa na liczbach albo zmiana szansy po wyniku +
  if (tryb === "bayes" && warunek === "B" && wzor) {
    const pp = czestosc / 100;
    const s = czulosc / 100;
    const q = swoistosc / 100;
    const d = (v: number) => liczba(v, 4);
    wiersze.push(proste([{ t: `= ${d(pp * s)} / (${d(pp * s)} + ${d((1 - pp) * (1 - q))})` }], fsM, undefined, P.muted));
  } else if (tryb === "bayes" && warunek === "brak" && pokB) {
    const s = czulosc / 100;
    const q = swoistosc / 100;
    const post = (pA * s) / (pA * s + (1 - pA) * (1 - q));
    wiersze.push(proste([{ t: `przed testem ${proc(pA)} → po wyniku + ${proc(post)}` }], fsM, undefined, P.muted));
  }
  // niezależność: porównanie z prawdopodobieństwem bez warunku albo test iloczynu
  if (niezaleznosc && (aktywny || tryb === "tabela")) {
    const lit = warunek === "A" || warunek === "nieA" ? lB : lA;
    const pZ = aktywny ? pWarunkowe : pA;
    const eps = 1e-9;
    const rel = Math.abs(pZ - pOdniesienia) < eps ? "=" : pZ > pOdniesienia ? ">" : "<";
    const werdykt = rel === "=" ? "nic nie zmienia → niezależne" : rel === ">" ? "sprzyja → zależność dodatnia" : "utrudnia → zależność ujemna";
    if (aktywny) {
      const odn = tryb === "kostki" ? ulamek(Math.round(lit === lA ? zA : zB), N).split(" = ").pop() : proc(pOdniesienia);
      wiersze.push({ segs: [{ k: [{ t: `${rel} P(${lit}) = ${odn}` }, { t: ` – warunek ${werdykt}`, fill: P.muted }] }], fs: fsM, part: "niezaleznosc" });
    } else {
      const ilo = pA * pB;
      const r2 = Math.abs(pAB - ilo) < eps ? "=" : pAB > ilo ? ">" : "<";
      const w2 = r2 === "=" ? "niezależne" : r2 === ">" ? "zależność dodatnia" : "zależność ujemna";
      wiersze.push({
        segs: [{ k: [{ t: `P(${lA}∩${lB}) = ${liczba(pAB, 4)} ${r2} ${liczba(pA, 4)} · ${liczba(pB, 4)}` }, { t: ` – ${w2}`, fill: P.muted }] }],
        fs: fsM,
        part: "niezaleznosc",
      });
    }
  }

  /* ── układ ── */
  const panelH = wide ? 0 : tryb === "bayes" ? 132 : tryb === "tabela" ? 166 : 150;
  const reg = wide ? { x: 12, y: 14, w: W * 0.56 - 18, h: VH - 28 } : { x: 8, y: 10, w: W - 16, h: VH - panelH - 18 };
  // nagłówki tabelki kostek zajmują pas po lewej i u góry
  const hdr = tryb === "kostki" && !jednaKostka ? 22 : 0;
  const gapsX = bloki ? Math.floor((cols - 1) / 10) : 0;
  const gapsY = bloki ? Math.floor((rows - 1) / 5) : 0;
  const GAP = 0.6;
  const pitchMax = tryb === "kostki" ? (jednaKostka ? 62 : 46) : 30;
  const pitch = Math.min(pitchMax, (reg.w - hdr) / (cols + gapsX * GAP), (reg.h - hdr) / (rows + gapsY * GAP));
  const gridW = pitch * (cols + gapsX * GAP);
  const gridH = pitch * (rows + gapsY * GAP);
  const gx0 = reg.x + hdr + (reg.w - hdr - gridW) / 2;
  const gy0 = reg.y + hdr + (reg.h - hdr - gridH) / 2;
  const cell = pitch * (tryb === "kostki" ? 0.88 : pitch < 9 ? 0.8 : 0.84);
  const baza = (k: Komorka) => ({
    x: gx0 + pitch * (k.c + (bloki ? Math.floor(k.c / 10) * GAP : 0)),
    y: gy0 + pitch * (k.r + (bloki ? Math.floor(k.r / 5) * GAP : 0)),
    s: cell,
  });

  // powiększona siatka: kratki ze „świata” warunku w dwóch blokach obok siebie (każda grupa osobno, ta sama wielkość kratki)
  const swiat = komorki.filter((k) => wSwiecie(k.g));
  const grupySwiata = ([0, 1, 2, 3] as Grupa[]).filter((g) => wSwiecie(g));
  const ileW = grupySwiata.map((g) => swiat.filter((k) => k.g === g).length);
  const etykH = 44;
  const odstep = 26;
  let best = { R: 1, s: 0 };
  const maxIle = Math.max(1, ...ileW);
  for (let R = 1; R <= maxIle; R++) {
    const cs = ileW.map((m) => Math.max(1, Math.ceil(m / R)));
    const s = Math.min(34, (reg.w - odstep) / cs.reduce((x, y) => x + y, 0), (reg.h - etykH) / R);
    if (s > best.s + 1e-9) best = { R, s };
  }
  const ps = best.s;
  const kolW = ileW.map((m) => Math.max(1, Math.ceil(m / best.R)));
  const wysW = ileW.map((m, i) => Math.ceil(m / kolW[i]!));
  const calaW = ps * kolW.reduce((x, y) => x + y, 0) + odstep;
  const px0 = reg.x + (reg.w - calaW) / 2;
  const blokX = [px0, px0 + ps * kolW[0]! + odstep];
  const pH = ps * Math.max(...wysW);
  const py0 = reg.y + etykH + (reg.h - etykH - pH) / 2;
  const indeksSwiata = new Map<Komorka, { b: number; i: number }>();
  grupySwiata.forEach((g, b) => {
    let i = 0;
    for (const k of swiat) if (k.g === g) indeksSwiata.set(k, { b, i: i++ });
  });
  const pozycja = (k: Komorka) => {
    const b = baza(k);
    const q = indeksSwiata.get(k);
    if (q === undefined || t <= 0) return b;
    const c = kolW[q.b]!;
    const d = { x: blokX[q.b]! + ps * (q.i % c), y: py0 + ps * Math.floor(q.i / c), s: ps * 0.86 };
    return { x: b.x + (d.x - b.x) * t, y: b.y + (d.y - b.y) * t, s: b.s + (d.s - b.s) * t };
  };

  /* ── rysunek: jedna ścieżka na grupę ── */
  const sciezki = ["", "", "", ""];
  const zaokr = (v: number) => v.toFixed(1);
  for (const k of komorki) {
    const p = pozycja(k);
    sciezki[k.g] += `M${zaokr(p.x)} ${zaokr(p.y)}h${zaokr(p.s)}v${zaokr(p.s)}h${zaokr(-p.s)}z`;
  }
  const kolorGrupy = (g: Grupa) => {
    if (!wA(g) || aOdkr < 0.5) return C_SZARY;
    return kolorA;
  };
  const krycieGrupy = (g: Grupa) => {
    const pel = wB(g) ? 1 : 1 - (1 - BLADE) * bOdkr;
    const poza = !wSwiecie(g) ? (powieksz ? 1 - f : 1 - 0.88 * f) : 1;
    return pel * poza;
  };
  // A na wpół odkryte: łagodne przejście koloru przez krycie warstwy barwnej
  const warstwaA = (g: Grupa) => wA(g) && aOdkr > 0 && aOdkr < 1;

  /* ── przycisk w scenie ── */
  const celPrzycisku = tryb === "tabela" ? "A" : "B";
  const etykietaPrzycisku =
    warunek !== "brak"
      ? tryb === "bayes"
        ? "Pokaż wszystkich"
        : "Pokaż całą przestrzeń Ω"
      : tryb === "bayes"
        ? "Pokaż tylko wyniki +"
        : tryb === "tabela"
          ? `Tylko grupa ${lA}`
          : `Wiemy, że zaszło ${lB}`;
  const zPrzyciskiem = przycisk && (tryb !== "bayes" || pokB) && (tryb !== "kostki" || pokB);

  /* ── panel: położenie ── */
  const lineH = (fs: number) => fs * 1.55;
  const panelX = wide ? W * 0.58 : 12;
  const panelW = wide ? W * 0.42 - 16 : W - 24;
  const sumaH = wiersze.reduce((s, w) => s + lineH(w.fs), 0) + (zPrzyciskiem ? 54 : 0);
  let py = wide ? Math.max(20, VH / 2 - sumaH / 2) : VH - panelH + 6;
  const panel: ReactNode[] = [];
  const SW = 20; // próbka koloru + odstęp
  const GAPX = 18;
  let pierwszyWynik = true;
  wiersze.forEach((wr, i) => {
    const szerOdc = (o: Odc, fs: number) => (o.swatch ? SW : 0) + dl(o.k) * fs * 0.56;
    const szerWiersza = (fs: number) => wr.segs.reduce((s, o) => s + szerOdc(o, fs), 0) + GAPX * (wr.segs.length - 1);
    const fs = Math.max(12, Math.min(wr.fs, (wr.fs * panelW) / Math.max(1, szerWiersza(wr.fs))));
    const y = py + fs * 0.95;
    let x = panelX;
    const odc = wr.segs.map((o, j) => {
      const x0 = x;
      x += szerOdc(o, fs) + GAPX;
      const tresc = (
        <g key={j}>
          {o.swatch && <rect x={x0} y={y - fs * 0.78} width={fs * 0.85} height={fs * 0.85} rx={2} fill={o.swatch} />}
          <Linia x={x0 + (o.swatch ? SW : 0)} y={y} fs={fs} k={o.k} fill={wr.fill ?? P.text} w={wr.w ?? 500} />
        </g>
      );
      // odcinki z próbką odpowiadają grupom kratek – podświetlają się razem z nimi (bez drugiego znacznika)
      return o.part ? (
        <SvgPart key={j} id={o.part}>
          {tresc}
        </SvgPart>
      ) : (
        tresc
      );
    });
    const kotwica = wr.part && (wr.part !== "wynik" || pierwszyWynik);
    if (wr.part === "wynik") pierwszyWynik = false;
    panel.push(
      wr.part ? (
        <SvgPart key={i} id={wr.part} anchor={kotwica ? [Math.min(W - 20, x + 6), y - fs * 0.35] : undefined}>
          {odc}
        </SvgPart>
      ) : (
        <g key={i}>{odc}</g>
      ),
    );
    py += lineH(wr.fs);
  });
  const bw = Math.min(panelW, 260);
  const bx = wide ? panelX : W / 2 - bw / 2;
  const by = wide ? py + 10 : VH - 46;

  /* ── podpisy powiększonej siatki: nad każdym blokiem liczba kratek ── */
  const podpisy: ReactNode[] = [];
  if (powieksz && t > 0.6) {
    const nazwaGrupy = (g: Grupa) =>
      tryb === "bayes"
        ? `${wA(g) ? "chorzy" : "zdrowi"} z wynikiem ${wB(g) ? "+" : "−"}`
        : `${wA(g) ? lA : negA} i ${wB(g) ? lB : negB}`;
    const op = (t - 0.6) / 0.4;
    const naglowek =
      warunek === "B"
        ? tryb === "bayes" ? "świat wyników dodatnich" : `świat ${lB}`
        : warunek === "nieB"
          ? tryb === "bayes" ? "świat wyników ujemnych" : `świat ${negB}`
          : warunek === "A"
            ? tryb === "bayes" ? "świat chorych" : `świat ${lA}`
            : tryb === "bayes" ? "świat zdrowych" : `świat ${negA}`;
    podpisy.push(
      <text key="pp" x={reg.x + reg.w / 2} y={py0 - 26} textAnchor="middle" fontSize={wide ? 15 : 13} fill={P.muted} fontFamily={FONT} opacity={op}>
        {`${naglowek} (w siatce, po zaokrągleniu)`}
      </text>,
    );
    grupySwiata.forEach((g, b) => {
      // lewy podpis od lewej krawędzi bloku, prawy – do prawej krawędzi drugiego bloku (krótkie nazwy, bez nachodzenia)
      const lewy = b === 0;
      const x = lewy ? blokX[0]! : blokX[1]! + ps * kolW[1]!;
      const krotko = tryb === "bayes" ? `${wA(g) ? "chorzy" : "zdrowi"} ${wB(g) ? "+" : "−"}` : nazwaGrupy(g);
      podpisy.push(
        <text key={`pb${b}`} x={x} y={py0 - 8} textAnchor={lewy ? "start" : "end"} fontSize={wide ? 15 : 14} fontWeight={700} fill={wA(g) ? kolorA : C_SZARY} fontFamily={FONT} opacity={op}>
          {`${krotko}: ${ileW[b]}`}
        </text>,
      );
    });
  }

  /* ── etykiety kratek (kostki) i nagłówki tabelki ── */
  const etykiety: ReactNode[] = [];
  if (tryb === "kostki") {
    for (const k of komorki) {
      if (!k.etykieta) continue;
      const p = pozycja(k);
      const pel = wB(k.g) ? 1 : 1 - (1 - BLADE) * bOdkr;
      const poza = !wSwiecie(k.g) ? 1 - 0.85 * f : 1;
      const jasna = pel * poza > 0.6;
      etykiety.push(
        <text
          key={k.etykieta}
          x={p.x + p.s / 2}
          y={p.y + p.s / 2}
          dy="0.35em"
          textAnchor="middle"
          fontSize={jednaKostka ? Math.min(26, p.s * 0.5) : Math.min(14, p.s * 0.36)}
          fontWeight={700}
          fontFamily={FONT}
          fill={jasna ? "#17152e" : P.muted}
          fillOpacity={jasna ? 1 : 0.35 + 0.65 * poza}
          pointerEvents="none"
        >
          {k.etykieta}
        </text>,
      );
    }
    if (!jednaKostka) {
      for (let i = 0; i < 6; i++) {
        etykiety.push(
          <text key={`r${i}`} x={gx0 - 9} y={gy0 + pitch * (i + 0.44)} dy="0.35em" textAnchor="end" fontSize={13} fill={P.muted} fontFamily={FONT}>
            {i + 1}
          </text>,
          <text key={`c${i}`} x={gx0 + pitch * (i + 0.44)} y={gy0 - 9} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
            {i + 1}
          </text>,
        );
      }
    }
  }

  const opisSceny =
    tryb === "bayes"
      ? `Siatka ${N} osób: chorzy ${proc(pA)}, czułość ${proc(czulosc / 100)}, swoistość ${proc(swoistosc / 100)}`
      : tryb === "tabela"
        ? `Tabela ${N} osób: ${lA} ${zA}, ${lB} ${zB}, ${lA} i ${lB} ${oczek[0]}`
        : `Rzut ${jednaKostka ? "kostką" : "dwiema kostkami"}: ${lA} – ${opisA}, ${lB} – ${opisB}`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${VH}`} role="img" aria-label={opisSceny}>
      {([3, 1, 2, 0] as Grupa[]).map((g) => {
        const anchorK = komorki.find((k) => k.g === g);
        const ap = anchorK ? pozycja(anchorK) : null;
        return (
          <SvgPart key={g} id={GRUPY_ID[g]} anchor={ap ? [ap.x + ap.s / 2, ap.y + ap.s / 2] : undefined}>
            <path d={sciezki[g] || "M0 0"} fill={kolorGrupy(g)} fillOpacity={krycieGrupy(g)} />
            {warstwaA(g) && <path d={sciezki[g]} fill={kolorA} fillOpacity={krycieGrupy(g) * aOdkr} />}
          </SvgPart>
        );
      })}
      <g pointerEvents="none">{etykiety}</g>
      <g pointerEvents="none">{podpisy}</g>
      {panel}
      {zPrzyciskiem && (
        <SvgPart id="przycisk" anchor={[bx + bw + 18, by + 20]}>
          <g
            role="button"
            aria-label={etykietaPrzycisku}
            tabIndex={0}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              scene.setValue("warunek", warunek === "brak" ? celPrzycisku : "brak");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                scene.setValue("warunek", warunek === "brak" ? celPrzycisku : "brak");
              }
            }}
          >
            <rect x={bx} y={by} width={bw} height={40} rx={20} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeOpacity={0.75} strokeWidth={1.6} />
            <text x={bx + bw / 2} y={by + 20} dy="0.35em" textAnchor="middle" fontSize={15} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none">
              {etykietaPrzycisku}
            </text>
          </g>
        </SvgPart>
      )}
    </SvgStage>
  );
}
