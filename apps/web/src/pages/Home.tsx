import { Segmented } from "../components/Segmented";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import type { Subject } from "@podrecznik/shared";
import { CoverageMap } from "../components/CoverageMap";
import { ElementTile } from "../components/ElementTile";
import { HomeDemo } from "../components/HomeDemo";
import { ManifestAuthor } from "../components/ManifestAuthor";
import { ProjectUpdates } from "../components/ProjectUpdates";
import { MANIFEST } from "../content/manifest";
import { HomeHero } from "../hero/HomeHero";
import { useCatalog } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { coverageOf, useClasses } from "../lib/library";
import { useLastLesson } from "../lib/progress";
import "./Home.css";

/** Co dostaje uczeń – cztery zdania obok próbki lekcji. */
const POINTS: { title: string; text: string }[] = [
  {
    title: "Lekcje, które można poruszyć",
    text: "Prawie każdy temat ma własny model: obracasz go, przesuwasz suwak i od razu widzisz, jak to naprawdę działa. To pełne, dopracowane lekcje.",
  },
  {
    title: "Dokładnie pod wymagania szkoły",
    text: "Każda lekcja odpowiada konkretnemu wymaganiu podstawy programowej. Najpierw to, co czeka na lekcji, sprawdzianie i egzaminie – ciekawostki potem.",
  },
  {
    title: "Prosto i po ludzku",
    text: "Najpierw najważniejsza myśl, potem definicje i wzory. Małymi krokami, zwykłymi słowami, ze słownikiem pojęć pod ręką.",
  },
  {
    title: "Za darmo i dla każdego",
    text: "Bez konta, bez reklam i bez żadnych haczyków. Działa na telefonie, tablecie i komputerze – przy biurku i w drodze.",
  },
];

