import { plansza, model, tekst, prostokat, liczba, blekit, fiolet, linie } from "../kit/Plansza";

export default model(10, 30, (oddechy) => {
  const wdech = 6000 / oddechy;
  const doPecherzykow = (6000 - 150 * oddechy) / 1000;
  return plansza(
    "Stała wentylacja · 6 l/min",
    "Do pęcherzyków · " + liczba(doPecherzykow) + " l/min",
    <>
      {tekst(260, 87, "Jeden wdech ≈ " + Math.round(wdech) + " ml")}
      {prostokat(40, 108, 440, 36, linie, 4)}
      {prostokat(40, 108, (440 * wdech) / 600, 36, blekit, 4)}
      {prostokat(40, 108, 110, 36, fiolet, 4)}
      {tekst(110, 178, "zostaje 150 ml", fiolet, 19)}
      {tekst(355, 178, "dociera ≈ " + Math.round(wdech - 150) + " ml", blekit, 19)}
      {tekst(260, 234, "Liczba wdechów w minucie · " + oddechy)}
      {prostokat(40, 251, 440, 36, blekit, 4)}
      {prostokat(40, 251, (440 * (150 * oddechy)) / 6000, 36, fiolet, 4)}
    </>,
    "Fiolet oznacza objętość w drogach przewodzących, błękit objętość docierającą do pęcherzyków.",
  );
});
