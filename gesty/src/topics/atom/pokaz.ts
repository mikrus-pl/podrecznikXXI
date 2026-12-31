import type * as THREE from 'three';
import { type Show, type Step, V } from '../../playground/objects/shapes';

/**
 * Pokaz „Z czego jest zrobiony świat?”: kropka z ołówka, jeden atom, jego środek, jedna kulka i z powrotem do zwykłych rzeczy.
 * Każdy krok ma nazwę, po której części modelu poznają, co mają robić.
 */
/** Co pokaz włącza na modelu i na którym poziomie to leży. */
export const PARTS = { cloud: 1, haze: 1, paper: 1, hunt: 1, stadium: 1, world: 1, count: 2, push: 2, glue: 2, plain: 3, gauge: 3 } as const;
export type Part = keyof typeof PARTS;
export type Scene = { level: 1 | 2 | 3 } & Partial<Record<Part, number>>;
/** Co widać w danym kroku i jak mocno; czego tu nie ma, tego nie widać. */
export const SCENES = {
  kropka: { level: 1, paper: 1 },
  okruszki: { level: 1, paper: 1 },
  drobiny: { level: 1, hunt: 1, haze: 0.14 },
  chmura: { level: 1, cloud: 1 },
  stadion: { level: 1, cloud: 0.36, stadium: 1 },
  licz: { level: 2, count: 1 },
  tlen: { level: 2, count: 1 },
  odpychanie: { level: 2, push: 1 },
  klej: { level: 2, push: 0.5, glue: 1 },
  ziarenka: { level: 3, plain: 1 },
  wyrwanie: { level: 3, plain: 1 },
  waga: { level: 3, gauge: 1 },
  wszedzie: { level: 1, world: 1 },
} satisfies Record<string, Scene>;
export type Act = keyof typeof SCENES;

/** Stan pokazu w tej klatce, wspólny dla wszystkich części modelu. */
export interface Film {
  act: Act | null;
  /** Od ilu sekund kamera stoi na tym kroku i ile minęło od poprzedniej klatki. */
  sec: number; dt: number;
  /** Jak mocno widać każdą część. */
  on: Record<Part, number>;
}
/** Ruch, który trwa chwilę, powtarza się co tyle sekund. */
export const LOOP = 10;

/** Stąd pokaz ogląda jądro i wnętrze kulki. `facing` zamienia położenie na ekranie (w prawo, w górę, do widza) na osie modelu. */
export const FRONT = V(0.25, 0.42, 1).normalize(), RIGHT = V(0, 1, 0).cross(FRONT).normalize(), UP = FRONT.clone().cross(RIGHT);
export const facing = (x: number, y: number, z = 0) => V(0, 0, 0).addScaledVector(RIGHT, x).addScaledVector(UP, y).addScaledVector(FRONT, z);

interface Handles {
  play: (act: Act | null) => void;
  film: Film;
  /** Ile razy bliżej jesteśmy niż na początku, ile kropek ma chmura i czy gumka już pękła. */
  times: () => number; dots: () => number; torn: () => boolean;
  /** Promienie poziomów 2 i 3. */
  core: number; ball: number;
  at: Record<'center' | 'desk' | 'left' | 'right' | 'edge' | 'often' | 'seldom' | 'rim' | 'world' | 'pencil' | 'air' | 'water' | 'gold'
    | 'core' | 'second' | 'sixth' | 'push' | 'seam' | 'ball' | 'band' | 'fresh' | 'aside' | 'tick' | 'arc', THREE.Object3D>;
}

/** Okrągłe liczby: dokładne migałyby za szybko, żeby je przeczytać. */
const STEPS: [number, string][] = [[4.9e7, '50 milionów'], [1e7, '10 milionów'], [1e6, 'milion'], [1e5, '100 tysięcy'], [1e4, '10 tysięcy'], [1e3, 'tysiąc'], [100, '100'], [0, '10']];
const closer = (n: number) => STEPS.find(([least]) => n >= least)![1];
const DOTS = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 9];
const dotted = (n: number) => String(DOTS.find((x) => n >= x) ?? n).replace(/(\d)(?=(\d{3})+$)/g, '$1 ');

