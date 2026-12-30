import './view.css';
import type { Level } from '../playground/objects/shapes';
import type { Topic } from './index';
import { type Quality, QUALITIES, TopicStage } from './stage';

interface Tag { el: HTMLElement; line: SVGPolylineElement; dot: SVGCircleElement; level: Level['labels'][number]; w: number; h: number; text: string }

export type Control = 'hands' | 'pointer';

export interface TopicViewOptions {
  onLevel?: (level: number, count: number) => void;
  /** Klawisze działają zawsze. Bez tego: gdy widok ma fokus, jest pod kursorem albo zajmuje cały ekran. */
  globalKeys?: boolean;
  /** `false`: bez przycisku „Steruj dłońmi”, więc kamery nie da się włączyć. Portal ustawia tak na telefonach. */
  hands?: boolean;
  /** Czym zacząć: `ask` pyta przy otwarciu (komputer), `hands` od razu włącza kamerę, bo ktoś już ją wybrał w poprzednim temacie. */
  control?: Control | 'ask';
  /** Wybór albo zmiana sterowania przez użytkownika. */
  onControl?: (control: Control) => void;
  /** Element strony w lewym górnym rogu (np. powrót): podpisy, numery i ściąga gestów go omijają. */
  corner?: HTMLElement | null;
  /** Od jakiej jakości zacząć dobieranie; na telefonie niżej, żeby nie grzać go bez potrzeby. */
  quality?: Quality;
}

const QUALITY_NAMES: Record<Quality, string> = { low: 'niska', medium: 'średnia', high: 'wysoka' };
const QUALITY_KEY = 'swiat-3d.jakosc';
/** Dobrana jakość zostaje na czas wizyty, żeby następny temat nie zaczynał od zacinania. */
let found: Quality | null = null;
function savedQuality(): Quality | null {
  try { return QUALITIES.find((q) => q === localStorage.getItem(QUALITY_KEY)) ?? null; } catch { return null; }
}

/** Najważniejsze gesty: tyle wystarczy, żeby obejrzeć cały temat. */
const HELP = [
  ['Dziubek z palców', 'obraca model'], ['Szczypnięcie', 'przesuwa model'], ['Wskazanie palcem', 'przytrzymaj: poziom głębiej'],
  ['Dwie dłonie „stop”', 'złóż je: poziom wyżej'],
];

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

/**
 * Widok jednego tematu: scena, podpisy, opis poziomu i sterowanie myszką, dotykiem i klawiaturą.
 * Nie zna Reacta ani kamery; gesty dłoni dokłada osobny plik `hands.ts`, ładowany dopiero na życzenie.
 */
export class TopicView {
  readonly root = el('div', 'topic');
  readonly stage: TopicStage;
  readonly canvas = el('canvas');
  private svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  private labels = el('div', 'topic-labels');
  private count = el('p', 'topic-count');
  private name = el('h2', 'topic-name');
  private note = el('p', 'topic-note');
  private model = el('p', 'topic-model');
  private legend = el('ol', 'topic-legend');
  private down = el('button', 'topic-main');
  private up = el('button', '', 'Wyżej');
  private hold = el('button', '', 'Zatrzymaj ruch');
  private hand = el('button', 'topic-hand', 'Steruj dłońmi');
  private full = el('button', '', 'Cały ekran');
  private quality = el('select');
  private ask = el('dialog', 'topic-ask');
  private choice = el('dialog', 'topic-ask topic-choice');
  private help = el('ul', 'topic-help');
  private video = el('video');
  private hands: { stop: () => void } | null = null;
  private status = el('p', 'topic-status', 'Buduję model…');
  private tags: Tag[] = [];
  private time = 0;
  private last = 0;
  private raf = 0;
  private shown = true;
  private dead = false;
  private stop = new AbortController();
  private pointers = new Map<number, { x: number; y: number }>();
  /** Wołane w każdej klatce przed rysowaniem; tu wpina się rozpoznawanie dłoni. */
  before: ((now: number, dt: number) => void) | null = null;
  ready = false;

