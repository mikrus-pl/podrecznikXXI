// Współrzędne w Å. Idealizowane kąty, bez obliczania energii konformeru.
type Punkt = [number, number, number];
type Symbol = "C" | "O" | "H" | "N";
export interface Atom {
  symbol: Symbol;
  p: Punkt;
  /** Pozycja na płaskim wzorze strukturalnym kwasu. */
  wzor?: Punkt;
}
export interface Czasteczka {
  atomy: Atom[];
  wiazania: { a: number; b: number; rzad: 1 | 2 }[];
}

const suma = (a: Punkt, b: Punkt): Punkt => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const razy = (a: Punkt, k: number): Punkt => [a[0] * k, a[1] * k, a[2] * k];
const jednostkowy = (p: Punkt) => razy(p, 1 / Math.hypot(...p));
const normalna = (a: Punkt, b: Punkt): Punkt => jednostkowy([
  a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0],
]);
const kierunek = (kat: number): Punkt => [Math.cos(kat), Math.sin(kat), 0];

function szkielet(symbol: Symbol, wzor?: Punkt) {
  const atomy: Atom[] = [{ symbol, p: [0, 0, 0], wzor }];
  const wiazania: Czasteczka["wiazania"] = [];
  function dodaj(a: number, el: Symbol, kier: Punkt, d: number, poz?: Punkt, rzad: 1 | 2 = 1) {
    const b = atomy.length;
    atomy.push({ symbol: el, p: suma(atomy[a]!.p, razy(kier, d)), wzor: poz });
    wiazania.push({ a, b, rzad });
    return b;
  }
  return { atomy, wiazania, dodaj };
}

// Trzy pozostałe wiązania węgla sp³ wokół osi prowadzącej od poprzedniego atomu.
function trojka(os: Punkt, faza: number): Punkt[] {
  const u = normalna(os, Math.abs(os[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1]);
  const v = normalna(os, u);
  return [0, 1, 2].map((i) => {
    const t = faza + i * 2 * Math.PI / 3;
    const promien = Math.sqrt(8) / 3;
    return suma(razy(os, 1 / 3), suma(razy(u, promien * Math.cos(t)), razy(v, promien * Math.sin(t))));
  });
}

export function kwas(n: number): Czasteczka {
  if (!Number.isInteger(n) || n < 1 || n > 4) throw new RangeError("Liczba atomów C musi być od 1 do 4.");
  const { atomy, wiazania, dodaj } = szkielet("C", [0, 0, 0]);
  const polowa = Math.acos(1 / 3) / 2;
  // Wszystkie atomy grupy COOH leżą w jednej płaszczyźnie.
  dodaj(0, "O", kierunek(-polowa - Math.PI / 3), 1.22, [0, -1, 0], 2);
  const o = dodaj(0, "O", kierunek(-polowa + Math.PI / 3), 1.36, [1, 0, 0]);
  dodaj(o, "H", kierunek(-polowa - Math.PI / 15), 0.97, [2, 0, 0]);

  let poprzedni = 0;
  const os = (i: number) => kierunek(Math.PI + (i % 2 ? -polowa : polowa));
  if (n === 1) dodaj(0, "H", os(1), 1.1, [-1, 0, 0]);
  for (let i = 1; i < n; i++) {
    const c = dodaj(poprzedni, "C", os(i), 1.53, [-i, 0, 0]);
    // Kierunek kolejnego C (lub końcowego H) i dwa wiązania z przodu i z tyłu płaszczyzny.
    const bok = razy(suma(os(i), razy(os(i + 1), -1)), 0.5);
    for (const znak of [-1, 1]) {
      dodaj(c, "H", suma(bok, [0, 0, znak * Math.sqrt(2 / 3)]), 1.09, [-i, znak, 0]);
    }
    if (i === n - 1) dodaj(c, "H", os(i + 1), 1.09, [-n, 0, 0]);
    poprzedni = c;
  }
  return { atomy, wiazania };
}

export const AMINY = [
  { nazwa: "amoniak", wzor: "NH₃", przyN: 0 },
  { nazwa: "metyloamina", wzor: "CH₃NH₂", przyN: 1 },
  { nazwa: "dimetyloamina", wzor: "(CH₃)₂NH", przyN: 2 },
  { nazwa: "trimetyloamina", wzor: "(CH₃)₃N", przyN: 3 },
  { nazwa: "tert-butyloamina", wzor: "(CH₃)₃C–NH₂", przyN: 1 },
] as const;

export function amina(indeks: number): Czasteczka {
  const { atomy, wiazania, dodaj } = szkielet("N");
  const metylo = (rodzic: number, os: Punkt, faza: number) => {
    const c = dodaj(rodzic, "C", os, rodzic === 0 ? 1.47 : 1.54);
    for (const kier of trojka(os, faza)) dodaj(c, "H", kier, 1.09);
  };
  // Piramida trygonalna. Kąt między każdą parą wiązań przy N wynosi 108°.
  const z = Math.sqrt((1 + 2 * Math.cos(108 * Math.PI / 180)) / 3);
  for (let i = 0; i < 3; i++) {
    const kat = Math.PI + i * 2 * Math.PI / 3;
    const kier: Punkt = [Math.cos(kat) * Math.sqrt(1 - z * z), Math.sin(kat) * Math.sqrt(1 - z * z), z];
    if (i >= AMINY[indeks]!.przyN) {
      dodaj(0, "H", kier, 1.01);
    } else if (indeks === 4) {
      const c = dodaj(0, "C", kier, 1.47);
      for (const galaz of trojka(kier, Math.PI / 2)) metylo(c, galaz, Math.PI / 6);
    } else {
      metylo(0, kier, Math.PI / 2);
    }
  }
  return { atomy, wiazania };
}

export function rzut([x, y, z]: Punkt, pion: number, poziom: number, obrot: number): Punkt {
  const v = y * Math.sin(pion) + z * Math.cos(pion);
  const u = x * Math.cos(poziom) + v * Math.sin(poziom);
  const w = y * Math.cos(pion) - z * Math.sin(pion);
  return [
    u * Math.cos(obrot) - w * Math.sin(obrot),
    u * Math.sin(obrot) + w * Math.cos(obrot),
    v * Math.cos(poziom) - x * Math.sin(poziom),
  ];
}
