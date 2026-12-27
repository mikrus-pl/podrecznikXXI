import {
  model,
  plansza,
  szereg,
  kolo,
  prostokat,
  etykieta,
  strzalka,
  blekit,
  zloto,
  bialy,
  szary,
} from "../kit/Plansza";

export default model(0, 6, (luka) => {
  const brzeg = 260 - 38 * luka;
  return plansza(
    "Glin pod warstwą tlenku",
    "Odsłonięte miejsca · " + luka * 2 + " z 12",
    <>
      {szereg(36, (i) => kolo(51 + 38 * (i % 12), 207 + 37 * Math.floor(i / 12), 18, "#495971", szary))}
      {szereg(12, (i) => {
        const x = 51 + i * 38,
          otwarte = x > brzeg && x < 520 - brzeg;
        return strzalka(x, 92, x, otwarte ? 183 : 138, otwarte ? zloto : szary, 3);
      })}
      {luka < 6 && szereg(2, (i) => prostokat(i ? 520 - brzeg : 32, 146, brzeg - 32, 40, blekit, 2))}
      {etykieta(260, 243, 92, "Al", bialy)}
    </>,
    "W środku rysy do glinu dociera " + 2 * luka + " z dwunastu zaznaczonych strumieni.",
  );
});
