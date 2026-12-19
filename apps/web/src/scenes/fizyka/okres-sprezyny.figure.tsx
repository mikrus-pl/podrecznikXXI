import { F, FONT } from "./svg-wspolne";
import { krzywa, Punkt, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(.8, 6, 0, -6);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Jeden pełny okres drgań</text>

      {siatka("t [s]", "x [cm]", [0, .2, .4, .6, .8], [-6, -3, 0, 3, 6])}
      <path d={krzywa(t => x(.8 * t), t => y(6 * Math.cos(2 * Math.PI * t)))} stroke={F.cold} strokeWidth={4} fill="none"/>
      {[0, 1, 2, 3, 4].map(i => <Punkt key={i} x={x(.2 * i)} y={y(6 * Math.cos(i * Math.PI / 2))}/>)}
      {slad(.1, 3 * Math.SQRT2, F.light)}
      <text x={x(.3)} y={y(4)} fill={F.light}>0,10 s</text>
      <text x={142} y={397} fill={F.cold}>A = 6,0 cm</text>
      <text x={402} y={397} fill={F.light}>T = 0,80 s</text>
    </svg>
  );
}
