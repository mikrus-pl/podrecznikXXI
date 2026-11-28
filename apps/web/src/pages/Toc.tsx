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
import { ElementTile } from "../components/ElementTile";
import { KnowledgeMap } from "../components/KnowledgeMap";
import { ProgressRing } from "../components/ProgressRing";
import { ApiError, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS, versionYear } from "../lib/labels";
import { useProgress } from "../lib/progress";
import "./Toc.css";
import { subjectTint } from "../lib/color";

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
      <aside className="drawer glass" style={{ "--el": subjectTint(color) } as CSSProperties} onMouseDown={(e) => e.stopPropagation()} aria-label="Szczegóły tematu">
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
  const [view, setView] = useState<"lista" | "mapa">("lista");
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<LessonStatus | "all">("all");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState<{ lesson: TextbookLesson; chapter: TextbookChapter } | null>(null);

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
      <div className="page toc">
        <div className="skeleton" style={{ height: 260, marginTop: 40 }} />
        <div className="skeleton" style={{ height: 420, marginTop: 20 }} />
      </div>
    );
  }

  if (toc.error || !data || !tb) {
    const notice = toc.error instanceof ApiError ? toc.error.notice : undefined;
    return (
      <div className="page toc">
        <div className="empty" style={{ marginTop: 60 }}>
          <h2 style={{ fontSize: 28, marginBottom: 12 }}>Ten podręcznik jeszcze nie wystartował</h2>
          <p>{notice ?? "Nie udało się wczytać spisu treści."}</p>
          <p style={{ marginTop: 20 }}>
            <Link to="/nauka" className="btn">
              ← Wróć do konfiguratora
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const lessons = tb.chapters.flatMap((c) => c.lessons);
  const totalLessons = lessons.length;
  const doneLessons = lessons.filter((l) => isDone(tb.id, l.id)).length;
  const withContent = lessons.filter((l) => l.hasContent).length;
  const coverage = data.requirements.total ? data.requirements.covered / data.requirements.total : 0;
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

  return (
    <div className="page toc" style={{ "--el": subjectTint(color) } as CSSProperties}>
      <nav className="crumbs" aria-label="Ścieżka nawigacji">
        <Link to="/nauka">Nauka</Link>
        <span>/</span>
        <Link to={learnBack}>
          PP {versionYear(tb.versionId)} · {school?.toUpperCase()} · {school && grade ? gradeLabel(school, grade) : ""}
        </Link>
        <span>/</span>
        <span aria-current="page">{tb.title}</span>
      </nav>

      <header className="toc-hero glass">
        <div className="toc-hero-glow" />
        {subject && <ElementTile subject={subject} size="lg" as="div" number={tb.grade} mass={`v${tb.version}`} />}
        <div className="toc-hero-main">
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
          </div>
          <h1>{tb.title}</h1>
          <p className="toc-sub">
            {school && grade ? gradeLabel(school, grade) : ""} · {school === "sp" ? "szkoła podstawowa" : "liceum ogólnokształcące"} ·{" "}
            {data.version?.name ?? tb.versionId}
          </p>
          {tb.description && <p className="muted toc-desc">{tb.description}</p>}
          <div className="row wrap" style={{ gap: 10, marginTop: 6 }}>
            <Link to={curriculumHref} className="btn btn-sm">
              Podstawa programowa <span className="arrow">→</span>
            </Link>
            <Link to={learnBack} className="btn btn-sm btn-ghost">
              Zmień wybór
            </Link>
          </div>
        </div>
        <div className="toc-stats">
          <div className="toc-stat">
            <ProgressRing value={totalLessons ? doneLessons / totalLessons : 0} size={84} color={subjectTint(color)} label="Twój postęp" />
            <span>
              <strong>Twój postęp</strong>
              <span className="muted">
                {doneLessons}/{totalLessons} {plural(totalLessons, "temat", "tematy", "tematów")}
              </span>
            </span>
          </div>
          <div className="toc-stat">
            <ProgressRing value={coverage} size={84} color="var(--muted)" label="Pokrycie podstawy" />
            <span>
              <strong>Pokrycie podstawy</strong>
              <span className="muted">
                {withContent} {plural(withContent, "lekcja gotowa", "lekcje gotowe", "lekcji gotowych")} · {data.requirements.total}{" "}
                {plural(data.requirements.total, "wymaganie", "wymagania", "wymagań")}
              </span>
            </span>
          </div>
        </div>
      </header>

      {data.version?.status === "projekt" && (
        <div className="toc-notice">
          ⚠ {data.version.name}: to <strong>projekt</strong>, a nie obowiązujące rozporządzenie – wymagania mogą się jeszcze zmienić.
        </div>
      )}
      {data.notice && <div className="toc-notice">{data.notice}</div>}

      <div className="toc-toolbar">
        <div className="segmented" role="group" aria-label="Widok">
          <button aria-pressed={view === "lista"} onClick={() => setView("lista")}>
            ☰ Lista
          </button>
          <button aria-pressed={view === "mapa"} onClick={() => setView("mapa")}>
            ✦ Mapa wiedzy
          </button>
        </div>
        {view === "lista" && (
          <>
            <input
              className="input grow"
              placeholder="Filtruj tematy, wymagania, kody…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filtruj"
            />
            <select
              className="input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LessonStatus | "all")}
              aria-label="Status"
            >
              <option value="all">każdy status</option>
              {Object.entries(LESSON_STATUS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
            <button className="btn btn-sm" onClick={() => setOpen(allOpen ? new Set() : new Set(tb.chapters.map((c) => c.id)))}>
              {allOpen ? "Zwiń wszystko" : "Rozwiń wszystko"}
            </button>
          </>
        )}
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
              <li key={chapter.id} className={`chapter${isOpen ? " is-open" : ""}`}>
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
                  <span className="chapter-no">{String(ci + 1).padStart(2, "0")}</span>
                  <span className="chapter-title">
                    <strong>{chapter.title}</strong>
                    <span className="muted">
                      {chapter.lessons.length} {plural(chapter.lessons.length, "temat", "tematy", "tematów")}
                      {chapter.sections.length > 0 && <> · dział {chapter.sections.join(", ")}</>}
                    </span>
                  </span>
                  <span className="chapter-bar" aria-hidden="true">
                    <span style={{ width: `${(chDone / Math.max(1, chapter.lessons.length)) * 100}%` }} />
                  </span>
                  <span className="chapter-caret" aria-hidden="true">
                    ⌄
                  </span>
                </button>
                {isOpen && (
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
                          <RequirementChips codes={l.requirements} index={data.requirements.index} color={color} />
                          <span className={`pill ${LESSON_STATUS[l.status].cls}`}>{LESSON_STATUS[l.status].label}</span>
                          {l.hasContent && (
                            <Link to={`/lekcja/${tb.id}/${l.id}`} className="lesson-go" aria-label="Otwórz lekcję">
                              →
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                )}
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
          color={color}
          textbookId={tb.id}
          onClose={() => setDrawer(null)}
        />
      )}
    </div>
  );
}
