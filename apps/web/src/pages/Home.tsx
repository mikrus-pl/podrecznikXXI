import type { CSSProperties } from "react";
import { Link } from "react-router";
import { gradeLabel, plural, type Subject } from "@podrecznik/shared";
import { ElementTile } from "../components/ElementTile";
import { VersionStatusPill } from "../components/VersionStatusPill";
import { useCatalog } from "../lib/api";
import { useDocumentTitle, useSpotlight, useTilt } from "../lib/hooks";
import { versionYear } from "../lib/labels";
import "./Home.css";

const DEMO_LESSON = "/lekcja/pp2026-sp-4-matematyka/ulamek-jako-czesc-calosci";

function Orbit({ subjects }: { subjects: Subject[] }) {
  const rings = [
    { r: 0.36, dur: 46, items: subjects.filter((s) => ["matematyka", "fizyka", "chemia", "informatyka", "biologia"].includes(s.id)) },
    { r: 0.5, dur: 70, items: subjects.filter((s) => ["jezyk-polski", "historia", "geografia", "jezyk-obcy-nowozytny", "edukacja-obywatelska", "filozofia", "przyroda"].includes(s.id)) },
    { r: 0.64, dur: 96, items: subjects.filter((s) => ["muzyka", "plastyka", "edukacja-zdrowotna", "technika", "wychowanie-fizyczne", "biznes-i-zarzadzanie", "etyka", "historia-sztuki", "edukacja-dla-bezpieczenstwa"].includes(s.id)) },
  ];
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-core">
        <span>XXI</span>
      </div>
      {rings.map((ring, ri) => (
        <div
          key={ri}
          className="orbit-ring"
          style={{ "--r": ring.r, "--dur": `${ring.dur}s`, animationDirection: ri % 2 ? "reverse" : "normal" } as CSSProperties}
        >
          {ring.items.map((s, i) => {
            const angle = (360 / ring.items.length) * i + ri * 17;
            return (
              <div key={s.id} className="orbit-sat" style={{ "--a": `${angle}deg` } as CSSProperties}>
                <div
                  className="orbit-sat-inner"
                  style={{ "--el": s.color, "--dur": `${ring.dur}s`, animationDirection: ri % 2 ? "normal" : "reverse" } as CSSProperties}
                >
                  {s.symbol}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function StepCard({ n, title, text, accent }: { n: string; title: string; text: string; accent: string }) {
  const ref = useTilt<HTMLDivElement>(6);
  return (
    <div ref={ref} className="step-card glass spotlight" style={{ "--accent": accent } as CSSProperties}>
      <span className="step-n">{n}</span>
      <h3>{title}</h3>
      <p className="muted">{text}</p>
    </div>
  );
}

export function HomePage() {
  useDocumentTitle(undefined);
  const { data } = useCatalog();
  const subjects = data?.subjects ?? [];
  const ctaRef = useSpotlight<HTMLDivElement>();
  const mainSubjects = subjects.filter((s) => s.group !== "wczesnoszkolne");

  return (
    <div className="home">
      <section className="hero page">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">
            <span className="live-dot" /> Podstawy programowe 2024 → 2027 · SP I–VIII · LO 1–4
          </span>
          <h1 className="hero-title">
            <span className="hero-word">Podręcznik</span>
            <span className="hero-xxi" data-text="XXI">
              XXI
            </span>
          </h1>
          <p className="hero-lead">
            Polskie podręczniki szkolne na nowo – z <strong>modelami 3D, doświadczeniami i zadaniami</strong>, które od razu
            odpowiadają. Wybierz klasę i przedmiot, a dostaniesz przejrzysty spis treści i żywe lekcje zgodne z podstawą programową.
          </p>
          <div className="row wrap" style={{ gap: 12 }}>
            <Link to="/nauka" className="btn btn-primary">
              Wybierz klasę <span className="arrow">→</span>
            </Link>
            <Link to={DEMO_LESSON} className="btn">
              Lekcja pokazowa
            </Link>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>{plural(data?.versions.length ?? 4, "wersja podstawy", "wersje podstawy", "wersji podstawy")}</dt>
              <dd>{data?.versions.length ?? "–"}</dd>
            </div>
            <div>
              <dt>{plural(subjects.length || 52, "przedmiot", "przedmioty", "przedmiotów")}</dt>
              <dd>{subjects.length || "–"}</dd>
            </div>
            <div>
              <dt>klas</dt>
              <dd>12</dd>
            </div>
            <div>
              <dt>wymagań w bazie</dt>
              <dd>{data ? data.stats.requirements.toLocaleString("pl-PL") : "–"}</dd>
            </div>
          </dl>
        </div>
        <Orbit subjects={subjects} />
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...mainSubjects, ...mainSubjects].map((s, i) => (
            <span key={i} style={{ "--el": s.color } as CSSProperties}>
              <b>{s.symbol}</b> {s.name}
            </span>
          ))}
        </div>
      </div>

      {data?.textbooks && data.textbooks.length > 0 && (
        <section className="section page">
          <div className="section-head">
            <h2 className="section-title">
              Zacznij <span className="gradient-text">od razu</span>
            </h2>
            <p className="muted" style={{ maxWidth: 440 }}>
              Te podręczniki mają już interaktywne lekcje ze scenami 3D, przewodnikami krok po kroku i zadaniami. Kliknij i
              wypróbuj bez szukania.
            </p>
          </div>
          <div className="ready-books">
            {data.textbooks.map((tb) => {
              const subj = subjects.find((s) => s.id === tb.subjectId);
              const href = `/podrecznik/${tb.versionId}/${tb.school}/${tb.grade}/${tb.subjectId}${tb.level ? `?level=${tb.level}` : ""}`;
              return (
                <Link
                  key={tb.id}
                  to={href}
                  className="book-card glass spotlight"
                  style={{ "--el": subj?.color ?? "var(--lime)" } as CSSProperties}
                >
                  <div className="book-card-top">
                    <span className="book-symbol">{subj?.symbol ?? tb.title.slice(0, 2)}</span>
                    <span className="pill">
                      {tb.school === "sp" ? "Szkoła podstawowa" : "Liceum"} · {gradeLabel(tb.school, tb.grade)}
                    </span>
                  </div>
                  <h3>{tb.title}</h3>
                  <p className="muted book-desc">{tb.description}</p>
                  <div className="book-meta">
                    <span className="pill lime">
                      {tb.lessonsWithContent}{" "}
                      {plural(tb.lessonsWithContent, "gotowa lekcja", "gotowe lekcje", "gotowych lekcji")}
                      {tb.lessonsWithScene > 0 && ` · ${tb.lessonsWithScene} ze sceną`}
                    </span>
                    <span className="book-go">
                      Otwórz <span className="arrow">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="section page">
        <div className="section-head">
          <h2 className="section-title">
            Od paragrafu do <span className="gradient-text">przygody</span>
          </h2>
          <p className="muted" style={{ maxWidth: 420 }}>
            Każdy temat wyrasta z konkretnego wymagania podstawy programowej – ale w środku czekają proste wyjaśnienia, modele
            i zadania zamiast szkolnego żargonu.
          </p>
        </div>
        <div className="steps">
          <StepCard
            n="01"
            accent="var(--lime)"
            title="Podstawa programowa"
            text="Rozporządzenia MEN 2024–2027 rozpisane na czytelne cele i wymagania szczegółowe – zawsze wiadomo, czego dotyczy dana lekcja."
          />
          <StepCard
            n="02"
            accent="var(--cyan)"
            title="Interaktywny spis treści"
            text="Rozdziały i tematy dla każdej klasy, mapa wiedzy, Twój postęp oraz szybki podgląd wymagań bez szukania w dokumentach."
          />
          <StepCard
            n="03"
            accent="var(--pink)"
            title="Lekcje, które odpowiadają"
            text="Sceny 3D, przewodniki krok po kroku, laboratoria, quizy z natychmiastowym wyjaśnieniem i fiszki do powtórki."
          />
        </div>
      </section>

      <section className="section page">
        <div className="section-head">
          <h2 className="section-title">
            Układ okresowy <span className="gradient-text">przedmiotów</span>
          </h2>
          <Link to="/nauka" className="btn btn-sm">
            Otwórz konfigurator <span className="arrow">→</span>
          </Link>
        </div>
        <div className="periodic">
          {subjects.map((s, i) => (
            <Link key={s.id} to={`/nauka?subject=${s.id}`} className="periodic-link" title={s.tagline}>
              <ElementTile subject={s} number={i + 1} size="sm" as="div" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section page">
        <div className="section-head">
          <h2 className="section-title">
            Cztery podstawy, <span className="gradient-text">jedna oś czasu</span>
          </h2>
          <Link to="/wersje" className="btn btn-sm">
            Harmonogram wdrażania <span className="arrow">→</span>
          </Link>
        </div>
        <ol className="timeline">
          {(data?.versions ?? []).map((v) => (
            <li key={v.versionId} className="timeline-node glass">
              <span className="timeline-year">{versionYear(v.versionId)}</span>
              <VersionStatusPill status={v.status} />
              <h3>{v.name}</h3>
              <p className="muted">{v.highlights[0] ?? v.summary}</p>
              <Link to={`/nauka?v=${v.versionId}`} className="timeline-link">
                Ucz się według tej podstawy →
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section page">
        <div ref={ctaRef} className="final-cta glass spotlight">
          <p className="eyebrow">gotowi do startu</p>
          <h2>
            Wybierz <span className="gradient-text">klasę</span>.<br />
            Resztę zrobi wszechświat.
          </h2>
          <Link to="/nauka" className="btn btn-primary">
            Startujemy <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
