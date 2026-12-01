# Matematyka, klasa IV (PP 2026) – `pp2026-sp-4-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.6.2] – 2026-12-01

### Poprawiono
- „Ułamek – część całości”, scena z pizzą: w każdym kroku przewodnika widać całą pizzę, wzięte kawałki i zapis ułamka. Wcześniej w krokach 2–4 kamera podlatywała do brzegu deski albo do miejsca, w którym wzięty kawałek był przed obrotem pizzy – pizza była ucięta, wziętego kawałka nie było w kadrze, a reszta modelu przygasała. Kroki nie przestawiają już kamery (bez `focus`), a liczbę, o której mówi krok, wyróżnia `akcent` (licznik albo mianownik).
- Ta sama scena, krok „Całość”: bez zapisu ułamka – pokazywał „0/1, zero całych” obok zdania „zapisujemy ją jako 1”.
- Ta sama scena: zapis ułamka stoi nad tylnym brzegiem deski i odsuwa się, gdy kawałki wychodzą do tyłu, więc nie zachodzi na pizzę (na telefonie zachodził); w trybie „Odkrywaj” znacznik pozostałych kawałków nie zasłania podpisu słownego.

## [0.6.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 71 lekcjach w nowym układzie: na górze zadanie z liczbami, „Sposób” jednym zdaniem, wiersze rachunku z krótkim opisem, co robimy, i „Wynik” na końcu; osobne podpunkty (a, b, c…) we własnych kartach, bez strzałek między nimi. Usunięte nagłówki kroków („Krok 1 – …”, „Podpunkt b) – …”), zdania „Przechodzimy do podpunktu…” i objaśnienia „Dlaczego tak?”, które powtarzały rachunek słowami (856 → 113). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Skala i plan”: tytuł zadania zgodny z treścią – „guzik pod lupą” (było: „moneta”).
- „Pole prostokąta”, zadanie 3a: jednostka po obu stronach równości (było `54 : 6 = 9 m`).
- „Powtórka – miary”: szyk zdania „tym przez większą liczbę dzielimy”.

## [0.6.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 72 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.5.1] – 2026-11-29

### Poprawiono
- Przecinek dziesiętny we wzorach bez odstępu: $0{,}25$ zamiast „0, 25” (1447 liczb w lekcjach z ułamkami dziesiętnymi i pieniędzmi).
- Wielowierszowe teksty w zadaniach i ramkach (20 pól w 6 lekcjach) bez dosłownego „\n” na ekranie.
- Neutralne zwroty do ucznia zamiast „sam” (6 miejsc): `diagramy`, `kolejnosc-dzialan`, `mnozenie-rowne-grupy`, `kwadraty-i-szesciany`, `rysujemy-cyrklem`, `skala-i-plan`.
- „Co to jest pole? Mierzymy kwadratami”: tytuł zadania 2 zgodny z treścią („domek z połówek kratki”, było: „latawiec”), poprawiona składnia „Każda z tych pięciu figur ma zupełnie inny kształt…”.
- „Czytamy paragon i porównujemy ceny”: w scenie pusta opcja wyboru oznaczona półpauzą (była długa pauza).
- „Ułamki dziesiętne na osi liczbowej”: ciąg $0{,}20$; …; $0{,}30$ zapisany osobnymi liczbami – na telefonie zawija się zamiast poszerzać stronę.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 18 lekcji.

## [0.5.0] – 2026-11-28

