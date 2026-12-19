import { F, fmt, Pomiar, Strzalka, useLiczba } from "./rozszerzenie/pomiar";

export default function WahadloElektryczne() {
  const d = useLiczba("odstep");
  const pole = useLiczba("zrodlo") === 1 ? 80 / d : 20;
  const kat = Math.atan(pole / 20);
  const x = 270 + 81 * Math.sin(kat), y = 99 + 81 * Math.cos(kat);
  return (
    <Pomiar opis="Równowaga sił na dodatniej kulce" wzor="tg α = qE / mg" wynik={`α = ${fmt(kat * 180 / Math.PI)}°`}
      lewy={`E = ${fmt(pole)} kV/m`} prawy={`U = ${fmt(10 * d * pole, 0)} V`}>
      {[-1, 1].map(sign =>
        <g key={sign} transform={`translate(${270 + sign * d * 28} 85)`}>
          <rect x={-7} width={14} height={251} rx={5} fill={sign === -1 ? F.plus : F.minus}/>
          <text x={sign * 21} y={125}>{sign === -1 ? "+" : "−"}</text>
        </g>)}
      <path d="M248 95H292M270 99V300" stroke={F.dim} strokeWidth={2} strokeDasharray="5 4"/>
      <path d={`M270 99L${x} ${y}`} stroke={F.metal} strokeWidth={3}/>
      <path d={`M270 99v56A56 56 0 0 0 ${270 + 56 * Math.sin(kat)} ${99 + 56 * Math.cos(kat)}Z`}
        fill={F.accent} opacity={.26}/>
      <text x={253} y={155} fill={F.accent}>α</text>
      <Strzalka x={x} y={y} dx={0} dy={38} kolor={F.cold}/>
      <Strzalka x={x} y={y} dx={1.9 * pole} dy={0} kolor={F.light}/>
      <Strzalka x={x} y={y} dx={-1.9 * pole} dy={-38} kolor={F.mint}/>
      <circle cx={x} cy={y} r={10} fill={F.plus}/>
      <text x={x} y={y + 68} fill={F.cold}>mg</text>
      <text x={x + 1.55 * pole} y={y - 14} fill={F.light}>qE</text>
      <text x={233} y={110} fill={F.mint}>Fₙ</text>
    </Pomiar>
  );
}
