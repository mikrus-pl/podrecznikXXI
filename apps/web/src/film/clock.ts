/**
 * Zegar filmu.
 *
 * Film nagrywamy klatka po klatce: strona liczy klatkę, skrypt robi jej zrzut i dopiero wtedy prosi o następną.
 * Sceny lekcji mają jednak własne zegary – `requestAnimationFrame`, `performance.now()`, `setTimeout`, przejścia
 * i animacje CSS – i bez pomocy biegłyby w czasie rzeczywistym, czyli w nagraniu skakałyby albo stały.
 *
 * `installFilmClock()` podmienia te zegary na czas filmu. Od tej chwili czas stoi, a rusza się wyłącznie przez
 * `tick(dt)`: budzi zaległe timery, wywołuje jedną klatkę animacji i przesuwa animacje CSS o `dt`. Sceny nie wiedzą,
 * że są nagrywane – to ten sam kod co w lekcji.
 *
 * Czego zegar nie rusza: React i biblioteki, które zapamiętały `setTimeout` przy starcie strony, działają po
 * staremu (to tylko porządkowanie pracy, nie animacja). Timery krótsze niż klatka („zrób to zaraz”) też idą do
 * prawdziwego zegara – zdążą przed zrzutem.
 */

export interface FilmClock {
  /** czas filmu w milisekundach – to samo, co `performance.now()` na stronie */
  now(): number;
  /** przesuwa czas filmu o `dt` sekund: timery, jedna klatka animacji, animacje CSS */
  tick(dt: number): void;
  /**
   * Zatrzymuje animacje CSS, które właśnie się zaczęły (na ich początku). Wołane po tym, jak React naniesie zmiany
   * z bieżącej klatki, a przed zrzutem – inaczej nowe przejście biegłoby w czasie rzeczywistym aż do następnej klatki.
   */
  holdNewAnimations(): void;
  /** czeka, aż React naniesie zmiany z bieżącej klatki (kilka obiegów kolejki zadań przeglądarki) */
  settle(): Promise<void>;
  /** czeka, aż policzona klatka trafi na ekran (dwie prawdziwe klatki przeglądarki) */
  painted(): Promise<void>;
  /** czeka `ms` prawdziwych milisekund – czas filmu przy tym stoi */
  pause(ms: number): Promise<void>;
  /** prawdziwy `requestAnimationFrame` – do pętli podglądu na żywo */
  realFrame(cb: FrameRequestCallback): number;
  cancelRealFrame(id: number): void;
  /** przywraca zegary przeglądarki */
  uninstall(): void;
}

interface Timer {
  at: number;
  seq: number;
  every: number | null;
  run(): void;
}

/** Timery krótsze niż to (ms) zostają przy prawdziwym zegarze. */
const SOON = 8;
/** Identyfikatory timerów filmu zaczynają się wysoko, żeby nie pomylić ich z prawdziwymi. */
const FIRST_ID = 1_000_000_000;

let installed: FilmClock | null = null;

