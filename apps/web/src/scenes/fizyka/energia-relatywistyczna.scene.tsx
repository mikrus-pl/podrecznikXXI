import { F, fmt, krzywa, Pomiar, Punkt, useLiczba, wykres } from "./rozszerzenie/pomiar";

const gamma = (beta: number) => 1 / Math.sqrt(1 - beta ** 2);
const { x, y, siatka, slad } = wykres(1, 4);
const betaMax = Math.sqrt(1 - 1 / 5 ** 2); // górna granica wykresu: γ − 1 = 4
const relatywistyczna = krzywa(t => x(betaMax * t), t => y(gamma(betaMax * t) - 1), 200);
const klasyczna = krzywa(t => x(t), t => y(.5 * t * t));

export default function EnergiaRelatywistyczna() {
  const beta = useLiczba("predkosc") / 100;
  const g = gamma(beta);
  return (
    <Pomiar opis="Energia kinetyczna w jednostkach energii spoczynkowej" wzor="Eₖ = (γ − 1)mc²"
      wynik={`γ = ${fmt(g, 3)}`} lewy={`γ − 1 ≈ ${fmt(g - 1, 3)}`} prawy={`β²/2 ≈ ${fmt(.5 * beta ** 2, 3)}`}>
      {siatka("β = v/c", "Eₖ / mc²", [0, .2, .4, .6, .8, 1], [0, 1, 2, 3, 4])}
      <path d={klasyczna} fill="none" stroke={F.light} strokeWidth={4} strokeDasharray="6 5"/>
      <path d={relatywistyczna} fill="none" stroke={F.cold} strokeWidth={4}/>
      <text x={117} y={155} textAnchor="start" fill={F.cold}>relatywistyczna</text>
      <text x={117} y={190} textAnchor="start" fill={F.light}>klasyczna</text>
      {slad(beta, g - 1, F.cold)}
      <Punkt x={x(beta)} y={y(.5 * beta ** 2)} kolor={F.light}/>
    </Pomiar>
  );
}
