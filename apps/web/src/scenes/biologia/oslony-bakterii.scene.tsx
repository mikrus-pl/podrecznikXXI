import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  etykieta,
  blona,
  szary,
  blekit,
  zloto,
  prostokat,
  kolo,
} from "../kit/Plansza";

function siatka(rzedy: number, szerokosc: number) {
  return szereg(rzedy, (i) => (
    <>
      {linia(0, 200 - 16 * i, szerokosc, 200 - 16 * i, zloto, 5)}
      {szereg(Math.floor(szerokosc / 30), (j) =>
        linia(6 + j * 30 + (i % 2) * 13, 200 - 16 * i, 6 + j * 30 + (i % 2) * 13, 185 - 16 * i, zloto, 3),
      )}
    </>
  ));
}

function polBlony(y: number) {
  return (
    <>
      {prostokat(0, y - 15, 210, 30, "#25384f", 6)}
      {szereg(10, (i) => (
        <>
          {kolo(15 + i * 20, y - 14, 7, blekit)}
          {kolo(15 + i * 20, y + 14, 7, blekit)}
        </>
      ))}
    </>
  );
}
export default model(0, 2, (warstwa) => {
  if (warstwa === 2)
    return plansza(
      "Dwa układy osłon",
      "Więcej błon · cieńsza mureina",
      <>
        {szereg(2, (i) => (
          <g transform={"translate(" + (31 + 248 * i) + " 0)"}>
            {tekst(105, 79, i ? "Gram −" : "Gram +")}
            {polBlony(244)}
            {siatka(i ? 1 : 6, 210)}
            {i === 1 && polBlony(127)}
            {tekst(105, 301, i ? "2 błony" : "1 błona", blekit)}
          </g>
        ))}
      </>,
      "Po lewej jedna błona i gruba warstwa mureiny. Po prawej cienka mureina między dwiema błonami.",
    );
  return plansza(
    warstwa ? "Bakteria Gram-dodatnia" : "Błona komórkowa",
    warstwa ? "Gruba ściana nad jedną błoną" : "Od tej granicy zaczynamy",
    <>
      {blona(244)}
      {tekst(260, 300, "wnętrze komórki", blekit)}
      {warstwa === 1 && (
        <>
          <g transform="translate(40 0)">{siatka(6, 440)}</g>
          {etykieta(260, 153, 135, "mureina", zloto)}
        </>
      )}
      {tekst(260, 76, "otoczenie", szary)}
    </>,
  );
});
