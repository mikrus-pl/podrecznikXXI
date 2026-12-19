import { F, fmt, krzywa, Pomiar, Punkt, useLiczba, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(6, 90, 1);
const przebieg = krzywa(t => x(1 + 5 * t), t => y(90 / (1 + 5 * t)));

export default function PracaPola() {
  const r = useLiczba("odleglosc"), q = useLiczba("ladunek");
  const V = 90 / r;
  return (
    <Pomiar opis="Praca przy przeniesieniu ładunku z A do B w polu dodatniego ładunku punktowego"
      wzor="W = q(Vₐ − Vᵦ)" wynik={`W = ${fmt(r === 2 ? 0 : q * (45 - V))} μJ`}
      lewy="Vₐ = 45 V" prawy={`Vᵦ = ${fmt(V)} V`}>
      {siatka("r [m]", "V [V]", [1, 2, 3, 4, 5, 6], [0, 30, 60, 90])}
      <path d={przebieg} stroke={F.text} strokeWidth={4} fill="none"/>
      <path d={`M76 ${y(45)}H492`} stroke={F.cold} strokeDasharray="5 5" strokeWidth={2}/>
      <Punkt x={x(2)} y={y(45)} kolor={F.cold}/>
      <text x={x(2)} y={y(45) - 21} fill={F.cold}>A</text>
      {slad(r, V, F.light)}
      <text x={x(r) + 16} y={y(V) + 25} fill={F.light}>B</text>
    </Pomiar>
  );
}
