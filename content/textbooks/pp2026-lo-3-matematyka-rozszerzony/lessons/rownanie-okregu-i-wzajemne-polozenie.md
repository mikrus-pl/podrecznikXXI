---
title: "Równanie okręgu oraz wzajemne położenie prostej i okręgu i dwóch okręgów"
requirements: ["IX.1", "IX.2", "IX.4"]
minutes: 45
status: szkic
goals:
  - zapiszesz równanie okręgu w postaci kanonicznej oraz odczytasz jego środek i promień także po zwinięciu postaci rozwiniętej do pełnych kwadratów,
  - ustalisz wzajemne położenie prostej i okręgu metodą geometryczną (przez odległość środka od prostej) oraz metodą algebraiczną,
  - ustalisz wzajemne położenie dwóch okręgów przez porównanie odległości ich środków z sumą i różnicą promieni,
  - wyznaczysz dokładne współrzędne punktów wspólnych prostej i okręgu oraz dwóch okręgów.
keywords: [równanie okręgu, postać kanoniczna okręgu, prosta styczna do okręgu, prosta sieczna, wzajemne położenie dwóch okręgów, okręgi styczne, geometria analityczna]
---

## Nadajnik radiowy na mapie – jak opisać okrąg za pomocą algebry?

Wyobraź sobie nadajnik radiowy ustawiony w punkcie $S = (2;\; -1)$ na mapie z układem współrzędnych, którego sygnał sięga dokładnie na odległość $5\text{ km}$. Jak matematycznie opisać granicę zasięgu tego nadajnika? Ta granica to okrąg o środku $S = (2;\; -1)$ i promieniu $r = 5$, czyli zbiór wszystkich punktów $P = (x;\; y)$, których odległość od punktu $S$ jest równa $5$.

Zapisz ten warunek za pomocą wzoru na odległość dwóch punktów na płaszczyźnie:

$$
\sqrt{(x - 2)^2 + \bigl(y - (-1)\bigr)^2} = 5
$$

Obie strony równości są nieujemne, więc po podniesieniu obu stron do kwadratu otrzymujemy równoważne równanie pozbawione pierwiastka:

$$
(x - 2)^2 + (y + 1)^2 = 25
$$

Przetestuj to równanie na trzech konkretnych punktach mapy:
- dla punktu $A = (5;\; 3)$ wyrażenie $(5 - 2)^2 + (3 + 1)^2$ daje sumę $9 + 16$, czyli $25$ – punkt $A$ leży **dokładnie na okręgu** (na samej granicy zasięgu);
- dla punktu $B = (3;\; 1)$ wyrażenie $(3 - 2)^2 + (1 + 1)^2$ daje sumę $1 + 4$, czyli $5$ (mniej niż $25$) – odległość od nadajnika jest mniejsza niż $5$, więc punkt $B$ leży **wewnątrz okręgu**;
- dla punktu $C = (6;\; 3)$ wyrażenie $(6 - 2)^2 + (3 + 1)^2$ daje sumę $16 + 16$, czyli $32$ (więcej niż $25$) – punkt $C$ leży **na zewnątrz okręgu** (poza zasięgiem sygnału).

Zauważ, dlaczego okręgu nie opisujemy wzorem jednej funkcji $y = f(x)$: prosta pionowa (na przykład $x = 5$) potrafi przeciąć okrąg w dwóch różnych punktach (tutaj $(5;\; 3)$ oraz $(5;\; -5)$), a funkcja każdemu argumentowi $x$ przyporządkowuje co najwyżej jedną wartość $y$. Równanie okręgu omija to ograniczenie i pozwala zamieniać wszystkie pytania o styczne, sieczne i przecięcia okręgów na precyzyjne rachunki algebraiczne.

```recap
title: Zanim zaczniesz – przypomnij sobie trzy narzędzia z poziomu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wzór na odległość punktów, wzory skróconego mnożenia lub własność stycznej do okręgu.
tabs:
  - label: Odległość dwóch punktów i środek odcinka
    text: 'Odległość punktów $A = (x_A;\; y_A)$ i $B = (x_B;\; y_B)$ wynosi $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, a środek odcinka $AB$ ma współrzędne $\left(\frac{x_A + x_B}{2};\; \frac{y_A + y_B}{2}\right)$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości i środka odcinka
  - label: Wzory skróconego mnożenia 2. stopnia
    text: 'Kwadrat sumy $(x + p)^2 = x^2 + 2px + p^2$ oraz kwadrat różnicy $(x - p)^2 = x^2 - 2px + p^2$ działają w obie strony: z wyrażenia $x^2 - 6x$ potrafimy odtworzyć pełny kwadrat $(x - 3)^2 - 9$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Styczna do okręgu w planimetrii
    text: 'Prosta styczna do okręgu ma z nim dokładnie jeden punkt wspólny (punkt styczności) i jest zawsze prostopadła do promienia poprowadzonego do tego punktu.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: Wróć do stycznych i okręgu
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wzór na odległość punktów rodzi postać kanoniczną okręgu, zwijanie wzorów skróconego mnożenia przywraca ją z postaci rozwiniętej, a prostopadłość stycznej do promienia sprawia, że warunek styczności sprowadza się wprost do równości $d(S, k) = r$.'
```

## Postać kanoniczna równania okręgu i zwijanie do pełnych kwadratów

```callout
kind: definicja
title: Równanie okręgu w postaci kanonicznej
text: |
  **Równaniem okręgu w postaci kanonicznej** o środku w punkcie $S = (a;\; b)$ i promieniu $r > 0$ nazywamy równanie:

  $$
  (x - a)^2 + (y - b)^2 = r^2
  $$

  Zwróć uwagę na dwa kluczowe szczegóły przy odczytywaniu danych ze wzoru:
  - wewnątrz nawiasów stoją **znaki przeciwne** do współrzędnych środka (na przykład w równaniu $(x + 4)^2 + (y - 3)^2 = 12$ mamy $(x - (-4))^2$, więc środek to $S = (-4;\; 3)$);
  - po prawej stronie stoi **kwadrat promienia** $r^2$, a nie sam promień (z liczby $12$ odczytujemy promień $r = \sqrt{12}$, czyli $2\sqrt{3}$).
```

Często w zadaniach równanie okręgu jest zapisane w **postaci rozwiniętej**, na przykład $x^2 + y^2 - 6x + 4y - 3 = 0$, z której nie widać od razu ani środka, ani promienia. Aby wrócić do postaci kanonicznej, grupujemy wyrazy z $x$ i wyrazy z $y$, a następnie **uzupełniamy oba wyrażenia do pełnych kwadratów** (dodając kwadrat połowy współczynnika stojącego przy $x$ oraz przy $y$).

