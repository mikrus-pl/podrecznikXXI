import type { Step } from '../playground/objects/shapes';
import { closeButton, el, reading } from './card';

/** Ile sekund trwa krok: oprócz czytania trzeba jeszcze popatrzeć na model. */
const lasting = (s: Step) => reading(s.say + s.more) + 3;
/** Czas całego pokazu, zaokrąglony, do napisu na przycisku. */
export const length = (steps: Step[]) => {
  // Między krokami kamera dolatuje na miejsce.
  const s = steps.reduce((a, x) => a + lasting(x) + 1.5, 0);
  return s < 50 ? 'pół minuty' : s < 80 ? '1 min' : `${Math.round(s / 60)} min`;
};

/** Słowa kroku: zdanie, wyjaśnienie i mały druk. */
function words() {
  const root = el('div', 'topic-say'), say = el('h3'), more = el('p'), term = el('p', 'topic-term'), parts = [say, more, term];
  root.append(...parts);
  return {
    root, parts,
    set(s: Step) {
      say.textContent = s.say;
      more.textContent = s.more;
      const [one, many] = s.rare ? ['Nazwa naukowa', 'Nazwy naukowe'] : ['Nazwa ze szkoły', 'Nazwy ze szkoły'];
      term.textContent = [s.term && `${/ i |, a /.test(s.term) ? many : one}: ${s.term}.`, s.note].filter(Boolean).join(' ');
    },
  };
}

/**
 * Pokaz jak film przyrodniczy: model ma cały ekran, a pod nim stoją słowa, pasek czasu i przyciski, zawsze w tych samych miejscach.
 * Kroki zmieniają się same, ale można je zatrzymać i cofnąć. Ostatni czeka na użytkownika; gdy ktoś steruje dłońmi,
 * pokaz kończy się sam, bo dłonie są wtedy wyłączone i nie byłoby czym go zamknąć.
 */
export class Player {
  readonly el = el('section', 'topic-show');
  readonly close = closeButton('Zakończ pokaz', () => this.done());
  private words = words();
  private count = el('span', 'topic-steps');
  private rest = el('p', 'topic-rest', 'Dłonie odpoczywają. Zadziałają znowu po pokazie.');
  private bar = el('i');
  private back = el('button', '', 'Wstecz');
  private wait = el('button', '', 'Pauza');
  private next = el('button', 'topic-main', 'Dalej');
  private steps: Step[] = [];
  private at = 0;
  private time = 0;
  private long = 1;
  private paused = false;
  private alone = false;

  constructor(private go: (step: Step) => void, private done: () => void) {
    this.el.hidden = this.close.hidden = true;
    this.el.tabIndex = -1;
    this.el.setAttribute('aria-label', 'Pokaz');
    const row = el('div', 'topic-row');
    this.words.root.setAttribute('aria-live', 'polite');
    for (const b of [this.back, this.wait, this.next]) b.type = 'button';
    row.append(this.count, this.back, this.wait, this.next);
    this.el.append(this.words.root, row, this.rest, this.bar);
    this.back.addEventListener('click', () => this.move(-1));
    this.next.addEventListener('click', () => this.move(1));
    this.wait.addEventListener('click', () => (this.last && !this.alone ? this.step(0) : this.hold(!this.paused)));
  }

  get open() { return !this.el.hidden; }
  get now(): Step { return this.steps[this.at]; }
  private get last() { return this.at === this.steps.length - 1; }

  /** `alone`: ma dojść do końca i zamknąć się bez niczyjej pomocy. */
  start(steps: Step[], alone: boolean) {
    this.steps = steps;
    this.alone = alone;
    this.rest.hidden = !alone;
    // Pokaz z jednym krokiem nie ma dokąd się cofać.
    this.back.hidden = this.count.hidden = steps.length === 1;
    this.el.hidden = this.close.hidden = false;
    this.fit();
    this.step(0);
    this.el.focus({ preventScroll: true });
  }

  stop() { this.el.hidden = this.close.hidden = true; }

  /** Miejsce na słowa ma od razu wysokość najdłuższego kroku, więc między krokami nic się nie przesuwa. */
  fit() {
    const probe = words(), { root } = this.words;
    probe.root.classList.add('topic-probe');
    probe.root.setAttribute('aria-hidden', 'true');
    probe.root.style.width = `${root.clientWidth}px`;
    this.el.append(probe.root);
    let most = 0;
    for (const s of this.steps) { probe.set(s); most = Math.max(most, probe.root.offsetHeight); }
    probe.root.remove();
    root.style.minHeight = `${most}px`;
  }

  hold(on = !this.paused) {
    this.paused = on;
    this.wait.textContent = this.last && !this.alone ? 'Jeszcze raz' : on ? 'Wznów' : 'Pauza';
  }

  move(by: number) {
    if (by > 0 && this.last) this.done();
    else this.step(Math.max(0, this.at + by));
  }

  private step(i: number) {
    this.at = i;
    const s = this.steps[i];
    this.time = 0;
    this.long = lasting(s);
    this.words.set(s);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const e of this.words.parts) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
    }
    this.count.textContent = `${i + 1} z ${this.steps.length}`;
    this.back.disabled = i === 0;
    this.el.toggleAttribute('data-last', this.last);
    this.next.textContent = this.last ? 'Zakończ' : 'Dalej';
    this.hold(false);
    this.go(s);
  }

  /** `rest`: model jeszcze leci na miejsce, więc czas stoi. */
  tick(dt: number, rest: boolean) {
    if (!this.open) return;
    if (!rest && !this.paused) this.time += dt;
    const waits = this.last && !this.alone;
    this.bar.style.transform = `scaleX(${waits ? 0 : Math.min(1, this.time / this.long).toFixed(3)})`;
    if (this.time >= this.long && !waits) this.move(1);
  }
}
