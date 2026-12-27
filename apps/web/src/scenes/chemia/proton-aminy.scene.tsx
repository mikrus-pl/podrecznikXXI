import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  wezel,
  kolo,
  szary,
  blekit,
  fiolet,
  zloto,
  mieta,
} from "../kit/Plansza";

export default model(0, 2, (etap, { grupy }) => {
  if (typeof grupy !== "number") throw new Error("Brak liczby grup przy atomie azotu");
  const wiazania = etap === 2 ? 4 : 3;
  const rzad = ["I", "II", "III"][grupy - 1];
  return plansza(
    "Wiązania przy azocie · " + wiazania,
    etap === 2 ? "Jon pochodzący od aminy " + rzad + "-rzędowej" : "Amina " + rzad + "-rzędowa",
    <>
      {szereg(3, (i) => {
        const x = i === 0 ? 102 : 260,
          y = i === 0 ? 183 : i === 1 ? 101 : 265;
        return (
          <>
            {linia(260, 183, x, y, szary, 4)}
            {wezel(x, y, i < grupy ? "CH₃" : "H", i < grupy ? mieta : blekit, i < grupy ? 39 : 28)}
          </>
        );
      })}
      {etap === 2 && linia(260, 183, 415, 183, zloto, 5)}
      {etap < 2 && szereg(2, (i) => kolo(315, 174 + 18 * i, 5, zloto))}
      {wezel(260, 183, etap === 2 ? "N⁺" : "N", fiolet, 38)}
      {etap > 0 && wezel(415, 183, etap === 1 ? "H⁺" : "H", zloto, 28)}
      {tekst(108, 96, "CH₃ × " + grupy, mieta)}
    </>,
  );
});
