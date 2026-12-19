import { useState } from "react";
import { bokCyklu } from "./rozszerzenie/mechanika";
import { F, fmt, krzywa, Punkt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

const x = (v: number) => 55 + 218 * (v - 1);
const y = (v: number) => 216 - 37 * bokCyklu(v).cieplo;
export default function Cieplo() {
  const [v, ustaw] = useState(2.8);
  const { cieplo, pochodnaCiepla } = bokCyklu(v);
  const dy = -37 * pochodnaCiepla * .19;
  return <>
    <Plansza>
      <text x={44} y={27} textAnchor="start">Q / (p₀V₀)</text>
      <text x={498} y={27} textAnchor="end">maks. 4,5</text>
      <path d="M55 40V216H493 M382 50V216" fill="none" stroke={F.dim} strokeDasharray="5 4"/>
      {[1, 1.5, 2, 2.5, 3].map(i => <text x={x(i)} y={246} key={i}>{fmt(i)}</text>)}
      {[0, 2, 4].map(i => <text x={30} y={223 - i * 37} key={i}>{i}</text>)}
      <path d={krzywa(t => x(1 + 2 * t), t => y(1 + 2 * t))} stroke={F.cold} fill="none" strokeWidth={4}/>
      <path d={`M${x(v) - 41.42} ${y(v) - dy}l82.84 ${2 * dy}`} stroke={F.light} strokeWidth={4}/>
      <Punkt x={x(v)} y={y(v)}/>
    </Plansza>
    <Suwak opis="V / V₀" min={1} max={3} krok={.1} wartosc={v} zmien={ustaw} jednostka=""/>
    <div className="figure-note">Od stanu 2 · <strong>Q = {fmt(cieplo, 2)} p₀V₀</strong>.
      Nachylenie stycznej wynosi {fmt(pochodnaCiepla)}. {pochodnaCiepla < 0 ? "Gaz już oddaje ciepło." :
      pochodnaCiepla > 0 ? "Gaz pobiera ciepło." : "Tu kończy się pobieranie ciepła."}</div>
  </>;
}
