import { plansza, model, szereg, tekst, kolo, linia, prostokat, linie, blekit, zloto, mieta } from "../kit/Plansza";
export default model(
  0,
  100,
  (droga, { duza }) => {
    if (typeof duza !== "boolean") throw Error("Brak rozmiaru drobiny");
    const cel = 89 + 3.42 * droga;
    const x = duza ? Math.min(cel, 174) : cel;
    return plansza(
      "Kanał między komórkami",
      x < cel
        ? "Za duża, żeby przejść"
        : x > 310
          ? "Drobina dotarła do B"
          : x >= 210
            ? "Wciąż w cytoplazmie"
            : "Drobina w komórce A",
      <>
        {prostokat(36, 79, 448, 206, "#123934", 22)}
        {szereg(2, (i) => (
          <g transform={"translate(0 " + (i ? 364 : 0) + ") scale(1 " + (i ? -1 : 1) + ")"}>
            {prostokat(210, 79, 100, 74, linie, 0)}
            {szereg(2, (j) => linia(210 + 100 * j, 79, 210 + 100 * j, 153, blekit, 5))}
            {linia(210, 153, 310, 153, blekit, 5)}
          </g>
        ))}
        {linia(89, 182, 431, 182, mieta, 2, "4 7")}
        {linia(89, 182, x, 182, zloto, 3)}
        {kolo(x, 182, duza ? 40 : 12, zloto)}
        {tekst(124, 260, "komórka A", mieta, 20)}
        {tekst(401, 260, "komórka B", mieta, 20)}
      </>,
    );
  },
  5,
);
