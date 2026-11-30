---
title: "Próbny arkusz maturalny z matematyki (poziom podstawowy) z pełnymi omówieniami"
requirements: ["I.4", "I.9", "I.12", "II.7", "III.3", "IV.3", "IV.9", "IV.12", "V.1", "VI.1", "VI.2"]
minutes: 90
status: szkic
goals:
  - sprawdzisz w warunkach zbliżonych do egzaminacyjnych opanowanie wszystkich kluczowych działów matematyki na poziomie podstawowym,
  - przećwiczysz pisanie pełnych, przejrzystych rozwiązań zadań otwartych wraz z dowodem, optymalizacją, geometrią analityczną, stereometrią i prawdopodobieństwem,
  - ocenisz swoją pracę według jawnego schematu punktowania (30 punktów) i dokładnie zdiagnozujesz obszary do ostatniego szlifu,
  - utrwalisz skuteczną strategię zarządzania czasem i korzystania z tablic wzorów w dniu egzaminu.
keywords: [próbny arkusz maturalny, zadania zamknięte, zadania otwarte, schemat punktowania, dowód podzielności, optymalizacja, geometria analityczna, stereometria, prawdopodobieństwo]
---

## Zanim otworzysz arkusz: zasady próby generalnej

Przed Tobą kompaktowy próbny arkusz maturalny z matematyki na poziomie podstawowym, zaprojektowany na **90 minut** samodzielnej pracy (dostosowany skalą do jednej dłuższej sesji treningowej). Zawiera **14 zadań** (8 zamkniętych oraz 6 wieloetapowych zadań otwartych), za które można zdobyć łącznie **30 punktów**. To sprawdzian realistyczny: każde zadanie sprawdza konkretny filar matury i uczy unikania pułapek, które omawialiśmy w obu częściach powtórki.

```callout
kind: wskazowka
title: Jak przeprowadzić ten próbny egzamin jak najlepiej
text: 'Przygotuj kartki w kratkę, długopis, linijkę, prosty kalkulator oraz **Wybrane wzory matematyczne** (tablice maturalne). Nastaw minutnik na **90 minut** i pracuj bez zaglądania do rozwiązań. W Części II zapisuj cały tok rozumowania – tak jak na prawdziwym arkuszu. Rozwiązania i schematy punktowania otwieraj dopiero po zakończeniu pracy, aby uczciwie zliczyć swoje punkty.'
```

| Część arkusza | Zadania | Zakres tematyczny | Maksymalna liczba punktów |
|---|---|---|---|
| Część I – zamknięte | Zadania 1–8 | Logarytmy, wartość bezwzględna, równania, funkcja kwadratowa, ciągi, trygonometria, proste, kombinatoryka | $8\text{ pkt}$ (po $1\text{ pkt}$) |
| Część II – otwarte | Zadanie 9 | Równanie wymierne z dziedziną | $3\text{ pkt}$ |
| Część II – otwarte | Zadanie 10 | Dowód podzielności | $2\text{ pkt}$ |
| Część II – otwarte | Zadanie 11 | Ciąg geometryczny z parametrem | $3\text{ pkt}$ |
| Część II – otwarte | Zadanie 12 | Geometria analityczna (prosta prostopadła i pole trójkąta) | $4\text{ pkt}$ |
| Część II – otwarte | Zadanie 13 | Optymalizacja z funkcją kwadratową | $4\text{ pkt}$ |
| Część II – otwarte | Zadanie 14 | Stereometria z trygonometrią (A) oraz prawdopodobieństwo klasyczne (B) | $6\text{ pkt}$ ($4 + 2$) |
| **Razem** | **14 zadań** | **Cały przekrój materiału** | **$30\text{ pkt}$** |

## Część I – Zadania zamknięte (8 pkt, po 1 pkt za każde zadanie)

W każdym z ośmiu poniższych zadań dokładnie jedna odpowiedź jest poprawna. Zanim zaznaczysz odpowiedź, wykonaj krótkie rachunki na brudnopisie.

