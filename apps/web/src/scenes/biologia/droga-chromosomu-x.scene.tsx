import { plansza, model, szereg, tekst, strzalka, wezel, blekit, zloto, mieta } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Pochodzenie chromosomów",
    ["Matka XX · ojciec XY", "XX · ojcowski X", "XY · matczyny X"][etap]!,
    <>
      {tekst(125, 84, "matka")}
      {tekst(395, 84, "ojciec")}
      {szereg(4, (i) =>
        wezel([86, 164, 356, 434][i]!, 134, i === 3 ? "Y" : "X", i < 2 ? blekit : i === 2 ? zloto : mieta, 30),
      )}
      {etap > 0 && (
        <>
          {strzalka(164, 171, 211, 226, blekit)}
          {strzalka(etap === 1 ? 356 : 434, 171, 309, 226, etap === 1 ? zloto : mieta)}
          {wezel(218, 265, "X", blekit, 31)}
          {wezel(302, 265, etap === 1 ? "X" : "Y", etap === 1 ? zloto : mieta, 31)}
        </>
      )}
    </>,
  );
});