```derivation
title: Od postaci rozwiniętej do postaci kanonicznej okręgu
intro: 'Wyznacz środek $S$ oraz promień $r$ okręgu opisanego równaniem $x^2 + y^2 - 6x + 4y - 3 = 0$.'
task: 'x^2 + y^2 - 6x + 4y - 3 = 0'
idea: 'Równanie okręgu o środku $S = (a;\; b)$ i promieniu $r$ to $(x - a)^2 + (y - b)^2 = r^2$ – twierdzenie Pitagorasa dla odległości punktu $(x;\; y)$ od środka. Żeby je odzyskać, uzupełniamy wyrazy z $x$ i z $y$ do pełnych kwadratów: $x^2 - 6x$ to początek $(x - 3)^2 = x^2 - 6x + 9$ – brakuje tylko $9$.'
steps:
  - eq: 'x^2 + y^2 - 6x + 4y - 3 = 0'
    op: 'Grupujemy wyrazy z $x$ i z $y$, a $3$ dodajemy do obu stron'
    why: 'Kolejność dodawania można zmieniać, więc zbieramy razem to, co dotyczy $x$, i to, co dotyczy $y$. Dodanie $3$ do obu stron zachowuje równość.'
  - eq: '(x^2 - 6x) + (y^2 + 4y) = 3'
    op: 'Dodajemy do obu stron $\left(\frac{-6}{2}\right)^2 = 9$ oraz $\left(\frac{4}{2}\right)^2 = 4$'
    why: 'Kwadrat różnicy to $(x - p)^2 = x^2 - 2px + p^2$. Wyraz $-6x$ mówi, że $2p = 6$, czyli $p = 3$ – do pełnego kwadratu brakuje $p^2 = 9$. Przy $y$ tak samo brakuje $2^2 = 4$. Dopisujemy te liczby po obu stronach, żeby równanie się nie zmieniło.'
  - eq: '(x^2 - 6x + 9) + (y^2 + 4y + 4) = 3 + 9 + 4'
    op: 'Zwijamy nawiasy do kwadratów i dodajemy liczby po prawej'
    why: '$x^2 - 6x + 9 = (x - 3)^2$ oraz $y^2 + 4y + 4 = (y + 2)^2$ – wzory skróconego mnożenia czytane od tyłu.'
  - eq: '(x - 3)^2 + (y + 2)^2 = 16'
    op: 'Odczytujemy środek i promień'
    why: '$(y + 2)^2$ to $\bigl(y - (-2)\bigr)^2$, więc druga współrzędna środka to $-2$. Prawa strona to $r^2 = 16$, a promień jest dodatni, więc $r = 4$.'
final: 'S = (3;\; -2), \qquad r = 4'
```

```callout
kind: uwaga
title: Nie każde równanie z sumą kwadratów opisuje okrąg!
text: |
  Po zwinięciu wyrażenia do postaci $(x - a)^2 + (y - b)^2 = K$ zawsze spójrz na znak liczby $K$ po prawej stronie:
  - gdy **$K > 0$** – równanie opisuje okrąg o środku $S = (a;\; b)$ i promieniu $r = \sqrt{K}$;
  - gdy **$K = 0$** – jedynym punktem spełniającym równanie jest sam punkt $S = (a;\; b)$ (ponieważ suma kwadratów jest zerem tylko wtedy, gdy oba nawiasy są równe zeru);
  - gdy **$K < 0$** – zbiór rozwiązań jest **pusty** (suma kwadratów dwóch liczb rzeczywistych nigdy nie może być ujemna).
```

## Wzajemne położenie prostej i okręgu oraz wyznaczanie punktów wspólnych

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Odległość środka od prostej kontra promień'
caption: 'Zielony odcinek to d(S, k), fioletowy przerywany – promień r w tę samą stronę. Pod rysunkiem oś porównania d z r. Romb na prostej (albo suwak C) przesuwa prostą równolegle.'
height: 480
params: { tryb: okrag, a: 1, b: -2, xmin: -7, xmax: 9, ymin: -8, ymax: 4 }
controls:
  - { id: C, label: 'Wyraz wolny C', type: slider, min: -35, max: 35, step: 1, value: -4 }
  - { id: r, label: 'Promień r', type: slider, min: 1, max: 7, step: 1, value: 5 }
steps:
  - title: 'Przykład: sieczna'
    text: 'Okrąg $(x - 1)^2 + (y + 2)^2 = 25$ i prosta $x - y - 4 = 0$. Odległość $d(S, k) = \frac{\sqrt{2}}{2} \approx 0{,}71$ jest dużo mniejsza od $r = 5$, więc prosta przecina okrąg w dwóch punktach: $(5, 1)$ i $(-2, -6)$.'
    focus: odleglosc
    state: { A: 1, B: -1, C: -4, r: 5 }
  - title: Prosta przez środek
    text: 'Teraz prosta $3x + 4y + 5 = 0$: przechodzi przez $S = (1, -2)$, bo $3 - 8 + 5 = 0$. Odległość $d = 0$, a punkty wspólne są końcami średnicy.'
    state: { A: 3, B: 4, C: 5, r: 5 }
  - title: Odsuwamy prostą
    text: 'Dla $3x + 4y - 10 = 0$ mamy $d = \frac{\lvert 3 - 8 - 10 \rvert}{5} = 3 < 5$ – nadal sieczna, ale punkty wspólne zbliżyły się do siebie.'
    state: { A: 3, B: 4, C: -10, r: 5 }
  - title: Styczna – d = r
    text: 'Dla $3x + 4y - 20 = 0$ odległość $d = \frac{25}{5} = 5 = r$. Punkt wspólny jest jeden: $T = (4, 2)$ – koniec promienia prostopadłego do prostej.'
    focus: punkty-wspolne
    state: { A: 3, B: 4, C: -20, r: 5 }
  - title: Rozłączna – d > r
    text: 'Dla $3x + 4y - 30 = 0$ odległość $d = 7 > 5$: zielony odcinek wystaje poza okrąg i prosta go omija.'
    focus: porownanie
    state: { A: 3, B: 4, C: -30, r: 5 }
  - title: Twoja kolej
    text: 'Przesuwaj prostą rombem albo suwakiem $C$ i zmieniaj promień. Znajdź drugą prostą postaci $3x + 4y + C = 0$ styczną do okręgu o promieniu $5$ – z drugiej strony środka.'
    state: { A: 3, B: 4, C: 5, r: 5 }
parts:
  - id: okrag
    name: Okrąg o(S, r)
    text: 'Zbiór punktów odległych od $S$ dokładnie o $r$: $(x - a)^2 + (y - b)^2 = r^2$.'
  - id: srodek
    name: Środek S
    text: 'Od niego mierzymy odległość do prostej.'
  - id: prosta
    name: Prosta k
    text: 'W postaci ogólnej $Ax + By + C = 0$; zmiana $C$ przesuwa ją równolegle.'
  - id: odleglosc
    name: Odległość d(S, k)
    text: 'Odcinek prostopadły do $k$: $d = \frac{\lvert A a + B b + C \rvert}{\sqrt{A^2 + B^2}}$.'
  - id: promien
    name: Promień r
    text: 'Narysowany obok odcinka $d$, w tę samą stronę – widać od razu, który jest dłuższy.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: 'Dwa dla $d < r$, jeden (punkt styczności) dla $d = r$, żadnego dla $d > r$.'
  - id: porownanie
    name: Oś porównania
    text: 'Trójkąt to $d$, kółko to $r$: lewa strefa – sieczna, kółko – styczna, prawa strefa – rozłączna.'
