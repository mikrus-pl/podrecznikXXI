import { useEffect, useRef, useState } from "react";
import { CosmicBackground } from "../components/CosmicBackground";
import type { HeroEngine, HeroEngineOptions, Who } from "./engine";
import { HERO_SHAPES, type HeroShape } from "./forms";
import "./HeroFilm.css";

/**
 * Adres pokazywany na dole kadru, w trzech częściach: przedrostek jest przygaszony, nazwa biała, a końcówka
 * w limonce – tak jak „Podręcznik” i „XXI” w znaku marki.
 */
const ADDRESS = { prefix: "www.", name: "podrecznik", ending: ".online" };

/**
 * Przebieg filmu, czasy w sekundach. Scena układa się z gwiazd jak na stronie głównej, potem cała planeta robi
 * jeden obrót, a nad książką zmieniają się rysunki. Na koniec scena stoi przodem do widza, dziecko podskakuje,
 * a robot robi piruet.
 */
export const FILM = {
  seconds: 15,
  fps: 60,
  /**
   * Ile sekund wejścia sceny mija przed pierwszą klatką. Na stronie scena wyłania się z ciemności ponad sekundę;
   * film zaczyna się, gdy coś już widać – pierwsza sekunda decyduje, czy ktoś obejrzy resztę.
   */
  lead: 0.9,
  /**
   * Rysunki nad książką, po kolei (identyfikatory z `forms.ts`) – po jednym z każdego przedmiotu: chemia, biologia,
   * fizyka, matematyka. Wszystkie są zwarte, więc mieszczą się w kadrze także wtedy, gdy planeta jest obrócona bokiem
   * (długa fala w pionowym kadrze by się nie zmieściła). Do prób: `/film?rysunki=dna,neuron,atom`.
   */
  figures: ["atom", "dna", "magnes", "ostroslup"],
  /** początek przemiany w kolejny rysunek i czas jej trwania (na stronie 2,6 s; w filmie krócej, żeby rysunek zdążył postać) */
  morphAt: [3.2, 6.5, 9.8],
  morphSeconds: 2,
  /** obrót planety: od kiedy do kiedy i ile obrotów (minus = powierzchnia przesuwa się przed widzem w prawo) */
  turn: { from: 1.4, to: 11.8, turns: -1 },
  gestures: [
    { at: 12.1, who: "kid" },
    { at: 12.5, who: "robot" },
  ] as { at: number; who: Who }[],
};

/**
 * Wersja zapętlona (`/film?petla`): film bez początku i końca, do odtwarzania w kółko. Już pierwsza klatka pokazuje
 * gotową scenę – postaci, książkę i pierwszy rysunek – a ostatnia przechodzi w pierwszą bez skoku.
 *
 * Żeby tak było, po `seconds` sekundach wszystko musi wrócić dokładnie do tego samego stanu: planeta robi cały
 * obrót, ostatnia przemiana wraca do pierwszego rysunku, każdy rysunek ma własny zegar (`loopPlayer`), a silnik
 * dopasowuje do długości pętli tempo drgań, impulsów i pyłu (`loopSeconds`). Zdarzenia są przypisane do numerów
 * klatek, więc każdy obieg jest taki sam co do klatki.
 */