### Dodano
- **Sceny interaktywne w 30 kolejnych lekcjach** (razem 98 ze 106 lekcji ma scenę; bez scen zostają tylko sprawdziany). Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty.
  - *Rachunek pamięciowy i obliczenia pośrednie:* `skoki-na-osi` (dopełnianie do dziesiątki, metoda kasjerki, liczba prawie okrągła – skok za daleko i poprawka), `szacowanie-kwot` (w górę, w dół, do najbliższej; czy oszacowanie rozstrzyga), `przyjazne-pary` (przemienność i łączność na paskach, schodki Gaussa, odejmowanie kilku wydatków), `rozklad-na-rzedy` (rozkład na setki, dziesiątki i jedności, znak równości jako waga, odejmowanie z rozkładem).
  - *Porównywanie i zadania tekstowe:* `paski-porownania` („o ile?” i „ile razy?” na tym samym obrazku, zdania odwrócone, pułapka słów „więcej” i „mniej”), `rysunek-do-zadania` (cztery kroki: dane, rysunek, plan, sprawdzenie; dana zbędna i pomyłka, którą rysunek zdradza).
  - *Działania odwrotne i mnożenie przez 10, 100, 1000:* `maszyna-liczbowa` (całość i dwie części z zakrytym okienkiem, cofanie maszyny), `przesuwanie-cyfr` (cyfry w tabeli rzędów, pułapka ukrytego zera, skreślanie zer parami).
  - *Zakupy, masa i budżet:* `cena-ilosc-wartosc` (zgrana trójka, zakryta liczba, porównanie ofert), `paragon` (czytanie paragonu, szacowanie w kolejce, cena za litr i kilogram), `tabela-proporcji` (dwie spięte osie, podwajanie i połowienie, kontrprzykład), `waga-sklepowa` (porcja jako część kilograma, dwie paczki, przepis i spiżarnia), `budzet-slupki` (cztery tygodnie Amelii, efekt drobiazgów; koszt wycieczki na ucznia i test choroby).
  - *Dane i łamigłówki:* `plotki-i-diagram` (od karteczek przez płotki po 5 do diagramu, kontrola sumy), `kwadrat-magiczny`, `gra-21` (strategia od końca).
  - *Powtórki i projekty:* jedenaście powtórek oraz projekty „Plan naszej klasy” i „Ułamki w kuchni” zaczynają się od „Przypomnij sobie w obrazie” – istniejącej sceny z nowymi krokami na liczbach z danej lekcji.

### Poprawiono
- „Szacowanie wyników”: w quizie zaokrąglenie 14 zł w górę do pełnej dziesiątki to 20 zł, a suma 60 zł (było: 15 zł i 55 zł).
- Scena `rozmienianie-calosci`: dwuwierszowy podpis pod działaniem nie wychodzi poza kadr na szerokim ekranie.

## [0.4.0] – 2026-11-28

### Dodano
- **Sceny interaktywne w 58 kolejnych lekcjach** (razem 68 ze 106 lekcji ma scenę), według `docs/ANIMACJE-MATEMATYKA-4-5.md`. Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty.
  - *Dodawanie i odejmowanie, dzielenie pisemne:* `slupek-z-klockami` (klocki dziesiątkowe zsynchronizowane ze słupkiem: wymiana 10 → 1, rozmienianie, sztafeta przez zera), `dzielenie-banknoty` (podział banknotów obok zapisu pisemnego).
  - *Mnożenie i dzielenie:* `prostokat-mnozenia` (obrót, cięcie, pokoje 23 · 14 ze słupkiem), `podzial-i-mieszczenie`, `kwadrat-i-szescian`, `kolo-tygodnia`, istniejąca scena `kolejnosc-dzialan` z siedmioma nowymi wyrażeniami.
  - *Czas:* `zegar-skoki` (skoki po osi czasu, zapis 24-godzinny, rozkład jazdy), `kalendarz-piesci`.
  - *Figury na płaszczyźnie:* `kat-obrot`, `ekierka-i-linijka`, `punkty-i-odcinki`, `kolo-i-okrag`, `wielokaty`.
  - *Ułamki zwykłe:* `paski-ulamkow` (porównywanie, ułamki równe, dodawanie, ułamek wielkości), `rozmienianie-calosci` (liczby mieszane, odejmowanie z rozmienianiem).
  - *Długość, masa, ułamki dziesiętne:* `setka-dziesietna`, `lupa-na-osi`, `szyna-przecinka`, `tablica-jednostek`, `skala-planu`.
  - *Pole i obwód:* `kratki-pola`, `plot-i-trawnik`, `metr-kwadratowy`, `pokoj-l`.
  - *Bryły (3D):* `skladana-siatka` (11 siatek sześcianu i 3 pułapki, siatka prostopadłościanu), `prostopadloscian-elementy`, `budowla-z-szescianow` (plan z góry, rentgen), `rodziny-bryl`.
  - *Dane:* `uczciwa-os` (oś od zera kontra ucięta, tabela ↔ diagram).

### Poprawiono
- „Budowle z sześcianów”: przy planie 3-2-1 / 2-1-1 z przodu widać 7 kostek z 10, a ukryte są 3 (było: 9 i 1).
- „Diagramy”: przy osi od 30 słupek 35 jest cztery razy krótszy od słupka 50 (było: pięć razy).
- „Pola figur z prostokątów”: zapowiedź „dwa sposoby” poprawiona na „trzy sposoby”, zgodnie z krokami lekcji.

## [0.3.0] – 2026-11-28

