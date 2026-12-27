import { useScene } from "../kit/context";
import { plansza, tekst, linia, krzywa, kolo, roz, zloto, mieta, szary, linie, tlo } from "../kit/Plansza";

// Obie drogi zaczynają się w tym samym fragmencie nabłonka.
// Postęp opisuje położenie znacznika na schemacie, a nie czas transportu.
function trasa(limfa: boolean, wybrana: boolean) {
  const kolor = limfa ? mieta : roz;
  const cel = limfa ? "krew żylna" : "wątroba";
  const opis = limfa ? "limfa" : "krew";
  return (
    <>
      <g transform={"translate(260 0) scale(" + (limfa ? 1 : -1) + " 1)"}>
        {krzywa("M60 126V236H151", wybrana ? kolor : linie, 19)}
        {wybrana && krzywa("M137 231L145 236L137 241", tlo, 3)}
      </g>
      {tekst(limfa ? 416 : 104, 169, opis, wybrana ? kolor : szary)}
      {tekst(limfa ? 410 : 110, 290, cel, wybrana ? kolor : szary, 21)}
    </>
  );
}
function znacznik(skladnik: 0 | 1 | 2, postep: number) {
  const x = Math.min(postep / 30, 1) * 60 + (Math.max(postep - 70, 0) * 91) / 30;
  const y = 76 + Math.min(postep / 30, 1) * 50 + Math.min(Math.max(postep - 30, 0) / 40, 1) * 110;
  return (
    <g transform={"translate(" + (260 + (skladnik === 2 ? x : -x)) + " " + y + ")"}>
      {skladnik === 1
        ? krzywa("M0 -14L14 0L0 14L-14 0Z", tlo, 3, zloto)
        : kolo(0, 0, skladnik === 2 ? 18 : 12, zloto, tlo, 3)}
      {skladnik === 2 && kolo(0, 0, 10, tlo, zloto, 2)}
    </g>
  );
}
export default function DrogiWchlaniania() {
  const {
    state: { wartosc, droga },
  } = useScene();
  if (
    (wartosc !== 0 && wartosc !== 1 && wartosc !== 2) ||
    typeof droga !== "number" ||
    !Number.isFinite(droga) ||
    droga < 0 ||
    droga > 100
  )
    throw new Error("Błędna trasa wchłaniania.");
  const limfa = wartosc === 2;
  return plansza(
    ["Glukoza", "Aminokwas", "Chylomikron"][wartosc]!,
    droga === 0
      ? "Przesuń znacznik z nabłonka"
      : droga < 30
        ? "W drodze do naczynia"
        : limfa
          ? "Limfa prowadzi do krwi żylnej"
          : "Żyła wrotna prowadzi do wątroby",
    <>
      {krzywa("M46 203H155V159C155 45 365 45 365 159V203H474", szary, 8)}
      {tekst(419, 95, "nabłonek", szary)}
      {linia(337, 105, 362, 89, szary, 2)}
      {trasa(false, !limfa)}
      {trasa(true, limfa)}
      {znacznik(wartosc, droga)}
    </>,
    "Znacznik przebył " + droga + "% drogi. " + (limfa ? "Droga limfatyczna" : "Droga krwionośna"),
  );
}
