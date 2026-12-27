import { plansza, model, kolo, tekst, linia, blekit, zloto, szary, mieta } from "../kit/Plansza";

export default model(
  2,
  20,
  (srednica) => {
    const skala = srednica / 2;
    const promien = 5 * srednica;
    return plansza(
      "Dwie kuliste komórki",
      skala === 1
        ? "Objętości są równe"
        : "Objętość · " + skala + " × " + skala + " × " + skala + " = " + skala ** 3 + " razy",
      <>
        {kolo(56, 170, 10, "#673e23", zloto)}
        {kolo(202, 170, promien, "#134359", blekit)}
        {linia(46, 170, 66, 170, zloto, 2)}
        {linia(202 - promien, 170, 202 + promien, 170, blekit, 2)}
        {tekst(56, 299, "2 µm", zloto)}
        {tekst(202, 299, srednica + " µm", blekit)}
        {tekst(404, 108, "średnica", szary)}
        {tekst(404, 148, "× " + skala, blekit, 30, 640)}
        {tekst(404, 210, "pole przekroju", szary, 20)}
        {tekst(404, 250, "× " + skala ** 2, mieta, 30, 640)}
      </>,
      "Średnica " + srednica + " µm. Pole centralnego przekroju względem wzorca × " + skala ** 2,
    );
  },
  2,
);
