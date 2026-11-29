---
title: "Odległości punktów i figury w układzie współrzędnych"
requirements: ["kl4-6.4.17", "kl4-6.4.16"]
minutes: 45
status: szkic
goals:
  - rozpoznasz po współrzędnych, kiedy odcinek jest poziomy, a kiedy pionowy,
  - obliczysz długość odcinka równoległego do osi X lub osi Y bez użycia linijki,
  - wyznaczysz brakujący wierzchołek prostokąta lub kwadratu o bokach równoległych do osi,
  - obliczysz obwód i pole prostokąta, kwadratu oraz trójkąta w układzie współrzędnych.
keywords: [odległość punktów, odcinek poziomy, odcinek pionowy, prostokąt w układzie współrzędnych, pole trójkąta, wierzchołki]
---

## Odcinki poziome i pionowe – jedna współrzędna stoi w miejscu

Filip projektuje mapę nowego placu zabaw na kracie układu współrzędnych, gdzie $1$ jednostka oznacza $1\text{ m}$. Cztery narożniki ogrodzenia zapisał w komputerze jako punkty:

$$
A = (-3, 1), \quad B = (4, 1), \quad C = (4, 5), \quad D = (-3, 5)
$$

Czy da się policzyć długość płotu i powierzchnię placu zabaw **bez wyciągania linijki**, patrząc na same współrzędne? Jak najbardziej!

```scene
model: matematyka/uklad-wspolrzednych
title: Płot placu zabaw
caption: Przeciągaj końce odcinka – drugi koniec porusza się tylko po swojej prostej. Licznik kratek liczy długość.
height: 460
params: { tryb: odleglosc, x1: -3, y1: 1, x2: 4, y2: 5 }
controls:
  - id: kierunek
    label: Odcinek
    type: choice
    options: [{ value: poziomo, label: poziomy }, { value: pionowo, label: pionowy }]
  - { id: pole, label: Pokaż kratki pola, type: toggle, value: false }
steps:
  - title: Ta sama wysokość
    text: '$A = (-3, 1)$ i $B = (4, 1)$ mają to samo $y = 1$, więc odcinek $AB$ jest **poziomy**.'
    focus: odcinek
    state: { tryb: odleglosc, kierunek: poziomo, ax: -3, ay: 1, bx: 4, nazwy: AB }
  - title: Liczymy przez oś
    text: 'Od $x = -3$ do $x = 4$ przechodzimy przez oś Y: $3 + 4 = 7$ kratek.'
    state: { tryb: odleglosc, kierunek: poziomo, ax: -3, ay: 1, bx: 4, nazwy: AB }
  - title: Ta sama kolumna
    text: '$B = (4, 1)$ i $C = (4, 5)$ mają to samo $x = 4$ – odcinek $BC$ jest **pionowy**: $5 - 1 = 4$.'
    state: { tryb: odleglosc, kierunek: pionowo, ax: 4, ay: 1, by: 5, nazwy: BC }
  - title: Cały płot
    text: 'Prostokąt $ABCD$ ma boki $7$ i $4$. Płot to obwód: $2 \cdot 7 + 2 \cdot 4 = 22\text{ m}$.'
    focus: prostokat
    state: { tryb: prostokat, nazwy: ABCD, pole: false }
  - title: Powierzchnia
    text: 'W środku mieści się $7 \cdot 4 = 28$ kratek – pole placu to $28\text{ m}^2$.'
    state: { tryb: prostokat, nazwy: ABCD, pole: true }
parts:
  - id: odcinek
    name: Odcinek
    text: 'Łuki to kratki. Gdy odcinek przecina oś, licznik dzieli go na dwie części i je dodaje.'
  - id: punkt
    name: Pierwszy koniec
    text: 'Przeciągnij go w dowolne miejsce – drugi koniec pójdzie za nim po tej samej prostej.'
  - id: drugi
    name: Drugi koniec
    text: 'Porusza się tylko w poziomie (odcinek poziomy) albo tylko w pionie (odcinek pionowy).'
  - id: os-x
    name: Oś X
    text: 'Odcinek poziomy jest do niej równoległy – jego końce mają tę samą drugą współrzędną $y$.'
  - id: os-y
    name: Oś Y
    text: 'Odcinek pionowy jest do niej równoległy – jego końce mają tę samą pierwszą współrzędną $x$.'
```

