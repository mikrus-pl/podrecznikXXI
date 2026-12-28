import { Material } from "../kit/Material";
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
  const poczatek = wysokosc * (1 - ((soczewka - 28) * rozbieznosc) / odstep);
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
      {linia(28, 190, siatkowka, 190, "#63627c", 1.5, "6 7")}
      <Material rodzaj="walec" barwy={["#1b577a", "#143347", "#3088a6"]}>
        {(szklo) => (
          <ellipse
            cx={soczewka}
            cy="190"
            rx={17 + 3.1 * wypuklosc}
            ry="87"
            fill={szklo}
            stroke={blekit}
            strokeWidth="3"
          />
        )}
      </Material>
      {linia(siatkowka, 111, siatkowka, 269, roz, 7)}
      {/* Przy zbyt wypukłej soczewce brzegi wiązki krzyżują się przed siatkówką. */}
      <path
        d={`M28 ${190 - poczatek}L${soczewka} ${190 - wysokosc}L${siatkowka} ${190 - wysokosc * blad}
          V${190 + wysokosc * blad}L${soczewka} ${190 + wysokosc}L28 ${190 + poczatek}Z`}
        fill={zloto}
        fillOpacity=".14"
      />
      <Material rodzaj="walec" barwy={["#ffb94b00", "#ffe192", "#ffb94b00"]}>
        {(swiatlo) => <ellipse cx={siatkowka} cy="190" rx="14" ry={rozmycie + 11} fill={swiatlo} />}
      </Material>
      {blad < 0 && kolo(soczewka + odstep / (1 - blad), 190, 5, "#fff3c0")}
      {szereg(2, (i) => {
        const h = i ? wysokosc : -wysokosc;
        const yStart = 190 + (i ? poczatek : -poczatek);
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
