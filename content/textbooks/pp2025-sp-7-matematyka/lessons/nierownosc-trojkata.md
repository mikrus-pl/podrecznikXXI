---
title: Nierówność trójkąta – kiedy droga na skróty jest najkrótsza
requirements: ["kl7-8.VIII.5"]
minutes: 45
status: szkic
goals:
  - zapiszesz nierówność trójkąta $AB + BC \ge AC$ i wyjaśnisz, kiedy zachodzi równość,
  - sprawdzisz, czy z trzech odcinków da się zbudować trójkąt,
  - wyznaczysz, w jakim przedziale musi leżeć długość trzeciego boku trójkąta.
keywords: [nierówność trójkąta, odległość punktów, odcinek, trójkąt, trzeci bok, trójkąt równoramienny]
---

## Przez sklep czy prosto do szkoły?

Ola idzie z domu ($A$) do szkoły ($C$). Czasem po drodze wstępuje do sklepu ($B$). Czy droga przez sklep może być krótsza niż prosto do szkoły?

Nie może. Najkrótsza droga między dwoma punktami biegnie wzdłuż odcinka, który je łączy. Każde zboczenie z tego odcinka wydłuża drogę. W najlepszym razie droga przez sklep jest **tak samo** długa jak prosta droga – wtedy, gdy sklep stoi dokładnie na tej prostej drodze, między domem a szkołą.

Matematycy zapisują to jedną nierównością:

$$
AB + BC \ge AC
$$

## Trzy patyki na zawiasach

Sprawdźmy, co ta nierówność mówi o trójkątach. Weź trzy patyki. Najdłuższy połóż jako podstawę, a dwa krótsze przyczep na zawiasach do jego końców i składaj je ku sobie.

```scene
model: matematyka/trzy-patyki
title: Czy patyki złożą się w trójkąt?
caption: 'Ustaw długości patyków i złóż krótsze ku sobie. Przerywane łuki pokazują, dokąd mogą sięgnąć ich końce.'
height: 430
controls:
  - { id: a, label: Patyk 1, type: slider, min: 1, max: 12, step: 1, value: 2, unit: cm }
  - { id: b, label: Patyk 2, type: slider, min: 1, max: 12, step: 1, value: 3, unit: cm }
  - { id: c, label: Patyk 3, type: slider, min: 1, max: 12, step: 1, value: 6, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Za krótkie
    text: 'Patyki $2\ \text{cm}$ i $3\ \text{cm}$ oraz podstawa $6\ \text{cm}$. Nawet położone płasko krótsze patyki nie sięgają do siebie: $2 + 3 = 5 < 6$. Zostaje luka.'
    state: { a: 2, b: 3, c: 6, zloz: 100 }
    focus: luka
  - title: Dokładnie tyle samo
    text: 'Patyki $3\ \text{cm}$ i $3\ \text{cm}$: $3 + 3 = 6$. Końce stykają się, ale dopiero gdy oba patyki leżą płasko na podstawie. Powstaje odcinek, a nie trójkąt.'
    state: { a: 3, b: 3, c: 6, zloz: 100 }
  - title: Więcej niż podstawa
    text: 'Patyki $4\ \text{cm}$ i $3\ \text{cm}$: $4 + 3 = 7 > 6$. Końce spotykają się nad podstawą – powstaje trójkąt.'
    state: { a: 4, b: 3, c: 6, zloz: 100 }
    focus: rachunek
  - title: Dlaczego tak?
    text: 'Koniec każdego krótszego patyka może być tylko na swoim łuku. Trójkąt powstaje, gdy łuki się przecinają nad podstawą. A przecinają się tylko wtedy, gdy krótsze patyki razem są dłuższe od podstawy.'
    state: { a: 4, b: 3, c: 6, zloz: 40, luki: true }
  - title: Twoja kolej
    text: 'Ustaw patyki $5$, $7$ i $12$ albo $5$, $7$ i $11$. Zanim złożysz, przewidź, co się stanie.'
    state: { a: 5, b: 7, c: 12, zloz: 0 }
parts:
  - id: najdluzszy
    name: Najdłuższy patyk
    text: 'Leży jako podstawa. To z nim porównujemy sumę dwóch pozostałych.'
  - id: krotsze
    name: Krótsze patyki
    text: 'Obracają się na zawiasach. Ich końce przeciągniesz palcem albo myszą.'
  - id: zawias
    name: Zawiasy
    text: 'Punkty, w których krótsze patyki są przyczepione do podstawy.'
  - id: rachunek
    name: Rachunek
    text: 'Suma dwóch krótszych patyków porównana z najdłuższym.'
```

