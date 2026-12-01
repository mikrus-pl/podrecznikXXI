/**
 * Silnik sceny otwarcia: kilkadziesiąt tysięcy cząstek w czystym WebGL (bez three.js – strona startowa
 * ma zostać lekka; pilnuje tego `npm run check:bundle`).
 *
 * Co się dzieje:
 *  - na małej planecie stoją dziecko i robot, między nimi leży otwarta książka;
 *  - z książki wychodzi snop światła i układa się w kolejne rysunki z lekcji (atom, DNA, ułamek…);
 *  - przemiana rysunku w rysunek to wir tych samych cząstek – nic nie znika, wiedza się przebudowuje.
 *
 * Oszczędność: animacja liczy się w shaderze, pętla staje, gdy sceny nie widać (zakładka w tle, przewinięcie),
 * słabszy sprzęt rysuje mniej cząstek i w niższej rozdzielczości, a przy „ogranicz ruch” jest jedna klatka.
 */
import type { Cloud } from "./cloud";
import { HERO_SHAPES, scatterForm, type HeroShape } from "./forms";
import { apply3, ID3, lensShift, lookAt, mul3, mul4, mulberry32, perspective, rotX, rotY, type M3, type V3 } from "./math";
import { loopDefine, PLANET_VERT, planetFrag, POINTS_FRAG, POINTS_VERT } from "./shaders";
import { BEAM, beam, book, dust, DUST_BOX, ground, groundY, kid, robot, WORLD } from "./stage";

export interface StageRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface HeroEngineOptions {
  /** identyfikatory rysunków w kolejności pokazywania (klucze `shapes`, a gdy tam ich nie ma – `HERO_SHAPES`) */
  figures: string[];
  /**
   * Kształty przyniesione z zewnątrz. Sceny lekcji trzymają swoje kształty u siebie (`scenes/<przedmiot>/`),
   * dzięki czemu nie trafiają do paczki ładowanej na stronie głównej.
   */
  shapes?: Record<string, HeroShape>;
  /** czas przemiany rysunku w rysunek (s); domyślnie spokojne 2,6 s, w krótkich pokazach bywa krótszy */
  morphSeconds?: number;
  /**
   * Tryb `figure`: połowa szerokości i wysokości, które muszą zmieścić się w polu (domyślnie 1,66 × 1,66 – kształt
   * mniej więcej kulisty). Płaskim, szerokim kształtom (fala) warto podać węższy kadr, żeby wypełniły pole.
   */
  frame?: { halfW: number; halfH: number };
  reducedMotion: boolean;
  /** `settled` = rysunek już ułożony; false = właśnie zaczął się układać. */
  onForm(index: number, settled: boolean): void;
  onFail(): void;
  /** element, za który „łapie się” rysunek, żeby go obrócić (pole sceny) */
  dragTarget: HTMLElement;
  /**
   * `world` (domyślnie) – cała scena otwarcia: planeta, postaci, książka, snop światła.
   * `figure` – sam rysunek z cząstek na przezroczystym tle (ilustracja w lekcji); kolejne rysunki wybiera `goTo`.
   */
  mode?: "world" | "figure";
  /**
   * Film w pętli: okres (s), po którym scena ma wrócić dokładnie do tego samego stanu. Drżenie i migotanie cząstek,
   * wędrujące impulsy, kręgi na gruncie i dryf pyłu dopasowują wtedy tempo tak, żeby w okresie zmieściła się ich
   * całkowita liczba (makra w `shaders.ts`). Resztę – przemiany, gesty, kamerę i obrót rysunków (`rot`) – musi
   * powtarzać co okres ten, kto steruje sceną (`HeroFilm.tsx`).
   */
  loopSeconds?: number;
  /**
   * Jakość narzucona z zewnątrz (1 = pełna liczba cząstek), zamiast dobieranej do okna i sprzętu. Potrzebna filmowi:
   * jego kadr bywa mały w pikselach CSS, a gęsty w pikselach ekranu – silnik wziąłby go za telefon i narysował połowę.
   */
  quality?: number;
}

const FOV = (28 * Math.PI) / 180;
const TAN = Math.tan(FOV / 2);
/** Górna granica kadru (nad rysunkiem) i połowa szerokości, którą scena musi zmieścić. */
const VIEW_TOP = 4.02;
const VIEW_HALF_W = 1.8;
const HOLD = 6.4;
const MORPH = 2.6;
const INTRO = 3.4;

const COUNTS = { form: 30000, kid: 11000, robot: 9000, book: 3400, beam: 1500, ground: 6500, dust: 7000 };
/** Kadr samego rysunku (tryb `figure`): połowa wysokości i szerokości, które muszą się zmieścić. */
const FIGURE_HALF = 1.66;

function seedOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}
const MAX_COUNT = COUNTS.form;

/** Postaci, które reagują na kliknięcie. */
export type Who = "kid" | "robot";
const SEEDS: Record<Who, number> = { kid: 21, robot: 22 };
/** Czas trwania gestu po kliknięciu (s). */
const GESTURE: Record<Who, number> = { kid: 1.05, robot: 1.15 };

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Gest w chwili t: `lift` – uniesienie nad grunt, `sy` – rozciągnięcie w pionie (objętość zostaje, więc w poziomie
 * postać robi się odpowiednio węższa albo szersza), `pose` – ile pozy „gest” (0…1), `spin` – obrót wokół własnej osi,
 * `glow` – rozbłysk.
 */
