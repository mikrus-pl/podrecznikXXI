/**
 * Nocne niebo nad Polską (SVG, bez three.js): Gwiazda Polarna i obracające się niebo, gwiazdozbiory pór roku,
 * adaptacja wzroku do ciemności, zanieczyszczenie światłem i planeta wędrująca na tle gwiazd.
 *
 * Model: prawdziwe położenia (rektascensja, deklinacja, jasność) ok. 120 jasnych gwiazd, szerokość geograficzna 52° N,
 * długość 19° E. Czas gwiazdowy liczony dla 15. dnia miesiąca o 22:00 (zima: styczeń, wiosna: kwiecień, lato: sierpień,
 * jesień: październik). Niebo rzutowane stereograficznie (jak w programach planetarium: okręgi zostają okręgami, więc
 * gwiazdy krążą wokół Polarnej po okręgach). Obrót: 15° na godzinę, od 22:00 do 4:00 (przycisk w scenie, z pauzą).
 * Słabe gwiazdy tła (jasność 3,6–6,5) są rozmieszczone losowo, ale powtarzalnie – jest ich na rysunku ok. 5 razy mniej
 * niż naprawdę. Liczba „widać ok. N gwiazd” jest liczona z rzeczywistego rozkładu jasności gwiazd na całym niebie.
 * Adaptacja: najsłabsza widoczna gwiazda zależy od minut w ciemności (źrenica – sekundy, czopki – kilka minut,
 * pręciki – 20–30 minut) i od łuny nad miastem; widać gwiazdy jaśniejsze niż mniejsza z tych dwóch granic.
 * Planeta: Mars przesuwa się wzdłuż ekliptyki o ok. 3,6° na tydzień (uproszczone, bez ruchu wstecznego).
 *
 * Tryby (`tryb`): "kompas" (przycisk „obracaj niebo”), "wzrok" (przyciski czekaj / telefon / latarka i odczyty
 *   adaptacji), "planeta" (mapa okolic Lwa z planetą; przycisk „migotanie” – gwiazdy migoczą, planeta świeci równo).
 * Widoki (`widok`): "polnoc" (na północ: Polarna, Wielki Wóz, Mała Niedźwiedzica, Kasjopeja), "poludnie" (na południe:
 *   gwiazdozbiory pory roku), "planeta" (mapa nieba okolic Lwa, bez horyzontu).
 *
 * Elementy (id → YAML `parts`): "gwiazda-polarna", "wysokosc", "wielki-woz", "wskazowka", "kasjopeja",
 *   "mala-niedzwiedzica", "orion", "syriusz", "trojkat-letni", "lew", "pegaz", "droga-mleczna", "latarnia", "oko",
 *   "planeta", "dziennik".
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("kompas" | "wzrok" | "planeta"), domyślnie "kompas"
 *   widok ("polnoc" | "poludnie" | "planeta"), domyślnie "polnoc"
 *   pora ("zima" | "wiosna" | "lato" | "jesien"), domyślnie "zima"
 *   pomoc (bool) – linie prowadzące: Wielki Wóz → Polarna → Kasjopeja, Pas Oriona → Syriusz; domyślnie false
 *   slady (bool) – ślady gwiazd po obrocie nieba; domyślnie true
 *   nazwy (bool) – linie i nazwy gwiazdozbiorów; domyślnie true
 *   luna – zanieczyszczenie światłem 0–100 (0 = ciemna wieś, 100 = centrum dużego miasta); domyślnie 0
 *   godzina – ile godzin po 22:00 na początku kroku (0–6); obrot (bool) – krok sam obraca niebo
 *   minuty – minuty w ciemności na początku kroku (0–30; domyślnie 0 w trybie „wzrok”, 30 w pozostałych);
 *   czekaj (bool) – krok sam odlicza czas w ciemności
 *   tydzien – tydzień obserwacji planety 0–8; migotanie (bool) – krok sam włącza migotanie
 * W trybie „Odkrywaj” kliknięcie gwiazdozbioru spoza bieżącego widoku przełącza widok i porę roku.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, useElementSize, viewWidth } from "./svg-wspolne";

const H = 400;
const GRUNT = 66; // wysokość ziemi pod środkiem horyzontu
const D2R = Math.PI / 180;
const LAT = 52 * D2R;
const NOC_H = 6; // obrót od 22:00 do 4:00
const NOC_S = 10; // tyle sekund trwa obrót w scenie
const CIEMNOSC_MIN = 30;
const CIEMNOSC_S = 12;
const MIGOTANIE_S = 8;
const TYGODNIE = 8;

type Pora = "zima" | "wiosna" | "lato" | "jesien";
type Widok = "polnoc" | "poludnie" | "planeta";
type Tryb = "kompas" | "wzrok" | "planeta";

/** Czas gwiazdowy [h] 15. dnia miesiąca o 22:00 czasu urzędowego, 19° E. */
const PORY: Record<Pora, { lst: number; data: string }> = {
  zima: { lst: 5.94, data: "15 stycznia" },
  wiosna: { lst: 10.85, data: "15 kwietnia" },
  lato: { lst: 18.87, data: "15 sierpnia" },
  jesien: { lst: 22.87, data: "15 października" },
};

/* ───────────────────────── katalog gwiazd (J2000) ───────────────────────── */

interface Gwiazda {
  k: string;
  ra: number; // h
  dec: number; // °
  m: number; // jasność (wielkość gwiazdowa)
  c?: string;
}

const BIALA = "#f4f3ff";
const g = (k: string, ra: number, dec: number, m: number, c?: string): Gwiazda => ({ k, ra, dec, m, c });

