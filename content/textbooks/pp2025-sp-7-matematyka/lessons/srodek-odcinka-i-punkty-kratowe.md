---
title: Środek odcinka i punkty kratowe na prostej
requirements: ["kl7-8.X.4", "kl7-8.X.6"]
minutes: 45
status: szkic
goals:
  - wyznaczysz środek odcinka, którego końce mają dane współrzędne – całkowite lub wymierne,
  - znajdziesz drugi koniec odcinka, gdy znasz jeden koniec i środek,
  - znajdziesz punkty kratowe leżące na prostej przechodzącej przez dwa dane punkty kratowe.
keywords: [układ współrzędnych, środek odcinka, średnia arytmetyczna, drugi koniec odcinka, punkt kratowy, prosta, NWD]
---

## Spotkanie w połowie drogi

Ania i Bartek zaznaczyli swoje domy na planie osiedla z układem współrzędnych. Dom Ani to punkt $A = (-4, -1)$, dom Bartka – $B = (2, 4)$. Chcą spotkać się dokładnie w połowie drogi, w linii prostej. W którym punkcie?

Zacznij od jednego wymiaru. Na osi liczbowej środek między $-4$ a $2$ to liczba leżąca w połowie: od $-4$ do $2$ jest $6$ jednostek, połowa to $3$, więc środek to $-4 + 3 = -1$. To samo daje **średnia**: $\frac{-4 + 2}{2} = -1$. Na płaszczyźnie robimy tak samo – osobno w poziomie i osobno w pionie.

## Środek odcinka – pół schodka

```scene
model: matematyka/odcinek-na-kracie
title: Środek odcinka na kracie
caption: 'Z A do B prowadzi schodek: kroki w poziomie (błękitne) i w pionie (fioletowe). Punkty A i B możesz przeciągać po kracie.'
height: 450
params: { tryb: srodek, ax: -4, ay: -1, bx: 2, by: 4 }
controls:
  - id: tryb
    label: Szukamy
    type: choice
    value: srodek
    options:
      - { value: srodek, label: środka odcinka }
      - { value: drugi-koniec, label: drugiego końca }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Dwa końce
    text: 'Dom Ani to $A = (-4, -1)$, dom Bartka $B = (2, 4)$. Szukamy środka $S$ odcinka $AB$.'
    state: { tryb: srodek, etap: 0, ax: -4, ay: -1, bx: 2, by: 4 }
  - title: Schodek z A do B
    text: 'Z $A$ do $B$ idziemy $6$ kratek w prawo i $5$ kratek w górę.'
    state: { tryb: srodek, etap: 1, ax: -4, ay: -1, bx: 2, by: 4 }
    focus: schodek
  - title: Pół schodka
    text: 'Środek leży w połowie drogi, więc z $A$ robimy połowę każdego kroku: $3$ w prawo i $2{,}5$ w górę. Dochodzimy do $S = (-1;\ 1{,}5)$.'
    state: { tryb: srodek, etap: 2, ax: -4, ay: -1, bx: 2, by: 4 }
    focus: polowa
  - title: Średnia współrzędnych
    text: 'Ten sam wynik daje rachunek: każda współrzędna środka to średnia współrzędnych końców.'
    state: { tryb: srodek, etap: 3, ax: -4, ay: -1, bx: 2, by: 4 }
    focus: rachunek
  - title: Znamy środek, szukamy końca
    text: 'Teraz znamy jeden koniec $A = (-3, 2)$ i środek $S = (1, 0)$. Z $A$ do $S$ prowadzi schodek: $4$ w prawo, $2$ w dół.'
    state: { tryb: drugi-koniec, etap: 1, ax: -3, ay: 2, sx: 1, sy: 0 }
    focus: schodek
  - title: Ten sam schodek jeszcze raz
    text: 'Środek dzieli odcinek na dwie równe części. Z $S$ do $B$ jest więc taki sam schodek: $B = (5, -2)$.'
    state: { tryb: drugi-koniec, etap: 2, ax: -3, ay: 2, sx: 1, sy: 0 }
    focus: punkt-b
  - title: Rachunek
    text: 'Krócej: współrzędna końca to dwa razy współrzędna środka minus współrzędna drugiego końca.'
    state: { tryb: drugi-koniec, etap: 3, ax: -3, ay: 2, sx: 1, sy: 0 }
  - title: Twoja kolej
    text: 'Wróć do szukania środka i przeciągnij $A$ albo $B$. Przewidź środek w pamięci, a potem przesuń suwak „Etap”.'
    state: { tryb: srodek, etap: 0, ax: -5, ay: 3, bx: 3, by: -1 }
parts:
  - id: uklad
    name: Układ współrzędnych
    text: 'Jedna kratka to jedna jednostka na obu osiach.'
  - id: punkt-a
    name: Punkt A
    text: 'Pierwszy koniec odcinka. Przeciągnij go po kracie.'
  - id: punkt-b
    name: Punkt B
    text: 'Drugi koniec odcinka.'
  - id: schodek
    name: Schodek
    text: 'Ile kratek w poziomie i ile w pionie dzieli dwa punkty.'
  - id: polowa
    name: Pół schodka
    text: 'Połowa każdego kroku prowadzi z końca odcinka do jego środka.'
  - id: srodek
    name: Środek S
    text: 'Punkt w połowie odcinka. Jego współrzędne mogą być połówkami.'
  - id: rachunek
    name: Rachunek
    text: 'Obliczenia do bieżącego etapu.'
```

