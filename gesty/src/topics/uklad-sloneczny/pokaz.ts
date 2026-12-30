import type { Level, Show } from '../../playground/objects/shapes';
import type * as THREE from 'three';
import { arrow, board, circle, moving, path, pick, text } from '../plansza';

/** Pokaz Układu Słonecznego: jedno przyciąganie trzyma planety, pierścienie i nas. */
interface Handles { /** Ile razy szybciej mają krążyć planety. */ rush: (times: number) => void; star: THREE.Object3D; cassini: THREE.Object3D }

const sun = (x: number, y: number, r = 26) => circle(x, y, r + 9, 'halo') + circle(x, y, r, 'warm-fill');

/** Ruch w bok i przyciąganie: razem dają orbitę. */
const orbit = () => {
  const [x, y, r] = [366, 150, 112];
  return board(520, 300, circle(x, y, r, 'track'), sun(x, y),
    moving('orbit', 12, [x, y], arrow(x + r, y, x + r, y - 84, 'cold', 5) + arrow(x + r, y, x + 52, y, 'warm', 5) + circle(x + r, y, 13, 'earth')),
    circle(20, 24, 7, 'cold-ball'), text(36, 31, 'pędzi w bok', 20, '', 'start'), circle(20, 54, 7, 'warm-ball'), text(36, 61, 'Słońce przyciąga', 20, '', 'start'));
};
/** Bez przyciągania Ziemia poleciałaby prosto. */
const straight = () => {
  const [x, y, r] = [190, 170, 104];
  return board(520, 312, circle(x, y, r, 'track'), sun(x, y), path(`M${x} ${y - r}H505`, 'dash'),
    moving('orbit', 8, [x, y], circle(x, y - r, 13, 'earth')), moving('leave', 8, [x, y - r], circle(x, y - r, 13, 'ghost')),
    text(505, 48, 'bez przyciągania', 20, 'dim', 'end'), text(x, 302, 'z przyciąganiem', 20));
};
/** Prędkości w kilometrach na sekundę i czas jednego obiegu; kropki jadą w prawdziwej proporcji. */
const lanes = () => board(520, 230, ...([['Merkury', 47, '3 miesiące', 'dot-a'], ['Ziemia', 30, 'rok', 'earth'], ['Neptun', 5.4, '165 lat', 'cold-ball']] as const).map(([name, v, year, cls], i) => {
  const y = 44 + i * 74;
  return text(12, y - 16, name, 20, '', 'start') + text(508, y - 16, `obieg: ${year}`, 20, 'dim', 'end') + path(`M12 ${y + 8}H508`, 'track')
    + moving('lane', 160 / v, [12, y + 8], circle(12, y + 8, 11, cls), i === 2 ? -10 : 0);
}));
/** Rezonans 2:1: bryła w przerwie spotyka Mimasa zawsze w tym samym miejscu. */
const tug = () => {
  const [x, y] = [200, 160];
  return board(520, 320, circle(x, y, 84, 'track'), circle(x, y, 133, 'track'), circle(x, y, 40, 'saturn'),
    path(`M${x + 88} ${y}H${x + 122}`, 'pull'),
    moving('orbit', 4, [x, y], circle(x + 84, y, 8, 'ice')), moving('orbit', 8, [x, y], circle(x + 133, y, 15, 'moon')),
    text(352, 148, 'Mimas: 1 obieg', 20, '', 'start'), text(352, 184, 'lód: 2 obiegi', 20, 'zero', 'start'));
};

export function lesson([one, two, three, four]: Level[], { rush, star, cassini }: Handles): Show {
  const usual = () => rush(1);
  return {
    end: usual,
    steps: [
      { level: 1, set: usual, labels: pick(one, 'Ziemia'), focus: { at: star, radius: 0.42 }, board: orbit(), say: 'Dlaczego Ziemia nie spada na Słońce?', more: 'Słońce cały czas ją przyciąga. Ale Ziemia pędzi jednocześnie w bok: 30 kilometrów w każdej sekundzie.' },
      { level: 1, set: usual, labels: pick(one, 'Ziemia'), focus: { at: star, radius: 0.42 }, board: straight(), say: 'Spada, ale ciągle nie trafia.', more: 'Bez Słońca poleciałaby prosto. Przyciąganie wciąż zakręca jej drogę i dlatego Ziemia krąży prawie po okręgu.' },
      { level: 1, set: () => rush(5), labels: pick(one, 'Jowisz', 'Uran', 'Neptun'), board: lanes(), say: 'Im dalej od Słońca, tym wolniej.', more: 'Daleko przyciąganie jest słabsze, więc planeta, która krąży, porusza się tam wolniej. Ma też dłuższą drogę.' },
      { level: 2, set: usual, labels: pick(two, 'pierścień A', 'pierścień B'), say: 'Tak samo krążą pierścienie Saturna.', more: 'Nie są twardą tarczą. To niezliczone bryły lodu, a każda ma własną drogę wokół planety.' },
      { level: 2, set: usual, labels: pick(two, 'przerwa'), focus: { at: cassini, radius: two.radius * 0.34 }, board: tug(), say: 'Przerwę w pierścieniach zrobił księżyc.', more: 'Lód okrążał tu Saturna dwa razy, gdy Mimas raz. Księżyc szarpał go więc wciąż w tym samym miejscu, aż wytrącił z drogi.' },
      { level: 3, set: usual, labels: pick(three, 'bliżej', 'dalej'), say: 'Bryły mijają się jak samochody na pasach.', more: 'Bliżej Saturna pędzą szybciej, dalej wolniej. Czasem się lekko zderzają.' },
      { level: 3, set: usual, labels: pick(three, 'skupisko'), say: 'Łączą się i zaraz rozpadają.', more: 'Przyciągają się nawzajem, ale bardzo słabo. Saturn przyciąga mocniej i rozciąga każde skupisko.' },
      { level: 4, set: usual, labels: pick(four, 'śnieg', 'odsłonięty'), say: 'Każda bryła to prawie czysty lód.', more: 'Ma od centymetrów do kilku metrów. Lód dobrze odbija światło, dlatego pierścienie widać z Ziemi przez mały teleskop.' },
      { level: 4, set: usual, labels: pick(four, 'przyklejona', 'okruchy'), say: 'Bryły sklejają się i kruszą.', more: 'Przy łagodnym zderzeniu mniejsza bryła potrafi się przykleić. Mocniejsze znowu ją odrywa i zostawia okruchy.' },
      { level: 1, set: usual, say: 'Wszędzie działa ta sama siła.', more: 'Przyciąganie trzyma planety przy Słońcu, lód przy Saturnie, a Ciebie na Ziemi.' },
    ],
  };
}
