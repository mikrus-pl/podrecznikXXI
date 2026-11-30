---
title: "Równanie okręgu oraz wzajemne położenie prostej i okręgu i dwóch okręgów"
requirements: ["IV.7"]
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
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości i środka odcinka
  - label: Wzory skróconego mnożenia 2. stopnia
    text: 'Kwadrat sumy $(x + p)^2 = x^2 + 2px + p^2$ oraz kwadrat różnicy $(x - p)^2 = x^2 - 2px + p^2$ działają w obie strony: z wyrażenia $x^2 - 6x$ potrafimy odtworzyć pełny kwadrat $(x - 3)^2 - 9$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Styczna do okręgu w planimetrii
    text: 'Prosta styczna do okręgu ma z nim dokładnie jeden punkt wspólny (punkt styczności) i jest zawsze prostopadła do promienia poprowadzonego do tego punktu.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-4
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
title: Sprowadzanie równania rozwiniętego do postaci kanonicznej okręgu
intro: 'Wyznacz środek $S$ oraz promień $r$ okręgu opisanego równaniem $x^2 + y^2 - 6x + 4y - 3 = 0$.'
steps:
  - label: Krok 1 – Pogrupowanie wyrazów i przeniesienie wyrazu wolnego
    text: 'Oddzielamy wyrazy zawierające $x$ od wyrazów zawierających $y$, a liczbę $-3$ przenosimy na prawą stronę równania.'
    eq: '(x^2 - 6x) + (y^2 + 4y) = 3'
    op: 'Uzupełniamy oba nawiasy do pełnych kwadratów: dodajemy $\left(\frac{-6}{2}\right)^2 = 9$ oraz $\left(\frac{4}{2}\right)^2 = 4$ do obu stron równania'
    why: 'Aby zachować równoważność równania, dokładnie te same liczby ($9$ i $4$), które dopisujemy po lewej stronie, musimy dopisać także po prawej stronie.'
  - label: Krok 2 – Dopisanie brakujących kwadratów po obu stronach
    eq: '(x^2 - 6x + 9) + (y^2 + 4y + 4) = 3 + 9 + 4'
    op: 'Zwijamy oba trójmiany po lewej stronie ze wzorów skróconego mnożenia i dodajemy liczby po prawej stronie'
    why: 'Trójmian $x^2 - 6x + 9$ jest kwadratem różnicy $(x - 3)^2$, a trójmian $y^2 + 4y + 4$ jest kwadratem sumy $(y + 2)^2$.'
  - label: Krok 3 – Postać kanoniczna okręgu
    eq: '(x - 3)^2 + (y + 2)^2 = 16'
    op: 'Odczytujemy środek $S = (a;\; b)$ ze zmienionymi znakami z nawiasów oraz promień $r = \sqrt{16}$'
    why: 'Zapis $(y + 2)^2$ oznacza $\bigl(y - (-2)\bigr)^2$, a prawa strona $16$ jest równa $r^2$ przy $r > 0$.'
  - label: Krok 4 – Odczytanie środka i promienia
    eq: 'S = (3;\; -2), \qquad r = 4'