const KATALOG: Gwiazda[] = [
  // Wielka Niedźwiedzica (Wielki Wóz)
  g("dubhe", 11.0621, 61.751, 1.79, "#ffe6c4"),
  g("merak", 11.0307, 56.382, 2.37),
  g("phecda", 11.8972, 53.695, 2.44),
  g("megrez", 12.2571, 57.033, 3.31),
  g("alioth", 12.9005, 55.96, 1.77),
  g("mizar", 13.3988, 54.925, 2.27),
  g("alkaid", 13.7923, 49.313, 1.86),
  // Mała Niedźwiedzica
  g("polaris", 2.5303, 89.264, 1.98, "#fff4dc"),
  g("yildun", 17.5369, 86.586, 4.35),
  g("epsumi", 16.7662, 82.037, 4.21),
  g("zetumi", 15.7343, 77.795, 4.32),
  g("etaumi", 16.2918, 75.755, 4.95),
  g("pherkad", 15.3455, 71.834, 3.0),
  g("kochab", 14.8451, 74.156, 2.08, "#ffd9b0"),
  // Kasjopeja
  g("caph", 0.1529, 59.15, 2.27),
  g("schedar", 0.6751, 56.537, 2.24, "#ffe0bd"),
  g("navi", 0.9451, 60.717, 2.47),
  g("ruchbah", 1.4302, 60.235, 2.68),
  g("segin", 1.9066, 63.67, 3.37),
  // Orion i Syriusz
  g("betelgeuse", 5.9195, 7.407, 0.42, "#ffb38a"),
  g("rigel", 5.2423, -8.202, 0.13, "#cfe0ff"),
  g("bellatrix", 5.4189, 6.35, 1.64, "#dde7ff"),
  g("saiph", 5.7959, -9.67, 2.06, "#dde7ff"),
  g("mintaka", 5.5334, -0.299, 2.23),
  g("alnilam", 5.6036, -1.202, 1.69),
  g("alnitak", 5.6793, -1.943, 1.77),
  g("meissa", 5.5856, 9.934, 3.39),
  g("sirius", 6.7525, -16.716, -1.46, "#e6efff"),
  // Trójkąt Letni: Lutnia, Łabędź, Orzeł
  g("vega", 18.6156, 38.784, 0.03, "#e3ecff"),
  g("deneb", 20.6905, 45.28, 1.25),
  g("altair", 19.8464, 8.868, 0.77),
  g("sadr", 20.3705, 40.257, 2.23),
  g("albireo", 19.512, 27.96, 3.08, "#ffe2b8"),
  g("gienahcyg", 20.7702, 33.97, 2.48),
  g("deltacyg", 19.7496, 45.131, 2.87),
  g("tarazed", 19.771, 10.613, 2.72, "#ffe0bd"),
  g("alshain", 19.9219, 6.407, 3.71),
  g("sheliak", 18.8347, 33.363, 3.52),
  g("sulafat", 18.9824, 32.69, 3.25),
  g("zetalyr", 18.7461, 37.605, 4.34),
  g("deltalyr", 18.9084, 36.899, 4.3),
  // Lew
  g("regulus", 10.1395, 11.967, 1.35, "#e3ecff"),
  g("etaleo", 10.1222, 16.763, 3.48),
  g("algieba", 10.3329, 19.842, 2.08, "#ffe0bd"),
  g("adhafera", 10.2782, 23.417, 3.43),
  g("rasalas", 9.8794, 26.007, 3.88),
  g("epsleo", 9.7641, 23.774, 2.98),
  g("zosma", 11.2351, 20.524, 2.56),
  g("chertan", 11.2373, 15.43, 3.33),
  g("denebola", 11.8177, 14.572, 2.13),
  // Pegaz i Andromeda
  g("markab", 23.0794, 15.205, 2.48),
  g("scheat", 23.0629, 28.083, 2.42, "#ffd0a8"),
  g("algenib", 0.2206, 15.184, 2.83),
  g("alpheratz", 0.1398, 29.091, 2.06),
  g("deltaand", 0.6555, 30.861, 3.27),
  g("mirach", 1.1622, 35.621, 2.05, "#ffd2ad"),
  g("almach", 2.065, 42.33, 2.1),
  // inne jasne gwiazdy (tło, bez podpisów)
  g("capella", 5.2782, 45.998, 0.08, "#fff1c8"),
  g("arcturus", 14.261, 19.182, -0.05, "#ffd29a"),
  g("spica", 13.4199, -11.161, 0.97, "#dbe6ff"),
  g("antares", 16.4901, -26.432, 1.06, "#ff9f80"),
  g("aldebaran", 4.5987, 16.509, 0.86, "#ffc58f"),
  g("pollux", 7.7553, 28.026, 1.14, "#ffe0b0"),
  g("castor", 7.5767, 31.888, 1.58),
  g("procyon", 7.655, 5.225, 0.34, "#fff6e6"),
  g("fomalhaut", 22.9608, -29.622, 1.16),
  g("hamal", 2.1196, 23.463, 2.0, "#ffd9b0"),
  g("sheratan", 1.9107, 20.808, 2.64),
  g("mirfak", 3.4054, 49.861, 1.79, "#fff1d6"),
  g("algol", 3.1361, 40.956, 2.12),
  g("alcyone", 3.7914, 24.105, 2.87),
  g("menkar", 3.038, 4.09, 2.54, "#ffc8a0"),
  g("diphda", 0.7265, -17.987, 2.04),
  g("rasalhague", 17.5822, 12.56, 2.07),
  g("rasalgethi", 17.2441, 14.39, 3.1, "#ffc8a0"),
  g("kornephoros", 16.5037, 21.49, 2.77),
  g("zetaher", 16.6881, 31.603, 2.81),
  g("alphecca", 15.5781, 26.715, 2.23),
  g("unukalhai", 15.7378, 6.426, 2.63),
  g("izar", 14.7498, 27.074, 2.37),
  g("muphrid", 13.9114, 18.398, 2.68),
  g("seginus", 14.5347, 38.308, 3.03),
  g("corcaroli", 12.9338, 38.318, 2.9),
  g("vindemiatrix", 13.0363, 10.959, 2.83),
  g("porrima", 12.6943, -1.449, 2.74),
  g("gienahcrv", 12.2634, -17.542, 2.59),
  g("kraz", 12.5731, -23.397, 2.65),
  g("algorab", 12.4977, -16.516, 2.95),
  g("alphard", 9.4598, -8.659, 1.98, "#ffc8a0"),
  g("menkalinan", 5.9921, 44.948, 1.9),
  g("elnath", 5.4382, 28.608, 1.65),
  g("alhena", 6.6285, 16.399, 1.93),
  g("gomeisa", 7.4525, 8.289, 2.89),
  g("mirzam", 6.3783, -17.956, 1.98),
  g("adhara", 6.9771, -28.972, 1.5),
  g("wezen", 7.1399, -26.393, 1.83),
  g("eltanin", 17.9434, 51.489, 2.23, "#ffd9b0"),
  g("rastaban", 17.5072, 52.301, 2.79),
  g("thuban", 14.0731, 64.376, 3.65),
  g("alderamin", 21.3097, 62.586, 2.45),
  g("alfirk", 21.4777, 70.561, 3.23),
  g("errai", 23.6558, 77.632, 3.21),
  g("nunki", 18.9211, -26.297, 2.05),
  g("kaus", 18.4029, -34.385, 1.85),
  g("ascella", 19.0435, -29.88, 2.6),
  g("shaula", 17.5601, -37.104, 1.62),
  g("sabik", 17.173, -15.725, 2.43),
  g("dschubba", 16.0056, -22.622, 2.29),
  g("acrab", 16.0906, -19.806, 2.62),
  g("zubeneschamali", 15.2834, -9.383, 2.61),
  g("zubenelgenubi", 14.848, -16.042, 2.75),
  g("sadalsuud", 21.526, -5.571, 2.87),
  g("sadalmelik", 22.0964, -0.32, 2.95),
  g("denebalgedi", 21.784, -16.127, 2.85),
  g("enif", 21.7364, 9.875, 2.38, "#ffd0a8"),
  g("homam", 22.691, 10.831, 3.4),
];
const PO_KLUCZU = new Map(KATALOG.map((s) => [s.k, s]));
const gw = (k: string) => PO_KLUCZU.get(k)!;

/** Słabe gwiazdy tła: losowo na sferze (powtarzalnie), jasności z rzeczywistego rozkładu N(<m) ~ 10^(0,477 m). */
const TLO: Gwiazda[] = (() => {
  const rnd = seeded(52190);
  const a = 10 ** (0.477 * 3.6);
  const b = 10 ** (0.477 * 6.5);
  const out: Gwiazda[] = [];
  for (let i = 0; i < 1800; i++) {
    const z = 2 * rnd() - 1;
    const ra = rnd() * 24;
    const m = Math.log10(a + rnd() * (b - a)) / 0.477;
    out.push({ k: "", ra, dec: Math.asin(z) / D2R, m });
  }
  return out;
})();

/** Ile gwiazd jaśniejszych niż m jest nad horyzontem (połowa całego nieba). */
const ileGwiazd = (m: number) => 0.5 * 10 ** (0.477 * m + 0.86);

/* ───────────────────────── gwiazdozbiory ───────────────────────── */

interface Grupa {
  id: string;
  nazwa: string;
  widok: Widok;
  pora?: Pora;
  gwiazdy: string[];
  linie: [string, string][];
  /** linie umowne (asteryzm) – przerywane, mocniejsze */
  asteryzm?: [string, string][];
  podpisy?: { k: string; t: string; dx: number; dy: number; lewo?: boolean }[];
  /** gdzie stawiać nazwę gwiazdozbioru (środek tych gwiazd) */
  srodek?: string[];
  /** nazwa na południu: pod gwiazdozbiorem (domyślnie), w środku albo z prawej u góry */
  poz?: "dol" | "srodek" | "prawo" | "gora";
  /** bez nazwy na rysunku (np. Mała Niedźwiedzica – podpisana jest jej Polarna) */
  bezNazwy?: boolean;
}

