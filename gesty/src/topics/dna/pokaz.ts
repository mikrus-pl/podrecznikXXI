import type * as THREE from 'three';
import type { Show, Step } from '../../playground/objects/shapes';
import type { Film } from './film';

/**
 * Pokaz „Skąd ciało wie, jak ma wyglądać?”: przepis z czterech liter, sznur z koralików, suwak i dwie nitki z jednej.
 * Co się przy tym dzieje na modelu, mówi `film.ts`.
 */
export function lesson({ play, end, focus, at, now }: Film, poles: Record<'hydrogen' | 'oxygen', THREE.Object3D>): { show: Show; alone: Show } {
  const loose = () => now.upper > 0.97, copied = (pair: number) => () => now.dock < pair, divided = () => now.split > 0.98;
  const tear = {
    level: 3, tags: [{ text: () => (now.pull > 0.4 ? 'zaczepy szczebla puściły' : 'zaczepy szczebla trzymają'), at: at.hook(15, 0), near: true }], say: 'Szczeble drabinki DNA trzymają jak rzep.',
    more: 'DNA to drabinka z przepisem na ciało. Gdy coś rozciąga ją na boki, połówki szczebli puszczają, a potem znów się łączą. Same boki drabinki się nie rwą.', term: 'wiązania wodorowe (zaczepy)',
  };
  const steps: Step[] = [
    { level: 1, set: play('cialo'), focus: focus.person, tags: [{ text: 'Twoje ciało', at: at.you, side: -1 }, { text: 'w komórce: 2 metry nitki', at: at.cell, near: true, when: () => now.hand > 0.4 }], say: 'W Twoim ciele jest przepis na Ciebie.', more: 'Ciało składa się z maleńkich komórek. Prawie w każdej jest kłębek nitki z przepisem, jak zbudować ciało. Po prawej widać tę nitkę z bliska.', term: 'DNA', note: 'Rozmiary nie są prawdziwe. Nitka w jednej komórce ma razem 2 metry i składa się z 46 kawałków.' },
    { level: 1, set: play('skrecona'), focus: focus.twisted, tags: [{ text: 'bok drabinki', at: at.rail(21, 1), when: loose }, { text: 'szczebel drabinki', at: at.rung(20), side: -1, when: loose }, { text: 'tu drabinka jest skręcona', at: at.twisted, side: 1, tone: 'plain', when: loose }], say: 'DNA, przepis na ciało, to skręcona drabinka.', more: 'Rozkręćmy ją od góry. Ma dwa boki, niebieski i pomarańczowy, a między nimi kolorowe szczeble. Każda kulka na modelu to jeden atom.', term: 'podwójna helisa', note: 'Kolory wybraliśmy sami: prawdziwe atomy ich nie mają.' },
    { level: 1, set: play('litery'), focus: focus.reading, tags: [{ text: 'cały alfabet DNA', at: at.alphabet, side: 1, when: () => now.abc > 0.9 }], say: 'Przepis na ciało zapisano czterema literami.', more: 'Ten przepis to DNA. Wygląda jak drabinka, a każdy kolor szczebla to jedna litera. Litery czyta się po kolei, bo kolejność zmienia sens, jak w słowach KOT i KTO.' },
    { level: 1, set: play('trojki'), focus: focus.reading, say: 'Trzy litery DNA to jedno polecenie.', more: 'DNA to przepis na ciało, zapisany literami. Każde trzy mówią, jaką cząstkę dołożyć do białka, jak koralik do sznura. Z białek są mięśnie, włosy i skóra.', note: 'Po drodze komórka robi kopię przepisu i czyta z kopii.' },
    { level: 2, set: play('pary'), focus: focus.pairs, tags: [{ text: 'A i T: dwa zaczepy', at: at.hook(17, 0), side: -1 }, { text: 'G i C: trzy zaczepy', at: at.hook(14, 1), side: 1 }], say: 'Litera A pasuje tylko do T, a G tylko do C.', more: 'DNA to drabinka z przepisem na ciało, a litery to połówki jej szczebli. Łączą je zaczepy (świecące kreski): A i T mają po dwa, a G i C po trzy, więc tylko tak pasują.' },
    { level: 2, only: true, set: play('duze'), focus: focus.pairs, tags: [{ text: 'większa część', at: at.base(17, 0), side: -1 }, { text: 'mniejsza część', at: at.base(17, 1), side: 1 }, { text: 'mniejsza część', at: at.base(14, 0), side: -1 }, { text: 'większa część', at: at.base(14, 1), side: 1 }], say: 'Każdy szczebel DNA jest tak samo długi.', more: 'DNA to drabinka z przepisem na ciało. Każdy jej szczebel ma część większą (literę A albo G) i mniejszą (T albo C). Dlatego boki drabinki biegną równo.' },
    { ...tear, set: play('rzep'), focus: focus.pair },
    { level: 1, set: play('suwak'), focus: focus.whole, tags: [{ text: 'jedna połówka drabinki', at: at.rail(20, 0), side: -1 }, { text: 'druga połówka drabinki', at: at.rail(20, 1), side: 1 }], say: 'Drabinka DNA rozpina się jak suwak.', more: 'DNA to drabinka z przepisem na ciało. Zaczepy w jej szczeblach puszczają po kolei, od góry. Zostają dwie połówki, a do każdej komórka dobuduje brakującą.', note: 'W komórce drabinka rozpina się w wielu miejscach naraz.' },
    { level: 1, set: play('kopia'), focus: focus.whole, tags: [{ text: 'stara połówka drabinki', at: at.rail(18, 0), side: -1, when: copied(12) }, { text: 'nowa połówka drabinki', at: at.rail(15, 1, 0), side: -1, when: copied(9) }, { text: 'stara połówka drabinki', at: at.rail(18, 1), side: 1, when: copied(12) }, { text: 'nowa połówka drabinki', at: at.rail(15, 0, 1), side: 1, when: copied(9) }], say: 'Z jednej drabinki DNA robią się dwie.', more: 'Każdy szczebel to para liter: A z T albo G z C. Gdy drabinka rozpina się na pół, każda połówka dobiera brakujące litery. Dlatego obie nowe mają ten sam przepis na ciało.', term: 'replikacja DNA', note: 'Naprawdę jedna z nowych połówek powstaje po kawałku.' },
    { level: 1, set: play('podzial'), focus: focus.cells, tags: [{ text: 'cały przepis na ciało', at: at.rail(20, 0), side: -1, when: divided }, { text: 'cały przepis na ciało', at: at.rail(20, 1), side: 1, when: divided }], say: 'Dzięki kopiom DNA rośniesz i goją się rany.', more: 'Komórka ciała dzieli się na dwie, a każda dostaje kopię DNA, czyli cały przepis na ciało. Tak przybywa komórek, gdy rośniesz i gdy goi się skóra.', term: 'mitoza', note: 'Naprawdę nitka DNA jest dużo cieńsza i zwinięta w kłębek.' },
    { level: 1, set: play('wszedzie'), focus: focus.all, tags: at.parts.map((p, k) => ({ ...p, text: ['komórka oka', 'komórka ręki', 'komórka stopy'][k], when: () => now.parts > k + 0.4 })), say: 'Każda komórka ciała ma ten sam przepis.', more: 'Komórki oka, ręki i stopy mają takie samo DNA, czyli przepis na całe ciało. Każda czyta z niego tylko to, co jej potrzebne. Stąd ciało wie, jak ma wyglądać.' },
  ];
  const near: Step[] = [
    { level: 3, set: play('magnesy'), focus: focus.usual, tags: [{ text: 'czerwone: atom wodoru', at: poles.hydrogen, side: 1 }, { text: 'niebieskie: atom tlenu', at: poles.oxygen, side: -1, tone: 'cold' }], say: 'Połówki szczebla DNA trzymają się jak magnesy.', more: 'DNA to drabinka z przepisem na ciało. Jej szczebel ma dwie połówki: czerwone miejsca jednej przyciągają niebieskie miejsca drugiej.' },
    { ...tear, set: play('jednaPara'), focus: focus.usual },
  ];
  return { show: { steps, end }, alone: { steps: near, end } };
}