```

Prosta $k$ i okrąg $o(S, r)$ na płaszczyźnie mogą mieć zero, jeden albo dwa punkty wspólne. Możesz to rozstrzygnąć na **dwa wzajemnie uzupełniające się sposoby**:

1. **Metoda geometryczna (najszybsza do klasyfikacji i zadań z parametrem):** obliczasz odległość środka okręgu $S$ od prostej $k$, korzystając ze wzoru $d(S, k) = \frac{\lvert A x_S + B y_S + C \rvert}{\sqrt{A^2 + B^2}}$, i porównujesz ją z promieniem $r$.
2. **Metoda algebraiczna (niezbędna do znalezienia współrzędnych punktów wspólnych):** układasz układ równań złożony z równania prostej i równania okręgu, wyznaczasz z równania prostej jedną niewiadomą (tę, przy której współczynnik $A$ lub $B$ jest różny od zera) i podstawiasz do równania okręgu – otrzymujesz równanie kwadratowe o wyróżniku $\Delta$.

| Warunek geometryczny | Wyróżnik $\Delta$ układu | Liczba punktów wspólnych | Nazwa wzajemnego położenia |
| :--- | :--- | :--- | :--- |
| $d(S, k) > r$ | $\Delta < 0$ | $0$ punktów wspólnych | Prosta i okrąg są **rozłączne** |
| $d(S, k) = r$ | $\Delta = 0$ | $1$ punkt wspólny | Prosta jest **styczna** do okręgu |
| $d(S, k) < r$ | $\Delta > 0$ | $2$ punkty wspólne | Prosta jest **sieczną** okręgu |

Zobacz na przykładzie, jak obie metody współpracują ze sobą krok po kroku.

```derivation
title: 'Przykład 1: Prosta i okrąg – położenie i punkty wspólne'
intro: 'Ustal wzajemne położenie okręgu $o: (x - 1)^2 + (y + 2)^2 = 25$ oraz prostej $k: x - y - 4 = 0$, a jeśli mają punkty wspólne, wyznacz ich współrzędne.'
idea: 'Okrąg to wszystkie punkty odległe od środka o $r$. Położenie prostej rozstrzyga więc jej odległość $d$ od środka: $d < r$ – sieczna, $d = r$ – styczna, $d > r$ – brak punktów wspólnych. Same punkty wspólne spełniają jednocześnie równanie prostej i okręgu – rozwiązujemy układ, wstawiając $y$ z prostej do okręgu.'
parts:
  - label: 'Położenie: odległość środka od prostej'
    task: 'd(S, k) = \frac{\lvert A x_S + B y_S + C \rvert}{\sqrt{A^2 + B^2}}'
    steps:
      - text: 'Z postaci kanonicznej: $S = (1;\; -2)$, $r = \sqrt{25} = 5$. Prosta $k: 1 \cdot x - 1 \cdot y - 4 = 0$:'
        eq: 'd(S, k) = \frac{\lvert 1 \cdot 1 - 1 \cdot (-2) - 4 \rvert}{\sqrt{1^2 + (-1)^2}}'
        op: 'Licznik: $\lvert 1 + 2 - 4 \rvert = \lvert -1 \rvert = 1$; mianownik: $\sqrt{2}$'
      - eq: 'd(S, k) = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \approx 0{,}71'
        op: 'Porównujemy z promieniem $r = 5$'
        why: 'Prosta przechodzi bliżej środka niż brzeg okręgu, więc wchodzi do wnętrza koła – musi przeciąć okrąg dwa razy: przy wejściu i przy wyjściu.'
    final: 'd(S, k) < r, \quad \text{prosta } k \text{ jest sieczną}'
  - label: 'Punkty wspólne: układ równań'
    task: '(x - 1)^2 + (y + 2)^2 = 25, \quad x - y - 4 = 0'
    steps:
      - label: 'Podstawienie'
        text: 'Z równania prostej (dodajemy $y$ do obu stron):'
        eq: 'y = x - 4'
        op: 'Wstawiamy $x - 4$ w miejsce $y$ do równania okręgu'
        why: 'Punkt wspólny leży na obu liniach, więc jego $y$ równa się $x - 4$ i jednocześnie spełnia równanie okręgu. Po podstawieniu zostaje jedna niewiadoma $x$.'
      - eq: '(x - 1)^2 + \bigl((x - 4) + 2\bigr)^2 = 25'
        op: 'Upraszczamy drugi nawias: $(x - 4) + 2 = x - 2$'
      - eq: '(x - 1)^2 + (x - 2)^2 = 25'
        op: 'Rozwijamy kwadraty'
        why: 'Kwadrat różnicy: $(x - p)^2 = x^2 - 2px + p^2$.'
      - eq: 'x^2 - 2x + 1 + x^2 - 4x + 4 = 25'
        op: 'Redukujemy wyrazy podobne'
      - label: 'Równanie kwadratowe'
        eq: '2x^2 - 6x + 5 = 25'
        op: 'Odejmujemy $25$ od obu stron'
      - eq: '2x^2 - 6x - 20 = 0'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Zero podzielone przez $2$ zostaje zerem, a współczynniki robią się mniejsze.'
      - eq: 'x^2 - 3x - 10 = 0'
        op: 'Rozkładamy na czynniki'
        why: 'Szukamy dwóch liczb o sumie $-3$ i iloczynie $-10$: to $-5$ i $2$.'
      - eq: '(x - 5)(x + 2) = 0'
        op: 'Każdy czynnik przyrównujemy do zera'
        why: 'Iloczyn jest zerem wtedy i tylko wtedy, gdy któryś czynnik jest zerem.'
      - label: 'Druga współrzędna'
        eq: 'x_1 = 5 \qquad \text{lub} \qquad x_2 = -2'
        op: 'Drugą współrzędną liczymy z $y = x - 4$'
        why: 'Punkt wspólny leży na prostej, więc jego $y$ wynika z równania prostej – nie trzeba wracać do okręgu.'
      - eq: 'y_1 = 5 - 4 = 1, \qquad y_2 = -2 - 4 = -6'
    final: 'P_1 = (5;\; 1), \qquad P_2 = (-2;\; -6)'
result: 'Sprawdzenie w równaniu okręgu: dla $P_1 = (5;\; 1)$ mamy $4^2 + 3^2 = 25$, a dla $P_2 = (-2;\; -6)$ mamy $(-3)^2 + (-4)^2 = 25$.'
```

```recap
title: Zanim zbadasz dwa okręgi – przypomnij sobie równania kwadratowe i wartość bezwzględną
prompt: Wybierz kartę, jeśli chcesz szybko odświeżyć narzędzia używane przy przecięciach okręgów.
tabs:
  - label: Równania kwadratowe i wyróżnik delta
    text: 'Równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma dwa rozwiązania dla $\Delta > 0$, jedno dla $\Delta = 0$ i zero rozwiązań rzeczywistych dla $\Delta < 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Różnica promieni z wartością bezwzględną
    text: 'Zapis $\lvert r_1 - r_2 \rvert$ oznacza dodatnią różnicę między większym a mniejszym promieniem, dzięki czemu wzory działają niezależnie od tego, który z dwóch okręgów jest większy.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: Wróć do wartości bezwzględnej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Przy dwóch okręgach o promieniach $r_1$ i $r_2$ porównujemy odległość ich środków $d = \lvert S_1 S_2 \rvert$ z dwoma progami: różnicą $\lvert r_1 - r_2 \rvert$ oraz sumą $r_1 + r_2$. Natomiast znalezienie punktów wspólnych sprowadzimy po odjęciu równań do równania kwadratowego.'
