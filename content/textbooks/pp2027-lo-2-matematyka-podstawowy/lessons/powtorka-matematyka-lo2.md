---
title: "Powtórka i sprawdzian: logarytmy, wartość bezwzględna, wielomiany i funkcja kwadratowa"
requirements: ["I.4", "I.6", "I.7", "II.7", "II.8", "III.3", "III.6"]
minutes: 45
status: szkic
goals:
  - zbierzesz w jedną spójną mapę wszystkie kluczowe wzory i metody rozwiązywania zadań z przedziałów, wartości bezwzględnej, logarytmów, wielomianów, równań wymiernych, przesunięć wykresów i funkcji kwadratowej,
  - rozpoznasz bez pudła najczęstsze pułapki rachunkowe i dziedzinowe przed sprawdzianem,
  - przećwiczysz pięć przekrojowych zadań łączących różne działy matematyki klasy II,
  - sprawdzisz swoją gotowość w krótkim teście kontrolnym obejmującym wszystkie główne tematy roku.
keywords: [powtórka, przedziały liczbowe, wartość bezwzględna, prawa logarytmów, równania wielomianowe, równania wymierne, przesunięcie wykresu, funkcja kwadratowa]
---

## Cztery filary matematyki klasy II w jednym miejscu

Cały materiał klasy II układa się w cztery ściśle połączone filary, które razem tworzą potężny zestaw narzędzi do opisu liczb, równań i wykresów:

1. **Oś liczbowa i wykładniki:** działania na przedziałach, geometryczne czytanie wartości bezwzględnej jako odległości oraz prawa działań na logarytmach.
2. **Algebra równań:** rozkład wielomianów na czynniki oraz równania wymierne, w których żelazną tarczą jest dziedzina.
3. **Geometria wykresów:** przesuwanie dowolnego wykresu o wektor $[a, b]$ bez mylenia znaku przy $x$.
4. **Król modeli – funkcja kwadratowa:** trzy postacie wzoru, wierzchołek i symetria, nierówności z rysunku paraboli oraz optymalizacja.

Zamiast wkuwać luźne wzory, spójrz na całą mapę od strony intuicji i najgroźniejszych pułapek.

## Mapa wzorów, intuicji i pułapek klasy II

| Dział | Kluczowe wzory i reguły | Na chłopski rozum | Najczęstsza pułapka! |
| :--- | :--- | :--- | :--- |
| **Przedziały** | $A \cup B$ (suma), $A \cap B$ (część wspólna), $A \setminus B$ (różnica) | Rysuj oba zbiory na jednej osi na dwóch piętrach. | Jeśli koniec zbioru $B$ wpada do $A$, to w różnicy $A \setminus B$ jego nawias się odwraca: koniec domknięty w $B$ znika (staje się otwarty), a otwarty w $B$ zostaje (staje się domknięty)! |
| **Wartość bezwzględna** | $\lvert x - a \rvert = r$, $\lvert x - a \rvert < r$, $\lvert x - a \rvert \ge r$ | $\lvert x - a \rvert$ to **odległość** punktu $x$ od punktu startowego $a$ na osi. | W zapisie $\lvert x + 3 \rvert$ punktem startowym jest $a = -3$ (bo $x + 3 = x - (-3)$), a nie $+3$! |
| **Prawa logarytmów** | $\log_a(xy) = \log_a x + \log_a y$, $\log_a\frac{x}{y} = \log_a x - \log_a y$, $\log_a(x^k) = k\log_a x$ (dla $a > 0$, $a \neq 1$, $x, y > 0$) | Logarytm to **wykładnik potęgi** – zamienia mnożenie liczb na dodawanie wykładników. | $\log_a(x + y) \neq \log_a x + \log_a y$! Pilnuj założeń ($x, y > 0$) i nie łącz logarytmów o różnych podstawach! |
| **Równania wielomianowe** | $W(x) = 0$ w postaci iloczynowej; $x^2 - a = 0$ vs $x^3 - b = 0$ | Iloczyn jest zerem, gdy którykolwiek czynnik jest zerem. | Gubienie $x = 0$ po wyłączeniu $x$ oraz mylenie $x^2 = -4$ (brak) z $x^3 = -8$ ($x = -2$)! |
| **Równania wymierne** | $\frac{W_1(x)}{V_1(x)} = \frac{W_2(x)}{V_2(x)}$ | Najpierw wyklucz zera z mianowników, potem mnóż na krzyż. | Zapomnienie o sprawdzeniu, czy obliczone $x$ należy do dziedziny (pierwiastek obcy!). |
| **Przesuwanie wykresu** | $g(x) = f(x - a) + b$, wektor $\vec{u} = [a, b]$ | Poza nawiasem ($+b$) zgodnie ze znakiem (pion); w nawiasie ($x - a$) odwrotnie do znaku (poziom). | Mylenie kierunku przesunięcia poziomego oraz przesuwanie miejsc zerowych przy ruchu w pionie. |
| **Funkcja kwadratowa** | Ogólna $ax^2 + bx + c$, kanoniczna $a(x - p)^2 + q$, iloczynowa $a(x - x_1)(x - x_2)$ | $p = -\frac{b}{2a}$ oraz $p = \frac{x_1 + x_2}{2}$, $q = f(p)$; nierówności czytaj zawsze ze szkicu paraboli. | Gubi się $a$ przed nawiasem; bierze się $q$ na przedziale $[\alpha; \beta]$, gdy $p \notin [\alpha; \beta]$; myli się $\Delta < 0$ z pustym zbiorem w nierówności! |

