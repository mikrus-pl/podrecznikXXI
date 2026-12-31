import type * as THREE from 'three';
import { rng, type Show } from '../../playground/objects/shapes';
import { arrow, circle, group, moving, path, pic, rect, text } from '../plansza';

/** Pokaz „Z czego wszystko jest zrobione”: ćma przy lampie, groszek na stadionie, magnesy, guma. */
interface Handles {
  /** Ile kropek chmury widać (0–1); `null` = wszystkie. Zmienia się płynnie. */
  crowd: (part: number | null) => void;
  /** Czy kwarki próbują się od siebie oddalić. */
  stretch: (on: boolean) => void;
  at: Record<'center' | 'proton' | 'neutron' | 'quark', THREE.Object3D>;
}

const pencil = (x: number, y: number, k = 1) => `<g transform="translate(${x} ${y}) rotate(-35) scale(${k})">${path('M0 0l44 -15v30z', 'wood')}${path('M0 0l15 -5v10z', 'lead')}${rect(44, -15, 190, 30, 0, 'warm-fill')}${rect(234, -15, 16, 30, 0, 'metal')}${rect(250, -15, 26, 30, 6, 'rubber')}</g>`;
/** Kropka z ołówka pod lupą. */
const dot = () => pic(pencil(150, 236, 1), circle(140, 246, 7, 'lead-dot'), path('M146 252L326 320M140 238L318 196', 'rule'), circle(400, 262, 98, 'lens'),
  ...Array.from({ length: 5 }, (_, i) => circle(326 + i * 37, 262, 18, 'cold-ball')), text(388, 398, '2 miliony w jednym rzędzie', 28), text(20, 330, 'kropka', 28, 'dim', 'start'), text(20, 362, 'z ołówka', 28, 'dim', 'start'));

const where = () => pic(...[[120, 120], [400, 90], [300, 230], [150, 320], [440, 300]].map(([x, y], i) =>
  `<g class="maybe" style="animation-delay:${(i * 1.1).toFixed(1)}s">${circle(x, y, 17, 'cold-ball')}${i === 4 ? text(x - 30, y + 10, 'a może tu?', 30, 'dim', 'end') : text(x + 30, y + 10, i ? 'i tu' : 'tu', 30, 'dim', 'start')}</g>`));

/** Ćma na zdjęciach z całej nocy: im bliżej lampy, tym więcej kropek. */
const moth = () => {
  const r = rng(11);
  const spots = Array.from({ length: 120 }, (_, i) => { const a = r() * Math.PI * 2, d = 44 + 150 * r() ** 1.9; return circle(280 + Math.cos(a) * d * 1.25, 180 + Math.sin(a) * d * 0.92, 5.5, 'moth', `style="animation-delay:${(i * 0.055).toFixed(2)}s"`); });
  return pic(circle(280, 180, 60, 'halo'), circle(280, 180, 32, 'warm-fill'), path('M280 0V148', 'cord'), ...spots, text(280, 402, 'ćma przy lampie, zdjęcia z całej nocy', 28, 'dim'));
};

/** Stadion z góry i groszek na środku boiska. */
const stadium = () => pic('<ellipse cx="280" cy="170" rx="262" ry="160" class="stand"/>', rect(120, 82, 320, 176, 6, 'grass'), path('M280 82V258M120 128h40v84h-40M440 128h-40v84h40', 'pitch'), circle(280, 170, 34, 'pitch'),
  circle(280, 170, 5, 'hot'), arrow(280, 372, 280, 190, 'warm', 6), text(280, 408, 'groszek', 34, 'one'));

/** Liczba pomarańczowych kulek decyduje, co to za materiał. */
const kinds = () => pic(...([[6, 'węgiel z ołówka'], [8, 'tlen w powietrzu'], [79, 'złoto']] as const).map(([n, name], i) => group(`r${i * 2 + 1}`,
  i ? '' : rect(8, 14, 544, 116, 16, 'mark'), circle(80, 72 + i * 136, 46, 'plus'), text(80, 86 + i * 136, String(n), 42, 'dark'), text(160, 84 + i * 136, name, 38, '', 'start'))));

/** Kulki się odpychają, ale klej trzyma mocniej. */
const glue = () => pic(text(280, 34, 'odpychają się', 30, 'zero'), arrow(150, 100, 60, 100, 'cold', 7), arrow(410, 100, 500, 100, 'cold', 7), circle(210, 100, 48, 'plus'), circle(350, 100, 48, 'plus'),
  group('r3', text(280, 236, 'ale klej jest mocniejszy', 30, 'one'), circle(236, 322, 48, 'plus'), circle(324, 322, 48, 'plus'), path('M262 292q18 30 0 60M298 292q-18 30 0 60', 'glue'), arrow(60, 322, 172, 322, 'warm', 15), arrow(500, 322, 388, 322, 'warm', 15)));

