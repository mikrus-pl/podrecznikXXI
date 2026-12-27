import { plansza, model, szereg, tekst, kolo, linia, zloto, mieta } from "../kit/Plansza";

export default model(1, 6, (lata) => {
  const r = 19 + lata * 15;
  return plansza(
    "Przekrój łodygi",
    "Liczba słojów drewna · " + lata,
    <>
      {kolo(199, 180, r + 15, "#774436")}
      {szereg(lata, (i) => kolo(199, 180, r - 15 * i, i ? "#a06b44" : zloto, "#643d2a", 4))}
      {kolo(199, 180, r, "none", mieta, 4)}
      {kolo(199, 180, 18, "#ffe4b2")}
      {linia(199 + r, 180, 372, 104, mieta)}
      {tekst(405, 91, "kambium", mieta)}
      {linia(199 + r - 9, 189, 385, 230, zloto)}
      {tekst(401, 257, "nowy słój", zloto)}
    </>,
  );
});
