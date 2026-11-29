---
title: "Mnożenie dwóch dwumianów: pole prostokąta w czterech kawałkach"
requirements: ["kl7-8.2.7"]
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
$$(a + b)(c + d) = ac + ad + bc + bd$$

Sprawdźmy ten wzór na zwykłych liczbach: $13 \cdot 12 = (10 + 3)(10 + 2)$.
- Cztery prostokąty dają: $10 \cdot 10 + 10 \cdot 2 + 3 \cdot 10 + 3 \cdot 2 = 100 + 20 + 30 + 6 = 156$.
- Zauważ, co by się stało, gdyby ktoś pomnożył tylko „pierwsze przez pierwsze i drugie przez drugie”: $10 \cdot 10 + 3 \cdot 2 = 106$! Brakowałoby dwóch ogromnych kawałków ($20$ i $30$). Dlatego przy mnożeniu dwóch dwumianów **zawsze powstają cztery iloczyny** – każdy wyraz z pierwszego nawiasu musi się spotkać z każdym wyrazem z drugiego nawiasu!

```callout
kind: definicja
title: Reguła mnożenia dwóch dwumianów
text: |-
  Aby pomnożyć dwa dwumiany przez siebie, mnożymy **każdy** wyraz pierwszego nawiasu przez **każdy** wyraz drugiego nawiasu (powstają $4$ iloczyny), a następnie redukujemy wyrazy podobne:

  $$(a + b)(c + d) = ac + ad + bc + bd$$
```

## Pełna uwaga na znaki ujemne!

Gdy w nawiasach pojawiają się minusy, zasada się nie zmienia – traktujemy znak minus jako nierozerwalną część stojącego za nim wyrazu! Prześledź spokojnie cztery kluczowe przypadki.

```steps
title: Cztery wzorcowe przykłady mnożenia dwumianów
steps:
  - icon: '1️⃣'
    title: 'Same plusy: $(x + 3)(x + 5)$'
    text: 'Mnożymy każdy przez każdy: $x \cdot x + x \cdot 5 + 3 \cdot x + 3 \cdot 5 = x^2 + 5x + 3x + 15$. Redukujemy środkowe wyrazy podobne: **$x^2 + 8x + 15$**.'
  - icon: '2️⃣'
    title: 'Jeden minus: $(2x - 3)(x + 4)$'
    text: 'Mnożymy kolejno $2x$ przez $(x + 4)$ oraz $(-3)$ przez $(x + 4)$: $2x \cdot x + 2x \cdot 4 + (-3) \cdot x + (-3) \cdot 4 = 2x^2 + 8x - 3x - 12$. Po redukcji: **$2x^2 + 5x - 12$**.'
  - icon: '3️⃣'
    title: 'Dwa minusy: $(x - 5)(x - 2)$'
    text: 'Cztery iloczyny: $x \cdot x = x^2$, $x \cdot (-2) = -2x$, $(-5) \cdot x = -5x$ oraz $(-5) \cdot (-2) = +10$ (dwa minusy dają PLUS!). Łączymy: $x^2 - 2x - 5x + 10 = \mathbf{x^2 - 7x + 10}$.'
  - icon: '4️⃣'
    title: 'Miła niespodzianka: $(x - 4)(x + 4)$'
    text: 'Cztery iloczyny: $x^2 + 4x - 4x - 16$. Wyrazy $+4x$ i $-4x$ znoszą się do zera! Zostaje bardzo zgrabny wynik: **$x^2 - 16$**.'
done: Znam wszystkie cztery przypadki znakowe!
```

## Dwie wielkie pułapki, na które warto uważać

### Pułapka 1: Kwadrat dwumianu, czyli (x + 3)²

Jak obliczyć $(x + 3)^2$? Pamiętaj, co oznacza kwadrat dowolnego wyrażenia – pomnożenie go przez **samo siebie**:
$$(x + 3)^2 = (x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9$$

```callout
kind: uwaga
title: '$(x + 3)^2$ to NIE jest $x^2 + 9$!'
text: 'Łatwo to sprawdzić kontrprzykładem dla $x = 2$: lewa strona $(2 + 3)^2 = 5^2 = 25$, natomiast $2^2 + 9 = 13$! Zawsze rozpisuj kwadrat dwumianu na iloczyn dwóch jednakowych nawiasów $(x + 3)(x + 3)$, żeby nie zgubić środkowych prostokątów ($3x + 3x = 6x$)!'
```

### Pułapka 2: Minus przed iloczynem dwóch nawiasów

Spójrz na wyrażenie:
$$10 - (x - 2)(x + 3)$$
Gdzie tu czyha błąd? Gdy ktoś od razu opuszcza nawiasy i zapomina, że minus z przodu dotyczy **całego wyniku mnożenia**!

Niezawodny ratunek to **nawias ochronny**: najpierw wymnażamy oba dwumiany, trzymając wynik w jednym dużym nawiasie, a dopiero w kolejnym kroku zmieniamy znaki!
$$10 - (x - 2)(x + 3) = 10 - (x^2 + 3x - 2x - 6) = 10 - (x^2 + x - 6) = 10 - x^2 - x + 6 = -x^2 - x + 16$$

Sprawdźmy dla $x = 4$:
- Początek: $10 - (4 - 2)(4 + 3) = 10 - 2 \cdot 7 = 10 - 14 = -4$.
- Koniec: $-4^2 - 4 + 16 = -16 - 4 + 16 = -4$.
Wszystko gra idealnie!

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
answer: 'a) $3x^2 - 12x + 2x - 8 = \mathbf{3x^2 - 10x - 8}$. b) $6a^2 - 10a - 3a + 5 = \mathbf{6a^2 - 13a + 5}$. c) $\mathbf{xy + 4x - 3y - 12}$ (brak wyrazów podobnych – wszystkie cztery zostają!).'
```

```reveal
title: Zadanie 2 – kwadrat dwumianu i nawias ochronny
prompt: 'Uprość wyrażenia: a) $(x - 5)^2$, b) $2x^2 - (x - 3)(2x + 1)$.'
hint: 'W a) zapisz $(x - 5)(x - 5)$. W b) wymnóż nawiasy wewnątrz jednego dużego nawiasu ochronnego przed opuszczeniem minusa!'
answer: 'a) $(x - 5)(x - 5) = x^2 - 5x - 5x + 25 = \mathbf{x^2 - 10x + 25}$. b) $2x^2 - (2x^2 + x - 6x - 3) = 2x^2 - (2x^2 - 5x - 3) = 2x^2 - 2x^2 + 5x + 3 = \mathbf{5x + 3}$.'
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
```

## Podsumowanie

- Mnożenie $(a + b)(c + d) = ac + ad + bc + bd$ ma prosty sens geometryczny: pole dużego prostokąta podzielonego na **cztery mniejsze prostokąty**.
- Mnożymy **każdy** wyraz pierwszego dwumianu przez **każdy** wyraz drugiego (przed redukcją zawsze dostajemy $4$ iloczyny), a potem redukujemy wyrazy podobne.
- Znak minus traktujemy jako część stojącego za nim wyrazu – dwa minusy w iloczynie dają plus!
- Kwadrat dwumianu zawsze rozpisujemy na dwa nawiasy: $(x + a)^2 = (x + a)(x + a)$, żeby nie zgubić środkowego wyrazu.
- Gdy przed iloczynem dwóch dwumianów stoi minus, używamy **nawiasu ochronnego** i dopiero na końcu zmieniamy wszystkie znaki.
