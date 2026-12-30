import { isCut, mainHand, MainHand, toFrame, type Frame, type HandFrame } from '../../core/frames';
import type { Hand } from '../../core/tracker';
import type { Drawing } from '../../ui/drawings';

export { mainHand, type Frame } from '../../core/frames';

/** Nagrywanie dłoni: surowe punkty z każdej klatki kamery, bez wygładzania i bez oceny gestu. */

export interface Lesson {
  id: string;
  name: string;
  en: string;
  hands: 1 | 2;
  drawing: Drawing[];
  text: string;
  /** Czy dłoń ma się w trakcie obracać. */
  turn: boolean;
  /** Dłonie mają się zasłonić, więc zniknięcie jednej nie jest wadą nagrania. */
  merges?: boolean;
}

export const LESSONS: Lesson[] = [
  { id: 'szczypniecie', name: 'Szczypnięcie', en: 'Pinch', hands: 1, drawing: ['pinch'], turn: true, text: 'Zetknij kciuk ze wskazującym i trzymaj. Obracaj dłoń na boki, w górę i w dół.' },
  { id: 'lapanie', name: 'Łapanie i puszczanie', en: 'Pinch and release', hands: 1, drawing: ['pinch'], turn: false, text: 'Złap i puść kilka razy, w swoim zwykłym tempie.' },
  { id: 'dwa-szczypniecia', name: 'Dwa szczypnięcia', en: 'Two-hand pinch', hands: 2, drawing: ['pinch', 'pinch'], turn: false, text: 'Szczypnij obiema rękami. Rozsuwaj je i zsuwaj, jakbyś powiększał obiekt.' },
  { id: 'dziubek', name: 'Dziubek', en: 'Five-finger pinch', hands: 1, drawing: ['bunch'], turn: true, text: 'Złącz czubki wszystkich palców i trzymaj. Obracaj dłoń na boki, w górę i w dół.' },
  { id: 'dwa-dziubki', name: 'Dwa dziubki', en: 'Two-hand five-finger pinch', hands: 2, drawing: ['bunch', 'bunch'], turn: false, text: 'Dziubek obiema rękami. Ruszaj nimi, jakbyś obracał całą scenę.' },
  { id: 'wskazanie', name: 'Wskazanie', en: 'Point', hands: 1, drawing: ['point'], turn: true, text: 'Wskaż palcem i wodź nim po ekranie. Obracaj przy tym dłoń.' },
  { id: 'szczypniecie-i-stop', name: 'Szczypnięcie i stop', en: 'Pinch + flat hand', hands: 2, drawing: ['pinch', 'stop'], turn: false, text: 'Jedną ręką szczypnij, drugą pokaż „stop” i przysuwaj ją do ekranu i od niego.' },
  { id: 'piesc', name: 'Pięść', en: 'Closed fist', hands: 1, drawing: ['fist'], turn: true, text: 'Zaciśnij pięść i trzymaj. Obracaj ją na boki, w górę i w dół.' },
  { id: 'przejscie', name: 'Szczypnięcie w dziubek', en: 'Pinch to five-finger', hands: 1, drawing: ['pinch', 'bunch'], turn: false, text: 'Jedną ręką: szczypnij, dołącz resztę palców w dziubek i wróć do szczypnięcia. Kilka razy, nie puszczając.' },
  { id: 'gwozdzik', name: 'Gwoździk', en: 'Pinned rotation', hands: 2, drawing: ['pinch', 'bunch'], turn: false, text: 'Jedną ręką szczypnij i trzymaj nieruchomo, drugą zrób dziubek i kręć nią.' },
  { id: 'butelka-dol', name: 'Butelka od dołu', en: 'Knob from below', hands: 2, drawing: ['pinch', 'cup'], turn: false, text: 'Jedną ręką szczypnij. Drugą chwyć niewidzialną butelkę od spodu, wnętrzem dłoni w górę, i kręć nią w obie strony.' },
  { id: 'butelka-gora', name: 'Butelka od góry', en: 'Knob from above', hands: 2, drawing: ['pinch', 'cup'], turn: false, text: 'Jedną ręką szczypnij. Drugą chwyć niewidzialną butelkę od góry, wnętrzem dłoni w dół, i kręć nią w obie strony.' },
  { id: 'butelka-bok', name: 'Butelka z boku', en: 'Knob, sideways', hands: 2, drawing: ['pinch', 'cup'], turn: false, text: 'Jedną ręką szczypnij. Drugą chwyć niewidzialną butelkę z boku i kręć nią w obie strony.' },
  { id: 'oddalanie', name: 'Pięść w stop', en: 'Fist to push', hands: 1, drawing: ['fist', 'stop'], turn: false, text: 'Zaciśnij pięść, otwórz ją w „stop” i lekko pchnij w stronę kamery. Powtórz kilka razy.' },
  { id: 'modlitwa', name: 'Dwa stop i modlitwa', en: 'Palms together', hands: 2, drawing: ['stop', 'stop'], turn: false, merges: true, text: 'Pokaż „stop” obiema rękami, potem złóż dłonie razem. Powtórz kilka razy.' },
  { id: 'luzna-dlon', name: 'Luźna dłoń', en: 'Relaxed hand', hands: 1, drawing: ['loose'], turn: false, text: 'Ruszaj ręką swobodnie, tak jak wtedy, gdy nic nie chcesz złapać.' },
];

