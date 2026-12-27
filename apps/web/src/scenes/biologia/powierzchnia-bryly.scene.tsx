import { plansza, model, szereg, tekst, linia, krzywa, prostokat, liczba, blekit, zloto } from "../kit/Plansza";

export default model(1, 6, (bok) => {
  const d = 27 * bok;
  return plansza(
    "Model ciała · sześcian",
    "Na 1 cm³ przypada " + liczba(6 / bok) + " cm²",
    <>
      <g transform={"translate(" + (122 - d / 2) + " " + (203 - d / 2) + ")"}>
        {krzywa(
          "M0 0l" + d / 3 + " " + -d / 3 + "h" + d + "v" + d + "l" + -d / 3 + " " + d / 3 + "Z",
          blekit,
          2,
          "#215276",
        )}
        {prostokat(0, 0, d, d, "#337594", 0, blekit)}
        {szereg(bok - 1, (i) => (
          <>
            {linia((i + 1) * 27, 0, (i + 1) * 27, d, blekit, 1)}
            {linia(0, (i + 1) * 27, d, (i + 1) * 27, blekit, 1)}
          </>
        ))}
        {linia(d, 0, (d * 4) / 3, -d / 3, blekit, 2)}
      </g>
      {tekst(389, 117, "powierzchnia", blekit)}
      {tekst(389, 154, 6 * bok * bok + " cm²")}
      {tekst(389, 224, "objętość", zloto)}
      {tekst(389, 261, bok ** 3 + " cm³")}
    </>,
  );
});