```scene
model: matematyka/wartosc-bezwzgledna-odleglosc
title: 'Powtórka: |x − a| na osi'
caption: 'Przypomnij sobie metodę środka i promienia, potem odpowiadaj w myślach na pytania. Zbiór rozwiązań odsłania się w następnym kroku.'
height: 440
params: { tryb: rownanie, od: -10, do: 10 }
controls:
  - { id: a, label: 'Środek a', type: slider, min: -8, max: 8, step: 1, value: 2 }
  - { id: r, label: 'Prawa strona r', type: slider, min: -5, max: 8, step: 1, value: 4 }
steps:
  - title: Przypomnij – środek i promień
    text: '$\lvert x - 2 \rvert = 4$: stajesz w $2$ i odmierzasz $4$ w obie strony – $x = -2$ lub $x = 6$.'
    focus: promien
    state: { a: 2, r: 4, znak: "=", ukryj: false, punkt: false }
  - title: 'Sprawdź: |x + 2| ≥ 3'
    text: 'Gdzie jest środek i czy bierzesz wnętrze, czy zewnętrze? Odpowiedz w myślach, potem przejdź dalej.'
    focus: zapis
    state: { a: -2, r: 3, znak: ">=", ukryj: true, punkt: false }
  - title: Odpowiedź
    text: 'Środek $-2$ (bo $x + 2 = x - (-2)$), zewnętrze z końcami: $(-\infty; -5] \cup [1; +\infty)$.'
    focus: rozwiazanie
    state: { a: -2, r: 3, znak: ">=", ukryj: false, punkt: false }
  - title: 'Sprawdź: |x − 4| < 1'
    text: 'Odcinek czy dwie półproste? Końce pełne czy puste?'
    focus: zapis
    state: { a: 4, r: 1, znak: "<", ukryj: true, punkt: false }
  - title: Odpowiedź
    text: 'Wnętrze bez końców – „bliżej niż $1$ od czwórki”: $(3; 5)$.'
    focus: rozwiazanie
    state: { a: 4, r: 1, znak: "<", ukryj: false, punkt: false }
  - title: 'Sprawdź: |x − 1| ≤ −2'
    text: 'Uwaga na prawą stronę! Ile liczb spełnia tę nierówność?'
    focus: zapis
    state: { a: 1, r: -2, znak: "<=", ukryj: true, punkt: false }
  - title: Odpowiedź
    text: 'Żadna – odległość nigdy nie jest ujemna, więc $x \in \emptyset$.'
    focus: rozwiazanie
    state: { a: 1, r: -2, znak: "<=", ukryj: false, punkt: false }
parts:
  - id: zapis
    name: Nierówność
    text: 'Najpierw odczytaj środek: przy $\lvert x + c \rvert$ jest nim $-c$.'
  - id: znaki
    name: Znak relacji
    text: '$=$ – dwa punkty, $<$ i $\le$ – wnętrze, $>$ i $\ge$ – zewnętrze.'
  - id: promien
    name: Promień
    text: 'Odległość odmierzana od środka w obie strony.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Kółko pełne – kraniec należy, puste – nie należy.'
```

```callout
kind: zapamietaj
title: Pięć czerwonych lampek na sprawdzianie
text: |
  Zanim oddasz kartkę, przeleć wzrokiem pięć miejsc, w których najłatwiej stracić punkty mimo dobrej wiedzy:
  1. **Ułamek z $x$ w mianowniku?** Zapisz dziedzinę w pierwszej linijce rozwiązania i wróć do niej na samym końcu!
  2. **Nierówność kwadratowa?** Narysuj oś $OX$, parabolę i sprawdź kółka (otwarte vs zamalowane) oraz czy przy $\Delta \le 0$ nie umknął punkt styczności lub cała prosta $\mathbb{R}$!
  3. **Minimum / maksimum na przedziale domkniętym lub w optymalizacji?** Sprawdź jawnie, czy $p$ wpada do dziedziny!
  4. **Zamiana postaci funkcji kwadratowej?** Sprawdź, czy współczynnik $a$ stoi przed nawiasem!
  5. **Wartość bezwzględna lub przesunięcie wykresu?** Zawsze zamieniaj $+3$ w myśli na $-(-3)$!
```

