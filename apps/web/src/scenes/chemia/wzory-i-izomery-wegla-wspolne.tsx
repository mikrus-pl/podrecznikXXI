/**
 * Dane i geometria dla sceny `chemia/wzory-i-izomery-wegla` (zespół: C2) – czyste funkcje, bez three.js i bez Reacta.
 *
 * Cząsteczka = łańcuch atomów ciężkich (C albo O) zapisany napisem, np. "CCCC" (butan), "CCCCO" (butan-1-ol),
 * "CCOCC" (etoksyetan), plus jednoatomowe podstawniki (–CH₃ albo –OH) przy wskazanych atomach łańcucha.
 * Z tego opisu liczone są: atomy wodoru (C ma 4 wiązania, O – 2), wzór sumaryczny i cztery układy atomów:
 *   m – model przestrzenny w angstremach: atomy leżą w węzłach sieci diamentu, więc każdy kąt między wiązaniami
 *       wynosi 109,47°, a łańcuch jest zygzakiem (konformacja naprzemianległa); długości wiązań: C–C 1,54 Å,
 *       C–O 1,43 Å, C–H 1,09 Å, O–H 0,96 Å (kąty przy tlenie przyjęte jak przy węglu – uproszczenie);
 *   s – wzór strukturalny (płaska kratka: wszystkie atomy i wszystkie kreski);
 *   p – wzór półstrukturalny (grupy CH₃, CH₂, CH, C, OH, O w kratce);
 *   k – wzór szkieletowy (zygzak 120°, wierzchołek = atom C).
 * Nazwy systematyczne i temperatury wrzenia są danymi (zgodne z lekcjami `izomeria-konstytucyjna`
 * i `powtorka-wstep-do-chemii-organicznej`; pozostałe wartości – tablicowe, zaokrąglone).
 */

export type V3 = [number, number, number];
export type P2 = [number, number];

export interface AtomCz {
  el: "C" | "O" | "H";
  /** atom ciężki, do którego przyczepiony jest ten H (dla C i O: −1) */
  rodzic: number;
  /** liczba atomów H przy atomie ciężkim */
  nH: number;
  /** numer w łańcuchu (0, 1, 2…) albo −1 dla podstawnika i H; parzysty = dolny wierzchołek zygzaka */
  wLancuchu: number;
  /** ile atomów ciężkich jest przyczepionych z boku (podstawniki) */
  boczne: number;
  m: V3;
  s: P2;
  p: P2;
  k: P2;
}

export interface Czasteczka {
  id: string;
  nazwa: string;
  /** nazwa zwyczajowa albo druga nazwa – w nawiasie */
  inna?: string;
  klasa: "alkan" | "alkohol" | "eter";
  /** temperatura wrzenia w °C (napis po polsku) */
  tw?: string;
  /** wzór półstrukturalny w jednej linii, zapis `_{}` */
  pol: string;
  atomy: AtomCz[];
  wiazania: [number, number][];
  /** liczba atomów ciężkich (stoją na początku tablicy `atomy`) */
  ciezkie: number;
  /** atomy łańcucha głównego w kolejności lokantów 1, 2, 3… */
  lokanty: number[];
  /** opis łańcucha głównego do panelu */
  rdzen: string;
  liczba: { C: number; H: number; O: number };
  /** wzór sumaryczny w zapisie `_{}` */
  wzor: string;
}

interface Opis {
  id: string;
  nazwa: string;
  inna?: string;
  klasa: Czasteczka["klasa"];
  tw?: string;
  pol: string;
  lancuch: string;
  /** podstawniki: [numer atomu łańcucha od 0, pierwiastek] */
  pod?: [number, "C" | "O"][];
  /** numery atomów łańcucha (od 0) w kolejności lokantów; domyślnie wszystkie C od lewej */
  lok?: number[];
  rdzen: string;
}

const A = Math.sqrt(2 / 3);
const B = 1 / Math.sqrt(3);
/** Cztery kierunki wiązań czworościanu w układzie ekranu (X w prawo, Y w górę, Z do widza). */
const T: V3[] = [
  [A, B, 0],
  [-A, B, 0],
  [0, -B, A],
  [0, -B, -A],
];
const DL: Record<string, number> = { CC: 1.54, CO: 1.43, OC: 1.43, CH: 1.09, OH: 0.96, OO: 1.45 };

const add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

