import {
  plansza,
  model,
  tekst,
  szereg,
  linia,
  strzalka,
  kolo,
  liczba,
  linie,
  blekit,
  mieta,
  szary,
} from "../kit/Plansza";

export default model(
  -1,
  0,
  (potencjal) => {
    const gleba = Math.round(potencjal * 10);
    const korzen = -5;
    const y = (poziom: number) => 111 - 18 * poziom;
    const doKorzenia = gleba > korzen;
    const opis =
      gleba === korzen ? "Brak przepływu netto" : doKorzenia ? "Woda płynie do korzenia" : "Woda opuszcza korzeń";
    return plansza(
      "Potencjał wody w MPa",
      opis,
      <>
        {szereg(3, (i) => (
          <>
            {tekst(56, y(-5 * i) + 7, i === 0 ? "0" : liczba(-i / 2), szary, 19)}
            {linia(96, y(-5 * i), 475, y(-5 * i), linie, 2, "5 6")}
          </>
        ))}
        {tekst(180, 79, "gleba " + liczba(gleba / 10), blekit, 21)}
        {tekst(390, 79, "korzeń −0,5", mieta, 21)}
        {kolo(180, y(gleba), 10, blekit)}
        {kolo(390, y(korzen), 10, mieta)}
        {gleba === korzen
          ? tekst(285, y(korzen) - 13, "=", szary, 30)
          : strzalka(
              doKorzenia ? 196 : 374,
              doKorzenia ? y(gleba) : y(korzen),
              doKorzenia ? 374 : 196,
              doKorzenia ? y(korzen) : y(gleba),
            )}
      </>,
      "Potencjał gleby " + liczba(gleba / 10) + " MPa, korzenia −0,5 MPa.",
    );
  },
  0.1,
);
