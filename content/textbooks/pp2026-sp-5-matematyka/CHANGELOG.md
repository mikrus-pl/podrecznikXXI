# Matematyka, klasa V (PP 2026) – `pp2026-sp-5-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.4.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 48 lekcjach w nowym układzie: na górze zadanie z liczbami, „Sposób” jednym zdaniem, wiersze rachunku z krótkim opisem, co robimy, i „Wynik” na końcu; osobne podpunkty (a, b, c…) we własnych kartach, bez strzałek między nimi. Usunięte nagłówki kroków („Krok 1 – …”, „Podpunkt b) – …”), zdania „Przechodzimy do podpunktu…” i objaśnienia „Dlaczego tak?”, które powtarzały rachunek słowami (687 → 150). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Procent danej liczby”: jasne wyjaśnienie, gdzie postawić przecinek w $35\% \text{ z } 80\text{ zł}$ ($35 \cdot 80 = 2800$, dwie cyfry po przecinku).
- „Jednostki pola – ary i hektary”: zapis $(450 : 100)\text{ a}$ i $(3500 : 10\,000)\text{ m}^2$ z nawiasem – bez niego czytało się jak dzielenie przez $100$ arów.
- „Równoległobok i romb”, zadanie 1: kąt podany w treści nazwany $\alpha$, zanim rozwiązanie użyje nazw pozostałych kątów.

## [0.4.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 49 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.3.1] – 2026-11-29

### Poprawiono
- Przecinek dziesiętny we wzorach bez odstępu: $0{,}25$ zamiast „0, 25” (1516 liczb).
- Wielowierszowe teksty w zadaniach i ramkach (35 pól w 8 lekcjach) bez dosłownego „\n” na ekranie.
- „Ułamek danej liczby i potęgi ułamków”: „odwrotnie jest dla ułamków większych od $1$” (było: „dla ułamków niewłaściwych” – $\frac{3}{3}$ też jest niewłaściwy, a jego potęgi nie rosną).
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 24 lekcje.

## [0.3.0] – 2026-11-28

### Dodano
- **Sceny interaktywne w pozostałych 9 lekcjach** – scenę ma teraz każda z 56 lekcji.
  - *Powtórki:* osiem lekcji powtórkowych zaczyna się od „Przypomnij sobie w obrazie” – istniejącej sceny z nowymi krokami na liczbach z danej powtórki (`nwd-nww`, `wspolny-mianownik`, `pas-rzedow`, `rogi-trojkata`, `laboratorium-pol`, `termometr-i-os`, `klocki-rabatu`, `uklad-wspolrzednych`).
  - *Zadania tekstowe z ułamkami zwykłymi:* `rysunek-do-zadania` – ułamek z reszty to nie ten sam ułamek całości (trasa Hani i Filipa) oraz zadanie od końca (zbiornik).

## [0.2.0] – 2026-11-28

### Dodano
- **Sceny interaktywne w 47 z 56 lekcji**, według `docs/ANIMACJE-MATEMATYKA-4-5.md`. Teksty lekcji zostały bez zmian – doszły bloki `scene` i pojedyncze zdania-pomosty.
  - *Podzielność:* `prostokaty-dzielnikow`, `sito-eratostenesa`, `skrzynie-99` (cechy podzielności), `drzewko-czynnikow`, `nwd-nww`; w powtórce scena `kolejnosc-dzialan`.
  - *Ułamki zwykłe:* `wspolny-mianownik`, `siatka-mnozenia-ulamkow`, `nalewanie-kubkow` (dzielenie przez ułamek).
  - *Ułamki dziesiętne:* `lupa-tysiecznych`, `pas-rzedow` (· i : 10, 100, 1000; słupek; dzielenie), `siatka-dziesietnych`, `petla-reszt` (ułamki okresowe).
  - *Kąty, trójkąty i czworokąty:* `katomierz`, `trzy-patyki`, `rogi-trojkata`, `skladanie-kartki` (3D, osie symetrii).
  - *Pola wielokątów:* `laboratorium-pol` (cięcie i podwajanie), `figury-zlozone`, `drabinka-jednostek-pola`.
  - *Liczby całkowite i układ współrzędnych:* `termometr-i-os`, `balon-i-worki`, `uklad-wspolrzednych`.
  - *Procenty, równania, prędkość:* `setka-procentow`, `klocki-rabatu`, `waga-rownan`, `tor-predkosci`.
  - *Bryły i średnia (3D):* `pudelko-powierzchnia`, `kostki-objetosci`, `graniastoslup-czy-ostroslup`, `bryly-obrotowe`, `wyrownywanie-wiez`.

## [0.1.0] – 2026-11-28

### Dodano
- Kompletny podręcznik matematyki dla klasy V szkoły podstawowej (PP 2026): **8 rozdziałów, 56 pełnych lekcji** z przewodnikami krok po kroku, ćwiczeniami z rozwiązaniem, quizami, fiszkami, dopasowywaniami, osiami liczbowymi i laboratoriami ułamków.
- Pełne pokrycie wymagań kl. IV–VI kontynuowanych i wprowadzanych w klasie V: podzielność, liczby pierwsze, NWD/NWW, wszystkie działania na ułamkach zwykłych i dziesiętnych, kąty i wielokąty, pola wielokątów, jednostki pola i objętości, liczby całkowite, układ współrzędnych, pierwsze procenty, wyrażenia algebraiczne, proste równania, prędkość/droga/czas, bryły oraz średnia arytmetyczna wraz z modułem ekonomiczno-finansowym i projektem środowiskowym.
- Lekcje przygotowane tekstowo i widżetowo z myślą o łatwym dopięciu dedykowanych scen 3D/SVG w kolejnym etapie prac.
