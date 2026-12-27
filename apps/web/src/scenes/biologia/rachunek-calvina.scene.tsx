import {
  plansza,
  model,
  szereg,
  kolo,
  tekst,
  prostokat,
  blekit,
  zloto,
  roz,
  linie,
  tlo,
  szary,
} from "../kit/Plansza";

export default model(0, 6, (oddane) => {
  const pozostalo = 3 * (6 - oddane);
  const wynik =
    pozostalo < 15
      ? "Brakuje atomów węgla · " + (15 - pozostalo)
      : pozostalo === 15
        ? "15 z 15 · wystarcza dokładnie"
        : "3 atomy węgla w nadmiarze";
  return plansza(
    "Sześć cząsteczek G3P",
    wynik,
    <>
      {szereg(6, (i) => {
        const wychodzi = i >= 6 - oddane;
        const kolor = wychodzi ? zloto : blekit;
        return (
          <g transform={"translate(" + (65 + 78 * i) + " 97)"}>
            {prostokat(-36, -24, 72, 48, tlo, 13, kolor)}
            {szereg(3, (j) => kolo(21 * (j - 1), 0, 8, kolor))}
          </g>
        );
      })}
      {tekst(139, 163, "pozostaje · " + pozostalo + " C", blekit, 21)}
      {tekst(388, 163, "wychodzi · " + 3 * oddane + " C", zloto, 21)}
      {tekst(260, 213, "Do odbudowy trzech RuBP", szary, 21)}
      {szereg(3, (i) => (
        <g transform={"translate(" + (105 + 155 * i) + " 263)"}>
          {prostokat(-72, -28, 144, 56, linie, 14)}
          {szereg(5, (j) =>
            kolo(26 * (j - 2), 0, 10, 5 * i + j < pozostalo ? blekit : tlo, 5 * i + j < pozostalo ? blekit : roz),
          )}
        </g>
      ))}
    </>,
    "W cyklu pozostaje " + pozostalo + " z 18 atomów węgla. Potrzeba 15.",
  );
});
