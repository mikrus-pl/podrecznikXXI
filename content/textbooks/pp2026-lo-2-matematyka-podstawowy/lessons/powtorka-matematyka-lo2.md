---
title: "Powtórka i sprawdzian: logarytmy, wartość bezwzględna, wielomiany i funkcja kwadratowa"
requirements: ["I.6", "I.7", "I.9", "II.2", "III.1", "III.4", "III.5", "V.7", "V.8", "V.10", "V.12"]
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

W zadaniach egzaminacyjnych i w praktycznych problemach z nauki czy ekonomii działy matematyki rzadko występują osobno. Jedno zadanie potrafi połączyć wyznaczenie dziedziny z równaniem wymiernym albo zapisanie nierówności za pomocą przedziałów liczbowych.

Cały materiał klasy II układa się w cztery powiązane filary, które tworzą spójny zestaw narzędzi do pracy z liczbami, równaniami i wykresami:

1. **Oś liczbowa i wykładniki:** działania na przedziałach, interpretacja wartości bezwzględnej jako odległości na osi oraz prawa działań na logarytmach.
2. **Algebra równań:** rozkład wielomianów na czynniki oraz równania wymierne, w których punktem wyjścia jest zawsze dziedzina.
3. **Geometria wykresów:** przesuwanie dowolnego wykresu o wektor $[a, b]$ z zachowaniem poprawnych znaków.
4. **Funkcja kwadratowa w praktyce:** trzy postacie wzoru, wierzchołek i symetria, nierówności odczytywane z wykresu oraz zadania optymalizacyjne.

Ta powtórka pozwala połączyć wszystkie cztery filary w jedną czytelną mapę i wyeliminować najczęstsze błędy przed sprawdzianem.

```recap
title: Szybki powrót do kluczowych lekcji klasy II
prompt: Jeśli podczas powtórki któryś z czterech filarów wymaga dokładniejszego odświeżenia, otwórz odpowiednią lekcję w panelu bocznym.
tabs:
  - label: Przedziały liczbowe
    text: 'Suma ($A \cup B$), część wspólna ($A \cap B$) i różnica ($A \setminus B$) przedziałów na osi liczbowej oraz zasada sprawdzania punktów granicznych.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Otwórz lekcję o działaniach na przedziałach
  - label: Prawa logarytmów
    text: 'Logarytm iloczynu, ilorazu i potęgi przy tej samej podstawie – zawsze z pamięcią o dodatniości liczby logarytmowanej.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: Otwórz lekcję o prawach działań na logarytmach
  - label: Równania wymierne
    text: 'Wyznaczanie dziedziny z mianowników, mnożenie na krzyż i odrzucanie rozwiązań, które nie należą do dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
  - label: Funkcja kwadratowa
    text: 'Postać ogólna, kanoniczna i iloczynowa paraboli, wzory na wierzchołek oraz dobór najwygodniejszej postaci do danych z zadania.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Otwórz lekcję o trzech postaciach paraboli
```

## Mapa wzorów, intuicji i pułapek klasy II

