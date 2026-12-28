import { Kropla } from "../kit/Kropla";
import { Material } from "../kit/Material";
import { plansza, model, szereg, tekst, kolo, krzywa, prostokat, bialy, tlo, blekit } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Tłuszcz w wodzie",
    ["Granica dwóch faz", "Ogon w tłuszczu · główka w wodzie", "Kropla otoczona surfaktantem"][etap]!,
    <>
      {prostokat(26, 62, 468, 242, "#132c49", 25)}
      <Material rodzaj="kula" barwy={["#ffdc76", "#ef982d", "#8d421a"]}>
        {(farba) => <Kropla x={260} y={183} r={80} farba={farba} />}
      </Material>
      {tekst(260, 191, "tłuszcz", "#351809", 20, 700)}
      {tekst(91, 106, "woda", blekit)}
      {szereg([0, 1, 20][etap]!, (i) => (
        <g transform={"rotate(" + i * 18 + " 260 183)"}>
          {krzywa("M260 87L254 101L264 112L254 125L260 137", "#5d3415", 7)}
          {krzywa("M260 87L254 101L264 112L254 125L260 137", bialy, 3.5)}
          {kolo(260, 85, 11, blekit, tlo)}
        </g>
      ))}
    </>,
  );
});
