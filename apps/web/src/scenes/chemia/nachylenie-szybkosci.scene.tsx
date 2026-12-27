import { plansza, model, szereg, tekst, kolo, linia, prostokat, blekit, szary, zloto, linie } from "../kit/Plansza";

const pomiary = [0, 18, 31, 40, 46, 49, 50];
const x = (i: number) => 68 + 64 * i;
const y = (mmol: number) => 258 - 3.5 * mmol;

export default model(1, 6, (sekunda) => {
  const start = pomiary[sekunda - 1]!,
    koniec = pomiary[sekunda]!;
  const przyrost = koniec - start;
  return plansza(
    "Produkt · ilość w mmol",
    "(" + koniec + " − " + start + ") mmol / 1 s = " + przyrost + " mmol/s",
    <>
      {prostokat(x(sekunda - 1), 72, 64, 186, zloto + "16", 0)}
      {szereg(6, (i) => (
        <>
          {tekst(35, y(10 * i) + 6, 10 * i, szary, 18)}
          {linia(68, y(10 * i), 452, y(10 * i), linie, 1)}
        </>
      ))}
      {linia(68, 71, 68, 258, szary)}
      {linia(68, 258, 473, 258, szary)}
      {szereg(7, (i) => (
        <>
          {i > 0 && linia(x(i - 1), y(pomiary[i - 1]!), x(i), y(pomiary[i]!), blekit, 4)}
          {tekst(x(i), 294, i, i === sekunda || i === sekunda - 1 ? zloto : szary, 19)}
          {kolo(x(i), y(pomiary[i]!), 4, blekit)}
        </>
      ))}
      {linia(x(sekunda - 1), y(start), x(sekunda), y(start), zloto, 3)}
      {linia(x(sekunda), y(start), x(sekunda), y(koniec), zloto, 3)}
      {szereg(2, (i) => {
        const indeks = sekunda - 1 + i,
          wartosc = pomiary[indeks]!;
        return (
          <>
            {kolo(x(indeks), y(wartosc), 6, zloto)}
            {tekst(x(indeks), y(wartosc) - 13, wartosc, zloto, 20, 650)}
          </>
        );
      })}
      {tekst(484, 294, "s", szary)}
    </>,
    "Od " + (sekunda - 1) + " do " + sekunda + " sekund.",
  );
});
