import { plansza, model, szereg, kolo, liczba, linie, roz } from "../kit/Plansza";

export default model(60, 150, (tetno) => {
  return plansza(
    "Jeden skurcz · 70 ml",
    tetno + "/min × 70 ml = " + liczba(tetno * 0.07) + " l/min",
    <>{szereg(150, (i) => kolo(103 + (i % 10) * 35, 74 + Math.floor(i / 10) * 16, 6, i < tetno ? roz : linie))}</>,
  );
});
