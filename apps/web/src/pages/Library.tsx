import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router";
import { gradeLabel, plural, toRoman, type Level, type MapCell, type SchoolId, type Subject, type SubjectGroup } from "@podrecznik/shared";
import { Disclosure } from "../components/Collapse";
import { Segmented } from "../components/Segmented";
import { AppFrame, ICON } from "../components/shell/AppFrame";
import { useShell } from "../components/shell/ShellContext";
import { SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { useCatalog, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import {
  LEVEL_SHORT,
  classHref,
  coverageOf,
  findClass,
  rememberCatalogMode,
  rememberClass,
  rememberedCatalogMode,
  rememberedClass,
  shelfOf,
  shortYear,
  useClasses,
  versionWord,
  type ClassInfo,
  type ClassRef,
  type CoverageBasis,
  type CoverageView,
  type SchoolClasses,
  type ShelfBook,
} from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Library.css";

/**
 * Katalog podręczników (/podreczniki) z dwoma równorzędnymi trybami:
 * 1. „Wszystkie podręczniki” – pełna siatka przedmioty × klasy (na telefonie karty przedmiotów z pigułkami klas),
 *    z 1-klikowym wejściem do dowolnego podręcznika oraz paskiem powrotu do ostatniej lekcji i ostatniej klasy.
 * 2. „Moja klasa” (/podreczniki/:school/:grade) – skupiona półka jednej klasy z bogatymi kartami przedmiotów
 *    i paskiem szybkiego przełączania klas widocznym zawsze u góry.
 *
 * Otwarcie lekcji lub klasy zapamiętuje klasę ucznia, ale NIE zamyka katalogu w jednej klasie;
 * preferencję „Moja klasa” zapisuje dopiero świadome kliknięcie przełącznika trybu.
 */

const SUBJECT_ORDER = ["matematyka", "fizyka", "chemia", "biologia"];
const subjectRank = (id: string) => {
  const i = SUBJECT_ORDER.indexOf(id);
  return i === -1 ? 99 : i;
};

type StageFilter = "all" | SchoolId;
type GroupBucket = "all" | "stem" | "human" | "lang" | "other";

const BUCKET_LABELS: Record<GroupBucket, string> = {
  all: "Wszystkie",
  stem: "Ścisłe i przyrodnicze",
  human: "Humanistyczne i społeczne",
  lang: "Języki",
  other: "Pozostałe",
};

function bucketOf(group: SubjectGroup | undefined): Exclude<GroupBucket, "all"> {
  if (group === "scisle" || group === "przyrodnicze") return "stem";
  if (group === "humanistyczne" || group === "spoleczne" || group === "artystyczne") return "human";
  if (group === "jezykowe") return "lang";
  return "other";
}

const gradeNo = (school: SchoolId, grade: number) => (school === "sp" ? toRoman(grade) : String(grade));
const sameClass = (a: ClassRef | null, b: ClassRef) => a?.school === b.school && a.grade === b.grade;
const shortClassTag = (ref: ClassRef) => (ref.school === "sp" ? toRoman(ref.grade) : `LO ${ref.grade}`);
const lessonsOf = (cell: MapCell, level: Level | null) => cell.textbooks.filter((t) => t.level === level).reduce((x, t) => x + t.lessonsWithContent, 0);

/** Odsyłacz do klasy; wybraną (niedomyślną) podstawę zabiera ze sobą, jeśli tamta klasa też ma do niej lekcje. */
const hrefFor = (c: ClassInfo, wanted: string | null) =>
  classHref(c, wanted && c.versions[0]!.versionId !== wanted && c.versions.some((v) => v.versionId === wanted) ? wanted : null);

/** Wybór klasy w menu bocznym: dwa rzędy kafelków z numerami klas. */
function ClassChips({ schools, current, wanted }: { schools: SchoolClasses[]; current: ClassRef | null; wanted: string | null }) {
  return (
    <>
      {schools.map((s) => (
        <div key={s.school} className="side-section">
          <p className="side-kicker">{s.name}</p>
          <div className="class-chips">
            {s.classes.map((c) => (
              <Link
                key={c.grade}
                to={hrefFor(c, wanted)}
                className="class-chip"
                aria-current={sameClass(current, c) ? "page" : undefined}
                aria-label={gradeLabel(c.school, c.grade)}
                data-tip={`${gradeLabel(c.school, c.grade)} · ${s.school === "sp" ? "szkoła podstawowa" : "liceum"}`}
              >
                {gradeNo(c.school, c.grade)}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function levelKey(ref: ClassRef, subjectId: string) {
  return `pxxi:zakres:${ref.school}-${ref.grade}-${subjectId}`;
}

/**
 * Postęp ucznia i gotowość materiału na jednym pasku: pełny kolor – ukończone tematy, jasny – gotowe lekcje,
 * kreskowany koniec – część materiału klasy, do której lekcji jeszcze nie ma.
 */
function ShelfMeter({ done, lessons, ready, loading }: { done: number; lessons: number; ready: number | null; loading?: boolean }) {
  const pct = loading || ready === null ? null : Math.min(100, Math.round(ready * 100));
  const complete = pct === 100;
  const readyWidth = complete ? 100 : pct === null ? 78 : Math.min(90, Math.max(14, pct));
  return (
    <div className="shelf-meter">
      <div className="shelf-bar" aria-hidden="true">
        <span className="shelf-bar-ready" style={{ width: `${readyWidth}%` }}>
          {done > 0 && <span style={{ width: `${(done / Math.max(1, lessons)) * 100}%` }} />}
        </span>
        {readyWidth < 100 && <span className="shelf-bar-todo" />}
      </div>
      <dl className="shelf-facts">
        <div>
          <dt>Twój postęp</dt>
          <dd>
            {done} z {lessons} {plural(lessons, "tematu", "tematów", "tematów")}
          </dd>
        </div>
        <div
          title={
            pct === null
              ? undefined
              : complete
                ? "Gotowe lekcje obejmują wszystkie wymagania podstawy programowej dla tej klasy."
                : "Tyle wymagań podstawy programowej dla tej klasy obejmują gotowe lekcje. Reszta jest w przygotowaniu."
          }
        >
          <dt>Materiał klasy</dt>
          <dd>{loading ? "…" : pct === null ? "w budowie" : complete ? "komplet" : `gotowy w ${pct}%`}</dd>
        </div>
      </dl>
    </div>
  );
}

/** Karta przedmiotu na półce klasy: animowana ikona, nazwa, zakres (LO), postęp ucznia i gotowość materiału. */
function BookTile({ book, subject, cls, versionId, featured }: { book: ShelfBook; subject?: Subject; cls: ClassRef; versionId: string; featured?: boolean }) {
  const { countDone } = useProgress();
  const last = useLastLesson();
  const [level, setLevelState] = useState<Level | null>(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(levelKey(cls, book.subjectId));
    } catch {
      /* brak pamięci – pierwszy zakres */
    }
    return book.textbooks.find((t) => t.level === stored)?.level ?? book.textbooks[0]!.level;
  });
  const setLevel = (next: Level | null) => {
    setLevelState(next);
    try {
      if (next) localStorage.setItem(levelKey(cls, book.subjectId), next);
    } catch {
      /* zostaje do końca wizyty */
    }
  };
  const tb = book.textbooks.find((t) => t.level === level) ?? book.textbooks[0]!;
  const done = countDone(tb.id);
  const named = book.levels.filter((l): l is Level => l !== null);
  const resume = last && last.textbookId === tb.id ? last : null;

  const toc = useToc({ versionId, school: cls.school, grade: cls.grade, subjectId: book.subjectId, level: tb.level, variant: tb.variant });
  const req = toc.data?.requirements;
  const ready = req && req.total > 0 && req.covered > 0 ? req.covered / req.total : null;

  const levelSwitch = named.length === 1 ? (
    <p className="lib-book-note">zakres {named[0]}</p>
  ) : named.length > 1 && (
    <div className="lib-levels">
      <Segmented role="group" aria-label={`Zakres – ${book.name}`}>
        {named.map((l) => {
          const has = book.textbooks.some((t) => t.level === l);
          return (
            <button key={l} aria-pressed={level === l} disabled={!has} onClick={() => setLevel(l)} title={has ? undefined : "W przygotowaniu"}>
              <span>{LEVEL_SHORT[l]}</span>
              {!has && <small>wkrótce</small>}
            </button>
          );
        })}
      </Segmented>
      <p className="lib-book-note">{level === "rozszerzony" ? "Tematy ponad podstawę – ucz się ich razem z nią." : "Obowiązuje wszystkich."}</p>
    </div>
  );
  const meter = <ShelfMeter done={done} lessons={tb.lessonsWithContent} ready={ready} loading={toc.isLoading} />;
  const style = { "--subject": subject?.color } as CSSProperties;

  if (featured)
    return (
      <li className="lib-book is-featured tinted" style={style}>
        <SubjectIcon subjectId={book.subjectId} size={124} className="lib-book-icon" />
        <div className="lib-book-main">
          <h2>
            <Link to={tb.href} className="lib-book-link">
              {book.name}
            </Link>
          </h2>
          {subject?.tagline && <p className="lib-book-tag">{subject.tagline}</p>}
          {levelSwitch}
          {meter}
        </div>
        <Link to={resume?.href ?? tb.href} className="btn btn-primary lib-book-cta">
          {resume ? (
            <span className="lib-book-cta-text">
              <span>Wróć do lekcji</span>
              <strong>{resume.title}</strong>
            </span>
          ) : (
            "Otwórz podręcznik"
          )}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </li>
    );

  return (
    <li className="lib-book tinted" style={style}>
      <div className="lib-book-top">
        <SubjectIcon subjectId={book.subjectId} size={84} className="lib-book-icon" />
        <span className="lib-book-go" aria-hidden="true">
          →
        </span>
      </div>
      <h2>
        <Link to={tb.href} className="lib-book-link">
          {book.name}
        </Link>
      </h2>
      {subject?.tagline && <p className="lib-book-tag">{subject.tagline}</p>}

      <div className="lib-book-foot">
        {levelSwitch}
        {meter}
      </div>
    </li>
  );
}

/** Siatka jednego etapu (SP lub LO) w trybie „Wszystkie podręczniki” – wersja desktopowa. */
function CatalogMatrix({
  view,
  subjects,
  focusedSubject,
  groupBucket,
  onPickGrade,
}: {
  view: CoverageView;
  subjects: Map<string, Subject>;
  focusedSubject: string | null;
  groupBucket: GroupBucket;
  onPickGrade: (ref: ClassRef, versionId?: string) => void;
}) {
  const { countDone } = useProgress();
  const rows = useMemo(() => {
    const base = [...view.rows].sort((a, b) => subjectRank(a.subjectId) - subjectRank(b.subjectId) || a.name.localeCompare(b.name, "pl"));
    return base.filter((r) => {
      if (focusedSubject && r.subjectId !== focusedSubject) return false;
      if (groupBucket !== "all" && bucketOf(subjects.get(r.subjectId)?.group) !== groupBucket) return false;
      return true;
    });
  }, [view.rows, focusedSubject, groupBucket, subjects]);

  if (rows.length === 0) return null;

  const isLo = view.school === "lo";
  const firstGrade = gradeNo(view.school, view.grades[0]!.grade);
  const lastGrade = gradeNo(view.school, view.grades[view.grades.length - 1]!.grade);

  return (
    <section className="cat-sheet" aria-labelledby={`cat-h-${view.school}`}>
      <header className="cat-sheet-head">
        <div>
          <h2 id={`cat-h-${view.school}`}>{isLo ? "Liceum ogólnokształcące" : "Szkoła podstawowa"}</h2>
          <p className="cat-sheet-sub">
            klasy {firstGrade}–{lastGrade} · {view.books} {plural(view.books, "podręcznik", "podręczniki", "podręczników")} · {view.lessons}{" "}
            {plural(view.lessons, "lekcja", "lekcje", "lekcji")}
          </p>
        </div>
        <ul className="cat-legend" aria-label="Legenda siatki">
          <li>
            <i className="cat-key is-ready" aria-hidden="true" /> gotowe
          </li>
          <li>
            <i className="cat-key is-plan" aria-hidden="true" /> w przygotowaniu
          </li>
          <li>
            <i className="cat-key is-none" aria-hidden="true" /> nie ma w tej klasie
          </li>
        </ul>
      </header>

      <div
        className={`cat-grid${isLo ? " is-lo" : ""}`}
        style={{ "--n": view.grades.length } as CSSProperties}
        role="group"
        aria-label={`Podręczniki: ${isLo ? "liceum" : "szkoła podstawowa"}`}
      >
        <div className="cat-grid-head">
          <span className="cat-corner">{isLo ? "przedmiot i zakres" : "przedmiot"}</span>
          {view.grades.map(({ grade, versionId }) => (
            <button
              key={grade}
              type="button"
              className="cat-grade-btn"
              onClick={() => onPickGrade({ school: view.school, grade }, view.basis === "next" ? versionId : undefined)}
              title={`Otwórz półkę: ${gradeLabel(view.school, grade)}`}
            >
              <small>klasa</small>
              <strong>{gradeNo(view.school, grade)}</strong>
            </button>
          ))}
        </div>

        {rows.map((row) => {
          const subj = subjects.get(row.subjectId);
          return (
            <div
              key={row.subjectId}
              className={`cat-subject tinted${focusedSubject === row.subjectId ? " is-focused" : ""}`}
              style={{ "--subject": subj?.color, "--lines": row.lines.length } as CSSProperties}
            >
              <div className="cat-name">
                <SubjectIcon subjectId={row.subjectId} size={36} still className="cat-icon" />
                <strong>{row.name}</strong>
              </div>
              {row.lines.map((line) => (
                <div key={line.level ?? "all"} className="cat-line">
                  {isLo && (
                    <span className="cat-level" aria-hidden="true">
                      {line.level === "rozszerzony" ? "rozszerzenie" : "podstawa"}
                    </span>
                  )}
                  {line.cells.map((at, i) => {
                    const g = view.grades[i]!.grade;
                    const cell = at?.cell;
                    const where = `${row.name}, ${gradeLabel(view.school, g)}${line.level ? `, zakres ${line.level}` : ""}`;
                    if (!at || !cell) {
                      return (
                        <span key={g} className="cat-cell is-none" aria-hidden="true" title="W tej klasie nie ma tego przedmiotu w tym zakresie">
                          <i />
                        </span>
                      );
                    }
                    const n = lessonsOf(cell, line.level);
                    const href = line.level ? `/podrecznik/${at.versionId}/${view.school}/${g}/${row.subjectId}?level=${line.level}` : (cell.href ?? "#");
                    if (n === 0) {
                      return (
                        <Link
                          key={g}
                          to={href}
                          className="cat-cell is-plan"
                          aria-label={`${where}: w przygotowaniu – zobacz plan tematów`}
                          title="W przygotowaniu – zobacz plan tematów z podstawy programowej"
                        >
                          <span>wkrótce</span>
                        </Link>
                      );
                    }
                    const book = cell.textbooks.find((t) => t.level === line.level && t.lessonsWithContent > 0);
                    const done = book ? countDone(book.id) : 0;
                    return (
                      <Link key={g} to={book?.href ?? href} className="cat-cell is-ready" aria-label={`${where}: ${n} ${plural(n, "lekcja", "lekcje", "lekcji")} – otwórz`}>
                        <strong>{n}</strong>
                        <span>{plural(n, "lekcja", "lekcje", "lekcji")}</span>
                        {done > 0 && <i className="cat-done" style={{ "--p": Math.min(1, done / n) } as CSSProperties} title={`Ukończono ${done} z ${n}`} />}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Widok mobilny trybu „Wszystkie podręczniki”: karty przedmiotów z dużymi pigułkami klas (bez poziomego przewijania). */
function CatalogMobileCards({
  spView,
  loView,
  stageFilter,
  subjects,
  focusedSubject,
  groupBucket,
}: {
  spView: CoverageView | null;
  loView: CoverageView | null;
  stageFilter: StageFilter;
  subjects: Map<string, Subject>;
  focusedSubject: string | null;
  groupBucket: GroupBucket;
}) {
  const { countDone } = useProgress();
  const subjectIds = useMemo(() => {
    const ids = new Set<string>();
    if (stageFilter !== "lo") for (const r of spView?.rows ?? []) ids.add(r.subjectId);
    if (stageFilter !== "sp") for (const r of loView?.rows ?? []) ids.add(r.subjectId);
    return [...ids]
      .filter((id) => {
        if (focusedSubject && id !== focusedSubject) return false;
        if (groupBucket !== "all" && bucketOf(subjects.get(id)?.group) !== groupBucket) return false;
        return true;
      })
      .sort((a, b) => subjectRank(a) - subjectRank(b) || (subjects.get(a)?.name ?? a).localeCompare(subjects.get(b)?.name ?? b, "pl"));
  }, [spView, loView, stageFilter, focusedSubject, groupBucket, subjects]);

  if (subjectIds.length === 0) return null;

  const renderPills = (view: CoverageView, subjectId: string, level: Level | null) => {
    const row = view.rows.find((r) => r.subjectId === subjectId);
    const line = row?.lines.find((l) => l.level === level);
    if (!line) return null;
    const items = line.cells
      .map((at, i) => ({ at, grade: view.grades[i]!.grade }))
      .filter((x): x is { at: NonNullable<typeof x.at>; grade: number } => Boolean(x.at));
    if (items.length === 0) return null;
    return (
      <div className="cat-m-pills">
        {items.map(({ at, grade }) => {
          const n = lessonsOf(at.cell, level);
          const href = level ? `/podrecznik/${at.versionId}/${view.school}/${grade}/${subjectId}?level=${level}` : (at.cell.href ?? "#");
          const book = at.cell.textbooks.find((t) => t.level === level && t.lessonsWithContent > 0);
          const done = book ? countDone(book.id) : 0;
          if (n === 0) {
            return (
              <Link key={grade} to={href} className="cat-m-pill is-plan">
                <strong>kl. {gradeNo(view.school, grade)}</strong>
                <small>wkrótce</small>
              </Link>
            );
          }
          return (
            <Link key={grade} to={book?.href ?? href} className="cat-m-pill is-ready">
              <strong>kl. {gradeNo(view.school, grade)}</strong>
              <small>{n}</small>
              {done > 0 && <i className="cat-done" style={{ "--p": Math.min(1, done / n) } as CSSProperties} />}
            </Link>
          );
        })}
      </div>
    );
  };

  return (
    <div className="cat-mobile">
      {subjectIds.map((subjectId) => {
        const subj = subjects.get(subjectId);
        const spRow = stageFilter !== "lo" ? spView?.rows.find((r) => r.subjectId === subjectId) : undefined;
        const loRow = stageFilter !== "sp" ? loView?.rows.find((r) => r.subjectId === subjectId) : undefined;
        return (
          <article key={subjectId} className="cat-m-card tinted" style={{ "--subject": subj?.color } as CSSProperties}>
            <header className="cat-m-head">
              <SubjectIcon subjectId={subjectId} size={42} still />
              <div>
                <h2>{subj?.name ?? subjectId}</h2>
                {subj?.tagline && <p>{subj.tagline}</p>}
              </div>
            </header>
            {spView && spRow && (
              <div className="cat-m-group">
                <p className="cat-m-label">Szkoła podstawowa</p>
                {renderPills(spView, subjectId, null)}
              </div>
            )}
            {loView &&
              loRow &&
              loRow.lines.map((line) => (
                <div key={line.level ?? "all"} className="cat-m-group">
                  <p className="cat-m-label">Liceum · {line.level === "rozszerzony" ? "rozszerzenie" : "podstawa"}</p>
                  {renderPills(loView, subjectId, line.level)}
                </div>
              ))}
          </article>
        );
      })}
    </div>
  );
}

export function LibraryPage() {
  const params = useParams();
  const [search, setSearch] = useSearchParams();
  const navigate = useNavigate();
  const { openSearch } = useShell();
  const { schools, map, loading } = useClasses();
  const { data: catalog } = useCatalog();
  const last = useLastLesson();
  const subjects = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);

  const current: ClassRef | null =
    (params.school === "sp" || params.school === "lo") && params.grade ? { school: params.school, grade: Number(params.grade) } : null;
  const mine = useMemo(() => rememberedClass(), [params.school, params.grade]);

  // zapisujemy klasę w historii (do paska „Wróć do nauki” i szybkich pigułek), ale NIE zmieniamy trybu katalogu
  useEffect(() => {
    if (current) rememberClass(current);
  }, [current?.school, current?.grade]);

  const explicitAll = search.get("widok") === "wszystkie";
  const focusedSubject = search.get("przedmiot");
  const urlStage = search.get("szkola");
  const [stageFilter, setStageFilter] = useState<StageFilter>(urlStage === "sp" || urlStage === "lo" ? urlStage : "all");
  const [basis, setBasis] = useState<CoverageBasis>(search.get("podstawa") === "nowa" ? "next" : "current");
  const [groupBucket, setGroupBucket] = useState<GroupBucket>("all");

  // jeśli użytkownik wcześniej świadomie przełączył katalog na tryb „Moja klasa” i wchodzi na czyste /podreczniki,
  // przenosimy go prosto na półkę jego klasy (ale ?widok=wszystkie lub ?przedmiot= zawsze otwiera pełny przegląd)
  const preferredMode = rememberedCatalogMode();
  const shouldAutoOpenClass = !current && !explicitAll && !focusedSubject && !urlStage && preferredMode === "klasa" && Boolean(mine);

  const fallbackClass: ClassRef = useMemo(() => {
    if (mine && findClass(schools, mine)) return mine;
    const first = schools[0]?.classes[0];
    return first ? { school: first.school, grade: first.grade } : { school: "sp", grade: 4 };
  }, [mine, schools]);

  const switchToAll = () => {
    rememberCatalogMode("wszystkie");
    if (current) navigate("/podreczniki?widok=wszystkie");
    else if (focusedSubject) setSearch({}, { replace: true });
  };

  const switchToClass = (ref?: ClassRef, versionId?: string) => {
    rememberCatalogMode("klasa");
    const target = ref ?? current ?? fallbackClass;
    navigate(classHref(target, versionId));
  };

  const school = current ? schools.find((s) => s.school === current.school) : undefined;
  const info = findClass(schools, current);
  const wanted = search.get("podstawa");
  const active = info?.versions.find((v) => v.versionId === wanted) ?? info?.versions[0];
  const chooseVersion = (versionId: string) => setSearch(versionId === info?.versions[0]?.versionId ? {} : { podstawa: versionId }, { replace: true });
  const shelf = useMemo(
    () => (current ? shelfOf(map, current, active?.versionId) : { ready: [], upcoming: [] }),
    [map, current?.school, current?.grade, active?.versionId],
  );

  // dane do trybu „Wszystkie podręczniki”
  const spView = useMemo(() => coverageOf(map, schools, "sp", basis), [map, schools, basis]);
  const loView = useMemo(() => coverageOf(map, schools, "lo", basis), [map, schools, basis]);
  const hasOtherBasis = Boolean(spView?.hasOther || loView?.hasOther);
  const totalReadyBooks = (spView?.books ?? 0) + (loView?.books ?? 0);
  const totalReadyLessons = (spView?.lessons ?? 0) + (loView?.lessons ?? 0);

  // pasek szybkiego wejścia w przedmioty zapamiętanej klasy (w trybie „Wszystkie podręczniki”)
  const mineInfo = useMemo(() => findClass(schools, mine), [schools, mine]);
  const mineShelf = useMemo(
    () => (mine && mineInfo ? shelfOf(map, mine, mineInfo.versions[0]?.versionId) : { ready: [], upcoming: [] }),
    [map, mine, mineInfo],
  );

  // grupy przedmiotowe aktywują się automatycznie, gdy w katalogu będzie ponad 6 przedmiotów
  const allReadySubjectIds = useMemo(() => {
    const ids = new Set<string>();
    for (const r of spView?.rows ?? []) ids.add(r.subjectId);
    for (const r of loView?.rows ?? []) ids.add(r.subjectId);
    return ids;
  }, [spView, loView]);
  const availableBuckets = useMemo(() => {
    if (allReadySubjectIds.size <= 6) return [] as GroupBucket[];
    const set = new Set<GroupBucket>(["all"]);
    for (const id of allReadySubjectIds) set.add(bucketOf(subjects.get(id)?.group));
    return [...set];
  }, [allReadySubjectIds, subjects]);

  const title = current ? gradeLabel(current.school, current.grade) : "Podręczniki";
  useDocumentTitle(current ? `${title[0]!.toUpperCase()}${title.slice(1)} – podręczniki` : "Podręczniki");

  if (shouldAutoOpenClass && mine) {
    return <Navigate to={classHref(mine)} replace />;
  }

  const side = (
    <>
      {current && (
        <Link to="/podreczniki?widok=wszystkie" className="side-back" onClick={() => rememberCatalogMode("wszystkie")} data-tip="Wszystkie podręczniki">
          {ICON.back}
          <span>Wszystkie podręczniki</span>
        </Link>
      )}
      <ClassChips schools={schools} current={current} wanted={current ? wanted : null} />
    </>
  );

  const year = school ? shortYear(school.year) : shortYear(spView?.year ?? loView?.year ?? "");
  const versionNote = !active
    ? null
    : active.inForce
      ? `W roku szkolnym ${year} ${title} uczy się według tej podstawy.`
      : active.since
        ? `Według tej podstawy ${title} będzie się uczyć od roku szkolnego ${shortYear(active.since)}.${active.draft ? " To na razie projekt – może się jeszcze zmienić." : ""}`
        : null;

  const classLabelForToggle = current ? shortClassTag(current) : mine ? shortClassTag(mine) : null;

  const topBar = (
    <div className="lib-topbar">
      <Segmented className="segmented lib-mode-switch" role="group" aria-label="Tryb widoku podręczników">
        <button type="button" aria-pressed={!current} onClick={switchToAll}>
          Wszystkie podręczniki
        </button>
        <button type="button" aria-pressed={Boolean(current)} onClick={() => switchToClass()}>
          Moja klasa{classLabelForToggle ? ` (${classLabelForToggle})` : ""}
        </button>
      </Segmented>
      <button type="button" className="lib-search-btn" onClick={openSearch} aria-label="Szukaj lekcji i tematów (Ctrl+K)">
        {ICON.search}
        <span>Szukaj lekcji lub tematu…</span>
        <kbd>⌘K</kbd>
      </button>
    </div>
  );

  const focusedSubjObj = focusedSubject ? subjects.get(focusedSubject) : undefined;

  const body = loading ? (
    <div className="lib">
      {topBar}
      <div className="skeleton" style={{ height: 140 }} />
      <div className="skeleton" style={{ height: 420 }} />
    </div>
  ) : !current ? (
    <div className="lib">
      {topBar}

      <header className="lib-hero is-compact">
        <h1>Podręczniki</h1>
        <p className="lib-lead">
          {totalReadyBooks > 0
            ? `Dziś gotowe: ${totalReadyBooks} ${plural(totalReadyBooks, "podręcznik", "podręczniki", "podręczników")} i ${totalReadyLessons} ${plural(totalReadyLessons, "lekcja", "lekcje", "lekcji")}. Kliknij liczbę lekcji, żeby otworzyć przedmiot, albo numer klasy, żeby przejść na jej półkę.`
            : "Wybierz dowolny przedmiot i klasę, żeby otworzyć spis tematów."}
        </p>
      </header>

      {(last || (mine && mineShelf.ready.length > 0)) && (
        <section className="lib-personal" aria-label="Szybki powrót do nauki">
          {last && (
            <Link to={last.href} className="lib-resume">
              <span className="lib-resume-icon" aria-hidden="true">
                {ICON.play}
              </span>
              <span className="lib-resume-text">
                <span>Wróć do nauki</span>
                <strong>{last.title}</strong>
                <small>{last.bookLabel}</small>
              </span>
              <span className="lib-resume-go" aria-hidden="true">
                Otwórz →
              </span>
            </Link>
          )}
          {mine && mineShelf.ready.length > 0 && (
            <div className="lib-mine-strip">
              <span className="lib-mine-label">Twoja klasa ({gradeLabel(mine.school, mine.grade)}):</span>
              <div className="lib-mine-pills">
                {mineShelf.ready.map((b) => {
                  const sObj = subjects.get(b.subjectId);
                  return (
                    <Link
                      key={b.subjectId}
                      to={b.textbooks[0]!.href}
                      className="lib-mine-pill tinted"
                      style={{ "--subject": sObj?.color } as CSSProperties}
                    >
                      <SubjectIcon subjectId={b.subjectId} size={20} still />
                      <span>{b.name}</span>
                    </Link>
                  );
                })}
                <button type="button" className="lib-mine-shelf-btn" onClick={() => switchToClass(mine)}>
                  Półka klasy →
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {focusedSubject && (
        <div className="lib-focus-bar">
          <span>
            Wybrany przedmiot: <strong>{focusedSubjObj?.name ?? focusedSubject}</strong>
          </span>
          <button type="button" className="btn btn-sm" onClick={() => setSearch({}, { replace: true })}>
            Pokaż wszystkie przedmioty
          </button>
        </div>
      )}

      <div className="lib-filters">
        <Segmented role="group" aria-label="Etap szkoły">
          <button type="button" aria-pressed={stageFilter === "all"} onClick={() => setStageFilter("all")}>
            Wszystkie
          </button>
          <button type="button" aria-pressed={stageFilter === "sp"} onClick={() => setStageFilter("sp")}>
            Szkoła podstawowa
          </button>
          <button type="button" aria-pressed={stageFilter === "lo"} onClick={() => setStageFilter("lo")}>
            Liceum
          </button>
        </Segmented>

        {availableBuckets.length > 0 && (
          <div className="lib-buckets" role="group" aria-label="Dziedzina przedmiotów">
            {availableBuckets.map((b) => (
              <button key={b} type="button" className={`lib-bucket${groupBucket === b ? " is-active" : ""}`} aria-pressed={groupBucket === b} onClick={() => setGroupBucket(b)}>
                {BUCKET_LABELS[b]}
              </button>
            ))}
          </div>
        )}

        {hasOtherBasis && (
          <div className="lib-basis-quiet">
            <span className="lib-basis-text">
              {basis === "current" ? `Podstawa: obecna (${year})` : "Podgląd: nowa podstawa programowa"}
            </span>
            <button
              type="button"
              className="lib-basis-btn"
              onClick={() => setBasis((b) => (b === "current" ? "next" : "current"))}
            >
              {basis === "current" ? "Zobacz nową podstawę" : "Wróć do obecnej"}
            </button>
          </div>
        )}
      </div>

      {basis === "next" && (
        <p className="lib-basis-banner">
          Oglądasz podręczniki do nowej podstawy programowej (wchodzi rocznikami od kolejnych lat szkolnych; dla liceum to na razie projekt).{" "}
          <button type="button" onClick={() => setBasis("current")}>
            Przełącz na podstawę obowiązującą w roku {year}
          </button>
        </p>
      )}

      <div className="cat-desktop">
        {stageFilter !== "lo" && spView && (
          <CatalogMatrix
            view={spView}
            subjects={subjects}
            focusedSubject={focusedSubject}
            groupBucket={groupBucket}
            onPickGrade={(ref, vId) => switchToClass(ref, vId)}
          />
        )}
        {stageFilter !== "sp" && loView && (
          <CatalogMatrix
            view={loView}
            subjects={subjects}
            focusedSubject={focusedSubject}
            groupBucket={groupBucket}
            onPickGrade={(ref, vId) => switchToClass(ref, vId)}
          />
        )}
      </div>

      <CatalogMobileCards
        spView={spView}
        loView={loView}
        stageFilter={stageFilter}
        subjects={subjects}
        focusedSubject={focusedSubject}
        groupBucket={groupBucket}
      />

      <p className="lib-foot">
        Nie wiesz, która podstawa programowa obowiązuje Twoją klasę? <Link to="/wersje">Sprawdź w harmonogramie podstaw →</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/mapa">Stan prac nad projektem →</Link>
      </p>
    </div>
  ) : (
    <div className="lib">
      {topBar}

      <header className="lib-hero is-compact">
        <p className="lib-over">{school?.name ?? (current.school === "sp" ? "Szkoła podstawowa" : "Liceum ogólnokształcące")}</p>
        <h1>{`${title[0]!.toUpperCase()}${title.slice(1)}`}</h1>
        <p className="lib-lead">
          {active
            ? `${active.subjects} ${plural(active.subjects, "podręcznik", "podręczniki", "podręczników")}, ${active.lessons} ${plural(active.lessons, "temat", "tematy", "tematów")} – wybierz przedmiot.`
            : "W tej klasie nie ma jeszcze lekcji."}
        </p>
        {/* Pasek klas widoczny zawsze u góry – zarówno na komputerze, jak i na telefonie */}
        <nav className="lib-class-bar" aria-label="Wybierz klasę">
          {schools.map((s) => (
            <div key={s.school} className="lib-class-group">
              <span className="lib-class-group-name">{s.school === "sp" ? "SP" : "LO"}</span>
              <span className="class-chips">
                {s.classes.map((c) => (
                  <Link
                    key={c.grade}
                    to={hrefFor(c, wanted)}
                    className="class-chip"
                    aria-current={sameClass(current, c) ? "page" : undefined}
                    aria-label={gradeLabel(c.school, c.grade)}
                  >
                    {gradeNo(c.school, c.grade)}
                  </Link>
                ))}
              </span>
            </div>
          ))}
        </nav>
      </header>

      {info && active && (info.versions.length > 1 || !active.inForce) && (
        <div className="lib-version">
          {info.versions.length > 1 && (
            <>
              <span className="lib-version-label" id="lib-version-label">
                Podstawa programowa
              </span>
              <Segmented role="group" aria-labelledby="lib-version-label">
                {info.versions.map((v) => (
                  <button key={v.versionId} aria-pressed={v === active} onClick={() => chooseVersion(v.versionId)}>
                    {versionWord(v)}
                    {(v.inForce || v.since) && (
                      <small>
                        <span className="lib-version-sep"> · </span>
                        {v.inForce ? year : `od ${shortYear(v.since!)}`}
                      </small>
                    )}
                  </button>
                ))}
              </Segmented>
            </>
          )}
          {versionNote && <p className="lib-version-note">{versionNote}</p>}
        </div>
      )}

      {shelf.ready.length > 0 && active ? (
        <ul className="lib-books">
          {shelf.ready.map((b) => (
            <BookTile
              key={`${current.school}-${current.grade}-${active.versionId}-${b.subjectId}`}
              book={b}
              subject={subjects.get(b.subjectId)}
              cls={current}
              versionId={active.versionId}
              featured={shelf.ready.length === 1}
            />
          ))}
        </ul>
      ) : (
        <p className="empty">W tej klasie nie ma jeszcze podręczników z lekcjami.</p>
      )}

      {shelf.upcoming.length > 0 && (
        <Disclosure
          key={`${current.school}-${current.grade}-${active?.versionId}`}
          className="lib-upcoming"
          defaultOpen={shelf.ready.length <= 2}
          summary={`W przygotowaniu: ${shelf.upcoming.length} ${plural(shelf.upcoming.length, "przedmiot", "przedmioty", "przedmiotów")}`}
        >
          <ul>
            {shelf.upcoming.map((u) => (
              <li key={u.subjectId}>
                <SubjectIcon subjectId={u.subjectId} size={30} still />
                {u.name}
              </li>
            ))}
          </ul>
        </Disclosure>
      )}

      <p className="lib-foot">
        <Link to="/podreczniki?widok=wszystkie" onClick={() => rememberCatalogMode("wszystkie")}>
          ← Wszystkie podręczniki (pełna siatka)
        </Link>
        <span aria-hidden="true"> · </span>
        <Link to="/wersje">Podstawy programowe →</Link>
      </p>
    </div>
  );

  return (
    <AppFrame
      side={side}
      inCatalog={!current}
      back={current ? { to: "/podreczniki?widok=wszystkie", label: "Wszystkie podręczniki" } : undefined}
      bar={{
        where: current ? (school?.name ?? "Podręczniki") : "Podręcznik XXI",
        now: current ? `${title[0]!.toUpperCase()}${title.slice(1)}` : "Wszystkie podręczniki",
      }}
    >
      {body}
    </AppFrame>
  );
}
