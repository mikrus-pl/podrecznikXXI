import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function Topnienie() {
  const [t, zmien] = useState(50);
  // Ciepło w kJ. Dla całego dopuszczalnego zakresu wystarcza na ogrzanie lodu do 0°C.
  const zWody = .8 * 4.2 * t;
  const ogrzanie = .2 * 2.1 * 10;
  const stopienie = .2 * 334;
  const reszta = zWody - ogrzanie - stopienie;
  return <>
    <Plansza wysokosc={183}>
      <text x={32} y={30} textAnchor="start">Od wody do 0 °C · {fmt(zWody)} kJ</text>
      <rect x={32} y={44} width={zWody * 2.3} height={28} rx={4} fill={F.hot}/>
      <rect x={32} y={89} width={ogrzanie * 2.3} height={28} fill={F.light}/>
      <rect x={32 + ogrzanie * 2.3} y={89} width={stopienie * 2.3} height={28} fill={F.cold}/>
      <path d={`M${32 + 2.3 * (ogrzanie + stopienie)} 38V126`} stroke={F.text} strokeDasharray="4 4"/>
      <text x={32} y={146} textAnchor="start" fill={F.light}>Ogrzanie lodu · 4,2 kJ</text>
      <text x={32} y={174} textAnchor="start" fill={F.cold}>Stopienie całej bryły · 66,8 kJ</text>
    </Plansza>
    <Suwak opis="Woda na początku" jednostka="°C" wartosc={t} zmien={zmien} min={5} max={60} krok={1} cyfry={0}/>
    <div className="figure-note">{reszta >= 0 ? <>Pozostaje {fmt(reszta, 2)} kJ na ogrzanie 1 kg wody.
      <strong> Końcowo {fmt(reszta / 4.2)} °C.</strong></> :
      <>Do całkowitego stopienia brakuje {fmt(-reszta, 2)} kJ. <strong>Końcowo 0 °C</strong> i {fmt(-reszta / 334 * 1000)} g lodu.</>}</div>
  </>;
}
