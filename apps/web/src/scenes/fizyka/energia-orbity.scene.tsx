import { F, fmt, krzywa, Pomiar, Punkt, useLiczba, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka } = wykres(5, .5, 1, -1);
const energie = [
  { k: .5, kolor: F.cold, nazwa: "Eₖ" },
  { k: -.5, kolor: F.accent, nazwa: "E" },
  { k: -1, kolor: F.light, nazwa: "Eₚ" },
];

export default function EnergiaOrbity() {
  const r = useLiczba("promien");
  return (
    <Pomiar opis="Energie satelity na orbitach kołowych w jednostkach GMm/R" wzor="E = −GMm/(2r)"
      wynik={`E = −${fmt(.5 / r, 3)} E₀`} lewy={`Eₖ = ${fmt(.5 / r, 3)} E₀`} prawy={`Eₚ = −${fmt(1 / r, 3)} E₀`}>
      {siatka("r / R", "energia / E₀", [1, 2, 3, 4, 5], [-1, -.5, 0, .5])}
      <path d={`M76 ${y(0)}H492 M${x(r)} 112V314`} stroke={F.muted} strokeDasharray="6 5"/>
      {energie.map(({ k, kolor, nazwa }) => <g key={k}>
        <path d={krzywa(t => x(1 + 4 * t), t => y(k / (1 + 4 * t)))} stroke={kolor} strokeWidth={4} fill="none"/>
        <Punkt x={x(r)} y={y(k / r)} kolor={kolor}/>
        <text x={517} y={y(k / 5) + (k === -1 ? 21 : 4)} fill={kolor}>{nazwa}</text>
      </g>)}
    </Pomiar>
  );
}
