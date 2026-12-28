---
title: "Funkcja kwadratowa: postać ogólna, kanoniczna i iloczynowa – trzy okulary na tę samą parabolę"
requirements: ["V.7", "V.8", "V.9"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym różnią się postać ogólna, kanoniczna i iloczynowa tej samej funkcji kwadratowej i co każda z nich pokazuje bez żadnych obliczeń,
  - wyprowadzisz intuicyjnie i algebraicznie wzory na współrzędne wierzchołka $p = -\frac{b}{2a} = \frac{x_1 + x_2}{2}$ oraz $q = f(p) = -\frac{\Delta}{4a}$,
  - sprawnie zamienisz wzór funkcji kwadratowej z jednej postaci na pozostałe dwie (o ile postać iloczynowa istnieje),
  - dobierzesz najwygodniejszą postać wzoru, aby wyznaczyć funkcję kwadratową na podstawie danych z zadania.
keywords: [funkcja kwadratowa, parabola, postać ogólna, postać kanoniczna, postać iloczynowa, wyróżnik delta, wierzchołek paraboli, miejsca zerowe]
---

## Jedna krzywa, trzy sposoby zapisu

Tor lotu rzuconej piłki, łuk strumienia wody z fontanny i profil czaszy anteny satelitarnej mają ten sam kształt. W matematyce nazywamy go **parabolą** – to symetryczna krzywa o kształcie łuku z dokładnie jednym punktem najwyższym lub najniższym. W ekonomii podobny wykres opisuje również zależność przychodu ze sprzedaży od ceny produktu.

Każdą taką krzywą opisuje **funkcja kwadratowa**, czyli funkcja o wzorze $f(x) = ax^2 + bx + c$, gdzie liczby $a, b, c$ to **współczynniki**, przy czym $a \neq 0$. Poznanie trzech równoważnych postaci jej wzoru pozwala jednym spojrzeniem odczytać najważniejsze cechy wykresu: jego najwyższy lub najniższy punkt, przecięcie z osią pionową oraz punkty przecięcia z osią poziomą.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: Jeśli potrzebujesz odświeżyć własności paraboli, przesuwanie wykresów albo rozwiązywanie równań kwadratowych, otwórz wybraną zakładkę.
tabs:
  - label: Własności paraboli
    text: 'Każda parabola ma wierzchołek $W(p, q)$ oraz pionową oś symetrii $x = p$. Współczynnik $a$ decyduje o kierunku ramion: w górę dla $a > 0$ i w dół dla $a < 0$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Przesuwanie wykresu
    text: 'Wzór $g(x) = f(x - p) + q$ przesuwa wykres funkcji $f$ o $p$ jednostek w poziomie (w prawo dla $p > 0$) i o $q$ jednostek w pionie (w górę dla $q > 0$).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Wróć do przesuwania wykresu funkcji
  - label: Równania kwadratowe i delta
    text: 'Wyróżnik $\Delta = b^2 - 4ac$ określa liczbę rozwiązań równania $ax^2 + bx + c = 0$: dwa rozwiązania dla $\Delta > 0$, jedno dla $\Delta = 0$ i brak rozwiązań rzeczywistych dla $\Delta < 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych (klasa I)
  - label: Wzory skróconego mnożenia
    text: 'Przy zamianie postaci kanonicznej na ogólną wykorzystujemy wzory $(a - b)^2 = a^2 - 2ab + b^2$ oraz $(a + b)^2 = a^2 + 2ab + b^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
```

Spójrz teraz na te trzy wzory:

1. $f(x) = 2x^2 - 8x + 6$
2. $f(x) = 2(x - 2)^2 - 2$
3. $f(x) = 2(x - 1)(x - 3)$

Na pierwszy rzut oka wyglądają jak trzy różne funkcje. Podstawmy jednak do każdej z nich tę samą liczbę, na przykład $x = 0$:
- w pierwszym wzorze: $2 \cdot 0^2 - 8 \cdot 0 + 6 = 6$,
- w drugim wzorze: $2(0 - 2)^2 - 2 = 2 \cdot 4 - 2 = 6$,
- w trzecim wzorze: $2(0 - 1)(0 - 3) = 2 \cdot 3 = 6$.

Dla $x = 2$ wszystkie trzy wzory dają wartość $-2$. Wyrażenie $ax^2 + bx + c$ nazywamy **trójmianem kwadratowym** (to wielomian drugiego stopnia złożony z maksymalnie trzech wyrazów). Sprawdźmy algebraicznie, że po rozwinięciu nawiasów drugi i trzeci wzór sprowadzają się do dokładnie tego samego trójmianu:

```derivation
title: 'Trzy wzory – ta sama funkcja'
idea: 'Dwa wzory opisują tę samą funkcję, gdy po wymnożeniu nawiasów dają ten sam trójmian. Rozwijamy więc wzór 2 i wzór 3 do postaci ogólnej i porównujemy z wzorem 1: $2x^2 - 8x + 6$.'
parts:
  - label: 'Wzór 2 – postać kanoniczna'
    task: '2(x - 2)^2 - 2'
    steps:
      - eq: '2(x - 2)^2 - 2'
        op: 'Rozwijamy kwadrat różnicy: $(x - 2)^2 = x^2 - 4x + 4$'
        why: 'Kwadrat to nawias pomnożony przez siebie: $(x - 2)(x - 2)$. Wzór skróconego mnożenia $(a - b)^2 = a^2 - 2ab + b^2$ robi to od razu. Dwójka przed nawiasem czeka – kolejność działań: najpierw potęga, potem mnożenie.'
      - eq: '2(x^2 - 4x + 4) - 2'
        op: 'Mnożymy nawias przez $2$'
        why: 'Rozdzielność mnożenia: $2$ mnoży każdy z trzech wyrazów w nawiasie, a nie tylko pierwszy.'
      - eq: '2x^2 - 8x + 8 - 2'
        op: 'Redukujemy wyrazy wolne: $8 - 2 = 6$'
    final: '2(x - 2)^2 - 2 = 2x^2 - 8x + 6'
  - label: 'Wzór 3 – postać iloczynowa'
    task: '2(x - 1)(x - 3)'
    steps:
      - eq: '2(x - 1)(x - 3)'
        op: 'Wymnażamy nawiasy $(x - 1)(x - 3)$'
        why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $x \cdot x$, $x \cdot (-3)$, $(-1) \cdot x$, $(-1) \cdot (-3)$. Ostatni iloczyn jest dodatni – minus razy minus daje plus. Dwójkę z przodu dołożymy na końcu.'
      - eq: '2(x^2 - 3x - x + 3)'
        op: 'Redukujemy wyrazy podobne: $-3x - x = -4x$'
      - eq: '2(x^2 - 4x + 3)'
        op: 'Mnożymy każdy wyraz nawiasu przez $2$'
    final: '2(x - 1)(x - 3) = 2x^2 - 8x + 6'
result: 'Wszystkie trzy wzory przekształcają się do dokładnie tego samego trójmianu $f(x) = 2x^2 - 8x + 6$.'
```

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

Zobacz teraz, co od razu pokazuje każda z trzech postaci na naszym przykładzie $f(x) = 2x^2 - 8x + 6$:

- **Postać ogólna $f(x) = ax^2 + bx + c$:**
  - Współczynnik $a = 2 > 0$ od razu informuje, że ramiona paraboli są skierowane **w górę**.
  - Podstawienie $x = 0$ zeruje wyrazy $ax^2$ i $bx$, więc **wyraz wolny** $c$ (liczba bez zmiennej $x$) daje punkt przecięcia z osią $OY$: $(0, c)$, tutaj $(0, 6)$.
  - Z tej postaci od razu obliczysz **wyróżnik delta** $\Delta = b^2 - 4ac$ – liczbę, która rozstrzyga, ile razy wykres spotyka oś $OX$.

- **Postać kanoniczna $f(x) = a(x - p)^2 + q$:**
  - Wykres funkcji $y = a(x - p)^2 + q$ powstaje przez przesunięcie paraboli $y = ax^2$ o **wektor przesunięcia** $\vec{u} = [p, q]$ (czyli o $p$ jednostek w poziomie i o $q$ jednostek w pionie).
  - Bez obliczeń odczytujesz **wierzchołek paraboli** $W(p, q)$ (jej najniższy lub najwyższy punkt), **oś symetrii** $x = p$ (pionową prostą dzielącą krzywą na dwie lustrzane połowy) oraz **zbiór wartości** (wszystkie wartości $y$ przyjmowane przez funkcję).
  - W zapisie $f(x) = 2(x - 2)^2 - 2$ od razu widzisz wierzchołek $W(2, -2)$ oraz najmniejszą wartość równą $-2$.

- **Postać iloczynowa $f(x) = a(x - x_1)(x - x_2)$:**
  - **Iloczyn** (wynik mnożenia) $a(x - x_1)(x - x_2)$ jest równy zeru przy $a \neq 0$ dokładnie wtedy, gdy któryś z nawiasów wynosi zero: $x = x_1$ lub $x = x_2$.
  - Dlatego od razu widzisz **miejsca zerowe** funkcji (argumenty $x$, dla których $f(x) = 0$, czyli punkty przecięcia wykresu z osią $OX$). W zapisie $f(x) = 2(x - 1)(x - 3)$ są to $x_1 = 1$ oraz $x_2 = 3$.

| Postać | Wzór | Kiedy istnieje? | Co odczytujesz bez liczenia? |
| :--- | :--- | :--- | :--- |
| **Ogólna** | $f(x) = ax^2 + bx + c$ | Zawsze | Kierunek ramion ($a$), przecięcie z osią $OY$: $(0, c)$ |
| **Kanoniczna** | $f(x) = a(x - p)^2 + q$ | Zawsze | Kierunek ramion ($a$), wierzchołek $W(p, q)$, zbiór wartości |
| **Iloczynowa** | $f(x) = a(x - x_1)(x - x_2)$ | Tylko gdy $\Delta \ge 0$ | Kierunek ramion ($a$), miejsca zerowe $x_1, x_2$ (gdy $\Delta = 0$: $a(x - x_0)^2$) |

*(Gdy $\Delta = 0$, oba miejsca zerowe zbiegają się w jeden punkt $x_1 = x_2 = x_0$, więc oba nawiasy są identyczne i iloczyn $a(x - x_0)(x - x_0)$ skraca się do $f(x) = a(x - x_0)^2$. Wtedy postać iloczynowa pokrywa się z kanoniczną, w której $q = 0$.)*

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

Każda parabola jest symetryczna względem pionowej prostej przechodzącej przez jej wierzchołek. Jeśli wykres przecina oś $OX$ w punktach $x_1$ i $x_2$, to pierwsza współrzędna wierzchołka leży dokładnie pośrodku między nimi – jest ich **średnią arytmetyczną** (połową ich sumy):

$$
p = \frac{x_1 + x_2}{2}
$$

Podstawmy tu znane wzory na pierwiastki $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$ i zobaczmy, jak znoszą się pierwiastki z delty:

```derivation
title: 'Wzór na p z symetrii paraboli'
task: 'p = \frac{x_1 + x_2}{2}'
idea: 'Parabola jest symetryczna względem pionowej prostej przez wierzchołek, więc wierzchołek leży dokładnie w połowie między miejscami zerowymi – w ich średniej. Wstawiamy do średniej wzory na $x_1$ i $x_2$: różnią się one tylko znakiem przed $\sqrt{\Delta}$, więc pierwiastki się zniosą.'
steps:
  - eq: 'p = \frac{\frac{-b - \sqrt{\Delta}}{2a} + \frac{-b + \sqrt{\Delta}}{2a}}{2}'
    op: 'Dodajemy ułamki w liczniku'
    why: 'Oba ułamki mają ten sam mianownik $2a$, więc dodajemy same liczniki: $-b - \sqrt{\Delta} - b + \sqrt{\Delta}$. Składniki $-\sqrt{\Delta}$ i $+\sqrt{\Delta}$ znoszą się jak $-5$ i $+5$, a $-b - b = -2b$.'
  - eq: 'p = \frac{\frac{-2b}{2a}}{2}'
    op: 'Skracamy ułamek $\frac{-2b}{2a}$ przez $2$'
    why: 'Licznik i mianownik dzielimy przez tę samą liczbę – wartość ułamka się nie zmienia (jak $\frac{6}{8} = \frac{3}{4}$).'
  - eq: 'p = \frac{-\frac{b}{a}}{2}'
    op: 'Dzielimy ułamek przez $2$'
    why: 'Połowa ułamka to ułamek o dwa razy większym mianowniku: połowa z $\frac{1}{3}$ to $\frac{1}{6}$. Licznik się nie zmienia.'
final: 'p = -\frac{b}{2a}'
result: 'Niezależnie od wartości delty, pierwsza współrzędna wierzchołka wynosi $p = -\frac{b}{2a}$.'
```

Sprawdźmy to na naszym pierwszym przykładzie $f(x) = 2x^2 - 8x + 6$, gdzie $x_1 = 1$ i $x_2 = 3$: środek między miejscami zerowymi to $\frac{1 + 3}{2} = 2$, a ze wzoru otrzymujemy $p = -\frac{-8}{2 \cdot 2}$, czyli $\frac{8}{4} = 2$.

### 2. Dowód algebraiczny (działa nawet wtedy, gdy Δ < 0!)

Ten dowód nie wymaga istnienia miejsc zerowych – opiera się na porównaniu postaci kanonicznej i ogólnej tego samego wielomianu:

```derivation
title: 'Dowód algebraiczny wzorów na p oraz q'
task: 'a(x - p)^2 + q = ax^2 + bx + c'
idea: 'To ta sama funkcja zapisana na dwa sposoby. Rozwijamy postać kanoniczną do ogólnej i porównujemy współczynniki: dwa trójmiany są równe dla każdego $x$ tylko wtedy, gdy mają tę samą liczbę przy $x^2$, tę samą przy $x$ i ten sam wyraz wolny. Liczba przy $x$ da nam $p$, wyraz wolny – $q$.'
steps:
  - eq: 'a(x - p)^2 + q'
    op: 'Rozwijamy kwadrat różnicy: $(x - p)^2 = x^2 - 2px + p^2$'
    why: 'Ten sam wzór skróconego mnożenia $(a - b)^2 = a^2 - 2ab + b^2$, tylko zamiast liczby stoi litera $p$.'
  - eq: 'a(x^2 - 2px + p^2) + q'
    op: 'Mnożymy nawias przez $a$ i porządkujemy według potęg $x$'
    why: 'Rozdzielność: $a$ mnoży każdy wyraz w nawiasie. Składniki $ap^2$ i $q$ nie zawierają $x$, więc razem tworzą wyraz wolny.'
  - eq: 'ax^2 - 2apx + (ap^2 + q)'
    op: 'Porównujemy z $ax^2 + bx + c$ liczby stojące przy $x$'
    why: 'Przy $x^2$ po obu stronach stoi $a$ – to się zgadza. Liczba przy $x$ to tu $-2ap$, a w postaci ogólnej $b$; skoro to ta sama funkcja, muszą być równe.'
  - label: 'Współczynnik przy $x$'
    eq: '-2ap = b'
    op: 'Dzielimy obie strony przez $-2a$'
    why: 'Wolno, bo $a \neq 0$ – inaczej funkcja nie byłaby kwadratowa. Dzielenie obu stron przez tę samą niezerową liczbę zachowuje równość, a po lewej zostaje samo $p$.'
  - eq: 'p = -\frac{b}{2a}'
    op: 'Teraz porównujemy wyrazy wolne'
    why: 'Po rozwinięciu wyraz wolny to $ap^2 + q$, a w postaci ogólnej – $c$. One też muszą być równe.'
  - label: 'Wyraz wolny'
    eq: 'ap^2 + q = c'
    op: 'Odejmujemy $ap^2$ od obu stron'
  - eq: 'q = c - ap^2'
    op: 'Wstawiamy $p = -\frac{b}{2a}$'
    why: 'Chcemy zapisać $q$ wyłącznie za pomocą $a$, $b$, $c$. Kwadrat liczby ujemnej jest dodatni, więc $\left(-\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$.'
  - eq: 'q = c - a \cdot \frac{b^2}{4a^2}'
    op: 'Skracamy $a$'
    why: 'W liczniku jest $a$, w mianowniku $4a^2 = 4 \cdot a \cdot a$ – jedno $a$ się skraca i zostaje $4a$.'
  - eq: 'q = c - \frac{b^2}{4a}'
    op: 'Sprowadzamy do wspólnego mianownika $4a$'
    why: 'Zapisujemy $c = \frac{4ac}{4a}$ – licznik i mianownik pomnożyliśmy przez to samo $4a$, więc wartość się nie zmienia. Teraz oba ułamki można odjąć.'
  - eq: 'q = \frac{4ac - b^2}{4a}'
    op: 'Wyłączamy minus przed ułamek'
    why: 'Odejmowanie w odwrotnej kolejności daje liczbę przeciwną: $3 - 5 = -(5 - 3)$. Tak samo $4ac - b^2 = -(b^2 - 4ac)$ – i w liczniku pojawia się delta.'
  - eq: 'q = -\frac{b^2 - 4ac}{4a}'
    op: 'Wstawiamy $\Delta = b^2 - 4ac$'
final: 'p = -\frac{b}{2a}, \quad q = -\frac{\Delta}{4a}'
result: 'Dla każdej funkcji kwadratowej (również gdy $\Delta < 0$) wierzchołek ma współrzędne $p = -\frac{b}{2a}$ oraz $q = -\frac{\Delta}{4a}$.'
```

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

```derivation
title: 'Przykład 1 – z postaci ogólnej na kanoniczną i iloczynową'
intro: 'Odczytujemy współczynniki funkcji $f(x) = -x^2 + 6x - 5$: $a = -1$, $b = 6$, $c = -5$.'
idea: 'Postać kanoniczna potrzebuje wierzchołka $(p, q)$, iloczynowa – miejsc zerowych $x_1$, $x_2$. W obu przed nawiasem stoi to samo $a = -1$.'
parts:
  - label: 'a) postać kanoniczna'
    task: 'f(x) = a(x - p)^2 + q'
    idea: 'Wierzchołek leży na osi symetrii $x = p$, gdzie $p = -\frac{b}{2a}$. Wierzchołek to zwykły punkt wykresu, więc jego drugą współrzędną liczymy jako wartość funkcji: $q = f(p)$.'
    steps:
      - eq: 'p = -\frac{b}{2a} = -\frac{6}{2 \cdot (-1)}'
        op: 'Liczymy: $\frac{6}{-2} = -3$, a minus przed ułamkiem daje $3$'
        why: 'Są tu dwa minusy: w mianowniku i przed ułamkiem. Dzielenie przez liczbę ujemną daje wynik ujemny ($-3$), a minus z przodu zmienia go na przeciwny: $-(-3) = 3$.'
      - eq: 'p = 3'
        op: 'Wstawiamy $x = 3$ do wzoru funkcji'
        why: 'Wierzchołek $(3, q)$ leży na paraboli, więc $q = f(3)$. Przy całkowitym $p$ to szybsze i bezpieczniejsze niż wzór $q = -\frac{\Delta}{4a}$.'
      - eq: 'q = f(3) = -3^2 + 6 \cdot 3 - 5'
        note: 'Uwaga na kolejność działań: $-3^2$ oznacza $-(3^2) = -9$, bo potęgę liczymy przed minusem, który stoi przed nią.'
        op: 'Liczymy: $-9 + 18 - 5$'
      - eq: 'q = 4'
        op: 'Wstawiamy $a = -1$, $p = 3$, $q = 4$ do postaci kanonicznej'
        why: '$a = -1$ zapisujemy jako sam minus przed nawiasem. Bez niego ramiona paraboli szłyby w górę.'
    final: 'f(x) = -(x - 3)^2 + 4'
  - label: 'b) postać iloczynowa'
    task: 'f(x) = a(x - x_1)(x - x_2)'
    idea: 'Miejsca zerowe leżą symetrycznie po obu stronach osi $x = p$. Wzory $x_{1,2} = \frac{-b \mp \sqrt{\Delta}}{2a}$ to właśnie $p = -\frac{b}{2a}$ minus albo plus ten sam kawałek $\frac{\sqrt{\Delta}}{2a}$ – dlatego najpierw liczymy deltę.'
    steps:
      - eq: '\Delta = 6^2 - 4 \cdot (-1) \cdot (-5)'
        op: 'Liczymy: $36 - 20$'
        why: '$4 \cdot (-1) \cdot (-5) = 20$ – dwa minusy dają plus. Ten iloczyn odejmujemy od $b^2 = 36$.'
      - eq: '\Delta = 16'
        op: 'Delta dodatnia, $\sqrt{\Delta} = 4$ – liczymy $x_1$ (z minusem przed $\sqrt{\Delta}$)'
        why: 'Pierwiastek z liczby dodatniej istnieje, a jego dodanie i odjęcie daje dwa różne wyniki – dwa miejsca zerowe.'
      - eq: 'x_1 = \frac{-6 - 4}{2 \cdot (-1)} = \frac{-10}{-2} = 5'
        op: 'Teraz z plusem przed $\sqrt{\Delta}$'
      - eq: 'x_2 = \frac{-6 + 4}{2 \cdot (-1)} = \frac{-2}{-2} = 1'
        note: 'Kontrola z symetrii: $\frac{1 + 5}{2} = 3 = p$ – wierzchołek leży dokładnie w połowie między miejscami zerowymi.'
        op: 'Wstawiamy $a = -1$ i oba miejsca zerowe do postaci iloczynowej'
        why: 'Minusa z przodu nie wolno zgubić: $(x - 1)(x - 5)$ ma te same miejsca zerowe, ale ramiona w górę – to inna funkcja.'
    final: 'f(x) = -(x - 1)(x - 5)'
```

### Przykład 2: Wyznaczanie wzoru z wierzchołka i punktu

Wyznacz wzór w postaci ogólnej funkcji kwadratowej $f$, której wykres ma wierzchołek $W(-2, 5)$ i przechodzi przez punkt $A(0, -3)$.

```derivation
title: 'Przykład 2 – wzór z wierzchołka i punktu'
task: 'W(-2,\ 5),\quad A(0,\ -3)'
idea: 'Znamy wierzchołek, więc zaczynamy od postaci kanonicznej $f(x) = a(x - p)^2 + q$ – brakuje w niej tylko $a$. Punkt $A$ leży na wykresie, więc jego współrzędne spełniają wzór funkcji: to daje równanie z jedną niewiadomą $a$. Na koniec rozwijamy nawias do postaci ogólnej.'
steps:
  - text: 'Wstawiamy $p = -2$ i $q = 5$:'
    eq: 'f(x) = a\bigl(x - (-2)\bigr)^2 + 5'
    op: 'Upraszczamy: $x - (-2) = x + 2$'
    why: 'Odjęcie liczby ujemnej jest równe dodaniu liczby przeciwnej: $-(-2) = +2$.'
  - eq: 'f(x) = a(x + 2)^2 + 5'
    op: 'Wstawiamy współrzędne punktu $A$: $x = 0$, $f(0) = -3$'
    why: 'Punkt leży na wykresie dokładnie wtedy, gdy jego współrzędne spełniają wzór funkcji. Po podstawieniu jedyną niewiadomą zostaje $a$.'
  - eq: 'a(0 + 2)^2 + 5 = -3'
    op: 'Liczymy $(0 + 2)^2 = 4$'
  - eq: '4a + 5 = -3'
    op: 'Odejmujemy $5$ od obu stron'
    why: 'Odjęcie tej samej liczby od obu stron równania zachowuje równość. Po lewej stronie zostaje samo $4a$.'
  - eq: '4a = -8'
    op: 'Dzielimy obie strony przez $4$'
  - eq: 'a = -2'
    op: 'Wstawiamy $a = -2$ do postaci kanonicznej'
  - eq: 'f(x) = -2(x + 2)^2 + 5'
    op: 'Rozwijamy kwadrat sumy: $(x + 2)^2 = x^2 + 4x + 4$'
    why: 'Polecenie prosi o postać ogólną, więc nawias trzeba rozwinąć. Najpierw potęga, dopiero potem mnożenie – dlatego $-2$ czeka przed nawiasem.'
  - eq: 'f(x) = -2(x^2 + 4x + 4) + 5'
    op: 'Mnożymy każdy wyraz nawiasu przez $-2$'
    why: 'Rozdzielność mnożenia: $-2$ trafia do wszystkich trzech wyrazów i każdemu zmienia znak.'
  - eq: 'f(x) = -2x^2 - 8x - 8 + 5'
    op: 'Redukujemy wyrazy wolne: $-8 + 5 = -3$'
final: 'f(x) = -2x^2 - 8x - 3'
result: 'Szybka kontrola: wyraz wolny $c = -3$, więc $f(0) = -3$ – wykres przechodzi przez $A(0, -3)$.'
```

### Przykład 3: Sprytny skrót z iloczynowej do kanonicznej

Funkcja kwadratowa $f$ ma miejsca zerowe $-1$ oraz $4$, a dla argumentu $2$ przyjmuje wartość $-12$. Zapisz jej wzór w postaci iloczynowej i kanonicznej.

```derivation
title: 'Przykład 3 – z postaci iloczynowej do kanonicznej przez symetrię'
intro: 'Dane: miejsca zerowe $-1$ i $4$ oraz wartość $f(2) = -12$.'
idea: 'Znamy miejsca zerowe, więc zaczynamy od postaci iloczynowej – brakuje w niej tylko $a$. Wierzchołek znajdziemy potem z symetrii paraboli, bez wymnażania nawiasów.'
parts:
  - label: 'a) postać iloczynowa'
    task: 'f(x) = a(x - x_1)(x - x_2)'
    steps:
      - text: 'Wstawiamy $x_1 = -1$ i $x_2 = 4$; pamiętamy, że $x - (-1) = x + 1$:'
        eq: 'f(x) = a(x + 1)(x - 4)'
        op: 'Wstawiamy $x = 2$ i $f(2) = -12$'
        why: 'Iloczyn $(x + 1)(x - 4)$ jest zerem dla $x = -1$ i $x = 4$ przy każdym $a$ – miejsca zerowe już się zgadzają. Które $a$ jest właściwe, rozstrzyga trzeci punkt wykresu: $(2, -12)$.'
      - eq: 'a(2 + 1)(2 - 4) = -12'
        op: 'Liczymy nawiasy: $3 \cdot (-2) = -6$'
      - eq: '-6a = -12'
        op: 'Dzielimy obie strony przez $-6$'
        why: 'Iloraz dwóch liczb ujemnych jest dodatni: $\frac{-12}{-6} = 2$.'
      - eq: 'a = 2'
        op: 'Wstawiamy $a = 2$ do postaci iloczynowej'
    final: 'f(x) = 2(x + 1)(x - 4)'
  - label: 'b) postać kanoniczna'
    task: 'f(x) = a(x - p)^2 + q'
    idea: 'Parabola jest symetryczna, więc wierzchołek leży w połowie między miejscami zerowymi – $p$ to ich średnia. $q = f(p)$ liczymy z postaci iloczynowej, bo tam wystarczy pomnożyć dwa nawiasy.'
    steps:
      - eq: 'p = \frac{-1 + 4}{2} = \frac{3}{2}'
        note: 'Czyli $p = 1{,}5$.'
        op: 'Wstawiamy $x = 1{,}5$ do postaci iloczynowej z a)'
      - eq: 'q = 2(1{,}5 + 1)(1{,}5 - 4)'
        op: 'Liczymy nawiasy: $2{,}5$ i $-2{,}5$'
        why: 'Wierzchołek leży w środku, więc jest tak samo daleko od obu miejsc zerowych – stąd w nawiasach ta sama liczba z przeciwnymi znakami.'
      - eq: 'q = 2 \cdot 2{,}5 \cdot (-2{,}5) = 5 \cdot (-2{,}5)'
        op: 'Mnożymy'
      - eq: 'q = -12{,}5 = -\frac{25}{2}'
        op: 'Wstawiamy $a = 2$, $p = \frac{3}{2}$, $q = -\frac{25}{2}$ do postaci kanonicznej'
        why: '$a$ jest to samo we wszystkich trzech postaciach – to ta sama parabola, tylko inaczej zapisana.'
    final: 'f(x) = 2\left(x - \frac{3}{2}\right)^2 - \frac{25}{2}'
```

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Pełna przemiana
prompt: 'Zapisz funkcję kwadratową $f(x) = 3x^2 + 12x + 9$ w postaci kanonicznej oraz w postaci iloczynowej.'
hint: 'Najpierw odczytaj $a = 3$, $b = 12$, $c = 9$. Do kanonicznej policz $p = -\frac{b}{2a}$ i $q = f(p)$. Do iloczynowej policz $\Delta$ albo przyrównaj postać kanoniczną do zera. Nie zgub trójki przed nawiasem!'
intro: 'Odczytujemy współczynniki: $a = 3$, $b = 12$, $c = 9$.'
idea: 'Postać kanoniczna – z wierzchołka: $p = -\frac{b}{2a}$, $q = f(p)$. Postać iloczynowa – z miejsc zerowych, które dają wzory z deltą. W obu przed nawiasem zostaje $a = 3$.'
parts:
  - label: 'a) postać kanoniczna'
    task: 'f(x) = a(x - p)^2 + q'
    steps:
      - eq: 'p = -\frac{12}{2 \cdot 3} = -\frac{12}{6} = -2'
        op: 'Liczymy $q = f(-2)$'
        why: 'Wierzchołek $(-2, q)$ leży na wykresie, więc $q$ to wartość funkcji dla $x = -2$.'
      - eq: 'q = 3 \cdot (-2)^2 + 12 \cdot (-2) + 9'
        op: 'Najpierw potęga, potem mnożenia: $3 \cdot 4 = 12$, $12 \cdot (-2) = -24$'
        why: '$(-2)^2 = (-2) \cdot (-2) = 4$ – kwadrat liczby ujemnej jest dodatni.'
      - eq: 'q = 12 - 24 + 9 = -3'
        op: 'Wstawiamy $a = 3$, $p = -2$, $q = -3$'
        why: 'Przy $p = -2$ w nawiasie pojawia się plus: $x - (-2) = x + 2$.'
    final: 'f(x) = 3(x + 2)^2 - 3'
  - label: 'b) postać iloczynowa'
    task: 'f(x) = a(x - x_1)(x - x_2)'
    steps:
      - eq: '\Delta = 12^2 - 4 \cdot 3 \cdot 9 = 144 - 108 = 36'
        op: 'Delta dodatnia, $\sqrt{\Delta} = 6$ – liczymy $x_1$ (z minusem przed $\sqrt{\Delta}$)'
        why: 'Wzory na pierwiastki to $p = -\frac{b}{2a}$ minus albo plus $\frac{\sqrt{\Delta}}{2a}$. Dodatnia delta daje dwa różne wyniki – dwa miejsca zerowe po obu stronach $p = -2$.'
      - eq: 'x_1 = \frac{-12 - 6}{6} = -3'
        op: 'Teraz z plusem przed $\sqrt{\Delta}$'
      - eq: 'x_2 = \frac{-12 + 6}{6} = -1'
        op: 'Wstawiamy $a = 3$, $x_1 = -3$, $x_2 = -1$'
        why: 'Minusy przy miejscach zerowych zamieniają się w plusy: $x - (-3) = x + 3$, $x - (-1) = x + 1$. Trójki z przodu nie wolno zgubić.'
    final: 'f(x) = 3(x + 3)(x + 1)'
answer: |
  *Wskazówka alternatywna:* miejsca zerowe można też znaleźć bezpośrednio z postaci kanonicznej, rozwiązując równanie $3(x + 2)^2 - 3 = 0$, co po podzieleniu przez $3$ daje $(x + 2)^2 = 1$, a stąd $x + 2 = 1$ (czyli $x = -1$) lub $x + 2 = -1$ (czyli $x = -3$).
```

```reveal
title: Zadanie 2 – Czy ta parabola ma postać iloczynową?
prompt: 'Funkcja kwadratowa dana jest wzorem $g(x) = 2(x - 3)^2 + 5$. Rozstrzygnij bez obliczania delty, czy tę funkcję można zapisać w postaci iloczynowej, i uzasadnij odpowiedź.'
hint: 'Zastanów się, jaka może być najmniejsza wartość wyrażenia $2(x - 3)^2 + 5$ dla dowolnego $x \in \mathbb{R}$. Czy $g(x)$ może kiedykolwiek wynieść zero?'
idea: 'Postać iloczynowa istnieje tylko wtedy, gdy funkcja ma miejsca zerowe. Wystarczy więc pokazać, że $g(x)$ nigdy nie jest zerem – zaczynamy od tego, że kwadrat nie bywa ujemny.'
steps:
  - eq: '(x - 3)^2 \ge 0'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Kwadrat to liczba pomnożona przez samą siebie – dwa czynniki o tym samym znaku dają iloczyn nieujemny. Mnożenie nierówności przez liczbę dodatnią nie zmienia jej zwrotu: dwa razy więcej niż coś nieujemnego nadal jest nieujemne.'
  - eq: '2(x - 3)^2 \ge 0'
    op: 'Dodajemy $5$ do obu stron'
    why: 'Dodanie tej samej liczby do obu stron nie zmienia zwrotu nierówności. Po lewej powstaje cały wzór $g(x)$.'
  - eq: 'g(x) = 2(x - 3)^2 + 5 \ge 5'
    op: 'Najmniejsza wartość to $5$, a $5 > 0$'
    why: 'Wierzchołek $W(3, 5)$ leży nad osią $x$, a ramiona idą w górę ($a = 2 > 0$) – parabola tylko oddala się od osi.'
final: 'g(x) > 0 \quad \text{dla każdego } x \in \mathbb{R}'
result: '**Nie można** zapisać funkcji $g$ w postaci iloczynowej w zbiorze liczb rzeczywistych – funkcja nie ma miejsc zerowych ($\Delta < 0$), a bez nich postać iloczynowa nie istnieje.'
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
        feedback: 'Po rozwinięciu $(x - 3)^2 + 11$ daje wyraz wolny $9 + 11 = 20$, a nie $11$. Poprawną wartość $q$ daje obliczenie $f(3) = 2$.'
      - text: '$f(x) = (x - 6)^2 - 25$'
        feedback: 'Zapomniano podzielić $-b$ przez $2a$: $p = \frac{6}{2} = 3$, a nie $6$.'
      - text: '$f(x) = (x - 3)^2 + 2$'
        correct: true
    explanation: |
      Najpierw wyznaczamy pierwszą współrzędną wierzchołka:

      $$
      p = -\frac{-6}{2 \cdot 1} = 3
      $$

      Następnie obliczamy drugą współrzędną jako wartość $f(3)$:

      $$
      q = 3^2 - 6 \cdot 3 + 11 = 2
      $$

      Po podstawieniu $a = 1$, $p = 3$ i $q = 2$ do postaci kanonicznej otrzymujemy:

      $$
      f(x) = (x - 3)^2 + 2
      $$

  - question: 'Wykres funkcji kwadratowej ma miejsca zerowe $2$ i $6$ oraz przecina oś $OY$ w punkcie $(0, 24)$. Ile wynosi współczynnik $a$ tej funkcji?'
    options:
      - text: '$a = -2$'
        feedback: 'Sprawdź iloczyn dwóch liczb ujemnych: $(-2) \cdot (-6) = 12$, skąd równanie $12a = 24$ daje dodatnie $a = 2$.'
      - text: '$a = 2$'
        correct: true
      - text: '$a = 3$'
        feedback: 'Podstaw $x = 0$ do $a(x - 2)(x - 6)$: otrzymasz $a \cdot (-2) \cdot (-6) = 12a$, a $24 : 12 = 2$.'
      - text: '$a = 24$'
        feedback: 'Liczba $24$ to wyraz wolny $c$ w postaci ogólnej, a nie współczynnik $a$ przy $x^2$.'
    explanation: |
      Zapisujemy postać iloczynową dla miejsc zerowych $2$ i $6$:

      $$
      f(x) = a(x - 2)(x - 6)
      $$

      Wykorzystujemy warunek $f(0) = 24$:

      $$
      a(0 - 2)(0 - 6) = 24
      $$

      Mnożymy oba nawiasy i wyznaczamy $a$:

      $$
      12a = 24
      $$

      $$
      a = 2
      $$
```

## Podsumowanie

- **Trzy okulary na jedną parabolę:** postać ogólna $ax^2 + bx + c$ pokazuje przecięcie z osią $OY$ w punkcie $(0, c)$, kanoniczna $a(x - p)^2 + q$ od razu ujawnia wierzchołek $W(p, q)$, a iloczynowa $a(x - x_1)(x - x_2)$ wskazuje miejsca zerowe $x_1$ i $x_2$.
- **Współczynnik $a$ jest ten sam we wszystkich trzech postaciach:** zawsze decyduje o kierunku i szerokości ramion paraboli i nigdy nie wolno go zgubić przy zamianie postaci.
- **Postać iloczynowa istnieje tylko dla $\Delta \ge 0$:** gdy parabola nie ma punktów wspólnych z osią $OX$ ($\Delta < 0$), zapis iloczynowy w liczbach rzeczywistych nie istnieje.
- **Wierzchołek z symetrii i ze wzoru:** $p = -\frac{b}{2a}$ (a jeśli istnieją miejsca zerowe, to również dokładnie w połowie między nimi: $p = \frac{x_1 + x_2}{2}$), natomiast drugą współrzędną najwygodniej policzyć jako $q = f(p)$ lub ze wzoru $q = -\frac{\Delta}{4a}$.
- **Wybór strategii:** znając wierzchołek – zaczynaj od kanonicznej; znając miejsca zerowe – zaczynaj od iloczynowej; znając przecięcie z osią $OY$ i inne punkty – sięgaj po ogólną.
