import { plansza, model, szereg, linia, wezel, bialy, szary, zielen, blekit } from "../kit/Plansza";

export default model(0, 4, (podstawienia) => {
  return plansza(
    ["CH₄", "CH₃Cl", "CH₂Cl₂", "CHCl₃", "CCl₄"][podstawienia]!,
    "Przy węglu · " + (4 - podstawienia) + " H i " + podstawienia + " Cl",
    <>
      {szereg(4, (i) => {
        const x = 260 + 135 * Math.sin((i * Math.PI) / 2),
          y = 183 - 96 * Math.cos((i * Math.PI) / 2);
        return (
          <>
            {linia(260, 183, x, y, szary, 5)}
            {wezel(x, y, i < podstawienia ? "Cl" : "H", i < podstawienia ? zielen : blekit, 29)}
          </>
        );
      })}
      {wezel(260, 183, "C", bialy, 36)}
    </>,
  );
});
