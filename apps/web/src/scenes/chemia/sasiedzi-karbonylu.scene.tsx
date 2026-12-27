import { plansza, model, szereg, linia, wezel, bialy, blekit, roz, zloto, tekst } from "../kit/Plansza";
import { Rozpoznaj } from "./Proba";

export default model(0, 2, (grupy) => {
  const wodory = 2 - grupy;
  const nazwa = ["Metanal", "Etanal", "Propanon"][grupy]!;
  return (
    <Rozpoznaj
      key={grupy}
      pytanie="Do której grupy należy cząsteczka?"
      opcje={["Aldehyd", "Keton"]}
      poprawna={wodory ? 0 : 1}
      wskazowka={wodory ? "Spójrz na H przy żółtym węglu" : "Przy C=O są dwa węgle. Spróbuj jeszcze."}
      wyjasnienie={nazwa + " · " + (wodory ? "aldehyd" : "keton")}
      rysuj={(wynik, odslon) =>
        plansza(
          "Sąsiedzi węgla w C=O",
          wynik,
          <>
            {linia(108, 192, 412, 192, bialy, 5)}
            {szereg(2, (i) => linia(252 + i * 16, 90, 252 + i * 16, 192, zloto, 5))}
            {wezel(260, 90, "O", roz, 29)}
            {wezel(260, 192, "C", zloto, 35)}
            {szereg(2, (i) =>
              wezel(108 + i * 304, 192, grupy > i ? "CH₃" : "H", odslon && grupy <= i ? blekit : bialy, 45),
            )}
            {odslon && tekst(260, 291, "Liczba H bezpośrednio przy C=O · " + wodory, blekit, 21)}
          </>,
          "Grupę C=O otaczają " + ["dwa wodory", "grupa metylowa i wodór", "dwie grupy metylowe"][grupy],
        )
      }
    />
  );
});
