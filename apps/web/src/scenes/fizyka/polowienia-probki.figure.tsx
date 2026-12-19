import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function Polowienia() {
  const [n, ustaw] = useState(2);
  const procent = 100 * 2 ** -n;
  return <>
    <Plansza wysokosc={221}>
      {[0, 1, 2, 3, n].map((v, i) => <g key={i} transform={`translate(0 ${26 + 42 * i})`}>
        <text x={65} y={6} textAnchor="end">{i === 4 ? "Ty" : v}</text>
        <rect x={88} y={-10} width={310} height={20} rx={4} fill={F.line}/>
        <rect x={88} y={-10} width={310 * 2 ** -v} height={20} rx={4} fill={i === 4 ? F.accent : F.cold}/>
        <text x={519} y={7} textAnchor="end">{fmt(100 * 2 ** -v, 1)}%</text>
      </g>)}
      <path d="M143.8 8V215" stroke={F.light} strokeWidth={3} strokeDasharray="5 4"/>
    </Plansza>
    <Suwak opis="Liczba okresów" jednostka="" min={0} max={4} krok={.01} cyfry={2} wartosc={n} zmien={ustaw}/>
    <div className="figure-note">Żółta kreska to 18%. <strong>{Math.abs(procent - 18) < .1 ? "Trafiona wartość." : procent > 18 ? "Zostało za dużo jąder. Dodaj czasu." : "Zostało za mało jąder. Cofnij czas."}</strong>
      <br/>N / N₀ = ½ⁿ ≈ {fmt(procent / 100, 3)}</div>
  </>;
}
