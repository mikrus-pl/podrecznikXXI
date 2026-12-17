# Matematyka, klasa VII (PP 2025) – `pp2025-sp-7-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.0] – 2026-12-16

### Dodano
- Zadanie 9 z analizy danych pokazuje dwa słupki. Po odpowiedzi można przesunąć początek osi.
- Piktogramy z zadania 13 o liczbie stacji ładowania z porównaniem pól po odsłonięciu rozwiązania.

## [0.2.0] – 2026-12-01

### Dodano
- 8 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Rozwiązanie zadania zapisane wyrażeniem algebraicznym” (`rozwiazanie-zadania-jako-wyrazenie`, kl7-8.III.4) – rozdział „Wyrażenia algebraiczne i przekształcanie wzorów”.
  - „Zbiory liczb na osi liczbowej” (`zbiory-liczb-na-osi`, kl7-8.X.1) – rozdział „Oś liczbowa i układ współrzędnych”.
  - „Środek odcinka i punkty kratowe na prostej” (`srodek-odcinka-i-punkty-kratowe`, kl7-8.X.4, kl7-8.X.6) – rozdział „Oś liczbowa i układ współrzędnych”.
  - „Kąty wierzchołkowe są równe – twierdzenie i jego dowód” (`katy-wierzcholkowe-twierdzenie`, kl7-8.VIII.1) – rozdział „Geometria płaska – kąty, trójkąty, symetrie i wielokąty”.
  - „Dwie proste na płaszczyźnie. Kąty odpowiadające i naprzemianległe” (`proste-rownolegle-i-katy`, kl7-8.VIII.2, kl7-8.VIII.3) – rozdział „Geometria płaska – kąty, trójkąty, symetrie i wielokąty”.
  - „Kąty w trójkącie – obliczenia z uzasadnieniem” (`katy-w-trojkacie-obliczenia`, kl7-8.VIII.6) – rozdział „Geometria płaska – kąty, trójkąty, symetrie i wielokąty”.
  - „Nierówność trójkąta – kiedy droga na skróty jest najkrótsza” (`nierownosc-trojkata`, kl7-8.VIII.5) – rozdział „Geometria płaska – kąty, trójkąty, symetrie i wielokąty”.
  - „Diagram kołowy – od danych do wycinków koła” (`diagram-kolowy-krok-po-kroku`, kl7-8.XIII.2) – rozdział „Dane, wykresy i średnia arytmetyczna”.
- Nowe sceny: `matematyka/diagram-kolowy`, `matematyka/odcinek-na-kracie`, `matematyka/zakret-miedzy-rownoleglymi`, `matematyka/zbior-na-osi`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.
- Tytuł rozdziału „Układ współrzędnych” → „Oś liczbowa i układ współrzędnych”.
- Tytuł rozdziału „Geometria płaska – symetrie, przystawanie i wielokąty” → „Geometria płaska – kąty, trójkąty, symetrie i wielokąty”.

