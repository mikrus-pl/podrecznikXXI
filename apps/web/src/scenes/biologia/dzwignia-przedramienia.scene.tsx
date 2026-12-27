import { plansza, model, tekst, linia, strzalka, wezel, bialy, szary, blekit, roz, zloto } from "../kit/Plansza";

export default model(5, 35, (ramie) => {
  const x = 65 + 11 * ramie;
  return plansza(
    "Ciężar 10 N · ramię mięśnia 5 cm",
    "Siła mięśnia · " + 2 * ramie + " N",
    <>
      {linia(65, 204, 462, 204, szary, 16)}
      {wezel(65, 204, "O", bialy, 20)}
      {strzalka(120, 193, 120, 193 - 4 * ramie, roz, 5)}
      {tekst(209, Math.max(81, 201 - 4 * ramie), 2 * ramie + " N", roz)}
      {strzalka(x, 217, x, 237, zloto, 5)}
      {tekst(x, 267, "10 N", zloto)}
      {linia(65, 279, x, 279, blekit, 3)}
      {tekst(260, 306, "od osi do ciężaru · " + ramie + " cm", blekit, 20)}
    </>,
  );
});
