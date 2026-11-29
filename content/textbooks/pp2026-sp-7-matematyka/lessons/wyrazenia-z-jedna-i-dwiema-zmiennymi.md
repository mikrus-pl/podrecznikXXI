---
title: "Wyrażenia algebraiczne jednej i dwóch zmiennych oraz ich wartości"
requirements: ["kl7-8.2.1", "kl7-8.2.2"]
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
- Jeśli kupujecie $3$ bilety ulgowe i $2$ normalne, zapłacicie: $18 \cdot 3 + 26 \cdot 2 = 54 + 52 = 106\ \text{zł}$.
- Jeśli następnym razem kupujecie $5$ biletów ulgowych i $1$ normalny, zapłacicie: $18 \cdot 5 + 26 \cdot 1 = 90 + 26 = 116\ \text{zł}$.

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

Dla liczb dodatnich jest to zupełnie proste. Obliczmy wartość wyrażenia $18u + 26n$ dla $u = 4$ i $n = 2$:
$$
18 \cdot 4 + 26 \cdot 2 = 72 + 52 = 124
$$

Kiedy jednak podstawiamy **liczbę ujemną**, włącza się najważniejsza zasada bezpieczeństwa w całej algebrze:

```callout
kind: zapamietaj
title: Żelazna zasada nawiasów dla liczb ujemnych!
text: 'Gdy w miejsce zmiennej podstawiasz **liczbę ujemną**, ZAWSZE otocz ją nawiasem! Dotyczy to szczególnie potęg (np. $x^2$, $x^3$) oraz mnożenia. Jeśli $x = -2$, to $x^2 = (-2)^2 = +4$, a NIE $-2^2 = -4$!'
```

Prześledź dokładnie trzy przykłady z liczbami ujemnymi:

```steps
title: Podstawianie liczb całkowitych krok po kroku
steps:
  - icon: '1️⃣'
    title: 'Jedna zmienna z kwadratem: $x^2 - 3x + 5$ dla $x = -2$'
    text: 'Każde $x$ zamieniamy na $(-2)$: $(-2)^2 - 3 \cdot (-2) + 5$. Obliczamy potęgę: $(-2)^2 = 4$. Następnie mnożenie: $-3 \cdot (-2) = +6$ (lub $4 - (-6) = 4 + 6$). Łącznie: $4 + 6 + 5 = \mathbf{15}$.'
  - icon: '2️⃣'
    title: 'Dwie zmienne: $2a^2 - 3ab + b$ dla $a = -3$ oraz $b = 4$'
    text: 'Wstawiamy $(-3)$ w miejsce $a$ oraz $4$ w miejsce $b$: $2 \cdot (-3)^2 - 3 \cdot (-3) \cdot 4 + 4$. Potęga pierwsza: $(-3)^2 = 9$, więc $2 \cdot 9 = 18$. Mnożenie: $3 \cdot (-3) \cdot 4 = -36$. Mamy: $18 - (-36) + 4 = 18 + 36 + 4 = \mathbf{58}$.'
  - icon: '3️⃣'
    title: 'Minus przed potęgą: $-x^3 + 2y$ dla $x = -2$ oraz $y = -5$'
    text: 'Minus przed $x^3$ przepisujemy, a samo $x$ bierzemy w nawias: $-(-2)^3 + 2 \cdot (-5)$. Najpierw potęga: $(-2)^3 = -8$. Zatem $-(-8) + (-10) = 8 - 10 = \mathbf{-2}$.'
done: Nawiasy ratują każdy rachunek!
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
title: Zadanie 1 – wyrażenie z życia i jego wartość
prompt: 'Wypożyczalnia hulajnóg pobiera $4\ \text{zł}$ za odblokowanie hulajnogi oraz $0{,}80\ \text{zł}$ za każdą minutę jazdy. a) Zapisz wyrażenie algebraiczne opisujące koszt jednej przejażdżki trwającej $t$ minut. b) Zapisz wyrażenie opisujące łączny koszt przejażdżki dla $k$ osób, z których każda wypożyczyła osobną hulajnogę i jechała dokładnie $t$ minut. c) Ile zapłacą $3$ osoby za $15$ minut jazdy?'
hint: 'Dla jednej osoby koszt to $4 + 0{,}8t$. Dla $k$ osób pomnóż ten koszt przez $k$!'
answer: 'a) Koszt dla jednej osoby: **$4 + 0{,}8t$** (w złotych). b) Koszt dla $k$ osób: **$k(4 + 0{,}8t)$** lub **$4k + 0{,}8kt$**. c) Podstawiamy $k = 3$ i $t = 15$: $3 \cdot (4 + 0{,}8 \cdot 15) = 3 \cdot (4 + 12) = 3 \cdot 16 = \mathbf{48\ \text{zł}}$.'
```

