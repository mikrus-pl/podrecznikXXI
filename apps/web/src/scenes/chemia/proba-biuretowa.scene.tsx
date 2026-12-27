import {
  plansza,
  model,
  szereg,
  linia,
  krzywa,
  prostokat,
  wezel,
  bialy,
  szary,
  zloto,
  fiolet,
} from "../kit/Plansza";

export default model(1, 6, (reszty) => {
  const x = (i: number) => 260 + (i - (reszty - 1) / 2) * 76;
  return plansza(
    "Liczba wiązań peptydowych · " + (reszty - 1),
    reszty >= 3 ? "Wynik dodatni · fiolet" : "Brak fioletowego zabarwienia",
    <>
      {szereg(reszty - 1, (i) => linia(x(i), 117, x(i + 1), 117, zloto, 7))}
      {szereg(reszty, (i) => wezel(x(i), 117, String(i + 1), bialy, 22))}
      {krzywa("M154 194V278H366V194", szary, 4)}
      {prostokat(157, 219, 206, 56, reszty >= 3 ? "#a158cc" : "#2c86be", 2)}
    </>,
  );
});
