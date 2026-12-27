import { plansza, model, szereg, tekst, kolo, wezel, zloto, mieta } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Roślina okrytonasienna",
    ["Dwa niezależne połączenia", "Zygota · n + n = 2n", "Bielmo · 2n + n = 3n"][etap]!,
    <>
      {szereg(2, (i) => (
        <g transform={"translate(" + (136 + i * 246) + " 0)"}>
          {kolo(0, 193, 85, "#123636", mieta)}
          {szereg(i + 1, (j) => wezel(j * 62 - i * 31, 219, "n", mieta))}
          {wezel(0, etap > i ? 151 : 79, "n", zloto)}
          {tekst(0, 306, etap > i ? (i ? "bielmo" : "zygota") : i ? "centralna" : "jajowa")}
        </g>
      ))}
    </>,
  );
});
