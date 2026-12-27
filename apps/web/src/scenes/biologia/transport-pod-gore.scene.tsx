import {
  plansza,
  model,
  szereg,
  kolo,
  strzalka,
  prostokat,
  etykieta,
  blona,
  zielen,
  roz,
  zloto,
  fiolet,
  linie,
  linia,
} from "../kit/Plansza";

export default model(0, 2, (droga, { bezAtp }) => {
  if (typeof bezAtp !== "boolean") throw new Error("Niepoprawny stan transportu");
  const pompa = droga === 2;
  const stop = pompa && bezAtp;
  const wynik = stop ? "Pompa zatrzymana" : pompa ? "Wbrew gradientowi · koszt ATP" : "Przepływ bez zużycia ATP";
  return plansza(
    ["Dyfuzja prosta", "Dyfuzja ułatwiona", "Pompa napędzana przez ATP"][droga]!,
    wynik,
    <>
      {blona(183)}
      {droga > 0 && (
        <>
          {prostokat(223, 145, 73, 71, "#0b0c1b", 0)}
          {szereg(2, (i) => prostokat(206 + i * 74, 133, 34, 100, fiolet, 15))}
        </>
      )}
      {szereg(16, (i) => kolo(56 + (i % 8) * 58, 88 + Math.floor(i / 8) * 35, 10, zloto))}
      {szereg(4, (i) => kolo(75 + i * 120, 276, 10, zloto))}
      {stop ? (
        <>
          {linia(236, 183, 284, 183, roz, 10)}
          {linia(260, 143, 260, 226, linie, 2, "4 7")}
        </>
      ) : (
        strzalka(260, pompa ? 256 : 105, 260, pompa ? 79 : 278, zielen, 6)
      )}
      {pompa && etykieta(397, 184, 137, bezAtp ? "brak ATP" : "ATP", bezAtp ? roz : zielen)}
    </>,
    "U góry większe stężenie. " +
      (pompa ? "Pompa kieruje jony w górę, jeśli otrzymuje ATP." : "Wypadkowy przepływ w dół."),
  );
});
