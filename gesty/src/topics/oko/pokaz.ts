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
        say: 'Jak to się dzieje, że widzisz?', more: 'Po lewej stoi drzewo, po prawej jest oko. Nic ich nie łączy, a oko niczego nie wysyła. Skąd więc wiadomo, że drzewo tam stoi?',
        note: 'Drzewo jest tu dużo mniejsze i bliżej niż naprawdę.',
      }),
      step(1, 'odbicie', {
        focus: { at: near.wide, radius: 1.36, wide: 1.16, view: from(-0.48, 0.08) }, tags: [{ text: 'światło odbite od drzewa', at: near.bounce, near: true }],
        say: 'Światło odbija się od drzewa i wpada do oka.', more: 'Słońce oświetla drzewo, a światło odbija się od niego na wszystkie strony. Odrobina wpada Ci do oka i dlatego widzisz drzewo.', note: 'W samo Słońce nie wolno patrzeć: jego światło uszkadza oko.',
      }),
      step(1, 'dziura', {
        focus: { at: near.hole, radius: 0.68, view: from(-1.1, 0.1) }, tags: [{ text: 'otwór w oku', at: near.hole, side: 1 }, { text: 'kolorowa część oka', at: ball.iris, side: 1, tone: 'plain' }],
        say: 'Czarna kropka w oku to otwór.', more: 'Widać go w lustrze. Tędy światło wpada do środka oka. Otwór wydaje się czarny, bo w środku jest ciemno.', term: 'źrenica',
      }),
      step(1, 'zaslonka', {
        focus: { at: near.whole, radius: 0.8, view: from(-0.6, 0.12) },
        tags: [{ text: 'jasno: mały otwór w oku', at: near.rim, side: 1, when: is.day }, { text: 'ciemno: duży otwór w oku', at: near.rim, side: 1, tone: 'cold', when: not(is.day) }, { text: 'kolorowa część oka', at: ball.iris, side: -1, tone: 'plain' }],
        say: 'Kolorowa część oka pilnuje, ile światła wpada.', more: 'Działa jak zasłonka: w jasnym świetle zmniejsza czarny otwór w oku, a po ciemku go powiększa. Sprawdź to przed lustrem.', term: 'tęczówka',
      }),
      step(1, 'lupa', {
        focus: { at: near.wide, radius: 1.1, wide: 1.42, view: from(-0.4, 0.12) },
        tags: [{ text: 'światło z jednego listka', at: near.leaf, side: -1 }, { text: 'przednia szybka oka', at: near.glass, near: true, tone: 'plain' }, { text: 'soczewka w oku', at: near.lens, side: 1, tone: 'plain' }, { text: 'tu światło się zbiera', at: near.point, side: 1 }],
        say: 'Przód oka skupia światło jak lupa.', more: 'Patrzysz na listek. Światło od niego rozchodzi się na boki, a przezroczysty przód oka i soczewka skupiają je z powrotem w jednym punkcie. Dlatego widzisz listek ostro.', term: 'rogówka (szybka) i soczewka',
      }),
      step(1, 'ostrosc', {
        focus: { at: near.desk, radius: 1.2, wide: 1.25, view: from(-0.55, 0.05) },
        tags: [
          { text: () => (is.thick() ? 'soczewka jest gruba' : 'soczewka jest cienka'), at: near.lens, near: true },
          { text: 'obraz jest ostry', at: near.spot, side: 1, when: is.sharp }, { text: 'obraz jest rozmazany', at: near.spot, side: 1, tone: 'cold', when: is.blurred },
        ],
        say: 'Oko samo ustawia ostrość.', more: 'Ma w środku soczewkę. Gdy patrzysz na czubek ołówka, soczewka grubieje, a gdy na drzewo w oddali, robi się cienka. Dlatego jedno i drugie widzisz ostro.',
      }),
      step(1, 'obraz', {
        focus: { at: near.inside, radius: 1.02, wide: 1.25, view: from(-0.66, 0.2) }, tags: [{ text: 'tu jest góra drzewa', at: near.topImage, side: 1 }, { text: 'tu jest dół drzewa', at: near.footImage, side: 1, tone: 'cold' }],
        say: 'Z tyłu oka powstaje obraz do góry nogami.', more: 'Patrzysz na drzewo. Światło z czubka (żółte) trafia w oku na dół, a światło z dołu pnia (niebieskie) na górę. Mózg umie to odczytać, więc widzisz normalnie.', note: 'Naprawdę światło nie zmienia koloru: żółty i niebieski tylko odróżniają górę od dołu.',
      }),

      step(2, 'czujniki', {
        focus: { at: floor.board, radius: 14.2e-3, view: deep(-0.92, 0.22) }, tags: [{ text: 'odwrócony obraz drzewa', at: floor.trunk, side: -1 }, { text: 'jeden czujnik światła', at: floor.one, side: 1 }],
        say: 'Tył oka to miliony czujników światła.', more: 'Gdy patrzysz na drzewo, na tylnej ścianie oka powstaje jego obraz do góry nogami. Łapie go około 100 milionów czujników, każdy swój mały kawałek.', term: 'siatkówka', note: 'Naprawdę czujniki nie świecą, a cienkie warstwy przed nimi schowano.',
      }),
      step(2, 'rodzaje', {
        focus: { at: floor.pair, radius: 6.4e-3, view: deep(-0.62, 0.2) },
        tags: [
          { text: 'gruby czujnik: kolory', at: floor.fat, side: 1, when: not(is.night) }, { text: 'smukły czujnik', at: floor.thin, side: 1, tone: 'plain', when: not(is.night) },
          { text: 'gruby nocą nie działa', at: floor.fat, side: 1, tone: 'plain', when: is.night }, { text: 'smukły działa nocą', at: floor.thin, side: 1, tone: 'cold', when: is.night },
        ],
        say: 'W oku są dwa rodzaje czujników światła.', more: 'Grube rozróżniają kolory, ale tylko w jasnym świetle. Nocą działają prawie tylko smukłe, a one kolorów nie widzą. Dlatego nocą wszystko jest szare.', term: 'czopki (grube) i pręciki (smukłe)',
      }),
      step(3, 'krazki', {
        focus: { at: floor.pile, radius: 1.75e-3 }, tags: [{ text: 'światło wpada do czujnika', at: floor.light, side: -1 }, { text: 'ten krążek złapał światło', at: floor.caught, side: 1, when: is.caught }],
        say: 'Czujnik światła w oku to stos krążków.', more: 'Światło wpada do oka i mija krążek za krążkiem, aż któryś je złapie. Im więcej krążków, tym mniej światła się marnuje.',
      }),
      step(4, 'czeka', {
        focus: { at: trap.center, radius: 1.9e-5 }, tags: [{ text: 'zgięty haczyk', at: trap.hook, side: 1 }, { text: 'łapacz światła', at: trap.shell, side: 1, tone: 'plain' }, { text: 'ścianka krążka w czujniku', at: trap.wall, side: 1, tone: 'plain' }],
        say: 'W oku siedzą maleńkie łapacze światła.', more: 'Łapacz to cząsteczka w czujniku z tyłu oka. Ma w środku zgięty haczyk, który działa jak włącznik. Czeka na światło, więc na razie jest „wyłączony”.', term: 'rodopsyna (łapacz)',
      }),
      step(4, 'trafienie', {
        focus: { at: trap.center, radius: 1.55e-5 },
        tags: [{ text: 'przedtem: zgięty haczyk', at: trap.before, side: -1, tone: 'cold', when: is.struck }, { text: 'teraz: prosty haczyk', at: trap.after, side: 1, when: is.struck }, { text: 'stąd rusza wiadomość', at: trap.out, side: -1, when: is.struck }],
        say: 'Światło prostuje maleńki haczyk w oku.', more: 'Haczyk siedzi w cząsteczce na dnie oka. Gdy światło go wyprostuje, do mózgu rusza wiadomość: „tu jest światło”. Tak zaczyna się widzenie.', term: 'retinal (haczyk)', note: 'Cząsteczka trafiona światłem naprawdę traci fioletowy kolor.',
      }),

      step(2, 'droga', {
        focus: { at: floor.road, radius: 9.6e-3 }, tags: [{ text: 'czujniki światła', at: floor.sensor, side: 1 }, { text: 'zbiera wiadomości', at: floor.between, near: true }, { text: 'śle wiadomość do mózgu', at: floor.sender, near: true }, { text: 'przewód do mózgu', at: floor.wire, side: -1 }],
        say: 'Oko wysyła wiadomość do mózgu.', more: 'Komórki oka, które złapały światło, dają znać następnym. Te zbierają wiadomości i wysyłają je długim przewodem aż do mózgu.', note: 'Na modelu wiadomość świeci. Naprawdę to słaby prąd, a z komórki do komórki przenosi go odrobina pewnej substancji.',
      }),
      step(1, 'mozg', {
        focus: { at: near.head, radius: 4.6, wide: 1.32, view: from(-0.1, 0.05) }, tags: [{ text: 'gruby kabel do mózgu', at: near.cable, near: true, tone: 'plain' }, { text: 'tu powstaje to, co widzisz', at: near.idea, side: 1 }],
        say: 'Mózg składa wiadomości z oka w obraz.', more: 'Wiadomości z oka biegną aż na tył głowy. Dopiero tam mózg układa z nich obraz drzewa, na które patrzysz. I wtedy je widzisz.', term: 'nerw wzrokowy (gruby kabel z oka do mózgu)', note: 'Drzewa w głowie naprawdę nie ma: rysunek pokazuje to, co widzisz.',
      }),
    ],
  };
}
