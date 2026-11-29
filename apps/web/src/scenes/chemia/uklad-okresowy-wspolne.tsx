/**
 * Dane i pomocniki sceny `chemia/uklad-okresowy` – BEZ three.js (scena SVG).
 *
 * Wszystkie 118 pierwiastków: symbol, polska nazwa (nazewnictwo PTChem), liczba atomowa Z, masa atomowa
 * (standardowa masa atomowa IUPAC zaokrąglona do 0,01 u – jak w lekcji: Na 22,99 u, Cl 35,45 u; dla pierwiastków
 * promieniotwórczych bez stałego składu izotopowego – liczba masowa najtrwalszego izotopu w nawiasie, np. [209]),
 * charakter (podział jak w lekcjach: metal / niemetal / półmetal = metaloid / gaz szlachetny; półmetale to dokładnie
 * B, Si, Ge, As, Sb, Te), elektroujemność w skali Paulinga (tylko tam, gdzie tablice ją podają – bez He, Ne, Ar
 * i bez pierwiastków od Lr) oraz promień atomowy w pm (tylko pierwiastki grup głównych z tabel lekcji i ich
 * sąsiedzi: dla metali promień metaliczny, dla niemetali kowalencyjny – jak w tablicach lekcji LO: Li 152, Na 186,
 * Cs 265, F 64, Cl 99, I 133, Si 118, S 104).
 *
 * Pierwiastki od Z = 104 otrzymano tylko w postaci pojedynczych atomów – ich charakter jest przewidywany
 * (kolor według grupy, flaga `przew`). Astat (At) – zgodnie z lekcją „fluorowce to niemetale” – liczymy do niemetali.
 */
export type Rodzaj = "metal" | "niemetal" | "polmetal" | "gaz";

export interface Pierwiastek {
  z: number;
  s: string;
  /** polska nazwa */
  n: string;
  /** masa atomowa jako napis po polsku: „22,99” albo „[209]” */
  m: string;
  r: Rodzaj;
  /** elektroujemność (Pauling) */
  en?: number;
  /** elektroujemność zapisana jak w tablicach („1,90”, „1,0”) */
  enT?: string;
  /** promień atomowy w pm */
  pr?: number;
  /** grupa 1–18 (null dla lantanowców i aktynowców) */
  g: number | null;
  /** okres 1–7 */
  o: number;
  /** wiersz lantanowców / aktynowców */
  f?: "La" | "Ac";
  /** kolumna rysunku (1–18; lantanowce i aktynowce: 3–17) */
  kol: number;
  /** wiersz rysunku (1–7; lantanowce 8, aktynowce 9) */
  wiersz: number;
  /** właściwości przewidywane (pojedyncze atomy) */
  przew?: boolean;
}

