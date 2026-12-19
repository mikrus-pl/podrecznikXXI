import { useState } from "react";
import { F, fmt } from "./rozszerzenie/pomiar";
import { Plansza, Wybor } from "./rozszerzenie/proba";
import { kondensator } from "./rozszerzenie/pola";

export default function Bilans() {
  const [podlaczony, ustaw] = useState(0);
  const [szklo, wsun] = useState(1);
  const { Q, U, energia } = kondensator(szklo ? 4 : 1, !!podlaczony, 5, 20);
  const mJ = energia / 1000;
  return <>
    <Wybor wybor={podlaczony} zmien={ustaw} opcje={["Odłączam źródło", "Zostawiam źródło"]}/>
    <Plansza wysokosc={211}>
      <text x={270} y={32} fill={F.accent}>{podlaczony ? "U = 20 V    ·    E = CU²/2" : "Q = 100 μC    ·    E = Q²/(2C)"}</text>
      {[
        { nazwa: "C", jednostka: "μF", v: szklo ? 20 : 5, v0: 5 },
        { nazwa: "Q", jednostka: "μC", v: Q, v0: 100 },
        { nazwa: "U", jednostka: "V", v: U, v0: 20 },
        { nazwa: "E", jednostka: "mJ", v: mJ, v0: 1 },
      ].map(({ nazwa, jednostka, v, v0 }, i) => (
        <g key={nazwa} transform={`translate(0 ${71 + 40 * i})`}>
          <text x={30} y={7}>{nazwa}</text>
          <rect x={59} y={-8} width={300} height={16} rx={5} fill={F.line}/>
          <rect x={59} y={-8} width={75 * v / v0} height={16} rx={4} fill={v === v0 ? F.light : F.cold}/>
          <path d="M134 -15V15" stroke={F.text} strokeDasharray="3 2" strokeWidth={2}/>
          <text x={510} y={7} textAnchor="end">{fmt(v, v < 1 ? 2 : 0)} {jednostka}</text>
        </g>
      ))}
    </Plansza>
    <Wybor wybor={szklo} zmien={wsun} opcje={["Powietrze", "Szkło · εᵣ = 4"]}/>
    <div className="figure-note">Kreski oznaczają stan początkowy. <strong>ΔE = {mJ > 1 ? "+" : ""}{fmt(mJ - 1, 2)} mJ.</strong>{" "}
      {!szklo ? "Wsuń szkło i obserwuj, która wielkość pozostaje stała." :
        podlaczony ? "Źródło dostarczyło 300 μC na dodatnią okładkę." : "Pole przyciąga płytkę, a energia kondensatora maleje."}</div>
  </>;
}
