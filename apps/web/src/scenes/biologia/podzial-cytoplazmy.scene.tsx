import { plansza, model, szereg, tekst, kolo, linia, linie, blekit, fiolet } from "../kit/Plansza";

function komorka(x: number, y: number, udzial: number) {
  return (
    <>
      {kolo(x, y, 76 * Math.sqrt(udzial), "#234454", blekit)}
      {kolo(x, y, 7, fiolet)}
    </>
  );
}
export default model(0, 2, (etap) => {
  const liczba = 2 ** etap;
  return plansza(
    ["Początkowa pula cytoplazmy", "Po mejozie I", "Po mejozie II"][etap]!,
    ["Pole koła = udział cytoplazmy", "Równe i nierówne części", "Cztery spermatydy · jedna duża gameta"][etap]!,
    <>
      {linia(260, 65, 260, 307, linie, 2)}
      {tekst(132, 94, "spermatogeneza", blekit, 21)}
      {tekst(388, 94, "oogeneza", blekit, 21)}
      {szereg(liczba, (i) => {
        const x = etap === 0 ? 132 : 132 + (i % 2 === 0 ? -1 : 1) * (etap === 1 ? 58 : 44);
        const y = etap === 2 ? 167 + Math.floor(i / 2) * 88 : 211;
        return komorka(x, y, 1 / liczba);
      })}
      {etap === 0 ? (
        komorka(388, 211, 1)
      ) : (
        <>
          {komorka(362, 211, etap === 1 ? 0.92 : 0.88)}
          {etap === 1 ? komorka(463, 211, 0.08) : szereg(3, (i) => komorka(463, 170 + i * 41, 0.04))}
        </>
      )}
    </>,
    "Każda kolumna ma jednakowe łączne pole. Kolory odróżniają jądra od cytoplazmy.",
  );
});
