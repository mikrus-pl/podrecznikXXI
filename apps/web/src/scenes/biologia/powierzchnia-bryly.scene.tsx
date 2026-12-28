import { plansza, model, szereg, tekst, linia, liczba, blekit, zloto } from "../kit/Plansza";

const jednostka = 25;

// Trzy płaszczyzny tej samej siatki jednostkowej w rzucie równoległym.
// Jedna krawędź w głąb na każdą warstwę sześcianów.
function sciana(bok: number, transform: string, kolor: string) {
  const d = jednostka * bok;
  return (
    <g transform={transform}>
      <rect width={d} height={d} fill={kolor} stroke={blekit} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {szereg(bok - 1, (i) => {
        const a = jednostka * (i + 1);
        return (
          <path
            d={`M${a} 0V${d}M0 ${a}H${d}`}
            fill="none"
            stroke="#102c48"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </g>
  );
}

export default model(1, 6, (bok) => {
  const d = jednostka * bok;
  return plansza(
    "Model ciała · sześcian",
    "Na 1 cm³ przypada " + liczba(6 / bok) + " cm²",
    <>
      <g transform={`translate(${148 - d * 0.7} ${169 - d / 3})`}>
        {sciana(bok, "matrix(1 0 .4 -.333333 0 0)", "#71cee6")}
        {sciana(bok, `matrix(.4 -.333333 0 1 ${d} 0)`, "#286287")}
        {sciana(bok, "translate(0 0)", "#459bbe")}
        {linia(0, d + 10, d, d + 10, zloto, 2)}
        {szereg(bok + 1, (i) => linia(i * jednostka, d + 6, i * jednostka, d + 14, zloto, 2))}
        {tekst(d / 2, d + 36, bok + " cm", zloto, 20)}
      </g>
      {tekst(390, 105, "powierzchnia", blekit)}
      {tekst(390, 147, 6 * bok * bok + " cm²", undefined, 31, 620)}
      {tekst(390, 219, "objętość", zloto)}
      {tekst(390, 261, bok ** 3 + " cm³", undefined, 31, 620)}
    </>,
  );
});
