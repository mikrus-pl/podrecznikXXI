import { plansza, model, szereg, tekst, linia, prostokat, blekit, roz, zloto, szary, bialy } from "../kit/Plansza";

export default model(0, 14, (blysk) => {
  const po = 14 - blysk;
  const najdluzszy = Math.max(blysk, po);
  const pozycja = 50 + 30 * blysk;
  const start = blysk >= po ? 50 : pozycja;
  return plansza(
    "Roślina krótkiego dnia",
    najdluzszy > 10 ? "Ponad 10 h · sygnał do kwitnienia" : "Najwyżej 10 h · brak sygnału",
    <>
      {tekst(78, 83, "zmrok", zloto)}
      {tekst(442, 83, "świt", zloto)}
      {tekst(260, 83, blysk + " h + " + po + " h", blekit)}
      {prostokat(50, 103, 420, 39, "#244668", 5)}
      {prostokat(start, 103, najdluzszy * 30, 39, blekit, 5)}
      {linia(pozycja, 95, pozycja, 150, roz, 7)}
      {szereg(8, (i) => tekst(50 + 60 * i, 177, i * 2, szary, 19))}
      {tekst(260, 217, "Najdłużej bez przerwy · " + najdluzszy + " h", blekit, 21)}
      {linia(50, 248, 350, 248, bialy, 4)}
      {linia(50, 239, 50, 257, bialy, 3)}
      {linia(350, 239, 350, 257, bialy, 3)}
      {tekst(200, 289, "próg · 10 h", bialy, 21)}
    </>,
    "Błysk po " + blysk + " h. Najdłuższy odcinek ciemności ma " + najdluzszy + " h.",
  );
});
