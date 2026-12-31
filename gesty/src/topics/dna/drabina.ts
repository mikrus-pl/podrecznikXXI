import type * as THREE from 'three';
import { V } from '../../playground/objects/shapes';

/**
 * Gdzie leży każdy atom drabiny. Zwykle jest skręcona i zapięta; pokaz ją rozkręca, rozpina jak suwak i robi z jednej dwie.
 * Długości w ångströmach, a wynik w jednostkach sceny.
 */
export const COUNT = 39, PAIR = 15, MIDDLE = 19;
export const TWIST = (34.5 * Math.PI) / 180, RISE = 3.38;
/** 1 jednostka = 46 Å. */
export const A = 1 / 46;
/** Rozkręcony bok się prostuje, więc szczeble są od siebie dalej, a kawałki boku obracają się o ten kąt. */
export const FLAT = 6;
const LEAN = 1.02;
/** Ta para także w skręconej drabinie stoi przodem do widza pokazu, więc rozkręcanie idzie od niej w górę i w dół. */
export const STILL = 18;
const FACE = (STILL - PAIR) * TWIST;
/** Skąd patrzy widz pokazu i co ma po prawej. */
export const FRONT = V(-Math.cos(FACE), 0, Math.sin(FACE)), RIGHT = V(Math.sin(FACE), 0, Math.cos(FACE));
/** Wysokość, na której leży para `PAIR`: ona nie rusza się z miejsca. */
export const HOME = (PAIR - MIDDLE) * RISE * A;

/** Rozpięcie: jak daleko odchodzą połówki i na ilu szczeblach. Nowy kawałek jest w drodze, gdy kopiowanie mija tyle szczebli. */
const OUT = 15.6, SPREAD = 4, JOIN = 2.6;
/** Oś atomu C1', wokół której prostuje się bok, i środek boku. */
const ROOT = -2.479, RAIL = 8;

export interface Atom {
  el: string; name: string;
  /** Miejsce w układzie swojej litery. */
  at: THREE.Vector3;
  pair: number; strand: number;
  /** Do której drabiny należy: stara połówka do swojej, nowa do tej, do której się dołącza. */
  side: number;
  /** Bok drabiny, a nie litera. */
  rail: boolean;
}

export const step = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };

export function ladder() {
  const row = () => new Float64Array(COUNT);
  const turnC = row(), turnS = row(), high = row(), leanC = row(), leanS = row(), out = row(), tiltC = row(), tiltS = row(), loose = row(), angle = row();
  /** `upper`, `lower`: jak bardzo rozkręcona jest góra i dół; `fork`: szczeble powyżej są rozpięte, a te powyżej `dock` mają już nowe litery; `apart`: dodatkowe odsunięcie obu drabin. */
  const now = { time: 0, calm: 1, upper: 0, lower: 0, fork: COUNT, dock: COUNT, apart: 0 };

  /** Ustawia szczeble według `now`; raz na klatkę. */
  const set = () => {
    for (let i = 0; i < COUNT - 1; i++) loose[i] = now.lower + (now.upper - now.lower) * step((i + 2 - STILL) / 3);
    loose[COUNT - 1] = loose[COUNT - 2];
    angle[STILL] = FACE;
    high[PAIR] = (PAIR - MIDDLE) * RISE;
    const twist = (i: number) => TWIST * (1 - loose[i]), rise = (i: number) => RISE + (FLAT - RISE) * loose[i];
    for (let i = STILL + 1; i < COUNT; i++) angle[i] = angle[i - 1] + twist(i - 1);
    for (let i = STILL - 1; i >= 0; i--) angle[i] = angle[i + 1] - twist(i);
    for (let i = PAIR + 1; i < COUNT; i++) high[i] = high[i - 1] + rise(i - 1);
    for (let i = PAIR - 1; i >= 0; i--) high[i] = high[i + 1] - rise(i);
    for (let i = 0; i < COUNT; i++) {
      const lean = (LEAN * (loose[i] + loose[Math.max(0, i - 1)])) / 2, t = Math.max(0, i - now.fork) / SPREAD, fall = Math.exp(-t * t);
      const tilt = Math.atan((OUT * 2 * t * fall) / SPREAD / FLAT);
      turnC[i] = Math.cos(angle[i]); turnS[i] = Math.sin(angle[i]);
      leanC[i] = Math.cos(lean); leanS[i] = Math.sin(lean);
      tiltC[i] = Math.cos(tilt); tiltS[i] = Math.sin(tilt);
      out[i] = OUT * (1 - fall);
    }
  };

  /** Jak daleko jest nowy kawałek w drodze na swoje miejsce: 0 = jeszcze go nie ma, 1 = siedzi. Prawa drabina jest pół szczebla później. */
  const joined = (pair: number, side: number) => Math.max(0, Math.min(1, (pair - now.dock - side * 0.5) / JOIN));
  /** Wielkość kawałka: nowy na początku drogi rośnie. */
  const grown = (a: Atom) => (a.side === a.strand ? 1 : step(joined(a.pair, a.side) * 4));

  /** Miejsce atomu z łagodnym wyginaniem i skręcaniem całej cząsteczki, jak od uderzeń cząsteczek wody. */
  const where = (a: Atom, o: THREE.Vector3) => {
    const i = a.pair, { time: t, calm } = now;
    let { x, y, z } = a.at;
    const size = grown(a);
    if (size < 1) { x = -1 + (x + 1) * size; y = 6 + (y - 6) * size; z *= size; }
    if (a.rail) { const d = x - ROOT; x = ROOT + d * leanC[i] + z * leanS[i]; z = z * leanC[i] - d * leanS[i]; }
    // Druga nić to obrót o 180° wokół osi x, więc biegnie w przeciwną stronę.
    if (a.side !== a.strand) { y = -y; z = -z; }
    if (tiltS[i]) { const s = a.side ? -tiltS[i] : tiltS[i], d = y - RAIL; y = RAIL + d * tiltC[i] + z * s; z = z * tiltC[i] - d * s; }
    if (a.side) { y = -y; z = -z; }
    const px = (x * turnC[i] - y * turnS[i]) * A, py = (z + high[i]) * A, pz = -(x * turnS[i] + y * turnC[i]) * A, h = py - HOME;
    const twist = 0.1 * calm * Math.sin(t * 0.7 + h * 2.2) * h, c = Math.cos(twist), s = Math.sin(twist);
    o.set(
      px * c + pz * s + 0.05 * calm * h * h * Math.sin(t * 0.53) + 0.02 * calm * Math.sin(t * 1.1 + h * 4) * h, py,
      -px * s + pz * c + 0.045 * calm * h * h * Math.cos(t * 0.41 + 1) + 0.02 * calm * Math.cos(t * 0.9 + h * 4) * h);
    const wide = (a.side ? 1 : -1) * (out[i] * A + now.apart);
    if (wide) { o.x += RIGHT.x * wide; o.z += RIGHT.z * wide; }
    if (a.side === a.strand) return o;
    // Nowy kawałek nadlatuje z góry, spomiędzy drabin, a na koniec wsuwa się w bok, prosto do swojej pary.
    const far = 1 - step(joined(i, a.side)), across = (a.side ? -9 : 9) * A * far, near = 12 * A * far;
    o.x += RIGHT.x * across + FRONT.x * near;
    o.y += 26 * A * far * far;
    o.z += RIGHT.z * across + FRONT.z * near;
    return o;
  };
  set();
  return { now, set, where, grown, /** Obrót pary o tym numerze. */ turn: (i: number) => [turnC[i], turnS[i]] as const };
}
export type Ladder = ReturnType<typeof ladder>;
