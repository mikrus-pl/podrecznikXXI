import { plansza, model, tekst, kolo, krzywa, strzalka, blona, blekit, zloto, mieta, tlo } from "../kit/Plansza";
export default model(0, 2, (etap) => {
  const steroid = etap === 2;
  return plansza(
    steroid ? "Hormon steroidowy" : "Hormon peptydowy",
    ["Brak dopasowania", "Sygnał przechodzi przez błonę", "Hormon dociera do receptora"][etap]!,
    <>
      {blona(158)}
      {tekst(111, 107, "otoczenie", blekit)}
      {tekst(101, 257, "wnętrze", blekit)}
      {steroid ? (
        <>
          {strzalka(260, 76, 260, 197, zloto)}
          {krzywa("M227 214V231C227 276 293 276 293 231V214M260 266V288", mieta, 12)}
          {kolo(260, 230, 21, zloto)}
          {tekst(395, 243, "receptor", mieta)}
        </>
      ) : (
        <>
          {krzywa("M223 116V166Q260 207 297 166V116Z", mieta, 4, mieta)}
          {krzywa(etap ? "M227 109L260 158L293 109Z" : "M232 110V141H288V110Z", tlo, 3, tlo)}
          <g transform={"translate(0 " + (etap ? 0 : -46) + ")"}>
            {krzywa("M234 108L260 147L286 108Z", zloto, 2, zloto)}
          </g>
          {tekst(396, 118, "receptor", mieta)}
          {etap === 1 && (
            <>
              {strzalka(260, 196, 260, 278, mieta, 5)}
              {tekst(362, 250, "sygnał", mieta)}
            </>
          )}
        </>
      )}
    </>,
    steroid ? "Receptor wewnątrz komórki" : "Receptor w błonie komórkowej",
  );
});
