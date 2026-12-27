import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  prostokat,
  wezel,
  etykieta,
  szary,
  blekit,
  zloto,
  zielen,
  linie,
} from "../kit/Plansza";

export default model(0, 6, (plan, { odnowa }) => {
  if (typeof odnowa !== "boolean") throw new Error("Błędny bilans ATP");
  const wykonano = odnowa ? plan : Math.min(plan, 3);
  return plansza(
    odnowa ? "Odnowa z energią z oddychania" : "Brak odnowy ATP",
    plan === 0 ? "Stan początkowy · 3 ATP" : "Wykonane cykle · " + wykonano + " z " + plan,
    <>
      {szereg(3, (i) => {
        const rozpad = i < wykonano && !odnowa;
        return (
          <g transform={"translate(0 " + (92 + i * 63) + ")"}>
            {etykieta(89, 0, 111, rozpad ? "ADP" : "ATP", rozpad ? szary : zielen)}
            {linia(194, 0, rozpad ? 275 : 356, 0, szary, 6)}
            {szereg(3, (j) =>
              wezel(194 + j * 81 + (rozpad && j === 2 ? 90 : 0), 0, "P", j === 2 ? zloto : blekit, 22),
            )}
            {rozpad && tekst(356, 8, "+")}
          </g>
        );
      })}
      {szereg(6, (i) => prostokat(41 + i * 74, 273, 66, 21, i < wykonano ? zielen : i < plan ? szary : linie, 6))}
    </>,
    "P oznacza resztę fosforanową. ATP w puli po pracy: " + (odnowa ? 3 : 3 - wykonano) + ".",
  );
});
