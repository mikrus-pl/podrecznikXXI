import { plansza, model, szereg, tekst, kolo, linia, szary, linie, zloto, mieta } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Wybrane drogi różnicowania",
    "Dostępne zakończenia · " + [4, 2, 1][etap],
    <>
      {linia(56, 182, 174, 120, mieta, 4)}
      {linia(56, 182, 174, 248, etap === 0 ? mieta : linie, 4)}
      {szereg(4, (i) => {
        const y = 88 + 64 * i,
          c = i < 4 / 2 ** etap ? mieta : linie;
        return (
          <>
            {linia(174, i < 2 ? 120 : 248, 275, y, c, 4)}
            {tekst(
              390,
              y + 7,
              ["erytrocyt", "limfocyt", "neuron", "komórka gleju"][i]!,
              c === linie ? szary : c,
              20,
            )}
          </>
        );
      })}
      {kolo([56, 174, 275][etap]!, [182, 120, 88][etap]!, 12, zloto)}
    </>,
  );
});
