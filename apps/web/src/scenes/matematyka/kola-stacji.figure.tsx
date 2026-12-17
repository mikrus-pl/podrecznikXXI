import type { FigureProps } from "../../components/widgets/TaskFigure";

export default function KolaStacji({ answered }: FigureProps) {
  return (
    <svg viewBox="0 0 520 250" textAnchor="middle" fontSize="23" aria-hidden="true">
      {[1, 2].map(r => (
        <g key={r} transform={`translate(${r === 1 ? 138 : 382} 120)`}>
          <circle r={44 * r} fill={r === 1 ? "#53e4f8" : "#aa94ff"} />
          <path d={`M0 0 H${44 * r}`} stroke="#121d38" strokeWidth="2.5"/>
          <circle r="4" fill="#121d38" />
          <text y="-9" fill="#121d38" fontSize="18">{r} cm</text>
          <text y="122">{r * 10} stacji</text>
          {answered && <text className="figure-detail" fill="#c6ff3d" y={-44 * r - 12}>{r === 1 ? "π" : "4π"} cm²</text>}
        </g>
      ))}
    </svg>
  );
}
