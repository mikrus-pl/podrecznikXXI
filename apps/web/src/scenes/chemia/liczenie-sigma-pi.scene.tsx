import {
  model,
  plansza,
  szereg,
  wezel,
  tekst,
  linia,
  blekit,
  zloto,
  fiolet,
  szary,
  tlo,
  kolo,
} from "../kit/Plansza";

export default model(0, 2, (liczbaPi) => {
  return plansza(
    ["CH₃–CH₃", "CH₂=CH₂", "HC≡CH"][liczbaPi]!,
    "Między węglami · 1 σ i " + liczbaPi + " π",
    <>
      {tekst(127, 88, "z boku", szary)}
      {tekst(388, 88, "wzdłuż osi", szary)}
      {linia(255, 73, 255, 293, "#3d4055", 2)}
      {linia(48, 200, 207, 200, blekit, 9)}
      {wezel(48, 200, "C", szary, 24)}
      {wezel(207, 200, "C", szary, 24)}
      {wezel(127, 200, "σ", blekit, 20)}
      {kolo(388, 200, 88, tlo, szary, 1)}
      {wezel(388, 200, "σ", blekit, 20)}
      {liczbaPi > 0 &&
        szereg(2, (i) => (
          <>
            <ellipse
              cx="127"
              cy={145 + i * 110}
              rx="76"
              ry="22"
              fill={zloto + "40"}
              stroke={zloto}
              strokeWidth="2"
            />
            {tekst(127, 152 + i * 110, "π₁", zloto, 20)}
            <ellipse
              cx="388"
              cy={145 + i * 110}
              rx="21"
              ry="29"
              fill={zloto + "40"}
              stroke={zloto}
              strokeWidth="2"
            />
            {tekst(388, 152 + i * 110, "π₁", zloto, 19)}
          </>
        ))}
      {liczbaPi === 2 &&
        szereg(2, (i) => (
          <>
            <ellipse
              cx={333 + i * 110}
              cy="200"
              rx="29"
              ry="21"
              fill={fiolet + "40"}
              stroke={fiolet}
              strokeWidth="2"
            />
            {tekst(333 + i * 110, 207, "π₂", fiolet, 19)}
          </>
        ))}
    </>,
    liczbaPi === 2
      ? "Dwa wzajemnie prostopadłe układy pi otaczają oś sigma."
      : "Podgląd z boku oraz wzdłuż osi wiązania węgiel–węgiel.",
  );
});
