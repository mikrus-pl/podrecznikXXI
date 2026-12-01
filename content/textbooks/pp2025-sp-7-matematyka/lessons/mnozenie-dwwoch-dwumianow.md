---
title: "Mnożenie dwóch dwumianów: pole prostokąta w czterech kawałkach"
requirements: ["kl7-8.IV.4"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz geometryczny sens mnożenia $(a + b)(c + d)$ jako pola prostokąta podzielonego na cztery części,'
  - 'pomnożysz przez siebie dwa dowolne dwumiany o współczynnikach całkowitych, uważając na znaki ujemne,'
  - 'uprościsz otrzymany wynik przez redukcję wyrazów podobnych,'
  - 'unikniesz klasycznej pułapki z podnoszeniem dwumianu do kwadratu oraz z minusem przed iloczynem dwóch nawiasów.'
keywords: [dwumian, mnożenie dwumianów, pole prostokąta, redukcja wyrazów podobnych, nawias ochronny, kwadrat dwumianu]
---

## Ogródek podzielony na cztery grządki

Wyobraź sobie prostokątny ogródek. Jego długość podzielono na dwa odcinki: $a$ (trawnik i warzywa) oraz $b$ (kwiaty i zioła) – cała długość to $(a + b)$. Szerokość również podzielono na dwa pasy: $c$ oraz $d$ – cała szerokość to $(c + d)$.

Pole całego ogródka wynosi iloczyn jego boków: **$(a + b)(c + d)$**. Ale dwie prostopadłe ścieżki podzieliły ogródek na **cztery mniejsze prostokąty**! Spójrz na ich pola w tabelce $2 \times 2$:

| $\times$ | $c$ | $d$ |
| :---: | :---: | :---: |
| **$a$** | $a \cdot c = \mathbf{ac}$ | $a \cdot d = \mathbf{ad}$ |
| **$b$** | $b \cdot c = \mathbf{bc}$ | $b \cdot d = \mathbf{bd}$ |

Gdy zsumujemy wszystkie cztery grządki, dostajemy dokładny wzór na mnożenie dwóch dwumianów:
$$
(a + b)(c + d) = ac + ad + bc + bd
$$

```scene
model: matematyka/prostokat-mnozenia
title: 13 · 12 w czterech kawałkach
caption: 'Każda kratka to $1$. Suwak „Etap” tnie oba boki i liczy kolejne kawałki, a obok rośnie słupek – te same kolory to te same liczby.'
height: 460
params: { tryb: pokoje, dzialanie: '13*12' }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
  - { id: pulapka, label: Pokaż częsty błąd, type: toggle }
steps:
  - title: Cały prostokąt
    text: 'Prostokąt $13 \times 12$ kratek. Ile ich jest?'
    state: { etap: 0, pulapka: false }
  - title: Dwie ścieżki
    text: 'Tniemy oba boki: $13 = 10 + 3$ oraz $12 = 10 + 2$ – jak ścieżki w ogródku. Powstają **cztery** prostokąty.'
    state: { etap: 1, pulapka: false }
  - title: Cztery pola
    text: 'Pola kawałków: $100 + 30 + 20 + 6 = 156$. Słupek liczy to samo paskami: $26 + 130 = 156$.'
    state: { etap: 4, pulapka: false }
  - title: Gdzie zniknęły kratki?
    text: '„Pierwsze razy pierwsze, drugie razy drugie” daje tylko $100 + 6 = 106$. Dwa kawałki – $30$ i $20$ – zostały pominięte!'
    state: { etap: 4, pulapka: true }
parts:
  - id: pokoj
    name: Kawałki
    text: 'Każda część pierwszego boku razy każda część drugiego – przy dwóch dwumianach są **cztery** kawałki.'
  - id: ciecie
    name: Linie cięcia
    text: 'Dzielą boki: $13 = 10 + 3$, $12 = 10 + 2$.'
  - id: slupek
    name: Słupek
    text: 'To samo mnożenie pisemnie: dolny pasek to $13 \cdot 2$, górny to $13 \cdot 10$.'
  - id: iloczyn
    name: Rachunek
    text: 'Co liczymy w tym etapie.'
```

Sprawdźmy ten wzór na zwykłych liczbach:

```derivation
title: 'Sprawdzenie na liczbach – cztery kawałki'
task: '13 \cdot 12'
idea: 'Rozbijamy oba czynniki na dziesiątki i jedności – jak boki ogródka na dwa odcinki. Każdy kawałek pierwszego nawiasu mnożymy przez każdy kawałek drugiego: powstają cztery prostokąty, których pola dodajemy.'
steps:
  - eq: '13 \cdot 12 = (10 + 3)(10 + 2)'
    op: 'Mnożymy każdy składnik pierwszego nawiasu przez każdy składnik drugiego'
    why: 'Prostokąt o bokach $13$ i $12$ dzielimy dwiema ścieżkami na cztery mniejsze: boki $10$ i $3$ spotykają się z bokami $10$ i $2$. Pole całości to suma pól czterech kawałków.'
  - eq: '10 \cdot 10 + 10 \cdot 2 + 3 \cdot 10 + 3 \cdot 2'
    op: 'Obliczamy pola czterech prostokątów i sumujemy'
  - eq: '100 + 20 + 30 + 6 = 156'
final: '13 \cdot 12 = 156'
```

Zauważ, co by się stało, gdyby ktoś pomnożył tylko „pierwsze przez pierwsze i drugie przez drugie”: $10 \cdot 10 + 3 \cdot 2 = 106$! Brakowałoby dwóch ogromnych kawałków ($20$ i $30$). Dlatego przy mnożeniu dwóch dwumianów **zawsze powstają cztery iloczyny** – każdy wyraz z pierwszego nawiasu musi się spotkać z każdym wyrazem z drugiego nawiasu!

```callout
kind: definicja
title: Reguła mnożenia dwóch dwumianów
text: |-
  Aby pomnożyć dwa dwumiany przez siebie, mnożymy **każdy** wyraz pierwszego nawiasu przez **każdy** wyraz drugiego nawiasu (powstają $4$ iloczyny), a następnie redukujemy wyrazy podobne:

  $$
  (a + b)(c + d) = ac + ad + bc + bd
  $$
```

## Pełna uwaga na znaki ujemne!

Gdy w nawiasach pojawiają się minusy, zasada się nie zmienia – traktujemy znak minus jako nierozerwalną część stojącego za nim wyrazu! Prześledź spokojnie cztery kluczowe przypadki.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Dwa dwumiany – cztery pola z kafelków
caption: 'Boki prostokąta to dwumiany. Pasek razy pasek daje $x^2$, pasek razy kwadracik – pasek $x$, kwadracik razy kwadracik – $1$. Niebieski kafelek jest dodatni, różowy – ujemny; kolor pola to znak iloczynu. Kliknij pole, żeby zobaczyć jego rachunek.'
height: 460
params: { przyklad: dwumiany-plusy, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: dwumiany-plusy, label: '(x + 3)(x + 5)' }
      - { value: dwumiany-jeden-minus, label: '(2x − 3)(x + 4)' }
      - { value: dwumiany-dwa-minusy, label: '(x − 5)(x − 2)' }
      - { value: dwumiany-przeciwne, label: '(x − 4)(x + 4)' }
      - { value: kwadrat-dwumianu, label: '(x + 3)²' }
steps:
  - title: Boki prostokąta
    text: 'Lewy bok $x + 3$: pasek i trzy kwadraciki. Górny bok $x + 5$: pasek i pięć kwadracików.'
    state: { przyklad: dwumiany-plusy, etap: 0 }
  - title: Każdy z każdym
    text: 'Każdy kawałek lewego boku razy każdy kawałek górnego – **cztery** pola: $x^2$, $5x$, $3x$ i $15$.'
    state: { przyklad: dwumiany-plusy, etap: 1 }
  - title: Redukcja
    text: 'Pola $5x$ i $3x$ to te same paski, tylko obrócone – łączymy je: $x^2 + 8x + 15$.'
    state: { przyklad: dwumiany-plusy, etap: 3 }
  - title: Jeden minus
    text: '$(2x - 3)(x + 4)$: ujemny kawałek boku daje ujemne pola. Cztery iloczyny: $2x^2 + 8x - 3x - 12$.'
    state: { przyklad: dwumiany-jeden-minus, etap: 2 }
  - title: Dwa minusy
    text: 'W $(x - 5)(x - 2)$ pole $(-5) \cdot (-2)$ jest **dodatnie**: $+10$. Minus razy minus daje plus.'
    state: { przyklad: dwumiany-dwa-minusy, etap: 2 }
  - title: Paski się znoszą
    text: 'W $(x - 4)(x + 4)$ pola $+4x$ i $-4x$ znoszą się do zera. Zostaje $x^2 - 16$.'
    state: { przyklad: dwumiany-przeciwne, etap: 3 }
  - title: Kwadrat dwumianu
    text: '$(x + 3)^2$ to kwadrat o boku $x + 3$. Są w nim **dwa** pola $3x$, więc $(x + 3)^2 = x^2 + 6x + 9$, a nie $x^2 + 9$.'
    state: { przyklad: kwadrat-dwumianu, etap: 3 }
parts:
  - id: boki
    name: Boki – dwumiany
    text: 'Kawałki boków leżą na krawędziach prostokąta. Różowy kawałek to wyraz ujemny.'
  - id: pola
    name: Cztery pola
    text: 'Każde pole to iloczyn jednego kawałka z lewej i jednego z góry. Kliknij pole – zobaczysz rachunek.'
  - id: zapis
    name: Zapis
    text: 'Iloczyn, cztery iloczyny i wynik po redukcji.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

```derivation
title: 'Przykład 1 – Same plusy'
task: '(x + 3)(x + 5)'
idea: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – to cztery grządki ogródka o bokach $x + 3$ i $x + 5$. Potem porządkujemy jednomiany i redukujemy wyrazy podobne.'
steps:
  - eq: '(x + 3)(x + 5)'
    op: 'Mnożymy każdy wyraz z pierwszego nawiasu przez każdy wyraz z drugiego'
    why: 'To dwa razy prawo rozdzielności: $(x + 3)(x + 5) = x(x + 5) + 3(x + 5)$. Wypisujemy jawnie wszystkie cztery iloczyny, żeby żaden nie zniknął.'
  - eq: 'x \cdot x + x \cdot 5 + 3 \cdot x + 3 \cdot 5'
    op: 'Porządkujemy otrzymane jednomiany'
    why: '$x \cdot x = x^2$, a w pozostałych iloczynach liczbę piszemy przed literą: $x \cdot 5 = 5x$, $3 \cdot x = 3x$.'
  - eq: 'x^2 + 5x + 3x + 15'
    op: 'Redukujemy środkowe wyrazy podobne ($5x + 3x = 8x$)'
    why: 'Oba środkowe wyrazy mają tę samą część literową $x$, więc dodajemy same współczynniki.'
final: '(x + 3)(x + 5) = x^2 + 8x + 15'
```

```derivation
title: 'Przykład 2 – Jeden minus'
task: '(2x - 3)(x + 4)'
idea: 'Minus traktujemy jako nierozerwalną część wyrazu: w pierwszym nawiasie są wyrazy $2x$ i $-3$. Każdy z nich mnożymy przez każdy wyraz drugiego nawiasu.'
steps:
  - eq: '(2x - 3)(x + 4)'
    op: 'Mnożymy $2x$ oraz $(-3)$ przez każdy wyraz drugiego nawiasu'
    why: '$2x - 3$ to suma $2x + (-3)$ – minus należy do trójki. Dlatego mnożymy przez $-3$, a nie przez $3$.'
  - eq: '2x \cdot x + 2x \cdot 4 + (-3) \cdot x + (-3) \cdot 4'
    op: 'Obliczamy każdy z czterech iloczynów'
    why: 'Liczba ujemna razy dodatnia daje ujemną: $(-3) \cdot x = -3x$ oraz $(-3) \cdot 4 = -12$.'
  - eq: '2x^2 + 8x - 3x - 12'
    op: 'Redukujemy wyrazy z $x$ ($8x - 3x = 5x$)'
final: '(2x - 3)(x + 4) = 2x^2 + 5x - 12'
```

```derivation
title: 'Przykład 3 – Dwa minusy'
task: '(x - 5)(x - 2)'
idea: 'W nawiasach są wyrazy $x$ i $-5$ oraz $x$ i $-2$. Wypisujemy wszystkie cztery iloczyny razem z minusami – w ostatnim spotkają się dwa minusy.'
steps:
  - eq: '(x - 5)(x - 2)'
    op: 'Wypisujemy wszystkie cztery iloczyny z zachowaniem minusów'
    why: 'Każdy minus należy do wyrazu, który stoi za nim: $x - 5 = x + (-5)$, a $x - 2 = x + (-2)$.'
  - eq: 'x \cdot x + x \cdot (-2) + (-5) \cdot x + (-5) \cdot (-2)'
    op: 'Porządkujemy jednomiany – pamiętamy, że dwa minusy dają PLUS!'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni: $(-5) \cdot (-2) = +10$. Pozostałe iloczyny mają po jednym minusie, więc są ujemne.'
  - eq: 'x^2 - 2x - 5x + 10'
    op: 'Redukujemy wyrazy z $x$ ($-2x - 5x = -7x$)'
    why: 'Oba wyrazy z $x$ są ujemne – jak dwa długi, $2$ i $5$, które razem dają dług $7$.'
final: '(x - 5)(x - 2) = x^2 - 7x + 10'
```

```derivation
title: 'Przykład 4 – Miła niespodzianka'
task: '(x - 4)(x + 4)'
idea: 'Mnożymy każdy wyraz przez każdy, jak zawsze. Tym razem dwa środkowe iloczyny wyjdą z przeciwnymi znakami.'
steps:
  - eq: '(x - 4)(x + 4)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
    why: 'Minus należy do czwórki w pierwszym nawiasie, więc mnożymy przez $-4$.'
  - eq: 'x \cdot x + x \cdot 4 + (-4) \cdot x + (-4) \cdot 4'
    op: 'Porządkujemy jednomiany'
  - eq: 'x^2 + 4x - 4x - 16'
    op: 'Redukujemy wyrazy przeciwne ($+4x - 4x = 0$)'
    why: 'Liczba i liczba do niej przeciwna dają razem zero – środkowe wyrazy znoszą się całkowicie!'
final: '(x - 4)(x + 4) = x^2 - 16'
```

## Dwie wielkie pułapki, na które warto uważać

### Pułapka 1: Kwadrat dwumianu, czyli (x + 3)²

Jak obliczyć $(x + 3)^2$? Pamiętaj, co oznacza kwadrat dowolnego wyrażenia – pomnożenie go przez **samo siebie**:

```derivation
title: 'Kwadrat dwumianu krok po kroku'
task: '(x + 3)^2'
idea: 'Kwadrat to mnożenie przez samo siebie: $(x + 3)^2 = (x + 3)(x + 3)$. Dalej mnożymy każdy wyraz przez każdy – jak dla dowolnych dwóch dwumianów.'
steps:
  - eq: '(x + 3)^2 = (x + 3)(x + 3)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
    why: 'Rozpisanie na dwa nawiasy chroni przed zgubieniem środkowych wyrazów. Do kwadratu podnosimy sumę, a nie iloczyn – więc kwadrat nie działa na każdy składnik osobno.'
  - eq: 'x \cdot x + x \cdot 3 + 3 \cdot x + 3 \cdot 3'
    op: 'Porządkujemy jednomiany'
  - eq: 'x^2 + 3x + 3x + 9'
    op: 'Redukujemy środkowe wyrazy podobne ($3x + 3x = 6x$)'
    why: 'Kwadrat o boku $x + 3$ dzieli się na kwadrat $x^2$, kwadracik $9$ i dwa jednakowe prostokąty po $3x$ – razem $6x$.'
final: '(x + 3)^2 = x^2 + 6x + 9'
```

```callout
kind: uwaga
title: '$(x + 3)^2$ to NIE jest $x^2 + 9$!'
text: 'Łatwo to sprawdzić kontrprzykładem dla $x = 2$: lewa strona to $(2 + 3)^2$, czyli $5^2 = 25$, natomiast $2^2 + 9 = 13$! Zawsze rozpisuj kwadrat dwumianu na iloczyn dwóch jednakowych nawiasów $(x + 3)(x + 3)$, żeby nie zgubić środkowych prostokątów ($3x + 3x = 6x$)!'
```

### Pułapka 2: Minus przed iloczynem dwóch nawiasów

Spójrz na wyrażenie:
$$
10 - (x - 2)(x + 3)
$$
Gdzie tu czyha błąd? Gdy ktoś od razu opuszcza nawiasy i zapomina, że minus z przodu dotyczy **całego wyniku mnożenia**!

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Nawias ochronny
caption: 'Najpierw iloczyn dwumianów (prostokąt), potem minus przed całym wynikiem – odwraca kolor każdego kafelka. Niebieski kafelek jest dodatni, różowy – ujemny.'
height: 460
params: { przyklad: ochronny-iloczyn, etap: 0 }
controls:
  - id: przyklad
    label: Etap rachunku
    type: choice
    options:
      - { value: ochronny-iloczyn, label: '(x − 2)(x + 3)' }
      - { value: ochronny, label: '10 − (x² + x − 6)' }
steps:
  - title: Najpierw sam iloczyn
    text: 'Liczymy $(x - 2)(x + 3)$. Minus sprzed iloczynu na razie czeka.'
    state: { przyklad: ochronny-iloczyn, etap: 0 }
  - title: Wynik w nawiasie
    text: 'Cztery pola i redukcja: $x^2 + 3x - 2x - 6 = x^2 + x - 6$. Ten wynik trzymamy w nawiasie ochronnym.'
    state: { przyklad: ochronny-iloczyn, etap: 3 }
  - title: Minus przed całym nawiasem
    text: 'Teraz $10 - (x^2 + x - 6)$: minus dotyczy **całego** wyniku mnożenia.'
    state: { przyklad: ochronny, etap: 0 }
  - title: Odwracamy kolory
    text: 'Każdy kafelek w nawiasie zmienia kolor: $10 - x^2 - x + 6$.'
    state: { przyklad: ochronny, etap: 1 }
  - title: Wynik
    text: 'Kwadraciki $10 + 6 = 16$. Razem: $-x^2 - x + 16$.'
    state: { przyklad: ochronny, etap: 4 }
parts:
  - id: zapis
    name: Zapis
    text: 'Bieżący etap rachunku.'
  - id: pola
    name: Prostokąt
    text: 'Iloczyn dwumianów jako pole z kafelków.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

Niezawodny ratunek to **nawias ochronny**: najpierw wymnażamy oba dwumiany, trzymając wynik w jednym dużym nawiasie, a dopiero w kolejnym kroku zmieniamy znaki!

```derivation
title: 'Nawias ochronny przy minusie przed iloczynem'
task: '10 - (x - 2)(x + 3)'
idea: 'Minus stoi przed całym iloczynem, więc odejmuje cały wynik mnożenia. Najpierw wymnażamy dwumiany w dużym nawiasie ochronnym, a dopiero potem opuszczamy ten nawias, zmieniając znaki.'
steps:
  - eq: '10 - (x - 2)(x + 3)'
    op: 'Wymnażamy oba dwumiany wewnątrz jednego dużego nawiasu ochronnego'
    why: 'Mnożenie wykonujemy przed odejmowaniem, a minus czeka na zewnątrz. Cztery iloczyny: $x \cdot x = x^2$, $x \cdot 3 = 3x$, $(-2) \cdot x = -2x$, $(-2) \cdot 3 = -6$.'
  - eq: '10 - (x^2 + 3x - 2x - 6)'
    op: 'Redukujemy wyrazy podobne w środku nawiasu ($3x - 2x = x$)'
    why: 'W prostszym wyrażeniu łatwiej potem zmienić znaki.'
  - eq: '10 - (x^2 + x - 6)'
    op: 'Opuszczamy nawias z minusem, zmieniając wszystkie trzy znaki w środku'
    why: 'Odejmujemy całą sumę, więc każdy jej wyraz: $+x^2 \to -x^2$, $+x \to -x$, a odjęcie $-6$ to dodanie $6$.'
  - eq: '10 - x^2 - x + 6'
    op: 'Dodajemy wyrazy wolne ($10 + 6 = 16$)'
    why: 'Wynik porządkujemy od najwyższej potęgi $x$.'
    note: 'Sprawdzenie dla $x = 4$: na początku mamy $10 - 2 \cdot 7$, czyli $10 - 14 = -4$; na końcu $-16 - 4 + 16 = -4$. Zgadza się idealnie!'
final: '10 - (x - 2)(x + 3) = -x^2 - x + 16'
```

```callout
kind: wskazowka
title: 'Metoda tabelki $2 \times 2$ działa też dla minusów!'
text: 'Jeśli gubią się znaki w długich rachunkach, narysuj na marginesie małą tabelkę $2 \times 2$ (np. wiersze $2x$ i $-3$, kolumny $x$ i $+4$). Wypełnienie czterech okienek gwarantuje, że nie zgubisz ani jednego z czterech iloczynów!'
```

## Ćwiczenia praktyczne

```match
title: Połącz iloczyn dwumianów z jego zredukowanym wynikiem
pairs:
  - { left: '$(x + 2)(x + 6)$', right: '$x^2 + 8x + 12$' }
  - { left: '$(x - 2)(x - 6)$', right: '$x^2 - 8x + 12$' }
  - { left: '$(x + 2)(x - 6)$', right: '$x^2 - 4x - 12$' }
  - { left: '$(x - 6)(x + 6)$', right: '$x^2 - 36$' }
  - { left: '$(x + 6)^2$', right: '$x^2 + 12x + 36$' }
```

```reveal
title: Zadanie 1 – wymnóż dwumiany i uporządkuj wynik
prompt: 'Wykonaj mnożenie i zredukuj wyrazy podobne: a) $(3x + 2)(x - 4)$, b) $(2a - 1)(3a - 5)$, c) $(x - 3)(y + 4)$.'
hint: 'W każdym podpunkcie wypisz najpierw dokładnie $4$ iloczyny, a dopiero potem połącz wyrazy podobne (w c) sprawdź, czy któreś wyrazy w ogóle są podobne!).'
idea: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – zawsze powstają $4$ iloczyny. Minus traktujemy jako część wyrazu, a na końcu redukujemy wyrazy podobne, jeśli są.'
parts:
  - label: 'a)'
    task: '(3x + 2)(x - 4)'
    steps:
      - eq: '(3x + 2)(x - 4)'
        op: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
        why: 'Cztery iloczyny: $3x \cdot x = 3x^2$, $3x \cdot (-4) = -12x$, $2 \cdot x = 2x$ i $2 \cdot (-4) = -8$. Minus należy do czwórki.'
      - eq: '3x^2 - 12x + 2x - 8'
        op: 'Redukujemy wyrazy z $x$ ($-12x + 2x = -10x$)'
        why: 'Wyrazy $3x^2$ i $-8$ nie mają wyrazów podobnych, więc zostają bez zmian.'
    final: '(3x + 2)(x - 4) = 3x^2 - 10x - 8'
  - label: 'b)'
    task: '(2a - 1)(3a - 5)'
    steps:
      - eq: '(2a - 1)(3a - 5)'
        op: 'Mnożymy każdy przez każdy – uwaga na dwa minusy w $(-1) \cdot (-5) = +5$'
        why: '$2a \cdot 3a = 6a^2$, $2a \cdot (-5) = -10a$, $(-1) \cdot 3a = -3a$, a dwa minusy w iloczynie dają liczbę dodatnią.'
      - eq: '6a^2 - 10a - 3a + 5'
        op: 'Redukujemy wyrazy z $a$ ($-10a - 3a = -13a$)'
        why: 'Oba wyrazy są ujemne – dwa długi, $10$ i $3$, dają razem dług $13$.'
    final: '(2a - 1)(3a - 5) = 6a^2 - 13a + 5'
  - label: 'c)'
    task: '(x - 3)(y + 4)'
    steps:
      - eq: '(x - 3)(y + 4)'
        op: 'Mnożymy każdy wyraz z pierwszego nawiasu przez każdy z drugiego'
        why: '$x \cdot y = xy$, $x \cdot 4 = 4x$, $(-3) \cdot y = -3y$ i $(-3) \cdot 4 = -12$ – cztery różne części literowe.'
    final: '(x - 3)(y + 4) = xy + 4x - 3y - 12'
result: 'W podpunkcie c) żadne wyrazy nie są podobne ($xy$, $x$, $y$ i sama liczba), więc wszystkie cztery iloczyny zostają bez zmian!'
```

```reveal
title: Zadanie 2 – kwadrat dwumianu i nawias ochronny
prompt: 'Uprość wyrażenia: a) $(x - 5)^2$, b) $2x^2 - (x - 3)(2x + 1)$.'
hint: 'W a) zapisz $(x - 5)(x - 5)$. W b) wymnóż nawiasy wewnątrz jednego dużego nawiasu ochronnego przed opuszczeniem minusa!'
parts:
  - label: 'a)'
    task: '(x - 5)^2'
    idea: 'Kwadrat to mnożenie przez samo siebie: $(x - 5)^2 = (x - 5)(x - 5)$. Potem mnożymy każdy wyraz przez każdy.'
    steps:
      - eq: '(x - 5)^2 = (x - 5)(x - 5)'
        op: 'Wypisujemy cztery iloczyny (pamiętamy, że $(-5) \cdot (-5) = +25$)'
        why: '$x \cdot x = x^2$, dwa razy $x \cdot (-5) = -5x$, a w $(-5) \cdot (-5)$ dwa minusy dają plus.'
      - eq: 'x^2 - 5x - 5x + 25'
        op: 'Redukujemy środkowe wyrazy podobne ($-5x - 5x = -10x$)'
    final: '(x - 5)^2 = x^2 - 10x + 25'
  - label: 'b)'
    task: '2x^2 - (x - 3)(2x + 1)'
    idea: 'Minus stoi przed całym iloczynem, więc najpierw wymnażamy dwumiany w nawiasie ochronnym, a dopiero potem opuszczamy nawias, zmieniając znaki.'
    steps:
      - eq: '2x^2 - (x - 3)(2x + 1)'
        op: 'Wymnażamy oba dwumiany wewnątrz nawiasu ochronnego'
        why: 'Minus odejmuje cały wynik mnożenia, więc ten wynik musi najpierw zostać w nawiasie. Iloczyny: $x \cdot 2x = 2x^2$, $x \cdot 1 = x$, $(-3) \cdot 2x = -6x$, $(-3) \cdot 1 = -3$.'
      - eq: '2x^2 - (2x^2 + x - 6x - 3)'
        op: 'Redukujemy wyrazy w środku nawiasu ($x - 6x = -5x$)'
      - eq: '2x^2 - (2x^2 - 5x - 3)'
        op: 'Opuszczamy nawias z minusem, zmieniając wszystkie trzy znaki'
        why: 'Odejmujemy całą sumę: $-2x^2$, a odjęcie $-5x$ i $-3$ to dodanie $5x$ i $3$.'
      - eq: '2x^2 - 2x^2 + 5x + 3'
        op: 'Redukujemy wyrazy z $x^2$ ($2x^2 - 2x^2 = 0$)'
        why: 'Kwadraty wzajemnie się znoszą!'
    final: '2x^2 - (x - 3)(2x + 1) = 5x + 3'
```

## Sprawdź się

```quiz
title: Sprawdź mnożenie dwóch dwumianów
questions:
  - question: 'Jaką postać po wymnożeniu i redukcji ma wyrażenie $(x - 4)(x - 3)$?'
    options:
      - text: '$x^2 - 7x + 12$'
        correct: true
      - text: '$x^2 - 7x - 12$'
        feedback: 'Uważaj na ostatni iloczyn: $(-4) \cdot (-3) = +12$ (dwa minusy dają plus)!'
      - text: '$x^2 + 12$'
        feedback: 'Zgubiono dwa środkowe iloczyny: $-3x$ oraz $-4x$, które razem dają $-7x$!'
      - text: '$x^2 - x + 12$'
        feedback: 'Sprawdź wyrazy z $x$: $-3x - 4x = -7x$, a nie $-x$.'
    explanation: |
      Wypisujemy wszystkie cztery iloczyny (pamiętając, że $(-4) \cdot (-3) = +12$):

      $$
      (x - 4)(x - 3) = x^2 - 3x - 4x + 12
      $$

      Redukujemy wyrazy z $x$:

      $$
      x^2 - 7x + 12
      $$
  - question: 'Ile wynosi wynik mnożenia $(3a - 2)(2a + 5)$?'
    options:
      - text: '$6a^2 + 11a - 10$'
        correct: true
      - text: '$6a^2 + 19a - 10$'
        feedback: 'Sprawdź znaki wyrazów środkowych: $3a \cdot 5 = +15a$ oraz $(-2) \cdot 2a = -4a$, więc $15a - 4a = +11a$!'
      - text: '$6a^2 - 11a - 10$'
        feedback: 'Ponieważ $+15a$ ma większy współczynnik niż $-4a$, suma wynosi $+11a$.'
      - text: '$5a^2 + 11a - 10$'
        feedback: 'Pierwsze dwa wyrazy mnożymy: $3a \cdot 2a = 6a^2$, a nie $5a^2$.'
    explanation: |
      Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego:

      $$
      (3a - 2)(2a + 5) = 6a^2 + 15a - 4a - 10
      $$

      Redukujemy wyrazy z $a$ ($15a - 4a = 11a$):

      $$
      6a^2 + 11a - 10
      $$
  - question: 'Które wyrażenie jest równe $(x + 4)^2$?'
    options:
      - text: '$x^2 + 8x + 16$'
        correct: true
      - text: '$x^2 + 16$'
        feedback: 'Pamiętaj o rozpisaniu $(x + 4)(x + 4) = x^2 + 4x + 4x + 16$ – nie gub środkowego wyrazu $8x$!'
      - text: '$x^2 + 4x + 16$'
        feedback: 'Środkowy wyraz pojawia się dwa razy: $x \cdot 4 + 4 \cdot x = 8x$, a nie $4x$.'
      - text: '$2x + 8$'
        feedback: 'Kwadrat oznacza mnożenie nawiasu przez samego siebie, a nie mnożenie przez $2$!'
    explanation: |
      Rozpisujemy kwadrat jako iloczyn dwóch jednakowych nawiasów:

      $$
      (x + 4)(x + 4) = x^2 + 4x + 4x + 16
      $$

      Redukujemy środkowe wyrazy:

      $$
      x^2 + 8x + 16
      $$
  - question: 'Co otrzymasz po uproszczeniu wyrażenia $(2x - 5)(2x + 5)$?'
    options:
      - text: '$4x^2 - 25$'
        correct: true
      - text: '$2x^2 - 25$'
        feedback: 'Pomnóż także współczynniki przy $x$: $2x \cdot 2x = 4x^2$!'
      - text: '$4x^2 + 20x - 25$'
        feedback: 'Wyrazy środkowe mają przeciwne znaki: $+10x - 10x = 0$, więc znikają całkowicie!'
      - text: '$4x^2 + 25$'
        feedback: 'Ostatni iloczyn to $(-5) \cdot (+5) = -25$.'
    explanation: |
      Wypisujemy cztery iloczyny:

      $$
      (2x - 5)(2x + 5) = 4x^2 + 10x - 10x - 25
      $$

      Wyrazy $+10x$ i $-10x$ znoszą się do zera:

      $$
      4x^2 - 25
      $$
  - question: 'Jaką postać po uproszczeniu ma wyrażenie $x^2 - (x + 2)(x - 5)$?'
    options:
      - text: '$3x + 10$'
        correct: true
      - text: '$-3x - 10$'
        feedback: 'Pamiętaj o nawiasie ochronnym przed minusem! $(x + 2)(x - 5) = x^2 - 3x - 10$, a po zmianie znaków: $x^2 - x^2 + 3x + 10 = 3x + 10$!'
      - text: '$3x - 10$'
        feedback: 'Minus przed nawiasem ochronnym zmienia znak także ostatniego wyrazu: $-(-10) = +10$!'
      - text: '$2x^2 - 3x - 10$'
        feedback: 'Z przodu jest odejmowanie: $x^2 - x^2 = 0$, więc $x^2$ znika!'
    explanation: |
      Najpierw wymnażamy dwumiany w nawiasie ochronnym:

      $$
      x^2 - (x^2 - 5x + 2x - 10) = x^2 - (x^2 - 3x - 10)
      $$

      Opuszczamy nawias ze zmianą wszystkich trzech znaków i redukujemy $x^2 - x^2 = 0$:

      $$
      x^2 - x^2 + 3x + 10 = 3x + 10
      $$
```

## Podsumowanie

- Mnożenie $(a + b)(c + d) = ac + ad + bc + bd$ ma prosty sens geometryczny: pole dużego prostokąta podzielonego na **cztery mniejsze prostokąty**.
- Mnożymy **każdy** wyraz pierwszego dwumianu przez **każdy** wyraz drugiego (przed redukcją zawsze dostajemy $4$ iloczyny), a potem redukujemy wyrazy podobne.
- Znak minus traktujemy jako część stojącego za nim wyrazu – dwa minusy w iloczynie dają plus!
- Kwadrat dwumianu zawsze rozpisujemy na dwa nawiasy: $(x + a)^2 = (x + a)(x + a)$, żeby nie zgubić środkowego wyrazu.
- Gdy przed iloczynem dwóch dwumianów stoi minus, używamy **nawiasu ochronnego** i dopiero na końcu zmieniamy wszystkie znaki.
