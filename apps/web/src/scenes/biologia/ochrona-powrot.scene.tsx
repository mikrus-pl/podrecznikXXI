import { plansza, model, szereg, tekst, kolo, strzalka, prostokat, blekit, zloto, mieta } from "../kit/Plansza";
export default model(0, 12, (las) =>
  plansza(
    "Po odbudowie liczebności · 12",
    las ? 12 - las + " + " + las + " = 12 · powrót do lasu" : "Restytucja jeszcze w ośrodku",
    <>
      {tekst(127, 99, "ośrodek · " + (12 - las), blekit)}
      {tekst(391, 99, "dawny las · " + las, mieta)}
      {prostokat(37, 121, 181, 149, "#1b3853", 10, blekit)}
      {prostokat(302, 121, 181, 149, "#193b31", 45, mieta)}
      {szereg(12, (i) => kolo(77 + (i % 3) * 49 + (i < las ? 265 : 0), 149 + Math.floor(i / 3) * 31, 10, zloto))}
      {las > 0 && strzalka(230, 194, 290, 194, zloto)}
    </>,
  ),
);
