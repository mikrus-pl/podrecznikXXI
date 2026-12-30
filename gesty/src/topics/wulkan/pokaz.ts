import type * as THREE from 'three';
import type { Show } from '../../playground/objects/shapes';
import { arrow, bottle, circle, moving, path, person, pic, rect, text } from '../plansza';

/** Pokaz „Dlaczego wulkan wybucha”: butelka napoju, olej w wodzie i list w butelce. */

/** Jak gorąco: wrzątek, piekarnik, magma. */
const heat = () => pic(...([['wrzątek', 100, 'cold-fill'], ['piekarnik', 250, 'plus'], ['tutaj', 1150, 'magma']] as const).map(([name, t, cls], i) => { const h = t * 0.25, x = 50 + i * 170; return rect(x, 350 - h, 120, h, 8, `${cls} tall`, `style="animation-delay:${i * 0.6}s"`) + text(x + 60, 390, name, 30, 'dim') + text(x + 60, 336 - h, i === 2 ? 'ponad 1000°' : `${t}°`, 30, i === 2 ? 'one' : ''); }));
const closed = () => pic(bottle(150, 60, false), text(268, 190, 'gaz jest w środku,', 32, '', 'start'), text(268, 234, 'ale go nie widać', 32, '', 'start'));
/** Olej wypływa na wierzch wody. */
const oil = () => pic(path('M170 40V350a24 24 0 0 0 24 24h172a24 24 0 0 0 24 -24V40', 'glass'), path('M176 90h208v258a20 20 0 0 1 -20 20H196a20 20 0 0 1 -20 -20z', 'water'), rect(176, 90, 208, 30, 0, 'warm-fill'),
  ...[[220, 0, 15], [282, 1.1, 21], [340, 2, 13], [252, 2.8, 11]].map(([x, late, r]) => moving('float', 3.6, [x, 340], circle(x, 340, r, 'warm-fill'), -late, 'ease-in infinite')), text(410, 114, 'olej', 32, 'one', 'start'), text(410, 250, 'woda', 32, 'zero', 'start'));
/** Odkręcona butelka tryska pianą. */
const fizz = () => pic(bottle(150, 100, true), ...Array.from({ length: 14 }, (_, i) => `<g style="animation:topic-spray 1.5s ${(-i * 0.107).toFixed(2)}s linear infinite;--x:${((i * 53) % 130) - 65}px">${circle(150, 98, 7 + (i % 3) * 3, 'bubble')}</g>`),
  `<g class="cap-off">${rect(196, 40, 56, 26, 6, 'warm-fill', 'transform="rotate(28 224 53)"')}</g>`, text(290, 210, 'nic już nie ściska,', 32, '', 'start'), text(290, 254, 'więc bąble rosną', 32, '', 'start'));
/** Rzadka wypływa, gęsta wybucha. */
const two = () => {
  const hill = (x: number) => path(`M${x - 120} 320L${x - 24} 170h48L${x + 120} 320z`, 'hill');
  return pic(hill(136), path('M112 170q24 -16 48 0l34 58q10 24 -10 26t-16 -22l-14 -26l-22 60q-10 22 -24 8t4 -30z', 'magma'), text(136, 366, 'jak syrop', 30, ''), text(136, 402, 'wypływa', 30, 'dim'),
    hill(424), rect(400, 168, 48, 12, 0, 'magma'), ...Array.from({ length: 12 }, (_, i) => `<g style="animation:topic-burst 1.8s ${(-i * 0.15).toFixed(2)}s linear infinite;--x:${((i * 47) % 200) - 100}px">${circle(424, 164, 8 + (i % 3) * 5, i % 3 ? 'ash' : 'magma')}</g>`), text(424, 366, 'jak pasta do zębów', 30, ''), text(424, 402, 'wybucha', 30, 'dim'));
};
/** Góra rośnie warstwa po warstwie. */
const layers = () => pic(rect(20, 330, 520, 30, 0, 'ground'), ...[0, 1, 2, 3, 4].map((i) => { const j = 4 - i, w = 80 + j * 42, h = 60 + j * 56; return path(`M${280 - w} 330L${280 - 18} ${330 - h}h36L${280 + w} 330z`, `${j % 2 ? 'ash' : 'hill'} grow-up`, `style="animation-delay:${(j * 1).toFixed(1)}s"`); }), text(280, 402, 'każdy wybuch to nowa warstwa', 30, 'dim'));
const deep = () => pic(rect(0, 90, 560, 330, 0, 'ground'), rect(0, 78, 560, 14, 0, 'grass'), '<ellipse cx="280" cy="340" rx="150" ry="52" class="magma"/>', arrow(110, 100, 110, 330, '', 6), text(130, 200, 'kilka kilometrów', 32, '', 'start'), text(280, 356, '?', 60, 'dark'), person(280, 80, 72));
/** List w butelce: kropla zamknięta w krysztale. */
const letter = () => pic(path('M150 60L236 120V270L150 340L64 270V120z', 'gem'), path('M150 60V340M64 120l86 46l86 -46', 'gem-line'), circle(150, 214, 30, 'magma'), text(150, 396, 'kryształ z kroplą', 28, 'dim'), text(280, 212, 'jak', 34, 'dim'),
  `<g transform="rotate(12 420 210)">${path('M398 70v44c0 26-36 34-36 70v120a18 18 0 0 0 18 18h80a18 18 0 0 0 18-18V184c0-36-36-44-36-70V70z', 'glass')}${rect(394, 52, 52, 24, 5, 'wood')}${rect(384, 206, 72, 92, 4, 'paper')}${path('M396 228h48M396 246h48M396 264h34', 'ink')}</g>`, text(420, 396, 'list w butelce', 28, 'dim'));

