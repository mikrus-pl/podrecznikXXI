import { F, FONT } from "./svg-wspolne";
import { Strzalka, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka } = wykres(110, 220);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Praca w jednym obiegu</text>

      {siatka("V [dm³]", "p [kPa]", [0, 25, 50, 75, 100], [0, 50, 100, 150, 200])}
      <path d={`M${x(50)} ${y(100)}V${y(200)}H${x(100)}Z`} fill={F.light} fillOpacity={.18} stroke={F.light} strokeWidth={3}/>
      <Strzalka x={x(50)} y={y(130)} dx={0} dy={-36} kolor={F.light}/>
      <Strzalka x={x(68)} y={y(200)} dx={50} dy={0} kolor={F.light}/>
      <Strzalka x={x(81)} y={y(162)} dx={x(69) - x(81)} dy={y(138) - y(162)} kolor={F.light}/>
      <text x={x(45)} y={y(100)}>1</text>
      <text x={x(45)} y={y(195)}>2</text>
      <text x={x(104)} y={y(195)}>3</text>
      <text x={142} y={397} fill={F.cold}>ΔV = 50 dm³</text>
      <text x={402} y={397} fill={F.light}>W = 2,5 kJ</text>
    </svg>
  );
}
