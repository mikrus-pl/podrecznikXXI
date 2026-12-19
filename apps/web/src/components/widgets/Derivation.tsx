import { Prediction, type PredictionSpec } from "./Prediction";
import { Collapse } from "../Collapse";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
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

/**
 * Jedno zadanie (podpunkt) rozwiązywane osobno: własna karta z zadaniem, sposobem, krokami i wynikiem.
 * Między podpunktami nie ma strzałek – nie wynikają jeden z drugiego.
 */
export interface DerivationPart {
  /** oznaczenie podpunktu, np. „b)” */
  label?: string;
  /** zadanie do policzenia (czysty LaTeX), np. `14 \cdot 5` – pokazane na górze karty */
  task?: string;
  /** sposób (strategia) jednym zdaniem – nazwany wprost etykietą „Sposób” */
  idea?: string;
  steps?: DerivationStep[];
  /** pełna równość z wynikiem (czysty LaTeX), np. `14 \cdot 5 = 70` */
  final?: string;
}

export interface DerivationSpec {
  prediction?: PredictionSpec;
  title?: string;
  intro?: string;
  steps?: DerivationStep[];
  result?: string;
  /** jeśli true, opisy przejść są domyślnie rozwinięte pod każdym łącznikiem */
  showAll?: boolean;
  /** skrót dla jednego zadania: to samo co `parts` z jednym elementem */
  task?: string;
  idea?: string;
  final?: string;
  /** kilka osobnych zadań (podpunktów) – każde we własnej karcie */
  parts?: DerivationPart[];
}

function normalizeEquation(raw: unknown): string {
  const trimmed = String(raw ?? "").trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.length > 4) {
    return trimmed.slice(2, -2).trim();
  }
  if (trimmed.startsWith("$") && trimmed.endsWith("$") && !trimmed.startsWith("$$") && trimmed.length > 2) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

/**
 * Tytuł lub etykieta to jedna linijka: „1. Dodawanie…” czy „- …” nie może zamienić się
 * w listę ani nagłówek Markdownu (lista w przycisku albo etykiecie rozbija układ).
 */