```

## Wzajemne położenie dwóch okręgów i wyznaczanie ich punktów wspólnych

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Dwie monety: d kontra |r₁ − r₂| i r₁ + r₂'
caption: 'Okrąg o₁ stoi, środek S₂ przeciągasz (albo ustawiasz suwakami). Pod rysunkiem oś odległości środków d z dwoma progami – podświetlona strefa to bieżące położenie.'
height: 480
params: { tryb: okregi, a1: 0, b1: 0, r1: 5 }
controls:
  - { id: a2, label: 'S₂: pierwsza współrzędna', type: slider, min: -3, max: 12, step: 1, value: 9 }
  - { id: b2, label: 'S₂: druga współrzędna', type: slider, min: -6, max: 12, step: 1, value: 0 }
  - { id: r2, label: 'Promień r₂', type: slider, min: 1, max: 7, step: 1, value: 2 }
  - { id: cieciwa, label: 'Prosta o₁ − o₂', type: toggle, value: false }
steps:
  - title: Monety osobno
    text: 'Duża moneta $r_1 = 5$, mała $r_2 = 2$, środki w odległości $d = 9$. Ponieważ $9 > 5 + 2$, okręgi są **rozłączne zewnętrznie**.'
    focus: os-d
    state: { a1: 0, b1: 0, r1: 5, a2: 9, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
  - title: Dotknięcie z zewnątrz
    text: 'Dla $d = 7 = r_1 + r_2$ brzegi stykają się w jednym punkcie – okręgi **styczne zewnętrznie**.'
    focus: punkty-wspolne
    state: { a1: 0, b1: 0, r1: 5, a2: 7, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
  - title: Nachodzą na siebie
    text: 'Dla $d = 5$ mamy $3 < 5 < 7$: okręgi **przecinają się** w dwóch punktach.'
    state: { a1: 0, b1: 0, r1: 5, a2: 5, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
  - title: Dotknięcie od środka
    text: 'Dla $d = 3 = \lvert r_1 - r_2 \rvert$ mała moneta leży w dużej i dotyka jej brzegu – okręgi **styczne wewnętrznie**.'
    state: { a1: 0, b1: 0, r1: 5, a2: 3, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
  - title: Całkiem w środku
    text: 'Dla $d = 1 < 3$ okręgi są **rozłączne wewnętrznie**, a dla $d = 0$ – współśrodkowe. Gdyby jeszcze $r_1 = r_2$, okręgi by się pokryły.'
    state: { a1: 0, b1: 0, r1: 5, a2: 1, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
  - title: 'Przykład 2: punkty wspólne'
    text: 'Okręgi o środkach $(1, 2)$ i $(6, 7)$ i promieniach $5$: $d = 5\sqrt{2} \approx 7{,}07 < 10$. Odjęcie równań daje prostą $x + y - 8 = 0$ – przechodzi przez oba punkty wspólne $(1, 7)$ i $(6, 2)$.'
    focus: cieciwa
    state: { a1: 1, b1: 2, r1: 5, a2: 6, b2: 7, r2: 5, cieciwa: true, xmin: -5, xmax: 12, ymin: -4, ymax: 13 }
  - title: Twoja kolej
    text: 'Przeciągnij środek $S_2$ i zmieniaj $r_2$. Ustaw okręgi styczne wewnętrznie na dwa różne sposoby.'
    state: { a1: 0, b1: 0, r1: 5, a2: 9, b2: 0, r2: 2, cieciwa: false, xmin: -6, xmax: 12, ymin: -6, ymax: 6 }
parts:
  - id: okrag-1
    name: Okrąg o₁
    text: 'Duża moneta: środek $S_1$, promień $r_1$.'
  - id: okrag-2
    name: Okrąg o₂
    text: 'Mała moneta: środek $S_2$ (przeciągnij go), promień $r_2$.'
  - id: odleglosc
    name: Odległość środków d
    text: '$d = \lvert S_1 S_2 \rvert = \sqrt{(a_2 - a_1)^2 + (b_2 - b_1)^2}$.'
  - id: os-d
    name: Oś d z progami
    text: 'Progi $\lvert r_1 - r_2 \rvert$ i $r_1 + r_2$ dzielą oś na strefy położeń; w progach – styczność.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: 'Liczone z równań: dwa, jeden albo żaden.'
  - id: cieciwa
    name: Prosta o₁ − o₂
    text: 'Po odjęciu równań okręgów znikają $x^2$ i $y^2$ – zostaje prosta przez punkty wspólne.'
```

Wyobraź sobie dwie monety na stole: większą o promieniu $r_1 = 5\text{ cm}$ i mniejszą o promieniu $r_2 = 2\text{ cm}$. Przesuwaj powoli mniejszą monetę z daleka w stronę środka większej monety, obserwując odległość $d = \lvert S_1 S_2 \rvert$ między ich środkami:

- gdy $d = 9\text{ cm}$ (więcej niż suma promieni $5 + 2 = 7\text{ cm}$), monety leżą całkowicie osobno – okręgi są **rozłączne zewnętrznie** ($0$ punktów wspólnych);
- w momencie $d = 7\text{ cm}$ (dokładnie $r_1 + r_2$) krawędzie monet stykają się od zewnątrz – okręgi są **styczne zewnętrznie** ($1$ punkt wspólny);
- gdy $d$ leży między $3\text{ cm}$ a $7\text{ cm}$ (czyli między $\lvert r_1 - r_2 \rvert$ a $r_1 + r_2$), krawędzie monet nachodzą na siebie – okręgi **przecinają się** ($2$ punkty wspólne);
- w momencie $d = 3\text{ cm}$ (dokładnie $\lvert r_1 - r_2 \rvert$) mniejsza moneta leży już całkowicie wewnątrz większej, dotykając jej brzegu w jednym miejscu – okręgi są **styczne wewnętrznie** ($1$ punkt wspólny);
- gdy $0 \le d < 3\text{ cm}$, mniejsza moneta leży swobodnie wewnątrz większej, nie dotykając jej brzegu – okręgi są **rozłączne wewnętrznie** ($0$ punktów wspólnych; dla $d = 0$ przy $r_1 \neq r_2$ nazywamy je dodatkowo okręgami **współśrodkowymi**).

| Warunek dla $d = \lvert S_1 S_2 \rvert$ | Wzajemne położenie dwóch okręgów | Liczba punktów wspólnych |
| :--- | :--- | :--- |
| $d > r_1 + r_2$ | Rozłączne zewnętrznie | $0$ |
| $d = r_1 + r_2$ | Styczne zewnętrznie | $1$ |
| $\lvert r_1 - r_2 \rvert < d < r_1 + r_2$ | Przecinające się | $2$ |
| $d = \lvert r_1 - r_2 \rvert$ (oraz $r_1 \neq r_2$) | Styczne wewnętrznie | $1$ |
| $0 \le d < \lvert r_1 - r_2 \rvert$ | Rozłączne wewnętrznie (dla $d = 0$: współśrodkowe) | $0$ |
| $d = 0$ oraz $r_1 = r_2$ | Pokrywające się | nieskończenie wiele |

