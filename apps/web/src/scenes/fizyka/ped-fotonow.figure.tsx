import { useState } from "react";
import { F, fmt, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function Fotony() {
  const [kat, zmien] = useState(120);
  const a = kat * Math.PI / 180;
  const x = Math.cos(a), y = -Math.sin(a);
  const suma = Math.hypot(x + 1, y);
  return <>
    <Plansza wysokosc={226}>
      <text x={86} y={32} fill={F.cold}>p₁</text>
      <text x={265} y={32} fill={F.light}>p₂</text>
      <text x={442} y={32} fill={F.accent}>suma</text>
      <path d={`M282 185l${118 * x} ${118 * y}h-118`} stroke={F.muted} strokeDasharray="6 4" fill="none"/>
      <Strzalka x={164} y={185} dx={118} dy={0} kolor={F.cold}/>
      <Strzalka x={164} y={185} dx={118 * x} dy={118 * y} kolor={F.light}/>
      <Strzalka x={164} y={185} dx={118 * (1 + x)} dy={118 * y} kolor={F.accent}/>
      <circle cx={164} cy={185} r={6} fill={F.text}/>
    </Plansza>
    <Suwak opis="Kąt między pędami" min={0} max={180} krok={5} wartosc={kat} zmien={zmien} cyfry={0} jednostka="°"/>
    <div className="figure-note">Próba dla dwóch jednakowych energii. <strong>|p₁ + p₂| = {fmt(suma, 2)} p</strong>.
      <br/>{kat === 180 ? "Pęd jest zachowany." : "Taki układ nie może powstać z pary o zerowym pędzie. Znajdź dopuszczalny kąt."}</div>
  </>;
}
