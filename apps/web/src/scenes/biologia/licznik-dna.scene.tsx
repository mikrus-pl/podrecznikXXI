import { plansza, model, szereg, kolo, linia, tlo, blekit, roz, zloto } from "../kit/Plansza";

export default model(0, 2, (faza) => {
  return plansza(
    faza === 1 ? "2 chromosomy · 4 cząsteczki DNA" : "2 chromosomy · 2 cząsteczki DNA",
    faza === 1 ? "W jednej komórce · 2n i 4c" : "W jednej komórce · 2n i 2c",
    <>
      {szereg(faza === 2 ? 2 : 1, (i) => (
        <g transform={"translate(" + (faza === 2 ? 140 + i * 240 : 260) + " 180)"}>
          {kolo(0, 0, 108, "#142638", blekit)}
          {[zloto, roz].map((c, j) => (
            <g key={j} transform={"translate(" + (j * 86 - 43) + " 0)"}>
              {szereg(faza === 1 ? 2 : 1, (k) =>
                linia(faza === 1 ? 18 - 36 * k : 0, -50, faza === 1 ? 36 * k - 18 : 0, 56, c, 15),
              )}
              {kolo(0, 0, 9, tlo, c)}
            </g>
          ))}
        </g>
      ))}
    </>,
  );
});