const GRUPY: Grupa[] = [
  {
    id: "wielki-woz",
    nazwa: "Wielki Wóz",
    widok: "polnoc",
    gwiazdy: ["dubhe", "merak", "phecda", "megrez", "alioth", "mizar", "alkaid"],
    linie: [
      ["dubhe", "merak"],
      ["merak", "phecda"],
      ["phecda", "megrez"],
      ["megrez", "dubhe"],
      ["megrez", "alioth"],
      ["alioth", "mizar"],
      ["mizar", "alkaid"],
    ],
  },
  {
    id: "mala-niedzwiedzica",
    nazwa: "Mała Niedźwiedzica",
    widok: "polnoc",
    gwiazdy: ["yildun", "epsumi", "zetumi", "etaumi", "pherkad", "kochab"],
    linie: [
      ["polaris", "yildun"],
      ["yildun", "epsumi"],
      ["epsumi", "zetumi"],
      ["zetumi", "kochab"],
      ["kochab", "pherkad"],
      ["pherkad", "etaumi"],
      ["etaumi", "zetumi"],
    ],
    srodek: ["zetumi", "kochab", "pherkad", "etaumi"],
    bezNazwy: true,
  },
  {
    id: "kasjopeja",
    nazwa: "Kasjopeja",
    widok: "polnoc",
    gwiazdy: ["caph", "schedar", "navi", "ruchbah", "segin"],
    linie: [
      ["caph", "schedar"],
      ["schedar", "navi"],
      ["navi", "ruchbah"],
      ["ruchbah", "segin"],
    ],
  },
  {
    id: "orion",
    nazwa: "Orion",
    widok: "poludnie",
    pora: "zima",
    gwiazdy: ["betelgeuse", "rigel", "bellatrix", "saiph", "mintaka", "alnilam", "alnitak", "meissa"],
    linie: [
      ["meissa", "betelgeuse"],
      ["meissa", "bellatrix"],
      ["betelgeuse", "alnitak"],
      ["bellatrix", "mintaka"],
      ["mintaka", "alnilam"],
      ["alnilam", "alnitak"],
      ["alnitak", "saiph"],
      ["mintaka", "rigel"],
    ],
    podpisy: [
      { k: "betelgeuse", t: "Betelgeza", dx: -9, dy: -6, lewo: true },
      { k: "rigel", t: "Rigel", dx: 10, dy: 14 },
    ],
    poz: "prawo",
  },
  {
    id: "syriusz",
    nazwa: "",
    widok: "poludnie",
    pora: "zima",
    gwiazdy: ["sirius"],
    linie: [],
    podpisy: [{ k: "sirius", t: "Syriusz", dx: 11, dy: 6 }],
  },
  {
    id: "trojkat-letni",
    nazwa: "Trójkąt Letni",
    widok: "poludnie",
    pora: "lato",
    gwiazdy: ["vega", "deneb", "altair", "sadr", "albireo", "gienahcyg", "deltacyg", "tarazed", "alshain", "sheliak", "sulafat", "zetalyr", "deltalyr"],
    linie: [
      ["deneb", "sadr"],
      ["sadr", "albireo"],
      ["sadr", "gienahcyg"],
      ["sadr", "deltacyg"],
      ["vega", "zetalyr"],
      ["zetalyr", "sheliak"],
      ["sheliak", "sulafat"],
      ["sulafat", "deltalyr"],
      ["deltalyr", "zetalyr"],
      ["tarazed", "altair"],
      ["altair", "alshain"],
    ],
    asteryzm: [
      ["vega", "deneb"],
      ["deneb", "altair"],
      ["altair", "vega"],
    ],
    podpisy: [
      { k: "vega", t: "Wega", dx: 10, dy: -8 },
      { k: "deneb", t: "Deneb", dx: 10, dy: -8 },
      { k: "altair", t: "Altair", dx: 10, dy: 14 },
    ],
    srodek: ["vega", "deneb", "altair"],
    poz: "srodek",
  },
  {
    id: "lew",
    nazwa: "Lew",
    widok: "poludnie",
    pora: "wiosna",
    gwiazdy: ["regulus", "etaleo", "algieba", "adhafera", "rasalas", "epsleo", "zosma", "chertan", "denebola"],
    linie: [
      ["regulus", "etaleo"],
      ["etaleo", "algieba"],
      ["algieba", "adhafera"],
      ["adhafera", "rasalas"],
      ["rasalas", "epsleo"],
      ["algieba", "zosma"],
      ["zosma", "denebola"],
      ["denebola", "chertan"],
      ["chertan", "regulus"],
      ["zosma", "chertan"],
    ],
    podpisy: [{ k: "regulus", t: "Regulus", dx: 10, dy: 15 }],
    poz: "gora",
  },
  {
    id: "pegaz",
    nazwa: "Kwadrat Pegaza",
    widok: "poludnie",
    pora: "jesien",
    gwiazdy: ["markab", "scheat", "algenib", "alpheratz", "deltaand", "mirach", "almach"],
    linie: [
      ["markab", "scheat"],
      ["scheat", "alpheratz"],
      ["alpheratz", "algenib"],
      ["algenib", "markab"],
      ["alpheratz", "deltaand"],
      ["deltaand", "mirach"],
      ["mirach", "almach"],
    ],
    podpisy: [{ k: "mirach", t: "Andromeda", dx: -10, dy: 5, lewo: true }],
    srodek: ["markab", "scheat", "algenib", "alpheratz"],
  },
];

/* ───────────────────────── rzutowanie ───────────────────────── */

interface V3 {
  e: number;
  n: number;
  u: number;
}

/** Kierunek gwiazdy w układzie wschód–północ–zenit dla czasu gwiazdowego `lst` [h]. */
function kierunek(ra: number, dec: number, lst: number): V3 {
  const h = (lst - ra) * 15 * D2R;
  const d = dec * D2R;
  const cd = Math.cos(d);
  const sd = Math.sin(d);
  const ch = Math.cos(h);
  const sl = Math.sin(LAT);
  const cl = Math.cos(LAT);
  return { e: -cd * Math.sin(h), n: sd * cl - cd * ch * sl, u: sd * sl + cd * ch * cl };
}

interface Kadr {
  d: V3;
  r: V3;
  up: V3;
  k: number;
  cx: number;
  cy: number;
}

const dot = (a: V3, b: V3) => a.e * b.e + a.n * b.n + a.u * b.u;

function kadrNieba(az0: number, W: number): Kadr {
  const a0 = 40 * D2R;
  const az = az0 * D2R;
  const fe = Math.sin(az);
  const fn = Math.cos(az);
  // dół: horyzont pod środkiem 0,728·k nad ziemią; góra: 53° nad środkiem (zenit i trochę za nim)
  const k = Math.min((H - GRUNT - 8) / (2 * Math.tan(20 * D2R) + 2 * Math.tan(26.5 * D2R)), (W / 2 - 14) / 0.82);
  return {
    d: { e: fe * Math.cos(a0), n: fn * Math.cos(a0), u: Math.sin(a0) },
    r: { e: Math.cos(az), n: -Math.sin(az), u: 0 },
    up: { e: -fe * Math.sin(a0), n: -fn * Math.sin(a0), u: Math.cos(a0) },
    k,
    cx: W / 2,
    cy: H - GRUNT - 2 * Math.tan(20 * D2R) * k,
  };
}

function rzut(K: Kadr, v: V3): { x: number; y: number } | null {
  const c = dot(v, K.d);
  if (c < -0.5) return null;
  const f = 2 / (1 + c);
  return { x: K.cx + K.k * f * dot(v, K.r), y: K.cy - K.k * f * dot(v, K.up) };
}