/** `gem`: czy widać zielony kryształ; w zbiorniku odciągałby uwagę od gazu. */
export function lesson(gem: (on: boolean) => void, at: Record<'chamber' | 'vent' | 'crater' | 'layers' | 'gas' | 'drop' | 'rim', THREE.Object3D>): Show {
  return {
    end: () => gem(true),
    steps: [
      { level: 1, set: () => gem(false), tags: [{ text: 'roztopiona skała', at: at.chamber }], picture: heat(), say: 'Pod tą górą jest zbiornik roztopionej skały.', more: 'Jest tam tak gorąco, że kamień robi się płynny. Dlaczego nie zostaje spokojnie na dole?', term: 'magma' },
      { level: 2, set: () => gem(false), picture: oil(), say: 'Roztopiona skała pcha się w górę.', more: 'Jest lżejsza od skał dookoła. Wypływa tak samo, jak olej w szklance wody zawsze wypływa na wierzch.' },
      { level: 2, set: () => gem(false), focus: { at: at.gas, radius: 0.12 }, picture: closed(), say: 'W dodatku siedzi w niej gaz.', more: 'Jak w zakręconej butelce napoju. Dopóki kamienie nad nią mocno cisną, bąbli prawie nie ma.' },
      { level: 1, set: () => gem(false), focus: { at: at.vent, radius: 0.34 }, tags: [{ text: 'tędy idzie w górę', at: at.vent }], picture: fizz(), say: 'Im wyżej, tym słabszy ucisk.', more: 'Nad roztopioną skałą jest coraz mniej kamieni. To jak odkręcenie butelki: bąble rosną i wypychają wszystko w górę.' },
      { level: 1, set: () => gem(false), focus: { at: at.crater, radius: 0.32 }, picture: two(), say: 'I wtedy wulkan wybucha.', more: 'Gdy jest gęsta jak pasta do zębów, długo trzyma bąble, aż puszczą wszystkie naraz. Płynna jak syrop po prostu wypływa.', term: 'lawa, czyli magma na powierzchni' },
      { level: 1, set: () => gem(false), focus: { at: at.layers, radius: 0.36 }, tags: [{ text: 'dawne wybuchy', at: at.layers }], picture: layers(), say: 'Potem wszystko stygnie i twardnieje.', more: 'Nowa warstwa kładzie się na starej, a w środku znów zbiera się gaz. Tak wulkan sam zbudował swoją górę.' },
      { level: 3, only: true, set: () => gem(true), focus: { at: at.rim, radius: 4.6e-6 }, picture: deep(), say: 'Skąd wiemy, co jest tak głęboko?', more: 'Nikt tam nie zejdzie i nie popatrzy. Ale w roztopionej skale rosną kryształy, a wybuch wyrzuca je na powierzchnię.' },
      { level: 3, only: true, set: () => gem(true), focus: { at: at.drop, radius: 2.4e-6 }, tags: [{ text: 'kropla z głębi', at: at.drop }], picture: letter(), say: 'Kryształ niesie wiadomość.', more: 'Kropelka z dołu utknęła w krysztale. Badacze sprawdzają, z czego jest, i wiedzą, jak gorąco i głęboko było.' },
    ],
  };
}
