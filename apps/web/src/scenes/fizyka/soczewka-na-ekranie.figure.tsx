import { F, FONT } from "./svg-wspolne";
import { Strzalka } from "./rozszerzenie/pomiar";

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Obraz na ekranie</text>

      <path d="M23 186H516" stroke={F.muted} strokeWidth={2}/>
      <path d="M201 73Q178 186 201 333Q224 186 201 73" fill={F.minus} fillOpacity={.3} stroke={F.minus} strokeWidth={2}/>
      <path d="M57 128H201L489 302 M57 128L489 302" stroke={F.light} fill="none" strokeWidth={3}/>
      <path d="M489 79V341" stroke={F.metal} strokeWidth={3}/>
      <Strzalka x={57} y={186} dx={0} dy={-58} kolor={F.cold}/>
      <Strzalka x={489} y={186} dx={0} dy={116} kolor={F.accent}/>
      {[105, 297].map(x => <g key={x}>
        <circle cx={x} cy={186} r={5} fill={F.text}/>
        <text x={x} y={216}>F</text>
      </g>)}
      <text x={121} y={100} fill={F.cold}>przedmiot</text>
      <text x={435} y={330} fill={F.accent}>obraz</text>
      <text x={142} y={397} fill={F.cold}>x = 30 cm</text>
      <text x={402} y={397} fill={F.light}>y = 60 cm</text>
    </svg>
  );
}
