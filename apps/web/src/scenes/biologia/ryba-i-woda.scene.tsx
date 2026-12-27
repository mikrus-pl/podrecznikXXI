import {
  plansza,
  model,
  szereg,
  kolo,
  krzywa,
  strzalka,
  prostokat,
  bialy,
  szary,
  blekit,
  zloto,
  mieta,
  tekst,
} from "../kit/Plansza";

function probka(y: number, ile: number) {
  return (
    <>
      {prostokat(174, y - 25, 182, 50, "none", 8, szary)}
      {szereg(ile, (i) => kolo(190 + (i % 6) * 30, ile > 6 ? y - 11 + 22 * Math.floor(i / 6) : y, 6, zloto))}
    </>
  );
}
export default model(0, 12, (naZewnatrz) => {
  const wRybie = 6;
  const doSrodka = naZewnatrz < wRybie;
  const roznica = Math.abs(naZewnatrz - wRybie);
  return plansza(
    "Osmoza · strzałki pokazują wodę",
    roznica === 0 ? "Bilans wody równy zero" : doSrodka ? "Napływ wody do ryby" : "Utrata wody przez rybę",
    <>
      {krzywa("M133 191L57 143V239Z", blekit, 3, "#244664")}
      <ellipse cx="270" cy="191" rx="150" ry="66" fill="#244664" stroke={blekit} strokeWidth="3" />
      {kolo(381, 177, 6, bialy)}
      {probka(82, naZewnatrz)}
      {probka(191, wRybie)}
      {szereg(roznica, (i) => {
        const x = 265 + (i - (roznica - 1) / 2) * 27;
        return strzalka(x, doSrodka ? 111 : 160, x, doSrodka ? 160 : 111, mieta, 4);
      })}
      {tekst(137, 299, "W wodzie · " + naZewnatrz, szary)}
      {tekst(385, 299, "W rybie · " + wRybie, szary)}
    </>,
    "Liczba cząstek w równych próbkach wynosi " + naZewnatrz + " w wodzie i sześć w rybie.",
  );
});
