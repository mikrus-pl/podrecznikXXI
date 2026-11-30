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
        feedback: 'Różnica pierwszych dwóch logarytmów daje $2$, a trzeci składnik to $-3$, więc końcowa suma wynosi $-1$.'
      - text: '$21$'
        feedback: 'Przy odejmowaniu logarytmów o tej samej podstawie dzielimy liczby logarytmowane ($\frac{50}{2} = 25$), a nie odejmujemy ich.'
    explanation: |
      Łączymy najpierw logarytmy o podstawie $5$:

      $$
      \log_5 50 - \log_5 2 = \log_5 \frac{50}{2} = \log_5 25 = 2
      $$

      Następnie wyznaczamy trzeci składnik, pamiętając, że $\frac{1}{8} = 2^{-3}$:

      $$
      \log_2 \frac{1}{8} = -3
      $$

      Na koniec dodajemy oba wyniki:

      $$
      2 + (-3) = -1
      $$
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
    explanation: |
      Nierówność $\lvert x - 3 \rvert \le 5$ zapisujemy jako podwójną nierówność:

      $$
      -5 \le x - 3 \le 5
      $$

      Dodajemy $3$ do wszystkich trzech części:

      $$
      -2 \le x \le 8
      $$

      Zbiorem rozwiązań jest więc przedział domknięty $\langle -2,\, 8 \rangle$.
  - question: 'Zadanie 3 (1 pkt). Suma wszystkich rozwiązań równania $x(x^2 - 9)(x + 5) = 0$ jest równa:'
    options:
      - text: '$5$'
        feedback: 'Z czynnika $x + 5 = 0$ wynika $x = -5$, a nie $+5$.'
      - text: '$-2$'
        feedback: 'Czynnik $x^2 - 9 = 0$ daje dwa pierwiastki ($3$ i $-3$), których suma to $0$, więc cała suma wynosi $-5$.'
      - text: '$4$'
        feedback: 'Iloczyn równa się zeru dla liczb $0$, $-3$, $3$ oraz $-5$, a ich suma to $-5$.'
      - text: '$-5$'
        correct: true
    explanation: |
      Rozkładamy różnicę kwadratów $x^2 - 9$ na czynniki liniowe:

      $$
      x(x - 3)(x + 3)(x + 5) = 0
      $$

      Przyrównujemy każdy czynnik do zera i otrzymujemy cztery rozwiązania: $0$, $3$, $-3$ oraz $-5$. Ich suma wynosi:

      $$
      0 + 3 + (-3) + (-5) = -5
      $$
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
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na sumę: średnia $\frac{1 + 28}{2}$ pomnożona przez $10$ daje $145$.'
      - text: '$150$'
        feedback: 'Przy różnicy $r = 3$ mamy $a_1 = 1$ oraz $a_{10} = 28$, więc suma dziesięciu wyrazów wynosi $145$.'
      - text: '$145$'
        correct: true
      - text: '$135$'
        feedback: 'Różnica ciągu wynosi $r = 3$, stąd $a_1 = 1$ oraz $a_{10} = 28$, a ich suma w dziesięciu wyrazach to $145$.'
    explanation: |
      Wyznaczamy różnicę $r$ z odległości między wyrazem siódmym a trzecim:

      $$
      a_7 - a_3 = 4r
      $$

      $$
      19 - 7 = 4r
      $$

      $$
      r = 3
      $$

      Obliczamy pierwszy i dziesiąty wyraz ciągu:

      $$
      a_1 = 7 - 2 \cdot 3 = 1
      $$

      $$
      a_{10} = 1 + 9 \cdot 3 = 28
      $$

      Wstawiamy oba wyrazy do wzoru na sumę początkowych wyrazów:

      $$
      S_{10} = \frac{1 + 28}{2} \cdot 10 = 145
      $$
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
    explanation: |
      Z definicji tangensa wyrażamy sinus przez cosinus:

      $$
      \sin\alpha = -\frac{3}{4}\cos\alpha
      $$

      Wstawiamy tę zależność do jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$:

      $$
      \frac{9}{16}\cos^2\alpha + \cos^2\alpha = 1
      $$

      $$
      \frac{25}{16}\cos^2\alpha = 1
      $$

      $$
      \cos^2\alpha = \frac{16}{25}
      $$

      Ponieważ kąt $\alpha$ leży w II ćwiartce, jego cosinus jest ujemny, więc $\cos\alpha = -\frac{4}{5}$.
  - question: 'Zadanie 7 (1 pkt). Proste o równaniach $y = (2m - 1)x + 3$ oraz $y = -\frac{1}{5}x + 8$ są prostopadłe. Stąd wynika, że liczba $m$ jest równa:'
    options:
      - text: '$-2$'
        feedback: 'Sprawdź znaki w warunku prostopadłości: iloczyn z $-\frac{1}{5}$ daje $-1$ wtedy, gdy $2m - 1 = 5$, a nie $-5$.'
      - text: '$\frac{2}{5}$'
        feedback: 'Zrównanie współczynników $2m - 1 = -\frac{1}{5}$ daje proste **równoległe**, a nie prostopadłe.'
      - text: '$5$'
        feedback: 'Liczba $5$ to cały współczynnik kierunkowy $(2m - 1)$. Musisz jeszcze rozwiązać równanie $2m - 1 = 5$, co daje $m = 3$.'
      - text: '$3$'
        correct: true
    explanation: |
      Korzystamy z warunku prostopadłości prostych $a_1 \cdot a_2 = -1$:

      $$
      (2m - 1) \cdot \left(-\frac{1}{5}\right) = -1
      $$

      Mnożymy obie strony przez $-5$:

      $$
      2m - 1 = 5
      $$

      Dodajemy $1$ i dzielimy obie strony przez $2$:

      $$
      2m = 6
      $$

      $$
      m = 3
      $$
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
prompt: |
  Rozwiąż równanie:

  $$
  \frac{2x}{x - 3} + \frac{6}{x + 3} = \frac{36}{x^2 - 9}
  $$
