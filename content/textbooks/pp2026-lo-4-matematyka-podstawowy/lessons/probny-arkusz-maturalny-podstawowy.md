---
title: "Próbny arkusz maturalny z matematyki (poziom podstawowy) z pełnymi omówieniami"
requirements: ["I.2", "I.7", "I.9", "III.1", "III.5", "V.10", "V.11", "VI.5", "VI.6", "VII.1", "VII.2", "IX.2", "X.4", "X.5", "XI.2", "XII.1"]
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

Próbny arkusz w warunkach zbliżonych do egzaminacyjnych daje dwie bezcenne rzeczy: oswaja presję czasu i pokazuje jak na rentgenie, które działy masz już opanowane, a gdzie warto jeszcze poćwiczyć. Przed Tobą kompaktowy próbny arkusz maturalny z matematyki na poziomie podstawowym, zaprojektowany na **90 minut** samodzielnej pracy.

Arkusz zawiera **14 zadań** za łącznie **30 punktów**: **8 zadań zamkniętych** (z wyborem jednej poprawnej odpowiedzi) oraz **6 zadań otwartych**. W zadaniach otwartych zapisujesz pełny tok rozumowania, a punkty przyznawane są za kolejne etapy według jawnego **schematu punktowania**. Traktuj tę próbę spokojnie – każdy wyłapany dzisiaj błąd to punkt uratowany na prawdziwej maturze.

