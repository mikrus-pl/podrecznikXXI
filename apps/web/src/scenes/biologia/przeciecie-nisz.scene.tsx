import { plansza, model, szereg, tekst, prostokat, linie, blekit, zloto, mieta, szary } from "../kit/Plansza";
export default model(0, 2, (etap, { woda }) => {
  if (typeof woda !== "number" || !Number.isInteger(woda) || woda < 0 || woda > 6)
    throw Error("Nieprawidłowy zasięg wilgoci");
  const wspolne = "ABCDEF".slice(2, woda);
  return plansza(
    "Sześć miejsc na zboczu",
    [
      "Dość ciepło · C D E F",
      "Dość wilgotno · " + woda + " z 6",
      wspolne ? "Oba warunki · " + [...wspolne].join(" ") : "Brak wspólnego miejsca",
    ][etap]!,
    <>
      {szereg(6, (i) => (
        <g transform={"translate(" + (75 + i * 74) + " 0)"}>
          {tekst(0, 96, "ABCDEF".charAt(i))}
          {szereg(2, (j) => {
            const ukryte = j === 0 ? etap === 1 : etap === 0;
            const spelnia = j === 0 ? i >= 2 : i < woda;
            return (
              <>
                {prostokat(-27, 122 + j * 76, 54, 55, !ukryte && spelnia ? (j ? blekit : mieta) : linie)}
                {tekst(
                  0,
                  159 + j * 76,
                  ukryte ? "?" : spelnia ? "✓" : "–",
                  !ukryte && spelnia ? "#102138" : szary,
                  25,
                )}
              </>
            );
          })}
          {etap === 2 && i >= 2 && i < woda && prostokat(-32, 114, 64, 146, "none", 10, zloto)}
        </g>
      ))}
      {tekst(131, 298, "temperatura", mieta, 20)}
      {tekst(388, 298, "wilgotność", blekit, 20)}
    </>,
  );
});
