import type { Step } from '../playground/objects/shapes';
import type { Aim } from '../adapters/space';
import { closeButton, el, over, press, reading } from './card';

/** Ile sekund trwa krok: oprócz czytania trzeba jeszcze popatrzeć na model i na rysunek. */
const lasting = (s: Step) => reading(s.say + s.more) + (s.board ? 2.5 : 1);
/** Czas całego pokazu, zaokrąglony, do napisu na przycisku. */
export const length = (steps: Step[]) => {
  // Między krokami kamera dolatuje na miejsce.
  const s = steps.reduce((a, x) => a + lasting(x) + 1.5, 0);
  return s < 50 ? 'pół minuty' : s < 80 ? '1 min' : `${Math.round(s / 60)} min`;
};

/**
 * Plansza pokazu: rysunek, zdanie i wyjaśnienie, pod nimi pasek czasu i przyciski. Kroki zmieniają się same,
 * ale można je zatrzymać, cofnąć i pominąć. Ostatni czeka na użytkownika.
 */
export class Player {
  readonly el = el('section', 'topic-show');
  private board = el('div', 'topic-board');
  private say = el('h3');
  private more = el('p');
  private count = el('span', 'topic-steps');
  private bar = el('i');
  private back = el('button', '', 'Wstecz');
  private wait = el('button', '', 'Pauza');
  private next = el('button', 'topic-main', 'Dalej');
  private quit: HTMLButtonElement;
  private steps: Step[] = [];
  private at = 0;
  private time = 0;
  private long = 1;
  private paused = false;

  constructor(private go: (step: Step) => void, private done: () => void) {
    this.quit = closeButton('Zakończ pokaz', () => this.done());
    this.el.hidden = true;
    this.el.tabIndex = -1;
    this.el.setAttribute('aria-label', 'Pokaz');
    this.board.setAttribute('aria-hidden', 'true');
    const text = el('div', 'topic-say'), row = el('div', 'topic-row');
    text.setAttribute('aria-live', 'polite');
    text.append(this.say, this.more);
    for (const b of [this.back, this.wait, this.next]) b.type = 'button';
    row.append(this.back, this.wait, this.next, this.count);
    this.el.append(this.board, text, this.bar, row, this.quit);
    this.back.addEventListener('click', () => this.move(-1));
    this.next.addEventListener('click', () => this.move(1));
    this.wait.addEventListener('click', () => (this.last ? this.step(0) : this.hold(!this.paused)));
  }

  get open() { return !this.el.hidden; }
  get now(): Step { return this.steps[this.at]; }
  private get last() { return this.at === this.steps.length - 1; }

  start(steps: Step[]) {
    this.steps = steps;
    this.el.hidden = false;
    this.step(0);
    this.el.focus({ preventScroll: true });
  }

  stop() { this.el.hidden = true; }

  hold(on = !this.paused) {
    this.paused = on;
    this.wait.textContent = this.last ? 'Jeszcze raz' : on ? 'Wznów' : 'Pauza';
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
    const was = this.board.offsetHeight;
    this.say.textContent = s.say;
    this.more.textContent = s.more;
    // Rysunki są wpisane na stałe w kodzie modeli, bez niczego od użytkownika.
    this.board.innerHTML = s.board ?? '';
    this.el.toggleAttribute('data-plain', !s.board);
    this.smooth(was);
    this.count.textContent = `${i + 1} z ${this.steps.length}`;
    this.back.disabled = i === 0;
    this.next.textContent = this.last ? 'Zakończ' : 'Dalej';
    this.hold(false);
    this.go(s);
  }

  /** Tekst pojawia się miękko, a plansza rośnie albo maleje płynnie, zamiast skakać. */
  private smooth(was: number) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const a of this.el.getAnimations({ subtree: true })) if (a.id === 'krok') a.cancel();
    const now = this.board.offsetHeight, id = 'krok';
    if (was !== now) this.board.animate([{ height: `${was}px` }, { height: `${now}px` }], { duration: 380, easing: 'cubic-bezier(.3, .7, .2, 1)', id });
    for (const e of [this.say, this.more, this.board]) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out', id });
  }

  /** `rest`: model jeszcze leci na miejsce albo ktoś wskazuje na planszę, więc czas stoi. */
  tick(dt: number, rest: boolean) {
    if (!this.open) return;
    if (!rest && !this.paused) this.time += dt;
    this.bar.style.transform = `scaleX(${this.last ? 0 : Math.min(1, this.time / this.long).toFixed(3)})`;
    if (this.time >= this.long && !this.last) this.move(1);
  }

  /** Na czym w planszy zatrzymał się palec. */
  aim(root: DOMRect, x: number, y: number): Aim | null {
    for (const b of [this.quit, this.back, this.wait, this.next]) if (!b.disabled && over(b, root, x, y, 10)) return b === this.quit ? press(b, 'Zakończ') : press(b);
    return over(this.el, root, x, y) ? { key: 'plansza', text: 'CZEKAM' } : null;
  }
}
