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
import { KnowledgeMap } from "../components/KnowledgeMap";
import { ProgressRing } from "../components/ProgressRing";
import { Segmented } from "../components/Segmented";
import { AppFrame, ICON } from "../components/shell/AppFrame";
import { SubjectIcon } from "../components/subject-icons/SubjectIcon";
import { ApiError, useCatalog, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS } from "../lib/labels";
import { LEVEL_SHORT, findClass, levelsOf, shelfHref, shelfOf, shortYear, textbookIn, useClasses } from "../lib/library";
import { useLastLesson, useProgress } from "../lib/progress";
import "./Toc.css";

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .toLowerCase();

function formatDuration(minutes: number): string {
  if (minutes < 60) return `ok. ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m >= 10 ? `ok. ${h} godz. ${m} min` : `ok. ${h} godz.`;
}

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
  const { data: catalog } = useCatalog();
  const { isDone, toggle } = useProgress();
  const lastLesson = useLastLesson();
  const { schools: classes, map: projectMap } = useClasses();
  const [view, setView] = useState<"lista" | "mapa">("lista");
  const [filter, setFilter] = useState("");
  const [onlyReady, setOnlyReady] = useState(false);
  const [statusFilter, setStatusFilter] = useState<LessonStatus | "all">("all");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState<{ lesson: TextbookLesson; chapter: TextbookChapter } | null>(null);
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
  const subjectsById = useMemo(() => new Map((catalog?.subjects ?? []).map((s) => [s.id, s])), [catalog]);
  useDocumentTitle(tb ? `${tb.title} · ${school && grade ? gradeLabel(school, grade) : ""}` : "Spis treści");

  // Adaptacyjne otwieranie rozdziałów:
  // – kotwica #lekcja otwiera jej rozdział;
  // – małe podręczniki (≤ 25 tematów) rozwijają od razu wszystkie rozdziały;
  // – większe otwierają rozdział z ostatnią lub następną nieukończoną gotową lekcją (a na starcie pierwszy rozdział z gotowymi lekcjami).
  useEffect(() => {
    if (!tb) return;
    const hash = location.hash.slice(1);
    const withHash = hash ? tb.chapters.find((c) => c.lessons.some((l) => l.id === hash)) : undefined;
    if (withHash) {
      setOpen(new Set([withHash.id]));
      const timer = window.setTimeout(() => document.getElementById(`l-${hash}`)?.scrollIntoView({ block: "center" }), 150);
      return () => window.clearTimeout(timer);
    }
    const allCount = tb.chapters.reduce((n, c) => n + c.lessons.length, 0);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (allCount <= 25) {
      setOpen(new Set(tb.chapters.map((c) => c.id)));
      return;
    }
    const resumeCh = lastLesson && lastLesson.textbookId === tb.id ? tb.chapters.find((c) => c.lessons.some((l) => l.id === lastLesson.lessonId)) : undefined;
    const nextCh = tb.chapters.find((c) => c.lessons.some((l) => l.hasContent && !isDone(tb.id, l.id)));
    const firstReadyCh = tb.chapters.find((c) => c.lessons.some((l) => l.hasContent));
    const chosen = resumeCh ?? nextCh ?? firstReadyCh ?? tb.chapters[0];
    setOpen(new Set(chosen ? [chosen.id] : []));
    // świadomie uruchamiamy przy zmianie podręcznika lub kotwicy, żeby nie zwijać rozdziałów po odhaczeniu lekcji
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tb?.id, location.hash]);

  const filtered = useMemo(() => {
    if (!tb) return [];
    const f = norm(filter.trim());
    return tb.chapters
      .map((c, ci) => ({
        chapter: c,
        ci,
        lessons: c.lessons
          .map((l, li) => ({ l, li }))
          .filter(({ l }) => !onlyReady || l.hasContent)
          .filter(({ l }) => statusFilter === "all" || l.status === statusFilter)
          .filter(
            ({ l }) =>
              !f ||
              norm(l.title).includes(f) ||
              (l.summary ? norm(l.summary).includes(f) : false) ||
              norm(c.title).includes(f) ||
              l.requirements.some((r) => norm(r).includes(f) || norm(data?.requirements.index[r] ?? "").includes(f)),
          ),
      }))
      .filter((x) => x.lessons.length > 0);
  }, [tb, filter, onlyReady, statusFilter, data]);

  if (toc.isLoading) {
    return (
      <AppFrame side={null} bar={{ where: "Podręcznik", now: "Wczytuję spis tematów…" }} back={{ to: "/podreczniki", label: "Wszystkie podręczniki" }}>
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
      <AppFrame
        side={null}
        bar={{ where: "Podręcznik", now: "Ten podręcznik jeszcze nie wystartował" }}
        back={{ to: "/podreczniki", label: "Wszystkie podręczniki" }}
      >
        <div className="toc">
          <div className="empty" style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 28, marginBottom: 12 }}>Ten podręcznik jeszcze nie wystartował</h2>
            <p>{notice ?? "Nie udało się wczytać spisu treści."}</p>
            <p style={{ marginTop: 20 }}>
              <Link to="/podreczniki" className="btn">
                ← Wszystkie podręczniki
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
  const missingRatio = totalLessons > 0 ? (totalLessons - withContent) / totalLessons : 0;
  const showOnlyReadyToggle = withContent > 0 && missingRatio > 0.15;
  const coverage = data.requirements.total ? data.requirements.covered / data.requirements.total : 0;
  const readyPct = data.requirements.covered > 0 ? Math.min(100, Math.round(coverage * 100)) : null;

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
  const cls = findClass(classes, { school: tb.school, grade: tb.grade });
  const mine = cls?.versions.find((v) => v.versionId === tb.versionId);
  const twins = (cls?.versions ?? []).flatMap((v) => {
    if (v.versionId === tb.versionId) return [];
    const book = textbookIn(projectMap, { versionId: v.versionId, school: tb.school, grade: tb.grade, subjectId: tb.subjectId, level });
    return book ? [{ v, book }] : [];
  });
  const schoolYear = shortYear(classes.find((s) => s.school === tb.school)?.year ?? "");
  const className = gradeLabel(tb.school, tb.grade);
  const classNameCap = `${className[0]!.toUpperCase()}${className.slice(1)}`;
  const classShelfUrl = shelfHref(classes, { school: tb.school, grade: tb.grade }, tb.versionId);
  const sub = [school && grade ? gradeLabel(school, grade) : "", levelLabel(level)].filter(Boolean).join(" · ");

  const resume = lastLesson && lastLesson.textbookId === tb.id ? lastLesson : null;
  const nextReadyLesson = lessons.find((l) => l.hasContent && !isDone(tb.id, l.id)) ?? lessons.find((l) => l.hasContent);
  const nextLessonId = resume?.lessonId ?? nextReadyLesson?.id ?? null;

  const openChapter = (id: string) => {
    setView("lista");
    setOpen((prev) => new Set(prev).add(id));
    window.setTimeout(() => document.getElementById(`ch-${id}`)?.scrollIntoView({ block: "start" }), 60);
  };

  // Lista przedmiotów bieżącej klasy w menu bocznym (z rozwiniętymi kotwicami rozdziałów pod aktywnym przedmiotem):
  // użytkownik w Spisie tematów cały czas widzi listę przedmiotów swojej klasy i przełącza się 1 kliknięciem.
  const classShelf = shelfOf(projectMap, { school: tb.school, grade: tb.grade }, tb.versionId);
  const isOnClassShelf = classShelf.ready.some((b) => b.subjectId === tb.subjectId);
  const subjectPageUrl = `/przedmiot/${tb.subjectId}`;
  const siblingSubjects = isOnClassShelf
    ? classShelf.ready
    : [
        {
          subjectId: tb.subjectId,
          name: subject?.name ?? tb.title,
          levels: [level],
          textbooks: [{ id: tb.id, level, variant, title: tb.title, version: tb.version, status: tb.status, chapters: tb.chapters.length, totalLessons, lessonsWithContent: withContent, lessonsWithScene: 0, href: location.pathname + location.search }],
        },
        ...classShelf.ready,
      ];

  const backHref = isOnClassShelf ? classShelfUrl : subjectPageUrl;
  const backText = isOnClassShelf ? `Półka: ${className}` : `${subject?.name ?? tb.title} (klasy)`;
  const backLabel = isOnClassShelf ? `Wróć do przedmiotów: ${className}` : `Wróć do wyboru klas: ${subject?.name ?? tb.title}`;

  const side = (
    <>
      <Link to={backHref} className="side-back" data-tip={backLabel}>
        {ICON.back}
        <span>{backText}</span>
      </Link>

      <div className="side-section">
        <p className="side-kicker">Przedmioty · {className}</p>
        <ul className="side-subjects">
          {siblingSubjects.map((b) => {
            const isCur = b.subjectId === tb.subjectId;
            const sObj = subjectsById.get(b.subjectId);
            const targetTb = b.textbooks.find((t) => t.level === level) ?? b.textbooks[0]!;
            return (
              <li
                key={b.subjectId}
                className={`side-subj-item tinted${isCur ? " is-active" : ""}`}
                style={{ "--subject": sObj?.color } as CSSProperties}
              >
                {isCur ? (
                  <div className="side-subj-link" aria-current="page" data-tip={`${b.name} (${className})`}>
                    <SubjectIcon subjectId={b.subjectId} size={30} still className="side-subj-icon" />
                    <span className="side-subj-name">{b.name}</span>
                    <span className="side-subj-count">
                      {doneLessons}/{totalLessons}
                    </span>
                  </div>
                ) : (
                  <Link to={targetTb.href} className="side-subj-link" data-tip={`${b.name} (${className})`}>
                    <SubjectIcon subjectId={b.subjectId} size={30} still className="side-subj-icon" />
                    <span className="side-subj-name">{b.name}</span>
                    <span className="side-subj-count">{targetTb.lessonsWithContent}</span>
                  </Link>
                )}

                {isCur && tb.chapters.length > 0 && (
                  <ol className="side-subj-chapters" aria-label="Rozdziały podręcznika">
                    {tb.chapters.map((c, i) => {
                      const chDone = c.lessons.filter((l) => isDone(tb.id, l.id)).length;
                      const isComplete = chDone === c.lessons.length && chDone > 0;
                      return (
                        <li key={c.id}>
                          <button type="button" className={`side-subj-ch${isComplete ? " is-done" : ""}`} onClick={() => openChapter(c.id)}>
                            <span className="side-subj-ch-no">{i + 1}.</span>
                            <span>{c.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );

  const isOtherBasis = Boolean(mine && !mine.inForce);
  const catalogUrl = isOtherBasis ? "/podreczniki?podstawa=nowa" : "/podreczniki";

  return (
    <AppFrame
      color={color}
      side={side}
      catalogHref={catalogUrl}
      bar={{ where: sub, now: subject?.name ?? tb.title }}
      back={{ to: backHref, label: backLabel }}
    >
      <div key={tb.id} className="toc view-enter" data-teacher={teacher || undefined}>
        <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
          <Link to={catalogUrl}>Podręczniki</Link>
          <span className="breadcrumbs-sep" aria-hidden="true">
            ›
          </span>
          {isOnClassShelf ? (
            <>
              <Link to={classShelfUrl}>
                {classNameCap} ({tb.school === "sp" ? "SP" : "LO"})
              </Link>
              <span className="breadcrumbs-sep" aria-hidden="true">
                ›
              </span>
              <Link to={subjectPageUrl}>{subject?.name ?? tb.title}</Link>
            </>
          ) : (
            <>
              <Link to={subjectPageUrl}>{subject?.name ?? tb.title}</Link>
              <span className="breadcrumbs-sep" aria-hidden="true">
                ›
              </span>
              <span className="breadcrumbs-cur" aria-current="page">
                {classNameCap} ({tb.school === "sp" ? "SP" : "LO"})
              </span>
            </>
          )}
        </nav>

        <header className="toc-hero">
          <div className="toc-hero-main">
            <SubjectIcon subjectId={tb.subjectId} size={84} className="toc-icon" />
            <p className="toc-over">
              {sub} · {school === "sp" ? "szkoła podstawowa" : "liceum ogólnokształcące"}
            </p>
            <h1>{subject?.name ?? tb.title}</h1>
            {levels.length > 1 && (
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
                        ? `Podręcznik do nowej podstawy programowej${mine.draft ? " – na razie to projekt" : ""}. ${classNameCap} zacznie się z niej uczyć w roku szkolnym ${shortYear(mine.since)}.`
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
                nextReadyLesson && (
                  <Link to={`/lekcja/${tb.id}/${nextReadyLesson.id}`} className="btn btn-primary toc-resume">
                    <span className="toc-resume-text">
                      <span>{doneLessons > 0 ? "Następna lekcja" : "Zacznij naukę"}</span>
                      <strong>{nextReadyLesson.title}</strong>
                    </span>
                    <span className="arrow">→</span>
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
              <p key={i} className="toc-teacher-note">
                Bez osobnej lekcji: {w.codes.length} {plural(w.codes.length, "wymaganie", "wymagania", "wymagań")} ({w.codes.join(", ")}). {w.reason}
              </p>
            ))}
            <div className="row wrap" style={{ gap: 10 }}>
              <Link to={curriculumHref} className="btn btn-sm">
                Podstawa programowa <span className="arrow">→</span>
              </Link>
              <Link to="/wersje" className="btn btn-sm btn-ghost">
                Harmonogram podstaw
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
                placeholder={teacher ? "Filtruj tematy, wymagania, kody…" : "Filtruj tematy w tym podręczniku…"}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filtruj tematy w tym podręczniku"
              />
              {showOnlyReadyToggle && (
                <button className="btn btn-sm btn-ghost toc-ready-toggle" aria-pressed={onlyReady} onClick={() => setOnlyReady((v) => !v)}>
                  <span className="toc-switch" aria-hidden="true" /> Tylko gotowe
                </button>
              )}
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
                {allOpen ? "Zwiń wszystkie" : "Rozwiń wszystkie"}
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
              const isOpen = open.has(chapter.id) || Boolean(filter) || onlyReady || statusFilter !== "all";
              const chDone = chapter.lessons.filter((l) => isDone(tb.id, l.id)).length;
              const chScenes = chapter.lessons.filter((l) => l.hasScene).length;
              const chMinutes = chapter.lessons.reduce((sum, l) => sum + (l.hasContent && l.minutes ? l.minutes : 0), 0);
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
                        {chDone > 0 && <> · ukończono {chDone}/{chapter.lessons.length}</>}
                        {chScenes > 0 && <> · {chScenes} {plural(chScenes, "symulacja", "symulacje", "symulacji")}</>}
                        {chMinutes > 0 && <> · {formatDuration(chMinutes)}</>}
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
                        const isNext = l.hasContent && l.id === nextLessonId && !done;
                        return (
                          <li
                            key={l.id}
                            id={`l-${l.id}`}
                            className={`lesson-row${l.hasContent ? " has-content" : " is-upcoming"}${done ? " is-done" : ""}${isNext ? " is-next" : ""}`}
                          >
                            {l.hasContent ? (
                              <button
                                className="lesson-check"
                                aria-label={done ? "Oznacz jako nieukończony" : "Oznacz jako ukończony"}
                                aria-pressed={done}
                                onClick={() => toggle(tb.id, l.id)}
                              >
                                {done ? "✓" : ""}
                              </button>
                            ) : (
                              <span className="lesson-dot" aria-hidden="true" />
                            )}
                            <button className="lesson-main" onClick={() => openLesson(l, chapter)}>
                              <span className="lesson-no mono">
                                {ci + 1}.{li + 1}
                              </span>
                              <span className="lesson-title">
                                <span className="lesson-title-line">
                                  <span>{l.title}</span>
                                  {isNext && <span className="lesson-badge is-next">Następna</span>}
                                  {l.hasScene && (
                                    <span className="lesson-badge is-scene" title="Lekcja zawiera interaktywną symulację">
                                      {ICON.spark} Symulacja
                                    </span>
                                  )}
                                </span>
                                {l.summary && <span className="lesson-summary">{l.summary}</span>}
                              </span>
                            </button>
                            {teacher && <RequirementChips codes={l.requirements} index={data.requirements.index} color="var(--el)" />}
                            {teacher && <span className={`pill ${LESSON_STATUS[l.status].cls}`}>{LESSON_STATUS[l.status].label}</span>}
                            {l.hasContent ? (
                              <Link to={`/lekcja/${tb.id}/${l.id}`} className="lesson-go" aria-label="Otwórz lekcję">
                                →
                              </Link>
                            ) : (
                              <span className="lesson-soon">W przygotowaniu</span>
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
