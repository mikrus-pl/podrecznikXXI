import { useScene } from "../kit/context";
import {
  plansza,
  szereg,
  tekst,
  kolo,
  krzywa,
  strzalka,
  linie,
  szary,
  zielen,
  blekit,
  roz,
  zloto,
} from "../kit/Plansza";

// Kropki oznaczają wyłącznie kierunek zmiany w przykładzie, bez skali klinicznej.
export default function PetlaOksytocyny() {
  const {
    state: { wartosc, bezPowrotu },
  } = useScene();
  if ((wartosc !== 0 && wartosc !== 1 && wartosc !== 2) || typeof bezPowrotu !== "boolean")
    throw new Error("Niepoprawne ustawienia pętli.");
  const koniec = wartosc === 2;
  const aktywna = !bezPowrotu && !koniec;
  const poziom = koniec ? 0 : wartosc === 1 && aktywna ? 3 : 1;
  const kolor = aktywna ? zielen : szary;
  const efekt = koniec
    ? "Ustał nacisk główki"
    : bezPowrotu
      ? "Brak wzmocnienia przez tę pętlę"
      : wartosc === 1
        ? "Silniejszy bodziec w kolejnym obiegu"
        : "Skurcz zwiększa kolejny nacisk";
  return plansza(
    "Sprzężenie zwrotne dodatnie",
    efekt,
    <>
      {["nacisk na szyjkę", "oksytocyna", "skurcz macicy"].map((nazwa, i) => {
        const y = 95 + i * 85,
          c = [blekit, zloto, roz][i]!;
        return (
          <g key={nazwa}>
            {tekst(148, y + 7, nazwa, c)}
            {szereg(3, (j) => kolo(275 + 37 * j, y, 12, j < poziom ? c : linie))}
            {i < 2 && strzalka(148, y + 22, 148, y + 59, koniec ? linie : c)}
          </g>
        );
      })}
      {krzywa("M376 265H428V207 M428 160V95H400", kolor, 4)}
      {aktywna ? (
        <>
          {krzywa("M428 207V160", kolor, 4)}
          {strzalka(402, 95, 374, 95, kolor)}
        </>
      ) : (
        krzywa("M414 170L442 198M442 170L414 198", roz, 5)
      )}
    </>,
    "Kropki pokazują względną siłę sygnału. " + (aktywna ? "Pętla się zamyka." : "Pętla jest przerwana."),
  );
}