result: 'Równanie $x^2 + y^2 - 6x + 4y - 3 = 0$ opisuje okrąg o środku $S = (3;\; -2)$ i promieniu $r = 4$.'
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
title: 'Przykład 1: Wzajemne położenie prostej i okręgu oraz ich punkty wspólne'
intro: 'Ustal wzajemne położenie okręgu $o: (x - 1)^2 + (y + 2)^2 = 25$ oraz prostej $k: x - y - 4 = 0$, a jeśli mają punkty wspólne, wyznacz ich współrzędne.'
steps:
  - label: Krok 1 – Sprawdzenie położenia metodą geometryczną
    text: 'Z postaci kanonicznej okręgu odczytujemy środek $S = (1;\; -2)$ i promień $r = 5$ (ponieważ $\sqrt{25}$ wynosi $5$). Dla prostej $k: 1 \cdot x - 1 \cdot y - 4 = 0$ obliczamy odległość $d(S, k)$.'
    eq: 'd(S, k) = \frac{\lvert 1 \cdot 1 - 1 \cdot (-2) - 4 \rvert}{\sqrt{1^2 + (-1)^2}}'
    note: 'W liczniku otrzymujemy $\lvert -1 \rvert = 1$, a w mianowniku $\sqrt{2}$, więc po usunięciu niewymierności z mianownika dostajemy $d(S, k) = \frac{\sqrt{2}}{2}$.'
    op: 'Porównujemy otrzymaną odległość $\frac{\sqrt{2}}{2} \approx 0{,}71$ z promieniem $r = 5$'
    why: 'Ponieważ $\frac{\sqrt{2}}{2} < 5$, od razu wiemy, że prosta $k$ jest sieczną okręgu $o$ i przetnie okrąg $o$ w dokładnie dwóch punktach – warto więc rozwiązać układ równań.'
  - label: Krok 2 – Wyznaczenie zmiennej y z równania prostej
    eq: 'y = x - 4'
    op: 'Podstawiamy wyrażenie $x - 4$ w miejsce $y$ do równania okręgu $(x - 1)^2 + (y + 2)^2 = 25$'
    why: 'Eliminujemy zmienną $y$ i sprowadzamy układ dwóch równań do jednego równania kwadratowego z jedną niewiadomą $x$.'
  - label: Krok 3 – Podstawienie do równania okręgu
    eq: '(x - 1)^2 + \bigl((x - 4) + 2\bigr)^2 = 25'
    op: 'Upraszczamy drugi nawias do $(x - 2)^2$, rozwijamy oba kwadraty i przenosimy $25$ na lewą stronę'
    why: 'Rozwinięcie daje $(x^2 - 2x + 1) + (x^2 - 4x + 4) - 25 = 0$, co po redukcji wyrazów podobnych daje prosty trójmian.'
  - label: Krok 4 – Uproszczenie równania kwadratowego
    eq: '2x^2 - 6x - 20 = 0'
    op: 'Dzielimy obie strony równania przez $2$ i rozkładamy trójmian $x^2 - 3x - 10$ na czynniki'
    why: 'Dzielenie przez $2$ upraszcza współczynniki, a para liczb $-5$ i $2$ ma sumę $-3$ i iloczyn $-10$.'
  - label: Krok 5 – Wyznaczenie pierwszych współrzędnych punktów przecięcia
    eq: '(x - 5)(x + 2) = 0'
    note: 'Otrzymujemy $x_1 = 5$ oraz $x_2 = -2$.'
    op: 'Dla każdego z obu wyników obliczamy drugą współrzędną ze wzoru prostej $y = x - 4$'
    why: 'Punkt wspólny musi leżeć na prostej $k$, więc wzór $y = x - 4$ jednoznacznie przypisuje każdemu $x$ odpowiadającą wartość $y$.'
  - label: Krok 6 – Współrzędne punktów wspólnych
    eq: 'P_1 = (5;\; 1), \qquad P_2 = (-2;\; -6)'
    note: 'Sprawdzenie w równaniu okręgu: dla $P_1 = (5;\; 1)$ mamy $4^2 + 3^2 = 25$, a dla $P_2 = (-2;\; -6)$ mamy $(-3)^2 + (-4)^2 = 25$.'
