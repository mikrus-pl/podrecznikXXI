import { F, fmt, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { toczenie } from "./rozszerzenie/mechanika";

const bryly = [
  { nazwa: "Kula", k: .4, kolor: F.accent },
  { nazwa: "Walec", k: .5, kolor: F.cold },
  { nazwa: "Obręcz", k: 1, kolor: F.light },
];

export default function WyscigBryl() {
  const h = useLiczba("wysokosc"), etap = useLiczba("czas") / 100;
  return (
    <Pomiar opis={`Czas względem zjazdu kuli ${fmt(etap * 100, 0)}%. ${bryly.map(({ nazwa, k }) =>
        etap ** 2 * 1.4 >= 1 + k ? `${nazwa} na mecie ${fmt(toczenie(h, k).v, 2)} m/s` : nazwa).join(". ")}`} wzor="I = k · mR²" wynik={`h = ${fmt(h)} m`}
      lewy="start z miejsca" prawy="v na mecie">
      {bryly.map(({ nazwa, k, kolor }, i) => {
        const { v } = toczenie(h, k);
        const droga = Math.min(1, 1.4 / (1 + k) * etap ** 2);
        return <g key={k} transform={`translate(0 ${119 + i * 92})`}>
          <text x={20} textAnchor="start">{nazwa}</text>
          <text x={20} textAnchor="start" y={27} fontSize={19} fill={F.muted}>k = {fmt(k)}</text>
          <path d="M120 25H389 M359 -32V29" stroke={F.dim} strokeWidth={2} strokeDasharray="5 5"/>
          <path d={`M141 25h${218 * droga}`} stroke={kolor} strokeWidth={4}/>
          <g transform={`translate(${141 + 218 * droga} 0) rotate(${218 * droga / 25 * 180 / Math.PI})`}>
            <circle r={23} stroke={kolor} fill={kolor} fillOpacity={k === 1 ? 0 : .25} strokeWidth={4}/>
            {i === 0 && <ellipse rx={11} ry={23} stroke={kolor} strokeWidth={2} fill="none"/>}
            <path d="M0 0V-23" stroke={kolor} strokeWidth={3}/>
          </g>
          <text x={459} y={7} fill={kolor}>{droga === 1 ? `${fmt(v, 2)} m/s` : "–"}</text>
        </g>;
      })}
    </Pomiar>
  );
}
