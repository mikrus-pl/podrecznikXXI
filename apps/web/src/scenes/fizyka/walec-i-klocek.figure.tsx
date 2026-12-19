import { F, FONT } from "./svg-wspolne";
import { Strzalka } from "./rozszerzenie/pomiar";

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Siły na klocku i moment naciągu</text>

      <g transform="translate(59 132) rotate(30)">
        <path d="M0 0H430" stroke={F.metal} strokeWidth={5}/>
        <circle cx={44} cy={-62} r={36} fill={F.panel} stroke={F.metal} strokeWidth={4}/>
        <circle cx={44} cy={-62} r={5} fill={F.text}/>
        <path d="M44 -62V-26H232" fill="none" stroke={F.text} strokeWidth={2}/>
        <rect x={232} y={-52} width={72} height={52} fill={F.violet} rx={3}/>
        <Strzalka x={268} y={-26} dx={-108} dy={0} kolor={F.accent}/>
        <Strzalka x={268} y={-26} dx={0} dy={-116} kolor={F.cold}/>
        <Strzalka x={251} y={-3} dx={-70} dy={0} kolor={F.light}/>
        <g transform="translate(268 -26) rotate(-30)">
          <Strzalka x={0} y={0} dx={0} dy={126} kolor={F.plus}/>
          <text x={31} y={123} fill={F.plus}>mg</text>
          <text x={-97} y={-69} fill={F.accent}>Fₙ</text>
          <text x={-104} y={-8} fill={F.light}>T</text>
          <text x={79} y={-104} fill={F.cold}>N</text>
        </g>
      </g>
      <text x={351} y={91} fill={F.muted}>kierunki sił bez skali</text>
      <text x={142} y={397} fill={F.cold}>N • reakcja równi</text>
      <text x={402} y={397} fill={F.light}>T • tarcie kinetyczne</text>
    </svg>
  );
}
