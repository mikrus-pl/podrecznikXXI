/**
 * Główne kamienie milowe i większe pakiety zmian w projekcie Podręcznik XXI.
 *
 * Aby dopisać nową zmianę, dodaj jeden obiekt na POCZĄTKU tablicy `PROJECT_UPDATES`
 * (najnowsze wpisy na górze). Domyślnie na stronie głównej widać 3 ostatnie wiersze,
 * reszta rozwija się kliknięciem.
 */

export type UpdateKind = "milestone" | "content" | "platform";

export interface ProjectUpdate {
  id: string;
  /** Data w formacie ISO (atrybut dateTime). */
  date: string;
  /** Krótka etykieta daty wyświetlana przy wpisie. */
  dateLabel: string;
  /** Rodzaj wpisu: milestone = kamień milowy, content = pakiet lekcji, platform = zmiana portalu. */
  kind: UpdateKind;
  /** Zwięzły tytuł zmiany. */
  title: string;
  /** Krótkie dopowiedzenie w jednej linii (bez długich akapitów). */
  note: string;
  /** Opcjonalny odnośnik wewnętrzny (np. "#podreczniki" lub "/podreczniki"). */
  href?: string;
  linkLabel?: string;
}

export const UPDATE_KIND_LABEL: Record<UpdateKind, string> = {
  milestone: "Kamień milowy",
  content: "Pakiet lekcji",
  platform: "Portal",
};