// Z symbol nazwa masa charakter(m/n/p/g) elektroujemność promień   („-” = brak danych)
const DANE = `
1 H wodór 1,01 n 2.20 37
2 He hel 4,00 g - -
3 Li lit 6,94 m 0.98 152
4 Be beryl 9,01 m 1.57 112
5 B bor 10,81 p 2.04 85
6 C węgiel 12,01 n 2.55 77
7 N azot 14,01 n 3.04 75
8 O tlen 16,00 n 3.44 73
9 F fluor 19,00 n 3.98 64
10 Ne neon 20,18 g - -
11 Na sód 22,99 m 0.93 186
12 Mg magnez 24,31 m 1.31 160
13 Al glin 26,98 m 1.61 143
14 Si krzem 28,09 p 1.90 118
15 P fosfor 30,97 n 2.19 110
16 S siarka 32,06 n 2.58 104
17 Cl chlor 35,45 n 3.16 99
18 Ar argon 39,95 g - -
19 K potas 39,10 m 0.82 227
20 Ca wapń 40,08 m 1.00 197
21 Sc skand 44,96 m 1.36 -
22 Ti tytan 47,87 m 1.54 -
23 V wanad 50,94 m 1.63 -
24 Cr chrom 52,00 m 1.66 -
25 Mn mangan 54,94 m 1.55 -
26 Fe żelazo 55,85 m 1.83 -
27 Co kobalt 58,93 m 1.88 -
28 Ni nikiel 58,69 m 1.91 -
29 Cu miedź 63,55 m 1.90 -
30 Zn cynk 65,38 m 1.65 -
31 Ga gal 69,72 m 1.81 135
32 Ge german 72,63 p 2.01 123
33 As arsen 74,92 p 2.18 120
34 Se selen 78,97 n 2.55 117
35 Br brom 79,90 n 2.96 114
36 Kr krypton 83,80 g 3.00 -
37 Rb rubid 85,47 m 0.82 248
38 Sr stront 87,62 m 0.95 215
39 Y itr 88,91 m 1.22 -
40 Zr cyrkon 91,22 m 1.33 -
41 Nb niob 92,91 m 1.6 -
42 Mo molibden 95,95 m 2.16 -
43 Tc technet [98] m 1.9 -
44 Ru ruten 101,07 m 2.2 -
45 Rh rod 102,91 m 2.28 -
46 Pd pallad 106,42 m 2.20 -
47 Ag srebro 107,87 m 1.93 -
48 Cd kadm 112,41 m 1.69 -
49 In ind 114,82 m 1.78 -
50 Sn cyna 118,71 m 1.96 -
51 Sb antymon 121,76 p 2.05 -
52 Te tellur 127,60 p 2.1 -
53 I jod 126,90 n 2.66 133
54 Xe ksenon 131,29 g 2.60 -
55 Cs cez 132,91 m 0.79 265
56 Ba bar 137,33 m 0.89 222
57 La lantan 138,91 m 1.10 -
58 Ce cer 140,12 m 1.12 -
59 Pr prazeodym 140,91 m 1.13 -
60 Nd neodym 144,24 m 1.14 -
61 Pm promet [145] m 1.13 -
62 Sm samar 150,36 m 1.17 -
63 Eu europ 151,96 m 1.2 -
64 Gd gadolin 157,25 m 1.20 -
65 Tb terb 158,93 m 1.1 -
66 Dy dysproz 162,50 m 1.22 -
67 Ho holm 164,93 m 1.23 -
68 Er erb 167,26 m 1.24 -
69 Tm tul 168,93 m 1.25 -
70 Yb iterb 173,05 m 1.1 -
71 Lu lutet 174,97 m 1.27 -
72 Hf hafn 178,49 m 1.3 -
73 Ta tantal 180,95 m 1.5 -
74 W wolfram 183,84 m 2.36 -
75 Re ren 186,21 m 1.9 -
76 Os osm 190,23 m 2.2 -
77 Ir iryd 192,22 m 2.20 -
78 Pt platyna 195,08 m 2.28 -
79 Au złoto 196,97 m 2.54 -
80 Hg rtęć 200,59 m 2.00 -
81 Tl tal 204,38 m 1.62 -
82 Pb ołów 207,2 m 2.33 -
83 Bi bizmut 208,98 m 2.02 -
84 Po polon [209] m 2.0 -
85 At astat [210] n 2.2 -
86 Rn radon [222] g 2.2 -
87 Fr frans [223] m 0.7 -
88 Ra rad [226] m 0.9 -
89 Ac aktyn [227] m 1.1 -
90 Th tor 232,04 m 1.3 -
91 Pa protaktyn 231,04 m 1.5 -
92 U uran 238,03 m 1.38 -
93 Np neptun [237] m 1.36 -
94 Pu pluton [244] m 1.28 -
95 Am ameryk [243] m 1.13 -
96 Cm kiur [247] m 1.28 -
97 Bk berkel [247] m 1.3 -
98 Cf kaliforn [251] m 1.3 -
99 Es einstein [252] m 1.3 -
100 Fm ferm [257] m 1.3 -
101 Md mendelew [258] m 1.3 -
102 No nobel [259] m 1.3 -
103 Lr lorens [266] m - -
104 Rf rutherford [267] m - -
105 Db dubn [268] m - -
106 Sg seaborg [269] m - -
107 Bh bohr [270] m - -
108 Hs has [269] m - -
109 Mt meitner [278] m - -
110 Ds darmsztadt [281] m - -
111 Rg roentgen [282] m - -
112 Cn kopernik [285] m - -
113 Nh nihon [286] m - -
114 Fl flerow [289] m - -
115 Mc moskow [290] m - -
116 Lv liwermor [293] m - -
117 Ts tenes [294] n - -
118 Og oganeson [294] g - -
`;

const RODZAJ: Record<string, Rodzaj> = { m: "metal", n: "niemetal", p: "polmetal", g: "gaz" };

/** Początki okresów (Z pierwszego pierwiastka) – okres 1 od Z = 1, …, okres 7 od Z = 87. */
const START_OKRESU = [1, 3, 11, 19, 37, 55, 87, 119];

