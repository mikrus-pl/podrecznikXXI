import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface QuizQuestion {
  question: string;
  options: { text: string; correct?: boolean; feedback?: string }[];
  explanation?: string;
  multiple?: boolean;
}
export interface QuizSpec extends Partial<QuizQuestion> {
  title?: string;
  questions?: QuizQuestion[];
}

function Question({ q, n, total }: { q: QuizQuestion; n: number; total: number }) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const multiple = q.multiple ?? q.options.filter((o) => o.correct).length > 1;
  const correctSet = new Set(q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0));
  const isRight = checked && picked.size === correctSet.size && [...picked].every((i) => correctSet.has(i));

  const pick = (i: number) => {
    if (checked && !multiple) return;
    setChecked(false);
    setPicked((prev) => {
      if (!multiple) return new Set([i]);
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
    if (!multiple) setChecked(true);
  };

  return (
    <div className={`quiz-q${checked ? (isRight ? " right" : " wrong") : ""}`}>
      {total > 1 && (
        <span className="eyebrow">
          pytanie {n}/{total}
        </span>
      )}
      <div className="quiz-question">
        <MiniMarkdown text={q.question} />
      </div>
      {multiple && <p className="dim" style={{ fontSize: 13 }}>Zaznacz wszystkie poprawne odpowiedzi.</p>}
      <div className="quiz-options">
        {q.options.map((o, i) => {
          const sel = picked.has(i);
          const state = checked ? (o.correct ? "is-correct" : sel ? "is-wrong" : "") : sel ? "is-picked" : "";
          return (
            <button key={i} type="button" className={`quiz-option ${state}`} onClick={() => pick(i)} aria-pressed={sel}>
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span className="grow">
                <MiniMarkdown text={o.text} inline />
              </span>
              {checked && sel && o.feedback && <span className="quiz-feedback">{o.feedback}</span>}
            </button>
          );
        })}
      </div>
      {multiple && !checked && (
        <button className="btn btn-sm btn-primary" disabled={picked.size === 0} onClick={() => setChecked(true)}>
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
  return (
    <div className="widget quiz">
      <div className="widget-label">
        <span>✦</span> {spec.title ?? "Sprawdź się"}
      </div>
      {questions.map((q, i) => (
        <Question key={i} q={q} n={i + 1} total={questions.length} />
      ))}
    </div>
  );
}