```quiz
title: Część I – zadania zamknięte 1–8 (8 pkt)
questions:
  - question: 'Zadanie 1 (1 pkt). Wartość wyrażenia $\log_5 50 - \log_5 2 + \log_2 \frac{1}{8}$ jest równa:'
    options:
      - text: '$5$'
        feedback: 'Sprawdź znak ostatniego składnika: $\log_2 \frac{1}{8} = -3$ (bo $2^{-3} = \frac{1}{8}$), a nie $+3$.'
      - text: '$-1$'
        correct: true
      - text: '$1$'
        feedback: '$\log_5 50 - \log_5 2 = \log_5 25 = 2$, a $\log_2 \frac{1}{8} = -3$. Suma to $2 + (-3) = -1$.'
      - text: '$21$'
        feedback: 'Przy odejmowaniu logarytmów dzielimy liczby logarytmowane ($\frac{50}{2} = 25$), nie odejmujemy ich ($50 - 2$).'
    explanation: '$\log_5 50 - \log_5 2 = \log_5 \frac{50}{2} = \log_5 25 = 2$. Ponieważ $\frac{1}{8} = 2^{-3}$, mamy $\log_2 \frac{1}{8} = -3$. Zatem $2 + (-3) = -1$.'
  - question: 'Zadanie 2 (1 pkt). Zbiorem wszystkich rozwiązań nierówności $\lvert x - 3 \rvert \le 5$ jest przedział:'
    options:
      - text: '$\langle -8,\, 2 \rangle$'
        feedback: 'Środkiem przedziału jest liczba $+3$ (nie $-3$). Od punktu $3$ odchodzimy o $5$ w lewo ($-2$) i o $5$ w prawo ($8$).'
      - text: '$(-\infty,\, -2\rangle \cup \langle 8,\, +\infty)$'
        feedback: 'Znak $\le$ oznacza odległość **co najwyżej** $5$ od trójki, więc liczby leżą wewnątrz przedziału, a nie na zewnątrz.'
      - text: '$\langle -2,\, 8 \rangle$'
        correct: true
      - text: '$\langle 2,\, 8 \rangle$'
        feedback: 'Sprawdź lewy koniec: $3 - 5 = -2$, a nie $+2$.'
    explanation: 'Nierówność $\lvert x - 3 \rvert \le 5$ oznacza $-5 \le x - 3 \le 5$. Po dodaniu $3$ do wszystkich stron otrzymujemy $-2 \le x \le 8$, czyli $x \in \langle -2,\, 8 \rangle$.'
  - question: 'Zadanie 3 (1 pkt). Suma wszystkich rozwiązań równania $x(x^2 - 9)(x + 5) = 0$ jest równa:'
    options:
      - text: '$5$'
        feedback: 'Z czynnika $x + 5 = 0$ wynika $x = -5$, a nie $+5$.'
      - text: '$-2$'
        feedback: 'Równanie $x^2 - 9 = 0$ ma dwa pierwiastki: $x = 3$ oraz $x = -3$. Ich suma to $0$, więc cała suma wynosi $0 + 3 + (-3) + (-5) = -5$.'
      - text: '$4$'
        feedback: 'Iloczyn równa się zeru, gdy co najmniej jeden czynnik wynosi $0$: dostajemy cztery liczby $0,\; -3,\; 3,\; -5$, których suma to $-5$.'
      - text: '$-5$'
        correct: true
    explanation: 'Rozkładając wyrażenie na czynniki liniowe, dostajemy $x(x - 3)(x + 3)(x + 5) = 0$. Rozwiązaniami są liczby $0,\; 3,\; -3,\; -5$. Ich suma wynosi $0 + 3 + (-3) + (-5) = -5$.'
  - question: 'Zadanie 4 (1 pkt). Funkcja kwadratowa określona wzorem $f(x) = -2(x + 1)^2 + 7$ przyjmuje największą wartość równą:'
    options:
      - text: '$-1$'
        feedback: 'Liczba $-1$ to **argument** $p$, dla którego funkcja osiąga maksimum, a pytanie dotyczy samej największej **wartości** $q$.'
      - text: '$7$'
        correct: true
      - text: '$1$'
        feedback: 'Z postaci kanonicznej $a(x - p)^2 + q$ odczytujemy wierzchołek $W = (-1, 7)$. Największa wartość to druga współrzędna: $q = 7$.'
      - text: '$-7$'
        feedback: 'Współczynnik $a = -2 < 0$ odwraca ramiona paraboli w dół, ale nie zmienia znaku stałej $+7$ dodanej na końcu wzoru.'
    explanation: 'Ponieważ $a = -2 < 0$, parabola ma ramiona skierowane w dół, więc największą wartość osiąga w wierzchołku $W = (-1, 7)$. Wartość ta wynosi $q = 7$.'
  - question: 'Zadanie 5 (1 pkt). W ciągu arytmetycznym $(a_n)$ określonym dla $n \ge 1$ zachodzi $a_3 = 7$ oraz $a_7 = 19$. Suma $S_{10}$ dziesięciu początkowych wyrazów tego ciągu jest równa:'
    options:
      - text: '$290$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na sumę: $S_{10} = \frac{a_1 + a_{10}}{2} \cdot 10 = \frac{1 + 28}{2} \cdot 10 = 145$.'
      - text: '$150$'
        feedback: 'Sprawdź pierwszy wyraz: skoro $r = 3$ i $a_3 = 7$, to $a_1 = a_3 - 2r = 7 - 6 = 1$, a $a_{10} = 1 + 9 \cdot 3 = 28$.'
      - text: '$145$'
        correct: true
      - text: '$135$'
        feedback: 'Między $a_3$ i $a_7$ są $4$ różnice ($4r = 12 \implies r = 3$), więc $a_1 = 1$, $a_{10} = 28$ i $S_{10} = 29 \cdot 5 = 145$.'
    explanation: 'Z równości $a_7 - a_3 = 4r$ mamy $19 - 7 = 4r \implies r = 3$. Stąd $a_1 = 7 - 2 \cdot 3 = 1$ oraz $a_{10} = 1 + 9 \cdot 3 = 28$. Suma $S_{10} = \frac{1 + 28}{2} \cdot 10 = 29 \cdot 5 = 145$.'
  - question: 'Zadanie 6 (1 pkt). Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$) i spełnia warunek $\operatorname{tg}\alpha = -\frac{3}{4}$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-\frac{4}{5}$'
        correct: true
      - text: '$\frac{4}{5}$'
        feedback: 'Kąt $\alpha$ jest rozwarty (II ćwiartka), więc jego cosinus musi być **ujemny**!'
      - text: '$-\frac{3}{5}$'
        feedback: 'Ułamek $\frac{3}{5}$ to wartość $\sin\alpha$ (dodatnia w II ćwiartce), natomiast $\cos\alpha = -\frac{4}{5}$.'
      - text: '$-\frac{4}{3}$'
        feedback: 'Cosinus każdego kąta musi mieścić się w przedziale $\langle -1,\, 1 \rangle$, więc nie może być równy $-\frac{4}{3}$.'
    explanation: 'Skoro $\frac{\sin\alpha}{\cos\alpha} = -\frac{3}{4}$, to $\sin\alpha = -\frac{3}{4}\cos\alpha$. Po wstawieniu do jedynki trygonometrycznej dostajemy $\frac{9}{16}\cos^2\alpha + \cos^2\alpha = 1 \implies \frac{25}{16}\cos^2\alpha = 1 \implies \cos^2\alpha = \frac{16}{25}$. Ponieważ $\alpha$ leży w II ćwiartce, $\cos\alpha = -\frac{4}{5}$.'
  - question: 'Zadanie 7 (1 pkt). Proste o równaniach $y = (2m - 1)x + 3$ oraz $y = -\frac{1}{5}x + 8$ są prostopadłe. Stąd wynika, że liczba $m$ jest równa:'
    options:
      - text: '$-2$'
        feedback: 'Sprawdź znaki w warunku prostopadłości: $(2m - 1) \cdot \left(-\frac{1}{5}\right) = -1$ daje $2m - 1 = +5$, nie $-5$.'
      - text: '$\frac{2}{5}$'
        feedback: 'Zrównanie współczynników $2m - 1 = -\frac{1}{5}$ daje proste **równoległe**, a nie prostopadłe.'
      - text: '$5$'
        feedback: 'Liczba $5$ to cały współczynnik kierunkowy $(2m - 1)$. Musisz jeszcze rozwiązać równanie $2m - 1 = 5$, co daje $m = 3$.'
      - text: '$3$'
        correct: true
    explanation: 'Z warunku prostopadłości $a_1 \cdot a_2 = -1$ otrzymujemy $(2m - 1) \cdot \left(-\frac{1}{5}\right) = -1 \implies 2m - 1 = 5 \implies 2m = 6 \implies m = 3$.'
  - question: 'Zadanie 8 (1 pkt). Ile jest wszystkich trzycyfrowych liczb naturalnych parzystych, w których zapisie dziesiętnym **nie występuje** cyfra $0$?'
    options:
      - text: '$405$'
        feedback: 'Wynik $9 \cdot 9 \cdot 5 = 405$ dopuszcza cyfrę $0$ na pozycji jedności, a treść zadania zabrania zera w całym zapisie!'
      - text: '$324$'
        correct: true
      - text: '$450$'
        feedback: '$450$ to liczba wszystkich liczb trzycyfrowych parzystych (także tych z zerem, np. $102$ lub $240$).'
      - text: '$288$'
        feedback: 'Na pierwszej i drugiej pozycji mamy po $9$ dozwolonych cyfr ($\{1, 2, \dots, 9\}$), a na pozycji jedności $4$ parzyste bez zera ($\{2, 4, 6, 8\}$): $9 \cdot 9 \cdot 4 = 324$.'
    explanation: 'Bez cyfry $0$ mamy $9$ możliwych cyfr setek ($\{1, 2, \dots, 9\}$), $9$ możliwych cyfr dziesiątek ($\{1, 2, \dots, 9\}$) i $4$ możliwe parzyste cyfry jedności ($\{2, 4, 6, 8\}$). Z reguły mnożenia: $9 \cdot 9 \cdot 4 = 324$.'
```

