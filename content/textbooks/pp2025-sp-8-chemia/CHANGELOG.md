# Chemia, klasa VIII (PP 2025) – `pp2025-sp-8-chemia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.5.0] – 2026-12-16

### Dodano
- Model czterech kwasów monokarboksylowych z obrotem, wzorami strukturalnymi i numeracją od grupy –COOH.

## [0.4.0] – 2026-12-04

### Dodano
- Sceny interaktywne w rozdziale „Substancje chemiczne o znaczeniu biologicznym” – sześć nowych scen (SVG) i 8 nowych osadzeń; każda lekcja poza sprawdzianem ma teraz scenę:
  - `chemia/kwasy-tluszczowe-woda-bromowa` – trzy probówki z wodą bromową i środek łańcucha kwasu w powiększeniu: w kwasie oleinowym brom przyłącza się do wiązania podwójnego, w nasyconym nie reaguje – lekcja `wyzsze-kwasy-karboksylowe-tluszczowe` i powtórka.
  - `chemia/tluszcz-z-glicerolu-i-kwasow` – glicerol i trzy cząsteczki kwasu tłuszczowego łączą się w tłuszcz i trzy cząsteczki wody – lekcja `tluszcze-estry-glicerolu`.
  - `chemia/kondensacja-glicyny` – dwie cząsteczki glicyny, odejście wody, wiązanie peptydowe i licznik atomów – lekcja `aminokwasy-i-bialka`.
  - `chemia/bialko-wysalanie-i-denaturacja` – roztwór białka i cztery odczynniki: wysalanie cofa się po dolaniu wody, denaturacja nie – lekcja `aminokwasy-i-bialka` i powtórka.
  - `chemia/sacharoza-z-glukozy-i-fruktozy` – połączenie dwóch cukrów prostych z rachunkiem atomów C, H, O – lekcja `cukry-proste-i-dwucukry`.
  - `chemia/proba-jodowa-skrobia` – jedenaście próbek z tabeli doświadczenia, kropla płynu Lugola i budowa skrobi oraz celulozy w powiększeniu – lekcja `wielocukry-skrobia-celuloza-i-proba-jodowa`.
- „Powtórka: tłuszcze, aminokwasy, białka i cukry” – sekcja „Przypomnij sobie w obrazie” (dwie sceny).

### Zmieniono
- Scena `chemia/cis-tluszcze-i-micele-mydla` (powstała dla liceum) dostała opcjonalny parametr `etykiety`; w lekcji `tluszcze-estry-glicerolu` (`etykiety: sp`) skala temperatury mówi „nienasycony” zamiast „cis”. Lekcje liceum działają jak dotąd.

## [0.3.0] – 2026-12-04

### Dodano
- Nowy rozdział „Substancje chemiczne o znaczeniu biologicznym” – 7 lekcji domykających wszystkie brakujące wymagania działu X obecnej podstawy dla klasy VIII (status `szkic`, po pełnej recenzji merytorycznej i językowej Carbon High):
  - „Kwasy tłuszczowe: palmitynowy, stearynowy i oleinowy” (`wyzsze-kwasy-karboksylowe-tluszczowe`, X.1, X.2).
  - „Tłuszcze – estry glicerolu i kwasów tłuszczowych” (`tluszcze-estry-glicerolu`, X.3) – ze sceną `chemia/cis-tluszcze-i-micele-mydla` (tryb `upakowanie`).
  - „Aminokwasy i białka: od glicyny do wiązania peptydowego” (`aminokwasy-i-bialka`, X.4, X.5, X.6 – obejmuje też różnicę między odwracalną koagulacją/wysalaniem a denaturacją oraz wykrywanie białek stężonym kwasem azotowym(V)).
  - „Cukry proste i dwucukry: glukoza, fruktoza i sacharoza” (`cukry-proste-i-dwucukry`, X.7).
  - „Laboratorium: skrobia, celuloza i wykrywanie skrobi jodem” (`wielocukry-skrobia-celuloza-i-proba-jodowa`, X.7, X.8).
  - „Powtórka: tłuszcze, aminokwasy, białka i cukry” (`powtorka-substancje-biologiczne`, X.1–X.8).
  - „Sprawdzian: substancje o znaczeniu biologicznym” (`sprawdzian-substancje-biologiczne`, X.1–X.8).

### Zmieniono
- Opis podręcznika rozszerzony o rozdział „Substancje chemiczne o znaczeniu biologicznym”.

## [0.2.0] – 2026-12-01

