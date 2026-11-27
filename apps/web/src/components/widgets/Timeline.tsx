import { useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface TimelineSpec {
  title?: string;
  events: { year: number; label: string; text?: string }[];
}

const fmtYear = (y: number) => (y < 0 ? `${-y} p.n.e.` : String(y));

/** Interaktywna oś czasu: kliknij wydarzenie, by zobaczyć opis. Odległości proporcjonalne do lat. */
export function Timeline({ spec }: { spec: TimelineSpec }) {
  const events = [...(spec.events ?? [])].sort((a, b) => a.year - b.year);
  const [active, setActive] = useState(0);
  if (events.length === 0) return null;
  const min = events[0]!.year;
  const max = events[events.length - 1]!.year;
  const span = Math.max(1, max - min);
  const ev = events[active];
  return (
    <div className="widget timeline-w">
      <div className="widget-label">
        <span>⟶</span> {spec.title ?? "Oś czasu"}
      </div>
      <div className="tl-track" role="tablist" aria-label="Wydarzenia">
        <div className="tl-line" />
        {events.map((e, i) => (
          <button
            key={`${e.year}-${i}`}
            role="tab"
            aria-selected={i === active}
            className={`tl-dot${i === active ? " on" : ""}${i % 2 ? " below" : ""}`}
            style={{ left: `${4 + ((e.year - min) / span) * 92}%` }}
            onClick={() => setActive(i)}
          >
            <span className="tl-year">{fmtYear(e.year)}</span>
          </button>
        ))}
      </div>
      {ev && (
        <div className="tl-card" role="tabpanel">
          <strong>
            {fmtYear(ev.year)} — {ev.label}
          </strong>
          {ev.text && <MiniMarkdown text={ev.text} />}
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-sm" disabled={active === 0} onClick={() => setActive((a) => a - 1)}>
              ←
            </button>
            <button className="btn btn-sm" disabled={active === events.length - 1} onClick={() => setActive((a) => a + 1)}>
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
