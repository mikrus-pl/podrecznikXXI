import { useScene } from "../kit/context";
import { plansza, szereg, tekst, kolo, linia, blekit, roz, zloto } from "../kit/Plansza";

export default function OstroscObrazu() {
  const {
    state: { wartosc, wypuklosc },
  } = useScene();
  if (
    (wartosc !== 0 && wartosc !== 1 && wartosc !== 2) ||
    typeof wypuklosc !== "number" ||
    !Number.isInteger(wypuklosc) ||
    wypuklosc < 0 ||
    wypuklosc > 10
  )
    throw new Error("Niepoprawna odległość lub wypukłość.");
  // Model cienkiej soczewki. Nachylenie promienia padającego jest proporcjonalne
  // do odwrotności odległości przedmiotu. Stały odstęp soczewka–siatkówka.
  const soczewka = 216,
    siatkowka = 438,
    odstep = siatkowka - soczewka;
  const wysokosc = 56;
  const rozbieznosc = (wartosc * 4) / 10;
  const blad = rozbieznosc - wypuklosc / 10;
  const rozmycie = Math.abs(blad) * wysokosc;
  const wynik =
    blad === 0
      ? "Ostro · jeden punkt na siatkówce"
      : blad < 0
        ? "Przecięcie przed siatkówką"
        : "Promienie jeszcze się nie spotkały";
  return plansza(
    ["Punkt daleki", "Punkt bliższy", "Punkt najbliższy"][wartosc]!,
    wynik,
    <>
      {tekst(soczewka, 85, "soczewka", blekit)}
      {tekst(425, 85, "siatkówka", roz)}
      <ellipse
        cx={soczewka}
        cy="190"
        rx={17 + 3.1 * wypuklosc}
        ry="87"
        fill="#204b63"
        stroke={blekit}
        strokeWidth="3"
      />
      {linia(siatkowka, 111, siatkowka, 269, roz, 7)}
      {kolo(siatkowka, 190, Math.max(4, rozmycie), zloto + "50")}
      {szereg(2, (i) => {
        const h = i ? wysokosc : -wysokosc;
        const yStart = 190 + h * (1 - ((soczewka - 28) * rozbieznosc) / odstep);
        return (
          <>
            {linia(28, yStart, soczewka, 190 + h, zloto)}
            {linia(soczewka, 190 + h, siatkowka, 190 + h * blad, zloto)}
            {kolo(siatkowka, 190 + h * blad, 5, zloto)}
          </>
        );
      })}
    </>,
    "Wypukłość w skali umownej wynosi " + wypuklosc + ".",
  );
}