## Część II – Zadania otwarte z pełnymi omówieniami (22 pkt)

Rozwiąż każde z sześciu poniższych zadań na kartce w pełnej formie pisemnej. Po zakończeniu pracy odsłoń rozwiązania i przyznaj sobie punkty ściśle według dołączonych schematów.

```reveal
title: 'Zadanie 9 (3 pkt) – Równanie wymierne z dziedziną'
prompt: 'Rozwiąż równanie $\frac{2x}{x - 3} + \frac{6}{x + 3} = \frac{36}{x^2 - 9}$.'
hint: 'Zacznij od wyznaczenia dziedziny. Zauważ, że $x^2 - 9 = (x - 3)(x + 3)$ to wspólny mianownik dla wszystkich ułamków w równaniu.'
answer: |
  **Rozwiązanie krok po kroku:**

  **Krok 1 – Dziedzina równania:**
  Żaden mianownik nie może być równy zeru:
  $x - 3 \neq 0 \implies x \neq 3$ oraz $x + 3 \neq 0 \implies x \neq -3$.
  (Wtedy automatycznie $x^2 - 9 = (x - 3)(x + 3) \neq 0$.)
  Dziedzina równania: $D = \mathbb{R} \setminus \{-3,\, 3\}$.

  **Krok 2 – Usunięcie mianowników:**
  Mnożymy obie strony równania przez $(x - 3)(x + 3)$ (w dziedzinie $D$ jest to liczba różna od zera):
  - $2x(x + 3) + 6(x - 3) = 36$
  - $2x^2 + 6x + 6x - 18 = 36$
  - $2x^2 + 12x - 54 = 0$

  Dzielimy obie strony przez $2$:
  $x^2 + 6x - 27 = 0$.

  **Krok 3 – Rozwiązanie równania kwadratowego:**
  $\Delta = 6^2 - 4 \cdot 1 \cdot (-27) = 36 + 108 = 144$, więc $\sqrt{\Delta} = 12$.
  Stąd $x_1 = \frac{-6 - 12}{2} = -9$ oraz $x_2 = \frac{-6 + 12}{2} = 3$.

  **Krok 4 – Sprawdzenie z dziedziną:**
  - $x_2 = 3 \notin D$ – odrzucamy, bo zeruje mianownik!
  - $x_1 = -9 \in D$ – sprawdzamy: lewa strona to $\frac{-18}{-12} + \frac{6}{-6} = \frac{3}{2} - 1 = \frac{1}{2}$, prawa strona to $\frac{36}{81 - 9} = \frac{36}{72} = \frac{1}{2}$. Zgadza się!

  **Odpowiedź:** Jedynym rozwiązaniem równania jest $x = -9$.

  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – wyznaczenie dziedziny $D = \mathbb{R} \setminus \{-3, 3\}$,
  - **1 pkt** – poprawne pomnożenie przez $(x - 3)(x + 3)$ i doprowadzenie do równania $x^2 + 6x - 27 = 0$ (lub równoważnego),
  - **1 pkt** – obliczenie pierwiastków, wyraźne odrzucenie $x = 3$ i podanie ostatecznej odpowiedzi $x = -9$.
```

