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
      step('kropka', { focus: { ...sheet, at: at.desk }, tags: [{ text: 'kropka zrobiona ołówkiem', at: at.left, side: -1, when: after(2.6) }], say: 'Z czego składa się kropka zrobiona ołówkiem?', more: 'Na kartce wygląda gładko. Żeby zobaczyć, z czego jest zrobiona, trzeba ją powiększyć miliony razy.' }),
      step('okruszki', { focus: sheet, tags: [{ text: () => `${closer(times())} razy bliżej`, at: at.left, side: -1, when: () => times() >= 10 }, { text: 'ten atom obejrzymy', at: at.right, side: 1, when: after(4.4) }], say: 'Kropka zrobiona ołówkiem składa się z atomów.', more: 'Atomy to maleńkie okruszki, z których zrobione jest wszystko: stół, powietrze i Ty. W poprzek tej kropki mieści się ich prawie trzy miliony.', note: 'Kolory wybraliśmy sami.' }),
      step('drobiny', { focus: atom, say: 'W każdym atomie są jeszcze mniejsze drobiny.', more: 'To elektrony. Nie da się zgadnąć, gdzie znajdziemy taki elektron. Kropki zaznaczają miejsca w atomie, w których już go znaleziono.' }),
      step('chmura', { focus: atom, tags: [{ text: () => `kropki: ${dotted(dots())}`, at: at.edge, side: 1 }, { text: 'tu elektrony są często', at: at.often, side: -1, when: after(6.5) }, { text: 'tu elektrony są rzadko', at: at.seldom, side: -1, tone: 'cold', when: after(6.5) }], say: 'Elektrony w atomie tworzą chmurę.', more: 'Elektrony to drobinki, które otaczają środek atomu. Tu jest ich sześć. Kropki pokazują, gdzie bywały, jak na zdjęciach ćmy, która całą noc tańczy przy lampie.' }),
      step('stadion', { focus: { at: at.center, radius: 1.4, view: V(0.2, 0.62, 1) }, tags: [{ text: 'cały atom: jak stadion', at: at.rim, side: 1 }, { text: 'jego środek: jak groszek', at: at.center, side: -1 }], say: 'W środku atomu jest coś bardzo małego.', more: 'Gdyby cały atom był wielki jak stadion, to jego środek miałby rozmiar groszku na boisku. Podlećmy tam.', term: 'jądro atomu' }),

      step('licz', { focus: near(1.02), tags: [{ text: () => (film.sec < 4 ? 'liczymy pomarańczowe kulki' : 'sześć kulek: to węgiel'), at: at.second, side: 1 }], say: 'Środek atomu to garść sklejonych kulek.', more: 'Policzmy pomarańczowe kulki. Jest ich sześć, a to znaczy, że patrzymy na atom węgla. Z takich atomów jest rysik ołówka.', term: 'protony (pomarańczowe) i neutrony (niebieskie)' }),
      step('tlen', { focus: near(1.18), tags: [{ text: () => (eight() ? 'osiem kulek: to tlen' : 'sześć kulek: to węgiel'), at: at.sixth, side: -1 }], say: 'Dodaj dwie kulki, a z węgla zrobi się tlen.', more: 'O tym, jaki to atom, decyduje liczba pomarańczowych kulek w jego środku: 6 to węgiel, 8 to tlen, a 79 to złoto. W gwiazdach węgiel naprawdę zmienia się w tlen.' }),
      step('odpychanie', { focus: near(1.38), tags: [{ text: 'kulki się odpychają', at: at.push, side: 1 }], say: 'Kulki w środku atomu się odpychają.', more: 'Pomarańczowe kulki odpychają się jak dwa magnesy zwrócone do siebie tą samą stroną. Dlaczego więc środek atomu się nie rozsypie?', term: 'protony (pomarańczowe kulki)' }),
      step('klej', { focus: near(1.14), tags: [{ text: 'klej między kulkami', at: at.seam, side: -1, when: after(1.2) }, { text: 'odpychanie kulek', at: at.push, side: 1, tone: 'cold' }], say: 'Bardzo mocny klej trzyma środek atomu.', more: 'W środku atomu są kulki. Pomarańczowe odpychają się od siebie, ale gdy się stykają, klej między nimi wygrywa. Niebieskie też kleją, a niczego nie odpychają.', term: 'siły jądrowe' }),

      step('ziarenka', { focus: into(1), tags: [{ text: 'trzyma jak gumka', at: at.band, side: 1 }], say: 'Zajrzyjmy do jednej kulki ze środka atomu.', more: 'Są w niej trzy ziarenka. Gdy któreś próbuje uciec, potężna siła ściąga je z powrotem, jakby było na gumce.', term: 'kulka to proton, a ziarenka to kwarki', note: 'Naprawdę ziarenka nie mają koloru ani znanego rozmiaru.' }),
      step('wyrwanie', { only: true, focus: { ...into(1.3), at: at.aside }, tags: [{ text: 'dwa nowe ziarenka', at: at.fresh, side: 1, when: torn }], say: 'Z kulki w atomie nie da się wyjąć ziarenka.', more: 'Kulka ze środka atomu ma trzy ziarenka jakby na gumkach. Gdy odciąga się jedno, gumka pęka, ale na jej końcach od razu powstają dwa nowe. Żadne nie zostaje samo.' }),
      step('waga', { focus: into(1.3), tags: [{ text: 'waga ziarenek: 1 na 100', at: at.tick, side: -1 }, { text: 'waga energii: 99 na 100', at: at.arc, side: 1, when: after(3) }], say: 'Atomy ważą głównie dzięki energii.', more: 'W środku atomu są kulki, a w każdej trzy ziarenka. Same ziarenka to tylko setna część jej wagi. Resztę daje energia: ich ruch i siła, która je trzyma. Ty też jesteś z atomów!' }),

      step('wszedzie', { focus: { at: at.world, radius: 2.95, view: FRONT }, tags: [{ text: 'z tego jest ołówek', at: at.pencil, tone: 'plain', side: -1 }, { text: 'z tego jest powietrze', at: at.air, tone: 'plain', side: -1 }, { text: 'z tego jest złoto', at: at.gold, tone: 'plain', side: 1 }, { text: 'z tego jest woda', at: at.water, tone: 'plain', side: 1 }], say: 'Wszystko wokół jest z takich atomów.', more: 'Atom to maleńki środek i chmura drobinek dookoła. Liczba przy atomie mówi, ile pomarańczowych kulek jest w jego środku: 6 to węgiel z ołówka, a 79 to złoto.' }),
    ],
  };
}
