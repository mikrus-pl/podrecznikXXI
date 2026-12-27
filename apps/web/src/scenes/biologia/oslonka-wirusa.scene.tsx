import { plansza, model, szereg, kolo, linia, krzywa, tekst, blekit, zloto, fiolet } from "../kit/Plansza";

function czastka(kapsyd: boolean, oslonka: boolean) {
  return (
    <>
      {oslonka && (
        <>
          {kolo(0, 0, 102, "#173346", blekit, 7)}
          {szereg(16, (i) => (
            <g transform={"rotate(" + 22.5 * i + ")"}>
              {linia(0, -102, 0, -118, blekit)}
              {kolo(0, -118, 5, blekit)}
            </g>
          ))}
        </>
      )}
      {kapsyd &&
        szereg(12, (i) => <g transform={"rotate(" + 30 * i + ")"}>{kolo(0, -72, 18, "#443762", fiolet)}</g>)}
      {krzywa("M-37 -13Q-13 -69 12 -14T34 4Q1 54 -12 10T-28 28", zloto, 6)}
    </>
  );
}
export default model(0, 2, (etap) => {
  return plansza(
    etap === 2 ? "Dwa typy wirionów" : "Od środka cząstki",
    ["Genom", "Genom + kapsyd", "W obu przypadkach jest kapsyd"][etap]!,
    <>
      {etap < 2 ? (
        <g transform="translate(260 178)">{czastka(etap === 1, false)}</g>
      ) : (
        szereg(2, (i) => (
          <g transform={"translate(" + (136 + 248 * i) + " 167)"}>
            <g transform="scale(.84)">{czastka(true, i === 1)}</g>
            {tekst(0, 137, i ? "z osłonką" : "bez osłonki", i ? blekit : fiolet)}
          </g>
        ))
      )}
    </>,
  );
});
