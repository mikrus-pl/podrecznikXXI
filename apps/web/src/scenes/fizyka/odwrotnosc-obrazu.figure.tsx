import { useState } from "react";
import { F, fmt, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Suwak } from "./rozszerzenie/proba";

export default function Obraz() {
  const [x, zmien] = useState(30);
  const f = 20;
  const odwrotnosc = 1 / f - 1 / x;
  const y = x === f ? null : 1 / odwrotnosc;
  const widoczny = y !== null && Math.abs(y) <= 77 && Math.abs(y / x) <= 5;
  const skala = 3.15;
  const h = 4 * skala;
  return <>
    <Plansza wysokosc={234}>
      <path d="M10 116H530" stroke={F.dim}/>
      <path d="M270 16V198m-9 -9l9 9 9 -9 M261 25l9 -9 9 9" stroke={F.violet} strokeWidth={4} fill="none"/>
      {[-1, 1].map(z => <g key={z}>
        <circle cx={270 + z * skala * f} cy={116} r={4} fill={F.muted}/>
        <text x={270 + z * skala * f} y={148} fill={F.muted}>F</text>
      </g>)}
      <g transform="translate(270 116)" fill="none" strokeWidth={2}>
        <path d={`M${-x * skala} ${-h}H0L260 ${-h + 260 * 4 / f}`} stroke={F.light}/>
        <path d={`M${-x * skala} ${-h}L260 ${260 * 4 / x}`} stroke={F.cold}/>
        {x < f && <>
          <path d={`M0 ${-h}L-260 ${-h - 260 * 4 / f}`} stroke={F.light} strokeDasharray="4 4"/>
          <path d={`M0 0L-260 ${-260 * 4 / x}`} stroke={F.cold} strokeDasharray="4 4"/>
        </>}
      </g>
      <Strzalka x={270 - skala * x} y={116} dx={0} dy={-h} kolor={F.text}/>
      {widoczny && <Strzalka x={270 + skala * y} y={116} dx={0} dy={h * y / x} kolor={F.accent}/>}
      <text x={12} y={27} textAnchor="start">x = {x} cm</text>
      <text x={527} y={27} textAnchor="end" fill={F.accent}>{y === null ? "równolegle" : `y = ${fmt(y)} cm`}</text>
      <text x={270} y={227} fill={F.muted}>{y === null ? "brak obrazu w skończonej odległości" :
        `obraz ${y < 0 ? "pozorny" : "rzeczywisty"}${widoczny ? "" : " poza kadrem"}`}</text>
    </Plansza>
    <Suwak opis="Przedmiot" jednostka="cm" wartosc={x} zmien={zmien} min={10} max={60} krok={1} cyfry={0}/>
    <div className="figure-note">1/y = 1/20 − 1/{x} ≈ <strong>{fmt(odwrotnosc, 4)} cm⁻¹</strong>.
      <br/>Przejdź przez 20 cm. Kiedy trzeba przedłużyć promienie wstecz?</div>
  </>;
}
