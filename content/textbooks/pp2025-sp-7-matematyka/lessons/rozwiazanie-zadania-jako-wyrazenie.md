---
title: Rozwiązanie zadania zapisane wyrażeniem algebraicznym
requirements: ["kl7-8.III.4"]
minutes: 45
status: szkic
goals:
  - zapiszesz przebieg zadania tekstowego krok po kroku za pomocą wyrażeń algebraicznych,
  - podasz odpowiedź na pytanie zadania w postaci wyrażenia i uprościsz je,
  - sprawdzisz wyrażenie, podstawiając liczbę i kontrolując sumę,
  - ustalisz, dla jakich wartości litery treść zadania ma sens.
keywords: [wyrażenie algebraiczne, zadanie tekstowe, odpowiedź w postaci wyrażenia, upraszczanie wyrażeń, sprawdzenie]
---

## Kasztany Bartka i Grzesia

Takie zadanie znajduje się w podstawie programowej matematyki:

> Bartek i Grześ zbierali kasztany. Bartek zebrał $n$ kasztanów, Grześ zebrał $7$ razy więcej. Następnie Grześ w drodze do domu zgubił $10$ kasztanów, a połowę pozostałych oddał Bartkowi. Ile kasztanów ma teraz Bartek, a ile ma Grześ?

Nie wiemy, ile to $n$. Dlatego odpowiedzią nie będzie jedna liczba, tylko dwa **wyrażenia** z literą $n$. Każde z nich to przepis: wstawiasz za $n$ dowolną liczbę zebranych kasztanów i od razu wiesz, ile kasztanów ma każdy z chłopców na końcu.

## Historia krok po kroku

Idź za treścią zdanie po zdaniu. Po każdym zdarzeniu zapisz, ile kasztanów ma Bartek, a ile Grześ.

```steps
title: Kto ile ma po każdym zdarzeniu?
steps:
  - icon: 🌰
    title: Zbieranie
    text: 'Bartek zebrał $n$ kasztanów. Grześ zebrał $7$ razy więcej, czyli $7 \cdot n = 7n$.'
  - title: Grześ gubi 10 kasztanów
    text: 'Grzesiowi ubywa $10$: ma teraz $7n - 10$. U Bartka nic się nie zmienia – nadal $n$.'
  - title: Połowa pozostałych
    text: 'Pozostałe kasztany Grzesia to $7n - 10$. Połowa z nich to $\frac{7n - 10}{2}$. Tyle Grześ oddaje Bartkowi.'
  - title: Grześ na końcu
    text: 'Grzesiowi zostaje druga połowa: $\frac{7n - 10}{2}$.'
  - title: Bartek na końcu
    text: 'Bartek miał $n$ i dostał $\frac{7n - 10}{2}$. Ma teraz $n + \frac{7n - 10}{2}$.'
done: Gotowe
```

Całą historię widać w jednej tabeli:

| zdarzenie | Bartek | Grześ |
|---|---|---|
| zebrali kasztany | $n$ | $7n$ |
| Grześ zgubił $10$ kasztanów | $n$ | $7n - 10$ |
| Grześ oddał połowę pozostałych | $n + \frac{7n - 10}{2}$ | $\frac{7n - 10}{2}$ |

Ostatni wiersz tabeli to już odpowiedź. Warto ją jednak uprościć, żeby łatwiej było z niej liczyć.

## Upraszczamy odpowiedź

Kreska ułamkowa oznacza tu dzielenie przez $2$. Każdy wyraz licznika dzielimy więc przez $2$ – tak samo jak przy mnożeniu sumy przez liczbę $\frac{1}{2}$.

```derivation
title: Grześ i Bartek – prostsze wyrażenia
parts:
  - label: 'Grześ'
    task: '\frac{7n - 10}{2}'
    idea: 'Dzielimy przez $2$ oba wyrazy licznika: $7n$ i $10$.'
    steps:
      - eq: '\frac{7n - 10}{2} = \frac{7n}{2} - \frac{10}{2} = 3{,}5n - 5'
    final: '\text{Grześ: } 3{,}5n - 5'
  - label: 'Bartek'
    task: 'n + \frac{7n - 10}{2}'
    idea: 'Połowa reszty Grzesia to już policzone $3{,}5n - 5$. Dodajemy ją do $n$ i redukujemy wyrazy podobne.'
    steps:
      - eq: 'n + \frac{7n - 10}{2} = n + 3{,}5n - 5'
        op: 'Redukujemy wyrazy podobne: $n + 3{,}5n$'
      - eq: 'n + 3{,}5n - 5 = 4{,}5n - 5'
    final: '\text{Bartek: } 4{,}5n - 5'
```

Wyrażenie dla Bartka można też zapisać jednym ułamkiem. Wystarczy zamienić $n$ na $\frac{2n}{2}$:

