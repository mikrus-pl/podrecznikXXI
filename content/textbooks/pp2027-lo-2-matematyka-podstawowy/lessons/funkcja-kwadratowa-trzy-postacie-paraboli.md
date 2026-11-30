---
title: "Funkcja kwadratowa: postać ogólna, kanoniczna i iloczynowa – trzy okulary na tę samą parabolę"
requirements: ["III.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym różnią się postać ogólna, kanoniczna i iloczynowa tej samej funkcji kwadratowej i co każda z nich pokazuje bez żadnych obliczeń,
  - wyprowadzisz intuicyjnie i algebraicznie wzory na współrzędne wierzchołka $p = -\frac{b}{2a} = \frac{x_1 + x_2}{2}$ oraz $q = f(p) = -\frac{\Delta}{4a}$,
  - sprawnie zamienisz wzór funkcji kwadratowej z jednej postaci na pozostałe dwie (o ile postać iloczynowa istnieje),
  - dobierzesz najwygodniejszą postać wzoru, aby wyznaczyć funkcję kwadratową na podstawie danych z zadania.
keywords: [funkcja kwadratowa, parabola, postać ogólna, postać kanoniczna, postać iloczynowa, wyróżnik delta, wierzchołek paraboli, miejsca zerowe]
---

## Trzy wzory, jedna parabola

Spójrz na te trzy wzory:

1. $f(x) = 2x^2 - 8x + 6$
2. $f(x) = 2(x - 2)^2 - 2$
3. $f(x) = 2(x - 1)(x - 3)$

Na pierwszy rzut oka wyglądają jak trzy różne funkcje. Podstawmy jednak do każdej z nich tę samą liczbę, na przykład $x = 0$:
- w pierwszym wzorze: $2 \cdot 0^2 - 8 \cdot 0 + 6 = 6$,
- w drugim wzorze: $2(0 - 2)^2 - 2 = 2 \cdot 4 - 2 = 6$,
- w trzecim wzorze: $2(0 - 1)(0 - 3) = 2 \cdot 3 = 6$.

A dla $x = 2$? Pierwszy daje $2 \cdot 4 - 16 + 6 = -2$, drugi daje $2 \cdot 0^2 - 2 = -2$, a trzeci daje $2 \cdot 1 \cdot (-1) = -2$. To nie przypadek! Jeśli w drugim i trzecim wzorze wymnożysz nawiasy, w obu przypadkach otrzymasz dokładnie $2x^2 - 8x + 6$:

$$
2(x - 2)^2 - 2 = 2(x^2 - 4x + 4) - 2 = 2x^2 - 8x + 8 - 2 = 2x^2 - 8x + 6
$$

$$
2(x - 1)(x - 3) = 2(x^2 - 4x + 3) = 2x^2 - 8x + 6
$$

Wszystkie trzy wzory opisują **dokładnie tę samą funkcję kwadratową** i rysują w układzie współrzędnych tę samą **parabolę**. Po co więc zapisywać ją aż na trzy sposoby?

## Głębokie dlaczego: trzy pary okularów na tę samą parabolę

Każdy zapis działa jak inne okulary: bez żadnego liczenia odsłania inną kluczową cechę wykresu. Zanim przymierzymy wszystkie trzy pary, zapiszmy ścisłą definicję funkcji kwadratowej.

```callout
kind: definicja
title: Funkcja kwadratowa
text: '**Funkcją kwadratową** nazywamy funkcję określoną wzorem $f(x) = ax^2 + bx + c$, gdzie $a, b, c \in \mathbb{R}$ oraz **$a \neq 0$**. Warunek $a \neq 0$ jest niezbędny, ponieważ dla $a = 0$ wyraz $x^2$ znika i zostaje funkcja liniowa $f(x) = bx + c$, której wykresem jest prosta, a nie parabola.'
```

```scene
model: matematyka/parabola-i-delta
title: Jedna parabola, trzy informacje
caption: 'Wykres y = ax² + bx + c z suwakami. Kliknij punkt na osi y, wierzchołek albo miejsca zerowe – każdą z tych rzeczy pokazuje inna postać wzoru.'
height: 480
params: { a: 2, b: -8, c: 6 }
controls:
  - { id: a, label: a, type: slider, min: -3, max: 3, step: 0.5, value: 2 }
  - { id: b, label: b, type: slider, min: -12, max: 12, step: 1, value: -8 }
  - { id: c, label: c, type: slider, min: -12, max: 12, step: 1, value: 6 }
steps:
  - title: 'Postać ogólna: punkt (0, c)'
    text: 'Dla $f(x) = 2x^2 - 8x + 6$ podstawienie $x = 0$ zostawia samo $c$: wykres przecina oś $y$ w $(0, 6)$. Współczynnik $a = 2 > 0$ – ramiona w górę.'
    focus: wyraz-wolny
    state: { a: 2, b: -8, c: 6 }
  - title: 'Postać kanoniczna: wierzchołek'
    text: 'Ta sama parabola to $2(x - 2)^2 - 2$ – parabola $y = 2x^2$ przesunięta o $[2, -2]$. Wierzchołek $W(2, -2)$ widać bez liczenia.'
    focus: wierzcholek
    state: { a: 2, b: -8, c: 6 }
  - title: 'Postać iloczynowa: miejsca zerowe'
    text: 'I jeszcze raz ta sama parabola: $2(x - 1)(x - 3)$. Iloczyn jest zerem dla $x = 1$ i $x = 3$ – tu wykres przecina oś $x$.'
    focus: miejsca-zerowe
    state: { a: 2, b: -8, c: 6 }
  - title: Wierzchołek w połowie drogi
    text: 'Oś symetrii leży pośrodku miejsc zerowych: $p = \frac{1 + 3}{2} = 2 = -\frac{-8}{2 \cdot 2}$. Pierwiastki z delty po obu stronach się znoszą.'
    focus: os-symetrii
    state: { a: 2, b: -8, c: 6 }
  - title: 'Przykład 1: a = −1'
    text: '$-x^2 + 6x - 5 = -(x - 3)^2 + 4 = -(x - 1)(x - 5)$. Ramiona w dół; minus z przodu stoi we wszystkich trzech postaciach.'
    focus: parabola
    state: { a: -1, b: 6, c: -5 }
  - title: 'Gdy Δ < 0'
    text: '$x^2 - 4x + 5 = (x - 2)^2 + 1$: wierzchołek nad osią, ramiona w górę – parabola nie dotyka osi $x$. Postać ogólna i kanoniczna są, iloczynowej nie ma.'
    focus: delta
    state: { a: 1, b: -4, c: 5 }
parts:
  - id: parabola
    name: Parabola
    text: 'Wykres funkcji kwadratowej – ta sama krzywa niezależnie od postaci wzoru.'
  - id: wyraz-wolny
    name: 'Punkt (0, c)'
    text: 'Przecięcie z osią $y$ – widać je w postaci ogólnej.'
  - id: wierzcholek
    name: 'Wierzchołek W(p, q)'
    text: 'Widać go w postaci kanonicznej $a(x - p)^2 + q$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Widać je w postaci iloczynowej $a(x - x_1)(x - x_2)$ – o ile $\Delta \ge 0$.'
  - id: os-symetrii
    name: Oś symetrii
    text: 'Prosta $x = p$, dokładnie w połowie między miejscami zerowymi.'
  - id: delta
    name: Wyróżnik
    text: '$\Delta = b^2 - 4ac$ mówi, czy postać iloczynowa istnieje.'
```

Zobacz teraz, co od razu „widzi” każda z trzech postaci na naszym przykładzie $f(x) = 2x^2 - 8x + 6$:

- **Okulary 1 – postać ogólna $f(x) = ax^2 + bx + c$:**
  - Widzisz od razu współczynnik $a = 2 > 0$, więc wiesz, że ramiona paraboli idą **w górę**.
  - Podstawienie $x = 0$ zeruje $ax^2$ i $bx$, więc od razu widzisz **punkt przecięcia z osią $OY$**: $(0, c)$, tutaj $(0, 6)$.
  - Wygodna także do liczenia wyróżnika $\Delta = b^2 - 4ac$.

- **Okulary 2 – postać kanoniczna $f(x) = a(x - p)^2 + q$:**
  - Z poprzedniej lekcji wiesz już, że wykres $y = a(x - p)^2 + q$ to zwykła parabola $y = ax^2$ (z wierzchołkiem w $(0, 0)$) przesunięta o wektor $\vec{u} = [p, q]$!
  - Dlatego bez żadnego rachunku widzisz **wierzchołek paraboli $W(p, q)$**, jej oś symetrii $x = p$ oraz zbiór wartości!
  - W zapisie $f(x) = 2(x - 2)^2 - 2$ od razu odczytujesz: $W(2, -2)$ oraz najmniejszą wartość równą $-2$.

- **Okulary 3 – postać iloczynowa $f(x) = a(x - x_1)(x - x_2)$:**
  - Kiedy iloczyn $a(x - x_1)(x - x_2)$ wynosi zero? Skoro $a \neq 0$, to dokładnie wtedy, gdy któryś nawias jest zerem: $x - x_1 = 0$ albo $x - x_2 = 0$.
  - Dlatego od razu widzisz **miejsca zerowe** $x_1$ i $x_2$! W zapisie $f(x) = 2(x - 1)(x - 3)$ natychmiast odczytujesz miejsca zerowe: $x_1 = 1$ oraz $x_2 = 3$.

| Postać | Wzór | Kiedy istnieje? | Co odczytujesz bez liczenia? |
| :--- | :--- | :--- | :--- |
| **Ogólna** | $f(x) = ax^2 + bx + c$ | Zawsze | Kierunek ramion ($a$), przecięcie z osią $OY$: $(0, c)$ |
| **Kanoniczna** | $f(x) = a(x - p)^2 + q$ | Zawsze | Kierunek ramion ($a$), wierzchołek $W(p, q)$, zbiór wartości |
| **Iloczynowa** | $f(x) = a(x - x_1)(x - x_2)$ | Tylko gdy $\Delta \ge 0$ | Kierunek ramion ($a$), miejsca zerowe $x_1, x_2$ (gdy $\Delta = 0$: $a(x - x_0)^2$) |

*(Gdy $\Delta = 0$, oba miejsca zerowe zbiegają się w jeden punkt $x_1 = x_2 = x_0$, więc oba nawiasy są identyczne: $f(x) = a(x - x_0)(x - x_0) = a(x - x_0)^2$. Wtedy postać iloczynowa pokrywa się z kanoniczną, w której $q = 0$.)*

```callout
kind: zapamietaj
title: Współczynnik a jest łącznikiem wszystkich trzech postaci
text: 'Zauważ, że **ta sama liczba $a$** stoi na samym początku w postaci ogólnej, kanonicznej i iloczynowej! To najczęstszy błąd na kartkówkach: podczas zamiany postaci ogólnej np. $2x^2 - 8x + 6$ na iloczynową lub kanoniczną nie wolno zgubić dwójki przed nawiasem.'
```

```callout
kind: uwaga
title: Kiedy postać iloczynowa NIE istnieje?
text: 'Jeśli $\Delta < 0$, parabola nie ma żadnego punktu wspólnego z osią $OX$ (wisi w całości nad nią albo pod nią). Skoro nie ma rzeczywistych miejsc zerowych $x_1, x_2$, to **nie da się jej zapisać w postaci iloczynowej** w zbiorze liczb rzeczywistych. Natomiast postać ogólna i kanoniczna istnieją dla **każdej** funkcji kwadratowej!'
```

## Skąd się biorą wzory na p i q? Dwa dowody, które wszystko rozjaśniają

W szkole często podaje się wzory $p = -\frac{b}{2a}$ i $q = -\frac{\Delta}{4a}$ do wykucia na pamięć. A przecież oba wynikają z dwóch bardzo prostych pomysłów!

### 1. Intuicja z symetrii paraboli (gdy istnieją miejsca zerowe)

Parabola jest symetryczna jak skrzydła motyla: jeśli przecina oś $OX$ w punktach $x_1$ i $x_2$, to jej wierzchołek musi leżeć **dokładnie w połowie drogi** między nimi, czyli w ich średniej arytmetycznej:

$$
p = \frac{x_1 + x_2}{2}
$$

Podstawmy tu znane wzory na pierwiastki $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$. Zobacz, co dzieje się z niewygodnymi pierwiastkami z delty:

$$
p = \frac{\frac{-b - \sqrt{\Delta}}{2a} + \frac{-b + \sqrt{\Delta}}{2a}}{2} = \frac{\frac{-2b}{2a}}{2} = \frac{-\frac{b}{a}}{2} = -\frac{b}{2a}
$$

Pierwiastki $-\sqrt{\Delta}$ i $+\sqrt{\Delta}$ znoszą się całkowicie! Sprawdźmy to na naszym pierwszym przykładzie $f(x) = 2x^2 - 8x + 6$, gdzie $x_1 = 1$ i $x_2 = 3$: środek między nimi to $\frac{1 + 3}{2} = 2$, a ze wzoru mamy $p = -\frac{-8}{2 \cdot 2} = \frac{8}{4} = 2$.

### 2. Dowód algebraiczny (działa nawet wtedy, gdy Δ < 0!)

Rozwińmy postać kanoniczną ze wzoru skróconego mnożenia $(x - p)^2 = x^2 - 2px + p^2$:

$$
a(x - p)^2 + q = a(x^2 - 2px + p^2) + q = ax^2 - 2apx + (ap^2 + q)
$$

Skoro to ma być ten sam wielomian co $ax^2 + bx + c$ dla każdego $x \in \mathbb{R}$, to z równości wielomianów wynika, że współczynniki przy tych samych potęgach $x$ muszą być identyczne:
- przy $x$: $-2ap = b \implies p = -\frac{b}{2a}$,
- wyraz wolny: $ap^2 + q = c \implies q = c - ap^2$.

Gdy podstawimy $p = -\frac{b}{2a}$ do $q = c - ap^2$:

$$
q = c - a \cdot \frac{b^2}{4a^2} = c - \frac{b^2}{4a} = \frac{4ac - b^2}{4a} = -\frac{b^2 - 4ac}{4a} = -\frac{\Delta}{4a}
$$

Jest jeszcze jedna genialna droga do $q$: skoro wierzchołek $W(p, q)$ jest punktem leżącym na wykresie funkcji $f$, to jego druga współrzędna jest po prostu wartością funkcji dla argumentu $p$:

$$
q = f(p)
$$

Gdy $p$ jest liczbą całkowitą lub prostym ułamkiem, policzenie $q = f(p)$ jest szybsze i mniej podatne na pomyłkę znaków niż obliczanie $-\frac{\Delta}{4a}$.

## Mapa przejść między trzema postaciami

Spójrz, jak prosto przeskakiwać między wszystkimi trzema postaciami:

```text
                       POSTAC OGOLNA
                    f(x) = ax^2 + bx + c
                      / ^           ^ \
   p = -b/(2a)       /  |  wymnoz   |  \  oblicz Delta = b^2 - 4ac
   q = f(p)         /   |  nawiasy  |   \ (jesli Delta >= 0, policz x1, x2)
                   v    |           |    v
           POSTAC KANONICZNA     POSTAC ILOCZYNOWA
         f(x) = a(x - p)^2 + q   f(x) = a(x - x1)(x - x2)
                   |  ^                 |  ^
                   |  +--- p=(x1+x2)/2 -+  |
                   |       q = f(p)        |
                   +--- rozwiaz f(x)=0 ----+
                      (gdy Delta >= 0)
```

```steps
title: Jak wybrać najlepszą postać startową w zadaniu?
steps:
  - icon: '1'
    title: Znasz wierzchołek W(p, q) i dowolny inny punkt?
    text: 'Startuj od **postaci kanonicznej** $f(x) = a(x - p)^2 + q$. Wstawiasz od razu $p$ i $q$, a nieznane $a$ obliczasz z jednego równania po podstawieniu drugiego punktu.'
  - icon: '2'
    title: Znasz miejsca zerowe x₁ i x₂ oraz jeden punkt?
    text: 'Startuj od **postaci iloczynowej** $f(x) = a(x - x_1)(x - x_2)$. Wstawiasz $x_1$ i $x_2$, a współczynnik $a$ wyznaczasz po podstawieniu współrzędnych trzeciego punktu.'
  - icon: '3'
    title: Znasz trzy dowolne punkty (w tym przecięcie z osią OY)?
    text: 'Startuj od **postaci ogólnej** $f(x) = ax^2 + bx + c$. Punkt na osi $OY$ daje natychmiast $c$, a pozostałe dwa punkty dają prosty układ dwóch równań na $a$ i $b$.'
  - icon: '4'
    title: Na koniec dopasuj formę do polecenia
    text: 'Jeśli w treści proszą o postać ogólną, po prostu wymnóż nawiasy. Zawsze zrób szybkie sprawdzenie: podstaw jeden z danych punktów do końcowego wzoru.'
done: Strategia gotowa!
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Z ogólnej na kanoniczną i iloczynową

Zapisz funkcję $f(x) = -x^2 + 6x - 5$ w postaci kanonicznej oraz iloczynowej.

**Rozwiązanie:**

Odczytujemy współczynniki: $a = -1$, $b = 6$, $c = -5$.

1. **Postać kanoniczna:**
   $$
   p = -\frac{b}{2a} = -\frac{6}{2 \cdot (-1)} = -\frac{6}{-2} = 3
   $$
   Liczymy $q$ jako $f(3)$ (pamiętaj: $-3^2 = -(3^2) = -9$, znak minus stoi przed potęgą!):
   $$
   q = f(3) = -3^2 + 6 \cdot 3 - 5 = -9 + 18 - 5 = 4
   $$
   Wstawiamy $a = -1$, $p = 3$, $q = 4$ do wzoru $a(x - p)^2 + q$:
   $$
   f(x) = -(x - 3)^2 + 4
   $$

2. **Postać iloczynowa:**
   Liczymy wyróżnik $\Delta$:
   $$
   \Delta = b^2 - 4ac = 6^2 - 4 \cdot (-1) \cdot (-5) = 36 - 20 = 16 > 0, \qquad \sqrt{\Delta} = 4
   $$
   Wyznaczamy miejsca zerowe:
   $$
   x_1 = \frac{-6 - 4}{2 \cdot (-1)} = \frac{-10}{-2} = 5, \qquad x_2 = \frac{-6 + 4}{2 \cdot (-1)} = \frac{-2}{-2} = 1
   $$
   (Zauważ kontrolnie: średnia z $1$ i $5$ to $\frac{1 + 5}{2} = 3 = p$!)
   Wstawiamy $a = -1$, $x_1 = 1$, $x_2 = 5$ do wzoru $a(x - x_1)(x - x_2)$:
   $$
   f(x) = -(x - 1)(x - 5)
   $$
   Pamiętaj o znaku minus ($a = -1$) z przodu – bez niego ramiona byłyby odwrócone do góry!

### Przykład 2: Wyznaczanie wzoru z wierzchołka i punktu

Wyznacz wzór w postaci ogólnej funkcji kwadratowej $f$, której wykres ma wierzchołek $W(-2, 5)$ i przechodzi przez punkt $A(0, -3)$.

**Rozwiązanie:**

1. Znamy wierzchołek $p = -2$, $q = 5$, więc zaczynamy od postaci kanonicznej:
   $$
   f(x) = a\bigl(x - (-2)\bigr)^2 + 5 = a(x + 2)^2 + 5
   $$
2. Punkt $A(0, -3)$ leży na wykresie, czyli $f(0) = -3$:
   $$
   a(0 + 2)^2 + 5 = -3 \implies 4a + 5 = -3 \implies 4a = -8 \implies a = -2
   $$
3. Otrzymujemy postać kanoniczną $f(x) = -2(x + 2)^2 + 5$ i zamieniamy ją na ogólną:
   $$
   f(x) = -2(x^2 + 4x + 4) + 5 = -2x^2 - 8x - 8 + 5 = -2x^2 - 8x - 3
   $$
4. Szybka kontrola: wyraz wolny to $c = -3$, więc $f(0) = -3$ – zgadza się z punktem $A(0, -3)$!

### Przykład 3: Sprytny skrót z iloczynowej do kanonicznej

Funkcja kwadratowa $f$ ma miejsca zerowe $-1$ oraz $4$, a dla argumentu $2$ przyjmuje wartość $-12$. Zapisz jej wzór w postaci iloczynowej i kanonicznej.

**Rozwiązanie:**

1. Znamy miejsca zerowe $x_1 = -1$ i $x_2 = 4$, więc zaczynamy od postaci iloczynowej:
   $$
   f(x) = a\bigl(x - (-1)\bigr)(x - 4) = a(x + 1)(x - 4)
   $$
2. Wykorzystujemy informację $f(2) = -12$:
   $$
   a(2 + 1)(2 - 4) = -12 \implies a \cdot 3 \cdot (-2) = -12 \implies -6a = -12 \implies a = 2
   $$
   Postać iloczynowa to $f(x) = 2(x + 1)(x - 4)$.
3. Przechodzimy do kanonicznej bez wymnażania nawiasów – z symetrii paraboli!
   $$
   p = \frac{-1 + 4}{2} = \frac{3}{2} = 1{,}5
   $$
   $$
   q = f(1{,}5) = 2(1{,}5 + 1)(1{,}5 - 4) = 2 \cdot 2{,}5 \cdot (-2{,}5) = -12{,}5 = -\frac{25}{2}
   $$
   Postać kanoniczna:
   $$
   f(x) = 2\left(x - \frac{3}{2}\right)^2 - \frac{25}{2}
   $$

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Pełna przemiana
prompt: 'Zapisz funkcję kwadratową $f(x) = 3x^2 + 12x + 9$ w postaci kanonicznej oraz w postaci iloczynowej.'
hint: 'Najpierw odczytaj $a = 3$, $b = 12$, $c = 9$. Do kanonicznej policz $p = -\frac{b}{2a}$ i $q = f(p)$. Do iloczynowej policz $\Delta$ albo przyrównaj postać kanoniczną do zera. Nie zgub trójki przed nawiasem!'
answer: |
  Mamy $a = 3$, $b = 12$, $c = 9$.

  **Postać kanoniczna:**
  - $p = -\frac{12}{2 \cdot 3} = -2$,
  - $q = f(-2) = 3 \cdot (-2)^2 + 12 \cdot (-2) + 9 = 12 - 24 + 9 = -3$.
  Zatem: $f(x) = 3(x + 2)^2 - 3$.

  **Postać iloczynowa:**
  - $\Delta = 12^2 - 4 \cdot 3 \cdot 9 = 144 - 108 = 36$, więc $\sqrt{\Delta} = 6$.
  - $x_1 = \frac{-12 - 6}{6} = -3$ oraz $x_2 = \frac{-12 + 6}{6} = -1$.
  (Można też rozwiązać $3(x + 2)^2 - 3 = 0 \iff (x + 2)^2 = 1 \iff x + 2 = 1$ lub $x + 2 = -1$, co od razu daje $x = -1$ lub $x = -3$!)
  Zatem: $f(x) = 3(x + 3)(x + 1)$.
```

```reveal
title: Zadanie 2 – Czy ta parabola ma postać iloczynową?
prompt: 'Funkcja kwadratowa dana jest wzorem $g(x) = 2(x - 3)^2 + 5$. Rozstrzygnij bez obliczania delty, czy tę funkcję można zapisać w postaci iloczynowej, i uzasadnij odpowiedź.'
hint: 'Zastanów się, jaka może być najmniejsza wartość wyrażenia $2(x - 3)^2 + 5$ dla dowolnego $x \in \mathbb{R}$. Czy $g(x)$ może kiedykolwiek wynieść zero?'
answer: |
  **Nie można** zapisać funkcji $g$ w postaci iloczynowej w zbiorze liczb rzeczywistych.

  **Uzasadnienie:** dla każdego $x \in \mathbb{R}$ kwadrat $(x - 3)^2$ jest nieujemny, więc $2(x - 3)^2 \ge 0$. Po dodaniu $5$ otrzymujemy $g(x) \ge 5 > 0$ dla wszystkich liczb rzeczywistych. Wykres funkcji $g$ ma wierzchołek $W(3, 5)$ nad osią $OX$ i ramiona skierowane w górę, więc nie przecina osi $OX$ – funkcja nie ma miejsc zerowych ($\Delta < 0$), a bez nich postać iloczynowa nie istnieje.
```

## Które okulary założyć?

```match
title: Połącz wzór funkcji z informacją, którą odczytasz z niego od razu bez liczenia
pairs:
  - { left: '$f(x) = -2x^2 + 7x - 9$', right: 'ramiona w dół, przecięcie z osią $OY$ w $(0, -9)$' }
  - { left: '$f(x) = 4(x + 3)^2 - 7$', right: 'ramiona w górę, wierzchołek w $W(-3, -7)$' }
  - { left: '$f(x) = -3(x - 2)(x + 5)$', right: 'ramiona w dół, miejsca zerowe $2$ i $-5$' }
  - { left: '$f(x) = 5(x - 4)^2$', right: 'ramiona w górę, jedno miejsce zerowe i wierzchołek w $(4, 0)$' }
  - { left: '$f(x) = (x - 1)^2 + 6$', right: 'ramiona w górę, wierzchołek $(1, 6)$ – brak postaci iloczynowej' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy swobodnie operujesz trzema postaciami paraboli
questions:
  - question: 'Dlaczego funkcji kwadratowej $f(x) = -3(x + 1)^2 - 4$ nie da się zapisać w postaci iloczynowej w zbiorze liczb rzeczywistych?'
    options:
      - text: 'Ponieważ współczynnik $a = -3$ jest ujemny, a postać iloczynowa istnieje tylko dla $a > 0$.'
        feedback: 'Znak $a$ nie wyklucza postaci iloczynowej – np. $-(x - 1)(x - 5)$ ma $a = -1 < 0$ i dwa miejsca zerowe.'
      - text: 'Ponieważ w nawiasie stoi znak plus zamiast minusa.'
        feedback: 'Zapis $(x + 1)^2$ oznacza po prostu $p = -1$ i nie ma nic wspólnego z brakiem miejsc zerowych.'
      - text: 'Ponieważ jej wierzchołek $(-1, -4)$ leży pod osią $OX$, a ramiona idą w dół, więc wykres nigdy nie przecina osi $OX$ (brak miejsc zerowych).'
        correct: true
      - text: 'Ponieważ każda funkcja w postaci kanonicznej nie może być zamieniona na iloczynową.'
        feedback: 'Jeśli $a$ i $q$ mają przeciwne znaki (lub $q = 0$), postać kanoniczną bardzo łatwo zamienić na iloczynową.'
    explanation: 'Dla każdego $x \in \mathbb{R}$ mamy $-3(x + 1)^2 \le 0$, więc $f(x) \le -4 < 0$. Funkcja nie przyjmuje wartości $0$, zatem $\Delta < 0$ i postać iloczynowa nie istnieje.'

  - question: 'Funkcja kwadratowa dana jest w postaci iloczynowej $f(x) = 2(x + 5)(x - 1)$. Ile wynosi pierwsza współrzędna $p$ jej wierzchołka?'
    options:
      - text: '$p = 2$'
        feedback: 'Uważaj na znaki miejsc zerowych: z $(x + 5)(x - 1) = 0$ dostajesz $x_1 = -5$ oraz $x_2 = 1$, a ich średnia to $\frac{-5 + 1}{2} = -2$.'
      - text: '$p = -2$'
        correct: true
      - text: '$p = 3$'
        feedback: 'Policz średnią miejsc zerowych $-5$ i $1$, a nie połowę ich różnicy.'
      - text: '$p = -4$'
        feedback: 'Suma miejsc zerowych wynosi $-5 + 1 = -4$, ale trzeba ją jeszcze podzielić przez $2$!'
    explanation: 'Miejsca zerowe tej funkcji to $x_1 = -5$ i $x_2 = 1$. Z symetrii paraboli pierwsza współrzędna wierzchołka leży dokładnie pośrodku między nimi: $p = \frac{-5 + 1}{2} = -2$.'

  - question: 'Który z poniższych wzorów jest postacią kanoniczną funkcji $f(x) = x^2 - 6x + 11$?'
    options:
      - text: '$f(x) = (x + 3)^2 + 2$'
        feedback: 'Sprawdź znak $p$: $p = -\frac{-6}{2 \cdot 1} = 3$, więc w nawiasie stoi $(x - 3)^2$.'
      - text: '$f(x) = (x - 3)^2 + 11$'
        feedback: 'Po rozwinięciu $(x - 3)^2 + 11 = x^2 - 6x + 9 + 11 = x^2 - 6x + 20 \neq x^2 - 6x + 11$. Zauważ, że $q = f(3) = 9 - 18 + 11 = 2$.'
      - text: '$f(x) = (x - 6)^2 - 25$'
        feedback: 'Zapomniano podzielić $-b$ przez $2a$: $p = \frac{6}{2} = 3$, a nie $6$.'
      - text: '$f(x) = (x - 3)^2 + 2$'
        correct: true
    explanation: 'Obliczamy $p = -\frac{-6}{2 \cdot 1} = 3$ oraz $q = f(3) = 3^2 - 6 \cdot 3 + 11 = 9 - 18 + 11 = 2$. Po podstawieniu do $a(x - p)^2 + q$ dostajemy $f(x) = (x - 3)^2 + 2$.'

  - question: 'Wykres funkcji kwadratowej ma miejsca zerowe $2$ i $6$ oraz przecina oś $OY$ w punkcie $(0, 24)$. Ile wynosi współczynnik $a$ tej funkcji?'
    options:
      - text: '$a = -2$'
        feedback: 'Sprawdź iloczyn dwóch liczb ujemnych: $(0 - 2)(0 - 6) = (-2) \cdot (-6) = +12$, więc $12a = 24 \implies a = 2$.'
      - text: '$a = 2$'
        correct: true
      - text: '$a = 3$'
        feedback: 'Podstaw $x = 0$ do $a(x - 2)(x - 6)$: otrzymasz $a \cdot (-2) \cdot (-6) = 12a$, a $24 : 12 = 2$.'
      - text: '$a = 24$'
        feedback: 'Liczba $24$ to wyraz wolny $c$ w postaci ogólnej, a nie współczynnik $a$ przy $x^2$.'
    explanation: 'Zapisujemy postać iloczynową $f(x) = a(x - 2)(x - 6)$. Ponieważ $f(0) = 24$, otrzymujemy $a(0 - 2)(0 - 6) = 24 \implies 12a = 24 \implies a = 2$.'
```

## Podsumowanie

- **Trzy okulary na jedną parabolę:** postać ogólna $ax^2 + bx + c$ pokazuje przecięcie z osią $OY$ w punkcie $(0, c)$, kanoniczna $a(x - p)^2 + q$ od razu ujawnia wierzchołek $W(p, q)$, a iloczynowa $a(x - x_1)(x - x_2)$ wskazuje miejsca zerowe $x_1$ i $x_2$.
- **Współczynnik $a$ jest ten sam we wszystkich trzech postaciach:** zawsze decyduje o kierunku i szerokości ramion paraboli i nigdy nie wolno go zgubić przy zamianie postaci.
- **Postać iloczynowa istnieje tylko dla $\Delta \ge 0$:** gdy parabola nie ma punktów wspólnych z osią $OX$ ($\Delta < 0$), zapis iloczynowy w liczbach rzeczywistych nie istnieje.
- **Wierzchołek z symetrii i ze wzoru:** $p = -\frac{b}{2a}$ (a jeśli istnieją miejsca zerowe, to również dokładnie w połowie między nimi: $p = \frac{x_1 + x_2}{2}$), natomiast drugą współrzędną najwygodniej policzyć jako $q = f(p)$ lub ze wzoru $q = -\frac{\Delta}{4a}$.
- **Wybór strategii:** znając wierzchołek – zaczynaj od kanonicznej; znając miejsca zerowe – zaczynaj od iloczynowej; znając przecięcie z osią $OY$ i inne punkty – sięgaj po ogólną.
