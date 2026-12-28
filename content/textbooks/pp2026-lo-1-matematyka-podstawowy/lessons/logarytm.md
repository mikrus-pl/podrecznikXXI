---
title: "Logarytm: odwrotne pytanie o potęgę"
requirements: ["I.1", "I.9"]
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

W przyrodzie i technice wielkości potrafią różnić się o miliardy razy. Szept ma **natężenie dźwięku** (czyli ilość energii fali dźwiękowej docierającej do ucha) około $100$ razy większe niż **próg słyszalności** (najcichszy dźwięk, jaki rejestruje ludzkie ucho). Rozmowa jest już milion ($10^6$) razy silniejsza, a startujący odrzutowiec – bilion ($10^{12}$) razy silniejszy.

Gdyby zaznaczyć te liczby na **skali liniowej** (zwykłej osi, na której równe odstępy oznaczają dodawanie tej samej liczby), szept i rozmowa zlałyby się w jedną kreskę przy zerze. Zamiast pisać łańcuchy zer ($10^2$, $10^6$, $10^{12}$), wygodniej pytać o sam **wykładnik potęgi** ($2$, $6$, $12$). Właśnie tym zajmuje się **logarytm** – pojęcie, które odblokowuje zrozumienie głośności w decybelach, chemii (pH) i siły trzęsień ziemi.

```recap
title: Zanim zaczniesz – na czym opiera się logarytm
prompt: Logarytm jest bezpośrednio związany z potęgami oraz znakiem równoważności. Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć te podstawy.
tabs:
  - label: Potęgi o różnych wykładnikach
    text: 'Pamiętaj kluczowe wzory: $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ (minus w wykładniku odwraca liczbę, nie zmienia znaku!) oraz $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ (stopień pierwiastka trafia do mianownika wykładnika).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Podstawa, wykładnik i pierwiastek
    text: 'W zapisie $a^c = b$ liczba $a$ to **podstawa**, $c$ to **wykładnik**, a $b$ to wynik potęgowania. Pierwiastek szuka podstawy, a logarytm – wykładnika.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz podstawy potęg i pierwiastków
  - label: Znak równoważności i nierówności
    text: 'Symbol $\iff$ czytamy „wtedy i tylko wtedy, gdy” – oznacza, że oba zapisy po lewej i prawej stronie znaczą dokładnie to samo. Znak $\neq$ oznacza „jest różne od”.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
```

## Trzy pytania o tę samą równość

Zanim przejdziemy do skal w nauce, poznaj prostą ideę logarytmu na jednej krótkiej równości z potęgą:

$$
2^3 = 8
$$

W tej równości występują trzy liczby: **podstawa** ($2$), **wykładnik** ($3$) oraz wynik ($8$). Zależnie od tego, którą liczbę zakryjemy, dostajemy inne działanie:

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
      Pytamy, **do której potęgi** trzeba podnieść podstawę $2$, żeby otrzymać $8$. To pytanie zapisujemy jako **logarytm**:

      $$
      \log_2 8 = 3
      $$

      Czytamy: „logarytm przy podstawie $2$ z liczby $8$ jest równy $3$”.
  - title: Czym logarytm jest, a czym NIE jest
    text: '**Logarytm to zawsze szukany wykładnik** – a **nie** dzielenie ($8 : 2 = 4$, tymczasem $\log_2 8 = 3$). Zapis $\log_a b$ tłumacz od razu na pytanie: „Do jakiej potęgi podnieść $a$, żeby dostać $b$?”'
done: To naprawdę aż takie proste!
```

```callout
kind: definicja
title: Definicja logarytmu
text: |
  Dla **podstawy logarytmu** $a > 0$ i $a \neq 1$ oraz **liczby logarytmowanej** $b > 0$ (liczby, z której liczymy logarytm) zapisujemy:

  $$
  \log_a b = c \iff a^c = b
  $$

  Znak $\iff$ oznacza równoważność (oba zapisy mówią to samo). **Logarytm dziesiętny** (przy podstawie $10$) zapisuje się krótko bez podstawy: zamiast $\log_{10} 1000$ piszemy po prostu $\log 1000 = 3$.
