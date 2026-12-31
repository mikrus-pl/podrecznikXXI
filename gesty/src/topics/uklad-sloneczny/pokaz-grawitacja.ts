import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import { arrow, circle, earth, moving, path, person, pic, rect, sun, text } from '../plansza';
import type { GravityAct } from './grawitacja';

/** Pokaz do lekcji o grawitacji: „Co by było, gdyby Słońce znikło?”. Model robi dokładnie to, co piłka na puszczonym sznurku. */

/** Skaczesz i spadasz, bo Ziemia Cię przyciąga; tak samo Słońce przyciąga Ziemię. */
const jump = () => pic(rect(0, 330, 250, 60, 0, 'grass'), `<g class="jump">${person(90, 330, 170)}</g>`, arrow(180, 190, 180, 312, 'force', 9), sun(400, 200, 62), earth(518, 200, 22), arrow(494, 252, 452, 252, 'force', 9), text(125, 414, 'Ziemia ciągnie Ciebie', 26, 'dim'), text(420, 414, 'Słońce ciągnie Ziemię', 26, 'dim'));
/** Piłka na sznurku kręcona nad głową: niebieska strzałka to pęd w bok. */
const string = () => pic(circle(280, 200, 150, 'track'), moving('orbit', 5, [280, 200], path('M280 200V50', 'cord') + arrow(252, 50, 150, 50, 'speed', 8) + circle(280, 50, 26, 'plus')), circle(280, 200, 15, 'hand'), text(280, 402, 'piłka na sznurku', 32, 'dim'));
/** Ostatnie światło jest jeszcze w drodze. */
const late = () => pic(circle(52, 200, 44, 'gone'), earth(500, 200, 34), path('M110 200H456', 'track'), moving('go', 4, [110, 200], path('M96 200q13 -16 26 0t26 0t26 0', 'heat')), circle(280, 330, 40, 'case'), path('M280 330V304M280 330l18 12', 'cord'), text(280, 120, 'ostatnie światło', 32, 'one'), text(344, 342, '8 minut', 34, '', 'start'), text(2, 278, 'już go nie ma', 26, 'dim', 'start'));
/** Puszczona piłka leci dalej prosto, w tę samą stronę, w którą właśnie pędziła, i ciągnie za sobą sznurek. Tak samo jak Ziemia w modelu: z dołu w prawo. */
const cut = () => pic(circle(170, 180, 150, 'track'), path('M170 330H552', 'dash'), circle(170, 180, 15, 'hand'), moving('go', 3.4, [170, 330], path('M170 330q-30 -16 -56 2t-52 -6', 'cord') + circle(170, 330, 26, 'plus')), text(552, 294, 'leci prosto', 32, 'one', 'end'), text(360, 120, 'dłoń puściła', 30, 'dim', 'start'), text(360, 156, 'sznurek', 30, 'dim', 'start'));
/** Boisko i dwa ziarnka piasku: tak pusto jest między planetami. */
const pitch = () => pic(rect(20, 60, 520, 270, 6, 'grass'), rect(34, 74, 492, 242, 0, 'pitch'), path('M280 74V316', 'pitch'), circle(280, 195, 46, 'pitch'), circle(120, 130, 4, 'warm-fill'), circle(430, 262, 3, 'hot'), arrow(120, 92, 120, 122, 'warm', 5), arrow(430, 224, 430, 254, 'warm', 5), text(280, 392, 'dwa ziarnka piasku na boisku', 32, 'dim'));
/** Okruchy plasteliny zlepione w kulę. */
const clay = () => pic(...[[60, 90], [100, 300], [180, 60], [40, 200], [190, 330], [230, 120], [110, 160], [170, 230]].map(([x, y], i) => moving('gather', 5, [x, y], path(`M${x - 18} ${y}l12 -16l22 4l8 18l-16 14l-20 -4z`, i % 3 ? 'hot' : 'dot-a'), i * -0.2, `cubic-bezier(.5, 0, .8, .4) infinite;--x:${400 - x}px;--y:${200 - y}px`)), circle(400, 200, 74, 'hot'), path('M352 180q30 -34 70 -20M372 240q34 20 66 -10', 'gem-line'), text(400, 340, 'kula', 34, 'one'), text(130, 402, 'okruchy', 32, 'dim'));
/** Dwa kierunki naraz dają kółko. */
const both = () => pic(circle(370, 206, 152, 'track'), sun(370, 206, 46), moving('orbit', 9, [370, 206], arrow(370, 86, 370, 138, 'force', 9) + arrow(342, 54, 236, 54, 'speed', 9) + earth(370, 54, 26)),
  text(10, 60, 'pędzimy', 34, 'speed', 'start'), text(10, 98, 'w bok', 34, 'speed', 'start'), text(10, 330, 'Słońce', 34, 'force', 'start'), text(10, 368, 'ciągnie', 34, 'force', 'start'));

export function gravityShow(play: (act: GravityAct) => void, at: Record<'earth' | 'mars' | 'light', THREE.Object3D>, close: NonNullable<Step['focus']>): Show {
  const step = (act: GravityAct, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place: 'grawitacja', set: () => play(act), ...s });
  const dim = 'Po zniknięciu Słońca zostawiliśmy trochę światła, żeby było coś widać.';
  return {
    end: () => play('strzalki'),
    steps: [
      step('krazy', { tags: [{ text: 'tu jesteśmy', at: at.earth }], picture: jump(), say: 'Słońce ciągnie Ziemię do siebie.', more: 'Bez przerwy, tak jak Ziemia ściąga Cię w dół, gdy podskoczysz. Czemu więc Ziemia nie spada na Słońce?', term: 'grawitacja', note: 'Rozmiary i odległości nie są w skali.' }),
      step('strzalki', { picture: string(), say: 'Bo cały czas pędzimy w bok.', more: 'Niebieska strzałka to nasza prędkość: 30 km na sekundę. Fioletowa to siła Słońca. Nie hamuje Ziemi, tylko zakręca jej drogę.' }),
      step('znika', { tags: [{ text: 'ostatnie światło', at: at.light }], picture: late(), say: 'A gdyby Słońce nagle znikło?', more: 'Przez 8 minut nic byśmy nie zauważyli. Tyle leci do nas ostatnie światło. Przyciąganie Słońca też zniknęłoby dla nas dopiero wtedy.' }),
      step('prosto', { tags: [{ text: 'Mars', at: at.mars }], picture: cut(), say: 'Potem Ziemia poleciałaby prosto.', more: 'Nic już nie zakręca jej drogi. Nie krąży dalej i nie odskakuje od środka, tylko leci tam, dokąd pędziła. Jak piłka po puszczeniu sznurka.', note: dim }),
      step('zderzenie', { focus: close, picture: pitch(), say: 'A gdyby po drodze trafiła na Marsa?', more: 'Bum! To jednak tylko zabawa. Planety są tak daleko od siebie, że szansa na to byłaby mniejsza niż jedna na milion.', note: dim }),
      step('sklejanie', { focus: close, picture: clay(), say: 'Okruchy skleiłyby się w nową kulę.', more: 'One też się przyciągają. A z tych, które krążą dookoła, zlepia się księżyc. Tak najpewniej powstał nasz Księżyc.', term: 'teoria wielkiego zderzenia', rare: true }),
      step('strzalki', { picture: both(), say: 'Słońce wraca na miejsce.', more: 'Ono ciągnie, a my pędzimy w bok, więc krążymy. Dlatego Ziemia ani nie spada na Słońce, ani nie odlatuje w ciemność.' }),
    ],
  };
}
