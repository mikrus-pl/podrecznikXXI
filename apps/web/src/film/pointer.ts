/**
 * Wskaźnik w filmie: kursor (kadr poziomy) albo ślad palca (kadr pionowy). Klika przyciski, przesuwa suwaki
 * i obraca modele w scenach lekcji – zdarzenia trafiają do tych samych elementów, których używa uczeń, więc film
 * pokazuje prawdziwe działanie panelu, a nie jego imitację.
 *
 * Ruchy zapisuje się jako ciąg kroków w generatorze: każde `yield` to jedna klatka filmu. Dzięki temu choreografia
 * czyta się od góry do dołu („podjedź do przycisku, kliknij, poczekaj sekundę…”), a wynik jest co do klatki taki sam
 * przy każdym nagraniu.
 */

/** Ciąg klatek: jedno `yield` = jedna klatka. */
export type Beat = Generator<void, void, void>;

export interface Point {
  x: number;
  y: number;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** łagodny start i łagodne hamowanie */
const ease = (x: number) => {
  const t = clamp01(x);
  return t * t * t * (t * (6 * t - 15) + 10);
};

/** Środek elementu (albo punkt w jego obrębie: 0…1 od lewej i od góry). */
export const pointIn = (el: Element, fx = 0.5, fy = 0.5): Point => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width * fx, y: r.top + r.height * fy };
};

const setInputValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;

/** Szerokość gałki suwaka sceny (`scene.css`) – tyle „nie dojeżdża” ona do końców toru. */
const THUMB = 20;

export class FilmPointer {
  private x = 0;
  private y = 0;
  private shown = 0;
  private pressed = 0;
  /** czas od puszczenia przycisku (s); ujemny = nie ma kręgu po kliknięciu */
  private ring = -1;

  constructor(
    private el: HTMLElement,
    private fps: number,
  ) {
    this.draw();
  }

  private frames(seconds: number) {
    return Math.max(1, Math.round(seconds * this.fps));
  }

  private draw() {
    const s = this.el.style;
    s.transform = `translate(${this.x.toFixed(2)}px, ${this.y.toFixed(2)}px)`;
    s.setProperty("--shown", this.shown.toFixed(3));
    s.setProperty("--press", this.pressed.toFixed(3));
    s.setProperty("--ring", this.ring < 0 ? "0" : clamp01(this.ring / 0.45).toFixed(3));
    s.setProperty("--ring-on", this.ring < 0 ? "0" : "1");
  }

  /** Raz na klatkę, po krokach choreografii: krąg po kliknięciu rozchodzi się sam. */
  frame() {
    if (this.ring >= 0) {
      this.ring += 1 / this.fps;
      if (this.ring > 0.45) this.ring = -1;
    }
    this.draw();
  }

  /** Stan wyjściowy (przed pierwszą klatką filmu). */
  reset() {
    this.shown = 0;
    this.pressed = 0;
    this.ring = -1;
    this.draw();
  }

  *wait(seconds: number): Beat {
    for (let i = this.frames(seconds); i > 0; i--) yield;
  }

  /** Pojawia się w punkcie `at`. */
  *appear(at: Point, seconds = 0.3): Beat {
    this.x = at.x;
    this.y = at.y;
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      this.shown = ease(i / n);
      yield;
    }
  }

  *vanish(seconds = 0.3): Beat {
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      this.shown = 1 - ease(i / n);
      yield;
    }
  }

  /** Płynie do punktu lekkim łukiem. Cel jest liczony co klatkę – element może się w tym czasie przesunąć. */
  *glide(to: () => Point, seconds = 0.6, bend = 0.12): Beat {
    const x0 = this.x;
    const y0 = this.y;
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      const u = ease(i / n);
      const p = to();
      const dx = p.x - x0;
      const dy = p.y - y0;
      const bow = Math.sin(Math.PI * u) * bend;
      this.x = x0 + dx * u - dy * bow;
      this.y = y0 + dy * u + dx * bow;
      yield;
    }
  }

  private *press(seconds = 0.09): Beat {
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      this.pressed = i / n;
      yield;
    }
  }

  private *release(seconds = 0.12): Beat {
    this.ring = 0;
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      this.pressed = 1 - i / n;
      yield;
    }
  }

  /** Kliknięcie elementu, nad którym stoi wskaźnik. */
  *click(target: HTMLElement): Beat {
    yield* this.press();
    target.click();
    yield* this.release();
  }

  /** Podjeżdża do elementu i klika. */
  *goClick(target: HTMLElement, seconds = 0.7, fx = 0.5, fy = 0.5): Beat {
    yield* this.glide(() => pointIn(target, fx, fy), seconds);
    yield* this.wait(0.08);
    yield* this.click(target);
  }

  /** Łapie gałkę suwaka i przeciąga ją do wartości `to`; wartość zmienia się po drodze, skokami suwaka. */
  *slide(input: HTMLInputElement, to: number, seconds = 1.2, approach = 0.6): Beat {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const step = Number(input.step || 1) || 1;
    const from = Number(input.value);
    const at = (v: number): Point => {
      const r = input.getBoundingClientRect();
      return { x: r.left + THUMB / 2 + ((v - min) / (max - min || 1)) * (r.width - THUMB), y: r.top + r.height / 2 };
    };
    yield* this.glide(() => at(from), approach);
    yield* this.wait(0.08);
    yield* this.press();
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      const v = from + (to - from) * ease(i / n);
      const p = at(v);
      this.x = p.x;
      this.y = p.y;
      const snapped = Math.min(max, Math.max(min, min + Math.round((v - min) / step) * step));
      if (snapped !== Number(input.value)) {
        setInputValue.call(input, String(snapped));
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      yield;
    }
    yield* this.release();
  }

  /**
   * Przeciągnięcie po płótnie sceny 3D (obrót modelu): od punktu `from` (0…1 w obrębie płótna) o `by` pikseli.
   * Zdarzenia nie „bąbelkują” – dostaje je tylko sterowanie kamerą tej sceny (naciśnięcie na płótnie, ruch
   * i puszczenie na dokumencie, tak jak ich nasłuchuje), a scena otwarcia w tle nic o nich nie wie.
   */
  *drag(surface: HTMLElement, from: [number, number], by: [number, number], seconds = 1.2, approach = 0.6): Beat {
    const start = () => pointIn(surface, from[0], from[1]);
    yield* this.glide(start, approach);
    yield* this.wait(0.08);
    yield* this.press();
    const s = start();
    const fire = (target: EventTarget, type: string, p: Point, buttons: number) =>
      target.dispatchEvent(
        new PointerEvent(type, {
          bubbles: false,
          cancelable: true,
          clientX: p.x,
          clientY: p.y,
          pointerId: 1,
          pointerType: "mouse",
          isPrimary: true,
          button: type === "pointermove" ? -1 : 0,
          buttons,
        }),
      );
    fire(surface, "pointerdown", s, 1);
    const n = this.frames(seconds);
    for (let i = 1; i <= n; i++) {
      const u = ease(i / n);
      this.x = s.x + by[0] * u;
      this.y = s.y + by[1] * u;
      fire(surface.ownerDocument, "pointermove", { x: this.x, y: this.y }, 1);
      yield;
    }
    fire(surface.ownerDocument, "pointerup", { x: this.x, y: this.y }, 0);
    yield* this.release();
  }
}
