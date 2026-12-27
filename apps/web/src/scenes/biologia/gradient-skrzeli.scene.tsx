import { plansza, model, szereg, tekst, strzalka, wezel, blekit, roz, zloto, szary } from "../kit/Plansza";

export default model(0, 2, (etap) => {
  const przeciwnie = etap === 2;
  const woda = przeciwnie ? [90, 70, 50, 30] : [90, 65, 53, 50];
  const krew = przeciwnie ? [70, 50, 30, 10] : [10, 35, 47, 50];
  return plansza(
    "Tlen · ciśnienie parcjalne",
    etap === 0 ? "90 − 10 = 80" : przeciwnie ? "Krew od 10 do 70" : "Krew od 10 do 50",
    <>
      {tekst(77, 88, "woda", blekit)}
      {strzalka(140, 80, 463, 80, blekit)}
      {tekst(77, 299, "krew", roz)}
      {strzalka(przeciwnie ? 463 : 140, 291, przeciwnie ? 140 : 463, 291, roz)}
      {szereg(etap ? 4 : 1, (i) => {
        const roznica = woda[i]! - krew[i]!;
        return (
          <g transform={"translate(" + (83 + i * 118) + " 0)"}>
            {wezel(0, 128, String(woda[i]), blekit)}
            {wezel(0, 239, String(krew[i]), roz)}
            {roznica > 0 && strzalka(0, 163, 0, 207, zloto, 3 + roznica / 14)}
            {tekst(35, 192, roznica, roznica ? zloto : szary, 20)}
          </g>
        );
      })}
      {etap === 0 && (
        <>
          {tekst(306, 173, "Różnica napędza", zloto)}
          {tekst(306, 203, "przepływ tlenu", zloto)}
        </>
      )}
    </>,
    "Liczby między strumieniami oznaczają różnicę ciśnień tlenu.",
  );
});
