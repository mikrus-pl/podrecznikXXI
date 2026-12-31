import type * as THREE from 'three';
import { type Show, type Step, V } from '../../playground/objects/shapes';
import type { CrewAct, crews } from './grupka';
import type { equation, NumbersAct, numbers } from './liczby';
import { MM, NM, UM } from './miary';
import type { adder } from './sumator';
import type { Transistor } from './tranzystor';

/**
 * Pokaz „Jak komputer liczy 2 + 2” dla kogoś, kto nigdy o tym nie słyszał. Tranzystor to kran dla prądu, sygnał to lampka,
 * a dodawanie to gaszenie i zapalanie lampek. Wszystko dzieje się na modelu: kran z kurkiem na poziomie 4, liczby z lampek na drutach
 * poziomu 2, dwa krany przy odpływie i pięć takich grupek na poziomie 3. Fachowe nazwy padają najwyżej raz, małym drukiem.
 */
type Bit = 0 | 1;

/** Co robi model w danym kroku; czego tu nie ma, tego w pokazie nie widać. */
export interface Scene { ask?: 'pytanie' | 'odpowiedz'; tap?: Bit | 'blink'; rows?: NumbersAct; pair?: CrewAct; five?: boolean; inputs?: [Bit, Bit] }

interface Stage {
  play: (level: number, scene: Scene) => void;
  end: () => void;
  asked: ReturnType<typeof equation>; rows: ReturnType<typeof numbers>; pair: ReturnType<typeof crews>; five: ReturnType<typeof adder>;
  tap: Transistor;
  /** Krany na dnie wykopu z poziomu 2. */
  floor: THREE.Object3D;
}

