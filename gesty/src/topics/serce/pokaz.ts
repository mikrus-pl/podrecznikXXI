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
      step('gdzie', see(-0.1, 2.2, 4.3), { tags: [{ text: () => `uderzenia: ${rhythm.beats}`, at: at.left, side: 1 }],
        say: 'Po co serce bije?', more: 'Robi to około 100 tysięcy razy na dobę, także teraz w Tobie. Zajrzyjmy do środka i zobaczmy, po co.', note: 'Serce jest tu w prawdziwej skali.' }),
      step('filizanka', see(0.62, 0.17, 1.28), { tags: [{ text: 'mała filiżanka', at: at.cup, side: 1 }],
        say: 'To pompa. Każde uderzenie to filiżanka krwi.', more: 'Zaciśnij pięść: serce jest mniej więcej takiej wielkości. Też się ściska i rozluźnia, a za każdym razem wypycha porcję krwi.', note: 'Filiżanka jest w tej samej skali i mieści 70 ml. Ruch jest zwolniony.' }),

      step('dwie', see(0.05, 0.1, 0.96), { tags: [cold({ text: 'poczekalnia', at: at.hallR, side: -1 }), cold({ text: 'pompa', at: at.pumpR, side: -1 }), { text: 'poczekalnia', at: at.hallL, side: 1 }, { text: 'pompa', at: at.pumpL, side: 1 }],
        say: 'W środku są dwie pompy obok siebie.', more: 'Jedna ma krew niebieską, druga czerwoną. Zaraz się okaże dlaczego. Nad każdą pompą jest poczekalnia, gdzie zbiera się krew.', term: 'komora (pompa) i przedsionek (poczekalnia)', note: 'Niebieska krew jest naprawdę ciemnoczerwona.' }),
      step('napelnianie', pumping, { tags: [{ text: 'wejście', at: at.in, side: 1 }],
        say: 'Pompa się rozluźnia i napełnia.', more: 'Żółte strzałki: ściany się rozsuwają i w środku robi się miejsce. Krew spływa tam z poczekalni na górze.', term: 'rozkurcz' }),
      step('sciskanie', pumping, { tags: [{ text: 'wyjście', at: at.aorta, side: -1 }],
        say: 'Potem się ściska i wypycha krew.', more: 'Ściany schodzą się i w środku robi się ciasno. Krew ucieka górą, jak woda ze ściśniętej butelki.', term: 'skurcz', note: 'Biała linia pokazuje, jak duże było serce przed chwilą.' }),

      step('otwarte', doors, { tags: [{ text: 'krew naciska', at: at.hallL, side: 1 }, { text: 'drzwiczki otwarte', at: at.door, side: 1 }],
        say: 'Skąd krew wie, którędy płynąć?', more: 'Nie wie. Pilnują tego drzwiczki. Gdy krew naciska z góry, rozchylają się i ją przepuszczają.', term: 'zastawka' }),
      step('zamkniete', doors, { tags: [cold({ text: 'drzwiczki zamknięte', at: at.door, side: 1 }), { text: 'linki', at: at.cord, side: 1 }, { text: 'zostaje tylko wyjście', at: at.out, side: -1 }],
        say: 'W drugą stronę drzwiczki nie puszczą.', more: 'Gdy pompa się ściska, krew naciska od dołu i sama je zamyka. Linki trzymają je, żeby się nie wywinęły.' }),
      step('puk', see(0.27, 0.17, 0.3), { tags: [{ text: 'wejście', at: at.in, side: 1 }, { text: 'wyjście', at: at.out, side: -1 }],
        say: 'Puk-puk to dźwięk zamykanych drzwiczek.', more: 'Najpierw zamykają się drzwiczki na wejściu, a chwilę później te na wyjściu. To właśnie słyszy lekarz przez słuchawki.', term: 'tony serca' }),

      step('pluca', see(-0.25, 0.55, 1.2, 'pluca'), { tags: [{ text: 'powietrze', at: at.air, side: -1, tone: 'plain' }, cold({ text: 'niebieska pompa', at: at.right, side: -1 }), { text: 'tu krew bierze tlen', at: at.lung, side: 1 }],
        say: 'Po co dwie pompy? Pierwsza pcha krew do płuc.', more: 'Niebieska krew płynie do płuc, bierze tam tlen z powietrza i wraca czerwona. Po drodze straciła jednak rozpęd.', term: 'mały obieg krwi' }),
      step('cialo', see(-0.27, 0.7, 1.2, 'cialo'), { tags: [{ text: 'tu krew oddaje tlen', at: at.head, side: -1 }, { text: 'czerwona pompa', at: at.left, side: 1 }],
        say: 'Druga pcha krew do całego ciała.', more: 'Czerwona pompa rozpędza ją od nowa. Krew oddaje tlen głowie, rękom i nogom, wraca niebieska i płynie znowu do płuc.', term: 'duży obieg krwi' }),
      step('sciany', see(0.14, -0.27, 0.6), { tags: [cold({ text: 'cienka ściana pcha słabo', at: at.thin, side: -1 }), { text: 'gruba ściana pcha mocno', at: at.wall, side: 1 }],
        say: 'Czerwona pompa ma grubszą ścianę.', more: 'Płuca są tuż obok, a do głowy i stóp daleko. Tam trzeba pchać około 5 razy mocniej, a to potrafi tylko gruby mięsień.' }),

      step('prad', see(0.05, 0.06, 1.0), { tags: [{ text: 'stąd rusza prąd', at: at.spark, side: -1 }, { text: 'najpierw poczekalnie', at: at.hallL, side: 1, when: during(0.02, 0.25) }, { text: 'potem pompy', at: at.wall, side: 1, when: during(0.25, 0.7) }],
        say: 'A kto każe sercu bić?', more: 'Nikt. To miejsce samo wysyła słaby prąd. Prąd, czyli jasna smuga, obiega mięsień, a mięsień zaraz za nim się ściska.', term: 'węzeł zatokowy', note: 'Naprawdę prądu nie widać.' }),
      step('calosc', see(-0.27, -5.9, 4.4, 'calosc'), { tags: [{ text: 'mózg', at: at.head, side: -1, when: warmed(0.25) }, { text: 'mięśnie', at: at.arm, side: 1, when: warmed(0.14) }, { text: 'palce u stóp', at: at.foot, side: -1, when: warmed(0.69) }],
        say: 'Bije, żeby tlen dotarł wszędzie.', more: 'Każda część ciała potrzebuje tlenu i jedzenia. Rozwozi je krew, a serce ją pcha. Całe okrążenie trwa około minuty.' }),
    ],
  };
}
