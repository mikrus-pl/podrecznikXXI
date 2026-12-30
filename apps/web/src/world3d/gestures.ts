/**
 * Gesty „Świata 3D”: opis dla ucznia i ruch na rysunku. Każdy ruch to funkcja czasu (0–1, w kółko), która mówi,
 * gdzie są dłonie i co dzieje się z modelem. Pole rysunku: 320 × 220.
 */

/** Nasady palców od kciuka i obrys wnętrza dłoni z nadgarstkiem, w polu 100 × 132. To prawa dłoń widziana jak w lustrze. */
export const knuckles = [[30, 86], [35, 62], [47, 58], [58, 60], [68, 67]] as const;
export const palm = [[30, 86], [35, 62], [47, 58], [58, 60], [68, 67], [69, 88], [63, 106], [63, 140], [39, 140], [39, 106]] as const;

/** Ułożenia: dla każdego palca środkowy staw i czubek. */
type Finger = readonly [number, number, number, number];
const curled = [[47, 42, 48, 69], [58, 45, 58, 69], [68, 53, 66, 71]] as const;
export const poses = {
  loose: [[17, 70, 12, 53], [31, 42, 25, 27], [46, 36, 44, 17], [61, 40, 64, 23], [75, 53, 82, 41]],
  stop: [[21, 72, 23, 55], [35, 40, 35, 21], [47, 34, 47, 12], [58, 37, 59, 17], [69, 49, 70, 33]],
  bunch: [[25, 58, 40, 20], [30, 37, 44, 13], [45, 32, 49, 10], [60, 36, 54, 14], [70, 47, 58, 20]],
  pinch: [[17, 71, 12, 54], [22, 37, 11, 49], [46, 34, 47, 13], [61, 38, 67, 20], [75, 51, 85, 38]],
  fist: [[31, 74, 51, 77], [35, 45, 38, 67], ...curled],
  point: [[31, 74, 50, 77], [34, 38, 33, 11], ...curled],
} satisfies Record<string, readonly Finger[]>;
type Pose = keyof typeof poses;

/** Miejsce, w którym stykają się palce, względem środka dłoni (50, 56). */
const touch = { pinch: [-38, -5], bunch: [-1, -43], point: [-17, -45] } as const;
/** Gdzie ma być środek dłoni, żeby palce trafiły w punkt (x, y). */
const reach = (pose: keyof typeof touch, x: number, y: number, left = false) => ({ x: x - touch[pose][0] * (left ? -1 : 1), y: y - touch[pose][1] });

export interface DrawnHand {
  /** Ułożenie pośrednie: `mix` = 0 to `from`, 1 to `to`. */
  from: Pose;
  to: Pose;
  mix: number;
  /** Środek dłoni i jej wielkość. */
  x: number;
  y: number;
  size?: number;
  /** Lewa dłoń: lustrzane odbicie prawej. */
  left?: boolean;
  /** Postęp przytrzymania, 0–1: kółko przy czubku palca. */
  hold?: number;
}

export interface DrawnModel {
  x: number;
  y: number;
  size: number;
  /** Obroty: w bok, w przód i przechył. */
  yaw: number;
  pitch: number;
  roll: number;
  /** 0 = widać całość, 1 = weszliśmy do środka. */
  inside: number;
}

export interface Gesture {
  id: string;
  name: string;
  does: string;
  text: string;
  /** Czas jednego obiegu w sekundach i chwila, która najlepiej pokazuje gest bez ruchu. */
  seconds: number;
  still: number;
  draw: (t: number) => { hands: DrawnHand[]; model: DrawnModel };
}

