import { useState } from "react";
import { TaskFigure, type FigureSpec } from "./TaskFigure";
import { MiniMarkdown } from "../MiniMarkdown";

export interface QuizQuestion {
  question: string;
  figure?: FigureSpec;
  options: { text: string; correct?: boolean; feedback?: string }[];
  explanation?: string;
  multiple?: boolean;
}
export interface QuizSpec extends Partial<QuizQuestion> {
  title?: string;
  questions?: QuizQuestion[];
}

function Question({
  q,
  n,
  total,
  onStatus,
}: {
  q: QuizQuestion;
  n: number;
  total: number;
  onStatus: (state: "idle" | "right" | "wrong") => void;
}) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const multiple = q.multiple ?? q.options.filter((o) => o.correct).length > 1;
  const correctSet = new Set(q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0));
  const checkMatches = (set: Set<number>) => set.size === correctSet.size && [...set].every((i) => correctSet.has(i));
  const isRight = checked && checkMatches(picked);

  const pick = (i: number) => {
    if (checked && !multiple) return;
    if (!multiple) {
      const next = new Set([i]);
      setPicked(next);
      setChecked(true);
      onStatus(checkMatches(next) ? "right" : "wrong");
      return;
    }
    setChecked(false);
    onStatus("idle");
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className={`quiz-q${checked ? (isRight ? " right" : " wrong") : ""}`}>
      {total > 1 && (
        <span className="eyebrow">
          pytanie {n}/{total}
        </span>
      )}
      <div className="quiz-question">
        <MiniMarkdown text={q.question} glossary={false} />
      </div>
      {q.figure && <TaskFigure spec={q.figure} answered={checked} />}
      {multiple && <p className="dim" style={{ fontSize: 13 }}>Zaznacz wszystkie poprawne odpowiedzi.</p>}
      <div className="quiz-options">
        {q.options.map((o, i) => {
          const sel = picked.has(i);
          const state = checked ? (o.correct ? "is-correct" : sel ? "is-wrong" : "") : sel ? "is-picked" : "";
          return (
            <button key={i} type="button" className={`quiz-option ${state}`} onClick={() => pick(i)} aria-pressed={sel}>
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span className="grow">
                <MiniMarkdown text={o.text} inline glossary={false} />
              </span>
              {checked && sel && o.feedback && (
                <span className="quiz-feedback">
                  <MiniMarkdown text={o.feedback} inline glossary={false} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      {multiple && !checked && (
        <button
          className="btn btn-sm btn-primary"
          disabled={picked.size === 0}
          onClick={() => {
            setChecked(true);
            onStatus(checkMatches(picked) ? "right" : "wrong");
          }}
        >
          Sprawdź
        </button>
      )}
      {checked && (
        <div className="quiz-result" role="status">
          <strong>{isRight ? "Brawo! 🎉" : "Jeszcze nie…"}</strong>
          {q.explanation && <MiniMarkdown text={q.explanation} />}
          {!isRight && (
            <button
              className="btn btn-sm"
              onClick={() => {
                setPicked(new Set());
                setChecked(false);
                onStatus("idle");
              }}
            >
              Spróbuj ponownie
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function Quiz({ spec }: { spec: QuizSpec }) {
  const questions: QuizQuestion[] = spec.questions ?? (spec.question && spec.options ? [spec as QuizQuestion] : []);
  const [results, setResults] = useState<Record<number, "idle" | "right" | "wrong">>({});
  const answered = Object.values(results).filter((s) => s !== "idle").length;
  const right = Object.values(results).filter((s) => s === "right").length;
  const allRight = questions.length > 0 && right === questions.length;

  return (
    <div className={`widget quiz${allRight ? " is-hit" : ""}`}>
      <div className="widget-label">
        <span>✦</span> {spec.title ?? "Sprawdź się"}
        {questions.length > 1 && answered > 0 && (
          <span className={`quiz-score mono${allRight ? " ok" : ""}`}>
            {allRight ? `✓ ${right}/${questions.length}` : `${right}/${questions.length}`}
          </span>
        )}
      </div>
      {questions.map((q, i) => (
        <Question
          key={i}
          q={q}
          n={i + 1}
          total={questions.length}
          onStatus={(st) => setResults((prev) => (prev[i] === st ? prev : { ...prev, [i]: st }))}
        />
      ))}
    </div>
  );
}
