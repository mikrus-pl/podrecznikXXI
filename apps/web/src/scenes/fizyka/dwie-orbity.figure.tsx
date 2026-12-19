import { F, FONT } from "./svg-wspolne";
import { Punkt, Strzalka } from "./rozszerzenie/pomiar";

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Promień liczymy od środka Ziemi</text>

      <g transform="translate(228 213)">
        <circle r={36} fill={F.minus}/>
        <circle r={72} stroke={F.cold} fill="none" strokeWidth={3}/>
        <circle r={144} stroke={F.light} fill="none" strokeWidth={3}/>
        <path d="M-72 0H0L102 -102" fill="none" stroke={F.text} strokeWidth={2} strokeDasharray="6 5"/>
        <Punkt x={-72} y={0} kolor={F.cold}/>
        <Punkt x={102} y={-102} kolor={F.light}/>
        <Strzalka x={-72} y={0} dx={0} dy={88} kolor={F.cold}/>
        <Strzalka x={102} y={-102} dx={-44} dy={-44} kolor={F.light}/>
        <text fill={F.cold} x={-98} y={47}>v₁</text>
        <text fill={F.light} x={103} y={-133}>v₂</text>
      </g>
      <text x={450} y={209}>v₂ / v₁</text>
      <text x={450} y={246} fill={F.accent}>≈ 0,707</text>
      <text x={142} y={397} fill={F.cold}>r₁ = 2R</text>
      <text x={402} y={397} fill={F.light}>r₂ = 4R</text>
    </svg>
  );
}
