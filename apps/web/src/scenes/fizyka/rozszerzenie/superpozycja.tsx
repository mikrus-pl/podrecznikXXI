import { useState } from "react";
import { F, fmt, Strzalka } from "./pomiar";
import { Plansza, Suwak, Wybor } from "./proba";

export function Superpozycja({ przewody }: { przewody: boolean }) {
  const [x, zmien] = useState(przewody ? 6 : 30);
  const [przeciwnie, wybierz] = useState(0);
  const d = przewody ? 12 : 60;
  const wZrodle = x === 0 || x === d;
  // Położenia w cm, indukcja w μT, natężenie pola elektrycznego w kN/C (k ≈ 9 · 10⁹).
  const wklad = (r: number, z: number) => przewody ? 20 * z / r : 90000 * z * Math.sign(r) / r ** 2;
  const a = wZrodle ? 0 : wklad(x, 4);
  const b = wZrodle ? 0 : wklad(x - d, przewody ? (przeciwnie ? -8 : 8) : -1);
  const skala = 72 / Math.max(Math.abs(a), Math.abs(b), Math.abs(a + b), 1e-8);
  const X = (r: number) => 188 + 154 * r / d;
  const nazwa = przewody ? "B" : "E";
  const jednostka = przewody ? "μT" : "kN/C";
  const etykiety = przewody ? ["4 A ⊙", przeciwnie ? "8 A ⊗" : "8 A ⊙"] : ["+4 μC", "−1 μC"];
  return <>
    {przewody && <Wybor opcje={["Prądy zgodne", "Prądy przeciwne"]} wybor={przeciwnie} zmien={wybierz}/>}
    <Plansza wysokosc={264}>
      <path d="M25 68H515" stroke={F.dim} strokeWidth={2}/>
      {etykiety.map((etykieta, i) => <g key={etykieta}>
        <text x={X(i * d)} y={31} fill={i ? F.cold : F.hot}>{etykieta}</text>
        <circle cx={X(i * d)} cy={68} r={10} fill={i ? F.cold : F.hot}/>
      </g>)}
      <path d={`M${X(x)} 47v42`} stroke={F.accent} strokeWidth={4}/>
      {!wZrodle && [a, b, a + b].map((v, i) => {
        const kolor = [F.hot, F.cold, F.accent][i]!;
        const xx = 97 + i * 173;
        return <g key={i}>
          <circle cx={xx} cy={164} r={4} fill={kolor}/>
          <Strzalka x={xx} y={164} dx={przewody ? 0 : v * skala} dy={przewody ? -v * skala : 0} kolor={kolor}/>
          <text x={xx} y={258} fill={kolor}>{nazwa}{["₁", "₂", ""][i]} = {fmt(v, 1)}</text>
        </g>;
      })}
      {wZrodle && <text x={270} y={166}>Punkt pokrywa się ze źródłem</text>}
    </Plansza>
    <Suwak opis="Położenie od lewej" min={-d} max={2 * d} krok={przewody ? 1 : 5} jednostka="cm" cyfry={0} wartosc={x} zmien={zmien}/>
    <div className="figure-note">{wZrodle ? "Model punktowy nie określa tu pola. Przesuń znacznik poza źródło." :
      <>Wartości w {jednostka}. Zwrot dodatni {przewody ? "w górę" : "w prawo"}.{" "}
      <strong>{Math.abs(a + b) < 1e-8 ? "Pola się znoszą." : a * b > 0 ? "Moduły się dodają." : "Moduły się odejmują."}</strong></>}</div>
  </>;
}