```callout
kind: zapamietaj
title: Środek odcinka i drugi koniec
text: |-
  Środek $S$ odcinka o końcach $A = (x_A, y_A)$ i $B = (x_B, y_B)$:

  $$
  S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)
  $$

  Gdy znamy koniec $A$ i środek $S$, drugi koniec to:

  $$
  B = (2x_S - x_A,\ 2y_S - y_A)
  $$
```

Skąd drugi wzór? Z $A$ do $S$ przesuwamy się o $x_S - x_A$ w poziomie. Z $S$ do $B$ – o tyle samo. Zatem $x_B = x_S + (x_S - x_A) = 2x_S - x_A$. Tak samo w pionie.

```derivation
title: Przykład – współrzędne wymierne
task: 'A = (-1{,}5;\ 2),\quad B = \left(3\tfrac{1}{2};\ -1\right)'
idea: 'Wzór działa tak samo dla ułamków. Dodajemy współrzędne końców i dzielimy przez $2$.'
steps:
  - eq: 'x_S = \frac{-1{,}5 + 3{,}5}{2} = \frac{2}{2} = 1'
    op: 'Druga współrzędna'
  - eq: 'y_S = \frac{2 + (-1)}{2} = \frac{1}{2}'
final: 'S = \left(1;\ \tfrac{1}{2}\right)'
result: 'Gdy współrzędne zawierają przecinek dziesiętny, oddzielamy je średnikiem, żeby się nie myliły.'
```

## Punkty kratowe na prostej

**Punkt kratowy** to punkt, którego obie współrzędne są liczbami całkowitymi – leży na skrzyżowaniu linii kratki. Przez dwa punkty kratowe $A$ i $B$ przechodzi prosta. Jakie jeszcze punkty kratowe na niej leżą?