function zbuduj(o: Opis): Czasteczka {
  const n = o.lancuch.length;
  type Ciezki = { el: "C" | "O"; par: number; m: V3; zajete: number[]; s: P2; p: P2; k: P2; wL: number; boczne: number };
  const c: Ciezki[] = [];
  const wi: [number, number][] = [];
  // łańcuch: atom parzysty wiąże wzdłuż +T, nieparzysty wzdłuż −T; wiązanie k–(k+1) zajmuje gniazdo 0 (k parzyste) albo 1
  for (let k = 0; k < n; k++) {
    const el = o.lancuch[k] as "C" | "O";
    let m: V3 = [0, 0, 0];
    if (k > 0) {
      const prev = c[k - 1]!;
      const d = DL[prev.el + el] ?? 1.5;
      m = (k - 1) % 2 === 0 ? add(prev.m, T[0]!, d) : add(prev.m, T[1]!, -d);
    }
    const zajete: number[] = [];
    if (k > 0) zajete.push((k - 1) % 2 === 0 ? 0 : 1);
    if (k < n - 1) zajete.push(k % 2 === 0 ? 0 : 1);
    c.push({ el, par: k % 2, m, zajete, s: [k, 0], p: [k, 0], k: [k * 0.866, k % 2 ? -0.5 : 0], wL: k, boczne: 0 });
    if (k > 0) wi.push([k - 1, k]);
  }
  // podstawniki: gniazda 2 i 3; na rysunkach płaskich – przy dolnym wierzchołku w dół, przy górnym w górę
  const naAtomie = new Map<number, number>();
  (o.pod ?? []).forEach(([k]) => naAtomie.set(k, (naAtomie.get(k) ?? 0) + 1));
  const ktory = new Map<number, number>();
  (o.pod ?? []).forEach(([k, el]) => {
    const rod = c[k]!;
    const i = ktory.get(k) ?? 0;
    ktory.set(k, i + 1);
    const dwa = (naAtomie.get(k) ?? 1) > 1;
    const gn = 2 + i;
    const znak = rod.par === 0 ? 1 : -1;
    const m = add(rod.m, T[gn]!, znak * (DL[rod.el + el] ?? 1.5));
    rod.zajete.push(gn);
    rod.boczne++;
    // kierunek na płaskich rysunkach: +1 = w dół ekranu
    const dy = dwa ? (i === 0 ? -1 : 1) : rod.par === 0 ? 1 : -1;
    const kx = dwa ? (i === 0 ? -0.5 : 0.5) : 0;
    const ky = (rod.par === 0 ? 1 : -1) * (dwa ? 0.866 : 1);
    c.push({ el, par: 1 - rod.par, m, zajete: [gn], s: [k, dy * 1.2], p: [k, dy], k: [rod.k[0] + kx, rod.k[1] + ky], wL: -1, boczne: 0 });
    wi.push([k, c.length - 1]);
  });

  const atomy: AtomCz[] = c.map((a) => ({ el: a.el, rodzic: -1, nH: 0, wLancuchu: a.wL, boczne: a.boczne, m: a.m, s: a.s, p: a.p, k: a.k }));
  const ciezkie = atomy.length;
  c.forEach((a, i) => {
    const wart = a.el === "C" ? 4 : 2;
    const ile = wart - a.zajete.length;
    const wolne = [0, 1, 2, 3].filter((g) => !a.zajete.includes(g));
    const znak = a.par === 0 ? 1 : -1;
    // po której stronie (na płaskim rysunku) stoi podstawnik tego atomu łańcucha: −1 góra, +1 dół, 0 brak
    const boki = c.filter((b, j) => j >= n && wi.some(([x, y]) => x === i && y === j)).map((b) => Math.sign(b.s[1]));
    let wachlarz = 0;
    for (let h = 0; h < ile; h++) {
      const gn = wolne[h]!;
      const m = add(a.m, T[gn]!, znak * (DL[a.el + "H"] ?? 1));
      let s: P2;
      if (a.wL >= 0) {
        if (gn < 2) s = [a.wL === 0 ? -1 : a.wL + 1, 0];
        else if (boki.length === 0) s = [a.wL, gn === 2 ? -1 : 1];
        else s = [a.wL, -boki[0]!];
      } else if (a.el === "O") {
        s = [a.s[0], a.s[1] * (2.2 / 1.2)];
      } else {
        // –CH₃ z boku: trzy H wachlarzem
        const d = Math.sign(a.s[1]);
        const w = [
          [-0.8, 0.65],
          [0, 1.0],
          [0.8, 0.65],
        ][wachlarz++]!;
        s = [a.s[0] + w[0]!, a.s[1] + d * w[1]!];
      }
      atomy.push({ el: "H", rodzic: i, nH: 0, wLancuchu: -1, boczne: 0, m, s, p: a.p, k: a.k });
      wi.push([i, atomy.length - 1]);
      atomy[i]!.nH++;
    }
  });

  const liczba = { C: 0, H: 0, O: 0 };
  atomy.forEach((a) => liczba[a.el]++);
  const idx = (x: number) => (x > 1 ? `_{${x}}` : "");
  const wzor = `C${idx(liczba.C)}H${idx(liczba.H)}${liczba.O ? `O${idx(liczba.O)}` : ""}`;
  const lokanty = o.lok ?? c.map((a, i) => (a.wL >= 0 && a.el === "C" ? i : -1)).filter((i) => i >= 0);
  return { id: o.id, nazwa: o.nazwa, inna: o.inna, klasa: o.klasa, tw: o.tw, pol: o.pol, atomy, wiazania: wi, ciezkie, lokanty, rdzen: o.rdzen, liczba, wzor };
}

