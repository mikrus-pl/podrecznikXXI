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
    step(1, { ask: 'pytanie' }, { focus: chip, say: 'Procesor liczy wszystko w komputerze.', more: 'Gra, film i wiadomość to dla niego rachunki. Dajmy mu coś prostego: 2 + 2. Pytanie biegnie do niego jako prąd, po cienkich złotych ścieżkach.' }),

    step(4, { tap: 0 }, {
      focus: one, tags: [{ text: 'kurek kranu', at: tap.marks.hub, side: 1, tone: 'plain' }, { text: 'zasuwa zatrzymuje prąd', at: tap.marks.plate, side: 1, tone: 'plain' }, { text: 'prąd, czyli białe kulki', at: tap.marks.crowd, side: -1 }],
      say: 'W procesorze są maleńkie krany dla prądu.', more: 'Procesor to część komputera, która liczy. Ma ponad 10 miliardów kranów. Ten jest zakręcony: prąd, czyli białe kulki, odbija się i nie dociera do lampki.', term: 'tranzystor', note: 'Kurek, zasuwę, kabelek i lampkę dorysowaliśmy.',
    }),
    step(4, { tap: 1 }, {
      focus: one, tags: [{ text: 'sygnał z innego kabelka', at: tap.marks.wire, side: -1 }, { text: 'prąd dopływa do lampki', at: tap.marks.drain, side: 1, when: () => tap.flowing }],
      say: 'W komputerze prąd otwiera kran dla prądu.', more: 'Taki kran przepuszcza prąd albo go zatrzymuje. Otwiera go sygnał, czyli prąd z innego kabelka. Dzięki temu jeden kran otwiera następny i robi się z nich maszyna do liczenia.', note: 'Naprawdę nic się tu nie kręci: sygnał przyciąga białe kulki, czyli prąd, i otwiera im drogę.',
    }),
    step(4, { tap: 'blink' }, {
      focus: near, tags: [{ text: () => (tap.flowing ? 'jest prąd: 1' : 'nie ma prądu: 0'), at: tap.marks.bulb, side: 1 }],
      say: 'Komputer zna tylko dwie cyfry: 0 i 1.', more: 'Prąd w kabelku komputera oznacza 1 i wtedy lampka na obrazku świeci. Brak prądu oznacza 0. Tak zapisane są zdjęcia, filmy i gry.',
    }),

    step(2, { rows: 'licz' }, {
      focus: count, tags: [{ text: 'tyle warta jest lampka', at: rows.marks.worth, side: -1, tone: 'plain' }],
      say: 'Komputer układa liczby z zer i jedynek.', more: 'Jedynka to lampka zapalona, a zero zgaszona. Lampki są warte 4, 2 i 1. Gdy świecą 2 i 1, razem to 3. W komputerze zamiast lampek jest prąd w kabelkach.', term: 'system binarny', note: 'Lampki dorysowaliśmy, żeby było widać, w których kabelkach jest prąd.',
    }),
    step(2, { rows: 'dodaj' }, { focus: sum, say: 'Tak komputer zapisuje 2 + 2 = 4.', more: 'Komputer zapisuje liczby jakby rzędem lampek wartych 4, 2 i 1. Dwójka to zapalona lampka warta 2. Dwa i dwa to cztery, więc ma się zapalić lampka warta 4. Co ją zapali?' }),
    step(2, {}, {
      only: true, focus: look(floor, 1.3 * UM, 0.1, 0.9), tags: [{ text: 'tu są krany dla prądu', at: floor }],
      say: 'Procesor liczy maleńkimi kranami dla prądu.', more: 'Procesor to część komputera, która liczy. Prąd schodzi kabelkami, piętro po piętrze, a na dole krany puszczają go albo zatrzymują. Tak powstaje wynik.',
    }),

    step(3, { pair: 'jeden', inputs: [1, 0] }, {
      focus: team, tags: [{ text: 'odpływ dla prądu', at: pair.one.marks.drain, side: -1, tone: 'plain' }, { text: 'ten kran jest zamknięty', at: pair.one.marks.shut, side: 1 }, { text: 'lampka świeci', at: pair.one.marks.lamp, side: 1 }],
      say: 'Dwa krany dla prądu sterują jedną lampką.', more: 'Procesor, czyli część komputera, która liczy, dodaje 2 + 2. Pierwsza dwójka otworzyła swój kran, druga jeszcze nie. Prąd nie ma którędy uciec, więc zapala lampkę.', note: 'Lampki, kurki i odpływ dorysowaliśmy. Strzałki rysuje się od plusa do minusa, choć białe kulki biegną odwrotnie.',
    }),
    step(3, { pair: 'oba', inputs: [1, 1] }, {
      focus: team, tags: [{ text: 'prąd ucieka do odpływu', at: pair.one.marks.drain, side: -1, when: () => pair.one.dark }, { text: 'lampka gaśnie', at: pair.one.marks.lamp, side: 1, tone: 'cold', when: () => pair.one.dark }],
      say: 'Dwa otwarte krany dla prądu gaszą lampkę.', more: 'Procesor, czyli część komputera, która liczy, dodaje 2 + 2. Obie dwójki otworzyły swoje krany, więc prąd ucieka do odpływu i lampka gaśnie. Z takich kroków składa się liczenie.', term: 'bramka logiczna', note: 'Naprawdę dwa inne krany odcinają wtedy dopływ prądu.',
    }),
    step(3, { pair: 'nastepna', inputs: [1, 1] }, {
      focus: both, tags: [{ text: 'tu nie ma sygnału', at: pair.marks.wire, tone: 'cold', near: true, when: () => pair.one.dark }],
      say: 'Gdy jedna lampka gaśnie, zapala się następna.', more: 'Krany w procesorze komputera podają sobie sygnał. Pierwsza lampka zgasła, więc następne krany się zamknęły. Prąd nie ma którędy uciec i zapala lampkę, która oznacza 4.',
    }),
    step(3, { five: true, inputs: [1, 1] }, {
      focus: all, tags: [{ text: '2 + 0 = 2', at: five.marks.two, side: 1, when: () => five.sum === 2 }, { text: '2 + 2 = 4', at: five.marks.four, side: -1, when: () => five.sum === 4 }],
      say: 'Pięć grup kranów dla prądu umie dodawać.', more: 'W procesorze krany puszczają prąd albo go zatrzymują. Mają dodać dwie lampki, każda warta 2. Gdy świeci jedna, zapalają wynik 2. Gdy świecą obie, zapalają wynik 4.', term: 'półsumator', rare: true,
    }),
    step(1, { ask: 'odpowiedz' }, { focus: chip, say: 'Procesor policzył, że 2 + 2 = 4.', more: 'Procesor to część komputera, która liczy. Nie myśli: bardzo szybko otwiera i zamyka miliardy maleńkich kranów dla prądu i tak wychodzi wynik.' }),
  ];
  return { steps, end };
}
