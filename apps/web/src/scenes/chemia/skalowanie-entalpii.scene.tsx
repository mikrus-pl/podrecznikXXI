import { plansza, model, szereg, tekst, strzalka, blekit, zloto } from "../kit/Plansza";

export default model(1, 6, (mole) => {
  return plansza(
    "H₂ + ½ O₂ → H₂O (ciecz)",
    "ΔH ≈ −" + 286 * mole + " kJ",
    <>
      {tekst(122, 94, "układ", blekit)}
      {tekst(395, 94, "otoczenie", zloto)}
      {szereg(mole, (i) => strzalka(130, 123 + 23 * i, 390, 123 + 23 * i, zloto, 5))}
      {tekst(122, 294, "−" + 286 * mole + " kJ", blekit)}
      {tekst(395, 294, "+" + 286 * mole + " kJ", zloto)}
    </>,
  );
});