Spójrz na punkty $A = (-3, 1)$ i $B = (4, 1)$. Oba leżą na **tej samej wysokości** ($y = 1$). Skoro wysokość się nie zmienia, to odcinek $AB$ jest idealnie **poziomy** (równoległy do osi X). Żeby poznać jego długość, wystarczy policzyć odległość między współrzędnymi $x$, czyli między $-3$ a $4$:

$$
3 + 4 = 7\text{ jednostek}
$$

Teraz spójrz na punkty $B = (4, 1)$ i $C = (4, 5)$. Tym razem oba leżą w **tej samej pionowej kolumnie** ($x = 4$). Odcinek $BC$ jest więc **pionowy** (równoległy do osi Y), a jego długość to odległość między $1$ a $5$:

$$
5 - 1 = 4\text{ jednostki}
$$

```steps
title: Jak obliczyć długość odcinka równoległego do osi?
steps:
  - icon: 🔍
    text: 'Porównaj współrzędne obu końców i sprawdź, **która współrzędna jest taka sama**.'
  - icon: ↔️
    text: 'Jeśli takie same są drugie współrzędne ($y$), odcinek jest **poziomy**. Obliczasz odległość między pierwszymi współrzędnymi ($x$).'
  - icon: ↕️
    text: 'Jeśli takie same są pierwsze współrzędne ($x$), odcinek jest **pionowy**. Obliczasz odległość między drugimi współrzędnymi ($y$).'
  - icon: 📏
    text: 'Odległość liczysz dokładnie tak jak na osi liczbowej: po różnych stronach zera **dodajesz** odległości od zera, a po tej samej stronie **odejmujesz**!'
done: Bez linijki i bez pomyłki!
```

```callout
kind: zapamietaj
text: 'Ta sama druga współrzędna ($y$) oznacza **odcinek poziomy** (równoległy do osi X). Ta sama pierwsza współrzędna ($x$) oznacza **odcinek pionowy** (równoległy do osi Y).'
```

Sprawdź teraz na naszym placu zabaw Filipa: skoro prostokąt ma boki długości $7\text{ m}$ i $4\text{ m}$, to potrzebny płot (obwód) ma długość $2 \cdot 7 + 2 \cdot 4 = 14 + 8 = 22\text{ m}$, a pole placu wynosi $7 \cdot 4 = 28\text{ m}^2$.

Połącz pary punktów z kierunkiem i długością odcinka, który je łączy.

```match
title: Rozpoznaj kierunek i długość odcinka
pairs:
  - { left: '$A(-4, 2)$ i $B(3, 2)$', right: 'poziomy, długość 7' }
  - { left: '$C(5, -6)$ i $D(5, -1)$', right: 'pionowy, długość 5' }
  - { left: '$E(-3, -4)$ i $F(-3, 4)$', right: 'pionowy, długość 8' }
  - { left: '$G(1, 0)$ i $H(9, 0)$', right: 'poziomy, długość 8' }
  - { left: '$K(-7, 5)$ i $L(-2, 5)$', right: 'poziomy, długość 5' }
```

## Brakujący wierzchołek prostokąta

Załóżmy, że znasz tylko **trzy** wierzchołki prostokąta o bokach równoległych do osi:

$$
K = (-2, -1), \quad L = (3, -1), \quad M = (3, 4)
$$