$$
n + \frac{7n - 10}{2} = \frac{2n + 7n - 10}{2} = \frac{9n - 10}{2}
$$

Oba zapisy są równe, bo $\frac{9n - 10}{2} = 4{,}5n - 5$.

```callout
kind: wskazowka
title: Kontrola sumy
text: 'Razem chłopcy mają $(4{,}5n - 5) + (3{,}5n - 5) = 8n - 10$. Tak musi być: zebrali $n + 7n = 8n$ kasztanów, a zginęło tylko $10$. Przekazywanie kasztanów z rąk do rąk nie zmienia ich łącznej liczby.'
```

## Sprawdzamy liczbami

Wyrażenie to przepis. Wstaw za $n$ liczbę i porównaj wynik z historią opowiedzianą na liczbach.

```scene
model: matematyka/wyrazenie-z-literami
title: Przepis na kasztany
caption: 'Wybierz chłopca i liczbę $n$. Maszyna wykonuje działania po kolei – tak jak w historii.'
height: 440
params: { tryb: maszyna, dzialania: 'n|*7 -10 :2', podpis: Grześ na końcu }
controls:
  - id: dzialania
    label: Wyrażenie
    type: choice
    options:
      - { value: 'n|*7 -10 :2', label: 'Grześ: (7n − 10) : 2' }
      - { value: 'n|*9 -10 :2', label: 'Bartek: (9n − 10) : 2' }
  - { id: x, label: Kasztany Bartka na początku (n), type: slider, min: 1, max: 20, step: 1, value: 10 }
steps:
  - title: Przepis Grzesia
    text: 'Maszyna robi z $n$ to samo, co historia: mnoży przez $7$ (zbieranie), odejmuje $10$ (zgubione), dzieli przez $2$ (oddana połowa).'
    state: { dzialania: 'n|*7 -10 :2', litera: true, podpis: Grześ na końcu }
    focus: dzialania
  - title: Bartek zebrał 10
    text: 'Dla $n = 10$: Grześ zebrał $70$, po zgubieniu miał $60$, połowę oddał – zostało mu $30$. Wzór daje to samo: $3{,}5 \cdot 10 - 5 = 30$.'
    state: { dzialania: 'n|*7 -10 :2', x: 10, podpis: Grześ na końcu }
    focus: wynik
  - title: Bartek dla n = 10
    text: 'Bartek miał $10$ i dostał $30$, więc ma $40$. Wzór: $\frac{9 \cdot 10 - 10}{2} = \frac{80}{2} = 40$. Razem $70$, czyli $80 - 10$.'
    state: { dzialania: 'n|*9 -10 :2', x: 10, podpis: Bartek na końcu }
    focus: wynik
  - title: Pół kasztana?
    text: 'Dla $n = 3$ Grześ ma po zgubieniu $11$ kasztanów, a połowa z $11$ to $5{,}5$. Kasztanów się nie przecina – ta wartość $n$ nie pasuje do historii.'
    state: { dzialania: 'n|*7 -10 :2', x: 3, podpis: Grześ na końcu }
    focus: wynik
  - title: Za mało, żeby zgubić
    text: 'Dla $n = 1$ Grześ zebrał tylko $7$ kasztanów – nie mógł zgubić $10$. Wyrażenie daje liczbę ujemną.'
    state: { dzialania: 'n|*7 -10 :2', x: 1, podpis: Grześ na końcu }
    focus: wynik
  - title: Twoja kolej
    text: 'Wybierz inne parzyste $n$, policz w zeszycie kasztany obu chłopców, a potem sprawdź maszyną.'
    state: { dzialania: 'n|*7 -10 :2', x: 8, podpis: Grześ na końcu }
parts:
  - id: pudelko
    name: Pudełko n
    text: 'Liczba kasztanów zebranych przez Bartka. Zamknięte pudełko to litera $n$, otwarte – konkretna liczba.'
  - id: dzialania
    name: Działania
    text: 'Kolejne zdarzenia historii jako działania: $\cdot 7$, $-10$, $:2$.'
  - id: wynik
    name: Wynik
    text: 'Wyrażenie, które powstało z działań, albo jego wartość dla wybranej liczby.'
```

## Kiedy historia ma sens?

Wyrażenie można policzyć dla każdej liczby $n$. Treść zadania ma jednak sens tylko dla niektórych.

- Grześ musi mieć co zgubić: $7n$ nie może być mniejsze od $10$. To znaczy, że $n \ge 2$.
- Liczba $7n - 10$ musi dzielić się przez $2$. Liczba $10$ jest parzysta, więc parzyste musi być $7n$, a to się zdarza tylko dla parzystego $n$.

