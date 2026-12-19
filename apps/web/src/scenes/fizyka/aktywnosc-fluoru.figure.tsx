import { F, FONT } from "./svg-wspolne";
import { krzywa, Punkt, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(440, 100);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Aktywność fluoru-18</text>

      {siatka("t [min]", "A / A₀ [%]", [0, 110, 220, 330, 440], [0, 25, 50, 75, 100])}
      <path d={krzywa(t => x(440 * t), t => y(100 * 2 ** (-4 * t)))} fill="none" stroke={F.cold} strokeWidth={4}/>
      {slad(-110 * Math.log2(.3), 30, F.light)}
      <text x={x(232)} y={y(30) - 17} fill={F.light}>30%</text>
      <Punkt x={x(110)} y={y(50)} kolor={F.cold}/>
      <text x={142} y={397} fill={F.cold}>T = 110 min</text>
      <text x={402} y={397} fill={F.light}>30% po ok. 191 min</text>
    </svg>
  );
}
