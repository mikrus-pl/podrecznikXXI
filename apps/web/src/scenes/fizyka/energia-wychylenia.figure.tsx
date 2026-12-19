import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function EnergiaWychylenia() {
  const [x, zmien] = useState(5);
  const udzial = (x / 10) ** 2;
  const X = 270 + 20 * x;
  return <>
    <Plansza wysokosc={205}>
      <path d="M20 15V95H520M270 10V125" stroke={F.dim} strokeWidth={2} fill="none"/>
      <polyline points={Array.from({ length: 25 }, (_, i) =>
        `${20 + (X - 42) * i / 24},${66 + (i === 0 || i === 24 ? 0 : i % 2 ? -11 : 11)}`
      ).join(" ")} stroke={F.metal} strokeWidth={2} fill="none"/>
      <rect x={X - 22} y={40} width={44} height={54} rx={6} fill={F.text}/>
      {["−A", "0", "A"].map((l, i) => <text key={l} x={70 + 200 * i} y={119}>{l}</text>)}
      <rect x={55} y={139} width={430} height={20} fill={F.cold}/>
      <rect x={55} y={139} width={430 * udzial} height={20} fill={F.light}/>
      <text x={132} y={192} fill={F.light}>Eₚ · {fmt(udzial * 100, 0)}%</text>
      <text x={405} y={192} fill={F.cold}>Eₖ · {fmt((1 - udzial) * 100, 0)}%</text>
    </Plansza>
    <Suwak opis="Wychylenie" jednostka="cm" wartosc={x} zmien={zmien} min={-10} max={10} krok={1} cyfry={0}/>
    <div className="figure-note">Eₚ / E = ({x} / 10)² = <strong>{fmt(udzial, 2)}</strong>. Ustaw przeciwne wychylenie. Czy podział energii się zmieni?</div>
  </>;
}