```scene
model: matematyka/odcinek-na-kracie
title: Mały schodek wzdłuż prostej
caption: 'Prosta AB przechodzi przez dwa punkty kratowe. Suwak „Etap” dzieli schodek na mniejsze, równe schodki.'
height: 450
params: { tryb: kratowe, ax: -2, ay: -1, bx: 4, by: 3 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Prosta przez dwa punkty
    text: 'Prosta przechodzi przez $A = (-2, -1)$ i $B = (4, 3)$. Szukamy innych punktów kratowych na tej prostej.'
    state: { etap: 0, ax: -2, ay: -1, bx: 4, by: 3 }
    focus: prosta
  - title: Duży schodek
    text: 'Z $A$ do $B$: $6$ w prawo i $4$ w górę. Na każde $6$ kratek w prawo prosta wznosi się o $4$.'
    state: { etap: 1, ax: -2, ay: -1, bx: 4, by: 3 }
    focus: schodek
  - title: Mniejszy schodek
    text: 'Liczby $6$ i $4$ dzielą się przez $2$ – to ich największy wspólny dzielnik. Duży schodek składa się z dwóch małych: $3$ w prawo, $2$ w górę. Między $A$ i $B$ leży punkt kratowy $(1, 1)$.'
    state: { etap: 2, ax: -2, ay: -1, bx: 4, by: 3 }
    focus: kratowe
  - title: W obie strony
    text: 'Małe schodki można robić dalej – za $B$ i przed $A$. Na kracie widać $(-5, -3)$, a za jej brzegiem są $(7, 5)$, $(10, 7)$ i tak bez końca.'
    state: { etap: 3, ax: -2, ay: -1, bx: 4, by: 3 }
  - title: Schodek w dół
    text: 'Dla $A = (-3, 2)$ i $B = (3, -1)$: $6$ w prawo i $3$ w dół. NWD liczb $6$ i $3$ to $3$, więc mały schodek to $2$ w prawo i $1$ w dół.'
    state: { etap: 3, ax: -3, ay: 2, bx: 3, by: -1 }
  - title: Bez mniejszych schodków
    text: 'Dla $A = (-2, -3)$ i $B = (3, 1)$: $5$ w prawo i $4$ w górę. Liczby $5$ i $4$ nie mają wspólnego dzielnika większego od $1$ – między $A$ i $B$ nie ma innych punktów kratowych.'
    state: { etap: 2, ax: -2, ay: -3, bx: 3, by: 1 }
parts:
  - id: prosta
    name: Prosta AB
    text: 'Biegnie bez końca w obie strony. Na kracie widać jej fragment.'
  - id: schodek
    name: Schodek
    text: 'Kroki z $A$ do $B$ – albo mniejsze schodki, gdy da się je podzielić.'
  - id: kratowe
    name: Punkty kratowe
    text: 'Punkty prostej o obu współrzędnych całkowitych. Dzieli je zawsze ten sam mały schodek.'
  - id: punkt-a
    name: Punkt A
    text: 'Przeciągnij go po kracie i zobacz, jak zmienia się mały schodek.'
  - id: punkt-b
    name: Punkt B
    text: 'Drugi punkt kratowy prostej.'
  - id: rachunek
    name: Rachunek
    text: 'Schodek, jego największy wspólny dzielnik i znalezione punkty.'
```

Dlaczego mniejszego schodka już nie ma? Prosta wznosi się zawsze w tym samym tempie: $2$ kratki w górę na $3$ kratki w prawo. Żeby trafić w skrzyżowanie linii kratki, trzeba przejść w prawo całą liczbę kratek i w górę też całą. Liczby $3$ i $2$ nie mają wspólnego dzielnika większego od $1$, więc krótszego takiego kroku nie da się zrobić.

```callout
kind: zapamietaj
title: Punkty kratowe prostej AB
text: |-
  1. Zapisz schodek z $A$ do $B$: ile kratek w poziomie, ile w pionie.
  2. Podziel obie liczby przez ich największy wspólny dzielnik – to mały schodek.
  3. Od punktu $A$ dodawaj i odejmuj mały schodek. Każdy otrzymany punkt jest punktem kratowym prostej $AB$.
```

## Ćwiczenia

