import {
  plansza,
  model,
  tekst,
  strzalka,
  wezel,
  etykieta,
  linia,
  krzywa,
  bialy,
  blekit,
  zloto,
  szary,
  linie,
  roz,
} from "../kit/Plansza";
function galaz(y: number, cel: string, kolor: string, wylaczona: boolean) {
  return (
    <>
      {wylaczona ? (
        <>
          {linia(271, 177, 351, y, linie, 4, "5 6")}
          {krzywa("M302 " + (y < 177 ? 121 : 210) + "l21 21m0 -21l-21 21", roz, 5)}
        </>
      ) : (
        strzalka(271, 177, 353, y, kolor)
      )}
      {etykieta(424, y, 141, cel, wylaczona ? szary : kolor)}
    </>
  );
}
export default model(0, 2, (odlaczenie) => {
  const czucie = odlaczenie !== 1,
    ruch = odlaczenie !== 2;
  return plansza(
    "Jeden bodziec, dwie gałęzie",
    ruch ? "Odruch może cofnąć rękę" : "Mięsień nie dostaje sygnału",
    <>
      {etykieta(96, 177, 138, "receptor", blekit)}
      {strzalka(169, 177, 215, 177, blekit)}
      {galaz(95, "mózgowie", zloto, !czucie)}
      {galaz(261, "mięsień", roz, !ruch)}
      {wezel(264, 177, "rdzeń", bialy, 47)}
      {tekst(161, 96, czucie ? "sygnał dociera" : "brak sygnału", czucie ? zloto : szary)}
      {tekst(161, 266, ruch ? "skurcz" : "brak skurczu", ruch ? roz : szary)}
    </>,
    czucie ? "Mózgowie odbiera sygnał" : "Droga do mózgowia wyłączona",
  );
});
