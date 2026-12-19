import { useState } from "react";
import { F, fmt, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Suwak, Wybor } from "./rozszerzenie/proba";

export default function Mion() {
  const [uklad, wybierz] = useState(0);
  const [beta, zmien] = useState(.995);
  const gamma = 1 / Math.sqrt(1 - beta ** 2);
  const droga = uklad ? 10 / gamma : 10;
  const lot = droga / (.3 * beta);
  const zycie = uklad ? 2.2 : gamma * 2.2;
  return <>
    <Wybor wybor={uklad} zmien={wybierz} opcje={["Układ Ziemi", "Układ mionu"]}/>
    <Plansza wysokosc={235}>
      <text x={270} y={26}>Droga · {fmt(droga, 2)} km</text>
      <circle cx={47} cy={72} r={12} fill={F.light}/>
      <path d={`M${47 + droga * 44} 43v58`} stroke={F.cold} strokeWidth={8}/>
      <Strzalka x={uklad ? 41 + droga * 44 : 64} y={72} dx={uklad ? -29 : 58} dy={0} kolor={uklad ? F.cold : F.light}/>
      <text x={46} y={139} textAnchor="start" fill={F.cold}>Czas lotu · {fmt(lot, 2)} μs</text>
      <rect x={46} y={150} width={lot * 11} height={14} fill={F.cold} rx={4}/>
      <text x={46} y={203} textAnchor="start" fill={F.light}>Średni czas życia · {fmt(zycie, 2)} μs</text>
      <rect x={46} y={214} width={zycie * 11} height={14} fill={F.light} rx={4}/>
    </Plansza>
    <Suwak opis="Szybkość" min={.9} max={.995} krok={.005} wartosc={beta} zmien={zmien} cyfry={3} jednostka="c"/>
    <div className="figure-note">Lot trwa <strong>{fmt(lot / zycie, 2)} średnich czasów życia</strong> w obu opisach.
      <br/>Przy locie bez strat energii do powierzchni dotrze około {fmt(100 * Math.exp(-lot / zycie), 2)}% mionów.</div>
  </>;
}
