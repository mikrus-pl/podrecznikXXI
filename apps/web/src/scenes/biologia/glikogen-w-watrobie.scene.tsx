import {
  plansza,
  model,
  szereg,
  tekst,
  kolo,
  linia,
  strzalka,
  prostokat,
  tlo,
  linie,
  roz,
  zloto,
  blekit,
} from "../kit/Plansza";
const magazyn = [
  [364, 201],
  [364, 154],
  [407, 154],
  [450, 154],
] as const;
export default model(0, 8, (krok) => {
  const przeniesione = krok <= 4 ? krok : 8 - krok;
  const magazynowanie = krok < 4;
  return plansza(
    krok === 4 ? "Zapas glikogenu" : magazynowanie ? "Po posiłku · insulina" : "Między posiłkami · glukagon",
    "Razem · " + (6 - przeniesione) + " + " + (4 + przeniesione) + " = 10 jednostek",
    <>
      {prostokat(34, 107, 148, 177, "#512337", 32, roz)}
      {prostokat(287, 107, 200, 177, "#513a2a", 43, zloto)}
      {tekst(108, 89, "krew", roz)}
      {tekst(388, 89, "wątroba", zloto)}
      {krok !== 4 && strzalka(magazynowanie ? 190 : 278, 194, magazynowanie ? 278 : 190, 194)}
      {szereg(6, (i) =>
        kolo(
          79 + (i % 2) * 56,
          148 + Math.floor(i / 2) * 45,
          14,
          i >= 6 - przeniesione ? linie : i < 2 ? zloto : blekit,
          tlo,
        ),
      )}
      {linia(321, 242, 450, 242, zloto, 6)}
      {szereg(przeniesione, (i) => {
        const [x, y] = magazyn[i]!;
        const [px, py] = i === 0 ? ([364, 242] as const) : magazyn[i - 1]!;
        return linia(px, py, x, y, blekit, 5);
      })}
      {szereg(4, (i) => kolo(321 + 43 * i, 242, 15, zloto, tlo))}
      {szereg(przeniesione, (i) => kolo(magazyn[i]![0], magazyn[i]![1], 15, blekit, tlo))}
    </>,
    "Błękit wyróżnia jednostki przenoszone między krwią a glikogenem.",
  );
});
