import { plansza, model, tekst, kolo, krzywa, szereg, zloto, mieta, blekit, szary, tlo } from "../kit/Plansza";
import { Material } from "../kit/Material";

const zrodla = [
  { y: 93, lewa: 5, prawa: 1 },
  { y: 144, lewa: 3, prawa: 8 },
  { y: 195, lewa: 7, prawa: 3 },
  { y: 246, lewa: 2, prawa: 7 },
];

// Odcinki mają wspólne końce. Po wydłużeniu strzępki jej starsza część
// pozostaje na miejscu, więc raz osiągnięte źródło nie traci kontaktu.
function strzepka(zasieg: number, prog: number, rzad: number) {
  const zwrot = rzad % 2 ? 1 : -1;
  const przesuniecie = (i: number) => 6 * Math.sin(i * 1.5 + rzad) * zwrot;
  const punkt = (i: number) => `${24 * i} ${przesuniecie(i)}`;
  const kontakt = zasieg >= prog;
  return (
    <>
      {szereg(zasieg, (i) => {
        const znak = i % 2 ? zwrot : -zwrot;
        const x = 24 * i;
        const y = przesuniecie(i);
        return (
          <>
            {krzywa(`M${punkt(i)} Q${x + 12} ${y + 6 * znak} ${punkt(i + 1)}`, blekit, 3.5)}
            {krzywa(`M${x} ${y}q11 ${3 * znak} 14 ${14 * znak}m-6 ${-9 * znak}l12 ${3 * znak}`, "#5399b5", 2)}
          </>
        );
      })}
      <g transform={`translate(${punkt(prog)})`}>
        {kontakt && kolo(0, 0, 15, "#ffd06a29")}
        {kolo(0, 0, 9, kontakt ? zloto : tlo, kontakt ? tlo : szary, 2)}
      </g>
    </>
  );
}

export default model(0, 8, (zasieg) => {
  const dostepne =
    2 + zrodla.filter((z) => z.lewa <= zasieg).length + zrodla.filter((z) => z.prawa <= zasieg).length;
  return plansza(
    "Mikoryza · zasięg w glebie",
    "Dostępne źródła · " + dostepne + " z 10",
    <>
      <Material rodzaj="walec" barwy={["#614335", "#c29968", "#684634"]}>
        {(korzen) => krzywa("M235 64V256Q235 286 260 296Q285 286 285 256V64", mieta, 3, korzen)}
      </Material>
      {szereg(5, (i) => krzywa(`M${244 + 8 * i} 67 q-5 68 0 124 t${(2 - i) * 4} 87`, "#50312666", 2))}
      {kolo(235, 123, 8, zloto, tlo)}
      {kolo(285, 177, 8, zloto, tlo)}
      {zrodla.map(({ y, lewa, prawa }, j) => (
        <g key={y}>
          <g transform={`translate(235 ${y}) scale(-1 1)`}>{strzepka(zasieg, lewa, j)}</g>
          <g transform={`translate(285 ${y})`}>{strzepka(zasieg, prawa, j + 1)}</g>
        </g>
      ))}
      {kolo(52, 294, 7, zloto)}
      {tekst(126, 301, "w zasięgu", zloto, 19)}
      {kolo(304, 294, 7, tlo, szary)}
      {tekst(397, 301, "poza zasięgiem", szary, 19)}
    </>,
  );
});