A jak algebraicznie znaleźć współrzędne punktów wspólnych dwóch przecinających się (lub stycznych) okręgów? Obie postacie rozwinięte zaczynają się od tej samej sumy **$x^2 + y^2$**! Gdy oba okręgi mają **różne środki** ($S_1 \neq S_2$) i **odejmiesz oba równania stronami**, wyrazy $x^2$ i $y^2$ znoszą się i zostaje **równanie liniowe** prostej przechodzącej przez wszystkie ewentualne punkty wspólne obu okręgów. Wystarczy potem rozwiązać układ tej jednej prostej z prostszym okręgiem!

```derivation
title: 'Przykład 2: Dwa okręgi – położenie i punkty wspólne'
intro: 'Ustal wzajemne położenie okręgów $o_1: (x - 1)^2 + (y - 2)^2 = 25$ oraz $o_2: (x - 6)^2 + (y - 7)^2 = 25$, a następnie znajdź współrzędne ich punktów wspólnych.'
idea: 'Położenie dwóch okręgów rozstrzyga odległość środków $d$ porównana z $\lvert r_1 - r_2 \rvert$ i $r_1 + r_2$. Punkty wspólne spełniają oba równania naraz. Po rozwinięciu oba zaczynają się od $x^2 + y^2$, więc ich różnica jest równaniem prostej przechodzącej przez oba punkty wspólne – tę prostą przecinamy z jednym z okręgów.'
parts:
  - label: 'Położenie okręgów'
    task: 'd = \lvert S_1 S_2 \rvert'
    steps:
      - text: 'Z równań: $S_1 = (1;\; 2)$, $r_1 = 5$ oraz $S_2 = (6;\; 7)$, $r_2 = 5$.'
        eq: 'd = \sqrt{(6 - 1)^2 + (7 - 2)^2} = \sqrt{25 + 25} = \sqrt{50} = 5\sqrt{2}'
        op: 'Porównujemy z $\lvert r_1 - r_2 \rvert = 0$ i z $r_1 + r_2 = 10$'
        why: 'Okręgi przecinają się, gdy środki są bliżej niż suma promieni (koła na siebie zachodzą), ale dalej niż różnica promieni (mniejszy okrąg nie mieści się w całości w większym). A $5\sqrt{2} = \sqrt{50}$, $10 = \sqrt{100}$.'
    final: '0 < 5\sqrt{2} < 10, \quad \text{dwa punkty wspólne}'
  - label: 'Prosta przez punkty wspólne'
    task: '(x - 1)^2 + (y - 2)^2 = 25, \quad (x - 6)^2 + (y - 7)^2 = 25'
    steps:
      - text: 'Rozwijamy kwadraty w obu równaniach i przenosimy wyrazy wolne na lewą stronę:'
        eq: '\begin{aligned} x^2 + y^2 - 2x - 4y - 20 &= 0 \\ x^2 + y^2 - 12x - 14y + 60 &= 0 \end{aligned}'
        op: 'Odejmujemy drugie równanie od pierwszego'
        why: 'Punkt wspólny spełnia oba równania, więc spełnia też ich różnicę – od równych liczb odejmujemy równe liczby. Składniki $x^2 + y^2$ się znoszą i zostaje równanie liniowe: prosta przez oba punkty wspólne.'
      - eq: '10x + 10y - 80 = 0'
        op: 'Dzielimy obie strony przez $10$'
      - eq: 'x + y - 8 = 0'
        op: 'Wyznaczamy $y$'
    final: 'y = 8 - x'
  - label: 'Punkty wspólne'
    task: '(x - 1)^2 + (y - 2)^2 = 25, \quad y = 8 - x'
    steps:
      - eq: '(x - 1)^2 + \bigl((8 - x) - 2\bigr)^2 = 25'
        op: 'Upraszczamy drugi nawias: $(8 - x) - 2 = 6 - x$'
        why: 'Wstawiliśmy $8 - x$ w miejsce $y$ do równania $o_1$: punkt wspólny leży i na prostej, i na okręgu.'
      - eq: '(x - 1)^2 + (6 - x)^2 = 25'
        op: 'Rozwijamy kwadraty'
      - eq: 'x^2 - 2x + 1 + 36 - 12x + x^2 = 25'
        op: 'Redukujemy wyrazy podobne'
      - label: 'Równanie kwadratowe'
        eq: '2x^2 - 14x + 37 = 25'
        op: 'Odejmujemy $25$ od obu stron'
      - eq: '2x^2 - 14x + 12 = 0'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'x^2 - 7x + 6 = 0'
        op: 'Rozkładamy na czynniki'
        why: 'Szukamy dwóch liczb o sumie $-7$ i iloczynie $6$: to $-1$ i $-6$.'
      - eq: '(x - 1)(x - 6) = 0'
        op: 'Każdy czynnik przyrównujemy do zera'
      - label: 'Druga współrzędna'
        eq: 'x_1 = 1 \qquad \text{lub} \qquad x_2 = 6'
        op: 'Drugą współrzędną liczymy z $y = 8 - x$'
      - eq: 'y_1 = 8 - 1 = 7, \qquad y_2 = 8 - 6 = 2'
    final: 'P_1 = (1;\; 7), \qquad P_2 = (6;\; 2)'
result: 'Sprawdzenie w obu okręgach: dla $P_1 = (1;\; 7)$ mamy $0^2 + 5^2 = 25$ oraz $(-5)^2 + 0^2 = 25$; dla $P_2 = (6;\; 2)$ mamy $5^2 + 0^2 = 25$ oraz $0^2 + (-5)^2 = 25$.'
```

