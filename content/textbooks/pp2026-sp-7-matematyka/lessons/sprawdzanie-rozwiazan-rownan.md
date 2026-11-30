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

$$
3x - 5 = 7
$$

Zamek otworzy się tylko wtedy, gdy zamiast litery $x$ wpiszesz liczbę, dla której lewa strona da dokładnie taki sam wynik jak prawa strona.

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Zamek szyfrowy: 3x − 5 = 7'
caption: 'Kliknij liczbę, wstaw ją za x i policz osobno lewą stronę L i prawą stronę P. Zamek otwiera się tylko przy L = P.'
height: 460
params: { tryb: sprawdz, rownanie: '3x-5=7' }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options:
      - { value: '3x-5=7', label: '3x − 5 = 7' }
      - { value: '6x-1=3x+1', label: '6x − 1 = 3x + 1' }
      - { value: '4x+1,5=2x+2', label: '4x + 1,5 = 2x + 2' }
steps:
  - title: Lewa i prawa strona
    text: 'Przed znakiem $=$ stoi lewa strona $L = 3x - 5$, za nim prawa strona $P = 7$.'
    state: { rownanie: '3x-5=7', x: '2', etap: 0 }
  - title: Wpisujemy 2
    text: 'Za $x$ wstawiamy $2$ i liczymy tylko lewą stronę: $L = 3 \cdot 2 - 5 = 6 - 5 = 1$.'
    state: { rownanie: '3x-5=7', x: '2', etap: 1 }
  - title: Prawa strona osobno
    text: 'Po prawej nie ma $x$, więc $P = 7$. Niczego nie przenosimy – każdą stronę liczymy osobno.'
    state: { rownanie: '3x-5=7', x: '2', etap: 2 }
  - title: Porównujemy
    text: 'Mamy $1 \neq 7$ – zamek zostaje zamknięty. Liczba $2$ nie spełnia równania.'
    state: { rownanie: '3x-5=7', x: '2', etap: 3 }
  - title: Teraz 4
    text: '$L = 3 \cdot 4 - 5 = 12 - 5 = 7$ i $P = 7$. Jest $L = P$ – zamek się otwiera: $4$ jest rozwiązaniem.'
    state: { rownanie: '3x-5=7', x: '4', etap: 3 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Dwa wyrażenia połączone znakiem $=$: lewa strona $L$ i prawa strona $P$.'
  - id: liczby
    name: Sprawdzane liczby
    text: 'Kliknij liczbę, którą chcesz wstawić w miejsce $x$.'
  - id: zamek
    name: Zamek
    text: 'Otwiera się tylko wtedy, gdy po wstawieniu liczby wychodzi $L = P$.'
  - id: ruchy
    name: Kolejne kroki
    text: 'Najpierw $L$, potem $P$, na końcu porównanie i wniosek.'
```

Spróbujmy wpisać $x = 2$: po lewej dostajemy $3 \cdot 2 - 5 = 1$ (bo $6 - 5 = 1$), a po prawej stoi $7$. Wyniki się nie zgadzają – zamek brzęczy na czerwono. Teraz wpiszmy $x = 4$: po lewej mamy $3 \cdot 4 - 5 = 7$ (bo $12 - 5 = 7$), a po prawej również $7$. Klik – zamek się otwiera!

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

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Ile rozwiązań? Sprawdzamy po kolei'
caption: 'Liczbę ujemną wstawiamy zawsze w nawiasie. Klikaj kolejne liczby i porównuj L z P.'
height: 460
params: { tryb: sprawdz, rownanie: 'x2-5x+6=0', x: '-2', etap: 3 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options:
      - { value: 'x2-5x+6=0', label: 'x² − 5x + 6 = 0' }
      - { value: 'x3=-8', label: 'x³ = −8' }
      - { value: 'x3-4x=0', label: 'x³ − 4x = 0' }
      - { value: '6x-1=3x+1', label: '6x − 1 = 3x + 1' }
      - { value: '4x+1,5=2x+2', label: '4x + 1,5 = 2x + 2' }
      - { value: '(x-1)/2=-3/4', label: '(x − 1)/2 = −3/4' }
steps:
  - title: Liczba ujemna w nawiasie
    text: 'Wstawiamy $-2$: $(-2)^2 = 4$ oraz $-5 \cdot (-2) = 10$, więc $L = 20$, a $P = 0$. Liczba $-2$ nie pasuje.'
    state: { rownanie: 'x2-5x+6=0', x: '-2', etap: 3 }
  - title: Liczba 2
    text: '$L = 4 - 10 + 6 = 0 = P$ – liczba $2$ jest rozwiązaniem.'
    state: { rownanie: 'x2-5x+6=0', x: '2', etap: 3 }
  - title: Liczba 3 też
    text: '$L = 9 - 15 + 6 = 0 = P$. To równanie drugiego stopnia ma **dwa** rozwiązania.'
    state: { rownanie: 'x2-5x+6=0', x: '3', etap: 3 }
  - title: Trzecia potęga liczby ujemnej
    text: '$(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8$, więc $-2$ spełnia równanie $x^3 = -8$. Kliknij $2$: wyjdzie $8 \neq -8$.'
    state: { rownanie: 'x3=-8', x: '-2', etap: 3 }
  - title: Aż trzy rozwiązania
    text: 'W równaniu $x^3 - 4x = 0$ każda z liczb $-2$, $0$ i $2$ daje $L = 0 = P$. Kliknij je po kolei.'
    state: { rownanie: 'x3-4x=0', x: '0', etap: 3 }
  - title: Ułamek zwykły
    text: '$6 \cdot \frac{2}{3} = 4$ i $3 \cdot \frac{2}{3} = 2$, więc $L = 3$ i $P = 3$. Rozwiązaniem może być ułamek.'
    state: { rownanie: '6x-1=3x+1', x: '2/3', etap: 3 }
  - title: Ujemny ułamek
    text: 'Kreska ułamkowa to dzielenie: $\left(-\frac{1}{2} - 1\right) : 2 = -\frac{3}{2} : 2 = -\frac{3}{4}$, czyli $L = P$.'
    state: { rownanie: '(x-1)/2=-3/4', x: '-1/2', etap: 3 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Lewa strona $L$ i prawa strona $P$ – każdą liczymy osobno.'
  - id: liczby
    name: Sprawdzane liczby
    text: 'Liczby z przykładów w lekcji. Ujemne trafiają do wzoru w nawiasie, np. $(-2)^2 = 4$.'
  - id: lewa
    name: Lewa strona
    text: 'Najpierw potęgi, potem mnożenie, na końcu dodawanie i odejmowanie.'
  - id: prawa
    name: Prawa strona
    text: 'Gdy po prawej nie ma $x$, po prostu ją przepisujemy.'
  - id: zamek
    name: Wniosek
    text: 'Zamek otwiera się, gdy $L = P$ – wtedy liczba jest rozwiązaniem (pierwiastkiem) równania.'
  - id: ruchy
    name: Kolejne kroki
    text: '„Od nowa” wraca do wyboru liczby.'
```

### Przykład 1 – równanie drugiego stopnia

```derivation
title: 'Przykład 1 – Sprawdzamy liczby −2, 2 oraz 3 w równaniu x² − 5x + 6 = 0'
intro: 'Prawa strona równania wynosi zawsze $P = 0$. Dla każdej sprawdzanej liczby obliczamy osobno lewą stronę $L = x^2 - 5x + 6$:'
steps:
  - label: 'Test 1 – Sprawdzamy $x = -2$'
    text: 'Liczbę ujemną $-2$ wpisujemy w nawiasie:'
    eq: 'L = (-2)^2 - 5 \cdot (-2) + 6'
    op: 'Obliczamy potęgę $(-2)^2 = 4$ oraz iloczyn $-5 \cdot (-2) = +10$'
    why: 'Kwadrat liczby ujemnej w nawiasie jest dodatni, a iloczyn dwóch liczb ujemnych też daje plus.'
  - eq: 'L = 4 + 10 + 6 = 20'
    note: 'Porównujemy z $P = 0$: mamy $L \neq P$, więc liczba $-2$ **nie spełnia** równania.'
    op: 'Sprawdzamy kolejną liczbę: $x = 2$'
    why: 'Wstawiamy $2$ w miejsce każdego $x$ w lewej stronie.'
  - label: 'Test 2 – Sprawdzamy $x = 2$'
    eq: 'L = 2^2 - 5 \cdot 2 + 6'
    op: 'Obliczamy $2^2 = 4$ i $5 \cdot 2 = 10$'
    why: 'Najpierw potęga i mnożenie, na końcu odejmowanie i dodawanie.'
  - eq: 'L = 4 - 10 + 6 = 0'
    note: 'Mamy **$L = P = 0$**, więc liczba $2$ **jest rozwiązaniem** równania.'
    op: 'Sprawdzamy jeszcze liczbę $x = 3$'
    why: 'Równanie drugiego stopnia może mieć więcej niż jedno rozwiązanie – sprawdzamy ostatniego kandydata.'
  - label: 'Test 3 – Sprawdzamy $x = 3$'
    eq: 'L = 3^2 - 5 \cdot 3 + 6'
    op: 'Obliczamy $3^2 = 9$ i $5 \cdot 3 = 15$'
    why: 'Liczymy wartość lewej strony i porównujemy z $P = 0$.'
  - eq: 'L = 9 - 15 + 6 = 0'
    note: 'Znów mamy **$L = P = 0$**, więc liczba $3$ **również jest rozwiązaniem**!'
result: 'Spośród podanych liczb równanie $x^2 - 5x + 6 = 0$ spełniają dwie liczby: **$x = 2$** oraz **$x = 3$**.'
```

### Przykład 2 – równanie trzeciego stopnia

```derivation
title: 'Przykład 2 – Sprawdzamy liczby 2 oraz −2 w równaniu x³ = −8'
intro: 'Prawa strona równania to $P = -8$. Podstawiamy obie liczby osobno do lewej strony $L = x^3$:'
steps:
  - label: 'Test 1 – Sprawdzamy $x = 2$'
    eq: 'L = 2^3 = 8'
    note: 'Mamy $8 \neq -8$ ($L \neq P$), więc liczba $2$ nie jest rozwiązaniem.'
    op: 'Sprawdzamy liczbę ujemną $x = -2$'
    why: 'Trzecia potęga (nieparzysta) liczby ujemnej daje wynik ujemny – wpisujemy $-2$ w nawiasie.'
  - label: 'Test 2 – Sprawdzamy $x = -2$'
    eq: 'L = (-2)^3 = (-2) \cdot (-2) \cdot (-2)'
    op: 'Mnożymy trzy razy liczbę $-2$'
    why: 'Najpierw $(-2) \cdot (-2) = 4$, a potem $4 \cdot (-2) = -8$.'
  - eq: 'L = -8'
    note: 'Prawa strona to $P = -8$, więc **$L = P$**!'
result: 'Rozwiązaniem równania $x^3 = -8$ jest liczba **$x = -2$** (liczba $2$ go nie spełnia).'
```

A co powiesz na równanie $x^3 - 4x = 0$? Gdy sprawdzisz po kolei $x = -2$, $x = 0$ i $x = 2$, w każdym z tych trzech przypadków dostaniesz $L = 0$ oraz $P = 0$! Równanie trzeciego stopnia potrafi mieć aż **trzy** różne rozwiązania.

```callout
kind: uwaga
title: 'Wielka pułapka: nawias wokół liczby ujemnej!'
text: |-
  Kiedy podstawiasz liczbę ujemną do potęgi, **zawsze bierz ją w nawias**!

  Dla $x = -3$:
  - poprawnie: $(-3)^2 = (-3) \cdot (-3)$, czyli $9$,
  - błędnie: $-3^2 = -(3 \cdot 3)$, czyli $-9$.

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

```derivation
title: 'Przykład 3 – Sprawdzamy x = 2/3 w równaniu 6x − 1 = 3x + 1'
steps:
  - label: 'Krok 1 – Lewa strona'
    eq: 'L = 6 \cdot \frac{2}{3} - 1'
    op: 'Skracamy $6$ z mianownikiem $3$'
    why: 'Po skróceniu przez $3$ dostajemy $2 \cdot 2 = 4$, dzięki czemu ułamek od razu znika.'
  - eq: 'L = 4 - 1 = 3'
    op: 'Obliczamy prawą stronę dla $x = \frac{2}{3}$'
    why: 'Każdą stronę liczymy osobno, bez przenoszenia wyrazów.'
  - label: 'Krok 2 – Prawa strona'
    eq: 'P = 3 \cdot \frac{2}{3} + 1'
    op: 'Skracamy $3$ z mianownikiem $3$ i dodajemy $1$'
    why: 'Otrzymujemy $2 + 1$ i porównujemy wynik z lewą stroną ($L = 3$).'
  - eq: 'P = 2 + 1 = 3'
    note: 'Otrzymaliśmy **$L = P = 3$**.'
result: 'Liczba **$x = \frac{2}{3}$ spełnia** równanie $6x - 1 = 3x + 1$.'
```

### Przykład 4 – ułamek dziesiętny

```derivation
title: 'Przykład 4 – Sprawdzamy x = 0,25 w równaniu 4x + 1,5 = 2x + 2'
steps:
  - label: 'Krok 1 – Lewa strona'
    eq: 'L = 4 \cdot 0{,}25 + 1{,}5'
    op: 'Wykonujemy mnożenie ($4 \cdot 0{,}25 = 1$) i dodajemy $1{,}5$'
    why: 'Cztery ćwiartki to dokładnie jedna całość, więc $4 \cdot 0{,}25 = 1$.'
  - eq: 'L = 1 + 1{,}5 = 2{,}5'
    op: 'Obliczamy prawą stronę dla $x = 0{,}25$'
    why: 'Sprawdzamy, czy prawa strona da taką samą wartość.'
  - label: 'Krok 2 – Prawa strona'
    eq: 'P = 2 \cdot 0{,}25 + 2'
    op: 'Wykonujemy mnożenie ($2 \cdot 0{,}25 = 0{,}5$) i dodajemy $2$'
    why: 'Dwie ćwiartki to połówka ($0{,}5$).'
  - eq: 'P = 0{,}5 + 2 = 2{,}5'
    note: 'Mamy **$L = P = 2{,}5$**.'
result: 'Liczba **$x = 0{,}25$ jest rozwiązaniem** równania $4x + 1{,}5 = 2x + 2$.'
```

### Przykład 5 – ujemny ułamek zwykły

```derivation
title: 'Przykład 5 – Sprawdzamy x = −1/2 w równaniu (x − 1)/2 = −3/4'
steps:
  - label: 'Krok 1 – Podstawienie do lewej strony'
    eq: 'L = \frac{-\frac{1}{2} - 1}{2}'
    op: 'Obliczamy licznik ułamka: $-\frac{1}{2} - 1 = -\frac{3}{2}$'
    why: 'Najpierw upraszczamy całe wyrażenie nad główną kreską ułamkową.'
  - eq: 'L = \frac{-\frac{3}{2}}{2}'
    op: 'Zamieniamy dzielenie przez $2$ na mnożenie przez odwrotność $\frac{1}{2}$'
    why: 'Główna kreska ułamkowa oznacza dzielenie przez $2$, czyli pomnożenie przez $\frac{1}{2}$.'
  - eq: 'L = -\frac{3}{2} \cdot \frac{1}{2}'
    op: 'Mnożymy liczniki i mianowniki'
    why: 'Wyznaczamy ostateczną wartość lewej strony, aby porównać ją z $P = -\frac{3}{4}$.'
  - eq: 'L = -\frac{3}{4}'
    note: 'Prawa strona nie zawiera $x$ i wynosi $P = -\frac{3}{4}$, więc **$L = P$**!'
result: 'Liczba **$x = -\frac{1}{2}$ spełnia** to równanie!'
```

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
intro: 'Prawa strona wynosi zawsze $P = 0$. Obliczamy osobno lewą stronę $L = x^2 - x - 6$ dla każdej z trzech liczb:'
steps:
  - label: 'Test 1 – Dla $x = -2$'
    eq: 'L = (-2)^2 - (-2) - 6'
    op: 'Obliczamy $(-2)^2 = 4$ oraz $-(-2) = +2$'
    why: 'Liczbę ujemną zawsze bierzemy w nawias, a odjęcie liczby ujemnej to dodanie liczby dodatniej.'
  - eq: 'L = 4 + 2 - 6 = 0'
    note: 'Mamy **$L = P = 0$**, więc $-2$ **spełnia** równanie.'
    op: 'Sprawdzamy drugą liczbę: $x = 2$'
    why: 'Wstawiamy $2$ za każde $x$ w lewej stronie.'
  - label: 'Test 2 – Dla $x = 2$'
    eq: 'L = 2^2 - 2 - 6'
    op: 'Obliczamy $2^2 = 4$ i wykonujemy odejmowania'
    why: 'Porównujemy wynik lewej strony z $P = 0$.'
  - eq: 'L = 4 - 2 - 6 = -4'
    note: 'Mamy $-4 \neq 0$ ($L \neq P$), więc $2$ **nie spełnia** równania.'
    op: 'Sprawdzamy trzecią liczbę: $x = 3$'
    why: 'Został ostatni kandydat do sprawdzenia.'
  - label: 'Test 3 – Dla $x = 3$'
    eq: 'L = 3^2 - 3 - 6'
    op: 'Obliczamy $3^2 = 9$ i wykonujemy odejmowania'
    why: 'Sprawdzamy, czy lewa strona wyzeruje się również dla $x = 3$.'
  - eq: 'L = 9 - 3 - 6 = 0'
    note: 'Mamy **$L = P = 0$**, więc $3$ **spełnia** równanie.'
result: 'Rozwiązaniami spośród podanych liczb są **$-2$** oraz **$3$**.'
```

```reveal
title: 'Zadanie 2 – test równania trzeciego stopnia'
prompt: 'Sprawdź, czy liczba $x = -2$ albo liczba $x = 2$ jest rozwiązaniem równania $x^3 + x = -10$.'
hint: 'Oblicz najpierw $(-2)^3$ oraz $2^3$, a dopiero potem dodaj wartość $x$.'
steps:
  - label: 'Test 1 – Dla $x = -2$'
    eq: 'L = (-2)^3 + (-2)'
    op: 'Obliczamy trzecią potęgę $(-2)^3 = -8$'
    why: 'Nieparzysta potęga liczby ujemnej pozostaje ujemna.'
  - eq: 'L = -8 - 2 = -10'
    note: 'Prawa strona wynosi $P = -10$, więc **$L = P$** – liczba $-2$ **jest rozwiązaniem**.'
    op: 'Sprawdzamy teraz liczbę $x = 2$'
    why: 'Podstawiamy $2$ do lewej strony, aby sprawdzić drugą propozycję.'
  - label: 'Test 2 – Dla $x = 2$'
    eq: 'L = 2^3 + 2'
    op: 'Obliczamy $2^3 = 8$ i dodajemy $2$'
    why: 'Porównujemy otrzymaną wartość z prawą stroną $P = -10$.'
  - eq: 'L = 8 + 2 = 10'
    note: 'Mamy $10 \neq -10$ ($L \neq P$), więc liczba $2$ **nie spełnia** równania.'
result: 'Rozwiązaniem równania jest **$-2$**, natomiast liczba **$2$** go nie spełnia.'
```

```reveal
title: 'Zadanie 3 – ujemny ułamek w równaniu pierwszego stopnia'
prompt: 'Sprawdź, czy liczba $x = -\frac{3}{4}$ spełnia równanie $8x + 5 = 4x + 2$.'
hint: 'Zastąp $x$ ułamkiem $-\frac{3}{4}$ najpierw w lewej, a potem w prawej stronie równania i skróć mianownik 4.'
steps:
  - label: 'Krok 1 – Lewa strona'
    eq: 'L = 8 \cdot \left(-\frac{3}{4}\right) + 5'
    op: 'Skracamy $8$ z mianownikiem $4$ ($\frac{8}{4} = 2$)'
    why: 'Skrócenie ułamka przed mnożeniem daje od razu proste liczby całkowite: $2 \cdot (-3) = -6$.'
  - eq: 'L = -6 + 5 = -1'
    op: 'Obliczamy osobno prawą stronę dla $x = -\frac{3}{4}$'
    why: 'Podczas sprawdzania nigdy nie przenosimy wyrazów – liczymy prawą stronę niezależnie.'
  - label: 'Krok 2 – Prawa strona'
    eq: 'P = 4 \cdot \left(-\frac{3}{4}\right) + 2'
    op: 'Skracamy $4$ z mianownikiem $4$ i dodajemy $2$'
    why: 'Czwórki znoszą się całkowicie, zostaje $-3 + 2$.'
  - eq: 'P = -3 + 2 = -1'
    note: 'Mamy **$L = P = -1$**!'
result: 'Ponieważ $L = P$, liczba **$-\frac{3}{4}$ spełnia równanie**.'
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
    explanation: |
      Podstawiamy $x = 4$ osobno do lewej i prawej strony równania:

      $$
      L = 4 \cdot 4 - 7 = 9
      $$

      $$
      P = 4 + 5 = 9
      $$

      Otrzymujemy $L = P$, więc liczba $4$ spełnia równanie.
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
    explanation: |
      Dla $x = -1$ mamy $(-1)^3 = -1$, więc lewa strona wynosi:

      $$
      L = (-1)^3 + 1 = -1 + 1
      $$

      $$
      L = 0
      $$

      Ponieważ $P = 0$, zachodzi $L = P$.
  - question: 'Czy liczba $x = 1{,}5$ jest rozwiązaniem równania $2x + 4 = 6x - 2$?'
    options:
      - text: 'Tak, bo $L = 7$ i $P = 7$'
        correct: true
      - text: 'Nie, bo $L = 7$, a $P = 8$'
        feedback: 'Sprawdź mnożenie $6 \cdot 1{,}5$: to dokładnie $9$, a $9 - 2 = 7$.'
      - text: 'Nie, bo $L = 5{,}5$, a $P = 7$'
        feedback: 'Zapis $2x$ oznacza mnożenie $2 \cdot 1{,}5 = 3$, a nie dodawanie!'
      - text: 'Tak, bo $L = 5$ i $P = 5$'
    explanation: |
      Obliczamy osobno lewą i prawą stronę dla $x = 1{,}5$:

      $$
      L = 2 \cdot 1{,}5 + 4 = 3 + 4
      $$

      $$
      L = 7
      $$

      $$
      P = 6 \cdot 1{,}5 - 2 = 9 - 2
      $$

      $$
      P = 7
      $$

      Ponieważ $L = P$, liczba $1{,}5$ spełnia równanie.
  - question: 'Która z liczb spełnia równanie $10x + 3 = 1$?'
    options:
      - text: '$-\frac{1}{5}$'
        correct: true
      - text: '$\frac{1}{5}$'
        feedback: 'Dla $\frac{1}{5}$ mamy $10 \cdot \frac{1}{5} = 2$, a po dodaniu $3$ dostajemy $5 \neq 1$.'
      - text: '$-\frac{2}{5}$'
        feedback: 'Dla $-\frac{2}{5}$ mamy $10 \cdot \left(-\frac{2}{5}\right) = -4$, a po dodaniu $3$ dostajemy $-1 \neq 1$.'
      - text: '$-2$'
    explanation: |
      Podstawiamy $x = -\frac{1}{5}$ do lewej strony i skracamy $10$ z mianownikiem $5$:

      $$
      L = 10 \cdot \left(-\frac{1}{5}\right) + 3 = -2 + 3
      $$

      $$
      L = 1
      $$

      Prawa strona wynosi $P = 1$, więc $L = P$.
```

## Podsumowanie

- Liczba **spełnia równanie** (jest jego **rozwiązaniem**), gdy po wstawieniu jej w miejsce niewiadomej otrzymujemy **$L = P$**.
- Podczas sprawdzania zawsze obliczaj **osobno lewą stronę $L$** i **osobno prawą stronę $P$**, bez przenoszenia wyrazów między stronami.
- Gdy podstawiasz liczbę ujemną do potęgi, zawsze wpisuj ją w **nawiasie**, np. $(-2)^2 = 4$ oraz $(-2)^3 = -8$.
- Równania drugiego i trzeciego stopnia mogą mieć **więcej niż jedno** rozwiązanie (np. $x^2 - 5x + 6 = 0$ spełniają liczby $2$ i $3$).
- Rozwiązaniem równania pierwszego stopnia może być dowolna liczba wymierna – ułamek zwykły, liczba dziesiętna albo liczba ujemna.