/** Płynne przejście od 0 do 1 między chwilami a i b. */
const step = (t: number, a: number, b: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
/** Rośnie w [a, b], trzyma, opada w [c, d]. */
const hump = (t: number, a: number, b: number, c: number, d: number) => step(t, a, b) - step(t, c, d);
const wave = (t: number, a: number, b: number) => Math.sin(step(t, a, b) * 2 * Math.PI);
const model = (o: Partial<DrawnModel> = {}): DrawnModel => ({ x: 160, y: 84, size: 40, yaw: 0.6, pitch: 0.45, roll: 0, inside: 0, ...o });

export const gestures: Gesture[] = [
  {
    id: "obrot",
    name: "Dziubek na modelu",
    does: "obraca model",
    text: "Złącz czubki wszystkich palców na modelu i poruszaj dłonią. Model obraca się za nią.",
    seconds: 5,
    still: 0.34,
    draw: t => {
      const grip = hump(t, 0.04, 0.14, 0.88, 0.97);
      const dx = 46 * wave(t, 0.16, 0.86);
      return {
        hands: [{ from: "loose", to: "bunch", mix: grip, ...reach("bunch", 160 + dx, 104) }],
        model: model({ yaw: 0.6 + dx / 40, size: 52, y: 78 }),
      };
    },
  },
  {
    id: "wejscie",
    name: "Wskazanie palcem",
    does: "wyjaśnia albo wchodzi głębiej",
    text: "Pod palcem model się zatrzymuje. Przytrzymaj, aż zamknie się kółko: przy podpisie otworzy się wyjaśnienie, w innym miejscu wejdziesz głębiej. Tabliczkę z wyjaśnieniem możesz chwycić i odciągnąć.",
    seconds: 5,
    still: 0.42,
    draw: t => ({
      hands: [{ from: "loose", to: "point", mix: hump(t, 0.05, 0.15, 0.8, 0.92), ...reach("point", 160, 112 - 14 * hump(t, 0.05, 0.15, 0.62, 0.8)), hold: t < 0.62 ? step(t, 0.18, 0.5) : 0 }],
      model: model({ inside: hump(t, 0.5, 0.7, 0.92, 1), size: 52, y: 78 }),
    }),
  },
  {
    id: "wyjscie",
    name: "Dwie dłonie razem",
    does: "wraca o poziom wyżej",
    text: "Pokaż kamerze obie dłonie, płasko, z palcami razem, a potem złóż je jak do oklasków.",
    seconds: 5,
    still: 0.3,
    draw: t => {
      const near = hump(t, 0.2, 0.48, 0.8, 0.95);
      return {
        hands: [
          { from: "stop", to: "stop", mix: 0, x: 62 + 60 * near, y: 112, left: true },
          { from: "stop", to: "stop", mix: 0, x: 258 - 60 * near, y: 112 },
        ],
        model: model({ inside: 1 - hump(t, 0.44, 0.62, 0.92, 1), y: 70, size: 46 }),
      };
    },
  },
  {
    id: "rozmiar",
    name: "Dwa szczypnięcia",
    does: "powiększają i przekręcają model",
    text: "Trzymaj model jedną ręką, a drugą szczypnij go tuż obok. Rozsuń ręce, żeby go powiększyć, zsuń, żeby zmniejszyć.",
    seconds: 5,
    still: 0.5,
    draw: t => {
      const wide = hump(t, 0.18, 0.46, 0.56, 0.84), grip = hump(t, 0.03, 0.12, 0.9, 0.98);
      return {
        hands: [
          { from: "loose", to: "pinch", mix: grip, ...reach("pinch", 132 - 26 * wide, 92 + 8 * wide, true), left: true },
          { from: "loose", to: "pinch", mix: grip, ...reach("pinch", 188 + 26 * wide, 92 - 8 * wide) },
        ],
        model: model({ size: 38 + 34 * wide, roll: -0.16 * wide, y: 92 }),
      };
    },
  },
  {
    id: "przesuniecie",
    name: "Szczypnięcie",
    does: "przesuwa model",
    text: "Zetknij kciuk z palcem wskazującym na modelu i przeciągnij go. Rozłóż palce, żeby puścić.",
    seconds: 5,
    still: 0.4,
    draw: t => {
      const grip = hump(t, 0.04, 0.14, 0.88, 0.97), go = hump(t, 0.18, 0.44, 0.56, 0.84);
      return {
        hands: [{ from: "loose", to: "pinch", mix: grip, ...reach("pinch", 112 + 78 * go, 118 - 34 * go) }],
        model: model({ x: 104 + 78 * go, y: 104 - 34 * go, size: 46 }),
      };
    },
  },
  {
    id: "scena",
    name: "Dwa dziubki",
    does: "obracają całą scenę",
    text: "Zrób dziubek obiema rękami i kręć nimi razem jak kierownicą. Unieś obie albo opuść, żeby spojrzeć z góry lub z dołu.",
    seconds: 5,
    still: 0.33,
    draw: t => {
      const grip = hump(t, 0.03, 0.12, 0.9, 0.98), a = 0.36 * wave(t, 0.14, 0.88);
      return {
        hands: [
          { from: "loose", to: "bunch", mix: grip, ...reach("bunch", 160 - 78 * Math.cos(a), 96 - 78 * Math.sin(a), true), left: true },
          { from: "loose", to: "bunch", mix: grip, ...reach("bunch", 160 + 78 * Math.cos(a), 96 + 78 * Math.sin(a)) },
        ],
        model: model({ roll: a, y: 88, size: 50 }),
      };
    },
  },
  {
    id: "odleglosc",
    name: "Pięść otwarta w „stop”",
    does: "oddala i przybliża",
    text: "Otwórz pięść w płaską dłoń. Pchnij ją ku kamerze, żeby oddalić model, cofnij, żeby przybliżyć. Rozłóż palce, żeby puścić.",
    seconds: 5.5,
    still: 0.46,
    draw: t => {
      const open = hump(t, 0.1, 0.2, 0.94, 1), push = hump(t, 0.26, 0.5, 0.62, 0.86);
      return {
        hands: [{ from: "fist", to: "stop", mix: open, x: 232, y: 120, size: 0.78 + 0.5 * push }],
        model: model({ x: 92, y: 100, size: 60 - 34 * push }),
      };
    },
  },
];