| Dział | Kluczowe wzory i reguły | Główna idea | Najczęstsza pułapka |
| :--- | :--- | :--- | :--- |
| **Przedziały** | $A \cup B$ (suma), $A \cap B$ (część wspólna), $A \setminus B$ (różnica) | Rysuj oba zbiory na jednej osi na dwóch poziomach. | W różnicy $A \setminus B$ koniec zbioru $B$ leżący w $A$ zmienia nawias: koniec domknięty w $B$ znika (staje się otwarty), a otwarty zostaje (staje się domknięty). |
| **Wartość bezwzględna** | $\lvert x - a \rvert = r$, $\lvert x - a \rvert < r$, $\lvert x - a \rvert \ge r$ | $\lvert x - a \rvert$ to **odległość** punktu $x$ od punktu startowego $a$ na osi. | W zapisie $\lvert x + 3 \rvert$ punktem startowym jest $a = -3$ (bo $x + 3 = x - (-3)$), a nie $+3$. |
| **Prawa logarytmów** | $\log_a(xy) = \log_a x + \log_a y$, $\log_a\frac{x}{y} = \log_a x - \log_a y$, $\log_a(x^k) = k\log_a x$ ($a > 0$, $a \neq 1$, $x, y > 0$) | Logarytm to **wykładnik potęgi** – zamienia mnożenie liczb na dodawanie wykładników. | $\log_a(x + y) \neq \log_a x + \log_a y$. Pilnuj założeń ($x, y > 0$) i nie łącz logarytmów o różnych podstawach. |
| **Równania wielomianowe** | $W(x) = 0$ w postaci iloczynowej; $x^2 - a = 0$ vs $x^3 - b = 0$ | Iloczyn wynosi zero dokładnie wtedy, gdy co najmniej jeden czynnik wynosi zero. | Gubienie $x = 0$ po wyłączeniu $x$ oraz mylenie $x^2 = -4$ (brak rozwiązań) z $x^3 = -8$ ($x = -2$). |
| **Równania wymierne** | $\frac{W_1(x)}{V_1(x)} = \frac{W_2(x)}{V_2(x)}$ | Najpierw wyklucz liczby zerujące mianowniki (wyznacz dziedzinę), potem mnóż na krzyż. | Brak sprawdzenia, czy obliczone $x$ należy do dziedziny – grozi przyjęciem **pierwiastka obcego** (liczby zerującej mianownik). |
| **Przesuwanie wykresu** | $g(x) = f(x - a) + b$, **wektor przesunięcia** $\vec{u} = [a, b]$ | Liczba poza nawiasem ($+b$) przesuwa wykres w pionie zgodnie ze znakiem, a w nawiasie ($x - a$) w poziomie – odwrotnie do znaku. | Mylenie kierunku przesunięcia poziomego oraz zakładanie, że ruch w pionie nie zmienia miejsc zerowych. |
| **Funkcja kwadratowa** | Ogólna $ax^2 + bx + c$, kanoniczna $a(x - p)^2 + q$, iloczynowa $a(x - x_1)(x - x_2)$ | $p = -\frac{b}{2a}$ oraz $p = \frac{x_1 + x_2}{2}$, $q = f(p)$; nierówności odczytuj zawsze ze szkicu paraboli. | Gubienie $a$ przed nawiasem, używanie $q$ mimo że $p$ wypada poza przedziałem oraz mylenie $\Delta < 0$ z brakiem rozwiązań nierówności. |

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
    text: 'Krótki szkic osi liczbowej (przy przedziałach i wartości bezwzględnej) albo szkic paraboli (przy nierównościach oraz szukaniu wartości największej i najmniejszej) eliminuje większość błędów znakowych.'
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
idea: '$\lvert x - a \rvert$ to odległość liczby $x$ od $a$ na osi. Najpierw zamieniamy oba warunki na przedziały (środek i promień), a potem część wspólną i różnicę odczytujemy z jednej osi.'
parts:
  - label: 'a) zbiór $A$'
    task: '\lvert x - 2 \rvert \le 3'
    idea: 'Liczby odległe od $2$ o co najwyżej $3$ leżą między $2 - 3$ a $2 + 3$ – razem z końcami, bo znak $\le$ dopuszcza równość.'
    steps:
      - eq: '2 - 3 = -1, \qquad 2 + 3 = 5'
    final: 'A = [-1;\; 5]'
  - label: 'b) zbiór $B$'
    task: '\lvert x + 1 \rvert > 2'
    idea: '$x + 1 = x - (-1)$, więc to odległość od $-1$. Szukamy liczb dalej niż $2$ od $-1$: na zewnątrz odcinka, bez końców, bo znak $>$ jest ostry.'
    steps:
      - eq: '-1 - 2 = -3, \qquad -1 + 2 = 1'
    final: 'B = (-\infty;\; -3) \cup (1;\; +\infty)'
  - label: 'c) część wspólna'
    task: 'A \cap B'
    idea: 'Część wspólna to liczby należące do obu zbiorów naraz. Lewa półprosta $B$ kończy się przed $-3$, więc nie sięga do $A = [-1; 5]$. Prawa zaczyna się za $1$ i pokrywa się z $A$ aż do $5$. Liczba $1$ nie należy do $B$ (koniec otwarty), a $5$ należy do obu zbiorów.'
    final: 'A \cap B = (1;\; 5]'
  - label: 'd) różnica'
    task: 'A \setminus B'
    idea: 'Różnica to liczby z $A$, które nie należą do $B$. Z $[-1; 5]$ wyrzucamy część wspólną z $B$, czyli $(1; 5]$. Liczba $1$ należy do $A$, ale nie do $B$ – zostaje, więc nawias przy niej jest domknięty.'
    final: 'A \setminus B = [-1;\; 1]'