hint: 'Zacznij od wyznaczenia dziedziny. Zauważ, że $x^2 - 9 = (x - 3)(x + 3)$ to wspólny mianownik dla wszystkich ułamków w równaniu.'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    text: 'W równaniu wymiernym żaden mianownik nie może przyjąć wartości zero. Sprawdzamy więc, dla jakich liczb mianowniki są niezerowe:'
    eq: x - 3 \neq 0 \quad \text{oraz} \quad x + 3 \neq 0
    op: 'Wyznaczamy wartości wykluczone z dziedziny'
    why: 'Z warunku $x - 3 \neq 0$ otrzymujemy $x \neq 3$, a z warunku $x + 3 \neq 0$ dostajemy $x \neq -3$. Trzeci mianownik rozkłada się ze wzoru skróconego mnożenia jako $x^2 - 9 = (x - 3)(x + 3)$, więc zeruje się dokładnie dla tych samych dwóch liczb.'
  - eq: D = \mathbb{R} \setminus \{-3,\, 3\}
    op: 'Mnożymy obie strony równania przez $(x - 3)(x + 3)$'
    why: 'Wyrażenie $(x - 3)(x + 3) = x^2 - 9$ jest wspólnym mianownikiem wszystkich trzech ułamków. Ponieważ w dziedzinie $D$ ma ono wartość różną od zera, pomnożenie obu stron usuwa wszystkie ułamki w jednym kroku bez wprowadzania nielegalnego mnożenia przez zero.'
  - label: 'Krok 2 – Usunięcie mianowników'
    eq: 2x(x + 3) + 6(x - 3) = 36
    note: 'W pierwszym ułamku skrócił się czynnik $(x - 3)$, w drugim czynnik $(x + 3)$, a po prawej stronie cały mianownik $(x - 3)(x + 3)$.'
    op: 'Wymnażamy nawiasy po lewej stronie'
    why: 'Aby połączyć składniki zawierające $x^2$, $x$ oraz liczby stałe, musimy opuścić nawiasy: $2x(x + 3) = 2x^2 + 6x$ oraz $6(x - 3) = 6x - 18$.'
  - eq: 2x^2 + 6x + 6x - 18 = 36
    op: 'Redukujemy wyrazy podobne i przenosimy $36$ na lewą stronę'
    why: 'Dodajemy $6x + 6x = 12x$ oraz odejmujemy $36$ od obu stron ($-18 - 36 = -54$). Zbieramy wszystko po lewej stronie, aby otrzymać równanie kwadratowe w postaci ogólnej $ax^2 + bx + c = 0$.'
  - eq: 2x^2 + 12x - 54 = 0
    op: 'Dzielimy obie strony równania przez $2$'
    why: 'Wszystkie trzy współczynniki ($2$, $12$ i $-54$) są parzyste. Podzielenie przez niezerową liczbę $2$ nie zmienia rozwiązań równania, a wyraźnie upraszcza liczby przed liczeniem wyróżnika $\Delta$.'
  - eq: x^2 + 6x - 27 = 0
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Współczynniki równania wynoszą $a = 1$, $b = 6$ oraz $c = -27$. Wyróżnik pozwala sprawdzić, ile pierwiastków ma równanie kwadratowe, i wyznaczyć je z gotowego wzoru.'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: \Delta = 6^2 - 4 \cdot 1 \cdot (-27)
    op: 'Wykonujemy potęgowanie i mnożenie z uwzględnieniem znaków'
    why: 'Mamy $6^2 = 36$ oraz $-4 \cdot (-27) = +108$ (iloczyn dwóch liczb ujemnych jest dodatni).'
  - eq: \Delta = 36 + 108 = 144
    note: 'Ponieważ $\Delta > 0$, obliczamy pierwiastek: $\sqrt{\Delta} = \sqrt{144} = 12$.'
    op: 'Wyznaczamy oba pierwiastki ze wzorów $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$'
    why: 'Podstawiamy $b = 6$, $a = 1$ oraz $\sqrt{\Delta} = 12$, aby uzyskać dwie kandydatki na rozwiązania.'
  - eq: x_1 = \frac{-6 - 12}{2} = -9
    op: 'Obliczamy drugi pierwiastek ze znakiem plus'
    why: 'Sprawdzamy drugą wartość z tego samego wzoru na pierwiastki równania kwadratowego.'
  - eq: x_2 = \frac{-6 + 12}{2} = 3
    op: 'Porównujemy obie otrzymane liczby z dziedziną $D$'
    why: 'Każde rozwiązanie równania wymiernego musi należeć do dziedziny wyznaczonej w Kroku 1. Jeśli pierwiastek zeruje którykolwiek mianownik, musimy go odrzucić.'
  - label: 'Krok 4 – Weryfikacja z dziedziną'
    text: |
      - Liczba $x_2 = 3$ **nie należy do dziedziny** $D = \mathbb{R} \setminus \{-3,\, 3\}$, ponieważ zeruje mianowniki $x - 3$ oraz $x^2 - 9$ – dlatego ją odrzucamy.
      - Liczba $x_1 = -9$ **należy do dziedziny** $D$. Możemy ją dodatkowo sprawdzić podstawieniem do równania wyjściowego:
    eq: L = \frac{2 \cdot (-9)}{-9 - 3} + \frac{6}{-9 + 3} = \frac{-18}{-12} + \frac{6}{-6} = \frac{3}{2} - 1 = \frac{1}{2}
    op: 'Porównujemy lewą stronę $L$ z prawą stroną $P$'
    why: 'Podstawienie do obu stron daje natychmiastową pewność, że w rachunkach nie pojawił się błąd znaku.'
  - eq: P = \frac{36}{(-9)^2 - 9} = \frac{36}{72} = \frac{1}{2}
