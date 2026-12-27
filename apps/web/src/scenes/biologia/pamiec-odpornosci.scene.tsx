import { plansza, model, tekst, strzalka, linia, kolo, szary, blekit, zloto, mieta } from "../kit/Plansza";

// Umowne krzywe. Ten sam przebieg służy do narysowania linii i odczytu różnicy.
function odpowiedz(czas: number, ponowna: boolean) {
  const odStartu = Math.max(0, czas - (ponowna ? 5 : 25));
  const doSzczytu = ponowna ? 40 : 35;
  const poczatek = Math.min(1, odStartu / doSzczytu);
  const zanik = Math.exp(-Math.max(0, odStartu - doSzczytu) / (ponowna ? 105 : 45));
  return (((ponowna ? 155 : 70) * (1 - Math.cos(poczatek * Math.PI))) / 2) * zanik;
}
const x = (czas: number) => 58 + czas * 4.05;
const y = (czas: number, ponowna: boolean) => 258 - odpowiedz(czas, ponowna);
const krzywe = [false, true].map((ponowna) =>
  Array.from({ length: 101 }, (_, t) => x(t) + "," + y(t, ponowna)).join(" "),
);
export default model(0, 100, (czas) => {
  const pierwsza = y(czas, false),
    kolejna = y(czas, true);
  const wniosek =
    czas <= 5
      ? "Przed wzrostem liczby przeciwciał"
      : czas <= 25
        ? "Wzrost tylko po kolejnym kontakcie"
        : "Porównaj odstęp między punktami";
  return plansza(
    "Ilość przeciwciał · schemat",
    wniosek,
    <>
      {tekst(151, 79, "pierwszy kontakt", blekit, 20)}
      {tekst(372, 79, "kolejny kontakt", zloto, 20)}
      {strzalka(54, 269, 488, 269, szary, 3)}
      {strzalka(54, 269, 54, 93, szary, 3)}
      {linia(x(czas), 98, x(czas), 267, szary, 1.7, "4 6")}
      {krzywe.map((points, i) => (
        <polyline key={i} points={points} fill="none" stroke={i ? zloto : blekit} strokeWidth="4" />
      ))}
      {linia(x(czas), pierwsza, x(czas), kolejna, mieta, 5)}
      {kolo(x(czas), pierwsza, 9, blekit)}
      {kolo(x(czas), kolejna, pierwsza === kolejna ? 5 : 9, zloto)}
      {tekst(263, 302, "czas od kontaktu", szary)}
    </>,
    "Niebieska krzywa pokazuje pierwszy kontakt, żółta kolejny.",
  );
});