function polozenie(z: number): { g: number | null; o: number; f?: "La" | "Ac"; kol: number; wiersz: number } {
  let o = 1;
  while (z >= START_OKRESU[o]!) o++;
  const i = z - START_OKRESU[o - 1]!; // pozycja w okresie od 0
  if (o === 1) return z === 1 ? { g: 1, o, kol: 1, wiersz: 1 } : { g: 18, o, kol: 18, wiersz: 1 };
  if (o <= 3) {
    const g = i < 2 ? i + 1 : i + 11;
    return { g, o, kol: g, wiersz: o };
  }
  if (o <= 5) return { g: i + 1, o, kol: i + 1, wiersz: o };
  // okresy 6 i 7: dwa pierwsze w grupach 1–2, potem 15 lantanowców/aktynowców, potem grupy 4–18
  if (i < 2) return { g: i + 1, o, kol: i + 1, wiersz: o };
  if (i < 17) return { g: null, o, f: o === 6 ? "La" : "Ac", kol: 3 + (i - 2), wiersz: o === 6 ? 8 : 9 };
  const g = i - 13;
  return { g, o, kol: g, wiersz: o };
}

export const PIERWIASTKI: Pierwiastek[] = DANE.trim()
  .split("\n")
  .map((line) => {
    const [zs, s, n, m, r, en, pr] = line.trim().split(/\s+/) as [string, string, string, string, string, string, string];
    const z = Number(zs);
    return {
      z,
      s,
      n,
      m,
      r: RODZAJ[r]!,
      en: en === "-" ? undefined : Number(en),
      enT: en === "-" ? undefined : en.replace(".", ","),
      pr: pr === "-" ? undefined : Number(pr),
      przew: z >= 104 || undefined,
      ...polozenie(z),
    };
  });

export const PO_Z = (z: number): Pierwiastek | undefined => PIERWIASTKI[z - 1];

/** Pierwiastek w danym miejscu rysunku (kolumna 1–18, wiersz 1–9). */
const SIATKA = new Map<string, Pierwiastek>(PIERWIASTKI.map((p) => [`${p.kol}:${p.wiersz}`, p]));
export const wKratce = (kol: number, wiersz: number) => SIATKA.get(`${kol}:${wiersz}`);

/** Grupy główne (1, 2, 13–18) – tylko dla nich liczymy elektrony walencyjne z numeru grupy. */
export const glowna = (g: number | null) => g !== null && (g <= 2 || g >= 13);

export function walencyjne(p: Pierwiastek): number | null {
  if (!glowna(p.g)) return null;
  if (p.z === 2) return 2;
  return p.g! <= 2 ? p.g! : p.g! - 10;
}

/** Nazwy rodzin (grup głównych). Wodór do litowców nie należy. */
const RODZINY: Record<number, [string, string]> = {
  1: ["litowiec", "litowce"],
  2: ["berylowiec", "berylowce"],
  13: ["borowiec", "borowce"],
  14: ["węglowiec", "węglowce"],
  15: ["azotowiec", "azotowce"],
  16: ["tlenowiec", "tlenowce"],
  17: ["fluorowiec", "fluorowce"],
  18: ["helowiec", "helowce"],
};
export const rodzina = (p: Pierwiastek) => (p.z === 1 || p.g === null ? null : (RODZINY[p.g]?.[0] ?? null));
export const rodzinaGrupy = (g: number) => RODZINY[g]?.[1] ?? null;

/** Opisy rodzin z lekcji (grupy 1, 2, 17, 18). */
export const RODZINY_LEKCJI: { g: number; nazwa: string; opis: string }[] = [
  { g: 1, nazwa: "litowce", opis: "metale alkaliczne (bez wodoru)" },
  { g: 2, nazwa: "berylowce", opis: "metale ziem alkalicznych" },
  { g: 17, nazwa: "fluorowce", opis: "aktywne niemetale" },
  { g: 18, nazwa: "helowce", opis: "gazy szlachetne" },
];

export function nazwaRodzaju(r: Rodzaj, metaloidy: boolean, liczbaMnoga = false): string {
  if (r === "metal") return liczbaMnoga ? "metale" : "metal";
  if (r === "niemetal") return liczbaMnoga ? "niemetale" : "niemetal";
  if (r === "gaz") return liczbaMnoga ? "gazy szlachetne" : "gaz szlachetny";
  if (metaloidy) return liczbaMnoga ? "metaloidy (półmetale)" : "metaloid (półmetal)";
  return liczbaMnoga ? "półmetale" : "półmetal";
}

