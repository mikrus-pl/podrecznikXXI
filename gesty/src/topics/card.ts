import type { Aim } from '../adapters/space';

export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

/** Czy punkt widoku leży na elemencie, z zapasem w pikselach; `root` to początek układu. */
export function over(e: HTMLElement, root: DOMRect, x: number, y: number, margin = 0): boolean {
  const b = e.getBoundingClientRect();
  return b.width > 0 && x > b.left - root.left - margin && x < b.right - root.left + margin && y > b.top - root.top - margin && y < b.bottom - root.top + margin;
}

export function closeButton(text: string, run: () => void): HTMLButtonElement {
  const b = el('button', 'topic-x', '×');
  b.type = 'button';
  b.setAttribute('aria-label', text);
  b.addEventListener('click', run);
  return b;
}

/** Przycisk naciskany palcem przed kamerą: przytrzymanie działa jak kliknięcie. */
export const press = (b: HTMLButtonElement, text = b.textContent ?? ''): Aim => ({ key: `przycisk ${text}`, text: text.toUpperCase(), run: () => b.click() });

/** Ile sekund tabliczka czeka na przeczytanie: krótka ok. 4, najdłuższa ok. 12. */
export const reading = (text: string) => Math.max(4, 2.5 + text.length / 19);

/**
 * Tabliczka z wyjaśnieniem. Po przeczytaniu znika sama, ale nie wtedy, gdy ktoś na nią wskazuje, trzyma ją
 * albo stoi na niej kursorem. Zamyka ją też „×”, Esc i odciągnięcie.
 */
export class Card {
  readonly el = el('div', 'topic-card');
  private title = el('h3');
  private text = el('p');
  private hint = el('p', 'topic-hint');
  private bar = el('i');
  readonly close: HTMLButtonElement;
  private left = 0;
  private whole = 1;
  private hover = false;

  constructor(private done: () => void) {
    this.close = closeButton('Zamknij wyjaśnienie', () => this.done());
    this.el.setAttribute('aria-live', 'polite');
    this.el.append(this.title, this.text, this.hint, this.bar, this.close);
    this.el.hidden = true;
    this.el.addEventListener('pointerenter', (e) => { this.hover = e.pointerType === 'mouse'; });
    this.el.addEventListener('pointerleave', () => { this.hover = false; });
  }

  get open() { return !this.el.hidden; }

  show(title: string, text: string, hands: boolean) {
    this.title.textContent = title;
    this.text.textContent = text;
    this.hint.textContent = hands ? 'Chwyć i pociągnij, żeby zamknąć.' : '';
    this.left = this.whole = reading(title + text);
    this.hover = false;
    this.el.hidden = false;
  }

  hide() { this.el.hidden = true; }

  /** `rest`: ktoś ją trzyma albo na nią wskazuje, więc czas stoi. */
  tick(dt: number, rest: boolean) {
    if (!this.open) return;
    if (!rest && !this.hover && !this.close.matches(':focus-visible')) this.left -= dt;
    this.bar.style.transform = `scaleX(${Math.max(0, this.left / this.whole).toFixed(3)})`;
    if (this.left <= 0) this.done();
  }
}
