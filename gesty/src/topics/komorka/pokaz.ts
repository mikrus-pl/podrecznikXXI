import type * as THREE from 'three';
import type { Show } from '../../playground/objects/shapes';
import { arrow, battery, circle, group, moving, path, person, pic, rect, text } from '../plansza';

/** Pokaz „Skąd masz siłę”: w komórce pracuje elektrownia wodna, tylko zamiast wody płyną w niej kulki. */

/** Człowiek i komórka pod lupą. */
const body = () => pic(person(120, 396, 340), path('M150 190L318 92M150 214L318 316', 'rule'), circle(134, 202, 13, 'mark-ring'), circle(410, 204, 128, 'cell'), circle(384, 190, 46, 'core'), ...[[470, 150, 20], [488, 236, -30], [420, 286, 60], [348, 268, 10]].map(([x, y, a]) => `<rect x="${x - 26}" y="${y - 13}" width="52" height="26" rx="13" class="plus" transform="rotate(${a} ${x} ${y})"/>`));
/** Jedzenie i powietrze wchodzą, bateryjki wychodzą. */
const plant = () => pic(circle(80, 118, 40, 'apple'), path('M80 78q4 -22 22 -28', 'stem-thin'), text(80, 200, 'jedzenie', 28, 'dim'), path('M36 286q24 -20 46 0t46 0M36 316q24 -20 46 0t46 0', 'air'), text(82, 368, 'powietrze', 28, 'dim'),
  arrow(150, 130, 210, 168, '', 7), arrow(150, 296, 210, 258, '', 7), path('M224 320V150l44 34v-34l44 34v-34l44 34V96h36V320z', 'house'), rect(262, 236, 34, 34, 4, 'warm-fill'), rect(320, 236, 34, 34, 4, 'warm-fill'), arrow(402, 212, 448, 212, 'warm', 7), battery(500, 212, true, 66), text(500, 312, 'energia', 28, 'one'));
/** Elektrownia wodna z boku: woda spiętrzona za tamą, turbina i odpływ. */
const river = () => pic(rect(0, 86, 226, 270, 0, 'water'), path('M226 40h52l54 316h-106z', 'wall'), path('M226 296H372', 'pipe-water'), rect(338, 320, 222, 36, 0, 'water'), rect(0, 356, 560, 40, 0, 'ground'),
  moving('turn', 3, [400, 296], circle(400, 296, 44, 'wheel') + [0, 60, 120].map((a) => `<path d="M356 296h88" class="blade" transform="rotate(${a} 400 296)"/>`).join('')),
  ...[0, 1, 2, 3].map((i) => moving('across', 2.4, [40, 296], circle(200, 296, 7, 'drop'), -i * 0.6)), text(112, 60, 'dużo wody', 30, 'dim'), text(452, 236, 'turbina', 30, 'one'));
/** Ściana z pompami: z jednej strony robi się tłok. */
const wall = (turbine: boolean) => {
  const spots = [[44, 58], [96, 100], [150, 48], [206, 104], [262, 60], [318, 106], [372, 52], [428, 104], [486, 60], [524, 112], [64, 136], [286, 138], [480, 146]];
  return pic(...spots.map(([x, y], i) => moving('drift', 3 + (i % 4) * 0.5, [x, y], circle(x, y, 13, 'plus'), -i * 0.6, 'ease-in-out infinite alternate')),
    text(280, 26, 'tu robi się ciasno', 28, 'one'), rect(0, 180, 560, 50, 0, 'lipid'), text(280, 404, 'a tu jest luźno', 28, 'dim'),
    rect(112, 166, 76, 78, 14, 'cold-fill'), ...[0, 1, 2].map((i) => moving('up', 3.6, [150, 330], circle(150, 330, 13, 'plus'), -i * 1.2)), text(206, 290, 'pompa', 30, '', 'start'),
    turbine ? rect(372, 156, 66, 98, 12, 'warm-fill') + [0, 1, 2].map((i) => moving('down', 3.6, [405, 92], circle(405, 92, 13, 'plus'), -i * 1.2)).join('') + moving('turn', 3, [405, 306], path('M365 306h80M405 266v80', 'blade') + circle(405, 306, 11, 'knot')) + text(462, 316, 'koło', 30, 'one', 'start') : '');
};
/** Karuzela widziana z góry: kulka wsiada na dole, jedzie prawie dookoła i wysiada. */
const carousel = () => {
  const seat = (i: number, r: number) => { const a = (i / 8) * Math.PI * 2; return [280 + Math.cos(a) * r, 186 + Math.sin(a) * r] as const; };
  return pic(moving('turn', 9.6, [280, 186], circle(280, 186, 140, 'deck') + Array.from({ length: 8 }, (_, i) => { const [x, y] = seat(i, 140), [p, q] = seat(i + 0.5, 104); return path(`M280 186L${x.toFixed(1)} ${y.toFixed(1)}`, 'plank') + circle(+p.toFixed(1), +q.toFixed(1), 15, 'plus'); }).join('') + circle(280, 186, 26, 'knot')),
    ...[0, 1, 2].map((i) => `<g style="animation:topic-board-in 3.6s ${(-i * 1.2).toFixed(1)}s linear infinite">${circle(500, 400, 15, 'plus')}</g><g style="animation:topic-board-out 3.6s ${(-i * 1.2).toFixed(1)}s linear infinite">${circle(230, 330, 15, 'plus')}</g>`),
    text(552, 306, 'wsiada', 30, 'one', 'end'), text(20, 350, 'wysiada', 30, 'dim', 'start'));
};
/** Jeden obrót = trzy naładowane bateryjki. */
const charge = () => pic(moving('turn', 6, [130, 190], path('M130 96a94 94 0 1 1 -81 47', 'round') + path('M30 150l18 -32l20 32z', 'round-tip')), text(130, 184, '1', 64, 'one'), text(130, 222, 'obrót', 28, 'dim'), text(276, 204, '=', 52, 'dim'),
  ...[0, 1, 2].map((i) => battery(350 + i * 82, 190, false, 58) + group(`r${i + 2}`, battery(350 + i * 82, 190, true, 58))), text(432, 304, '3 bateryjki', 32, 'one'));
