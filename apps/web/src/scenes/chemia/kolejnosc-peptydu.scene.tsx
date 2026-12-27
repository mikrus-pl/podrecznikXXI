import {
  plansza,
  model,
  szereg,
  tekst,
  linia,
  prostokat,
  etykieta,
  strzalka,
  blekit,
  roz,
  zloto,
  szary,
  tlo,
} from "../kit/Plansza";

export default model(0, 2, (etap, { rozetnij }) => {
  if (typeof rozetnij !== "boolean") throw new Error("Brak ustawienia hydrolizy.");
  const polaczone = etap > 0 && !rozetnij;
  const pierwszaGly = etap !== 2;
  return plansza(
    polaczone ? (pierwszaGly ? "Gly–Ala" : "Ala–Gly") : etap ? "Po hydrolizie" : "Dwa aminokwasy",
    polaczone
      ? "Wiązanie peptydowe · CO–NH"
      : etap
        ? "Wiązanie rozcięte · przyłączono H₂O"
        : "Który koniec odda OH, a który H?",
    <>
      {polaczone && (
        <>
          {strzalka(62, 95, 455, 95, szary)}
          {tekst(260, 81, "od końca N do końca C", szary, 20)}
        </>
      )}
      {szereg(2, (i) => {
        const gly = i === 0 ? pierwszaGly : !pierwszaGly;
        const c = gly ? blekit : roz,
          x = 136 + i * 248;
        return (
          <g transform={"translate(" + x + " 0)"}>
            {tekst(0, 143, gly ? "Gly" : "Ala", c, 22, 650)}
            {linia(-76, 189, 76, 189, c, 4)}
            {etykieta(-76, 189, 66, i === 1 && polaczone ? "NH" : "H₂N", i === 1 ? zloto : c)}
            {etykieta(0, 189, 65, gly ? "CH₂" : "CH", c)}
            {etykieta(76, 189, 77, i === 0 && polaczone ? "CO" : "COOH", i === 0 ? zloto : c)}
            {!gly && (
              <>
                {linia(0, 214, 0, 241, c)}
                {etykieta(0, 267, 90, "CH₃", c)}
              </>
            )}
          </g>
        );
      })}
      {polaczone ? (
        <>
          {linia(251, 189, 274, 189, zloto, 6)}
          {strzalka(262, 269, 262, 208, zloto)}
        </>
      ) : (
        <>
          {prostokat(198, 235, 124, 46, tlo, 8, zloto)}
          {tekst(260, 266, "OH  +  H", zloto)}
        </>
      )}
    </>,
    (pierwszaGly ? "Glicyna po lewej. Alanina po prawej." : "Alanina po lewej. Glicyna po prawej.") +
      " Grupa metylowa wskazuje alaninę.",
  );
});
