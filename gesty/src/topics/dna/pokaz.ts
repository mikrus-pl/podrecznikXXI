import type { Level, Show, Step } from '../../playground/objects/shapes';
import { board, group, path, pick, text } from '../plansza';

/** Pokaz DNA: litery w parach, słowa z trzech liter, suwak z wiązań wodorowych i kopiowanie. */
interface Handles {
  /** Rozchylenie pary: 0 = zapięta, 1 = rozpięta, `null` = zwykły rytm. */
  open: (part: number | null) => void;
  /** Miejsce pary A–T na poziomie 2. */
  pair: NonNullable<Step['focus']>['at'];
  tint: Record<string, string>;
}
const MATE: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };

/** Zasada jako klocek; `down`: wchodzi od dołu. */
const brick = (x: number, y: number, n: string, tint: string, w = 44, h = 44) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${tint}"/>${text(x + w / 2, y + h / 2 + 9, n, 26, 'dark')}`;

export function lesson([one, two, three]: Level[], { open, pair, tint }: Handles): Show {
  const pairs = () => board(520, 200, ...([['A', 2, 110], ['G', 3, 350]] as const).map(([n, bonds, x]) => {
    const m = MATE[n];
    return `<rect x="${x - 60}" y="14" width="120" height="56" rx="10" fill="${tint[n]}"/>${text(x, 53, n, 34, 'dark')}<rect x="${x - 60}" y="128" width="120" height="56" rx="10" fill="${tint[m]}"/>${text(x, 167, m, 34, 'dark')}`
      + Array.from({ length: bonds }, (_, i) => path(`M${x + (i - (bonds - 1) / 2) * 34} 76V122`, `bond r${i + 1}`)).join('') + text(x + 80, 107, `${bonds}`, 26, 'one', 'start');
  }));

  /** Prawdziwe trójki nici kodującej: GCT = alanina, GGA = glicyna, TCT = seryna. */
  const words = () => board(520, 210, ...([['GCT', 'alanina'], ['GGA', 'glicyna'], ['TCT', 'seryna']] as const).map(([w, acid], i) => {
    const x = 14 + i * 172;
    return [...w].map((n, k) => brick(x + k * 49, 12, n, tint[n])).join('') + path(`M${x} 66v10h142v-10`, 'rule')
      + group(`r${i * 2 + 1}`, path(`M${x + 71} 84v22`, 'rule'), i ? path(`M${x - 24} 138h14`, 'link') : '', `<rect x="${x - 6}" y="112" width="154" height="52" rx="26" class="warm-fill"/>`, text(x + 71, 146, acid, 24, 'dark'));
  }), text(260, 200, 'łańcuch z aminokwasów, czyli białko', 20, 'dim r6'));

  /** Suwak: nici rozchodzą się od lewej do prawej, a do każdej dołączają pasujące litery. */
  const copy = () => {
    const line = 'ATGCCTGA', w = 52;
    return board(520, 300, ...[...line].map((n, i) => {
      const x = 34 + i * 57, late = (0.8 + i * 0.4).toFixed(2), fresh = (2.2 + i * 0.4).toFixed(2), m = MATE[n];
      // Odcinek nici jedzie razem ze swoją literą, więc suwak otwiera się od lewej do prawej.
      const thread = (y: number, cls = '') => path(`M${x - 3} ${y}h${w + 7}`, `spine ${cls}`);
      return `<g class="part" style="--y:75px;animation-delay:${late}s">${thread(22)}${brick(x, 28, n, tint[n], w)}</g><g class="part" style="--y:-75px;animation-delay:${late}s">${thread(276)}${brick(x, 226, m, tint[m], w)}</g>`
        + `<g class="fresh" style="animation-delay:${fresh}s">${thread(126, 'new')}${thread(172, 'new')}${brick(x, 76, m, tint[m], w)}${brick(x, 178, n, tint[n], w)}</g>`;
    }));
  };

  const shut = () => open(0);
  return {
    end: () => open(null),
    steps: [
      { level: 1, set: shut, labels: pick(one, 'pierwsza', 'druga'), say: 'DNA to przepis na białka.', more: 'Zapisany jest czterema literami: A, T, G i C. Litery to cztery rodzaje zasad, a ich kolejność wzdłuż nici to treść przepisu.' },
      { level: 2, set: shut, labels: pick(two, 'para A–T', 'para G–C: '), board: pairs(), say: 'Litery stoją w parach.', more: 'A pasuje tylko do T, a G tylko do C. Pierwszą parę łączą dwa wiązania, drugą trzy.' },
      { level: 2, set: shut, board: words(), focus: { at: pair, radius: 0.2 }, say: 'Trzy litery to jedno słowo.', more: 'Każde słowo mówi, jaki aminokwas dołożyć do białka. Komórka czyta je po kolei i składa łańcuch.' },
      { level: 3, set: shut, labels: pick(three, 'wiązanie', 'wodór'), say: 'Parę trzymają słabe wiązania.', more: 'Wodór jednej zasady przyciąga tlen albo azot drugiej. Takie wiązanie łatwo rozerwać i złożyć z powrotem.' },
      { level: 3, set: () => open(1), labels: pick(three, 'guanina', 'cytozyna'), say: 'Dlatego nici rozpinają się jak suwak.', more: 'Same nici zostają całe, puszczają tylko wiązania między nimi. W komórce suwak rozpina specjalne białko.' },
      { level: 1, set: shut, board: copy(), say: 'Z jednej cząsteczki powstają dwie takie same.', more: 'Do każdej rozpiętej nici dołączają pasujące litery: do A zawsze T, do G zawsze C. Kolejność się nie zmienia.' },
      { level: 1, set: shut, say: 'Tak przepis przechodzi do nowej komórki.', more: 'Przed podziałem komórka człowieka kopiuje ok. 6 miliardów par, a prawie wszystkie pomyłki od razu poprawia.' },
    ],
  };
}
