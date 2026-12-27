import { plansza, model, szereg, tekst, kolo, liczba, szary, linie, blekit } from "../kit/Plansza";

export default model(0, 120, (odzyskane) => {
  return plansza(
    "180 l · 120 równych porcji",
    "Pozostaje " + liczba(180 - odzyskane * 1.5) + " l",
    <>
      {szereg(120, (i) =>
        kolo(64 + (i % 15) * 28, 82 + 25 * Math.floor(i / 15), 9, i < odzyskane ? linie : blekit),
      )}
      {tekst(260, 300, "Wróciło do krwi · " + liczba(1.5 * odzyskane) + " l", szary)}
    </>,
  );
});
