/**
 * Probówki: odróżnianie heksanu, heks-1-enu, benzenu i toluenu (SVG, bez three.js) – obowiązkowe doświadczenie
 * z lekcji `benzen-toluen-wplyw-kierujacy-i-odroznianie-weglowodorow` (tabela diagnostyczna). Zespół: C3b.
 * Rysunek pracowni: `alkohole-probowki-wspolne.tsx`.
 *
 * Jeden odczynnik (`odczynnik`) trafia naraz do czterech probówek:
 *   "bromowa"      – woda bromowa w ciemności: dwie warstwy, górna to węglowodór. Heks-1-en odbarwia obie (addycja);
 *                    w pozostałych brom przechodzi do górnej warstwy (ekstrakcja) – barwa zostaje, tylko się przenosi,
 *   "kmno4-zimny"  – zakwaszony KMnO₄ na zimno: odbarwia się tylko z heks-1-enem,
 *   "kmno4-goracy" – zakwaszony KMnO₄ na gorąco: odbarwia się z heks-1-enem i z toluenem (grupa CH₃ → COOH),
 *   "febr3"        – Br₂ z FeBr₃ w ciemności (jedna warstwa): benzen i toluen odbarwiają i wydzielają HBr (papierek
 *                    wskaźnikowy u wylotu czerwienieje), heks-1-en odbarwia bez HBr (addycja), heksan bez zmian,
 *   "swiatlo"      – Br₂ na świetle (hν): heksan i toluen odbarwiają z HBr (substytucja rodnikowa), heks-1-en
 *                    odbarwia bez HBr, benzen bez zmian.
 * Przycisk odtwarza przejście „przed → po”; `dodano: true` w kroku pokazuje od razu stan „po”. Kliknięcie probówki
 * (`probowka` 1–4) – typ reakcji, równanie i wyjaśnienie pod spodem.
 *
 * Elementy (`parts`): "probowki", "obserwacje", "opis".
 * Klucze stanu (`controls` / `state` / `params`): odczynnik ("bromowa"), dodano (false), probowka (0).
 */
import { useSceneValue } from "../kit";
import { K, PAPIER, Pracownia, type Kol, type Stan, type Substancja, type Wynik } from "./alkohole-probowki-wspolne";

const SUB: Substancja[] = [
  { id: "heksan", nazwa: ["heksan"], znacznik: "alkan" },
  { id: "heksen", nazwa: ["heks-1-en"], znacznik: "alken" },
  { id: "benzen", nazwa: ["benzen"], znacznik: "aren" },
  { id: "toluen", nazwa: ["toluen"], znacznik: "alkiloaren" },
];
const ODCZ = ["bromowa", "kmno4-zimny", "kmno4-goracy", "febr3", "swiatlo"];
const NAGLOWEK: Record<string, string> = {
  bromowa: "woda bromowa, ciemność",
  "kmno4-zimny": "KMnO_{4} / H_{2}SO_{4}, na zimno",
  "kmno4-goracy": "KMnO_{4} / H_{2}SO_{4}, ogrzewanie",
  febr3: "Br_{2} + FeBr_{3}, ciemność",
  swiatlo: "Br_{2}, światło (hν)",
};
const GUZIK: Record<string, string> = {
  bromowa: "Wstrząśnij",
  "kmno4-zimny": "Wstrząśnij",
  "kmno4-goracy": "Ogrzej",
  febr3: "Dodaj Br₂",
  swiatlo: "Oświetl",
};

/** dwie warstwy: dolna wodna (odczynnik), górna – węglowodór */
const DWIE = (dol: Kol, gora: Kol): Stan => ({
  warstwy: [
    { od: 0, do: 0.44, kol: dol },
    { od: 0.44, do: 0.68, kol: gora },
  ],
});
/** jedna warstwa (brom rozpuszczony w węglowodorze), papierek u wylotu */
const JEDNA = (k: Kol, papier: string): Stan => ({ warstwy: [{ od: 0, do: 0.5, kol: k }], papier });

const ALKEN_BR = "CH_{2}=CH–C_{4}H_{9} + Br_{2} → CH_{2}Br–CHBr–C_{4}H_{9}";

