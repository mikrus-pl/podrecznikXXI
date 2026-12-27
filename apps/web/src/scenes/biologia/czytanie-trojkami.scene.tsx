import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  prostokat,
  bialy,
  szary,
  tlo,
  blekit,
  roz,
  zloto,
  mieta,
} from "../kit/Plansza";

export default model(0, 2, (przesuniecie) => {
  const napis = "ACUGGACCUAG";
  const trojki = [0, 3, 6].map((i) => napis.slice(przesuniecie + i, przesuniecie + i + 3)).join("  ·  ");
  return plansza(
    "Fragment mRNA · kierunek 5′ → 3′",
    trojki,
    <>
      {szereg(3, (i) =>
        prostokat(34 + (przesuniecie + 3 * i) * 41, 131, 117, 77, tlo, 12, [blekit, zloto, mieta][i]!),
      )}
      {szereg(11, (i) =>
        tekst(
          52 + 41 * i,
          179,
          napis.charAt(i),
          i < przesuniecie || i >= przesuniecie + 9 ? szary : bialy,
          26,
          650,
        ),
      )}
      {linia(165, 222, 184, 222, roz, 5)}
      {tekst(260, 275, "Czwarta litera pozostaje na miejscu", roz, 20)}
    </>,
  );
});
