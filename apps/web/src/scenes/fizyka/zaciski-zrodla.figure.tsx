import { F, FONT } from "./svg-wspolne";
import { Punkt, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka } = wykres(6, 12);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Odczyt SEM i oporu wewnętrznego</text>

      {siatka("I [A]", "U [V]", [0, 1, 2, 3, 4, 5, 6], [0, 3, 6, 9, 12])}
      <path d="M76 112L492 314" stroke={F.cold} strokeWidth={4}/>
      <path d={`M${x(.5)} ${y(11)}H${x(2.5)}V${y(7)}`} fill="none" stroke={F.light} strokeWidth={3} strokeDasharray="6 5"/>
      <Punkt x={x(.5)} y={y(11)}/><Punkt x={x(2.5)} y={y(7)}/>
      <text x={x(1.5)} y={y(11) - 10} fill={F.light}>2 A</text>
      <text x={x(3)} y={y(9)} fill={F.light}>4 V</text>
      <text x={142} y={397} fill={F.cold}>SEM = 12 V</text>
      <text x={402} y={397} fill={F.light}>r = 4 V / 2 A = 2 Ω</text>
    </svg>
  );
}