export function lesson({ play, end, asked, rows, pair, five, tap, floor }: Stage): Show {
  const step = (level: number, scene: Scene, s: Omit<Step, 'level' | 'set'>): Step => ({ level, set: () => play(level, scene), ...s });
  const look = (at: THREE.Object3D, radius: number, x: number, y: number, wide = 1) => ({ at, radius, view: V(x, y, 1).normalize(), wide });
  // Kran i grupki oglądamy z boku i trochę z góry: widać naraz drogę prądu i to, co nad nią. Lampki i pięć grupek bardziej z góry.
  const chip = look(asked.middle, 9.6 * MM, -0.1, 0.6), one = look(tap.marks.middle, 50 * NM, 0.08, 0.45), count = look(rows.marks.row, 0.9 * UM, 0.06, 0.8, 1.36), sum = look(rows.marks.middle, 1.24 * UM, 0.06, 0.85);
  const team = look(pair.marks.middle, 78 * NM, 0.05, 0.42), both = look(pair.marks.both, 112 * NM, 0.03, 0.42, 1.44), all = look(five.marks.middle, 174 * NM, 0.03, 1.1), near = look(tap.marks.top, 38 * NM, 0.05, 0.4);
  const steps: Step[] = [
    step(1, { ask: 'pytanie' }, { focus: chip, say: 'To on liczy wszystko w komputerze.', more: 'Gra, film i wiadomość to dla niego rachunki. Damy mu coś prostego: 2 + 2. Pytanie biegnie do niego po ścieżkach.', term: 'procesor' }),

    step(4, { tap: 0 }, {
      focus: one, tags: [{ text: 'kurek', at: tap.marks.hub, side: 1, tone: 'plain' }, { text: 'zasuwa', at: tap.marks.plate, side: 1, tone: 'plain' }, { text: 'prąd', at: tap.marks.crowd, side: -1 }],
      say: 'W środku są maleńkie krany.', more: 'Jest ich ponad 10 miliardów. Ten jest zakręcony: prąd, czyli białe kulki, odbija się od zasuwy. Lampka nie świeci.', term: 'tranzystor', note: 'Kurek, zasuwę, kabelek i lampkę dorysowaliśmy.',
    }),
    step(4, { tap: 1 }, {
      focus: one, tags: [{ text: 'sygnał', at: tap.marks.wire, side: -1 }, { text: 'prąd dopływa', at: tap.marks.drain, side: 1, when: () => tap.flowing }],
      say: 'Sygnał odkręca kran i prąd płynie.', more: 'Sygnał to też prąd, tylko z innego kabelka. Dlatego jeden kran może odkręcić następny.', note: 'Naprawdę nic się tu nie kręci: sygnał przyciąga kulki i otwiera im drogę.',
    }),
    step(4, { tap: 'blink' }, {
      focus: near, tags: [{ text: () => (tap.flowing ? 'jest prąd: 1' : 'nie ma prądu: 0'), at: tap.marks.bulb, side: 1 }],
      say: 'Komputer zna tylko dwie cyfry.', more: 'Jest prąd i lampka świeci: to 1. Nie ma prądu i lampka jest ciemna: to 0. Komputerowi to wystarcza.',
    }),

    step(2, { rows: 'licz' }, {
      focus: count, tags: [{ text: 'tyle jest warta', at: rows.marks.worth, side: -1, tone: 'plain' }],
      say: 'Z lampek układa się liczby.', more: 'Każda jest coś warta: 4, 2 albo 1. Liczą się tylko te, które świecą. Dwa i jeden to trzy.', term: 'system binarny', note: 'Lampki dorysowaliśmy, żeby było widać, w których kabelkach jest prąd.',
    }),
    step(2, { rows: 'dodaj' }, { focus: sum, say: 'A teraz 2 + 2.', more: 'Dwie dwójki to jedna czwórka. W wyniku ma więc świecić tylko lampka warta 4. Kto o tym decyduje?' }),
    step(2, {}, {
      only: true, focus: look(floor, 1.3 * UM, 0.1, 0.9), tags: [{ text: 'tu są krany', at: floor }],
      say: 'Decydują krany na samym dole.', more: 'Sygnały schodzą do nich piętro po piętrze. Krany zapalają i gaszą lampki wyniku. Z bliska widać je poziom głębiej.',
    }),

    step(3, { pair: 'jeden', inputs: [1, 0] }, {
      focus: team, tags: [{ text: 'odpływ', at: pair.one.marks.drain, side: -1, tone: 'plain' }, { text: 'zakręcony', at: pair.one.marks.shut, side: 1 }, { text: 'lampka świeci', at: pair.one.marks.lamp, side: 1 }],
      say: 'O lampce decydują dwa krany.', more: 'Sterują nimi dwie dwójki u góry. Świeci tylko jedna, więc drugi kran jest zakręcony. Prąd nie ucieka do odpływu i zapala lampkę.', note: 'Lampki, kurki i odpływ dorysowaliśmy. Strzałki pokazują umowny kierunek prądu, a kulki biegną w drugą stronę.',
    }),
    step(3, { pair: 'oba', inputs: [1, 1] }, {
      focus: team, tags: [{ text: 'prąd ucieka', at: pair.one.marks.drain, side: -1, when: () => pair.one.dark }, { text: 'lampka gaśnie', at: pair.one.marks.lamp, side: 1, tone: 'cold', when: () => pair.one.dark }],
      say: 'Dwa sygnały naraz? Lampka gaśnie.', more: 'Świecą obie dwójki, więc oba krany są odkręcone i prąd ucieka do odpływu. Krany niczego nie rozumieją, a jednak zdecydowały.', term: 'bramka logiczna', note: 'Naprawdę dwa inne krany odcinają wtedy jeszcze dopływ.',
    }),
    step(3, { pair: 'nastepna', inputs: [1, 1] }, {
      focus: both, tags: [{ text: 'brak sygnału', at: pair.marks.wire, tone: 'cold', near: true, when: () => pair.one.dark }],
      say: 'Zgasła? To następna się zapala.', more: 'Lampka pierwszej grupki steruje drugą. Teraz jest ciemna, więc druga para kranów jest zakręcona, a prąd zapala lampkę wartą 4.',
    }),
    step(3, { five: true, inputs: [1, 1] }, {
      focus: all, tags: [{ text: '2 + 0 = 2', at: five.marks.two, side: 1, when: () => five.sum === 2 }, { text: '2 + 2 = 4', at: five.marks.four, side: -1, when: () => five.sum === 4 }],
      say: 'Pięć takich grupek umie dodawać.', more: 'Najpierw świeci jedna dwójka i wynik to 2. Zapala się druga, grupki podają sobie sygnał: 2 gaśnie, a zapala się 4.', term: 'półsumator', rare: true,
    }),
    step(1, { ask: 'odpowiedz' }, { focus: chip, say: 'I to cały sekret.', more: 'Komputer nie myśli. Bardzo szybko odkręca i zakręca miliardy maleńkich kranów.' }),
  ];
  return { steps, end };
}