Historia ma więc sens dla $n = 2, 4, 6, 8, \ldots$ Na przykład dla $n = 2$: Grześ zbiera $14$, gubi $10$, zostają mu $4$, oddaje $2$. Bartek ma $2 + 2 = 4$, a Grześ $2$. Wyrażenia dają to samo: $4{,}5 \cdot 2 - 5 = 4$ i $3{,}5 \cdot 2 - 5 = 2$.

```callout
kind: zapamietaj
title: Rozwiązanie w postaci wyrażenia
text: |-
  1. Nazwij literą liczbę, której nie znasz (często litera jest już w treści).
  2. Idź za treścią zdanie po zdaniu i zapisuj, ile jest czego po każdym zdarzeniu – najlepiej w tabeli.
  3. Odpowiedź z ostatniego wiersza uprość: opuść nawiasy, zredukuj wyrazy podobne.
  4. Sprawdź: podstaw liczbę i porównaj z historią, skontroluj sumę, zastanów się, dla jakich liczb treść ma sens.
```

## Ćwiczenia

```reveal
title: Zadanie 1 – kieszonkowe
prompt: 'Ola ma $x$ zł. Kuba ma o $15\ \text{zł}$ więcej niż Ola. Kuba wydał $\frac{1}{3}$ swoich pieniędzy, a Ola dostała od babci $20\ \text{zł}$. Ile pieniędzy ma teraz Kuba, a ile Ola?'
hint: 'Ułóż tabelę: Ola, Kuba. Kuba wydał trzecią część, więc zostały mu dwie trzecie tego, co miał.'
parts:
  - label: 'a) Ile ma Kuba?'
    task: '\text{Kuba na początku: } x + 15'
    idea: 'Na początku Kuba ma $x + 15$. Po wydaniu trzeciej części zostają mu dwie trzecie tej kwoty.'
    steps:
      - eq: '\frac{2}{3}(x + 15) = \frac{2}{3}x + \frac{2}{3} \cdot 15'
        op: 'Liczymy $\frac{2}{3} \cdot 15$'
      - eq: '\frac{2}{3}x + 10'
    final: '\text{Kuba: } \frac{2}{3}x + 10\ \text{zł}'
  - label: 'b) Ile ma Ola?'
    task: '\text{Ola na początku: } x'
    steps:
      - eq: 'x + 20'
    final: '\text{Ola: } x + 20\ \text{zł}'
result: 'Sprawdzenie dla $x = 30$: Kuba miał $45\ \text{zł}$, wydał $15\ \text{zł}$ i ma $30\ \text{zł}$; wzór: $\frac{2}{3} \cdot 30 + 10 = 30$. Ola ma $50\ \text{zł}$.'
```

```reveal
title: Zadanie 2 – za pięć lat
prompt: 'Zosia ma $z$ lat, a jej tata jest $3$ razy starszy. Ile lat będą mieli za $5$ lat? Ile lat będą mieli wtedy razem i o ile lat tata będzie starszy od Zosi?'
hint: 'Za $5$ lat każdemu przybywa $5$ lat – i Zosi, i tacie.'
parts:
  - label: 'a) Wiek za 5 lat'
    task: '\text{teraz: Zosia } z,\ \text{tata } 3z'
    steps:
      - eq: '\text{Zosia: } z + 5,\quad \text{tata: } 3z + 5'
    final: 'z + 5 \text{ i } 3z + 5'
  - label: 'b) Razem'
    task: '(z + 5) + (3z + 5)'
    steps:
      - eq: '(z + 5) + (3z + 5) = 4z + 10'
    final: '\text{razem: } 4z + 10 \text{ lat}'
  - label: 'c) Różnica'
    task: '(3z + 5) - (z + 5)'
    idea: 'Odejmujemy całe wyrażenie, więc minus przed nawiasem zmienia znaki obu wyrazów.'
    steps:
      - eq: '(3z + 5) - (z + 5) = 3z + 5 - z - 5 = 2z'
    final: '\text{tata jest starszy o } 2z \text{ lat}'
result: 'Różnica wieku nie zależy od tego, ile lat minie – za $5$ lat i za $20$ lat wynosi $2z$.'
```

```reveal
title: Zadanie 3 – płot z bramą
prompt: 'Działka ma kształt prostokąta o szerokości $s$ metrów i długości dwa razy większej. Wokół całej działki stawiamy płot, ale zostawiamy miejsce na bramę szerokości $3\ \text{m}$. Ile metrów płotu potrzeba?'
hint: 'Najpierw zapisz obwód prostokąta, potem odejmij szerokość bramy.'
idea: 'Boki działki to $s$ i $2s$. Płot biegnie po obwodzie, tylko w miejscu bramy go nie ma.'
steps:
  - eq: '2 \cdot s + 2 \cdot 2s = 2s + 4s = 6s'
    op: 'Odejmujemy bramę'
  - eq: '6s - 3'
final: '\text{płot: } 6s - 3 \text{ metrów}'
result: 'Dla $s = 10$: działka ma wymiary $10\ \text{m}$ na $20\ \text{m}$, obwód $60\ \text{m}$, a płotu potrzeba $57\ \text{m}$. Wzór: $6 \cdot 10 - 3 = 57$.'
```