```

```reveal
title: Zadanie 2 – Wszystkie trzy prawa działań na logarytmach
prompt: 'Oblicz dokładną wartość wyrażenia $W = \log_3 18 + 2\log_3 \sqrt{6} - \log_3 4$.'
hint: 'Najpierw użyj prawa logarytmu potęgi, żeby wciągnąć dwójkę sprzed drugiego logarytmu do wykładnika: $2\log_3 \sqrt{6} = \log_3\bigl((\sqrt{6})^2\bigr)$. Potem połącz wszystko w jeden logarytm o podstawie $3$.'
idea: 'Wszystkie logarytmy mają podstawę $3$, więc całość zwiniemy w jeden logarytm. Najpierw usuwamy liczbę $2$ sprzed logarytmu (prawo potęgi), potem sumę zamieniamy na logarytm iloczynu, a różnicę – na logarytm ilorazu.'
steps:
  - eq: 'W = \log_3 18 + 2\log_3 \sqrt{6} - \log_3 4'
    op: 'Wciągamy $2$ do wykładnika: $r\log_a x = \log_a(x^r)$'
    why: 'Wzory na sumę i różnicę logarytmów działają tylko dla logarytmów bez liczby z przodu. A $2\log_3 \sqrt{6} = \log_3 \sqrt{6} + \log_3 \sqrt{6} = \log_3(\sqrt{6} \cdot \sqrt{6})$.'
  - eq: 'W = \log_3 18 + \log_3\bigl((\sqrt{6})^2\bigr) - \log_3 4'
    op: 'Liczymy $(\sqrt{6})^2 = 6$'
    why: '$\sqrt{6}$ to liczba, która podniesiona do kwadratu daje $6$ – kwadrat i pierwiastek się znoszą.'
  - eq: 'W = \log_3 18 + \log_3 6 - \log_3 4'
    op: 'Zwijamy sumę w logarytm iloczynu: $18 \cdot 6 = 108$'
    why: 'Przy mnożeniu potęg trójki wykładniki się dodają – dlatego suma logarytmów to logarytm iloczynu.'
  - eq: 'W = \log_3 108 - \log_3 4'
    op: 'Zwijamy różnicę w logarytm ilorazu'
    why: 'Odjęcie wykładników odpowiada podzieleniu liczb.'
  - eq: 'W = \log_3\left(\frac{108}{4}\right) = \log_3 27'
    op: 'Szukamy wykładnika: $3^3 = 27$'