### Dodano
- **Skompletowano cały podręcznik klasy IV (106/106 tematów z pełną treścią)**: napisano wszystkie 96 brakujących lekcji, projektów, laboratoriów, powtórek i sprawdzianów z rozdziałów 1–12 (bez modyfikowania 10 wcześniejszych lekcji ze scenami 3D/SVG):
  - rozdział 1: sprawdzian z liczb naturalnych (1 temat),
  - rozdział 2 – *Dodawanie i odejmowanie* (11 tematów),
  - rozdział 3 – *Mnożenie i dzielenie* (17 tematów),
  - rozdział 4 – *Czas i pieniądze* (8 tematów),
  - rozdział 5 – *Figury na płaszczyźnie* (14 tematów, w tym sprawdzian półroczny),
  - rozdział 6 – *Ułamki zwykłe* (9 pozostałych tematów, łącznie z projektem kuchennym),
  - rozdział 7 – *Długość i masa* (7 tematów, w tym projekt planu klasy w skali),
  - rozdział 8 – *Ułamki dziesiętne – pierwsze kroki* (9 tematów),
  - rozdział 9 – *Pole prostokąta i kwadratu* (6 tematów),
  - rozdział 10 – *Prostopadłościany i sześciany* (6 tematów),
  - rozdział 11 – *Dane wokół nas* (4 tematy, w tym badanie klasowe i budżet wycieczki),
  - rozdział 12 – *Na koniec roku* (4 tematy: wielkie powtórki, sprawdzian roczny i łamigłówki).
- Wszystkie nowe lekcje powstały w języku neutralnym płciowo, bez długich pauz, z interaktywnymi widżetami (`steps`, `callout`, `quiz`, `reveal`, `match`, `order`, `flashcards`, `fraction`, `numberline`) i są gotowe na dołożenie dedykowanych scen/animacji.

## [0.2.2] – 2026-11-27

### Zmieniono
- Skrócono i uproszczono opis podręcznika widoczny dla ucznia i rodzica w spisie treści (szczegółowe uzasadnienie podziału wymagań zostaje w tym dzienniku zmian).
- Poprawki językowe i redakcyjne w lekcjach rozdziału o liczbach naturalnych i o ułamkach (m.in. usunięcie błędów odmiany i pleonazmów, naturalniejsze sformułowania, prostszy opis działki bez litery algebraicznej $d$, zastąpienie obcego słowa „pizzaiolo” oraz skrótów T/DT/ST pełnymi nazwami).

## [0.2.1] – 2026-11-27

### Zmieniono
- Suwaki pod modelem zgadzają się z modelem także wtedy, gdy model zmienia się sam (nowe `setValue` w zestawie scen):
  - *Klocki dziesiątkowe* – przy „Dokładaj po jednej kostce” i kaskadzie 999 → 1000 suwaki tysięcy, setek, dziesiątek i jedności przesuwają się razem z klockami (w trakcie wymiany czekają na jej koniec),
  - *Liczydło* – lekcja *Duże liczby* ma suwaki siedmiu prętów: suwak ustawia pręt, a kliknięcie koralika, dodawanie po 1 i kroki przewodnika przesuwają suwaki.
- Sceny korzystają z `useFitScale` z zestawu scen zamiast lokalnej kopii. W scenie wież zbędne jawne id elementów zastąpiono wspólną tablicą rzędów (walidator sprawdza teraz także pliki pomocnicze).

## [0.2.0] – 2026-11-27

### Dodano
- **Plan całego roku szkolnego klasy IV**: 12 rozdziałów, 106 tematów, **115 jednostek po 45 minut** (tematy 90-minutowe liczone podwójnie). Przy 4 godzinach tygodniowo i ok. 37 tygodniach nauki (ok. 148 godzin) zostaje ok. 30 godzin rezerwy nauczyciela.

  | rozdział | tematy | jednostki |
  |---|---|---|
  | Liczby naturalne bez tajemnic | 8 | 8 |
  | Dodawanie i odejmowanie | 11 | 11 |
  | Mnożenie i dzielenie | 17 | 20 |
  | Czas i pieniądze | 8 | 8 |
  | Figury na płaszczyźnie (z półrocznym sprawdzianem) | 14 | 14 |
  | Ułamki zwykłe | 12 | 14 |
  | Długość i masa | 7 | 8 |
  | Ułamki dziesiętne – pierwsze kroki | 9 | 10 |
  | Pole prostokąta i kwadratu | 6 | 6 |
  | Prostopadłościany i sześciany | 6 | 6 |
  | Dane wokół nas | 4 | 6 |
  | Na koniec roku | 4 | 4 |

