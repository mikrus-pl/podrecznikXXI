import { useScene } from "../kit/context";
import { plansza, szereg, etykieta, wezel, tekst, linia, blekit, zloto, roz, szary, zielen } from "../kit/Plansza";

export default function BilansOctanow() {
  const {
    state: { wartosc: ladunek, aniony },
  } = useScene();
  if (typeof ladunek !== "number" || typeof aniony !== "number") throw new Error("Brak ustawień bilansu.");
  const suma = ladunek - aniony;
  const kation = ["Na⁺", "Ca²⁺", "Al³⁺"][ladunek - 1]!;
  const wzor = ["CH₃COONa", "(CH₃COO)₂Ca", "(CH₃COO)₃Al"][ladunek - 1]!;
  return plansza(
    "Ile anionów CH₃COO⁻ dodać?",
    suma === 0 ? "Ładunek 0 · " + wzor : "Ładunek razem · " + (suma > 0 ? "+" : "") + suma,
    <>
      {wezel(93, 177, kation, roz, 52)}
      {szereg(Math.max(ladunek, aniony), (i) => {
        const y = 164 + (i - (Math.max(ladunek, aniony) - 1) / 2) * 55;
        return (
          <>
            {i < ladunek && wezel(191, y, "+", roz, 19)}
            {i < aniony && etykieta(374, y, 172, "CH₃COO⁻", blekit)}
            {i < Math.min(ladunek, aniony) ? linia(220, y, 274, y, zielen, 5) : tekst(248, y + 8, "?", zloto, 26)}
          </>
        );
      })}
      {tekst(260, 301, "+" + ladunek + " − " + aniony + " = " + suma, szary)}
    </>,
    kation + " oraz liczba anionów octanowych " + aniony,
  );
}
