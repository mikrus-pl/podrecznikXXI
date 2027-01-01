import './view.css';
import type { Aim } from '../adapters/space';
import type { Label, Level, Place, Show, Step } from '../playground/objects/shapes';
import { Card, el, over, press } from './card';
import { Notes } from './dopiski';
import type { Hands } from './hands';
import type { Topic } from './index';
import { best, columns, hides, type Try } from './miejsce';
import { length, Player } from './player';
import { Pull } from './pull';
import { DIM, type Quality, QUALITIES, TopicStage } from './stage';

interface Tag {
  el: HTMLElement; line: SVGPolylineElement; dot: SVGCircleElement; level: Label; w: number; h: number; text: string;
  /** Kolumna, w której podpis stoi, i jego miejsce; null = jeszcze nieustawiony. */
  side: number; x: number | null; y: number;
  /** Opisane miejsce modelu na ekranie. */
  px: number; py: number;
}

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
  /** Otwórz od razu w tym miejscu (`Body.places`). */
  place?: string;
  /** Ramka w lekcji: bez paska miejsc, przycisków i opisu poziomu, a kółko i palec dalej przewijają stronę. */
  embed?: boolean;
}

const QUALITY_NAMES: Record<Quality, string> = { low: 'niska', medium: 'średnia', high: 'wysoka' };
const QUALITY_KEY = 'swiat-3d.jakosc', DIM_KEY = 'swiat-3d.przyciemnienie';
/** Dobrana jakość zostaje na czas wizyty, żeby następny temat nie zaczynał od zacinania. */
let found: Quality | null = null;
function savedQuality(): Quality | null {
  try { return QUALITIES.find((q) => q === localStorage.getItem(QUALITY_KEY)) ?? null; } catch { return null; }
}

/** Przyciemnienie kamery wybrane poprzednio (0–1). */
function savedDim(): number {
  try { const v = Number(localStorage.getItem(DIM_KEY) ?? NaN); return v >= 0 && v <= 1 ? v : DIM; } catch { return DIM; }
}

