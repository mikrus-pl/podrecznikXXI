import { plansza, model, szereg, linia, blekit, roz, bialy, wezel } from "../kit/Plansza";

export default model(1, 9, (miejsce) => {
  // Markery leżą w połowie odstępu między dozwolonymi miejscami wymiany.
  const x = 45 + 43 * miejsce;
  const geny = [152.5, 367.5] as const;
  const miedzy = x > geny[0] && x < geny[1];
  return plansza(
    "Crossing-over · po wymianie",
    miedzy ? "Nowe kombinacje · Ab i aB" : "Te same kombinacje · AB i ab",
    <>
      {szereg(4, (i) => {
        const y = 95 + i * 58;
        const wymiana = i === 1 || i === 2;
        const kolor = i < 2 ? blekit : roz;
        const drugi = i < 2 ? roz : blekit;
        return (
          <>
            <path d={"M45 " + y + "H475"} stroke={kolor} strokeWidth="13" />
            {wymiana && <path d={"M" + x + " " + y + "H475"} stroke={drugi} strokeWidth="13" />}
            {geny.map((gx, j) => {
              const pochodziZGory = wymiana && gx > x ? i >= 2 : i < 2;
              const gen = j ? "B" : "A";
              return (
                <g key={gx}>
                  {wezel(gx, y, pochodziZGory ? gen : gen.toLowerCase(), pochodziZGory ? blekit : roz, 20)}
                </g>
              );
            })}
          </>
        );
      })}
      {linia(x, 122, x, 242, bialy, 3, "6 6")}
    </>,
    "Kreska wyznacza miejsce wymiany na dwóch środkowych chromatydach.",
  );
});
