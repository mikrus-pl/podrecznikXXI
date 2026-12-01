---
title: "Wyrażenia algebraiczne jednej i dwóch zmiennych oraz ich wartości"
requirements: ["kl7-8.III.1", "kl7-8.III.2", "kl7-8.III.3"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz codzienne sytuacje (ceny, obwody, pola, koszty przejazdu) za pomocą wyrażeń algebraicznych jednej lub dwóch zmiennych,'
  - 'odczytasz sens słowny i praktyczny gotowego wyrażenia algebraicznego,'
  - 'obliczysz wartość liczbową wyrażenia dla podanych całkowitych wartości zmiennych,'
  - 'bezbłędnie zastosujesz nawiasy przy podstawianiu liczb ujemnych do potęg i iloczynów.'
keywords: [wyrażenie algebraiczne, zmienna, wartość liczbowa wyrażenia, dwie zmienne, podstawianie liczb ujemnych]
---

## Jeden przepis zamiast stu osobnych rachunków

Idziesz ze znajomymi do kina. Bilet ulgowy kosztuje $18\ \text{zł}$, a bilet normalny $26\ \text{zł}$.
- Jeśli kupujecie $3$ bilety ulgowe i $2$ normalne, za ulgowe płacicie $18 \cdot 3 = 54\ \text{zł}$, za normalne $26 \cdot 2 = 52\ \text{zł}$, czyli razem $54 + 52 = 106\ \text{zł}$.
- Jeśli następnym razem kupujecie $5$ biletów ulgowych i $1$ normalny, za ulgowe płacicie $18 \cdot 5 = 90\ \text{zł}$, za normalny $26 \cdot 1 = 26\ \text{zł}$, czyli razem $90 + 26 = 116\ \text{zł}$.

W obu sytuacjach rachunek ma dokładnie tę samą budowę! Zmieniają się tylko dwie liczby: **liczba biletów ulgowych** oraz **liczba biletów normalnych**. Zamiast za każdym razem pisać długie zdanie, możemy wstawić w te dwa miejsca krótkie etykiety – litery, na przykład $u$ (jak ulgowe) oraz $n$ (jak normalne):
$$
18u + 26n
$$

Właśnie na tym polega algebra! Litera w wyrażeniu to nie żadna tajemnicza magia, tylko **puste pudełko**, do którego w każdej chwili możemy włożyć dowolną konkretną liczbę.

```callout
kind: definicja
title: Zmienna i wyrażenie algebraiczne
text: |-
  **Zmienna** to litera (np. $x, y, a, b, u, n$), która reprezentuje liczbę mogącą przyjmować różne wartości.

  **Wyrażenie algebraiczne** to poprawny matematyczny zapis zbudowany z liczb, zmiennych, znaków działań oraz nawiasów, np. $3x - 5$, $18u + 26n$, $a^2 + b^2$, $\frac{a + b}{2}$.
```

## Jak mówimy po algebrze? Konwencje zapisu

W wyrażeniach algebraicznych stosujemy kilka wygodnych skrótów, żeby zapisy były zwięzłe i czytelne:
- **Pomijamy kropkę mnożenia** między liczbą a literą oraz między dwiema literami: piszemy $5x$ zamiast $5 \cdot x$, $ab$ zamiast $a \cdot b$, $2(a + b)$ zamiast $2 \cdot (a + b)$. *(Uwaga: między samymi liczbami kropki NIE wolno pomijać, bo $3 \cdot 5 = 15$, a $35$ to zupełnie inna liczba!)*
- **Liczbę stawiamy przed literą:** piszemy $7a$, a nie $a7$.
- **Jedynkę przed literą pomijamy:** zamiast $1x$ piszemy po prostu $x$, a zamiast $(-1)x$ piszemy $-x$.

Zobacz, jak tłumaczymy sytuacje z życia i z geometrii na język wyrażeń jednej lub dwóch zmiennych:

| Sytuacja z życia lub geometrii | Oznaczenie zmiennych | Wyrażenie algebraiczne |
| :--- | :--- | :---: |
| Koszt przejazdu taksówką: opłata startowa $9\ \text{zł}$ plus $3\ \text{zł}$ za każdy kilometr | $k$ – liczba kilometrów | $9 + 3k$ |
| Pole prostokąta o bokach $a$ i $b$ | $a, b$ – długości boków | $ab$ |
| Obwód prostokąta o bokach $a$ i $b$ | $a, b$ – długości boków | $2a + 2b$ lub $2(a + b)$ |
| Kwota w skarbonce z monet $2\ \text{zł}$ i $5\ \text{zł}$ | $x$ – liczba dwuzłotówek, $y$ – liczba pięciozłotówek | $2x + 5y$ |
| Liczba o $4$ mniejsza od podwojonej liczby $m$ | $m$ – dowolna liczba | $2m - 4$ |
| Połowa sumy liczb $p$ i $q$ | $p, q$ – dowolne liczby | $\frac{p + q}{2}$ |

```callout
kind: ciekawostka
title: Skąd pochodzi słowo „algebra”?
text: 'Słowo *algebra* wywodzi się z tytułu dzieła perskiego matematyka Al-Chuwarizmiego z IX wieku – *Al-dżabr*, co po arabsku oznaczało „dopełnianie” lub „przywracanie równowagi”. Od jego nazwiska pochodzi również inne słowo, które dziś zna cały świat – **algorytm**!'
```

## Obliczanie wartości liczbowej wyrażenia – uwaga na liczby ujemne!

Gdy w miejsce liter wstawimy konkretne liczby i wykonamy działania, otrzymujemy **wartość liczbową wyrażenia algebraicznego**.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Liczba w miejsce litery – kafelki
caption: 'Pasek to $x$, duży kwadrat to $x^2$, kwadracik to $1$. Niebieski kafelek jest dodatni, różowy z przerywaną ramką – ujemny. Po wstawieniu liczby każdy pasek zamienia się w tyle jedynek, ile wynosi $x$. Długość paska jest umowna. Przyciski pod rysunkiem prowadzą dalej.'
height: 460
params: { przyklad: wartosc-liniowe, etap: 0, x: 3 }
controls:
  - id: przyklad
    label: Wyrażenie
    type: choice
    options:
      - { value: wartosc-liniowe, label: '2x + 5' }
      - { value: wartosc-kwadrat, label: 'x² − 3x + 5' }
  - { id: x, label: 'Liczba x', type: slider, min: -3, max: 3, step: 1, value: 3 }
steps:
  - title: Najpierw prosto
    text: 'Wyrażenie $2x + 5$ to dwa paski $x$ i pięć kwadracików. Wstawimy $x = 3$.'
    state: { przyklad: wartosc-liniowe, x: 3, etap: 0 }
  - title: Pasek = trzy jedynki
    text: 'Każdy pasek zamienia się w $3$ jedynki: $2 \cdot 3 + 5 = 6 + 5 = 11$.'
    state: { przyklad: wartosc-liniowe, x: 3, etap: 3 }
  - title: A teraz x = −3
    text: 'Liczba ujemna! Każdy pasek to teraz $3$ **ujemne** jedynki. W zapisie $-3$ stoi w nawiasie: $2 \cdot (-3) + 5$.'
    state: { przyklad: wartosc-liniowe, x: -3, etap: 1 }
  - title: Pary dają zero
    text: 'Jedynka dodatnia i ujemna znoszą się. Pięć par znika, zostaje jedna ujemna: $-6 + 5 = -1$.'
    state: { przyklad: wartosc-liniowe, x: -3, etap: 2 }
  - title: Kwadrat liczby ujemnej
    text: 'Teraz $x^2 - 3x + 5$ dla $x = -2$. Różowe paski to $-3x$.'
    state: { przyklad: wartosc-kwadrat, x: -2, etap: 0 }
  - title: Minus razy minus
    text: 'Kwadrat $x^2$ to $(-2)^2 = 4$ – kwadrat $2 \times 2$ **dodatnich** jedynek. Ujemny pasek z ujemną liczbą daje jedynki dodatnie: $-3 \cdot (-2) = 6$.'
    state: { przyklad: wartosc-kwadrat, x: -2, etap: 1 }
  - title: Wynik
    text: 'Wszystkie jedynki są dodatnie: $4 + 6 + 5 = 15$. Przesuń suwak i sprawdź inne $x$.'
    state: { przyklad: wartosc-kwadrat, x: -2, etap: 3 }
parts:
  - id: zapis
    name: Zapis
    text: 'Wyrażenie, potem to samo z liczbą w nawiasie i wynik.'
  - id: kafelki
    name: Kafelki
    text: 'Przed wstawieniem: paski $x$, kwadraty $x^2$ i kwadraciki $1$. Po wstawieniu: same jedynki – dodatnie i ujemne.'
  - id: ruchy
    name: Przyciski
    text: 'Kolejny etap rachunku albo krok wstecz.'
```

Dla liczb dodatnich jest to zupełnie proste. Zobacz, jak obliczamy wartość wyrażenia $18u + 26n$ dla $u = 4$ i $n = 2$:

```derivation
title: 'Przykład – wartość wyrażenia dla liczb dodatnich'
task: '18u + 26n'
idea: 'Wartość wyrażenia liczymy, wpisując liczby w miejsce liter: $u = 4$, $n = 2$. Zapis $18u$ to skrót od $18 \cdot u$, więc po podstawieniu przywracamy kropkę mnożenia – bez niej z $18$ i $4$ zrobiłoby się $184$.'
steps:
  - eq: '18 \cdot 4 + 26 \cdot 2'
    op: 'Najpierw oba mnożenia'
    why: 'Kolejność działań: mnożenie przed dodawaniem. $18 \cdot 4 = 72$ i $26 \cdot 2 = 52$.'
final: '72 + 52 = 124'
```

Kiedy jednak podstawiamy **liczbę ujemną**, włącza się najważniejsza zasada bezpieczeństwa w całej algebrze:

```callout
kind: zapamietaj
title: Żelazna zasada nawiasów dla liczb ujemnych!
text: 'Gdy w miejsce zmiennej podstawiasz **liczbę ujemną**, ZAWSZE otocz ją nawiasem! Dotyczy to szczególnie potęg (np. $x^2$, $x^3$) oraz mnożenia. Jeśli $x = -2$, to dla $x^2$ zapisujemy $(-2)^2 = 4$, a NIE $-2^2 = -4$!'
```

Prześledź dokładnie trzy przykłady z liczbami ujemnymi:

```derivation
title: 'Podstawianie liczb całkowitych krok po kroku'
idea: 'Liczbę ujemną wstawiamy zawsze w nawiasie – wtedy potęga i mnożenie działają na całą liczbę razem z minusem. Kolejność działań: najpierw potęgi, potem mnożenia, na końcu dodawanie i odejmowanie.'
parts:
  - label: 'Przykład 1 – $x^2 - 3x + 5$ dla $x = -2$'
    steps:
      - eq: '(-2)^2 - 3 \cdot (-2) + 5'
        op: 'Potęga: $(-2)^2 = 4$'
        why: 'Kwadrat to liczba razy ona sama: $(-2) \cdot (-2) = 4$ – minus razy minus daje plus. Bez nawiasu $-2^2$ oznaczałoby $-(2 \cdot 2) = -4$.'
      - eq: '4 - 3 \cdot (-2) + 5'
        op: 'Mnożenie: $3 \cdot (-2) = -6$'
        why: 'Mnożenie wykonujemy przed odejmowaniem. Liczba dodatnia razy ujemna daje wynik ujemny.'
      - eq: '4 - (-6) + 5'
        op: 'Odjąć $-6$ to dodać $6$'
        why: 'Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej – tak jak skreślenie długu powiększa to, co mamy.'
    final: '4 + 6 + 5 = 15'
  - label: 'Przykład 2 – $2a^2 - 3ab + b$ dla $a = -3$ i $b = 4$'
    steps:
      - eq: '2 \cdot (-3)^2 - 3 \cdot (-3) \cdot 4 + 4'
        op: 'Potęga: $(-3)^2 = 9$'
        why: 'Potęga działa tylko na liczbę w nawiasie, a nie na $2$ przed nią: najpierw $(-3)^2 = 9$, dopiero potem mnożenie przez $2$.'
      - eq: '2 \cdot 9 - 3 \cdot (-3) \cdot 4 + 4'
        op: 'Mnożenia: $2 \cdot 9 = 18$ i $3 \cdot (-3) \cdot 4 = -36$'
        why: 'W iloczynie $3 \cdot (-3) \cdot 4$ jest jeden czynnik ujemny, więc wynik jest ujemny.'
      - eq: '18 - (-36) + 4'
        op: 'Odjąć $-36$ to dodać $36$'
    final: '18 + 36 + 4 = 58'
  - label: 'Przykład 3 – $-x^3 + 2y$ dla $x = -2$ i $y = -5$'
    idea: 'Minus przed $x^3$ nie należy do $x$ – przepisujemy go, a w miejsce $x$ wstawiamy $(-2)$ w nawiasie. Ten minus zadziała dopiero na wynik potęgi.'
    steps:
      - eq: '-(-2)^3 + 2 \cdot (-5)'
        op: 'Potęga: $(-2)^3 = -8$'
        why: '$(-2) \cdot (-2) \cdot (-2)$: para minusów daje plus, a trzeci minus zostaje – nieparzysta potęga liczby ujemnej jest ujemna.'
      - eq: '-(-8) + 2 \cdot (-5)'
        op: 'Liczba przeciwna do $-8$ to $8$'
        why: 'Minus sprzed potęgi zmienia znak jej wyniku: przeciwieństwo liczby ujemnej jest dodatnie.'
      - eq: '8 + 2 \cdot (-5)'
        op: 'Mnożenie: $2 \cdot (-5) = -10$'
        why: 'Mnożenie przed dodawaniem. Liczba dodatnia razy ujemna daje wynik ujemny.'
      - eq: '8 + (-10)'
        op: 'Dodać $-10$ to odjąć $10$'
    final: '8 - 10 = -2'
result: 'Nawiasy ratują każdy rachunek – otrzymaliśmy kolejno **$15$**, **$58$** oraz **$-2$**.'
```

```callout
kind: uwaga
title: Nie zapomnij przywrócić znaku mnożenia!
text: 'W zapisie $3ab$ między $3$, $a$ i $b$ ukryte jest mnożenie. Gdy podstawisz $a = 2$ i $b = 5$, nie powstaje liczba $325$, lecz iloczyn $3 \cdot 2 \cdot 5 = 30$!'
```

## Ćwiczenia praktyczne

```match
title: Połącz opis słowny z odpowiednim wyrażeniem algebraicznym
pairs:
  - { left: 'Liczba o $5$ mniejsza od potrojonej liczby $x$', right: '$3x - 5$' }
  - { left: 'Potrojona różnica liczb $x$ i $5$', right: '$3(x - 5)$' }
  - { left: 'Suma kwadratów liczb $a$ i $b$', right: '$a^2 + b^2$' }
  - { left: 'Kwadrat sumy liczb $a$ i $b$', right: '$(a + b)^2$' }
  - { left: 'Koszt $a$ zeszytów po $4\ \text{zł}$ i $b$ długopisów po $3\ \text{zł}$', right: '$4a + 3b$' }
```

```reveal
title: 'Zadanie 1 – wyrażenie z życia i jego wartość'
prompt: 'Wypożyczalnia hulajnóg pobiera $4\ \text{zł}$ za odblokowanie hulajnogi oraz $0{,}80\ \text{zł}$ za każdą minutę jazdy. a) Zapisz wyrażenie algebraiczne opisujące koszt jednej przejażdżki trwającej $t$ minut. b) Zapisz wyrażenie opisujące łączny koszt przejażdżki dla $k$ osób, z których każda wypożyczyła osobną hulajnogę i jechała dokładnie $t$ minut. c) Ile zapłacą $3$ osoby za $15$ minut jazdy?'
hint: 'Dla jednej osoby koszt to $4 + 0{,}8t$. Dla $k$ osób pomnóż ten koszt przez $k$!'
idea: 'Wyrażenie algebraiczne to przepis na rachunek, w którym litery zastępują liczby: $t$ – liczbę minut, $k$ – liczbę osób. Działania zapisujemy tak, jak liczylibyśmy koszt na konkretnych liczbach.'
parts:
  - label: 'a) Jedna przejażdżka (w złotych)'
    idea: 'Opłata za odblokowanie, $4\ \text{zł}$, jest zawsze taka sama. Do niej dochodzi $0{,}80\ \text{zł}$ za każdą z $t$ minut, czyli $0{,}8 \cdot t$ – tak jak $10$ minut kosztowałoby $0{,}8 \cdot 10$.'
    final: '4 + 0{,}8t'
  - label: 'b) $k$ osób (w złotych)'
    idea: 'Każda z $k$ osób płaci tyle samo, więc koszt jednej przejażdżki mnożymy przez $k$. Nawias jest potrzebny, bo każda osoba płaci i za odblokowanie, i za minuty.'
    steps:
      - eq: 'k(4 + 0{,}8t)'
        op: 'Opuszczamy nawias'
        why: 'Mnożymy $k$ przez każdy składnik w nawiasie: $k \cdot 4 + k \cdot 0{,}8t$.'
    final: 'k(4 + 0{,}8t) = 4k + 0{,}8kt'
  - label: 'c) $3$ osoby, $15$ minut'
    steps:
      - eq: '3 \cdot (4 + 0{,}8 \cdot 15)'
        op: 'Najpierw nawias, a w nim mnożenie'
        why: 'Nawias liczymy przed mnożeniem przez $3$, a w nawiasie mnożenie ma pierwszeństwo przed dodawaniem: $0{,}8 \cdot 15 = 12$.'
      - eq: '3 \cdot (4 + 12)'
        op: 'Dodajemy w nawiasie'
        why: '$4 + 12 = 16\ \text{zł}$ to koszt przejażdżki jednej osoby.'
      - eq: '3 \cdot 16'
    final: '3 \cdot 16 = 48\ \text{zł}'
result: 'a) **$4 + 0{,}8t$** (w zł), b) **$k(4 + 0{,}8t)$** lub **$4k + 0{,}8kt$**, c) $3$ osoby zapłacą łącznie **$48\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 2 – obliczanie wartości dla liczb ujemnych'
prompt: 'Oblicz wartość liczbową każdego wyrażenia: a) $3x^2 - 2x - 1$ dla $x = -3$, b) $a^2 - b^2$ dla $a = -4$ i $b = -5$, c) $-2m^2 + 5mn$ dla $m = -2$ i $n = 3$.'
hint: 'Każdą liczbę ujemną wpisuj w nawiasie zanim podniesiesz ją do potęgi albo pomnożysz!'
idea: 'Każdą liczbę ujemną wstawiamy w nawiasie. Kolejność działań: potęgi, mnożenia, na końcu dodawanie i odejmowanie. Kwadrat liczby ujemnej jest dodatni, bo minus razy minus daje plus.'
parts:
  - label: 'a) $3x^2 - 2x - 1$ dla $x = -3$'
    steps:
      - eq: '3 \cdot (-3)^2 - 2 \cdot (-3) - 1'
        op: 'Potęga: $(-3)^2 = 9$'
        why: '$(-3) \cdot (-3) = 9$ – minus razy minus daje plus. Potęga działa tylko na liczbę w nawiasie, nie na $3$ przed nią.'
      - eq: '3 \cdot 9 - 2 \cdot (-3) - 1'
        op: 'Mnożenia: $3 \cdot 9 = 27$ i $2 \cdot (-3) = -6$'
        why: 'Mnożenie przed odejmowaniem. W $2 \cdot (-3)$ jeden czynnik jest ujemny, więc wynik jest ujemny.'
      - eq: '27 - (-6) - 1'
        op: 'Odjąć $-6$ to dodać $6$'
        why: 'Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej.'
    final: '27 + 6 - 1 = 32'
  - label: 'b) $a^2 - b^2$ dla $a = -4$ i $b = -5$'
    steps:
      - eq: '(-4)^2 - (-5)^2'
        op: 'Obie potęgi: $16$ i $25$'
        why: 'Obie liczby stoją w nawiasach, więc oba kwadraty są dodatnie. Minus między nimi to zwykłe odejmowanie – zostaje.'
    final: '16 - 25 = -9'
  - label: 'c) $-2m^2 + 5mn$ dla $m = -2$ i $n = 3$'
    steps:
      - eq: '-2 \cdot (-2)^2 + 5 \cdot (-2) \cdot 3'
        op: 'Potęga: $(-2)^2 = 4$'
        why: 'Wykładnik dotyczy tylko liczby $(-2)$ w nawiasie, a nie współczynnika $-2$ przed nią.'
      - eq: '-2 \cdot 4 + 5 \cdot (-2) \cdot 3'
        op: 'Mnożenia: $-2 \cdot 4 = -8$ i $5 \cdot (-2) \cdot 3 = -30$'
        why: 'W każdym z tych iloczynów jest jeden czynnik ujemny, więc oba wyniki są ujemne.'
      - eq: '-8 + (-30)'
        op: 'Dodać $-30$ to odjąć $30$'
    final: '-8 - 30 = -38'
result: 'Wartości liczbowe wyrażeń wynoszą: a) **$32$**, b) **$-9$**, c) **$-38$**.'
```

## Sprawdź się

```quiz
title: Sprawdź budowanie wyrażeń i obliczanie ich wartości
questions:
  - question: 'Ile wynosi wartość wyrażenia $x^2 - 4x$ dla $x = -3$?'
    options:
      - text: '$21$'
        correct: true
      - text: '$3$'
        feedback: 'Uwaga na kwadrat liczby ujemnej: $(-3)^2$ wynosi $+9$, a nie $-9$!'
      - text: '$-21$'
        feedback: 'Kwadrat liczby ujemnej jest dodatni: $(-3)^2 = 9$, a odjęcie $-12$ daje $+12$.'
      - text: '$-3$'
        feedback: 'Uważaj na oba znaki: $(-3)^2 = 9$, a odjęcie $-12$ daje $+12$.'
    explanation: |
      Podstawiamy $x = -3$ w nawiasie:

      $$
      (-3)^2 - 4 \cdot (-3)
      $$

      Obliczamy potęgę $(-3)^2 = 9$ oraz mnożenie $4 \cdot (-3) = -12$:

      $$
      9 - (-12)
      $$

      Zamieniamy podwójny minus na plus:

      $$
      9 + 12 = 21
      $$
  - question: 'Bilet na basen kosztuje $a$ złotych dla dziecka i $b$ złotych dla dorosłego. Co oznacza wyrażenie $3a + 2b$?'
    options:
      - text: 'Łączny koszt wejścia $3$ dzieci i $2$ dorosłych na basen'
        correct: true
      - text: 'Łączny koszt wejścia $2$ dzieci i $3$ dorosłych na basen'
        feedback: 'Zwróć uwagę, która liczba stoi przy której literze: przy $a$ (dziecko) stoi $3$, a przy $b$ (dorosły) stoi $2$.'
      - text: 'Różnicę między ceną biletu dla dziecka a ceną biletu dla dorosłego'
        feedback: 'W wyrażeniu jest dodawanie, więc liczymy sumę kosztów, a nie różnicę.'
      - text: 'Łączną liczbę osób na basenie'
        feedback: 'Liczba osób to po prostu $3 + 2 = 5$, a tu mnożymy liczbę osób przez ceny biletów $a$ i $b$.'
    explanation: 'Wyraz $3a$ oznacza koszt biletów dla $3$ dzieci, a $2b$ – dla $2$ dorosłych. Znak $+$ oznacza ich łączną cenę.'
  - question: 'Ile wynosi wartość wyrażenia $2ab - a^2$ dla $a = -2$ i $b = 5$?'
    options:
      - text: '$-24$'
        correct: true
      - text: '$-16$'
        feedback: 'Uważaj na minus przed $a^2$: kwadrat $(-2)^2$ daje $4$, ale przed nim stoi minus, więc odejmujemy $4$ od $-20$!'
      - text: '$16$'
        feedback: 'Iloczyn $2 \cdot (-2) \cdot 5$ jest ujemny i wynosi $-20$.'
      - text: '$-22$'
        feedback: 'Sprawdź potęgę: $(-2)^2 = 4$, więc odejmujemy $4$ od $-20$.'
    explanation: |
      Podstawiamy $a = -2$ w nawiasie oraz $b = 5$:

      $$
      2 \cdot (-2) \cdot 5 - (-2)^2
      $$

      Najpierw obliczamy potęgę $(-2)^2 = 4$, a następnie mnożenie $2 \cdot (-2) \cdot 5 = -20$:

      $$
      -20 - 4 = -24
      $$
  - question: 'Jak zapisać za pomocą wyrażenia algebraicznego zdanie: „kwadrat różnicy liczb $x$ i $y$”?'
    options:
      - text: '$(x - y)^2$'
        correct: true
      - text: '$x^2 - y^2$'
        feedback: 'Zapis $x^2 - y^2$ to **różnica kwadratów**, a nie kwadrat różnicy!'
      - text: '$x - y^2$'
        feedback: 'Tutaj do kwadratu podniesiono tylko $y$, a nie całą różnicę.'
      - text: '$2(x - y)$'
        feedback: 'To podwojona różnica, a słowo „kwadrat” oznacza potęgę drugą!'
    explanation: 'Najpierw tworzymy różnicę $(x - y)$, a dopiero całą tę różnicę podnosimy do kwadratu: $(x - y)^2$.'
  - question: 'Ile wynosi wartość wyrażenia $-x^3 + 3x + 2$ dla $x = -1$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$-2$'
        feedback: 'Sprawdź pierwszy wyraz: $(-1)^3 = -1$, więc po zmianie znaku dostajemy $+1$, nie $-1$!'
      - text: '$4$'
        feedback: 'W środkowym wyrazie mnożysz $3 \cdot (-1) = -3$, a nie $+3$.'
      - text: '$6$'
        feedback: 'Sprawdź uważnie znak każdego z trzech wyrazów: $+1$, $-3$ oraz $+2$.'
    explanation: |
      Podstawiamy $x = -1$ w nawiasach:

      $$
      -(-1)^3 + 3 \cdot (-1) + 2
      $$

      Najpierw obliczamy potęgę $(-1)^3 = -1$ oraz mnożenie $3 \cdot (-1) = -3$:

      $$
      -(-1) + (-3) + 2
      $$

      Zamieniamy znaki i wykonujemy działania od lewej do prawej:

      $$
      1 - 3 + 2 = 0
      $$
```

## Podsumowanie

- **Zmienna** to litera reprezentująca liczbę, a **wyrażenie algebraiczne** to ogólny zapis zależności między liczbami i zmiennymi.
- W wyrażeniach pomijamy kropkę mnożenia między liczbą a literą ($5x$) oraz między literami ($ab$), ale przy podstawianiu konkretnych liczb zawsze ją przywracamy!
- Wyrażenia **dwóch zmiennych** (np. $18u + 26n$, $2a + 2b$) pozwalają opisywać sytuacje zależne od dwóch niezależnych wielkości.
- Podstawiając **liczbę ujemną**, zawsze zamykamy ją w **nawiasie** – szczególnie przy potęgach ($x^2$ dla $x = -3$ to $(-3)^2 = 9$).
