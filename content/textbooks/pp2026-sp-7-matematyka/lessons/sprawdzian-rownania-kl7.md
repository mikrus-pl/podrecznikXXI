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
        feedback: 'Dla $x = -2$: $(-2)^2 + 3 \cdot (-2) - 10 = 4 - 6 - 10 = -12 \neq 0$.'
      - text: '$3$'
    explanation: 'Dla $x = -5$: $L = (-5)^2 + 3 \cdot (-5) - 10 = 25 - 15 - 10 = 0 = P$. (Drugim rozwiązaniem jest $x = 2$.)'
  - question: 'Zadanie 2. Liczba $x = -2$ jest rozwiązaniem równania trzeciego stopnia:'
    options:
      - text: '$x^3 - 3x = -2$'
        correct: true
      - text: '$x^3 + 3x = -2$'
        feedback: 'Dla $x = -2$: $(-2)^3 + 3 \cdot (-2) = -8 - 6 = -14 \neq -2$.'
      - text: '$x^3 = 8$'
        feedback: '$(-2)^3 = -8$, a nie $8$.'
      - text: '$x^3 + 4 = -2$'
    explanation: 'Dla $x = -2$: $L = (-2)^3 - 3 \cdot (-2) = -8 + 6 = -2 = P$.'
  - question: 'Zadanie 3. Sprawdź, czy liczba $x = \frac{3}{4}$ jest rozwiązaniem równania $8x - 5 = 4x - 2$.'
    options:
      - text: 'Tak, ponieważ $L = 1$ oraz $P = 1$.'
        correct: true
      - text: 'Nie, ponieważ $L = 1$, a $P = 5$.'
        feedback: 'Sprawdź prawą stronę: $4 \cdot \frac{3}{4} - 2 = 3 - 2 = 1$.'
      - text: 'Nie, ponieważ $L = -1$, a $P = 1$.'
      - text: 'Tak, ponieważ $L = 3$ oraz $P = 3$.'
    explanation: 'Po podstawieniu $x = \frac{3}{4}$: $L = 8 \cdot \frac{3}{4} - 5 = 6 - 5 = 1$ oraz $P = 4 \cdot \frac{3}{4} - 2 = 3 - 2 = 1$.'
  - question: 'Zadanie 4. Rozwiązaniem równania $7 - 3(x + 2) = 2x - 9$ jest:'
    options:
      - text: '$x = 2$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Uważaj na minus przed nawiasem: $-3(x + 2) = -3x - 6$.'
      - text: '$x = -2$'
      - text: '$x = 0$'
    explanation: 'Opuszczamy nawias: $7 - 3x - 6 = 2x - 9 \implies 1 - 3x = 2x - 9 \implies 10 = 5x \implies x = 2$.'
  - question: 'Zadanie 5. Rozwiązaniem równania $\frac{x - 2}{5} = \frac{x + 4}{8}$ jest:'
    options:
      - text: '$x = 12$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Sprawdź $x = 4$: $L = \frac{2}{5}$, $P = \frac{8}{8} = 1$.'
      - text: '$x = -12$'
      - text: '$x = 6$'
    explanation: 'Mnożąc przez $40$ (na krzyż): $8(x - 2) = 5(x + 4) \implies 8x - 16 = 5x + 20 \implies 3x = 36 \implies x = 12$.'
  - question: 'Zadanie 6. Ile rozwiązań ma równanie $4(x - 1) - 2x = 2(x + 3)$?'
    options:
      - text: 'Brak rozwiązań (równanie sprzeczne).'
        correct: true
      - text: 'Nieskończenie wiele rozwiązań (równanie tożsamościowe).'
        feedback: 'Po uproszczeniu zostaje $-4 = 6$, a to zdanie fałszywe!'
      - text: 'Dokładnie jedno: $x = 5$.'
      - text: 'Dokładnie jedno: $x = 0$.'
    explanation: 'Po rozwinięciu: $4x - 4 - 2x = 2x + 6 \implies 2x - 4 = 2x + 6 \implies -4 = 6$ (sprzeczność).'
  - question: 'Zadanie 7. Jakie jest rozwiązanie równania $(x + 2)(x + 3) = x^2 + 21$?'
    options:
      - text: '$x = 3$'
        correct: true
      - text: '$x = 5$'
        feedback: 'Dla $x = 5$: $L = 7 \cdot 8 = 56$, a $P = 25 + 21 = 46$.'
      - text: '$x = 15$'
      - text: '$x = 4$'
    explanation: 'Rozwijamy: $x^2 + 5x + 6 = x^2 + 21 \implies 5x = 15 \implies x = 3$.'
  - question: 'Zadanie 8. Po podwyżce o $25\%$ bilet miesięczny kosztuje $150\ \text{zł}$. Ile kosztował przed podwyżką?'
    options:
      - text: '$120\ \text{zł}$'
        correct: true
      - text: '$112{,}50\ \text{zł}$'
        feedback: 'Uwaga! $25\%$ liczono ze starej ceny, a nie z nowej $150\ \text{zł}$! Równanie to $1{,}25x = 150$.'
      - text: '$125\ \text{zł}$'
      - text: '$130\ \text{zł}$'
    explanation: 'Cena po podwyżce to $125\%$ starej ceny: $1{,}25x = 150 \implies x = 150 : 1{,}25 = 120\ \text{zł}$.'
  - question: 'Zadanie 9. Dwie liczby spełniają warunki $x + y = 35$ oraz $y = 4x - 5$. Większa z tych liczb wynosi:'
    options:
      - text: '$27$'
        correct: true
      - text: '$8$'
        feedback: '$8$ to mniejsza z tych dwóch liczb ($x = 8$). Pytanie dotyczy większej liczby $y$!'
      - text: '$28$'
      - text: '$25$'
    explanation: 'Podstawiamy $y = 4x - 5$: $x + 4x - 5 = 35 \implies 5x = 40 \implies x = 8$, więc $y = 4 \cdot 8 - 5 = 27$.'
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – równanie z ułamkami'
prompt: 'Rozwiąż równanie $\frac{x + 5}{6} - \frac{x - 1}{4} = \frac{1}{2}$ i wykonaj sprawdzenie.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(6, 4, 2) = 12$.'
answer: |-
  Mnożymy obie strony przez $12$:
  $$2(x + 5) - 3(x - 1) = 6$$

  Opuszczamy nawiasy i redukujemy wyrazy podobne:
  $$2x + 10 - 3x + 3 = 6$$
  $$-x + 13 = 6$$
  $$-x = -7 \implies x = 7$$

  **Sprawdzenie:**
  $$L = \frac{7 + 5}{6} - \frac{7 - 1}{4} = \frac{12}{6} - \frac{6}{4} = 2 - 1{,}5 = 0{,}5 = \frac{1}{2} = P$$

  **Odpowiedź:** Rozwiązaniem równania jest **$x = 7$**.
