import { F, Punkt, Strzalka } from "./pomiar";
import { pomiarRamki } from "./pola";

/** Prawy bok ramki i znaczniki czasu na wykresach mają tę samą współrzędną poziomą. */
export function Ramka({ x }: { x: number }) {
  const { bok, zwrot } = pomiarRamki(x);
  const X = 160 + 4.4 * x;
  return <>
    <rect x={160} y={70} width={220} height={129} fill={F.violet} opacity={.16}/>
    <g stroke={F.violet} opacity={.7} strokeWidth={2}>
      {Array.from({length: 15}, (_, i) => <path key={i} d={`M${175 + i % 5 * 44} ${85 + Math.floor(i / 5) * 42}l12 12m0 -12l-12 12`}/>)}
    </g>
    <rect x={160 + 4.4 * Math.max(0, x - 30)} y={98} width={4.4 * bok} height={88} fill={F.cold} opacity={.32}/>
    <g transform={`translate(${X - 132} 98)`}>
      <rect width={132} height={88} fill="none" stroke={F.copper} strokeWidth={6}/>
      <Strzalka x={27} y={-18} dx={78} dy={0} kolor={F.accent}/>
      {zwrot !== null && zwrot !== 0 && <Strzalka x={66 + 35 * zwrot} y={0} dx={-70 * zwrot} dy={0} kolor={F.light}/>}
    </g>
    <path d="M160 270H512M160 319H512M292 205V350M380 205V350" stroke={F.dim} strokeDasharray="5 4" fill="none"/>
    <text x={21} y={250} textAnchor="start" fill={F.cold}>|Φ|</text>
    <text x={21} y={325} textAnchor="start" fill={F.light}>I · ↺ (+)</text>
    <path d="M160 270L292 217H380L512 270" stroke={F.cold} strokeWidth={4} fill="none"/>
    <path d="M160 298H292M292 319H380M380 340H512" stroke={F.light} strokeWidth={4} fill="none"/>
    <path d={`M${X} 186V354`} stroke={F.text} strokeWidth={2} strokeDasharray="4 4"/>
    <Punkt x={X} y={270 - 53 * bok / 30} kolor={F.cold}/>
    {zwrot !== null && <Punkt x={X} y={319 - 21 * zwrot} kolor={F.light}/>}
  </>;
}
