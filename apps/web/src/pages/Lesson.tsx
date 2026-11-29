import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation, useParams } from "react-router";
import { gradeLabel, type Level, type SchoolId, type TextbookChapter } from "@podrecznik/shared";
import { extractHeadings, LessonMarkdown } from "../components/LessonMarkdown";
import { MiniMarkdown } from "../components/MiniMarkdown";
import { ApiError, useCatalog, useLesson, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS } from "../lib/labels";
import { recordLastLesson, useProgress } from "../lib/progress";
import "./Lesson.css";
import { subjectTint } from "../lib/color";

/** textbookId: pp2026-sp-4-matematyka[-poziom] → części do linku spisu treści */
function parseTextbookId(id: string) {
  const m = /^(pp\d{4})-(sp|lo)-(\d)-(.+?)(?:-(podstawowy|rozszerzony))?$/.exec(id);
  if (!m) return null;
  return { versionId: m[1]!, school: m[2]!, grade: m[3]!, subjectId: m[4]!, level: m[5] ?? null };
}

interface Heading {
  id: string;
  text: string;
}

/**
 * Nawigacja lekcji: powrót do spisu, tematy bieżącego rozdziału (bieżący rozwinięty do swoich części)
 * i pozostałe rozdziały. Na komputerze stoi po lewej, na telefonie otwiera się jako szuflada.
 */
