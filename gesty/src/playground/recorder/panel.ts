import { drawing } from '../../ui/drawings';
import { distances, LESSONS, mainHand, orientation, Recorder, tipGaps, TURN, turnsOf, type Frame, type Lesson, type Quality, type Take } from './recorder';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const num = (n: number, digits = 2) => n.toFixed(digits).replace('.', ',');
const percent = (n: number) => `${Math.round(n * 100)}%`;

export const FINGER = [
  { name: 'wskazujący', color: '#ffb02e' }, { name: 'środkowy', color: '#6fc3ff' },
  { name: 'serdeczny', color: '#43f0a0' }, { name: 'mały', color: '#ff8fb8' },
];

interface Saved { file: string; gesture: string; seconds: number; quality: Quality }

/** Panel nagrywarki: lista gestów, a pod nią zawsze tylko jeden wybrany. */
export class RecorderPanel {
  readonly recorder = new Recorder();
  private saved: Saved[] = [];
  /** Odtwarzane nagranie: świeże do oceny albo wcześniej zapisane. */
  private playing: Take | null = null;
  private playedFile: string | null = null;
  private position = 0;
  private paused = false;
  private rendered = '';

  constructor() {
    const list = $('rec-list');
    LESSONS.forEach((l, i) => {
      const li = document.createElement('li');
      li.innerHTML = `<button type="button"><span class="no">${i + 1}</span><span class="name">${l.name}</span><span class="count"></span></button>`;
      li.firstElementChild!.addEventListener('click', () => this.select(l));
      list.append(li);
    });
    $('rec-start').addEventListener('click', () => this.record());
    $('rec-cancel').addEventListener('click', () => this.stop());
    $('rec-again').addEventListener('click', () => this.record());
    $('rec-save').addEventListener('click', () => void this.save());
    $('rec-next').addEventListener('click', () => this.next());
    $('rec-close-player').addEventListener('click', () => this.stop());
    $('rec-play').addEventListener('click', () => { this.paused = !this.paused; });
    $<HTMLInputElement>('rec-seek').addEventListener('input', (e) => {
      this.paused = true;
      this.position = Number((e.target as HTMLInputElement).value);
    });
  }

  get lesson() { return this.recorder.lesson; }

  async open() {
    this.select(this.lesson);
    await this.refresh();
  }

  stop() {
    this.recorder.cancel();
    this.playing = this.playedFile = null;
    this.message('');
  }

  private select(l: Lesson) {
    this.stop();
    this.recorder.lesson = l;
    this.rendered = '';
  }

  private record() {
    this.stop();
    this.recorder.start(performance.now());
  }

  private next() {
    this.select(LESSONS[(LESSONS.indexOf(this.lesson) + 1) % LESSONS.length]);
  }

  private message(text: string) { $('rec-message').textContent = text; }

  private async refresh() {
    try {
      const r = await fetch('/__samples');
      if (!r.ok) throw new Error();
      this.saved = await r.json() as Saved[];
      // Pierwsze nagranie butelki powstało, zanim rozdzieliliśmy kierunki; dłoń patrzy w nim w dół.
      for (const s of this.saved) if (s.gesture === 'butelka-pion') s.gesture = 'butelka-gora';
    } catch {
      this.message('Zapis nagrań działa tylko w trybie „npm run dev”.');
    }
    this.rendered = '';
  }

  private async save() {
    const take = this.recorder.take;
    if (!take) return;
    const button = $<HTMLButtonElement>('rec-save');
    button.disabled = true;
    try {
      const r = await fetch('/__samples', { method: 'POST', body: JSON.stringify(take) });
      if (!r.ok) throw new Error();
      this.stop();
      await this.refresh();
      this.message('Zapisane.');
    } catch {
      this.message('Nie udało się zapisać. Nagranie nadal tu jest, spróbuj ponownie.');
    } finally {
      button.disabled = false;
    }
  }

  private async play(file: string) {
    this.stop();
    const r = await fetch(`/__samples/${file}`);
    if (!r.ok) { this.message('Nie mogę otworzyć tego nagrania.'); return; }
    this.playing = await r.json() as Take;
    this.playedFile = file;
    this.position = 0;
    this.paused = false;
  }

  private async remove(file: string) {
    if (this.playedFile === file) this.stop();
    const r = await fetch(`/__samples/${file}`, { method: 'DELETE' });
    await this.refresh();
    this.message(r.ok ? 'Nagranie usunięte.' : 'Nie udało się usunąć nagrania.');
  }