export const LOOP = {
  seconds: 16,
  fps: 60,
  figures: FILM.figures,
  morphSeconds: 2,
  /** początek pierwszej przemiany – po gestach postaci; kolejne są rozłożone równo aż do ostatniej */
  firstMorphAt: 2,
  /** ostatnia przemiana wraca do pierwszego rysunku; tyle sekund przed końcem pętli rysunek już stoi */
  settledBeforeEnd: 0.6,
  /** obroty planety na pętlę – liczba całkowita, inaczej koniec nie trafi w początek (minus jak w filmie) */
  turns: -1,
  /** o ile obrót zwalnia, gdy scena stoi przodem do widza, i przyspiesza, gdy stoi tyłem (0 = stałe tempo) */
  linger: 0.4,
  /** zaraz po starcie, gdy scena stoi przodem: dziecko podskakuje, robot robi piruet */
  gestures: [
    { at: 0.25, who: "kid" },
    { at: 0.65, who: "robot" },
  ] as { at: number; who: Who }[],
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/** Droga 0…1 ze stałą prędkością w środku, łagodnym rozpędem i hamowaniem (`r` – jaką część zajmuje rozpęd). */
function glide(x: number, r: number) {
  const v = 1 / (1 - r);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  if (x < r) return (v * x * x) / (2 * r);
  if (x > 1 - r) return 1 - (v * (1 - x) * (1 - x)) / (2 * r);
  return v * (x - r / 2);
}

interface Camera {
  yaw: number;
  pitch: number;
  zoom: number;
}

/** Kamera filmu w chwili t: obrót sceny, lekkie spojrzenie z góry w połowie obrotu, dojazd na początku i na końcu. */
function camera(t: number): Camera {
  const x = clamp01((t - FILM.turn.from) / (FILM.turn.to - FILM.turn.from));
  const arrive = 1 - (1 - clamp01(t / 2.8)) ** 3;
  return {
    yaw: FILM.turn.turns * Math.PI * 2 * glide(x, 0.22),
    pitch: 0.075 * Math.sin(Math.PI * x) ** 2,
    zoom: 1 + 0.12 * (1 - arrive) - 0.045 * smooth((t - FILM.turn.to + 0.3) / 4.2),
  };
}

/**
 * Kamera pętli w chwili t. Obrót nigdy nie staje, tylko zwalnia przy widoku z przodu; gdy scena stoi tyłem,
 * patrzymy lekko z góry i z nieco dalsza. Każda z tych wielkości wraca po `LOOP.seconds` do tej samej wartości
 * i tego samego tempa zmian.
 */
function loopCamera(t: number): Camera {
  const a = (Math.PI * 2 * t) / LOOP.seconds;
  const back = Math.sin(a / 2) ** 2;
  return { yaw: LOOP.turns * (a - LOOP.linger * Math.sin(a)), pitch: 0.075 * back, zoom: 0.97 + 0.03 * back };
}

/** Początki przemian w pętli z `n` rysunkami; ostatnia wraca do rysunku pierwszego. */
function loopMorphs(n: number): number[] {
  if (n < 2) return [];
  const first = LOOP.firstMorphAt;
  const last = LOOP.seconds - LOOP.settledBeforeEnd - LOOP.morphSeconds;
  return Array.from({ length: n }, (_, i) => first + ((last - first) * i) / (n - 1));
}

/** Wejście adresu (0…1): napis wyostrza się i zbiera litery, jak obraz łapiący ostrość. */
const addressIn = (t: number) => smooth((t - 0.3) / 1.1);

/** Ustawia kamerę sceny i widoczność adresu (0…1). */
type Show = (e: HeroEngine, cam: Camera, address: number) => void;

/** To, czym film różni się od pętli: jak scena startuje i jak przechodzi do następnej klatki. */
interface Player {
  seconds: number;
  fps: number;
  /** ustawienia silnika: rysunki, czas przemiany, a w pętli także kształty z własnym zegarem i okres */
  engine: Pick<HeroEngineOptions, "figures" | "shapes" | "morphSeconds" | "loopSeconds">;
  /** scena gotowa do pierwszej klatki (świeża albo po `restart()`) */
  start(e: HeroEngine): void;
  /** następna klatka nagrania */
  frame(e: HeroEngine): void;
  /** podgląd na żywo: minęło `dt` sekund */
  live(e: HeroEngine, dt: number): void;
}

function filmPlayer(ids: string[], show: Show): Player {
  let t = 0;
  const pose = (e: HeroEngine) => show(e, camera(t), addressIn(t));
  const advance = (e: HeroEngine, dt: number) => {
    const before = t;
    t += dt;
    FILM.morphAt.forEach((at, i) => {
      if (before < at && at <= t) e.goTo(i + 1);
    });
    for (const g of FILM.gestures) if (before < g.at && g.at <= t) e.poke(g.who);
    pose(e);
    e.step(dt);
  };
  // początek filmu: scena jest już `lead` sekund po starcie (liczone drobnymi krokami, jak na żywo)
  const start = (e: HeroEngine) => {
    t = 0;
    pose(e);
    for (let left = FILM.lead; left > 1e-6; left -= 1 / 60) e.step(Math.min(left, 1 / 60));
  };
  return {
    seconds: FILM.seconds,
    fps: FILM.fps,
    engine: { figures: ids, morphSeconds: FILM.morphSeconds },
    start,
    frame: (e) => advance(e, 1 / FILM.fps),
    // po ostatniej klatce chwila przerwy i film zaczyna się od nowa
    live(e, dt) {
      if (t < FILM.seconds) advance(e, dt);
      else if ((t += dt) > FILM.seconds + 1.5) {
        e.restart();
        start(e);
      }
    },
  };
}

function loopPlayer(ids: string[], show: Show): Player {
  const T = LOOP.seconds;
  const dt = 1 / LOOP.fps;
  const frames = Math.round(T * LOOP.fps);
  const count = ids.length;
  const morphAt = loopMorphs(count);
  /** numer klatki w pętli, 0…frames−1 (klatka `frames` to znowu klatka 0) */
  let frame = 0;
  const now = () => frame / LOOP.fps;

  // Każdy rysunek ma własny zegar, liczony od środka czasu, w którym jest na ekranie (od początku przemiany w niego
  // do końca przemiany z niego). Zegar cofa się o okres wtedy, gdy rysunku nie widać – dzięki temu rysunek wraca
  // w każdym obiegu ustawiony i obrócony tak samo, a obraca się w zwykłym tempie.
  const shapes: Record<string, HeroShape> = {};
  ids.forEach((id, i) => {
    const base = HERO_SHAPES[id];
    if (!base) throw new Error(`Nieznany rysunek sceny: ${id}`);
    let clock = () => 0; // jedyny rysunek jest na ekranie cały czas, więc stoi; obraca go sama planeta
    if (count > 1) {
      const from = i === 0 ? morphAt[count - 1]! - T : morphAt[i - 1]!;
      const mid = (from + morphAt[i]! + LOOP.morphSeconds) / 2;
      clock = () => ((((now() - mid + T / 2) % T) + T) % T) - T / 2;
    }
    shapes[`petla-${i + 1}`] = { ...base, rot: () => base.rot(clock()) };
  });

  const frameOf = (at: number) => Math.round(at * LOOP.fps) % frames;
  const morphFrames = morphAt.map(frameOf);
  const gestureFrames = LOOP.gestures.map((g) => ({ frame: frameOf(g.at), who: g.who }));
  const pose = (e: HeroEngine) => show(e, loopCamera(now()), 1);
  const tick = (e: HeroEngine, draw: boolean) => {
    frame = (frame + 1) % frames;
    morphFrames.forEach((f, i) => {
      if (f === frame) e.goTo((i + 1) % count);
    });
    for (const g of gestureFrames) if (g.frame === frame) e.poke(g.who);
    pose(e);
    e.step(dt, draw);
  };

  let owed = 0;
  return {
    seconds: T,
    fps: LOOP.fps,
    engine: { figures: Object.keys(shapes), shapes, morphSeconds: LOOP.morphSeconds, loopSeconds: T },
    // Rozbieg, którego nikt nie ogląda: wejście sceny i jeden pełny obieg pętli. Po nim stan sceny (rysunek,
    // rozbłysk, gesty) jest dokładnie taki, jaki będzie na końcu każdego następnego obiegu.
    start(e) {
      for (let i = 0; i < 20 * LOOP.fps && !e.entered; i++) e.step(dt, false);
      frame = 0;
      for (let i = 0; i < frames; i++) tick(e, false);
      // klatka 0: sam obraz, bez przesuwania czasu
      pose(e);
      e.step(0);
    },
    frame: (e) => tick(e, true),
    // stały krok, jak w nagraniu: klatka, gdy minęło dość czasu (po przestoju nie nadrabiamy)
    live(e, real) {
      owed = Math.min(owed + real, 3 * dt);
      while (owed >= 0.75 * dt) {
        owed -= dt;
        tick(e, owed < 0.75 * dt);
      }
    },
  };
}

interface FilmApi {
  seconds: number;
  fps: number;
  frames: number;
  ready: boolean;
  /** Następna klatka. Z `present` obietnica spełnia się dopiero, gdy klatka jest na ekranie (do zrzutu). */
  frame(present?: boolean): Promise<void>;
  rewind(): void;
}

/**
 * Scena otwarcia jako krótki film: sama scena, wycentrowana, z obrotem całej planety i adresem portalu na dole.
 * Kadr dopasowuje się do okna – poziomy (16:9) albo pionowy (9:16).
 *
 * Strona działa tylko w trybie deweloperskim, pod adresem `/film`; z parametrem `?petla` pokazuje wersję zapętloną
 * (`LOOP`). Otwarta zwyczajnie odtwarza film na żywo (podgląd). Z parametrem `?nagranie` stoi na pierwszej klatce
 * i czeka na `window.__film.frame()` – tak nagrywa ją `npm run film`, klatka po klatce, więc wynik nie zależy
 * od szybkości sprzętu.
 */
export function HeroFilmPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const urlRef = useRef<HTMLParagraphElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const url = urlRef.current;
    if (!root || !canvas || !url) return;
    const query = new URLSearchParams(window.location.search);
    const recording = query.has("nagranie");
    const looped = query.has("petla");
    const ids = query.get("rysunki")?.split(",").filter(Boolean) ?? (looped ? LOOP.figures : FILM.figures);
    const host = window as unknown as { __film?: FilmApi };
    let engine: HeroEngine | null = null;
    let gone = false;
    let raf = 0;
    let ro: ResizeObserver | undefined;

    void import("./engine")
      .then(({ HeroEngine }) => {
        if (gone) return;
        const show: Show = (e, cam, address) => {
          e.setOrbit(cam.yaw, cam.pitch, cam.zoom);
          url.style.setProperty("--in", address.toFixed(4));
        };
        const player = looped ? loopPlayer(ids, show) : filmPlayer(ids, show);
        const e = new HeroEngine(canvas, {
          ...player.engine,
          reducedMotion: false,
          onForm: () => {},
          onFail: () => setOff(true),
          dragTarget: root,
        });
        engine = e;
        // adres świeci światłem sceny: gdy rysunek się domyka i scena rozbłyska, jaśnieje też poświata napisu
        const glow = () => url.style.setProperty("--pulse", e.flashLevel.toFixed(4));
        const measure = () => {
          const W = root.clientWidth;
          const H = root.clientHeight;
          const tall = H > W;
          root.dataset.format = tall ? "pion" : "poziom";
          // pole sceny: w poziomie prawie cały kadr; w pionie środek – góra i dół zostają wolne,
          // bo w aplikacjach zasłaniają je przyciski i podpis. Ostatnia liczba: ile gruntu pod stopami postaci
          // (w jednostkach świata) ma się zmieścić w polu sceny.
          if (tall) e.resize(W, H, { x: W * 0.055, y: H * 0.12, w: W * 0.89, h: H * 0.7 }, 1.02);
          else e.resize(W, H, { x: 0, y: H * 0.02, w: W, h: H * 0.95 }, 0.8);
        };
        const start = () => {
          player.start(e);
          glow();
        };
        measure();
        start();
        ro = new ResizeObserver(measure);
        ro.observe(root);

        if (recording) {
          const api: FilmApi = {
            seconds: player.seconds,
            fps: player.fps,
            frames: Math.round(player.seconds * player.fps),
            ready: false,
            frame: (present = true) => {
              player.frame(e);
              glow();
              if (!present) return Promise.resolve();
              return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
            },
            rewind: () => {
              e.restart();
              start();
            },
          };
          host.__film = api;
          // gotowe dopiero, gdy czcionka adresu jest wczytana, a tło narysowane
          void document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => (api.ready = true))));
          return;
        }

        let last = 0;
        const loop = (now: number) => {
          const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
          last = now;
          if (!document.hidden) {
            player.live(e, dt);
            glow();
          }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      })
      .catch(() => !gone && setOff(true));

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      engine?.destroy();
      delete host.__film;
    };
  }, []);

  return (
    <div ref={rootRef} className="film" data-format="poziom">
      <CosmicBackground even={0.62} />
      <canvas ref={canvasRef} className="film-canvas" aria-hidden="true" />
      {off && <p className="film-off">Ta przeglądarka nie obsługuje WebGL – filmu nie da się tu odtworzyć.</p>}
      <p ref={urlRef} className="film-url">
        <span className="film-url-prefix">{ADDRESS.prefix}</span>
        <span className="film-url-name">{ADDRESS.name}</span>
        <span className="film-url-ending">{ADDRESS.ending}</span>
      </p>
    </div>
  );
}