function wynik(s: string, o: string): Wynik {
  const alken = s === "heksen";
  switch (o) {
    case "bromowa": {
      const przed = DWIE(K.brom, K.organiczna);
      if (alken) return { przed, po: DWIE(K.woda, K.organiczna), obs: ["odbarwienie"], zmiana: true, tytul: "addycja (AE)", rownanie: ALKEN_BR, opis: "brom zużywa się – obie warstwy bezbarwne" };
      return {
        przed,
        po: DWIE(K.bromSlaby, { c: "#f08a2c", a: 0.9 }),
        obs: ["ekstrakcja"],
        zmiana: false,
        tytul: "brak reakcji",
        opis: s === "heksan" ? "brom przechodzi do warstwy heksanu" : "pierścień nie ulega addycji; brom w górnej warstwie",
      };
    }
    case "kmno4-zimny":
    case "kmno4-goracy": {
      const goracy = o === "kmno4-goracy";
      const przed = DWIE(K.manganian, K.organiczna);
      if (alken) return { przed, po: DWIE(K.mangan2, K.organiczna), obs: ["odbarwienie"], zmiana: true, tytul: "utlenienie wiązania C=C", opis: "MnO₄⁻ (fioletowy) → Mn²⁺ (bezbarwny)" };
      if (s === "toluen" && goracy)
        return { przed, po: DWIE(K.mangan2, K.organiczna), obs: ["odbarwienie"], zmiana: true, tytul: "utlenienie grupy CH₃", rownanie: "C_{6}H_{5}CH_{3} → C_{6}H_{5}COOH", opis: "kwas benzoesowy; pierścień się nie utlenia" };
      return {
        przed,
        po: przed,
        obs: ["bez zmian"],
        zmiana: false,
        tytul: "brak reakcji",
        opis: s === "heksan" ? "alkan nie utlenia się" : s === "benzen" ? "pierścień jest odporny na KMnO₄" : "na zimno grupa CH₃ się nie utlenia",
      };
    }
    case "febr3": {
      const przed = JEDNA(K.brom, PAPIER.neutralny);
      if (s === "benzen") return { przed, po: JEDNA(K.organiczna, PAPIER.czerwony), obs: ["odbarwienie", "+ HBr"], zmiana: true, tytul: "substytucja (SE)", rownanie: "C_{6}H_{6} + Br_{2} → C_{6}H_{5}Br + HBr", opis: "HBr barwi wilgotny papierek na czerwono" };
      if (s === "toluen")
        return { przed, po: JEDNA(K.organiczna, PAPIER.czerwony), obs: ["odbarwienie", "+ HBr"], zmiana: true, tytul: "substytucja (SE)", rownanie: "C_{6}H_{5}CH_{3} + Br_{2} → BrC_{6}H_{4}CH_{3} + HBr", opis: "brom w pozycji 2 lub 4 pierścienia" };
      if (alken) return { przed, po: JEDNA(K.organiczna, PAPIER.neutralny), obs: ["odbarwienie"], zmiana: true, tytul: "addycja (AE)", rownanie: ALKEN_BR, opis: "katalizator niepotrzebny; HBr nie powstaje" };
      return { przed, po: przed, obs: ["bez zmian"], zmiana: false, tytul: "brak reakcji", opis: "bez światła alkan nie reaguje z bromem" };
    }
    default: {
      const przed = JEDNA(K.brom, PAPIER.neutralny);
      if (s === "heksan") return { przed, po: JEDNA(K.organiczna, PAPIER.czerwony), obs: ["odbarwienie", "+ HBr"], zmiana: true, tytul: "substytucja (SR)", rownanie: "C_{6}H_{14} + Br_{2} → C_{6}H_{13}Br + HBr", opis: "HBr barwi wilgotny papierek na czerwono" };
      if (s === "toluen")
        return { przed, po: JEDNA(K.organiczna, PAPIER.czerwony), obs: ["odbarwienie", "+ HBr"], zmiana: true, tytul: "substytucja (SR) w CH₃", rownanie: "C_{6}H_{5}CH_{3} + Br_{2} → C_{6}H_{5}CH_{2}Br + HBr", opis: "bromek benzylu" };
      if (alken) return { przed, po: JEDNA(K.organiczna, PAPIER.neutralny), obs: ["odbarwienie"], zmiana: true, tytul: "addycja (AE)", rownanie: ALKEN_BR, opis: "HBr nie powstaje – papierek bez zmian" };
      return { przed, po: przed, obs: ["bez zmian"], zmiana: false, tytul: "brak reakcji", opis: "pierścień nie ulega substytucji rodnikowej" };
    }
  }
}

export default function BenzenOdroznianieWeglowodorow() {
  const odczIn = String(useSceneValue("odczynnik", "bromowa"));
  const odczynnik = ODCZ.includes(odczIn) ? odczIn : "bromowa";
  return <Pracownia naglowek={NAGLOWEK[odczynnik]!} substancje={SUB} odczynnik={odczynnik} wynik={wynik} start="weglowodory" podpisGuzika={GUZIK[odczynnik]} />;
}
