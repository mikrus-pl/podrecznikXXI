import type { Level, Show } from '../../playground/objects/shapes';
import { arrow, board, circle, group, path, pick, text } from '../plansza';

/** Pokaz atomu: jak powstaje chmura elektronów, jak małe jest jądro, co je trzyma i skąd bierze się masa. */
interface Handles {
  /** Ile kropek chmury widać (0–1); `null` = wszystkie. Zmienia się płynnie. */
  crowd: (part: number | null) => void;
  /** Czy kwarki próbują się od siebie oddalić. */
  stretch: (on: boolean) => void;
  center: NonNullable<Show['steps'][number]['focus']>['at'];
}

/** Atom wielkości stadionu i jądro wielkości groszku. */
const stadium = () => board(520, 270,
  circle(140, 135, 118, 'mist'), circle(140, 135, 2.2, 'hot'),
  arrow(140, 262, 22, 262, 'dim', 2), arrow(140, 262, 258, 262, 'dim', 2), `<rect x="96" y="246" width="88" height="24" class="back"/>`, text(140, 266, '300 m', 20),
  path('M143 134L372 92M143 136L372 156', 'rule'), circle(396, 124, 40, 'lens'), circle(396, 124, 15, 'hot'),
  text(396, 194, 'jądro', 20, 'dim'), text(396, 222, '1 cm', 24, 'one'));

/** Liczba protonów decyduje o pierwiastku. */
const elements = () => board(520, 210, ...([[6, 'węgiel'], [7, 'azot'], [8, 'tlen']] as const).map(([n, name], i) => group(i ? `r${i * 2 + 1}` : '',
  i === 0 ? '<rect x="6" y="6" width="508" height="60" rx="10" class="mark"/>' : '',
  ...Array.from({ length: n }, (_, k) => circle(38 + k * 34, 36 + i * 68, 13, 'plus') + text(38 + k * 34, 42 + i * 68, '+', 20, 'dark')),
  text(336, 43 + i * 68, `${n}`, 26, 'one'), text(368, 43 + i * 68, name, 22, '', 'start'))));

/** Odpychanie ładunków i siła jądrowa. */
const forces = () => {
  const pair = (y: number) => [200, 320].map((x) => circle(x, y, 34, 'plus') + text(x, y + 11, '+', 34, 'dark')).join('');
  return board(520, 270,
    text(260, 24, 'ładunki się odpychają', 20, 'dim'), arrow(158, 76, 96, 76, 'cold', 4), arrow(362, 76, 424, 76, 'cold', 4), pair(76),
    group('r3', text(260, 160, 'siła jądrowa trzyma dużo mocniej', 20, 'dim'), arrow(56, 212, 156, 212, 'warm', 12), arrow(464, 212, 364, 212, 'warm', 12),
      [226, 294].map((x) => circle(x, 212, 34, 'plus') + text(x, 223, '+', 34, 'dark')).join('')));
};

const quarks = () => board(520, 150,
  ...([['u', '+2/3', 70, 'r1'], ['u', '+2/3', 190, 'r2'], ['d', '−1/3', 310, 'r3']] as const).map(([n, q, x, r]) => group(r, circle(x, 52, 36, n === 'u' ? 'warm-ball' : 'cold-ball'), text(x, 63, n, 32, 'dark'), text(x, 122, q, 24))),
  group('r4', text(384, 64, '=', 34, 'dim'), circle(456, 52, 36, 'plus'), text(456, 63, '+1', 30, 'dark'), text(456, 122, 'proton', 20, 'dim')));

const mass = () => board(520, 170,
  text(20, 28, 'masa protonu', 20, 'dim', 'start'), '<rect x="20" y="46" width="480" height="52" rx="8" class="box"/>',
  '<rect x="25" y="46" width="475" height="52" class="warm-fill grow r2"/><rect x="20" y="46" width="5" height="52" class="cold-fill"/>',
  path('M22 102V118', 'rule'), text(20, 142, 'kwarki: 1%', 20, 'zero', 'start'), text(500, 142, 'energia pola: 99%', 20, 'one r2', 'end'));

export function lesson([one, two, three]: Level[], { crowd, stretch, center }: Handles): Show {
  const calm = () => { crowd(null); stretch(false); };
  return {
    end: calm,
    steps: [
      { level: 1, set: () => crowd(0), say: 'Gdzie jest elektron?', more: 'Nie krąży po torze jak planeta. Każda kropka to jedno miejsce, w którym można go zastać.' },
      { level: 1, set: () => crowd(1), labels: pick(one, 'bliżej', 'dalej'), say: 'Z tysięcy kropek powstaje chmura.', more: 'Gdzie kropek jest dużo, tam elektron bywa często. To najlepsze, co da się o nim powiedzieć: gdzie jest dokładnie, nie wiadomo.' },
      { level: 1, set: calm, labels: pick(one, 'jądro'), focus: { at: center, radius: 0.62 }, board: stadium(), say: 'Jądro jest niewyobrażalnie małe.', more: 'Gdyby atom był wielki jak stadion, jądro miałoby rozmiar groszku na środku boiska. Reszta to tylko chmura elektronów.' },
      { level: 2, set: calm, labels: pick(two, 'proton', 'neutron'), board: elements(), say: 'O pierwiastku decyduje liczba protonów.', more: 'Sześć protonów to zawsze węgiel. Jeden więcej i byłby to azot, czyli zupełnie inna substancja.' },
      { level: 2, set: calm, labels: pick(two, 'proton'), board: forces(), say: 'Protony się odpychają, a jądro się trzyma.', more: 'Wszystkie mają ładunek dodatni. Z tak bliska działa jednak siła jądrowa, dużo mocniejsza. Już trochę dalej znika.' },
      { level: 3, set: calm, labels: pick(three, 'kwark u', 'kwark d'), board: quarks(), say: 'W protonie są trzy kwarki.', more: 'Dwa kwarki u i jeden d. Ich ładunki dodają się dokładnie do ładunku protonu.' },
      { level: 3, set: () => { crowd(null); stretch(true); }, labels: pick(three, 'pole gluonów'), say: 'Kwarków nie da się rozdzielić.', more: 'Wiążą je gluony. Gdy kwarki się oddalają, siła nie słabnie, trochę jak w naciąganej gumie. Zawsze wracają do siebie.' },
      { level: 3, set: calm, board: mass(), say: 'Prawie cała Twoja masa to energia.', more: 'Same kwarki to tylko 1% masy protonu. Reszta to energia pola, które je wiąże. Z protonów i neutronów jest zbudowane wszystko dookoła.' },
    ],
  };
}
