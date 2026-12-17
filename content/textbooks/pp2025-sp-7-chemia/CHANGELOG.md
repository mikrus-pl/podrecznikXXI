# Chemia, klasa VII (PP 2025) – `pp2025-sp-7-chemia`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.3.0] – 2026-12-16

### Dodano
- Rozpoznawanie piktogramów z etykiety w zadaniu 4 sprawdzianu z zasad pracy w laboratorium.

## [0.2.0] – 2026-12-01

### Dodano
- 10 nowych lekcji do wymagań obecnej podstawy, których nie pokrywała żadna przeniesiona lekcja (status `szkic`, po korekcie językowej):
  - „Masa, objętość i gęstość – obliczenia w pracowni” (`masa-objetosc-gestosc`, I.10) – rozdział „Chemia wokół nas i bezpieczne laboratorium”.
  - „Powłoki elektronowe: dlaczego pierwiastki jednej grupy są do siebie podobne” (`powloki-elektronowe-i-grupy`, II.6, II.2) – rozdział „Atom, jądro i układ okresowy”.
  - „Wspólna para elektronów: wiązanie kowalencyjne” (`wiazanie-kowalencyjne`, II.8) – rozdział „Cząsteczki, kryształy i wartościowość”.
  - „Elektroujemność: wiązanie niespolaryzowane, spolaryzowane i jonowe” (`elektroujemnosc-i-rodzaje-wiazan`, II.8) – rozdział „Cząsteczki, kryształy i wartościowość”.
  - „Mieszanina, związek chemiczny, pierwiastek: żelazo i siarka” (`mieszanina-a-zwiazek-chemiczny`, I.7) – rozdział „Reakcje chemiczne – równania i prawo zachowania masy”.
  - „Reakcje egzotermiczne i endotermiczne” (`reakcje-egzotermiczne-i-endotermiczne`, III.3) – rozdział „Reakcje chemiczne – równania i prawo zachowania masy”.
  - „Powietrze – mieszanina gazów” (`powietrze-mieszanina-gazow`, IV.5) – rozdział „Powietrze i jego składniki”.
  - „Gazy szlachetne: hel, neon, argon i reszta rodziny” (`gazy-szlachetne`, IV.6) – rozdział „Powietrze i jego składniki”.
  - „Ozon: tarcza przed promieniowaniem UV i dziura ozonowa” (`ozon-i-dziura-ozonowa`, IV.2.b) – rozdział „Powietrze i jego składniki”.
  - „Rdzewienie żelaza i jak je powstrzymać” (`korozja-zelaza`, IV.2.c) – rozdział „Spalanie, tlenki, korozja i wodór”.
- Nowy rozdział: „Powietrze i jego składniki”.
- Nowe sceny: `chemia/egzo-i-endo`, `chemia/gestosc-masa-objetosc`, `chemia/ozon-tarcza`, `chemia/rdzewienie-zelaza`, `chemia/rodziny-pierwiastkow`, `chemia/zelazo-i-siarka`.

### Zmieniono
- Opis podręcznika i opisy rozdziałów uzupełnione o nowe tematy.
- Tytuł rozdziału „Spalanie, tlenki węgla i siarki oraz wodór” → „Spalanie, tlenki, korozja i wodór”.

### Do sprawdzenia
- `reakcje-egzotermiczne-i-endotermiczne`: temperatury w przykładowym pomiarze to szacunki – sprawdzić w pracowni.
- `elektroujemnosc-i-rodzaje-wiazan`: elektroujemności z jednym miejscem po przecinku (scena `uklad-okresowy` pokazuje dwa).
- `mieszanina-a-zwiazek-chemiczny`: „magnes nie przyciąga FeS” – ujęcie podręcznikowe (lekcja wyjaśnia, że nadmiar żelaza bywa przyciągany).
- `ozon-i-dziura-ozonowa`: zależność UV-B od ilości ozonu w scenie jest umowna.
- Pojęcie „trudno rozpuszczalny” używane jak w podstawie (ogólnie, także dla substancji oznaczonych w tabeli literą N).

## [0.1.0] – 2026-12-01

### Dodano
- Pierwsze wydanie: 43 lekcje (6 rozdziałów) przeniesione z podręczników przygotowanych dla nadchodzącej podstawy (`pp2026-sp-7-chemia` – 25, `pp2026-sp-8-chemia` – 18), bo ich treść pokrywa się z wymaganiami obecnie obowiązującej podstawy (stara podstawa z 2017 r. po zmianach z 2024 r.). Kody wymagań przypisane od nowa według obecnej podstawy, układ rozdziałów dopasowany do jej działów. Treść lekcji, sceny i widżety bez zmian, poza zdaniami odwołującymi się do klas i przedmiotów nowej podstawy; odnośniki do innych lekcji prowadzą do ich kopii w podręcznikach obecnej podstawy, jeśli też zostały przeniesione.