```reveal
title: Zadanie 1 – środek odcinka
prompt: |
  Wyznacz środek odcinka $AB$:  
  a) $A = (-5, 3)$, $B = (1, -1)$,  
  b) $A = (2, -4)$, $B = (-3, 1)$.
hint: 'Każda współrzędna środka to średnia odpowiednich współrzędnych końców.'
parts:
  - label: 'a)'
    task: 'A = (-5, 3),\ B = (1, -1)'
    steps:
      - eq: 'x_S = \frac{-5 + 1}{2} = -2,\quad y_S = \frac{3 + (-1)}{2} = 1'
    final: 'S = (-2, 1)'
  - label: 'b)'
    task: 'A = (2, -4),\ B = (-3, 1)'
    steps:
      - eq: 'x_S = \frac{2 + (-3)}{2} = -\frac{1}{2},\quad y_S = \frac{-4 + 1}{2} = -\frac{3}{2}'
    final: 'S = \left(-\tfrac{1}{2};\ -1\tfrac{1}{2}\right)'
```

```reveal
title: Zadanie 2 – drugi koniec
prompt: 'Punkt $S = (1, 2)$ jest środkiem odcinka $AB$, a $A = (-2, 5)$. Wyznacz współrzędne punktu $B$.'
hint: 'Zapisz schodek z $A$ do $S$ i zrób go jeszcze raz z punktu $S$.'
idea: 'Z $A$ do $S$: $3$ w prawo i $3$ w dół. Taki sam schodek prowadzi z $S$ do $B$.'
steps:
  - eq: 'x_B = 2 \cdot 1 - (-2) = 4'
    op: 'Druga współrzędna'
  - eq: 'y_B = 2 \cdot 2 - 5 = -1'
final: 'B = (4, -1)'
result: 'Sprawdzenie: środek $A = (-2, 5)$ i $B = (4, -1)$ to $\left(\frac{-2 + 4}{2}, \frac{5 + (-1)}{2}\right) = (1, 2)$.'
```

```reveal
title: Zadanie 3 – punkty kratowe
prompt: 'Prosta przechodzi przez punkty $A = (1, 1)$ i $B = (9, 7)$. Podaj punkt kratowy, który leży na tej prostej między $A$ i $B$, oraz dwa punkty kratowe tej prostej poza odcinkiem $AB$.'
hint: 'Schodek z $A$ do $B$ to $8$ w prawo i $6$ w górę. Podziel obie liczby przez ich NWD.'
idea: 'NWD liczb $8$ i $6$ to $2$, więc mały schodek to $4$ w prawo i $3$ w górę.'
steps:
  - eq: '(1, 1) \to (5, 4) \to (9, 7)'
    op: 'Dalej za $B$ i przed $A$'
  - eq: '(9 + 4,\ 7 + 3) = (13, 10),\quad (1 - 4,\ 1 - 3) = (-3, -2)'
final: '\text{między: } (5, 4);\ \text{poza: } (13, 10),\ (-3, -2)'
```

## Sprawdź się