/** Mapa nieba (bez horyzontu): rzut stereograficzny wokół (ra0, dec0), północ w górę, wschód w lewo. */
function rzutMapy(ra: number, dec: number, ra0: number, dec0: number, k: number, cx: number, cy: number) {
  const a = ra * 15 * D2R;
  const d = dec * D2R;
  const a0 = ra0 * 15 * D2R;
  const d0 = dec0 * D2R;
  const v = [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
  const c0 = [Math.cos(d0) * Math.cos(a0), Math.cos(d0) * Math.sin(a0), Math.sin(d0)];
  const e0 = [-Math.sin(a0), Math.cos(a0), 0];
  const n0 = [-Math.sin(d0) * Math.cos(a0), -Math.sin(d0) * Math.sin(a0), Math.cos(d0)];
  const dd = (p: number[], q: number[]) => p[0]! * q[0]! + p[1]! * q[1]! + p[2]! * q[2]!;
  const c = dd(v, c0);
  if (c < 0) return null;
  const f = 2 / (1 + c);
  return { x: cx - k * f * dd(v, e0), y: cy - k * f * dd(v, n0) };
}

/** Ekliptyka (λ, β) → równik (rektascensja w h, deklinacja w °). */
function zEkliptyki(lam: number, bet: number) {
  const e = 23.44 * D2R;
  const l = lam * D2R;
  const b = bet * D2R;
  const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  return { ra: (((ra / D2R + 360) % 360) / 15), dec: dec / D2R };
}

/** Równik galaktyczny (b = 0) → rektascensja [h] i deklinacja [°]. */
function zGalaktyki(l: number) {
  const aG = 192.85948 * D2R;
  const dG = 27.12825 * D2R;
  const lN = 122.93192 * D2R;
  const L = l * D2R;
  const dec = Math.asin(Math.cos(dG) * Math.cos(lN - L));
  const ra = aG + Math.atan2(Math.sin(lN - L), -Math.sin(dG) * Math.cos(lN - L));
  return { ra: (((ra / D2R) % 360) + 360) % 360 / 15, dec: dec / D2R };
}
const DROGA_MLECZNA = Array.from({ length: 121 }, (_, i) => zGalaktyki(i * 3));

/* ───────────────────────── wzrok i łuna ───────────────────────── */

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const zrenica = (min: number) => 1 - Math.exp(-min / 0.12); // sekundy
const czopki = (min: number) => 1 - Math.exp(-min / 2.5); // kilka minut
const preciki = (min: number) => smooth((min - 3) / 22); // 20–30 minut
/** Najsłabsza gwiazda widoczna dla oka po `min` minutach w ciemności (pod idealnie ciemnym niebem). */
const granicaOka = (min: number) => 1.0 + 0.3 * zrenica(min) + 0.8 * czopki(min) + 4.1 * preciki(min);
/** Najsłabsza gwiazda widoczna przez łunę (0 = ciemna wieś, 100 = centrum dużego miasta). */
const granicaNieba = (luna: number) => 6.2 - 3.4 * (luna / 100) ** 0.8;
const nazwaNieba = (luna: number) => (luna < 15 ? "ciemna wieś" : luna < 45 ? "przedmieścia" : luna < 75 ? "miasto" : "centrum dużego miasta");

const promien = (m: number) => Math.min(4.6, Math.max(0.85, 3.4 - 0.5 * m));
const widocznosc = (m: number, gr: number) => Math.min(1, Math.max(0, (gr - m) / 0.6));

/* ───────────────────────── odtwarzanie z pauzą ───────────────────────── */

interface Przebieg {
  v: number;
  run: boolean;
  pauza: boolean;
  toggle: () => void;
  set: (v: number) => void;
}

/**
 * Wartość, która po „start” rośnie od bieżącej do `max` w `sekundy` sekund i staje. Przycisk w trakcie – pauza,
 * po pauzie – dalej, na końcu – od nowa. Nowy `klucz` (krok przewodnika) ustawia wartość początkową (i ew. auto-start).
 * Bez ruchu (`ruch = false`) start od razu daje stan końcowy.
 */
function usePrzebieg(klucz: string, start: number, max: number, sekundy: number, auto: boolean, ruch: boolean): Przebieg {
  const init = () => ({ klucz, v: auto && !ruch ? max : start, run: auto && ruch && start < max, pauza: false });
  const [st, setSt] = useState(init);
  const cur = st.klucz === klucz ? st : init();
  useEffect(() => {
    if (st.klucz !== klucz) setSt(init());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [klucz]);
  useEffect(() => {
    if (!cur.run) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      setSt((s) => {
        if (!s.run || s.klucz !== klucz) return s;
        const v = s.v + (dt * max) / sekundy;
        return v >= max ? { ...s, v: max, run: false } : { ...s, v };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur.run, klucz, max, sekundy]);
  const toggle = () =>
    setSt((s0) => {
      const s = s0.klucz === klucz ? s0 : init();
      if (s.run) return { ...s, run: false, pauza: true };
      if (!ruch) return { ...s, v: s.v >= max ? start : max, pauza: false };
      if (s.v >= max) return { ...s, v: 0, run: true, pauza: false };
      return { ...s, run: true, pauza: false };
    });
  const set = (v: number) => setSt((s0) => ({ ...(s0.klucz === klucz ? s0 : init()), v, run: false, pauza: false }));
  return { v: cur.v, run: cur.run, pauza: cur.pauza, toggle, set };
}

/* ───────────────────────── drobne elementy ───────────────────────── */

const tw = (s: string, fs: number) => s.length * fs * 0.56;

function Napis({ x, y, children, fs = 15, kolor = F.text, waga = 500, anchor = "start" }: { x: number; y: number; children: ReactNode; fs?: number; kolor?: string; waga?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={fs} fontWeight={waga} fill={kolor} fontFamily={FONT} textAnchor={anchor} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
      {children}
    </text>
  );
}

/** Podpis przy punkcie, przesunięty, ale zawsze w kadrze. */
function Podpis({ x, y, s, W, kolor = F.text, waga = 500, fs = 15 }: { x: number; y: number; s: string; W: number; kolor?: string; waga?: number; fs?: number }) {
  const w = tw(s, fs);
  const xx = Math.min(W - 6 - w, Math.max(6, x));
  const yy = Math.min(H - GRUNT - 6, Math.max(fs + 4, y));
  return (
    <Napis x={xx} y={yy} kolor={kolor} waga={waga} fs={fs}>
      {s}
    </Napis>
  );
}

function Przycisk({ x, y, w, label, onClick, ikona, kolor = F.accent }: { x: number; y: number; w: number; label: string; onClick: () => void; ikona?: "play" | "pause"; kolor?: string }) {
  const h = 40;
  const ix = x + 21;
  const iy = y + h / 2;
  return (
    <g
      className="nn-btn"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={20} fill={F.ink} fillOpacity={0.82} />
      <rect x={x} y={y} width={w} height={h} rx={20} fill={kolor} fillOpacity={0.14} stroke={kolor} strokeWidth={1.6} />
      {ikona === "play" && <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={kolor} />}
      {ikona === "pause" && (
        <>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} fill={kolor} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} fill={kolor} />
        </>
      )}
      <text x={ikona ? x + w / 2 + 10 : x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={650} fill={kolor} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

function etykietaPrzebiegu(p: Przebieg, max: number, akcja: string): { label: string; ikona: "play" | "pause" } {
  if (p.run) return { label: "pauza", ikona: "pause" };
  if (p.pauza) return { label: "dalej", ikona: "play" };
  if (p.v >= max) return { label: "od nowa", ikona: "play" };
  return { label: akcja, ikona: "play" };
}

/** Kropki gwiazd jednym ścieżkowym rysunkiem (dużo szybciej niż setki <circle>). */
function kropki(pts: { x: number; y: number; r: number }[]): string {
  let d = "";
  for (const p of pts) d += `M${(p.x - p.r).toFixed(1)},${p.y.toFixed(1)}a${p.r},${p.r} 0 1,0 ${2 * p.r},0a${p.r},${p.r} 0 1,0 ${-2 * p.r},0`;
  return d;
}

/* ───────────────────────── widoczność elementów i „Odkrywaj” ───────────────────────── */

interface Stan {
  widok: Widok;
  pora: Pora;
  pomoc: boolean;
  tryb: Tryb;
  luna: number;
}

function widac(id: string, s: Stan): boolean {
  switch (id) {
    case "gwiazda-polarna":
    case "wysokosc":
    case "wielki-woz":
    case "kasjopeja":
    case "mala-niedzwiedzica":
      return s.widok === "polnoc";
    case "wskazowka":
      return s.pomoc && (s.widok === "polnoc" || (s.widok === "poludnie" && s.pora === "zima"));
    case "orion":
    case "syriusz":
      return s.widok === "poludnie" && s.pora === "zima";
    case "lew":
      return (s.widok === "poludnie" && s.pora === "wiosna") || s.widok === "planeta";
    case "trojkat-letni":
      return s.widok === "poludnie" && s.pora === "lato";
    case "pegaz":
      return s.widok === "poludnie" && s.pora === "jesien";
    case "latarnia":
      return s.tryb === "wzrok" && s.luna > 4;
    default:
      return true;
  }
}

function przelacz(id: string, s: Stan): Record<string, unknown> {
  switch (id) {
    case "gwiazda-polarna":
    case "wysokosc":
    case "wielki-woz":
    case "kasjopeja":
    case "mala-niedzwiedzica":
      return { widok: "polnoc" };
    case "wskazowka":
      return s.widok === "planeta" ? {} : s.widok === "poludnie" && s.pora === "zima" ? { pomoc: true } : { pomoc: true, widok: "polnoc" };
    case "orion":
    case "syriusz":
      return { widok: "poludnie", pora: "zima" };
    case "lew":
      return { widok: "poludnie", pora: "wiosna" };
    case "trojkat-letni":
      return { widok: "poludnie", pora: "lato" };
    case "pegaz":
      return { widok: "poludnie", pora: "jesien" };
    case "latarnia":
      return { luna: 60 };
    default:
      return {};
  }
}

/* ───────────────────────── scena ───────────────────────── */

const C_LINIA = "#9aa3d6";

export default function NocneNiebo() {
  const scene = useScene();
  const ruch = scene.motion > 0;
  const tryb = String(useSceneValue("tryb", "kompas")) as Tryb;
  const widokSur = String(useSceneValue("widok", tryb === "planeta" ? "planeta" : "polnoc"));
  const widok: Widok = widokSur === "poludnie" || widokSur === "planeta" ? widokSur : "polnoc";
  const poraSur = String(useSceneValue("pora", "zima"));
  const pora: Pora = poraSur in PORY ? (poraSur as Pora) : "zima";
  const pomoc = !!useSceneValue("pomoc", false);
  const slady = !!useSceneValue("slady", true);
  const nazwy = !!useSceneValue("nazwy", true);
  const luna = Math.min(100, Math.max(0, Number(useSceneValue("luna", 0)) || 0));
  const godzina0 = Math.min(NOC_H, Math.max(0, Number(useSceneValue("godzina", 0)) || 0));
  const obrotAuto = !!useSceneValue("obrot", false);
  const minuty0 = Math.min(CIEMNOSC_MIN, Math.max(0, Number(useSceneValue("minuty", tryb === "wzrok" ? 0 : CIEMNOSC_MIN)) || 0));
  const czekajAuto = !!useSceneValue("czekaj", false);
  const tydzien = Math.min(TYGODNIE, Math.max(0, Math.round(Number(useSceneValue("tydzien", 0)) || 0)));
  const migotanieAuto = !!useSceneValue("migotanie", false);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960, 440);

  const noc = usePrzebieg(`${scene.step}|${pora}|${godzina0}|${obrotAuto}`, godzina0, NOC_H, NOC_S, obrotAuto, ruch);
  const ciem = usePrzebieg(`${scene.step}|${minuty0}|${czekajAuto}`, minuty0, CIEMNOSC_MIN, CIEMNOSC_S, czekajAuto, ruch);
  const mig = usePrzebieg(`${scene.step}|${migotanieAuto}`, 0, MIGOTANIE_S, MIGOTANIE_S, migotanieAuto, ruch);
  const [blysk, setBlysk] = useState<{ id: number; kolor: string } | null>(null);

  // „Odkrywaj”: element spoza bieżącego widoku przełącza widok / porę roku
  const minuty = tryb === "wzrok" ? ciem.v : minuty0;
  const granica = Math.min(granicaOka(minuty), granicaNieba(luna));

  const stan: Stan = { widok, pora, pomoc, tryb, luna };
  const stanRef = useRef({ stan, granica, ciem });
  stanRef.current = { stan, granica, ciem };
  useEffect(() => {
    const a = scene.active;
    if (!a) return;
    const { stan: st, granica: gr, ciem: c } = stanRef.current;
    // Droga Mleczna: widać ją dopiero pod ciemnym niebem i po pełnej adaptacji – „Odkrywaj” od razu to zapewnia
    if (a === "droga-mleczna" && st.tryb === "wzrok" && gr < 5.6) {
      if (st.luna > 10) scene.setValue("luna", 0);
      c.set(CIEMNOSC_MIN);
      return;
    }
    if (widac(a, st)) return;
    for (const [k, v] of Object.entries(przelacz(a, st))) scene.setValue(k, v);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.active]);
  const lst0 = PORY[pora].lst;
  const lst = lst0 + noc.v * 1.0027379;

  const naMapie = widok === "planeta";
  const K = kadrNieba(widok === "poludnie" ? 180 : 0, W);
  // mapa okolic Lwa
  const MK = Math.min((W / 2 - 12) / (2 * Math.tan(12.5 * D2R)), 520);
  const pozycja = (s: { ra: number; dec: number }, l = lst) =>
    naMapie ? rzutMapy(s.ra, s.dec, 10.55, 17, MK, W / 2, H / 2 + 18) : rzut(K, kierunek(s.ra, s.dec, l));
  const nadHoryzontem = (s: { ra: number; dec: number }) => naMapie || kierunek(s.ra, s.dec, lst).u > -0.02;
  const wKadrze = (p: { x: number; y: number } | null): p is { x: number; y: number } => !!p && p.x > -10 && p.x < W + 10 && p.y > -10 && p.y < H + 10;

  // migotanie: jasność gwiazd drga, planeta świeci równo
  const tMig = mig.v;
  const migocze = mig.run || mig.pauza;
  const drganie = (i: number) => (migocze ? 0.55 + 0.45 * Math.sin(tMig * 11.3 + i * 1.7) * Math.sin(tMig * 6.1 + i * 2.9) : 1);

  // ── gwiazdozbiory, które pokazujemy w tym widoku ──
  const wyroznione = GRUPY.filter((gr) => (naMapie ? gr.id === "lew" : gr.widok === widok && (gr.widok === "polnoc" || gr.pora === pora)));
  const wGrupach = new Set<string>(wyroznione.flatMap((gr) => gr.gwiazdy));
  if (widok === "polnoc") wGrupach.add("polaris");

  // ── tło: jasne gwiazdy spoza wyróżnionych grup + słabe gwiazdy ──
  const jasneTlo: ReactNode[] = [];
  KATALOG.forEach((s, i) => {
    if (wGrupach.has(s.k) || s.m >= granica || !nadHoryzontem(s)) return;
    const p = pozycja(s);
    if (!wKadrze(p)) return;
    jasneTlo.push(<circle key={s.k} cx={p.x} cy={p.y} r={promien(s.m)} fill={s.c ?? BIALA} fillOpacity={widocznosc(s.m, granica) * drganie(i)} />);
  });
  const KOSZE = [3.6, 4.2, 4.8, 5.4, 6.0, 6.6];
  const slabe: ReactNode[] = [];
  for (let b = 0; b < KOSZE.length - 1; b++) {
    const lo = KOSZE[b]!;
    const hi = KOSZE[b + 1]!;
    if (lo >= granica) break;
    const pts: { x: number; y: number; r: number }[] = [];
    const r = promien((lo + hi) / 2);
    for (const s of TLO) {
      if (s.m < lo || s.m >= hi || s.m >= granica || !nadHoryzontem(s)) continue;
      const p = pozycja(s);
      if (wKadrze(p)) pts.push({ x: p.x, y: p.y, r });
    }
    slabe.push(<path key={b} d={kropki(pts)} fill={BIALA} fillOpacity={Math.min(0.9, widocznosc((lo + hi) / 2, granica) * 0.85) * drganie(b * 7 + 3)} />);
  }

  // ── Droga Mleczna: smuga wzdłuż równika galaktycznego, widoczna tylko pod ciemnym niebem i po adaptacji ──
  const mgla = 0.13 * smooth((granica - 4.7) / 1.2);
  let drogaMleczna: ReactNode = null;
  if (mgla > 0.004 && tryb === "wzrok" && !naMapie) {
    let d = "";
    let pioro = false;
    for (const q of DROGA_MLECZNA) {
      const p = pozycja(q);
      const ok = p && p.x > -200 && p.x < W + 200 && p.y > -200 && p.y < H + 200 && kierunek(q.ra, q.dec, lst).u > -0.3;
      if (ok && p) {
        d += `${pioro ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        pioro = true;
      } else pioro = false;
    }
    drogaMleczna = (
      <SvgPart id="droga-mleczna" anchor={tryb === "wzrok" ? [W * 0.72, 120] : undefined}>
        <path d={d} fill="none" stroke="#cfd6ff" strokeOpacity={mgla * 0.35} strokeWidth={K.k * 0.36} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#cfd6ff" strokeOpacity={mgla * 0.45} strokeWidth={K.k * 0.22} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#cfd6ff" strokeOpacity={mgla * 0.5} strokeWidth={K.k * 0.1} strokeLinecap="round" strokeLinejoin="round" />
      </SvgPart>
    );
  }

  // ── ślady gwiazd po obrocie nieba ──
  let sladyGwiazd: ReactNode = null;
  if (slady && !naMapie && noc.v > 0.05 && tryb === "kompas") {
    let d = "";
    for (const s of KATALOG) {
      if (s.m > 3.6 || s.m >= granica) continue;
      let pioro = false;
      for (let j = 0; j <= 24; j++) {
        const l = lst0 + (noc.v * 1.0027379 * j) / 24;
        const v = kierunek(s.ra, s.dec, l);
        const p = v.u > -0.02 ? rzut(K, v) : null;
        if (p && p.x > -20 && p.x < W + 20 && p.y > -20) {
          d += `${pioro ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          pioro = true;
        } else pioro = false;
      }
    }
    sladyGwiazd = <path d={d} fill="none" stroke={F.metal} strokeOpacity={0.32} strokeWidth={1.3} strokeLinecap="round" />;
  }

  // ── wyróżnione gwiazdozbiory ──
  const P = new Map<string, { x: number; y: number }>();
  const pozGw = (k: string) => {
    if (!P.has(k)) {
      const s = gw(k);
      const p = nadHoryzontem(s) ? pozycja(s) : null;
      if (p) P.set(k, p);
    }
    return P.get(k) ?? null;
  };
  const polarna = widok === "polnoc" ? pozGw("polaris") : null;

  const gwiazdozbiory = wyroznione.map((gr) => {
    const kreski: ReactNode[] = [];
    if (nazwy) {
      // linia tylko między gwiazdami, które oko już widzi (figura „wyłania się” razem z adaptacją)
      const widzi = (a: string, b: string) => Math.min(widocznosc(gw(a).m, granica), widocznosc(gw(b).m, granica));
      for (const [a, b] of gr.linie) {
        const pa = pozGw(a);
        const pb = pozGw(b);
        const o = widzi(a, b);
        if (pa && pb && o > 0.05) kreski.push(<line key={`${a}-${b}`} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={C_LINIA} strokeOpacity={(gr.asteryzm ? 0.38 : 0.62) * o} strokeWidth={1.4} />);
      }
      for (const [a, b] of gr.asteryzm ?? []) {
        const pa = pozGw(a);
        const pb = pozGw(b);
        const o = widzi(a, b);
        if (pa && pb && o > 0.05) kreski.push(<line key={`t${a}-${b}`} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={C_LINIA} strokeOpacity={0.85 * o} strokeWidth={1.6} strokeDasharray="6 5" />);
      }
    }
    const punkty = gr.gwiazdy
      .map((k) => ({ s: gw(k), p: pozGw(k) }))
      .filter((q): q is { s: Gwiazda; p: { x: number; y: number } } => !!q.p && q.s.m < granica);
    const sr = (gr.srodek ?? gr.gwiazdy).map(pozGw).filter((p): p is { x: number; y: number } => !!p);
    let nazwa: ReactNode = null;
    let kotwica: [number, number] | undefined;
    if (sr.length) {
      const cx = sr.reduce((s, p) => s + p.x, 0) / sr.length;
      const cy = sr.reduce((s, p) => s + p.y, 0) / sr.length;
      const wszystkie = gr.gwiazdy.map(pozGw).filter((p): p is { x: number; y: number } => !!p);
      const minY = Math.min(...wszystkie.map((p) => p.y));
      const maxY = Math.max(...wszystkie.map((p) => p.y));
      const maxX = Math.max(...wszystkie.map((p) => p.x));
      const minX = Math.min(...wszystkie.map((p) => p.x));
      const wN = tw(gr.nazwa, 15);
      let nx = cx - wN / 2;
      let ny = maxY + 24;
      if (polarna) {
        // na północy: odsunięta od Polarnej, na zewnątrz gwiazdozbioru
        const dx = cx - polarna.x;
        const dy = cy - polarna.y;
        const l = Math.hypot(dx, dy) || 1;
        nx = cx + (dx / l) * 44 - wN / 2;
        ny = cy + (dy / l) * 44 + 5;
      } else if (gr.poz === "srodek") {
        nx = cx - wN / 2;
        ny = cy + 5;
      } else if (gr.poz === "prawo") {
        nx = maxX + 12;
        ny = minY + 16;
      } else if (gr.poz === "gora") {
        nx = cx - wN / 2;
        ny = minY - 14;
      }
      if (nazwy && gr.nazwa && !gr.bezNazwy) nazwa = <Podpis x={nx} y={ny} s={gr.nazwa} W={W} waga={650} />;
      // znacznik obok gwiazdozbioru (z lewej, a gdy brak miejsca – z prawej), żeby nie zasłaniał figury
      const kx = minX - 26 >= 24 ? minX - 26 : maxX + 26;
      kotwica = [Math.min(W - 24, Math.max(24, kx)), Math.min(H - GRUNT - 24, Math.max(24, (minY + maxY) / 2))];
    }
    if (!punkty.length && !kreski.length) return null;
    return (
      <SvgPart key={gr.id} id={gr.id} anchor={kotwica}>
        {kreski}
        {punkty.map(({ s, p }, i) => (
          <circle key={s.k} cx={p.x} cy={p.y} r={promien(s.m) + 0.3} fill={s.c ?? BIALA} fillOpacity={widocznosc(s.m, granica) * drganie(i + 40)} />
        ))}
        {nazwa}
        {nazwy &&
          (gr.podpisy ?? []).map((q) => {
            const p = pozGw(q.k);
            return p ? <Podpis key={q.k} x={q.lewo ? p.x + q.dx - tw(q.t, 15) : p.x + q.dx} y={p.y + q.dy} s={q.t} W={W} kolor={F.muted} /> : null;
          })}
      </SvgPart>
    );
  });

  // ── Gwiazda Polarna, jej wysokość i linie prowadzące ──
  let polarnaRys: ReactNode = null;
  let wysokosc: ReactNode = null;
  let wskazowka: ReactNode = null;
  if (widok === "polnoc" && polarna) {
    const s = gw("polaris");
    polarnaRys = (
      <SvgPart id="gwiazda-polarna" anchor={[polarna.x - 26, polarna.y - 22]}>
        <circle cx={polarna.x} cy={polarna.y} r={promien(s.m) + 0.6} fill={s.c} />
        <circle cx={polarna.x} cy={polarna.y} r={8} fill="none" stroke={F.accent} strokeWidth={1.6} />
        {(() => {
          const d = pozGw("dubhe");
          const wLewo = !!d && d.x > polarna.x + 20;
          return <Podpis x={wLewo ? polarna.x - 13 - tw("Gwiazda Polarna", 15) : polarna.x + 13} y={polarna.y + 5} s="Gwiazda Polarna" W={W} kolor={F.accent} waga={650} />;
        })()}
      </SvgPart>
    );
    const v = kierunek(s.ra, s.dec, lst);
    const az = Math.atan2(v.e, v.n);
    const dol = rzut(K, { e: Math.sin(az), n: Math.cos(az), u: 0 });
    if (dol) {
      const alt = Math.asin(v.u) / D2R;
      wysokosc = (
        <SvgPart id="wysokosc" anchor={[polarna.x + 24, (polarna.y + dol.y) / 2 + 30]}>
          <line x1={polarna.x} y1={polarna.y + 10} x2={dol.x} y2={dol.y} stroke={F.muted} strokeWidth={1.3} strokeDasharray="3 5" />
          <Napis x={(polarna.x + dol.x) / 2 + 8} y={(polarna.y + dol.y) / 2 + 4} kolor={F.muted}>
            {`ok. ${Math.round(alt)}°`}
          </Napis>
        </SvgPart>
      );
    }
    if (pomoc) {
      const m = pozGw("merak");
      const d = pozGw("dubhe");
      const n = pozGw("navi");
      if (m && d) {
        const dl = Math.hypot(d.x - m.x, d.y - m.y);
        const ux = (polarna.x - d.x) / (Math.hypot(polarna.x - d.x, polarna.y - d.y) || 1);
        const uy = (polarna.y - d.y) / (Math.hypot(polarna.x - d.x, polarna.y - d.y) || 1);
        const ile = Math.hypot(polarna.x - d.x, polarna.y - d.y) / dl;
        const kreski: ReactNode[] = [];
        for (let i = 1; i <= Math.floor(ile + 0.2) && i <= 6; i++) {
          const x = d.x + ux * dl * i;
          const y = d.y + uy * dl * i;
          kreski.push(<line key={i} x1={x - uy * 5} y1={y + ux * 5} x2={x + uy * 5} y2={y - ux * 5} stroke={F.accent} strokeWidth={1.6} />);
        }
        const mx = d.x + ux * dl * 2.5;
        const my = d.y + uy * dl * 2.5;
        // prostopadła skierowana „w górę” rysunku
        const px = ux >= 0 ? uy : -uy;
        const py = ux >= 0 ? -ux : ux;
        wskazowka = (
          <SvgPart id="wskazowka" anchor={[mx - px * 30, my - py * 30]}>
            <line x1={m.x} y1={m.y} x2={d.x} y2={d.y} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
            <line x1={d.x} y1={d.y} x2={polarna.x - ux * 9} y2={polarna.y - uy * 9} stroke={F.accent} strokeWidth={1.6} strokeDasharray="6 5" />
            {kreski}
            {n && <line x1={polarna.x + ((n.x - polarna.x) / (Math.hypot(n.x - polarna.x, n.y - polarna.y) || 1)) * 10} y1={polarna.y + ((n.y - polarna.y) / (Math.hypot(n.x - polarna.x, n.y - polarna.y) || 1)) * 10} x2={n.x} y2={n.y} stroke={F.accent} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="2 5" />}
            <Napis x={mx + px * 17} y={my + py * 17 + 5} kolor={F.accent} waga={700} anchor="middle">
              {`ok. ${Math.round(ile)} ×`}
            </Napis>
          </SvgPart>
        );
      }
    }
  }
  if (widok === "poludnie" && pora === "zima" && pomoc) {
    const a = pozGw("mintaka");
    const b = pozGw("alnitak");
    const sy = pozGw("sirius");
    if (a && b && sy) {
      wskazowka = (
        <SvgPart id="wskazowka" anchor={[(b.x + sy.x) / 2 - 26, (b.y + sy.y) / 2 - 10]}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
          <line x1={b.x} y1={b.y} x2={sy.x} y2={sy.y} stroke={F.accent} strokeWidth={1.6} strokeDasharray="6 5" />
          <Podpis x={a.x + 14} y={a.y + 6} s="Pas Oriona" W={W} kolor={F.accent} waga={650} />
        </SvgPart>
      );
    }
  }

  // ── planeta wędrująca na tle gwiazd (mapa okolic Lwa) ──
  let planeta: ReactNode = null;
  let dziennik: ReactNode = null;
  if (naMapie) {
    const poz = (w: number) => {
      const q = zEkliptyki(134 + 3.6 * w, 1.8);
      return rzutMapy(q.ra, q.dec, 10.55, 17, MK, W / 2, H / 2 + 18);
    };
    const teraz = poz(tydzien);
    const dawne: ReactNode[] = [];
    let sciezka = "";
    for (let w = 0; w <= tydzien; w++) {
      const p = poz(w);
      if (!p) continue;
      sciezka += `${w ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      if (w < tydzien) {
        dawne.push(<circle key={w} cx={p.x} cy={p.y} r={4} fill="none" stroke={F.hot} strokeOpacity={0.75} strokeWidth={1.5} />);
        if (w % 2 === 0 && tydzien - w >= 2) dawne.push(<Napis key={`t${w}`} x={p.x} y={p.y - 11} anchor="middle" kolor={F.hot} fs={14}>{String(w)}</Napis>);
      }
    }
    if (tydzien > 0)
      dziennik = (
        <SvgPart id="dziennik" anchor={poz(Math.max(0, tydzien - 1)) ? [poz(Math.max(0, tydzien - 1))!.x, poz(Math.max(0, tydzien - 1))!.y - 30] : undefined}>
          <path d={sciezka} fill="none" stroke={F.hot} strokeOpacity={0.4} strokeWidth={1.3} strokeDasharray="3 4" />
          {dawne}
        </SvgPart>
      );
    if (teraz)
      planeta = (
        <SvgPart id="planeta" anchor={[teraz.x + 4, teraz.y - 34]}>
          <circle cx={teraz.x} cy={teraz.y} r={4.6} fill={F.hot} />
          <Podpis x={teraz.x - tw("Mars", 15) / 2} y={teraz.y - 13} s="Mars" W={W} kolor={F.hot} waga={700} />
        </SvgPart>
      );
  }

  // ── horyzont i ziemia ──
  let ziemia: ReactNode = null;
  if (!naMapie) {
    let d = "";
    for (let i = 0; i <= 80; i++) {
      const az = (widok === "poludnie" ? 180 : 0) + (-100 + 2.5 * i);
      const p = rzut(K, { e: Math.sin(az * D2R), n: Math.cos(az * D2R), u: 0 });
      if (!p) continue;
      d += `${d ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }
    d += `L${W + 400},${H + 50}L${-400},${H + 50}Z`;
    const yh = H - GRUNT;
    const lewa = widok === "polnoc" ? "← zachód" : "← wschód";
    const prawa = widok === "polnoc" ? "wschód →" : "zachód →";
    ziemia = (
      <g pointerEvents="none">
        <path d={d} fill="#05060d" stroke="#3a3d5c" strokeWidth={1.5} />
        <Napis x={W / 2} y={yh + 17} anchor="middle" kolor={F.muted} waga={700} fs={14}>
          {widok === "polnoc" ? "PÓŁNOC" : "POŁUDNIE"}
        </Napis>
        <Napis x={12} y={yh + 17} kolor={F.dim} fs={14}>
          {lewa}
        </Napis>
        <Napis x={W - 12} y={yh + 17} kolor={F.dim} fs={14} anchor="end">
          {prawa}
        </Napis>
      </g>
    );
  }

  // ── łuna nad miastem i latarnia ──
  const p = luna / 100;
  const luny: ReactNode =
    luna > 0 && !naMapie ? (
      <g pointerEvents="none">
        <rect x={0} y={0} width={W} height={H} fill="#2c2a40" fillOpacity={0.55 * p ** 0.9} />
        <rect x={0} y={H * 0.35} width={W} height={H * 0.65} fill="url(#nn-luna)" fillOpacity={Math.min(1, 1.1 * p)} />
      </g>
    ) : null;
  let latarnia: ReactNode = null;
  if (tryb === "wzrok" && luna > 4 && !naMapie) {
    const lx = 46;
    const ly = H - GRUNT + 10;
    latarnia = (
      <SvgPart id="latarnia" anchor={[lx + 34, ly - 74]}>
        <path d={`M${lx - 30},${ly - 58} L${lx + 30},${ly - 58} L${lx + 70},${ly - 210} L${lx - 70},${ly - 210} Z`} fill="#e8b46a" fillOpacity={0.12 * p + 0.04} />
        <line x1={lx} y1={ly + 40} x2={lx} y2={ly - 56} stroke="#4b4e6e" strokeWidth={4} />
        <path d={`M${lx - 12},${ly - 54} L${lx + 12},${ly - 54} L${lx + 8},${ly - 62} L${lx - 8},${ly - 62} Z`} fill="#f2d39a" />
      </SvgPart>
    );
  }

  // ── odczyty i przyciski ──
  const opis: { t: string; c?: string; b?: boolean }[] = [];
  let przyciski: ReactNode = null;
  let oko: ReactNode = null;
  let podpisCzasu: ReactNode = null;
  if (tryb === "kompas" && !naMapie) {
    const zegar = (22 + noc.v) % 24;
    const hh = Math.floor(zegar);
    const mm = Math.floor((zegar - hh) * 60);
    podpisCzasu = (
      <Napis x={12} y={H - 14} waga={700} kolor={F.text}>
        {`${PORY[pora].data}, ${hh}:${String(mm).padStart(2, "0")}`}
      </Napis>
    );
    const e = etykietaPrzebiegu(noc, NOC_H, "obracaj niebo");
    const w = e.label === "obracaj niebo" ? 162 : 124;
    przyciski = <Przycisk x={W - 12 - w} y={H - 46} w={w} label={e.label} ikona={e.ikona} onClick={noc.toggle} />;
  } else if (tryb === "wzrok") {
    const pr = preciki(minuty);
    opis.push({ t: `w ciemności: ${minuty < 1 && minuty > 0 ? "< 1" : Math.floor(minuty)} min`, b: true });
    opis.push({ t: `pręciki gotowe w ${Math.round(pr * 100)}%`, c: F.muted });
    opis.push({ t: `widać ok. ${okragle(ileGwiazd(granica))} gwiazd`, c: F.accent });
    if (luna > 0) opis.push({ t: `niebo: ${nazwaNieba(luna)}`, c: F.muted });
    const e = etykietaPrzebiegu(ciem, CIEMNOSC_MIN, "czekaj");
    const bw = [112, 108, 108];
    const x0 = (W - (bw[0]! + bw[1]! + bw[2]! + 20)) / 2;
    przyciski = (
      <>
        <Przycisk x={x0} y={H - 46} w={bw[0]!} label={e.label} ikona={e.ikona} onClick={ciem.toggle} />
        <Przycisk
          x={x0 + bw[0]! + 10}
          y={H - 46}
          w={bw[1]!}
          label="telefon"
          kolor={F.text}
          onClick={() => {
            ciem.set(0);
            setBlysk((b) => ({ id: (b?.id ?? 0) + 1, kolor: "#ffffff" }));
          }}
        />
        <Przycisk x={x0 + bw[0]! + bw[1]! + 20} y={H - 46} w={bw[2]!} label="latarka" kolor={F.plus} onClick={() => setBlysk((b) => ({ id: (b?.id ?? 0) + 1, kolor: "#ff3b3b" }))} />
      </>
    );
    // oko: źrenica rozszerza się w kilka sekund, pręciki potrzebują 20–30 minut
    const ox = W - 58;
    const oy = 46;
    const rz = 3.2 + 6 * zrenica(minuty);
    oko = (
      <SvgPart id="oko" anchor={[ox - 46, oy + 40]}>
        <path d={`M${ox - 34},${oy} Q${ox},${oy - 26} ${ox + 34},${oy} Q${ox},${oy + 26} ${ox - 34},${oy} Z`} fill={F.ink} stroke={F.text} strokeWidth={1.8} />
        <circle cx={ox} cy={oy} r={12.5} fill="#6f8fbf" />
        <circle cx={ox} cy={oy} r={rz} fill="#05050a" />
        <rect x={ox - 34} y={oy + 26} width={68} height={6} rx={3} fill={F.panel} stroke={F.line} />
        <rect x={ox - 34} y={oy + 26} width={68 * pr} height={6} rx={3} fill={F.accent} />
        <Napis x={ox} y={oy + 50} anchor="middle" kolor={F.muted} fs={14}>
          pręciki
        </Napis>
      </SvgPart>
    );
  } else if (naMapie) {
    opis.push({ t: "Lew – wiosenny gwiazdozbiór", b: true });
    opis.push({ t: tydzien === 0 ? "pierwsza obserwacja" : `${tydzien} ${tydzien === 1 ? "tydzień" : tydzien < 5 ? "tygodnie" : "tygodni"} później`, c: F.hot });
    const e = etykietaPrzebiegu(mig, MIGOTANIE_S, "migotanie");
    const w = e.label === "migotanie" ? 150 : 124;
    przyciski = (
      <>
        <Napis x={12} y={H - 20} kolor={F.dim} fs={14}>
          ← wschód · zachód →
        </Napis>
        <Przycisk x={W - 12 - w} y={H - 50} w={w} label={e.label} ikona={e.ikona} onClick={mig.toggle} />
      </>
    );
  }

  const tlo = naMapie ? "#070818" : "#060818";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={naMapie ? "Mapa nieba: gwiazdozbiór Lwa i planeta" : widok === "polnoc" ? "Niebo nad północnym horyzontem" : "Niebo nad południowym horyzontem"}>
      <style>{`
        .nn-btn { cursor: pointer; outline: none; }
        .nn-btn:hover rect + rect, .nn-btn:focus-visible rect + rect { fill-opacity: .28; }
        .nn-blysk { animation: nn-blysk 1s ease-out forwards; pointer-events: none; }
        @keyframes nn-blysk { from { opacity: .8; } to { opacity: 0; } }
      `}</style>
      <defs>
        <linearGradient id="nn-luna" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d39a5c" stopOpacity={0.55} />
          <stop offset="0.45" stopColor="#8a6a63" stopOpacity={0.22} />
          <stop offset="1" stopColor="#2c2a40" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={tlo} pointerEvents="none" />
      {luny}
      {drogaMleczna}
      {sladyGwiazd}
      <g pointerEvents="none">{slabe}</g>
      <g pointerEvents="none">{jasneTlo}</g>
      {gwiazdozbiory}
      {dziennik}
      {planeta}
      {wysokosc}
      {wskazowka}
      {polarnaRys}
      {latarnia}
      {ziemia}
      {blysk && <rect key={blysk.id} className="nn-blysk" x={0} y={0} width={W} height={H} fill={blysk.kolor} opacity={0} />}
      {opis.length > 0 && (
        <g pointerEvents="none">
          <rect x={8} y={8} width={Math.max(...opis.map((l) => tw(l.t, l.b ? 16 : 15))) + 20} height={14 + opis.length * 21} rx={10} fill={F.ink} fillOpacity={0.62} />
          {opis.map((l, i) => (
            <Napis key={i} x={18} y={30 + i * 21} kolor={l.c ?? F.text} waga={l.b ? 700 : 500} fs={l.b ? 16 : 15}>
              {l.t}
            </Napis>
          ))}
        </g>
      )}
      {podpisCzasu}
      {oko}
      {przyciski}
    </SvgStage>
  );
}

/** Liczba gwiazd zaokrąglona „po ludzku”: 17, 40, 250, 1 400, 3 300. */
function okragle(n: number): string {
  const e = Math.floor(Math.log10(Math.max(1, n)));
  const krok = e <= 1 ? 1 : 10 ** (e - 1);
  return (Math.round(n / krok) * krok).toLocaleString("pl-PL");
}
