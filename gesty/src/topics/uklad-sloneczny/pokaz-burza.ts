import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import { battery, circle, earth, moving, path, pic, rect, sun, text } from '../plansza';
import type { ActName } from './burza';

/**
 * Pokaz „Co nas chroni przed wybuchami na Słońcu?”. Najpierw zagadka: chmura opływa Ziemię, choć nic tam nie widać. Dopiero potem
 * pojawia się tarcza i od razu wiadomo, dlaczego. Model zajmuje całą szerokość ekranu, a plansza stoi pod nim.
 */

/** Garnek z gotującą się wodą. */
const pot = () => pic(rect(110, 170, 340, 170, 18, 'metal'), rect(74, 210, 40, 22, 10, 'metal'), rect(446, 210, 40, 22, 10, 'metal'), '<ellipse cx="280" cy="172" rx="164" ry="30" class="water"/>', ...[190, 250, 310, 370].map((x, i) => moving('rise', 2.2, [x, 170], circle(x, 176, 11 + (i % 2) * 5, 'bubble'), -i * 0.6, 'ease-in infinite')), path('M130 356q20 30 40 0t40 0t40 0t40 0t40 0t40 0t40 0', 'flame-line'));
/** Skręcona gumka między dwoma kołkami. */
const band = () => {
  const wave = (s: number) => `M90 200${Array.from({ length: 48 }, (_, i) => `L${90 + (i + 1) * 7.9} ${(200 + s * 34 * Math.sin(((i + 1) / 48) * Math.PI * 9) * Math.min(1, Math.min(i, 47 - i) / 4)).toFixed(1)}`).join('')}`;
  return pic(circle(80, 200, 24, 'metal'), circle(480, 200, 24, 'metal'), path(wave(1), 'elastic'), path(wave(-1), 'elastic'), path('M430 110a70 70 0 0 1 100 20', 'cord'), path('M536 142l-4 -28l-20 16z', 'knot'), text(280, 330, 'nakręcana gumka', 34, 'dim'));
};
/** Gumka pękła i wystrzeliła kulkę. */
const snap = () => pic(circle(70, 200, 24, 'metal'), path('M92 200q40 -46 70 -6t40 -28', 'elastic'), path('M92 206q50 40 80 10t50 34', 'elastic'), `<g class="ray">${path('M250 200l-20 -50M262 190l24 -54M250 220l-10 60M270 226l40 44', 'ray')}</g>`, moving('shoot', 2.4, [320, 200], circle(320, 200, 30, 'hot') + path('M280 184h-46M284 206h-64M280 226h-40', 'air')), text(280, 366, 'pstryk!', 40, 'one'));
/** Ta sama droga: samolot i chmura. */
const trip = () => pic(sun(44, 200, 60), earth(520, 200, 26), path('M118 130H480M118 270H480', 'track'), moving('go', 16, [130, 130], path('M100 128h44q14 2 18 8q-8 6 -24 6h-38zM126 128l-20 -24h11l26 24', 'metal')), moving('go', 2.6, [130, 270], circle(130, 270, 26, 'hot') + circle(108, 262, 16, 'hot') + circle(110, 284, 14, 'hot')), text(300, 96, 'samolot: 19 lat', 32, 'dim'), text(300, 340, 'chmura: 2–4 dni', 34, 'one'));
/** Woda w potoku opływa coś, czego nie widać. */
const brook = () => pic(...[24, 62, 100].map((d) => [1, -1].map((s) => path(`M10 ${184 + s * d}C150 ${184 + s * d} 180 ${184 + s * (d + 60)} 290 ${184 + s * (d + 60)}S440 ${184 + s * d} 550 ${184 + s * d}`, 'stream b')).join('')), text(290, 212, '?', 86, 'one'), text(280, 404, 'coś rozdziela wodę', 32, 'dim'));
/** Ziemia jak magnes sztabkowy. */
const magnet = () => pic(...[70, 110, 150].map((r) => [1, -1].map((s) => path(`M280 110C${280 + s * r * 2} ${110 - r * 0.5} ${280 + s * r * 2} ${290 + r * 0.5} 280 290`, 'field')).join('')), circle(280, 200, 92, 'earth-soft'), `<g transform="rotate(10 280 200)">${rect(256, 126, 48, 74, 4, 'pole-n')}${rect(256, 200, 48, 74, 4, 'pole-s')}</g>`, text(280, 410, 'Ziemia działa jak magnes', 32, 'dim'));
/** Parasol na wietrze: ugina się, ale osłania. */
const umbrella = () => pic(...[90, 150, 210, 270].map((y, i) => moving('across', 1.6, [20, y], path(`M0 ${y}h70`, 'air'), -i * 0.4)), moving('lean', 2.2, [330, 320], path('M226 196q18 -130 150 -126q40 60 -10 190q-30 -46 -58 -34t-34 -2t-48 -28z', 'warm-fill') + path('M300 160L396 330q16 26 40 4', 'stem-grey'), 0, 'ease-in-out infinite alternate'), text(280, 404, 'parasol na wietrze', 32, 'dim'));
/** Gwóźdź, drut i bateryjka: prąd robi magnes. */
const electromagnet = () => pic(battery(90, 300, true, 66), path('M90 236V130H190M124 380H470V170H430', 'wire v1'), rect(170, 128, 290, 26, 6, 'metal'), rect(156, 116, 18, 50, 4, 'metal'), ...Array.from({ length: 11 }, (_, i) => path(`M${204 + i * 21} 118q12 24 0 48`, 'coil')), ...[[486, 120, 20], [500, 160, -30], [484, 196, 60]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">${path(`M${x - 18} ${y}h30a7 7 0 0 1 0 14h-26a5 5 0 0 1 0 -10h22`, 'clip')}</g>`), text(300, 250, 'prąd w drucie', 32, 'one'), text(300, 288, 'robi z gwoździa magnes', 30, 'dim'));
/** Neon: gaz w rurce świeci, gdy uderzają w niego drobinki. */
const neon = () => pic(path('M60 210C60 90 190 90 190 200S320 310 320 200S450 90 500 190', 'tube'), path('M60 210C60 90 190 90 190 200S320 310 320 200S450 90 500 190', 'neon'), rect(44, 206, 32, 44, 5, 'metal'), rect(484, 188, 32, 44, 5, 'metal'), text(280, 390, 'gaz w neonie też świeci', 32, 'dim'));
/** Dmuchawiec na wietrze: nasionka odlatują jedno po drugim. */
const dandelion = () => {
  const seed = (a: number, r: number, k = 1) => { const x = 176 + Math.cos(a) * r, y = 190 + Math.sin(a) * r, c = Math.cos(a), s = Math.sin(a), f = (q: number) => q.toFixed(1); return path(`M${f(176 + c * 16)} ${f(190 + s * 16)}L${f(x)} ${f(y)}${[-0.55, 0, 0.55].map((d) => `M${f(x)} ${f(y)}l${f(Math.cos(a + d) * 17 * k)} ${f(Math.sin(a + d) * 17 * k)}`).join('')}`, 'seed'); };
  return pic(path('M168 404q22 -100 8 -200', 'stem-thin'), circle(176, 190, 16, 'dot-a'), ...Array.from({ length: 11 }, (_, i) => seed(Math.PI * (0.55 + i * 0.1), 62)), ...Array.from({ length: 7 }, (_, i) => moving('blow', 4.2, [176, 190], seed(-1.1 + i * 0.38, 62), -i * 0.6)), ...[96, 190, 284].map((y, i) => moving('across', 2, [0, y], path(`M4 ${y}h64`, 'air'), -i * 0.6)), text(350, 396, 'wiatr i dmuchawiec', 32, 'dim'));
};
/** Wszystko razem: Słońce, tarcza i Ziemia. */
const safe = () => pic(sun(40, 200, 58), ...[-1, 1].map((s) => path(`M120 ${200 + s * 14}C230 ${200 + s * 20} 262 ${200 + s * 120} 380 ${200 + s * 132}S500 ${200 + s * 134} 556 ${200 + s * 134}`, 'stream r')), path('M556 92C340 84 286 150 286 200S340 316 556 308', 'field strong'), earth(400, 200, 46), text(400, 404, 'spływa bokami', 32, 'one'));

export function stormShow(play: (act: ActName) => void, at: Record<'site' | 'earth' | 'nose' | 'core' | 'pole' | 'loss', THREE.Object3D>, focus: Record<'loops' | 'planet' | 'inside' | 'north', NonNullable<Step['focus']>>): Show {
  const step = (act: ActName, s: Omit<Step, 'level' | 'place' | 'set'>): Step => ({ level: 2, place: 'burza', set: () => play(act), ...s });
  return {
    wide: true, end: () => play('zwykle'),
    steps: [
      step('spokoj', { focus: focus.loops, tags: [{ text: 'pętle gazu', at: at.site }], picture: pot(), say: 'Słońce ciągle się gotuje.', more: 'Rozżarzony gaz wypływa i opada jak woda w garnku. Nad ciemnymi plamami tworzy pętle. Trzyma je niewidzialna siła, taka jak w magnesie.' }),
      step('skret', { focus: focus.loops, picture: band(), say: 'Pętle skręcają się jak gumka.', more: 'Gaz pod spodem płynie i nakręca je coraz mocniej. Zbiera się w nich energia, jak w nakręcanej gumce.' }),
      step('pekniecie', { focus: focus.loops, picture: snap(), say: 'Aż nagle pękają!', more: 'Błysk! Pętle od razu łączą się na nowo, a w kosmos leci chmura gorącego gazu. Waży miliardy ton, tyle co wielka góra.', term: 'rozbłysk i koronalny wyrzut masy', rare: true }),
      step('lot', { tags: [{ text: 'my', at: at.earth }], picture: trip(), say: 'Chmura pędzi prosto na nas.', more: 'Samolot leciałby tę drogę 19 lat. Chmurze wystarczy zwykle od dwóch do czterech dni.', note: 'Odległości i rozmiary nie są w skali: naprawdę chmura jest tysiące razy szersza od Ziemi.' }),
      step('oplyw', { picture: brook(), say: 'I… opływa Ziemię bokami?', more: 'Rozstępuje się jak woda przed kamieniem, choć do Ziemi ma jeszcze daleko. Coś ją tam rozdziela, ale niczego nie widać.' }),
      step('tarcza', { tags: [{ text: 'niewidzialna tarcza', at: at.nose }], picture: magnet(), say: 'Bo Ziemia ma niewidzialną tarczę.', more: 'Cała nasza planeta działa jak wielki magnes. Te linie narysowaliśmy, żeby pokazać, dokąd sięga jego siła.', term: 'pole magnetyczne' }),
      step('uderzenie', { focus: focus.planet, picture: umbrella(), say: 'Chmura uderza i spływa po tarczy.', more: 'Drobinki chmury są naelektryzowane. Gdy takie pędzą, magnes skręca im drogę. Tarcza ugina się przy tym jak parasol na wietrze.' }),
      step('rdzen', { focus: focus.inside, tags: [{ text: 'płynne żelazo', at: at.core }], picture: electromagnet(), say: 'Skąd ten magnes? Z wnętrza Ziemi.', more: 'Głęboko pod nami miesza się gorące, płynne żelazo. Płynie w nim prąd, a prąd robi magnes.', note: 'W samym środku tej kuli żelazo jest twarde.' }),
      step('zorza', { focus: focus.north, tags: [{ text: 'zorza', at: at.pole }], picture: neon(), say: 'Przy biegunach część chmury wpada.', more: 'Tam siła magnesu prowadzi drobinki w dół. Uderzają w powietrze, a ono świeci na zielono i czerwono.', term: 'zorza polarna' }),
      step('mars', { focus: focus.planet, tags: [{ text: 'uciekające powietrze', at: at.loss }], picture: dandelion(), say: 'Mars stracił swoją tarczę.', more: 'Jego magnes zgasł 4 miliardy lat temu. Mały Mars słabo trzyma powietrze, więc drobinki i promienie ze Słońca zabrały mu większość.' }),
      step('calosc', { picture: safe(), say: 'Chronią nas magnes i powietrze.', more: 'Magnes kieruje chmurę bokiem, a powietrze zatrzymuje groźne promienie. Mimo to w 1989 roku taka chmura odcięła prąd sześciu milionom ludzi.' }),
    ],
  };
}