export interface Quality {
  /** Jaka część klatek ma tyle dłoni, ile potrzeba. */
  seen: number;
  /** Jaka część klatek ma dłoń wychodzącą poza obraz. */
  cut: number;
  fps: number;
  /** Kierunki obrotu, które udało się nagrać: lewo, prawo, góra, dół na tarczy. */
  turns: [boolean, boolean, boolean, boolean] | null;
}
export interface Take {
  version: 2;
  gesture: string;
  recordedAt: string;
  /** Szerokość obrazu do wysokości. Punkty `img` są ułamkami obrazu, bez odbicia lustrzanego. */
  aspect: number;
  seconds: number;
  quality: Quality;
  frames: Frame[];
}

const COUNTDOWN = 3000;
const LONGEST = 8000;
const SHORTEST = 4000;
/** O tyle stopni trzeba obrócić dłoń, żeby kierunek się zaliczył. */
export const TURN = 14;

/** Ustawienie śródręcza względem kamery w stopniach: skręt na boki i pochylenie. */
export function orientation(world: number[][]): { turn: number; tilt: number } {
  const out = (a: number, b: number) => {
    const d = [0, 1, 2].map((k) => world[b][k] - world[a][k]);
    return (Math.asin(d[2] / (Math.hypot(...d) || 1)) * 180) / Math.PI;
  };
  return { turn: out(5, 17), tilt: out(0, 9) };
}

/** Odległości między wszystkimi 21 punktami w przestrzeni, w długościach śródręcza. Obrót ich nie zmienia. */
export function distances(world: number[][]): number[][] {
  const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const palm = d(world[0], world[9]) || 1;
  return world.map((a) => world.map((b) => d(a, b) / palm));
}

/** Odstęp kciuka od czubków pozostałych palców tak, jak widać go w obrazie, w długościach śródręcza. */
export function tipGaps(img: number[][], aspect: number): number[] {
  const palm = Math.hypot((img[0][0] - img[9][0]) * aspect, img[0][1] - img[9][1], (img[0][2] - img[9][2]) * aspect) || 1;
  return [8, 12, 16, 20].map((t) => Math.hypot((img[4][0] - img[t][0]) * aspect, img[4][1] - img[t][1]) / palm);
}

const average = (v: number[]) => v.reduce((s, x) => s + x, 0) / (v.length || 1);

/** Obrót każdej klatki względem ułożenia na początku nagrania. */
export function turnsOf(frames: Frame[]): { turn: number; tilt: number }[] {
  const all = frames.flatMap((f) => { const h = mainHand(f); return h ? [orientation(h.world)] : []; });
  const start = all.slice(0, 10);
  const t0 = average(start.map((o) => o.turn)), p0 = average(start.map((o) => o.tilt));
  return all.map((o) => ({ turn: o.turn - t0, tilt: o.tilt - p0 }));
}

export function assess(frames: Frame[], lesson: Lesson): Quality {
  const used = (f: Frame): HandFrame[] => (lesson.hands === 2 ? f.hands : f.hands.filter((h) => h.id === f.main));
  const n = frames.length || 1;
  const turns = turnsOf(frames);
  return {
    seen: frames.filter((f) => used(f).length >= lesson.hands).length / n,
    cut: frames.filter((f) => used(f).some(isCut)).length / n,
    fps: frames.length > 1 ? (frames.length - 1) / ((frames[frames.length - 1].t - frames[0].t) / 1000) : 0,
    turns: lesson.turn
      ? [turns.some((o) => o.turn < -TURN), turns.some((o) => o.turn > TURN), turns.some((o) => o.tilt < -TURN), turns.some((o) => o.tilt > TURN)]
      : null,
  };
}

const round = (v: number) => Math.round(v * 1e5) / 1e5;

export class Recorder {
  state: 'idle' | 'countdown' | 'recording' | 'review' = 'idle';
  lesson = LESSONS[0];
  take: Take | null = null;
  frames: Frame[] = [];
  /** Dłoń, którą nagrywamy przy gestach jednoręcznych. */
  private chosen = new MainHand();
  get main(): number | null { return this.chosen.id; }
  private since = 0;
  private lastFrame = -1;

  start(now: number) {
    this.state = 'countdown';
    this.since = now;
    this.frames = [];
    this.take = null;
    this.chosen.id = null;
  }

  cancel() {
    this.state = 'idle';
    this.take = null;
    this.chosen.id = null;
  }

  /** Sekundy do startu albo postęp nagrania (0–1). */
  progress(now: number): number {
    return this.state === 'countdown'
      ? Math.max(0, (COUNTDOWN - (now - this.since)) / 1000)
      : Math.min(1, (now - this.since) / LONGEST);
  }

  update(hands: Hand[], frameNo: number, aspect: number, now: number) {
    if (this.state === 'review') return;
    this.chosen.update(hands, now, this.state === 'recording');
    if (this.state === 'countdown' && now - this.since >= COUNTDOWN) {
      this.state = 'recording';
      this.since = now;
    }
    if (this.state !== 'recording' || frameNo === this.lastFrame) return;
    this.lastFrame = frameNo;
    this.frames.push(toFrame(hands, now - this.since, this.main, now));
    const passed = now - this.since;
    const complete = this.lesson.turn && passed >= SHORTEST && assess(this.frames, this.lesson).turns!.every(Boolean);
    if (passed >= LONGEST || complete) this.finish(aspect, passed);
  }

  private finish(aspect: number, passed: number) {
    this.take = {
      version: 2, gesture: this.lesson.id, recordedAt: new Date().toISOString(), aspect: round(aspect),
      seconds: Math.round(passed / 100) / 10, quality: assess(this.frames, this.lesson), frames: this.frames,
    };
    this.state = 'review';
  }
}