```reveal
title: 'Zadanie 10 (2 pkt) – Dowód podzielności'
prompt: 'Wykaż, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
hint: 'Zapisz dowolną liczbę nieparzystą $n$ w postaci algebraicznej $n = 2k + 1$ (gdzie $k \in \mathbb{Z}$), wstaw ją do wyrażenia $n^2 - 1$ i wyłącz wspólny czynnik przed nawias.'
answer: |
  **Rozwiązanie krok po kroku:**

  **Krok 1 – Zapis liczby nieparzystej i przekształcenie wyrażenia:**
  Każdą liczbę całkowitą nieparzystą można zapisać jako $n = 2k + 1$, gdzie $k \in \mathbb{Z}$.
  Podstawiamy tę postać do wyrażenia $n^2 - 1$:
  $n^2 - 1 = (2k + 1)^2 - 1 = 4k^2 + 4k + 1 - 1 = 4k^2 + 4k = 4k(k + 1)$.

  **Krok 2 – Uzasadnienie podzielności przez $8$:**
  Liczby $k$ oraz $k + 1$ są dwiema kolejnymi liczbami całkowitymi, więc dokładnie jedna z nich jest parzysta.
  Oznacza to, że ich iloczyn $k(k + 1)$ jest liczbą parzystą – można zapisać go w postaci $k(k + 1) = 2m$ dla pewnej liczby całkowitej $m \in \mathbb{Z}$.
  Stąd:
  $n^2 - 1 = 4 \cdot 2m = 8m$.

  Ponieważ $m$ jest liczbą całkowitą, liczba $8m$ jest wielokrotnością $8$, czyli liczba $n^2 - 1$ jest podzielna przez $8$. Co kończy dowód.

  *(Uwaga: podstawienie kilku przykładów, np. $n = 3 \implies 8$ i $n = 5 \implies 24$, NIE jest dowodem i daje $0$ punktów!)*

  **Schemat punktowania (0–2 pkt):**
  - **1 pkt** – zapisanie $n = 2k + 1$ ($k \in \mathbb{Z}$) i przekształcenie $n^2 - 1$ do postaci $4k(k + 1)$ (lub równoważnej $(n - 1)(n + 1) = 2k(2k + 2) = 4k(k + 1)$),
  - **1 pkt** – pełne uzasadnienie, że iloczyn $k(k + 1)$ dwóch kolejnych liczb całkowitych jest podzielny przez $2$, więc całe wyrażenie jest podzielne przez $4 \cdot 2 = 8$.
```

