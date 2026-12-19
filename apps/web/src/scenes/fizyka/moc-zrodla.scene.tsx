import { F, fmt, krzywa, Pomiar, useLiczba, wykres } from "./rozszerzenie/pomiar";
import { zrodlo } from "./rozszerzenie/pola";

const { x, y, siatka, slad } = wykres(10, 20);
const moc = krzywa(t => x(10 * t), t => y(zrodlo(10 * t).moc));

export default function MocZrodla() {
  const R = useLiczba("opor");
  const { I, U, moc: P, straty } = zrodlo(R);
  return (
    <Pomiar opis="Moc odbiornika przy SEM 12 V i oporze wewnętrznym 2 Ω" wzor={`η = ${fmt(100 * P / (P + straty), 1)}%`}
      wynik={`P = ${fmt(P, 2)} W`} lewy={`I = ${fmt(I, 2)} A`} prawy={`U = ${fmt(U, 2)} V`}>
      {siatka("R [Ω]", "P [W]", [0, 2, 4, 6, 8, 10], [0, 5, 10, 15, 20])}
      <path d={`${moc}V314H76Z`} fill={F.accent} opacity={.08}/>
      <path d={moc} stroke={F.accent} strokeWidth={4} fill="none"/>
      <path d={`M${x(2)} 112V314`} stroke={F.light} strokeDasharray="6 6" strokeWidth={2}/>
      <text x={x(2) + 12} y={287} textAnchor="start" fill={F.light}>R = r</text>
      {slad(R, P)}
      <rect x={274} y={118} width={210} height={37} rx={6} fill={F.ink}/>
      <text x={379} y={143} fill={F.hot} fontSize={20}>straty · {fmt(straty, 2)} W</text>
    </Pomiar>
  );
}
