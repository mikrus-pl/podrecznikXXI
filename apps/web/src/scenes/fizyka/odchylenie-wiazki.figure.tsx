import { F, FONT } from "./svg-wspolne";
import { krzywa, Punkt, Strzalka } from "./rozszerzenie/pomiar";

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Elektron odchyla się ku górze</text>

      <rect x={50} y={82} width={440} height={20} fill={F.plus} rx={5}/>
      <rect x={50} y={322} width={440} height={20} fill={F.minus} rx={5}/>
      {[90, 180, 270, 360, 450].map(x => <g key={x}>
        <text x={x} y={99} fill={F.ink}>+</text>
        <text x={x} y={339} fill={F.ink}>−</text>
        <Strzalka x={x} y={119} dx={0} dy={185} kolor={F.light}/>
      </g>)}
      <path d="M50 212H490" stroke={F.metal} strokeDasharray="5 5" strokeWidth={2}/>
      <path d={krzywa(t => 50 + 440 * t, t => 212 - 23.21 * t ** 2)} stroke={F.accent} fill="none" strokeWidth={5}/>
      <Punkt x={490} y={189}/>
      <text x={121} y={148} fill={F.light}>E</text>
      <text x={30} y={213} fill={F.minus}>e⁻</text>
      <path d="M500 189h12m-6 0v23m-6 0h12" stroke={F.text} strokeWidth={2}/>
      <text x={506} y={237}>y</text>
      <text x={142} y={397} fill={F.cold}>czas 2,0 ns</text>
      <text x={402} y={397} fill={F.light}>y ≈ 2,1 mm</text>
    </svg>
  );
}
