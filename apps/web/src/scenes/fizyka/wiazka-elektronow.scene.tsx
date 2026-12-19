import { F, fmt, krzywa, Pomiar, Punkt, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { wiazka } from "./rozszerzenie/pola";

export default function WiazkaElektronow() {
  const U = useLiczba("napiecie"), v = useLiczba("predkosc");
  const { x, y, czas, uderza } = wiazka(U, v * 1e6);
  const plus = U > 0;
  return (
    <Pomiar opis="Paraboliczny tor elektronu między poziomymi okładkami" wzor="y = eUt²/(2md)"
      wynik={`y = ${fmt(y * 1000, 2)} mm`} lewy={`t = ${fmt(czas * 1e9, 2)} ns`}
      prawy={uderza ? "trafienie w płytę" : "wylot z pola"}>
      {[-1, 1].map(d => <g key={d} transform={`translate(70 ${209 + 116 * d})`}>
        <rect width={400} y={-16} height={32} rx={7} fill={U === 0 ? F.metal : d * U < 0 ? F.plus : F.minus}/>
        {U !== 0 && Array.from({length: 10}, (_, i) =>
          <text key={i} fill={F.ink} fontWeight={700} x={20 + i * 40} y={8}>{d * U < 0 ? "+" : "−"}</text>)}
      </g>)}
      {U !== 0 && [104, 171, 238, 305, 372, 439].map(a =>
        <g key={a} opacity={.56}><Strzalka x={a} y={plus ? 125 : 293} dx={0} dy={plus ? 168 : -168} kolor={F.light}/></g>)}
      <path d="M20 209H509" stroke={F.muted} strokeWidth={2} strokeDasharray="5 5"/>
      <text x={36} y={191} fill={F.minus}>e⁻</text>
      <Strzalka x={14} y={209} dx={53} dy={0} kolor={F.minus}/>
      <path d={krzywa(t => 70 + x * 1e4 * t, t => 209 - y * 1e4 * t ** 2, 48)} stroke={F.accent} strokeWidth={5} fill="none"/>
      <Punkt x={70 + 1e4 * x} y={209 - 1e4 * y}/>
    </Pomiar>
  );
}
