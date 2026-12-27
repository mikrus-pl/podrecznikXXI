import { plansza, model, szereg, kolo, tekst, linia, strzalka, zloto, mieta, blekit } from "../kit/Plansza";

export default model(0, 2, (etap, { korytarz }) => {
  if (typeof korytarz !== "boolean") throw Error("Nie ustawiono korytarza");
  const powrot = etap === 2 && korytarz;
  const liczby = [powrot ? 3 : 5, etap === 0 ? 5 : powrot ? 2 : 0, 5];
  return plansza(
    ["Przed zmianą", "Tuż po lokalnym wymarciu", "Po okresie migracji"][etap]!,
    !etap
      ? "Trzy zamieszkane płaty"
      : powrot
        ? "Dwa osobniki dotarły do środka"
        : etap === 1
          ? "Środkowy płat utracił populację"
          : "Bariera odcina drogę powrotu",
    <>
      {korytarz && linia(96, 143, 260, 197, "#35664c", 40)}
      {liczby.map((n, i) => (
        <g key={i} transform={"translate(" + (96 + i * 164) + " " + (i === 1 ? 201 : 143) + ")"}>
          {kolo(0, 0, 66, "#183c37", mieta)}
          {szereg(n, (j) =>
            kolo(
              34 * Math.cos((j * 2 * Math.PI) / n),
              34 * Math.sin((j * 2 * Math.PI) / n),
              9,
              (!powrot && i === 0 && j < 2) || (powrot && i === 1) ? blekit : zloto,
            ),
          )}
          {tekst(0, 97, "" + n, mieta, 25)}
        </g>
      ))}
      {powrot && strzalka(142, 162, 210, 182, blekit, 5)}
    </>,
    "Liczebności od lewej " + liczby.join(", "),
  );
});