```

```reveal
title: 'Zadanie 11 (3 pkt) – zadanie z roztworem'
prompt: 'W dzbanku znajduje się $400\ \text{g}$ roztworu soli o stężeniu $5\%$. Ile gramów czystej wody trzeba odparować z tego roztworu, aby stężenie soli wzrosło do $8\%$?'
hint: 'Masa soli się nie zmienia ($5\% \cdot 400\ \text{g} = 20\ \text{g}$), a masa całego roztworu maleje do $(400 - x)\ \text{g}$.'
answer: |-
  Obliczamy masę soli: $5\% \cdot 400\ \text{g} = 0{,}05 \cdot 400\ \text{g} = 20\ \text{g}$.
  Niech $x$ oznacza masę odparowanej wody (w gramach). Masa roztworu po odparowaniu to $(400 - x)\ \text{g}$, a sól stanowi w nim $8\%$:
  $$0{,}08(400 - x) = 20$$
  $$32 - 0{,}08x = 20$$
  $$-0{,}08x = -12 \quad \Big| :(-0{,}08)$$
  $$x = \frac{1200}{8} = 150$$

  **Sprawdzenie:** Masa nowego roztworu to $400 - 150 = 250\ \text{g}$. Stężenie soli: $\frac{20}{250} = \frac{8}{100} = 8\%$.
  **Odpowiedź:** Trzeba odparować **$150\ \text{g}$** wody.