/** Najważniejsze gesty: tyle wystarczy, żeby obejrzeć cały temat. */
const HELP = [
  ['Wskazanie palcem', 'przytrzymaj: wyjaśnienie albo poziom głębiej'], ['Dziubek z palców', 'obraca model'], ['Szczypnięcie', 'przesuwa model'],
  ['Dwie dłonie „stop”', 'złóż je: poziom wyżej'],
];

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
  /** Suwak: od widocznego obrazu z kamery do samych dłoni. Widać go tylko przy włączonej kamerze. */
  private shade = el('label', 'topic-shade');
  private full = el('button', '', 'Cały ekran');
  private quality = el('select');
  private play = el('button', 'topic-play');
  /** Pasek miejsc: całość i wszystko, co można obejrzeć z bliska, zawsze o jedno kliknięcie. */
  private strip = el('nav', 'topic-places');
  private stops: { id: string | null; button: HTMLButtonElement }[] = [];
  private card = new Card(() => this.closeCard());
  private player = new Player((step) => this.perform(step), () => this.endShow());
  private pull: Pull;
  private notes = new Notes();
  /** Ile ekranu zajmują u dołu słowa pokazu, w pikselach; na telefonie stoją pod modelem, a nie na nim. */
  private foot = 0;
  private ask = el('dialog', 'topic-ask');
  private choice = el('dialog', 'topic-ask topic-choice');
  private help = el('ul', 'topic-help');
  private video = el('video');
  private hands: Hands | null = null;
  private status = el('p', 'topic-status', 'Buduję model…');
  private stop = new AbortController();
  private tags: Tag[] = [];
  /** Podpis, którego tabliczka jest otwarta; na który ktoś wskazuje; nad którym stoi kursor. */
  private opened: Tag | null = null;
  /** Miejsce otwartej tabliczki i to, gdzie jest teraz, gdy do niego dojeżdża. */
  private seat: { x: number; y: number; now: { x: number; y: number } } | null = null;
  private aimed: Tag | null = null;
  private hover: Tag | null = null;
  /** Ile sekund temu był palec wskazujący cokolwiek i osobno: planszę albo tabliczkę. */
  private since = { point: 9, sheet: 9 };
  /** Skąd zaczął się pokaz i który to pokaz. */
  private origin: { level: number; place?: string } = { level: 1 };
  private film: Show | null = null;
  private paused = false;
  /** Krok pokazu, przed którym stoi kamera. */
  private staged: Step | null = null;
  private time = 0;
  private last = 0;
  private raf = 0;
  private shown = true;
  private dead = false;
  private pointers = new Map<number, { x: number; y: number }>();
  /** Wołane w każdej klatce przed rysowaniem; tu wpina się rozpoznawanie dłoni. */
  before: ((now: number, dt: number) => void) | null = null;
  ready = false;

  constructor(private host: HTMLElement, readonly topic: Topic, private options: TopicViewOptions = {}) {
    this.root.tabIndex = 0;
    this.root.setAttribute('role', 'group');
    this.root.setAttribute('aria-label', `Model 3D: ${topic.title}`);
    if (options.embed) this.root.dataset.embed = '';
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
    if (navigator.mediaDevices && options.hands !== false) tools.append(this.hand, this.shade);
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
    this.shading();
    const view = el('div', 'topic-view');
    this.play.type = 'button';
    this.play.hidden = true;
    this.card.el.id = 'topic-card';
    view.append(this.canvas, this.svg, this.labels, this.notes.el, this.card.el, this.help, this.status);
    this.strip.setAttribute('aria-label', 'Miejsca');
    this.strip.hidden = true;
    this.root.append(view, this.strip, this.play, place, tools, this.player.el, this.player.close, this.ask, this.choice, this.video);
    const far = () => Math.max(70, this.stage.width * 0.08);
    this.pull = new Pull(this.card.el, far, () => this.closeCard(), this.stop.signal);
    host.append(this.root);
    this.root.dataset.busy = '';

    this.stage = new TopicStage(this.canvas);
    this.stage.dim = savedDim();
    this.stage.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.stage.calm) { this.pause(true); this.stage.flow = 0; }
    this.stage.onLevel = () => this.describe();
    this.stage.aim = (x, y) => this.aim(x, y);
    this.stage.grab = (x, y) => this.grab(x, y);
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
    this.places();
    if (this.options.place) { this.stage.travel(this.options.place); this.stage.arrive(); }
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

  /** Poziom głębiej, a z najgłębszego do następnego miejsca na pasku. */
  deeper() {
    if (!this.ready || this.player.open) return;
    const next = this.onward;
    if (next) this.goTo(next.id); else this.stage.dive(this.stage.item);
  }
  /** Następne miejsce na pasku, gdy w tym nie ma już głębszego poziomu. */
  private get onward(): Place | null {
    if (!this.stops.length || this.level < this.levels.length || this.level === 1) return null;
    const i = this.stops.findIndex((s) => s.id === this.stage.item.place);
    return (i > 0 && this.stage.item.body.places!.find((p) => p.id === this.stops[i + 1]?.id)) || null;
  }
  higher() { if (this.ready && !this.player.open && this.level > 1) this.stage.rise(); }
  /** Do wybranego miejsca z dowolnego innego; `null` to widok całości. */
  goTo(id: string | null) {
    if (!this.ready || this.player.open) return;
    if (id) { if (this.level !== 2 || this.stage.item.place !== id) this.stage.travel(id); }
    else if (this.level > 1) this.stage.home();
  }

  private places() {
    const places = this.stage.item.body.places?.filter((p) => !p.hidden) ?? [];
    if (!places.length) return;
    this.strip.hidden = false;
    this.root.dataset.places = '';
    for (const p of [{ id: null, name: 'cały układ', color: undefined }, ...places]) {
      const button = el('button');
      button.type = 'button';
      if (p.color) { const dot = el('i'); dot.style.background = p.color; button.append(dot); }
      button.append(el('span', '', p.name));
      button.addEventListener('click', () => this.goTo(p.id));
      this.strip.append(button);
      this.stops.push({ id: p.id, button });
    }
  }

  pause(on = !this.paused) {
    this.paused = on;
    this.hold.textContent = on ? 'Włącz ruch' : 'Zatrzymaj ruch';
    this.hold.setAttribute('aria-pressed', String(on));
  }

  // --- opis poziomu i podpisy ---

  private describe() {
    if (!this.ready) return;
    // Przy ograniczonym ruchu kamera jest od razu na miejscu, więc nic innego nie poprosiłoby o nowy obraz.
    this.stale = true;
    const l = this.levels[this.level - 1], next = this.levels[this.level];
    // Z całości widać, ile jest miejsc, a nie ile poziomów ma ostatnio oglądane.
    const whole = this.stops.length > 0 && this.level === 1, onward = this.onward, chosen = this.stage.item.body.places?.find((p) => p.id === this.stage.item.place);
    this.count.textContent = whole ? 'Poziom 1' : `Poziom ${this.level} z ${this.levels.length}`;
    this.name.textContent = l.name;
    this.note.textContent = l.note;
    this.model.textContent = l.model ?? '';
    this.up.disabled = this.level === 1;
    this.down.disabled = !next && !onward;
    this.down.textContent = onward ? `Dalej: ${onward.name}` : whole ? `Zbliż: ${chosen!.name}` : next ? 'Głębiej' : 'To już najgłębiej';
    this.down.title = onward?.levels[0].name ?? next?.name ?? '';
    const here = this.level > 1 ? this.stage.item.place : null;
    for (const s of this.stops) {
      if (s.id !== here) { s.button.removeAttribute('aria-current'); continue; }
      s.button.setAttribute('aria-current', 'true');
      // Na telefonie pasek się przewija: wybrane miejsce ma być na nim widać.
      this.strip.scrollTo?.({ left: s.button.offsetLeft - (this.strip.clientWidth - s.button.offsetWidth) / 2, behavior: this.stage.calm ? 'auto' : 'smooth' });
    }
    this.closeCard();
    this.hover = this.aimed = null;
    this.play.hidden = !l.show || this.player.open;
    // Obok nazwy pokazu jest czas, żeby było wiadomo, na co się ktoś decyduje.
    this.play.replaceChildren(l.show ?? '', el('small', '', length(this.steps())));
    this.svg.replaceChildren();
    this.labels.replaceChildren();
    this.legend.replaceChildren();
    this.tags = l.labels.map((label, i) => {
      const e = label.enter ? el('button', `topic-label topic-enter${whole ? ' topic-go' : ''}`) : label.more ? el('button', 'topic-label topic-tell') : el('span', 'topic-label');
      e.append(el('b', '', String(i + 1)), el('span', '', label.text));
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', '3.5');
      dot.setAttribute('cx', '-99');
      // Do pierwszego ustawienia podpis nie ma swojego miejsca, więc go nie widać.
      e.style.visibility = 'hidden';
      this.svg.append(line, dot);
      this.labels.append(e);
      this.legend.append(el('li', '', label.text));
      const tag: Tag = { el: e, line, dot, level: label, w: 0, h: 0, text: label.text, side: 0, x: null, y: 0, px: -99, py: -99 };
      if (e instanceof HTMLButtonElement) {
        e.type = 'button';
        e.addEventListener('click', (c) => { this.choose(tag); if (!c.detail && this.card.open) this.card.close.focus(); });
        e.addEventListener('pointerenter', (c) => { if (c.pointerType === 'mouse') this.hover = tag; });
        e.addEventListener('pointerleave', () => { if (this.hover === tag) this.hover = null; });
      }
      return tag;
    });
    this.measure();
    this.options.onLevel?.(this.level, this.levels.length);
  }

  /** Dokąd mogą sięgać podpisy po lewej (nad opisem poziomu) i po prawej (nad przyciskami). */
  private floors = { left: 0, right: 0 };
  /** Zajęty lewy górny róg: jak nisko i jak daleko w prawo sięga. */
  private corner = { bottom: 0, right: 0 };
  /** Dół przycisku pokazu w prawym górnym rogu. */
  private ceiling = 14;
  /** Skąd zaczyna się lewa kolumna podpisów: pod rogiem, paskiem miejsc i ściągą gestów. */
  private roof = 14;
  /** Podpis zawinięty do dwóch linii miałby z boku pustkę, bo przeglądarka zostawia mu pełną szerokość. */
  private tighten(e: HTMLElement) {
    e.style.width = '';
    const lines = [...e.lastElementChild!.getClientRects()];
    if (lines.length < 2) return;
    const box = e.getBoundingClientRect(), left = Math.min(...lines.map((r) => r.left)) - box.left;
    e.style.width = `${Math.ceil(Math.max(...lines.map((r) => r.right)) - box.left + left)}px`;
  }

  private measure() {
    for (const t of this.tags) { this.tighten(t.el); t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    this.notes.measure();
    const { top, left } = this.root.getBoundingClientRect(), taken = this.options.corner?.getBoundingClientRect();
    this.corner = taken ? { bottom: taken.bottom - top + 12, right: taken.right - left + 12 } : { bottom: 0, right: 0 };
    this.root.style.setProperty('--topic-corner', `${this.corner.bottom}px`);
    this.root.style.setProperty('--topic-corner-right', `${this.corner.right}px`);
    this.root.style.setProperty('--topic-play-left', `${this.play.hidden ? 14 : this.play.offsetWidth + 28}px`);
    // Na niskim ekranie z paskiem miejsc numeru poziomu nie ma, więc opis zaczyna się od nazwy.
    const head = this.count.offsetHeight ? this.count : this.name;
    this.floors = { left: head.getBoundingClientRect().top - top - 12, right: this.up.getBoundingClientRect().top - top - 12 };
    this.ceiling = this.play.hidden ? 14 : this.play.getBoundingClientRect().bottom - top + 12;
    if (this.options.embed) {
      // W ramce lekcji przycisk pokazu stoi na dole, a nie w rogu.
      this.floors.left = this.floors.right = this.play.getBoundingClientRect().top - top - 12;
      this.ceiling = 14;
      return;
    }
    if (this.stage.width >= 720) {
      if (!this.strip.hidden) {
        // Podpisy zaczynają się pod paskiem miejsc.
        const strip = this.strip.getBoundingClientRect(), help = this.help.getBoundingClientRect(), under = strip.bottom - top + 12;
        this.ceiling = Math.max(this.ceiling, under);
        this.corner.bottom = Math.max(this.corner.bottom, under);
        // Ściąga gestów też schodzi pod pasek, jeśli by na niego nachodziła.
        if (help.right > strip.left && help.top < strip.bottom) this.root.style.setProperty('--topic-corner', `${under - 12}px`);
      }
      this.roof = Math.max(14, this.corner.bottom, this.help.hidden ? 0 : this.help.getBoundingClientRect().bottom - top - 8);
    }
  }

  /** Podpisy stoją w kolumnach po bokach, jak w atlasie; na wąskim ekranie na modelu są same numery, a opisy pod nim. */
  private arrange(dt: number) {
    const s = this.stage, l = this.levels[this.level - 1];
    const seen = s.flying ? 0 : 1;
    this.labels.style.opacity = this.svg.style.opacity = this.player.open ? '0' : String(seen);
    this.labels.inert = !seen;
    if (this.player.open) { if (this.notes.place(s, { bottom: s.height - this.foot, corner: this.corner }, dt)) this.stale = true; return; }
    if (!seen) return;
    let changed = false;
    for (const [i, t] of this.tags.entries()) if (t.text !== t.level.text) {
      t.text = t.level.text;
      t.el.lastElementChild!.textContent = this.legend.children[i].textContent = t.text;
      changed = true;
    }
    if (changed) this.measure();
    const narrow = s.width < 720, center = s.toScreen(l.anchor);
    for (const t of this.tags) {
      const { x, y } = s.toScreen(t.level.at);
      t.px = x;
      t.py = y;
      const off = !!this.opened && t !== this.opened;
      t.el.toggleAttribute('data-off', off || (!!this.opened && !narrow));
      t.line.toggleAttribute('data-off', off);
      t.dot.toggleAttribute('data-off', off);
      t.el.toggleAttribute('data-aim', t === this.aimed || t === this.hover);
      t.dot.toggleAttribute('data-aim', t === this.aimed || t === this.hover || t === this.opened);
    }
    const spots = [...this.tags];
    // Kolumny stoją za modelem i za najdalszym opisanym miejscem.
    const r = Math.min(s.width * 0.43, Math.max(s.apparent(s.item), ...spots.map((t) => Math.abs(t.px - center.x) + 30)));
    const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const put = (t: Tag, x: number, y: number) => { t.x = x; t.y = y; t.el.style.visibility = ''; t.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; };
    if (narrow) {
      const taken: Tag[] = [];
      for (const t of spots.sort((a, b) => a.py - b.py)) {
        const x = lim(t.px, t.w / 2 + 5, s.width - t.w / 2 - 5), least = (x - t.w / 2 < this.corner.right ? this.corner.bottom : 0) + t.h / 2 + 5;
        let y = lim(t.py, least, s.height - t.h / 2 - 5);
        for (const q of taken) {
          const qy = q.y + q.h / 2;
          if (Math.abs(q.x! + q.w / 2 - x) < (q.w + t.w) / 2 + 3 && Math.abs(qy - y) < (q.h + t.h) / 2 + 3) y = qy + (q.h + t.h) / 2 + 3;
        }
        taken.push(t);
        put(t, x - t.w / 2, y - t.h / 2);
        t.line.setAttribute('points', '');
        t.dot.setAttribute('cx', '-99');
      }
      if (this.opened) {
        // Na telefonie słowa stoją pod modelem, jak w pokazie. W ramce lekcji nie ma tam miejsca, więc u dołu albo u góry obrazu.
        const { offsetWidth: w, offsetHeight: h } = this.card.el, under = s.height + 8, seen = this.root.scrollTop + this.root.clientHeight;
        const tries = [{ x: 10, y: s.height - h - 10, cost: 10 }, { x: 10, y: Math.max(10, this.corner.bottom), cost: 20 }];
        this.sit(this.opened, w, h, under + h + 8 <= seen ? [{ x: 10, y: under, cost: 0 }] : tries, dt);
      }
      return;
    }
    // Podpis zmienia stronę dopiero, gdy jego miejsce wyraźnie ją zmieni; inaczej przy środku skakałby tam i z powrotem.
    for (const t of spots) if (!t.side || (t.px - center.x) * t.side < -Math.min(90, s.width * 0.07)) t.side = t.px < center.x ? -1 : 1;
    const glide = 1 - Math.exp(-dt * 7), gap = s.height < 560 ? 5 : 10;
    // Kolumna, która się nie mieści, oddaje drugiej stronie podpis rzeczy najbliższej środka, o ile tam jest miejsce.
    const tall = (side: number) => spots.reduce((n, t) => n + (t.side === side ? t.h + gap : 0), -gap), room = (side: number) => (side < 0 ? this.floors.left - this.roof : this.floors.right - this.ceiling);
    for (const side of [-1, 1]) while (tall(side) > room(side)) {
      const next = spots.filter((t) => t.side === side).sort((a, b) => Math.abs(a.px - center.x) - Math.abs(b.px - center.x))[0];
      if (!next || tall(-side) + gap + next.h > room(-side)) break;
      next.side = -side;
    }
    for (const side of [-1, 1]) {
      const column = spots.filter((t) => t.side === side).sort((a, b) => a.py - b.py);
      const all = column.reduce((h, t) => h + t.h + gap, 0);
      let last = -Infinity;
      const top = side < 0 ? this.roof : this.ceiling, bottom = Math.max(top + 60, side < 0 ? this.floors.left : this.floors.right);
      const place = (w: number) => (side > 0 ? lim(center.x + r + 40, 12, s.width - w - 14) : lim(center.x - r - 40 - w, 14, s.width - w - 12));
      column.forEach((t, i) => {
        const rest = column.slice(i).reduce((h, q) => h + q.h + gap, 0) - gap;
        let y = Math.max(last, t.py - t.h / 2, top);
        // Dolne podpisy muszą się jeszcze zmieścić.
        y = Math.min(y, Math.max(top, bottom - rest));
        if (all < s.height && y < last) y = last;
        last = y + t.h + gap;
        const x = place(t.w);
        // Podpis podjeżdża na nowe miejsce, zamiast skakać: da się go czytać także wtedy, gdy model się rusza.
        const was = t.x ?? x;
        if (t.x !== null && Math.hypot(x - was, y - t.y) > 0.4) this.stale = true;
        put(t, was + (x - was) * (t.x === null ? 1 : glide), t.x === null ? y : t.y + (y - t.y) * glide);
        const ex = side > 0 ? t.x! - 4 : t.x! + t.w + 4, ey = t.y + t.h / 2;
        if (t !== this.opened) t.line.setAttribute('points', `${t.px.toFixed(1)},${t.py.toFixed(1)} ${(ex - side * 16).toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
        t.dot.setAttribute('cx', t.px.toFixed(1));
        t.dot.setAttribute('cy', t.py.toFixed(1));
      });
    }
    const t = this.opened;
    if (!t) return;
    const w = this.card.el.offsetWidth, h = this.card.el.offsetHeight, column = (side: number) => {
      const top = side < 0 ? this.roof : this.ceiling;
      return { x: side > 0 ? lim(center.x + r + 40, 12, s.width - w - 14) : lim(center.x - r - 40 - w, 14, s.width - w - 12), top, bottom: Math.max(top, (side < 0 ? this.floors.left : this.floors.right) - h) };
    };
    const { x, y } = this.sit(t, w, h, columns(column(t.side), column(-t.side), t.py - h / 2, s.height), dt);
    if (t.px > x && t.px < x + w) {
      // Tabliczka stoi nad miejscem albo pod nim, więc kreska idzie pionowo.
      const ex = lim(t.px, x + 24, x + w - 24), ey = t.py < y ? y - 3 : y + h + 3;
      t.line.setAttribute('points', `${t.px.toFixed(1)},${t.py.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
    } else {
      const to = t.px < x ? 1 : -1, ex = to > 0 ? x - 4 : x + w + 4, ey = lim(t.py, y + 20, y + h - 20);
      t.line.setAttribute('points', `${t.px.toFixed(1)},${t.py.toFixed(1)} ${(ex - to * 16).toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
    }
  }

  /**
   * Tabliczka staje blisko tego, co opisuje, ale nigdy tego nie zasłania. Z podanych miejsc bierze najlepsze: takie, z którego widać opisaną
   * rzecz, w miarę możności także pozostałe opisane miejsca, i jak najbliższe. Raz wybrane zmienia tylko wtedy, gdy coś by zasłaniało,
   * np. po obróceniu modelu.
   */
  private sit(t: Tag, w: number, h: number, tries: Try[], dt: number) {
    const s = this.stage, keep = [{ x: t.px, y: t.py, r: Math.max(30, s.extent(t.level.at) + 14) }, ...(t.level.clear ?? []).map((o) => ({ ...s.toScreen(o), r: Math.max(12, s.extent(o) + 8) }))];
    if (!this.seat || hides(keep, this.seat.x, this.seat.y, w, h) > 0) {
      const { x, y } = best(tries, w, h, keep, this.tags.filter((q) => q !== t).map((q) => ({ x: q.px, y: q.py, r: Math.max(24, s.extent(q.level.at) + 8) })));
      this.seat = { x, y, now: this.seat?.now ?? { x, y } };
    }
    const { x, y, now } = this.seat, glide = 1 - Math.exp(-dt * 9);
    if (Math.hypot(x - now.x, y - now.y) > 0.4) { now.x += (x - now.x) * glide; now.y += (y - now.y) * glide; this.stale = true; } else { now.x = x; now.y = y; }
    this.card.el.style.transform = `translate(${now.x.toFixed(1)}px, ${now.y.toFixed(1)}px)`;
    return now;
  }

  // --- tabliczki i wskazywanie ---

  /** Wybrany podpis: wejście głębiej albo tabliczka z wyjaśnieniem. */
  private choose(t: Tag) {
    if (this.player.open || this.stage.flying) return;
    if (t.level.enter) { this.follow(t.level.enter); return; }
    if (!t.level.more) return;
    if (this.opened === t) { this.closeCard(); return; }
    this.closeCard();
    this.opened = t;
    this.seat = null;
    this.root.dataset.card = '';
    this.card.show(t.text, t.level.more, !!this.hands);
    t.level.live?.();
    this.stale = true;
  }

  private follow(enter: true | string) { if (enter === true) this.deeper(); else this.goTo(enter); }

  private closeCard() {
    if (!this.opened) return;
    const { el: label } = this.opened, back = this.card.el.contains(document.activeElement);
    this.opened = this.hover = null;
    this.card.hide();
    delete this.root.dataset.card;
    if (back) { label.removeAttribute('data-off'); label.focus({ preventScroll: true }); }
    this.stale = true;
  }

  /** Najbliższy podpis albo opisane miejsce, nie dalej niż `reach` pikseli. Ten wskazywany dotąd ma pierwszeństwo, żeby palec nie skakał. */
  private nearest(x: number, y: number, reach: number, labels = true): Tag | null {
    let best: Tag | null = null, least = reach;
    for (const t of this.tags) {
      if (!t.level.enter && !t.level.more) continue;
      const box = labels && t.x !== null ? Math.hypot(Math.max(t.x - x, 0, x - t.x - t.w), Math.max(t.y - y, 0, y - t.y - t.h)) : Infinity;
      const d = Math.min(box, Math.hypot(t.px - x, t.py - y)) * (t === this.aimed ? 0.65 : 1);
      if (d < least) { least = d; best = t; }
    }
    return best;
  }

  /** Na czym zatrzymał się palec przed kamerą. Sam palec już uspokaja model, a po chwili działa to, na co wskazuje. */
  private aim(x: number, y: number): Aim | null {
    this.since.point = 0;
    this.aimed = null;
    if (!this.ready || this.stage.flying) return null;
    const root = this.canvas.getBoundingClientRect();
    if (this.card.open) {
      if (over(this.card.close, root, x, y, 14)) { this.since.sheet = 0; return press(this.card.close, 'Zamknij'); }
      if (over(this.card.el, root, x, y)) { this.since.sheet = 0; return { key: 'tabliczka', text: 'CZEKAM' }; }
    }
    for (const b of [this.play, this.up, this.down, ...this.stops.map((s) => s.button)]) if (!b.hidden && !b.disabled && over(b, root, x, y, 12)) return { ...press(b), leap: true };
    // Na najgłębszym poziomie palec nie ma dokąd wejść, a przy kilku miejscach musi wybrać któreś, więc sięga dalej.
    const t = this.nearest(x, y, this.stage.height * (this.level === this.levels.length || (this.level === 1 && this.stops.length) ? 0.14 : 0.06));
    if (!t) return null;
    this.aimed = t;
    const enter = t.level.enter;
    if (enter) return { key: `wejście ${t.text}`, text: 'ZBLIŻ', run: () => this.follow(enter), leap: true };
    return { key: `podpis ${this.tags.indexOf(t)}`, text: 'WYJAŚNIJ', run: () => { if (this.opened !== t) this.choose(t); } };
  }

  private grab(x: number, y: number) {
    const root = this.canvas.getBoundingClientRect();
    return this.card.open && over(this.card.el, root, x, y, 24) ? this.pull.grip() : null;
  }

  // --- pokaz ---

  /** Pokaz tego poziomu: własny albo wspólny. */
  private get show(): Show | undefined { return this.levels[this.level - 1]?.play ?? this.stage.item?.body.show; }
  /** Kroki pokazu dla tego poziomu: na pierwszym wszystkie, głębiej tylko o nim. */
  private steps(): Step[] {
    const l = this.levels[this.level - 1], place = this.stage.item?.place;
    if (l?.play) return l.play.steps;
    return this.show?.steps.filter((s) => (this.level === 1 ? !s.only : s.level === this.level && (!s.place || s.place === place))) ?? [];
  }

  startShow() {
    const steps = this.steps();
    if (!this.ready || !steps.length || this.player.open) return;
    this.closeCard();
    this.origin = { level: this.level, place: this.stage.item.place };
    this.film = this.show!;
    this.pointers.clear();
    this.stage.busy = true;
    this.stage.mirror = 0;
    this.root.dataset.show = '';
    // Dłonie na chwilę się wyłączają: w ruchu łatwo coś trącić i przerwać pokaz.
    this.hands?.rest(true);
    this.player.start(steps, !!this.hands);
  }

  /** Krok pokazu: model ustawia się w opisanym stanie, a kamera staje przed właściwym poziomem. */
  private perform(step: Step) {
    this.makeRoom();
    step.set?.();
    // Kamera rusza tylko wtedy, gdy krok mówi o czymś innym niż poprzedni.
    const place = step.place ?? this.stage.item.place;
    if (this.level !== step.level || !this.staged || this.staged.focus !== step.focus || (step.level > 1 && place !== this.stage.item.place)) this.stage.visit(step.level, step.focus, place);
    this.staged = step;
    this.notes.set(step.tags ?? []);
    this.stale = true;
  }

  /** Unosi model nad słowa pokazu. Góra ich tła jest przezroczysta, więc model może na nią zachodzić. */
  private makeRoom() {
    this.foot = this.player.open && this.stage.width >= 720 ? this.player.el.offsetHeight * 0.84 : 0;
    this.stage.lift = this.foot / this.stage.height / 2;
  }

  private endShow() {
    if (!this.player.open) return;
    const back = this.player.el.contains(document.activeElement);
    this.player.stop();
    this.film?.end();
    this.film = null;
    this.stage.busy = false;
    this.stage.mirror = 1;
    this.staged = null;
    this.notes.set([]);
    this.hands?.rest(false);
    this.makeRoom();
    delete this.root.dataset.show;
    this.stage.visit(this.origin.level, undefined, this.origin.place);
    if (back) this.play.focus({ preventScroll: true });
  }

  /** To, co płynie także przy nieruchomym obrazie: czas tabliczki i pokazu oraz tempo modelu. */
  private pass(dt: number) {
    this.since.point += dt;
    this.since.sheet += dt;
    if (this.since.point > 0.3) this.aimed = null;
    this.card.tick(dt, this.pull.held || this.since.sheet < 0.3);
    this.player.tick(dt, this.stage.flying);
    // Model staje, gdy ktoś na coś wskazuje albo czyta, i rusza dalej z tego samego miejsca.
    const on = this.opened ?? this.hover ?? this.aimed, reading = on ? !on.level.live : this.since.point < 0.3;
    const pace = this.player.open ? this.levels[this.level - 1]?.pace ?? 1 : this.paused || (reading && !this.stage.flying) ? 0 : this.levels[this.level - 1]?.pace ?? 1;
    const s = this.stage;
    s.flow += (pace - s.flow) * (1 - Math.exp(-dt * 9));
    if (Math.abs(s.flow - pace) < 0.01) s.flow = pace;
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

  private shading() {
    const input = el('input'), value = el('output');
    input.type = 'range';
    input.max = '100';
    input.step = '5';
    input.setAttribute('aria-label', 'Przyciemnienie obrazu z kamery');
    this.shade.append(el('span', '', 'Przyciemnienie kamery'), input, value);
    this.shade.hidden = true;
    const show = (dim: number) => {
      value.textContent = dim === 1 ? 'tylko dłonie' : `${Math.round(dim * 100)}%`;
      input.setAttribute('aria-valuetext', dim === 1 ? 'widać tylko dłonie' : `${Math.round(dim * 100)} procent`);
    };
    input.value = String(Math.round(savedDim() * 100));
    show(savedDim());
    input.addEventListener('input', () => {
      const dim = Number(input.value) / 100;
      this.stage.dim = dim;
      show(dim);
      try { localStorage.setItem(DIM_KEY, String(dim)); } catch { /* prywatne okno: wybór działa do zamknięcia strony */ }
    });
  }

  private async startHands() {
    this.hand.disabled = true;
    try {
      const { openHands } = await import('./hands');
      const hands = await openHands(this, this.video, (text) => { this.status.textContent = text; });
      if (this.dead) { hands.stop(); return; }
      this.hands = hands;
      if (this.player.open) hands.rest(true);
      this.status.textContent = '';
      this.hand.textContent = 'Wyłącz kamerę';
      this.help.hidden = this.shade.hidden = false;
      this.root.dataset.hands = '';
      this.measure();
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
    this.help.hidden = this.shade.hidden = true;
    this.since.point = this.since.sheet = 9;
    delete this.root.dataset.hands;
    if (this.dead) return;
    this.measure();
    this.stale = true;
  }

  // --- sterowanie ---

  private listen() {
    const signal = this.stop.signal, c = this.canvas;
    this.down.addEventListener('click', () => this.deeper(), { signal });
    this.up.addEventListener('click', () => this.higher(), { signal });
    this.hold.addEventListener('click', () => this.pause(), { signal });
    this.play.addEventListener('click', () => this.startShow(), { signal });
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
      if (e.key === 'Escape' && this.opened) { this.closeCard(); return; }
      const p = this.player;
      // W lekcji strzałki w górę i w dół przewijają stronę, a model ma jeden poziom.
      if (this.options.embed && !p.open && /Down|Up/.test(e.key)) return;
      const run: Record<string, () => void> = p.open ? {
        ArrowRight: () => p.move(1), ArrowLeft: () => p.move(-1), ' ': () => p.hold(), Escape: () => this.endShow(),
      } : {
        ArrowDown: () => this.deeper(), ArrowUp: () => this.higher(), ' ': () => this.pause(),
        ArrowLeft: () => this.stage.orbit(-0.18, 0, 0), ArrowRight: () => this.stage.orbit(0.18, 0, 0),
        '+': () => this.stage.zoom(0.85), '=': () => this.stage.zoom(0.85), '-': () => this.stage.zoom(1.18),
      };
      const go = run[e.key];
      if (!go || !this.ready) return;
      e.preventDefault();
      if (!e.repeat || (!p.open && !/Down|Up| /.test(e.key))) go();
    }, { signal });
    let press: { x: number; y: number; at: number } | null = null;
    const release = (e: PointerEvent) => { this.pointers.delete(e.pointerId); if (!this.pointers.size) delete c.dataset.held; };
    const spot = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    c.addEventListener('pointerdown', (e) => {
      // Po kliknięciu modelu strzałki sterują nim także wtedy, gdy kursor z niego zjedzie.
      this.root.focus({ preventScroll: true });
      if (this.player.open) return;
      press = this.pointers.size ? null : { ...spot(e), at: e.timeStamp };
      this.pointers.set(e.pointerId, spot(e));
      c.setPointerCapture(e.pointerId);
      c.dataset.held = '';
    }, { signal });
    c.addEventListener('pointermove', (e) => {
      const p = spot(e), was = this.pointers.get(e.pointerId);
      if (!was) {
        // Kursor przy opisanym miejscu: model staje, a kliknięcie otwiera wyjaśnienie.
        if (e.pointerType === 'mouse' && this.ready && !this.player.open) {
          this.hover = this.stage.flying ? null : this.nearest(p.x, p.y, 22, false);
          c.style.cursor = this.hover ? 'pointer' : '';
        }
        return;
      }
      if (press && Math.hypot(p.x - press.x, p.y - press.y) > 7) { press = null; this.hover = null; }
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
    c.addEventListener('pointerup', (e) => {
      if (press && e.timeStamp - press.at < 500 && !this.stage.flying) {
        const t = this.nearest(press.x, press.y, e.pointerType === 'mouse' ? 22 : 34, false);
        // Kliknięcie obok zamyka otwartą tabliczkę.
        if (t) this.choose(t); else this.closeCard();
      }
      press = null;
    }, { signal });
    c.addEventListener('pointerleave', () => { this.hover = null; }, { signal });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) c.addEventListener(type, release, { signal });
    c.addEventListener('webglcontextlost', () => { this.status.textContent = 'Karta graficzna przerwała rysowanie. Odśwież stronę.'; }, { signal });
    // Przewijana strona nie może utknąć na modelu: w lekcji kółko przybliża dopiero, gdy ktoś poruszył nad nim kursorem i zaczyna nowy ruch.
    let meant = !this.options.embed, turned = -1e9, zooming = false, seen = { x: NaN, y: NaN };
    if (this.options.embed) {
      c.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !Number.isNaN(seen.x) && (e.clientX !== seen.x || e.clientY !== seen.y)) meant = true; seen = { x: e.clientX, y: e.clientY }; }, { signal });
      c.addEventListener('pointerleave', () => { meant = false; seen = { x: NaN, y: NaN }; }, { signal });
    }
    c.addEventListener('wheel', (e) => {
      if (this.options.embed) {
        if (e.timeStamp - turned > 260) zooming = meant && !this.player.open;
        turned = e.timeStamp;
        if (!zooming) return;
      }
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
    if (this.player.open) this.player.fit();
    this.stage.resize(Math.max(1, box.clientWidth), Math.max(1, box.clientHeight));
    if (this.player.open) this.makeRoom();
    this.seat = null;
    this.measure();
  }

  // --- pętla ---

  /** Jedna klatka; testy wołają ją wprost, z własnym czasem. */
  frame(dt: number, now = performance.now()) {
    if (this.resized) this.resize();
    this.pass(dt);
    this.time += dt * this.stage.flow;
    this.before?.(now, dt);
    this.stage.render(this.time * 1000, dt);
    this.arrange(dt);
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
    if (this.stage.still && !this.before && !this.stale && !this.resized) { this.pass(ms / 1000); return; }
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
