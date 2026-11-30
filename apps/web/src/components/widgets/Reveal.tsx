import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";
import { DerivationSteps, WidgetTitle, type DerivationStep } from "./Derivation";

export interface RevealSpec {
  title?: string;
  prompt: string;
  hint?: string;
  /** opcjonalne wprowadzenie nad krokami rozwiązania */
  intro?: string;
  /** rozwiązanie rozbite na linie z przypisami przejść na hover */
  steps?: DerivationStep[];
  /** końcowy wniosek po krokach rozwiązania */
  result?: string;
  /** klasyczna odpowiedź w Markdownie (lub komentarz/punktacja pod krokami) */
  answer?: string;
}

/** Zadanie z ukrytą podpowiedzią i rozwiązaniem (klasycznym lub rozbitym na kroki z hover-przypisami). */
export function Reveal({ spec }: { spec: RevealSpec }) {
  const [hint, setHint] = useState(false);
  const [open, setOpen] = useState(false);
  const hasSteps = Array.isArray(spec.steps) && spec.steps.length > 0;
  return (
    <div className="widget reveal">
      <div className="widget-label">
        <span aria-hidden="true">✎</span> <WidgetTitle text={spec.title ?? "Zadanie"} />
      </div>
      <MiniMarkdown text={spec.prompt} />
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
      {hint && spec.hint && (
        <div className="reveal-box hint">
          <MiniMarkdown text={spec.hint} />
        </div>
      )}
      {open && (
        <div className="reveal-box answer">
          {hasSteps && (
            <DerivationSteps
              intro={spec.intro}
              steps={spec.steps!}
              result={spec.result}
              embedded
            />
          )}
          {spec.answer && (
            <div className={hasSteps ? "reveal-answer-extra" : undefined}>
              <MiniMarkdown text={spec.answer} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
