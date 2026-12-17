import type { FigureProps } from "../../components/widgets/TaskFigure";

const x = (minuty: number) => 76 + minuty * 1.55;
const y = (mg: number) => 252 - (mg - 70) * 2.6;
const pomiary = [[40, 130], [120, 88], [270, 78]] as const;

export default function Glukoza({ answered }: FigureProps) {
  return (
    <svg viewBox="0 0 578 312" fontSize="23" aria-hidden="true">
      <rect x={x(150)} y="53" width={x(270) - x(150)} height="199" fill="#9481ff" fillOpacity=".13" rx="8" />
      <g textAnchor="middle">
        <text x={x(0)} y="31" fill="#ffca68">obiad</text>
        <text x={x(210)} y="31" fill="#c2b5ff">trening · 2 h</text>
      </g>
      <path d={`M76 50 V252 H${x(270)}`} fill="none" stroke="#9ba8c8" strokeWidth="2"/>
      {[80,100,120,140].map(v => <g key={v}>
        <path d={`M76 ${y(v)} H${x(270)}`} stroke="#b3c0e6" strokeOpacity=".28" />
        <text x="65" y={y(v) + 7} textAnchor="end" fill="#c0cce6">{v}</text>
      </g>)}
      <text x="89" y="47" fill="#bed1ee" fontSize="19">mg/dl</text>
      <polyline points={pomiary.map(([t, g]) => `${x(t)},${y(g)}`).join(" ")} stroke="#58e8ff" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      {pomiary.map(([t, g]) => <g key={t} textAnchor="middle">
        <path d={`M${x(t)} ${y(g)} V252`} stroke="#88a4cc" strokeDasharray="3 5" />
        <circle cx={x(t)} cy={y(g)} r="8" fill="#5ee9fd" stroke="#0c1429" strokeWidth="2" />
        <text x={x(t) + (t === 40 ? 36 : -4)} y={y(g) - 16} fontWeight="720">{g}</text>
      </g>)}
      {[0,40,120,150,270].map(t => <text key={t} x={x(t)} y={t === 40 || t === 150 ? 303 : 278} textAnchor="middle" fill="#cedaf0">
        {13 + Math.floor(t / 60)}:{String(t % 60).padStart(2, "0")}
      </text>)}
      {answered && <g className="figure-detail" fill="#c6ff3d" textAnchor="middle">
        <text x="263" y="116">insulina</text>
        <text x="433" y="186">glukagon</text>
      </g>}
    </svg>
  );
}