```steps
title: Strategia 4 kroków na trudne zadanie sprawdzianowe
steps:
  - icon: '1'
    title: Rozpoznaj rodzaj narzędzia, zanim zaczniesz liczyć
    text: 'Zobacz, co masz w treści: mianownik z $x$ → najpierw dziedzina; wartość bezwzględna $\lvert x - a \rvert$ → oś liczbowa; wierzchołek paraboli → postać kanoniczna; iloczyn wielomianów równy zero → przyrównaj każdy czynnik do zera.'
  - icon: '2'
    title: Zadbaj o czystą formę wejściową
    text: 'W nierówności kwadratowej zrób zero po prawej stronie. W wyrażeniu logarytmicznym wciągnij liczby sprzed logarytmów do wykładników potęg.'
  - icon: '3'
    title: Używaj rysunków pomocniczych
    text: 'Dwie sekundy na szkic osi liczbowej (przy przedziałach i wartości bezwzględnej) albo szkic paraboli (przy nierównościach i ekstremach) eliminują większość błędów znakowych.'
  - icon: '4'
    title: Zrób test kontrolny jednej liczby
    text: 'W równaniu podstaw wynik do pierwotnego wzoru. W nierówności sprawdź jedną liczbę ze znalezionego przedziału (np. $x = 0$) i jeden kraniec przedziału.'
done: Strategia sprawdzianowa opanowana!
```

## Rozgrzewka: trzy postacie paraboli i przesunięcia

```scene
model: matematyka/przesuniecia-wykresu-i-optymalizacja
title: 'Powtórka: przesunięcie wykresu'
caption: 'Przerywany wykres to f. Najpierw przypomnienie, potem pytanie „dokąd?” – wykres g pojawi się w następnym kroku.'
height: 460
params: { tryb: przesuniecie, f: x2, a: 3, b: 0 }
controls:
  - id: f
    label: Funkcja f
    type: choice
    value: x2
    options: [{ value: x2, label: "x²" }, { value: abs, label: "|x|" }]
  - { id: a, label: 'a – w poziomie', type: slider, min: -6, max: 6, step: 1, value: 3 }
  - { id: b, label: 'b – w pionie', type: slider, min: -5, max: 5, step: 1, value: 0 }
steps:
  - title: Przypomnij – minus w nawiasie
    text: '$g(x) = (x - 3)^2$: żeby w nawiasie wyszło $0$, trzeba wziąć $x = 3$. Wierzchołek idzie o $3$ w prawo.'
    focus: rachunek
    state: { f: x2, a: 3, b: 0, ukryj: false, wlasnosci: false, x0: 0 }
  - title: 'Sprawdź: g(x) = (x + 1)² + 3'
    text: 'Gdzie wyląduje wierzchołek $(0, 0)$? Odczytaj wektor $[a, b]$ w myślach.'
    focus: wykres-f
    state: { f: x2, a: -1, b: 3, ukryj: true, wlasnosci: false, x0: 0 }
  - title: Odpowiedź
    text: '$x + 1 = x - (-1)$, więc $\vec{u} = [-1, 3]$: wierzchołek trafia do $(-1, 3)$.'
    focus: punkt
    state: { f: x2, a: -1, b: 3, ukryj: false, wlasnosci: false, x0: 0 }
  - title: 'Sprawdź: g(x) = |x − 2| − 1'
    text: 'Jaki jest zbiór wartości $g$ i ile ma miejsc zerowych?'
    focus: wykres-f
    state: { f: abs, a: 2, b: -1, ukryj: true, wlasnosci: false, x0: 0 }
  - title: Odpowiedź
    text: 'Ostrze w $(2, -1)$, więc $ZW = [-1; +\infty)$. Wykres zszedł pod oś, dlatego ma dwa miejsca zerowe: $1$ i $3$.'
    focus: miejsca-zerowe
    state: { f: abs, a: 2, b: -1, ukryj: false, wlasnosci: true, x0: 0 }
parts:
  - id: wykres-f
    name: Wykres f
    text: 'Wykres wyjściowy, z którego przesuwamy.'
  - id: wykres-g
    name: Wykres g
    text: 'Ten sam kształt przesunięty o wektor $[a, b]$.'
  - id: punkt
    name: Punkt kontrolny
    text: '$(x_0, y_0) \to (x_0 + a,\; y_0 + b)$.'
  - id: rachunek
    name: Rachunek
    text: 'Dlaczego $x - a$ przesuwa w prawo: w nawiasie ma wyjść $x_0$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Po ruchu w pionie wyznaczamy je od nowa.'
```

```match
title: Połącz wzór z poprawnym opisem geometrycznym lub przekształceniem
pairs:
  - { left: '$f(x) = -2(x + 3)^2 + 5$', right: 'kanoniczna: wierzchołek $W(-3, 5)$, $ZW = (-\infty; 5]$' }
  - { left: '$f(x) = 3(x - 1)(x + 5)$', right: 'iloczynowa: miejsca zerowe $1$ i $-5$, oś symetrii $x = -2$' }
  - { left: '$f(x) = x^2 - 4x + 7$', right: 'ogólna: przecięcie z osią $OY$ w $(0, 7)$, ramiona w górę' }
  - { left: '$g(x) = f(x - 4) + 2$', right: 'wykres $f$ przesunięty o wektor $[4, 2]$ ($4$ w prawo, $2$ w górę)' }
  - { left: '$g(x) = f(x + 4) - 2$', right: 'wykres $f$ przesunięty o wektor $[-4, -2]$ ($4$ w lewo, $2$ w dół)' }
  - { left: '$f(x) = 2(x - 3)^2 + 4$', right: 'cała parabola nad osią $OX$ – brak postaci iloczynowej' }
```

## Pięć przekrojowych zadań do samodzielnego rozwiązania

Rozwiąż każde zadanie najpierw na kartce, a dopiero potem odsłoń podpowiedź lub pełne rozwiązanie.

