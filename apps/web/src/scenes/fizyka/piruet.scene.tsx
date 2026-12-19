import { F, fmt, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { wirnik } from "./rozszerzenie/mechanika";

export default function Piruet() {
  const r = useLiczba("promien");
  const { I, omega, energia } = wirnik(r, 1, 2);
  const kat = omega * useLiczba("czas");
  return (
    <Pomiar opis={`Widok z góry. Obrót o ${fmt(kat * 180 / Math.PI, 1)}° przy promieniu ${fmt(r, 2)} m`} wzor="L = Iω = const"
      wynik={`ω = ${fmt(omega, 2)} rad/s`} lewy={`I = ${fmt(I, 2)} kg·m²`} prawy={`Eₖ = ${fmt(energia, 2)} J`}>
      {[.5, .75, 1].map(d => <circle key={d} cx={196} cy={210} r={127 * d}
        stroke={d === r ? F.cold : F.line} fill="none" strokeWidth={2} strokeDasharray="4 5"/>)}
      <path d="M196 210H323" stroke={F.muted} strokeWidth={2}/>
      <path d={`M196 210h104 A104 104 0 ${kat > Math.PI ? 1 : 0} 0 ${196 + 104 * Math.cos(kat)} ${210 - 104 * Math.sin(kat)}Z`}
        fill={F.accent} opacity={.15}/>
      <g transform={`translate(196 210) rotate(${-kat * 180 / Math.PI})`}>
        <path d={`M${-127 * r} 0H${127 * r}`} stroke={F.metal} strokeWidth={9}/>
        {[-1, 1].map(d => <circle key={d} cx={d * 127 * r} r={14} fill={d === 1 ? F.accent : F.cold}/>)}
        <circle r={9} fill={F.ink} stroke={F.text} strokeWidth={3}/>
      </g>
      <text x={431} y={135} fill={F.muted}>obrót</text>
      <text x={431} y={179} fontSize={32} fill={F.accent}>{fmt(kat * 180 / Math.PI, 1)}°</text>
      <text x={431} y={249} fill={F.muted}>promień</text>
      <text x={431} y={286}>{fmt(r, 2)} m</text>
    </Pomiar>
  );
}