Patyki $3$, $3$ i $6$ to właśnie przypadek sklepu na prostej drodze: punkt, w którym stykają się krótsze patyki, leży **na** podstawie. Droga po krótszych patykach ma wtedy tę samą długość co podstawa.

```callout
kind: zapamietaj
title: Nierówność trójkąta
text: |-
  Dla dowolnych trzech punktów $A$, $B$, $C$:

  $$
  AB + BC \ge AC
  $$

  **Równość** $AB + BC = AC$ zachodzi wtedy i tylko wtedy, gdy punkt $B$ leży na odcinku $AC$.

  Wierzchołki trójkąta nie leżą na jednej prostej, więc każdy bok jest **krótszy** od sumy dwóch pozostałych. Z odcinków $a$, $b$, $c$, gdzie $c$ jest najdłuższy, zbudujemy trójkąt dokładnie wtedy, gdy $a + b > c$.
```

```steps
title: Jak sprawdzić trzy odcinki?
steps:
  - text: 'Znajdź **najdłuższy** odcinek.'
  - text: 'Dodaj dwa pozostałe.'
  - text: 'Suma większa od najdłuższego – trójkąt istnieje. Suma równa albo mniejsza – trójkąta nie ma.'
  - title: Dlaczego tylko najdłuższy?
    text: 'Dla dwóch krótszych boków nierówność jest spełniona zawsze. Żaden z nich nie jest dłuższy od najdłuższego boku, a więc jest krótszy od sumy najdłuższego i jeszcze jednego boku.'
done: Jasne
```

## Ile może mieć trzeci bok?

Dwa boki trójkąta mają $5\ \text{cm}$ i $9\ \text{cm}$. Trzeciego nie znamy – oznaczmy go $c$. Nierówność trójkąta zapisujemy dla każdego boku osobno.

```derivation
title: Przykład – przedział dla trzeciego boku
task: '\text{boki: } 5\ \text{cm},\ 9\ \text{cm},\ c'
idea: 'Trzeci bok musi być krótszy od sumy dwóch znanych, a każdy ze znanych boków – krótszy od sumy dwóch pozostałych.'
steps:
  - eq: 'c < 5 + 9 = 14'
    op: 'Teraz najdłuższy znany bok: $9 < 5 + c$'
  - eq: '9 < 5 + c \quad \Rightarrow \quad c > 4'
    op: 'Trzecia nierówność'
    why: 'Nierówność $5 < 9 + c$ jest spełniona dla każdej dodatniej długości $c$, więc niczego nie dodaje.'
  - eq: '5 < 9 + c'
final: '4\ \text{cm} < c < 14\ \text{cm}'
result: 'Trzeci bok jest dłuższy niż **różnica** znanych boków i krótszy niż ich **suma**. Gdyby $c$ wynosiło $4\ \text{cm}$ albo $14\ \text{cm}$, trzy punkty leżałyby na jednej prostej.'
```

