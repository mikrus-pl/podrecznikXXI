import { plansza, model, tekst, kolo, krzywa, blekit, roz, zloto } from "../kit/Plansza";
import { Material } from "../kit/Material";

export default model(0, 2, (etap) => {
  const wneka = etap === 2 ? "Q260 198 311 154" : "L260 215 311 154";
  return plansza(
    ["Miejsce aktywne", "Inhibitor kompetycyjny", "Hamowanie allosteryczne"][etap]!,
    ["Substrat pasuje", "Wejście jest zajęte", "Zagłębienie zmieniło kształt"][etap]!,
    <>
      <Material rodzaj="kula" barwy={["#31819a", "#16465f", "#102038"]}>
        {(enzym) =>
          krzywa(
            "M209 154 " +
              wneka +
              " C391 113 465 161 422 221 C402 266 338 302 267 287 C168 310 78 244 105 183 Q128 129 209 154Z",
            blekit,
            3,
            enzym,
          )
        }
      </Material>
      {krzywa("M209 154 " + wneka, blekit, 6)}
      {etap === 2 && (
        <path d="M209 154L260 215L311 154" stroke="#b9d1df" strokeWidth="2" strokeDasharray="5 6" fill="none" />
      )}
      {tekst(260, 260, "enzym", "#c5f6ff")}
      <g transform={`translate(0 ${etap ? -75 : 0})`}>
        {krzywa("M218 150H302L260 201Z", zloto, 3, zloto)}
        <path d="M218 150L260 164L302 150L260 201Z" fill="#e79326" />
        <path d="M218 150L260 164V201Z" fill="#ffb940" />
      </g>
      {etap === 1 && krzywa("M217 149Q260 106 303 149L260 201Z", roz, 3, roz)}
      {etap === 2 && kolo(422, 218, 29, roz)}
      {etap > 0 && tekst(398, 101, "inhibitor", roz)}
      {etap === 1 && krzywa("M352 108L305 145", roz, 2)}
      {etap === 2 && krzywa("M422 113V189", roz, 2)}
    </>,
  );
});
