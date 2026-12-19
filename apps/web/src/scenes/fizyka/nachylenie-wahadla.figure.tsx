import { useState } from "react";
import { F, fmt, Punkt, krzywa } from "./rozszerzenie/pomiar";
import { Plansza, Wybor } from "./rozszerzenie/proba";

const pomiary = [25.38, 31.08, 35.9, 40.12];
const x = (l: number) => 58 + 430 * l;

export default function Nachylenie() {
  const [kwadrat, ustaw] = useState(0);
  const [zakres, zmien] = useState(0);
  const a = 4.025;
  const l1 = zakres ? .4 : 0;
  const wartosc = (l: number) => kwadrat ? a * l : Math.sqrt(a * l);
  const y = (v: number) => 217 - (kwadrat ? 40 : 80) * v;
  const nachylenie = (wartosc(1) - wartosc(l1)) / (1 - l1);
  return <>
    <Wybor opcje={["Okres T", "Kwadrat T²"]} wybor={kwadrat} zmien={ustaw}/>
    <Plansza>
      <text x={58} y={27} textAnchor="start">{kwadrat ? "T² [s²]" : "T [s]"}</text>
      <text x={488} y={27} textAnchor="end" fill={F.muted}>l [m] →</text>
      {[0, 1, 2].map(i => <g key={i} transform={`translate(0 ${217 - i * 80})`}>
        <text x={35} y={7}>{kwadrat ? 2 * i : i}</text>
        <path d="M58 0H488" stroke={F.line}/>
      </g>)}
      <path d="M58 42V217H488" stroke={F.dim} fill="none" strokeWidth={2}/>
      <path d={`M${x(l1)} ${y(wartosc(l1))}H488V${y(wartosc(1))}Z`} stroke={F.light} strokeDasharray="6 5" fill={F.light} fillOpacity={.08} strokeWidth={2}/>
      <path d={krzywa(x, l => y(wartosc(l)))} fill="none" stroke={F.cold} strokeWidth={3}/>
      <text x={58} y={247}>0</text>
      {pomiary.map((czas, i) => {
        const l = (i + 2) / 5;
        return <g key={czas}>
          <Punkt x={x(l)} y={y((czas / 20) ** (kwadrat ? 2 : 1))}/>
          <text x={x(l)} y={247}>{fmt(l)}</text>
        </g>;
      })}
    </Plansza>
    <Wybor opcje={["Od 0 do 1 m", "Od 0,4 do 1 m"]} wybor={zakres} zmien={zmien}/>
    <div className="figure-note">Nachylenie siecznej modelu <strong>{fmt(nachylenie, 3)} {kwadrat ? "s²/m" : "s/m"}</strong>.
      {kwadrat ? ` Dla obu odcinków g ≈ ${fmt(4 * Math.PI ** 2 / a, 2)} m/s².` :
        " Zmień odcinek. Czy tę samą liczbę odczytasz z całej krzywej?"}</div>
  </>;
}
