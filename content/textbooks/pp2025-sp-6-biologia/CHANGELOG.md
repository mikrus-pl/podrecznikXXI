# Biologia, klasa VI (PP 2025) – `pp2025-sp-6-biologia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.4.0] – 2026-12-16

### Dodano
- Trzy niepodpisane okazy stawonogów w sprawdzianie z bezkręgowców. Nazwy grup pojawiają się po odsłonięciu rozwiązania.

## [0.3.0] – 2026-12-04

### Dodano
- Sceny interaktywne w przeglądzie bezkręgowców i kręgowców – 18 nowych scen (SVG) i 34 nowe osadzenia; każda lekcja poza sprawdzianami ma teraz scenę:
  - `biologia/plazince-i-nicienie-budowa` – wypławek i glista z góry i w przekroju poprzecznym, droga pokarmu przez jeden albo dwa otwory – lekcja `plazince-i-nicienie`.
  - `biologia/tlen-a-grubosc-ciala` – ile komórek dostaje tlen przy różnej grubości ciała, bez układu krwionośnego i z nim – lekcje `plazince-i-nicienie` i `pierscienice-skaposzczety-i-pijawki`.
  - `biologia/pierscienice-budowa-i-ruch` – pełzanie dżdżownicy (mięśnie okrężne i podłużne, szczecinki) i kroczenie pijawki na przyssawkach – lekcja `pierscienice-skaposzczety-i-pijawki`.
  - `biologia/mieczaki-trzy-gromady` – ten sam plan budowy u ślimaka, małża i ośmiornicy; filtrowanie wody przez małża, napęd odrzutowy ośmiornicy – lekcja `mieczaki-slimaki-malze-glowonogi`.
  - `biologia/stawonogi-plan-budowy` – rak, pająk i pszczoła: części ciała, pary odnóży, czułków i skrzydeł do policzenia na rysunku – obie lekcje o stawonogach i powtórka bezkręgowców.
  - `biologia/owad-przystosowania`, `biologia/owad-tchawki`, `biologia/owad-przeobrazenie` – pięć aparatów gębowych, droga tlenu tchawkami do mięśni, przeobrażenie zupełne i niezupełne – lekcja `stawonogi-owady-mistrzowie-przystosowan`.
  - `biologia/ryba-skrzela`, `biologia/ryba-przystosowania`, `biologia/ryba-rozwoj` – skrzela w wodzie i na powietrzu, budowa okonia z pęcherzem pławnym, rozwój od ikry do dorosłej ryby – lekcja `ryby-kostnoszkieletowe`.
  - `biologia/plaz-skora`, `biologia/plaz-przeobrazenie` – wymiana gazowa przez wilgotną i suchą skórę, sześć etapów od skrzeku do żaby – lekcja `plazy-zycie-na-granicy-dwoch-swiatow`.
  - `biologia/gad-przystosowania-do-ladu` – skóra, płuca, kończyny i jajo jaszczurki w porównaniu z żabą – lekcja `gady-podboj-ladu`.
  - `biologia/ptak-dzioby-i-nogi`, `biologia/ptak-przystosowania-do-lotu` – dzioby i nogi pięciu ptaków; pióra, mięśnie i grzebień mostka, kości pneumatyczne, worki powietrzne – lekcja `ptaki-mistrzowie-przestworzy`.
  - `biologia/ssak-cechy-i-konczyny` – kończyny wilka, kreta, nietoperza i delfina z tymi samymi kośćmi; przekrój skóry z gruczołami – lekcja `ssaki-lozyskowe` (rozwój płodu: istniejąca scena `biologia/ciaza-i-lozysko` z nowymi krokami).
  - `biologia/plaz-przejscie-dla-zwierzat` – wędrówka ropuch przez drogę bez ochrony oraz z płotkiem i tunelem – lekcja `czlowiek-a-roznorodnosc-kregowcow`.
- Obie powtórki dostały sekcję „Przypomnij sobie w obrazie” (bezkręgowce: plan budowy stawonogów; kręgowce: klucz do oznaczania i scena o zmienno- i stałocieplności).