```

```reveal
title: 'Zadanie 12 (3 pkt) – wiek babci i wnuczki'
prompt: 'Babcia jest teraz $5$ razy starsza od swojej wnuczki Mai. Za $6$ lat babcia będzie już tylko $4$ razy starsza od Mai. Ile lat ma obecnie Maja, a ile babcia?'
hint: 'Zrób tabelkę: teraz Maja ma $x$, babcia $5x$; za $6$ lat odpowiednio $x + 6$ oraz $5x + 6$.'
answer: |-
  Oznaczmy obecny wiek Mai przez $x$. Wtedy obecny wiek babci to $5x$.
  Za $6$ lat Maja będzie miała $x + 6$, a babcia $5x + 6$:
  $$5x + 6 = 4(x + 6)$$
  $$5x + 6 = 4x + 24$$
  $$x = 18$$

  Obecny wiek babci: $5 \cdot 18 = 90$.
  (Sprawdźmy realizm: różnica wieku to $72$ lata, a za $6$ lat Maja będzie miała $24$ lata, babcia $96$ lat – dokładnie $4 \cdot 24 = 96$!)
  **Odpowiedź:** Maja ma teraz **$18$ lat**, a babcia **$90$ lat**.
```

```reveal
title: 'Zadanie 13 (4 pkt) – dwa równania w praktyce'
prompt: 'Na szkolnym kiermaszu sprzedano $30$ paczek ciastek: małe paczki po $8\ \text{zł}$ i duże paczki po $14\ \text{zł}$. Łącznie zebrano $312\ \text{zł}$. Ile sprzedano małych, a ile dużych paczek? Zapisz dwa równania i rozwiąż je metodą podstawiania.'
hint: 'Oznacz liczbę małych paczek przez $x$, a dużych przez $y$: $x + y = 30$ oraz $8x + 14y = 312$.'
answer: |-
  Oznaczmy: $x$ – liczba małych paczek, $y$ – liczba dużych paczek.
  Układamy dwa równania:
  $$x + y = 30 \implies x = 30 - y$$
  $$8x + 14y = 312$$

  Podstawiamy $x = 30 - y$ do drugiego równania:
  $$8(30 - y) + 14y = 312$$
  $$240 - 8y + 14y = 312$$
  $$6y = 72 \implies y = 12$$

  Obliczamy $x$: $x = 30 - 12 = 18$.
  **Sprawdzenie:** $18 + 12 = 30$ paczek oraz $18 \cdot 8 + 12 \cdot 14 = 144 + 168 = 312\ \text{zł}$.
  **Odpowiedź:** Sprzedano **$18$ małych** i **$12$ dużych** paczek ciastek.
```

## Podsumowanie i samoocena

Policz punkty: w części 1 po $1$ punkcie za pytanie (maks. $9$ pkt), w części 2 maksymalnie $13$ pkt – łącznie **$22$ punkty**.

- **19–22 pkt:** Świetny wynik! Równania pierwszego stopnia i zadania tekstowe są w pełni opanowane.
- **14–18 pkt:** Bardzo dobra baza – przejrzyj dokładnie tylko te zadania, w których wkradł się drobny błąd znakowy lub rachunkowy.
- **Poniżej 14 pkt:** Wróć do konkretnej lekcji odpowiadającej błędom (np. sprawdzanie $L = P$, mnożenie przez NWW lub metoda podstawiania) i przerób jeszcze raz zadania z podpowiedzią.
