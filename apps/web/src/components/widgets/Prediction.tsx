import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";
import { TaskFigure, type FigureSpec } from "./TaskFigure";
import "./prediction.css";

export interface PredictionSpec {
  question: string;
  choices: { label: string; spoken?: string; feedback: string; correct: boolean }[];
  figure?: FigureSpec;
}

/** Krótka próba przed rachunkami. Bez punktów i bez blokowania dostępu do rozwiązania. */
export function Prediction({ spec, heading = "Zanim policzysz" }: { spec: PredictionSpec; heading?: string }) {
  const [choice, choose] = useState<number>();
  const [preview, setPreview] = useState(false);
  const answer = choice === undefined ? undefined : spec.choices[choice];
  return (
    <section className="prediction" aria-label={heading}>
      <strong className="prediction-tag">{heading}</strong>
      <div><MiniMarkdown text={spec.question} /></div>
      <div className="prediction-choices">
        {spec.choices.map(({ label, spoken }, index) => (
          <button key={label} type="button" aria-label={spoken} aria-pressed={choice === index} onClick={() => choose(index)}>
            <MiniMarkdown text={label} inline glossary={false} />
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answer && (
          <div className="prediction-explanation">
            <strong>{answer.correct ? "Dokładnie tak!" : "Prawie – sprawdź założenie:"}</strong>{" "}
            <MiniMarkdown text={answer.feedback} inline />
          </div>
        )}
      </div>
      {spec.figure && (answer || preview ? (
        <TaskFigure spec={spec.figure} answered={!!answer} />
      ) : (
        <div>
          <button type="button" className="btn btn-sm" onClick={() => setPreview(true)}>Sprawdź na modelu</button>
        </div>
      ))}
    </section>
  );
}
