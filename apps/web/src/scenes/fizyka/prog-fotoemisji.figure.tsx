import { F, FONT } from "./svg-wspolne";
import { Punkt, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(10, 2, 4);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Próg emisji z fotokatody</text>

      {siatka("f [10¹⁴ Hz]", "Uₕ [V]", [4, 5, 6, 7, 8, 9, 10], [0, .5, 1, 1.5, 2])}
      <path d={`M${x(5.5)} 314L492 ${y(1.86)}`} stroke={F.cold} strokeWidth={4}/>
      {slad(10, 1.86, F.light)}
      <Punkt x={x(5.5)} y={314} kolor={F.cold}/>
      <text x={x(5.5)} y={278} fill={F.cold}>f₀</text>
      <text x={x(7)} y={y(1.86) + 28} fill={F.light}>1,86 V</text>
      <text x={142} y={397} fill={F.cold}>f₀ = 5,50 · 10¹⁴ Hz</text>
      <text x={402} y={397} fill={F.light}>nachylenie h/e</text>
    </svg>
  );
}
