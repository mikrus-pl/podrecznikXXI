import { plansza, model, szereg, tekst, prostokat, szary, tlo, linie, zielen, blekit, zloto } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  return plansza(
    "Aa × Aa",
    etap === 1 ? "Aa · 2 z 4 = 50%" : (etap ? "aa" : "AA") + " · 1 z 4 = 25%",
    <>
      {szereg(2, (i) => (
        <>
          {tekst(236 + i * 111, 91, i ? "a" : "A", zloto)}
          {tekst(128, 158 + i * 99, i ? "a" : "A", blekit)}
        </>
      ))}
      {szereg(4, (i) => {
        const x = i % 2,
          y = Math.floor(i / 2),
          hit = x + y === etap;
        return (
          <>
            {prostokat(184 + x * 111, 107 + y * 99, 104, 89, hit ? "#304535" : tlo, 12, hit ? zielen : linie)}
            {tekst(236 + x * 111, 160 + y * 99, ["AA", "Aa", "aa"][x + y]!, hit ? zielen : szary, 28)}
          </>
        );
      })}
    </>,
  );
});