result: 'Prosta $k$ jest sieczną okręgu $o$ i przecina okrąg $o$ w dwóch punktach: $P_1 = (5;\; 1)$ oraz $P_2 = (-2;\; -6)$.'
```

```recap
title: Zanim zbadasz dwa okręgi – przypomnij sobie równania kwadratowe i wartość bezwzględną
prompt: Wybierz kartę, jeśli chcesz szybko odświeżyć narzędzia używane przy przecięciach okręgów.
tabs:
  - label: Równania kwadratowe i wyróżnik delta
    text: 'Równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma dwa rozwiązania dla $\Delta > 0$, jedno dla $\Delta = 0$ i zero rozwiązań rzeczywistych dla $\Delta < 0$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Różnica promieni z wartością bezwzględną
    text: 'Zapis $\lvert r_1 - r_2 \rvert$ oznacza dodatnią różnicę między większym a mniejszym promieniem, dzięki czemu wzory działają niezależnie od tego, który z dwóch okręgów jest większy.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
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
title: 'Przykład 2: Położenie dwóch okręgów i wyznaczenie ich punktów wspólnych'
intro: 'Ustal wzajemne położenie okręgów $o_1: (x - 1)^2 + (y - 2)^2 = 25$ oraz $o_2: (x - 6)^2 + (y - 7)^2 = 25$, a następnie znajdź współrzędne ich punktów wspólnych.'
steps:
  - label: Krok 1 – Odczytanie środków, promieni i obliczenie odległości środków
    text: 'Z równań kanonicznych odczytujemy $S_1 = (1;\; 2)$, $r_1 = 5$ oraz $S_2 = (6;\; 7)$, $r_2 = 5$. Obliczamy odległość środków $d = \lvert S_1 S_2 \rvert$.'
    eq: 'd = \sqrt{(6 - 1)^2 + (7 - 2)^2}'
    note: 'Pod pierwiastkiem otrzymujemy sumę $25 + 25$, czyli $\sqrt{50}$, co upraszcza się do $d = 5\sqrt{2}$.'
    op: 'Porównujemy $d = 5\sqrt{2}$ z różnicą $\lvert r_1 - r_2 \rvert = 0$ oraz sumą $r_1 + r_2 = 10$'
    why: 'Ponieważ $5\sqrt{2} = \sqrt{50}$, a $10 = \sqrt{100}$, zachodzi nierówność $0 < 5\sqrt{2} < 10$, więc okręgi przecinają się w dwóch punktach.'
  - label: Krok 2 – Rozwinięcie równań obu okręgów
    text: 'Podnosimy nawiasy do kwadratu i przenosimy wyrazy wolne na lewą stronę w obu równaniach.'
    eq: '\begin{aligned} o_1:\; x^2 + y^2 - 2x - 4y - 20 &= 0 \\ o_2:\; x^2 + y^2 - 12x - 14y + 60 &= 0 \end{aligned}'
    op: 'Odejmujemy drugie równanie stronami od pierwszego ($o_1 - o_2$)'
    why: 'Składniki $x^2 + y^2$ znikają całkowicie i otrzymujemy równanie prostej łączącej oba punkty przecięcia okręgów.'
  - label: Krok 3 – Wyznaczenie prostej przechodzącej przez punkty wspólne
    eq: '10x + 10y - 80 = 0'
    op: 'Dzielimy obie strony przez $10$ i wyznaczamy zmienną $y$'
    why: 'Prosta zależność $y = 8 - x$ pozwoli sprowadzić układ do równania kwadratowego z jedną niewiadomą $x$.'
  - label: Krok 4 – Podstawienie zależności liniowej do równania okręgu o_1
    eq: '(x - 1)^2 + \bigl((8 - x) - 2\bigr)^2 = 25'
    op: 'Upraszczamy drugi nawias do $(6 - x)^2$, rozwijamy oba kwadraty i redukujemy wyrazy podobne'
    why: 'Otrzymujemy równanie $(x^2 - 2x + 1) + (36 - 12x + x^2) = 25$, czyli $2x^2 - 14x + 12 = 0$.'
  - label: Krok 5 – Rozwiązanie równania kwadratowego
    eq: 'x^2 - 7x + 6 = 0'
    op: 'Rozkładamy trójmian na czynniki $(x - 1)(x - 6) = 0$ i wyznaczamy $y = 8 - x$ dla obu pierwiastków'
    why: 'Otrzymujemy dwie wartości $x_1 = 1$ oraz $x_2 = 6$, z których od razu odczytujemy pełne współrzędne punktów wspólnych.'
  - label: Krok 6 – Współrzędne punktów przecięcia okręgów
    eq: 'P_1 = (1;\; 7), \qquad P_2 = (6;\; 2)'
    note: 'Sprawdzenie w obu okręgach: dla $P_1 = (1;\; 7)$ mamy $0^2 + 5^2 = 25$ oraz $(-5)^2 + 0^2 = 25$; dla $P_2 = (6;\; 2)$ mamy $5^2 + 0^2 = 25$ oraz $0^2 + (-5)^2 = 25$.'
