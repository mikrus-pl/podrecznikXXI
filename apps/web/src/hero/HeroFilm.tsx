import { useEffect, useRef, useState } from "react";
import { CosmicBackground } from "../components/CosmicBackground";
import type { HeroEngine, Who } from "./engine";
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

/** Kamera w chwili t: obrót sceny, lekkie spojrzenie z góry w połowie obrotu, dojazd na początku i na końcu. */
function camera(t: number) {
  const x = clamp01((t - FILM.turn.from) / (FILM.turn.to - FILM.turn.from));
  const arrive = 1 - (1 - clamp01(t / 2.8)) ** 3;
  return {
    yaw: FILM.turn.turns * Math.PI * 2 * glide(x, 0.22),
    pitch: 0.075 * Math.sin(Math.PI * x) ** 2,
    zoom: 1 + 0.12 * (1 - arrive) - 0.045 * smooth((t - FILM.turn.to + 0.3) / 4.2),
  };
}

/** Wejście adresu (0…1): napis wyostrza się i zbiera litery, jak obraz łapiący ostrość. */
const addressIn = (t: number) => smooth((t - 0.3) / 1.1);

interface FilmApi {
  seconds: number;
  fps: number;
  frames: number;
  ready: boolean;
  /** Następna klatka. Z `present` obietnica spełnia się dopiero, gdy klatka jest na ekranie (do zrzutu). */
  frame(present?: boolean): Promise<number>;
  rewind(): void;
}

/**
 * Scena otwarcia jako krótki film: sama scena, wycentrowana, z obrotem całej planety i adresem portalu na dole.
 * Kadr dopasowuje się do okna – poziomy (16:9) albo pionowy (9:16).
 *
 * Strona działa tylko w trybie deweloperskim, pod adresem `/film`. Otwarta zwyczajnie odtwarza film w pętli
 * (podgląd). Z parametrem `?nagranie` stoi na pierwszej klatce i czeka na `window.__film.frame()` – tak nagrywa ją
 * `npm run film`, klatka po klatce, więc wynik nie zależy od szybkości sprzętu.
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
    const figures = query.get("rysunki")?.split(",").filter(Boolean) ?? FILM.figures;
    const host = window as unknown as { __film?: FilmApi };
    let engine: HeroEngine | null = null;
    let gone = false;
    let raf = 0;
    let ro: ResizeObserver | undefined;
    let t = 0;

    const pose = (e: HeroEngine) => {
      const c = camera(t);
      e.setOrbit(c.yaw, c.pitch, c.zoom);
      url.style.setProperty("--in", addressIn(t).toFixed(4));
    };
    const advance = (e: HeroEngine, dt: number) => {
      const before = t;
      t += dt;
      FILM.morphAt.forEach((at, i) => {
        if (before < at && at <= t) e.goTo(i + 1);
      });
      for (const g of FILM.gestures) if (before < g.at && g.at <= t) e.poke(g.who);
      pose(e);
      e.step(dt);
      // adres świeci światłem sceny: gdy rysunek się domyka i scena rozbłyska, jaśnieje też poświata napisu
      url.style.setProperty("--pulse", e.flashLevel.toFixed(4));
    };

    void import("./engine")
      .then(({ HeroEngine }) => {
        if (gone) return;
        const e = new HeroEngine(canvas, {
          figures,
          morphSeconds: FILM.morphSeconds,
          reducedMotion: false,
          onForm: () => {},
          onFail: () => setOff(true),
          dragTarget: root,
        });
        engine = e;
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
        // początek filmu: scena jest już `lead` sekund po starcie (liczone drobnymi krokami, jak na żywo)
        const lead = () => {
          t = 0;
          pose(e);
          for (let left = FILM.lead; left > 1e-6; left -= 1 / 60) e.step(Math.min(left, 1 / 60));
        };
        measure();
        lead();
        ro = new ResizeObserver(measure);
        ro.observe(root);
        const rewind = () => {
          e.restart();
          lead();
        };

        if (recording) {
          const api: FilmApi = {
            seconds: FILM.seconds,
            fps: FILM.fps,
            frames: Math.round(FILM.seconds * FILM.fps),
            ready: false,
            frame: (present = true) => {
              advance(e, 1 / FILM.fps);
              if (!present) return Promise.resolve(t);
              return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(t))));
            },
            rewind,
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
            if (t < FILM.seconds) advance(e, dt);
            else if ((t += dt) > FILM.seconds + 1.5) rewind();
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
