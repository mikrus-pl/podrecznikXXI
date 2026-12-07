/**
 * Probówki: utlenianie alkoholi I-, II- i III-rzędowych oraz odróżnianie alkoholi i fenolu (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcje `utlenianie-alkoholi-rzedowosc-i-reakcje-z-kmno4`,
 * `fenole-kwasowosc-odroznianie-i-ciagi-przemian`, `alkohole-mono-i-polihydroksylowe-budowa-i-reakcje`.
 * Rysunek pracowni: `alkohole-probowki-wspolne.tsx`.
 *
 * Trzy zestawy (`zestaw`), w każdym jeden odczynnik (`odczynnik`) trafia naraz do wszystkich probówek:
 *   "rzedowosc"  – propan-1-ol (I-rz.), propan-2-ol (II-rz.), 2-metylopropan-2-ol (III-rz.) – jak w doświadczeniu
 *                  z lekcji; odczynniki: "dichromian" (K₂Cr₂O₇/H₂SO₄, ogrzewanie: pomarańczowy → zielony Cr³⁺),
 *                  "manganian" (KMnO₄/H₂SO₄: fioletowy → bezbarwny Mn²⁺), "cuo" (rozżarzony drucik pokryty czarnym
 *                  CuO w parach alkoholu → ceglastoczerwona Cu). Alkohol III-rzędowy nie reaguje (brak H przy C–OH).
 *                  Produkty i zmiana stopnia utlenienia atomu C w opisie wybranej probówki – jak w tabeli lekcji.
 *   "hydroksy"   – etanol, glicerol, fenol; odczynniki: "fecl3" (fiolet tylko z fenolem), "cuoh2" (świeży Cu(OH)₂:
 *                  szafirowy roztwór z glicerolem), "naoh" (klaruje się tylko emulsja fenolu), "bromowa" (fenol:
 *                  odbarwienie i biały osad 2,4,6-tribromofenolu), "nahco3" (brak gazu we wszystkich).
 *   "wielohydroksylowe" – etanol, glikol etylenowy, glicerol z "cuoh2" (doświadczenie z lekcji o alkoholach).
 * Przycisk w scenie odtwarza przejście „przed → po” (ok. 1,4 s); `dodano: true` w kroku pokazuje od razu stan „po”.
 * Kliknięcie probówki wybiera ją (`probowka` 1–3) – pod spodem produkt, równanie lub schemat i wyjaśnienie.
 *
 * Elementy (`parts`): "probowki", "obserwacje", "opis".
 * Klucze stanu (`controls` / `state` / `params`): zestaw ("rzedowosc"), odczynnik (pierwszy z zestawu),
 *   dodano (false), probowka (0 – żadna).
 */
import { useSceneValue } from "../kit";
import { DRUT, K, Pracownia, type Kol, type Stan, type Substancja, type Wynik } from "./alkohole-probowki-wspolne";

const ROZTWOR = (k: Kol, osad?: Kol | null): Stan => ({ warstwy: [{ od: 0, do: 0.55, kol: k }], osad: osad ?? null });

const ZESTAWY: Record<string, { sub: Substancja[]; odcz: string[] }> = {
  rzedowosc: {
    sub: [
      { id: "p1", nazwa: ["propan-1-ol"], znacznik: "I-rzędowy" },
      { id: "p2", nazwa: ["propan-2-ol"], znacznik: "II-rzędowy" },
      { id: "p3", nazwa: ["2-metylo-", "propan-2-ol"], znacznik: "III-rzędowy", pelna: "2-metylopropan-2-ol" },
    ],
    odcz: ["dichromian", "manganian", "cuo"],
  },
  hydroksy: {
    sub: [
      { id: "etanol", nazwa: ["etanol"] },
      { id: "glicerol", nazwa: ["glicerol"] },
      { id: "fenol", nazwa: ["fenol"] },
    ],
    odcz: ["fecl3", "cuoh2", "naoh", "bromowa", "nahco3"],
  },
  wielohydroksylowe: {
    sub: [
      { id: "etanol", nazwa: ["etanol"], znacznik: "1 grupa –OH" },
      { id: "glikol", nazwa: ["glikol", "etylenowy"], znacznik: "2 grupy –OH", pelna: "glikol etylenowy" },
      { id: "glicerol", nazwa: ["glicerol"], znacznik: "3 grupy –OH" },
    ],
    odcz: ["cuoh2"],
  },
};

