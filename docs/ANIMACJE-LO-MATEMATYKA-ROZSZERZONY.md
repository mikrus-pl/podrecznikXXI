# Brief dla agenta animacji (Opus / Fable): Matematyka LO – poziom rozszerzony, klasy II–IV (PP 2027)

Dokument zbiera rekomendowane sceny interaktywne (` ```scene `) dla **3 nowo napisanych podręczników matematyki na poziomie rozszerzonym** (łącznie **45 lekcji**, 0 wbudowanych scen – gotowych do podpięcia bez konfliktów):

- **Matematyka kl. II LO – poziom rozszerzony** (`pp2027-lo-2-matematyka-rozszerzony` – 15 lekcji)
- **Matematyka kl. III LO – poziom rozszerzony** (`pp2027-lo-3-matematyka-rozszerzony` – 15 lekcji)
- **Matematyka kl. IV LO – poziom rozszerzony** (`pp2027-lo-4-matematyka-rozszerzony` – 15 lekcji)

---

## 1. Szybkie ponowne użycie istniejących scen (ZERO nowego kodu TSX!)

| Istniejąca scena (`model`) | Podręcznik i lekcje docelowe | Kontekst dydaktyczny |
|---|---|---|
| `matematyka/skala-logarytmiczna`, `matematyka/wykres-funkcji` | `lo-2-matematyka-rozszerzony` / `logarytmy-i-zamiana-podstawy`, `funkcja-logarytmiczna-i-symetrie-wykresow` | Przeliczanie podstaw logarytmu i symetrie $y = -f(x)$ oraz $y = f(-x)$ względem osi $OX$ i $OY$. |
| `matematyka/parabola-i-delta` | `lo-2-matematyka-rozszerzony` / `wzory-vieta-w-rownaniach-kwadratowych`, `rownania-i-nierownosci-z-parametrem` | Wpływ parametru $m$ na kształt paraboli, liczbę miejsc zerowych i ich znaki. |
| `matematyka/przedzialy`, `matematyka/os-liczbowa` | `lo-2-matematyka-rozszerzony` / `dwie-wartosci-bezwzgledne-przedzialy`, `rozklad-wielomianow-rownania-i-nierownosci` | Podział osi liczbowej na przedziały wyznaczone przez miejsca zerowe modułów i czynników liniowych. |
| `matematyka/podobienstwo-i-skala`, `matematyka/symetralna-i-dwusieczna` | `lo-2-matematyka-rozszerzony` / `twierdzenie-talesa-i-odwrotne`, `srodkowe-i-dwusieczna-w-trojkacie` | Proporcje odcinków między prostymi równoległymi, środek ciężkości i dwusieczna w trójkącie. |
| `matematyka/trygonometria-trojkata` | `lo-3-matematyka-rozszerzony` / `twierdzenie-sinusow-i-cosinusow`, `trygonometria-w-zadaniach-geometrycznych-rozszerzonych` | Przejście z trójkąta prostokątnego do dowolnego trójkąta (wysokość rozbijająca na dwa trójkąty prostokątne). |
| `matematyka/uklad-wspolrzednych`, `matematyka/dwie-proste` | `lo-3-matematyka-rozszerzony` / `rownanie-ogolne-prostej-i-odleglosc-punktu`, `wektory-na-plaszczyznie-geometrycznie-i-analitycznie` | Proste w postaci ogólnej $Ax + By + C = 0$ oraz dodawanie wektorów metodą trójkąta i równoległoboku. |
| `matematyka/przekroje-graniastoslupa-i-ostroslupa` | `lo-4-matematyka-rozszerzony` / `przekroje-graniastoslupow-prostych`, `przekroje-ostroslupow-prawidlowych` | Obracane bryły 3D z wycinaniem przekrojów płaskich i wyjmowaniem trójkąta pomocniczego. |
| `matematyka/drzewko-i-tabelka-losowania` | `lo-4-matematyka-rozszerzony` / `prawdopodobienstwo-warunkowe-i-niezaleznosc`, `prawdopodobienstwo-calkowite-i-regula-bayesa` | Zawężanie przestrzeni zdarzeń przy warunku $B$ i obracanie drzewka prawdopodobieństwa (reguła Bayesa). |

---

## 2. Priorytet 1 – nowe flagowe sceny dla poziomu rozszerzonego (efekt „aha!”)

1. **`matematyka/reszty-zegar-modularny`** → `lo-2-matematyka-rozszerzony` / `dzielenie-z-reszta-i-kongruencje-intuicja`
   - **Co pokazuje:** Interaktywny „zegar reszt” modulo $b \in \{3, 4, 5, 7, 8\}$ i oś liczbowa: przesuwanie suwaka dowolnej liczby całkowitej $a \in \langle -25, 25 \rangle$ pokazuje jednocześnie wskazówkę na zegarze, wielokrotność $q \cdot b$ na lewo od $a$ oraz nieujemną resztę $r \in \{0, \dots, b-1\}$ (natychmiast wyjaśnia, dlaczego $-7 = (-3) \cdot 3 + 2$, a nie $-2 \cdot 3 - 1$!).
2. **`matematyka/fala-wielomianu-krotnosc`** → `lo-2-matematyka-rozszerzony` / `rozklad-wielomianow-rownania-i-nierownosci`
   - **Co pokazuje:** Wykres wielomianu w postaci iloczynowej z suwakami krotności pierwiastków ($k = 1, 2, 3$) i znakiem współczynnika wiodącego – animowany „wężyk znaków” pokazuje na żywo, dlaczego przy pierwiastku **parzystej** krotności wykres odbija się od osi $OX$ bez zmiany znaku, a przy **nieparzystej** przechodzi na drugą stronę.
3. **`matematyka/parabola-z-parametrem-viete`** → `lo-2-matematyka-rozszerzony` / `wzory-vieta-w-rownaniach-kwadratowych`, `rownania-i-nierownosci-z-parametrem`
   - **Co pokazuje:** Suwak parametru $m$ poruszający parabolą $f_m(x) = m x^2 + b(m)x + c(m)$ w czasie rzeczywistym, z żywymi wskaźnikami $\Delta(m)$, $x_1 + x_2$, $x_1 \cdot x_2$ oraz dramatycznym momentem przejścia przez $m = 0$, kiedy parabola prostuje się w linię prostą (wizualne lekarstwo na najczęstszy błąd maturalny!).
4. **`matematyka/dwa-moduly-lamana`** → `lo-2-matematyka-rozszerzony` / `dwie-wartosci-bezwzgledne-przedzialy`
   - **Co pokazuje:** Wykres funkcji $f(x) = \lvert x - a \rvert + \lvert x - b \rvert$ oraz pozioma prosta $y = c$ z podziałem osi na trzy kolorowe strefy przedziałów – uczeń widzi od razu „płaskie dno wanny” między punktami $a$ i $b$, skąd bierze się nieskończenie wiele rozwiązań przy $c = \lvert b - a \rvert$ oraz brak rozwiązań poniżej dna.
5. **`matematyka/okrag-jednostkowy-i-sinusoida`** → `lo-3-matematyka-rozszerzony` / `radiany-i-funkcje-dowolnego-kata`, `wykresy-okresowosc-i-wzory-redukcyjne`, `rownania-trygonometryczne-krok-po-kroku`
   - **Co pokazuje:** Sprzężony ekran: po lewej punkt $P = (\cos\alpha, \sin\alpha)$ jadący po okręgu jednostkowym z „nawijanym” na łuk promieniem $1\text{ rad} \approx 57{,}3^\circ$; po prawej rysująca się na żywo fala sinusa i cosinusa oraz pozioma prosta $y = c$ tnąca okrąg w dwóch seriach rozwiązań $x_1 + 2k\pi$ i $x_2 + 2k\pi$.
6. **`matematyka/szereg-geometryczny-kwadrat`** → `lo-3-matematyka-rozszerzony` / `granica-ciagu-i-arytmetyka-granic`, `szereg-geometryczny-zbieznosc-i-suma`
   - **Co pokazuje:** Dwie zakładki: (a) ciąg $a_n$ na osi i w układzie współrzędnych z ruchomym korytarzem $(g - \varepsilon, g + \varepsilon)$ pokazującym zbieżność do granicy; (b) wizualny dowód sumy $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots = 1$ przez podział kwadratu (i suwak ilorazu $q \in (-1{,}2;\; 1{,}2)$ pokazujący rozbieżność dla $\lvert q \rvert \ge 1$).
7. **`matematyka/prosta-i-okrag-stycznosc`** → `lo-3-matematyka-rozszerzony` / `rownanie-ogolne-prostej-i-odleglosc-punktu`, `rownanie-okregu-i-wzajemne-polozenie`
   - **Co pokazuje:** Okrąg o suwakach $(a, b, r)$ i ruchoma prosta (lub drugi okrąg) z na bieżąco rysowanym odcinkiem odległości $d(S, l)$ porównywanym z promieniem $r$ (rozłączna / styczna / sieczna) oraz pełną klasyfikacją 6 wzajemnych położeń dwóch okręgów.
8. **`matematyka/sieczna-do-stycznej-pochodna`** → `lo-4-matematyka-rozszerzony` / `granice-funkcji-i-granice-jednostronne`, `pochodna-funkcji-sens-geometryczny-i-fizyczny`, `styczna-monotonicznosc-i-ekstrema-funkcji`
   - **Co pokazuje:** Wykres funkcji $f(x)$ z ustalonym punktem $P(x_0, f(x_0))$ i ruchomym punktem $Q(x_0 + h, f(x_0 + h))$ – zsuwanie suwaka $h \to 0$ z obu stron obraca sieczną w **styczną**, a jednoczesny dolny wykres rysuje znak pochodnej $f'(x)$ (zielony = rośnie, czerwony = maleje, zero = ekstremum lokalne!).
9. **`matematyka/optymalizacja-puszka-i-pole`** → `lo-4-matematyka-rozszerzony` / `optymalizacja-z-pochodna`
   - **Co pokazuje:** Interaktywny walec (puszka o stałej objętości $V = 1\text{ dm}^3$): suwak promienia podstawy $r$ zmienia jednocześnie kształt puszki 3D (od „naleśnika” do „rurki”) i przesuwa punkt na wykresie pola powierzchni $P(r)$, aż pochodna $P'(r)$ zrówna się z zerem dokładnie przy $H = 2r$!
10. **`matematyka/bayes-siatka-1000-pacjentow`** → `lo-4-matematyka-rozszerzony` / `prawdopodobienstwo-warunkowe-i-niezaleznosc`, `prawdopodobienstwo-calkowite-i-regula-bayesa`
    - **Co pokazuje:** Siatka 1000 ikonek pacjentów z suwakami: częstość choroby (np. $1\%$), czułość testu ($99\%$) i swoistość ($95\%$). Jedno kliknięcie przycisku „Pokaż tylko osoby z dodatnim wynikiem testu” wygasza resztę siatki i natychmiast odsłania wizualnie, dlaczego wśród wyników dodatnich większość stanowią fałszywe alarmy – bez cienia magii w regule Bayesa!

---

## 3. Wskazówki techniczne przy podpinaniu scen

- Wszystkie 45 lekcji korzysta wyłącznie z walidowanych bloków `derivation`, `reveal`, `recap`, `callout`, `steps`, `quiz`, `match`, `flashcards`, więc wstawienie bloku ` ```scene ` w miejscu przejścia od intuicji do wzoru nie naruszy żadnego istniejącego widżetu ani kodu wymagań.
- Po dodaniu sceny uruchom `npm run content:validate` (walidator automatycznie sprawdza istnienie pliku `.scene.tsx` oraz wszystkich identyfikatorów `parts` i `focus`).
