import { isValidElement, memo, useMemo, useRef, type ReactElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Link } from "react-router";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { parse as parseYaml } from "yaml";
import { slugify } from "@podrecznik/shared";
import { GlossaryProvider, useGlossaryAnnotator } from "./GlossaryContext";
import { Callout, type CalloutSpec } from "./widgets/Callout";
import { Derivation, type DerivationSpec } from "./widgets/Derivation";
import { Flashcards, type FlashcardsSpec } from "./widgets/Flashcards";
import { Match, type MatchSpec } from "./widgets/Match";
import { Order, type OrderSpec } from "./widgets/Order";
import { Timeline, type TimelineSpec } from "./widgets/Timeline";
import { FractionLab, type FractionSpec } from "./widgets/FractionLab";
import { NumberLine, type NumberLineSpec } from "./widgets/NumberLine";
import { Quiz, type QuizSpec } from "./widgets/Quiz";
import { Recap, type RecapSpec } from "./widgets/Recap";
import { Reveal, type RevealSpec } from "./widgets/Reveal";
import { Scene, type SceneSpec } from "./widgets/Scene";
import { Steps, type StepsSpec } from "./widgets/Steps";
import "katex/dist/katex.min.css";
import "./widgets/widgets.css";

/**
 * Widżety osadzamy w Markdownie jako bloki kodu z YAML-em:
 *
 * ```quiz
 * question: Ile to 1/2 + 1/4?
 * options:
 *   - text: "3/4"
 *     correct: true
 *   - text: "2/6"
 * ```
 */
const WIDGETS: Record<string, (spec: never) => ReactNode> = {
  quiz: (s: QuizSpec) => <Quiz spec={s} />,
  fraction: (s: FractionSpec) => <FractionLab spec={s} />,
  flashcards: (s: FlashcardsSpec) => <Flashcards spec={s} />,
  reveal: (s: RevealSpec) => <Reveal spec={s} />,
  callout: (s: CalloutSpec) => <Callout spec={s} />,
  numberline: (s: NumberLineSpec) => <NumberLine spec={s} />,
  timeline: (s: TimelineSpec) => <Timeline spec={s} />,
  match: (s: MatchSpec) => <Match spec={s} />,
  order: (s: OrderSpec) => <Order spec={s} />,
  scene: (s: SceneSpec) => <Scene spec={s} />,
  steps: (s: StepsSpec) => <Steps spec={s} />,
  derivation: (s: DerivationSpec) => <Derivation spec={s} />,
  recap: (s: RecapSpec) => <Recap spec={s} />,
};

export const WIDGET_NAMES = Object.keys(WIDGETS);

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

function WidgetError({ name, error }: { name: string; error: string }) {
  return (
    <div className="widget widget-error">
      <div className="widget-label">⚠ Błąd widżetu „{name}”</div>
      <pre className="mono">{error}</pre>
    </div>
  );
}

const remarkPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [rehypeKatex];

