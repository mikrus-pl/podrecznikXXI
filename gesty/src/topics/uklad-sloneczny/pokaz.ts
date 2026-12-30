import type * as THREE from 'three';
import type { Show } from '../../playground/objects/shapes';
import { arrow, circle, earth, moving, path, person, pic, rect, sun, text } from '../plansza';

/** Pokaz „Dlaczego Ziemia nie spada na Słońce”: piłka na sznurku, rondo i huśtawka. */
interface Handles { /** Ile razy szybciej mają krążyć planety. */ rush: (times: number) => void; at: Record<'star' | 'earth' | 'gap' | 'block' | 'neptune', THREE.Object3D>; /** Promień poziomu z Saturnem. */ near: number }

/** Skaczesz i spadasz, bo Ziemia Cię przyciąga; tak samo Słońce przyciąga Ziemię. */
const jump = () => pic(rect(0, 330, 250, 60, 0, 'grass'), `<g class="jump">${person(90, 330, 170)}</g>`, arrow(180, 190, 180, 312, 'warm', 9), sun(400, 200, 62), earth(518, 200, 22), arrow(494, 252, 452, 252, 'warm', 9), text(125, 414, 'Ziemia ciągnie Ciebie', 26, 'dim'), text(420, 414, 'Słońce ciągnie Ziemię', 26, 'dim'));
/** Piłka na sznurku kręcona nad głową: niebieska strzałka to pęd w bok. */
const string = () => pic(circle(280, 200, 150, 'track'), moving('orbit', 5, [280, 200], path('M280 200V50', 'cord') + arrow(252, 50, 150, 50, 'cold', 8) + circle(280, 50, 26, 'plus')), circle(280, 200, 15, 'hand'), text(280, 402, 'piłka na sznurku', 32, 'dim'));
/** Puszczona piłka leci dalej prosto, w tę samą stronę, w którą właśnie pędziła. */
const cut = () => pic(circle(390, 200, 150, 'track'), path('M390 50H8', 'dash'), circle(390, 200, 15, 'hand'), path('M390 184q-14 -20 4 -36t-6 -34', 'cord'), `<g class="fly">${circle(390, 50, 26, 'plus')}</g>`, text(8, 116, 'leci prosto', 32, 'one', 'start'), text(390, 402, 'puszczony sznurek', 32, 'dim'));
/** Prędkości w prawdziwej proporcji (47, 30 i 5 km/s) i czas jednego okrążenia. */
const lanes = () => pic(...([['Merkury', 47, '3 miesiące', 'dot-a'], ['Ziemia', 30, 'rok', 'earth'], ['Neptun', 5.4, '165 lat', 'cold-ball']] as const).map(([name, v, year, cls], i) => {
  const y = 86 + i * 134;
  return text(14, y - 38, name, 34, '', 'start') + text(546, y - 38, year, 34, i === 2 ? 'one' : 'dim', 'end') + path(`M14 ${y}H546`, 'track') + moving('lane', 160 / v, [14, y], circle(14, y, 17, cls), i === 2 ? -9 : 0);
}));
/** Pierścień wygląda jak płyta, a pod lupą to osobne kawałki. */
const plate = () => pic('<ellipse cx="190" cy="150" rx="176" ry="62" class="ring"/><ellipse cx="190" cy="150" rx="98" ry="33" class="hole"/>', circle(190, 146, 58, 'saturn'), path('M328 176L388 210M318 192L330 330', 'rule'), circle(416, 288, 112, 'lens'),
  ...[[360, 250, 15], [404, 224, 10], [452, 244, 19], [492, 290, 11], [428, 294, 13], [376, 306, 20], [462, 336, 16], [414, 356, 11], [344, 290, 8], [398, 268, 7], [446, 372, 8]].map(([x, y, r]) => circle(x, y, r, 'ice')), text(100, 330, 'z daleka: płyta', 28, 'dim'), text(100, 366, 'z bliska: kawałki', 28, 'one'));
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
/** Odpowiedź na pytanie z początku: dwa kierunki naraz dają kółko. */
const both = () => pic(circle(370, 206, 152, 'track'), sun(370, 206, 46), moving('orbit', 9, [370, 206], arrow(370, 86, 370, 138, 'warm', 9) + arrow(342, 54, 236, 54, 'cold', 9) + earth(370, 54, 26)),
  text(10, 60, 'pędzimy', 34, 'zero', 'start'), text(10, 98, 'w bok', 34, 'zero', 'start'), text(10, 330, 'Słońce', 34, 'one', 'start'), text(10, 368, 'ciągnie', 34, 'one', 'start'));

export function lesson({ rush, at, near }: Handles): Show {
  const usual = () => rush(1), middle = { at: at.star, radius: 0.42 };
  return {
    end: usual,
    steps: [
      { level: 1, set: usual, focus: middle, tags: [{ text: 'tu jesteśmy', at: at.earth }], picture: jump(), say: 'Dlaczego Ziemia nie spada na Słońce?', more: 'Gdy podskoczysz, Ziemia ściąga Cię w dół. Tak samo Słońce ściąga Ziemię, bez przerwy. A jednak nie spadamy.', term: 'grawitacja', note: 'Rozmiary i odległości planet nie są w skali.' },
      { level: 1, set: usual, focus: middle, tags: [{ text: 'tu jesteśmy', at: at.earth }], picture: string(), say: 'Bo cały czas pędzimy w bok.', more: 'Ziemia pędzi w bok, a Słońce wciąż zakręca jej drogę, jak ręka piłkę na sznurku. W kosmosie nic nas nie hamuje.' },
      { level: 1, set: usual, focus: middle, picture: cut(), say: 'A gdyby puścić sznurek?', more: 'Piłka poleci prosto przed siebie. Ziemia bez Słońca też odleciałaby prosto, w ciemność.' },
      { level: 1, set: () => rush(5), tags: [{ text: 'ta się nie spieszy', at: at.neptune }], picture: lanes(), say: 'Im dalej od Słońca, tym wolniej.', more: 'Daleko Słońce ciągnie słabiej, więc nie trzeba tak pędzić. Droga też jest dłuższa: Neptun robi kółko w 165 lat.' },
      { level: 2, set: usual, picture: plate(), say: 'Saturn też ma swoją karuzelę.', more: 'Te pierścienie wyglądają jak twarda płyta, ale to złudzenie. To chmara osobnych kawałków.' },
      { level: 3, set: usual, picture: roundabout(), say: 'Każdy kawałek krąży osobno.', more: 'To bryły lodu, trochę przybrudzone. Jadą własnymi pasami, jak auta na rondzie. Te bliżej środka jadą szybciej.' },
      { level: 4, set: usual, tags: [{ text: 'wielka śnieżka', at: at.block }], picture: bus(), say: 'Największe są jak mały autobus.', more: 'Ale większość jest jak kamyk albo śnieżka. Lód odbija światło, więc pierścienie widać z Ziemi przez teleskop.' },
      { level: 2, set: usual, focus: { at: at.gap, radius: near * 0.34 }, tags: [{ text: 'ciemna przerwa', at: at.gap }], picture: tug(), say: 'A skąd ta ciemna przerwa?', more: 'Zrobił ją jeden z księżyców Saturna. Mijał lód wciąż w tych samych miejscach i szarpał go, aż lód stamtąd uciekł.' },
      { level: 1, set: usual, picture: both(), say: 'Dlatego nie spadamy na Słońce.', more: 'Słońce ciągnie, a my pędzimy w bok, więc krążymy. Tak samo krąży lód wokół Saturna.' },
    ],
  };
}