final: 'W = 3'
```

```reveal
title: Zadanie 3 – Równanie wielomianowe i równanie wymierne z pułapką
prompt: 'Rozwiąż równania: a) $(x^3 - 5x)(x^3 + 8) = 0$, b) $\frac{x + 4}{x - 2} = \frac{3x + 2}{2x - 4}$.'
hint: 'W podpunkcie a) wyłącz $x$ przed nawias z pierwszego czynnika i pamiętaj, że $x^3 = -8$ ma dokładnie jedno rozwiązanie. W podpunkcie b) zacznij bezwzględnie od dziedziny i na końcu sprawdź, czy nie pojawił się pierwiastek obcy!'
parts:
  - label: 'a)'
    task: '(x^3 - 5x)(x^3 + 8) = 0'
    idea: 'Iloczyn jest zerem wtedy i tylko wtedy, gdy któryś czynnik jest zerem. Rozkładamy więc lewą stronę na jak najprostsze czynniki i każdy przyrównujemy do zera.'
    steps:
      - eq: '(x^3 - 5x)(x^3 + 8) = 0'
        op: 'Wyłączamy $x$ przed nawias w pierwszym czynniku'
        why: 'Oba wyrazy zawierają $x$: $x^3 = x \cdot x^2$ oraz $5x = x \cdot 5$.'
      - eq: 'x(x^2 - 5)(x^3 + 8) = 0'
        op: 'Przyrównujemy każdy z trzech czynników do zera'
        why: 'Mnożenie liczb różnych od zera nigdy nie daje zera – więc któryś czynnik musi być zerem. Pierwszy daje od razu $x = 0$.'
      - eq: 'x^2 = 5'
        note: 'Stąd $x = -\sqrt{5}$ lub $x = \sqrt{5}$ – zarówno liczba dodatnia, jak i ujemna podniesiona do kwadratu daje wynik dodatni.'
        op: 'Trzeci czynnik: $x^3 + 8 = 0$'
        why: 'Trzecia potęga zachowuje znak liczby, więc równanie sześcienne (z $x^3$) postaci $x^3 = -8$ ma dokładnie jedno rozwiązanie rzeczywiste.'
      - eq: 'x^3 = -8'
        note: 'Stąd $x = \sqrt[3]{-8} = -2$, bo $(-2)^3 = -8$.'
    final: 'x \in \{-\sqrt{5},\; -2,\; 0,\; \sqrt{5}\}'
  - label: 'b)'
    task: '\frac{x + 4}{x - 2} = \frac{3x + 2}{2x - 4}'
    idea: 'Najpierw dziedzina – mianowniki nie mogą być zerem. Potem mnożymy „na krzyż”, rozwiązujemy równanie kwadratowe i odrzucamy kandydatów spoza dziedziny.'
    steps:
      - text: 'Mianowniki: $x - 2 \neq 0$ oraz $2x - 4 \neq 0$. Oba warunki dają $x \neq 2$, czyli $D = \mathbb{R} \setminus \{2\}$.'
        eq: '\frac{x + 4}{x - 2} = \frac{3x + 2}{2x - 4}'
        op: 'Mnożymy na krzyż'
        why: 'To mnożenie obu stron przez oba mianowniki – wolno, bo w dziedzinie są różne od zera. Każdy mianownik skraca się po swojej stronie i trafia jako czynnik na drugą.'
      - eq: '(x + 4)(2x - 4) = (3x + 2)(x - 2)'
        op: 'Wymnażamy nawiasy po obu stronach'
        why: 'Każdy wyraz pierwszego nawiasu razy każdy wyraz drugiego: po lewej $2x^2 - 4x + 8x - 16$, po prawej $3x^2 - 6x + 2x - 4$.'
      - eq: '2x^2 + 4x - 16 = 3x^2 - 4x - 4'
        op: 'Przenosimy wszystkie wyrazy na prawą stronę'
        why: 'Odejmujemy $2x^2 + 4x - 16$ od obu stron. Po prawej jest więcej $x^2$, więc tam współczynnik przy $x^2$ zostanie dodatni.'
      - eq: 'x^2 - 8x + 12 = 0'
        op: 'Rozkładamy trójmian: szukamy liczb o sumie $8$ i iloczynie $12$'
        why: 'Skoro $(x - m)(x - n) = x^2 - (m + n)x + mn$, to potrzebne są liczby $m$, $n$ o sumie $8$ i iloczynie $12$ – pasują $2$ i $6$.'
      - eq: '(x - 2)(x - 6) = 0'
        op: 'Kandydaci: $x = 2$ i $x = 6$ – sprawdzamy dziedzinę'
        why: '$x = 2$ zeruje mianowniki – to pierwiastek obcy, który wkradł się przy mnożeniu przez wyrażenia równe dla niego zeru. $x = 6$ należy do $D$ (obie strony wynoszą wtedy $\frac{5}{2}$).'
    final: 'x = 6'
answer: |
  *Ciekawostka do podpunktu b):* gdyby od razu zauważyć, że $2x - 4 = 2(x - 2)$, i pomnożyć obie strony przez wspólny mianownik $2(x - 2)$, dostalibyśmy bezpośrednio równanie liniowe $2(x + 4) = 3x + 2$, a stąd $x = 6$ bez fałszywego kandydata $x = 2$!
