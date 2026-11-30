---
title: 'Sprawdzian: równania pierwszego stopnia'
requirements: ["kl7-8.2.9", "kl7-8.2.10", "kl7-8.2.11", "kl7-8.2.12"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie sprawdzisz opanowanie sprawdzania i rozwiązywania równań pierwszego stopnia oraz równań do nich sprowadzalnych,'
  - 'rozwiążesz przekrojowe zadania tekstowe z jedną oraz z dwiema niewiadomymi,'
  - 'zidentyfikujesz ewentualne braki i wrócisz dokładnie do tej lekcji, którą warto powtórzyć.'
keywords: [sprawdzian, równania, zadania tekstowe, metoda równoważna, metoda podstawiania, ocena postępów]
---

## Zanim zaczniesz sprawdzian

```callout
kind: wskazowka
title: 'Jak pracować ze sprawdzianem?'
text: |-
  Przygotuj kartkę w kratkę i długopis. Zarezerwuj sobie **45 minut** spokojnej pracy bez podglądania notatek.
  - **Część 1** to 9 zadań zamkniętych sprawdzających najważniejsze pojęcia i szybkie rachunki.
  - **Część 2** to 4 zadania otwarte – zapisz pełne rozwiązania na kartce, a dopiero potem odsłoń wzorcową odpowiedź i porównaj każdy krok!
```

## Część 1 – zadania zamknięte

```quiz
title: 'Sprawdzian: równania pierwszego stopnia (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Która z poniższych liczb całkowitych spełnia równanie $x^2 + 3x - 10 = 0$?'
    options:
      - text: '$-5$'
        correct: true
      - text: '$5$'
        feedback: 'Dla $x = 5$: $25 + 15 - 10 = 30 \neq 0$.'
      - text: '$-2$'
        feedback: 'Dla $x = -2$ mamy $(-2)^2 = 4$ oraz $3 \cdot (-2) = -6$, więc $4 - 6 - 10 = -12 \neq 0$.'
      - text: '$3$'
    explanation: |
      Podstawiamy $x = -5$ w nawiasie do lewej strony równania:

      $$
      L = (-5)^2 + 3 \cdot (-5) - 10
      $$

      $$
      L = 25 - 15 - 10 = 0
      $$

      Ponieważ $P = 0$, zachodzi $L = P$ (drugim rozwiązaniem jest $x = 2$).
  - question: 'Zadanie 2. Liczba $x = -2$ jest rozwiązaniem równania trzeciego stopnia:'
    options:
      - text: '$x^3 - 3x = -2$'
        correct: true
      - text: '$x^3 + 3x = -2$'
        feedback: 'Dla $x = -2$: $(-2)^3 = -8$ i $3 \cdot (-2) = -6$, więc $-8 - 6 = -14 \neq -2$.'
      - text: '$x^3 = 8$'
        feedback: '$(-2)^3 = -8$, a nie $8$.'
      - text: '$x^3 + 4 = -2$'
    explanation: |
      Podstawiamy $x = -2$ do lewej strony równania $x^3 - 3x = -2$:

      $$
      L = (-2)^3 - 3 \cdot (-2)
      $$

      $$
      L = -8 + 6 = -2
      $$

      Prawa strona wynosi $P = -2$, więc $L = P$.
  - question: 'Zadanie 3. Sprawdź, czy liczba $x = \frac{3}{4}$ jest rozwiązaniem równania $8x - 5 = 4x - 2$.'
    options:
      - text: 'Tak, ponieważ $L = 1$ oraz $P = 1$.'
        correct: true
      - text: 'Nie, ponieważ $L = 1$, a $P = 5$.'
        feedback: 'Sprawdź prawą stronę: $4 \cdot \frac{3}{4} - 2 = 3 - 2 = 1$.'
      - text: 'Nie, ponieważ $L = -1$, a $P = 1$.'
      - text: 'Tak, ponieważ $L = 3$ oraz $P = 3$.'
    explanation: |
      Obliczamy osobno lewą i prawą stronę dla $x = \frac{3}{4}$:

      $$
      L = 8 \cdot \frac{3}{4} - 5 = 6 - 5
      $$

      $$
      L = 1
      $$

      $$
      P = 4 \cdot \frac{3}{4} - 2 = 3 - 2
      $$

      $$
      P = 1
      $$

      Mamy $L = P = 1$, więc liczba $\frac{3}{4}$ spełnia równanie.
  - question: 'Zadanie 4. Rozwiązaniem równania $7 - 3(x + 2) = 2x - 9$ jest:'
    options:
      - text: '$x = 2$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Uważaj na minus przed nawiasem: $-3(x + 2) = -3x - 6$.'
      - text: '$x = -2$'
      - text: '$x = 0$'
    explanation: |
      Opuszczamy nawias po lewej stronie:

      $$
      7 - 3x - 6 = 2x - 9
      $$

      Redukujemy wyrazy podobne:

      $$
      1 - 3x = 2x - 9
      $$

      Dodajemy $3x$ oraz $9$ do obu stron, a potem dzielimy przez $5$:

      $$
      10 = 5x
      $$

      $$
      x = 2
      $$
  - question: 'Zadanie 5. Rozwiązaniem równania $\frac{x - 2}{5} = \frac{x + 4}{8}$ jest:'
    options:
      - text: '$x = 12$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Sprawdź $x = 4$: $L = \frac{2}{5}$, $P = \frac{8}{8} = 1$.'
      - text: '$x = -12$'
      - text: '$x = 6$'
    explanation: |
      Mnożymy obie strony przez $\text{NWW}(5, 8) = 40$ (czyli „na krzyż”):

      $$
      8(x - 2) = 5(x + 4)
      $$

      Opuszczamy nawiasy:

      $$
      8x - 16 = 5x + 20
      $$

      Odejmujemy $5x$, dodajemy $16$ i dzielimy przez $3$:

      $$
      3x = 36
      $$

      $$
      x = 12
      $$
  - question: 'Zadanie 6. Ile rozwiązań ma równanie $4(x - 1) - 2x = 2(x + 3)$?'
    options:
      - text: 'Brak rozwiązań (równanie sprzeczne).'
        correct: true
      - text: 'Nieskończenie wiele rozwiązań (równanie tożsamościowe).'
        feedback: 'Po uproszczeniu zostaje $-4 = 6$, a to zdanie fałszywe!'
      - text: 'Dokładnie jedno: $x = 5$.'
      - text: 'Dokładnie jedno: $x = 0$.'
    explanation: |
      Opuszczamy nawiasy po obu stronach:

      $$
      4x - 4 - 2x = 2x + 6
      $$

      Redukujemy wyrazy podobne po lewej stronie:

      $$
      2x - 4 = 2x + 6
      $$

      Odejmujemy $2x$ od obu stron:

      $$
      -4 = 6
      $$

      Otrzymaliśmy zdanie fałszywe (sprzeczność), więc równanie nie ma rozwiązań.
  - question: 'Zadanie 7. Jakie jest rozwiązanie równania $(x + 2)(x + 3) = x^2 + 21$?'
    options:
      - text: '$x = 3$'
        correct: true
      - text: '$x = 5$'
        feedback: 'Dla $x = 5$: $L = 7 \cdot 8 = 56$, a $P = 25 + 21 = 46$.'
      - text: '$x = 15$'
      - text: '$x = 4$'
    explanation: |
      Wymnażamy nawiasy po lewej stronie:

      $$
      x^2 + 5x + 6 = x^2 + 21
      $$

      Odejmujemy $x^2$ oraz $6$ od obu stron:

      $$
      5x = 15
      $$

      Dzielimy obie strony przez $5$:

      $$
      x = 3
      $$
  - question: 'Zadanie 8. Po podwyżce o $25\%$ bilet miesięczny kosztuje $150\ \text{zł}$. Ile kosztował przed podwyżką?'
    options:
      - text: '$120\ \text{zł}$'
        correct: true
      - text: '$112{,}50\ \text{zł}$'
        feedback: 'Uwaga! $25\%$ liczono ze starej ceny, a nie z nowej $150\ \text{zł}$! Równanie to $1{,}25x = 150$.'
      - text: '$125\ \text{zł}$'
      - text: '$130\ \text{zł}$'
    explanation: |
      Cena po podwyżce stanowi $125\%$ starej ceny $x$:

      $$
      1{,}25x = 150
      $$

      Dzielimy obie strony przez $1{,}25$:

      $$
      x = 150 : 1{,}25 = 120\ \text{zł}
      $$
  - question: 'Zadanie 9. Dwie liczby spełniają warunki $x + y = 35$ oraz $y = 4x - 5$. Większa z tych liczb wynosi:'
    options:
      - text: '$27$'
        correct: true
      - text: '$8$'
        feedback: '$8$ to mniejsza z tych dwóch liczb ($x = 8$). Pytanie dotyczy większej liczby $y$!'
      - text: '$28$'
      - text: '$25$'
    explanation: |
      Podstawiamy $y = 4x - 5$ do równania $x + y = 35$:

      $$
      x + 4x - 5 = 35
      $$

      Dodajemy wyrazy z $x$ i dodajemy $5$ do obu stron:

      $$
      5x = 40
      $$

      $$
      x = 8
      $$

      Wyznaczamy większą liczbę $y$:

      $$
      y = 4 \cdot 8 - 5 = 27
      $$
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – równanie z ułamkami'
prompt: 'Rozwiąż równanie $\frac{x + 5}{6} - \frac{x - 1}{4} = \frac{1}{2}$ i wykonaj sprawdzenie.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(6, 4, 2) = 12$.'
steps:
  - label: 'Krok 1 – Równanie wyjściowe'
    eq: '\frac{x + 5}{6} - \frac{x - 1}{4} = \frac{1}{2}'
    op: 'Mnożymy obie strony przez $\text{NWW}(6, 4, 2) = 12$ ($\mid \cdot 12$)'
    why: 'Liczba $12$ dzieli się przez $6$, $4$ i $2$, więc usuwa wszystkie trzy ułamki w jednym ruchu. Liczniki bierzemy w nawiasy!'
  - label: 'Krok 2 – Równanie bez ułamków'
    eq: '2(x + 5) - 3(x - 1) = 6'
    op: 'Opuszczamy nawiasy'
    why: 'Pamiętamy o znaku minus przed drugim nawiasem: $(-3) \cdot (-1) = +3$.'
  - eq: '2x + 10 - 3x + 3 = 6'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączymy $2x - 3x = -x$ oraz $10 + 3 = 13$.'
  - eq: '-x + 13 = 6'
    op: 'Odejmujemy $13$ od obu stron ($\mid -13$)'
    why: 'Oddzielamy wyraz $-x$ od liczby $+13$.'
  - eq: '-x = -7'
    op: 'Mnożymy obie strony przez $-1$ ($\mid \cdot (-1)$)'
    why: 'Zmieniamy znaki po obu stronach, aby uzyskać samo $x$.'
  - label: 'Krok 3 – Wyznaczenie niewiadomej'
    eq: 'x = 7'
    op: 'Wykonujemy sprawdzenie dla $x = 7$'
    why: 'Podstawiamy $7$ do lewej strony i sprawdzamy, czy wyjdzie $\frac{1}{2}$.'
  - label: 'Krok 4 – Sprawdzenie'
    eq: 'L = \frac{7 + 5}{6} - \frac{7 - 1}{4}'
    op: 'Obliczamy oba ułamki ($\frac{12}{6} = 2$ oraz $\frac{6}{4} = 1{,}5$)'
    why: 'Upraszczamy oba ułamki przed odejmowaniem.'
  - eq: 'L = 2 - 1{,}5 = 0{,}5'
    note: 'Ponieważ $0{,}5 = \frac{1}{2} = P$, mamy **$L = P$**!'
result: 'Rozwiązaniem równania jest **$x = 7$**.'
```

```reveal
title: 'Zadanie 11 (3 pkt) – zadanie z roztworem'
prompt: 'W dzbanku znajduje się $400\ \text{g}$ roztworu soli o stężeniu $5\%$. Ile gramów czystej wody trzeba odparować z tego roztworu, aby stężenie soli wzrosło do $8\%$?'
hint: 'Masa soli się nie zmienia ($5\% \cdot 400\ \text{g} = 20\ \text{g}$), a masa całego roztworu maleje do $(400 - x)\ \text{g}$.'
steps:
  - label: 'Krok 1 – Masa soli w roztworze'
    text: 'Podczas odparowywania znika tylko woda – masa samej soli pozostaje stała:'
    eq: '0{,}05 \cdot 400\ \text{g} = 20\ \text{g}'
    op: 'Układamy równanie z niewiadomą $x$ (masa odparowanej wody w gramach)'
    why: 'Nowa masa roztworu to $(400 - x)\ \text{g}$, a $8\%$ tej masy stanowi nadal $20\ \text{g}$ soli.'
  - label: 'Krok 2 – Równanie zadania'
    eq: '0{,}08(400 - x) = 20'
    op: 'Opuszczamy nawias ($0{,}08 \cdot 400 = 32$)'
    why: 'Mnożymy każdy wyraz w nawiasie przez $0{,}08$.'
  - eq: '32 - 0{,}08x = 20'
    op: 'Odejmujemy $32$ od obu stron ($\mid -32$)'
    why: 'Oddzielamy wyraz z niewiadomą od liczby $32$.'
  - eq: '-0{,}08x = -12'
    op: 'Dzielimy obie strony przez $-0{,}08$ ($\mid :(-0{,}08)$)'
    why: 'Przesuwamy przecinek o dwa miejsca w prawo w dzielnej i dzielniku: $(-12) : (-0{,}08) = 1200 : 8$.'
  - label: 'Krok 3 – Wyznaczenie masy odparowanej wody'
    eq: 'x = \frac{1200}{8} = 150'
    op: 'Sprawdzamy wynik w treści zadania'
    why: 'Po odparowaniu $150\ \text{g}$ zostaje $400 - 150 = 250\ \text{g}$ roztworu.'
  - label: 'Krok 4 – Sprawdzenie stężenia'
    eq: '\frac{20}{250} = \frac{8}{100}'
    note: 'Czyli dokładnie **$8\%$** – wszystko się zgadza!'
result: 'Trzeba odparować **$150\ \text{g}$** czystej wody.'
```

```reveal
title: 'Zadanie 12 (3 pkt) – wiek babci i wnuczki'
prompt: 'Babcia jest teraz $5$ razy starsza od swojej wnuczki Mai. Za $6$ lat babcia będzie już tylko $4$ razy starsza od Mai. Ile lat ma obecnie Maja, a ile babcia?'
hint: 'Zrób tabelkę: teraz Maja ma $x$, babcia $5x$; za $6$ lat odpowiednio $x + 6$ oraz $5x + 6$.'
intro: 'Oznaczmy obecny wiek Mai przez $x$ (wtedy babcia ma $5x$). Za $6$ lat Maja będzie miała $x + 6$, a babcia $5x + 6$:'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    text: 'Za $6$ lat wiek babci będzie równy czterokrotności wieku Mai:'
    eq: '5x + 6 = 4(x + 6)'
    op: 'Opuszczamy nawias po prawej stronie'
    why: 'Mnożymy $4$ przez oba wyrazy w nawiasie: $4 \cdot x + 4 \cdot 6$.'
  - eq: '5x + 6 = 4x + 24'
    op: 'Odejmujemy $4x$ i odejmujemy $6$ od obu stron ($\mid -4x,\ -6$)'
    why: 'Przenosimy wyrazy z $x$ na lewą stronę, a liczby na prawą.'
  - label: 'Krok 2 – Obecny wiek Mai'
    eq: 'x = 18'
    op: 'Obliczamy obecny wiek babci ($5x$)'
    why: 'Babcia jest obecnie $5$ razy starsza od Mai.'
  - label: 'Krok 3 – Obecny wiek babci'
    eq: '5 \cdot 18 = 90'
    note: 'Sprawdzenie realizmu: różnica wieku to $72$ lata; za $6$ lat Maja będzie miała $24$ lata, a babcia $96$ lat ($4 \cdot 24 = 96$)!'
result: 'Maja ma teraz **$18$ lat**, a babcia **$90$ lat**.'
```

```reveal
title: 'Zadanie 13 (4 pkt) – dwa równania w praktyce'
prompt: 'Na szkolnym kiermaszu sprzedano $30$ paczek ciastek: małe paczki po $8\ \text{zł}$ i duże paczki po $14\ \text{zł}$. Łącznie zebrano $312\ \text{zł}$. Ile sprzedano małych, a ile dużych paczek? Zapisz dwa równania i rozwiąż je metodą podstawiania.'
hint: 'Oznacz liczbę małych paczek przez $x$, a dużych przez $y$: $x + y = 30$ oraz $8x + 14y = 312$.'
intro: 'Oznaczmy liczbę małych paczek przez $x$, a dużych przez $y$:'
steps:
  - label: 'Krok 1 – Dwa równania z treści zadania'
    text: 'Pierwsze równanie opisuje łączną liczbę paczek, a drugie łączną kwotę ze sprzedaży:'
    eq: 'x + y = 30, \quad 8x + 14y = 312'
    op: 'Wyznaczamy $x$ z pierwszego równania ($\mid -y$)'
    why: 'Przy literze $x$ stoi współczynnik $1$, więc najłatwiej wyznaczyć właśnie ją do metody podstawiania.'
  - label: 'Krok 2 – Wyznaczenie x'
    eq: 'x = 30 - y'
    op: 'Podstawiamy $30 - y$ zamiast $x$ do drugiego równania'
    why: 'Dzięki podstawieniu otrzymujemy równanie z tylko jedną niewiadomą $y$.'
  - label: 'Krok 3 – Równanie z jedną niewiadomą y'
    eq: '8(30 - y) + 14y = 312'
    op: 'Opuszczamy nawias ($8 \cdot 30 = 240$)'
    why: 'Wymnażamy nawias, aby móc zredukować wyrazy z $y$.'
  - eq: '240 - 8y + 14y = 312'
    op: 'Redukujemy wyrazy podobne ($-8y + 14y = 6y$) i odejmujemy $240$ od obu stron'
    why: 'Zostawiamy wyraz z $y$ po lewej stronie, a liczbę $312 - 240 = 72$ po prawej.'
  - eq: '6y = 72'
    op: 'Dzielimy obie strony przez $6$ ($\mid :6$)'
    why: 'Wyznaczamy liczbę dużych paczek $y$.'
  - label: 'Krok 4 – Liczba dużych i małych paczek'
    eq: 'y = 12'
    op: 'Wracamy do wzoru $x = 30 - y$ i obliczamy $x$'
    why: 'Mając wartość $y = 12$, od razu obliczamy liczbę małych paczek.'
  - eq: 'x = 30 - 12 = 18'
    note: 'Sprawdzenie: $18 + 12 = 30$ paczek oraz $18 \cdot 8 + 12 \cdot 14 = 144 + 168$ ($312\ \text{zł}$).'
result: 'Sprzedano **$18$ małych** i **$12$ dużych** paczek ciastek.'
```

## Podsumowanie i samoocena

Policz punkty: w części 1 po $1$ punkcie za pytanie (maks. $9$ pkt), w części 2 maksymalnie $13$ pkt – łącznie **$22$ punkty**.

- **19–22 pkt:** Świetny wynik! Równania pierwszego stopnia i zadania tekstowe są w pełni opanowane.
- **14–18 pkt:** Bardzo dobra baza – przejrzyj dokładnie tylko te zadania, w których wkradł się drobny błąd znakowy lub rachunkowy.
- **Poniżej 14 pkt:** Wróć do konkretnej lekcji odpowiadającej błędom (np. sprawdzanie $L = P$, mnożenie przez NWW lub metoda podstawiania) i przerób jeszcze raz zadania z podpowiedzią.