```match
title: Połącz dane o dwóch okręgach z ich wzajemnym położeniem
pairs:
  - { left: 'Promienie $r_1 = 5$ i $r_2 = 3$, odległość $d = 8$', right: 'Styczne zewnętrznie ($d = r_1 + r_2$)' }
  - { left: 'Promienie $r_1 = 5$ i $r_2 = 3$, odległość $d = 2$', right: 'Styczne wewnętrznie ($d = \lvert r_1 - r_2 \rvert$)' }
  - { left: 'Promienie $r_1 = 5$ i $r_2 = 3$, odległość $d = 6$', right: 'Przecinające się ($\lvert r_1 - r_2 \rvert < d < r_1 + r_2$)' }
  - { left: 'Promienie $r_1 = 5$ i $r_2 = 3$, odległość $d = 1$', right: 'Rozłączne wewnętrznie ($d < \lvert r_1 - r_2 \rvert$)' }
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Okrąg z postaci rozwiniętej i punkt styczności
prompt: 'Dane jest równanie $x^2 + y^2 + 4x - 8y - 5 = 0$. Wykaż, że równanie to opisuje okrąg, wyznacz jego środek $S$ i promień $r$, a następnie sprawdź, czy prosta $k: 3x + 4y - 35 = 0$ jest styczna do tego okręgu. Jeśli tak, wyznacz współrzędne punktu styczności $T$.'
hint: 'Zwiń równanie okręgu do postaci kanonicznej, oblicz odległość $d(S, k)$ i porównaj ją z promieniem $r$. Punkt styczności $T$ znajdziesz najszybciej jako przecięcie stycznej $k$ z prostą prostopadłą do $k$ przechodzącą przez środek $S$!'
idea: 'Postać $(x - a)^2 + (y - b)^2 = r^2$ opisuje okrąg tylko wtedy, gdy prawa strona jest dodatnia. Prosta jest styczna, gdy jej odległość od środka równa się promieniowi – wtedy dotyka okręgu w jednym punkcie. Promień poprowadzony do punktu styczności jest prostopadły do stycznej, więc $T$ leży na prostej prostopadłej do $k$ przechodzącej przez $S$.'
parts:
  - label: 'Środek i promień'
    task: 'x^2 + y^2 + 4x - 8y - 5 = 0'
    steps:
      - text: 'Grupujemy wyrazy i przenosimy $-5$ na prawą stronę:'
        eq: '(x^2 + 4x) + (y^2 - 8y) = 5'
        op: 'Dodajemy do obu stron $\left(\frac{4}{2}\right)^2 = 4$ oraz $\left(\frac{-8}{2}\right)^2 = 16$'
        why: 'Te liczby uzupełniają nawiasy do pełnych kwadratów: $x^2 + 4x + 4 = (x + 2)^2$ i $y^2 - 8y + 16 = (y - 4)^2$. Dodajemy je po obu stronach, więc równanie się nie zmienia.'
      - eq: '(x + 2)^2 + (y - 4)^2 = 5 + 4 + 16 = 25'
        op: 'Odczytujemy środek i promień'
        why: 'Prawa strona $25 > 0$, więc to równanie okręgu i $r^2 = 25$. Zapis $(x + 2)^2$ to $\bigl(x - (-2)\bigr)^2$, więc pierwsza współrzędna środka to $-2$.'
    final: 'S = (-2;\; 4), \qquad r = 5'
  - label: 'Styczność prostej $k$'
    task: 'd(S, k) = \frac{\lvert 3 x_S + 4 y_S - 35 \rvert}{\sqrt{3^2 + 4^2}}'
    steps:
      - eq: 'd(S, k) = \frac{\lvert 3 \cdot (-2) + 4 \cdot 4 - 35 \rvert}{\sqrt{3^2 + 4^2}}'
        op: 'Licznik: $\lvert -6 + 16 - 35 \rvert = \lvert -25 \rvert = 25$; mianownik: $\sqrt{25} = 5$'
      - eq: 'd(S, k) = \frac{25}{5} = 5'
        op: 'Porównujemy z promieniem $r = 5$'
        why: 'Prosta odległa od środka dokładnie o promień dotyka okręgu w jednym punkcie. Gdyby była bliżej, przecięłaby go; gdyby dalej – minęłaby.'
    final: 'd(S, k) = r, \quad \text{prosta } k \text{ jest styczna}'
  - label: 'Prosta $m$ przez $S$, prostopadła do $k$'
    task: '4x - 3y + C = 0'
    idea: 'Prosta prostopadła do $3x + 4y - 35 = 0$ ma współczynniki zamienione miejscami i jeden znak zmieniony: $4x - 3y + C = 0$, bo $3 \cdot 4 + 4 \cdot (-3) = 0$.'
    steps:
      - eq: '4 \cdot (-2) - 3 \cdot 4 + C = 0'
        op: 'Liczymy $-8 - 12 = -20$'
        why: 'Podstawiliśmy $S = (-2;\; 4)$ – prosta $m$ ma przechodzić przez środek, bo zawiera promień $ST$.'
      - eq: '-20 + C = 0'
        op: 'Dodajemy $20$ do obu stron'
      - eq: 'C = 20'
    final: '4x - 3y + 20 = 0'
  - label: 'Punkt styczności $T$'
    task: '\begin{aligned} 3x + 4y &= 35 \\ 4x - 3y &= -20 \end{aligned}'
    steps:
      - eq: '\begin{aligned} 3x + 4y &= 35 \\ 4x - 3y &= -20 \end{aligned}'
        op: 'Mnożymy pierwsze równanie przez $3$, a drugie przez $4$'
        why: 'Punkt $T$ leży na obu prostych, więc spełnia oba równania. Mnożymy tak, żeby przy $y$ stały liczby przeciwne. Pomnożenie obu stron równania przez liczbę różną od zera nie zmienia jego rozwiązań.'
      - eq: '\begin{aligned} 9x + 12y &= 105 \\ 16x - 12y &= -80 \end{aligned}'
        op: 'Dodajemy równania stronami'
        why: 'Równe dodane do równych dają równe, a $+12y$ i $-12y$ się znoszą.'
      - eq: '25x = 25'
        op: 'Dzielimy obie strony przez $25$'
      - eq: 'x = 1'
        op: 'Podstawiamy do $3x + 4y = 35$'
      - eq: '3 + 4y = 35'
        op: 'Odejmujemy $3$ od obu stron'
      - eq: '4y = 32'
        op: 'Dzielimy obie strony przez $4$'
      - eq: 'y = 8'
    final: 'T = (1;\; 8)'
result: 'Sprawdzenie: $(1 + 2)^2 + (8 - 4)^2 = 9 + 16 = 25$, więc $T$ leży na okręgu, a $3 \cdot 1 + 4 \cdot 8 - 35 = 0$, więc leży na prostej $k$.'
```

```reveal
title: Zadanie 2 – Parametr z warunku styczności
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których prosta $k: y = 2x + m$ jest styczna do okręgu o równaniu $(x - 1)^2 + (y + 3)^2 = 20$.'
hint: 'Zapisz prostą $k$ w postaci ogólnej $2x - y + m = 0$ i skorzystaj z warunku geometrycznego $d(S, k) = r$ – jest znacznie szybszy niż liczenie delty z równania z parametrem!'
idea: 'Prosta jest styczna do okręgu dokładnie wtedy, gdy odległość środka od prostej równa się promieniowi. Środek to $S = (1;\; -3)$, promień $r = \sqrt{20} = 2\sqrt{5}$. Prostą $y = 2x + m$ zapisujemy w postaci ogólnej $2x - y + m = 0$ ($A = 2$, $B = -1$, $C = m$), bo tego wymaga wzór na odległość.'
parts:
  - label: 'Warunek styczności'
    task: 'd(S, k) = r'
    steps:
      - eq: '\frac{\lvert 2 \cdot 1 - (-3) + m \rvert}{\sqrt{2^2 + (-1)^2}} = 2\sqrt{5}'
        op: 'Upraszczamy: $2 + 3 + m = m + 5$ oraz $\sqrt{4 + 1} = \sqrt{5}$'
      - eq: '\frac{\lvert m + 5 \rvert}{\sqrt{5}} = 2\sqrt{5}'
        op: 'Mnożymy obie strony przez $\sqrt{5}$'
        why: 'Mnożenie obu stron przez liczbę różną od zera zachowuje równość. Po prawej $2\sqrt{5} \cdot \sqrt{5} = 2 \cdot 5 = 10$, bo pierwiastek z $5$ pomnożony przez siebie daje $5$.'
      - eq: '\lvert m + 5 \rvert = 10'
        op: 'Rozbijamy wartość bezwzględną na dwa przypadki'
        why: 'Liczba $m + 5$ jest oddalona od zera o $10$ – w prawo albo w lewo. Geometrycznie: są dwie styczne o nachyleniu $2$, po jednej z każdej strony okręgu.'
    final: 'm + 5 = 10 \qquad \text{lub} \qquad m + 5 = -10'
  - label: 'Przypadek $m + 5 = 10$'
    task: 'm + 5 = 10'
    steps:
      - eq: 'm + 5 = 10'
        op: 'Odejmujemy $5$ od obu stron'
    final: 'm = 5'
  - label: 'Przypadek $m + 5 = -10$'
    task: 'm + 5 = -10'
    steps:
      - eq: 'm + 5 = -10'
        op: 'Odejmujemy $5$ od obu stron'
    final: 'm = -15'
```