```reveal
title: 'Zadanie 11 (3 pkt) – Ciąg geometryczny z parametrem'
prompt: 'Liczby $(x + 1,\; 2x - 1,\; 3x + 1)$ w podanej kolejności są trzema początkowymi wyrazami **rosnącego** ciągu geometrycznego. Wyznacz wartość $x$, trzy początkowe wyrazy tego ciągu oraz jego iloraz $q$.'
hint: 'Zastosuj zależność między trzema kolejnymi wyrazami ciągu geometrycznego ($b^2 = a \cdot c$). Otrzymasz dwie wartości $x$ – nie dziel równania przez $x$ i sprawdź, dla której z nich ciąg jest naprawdę rosnący!'
answer: |
  **Rozwiązanie krok po kroku:**

  **Krok 1 – Ułożenie równania z własności ciągu geometrycznego:**
  Dla trzech kolejnych wyrazów ciągu geometrycznego $(a_1, a_2, a_3)$ zachodzi $a_2^2 = a_1 \cdot a_3$:
  - $(2x - 1)^2 = (x + 1)(3x + 1)$
  - $4x^2 - 4x + 1 = 3x^2 + x + 3x + 1$
  - $4x^2 - 4x + 1 = 3x^2 + 4x + 1$.

  **Krok 2 – Rozwiązanie równania bez dzielenia przez $x$:**
  Przenosimy wszystkie wyrazy na lewą stronę:
  - $x^2 - 8x = 0$
  - $x(x - 8) = 0 \implies x = 0 \text{ lub } x = 8$.

  **Krok 3 – Sprawdzenie warunku „ciąg rosnący”:**
  - Dla $x = 0$: wyrazy ciągu to $(1,\; -1,\; 1)$, iloraz $q = -1$. Ciąg jest naprzemienny (nie jest rosnący) – **odrzucamy $x = 0$**.
  - Dla $x = 8$: wyrazy ciągu to $(8 + 1,\; 16 - 1,\; 24 + 1) = (9,\; 15,\; 25)$. Iloraz wynosi:
    $q = \frac{15}{9} = \frac{5}{3}$ (sprawdzenie: $15 \cdot \frac{5}{3} = 25$). Ponieważ $a_1 = 9 > 0$ oraz $q = \frac{5}{3} > 1$, każdy kolejny wyraz jest większy od poprzedniego, więc cały ciąg jest rosnący!

  **Odpowiedź:** $x = 8$, wyrazy ciągu to $(9,\; 15,\; 25)$, a iloraz wynosi $q = \frac{5}{3}$.

  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – zapisanie równania $(2x - 1)^2 = (x + 1)(3x + 1)$ i sprowadzenie go do postaci $x^2 - 8x = 0$,
  - **1 pkt** – wyznaczenie obu rozwiązań $x = 0$ i $x = 8$ oraz uzasadnione odrzucenie $x = 0$ (ciąg nie jest rosnący),
  - **1 pkt** – wyznaczenie wyrazów $(9,\; 15,\; 25)$ i obliczenie ilorazu $q = \frac{5}{3}$.
```

```reveal
title: 'Zadanie 12 (4 pkt) – Geometria analityczna: prosta prostopadła i pole trójkąta'
prompt: 'Dane są punkty $A = (2, 3)$ oraz $B = (8, 7)$. Wyznacz równanie prostej $k$ przechodzącej przez punkt $A$ i prostopadłej do prostej $AB$. Następnie wyznacz współrzędne punktu $C$ przecięcia prostej $k$ z osią $OX$ oraz oblicz pole trójkąta $ABC$.'
hint: 'Oblicz współczynnik kierunkowy prostej $AB$ ze wzoru $a_{AB} = \frac{y_B - y_A}{x_B - x_A}$. Zauważ też, że skoro prosta $k$ jest prostopadła do $AB$ i przechodzi przez $A$, to trójkąt $ABC$ jest **prostokątny** przy wierzchołku $A$!'
answer: |
  **Rozwiązanie krok po kroku:**

  **Krok 1 – Współczynnik kierunkowy prostej $AB$:**
  $a_{AB} = \frac{y_B - y_A}{x_B - x_A} = \frac{7 - 3}{8 - 2} = \frac{4}{6} = \frac{2}{3}$.

  **Krok 2 – Równanie prostej $k$ prostopadłej do $AB$:**
  Z warunku prostopadłości $a_{AB} \cdot a_k = -1$ otrzymujemy:
  $\frac{2}{3} \cdot a_k = -1 \implies a_k = -\frac{3}{2}$.
  Prosta $k$ ma równanie $y = -\frac{3}{2}x + b$ i przechodzi przez $A = (2, 3)$:
  $3 = -\frac{3}{2} \cdot 2 + b \implies 3 = -3 + b \implies b = 6$.
  Zatem $k\colon y = -\frac{3}{2}x + 6$.

  **Krok 3 – Wyznaczenie punktu $C$ przecięcia z osią $OX$:**
  Każdy punkt osi $OX$ ma drugą współrzędną równą zero ($y = 0$):
  $0 = -\frac{3}{2}x + 6 \implies \frac{3}{2}x = 6 \implies x = 4$.
  Zatem $C = (4, 0)$.

  **Krok 4 – Pole trójkąta prostokątnego $ABC$:**
  Ponieważ punkt $C$ leży na prostej $k$ prostopadłej do $AB$ w punkcie $A$, miara kąta $\lvert \sphericalangle BAC \rvert = 90^\circ$, więc odcinki $AB$ i $AC$ są przyprostokątnymi trójkąta $ABC$. Obliczamy ich długości:
  - $\lvert AB \rvert = \sqrt{(8 - 2)^2 + (7 - 3)^2} = \sqrt{6^2 + 4^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}$
  - $\lvert AC \rvert = \sqrt{(4 - 2)^2 + (0 - 3)^2} = \sqrt{2^2 + (-3)^2} = \sqrt{4 + 9} = \sqrt{13}$.

  Pole trójkąta:
  $P_{\triangle ABC} = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert AC \rvert = \frac{1}{2} \cdot 2\sqrt{13} \cdot \sqrt{13} = 13$.

  **Odpowiedź:** $k\colon y = -\frac{3}{2}x + 6$, punkt $C = (4, 0)$, pole trójkąta $ABC$ wynosi $13$.

  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – wyznaczenie współczynnika kierunkowego $a_{AB} = \frac{2}{3}$,
  - **1 pkt** – wyznaczenie równania prostej prostopadłej $k\colon y = -\frac{3}{2}x + 6$,
  - **1 pkt** – wyznaczenie punktu $C = (4, 0)$ oraz podjęcie poprawnej metody obliczenia pola (np. wyznaczenie długości przyprostokątnych $\lvert AB \rvert = 2\sqrt{13}$ i $\lvert AC \rvert = \sqrt{13}$ albo wyznaczenie składowych wektorów/współrzędnych wierzchołków do wzoru na pole),
  - **1 pkt** – poprawne obliczenie pola $P = 13$ (dowolną poprawną metodą).
```

