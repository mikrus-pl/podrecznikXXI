import katex from "katex";
import "katex/dist/katex.min.css";
import { useId, useState, type ReactNode } from "react";

export interface Reading {
  title: string;
  body: ReactNode;
  sources?: { label: string; url: string }[];
}

export interface Step extends Reading {
  id: string;
  keywords?: string[];
  questions?: ReactNode;
}

export interface Chapter {
  id: string;
  opening: string;
  title: string;
  steps: [Step, ...Step[]];
}

export interface Topic {
  field: string;
  id: string;
  title: string;
  description: string;
  introduction: Reading;
  illustration: ReactNode;
  chapters: [Chapter, ...Chapter[]];
}

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path transform={back ? "rotate(180 12 12)" : undefined} d="M3 12h18m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg aria-hidden="true" className="topic-chevron" width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="m3 7 7 7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Titled = { title: string; children: ReactNode };

export function Lead({ children }: { children: ReactNode }) {
  return <div className="topic-lead">{children}</div>;
}

export function Takeaway({ title = "Co zabieramy z tego kroku?", children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="topic-takeaway" aria-label={title}>
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}

export function Lab({ title, children }: Titled) {
  return (
    <section className="topic-lab" aria-label={title}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Aside({ title, children }: Titled) {
  return (
    <details className="topic-aside">
      <summary><Chevron />{title}</summary>
      <div className="topic-flow">{children}</div>
    </details>
  );
}

/** Definicja pozostaje w toku zdania również przy powiększeniu tekstu i na telefonie. */
export function Term({ children, definition }: { children: ReactNode; definition: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span className="topic-term">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{children}</button>
      <span id={id} hidden={!open} className="topic-definition">{definition}</span>
    </span>
  );
}

export function Lesson({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={to} target="_blank" rel="noreferrer">
      {children}<span className="sr-only"> (otwiera lekcję w nowej karcie)</span>
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 16 16 4M5 4h11v11" />
      </svg>
    </a>
  );
}

export function Refresh({ children }: { children: ReactNode }) {
  return (
    <p className="topic-refresh">
      <span>Odśwież podstawy:</span> {children}
    </p>
  );
}

function renderTex(tex: string, displayMode = false) {
  return katex.renderToString(tex, { displayMode, throwOnError: false, strict: "ignore" });
}

export function MathTex({ tex, block = false, hint }: {
  tex: string;
  block?: boolean;
  hint?: ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const id = useId();
  const html = renderTex(tex, block);

  if (!hint) {
    return block
      ? <div className="topic-math-block" dangerouslySetInnerHTML={{ __html: html }} />
      : <span className="topic-math" dangerouslySetInnerHTML={{ __html: html }} />;
  }

  const visible = hovered || pinned;
  return (
    <span
      className="topic-math-tip"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={e => {
        if (e.key === "Escape") {
          setHovered(false);
          setPinned(false);
        }
      }}
    >
      <button
        type="button"
        className="topic-math-trigger"
        aria-expanded={visible}
        aria-controls={id}
        data-open={visible || undefined}
        onClick={() => setPinned(v => !v)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <span id={id} hidden={!visible} className="topic-math-popover">
        {hint}
      </span>
    </span>
  );
}

export interface FormulaPart {
  tex: string;
  label?: string;
  meaning: ReactNode;
  lesson?: { to: string; label: string };
}

export function Formula({
  tex,
  caption = "Najedź lub kliknij fragment wzoru, żeby zobaczyć, za co odpowiada",
  parts,
}: {
  tex: string;
  caption?: string;
  parts: FormulaPart[];
}) {
  const [active, setActive] = useState(0);
  return (
    <section className="topic-formula" aria-label="Wzór z objaśnieniami">
      <div className="topic-formula-eq" dangerouslySetInnerHTML={{ __html: renderTex(tex, true) }} />
      <p className="topic-formula-caption">{caption}</p>
      <div className="topic-formula-parts" role="group" aria-label="Fragmenty wzoru">
        {parts.map((part, i) => (
          <button
            key={part.tex}
            type="button"
            aria-label={part.label ?? part.tex}
            aria-pressed={active === i}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <MathTex tex={part.tex} />
            {part.label && <span>{part.label}</span>}
          </button>
        ))}
      </div>
      <div className="topic-formula-detail" aria-live="polite">
        {parts.map((part, i) => (
          <div key={part.tex} hidden={active !== i}>
            <p>{part.meaning}</p>
            {part.lesson && (
              <p className="topic-formula-lesson">
                <Lesson to={part.lesson.to}>{part.lesson.label}</Lesson>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Check({ question, options, correct, explanation }: {
  question: string;
  options: string[];
  correct: number;
  explanation: ReactNode;
}) {
  const [answer, setAnswer] = useState<number>();
  const id = useId();
  return (
    <section className="topic-check" aria-labelledby={id}>
      <h2 id={id}>{question}</h2>
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={answer === index}
          data-result={answer === index ? (answer === correct ? "yes" : "no") : undefined}
          onClick={() => setAnswer(index)}
        >
          <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>{option}
        </button>
      ))}
      <div role="status">
        {answer !== undefined && <><strong>{answer === correct ? "Tak." : "Odpowiedź " + String.fromCharCode(65 + correct) + "."}</strong> {explanation}</>}
      </div>
    </section>
  );
}