- **Podział wymagań kl. IV–VI** (uzasadnienie także w `description`). Podstawa 2026 nie przypisuje wymagań do pojedynczych klas i każe uczyć spiralnie, więc klasa IV buduje fundament:
  - *w klasie IV*: 1.1, 1.2, 1.8 (proste przypadki), 1.9–1.15, 1.17, 1.18, 1.20, 1.21, 1.22, 1.23, 1.26, 1.27 (jednakowe mianowniki), 1.28.a (proste przypadki), 1.31, 1.35–1.38, 2.1, 2.2, 2.4 (pierwsze jednostki pola), 2.7–2.11, 2.13, 2.14, 3.5 (tylko „ukryta liczba”), 4.1–4.3, 4.5, 4.6, 4.11 (prostokąt i kwadrat), 4.14 (pole prostokąta), 4.15, 4.18–4.20, 5.1, 5.2, 6.1–6.3, p1.2–p1.4;
  - *wracają lub pojawiają się w klasach V–VI*: podzielność, liczby pierwsze, NWD i NWW (1.3–1.7), liczby całkowite (1.16), pełne skracanie i rozszerzanie ułamków (1.19 – w kl. IV tylko intuicja ułamków równych), działania na ułamkach o różnych mianownikach oraz mnożenie i dzielenie ułamków (1.27–1.30), rozwinięcia nieskończone i zaokrąglanie ułamków dziesiętnych (1.24, 1.25), liczby wymierne (1.32), procenty (1.33, 1.34), mierzenie kątów (2.3), objętość i przeliczanie jednostek pola i objętości (2.5, 2.6), prędkość (2.12), wyrażenia algebraiczne i równania (3.1–3.4), kąty przyległe i wierzchołkowe, trójkąty, pozostałe czworokąty, symetria, wysokości, układ współrzędnych (4.4, 4.7–4.13, 4.16, 4.17), pole powierzchni i objętość brył (4.21, 4.22), średnia arytmetyczna (5.3, 5.4), projekt z danymi i średnią (p1.1).
- **Siedem lekcji rozdziału „Liczby naturalne bez tajemnic”** (status: szkic), każda z przewodnikiem `steps`, sceną `scene`, ćwiczeniami, „Sprawdź się” i podsumowaniem:
  - *Dziesięć cyfr i system dziesiątkowy* – scena `matematyka/klocki-dziesiatkowe`,
  - *Duże liczby: tysiące i miliony* – sceny `matematyka/liczydlo` i `matematyka/milion`,
  - *Porównywanie liczb naturalnych* – scena `matematyka/wieze-klockow`,
  - *Liczby naturalne na osi liczbowej* – scena `matematyka/os-liczbowa`,
  - *Zaokrąglanie liczb naturalnych* – scena `matematyka/zaokraglanie` (do dziesiątek i do setek),
  - *Jak liczyli Rzymianie – system rzymski* – scena `matematyka/liczby-rzymskie`,
  - *Powtórka: liczby naturalne* – klocki, fiszki, quiz mieszany i zadania z rozumowaniem.
- **Dziesięć nowych scen** w `apps/web/src/scenes/matematyka/`: klocki dziesiątkowe z wymianą 10 → 1 (3D), liczydło z klikanymi koralikami i klasami (3D), „od kostki do miliona” (3D), wieże do porównywania liczb (3D), oś liczbowa z przybliżaniem i skokami od zera (SVG), zaokrąglanie jako toczenie kulki (3D), liczby rzymskie budowane cyfra po cyfrze (SVG), pizza – część całości (3D), podział pizzy – ułamek jako iloraz (3D), czekolada nad osią – ułamki na osi (SVG). Kolory rzędów są wspólne dla scen i tekstów: jedności żółte, dziesiątki niebieskie, setki różowe, tysiące fioletowe.

