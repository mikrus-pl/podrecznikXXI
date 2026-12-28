import {
  useCallback,
  useLayoutEffect,
  useSyncExternalStore,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "react-router";
import { gradeLabel, levelLabel, plural, type Level, type SchoolId } from "@podrecznik/shared";
import { ApiError, useCatalog, useLesson, useToc } from "../lib/api";
import { LessonScope, Prose, splitLesson } from "./LessonMarkdown";
import { nextPeekEntry, visitedPages, type PeekEntry, type PeekVisit } from "./lessonPeekHistory";
import { LessonPeekContext, LessonSplitContext, parseLessonHref, type PeekTarget } from "./LessonPeekContext";
import { ScenePausedContext } from "../scenes/kit/context";
import { MiniMarkdown } from "./MiniMarkdown";
import "./lesson-peek.css";

function parseTextbookId(id: string) {
  const m = /^(pp\d{4})-(sp|lo)-(\d)-(.+?)(?:-(podstawowy|rozszerzony))?$/.exec(id);
  if (!m) return null;
  return { versionId: m[1]!, school: m[2]!, grade: m[3]!, subjectId: m[4]!, level: m[5] ?? null };
}

const plain = (title: string) => title.replace(/[*_`]/g, "");

function PeekDrawerView({
  target,
  visible,
  closeRef,
  historyCount,
  onBack,
  onClose,
  onNavigateInPanel,
  onOpenFull,
}: {
  target: PeekTarget;
  visible: boolean;
  closeRef?: Ref<HTMLButtonElement>;
  historyCount: number;
  onBack: () => void;
  onClose: () => void;
  onNavigateInPanel: (href: string, trigger: HTMLElement) => void;
  onOpenFull: (href: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const position = useRef<number | null>(null);
  const lesson = useLesson(target.textbookId, target.lessonId);
  const { data: catalog } = useCatalog();
  const parts = useMemo(() => parseTextbookId(target.textbookId), [target.textbookId]);
  const subject = catalog?.subjects.find((s) => s.id === parts?.subjectId);
  const peekColor = subject?.color ?? "#c6ff3d";
  const toc = useToc({
    versionId: parts?.versionId,
    school: parts?.school as SchoolId | undefined,
    grade: parts ? Number(parts.grade) : undefined,
    subjectId: parts?.subjectId,
    level: (parts?.level as Level | null) ?? null,
  });
  const data = lesson.data;
  const split = useMemo(() => (data ? splitLesson(data.markdown) : { intro: "", parts: [] }), [data]);
  const sections = split.parts;

  const chapters = toc.data?.textbook.chapters ?? null;
  const chapterIndex = chapters ? chapters.findIndex((c) => c.lessons.some((l) => l.id === target.lessonId)) : -1;
  const chapter = chapterIndex >= 0 ? chapters![chapterIndex]! : null;
  const lessonNo = chapter ? chapter.lessons.findIndex((l) => l.id === target.lessonId) + 1 : 0;

  const fullHref = `/lekcja/${target.textbookId}/${target.lessonId}${target.hash ? `#${encodeURIComponent(target.hash)}` : ""}`;
  const currentHref = `/lekcja/${target.textbookId}/${target.lessonId}`;

  const scrollToAnchor = useCallback((hashId: string) => {
    const container = scrollRef.current;
    if (!container) return;
    const escaped =
      typeof CSS !== "undefined" && typeof CSS.escape === "function"
        ? CSS.escape(hashId)
        : hashId.replace(/["\\]/g, "\\$&");
    const el = container.querySelector<HTMLElement>(`[id="${escaped}"]`);
    if (!el) return;
    const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 16;
    container.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, []);

  // Kotwica ma znaczenie tylko przy wejściu. Po powrocie liczy się
  // położenie wybrane przez czytelnika, także gdy przewinął na samą górę.
  const loaded = Boolean(data);
  useLayoutEffect(() => {
    const container = scrollRef.current;
    if (!visible || !loaded || !container) return;
    if (position.current !== null) {
      container.scrollTop = position.current;
    } else if (target.hash) {
      const hash = target.hash;
      const frame = requestAnimationFrame(() => scrollToAnchor(hash));
      return () => cancelAnimationFrame(frame);
    }
  }, [target.hash, loaded, visible, scrollToAnchor]);

  const metaParts = parts
    ? [
        subject?.name ?? "Podręcznik",
        gradeLabel(parts.school as SchoolId, Number(parts.grade)),
        levelLabel(parts.level as Level | null),
      ].filter(Boolean)
    : [subject?.name ?? "Podręcznik"];

  const prev = data?.prev?.hasContent !== false ? data?.prev : null;
  const next = data?.next?.hasContent !== false ? data?.next : null;
  const moveTo = (id: string, button: HTMLButtonElement) =>
    onNavigateInPanel(`/lekcja/${target.textbookId}/${id}`, button);

  return (
    <div
      className="peek-page tinted"
      hidden={!visible}
      inert={!visible}
      style={{ "--subject": peekColor } as CSSProperties}
    >
      <header className="peek-head">
        <div className="peek-head-left">
          {historyCount > 0 && (
            <button
              type="button"
              className="peek-btn peek-back"
              onClick={onBack}
              aria-label="Wróć do poprzednio podglądanej lekcji"
              title="Wróć do poprzednio otwartej lekcji w tym panelu"
            >
              ← Wróć
            </button>
          )}
          <div className="peek-meta">
            <span className="peek-dot" aria-hidden="true" />
            <span className="peek-meta-text">{metaParts.join(" · ")}</span>
          </div>
        </div>
        <div className="peek-head-right">
          <button
            type="button"
            className="peek-btn peek-open-full"
            onClick={() => onOpenFull(fullHref)}
            title="Przejdź do tej lekcji na pełnym ekranie"
          >
            <span>Pełna lekcja</span>
            <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            className="peek-close"
            ref={closeRef}
            onClick={onClose}
            aria-label="Zamknij panel podglądu"
            title="Zamknij panel (Esc)"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </header>

      <nav className="peek-pager" aria-label="Nawigacja po lekcjach w panelu bocznym">
        <button
          type="button"
          className="peek-pager-btn"
          disabled={!prev}
          title={data?.prev ? data.prev.title : "Brak poprzedniej lekcji"}
          onClick={(e) => prev && moveTo(prev.id, e.currentTarget)}
        >
          <span aria-hidden="true">‹</span>
          <span>Poprzednia</span>
        </button>
        <span className="peek-pager-info" title={chapter ? `${chapter.title}` : data?.frontmatter.title}>
          {chapter ? (
            <>
              <span className="peek-pager-chapter">Rozdz. {chapterIndex + 1}</span>
              <span>
                {" "}
                · temat <b>{lessonNo}</b> z {chapter.lessons.length}
              </span>
            </>
          ) : (
            <span>{data?.frontmatter.title ?? "Podgląd lekcji"}</span>
          )}
        </span>
        <button
          type="button"
          className="peek-pager-btn"
          disabled={!next}
          title={data?.next ? data.next.title : "Brak następnej lekcji"}
          onClick={(e) => next && moveTo(next.id, e.currentTarget)}
        >
          <span>Następna</span>
          <span aria-hidden="true">›</span>
        </button>
      </nav>

      <div
        className="peek-body"
        ref={scrollRef}
        onScroll={(event) => {
          if (visible) position.current = event.currentTarget.scrollTop;
        }}
      >
        {lesson.isLoading && (
          <div className="peek-state">
            <div className="skeleton" style={{ height: 140, borderRadius: 18 }} />
            <div className="skeleton" style={{ height: 320, borderRadius: 18, marginTop: 14 }} />
          </div>
        )}

        {(lesson.error || (!lesson.isLoading && !data)) && (
          <div className="peek-state">
            <div className="empty">
              <h2 style={{ fontSize: 22, marginBottom: 8 }}>Nie udało się wczytać lekcji</h2>
              <p>
                {lesson.error instanceof ApiError ? lesson.error.message : "Ta lekcja nie jest jeszcze dostępna."}
              </p>
              <p style={{ marginTop: 16 }}>
                <button type="button" className="btn" onClick={onClose}>
                  Zamknij podgląd
                </button>
              </p>
            </div>
          </div>
        )}

        {data && (
          <div className="peek-lesson">
            <header className="peek-hero">
              <h1>{data.frontmatter.title}</h1>
              <div className="peek-chips">
                {data.frontmatter.minutes && <span className="lesson-chip">ok. {data.frontmatter.minutes} min</span>}
                {sections.length > 1 && (
                  <span className="lesson-chip">
                    {sections.length} {plural(sections.length, "część", "części", "części")}
                  </span>
                )}
              </div>
              {data.frontmatter.goals.length > 0 && (
                <div className="lesson-goals peek-goals">
                  <p className="lesson-goals-label">Na tej lekcji</p>
                  <ul>
                    {data.frontmatter.goals.map((g) => (
                      <li key={g}>
                        <MiniMarkdown text={g} inline glossary={false} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </header>

            <LessonScope
              subjectId={parts?.subjectId}
              currentHref={currentHref}
              accentColor={peekColor}
              onSameLessonAnchor={scrollToAnchor}
            >
              {split.intro && (
                <div className="sheet peek-sheet">
                  <Prose markdown={split.intro} />
                </div>
              )}
              {sections.map((p, i) => (
                <section
                  key={`${target.textbookId}/${target.lessonId}/${p.id}`}
                  id={p.id}
                  className="sheet part peek-sheet"
                >
                  <header className="part-head">
                    <span className="part-no" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className="part-title">
                      <h2>
                        <MiniMarkdown text={plain(p.title)} inline glossary={false} />
                      </h2>
                    </div>
                  </header>
                  <Prose markdown={p.body} />
                </section>
              ))}
            </LessonScope>

            <footer className="peek-footer">
              {(data.prev || data.next) && (
                <div className="lesson-nav peek-nav-grid">
                  {data.prev &&
                    (prev ? (
                      <button
                        type="button"
                        className="lesson-nav-card peek-nav-card"
                        onClick={(e) => moveTo(prev.id, e.currentTarget)}
                      >
                        <span className="dim">← poprzedni temat</span>
                        <strong>{data.prev.title}</strong>
                      </button>
                    ) : (
                      <div className="lesson-nav-card is-upcoming" aria-disabled="true">
                        <span className="dim">← poprzedni temat · w przygotowaniu</span>
                        <strong>{data.prev.title}</strong>
                      </div>
                    ))}
                  {data.next &&
                    (next ? (
                      <button
                        type="button"
                        className="lesson-nav-card next peek-nav-card"
                        onClick={(e) => moveTo(next.id, e.currentTarget)}
                      >
                        <span className="dim">następny temat →</span>
                        <strong>{data.next.title}</strong>
                      </button>
                    ) : (
                      <div className="lesson-nav-card next is-upcoming" aria-disabled="true">
                        <span className="dim">następny temat · w przygotowaniu</span>
                        <strong>{data.next.title}</strong>
                      </div>
                    ))}
                </div>
              )}
              <div className="peek-footer-actions">
                <button type="button" className="btn btn-primary" onClick={() => onOpenFull(fullHref)}>
                  Otwórz pełną lekcję ↗
                </button>
                <button type="button" className="btn btn-ghost" onClick={onClose}>
                  Zamknij podgląd
                </button>
              </div>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}

const wideScreen = "(min-width: 1120px)";
function subscribeWidth(notify: () => void) {
  const mq = window.matchMedia(wideScreen);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}
function isWide() {
  return window.matchMedia(wideScreen).matches;
}

function PeekDialog({
  opened,
  modal,
  close,
  children,
}: {
  opened: boolean;
  modal: boolean;
  close: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    if (!opened) return;
    const element = dialog.current!;
    if (modal) element.showModal();
    else element.show();
    return () => element.close();
  }, [opened, modal]);

  useEffect(() => {
    if (!opened || modal) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector(".search-overlay")) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened, modal, close]);

  return createPortal(
    <dialog
      className="peek-drawer"
      ref={dialog}
      aria-label="Podgląd powiązanej lekcji"
      aria-modal={modal}
      onKeyDown={(event) => {
        // Skrót wyszukiwania całego portalu nie może otwierać okna za modalnym podglądem.
        if (modal && (event.key === "/" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k"))) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (
          modal &&
          event.target === event.currentTarget &&
          event.clientX < event.currentTarget.getBoundingClientRect().left
        )
          close();
      }}
    >
      {children}
    </dialog>,
    document.body,
  );
}

export function LessonPeekProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const wide = useSyncExternalStore(subscribeWidth, isWide);
  const entry: PeekEntry | null = location.state?.lessonPeek ?? null;
  const [pages, setPages] = useState<PeekVisit[]>([]);
  const triggers = useRef(new Map<string, HTMLElement>());
  const pendingFull = useRef<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previous = useRef<PeekEntry | null>(null);

  // Nowa gałąź usuwa tylko porzuconą część historii. Wstecz i Dalej
  // odnajdują istniejącą instancję po kluczu wpisu nadanym przez router.
  if (entry) {
    const next = visitedPages(pages, { ...entry, key: location.key });
    if (next !== pages) setPages(next);
  } else if (pages.length && pages[0]!.rootKey !== location.key) {
    setPages([]);
  }

  const open = useCallback(
    (href: string, trigger: HTMLElement) => {
      const target = parseLessonHref(href);
      if (!target) return;
      triggers.current.set(location.key, trigger);
      const lessonPeek = nextPeekEntry(entry, location.key, target);
      const { pathname, search, hash } = location;
      void navigate(
        { pathname, search, hash },
        {
          state: { lessonPeek },
          preventScrollReset: true,
        },
      );
    },
    [entry, location, navigate],
  );

  const goBack = useCallback(() => void navigate(-1), [navigate]);
  const close = useCallback(() => {
    if (entry) void navigate(-entry.depth);
  }, [entry, navigate]);

  const openFull = useCallback(
    (href: string) => {
      // Najpierw wracamy do wpisu głównej lekcji. Następny PUSH zastąpi
      // porzuconą gałąź, więc Wstecz nie otworzy ponownie całego panelu.
      pendingFull.current = href;
      close();
    },
    [close],
  );

  useLayoutEffect(() => {
    const prev = previous.current;
    previous.current = entry;
    const returning = prev && (entry ? prev.depth > entry.depth : location.key === prev.rootKey);
    const trigger = triggers.current.get(location.key);
    const keys = new Set(pages.map((page) => page.key));
    if (pages.length) keys.add(pages[0]!.rootKey);
    for (const key of triggers.current.keys()) {
      if (!keys.has(key)) triggers.current.delete(key);
    }

    if (pendingFull.current && !entry) {
      const href = pendingFull.current;
      pendingFull.current = null;
      if (returning) void navigate(href);
      return;
    }
    if (returning && trigger?.isConnected) {
      trigger.focus({ preventScroll: true });
    } else if (entry) {
      closeRef.current?.focus({ preventScroll: true });
    }
  }, [entry, pages, location.key, navigate]);

  const actions = useMemo(() => ({ open, close }), [open, close]);
  return (
    <LessonPeekContext.Provider value={actions}>
      <LessonSplitContext.Provider value={Boolean(entry) && wide}>{children}</LessonSplitContext.Provider>
      {pages.length > 0 && (
        <PeekDialog opened={!!entry} modal={!wide} close={close}>
          {/* Nie odmontowujemy widżetów ani nie uruchamiamy ponownie efektów
              inicjalizujących krok. Każda wizyta ma własne kontrolki i quizy. */}
          {pages.map((page) => (
            <ScenePausedContext.Provider key={page.key} value={page.key !== location.key}>
              <PeekDrawerView
                target={page.target}
                visible={page.key === location.key}
                closeRef={page.key === location.key ? closeRef : undefined}
                historyCount={page.depth - 1}
                onBack={goBack}
                onClose={close}
                onNavigateInPanel={open}
                onOpenFull={openFull}
              />
            </ScenePausedContext.Provider>
          ))}
        </PeekDialog>
      )}
    </LessonPeekContext.Provider>
  );
}
