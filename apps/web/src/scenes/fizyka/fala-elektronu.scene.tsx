import { F, fmt, krzywa, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { falaElektronu } from "./rozszerzenie/kwanty";

const x = (t: number) => 40 + 460 * t;
const fala = (dlugosc: number, y: number) =>
  krzywa(x, t => y - 37 * Math.sin(2 * Math.PI * t * 600 / dlugosc), 320);

export default function FalaElektronu() {
  const U = useLiczba("napiecie");
  const lambda = falaElektronu(U);
  const koniec = x(lambda / 600);
  return (
    <Pomiar opis="Porównanie fazy fal elektronów po przyspieszeniu w próżni" wzor="λ = h / p"
      wynik={`λ = ${fmt(lambda)} pm`} lewy="wzorzec 100 V" prawy={`Eₖ = ${U} eV`}>
      <path d="M40 129H500 M40 251H500" stroke={F.dim} strokeDasharray="5 5"/>
      <path d={fala(falaElektronu(100), 129)} stroke={F.cold} fill="none" strokeWidth={4}/>
      <path d={fala(lambda, 251)} stroke={F.light} fill="none" strokeWidth={4}/>
      <rect x={40} y={199} width={koniec - 40} height={101} fill={F.light} opacity={.10}/>
      <path d={`M40 194v106M${koniec} 194v106M40 199H${koniec}`} stroke={F.light} strokeWidth={2}/>
      <text x={(40 + koniec) / 2} y={191} fill={F.light}>λ</text>
      <path d="M40 315H500" stroke={F.metal} strokeWidth={2}/>
      {[0, 150, 300, 450, 600].map(v => <g key={v} transform={`translate(${x(v / 600)} 315)`}>
        <path d="M0 -6V6" stroke={F.metal} strokeWidth={2}/>
        <text y={33} fontSize={19}>{v}{v === 600 && " pm"}</text>
      </g>)}
    </Pomiar>
  );
}