```reveal
title: Zadanie 2 – obliczanie wartości dla liczb ujemnych
prompt: 'Oblicz wartość liczbową każdego wyrażenia: a) $3x^2 - 2x - 1$ dla $x = -3$, b) $a^2 - b^2$ dla $a = -4$ i $b = -5$, c) $-2m^2 + 5mn$ dla $m = -2$ i $n = 3$.'
hint: 'Każdą liczbę ujemną wpisuj w nawiasie zanim podniesiesz ją do potęgi albo pomnożysz!'
answer: 'a) $3 \cdot (-3)^2 - 2 \cdot (-3) - 1 = 3 \cdot 9 + 6 - 1 = 27 + 6 - 1 = \mathbf{32}$. b) $(-4)^2 - (-5)^2 = 16 - 25 = \mathbf{-9}$. c) $-2 \cdot (-2)^2 + 5 \cdot (-2) \cdot 3 = -2 \cdot 4 + (-30) = -8 - 30 = \mathbf{-38}$.'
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
        feedback: 'Sprawdź podstawienie z nawiasem: $(-3)^2 - 4 \cdot (-3) = 9 - (-12) = 9 + 12 = 21$ (nie $-9 + 12 = 3$)!'
      - text: '$-21$'
        feedback: 'Kwadrat liczby ujemnej jest dodatni: $(-3)^2 = +9$, a odjęcie $-12$ daje $+12$.'
      - text: '$-3$'
        feedback: 'Uważaj na oba znaki: $(-3)^2 = 9$, a $-4 \cdot (-3) = +12$, razem $9 + 12 = 21$.'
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
  - question: 'Ile wynosi wartość wyrażenia $2ab - a^2$ dla $a = -2$ i $b = 5$?'
    options:
      - text: '$-24$'
        correct: true
      - text: '$-16$'
        feedback: 'Uważaj na minus przed $a^2$: $2 \cdot (-2) \cdot 5 - (-2)^2 = -20 - 4 = -24$ (bo $(-2)^2 = +4$, a przed nim stoi minus)!'
      - text: '$16$'
        feedback: 'Iloczyn $2 \cdot (-2) \cdot 5$ jest ujemny i wynosi $-20$.'
      - text: '$-22$'
        feedback: 'Sprawdź potęgę: $(-2)^2 = 4$, więc $-20 - 4 = -24$.'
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
  - question: 'Ile wynosi wartość wyrażenia $-x^3 + 3x + 2$ dla $x = -1$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$-2$'
        feedback: 'Sprawdź pierwszy wyraz: $(-1)^3 = -1$, więc $-(-1)^3 = -(-1) = +1$. Dalej: $1 + 3 \cdot (-1) + 2 = 1 - 3 + 2 = 0$!'
      - text: '$4$'
        feedback: 'W środkowym wyrazie mnożysz $3 \cdot (-1) = -3$, a nie $+3$.'
      - text: '$6$'
        feedback: 'Sprawdź uważnie znak każdego z trzech wyrazów: $+1$, $-3$ oraz $+2$.'
```

## Podsumowanie

- **Zmienna** to litera reprezentująca liczbę, a **wyrażenie algebraiczne** to ogólny zapis zależności między liczbami i zmiennymi.
- W wyrażeniach pomijamy kropkę mnożenia między liczbą a literą ($5x$) oraz między literami ($ab$), ale przy podstawianiu konkretnych liczb zawsze ją przywracamy!
- Wyrażenia **dwóch zmiennych** (np. $18u + 26n$, $2a + 2b$) pozwalają opisywać sytuacje zależne od dwóch niezależnych wielkości.
- Podstawiając **liczbę ujemną**, zawsze zamykamy ją w **nawiasie** – szczególnie przy potęgach ($x^2$ dla $x = -3$ to $(-3)^2 = 9$).