### Zmieniono
- Układ rozdziałów (podział rozdziału o działaniach, nowe rozdziały). Według tabeli z nagłówka to zmiana MAJOR, ale podręcznik jest jeszcze przed publikacją (wersja 0.x), więc – zgodnie z SemVer – podbijamy MINOR.
- Odświeżone lekcje o ułamkach według zasad z CONTENT_GUIDE §4a: *Ułamek – część całości* (przewodnik + scena `pizza` + scena `budowa-ulamka` do odkrywania), *Ułamki na osi liczbowej* (przewodnik „Od czekolady do osi” + scena `ulamki-na-osi`), *Ułamek jako wynik dzielenia* (przewodnik „Sprawiedliwy podział” + scena `podzial-pizzy`).
- Zachowane `id` wszystkich lekcji z wersji 0.1.0; część z nich ma nowy tytuł lub miejsce:
  - `porownywanie-i-zaokraglanie` → „Porównywanie liczb naturalnych” (zaokrąglanie ma osobną lekcję `zaokraglanie`, żeby nie wprowadzać dwóch pojęć naraz),
  - rozdział `dzialania-na-liczbach-naturalnych` → „Dodawanie i odejmowanie”; mnożenie i dzielenie mają nowy rozdział `mnozenie-i-dzielenie-liczb` (tam trafiły m.in. `mnozenie-i-dzielenie`, `dzielenie-z-reszta`, `kwadraty-i-szesciany`, `kolejnosc-dzialan`, `powtorka-dzialania`),
  - `sprytne-rachowanie` – tylko przemienność i łączność dodawania; rozdzielność w nowej lekcji `rozdzielnosc-mnozenia`,
  - `kalendarz-i-zegar` i `kieszonkowe` – w nowym rozdziale „Czas i pieniądze”; `miary-w-zyciu` → „Długość i masa”,
  - `katy` – tylko wymaganie 4.2 (mierzenie kątów przeniesione do kl. V),
  - `sprawdzian-semestralny` – na końcu I półrocza (po figurach).

### Wątpliwości merytoryczne (do recenzji)
- Podział wymagań między klasy IV, V i VI to propozycja zespołu, nie zapis podstawy. Do decyzji nauczycieli: mierzenie kątów kątomierzem (2.3), rodzaje trójkątów (4.7) i symetria osiowa (4.12) bywają realizowane już w kl. IV.
- Warunki realizacji mówią, że algorytmy działań pisemnych nie są wymagane. W planie są tematy z działaniami pisemnymi jako jedno z narzędzi (obok rachunku pamięciowego i zapisu obliczeń pośrednich) – do potwierdzenia, czy zostawić je w kl. IV.
- Zapis liczb: czterocyfrowe bez odstępu (2305), od pięciu cyfr z odstępami między klasami (52 019) – zgodnie z polską typografią. W lekcji o dużych liczbach odstęp jest tłumaczony jako granica klas.
- Oś liczbowa liczb naturalnych jest rysowana od zera w prawo (w praktyce półprosta), choć definicja mówi o prostej. Liczby ujemne pojawią się dopiero w kl. VI.
- Zaokrąglanie „piątki w górę” jest przedstawione jako **umowa** (kulka na szczycie górki).
- Dane rzeczywiste podane w przybliżeniu – sprawdzić przed publikacją: wysokości szczytów (Rysy 2499 m, Kasprowy Wierch 1987 m, Babia Góra 1725 m, Śnieżka 1603 m), „duży stadion – ponad 50 000 miejsc”, Warszawa „prawie 2 000 000” i Polska „około 37 000 000” mieszkańców.
- Scena „milion”: sylwetka ucznia ma umowne ok. 140 cm, a sześcian o krawędzi 1 m opisano jako „mniej więcej do pasa dorosłej osoby” – to przybliżenia.
- „C jak *centum*, M jak *mille*” podajemy jako sposób zapamiętania znaków; historia powstania znaków rzymskich jest bardziej złożona.
- Lekcje mają po kilka zadań. Do utrwalenia przyda się osobny zbiór zadań (np. jako widżety `reveal`) – do uzgodnienia z nauczycielami.

### Do zrobienia
- Lekcje pozostałych rozdziałów (status: plan), w tym sprawdzian `sprawdzian-liczby-naturalne`.
- Recenzja nauczycielska siedmiu nowych lekcji i trzech odświeżonych.

## [0.1.0] – 2026-11-27

### Dodano
- Rozkład materiału dla klasy IV (6 rozdziałów, 36 tematów) powiązany z wymaganiami podstawy programowej 2026 (Dz.U. 2026 poz. 378, matematyka, klasy IV–VI; kody kl4-6.*).
- Trzy lekcje wzorcowe w rozdziale „Ułamki zwykłe”: *Ułamek – część całości*, *Ułamki na osi liczbowej*, *Ułamek jako wynik dzielenia* – z laboratorium ułamków, osią liczbową, quizami, zadaniami z rozwiązaniem i fiszkami.

### Do zrobienia
- Recenzja merytoryczna lekcji przez nauczyciela matematyki (status: szkic).
- Weryfikacja przypisania wymagań do klasy IV względem docelowego programu nauczania (klasy IV–VI).
