import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface RevealSpec {
  title?: string;
  prompt: string;
  hint?: string;
  answer: string;
}

/** Zadanie z ukrytą podpowiedzią i rozwiązaniem. */
export function Reveal({ spec }: { spec: RevealSpec }) {
  const [hint, setHint] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className="widget reveal">
      <div className="widget-label">
        <span>✎</span> {spec.title ?? "Zadanie"}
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
          <MiniMarkdown text={spec.answer} />
        </div>
      )}
    </div>
  );
}
