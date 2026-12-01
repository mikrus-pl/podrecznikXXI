---
title: "Jednomiany i redukcja wyrazów podobnych"
requirements: ["kl7-8.IV.1"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz jednomian i zapiszesz go w postaci uporządkowanej (liczba z przodu, litery alfabetycznie z potęgami),'
  - 'wskażesz wyrazy podobne w sumie algebraicznej i wyjaśnisz, dlaczego $2x$ i $3x^2$ nie są podobne,'
  - 'zredukujesz wyrazy podobne w sumach algebraicznych z jedną lub dwiema zmiennymi,'
  - 'odróżnisz dodawanie jednomianów ($2x + 3x = 5x$) od ich mnożenia ($2x \cdot 3x = 6x^2$).'
keywords: [jednomian, współczynnik liczbowy, porządkowanie jednomianu, suma algebraiczna, wyrazy podobne, redukcja wyrazów podobnych]
---

## Jabłka luzem i jabłka w skrzynkach

Wyobraź sobie, że robisz remanent w sadzie. Na placu leżą $2$ pojedyncze jabłka oraz $3$ kwadratowe skrzynki pełne jabłek. Po chwili przychodzi dostawa: $4$ pojedyncze jabłka, a jedna skrzynka zostaje sprzedana.

Jeśli pojedyncze jabłko oznaczymy przez $x$, a skrzynkę przez $x^2$, stan sadu możemy zapisać jako:
$$
2x + 3x^2 + 4x - 1x^2
$$

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Jabłka luzem i skrzynki – kafelki
caption: 'Pasek to $x$ (jabłko luzem), duży kwadrat to $x^2$ (skrzynka). Niebieski kafelek jest dodatni, różowy z przerywaną ramką – ujemny. Kliknij kafelek, żeby zobaczyć wszystkie takie same.'
height: 460
params: { przyklad: sad, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: sad, label: '2x + 3x² + 4x − x²' }
      - { value: rodziny, label: '5x² − 2x + 3 − 4x² + 7x − 8' }
steps:
  - title: Kafelki zamiast jabłek
    text: 'Każdy wyraz to kilka jednakowych kafelków: $2x$ – dwa paski, $3x^2$ – trzy kwadraty. Różowy kwadrat to $-x^2$, sprzedana skrzynka.'
    state: { przyklad: sad, etap: 0 }
  - title: Te same kafelki
    text: 'Kliknij dowolny pasek: zaświecą się wszystkie paski. $2x$ i $4x$ mają tę samą część literową – to **wyrazy podobne**.'
    state: { przyklad: sad, etap: 0 }
  - title: Rodziny
    text: 'Zbieramy te same kafelki razem: paski z paskami, kwadraty z kwadratami.'
    state: { przyklad: sad, etap: 2 }
  - title: Para daje zero
    text: 'Kwadrat dodatni i ujemny razem dają zero – sprzedana skrzynka zabiera jedną z trzech.'
    state: { przyklad: sad, etap: 3 }
  - title: Wynik
    text: 'Zostaje $2x^2 + 6x$. Kwadratu i paska nie da się złożyć w jeden kafelek, więc nie ma „$8$ czegoś”.'
    state: { przyklad: sad, etap: 4 }
parts:
  - id: zapis
    name: Zapis
    text: 'Suma, potem rodziny w nawiasach, na końcu wynik redukcji.'
  - id: kafelki
    name: Kafelki
    text: 'Ten sam kształt = ta sama część literowa. Kolor mówi o znaku współczynnika.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap redukcji albo krok wstecz.'
```

Co da się ze sobą połączyć w jedną liczbę?
- Pojedyncze jabłka z pojedynczymi jabłkami: $2x + 4x = 6x$.
- Skrzynki ze skrzynkami: $3x^2 - x^2 = 2x^2$.

Czy można dodać $2x^2$ i $6x$ i napisać $8$ czegoś? Oczywiście nie! Dwie skrzynki i sześć luzem położonych jabłek to wciąż **dwie skrzynki i sześć jabłek** ($2x^2 + 6x$), a nie osiem skrzynek ani osiem jabłek.

Właśnie tak działa **redukcja wyrazów podobnych** w algebrze! Zanim jednak zaczniemy je łączyć, poznajmy podstawowy klocek wyrażeń algebraicznych – **jednomian**.

## Czym jest jednomian i jak go porządkować?

```callout
kind: definicja
title: Jednomian i jego współczynnik liczbowy
text: |-
  **Jednomian** to pojedyncza liczba, pojedyncza zmienna albo **iloczyn** liczb i zmiennych (w tym ich potęg naturalnych), na przykład: $7$, $x$, $-3a$, $5x^2 y$, $\frac{1}{2}ab^3$.

  Jednomian zapisany w **postaci uporządkowanej** ma na początku jedną liczbę – nazywamy ją **współczynnikiem liczbowym** – a po niej litery w kolejności **alfabetycznej**, z potęgami zamiast powtarzania tej samej litery.
```

W zapisie jednomianu NIE ma dodawania ani odejmowania między wyrazami (minus może stać tylko jako znak liczby na samym początku, np. $-4x$). Wyrażenie $2x + 3y$ nie jest już jednomianem – to **suma algebraiczna** złożona z dwóch jednomianów: $2x$ oraz $3y$.

Zobacz krok po kroku, jak porządkujemy „rozrzucony” jednomian:

```derivation
title: 'Porządkowanie jednomianu'
task: '3 \cdot x \cdot (-2) \cdot y \cdot x'
idea: 'Jednomian to iloczyn, a w iloczynie wolno przestawiać czynniki – wynik się nie zmienia. Liczby zbieramy z przodu i mnożymy, a jednakowe litery stawiamy obok siebie i zapisujemy potęgą.'
steps:
  - eq: '3 \cdot x \cdot (-2) \cdot y \cdot x'
    op: 'Ustawiamy liczby na początku, a litery alfabetycznie'
    why: 'Mnożenie jest przemienne: kolejność czynników nie zmienia iloczynu, tak jak $2 \cdot 5 = 5 \cdot 2$. Dlatego wolno je przestawić w wygodnej kolejności.'
  - eq: '3 \cdot (-2) \cdot x \cdot x \cdot y'
    op: 'Mnożymy liczby: $3 \cdot (-2) = -6$'
    why: 'Liczba dodatnia razy ujemna daje liczbę ujemną.'
  - eq: '-6 \cdot x \cdot x \cdot y'
    op: 'Zapisujemy $x \cdot x$ jako $x^2$'
    why: 'Potęga to skrót mnożenia: $x \cdot x$ to dwa jednakowe czynniki $x$, czyli $x^2$.'
final: '3 \cdot x \cdot (-2) \cdot y \cdot x = -6x^2 y'
result: 'Współczynnik liczbowy wynosi **$-6$**, a uporządkowana postać jednomianu to **$-6x^2 y$**.'
```

Podobnie porządkujemy kolejne przykłady:
- $b \cdot 4 \cdot a \cdot (-3) \cdot b = -12ab^2$,
- $(-x) \cdot (-5) \cdot x^2 = 5x^3$.

```callout
kind: wskazowka
title: Niewidzialna jedynka i minus jedynka
text: 'Jaki współczynnik liczbowy ma jednomian $x^2$? Ponieważ $x^2 = 1 \cdot x^2$, jego współczynnik wynosi **$1$**. A jaki współczynnik ma jednomian $-ab$? Wynosi **$-1$**, bo $-ab = (-1) \cdot ab$. Pamiętaj o tych ukrytych jedynkach przy dodawaniu i odejmowaniu!'
```

## Wyrazy podobne i ich redukcja

Kiedy dwa uporządkowane jednomiany możemy ze sobą dodać lub odjąć? Tylko wtedy, gdy są to **wyrazy podobne**!

```callout
kind: definicja
title: Wyrazy podobne
text: '**Wyrazy podobne** to jednomiany, które po uporządkowaniu mają **identyczną część literową** – dokładnie te same litery podniesione do dokładnie tych samych potęg (mogą różnić się jedynie współczynnikiem liczbowym).'
```

Sprawdź w tabeli, które pary są podobne, a które tylko udają podobne:

| Para jednomianów | Czy są podobne? | Dlaczego? |
| :--- | :---: | :--- |
| $5x$ oraz $-8x$ | **TAK** | Obie mają tę samą część literową $x$. |
| $2ab$ oraz $-7ba$ | **TAK** | Po uporządkowaniu $-7ba = -7ab$ – identyczna część literowa $ab$! |
| $-4x^2$ oraz $x^2$ | **TAK** | Obie mają część literową $x^2$ (współczynniki $-4$ i $1$). |
| $2x$ oraz $3x^2$ | **NIE!** | Inne wykładniki przy $x$ ($x^1 \neq x^2$ – jabłka i skrzynki!). |
| $4x^2 y$ oraz $4xy^2$ | **NIE!** | Kwadrat stoi przy innej literze ($x^2 y \neq xy^2$). |
| $6a$ oraz $6ab$ | **NIE!** | W pierwszym wyrazie brakuje litery $b$. |

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Redukcja – rodziny kafelków
caption: 'Trzy kształty: kwadrat $x^2$, pasek $x$, kwadracik $1$. Różowe kafelki są ujemne. W rodzinie dodatnie stoją u góry, ujemne pod nimi – para w jednej kolumnie znosi się do zera.'
height: 460
params: { przyklad: rodziny, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: rodziny, label: '5x² − 2x + 3 − 4x² + 7x − 8' }
      - { value: sad, label: '2x + 3x² + 4x − x²' }
steps:
  - title: Sześć wyrazów, trzy kształty
    text: 'Znak przed wyrazem należy do wyrazu: $-2x$ to dwa różowe paski, $-8$ to osiem różowych kwadracików.'
    state: { przyklad: rodziny, etap: 0 }
  - title: Każda rodzina osobno
    text: 'Kwadraty: $5x^2 - 4x^2$. Paski: $-2x + 7x$. Kwadraciki: $3 - 8$.'
    state: { przyklad: rodziny, etap: 2 }
  - title: Pary znikają
    text: 'Dodatni i ujemny kafelek tego samego kształtu znoszą się. Tak samo $4a - 4a = 0$.'
    state: { przyklad: rodziny, etap: 3 }
  - title: Wynik redukcji
    text: 'Zostaje jeden kwadrat, pięć pasków i pięć ujemnych kwadracików: $x^2 + 5x - 5$.'
    state: { przyklad: rodziny, etap: 4 }
  - title: Twoja kolej
    text: 'Kliknij kafelek w dowolnym etapie – podświetlą się wszystkie wyrazy podobne do niego.'
    state: { przyklad: rodziny, etap: 0 }
parts:
  - id: zapis
    name: Zapis
    text: 'Suma, rodziny w nawiasach i wynik.'
  - id: kafelki
    name: Kafelki
    text: 'Podpis pod rodziną to dodawanie samych współczynników – część literowa się nie zmienia.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

**Redukcja wyrazów podobnych** polega na tym, że dla każdej grupy wyrazów podobnych dodajemy lub odejmujemy **wyłącznie ich współczynniki liczbowe**, a część literową przepisujemy bez żadnych zmian!

```derivation
title: 'Przykład – Redukcja wyrazów podobnych krok po kroku'
intro: 'Pamiętaj, że **znak stojący przed wyrazem należy zawsze do tego wyrazu**!'
task: '5x^2 - 2x + 3 - 4x^2 + 7x - 8'
idea: 'Łączymy tylko wyrazy podobne – skrzynki ze skrzynkami ($x^2$), jabłka luzem z jabłkami luzem ($x$), same liczby z liczbami. W każdej rodzinie dodajemy współczynniki, a część literową przepisujemy bez zmian.'
steps:
  - eq: '5x^2 - 2x + 3 - 4x^2 + 7x - 8'
    op: 'Zbieramy osobno każdą rodzinę wyrazów podobnych'
    why: 'Składniki sumy wolno przestawiać, byle każdy zabrał ze sobą swój znak: $-2x$ zostaje $-2x$, a $-4x^2$ zostaje $-4x^2$.'
  - eq: '(5x^2 - 4x^2) + (-2x + 7x) + (3 - 8)'
    op: 'Dodajemy same współczynniki w każdej grupie'
    why: '$5$ skrzynek bez $4$ skrzynek to $1$ skrzynka: $5 - 4 = 1$. Tak samo $-2 + 7 = 5$ i $3 - 8 = -5$. Część literowa się nie zmienia – skrzynki zostają skrzynkami.'
  - eq: '1x^2 + 5x - 5'
    op: 'Pomijamy współczynnik $1$ przed $x^2$'
    why: 'Mnożenie przez $1$ niczego nie zmienia, więc zamiast $1x^2$ piszemy krótko $x^2$ – to „niewidzialna jedynka”.'
final: '5x^2 - 2x + 3 - 4x^2 + 7x - 8 = x^2 + 5x - 5'
```

A gdy dwa wyrazy mają przeciwne współczynniki, np. $+4a$ i $-4a$, to znoszą się do zera ($4a - 4a = 0$) i znikają z zapisu!

```callout
kind: uwaga
title: 'Najczęstszy błąd: $2x + 3x$ kontra $2x \cdot 3x$!'
text: |-
  Przy **dodawaniu** wyrazów podobnych potęga się NIE zmienia:

  $$
  2x + 3x = 5x \qquad (\text{a NIE } 5x^2!)
  $$

  Potęga rośnie dopiero przy **mnożeniu** jednomianów:

  $$
  2x \cdot 3x = 6x^2
  $$
```

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z jego uporządkowaną lub zredukowaną postacią
pairs:
  - { left: '$3x \cdot (-4x)$', right: '$-12x^2$' }
  - { left: '$3x - 4x$', right: '$-x$' }
  - { left: '$5a \cdot 2b \cdot a$', right: '$10a^2 b$' }
  - { left: '$4ab - 7ba$', right: '$-3ab$' }
  - { left: '$2x^2 + 3x - x^2 + x$', right: '$x^2 + 4x$' }
  - { left: '$(-2y) \cdot (-3y^2)$', right: '$6y^3$' }
```

```reveal
title: Zadanie 1 – porządkowanie jednomianów
prompt: 'Zapisz każdy jednomian w postaci uporządkowanej i podaj jego współczynnik liczbowy: a) $2x \cdot (-4y) \cdot x$, b) $(-3a) \cdot (-2b) \cdot a^2$, c) $5 \cdot b \cdot (-a) \cdot 2b$.'
hint: 'Najpierw pomnóż wszystkie liczby (uważaj na znaki minus!), potem połącz takie same litery w potęgi i ustaw litery alfabetycznie.'
idea: 'Jednomian to iloczyn, więc wolno przestawiać czynniki. Najpierw mnożymy wszystkie liczby (pilnując znaków), potem jednakowe litery łączymy w potęgi i ustawiamy alfabetycznie.'
parts:
  - label: 'a)'
    task: '2x \cdot (-4y) \cdot x'
    steps:
      - eq: '2x \cdot (-4y) \cdot x'
        op: 'Ustawiamy liczby na początku, a litery alfabetycznie'
        why: 'Mnożenie jest przemienne, więc możemy przestawić czynniki: osobno liczby $2$ i $-4$, osobno litery.'
      - eq: '2 \cdot (-4) \cdot x \cdot x \cdot y'
        op: 'Mnożymy $2 \cdot (-4) = -8$ oraz łączymy $x \cdot x = x^2$'
        why: 'Dodatnia razy ujemna daje ujemną. A $x \cdot x$ to dwa czynniki $x$, czyli $x^2$.'
    final: '2x \cdot (-4y) \cdot x = -8x^2 y'
  - label: 'b)'
    task: '(-3a) \cdot (-2b) \cdot a^2'
    steps:
      - eq: '(-3a) \cdot (-2b) \cdot a^2'
        op: 'Grupujemy liczby z przodu, a jednakowe litery obok siebie'
        why: 'Mnożenie jest przemienne, więc wolno przestawić czynniki tak, żeby oba $a$ stały obok siebie.'
      - eq: '(-3) \cdot (-2) \cdot a \cdot a^2 \cdot b'
        op: 'Obliczamy $(-3) \cdot (-2) = 6$ oraz $a \cdot a^2 = a^3$'
        why: 'Dwa minusy w iloczynie dają plus. A $a \cdot a^2 = a \cdot a \cdot a$ – trzy czynniki $a$, czyli $a^3$.'
    final: '(-3a) \cdot (-2b) \cdot a^2 = 6a^3 b'
  - label: 'c)'
    task: '5 \cdot b \cdot (-a) \cdot 2b'
    steps:
      - eq: '5 \cdot b \cdot (-a) \cdot 2b'
        op: 'Zbieramy wszystkie czynniki liczbowe ($5$, $-1$ i $2$) na początku'
        why: 'Przed literą $a$ stoi niewidzialny czynnik $-1$: $-a = (-1) \cdot a$. To on zmienia znak całego iloczynu.'
      - eq: '5 \cdot (-1) \cdot 2 \cdot a \cdot b \cdot b'
        op: 'Mnożymy liczby ($-10$) i zapisujemy $b \cdot b = b^2$'
        why: 'Jeden minus w iloczynie daje wynik ujemny: $5 \cdot (-1) \cdot 2 = -10$. Litery stoją alfabetycznie: $a$, potem $b^2$.'
    final: '5 \cdot b \cdot (-a) \cdot 2b = -10ab^2'
result: 'Współczynniki liczbowe: a) **$-8$** (w $-8x^2 y$), b) **$6$** (w $6a^3 b$), c) **$-10$** (w $-10ab^2$).'
```

```reveal
title: Zadanie 2 – redukcja wyrazów podobnych
prompt: 'Zredukuj wyrazy podobne w każdej sumie algebraicznej: a) $7x - 3y - 2x + 8y$, b) $4a^2 - 5a + 2 - a^2 + 5a - 9$, c) $3xy + 2x^2 - 5yx + x^2$.'
hint: 'W b) zwróć uwagę na wyrazy $-5a$ i $+5a$. W c) pamiętaj, że $yx$ po uporządkowaniu to $xy$!'
idea: 'Łączymy tylko wyrazy o identycznej części literowej. Każdy wyraz zabiera ze sobą znak, który stoi przed nim, a w każdej rodzinie dodajemy same współczynniki.'
parts:
  - label: 'a)'
    task: '7x - 3y - 2x + 8y'
    steps:
      - eq: '7x - 3y - 2x + 8y'
        op: 'Grupujemy wyrazy z $x$ oraz wyrazy z $y$'
        why: 'Składniki sumy wolno przestawiać, byle każdy zabrał swój znak: $-3y$ i $-2x$ przenosimy razem z minusami.'
      - eq: '(7x - 2x) + (-3y + 8y)'
        op: 'Redukujemy współczynniki ($7 - 2 = 5$ oraz $-3 + 8 = 5$)'
        why: 'Siedem iksów bez dwóch iksów to pięć iksów – część literową przepisujemy bez zmian.'
    final: '7x - 3y - 2x + 8y = 5x + 5y'
  - label: 'b)'
    task: '4a^2 - 5a + 2 - a^2 + 5a - 9'
    steps:
      - eq: '4a^2 - 5a + 2 - a^2 + 5a - 9'
        op: 'Dzielimy sumę na trzy rodziny: $a^2$, $a$ oraz liczby'
        why: 'Każdy wyraz zabiera znak stojący przed nim – na przykład $-a^2$ to $-1 \cdot a^2$.'
      - eq: '(4a^2 - a^2) + (-5a + 5a) + (2 - 9)'
        op: 'Dodajemy współczynniki w każdej rodzinie'
        why: '$4 - 1 = 3$ (niewidzialna jedynka przy $a^2$). Wyrazy $-5a$ i $+5a$ są przeciwne, więc znoszą się do zera. $2 - 9 = -7$.'
    final: '4a^2 - 5a + 2 - a^2 + 5a - 9 = 3a^2 - 7'
  - label: 'c)'
    task: '3xy + 2x^2 - 5yx + x^2'
    steps:
      - eq: '3xy + 2x^2 - 5yx + x^2'
        op: 'Porządkujemy jednomian $-5yx$ do postaci $-5xy$'
        why: 'Mnożenie jest przemienne, więc $yx = xy$. Po uporządkowaniu od razu widać, że $3xy$ i $-5xy$ są wyrazami podobnymi.'
      - eq: '3xy + 2x^2 - 5xy + x^2'
        op: 'Grupujemy rodzinę $x^2$ oraz rodzinę $xy$'
        why: 'Najpierw zapisujemy wyższą potęgę $x^2$, potem wyrazy z $xy$ – każdy wyraz ze swoim znakiem.'
      - eq: '(2x^2 + x^2) + (3xy - 5xy)'
        op: 'Redukujemy współczynniki ($2 + 1 = 3$ oraz $3 - 5 = -2$)'
        why: 'Przy $x^2$ stoi niewidzialna jedynka: $x^2 = 1x^2$.'
    final: '3xy + 2x^2 - 5yx + x^2 = 3x^2 - 2xy'
```

## Sprawdź się

```quiz
title: Sprawdź porządkowanie jednomianów i redukcję wyrazów podobnych
questions:
  - question: 'Która z poniższych par składa się z WYRAZÓW PODOBNYCH?'
    options:
      - text: '$-3a^2 b$ oraz $7ba^2$'
        correct: true
      - text: '$5x$ oraz $5x^2$'
        feedback: 'Te jednomiany mają różne potęgi zmiennej $x$ ($x^1$ i $x^2$), więc nie są podobne!'
      - text: '$4ab^2$ oraz $4a^2 b$'
        feedback: 'W pierwszym kwadrat stoi przy $b$, a w drugim przy $a$ – części literowe są różne!'
      - text: '$6xy$ oraz $6x$'
        feedback: 'W drugim wyrazie brakuje zmiennej $y$, więc nie można ich zredukować.'
  - question: 'Jak wygląda jednomian $(-2x) \cdot 3y \cdot (-x^2)$ po uporządkowaniu?'
    options:
      - text: '$6x^3 y$'
        correct: true
      - text: '$-6x^3 y$'
        feedback: 'Sprawdź znaki czynników liczbowych: $(-2) \cdot 3 \cdot (-1) = +6$, bo dwa minusy dają plus!'
      - text: '$6x^2 y$'
        feedback: 'Sprawdź potęgę zmiennej $x$: jedno $x$ razy $x^2$ to razem trzy czynniki $x$, czyli $x^3$!'
      - text: '$5x^3 y$'
        feedback: 'Czynniki liczbowe mnożymy ($2 \cdot 3 = 6$), a nie dodajemy!'
    explanation: |
      Grupujemy osobno czynniki liczbowe i literowe:

      $$
      (-2) \cdot 3 \cdot (-1) \cdot x \cdot x^2 \cdot y
      $$

      Dwa minusy dają plus ($+6$), a $x \cdot x^2 = x^3$:

      $$
      6x^3 y
      $$
  - question: 'Jaki jest wynik redukcji sumy algebraicznej $4x + 2x^2 - 7x + x^2$?'
    options:
      - text: '$3x^2 - 3x$'
        correct: true
      - text: '$0$'
        feedback: 'Nie mieszaj $x^2$ z $x$! Z wyrazów z $x^2$ dostajemy $2x^2 + 1x^2 = 3x^2$, a z wyrazów z $x$ dostajemy $4x - 7x = -3x$.'
      - text: '$2x^2 - 3x$'
        feedback: 'Pamiętaj o niewidzialnej jedynce przed ostatnim $x^2$: $2x^2 + 1x^2 = 3x^2$!'
      - text: '$3x^4 - 3x^2$'
        feedback: 'Przy dodawaniu i odejmowaniu wyrazów podobnych potęgi się NIE zmieniają!'
    explanation: |
      Zbieramy osobno wyrazy z $x^2$ i osobno wyrazy z $x$:

      $$
      (2x^2 + x^2) + (4x - 7x)
      $$

      Dodajemy współczynniki w obu rodzinach:

      $$
      3x^2 - 3x
      $$
  - question: 'Ile wynosi wynik działania $5a - 2b - 5a + 6b$?'
    options:
      - text: '$4b$'
        correct: true
      - text: '$a + 4b$'
        feedback: 'Wyrazy $5a$ i $-5a$ są przeciwne: $5a - 5a = 0$, więc zmienna $a$ całkowicie znika!'
      - text: '$10a + 4b$'
        feedback: 'Zwróć uwagę na minus przed drugim $5a$: mamy $5a - 5a = 0$.'
      - text: '$-8b$'
        feedback: 'Sprawdź wyrazy z $b$: $-2b + 6b = +4b$ (a nie $-8b$).'
    explanation: |
      Grupujemy wyrazy podobne rodzinami:

      $$
      (5a - 5a) + (-2b + 6b)
      $$

      Wyrazy z $a$ znoszą się do zera, a z rodziny $b$ zostaje:

      $$
      4b
      $$
  - question: 'Czym różnią się wyniki wyrażeń $3x + 3x$ oraz $3x \cdot 3x$?'
    options:
      - text: '$3x + 3x = 6x$, natomiast $3x \cdot 3x = 9x^2$'
        correct: true
      - text: '$3x + 3x = 6x^2$, natomiast $3x \cdot 3x = 9x^2$'
        feedback: 'Przy dodawaniu ($3x + 3x$) wykładnik nie rośnie – zostaje samo $6x$!'
      - text: '$3x + 3x = 6x$, natomiast $3x \cdot 3x = 9x$'
        feedback: 'Przy mnożeniu ($3x \cdot 3x$) mnożymy także litery: $x \cdot x = x^2$, więc wychodzi $9x^2$!'
      - text: 'Oba wyrażenia są równe $6x^2$'
        feedback: 'Dodawanie i mnożenie jednomianów działają zupełnie inaczej: $3x + 3x = 6x$, a $3x \cdot 3x = 9x^2$.'
```

## Podsumowanie

- **Jednomian** to pojedyncza liczba, litera lub iloczyn liczb i liter. Porządkujemy go tak, by z przodu stał jeden **współczynnik liczbowy**, a dalej litery alfabetycznie z potęgami (np. $-6x^2 y$).
- **Wyrazy podobne** mają dokładnie tę samą część literową (te same litery w tych samych potęgach). Dlatego $2x$ i $3x^2$ **nie są podobne** i nie wolno ich łączyć w jeden wyraz!
- Przy **redukcji wyrazów podobnych** dodajemy lub odejmujemy wyłącznie współczynniki liczbowe, pamiętając o znakach przed wyrazami i o niewidzialnych jedynkach ($x = 1x$, $-x = -1x$).
- Zawsze odróżniamy dodawanie ($2x + 3x = 5x$) od mnożenia ($2x \cdot 3x = 6x^2$).
