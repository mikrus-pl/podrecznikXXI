import { plansza, model, szereg, tekst, krzywa, prostokat, strzalka, mieta, blekit, zloto } from "../kit/Plansza";
export default model(
  0,
  100,
  (procent) => {
    const szczelina = procent ? 15 + procent * 0.73 : 0;
    return plansza(
      "Otwarcie szparki · " + procent + "%",
      procent === 0 ? "Droga przez szparkę zamknięta" : "Wnika CO₂ · ucieka para wodna",
      <>
        {prostokat(26, 184, 468, 113, "#133931", 16)}
        {szereg(2, (i) => (
          <g transform={"translate(260 180) scale(" + (i ? 1 : -1) + " 1)"}>
            {prostokat(145, -9, 89, 18, mieta, 4)}
            {krzywa(
              "M151 -15Q182 1 151 22Q" + szczelina + " 79 " + szczelina + " 0Q" + szczelina + " -76 151 -15Z",
              mieta,
              3,
              "#275846",
            )}
          </g>
        ))}
        {tekst(260, 280, "wnętrze liścia", mieta)}
        {tekst(137, 90, "para wodna", blekit)}
        {tekst(386, 90, "CO₂", zloto)}
        {procent > 0 && (
          <>
            {strzalka(260 - szczelina / 2, 237, 260 - szczelina / 2, 106, blekit, 2 + procent * 0.07)}
            {strzalka(260 + szczelina / 2, 106, 260 + szczelina / 2, 237, zloto, 2 + procent * 0.07)}
          </>
        )}
      </>,
    );
  },
  5,
);