const OPISY: Opis[] = [
  // C4H10
  { id: "butan", nazwa: "butan", klasa: "alkan", tw: "−0,5", lancuch: "CCCC", pol: "CH_{3}–CH_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch prosty: 4 C" },
  { id: "2-metylopropan", nazwa: "2-metylopropan", klasa: "alkan", tw: "−11,7", lancuch: "CCC", pod: [[1, "C"]], pol: "CH_{3}–CH(CH_{3})–CH_{3}", rdzen: "łańcuch główny 3 C, –CH_{3} przy C2" },
  // C5H12
  { id: "pentan", nazwa: "pentan", klasa: "alkan", tw: "36", lancuch: "CCCCC", pol: "CH_{3}–CH_{2}–CH_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch prosty: 5 C" },
  { id: "2-metylobutan", nazwa: "2-metylobutan", klasa: "alkan", tw: "28", lancuch: "CCCC", pod: [[1, "C"]], pol: "CH_{3}–CH(CH_{3})–CH_{2}–CH_{3}", rdzen: "łańcuch główny 4 C, –CH_{3} przy C2" },
  { id: "2,2-dimetylopropan", nazwa: "2,2-dimetylopropan", klasa: "alkan", tw: "9,5", lancuch: "CCC", pod: [[1, "C"], [1, "C"]], pol: "C(CH_{3})_{4}", rdzen: "łańcuch główny 3 C, dwie –CH_{3} przy C2" },
  // C6H14
  { id: "heksan", nazwa: "heksan", klasa: "alkan", tw: "69", lancuch: "CCCCCC", pol: "CH_{3}–CH_{2}–CH_{2}–CH_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch prosty: 6 C" },
  { id: "2-metylopentan", nazwa: "2-metylopentan", klasa: "alkan", tw: "60", lancuch: "CCCCC", pod: [[1, "C"]], pol: "CH_{3}–CH(CH_{3})–CH_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch główny 5 C, –CH_{3} przy C2" },
  { id: "3-metylopentan", nazwa: "3-metylopentan", klasa: "alkan", tw: "63", lancuch: "CCCCC", pod: [[2, "C"]], pol: "CH_{3}–CH_{2}–CH(CH_{3})–CH_{2}–CH_{3}", rdzen: "łańcuch główny 5 C, –CH_{3} przy C3" },
  { id: "2,2-dimetylobutan", nazwa: "2,2-dimetylobutan", klasa: "alkan", tw: "50", lancuch: "CCCC", pod: [[1, "C"], [1, "C"]], pol: "CH_{3}–C(CH_{3})_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch główny 4 C, dwie –CH_{3} przy C2" },
  { id: "2,3-dimetylobutan", nazwa: "2,3-dimetylobutan", klasa: "alkan", tw: "58", lancuch: "CCCC", pod: [[1, "C"], [2, "C"]], pol: "CH_{3}–CH(CH_{3})–CH(CH_{3})–CH_{3}", rdzen: "łańcuch główny 4 C, –CH_{3} przy C2 i C3" },
  // C4H10O – 4 alkohole
  { id: "butan-1-ol", nazwa: "butan-1-ol", klasa: "alkohol", tw: "118", lancuch: "CCCCO", lok: [3, 2, 1, 0], pol: "CH_{3}–CH_{2}–CH_{2}–CH_{2}–OH", rdzen: "łańcuch 4 C, –OH przy C1" },
  { id: "butan-2-ol", nazwa: "butan-2-ol", klasa: "alkohol", tw: "100", lancuch: "CCCC", pod: [[1, "O"]], pol: "CH_{3}–CH(OH)–CH_{2}–CH_{3}", rdzen: "łańcuch 4 C, –OH przy C2" },
  { id: "2-metylopropan-1-ol", nazwa: "2-metylopropan-1-ol", klasa: "alkohol", tw: "108", lancuch: "CCCO", pod: [[1, "C"]], lok: [2, 1, 0], pol: "CH_{3}–CH(CH_{3})–CH_{2}–OH", rdzen: "łańcuch 3 C, –OH przy C1, –CH_{3} przy C2" },
  { id: "2-metylopropan-2-ol", nazwa: "2-metylopropan-2-ol", klasa: "alkohol", tw: "82", lancuch: "CCC", pod: [[1, "C"], [1, "O"]], pol: "(CH_{3})_{3}C–OH", rdzen: "łańcuch 3 C, –OH i –CH_{3} przy C2" },
  // C4H10O – 3 etery
  { id: "etoksyetan", nazwa: "etoksyetan", inna: "eter dietylowy", klasa: "eter", tw: "35", lancuch: "CCOCC", lok: [], pol: "CH_{3}–CH_{2}–O–CH_{2}–CH_{3}", rdzen: "tlen między dwiema grupami etylowymi" },
  { id: "1-metoksypropan", nazwa: "1-metoksypropan", inna: "eter metylowo-propylowy", klasa: "eter", tw: "39", lancuch: "COCCC", lok: [2, 3, 4], pol: "CH_{3}–O–CH_{2}–CH_{2}–CH_{3}", rdzen: "łańcuch 3 C, CH_{3}–O– przy C1" },
  { id: "2-metoksypropan", nazwa: "2-metoksypropan", inna: "eter izopropylowo-metylowy", klasa: "eter", tw: "31", lancuch: "COCC", pod: [[2, "C"]], lok: [3, 2, 4], pol: "CH_{3}–O–CH(CH_{3})–CH_{3}", rdzen: "łańcuch 3 C, CH_{3}–O– przy C2" },
  // C2H6O
  { id: "etanol", nazwa: "etanol", klasa: "alkohol", tw: "78", lancuch: "CCO", lok: [1, 0], pol: "CH_{3}–CH_{2}–OH", rdzen: "łańcuch 2 C, grupa –OH" },
  { id: "eter-dimetylowy", nazwa: "eter dimetylowy", inna: "metoksymetan", klasa: "eter", tw: "−24", lancuch: "COC", lok: [], pol: "CH_{3}–O–CH_{3}", rdzen: "tlen między dwiema grupami –CH_{3}" },
  // C3H8O
  { id: "propan-1-ol", nazwa: "propan-1-ol", klasa: "alkohol", tw: "97", lancuch: "CCCO", lok: [2, 1, 0], pol: "CH_{3}–CH_{2}–CH_{2}–OH", rdzen: "łańcuch 3 C, –OH przy C1" },
  { id: "propan-2-ol", nazwa: "propan-2-ol", klasa: "alkohol", tw: "82", lancuch: "CCC", pod: [[1, "O"]], pol: "CH_{3}–CH(OH)–CH_{3}", rdzen: "łańcuch 3 C, –OH przy C2" },
  { id: "metoksyetan", nazwa: "metoksyetan", inna: "eter etylowo-metylowy", klasa: "eter", tw: "7", lancuch: "COCC", lok: [2, 3], pol: "CH_{3}–O–CH_{2}–CH_{3}", rdzen: "tlen między –CH_{3} a –CH_{2}CH_{3}" },
  // pułapka zgiętego łańcucha: 2-metylobutan z łańcuchem zapisanym od C4 (–CH₃ przy dolnym wierzchołku)
  { id: "pulapka", nazwa: "2-metylobutan", klasa: "alkan", tw: "28", lancuch: "CCCC", pod: [[2, "C"]], lok: [3, 2, 1, 0], pol: "CH_{3}–CH(CH_{3})–CH_{2}–CH_{3}", rdzen: "łańcuch główny 4 C, –CH_{3} przy C2" },
];

