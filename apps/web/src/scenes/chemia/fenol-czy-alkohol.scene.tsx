import {
  plansza,
  model,
  linia,
  krzywa,
  kolo,
  etykieta,
  wezel,
  bialy,
  szary,
  blekit,
  fiolet,
  zloto,
  tekst,
} from "../kit/Plansza";
import { Rozpoznaj } from "./Proba";

export default model(0, 2, (etap) => {
  const pierscien = etap < 2;
  return (
    <Rozpoznaj
      key={etap}
      pytanie="Zaznacz rodzaj związku"
      opcje={["Fenol", "Alkohol"]}
      poprawna={etap ? 1 : 0}
      wskazowka={etap ? "Sprawdź, co leży tuż obok OH" : "Spójrz na zaznaczony węgiel pierścienia"}
      wyjasnienie={
        ["Fenol · OH przy pierścieniu", "Alkohol benzylowy · OH przy CH₂", "Etanol · OH przy CH₂"][etap]!
      }
      rysuj={(wynik, odslon) =>
        plansza(
          "Który węgiel wiąże OH?",
          wynik,
          <>
            {linia(203, 174, 426, 174, szary, 5)}
            {pierscien ? (
              <>
                {krzywa("M43 174L83 105H163L203 174L163 243H83Z", fiolet, 5)}
                {kolo(123, 174, 48, "none", fiolet, 4)}
              </>
            ) : (
              etykieta(155, 174, 112, "CH₃", bialy)
            )}
            {etap > 0 && etykieta(301, 174, 99, "CH₂", odslon ? zloto : bialy)}
            {odslon && !etap && kolo(203, 174, 10, zloto)}
            {wezel(427, 174, "OH", blekit, 41)}
            {odslon &&
              tekst(260, 292, etap ? "OH łączy się z węglem w CH₂" : "OH łączy się z węglem pierścienia", zloto)}
          </>,
          ["Pierścień aromatyczny z grupą OH", "Pierścień aromatyczny z grupą CH₂OH", "CH₃–CH₂–OH"][etap]!,
        )
      }
    />
  );
});
