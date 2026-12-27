import { plansza, model, tekst, kolo, krzywa, linia, zloto, mieta, blekit, szary, tlo } from "../kit/Plansza";
const zrodla = [
  { y: 99, lewa: 5, prawa: 1 },
  { y: 152, lewa: 3, prawa: 8 },
  { y: 205, lewa: 7, prawa: 3 },
  { y: 258, lewa: 2, prawa: 7 },
];
export default model(0, 8, (zasieg) => {
  const dostepne =
    2 + zrodla.filter((z) => z.lewa <= zasieg).length + zrodla.filter((z) => z.prawa <= zasieg).length;
  return plansza(
    "Mikoryza · zasięg w glebie",
    "Dostępne źródła · " + dostepne + " z 10",
    <>
      {krzywa("M235 64V256Q235 286 260 296Q285 286 285 256V64", mieta, 3, "#80553a")}
      {kolo(235, 123, 8, zloto, tlo)}
      {kolo(285, 177, 8, zloto, tlo)}
      {zrodla.map(({ y, lewa, prawa }, j) => (
        <g key={y}>
          {[lewa, prawa].map((prog, i) => {
            const kierunek = i ? 1 : -1;
            const x = 260 + 25 * kierunek,
              dx = 24 * kierunek;
            const skos = j % 2 ? 2 : -2;
            const kontakt = zasieg >= prog;
            return (
              <g key={i}>
                {zasieg > 0 && linia(x, y, x + dx * zasieg, y + skos * zasieg, blekit, 4)}
                {zasieg >= 3 && linia(x + dx * 2, y + skos * 2, x + dx * 3.1, y - 10 * skos, blekit, 3)}
                {kolo(x + dx * prog, y + skos * prog, 9, kontakt ? zloto : tlo, kontakt ? tlo : szary, 2)}
              </g>
            );
          })}
        </g>
      ))}
      {tekst(127, 301, "w zasięgu", zloto, 19)}
      {tekst(395, 301, "poza zasięgiem", szary, 19)}
    </>,
  );
});