```callout
kind: uwaga
title: Gdy punkty mogą leżeć na jednej prostej
text: 'Gdy chodzi o odległości między miejscowościami, przystankami czy domami, w nierówności trójkąta dopuszczamy **równość**: trzy miejsca mogą leżeć na jednej prostej. Jeśli z $A$ do $B$ jest $12\ \text{km}$, a z $B$ do $C$ – $7\ \text{km}$, to odległość z $A$ do $C$ wynosi co najmniej $5\ \text{km}$ i co najwyżej $19\ \text{km}$ (w linii prostej).'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – trójkąt czy nie?
prompt: |
  Czy istnieje trójkąt o bokach:  
  a) $4\ \text{cm}$, $7\ \text{cm}$, $12\ \text{cm}$,  
  b) $5\ \text{cm}$, $5\ \text{cm}$, $10\ \text{cm}$,  
  c) $6\ \text{cm}$, $8\ \text{cm}$, $10\ \text{cm}$?
hint: 'Porównaj sumę dwóch krótszych boków z najdłuższym.'
parts:
  - label: 'a)'
    task: '4 + 7 \ ? \ 12'
    steps:
      - eq: '4 + 7 = 11 < 12'
    final: '\text{nie istnieje}'
  - label: 'b)'
    task: '5 + 5 \ ? \ 10'
    steps:
      - eq: '5 + 5 = 10'
    final: '\text{nie istnieje – punkty leżałyby na jednej prostej}'
  - label: 'c)'
    task: '6 + 8 \ ? \ 10'
    steps:
      - eq: '6 + 8 = 14 > 10'
    final: '\text{istnieje}'
```

```reveal
title: Zadanie 2 – które boki są ramionami?
prompt: 'Dwa boki trójkąta równoramiennego mają $3\ \text{cm}$ i $8\ \text{cm}$. Oblicz obwód tego trójkąta.'
hint: 'Są dwie możliwości: ramiona po $3\ \text{cm}$ albo ramiona po $8\ \text{cm}$. Sprawdź każdą nierównością trójkąta.'
idea: 'Trójkąt ma boki $3, 3, 8$ albo $3, 8, 8$. Nierówność trójkąta odrzuca jedną z tych możliwości.'
steps:
  - eq: '3 + 3 = 6 < 8'
    op: 'Ramiona po $3\ \text{cm}$ odpadają. Sprawdzamy ramiona po $8\ \text{cm}$'
  - eq: '3 + 8 = 11 > 8'
    op: 'Taki trójkąt istnieje. Liczymy obwód'
  - eq: '3 + 8 + 8 = 19'
final: '\text{obwód} = 19\ \text{cm}'
```

```reveal
title: Zadanie 3 – trzeci bok
prompt: 'Dwa boki trójkąta mają $7\ \text{cm}$ i $11\ \text{cm}$. Trzeci bok wyraża się liczbą całkowitą centymetrów. Ile może wynosić? Ile jest możliwości?'
hint: 'Trzeci bok jest dłuższy od różnicy i krótszy od sumy znanych boków.'
idea: 'Z nierówności trójkąta: $11 - 7 < c < 11 + 7$. Wypisujemy liczby całkowite z tego przedziału.'
steps:
  - eq: '4 < c < 18'
    op: 'Liczby całkowite między $4$ a $18$'
  - eq: 'c \in \{5, 6, 7, \ldots, 17\}'
final: '\text{13 możliwości: od } 5\ \text{cm do } 17\ \text{cm}'
```

## Sprawdź się