result: 'Ponieważ $L = P$ oraz $-9 \in D$, jedynym rozwiązaniem równania jest $x = -9$.'
answer: |
  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – wyznaczenie dziedziny $D = \mathbb{R} \setminus \{-3, 3\}$,
  - **1 pkt** – poprawne pomnożenie przez $(x - 3)(x + 3)$ i doprowadzenie do równania $x^2 + 6x - 27 = 0$ (lub równoważnego),
  - **1 pkt** – obliczenie pierwiastków, wyraźne odrzucenie $x = 3$ i podanie ostatecznej odpowiedzi $x = -9$.
```

```reveal
title: 'Zadanie 10 (2 pkt) – Dowód podzielności'
prompt: 'Wykaż, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
hint: 'Zapisz dowolną liczbę nieparzystą $n$ w postaci algebraicznej $n = 2k + 1$ (gdzie $k \in \mathbb{Z}$), wstaw ją do wyrażenia $n^2 - 1$ i wyłącz wspólny czynnik przed nawias.'
steps:
  - label: 'Krok 1 – Ogólny zapis liczby nieparzystej'
    text: 'Nie wolno sprawdzać pojedynczych przykładów ($n = 3$, $n = 5$), bo dowód musi objąć nieskończenie wiele liczb. Każdą liczbę całkowitą nieparzystą zapisujemy więc ogólnie za pomocą parametru $k \in \mathbb{Z}$:'
    eq: n = 2k + 1
    op: 'Podstawiamy $n = 2k + 1$ do badanego wyrażenia $n^2 - 1$'
    why: 'Zastępując symbol $n$ jawnym wzorem liczby nieparzystej, możemy przekształcić całe wyrażenie algebraicznie i wydobyć z niego czynnik $8$.'
  - label: 'Krok 2 – Przekształcenie algebraiczne'
    eq: n^2 - 1 = (2k + 1)^2 - 1
    op: 'Podnosimy dwumian $(2k + 1)$ do kwadratu ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Rozwinięcie kwadratu ujawnia składnik $+1$, który natychmiast zniesie się z końcowym $-1$.'
  - eq: n^2 - 1 = 4k^2 + 4k + 1 - 1
    op: 'Redukujemy $+1 - 1 = 0$'
    why: 'Po uproszczeniu zostają wyłącznie wyrazy podzielne przez $4$.'
  - eq: n^2 - 1 = 4k^2 + 4k
    op: 'Wyłączamy wspólny czynnik $4k$ przed nawias'
    why: 'Rozkład na iloczyn jest kluczowy w dowodach podzielności, ponieważ pozwala badać dzielniki każdego czynnika osobno.'
  - eq: n^2 - 1 = 4k(k + 1)
    op: 'Analizujemy parzystość iloczynu dwóch kolejnych liczb całkowitych $k$ oraz $k + 1$'
    why: 'Mamy już czynnik $4$. Aby uzyskać podzielność przez $8 = 4 \cdot 2$, wystarczy uzasadnić, że iloczyn $k(k + 1)$ jest zawsze parzysty.'
  - label: 'Krok 3 – Uzasadnienie czynnika $2$ i zakończenie dowodu'
    text: 'Liczby $k$ oraz $k + 1$ to dwie kolejne liczby całkowite, więc dokładnie jedna z nich jest parzysta. Ich iloczyn jest zatem parzysty i można go zapisać jako $k(k + 1) = 2m$ dla pewnej liczby całkowitej $m \in \mathbb{Z}$:'
    eq: n^2 - 1 = 4 \cdot 2m = 8m