```reveal
title: 'Zadanie 13 (4 pkt) – Optymalizacja z funkcją kwadratową'
prompt: 'Ogrodnik dysponuje $60\text{ m}$ siatki i zamierza ogrodzić prostokątny warzywnik przylegający jednym bokiem do długiego muru (od strony muru siatka nie jest potrzebna). Dodatkowo chce podzielić warzywnik w środku jedną przegrodą z tej samej siatki, równoległą do boków prostopadłych do muru (na dwie grządki). Oblicz wymiary całego warzywnika tak, aby jego pole powierzchni było **największe możliwe**, i podaj to maksymalne pole.'
hint: 'Narysuj widok z góry: mur u góry, trzy odcinki prostopadłe do muru o długości $x$ każdy (dwa boki zewnętrzne i jedna przegroda) oraz jeden długi bok $y$ równoległy do muru. Zapisz związek $3x + y = 60$ i pamiętaj o dziedzinie $x$!'
answer: |
  **Rozwiązanie krok po kroku:**

  **Krok 1 – Oznaczenia, związek między bokami i dziedzina:**
  Niech $x$ oznacza długość boku prostopadłego do muru (potrzebujemy $3$ takie odcinki: dwa zewnętrzne i jedną przegrodę), a $y$ długość całego boku równoległego do muru.
  Łączna długość siatki wynosi $60\text{ m}$:
  $3x + y = 60 \implies y = 60 - 3x$.

  Długości boków muszą być ściśle dodatnie (przy $x = 0$ lub $y = 0$ nie powstałby prostokątny warzywnik o dodatnim polu):
  $x > 0$ oraz $y = 60 - 3x > 0 \iff 3x < 60 \iff x < 20$.
  Dziedzina funkcji pola: $x \in (0,\, 20)$.

  **Krok 2 – Wzór funkcji pola powierzchni:**
  $P(x) = x \cdot y = x(60 - 3x) = -3x^2 + 60x$.

  **Krok 3 – Wyznaczenie maksimum funkcji kwadratowej:**
  Jest to funkcja kwadratowa o współczynnikach $a = -3$, $b = 60$, $c = 0$. Ponieważ $a = -3 < 0$, parabola ma ramiona skierowane w dół i przyjmuje wartość największą w wierzchołku:
  $p = \frac{-b}{2a} = \frac{-60}{2 \cdot (-3)} = \frac{-60}{-6} = 10$.

  Sprawdzamy przynależność do dziedziny: $10 \in (0,\, 20)$ – warunek spełniony!

  **Krok 4 – Wymiary i maksymalne pole:**
  - $x = 10\text{ m}$
  - $y = 60 - 3 \cdot 10 = 30\text{ m}$
  - $P_{\max} = P(10) = 10 \cdot 30 = 300\text{ m}^2$.
  *(Kontrola długości siatki: $3 \cdot 10 + 30 = 60\text{ m}$ – dokładnie tyle, ile miał ogrodnik.)*

  **Odpowiedź:** Warzywnik powinien mieć wymiary $10\text{ m} \times 30\text{ m}$, a jego największe możliwe pole wynosi $300\text{ m}^2$.

  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – zapisanie równania $3x + y = 60$ (czyli $y = 60 - 3x$) oraz wyznaczenie dziedziny $x \in (0,\, 20)$,
  - **1 pkt** – zapisanie wzoru funkcji pola $P(x) = -3x^2 + 60x$,
  - **1 pkt** – wyznaczenie $p = 10$, wskazanie że $a < 0$ oraz sprawdzenie, że $10 \in (0,\, 20)$,
  - **1 pkt** – obliczenie obu wymiarów ($10\text{ m}$ i $30\text{ m}$) oraz maksymalnego pola $300\text{ m}^2$.
```