```scene
model: matematyka/uklad-wspolrzednych
title: Brakujący wierzchołek
caption: Krok po kroku – od trzech wierzchołków do kwadratu KLMN.
height: 440
params: { tryb: prostokat, x1: -2, y1: -1, x2: 3, y2: 4, nazwy: KLMN }
controls:
  - { id: czwarty, label: Pokaż N, type: toggle, value: false }
  - { id: pole, label: Pokaż kratki pola, type: toggle, value: false }
steps:
  - title: Trzy wierzchołki
    text: 'Znamy $K = (-2, -1)$, $L = (3, -1)$ i $M = (3, 4)$. Czwarty wierzchołek $N$ jest na razie zagadką.'
    state: { czwarty: false, pole: false }
  - title: Kolumna i wysokość
    text: '$N$ stoi w tej samej kolumnie co $K$ ($x = -2$) i na tej samej wysokości co $M$ ($y = 4$).'
    state: { czwarty: true, pole: false }
  - title: Boki
    text: 'Bok poziomy: $2 + 3 = 5$, bok pionowy: $1 + 4 = 5$. To kwadrat o obwodzie $20$.'
    focus: prostokat
    state: { czwarty: true, pole: false }
  - title: Pole
    text: 'W środku mieści się $5 \cdot 5 = 25$ kratek.'
    state: { czwarty: true, pole: true }
parts:
  - id: prostokat
    name: Prostokąt KLMN
    text: 'Boki są równoległe do osi, więc każde $x$ i każde $y$ wierzchołków powtarza się dwa razy.'
  - id: os-x
    name: Oś X
    text: 'Boki $KL$ i $MN$ są do niej równoległe.'
  - id: os-y
    name: Oś Y
    text: 'Boki $LM$ i $NK$ są do niej równoległe.'
```

Jakie współrzędne ma czwarty wierzchołek $N$? Sprawdź, które ściany prostokąta już widać:

- punkty $K$ i $L$ wyznaczają dolny bok poziomy (na poziomie $y = -1$),
- punkty $L$ i $M$ wyznaczają prawy bok pionowy (na linii $x = 3$).

Czwarty wierzchołek $N$ musi leżeć w tej samej pionowej kolumnie co $K$ (czyli $x = -2$) oraz na tej samej wysokości co $M$ (czyli $y = 4$). Otrzymujemy **$N = (-2, 4)$**!

```callout
kind: wskazowka
title: Sztuczka z parami współrzędnych
text: 'W prostokącie o bokach równoległych do osi **każda wartość $x$ pojawia się dwa razy i każda wartość $y$ pojawia się dwa razy**. Sprawdź listę $x$: $-2, 3, 3$ (brakuje $-2$) oraz listę $y$: $-1, -1, 4$ (brakuje $4$). Stąd od razu $N = (-2, 4)$!'
```

Policzmy jeszcze wymiary figury $KLMN$: bok poziomy $KL$ od $-2$ do $3$ ma długość $2 + 3 = 5$, a bok pionowy $LM$ od $-1$ do $4$ ma długość $1 + 4 = 5$. To nawet **kwadrat** o boku $5$, obwodzie $4 \cdot 5 = 20$ i polu $5 \cdot 5 = 25$ jednostek kwadratowych!

## Pole trójkąta w układzie współrzędnych

A jak policzyć pole trójkąta o wierzchołkach $P = (-2, -1)$, $Q = (6, -1)$ oraz $R = (1, 4)$?

Dwa boki są tu ukośne, ale jeden bok ($PQ$) jest idealnie **poziomy**, bo punkty $P$ i $Q$ mają tę samą drugą współrzędną ($y = -1$). To nasza wymarzona **podstawa**!

```steps
title: Pole trójkąta PQR krok po kroku
steps:
  - icon: 📐
    text: 'Wybierz poziomy bok $PQ$ jako **podstawę $a$**. Oba punkty leżą na linii $y = -1$.'
  - icon: ↔️
    text: 'Oblicz długość podstawy $a$ – odległość między $x = -2$ a $x = 6$: $a = 2 + 6 = 8$ jednostek.'
  - icon: ↕️
    text: 'Znajdź **wysokość $h$** opuszczoną z trzeciego wierzchołka $R = (1, 4)$ prostopadle na linię $y = -1$. Spada ona pionowo od poziomu $4$ do poziomu $-1$, więc $h = 4 + 1 = 5$ jednostek.'
  - icon: 🏆
    text: 'Podstaw liczby do wzoru na pole trójkąta: $P = \frac{a \cdot h}{2} = \frac{8 \cdot 5}{2} = \frac{40}{2} = 20$ jednostek kwadratowych.'
done: Pole policzone!
```