result: 'Ponieważ $m \in \mathbb{Z}$, wyrażenie $8m$ jest wielokrotnością $8$. Liczba $n^2 - 1$ jest więc podzielna przez $8$ dla każdej liczby całkowitej nieparzystej $n$, co kończy dowód.'
answer: |
  *(Uwaga: podstawienie kilku przykładów, np. $n = 3$ lub $n = 5$, NIE jest dowodem i daje $0$ punktów!)*

  **Schemat punktowania (0–2 pkt):**
  - **1 pkt** – zapisanie $n = 2k + 1$ ($k \in \mathbb{Z}$) i przekształcenie $n^2 - 1$ do postaci $4k(k + 1)$ (lub równoważnej $(n - 1)(n + 1) = 2k(2k + 2) = 4k(k + 1)$),
  - **1 pkt** – pełne uzasadnienie, że iloczyn $k(k + 1)$ dwóch kolejnych liczb całkowitych jest podzielny przez $2$, więc całe wyrażenie jest podzielne przez $4 \cdot 2 = 8$.
```

```reveal
title: 'Zadanie 11 (3 pkt) – Ciąg geometryczny z parametrem'
prompt: 'Liczby $(x + 1,\; 2x - 1,\; 3x + 1)$ w podanej kolejności są trzema początkowymi wyrazami **rosnącego** ciągu geometrycznego. Wyznacz wartość $x$, trzy początkowe wyrazy tego ciągu oraz jego iloraz $q$.'
hint: 'Zastosuj zależność między trzema kolejnymi wyrazami ciągu geometrycznego ($a_2^2 = a_1 \cdot a_3$). Otrzymasz dwie wartości $x$ – nie dziel równania przez $x$ i sprawdź, dla której z nich ciąg jest naprawdę rosnący!'
steps:
  - label: 'Krok 1 – Ułożenie równania z własności ciągu geometrycznego'
    text: 'Dla trzech kolejnych wyrazów ciągu geometrycznego $(a_1, a_2, a_3)$ kwadrat wyrazu środkowego równa się iloczynowi skrajnych: $a_2^2 = a_1 \cdot a_3$. Podstawiamy dane wyrażenia:'
    eq: (2x - 1)^2 = (x + 1)(3x + 1)
    op: 'Podnosimy lewą stronę do kwadratu i wymnażamy nawiasy po prawej'
    why: 'Z lewej strony stosujemy wzór $(a - b)^2 = a^2 - 2ab + b^2$, a po prawej mnożymy każdy składnik pierwszego nawiasu przez każdy składnik drugiego.'
  - eq: 4x^2 - 4x + 1 = 3x^2 + x + 3x + 1
    op: 'Redukujemy wyrazy podobne po prawej stronie'
    why: 'Łączymy $x + 3x = 4x$, aby porównać obie strony równania.'
  - eq: 4x^2 - 4x + 1 = 3x^2 + 4x + 1
    op: 'Przenosimy wszystkie wyrazy na lewą stronę równania'
    why: 'Odejmujemy $3x^2 + 4x + 1$ od obu stron. Wyrazy $+1$ po obu stronach znoszą się, a po prawej zostaje zero.'
  - label: 'Krok 2 – Rozwiązanie bez dzielenia przez $x$'
    eq: x^2 - 8x = 0
    op: 'Wyłączamy $x$ przed nawias (nie dzielimy przez $x$!)'
    why: 'Dzielenie równania przez niewiadomą $x$ bez zbadania przypadku $x = 0$ grozi utratą rozwiązania. Rozkład na iloczyn zachowuje wszystkie pierwiastki.'
  - eq: x(x - 8) = 0
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn dwóch liczb jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników wynosi zero.'
  - eq: x = 0 \quad \text{lub} \quad x = 8
    op: 'Sprawdzamy warunek z treści zadania: ciąg musi być rosnący'
    why: 'Oba rozwiązania spełniają równość $a_2^2 = a_1 \cdot a_3$, ale treść wymaga dodatkowo, aby ciąg był ściśle rosnący.'
  - label: 'Krok 3 – Weryfikacja obu kandydatów i obliczenie ilorazu $q$'
    text: |
      - Dla $x = 0$ wyrazy wynoszą $(1,\; -1,\; 1)$, a iloraz $q = -1$. Ciąg jest naprzemienny (nie jest rosnący), więc **odrzucamy $x = 0$**.
      - Dla $x = 8$ wyrazy wynoszą $(8 + 1,\; 16 - 1,\; 24 + 1) = (9,\; 15,\; 25)$. Obliczamy iloraz $q$:
    eq: q = \frac{a_2}{a_1} = \frac{15}{9} = \frac{5}{3}
    note: 'Kontrola trzeciego wyrazu: $15 \cdot \frac{5}{3} = 25$. Ponieważ $a_1 = 9 > 0$ oraz $q = \frac{5}{3} > 1$, ciąg jest rosnący.'
