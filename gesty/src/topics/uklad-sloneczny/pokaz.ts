import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import { arrow, circle, earth, moving, path, person, pic, rect, sun, text } from '../plansza';

/**
 * Pokaz całego układu, „Podróż po planetach”: osiem światów i jedno pytanie, czy dałoby się żyć gdzie indziej niż na Ziemi.
 * Każdy przystanek odpowiada na nie inaczej i zawsze mówi, dlaczego. Osobno krótki pokaz o pierścieniach Saturna.
 */

/** Osiem domów przy jednej ulicy; w trzecim pali się światło. */
const street = () => pic(sun(42, 190, 46), rect(0, 330, 560, 8, 4, 'metal'), ...[22, 34, 36, 26, 74, 62, 44, 42].map((w, i, all) => {
  const x = 104 + all.slice(0, i).reduce((s, v) => s + v + 12, 0), h = 40 + w * 1.3, mine = i === 2;
  return rect(x, 330 - h, w, h, 3, mine ? 'warm-fill' : 'house') + path(`M${x - 5} ${330 - h}l${w / 2 + 5} ${-w * 0.42}l${w / 2 + 5} ${w * 0.42}z`, mine ? 'warm-fill' : 'house');
}), arrow(218, 118, 218, 214, 'warm', 8), text(218, 96, 'nasz dom', 32, 'one'), text(280, 390, 'osiem planet, jedno Słońce', 30, 'dim'));
/** Piec: blisko gorąco, daleko zimno. */
const stove = () => pic(rect(16, 130, 130, 200, 10, 'metal'), rect(36, 200, 90, 90, 8, 'hole'), path('M52 284q-6 -42 24 -62q-2 24 18 30q14 12 8 32z', 'flame'), rect(0, 330, 560, 8, 4, 'metal'),
  ...[0, 1, 2].map((i) => moving('drift', 1.6, [170, 0], path(`M${162 + i * 3} ${176 + i * 44}q13 -13 26 0t26 0t26 0`, 'heat'), -i * 0.5, 'ease-in-out infinite alternate')), person(306, 330, 150), person(410, 330, 150), person(510, 330, 150), text(306, 150, 'gorąco', 28, 'one'), text(410, 150, 'ciepło', 28), text(510, 150, 'zimno', 28, 'zero'));
/** Piekarnik i zamrażarka obok siebie: ta sama planeta w dzień i w nocy. */
const kitchen = () => pic(rect(24, 70, 230, 240, 14, 'box'), rect(50, 140, 178, 140, 8, 'glow-box'), path('M66 266h146M66 236h146', 'rule'), ...[0, 1, 2, 3].map((i) => circle(66 + i * 48, 104, 11, 'warm-fill')), text(139, 222, '430°C', 46, 'dark'),
  rect(306, 40, 230, 270, 14, 'cold-box'), rect(306, 130, 230, 5, 0, 'hole'), rect(326, 66, 10, 46, 4, 'metal'), rect(326, 160, 10, 70, 4, 'metal'), text(432, 232, '−180°C', 46, 'zero'), text(139, 372, 'w dzień', 34, 'one'), text(421, 372, 'w nocy', 34, 'zero'));
/** Auto na słońcu z zamkniętymi oknami: światło wpada, a ciepło zostaje w środku. */
const car = () => pic(sun(62, 66, 40), arrow(112, 98, 214, 176, 'warm', 9), arrow(142, 66, 292, 150, 'warm', 9), text(330, 74, 'światło wpada', 32, 'one', 'start'),
  path('M60 316V262q0 -22 26 -28l70 -14l56 -62q14 -14 36 -14h126q22 0 36 16l44 58l34 12q22 8 22 30v56z', 'house'), path('M186 222l44 -52q8 -8 20 -8h42v60z', 'glass-dark'), path('M306 162h60q14 0 24 12l34 48H306z', 'glass-dark'),
  circle(150, 318, 34, 'tire'), circle(420, 318, 34, 'tire'), ...[0, 1, 2, 3].map((i) => moving('bounce-back', 2.4, [0, 0], path(`M${232 + i * 46} 214q-9 -9 0 -18t0 -18`, 'heat'), -i * 0.6, 'ease-in-out infinite')), text(285, 398, 'a ciepło zostaje', 34, 'one'));
