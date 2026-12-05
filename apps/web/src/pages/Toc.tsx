import { Segmented } from "../components/Segmented";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import {
  gradeLabel,
  levelLabel,
  plural,
  stageOf,
  type Level,
  type LessonStatus,
  type SchoolId,
  type TextbookChapter,
  type TextbookLesson,
} from "@podrecznik/shared";
import { Collapse } from "../components/Collapse";
import { AppFrame, BookCard } from "../components/shell/AppFrame";
import { SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { KnowledgeMap } from "../components/KnowledgeMap";
import { ProgressRing } from "../components/ProgressRing";
import { ApiError, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS } from "../lib/labels";
import { LEVEL_SHORT, findClass, levelsOf, shelfHref, shortYear, textbookIn, useClasses } from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Toc.css";

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .toLowerCase();

function RequirementChips({ codes, index, color, max = 4 }: { codes: string[]; index: Record<string, string>; color: string; max?: number }) {
  const shown = codes.slice(0, max);
  return (
    <span className="req-chips" style={{ "--chip": color } as CSSProperties}>
      {shown.map((c) => (
        <span key={c} className="code-chip tip" data-tip={index[c] ? `${c}: ${index[c]}` : c} tabIndex={0}>
          {c}
        </span>
      ))}
      {codes.length > max && <span className="dim mono" style={{ fontSize: 11 }}>+{codes.length - max}</span>}
    </span>
  );
}

function LessonDrawer(props: {
  lesson: TextbookLesson;
  chapter: TextbookChapter;
  chapterNo: number;
  lessonNo: number;
  index: Record<string, string>;
  color: string;
  textbookId: string;
  onClose: () => void;
}) {
  const { lesson, chapter, index, color } = props;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && props.onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [props]);
  return (
    <div className="drawer-overlay" onMouseDown={props.onClose}>
      <aside className="drawer glass" onMouseDown={(e) => e.stopPropagation()} aria-label="Szczegóły tematu">
        <button className="drawer-close" onClick={props.onClose} aria-label="Zamknij">
          ✕
        </button>
        <span className="eyebrow">
          temat {props.chapterNo}.{props.lessonNo} · {chapter.title}
        </span>
        <h3>{lesson.title}</h3>
        {lesson.summary && <p className="muted">{lesson.summary}</p>}
        <div className="row wrap">
          <span className={`pill ${LESSON_STATUS[lesson.status].cls}`}>
            <span className="dot" /> {LESSON_STATUS[lesson.status].label}
          </span>
          {lesson.minutes && <span className="pill">{lesson.minutes} min</span>}
        </div>
        <div className="drawer-reqs">
          <p className="eyebrow">wymagania podstawy programowej</p>
          {lesson.requirements.length === 0 && <p className="muted">Brak przypisanych wymagań.</p>}
          {lesson.requirements.map((c) => (
            <div key={c} className="drawer-req">
              <span className="code-chip" style={{ "--chip": color } as CSSProperties}>
                {c}
              </span>
              <span>{index[c] ?? <span className="dim">treść wymagania pojawi się po imporcie podstawy</span>}</span>
            </div>
          ))}
        </div>
        {lesson.hasContent ? (
          <Link to={`/lekcja/${props.textbookId}/${lesson.id}`} className="btn btn-primary">
            Otwórz lekcję <span className="arrow">→</span>
          </Link>
        ) : (
          <div className="drawer-plan">
            <strong>Ten temat jest w przygotowaniu.</strong>
            <span className="muted">
              Interaktywna lekcja wkrótce się tu pojawi. Powyżej widzisz zagadnienia z podstawy programowej, które obejmie.
            </span>
          </div>
        )}
      </aside>
    </div>
  );
}

