import { Przeplyw } from "../kit/Przeplyw";
import {
  plansza,
  model,
  szereg,
  tekst,
  kolo,
  prostokat,
  blona,
  bialy,
  tlo,
  blekit,
  zloto,
  fiolet,
  roz,
} from "../kit/Plansza";

export default model(0, 2, (etap, { przeciek }) => {
  if (typeof przeciek !== "boolean") throw new Error("Niepoprawny stan transportu protonów");
  const uGory = 10 - etap * 2;
  const trasa = przeciek ? 127 : 274;
  const opis =
    etap === 2
      ? "Brak napędu do syntezy"
      : etap === 0
        ? "Energia w gradiencie"
        : przeciek
          ? "Przeciek · bez syntezy ATP"
          : "Przez syntazę · powstaje ATP";
  return plansza(
    "Wewnętrzna błona mitochondrium",
    opis,
    <>
      {blona(174)}
      {prostokat(245, 132, 58, 92, tlo, 20, fiolet)}
      {prostokat(221, 212, 106, 52, "#423673", 20, fiolet)}
      {tekst(274, 244, "syntaza", bialy, 20)}
      {przeciek && (
        <>
          {prostokat(108, 144, 38, 61, tlo, 8, roz)}
          {tekst(99, 239, "przeciek", roz, 20)}
        </>
      )}
      {szereg(12, (i) => {
        const j = i < uGory ? i : i - uGory;
        const x = j % 5 < 2 ? 45 + (j % 5) * 38 : 358 + ((j % 5) - 2) * 50;
        const y = i < uGory ? 79 + Math.floor(j / 5) * 29 : 258 + Math.floor(j / 5) * 30;
        return kolo(x, y, 10, zloto);
      })}
      {etap === 1 && <Przeplyw key={trasa} x={trasa} od={86} doY={200} kolor={zloto} grubosc={6} />}
      {tekst(274, 302, "macierz", blekit)}
    </>,
    "Nad błoną " + uGory + " protonów, pod nią " + (12 - uGory) + ".",
  );
});
