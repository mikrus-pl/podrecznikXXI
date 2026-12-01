# Fizyka, klasa VII (PP 2025) – `pp2025-sp-7-fizyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-12-01

### Dodano
- 8 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Ile cyfr w wyniku? Cyfry znaczące i zaokrąglanie” (`cyfry-znaczace`, I.6) – rozdział „Jak fizyk bada świat”.
  - „Ruch jest względny: układ odniesienia, tor i droga” (`wzglednosc-ruchu`, II.1, II.2, II.3) – rozdział „Ruch i siły”.
  - „Czytamy wykresy ruchu: prędkość, droga i przyspieszenie” (`wykresy-ruchu`, II.6, II.9) – rozdział „Ruch i siły”.
  - „Doświadczenie: wyznaczamy prędkość z pomiaru drogi i czasu” (`pomiar-predkosci`, II.18.b, II.4) – rozdział „Ruch i siły”.
  - „Masa i gęstość: kilogram żelaza czy kilogram pierza?” (`masa-i-gestosc`, V.1, V.2) – rozdział „Właściwości materii: masa, gęstość, siły międzycząsteczkowe”.
  - „Doświadczenie: wyznaczamy gęstość ciała stałego” (`wyznaczanie-gestosci`, V.9.a, V.2) – rozdział „Właściwości materii: masa, gęstość, siły międzycząsteczkowe”.
  - „Cząsteczki się przyciągają: krople, menisk i napięcie powierzchniowe” (`sily-miedzyczasteczkowe`, V.8) – rozdział „Właściwości materii: masa, gęstość, siły międzycząsteczkowe”.
  - „Pokazy: prawo Pascala i ciśnienie w głębi cieczy” (`pokazy-cisnienia-cieczy`, V.9.d, V.5, V.6) – rozdział „Ciśnienie i pływanie ciał”.
- Nowy rozdział: „Właściwości materii: masa, gęstość, siły międzycząsteczkowe”.
- Nowe sceny: `fizyka/gestosc`, `fizyka/pokazy-cisnienia-cieczy`, `fizyka/sily-miedzyczasteczkowe`, `fizyka/wykres-ruchu-odczyt`, `fizyka/wzglednosc-ruchu`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.

### Do sprawdzenia
- `sily-miedzyczasteczkowe`: kąty zwilżania w scenie są umowne.
- `masa-i-gestosc`: gęstości przybliżone (sosna ok. 0,5 g/cm³, lód 920 kg/m³, para wodna 0,6 kg/m³ w 100 °C).
- Wymaganie V.9.c (pokaz konwekcji i napięcia powierzchniowego) czeka na lekcję o konwekcji z działu IV.
- Powtórka i sprawdzian rozdziałów nie obejmują jeszcze nowych lekcji.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 32 lekcje (5 rozdziałów) przeniesione z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-7-fizyka` – 15, `pp2026-sp-8-fizyka` – 17), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Fizyka wokół nas: patrzę i pytam” (`fizyka-wokol-nas`): Zjawisko fizyczne i pytanie badawcze; czynniki istotne pojawiają się tylko jako pytania „od czego zależy?”.
- „Hipoteza: czy cięższe spada szybciej?” (`hipoteza-spadanie`): Główny temat to hipoteza i jej sprawdzanie; spadek swobodny (niezależność od masy, rozpędzanie) tylko jakościowo, bez pojęcia przyspieszenia.
- „Pomiar: liczba, jednostka i przyrząd” (`przyrzady-pomiarowe`): Przedrostki tylko kilo-, centy-, mili- (bez mikro-, hekto-, mega-).
- „Jak odczytać przyrząd? Zakres i działka elementarna” (`zakres-i-dzialka`): Zakres, działka elementarna i odczyt menzurki; samo pojęcie niepewności rozwija następna lekcja.
- „Wykres mówi: o ile i jak szybko?” (`zmiana-i-tempo`): Wyznaczanie zmiany wielkości i tempa jej zmiany wykracza poza I.8; przygotowuje do pojęcia prędkości (II.4).
- „Projekt: zjawisko, które mnie zaciekawiło” (`projekt-moje-zjawisko`): Projekt i prezentacja pokazu wykraczają poza wymagania; realizuje opis pokazu i zasady bezpieczeństwa.
- „Ciśnienie: dlaczego narty nie zapadają się w śniegu?” (`t-3-p1-3`): Ciśnienie ciał stałych (siła nacisku, p = F/S); V.3 mówi o sile parcia w cieczach i gazach – ten sam związek, inny kontekst.
