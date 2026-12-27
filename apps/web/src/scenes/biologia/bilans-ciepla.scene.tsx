import { plansza, model, tekst, pas, blekit, zloto } from "../kit/Plansza";

export default model(1, 9, (straty) => {
  return plansza(
    "Ciepło · porcje w tym samym czasie",
    straty === 5 ? "Temperatura stała" : straty < 5 ? "Temperatura rośnie" : "Temperatura spada",
    <>
      {pas(106, "wytwarzanie", 5 / 9, zloto, "5")}
      {pas(202, "straty", straty / 9, blekit, String(straty))}
      {tekst(260, 296, "5 − " + straty + " = " + (5 - straty))}
    </>,
  );
});