export const CZASTECZKI: Record<string, Czasteczka> = Object.fromEntries(OPISY.map((o) => [o.id, zbuduj(o)]));

/** Komplety izomerów konstytucyjnych (kolejność jak w strategii „skracania łańcucha” z lekcji). */
export const GRUPY: Record<string, string[]> = {
  C4H10: ["butan", "2-metylopropan"],
  C5H12: ["pentan", "2-metylobutan", "2,2-dimetylopropan"],
  C6H14: ["heksan", "2-metylopentan", "3-metylopentan", "2,2-dimetylobutan", "2,3-dimetylobutan"],
  C4H10O: ["butan-1-ol", "butan-2-ol", "2-metylopropan-1-ol", "2-metylopropan-2-ol", "etoksyetan", "1-metoksypropan", "2-metoksypropan"],
  C2H6O: ["etanol", "eter-dimetylowy"],
  C3H8O: ["propan-1-ol", "propan-2-ol", "metoksyetan"],
};

/**
 * Cztery rysunki 2-metylobutanu z lekcji o izomerii (te same atomy: indeksy 0–3 = C4, C3, C2, C1 łańcucha
 * głównego, 4 = boczna –CH₃ przy C2) w kratce wzoru półstrukturalnego + ustawienie modelu, które daje ten widok.
 */
