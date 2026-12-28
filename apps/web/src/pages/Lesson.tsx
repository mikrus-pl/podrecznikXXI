import { Segmented } from "../components/Segmented";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { gradeLabel, levelLabel, plural, type Level, type SchoolId } from "@podrecznik/shared";
import { LessonScope, Prose, splitLesson, type LessonPart } from "../components/LessonMarkdown";
import { LessonPeekProvider } from "../components/LessonPeekDrawer";
import { MiniMarkdown } from "../components/MiniMarkdown";
import { Disclosure } from "../components/Collapse";
import { AppFrame, BookCard, ICON } from "../components/shell/AppFrame";
import { ApiError, useCatalog, useLesson, useToc } from "../lib/api";
import { useDocumentTitle } from "../lib/hooks";
import { LESSON_STATUS } from "../lib/labels";
import { findClass, useClasses } from "../lib/library";
import { recordLastLesson, useProgress } from "../lib/progress";
import "./Lesson.css";

/** textbookId: pp2026-sp-4-matematyka[-poziom] → części do linku spisu treści */
function parseTextbookId(id: string) {
  const m = /^(pp\d{4})-(sp|lo)-(\d)-(.+?)(?:-(podstawowy|rozszerzony))?$/.exec(id);
  if (!m) return null;
  return { versionId: m[1]!, school: m[2]!, grade: m[3]!, subjectId: m[4]!, level: m[5] ?? null };
}

/**
 * Sposób czytania lekcji: „część po części” (jeden arkusz naraz, przycisk „Dalej”) albo cała lekcja pod sobą.
 * Klasy IV–VI zaczynają od części – mniej naraz na ekranie; starsi od całości. Wybór pamiętamy osobno dla obu grup.
 */
type View = "czesci" | "calosc";
function useLessonView(young: boolean): [View, (v: View) => void] {
  const key = `pxxi:lesson-view:${young ? "mlodsi" : "starsi"}`;
  const [view, setView] = useState<View>(() => {
    try {
      const v = localStorage.getItem(key);
      if (v === "czesci" || v === "calosc") return v;
    } catch {
      /* brak pamięci – domyślne */
    }
    return young ? "czesci" : "calosc";
  });
  const set = useCallback(
    (v: View) => {
      setView(v);
      try {
        localStorage.setItem(key, v);
      } catch {
        /* zostaje do końca wizyty */
      }
    },
    [key],
  );
  return [view, set];
}

