import { useState } from "react";

export default function OdbicieOdLustra() {
  const [kat, ustaw] = useState(28);
  const rad = kat * Math.PI / 180;
  const x = 221 * Math.cos(rad), y = 221 * Math.sin(rad);
  const luk = (r: number) => `M0 ${-r} A${r} ${r} 0 0 1 ${r * Math.cos(rad)} ${-r * Math.sin(rad)}`;
  return (
    <>
      <svg viewBox="0 0 540 359" fontSize="24" textAnchor="middle" aria-hidden="true">
        <text x="270" y="25" fill="#cdd5ef">normalna</text>
        <g transform="translate(270 270)">
          <path d="M0 0V-235" stroke="#b0bedd" strokeWidth="2" strokeDasharray="5 6" />
          <rect x="-240" width="480" height="11" rx="5" fill="#9dafce" />
          {[-1,1].map(strona => (
            <g key={strona} transform={`scale(${strona} 1)`} stroke={strona < 0 ? "#ffc44d" : "#5ae9fd"}>
              <path d={`M0 0 L${x} ${-y}`} strokeWidth="4" />
              <path d="M-10 -7 L0 0 -10 7" transform={`translate(${x * .79} ${-y * .79}) rotate(${-kat + (strona < 0 ? 180 : 0)})`}
                fill="none" strokeWidth="4"/>
              <path d={luk(72)} fill="none" strokeWidth="2.5"/>
            </g>
          ))}
          <path d={`M-134 0 A134 134 0 0 1 ${-134*Math.cos(rad)} ${-134*Math.sin(rad)}`} fill="none" stroke="#c6ff3d" strokeWidth="2.5"/>
          <text x={-180*Math.cos(rad/2)} y={-180*Math.sin(rad/2)+6} fill="#c6ff3d">{kat}°</text>
        </g>
        <text x="270" y="311">Kąty względem normalnej</text>
        <text x="142" y="345" fill="#ffc44d">padanie {90 - kat}°</text>
        <text x="398" y="345" fill="#5ae9fd">odbicie {90 - kat}°</text>
      </svg>
      <label className="figure-adjust">Kąt z lustrem
        <input type="range" min={16} max={74} value={kat} onChange={e => ustaw(e.currentTarget.valueAsNumber)}/>
        <output>{kat}°</output>
      </label>
    </>
  );
}
