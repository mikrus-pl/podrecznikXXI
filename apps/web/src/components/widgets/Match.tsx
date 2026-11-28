import { useMemo, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface MatchSpec {
  title?: string;
  task?: string;
  pairs: { left: string; right: string }[];
}

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Dopasuj pary: kliknij element po lewej, potem pasujący po prawej. */
export function Match({ spec }: { spec: MatchSpec }) {
  const pairs = spec.pairs ?? [];
  const right = useMemo(() => shuffle(pairs.map((p, i) => ({ ...p, i })), pairs.length * 7 + 3), [pairs]);
  const [picked, setPicked] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [miss, setMiss] = useState<number | null>(null);

  const chooseRight = (i: number) => {
    if (picked === null || matched.has(i)) return;
    if (i === picked) {
      setMatched((m) => new Set(m).add(i));
      setPicked(null);
    } else {
      setMiss(i);
      setTimeout(() => setMiss(null), 500);
    }
  };
  const done = matched.size === pairs.length;

  return (
    <div className={`widget match${done ? " is-hit" : ""}`}>
      <div className="widget-label">
        <span>⇄</span> {spec.title ?? "Dopasuj pary"}
        <span className="dim mono" style={{ marginLeft: "auto" }}>
          {matched.size}/{pairs.length}
        </span>
      </div>
      {spec.task && (
        <p className="fraction-task">
          <MiniMarkdown text={spec.task} inline />
        </p>
      )}
      <div className="match-cols">
        <div className="match-col">
          {pairs.map((p, i) => (
            <button
              key={i}
              className={`match-item${picked === i ? " picked" : ""}${matched.has(i) ? " ok" : ""}`}
              onClick={() => !matched.has(i) && setPicked((prev) => (prev === i ? null : i))}
              disabled={matched.has(i)}
            >
              <MiniMarkdown text={p.left} inline glossary={false} />
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((p) => (
            <button
              key={p.i}
              className={`match-item${matched.has(p.i) ? " ok" : ""}${miss === p.i ? " miss" : ""}`}
              onClick={() => chooseRight(p.i)}
              disabled={matched.has(p.i)}
            >
              <MiniMarkdown text={p.right} inline glossary={false} />
            </button>
          ))}
        </div>
      </div>
      {done ? (
        <div className="row wrap" style={{ gap: 10 }}>
          <p className="fraction-goal ok">✓ Wszystkie pary dopasowane!</p>
          <button
            className="btn btn-sm"
            onClick={() => {
              setMatched(new Set());
              setPicked(null);
            }}
          >
            ↺ Od nowa
          </button>
        </div>
      ) : (
        <p className="dim" style={{ fontSize: 13 }}>
          {picked === null ? "Wybierz element z lewej kolumny." : "Teraz wybierz pasujący element z prawej."}
        </p>
      )}
    </div>
  );
}