```reveal
title: Zadanie 1 – Wartość bezwzględna i działania na przedziałach
prompt: 'Dane są zbiory $A = \{x \in \mathbb{R} : \lvert x - 2 \rvert \le 3\}$ oraz $B = \{x \in \mathbb{R} : \lvert x + 1 \rvert > 2\}$. Zapisz zbiory $A$ i $B$ za pomocą przedziałów, a następnie wyznacz $A \cap B$ oraz $A \setminus B$.'
hint: 'Zinterpretuj oba warunki jako odległość na osi liczbowej: w $A$ startujesz z $2$ z promieniem $3$ (do środka), a w $B$ startujesz z $-1$ z promieniem $2$ (na zewnątrz, z kółkami otwartymi). W różnicy $A \setminus B$ zwróć szczególną uwagę na liczbę $1$!'
steps:
  - label: 'Krok 1 – Zapisanie zbioru $A$ jako przedziału'
    text: 'Warunek $\lvert x - 2 \rvert \le 3$ oznacza liczby odległe od $2$ o co najwyżej $3$ jednostki (od $2 - 3 = -1$ do $2 + 3 = 5$):'
    eq: 'A = [-1;\; 5]'
    op: 'Wyznaczamy zbiór $B$ z nierówności $\lvert x + 1 \rvert > 2$'
    why: 'Zapisujemy $\lvert x + 1 \rvert$ jako $\lvert x - (-1) \rvert$: szukamy liczb odległych od $-1$ o więcej niż $2$ jednostki (poniżej $-1 - 2 = -3$ lub powyżej $-1 + 2 = 1$).'
  - label: 'Krok 2 – Zapisanie zbioru $B$ jako sumy przedziałów'
    eq: 'B = (-\infty;\; -3) \cup (1;\; +\infty)'
    op: 'Wyznaczamy część wspólną $A \cap B$'
    why: 'Bierzemy liczby należące jednocześnie do $[-1; 5]$ oraz do $(-\infty; -3) \cup (1; +\infty)$. Lewa gałąź $B$ nie styka się z $A$, a prawa nakłada się od $1$ (otwarte, bo $1 \notin B$) do $5$ (domknięte).'
  - label: 'Krok 3 – Część wspólna $A \cap B$'
    eq: 'A \cap B = (1;\; 5]'
    op: 'Wyznaczamy różnicę $A \setminus B$'
    why: 'Ze zbioru $[-1; 5]$ wyrzucamy przedział $(1; +\infty)$. Ponieważ liczba $1$ należy do $A$, ale nie należy do $B$, jedynka zostaje w wyniku z nawiasem domkniętym.'
  - label: 'Krok 4 – Różnica $A \setminus B$'
    eq: 'A \setminus B = [-1;\; 1]'
result: 'Otrzymujemy $A = [-1;\; 5]$, $B = (-\infty;\; -3) \cup (1;\; +\infty)$, część wspólną $A \cap B = (1;\; 5]$ oraz różnicę $A \setminus B = [-1;\; 1]$.'
```

```reveal
title: Zadanie 2 – Wszystkie trzy prawa działań na logarytmach
prompt: 'Oblicz dokładną wartość wyrażenia $W = \log_3 18 + 2\log_3 \sqrt{6} - \log_3 4$.'
hint: 'Najpierw użyj prawa logarytmu potęgi, żeby wciągnąć dwójkę sprzed drugiego logarytmu do wykładnika: $2\log_3 \sqrt{6} = \log_3\bigl((\sqrt{6})^2\bigr)$. Potem połącz wszystko w jeden logarytm o podstawie $3$.'
steps:
  - label: 'Krok 1 – Wyrażenie wyjściowe'
    eq: 'W = \log_3 18 + 2\log_3 \sqrt{6} - \log_3 4'
    op: 'Stosujemy prawo logarytmu potęgi w środkowym składniku'
    why: 'Aby połączyć logarytmy o tej samej podstawie $3$, przed każdym z nich musi stać współczynnik $1$. Wciągamy więc dwójkę do wykładnika: $(\sqrt{6})^2 = 6$.'
  - label: 'Krok 2 – Po wciągnięciu współczynnika do potęgi'
    eq: 'W = \log_3 18 + \log_3 6 - \log_3 4'
    op: 'Łączymy sumę pierwszych dwóch logarytmów w logarytm iloczynu'
    why: 'Korzystamy z prawa $\log_a x + \log_a y = \log_a(xy)$, bo oba logarytmy mają podstawę $3$, a $18 \cdot 6 = 108$.'
  - label: 'Krok 3 – Logarytm iloczynu'
    eq: 'W = \log_3 108 - \log_3 4'
    op: 'Łączymy różnicę w logarytm ilorazu'
    why: 'Korzystamy z prawa $\log_a x - \log_a y = \log_a\frac{x}{y}$, dzieląc $108$ przez $4$.'
  - label: 'Krok 4 – Logarytm ilorazu'
    eq: 'W = \log_3\left(\frac{108}{4}\right) = \log_3 27'
    op: 'Obliczamy wartość logarytmu z definicji'
    why: 'Pytamy, do jakiej potęgi podnieść podstawę $3$, aby otrzymać $27$: ponieważ $3^3 = 27$, wartość wynosi $3$.'
  - label: 'Krok 5 – Wartość końcowa'
    eq: 'W = 3'
result: 'Dokładna wartość wyrażenia wynosi **$W = 3$**.'
```

