import { isCut, MainHand, toFrame, type Frame } from '../core/frames';
import type { Hand } from '../core/tracker';
import { calibrate, type FitResult } from './fit';
import { SCAN_STEPS, type Scan, type ScanStep } from './steps';

/** Odliczanie przed nagraniem: tyle trwa odsunięcie ręki od klawiatury i spokojne ułożenie dłoni. */
const COUNTDOWN = 4000;
/** Poniżej tej części klatek z dłonią nagranie się nie nadaje. */
const SEEN = 0.6;

export interface StepView {
  /**
   * read: czytanie polecenia, bez żadnego limitu czasu; ready: odliczanie; record: nagrywanie;
   * review: podgląd nagrania, które można przyjąć albo powtórzyć.
   */
  phase: 'read' | 'ready' | 'record' | 'review';
  step: ScanStep;
  index: number;
  count: number;
  progress: number;
  /** Ile sekund zostało do końca odliczania albo nagrania. */
  left: number;
  note: string;
  /** Nagranie do obejrzenia i czy nadaje się do kalibracji. */
  frames: Frame[];
  usable: boolean;
}
export type ScanView = StepView | { phase: 'fit'; progress: number } | { phase: 'done'; result: FitResult };

/**
 * Prowadzi przez skan. Nic nie zaczyna się samo: nagranie rusza dopiero po `go()`,
 * więc każdy ma tyle czasu na przeczytanie polecenia, ile potrzebuje. Nie zna ekranu ani sceny.
 */
export class HandScan {
  view: ScanView | null = null;
  readonly main = new MainHand();
  private scan: Scan = { aspect: 16 / 9, steps: {} };
  private since = 0;
  private lastFrame = -1;
  private turn = 0;

  /** `onDone` dostaje gotowy profil; `onScan` surowe klatki, gdyby ktoś chciał je zachować. */
  constructor(private onDone: (r: FitResult) => void, private onScan: (s: Scan) => void = () => {}) {}

  get active(): boolean { return this.view !== null; }

  start() {
    this.scan = { aspect: 16 / 9, steps: {} };
    this.turn++;
    this.enter(0);
  }

  stop() {
    this.turn++;
    this.view = null;
    this.main.id = null;
  }

  /** Trwa odliczanie albo nagranie. */
  get taking(): boolean { return this.step?.phase === 'ready' || this.step?.phase === 'record'; }

  private get step(): StepView | null { return this.view && 'step' in this.view ? this.view : null; }

  /** Główny przycisk: przy poleceniu zaczyna odliczanie, przy podglądzie przyjmuje nagranie (nieudane powtarza). */
  go(now: number) {
    const v = this.step;
    if (v?.phase === 'read' || (v?.phase === 'review' && !v.usable)) this.countdown(now);
    else if (v?.phase === 'review') {
      this.scan.steps[v.step.id] = v.frames;
      this.next(v.index);
    }
  }

  /** Nagrywa to samo ćwiczenie jeszcze raz, od odliczania. */
  again(now: number) {
    if (this.step?.phase === 'review') this.countdown(now);
  }

  /** Przerywa odliczanie albo nagranie i wraca do polecenia. */
  back() {
    const v = this.step;
    if (v) this.enter(v.index);
  }

  /** Pomija bieżące ćwiczenie; jego progi zostają domyślne. */
  skip() {
    const v = this.step;
    if (v) this.next(v.index);
  }

  private enter(index: number) {
    this.main.id = null;
    this.view = { phase: 'read', step: SCAN_STEPS[index], index, count: SCAN_STEPS.length, progress: 0, left: 0, note: '', frames: [], usable: false };
  }

  private countdown(now: number) {
    const v = this.step!;
    this.enter(v.index);
    this.since = now;
    Object.assign(this.view!, { phase: 'ready', left: COUNTDOWN / 1000 });
  }

  private next(index: number) {
    if (index + 1 < SCAN_STEPS.length) this.enter(index + 1);
    else void this.finish();
  }

  private async finish() {
    const turn = this.turn;
    this.view = { phase: 'fit', progress: 0 };
    this.onScan(this.scan);
    const result = await calibrate(this.scan, (progress) => { if (turn === this.turn) this.view = { phase: 'fit', progress }; });
    // Ktoś mógł w międzyczasie przerwać skan albo zacząć nowy.
    if (turn !== this.turn) return;
    this.view = { phase: 'done', result };
    this.onDone(result);
  }

  update(hands: Hand[], frameNo: number, aspect: number, now: number) {
    const v = this.step;
    if (!v || v.phase === 'read' || v.phase === 'review') return;
    const enough = hands.length >= v.step.hands;
    this.main.update(hands, now, v.phase === 'record');

    if (v.phase === 'ready') {
      // Odliczamy tylko wtedy, gdy widać dłonie: nagranie nie może ruszyć bez nich.
      if (!enough) this.since = now;
      const passed = now - this.since;
      v.left = Math.max(0, (COUNTDOWN - passed) / 1000);
      v.note = enough ? 'Ułóż dłoń, zaraz nagrywam.' : v.step.hands === 2 ? 'Pokaż obie dłonie, wtedy zacznę odliczać.' : 'Pokaż dłoń, wtedy zacznę odliczać.';
      if (passed >= COUNTDOWN) { v.phase = 'record'; this.since = now; }
      return;
    }
    const passed = now - this.since, length = v.step.seconds * 1000;
    v.progress = Math.min(1, passed / length);
    v.left = Math.max(0, (length - passed) / 1000);
    const used = hands.filter((h) => v.step.hands === 2 || h.id === this.main.id);
    v.note = !enough ? 'Nie widzę dłoni, wróć do kadru.' : used.some((h) => isCut({ ...h.raw, id: h.id })) ? 'Dłoń wychodzi poza obraz.' : 'Nagrywam.';
    if (frameNo !== this.lastFrame) {
      this.lastFrame = frameNo;
      v.frames.push(toFrame(hands, passed, this.main.id, now));
    }
    if (passed < length) return;
    this.scan.aspect = aspect;
    v.usable = v.frames.filter((f) => f.hands.length >= v.step.hands).length / (v.frames.length || 1) >= SEEN;
    v.phase = 'review';
    v.note = v.usable ? '' : 'Przez większość czasu nie widziałem dłoni. Nagrajmy to jeszcze raz.';
  }
}
