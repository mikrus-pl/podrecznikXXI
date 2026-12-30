import './guide.css';
import { drawing, type Drawing, type Motion } from './drawings';

export interface GuideContent {
  /** Zmienia się tylko wtedy, gdy trzeba przebudować kartę; postęp i uwagi odświeżają się bez tego. */
  key: string;
  label?: string;
  title: string;
  text: string;
  drawing?: Drawing[];
  motion?: Motion;
  /** Panel na pół ekranu z dużym drukiem zamiast karty na dole. */
  wide?: boolean;
  actions?: { text: string; key?: string; main?: boolean; run: () => void }[];
}

/** Karta prowadząca: jedna rzecz do zrobienia naraz, z rysunkiem i paskiem postępu. Wspólna dla skanu i samouczka. */
export class GuideCard {
  readonly root = document.createElement('section');
  private bar: HTMLElement;
  private note: HTMLElement;
  private key = '';

  constructor(parent: HTMLElement) {
    this.root.className = 'guide';
    this.root.hidden = true;
    this.root.innerHTML = `<div class="guide-drawing"></div><div class="guide-body"><p class="guide-label"></p><h2></h2>
      <p class="guide-text"></p><div class="guide-track"><div class="guide-bar"></div></div><p class="guide-note" role="status"></p><div class="guide-actions"></div></div>`;
    this.bar = this.root.querySelector('.guide-bar')!;
    this.note = this.root.querySelector('.guide-note')!;
    parent.append(this.root);
  }

  /** Klika główny przycisk karty, jeśli jest; do obsługi z klawiatury. */
  main() { this.root.querySelector<HTMLButtonElement>('.guide-actions .main')?.click(); }

  hide() {
    this.root.hidden = true;
    this.key = '';
  }

  /** `progress` null chowa pasek; `live` podświetla go w trakcie nagrywania. */
  show(c: GuideContent, progress: number | null = null, note = '', live = false) {
    if (c.key !== this.key) {
      this.key = c.key;
      this.root.hidden = false;
      this.root.classList.toggle('wide', !!c.wide);
      const set = (q: string, text: string) => { this.root.querySelector(q)!.textContent = text; };
      set('.guide-label', c.label ?? '');
      set('h2', c.title);
      set('.guide-text', c.text);
      this.root.querySelector('.guide-drawing')!.innerHTML = c.drawing ? drawing(c.drawing, c.motion) : '';
      const box = this.root.querySelector('.guide-actions')!;
      box.replaceChildren(...(c.actions ?? []).map((a) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = a.text;
        if (a.key) b.append(Object.assign(document.createElement('kbd'), { textContent: a.key }));
        if (a.main) b.className = 'main';
        b.addEventListener('click', a.run);
        return b;
      }));
    }
    this.bar.parentElement!.hidden = progress === null;
    this.bar.style.transform = `scaleX(${progress ?? 0})`;
    this.bar.classList.toggle('live', live);
    if (this.note.textContent !== note) this.note.textContent = note;
  }
}
