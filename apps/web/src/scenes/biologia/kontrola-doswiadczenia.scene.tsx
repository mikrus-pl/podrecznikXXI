import { plansza, model, szereg, tekst, kolo, prostokat, krzywa, blekit, zloto, mieta } from "../kit/Plansza";
export default model(0, 2, (etap, { rowne }) => {
  if (typeof rowne !== "boolean") throw Error("Nie wybrano oświetlenia");
  const ile = etap === 2 ? 3 : 1;
  const roznice = (etap === 0 ? 1 : 0) + (rowne ? 0 : 1);
  return plansza(
    ile === 1 ? "Po jednej roślinie" : "Po trzy niezależne doniczki",
    roznice === 2
      ? "Dwie różnice · nie da się rozdzielić"
      : roznice === 0
        ? "Brak różnicy między warunkami"
        : rowne
          ? "Badamy wpływ ilości wody"
          : "Badamy wpływ światła",
    <>
      {szereg(2, (i) => {
        const jasno = !i || rowne;
        return (
          <g transform={"translate(" + (136 + i * 248) + " 0)"}>
            {kolo(0, 98, jasno ? 27 : 11, zloto)}
            {tekst(0, 151, jasno ? "więcej światła" : "mniej światła", zloto)}
            {szereg(ile, (j) => (
              <g transform={"translate(" + (ile === 3 ? (j - 1) * 65 : 0) + " 0)"}>
                {krzywa("M0 217V180M0 193L-15 186M0 201L17 188", mieta, 5)}
                {prostokat(-24, 214, 48, 33, "#c27954", 6)}
              </g>
            ))}
            {tekst(0, 286, (i && !etap ? 20 : 40) + " ml na doniczkę", blekit, 20)}
          </g>
        );
      })}
    </>,
  );
});