const NAGLOWEK: Record<string, string> = {
  dichromian: "K_{2}Cr_{2}O_{7} / H_{2}SO_{4}, ogrzewanie",
  manganian: "KMnO_{4} / H_{2}SO_{4}",
  cuo: "gorący drucik z czarnym CuO",
  fecl3: "roztwór FeCl_{3}",
  cuoh2: "świeżo strącony Cu(OH)_{2}, bez ogrzewania",
  naoh: "roztwór NaOH",
  bromowa: "woda bromowa (Br_{2} aq)",
  nahco3: "roztwór NaHCO_{3}",
};
const GUZIK: Record<string, string> = {
  dichromian: "Ogrzej",
  manganian: "Wymieszaj",
  cuo: "Włóż drucik",
  fecl3: "Dodaj FeCl₃",
  cuoh2: "Wymieszaj",
  naoh: "Dodaj NaOH",
  bromowa: "Wstrząśnij",
  nahco3: "Dodaj NaHCO₃",
};

const BEZ: Pick<Wynik, "obs" | "zmiana"> = { obs: ["bez zmian"], zmiana: false };

function rzedowosc(s: string, o: string): Wynik {
  const r = s === "p1" ? 1 : s === "p2" ? 2 : 3;
  const wzor = r === 1 ? "CH_{3}CH_{2}CH_{2}OH" : "CH_{3}CH(OH)CH_{3}";
  if (o === "cuo") {
    const przed: Stan = { ...ROZTWOR(K.woda), drut: DRUT.cuo };
    if (r === 3) return { przed, po: przed, ...BEZ, tytul: "nie utlenia się", opis: "przy C–OH brak atomu H – nie powstanie C=O" };
    return {
      przed,
      po: { ...ROZTWOR(K.woda), drut: DRUT.cu },
      obs: ["CuO → Cu", "(ceglasta)"],
      zmiana: true,
      tytul: r === 1 ? "powstaje propanal" : "powstaje propanon",
      rownanie: r === 1 ? `${wzor} + CuO → CH_{3}CH_{2}CHO + Cu + H_{2}O` : `${wzor} + CuO → CH_{3}COCH_{3} + Cu + H_{2}O`,
      opis: r === 1 ? "aldehyd; atom C: −1 → +1 (przy C–OH były 2 H)" : "keton; atom C: 0 → +2 (przy C–OH był 1 H)",
    };
  }
  const mn = o === "manganian";
  const przed = ROZTWOR(mn ? K.manganian : K.dichromian);
  if (r === 3) return { przed, po: przed, ...BEZ, tytul: "nie utlenia się", opis: "przy C–OH brak atomu H – nie powstanie C=O" };
  const po = ROZTWOR(mn ? K.mangan2 : K.chrom3);
  const obs = mn ? ["odbarwienie", "Mn²⁺"] : ["zielony", "Cr³⁺"];
  if (r === 1)
    return mn
      ? { przed, po, obs, zmiana: true, tytul: "utlenia się do kwasu", rownanie: `${wzor} → CH_{3}CH_{2}COOH`, opis: "kwas propanowy; atom C: −1 → +3" }
      : { przed, po, obs, zmiana: true, tytul: "utlenia się", rownanie: `${wzor} → CH_{3}CH_{2}CHO`, opis: "propanal (w nadmiarze dalej kwas); C: −1 → +1" };
  return { przed, po, obs, zmiana: true, tytul: "utlenia się do ketonu", rownanie: `${wzor} → CH_{3}COCH_{3}`, opis: "propanon; atom C: 0 → +2 – keton dalej nie" };
}