export function lesson({ play, film, times, dots, torn, core, ball, at }: Handles): Show {
  const step = (name: Act, s: Omit<Step, 'level' | 'set'>): Step => ({ level: SCENES[name].level, set: () => play(name), ...s });
  const after = (sec: number) => () => film.sec > sec, eight = () => film.sec % LOOP > 3.4 && film.sec % LOOP < 8.5;
  const sheet = { at: at.center, radius: 1.7, view: V(0.15, 1.35, 1) }, atom = { at: at.center, radius: 0.92, view: V(0.25, 0.42, 1) };
  const near = (k: number) => ({ at: at.core, radius: k * core, view: FRONT }), into = (k: number) => ({ at: at.ball, radius: k * ball, view: FRONT });
  return {
    end: () => play(null),
    steps: [
      step('kropka', { focus: { ...sheet, at: at.desk }, tags: [{ text: 'kropka', at: at.left, side: -1, when: after(2.6) }], say: 'Z czego jest kropka z ołówka?', more: 'Na kartce wygląda gładko. Żeby zobaczyć, z czego się składa, trzeba podejść do niej miliony razy bliżej.' }),
      step('okruszki', { focus: sheet, tags: [{ text: () => `${closer(times())} razy bliżej`, at: at.left, side: -1, when: () => times() >= 10 }, { text: 'ten obejrzymy', at: at.right, side: 1, when: after(4.4) }], say: 'Z okruszków ułożonych jak plaster miodu.', more: 'Stół, powietrze i Ty też jesteście z okruszków. W poprzek tej kropki mieści się ich prawie trzy miliony.', term: 'atomy', note: 'Barwy są umowne.' }),
      step('drobiny', { focus: atom, say: 'W okruszku uwijają się maleńkie drobiny.', more: 'Nie da się zgadnąć, gdzie pokaże się następna. Można tylko zaznaczyć kropką, gdzie ją zastano.', term: 'elektrony' }),
      step('chmura', { focus: atom, tags: [{ text: () => `kropki: ${dotted(dots())}`, at: at.edge, side: 1 }, { text: 'tu bywają często', at: at.often, side: -1, when: after(6.5) }, { text: 'tu rzadko', at: at.seldom, side: -1, tone: 'cold', when: after(6.5) }], say: 'Kropek przybywa i robi się chmura.', more: 'Drobin jest tylko sześć, a kropki to miejsca, w których je zastano. Tak wyszłaby ćma fotografowana całą noc przy lampie.' }),
      step('stadion', { focus: { at: at.center, radius: 1.4, view: V(0.2, 0.62, 1) }, tags: [{ text: 'chmura: cały stadion', at: at.rim, side: 1 }, { text: 'środek: groszek', at: at.center, side: -1 }], say: 'W samym środku jest coś jeszcze.', more: 'Gdyby chmura była wielka jak stadion, to coś miałoby rozmiar groszku na środku boiska. Podlećmy.', term: 'jądro atomu' }),

      step('licz', { focus: near(1.02), tags: [{ text: () => (film.sec < 4 ? 'liczymy pomarańczowe' : 'sześć: to węgiel'), at: at.second, side: 1 }], say: 'To garść sklejonych kulek.', more: 'Policzmy pomarańczowe. Jest ich sześć, a to znaczy, że nasz okruszek to węgiel, ten z ołówka.', term: 'protony (pomarańczowe) i neutrony (niebieskie)' }),
      step('tlen', { focus: near(1.18), tags: [{ text: () => (eight() ? 'osiem: to tlen' : 'sześć: to węgiel'), at: at.sixth, side: -1 }], say: 'Dwie pomarańczowe więcej i to już tlen.', more: 'Naprawdę tak powstaje, w gwiazdach. O tym, jaki to okruszek, decyduje liczba pomarańczowych. Przy 79 byłoby to złoto.' }),
      step('odpychanie', { focus: near(1.38), tags: [{ text: 'odpychają się', at: at.push, side: 1 }], say: 'Pomarańczowe się odpychają.', more: 'Jak magnesy zwrócone do siebie tą samą stroną. Dlaczego więc ten środek się nie rozsypie?' }),
      step('klej', { focus: near(1.14), tags: [{ text: 'klej', at: at.seam, side: -1, when: after(1.2) }, { text: 'odpychanie', at: at.push, side: 1, tone: 'cold' }], say: 'Trzyma je bardzo mocny klej.', more: 'Działa dopiero, gdy kulki się stykają, ale wtedy wygrywa z odpychaniem. Niebieskie też kleją, a nikogo nie odpychają.', term: 'siły jądrowe' }),

      step('ziarenka', { focus: into(1), tags: [{ text: 'gumka', at: at.band, side: 1 }], say: 'Zajrzyjmy do jednej kulki.', more: 'W środku są trzy ziarenka. Gdy któreś próbuje uciec, coś ściąga je z powrotem, jakby było na gumce.', term: 'kwarki', note: 'Obraz umowny: ziarenka nie mają koloru ani znanego rozmiaru.' }),
      step('wyrwanie', { only: true, focus: { ...into(1.3), at: at.aside }, tags: [{ text: 'dwa nowe ziarenka', at: at.fresh, side: 1, when: torn }], say: 'Jednego ziarenka nie da się wyjąć.', more: 'Gumka naciąga się, aż pęka. Jej energia zamienia się wtedy w dwa nowe ziarenka, więc żadne nie zostaje samo.' }),
      step('waga', { focus: into(1.3), tags: [{ text: 'ziarenka: 1 ze 100', at: at.tick, side: -1 }, { text: 'energia: 99 ze 100', at: at.arc, side: 1, when: after(3) }], say: 'Ważą nie ziarenka, tylko te gumki.', more: 'Naciągnięte gumki i ruch to energia, a energia też waży. Same ziarenka to setna część całości. Z Tobą jest tak samo!' }),

      step('wszedzie', { focus: { at: at.world, radius: 2.95, view: FRONT }, tags: [{ text: 'ołówek', at: at.pencil, tone: 'plain', side: -1 }, { text: 'powietrze', at: at.air, tone: 'plain', side: -1 }, { text: 'złoto', at: at.gold, tone: 'plain', side: 1 }, { text: 'woda, też w Tobie', at: at.water, tone: 'plain', side: 1 }], say: 'I tak jest wszędzie.', more: 'Maleńki środek i lekka chmura dookoła. Liczba mówi, ile pomarańczowych kulek jest w środku, a od niej zależy, co to jest.' }),
    ],
  };
}
