import { useEffect, useRef, useState, type ReactNode } from "react";
import { Motion, Icon, Pick, useMotionPreference } from "./motion";
import { OrbLibrary } from "./Orbs";
import { SearchBeam, Metal, Gooey } from "./Materials";
import { VoicePosition, Voice, Magnet, Mood, Ring } from "./Signals";
import { Reveal, Wave } from "./Reveal";
import { Guide } from "./Guide";
import { Opening } from "./Opening";
import { Reading } from "./Reading";

const demos: { id: string; name: string; hint: string; content: ReactNode; wide?: boolean }[] = [
  {
    id: "orbs",
    name: "Thinking Orbs",
    hint: "Porównaj ruch dużej figury z jej małą wersją. Wybierz inny układ punktów.",
    content: <OrbLibrary />,
    wide: true,
  },
  {
    id: "magnetic",
    name: "Magnetic UI",
    hint: "Przesuń magnes między pojęciami. Obserwuj, jak wracają na miejsce.",
    content: <Magnet />,
  },
  {
    id: "voice-position",
    name: "Voice Position",
    hint: "Przeciągnij źródło dźwięku. Pierścień przechyli się w jego stronę.",
    content: <VoicePosition />,
  },
  {
    id: "mood-recognition",
    name: "Mood Recognition",
    hint: "Po kilku próbach kliknięcia strona podświetla wskazówkę. Wybierz, jak ma się zachować symulowany kursor.",
    content: <Mood />,
  },
  {
    id: "metal",
    name: "Liquid Metal",
    hint: "Przesuń światło kursorem. Strzałka zmienia pojęcie.",
    content: <Metal />,
  },
  {
    id: "image",
    name: "Image Generation",
    hint: "Piksele odsłaniają obliczony na tej stronie zbiór Julii. Wybierz przebieg przejścia.",
    content: <Reveal />,
  },
  {
    id: "beam",
    name: "Border Beam",
    hint: "Światło obiega pole słownika. Wpisz „tensor” i naciśnij Enter.",
    content: <SearchBeam />,
  },
  {
    id: "gooey",
    name: "Gooey",
    hint: "Rozwiń przycisk i zmień wielkość napisu. Zobacz, jak łączą się krawędzie.",
    content: <Gooey />,
  },
  {
    id: "waves",
    name: "Distortion Waves",
    hint: "Przeprowadź falę przez działanie, żeby odsłonić wynik.",
    content: <Wave />,
  },
  {
    id: "voice",
    name: "Voice",
    hint: "Symulacja wypowiedzi. Porównaj światło przy słowach i w przerwach.",
    content: <Voice />,
  },
  {
    id: "voice-ring",
    name: "Voice Ring",
    hint: "Zmieniaj stan. Porównaj rytm, kolor i odkształcenie obręczy.",
    content: <Ring />,
  },
  {
    id: "bots",
    name: "Bot Avatars",
    hint: "Porusz kursorem przed przewodnikami lub zmień ich zachowanie.",
    content: <Guide />,
    wide: true,
  },
];

function Gallery({ enter, resume }: { enter: () => void; resume: () => void }) {
  const [replay, start] = useState(0);
  const [spot, setSpot] = useState("");
  useEffect(() => {
    function reveal() {
      const hash = window.location.hash.slice(1);
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ block: "start" });
        setSpot(demos.some((d) => d.id === hash) ? hash : "");
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <>
      <Opening
        enter={enter}
        replay={replay}
        play={() => {
          resume();
          start((i) => i + 1);
        }}
      />
      <div className="section-title" id="zestaw">
        <h2>
          Komponenty <sup>{demos.length}</sup>
        </h2>
        <label className="jump">
          Przejdź do
          <select
            value={spot}
            onChange={(e) => {
              location.hash = e.target.value;
              setSpot(e.target.value);
            }}
          >
            <option value="" disabled>
              Wybierz efekt
            </option>
            {demos.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="demos">
        {demos.map((demo, i) => (
          <section className={demo.wide ? "demo wide" : "demo"} id={demo.id} key={demo.id}>
            <header>
              <span className="meta">{String(i + 1).padStart(2, "0")}</span>
              <h2>{demo.name}</h2>
              <a
                href={demo.id === "orbs" ? "https://libraries.dev/orbs" : "https://libraries.dev/#components"}
                target="_blank"
                rel="noreferrer"
                title="Otwórz inspirację"
                aria-label={`Inspiracja na Libraries.dev — ${demo.name}`}
              >
                <Icon name="launch" size={17} />
              </a>
            </header>
            <div
              className={`stage ${["magnetic", "voice-position", "mood-recognition", "waves"].includes(demo.id) ? "gridbg" : ""}`}
            >
              {demo.content}
            </div>
            <p>{demo.hint}</p>
          </section>
        ))}
      </div>
      <footer className="end">
        <p>
          Prototyp działa lokalnie. Zachowanie kursora w Mood Recognition i głos są symulowane. Strona nie uruchamia
          mikrofonu, kamery ani modeli rozpoznawania emocji.
        </p>
        <a href="#poczatek">Na początek ↑</a>
      </footer>
    </>
  );
}

export function Lab() {
  const reduced = useMotionPreference();
  const [paused, pause] = useState(reduced);
  const [speed, choose] = useState(1);
  const [chapter, setChapter] = useState(location.hash === "#rozdzial");
  useEffect(() => pause(reduced), [reduced]);
  useEffect(() => {
    const sync = () => setChapter(location.hash === "#rozdzial");
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const navigate = (isChapter: boolean) => {
    if (isChapter === chapter && isChapter) return;
    location.hash = isChapter ? "rozdzial" : "poczatek";
    setChapter(isChapter);
    window.scrollTo(0, 0);
  };
  return (
    <Motion.Provider value={{ paused, speed: speed ? 1 : 0.35 }}>
      <div className="lab" data-paused={paused} id="poczatek">
        <header className="mast">
          <div className="mast-inner">
            <a className="brand" href="#poczatek" onClick={() => navigate(false)}>
              <img width={32} height={32} src="/favicon.svg" alt="" />
              <span>
                Podręcznik<b>XXI</b>
              </span>
            </a>
            <nav className="tabs" aria-label="Widok">
              <button aria-pressed={!chapter} onClick={() => navigate(false)}>
                <Icon name="list" size={16} />
                Zestaw
              </button>
              <button aria-pressed={chapter} onClick={() => navigate(true)}>
                <Icon name="book" size={17} />W rozdziale
              </button>
            </nav>
            <div className="clock">
              <Pick label="Tempo animacji" options={["0,35×", "1×"]} selected={speed} change={choose} />
              <button
                className="pause"
                aria-label={paused ? "Wznów ruch" : "Zatrzymaj ruch"}
                title={paused ? "Wznów ruch" : "Zatrzymaj ruch"}
                onClick={() => pause(!paused)}
              >
                <Icon name={paused ? "play" : "pause"} size={16} />
              </button>
            </div>
          </div>
        </header>
        <main>
          {chapter ? (
            <Reading leave={() => navigate(false)} />
          ) : (
            <Gallery enter={() => navigate(true)} resume={() => pause(false)} />
          )}
        </main>
      </div>
    </Motion.Provider>
  );
}
