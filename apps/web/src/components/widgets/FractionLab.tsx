import { Segmented } from "../Segmented";
import { useMemo, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface FractionSpec {
  title?: string;
  task?: string;
  denominator?: number;
  numerator?: number;
  shape?: "circle" | "bar";
  /** cel do osiągnięcia, np. { numerator: 3, denominator: 4 } – akceptujemy ułamki równe */
  target?: { numerator: number; denominator: number };
  maxDenominator?: number;
  lockDenominator?: boolean;
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Laboratorium ułamków: klikasz kawałki, zmieniasz mianownik, widzisz ułamek i jego postać skróconą. */
export function FractionLab({ spec }: { spec: FractionSpec }) {
  const maxD = spec.maxDenominator ?? 12;
  const [den, setDen] = useState(spec.denominator ?? 4);
  const [filled, setFilled] = useState<Set<number>>(() => new Set(Array.from({ length: spec.numerator ?? 0 }, (_, i) => i)));
  const [shape, setShape] = useState<"circle" | "bar">(spec.shape ?? "circle");
  const num = filled.size;
  const g = gcd(num, den) || 1;
  const target = spec.target;
  const hit = target ? num * target.denominator === target.numerator * den : false;

  const toggle = (i: number) =>
    setFilled((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const changeDen = (d: number) => {
    setDen(d);
    setFilled((prev) => new Set([...prev].filter((i) => i < d)));
  };

  const slices = useMemo(() => {
    const R = 92;
    const c = 100;
    return Array.from({ length: den }, (_, i) => {
      if (den === 1) return `M ${c} ${c - R} A ${R} ${R} 0 1 1 ${c - 0.01} ${c - R} Z`;
      const a0 = (i / den) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      return `M ${c} ${c} L ${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)} A ${R} ${R} 0 ${large} 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} Z`;
    });
  }, [den]);

  return (
    <div className={`widget fraction-lab${hit ? " is-hit" : ""}`}>
      <div className="widget-label">
        <span>◔</span> {spec.title ?? "Laboratorium ułamków"}
      </div>
      {spec.task && (
        <p className="fraction-task">
          <MiniMarkdown text={spec.task} inline />
        </p>
      )}
      <div className="fraction-body">
        <div className="fraction-visual">
          {shape === "circle" ? (
            <svg viewBox="0 0 200 200" width="220" height="220" role="group" aria-label={`Koło podzielone na ${den} części`}>
              {slices.map((d, i) => (
                <path
                  key={`${den}-${i}`}
                  d={d}
                  className={`fraction-slice${filled.has(i) ? " on" : ""}`}
                  onClick={() => toggle(i)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={filled.has(i)}
                  aria-label={`część ${i + 1}`}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(i))}
                />
              ))}
            </svg>
          ) : (
            <div className="fraction-bar" role="group" aria-label={`Pasek podzielony na ${den} części`}>
              {Array.from({ length: den }, (_, i) => (
                <button key={i} className={`fraction-cell${filled.has(i) ? " on" : ""}`} onClick={() => toggle(i)} aria-pressed={filled.has(i)} aria-label={`część ${i + 1}`} />
              ))}
            </div>
          )}
        </div>
        <div className="fraction-readout">
          <div className="fraction-big" aria-live="polite">
            <span>{num}</span>
            <i />
            <span>{den}</span>
          </div>
          {g > 1 && num > 0 && (
            <p className="muted">
              = <strong>{num / g}/{den / g}</strong> po skróceniu przez {g}
            </p>
          )}
          {num === den && <p className="muted">To cała figura – ułamek równy 1.</p>}
          <p className="dim" style={{ fontSize: 13 }}>
            licznik: zamalowane części · mianownik: na ile równych części podzielono całość
          </p>
          {!spec.lockDenominator && (
            <label className="fraction-slider">
              <span>mianownik</span>
              <input type="range" min={1} max={maxD} value={den} onChange={(e) => changeDen(Number(e.target.value))} />
              <span className="mono">{den}</span>
            </label>
          )}
          <div className="row wrap" style={{ gap: 8 }}>
            <Segmented role="group" aria-label="Kształt">
              <button aria-pressed={shape === "circle"} onClick={() => setShape("circle")}>
                koło
              </button>
              <button aria-pressed={shape === "bar"} onClick={() => setShape("bar")}>
                pasek
              </button>
            </Segmented>
            {num > 0 && (
              <button className="btn btn-sm btn-ghost" onClick={() => setFilled(new Set())}>
                Wyczyść
              </button>
            )}
          </div>
          {target && (
            <p className={`fraction-goal${hit ? " ok" : ""}`} role="status">
              {hit ? `✓ Świetnie! ${num}/${den} to tyle samo co ${target.numerator}/${target.denominator}.` : `Cel: pokaż ${target.numerator}/${target.denominator}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
