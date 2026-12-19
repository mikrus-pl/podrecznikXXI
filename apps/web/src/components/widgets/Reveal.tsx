import { Prediction, type PredictionSpec } from "./Prediction";
import { useState } from "react";
import { Collapse } from "../Collapse";
import { TaskFigure, type FigureSpec } from "./TaskFigure";
import { MiniMarkdown } from "../MiniMarkdown";
import { DerivationSteps, WidgetTitle, type DerivationPart, type DerivationStep } from "./Derivation";

export interface RevealSpec {
  prediction?: PredictionSpec;
  title?: string;
  prompt: string;
  figure?: FigureSpec;
  solutionFigure?: FigureSpec;
  hint?: string;
  /** opcjonalne wprowadzenie nad krokami rozwiązania */
  intro?: string;
  /** rozwiązanie rozbite na linie z przypisami przejść na hover */
  steps?: DerivationStep[];
  /** końcowy wniosek po krokach rozwiązania */
  result?: string;
  /** kilka osobnych podpunktów – każdy we własnej karcie (zadanie, sposób, kroki, wynik) */
  parts?: DerivationPart[];
  /** skrót dla jednego zadania: sposób i pełna równość z wynikiem */
  idea?: string;
  final?: string;
  /** klasyczna odpowiedź w Markdownie (lub komentarz/punktacja pod krokami) */
  answer?: string;
}

/** Zadanie z ukrytą podpowiedzią i rozwiązaniem (klasycznym lub rozbitym na kroki z hover-przypisami). */
export function Reveal({ spec }: { spec: RevealSpec }) {
  const [hint, setHint] = useState(false);
  const [open, setOpen] = useState(false);
  const hasSteps =
    (Array.isArray(spec.steps) && spec.steps.length > 0) || (Array.isArray(spec.parts) && spec.parts.length > 0);
  return (
    <div className="widget reveal">
      <div className="widget-label">
        <span aria-hidden="true">✎</span> <WidgetTitle text={spec.title ?? "Zadanie"} />
      </div>
      <MiniMarkdown text={spec.prompt} />
      {spec.figure && <TaskFigure spec={spec.figure} answered={open} />}
      <div className="row wrap">
        {spec.hint && (
          <button className="btn btn-sm" onClick={() => setHint((h) => !h)} aria-expanded={hint}>
            {hint ? "Ukryj podpowiedź" : "Podpowiedź"}
          </button>
        )}
        <button className="btn btn-sm btn-primary" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Ukryj rozwiązanie" : "Pokaż rozwiązanie"}
        </button>
      </div>
      {spec.hint && (
        <Collapse open={hint} gap={14}>
          <div className="reveal-box hint">
            <MiniMarkdown text={spec.hint} />
          </div>
        </Collapse>
      )}
      <Collapse open={open} gap={14}>
        <div className="reveal-box answer">
          {spec.prediction && <Prediction spec={spec.prediction} heading="Zanim sprawdzisz rachunki" />}
          {spec.solutionFigure && <TaskFigure spec={spec.solutionFigure} answered />}
          {hasSteps && (
            <DerivationSteps
              intro={spec.intro}
              steps={spec.steps}
              result={spec.result}
              parts={spec.parts}
              idea={spec.idea}
              final={spec.final}
              embedded
            />
          )}
          {spec.answer && (
            <div className={hasSteps ? "reveal-answer-extra" : undefined}>
              <MiniMarkdown text={spec.answer} />
            </div>
          )}
        </div>
      </Collapse>
    </div>
  );
}
