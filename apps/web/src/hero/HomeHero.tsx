import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { plural, type Subject } from "@podrecznik/shared";
import { subjectTint } from "../lib/color";
import { HERO_FIGURES } from "./catalog";
import type { HeroEngine } from "./engine";
import "./HomeHero.css";

/** Symbole przedmiotów na wypadek, gdyby katalog jeszcze się nie wczytał. */
const FALLBACK: Record<string, { symbol: string; color: string }> = {
  matematyka: { symbol: "Ma", color: "#c8f257" },
  fizyka: { symbol: "Fi", color: "#8fb4ff" },
  chemia: { symbol: "Ch", color: "#ffb86b" },
  biologia: { symbol: "Bi", color: "#7be0a2" },
};

type Mode = "live" | "still" | "off";

/**
 * Otwarcie strony głównej: żywa scena (dziecko, robot i książka, z której światło układa rysunki z lekcji)
 * oraz tytuł. Scena jest pod tekstem i reaguje na kursor; rysunek można złapać i obrócić, a kliknięte dziecko
 * podskakuje, robot zaś robi piruet.
 * Bez WebGL zostaje rysunek zastępczy, a przy „ogranicz ruch” – jedna nieruchoma klatka.
 */
export function HomeHero({ lessons, scenes, subjects }: { lessons: number; scenes: number; subjects: Map<string, Subject> }) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<HeroEngine | null>(null);
  const [form, setForm] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState<Mode>("live");

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!canvas || !hero || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let engine: HeroEngine | null = null;
    let gone = false;
    let ro: ResizeObserver | undefined;
    let io: IntersectionObserver | undefined;

    // silnik (kształty, shadery) ładuje się osobną paczką, już po pokazaniu tytułu – inne strony go nie pobierają
    void import("./engine")
      .then(({ HeroEngine }) => {
        if (gone) return;
        engine = new HeroEngine(canvas, {
          figures: HERO_FIGURES.map((x) => x.id),
          reducedMotion: reduced,
          onForm: (i) => setForm(i),
          onFail: () => setMode("off"),
          dragTarget: stage,
        });
        engineRef.current = engine;
        if (import.meta.env.DEV) (window as unknown as { __hero?: HeroEngine }).__hero = engine;
        setMode(reduced ? "still" : "live");
        const e = engine;
        const measure = () => {
          const c = canvas.getBoundingClientRect();
          const s = stage.getBoundingClientRect();
          const wide = window.matchMedia("(min-width: 1021px)").matches;
          e.resize(c.width, c.height, { x: s.left - c.left, y: s.top - c.top, w: s.width, h: s.height }, wide ? 1.02 : 0.4);
        };
        measure();
        ro = new ResizeObserver(measure);
        ro.observe(hero);
        ro.observe(stage);
        io = new IntersectionObserver((entries) => e.setVisible(Boolean(entries[0]?.isIntersecting)), { threshold: 0.02 });
        io.observe(canvas);
      })
      .catch(() => !gone && setMode("off"));

    return () => {
      gone = true;
      ro?.disconnect();
      io?.disconnect();
      engine?.destroy();
      engineRef.current = null;
    };
  }, []);

  const f = HERO_FIGURES[form]!;
  const subj = subjects.get(f.subjectId) ?? FALLBACK[f.subjectId];
  const toggle = () => {
    const next = !playing;
    setPlaying(next);
    engineRef.current?.setPlaying(next);
  };

  return (
    <section ref={heroRef} className={`hero hero--${mode}`} aria-labelledby="hero-title">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      {mode === "off" && <HeroStill />}

      <div className="page hero-inner">
        <div className="hero-head">
          <h1 id="hero-title" className="hero-brand">
            <span className="hero-brand-word">Podręcznik</span>
            <span className="hero-brand-xxi">XXI</span>
          </h1>
          <p className="hero-promise">Czas, by sztuczna inteligencja dała coś od siebie.</p>
        </div>

        <p className="hero-lead">
          Oto podręcznik dla polskich uczniów na miarę XXI wieku: przyjazny, interaktywny i ułożony dokładnie pod to,
          czego wymaga szkoła. Darmowy i otwarty dla każdego. Bo w erze takich możliwości problemy z edukacją powinny
          odejść do lamusa jako pierwsze.
        </p>

        <div className="hero-actions">
          <a href="#podreczniki" className="btn btn-primary hero-btn-rect">
            Otwórz podręcznik <span className="arrow">↓</span>
          </a>
          <a href="#manifest" className="hero-text-link">
            Dlaczego to powstało
          </a>
        </div>

        <p className="hero-colophon">
          Dziś: matematyka, fizyka, chemia i biologia – <strong>{lessons}</strong> {plural(lessons, "lekcja", "lekcje", "lekcji")} i{" "}
          <strong>{scenes}</strong> {plural(scenes, "interaktywna scena", "interaktywne sceny", "interaktywnych scen")}. Tworzy je człowiek razem ze
          sztuczną inteligencją.
        </p>

        {/* pole sceny: silnik ustawia kadr tak, żeby rysunek, postaci i książka zmieściły się właśnie tutaj */}
        <div ref={stageRef} className="hero-stage">
          <p className="sr-only">
            Animacja: dziecko i robot stoją na małej planecie przy otwartej książce. Z książki wychodzi światło i układa
            się w kolejne rysunki z lekcji: atom, DNA, ułamek, falę elektromagnetyczną, neuron, ostrosłup i pole magnesu.
          </p>
        </div>

        {mode !== "off" && (
          <div className="hero-caption">
            <Link to={f.href} className="hero-caption-link" style={{ "--el": subjectTint(subj?.color ?? "#c8f257") } as CSSProperties}>
              <span className="hero-caption-sym" aria-hidden="true">
                {subj?.symbol ?? "?"}
              </span>
              <span className="hero-caption-text">
                <span className="hero-caption-title">
                  <span className="hero-caption-fig mono">Rys. {form + 1}</span>
                  <strong>{f.title}</strong>
                  <span className="hero-caption-note"> – {f.note}</span>
                </span>
                <span className="hero-caption-meta mono">
                  {f.subject} · {f.grade} · <span className="hero-caption-go">otwórz lekcję →</span>
                </span>
              </span>
            </Link>
            <div className="hero-dots" role="group" aria-label="Rysunki w scenie">
              {HERO_FIGURES.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  className="hero-dot"
                  aria-label={`Pokaż rysunek: ${x.title}`}
                  aria-pressed={i === form}
                  onClick={() => engineRef.current?.goTo(i)}
                />
              ))}
              {mode === "live" && (
                <button type="button" className="hero-pause" onClick={toggle} aria-label={playing ? "Zatrzymaj animację" : "Wznów animację"} title={playing ? "Zatrzymaj animację" : "Wznów animację"}>
                  {playing ? (
                    <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                      <rect x="1.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
                      <rect x="7.5" y="1" width="3" height="10" rx="1" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                      <path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor" />
                    </svg>
                  )}
                </button>
              )}
              <span className="hero-hint mono" aria-hidden="true">
                przeciągnij rysunek · kliknij postać
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Rysunek zastępczy, gdy przeglądarka nie ma WebGL: ta sama kompozycja w kilku kreskach. */
function HeroStill() {
  return (
    <svg className="hero-still" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax meet" overflow="visible" aria-hidden="true">
      <circle cx="520" cy="1750" r="1280" fill="#05060b" stroke="rgba(170,200,250,0.35)" strokeWidth="1.5" />
      <g fill="none" stroke="#c8f257" strokeWidth="1.4" opacity="0.85">
        <ellipse cx="520" cy="210" rx="132" ry="46" />
        <ellipse cx="520" cy="210" rx="132" ry="46" transform="rotate(60 520 210)" />
        <ellipse cx="520" cy="210" rx="132" ry="46" transform="rotate(-60 520 210)" />
      </g>
      <circle cx="520" cy="210" r="13" fill="#c8f257" />
      <path d="M520 462 L440 250 M520 462 L600 250" stroke="rgba(200,242,87,0.16)" strokeWidth="1.2" />
      <path d="M486 470 q17 -16 34 -3 q17 -13 34 3" fill="none" stroke="#e9f7c4" strokeWidth="2.2" strokeLinecap="round" />
      <g fill="#f2c9a0">
        <circle cx="440" cy="412" r="12" />
        <rect x="431" y="424" width="18" height="30" rx="8" />
        <rect x="432" y="452" width="6" height="20" rx="3" />
        <rect x="442" y="452" width="6" height="20" rx="3" />
      </g>
      <g fill="#c9d6f2">
        <rect x="587" y="402" width="28" height="20" rx="5" />
        <rect x="589" y="426" width="24" height="28" rx="5" />
        <rect x="592" y="454" width="6" height="18" rx="2" />
        <rect x="604" y="454" width="6" height="18" rx="2" />
        <rect x="600" y="388" width="2" height="14" />
      </g>
      <circle cx="601" cy="386" r="3.5" fill="#c8f257" />
    </svg>
  );
}