```reveal
title: 'Zadanie 14 (6 pkt) – Finał arkusza: stereometria z trygonometrią (A) oraz prawdopodobieństwo klasyczne (B)'
prompt: '**Część A (4 pkt):** Tworząca stożka ma długość $l = 13\text{ cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $\alpha$ takim, że $\cos\alpha = \frac{5}{13}$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego stożka. **Część B (2 pkt):** Ze zbioru liczb $\{1, 2, 3, 4, 5, 6, 7\}$ losujemy kolejno **bez zwracania** dwie liczby i tworzymy z nich liczbę dwucyfrową (pierwsza wylosowana liczba to cyfra dziesiątek, druga – cyfra jedności). Oblicz prawdopodobieństwo zdarzenia $A$ polegającego na tym, że otrzymana liczba jest **podzielna przez $5$ lub większa od $65$**.'
hint: 'W części A wyjmij trójkąt prostokątny z promieniem $r$, wysokością $H$ i tworzącą $l = 13$ ($\cos\alpha = \frac{r}{l}$). W części B pamiętaj o losowaniu **bez zwracania** (odpadają $66$ i $77$) oraz o tym, aby liczby $75$ nie policzyć dwa razy!'
answer: |
  **Część A – Stereometria z trygonometrią (4 pkt):**

  **Krok 1 – Promień podstawy $r$:**
  W trójkącie prostokątnym utworzonym przez wysokość stożka $H$, promień podstawy $r$ i tworzącą $l = 13\text{ cm}$ kąt $\alpha$ leży między promieniem $r$ a tworzącą $l$. Z definicji cosinusa:
  $\cos\alpha = \frac{r}{l} \implies \frac{5}{13} = \frac{r}{13} \implies r = 5\text{ cm}$.

  **Krok 2 – Wysokość stożka $H$:**
  Z twierdzenia Pitagorasa ($r^2 + H^2 = l^2$):
  $5^2 + H^2 = 13^2 \implies 25 + H^2 = 169 \implies H^2 = 144 \implies H = 12\text{ cm}$ (bo $H > 0$).

  **Krok 3 – Objętość $V$ i pole powierzchni całkowitej $P_c$:**
  $V = \frac{1}{3} \pi r^2 H = \frac{1}{3} \pi \cdot 5^2 \cdot 12 = \frac{1}{3} \pi \cdot 25 \cdot 12 = 100\pi\text{ cm}^3$.
  $P_c = P_p + P_b = \pi r^2 + \pi r l = \pi \cdot 25 + \pi \cdot 5 \cdot 13 = 25\pi + 65\pi = 90\pi\text{ cm}^2$.

  ---

  **Część B – Prawdopodobieństwo klasyczne (2 pkt):**

  **Krok 1 – Liczba wszystkich możliwych wyników $\lvert \Omega \rvert$:**
  Losujemy kolejno dwie cyfry **bez zwracania** ze zbioru $7$-elementowego $\{1, 2, 3, 4, 5, 6, 7\}$. Na cyfrę dziesiątek jest $7$ możliwości, a na cyfrę jedności $6$ pozostałych:
  $\lvert \Omega \rvert = 7 \cdot 6 = 42$.

  **Krok 2 – Wypisanie zdarzeń sprzyjających $A$:**
  - Liczby podzielne przez $5$ (muszą kończyć się na $5$, bo $0$ nie ma w zbiorze):
    $\{15,\; 25,\; 35,\; 45,\; 65,\; 75\}$ ($6$ liczb – pamiętaj, że $55$ odpada bez zwracania!).
  - Liczby większe od $65$:
    zaczynające się od $6$: $\{67\}$ ($65$ nie jest większe od $65$, a $66$ odpada bez zwracania);
    zaczynające się od $7$: $\{71,\; 72,\; 73,\; 74,\; 75,\; 76\}$ ($77$ odpada bez zwracania).
  - Łączymy oba zbiory w jeden zbiór $A$, **nie licząc dwa razy liczby $75$**:
    $A = \{15,\; 25,\; 35,\; 45,\; 65,\; 67,\; 71,\; 72,\; 73,\; 74,\; 75,\; 76\}$.
    Zatem $\lvert A \rvert = 12$.

  **Krok 3 – Obliczenie prawdopodobieństwa:**
  $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert} = \frac{12}{42} = \frac{2}{7}$.

  **Odpowiedź:** A) $V = 100\pi\text{ cm}^3$ oraz $P_c = 90\pi\text{ cm}^2$; B) $P(A) = \frac{2}{7}$.

  **Schemat punktowania (0–6 pkt):**
  - **Część A – 1 pkt:** obliczenie promienia $r = 5\text{ cm}$,
  - **Część A – 1 pkt:** obliczenie wysokości $H = 12\text{ cm}$,
  - **Część A – 1 pkt:** obliczenie objętości $V = 100\pi\text{ cm}^3$,
  - **Część A – 1 pkt:** obliczenie pola powierzchni całkowitej $P_c = 90\pi\text{ cm}^2$,
  - **Część B – 1 pkt:** wyznaczenie liczby wszystkich zdarzeń elementarnych $\lvert \Omega \rvert = 42$ oraz poprawne określenie części lub całości zdarzeń sprzyjających (np. wypisanie zbioru $A$ z co najwyżej jednym drobnym przeoczeniem),
  - **Część B – 1 pkt:** bezbłędne wyznaczenie $\lvert A \rvert = 12$ (bez powtórzeń i bez dwukrotnego zliczenia $75$) oraz obliczenie prawdopodobieństwa $P(A) = \frac{12}{42} = \frac{2}{7}$.
```

## Jak przeanalizować swój wynik?

Policz sumę wszystkich zdobytych punktów (maksymalnie $30\text{ pkt}$) i sprawdź (w zaokrągleniu do pełnych procentów), na jakim etapie przygotowań teraz jesteś:

