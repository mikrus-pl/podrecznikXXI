import { type Show, type Step, V } from '../../playground/objects/shapes';
import { type eyeball, SPOT } from './galka';
import type { catcher } from './lapacz';
import type { surroundings } from './okolica';
import type { retina } from './siatkowka';

/**
 * Pokaz „Jak to się dzieje, że widzisz?” dla kogoś, kto widzi to pierwszy raz: droga światła od drzewa do dna oka, a potem wiadomości do mózgu.
 * Światło biegnie zawsze od lewej do prawej, a wiadomość wraca. Co dzieje się w scenie, wiedzą `okolica.ts`, `siatkowka.ts` i `lapacz.ts`.
 */
const SCENES = ['pytanie', 'odbicie', 'dziura', 'zaslonka', 'lupa', 'ostrosc', 'obraz', 'czujniki', 'rodzaje', 'krazki', 'czeka', 'trafienie', 'droga', 'mozg'] as const;
export type Scene = (typeof SCENES)[number];
/** Jak mocno widać scenę (0–1) i ile sekund trwa. Po zmianie kroku gaśnie, zamiast zniknąć w jednej klatce. */
export interface Beat { on: number; clock: number }

/** Która scena teraz gra. Ten sam obiekt mają wszystkie części modelu. */
export class Act {
  scene: Scene | null = null;
  private level = 1;
  readonly beats = Object.fromEntries(SCENES.map((s) => [s, { on: 0, clock: 0 }])) as Record<Scene, Beat>;

  play(scene: Scene | null, level = this.level) {
    this.scene = scene;
    this.level = level;
    if (scene) this.beats[scene].clock = 0;
  }

  /** Zegar sceny rusza dopiero, gdy kamera doleci na jej poziom. */
  tick(dt: number, level: number) {
    for (const s of SCENES) {
      const b = this.beats[s], now = s === this.scene;
      b.on += ((now ? 1 : 0) - b.on) * Math.min(1, dt * 7);
      if (now && Math.abs(level - this.level) < 0.02) b.clock += dt;
    }
  }
}

interface Marks {
  near: ReturnType<typeof surroundings>['marks']; ball: ReturnType<typeof eyeball>['marks'];
  floor: ReturnType<typeof retina>['marks']; trap: ReturnType<typeof catcher>['marks'];
}
type Is = Record<'day' | 'thick' | 'sharp' | 'blurred' | 'night' | 'caught' | 'struck', () => boolean>;

/** Kierunek patrzenia: kąt w bok od przekroju (ujemny: od strony światła) i w górę. `deep`: to samo na dnie oka, które jest trochę obrócone. */
const from = (yaw: number, pitch: number) => V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
const deep = (yaw: number, pitch: number) => from(yaw, pitch).applyAxisAngle(V(0, 0, 1), SPOT);

