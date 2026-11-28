import { useEffect, useRef, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface StepsSpec {
  title?: string;
  /** kolejne „kawałki” wyjaśnienia – tekst albo { text, title?, icon? } */
  steps: (string | { text: string; title?: string; icon?: string })[];
  /** napis na przycisku na końcu */
  done?: string;
}

/**
 * Krok po kroku: wyjaśnienie podane małymi porcjami. Uczeń sam odsłania kolejny kawałek,
 * poprzednie zostają na ekranie, więc widać, jak myśl się buduje.
 */
export function Steps({ spec }: { spec: StepsSpec }) {
  const items = (spec.steps ?? []).map((s) => (typeof s === "string" ? { text: s } : s));
  const [shown, setShown] = useState(1);
  const nextRef = useRef<HTMLButtonElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);
  const finished = shown >= items.length;

  useEffect(() => {
    if (shown > 1) lastRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [shown]);

  return (
    <div className="widget steps-widget">
      <div className="steps-head">
        <div className="widget-label">
          <span>➜</span> {spec.title ?? "Krok po kroku"}
        </div>
        <div className="steps-dots" aria-hidden="true">
          {items.map((_, i) => (
            <span key={i} className={i < shown ? "is-on" : ""} />
          ))}
        </div>
      </div>
      <ol className="steps-list" aria-live="polite">
        {items.slice(0, shown).map((s, i) => (
          <li key={i} ref={i === shown - 1 ? lastRef : undefined} className={`steps-item${i === shown - 1 ? " is-new" : ""}`}>
            <span className="steps-n">{s.icon ?? i + 1}</span>
            <div className="steps-body">
              {s.title && (
                <strong className="steps-title">
                  <MiniMarkdown text={s.title} inline />
                </strong>
              )}
              <MiniMarkdown text={s.text} />
            </div>
          </li>
        ))}
      </ol>
      <div className="row wrap" style={{ gap: 8 }}>
        {!finished ? (
          <button ref={nextRef} className="btn btn-sm btn-primary" onClick={() => setShown((n) => n + 1)}>
            Dalej → <span className="dim steps-left">jeszcze {items.length - shown}</span>
          </button>
        ) : (
          <>
            <span className="pill steps-done">✓ {spec.done ?? "Wszystko jasne"}</span>
            {items.length > 1 && (
              <button className="btn btn-sm" onClick={() => setShown(1)}>
                ↺ Od początku
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