  /** Klatka do narysowania na scenie, gdy odtwarzamy; inaczej null i widać kamerę. */
  frame(dt: number): { frame: Frame; aspect: number } | null {
    const r = this.recorder;
    if (r.state === 'review' && this.playing !== r.take) {
      this.playing = r.take;
      this.position = 0;
      this.paused = false;
    }
    const take = this.playing;
    if (!take?.frames.length) return null;
    const end = take.frames[take.frames.length - 1].t;
    if (!this.paused) this.position = this.position >= end ? 0 : this.position + dt * 1000;
    let best = take.frames[0];
    for (const f of take.frames) { if (f.t > this.position) break; best = f; }
    return { frame: best, aspect: take.aspect };
  }

  render(now: number, live: Frame | null, aspect: number, played: Frame | null) {
    const r = this.recorder;
    const l = this.lesson;
    const mode = r.state === 'review' ? 'review' : this.playing ? 'player' : r.state;
    const key = `${l.id}|${mode}|${this.playedFile}|${this.saved.length}`;
    if (key !== this.rendered) { this.rendered = key; this.layout(mode); }

    const big = $('rec-big');
    big.textContent = r.state === 'countdown' ? String(Math.ceil(r.progress(now))) : '';
    if (r.state === 'recording') $('rec-bar').style.transform = `scaleX(${r.progress(now)})`;
    if (r.state === 'countdown' || r.state === 'recording') $('rec-state').textContent = this.advice(live);
    if (l.turn && r.state === 'recording') this.dial(r.frames);

    const shown = played ?? live;
    const hand = shown ? mainHand(shown) ?? shown.hands[0] : undefined;
    const gaps = hand ? tipGaps(hand.img, played ? this.playing!.aspect : aspect) : null;
    $('rec-gaps').querySelectorAll('b').forEach((b, i) => { b.textContent = gaps ? num(gaps[i]) : '–'; });
    this.matrix(hand?.world);
    if (played) {
      const end = this.playing!.frames[this.playing!.frames.length - 1].t;
      const seek = $<HTMLInputElement>('rec-seek');
      seek.max = String(end);
      seek.value = String(this.position);
      $('rec-play').textContent = this.paused ? 'Odtwórz' : 'Zatrzymaj';
      this.chart(this.playing!);
    }
  }

  private advice(live: Frame | null): string {
    const seen = live?.hands ?? [];
    if (seen.length < this.lesson.hands) return this.lesson.hands === 2 ? 'Pokaż obie dłonie.' : 'Pokaż dłoń.';
    const watched = this.lesson.hands === 2 ? seen : seen.filter((h) => h.id === live!.main);
    if (watched.some((h) => h.img.some(([x, y]) => x < 0 || x > 1 || y < 0 || y > 1))) return 'Dłoń wychodzi poza obraz.';
    if (this.recorder.state === 'countdown') return 'Ułóż gest, zaraz zaczynam.';
    return this.lesson.turn ? 'Nagrywam. Obracaj dłoń, aż zapalą się wszystkie cztery pola.' : 'Nagrywam.';
  }

  private layout(mode: string) {
    const l = this.lesson;
    const taking = mode === 'countdown' || mode === 'recording';
    const playing = mode === 'review' || mode === 'player';
    [...$('rec-list').children].forEach((li, i) => {
      const n = this.saved.filter((s) => s.gesture === LESSONS[i].id).length;
      const b = li.firstElementChild as HTMLButtonElement;
      b.disabled = taking;
      b.setAttribute('aria-current', String(LESSONS[i] === l));
      li.querySelector('.count')!.textContent = n ? `✓ ${n}` : '';
    });
    $('rec-title').textContent = l.name;
    $('rec-en').textContent = l.en;
    $('rec-drawing').innerHTML = drawing(l.drawing);
    $('rec-text').textContent = l.text;
    $('rec-start').hidden = taking || playing;
    $('rec-taking').hidden = !taking;
    // Element SVG nie ma właściwości hidden, tylko atrybut.
    $('rec-dial').toggleAttribute('hidden', !l.turn || mode !== 'recording');
    $('rec-bar').style.transform = 'scaleX(0)';
    $('rec-player').hidden = !playing;
    $('rec-review').hidden = mode !== 'review';
    $('rec-close-player').hidden = mode !== 'player';

    const mine = this.saved.filter((s) => s.gesture === l.id);
    $('rec-next').hidden = mode !== 'idle' || !mine.length;
    const box = $('rec-saved');
    box.hidden = mode !== 'idle' && mode !== 'player';
    box.innerHTML = mine.length ? '<h3>Zapisane nagrania</h3>' : '';
    mine.forEach((s, i) => {
      const row = document.createElement('div');
      row.className = 'saved';
      row.innerHTML = `<span>${i + 1}. ${num(s.seconds, 1)} s, dłoń widoczna ${percent(s.quality.seen)}</span><button type="button">Obejrzyj</button><button type="button">Usuń</button>`;
      const [show, del] = row.querySelectorAll('button');
      show.addEventListener('click', () => void this.play(s.file));
      del.addEventListener('click', () => void this.remove(s.file));
      box.append(row);
    });
    if (mode === 'review') this.verdict(this.recorder.take!.quality);
  }