export function lesson(act: Act, { near, ball, floor, trap }: Marks, is: Is): Show {
  const step = (level: number, scene: Scene, s: Omit<Step, 'level' | 'set'>): Step => ({ level, set: () => act.play(scene, level), ...s });
  const not = (f: () => boolean) => () => !f();
  return {
    end: () => act.play(null),
    steps: [
      step(1, 'pytanie', {
        focus: { at: near.wide, radius: 1.08, wide: 1.4, view: from(-0.64, 0.14) },
        say: 'Jak to się dzieje, że widzisz?', more: 'Po lewej drzewo, po prawej oko. Nic ich nie łączy, a oko niczego nie wysyła. Skąd więc wiadomo, że drzewo tam stoi?',
        note: 'Drzewo jest tu dużo mniejsze i bliżej niż naprawdę.',
      }),
      step(1, 'odbicie', {
        focus: { at: near.wide, radius: 1.36, wide: 1.16, view: from(-0.48, 0.08) }, tags: [{ text: 'odbite światło', at: near.bounce, near: true }],
        say: 'Światło odbija się od drzewa i wpada do oka.', more: 'Słońce oświetla drzewo. Światło odbija się od liści i pnia na wszystkie strony, a odrobina trafia prosto do oka.', note: 'W samo Słońce nie wolno patrzeć: jego światło uszkadza oko.',
      }),
      step(1, 'dziura', {
        focus: { at: near.hole, radius: 0.68, view: from(-1.1, 0.1) }, tags: [{ text: 'dziura', at: near.hole, side: 1 }, { text: 'kolorowa zasłonka', at: ball.iris, side: 1, tone: 'plain' }],
        say: 'Czarna kropka w oku to dziura.', more: 'Widać ją w lustrze. To otwór, przez który światło wpada do środka. Jest czarna, bo w środku oka jest ciemno.', term: 'źrenica',
      }),
      step(1, 'zaslonka', {
        focus: { at: near.whole, radius: 0.8, view: from(-0.6, 0.12) },
        tags: [{ text: 'jasno: mała dziura', at: near.rim, side: 1, when: is.day }, { text: 'ciemno: duża dziura', at: near.rim, side: 1, tone: 'cold', when: not(is.day) }, { text: 'zasłonka', at: ball.iris, side: -1, tone: 'plain' }],
        say: 'Kolorowa zasłonka pilnuje, ile światła wpada.', more: 'Gdy jest jasno, zwęża dziurę i zatrzymuje większość promieni. Po ciemku ją poszerza, żeby wpadło ich więcej. Sprawdź to przed lustrem.', term: 'tęczówka',
      }),
      step(1, 'lupa', {
        focus: { at: near.wide, radius: 1.1, wide: 1.42, view: from(-0.4, 0.12) },
        tags: [{ text: 'z jednego listka', at: near.leaf, side: -1 }, { text: 'przednia szybka', at: near.glass, near: true, tone: 'plain' }, { text: 'soczewka', at: near.lens, side: 1, tone: 'plain' }, { text: 'w jeden punkt', at: near.point, side: 1 }],
        say: 'Przód oka skupia światło jak lupa.', more: 'Z listka światło rozchodzi się na boki. Szybka i soczewka zbierają je z powrotem w jednym miejscu. Dlatego obraz jest ostry.', term: 'rogówka (szybka) i soczewka',
      }),
      step(1, 'ostrosc', {
        focus: { at: near.desk, radius: 1.2, wide: 1.25, view: from(-0.55, 0.05) },
        tags: [
          { text: () => (is.thick() ? 'soczewka gruba' : 'soczewka cienka'), at: near.lens, near: true },
          { text: 'ostro', at: near.spot, side: 1, when: is.sharp }, { text: 'rozmazane', at: near.spot, side: 1, tone: 'cold', when: is.blurred },
        ],
        say: 'Oko samo ustawia ostrość.', more: 'Gdy patrzysz na czubek ołówka, soczewka grubieje i mocniej skupia światło. Gdy patrzysz na drzewo w oddali, robi się cienka.',
      }),
      step(1, 'obraz', {
        focus: { at: near.inside, radius: 1.02, wide: 1.25, view: from(-0.66, 0.2) }, tags: [{ text: 'góra drzewa', at: near.topImage, side: 1 }, { text: 'dół drzewa', at: near.footImage, side: 1, tone: 'cold' }],
        say: 'Na dnie oka powstaje obraz do góry nogami.', more: 'Promienie krzyżują się tuż za dziurą. Żółty, z czubka drzewa, trafia na dół. Niebieski, spod pnia, trafia na górę.', note: 'Dwie barwy promieni tylko odróżniają górę od dołu.',
      }),

      step(2, 'czujniki', {
        focus: { at: floor.board, radius: 14.2e-3, view: deep(-0.92, 0.22) }, tags: [{ text: 'odwrócone drzewo', at: floor.trunk, side: -1 }, { text: 'jeden czujnik', at: floor.one, side: 1 }],
        say: 'Dno oka to miliony czujników światła.', more: 'W jednym oku jest ich około 100 milionów. Leży na nich odwrócony obraz drzewa, a każdy pilnuje swojego małego kawałka.', term: 'siatkówka', note: 'Naprawdę czujniki nie świecą, a cienkie warstwy przed nimi schowano.',
      }),
      step(2, 'rodzaje', {
        focus: { at: floor.pair, radius: 6.4e-3, view: deep(-0.62, 0.2) },
        tags: [
          { text: 'gruby: widzi kolory', at: floor.fat, side: 1, when: not(is.night) }, { text: 'smukły', at: floor.thin, side: 1, tone: 'plain', when: not(is.night) },
          { text: 'gruby: teraz nie działa', at: floor.fat, side: 1, tone: 'plain', when: is.night }, { text: 'smukły: działa nocą', at: floor.thin, side: 1, tone: 'cold', when: is.night },
        ],
        say: 'Są dwa rodzaje czujników.', more: 'Grube rozróżniają kolory, ale tylko w jasnym świetle. Nocą działają prawie same smukłe, a one kolorów nie widzą. Dlatego wszystko wydaje się szare.', term: 'czopki (grube) i pręciki (smukłe)',
      }),
      step(3, 'krazki', {
        focus: { at: floor.pile, radius: 1.75e-3 }, tags: [{ text: 'światło', at: floor.light, side: -1 }, { text: 'ten krążek je złapał', at: floor.caught, side: 1, when: is.caught }],
        say: 'W smukłym czujniku leży stos krążków.', more: 'Światło mija krążek za krążkiem, aż któryś je złapie. Im więcej krążków po drodze, tym mniej światła się marnuje.',
      }),
      step(4, 'czeka', {
        focus: { at: trap.center, radius: 1.9e-5 }, tags: [{ text: 'zgięty haczyk', at: trap.hook, side: 1 }, { text: 'łapacz światła', at: trap.shell, side: 1, tone: 'plain' }, { text: 'ścianka krążka', at: trap.wall, side: 1, tone: 'plain' }],
        say: 'W ściankach krążków siedzą łapacze światła.', more: 'Każdy trzyma w środku mały, zgięty haczyk. To jak pstryczek ustawiony na „wyłączone”.', term: 'rodopsyna (łapacz)',
      }),
      step(4, 'trafienie', {
        focus: { at: trap.center, radius: 1.55e-5 },
        tags: [{ text: 'przedtem', at: trap.before, side: -1, tone: 'cold', when: is.struck }, { text: 'teraz', at: trap.after, side: 1, when: is.struck }, { text: 'rusza wiadomość', at: trap.out, side: -1, when: is.struck }],
        say: 'Światło trafia w haczyk, a on się prostuje.', more: 'Pstryk! Łapacz zmienia kształt i wtedy rusza wiadomość: „tu jest światło”. Od tego zaczyna się całe widzenie.', term: 'retinal (haczyk)', note: 'Trafiony łapacz naprawdę traci fioletowy kolor.',
      }),

      step(2, 'droga', {
        focus: { at: floor.road, radius: 9.6e-3 }, tags: [{ text: 'czujniki', at: floor.sensor, side: 1 }, { text: 'pośrednik', at: floor.between, near: true }, { text: 'nadawca', at: floor.sender, near: true }, { text: 'do mózgu', at: floor.wire, side: -1 }],
        say: 'Wiadomość idzie z komórki do komórki.', more: 'Pośrednik zbiera wiadomości od kilku czujników i podaje je nadawcy. Od niego długi przewód biegnie w stronę mózgu.', note: 'Na modelu wiadomość świeci. Naprawdę to słaby prąd, a między komórkami odrobina substancji.',
      }),
      step(1, 'mozg', {
        focus: { at: near.head, radius: 4.6, wide: 1.32, view: from(-0.1, 0.05) }, tags: [{ text: 'gruby kabel', at: near.cable, near: true, tone: 'plain' }, { text: 'tu powstaje to, co widzisz', at: near.idea, side: 1 }],
        say: 'Mózg składa z tego obraz. I wtedy widzisz.', more: 'Wiadomości biegną z oka aż na tył głowy. Tam mózg rozpoznaje w nich drzewo. Odwrócony obraz wcale mu nie przeszkadza.', term: 'nerw wzrokowy', note: 'Drzewo w głowie jest umowne: pokazuje to, co widzisz.',
      }),
    ],
  };
}
