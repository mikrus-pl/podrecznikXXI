import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router";
import { gradeLabel, plural, toRoman, type Level, type SchoolId, type Subject } from "@podrecznik/shared";
import { AppFrame } from "../components/shell/AppFrame";
import { useCatalog, useProjectMap } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LEVEL_SHORT, classHref, listClasses, rememberClass, rememberedClass, shelfOf, type ClassRef, type SchoolClasses, type ShelfBook } from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Library.css";

/**
 * Wejście do nauki: najpierw klasa, potem półka z przedmiotami tej klasy. W liceum przedmiot może mieć dwa zakresy –
 * przełącznik „Podstawa / Rozszerzenie” jest na karcie przedmiotu. Wybraną klasę pamiętamy na urządzeniu.
 */

const gradeNo = (school: SchoolId, grade: number) => (school === "sp" ? toRoman(grade) : String(grade));
const sameClass = (a: ClassRef | null, b: ClassRef) => a?.school === b.school && a.grade === b.grade;

/** Wybór klasy w menu bocznym: dwa rzędy „kafelków” z numerami klas. */
function ClassChips({ schools, current }: { schools: SchoolClasses[]; current: ClassRef | null }) {
  return (
    <>
      {schools.map((s) => (
        <div key={s.school} className="side-section">
          <p className="side-kicker">{s.name}</p>
          <div className="class-chips">
            {s.classes.map((c) => (
              <Link
                key={c.grade}
                to={classHref(c)}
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

/** Karta przedmiotu na półce: symbol, nazwa, zakres (liceum), postęp. Cała karta prowadzi do spisu tematów. */
function BookTile({ book, subject, cls, featured }: { book: ShelfBook; subject?: Subject; cls: ClassRef; featured?: boolean }) {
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

  const levelSwitch =
    named.length > 1 ? (
      <div className="lib-levels">
        <div className="segmented" role="group" aria-label={`Zakres – ${book.name}`}>
          {named.map((l) => {
            const has = book.textbooks.some((t) => t.level === l);
            return (
              <button key={l} aria-pressed={level === l} disabled={!has} onClick={() => setLevel(l)} title={has ? undefined : "W przygotowaniu"}>
                {LEVEL_SHORT[l]}
                {!has && <small> · wkrótce</small>}
              </button>
            );
          })}
        </div>
        <p className="lib-book-note">{level === "rozszerzony" ? "Tematy ponad zakres podstawowy – ucz się ich razem z podstawą." : "To, co obowiązuje wszystkich."}</p>
      </div>
    ) : (
      named.length === 1 && <p className="lib-book-note">zakres {named[0]}</p>
    );

  if (featured)
    return (
      <li className="lib-book is-featured tinted" style={{ "--subject": subject?.color } as CSSProperties}>
        <span className="lib-book-tile" aria-hidden="true">
          {subject?.symbol ?? "?"}
        </span>
        <div className="lib-book-main">
          <h2>
            <Link to={tb.href} className="lib-book-link">
              {book.name}
            </Link>
          </h2>
          {subject?.tagline && <p className="lib-book-tag">{subject.tagline}</p>}
          {levelSwitch}
          <span className="book-progress">
            <span className="book-bar" aria-hidden="true">
              <span style={{ width: `${(done / Math.max(1, tb.lessonsWithContent)) * 100}%` }} />
            </span>
            <span>
              {done} z {tb.lessonsWithContent} {plural(tb.lessonsWithContent, "tematu", "tematów", "tematów")}
            </span>
          </span>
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
    <li className="lib-book tinted" style={{ "--subject": subject?.color } as CSSProperties}>
      <div className="lib-book-top">
        <span className="lib-book-tile" aria-hidden="true">
          {subject?.symbol ?? "?"}
        </span>
        <span className="lib-book-count">
          {tb.lessonsWithContent} {plural(tb.lessonsWithContent, "temat", "tematy", "tematów")}
        </span>
      </div>
      <h2>
        <Link to={tb.href} className="lib-book-link">
          {book.name}
        </Link>
      </h2>
      {subject?.tagline && <p className="lib-book-tag">{subject.tagline}</p>}

      {levelSwitch}

      <div className="lib-book-foot">
        <span className="book-progress">
          <span className="book-bar" aria-hidden="true">
            <span style={{ width: `${(done / Math.max(1, tb.lessonsWithContent)) * 100}%` }} />
          </span>
          <span>{done > 0 ? `${done} z ${tb.lessonsWithContent}` : "zacznij"}</span>
        </span>
        <span className="lib-book-go" aria-hidden="true">
          →
        </span>
      </div>
    </li>
  );
}

export function LibraryPage() {
  const params = useParams();
  const map = useProjectMap();
  const { data: catalog } = useCatalog();
  const last = useLastLesson();
  const schools = useMemo(() => listClasses(map.data), [map.data]);
  const subjects = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);

  const current: ClassRef | null =
    (params.school === "sp" || params.school === "lo") && params.grade ? { school: params.school, grade: Number(params.grade) } : null;
  const mine = useMemo(() => rememberedClass(), [params.school, params.grade]);
  useEffect(() => {
    if (current) rememberClass(current);
  }, [current?.school, current?.grade]);

  const school = current ? schools.find((s) => s.school === current.school) : undefined;
  const info = school?.classes.find((c) => c.grade === current?.grade);
  const shelf = useMemo(() => (current ? shelfOf(schools, current) : { ready: [], upcoming: [] }), [schools, current?.school, current?.grade]);
  const title = current ? gradeLabel(current.school, current.grade) : "Podręczniki";
  useDocumentTitle(current ? `${title[0]!.toUpperCase()}${title.slice(1)} – podręczniki` : "Podręczniki");

  const resume = last && (
    <Link to={last.href} className="side-resume" data-tip={`Wróć do lekcji: ${last.title}`}>
      <span className="side-resume-icon" aria-hidden="true">
        ↩
      </span>
      <span className="side-resume-text">
        <span>Ostatnio</span>
        <strong>{last.title}</strong>
        <small>{last.bookLabel}</small>
      </span>
    </Link>
  );
  const side = (
    <>
      <ClassChips schools={schools} current={current} />
      {resume}
    </>
  );

  const body = map.isLoading ? (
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
                  {sameClass(mine, c) && <span className="lib-grade-mine">Twoja klasa</span>}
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
          {info
            ? `Wybierz przedmiot: ${info.subjects} ${plural(info.subjects, "podręcznik", "podręczniki", "podręczników")}, ${info.lessons} ${plural(info.lessons, "temat", "tematy", "tematów")}.`
            : "W tej klasie nie ma jeszcze lekcji."}
        </p>
        {/* telefon i tablet: menu boczne jest w szufladzie, więc zmiana klasy stoi też tutaj */}
        <nav className="lib-switch" aria-label="Zmień klasę">
          {schools.map((s) => (
            <span key={s.school} className="class-chips">
              {s.classes.map((c) => (
                <Link key={c.grade} to={classHref(c)} className="class-chip" aria-current={sameClass(current, c) ? "page" : undefined} aria-label={gradeLabel(c.school, c.grade)}>
                  {gradeNo(c.school, c.grade)}
                </Link>
              ))}
            </span>
          ))}
        </nav>
      </header>

      {shelf.ready.length > 0 ? (
        <ul className="lib-books">
          {shelf.ready.map((b) => (
            <BookTile
              key={`${current.school}-${current.grade}-${b.subjectId}`}
              book={b}
              subject={subjects.get(b.subjectId)}
              cls={current}
              featured={shelf.ready.length === 1}
            />
          ))}
        </ul>
      ) : (
        <p className="empty">W tej klasie nie ma jeszcze podręczników z lekcjami.</p>
      )}

      {shelf.upcoming.length > 0 && (
        <details className="lib-upcoming" open={shelf.ready.length <= 2}>
          <summary>
            W przygotowaniu: {shelf.upcoming.length} {plural(shelf.upcoming.length, "przedmiot", "przedmioty", "przedmiotów")}
          </summary>
          <ul>
            {shelf.upcoming.map((u) => (
              <li key={u.subjectId}>
                <span className="lib-upcoming-symbol" aria-hidden="true">
                  {subjects.get(u.subjectId)?.symbol ?? "·"}
                </span>
                {u.name}
              </li>
            ))}
          </ul>
        </details>
      )}
      <p className="lib-foot">
        <Link to="/podreczniki">← Wszystkie klasy</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/mapa">Pełna mapa projektu i inne podstawy programowe →</Link>
      </p>
    </div>
  );

  return (
    <AppFrame side={side} bar={{ where: current ? (school?.name ?? "podręczniki") : "Podręcznik XXI", now: current ? `${title[0]!.toUpperCase()}${title.slice(1)}` : "Wybierz klasę" }}>
      {body}
    </AppFrame>
  );
}
