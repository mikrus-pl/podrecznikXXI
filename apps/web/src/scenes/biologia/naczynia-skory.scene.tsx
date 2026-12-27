import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  krzywa,
  strzalka,
  prostokat,
  roz,
  zloto,
  szary,
} from "../kit/Plansza";
export default model(0, 2, (szerokosc, { otoczenie }) => {
  if (otoczenie !== 0 && otoczenie !== 1 && otoczenie !== 2) throw Error("Brak porównania temperatur");
  const chlodniej = otoczenie === 0;
  return plansza(
    ["Na zewnątrz chłodniej", "Temperatura jak na skórze", "Na zewnątrz cieplej"][otoczenie]!,
    ["Ciepło ucieka z ciała", "Brak przepływu ciepła netto", "Ciepło napływa do ciała"][otoczenie]!,
    <>
      {prostokat(40, 153, 440, 136, "#573444", 15)}
      {linia(46, 156, 474, 156, "#edb499", 13)}
      {krzywa("M86 287V238Q86 202 122 202H398Q434 202 434 238V287", roz, 7 + szerokosc * 11)}
      {otoczenie === 1
        ? tekst(260, 111, "równowaga", szary)
        : szereg(2 * szerokosc + 1, (i) =>
            strzalka(
              260 + (i - szerokosc) * 85,
              chlodniej ? 135 : 75,
              260 + (i - szerokosc) * 85,
              chlodniej ? 75 : 135,
              zloto,
            ),
          )}
      {tekst(260, 267, ["mały przepływ krwi", "średni przepływ krwi", "duży przepływ krwi"][szerokosc]!, roz)}
    </>,
    "Wymiana ciepła bez parowania",
  );
});