function hydroksy(s: string, o: string): Wynik {
  const fenol = s === "fenol";
  const wielo = s === "glicerol" || s === "glikol";
  switch (o) {
    case "fecl3": {
      const przed = ROZTWOR(K.fecl3);
      if (fenol) return { przed, po: ROZTWOR(K.fiolet), obs: ["fioletowy", "roztwór"], zmiana: true, tytul: "fioletowe zabarwienie", opis: "kompleks żelaza(III) – próba na fenole" };
      return { przed, po: przed, obs: ["bez zmian", "(żółty)"], zmiana: false, tytul: "brak reakcji", opis: "alkohole nie dają barwy z FeCl₃" };
    }
    case "cuoh2": {
      const przed = ROZTWOR(K.woda, K.cuoh2);
      if (wielo) return { przed, po: ROZTWOR(K.szafir, { ...K.cuoh2, a: 0 }), obs: ["szafirowy", "roztwór"], zmiana: true, tytul: "osad się roztwarza", opis: "sąsiednie grupy –OH wiążą jon Cu²⁺" };
      return { przed, po: przed, obs: ["bez zmian", "(osad)"], zmiana: false, tytul: "brak zmian", opis: fenol ? "Cu(OH)₂ wykrywa sąsiednie grupy –OH" : "jedna grupa –OH – brak kompleksu" };
    }
    case "naoh": {
      if (fenol) return { przed: ROZTWOR(K.emulsja), po: ROZTWOR(K.woda), obs: ["klaruje się"], zmiana: true, tytul: "powstaje fenolan sodu", rownanie: "C_{6}H_{5}OH + OH^{−} → C_{6}H_{5}O^{−} + H_{2}O", opis: "fenol jest słabym kwasem (Kₐ ≈ 10⁻¹⁰)" };
      const st = ROZTWOR(K.woda);
      return { przed: st, po: st, ...BEZ, tytul: "brak reakcji", opis: s === "etanol" ? "etanol jest słabszym kwasem niż woda" : "alkohol – brak odczynu kwasowego" };
    }
    case "bromowa": {
      const przed = ROZTWOR(K.brom);
      if (fenol)
        return { przed, po: ROZTWOR(K.woda, K.bialy), obs: ["odbarwienie,", "biały osad"], zmiana: true, tytul: "substytucja (SE)", rownanie: "C_{6}H_{5}OH + 3Br_{2} → C_{6}H_{2}Br_{3}OH↓ + 3HBr", opis: "biały osad 2,4,6-tribromofenolu" };
      return { przed, po: przed, obs: ["bez zmian"], zmiana: false, tytul: "brak reakcji", opis: "brak wiązania C=C i pierścienia" };
    }
    default: {
      const st = ROZTWOR(K.woda);
      return { przed: st, po: st, obs: ["brak gazu"], zmiana: false, tytul: "brak reakcji", opis: fenol ? "fenol jest słabszy od kwasu węglowego" : "alkohol nie wypiera CO₂ z NaHCO₃" };
    }
  }
}

export default function UtlenianieAlkoholiIFenol() {
  const zestawIn = String(useSceneValue("zestaw", "rzedowosc"));
  const odczIn = String(useSceneValue("odczynnik", ""));
  const zestaw = ZESTAWY[zestawIn] ? zestawIn : "rzedowosc";
  const z = ZESTAWY[zestaw]!;
  const odczynnik = z.odcz.includes(odczIn) ? odczIn : z.odcz[0]!;
  return (
    <Pracownia
      naglowek={NAGLOWEK[odczynnik] ?? odczynnik}
      substancje={z.sub}
      odczynnik={odczynnik}
      wynik={zestaw === "rzedowosc" ? rzedowosc : hydroksy}
      start={zestaw}
      podpisGuzika={GUZIK[odczynnik]}
    />
  );
}
