# Matematyka, klasa VII (PP 2026) – `pp2026-sp-7-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.4.0] – 2026-12-16

### Dodano
- Zadanie 9 z analizy danych pokazuje dwa słupki. Po odpowiedzi można przesunąć początek osi.
- Piktogramy z zadania 13 o liczbie stacji ładowania z porównaniem pól po odsłonięciu rozwiązania.

## [0.3.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 47 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (955 → 738). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- Sprawdziany: punktacja zapisana raz – suma punktów w krokach zgadza się z punktacją zadania (wcześniej np. zadanie za 3 pkt miało w krokach 6 × „1 pkt”).
- „Sprawdzian – statystyka”, zadanie 10: „dwóch rowerzystek” (w treści Maja i Pola).
- „Szacowanie pierwiastków”, zadanie 2: tytuł zgodny z treścią – „bok pokoju i listwy przypodłogowe” (było: „wykładzina”).
- Zadanie o suszeniu jabłek: „masa” zamiast „ciężar”.

## [0.3.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 47 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.2.1] – 2026-11-29

### Poprawiono
- Długie wzory wyświetlane rozbite na kilka wierszy (`aligned`), żeby na telefonie nie trzeba było ich przewijać w bok: `potega-potegi-i-te-same-wykladniki` (2), `porownywanie-i-dzialania-na-potegach` (4), `mnozenie-i-dzielenie-poteg-o-tej-samej-podstawie`, `podwyzki-obnizki-i-punkty-procentowe`, `proporcjonalnosc-prosta-i-podzial`.
- `powtorka-potegi-i-notacja`: „najpierw policz samodzielnie” zamiast „policz sam”.
- `srednia-kontra-mediana-w-finansach`: oś sceny `srednia-i-mediana` do 80 000 zł (parametr `osDo`) – ostatni krok pokazuje pensję prezesa 80 000 zł, średnią 20 000 zł i medianę 5000 zł, tak jak przykład w lekcji (wcześniej scena kończyła się na 40 000 zł).
- `projekt-manipulacje-na-wykresach`: krok „Twoja kolej” liczy na danych widocznych w scenie (oś od 10 zł: maj i luty), a nie na danych o zużyciu energii, których scena nie pokazuje.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 19 lekcji.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne (SVG) we wszystkich lekcjach poza sprawdzianami**, z przewodnikami na liczbach z lekcji:
  - **Procenty, finanse i dane:** `matematyka/punkty-procentowe` (kolejne zmiany ceny, cena sprzed zmiany, punkty procentowe, inflacja), `matematyka/lokata-i-podatek` (lokata z podatkiem, raty i kredyt, PIT); istniejące `setka-procentow`, `klocki-rabatu`, `tabela-proporcji`, `srednia-i-mediana`, `uczciwa-os`.
  - **Potęgi:** `matematyka/prawa-dzialan-na-potegach` (potęga jako rząd klocków, wykładnik zero i ujemny, prawa działań, notacja wykładnicza); istniejąca `drabina-poteg`.
  - **Pierwiastki:** `matematyka/pierwiastek-kwadrat-i-szacowanie` (pole i bok, szacowanie na osi, kontrprzykład √(a+b)), `matematyka/wylaczanie-przed-pierwiastek`; w warsztacie także `kolejnosc-i-nawiasy-drzewko`.
  - **Wyrażenia algebraiczne i równania:** `matematyka/kafelek-algebry-nawiasy` (redukcja, minus przed nawiasem, mnożenie jako pole, przekształcanie wzorów); `matematyka/rownanie-krok-po-kroku` (przekształcanie wiersz po wierszu ze sprawdzeniem L = P, waga z paczkami x, równania tożsamościowe i sprzeczne, zadania tekstowe jako rysunek, podstawianie przy dwóch niewiadomych).
  - **Geometria płaska:** `matematyka/symetralna-i-dwusieczna` (konstrukcje, symetrie, wielokąty foremne), `matematyka/przystawanie-trojkatow` (BBB, BKB, KBK, pułapka KKK, dowód), `matematyka/prostokat-otaczajacy-kratki`.

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik matematyki dla klasy VII szkoły podstawowej (7 rozdziałów, 48 lekcji po 45 minut)**, realizujący pierwszą, fundamentalną połowę etapu klas VII–VIII w podstawie programowej 2026 (procenty, finanse i proporcjonalność, potęgi o wykładnikach naturalnych i ujemnych oraz notacja wykładnicza, pierwiastki kwadratowe i sześcienne, wyrażenia algebraiczne i przekształcanie wzorów, równania pierwszego stopnia, symetrie, przystawanie trójkątów i wielokąty w układzie współrzędnych oraz krytyczna analiza danych, wykresów, średniej i mediany).
- Do klasy VIII pozostają: twierdzenie Pitagorasa, trójkąty szczególne 30°–60°–90° i 45°–45°–90°, długość okręgu i pole koła, geometria przestrzenna (graniastosłupy i ostrosłupy prawidłowe), reguła mnożenia, prawdopodobieństwo oraz analiza gier strategicznych i powtórka egzaminacyjna.
