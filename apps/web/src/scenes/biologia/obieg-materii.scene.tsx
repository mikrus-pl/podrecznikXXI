import { plansza, model, tekst, kolo, linia, prostokat, szereg, szary, blekit, zloto, mieta } from "../kit/Plansza";
export default model(0, 12, (osad) =>
  plansza(
    "Węgiel w dopływie · 12 porcji",
    12 - osad + " + " + osad + " = 12 porcji węgla",
    <>
      {prostokat(27, 188, 466, 114, "#163b57", 16, blekit)}
      {tekst(260, 89, "CO₂ · " + (12 - osad), szary)}
      {tekst(260, 280, "Biomasa · " + osad, mieta)}
      {szereg(12, (i) => {
        const x = 51 + i * 38;
        return (
          <>
            {linia(x, 142, x, 211, szary, 1, "3 6")}
            {kolo(x, 128, 12, i < osad ? "none" : zloto, szary)}
            {kolo(x, 224, 12, i < osad ? zloto : "none", szary)}
          </>
        );
      })}
    </>,
    "W CO₂ jest " + (12 - osad) + " porcji, w biomasie " + osad,
  ),
);