```

## Skala logarytmiczna: logarytm w przyrodzie i nauce

Kiedy znasz już pojęcie logarytmu, możesz zrozumieć narzędzie zbudowane na nim – **skalę logarytmiczną**. Zamiast nanosić na oś samą liczbę (np. $10^6$), zaznaczamy jej logarytm dziesiętny (czyli $6$). Dzięki temu każdy krok o jedną działkę w prawo **mnoży** wielkość przez $10$, a nie dodaje stałą liczbę.

Na tej samej idei opierają się trzy słynne skale w nauce:

- **Decybele w akustyce** (nauce o dźwięku): mierzą głośność za pomocą logarytmu natężenia dźwięku – wzrost o $10$ decybeli to dźwięk $10$ razy silniejszy.

- **Skala pH w chemii**: określa kwasowość roztworu – różnica o $1$ punkt pH to $10$-krotna różnica kwasowości.

- **Magnituda w sejsmologii** (nauce o trzęsieniach ziemi): opisuje siłę wstrząsu – wzrost magnitudy o $1$ oznacza falę o $10$ razy większej amplitudzie (i ponad $30$ razy większej energii).

Zobacz na interaktywnej osi, jak skala logarytmiczna porządkuje głośność z naszego wstępu:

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

## Dlaczego w definicji są warunki a > 0, a ≠ 1 oraz b > 0?

Te trzy ograniczenia nie są przypadkowym zbiorem zakazów. Każde z nich chroni przed pytaniem, na które nie ma jednej sensownej odpowiedzi w **liczbach rzeczywistych** (wszystkich liczbach na osi liczbowej):

- **Dlaczego $b > 0$?** Dla dodatniej podstawy (np. $a = 2$) każda potęga $2^c$ jest zawsze dodatnia – nawet $2^{-100}$ jest malutkim ułamkiem większym od zera. Dlatego równania $2^c = 0$ oraz $2^c = -8$ nie mają żadnego rozwiązania.

- **Dlaczego $a \neq 1$?** Liczba $1$ podniesiona do dowolnej potęgi zawsze daje $1$. Pytanie $\log_1 5$ nie ma żadnej odpowiedzi, a pytanie $\log_1 1$ ma ich nieskończenie wiele naraz.

- **Dlaczego $a > 0$?** Dla $a = 0$ każda dodatnia potęga daje $0$, więc pytanie $\log_0 5$ nie ma odpowiedzi. Z kolei dla podstawy ujemnej potęgi o wykładniku ułamkowym (np. $(-2)^{\frac{1}{2}} = \sqrt{-2}$) nie istnieją w liczbach rzeczywistych.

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
title: 'Przykład – logarytm z pierwiastka'
task: '\log_2 \sqrt[3]{4}'
idea: 'Logarytm $\log_2 b$ odpowiada na pytanie: do jakiej potęgi trzeba podnieść $2$, żeby dostać $b$? Zapisujemy więc $\sqrt[3]{4}$ jako potęgę dwójki – wtedy odpowiedź można odczytać z wykładnika.'
steps:
  - eq: '\sqrt[3]{4}'
    op: 'Zapisujemy $4 = 2^2$'
    why: 'Podstawą logarytmu jest $2$, więc liczbę pod logarytmem budujemy z samych dwójek: $2 \cdot 2 = 4$.'
  - eq: '\sqrt[3]{4} = \sqrt[3]{2^2}'
    op: 'Pierwiastek trzeciego stopnia zapisujemy jako potęgę $\frac{1}{3}$'
    why: '$\sqrt[3]{a}$ to liczba, która wzięta trzy razy jako czynnik daje $a$. Tak samo zachowuje się $a^{\frac{1}{3}}$: $a^{\frac{1}{3}} \cdot a^{\frac{1}{3}} \cdot a^{\frac{1}{3}} = a^{\frac{1}{3} + \frac{1}{3} + \frac{1}{3}} = a^1$.'
  - eq: '\sqrt[3]{4} = \left(2^2\right)^{\frac{1}{3}}'
    op: 'Potęga potęgi: mnożymy wykładniki, $2 \cdot \frac{1}{3} = \frac{2}{3}$'
    why: 'Prawo $(a^x)^y = a^{x \cdot y}$. Z niego bierze się ogólny wzór $\sqrt[n]{a^m} = a^{\frac{m}{n}}$ – stopień pierwiastka trafia do mianownika wykładnika.'
  - eq: '\sqrt[3]{4} = 2^{\frac{2}{3}}'
    op: 'Odczytujemy logarytm z definicji'
    why: 'Pytanie „do jakiej potęgi podnieść $2$, żeby dostać $2^{\frac{2}{3}}$?” ma teraz odpowiedź na widoku: do potęgi $\frac{2}{3}$.'
final: '\log_2 \sqrt[3]{4} = \frac{2}{3}'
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
idea: 'Logarytm to wykładnik: zapis $\log_3 x = -2$ mówi, że $3$ podniesione do potęgi $-2$ daje $x$. Zamieniamy więc zapis logarytmiczny na potęgowy i liczymy tę potęgę.'
steps:
  - eq: '\log_3 x = -2'
    op: 'Zamieniamy na zapis potęgowy'
    why: 'Definicja: $\log_a b = c \iff a^c = b$. Podstawa ($3$) podniesiona do wyniku logarytmu ($-2$) daje liczbę logarytmowaną ($x$).'
  - eq: 'x = 3^{-2}'
    op: 'Ujemny wykładnik: $a^{-n} = \frac{1}{a^n}$'
    why: 'Minus w wykładniku nie robi liczby ujemnej – oznacza odwrotność. Widać to na schodkach: $3^1 = 3$, $3^0 = 1$, $3^{-1} = \frac{1}{3}$ – każdy krok w dół wykładnika to dzielenie przez $3$, więc $3^{-2} = \frac{1}{3 \cdot 3}$.'
  - eq: 'x = \frac{1}{3^2}'
    op: 'Liczymy $3^2 = 9$'
final: 'x = \frac{1}{9}'
result: 'Szukaną liczbą jest $x = \frac{1}{9}$ – jest dodatnia, tak jak wymaga definicja logarytmu ($x > 0$).'
```