```reveal
title: Zadanie 3 – Równanie wielomianowe i równanie wymierne z pułapką
prompt: 'Rozwiąż równania: a) $(x^3 - 5x)(x^3 + 8) = 0$, b) $\frac{x + 4}{x - 2} = \frac{3x + 2}{2x - 4}$.'
hint: 'W podpunkcie a) wyłącz $x$ przed nawias z pierwszego czynnika i pamiętaj, że $x^3 = -8$ ma dokładnie jedno rozwiązanie. W podpunkcie b) zacznij bezwzględnie od dziedziny i na końcu sprawdź, czy nie pojawił się pierwiastek obcy!'
steps:
  - label: 'Podpunkt a) – Rozkład pierwszego nawiasu'
    eq: 'x(x^2 - 5)(x^3 + 8) = 0'
    op: 'Przyrównujemy każdy z trzech czynników osobno do zera'
    why: 'Iloczyn liczb rzeczywistych jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden z jego czynników wynosi zero.'
  - label: 'Podpunkt a) – Rozwiązanie równań czynnikowych'
    text: 'Pierwszy czynnik daje bezpośrednio $x = 0$. Z drugiego mamy:'
    eq: 'x^2 = 5'
    note: 'Stąd $x = -\sqrt{5}$ lub $x = \sqrt{5}$.'
    op: 'Rozwiązujemy równanie z trzeciego czynnika: $x^3 + 8 = 0$'
    why: 'W przeciwieństwie do kwadratu, trzecia potęga zachowuje znak ujemny, więc równanie $x^3 = -8$ ma dokładnie jedno rozwiązanie rzeczywiste.'
  - eq: 'x^3 = -8'
    note: 'Stąd $x = \sqrt[3]{-8} = -2$. Zbiór rozwiązań podpunktu a) to $\{-\sqrt{5},\; -2,\; 0,\; \sqrt{5}\}$.'
    op: 'Przechodzimy do podpunktu b) – wyznaczamy dziedzinę równania wymiernego'
    why: 'Oba mianowniki ($x - 2$ oraz $2x - 4$) nie mogą się zerować. Z obu warunków wynika $x \neq 2$.'
  - label: 'Podpunkt b) – Dziedzina równania'
    eq: 'D = \mathbb{R} \setminus \{2\}'
    op: 'Mnożymy równanie na krzyż'
    why: 'Dla $x \in D$ oba mianowniki są niezerowe, więc możemy sprowadzić równość ułamków do równości iloczynów.'
  - label: 'Podpunkt b) – Przekształcenie do równania kwadratowego'
    eq: '(x + 4)(2x - 4) = (3x + 2)(x - 2)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Po lewej dostajemy $2x^2 - 4x + 8x - 16$, a po prawej $3x^2 - 6x + 2x - 4$.'
  - eq: '2x^2 + 4x - 16 = 3x^2 - 4x - 4'
    op: 'Przenosimy wszystkie wyrazy na prawą stronę'
    why: 'Porządkujemy równanie kwadratowe tak, aby po jednej stronie stało zero.'
  - eq: 'x^2 - 8x + 12 = 0'
    op: 'Rozkładamy trójmian na czynniki'
    why: 'Szukamy dwóch liczb o sumie $8$ i iloczynie $12$: to $2$ i $6$.'
  - eq: '(x - 2)(x - 6) = 0'
    note: 'Kandydaci na rozwiązania to $x = 2$ oraz $x = 6$.'
    op: 'Sprawdzamy przynależność obu kandydatów do dziedziny $D = \mathbb{R} \setminus \{2\}$'
    why: 'Liczba $x = 2 \notin D$ jest pierwiastkiem obcym i musi zostać odrzucona! Liczba $x = 6 \in D$ spełnia równanie (obie strony wynoszą wtedy $\frac{5}{2}$).'
  - label: 'Podpunkt b) – Rozwiązanie po kontroli dziedziny'
    eq: 'x = 6'
result: 'Odpowiedź a): $x \in \{-\sqrt{5},\; -2,\; 0,\; \sqrt{5}\}$. Odpowiedź b): $x = 6$.'
answer: |
  *Ciekawostka do podpunktu b):* gdyby od razu zauważyć, że $2x - 4 = 2(x - 2)$, i pomnożyć obie strony przez wspólny mianownik $2(x - 2)$, dostalibyśmy bezpośrednio równanie liniowe $2(x + 4) = 3x + 2$, a stąd $x = 6$ bez fałszywego kandydata $x = 2$!
```

