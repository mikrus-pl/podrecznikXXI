import { Segmented } from "../components/Segmented";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { gradeLabel, plural, toRoman, type Level, type SchoolId, type Subject } from "@podrecznik/shared";
import { Disclosure } from "../components/Collapse";
import { AppFrame, ICON } from "../components/shell/AppFrame";
import { SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { useCatalog, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import {
  LEVEL_SHORT,
  classHref,
  findClass,
  rememberClass,
  rememberedClass,
  shelfOf,
  shortYear,
  useClasses,
  versionWord,
  type ClassInfo,
  type ClassRef,
  type SchoolClasses,
  type ShelfBook,
} from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Library.css";

/**
 * Wejście do nauki: najpierw klasa, potem półka z przedmiotami tej klasy. W liceum przedmiot może mieć dwa zakresy –
 * przełącznik „Podstawa / Rozszerzenie” jest na karcie przedmiotu. Wybraną klasę pamiętamy na urządzeniu.
 *
 * Półka pokazuje podręczniki do podstawy programowej, która w tym roku szkolnym obowiązuje daną klasę. Jeśli klasa ma
 * też lekcje do innej podstawy (nowej, która obejmie ją w kolejnych latach), nad półką jest przełącznik – wybór siedzi
 * w adresie (`?podstawa=pp2026`), więc da się go podać dalej.
 */

const gradeNo = (school: SchoolId, grade: number) => (school === "sp" ? toRoman(grade) : String(grade));
const sameClass = (a: ClassRef | null, b: ClassRef) => a?.school === b.school && a.grade === b.grade;

/** Odsyłacz do klasy; wybraną (niedomyślną) podstawę zabiera ze sobą, jeśli tamta klasa też ma do niej lekcje. */
const hrefFor = (c: ClassInfo, wanted: string | null) =>
  classHref(c, wanted && c.versions[0]!.versionId !== wanted && c.versions.some((v) => v.versionId === wanted) ? wanted : null);

/** Wybór klasy w menu bocznym: dwa rzędy „kafelków” z numerami klas. */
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
 * kreskowany koniec – część materiału klasy, do której lekcji jeszcze nie ma. Przy komplecie kreskowana część znika,
 * a drugi wiersz mówi „komplet”.
 */
function ShelfMeter({ done, lessons, ready, loading }: { done: number; lessons: number; ready: number | null; loading?: boolean }) {
  const pct = loading || ready === null ? null : Math.min(100, Math.round(ready * 100));
  const complete = pct === 100;
  // kreskowany koniec ma być widoczny także przy 97% – dlatego jasna część nie dochodzi do końca toru
  // gdy nie wiadomo, ile materiału jest gotowe („w budowie”), kreskowany koniec ma stałą długość – jest znakiem, nie miarą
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

/** Karta przedmiotu na półce: animowana ikona, nazwa, a pod spodem zakres (liceum), postęp ucznia i gotowość materiału. */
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

  // Gotowość materiału: jaką część wymagań podstawy dla tej klasy obejmują lekcje z treścią. Liczy to spis tematów
  // (ten sam, który otworzy się po kliknięciu karty). Zero przy istniejących lekcjach znaczy „nie wiadomo”, nie „nic”.
  const toc = useToc({ versionId, school: cls.school, grade: cls.grade, subjectId: book.subjectId, level: tb.level, variant: tb.variant });
  const req = toc.data?.requirements;
  const ready = req && req.total > 0 && req.covered > 0 ? req.covered / req.total : null;

  const levelSwitch = named.length === 1 ? (
    // liceum, klasa z jednym zakresem: bez przełącznika, ale z podpisem, którego zakresu jest podręcznik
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

export function LibraryPage() {
  const params = useParams();
  const [search, setSearch] = useSearchParams();
  const { schools, map, loading } = useClasses();
  const { data: catalog } = useCatalog();
  const last = useLastLesson();
  const subjects = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);

  const current: ClassRef | null =
    (params.school === "sp" || params.school === "lo") && params.grade ? { school: params.school, grade: Number(params.grade) } : null;
  const mine = useMemo(() => rememberedClass(), [params.school, params.grade]);
  useEffect(() => {
    if (current) rememberClass(current);
  }, [current?.school, current?.grade]);

  const school = current ? schools.find((s) => s.school === current.school) : undefined;
  const info = findClass(schools, current);
  // podstawa: z adresu, a bez niego ta, która obowiązuje klasę w tym roku szkolnym
  const wanted = search.get("podstawa");
  const active = info?.versions.find((v) => v.versionId === wanted) ?? info?.versions[0];
  const chooseVersion = (versionId: string) => setSearch(versionId === info?.versions[0]?.versionId ? {} : { podstawa: versionId }, { replace: true });
  const shelf = useMemo(
    () => (current ? shelfOf(map, current, active?.versionId) : { ready: [], upcoming: [] }),
    [map, current?.school, current?.grade, active?.versionId],
  );
  const title = current ? gradeLabel(current.school, current.grade) : "Podręczniki";
  useDocumentTitle(current ? `${title[0]!.toUpperCase()}${title.slice(1)} – podręczniki` : "Podręczniki");

  const side = <ClassChips schools={schools} current={current} wanted={wanted} />;

  const year = school ? shortYear(school.year) : "";
  const versionNote = !active
    ? null
    : active.inForce
      ? `W roku szkolnym ${year} ${title} uczy się według tej podstawy.`
      : active.since
        ? `Według tej podstawy ${title} będzie się uczyć od roku szkolnego ${shortYear(active.since)}.${active.draft ? " To na razie projekt – może się jeszcze zmienić." : ""}`
        : null;

  const body = loading ? (
    <div className="lib">
      <div className="skeleton" style={{ height: 180 }} />
      <div className="skeleton" style={{ height: 420 }} />
    </div>
  ) : !current ? (
    <div className="lib">
      <header className="lib-hero">
        <p className="lib-over">Podręcznik XXI</p>
        <h1>W której jesteś klasie?</h1>
        <p className="lib-lead">Wybierz klasę – zobaczysz swoje przedmioty. Wybór zapamiętamy na tym urządzeniu, bez konta.</p>
      </header>
      {last && (
        <Link to={last.href} className="lib-resume">
          <span className="lib-resume-icon" aria-hidden="true">
            {ICON.play}
          </span>
          <span className="lib-resume-text">
            <span>Kontynuuj ostatnią lekcję</span>
            <strong>{last.title}</strong>
            <small>{last.bookLabel}</small>
          </span>
          <span className="lib-resume-go" aria-hidden="true">
            Otwórz →
          </span>
        </Link>
      )}
      {schools.map((s) => (
        <section key={s.school} className="lib-group">
          <h2 className="lib-group-title">{s.name}</h2>
          <ul className="lib-grades">
            {s.classes.map((c) => (
              <li key={c.grade}>
                <Link to={classHref(c)} className={`lib-grade${sameClass(mine, c) ? " is-mine" : ""}`}>
                  <span className="lib-grade-no" aria-hidden="true">
                    {gradeNo(c.school, c.grade)}
                  </span>
                  <span className="lib-grade-text">
                    <strong>{gradeLabel(c.school, c.grade)}</strong>
                    <span>
                      {c.subjects} {plural(c.subjects, "przedmiot", "przedmioty", "przedmiotów")} · {c.lessons} {plural(c.lessons, "temat", "tematy", "tematów")}
                    </span>
                  </span>
                  {sameClass(mine, c) && <span className="lib-grade-mine">Ostatnio tutaj</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="lib-foot">
        Szukasz innej podstawy programowej albo przedmiotu w przygotowaniu? <Link to="/mapa">Pełna mapa projektu →</Link>
      </p>
    </div>
  ) : (
    <div className="lib">
      <header className="lib-hero">
        <p className="lib-over">{school?.name ?? (current.school === "sp" ? "Szkoła podstawowa" : "Liceum ogólnokształcące")}</p>
        <h1>{`${title[0]!.toUpperCase()}${title.slice(1)}`}</h1>
        <p className="lib-lead">
          {active
            ? `Wybierz przedmiot: ${active.subjects} ${plural(active.subjects, "podręcznik", "podręczniki", "podręczników")}, ${active.lessons} ${plural(active.lessons, "temat", "tematy", "tematów")}.`
            : "W tej klasie nie ma jeszcze lekcji."}
        </p>
        {/* telefon i tablet: menu boczne jest w szufladzie, więc zmiana klasy stoi też tutaj */}
        <nav className="lib-switch" aria-label="Zmień klasę">
          {schools.map((s) => (
            <span key={s.school} className="class-chips">
              {s.classes.map((c) => (
                <Link key={c.grade} to={hrefFor(c, wanted)} className="class-chip" aria-current={sameClass(current, c) ? "page" : undefined} aria-label={gradeLabel(c.school, c.grade)}>
                  {gradeNo(c.school, c.grade)}
                </Link>
              ))}
            </span>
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
        <Link to="/podreczniki">← Wszystkie klasy</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/mapa">Pełna mapa projektu i inne podstawy programowe →</Link>
      </p>
    </div>
  );

  return (
    <AppFrame
      side={side}
      library={current ? "/podreczniki" : "/"}
      libraryLabel={current ? "Wszystkie klasy" : "Strona główna"}
      bar={{ where: current ? (school?.name ?? "podręczniki") : "Podręcznik XXI", now: current ? `${title[0]!.toUpperCase()}${title.slice(1)}` : "Wybierz klasę" }}
    >
      {body}
    </AppFrame>
  );
}
