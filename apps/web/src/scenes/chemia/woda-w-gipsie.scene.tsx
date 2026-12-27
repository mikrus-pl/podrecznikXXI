import { plansza, model, szereg, kolo, wezel, etykieta, tlo, linie, blekit, zloto, mieta } from "../kit/Plansza";

export default model(0, 2, (etap, { pary }) => {
  if (typeof pary !== "number") throw new Error("Brak liczby par w gipsie.");
  const sol = pary * 2,
    woda = etap === 1 ? pary : pary * 4;
  const rachunek = etap === 2 ? "(" + pary + " + " + pary * 3 + ")" : String(woda);
  return plansza(
    etap === 1 ? "CaSO₄ · ½ H₂O" : "CaSO₄ · 2 H₂O",
    rachunek + " ÷ " + sol + " = " + (etap === 1 ? "½" : "2"),
    <>
      {szereg(pary, (i) => (
        <g transform={"translate(" + (260 + (i - (pary - 1) / 2) * 238) + " 0)"}>
          {szereg(2, (j) => etykieta(-53 + 106 * j, 105, 95, "CaSO₄", zloto))}
          {szereg(4, (j) => {
            const x = -53 + (j % 2) * 106,
              y = 178 + 77 * Math.floor(j / 2);
            if (etap === 1 && j > 0) return kolo(x, y, 33, tlo, linie);
            return wezel(x, y, "H₂O", etap === 2 && j > 0 ? mieta : blekit, 33);
          })}
        </g>
      ))}
      {pary === 2 && <path d="M260 72V293" stroke={linie} strokeDasharray="5 6" strokeWidth="3" />}
    </>,
    "Liczba jednostek CaSO₄ wynosi " + sol + ", liczba cząsteczek wody wynosi " + woda + ".",
  );
});