```recap
title: Zanim zaczniesz – szybki dostęp do powtórek
prompt: Jeśli po rozwiązaniu arkusza zechcesz wrócić do któregoś z filarów matury podstawowej, poniższe zakładki zaprowadzą Cię prosto do odpowiednich lekcji.
tabs:
  - label: Powtórka cz. 1 (algebra, funkcje, ciągi)
    text: 'Logarytmy, dziedzina równań wymiernych, przesunięcia paraboli, nierówności kwadratowe, ciągi i procent składany.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/powtorka-maturalna-algebra-funkcje-ciagi
  - label: Powtórka cz. 2 (geometria i szanse)
    text: 'Trygonometria kąta rozwartego, proste prostopadłe, trójkąty w bryłach, prawa skali $k, k^2, k^3$ oraz zdarzenie przeciwne.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/powtorka-maturalna-geometria-i-prawdopodobienstwo
  - label: Jak pisać uzasadnienia i dowody
    text: 'Dowody nierówności metodą $L - P$, dowody podzielności przez zapis $2k + 1$ i rozkład na czynniki oraz dowody geometryczne.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
```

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
idea: 'Ułamek ma sens tylko wtedy, gdy jego mianownik nie jest zerem – dlatego najpierw dziedzina. Wszystkie mianowniki są czynnikami $x^2 - 9 = (x - 3)(x + 3)$ (różnica kwadratów), więc mnożąc obie strony przez to wyrażenie, usuwamy ułamki naraz. Dostajemy równanie kwadratowe, a jego pierwiastki konfrontujemy z dziedziną.'
steps:
  - label: 'Dziedzina'
    text: 'Żaden mianownik nie może być zerem. Trzeci mianownik to $x^2 - 9 = (x - 3)(x + 3)$, więc zeruje się dla tych samych liczb co dwa pierwsze:'
    eq: 'x - 3 \neq 0 \quad \text{oraz} \quad x + 3 \neq 0'
    op: 'Wykluczamy $x = 3$ i $x = -3$'
  - eq: 'D = \mathbb{R} \setminus \{-3,\, 3\}'
    op: 'Mnożymy obie strony równania przez $(x - 3)(x + 3)$'
    why: 'To wspólny mianownik wszystkich trzech ułamków. W dziedzinie jest różny od zera, a mnożenie obu stron przez liczbę różną od zera nie zmienia rozwiązań – nie wprowadzamy „nielegalnego” mnożenia przez zero.'
  - label: 'Równanie bez ułamków'
    eq: '2x(x + 3) + 6(x - 3) = 36'
    note: 'W pierwszym ułamku skrócił się czynnik $(x - 3)$, w drugim czynnik $(x + 3)$, a po prawej stronie cały mianownik $(x - 3)(x + 3)$.'
    op: 'Wymnażamy nawiasy po lewej stronie'
    why: 'Rozdzielność mnożenia względem dodawania: $2x(x + 3) = 2x^2 + 6x$ oraz $6(x - 3) = 6x - 18$.'
  - eq: '2x^2 + 6x + 6x - 18 = 36'
    op: 'Redukujemy wyrazy podobne: $6x + 6x = 12x$'
  - eq: '2x^2 + 12x - 18 = 36'
    op: 'Odejmujemy $36$ od obu stron'
    why: 'Zbieramy wszystko po lewej, żeby po prawej było zero – dopiero wtedy działa wzór na pierwiastki równania kwadratowego. $-18 - 36 = -54$.'
  - eq: '2x^2 + 12x - 54 = 0'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wszystkie trzy współczynniki ($2$, $12$ i $-54$) są parzyste. Dzielenie obu stron przez liczbę różną od zera nie zmienia rozwiązań, a zmniejsza liczby przed liczeniem $\Delta$.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 + 6x - 27 = 0'
    op: 'Wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = 6$, $c = -27$'
    why: 'Wyróżnik mówi, ile pierwiastków ma równanie kwadratowe: $\Delta > 0$ – dwa, $\Delta = 0$ – jeden, $\Delta < 0$ – żadnego.'
  - eq: '\Delta = 6^2 - 4 \cdot 1 \cdot (-27)'
    op: 'Liczymy z uwzględnieniem znaków'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni: $-4 \cdot (-27) = +108$.'
  - eq: '\Delta = 36 + 108 = 144'
    note: 'Ponieważ $\Delta > 0$, obliczamy pierwiastek: $\sqrt{\Delta} = \sqrt{144} = 12$.'
    op: 'Pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$ – najpierw ze znakiem minus'
  - eq: 'x_1 = \frac{-6 - 12}{2} = -9'
    op: 'Drugi pierwiastek – ze znakiem plus'
  - eq: 'x_2 = \frac{-6 + 12}{2} = 3'
    op: 'Porównujemy oba pierwiastki z dziedziną $D$'
    why: 'Liczba $x_2 = 3$ zeruje mianowniki $x - 3$ oraz $x^2 - 9$, więc nie należy do $D$ – odrzucamy ją. Liczba $x_1 = -9$ należy do $D$.'
  - label: 'Sprawdzenie'
    text: 'Wstawiamy $x = -9$ do lewej strony równania wyjściowego:'
    eq: 'L = \frac{2 \cdot (-9)}{-9 - 3} + \frac{6}{-9 + 3} = \frac{-18}{-12} + \frac{6}{-6} = \frac{3}{2} - 1 = \frac{1}{2}'
    op: 'I do prawej strony'
    why: 'Podstawienie do obu stron daje pewność, że w rachunkach nie pojawił się błąd znaku.'
  - eq: 'P = \frac{36}{(-9)^2 - 9} = \frac{36}{72} = \frac{1}{2}'
