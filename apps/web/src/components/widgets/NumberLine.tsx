import { useRef, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface NumberLineSpec {
  title?: string;
  task?: string;
  min?: number;
  max?: number;
  /** na ile części dzielimy każdą jednostkę (np. 4 → ćwiartki) */
  subdivisions?: number;
  target?: number;
  tolerance?: number;
}

const fmt = (x: number, sub: number) => {
  if (Math.abs(x) < 1e-9) return "0";
  const sign = x < 0 ? "−" : "";
  const abs = Math.abs(x);
  const whole = Math.floor(abs + 1e-9);
  const rest = Math.round((abs - whole) * sub);
  if (rest === 0) return whole === 0 ? "0" : `${sign}${whole}`;
  if (rest === sub) return `${sign}${whole + 1}`;
  return whole === 0 ? `${sign}${rest}/${sub}` : `${sign}${whole}\u2002${rest}/${sub}`;
};

/** Oś liczbowa: kliknij lub przeciągnij punkt w miejsce liczby. */
export function NumberLine({ spec }: { spec: NumberLineSpec }) {
  const min = spec.min ?? 0;
  const max = spec.max ?? 2;
  const sub = spec.subdivisions ?? 4;
  const [value, setValue] = useState<number | null>(null);
  const ref = useRef<SVGSVGElement | null>(null);
  const W = 640;
  const pad = 30;
  const toX = (v: number) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const ticks = Array.from({ length: (max - min) * sub + 1 }, (_, i) => min + i / sub);
  const hit = spec.target !== undefined && value !== null && Math.abs(value - spec.target) <= (spec.tolerance ?? 1e-9);

  const setFromEvent = (clientX: number) => {
    const svg = ref.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * W;
    const raw = min + ((x - pad) / (W - 2 * pad)) * (max - min);
    const snapped = Math.round(raw * sub) / sub;
    setValue(Math.max(min, Math.min(max, snapped)));
  };

  return (
    <div className={`widget numberline${hit ? " is-hit" : ""}`}>
      <div className="widget-label">
        <span>⟷</span> {spec.title ?? "Oś liczbowa"}
      </div>
      {spec.task && (
        <p className="fraction-task">
          <MiniMarkdown text={spec.task} inline />
        </p>
      )}
      <svg
        ref={ref}
        viewBox={`0 0 ${W} 90`}
        className="numberline-svg"
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          setFromEvent(e.clientX);
        }}
        onPointerMove={(e) => e.buttons === 1 && setFromEvent(e.clientX)}
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value ?? undefined}
        aria-valuetext={value === null ? "brak" : fmt(value, sub)}
        tabIndex={0}
        onKeyDown={(e) => {
          const v = value ?? min;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setValue(Math.min(max, v + 1 / sub));
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setValue(Math.max(min, v - 1 / sub));
          }
        }}
      >
        <line x1={pad - 10} x2={W - pad + 10} y1={45} y2={45} className="nl-axis" />
        {ticks.map((t) => {
          const major = Math.abs(t - Math.round(t)) < 1e-9;
          return (
            <g key={t}>
              <line x1={toX(t)} x2={toX(t)} y1={major ? 32 : 38} y2={major ? 58 : 52} className={major ? "nl-tick major" : "nl-tick"} />
              {major && (
                <text x={toX(t)} y={80} textAnchor="middle" className="nl-label">
                  {Math.round(t)}
                </text>
              )}
            </g>
          );
        })}
        {value !== null && (
          <g className="nl-point" transform={`translate(${toX(value)} 45)`}>
            <circle r={11} />
            <text y={-20} textAnchor="middle">
              {fmt(value, sub)}
            </text>
          </g>
        )}
      </svg>
      {spec.target !== undefined && (
        <p className={`fraction-goal${hit ? " ok" : ""}`} role="status">
          {hit
            ? "✓ Dokładnie tutaj!"
            : value === null
              ? "Kliknij albo przeciągnij punkt na osi."
              : value < spec.target
                ? "Jeszcze nie – szukaj trochę bardziej w prawo."
                : "Jeszcze nie – szukaj trochę bardziej w lewo."}
        </p>
      )}
    </div>
  );
}
