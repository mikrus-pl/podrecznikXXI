/**
 * Wszystkie progi rozpoznawania w jednym miejscu. Wartości domyślne pochodzą z nagrań jednej osoby;
 * kalibracja (`calibration/fit.ts`) dopasowuje je do kolejnej. Czasy w ms, odstępy w długościach
 * śródręcza, zgięcia w radianach.
 */
export interface Tuning {
  grip: {
    /** Tak daleko wstecz szukamy otwartej dłoni, z której palce się zamknęły. */
    lookback: number;
    /** Zamknięcie: tyle musi ubyć odstępu, a na końcu ma być nie więcej niż `closed`. */
    drop: number; closed: number;
    /** To samo dla średniej z trzech palców, czyli dla dziubka. */
    closedMean: number;
    /** Dłoń, która się obraca, tylko wygląda na zamykającą się: tyle więcej musi ubyć na radian obrotu. */
    turnIn: number;
    /** Wyraźne zetknięcie łapie także bez rozpędu, ale musi potrwać. */
    touch: number; touchMean: number; touchMs: number;
    /** Po zamknięciu tyle trwa potwierdzenie. */
    confirmMs: number;
    /** Puszczenie: o tyle palce muszą się oddalić od tego, jak trzymały. */
    open: number; openMs: number;
    /** Dalej niż tyle palce na pewno się nie stykają. */
    lost: number;
    /** Zmiana szczypnięcia w dziubek i odwrotnie bez puszczania: jak długo zbieramy dowody i ile ich trzeba. */
    switchMs: number; switchAt: number;
    /** Tyle pięść musi trwać, żeby puścić chwyt. */
    fistMs: number;
    /** Trzymanie nadąża za powolną zmianą, na przykład gdy obracasz dłoń. */
    followMs: number;
    /** Gdy dłoń się obraca albo stoi kantem do kamery, pomiar pływa, więc puszczenie wymaga większego ruchu. */
    turn: number; edge: number;
  };
  /** Dziubek czy szczypnięcie: wagi logarytmów trzech odstępów od kciuka; powyżej zera dziubek. */
  bunch: { w: [number, number, number]; b: number };
  shape: {
    fist: { average: number; others: number; index: number; gap: number; sure: number };
    point: { index: number; apart: number };
    stop: { index: number; middle: number; ring: number; little: number; gap: number; together: number };
  };
  /** Gwałtowne ruchy dwóch rąk; odstępy w szerokościach ekranu. */
  motion: { out: { to: number; by: number; ms: number }; in: { from: number; to: number; ms: number } };
}

export const DEFAULT_TUNING: Tuning = {
  grip: {
    lookback: 450, drop: 0.1, closed: 0.36, closedMean: 0.27, turnIn: 0.1,
    touch: 0.19, touchMean: 0.24, touchMs: 180, confirmMs: 35,
    open: 0.17, openMs: 17, lost: 0.6, switchMs: 90, switchAt: 1.5, fistMs: 110,
    followMs: 350, turn: 0.2, edge: 0.2,
  },
  bunch: { w: [4.9053, -7.3822, -6.4239], b: -2.7171 },
  shape: {
    fist: { average: 1.95, others: 1.5, index: 1.6, gap: 0.18, sure: 2.3 },
    point: { index: 1.1, apart: 0.7 },
    stop: { index: 1.25, middle: 0.9, ring: 0.85, little: 1, gap: 0.48, together: 0.33 },
  },
  // Przy zwykłym powiększaniu ręce rozsuwają się do 0,58 i najwyżej o 0,36 w 0,4 s; granice leżą wyraźnie wyżej.
  motion: { out: { to: 0.66, by: 0.42, ms: 400 }, in: { from: 0.68, to: 0.22, ms: 650 } },
};

export const copyTuning = (t: Tuning): Tuning => structuredClone(t);