/** Wartościowości z lekcji „Wartościowość pierwiastków” (tabela-niezbędnik). */
export const WARTOSCIOWOSC: Record<string, { w: string; uwaga: string }> = {
  H: { w: "I", uwaga: "stała" },
  Li: { w: "I", uwaga: "stała" },
  Na: { w: "I", uwaga: "stała" },
  K: { w: "I", uwaga: "stała" },
  Rb: { w: "I", uwaga: "stała" },
  Cs: { w: "I", uwaga: "stała" },
  Fr: { w: "I", uwaga: "stała" },
  Be: { w: "II", uwaga: "stała" },
  Mg: { w: "II", uwaga: "stała" },
  Ca: { w: "II", uwaga: "stała" },
  Sr: { w: "II", uwaga: "stała" },
  Ba: { w: "II", uwaga: "stała" },
  Ra: { w: "II", uwaga: "stała" },
  B: { w: "III", uwaga: "stała" },
  Al: { w: "III", uwaga: "stała" },
  F: { w: "I", uwaga: "z wodorem i metalami" },
  Cl: { w: "I", uwaga: "z wodorem i metalami" },
  Br: { w: "I", uwaga: "z wodorem i metalami" },
  I: { w: "I", uwaga: "z wodorem i metalami" },
  O: { w: "II", uwaga: "stała w szkolnych związkach" },
  C: { w: "II, IV", uwaga: "zmienna" },
  N: { w: "III, V", uwaga: "zmienna" },
  P: { w: "V", uwaga: "w związkach szkolnych" },
  S: { w: "II, IV, VI", uwaga: "zmienna" },
};

/** Klucz do wartościowości z numeru grupy (lekcja: 1 → I, 2 → II, 13 → III, 17 → 18 − 17 = I). */
export const KLUCZ_WARTOSCIOWOSCI: { g: number; w: string; jak: string }[] = [
  { g: 1, w: "I", jak: "grupa 1 → I" },
  { g: 2, w: "II", jak: "grupa 2 → II" },
  { g: 13, w: "III", jak: "grupa 13 → III" },
  { g: 17, w: "I", jak: "grupa 17 → 18 − 17 = I" },
];

/** Krótkie uwagi do karty pierwiastka (zgodne z lekcjami). */
export function uwaga(p: Pierwiastek): string | null {
  if (p.przew) return "otrzymano tylko pojedyncze atomy – charakter przewidywany";
  switch (p.s) {
    case "H":
      return "niemetal – gaz, choć stoi nad litowcami";
    case "Hg":
      return "jedyny metal ciekły w 20 °C";
    case "Br":
      return "jedyny niemetal ciekły w 20 °C";
    case "Si":
      return "półprzewodnik – podstawa elektroniki";
    case "C":
      return "grafit (odmiana węgla) przewodzi prąd";
    case "At":
      return "promieniotwórczy; tablice liczą go do niemetali albo półmetali";
  }
  if (p.m.startsWith("[")) return "[ ] – liczba masowa najtrwalszego izotopu";
  return null;
}

/** Linia schodkowa między metalami a półmetalami/niemetalami (współrzędne siatki: kolumna−1, wiersz−1). */
export const SCHODKI: [number, number][] = [
  [12, 1],
  [12, 2],
  [13, 2],
  [13, 4],
  [14, 4],
  [14, 5],
  [16, 5],
  [16, 6],
];

/** Skala elektroujemności do mapy (0,7 – frans … 3,98 – fluor). */
export const EN_MIN = 0.7;
export const EN_MAX = 4.0;
/** Skala promieni do kółek (największy w tabeli: Cs 265 pm). */
export const PR_MAX = 270;

/** Proste łamanie tekstu na wiersze o długości ok. `max` znaków. */
export function zawin(tekst: string, max: number): string[] {
  const slowa = tekst.split(" ");
  const out: string[] = [];
  let cur = "";
  for (const w of slowa) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= max) cur += " " + w;
    else {
      out.push(cur);
      cur = w;
    }
  }
  if (cur) out.push(cur);
  return out;
}

/** Przybliżona szerokość napisu (Inter) – do dopasowania tekstu w SVG. */
export const szer = (tekst: string, fs: number, bold = false) => tekst.length * fs * (bold ? 0.6 : 0.55);