interface Gesture {
  lift: number;
  sy: number;
  pose: number;
  spin: number;
  glow: number;
}

/** Dziecko: przysiad, podskok z rękami w górze, lądowanie z ugięciem. */
function kidGesture(t: number): Gesture {
  const crouch = 0.11;
  const air = 0.56;
  if (t < crouch) return { lift: 0, sy: 1 - 0.14 * Math.sin((Math.PI / 2) * (t / crouch)), pose: 0, spin: 0, glow: 0 };
  const tau = (t - crouch) / air;
  if (tau < 1) {
    const stretch = 1 + 0.08 * (2 * tau - 1) ** 2;
    return {
      lift: 0.3 * 4 * tau * (1 - tau),
      sy: 0.86 + (stretch - 0.86) * smooth(0, 0.16, tau),
      pose: smooth(0, 0.3, tau) * (1 - smooth(0.7, 1, tau)),
      spin: 0,
      glow: Math.sin(Math.PI * tau),
    };
  }
  const s = t - crouch - air;
  const squash = 1 - 0.16 * Math.exp(-9 * s) * Math.cos(22 * s);
  return { lift: 0, sy: 1.08 + (squash - 1.08) * smooth(0, 0.05, s), pose: 0, spin: 0, glow: 0 };
}

/** Robot: piruet z małym podskokiem, ręka wysoko w górę, lampki rozbłyskują. */
function robotGesture(t: number): Gesture {
  const x = Math.min(1, Math.max(0, (t - 0.06) / 0.95));
  const ease = x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const up = Math.sin(Math.PI * x);
  return { lift: 0.1 * up, sy: 1 + 0.04 * up, pose: smooth(0, 0.28, x) * (1 - smooth(0.72, 1, x)), spin: Math.PI * 2 * ease, glow: up };
}

interface Layer {
  buf: WebGLBuffer;
  count: number;
}

/** Płótna, którym odłożyliśmy zwolnienie kontekstu (odświeżanie modułów w trybie deweloperskim używa tego samego płótna). */
const pendingLoss = new WeakMap<HTMLCanvasElement, number>();

export class HeroEngine {
  private gl: WebGLRenderingContext;
  private points: WebGLProgram;
  private planet: WebGLProgram;
  private pu: Record<string, WebGLUniformLocation | null> = {};
  private lu: Record<string, WebGLUniformLocation | null> = {};
  private quad: WebGLBuffer;
  private seed: WebGLBuffer;
  private formLayers = new Map<number, Layer>();
  private scatter: Layer;
  private stageLayers: Partial<Record<"kid" | "robot" | "book" | "beam" | "ground", Layer>> & { dust: Layer };
  private forms: HeroShape[];
  private world: boolean;
  /** pozy „gest” postaci – budowane dopiero wtedy, gdy są potrzebne */
  private poses: Partial<Record<Who, Layer>> = {};
  /** czas od kliknięcia postaci (s); −1 = postać stoi spokojnie */
  private act: Record<Who, number> = { kid: -1, robot: -1 };
  /** prostokąty postaci na płótnie (piksele CSS) – do rozpoznawania kliknięć */
  private hit: Record<Who, [number, number, number, number]> | null = null;
  private down: { x: number; y: number; t: number; who: Who | null } | null = null;
  private over: Who | null = null;

  private raf = 0;
  private visible = false;
  private playing = true;
  private destroyed = false;
  private last = 0;
  private t = 0;
  private introT = 0;
  private from = -1;
  private to = 0;
  private morph = 0;
  private morphing = true;
  private hold = HOLD;
  private pending: number | null = null;
  private flash = 0;
  private idle = 0;

  private cssW = 1;
  private cssH = 1;
  private dpr = 1;
  private stage: StageRect | null = null;
  private floor = 1.02;
  private quality: number;
  /** jakość z chwili startu – tyle cząstek faktycznie zbudowano (słabszy sprzęt nie liczy tych, których nie narysuje) */
  private built: number;
  private dprCap: number;
  private slow = 0;
  private frames = 0;
  private ema = 16;

  private ptrX = 0;
  private ptrY = 0;
  private camX = 0;
  private camY = 0;
  private dragYaw = 0;
  private dragPitch = 0;
  private dragVel = 0;
  private dragging = false;
  /** obrót całej sceny wokół osi planety, pochylenie i oddalenie kamery – ustawiane z zewnątrz (film) */
  private orbitYaw = 0;
  private orbitPitch = 0;
  private orbitZoom = 1;

