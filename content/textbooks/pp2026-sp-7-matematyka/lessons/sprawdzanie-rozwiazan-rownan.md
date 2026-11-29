---
title: 'Co to znaczy, że liczba spełnia równanie?'
requirements: ["kl7-8.2.9", "kl7-8.2.10"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, co oznacza, że liczba spełnia równanie (L = P),'
  - 'sprawdzisz, czy podana liczba całkowita jest rozwiązaniem równania pierwszego, drugiego lub trzeciego stopnia,'
  - 'sprawdzisz, czy podana liczba wymierna (ułamek zwykły lub dziesiętny) spełnia równanie pierwszego stopnia,'
  - 'unikniesz pułapki ze znakami podczas podstawiania liczb ujemnych do potęg.'
keywords: [równanie, niewiadoma, rozwiązanie równania, pierwiastek równania, lewa strona, prawa strona, stopień równania, liczba wymierna]
---

## Zagadka z zamkiem szyfrowym i wagą

Wyobraź sobie cyfrowy zamek do skrytki rowerowej. Na ekranie widnieje krótki warunek:

$$3x - 5 = 7$$

Zamek otworzy się tylko wtedy, gdy zamiast litery $x$ wpiszesz liczbę, dla której lewa strona da dokładnie taki sam wynik jak prawa strona.

Spróbujmy wpisać $x = 2$: po lewej dostajemy $3 \cdot 2 - 5 = 6 - 5 = 1$, a po prawej stoi $7$. Wyniki się nie zgadzają – zamek brzęczy na czerwono. Teraz wpiszmy $x = 4$: po lewej mamy $3 \cdot 4 - 5 = 12 - 5 = 7$, a po prawej również $7$. Klik – zamek się otwiera!

Tak właśnie działa **równanie**. To matematyczne zdanie z niewiadomą (najczęściej $x$), które po wstawieniu konkretnej liczby zamienia się w zdanie **prawdziwe** albo **fałszywe**. Możesz też myśleć o równaniu jak o wadze szalkowej: znak równości $=$ oznacza równowagę między lewą szalką ($L$) a prawą szalką ($P$).

```callout
kind: definicja
title: 'Równanie i jego rozwiązanie'
text: |-
  **Równanie** to zapis, w którym dwa wyrażenia połączono znakiem równości ($=$). Wyrażenie przed znakiem równości nazywamy **lewą stroną równania** ($L$), a wyrażenie za nim – **prawą stroną równania** ($P$).

  Mówimy, że liczba **spełnia równanie** (jest jego **rozwiązaniem** lub **pierwiastkiem**), jeśli po podstawieniu jej w miejsce niewiadomej otrzymujemy równość prawdziwą, czyli **$L = P$**.
```

## Jak sprawdzać, czy liczba spełnia równanie?

Sprawdzanie, czy podana liczba jest rozwiązaniem równania, nie wymaga jeszcze znajomości żadnych skomplikowanych metod rozwiązywania! Wystarczy jedna żelazna procedura – dokładnie taka, jak przy teście szyfru.

```steps
title: 'Cztery kroki pewnego sprawdzania'
steps:
  - icon: '1️⃣'
    title: 'Wpisz liczbę po lewej stronie'
    text: 'Oblicz wartość **lewej strony** ($L$), zastępując każdą literę $x$ sprawdzaną liczbą. Pamiętaj o kolejności działań i znakach mnożenia (np. $5x$ oznacza $5 \cdot x$).'
  - icon: '2️⃣'
    title: 'Wpisz tę samą liczbę po prawej stronie'
    text: 'Oblicz wartość **prawej strony** ($P$), również wstawiając tę samą liczbę za każde $x$. Jeśli po prawej stronie nie ma niewiadomej, po prostu ją przepisujesz.'
  - icon: '3️⃣'
    title: 'Porównaj wyniki L i P'
    text: 'Sprawdź, czy otrzymane liczby są identyczne. Jeśli $L = P$, równość jest prawdziwa. Jeśli $L \neq P$, równość jest fałszywa.'
  - icon: '4️⃣'
    title: 'Zapisz wyraźny wniosek'
    text: 'Napisz jednoznacznie: „liczba spełnia równanie (jest jego rozwiązaniem)” albo „liczba nie spełnia równania”.'
done: 'Proste i niezawodne!'
```

```callout
kind: wskazowka
title: 'Nie przenoś niczego w trakcie sprawdzania!'
text: |-
  Podczas sprawdzania **nie przekształcaj równania** i nie przenoś wyrazów z jednej strony na drugą. Policz **osobno** lewą stronę $L$, **osobno** prawą stronę $P$, a dopiero na końcu je porównaj. Dzięki temu nie popełnisz błędu, zakładając z góry, że równość jest prawdziwa.
```

## Równania pierwszego, drugiego i trzeciego stopnia

W klasie VII najczęściej rozwiązujemy **równania pierwszego stopnia**, w których niewiadoma $x$ występuje w pierwszej potędze (np. $4x - 3 = 9$). Ale nic nie stoi na przeszkodzie, aby już dziś **sprawdzać** rozwiązania równań wyższych stopni – **drugiego stopnia** (z $x^2$) i **trzeciego stopnia** (z $x^3$).

Tu kryje się ciekawa niespodzianka: równanie drugiego lub trzeciego stopnia może mieć **więcej niż jedno rozwiązanie**! Spójrz na poniższe przykłady.

### Przykład 1 – równanie drugiego stopnia

Sprawdźmy, które z liczb $-2$, $2$, $3$ spełniają równanie:

$$x^2 - 5x + 6 = 0$$

- **Dla $x = -2$:**
  $L = (-2)^2 - 5 \cdot (-2) + 6 = 4 + 10 + 6 = 20$, $P = 0$.
  Ponieważ $L \neq P$, liczba $-2$ **nie spełnia** równania.
- **Dla $x = 2$:**
  $L = 2^2 - 5 \cdot 2 + 6 = 4 - 10 + 6 = 0$, $P = 0$.
  $L = P$, więc liczba $2$ **jest rozwiązaniem** równania.
- **Dla $x = 3$:**
  $L = 3^2 - 5 \cdot 3 + 6 = 9 - 15 + 6 = 0$, $P = 0$.
  $L = P$, więc liczba $3$ **również jest rozwiązaniem** równania!

### Przykład 2 – równanie trzeciego stopnia

Sprawdźmy, czy liczby $2$ oraz $-2$ spełniają równanie:

$$x^3 = -8$$

- **Dla $x = 2$:** $L = 2^3 = 8$, $P = -8$. Mamy $L \neq P$, więc $2$ nie jest rozwiązaniem.
- **Dla $x = -2$:** $L = (-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8$, $P = -8$. Mamy $L = P$, więc $-2$ **jest rozwiązaniem**!

A co powiesz na równanie $x^3 - 4x = 0$? Gdy sprawdzisz po kolei $x = -2$, $x = 0$ i $x = 2$, w każdym z tych trzech przypadków dostaniesz $L = 0 = P$! Równanie trzeciego stopnia potrafi mieć aż **trzy** różne rozwiązania.

```callout
kind: uwaga
title: 'Wielka pułapka: nawias wokół liczby ujemnej!'
text: |-
  Kiedy podstawiasz liczbę ujemną do potęgi, **zawsze bierz ją w nawias**!

  Dla $x = -3$:
  - poprawnie: $x^2 = (-3)^2 = (-3) \cdot (-3) = 9$,
  - błędnie: $-3^2 = -(3 \cdot 3) = -9$.

  Jedna para brakujących nawiasów potrafi zmienić prawidłowy znak i zepsuć całe sprawdzenie!
```

| stopień równania | najwyższa potęga przy $x$ | przykład równania | sprawdzone rozwiązania |
|---:|---:|---|---|
| 1. stopień | $x$ (czyli $x^1$) | $2x + 7 = 1$ | $x = -3$ |
| 2. stopień | $x^2$ | $x^2 - 5x + 6 = 0$ | $x = 2$ oraz $x = 3$ |
| 3. stopień | $x^3$ | $x^3 = -8$ | $x = -2$ |
| 3. stopień | $x^3$ | $x^3 - 4x = 0$ | $x = -2$, $x = 0$ oraz $x = 2$ |

## Sprawdzanie liczb wymiernych w równaniach pierwszego stopnia

Rozwiązaniem równania wcale nie musi być liczba całkowita! W życiu codziennym ceny, długości i czasy bardzo często są ułamkami – czyli **liczbami wymiernymi** (dodatnimi lub ujemnymi). Procedura $L$ i $P$ działa dla nich identycznie.

### Przykład 3 – ułamek zwykły

Sprawdźmy, czy liczba $x = \frac{2}{3}$ spełnia równanie $6x - 1 = 3x + 1$.

- Lewa strona:
  $$L = 6 \cdot \frac{2}{3} - 1 = 2 \cdot 2 - 1 = 4 - 1 = 3$$
- Prawa strona:
  $$P = 3 \cdot \frac{2}{3} + 1 = 2 + 1 = 3$$

Otrzymujemy $L = P$, więc $x = \frac{2}{3}$ **spełnia** równanie.

### Przykład 4 – ułamek dziesiętny

Sprawdźmy, czy liczba $x = 0{,}25$ jest rozwiązaniem równania $4x + 1{,}5 = 2x + 2$.

- Lewa strona: $L = 4 \cdot 0{,}25 + 1{,}5 = 1 + 1{,}5 = 2{,}5$.
- Prawa strona: $P = 2 \cdot 0{,}25 + 2 = 0{,}5 + 2 = 2{,}5$.

Mamy $L = P$, czyli liczba $0{,}25$ **jest rozwiązaniem** równania.

### Przykład 5 – ujemny ułamek zwykły

Sprawdźmy, czy liczba $x = -\frac{1}{2}$ spełnia równanie $\frac{x - 1}{2} = -\frac{3}{4}$.

- Lewa strona:
  $$L = \frac{-\frac{1}{2} - 1}{2} = \frac{-\frac{3}{2}}{2} = -\frac{3}{2} \cdot \frac{1}{2} = -\frac{3}{4}$$
- Prawa strona:
  $$P = -\frac{3}{4}$$

$L = P$, więc liczba $-\frac{1}{2}$ **spełnia** to równanie!

```callout
kind: ciekawostka
title: 'Dlaczego rozwiązanie nazywamy też „pierwiastkiem równania”?'
text: |-
  Nie myl tego z symbolem $\sqrt{\phantom{x}}$! W dawnej arabskiej algebrze słowo *dżazr* oznaczało „korzeń” – ukrytą liczbę, z której „wyrasta” całe równanie. Kiedy przetłumaczono je na łacinę (*radix*), a potem na polski, powstała tradycyjna nazwa **pierwiastek równania**, czyli po prostu liczba spełniająca to równanie.
```

## Poćwicz w praktyce

```match
title: 'Dopasuj każde równanie do liczby, która je spełnia'
pairs:
  - { left: '$5x - 8 = 7$', right: '$x = 3$' }
  - { left: '$x^2 = 16$', right: '$x = -4$' }
  - { left: '$x^3 = -27$', right: '$x = -3$' }
  - { left: '$4x + 1 = 3$', right: '$x = 0{,}5$' }
  - { left: '$9x - 2 = 1$', right: '$x = \frac{1}{3}$' }
```

```reveal
title: 'Zadanie 1 – które liczby całkowite spełniają równanie drugiego stopnia?'
prompt: 'Sprawdź, które spośród liczb $-2$, $2$ oraz $3$ są rozwiązaniami równania $x^2 - x - 6 = 0$.'
hint: 'Dla liczby $-2$ pamiętaj o nawiasach: $(-2)^2$ oraz $-(-2)$.'
answer: |-
  Policzmy osobno lewą stronę $L$ i porównajmy ją z $P = 0$:

  - Dla $x = -2$: $L = (-2)^2 - (-2) - 6 = 4 + 2 - 6 = 0 = P$ – **spełnia równanie**.
  - Dla $x = 2$: $L = 2^2 - 2 - 6 = 4 - 2 - 6 = -4 \neq 0$ – **nie spełnia równania**.
  - Dla $x = 3$: $L = 3^2 - 3 - 6 = 9 - 3 - 6 = 0 = P$ – **spełnia równanie**.

  Rozwiązaniami spośród podanych liczb są **$-2$** oraz **$3$**.
```

```reveal
title: 'Zadanie 2 – test równania trzeciego stopnia'
prompt: 'Sprawdź, czy liczba $x = -2$ albo liczba $x = 2$ jest rozwiązaniem równania $x^3 + x = -10$.'
hint: 'Oblicz najpierw $(-2)^3$ oraz $2^3$, a dopiero potem dodaj wartość $x$.'
answer: |-
  - Dla $x = -2$:
    $L = (-2)^3 + (-2) = -8 - 2 = -10$, $P = -10$.
    Ponieważ $L = P$, liczba **$-2$ jest rozwiązaniem** równania.
  - Dla $x = 2$:
    $L = 2^3 + 2 = 8 + 2 = 10$, $P = -10$.
    Ponieważ $L \neq P$, liczba **$2$ nie spełnia** równania.
```

```reveal
title: 'Zadanie 3 – ujemny ułamek w równaniu pierwszego stopnia'
prompt: 'Sprawdź, czy liczba $x = -\frac{3}{4}$ spełnia równanie $8x + 5 = 4x + 2$.'
hint: 'Zastąp $x$ ułamkiem $-\frac{3}{4}$ najpierw w lewej, a potem w prawej stronie równania i skróć mianownik 4.'
answer: |-
  - Lewa strona:
    $L = 8 \cdot \left(-\frac{3}{4}\right) + 5 = 2 \cdot (-3) + 5 = -6 + 5 = -1$.
  - Prawa strona:
    $P = 4 \cdot \left(-\frac{3}{4}\right) + 2 = -3 + 2 = -1$.

  Otrzymaliśmy $L = P = -1$, zatem liczba **$-\frac{3}{4}$ spełnia równanie**.
```

## Sprawdź się

```quiz
title: 'Sprawdzanie rozwiązań równań'
questions:
  - question: 'Która z poniższych liczb spełnia równanie $4x - 7 = x + 5$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$3$'
        feedback: 'Dla $x = 3$: $L = 12 - 7 = 5$, a $P = 3 + 5 = 8$. Wyniki nie są równe.'
      - text: '$-4$'
        feedback: 'Dla $x = -4$: $L = -16 - 7 = -23$, a $P = -4 + 5 = 1$.'
      - text: '$2$'
    explanation: 'Dla $x = 4$ mamy $L = 4 \cdot 4 - 7 = 9$ oraz $P = 4 + 5 = 9$, więc $L = P$.'
  - question: 'Które z poniższych liczb są rozwiązaniami równania $x^2 - 9 = 0$? (Zaznacz wszystkie poprawne odpowiedzi.)'
    multiple: true
    options:
      - text: '$3$'
        correct: true
      - text: '$-3$'
        correct: true
      - text: '$9$'
        feedback: '$9^2 - 9 = 81 - 9 = 72 \neq 0$.'
      - text: '$0$'
        feedback: '$0^2 - 9 = -9 \neq 0$.'
    explanation: 'Zarówno $3^2 = 9$, jak i $(-3)^2 = 9$, więc obie liczby dają $9 - 9 = 0$.'
  - question: 'Sprawdź, która liczba spełnia równanie trzeciego stopnia $x^3 + 1 = 0$.'
    options:
      - text: '$-1$'
        correct: true
      - text: '$1$'
        feedback: 'Dla $x = 1$ mamy $1^3 + 1 = 2 \neq 0$.'
      - text: '$0$'
        feedback: 'Dla $x = 0$ mamy $0^3 + 1 = 1 \neq 0$.'
      - text: '$-3$'
    explanation: 'Ponieważ $(-1)^3 = -1$, otrzymujemy $L = -1 + 1 = 0 = P$.'
  - question: 'Czy liczba $x = 1{,}5$ jest rozwiązaniem równania $2x + 4 = 6x - 2$?'
    options:
      - text: 'Tak, bo $L = 7$ i $P = 7$'
        correct: true
      - text: 'Nie, bo $L = 7$, a $P = 8$'
        feedback: 'Sprawdź mnożenie $6 \cdot 1{,}5$: to dokładnie $9$, a $9 - 2 = 7$.'
      - text: 'Nie, bo $L = 5{,}5$, a $P = 7$'
        feedback: 'Zapis $2x$ oznacza mnożenie $2 \cdot 1{,}5 = 3$, a nie dodawanie!'
      - text: 'Tak, bo $L = 5$ i $P = 5$'
    explanation: 'Dla $x = 1{,}5$: $L = 2 \cdot 1{,}5 + 4 = 3 + 4 = 7$ oraz $P = 6 \cdot 1{,}5 - 2 = 9 - 2 = 7$.'
  - question: 'Która z liczb spełnia równanie $10x + 3 = 1$?'
    options:
      - text: '$-\frac{1}{5}$'
        correct: true
      - text: '$\frac{1}{5}$'
        feedback: 'Dla $\frac{1}{5}$ mamy $10 \cdot \frac{1}{5} + 3 = 2 + 3 = 5 \neq 1$.'
      - text: '$-\frac{2}{5}$'
        feedback: 'Dla $-\frac{2}{5}$ mamy $10 \cdot \left(-\frac{2}{5}\right) + 3 = -4 + 3 = -1 \neq 1$.'
      - text: '$-2$'
    explanation: 'Dla $x = -\frac{1}{5}$ otrzymujemy $L = 10 \cdot \left(-\frac{1}{5}\right) + 3 = -2 + 3 = 1 = P$.'
```

## Podsumowanie

- Liczba **spełnia równanie** (jest jego **rozwiązaniem**), gdy po wstawieniu jej w miejsce niewiadomej otrzymujemy **$L = P$**.
- Podczas sprawdzania zawsze obliczaj **osobno lewą stronę $L$** i **osobno prawą stronę $P$**, bez przenoszenia wyrazów między stronami.
- Gdy podstawiasz liczbę ujemną do potęgi, zawsze wpisuj ją w **nawiasie**, np. $(-2)^2 = 4$ oraz $(-2)^3 = -8$.
- Równania drugiego i trzeciego stopnia mogą mieć **więcej niż jedno** rozwiązanie (np. $x^2 - 5x + 6 = 0$ spełniają liczby $2$ i $3$).
- Rozwiązaniem równania pierwszego stopnia może być dowolna liczba wymierna – ułamek zwykły, liczba dziesiętna albo liczba ujemna.
