import { plansza, model, szereg, tekst, linia, prostokat, szary, blekit, zloto, roz } from "../kit/Plansza";

export default model(0, 2, (etap) =>
  plansza(
    "Umowne profile · trzy pasma",
    ["Zapamiętaj położenie pasm", "Który profil możesz wykluczyć?", "A odpada · B pozostaje możliwy"][etap]!,
    <>
      {etap === 2 && szereg(3, (i) => linia(36, 128 + i * 69, 484, 128 + i * 69, szary, 2, "4 7"))}
      {szereg(etap ? 3 : 1, (i) => (
        <g transform={"translate(" + (102 + 158 * i) + " 0)"}>
          {tekst(0, 88, ["ślad", "A", "B"][i]!)}
          {szereg(3, (j) =>
            prostokat(-48, 121 + j * 69 + (i === 1 && j === 1 ? 27 : 0), 96, 14, i ? zloto : blekit, 3),
          )}
          {etap === 2 && i === 1 && prostokat(-57, 183, 114, 57, "none", 7, roz)}
        </g>
      ))}
    </>,
    "Wysokości pasm śladu to 1, 2 i 3." +
      (etap ? " Profil A ma pasma na poziomach 1, 2,4 i 3. Profil B na poziomach 1, 2 i 3." : ""),
  ),
);