/** Bateryjka krąży: siła dla ciała, a potem ładowanie. */
const loop = () => pic(battery(110, 130, true, 78), text(110, 238, 'pełna', 30, 'one'), arrow(190, 100, 372, 100, 'warm', 9), text(280, 48, 'biegniesz, myślisz, śpisz', 30), battery(450, 130, false, 78), text(450, 238, 'pusta', 30, 'dim'),
  path('M450 262v66q0 24 -24 24H134q-24 0 -24 -24v-46', 'return'), path('M110 262l-17 30h34z', 'return-tip'), text(280, 396, 'z powrotem do ładowania', 30, 'zero'));

export function lesson(m: Record<string, THREE.Object3D>): Show {
  return {
    end: () => {},
    steps: [
      { level: 1, picture: body(), say: 'Twoje ciało jest z takich drobin.', more: 'Masz ich biliony. Każda żyje: je, pracuje i sprząta po sobie. Zobaczmy, skąd bierze na to siłę.', term: 'komórka' },
      { level: 1, focus: { at: m.center, radius: 0.3 }, tags: [{ text: 'elektrownia', at: m.center }], picture: plant(), say: 'Ma w środku własne elektrownie.', more: 'To te pomarańczowe kształty. Wyciągają energię z jedzenia. Potrzebują do tego powietrza, którym oddychasz.', term: 'mitochondria' },
      { level: 2, picture: river(), say: 'Działają jak elektrownia na rzece.', more: 'Na rzece tama zatrzymuje wodę, a gdy woda spływa, kręci kołem. Tu jest tak samo, tylko zamiast wody są kulki.' },
      { level: 3, focus: { at: m.f_pump, radius: 0.004 }, tags: [{ text: 'pompa', at: m.f_pump }], picture: wall(false), say: 'Najpierw pompy robią ścisk.', more: 'Przepychają kulki na drugą stronę ściany. Siłę do pompowania dają okruchy Twojego śniadania.', term: 'protony (te kulki)' },
      { level: 3, focus: { at: m.f_head, radius: 0.0042 }, tags: [{ text: 'tędy kulki wracają', at: m.f_head }], picture: wall(true), say: 'Kulki chcą wrócić, a droga jest jedna.', more: 'W ścisku kulki się odpychają, więc pchają się tam, gdzie luźno. Przejść mogą tylko przez żółte maszynki z kołem.' },
      { level: 4, focus: { at: m.s_ring, radius: 0.00085 }, tags: [{ text: 'koło', at: m.s_ring }], picture: carousel(), say: 'Każda kulka popycha koło.', more: 'To koło leży płasko, jak karuzela. Kulka wsiada, popycha je, jedzie prawie cały obrót i wysiada po drugiej stronie.' },
      { level: 4, focus: { at: m.s_head, radius: 0.00095 }, tags: [{ text: 'tu ładują się bateryjki', at: m.s_head }], picture: charge(), say: 'Koło ładuje maleńkie bateryjki.', more: 'Kręci się, a góra maszynki ściska i puszcza. Po każdym obrocie wypadają trzy naładowane.', term: 'ATP' },
      { level: 1, picture: loop(), say: 'I stąd masz siłę.', more: 'Bateryjki rozchodzą się po całej komórce. Zużyte wracają do ładowania, i tak setki razy dziennie.' },
    ],
  };
}
