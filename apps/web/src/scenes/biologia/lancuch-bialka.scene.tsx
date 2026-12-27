import { plansza, model, linia, wezel, szary, blekit, roz, zloto, liczba, tekst } from "../kit/Plansza";

export default model(
  0,
  90,
  (kat) => {
    const rad = (kat * Math.PI) / 180;
    const krok = 58;
    const przesuniecie = 3 * krok * Math.sin(rad);
    const punkty = Array.from({ length: 8 }, (_, i) => {
      const strona = i < 4 ? -1 : 1;
      const odSrodka = i < 4 ? 3 - i : i - 4;
      return [
        260 + strona * krok * (0.5 + odSrodka * Math.cos(rad)),
        166 + przesuniecie / 2 - odSrodka * krok * Math.sin(rad),
      ] as const;
    });
    const odleglosc = 1 + 6 * Math.cos(rad);
    const y = punkty[0]![1];
    return plansza(
      "Długość po łańcuchu · 7",
      "Odległość wprost · " + liczba(Math.round(100 * odleglosc) / 100),
      <>
        <polyline points={punkty.join(" ")} stroke={szary} strokeWidth="6" fill="none" />
        {kat > 0 && linia(punkty[0]![0], y, punkty[7]![0], y, zloto, 3, "4 5")}
        {punkty.map(([x, py], i) => (
          <g key={i}>{wezel(x, py, String(i + 1), i === 0 ? roz : i === 7 ? zloto : blekit, 20)}</g>
        ))}
        {tekst(260, 303, "Długość jednego odcinka · 1", szary, 19)}
      </>,
    );
  },
  5,
);