  constructor(
    private canvas: HTMLCanvasElement,
    private opts: HeroEngineOptions,
  ) {
    this.world = opts.mode !== "figure";
    this.forms = opts.figures.map((id) => {
      const shape = opts.shapes?.[id] ?? HERO_SHAPES[id];
      if (!shape) throw new Error(`Nieznany rysunek sceny: ${id}`);
      return shape;
    });
    const wait = pendingLoss.get(canvas);
    if (wait !== undefined) {
      window.clearTimeout(wait);
      pendingLoss.delete(canvas);
    }
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true });
    if (!gl || gl.isContextLost()) throw new Error("WebGL niedostępny");
    this.gl = gl;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
    this.quality = opts.quality ?? (coarse || small ? 0.5 : weak ? 0.65 : 1);
    this.built = this.quality;
    const count = (k: keyof typeof COUNTS) => this.count(k);
    this.dprCap = this.quality < 1 ? 1.75 : 2;

    const loop = opts.loopSeconds ? loopDefine(opts.loopSeconds) : "";
    this.points = this.program(loop + POINTS_VERT, POINTS_FRAG, ["aA", "aB", "aMA", "aMB", "aSeed"]);
    this.planet = this.program(PLANET_VERT, loop + planetFrag(Boolean(gl.getExtension("OES_standard_derivatives"))), ["aP"]);
    for (const n of [
      "uViewProj", "uRotA", "uRotB", "uOrigin", "uScale", "uMorph", "uSpread", "uChaos", "uIntro", "uTime", "uPx", "uFocus", "uAperture",
      "uGain", "uSize", "uMinPx", "uPulse", "uFlash", "uCam", "uPlanet", "uLight", "uKey", "uFalloff", "uAmbient", "uSolid", "uWrapMin", "uWrapSize", "uDrift",
    ])
      this.pu[n] = gl.getUniformLocation(this.points, n);
    for (const n of ["uCam", "uFwd", "uRight", "uUp", "uTan", "uShift", "uPlanet", "uLight", "uBeam", "uBeamGain", "uPxAngle", "uHalo", "uFade", "uTime", "uShadow"])
      this.lu[n] = gl.getUniformLocation(this.planet, n);

    this.quad = this.buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    const rs = mulberry32(7);
    const seeds = new Float32Array(MAX_COUNT * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = rs();
    this.seed = this.buffer(seeds);

    const up = (c: Cloud): Layer => ({ buf: this.buffer(c.data), count: c.count });
    this.scatter = up(scatterForm(count("form"), mulberry32(11)));
    this.stageLayers = this.world
      ? {
          kid: up(kid(count("kid"), mulberry32(SEEDS.kid))),
          robot: up(robot(count("robot"), mulberry32(SEEDS.robot))),
          book: up(book(count("book"), mulberry32(23))),
          beam: up(beam(count("beam"), mulberry32(24))),
          ground: up(ground(count("ground"), mulberry32(25))),
          dust: up(dust(count("dust"), mulberry32(26))),
        }
      : { dust: up(dust(Math.round(count("dust") * 0.5), mulberry32(26))) };
    this.formLayer(0);

    if (opts.reducedMotion) {
      // bez ruchu: od razu gotowy pierwszy rysunek, jedna klatka
      this.introT = 1;
      this.from = 0;
      this.morphing = false;
      this.playing = false;
      this.t = 9.3;
      opts.onForm(0, true);
    } else opts.onForm(0, false);

    canvas.addEventListener("webglcontextlost", this.onLost);
    opts.dragTarget.addEventListener("pointerdown", this.onDown);
    window.addEventListener("pointermove", this.onMove, { passive: true });
    window.addEventListener("pointerup", this.onUp, { passive: true });
    window.addEventListener("pointercancel", this.onUp, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  /* ───────────────────────── sterowanie z zewnątrz ───────────────────────── */

  /**
   * Rozmiar płótna (piksele CSS), miejsce sceny w jego obrębie i `floor` – ile gruntu (w jednostkach świata)
   * ma być widać pod stopami postaci przy dolnej krawędzi pola sceny.
   */
  resize(cssW: number, cssH: number, stage: StageRect, floor = 1.02) {
    this.cssW = Math.max(1, cssW);
    this.cssH = Math.max(1, cssH);
    this.stage = stage;
    this.floor = floor;
    this.applySize();
    this.render();
  }

  setVisible(v: boolean) {
    this.visible = v;
    this.kick();
  }

  /** Pauza zamraża całą scenę (animacja trwa dłużej niż 5 s, więc musi dać się zatrzymać). */
  setPlaying(p: boolean) {
    if (this.opts.reducedMotion) return;
    this.playing = p;
    this.kick();
  }

  goTo(index: number) {
    if (index === this.to && (this.morphing || this.from === this.to)) return;
    if (!this.playing) {
      // zatrzymana lub bez ruchu: podmieniamy rysunek od razu
      this.formLayer(index);
      this.from = this.to = index;
      this.morphing = false;
      this.morph = 0;
      this.opts.onForm(index, true);
      this.render();
      return;
    }
    if (this.morphing) this.pending = index;
    else this.startMorph(index);
  }

  /**
   * Kliknięcie postaci: dziecko podskakuje z rękami w górze, robot robi piruet. Gest trwa około sekundy,
   * więc gra także wtedy, gdy scena jest zatrzymana; przy „ogranicz ruch” nie dzieje się nic.
   */
  poke(who: Who) {
    if (!this.world || this.opts.reducedMotion || this.destroyed || this.introT < 1 || this.act[who] >= 0) return;
    this.poseLayer(who);
    this.act[who] = 0;
    this.kick();
  }

  /**
   * Obrót całej sceny wokół osi planety (rad), dodatkowe pochylenie kamery (rad) i jej oddalenie (1 = zwykły kadr).
   * Kamera okrąża scenę, a pył w tle zostaje na miejscu – na ekranie obraca się więc sama planeta z postaciami,
   * książką i rysunkiem. Światło kierunkowe idzie za kamerą, żeby rysunek nie gasł oglądany od tyłu.
   * Nowe ustawienie widać od następnej klatki.
   */
  setOrbit(yaw: number, pitch = 0, zoom = 1) {
    this.orbitYaw = yaw;
    this.orbitPitch = pitch;
    this.orbitZoom = zoom;
  }

  /**
   * Jedna klatka o zadanym kroku czasu – do nagrań klatka po klatce. Własna pętla silnika ma wtedy stać
   * (`setVisible(false)`), a czas przesuwa ten, kto nagrywa: wynik nie zależy od szybkości sprzętu.
   * Z `draw = false` scena tylko liczy stan – tak przewija się czas, którego nikt nie ogląda (rozbieg przed pętlą).
   */
  step(dt: number, draw = true) {
    if (this.destroyed) return;
    this.update(dt);
    if (draw) this.draw();
  }

  /**
   * Rozbłysk po ułożeniu rysunku: 1 w chwili, gdy rysunek się domknął, potem gaśnie do 0.
   * Dla tego, co leży poza płótnem, a ma błysnąć razem ze sceną (adres w filmie).
   */
  get flashLevel() {
    return this.flash;
  }

  /** Czy wejście sceny już się skończyło: postaci, książka i pierwszy rysunek stoją na swoich miejscach. */
  get entered() {
    return this.introT >= 1 && this.from >= 0;
  }

  /** Scena od początku: rozsypane gwiazdy i wejście (pierwszy rysunek z listy). */
  restart() {
    if (this.opts.reducedMotion || this.destroyed) return;
    window.clearTimeout(this.idle);
    this.t = 0;
    this.introT = 0;
    this.from = -1;
    this.to = 0;
    this.morph = 0;
    this.morphing = true;
    this.hold = HOLD;
    this.pending = null;
    this.flash = 0;
    this.act = { kid: -1, robot: -1 };
    this.dragYaw = 0;
    this.dragPitch = 0;
    this.dragVel = 0;
    this.opts.onForm(0, false);
    this.kick();
  }

  /**
   * Pomiar kosztu klatki (narzędzie do strojenia, w konsoli: `__hero.bench()`): rysuje `n` klatek pod rząd
   * i czeka na kartę graficzną. Zwraca średni czas klatki w milisekundach.
   */
  bench(n = 60): number {
    const { gl } = this;
    const px = new Uint8Array(4);
    const t0 = performance.now();
    for (let i = 0; i < n; i++) {
      this.update(1 / 60);
      this.draw();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    }
    return (performance.now() - t0) / n;
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    const { canvas, gl } = this;
    canvas.removeEventListener("webglcontextlost", this.onLost);
    this.opts.dragTarget.removeEventListener("pointerdown", this.onDown);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerup", this.onUp);
    window.removeEventListener("pointercancel", this.onUp);
    document.removeEventListener("visibilitychange", this.onVisibility);
    for (const l of [this.scatter, ...Object.values(this.stageLayers), ...Object.values(this.poses), ...this.formLayers.values()]) if (l) gl.deleteBuffer(l.buf);
    gl.deleteBuffer(this.quad);
    gl.deleteBuffer(this.seed);
    gl.deleteProgram(this.points);
    gl.deleteProgram(this.planet);
    // kontekst zwalniamy z opóźnieniem: przeglądarka ma limit kontekstów, a to samo płótno może zaraz wrócić
    pendingLoss.set(
      canvas,
      window.setTimeout(() => gl.getExtension("WEBGL_lose_context")?.loseContext(), 1200),
    );
  }

  /* ───────────────────────── zasoby ───────────────────────── */

  private program(vs: string, fs: string, attribs: string[]): WebGLProgram {
    const gl = this.gl;
    const mk = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`Shader: ${gl.getShaderInfoLog(s) ?? ""}`);
      return s;
    };
    const p = gl.createProgram()!;
    const v = mk(gl.VERTEX_SHADER, vs);
    const f = mk(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    attribs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`Program: ${gl.getProgramInfoLog(p) ?? ""}`);
    gl.deleteShader(v);
    gl.deleteShader(f);
    return p;
  }

  private buffer(data: Float32Array): WebGLBuffer {
    const gl = this.gl;
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  }

  private count(k: keyof typeof COUNTS) {
    return Math.round(COUNTS[k] * this.built);
  }

  /** Bufor pozy „gest”: to samo ziarno co poza podstawowa, więc cząstka nr k jest w obu tym samym miejscem na ciele. */
  private poseLayer(who: Who): Layer {
    let l = this.poses[who];
    if (!l) {
      const c = (who === "kid" ? kid : robot)(this.count(who), mulberry32(SEEDS[who]), "gest");
      l = { buf: this.buffer(c.data), count: c.count };
      this.poses[who] = l;
    }
    return l;
  }

  /** Bufor rysunku – budowany przy pierwszym użyciu (kolejny przygotowujemy w wolnej chwili). */
  private formLayer(i: number): Layer {
    let l = this.formLayers.get(i);
    if (!l) {
      const shape = this.forms[i]!;
      // rodzina kształtów ma wspólne ziarno: cząstka nr k jest w każdym wariancie tą samą cząstką
      const seed = shape.family ? seedOf(shape.family) : 100 + i;
      const c = shape.build(Math.round(COUNTS.form * this.built), mulberry32(seed));
      l = { buf: this.buffer(c.data), count: c.count };
      this.formLayers.set(i, l);
    }
    return l;
  }

  private applySize() {
    const { canvas, gl } = this;
    let dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    // bardzo duże płótna (monitor 4K) rysujemy w nieco niższej rozdzielczości – cząstki i tak są miękkie
    const maxPixels = 3.4e6;
    if (this.cssW * this.cssH * dpr * dpr > maxPixels) dpr = Math.sqrt(maxPixels / (this.cssW * this.cssH));
    this.dpr = dpr;
    const w = Math.round(this.cssW * dpr);
    const h = Math.round(this.cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
  }

  /* ───────────────────────── pętla ───────────────────────── */

  private get acting() {
    return this.act.kid >= 0 || this.act.robot >= 0;
  }

  private get running() {
    return this.visible && (this.playing || this.acting) && !this.destroyed && !document.hidden;
  }

  private kick() {
    cancelAnimationFrame(this.raf);
    if (this.running) {
      this.last = 0;
      this.raf = requestAnimationFrame(this.tick);
    } else this.render();
  }

  /** Jedna klatka na żądanie (scena zatrzymana, a zmienił się rozmiar albo ustawienie kursora). */
  private render() {
    if (this.destroyed || this.running) return;
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => {
      this.settlePointer(1);
      this.draw();
    });
  }

  private tick = (now: number) => {
    if (!this.running) return;
    // najwyżej ok. 60 klatek na sekundę: na ekranach 120 Hz rysujemy co drugą (mniej pracy, mniej ciepła)
    if (this.last && now - this.last < 13) {
      this.raf = requestAnimationFrame(this.tick);
      return;
    }
    const dt = this.last ? Math.min(0.05, (now - this.last) / 1000) : 0.016;
    if (this.last) this.watch(now - this.last);
    this.last = now;
    // scena zatrzymana, ale trwa gest po kliknięciu: rusza się tylko postać
    if (this.playing) this.update(dt);
    else this.stepActs(dt);
    this.draw();
    this.raf = requestAnimationFrame(this.tick);
  };

  private stepActs(dt: number) {
    for (const who of ["kid", "robot"] as const) {
      if (this.act[who] < 0) continue;
      this.act[who] += dt;
      if (this.act[who] >= GESTURE[who]) this.act[who] = -1;
    }
  }

  /** Gdy klatki trwają za długo, rysujemy mniej cząstek i w niższej rozdzielczości (bez powrotu w górę). */
  private watch(ms: number) {
    if (this.introT < 1 || this.slow >= 3) return;
    this.ema += (ms - this.ema) * 0.05;
    if (++this.frames < 90) return;
    this.frames = 0;
    if (this.ema > 23) {
      this.slow++;
      this.quality = Math.max(0.3, this.quality * 0.72);
      this.dprCap = Math.max(1, this.dprCap - 0.4);
      this.ema = 16;
      this.applySize();
    }
  }

  private update(dt: number) {
    this.t += dt;
    this.stepActs(dt);
    if (this.introT < 1) this.introT = Math.min(1, this.introT + dt / INTRO);
    this.flash *= Math.exp(-dt * 2.6);
    this.settlePointer(1 - Math.exp(-dt * 3.2));

    if (this.morphing) {
      // pierwsza przemiana (z rozsypanych gwiazd) jest częścią wejścia i trwa dłużej
      const dur = this.from < 0 ? INTRO * 0.82 : (this.opts.morphSeconds ?? MORPH);
      this.morph += dt / dur;
      if (this.morph >= 1) {
        this.from = this.to;
        this.morph = 0;
        this.morphing = false;
        this.hold = HOLD;
        this.flash = 1;
        this.opts.onForm(this.to, true);
        if (this.pending !== null && this.pending !== this.to) this.hold = 0.35;
        // następny rysunek budujemy zawczasu, żeby start przemiany nie zacinał
        const next = (this.to + 1) % this.forms.length;
        this.idle = window.setTimeout(() => !this.destroyed && this.formLayer(next), 900);
      }
    } else {
      if (this.world || this.pending !== null) this.hold -= dt;
      if (this.hold <= 0) {
        const next = this.pending ?? (this.to + 1) % this.forms.length;
        this.pending = null;
        if (next !== this.to) this.startMorph(next);
        else this.hold = HOLD;
      }
    }

    if (!this.dragging) {
      this.dragYaw += this.dragVel * dt;
      this.dragVel *= Math.exp(-dt * 2.4);
      this.dragPitch *= Math.exp(-dt * 0.9);
    }
  }

  private startMorph(index: number) {
    window.clearTimeout(this.idle);
    this.formLayer(index);
    this.to = index;
    this.morph = 0;
    this.morphing = true;
    this.opts.onForm(index, false);
  }

  private settlePointer(k: number) {
    this.camX += (this.ptrX - this.camX) * k;
    this.camY += (this.ptrY - this.camY) * k;
  }

  /* ───────────────────────── rysowanie ───────────────────────── */

  private draw() {
    const { gl } = this;
    if (gl.isContextLost()) return;
    const W = this.cssW;
    const H = this.cssH;
    const st = this.stage ?? { x: 0, y: 0, w: W, h: H };

    // kamera: tak daleko, żeby scena zmieściła się w swoim polu; obraz przesunięty „obiektywem” na środek pola
    const world = this.world;
    const ext = world ? VIEW_TOP + this.floor : 2 * (this.opts.frame?.halfH ?? FIGURE_HALF);
    const halfW = world ? VIEW_HALF_W : (this.opts.frame?.halfW ?? FIGURE_HALF);
    const dist = (Math.max((ext * H) / st.h, (2 * halfW * H) / st.w) / (2 * TAN)) * this.orbitZoom;
    const target: V3 = world ? [0, (VIEW_TOP - this.floor) / 2, 0] : [0, 0, 0];
    const pitch = Math.asin((world ? -0.14 : 0.5) / dist) + this.camY * 0.035 + this.orbitPitch;
    const aspect = W / H;
    const shiftX = (st.x + st.w / 2 - W / 2) / (W / 2);
    const shiftY = -(st.y + st.h / 2 - H / 2) / (H / 2);
    const lens = perspective(FOV, aspect, 0.2, 400);
    const view = (yaw: number) => {
      const eye: V3 = [
        target[0] + dist * Math.sin(yaw) * Math.cos(pitch),
        target[1] + dist * Math.sin(pitch),
        target[2] + dist * Math.cos(yaw) * Math.cos(pitch),
      ];
      const cam = lookAt(eye, target, [0, 1, 0]);
      return { eye, cam, viewProj: lensShift(mul4(lens, cam.view), shiftX, shiftY) };
    };
    const sway = -this.camX * 0.075;
    const orbit = this.orbitYaw;
    const { eye, cam, viewProj } = view(sway + orbit);
    // pył zostaje w układzie nieruchomej kamery: gdy scena się obraca, tło stoi
    const still = orbit ? view(sway) : null;

    const hPx = H * this.dpr;
    const uPx = hPx / (2 * TAN);
    const pxPerUnit = H / (2 * TAN) / dist; // piksele CSS na jednostkę świata w płaszczyźnie sceny
    const thin = 1 / Math.sqrt(this.quality);
    const sizeBoost = Math.min(1.45, Math.max(1, Math.sqrt(150 / pxPerUnit)));
    const size = 0.0122 * thin * sizeBoost;
    // bez planety: promień 0 – nic nie zasłania cząstek
    const planet: [number, number, number, number] = world ? [0, -WORLD.planetR, 0, WORLD.planetR] : [0, -1000, 0, 0];
    const F: V3 = world ? WORLD.form : [0, 0, 0];

    // gesty postaci po kliknięciu i prostokąty, w które trzeba trafić
    const kidG = this.act.kid >= 0 ? kidGesture(this.act.kid) : null;
    const robotG = this.act.robot >= 0 ? robotGesture(this.act.robot) : null;
    if (orbit) this.hit = null;
    else if (world) {
      const m = viewProj;
      const toCss = (p: V3): [number, number] => {
        const w = m[3]! * p[0] + m[7]! * p[1] + m[11]! * p[2] + m[15]!;
        return [(((m[0]! * p[0] + m[4]! * p[1] + m[8]! * p[2] + m[12]!) / w) * 0.5 + 0.5) * W, (0.5 - ((m[1]! * p[0] + m[5]! * p[1] + m[9]! * p[2] + m[13]!) / w) * 0.5) * H];
      };
      const rect = (x: number): [number, number, number, number] => {
        const g = groundY(x, 0);
        const [x0, y1] = toCss([x - 0.42, g - 0.05, 0]);
        const [x1, y0] = toCss([x + 0.42, g + 1.04, 0]);
        return [x0, y0, x1, y1];
      };
      this.hit = { kid: rect(WORLD.kidX), robot: rect(WORLD.robotX) };
    }

    const intro = this.introT;
    const ease = (x: number) => x * x * (3 - 2 * x);
    const stageIn = this.opts.reducedMotion ? 1 : Math.min(1, intro / 0.72);
    const planetIn = ease(Math.min(1, intro / 0.5));
    const beamIn = ease(Math.max(0, Math.min(1, (intro - 0.55) / 0.45)));
    const busy = this.morphing ? Math.sin(Math.PI * Math.min(1, this.morph)) : 0;

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    // ── planeta (tylko w scenie otwarcia) ──
    if (world) {
      gl.useProgram(this.planet);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      for (let i = 1; i < 5; i++) gl.disableVertexAttribArray(i);
      gl.enableVertexAttribArray(0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const lu = this.lu;
      gl.uniform3fv(lu.uCam!, eye);
      gl.uniform3fv(lu.uFwd!, cam.fwd);
      gl.uniform3fv(lu.uRight!, cam.right);
      gl.uniform3fv(lu.uUp!, cam.up);
      gl.uniform2f(lu.uTan!, TAN * aspect, TAN);
      gl.uniform2f(lu.uShift!, shiftX, shiftY);
      gl.uniform4fv(lu.uPlanet!, planet);
      gl.uniform4f(lu.uLight!, F[0], F[1], F[2], 0.62 * beamIn * (1 + 0.5 * this.flash + 0.3 * busy));
      gl.uniform4f(lu.uBeam!, BEAM.y0, BEAM.y1, BEAM.r0, BEAM.spread);
      gl.uniform1f(lu.uBeamGain!, beamIn * (0.34 + 0.3 * busy + 0.2 * this.flash));
      gl.uniform1f(lu.uPxAngle!, (2 * TAN) / hPx);
      gl.uniform1f(lu.uHalo!, Math.max(4, pxPerUnit * 0.07) * this.dpr);
      gl.uniform1f(lu.uFade!, planetIn);
      gl.uniform1f(lu.uTime!, this.t);
      // cień pod postacią słabnie, gdy ta odrywa się od gruntu
      const shade = (g: Gesture | null) => 0.24 * stageIn * (1 - 0.6 * Math.min(1, (g?.lift ?? 0) / 0.3));
      gl.uniform3fv(lu.uShadow!, [WORLD.kidX, 0, shade(kidG), WORLD.robotX, 0, shade(robotG), 0, 0, 0.36 * stageIn]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // ── cząstki ──
    gl.useProgram(this.points);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = 0; i < 5; i++) gl.enableVertexAttribArray(i);
    const pu = this.pu;
    gl.uniformMatrix4fv(pu.uViewProj!, false, viewProj);
    gl.uniform3fv(pu.uCam!, eye);
    gl.uniform4fv(pu.uPlanet!, planet);
    gl.uniform1f(pu.uTime!, this.t);
    gl.uniform1f(pu.uPx!, uPx);
    gl.uniform1f(pu.uFocus!, dist);
    gl.uniform1f(pu.uSize!, size);
    gl.uniform1f(pu.uMinPx!, 1.3);
    // światło kierunkowe trzyma się kamery: przy obrocie sceny rysunek jest oświetlony tak samo jak od frontu
    const kc = Math.cos(orbit);
    const ks = Math.sin(orbit);
    gl.uniform3f(pu.uKey!, -0.42 * kc + 0.52 * ks, 0.74, 0.42 * ks + 0.52 * kc);
    gl.uniform3fv(pu.uWrapSize!, DUST_BOX.size);
    gl.uniform3f(pu.uDrift!, 0.05, 0.012, 0.03);

    const layer = (
      a: Layer,
      b: Layer,
      o: {
        rotA?: M3;
        rotB?: M3;
        origin?: V3;
        morph?: number;
        chaos?: number;
        intro?: number;
        gain: number;
        aperture?: number;
        pulse?: number;
        flash?: number;
        light?: number;
        falloff?: number;
        ambient?: number;
        solid?: [number, number];
        wrap?: boolean;
        sizeMul?: number;
        spread?: number;
      },
    ) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, a.buf);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
      gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.buf);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 0);
      gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 32, 16);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.seed);
      gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 16, 0);
      gl.uniformMatrix3fv(pu.uRotA!, false, o.rotA ?? ID3);
      gl.uniformMatrix3fv(pu.uRotB!, false, o.rotB ?? o.rotA ?? ID3);
      gl.uniform3fv(pu.uOrigin!, o.origin ?? [0, 0, 0]);
      gl.uniform1f(pu.uScale!, 1);
      gl.uniform1f(pu.uMorph!, o.morph ?? 0);
      gl.uniform1f(pu.uSpread!, o.spread ?? 0.42);
      gl.uniform1f(pu.uChaos!, o.chaos ?? 0);
      gl.uniform1f(pu.uIntro!, o.intro ?? 1);
      gl.uniform1f(pu.uGain!, o.gain);
      gl.uniform1f(pu.uAperture!, o.aperture ?? 0.045);
      gl.uniform1f(pu.uPulse!, o.pulse ?? 1);
      gl.uniform1f(pu.uFlash!, o.flash ?? 0);
      gl.uniform4f(pu.uLight!, F[0], F[1], F[2], o.light ?? 0);
      gl.uniform1f(pu.uFalloff!, o.falloff ?? 0);
      gl.uniform1f(pu.uAmbient!, o.ambient ?? 0.1);
      gl.uniform2fv(pu.uSolid!, o.solid ?? [0, 0]);
      gl.uniform4f(pu.uWrapMin!, DUST_BOX.min[0], DUST_BOX.min[1], DUST_BOX.min[2], o.wrap ? 1 : 0);
      if (o.sizeMul) gl.uniform1f(pu.uSize!, size * o.sizeMul);
      gl.drawArrays(gl.POINTS, 0, Math.floor((a.count * this.quality) / this.built));
      if (o.sizeMul) gl.uniform1f(pu.uSize!, size);
    };

    const s = this.stageLayers;
    const lit = beamIn * (1 + 0.3 * this.flash);
    if (still) {
      gl.uniformMatrix4fv(pu.uViewProj!, false, still.viewProj);
      gl.uniform3fv(pu.uCam!, still.eye);
    }
    layer(s.dust, s.dust, { gain: world ? 0.5 : 0.32, aperture: 0.2, wrap: true, sizeMul: 1.15 });
    if (still) {
      gl.uniformMatrix4fv(pu.uViewProj!, false, viewProj);
      gl.uniform3fv(pu.uCam!, eye);
    }
    if (s.ground) layer(s.ground, s.ground, { gain: 0.5, light: 2.4 * lit, falloff: 0.55 });
    if (s.beam) layer(s.beam, s.beam, { gain: (0.3 + 0.5 * busy) * beamIn, pulse: 0.5 });
    if (s.book) layer(s.book, s.book, { gain: 0.16 + 0.26 * beamIn, intro: stageIn, sizeMul: 0.8 });
    const figure = { light: 2.2 * (0.3 + 0.7 * lit), falloff: 0.09, ambient: 0.4, intro: stageIn, sizeMul: 0.92, solid: [1, 1] as [number, number] };
    // postać w spoczynku to jedna warstwa; w czasie gestu te same cząstki przechodzą do pozy „gest” i z powrotem,
    // a cała postać jest przesuwana, rozciągana i obracana wokół własnych stóp
    const actor = (who: Who, base: Layer, x: number, g: Gesture | null, gain: number, flash: number) => {
      if (!g) {
        layer(base, base, { ...figure, gain, flash });
        return;
      }
      const sx = 1 / Math.sqrt(g.sy);
      const stretch: M3 = [sx, 0, 0, 0, g.sy, 0, 0, 0, sx];
      const m = g.spin ? mul3(rotY(g.spin), stretch) : stretch;
      const feet: V3 = [x, groundY(x, 0), 0];
      const moved = apply3(m, feet);
      layer(base, this.poseLayer(who), {
        ...figure,
        gain: gain * (1 + 0.22 * g.glow),
        flash: flash + 0.35 * g.glow,
        pulse: 1 + 1.6 * g.glow,
        rotA: m,
        rotB: m,
        origin: [feet[0] - moved[0], feet[1] - moved[1] + g.lift, feet[2] - moved[2]],
        morph: g.pose,
        spread: 0.3,
      });
    };
    // Scena obrócona bokiem: jedna postać staje za drugą. Cząstki tylko dodają światło, więc tylna prześwitywałaby
    // przez przednią (oczy robota na głowie dziecka) – przygaszamy ją tym mocniej, im bardziej jest zasłonięta.
    const turn = sway + orbit;
    const apart = Math.abs(Math.cos(turn)) * (WORLD.robotX - WORLD.kidX);
    const covered = 0.08 + 0.92 * smooth(0.16, 0.62, apart);
    const seen = (x: number) => (x * Math.sin(turn) < 0 ? covered : 1);
    if (s.kid) actor("kid", s.kid, WORLD.kidX, kidG, 0.66 * seen(WORLD.kidX), this.flash * 0.5);
    if (s.robot) actor("robot", s.robot, WORLD.robotX, robotG, 0.44 * seen(WORLD.robotX), 0);

    const drag = mul3(rotX(this.dragPitch), rotY(this.dragYaw));
    const forms = this.forms;
    const a = this.from < 0 ? this.scatter : this.formLayer(this.from);
    const b = this.formLayer(this.to);
    layer(a, b, {
      rotA: this.from < 0 ? ID3 : mul3(drag, forms[this.from]!.rot(this.t)),
      rotB: mul3(drag, forms[this.to]!.rot(this.t)),
      origin: this.from < 0 && !this.morphing ? [0, 0, 0] : F,
      morph: this.morphing ? this.morph : 0,
      // w obrębie jednej rodziny kształtów cząstki przechodzą najkrótszą drogą, bez wiru
      chaos: this.from < 0 ? 0.7 : forms[this.from]!.family && forms[this.from]!.family === forms[this.to]!.family ? 0 : 1,
      gain: world ? 0.6 : 0.68,
      ambient: 0.22,
      solid: [this.from < 0 ? 0 : 1, 1],
      flash: this.flash * (world ? 0.45 : 0.2),
    });
  }

  /* ───────────────────────── zdarzenia ───────────────────────── */

  private onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(this.raf);
    if (!this.destroyed) this.opts.onFail();
  };

  private onVisibility = () => this.kick();

  private lastX = 0;
  private lastY = 0;

  /** Która postać jest pod wskaźnikiem (współrzędne okna). */
  private pick(clientX: number, clientY: number): Who | null {
    if (!this.hit) return null;
    const r = this.canvas.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    for (const who of ["kid", "robot"] as const) {
      const [x0, y0, x1, y1] = this.hit[who];
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return who;
    }
    return null;
  }

  private onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    this.dragging = true;
    this.dragVel = 0;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.down = { x: e.clientX, y: e.clientY, t: performance.now(), who: this.pick(e.clientX, e.clientY) };
  };

  private onMove = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect();
    if (e.pointerType === "mouse" && r.width > 0) {
      this.ptrX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      this.ptrY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    }
    if (this.dragging) {
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.dragYaw += dx * 0.008;
      this.dragPitch = Math.max(-0.9, Math.min(0.9, this.dragPitch + dy * 0.005));
      this.dragVel = Math.max(-5, Math.min(5, dx * 0.4)); // rozpęd po puszczeniu, z ograniczeniem
    }
    // nad postacią kursor zmienia się w „rączkę” – znak, że da się ją kliknąć
    if (this.world && e.pointerType === "mouse" && !this.dragging) {
      const over = this.opts.reducedMotion ? null : this.pick(e.clientX, e.clientY);
      if (over !== this.over) {
        this.over = over;
        this.opts.dragTarget.style.cursor = over ? "pointer" : "";
      }
    }
    if (!this.running && this.visible) this.render();
  };

  private onUp = (e: PointerEvent) => {
    this.dragging = false;
    const d = this.down;
    this.down = null;
    // kliknięcie (a nie przeciągnięcie) w tę samą postać, w którą trafiło naciśnięcie
    if (!d?.who || e.type === "pointercancel") return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 || performance.now() - d.t > 600) return;
    if (this.pick(e.clientX, e.clientY) === d.who) this.poke(d.who);
  };
}

/** Pozycje (w układzie świata) przydatne do rysunku zastępczego i testów kadru. */
export const SCENE_ANCHORS = { form: WORLD.form, book: [0, groundY(0, 0), 0] as V3 };
