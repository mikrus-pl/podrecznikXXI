import {
  plansza,
  model,
  tekst,
  linia,
  prostokat,
  liczba,
  kolo,
  szary,
  roz,
  blekit,
  linie,
  mieta,
} from "../kit/Plansza";
export default model(0, 20, (procent) => {
  const q = procent / 100;
  const liczebnosc = 2500 * q * q;
  const bok = procent * 10;
  const c = procent === 6 ? mieta : roz;
  return plansza(
    "Kwadrat aa · powiększenie do 20%",
    procent === 6 ? "Trafiasz w cel · 9 osobników aa" : "2500 × " + liczba(q) + "² = " + liczba(liczebnosc),
    <>
      {prostokat(61, 74, 200, 200, "#212536", 0, linie)}
      {prostokat(61, 274 - bok, bok, bok, "#944965", 0)}
      {prostokat(61, 214, 60, 60, "none", 0, blekit)}
      {linia(61, 274 - bok, 61 + bok, 274 - bok, c, 4)}
      {kolo(61 + bok, 274 - bok, 5, c)}
      {tekst(58, 304, "0", szary, 18)}
      {tekst(254, 304, "20%", szary, 18)}
      {tekst(383, 100, "bok · q", szary)}
      {tekst(383, 139, procent + "%", c, 28)}
      {tekst(383, 192, "pole · q²", szary)}
      {tekst(383, 229, liczba(100 * q * q) + "%", c, 28)}
      {tekst(383, 288, "cel · 9 z 2500", blekit, 20)}
    </>,
    "Niebieski obrys to pole dla dziewięciu osobników. Wynik wynosi " + liczba(liczebnosc),
  );
});