## Sprawdź się

```quiz
title: Odpowiedź w postaci wyrażenia
questions:
  - question: 'Ania ma $a$ naklejek, a Ewa $4$ razy więcej. Ewa dała Ani $6$ naklejek. Ile naklejek ma teraz Ewa?'
    options:
      - text: '$4a - 6$'
        correct: true
      - text: '$4a + 6$'
        feedback: 'Ewa naklejki oddała, więc jej ubyło.'
      - text: '$4(a - 6)$'
        feedback: 'Ewa oddała $6$ naklejek, a nie $6$ z każdej czwórki. Nawias zmienia sens: $4(a - 6) = 4a - 24$.'
      - text: '$a + 6$'
        feedback: 'Tyle ma teraz Ania.'
  - question: 'W tej samej historii: ile naklejek mają razem obie dziewczynki?'
    options:
      - text: '$5a$'
        correct: true
      - text: '$5a - 6$'
        feedback: 'Naklejki przeszły od Ewy do Ani – żadna nie zginęła. $(a + 6) + (4a - 6) = 5a$.'
      - text: '$5a + 12$'
        feedback: 'Naklejki tylko przeszły od Ewy do Ani – nie przybyło żadnej.'
      - text: '$4a$'
        feedback: 'Tyle miała na początku sama Ewa. Dodaj naklejki Ani.'
    explanation: '$(a + 6) + (4a - 6) = 5a$. Tyle miały na początku: $a + 4a$.'
  - question: 'Ile kasztanów ma na końcu Grześ, jeśli Bartek zebrał $n = 6$ kasztanów?'
    options:
      - text: '$16$'
        correct: true
      - text: '$32$'
        feedback: 'To kasztany Grzesia po zgubieniu. Połowę z nich oddał.'
      - text: '$21$'
        feedback: 'To $3{,}5 \cdot 6$. Zabrakło odjęcia $5$.'
      - text: '$11$'
        feedback: 'Od $3{,}5 \cdot 6$ odjęto $10$ zamiast $5$. Połowa z $10$ to $5$.'
    explanation: '$\frac{7 \cdot 6 - 10}{2} = \frac{32}{2} = 16$, a także $3{,}5 \cdot 6 - 5 = 21 - 5 = 16$.'
  - question: 'Które wyrażenie jest równe $n + \frac{7n - 10}{2}$?'
    options:
      - text: '$4{,}5n - 5$'
        correct: true
      - text: '$4n - 5$'
        feedback: 'Tak wyjdzie, gdy podzielimy przez $2$ także samo $n$: $\frac{n + 7n - 10}{2}$. Ale $n$ stoi przed ułamkiem, a nie w liczniku.'
      - text: '$8n - 10$'
        feedback: 'To wszystkie kasztany obu chłopców razem.'
      - text: '$4{,}5n - 10$'
        feedback: 'Połowa z $10$ to $5$ – dzielimy przez $2$ oba wyrazy licznika.'
  - question: 'Dla której liczby $n$ historia o kasztanach nie ma sensu?'
    options:
      - text: '$n = 5$'
        correct: true
      - text: '$n = 2$'
        feedback: 'Grześ zbiera $14$, gubi $10$, zostają $4$, oddaje $2$. Wszystko się zgadza.'
      - text: '$n = 4$'
        feedback: 'Grześ zbiera $28$, gubi $10$, zostaje $18$, oddaje $9$. Wszystko się zgadza.'
      - text: '$n = 10$'
        feedback: 'Grześ zbiera $70$, gubi $10$, zostaje $60$, oddaje $30$. Wszystko się zgadza.'
    explanation: 'Dla $n = 5$ Grześ po zgubieniu ma $35 - 10 = 25$ kasztanów, a połowa z $25$ to $12{,}5$.'
```

## Podsumowanie

- Gdy w zadaniu występuje litera, odpowiedzią jest **wyrażenie algebraiczne** – przepis, który dla każdej wartości litery daje wynik.
- Wyrażenia budujemy, idąc za treścią zdanie po zdaniu; pomaga tabela „kto ile ma po każdym zdarzeniu”.
- Odpowiedź upraszczamy: $n + \frac{7n - 10}{2} = 4{,}5n - 5$.
- Wyrażenie sprawdzamy, podstawiając liczbę i kontrolując sumę. Ustalamy też, dla jakich liczb treść zadania ma sens.