final: 'x = -9'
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
task: 'n^2 - 1 = 8m \quad (m \in \mathbb{Z})'
idea: 'Przykłady ($n = 3$, $n = 5$) nie wystarczą – twierdzenie dotyczy nieskończenie wielu liczb, więc dowolną liczbę nieparzystą zapisujemy wzorem $n = 2k + 1$. Plan: przekształcić $n^2 - 1$ do iloczynu $4 \cdot k(k + 1)$, a potem pokazać, że $k(k + 1)$ jest parzyste – razem da to czynnik $4 \cdot 2 = 8$.'
steps:
  - text: 'Każda liczba nieparzysta to liczba parzysta $2k$ powiększona o $1$:'
    eq: 'n = 2k + 1, \quad k \in \mathbb{Z}'
    op: 'Wstawiamy $n = 2k + 1$ do wyrażenia $n^2 - 1$'
    why: 'Zastępując $n$ jawnym wzorem, przekształcamy wyrażenie algebraicznie – a to, co wyjdzie dla dowolnego $k$, jest prawdziwe dla wszystkich liczb nieparzystych naraz.'
  - eq: 'n^2 - 1 = (2k + 1)^2 - 1'
    op: 'Rozwijamy kwadrat sumy: $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Tu $(2k)^2 = 4k^2$, $2 \cdot 2k \cdot 1 = 4k$ oraz $1^2 = 1$. Składnik $+1$ za chwilę zniesie się z końcowym $-1$.'
  - eq: 'n^2 - 1 = 4k^2 + 4k + 1 - 1'
    op: 'Redukujemy $+1 - 1 = 0$'
  - eq: 'n^2 - 1 = 4k^2 + 4k'
    op: 'Wyłączamy wspólny czynnik $4k$ przed nawias'
    why: 'Iloczyn łatwiej zbadać niż sumę: podzielność iloczynu wynika z podzielności jego czynników. Czynnik $4$ już mamy – do $8 = 4 \cdot 2$ brakuje jeszcze dwójki.'
  - eq: 'n^2 - 1 = 4k(k + 1)'
    op: 'Iloczyn dwóch kolejnych liczb całkowitych jest parzysty: $k(k + 1) = 2m$'
    why: 'Z dwóch kolejnych liczb całkowitych $k$ i $k + 1$ dokładnie jedna jest parzysta, a iloczyn z parzystym czynnikiem sam jest parzysty – czyli równy $2m$ dla pewnej liczby całkowitej $m$.'
  - eq: 'n^2 - 1 = 4 \cdot 2m'
final: 'n^2 - 1 = 8m \quad (m \in \mathbb{Z})'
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
idea: 'W ciągu geometrycznym każdy wyraz to poprzedni razy iloraz $q$: $a_2 = a_1 q$, $a_3 = a_2 q$. Stąd $a_2^2 = a_1 q \cdot a_2 = a_1 \cdot a_3$. Z tej równości wyznaczamy kandydatów na $x$ – bez dzielenia przez $x$ – a potem sprawdzamy warunek „rosnący”.'
parts:
  - label: 'a) równanie z własności $a_2^2 = a_1 \cdot a_3$'
    task: '(2x - 1)^2 = (x + 1)(3x + 1)'
    steps:
      - eq: '(2x - 1)^2 = (x + 1)(3x + 1)'
        op: 'Rozwijamy kwadrat różnicy po lewej'
        why: 'Wzór $(a - b)^2 = a^2 - 2ab + b^2$: tu $(2x)^2 = 4x^2$, $2 \cdot 2x \cdot 1 = 4x$ oraz $1^2 = 1$.'
      - eq: '4x^2 - 4x + 1 = (x + 1)(3x + 1)'
        op: 'Wymnażamy nawiasy po prawej – każdy wyraz przez każdy'
      - eq: '4x^2 - 4x + 1 = 3x^2 + x + 3x + 1'
        op: 'Redukujemy wyrazy podobne: $x + 3x = 4x$'
      - eq: '4x^2 - 4x + 1 = 3x^2 + 4x + 1'
        op: 'Odejmujemy $3x^2 + 4x + 1$ od obu stron'
        why: 'Jak na wadze: zdejmujemy z obu stron to samo. Jedynki się znoszą, a po prawej zostaje zero – takie równanie rozwiążemy rozkładem na czynniki.'
      - eq: 'x^2 - 8x = 0'
        op: 'Wyłączamy $x$ przed nawias (nie dzielimy przez $x$!)'
        why: 'Dzielić przez $x$ wolno tylko wtedy, gdy $x \neq 0$ – a tego nie wiemy. Po podzieleniu zgubilibyśmy rozwiązanie $x = 0$; rozkład na iloczyn zachowuje wszystkie pierwiastki.'
      - eq: 'x(x - 8) = 0'
        op: 'Przyrównujemy każdy czynnik do zera'
        why: 'Iloczyn dwóch liczb jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników wynosi zero.'
    final: 'x = 0 \quad \text{lub} \quad x = 8'
  - label: 'b) kandydat $x = 0$'
    task: '(x + 1,\; 2x - 1,\; 3x + 1) = (1,\; -1,\; 1)'
    idea: 'Oba kandydaty spełniają równość $a_2^2 = a_1 \cdot a_3$, ale treść wymaga ciągu rosnącego – podstawiamy i patrzymy na wyrazy.'
    steps:
      - eq: 'q = \frac{-1}{1} = -1'
        op: 'Sprawdzamy, czy ciąg rośnie'
        why: 'Przy ujemnym ilorazie znaki kolejnych wyrazów się przeplatają – ciąg skacze w dół i w górę, więc nie jest rosnący.'
    final: '\text{odrzucamy } x = 0'
  - label: 'c) kandydat $x = 8$: wyrazy i iloraz'
    task: '(x + 1,\; 2x - 1,\; 3x + 1) = (9,\; 15,\; 25)'
    steps:
      - text: 'Dla $x = 8$: $(8 + 1,\; 16 - 1,\; 24 + 1) = (9,\; 15,\; 25)$. Iloraz to drugi wyraz podzielony przez pierwszy:'
        eq: 'q = \frac{a_2}{a_1} = \frac{15}{9}'
        op: 'Skracamy przez $3$'
    final: 'q = \frac{5}{3}'