const plain = (title: string) => title.replace(/[*_`]/g, "");

/** Ścieżka części lekcji w menu bocznym: kółka z numerami, przeczytane zamalowane, bieżące wyróżnione. */
function PartsPath({ parts, active }: { parts: LessonPart[]; active: number }) {
  return (
    <ol className="path">
      {parts.map((p, i) => (
        <li key={p.id} className={i < active ? "is-past" : i === active ? "is-current" : undefined}>
          <Link className="path-item" to={`#${p.id}`} data-tip={plain(p.title)} aria-current={i === active ? "step" : undefined}>
            <span className="path-node" aria-hidden="true">
              {i + 1}
            </span>
            <span className="path-label">{plain(p.title)}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function LessonPage() {
  const { textbookId, lessonId } = useParams();
  const lesson = useLesson(textbookId, lessonId);
  const { data: catalog } = useCatalog();
  const { isDone, toggle, countDone } = useProgress();
  const progressRef = useRef<HTMLDivElement>(null);
  const [spy, setSpy] = useState(0);
  const parts = textbookId ? parseTextbookId(textbookId) : null;
  const { schools: classes } = useClasses();
  const subject = catalog?.subjects.find((s) => s.id === parts?.subjectId);
  const color = subject?.color ?? "#c6ff3d";
  const young = parts?.school === "sp" && Number(parts.grade) <= 6;
  const [view, setView] = useLessonView(young);
  const data = lesson.data;
  useDocumentTitle(data?.frontmatter.title);

  const split = useMemo(() => (data ? splitLesson(data.markdown) : { intro: "", parts: [] }), [data]);
  const sections = split.parts;
  const toc = useToc({
    versionId: parts?.versionId,
    school: parts?.school as SchoolId | undefined,
    grade: parts ? Number(parts.grade) : undefined,
    subjectId: parts?.subjectId,
    level: (parts?.level as Level | null) ?? null,
  });
  const chapters = toc.data?.textbook.chapters ?? null;
  const location = useLocation();
  const navigate = useNavigate();

  // część wskazana kotwicą w adresie (nagłówek części albo nagłówek niższego rzędu w jej środku)
  const hash = decodeURIComponent(location.hash.slice(1));
  const hashPart = useMemo(() => sections.findIndex((p) => p.id === hash || p.anchors.includes(hash)), [sections, hash]);
  const paged = view === "czesci" && sections.length > 1;
  const active = paged ? Math.max(0, hashPart) : spy;

  useEffect(() => {
    if (!data) return;
    if (!hash) return;
    const go = () => document.getElementById(hash)?.scrollIntoView({ behavior: "instant", block: "start" });
    const raf = window.requestAnimationFrame(go);
    // drugi raz po chwili: widżety nad kotwicą dorysowują się i przesuwają treść
    const late = window.setTimeout(go, 320);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(late);
    };
  }, [data, hash, view]);

  const bookLabel = `${subject?.name ?? "Podręcznik"}${parts ? ` · ${gradeLabel(parts.school as SchoolId, Number(parts.grade))}` : ""}`;
  useEffect(() => {
    if (!data || !textbookId || !lessonId) return;
    recordLastLesson({ textbookId, lessonId, title: data.frontmatter.title, bookLabel, href: `/lekcja/${textbookId}/${lessonId}` });
  }, [data, textbookId, lessonId, bookLabel]);

  useEffect(() => {
    // Pasek postępu ustawiamy wprost w DOM, a stan Reacta zmieniamy tylko, gdy zmienia się bieżąca część lekcji —
    // inaczej każde zdarzenie przewijania renderowałoby całą lekcję od nowa (Markdown, wzory, słownik).
    if (paged) {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${(active + 1) / Math.max(1, sections.length)})`;
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
      let current = 0;
      sections.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 150) current = i;
      });
      setSpy(current);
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
  }, [data, sections, paged, active]);

  const tocHref = parts
    ? `/podrecznik/${parts.versionId}/${parts.school}/${parts.grade}/${parts.subjectId}${parts.level ? `?level=${parts.level}` : ""}`
    : "/nauka";
  const backHref = `${tocHref}#${lessonId ?? ""}`;
  const chapterIndex = chapters ? chapters.findIndex((c) => c.lessons.some((l) => l.id === lessonId)) : -1;
  const chapter = chapterIndex >= 0 ? chapters![chapterIndex]! : null;
  const lessonNo = chapter ? chapter.lessons.findIndex((l) => l.id === lessonId) + 1 : 0;
  const total = chapters ? chapters.reduce((n, c) => n + c.lessons.length, 0) : 0;

  // podręcznik do podstawy, która tej klasy jeszcze nie obowiązuje, jest w menu podpisany – żeby nie pomylić go z obecnym
  const classRef = parts ? { school: parts.school as SchoolId, grade: Number(parts.grade) } : null;
  const bookVersion = parts ? findClass(classes, classRef)?.versions.find((v) => v.versionId === parts.versionId) : undefined;
  const book = (
    <BookCard
      subjectId={parts?.subjectId ?? ""}
      name={subject?.name ?? "Podręcznik"}
      sub={
        parts
          ? [gradeLabel(parts.school as SchoolId, Number(parts.grade)), levelLabel(parts.level as Level | null), bookVersion && !bookVersion.inForce && bookVersion.since ? "nowa podstawa" : ""]
              .filter(Boolean)
              .join(" · ")
          : ""
      }
      done={textbookId ? countDone(textbookId) : 0}
      total={total}
      to={backHref}
    />
  );
  const lessonCatalogHref = bookVersion && !bookVersion.inForce ? "/podreczniki?podstawa=nowa" : "/podreczniki";
  const frame = (side: ReactNode, bar: { where: string; now: string }, children: ReactNode) => (
    <LessonPeekProvider>
      <AppFrame color={color} side={side} bar={bar} catalogHref={lessonCatalogHref} back={{ to: backHref, label: `Wróć do spisu tematów: ${subject?.name ?? "Podręcznik"}` }}>
        {children}
      </AppFrame>
    </LessonPeekProvider>
  );

  if (lesson.isLoading) {
    return frame(
      book,
      { where: bookLabel, now: "Wczytuję lekcję…" },
      <div className="lesson">
        <div className="skeleton" style={{ height: 200 }} />
        <div className="skeleton" style={{ height: 560 }} />
      </div>,
    );
  }
  if (lesson.error || !data) {
    return frame(
      book,
      { where: bookLabel, now: "Tej lekcji jeszcze nie ma" },
      <div className="lesson">
        <div className="empty" style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 28, marginBottom: 10 }}>Tej lekcji jeszcze nie ma</h2>
          <p>{lesson.error instanceof ApiError ? lesson.error.message : "Nie udało się wczytać lekcji."}</p>
          <p style={{ marginTop: 18 }}>
            <Link className="btn" to={tocHref}>
              ← Spis tematów
            </Link>
          </p>
        </div>
      </div>,
    );
  }

  const fm = data.frontmatter;
  const done = textbookId && lessonId ? isDone(textbookId, lessonId) : false;
  const st = LESSON_STATUS[fm.status];
  const n = sections.length;
  const current = sections[active];
  const first = !paged || active === 0;
  const last = !paged || active === n - 1;
  const lessonHref = (id: string) => `/lekcja/${textbookId}/${id}`;

  const switchView = (next: View) => {
    if (next === view) return;
    // zostajemy przy tej samej części: adres dostaje jej kotwicę, a po zmianie widoku strona do niej przewija
    const id = sections[active]?.id;
    setView(next);
    if (id && id !== hash) navigate({ hash: `#${id}` }, { replace: true });
  };

  const side = (
    <>
      {book}
      <div className="side-section">
        {chapter && (
          <>
            <p className="side-kicker">
              Rozdział {chapterIndex + 1} · {chapter.title}
            </p>
            <div className="side-pager">
              {data.prev && data.prev.hasContent !== false ? (
                <Link to={lessonHref(data.prev.id)} aria-label={`Poprzedni temat: ${data.prev.title}`} title={data.prev.title}>
                  ‹
                </Link>
              ) : (
                <span className="side-pager-off" aria-hidden="true">
                  ‹
                </span>
              )}
              <span>
                temat <b>{lessonNo}</b> z {chapter.lessons.length}
              </span>
              {data.next && data.next.hasContent !== false ? (
                <Link to={lessonHref(data.next.id)} aria-label={`Następny temat: ${data.next.title}`} title={data.next.title}>
                  ›
                </Link>
              ) : (
                <span className="side-pager-off" aria-hidden="true">
                  ›
                </span>
              )}
            </div>
          </>
        )}
        <p className="side-title">{fm.title}</p>
        {n > 0 && <PartsPath parts={sections} active={active} />}
      </div>
    </>
  );

  const viewSwitch = n > 1 && (
    <Segmented className="segmented lesson-view" role="group" aria-label="Sposób czytania">
      <button aria-pressed={view === "czesci"} onClick={() => switchView("czesci")}>
        Część po części
      </button>
      <button aria-pressed={view === "calosc"} onClick={() => switchView("calosc")}>
        Cała lekcja
      </button>
    </Segmented>
  );

  const doneButton = (label: string) => (
    <button className={`btn ${done ? "" : "btn-primary"}`} onClick={() => textbookId && lessonId && toggle(textbookId, lessonId)} aria-pressed={done}>
      {done ? "✓ Ukończona – cofnij" : label}
    </button>
  );

  const renderPart = (p: LessonPart, i: number) => (
    <section key={p.id} id={p.id} className="sheet part view-enter" aria-labelledby={`${p.id}-t`}>
      <header className="part-head">
        <span className="part-no" aria-hidden="true">
          {i + 1}
        </span>
        <div className="part-title">
          {paged && (
            <p className="part-kicker">
              część {i + 1} z {n}
              <span className="beads" aria-hidden="true">
                {sections.map((s, j) => (
                  <i key={s.id} className={j < i ? "is-past" : j === i ? "is-current" : undefined} />
                ))}
              </span>
            </p>
          )}
          <h2 id={`${p.id}-t`}>
            <MiniMarkdown text={p.title} inline glossary={false} />
          </h2>
        </div>
      </header>
      <Prose markdown={p.body} />
      {paged && (
        <nav className="part-nav" aria-label="Części lekcji">
          {i > 0 ? (
            <Link className="btn btn-ghost" to={`#${sections[i - 1]!.id}`}>
              ← Wstecz
            </Link>
          ) : (
            <span />
          )}
          {i < n - 1 ? (
            <Link className="btn btn-primary part-next" to={`#${sections[i + 1]!.id}`}>
              <span className="part-next-text">
                <span>Dalej</span>
                <strong>{plain(sections[i + 1]!.title)}</strong>
              </span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ) : (
            doneButton("Koniec lekcji – oznacz jako ukończoną")
          )}
        </nav>
      )}
    </section>
  );

  return frame(
    side,
    {
      where: chapter ? `temat ${lessonNo} z ${chapter.lessons.length}${n > 0 ? ` · część ${active + 1} z ${n}` : ""}` : bookLabel,
      now: current ? plain(current.title) : fm.title,
    },
    <div className="lesson" data-wiek={young ? "mlodsi" : "starsi"} data-view={paged ? "czesci" : "calosc"}>
      <div className="reading-progress" ref={progressRef} style={{ transform: "scaleX(0)" }} aria-hidden="true" />

      <nav className="lesson-context" aria-label="Powrót do spisu tematów">
        <Link to={backHref} className="lesson-back-link">
          {ICON.back}
          <span>
            {subject?.name ?? "Podręcznik"}
            {chapter ? ` · Rozdział ${chapterIndex + 1}: ${chapter.title}` : parts ? ` · ${gradeLabel(parts.school as SchoolId, Number(parts.grade))}` : ""}
          </span>
        </Link>
        {first ? (
          chapter && (
            <span className="lesson-context-meta">
              temat {lessonNo} z {chapter.lessons.length}
            </span>
          )
        ) : (
          <span className="lesson-context-right">
            <span className="lesson-context-meta">
              część {active + 1} z {n}
            </span>
            <button type="button" className="lesson-strip-all" onClick={() => switchView("calosc")}>
              Pokaż całą lekcję
            </button>
          </span>
        )}
      </nav>

      {first ? (
        <header className="lesson-hero">
          <h1>{fm.title}</h1>
          <div className="lesson-tools">
            {fm.minutes && <span className="lesson-chip">ok. {fm.minutes} min</span>}
            {n > 1 && (
              <span className="lesson-chip">
                {n} {plural(n, "część", "części", "części")}
              </span>
            )}
            {viewSwitch}
          </div>
          {fm.goals.length > 0 && (
            <div className="lesson-goals">
              <p className="lesson-goals-label">Na tej lekcji</p>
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
      ) : (
        <div className="lesson-strip">
          <Link to={`#${sections[0]!.id}`} className="lesson-strip-title">
            {fm.title}
          </Link>
        </div>
      )}

      <LessonScope subjectId={parts?.subjectId} currentHref={textbookId && lessonId ? `/lekcja/${textbookId}/${lessonId}` : undefined}>
        {first && split.intro && (
          <div className="sheet">
            <Prose markdown={split.intro} />
          </div>
        )}
        {paged ? current && renderPart(current, active) : sections.map(renderPart)}
      </LessonScope>

      {last && (
        <footer className="lesson-footer">
          {!paged && (
            <div className="row wrap" style={{ gap: 10 }}>
              {doneButton("Oznacz jako ukończoną")}
              <Link to={backHref} className="btn btn-ghost">
                ← Wszystkie tematy
              </Link>
            </div>
          )}
          {(data.prev || data.next) && (
            <div className="lesson-nav">
              {data.prev &&
                (data.prev.hasContent !== false ? (
                  <Link to={lessonHref(data.prev.id)} className="lesson-nav-card">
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
                  <Link to={lessonHref(data.next.id)} className="lesson-nav-card next">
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
            // dla ucznia to szum – zostaje pod ręką nauczyciela i rodzica, zwinięte
            <Disclosure className="lesson-about" summary="Dla nauczyciela i rodzica: podstawa programowa">
              <div className="lesson-about-body">
                <p className="row wrap" style={{ gap: 8 }}>
                  <span className={`pill ${st.cls}`}>
                    <span className="dot" /> lekcja: {st.label}
                  </span>
                  {fm.keywords.map((k) => (
                    <span key={k} className="pill">
                      {k}
                    </span>
                  ))}
                </p>
                {data.requirements.length > 0 && (
                  <ul className="side-reqs">
                    {data.requirements.map((r) => (
                      <li key={r.code}>
                        <span className="code-chip" style={{ "--chip": "var(--el)" } as CSSProperties}>
                          {r.code}
                        </span>
                        <span>{r.text || <span className="dim">treść po imporcie podstawy</span>}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Disclosure>
          )}
        </footer>
      )}
    </div>,
  );
}
