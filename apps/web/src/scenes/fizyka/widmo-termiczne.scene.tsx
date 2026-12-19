import { F, fmt, krzywa, Pomiar, useLiczba, wykres } from "./rozszerzenie/pomiar";

const { x, y, siatka, slad } = wykres(2000, 1);
const maksimum = 4.96511423; // dodatni pierwiastek równania 5(1 − exp(−x)) = x
function gestosc(lambda: number, szczyt: number) {
  if (lambda === 0) return 0;
  const q = szczyt / lambda;
  return q ** 5 * Math.expm1(maksimum) / Math.expm1(maksimum * q);
}

export default function WidmoTermiczne() {
  const T = useLiczba("temperatura");
  const szczyt = 2.897772e6 / T;
  return (
    <Pomiar opis="Względna gęstość widmowa ciała doskonale czarnego na jednostkę długości fali"
      wzor="λₘₐₓ T = b" wynik={`λₘₐₓ ≈ ${fmt(szczyt, 0)} nm`}
      lewy={`T = ${T} K`} prawy={`M / M₃₀₀₀ ≈ ${fmt((T / 3000) ** 4)}`}>
      {siatka("λ [nm]", "Bλ / Bₘₐₓ", [0, 500, 1000, 1500, 2000], [0, .25, .5, .75, 1])}
      {[F.violet, F.minus, F.mint, F.accent, F.light, F.hot, F.plus].map((c, i) =>
        <rect key={c} x={x(380 + i * 57)} y={112} width={x(57) - x(0)} height={202} fill={c} opacity={.32}/>)}
      <path d={krzywa(t => x(t * 2000), t => y(gestosc(t * 2000, szczyt)), 180)}
        fill="none" stroke={F.text} strokeWidth={4}/>
      {slad(szczyt, 1)}
    </Pomiar>
  );
}