result: 'Szukana wartość to $x = 8$, trzy początkowe wyrazy ciągu to $(9,\; 15,\; 25)$, a iloraz wynosi $q = \frac{5}{3}$.'
answer: |
  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – zapisanie równania $(2x - 1)^2 = (x + 1)(3x + 1)$ i sprowadzenie go do postaci $x^2 - 8x = 0$,
  - **1 pkt** – wyznaczenie obu rozwiązań $x = 0$ i $x = 8$ oraz uzasadnione odrzucenie $x = 0$ (ciąg nie jest rosnący),
  - **1 pkt** – wyznaczenie wyrazów $(9,\; 15,\; 25)$ i obliczenie ilorazu $q = \frac{5}{3}$.
```

```reveal
title: 'Zadanie 12 (4 pkt) – Geometria analityczna: prosta prostopadła i pole trójkąta'
prompt: 'Dane są punkty $A = (2, 3)$ oraz $B = (8, 7)$. Wyznacz równanie prostej $k$ przechodzącej przez punkt $A$ i prostopadłej do prostej $AB$. Następnie wyznacz współrzędne punktu $C$ przecięcia prostej $k$ z osią $OX$ oraz oblicz pole trójkąta $ABC$.'
hint: 'Oblicz współczynnik kierunkowy prostej $AB$ ze wzoru $a_{AB} = \frac{y_B - y_A}{x_B - x_A}$. Zauważ też, że skoro prosta $k$ jest prostopadła do $AB$ i przechodzi przez $A$, to trójkąt $ABC$ jest **prostokątny** przy wierzchołku $A$!'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy prostej $AB$'
    eq: a_{AB} = \frac{y_B - y_A}{x_B - x_A} = \frac{7 - 3}{8 - 2} = \frac{4}{6} = \frac{2}{3}
    op: 'Wyznaczamy współczynnik kierunkowy $a_k$ z warunku prostopadłości'
    why: 'Dwie proste nierównoległe do osi układu są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi $-1$.'
  - label: 'Krok 2 – Równanie prostej $k$ prostopadłej do $AB$'
    eq: \frac{2}{3} \cdot a_k = -1
    op: 'Mnożymy obie strony przez odwrotność $\frac{3}{2}$'
    why: 'Izolujemy nieznany współczynnik $a_k$ po lewej stronie równania.'
  - eq: a_k = -\frac{3}{2}
    op: 'Podstawiamy punkt $A = (2, 3)$ do równania kierunkowego $y = -\frac{3}{2}x + b$'
    why: 'Prosta $k$ ma przechodzić przez punkt $A$, więc jego współrzędne muszą spełniać jej równanie. Dzięki temu wyznaczymy wyraz wolny $b$.'
  - eq: 3 = -\frac{3}{2} \cdot 2 + b
    op: 'Skracamy dwójkę i dodajemy $3$ do obu stron'
    why: 'Po prawej stronie dostajemy $-3 + b$, więc dodanie $3$ od razu daje wartość $b$.'
  - eq: b = 6
    note: 'Równanie szukanej prostej to $k\colon y = -\frac{3}{2}x + 6$.'
    op: 'Wstawiamy $y = 0$, aby znaleźć punkt przecięcia $C$ z osią $OX$'
    why: 'Każdy punkt leżący na osi poziomej $OX$ ma drugą współrzędną równą zero.'
  - label: 'Krok 3 – Wyznaczenie punktu $C$'
    eq: 0 = -\frac{3}{2}x + 6
    op: 'Przenosimy $-\frac{3}{2}x$ na lewą stronę i mnożymy przez $\frac{2}{3}$'
    why: 'Otrzymujemy $\frac{3}{2}x = 6$, a po pomnożeniu przez $\frac{2}{3}$ wyznaczamy odciętą punktu $C$.'
  - eq: x = 4
    note: 'Współrzędne punktu przecięcia wynoszą $C = (4, 0)$.'
    op: 'Obliczamy długości przyprostokątnych $AB$ oraz $AC$'
    why: 'Ponieważ punkt $C$ leży na prostej $k$ prostopadłej do $AB$ w punkcie $A$, kąt $\sphericalangle BAC$ jest prosty. Pole trójkąta prostokątnego policzymy najprościej jako połowę iloczynu przyprostokątnych.'
  - label: 'Krok 4 – Długości boków i pole trójkąta $ABC$'
    eq: \lvert AB \rvert = \sqrt{(8 - 2)^2 + (7 - 3)^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}
    op: 'Tym samym wzorem na odległość liczymy długość odcinka $AC$'
    why: 'Podstawiamy współrzędne punktów $A = (2, 3)$ oraz $C = (4, 0)$.'
  - eq: \lvert AC \rvert = \sqrt{(4 - 2)^2 + (0 - 3)^2} = \sqrt{4 + 9} = \sqrt{13}
    op: 'Obliczamy pole trójkąta prostokątnego ze wzoru $P = \frac{1}{2} \lvert AB \rvert \cdot \lvert AC \rvert$'
    why: 'Iloczyn $\sqrt{13} \cdot \sqrt{13} = 13$ usuwa pierwiastki i daje dokładną liczbę całkowitą.'
  - eq: P_{\triangle ABC} = \frac{1}{2} \cdot 2\sqrt{13} \cdot \sqrt{13} = 13