result: 'Okręgi $o_1$ i $o_2$ przecinają się w dwóch punktach: $P_1 = (1;\; 7)$ oraz $P_2 = (6;\; 2)$.'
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
title: Zadanie 1 – Od postaci rozwiniętej do sprawdzenia styczności i punktu styczności
prompt: 'Dane jest równanie $x^2 + y^2 + 4x - 8y - 5 = 0$. Wykaż, że równanie to opisuje okrąg, wyznacz jego środek $S$ i promień $r$, a następnie sprawdź, czy prosta $k: 3x + 4y - 35 = 0$ jest styczna do tego okręgu. Jeśli tak, wyznacz współrzędne punktu styczności $T$.'
hint: 'Zwiń równanie okręgu do postaci kanonicznej, oblicz odległość $d(S, k)$ i porównaj ją z promieniem $r$. Punkt styczności $T$ znajdziesz najszybciej jako przecięcie stycznej $k$ z prostą prostopadłą do $k$ przechodzącą przez środek $S$!'
steps:
  - label: Krok 1 – Sprowadzenie równania do postaci kanonicznej
    text: 'Grupujemy wyrazy i przenosimy $-5$ na prawą stronę: $(x^2 + 4x) + (y^2 - 8y) = 5$. Dodajemy do obu stron liczby $\left(\frac{4}{2}\right)^2 = 4$ oraz $\left(\frac{-8}{2}\right)^2 = 16$.'
    eq: '(x + 2)^2 + (y - 4)^2 = 25'
    op: 'Odczytujemy środek $S$ i promień $r$ okręgu'
    why: 'Prawa strona wynosi $25 > 0$, więc równanie istotnie opisuje okrąg o środku $S = (-2;\; 4)$ i promieniu $r = 5$ (jako pierwiastek z $25$).'
  - label: Krok 2 – Sprawdzenie styczności prostej k
    text: 'Obliczamy odległość środka $S = (-2;\; 4)$ od prostej $k: 3x + 4y - 35 = 0$.'
    eq: 'd(S, k) = \frac{\lvert 3 \cdot (-2) + 4 \cdot 4 - 35 \rvert}{\sqrt{3^2 + 4^2}}'
    note: 'W liczniku otrzymujemy $\lvert -25 \rvert$, czyli $25$, a w mianowniku $\sqrt{25}$, czyli $5$, skąd $d(S, k) = 5$.'
    op: 'Porównujemy $d(S, k) = 5$ z promieniem $r = 5$ i wyznaczamy prostą $m$ prostopadłą do $k$ przechodzącą przez $S$'
    why: 'Ponieważ $d(S, k) = r$, prosta $k$ jest styczna do okręgu. Z własności stycznej promień $ST$ jest prostopadły do $k$, więc punkt styczności $T$ leży na prostej prostopadłej do $k$ przechodzącej przez środek $S$.'
  - label: Krok 3 – Wyznaczenie prostej prostopadłej m przez środek S
    text: 'Prosta prostopadła do $3x + 4y - 35 = 0$ ma postać $4x - 3y + C = 0$. Podstawiamy punkt $S = (-2;\; 4)$, otrzymując $4(-2) - 3(4) + C = 0$, czyli $-8 - 12 + C = 0$, skąd $C = 20$.'
    eq: 'm:\quad 4x - 3y + 20 = 0'
    op: 'Rozwiązujemy układ równań prostych $k$ i $m$ metodą przeciwnych współczynników'
    why: 'Jedyny punkt przecięcia prostej stycznej $k$ z prostą zawierającą promień $ST$ jest dokładnie punktem styczności $T$.'
  - label: Krok 4 – Rozwiązanie układu równań prostych k i m
    text: 'Mnożymy równanie $3x + 4y = 35$ przez $3$, a równanie $4x - 3y = -20$ przez $4$.'
    eq: '\begin{aligned} 9x + 12y &= 105 \\ 16x - 12y &= -80 \end{aligned}'
    op: 'Dodajemy oba równania stronami, aby wyeliminować zmienną $y$'
    why: 'Wyrazy $+12y$ oraz $-12y$ znoszą się, dając proste równanie $25x = 25$.'
  - label: Krok 5 – Wyznaczenie współrzędnych punktu styczności T
    text: 'Z równania $25x = 25$ otrzymujemy $x = 1$. Podstawiając $x = 1$ do równania $3x + 4y = 35$, dostajemy $4y = 32$, czyli $y = 8$.'
    eq: 'T = (1;\; 8)'
    note: 'Sprawdzenie: w okręgu wyrażenie $(1 + 2)^2 + (8 - 4)^2$ daje sumę $9 + 16$, czyli $25$, a w prostej $k$ mamy $3 \cdot 1 + 4 \cdot 8 - 35 = 0$.'