```reveal
title: Zadanie 4 – Kompleksowa analiza paraboli i nierówność kwadratowa
prompt: 'Dana jest funkcja kwadratowa $f(x) = -x^2 + 4x + 5$. a) Zapisz ją w postaci kanonicznej, podaj zbiór wartości i przedziały monotoniczności. b) Rozwiąż nierówność $f(x) \ge 0$. c) Wyznacz najmniejszą i największą wartość funkcji $f$ w przedziale domkniętym $[3; 6]$.'
hint: 'Oblicz $p = -\frac{b}{2a}$ i $q = f(p)$. W podpunkcie b) narysuj parabolę z ramionami w dół. W podpunkcie c) sprawdź koniecznie, czy $p$ należy do $[3; 6]$!'
intro: 'Odczytujemy współczynniki: $a = -1 < 0$ (ramiona w dół), $b = 4$, $c = 5$.'
steps:
  - label: 'Podpunkt a) – Współrzędne wierzchołka $p$ i $q$'
    eq: 'p = -\frac{4}{2 \cdot (-1)} = 2'
    op: 'Obliczamy $q = f(2)$'
    why: 'Podstawiamy $x = 2$ do wzoru funkcji (pamiętając, że $-2^2 = -4$).'
  - eq: 'q = -2^2 + 4 \cdot 2 + 5 = 9'
    op: 'Zapisujemy postać kanoniczną oraz odczytujemy $ZW$ i monotoniczność'
    why: 'Mając $a = -1 < 0$ i wierzchołek $W(2, 9)$, wiemy, że parabola rośnie aż do szczytu w $x = 2$, a potem maleje i przyjmuje wszystkie wartości nie większe niż $9$.'
  - label: 'Podpunkt a) – Postać kanoniczna'
    eq: 'f(x) = -(x - 2)^2 + 9'
    note: 'Zbiór wartości: $ZW = (-\infty; 9]$. Funkcja jest rosnąca w $(-\infty; 2]$ i malejąca w $[2; +\infty)$.'
    op: 'Podpunkt b): obliczamy wyróżnik $\Delta$, aby znaleźć miejsca zerowe'
    why: 'Do rozwiązania nierówności $-x^2 + 4x + 5 \ge 0$ potrzebujemy punktów przecięcia paraboli z osią $OX$.'
  - label: 'Podpunkt b) – Wyróżnik $\Delta$ i miejsca zerowe'
    eq: '\Delta = 4^2 - 4 \cdot (-1) \cdot 5 = 16 + 20 = 36'
    note: 'Stąd $\sqrt{\Delta} = 6$.'
    op: 'Obliczamy oba miejsca zerowe paraboli'
    why: 'Korzystamy ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$ dla $b = 4$ i $2a = -2$.'
  - eq: 'x_1 = \frac{-4 - 6}{-2} = 5'
    op: 'Obliczamy drugie miejsce zerowe $x_2$'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-4 + 6}{-2} = -1'
    op: 'Szkicujemy parabolę z ramionami w dół i odczytujemy rozwiązanie nierówności $\ge 0$'
    why: 'Dla $a < 0$ część nad osią lub na osi leży między miejscami zerowymi wraz z końcami (znak $\ge$ daje kółka zamalowane).'
  - label: 'Podpunkt b) – Zbiór rozwiązań nierówności'
    eq: 'x \in [-1;\; 5]'
    op: 'Podpunkt c): sprawdzamy, czy wierzchołek $p = 2$ należy do przedziału $[3; 6]$'
    why: 'Wartość największą i najmniejszą w przedziale domkniętym liczymy na jego krańcach oraz w wierzchołku tylko wtedy, gdy $p$ należy do tego przedziału.'
  - label: 'Podpunkt c) – Kontrola położenia wierzchołka i wartości na krańcach'
    eq: 'p = 2 \notin [3;\; 6]'
    note: 'Ponieważ cały przedział $[3; 6]$ leży na prawo od $p = 2$, funkcja jest na nim malejąca – badamy wyłącznie oba końce.'
    op: 'Obliczamy $f(3)$ na lewym krańcu przedziału'
    why: 'Na lewym krańcu funkcja malejąca przyjmuje największą wartość w tym przedziale.'
  - eq: 'f(3) = -3^2 + 4 \cdot 3 + 5 = 8'
    op: 'Obliczamy $f(6)$ na prawym krańcu przedziału'
    why: 'Na prawym krańcu funkcja malejąca przyjmuje najmniejszą wartość w tym przedziale.'
  - eq: 'f(6) = -6^2 + 4 \cdot 6 + 5 = -7'
result: 'a) $f(x) = -(x - 2)^2 + 9$, $ZW = (-\infty; 9]$, rosnąca w $(-\infty; 2]$, malejąca w $[2; +\infty)$; b) $x \in [-1;\; 5]$; c) $y_{\max} = 8$ (dla $x = 3$) oraz $y_{\min} = -7$ (dla $x = 6$).'
```

