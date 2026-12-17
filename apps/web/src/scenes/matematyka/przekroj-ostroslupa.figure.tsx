import { useState } from "react";

export default function PrzekrojOstroslupa() {
  const [obrot, ustaw] = useState(32);
  // Rzut prostokątny. Środek podstawy (0,0,0), wyróżniona ściana ma środek dolnej krawędzi w (6,0,0).
  const kat = obrot * Math.PI / 180;
  const sin = Math.sin(kat), cos = Math.cos(kat);
  const punkt = (x: number, y: number, h = 0) =>
    `${250 + 23 * (x * sin + y * cos)},${229 + 23 * ((x * cos - y * sin) * 0.39 - h * Math.sqrt(1 - 0.39 ** 2))}`;
  const rogi = [punkt(-6, -6), punkt(6, -6), punkt(6, 6), punkt(-6, 6)];
  const szczyt = punkt(0, 0, 8), srodek = punkt(0, 0), brzeg = punkt(6, 0);
  return (
    <>
      <svg viewBox="0 0 500 390" fontSize="25" textAnchor="middle" aria-hidden="true">
        <g stroke="#95a6d2" strokeWidth="2" fill="none">
          <polygon points={rogi.join(" ")} fill="#9a8af9" fillOpacity=".13"/>
          {rogi.map((r, i) => <path key={r} d={`M${r} L${szczyt}`} strokeDasharray={i === 3 ? "5 6" : undefined} />)}
          <polygon points={`${szczyt} ${rogi[1]} ${rogi[2]}`} fill="#59e9ff" fillOpacity=".12" />
          <polygon points={`${szczyt} ${srodek} ${brzeg}`} fill="#b9f06a" fillOpacity=".25" stroke="none" />
          <path d={`M${punkt(.8,0)} L${punkt(.8,0,.8)} ${punkt(0,0,.8)}`} stroke="#ffffff"/>
          <path d={`M${szczyt} L${srodek}`} stroke="#c6ff3d" strokeWidth="4" />
          <path d={`M${srodek} L${brzeg}`} stroke="#ffc658" strokeWidth="4" />
          <path d={`M${brzeg} L${szczyt}`} stroke="#5ae9fd" strokeWidth="4" />
        </g>
        <g fontWeight="720" stroke="#0c1126" strokeWidth="6" paintOrder="stroke">
          <text x="228" y="150" fill="#c6ff3d">H</text>
          <text x={277 + 69 * sin} y={140 + 27 * cos} fill="#5ae9fd">10</text>
          <text x={250 + 69 * sin} y={256 + 27 * cos} fill="#ffc658">6</text>
        </g>
        <text x="250" y="366">H² + 6² = 10²  ·  <tspan fill="#c6ff3d">H = 8 cm</tspan></text>
      </svg>
      <label className="figure-adjust">Obrót bryły
        <input type="range" min={20} max={90} value={obrot} onChange={e => ustaw(e.currentTarget.valueAsNumber)} />
        <output>{obrot}°</output>
      </label>
    </>
  );
}