  /** Mówi, czego brakuje w nagraniu, ale niczego nie blokuje i nie ocenia samego gestu. */
  private verdict(q: Quality) {
    const missing: string[] = [];
    if (q.seen < 0.9 && !this.lesson.merges) missing.push(this.lesson.hands === 2 ? `obie dłonie widać tylko przez ${percent(q.seen)} czasu` : `dłoń widać tylko przez ${percent(q.seen)} czasu`);
    if (q.cut > 0.1) missing.push(`dłoń wychodzi poza obraz przez ${percent(q.cut)} czasu`);
    const turned = q.turns?.filter(Boolean).length ?? 4;
    if (turned < 4) missing.push(`obrót nagrany w ${turned} z 4 kierunków`);
    $('rec-verdict').textContent = missing.length ? `Można lepiej: ${missing.join('; ')}.` : 'Dobre nagranie: dłoń widać przez cały czas.';
    $('rec-verdict').classList.toggle('good', !missing.length);
    $('rec-rate').textContent = `${this.recorder.take!.frames.length} klatek, ${Math.round(q.fps)} na sekundę, 21 punktów w każdej`;
  }

  /** Tarcza obrotu: kropka to obecne ustawienie dłoni, pola zapalają się po osiągnięciu kierunku. */
  private dial(frames: Frame[]) {
    const turns = turnsOf(frames);
    const last = turns[turns.length - 1];
    if (!last) return;
    const reached = [turns.some((o) => o.turn < -TURN), turns.some((o) => o.turn > TURN), turns.some((o) => o.tilt < -TURN), turns.some((o) => o.tilt > TURN)];
    $('rec-dial').querySelectorAll('path').forEach((p, i) => p.classList.toggle('on', reached[i]));
    const at = (v: number) => 60 + Math.max(-48, Math.min(48, (v / TURN) * 26));
    const dot = $('rec-dial').querySelector('circle.dot')!;
    dot.setAttribute('cx', String(at(last.turn)));
    dot.setAttribute('cy', String(at(last.tilt)));
  }

  /** Odległości między wszystkimi parami punktów; przy samym obrocie dłoni obraz nie powinien się zmieniać. */
  private matrix(world?: number[][]) {
    const c = $<HTMLCanvasElement>('rec-matrix');
    const x = c.getContext('2d')!;
    x.clearRect(0, 0, c.width, c.height);
    if (!world) return;
    const s = c.width / 21;
    distances(world).forEach((row, i) => row.forEach((d, j) => {
      const v = Math.max(0, 1 - d / 2);
      x.fillStyle = `rgb(${Math.round(20 + 235 * v)} ${Math.round(18 + 158 * v)} ${Math.round(20 + 26 * v)})`;
      x.fillRect(Math.floor(i * s), Math.floor(j * s), Math.ceil(s), Math.ceil(s));
    }));
    const o = orientation(world);
    $('rec-angle').textContent = `skręt ${Math.round(o.turn)}°, pochylenie ${Math.round(o.tilt)}°`;
  }

  private chart(take: Take) {
    const c = $<HTMLCanvasElement>('rec-chart');
    const x = c.getContext('2d')!;
    const { width: w, height: h } = c;
    const end = take.frames[take.frames.length - 1].t || 1;
    const top = 1.6;
    x.clearRect(0, 0, w, h);
    x.strokeStyle = '#2a2822';
    x.lineWidth = 1;
    for (const v of [0, 0.5, 1, 1.5]) { const y = h - 4 - (v / top) * (h - 8); x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    FINGER.forEach((f, k) => {
      x.strokeStyle = f.color;
      x.lineWidth = k ? 2 : 3;
      x.beginPath();
      let pen = false;
      for (const fr of take.frames) {
        const hand = mainHand(fr);
        // Przerwa w linii to klatki, w których kamera zgubiła dłoń.
        if (!hand) { pen = false; continue; }
        const y = h - 4 - (Math.min(top, tipGaps(hand.img, take.aspect)[k]) / top) * (h - 8);
        const px = (fr.t / end) * w;
        if (pen) x.lineTo(px, y); else x.moveTo(px, y);
        pen = true;
      }
      x.stroke();
    });
    x.fillStyle = '#fff';
    x.fillRect((this.position / end) * w - 1, 0, 2, h);
  }
}
