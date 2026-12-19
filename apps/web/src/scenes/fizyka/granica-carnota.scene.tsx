import { F, fmt, Pomiar, useLiczba } from "./rozszerzenie/pomiar";

export default function GranicaCarnota() {
  const Tg = useLiczba("grzejnik"), Tc = useLiczba("chlodnica");
  const Q = 1000 * Tc / Tg;
  const W = 1000 - Q;
  const split = 115 + .19 * Q;
  return (
    <Pomiar opis={`Podział 1000 J ciepła. Grzejnik ${Tg} K, chłodnica ${Tc} K`} wzor="η = 1 − T₂ / T₁" wynik={`η = ${fmt(W / 10)}%`}
      lewy={`oddaje ${fmt(Q, 0)} J`} prawy={`praca ${fmt(W, 0)} J`}>
      <path d={`M124 115H218C298 115 277 81 383 81V${split - 34}C277 ${split - 34} 298 ${split} 218 ${split}H124Z`}
        fill={F.cold} opacity={.66}/>
      <path d={`M124 ${split}H218C298 ${split} 277 ${split + 34} 383 ${split + 34}V339C277 339 298 305 218 305H124Z`}
        fill={F.light} opacity={.66}/>
      <path d="M124 115V305" stroke={F.hot} strokeWidth={13}/>
      <path d={`M383 81V${split - 34}`} stroke={F.cold} strokeWidth={13}/>
      <path d={`M383 ${split + 34}V339`} stroke={F.light} strokeWidth={13}/>
      <text x={63} y={201} fill={F.hot}>{Tg} K</text>
      <text x={63} y={232}>1000 J</text>
      <text x={458} y={29 + split / 2} fill={F.cold}>{Tc} K</text>
      <text x={458} y={194 + split / 2} fill={F.light}>praca</text>
    </Pomiar>
  );
}
