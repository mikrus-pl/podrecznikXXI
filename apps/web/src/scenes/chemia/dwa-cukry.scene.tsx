import { plansza, model, szereg, tekst, linia, wezel, bialy, szary, roz, zloto, blekit } from "../kit/Plansza";
import { Rozpoznaj } from "./Proba";

export default model(0, 2, (etap) => {
  const szkielet = (odslon: boolean) => (
    <>
      {linia(90, 194, 450, 194, szary, 4)}
      {etap > 0 && (
        <>
          {szereg(2, (i) => linia(84 + 12 * i + (etap - 1) * 72, 93, 84 + 12 * i + (etap - 1) * 72, 194, zloto, 4))}
          {wezel(90 + (etap - 1) * 72, 93, "O", roz, 27)}
          {etap === 1 && (
            <>
              {linia(32, 194, 90, 194, szary)}
              {wezel(32, 194, "H", blekit, 19)}
            </>
          )}
        </>
      )}
      {szereg(6, (i) => (
        <>
          {wezel(90 + i * 72, 194, "C", i + 1 === etap ? zloto : bialy)}
          {tekst(90 + i * 72, 255, i + 1, szary)}
        </>
      ))}
      {odslon &&
        tekst(260, 298, etap === 1 ? "C=O na końcu · grupa aldehydowa" : "C=O wewnątrz · grupa ketonowa", zloto)}
    </>
  );
  if (etap === 0)
    return plansza("Formy łańcuchowe · C₆H₁₂O₆", "Oba cukry mają sześć atomów węgla", szkielet(false));
  return (
    <Rozpoznaj
      key={etap}
      pytanie="Aldoza czy ketoza?"
      opcje={["Aldoza", "Ketoza"]}
      poprawna={etap - 1}
      wskazowka="Sprawdź położenie C=O"
      wyjasnienie={etap === 1 ? "Glukoza · aldoza" : "Fruktoza · ketoza"}
      rysuj={(wynik, odslon) =>
        plansza("Forma łańcuchowa · C₆H₁₂O₆", wynik, szkielet(odslon), "Grupa C=O przy węglu numer " + etap)
      }
    />
  );
});
