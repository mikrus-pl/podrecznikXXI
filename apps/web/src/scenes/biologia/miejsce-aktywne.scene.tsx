import { plansza, model, tekst, kolo, krzywa, blekit, roz, zloto } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    ["Miejsce aktywne", "Inhibitor kompetycyjny", "Hamowanie allosteryczne"][etap]!,
    ["Substrat pasuje", "Wejście jest zajęte", "Zagłębienie zmieniło kształt"][etap]!,
    <>
      {krzywa(
        "M209 154 " +
          (etap === 2 ? "Q260 198 311 154" : "L260 215 311 154") +
          " C493 93 473 307 267 287 C40 318 69 102 209 154Z",
        blekit,
        3,
        "#1b4755",
      )}
      {tekst(260, 260, "enzym", blekit)}
      <g transform={"translate(0 " + (etap ? -75 : 0) + ")"}>{krzywa("M218 150H302L260 201Z", zloto, 3, zloto)}</g>
      {etap === 1 && krzywa("M217 149Q260 106 303 149L260 201Z", roz, 3, roz)}
      {etap === 2 && kolo(422, 218, 29, roz)}
      {etap > 0 && tekst(398, 108, "inhibitor", roz)}
    </>,
  );
});
