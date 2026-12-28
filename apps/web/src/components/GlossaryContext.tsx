import {
  cloneElement,
  createContext,
  Fragment,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import type { GlossaryEntry } from "@podrecznik/shared";
import { useGlossary } from "../lib/api";
import { parseLessonHref, useLessonPeek } from "./LessonPeekContext";
import "./glossary.css";

interface CompiledGlossary {
  regex: RegExp;
  lookup: Map<string, { entry: GlossaryEntry; exactCase: boolean; canonicalForm: string }>;
}

interface GlossaryContextValue {
  compiled: CompiledGlossary | null;
  currentHref?: string;
  accentColor?: string;
  onSameLessonAnchor?: (hash: string) => void;
}

const GlossaryContext = createContext<GlossaryContextValue>({ compiled: null });

const SAFE_INLINE_TAGS = new Set(["strong", "em", "b", "i", "u", "del", "s", "mark", "small"]);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isAllCapsAcronym(s: string): boolean {
  return s === s.toUpperCase() && s !== s.toLowerCase();
}

function compileGlossary(entries: GlossaryEntry[], subjectId?: string): CompiledGlossary | null {
  const relevant = entries.filter(
    (e) => e.subjects.includes("wspolne") || (subjectId ? e.subjects.includes(subjectId) : true),
  );
  if (relevant.length === 0) return null;

  const lookup = new Map<string, { entry: GlossaryEntry; exactCase: boolean; canonicalForm: string }>();
  const forms: string[] = [];

  for (const entry of relevant) {
    for (const rawForm of entry.forms) {
      const form = rawForm.trim();
      if (form.length < 2) continue;
      const key = form.toLocaleLowerCase("pl");
      if (!lookup.has(key)) {
        lookup.set(key, { entry, exactCase: isAllCapsAcronym(form), canonicalForm: form });
        forms.push(form);
      }
    }
  }
  if (forms.length === 0) return null;

  // Najdłuższe frazy najpierw – „pole elektromagnetyczne” wygrywa przed „pole elektryczne” i „pole”
  forms.sort((a, b) => b.length - a.length);
  const pattern = `(?<![\\p{L}\\p{N}])(?:${forms.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}])`;
  return { regex: new RegExp(pattern, "giu"), lookup };
}

function TermTooltip({ entry, children }: { entry: GlossaryEntry; children: ReactNode }) {
  const { currentHref, accentColor, onSameLessonAnchor } = useContext(GlossaryContext);
  const peek = useLessonPeek();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; below: boolean; maxH: number } | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const pointerDownRef = useRef(false);
  const pinnedRef = useRef(false);
  const openedAtRef = useRef(0);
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
    const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
    const popW = Math.min(390, window.innerWidth - 24);
    const popH = popoverRef.current?.scrollHeight ?? 240;
    // górna krawędź wolnego miejsca: pod górnym paskiem i — na telefonie — pod przyklejonym paskiem lekcji
    const bars = [".topbar", ".lesson-bar"]
      .map((sel) => document.querySelector(sel)?.getBoundingClientRect())
      .filter((r): r is DOMRect => Boolean(r && r.height > 0 && r.bottom > 0))
      .map((r) => r.bottom);
    const minTop = Math.max(12, ...bars) + 8;
    // dolny pasek nawigacji na telefonie
    const nav = document.querySelector(".mobile-nav")?.getBoundingClientRect();
    const maxBottom = (nav && nav.height > 0 ? nav.top : window.innerHeight) - 8;
    const spaceAbove = rect.top - 10 - minTop;
    const spaceBelow = maxBottom - (rect.bottom + 10);
    // nad słowem, jeśli się mieści; inaczej tam, gdzie więcej miejsca — nigdy na samym słowie
    const below = spaceAbove < popH && spaceBelow > spaceAbove;
    const maxH = Math.max(140, below ? spaceBelow : spaceAbove);
    const h = Math.min(popH, maxH);
    const top = below ? rect.bottom + 10 : Math.max(minTop, rect.top - 10 - h);
    const idealLeft = rect.left + rect.width / 2 - popW / 2;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, idealLeft));
    setCoords({ top, left, below, maxH });
  }, []);

  const showNow = useCallback(() => {
    clearTimers();
    setOpen(true);
  }, []);

  const scheduleOpen = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (open) return;
    openTimer.current = window.setTimeout(() => setOpen(true), 60);
  };

  const scheduleClose = (delay = 180) => {
    if (pinnedRef.current) return;
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    closeTimer.current = window.setTimeout(() => setOpen(false), delay);
  };

  const closeNow = useCallback(() => {
    clearTimers();
    pinnedRef.current = false;
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    openedAtRef.current = Date.now();
    place();
    // Po wyrenderowaniu dokładnej wysokości dymku poprawiamy pozycję nad słowem
    const raf = window.requestAnimationFrame(place);
    const onScroll = (e: Event) => {
      // Przewijanie treści wewnątrz samego dymku (lub mikroprzewinięcie przy otwarciu) nie powinno go zamykać.
      if (popoverRef.current?.contains(e.target as Node)) return;
      if (Date.now() - openedAtRef.current < 180) return;
      closeNow();
    };
    const onResize = () => place();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeNow();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      closeNow();
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, place, closeNow]);

  useEffect(() => () => clearTimers(), []);

  const href = entry.lessonHref ?? null;
  const [targetPath, targetHash] = href ? href.split("#") : [null, null];
  const sameLesson = Boolean(targetPath && currentHref && targetPath === currentHref);

  return (
    <>
      <span
        ref={triggerRef}
        className={`term-ref${open ? " is-open" : ""}`}
        tabIndex={0}
        role="button"
        aria-expanded={open}
        aria-describedby={open ? popoverId : undefined}
        onPointerDown={() => {
          pointerDownRef.current = true;
        }}
        onMouseEnter={scheduleOpen}
        onMouseLeave={() => scheduleClose(180)}
        onFocus={() => {
          if (pointerDownRef.current) {
            pointerDownRef.current = false;
            return;
          }
          showNow();
        }}
        onBlur={(e) => {
          if (popoverRef.current?.contains(e.relatedTarget as Node)) return;
          scheduleClose(120);
        }}
        onClick={(e) => {
          e.stopPropagation();
          pointerDownRef.current = false;
          clearTimers();
          if (open && pinnedRef.current) {
            pinnedRef.current = false;
            setOpen(false);
          } else {
            pinnedRef.current = true;
            setOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
      >
        {children}
      </span>
      {open &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="tooltip"
            className="term-popover"
            style={
              {
                top: coords ? `${coords.top}px` : "-9999px",
                left: coords ? `${coords.left}px` : "-9999px",
                visibility: coords ? "visible" : "hidden",
                maxHeight: coords ? `${coords.maxH}px` : undefined,
                overflowY: "auto",
                "--el": accentColor,
              } as CSSProperties
            }
            onMouseEnter={() => {
              if (closeTimer.current !== null) {
                window.clearTimeout(closeTimer.current);
                closeTimer.current = null;
              }
            }}
            onMouseLeave={() => scheduleClose(140)}
          >
            <div className="term-popover-head">
              <span className="term-popover-title">{entry.term}</span>
              <span className="term-badge">pojęcie od podstaw</span>
            </div>
            <p className="term-short">{entry.short}</p>
            {entry.deep && (
              <div className="term-deep">
                <span className="term-deep-label">Co to właściwie znaczy?</span>
                <p>{entry.deep}</p>
              </div>
            )}
            {entry.example && (
              <p className="term-example">
                <strong>Przykład:</strong> {entry.example}
              </p>
            )}
            {href && (
              <div className="term-footer">
                {sameLesson ? (
                  targetHash ? (
                    <a
                      href={`#${targetHash}`}
                      className="term-link"
                      onClick={(e) => {
                        if (onSameLessonAnchor && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                          e.preventDefault();
                          onSameLessonAnchor(targetHash);
                        }
                        closeNow();
                      }}
                    >
                      <span>Przejdź do pełnego wyjaśnienia w tej lekcji</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  ) : (
                    <p className="term-here">Właśnie czytasz lekcję, która tłumaczy to pojęcie od podstaw.</p>
                  )
                ) : peek && parseLessonHref(href) ? (
                  <a
                    href={href}
                    className="term-link"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      closeNow();
                      peek.open(href, triggerRef.current!);
                    }}
                  >
                    <span>Otwórz lekcję obok: {entry.lessonTitle ?? "lekcja wprowadzająca"}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <Link to={href} className="term-link" onClick={closeNow}>
                    <span>Zobacz od podstaw: {entry.lessonTitle ?? "lekcja wprowadzająca"}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            )}
          </div>,
          triggerRef.current?.closest(".peek-page") ?? document.body,
        )}
    </>
  );
}

function annotateString(text: string, compiled: CompiledGlossary): ReactNode {
  const { regex, lookup } = compiled;
  regex.lastIndex = 0;
  let match: RegExpExecArray | null;
  let lastIndex = 0;
  let parts: ReactNode[] | null = null;

  while ((match = regex.exec(text)) !== null) {
    const matched = match[0];
    const hit = lookup.get(matched.toLocaleLowerCase("pl"));
    if (!hit) continue;
    if (hit.exactCase && matched !== hit.canonicalForm) continue;

    if (!parts) parts = [];
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <TermTooltip key={`${hit.entry.id}-${match.index}`} entry={hit.entry}>
        {matched}
      </TermTooltip>,
    );
    lastIndex = match.index + matched.length;
  }

  if (!parts) return text;
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function annotateNode(node: ReactNode, compiled: CompiledGlossary): ReactNode {
  if (typeof node === "string") return annotateString(node, compiled);
  if (Array.isArray(node)) return node.map((child, idx) => <Fragment key={idx}>{annotateNode(child, compiled)}</Fragment>);
  if (isValidElement(node)) {
    if (typeof node.type === "string" && SAFE_INLINE_TAGS.has(node.type)) {
      const el = node as ReactElement<{ children?: ReactNode }>;
      return cloneElement(el, undefined, annotateNode(el.props.children, compiled));
    }
    return node;
  }
  return node;
}

export function GlossaryProvider({
  subjectId,
  currentHref,
  accentColor,
  onSameLessonAnchor,
  children,
}: {
  subjectId?: string;
  currentHref?: string;
  accentColor?: string;
  onSameLessonAnchor?: (hash: string) => void;
  children: ReactNode;
}) {
  const { data } = useGlossary();
  const compiled = useMemo(
    () => (data?.entries ? compileGlossary(data.entries, subjectId) : null),
    [data?.entries, subjectId],
  );
  const value = useMemo(
    () => ({ compiled, currentHref, accentColor, onSameLessonAnchor }),
    [compiled, currentHref, accentColor, onSameLessonAnchor],
  );
  return <GlossaryContext.Provider value={value}>{children}</GlossaryContext.Provider>;
}

export function useGlossaryAnnotator(enabled = true) {
  const { compiled } = useContext(GlossaryContext);
  return useCallback(
    (node: ReactNode): ReactNode => {
      if (!enabled || !compiled) return node;
      return annotateNode(node, compiled);
    },
    [enabled, compiled],
  );
}
