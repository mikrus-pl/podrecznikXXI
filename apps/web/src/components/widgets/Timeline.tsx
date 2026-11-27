import { useMemo, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface TimelineSpec {
  title?: string;
  events: { year: number; label: string; text?: string }[];
}

const fmtYear = (y: number) => (y < 0 ? `${-y} p.n.e.` : String(y));

/** Rozkłada punkty na osi proporcjonalnie do lat, ale pilnuje minimalnego odstępu, żeby kropki i daty nigdy się nie zasłaniały. */
function spreadPositions(years: number[], lo = 5, hi = 95): number[] {
  const n = years.length;
  if (n === 0) return [];
  if (n === 1) return [(lo + hi) / 2];
  const min = years[0]!;
  const max = years[n - 1]!;
  const span = Math.max(1, max - min);
  const pos = years.map((y) => lo + ((y - min) / span) * (hi - lo));
  const minGap = Math.min(13, (hi - lo) / (n - 1));

  for (let pass = 0; pass < 24; pass++) {
    let moved = false;
    for (let i = 1; i < n; i++) {
      const gap = pos[i]! - pos[i - 1]!;
      if (gap < minGap) {
        const push = (minGap - gap) / 2;
        pos[i - 1] = Math.max(lo, pos[i - 1]! - push);
        pos[i] = Math.min(hi, pos[i]! + push);
        moved = true;
      }
    }
    if (!moved) break;
  }

  // Gwarancja granic [lo, hi] i minimalnego odstępu po obu stronach.
  pos[0] = Math.max(lo, pos[0]!);
  for (let i = 1; i < n; i++) pos[i] = Math.max(pos[i]!, pos[i - 1]! + minGap);
  pos[n - 1] = Math.min(hi, pos[n - 1]!);
  for (let i = n - 2; i >= 0; i--) pos[i] = Math.min(pos[i]!, pos[i + 1]! - minGap);
  return pos;
}

/** Interaktywna oś czasu: kliknij wydarzenie, by zobaczyć opis. */
export function Timeline({ spec }: { spec: TimelineSpec }) {
  const events = useMemo(() => [...(spec.events ?? [])].sort((a, b) => a.year - b.year), [spec.events]);
  const positions = useMemo(() => spreadPositions(events.map((e) => e.year)), [events]);
  const [active, setActive] = useState(0);
  if (events.length === 0) return null;
  const ev = events[active];
  return (
    <div className="widget timeline-w">
      <div className="widget-label">
        <span>⟶</span> {spec.title ?? "Oś czasu"}
        <span className="dim mono" style={{ marginLeft: "auto" }}>
          {active + 1}/{events.length}
        </span>
      </div>
      <div className="tl-track" role="tablist" aria-label="Wydarzenia">
        <div className="tl-line" />
        {events.map((e, i) => (
          <button
            key={`${e.year}-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-label={`${fmtYear(e.year)} — ${e.label}`}
            className={`tl-dot${i === active ? " on" : ""}${i % 2 ? " below" : ""}`}
            style={{ left: `${positions[i]!.toFixed(2)}%` }}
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
            <button className="btn btn-sm" disabled={active === 0} onClick={() => setActive((a) => a - 1)} aria-label="Poprzednie wydarzenie">
              ← Wstecz
            </button>
            <button
              className="btn btn-sm"
              disabled={active === events.length - 1}
              onClick={() => setActive((a) => a + 1)}
              aria-label="Następne wydarzenie"
            >
              Dalej →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
