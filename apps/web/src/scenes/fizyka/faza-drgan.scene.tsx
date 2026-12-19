import { F, fmt, krzywa, Pomiar, Punkt, useLiczba } from "./rozszerzenie/pomiar";

const funkcje = [
  { nazwa: "x/A", f: Math.cos, kolor: F.accent },
  { nazwa: "v/vₘₐₓ", f: (a: number) => -Math.sin(a), kolor: F.cold },
  { nazwa: "a/aₘₐₓ", f: (a: number) => -Math.cos(a), kolor: F.light },
];
const x = (t: number) => 111 + 379 * t;

export default function FazaDrgan() {
  const t = useLiczba("czas") / 100;
  const kat = 2 * Math.PI * t;
  const zwrot = t === 0 || t === .5 || t === 1 ? "chwilowy spoczynek" : t < .5 ? "ruch w lewo" : "ruch w prawo";
  const potencjalna = 100 * Math.cos(kat) ** 2;
  return (
    <Pomiar opis={`Wychylenie ${fmt(Math.abs(Math.cos(kat)) < 1e-10 ? 0 : Math.cos(kat), 2)} A, ${zwrot}`} wzor="x = A cos(ωt)" wynik={`t = ${fmt(t, 3)} T`}
      lewy={`Eₖ / E = ${fmt(100 - potencjalna, 1)}%`} prawy={`Eₚ / E = ${fmt(potencjalna, 1)}%`}>
      {["0", "T/4", "T/2", "3T/4", "T"].map((s, i) => <g key={s}>
        <path d={`M${x(i / 4)} 76V317`} stroke={F.line}/>
        <text x={x(i / 4)} y={347} fill={F.muted} fontSize={20}>{s}</text>
      </g>)}
      <path d={`M${x(t)} 76V317`} stroke={F.text} strokeDasharray="5 5" strokeWidth={2}/>
      {funkcje.map(({ nazwa, f, kolor }, i) => {
        const y = (u: number) => 110 + 86 * i - 34 * f(2 * Math.PI * u);
        return <g key={nazwa}>
          <text x={55} y={117 + 86 * i} fill={kolor}>{nazwa}</text>
          <path d={`M111 ${110 + 86 * i}H490`} stroke={F.dim}/>
          <path d={krzywa(x, y)} stroke={kolor} strokeWidth={4} fill="none"/>
          {i === 0 && <path d={`M${x(t) - 36} ${y(t) - 36 * 34 * 2 * Math.PI * Math.sin(kat) / 379}l72 ${72 * 34 * 2 * Math.PI * Math.sin(kat) / 379}`}
            stroke={F.cold} strokeWidth={3} strokeLinecap="round"/>}
          <Punkt x={x(t)} y={y(t)} kolor={kolor}/>
        </g>;
      })}
    </Pomiar>
  );
}