```reveal
title: Zadanie 3 – Okręgi styczne zewnętrznie i ich punkt styczności
prompt: 'Dane są dwa okręgi $o_1: (x + 1)^2 + (y - 2)^2 = 25$ oraz $o_2: (x - 8)^2 + (y - 14)^2 = 100$. Ustal wzajemne położenie okręgów $o_1$ i $o_2$, a następnie wyznacz współrzędne ich punktu wspólnego.'
hint: 'Oblicz odległość środków $d = \lvert S_1 S_2 \rvert$ i porównaj ją z sumą promieni $r_1 + r_2$. Współrzędne punktu styczności wyznaczysz, odejmując rozwinięte równania okręgów (dostaniesz wspólną styczną) i przecinając ją z prostą przechodzącą przez oba środki $S_1$ i $S_2$.'
idea: 'Okręgi są styczne zewnętrznie, gdy odległość środków równa się sumie promieni – stykają się wtedy w jednym punkcie leżącym na odcinku $S_1 S_2$. Ten punkt spełnia też różnicę rozwiniętych równań okręgów, czyli równanie ich wspólnej stycznej. Przecinamy więc wspólną styczną z prostą przez środki.'
parts:
  - label: 'Położenie okręgów'
    task: 'd = \lvert S_1 S_2 \rvert'
    steps:
      - text: 'Odczytujemy $S_1 = (-1;\; 2)$, $r_1 = 5$ oraz $S_2 = (8;\; 14)$, $r_2 = 10$.'
        eq: 'd = \sqrt{\bigl(8 - (-1)\bigr)^2 + (14 - 2)^2} = \sqrt{81 + 144} = \sqrt{225} = 15'
        op: 'Porównujemy z sumą promieni $r_1 + r_2 = 5 + 10 = 15$'
        why: 'Idąc od $S_1$ w stronę $S_2$, po drodze $r_1$ dochodzimy do brzegu pierwszego okręgu. Skoro $d = r_1 + r_2$, zostaje dokładnie $r_2$ do $S_2$ – jesteśmy też na brzegu drugiego. Okręgi tylko się dotykają z zewnątrz.'
    final: 'd = r_1 + r_2, \quad \text{okręgi styczne zewnętrznie}'
  - label: 'Wspólna styczna'
    task: '(x + 1)^2 + (y - 2)^2 = 25, \quad (x - 8)^2 + (y - 14)^2 = 100'
    steps:
      - text: 'Rozwijamy kwadraty i przenosimy wyrazy wolne na lewą stronę:'
        eq: '\begin{aligned} x^2 + y^2 + 2x - 4y - 20 &= 0 \\ x^2 + y^2 - 16x - 28y + 160 &= 0 \end{aligned}'
        op: 'Odejmujemy drugie równanie od pierwszego'
        why: 'Punkt wspólny spełnia oba równania, więc spełnia też ich różnicę. Składniki $x^2 + y^2$ się znoszą – zostaje równanie prostej.'
      - eq: '18x + 24y - 180 = 0'
        op: 'Dzielimy obie strony przez $6$'
    final: '3x + 4y - 30 = 0'
  - label: 'Prosta przez środki $S_1$ i $S_2$'
    task: 'y - y_{S_1} = a(x - x_{S_1})'
    steps:
      - eq: 'a = \frac{14 - 2}{8 - (-1)} = \frac{12}{9} = \frac{4}{3}'
        op: 'Zapisujemy prostą o tym nachyleniu przez $S_1 = (-1;\; 2)$'
        why: 'Promienie obu okręgów poprowadzone do punktu styczności leżą na jednej prostej – tej, która łączy środki.'
      - eq: 'y - 2 = \frac{4}{3}(x + 1)'
        op: 'Mnożymy obie strony przez $3$'
      - eq: '3y - 6 = 4x + 4'
        op: 'Odejmujemy $3y$ i $4$ od obu stron'
        why: 'Zapisujemy prostą w postaci $Ax + By = C$, jak wspólną styczną – wtedy układ łatwo rozwiązać przez dodawanie równań.'
    final: '4x - 3y = -10'
  - label: 'Punkt styczności $P$'
    task: '\begin{aligned} 3x + 4y &= 30 \\ 4x - 3y &= -10 \end{aligned}'
    steps:
      - eq: '\begin{aligned} 3x + 4y &= 30 \\ 4x - 3y &= -10 \end{aligned}'
        op: 'Mnożymy pierwsze równanie przez $3$, a drugie przez $4$'
        why: 'Przy $y$ dostaniemy liczby przeciwne $12y$ i $-12y$. Pomnożenie obu stron równania przez liczbę różną od zera nie zmienia jego rozwiązań.'
      - eq: '\begin{aligned} 9x + 12y &= 90 \\ 16x - 12y &= -40 \end{aligned}'
        op: 'Dodajemy równania stronami'
        why: 'Równe dodane do równych dają równe, a $12y$ i $-12y$ się znoszą.'
      - eq: '25x = 50'
        op: 'Dzielimy obie strony przez $25$'
      - eq: 'x = 2'
        op: 'Podstawiamy do $3x + 4y = 30$'
      - eq: '6 + 4y = 30'
        op: 'Odejmujemy $6$ od obu stron'
      - eq: '4y = 24'
        op: 'Dzielimy obie strony przez $4$'
      - eq: 'y = 6'
    final: 'P = (2;\; 6)'
result: 'Sprawdzenie: w $o_1$ mamy $(2 + 1)^2 + (6 - 2)^2 = 9 + 16 = 25$, a w $o_2$ mamy $(2 - 8)^2 + (6 - 14)^2 = 36 + 64 = 100$ – punkt leży na obu okręgach.'
```

## Sprawdź się

