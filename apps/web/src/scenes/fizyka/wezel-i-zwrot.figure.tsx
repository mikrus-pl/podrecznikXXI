import { useState } from "react";
import { F, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Wybor } from "./rozszerzenie/proba";

export default function Wezel() {
  const [dol, ustaw] = useState(0);
  return <>
    <Wybor opcje={["Zakładam I₂ w górę", "Zakładam I₂ w dół"]} wybor={dol} zmien={ustaw}/>
    <Plansza wysokosc={292}>
      <path d="M92 40H448V246H92ZM270 40V246" stroke={F.metal} strokeWidth={3} fill="none"/>
      {[40, 246].map((y, i) => <g key={y}>
        <circle cx={270} cy={y} r={6} fill={F.text}/>
        <text x={270} y={i ? 278 : 25}>{i ? "B  ·  0 V" : "A  ·  8 V"}</text>
      </g>)}
      {[92, 270, 448].map((x, i) => <g key={x}>
        <rect x={x - 33} y={108} width={66} height={40} rx={3} fill={F.ink} stroke={F.metal} strokeWidth={2}/>
        <text x={x} y={136}>{i === 2 ? 4 : 2} Ω</text>
        {i !== 2 && <g>
          <rect x={x - 3} y={186} width={6} height={14} fill={F.ink}/>
          <path d={`M${x - 24} 186h48m-36 14h24`} stroke={F.text} strokeWidth={4}/>
          <text x={x - 39} y={189}>+</text>
          <text x={x + 55} y={206}>{i ? 6 : 14} V</text>
        </g>}
      </g>)}
      <Strzalka x={92} y={99} dx={0} dy={-51} kolor={F.accent}/>
      <Strzalka x={270} y={dol ? 48 : 99} dx={0} dy={dol ? 51 : -51} kolor={F.light}/>
      <Strzalka x={448} y={48} dx={0} dy={51} kolor={F.accent}/>
      <text x={139} y={82} fill={F.accent}>3 A</text>
      <text x={335} y={82} fill={F.light}>I₂ = {dol ? "1" : "−1"} A</text>
      <text x={496} y={82} fill={F.accent}>2 A</text>
    </Plansza>
    <div className="figure-note">Węzeł A · <strong>{dol ? "3 = 1 + 2" : "3 + (−1) = 2"}</strong>
      <br/>Gałąź środkowa · {dol ? "(8 − 6) / 2 = 1 A" : "(6 − 8) / 2 = −1 A"}. W obu zapisach 1 A płynie od A do B.</div>
  </>;
}
