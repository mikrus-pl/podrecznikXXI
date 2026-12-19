import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Wybor } from "./rozszerzenie/proba";
import { emisja, falaElektronu } from "./rozszerzenie/kwanty";

export default function Fotoemisja() {
  const [wariant, zmien] = useState(0);
  const { energia } = emisja(3, wariant + 1);
  const kin = energia - 4.55;
  return <>
    <Wybor opcje={["Przejście 3 → 1", "Przejście 3 → 2"]} wybor={wariant} zmien={zmien}/>
    <Plansza wysokosc={196}>
      <text x={36} y={30} textAnchor="start">Foton · {fmt(energia, 2)} eV</text>
      <rect x={36} y={47} width={37 * energia} height={28} rx={5} fill={F.light}/>
      <path d="M204.35 40V145" stroke={F.text} strokeDasharray="4 4" strokeWidth={2}/>
      <rect x={36} y={95} width={37 * 4.55} height={28} fill={F.violet} rx={5}/>
      {kin > 0 && <rect x={204.35} y={95} width={37 * kin} height={28} fill={F.accent} rx={5}/>}
      <text x={120} y={162} fill={F.violet}>W = 4,55 eV</text>
      <text x={355} y={162} fill={F.accent}>{kin > 0 ? `Eₖ ≤ ${fmt(kin, 2)} eV` : "brak emisji"}</text>
    </Plansza>
    <div className="figure-note">{kin > 0 ? <>Po odjęciu pracy wyjścia · <strong>λₘᵢₙ ≈ {fmt(falaElektronu(kin) / 1000, 3)} nm</strong>.
      <br/>Zmień przejście w atomie. Czy nadal da się wyznaczyć pęd fotoelektronu?</> :
      <>Do progu brakuje {fmt(-kin, 2)} eV. W modelu jednofotonowym nie ma fotoelektronu, dla którego można wyliczyć długość fali.</>}</div>
  </>;
}
