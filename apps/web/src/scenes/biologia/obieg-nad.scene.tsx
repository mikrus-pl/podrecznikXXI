import {
  plansza,
  model,
  szereg,
  kolo,
  tekst,
  etykieta,
  szary,
  blekit,
  zloto,
  mieta,
  strzalka,
} from "../kit/Plansza";

export default model(0, 2, (odzyskane) => {
  return plansza(
    "Fermentacja mleczanowa",
    "NAD⁺ na kolejną glukozę · " + odzyskane + " z 2",
    <>
      {szereg(2, (i) => {
        const oddal = i < odzyskane;
        return (
          <g transform={"translate(" + (142 + i * 236) + " 0)"}>
            {tekst(0, 86, oddal ? "mleczan" : "pirogronian", oddal ? mieta : szary)}
            {szereg(3, (j) => kolo((j - 1) * 32, 117, 14, oddal ? mieta : szary))}
            {oddal && strzalka(0, 196, 0, 140, zloto)}
            {szereg(2, (j) => kolo((j - 0.5) * 18 + (oddal ? 35 : 0), oddal ? 155 : 185, 6, zloto))}
            {etykieta(0, 231, 141, oddal ? "NAD⁺" : "NADH", oddal ? blekit : zloto)}
          </g>
        );
      })}
      {tekst(260, 299, "Zysk netto · 2 ATP z glikolizy", szary, 21)}
    </>,
    "Żółte kropki oznaczają pary elektronów. Liczba powstałych mleczanów wynosi " + odzyskane,
  );
});
