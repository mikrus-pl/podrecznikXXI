import type * as THREE from 'three';
import type { Show } from '../../playground/objects/shapes';
import { circle, group, path, person, pic, rect, text } from '../plansza';

/** Pokaz „Skąd ciało wie, jak ma wyglądać”: instrukcja z czterech liter, układanka i suwak. */
interface Handles {
  /** Rozchylenie pary: 0 = zapięta, 1 = rozpięta, `null` = zwykły rytm. */
  open: (part: number | null) => void;
  /** Czy z jednej nitki mają się zrobić dwie. */
  twins: (on: boolean) => void;
  at: Record<'pair' | 'left' | 'right', THREE.Object3D>;
  tint: Record<string, string>;
}
const MATE: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };

export function lesson({ open, twins, at, tint }: Handles): Show {
  const brick = (x: number, y: number, n: string, w = 60, h = 60) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${tint[n]}"/>${text(x + w / 2, y + h / 2 + 12, n, 34, 'dark')}`;
  const word = (x: number, y: number, w: string, k = 66) => [...w].map((n, i) => brick(x + i * k, y, n)).join('');
  const plain = (x: number, y: number, w: string) => [...w].map((n, i) => rect(x + i * 66, y, 60, 60, 9, 'box') + text(x + i * 66 + 30, y + 42, n, 34)).join('');

  /** Rozwinięta nitka z jednej komórki obok człowieka. */
  const thread = () => pic(person(150, 390, 306), path('M300 396' + Array.from({ length: 9 }, (_, i) => `q${i % 2 ? -34 : 34} -20 0 -40`).join(''), 'spine new'), path('M352 396V36M342 36h20M342 396h20', 'rule'), text(376, 226, '2 metry', 40, 'one', 'start'), text(376, 266, 'nitki', 28, 'dim', 'start'));
  /** Te same litery w innej kolejności znaczą co innego. */
  const order = () => pic(plain(30, 40, 'KOT'), text(290, 82, 'zwierzę', 32, '', 'start'), plain(30, 124, 'KTO'), text(290, 166, 'pytanie', 32, '', 'start'), path('M30 212H530', 'rule'),
    group('r2', word(30, 240, 'TCA'), text(290, 282, 'jedno polecenie', 32, '', 'start')), group('r3', word(30, 324, 'ACT'), text(290, 366, 'zupełnie inne', 32, '', 'start')));
  /** Trzy litery = jeden klocek; klocki łączą się w łańcuch. */
  const beads = () => {
    const forms = [(x: number) => circle(x, 262, 40, 'bead-a'), (x: number) => rect(x - 38, 224, 76, 76, 12, 'bead-b'), (x: number) => path(`M${x} 218l46 82h-92z`, 'bead-c')];
    return pic(...['GCT', 'GGA', 'TCT'].map((w, i) => { const x = 14 + i * 186; return [...w].map((n, k) => brick(x + k * 54, 40, n, 50, 56)).join('') + group(`r${i * 2 + 1}`, path(`M${x + 79} 112v82`, 'rule'), i ? path(`M${x - 62} 262h100`, 'link') : '', forms[i](x + 79)); }),
      group('r6', text(280, 372, 'z takich sznurów są np. włosy', 32, 'dim')));
  };
  /** Puzzle: A z T, G z C. */
  const puzzle = () => {
    const piece = (x: number, n: string, round: boolean) => { const m = MATE[n], tab = round ? 'a26 26 0 0 0 52 0' : 'l26 34l26 -34';
      return `<path d="M${x} 40h160v116h-54${round ? 'a26 26 0 0 1 -52 0' : 'l-26 34l-26 -34'}h-54z" style="fill:${tint[n]}"/>${text(x + 80, 108, n, 52, 'dark')}<g class="fit"><path d="M${x} 166h54${tab}h54v126h-160z" style="fill:${tint[m]}"/>${text(x + 80, 268, m, 52, 'dark')}</g>`; };
    return pic(piece(70, 'A', true), piece(330, 'G', false), text(280, 372, 'tylko tak pasują', 32, 'dim'));
  };
  /** Suwak od kurtki. */
  const zip = () => pic(...Array.from({ length: 13 }, (_, i) => { const y = 24 + i * 29, gap = Math.max(0, 7 - i) * 15; return rect(280 - 58 - gap, y, 50, 15, 5, 'cold-fill') + rect(280 + 8 + gap, y + 8, 50, 15, 5, 'warm-fill'); }),
    path('M114 14L222 216V404M446 14L338 216V404', 'cloth'), rect(252, 216, 56, 62, 14, 'metal'), rect(270, 270, 20, 66, 8, 'metal'));
  /** Nici rozchodzą się od lewej do prawej, a do każdej dołączają pasujące litery. */
  const copy = () => pic(...[...'ATGCCTGA'].map((n, i) => {
    const x = 18 + i * 66, m = MATE[n], late = (1 + i * 0.4).toFixed(2), fresh = (2.8 + i * 0.4).toFixed(2), thread_ = (y: number, cls = '') => path(`M${x - 3} ${y}h66`, `spine ${cls}`);
    return `<g class="part" style="--y:104px;animation-delay:${late}s">${thread_(24)}${brick(x, 32, n)}</g><g class="part" style="--y:-104px;animation-delay:${late}s">${thread_(396)}${brick(x, 328, m)}</g>`
      + `<g class="fresh" style="animation-delay:${fresh}s">${thread_(168, 'new')}${thread_(252, 'new')}${brick(x, 98, m)}${brick(x, 260, n)}</g>`;
  }));
  /** Komórka dzieli się i każda dostaje całą instrukcję. */
  const split = () => {
    const helix = (x: number, y: number) => path(`M${x - 14} ${y - 42}c42 28-14 56 28 84M${x + 14} ${y - 42}c-42 28 14 56-28 84`, 'helix');
    const cell = (x: number, y: number) => circle(x, y, 74, 'cell') + helix(x, y);
    return pic(cell(280, 96), arrow2(236, 176, 176, 226), arrow2(324, 176, 384, 226), group('r2', cell(140, 310), cell(420, 310)));
  };
  const arrow2 = (x0: number, y0: number, x1: number, y1: number) => path(`M${x0} ${y0}L${x1} ${y1}`, 'way-on');

  const shut = () => { open(0); twins(false); };
  return {
    end: () => { open(null); twins(false); },
    steps: [
      { level: 1, set: shut, picture: thread(), say: 'W Twoim ciele jest przepis na Ciebie.', more: 'Ciało składa się z maleńkich komórek. Prawie w każdej są dwa metry takiej nitki z przepisem. Zobaczmy, jak się go czyta.', term: 'DNA' },
      { level: 2, set: shut, tags: [{ text: 'litery są w środku', at: at.pair }], picture: order(), say: 'Zapisany jest czterema literami.', more: 'A, T, G i C. To cztery rodzaje znaków na nitce. Liczy się ich kolejność, tak jak w zwykłych słowach.' },
      { level: 2, set: shut, focus: { at: at.pair, radius: 0.2 }, picture: beads(), say: 'Trzy litery to jedno polecenie.', more: 'Na przykład: „dołóż taki koralik”. Komórka czyta je po kolei i nawleka koraliki. Z takich sznurów jest zrobione ciało.', term: 'białko' },
      { level: 2, set: shut, tags: [{ text: 'para liter', at: at.pair }], picture: puzzle(), say: 'Nitka jest podwójna, jak drabina.', more: 'Każdy szczebel to para liter. A pasuje tylko do T, a G tylko do C, jak kawałki układanki.' },
      { level: 3, set: () => { open(1); twins(false); }, tags: [{ text: 'jedna połówka', at: at.left }, { text: 'druga połówka', at: at.right }], picture: zip(), say: 'Drabinę da się rozpiąć jak suwak.', more: 'Pary trzymają się tylko trochę, więc połówki łatwo się rozchodzą i żadna się przy tym nie rwie.' },
      { level: 1, set: () => { open(0); twins(true); }, picture: copy(), say: 'I z jednej robią się dwie.', more: 'Każda połówka dobiera brakujące litery. Wiadomo jakie, bo do A pasuje tylko T, a do G tylko C.' },
      { level: 1, set: () => { open(0); twins(true); }, picture: split(), say: 'Dlatego rośniesz, a rany się goją.', more: 'Gdy komórka dzieli się na dwie, każda dostaje własny, cały przepis i wie, co robić.' },
    ],
  };
}
