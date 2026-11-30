import { useId, useState } from "react";
import { Link } from "react-router";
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

/**
 * Zakładka przypomnienia wcześniejszych powiązanych pojęć.
 * Domyślnie zwinięta, żeby nie przerywać czytania tym, którzy pamiętają podstawy;
 * po kliknięciu otwiera karty z najważniejszymi pojęciami i linkiem do lekcji źródłowej.
 */
export function Recap({ spec }: { spec: RecapSpec }) {
  const tabs = Array.isArray(spec.tabs) ? spec.tabs : [];
  const [open, setOpen] = useState(Boolean(spec.open));
  const [active, setActive] = useState(0);
  const baseId = useId();

  if (tabs.length === 0) return null;
  const current = tabs[Math.min(active, tabs.length - 1)]!;

  return (
    <div className={`widget recap${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="recap-toggle"
        aria-expanded={open}
        aria-controls={`${baseId}-body`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="recap-toggle-left">
          <span className="recap-bookmark" aria-hidden="true">
            🔖
          </span>
          <span className="recap-heading">
            <span className="recap-eyebrow">Zakładka przypomnienia</span>
            <span className="recap-title">{spec.title ?? "Powiązane pojęcia z wcześniejszych lekcji"}</span>
          </span>
        </span>
        <span className="recap-toggle-right">
          <span className="recap-count">
            {tabs.length} {tabs.length === 1 ? "karta" : tabs.length < 5 ? "karty" : "kart"}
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
              const selected = i === active;
              return (
                <button
                  key={i}
                  id={`${baseId}-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  className={`recap-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <MiniMarkdown text={tab.label} inline glossary={false} />
                </button>
              );
            })}
          </div>
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="recap-panel"
          >
            <MiniMarkdown text={current.text} />
            {current.link && (
              <div className="recap-link-row">
                {current.link.startsWith("/") ? (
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