/** Trzy drobiny na gumkach: rozciągają się i wracają. */
const rubber = () => pic(moving('stretch', 2.6, [280, 200], path('M280 96L176 266M280 96L384 266M176 266H384', 'elastic') + circle(280, 96, 30, 'grain') + circle(176, 266, 30, 'grain') + circle(384, 266, 30, 'grain-b'), 0, 'ease-in-out infinite alternate'), text(280, 402, 'jak na gumkach', 30, 'dim'));

/** Sto kratek: jedna to drobiny, reszta to energia. */
const share = () => pic(...Array.from({ length: 100 }, (_, i) => rect(20 + (i % 10) * 36, 24 + Math.floor(i / 10) * 36, 31, 31, 5, i === 99 ? 'grain' : 'warm-fill', i === 99 ? '' : `style="animation:topic-in .4s ${(0.6 + ((i * 37) % 99) * 0.02).toFixed(2)}s both"`)),
  text(400, 130, 'energia', 34, 'one', 'start'), text(400, 168, '99 kratek', 28, 'dim', 'start'), text(400, 330, 'ziarenka', 34, 'leafy', 'start'), text(400, 368, '1 kratka', 28, 'dim', 'start'));

export function lesson({ crowd, stretch, at }: Handles): Show {
  const calm = () => { crowd(null); stretch(false); };
  return {
    end: calm,
    steps: [
      { level: 1, set: calm, picture: dot(), say: 'Wszystko jest z takich okruszków.', more: 'Stół, powietrze i Ty też. Ten pochodzi z ołówka. Jest tak mały, że w jednej kropce na kartce mieszczą się ich miliardy.', term: 'atom' },
      { level: 1, set: () => crowd(0), picture: where(), say: 'Na zewnątrz uwijają się drobiny.', more: 'Nie da się powiedzieć, gdzie która teraz jest. Można tylko zaznaczać kropką, gdzie się ją zastało.', term: 'elektrony' },
      { level: 1, set: () => crowd(1), picture: moth(), say: 'Kropek przybywa i robi się chmura.', more: 'Drobin jest tylko sześć, a kropki to miejsca, w których je zastano. Tak wyszłaby ćma fotografowana całą noc przy lampie.' },
      { level: 1, set: calm, focus: { at: at.center, radius: 0.62 }, tags: [{ text: 'coś jest w samym środku', at: at.center }], picture: stadium(), say: 'W samym środku jest coś jeszcze.', more: 'Gdyby cała chmura była wielka jak stadion, to coś miałoby rozmiar groszku na środku boiska. Podlećmy.', term: 'jądro atomu' },
      { level: 2, set: calm, picture: kinds(), say: 'To garść sklejonych kulek.', more: 'Pomarańczowych jest sześć, więc to węgiel, ten z ołówka. Przy 79 byłoby to złoto. Ich liczba decyduje, jaki to okruszek.', term: 'protony (pomarańczowe) i neutrony (niebieskie)' },
      { level: 2, set: calm, picture: glue(), say: 'Dlaczego się nie rozsypią?', more: 'Pomarańczowe odpychają się jak źle obrócone magnesy. Ale z tak bliska działa siła, która trzyma je jak bardzo mocny klej.' },
      { level: 3, set: () => { crowd(null); stretch(true); }, tags: [{ text: 'jedno z trzech ziarenek', at: at.quark }], picture: rubber(), say: 'Zajrzyjmy do jednej kulki.', more: 'W środku są trzy ziarenka. Gdy próbują uciec, coś ściąga je z powrotem, jakby były na gumkach.', term: 'kwarki' },
      { level: 3, set: calm, picture: share(), say: 'Ważą nie ziarenka, tylko te gumki.', more: 'Energia też waży, a w kulce jest jej mnóstwo. Same ziarenka to tylko setna część całości. Z Tobą jest tak samo!' },
      { level: 1, set: calm, picture: pic(text(280, 90, 'Ty', 64, 'one'), text(280, 190, 'stół', 64, 'one'), text(280, 290, 'złoto', 64, 'one'), text(280, 384, 'w środku wszędzie to samo', 32, 'dim')), say: 'I tak jest wszędzie.', more: 'Maleńki środek, a dookoła lekka chmura. Zmienia się tylko liczba kulek w środku.' },
    ],
  };
}
