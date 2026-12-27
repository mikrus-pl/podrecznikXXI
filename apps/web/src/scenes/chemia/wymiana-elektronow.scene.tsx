import { useScene } from "../kit/context";
import { plansza, szereg, kolo, prostokat, strzalka, tekst, tlo, blekit, zloto, roz, zielen } from "../kit/Plansza";

export default function BilansElektronow() {
  const {
    state: { wartosc: glin, miedz },
  } = useScene();
  if (typeof glin !== "number" || typeof miedz !== "number") throw new Error("Brak ustawień bilansu.");
  const oddane = 3 * glin,
    przyjete = 2 * miedz;
  const roznica = oddane - przyjete;
  const wynik =
    roznica === 0
      ? glin + " Al i " + miedz + " Cu²⁺ · bilans zgodny"
      : roznica > 0
        ? "Nadmiar elektronów · " + roznica
        : "Brakuje elektronów · " + -roznica;
  return plansza(
    "Dobierz liczbę jonów Cu²⁺",
    wynik,
    <>
      {tekst(260, 84, "Al · " + glin + " × 3 = " + oddane + " e⁻ do oddania", zloto)}
      {szereg(glin, (i) => prostokat(35 + 150 * i, 99, 144, 54, tlo, 13, zloto))}
      {szereg(miedz, (i) => prostokat(35 + 100 * i, 217, 94, 54, tlo, 13, blekit))}
      {szereg(Math.max(oddane, przyjete), (i) => {
        const x = 57 + 50 * i;
        return (
          <>
            {i < oddane && kolo(x, 126, 14, zloto)}
            {i < przyjete && kolo(x, 244, 14, tlo, blekit, 3)}
            {i < Math.min(oddane, przyjete)
              ? strzalka(x, 165, x, 206, zielen)
              : tekst(x, 193, i < oddane ? "!" : "?", roz, 27, 700)}
          </>
        );
      })}
      {tekst(260, 306, "Cu²⁺ · " + miedz + " × 2 = " + przyjete + " e⁻ do przyjęcia", blekit)}
    </>,
    "Glin oddaje " + oddane + " elektronów. Wybrane jony miedzi przyjmują " + przyjete + ".",
  );
}
