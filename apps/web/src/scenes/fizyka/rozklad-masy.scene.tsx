import { F, fmt, Pomiar, useLiczba } from "./rozszerzenie/pomiar";
import { wirnik } from "./rozszerzenie/mechanika";

export default function RozkladMasy() {
  const r = useLiczba("promien"), m = useLiczba("masa");
  const { I } = wirnik(r, m, 0);
  const x = 188 * r;
  const a = 2 / I;
  return (
    <Pomiar opis="Dwie masy na pręcie pod działaniem momentu 2 N·m" wzor="I = 2mr²" wynik={`I = ${fmt(I, 2)} kg·m²`}
      lewy="M = 2 N·m" prawy={`ε = ${fmt(a, 2)} rad/s²`}>
      {[47, 94, 141, 188].map(d => <ellipse key={d} cx={270} cy={209} rx={d} ry={d * .61}
        fill="none" stroke={F.line} strokeWidth={2}/>)}
      <ellipse cx={270} cy={209} rx={x} ry={x * .61} stroke={F.accent} strokeWidth={2}
        fill={F.accent} fillOpacity={.05} strokeDasharray="6 6"/>
      <path d="M52 209H488" stroke={F.metal} strokeWidth={9} strokeLinecap="round"/>
      <path d="M270 209V96" stroke={F.metal} strokeWidth={6}/>
      <path d="M240 116a36 15 0 1 1 20 6" fill="none" stroke={F.cold} strokeWidth={4}/>
      <path d="M267 113l-18 6 14 11" fill={F.cold}/>
      <circle cx={270} cy={209} r={12} stroke={F.metal} fill={F.ink} strokeWidth={4}/>
      {[-1, 1].map(sign => <g key={sign} transform={`translate(${270 + sign * x} 209)`}>
        <circle r={19 * Math.sqrt(m)} fill={F.light} stroke={F.ink} strokeWidth={3}/>
        <text y={-39} fill={F.light}>{m} kg</text>
      </g>)}
      <path d={`M270 255v14m0 -7h${x}m0 -7v14`} stroke={F.text} strokeWidth={2}/>
      <text x={270 + x / 2} y={296}>r = {fmt(r, 2)} m</text>
    </Pomiar>
  );
}
