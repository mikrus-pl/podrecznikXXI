# Matematyka – pp2027-lo-1-matematyka-podstawowy

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

## [0.7.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 14 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (249 → 219). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- Zadanie o zjeżdżalni nachylonej pod kątem $30^\circ$: tytuł zgodny z treścią (był „…i nachylenie dachu”).
- Fałszywe zdania zapisane jako wzór („$10 < 9$ (fałsz)”) zastąpione prawdziwymi nierównościami ($L = 10 > 9 = P$).

## [0.7.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 14 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.6.1] – 2026-11-29

### Poprawiono
- Interpunkcja po wzorach w ramkach i rozwiązaniach (kropka przed kolejnym zdaniem i na końcu, 29 miejsc): `funkcja-i-jej-wykres`, `logarytm`, `potegi-i-pierwiastki`, `podstawy-potegi-i-pierwiastki`, `t-i-11`, `t-ii-1`, `t-iv-1`, `t-iv-2`, `t-iv-4`.
- `potegi-i-pierwiastki`: „pomnóż przez siebie cztery dwójki” (było: „pomnóż czwórkę dwójek”).
- `logarytm`: uzasadnienie warunku $a > 0$ obejmuje też $a = 0$.

## [0.6.0] – 2026-11-28

### Dodano

- **Sceny interaktywne w 8 nowych lekcjach** – scenę ma każda z 14 lekcji. Teksty lekcji zostały bez zmian.
  - *Liczby i statystyka:* scena `przedzialy` z nowymi trybami (porównanie krańców, przedziały nieograniczone, liczby całkowite w przedziale), `srednia-i-mediana` (wartość odstająca, ucięta oś wykresu).
  - *Wyrażenia i równania:* `wylaczanie-przed-nawias` (sklejanie prostokątów o wspólnym boku), `kwadrat-wzorow` (pola dla (a + b)², (a − b)² i a² − b²), `parabola-i-delta`, `dwie-proste` (rodzaje układów równań, odwracanie znaku nierówności).
  - *Geometria:* `podobienstwo-i-skala` (pole rośnie jak k², cień Talesa), `trygonometria-trojkata`, `kat-wpisany` (kąt wpisany i środkowy, styczna, wycinek), `dwa-okregi`.

## [0.5.0] – 2026-11-28

### Dodano

- **Domknięcie całego roku bazowego (klasa I LO, 14/14 lekcji, 100%)** – dopisano wszystkie 8 brakujących lekcji (status `szkic`), każdą z przyjazną ramką powrotną do rozdziału „Absolutne podstawy”, zadaniami z ukrytymi rozwiązaniami i sprawdzianem wiedzy:
  1. *Przedziały liczbowe na osi liczbowej* (I.5) – przedziały otwarte, domknięte, półotwarte i nieograniczone oraz dwa interaktywne widżety osi liczbowej,
  2. *Średnia, mediana i pułapki w statystyce* (I.11) – średnia arytmetyczna, ważona, mediana, wpływ wartości odstających i rozpoznawanie manipulacji na wykresach,
  3. *Wyrażenia algebraiczne i wyłączanie jednomianu poza nawias* (II.1, II.2) – podstawianie liczb ujemnych w nawiasie, sprawdzanie rozwiązań i rozkład przez wyłączanie wspólnego czynnika,
  4. *Wzory skróconego mnożenia* (II.4) – $(a+b)^2$, $(a-b)^2$ i $a^2 - b^2$ z intuicją geometryczną pola kwadratu,
  5. *Równania kwadratowe, nierówności liniowe i układy równań* (II.5, II.6) – odwracanie znaku nierówności, równania niepełne i wyróżnik $\Delta$ oraz dwie metody rozwiązywania układów równań,
  6. *Trójkąty podobne w zadaniach* (IV.1) – cechy KK, BBB, BKB, skala $k$ i skala pól $k^2$ oraz zastosowania terenowe,
  7. *Sinus, cosinus i tangens kąta ostrego* (IV.2) – wyprowadzenie z podobieństwa trójkątów, jedynka trygonometryczna, $\operatorname{tg}\alpha = \sin\alpha / \cos\alpha$ i wartości dla $30^\circ, 45^\circ, 60^\circ$,
  8. *Okrąg: kąty wpisane, styczne, łuki i wycinki koła* (IV.4, IV.5, IV.6) – kąty wpisane i środkowe, prostopadłość stycznej, okręgi wpisane i opisane, długość łuku, pole wycinka i wzajemne położenie prostej oraz dwóch okręgów.