export const PROJECT_UPDATES: ProjectUpdate[] = [
  {
    id: "2026-12-27-lekcje-z-wizualizacjami-lo",
    date: "2026-12-27",
    dateLabel: "27 gru 2026",
    kind: "content",
    title: "100 nowych lekcji z interaktywnymi wizualizacjami w liceum",
    note: "dodaliśmy 72 lekcje biologii rozszerzonej (kl. 1–4) i 28 lekcji chemii na poziomie podstawowym (kl. 1–3)",
    href: "/lekcja/pp2026-lo-4-biologia-rozszerzony/dowody-ewolucji-dobor-naturalny-i-dryf-genetyczny",
    linkLabel: "Zobacz dryf genetyczny →",
  },
  {
    id: "2026-12-26-biologia-rozszerzona-lo-1-4",
    date: "2026-12-26",
    dateLabel: "26 gru 2026",
    kind: "milestone",
    title: "Biologia rozszerzona w liceum (kl. 1–4) kompletna",
    note: "72 nowe lekcje, powtórki klasowe i próbny arkusz maturalny pokrywają wszystkie 300 wymagań – cała czwórka przedmiotów ścisło-przyrodniczych w rozszerzeniu LO gotowa",
    href: "/podrecznik/pp2026/lo/1/biologia?level=rozszerzony",
    linkLabel: "Otwórz klasę 1 →",
  },
  {
    id: "2026-12-26-chemia-podstawowa-lo-1-3",
    date: "2026-12-26",
    dateLabel: "26 gru 2026",
    kind: "milestone",
    title: "Chemia podstawowa w liceum (kl. 1–3) gotowa w 100%",
    note: "28 nowych lekcji (łącznie 76) domyka wszystkie 123 wymagania – cała chemia w liceum na obu poziomach kompletna",
    href: "/podrecznik/pp2026/lo/1/chemia?level=podstawowy",
    linkLabel: "Otwórz klasę 1 →",
  },
  {
    id: "2026-12-20-fizyka-rozszerzona-lo-1-4",
    date: "2026-12-20",
    dateLabel: "20 gru 2026",
    kind: "milestone",
    title: "Komplet lekcji fizyki rozszerzonej w klasach 1–4 liceum",
    note: "63 lekcje i 111 interaktywnych scen obejmują wszystkie 195 wymagań podstawy programowej",
    href: "/podrecznik/pp2026/lo/1/fizyka?level=rozszerzony",
    linkLabel: "Otwórz klasę 1 →",
  },
  {
    id: "2026-12-18-fizyka-rozszerzona-lo-komplet",
    date: "2026-12-18",
    dateLabel: "18 gru 2026",
    kind: "milestone",
    title: "Fizyka rozszerzona w klasach 2–4 liceum",
    note: "48 lekcji z pytaniami o wybór metody, doświadczeniami i dwuczęściowym arkuszem maturalnym z interaktywnymi rozwiązaniami",
    href: "/podreczniki/lo/2",
    linkLabel: "Klasa 2 →",
  },
  {
    id: "2026-12-08-lo-rozszerzenia-komplet",
    date: "2026-12-08",
    dateLabel: "8 gru 2026",
    kind: "milestone",
    title: "Liceum: komplet lekcji w zakresie rozszerzonym",
    note: "Matematyka i chemia w klasach 1–4, fizyka w klasie 1 – każde wymaganie podstawy ma swoją lekcję",
    href: "/podreczniki/lo/1",
    linkLabel: "Klasa 1 →",
  },
  {
    id: "2026-12-07-chemia-rozszerzona-lo",
    date: "2026-12-07",
    dateLabel: "7 gru 2026",
    kind: "milestone",
    title: "Chemia rozszerzona w liceum (kl. 1–4)",
    note: "60 lekcji i 37 nowych scen – od orbitali i VSEPR po równowagę, redoks i cukry",
    href: "/podreczniki/lo/1",
    linkLabel: "Klasa 1 →",
  },
  {
    id: "2026-12-05-fizyka-rozszerzona-lo1",
    date: "2026-12-05",
    dateLabel: "5 gru 2026",
    kind: "content",
    title: "Fizyka rozszerzona w klasie 1 liceum",
    note: "15 lekcji mechaniki i hydrostatyki, 8 nowych scen – m.in. rzut poziomy, równia, pętla",
    href: "/podrecznik/pp2026/lo/1/fizyka?level=rozszerzony",
    linkLabel: "Klasa 1 →",
  },
  {
    id: "2026-12-05-matematyka-rozszerzona-lo1",
    date: "2026-12-05",
    dateLabel: "5 gru 2026",
    kind: "milestone",
    title: "Matematyka rozszerzona w liceum (kl. 1–4) kompletna",
    note: "12 lekcji klasy 1, kurs nierówności i zakładki przypomnień",
    href: "/podreczniki/lo/1",
    linkLabel: "Klasa 1 →",
  },
  {
    id: "2026-12-04-sp-komplet",
    date: "2026-12-04",
    dateLabel: "4 gru 2026",
    kind: "milestone",
    title: "Obecna szkoła podstawowa (kl. IV–VIII) gotowa w 100%",
    note: "3 ostatnie działy (biologia VI, fizyka VII, chemia VIII) i 30 nowych scen",
    href: "#podreczniki",
    linkLabel: "Mapa →",
  },
  {
    id: "2026-12-01-obecna-podstawa-i-nowy-uklad",
    date: "2026-12-01",
    dateLabel: "1 gru 2026",
    kind: "milestone",
    title: "Podręczniki obecnej podstawy i nowy wygląd nauki",
    note: "28 podręczników na ten rok, półka klas, motyw jasny i ciemny",
    href: "/podreczniki",
    linkLabel: "Półka →",
  },
  {
    id: "2026-11-30-liceum-i-rozszerzenie",
    date: "2026-11-30",
    dateLabel: "30 lis 2026",
    kind: "content",
    title: "Liceum podstawowe (PP 2027) i matematyka rozszerzona",
    note: "klasy II–IV, ponad 170 scen i rozwiązania krok po kroku",
  },
  {
    id: "2026-11-29-sp-nowa-podstawa-komplet",
    date: "2026-11-29",
    dateLabel: "29 lis 2026",
    kind: "content",
    title: "Szkoła podstawowa nowej podstawy (kl. IV–VIII)",
    note: "matematyka VI–VIII, biologia VII–VIII, fizyka VIII, chemia VII–VIII i I LO",
  },
  {
    id: "2026-11-28-pierwsze-pelne-roczniki",
    date: "2026-11-28",
    dateLabel: "28 lis 2026",
    kind: "content",
    title: "Pierwsze pełne roczniki i słownik pojęć",
    note: "matematyka kl. IV–V, fizyka kl. VII oraz bazowe przedmioty klasy I LO",
  },
  {
    id: "2026-11-27-start-projektu",
    date: "2026-11-27",
    dateLabel: "27 lis 2026",
    kind: "milestone",
    title: "Start projektu Podręcznik XXI",
    note: "portal, baza podstaw 2024–2027, silnik scen 3D/SVG i pierwsze rozdziały",
  },
];
