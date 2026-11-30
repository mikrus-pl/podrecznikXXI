# Historia zmian – Matematyka LO klasa II (poziom rozszerzony, pp2027)

## 0.2.1 – 2026-11-30

### Zmieniono
- Rozwiązania krok po kroku w 15 lekcjach w układzie zatwierdzonym w klasach IV–V: na górze zadanie, „Sposób”, wiersze rachunku z krótkim opisem, co robimy, i „Wynik”; osobne podpunkty i przypadki we własnych kartach, bez strzałek między nimi. W starszych klasach z większym „krokiem wstecz”: „Sposób” przypomina regułę, z której korzystamy, i mówi prostymi słowami, co ona znaczy, „Dlaczego tak?” zostaje przy każdym kroku, który ją stosuje, a duże przeskoki są rozbite na pojedyncze przekształcenia. Usunięte nagłówki kroków („Krok 2 – …”) i objaśnienia-wypełniacze (509 → 386). Rachunki i wyniki bez zmian (przeliczone automatycznie).

### Poprawiono
- „Dzielenie z resztą i kongruencje”, zadanie 1: czynnik $5$ wyłączamy z czterech (nie pięciu) pierwszych składników.
- Schemat Hornera: „dla $x = 1$” zamiast „dla $a = 1$” (litera $a$ myliła się ze współczynnikiem); dopisane brakujące rachunki Hornera w powtórce i w lekcji o twierdzeniu Bézouta.

## 0.2.0 – 2026-11-30

### Dodano
- Sceny interaktywne we wszystkich 15 lekcjach (38 osadzeń).
- Nowe sceny:
  - `matematyka/reszty-zegar-modularny` – zegar reszt: dzielenie z resztą także liczb ujemnych (0 ≤ r < d), działania i potęgi modulo, klasy reszt,
  - `matematyka/fala-wielomianu-krotnosc` – „wężyk znaków” z krotnościami pierwiastków, twierdzenie Bézouta (reszta = W(a)) i dziedzina wyrażeń wymiernych,
  - `matematyka/szescian-sumy-klocki` – (a + b)³ i a³ − b³ jako rozkładana kostka 3D,
  - `matematyka/parabola-z-parametrem-viete` – parabola z parametrem m: Δ(m), wzory Viète'a, przypadek liniowy dla a(m) = 0 i oś parametru,
  - `matematyka/dwa-moduly-lamana` – łamana |x − a| ± |x − b| z prostą y = c, strefy przedziałów, „płaskie dno”,
  - `matematyka/uklad-paraboli-i-prostej` – układy z prostą (okrąg, parabola, hiperbola) i równania sprowadzalne podstawieniem,
  - `matematyka/tales-ramiona-kata` – twierdzenie Talesa i odwrotne, klepsydra w trapezie, środki boków,
  - `matematyka/srodkowe-i-dwusieczna-trojkata` – środkowe (podział 2 : 1, sześć równych pól) i twierdzenie o dwusiecznej.
- Rozszerzone sceny (nowy, opcjonalny parametr): `skala-logarytmiczna` – tryb zamiany podstawy logarytmu; `wykres-funkcji` – funkcja logarytmiczna z odbiciami względem osi.
- W powtórkach sceny z krokami „przypomnij → sprawdź → odpowiedź”.

### Poprawiono
- „Logarytmy i zamiana podstawy”: zdanie o podstawie rosnącej „k-krotnie szybciej” zastąpione opisem skoków na miarce logarytmicznej (poprawne także dla k < 0).
- „Środkowe i dwusieczna w trójkącie”: we wstępie środek boku AB oznaczony literą F, jak w dalszej części lekcji (było D).

## 0.1.0 – 2026-11-30

- Utworzono kompletny spis treści podręcznika klasy II na poziomie rozszerzonym (4 rozdziały, 15 lekcji).
- Zapewniono realizację wymagań: `I.1`, `I.2`, `II.1`–`II.10`, `III.3`, `III.4`, `IV.1`, `IV.2`, `VI.1`, `VI.3`, `S1.4`.
- Wszystkie wyprowadzenia i zadania otwarte oparto na krokowych przekształceniach (`derivation` i strukturalny `reveal`) z przypisami przejść na hover oraz zakładkach przypomnienia (`recap`) łączących poziom rozszerzony z podstawowym.