```quiz
title: Nierówność trójkąta
questions:
  - question: 'Z których odcinków można zbudować trójkąt?'
    multiple: true
    options:
      - text: '$3\ \text{cm}$, $4\ \text{cm}$, $5\ \text{cm}$'
        correct: true
      - text: '$2\ \text{cm}$, $2\ \text{cm}$, $3\ \text{cm}$'
        correct: true
      - text: '$1\ \text{cm}$, $2\ \text{cm}$, $3\ \text{cm}$'
        feedback: '$1 + 2 = 3$ – patyki ułożą się w odcinek, a nie w trójkąt.'
      - text: '$2\ \text{cm}$, $3\ \text{cm}$, $7\ \text{cm}$'
        feedback: '$2 + 3 = 5 < 7$ – zostaje luka.'
  - question: 'Punkty $A$, $B$, $C$ spełniają równość $AB + BC = AC$. Co to znaczy?'
    options:
      - text: 'Punkt $B$ leży na odcinku $AC$.'
        correct: true
      - text: '$ABC$ to trójkąt równoramienny.'
        feedback: 'W każdym trójkącie $AB + BC > AC$. Równość oznacza, że trójkąta nie ma.'
      - text: 'Punkt $C$ leży na odcinku $AB$.'
        feedback: 'Wtedy byłoby $AC + CB = AB$.'
      - text: 'Takie punkty nie istnieją.'
        feedback: 'Istnieją – wystarczy postawić $B$ na odcinku $AC$.'
  - question: 'Dwa boki trójkąta mają $6\ \text{cm}$ i $10\ \text{cm}$. Ile może mieć trzeci bok?'
    options:
      - text: '$9\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: '$6 + 4 = 10$ – to za mało. Trzeci bok musi być dłuższy niż $10 - 6 = 4$.'
      - text: '$16\ \text{cm}$'
        feedback: '$6 + 10 = 16$ – trzeci bok musi być krótszy od sumy.'
      - text: '$17\ \text{cm}$'
        feedback: '$17\ \text{cm}$ to więcej niż suma $6 + 10 = 16$.'
    explanation: 'Trzeci bok leży między $4\ \text{cm}$ a $16\ \text{cm}$ (bez końców).'
  - question: 'Z domu do szkoły jest w linii prostej $800\ \text{m}$, a z domu do biblioteki $300\ \text{m}$. Jaka może być odległość (w linii prostej) z biblioteki do szkoły?'
    options:
      - text: 'od $500\ \text{m}$ do $1100\ \text{m}$'
        correct: true
      - text: 'dokładnie $500\ \text{m}$'
        feedback: 'Tak jest tylko wtedy, gdy biblioteka leży na prostej drodze z domu do szkoły.'
      - text: 'dokładnie $1100\ \text{m}$'
        feedback: 'Tak jest tylko wtedy, gdy dom leży między biblioteką a szkołą.'
      - text: 'dowolna'
        feedback: 'Nierówność trójkąta ogranicza ją z dołu i z góry.'
    explanation: 'Trzy miejsca mogą leżeć na jednej prostej, więc dopuszczamy równość: $800 - 300 \le d \le 800 + 300$.'
  - question: 'Trójkąt równoramienny ma boki $4\ \text{cm}$ i $9\ \text{cm}$. Jaki ma obwód?'
    options:
      - text: '$22\ \text{cm}$'
        correct: true
      - text: '$17\ \text{cm}$'
        feedback: 'Boki $4, 4, 9$: $4 + 4 = 8 < 9$ – taki trójkąt nie istnieje.'
      - text: '$17\ \text{cm}$ albo $22\ \text{cm}$'
        feedback: 'Jedna z możliwości odpada przez nierówność trójkąta.'
      - text: '$13\ \text{cm}$'
        feedback: 'To suma tylko dwóch boków. Trójkąt równoramienny ma trzy boki – jeden z nich się powtarza.'
    explanation: 'Ramiona muszą mieć po $9\ \text{cm}$: $4 + 9 + 9 = 22$.'
```

## Podsumowanie

- Dla dowolnych punktów $A$, $B$, $C$: $AB + BC \ge AC$ – droga przez punkt $B$ nie jest krótsza od drogi prosto.
- Równość $AB + BC = AC$ zachodzi tylko wtedy, gdy $B$ leży na odcinku $AC$.
- Z trzech odcinków zbudujemy trójkąt, gdy suma dwóch krótszych jest **większa** od najdłuższego.
- Trzeci bok trójkąta jest dłuższy od różnicy i krótszy od sumy dwóch pozostałych boków.