result: 'Szukana wartość to $x = 8$, trzy początkowe wyrazy ciągu to $(9,\; 15,\; 25)$, a iloraz wynosi $q = \frac{5}{3}$. Kontrola trzeciego wyrazu: $15 \cdot \frac{5}{3} = 25$. Ponieważ $a_1 = 9 > 0$ oraz $q = \frac{5}{3} > 1$, każdy wyraz jest większy od poprzedniego – ciąg jest rosnący.'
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
idea: 'Współczynnik kierunkowy prostej mówi, o ile wzrośnie $y$, gdy $x$ wzrośnie o $1$. Dwie proste nierównoległe do osi układu są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników wynosi $-1$. Prosta $k$ jest prostopadła do $AB$ w punkcie $A$, więc trójkąt $ABC$ ma kąt prosty przy $A$ – jego pole to połowa iloczynu przyprostokątnych.'
parts:
  - label: 'a) współczynnik kierunkowy prostej $AB$'
    task: 'a_{AB} = \frac{y_B - y_A}{x_B - x_A}'
    idea: 'Od $A$ do $B$ idziemy $8 - 2 = 6$ w prawo i $7 - 3 = 4$ w górę – nachylenie to wzrost $y$ przypadający na jednostkę $x$.'
    steps:
      - eq: 'a_{AB} = \frac{7 - 3}{8 - 2} = \frac{4}{6}'
        op: 'Skracamy przez $2$'
    final: 'a_{AB} = \frac{2}{3}'
  - label: 'b) równanie prostej $k$'
    task: 'y = a_k x + b'
    idea: 'Najpierw $a_k$ z warunku prostopadłości $a_{AB} \cdot a_k = -1$, potem $b$ – punkt $A = (2, 3)$ leży na prostej $k$, więc jego współrzędne spełniają jej równanie.'
    steps:
      - eq: '\frac{2}{3} \cdot a_k = -1'
        op: 'Mnożymy obie strony przez odwrotność $\frac{3}{2}$'
        why: 'Liczba pomnożona przez swoją odwrotność daje $1$: $\frac{3}{2} \cdot \frac{2}{3} = 1$, więc po lewej zostaje samo $a_k$.'
      - eq: 'a_k = -\frac{3}{2}'
        op: 'Wstawiamy $A = (2, 3)$ do równania $y = -\frac{3}{2}x + b$'
      - eq: '3 = -\frac{3}{2} \cdot 2 + b'
        op: 'Liczymy $-\frac{3}{2} \cdot 2 = -3$'
      - eq: '3 = -3 + b'
        op: 'Dodajemy $3$ do obu stron'
      - eq: 'b = 6'
    final: 'k\colon y = -\frac{3}{2}x + 6'
  - label: 'c) punkt $C$ przecięcia z osią $OX$'
    task: '-\frac{3}{2}x + 6 = 0'
    idea: 'Każdy punkt osi $OX$ ma drugą współrzędną równą zero – wstawiamy $y = 0$ do równania prostej $k$.'
    steps:
      - eq: '0 = -\frac{3}{2}x + 6'
        op: 'Dodajemy $\frac{3}{2}x$ do obu stron'
      - eq: '\frac{3}{2}x = 6'
        op: 'Mnożymy obie strony przez $\frac{2}{3}$'
        why: 'Odwrotność $\frac{3}{2}$ zostawia po lewej samo $x$, a po prawej $6 \cdot \frac{2}{3} = 4$.'
      - eq: 'x = 4'
    final: 'C = (4, 0)'
  - label: 'd) pole trójkąta $ABC$'
    task: 'P_{\triangle ABC} = \frac{1}{2} \lvert AB \rvert \cdot \lvert AC \rvert'
    idea: 'Kąt $\sphericalangle BAC$ jest prosty, bo $C$ leży na prostej $k$ prostopadłej do $AB$ w punkcie $A$. Długości przyprostokątnych liczymy ze wzoru na odległość punktów – to twierdzenie Pitagorasa dla różnic współrzędnych.'
    steps:
      - eq: '\lvert AB \rvert = \sqrt{(8 - 2)^2 + (7 - 3)^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}'
        note: '$\sqrt{52} = \sqrt{4 \cdot 13} = \sqrt{4} \cdot \sqrt{13} = 2\sqrt{13}$.'
        op: 'Tym samym wzorem $\lvert AC \rvert$ dla $A = (2, 3)$ i $C = (4, 0)$'
      - eq: '\lvert AC \rvert = \sqrt{(4 - 2)^2 + (0 - 3)^2} = \sqrt{4 + 9} = \sqrt{13}'
        op: 'Bierzemy połowę iloczynu przyprostokątnych'
        why: 'Trójkąt prostokątny to połowa prostokąta o bokach równych przyprostokątnym. A $\sqrt{13} \cdot \sqrt{13} = 13$, więc pierwiastki znikają.'
      - eq: 'P_{\triangle ABC} = \frac{1}{2} \cdot 2\sqrt{13} \cdot \sqrt{13}'
    final: 'P_{\triangle ABC} = 13'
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
idea: 'Pole $x \cdot y$ zależy od dwóch wymiarów, ale długość siatki wiąże je równaniem $3x + y = 60$. Wyznaczamy z niego $y$ i dostajemy pole jako funkcję jednej zmiennej $x$ – funkcję kwadratową z $a < 0$, która największą wartość przyjmuje w wierzchołku paraboli.'
parts:
  - label: 'a) pole jako funkcja $x$ i dziedzina'
    task: '3x + y = 60'
    steps:
      - text: 'Niech $x$ oznacza długość każdego z trzech odcinków prostopadłych do muru (dwa boki i przegroda), a $y$ – długość boku równoległego do muru:'
        eq: '3x + y = 60'
        op: 'Odejmujemy $3x$ od obu stron'
        why: 'Wyznaczamy $y$ przez $x$, żeby pole zależało od jednej zmiennej.'
      - eq: 'y = 60 - 3x'
        op: 'Dziedzina: oba boki muszą być dodatnie, $x > 0$ i $y > 0$'
        why: 'Długość boku nie może być zerowa ani ujemna.'
      - eq: '60 - 3x > 0'
        op: 'Dodajemy $3x$ do obu stron'
      - eq: '60 > 3x'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Dzielimy przez liczbę dodatnią, więc znak nierówności się nie zmienia – zmieniłby się dopiero przy dzieleniu przez liczbę ujemną.'
      - eq: 'x < 20'
        op: 'Łączymy z warunkiem $x > 0$'
      - eq: 'x \in (0,\, 20)'
        op: 'Pole prostokąta $P = x \cdot y$; wstawiamy $y = 60 - 3x$'
    final: 'P(x) = x(60 - 3x) = -3x^2 + 60x'
  - label: 'b) wymiary i największe pole'
    task: 'P(x) = -3x^2 + 60x'
    idea: 'Współczynnik $a = -3 < 0$, więc parabola ma ramiona w dół, a najwyżej leży jej wierzchołek. Jego odcięta $p = \frac{-b}{2a}$ to szukany wymiar $x$ – o ile należy do dziedziny.'
    steps:
      - eq: 'p = \frac{-60}{2 \cdot (-3)} = \frac{-60}{-6} = 10'
        note: 'Sprawdzamy dziedzinę: $10 \in (0,\, 20)$. Inaczej: $P(x) = -3x(x - 20)$ ma miejsca zerowe $0$ i $20$, a wierzchołek paraboli leży dokładnie w połowie między nimi.'
        op: 'Drugi bok: wstawiamy $x = 10$ do $y = 60 - 3x$'
      - eq: 'y = 60 - 3 \cdot 10 = 30\text{ m}'
        op: 'Pole prostokąta o bokach $10\text{ m}$ i $30\text{ m}$'
        why: 'Kontrola zużytej siatki: $3 \cdot 10 + 30 = 60\text{ m}$ – zgadza się.'
    final: 'P_{\max} = 10 \cdot 30 = 300\text{ m}^2'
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
idea: 'Dwie niezależne części. W A wszystkie wymiary stożka dają się odczytać z jednego trójkąta prostokątnego z przekroju osiowego: promień $r$, wysokość $H$ i tworząca $l$. W B liczymy prawdopodobieństwo klasyczne: wyniki sprzyjające przez wszystkie.'
parts:
  - label: 'A1) promień podstawy $r$'
    task: '\cos\alpha = \frac{r}{l}'
    idea: 'W trójkącie $(r, H, l)$ kąt $\alpha$ leży między promieniem a tworzącą. Cosinus to przyprostokątna przy kącie ($r$) podzielona przez przeciwprostokątną ($l$).'
    steps:
      - eq: '\cos\alpha = \frac{r}{l}'
        op: 'Podstawiamy $\cos\alpha = \frac{5}{13}$ oraz $l = 13\text{ cm}$'
      - eq: '\frac{5}{13} = \frac{r}{13}'
        op: 'Mnożymy obie strony przez $13$'
        why: 'Oba ułamki mają ten sam mianownik $13$, więc równe muszą być też liczniki – mnożenie przez $13$ to właśnie pokazuje.'
    final: 'r = 5\text{ cm}'
  - label: 'A2) wysokość stożka $H$'
    task: 'r^2 + H^2 = l^2'
    idea: 'Kąt prosty jest przy środku podstawy, więc przeciwprostokątną jest tworząca $l$. Szukamy przyprostokątnej $H$: od kwadratu przeciwprostokątnej odejmujemy kwadrat drugiej przyprostokątnej.'
    steps:
      - eq: '5^2 + H^2 = 13^2'
        op: 'Liczymy kwadraty'
      - eq: '25 + H^2 = 169'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Zdejmujemy z obu stron to samo – zostaje samo $H^2$.'
      - eq: 'H^2 = 144'
        op: 'Wyciągamy pierwiastek dodatni'
        why: '$12 \cdot 12 = 144$. Ujemny pierwiastek odrzucamy, bo wysokość jest długością.'
    final: 'H = 12\text{ cm}'
  - label: 'A3) objętość $V$'
    task: 'V = \frac{1}{3}\pi r^2 H'
    idea: 'Objętość stożka to $\frac{1}{3}$ objętości walca o tej samej podstawie i wysokości – tak jak ostrosłup to $\frac{1}{3}$ graniastosłupa.'
    steps:
      - eq: 'V = \frac{1}{3} \pi \cdot 5^2 \cdot 12'
        op: 'Najpierw $\frac{1}{3} \cdot 12 = 4$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$ – dzielimy ten czynnik, który dzieli się bez reszty.'
      - eq: 'V = \pi \cdot 25 \cdot 4'
    final: 'V = 100\pi\text{ cm}^3'
  - label: 'A4) pole powierzchni całkowitej $P_c$'
    task: 'P_c = \pi r^2 + \pi r l'
    idea: 'Siatka stożka to koło podstawy ($\pi r^2$) i wycinek koła – powierzchnia boczna o polu $\pi r l$.'
    steps:
      - eq: 'P_c = \pi \cdot 5^2 + \pi \cdot 5 \cdot 13 = 25\pi + 65\pi'
        op: 'Dodajemy wyrazy podobne'
        why: '$\pi$ jest wspólnym czynnikiem: $25\pi + 65\pi = (25 + 65)\pi$.'
    final: 'P_c = 90\pi\text{ cm}^2'
  - label: 'B) prawdopodobieństwo $P(A)$'
    task: 'P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}'
    idea: 'Każda uporządkowana para (dziesiątki, jedności) jest jednakowo prawdopodobna, więc działa definicja klasyczna. Słowo „lub” oznacza sumę dwóch warunków – liczbę spełniającą oba naraz (tu $75$) liczymy tylko raz.'
    steps:
      - text: 'Losujemy kolejno **bez zwracania** z $7$ liczb: na cyfrę dziesiątek mamy $7$ możliwości, a na cyfrę jedności zostaje $6$ (reguła mnożenia):'
        eq: '\lvert \Omega \rvert = 7 \cdot 6 = 42'
        op: 'Wypisujemy liczby sprzyjające $A$ bez powtórzeń'
        why: 'Podzielne przez $5$ to liczby zakończone cyfrą $5$ – bez $55$, bo losujemy bez zwracania. Większe od $65$ to $67$ i siedemdziesiątki – bez $66$ i $77$.'
      - text: |
          - Podzielne przez $5$: $\{15,\; 25,\; 35,\; 45,\; 65,\; 75\}$ ($6$ liczb).
          - Większe od $65$: $\{67,\; 71,\; 72,\; 73,\; 74,\; 75,\; 76\}$ ($7$ liczb).
          - Suma obu zbiorów (z jednokrotnym ujęciem liczby $75$):
        eq: 'A = \{15,\; 25,\; 35,\; 45,\; 65,\; 67,\; 71,\; 72,\; 73,\; 74,\; 75,\; 76\}'
        note: 'Moc zbioru sprzyjającego: $\lvert A \rvert = 6 + 7 - 1 = 12$.'
        op: 'Dzielimy liczbę wyników sprzyjających przez $\lvert \Omega \rvert$'
      - eq: 'P(A) = \frac{12}{42}'
        op: 'Skracamy przez $6$'
    final: 'P(A) = \frac{2}{7}'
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

Spójrz na swoje błędy przez lupę i konkretnie nazwij przyczynę utraty każdego punktu:

- **Błąd w zadaniach 1–5, 9, 11, 13:** wróć do *Powtórki maturalnej cz. 1* (dziedzina, dzielenie przez $x$, parabola, ciągi).
- **Błąd w zadaniach 6–8, 12, 14:** wróć do *Powtórki maturalnej cz. 2* (II ćwiartka, proste prostopadłe, trójkąty w bryłach, zliczanie i prawdopodobieństwo).
- **Błąd w zadaniu 10:** wróć do lekcji o pisaniu uzasadnień i dowodów (zapis $2k + 1$, wyłączanie czynników, brak dowodzenia na przykładzie).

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
