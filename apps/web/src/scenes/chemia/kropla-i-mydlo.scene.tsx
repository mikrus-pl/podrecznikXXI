import { plansza, model, szereg, tekst, kolo, krzywa, prostokat, bialy, tlo, blekit, zloto } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Tłuszcz w wodzie",
    ["Granica dwóch faz", "Ogon w tłuszczu · główka w wodzie", "Kropla otoczona surfaktantem"][etap]!,
    <>
      {prostokat(26, 62, 468, 242, "#132c49", 25)}
      {kolo(260, 183, 80, "#9f6029", zloto)}
      {tekst(260, 191, "tłuszcz", bialy, 20)}
      {tekst(91, 106, "woda", blekit)}
      {szereg([0, 1, 20][etap]!, (i) => (
        <g transform={"rotate(" + i * 18 + " 260 183)"}>
          {krzywa("M260 87L254 101L264 112L254 125L260 137", bialy, 4)}
          {kolo(260, 85, 11, blekit, tlo)}
        </g>
      ))}
    </>,
  );
});
