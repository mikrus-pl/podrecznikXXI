# Matematyka, klasa I LO, zakres rozszerzony (PP 2026) – `pp2026-lo-1-matematyka-rozszerzony`

Wszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).

- **MAJOR** – zmiana układu rozdziałów lub zmiana wersji podstawy programowej,
- **MINOR** – nowe lekcje, nowe widżety, nowe rozdziały,
- **PATCH** – poprawki merytoryczne, językowe i redakcyjne.

## [0.2.0] – 2026-12-05

### Dodano
- Sceny tam, gdzie pomagają coś zobaczyć – 22 osadzenia w 12 lekcjach (wcześniej 11), w tym cztery nowe sceny:
  - `matematyka/logarytm-dwie-linijki` – dwie linijki logarytmiczne (działka ×10 i ×2, ×3, ×4, ×e) na jednej osi: ta sama liczba ma dwa odczyty, a ich stosunek jest stały – stąd wzór na zamianę podstawy (`zamiana-podstawy-logarytmu`).
  - `matematyka/nierownosc-liniowa-z-parametrem` – parametr obraca prostą $y = A(m)x$, a półprosta rozwiązań przeskakuje z jednej strony na drugą; przy $A(m) = 0$ zostaje cała oś albo zbiór pusty (`nierownosci-i-rownania-liniowe-z-parametrem`).
  - `matematyka/nierownosc-iloraz-iloczyn` – wykres ilorazu nad wykresem iloczynu: w każdym przedziale ten sam znak, zera mianownika wypadają; widać też, skąd bierze się błąd po pomnożeniu przez mianownik (`nierownosci-wymierne-i-pulapka-mianownika`).
  - `matematyka/zlozenie-funkcji-maszyny` – dwie maszyny jedna za drugą: kolejność, wynik i miejsce, w którym zatrzymuje się liczba spoza dziedziny złożenia (`przeksztalcenia-wykresow-i-zlozenia-funkcji`, powtórka).
- Nowe osadzenia istniejących scen: kwadrat z czterech prostokątów $a \times b$ i dziurą $(a - b)^2$ (nierówność między średnimi), różnica sześcianów jako jedna płyta, drogi przez nawiasy w trójkącie Pascala, strefy metody przedziałów z przedłużonym wzorem i częścią wspólną, powrót z podstawienia $t = x^2$, dwa okręgi i prosta z odjęcia równań, znaki pierwiastków przez wzory Viète'a.
- Powtórka: sekcja „Przypomnij sobie w obrazie” (punkt izolowany w wężyku znaków, dziedzina złożenia).

### Zmieniono
- Osadzenia, które Neon przeniósł z innych lekcji, pokazują teraz przykłady i liczby z tej lekcji (moduły, wielomiany, nierówności wymierne, liniowe z parametrem); osadzenia w lekcjach o logarytmie i o dowodzeniu nierówności zamieniono na sceny zgodne z tekstem; przekształcenia wykresów pokazują $\sqrt{x}$ zamiast funkcji logarytmicznej.
- Sceny wspólne rozszerzone o opcjonalne tryby i przykłady (dawne lekcje działają jak wcześniej): `kwadrat-wzorow` (`srednie`), `trojkat-pascala-i-wybory` (`dwumian`, `suma`), `dwa-moduly-lamana` (`typ: jeden`, `m`, `strefa`), `fala-wielomianu-krotnosc`, `iloczyn-rowny-zero-i-dziedzina`, `dwie-proste`, `uklad-paraboli-i-prostej` (`okregi`), `wykres-funkcji` (`pierwiastek`).

### Poprawiono
- `wzory-skroconego-mnozenia-wyzszych-stopni`: pytanie 2 quizu (brakujący wyraz $-16x$) i zdanie „Wynik zgadza się co do znaku” w zadaniu 1.
- `zamiana-podstawy-logarytmu`: iloczyn ze wstępu ($\log_5 16$) zgodny z rozwiązanym przykładem.

## [0.1.0] – 2026-12-05

### Dodano
- Pierwsze wydanie podręcznika dla klasy I LO w zakresie rozszerzonym (obecna podstawa programowa 2026/27): 4 rozdziały i 12 lekcji z pełnym opracowaniem i recenzją merytoryczno-redakcyjną:
  - Rozdział 1: „Zamiana podstawy logarytmu” (`zamiana-podstawy-logarytmu`), „Dowodzenie nierówności algebraicznych” (`dowodzenie-nierownosci-algebraicznych`).
  - Rozdział 2: „Wzory skróconego mnożenia wyższych stopni: (a ± b)³, a³ ± b³ oraz aⁿ − bⁿ” (`wzory-skroconego-mnozenia-wyzszych-stopni`), „Trójkąt Pascala, symbol Newtona i wzór dwumianowy dla (a ± b)ⁿ” (`trojkat-pascala-i-dwumian-newtona`).
  - Rozdział 3 (kurs nierówności krok po kroku): „Nierówności z wartością bezwzględną: metoda przedziałów” (`nierownosci-z-wartoscia-bezwzgledna-metoda-przedzialow`), „Nierówności wielomianowe krok po kroku” (`nierownosci-wielomianowe-krok-po-kroku`), „Nierówności wymierne i pułapka mianownika” (`nierownosci-wymierne-i-pulapka-mianownika`), „Nierówności i równania liniowe z parametrem” (`nierownosci-i-rownania-liniowe-z-parametrem`), „Nierówności kwadratowe z parametrem, wyróżnik i wzory Viète'a” (`nierownosci-kwadratowe-z-parametrem-i-znaki-pierwiastkow`).
  - Rozdział 4: „Równania dwukwadratowe oraz układy równań liniowo-kwadratowych i okręgów” (`uklady-rownan-liniowo-kwadratowych-i-okregow`), „Symetrie wykresów y = −f(x) i y = f(−x) oraz złożenia funkcji g(f(x))” (`przeksztalcenia-wykresow-i-zlozenia-funkcji`), „Powtórka i sprawdzian klasy I” (`powtorka-i-sprawdzian-matematyka-rozszerzona-lo1`).
- W każdej lekcji zastosowano wyprowadzenia rozbite na pojedyncze linie z przypisami przejść (`derivation` / `reveal`) oraz kontekstowe zakładki przypomnienia (`recap`) odsyłające bezpośrednio do odpowiadających tematów zakresu podstawowego.