result: 'Równanie opisuje okrąg o środku $S = (-2;\; 4)$ i promieniu $r = 5$. Prosta $k$ jest styczna do tego okręgu w punkcie $T = (1;\; 8)$.'
```

```reveal
title: Zadanie 2 – Wyznaczanie parametru z warunku styczności prostej do okręgu
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których prosta $k: y = 2x + m$ jest styczna do okręgu o równaniu $(x - 1)^2 + (y + 3)^2 = 20$.'
hint: 'Zapisz prostą $k$ w postaci ogólnej $2x - y + m = 0$ i skorzystaj z warunku geometrycznego $d(S, k) = r$ – jest znacznie szybszy niż liczenie delty z równania z parametrem!'
steps:
  - label: Krok 1 – Odczytanie danych okręgu i postaci ogólnej prostej
    text: 'Okrąg ma środek $S = (1;\; -3)$ oraz promień $r = 2\sqrt{5}$ (ponieważ $\sqrt{20}$ upraszcza się do $2\sqrt{5}$). Prostą $y = 2x + m$ przepisujemy w postaci ogólnej $2x - y + m = 0$, skąd $A = 2$, $B = -1$, $C = m$.'
    eq: 'd(S, k) = r'
    op: 'Podstawiamy współrzędne punktu $S = (1;\; -3)$, współczynniki prostej oraz $r = 2\sqrt{5}$ do wzoru na odległość'
    why: 'Prosta jest styczna do okręgu dokładnie wtedy, gdy odległość środka okręgu od tej prostej jest równa promieniowi okręgu.'
  - label: Krok 2 – Równanie z warunkiem styczności
    eq: '\frac{\lvert 2 \cdot 1 - (-3) + m \rvert}{\sqrt{2^2 + (-1)^2}} = 2\sqrt{5}'
    op: 'Upraszczamy wyrażenie pod wartością bezwzględną ($2 + 3 + m = m + 5$) oraz mianownik ($\sqrt{5}$)'
    why: 'Otrzymamy proste równanie z jedną wartością bezwzględną i liczbą $\sqrt{5}$ w mianowniku.'
  - label: Krok 3 – Usunięcie mianownika
    eq: '\frac{\lvert m + 5 \rvert}{\sqrt{5}} = 2\sqrt{5}'
    op: 'Mnożymy obie strony równania przez $\sqrt{5}$'
    why: 'Po prawej stronie iloczyn $2\sqrt{5} \cdot \sqrt{5}$ daje dokładną liczbę całkowitą $2 \cdot 5 = 10$.'
  - label: Krok 4 – Rozwiązanie równania z wartością bezwzględną
    eq: '\lvert m + 5 \rvert = 10'
    op: 'Rozbijamy równanie na dwa przypadki: $m + 5 = 10$ lub $m + 5 = -10$'
    why: 'Geometrycznie istnieją dwie równoległe styczne do okręgu o nachyleniu $a = 2$ – po jednej z każdej strony okręgu.'
  - label: Krok 5 – Wartości parametru m
    eq: 'm = 5 \qquad \text{lub} \qquad m = -15'