```quiz
title: Środek odcinka i punkty kratowe
questions:
  - question: 'Jaki jest środek odcinka o końcach $A = (-6, 2)$ i $B = (2, 8)$?'
    options:
      - text: '$(-2, 5)$'
        correct: true
      - text: '$(-4, 10)$'
        feedback: 'To suma współrzędnych. Trzeba jeszcze podzielić przez $2$.'
      - text: '$(4, 3)$'
        feedback: 'To połowa różnicy – długość pół schodka, a nie współrzędne środka.'
      - text: '$(-2, 3)$'
        feedback: 'Druga współrzędna to tu połowa różnicy $8 - 2$. Trzeba wziąć średnią: $\frac{2 + 8}{2} = 5$.'
    explanation: '$\frac{-6 + 2}{2} = -2$, $\frac{2 + 8}{2} = 5$.'
  - question: 'Środek odcinka $AB$ to $S = (0, 0)$, a $A = (3, -5)$. Jakie współrzędne ma $B$?'
    options:
      - text: '$(-3, 5)$'
        correct: true
      - text: '$(3, -5)$'
        feedback: 'To punkt $A$. Punkt $B$ leży po drugiej stronie środka.'
      - text: '$(1{,}5;\ -2{,}5)$'
        feedback: 'To środek odcinka $AS$, a nie drugi koniec.'
      - text: '$(6, -10)$'
        feedback: 'Pomnożono współrzędne $A$ przez $2$. Punkt $B$ leży po drugiej stronie środka niż $A$.'
    explanation: '$x_B = 2 \cdot 0 - 3 = -3$, $y_B = 2 \cdot 0 - (-5) = 5$.'
  - question: 'Odcinek ma końce $A = (1, 2)$ i $B = (4, 7)$. Jakie współrzędne ma jego środek?'
    options:
      - text: '$(2{,}5;\ 4{,}5)$'
        correct: true
      - text: '$(2, 4)$'
        feedback: 'Środek nie musi być punktem kratowym. Nie zaokrąglamy.'
      - text: '$(1{,}5;\ 2{,}5)$'
        feedback: 'To połowa schodka ($3$ i $5$), a nie środek. Pół schodka trzeba dodać do $A$.'
      - text: '$(5, 9)$'
        feedback: 'To suma współrzędnych końców. Trzeba ją jeszcze podzielić przez $2$.'
  - question: 'Prosta przechodzi przez $A = (0, 0)$ i $B = (6, 4)$. Który punkt kratowy na niej leży?'
    options:
      - text: '$(9, 6)$'
        correct: true
      - text: '$(2, 1)$'
        feedback: 'Mały schodek to $3$ w prawo i $2$ w górę, więc po $(0, 0)$ jest $(3, 2)$, a nie $(2, 1)$.'
      - text: '$(4, 3)$'
        feedback: 'Z $(0, 0)$ do $(4, 3)$ prowadzi schodek $4$ i $3$, a nie wielokrotność małego schodka $3$ i $2$.'
      - text: '$(6, 5)$'
        feedback: 'Na prostej leży $(6, 4)$, a $(6, 5)$ jest kratkę wyżej.'
    explanation: 'NWD liczb $6$ i $4$ to $2$, mały schodek: $3$ w prawo, $2$ w górę. Punkty: $(3, 2)$, $(6, 4)$, $(9, 6)$…'
  - question: 'Prosta przechodzi przez $A = (0, 0)$ i $B = (5, 3)$. Ile punktów kratowych leży na odcinku $AB$ między $A$ i $B$ (bez końców)?'
    options:
      - text: 'żaden'
        correct: true
      - text: 'jeden'
        feedback: 'Liczby $5$ i $3$ nie mają wspólnego dzielnika większego od $1$ – schodka nie da się podzielić na mniejsze.'
      - text: 'dwa'
        feedback: 'Liczby $5$ i $3$ nie mają wspólnego dzielnika większego od $1$ – schodka nie da się podzielić na mniejsze.'
      - text: 'pięć'
        feedback: 'Na każdy krok w prawo prosta wznosi się o $0{,}6$ kratki – punkty $(1;\ 0{,}6)$, $(2;\ 1{,}2)$ itd. nie są kratowe.'
    explanation: 'Liczby $5$ i $3$ nie mają wspólnego dzielnika większego od $1$, więc schodka nie da się podzielić na mniejsze.'
```

## Podsumowanie

- Środek odcinka leży w połowie schodka: każda jego współrzędna to średnia współrzędnych końców.
- Drugi koniec odcinka znajdziesz, powtarzając schodek z końca do środka: $x_B = 2x_S - x_A$, $y_B = 2y_S - y_A$.
- Współrzędne środka mogą być ułamkami – wzór działa także dla współrzędnych wymiernych.
- Punkty kratowe prostej $AB$ dzieli zawsze ten sam mały schodek: schodek z $A$ do $B$ podzielony przez NWD obu liczb.
