import type { Level, Show } from '../../playground/objects/shapes';
import type * as THREE from 'three';
import { arrow, board, circle, group, moving, path, pick, text } from '../plansza';

/** Pokaz komórki: droga energii z jedzenia do ATP. */
const chain = (x: number, y: number, n: number, cls = '') => `<rect x="${x}" y="${y - 26}" width="92" height="52" rx="12" class="cold-fill"/>${text(x + 46, y + 9, n === 3 ? 'ATP' : 'ADP', 26, 'dark')}`
  + Array.from({ length: n }, (_, i) => path(`M${x + 92 + i * 38} ${y}h12`, 'link') + circle(x + 118 + i * 38, y, 14, `warm-ball ${i === 2 ? cls : ''}`)).join('');

/** Bateryjka: ATP oddaje energię i zostaje ADP, a mitochondrium ładuje je z powrotem. */
const battery = () => board(520, 290,
  chain(26, 64, 3), text(142, 118, 'naładowana', 20, 'dim'), chain(280, 226, 2), text(374, 280, 'rozładowana', 20, 'dim'),
  group('r2', arrow(262, 64, 372, 178, 'warm', 6), text(508, 82, 'energia dla mięśni', 20, 'one', 'end')),
  group('r4', arrow(262, 226, 142, 134, 'cold', 6), text(116, 214, 'ładowanie', 20, 'zero'), text(116, 240, 'w mitochondrium', 20, 'zero')));

/** Błona fałdu jak zapora: po jednej stronie tłok protonów, po drugiej mało. */
const dam = (turbine: boolean) => {
  const spots = [[50, 40], [96, 72], [150, 34], [200, 82], [252, 42], [306, 74], [352, 32], [404, 80], [452, 40], [76, 104], [226, 112], [330, 112], [486, 84]];
  return board(520, 300,
    ...spots.map(([x, y], i) => moving('drift', 3 + (i % 4) * 0.5, [x, y], circle(x, y, 10, 'plus'), -i * 0.6, 'ease-in-out infinite alternate')),
    text(16, 20, 'wnętrze fałdu: tłok', 20, 'dim', 'start'), text(16, 286, 'na zewnątrz: luźno', 20, 'dim', 'start'),
    '<rect x="0" y="140" width="520" height="40" class="lipid"/>', '<rect x="116" y="130" width="62" height="60" rx="12" class="cold-fill"/>', text(188, 214, 'pompa', 20, '', 'start'),
    ...[0, 1, 2].map((i) => moving('up', 3.6, [147, 250], circle(147, 262, 10, 'plus'), -i * 1.2)),
    turbine ? '<rect x="348" y="122" width="54" height="76" rx="10" class="warm-fill"/>' + [0, 1, 2].map((i) => moving('down', 3.6, [375, 60], circle(375, 62, 10, 'plus'), -i * 1.2)).join('')
      + moving('turn', 3.6, [375, 232], path('M345 232h60M375 202v60', 'blade') + circle(375, 232, 8, 'knot')) + text(422, 240, 'turbina', 20, '', 'start') : '',
    circle(290, 250, 10, 'plus'));
};

/** Osiem protonów = jeden obrót = trzy ATP. */
const gear = () => {
  const [cx, cy, r] = [120, 122, 82], at = (i: number, k: number) => [cx + k * Math.cos((i / 8) * Math.PI * 2 - Math.PI / 2), cy + k * Math.sin((i / 8) * Math.PI * 2 - Math.PI / 2)].map((v) => v.toFixed(1)).join(' ');
  return board(520, 250,
    moving('steps', 8, [cx, cy], circle(cx, cy, r, 'box') + Array.from({ length: 8 }, (_, i) => path(`M${at(i + 0.5, 30)}L${at(i + 0.5, r)}`, 'rule') + `<circle cx="${at(i, 60).split(' ')[0]}" cy="${at(i, 60).split(' ')[1]}" r="11" class="plus"/>`).join('') + circle(cx, cy, 24, 'cold-ball'), 0, 'infinite'),
    text(cx, 238, '8 protonów', 20, 'dim'), text(236, 134, '=', 36, 'dim'), text(306, 118, '1', 40, 'one'), text(306, 146, 'obrót', 20, 'dim'), text(372, 134, '=', 36, 'dim'),
    ...[0, 1, 2].map((i) => group(`r${i + 2}`, `<rect x="404" y="${28 + i * 64}" width="100" height="48" rx="10" class="warm-fill"/>${text(454, 61 + i * 64, 'ATP', 26, 'dark')}`)));
};

export function lesson([one, two, three, four]: Level[], m: Record<string, THREE.Object3D>): Show {
  return {
    end: () => {},
    steps: [
      { level: 1, board: battery(), say: 'Skąd mięśnie mają siłę?', more: 'Z ATP: małej cząsteczki, która działa jak bateryjka. Oddaje energię, a potem trzeba ją znowu naładować.' },
      { level: 1, labels: pick(one, 'mitochondrium'), focus: { at: m.center, radius: 0.3 }, say: 'Ładują ją mitochondria.', more: 'Potrzebują do tego resztek cukrów i tłuszczów z jedzenia oraz tlenu. Właśnie po to oddychasz.' },
      { level: 2, labels: pick(two, 'macierz'), say: 'W środku komórka spala jedzenie.', more: 'Dzieje się to powoli i bez ognia, a uwolniona energia nie ucieka: napędza maszyny ustawione w błonie.' },
      { level: 2, labels: pick(two, 'fałd', 'ATP'), focus: { at: m.fold, radius: 0.07 }, say: 'Błona jest pofałdowana.', more: 'W fałdach mieści się dużo więcej maszyn, tak jak w złożonym ręczniku więcej materiału. Zobaczmy brzeg jednego fałdu.' },
      { level: 3, labels: pick(three, 'pompa'), focus: { at: m.f_pump, radius: 0.004 }, board: dam(false), say: 'Pompy wpychają protony do fałdu.', more: 'Protonów robi się tam bardzo dużo i napierają na błonę, jak woda na zaporę. Przez samą błonę nie przejdą.' },
      { level: 3, labels: pick(three, 'syntaza'), focus: { at: m.f_head, radius: 0.0042 }, board: dam(true), say: 'Wracają tylko przez turbinę.', more: 'Nazywa się syntaza ATP. Płynące protony ją obracają, tak jak woda obraca turbinę w elektrowni.' },
      { level: 4, labels: pick(four, 'pierścień', 'wejście'), focus: { at: m.s_ring, radius: 0.00085 }, say: 'Każdy proton popycha pierścień.', more: 'Wsiada na wolne miejsce, jedzie prawie cały obrót i wysiada po drugiej stronie błony.' },
      { level: 4, labels: pick(four, 'głowa', 'ADP'), focus: { at: m.s_head, radius: 0.00095 }, board: gear(), say: 'Obrót składa nowe ATP.', more: 'Trzon porusza częściami głowy. Do otwartej wpadają ADP i fosforan, zamknięta je łączy, a potem wypuszcza gotowe ATP.' },
      { level: 1, board: battery(), say: 'I bateryjka jest znowu naładowana.', more: 'Jedna turbina robi ponad sto obrotów na sekundę. Przez dobę w ciele powstaje mniej więcej tyle ATP, ile to ciało waży.' },
    ],
  };
}