```reveal
title: 'Zadanie 2: Szacowanie między kolejnymi liczbami całkowitymi'
prompt: 'Między jakimi dwiema kolejnymi liczbami całkowitymi leży liczba $\log_2 50$?'
hint: 'Wypisz kolejne potęgi liczby $2$ i znajdź dwie sąsiednie, pomiędzy którymi mieści się liczba $50$.'
idea: '$\log_2 50$ to wykładnik, do którego trzeba podnieść $2$, żeby dostać $50$. Szukamy dwóch sąsiednich potęg dwójki, między którymi leży $50$ – szukany wykładnik leży wtedy między ich wykładnikami.'
steps:
  - eq: '2^5 = 32, \qquad 2^6 = 64'
    op: 'Umieszczamy $50$ między tymi potęgami'
    why: 'Kolejne potęgi dwójki to $2, 4, 8, 16, 32, 64, \ldots$ – każda dwa razy większa od poprzedniej. Liczba $50$ jest większa od $32$, ale mniejsza od $64$.'
  - eq: '2^5 < 50 < 2^6'
    op: 'Przechodzimy do wykładników – kierunek nierówności zostaje'
    why: 'Przy podstawie $2 > 1$ potęga rośnie razem z wykładnikiem: większy wykładnik to większa liczba – i odwrotnie. Skoro $50$ leży między $2^5$ a $2^6$, to wykładnik dający $50$ leży między $5$ a $6$.'
final: '5 < \log_2 50 < 6'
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

- **Logarytm $\log_a b$** odpowiada na pytanie: „Do jakiej potęgi podnieść podstawę $a$, aby otrzymać $b$?” ($\log_a b = c \iff a^c = b$).
- Definicja logarytmu zawsze wymaga trzech warunków: $a > 0$, $a \neq 1$ oraz $b > 0$.

- Dla każdej poprawnej podstawy zachodzą równości $\log_a 1 = 0$ oraz $\log_a a = 1$.
- Ujemny wynik logarytmu przy podstawie $a \ge 2$ oznacza, że liczba logarytmowana jest ułamkiem między $0$ a $1$ (np. $\log_2 \frac{1}{8} = -3$).