  constructor(private host: HTMLElement, readonly topic: Topic, private options: TopicViewOptions = {}) {
    this.root.tabIndex = 0;
    this.root.setAttribute('role', 'group');
    this.root.setAttribute('aria-label', `Model 3D: ${topic.title}`);
    this.canvas.setAttribute('role', 'img');
    this.canvas.setAttribute('aria-label', topic.title);
    this.svg.setAttribute('aria-hidden', 'true');
    this.status.setAttribute('role', 'status');
    const place = el('div', 'topic-place');
    place.setAttribute('aria-live', 'polite');
    place.append(this.count, this.name, this.note, this.model, this.legend);
    const tools = el('div', 'topic-tools');
    for (const b of [this.up, this.down, this.hold, this.hand, this.full]) b.type = 'button';
    tools.append(this.up, this.down, this.hold);
    if (navigator.mediaDevices && options.hands !== false) tools.append(this.hand);
    if (document.fullscreenEnabled) tools.append(this.full);
    this.quality.setAttribute('aria-label', 'Jakość obrazu');
    for (const q of [...QUALITIES].reverse()) this.quality.append(new Option(`Jakość: ${QUALITY_NAMES[q]}`, q));
    tools.append(this.quality);
    this.video.muted = this.video.playsInline = true;
    this.video.className = 'topic-camera';
    this.help.hidden = true;
    for (const [how, does] of HELP) {
      const li = el('li');
      li.append(el('b', '', how), ` ${does}`);
      this.help.append(li);
    }
    this.question();
    this.choices();
    const view = el('div', 'topic-view');
    view.append(this.canvas, this.svg, this.labels, this.help, this.status);
    this.root.append(view, place, tools, this.ask, this.choice, this.video);
    host.append(this.root);
    this.root.dataset.busy = '';

    this.stage = new TopicStage(this.canvas);
    this.stage.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.stage.calm) this.pause(true);
    this.stage.onLevel = () => this.describe();
    this.stage.onQuality = (q) => { found = q; this.quality.value = q; };
    this.listen();
  }

  static async open(host: HTMLElement, topic: Topic, options?: TopicViewOptions): Promise<TopicView> {
    const view = new TopicView(host, topic, options);
    try { await view.load(); } catch (e) { view.dispose(); throw e; }
    return view;
  }

  private async load() {
    const build = await this.topic.load();
    // Najpierw napis „Buduję model…” musi się pokazać: samo budowanie zajmuje chwilę główny wątek.
    await new Promise((r) => setTimeout(r, 30));
    if (this.dead) return;
    this.resize();
    this.stage.open(this.topic.title, build());
    this.stage.step(0, 0);
    const saved = savedQuality();
    this.stage.chosen = !!saved;
    this.stage.setQuality(saved ?? found ?? this.options.quality ?? 'high');
    await this.stage.warm();
    if (this.dead) return;
    if (!saved && !found) {
      this.stage.autoQuality(this.stage.quality);
      found = this.stage.quality;
      // Niższy próg ma inne światła, więc jego shadery też trzeba przygotować.
      if (found === 'low') await this.stage.warm();
      if (this.dead) return;
    }
    this.quality.value = this.stage.quality;
    this.ready = true;
    delete this.root.dataset.busy;
    this.status.textContent = '';
    this.describe();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
    if (!this.hand.isConnected) return;
    if (this.options.control === 'ask') this.choice.showModal();
    else if (this.options.control === 'hands') void this.startHands();
  }

  get level() { return this.stage.at?.level ?? 1; }
  get levels(): Level[] { return this.stage.item?.levels ?? []; }

  deeper() { if (this.ready) this.stage.dive(this.stage.item); }
  higher() { if (this.ready && this.level > 1) this.stage.rise(); }

  pause(on = this.stage.flow > 0) {
    this.stage.flow = on ? 0 : 1;
    this.hold.textContent = on ? 'Włącz ruch' : 'Zatrzymaj ruch';
    this.hold.setAttribute('aria-pressed', String(on));
  }

  // --- opis poziomu i podpisy ---

  private describe() {
    if (!this.ready) return;
    const l = this.levels[this.level - 1], next = this.levels[this.level];
    this.count.textContent = `Poziom ${this.level} z ${this.levels.length}`;
    this.name.textContent = l.name;
    this.note.textContent = l.note;
    this.model.textContent = l.model ?? '';
    this.up.disabled = this.level === 1;
    this.down.disabled = !next;
    this.down.textContent = next ? 'Głębiej' : 'To już najgłębiej';
    this.down.title = next?.name ?? '';
    this.svg.replaceChildren();
    this.labels.replaceChildren();
    this.legend.replaceChildren();
    this.tags = l.labels.map((label, i) => {
      const e = label.enter ? el('button', 'topic-label topic-enter') : el('span', 'topic-label');
      e.append(el('b', '', String(i + 1)), el('span', '', label.text));
      if (label.enter) { (e as HTMLButtonElement).type = 'button'; e.addEventListener('click', () => this.deeper()); }
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', '3.5');
      this.svg.append(line, dot);
      this.labels.append(e);
      this.legend.append(el('li', '', label.text));
      return { el: e, line, dot, level: label, w: 0, h: 0, text: label.text };
    });
    this.measure();
    this.options.onLevel?.(this.level, this.levels.length);
  }

  /** Dokąd mogą sięgać podpisy po lewej (nad opisem poziomu) i po prawej (nad przyciskami). */
  private floors = { left: 0, right: 0 };
  /** Zajęty lewy górny róg: jak nisko i jak daleko w prawo sięga. */
  private corner = { bottom: 0, right: 0 };
  private measure() {
    for (const t of this.tags) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    const { top, left } = this.root.getBoundingClientRect(), taken = this.options.corner?.getBoundingClientRect();
    this.corner = taken ? { bottom: taken.bottom - top + 12, right: taken.right - left + 12 } : { bottom: 0, right: 0 };
    this.root.style.setProperty('--topic-corner', `${this.corner.bottom}px`);
    this.floors = { left: this.count.getBoundingClientRect().top - top - 12, right: this.up.getBoundingClientRect().top - top - 12 };
  }

  /** Podpisy stoją w kolumnach po bokach, jak w atlasie; na wąskim ekranie na modelu są same numery, a opisy pod nim. */
  private arrange() {
    const s = this.stage, l = this.levels[this.level - 1];
    const seen = s.flying ? 0 : 1;
    this.labels.style.opacity = this.svg.style.opacity = String(seen);
    this.labels.inert = !seen;
    if (!seen) return;
    let changed = false;
    for (const [i, t] of this.tags.entries()) if (t.text !== t.level.text) {
      t.text = t.level.text;
      t.el.lastElementChild!.textContent = this.legend.children[i].textContent = t.text;
      changed = true;
    }
    if (changed) this.measure();
    const narrow = s.width < 720, center = s.toScreen(l.anchor);
    const spots = this.tags.map((t) => ({ t, ...s.toScreen(t.level.at) }));
    // Kolumny stoją za modelem i za najdalszym opisanym miejscem.
    const r = Math.min(s.width * 0.43, Math.max(s.apparent(s.item), ...spots.map((p) => Math.abs(p.x - center.x) + 30)));
    const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    if (narrow) {
      const put: { x: number; y: number }[] = [];
      for (const p of spots.sort((a, b) => a.y - b.y)) {
        let x = lim(p.x, 18, s.width - 18), y = lim(p.y, x < this.corner.right + 18 ? this.corner.bottom + 18 : 18, s.height - 18);
        for (const q of put) if (Math.abs(q.x - x) < 28 && Math.abs(q.y - y) < 28) y = q.y + 29;
        put.push({ x, y });
        x -= p.t.w / 2; y -= p.t.h / 2;
        p.t.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        p.t.line.setAttribute('points', '');
        p.t.dot.setAttribute('cx', '-99');
      }
      return;
    }
    for (const side of [-1, 1]) {
      const column = spots.filter((p) => (p.x < center.x ? -1 : 1) === side).sort((a, b) => a.y - b.y);
      const gap = 10, all = column.reduce((h, p) => h + p.t.h + gap, 0);
      let last = -Infinity;
      const top = side < 0 ? Math.max(14, this.corner.bottom) : 14, bottom = Math.max(top + 60, side < 0 ? this.floors.left : this.floors.right);
      column.forEach((p, i) => {
        const rest = column.slice(i).reduce((h, q) => h + q.t.h + gap, 0) - gap;
        let y = Math.max(last, p.y - p.t.h / 2, top);
        // Dolne podpisy muszą się jeszcze zmieścić.
        y = Math.min(y, Math.max(top, bottom - rest));
        if (all < s.height && y < last) y = last;
        last = y + p.t.h + gap;
        const x = side > 0 ? lim(center.x + r + 40, 12, s.width - p.t.w - 14) : lim(center.x - r - 40 - p.t.w, 14, s.width - p.t.w - 12);
        p.t.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        const ex = side > 0 ? x - 4 : x + p.t.w + 4, ey = y + p.t.h / 2;
        p.t.line.setAttribute('points', `${p.x.toFixed(1)},${p.y.toFixed(1)} ${(ex - side * 16).toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
        p.t.dot.setAttribute('cx', p.x.toFixed(1));
        p.t.dot.setAttribute('cy', p.y.toFixed(1));
      });
    }
  }

  // --- dłonie: tylko na wyraźne życzenie ---

  /** Pytanie przed włączeniem kamery: po co jest i co się dzieje z obrazem. */
  private question() {
    const yes = el('button', 'topic-main', 'Włącz kamerę'), no = el('button', '', 'Nie teraz');
    yes.type = no.type = 'button';
    const row = el('div', 'topic-row');
    row.append(yes, no);
    this.ask.append(
      el('h2', '', 'Sterowanie dłońmi'),
      el('p', '', 'Kamera jest potrzebna, żeby rozpoznać ruchy dłoni. Obraz zostaje na tym urządzeniu: nikt go nie ogląda i nigdzie się nie zapisuje.'),
      el('p', '', 'Za pierwszym razem pobierze się ok. 20 MB, w tym model dłoni z serwera Google. Kamerę wyłączysz tym samym przyciskiem.'),
      row,
    );
    yes.addEventListener('click', () => { this.ask.close(); void this.startHands(); });
    no.addEventListener('click', () => this.ask.close());
  }

  /** Pytanie przy otwarciu: dłonie czy myszka. Zamknięcie klawiszem Esc to myszka. */
  private choices() {
    const option = (title: string, text: string) => {
      const b = el('button');
      b.type = 'button';
      b.append(el('strong', '', title), el('span', '', text));
      return b;
    };
    const hands = option('Dłońmi', 'Potrzebna jest kamera. Obraz zostaje na tym urządzeniu: nikt go nie ogląda i nigdzie się nie zapisuje. Za pierwszym razem pobierze się ok. 20 MB, w tym model dłoni z serwera Google.');
    const pointer = option('Myszką i klawiaturą', 'Od razu, bez kamery.');
    pointer.autofocus = true;
    const row = el('div', 'topic-options');
    row.append(hands, pointer);
    const title = el('h2', '', 'Czym chcesz sterować?');
    title.id = 'topic-choice-title';
    this.choice.setAttribute('aria-labelledby', title.id);
    this.choice.append(title, row, el('p', '', 'Możesz to zmienić w każdej chwili. Myszka i klawiatura działają także razem z dłońmi.'));
    hands.addEventListener('click', () => { this.choice.close('hands'); void this.startHands(); });
    pointer.addEventListener('click', () => this.choice.close());
    this.choice.addEventListener('close', () => { if (this.choice.returnValue !== 'hands') this.options.onControl?.('pointer'); });
  }

  private async startHands() {
    this.hand.disabled = true;
    try {
      const { openHands } = await import('./hands');
      const hands = await openHands(this, this.video, (text) => { this.status.textContent = text; });
      if (this.dead) { hands.stop(); return; }
      this.hands = hands;
      this.status.textContent = '';
      this.hand.textContent = 'Wyłącz kamerę';
      this.help.hidden = false;
      this.root.dataset.hands = '';
      this.options.onControl?.('hands');
    } catch (e) {
      const text = e instanceof Error ? e.message : 'Nie udało się włączyć kamery.';
      this.status.textContent = text;
      this.options.onControl?.('pointer');
      setTimeout(() => { if (this.status.textContent === text) this.status.textContent = ''; }, 8000);
    } finally {
      this.hand.disabled = false;
    }
  }

  private stopHands() {
    this.hands?.stop();
    this.hands = null;
    this.hand.textContent = 'Steruj dłońmi';
    this.help.hidden = true;
    delete this.root.dataset.hands;
  }

  // --- sterowanie ---

  private listen() {
    const signal = this.stop.signal, c = this.canvas;
    this.down.addEventListener('click', () => this.deeper(), { signal });
    this.up.addEventListener('click', () => this.higher(), { signal });
    this.hold.addEventListener('click', () => this.pause(), { signal });
    this.hand.addEventListener('click', () => { if (this.hands) { this.stopHands(); this.options.onControl?.('pointer'); } else this.ask.showModal(); }, { signal });
    this.quality.addEventListener('change', () => {
      const q = this.quality.value as Quality;
      try { localStorage.setItem(QUALITY_KEY, q); } catch { /* prywatne okno: wybór działa do zamknięcia strony */ }
      found = q;
      this.stage.chosen = true;
      this.stage.setQuality(q);
      this.stale = true;
    }, { signal });
    this.full.addEventListener('click', () => { if (document.fullscreenElement) void document.exitFullscreen(); else void this.host.requestFullscreen(); }, { signal });
    document.addEventListener('fullscreenchange', () => { this.full.textContent = document.fullscreenElement === this.host ? 'Zamknij cały ekran' : 'Cały ekran'; }, { signal });
    let over = false;
    this.root.addEventListener('pointerenter', (e) => { over = e.pointerType === 'mouse'; }, { signal });
    this.root.addEventListener('pointerleave', () => { over = false; }, { signal });
    window.addEventListener('keydown', (e) => {
      const at = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || this.ask.open || this.choice.open || at?.closest?.('input, textarea, select, [contenteditable]')) return;
      if (!this.options.globalKeys && !over && !this.root.contains(at) && document.fullscreenElement !== this.host) return;
      // Spacja na przycisku ma go nacisnąć, a nie zatrzymać ruch.
      if (e.key === ' ' && at?.closest?.('button, a')) return;
      const run: Record<string, () => void> = {
        ArrowDown: () => this.deeper(), ArrowUp: () => this.higher(), ' ': () => this.pause(),
        ArrowLeft: () => this.stage.orbit(-0.18, 0, 0), ArrowRight: () => this.stage.orbit(0.18, 0, 0),
        '+': () => this.stage.zoom(0.85), '=': () => this.stage.zoom(0.85), '-': () => this.stage.zoom(1.18),
      };
      const go = run[e.key];
      if (!go || !this.ready) return;
      e.preventDefault();
      if (!e.repeat || !/Down|Up| /.test(e.key)) go();
    }, { signal });
    const release = (e: PointerEvent) => { this.pointers.delete(e.pointerId); if (!this.pointers.size) delete c.dataset.held; };
    const spot = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    c.addEventListener('pointerdown', (e) => {
      // Po kliknięciu modelu strzałki sterują nim także wtedy, gdy kursor z niego zjedzie.
      this.root.focus({ preventScroll: true });
      this.pointers.set(e.pointerId, spot(e));
      c.setPointerCapture(e.pointerId);
      c.dataset.held = '';
    }, { signal });
    c.addEventListener('pointermove', (e) => {
      const p = spot(e), was = this.pointers.get(e.pointerId);
      if (!was) return;
      // Puszczenie przycisku poza oknem potrafi nie dotrzeć; bez tego model jechałby za samym kursorem.
      if (e.pointerType === 'mouse' && !e.buttons) { release(e); return; }
      if (!this.ready || this.stage.flying) { this.pointers.set(e.pointerId, p); return; }
      const others = [...this.pointers].filter(([id]) => id !== e.pointerId).map(([, q]) => q);
      if (others.length) {
        const q = others[0], a = Math.hypot(was.x - q.x, was.y - q.y), b = Math.hypot(p.x - q.x, p.y - q.y);
        if (a > 10 && b > 10) this.stage.zoom(a / b);
      }
      // Jeden palec obraca; przy dwóch każdy wnosi połowę, więc obie dłonie razem obracają tak samo.
      const k = 4.2 / Math.max(300, Math.min(this.stage.width, this.stage.height)) / (others.length + 1);
      this.stage.orbit((p.x - was.x) * k, (p.y - was.y) * k, 0);
      this.pointers.set(e.pointerId, p);
    }, { signal });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) c.addEventListener(type, release, { signal });
    c.addEventListener('webglcontextlost', () => { this.status.textContent = 'Karta graficzna przerwała rysowanie. Odśwież stronę.'; }, { signal });
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.stage.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? 0.012 : 0.0035)));
    }, { signal, passive: false });
    const size = new ResizeObserver(() => { this.resized = true; });
    size.observe(this.canvas.parentElement!);
    const eye = new IntersectionObserver(([e]) => { this.shown = e.isIntersecting; });
    eye.observe(this.root);
    signal.addEventListener('abort', () => { size.disconnect(); eye.disconnect(); });
  }

  private resized = false;
  private resize() {
    this.resized = false;
    const box = this.canvas.parentElement!;
    this.stage.resize(Math.max(1, box.clientWidth), Math.max(1, box.clientHeight));
    this.measure();
  }

  // --- pętla ---

  /** Jedna klatka; testy wołają ją wprost, z własnym czasem. */
  frame(dt: number, now = performance.now()) {
    if (this.resized) this.resize();
    this.time += dt * this.stage.flow;
    this.before?.(now, dt);
    this.stage.render(this.time * 1000, dt);
    this.arrange();
  }

  /** Przesuwa czas o tyle sekund bez rysowania; do testów. */
  skip(seconds: number) {
    for (let t = 0; t < seconds; t += 1 / 30) this.stage.step((this.time += 1 / 30) * 1000, 1 / 30);
  }

  private tick = (now: number) => {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this.tick);
    const ms = Math.max(0, now - this.last);
    // Na ekranie 120 Hz wystarczy co druga klatka: różnicy prawie nie widać, a karta robi połowę pracy.
    if (ms < 11) return;
    this.last = now;
    if (!this.shown || !this.running) return;
    // Zatrzymany ruch i nieruchomy widok: obraz na ekranie jest aktualny, więc nie ma czego liczyć.
    if (this.stage.still && !this.before && !this.stale && !this.resized) return;
    this.stale = false;
    this.stage.keepUp(ms);
    this.frame(Math.min(0.05, Math.max(0.001, ms / 1000)), now);
  };
  /** Testy wyłączają własną pętlę i same przesuwają czas. */
  running = true;
  /** Trzeba narysować klatkę, choć nic się nie rusza. */
  private stale = true;

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.stop.abort();
    this.stopHands();
    if (this.stage.item) this.stage.dispose();
    this.root.remove();
  }
}
