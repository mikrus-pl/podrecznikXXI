import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { MiniMarkdown } from "../MiniMarkdown";

export interface DerivationStep {
  /** opcjonalna etykieta etapu, np. „Krok 1 – Dziedzina równania” */
  label?: string;
  /** krótkie zdanie wprowadzające do tego wiersza */
  text?: string;
  /** czysty zapis LaTeX wyświetlany w osobnej linii (bez otaczających $$) */
  eq?: string;
  /** opcjonalna drobna uwaga pod równaniem */
  note?: string;
  /** etykieta operacji prowadzącej do kolejnego kroku */
  op?: string;
  /** wyjaśnienie logiki wyboru i szczegółów operacji (dymek hover/klik) */
  why?: string;
}

export interface DerivationSpec {
  title?: string;
  intro?: string;
  steps: DerivationStep[];
  result?: string;
  /** jeśli true, opisy przejść są domyślnie rozwinięte pod każdym łącznikiem */
  showAll?: boolean;
}

function normalizeEquation(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
    return trimmed.slice(2, -2).trim();
  }
  if (trimmed.startsWith("$") && trimmed.endsWith("$") && !trimmed.startsWith("$$") && trimmed.length > 2) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function TransitionPill({
  op,
  why,
  expandedAll,
}: {
  op?: string;
  why?: string;
  expandedAll: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; maxH: number; accent: string } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const pinnedRef = useRef(false);
  const popoverId = useId();

  const clearTimers = () => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const place = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 24);
    const popH = popoverRef.current?.scrollHeight ?? 200;
    const bars = [".topbar", ".lesson-bar"]
      .map((sel) => document.querySelector(sel)?.getBoundingClientRect())
      .filter((r): r is DOMRect => Boolean(r && r.height > 0 && r.bottom > 0))
      .map((r) => r.bottom);
    const minTop = Math.max(12, ...bars) + 8;
    const nav = document.querySelector(".mobile-nav")?.getBoundingClientRect();
    const maxBottom = (nav && nav.height > 0 ? nav.top : window.innerHeight) - 8;
    const accent = getComputedStyle(el).getPropertyValue("--w").trim();

    // Na szerokim ekranie dokujemy dymek z prawej strony pigułki, żeby nie zasłaniał równania powyżej ani poniżej
    const spaceRight = window.innerWidth - rect.right - 12;
    if (window.innerWidth >= 1024 && spaceRight >= 280) {
      const maxH = Math.max(160, maxBottom - minTop);
      const h = Math.min(popH, maxH);
      const left = Math.min(rect.right + 12, window.innerWidth - popW - 12);
      const idealTop = rect.top + rect.height / 2 - h / 2;
      const top = Math.max(minTop, Math.min(maxBottom - h, idealTop));
      setCoords({ top, left, maxH, accent });
      return;
    }

    const spaceAbove = rect.top - 10 - minTop;
    const spaceBelow = maxBottom - (rect.bottom + 10);
    const below = spaceBelow >= popH || spaceBelow >= spaceAbove;
    const maxH = Math.max(130, below ? spaceBelow : spaceAbove);
    const h = Math.min(popH, maxH);
    const top = below ? rect.bottom + 10 : Math.max(minTop, rect.top - 10 - h);
    const idealLeft = rect.left + rect.width / 2 - popW / 2;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, idealLeft));
    setCoords({ top, left, maxH, accent });
  }, []);

  const closeNow = useCallback(() => {
    clearTimers();
    pinnedRef.current = false;
    setOpen(false);
  }, []);

  const scheduleOpen = () => {
    if (expandedAll || !why) return;
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (open) return;
    openTimer.current = window.setTimeout(() => setOpen(true), 50);
  };

  const scheduleClose = (delay = 170) => {
    if (pinnedRef.current) return;
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    closeTimer.current = window.setTimeout(() => setOpen(false), delay);
  };

  useEffect(() => {
    if (expandedAll && open) closeNow();
  }, [expandedAll, open, closeNow]);

  useEffect(() => {
    if (!open) return;
    place();
    const raf = window.requestAnimationFrame(place);
    const onScroll = () => closeNow();
    const onResize = () => place();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNow();
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      closeNow();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, place, closeNow]);

  useEffect(() => () => clearTimers(), []);

  const label = op?.trim() || "Dlaczego ten krok?";

  return (
    <div className="deriv-transition">
      <div className="deriv-transition-row">
        <span className="deriv-arrow" aria-hidden="true">
          ↓
        </span>
        {why ? (
          <button
            ref={triggerRef}
            type="button"
            className={`deriv-op-pill${open ? " is-open" : ""}`}
            aria-expanded={expandedAll || open}
            aria-describedby={open ? popoverId : undefined}
            onMouseEnter={scheduleOpen}
            onMouseLeave={() => scheduleClose(170)}
            onFocus={() => {
              if (!expandedAll) {
                clearTimers();
                setOpen(true);
              }
            }}
            onBlur={(e) => {
              if (popoverRef.current?.contains(e.relatedTarget as Node)) return;
              scheduleClose(120);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (expandedAll) return;
              clearTimers();
              if (open && pinnedRef.current) {
                pinnedRef.current = false;
                setOpen(false);
              } else {
                pinnedRef.current = true;
                setOpen(true);
              }
            }}
          >
            <span className="deriv-op-text">
              <MiniMarkdown text={label} inline glossary={false} />
            </span>
            <span className="deriv-op-badge" aria-hidden="true" title="Najedź lub kliknij, aby zobaczyć logikę przejścia">
              ?
            </span>
          </button>
        ) : (
          <span className="deriv-op-static">
            <MiniMarkdown text={label} inline glossary={false} />
          </span>
        )}
      </div>
      {why && expandedAll && (
        <div className="deriv-why-inline">
          <span className="deriv-why-eyebrow">Logika przejścia</span>
          <div className="deriv-why-body">
            <MiniMarkdown text={why} />
          </div>
        </div>
      )}
      {why && open && !expandedAll &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="tooltip"
            className="deriv-popover"
            style={
              {
                top: coords ? `${coords.top}px` : "-9999px",
                left: coords ? `${coords.left}px` : "-9999px",
                visibility: coords ? "visible" : "hidden",
                maxHeight: coords ? `${coords.maxH}px` : undefined,
                overflowY: "auto",
                "--w": coords?.accent || undefined,
              } as CSSProperties
            }
            onMouseEnter={() => {
              if (closeTimer.current !== null) {
                window.clearTimeout(closeTimer.current);
                closeTimer.current = null;
              }
            }}
            onMouseLeave={() => scheduleClose(150)}
          >
            <div className="deriv-popover-head">
              <span className="deriv-popover-eyebrow">Logika przejścia</span>
              <span className="deriv-popover-hint">hover / klik</span>
            </div>
            {op && (
              <div className="deriv-popover-op">
                <MiniMarkdown text={op} inline glossary={false} />
              </div>
            )}
            <div className="deriv-popover-body">
              <MiniMarkdown text={why} />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/**
 * Wielokrokowe przekształcenie równania: każdy wzór ma własną linię,
 * a między liniami znajduje się interaktywny przypis (hover/klik) tłumaczący
 * operację i logikę wyboru kolejnego kroku.
 */
export function DerivationSteps({
  intro,
  steps,
  result,
  showAll = false,
  embedded = false,
}: {
  intro?: string;
  steps: DerivationStep[];
  result?: string;
  showAll?: boolean;
  embedded?: boolean;
}) {
  const [expandedAll, setExpandedAll] = useState(showAll);
  const safeSteps = Array.isArray(steps) ? steps : [];
  const hasWhy = safeSteps.some((s) => Boolean(s?.why));

  return (
    <div className={`deriv-flow${embedded ? " is-embedded" : ""}`}>
      {(intro || hasWhy) && (
        <div className="deriv-top-row">
          {intro ? (
            <div className="deriv-intro">
              <MiniMarkdown text={intro} />
            </div>
          ) : (
            <span className="deriv-tip">Najedź na strzałkę między wierszami, aby sprawdzić logikę przekształcenia.</span>
          )}
          {hasWhy && (
            <button
              type="button"
              className="btn btn-sm deriv-toggle-all"
              onClick={() => setExpandedAll((v) => !v)}
              aria-pressed={expandedAll}
            >
              {expandedAll ? "Zwiń opisy przejść" : "Rozwiń wszystkie opisy"}
            </button>
          )}
        </div>
      )}
      {intro && hasWhy && !expandedAll && (
        <p className="deriv-tip-sub">Najedź na strzałkę między wierszami (lub kliknij ją), aby poznać logikę wyboru operacji.</p>
      )}
      <ol className="deriv-list">
        {safeSteps.map((step, idx) => {
          const isLast = idx === safeSteps.length - 1;
          const hasTransition = Boolean(step.op || step.why) && (!isLast || Boolean(result));
          const eqBlock = step.eq ? `$$\n${normalizeEquation(step.eq)}\n$$` : null;
          return (
            <li key={idx} className="deriv-item">
              <div className="deriv-step-card">
                {step.label && (
                  <div className="deriv-step-label">
                    <MiniMarkdown text={step.label} inline />
                  </div>
                )}
                {step.text && (
                  <div className="deriv-step-text">
                    <MiniMarkdown text={step.text} />
                  </div>
                )}
                {eqBlock && (
                  <div className="deriv-eq">
                    <MiniMarkdown text={eqBlock} glossary={false} />
                  </div>
                )}
                {step.note && (
                  <div className="deriv-step-note">
                    <MiniMarkdown text={step.note} />
                  </div>
                )}
              </div>
              {hasTransition && (
                <TransitionPill op={step.op} why={step.why} expandedAll={expandedAll} />
              )}
            </li>
          );
        })}
      </ol>
      {result && (
        <div className="deriv-result">
          <span className="deriv-result-tag">Wniosek</span>
          <div className="deriv-result-body">
            <MiniMarkdown text={result} />
          </div>
        </div>
      )}
    </div>
  );
}

export function Derivation({ spec }: { spec: DerivationSpec }) {
  return (
    <div className="widget derivation">
      <div className="widget-label">
        <span>⇄</span> {spec.title ?? "Przekształcenie krok po kroku"}
      </div>
      <DerivationSteps
        intro={spec.intro}
        steps={spec.steps ?? []}
        result={spec.result}
        showAll={spec.showAll}
      />
    </div>
  );
}