```callout
kind: uwaga
title: Co jeśli wierzchołek jest „z boku”?
text: 'Nawet gdyby trzeci wierzchołek leżał daleko w bok, na przykład w punkcie $R = (10, 4)$, to wysokość trójkąta nadal spada pionowo z wysokości $y = 4$ na przedłużenie prostej $y = -1$. Wysokość nadal wynosi $5$, a pole nadal wynosi $20$!'
```

Dokładnie tak samo działa układ, gdy podstawa trójkąta jest **pionowa** – wtedy wysokość mierzymy poziomo (jako odległość między współrzędnymi $x$).

## Wyzwania na kracie

```reveal
title: Zadanie 1 – brakujący wierzchołek, obwód i pole
prompt: 'Punkty A = (−4, −2), B = (2, −2) i C = (2, 3) są trzema wierzchołkami prostokąta ABCD o bokach równoległych do osi. Wyznacz współrzędne punktu D oraz oblicz obwód i pole tego prostokąta.'
hint: 'Użyj sztuczki z parami współrzędnych dla punktu D, a potem oblicz długość boku poziomego AB i pionowego BC.'
answer: 'Współrzędne $x$ to $-4, 2, 2$ (brakuje $-4$), a współrzędne $y$ to $-2, -2, 3$ (brakuje $3$), więc **$D = (-4, 3)$**. Bok poziomy $AB$ od $-4$ do $2$ ma długość $4 + 2 = 6$. Bok pionowy $BC$ od $-2$ do $3$ ma długość $2 + 3 = 5$. Obwód wynosi $2 \cdot 6 + 2 \cdot 5 = 12 + 10 = 22$ jednostki, a pole wynosi $6 \cdot 5 = 30$ jednostek kwadratowych.'
```

```reveal
title: Zadanie 2 – trójkąt o pionowej podstawie
prompt: 'Oblicz pole trójkąta o wierzchołkach A = (2, −3), B = (2, 5) i C = (−4, 1).'
hint: 'Które dwa punkty mają taką samą pierwszą współrzędną? To będzie pionowa podstawa. Wtedy wysokość mierzymy poziomo od linii x = 2 do punktu C.'
answer: 'Punkty $A$ i $B$ mają wspólną współrzędną $x = 2$, więc odcinek $AB$ jest **pionową podstawą**. Jej długość to odległość od $-3$ do $5$, czyli $a = 3 + 5 = 8$ jednostek. Wysokość $h$ biegnie poziomo z punktu $C = (-4, 1)$ do prostej $x = 2$, więc jej długość to odległość między $-4$ a $2$: $h = 4 + 2 = 6$ jednostek. Pole trójkąta wynosi $P = \frac{8 \cdot 6}{2} = \frac{48}{2} = 24$ jednostki kwadratowe.'
```

```reveal
title: Zadanie 3 – środek odcinka
prompt: 'Punkt S = (1, 2) jest środkiem poziomego odcinka AB, a punkt A ma współrzędne (−3, 2). Jakie współrzędne ma drugi koniec odcinka, czyli punkt B?'
hint: 'Skoro odcinek jest poziomy, wszystkie trzy punkty mają y = 2. Sprawdź, ile kroków dzieli A od S, i zrób tyle samo kroków w prawo od S.'
answer: 'Wszystkie punkty leżą na wysokości $y = 2$. Od $x = -3$ do środka $x = 1$ idziemy $3 + 1 = 4$ jednostki w prawo. Żeby dojść do drugiego końca $B$, musimy zrobić jeszcze $4$ jednostki w prawo od $S$: $1 + 4 = 5$. Zatem **$B = (5, 2)$**.'
```

