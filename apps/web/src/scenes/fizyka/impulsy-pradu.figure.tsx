import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";
import { pomiarRamki } from "./rozszerzenie/pola";
import { Ramka } from "./rozszerzenie/ramka";

export default function Impulsy() {
  const [t, ustaw] = useState(.3);
  const x = Math.round(t * 100) / 2;
  const { czasPradu, mWb, zwrot } = pomiarRamki(x);
  return <>
    <Plansza wysokosc={415}>
      <text x={24} y={39} textAnchor="start" fill={F.cold}>|Φ| = {fmt(mWb)} mWb</text>
      <text x={516} y={39} textAnchor="end" fill={F.light}>
        {zwrot === null ? "granica pola" : `I = ${fmt(.2 * zwrot, 2)} A`}
      </text>
      <Ramka x={x}/>
      <text x={21} y={383} textAnchor="start">t [s]</text>
      {[0, .6, 1, 1.6].map(v => <text key={v} x={160 + 220 * v} y={383}>{fmt(v)}</text>)}
      <rect x={160} y={397} width={352} height={8} fill={F.line} rx={4}/>
      <rect x={160} y={397} width={352 * czasPradu / 1.2} height={8} fill={F.accent} rx={4}/>
    </Plansza>
    <Suwak opis="Czas" min={0} max={1.6} krok={.05} wartosc={t} zmien={ustaw} cyfry={2} jednostka="s"/>
    <div className="figure-note">Łączny czas przepływu · {fmt(czasPradu, 2)} s
      <br/><strong>Q = 16 mW × {fmt(czasPradu, 2)} s = {fmt(16 * czasPradu, 1)} mJ</strong></div>
  </>;
}
