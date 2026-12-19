import { useState } from "react";
import { Plansza, Suwak } from "./rozszerzenie/proba";
import { F, fmt, krzywa, Punkt, Strzalka } from "./rozszerzenie/pomiar";

const spadanie = Math.sqrt(2 * 1.25 / 9.81);
export default function Zasiegi() {
  const [procent, ustaw] = useState(65);
  const [predkosc, zmien] = useState(2);
  const ulamek = procent / 100;
  const czas = ulamek * spadanie;
  const x = (v: number) => 100 + 156 * spadanie * v;
  const y = (t: number) => 89 + 195 * t ** 2;
  return <>
    <Plansza wysokosc={378}>
      <text x={270} y={36} fontWeight={600}>Wspólny czas · {fmt(czas, 3)} s</text>
      <path d="M26 100H100V284H514" fill="none" stroke={F.metal} strokeWidth={4}/>
      <path d={`M100 ${y(ulamek)}H514`} stroke={F.text} strokeDasharray="6 5"/>
      {[4, predkosc].map((v, i) => {
        const kolor = i === 0 ? F.cold : F.light;
        return <g key={i}>
          <path d={krzywa(t => x(v * t), y)} stroke={kolor} strokeWidth={3} fill="none" strokeDasharray={i ? "6 4" : undefined}/>
          <Strzalka x={100} y={89} dx={v * 44} dy={0} kolor={kolor}/>
          <Punkt x={x(v * ulamek)} y={y(ulamek)} kolor={kolor}/>
          <text x={135 + 270 * i} y={327} fill={kolor}>{i === 0 ? "I" : v === 2 ? "II" : "Próba"} · {fmt(v)} m/s</text>
          <text x={135 + 270 * i} y={359} fill={kolor}>Z ≈ {fmt(v * spadanie, 2)} m</text>
        </g>;
      })}
      <text x={44} y={204}>1,25 m</text>
    </Plansza>
    <Suwak opis="Część lotu" min={0} max={100} krok={1} wartosc={procent} zmien={ustaw} cyfry={0} jednostka="%"/>
    <Suwak opis="Druga prędkość" min={.5} max={5} krok={.1} wartosc={predkosc} zmien={zmien} jednostka="m/s"/>
    <div className="figure-note">Od krawędzi · {fmt(4 * czas, 2)} m i {fmt(predkosc * czas, 2)} m.
      Wysokość obu kul · <strong>{fmt(1.25 * (1 - ulamek ** 2), 2)} m</strong>.
      <br/>{predkosc === 2 ? "To dane z arkusza. Sprawdź też swój wynik z pierwszego etapu." :
        `Zasięg wynosi ${fmt(predkosc / 4 * 100)}% zasięgu I. Wróć do 2 m/s dla wariantu II.`}</div>
  </>;
}
