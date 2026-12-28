import { Material } from "../kit/Material";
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
        <Material rodzaj="kula" barwy={["#d79151", "#8b552f", "#372123"]}>
          {(wzorzec) => kolo(56, 170, 10, wzorzec, zloto)}
        </Material>
        <Material rodzaj="kula" barwy={["#3994b1", "#195873", "#102237"]}>
          {(komorka) => kolo(202, 170, promien, komorka, blekit)}
        </Material>
        {skala > 1 && (
          <ellipse
            cx="202"
            cy="170"
            rx={promien}
            ry={0.29 * promien}
            stroke={mieta}
            strokeWidth="1.8"
            fill={mieta}
            fillOpacity=".16"
          />
        )}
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