## [0.4.0] – 2026-11-28

### Dodano

- **Pięć scen interaktywnych (SVG)** wplecionych w lekcje Antigravity – obraz przed słowem, teksty bez zmian (dopisane tylko zdania-pomosty przed scenami):
  - `matematyka/wykres-funkcji` – wykres temperatury w ciągu doby z przeciąganym punktem odczytu (najpierw oś x, potem y) i sześcioma odczytami: dziedzina i zbiór wartości jako cienie na osiach, miejsca zerowe, monotoniczność, znak, wartość największa i najmniejsza; druga instancja: prosta $f(x) = ax + b$ na suwakach ze schodkiem „+1 w prawo → +a w górę”, punktem $(0, b)$ i miejscem zerowym (lekcja `funkcja-i-jej-wykres`),
  - `matematyka/kolejnosc-dzialan` – wyrażenie jako „pudełka w pudełkach”: klik w podświetlone pudełko liczy kolejne działanie, przełączniki „rozpakuj” (mnożenie jako dodawanie, potęga jako mnożenie), „opuść nawias” (minus zmienia znaki w środku) i „ukryte nawiasy” (kreska ułamkowa, daszek pierwiastka); trzy instancje w `podstawy-nawiasy-i-kolejnosc`, dwie w `podstawy-potegi-i-pierwiastki` ($(-2)^2$ kontra $-2^2$ oraz metoda cebuli),
  - `matematyka/drabina-poteg` – drabina potęg dwójki: szczebel w górę ×2, w dół :2, klocki stałej wielkości, pod zerem jeden klocek w powiększeniu, półszczeble jako pierwiastek (lekcje `podstawy-potegi-i-pierwiastki` i `potegi-i-pierwiastki`),
  - `matematyka/skala-logarytmiczna` – natężenie dźwięku na skali zwykłej i logarytmicznej z płynnym przejściem; położenie liczby $b$ na skali to $\log b$ (lekcja `logarytm`),
  - `matematyka/przedzialy` – przedział na osi z krańcami domkniętymi i otwartymi, $+\infty$ i sprawdzaniem $x \in$ / $x \notin$ oraz wartość bezwzględna jako odległość od zera (lekcja `podstawy-znaki-i-wzory`).

### Poprawiono

- Przecinek dziesiętny we wzorach zapisany jako `{,}` (28 miejsc) – KaTeX nie wstawia już odstępu po przecinku („0,80 zł” zamiast „0, 80 zł”).

## [0.2.0] – 2026-11-28

### Dodano

- Uporządkowano spis treści roku bazowego (klasa I LO, wymagania z działów I–IV projektu podstawy 2027) z przyjaznymi tytułami rozdziałów i tematów.
- **Trzy pełne lekcje** (status `szkic`):
  1. *Potęgi i pierwiastki: od mnożenia do wykładników ułamkowych* (I.1, I.2),
  2. *Logarytm: odwrotne pytanie o potęgę* (I.3) – z interaktywnymi zadaniami na osi liczbowej,
  3. *Funkcja i jej wykres: jak czytać zależność jak mapę?* (III.1, III.2).

## [0.1.0] – 2026-11-28

- Szkielet spisu treści wygenerowany z projektu podstawy programowej (pp2027).

## 0.3.0 – 2026-11-28

- Dodano otwierający rozdział **„Absolutne podstawy: działania, nawiasy i znaki we wzorach”** z trzema przyjaznymi lekcjami powtórkowymi:
  - `podstawy-nawiasy-i-kolejnosc` (kolejność działań, minus przed nawiasem, ukryty nawias w ułamku i działania na ułamkach),
  - `podstawy-potegi-i-pierwiastki` (pułapka `(−2)²` vs `−2²`, pierwiastki i „metoda cebuli” w złożonych wyrażeniach),
  - `podstawy-znaki-i-wzory` (zmienna a parametr, indeksy dolne, zapis `f(x)` i słownik symboli we wzorach).
- Dodano przyjazne ramki powrotne do podstaw na początku trudniejszych lekcji (`potegi-i-pierwiastki`, `logarytm`, `funkcja-i-jej-wykres`).