export function HomePage() {
  useDocumentTitle(undefined);
  const { data } = useCatalog();
  const lastLesson = useLastLesson();
  // Liczby w otwarciu: lekcje z podręczników, z których klasy korzystają w tym roku szkolnym. Te same lekcje
  // przeniesione do podręczników drugiej podstawy liczymy raz, więc nie bierzemy sumy ze wszystkich podręczników.
  const { schools: classList, map } = useClasses();
  const today = useMemo(() => {
    const views = (["sp", "lo"] as const).flatMap((s) => coverageOf(map, classList, s) ?? []);
    return views.length > 0 ? { lessons: views.reduce((n, v) => n + v.lessons, 0), scenes: views.reduce((n, v) => n + v.scenes, 0) } : null;
  }, [map, classList]);

  const [markedSubject, setMarkedSubject] = useState<string | null>(null);
  const [showAllSubjects, setShowAllSubjects] = useState(false);

  const subjects = data?.subjects ?? [];
  const subjectById = useMemo(() => new Map<string, Subject>(subjects.map((s) => [s.id, s])), [subjects]);
  const readySubjectIds = useMemo(() => new Set((data?.textbooks ?? []).map((tb) => tb.subjectId)), [data?.textbooks]);

  const inPlanCount = useMemo(() => subjects.filter((s) => !s.outOfScope).length, [subjects]);

  // pełny układ: przedmioty poza planem portalu idą na koniec, wyszarzone i nieklikalne
  const tableSubjects = useMemo(
    () => (showAllSubjects ? [...subjects].sort((a, b) => Number(Boolean(a.outOfScope)) - Number(Boolean(b.outOfScope))) : subjects.filter((s) => !s.outOfScope)),
    [subjects, showAllSubjects],
  );

  // kliknięcie gotowego przedmiotu w tabeli na dole prowadzi do mapy i zaznacza jego wiersz
  const jumpToSubjectShelf = (subjectId: string) => {
    setMarkedSubject(subjectId);
    document.getElementById("podreczniki")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="home">
      {/* ───── 1. Otwarcie: żywa scena (dziecko, robot, książka i rysunki z lekcji) pod tytułem ───── */}
      <HomeHero lessons={today?.lessons ?? 852} scenes={today?.scenes ?? 800} subjects={subjectById} />

      {/* ───── 2. Powrót do ostatnio otwartej lekcji (wyłącznie lokalnie, tylko gdy istnieje) ───── */}
      {lastLesson && (
        <section className="resume-band" aria-label="Powrót do nauki">
          <div className="page">
            <Link to={lastLesson.href} className="resume-bar">
              <span className="resume-label mono">Wróć do nauki</span>
              <span className="resume-title">
                <strong>{lastLesson.title}</strong>
                <span className="muted"> · {lastLesson.bookLabel}</span>
              </span>
              <span className="resume-go">Otwórz lekcję →</span>
            </Link>
          </div>
        </section>
      )}

      {/* ───── 2b. Dziennik głównych zmian i kamieni milowych projektu ───── */}
      <ProjectUpdates />

      {/* ───── 3. Próbka lekcji: teza → rysunek → wymaganie podstawy; obok – co dostaje uczeń ───── */}
      <section className="try-section" aria-labelledby="zobacz">
        <div className="page">
          <header className="try-head">
            <h2 id="zobacz">Zobacz, jak trudny temat staje się oczywisty</h2>
            <p className="muted">
              Najpierw jedna prosta myśl, potem rysunek, którym możesz poruszać, a pod spodem – konkretne wymaganie ze
              szkoły, którego dotyczy ten temat. Sprawdź dwa fragmenty z gotowych lekcji.
            </p>
          </header>
          <div className="try-grid">
            <div className="try-demo">
              <HomeDemo />
            </div>
            <ul className="try-points">
              {POINTS.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───── 4. Otwórz podręcznik: przełącznik szkoły i mapa pokrycia ───── */}
      <section id="podreczniki" className="shelf-section" aria-labelledby="otworz">
        <div className="page">
          <div className="shelf-head">
            <h2 id="otworz">Otwórz podręcznik</h2>
            <p className="muted shelf-sub">
              Wybierz szkołę podstawową albo liceum. Mapa pokaże, co jest gotowe: pole z liczbą lekcji od razu otwiera
              podręcznik, resztę wciąż dopisujemy.
            </p>
          </div>
          <CoverageMap subjects={subjectById} highlight={markedSubject} />
        </div>
      </section>

      {/* ───── 5. Manifest projektu – spokojna, redakcyjna część strony (Newsreader) ───── */}
      <section id="manifest" className="manifest-band" aria-labelledby="manifest-title">
        <div className="page manifest-layout">
          <aside className="manifest-aside">
            <h2 id="manifest-title" className="manifest-title">
              Manifest
            </h2>
            <blockquote className="manifest-quote">{MANIFEST.pullQuote}</blockquote>
            <p className="manifest-meta">{MANIFEST.note}</p>
          </aside>

          <div className="manifest-prose">
            {MANIFEST.sections.map((section) => (
              <div key={section.id} className="manifest-block">
                <h3>{section.heading}</h3>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            ))}

            <div className="manifest-closing">
              <p>
                {MANIFEST.closingLead} <strong>{MANIFEST.closingQuote}</strong> {MANIFEST.closingTail}
              </p>
            </div>

            <ManifestAuthor />
          </div>
        </div>
      </section>

      {/* ───── 6. Jak to uczy – czysta, dwukolumnowa specyfikacja ───── */}
      <section className="principles-section" aria-labelledby="jak-uczy">
        <div className="page">
          <div className="principles-head">
            <h2 id="jak-uczy">Jak zbudowana jest każda lekcja</h2>
            <p className="muted">Bez szkolnego żargonu, bez zmuszania do wkuwania definicji bez zrozumienia.</p>
          </div>

          <ul className="principles-list">
            <li>
              <h3>Najpierw obraz i ruch, potem wzór</h3>
              <div className="principles-copy">
                <p className="muted">
                  Trudne pojęcia zaczynają się od interaktywnej sceny, którą można obrócić, pokroić albo sprawdzić
                  suwakiem. Wzór pojawia się dopiero wtedy, gdy wiesz już, co właściwie opisuje.
                </p>
                <Link to="/lekcja/pp2025-sp-8-fizyka/ladunek-i-pole" className="principles-link">
                  Zobacz na przykładzie: Siła bez dotyku – ładunek i jego pole →
                </Link>
              </div>
            </li>

            <li>
              <h3>Bez udawania, że wszystko pamiętasz</h3>
              <div className="principles-copy">
                <p className="muted">
                  Pojęcia elementarne mają w tekście kropkowane podkreślenie z prostym wyjaśnieniem „Co to właściwie
                  znaczy?” na najechanie, a w matematyce licealnej czeka bezpieczny rozdział absolutnych podstaw.
                </p>
                <Link to="/lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc" className="principles-link">
                  Zobacz: Nawiasy, kolejność działań i ułamki bez paniki →
                </Link>
              </div>
            </li>

            <li>
              <h3>Zgodne z polską szkołą, obok książki papierowej</h3>
              <div className="principles-copy">
                <p className="muted">
                  Każdy temat wyrasta z konkretnych wymagań polskich podstaw programowych 2024–2027 – w lekcji widać je
                  dyskretnie na dole dla rodzica i nauczyciela. Portal uzupełnia podręcznik papierowy, nie próbuje go
                  zastąpić.
                </p>
                <Link to="/wersje" className="principles-link">
                  Sprawdź harmonogram podstaw programowych 2024–2027 →
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ───── 7. Element pomocniczy: Tabela przedmiotów + konfigurator krok po kroku ───── */}
      <section className="aux-section" aria-labelledby="tabela-przedmiotow">
        <div className="page">
          <div className="aux-head">
            <div>
              <h2 id="tabela-przedmiotow">Tabela przedmiotów</h2>
              <p className="muted aux-sub">
                Przegląd przedmiotów z polskich podstaw programowych. Wyróżnione przedmioty ze znacznikiem „gotowe” mają
                już opracowane podręczniki; przygaszone są jeszcze w planach (po kliknięciu zobaczysz wymagania z podstawy).
              </p>
            </div>
            <div className="aux-actions">
              <Segmented role="group" aria-label="Zakres tabeli przedmiotów">
                <button
                  type="button"
                  aria-pressed={!showAllSubjects}
                  onClick={() => setShowAllSubjects(false)}
                >
                  W planie projektu{inPlanCount > 0 ? ` (${inPlanCount})` : ""}
                </button>
                <button
                  type="button"
                  aria-pressed={showAllSubjects}
                  onClick={() => setShowAllSubjects(true)}
                >
                  Wszystkie ({subjects.length || 52})
                </button>
              </Segmented>
              <Link to="/podreczniki" className="btn btn-sm hero-btn-rect">
                Wszystkie podręczniki →
              </Link>
            </div>
          </div>

          <div className="periodic">
            {tableSubjects.map((s, i) => {
              const hasBooks = readySubjectIds.has(s.id);
              const badge = hasBooks ? <span className="mini new">gotowe</span> : undefined;
              if (hasBooks) {
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="periodic-link periodic-ready"
                    title={`${s.name} – kliknij, żeby zobaczyć gotowe podręczniki`}
                    onClick={() => jumpToSubjectShelf(s.id)}
                  >
                    <ElementTile subject={s} number={i + 1} size="sm" as="div" badges={badge} />
                  </button>
                );
              }
              // przedmiot poza planem portalu: widoczny wyłącznie w widoku „Wszystkie”, wyłączony
              if (s.outOfScope) {
                return (
                  <div key={s.id} className="periodic-link is-out" title={`${s.name} – poza planem portalu`} aria-disabled="true">
                    <ElementTile subject={s} number={i + 1} size="sm" as="div" disabled />
                  </div>
                );
              }
              return (
                <Link
                  key={s.id}
                  to={`/nauka?subject=${s.id}`}
                  className="periodic-link periodic-planned"
                  title={`${s.name} – w planie projektu (kliknij, aby zobaczyć wymagania podstawy)`}
                >
                  <ElementTile subject={s} number={i + 1} size="sm" as="div" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── 8. Spokojne domknięcie (bez krzykliwej karty z gradientem) ───── */}
      <section className="closing-band">
        <div className="page closing-inner">
          <div>
            <h2>Gotowe do nauki – bez zakładania konta.</h2>
            <p className="muted">
              Twój postęp w lekcjach zapisuje się wyłącznie lokalnie w przeglądarce. Jeśli chcesz sprawdzić, która
              podstawa programowa obowiązuje dany rocznik, zajrzyj do harmonogramu podstaw.
            </p>
          </div>
          <div className="closing-actions">
            <Link to="/podreczniki" className="btn btn-primary hero-btn-rect">
              Wszystkie podręczniki →
            </Link>
            <Link to="/wersje" className="btn hero-btn-rect">
              Podstawy programowe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
