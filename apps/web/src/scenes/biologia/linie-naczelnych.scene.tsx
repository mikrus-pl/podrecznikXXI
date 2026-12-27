import { plansza, model, tekst, kolo, linia, krzywa, strzalka, bialy, szary, blekit, zloto } from "../kit/Plansza";

export default model(0, 10, (czas) => {
  const x = 460 - czas * 40;
  const odchylenie = Math.min(68, Math.max(0, (x - 140) * 0.65));
  return plansza(
    czas === 0 ? "Dwie współczesne populacje" : "Cofamy się w czasie · " + czas + " / 10",
    czas < 8 ? "Dwie odrębne linie" : "Wspólna historia obu gatunków",
    <>
      {linia(51, 168, 140, 168, szary, 6)}
      {krzywa("M140 168L244.615 100H460", zloto, 6)}
      {krzywa("M140 168L244.615 236H460", blekit, 6)}
      {tekst(352, 79, "człowiek", zloto)}
      {tekst(354, 209, "szympans", blekit)}
      {linia(x, 90, x, 253, bialy, 2, "5 6")}
      {odchylenie === 0 ? (
        kolo(x, 168, 13, bialy)
      ) : (
        <>
          {kolo(x, 168 - odchylenie, 10, zloto, bialy)}
          {kolo(x, 168 + odchylenie, 10, blekit, bialy)}
        </>
      )}
      {strzalka(464, 268, 55, 268, szary)}
      {tekst(90, 302, "dawniej", szary)}
      {tekst(427, 302, "dziś", szary)}
    </>,
  );
});