### Poprawiono
- `czlowiek-a-roznorodnosc-kregowcow`: osadzenie sceny o zarastającej łące – pierwszy krok pokazuje łąkę koszoną, tak jak mówi tekst; objaśnione słowo „sukcesja”.
- `ssaki-lozyskowe`: „płuca pęcherzykowate” → „płuca pęcherzykowe” (jedna nazwa w całej lekcji).
- `plazince-i-nicienie`: szyk zdania o ciśnieniu płynu w ciele nicienia.

## [0.2.0] – 2026-12-04

### Dodano
- 15 nowych lekcji (po pełnej recenzji merytorycznej i językowej Carbon High, status `szkic`), domykających przegląd bezkręgowców i kręgowców klasy VI do 100% wymagań obecnej podstawy:
  - Rozdział „Bezkręgowce – od płazińców do mięczaków” (+7 lekcji do 2 istniejących):
    - „Płazińce i nicienie: spłaszczone i obłe ciała bez odnóży” (`plazince-i-nicienie`, II.6.2.a, II.6.2.b, II.6.3.a, II.6.3.b),
    - „Pierścienice: skąposzczety i pijawki w glebie i wodzie” (`pierscienice-skaposzczety-i-pijawki`, II.6.4.a, II.6.4.c),
    - „Stawonogi cz. 1: skorupiaki i pajęczaki” (`stawonogi-skorupiaki-i-pajeczaki`, II.6.5.a, II.6.5.c),
    - „Stawonogi cz. 2: owady – mistrzowie przystosowań” (`stawonogi-owady-mistrzowie-przystosowan`, II.6.5.a, II.6.5.c),
    - „Mięczaki: ślimaki, małże i głowonogi” (`mieczaki-slimaki-malze-glowonogi`, II.6.6.a, II.6.6.c),
    - „Powtórka: przegląd bezkręgowców” (`powtorka-bezkregowce`, II.6.2.a–II.6.7),
    - „Sprawdzian: bezkręgowce” (`sprawdzian-bezkregowce`, II.6.2.a–II.6.6.c).
  - Rozdział „Kręgowce – od ryb do ssaków” (+8 lekcji do 1 istniejącej):
    - „Ryby kostnoszkieletowe: mistrzowie życia w wodzie” (`ryby-kostnoszkieletowe`, II.6.8.a, II.6.8.c, II.6.8.d),
    - „Płazy bezogonowe i ogoniaste: życie na granicy wody i lądu” (`plazy-zycie-na-granicy-dwoch-swiatow`, II.6.9.a, II.6.9.c, II.6.9.d),
    - „Gady: pierwsi prawdziwi zdobywcy suchego lądu” (`gady-podboj-ladu`, II.6.10.a, II.6.10.c, II.6.10.d),
    - „Ptaki: pióra, skrzydła i mistrzostwo lotu” (`ptaki-mistrzowie-przestworzy`, II.6.11.a, II.6.11.b, II.6.11.d, II.6.11.e),
    - „Ssaki łożyskowe: futro, mleko i opieka nad potomstwem” (`ssaki-lozyskowe`, II.6.12.a, II.6.12.b, II.6.12.d, II.6.12.e),
    - „Człowiek a różnorodność kręgowców: zagrożenia i ochrona” (`czlowiek-a-roznorodnosc-kregowcow`, II.6.13.c) – ze sceną `biologia/gatunki-inwazyjne` (tryb `sukcesja`),
    - „Powtórka: przegląd kręgowców” (`powtorka-kregowce`, II.6.8.a–II.6.13.c),
    - „Sprawdzian: kręgowce” (`sprawdzian-kregowce`, II.6.8.a–II.6.13.c).

### Zmieniono
- Dotychczasowy łączony rozdział o bezkręgowcach i kręgowcach rozdzielono na dwa przejrzyste rozdziały („Bezkręgowce – od płazińców do mięczaków” oraz „Kręgowce – od ryb do ssaków”), bez zmiany identyfikatorów istniejących lekcji.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 9 lekcji (2 rozdziały) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-7-biologia` – 6, `pp2026-sp-8-biologia` – 3), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.
