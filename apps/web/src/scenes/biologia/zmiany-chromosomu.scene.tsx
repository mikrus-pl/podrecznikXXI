import { plansza, model, tekst, strzalka, prostokat, tlo, blekit, roz, zloto, fiolet, mieta } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  const wynik = ["ABDE", "ABCCDE", "ADCBE"][etap]!;
  return plansza(
    "Fragmenty chromosomu",
    ["Utrata jednego odcinka", "Dodatkowa kopia C", "Te same części w innej kolejności"][etap]!,
    <>
      {["ABCDE", wynik].map((s, j) => (
        <g key={j} transform={"translate(260 " + (117 + 131 * j) + ")"}>
          {[...s].map((t, i) => {
            const x = (i - (s.length - 1) / 2) * 74,
              c = [blekit, mieta, zloto, roz, fiolet]["ABCDE".indexOf(t)]!;
            return (
              <g key={i} transform={"translate(" + x + " 0)"}>
                {prostokat(-34, -34, 68, 68, tlo, 8, c)}
                {tekst(0, 0, t, c)}
                <g transform={"scale(" + (j && etap === 2 && i > 0 && i < 4 ? -1 : 1) + " 1)"}>
                  {strzalka(-19, 17, 19, 17, c, 2)}
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </>,
  );
});
