import { useState } from "react";
import { F, fmt, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function Petla() {
  const [H, zmien] = useState(1.35);
  const R = .5;
  // Przybliżenie r << R. Warunek kontaktu sprawdzamy przed rysowaniem siły.
  const nacisk = (H - 2 * R) / (.7 * R) - 1;
  const kontakt = nacisk >= -1e-10;
  return <>
    <Plansza wysokosc={250}>
      <path d="M26 220H506M203 220a90 90 0 1 1 1 0" stroke={F.metal} strokeWidth={3} fill="none"/>
      <circle cx={204} cy={130} r={4} fill={F.muted}/>
      <path d="M114 130H204" stroke={F.dim} strokeDasharray="5 4"/>
      <text x={152} y={119}>R</text>
      {kontakt ? <>
        <circle cx={204} cy={51} r={10} fill={F.text}/>
        <Strzalka x={198} y={55} dx={0} dy={55} kolor={F.light}/>
        <Strzalka x={210} y={55} dx={0} dy={55 * nacisk} kolor={F.cold}/>
      </> : <text x={204} y={167} fill={F.hot}>brak kontaktu</text>}
      <path d="M414 220V5" stroke={F.dim}/>
      <rect x={405} y={220 - 125 * H} width={18} height={125 * H} fill={F.accent} opacity={.7}/>
      <path d="M327 95H490 M327 51.25H490" stroke={F.text} strokeDasharray="5 4"/>
      <text x={360} y={85}>2R</text><text x={360} y={40}>2,7R</text>
      <text x={414} y={244}>H</text>
      <text x={155} y={245} fill={F.light}>mg</text>
      <text x={247} y={245} fill={F.cold}>N</text>
    </Plansza>
    <Suwak opis="Wysokość H" jednostka="m" wartosc={H} zmien={zmien} min={1} max={1.7} krok={.01} cyfry={2}/>
    <div className="figure-note">{kontakt ? <>N / mg = v² / (gR) − 1 = <strong>{fmt(Math.max(0, nacisk), 2)}</strong>.
      {Math.abs(nacisk) < 1e-10 ? " Sam ciężar wystarcza do zakrzywienia toru." : " Obniż start do chwili zaniku nacisku."}</> :
      "Tor musiałby przyciągać kulę. W tym modelu kula odrywa się przed szczytem."}</div>
  </>;
}
