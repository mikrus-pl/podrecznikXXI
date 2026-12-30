import type { Level, Show } from '../../playground/objects/shapes';
import type * as THREE from 'three';
import { arrow, board, circle, moving, path, pick, text } from '../plansza';

/** Pokaz wulkanu: dlaczego magma idzie w górę i co ją wypycha. */
const bottle = (x: number, open: boolean) => {
  const shape = `M${x - 14} 34v34c0 22-34 30-34 62v96a14 14 0 0 0 14 14h68a14 14 0 0 0 14-14v-96c0-32-34-40-34-62v-34z`;
  const bubbles = [[-26, 0, 6], [-8, 0.7, 8], [12, 1.5, 6], [26, 0.4, 7], [2, 2, 9], [-18, 2.4, 7]];
  return path(shape, 'glass') + path(`M${x - 46} 130c-2 6-2 6-2 12v84a14 14 0 0 0 14 14h68a14 14 0 0 0 14-14v-84c0-6 0-6-2-12z`, 'soda')
    + (open ? bubbles.map(([d, late, r]) => moving('rise', 2.8, [x + d, 226], circle(x + d, 226, r, 'bubble'), -late, 'ease-in infinite')).join('') + path(`M${x - 40} 26l-34-14`, 'cap') : path(`M${x - 18} 28h36`, 'cap'));
};
const soda = () => board(520, 290, bottle(140, false), bottle(380, true), text(140, 274, 'zamknięta: gaz siedzi w napoju', 18, 'dim'), text(380, 274, 'otwarta: bąble', 18, 'dim'));

/** Komin od dołu do góry: nacisk maleje, bąble rosną. */
const column = () => {
  const y = [270, 206, 142, 78], size = [9, 15, 24, 36];
  return board(520, 310, '<rect x="190" y="10" width="140" height="290" rx="6" class="magma"/>',
    ...[0, 1, 2, 3, 4].map((i) => moving('swell', 6, [i % 2 ? 236 : 284, 290], circle(i % 2 ? 236 : 284, 290, 32, 'bubble'), -i * 1.2, 'linear infinite')),
    ...y.map((v, i) => { const l = 26 + (3 - i) * 30; return arrow(174 - l, v, 180, v, 'cold', 2 + (3 - i) * 2.4) + arrow(346 + l, v, 340, v, 'cold', 2 + (3 - i) * 2.4); }).slice(0, size.length),
    text(16, 34, 'mały nacisk', 20, 'dim', 'start'), text(16, 306, 'duży nacisk', 20, 'dim', 'start'), text(504, 34, 'duże bąble', 20, 'dim', 'end'), text(504, 306, 'małe bąble', 20, 'dim', 'end'));
};

export function lesson([one, two, three]: Level[], at: Record<'vent' | 'crater' | 'layers' | 'gas' | 'drop' | 'rim', THREE.Object3D>): Show {
  return {
    end: () => {},
    steps: [
      { level: 1, labels: pick(one, 'komora', 'komin', 'krater'), say: 'Dlaczego wulkan wybucha?', more: 'Kilka kilometrów pod górą zbiera się magma: roztopiona skała, w której jest rozpuszczony gaz.' },
      { level: 2, labels: pick(two, 'dopływ', 'płynny'), say: 'Magma pcha się w górę.', more: 'Jest lżejsza od skał dookoła, więc wypycha ją do góry, jak piłkę trzymaną pod wodą. Z głębi wciąż dopływa nowa.' },
      { level: 2, labels: pick(two, 'pęcherzyki'), focus: { at: at.gas, radius: 0.12 }, board: soda(), say: 'Gaz siedzi w magmie jak w napoju.', more: 'W zamkniętej butelce bąbli prawie nie widać. Pod wulkanem rolę zakrętki pełni ogromny ciężar skał.' },
      { level: 1, labels: pick(one, 'komin'), focus: { at: at.vent, radius: 0.34 }, board: column(), say: 'Bliżej powierzchni nacisk maleje.', more: 'To tak, jakby ktoś odkręcał butelkę. Z gazu robią się bąble, a im wyżej, tym są większe.' },
      { level: 1, labels: pick(one, 'krater', 'potok'), focus: { at: at.crater, radius: 0.32 }, say: 'Bąble wypychają magmę na zewnątrz.', more: 'Gdy magma jest rzadka, lawa wypływa spokojnie. Gdy jest lepka i ma dużo gazu, rozrywa się na popiół i wybucha.' },
      { level: 1, labels: pick(one, 'warstwy', 'stożek'), focus: { at: at.layers, radius: 0.36 }, say: 'Każda erupcja dokłada warstwę.', more: 'Lawa zastyga, popiół opada. Po tysiącach lat z takich warstw powstaje cała góra.' },
      { level: 3, labels: pick(three, 'nowa warstwa'), focus: { at: at.rim, radius: 4.6e-6 }, say: 'Skąd to wiemy? Z kryształów.', more: 'Rosną w magmie, a erupcja wynosi je na powierzchnię. Potem można je znaleźć w zastygłej lawie i zbadać.' },
      { level: 3, labels: pick(three, 'zamknięta'), focus: { at: at.drop, radius: 2.4e-6 }, say: 'W środku jest kropla dawnej magmy.', more: 'Kryształ zamknął ją głęboko pod ziemią. Badacze odczytują z niej, ile gazu tam było i jak głęboko powstała.' },
    ],
  };
}