### Do sprawdzenia
- `proste-rownolegle-i-katy`: przyjęto, że proste pokrywające się też zaliczamy do równoległych – część podręczników tej umowy nie stosuje.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 50 lekcji (8 rozdziałów) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-5-matematyka` – 4, `pp2026-sp-7-matematyka` – 46), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Podwyżki, obniżki, cena sprzed zmiany i punkty procentowe” (`podwyzki-obnizki-i-punkty-procentowe`): punkty procentowe wykraczają poza obecną podstawę
- „Lokaty roczne, koszty kredytu i podatki w codziennym życiu” (`lokaty-kredyty-i-podatki`): lokaty i VAT to konteksty kl7-8.V.5; koszt kredytu, podatek Belki i PIT wykraczają poza podstawę
- „Powtórka: procenty, finanse i proporcjonalność” (`powtorka-procenty-i-proporcje`): część zadań dotyczy kredytów i podatków spoza podstawy
- „Sprawdzian: procenty, finanse i proporcje” (`sprawdzian-procenty-i-proporcje`): część zadań dotyczy kredytów i podatków spoza podstawy
- „Potęgi liczb wymiernych, znaki i tajemnica wykładnika zero” (`potegi-liczb-wymiernych-i-znaki`): wykładnik zero wykracza poza podstawę (kl7-8.I dotyczy wykładników dodatnich)
- „Wykładniki ujemne: co właściwie znaczy potęga z minusem?” (`wykladniki-ujemne-czyli-odwrotnosc`): potęgi o wykładnikach ujemnych w ogólności wykraczają poza podstawę; lekcja wyjaśnia 10^−k potrzebne w notacji wykładniczej, a kolejne lekcje rozdziału z niej korzystają
- „Mnożenie i dzielenie potęg o tej samej podstawie” (`mnozenie-i-dzielenie-poteg-o-tej-samej-podstawie`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Potęga potęgi oraz iloczyn i iloraz potęg o tym samym wykładniku” (`potega-potegi-i-te-same-wykladniki`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Warsztat: łączenie praw działań na potęgach i notacji” (`porownywanie-i-dzialania-na-potegach`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Powtórka: potęgi i notacja wykładnicza” (`powtorka-potegi-i-notacja`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Sprawdzian: potęgi i notacja wykładnicza” (`sprawdzian-potegi-i-notacja`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków” (`laczenie-poteg-pierwiastkow-i-nawiasow`): część przykładów używa potęg o wykładnikach ujemnych – obecna podstawa wymaga ich tylko w zapisie 10^k notacji wykładniczej
- „Mnożenie jednomianu przez sumę i wyłączanie przed nawias” (`mnozenie-jednomianu-przez-sume-i-wylaczanie`): wyłączanie wspólnego czynnika przed nawias nie występuje w obecnej podstawie
- „Powtórka: równania i zadania tekstowe” (`powtorka-rownania-kl7`): część zadań z dwiema niewiadomymi dotyczy pominiętej lekcji o dwóch równaniach
- „Sprawdzian: równania pierwszego stopnia” (`sprawdzian-rownania-kl7`): część zadań z dwiema niewiadomymi dotyczy pominiętej lekcji o dwóch równaniach
- „Odległości punktów i figury w układzie współrzędnych” (`odleglosci-w-ukladzie-wspolrzednych`): długości tylko odcinków poziomych i pionowych (bez twierdzenia Pitagorasa); środek odcinka (X.4) tylko w jednym zadaniu
- „Symetria osiowa i środkowa – w geometrii i architekturze” (`symetria-osiowa-i-srodkowa`): część projektowa (analiza architektury) to doświadczenie edukacyjne nowej podstawy
- „Wielokąty foremne oraz podział figur na części” (`wielokaty-foremne-i-dzielenie-figur`): suma kątów n-kąta i dzielenie figur na części (kl4-6.XI.5) wykraczają poza samo pojęcie wielokąta foremnego
- „Wykresy zależności w czasie: droga, płace, koszty życia i inflacja” (`wykresy-zaleznosci-droga-inflacja-koszty`): ocena wiarygodności źródeł i inflacja wykraczają poza podstawę
- „Średnia arytmetyczna kontra mediana: kiedy średnia myli?” (`srednia-kontra-mediana-w-finansach`): mediana nie występuje w obecnej podstawie
- „Projekt: badanie danych środowiskowych i średnia” (`projekt-dane-i-srednia`): forma projektu; zbieranie danych, tabela, wykres i średnia zgodne z kl7-8.XIII
- „Projekt: ten sam zestaw danych, trzy różne wykresy” (`projekt-manipulacje-na-wykresach`): techniki manipulacji i arkusz kalkulacyjny wykraczają poza podstawę
- „Powtórka: dane, wykresy, średnia i mediana” (`powtorka-statystyka-kl7`): mediana nie występuje w obecnej podstawie
- „Sprawdzian: analiza danych i wykresów” (`sprawdzian-statystyka-kl7`): mediana nie występuje w obecnej podstawie