### Do sprawdzenia
Lekcje, które wychodzą poza obecną podstawę albo pokrywają wymaganie tylko częściowo:
- „Poznajemy pracownię: szkło i sprzęt laboratoryjny” (`szklo-i-sprzet-laboratoryjny`): Rozpoznawanie 26 elementów szkła i sprzętu nie jest osobnym wymaganiem; lekcja wspiera bezpieczną pracę (I.2) i dobór sprzętu do rozdzielania mieszanin (I.6).
- „Jak zaplanować, opisać i udokumentować doświadczenie” (`jak-opisac-doswiadczenie`): Planowanie i opis doświadczenia (przykłady: rozpuszczalność soli i kredy, wpływ rozdrobnienia i mieszania na rozpuszczanie); hipoteza, zmienne i dziennik laboratoryjny wychodzą poza starą podstawę.
- „Laboratorium: moje pierwsze doświadczenie i raport” (`laboratorium-pierwsze-badanie`): Rozdzielanie mieszaniny soli i piasku: tylko sączenie i odparowanie (bez destylacji i rozdzielacza); raport laboratoryjny ponad starą podstawę.
- „Powtórka: chemia i pracownia laboratoryjna” (`powtorka-chemia-i-laboratorium`): Filary 1–2 (historia chemii, chemia w życiu i ocena źródeł) powtarzają lekcje pominięte.
- „Sprawdzian: chemia i bezpieczne laboratorium” (`sprawdzian-chemia-i-laboratorium`): Zadania 1, 2 i 11 dotyczą lekcji pominiętych (rola chemii, ocena wiarygodności informacji).
- „Wnętrze atomu: jądro i chmura elektronowa” (`budowa-atomu-i-czastki`): Skład atomu i ładunki cząstek; model chmury elektronowej zamiast powłok elektronowych (II.2) – powłok brak.
- „Reakcja jądrowa a reakcja chemiczna” (`reakcje-jadrowe-a-chemiczne`): Porównanie reakcji jądrowej i chemicznej wykracza poza starą podstawę chemii; z II.4 realizuje wyszukiwanie informacji o zastosowaniach izotopów (medycyna, datowanie ¹⁴C, energetyka).
- „Układ okresowy: mapa wszystkich pierwiastków” (`uklad-okresowy-mapa-pierwiastkow`): Z II.2 tylko numer grupy i okresu (oraz liczba elektronów walencyjnych w scenie), bez liczby powłok elektronowych.
- „Warsztat: szyfr układu okresowego i budowa drobin” (`jak-czytac-uklad-okresowy-cwiczenia`): Ćwiczenia bez powłok elektronowych (II.2 tylko częściowo).
- „Powtórka: atom, jony i układ okresowy” (`powtorka-atom-i-uklad`): Zawiera też powtórkę reakcji jądrowych (poza starą podstawą).
- „Sprawdzian: budowa atomu i układ okresowy” (`sprawdzian-atom-i-uklad`): Zawiera też pytania o reakcje jądrowe (poza starą podstawą).
- „Modele cząsteczek i kryształy molekularne” (`modele-czasteczek-i-krysztaly-molekularne`): Modele cząsteczek i kryształy molekularne; z II.11 tylko niska temperatura topnienia, z I.3/I.4 – ułożenie drobin i topnienie.
- „Kryształ jonowy: dlaczego sól kuchenna nie ma cząsteczek” (`krysztal-jonowy-soli`): Z II.11 temperatura topnienia i kruchość kryształu jonowego, bez przewodzenia prądu.
- „Wzory strukturalne kwasów i łańcuchów węglowych” (`wzory-strukturalne-kwasy-i-wegiel`): Rysowanie wzorów z wartościowości; wzory kwasów tlenowych, alkanów, metanolu, etanolu i kwasu octowego wyprzedzają działy VI, VIII i IX (kl. VIII). Zostaje w kl. VII, bo powtórka i sprawdzian rozdziału je ćwiczą.
- „Równania reakcji i bilansowanie współczynników” (`bilansowanie-rownan-chemicznych`): Tylko forma cząsteczkowa; zapis jonowy pojawia się w kl. VIII (dysocjacja, zobojętnianie).
- „Laboratorium: prawo zachowania masy i prawo stałości składu” (`prawo-zachowania-masy-i-stalosci-skladu`): Prawo zachowania masy (podstawa bilansowania w III.2); prawa stałości składu nie ma w obecnej podstawie.
- „Powtórka: równania, masa i szybkość reakcji” (`powtorka-reakcje-chemiczne`): Filary o obliczeniach masowych i szybkości reakcji powtarzają lekcje pominięte.
- „Sprawdzian: reakcje chemiczne” (`sprawdzian-reakcje-chemiczne`): Zadania o obliczeniach masowych i szybkości reakcji dotyczą lekcji pominiętych.
- „Wodór jako nośnik energii: szanse i wyzwania” (`wodor-nosnik-energii-przyszlosci`): Zastosowania wodoru; gospodarka wodorowa, „kolory” wodoru i ogniwa paliwowe wychodzą poza starą podstawę.
- „Co dzieje się w szklance? Model drobinowy roztworu” (`model-drobinowy-roztworu`): Rozpuszczanie i dyfuzja w modelu drobinowym; z V.1 brak budowy cząsteczki wody, koloidów i zawiesin.
- „Laboratorium: wyznaczamy rozpuszczalność soli i szukamy błędów” (`laboratorium-wyznaczanie-rozpuszczalnosci`): Ilościowe wyznaczanie rozpuszczalności i analiza błędów pomiarowych wychodzą poza starą podstawę.