/** Trzy szklanki: lód, woda i para. Tylko w środkowej da się pływać. */
const glasses = () => pic(...['ice', 'water', 'steam'].map((kind, i) => {
  const x = 40 + i * 180, box = path(`M${x} 110l14 200h92l14 -200`, 'glass');
  const fill = kind === 'ice' ? [[22, 262, 0], [62, 254, 8], [36, 214, -8], [70, 204, 6]].map(([a, y, r]) => `<g transform="rotate(${r} ${x + a} ${y})">${rect(x + a, y, 36, 36, 5, 'ice')}</g>`).join('') : kind === 'water' ? path(`M${x + 6} 180l9 124h90l9 -124z`, 'water') + moving('drift', 2.4, [x + 60, 240], path(`M${x + 38} 246q22 -20 44 0q-22 20 -44 0m44 0l16 -12v24z`, 'fish'), 0, 'ease-in-out infinite alternate')
    : [0, 1, 2].map((k) => moving('rise', 3, [x + 60, 250], path(`M${x + 34 + k * 26} 270q-12 -14 0 -28t0 -28`, 'air'), -k, 'ease-in infinite')).join('');
  return fill + box + text(x + 60, 362, ['za zimno', 'w sam raz', 'za gorąco'][i], 32, ['zero', '', 'one'][i]);
}));
/** Zamarznięty kran. */
const frozen = () => pic(rect(60, 60, 26, 280, 6, 'metal'), path('M86 132H262a30 30 0 0 1 30 30v24', 'faucet'), path('M176 116V78M146 78h60', 'stem'), path('M268 188h48l-10 74l-10 -30l-8 78l-10 -66z', 'ice'), ...[[380, 110], [470, 170], [420, 250], [500, 300], [360, 320]].map(([x, y]) => path(`M${x - 16} ${y}h32M${x - 8} ${y - 14}l16 28M${x + 8} ${y - 14}l-16 28`, 'flake')), text(300, 392, 'woda jest, ale zamarznięta', 32, 'zero'));
/** Lądownik na spadochronie, który nie ma gdzie usiąść. */
const falling = () => pic(...[[60, 90, 60], [430, 60, 70], [420, 196, 64], [50, 230, 76], [400, 316, 70], [110, 340, 58]].map(([x, y, w], i) => moving('drift', 5 + i % 3, [x, y], circle(x, y, w * 0.4, 'cloud') + circle(x + w * 0.5, y - 8, w * 0.5, 'cloud') + circle(x + w, y, w * 0.38, 'cloud') + rect(x - w * 0.34, y - 2, w * 1.68, w * 0.38, w * 0.19, 'cloud'), -i, 'ease-in-out infinite alternate')),
  moving('sink', 6, [280, 200], path('M214 96q66 -76 132 0q-16 -10 -33 0q-16 -10 -33 0q-16 -10 -33 0q-16 -10 -33 0z', 'warm-fill') + path('M214 96L262 176M247 96L272 176M313 96L288 176M346 96L298 176', 'cord') + path('M250 176h60l12 40h-84z', 'metal') + path('M246 216l-12 22M314 216l12 22', 'stem-grey') + arrow(280, 246, 280, 300, 'warm', 9)), text(280, 412, 'gruntu nie ma', 34, 'one'));
/** Pierścień wygląda jak płyta, a pod lupą to osobne kawałki. */
const plate = () => pic('<ellipse cx="190" cy="150" rx="176" ry="62" class="ring"/><ellipse cx="190" cy="150" rx="98" ry="33" class="hole"/>', circle(190, 146, 58, 'saturn'), path('M328 176L388 210M318 192L330 330', 'rule'), circle(416, 288, 112, 'lens'),
  ...[[360, 250, 15], [404, 224, 10], [452, 244, 19], [492, 290, 11], [428, 294, 13], [376, 306, 20], [462, 336, 16], [414, 356, 11], [344, 290, 8], [398, 268, 7], [446, 372, 8]].map(([x, y, r]) => circle(x, y, r, 'ice')), text(2, 330, 'z daleka: płyta', 28, 'dim', 'start'), text(2, 366, 'z bliska: kawałki', 28, 'one', 'start'));