```

```reveal
title: Zadanie 4 – Kompleksowa analiza paraboli i nierówność kwadratowa
prompt: 'Dana jest funkcja kwadratowa $f(x) = -x^2 + 4x + 5$. a) Zapisz ją w postaci kanonicznej, podaj zbiór wartości i przedziały monotoniczności. b) Rozwiąż nierówność $f(x) \ge 0$. c) Wyznacz najmniejszą i największą wartość funkcji $f$ w przedziale domkniętym $[3; 6]$.'
hint: 'Oblicz $p = -\frac{b}{2a}$ i $q = f(p)$. W podpunkcie b) narysuj parabolę z ramionami w dół. W podpunkcie c) sprawdź koniecznie, czy $p$ należy do $[3; 6]$!'
intro: 'Odczytujemy współczynniki: $a = -1 < 0$ (ramiona w dół), $b = 4$, $c = 5$.'
idea: 'Wszystko czytamy z jednej paraboli z ramionami w dół. Wierzchołek daje postać kanoniczną, zbiór wartości i monotoniczność; miejsca zerowe – rozwiązanie nierówności; a położenie wierzchołka względem przedziału – wartości skrajne.'
parts:
  - label: 'a) postać kanoniczna, zbiór wartości, monotoniczność'
    task: 'f(x) = a(x - p)^2 + q'
    steps:
      - eq: 'p = -\frac{4}{2 \cdot (-1)} = 2'
        op: 'Liczymy $q = f(2)$'
        why: 'Wierzchołek leży na wykresie, więc $q$ to wartość funkcji w $p$. Uwaga: $-2^2 = -4$, bo potęgę liczymy przed minusem, który przed nią stoi.'
      - eq: 'q = -2^2 + 4 \cdot 2 + 5 = 9'
        note: 'Wierzchołek paraboli to $W(2, 9)$. **Monotoniczność** (przedziały wzrostu i spadku wartości): na lewo od wierzchołka funkcja rośnie w $(-\infty; 2]$, a na prawo maleje w $[2; +\infty)$.'
        op: 'Wstawiamy $a = -1$, $p = 2$, $q = 9$ i odczytujemy zbiór wartości ($ZW$)'
        why: 'Zbiór wartości ($ZW$) to wszystkie wartości $y$ przyjmowane przez funkcję. Kwadrat $(x - 2)^2$ jest nieujemny, więc $-(x - 2)^2 \le 0$ i $f(x) \le 9$. Wartość $9$ funkcja osiąga w wierzchołku, a ramiona schodzą w dół bez ograniczenia.'
    final: 'f(x) = -(x - 2)^2 + 9, \quad ZW = (-\infty;\; 9]'
  - label: 'b) nierówność $f(x) \ge 0$'
    task: '-x^2 + 4x + 5 \ge 0'
    idea: 'Pytamy, gdzie parabola leży nad osią $x$ albo na niej. Potrzebne są miejsca zerowe; ramiona idą w dół, więc nad osią jest środek wykresu.'
    steps:
      - eq: '\Delta = 4^2 - 4 \cdot (-1) \cdot 5 = 16 + 20 = 36'
        op: '$\sqrt{\Delta} = 6$ – liczymy miejsca zerowe; w mianowniku $2a = -2$'
        why: '$-4 \cdot (-1) \cdot 5 = +20$ – dwa minusy dają plus. Ujemny mianownik zmienia znaki ułamków, więc $x_1$ wyjdzie większe od $x_2$.'
      - eq: 'x_1 = \frac{-4 - 6}{-2} = 5'
        op: 'Teraz z plusem przed $\sqrt{\Delta}$'
      - eq: 'x_2 = \frac{-4 + 6}{-2} = -1'
        op: 'Odczytujemy ze szkicu część nad osią albo na niej'
        why: 'Ramiona w dół – nad oś wystaje tylko środek, między $-1$ a $5$. Znak $\ge$ dopuszcza zero, więc końce należą do rozwiązania.'
    final: 'x \in [-1;\; 5]'
  - label: 'c) wartości skrajne w $[3; 6]$'
    task: 'x \in [3;\; 6]'
    idea: 'Najpierw sprawdzamy, gdzie leży wierzchołek. Jeśli poza przedziałem, funkcja jest na całym przedziale monotoniczna – wartości skrajne leżą na jego końcach.'
    steps:
      - eq: 'p = 2 \notin [3;\; 6]'
        op: 'Przedział leży na prawo od wierzchołka – liczymy wartości na końcach'
        why: 'Na prawo od szczytu parabola z ramionami w dół tylko opada. Największa wartość jest więc na lewym końcu ($x = 3$), a najmniejsza – na prawym ($x = 6$).'
      - eq: 'f(3) = -3^2 + 4 \cdot 3 + 5 = 8'
        op: 'Teraz prawy koniec'
      - eq: 'f(6) = -6^2 + 4 \cdot 6 + 5 = -7'
    final: 'y_{\max} = f(3) = 8, \quad y_{\min} = f(6) = -7'
