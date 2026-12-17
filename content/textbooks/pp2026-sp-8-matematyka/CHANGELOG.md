# Matematyka, klasa VIII (PP 2026) – `pp2026-sp-8-matematyka`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.4.0] – 2026-12-16

### Dodano
- Obracany model z trójkątem prostokątnym w rozwiązaniu zadania 1 o ostrosłupie.

## [0.3.1] – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 36 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (768 → 435). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Ostrosłupy prawidłowe”, zadanie „detektyw błędnych pomiarów”: polecenie pyta o dwa zapisy, które sobie przeczą – dane nie pozwalają wskazać jednego błędnego pomiaru (przy $H = 12$ cm błędne byłyby i $h_b$, i $k$).
- „Koło i okrąg w realnych obiektach”, bieżnia: $L_1 \approx 400$ m (łuki liczone z przybliżenia $\pi$).

## [0.3.0] – 2026-11-30

### Zmieniono
- Rachunki i rozwiązania zadań w 36 lekcjach zapisane jako wyprowadzenia krok po kroku (widżet `derivation`, rozwiązania `reveal` z krokami): każde przekształcenie w osobnym wierszu, a między wierszami opis operacji z wyjaśnieniem „Dlaczego tak?”, rozwijanym kliknięciem lub dotknięciem. Przeróbka: Neon (Gemini); audyt porównał liczby, wzory i bloki widżetów z wersją poprzednią i przeliczył rachunki – bez ubytków treści.

## [0.2.1] – 2026-11-29

### Poprawiono
- „Powtórka przed egzaminem: dane, wykresy i prawdopodobieństwo”, Pigułka 3: krótszy wzór na prawdopodobieństwo (warunek jednakowo prawdopodobnych wyników przeniesiony do zdania pod wzorem) – na telefonie (375 px) strona nie jest już szersza niż ekran.
- Scena `matematyka/przekroje-graniastoslupa-i-ostroslupa` w trybie graniastosłupa (lekcje o graniastosłupach i powtórka): przekątna ściany bocznej ma oznaczenie $d_b$ jak w tekście (było $d_s$); wierzchołki mają litery K, L, M, N, P, R, bo $D$ to przekątna bryły (było: wierzchołek D i przekątna D); pole całkowite z $\sqrt{3}$ w postaci dokładnej, np. $(18\sqrt{3} + 180)\ \text{cm}^2$; łuk kąta nachylenia przekątnej do podstawy ($45^\circ$, $60^\circ$, $30^\circ$ w „Graniastosłupy – zadania z Pitagorasem”); krawędź podstawy $a$ ma własny element `krawedz-podstawy` (wcześniej dwa elementy miały id `podstawa`); nowy krok z prostopadłościanem $3 \times 4 \times 12$ w „Graniastosłupy proste i prawidłowe”.
- Wzory zapisane w jednej linii jako `$$…$$` wyświetlają się teraz jako osobny, wyśrodkowany wzór (wcześniej wtapiały się w tekst, a na telefonie długi wzór poszerzał stronę) – 15 lekcji.

## [0.2.0] – 2026-11-29

### Dodano

- **Sceny interaktywne (SVG z rzutem 3D) we wszystkich lekcjach poza sprawdzianami i próbnym egzaminem**, z przewodnikami na liczbach z lekcji:
  - **Twierdzenie Pitagorasa:** `matematyka/pitagoras-ukladanka` (dowód przez przesuwanie trójkątów, twierdzenie odwrotne, długość odcinka w układzie, ukryte trójkąty w figurach, drabina, dach, ekran), `matematyka/trojkaty-szczegolne` (45°–45°–90° i 30°–60°–90°).
  - **Koło i okrąg:** `matematyka/rozwiniecie-okregu-i-kola` (toczenie koła i π, wycinek, koło rozcinane w prawie prostokąt, pierścień, rower, pizza, bieżnia).
  - **Graniastosłupy i ostrosłupy:** `matematyka/przekroje-graniastoslupa-i-ostroslupa` (obracana bryła z ukrytymi trójkątami prostokątnymi, siatka i pole, objętość – trzy ostrosłupy w graniastosłupie), `matematyka/pojemnosc-i-litry` (litr z kostek, akwarium, basen); istniejąca `graniastoslup-czy-ostroslup`.
  - **Kombinatoryka i prawdopodobieństwo:** `matematyka/drzewko-i-tabelka-losowania` (drzewka, tabela 6 × 6, symulator losowań z częstością), `matematyka/gra-kamyki-strategia` (strategia wygrywająca liczona od końca).
  - **Dowody i powtórki przed egzaminem:** sceny całej rundy z krokami „przypomnij → sprawdź”.

## [0.1.0] – 2026-11-29

### Dodano

- **Kompletny podręcznik matematyki dla klasy VIII szkoły podstawowej (6 rozdziałów, 36 lekcji po 45 minut)**, zamykający razem z klasą VII **100% wszystkich wymagań i doświadczeń edukacyjnych etapu klas VII–VIII** w podstawie programowej 2026 (oraz całą ścieżkę Matematyki w szkole podstawowej od klasy IV do VIII!).
- Obejmuje: twierdzenie Pitagorasa i trójkąty szczególne ($45^\circ\text{–}45^\circ\text{–}90^\circ$ oraz $30^\circ\text{–}60^\circ\text{–}90^\circ$), liczbę $\pi$, długość okręgu i pole koła, graniastosłupy proste i prawidłowe, ostrosłupy prawidłowe, regułę mnożenia, prawdopodobieństwo i gry strategiczne, pisanie dowodów oraz pełny zestaw powtórek i próbny egzamin ósmoklasisty.