result: 'Prosta $k$ jest styczna do okręgu dla $m = 5$ lub $m = -15$.'
```

```reveal
title: Zadanie 3 – Dwa okręgi styczne zewnętrznie i ich punkt styczności
prompt: 'Dane są dwa okręgi $o_1: (x + 1)^2 + (y - 2)^2 = 25$ oraz $o_2: (x - 8)^2 + (y - 14)^2 = 100$. Ustal wzajemne położenie okręgów $o_1$ i $o_2$, a następnie wyznacz współrzędne ich punktu wspólnego.'
hint: 'Oblicz odległość środków $d = \lvert S_1 S_2 \rvert$ i porównaj ją z sumą promieni $r_1 + r_2$. Współrzędne punktu styczności wyznaczysz, odejmując rozwinięte równania okręgów (dostaniesz wspólną styczną) i przecinając ją z prostą przechodzącą przez oba środki $S_1$ i $S_2$.'
steps:
  - label: Krok 1 – Ustalenie wzajemnego położenia okręgów
    text: 'Odczytujemy $S_1 = (-1;\; 2)$, $r_1 = 5$ oraz $S_2 = (8;\; 14)$, $r_2 = 10$. Obliczamy odległość środków.'
    eq: 'd = \sqrt{\bigl(8 - (-1)\bigr)^2 + (14 - 2)^2}'
    note: 'Pod pierwiastkiem otrzymujemy $81 + 144$, czyli $\sqrt{225}$, skąd $d = 15$.'
    op: 'Porównujemy $d = 15$ z sumą promieni $r_1 + r_2$, która wynosi $5 + 10$ (czyli $15$)'
    why: 'Równość $d = r_1 + r_2$ dowodzi, że okręgi są styczne zewnętrznie i mają dokładnie jeden punkt wspólny $P$, leżący na odcinku łączącym środki $S_1$ i $S_2$.'
  - label: Krok 2 – Rozwinięcie równań okręgów i wyznaczenie wspólnej stycznej
    text: 'Po rozwinięciu otrzymujemy $o_1: x^2 + y^2 + 2x - 4y - 20 = 0$ oraz $o_2: x^2 + y^2 - 16x - 28y + 160 = 0$. Odejmujemy drugie równanie od pierwszego ($o_1 - o_2$).'
    eq: '18x + 24y - 180 = 0'
    op: 'Dzielimy obie strony przez $6$, otrzymując równanie wspólnej stycznej $3x + 4y = 30$'
    why: 'Punkt styczności $P$ musi spełniać równanie wspólnej stycznej obu okręgów oraz leżeć na prostej łączącej ich środki $S_1$ i $S_2$.'
  - label: Krok 3 – Wyznaczenie równania prostej przechodzącej przez środki S_1 i S_2
    text: 'Iloraz $\frac{14 - 2}{8 - (-1)}$ wynosi $\frac{12}{9}$, co po skróceniu daje współczynnik kierunkowy prostej $S_1 S_2$ równy $a = \frac{4}{3}$. Równanie tej prostej przechodzącej przez $S_1 = (-1;\; 2)$ ma postać $y - 2 = \frac{4}{3}(x + 1)$, co po pomnożeniu obu stron przez $3$ daje $3y - 6 = 4x + 4$, czyli $4x - 3y = -10$.'
    eq: '\begin{aligned} 3x + 4y &= 30 \\ 4x - 3y &= -10 \end{aligned}'
    op: 'Mnożymy pierwsze równanie przez $3$, drugie przez $4$ i dodajemy je stronami'
    why: 'W układzie $9x + 12y = 90$ oraz $16x - 12y = -40$ zmienna $y$ redukuje się w jednym kroku, dając równanie $25x = 50$.'
  - label: Krok 4 – Wyznaczenie współrzędnych punktu styczności P
    text: 'Z równania $25x = 50$ otrzymujemy $x = 2$, a po podstawieniu do $3x + 4y = 30$ mamy $6 + 4y = 30$, czyli $y = 6$.'
    eq: 'P = (2;\; 6)'
    note: 'Sprawdzenie: w okręgu $o_1$ wyrażenie $(2 + 1)^2 + (6 - 2)^2$ daje sumę $9 + 16$, czyli $25$, a w okręgu $o_2$ wyrażenie $(2 - 8)^2 + (6 - 14)^2$ daje sumę $36 + 64$, czyli $100$.'
result: 'Okręgi $o_1$ i $o_2$ są styczne zewnętrznie, a ich jedynym punktem wspólnym jest punkt $P = (2;\; 6)$.'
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
