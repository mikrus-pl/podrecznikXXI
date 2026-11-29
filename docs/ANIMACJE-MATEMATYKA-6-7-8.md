# Brief dla agenta animacji (Opus / Fable): Matematyka kl. VI, VII i VIII SP (PP 2026)

> **Stan realizacji (2026-11-29): brief zrealizowany.** Sceny mają wszystkie lekcje matematyki kl. VI (40/46), VII (41/48) i VIII (30/36) poza sprawdzianami i próbnym egzaminem. Powstały 24 nowe sceny, a kilkadziesiąt istniejących z klas IV–V dostało nowe przewodniki. Lista – w dziennikach zmian tych podręczników (wersje 0.2.0).

Dokument opisuje rekomendowane sceny interaktywne (` ```scene `) dla trzech nowo napisanych podręczników matematyki szkoły podstawowej (łącznie **130 lekcji** bez wbudowanych scen, domykających razem z klasami IV i V całą matematykę szkoły podstawowej):

- **Matematyka kl. VI SP** (`pp2026-sp-6-matematyka`) – 46 lekcji, 8 rozdziałów (domknięcie etapu IV–VI)
- **Matematyka kl. VII SP** (`pp2026-sp-7-matematyka`) – 48 lekcji, 7 rozdziałów (pierwsza połowa etapu VII–VIII)
- **Matematyka kl. VIII SP** (`pp2026-sp-8-matematyka`) – 36 lekcji, 6 rozdziałów (druga połowa etapu VII–VIII + egzamin ósmoklasisty)

---

## 1. Szybkie ponowne użycie istniejących scen (ZERO nowego kodu TSX!)

W repozytorium istnieje już bogaty zestaw dopracowanych scen `matematyka/`, które pasują bezpośrednio do nowych lekcji klas VI–VIII (wystarczy dobrać świeże `steps` i wartości startowe w YAML):

| Istniejąca scena (`model`) | Podręczniki i lekcje docelowe | Zastosowanie |
|---|---|---|
| `matematyka/nwd-nww` / `matematyka/drzewko-czynnikow` | `sp-6` / `liczby-naturalne-i-podzielnosc-przypomnienie` | Rozkład na czynniki, NWD i NWW. |
| `matematyka/petla-reszt` | `sp-6` / `ulamki-zwykle-i-dziesietne-razem` | Rozwinięcia dziesiętne skończone i okresowe. |
| `matematyka/termometr-i-os` / `matematyka/os-liczbowa` | `sp-6` / `liczby-calkowite-i-wymierne-na-osi` | Liczby ujemne i odległość na osi. |
| `matematyka/setka-procentow` / `matematyka/klocki-rabatu` | `sp-6` / `procenty-w-pamieci-i-na-co-dzien`, `obnizki-podwyzki-i-porownywanie-ofert`; `sp-7` / `procenty-trzy-typy-zadan`, `podwyzki-obnizki-i-punkty-procentowe` | Procenty, rabaty, cena sprzed zmiany. |
| `matematyka/tor-predkosci` | `sp-6` / `predkosc-droga-czas-kmh-i-ms`, `zadania-o-ruchu-i-czasie` | Prędkość, droga i czas. |
| `matematyka/skala-planu` | `sp-6` / `skala-plany-i-mapy`, `projekt-plan-pokoju-w-skali` | Skala mapy i planu pomieszczenia. |
| `matematyka/waga-rownan` | `sp-6` / `rownania-metoda-rownowagi`; `sp-7` / `rozwiazywanie-rownan-metoda-rownowazna` | Równanie jako waga szalkowa i operacje równoważne. |
| `matematyka/trzy-patyki` / `matematyka/rogi-trojkata` | `sp-6` / `trojkaty-katy-nierownosc-i-konstrukcja` | Nierówność trójkąta i suma miar kątów. |
| `matematyka/laboratorium-pol` / `matematyka/figury-zlozone` | `sp-6` / `wysokosci-i-pola-trojkatow-i-czworokatow`, `pola-figur-zlozonych-i-dzialek`; `sp-7` / `wielokaty-foremne-i-dzielenie-figur` | Wyprowadzanie pól przez cięcie i dopełnianie. |
| `matematyka/uklad-wspolrzednych` | `sp-6` / `uklad-wspolrzednych-cztery-cwiartki`; `sp-7` / `wielokaty-w-ukladzie-wspolrzednych`; `sp-8` / `pitagoras-w-figurach-i-ukladzie` | Cztery ćwiartki, pola figur kratowych i odcinki skośne. |
| `matematyka/pudelko-powierzchnia` / `matematyka/budowla-z-szescianow` / `matematyka/graniastoslup-czy-ostroslup` | `sp-6` / rozdział 7 (bryły); `sp-8` / `graniastoslupy-proste-i-prawidlowe`, `ostroslupy-prawidlowe-i-ich-wysokosci` | Bryły 3D, siatki, pola i objętości. |
| `matematyka/wyrownywanie-wiez` / `matematyka/srednia-i-mediana` | `sp-6` / `wykresy-tabele-i-srednia-arytmetyczna`; `sp-7` / `srednia-kontra-mediana-w-finansach` | Średnia jako wyrównanie wież oraz wpływ wartości odstającej na średnią i medianę. |
| `matematyka/drabina-poteg` / `matematyka/kwadrat-i-szescian` / `matematyka/skala-logarytmiczna` | `sp-7` / `potegi-liczb-wymiernych-i-znaki`, `wykladniki-ujemne-czyli-odwrotnosc`, `notacja-wykladnicza-mikro-i-makroswiat` | Drabina potęg z wykładnikami $0$ i ujemnymi oraz potęgi dziesiątki. |
| `matematyka/wylaczanie-przed-nawias` / `matematyka/prostokat-mnozenia` | `sp-7` / `mnozenie-jednomianu-przez-sume-i-wylaczanie`, `mnozenie-dwwoch-dwumianow` | Rozdzielność mnożenia i mnożenie dwóch dwumianów na polu prostokąta. |
| `matematyka/tabela-proporcji` | `sp-7` / `proporcjonalnosc-prosta-i-podzial` | Proporcjonalność prosta i podział w stosunku. |
| `matematyka/uczciwa-os` | `sp-7` / `projekt-manipulacje-na-wykresach` | Manipulacja uciętą osią Y. |

---

## 2. Priorytet 1 – nowe flagowe sceny dla klas VI, VII i VIII

### A. Klasa VI
1. **`matematyka/kolejnosc-i-nawiasy-drzewko`** → `sp-6` / `potegi-nawiasy-i-kolejnosc-dzialan` i `sp-7` / `laczenie-poteg-pierwiastkow-i-nawiasow` – krokowe zwijanie wyrażenia z zagnieżdżonymi nawiasami, potęgą i ułamkiem.
2. **`matematyka/katy-przy-rownoleglych`** → `sp-6` / `katy-przylegle-wierzcholkowe-i-rownolegle` – dwie proste równoległe przecięte sieczną z suwakiem kąta i kolorowaniem par kątów.
3. **`matematyka/kolo-cieciwa-srednica`** → `sp-6` / `kolo-i-okrag-budowa-i-rysowanie` – przeciągane końce cięciwy pokazujące, kiedy staje się średnicą, oraz przełącznik okrąg / koło.

### B. Klasa VII
4. **`matematyka/pierwiastek-kwadrat-i-szacowanie`** → `sp-7` / `pierwiastek-kwadratowy-i-szescienny`, `szacowanie-pierwiastkow-i-kalkulator`, `pierwiastek-iloczynu-i-ilorazu` – pole kwadratu ↔ bok $\sqrt{P}$ na osi liczbowej oraz wizualny kontrprzykład obalający $\sqrt{a+b} = \sqrt{a}+\sqrt{b}$.
5. **`matematyka/wylaczanie-przed-pierwiastek`** → `sp-7` / `wylaczanie-i-wlaczanie-pod-pierwiastek` – parowanie klocków czynników pierwszych (lub trójek dla $\sqrt[3]{\phantom{x}}$) wychodzących przed znak pierwiastka.
6. **`matematyka/kafelek-algebry-nawiasy`** → `sp-7` / `jednomiany-i-redukcja-wyrazow-podobnych`, `dodawanie-i-odejmowanie-sum-algebraicznych` – kafelki $x^2, x, 1$ odwracające znak przy minusie przed nawiasem i redukujące pary przeciwne.
7. **`matematyka/przystawanie-trojkatow-bbb-bkb-kbk`** → `sp-7` / `cechy-przystawania-trojkatow` – składanie trójkąta z `BBB`, `BKB`, `KBK` kontra pułapka skalowalnego `KKK`.
8. **`matematyka/symetralna-i-dwusieczna`** → `sp-7` / `symetralna-odcinka-i-dwusieczna-kata`, `symetria-osiowa-i-srodkowa` – ruchomy punkt na symetralnej ($|PA|=|PB|$) i dwusiecznej oraz porównanie odbicia osiowego z obrotem o $180^\circ$.
9. **`matematyka/prostokat-otaczajacy-kratki`** → `sp-7` / `wielokaty-w-ukladzie-wspolrzednych` – odcinanie kolorowych trójkątów prostokątnych od prostokąta otaczającego skośny wielokąt kratowy.

### C. Klasa VIII
10. **`matematyka/pitagoras-ukladanka`** → `sp-8` / `pitagoras-skad-ten-wzor`, `pitagoras-w-praktyce-i-modelowaniu` – suwak proporcji przyprostokątnych $a, b$ i płynne przelewanie/przekładanie pól kwadratów $a^2 + b^2$ dokładnie w kwadrat $c^2$, plus tryb testowania twierdzenia odwrotnego!
11. **`matematyka/trojkaty-szczegolne-30-60-45`** → `sp-8` / `trojkat-45-45-90-przekatna-kwadratu`, `trojkat-30-60-90-polowa-rownobocznego` – przecięcie kwadratu wzdłuż przekątnej ($a, a, a\sqrt{2}$) i przecięcie trójkąta równobocznego wzdłuż wysokości ($a, \frac{a}{2}, \frac{a\sqrt{3}}{2}$) z suwakiem długości boku $a$.
12. **`matematyka/rozwiniecie-okregu-i-kola`** → `sp-8` / `liczba-pi-i-dlugosc-okregu`, `pole-kola-i-pierscienia` – toczenie koła po osi pokazujące dokładnie $\pi \approx 3{,}14$ średnic na jeden obrót, oraz rozcinanie koła na $N = 8, 16, 32, 64$ wycinków układających się w prostokąt o bokach $\pi r$ i $r$!
13. **`matematyka/przekroje-graniastoslupa-i-ostroslupa`** → `sp-8` / `graniastoslupy-zadania-z-pitagorasem`, `ostroslupy-prawidlowe-i-ich-wysokosci`, `trojkaty-prostokatne-w-ostroslupie`, `objetosc-ostroslupow-skad-jedna-trzecia` – obracane 3D bryły z podświetlanym wewnętrznym trójkątem prostokątnym (wysokość bryły $H$, wysokość ściany bocznej $h_b$, połowa boku / połowa przekątnej, krawędź boczna) oraz animacją napełniania graniastosłupa dokładnie **trzema** ostrosłupami o tej samej podstawie i wysokości ($V = \frac{1}{3} P_p H$)!
14. **`matematyka/drzewko-i-tabelka-losowania`** → `sp-8` / `regula-mnozenia-i-drzewka`, `doswiadczenia-losowe-i-prawdopodobienstwo`, `dwa-rzuty-i-tabelka-mozliwosci` – symulator 1 / 10 / 100 / 1000 rzutów dwiema kostkami lub losowań kul (ze zwracaniem / bez zwracania) połączony z podświetlaną tabelką $6 \times 6$ zdarzeń sprzyjających i zbieżnością częstości do prawdopodobieństwa teoretycznego!
15. **`matematyka/gra-kamyki-strategia`** → `sp-8` / `projekt-gry-strategiczne` – interaktywna gra z komputerem (np. 12 kamyków, ruch 1–3 kamyki) z trybem „Odsłoń pozycje wygrywające i przegrywające (wielokrotności 4)”, pozwalającym odkryć strategię wygrywającą.

---

## 3. Kolejność prac rekomendowana dla agenta animacji

1. **Tura 1 (błyskawiczne 30+ lekcji bez nowego kodu):** Podpiąć istniejące sceny z tabeli w sekcji 1 do nowych lekcji klas VI–VIII.
2. **Tura 2 (flagowe wizualizacje klasy VIII – największy efekt „aha!”):** `pitagoras-ukladanka`, `trojkaty-szczegolne-30-60-45`, `rozwiniecie-okregu-i-kola`, `przekroje-graniastoslupa-i-ostroslupa`, `drzewko-i-tabelka-losowania`.
3. **Tura 3 (flagowe wizualizacje klasy VII i VI):** `pierwiastek-kwadrat-i-szacowanie`, `wylaczanie-przed-pierwiastek`, `kafelek-algebry-nawiasy`, `przystawanie-trojkatow-bbb-bkb-kbk`, `symetralna-i-dwusieczna`, `prostokat-otaczajacy-kratki`, `kolejnosc-i-nawiasy-drzewko`, `katy-przy-rownoleglych`, `kolo-cieciwa-srednica`, `gra-kamyki-strategia`.