```

```reveal
title: Zadanie 5 – Optymalizacja przychodu ze sprzedaży deskorolek
prompt: 'Sklep sportowy sprzedaje deskorolki po $240\text{ zł}$ za sztukę i w tej cenie sprzedaje $60$ sztuk miesięcznie. Z badań wynika, że każda obniżka ceny o $10\text{ zł}$ zwiększa sprzedaż o $5$ sztuk miesięcznie. Jaką cenę należy ustalić, aby miesięczny przychód był największy, i ile wyniesie?'
hint: 'Oznacz przez $x$ liczbę obniżek o $10\text{ zł}$ ($x \ge 0$). Zapisz cenę jako $240 - 10x$ (musi być dodatnia!), liczbę sztuk jako $60 + 5x$, zbuduj funkcję przychodu $R(x)$ i wyznacz wierzchołek.'
intro: 'Niech $x$ oznacza liczbę obniżek po $10\text{ zł}$. Nowa cena jednej deskorolki to $240 - 10x$ (zł), a liczba sprzedanych sztuk to $60 + 5x$.'
idea: 'Przychód to cena razy liczba sprzedanych sztuk. Obniżki zmniejszają cenę, ale zwiększają sprzedaż – iloczyn takich dwóch nawiasów daje parabolę z ramionami w dół, z maksimum w wierzchołku. Pytanie dotyczy ceny, a nie liczby obniżek $x$.'
steps:
  - eq: 'x \ge 0 \quad \text{oraz} \quad 240 - 10x > 0'
    note: 'Z drugiego warunku $x < 24$, więc $D = [0;\; 24)$.'
    op: 'Zapisujemy przychód: cena razy liczba sprzedanych sztuk'
  - eq: 'R(x) = (240 - 10x)(60 + 5x)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $240 \cdot 60$, $240 \cdot 5x$, $(-10x) \cdot 60$ i $(-10x) \cdot 5x$.'
  - eq: 'R(x) = 14\,400 + 1\,200x - 600x - 50x^2'
    op: 'Redukujemy wyrazy podobne: $1\,200x - 600x = 600x$'
  - eq: 'R(x) = -50x^2 + 600x + 14\,400'
    op: 'Liczymy $p = -\frac{b}{2a}$'
    why: '$a = -50 < 0$ – ramiona w dół, więc największy przychód jest w wierzchołku.'
  - eq: 'p = -\frac{600}{2 \cdot (-50)} = 6'
    note: 'Liczba $6$ należy do dziedziny $[0; 24)$ i jest całkowita.'
    op: 'Liczymy cenę po $6$ obniżkach'
    why: 'Pytanie dotyczy ceny – wstawiamy $x = 6$ do wyrażenia na cenę.'
  - eq: '\text{cena} = 240 - 10 \cdot 6 = 180\text{ zł}'
    note: 'Liczba sprzedanych sztuk wynosi wówczas $60 + 5 \cdot 6 = 90$.'
    op: 'Przychód to cena razy liczba sprzedanych sztuk'
final: 'R(6) = 180 \cdot 90 = 16\,200\text{ zł}'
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
- **Dziedzina zawsze na początku:** w każdym równaniu wymiernym oraz w zadaniach optymalizacyjnych zacznij od wyznaczenia dozwolonych wartości $x$ i wróć do nich na końcu rozwiązania.
- **Logarytmy to język wykładników:** pilnuj wspólnej podstawy, wciągaj współczynniki w potęgi i pamiętaj, że suma logarytmów to logarytm iloczynu, a nie sumy.
- **Parabola w trzech postaciach:** wybieraj świadomie postać ogólną, kanoniczną albo iloczynową w zależności od danych i nie gub współczynnika $a$.
- **Zawsze sprawdzaj położenie wierzchołka:** w zadaniach o wartość największą i najmniejszą na przedziale domkniętym oraz w optymalizacji upewnij się, czy $p$ należy do dziedziny zadania.