```reveal
title: Zadanie 5 – Optymalizacja przychodu ze sprzedaży deskorolek
prompt: 'Sklep sportowy sprzedaje deskorolki po $240\text{ zł}$ za sztukę i w tej cenie sprzedaje $60$ sztuk miesięcznie. Z badań wynika, że każda obniżka ceny o $10\text{ zł}$ zwiększa sprzedaż o $5$ sztuk miesięcznie. Jaką cenę należy ustalić, aby miesięczny przychód był największy, i ile wyniesie?'
hint: 'Oznacz przez $x$ liczbę obniżek o $10\text{ zł}$ ($x \ge 0$). Zapisz cenę jako $240 - 10x$ (musi być dodatnia!), liczbę sztuk jako $60 + 5x$, zbuduj funkcję przychodu $R(x)$ i wyznacz wierzchołek.'
intro: 'Niech $x$ oznacza liczbę obniżek po $10\text{ zł}$. Nowa cena jednej deskorolki to $240 - 10x$ (zł), a liczba sprzedanych sztuk to $60 + 5x$.'
steps:
  - label: 'Krok 1 – Dziedzina praktyczna'
    eq: 'x \ge 0 \quad \text{oraz} \quad 240 - 10x > 0'
    note: 'Z drugiego warunku $x < 24$, więc $D = [0;\; 24)$.'
    op: 'Zapisujemy funkcję przychodu $R(x)$'
    why: 'Miesięczny przychód to iloczyn nowej ceny i nowej liczby sprzedanych deskorolek.'
  - label: 'Krok 2 – Funkcja przychodu $R(x)$'
    eq: 'R(x) = (240 - 10x)(60 + 5x)'
    op: 'Wymnażamy oba nawiasy'
    why: 'Mnożymy każdy wyraz pierwszego czynnika przez każdy wyraz drugiego.'
  - eq: 'R(x) = 14\,400 + 1\,200x - 600x - 50x^2'
    op: 'Redukujemy wyrazy podobne i porządkujemy potęgi $x$'
    why: 'Otrzymujemy postać ogólną ze współczynnikami $a = -50$ oraz $b = 600$.'
  - eq: 'R(x) = -50x^2 + 600x + 14\,400'
    op: 'Wyznaczamy pierwszą współrzędną wierzchołka $p$'
    why: 'Ponieważ $a = -50 < 0$, parabola ma maksimum w wierzchołku.'
  - label: 'Krok 3 – Wierzchołek i sprawdzenie dziedziny'
    eq: 'p = -\frac{600}{2 \cdot (-50)} = 6'
    note: 'Liczba $6$ należy do dziedziny $[0; 24)$ i jest całkowita.'
    op: 'Obliczamy optymalną cenę oraz liczbę sprzedanych sztuk'
    why: 'Wracamy do pytania z treści: podstawiamy $x = 6$ do wzorów na cenę i sprzedaż.'
  - label: 'Krok 4 – Optymalna cena i maksymalny przychód'
    eq: '\text{cena} = 240 - 10 \cdot 6 = 180\text{ zł}'
    note: 'Liczba sprzedanych sztuk wynosi wówczas $60 + 5 \cdot 6 = 90$.'
    op: 'Obliczamy maksymalny miesięczny przychód $R(6)$'
    why: 'Mnożymy optymalną cenę ($180\text{ zł}$) przez liczbę sprzedanych deskorolek ($90$).'
  - eq: 'R(6) = 180 \cdot 90 = 16\,200\text{ zł}'
result: 'Sklep powinien ustalić cenę $180\text{ zł}$ (sprzeda wówczas $90$ sztuk), a największy miesięczny przychód wyniesie $16\,200\text{ zł}$.'
```

## Sprawdź się – test końcowy klasy II

