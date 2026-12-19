import { useState } from "react";
import { F, fmt, krzywa, Punkt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

const x = (t: number) => 116 + t * 388;
const u = (t: number) => Math.sin(2 * Math.PI * t);
const y = (t: number) => 66 - 50 * u(t);
const p = (t: number) => 232 - 94 * u(t) ** 2;
export default function Moc() {
  const [ms, zmien] = useState(2.5);
  const t = ms / 20;
  return <>
    <Plansza wysokosc={270}>
      <path d="M116 66H504 M116 232H504" stroke={F.dim}/>
      <text x={51} y={73} fill={F.cold}>u [V]</text>
      <text x={51} y={192} fill={F.accent}>P [W]</text>
      <path d={krzywa(x, y)} stroke={F.cold} strokeWidth={3} fill="none"/>
      <path d={krzywa(x, p) + "Z"} stroke={F.accent} strokeWidth={3} fill={F.accent} fillOpacity={.12}/>
      <path d="M116 185H504" stroke={F.light} strokeWidth={2} strokeDasharray="6 4"/>
      <path d={`M${x(t)} 14V232`} stroke={F.text} strokeDasharray="4 4"/>
      <Punkt x={x(t)} y={y(t)} kolor={F.cold}/><Punkt x={x(t)} y={p(t)}/>
      {[0, 5, 10, 15, 20].map(n => <text key={n} x={x(n / 20)} y={262}>{n}</text>)}
    </Plansza>
    <Suwak opis="Czas" jednostka="ms" min={0} max={20} krok={.5} wartosc={ms} zmien={zmien}/>
    <div className="figure-note">u = {fmt(Math.round(325 * u(t)) || 0, 0)} V · <strong>P = {fmt((325 * u(t)) ** 2 / 50, 0)} W</strong>
      <br/>Żółta linia to średnia moc 1056 W. Porównaj chwile odległe o 10 ms.</div>
  </>;
}