export const RYSUNKI: { p: P2[]; obrot: number; przewrot: number; skret: number }[] = [
  { p: [[3, 0], [2, 0], [1, 0], [0, 0], [1, 1]], obrot: 180, przewrot: 0, skret: 0 },
  { p: [[0, 0], [1, 0], [2, 0], [3, 0], [2, 1]], obrot: 0, przewrot: 0, skret: 0 },
  { p: [[3, 0], [2, 0], [1, 0], [0, 0], [1, -1]], obrot: 180, przewrot: 180, skret: 0 },
  { p: [[2, -1], [1, -1], [1, 0], [0, 0], [2, 0]], obrot: 180, przewrot: 0, skret: 120 },
];

/** Napis grupy we wzorze półstrukturalnym: CH₃, CH₂, CH, C, OH, O. */
export function grupa(a: AtomCz): string {
  if (a.el === "O") return a.nH ? "OH" : "O";
  return a.nH === 0 ? "C" : a.nH === 1 ? "CH" : `CH_{${a.nH}}`;
}

/** Obrót części cząsteczki po stronie atomu `b` wokół wiązania a–b o kąt (stopnie) – swobodny obrót wokół C–C. */
export function skrec(cz: Czasteczka, a: number, b: number, katStopnie: number): V3[] {
  const m = cz.atomy.map((x) => x.m);
  if (Math.abs(katStopnie) < 1e-6) return m;
  const strona = new Set<number>([b]);
  const kolejka = [b];
  while (kolejka.length) {
    const x = kolejka.pop()!;
    for (const [u, v] of cz.wiazania) {
      const y = u === x ? v : v === x ? u : -1;
      if (y < 0 || y === a || strona.has(y)) continue;
      strona.add(y);
      kolejka.push(y);
    }
  }
  const A0 = m[a]!;
  const os: V3 = [m[b]![0] - A0[0], m[b]![1] - A0[1], m[b]![2] - A0[2]];
  const L = Math.hypot(os[0], os[1], os[2]) || 1;
  const k: V3 = [os[0] / L, os[1] / L, os[2] / L];
  const t = (katStopnie * Math.PI) / 180;
  const cs = Math.cos(t);
  const sn = Math.sin(t);
  return m.map((p, i) => {
    if (!strona.has(i)) return p;
    const v: V3 = [p[0] - A0[0], p[1] - A0[1], p[2] - A0[2]];
    const kv: V3 = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
    const kd = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
    return [A0[0] + v[0] * cs + kv[0] * sn + k[0] * kd * (1 - cs), A0[1] + v[1] * cs + kv[1] * sn + k[1] * kd * (1 - cs), A0[2] + v[2] * cs + kv[2] * sn + k[2] * kd * (1 - cs)] as V3;
  });
}

/** Widok modelu: obrót wokół osi pionowej (stopnie), potem wokół poziomej, na końcu stałe pochylenie kamery. */
export function rzut(p: V3, obrot: number, przewrot: number): { x: number; y: number; z: number } {
  const ry = ((obrot - 20) * Math.PI) / 180;
  const rx = (przewrot * Math.PI) / 180;
  const x1 = p[0] * Math.cos(ry) + p[2] * Math.sin(ry);
  const z1 = -p[0] * Math.sin(ry) + p[2] * Math.cos(ry);
  const y2 = p[1] * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = p[1] * Math.sin(rx) + z1 * Math.cos(rx);
  const t = (14 * Math.PI) / 180;
  const y3 = y2 * Math.cos(t) - z2 * Math.sin(t);
  const z3 = y2 * Math.sin(t) + z2 * Math.cos(t);
  return { x: x1, y: -y3, z: z3 };
}
