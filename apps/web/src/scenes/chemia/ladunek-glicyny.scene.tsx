import { plansza, model, tekst, linia, wezel, etykieta, bialy, szary, blekit, roz } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  const lewa = etap === 2 ? "0" : "+1",
    prawa = etap ? "−1" : "0";
  return plansza(
    "Glicyna · dominująca postać",
    "Ładunek całkowity · " + ["+1", "0", "−1"][etap],
    <>
      {linia(110, 153, 410, 153, szary, 5)}
      {etykieta(103, 153, 135, etap === 2 ? "H₂N" : "H₃N⁺", etap === 2 ? szary : roz)}
      {etykieta(260, 153, 97, "CH₂", bialy)}
      {etykieta(414, 153, 134, etap ? "COO⁻" : "COOH", etap ? blekit : szary)}
      {wezel(103, 239, lewa, etap === 2 ? szary : roz)}
      {wezel(414, 239, prawa, etap ? blekit : szary)}
      {tekst(260, 245, "+", bialy, 32)}
    </>,
  );
});