export function TocPage() {
  const params = useParams();
  const [search] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const versionId = params.versionId;
  const school = params.school as SchoolId | undefined;
  const grade = params.grade ? Number(params.grade) : undefined;
  const subjectId = params.subjectId;
  const level = (search.get("level") as Level | null) ?? null;
  const variant = search.get("variant");

  const toc = useToc({ versionId, school, grade, subjectId, level, variant });
  const { isDone, toggle } = useProgress();
  const lastLesson = useLastLesson();
  const { schools: classes, map: projectMap } = useClasses();
  const [view, setView] = useState<"lista" | "mapa">("lista");
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<LessonStatus | "all">("all");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState<{ lesson: TextbookLesson; chapter: TextbookChapter } | null>(null);
  // Uczeń widzi tematy i swój postęp. Kody wymagań, statusy lekcji i pokrycie podstawy to widok nauczyciela – na życzenie.
  const [teacher, setTeacherState] = useState(() => {
    try {
      return localStorage.getItem("pxxi:toc-teacher") === "1";
    } catch {
      return false;
    }
  });
  const setTeacher = (on: boolean) => {
    setTeacherState(on);
    if (!on) setStatusFilter("all");
    try {
      localStorage.setItem("pxxi:toc-teacher", on ? "1" : "0");
    } catch {
      /* zostaje do końca wizyty */
    }
  };

  const data = toc.data;
  const tb = data?.textbook;
  const subject = data?.subject;
  const color = subject?.color ?? "#c6ff3d";
  useDocumentTitle(tb ? `${tb.title} · ${school && grade ? gradeLabel(school, grade) : ""}` : "Spis treści");

  // pierwszy rozdział otwarty; kotwica #lekcja otwiera jej rozdział
  useEffect(() => {
    if (!tb) return;
    const hash = location.hash.slice(1);
    const withHash = hash ? tb.chapters.find((c) => c.lessons.some((l) => l.id === hash)) : undefined;
    setOpen(new Set([withHash?.id ?? tb.chapters[0]?.id ?? ""]));
    if (withHash) setTimeout(() => document.getElementById(`l-${hash}`)?.scrollIntoView({ block: "center" }), 150);
  }, [tb, location.hash]);

  const filtered = useMemo(() => {
    if (!tb) return [];
    const f = norm(filter.trim());
    return tb.chapters
      .map((c, ci) => ({
        chapter: c,
        ci,
        lessons: c.lessons
          .map((l, li) => ({ l, li }))
          .filter(({ l }) => statusFilter === "all" || l.status === statusFilter)
          .filter(
            ({ l }) =>
              !f ||
              norm(l.title).includes(f) ||
              norm(c.title).includes(f) ||
              l.requirements.some((r) => norm(r).includes(f) || norm(data?.requirements.index[r] ?? "").includes(f)),
          ),
      }))
      .filter((x) => x.lessons.length > 0);
  }, [tb, filter, statusFilter, data]);

  if (toc.isLoading) {
    return (
      <AppFrame side={null} bar={{ where: "podręcznik", now: "Wczytuję spis tematów…" }}>
        <div className="toc">
          <div className="skeleton" style={{ height: 260 }} />
          <div className="skeleton" style={{ height: 420, marginTop: 20 }} />
        </div>
      </AppFrame>
    );
  }

  if (toc.error || !data || !tb) {
    const notice = toc.error instanceof ApiError ? toc.error.notice : undefined;
    return (
      <AppFrame side={null} bar={{ where: "podręcznik", now: "Ten podręcznik jeszcze nie wystartował" }}>
      <div className="toc">
        <div className="empty" style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>Ten podręcznik jeszcze nie wystartował</h2>
          <p>{notice ?? "Nie udało się wczytać spisu treści."}</p>
          <p style={{ marginTop: 20 }}>
            <Link to="/nauka" className="btn">
              ← Wróć do konfiguratora
            </Link>
          </p>
        </div>
      </div>
      </AppFrame>
    );
  }

  const lessons = tb.chapters.flatMap((c) => c.lessons);
  const totalLessons = lessons.length;
  const doneLessons = lessons.filter((l) => isDone(tb.id, l.id)).length;
  const withContent = lessons.filter((l) => l.hasContent).length;
  const coverage = data.requirements.total ? data.requirements.covered / data.requirements.total : 0;
  // gotowość materiału dla ucznia: ta sama liczba co pokrycie podstawy; zero przy istniejących lekcjach znaczy „nie wiadomo”
  const readyPct = data.requirements.covered > 0 ? Math.min(100, Math.round(coverage * 100)) : null;
  const learnBack = `/nauka?${new URLSearchParams({
    v: tb.versionId,
    s: tb.school,
    g: String(tb.grade),
    subject: tb.subjectId,
    ...(level ? { level } : {}),
  }).toString()}`;
  const curriculumHref = `/podstawa/${tb.versionId}/${tb.school}/${tb.subjectId}?${new URLSearchParams({
    ...(level ? { level } : {}),
    ...(variant ? { variant } : {}),
    stage: stageOf(tb.school, tb.grade),
  })}`;

  const openLesson = (lesson: TextbookLesson, chapter: TextbookChapter) => {
    if (lesson.hasContent) navigate(`/lekcja/${tb.id}/${lesson.id}`);
    else setDrawer({ lesson, chapter });
  };

  const allOpen = open.size >= tb.chapters.length;
  const levels = levelsOf(projectMap, { versionId: tb.versionId, school: tb.school, grade: tb.grade, subjectId: tb.subjectId });
  // do której podstawy jest ten podręcznik i czy ta klasa ma go też do innej (obecnej albo nowej)
  const cls = findClass(classes, { school: tb.school, grade: tb.grade });
  const mine = cls?.versions.find((v) => v.versionId === tb.versionId);
  const twins = (cls?.versions ?? []).flatMap((v) => {
    if (v.versionId === tb.versionId) return [];
    const book = textbookIn(projectMap, { versionId: v.versionId, school: tb.school, grade: tb.grade, subjectId: tb.subjectId, level });
    return book ? [{ v, book }] : [];
  });
  const schoolYear = shortYear(classes.find((s) => s.school === tb.school)?.year ?? "");
  const className = gradeLabel(tb.school, tb.grade);
  const sub = [school && grade ? gradeLabel(school, grade) : "", levelLabel(level)].filter(Boolean).join(" · ");
  const resume = lastLesson && lastLesson.textbookId === tb.id ? lastLesson : null;
  const firstLesson = lessons.find((l) => l.hasContent);
  const openChapter = (id: string) => {
    setView("lista");
    setOpen((prev) => new Set(prev).add(id));
    window.setTimeout(() => document.getElementById(`ch-${id}`)?.scrollIntoView({ block: "start" }), 60);
  };

  const side = (
    <>
      <BookCard
        subjectId={tb.subjectId}
        name={subject?.name ?? tb.title}
        sub={mine && !mine.inForce && mine.since ? `${sub} · nowa podstawa` : sub}
        done={doneLessons}
        total={totalLessons}
        to=""
        current
      />
      <div className="side-section">
        <p className="side-kicker">Rozdziały</p>
        <ol className="path">
          {tb.chapters.map((c, i) => {
            const chDone = c.lessons.filter((l) => isDone(tb.id, l.id)).length;
            const state = chDone === c.lessons.length && chDone > 0 ? "is-past" : chDone > 0 ? "is-started" : undefined;
            return (
              <li key={c.id} className={state}>
                <button className="path-item" onClick={() => openChapter(c.id)} data-tip={`${i + 1}. ${c.title}`}>
                  <span className="path-node" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="path-label">
                    {c.title}
                    <span className="path-meta">
                      {chDone > 0 ? `${chDone} z ${c.lessons.length}` : `${c.lessons.length} ${plural(c.lessons.length, "temat", "tematy", "tematów")}`}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );

  return (
    <AppFrame color={color} side={side} bar={{ where: sub, now: tb.title }} library={shelfHref(classes, { school: tb.school, grade: tb.grade }, tb.versionId)}>
    <div className="toc" data-teacher={teacher || undefined}>

      <header className="toc-hero">
        <div className="toc-hero-main">
          <SubjectIcon subjectId={tb.subjectId} size={84} className="toc-icon" />
          <p className="toc-over">
            {sub} · {school === "sp" ? "szkoła podstawowa" : "liceum ogólnokształcące"}
          </p>
          <h1>{subject?.name ?? tb.title}</h1>
          {levels.length > 1 && (
            // liceum: ten sam przedmiot w dwóch zakresach – przełącznik prowadzi do drugiego podręcznika
            <div className="toc-levels">
              <Segmented role="group" aria-label="Zakres">
                {levels.map((l) =>
                  l.textbook ? (
                    <Link key={l.level} to={l.textbook.href} aria-current={l.level === level ? "page" : undefined}>
                      {LEVEL_SHORT[l.level]}
                    </Link>
                  ) : (
                    <span key={l.level} className="is-off" title="W przygotowaniu">
                      <span>{LEVEL_SHORT[l.level]}</span>
                      <small>wkrótce</small>
                    </span>
                  ),
                )}
              </Segmented>
              <span className="toc-levels-note">
                {level === "rozszerzony" ? "Tematy ponad podstawę – ucz się ich razem z nią." : "Obowiązuje wszystkich."}
              </span>
            </div>
          )}
          {((mine && !mine.inForce) || twins.length > 0) && (
            <p className={`toc-version${mine && !mine.inForce ? " is-other" : ""}`}>
              {mine && (
                <span>
                  {mine.inForce
                    ? `Podręcznik do obecnej podstawy programowej (rok szkolny ${schoolYear}).`
                    : mine.since
                      ? `Podręcznik do nowej podstawy programowej${mine.draft ? " – na razie to projekt" : ""}. ${className[0]!.toUpperCase()}${className.slice(1)} zacznie się z niej uczyć w roku szkolnym ${shortYear(mine.since)}.`
                      : `Podręcznik do podstawy programowej ${mine.shortName}.`}
                </span>
              )}
              {twins.map(({ v, book }) => (
                <Link key={v.versionId} to={book.href}>
                  {v.inForce
                    ? "Otwórz podręcznik do obecnej podstawy"
                    : v.since
                      ? `Zobacz podręcznik do nowej podstawy (od ${shortYear(v.since)})`
                      : `Zobacz podręcznik do podstawy ${v.shortName}`}{" "}
                  →
                </Link>
              ))}
            </p>
          )}
          {tb.description && <p className="toc-desc">{tb.description}</p>}
          <div className="row wrap" style={{ gap: 10, marginTop: 8 }}>
            {resume ? (
              <Link to={resume.href} className="btn btn-primary toc-resume">
                <span className="toc-resume-text">
                  <span>Wróć do lekcji</span>
                  <strong>{resume.title}</strong>
                </span>
                <span className="arrow">→</span>
              </Link>
            ) : (
              firstLesson && (
                <Link to={`/lekcja/${tb.id}/${firstLesson.id}`} className="btn btn-primary">
                  Zacznij od początku <span className="arrow">→</span>
                </Link>
              )
            )}
          </div>
        </div>
        <div className="toc-stats">
          <div className="toc-stat">
            <ProgressRing value={totalLessons ? doneLessons / totalLessons : 0} size={92} stroke={8} color="var(--el)" label="Twój postęp" />
            <span>
              <strong>Twój postęp</strong>
              <span className="muted">
                {doneLessons} z {totalLessons} {plural(totalLessons, "tematu", "tematów", "tematów")}
              </span>
              {readyPct !== null && (
                <span className="toc-ready" title="Jaką część wymagań podstawy programowej dla tej klasy obejmują gotowe lekcje.">
                  {readyPct < 100 ? `materiał klasy gotowy w ${readyPct}%` : "materiał klasy: komplet"}
                </span>
              )}
            </span>
          </div>
        </div>
      </header>

      <Collapse open={teacher}>
        <section className="toc-teacher" aria-label="Informacje dla nauczyciela">
          <div className="row wrap" style={{ gap: 8 }}>
            <span className={`pill ${data.origin === "curated" ? "lime" : "sun"}`}>
              <span className="dot" />
              {data.origin === "curated" ? "podręcznik opracowany" : "szkic z podstawy programowej"}
            </span>
            {level && <span className="pill violet">{levelLabel(level)}</span>}
            {variant && <span className="pill mono">{variant}</span>}
            {data.requirements.resolvedFrom && data.requirements.resolvedFrom !== tb.versionId && (
              <span className="pill cyan" title="Ten przedmiot nie zmienił się w tej wersji podstawy">
                wymagania z {data.requirements.resolvedFrom.replace("pp", "PP ")}
              </span>
            )}
            <span className="pill">wersja {tb.version}</span>
          </div>
          <p>
            {data.version?.name ?? tb.versionId} · pokrycie podstawy: <strong>{Math.round(coverage * 100)}%</strong> ({withContent}{" "}
            {plural(withContent, "lekcja gotowa", "lekcje gotowe", "lekcji gotowych")}, {data.requirements.total}{" "}
            {plural(data.requirements.total, "wymaganie", "wymagania", "wymagań")})
          </p>
          {(tb.withoutLesson ?? []).map((w, i) => (
            // wymagania celowo bez własnej lekcji – nauczyciel widzi które i dlaczego (nie obniżają pokrycia)
            <p key={i} className="toc-teacher-note">
              Bez osobnej lekcji: {w.codes.length} {plural(w.codes.length, "wymaganie", "wymagania", "wymagań")} ({w.codes.join(", ")}). {w.reason}
            </p>
          ))}
          <div className="row wrap" style={{ gap: 10 }}>
            <Link to={curriculumHref} className="btn btn-sm">
              Podstawa programowa <span className="arrow">→</span>
            </Link>
            <Link to={learnBack} className="btn btn-sm btn-ghost">
              Zmień wybór
            </Link>
          </div>
        </section>
      </Collapse>

      {data.version?.status === "projekt" && (
        <div className="toc-notice">
          ⚠ {data.version.name}: to <strong>projekt</strong>, a nie obowiązujące rozporządzenie – wymagania mogą się jeszcze zmienić.
        </div>
      )}
      {data.notice && <div className="toc-notice">{data.notice}</div>}

      <div className="toc-toolbar">
        <Segmented role="group" aria-label="Widok">
          <button aria-pressed={view === "lista"} onClick={() => setView("lista")}>
            ☰ Lista
          </button>
          <button aria-pressed={view === "mapa"} onClick={() => setView("mapa")}>
            ✦ Mapa wiedzy
          </button>
        </Segmented>
        {view === "lista" && (
          <>
            <input
              className="input grow"
              placeholder={teacher ? "Filtruj tematy, wymagania, kody…" : "Szukaj tematu…"}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filtruj"
            />
            {teacher && (
              <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as LessonStatus | "all")} aria-label="Status">
                <option value="all">każdy status</option>
                {Object.entries(LESSON_STATUS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            )}
            <button className="btn btn-sm" onClick={() => setOpen(allOpen ? new Set() : new Set(tb.chapters.map((c) => c.id)))}>
              {allOpen ? "Zwiń wszystko" : "Rozwiń wszystko"}
            </button>
          </>
        )}
        <button className="btn btn-sm btn-ghost toc-teacher-toggle" aria-pressed={teacher} onClick={() => setTeacher(!teacher)}>
          <span className="toc-switch" aria-hidden="true" /> Widok nauczyciela
        </button>
      </div>

      {view === "mapa" ? (
        <KnowledgeMap
          chapters={tb.chapters}
          color={color}
          symbol={subject?.symbol ?? "?"}
          isDone={(id) => isDone(tb.id, id)}
          onSelect={openLesson}
        />
      ) : (
        <ol className="chapters">
          {filtered.map(({ chapter, ci, lessons: ls }) => {
            const isOpen = open.has(chapter.id) || Boolean(filter) || statusFilter !== "all";
            const chDone = chapter.lessons.filter((l) => isDone(tb.id, l.id)).length;
            return (
              <li key={chapter.id} id={`ch-${chapter.id}`} className={`chapter${isOpen ? " is-open" : ""}`}>
                <button
                  className="chapter-head"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpen((prev) => {
                      const next = new Set(prev);
                      if (next.has(chapter.id)) next.delete(chapter.id);
                      else next.add(chapter.id);
                      return next;
                    })
                  }
                >
                  <span className="chapter-no">{ci + 1}</span>
                  <span className="chapter-title">
                    <strong>{chapter.title}</strong>
                    <span className="muted">
                      {chapter.lessons.length} {plural(chapter.lessons.length, "temat", "tematy", "tematów")}
                      {teacher && chapter.sections.length > 0 && <> · dział {chapter.sections.join(", ")}</>}
                    </span>
                  </span>
                  <span className="chapter-bar" aria-hidden="true">
                    <span style={{ width: `${(chDone / Math.max(1, chapter.lessons.length)) * 100}%` }} />
                  </span>
                  <span className="chapter-caret" aria-hidden="true">
                    ⌄
                  </span>
                </button>
                <Collapse open={isOpen}>
                  <ol className="lessons">
                    {ls.map(({ l, li }) => {
                      const done = isDone(tb.id, l.id);
                      return (
                        <li key={l.id} id={`l-${l.id}`} className={`lesson-row${l.hasContent ? " has-content" : ""}${done ? " is-done" : ""}`}>
                          <button
                            className="lesson-check"
                            aria-label={done ? "Oznacz jako nieukończony" : "Oznacz jako ukończony"}
                            aria-pressed={done}
                            onClick={() => toggle(tb.id, l.id)}
                          >
                            {done ? "✓" : ""}
                          </button>
                          <button className="lesson-main" onClick={() => openLesson(l, chapter)}>
                            <span className="lesson-no mono">
                              {ci + 1}.{li + 1}
                            </span>
                            <span className="lesson-title">
                              {l.title}
                              {l.summary && <span className="lesson-summary">{l.summary}</span>}
                            </span>
                          </button>
                          {teacher && <RequirementChips codes={l.requirements} index={data.requirements.index} color="var(--el)" />}
                          {teacher && <span className={`pill ${LESSON_STATUS[l.status].cls}`}>{LESSON_STATUS[l.status].label}</span>}
                          {l.hasContent && (
                            <Link to={`/lekcja/${tb.id}/${l.id}`} className="lesson-go" aria-label="Otwórz lekcję">
                              →
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </Collapse>
              </li>
            );
          })}
          {filtered.length === 0 && <div className="empty">Żaden temat nie pasuje do filtra.</div>}
        </ol>
      )}

      {drawer && (
        <LessonDrawer
          lesson={drawer.lesson}
          chapter={drawer.chapter}
          chapterNo={tb.chapters.indexOf(drawer.chapter) + 1}
          lessonNo={drawer.chapter.lessons.indexOf(drawer.lesson) + 1}
          index={data.requirements.index}
          color="var(--el)"
          textbookId={tb.id}
          onClose={() => setDrawer(null)}
        />
      )}
    </div>
    </AppFrame>
  );
}
