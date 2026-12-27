import {
  plansza,
  model,
  szereg,
  tekst,
  kolo,
  linia,
  prostokat,
  strzalka,
  blekit,
  roz,
  szary,
  bialy,
} from "../kit/Plansza";
export default model(0, 2, (typ, { droga }) => {
  if (typeof droga !== "boolean") throw Error("Brak ustawienia obiegu");
  const ryba = typ === 0,
    wspolna = typ === 1;
  const jamy = ryba ? 1 : 2;
  const kierunek = ryba ? "skrzela → ciało" : "do płuc";
  return plansza(
    ["Ryba · jeden obieg", "Płaz · wspólna komora", "Ssak · dwie komory"][typ]!,
    ryba ? "Jedna droga przez serce" : wspolna ? "Możliwe częściowe mieszanie" : "Przegroda rozdziela strumienie",
    <>
      {prostokat(ryba ? 159 : 57, 96, ryba ? 202 : 406, 164, "#212037", 38, szary)}
      {linia(ryba ? 161 : 60, 172, ryba ? 359 : 460, 172, szary, 3)}
      {!ryba && linia(260, 98, 260, wspolna ? 172 : 258, bialy, 6)}
      {szereg(jamy, (i) => {
        const x = ryba ? 260 : 158 + 204 * i,
          c = i ? roz : blekit;
        return (
          <g transform={"translate(" + x + " 0)"}>
            {tekst(0, 80, i ? "z płuc" : "z ciała", c, 21)}
            {tekst(0, 129, "przedsionek", c, 21)}
            {strzalka(0, 143, 0, 197, c, 6)}
            {!wspolna && tekst(0, 231, "komora", c)}
            {droga && (
              <>
                {strzalka(0, 245, 0, 281, c)}
                {tekst(0, 305, i ? "do ciała" : kierunek, c, 21)}
              </>
            )}
          </g>
        );
      })}
      {wspolna && (
        <>
          {tekst(260, 235, "komora", bialy, 20)}
          {szereg(10, (i) => kolo(107 + 34 * i, 209, 7, i < 4 || i === 6 ? blekit : roz))}
        </>
      )}
    </>,
    droga ? "Krew z ciała płynie dalej " + kierunek : undefined,
  );
});