```quiz
title: Równanie okręgu i wzajemne położenie – sprawdzian zrozumienia
questions:
  - question: 'Jakie są współrzędne środka $S$ oraz długość promienia $r$ okręgu o równaniu $(x + 4)^2 + (y - 3)^2 = 12$?'
    options:
      - text: '$S = (4;\; -3)$ oraz $r = 12$'
        feedback: 'Pomylono oba elementy: znaki współrzędnych środka są przeciwne do znaków w nawiasach, a $12$ to kwadrat promienia ($r^2$), nie sam promień.'
      - text: '$S = (-4;\; 3)$ oraz $r = 12$'
        feedback: 'Środek jest poprawny, ale po prawej stronie równania stoi $r^2 = 12$, więc należy wyciągnąć pierwiastek kwadratowy.'
      - text: '$S = (4;\; -3)$ oraz $r = 2\sqrt{3}$'
        feedback: 'Promień jest poprawny, ale w nawiasie $(x + 4)^2 = \bigl(x - (-4)\bigr)^2$ pierwsza współrzędna środka wynosi $-4$, a druga $+3$.'
      - text: '$S = (-4;\; 3)$ oraz $r = 2\sqrt{3}$'
        correct: true
    explanation: |
      Porównujemy równanie $(x + 4)^2 + (y - 3)^2 = 12$ ze wzorem kanonicznym $(x - a)^2 + (y - b)^2 = r^2$:

      $$
      a = -4, \qquad b = 3
      $$

      $$
      r = \sqrt{12}
      $$

      $$
      r = 2\sqrt{3}
      $$
  - question: 'Jaką figurę na płaszczyźnie opisuje równanie $x^2 + y^2 - 2x + 6y + 14 = 0$?'
    options:
      - text: 'Okrąg o środku $S = (1;\; -3)$ i promieniu $r = 2$.'
        feedback: 'Po uzupełnieniu do kwadratów sprawdź uważnie znak liczby po prawej stronie: $1 + 9 - 14$ jest ujemne!'
      - text: 'Zbiór pusty (równanie nie opisuje żadnego punktu na płaszczyźnie).'
        correct: true
      - text: 'Jeden punkt $S = (1;\; -3)$.'
        feedback: 'Jeden punkt otrzymalibyśmy wtedy, gdyby po prawej stronie wyszło dokładnie $0$, czyli dla wyrazu wolnego $+10$ zamiast $+14$.'
      - text: 'Okrąg o środku $S = (-1;\; 3)$ i promieniu $r = \sqrt{14}$.'
        feedback: 'Nie można odczytywać promienia bezpośrednio z wyrazu wolnego bez wcześniejszego zwinięcia do pełnych kwadratów.'
    explanation: |
      Grupujemy wyrazy i uzupełniamy do pełnych kwadratów:

      $$
      (x^2 - 2x + 1) + (y^2 + 6y + 9) = -14 + 1 + 9
      $$

      $$
      (x - 1)^2 + (y + 3)^2 = -4
      $$

      Suma dwóch kwadratów liczb rzeczywistych jest zawsze nieujemna, więc nie może być równa $-4$. Zbiór rozwiązań równania jest pusty.
  - question: 'Jakie jest wzajemne położenie prostej $k: 3x - 4y + 10 = 0$ oraz okręgu o środku $S = (2;\; -1)$ i promieniu $r = 4$?'
    options:
      - text: 'Prosta i okrąg są rozłączne (nie mają punktów wspólnych).'
        feedback: 'Odległość środka $S = (2;\; -1)$ od prostej $k$ wynosi $d(S, k) = \frac{20}{5} = 4 = r$. Prosta i okrąg byłyby rozłączne dopiero wtedy, gdyby odległość $d(S, k)$ była ściśle większa od promienia $r = 4$ (na przykład gdyby zapomnieć o pierwiastku w mianowniku lub pomylić $r = 4$ z $r^2 = 4$).'
      - text: 'Prosta jest sieczną okręgu (ma z nim dwa punkty wspólne).'
        feedback: 'Odległość środka od prostej jest dokładnie równa promieniowi $r = 4$, a nie mniejsza od niego.'
      - text: 'Prosta jest styczna do okręgu (ma z nim dokładnie jeden punkt wspólny).'
        correct: true
      - text: 'Prosta przechodzi przez środek okręgu.'
        feedback: 'Gdyby prosta przechodziła przez środek $S$, odległość $d(S, k)$ wynosiłaby $0$.'
    explanation: |
      Obliczamy odległość środka $S = (2;\; -1)$ od prostej $k: 3x - 4y + 10 = 0$:

      $$
      d(S, k) = \frac{\lvert 3 \cdot 2 - 4 \cdot (-1) + 10 \rvert}{\sqrt{3^2 + (-4)^2}}
      $$

      $$
      d(S, k) = \frac{\lvert 6 + 4 + 10 \rvert}{5}
      $$

      $$
      d(S, k) = \frac{20}{5}
      $$

      $$
      d(S, k) = 4
      $$

      Ponieważ $d(S, k) = r$, prosta jest styczna do okręgu.
  - question: 'Dwa okręgi mają promienie $r_1 = 7$ oraz $r_2 = 3$, a odległość między ich środkami wynosi $d = 4$. Jakie jest ich wzajemne położenie?'
    options:
      - text: 'Są styczne wewnętrznie (mają dokładnie jeden punkt wspólny).'
        correct: true
      - text: 'Są styczne zewnętrznie (mają dokładnie jeden punkt wspólny).'
        feedback: 'Styczność zewnętrzna wymagałaby równości $d = r_1 + r_2$, czyli $d = 10$.'
      - text: 'Przecinają się w dwóch punktach.'
        feedback: 'Do przecięcia potrzeba ostrej nierówności $\lvert r_1 - r_2 \rvert < d < r_1 + r_2$, czyli $4 < d < 10$. Tutaj $d$ jest dokładnie równe $4$.'
      - text: 'Są rozłączne wewnętrznie (nie mają punktów wspólnych).'
        feedback: 'Rozłączność wewnętrzna zachodziłaby dopiero wtedy, gdyby odległość środków była ściśle mniejsza od $\lvert 7 - 3 \rvert = 4$.'
    explanation: |
      Obliczamy różnicę i sumę promieni obu okręgów:

      $$
      \lvert r_1 - r_2 \rvert = 4, \qquad r_1 + r_2 = 10
      $$

      Ponieważ odległość środków spełnia warunek $d = \lvert r_1 - r_2 \rvert$ (oraz $r_1 \neq r_2$), okręgi są styczne wewnętrznie.
```

## Podsumowanie

- **Postać kanoniczna równania okręgu** $(x - a)^2 + (y - b)^2 = r^2$ pozwala natychmiast odczytać środek $S = (a;\; b)$ (pamiętając o znakach przeciwnych w nawiasach) oraz promień $r > 0$.
- **Uzupełnianie do pełnych kwadratów** zamienia postać rozwiniętą $x^2 + y^2 + Dx + Ey + F = 0$ na postać kanoniczną i od razu wykrywa przypadki zdegenerowane (jeden punkt dla $K = 0$ lub zbiór pusty dla $K < 0$).
- **Wzajemne położenie prostej i okręgu** najwygodniej ustalać geometrycznie przez porównanie odległości $d(S, k)$ z promieniem $r$ (rozłączna dla $d > r$, styczna dla $d = r$, sieczna dla $d < r$), a punkty wspólne wyznacza się przez rozwiązanie układu równań.
- **Wzajemne położenie dwóch okręgów** zależy wyłącznie od porównania odległości ich środków $d = \lvert S_1 S_2 \rvert$ z dwoma progami: różnicą promieni $\lvert r_1 - r_2 \rvert$ oraz sumą promieni $r_1 + r_2$.
- **Punkty wspólne dwóch okręgów** wyznaczamy algebraicznie przez odjęcie ich rozwiniętych równań stronami – redukuje to wyrazy $x^2 + y^2$ do jednej prostej, którą następnie przecinamy z prostszym z obu okręgów (lub w przypadku styczności – z prostą łączącą środki okręgów).