function LessonNav({
  textbookId,
  lessonId,
  chapters,
  headings,
  activeHeading,
  tocHref,
  bookLabel,
  isDone,
  onNavigate,
}: {
  textbookId: string;
  lessonId: string;
  chapters: TextbookChapter[] | null;
  headings: Heading[];
  activeHeading: string | null;
  tocHref: string;
  bookLabel: string;
  isDone(textbookId: string, lessonId: string): boolean;
  onNavigate?(): void;
}) {
  const ci = chapters ? chapters.findIndex((c) => c.lessons.some((l) => l.id === lessonId)) : -1;
  const chapter = ci >= 0 ? chapters![ci]! : null;
  const others = chapters ? chapters.filter((_, i) => i !== ci) : [];

  const sections = headings.length > 0 && (
    <ol className="lnav-headings">
      {headings.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className={activeHeading === h.id ? "is-active" : undefined} onClick={onNavigate}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="lnav" aria-label="Tematy i części lekcji">
      <Link className="lnav-back" to={`${tocHref}#${lessonId}`} onClick={onNavigate}>
        <span aria-hidden="true">←</span> Wszystkie tematy
      </Link>
      <p className="lnav-book">{bookLabel}</p>

      {chapter ? (
        <>
          <div className="lnav-chapter">
            <span className="lnav-chapter-no">rozdział {ci + 1}</span>
            <strong>{chapter.title}</strong>
          </div>
          <ol className="lnav-lessons">
            {chapter.lessons.map((l, i) => {
              const current = l.id === lessonId;
              const done = isDone(textbookId, l.id);
              const mark = (
                <span className={`lnav-no${done ? " is-done" : ""}`} aria-hidden="true">
                  {done ? "✓" : i + 1}
                </span>
              );
              if (current)
                return (
                  <li key={l.id} className="is-current">
                    <span className="lnav-lesson" aria-current="page">
                      {mark}
                      <span>{l.title}</span>
                    </span>
                    {sections}
                  </li>
                );
              if (!l.hasContent)
                return (
                  <li key={l.id}>
                    <span className="lnav-lesson is-upcoming" title="Temat w przygotowaniu">
                      {mark}
                      <span>{l.title}</span>
                    </span>
                  </li>
                );
              return (
                <li key={l.id}>
                  <Link className="lnav-lesson" to={`/lekcja/${textbookId}/${l.id}`} onClick={onNavigate}>
                    {mark}
                    <span>{l.title}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
          {others.length > 0 && (
            <details className="lnav-others">
              <summary>Inne rozdziały ({others.length})</summary>
              <ol>
                {chapters!.map((c, i) =>
                  i === ci ? null : (
                    <li key={c.id}>
                      <Link to={`${tocHref}#${c.lessons[0]?.id ?? ""}`} onClick={onNavigate}>
                        <span className="lnav-chapter-no">{i + 1}</span> {c.title}
                      </Link>
                    </li>
                  ),
                )}
              </ol>
            </details>
          )}
        </>
      ) : (
        // spis rozdziałów jeszcze się wczytuje (albo go nie ma) – pokaż przynajmniej części lekcji
        headings.length > 0 && (
          <>
            <p className="lnav-chapter-no" style={{ marginTop: 18 }}>
              w tej lekcji
            </p>
            {sections}
          </>
        )
      )}
    </nav>
  );
}

export function LessonPage() {
  const { textbookId, lessonId } = useParams();
  const lesson = useLesson(textbookId, lessonId);
  const { data: catalog } = useCatalog();
  const { isDone, toggle } = useProgress();
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);
  const parts = textbookId ? parseTextbookId(textbookId) : null;
  const subject = catalog?.subjects.find((s) => s.id === parts?.subjectId);
  const color = subject?.color ?? "#c6ff3d";
  const data = lesson.data;
  useDocumentTitle(data?.frontmatter.title);

  const headings = useMemo(() => (data ? extractHeadings(data.markdown) : []), [data]);
  const toc = useToc({
    versionId: parts?.versionId,
    school: parts?.school as SchoolId | undefined,
    grade: parts ? Number(parts.grade) : undefined,
    subjectId: parts?.subjectId,
    level: (parts?.level as Level | null) ?? null,
  });
  const chapters = toc.data?.textbook.chapters ?? null;
  const [navOpen, setNavOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setNavOpen(false), [location.pathname]);
  useEffect(() => {
    if (!data || !location.hash) return;
    const id = location.hash.slice(1);
    const raf = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [data, location.hash]);
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNavOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navOpen]);

  useEffect(() => {
    if (!data || !textbookId || !lessonId) return;
    const label = `${subject?.name ?? "Podręcznik"}${parts ? ` · ${gradeLabel(parts.school as SchoolId, Number(parts.grade))}` : ""}`;
    recordLastLesson({
      textbookId,
      lessonId,
      title: data.frontmatter.title,
      bookLabel: label,
      href: `/lekcja/${textbookId}/${lessonId}`,
    });
  }, [data, textbookId, lessonId, subject?.name, parts?.school, parts?.grade]);

  useEffect(() => {
    // Pasek postępu ustawiamy wprost w DOM, a stan Reacta zmieniamy tylko, gdy zmienia się bieżąca część lekcji —
    // inaczej każde zdarzenie przewijania renderowałoby całą lekcję od nowa (Markdown, wzory, słownik).
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
      let current: string | null = headings[0]?.id ?? null;
      for (const item of headings) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 170) current = item.id;
      }
      setActiveHeading(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [data, headings]);

  const tocHref = parts
    ? `/podrecznik/${parts.versionId}/${parts.school}/${parts.grade}/${parts.subjectId}${parts.level ? `?level=${parts.level}` : ""}`
    : "/nauka";

  if (lesson.isLoading) {
    return (
      <div className="page lesson-page">
        <div className="skeleton" style={{ height: 220, marginTop: 40 }} />
        <div className="skeleton" style={{ height: 600, marginTop: 20 }} />
      </div>
    );
  }
  if (lesson.error || !data) {
    return (
      <div className="page lesson-page">
        <div className="empty" style={{ marginTop: 60 }}>
          <h2 style={{ fontSize: 28, marginBottom: 10 }}>Tej lekcji jeszcze nie ma</h2>
          <p>{lesson.error instanceof ApiError ? lesson.error.message : "Nie udało się wczytać lekcji."}</p>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" to={tocHref}>
              ← Spis treści
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const fm = data.frontmatter;
  const done = textbookId && lessonId ? isDone(textbookId, lessonId) : false;
  const st = LESSON_STATUS[fm.status];

  const bookLabel = `${subject?.name ?? "Podręcznik"}${parts ? ` · ${gradeLabel(parts.school as SchoolId, Number(parts.grade))}` : ""}`;
  const chapterIndex = chapters ? chapters.findIndex((c) => c.lessons.some((l) => l.id === lessonId)) : -1;
  const chapter = chapterIndex >= 0 ? chapters![chapterIndex]! : null;
  const lessonNo = chapter ? chapter.lessons.findIndex((l) => l.id === lessonId) + 1 : 0;
  const activeText = headings.find((h) => h.id === activeHeading)?.text;
  const backHref = `${tocHref}#${lessonId ?? ""}`;
  const nav = (onNavigate?: () => void) => (
    <LessonNav
      textbookId={textbookId!}
      lessonId={lessonId!}
      chapters={chapters}
      headings={headings}
      activeHeading={activeHeading}
      tocHref={tocHref}
      bookLabel={bookLabel}
      isDone={isDone}
      onNavigate={onNavigate}
    />
  );

  return (
    <div className="lesson-page" style={{ "--el": subjectTint(color) } as CSSProperties}>
      <div className="reading-progress" ref={progressRef} style={{ transform: "scaleX(0)" }} aria-hidden="true" />

      {/* telefon i tablet: pasek z położeniem w podręczniku, otwiera spis tematów */}
      <div className="lesson-bar">
        <button className="lesson-bar-btn" onClick={() => setNavOpen(true)} aria-expanded={navOpen} aria-haspopup="dialog">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
          <span className="lesson-bar-text">
            <span className="lesson-bar-where">
              {chapter ? `rozdział ${chapterIndex + 1} · temat ${lessonNo} z ${chapter.lessons.length}` : "spis tematów"}
            </span>
            <span className="lesson-bar-now">{activeText ?? fm.title}</span>
          </span>
        </button>
      </div>
      {navOpen && (
        <div className="lnav-overlay" onClick={() => setNavOpen(false)}>
          <div className="lnav-sheet" role="dialog" aria-modal="true" aria-label="Spis tematów" onClick={(e) => e.stopPropagation()}>
            <button className="lnav-close" onClick={() => setNavOpen(false)} aria-label="Zamknij spis tematów">
              ✕
            </button>
            {nav(() => setNavOpen(false))}
          </div>
        </div>
      )}

      <div className="page lesson-grid">
        <aside className="lesson-side">
          <div className="lesson-side-inner">{nav()}</div>
        </aside>

        <article className="lesson-article">
          <nav className="crumbs" aria-label="Ścieżka nawigacji">
            <Link to="/mapa">Podręczniki</Link>
            <span aria-hidden="true">/</span>
            <Link to={backHref}>{bookLabel}</Link>
            {chapter && (
              <>
                <span aria-hidden="true">/</span>
                <Link to={backHref}>
                  {chapterIndex + 1}. {chapter.title}
                </Link>
              </>
            )}
          </nav>
          <header className="lesson-hero">
            <div className="row wrap" style={{ gap: 8 }}>
              {subject && (
                <span className="lesson-symbol" aria-hidden="true">
                  {subject.symbol}
                </span>
              )}
              <span className={`pill ${st.cls}`}>
                <span className="dot" /> {st.label}
              </span>
              {fm.minutes && <span className="pill">⏱ {fm.minutes} min</span>}
            </div>
            <h1>{fm.title}</h1>
            {fm.goals.length > 0 && (
              <div className="lesson-goals">
                <p className="eyebrow">na tej lekcji</p>
                <ul>
                  {fm.goals.map((g) => (
                    <li key={g}>
                      <MiniMarkdown text={g} inline glossary={false} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          <LessonMarkdown
            markdown={data.markdown}
            subjectId={parts?.subjectId}
            currentHref={textbookId && lessonId ? `/lekcja/${textbookId}/${lessonId}` : undefined}
            accentColor={subjectTint(color)}
          />

          <footer className="lesson-footer">
            <div className="row wrap" style={{ gap: 10 }}>
              <button
                className={`btn ${done ? "" : "btn-primary"}`}
                onClick={() => textbookId && lessonId && toggle(textbookId, lessonId)}
                aria-pressed={done}
              >
                {done ? "✓ Ukończona – cofnij" : "Oznacz jako ukończoną"}
              </button>
              <Link to={backHref} className="btn btn-ghost">
                ← Wszystkie tematy
              </Link>
            </div>
            {(data.prev || data.next) && (
              <div className="lesson-nav">
                {data.prev &&
                  (data.prev.hasContent !== false ? (
                    <Link to={`/lekcja/${textbookId}/${data.prev.id}`} className="lesson-nav-card">
                      <span className="dim">← poprzedni temat</span>
                      <strong>{data.prev.title}</strong>
                    </Link>
                  ) : (
                    <div className="lesson-nav-card is-upcoming" aria-disabled="true">
                      <span className="dim">← poprzedni temat · w przygotowaniu</span>
                      <strong>{data.prev.title}</strong>
                    </div>
                  ))}
                {data.next &&
                  (data.next.hasContent !== false ? (
                    <Link to={`/lekcja/${textbookId}/${data.next.id}`} className="lesson-nav-card next">
                      <span className="dim">następny temat →</span>
                      <strong>{data.next.title}</strong>
                    </Link>
                  ) : (
                    <div className="lesson-nav-card next is-upcoming" aria-disabled="true">
                      <span className="dim">następny temat · w przygotowaniu</span>
                      <strong>{data.next.title}</strong>
                    </div>
                  ))}
              </div>
            )}
            {(data.requirements.length > 0 || fm.keywords.length > 0) && (
              <div className="lesson-meta">
                {data.requirements.length > 0 && (
                  <div className="side-box">
                    <p className="eyebrow">podstawa programowa</p>
                    <ul className="side-reqs">
                      {data.requirements.map((r) => (
                        <li key={r.code}>
                          <span className="code-chip" style={{ "--chip": color } as CSSProperties}>
                            {r.code}
                          </span>
                          <span>{r.text || <span className="dim">treść po imporcie podstawy</span>}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {fm.keywords.length > 0 && (
                  <div className="side-box">
                    <p className="eyebrow">słowa kluczowe</p>
                    <div className="row wrap" style={{ gap: 6 }}>
                      {fm.keywords.map((k) => (
                        <span key={k} className="pill">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
}
