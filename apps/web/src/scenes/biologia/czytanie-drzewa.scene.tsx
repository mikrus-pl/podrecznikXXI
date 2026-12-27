import { plansza, model, tekst, kolo, krzywa, bialy, szary, zielen } from "../kit/Plansza";

export default model(0, 2, (uklad) => {
  const c = uklad === 2 ? zielen : szary;
  return plansza(
    "Trzy linie ewolucyjne",
    uklad === 2 ? "Bliższy krewny ptaka · krokodyl" : "Zacznij od ptaka i idź w lewo",
    <>
      {krzywa("M34 157H98V88H311M98 157V226H217", szary, 5)}
      {krzywa("M311 177H217V275H311", c, 5)}
      {kolo(98, 157, 8, bialy)}
      {kolo(217, 226, uklad === 2 ? 11 : 8, uklad === 2 ? zielen : bialy)}
      {tekst(405, 95, "jaszczurka")}
      {tekst(405, 184, uklad ? "ptak" : "krokodyl", uklad === 2 ? zielen : bialy)}
      {tekst(405, 282, uklad ? "krokodyl" : "ptak", uklad === 2 ? zielen : bialy)}
    </>,
  );
});
