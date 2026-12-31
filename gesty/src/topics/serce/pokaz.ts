import * as THREE from 'three';
import { mark, type Note, type Show, type Step, V } from '../../playground/objects/shapes';
import { type ActName, ACTS, type Rhythm } from './rytm';

/**
 * Pokaz „Po co serce bije?” dla kogoś, kto widzi to pierwszy raz. Wszystko tłumaczy się na modelu: patrzymy na serce od przodu,
 * więc lewa strona człowieka jest na ekranie po prawej, a krew bez tlenu jest niebieska i po lewej.
 */
type At = Record<'left' | 'right' | 'pumpL' | 'pumpR' | 'hallL' | 'hallR' | 'wall' | 'thin' | 'spark' | 'door' | 'cord' | 'in' | 'out' | 'cup' | 'air' | 'lung' | 'aorta' | 'head' | 'arm' | 'foot', THREE.Object3D>;

/** Kiedy widać dopisek: gdy prąd jest między dwiema chwilami swojej drogi albo gdy tlen dotarł już tak daleko od serca. */
interface When { during: (a: number, b: number) => () => boolean; warmed: (far: number) => () => boolean }

export function lesson(rhythm: Rhythm, root: THREE.Object3D, spot: (x: number, y: number, zoom?: number) => THREE.Vector3, at: At, { during, warmed }: When): Show {
  const step = (act: ActName, view: Step['focus'], s: Omit<Step, 'level' | 'set' | 'focus'>): Step => ({ level: ACTS[act].level, set: () => rhythm.play(act), focus: view, ...s });
  /** Kadr od przodu: środek w osiach serca i promień. Gdy krok pomniejsza serce, środek przesuwa się razem z nim. */
  const front = V(0.02, 0.08, 1).normalize(), see = (x: number, y: number, radius: number, act?: ActName): NonNullable<Step['focus']> => ({ at: mark(root, spot(x, y, act && ACTS[act].zoom)), radius, view: front });
  const cold = (n: Omit<Note, 'tone'>): Note => ({ ...n, tone: 'cold' });
  const pumping = see(0.06, 0.09, 0.87), doors = see(0.34, 0.15, 0.3);
  return {
    end: () => rhythm.play(null),
    steps: [
      step('gdzie', see(-0.1, 2.2, 4.3), { tags: [{ text: () => `uderzenia serca: ${rhythm.beats}`, at: at.left, side: 1 }],
        say: 'Po co serce bije?', more: 'Twoje serce bije około 100 tysięcy razy na dobę, także teraz. Zajrzyjmy do środka i zobaczmy, po co.', note: 'Serce ma tu prawdziwą wielkość w porównaniu z ciałem.' }),
      step('filizanka', see(0.62, 0.17, 1.28), { tags: [{ text: 'tyle krwi na uderzenie', at: at.cup, side: 1 }],
        say: 'Serce to pompa, która tłoczy krew porcjami.', more: 'Zaciśnij pięść: serce jest mniej więcej takiej wielkości. Też się ściska i rozluźnia, a za każdym razem wypycha filiżankę krwi.', note: 'Filiżanka obok serca ma prawdziwą wielkość i mieści 70 ml. Ruch jest zwolniony.' }),

      step('dwie', see(0.05, 0.1, 0.96), { tags: [cold({ text: 'poczekalnia dla krwi', at: at.hallR, side: -1 }), cold({ text: 'niebieska pompa', at: at.pumpR, side: -1 }), { text: 'poczekalnia dla krwi', at: at.hallL, side: 1 }, { text: 'czerwona pompa', at: at.pumpL, side: 1 }],
        say: 'W sercu są dwie pompy obok siebie.', more: 'Niebieska pcha krew do płuc po tlen, a czerwona pcha krew z tlenem do całego ciała. Nad każdą jest poczekalnia, w której zbiera się krew.', term: 'komora (pompa) i przedsionek (poczekalnia)', note: 'Na niebiesko rysujemy krew bez tlenu. Naprawdę jest ciemnoczerwona.' }),
      step('napelnianie', pumping, { tags: [{ text: 'tędy krew wpływa', at: at.in, side: 1 }],
        say: 'Serce się rozluźnia i napełnia krwią.', more: 'Ściany serca rozsuwają się, jak pokazują żółte strzałki. W środku robi się miejsce i spływa tam krew, która czekała w górnej części serca.', term: 'rozkurcz' }),
      step('sciskanie', pumping, { tags: [{ text: 'tędy krew wypływa', at: at.aorta, side: -1 }],
        say: 'Serce się ściska i wypycha krew.', more: 'Ściany serca schodzą się i w środku robi się ciasno. Krew ucieka górą, jak woda ze ściśniętej butelki.', term: 'skurcz', note: 'Biała linia pokazuje, jak duże było serce przed chwilą.' }),

      step('otwarte', doors, { tags: [{ text: 'krew naciska z góry', at: at.hallL, side: 1 }, { text: 'drzwiczki otwarte', at: at.door, side: 1 }],
        say: 'Skąd krew wie, którędy płynąć?', more: 'Krew tego nie wie. Pilnują tego drzwiczki w sercu, które otwierają się tylko w jedną stronę. Tu krew naciska z góry, więc ją przepuszczają.', term: 'zastawka' }),
      step('zamkniete', doors, { tags: [cold({ text: 'drzwiczki zamknięte', at: at.door, side: 1 }), { text: 'sznurki trzymają drzwiczki', at: at.cord, side: 1 }, { text: 'krew ucieka tylko tędy', at: at.out, side: -1 }],
        say: 'Drzwiczki w sercu nie puszczą krwi z powrotem.', more: 'Gdy serce się ściska, krew napiera na drzwiczki od dołu i sama je zatrzaskuje. Mocne sznurki trzymają je, żeby nie otworzyły się w złą stronę.' }),
      step('puk', see(0.27, 0.17, 0.3), { tags: [{ text: 'drzwiczki na wejściu', at: at.in, side: 1 }, { text: 'drzwiczki na wyjściu', at: at.out, side: -1 }],
        say: 'Bicie serca to odgłos zamykanych drzwiczek.', more: 'W sercu są drzwiczki, przez które krew nie może zawrócić. Puk: zamykają się te na wejściu. Drugie puk: te na wyjściu. To słyszy lekarz przez słuchawki.', term: 'tony serca' }),

      step('pluca', see(-0.25, 0.55, 1.2, 'pluca'), { tags: [{ text: 'powietrze wpada do płuc', at: at.air, side: -1, tone: 'plain' }, cold({ text: 'niebieska pompa', at: at.right, side: -1 }), { text: 'tu krew bierze tlen', at: at.lung, side: 1 }],
        say: 'Niebieska pompa serca pcha krew do płuc.', more: 'Serce to dwie pompy. Ta niebieska na modelu pcha krew do płuc po tlen z powietrza. Krew wraca do serca, a druga pompa, czerwona, pcha ją do całego ciała.', term: 'mały obieg krwi' }),
      step('cialo', see(-0.27, 0.7, 1.2, 'cialo'), { tags: [{ text: 'tu krew oddaje tlen', at: at.head, side: -1 }, { text: 'czerwona pompa', at: at.left, side: 1 }],
        say: 'Czerwona pompa pcha krew do całego ciała.', more: 'Serce to dwie pompy. Z tej czerwonej na modelu krew niesie tlen do głowy, rąk i nóg. Gdy go odda, wraca do serca, a potem płynie do płuc po nowy.', term: 'duży obieg krwi' }),
      step('sciany', see(0.14, -0.27, 0.6), { tags: [cold({ text: 'cienka ściana pcha słabo', at: at.thin, side: -1 }), { text: 'gruba ściana pcha mocno', at: at.wall, side: 1 }],
        say: 'Czerwona pompa serca ma grubszą ścianę.', more: 'Serce to dwie pompy obok siebie. Niebieska pcha krew tylko do płuc, tuż obok. Czerwona pcha ją około 5 razy mocniej, aż do głowy i stóp, więc ma grubszy mięsień.' }),

      step('prad', see(0.05, 0.06, 1.0), { tags: [{ text: 'stąd rusza prąd', at: at.spark, side: -1 }, { text: '1. ściska się góra serca', at: at.hallL, side: 1, when: during(0.02, 0.25) }, { text: '2. ściska się dół serca', at: at.wall, side: 1, when: during(0.25, 0.7) }],
        say: 'Kto każe sercu bić?', more: 'Nikt. Jedno miejsce w sercu samo wysyła słaby prąd (na modelu to jasna smuga). Gdy prąd biegnie przez serce, mięsień się ściska: najpierw u góry, potem na dole.', term: 'węzeł zatokowy', note: 'Naprawdę prądu nie widać.' }),
      step('calosc', see(-0.27, -5.9, 4.4, 'calosc'), { tags: [{ text: 'tlen dla mózgu', at: at.head, side: -1, when: warmed(0.25) }, { text: 'tlen dla mięśni', at: at.arm, side: 1, when: warmed(0.14) }, { text: 'tlen dla palców u stóp', at: at.foot, side: -1, when: warmed(0.69) }],
        say: 'Serce bije, żeby tlen dotarł wszędzie.', more: 'Każda część ciała potrzebuje tlenu i jedzenia. Rozwozi je krew, którą pcha serce. Krew obiega całe ciało mniej więcej w minutę.' }),
    ],
  };
}
