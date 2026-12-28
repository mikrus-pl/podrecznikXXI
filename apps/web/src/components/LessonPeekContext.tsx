import { Link } from "react-router";
import { createContext, useContext, type ReactNode } from "react";

export interface PeekTarget {
  textbookId: string;
  lessonId: string;
  hash?: string;
}

export interface LessonPeekActions {
  open: (href: string, trigger: HTMLElement) => void;
  close: () => void;
}

const LESSON_HREF_RE = /^\/lekcja\/([a-z0-9-]+)\/([a-z0-9-]+)(?:#(.+))?$/;

/** Rozbija adres /lekcja/<podręcznik>/<lekcja>[#kotwica] do postaci celu dla panelu bocznego. */
export function parseLessonHref(href: string): PeekTarget | null {
  const match = LESSON_HREF_RE.exec(href.trim());
  if (!match) return null;
  let hash: string | undefined;
  if (match[3]) {
    try {
      hash = decodeURIComponent(match[3]);
    } catch {
      hash = match[3];
    }
  }
  return { textbookId: match[1]!, lessonId: match[2]!, ...(hash ? { hash } : {}) };
}

export const LessonPeekContext = createContext<LessonPeekActions | null>(null);

export function useLessonPeek(): LessonPeekActions | null {
  return useContext(LessonPeekContext);
}

/** Rama lekcji reaguje na układ panelu bez obserwowania atrybutów dokumentu. */
export const LessonSplitContext = createContext(false);

// Stały renderer odsyłaczy w obu odmianach Markdownu. Zmiana wpisu
// historii nie może wymienić elementu, do którego wraca fokus.
export function MarkdownLink({ href, children }: { href?: string; children?: ReactNode }) {
  const peek = useLessonPeek();
  if (href && peek && parseLessonHref(href)) {
    return (
      <a
        href={href}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          peek.open(href, event.currentTarget);
        }}
      >
        {children}
      </a>
    );
  }
  if (href?.startsWith("/")) return <Link to={href}>{children}</Link>;
  return (
    <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}
