import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router";
import { extractHeadings, LessonMarkdown } from "../components/LessonMarkdown";
import { ApiError, useCatalog, useLesson } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS } from "../lib/labels";
import { useProgress } from "../lib/progress";
import "./Lesson.css";

/** textbookId: pp2026-sp-4-matematyka[-poziom] → części do linku spisu treści */
function parseTextbookId(id: string) {
  const m = /^(pp\d{4})-(sp|lo)-(\d)-(.+?)(?:-(podstawowy|rozszerzony))?$/.exec(id);
  if (!m) return null;
  return { versionId: m[1]!, school: m[2]!, grade: m[3]!, subjectId: m[4]!, level: m[5] ?? null };
}

export function LessonPage() {
  const { textbookId, lessonId } = useParams();
  const lesson = useLesson(textbookId, lessonId);
  const { data: catalog } = useCatalog();
  const { isDone, toggle } = useProgress();
  const [progress, setProgress] = useState(0);
  const parts = textbookId ? parseTextbookId(textbookId) : null;
  const subject = catalog?.subjects.find((s) => s.id === parts?.subjectId);
  const color = subject?.color ?? "#c6ff3d";
  const data = lesson.data;
  useDocumentTitle(data?.frontmatter.title);

  const headings = useMemo(() => (data ? extractHeadings(data.markdown) : []), [data]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [data]);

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

  return (
    <div className="lesson-page" style={{ "--el": color } as CSSProperties}>
      <div className="reading-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="page lesson-grid">
        <article className="lesson-article">
          <nav className="crumbs" aria-label="Okruszki">
            <Link to={tocHref}>← {subject?.name ?? "Spis treści"}</Link>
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
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          <LessonMarkdown markdown={data.markdown} />

          <footer className="lesson-footer">
            <button
              className={`btn ${done ? "" : "btn-primary"}`}
              onClick={() => textbookId && lessonId && toggle(textbookId, lessonId)}
              aria-pressed={done}
            >
              {done ? "✓ Ukończona — cofnij" : "Oznacz jako ukończoną"}
            </button>
            <div className="lesson-nav">
              {data.prev && (
                <Link to={`/lekcja/${textbookId}/${data.prev.id}`} className="lesson-nav-card">
                  <span className="dim">← poprzedni temat</span>
                  <strong>{data.prev.title}</strong>
                </Link>
              )}
              {data.next && (
                <Link to={`/lekcja/${textbookId}/${data.next.id}`} className="lesson-nav-card next">
                  <span className="dim">następny temat →</span>
                  <strong>{data.next.title}</strong>
                </Link>
              )}
            </div>
          </footer>
        </article>

        <aside className="lesson-side">
          <div className="lesson-side-inner">
            {headings.length > 0 && (
              <div className="side-box">
                <p className="eyebrow">w tej lekcji</p>
                <ol className="side-toc">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </div>
            )}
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
        </aside>
      </div>
    </div>
  );
}
