import {
  plansza,
  model,
  tekst,
  kolo,
  linia,
  strzalka,
  wezel,
  szary,
  blekit,
  zloto,
  fiolet,
  linie,
} from "../kit/Plansza";

// Celowo symetryczne zbocza dają dwa punkty o tym samym napięciu.
// Czas jest względny, a zakres kończy się przed hiperpolaryzacją.
function napiecie(chwila: number) {
  const odleglosc = Math.min(1, Math.abs(chwila - 50) / 40);
  return Math.round(-70 + 50 * (1 + Math.cos(Math.PI * odleglosc)));
}
const x = (czas: number) => 34 + 2.35 * czas;
const y = (mv: number) => 136 - 1.6 * mv;
const wykres = Array.from({ length: 101 }, (_, t) => x(t) + "," + y(napiecie(t))).join(" ");
export default model(0, 100, (czas) => {
  const mv = napiecie(czas);
  const wzrost = czas > 10 && czas < 50;
  const spadek = czas > 50 && czas < 90;
  const bodziec = wzrost && mv < -55;
  const wniosek = bodziec
    ? "Bodziec zbliża napięcie do progu"
    : wzrost
      ? "Na⁺ wpływa · napięcie rośnie"
      : spadek
        ? "K⁺ wypływa · napięcie spada"
        : czas === 50
          ? "Szczyt impulsu"
          : czas >= 90
            ? "Powrót do −70 mV"
            : "Napięcie spoczynkowe";
  return plansza(
    "Napięcie · " + mv + " mV",
    wniosek,
    <>
      {linia(33, y(-70), 270, y(-70), linie, 3, "6 5")}
      <polyline points={wykres} stroke={fiolet} strokeWidth={5} fill="none" />
      {linia(x(czas), y(mv), x(czas), 269, zloto, 2, "5 5")}
      {kolo(x(czas), y(mv), 9, zloto)}
      {tekst(150, 301, "czas →", szary)}
      {linia(314, 186, 487, 186, blekit, 16)}
      {tekst(398, 86, "otoczenie", blekit)}
      {tekst(398, 301, "wnętrze", blekit)}
      {((wzrost && !bodziec) || spadek) && (
        <>
          {strzalka(356, wzrost ? 115 : 258, 356, wzrost ? 258 : 115, zloto, 5)}
          {wezel(441, 186, wzrost ? "Na⁺" : "K⁺", zloto, 35)}
        </>
      )}
    </>,
    "Model pokazuje dominujący przepływ ładunku.",
  );
});
