import { useState } from "react";
import { F, fmt, Strzalka } from "./rozszerzenie/pomiar";
import { Plansza, Suwak, Wybor } from "./rozszerzenie/proba";

export default function Podpory() {
  const [d, ustaw] = useState(1);
  const [os, wybierz] = useState(0);
  const B = (200 * 2 + 600 * d) / 4;
  const A = 800 - B;
  const ramie = os ? 4 - d : d;
  return <>
    <Wybor opcje={["Oś w A", "Oś w B"]} wybor={os} zmien={wybierz}/>
    <Plansza wysokosc={242}>
      <rect x={56} y={112} width={428} height={14} rx={3} fill={F.metal}/>
      <path d="M70 126l-15 20h30ZM470 126l-15 20h30Z" fill={F.dim}/>
      <circle cx={os ? 470 : 70} cy={119} r={11} stroke={F.accent} strokeWidth={4} fill={F.ink}/>
      <rect x={40 + d * 100} y={68} width={60} height={44} rx={5} fill={F.light} fillOpacity={.5}/>
      <Strzalka x={70 + 100 * d} y={21} dx={0} dy={88} kolor={F.light}/>
      <Strzalka x={270} y={80} dx={0} dy={29} kolor={F.hot}/>
      <Strzalka x={70} y={127 + A * .115} dx={0} dy={-A * .115} kolor={F.cold}/>
      <Strzalka x={470} y={127 + B * .115} dx={0} dy={-B * .115} kolor={F.cold}/>
      <text x={80} y={234} fill={F.cold}>A · {fmt(A, 0)} N</text>
      <text x={460} y={234} fill={F.cold}>B · {fmt(B, 0)} N</text>
      <text x={270} y={169} fill={F.light}>skrzynia · 600 N</text>
      <text x={270} y={200} fill={F.hot}>belka · 200 N</text>
    </Plansza>
    <Suwak opis="Skrzynia od A" min={0} max={4} krok={.1} jednostka="m" wartosc={d} zmien={ustaw}/>
    <div className="figure-note">Momenty względem {os ? "B" : "A"} w N·m<br/>
      <strong>{os ? "R(A)" : "R(B)"} · 4 = 200 · 2 + 600 · {fmt(ramie)}</strong>
      <br/>Ramię reakcji w {os ? "B" : "A"} jest zerowe. Suma reakcji zawsze wynosi 800 N.</div>
  </>;
}
