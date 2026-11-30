---
title: "Logarytm: odwrotne pytanie o potęgę"
requirements: ["I.3"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, czym jest logarytm i dlaczego służy do zapisywania bardzo rozpiętych skal w przyrodzie,
  - obliczysz logarytmy o podstawie będącej liczbą naturalną bezpośrednio z definicji,
  - uzasadnisz założenia definicji logarytmu,
  - oszacujesz wartość logarytmu na osi liczbowej.
keywords: [logarytm, podstawa logarytmu, liczba logarytmowana, wykładnik, skala logarytmiczna, potęgowanie]
---

## Po co wymyślono logarytmy?

```callout
kind: wskazowka
title: Potrzebujesz szybkiego przypomnienia potęg albo symboli?
text: 'Logarytm opiera się w całości na potęgach (także o wykładnikach ujemnych i ułamkowych) oraz zapisie równoważności $\iff$. Jeśli coś z tego budzi niepokój, zajrzyj na chwilę do [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki) albo do [Słownika dziwnych znaków we wzorach](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory) – po to właśnie są!'
```

Szept w cichym pokoju ma natężenie dźwięku około $100$ razy większe od progu słyszalności. Zwykła rozmowa jest już milion razy silniejsza, a startujący odrzutowiec ma natężenie aż bilion ($10^{12}$) razy większe. Gdyby na skali głośności zaznaczać te liczby liniowo, to odległość między szeptem a rozmową zniknęłaby pod grubością jednej kreski.

Zamiast pisać długie łańcuchy zer ($100$, $1\,000\,000$, $1\,000\,000\,000\,000$), naukowcy i inżynierowie wolą pytać o sam **wykładnik potęgi dziesiątki**: $2$, $6$, $12$. Dokładnie tym zajmuje się **logarytm**. Dzięki niemu działają skala głośności w decybelach, skala pH w chemii, skala trzęsień ziemi oraz taśma widma elektromagnetycznego w fizyce.

```scene
model: matematyka/skala-logarytmiczna
title: Ta sama głośność na dwóch skalach
caption: Przełącz skalę i patrz, gdzie lądują źródła dźwięku. Suwak przesuwa liczbę b po osi.
height: 440
controls:
  - id: skala
    label: Skala
    type: choice
    value: liniowa
    options:
      - { value: liniowa, label: zwykła }
      - { value: logarytmiczna, label: logarytmiczna }
  - { id: b, label: Pokaż liczbę b, type: toggle }
  - { id: w, label: Położenie b (log b), type: slider, min: 0, max: 12, step: 0.1, value: 4.7 }
steps:
  - title: Zwykła skala
    text: 'Na zwykłej osi odległość od zera jest proporcjonalna do liczby. Odrzutowiec ląduje na samym końcu, a cała reszta zlewa się przy zerze.'
    focus: odrzutowiec
    state: { skala: liniowa, b: false }
  - title: Szept i rozmowa w jednej kresce
    text: 'Rozmowa ($10^6$) jest milion razy słabsza od odrzutowca ($10^{12}$). Na tej osi od zera dzieli ją milionowa część drogi – mniej niż grubość kreski.'
    focus: rozmowa
    state: { skala: liniowa }
  - title: Każda działka to ×10
    text: 'Na skali logarytmicznej kolejna działka nie dodaje, tylko **mnoży przez 10**. Teraz wszystkie źródła mają swoje miejsce.'
    focus: dzialka
    state: { skala: logarytmiczna }
  - title: Numer działki to logarytm
    text: 'Rozmowa stoi na działce numer $6$, bo $10^6$. To właśnie $\log 10^6 = 6$ – położenie liczby na tej skali to jej logarytm.'
    focus: rozmowa
    state: { skala: logarytmiczna }
  - title: Liczba między działkami
    text: 'Liczba $b \approx 50\,000$ leży między $10^4$ a $10^5$, więc $4 < \log b < 5$. Przesuń suwak i sprawdź inne liczby.'
    focus: liczba-b
    state: { skala: logarytmiczna, b: true, w: 4.7 }
parts:
  - id: os
    name: Oś
    text: 'Ta sama oś, dwa sposoby rozmieszczania liczb: zwykły (dodawanie) i logarytmiczny (mnożenie).'
  - id: szept
    name: Szept
    text: 'Około $100 = 10^2$ razy więcej niż próg słyszalności – czyli $20$ decybeli.'
  - id: rozmowa
    name: Rozmowa
    text: 'Około $10^6$ razy więcej niż próg słyszalności – $60$ decybeli.'
  - id: odrzutowiec
    name: Odrzutowiec
    text: 'Około $10^{12}$ razy więcej niż próg słyszalności – $120$ decybeli. Decybele to dziesięć razy logarytm.'
  - id: dzialka
    name: 'Działka: ×10'
    text: 'Krok w prawo o jedną działkę mnoży liczbę przez $10$ i zwiększa logarytm o $1$.'
  - id: liczba-b
    name: Liczba b
    text: 'Jej położenie na skali logarytmicznej to $\log b$. Wystarczy sprawdzić, między którymi potęgami dziesiątki leży.'
```

## Trzy pytania o tę samą równość

Spójrz na bardzo prostą równość z potęgą:

$$
2^3 = 8
$$

W tej równości występują trzy liczby: podstawa ($2$), wykładnik ($3$) oraz wynik ($8$). W zależności od tego, którą z tych trzech liczb zakryjemy, dostajemy inne działanie matematyczne:

```steps
title: Potęgowanie, pierwiastkowanie i logarytmowanie
steps:
  - icon: ⬆️
    title: 'Zakrywamy wynik: $2^3 = \;?$'
    text: 'Pytamy, jaki jest wynik potęgowania. To zwykłe **potęgowanie**, które znasz od dawna: $2^3 = 8$.'
  - icon: √
    title: 'Zakrywamy podstawę: $?^3 = 8$'
    text: 'Pytamy, jaką liczbę trzeba podnieść do trzeciej potęgi, żeby dostać $8$. To **pierwiastkowanie**: $\sqrt[3]{8} = 2$.'
  - icon: 🔍
    title: 'Zakrywamy wykładnik: $2^? = 8$'
    text: |
      Pytamy, **do której potęgi** trzeba podnieść podstawę $2$, żeby otrzymać $8$. Właśnie to pytanie zapisujemy jako **logarytm**:

      $$
      \log_2 8 = 3
      $$

      Czytamy: „logarytm przy podstawie $2$ z liczby $8$ jest równy $3$”.
  - title: Najprostsza intuicja
    text: '**Logarytm to po prostu szukany wykładnik.** Kiedy widzisz zapis $\log_a b$, natychmiast tłumacz go sobie w myślach na pytanie: „Do jakiej potęgi muszę podnieść $a$, żeby dostać $b$?”'
done: To naprawdę aż takie proste!
```

```callout
kind: definicja
title: Definicja logarytmu
text: |
  Dla podstawy $a > 0$, $a \neq 1$ oraz liczby logarytmowanej $b > 0$ zapisujemy:

  $$
  \log_a b = c \iff a^c = b
  $$

  Logarytm dziesiętny (przy podstawie $10$) często zapisuje się krótko bez podstawy: zamiast $\log_{10} 1000$ piszemy po prostu $\log 1000 = 3$.
```

## Dlaczego w definicji są warunki a > 0, a ≠ 1 oraz b > 0?

Te trzy ograniczenia nie są przypadkowym zbiorem zakazów. Każde z nich chroni nas przed pytaniem, na które nie ma jednej sensownej odpowiedzi:

- **Dlaczego $b > 0$?** Jeżeli podstawa $a$ jest dodatnia (na przykład $a = 2$), to każda potęga $2^c$ jest zawsze liczbą dodatnią, niezależnie od tego, czy wykładnik $c$ jest dodatni, zerowy czy ujemny ($2^{-100}$ jest malutkie, ale wciąż większe od zera). Dlatego równania $2^c = 0$ oraz $2^c = -8$ nie mają żadnego rozwiązania.
- **Dlaczego $a \neq 1$?** Liczba $1$ podniesiona do dowolnej potęgi zawsze daje $1$. Pytanie $\log_1 5$ („do jakiej potęgi podnieść $1$, żeby dostać $5$?”) nie ma odpowiedzi, a pytanie $\log_1 1$ ma nieskończenie wiele odpowiedzi naraz.
- **Dlaczego $a > 0$?** Dla $a = 0$ każda dodatnia potęga daje $0$ (więc pytanie $\log_0 5$ nie ma odpowiedzi), a przy podstawie ujemnej potęgi o wykładnikach ułamkowych (np. $(-2)^{\frac{1}{2}} = \sqrt{-2}$) przestają istnieć w liczbach rzeczywistych.

## Od rachunków w pamięci po ułamki i wykładniki ujemne

Sprawdź na konkretnych przykładach, jak płynnie definicja logarytmu łączy się z lekcją o potęgach:

| logarytm | pytanie w myślach | wynik | uzasadnienie |
|---|---|---|---|
| $\log_2 32$ | Do jakiej potęgi podnieść $2$, żeby dostać $32$? | $5$ | $2^5 = 32$ |
| $\log_5 1$ | Do jakiej potęgi podnieść $5$, żeby dostać $1$? | $0$ | $5^0 = 1$ (dla każdej podstawy $\log_a 1 = 0$) |
| $\log_7 7$ | Do jakiej potęgi podnieść $7$, żeby dostać $7$? | $1$ | $7^1 = 7$ (dla każdej podstawy $\log_a a = 1$) |
| $\log_3 \frac{1}{9}$ | Do jakiej potęgi podnieść $3$, żeby dostać $\frac{1}{9}$? | $-2$ | $3^{-2} = \frac{1}{9}$ |
| $\log_4 2$ | Do jakiej potęgi podnieść $4$, żeby dostać $2$? | $\frac{1}{2}$ | $\sqrt{4} = 2$, czyli $4^{\frac{1}{2}} = 2$ |
| $\log_2 \sqrt[3]{4}$ | Do jakiej potęgi podnieść $2$, żeby dostać $2^{\frac{2}{3}}$? | $\frac{2}{3}$ | $2^{\frac{2}{3}} = \sqrt[3]{4}$ (zobacz kroki poniżej) |

```derivation
title: 'Przykład – Jak obliczyć logarytm z pierwiastka ($\log_2 \sqrt[3]{4}$)?'
intro: 'Gdy w liczbie logarytmowanej pojawia się pierwiastek, zamieniamy ją na potęgę o tej samej podstawie co podstawa logarytmu.'
steps:
  - label: 'Krok 1 – Zapisanie liczby $4$ jako potęgi dwójki'
    eq: '\sqrt[3]{4}'
    op: 'Podstawiamy $4 = 2^2$'
    why: 'Podstawą logarytmu jest $2$, więc chcemy wyrazić liczbę logarytmowaną wyłącznie jako potęgę dwójki.'
  - eq: '\sqrt[3]{2^2}'
    op: 'Zamieniamy pierwiastek na wykładnik ułamkowy'
    why: 'Korzystamy ze wzoru $\sqrt[n]{a^m} = a^{\frac{m}{n}}$ – stopień pierwiastka trafia do mianownika wykładnika.'
  - eq: '2^{\frac{2}{3}}'
    op: 'Odczytujemy wynik logarytmu bezpośrednio z definicji'
    why: 'Pytanie „do jakiej potęgi podnieść $2$, aby dostać $2^{\frac{2}{3}}$?” ma teraz natychmiastową odpowiedź.'
  - label: 'Krok 2 – Wynik'
    eq: '\log_2 \sqrt[3]{4} = \frac{2}{3}'
result: 'Wartość wyrażenia $\log_2 \sqrt[3]{4}$ wynosi $\frac{2}{3}$.'
```

## Gdzie leży logarytm na osi liczbowej?

Ćwiczenie na wyczucie wielkości: oblicz w pamięci wartość logarytmu i wskaż ją dokładnie na osi liczbowej.

```numberline
task: 'Zaznacz na osi liczbowej wartość wyrażenia $\log_2 \frac{1}{4}$.'
min: -3
max: 3
subdivisions: 2
target: -2
tolerance: 0.05
```

```numberline
task: 'Zaznacz na osi liczbowej wartość wyrażenia $\log_9 3$.'
min: -1
max: 2
subdivisions: 4
target: 0.5
tolerance: 0.05
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Szukanie liczby logarytmowanej'
prompt: 'Dla jakiej liczby $x$ prawdziwa jest równość $\log_3 x = -2$?'
hint: 'Zamień zapis logarytmiczny na równoważny zapis potęgowy zgodnie z definicją $\log_a b = c \iff a^c = b$.'
steps:
  - label: 'Krok 1 – Zastosowanie definicji logarytmu'
    eq: '\log_3 x = -2'
    op: 'Zamieniamy równanie logarytmiczne na zapis potęgowy'
    why: 'Z definicji $\log_a b = c \iff a^c = b$ podstawa $3$ podniesiona do wykładnika $-2$ daje liczbę logarytmowaną $x$.'
  - eq: 'x = 3^{-2}'
    op: 'Stosujemy definicję potęgi o wykładniku ujemnym $a^{-n} = \frac{1}{a^n}$'
    why: 'Minus w wykładniku odwraca podstawę, a nie zmienia znaku liczby na ujemny.'
  - label: 'Krok 2 – Obliczenie potęgi'
    eq: 'x = \frac{1}{3^2}'
    op: 'Obliczamy $3^2$ w mianowniku'
    why: 'Kwadrat trójki wynosi $9$.'
  - eq: 'x = \frac{1}{9}'
result: 'Szukaną liczbą jest $x = \frac{1}{9}$ (spełnia warunek $x > 0$ z definicji logarytmu).'
```

```reveal
title: 'Zadanie 2: Szacowanie między kolejnymi liczbami całkowitymi'
prompt: 'Między jakimi dwiema kolejnymi liczbami całkowitymi leży liczba $\log_2 50$?'
hint: 'Wypisz kolejne potęgi liczby $2$ i znajdź dwie sąsiednie, pomiędzy którymi mieści się liczba $50$.'
steps:
  - label: 'Krok 1 – Sąsiednie potęgi dwójki'
    text: 'Szukamy dwóch kolejnych potęg podstawy $2$, pomiędzy którymi leży liczba $50$.'
    eq: '2^5 = 32 \quad \text{oraz} \quad 2^6 = 64'
    op: 'Zapisujemy podwójną nierówność dla liczby $50$'
    why: 'Ponieważ $32 < 50 < 64$, szukany wykładnik musi leżeć między $5$ a $6$.'
  - label: 'Krok 2 – Przejście do logarytmów'
    eq: '2^5 < 50 < 2^6'
    op: 'Odczytujemy oszacowanie dla $\log_2 50$'
    why: 'Dla podstawy $2 > 1$ większa liczba logarytmowana oznacza większy logarytm, więc zwrot nierówności pozostaje ten sam.'
  - eq: '5 < \log_2 50 < 6'
result: 'Liczba $\log_2 50$ leży między kolejnymi liczbami całkowitymi $5$ oraz $6$.'
```

## Fiszki i sprawdzenie wiedzy

```flashcards
title: Zapamiętaj na całe liceum
cards:
  - { front: '$\log_a 1 = ?$', back: '$0$, ponieważ $a^0 = 1$ dla każdej dozwolonej podstawy $a$.' }
  - { front: '$\log_a a = ?$', back: '$1$, ponieważ $a^1 = a$.' }
  - { front: '$\log_a (a^k) = ?$', back: '$k$ – pytanie brzmi: do jakiej potęgi podnieść $a$, żeby dostać $a^k$? Oczywiście do potęgi $k$!' }
  - { front: 'Jaki znak ma $\log_2 \frac{1}{100}$?', back: 'Ujemny, ponieważ potęga o podstawie większej od $1$ daje ułamek mniejszy od $1$ tylko przy ujemnym wykładniku.' }
```

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi $\log_3 81$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$27$'
        feedback: 'Logarytm to nie dzielenie! Pytamy o wykładnik: $3^4 = 81$, więc $\log_3 81 = 4$.'
      - text: '$3$'
  - question: 'Ile wynosi $\log_{10} 0{,}001$?'
    options:
      - text: '$-3$'
        correct: true
      - text: '$3$'
        feedback: '$10^3 = 1000$, natomiast $0{,}001$ to jedna tysięczna, czyli $10^{-3}$, więc logarytm wynosi $-3$.'
      - text: '$\frac{1}{3}$'
  - question: 'Który z poniższych zapisów **nie ma sensu** w zbiorze liczb rzeczywistych?'
    options:
      - text: '$\log_2 (-4)$'
        correct: true
      - text: '$\log_2 \frac{1}{4}$'
        feedback: 'Ten logarytm jak najbardziej istnieje i wynosi $-2$, bo $2^{-2} = \frac{1}{4}$.'
      - text: '$\log_5 1$'
        feedback: 'Ten logarytm istnieje i wynosi $0$, bo $5^0 = 1$.'
    explanation: 'Liczba logarytmowana musi być ściśle dodatnia, bo żadna potęga liczby dodatniej $2$ nie da wyniku ujemnego.'
  - question: 'Ile wynosi $\log_8 2$?'
    options:
      - text: '$\frac{1}{3}$'
        correct: true
      - text: '$3$'
        feedback: '$8^3 = 512$, a nie $2$. Pierwiastek sześcienny z $8$ wynosi $2$, czyli $8^{\frac{1}{3}} = 2$, więc $\log_8 2 = \frac{1}{3}$.'
      - text: '$-3$'
```

## Podsumowanie

- **Logarytm $\log_a b$** to odpowiedź na jedno proste pytanie: „Do jakiej potęgi trzeba podnieść podstawę $a$, aby otrzymać liczbę $b$?” ($\log_a b = c \iff a^c = b$).
- W definicji logarytmu zawsze muszą być spełnione trzy warunki: $a > 0$, $a \neq 1$ oraz $b > 0$.
- Wartości $\log_a 1 = 0$ oraz $\log_a a = 1$ obowiązują dla każdej poprawnej podstawy.
- Ujemny wynik logarytmu przy podstawie naturalnej $a \ge 2$ oznacza po prostu, że liczba logarytmowana jest ułamkiem między $0$ a $1$ (na przykład $\log_2 \frac{1}{8} = -3$).