export function inlineText(text: unknown): string {
  return String(text ?? "")
    .replace(/^(\s*)(\d+)([.)])(\s)/, "$1$2\\$3$4")
    .replace(/^(\s*)([-+*#>])(\s)/, "$1\\$2$3");
}

/** Tytuł widżetu w etykiecie: wzory ($…$) przez KaTeX, a nie surowe dolary. */
export function WidgetTitle({ text }: { text: string }) {
  return (
    <span className="widget-label-text">
      <MiniMarkdown text={inlineText(text)} inline glossary={false} />
    </span>
  );
}

const TIP = "Kliknij lub dotknij opis między wierszami, aby zobaczyć, dlaczego robimy ten krok.";

/** Dymek dokujemy obok całego widżetu – tylko wtedy nie zasłania żadnego wzoru. */
const DOCK_GAP = 16;
const DOCK_MIN_W = 220;
const DOCK_MAX_W = 360;

function dockSlot(trigger: HTMLElement): { left: number; width: number } | null {
  const host = trigger.closest<HTMLElement>(".widget") ?? trigger.closest<HTMLElement>(".deriv-flow");
  if (!host) return null;
  const viewportW = document.documentElement.clientWidth || window.innerWidth;
  const left = host.getBoundingClientRect().right + DOCK_GAP;
  const width = Math.min(DOCK_MAX_W, viewportW - left - DOCK_GAP);
  return width >= DOCK_MIN_W ? { left, width } : null;
}

/**
 * Łącznik między wierszami. Opis przejścia (`why`):
 * – gdy obok widżetu jest wolne miejsce (szeroki ekran) – dymek z boku: po najechaniu, fokusie lub kliknięciu;
 * – w przeciwnym razie (telefon, tablet, typowy laptop) – kliknięcie / dotknięcie / Enter rozwija opis
 *   pod łącznikiem. Nic się wtedy nie nakłada na wzory, które opis objaśnia.
 */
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
  const [inlineOpen, setInlineOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number; maxH: number; accent: string } | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const pinnedRef = useRef(false);
  const popoverId = useId();
  const inlineId = useId();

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

  const closeNow = useCallback(() => {
    clearTimers();
    pinnedRef.current = false;
    setOpen(false);
  }, []);

  const canDock = () => Boolean(triggerRef.current && dockSlot(triggerRef.current));

  const place = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const slot = dockSlot(el);
    // po zwężeniu okna nie ma już miejsca obok widżetu – zamykamy, zamiast zasłaniać wzory
    if (!slot) {
      closeNow();
      return;
    }
    const rect = el.getBoundingClientRect();
    const popH = popoverRef.current?.scrollHeight ?? 200;
    const bars = [".topbar", ".lesson-bar"]
      .map((sel) => document.querySelector(sel)?.getBoundingClientRect())
      .filter((r): r is DOMRect => Boolean(r && r.height > 0 && r.bottom > 0))
      .map((r) => r.bottom);
    const minTop = Math.max(12, ...bars) + 8;
    const nav = document.querySelector(".mobile-nav")?.getBoundingClientRect();
    const maxBottom = (nav && nav.height > 0 ? nav.top : window.innerHeight) - 8;
    const accent = getComputedStyle(el).getPropertyValue("--w").trim();
    const maxH = Math.max(160, maxBottom - minTop);
    const h = Math.min(popH, maxH);
    const idealTop = rect.top + rect.height / 2 - h / 2;
    const top = Math.max(minTop, Math.min(maxBottom - h, idealTop));
    setCoords({ top, left: slot.left, width: slot.width, maxH, accent });
  }, [closeNow]);

  const scheduleOpen = () => {
    if (expandedAll || inlineOpen || !why || !canDock()) return;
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

  // „Rozwiń wszystkie” przejmuje sterowanie: zamykamy dymek i pojedyncze rozwinięcia
  useEffect(() => {
    if (!expandedAll) return;
    closeNow();
    setInlineOpen(false);
  }, [expandedAll, closeNow]);

  // pozycję liczymy przed malowaniem – bez mignięcia dymku w starym miejscu
  useLayoutEffect(() => {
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

  const label = String(op ?? "").trim() || "Dlaczego ten krok?";
  const showInline = Boolean(why) && (expandedAll || inlineOpen);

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
            className={`deriv-op-pill${open || inlineOpen ? " is-open" : ""}`}
            aria-expanded={showInline || open}
            aria-controls={showInline ? inlineId : undefined}
            aria-describedby={open ? popoverId : undefined}
            onMouseEnter={scheduleOpen}
            onMouseLeave={() => scheduleClose(170)}
            onFocus={() => {
              if (expandedAll || inlineOpen || !canDock()) return;
              clearTimers();
              setOpen(true);
            }}
            onBlur={(e) => {
              if (popoverRef.current?.contains(e.relatedTarget as Node)) return;
              scheduleClose(120);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (expandedAll) return;
              clearTimers();
              if (!inlineOpen && canDock()) {
                if (open && pinnedRef.current) {
                  pinnedRef.current = false;
                  setOpen(false);
                } else {
                  pinnedRef.current = true;
                  setOpen(true);
                }
                return;
              }
              closeNow();
              setInlineOpen((v) => !v);
            }}
          >
            <span className="deriv-op-text">
              <MiniMarkdown text={inlineText(label)} inline glossary={false} />
            </span>
            <span className="deriv-op-badge" aria-hidden="true">
              ?
            </span>
          </button>
        ) : (
          <span className="deriv-op-static">
            <MiniMarkdown text={inlineText(label)} inline glossary={false} />
          </span>
        )}
      </div>
      {why && (
        <Collapse open={showInline} gap={8}>
          <div className="deriv-why-inline" id={inlineId}>
            <span className="deriv-why-eyebrow">Dlaczego tak?</span>
            <div className="deriv-why-body">
              <MiniMarkdown text={why} />
            </div>
          </div>
        </Collapse>
      )}
      {why && open && !showInline &&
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
                width: coords ? `${coords.width}px` : undefined,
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
              <span className="deriv-popover-eyebrow">Dlaczego tak?</span>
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
function cleanSteps(steps: unknown): DerivationStep[] {
  // pusty element listy w YAML („- ”) daje null – pomijamy go, zamiast wywracać całą lekcję
  return (Array.isArray(steps) ? steps : []).filter((s): s is DerivationStep => Boolean(s) && typeof s === "object");
}

/** Lista wierszy połączonych strzałkami (jeden ciąg przekształceń). */
function StepList({ steps, tail, expandedAll }: { steps: DerivationStep[]; tail: boolean; expandedAll: boolean }) {
  return (
    <ol className="deriv-list">
      {steps.map((step, idx) => {
        const isLast = idx === steps.length - 1;
        const hasTransition = Boolean(step.op || step.why) && (!isLast || tail);
        const eqBlock = step.eq ? `$$\n${normalizeEquation(step.eq)}\n$$` : null;
        return (
          <li key={idx} className="deriv-item">
            <div className="deriv-step-card">
              {step.label && (
                <div className="deriv-step-label">
                  <MiniMarkdown text={inlineText(step.label)} inline />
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
            {hasTransition && <TransitionPill op={step.op} why={step.why} expandedAll={expandedAll} />}
          </li>
        );
      })}
    </ol>
  );
}

/** Karta jednego zadania: zadanie → „Sposób” → kroki → wynik. */
function PartCard({ part, expandedAll }: { part: DerivationPart; expandedAll: boolean }) {
  const steps = cleanSteps(part.steps);
  const task = part.task ? normalizeEquation(part.task) : "";
  const final = part.final ? normalizeEquation(part.final) : "";
  return (
    <section className="deriv-part">
      {(part.label || task) && (
        <div className="deriv-part-head">
          {part.label && (
            <span className="deriv-part-tag">
              <MiniMarkdown text={inlineText(part.label)} inline glossary={false} />
            </span>
          )}
          {task && (
            <span className="deriv-part-task">
              <MiniMarkdown text={`$${task}$`} inline glossary={false} />
            </span>
          )}
        </div>
      )}
      {part.idea && (
        <div className="deriv-part-idea">
          <span className="deriv-part-idea-tag">Sposób</span>
          <div className="deriv-part-idea-body">
            <MiniMarkdown text={part.idea} />
          </div>
        </div>
      )}
      {steps.length > 0 && <StepList steps={steps} tail={Boolean(final)} expandedAll={expandedAll} />}
      {final && (
        <div className="deriv-part-final">
          <span className="deriv-part-final-tag">Wynik</span>
          <span className="deriv-part-final-eq">
            <MiniMarkdown text={`$${final}$`} inline glossary={false} />
          </span>
        </div>
      )}
    </section>
  );
}

export function DerivationSteps({
  prediction,
  intro,
  steps,
  result,
  showAll = false,
  embedded = false,
  parts,
  task,
  idea,
  final,
}: {
  prediction?: PredictionSpec;
  intro?: string;
  steps?: DerivationStep[];
  result?: string;
  showAll?: boolean;
  embedded?: boolean;
  parts?: DerivationPart[];
  task?: string;
  idea?: string;
  final?: string;
}) {
  const [expandedAll, setExpandedAll] = useState(showAll);
  const safeSteps = cleanSteps(steps);
  const partList: DerivationPart[] | null = Array.isArray(parts)
    ? parts.filter((p): p is DerivationPart => Boolean(p) && typeof p === "object")
    : task || idea || final
      ? [{ task, idea, final, steps: safeSteps }]
      : null;
  const hasWhy = (partList ? partList.flatMap((p) => cleanSteps(p.steps)) : safeSteps).some((s) => Boolean(s?.why));

  return (
    <div className={`deriv-flow${embedded ? " is-embedded" : ""}`}>
      {(intro || hasWhy) && (
        <div className="deriv-top-row">
          {intro ? (
            <div className="deriv-intro">
              <MiniMarkdown text={intro} />
            </div>
          ) : (
            <span className="deriv-tip">{expandedAll ? "" : TIP}</span>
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
      {prediction && <Prediction spec={prediction} />}
      {intro && hasWhy && !expandedAll && (
        <p className="deriv-tip-sub">{TIP}</p>
      )}
      {partList && Array.isArray(parts) && task && (
        <div className="deriv-part-head is-shared">
          <span className="deriv-part-task">
            <MiniMarkdown text={`$${normalizeEquation(task)}$`} inline glossary={false} />
          </span>
        </div>
      )}
      {partList && Array.isArray(parts) && idea && (
        <div className="deriv-part-idea is-shared">
          <span className="deriv-part-idea-tag">Sposób</span>
          <div className="deriv-part-idea-body">
            <MiniMarkdown text={idea} />
          </div>
        </div>
      )}
      {partList ? (
        <div className="deriv-parts">
          {partList.map((part, i) => (
            <PartCard key={i} part={part} expandedAll={expandedAll} />
          ))}
        </div>
      ) : (
        <StepList steps={safeSteps} tail={Boolean(result)} expandedAll={expandedAll} />
      )}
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
        <span aria-hidden="true">⇄</span> <WidgetTitle text={spec.title ?? "Przekształcenie krok po kroku"} />
      </div>
      <DerivationSteps
        intro={spec.intro}
        prediction={spec.prediction}
        steps={spec.steps ?? []}
        result={spec.result}
        showAll={spec.showAll}
        parts={spec.parts}
        task={spec.task}
        idea={spec.idea}
        final={spec.final}
      />
    </div>
  );
}