/** Uran po dwóch stronach Słońca. Oś leży zawsze tak samo, więc ten sam biegun raz ma dzień, a raz noc. */
const sideways = () => {
  const planet = (x: number, day: number) => circle(x, 190, 54, 'ice-ball') + path(`M${x} 136a54 54 0 0 ${day > 0 ? 0 : 1} 0 108z`, 'night') + path(`M${x - 92} 190H${x + 92}`, 'axle') + circle(x + 54, 190, 11, day > 0 ? 'warm-fill' : 'cold-fill');
  return pic(sun(280, 190, 44), planet(108, 1), planet(452, -1), text(150, 104, 'tu dzień', 34, 'one'), text(478, 104, 'tu noc', 34, 'zero'), arrow(166, 118, 164, 168, 'warm', 6), arrow(506, 118, 506, 168, 'cold', 6), text(280, 350, 'ten sam biegun,', 32, 'dim'), text(280, 390, '42 lata później', 32, ''));
};
/** Samolot i wiatr na Neptunie na jednym torze, w prawdziwej proporcji prędkości. */
const race = () => pic(...([['samolot', 900, '900 km/h', path('M-34 0h50q16 2 20 8q-8 6 -26 6h-44zM-4 0l-22 -26h12l30 26M-32 0l-12 -16h10l14 16', 'metal')], ['tutejszy wiatr', 2100, 'ponad 2000 km/h', path('M-44 0q14 -14 28 0t28 0t28 0M-44 20q14 -14 28 0t28 0', 'air')]] as const).map(([name, v, how, shape], i) => {
  const y = 130 + i * 170;
  return text(14, y - 54, name, 34, '', 'start') + text(546, y - 54, how, 32, i ? 'one' : 'dim', 'end') + path(`M14 ${y + 34}H546`, 'track') + moving('lane', 4200 / v, [14, y], `<g transform="translate(20 ${y})">${shape}</g>`);
}));
/** Lista rzeczy, bez których nie dałoby się żyć. */
const list = () => pic(earth(96, 190, 72), circle(96, 190, 92, 'shield-ring'), ...['ciekła woda', 'powietrze', 'nie za gorąco', 'magnetyczna tarcza'].map((t, i) => `<g class="r${i + 1}">${path(`M214 ${84 + i * 82}l13 15l24 -30`, 'tick')}${text(266, 96 + i * 82, t, 32, '', 'start')}</g>`));

/** `earth`: Ziemia na poziomie 1; `speck` i `twin`: Ziemia obok Słońca i obok Jowisza, w ich skali; `clouds`: brzeg otworu w chmurach Wenus. */
export interface Stops { earth: THREE.Object3D; speck: THREE.Object3D; twin: THREE.Object3D; clouds: THREE.Object3D }
/** `tour`: na czas podróży model chowa rysunki pomocnicze, o których żaden krok nie mówi. */
export function journey(at: Stops, tour: (on: boolean) => void): Show {
  const set = () => tour(true), stop = (place: string, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place, set, ...s });
  return {
    end: () => tour(false),
    steps: [
      { level: 1, set, tags: [{ text: 'tu mieszkamy', at: at.earth }], picture: street(), say: 'Osiem planet krąży wokół Słońca.', more: 'Mieszkamy na trzeciej. A czy dałoby się żyć na innej? Polecimy po kolei i sprawdzimy, zaczynając od Słońca.', note: 'Rozmiary i odległości planet nie są w skali.' },
      stop('slonce', { tags: [{ text: 'Ziemia w tej samej skali', at: at.speck }], picture: stove(), say: 'Słońce grzeje wszystkie planety.', more: 'To gwiazda, a dla planet piec. Im dalej od niego, tym zimniej. Tak by się wydawało, ale zaraz będzie niespodzianka.' }),
      stop('merkury', { picture: kitchen(), say: 'Merkury: piekarnik i zamrażarka.', more: 'Jest najbliżej Słońca, ale prawie nie ma powietrza. Nic nie trzyma ciepła, więc w nocy całe ucieka w kosmos.', note: 'Na niebiesko zaznaczyliśmy lód w wiecznie ciemnych kraterach.' }),
      stop('wenus', { tags: [{ text: 'tu odsunęliśmy chmury', at: at.clouds }], picture: car(), say: 'Wenus jest dalej, a jeszcze gorętsza!', more: 'Światło wpada przez grubą warstwę gazu i grzeje grunt, ale ciepło prawie nie ucieka. Jak w aucie na słońcu, tylko że tu jest 465°C dniem i nocą.', term: 'efekt cieplarniany' }),
      stop('ziemia', { picture: glasses(), say: 'Ziemia: w sam raz.', more: 'Powietrze trzyma tyle ciepła, ile trzeba. Woda nie zamarzła i się nie wygotowała, a bez niej nie ma życia.' }),
      stop('mars', { picture: frozen(), say: 'Mars: zimno i nie ma czym oddychać.', more: 'Kiedyś płynęły tu rzeki. Potem Mars stracił większość powietrza, a woda zamarzła. Został rdzawy piasek i lód.' }),
      stop('jowisz', { tags: [{ text: 'Ziemia w tej samej skali', at: at.twin }], picture: falling(), say: 'Na Jowiszu nie ma na czym stanąć.', more: 'To kula gazu, w której zmieściłoby się ponad tysiąc Ziem. Lądownik spadałby coraz głębiej, aż by go zgniotło.' }),
      stop('saturn', { picture: plate(), say: 'Saturn: też bez gruntu, za to z pierścieniami.', more: 'Z daleka wyglądają jak płyta, a to miliardy kawałków lodu: od ziarenek po bryły wielkie jak dom.' }),
      stop('uran', { picture: sideways(), say: 'Uran leży na boku.', more: 'Raz jeden biegun patrzy na Słońce, raz drugi. Dlatego dzień trwa tam 42 lata, a potem tyle samo noc. Do tego ponad 200 stopni mrozu.' }),
      stop('neptun', { picture: race(), say: 'Neptun: wieczny zmierzch i wichura.', more: 'Słońce wygląda stąd jak inne gwiazdy, tylko dużo jaśniej. Wiatr pędzi ponad dwa razy szybciej niż samolot pasażerski.' }),
      stop('ziemia', { picture: list(), say: 'Drugiego takiego domu nie znamy.', more: 'Gdzie indziej jest za gorąco, za zimno albo nie ma na czym stanąć. Nas chroni jeszcze magnes Ziemi. Jak? To pokazuje „burza słoneczna”.' }),
    ],
  };
}