result: 'Prosta $k$ ma równanie $y = -\frac{3}{2}x + 6$, punkt przecięcia z osią $OX$ to $C = (4, 0)$, a pole trójkąta $ABC$ wynosi $13$.'
answer: |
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
steps:
  - label: 'Krok 1 – Związek między wymiarami i dziedzina'
    text: 'Niech $x$ oznacza długość każdego z trzech odcinków prostopadłych do muru (dwa boki i jedna przegroda), a $y$ długość boku równoległego do muru. Suma długości całej siatki wynosi $60\text{ m}$:'
    eq: 3x + y = 60
    op: 'Wyznaczamy $y$ w zależności od $x$'
    why: 'Aby zapisać pole prostokąta jako funkcję **jednej** zmiennej $x$, musimy wyeliminować drugą zmienną $y$.'
  - eq: y = 60 - 3x
    op: 'Wyznaczamy dziedzinę: oba wymiary muszą być ściśle dodatnie'
    why: 'Długość boku nie może być zerowa ani ujemna, więc narzucamy jednocześnie warunki $x > 0$ oraz $y > 0$.'
  - eq: 60 - 3x > 0
    op: 'Rozwiązujemy nierówność liniową względem $x$'
    why: 'Przenosimy $3x$ na prawą stronę ($60 > 3x$) i dzielimy obie strony przez $3$, otrzymując górne ograniczenie na $x$.'
  - eq: x \in (0,\, 20)
    op: 'Zapisujemy pole prostokąta $P = x \cdot y$ jako funkcję zmiennej $x$'
    why: 'Podstawiamy $y = 60 - 3x$, aby otrzymać jawną funkcję kwadratową pola.'
  - label: 'Krok 2 – Funkcja pola i jej maksimum'
    eq: P(x) = x(60 - 3x) = -3x^2 + 60x
    note: 'Współczynniki funkcji kwadratowej wynoszą $a = -3$, $b = 60$, $c = 0$. Ponieważ $a < 0$, parabola ma ramiona skierowane w dół i osiąga największą wartość w wierzchołku.'
    op: 'Obliczamy pierwszą współrzędną wierzchołka $p = \frac{-b}{2a}$'
    why: 'Dla paraboli zwróconej ramionami w dół wierzchołek wskazuje dokładnie ten wymiar $x$, dla którego pole jest maksymalne.'
  - eq: p = \frac{-60}{2 \cdot (-3)} = \frac{-60}{-6} = 10
    note: 'Sprawdzamy dziedzinę: $10 \in (0,\, 20)$, więc znaleziony wymiar jest całkowicie poprawny.'
    op: 'Wyznaczamy drugi bok $y$ oraz maksymalne pole $P_{\max}$'
    why: 'Podstawiamy $x = 10$ do zależności $y = 60 - 3x$ i obliczamy iloczyn $x \cdot y$.'
  - label: 'Krok 3 – Wymiary i największe pole'
    eq: y = 60 - 3 \cdot 10 = 30\text{ m}
    op: 'Obliczamy pole prostokąta o bokach $10\text{ m}$ i $30\text{ m}$'
    why: 'Kontrola zużytej siatki: $3 \cdot 10 + 30 = 60\text{ m}$ – zgadza się idealnie.'
  - eq: P_{\max} = 10 \cdot 30 = 300\text{ m}^2
