import {
  plansza,
  model,
  szereg,
  kolo,
  tekst,
  linia,
  strzalka,
  blona,
  tlo,
  blekit,
  zloto,
  mieta,
  prostokat,
  fiolet,
} from "../kit/Plansza";

export default model(0, 5, (ciecia) => {
  const uwolnione = ciecia === 5 ? 6 : ciecia;
  return plansza(
    "Trawienie na zewnątrz strzępki",
    "Wchłonięte jednostki · " + uwolnione + " z 6",
    <>
      {tekst(260, 82, "podłoże", zloto)}
      {blona(181)}
      {tekst(260, 301, "wnętrze strzępki", blekit)}
      {szereg(5, (i) => ciecia <= i && linia(75 + 74 * i, 119, 149 + 74 * i, 119, zloto, 6))}
      {szereg(6, (i) => (
        <g transform={"translate(" + (75 + 74 * i) + " 0)"}>
          {prostokat(-17, 154, 34, 54, tlo, 10, fiolet)}
          {i < uwolnione && strzalka(0, 120, 0, 221, mieta)}
          {kolo(0, i < uwolnione ? 247 : 119, 18, zloto, tlo)}
        </g>
      ))}
    </>,
  );
});