export function installFilmClock(): FilmClock {
  if (installed) return installed;
  const w = window;
  const real = {
    raf: w.requestAnimationFrame.bind(w),
    caf: w.cancelAnimationFrame.bind(w),
    setTimeout: w.setTimeout.bind(w),
    clearTimeout: w.clearTimeout.bind(w),
    setInterval: w.setInterval.bind(w),
    clearInterval: w.clearInterval.bind(w),
  };
  const hadOwnNow = Object.prototype.hasOwnProperty.call(performance, "now");
  const ownNow = performance.now;

  let time = performance.now();
  let nextId = FIRST_ID;
  const frames = new Map<number, FrameRequestCallback>();
  const timers = new Map<number, Timer>();
  /** animacje CSS, które prowadzi zegar filmu: ile czasu (ms) już w nich minęło */
  const held = new Map<Animation, number>();

  const report = (e: unknown) => real.setTimeout(() => { throw e; }, 0);

  w.requestAnimationFrame = (cb) => {
    const id = nextId++;
    frames.set(id, cb);
    return id;
  };
  w.cancelAnimationFrame = (id) => {
    if (!frames.delete(id)) real.caf(id);
  };
  performance.now = () => time;

  const timer = (every: boolean) =>
    function (fn: TimerHandler, delay?: number, ...args: unknown[]): number {
      const ms = Number(delay) || 0;
      if (typeof fn !== "function" || ms < SOON) return (every ? real.setInterval : real.setTimeout)(fn, delay, ...args);
      const id = nextId++;
      timers.set(id, { at: time + ms, seq: id, every: every ? ms : null, run: () => (fn as (...a: unknown[]) => void)(...args) });
      return id;
    };
  const clear = (fallback: (id?: number) => void) => (id?: number) => {
    if (id === undefined || !timers.delete(id)) fallback(id);
  };
  w.setTimeout = timer(false) as typeof w.setTimeout;
  w.setInterval = timer(true) as typeof w.setInterval;
  w.clearTimeout = clear(real.clearTimeout) as typeof w.clearTimeout;
  w.clearInterval = clear(real.clearInterval) as typeof w.clearInterval;

  /** koniec animacji (ms) albo Infinity, gdy powtarza się bez końca */
  const endOf = (a: Animation) => {
    const end = a.effect?.getComputedTiming().endTime;
    return typeof end === "number" ? end : Infinity;
  };

  const holdNewAnimations = () => {
    for (const a of document.getAnimations()) {
      if (held.has(a)) continue;
      try {
        a.pause();
        a.currentTime = 0;
        held.set(a, 0);
      } catch {
        /* animacja zniknęła, zanim ją złapaliśmy */
      }
    }
  };

  const stepAnimations = (ms: number) => {
    const alive = new Set(document.getAnimations());
    for (const [a, at] of held) {
      if (!alive.has(a)) {
        held.delete(a);
        continue;
      }
      const next = at + ms;
      try {
        if (next >= endOf(a)) {
          a.finish();
          held.delete(a);
        } else {
          a.currentTime = next;
          held.set(a, next);
        }
      } catch {
        held.delete(a);
      }
    }
    // animacje, które zaczęły się poza naszą kontrolą (np. w trakcie wczytywania): od teraz prowadzi je film
    for (const a of alive) {
      if (held.has(a)) continue;
      try {
        const at = Number(a.currentTime) || 0;
        a.pause();
        a.currentTime = at;
        held.set(a, at);
      } catch {
        /* jw. */
      }
    }
  };

  const tick = (dt: number) => {
    const target = time + dt * 1000;
    // timery, których pora przypada do końca tej klatki – po kolei, każdy „o swojej godzinie”
    for (let guard = 0; guard < 10_000; guard++) {
      let id = -1;
      let due: Timer | null = null;
      for (const [k, t] of timers) if (t.at <= target && (!due || t.at < due.at || (t.at === due.at && t.seq < due.seq))) [id, due] = [k, t];
      if (!due) break;
      time = Math.max(time, due.at);
      if (due.every === null) timers.delete(id);
      else due.at += due.every;
      try {
        due.run();
      } catch (e) {
        report(e);
      }
    }
    time = target;
    stepAnimations(dt * 1000);
    // jedna klatka animacji: to, co zamówiono do tej pory; zamówienia złożone w trakcie czekają na następną
    const batch = [...frames.values()];
    frames.clear();
    for (const cb of batch) {
      try {
        cb(time);
      } catch (e) {
        report(e);
      }
    }
  };

  // React porządkuje pracę przez MessageChannel: nasza wiadomość, wysłana później, przyjdzie po jego zadaniu
  const channel = new MessageChannel();
  const waiting: (() => void)[] = [];
  channel.port1.onmessage = () => waiting.shift()?.();
  const turn = () =>
    new Promise<void>((done) => {
      waiting.push(done);
      channel.port2.postMessage(0);
    });
  const settle = async () => {
    for (let i = 0; i < 3; i++) {
      await turn();
      await new Promise<void>((done) => real.setTimeout(done, 0));
    }
  };

  const clock: FilmClock = {
    now: () => time,
    tick,
    holdNewAnimations,
    settle,
    painted: () => new Promise((done) => real.raf(() => real.raf(() => done()))),
    pause: (ms) => new Promise((done) => real.setTimeout(done, ms)),
    realFrame: (cb) => real.raf(cb),
    cancelRealFrame: (id) => real.caf(id),
    uninstall() {
      if (installed !== clock) return;
      installed = null;
      w.requestAnimationFrame = real.raf;
      w.cancelAnimationFrame = real.caf;
      w.setTimeout = real.setTimeout as typeof w.setTimeout;
      w.setInterval = real.setInterval as typeof w.setInterval;
      w.clearTimeout = real.clearTimeout as typeof w.clearTimeout;
      w.clearInterval = real.clearInterval as typeof w.clearInterval;
      if (hadOwnNow) performance.now = ownNow;
      else delete (performance as { now?: unknown }).now;
      channel.port1.close();
      // to, co czekało na czas filmu, oddajemy przeglądarce: animacje ruszają, klatki i timery wracają do kolejki
      for (const a of held.keys()) {
        try {
          a.play();
        } catch {
          /* już jej nie ma */
        }
      }
      held.clear();
      for (const cb of frames.values()) real.raf(cb);
      frames.clear();
      for (const t of timers.values()) real.setTimeout(t.run, Math.max(0, t.at - time));
      timers.clear();
    },
  };
  installed = clock;
  return clock;
}