/** Rondo: wewnętrzny pas jedzie szybciej. */
const roundabout = () => {
  const car = (r: number, a: number, cls: string) => `<g transform="rotate(${a} 280 200)">${rect(280 - 20, 200 - r - 11, 40, 22, 7, cls)}</g>`;
  return pic(circle(280, 200, 182, 'road'), circle(280, 200, 68, 'grass'), circle(280, 200, 125, 'lane-line'), circle(280, 200, 40, 'saturn'),
    moving('orbit', 5, [280, 200], [0, 120, 240].map((a) => car(97, a, 'warm-fill')).join('')), moving('orbit', 9, [280, 200], [30, 110, 200, 290].map((a) => car(154, a, 'cold-fill')).join('')), text(280, 414, 'bliżej środka: szybciej', 30, 'one'));
};
/** Bryła lodu, mały autobus i człowiek w jednej skali: 1 metr = 38. */
const bus = () => pic(rect(0, 330, 560, 6, 0, 'metal'), path('M22 262l34 -92l72 -52l84 20l44 70l-8 74l-52 48h-120z', 'ice'), path('M58 172l70 40l84 -72M128 212l-14 118', 'gem-line'),
  rect(290, 214, 234, 98, 14, 'warm-fill'), ...[0, 1, 2, 3].map((i) => rect(306 + i * 52, 230, 42, 34, 5, 'glass-dark')), circle(340, 314, 18, 'tire'), circle(476, 314, 18, 'tire'), person(270, 330, 66), text(134, 390, 'bryła lodu', 30, 'zero'), text(410, 390, 'mały autobus', 30, 'dim'));
/** Księżyc wyprzedza lód zawsze w tym samym miejscu i za każdym razem go szarpie. */
const tug = () => pic(circle(230, 200, 104, 'track'), circle(230, 200, 166, 'track'), circle(230, 200, 52, 'saturn'), path('M340 200H376', 'pull'),
  moving('orbit', 4, [230, 200], circle(334, 200, 11, 'ice')), moving('orbit', 8, [230, 200], circle(396, 200, 21, 'moon')), text(424, 178, 'księżyc', 30, '', 'start'), text(424, 214, 'szarpie', 30, 'one', 'start'), text(424, 250, 'lód', 30, 'zero', 'start'));

/** Pokaz Saturna: na poziomie 2 cały, głębiej tylko krok o tym poziomie. */
export function ringShow(at: { gap: THREE.Object3D; block: THREE.Object3D }, radius: number): Record<2 | 3 | 4, Show> {
  const step = (level: number, s: Omit<Step, 'level' | 'place'>): Step => ({ level, place: 'saturn', ...s }), end = () => {};
  const ride = step(3, { picture: roundabout(), say: 'Każdy kawałek krąży osobno.', more: 'To bryły lodu, trochę przybrudzone. Jadą własnymi pasami, jak auta na rondzie. Te bliżej środka jadą szybciej.' });
  const block = step(4, { tags: [{ text: 'wielka śnieżka', at: at.block }], picture: bus(), say: 'Ta bryła jest jak mały autobus.', more: 'Większość jest jak kamyk albo śnieżka. Lód odbija światło, więc pierścienie widać z Ziemi przez teleskop.' });
  return {
    2: { end, steps: [
      step(2, { picture: plate(), say: 'To nie jest twarda płyta.', more: 'Pierścienie Saturna tylko tak wyglądają. Naprawdę to chmara osobnych kawałków. Podlecimy bliżej.' }), ride, block,
      step(2, { focus: { at: at.gap, radius: radius * 0.34 }, tags: [{ text: 'ciemna przerwa', at: at.gap }], picture: tug(), say: 'A skąd ta ciemna przerwa?', more: 'Zrobił ją jeden z księżyców Saturna. Mijał lód wciąż w tych samych miejscach i szarpał go, aż lód stamtąd uciekł.' }),
    ] },
    3: { end, steps: [ride] }, 4: { end, steps: [block] },
  };
}