result: 'Warzywnik powinien mieć wymiary $10\text{ m} \times 30\text{ m}$, a jego największe możliwe pole wynosi $300\text{ m}^2$.'
answer: |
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
steps:
  - label: 'Część A – Krok 1: Promień podstawy $r$'
    text: 'W trójkącie prostokątnym utworzonym przez wysokość stożka $H$, promień podstawy $r$ i tworzącą $l = 13\text{ cm}$ kąt $\alpha$ leży między promieniem a tworzącą. Z definicji cosinusa:'
    eq: \cos\alpha = \frac{r}{l}
    op: 'Podstawiamy dane $\cos\alpha = \frac{5}{13}$ oraz $l = 13\text{ cm}$'
    why: 'Oba ułamki mają ten sam mianownik $13$, więc od razu odczytujemy promień $r$.'
  - eq: \frac{5}{13} = \frac{r}{13}
    op: 'Mnożymy obie strony przez $13$'
    why: 'Otrzymujemy dokładną długość promienia podstawy stożka.'
  - eq: r = 5\text{ cm}
    op: 'Wyznaczamy wysokość stożka $H$ z twierdzenia Pitagorasa'
    why: 'Znamy już przyprostokątną $r = 5\text{ cm}$ oraz przeciwprostokątną $l = 13\text{ cm}$, więc brakującą wysokość $H$ obliczymy z równości $r^2 + H^2 = l^2$.'
  - label: 'Część A – Krok 2: Wysokość stożka $H$'
    eq: 5^2 + H^2 = 13^2
    op: 'Podnosimy liczby do kwadratu i odejmujemy $25$ od obu stron'
    why: 'Mamy $25 + H^2 = 169$, więc $H^2 = 169 - 25 = 144$.'
  - eq: H^2 = 144
    op: 'Wyciągamy pierwiastek dodatni (wysokość jest długością)'
    why: 'Ponieważ $H > 0$, odrzucamy wartość ujemną i otrzymujemy $H = 12\text{ cm}$.'
  - eq: H = 12\text{ cm}
    op: 'Wstawiamy $r = 5\text{ cm}$ i $H = 12\text{ cm}$ do wzoru na objętość stożka'
    why: 'Mamy już wszystkie potrzebne wymiary, aby policzyć objętość $V = \frac{1}{3}\pi r^2 H$.'
  - label: 'Część A – Krok 3: Objętość $V$ i pole całkowite $P_c$'
    eq: V = \frac{1}{3} \pi \cdot 5^2 \cdot 12 = 100\pi\text{ cm}^3
    op: 'Obliczamy pole powierzchni całkowitej $P_c = \pi r^2 + \pi r l$'
    why: 'Pole całkowite stożka to suma pola koła w podstawie ($\pi r^2$) oraz pola powierzchni bocznej ($\pi r l$).'
  - eq: P_c = \pi \cdot 5^2 + \pi \cdot 5 \cdot 13 = 25\pi + 65\pi = 90\pi\text{ cm}^2
    op: 'Przechodzimy do części B: wyznaczamy moc przestrzeni $\Omega$'
    why: 'Najpierw zliczamy wszystkie możliwe liczby dwucyfrowe bez powtórzeń, żeby znać mianownik prawdopodobieństwa.'
  - label: 'Część B – Krok 1: Liczba wszystkich wyników $\lvert \Omega \rvert$'
    text: 'Losujemy kolejno dwie cyfry **bez zwracania** ze zbioru $7$-elementowego $\{1, 2, 3, 4, 5, 6, 7\}$. Na cyfrę dziesiątek mamy $7$ możliwości, a na cyfrę jedności zostaje $6$:'
    eq: \lvert \Omega \rvert = 7 \cdot 6 = 42
    op: 'Wypisujemy wszystkie liczby sprzyjające zdarzeniu $A$ bez powtórzeń'
    why: 'Słowo **lub** oznacza sumę dwóch warunków: podzielne przez $5$ (kończące się na $5$, bez $55$) albo większe od $65$ (bez $66$ i $77$). Liczbę $75$, która spełnia oba warunki naraz, wpisujemy do zbioru tylko raz.'
  - label: 'Część B – Krok 2: Zbiór sprzyjający $A$ i prawdopodobieństwo'
    text: |
      - Podzielne przez $5$: $\{15,\; 25,\; 35,\; 45,\; 65,\; 75\}$ ($6$ liczb).
      - Większe od $65$: $\{67,\; 71,\; 72,\; 73,\; 74,\; 75,\; 76\}$ ($7$ liczb).
      - Suma obu zbiorów (z jednokrotnym ujęciem liczby $75$):
    eq: A = \{15,\; 25,\; 35,\; 45,\; 65,\; 67,\; 71,\; 72,\; 73,\; 74,\; 75,\; 76\}
    note: 'Moc zbioru sprzyjającego wynosi $\lvert A \rvert = 12$.'
    op: 'Dzielimy liczbę wyników sprzyjających przez moc $\Omega$ i skracamy ułamek przez $6$'
    why: 'Wszystkie pary losowane są z jednakowym prawdopodobieństwem, więc stosujemy definicję klasyczną $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$.'
  - eq: P(A) = \frac{12}{42} = \frac{2}{7}
result: 'Część A: $V = 100\pi\text{ cm}^3$ oraz $P_c = 90\pi\text{ cm}^2$. Część B: $P(A) = \frac{2}{7}$.'
answer: |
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
