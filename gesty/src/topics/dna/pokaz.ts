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
    level: 3, tags: [{ text: () => (now.pull > 0.4 ? 'zaczepy puściły' : 'zaczepy trzymają'), at: at.hook(15, 0), near: true }], say: 'Zaczepy trzymają lekko, jak rzep.',
    more: 'Gdy coś pociągnie w obie strony, litery się rozchodzą, a potem łapią z powrotem. Boki drabiny się przy tym nie rwą.', term: 'wiązania wodorowe',
  };
  const steps: Step[] = [
    { level: 1, set: play('cialo'), focus: focus.person, tags: [{ text: 'Ty', at: at.you, side: -1 }, { text: '2 metry nitki', at: at.cell, near: true, when: () => now.hand > 0.4 }], say: 'W Twoim ciele jest przepis na Ciebie.', more: 'Ciało składa się z maleńkich komórek. Prawie w każdej jest kłębek nitki z przepisem. Po prawej widać tę nitkę z bliska.', term: 'DNA', note: 'Rozmiary nie są w skali. Te dwa metry to 46 kawałków nitki.' },
    { level: 1, set: play('skrecona'), focus: focus.twisted, tags: [{ text: 'bok', at: at.rail(21, 1), when: loose }, { text: 'szczebel', at: at.rung(20), side: -1, when: loose }, { text: 'tu jeszcze skręcona', at: at.twisted, side: 1, tone: 'plain', when: loose }], say: 'Nitka to skręcona drabina.', more: 'Rozkręćmy ją od góry. Niebieski i pomarańczowy bok łączą szczeble w różnych kolorach. Każda kulka to jeden atom.', term: 'podwójna helisa', note: 'Kolory są umowne: prawdziwe atomy ich nie mają.' },
    { level: 1, set: play('litery'), focus: focus.reading, tags: [{ text: 'cały alfabet', at: at.alphabet, side: 1, when: () => now.abc > 0.9 }], say: 'Przepis zapisano czterema literami.', more: 'Każdy kolor to jedna litera. Czyta się je po kolei, z góry na dół, a kolejność zmienia sens, jak w słowach KOT i KTO.' },
    { level: 1, set: play('trojki'), focus: focus.reading, say: 'Trzy litery to jedno polecenie.', more: 'Każda ramka znaczy: „dołóż taki koralik”. Tak powstaje długi sznur, a z takich sznurów są mięśnie, włosy i skóra.', term: 'białko', note: 'Po drodze komórka robi kopię przepisu i czyta z kopii.' },
    { level: 2, set: play('pary'), focus: focus.pairs, tags: [{ text: 'dwa zaczepy', at: at.hook(17, 0), side: -1 }, { text: 'trzy zaczepy', at: at.hook(14, 1), side: 1 }], say: 'A pasuje tylko do T, a G tylko do C.', more: 'Łączą je zaczepy, te świecące kreski. A i T mają po dwa, a G i C po trzy, więc pasują do siebie jak kawałki układanki.' },
    { level: 2, only: true, set: play('duze'), focus: focus.pairs, tags: [{ text: 'duża', at: at.base(17, 0), side: -1 }, { text: 'mała', at: at.base(17, 1), side: 1 }, { text: 'mała', at: at.base(14, 0), side: -1 }, { text: 'duża', at: at.base(14, 1), side: 1 }], say: 'Duża litera zawsze trafia na małą.', more: 'A i G są duże, a T i C małe. Dzięki temu każdy szczebel jest tak samo długi, a boki drabiny biegną równo.' },
    { ...tear, set: play('rzep'), focus: focus.pair },
    { level: 1, set: play('suwak'), focus: focus.whole, tags: [{ text: 'jedna połówka', at: at.rail(20, 0), side: -1 }, { text: 'druga połówka', at: at.rail(20, 1), side: 1 }], say: 'Dlatego drabina rozpina się jak suwak.', more: 'Zaczepy puszczają po kolei, od góry. Zostają dwie całe połówki, a przy każdej literze jest teraz wolne miejsce.', note: 'W komórce drabina rozpina się w wielu miejscach naraz.' },
    { level: 1, set: play('kopia'), focus: focus.whole, tags: [{ text: 'stara połówka', at: at.rail(18, 0), side: -1, when: copied(12) }, { text: 'nowa połówka', at: at.rail(15, 1, 0), side: -1, when: copied(9) }, { text: 'stara połówka', at: at.rail(18, 1), side: 1, when: copied(12) }, { text: 'nowa połówka', at: at.rail(15, 0, 1), side: 1, when: copied(9) }], say: 'I z jednej robią się dwie.', more: 'Na wolne miejsca siadają pasujące litery: przy A tylko T, a przy G tylko C. Dlatego obie drabiny są takie same.', term: 'replikacja DNA', note: 'Naprawdę jedna z nowych połówek powstaje po kawałku.' },
    { level: 1, set: play('podzial'), focus: focus.cells, tags: [{ text: 'cały przepis', at: at.rail(20, 0), side: -1, when: divided }, { text: 'cały przepis', at: at.rail(20, 1), side: 1, when: divided }], say: 'Dlatego rośniesz, a rany się goją.', more: 'Komórka dzieli się na dwie, a każda dostaje swoją drabinę. Tak przybywa komórek, gdy rośniesz i gdy zarasta skóra.', term: 'mitoza', note: 'Naprawdę nitka jest dużo cieńsza i zwinięta w kłębek.' },
    { level: 1, set: play('wszedzie'), focus: focus.all, tags: at.parts.map((p, k) => ({ ...p, text: ['komórka oka', 'komórka ręki', 'komórka stopy'][k], when: () => now.parts > k + 0.4 })), say: 'Każda komórka ma ten sam przepis.', more: 'I w oku, i w ręce, i w stopie. Każda czyta z niego to, co jej potrzebne. Stąd ciało wie, jak ma wyglądać.' },
  ];
  const near: Step[] = [
    { level: 3, set: play('magnesy'), focus: focus.usual, tags: [{ text: 'wodór', at: poles.hydrogen, side: 1 }, { text: 'tlen', at: poles.oxygen, side: -1, tone: 'cold' }], say: 'Litery przyciągają się jak magnesy.', more: 'Czerwone miejsca to wodór. Ciągnie on do niebieskich miejsc drugiej litery. Takie przyciąganie to właśnie zaczep.' },
    { ...tear, set: play('jednaPara'), focus: focus.usual },
  ];
  return { show: { steps, end }, alone: { steps: near, end } };
}