```quiz
title: Przekrojowy sprawdzian wiedzy z klasy II
questions:
  - question: 'Ile wynosi dokładna wartość wyrażenia $\log_2 24 - \log_2 3 + \log_2 4$?'
    options:
      - text: '$3$'
        feedback: 'Liczba $3$ to wartość samej różnicy $\log_2 24 - \log_2 3$ (bo $\log_2 8 = 3$), ale trzeba jeszcze dodać $\log_2 4 = 2$!'
      - text: '$4$'
        feedback: 'Policz krok po kroku: różnica daje $\log_2 8 = 3$, a drugi składnik to $\log_2 4 = 2$, więc suma wynosi $3 + 2 = 5$.'
      - text: '$5$'
        correct: true
      - text: '$8$'
        feedback: 'Uwaga: $\log_2 8$ to wykładnik potęgi dwójki dającej $8$, czyli $3$, a nie samo $8$.'
    explanation: |
      Stosujemy wzory na logarytm ilorazu oraz iloczynu przy wspólnej podstawie $2$:

      $$
      \log_2 24 - \log_2 3 + \log_2 4 = \log_2\left(\frac{24}{3} \cdot 4\right)
      $$

      Obliczamy wyrażenie w nawiasie ($8 \cdot 4 = 32$):

      $$
      \log_2 32 = 5
      $$

      Ponieważ $2^5 = 32$, dokładna wartość wynosi $5$.

  - question: 'Niech $A$ będzie zbiorem rozwiązań nierówności $\lvert x + 3 \rvert < 5$. Który przedział jest równy różnicy $A \setminus [0; +\infty)$?'
    options:
      - text: '$(-8;\; 0]$'
        feedback: 'Uwaga na koniec $0$! Liczba $0$ NALEŻY do odejmowanego przedziału $[0; +\infty)$, więc zostaje wyrzucona – przy zerze musi być nawias otwarty.'
      - text: '$(-8;\; 0)$'
        correct: true
      - text: '$(-2;\; 0)$'
        feedback: 'Sprawdź punkt startowy w $\lvert x + 3 \rvert = \lvert x - (-3) \rvert$: środek to $-3$, nie $+3$, więc $A$ rozciąga się od $-3 - 5 = -8$ do $-3 + 5 = 2$, czyli $A = (-8; 2)$.'
      - text: '$[-8;\; 0)$'
        feedback: 'Nierówność $\lvert x + 3 \rvert < 5$ jest ostra, więc $-8$ nie należy już do samego zbioru $A$.'
    explanation: 'Z nierówności $\lvert x - (-3) \rvert < 5$ dostajemy $A = (-8; 2)$. Odejmując $[0; +\infty)$, usuwamy z $A$ zero oraz wszystkie liczby dodatnie, więc zostaje przedział otwarty $(-8; 0)$.'

  - question: 'Ile rozwiązań w zbiorze liczb rzeczywistych ma równanie $(x^2 + 4)(x^3 - 27) = 0$?'
    options:
      - text: 'Dokładnie $3$'
        feedback: 'Sprawdź pierwszy czynnik: równanie $x^2 + 4 = 0$ daje $x^2 = -4$, więc NIE ma rozwiązań rzeczywistych (kwadrat liczby rzeczywistej nigdy nie jest ujemny)!'
      - text: 'Dokładnie $2$'
        feedback: 'Równanie $x^3 = 27$ ma dokładnie JEDNO rozwiązanie rzeczywiste ($x = 3$, bo $(-3)^3 = -27$), a $x^2 + 4 = 0$ nie ma żadnego.'
      - text: 'Zero (brak rozwiązań)'
        feedback: 'Pierwszy czynnik się nie zeruje, ale iloczyn wynosi zero już wtedy, gdy wyzeruje się DRUGI czynnik: $x^3 - 27 = 0$, skąd $x = 3$.'
      - text: 'Dokładnie $1$'
        correct: true
    explanation: |
      Iloczyn jest równy zeru, gdy wyzeruje się co najmniej jeden czynnik.

      Pierwszy czynnik nie ma rozwiązań rzeczywistych, ponieważ dla każdego $x \in \mathbb{R}$ zachodzi $x^2 \ge 0$:

      $$
      x^2 + 4 = 0
      $$

      Drugi czynnik daje jedno równanie sześcienne:

      $$
      x^3 - 27 = 0
      $$

      $$
      x^3 = 27
      $$

      $$
      x = 3
      $$

      Jedynym rozwiązaniem rzeczywistym równania jest więc $x = 3$.

  - question: 'Wykres funkcji $f(x) = -2(x - 1)^2 + 3$ przesunięto o wektor $\vec{u} = [-3, 2]$, otrzymując wykres funkcji $g$. Jaki jest zbiór wartości funkcji $g$ i równanie jej osi symetrii?'
    options:
      - text: '$ZW_g = (-\infty; 5]$, oś symetrii $x = 4$'
        feedback: 'Pierwsza współrzędna wektora to $-3$ (przesunięcie w LEWO), więc wierzchołek przechodzi z $x = 1$ na $1 + (-3) = -2$, nie na $4$.'
      - text: '$ZW_g = (-\infty; 5]$, oś symetrii $x = -2$'
        correct: true
      - text: '$ZW_g = [5; +\infty)$, oś symetrii $x = -2$'
        feedback: 'Przesunięcie nie odwraca ramion paraboli! Współczynnik $a = -2 < 0$, więc ramiona nadal idą w dół i $5$ jest wartością największą.'
      - text: '$ZW_g = (-\infty; 1]$, oś symetrii $x = -2$'
        feedback: 'Druga współrzędna wektora to $+2$ (w GÓRĘ), więc wierzchołek podnosi się z wysokości $3$ na $3 + 2 = 5$.'
    explanation: 'Funkcja $f$ ma $a = -2 < 0$ i wierzchołek $W_f(1, 3)$. Po przesunięciu o wektor $\vec{u} = [-3, 2]$ nowy wierzchołek trafia do $W_g(1 - 3,\; 3 + 2) = W_g(-2, 5)$. Oś symetrii to $x = -2$, a przy ramionach w dół zbiór wartości to $ZW_g = (-\infty; 5]$.'
```

## Podsumowanie

- **Myśl obrazem, nie samymi regułkami:** przedziały i $\lvert x - a \rvert$ rysuj na osi liczbowej, przesunięcia wykresów sprawdzaj na jednym punkcie kontrolnym, a nierówności kwadratowe czytaj zawsze ze szkicu paraboli.
- **Dziedzina idzie na pierwszy ogień:** w każdym równaniu wymiernym, przy sprawdzaniu wykresu w aplikacji cyfrowej i w zadaniach optymalizacyjnych zawsze zaczynaj od wyznaczenia dozwolonych $x$ i wracaj do nich na końcu.
- **Logarytmy to język wykładników:** pilnuj wspólnej podstawy, wciągaj współczynniki w potęgi i pamiętaj, że suma logarytmów to logarytm iloczynu (nigdy sumy!).
- **Parabola w trzech odsłonach:** wybieraj świadomie postać ogólną, kanoniczną albo iloczynową w zależności od danych i nie gub współczynnika $a$.
- **Wierzchołek na cenzurowanym:** w zadaniach o wartość największą i najmniejszą na przedziale domkniętym oraz w optymalizacji zawsze sprawdzaj, czy $p$ mieści się w dziedzinie zadania!
