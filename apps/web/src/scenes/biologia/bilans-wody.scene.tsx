import { plansza, model, szereg, tekst, kolo, linia, strzalka, linie, blekit, roz, zloto } from "../kit/Plansza";

export default model(2, 10, (wyjscia) => {
  const pary = Math.min(6, wyjscia);
  const x = (i: number) => 66 + 43 * i;
  return plansza(
    "Przejścia w tym samym czasie",
    "Zmiana w komórce · 6 − " + wyjscia + " = " + (6 - wyjscia),
    <>
      {tekst(159, 92, "do komórki · 6", blekit)}
      {strzalka(281, 85, 458, 85, blekit)}
      {szereg(pary, (i) => linia(x(i), 136, x(i), 226, linie, 4))}
      {szereg(6, (i) => kolo(x(i), 136, 13, blekit, i >= pary ? zloto : linie, 3))}
      {szereg(wyjscia, (i) => kolo(x(i), 226, 13, roz, i >= pary ? zloto : linie, 3))}
      {strzalka(236, 279, 63, 279, roz)}
      {tekst(371, 286, "na zewnątrz · " + wyjscia, roz)}
    </>,
    "Sześć wejść, liczba wyjść " + wyjscia + ". Liczba par " + pary + ".",
  );
});