### Dodano
- 10 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Laboratorium: jak otrzymać wodorotlenek i kwas” (`otrzymywanie-wodorotlenkow-i-kwasow`, VI.2) – rozdział „Kwasy, wodorotlenki, pH i sole”.
  - „Sole w wodzie: dysocjacja elektrolityczna soli” (`dysocjacja-soli`, VII.4) – rozdział „Kwasy, wodorotlenki, pH i sole”.
  - „Reakcje strąceniowe i tabela rozpuszczalności” (`reakcje-straceniowe`, VII.5) – rozdział „Kwasy, wodorotlenki, pH i sole”.
  - „Alkeny i alkiny: wiązanie podwójne i potrójne” (`alkeny-i-alkiny`, VIII.1, VIII.5) – rozdział „Paliwa i węglowodory”.
  - „Eten i etyn: spalanie, przyłączanie bromu i zastosowania” (`eten-i-etyn`, VIII.6, VIII.8) – rozdział „Paliwa i węglowodory”.
  - „Polietylen: od etenu do folii” (`polietylen`, VIII.7) – rozdział „Paliwa i węglowodory”.
  - „Glicerol – alkohol z trzema grupami –OH” (`glicerol`, IX.3) – rozdział „Alkohole, kwasy karboksylowe i estry”.
  - „Kwasy karboksylowe: od mrówek do octu” (`kwasy-karboksylowe`, IX.4) – rozdział „Alkohole, kwasy karboksylowe i estry”.
  - „Kwas octowy: właściwości i reakcje” (`kwas-octowy`, IX.5) – rozdział „Alkohole, kwasy karboksylowe i estry”.
  - „Estry: kwas spotyka alkohol” (`estry`, IX.6) – rozdział „Alkohole, kwasy karboksylowe i estry”.
- Nowe rozdziały: „Paliwa i węglowodory”, „Alkohole, kwasy karboksylowe i estry”.
- Nowe sceny: `chemia/alkeny-i-alkiny`, `chemia/dysocjacja-soli`, `chemia/otrzymywanie-wodorotlenkow-i-kwasow`, `chemia/woda-bromowa`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.
- Do rozdziału „Paliwa i węglowodory” przeniesiono lekcje: `paliwa-kopalne-i-destylacja-ropy`, `klimat-katalizatory-i-oze`, `alkany-budowa-i-modele`, `spalanie-alkanow`.
- Do rozdziału „Alkohole, kwasy karboksylowe i estry” przeniesiono lekcje: `alkohole-metanol-i-etanol`, `toksycznosc-metanolu-i-etanolu`, `powtorka-paliwa-i-energia`, `sprawdzian-paliwa-i-energia`.
- Rozdział „Paliwa, węglowodory i alkohole” podzielono – jego lekcje są w nowych rozdziałach.

### Do sprawdzenia
- `reakcje-straceniowe`: tabela rozpuszczalności bez kolumny Mg²⁺; węglany Cu, Al i Fe(III) oznaczone „–”.
- `estry`: „octan pentylu – zapach gruszek i bananów” (ściśle: octan izopentylu) – uproszczenie.
- Powtórka i sprawdzian rozdziałów nie obejmują jeszcze nowych lekcji.

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 18 lekcji (2 rozdziały) przeniesionych z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-8-chemia` – 18), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Sześć najważniejszych kwasów: wzory, nazwy i modele” (`kwasy-wzory-nazwy-modele`): Pięć kwasów nieorganicznych z VI.1 i kwas octowy; brak H₂S i H₂SO₃.
- „Dysocjacja elektrolityczna: skąd biorą się jony H⁺ i OH⁻” (`dysocjacja-kwasow-i-zasad`): Dysocjacja tylko jednoetapowa; brak zapisu stopniowego dla H₂S i H₂CO₃.
- „Sole: kation metalu spotyka anion reszty kwasowej” (`sole-budowa-wzory-nazwy`): Sole sześciu omawianych kwasów (m.in. octany); brak siarczków i siarczanów(IV).
- „Alkohole: metanol i etanol – budowa, palność i biopaliwa” (`alkohole-metanol-i-etanol`): Z IX.1 tylko metanol i etanol (bez alkoholi C3–C4 i podziału na mono- i polihydroksylowe); biopaliwa ponad starą podstawę.
- „Powtórka: paliwa, węglowodory, alkohole i wodór” (`powtorka-paliwa-i-energia`): Blok 3 (przemiany energii, elektroliza, wodór) powtarza lekcje z kl. VII i lekcję pominiętą o przemianach energii.
- „Sprawdzian: paliwa i energia przyszłości” (`sprawdzian-paliwa-i-energia`): Zadania 4 i 8 sprawdzają też treści z kl. VII (spalanie węgla i siarki, wodór), zadanie 7 – pominiętą lekcję o przemianach energii.
