import { plansza, model, szereg, tekst, linia, prostokat, szary, blekit, zloto, roz } from "../kit/Plansza";
import { Material } from "../kit/Material";

export default model(0, 2, (etap) =>
  plansza(
    "Umowne profile · trzy pasma",
    ["Zapamiętaj położenie pasm", "Który profil możesz wykluczyć?", "A odpada · B pozostaje możliwy"][etap]!,
    <>
      {prostokat(27, 101, 466, 195, "#0b192e", 13, "#244159")}
      {etap === 2 && szereg(3, (i) => linia(36, 128 + i * 69, 484, 128 + i * 69, szary, 2, "4 7"))}
      {szereg(etap ? 3 : 1, (i) => (
        <g transform={`translate(${102 + 158 * i} 0)`}>
          {tekst(0, 88, ["ślad", "A", "B"][i]!)}
          <Material
            rodzaj="pion"
            barwy={i ? ["#fcb64500", "#ffd571", "#fcb64500"] : ["#31dafe00", blekit, "#31dafe00"]}
          >
            {(pasmo) =>
              szereg(3, (j) => {
                const y = 128 + j * 69 + (i === 1 && j === 1 ? 27 : 0);
                return (
                  <>
                    {prostokat(-49, y - 14, 98, 28, pasmo, 6)}
                    {prostokat(-46, y - 4, 92, 8, i ? "#ffedb4" : "#b2f6ff", 3)}
                  </>
                );
              })
            }
          </Material>
          {etap === 2 && i === 1 && prostokat(-57, 183, 114, 57, "none", 7, roz)}
        </g>
      ))}
    </>,
    "Wysokości pasm śladu to 1, 2 i 3." +
      (etap ? " Profil A ma pasma na poziomach 1, 2,4 i 3. Profil B na poziomach 1, 2 i 3." : ""),
  ),
);
