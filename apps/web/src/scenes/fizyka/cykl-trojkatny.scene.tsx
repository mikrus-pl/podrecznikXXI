import { F, fmt, Pomiar, Punkt, Strzalka, useLiczba, wykres } from "./rozszerzenie/pomiar";
import { bokCyklu } from "./rozszerzenie/mechanika";

const { x, y, siatka } = wykres(3.5, 3.5);
export default function CyklTrojkatny() {
  const v = useLiczba("objetosc");
  const { p, cieplo, pochodnaCiepla } = bokCyklu(v);
  const opis = pochodnaCiepla > 0 ? "pobiera ciepło" : pochodnaCiepla < 0 ? "oddaje ciepło" : "zmiana znaku";
  return (
    <Pomiar opis="Ciepło na boku 2–3 dla gazu jednoatomowego" wzor="p / p₀ = 4 − V / V₀"
      wynik={`Q₂→ₓ = ${fmt(cieplo, 2)} p₀V₀`} lewy={`V = ${fmt(v)} V₀`} prawy={opis}>
      {siatka("V / V₀", "p / p₀", [0, 1, 2, 3], [0, 1, 2, 3])}
      <path d={`M${x(1)} ${y(1)}V${y(3)}L${x(3)} ${y(1)}Z`} fill={F.violet} fillOpacity={.14} stroke={F.metal} strokeWidth={3}/>
      <Strzalka x={x(1)} y={y(1.7)} dx={0} dy={-32} kolor={F.metal}/>
      <Strzalka x={x(2.2)} y={y(1)} dx={-48} dy={0} kolor={F.metal}/>
      <path d={`M${x(1)} ${y(3)}L${x(2.5)} ${y(1.5)}`} stroke={F.hot} strokeWidth={6}/>
      <path d={`M${x(2.5)} ${y(1.5)}L${x(3)} ${y(1)}`} stroke={F.cold} strokeWidth={6}/>
      <path d={`M${x(2.5)} ${y(1.5)}V314`} stroke={F.text} strokeDasharray="4 4" strokeWidth={2}/>
      <text x={x(1) - 21} y={y(1) + 6}>1</text>
      <text x={x(1) - 21} y={y(3) + 6}>2</text>
      <text x={x(3) + 21} y={y(1) + 6}>3</text>
      <text x={x(2.5)} y={y(2.7)} fill={F.hot}>+Q</text>
      <text x={x(3)} y={y(1.85)} fill={F.cold}>−Q</text>
      <Punkt x={x(v)} y={y(p)}/>
    </Pomiar>
  );
}
