import { plansza, model, szereg, kolo, tlo, linie, roz } from "../kit/Plansza";

export default model(3, 5, (ph) => {
  const n = 10 ** (5 - ph);
  return plansza(
    "pH " + ph + " · jony H₃O⁺",
    n + " × stężenie przy pH 5",
    <>
      {szereg(100, (i) =>
        kolo(152 + (i % 10) * 24, 79 + Math.floor(i / 10) * 24, 9, i < n ? roz : tlo, i < n ? roz : linie, 1),
      )}
    </>,
  );
});
