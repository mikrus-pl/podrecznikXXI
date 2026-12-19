import { F, fmt, Pomiar, Strzalka, useLiczba } from "./rozszerzenie/pomiar";
import { kondensator } from "./rozszerzenie/pola";

export default function Dielektryk() {
  const er = useLiczba("przenikalnosc");
  const { U, Q, energia } = kondensator(er, useLiczba("zrodlo") === 1);
  return (
    <Pomiar opis="Kondensator po całkowitym wypełnieniu szczeliny" wzor="E = CU²/2" wynik={`E = ${fmt(energia)} nJ`}
      lewy={`Q = ${fmt(Q)} nC`} prawy={`U = ${fmt(U)} V`}>
      <rect x={84} y={101} width={372} height={216} fill={F.violet} opacity={er === 1 ? 0 : .1 + .04 * er}/>
      {[-1, 1].map(d => <g key={d} transform={`translate(${270 + d * 197} 90)`}>
        <rect x={-11} width={22} height={240} rx={5} fill={d === -1 ? F.plus : F.minus}/>
        {Array.from({length: Q / 2}, (_, i) => <path key={i}
          d={`M${d * 33 - 6} ${120 + 214 * ((i + .5) / (Q / 2) - .5)}h12${d === -1 ? "m-6 -6v12" : ""}`}
          stroke={d === -1 ? F.plus : F.minus} strokeWidth={2}/>)}
      </g>)}
      {[130, 173, 254, 297].map(y =>
        <Strzalka key={y} x={270 - U * 13} y={y} dx={U * 26} dy={0} kolor={F.light}/>)}
      <text x={270} y={222}>C = {er} nF</text>
    </Pomiar>
  );
}