## Sprawdź się

```quiz
title: Odległości i figury w układzie współrzędnych
questions:
  - question: 'Jaką długość ma odcinek o końcach A = (−5, 3) i B = (4, 3)?'
    options:
      - text: '9'
        correct: true
      - text: '1'
        feedback: 'Liczby −5 i 4 leżą po przeciwnych stronach zera, więc ich odległość to 5 + 4.'
      - text: '8'
      - text: '6'
    explanation: 'Oba punkty mają y = 3 (odcinek poziomy), a odległość między −5 i 4 wynosi 5 + 4 = 9.'
  - question: 'Jaką długość ma odcinek o końcach C = (−2, −9) i D = (−2, −3)?'
    options:
      - text: '6'
        correct: true
      - text: '12'
        feedback: 'Liczby −9 i −3 leżą po tej samej stronie zera – odejmujemy odległości od zera.'
      - text: '−6'
        feedback: 'Długość odcinka jest zawsze liczbą dodatnią.'
      - text: '4'
    explanation: 'Odcinek jest pionowy (x = −2), a odległość między −9 i −3 to 9 − 3 = 6.'
  - question: 'Trzy wierzchołki prostokąta o bokach równoległych do osi to (−1, 2), (4, 2) i (4, −3). Jakie są współrzędne czwartego wierzchołka?'
    options:
      - text: '(−1, −3)'
        correct: true
      - text: '(−3, −1)'
        feedback: 'Sprawdź kolejność: najpierw x (brakuje −1), potem y (brakuje −3).'
      - text: '(4, −1)'
        feedback: 'Współrzędna x = 4 wystąpiła już dwa razy!'
      - text: '(−1, 3)'
    explanation: 'Pary współrzędnych: x to −1, 4, 4 (brakuje −1), a y to 2, 2, −3 (brakuje −3), więc (−1, −3).'
  - question: 'Jakie pole ma prostokąt z poprzedniego pytania o wierzchołkach (−1, 2), (4, 2), (4, −3), (−1, −3)?'
    options:
      - text: '25'
        correct: true
      - text: '20'
        feedback: 'To jest obwód tego kwadratu, a pytamy o pole!'
      - text: '15'
      - text: '9'
    explanation: 'Bok poziomy od −1 do 4 ma długość 5, bok pionowy od −3 do 2 też ma długość 5. Pole to 5 · 5 = 25.'
  - question: 'Jakie pole ma trójkąt o wierzchołkach K = (−3, 1), L = (3, 1) i M = (0, 5)?'
    options:
      - text: '12'
        correct: true
      - text: '24'
        feedback: 'Pamiętaj o dzieleniu przez 2 we wzorze na pole trójkąta!'
      - text: '15'
        feedback: 'Wysokość mierzymy od linii y = 1 do y = 5, czyli wynosi 4, a nie 5.'
      - text: '10'
    explanation: 'Podstawa KL ma długość 3 + 3 = 6, wysokość od y = 1 do y = 5 wynosi 5 − 1 = 4. Pole to (6 · 4) : 2 = 12.'
```

## Podsumowanie

- Jeśli dwa punkty mają **taką samą drugą współrzędną ($y$)**, łączący je odcinek jest **poziomy** – jego długość to odległość między ich współrzędnymi $x$.
- Jeśli dwa punkty mają **taką samą pierwszą współrzędną ($x$)**, łączący je odcinek jest **pionowy** – jego długość to odległość między ich współrzędnymi $y$.
- W prostokącie o bokach równoległych do osi każda współrzędna $x$ i każda współrzędna $y$ pojawia się w parach – to pozwala błyskawicznie znaleźć czwarty wierzchołek.
- Aby obliczyć **pole trójkąta** na kracie, wybierz jako podstawę bok poziomy lub pionowy, odczytaj prostopadłą odległość trzeciego wierzchołka (wysokość) i oblicz $\frac{a \cdot h}{2}$.
