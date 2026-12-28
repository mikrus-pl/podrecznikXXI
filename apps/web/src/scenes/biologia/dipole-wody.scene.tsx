import { Material } from "../kit/Material";
import { plansza, model, tekst, linia, kolo, szary, blekit, roz, zloto } from "../kit/Plansza";

function woda(x: number, wPrawo: boolean, ladunki: boolean) {
  const kierunek = wPrawo ? 1 : -1;
  return (
    <g transform={"translate(" + x + " 192)"}>
      {linia(0, 0, kierunek * 91, 0, szary, 9)}
      {linia(0, 0, -23 * kierunek, -88, szary, 9)}
      <Material rodzaj="kula" barwy={["#c23e70", "#80294f", "#391832"]}>
        {(tlen) => kolo(0, 0, 34, tlen, roz)}
      </Material>
      <Material rodzaj="kula" barwy={["#217897", "#18465f", "#111f34"]}>
        {(wodor) => (
          <>
            {kolo(kierunek * 91, 0, 25, wodor, blekit)}
            {kolo(-23 * kierunek, -88, 25, wodor, blekit)}
          </>
        )}
      </Material>
      {tekst(0, 8, "O", undefined, 23, 700)}
      {tekst(kierunek * 91, 8, "H", undefined, 22, 700)}
      {tekst(-23 * kierunek, -80, "H", undefined, 22, 700)}
      {ladunki && (
        <>
          {tekst(0, 65, "δ−", roz)}
          {tekst(91 * kierunek, 55, "δ+", blekit)}
          {tekst(36 * kierunek, -79, "δ+", blekit)}
        </>
      )}
    </g>
  );
}
export default model(0, 3, (widok) => {
  const dwie = widok >= 2;
  const bokiHH = widok === 2;
  return plansza(
    "Woda · H₂O",
    [
      "Cząsteczka ma kształt kątowy",
      "Dwa bieguny jednej cząsteczki",
      "Dwa dodatnie końce się odpychają",
      "Wiązanie wodorowe między H i O",
    ][widok]!,
    <>
      {widok === 3 && linia(208, 192, 365, 192, zloto, 4, "6 9")}
      {woda(dwie ? 107 : 224, true, widok > 0)}
      {dwie && woda(bokiHH ? 441 : 365, !bokiHH, true)}
    </>,
  );
});
