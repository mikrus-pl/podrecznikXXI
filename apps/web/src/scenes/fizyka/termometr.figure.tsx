import type { FigureProps } from "../../components/widgets/TaskFigure";

const y = (v: number) => 298 - (v + 10) * 4.5;

export default function Termometr({ answered }: FigureProps) {
  return (
    <svg viewBox="0 0 510 376" fontSize="23" aria-hidden="true">
      <rect x="44" y="4" width="152" height="366" fill="#192748" stroke="#495e86" rx="28"/>
      <rect x="72" y="20" width="19" height="314" rx="9" fill="#bccde5"/>
      <rect x="77" y={y(16)} width="9" height={334 - y(16)} fill="#e63d60"/>
      <circle cx="81.5" cy="334" r="21" fill="#e63d60" stroke="#bccde5" strokeWidth="5" />
      <text x="133" y="347" fill="#b7cbe9">°C</text>
      {Array.from({length: 31}, (_, i) => i * 2 - 10).map(v => (
        <g key={v} transform={`translate(100 ${y(v)})`}>
          <path d={v % 10 ? "M0 0h14" : "M0 0h27"} stroke="#c4d1ea" strokeWidth="2"/>
          {v % 10 === 0 && <text x="35" y="7">{v}</text>}
        </g>
      ))}
      <path d={`M196 ${y(30)} L296 68 M196 ${y(20)} L296 288`} stroke="#60d5f8" strokeDasharray="5 6" fill="none"/>
      <rect x="94" y={y(30) - 11} width="100" height="67" rx="5" fill="#5de4ff" fillOpacity=".1" stroke="#5de4ff" />
      <text x="369" y="31" textAnchor="middle" fill="#6eeaff">Powiększenie</text>
      <path d="M296 68V288" stroke="#bbdaf2" strokeWidth="3" />
      {Array.from({length:6}, (_, i) => <g key={i} transform={`translate(296 ${68 + 44 * i})`}>
        <path d={i % 5 ? "M0 0 h38" : "M0 0 h60"} stroke="#bfdaff" strokeWidth="3"/>
        {(!i || i === 5 || answered) && <text x="78" y="8" fill={i % 5 ? "#c6ff3d" : "#fff"}>{30 - 2 * i}°C</text>}
      </g>)}
      {answered && <text className="figure-detail" x="365" y="349" fill="#c6ff3d" textAnchor="middle">10 °C ÷ 5 = 2 °C</text>}
    </svg>
  );
}
