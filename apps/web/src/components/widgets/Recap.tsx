import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { parseLessonHref, useLessonPeek } from "../LessonPeekContext";
import { MiniMarkdown } from "../MiniMarkdown";

export interface RecapTab {
  /** krótka nazwa zakładki */
  label: string;
  /** przypomnienie pojęcia (Markdown + wzory KaTeX) */
  text: string;
  /** opcjonalny link do lekcji źródłowej, np. /lekcja/... */
  link?: string;
  /** opcjonalny tekst przycisku linku */
  linkLabel?: string;
}

export interface RecapSpec {
  title?: string;
  prompt?: string;
  /** czy szuflada ma być otwarta od razu (domyślnie false – zakładka do rozwinięcia) */
  open?: boolean;
  tabs: RecapTab[];
}

/** 1 karta, 2–4 karty, 5–21 kart, 22–24 karty… */
function cardsLabel(n: number): string {
  if (n === 1) return "karta";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? "karty" : "kart";
}

/**
 * Zakładka przypomnienia wcześniejszych powiązanych pojęć.
 * Domyślnie zwinięta, żeby nie przerywać czytania tym, którzy pamiętają podstawy;
 * po kliknięciu otwiera karty z najważniejszymi pojęciami i linkiem do lekcji źródłowej.
 */
export function Recap({ spec }: { spec: RecapSpec }) {
  const peek = useLessonPeek();
  const tabs = (Array.isArray(spec.tabs) ? spec.tabs : []).filter((t): t is RecapTab => Boolean(t) && typeof t === "object");
  const [open, setOpen] = useState(Boolean(spec.open));
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) return null;
  const activeIdx = Math.min(active, tabs.length - 1);
  const current = tabs[activeIdx]!;

  // zakładki jak w ARIA „tabs”: strzałki w lewo/prawo, Home i End przełączają kartę
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`widget recap${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="recap-toggle"
        aria-expanded={open}
        aria-controls={open ? `${baseId}-body` : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="recap-toggle-left">
          <span className="recap-bookmark" aria-hidden="true">
            ↺
          </span>
          <span className="recap-heading">
            <span className="recap-eyebrow">Zakładka przypomnienia</span>
            <span className="recap-title">{spec.title ?? "Powiązane pojęcia z wcześniejszych lekcji"}</span>
          </span>
        </span>
        <span className="recap-toggle-right">
          <span className="recap-count">
            {tabs.length} {cardsLabel(tabs.length)}
          </span>
          <span className="recap-chevron" aria-hidden="true">
            {open ? "▴" : "▾"}
          </span>
        </span>
      </button>

      {open && (
        <div id={`${baseId}-body`} className="recap-body">
          {spec.prompt && (
            <div className="recap-prompt">
              <MiniMarkdown text={spec.prompt} />
            </div>
          )}
          <div className="recap-tabs" role="tablist" aria-label={spec.title ?? "Powiązane pojęcia"}>
            {tabs.map((tab, i) => {
              const selected = i === activeIdx;
              return (
                <button
                  key={i}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${baseId}-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={`recap-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <MiniMarkdown text={tab.label} inline glossary={false} />
                </button>
              );
            })}
          </div>
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeIdx}`}
            tabIndex={0}
            className="recap-panel"
          >
            <MiniMarkdown text={current.text} />
            {current.link && (
              <div className="recap-link-row">
                {current.link.startsWith("/lekcja/") && peek && parseLessonHref(current.link) ? (
                  <a
                    href={current.link}
                    className="recap-link"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      peek.open(current.link!, e.currentTarget);
                    }}
                  >
                    <span>{current.linkLabel ?? "Otwórz lekcję w panelu obok"}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ) : current.link.startsWith("/") ? (
                  <Link to={current.link} className="recap-link">
                    <span>{current.linkLabel ?? "Otwórz lekcję wprowadzającą"}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <a href={current.link} target="_blank" rel="noreferrer" className="recap-link">
                    <span>{current.linkLabel ?? "Otwórz źródło"}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
