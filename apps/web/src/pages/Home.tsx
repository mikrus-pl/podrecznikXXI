import { useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { gradeLabel, plural, toRoman, type CuratedTextbookSummary, type SchoolId, type Subject } from "@podrecznik/shared";
import { ElementTile } from "../components/ElementTile";
import { HomeDemo } from "../components/HomeDemo";
import { MANIFEST } from "../content/manifest";
import { HomeHero } from "../hero/HomeHero";
import { useCatalog, useGlossary } from "../lib/api";
import { subjectTint } from "../lib/color";
import { useDocumentTitle } from "../lib/hooks";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Home.css";

type GradeFilter = "all" | "sp-4" | "sp-5" | "sp-6" | "sp-7" | "sp-8" | "lo-1";

const GRADE_FILTERS: { id: GradeFilter; label: string; short: string; school?: SchoolId; grade?: number }[] = [
  { id: "all", label: "Wszystkie klasy", short: "Wszystkie" },
  { id: "sp-4", label: "Klasa IV SP", short: "SP IV", school: "sp", grade: 4 },
  { id: "sp-5", label: "Klasa V SP", short: "SP V", school: "sp", grade: 5 },
  { id: "sp-6", label: "Klasa VI SP", short: "SP VI", school: "sp", grade: 6 },
  { id: "sp-7", label: "Klasa VII SP", short: "SP VII", school: "sp", grade: 7 },
  { id: "sp-8", label: "Klasa VIII SP", short: "SP VIII", school: "sp", grade: 8 },
  { id: "lo-1", label: "Klasa 1 LO", short: "LO 1", school: "lo", grade: 1 },
];

const SUBJECT_ORDER = ["matematyka", "fizyka", "chemia", "biologia"];

function textbookHref(tb: CuratedTextbookSummary): string {
  return `/podrecznik/${tb.versionId}/${tb.school}/${tb.grade}/${tb.subjectId}${tb.level ? `?level=${tb.level}` : ""}`;
}

function sortTextbooks(list: CuratedTextbookSummary[]): CuratedTextbookSummary[] {
  return [...list].sort(
    (a, b) =>
      (a.school === b.school ? 0 : a.school === "sp" ? -1 : 1) ||
      a.grade - b.grade ||
      (SUBJECT_ORDER.indexOf(a.subjectId) === -1 ? 99 : SUBJECT_ORDER.indexOf(a.subjectId)) -
        (SUBJECT_ORDER.indexOf(b.subjectId) === -1 ? 99 : SUBJECT_ORDER.indexOf(b.subjectId)),
  );
}

export function HomePage() {
  useDocumentTitle(undefined);
  const { data } = useCatalog();
  const { data: glossary } = useGlossary();
  const lastLesson = useLastLesson();
  const { countDone } = useProgress();

  const [gradeFilter, setGradeFilter] = useState<GradeFilter>("all");
  const [subjectFilter, setSubjectFilter] = useState<string | null>(null);
  const [showAllSubjects, setShowAllSubjects] = useState(false);

  const subjects = data?.subjects ?? [];
  const subjectById = useMemo(() => new Map<string, Subject>(subjects.map((s) => [s.id, s])), [subjects]);

  const textbooks = useMemo(() => sortTextbooks(data?.textbooks ?? []), [data?.textbooks]);
  const readySubjectIds = useMemo(() => new Set(textbooks.map((tb) => tb.subjectId)), [textbooks]);

  const filteredBooks = useMemo(() => {
    const gf = GRADE_FILTERS.find((x) => x.id === gradeFilter);
    return textbooks.filter((tb) => {
      if (gf?.school && (tb.school !== gf.school || tb.grade !== gf.grade)) return false;
      if (subjectFilter && tb.subjectId !== subjectFilter) return false;
      return true;
    });
  }, [textbooks, gradeFilter, subjectFilter]);

  // Grupowanie klasami dla widoku „Wszystkie klasy” – jedna zwarta półka zamiast ściany 15 kart
  const groupedByGrade = useMemo(() => {
    const groups: { key: string; school: SchoolId; grade: number; items: CuratedTextbookSummary[] }[] = [];
    for (const tb of filteredBooks) {
      const key = `${tb.school}-${tb.grade}`;
      let g = groups.find((x) => x.key === key);
      if (!g) {
        g = { key, school: tb.school, grade: tb.grade, items: [] };
        groups.push(g);
      }
      g.items.push(tb);
    }
    return groups;
  }, [filteredBooks]);

  // pełny układ: przedmioty poza planem portalu idą na koniec, wyszarzone i nieklikalne
  const tableSubjects = useMemo(
    () => (showAllSubjects ? [...subjects].sort((a, b) => Number(Boolean(a.outOfScope)) - Number(Boolean(b.outOfScope))) : subjects.filter((s) => !s.outOfScope)),
    [subjects, showAllSubjects],
  );

  const jumpToSubjectShelf = (subjectId: string) => {
    setGradeFilter("all");
    setSubjectFilter((prev) => (prev === subjectId ? null : subjectId));
    document.getElementById("podreczniki")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="home">
      {/* ───── 1. Otwarcie: żywa scena (dziecko, robot, książka i rysunki z lekcji) pod tytułem ───── */}
      <HomeHero
        lessons={data ? data.stats.lessonsWithContent : 609}
        scenes={data ? data.stats.lessonsWithScene : 564}
        terms={glossary ? glossary.entries.length : 100}
        subjects={subjectById}
      />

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

      {/* ───── 3. Próbki lekcji: nie opis, tylko prawdziwe, działające fragmenty ───── */}
      <section className="try-section" aria-labelledby="zobacz">
        <div className="page try-grid">
          <div className="try-copy">
            <h2 id="zobacz">Zobacz na własne oczy</h2>
            <p className="muted">
              To nie zrzuty ekranu, tylko trzy działające fragmenty lekcji. Przesuń suwak, kliknij wycinek koła, najedź
              na podkreślone słowo – tak wygląda w środku każdy temat.
            </p>
            <ol className="try-steps">
              <li>
                <strong>Najpierw ruch.</strong> Zmieniasz jedną rzecz i od razu widzisz, co z tego wynika.
              </li>
              <li>
                <strong>Potem nazwa.</strong> Pojęcie i wzór pojawiają się, gdy wiadomo już, co opisują.
              </li>
              <li>
                <strong>Na końcu sprawdzenie.</strong> Krótkie zadania pokazują, czy to naprawdę zostało w głowie.
              </li>
            </ol>
          </div>
          <div className="try-demo">
            <HomeDemo />
          </div>
        </div>
      </section>

      {/* ───── 4. Półka gotowych podręczników – bezpośrednie wejście klasą i przedmiotem ───── */}
      <section id="podreczniki" className="shelf-section">
        <div className="page">
          <div className="shelf-head">
            <div>
              <h2>Otwórz podręcznik</h2>
              <p className="muted shelf-sub">
                Kliknij swoją klasę i przedmiot – od razu trafiasz do spisu lekcji, bez zakładania konta i bez wybierania
                numeru rozporządzenia.
              </p>
            </div>
            <Link to="/mapa" className="shelf-all-link">
              Pełna mapa projektu →
            </Link>
          </div>

          <div className="shelf-controls">
            <div className="grade-tabs" role="tablist" aria-label="Wybierz klasę">
              {GRADE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={gradeFilter === f.id}
                  className={`grade-tab${gradeFilter === f.id ? " is-active" : ""}`}
                  onClick={() => setGradeFilter(f.id)}
                >
                  <span className="grade-tab-long">{f.label}</span>
                  <span className="grade-tab-short">{f.short}</span>
                </button>
              ))}
            </div>

            {subjectFilter && (
              <button
                type="button"
                className="subject-clear"
                onClick={() => setSubjectFilter(null)}
              >
                Filtr: {subjectById.get(subjectFilter)?.name ?? subjectFilter} ✕
              </button>
            )}
          </div>

          {gradeFilter === "all" && !subjectFilter ? (
            <div className="shelf-directory">
              {groupedByGrade.map((group) => (
                <div key={group.key} className="shelf-row">
                  <div className="shelf-row-grade">
                    <span className="shelf-grade-num">
                      {group.school === "sp" ? `Klasa ${toRoman(group.grade)}` : `Klasa ${group.grade}`}
                    </span>
                    <span className="shelf-grade-school mono">
                      {group.school === "sp" ? "Szkoła podstawowa" : "Liceum · rok bazowy"}
                    </span>
                  </div>
                  <div className={`shelf-row-books${group.items.length === 1 ? " is-single" : ""}`}>
                    {group.items.map((tb) => {
                      const subj = subjectById.get(tb.subjectId);
                      const done = countDone(tb.id);
                      const single = group.items.length === 1;
                      return (
                        <Link
                          key={tb.id}
                          to={textbookHref(tb)}
                          className={`shelf-item${single ? " is-single" : ""}`}
                          style={{ "--el": subjectTint(subj?.color ?? "#c8f257") } as CSSProperties}
                        >
                          <span className="shelf-item-sym" aria-hidden="true">
                            {subj?.symbol ?? tb.title.slice(0, 2)}
                          </span>
                          <span className="shelf-item-main">
                            <strong>{subj?.name ?? tb.title}</strong>
                            {single && <span className="shelf-item-desc">{tb.description}</span>}
                            <span className="shelf-item-meta mono">
                              {tb.lessonsWithContent} {plural(tb.lessonsWithContent, "lekcja", "lekcje", "lekcji")}
                              {tb.lessonsWithScene > 0 && ` · ${tb.lessonsWithScene} scen`}
                              {done > 0 && ` · ukończono ${done}`}
                            </span>
                          </span>
                          <span className="shelf-item-arrow" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="shelf-detail-grid">
              {filteredBooks.map((tb) => {
                const subj = subjectById.get(tb.subjectId);
                const done = countDone(tb.id);
                return (
                  <Link
                    key={tb.id}
                    to={textbookHref(tb)}
                    className="shelf-detail-card"
                    style={{ "--el": subjectTint(subj?.color ?? "#c8f257") } as CSSProperties}
                  >
                    <div className="shelf-detail-top">
                      <span className="shelf-item-sym" aria-hidden="true">
                        {subj?.symbol ?? tb.title.slice(0, 2)}
                      </span>
                      <span className="mono shelf-detail-grade">
                        {tb.school === "sp" ? "SP" : "LO"} · {gradeLabel(tb.school, tb.grade)}
                      </span>
                    </div>
                    <h3>{subj?.name ?? tb.title}</h3>
                    <p className="muted shelf-detail-desc">{tb.description}</p>
                    <div className="shelf-detail-foot">
                      <span className="mono">
                        {tb.lessonsWithContent} {plural(tb.lessonsWithContent, "lekcja", "lekcje", "lekcji")}
                        {tb.lessonsWithScene > 0 && ` · ${tb.lessonsWithScene} ze sceną`}
                        {done > 0 && ` · ✓ ${done}`}
                      </span>
                      <span className="shelf-detail-go">Otwórz →</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="shelf-footnote">
            <p className="muted">
              Zaczynamy od przedmiotów ścisłych i przyrodniczych – tu najtrudniej o intuicyjne wyjaśnienie w ruchu.
              Kolejne przedmioty będą dołączać sukcesywnie.
            </p>
            <div className="shelf-footnote-links">
              <Link to="/mapa">Zobacz mapę pokrycia →</Link>
              <Link to="/nauka">Konfigurator krok po kroku →</Link>
            </div>
          </div>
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
                <Link to="/lekcja/pp2026-sp-7-fizyka/ladunek-i-pole" className="principles-link">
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
                <Link to="/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc" className="principles-link">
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
                Pomocniczy przegląd przedmiotów z polskich podstaw programowych. Cztery przedmioty ścisłe z limonkowym
                znacznikiem mają już kompletne podręczniki; pozostałe otwierają podgląd wymagań w konfiguratorze krok po
                kroku.
              </p>
            </div>
            <div className="aux-actions">
              <div className="segmented" role="group" aria-label="Zakres tabeli przedmiotów">
                <button
                  type="button"
                  aria-pressed={!showAllSubjects}
                  onClick={() => setShowAllSubjects(false)}
                >
                  W planie projektu
                </button>
                <button
                  type="button"
                  aria-pressed={showAllSubjects}
                  onClick={() => setShowAllSubjects(true)}
                >
                  Wszystkie ({subjects.length || 52})
                </button>
              </div>
              <Link to="/nauka" className="btn btn-sm hero-btn-rect">
                Konfigurator krok po kroku →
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
              // przedmiot poza planem portalu: widoczny w pełnym układzie, ale wyłączony
              if (s.outOfScope) {
                return (
                  <div key={s.id} className="periodic-link is-out" title={`${s.name} – poza planem portalu`} aria-disabled="true">
                    <ElementTile subject={s} number={i + 1} size="sm" as="div" disabled />
                  </div>
                );
              }
              return (
                <Link key={s.id} to={`/nauka?subject=${s.id}`} className="periodic-link" title={`${s.name} – ${s.tagline} (otwórz w konfiguratorze)`}>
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
              Twój postęp w lekcjach zapisuje się wyłącznie lokalnie w przeglądarce. Jeśli chcesz sprawdzić konkretny
              rocznik reformy, zawsze masz pod ręką konfigurator krok po kroku.
            </p>
          </div>
          <div className="closing-actions">
            <a href="#podreczniki" className="btn btn-primary hero-btn-rect">
              Wybierz podręcznik ↑
            </a>
            <Link to="/nauka" className="btn hero-btn-rect">
              Konfigurator krok po kroku
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