| Wynik punktowy | Procent | Co oznacza ten wynik? | Co zrobić teraz? |
|---|---|---|---|
| $27\text{–}30\text{ pkt}$ | $90\%\text{–}100\%$ | Świetne opanowanie materiału i dokładności rachunkowej | Dbaj o higienę zapisu i tempo pracy – pilnuj wyłącznie drobnych przeoczeń w znakach i dziedzinach |
| $21\text{–}26\text{ pkt}$ | $70\%\text{–}87\%$ | Bardzo solidny wynik egzaminacyjny | Sprawdź dokładnie, w których 1–2 działach uciekły punkty (np. dowód lub optymalizacja) i przerób po 3 podobne zadania |
| $15\text{–}20\text{ pkt}$ | $50\%\text{–}67\%$ | Bezpieczny poziom z dużym zapasem do szybkiego wzrostu | Największy zysk punktowy da powtórka schematów z zadań otwartych (dziedzina, wierzchołek paraboli, prostopadłość, trójkąt w bryle) |
| $9\text{–}14\text{ pkt}$ | $30\%\text{–}47\%$ | Próg zdawalności osiągnięty ($30\% = 9\text{ pkt}$), ale margines bezpieczeństwa jest mały | Wróć uważnie do obu lekcji powtórkowych, skup się na zadaniach pewniakach: logarytmach, nierównościach, ciągach i prostej |
| $0\text{–}8\text{ pkt}$ | $0\%\text{–}27\%$ (poniżej $30\%$) | Sygnał alarmowy przed właściwym egzaminem | Potraktuj ten wynik jak cenny rentgen: zamiast uczyć się wszystkiego naraz, wybierz 4 działy z Części I i opanuj je do perfekcji krok po kroku |

Spójrz na swoje błędy przez lupę – nie zapisuj w głowie „nie umiem matmy”, tylko **konkretnie nazwij przyczynę utraty każdego punktu**:
- **Błąd w zadaniach 1–5, 9, 11, 13** $\to$ wróć do *Powtórki maturalnej cz. 1* (dziedzina, dzielenie przez $x$, parabola, ciągi).
- **Błąd w zadaniach 6–8, 12, 14** $\to$ wróć do *Powtórki maturalnej cz. 2* (II ćwiartka, proste prostopadłe, trójkąty w bryłach, zliczanie i prawdopodobieństwo).
- **Błąd w zadaniu 10** $\to$ wróć do lekcji o pisaniu uzasadnień i dowodów (zapis $2k + 1$, wyłączanie czynników, brak dowodzenia na przykładzie).

```steps
title: Strategia na dzień egzaminu – cztery złote nawyki
steps:
  - icon: 1
    title: 'Traktuj tablice wzorów jak znajomą mapę, nie jak encyklopedię na ostatnią chwilę'
    text: 'Obejrzyj układ tablic już tydzień przed egzaminem: wiesz wtedy w 3 sekundy, na której stronie leżą wzory na logarytmy, funkcję kwadratową, ciągi, proste i bryły. Na maturze nie tracisz czasu na nerwowe kartkowanie.'
  - icon: 2
    title: 'Rozwiązuj arkusz w dwóch przejściach'
    text: 'W pierwszym przejściu zgarnij wszystkie pewne punkty z zadań zamkniętych i prostszych otwartych. Jeśli jakieś zadanie stawia opór przez ponad 3 minuty, zaznacz je kółkiem i idź dalej – wrócisz do niego w drugim przejściu ze spokojną głową.'
  - icon: 3
    title: 'Zawsze zostaw ostatnie 10–15 minut na kontrolę odpowiedzi'
    text: 'Sprawdź przeniesienie odpowiedzi na kartę, znaki minus przy $\cos\alpha$ i $a < 0$, zgodność pierwiastków z dziedziną oraz czy na końcu zadania otwartego odpowiadasz dokładnie na zadane pytanie (np. o **sumę** pierwiastków, a nie o pojedynczy pierwiastek).'
  - icon: 4
    title: 'W zadaniach otwartych nigdy nie zostawiaj pustego pola'
    text: 'Nawet jeśli nie widzisz drogi do samego końca, zapisz dziedzinę, wzór początkowy, rysunek i pierwsze dwa pewne kroki. Schemat punktowania nagradza każdy poprawny etap cząstkowy!'
done: Powodzenia na egzaminie – masz już w ręku wszystkie narzędzia!
```

## Podsumowanie

- **Próbny arkusz to najlepszy trening czasu i nerwów** – uczy nie tylko matematyki, ale także wyłapywania błędów z pośpiechu zanim stracisz przez nie punkty.
- **Tablice wzorów zwalniają pamięć** z wkuwania drugorzędnych wzorów, ale to Ty musisz zadbać o dziedzinę, znaki funkcji w II ćwiartce, poprawne rysunki i sens wyniku.
- **Kolejność rozwiązywania ma znaczenie:** najpierw zbieraj pewne punkty, a trudniejsze zadania (dowód, optymalizację, wieloetapową stereometrię) rozwiązuj ze spokojem w drugim podejściu.
- **Każdy punkt cząstkowy w zadaniu otwartym się liczy:** przejrzysty zapis krok po kroku daje punkty za metodę i pozwala łatwo wychwycić ewentualną pomyłkę rachunkową podczas końcowego sprawdzenia.