function LessonProse({ markdown }: { markdown: string }) {
  const annotate = useGlossaryAnnotator(true);
  // Renderery muszą mieć STAŁĄ tożsamość: gdyby powstawały na nowo po doładowaniu słownika pojęć, React uznałby
  // każdy blok widżetu za inny komponent i zamontował go od nowa – scena, quiz czy kroki traciłyby stan
  // (np. przesunięte suwaki albo policzone kroki). Aktualną funkcję podkreślającą pojęcia czytamy więc przez ref.
  const annotateRef = useRef(annotate);
  annotateRef.current = annotate;

  const components = useMemo<Components>(
    () => ({
      pre({ children }) {
        const child = Array.isArray(children) ? children[0] : children;
        if (isValidElement(child)) {
          const el = child as ReactElement<{ className?: string; children?: ReactNode }>;
          const lang = /language-([\w-]+)/.exec(el.props.className ?? "")?.[1];
          if (lang && WIDGETS[lang]) {
            try {
              const spec = parseYaml(textOf(el.props.children)) ?? {};
              return <>{WIDGETS[lang](spec as never)}</>;
            } catch (err) {
              return <WidgetError name={lang} error={(err as Error).message} />;
            }
          }
        }
        return <pre className="code-block">{children}</pre>;
      },
      p({ children }) {
        return <p>{annotateRef.current(children)}</p>;
      },
      li({ children }) {
        return <li>{annotateRef.current(children)}</li>;
      },
      td({ children }) {
        return <td>{annotateRef.current(children)}</td>;
      },
      blockquote({ children }) {
        return <blockquote>{children}</blockquote>;
      },
      h2({ children }) {
        const id = slugify(textOf(children));
        return (
          <h2 id={id}>
            <a href={`#${id}`} className="anchor" aria-hidden="true">
              #
            </a>
            {children}
          </h2>
        );
      },
      h3({ children }) {
        return <h3 id={slugify(textOf(children))}>{children}</h3>;
      },
      table({ children }) {
        return (
          <div className="table-wrap">
            <table>{children}</table>
          </div>
        );
      },
      a({ href, children }) {
        if (href?.startsWith("/")) {
          return <Link to={href}>{children}</Link>;
        }
        const external = href?.startsWith("http");
        return (
          <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {children}
          </a>
        );
      },
    }),
    [],
  );

  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

/** Treść lekcji. Zapamiętana (memo): strona lekcji renderuje się przy przewijaniu, a treść tylko przy zmianie lekcji. */
export const LessonMarkdown = memo(function LessonMarkdown({
  markdown,
  subjectId,
  currentHref,
  accentColor,
}: {
  markdown: string;
  subjectId?: string;
  currentHref?: string;
  accentColor?: string;
}) {
  return (
    <GlossaryProvider subjectId={subjectId} currentHref={currentHref} accentColor={accentColor}>
      <LessonProse markdown={markdown} />
    </GlossaryProvider>
  );
});

/**
 * Lekcja pocięta na części (każdy nagłówek `##` zaczyna nową). Strona lekcji pokazuje części jako osobne arkusze –
 * wszystkie naraz albo po jednej – więc każda część jest renderowana osobno, a nagłówek rysuje sama strona.
 */
export interface LessonPart {
  id: string;
  title: string;
  /** Markdown części bez wiersza nagłówka. */
  body: string;
  /** Kotwice wewnątrz części (nagłówki `###`) – po nich znajdujemy część, do której prowadzi odsyłacz. */
  anchors: string[];
}

export function splitLesson(markdown: string): { intro: string; parts: LessonPart[] } {
  const intro: string[] = [];
  const parts: (LessonPart & { lines: string[] })[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    if (!inFence && line.startsWith("## ")) {
      const title = line.slice(3).trim();
      parts.push({ id: slugify(title.replace(/[*_`]/g, "")), title, body: "", anchors: [], lines: [] });
      continue;
    }
    const part = parts[parts.length - 1];
    if (!part) {
      intro.push(line);
      continue;
    }
    if (!inFence && line.startsWith("### ")) part.anchors.push(slugify(line.slice(4).replace(/[*_`]/g, "").trim()));
    part.lines.push(line);
  }
  return {
    intro: intro.join("\n").trim(),
    parts: parts.map(({ lines, ...part }) => ({ ...part, body: lines.join("\n").trim() })),
  };
}

/** Kontekst lekcji (słownik pojęć) dla treści składanej z kilku bloków `Prose`. */
export function LessonScope({
  subjectId,
  currentHref,
  accentColor,
  children,
}: {
  subjectId?: string;
  currentHref?: string;
  accentColor?: string;
  children: ReactNode;
}) {
  return (
    <GlossaryProvider subjectId={subjectId} currentHref={currentHref} accentColor={accentColor}>
      {children}
    </GlossaryProvider>
  );
}

/** Jeden blok treści lekcji; zapamiętany, więc przewijanie strony nie renderuje go od nowa. */
export const Prose = memo(LessonProse);

/** Nagłówki h2 do bocznego spisu lekcji. */
export function extractHeadings(markdown: string): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    if (!inFence && line.startsWith("## ")) {
      const text = line.slice(3).replace(/[*_`]/g, "").trim();
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}
