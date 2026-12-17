import { useState } from "react";
import type { FigureProps } from "../../components/widgets/TaskFigure";

export default function SkalaSlupkow({ answered }: FigureProps) {
  const [start, ustaw] = useState(48);
  const minimum = answered ? start : 48;
  const y = (v: number) => 244 - 192 * (v - minimum) / (56 - minimum);
  const podzialka = Array.from({ length: 5 }, (_, i) => minimum + (56 - minimum) * i / 4);
  return (
    <>
      <svg viewBox="0 0 500 292" fontSize="21" textAnchor="middle" aria-hidden="true">
        {podzialka.map(v => <g key={v}>
          <path d={`M76 ${y(v)} H470`} stroke="#7984a6" opacity=".45"/>
          <text x="57" y={y(v) + 7} textAnchor="end" fill="#c2cce4">{v}</text>
        </g>)}
        <path d="M76 42V244H470" stroke="#9eafcc" strokeWidth="2" fill="none"/>
        {[50, 56].map((v, i) => <g key={v} transform={`translate(${178 + 190 * i} 0)`}>
          <rect x="-50" y={y(v)} width="100" height={244 - y(v)} fill={i === 0 ? "#51dff1" : "#afa1ff"} rx="4"/>
          <text y={y(v) - 12} fontSize="25" fontWeight="750">{v}</text>
          <text y={275}>{i === 0 ? "A" : "B"}</text>
        </g>)}
      </svg>
      {answered && <label className="figure-adjust figure-detail">
        Początek osi
        <input type="range" min={0} max={48} step={4} value={start} onChange={e => ustaw(e.currentTarget.valueAsNumber)} />
        <output>{start}</output>
      </label>}
    </>
  );
}
