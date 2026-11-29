---
title: "Obliczanie wartości wyrażeń i korzystanie ze wzorów"
requirements: ["kl4-6.3.2", "kl4-6.3.3"]
minutes: 45
status: szkic
goals:
  - 'obliczysz wartość liczbową wyrażenia algebraicznego po podstawieniu liczb naturalnych, ułamków i liczb ujemnych,'
  - 'unikniesz dwóch najczęstszych pułapek: zapomnienia o ukrytym znaku mnożenia oraz zgubienia nawiasu przy liczbie ujemnej,'
  - 'zastosujesz gotowe wzory do obliczeń z codziennego życia i zinterpretujesz otrzymany wynik.'
keywords: [wartość wyrażenia algebraicznego, podstawianie, liczby ujemne, ułamki, wzór, interpretacja wyniku]
---

## Otwieramy pudełko i wrzucamy konkretną liczbę

Wyobraź sobie wyrażenie algebraiczne jak maszynę liczącą z napisem na obudowie, na przykład **$3x + 5$**. Dopóki nic nie wrzucisz do otworu podpisanego $x$, maszyna czeka w gotowości. W chwili, gdy wrzucisz liczbę **$4$**, maszyna wykonuje swój przepis – mnoży przez $3$ i dodaje $5$ – a na ekranie wyświetla wynik **$17$**.

```scene
model: matematyka/wyrazenie-z-literami
title: Maszyna liczy wartość wyrażenia
caption: 'Wybierz wyrażenie i liczbę w pudełku. Gdy rachunek nie jest skończony, przycisk w scenie liczy następne działanie.'
height: 460
params: { tryb: maszyna, dzialania: '*3 +5' }
controls:
  - id: dzialania
    label: Wyrażenie
    type: choice
    options:
      - { value: '*3 +5', label: 3x + 5 }
      - { value: '*4', label: 4x }
      - { value: '*2 +3', label: 2x + 3 }
      - { value: 'a|10-', label: 10 − a }
      - { value: 'y|*3 12-', label: 12 − 3y }
      - { value: '*6 -1,5', label: '6x − 1,5' }
      - { value: 'a|*2 +6 :3', label: '(2a + 6) : 3' }
  - { id: x, label: Liczba w pudełku, type: slider, min: -6, max: 10, step: 0.5, value: 4 }
  - id: pulapka
    label: Typowy błąd
    type: choice
    options: [{ value: brak, label: ukryj }, { value: sklej, label: sklejone cyfry }, { value: nawias, label: zgubiony minus }]
steps:
  - title: Przepis na obudowie
    text: 'Maszyna z napisem $3x + 5$ liczbę z pudełka mnoży przez $3$, a potem dodaje $5$. Puste pudełko jest podpisane literą $x$.'
    focus: dzialania
    state: { dzialania: '*3 +5', litera: true, pulapka: brak }
  - title: Wrzucamy 4
    text: 'W miejsce litery wpisujemy $4$ i przywracamy kropkę: $3 \cdot 4 + 5$. Kliknij w scenie „policz” – maszyna wykona pierwsze działanie.'
    focus: pudelko
    state: { dzialania: '*3 +5', x: 4, etap: 0, pulapka: brak }
  - title: Wartość wyrażenia
    text: 'Najpierw mnożenie, potem dodawanie: $3 \cdot 4 + 5 = 12 + 5 = 17$. Liczba $17$ to **wartość** wyrażenia $3x + 5$ dla $x = 4$.'
    focus: wynik
    state: { dzialania: '*3 +5', x: 4, pulapka: brak }
  - title: 'Pułapka 1: sklejone cyfry'
    text: 'Dla $x = 7$ zapis $4x$ to $4 \cdot 7 = 28$, a nie $47$. Ukryta kropka mnożenia musi wrócić.'
    focus: zapis
    state: { dzialania: '*4', x: 7, pulapka: sklej }
  - title: 'Pułapka 2: liczba ujemna w nawiasie'
    text: 'Dla $x = -4$: $2 \cdot (-4) + 3 = -8 + 3 = -5$. Nawias chroni minus liczby z pudełka.'
    focus: zapis
    state: { dzialania: '*2 +3', x: -4, pulapka: brak }
  - title: Odejmujemy liczbę ujemną
    text: 'Dla $a = -3$ bez nawiasu wychodzi błędne $10 - 3 = 7$. Z nawiasem: $10 - (-3) = 10 + 3 = 13$.'
    focus: zapis
    state: { dzialania: 'a|10-', x: -3, pulapka: nawias }
  - title: Ułamek dziesiętny w pudełku
    text: 'Do pudełka można włożyć także ułamek: $6 \cdot 0{,}5 - 1{,}5 = 3 - 1{,}5 = 1{,}5$.'
    state: { dzialania: '*6 -1,5', x: 0.5, pulapka: brak }
  - title: Kreska ułamkowa jak nawias
    text: 'W $\frac{2a + 6}{3}$ najpierw liczymy cały licznik, potem dzielimy: $\frac{2 \cdot 4{,}5 + 6}{3} = \frac{15}{3} = 5$.'
    state: { dzialania: 'a|*2 +6 :3', x: 4.5, pulapka: brak }
parts:
  - id: pudelko
    name: Pudełko z literą
    text: 'Miejsce na liczbę. Zamknięte pudełko podpisujemy literą – to **zmienna**. Otwarte pokazuje liczbę, którą do niego włożono.'
  - id: dzialania
    name: Łańcuch działań
    text: 'Działania wykonywane po kolei na liczbie z pudełka. W okienkach – wynik po każdym działaniu albo kawałek wyrażenia.'
  - id: wynik
    name: Wynik
    text: 'To, co wychodzi z całego łańcucha: z literą w pudełku – **wyrażenie algebraiczne**, z liczbą – jego **wartość**.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie, podstawienie liczby (z kropką mnożenia i nawiasem przy liczbie ujemnej) i kolejne rachunki.'
```

Liczbę, którą otrzymujemy po wstawieniu konkretnej wartości w miejsce litery (lub liter) i wykonaniu wszystkich działań, nazywamy **wartością liczbową wyrażenia algebraicznego**.

```callout
kind: definicja
title: 'Wartość liczbowa wyrażenia algebraicznego'
text: |-
  Aby obliczyć **wartość liczbową wyrażenia algebraicznego** dla podanej wartości zmiennej:
  1. w każde miejsce, gdzie występuje litera, wpisz podaną liczbę (przywracając ukryty znak mnożenia!),
  2. wykonaj obliczenia zgodnie z kolejnością działań.

  Przykład: wartość wyrażenia $3x + 5$ dla $x = 4$ wynosi:
  $$3 \cdot 4 + 5 = 12 + 5 = 17$$
```

## Dwie wielkie pułapki przy podstawianiu

Sam pomysł podstawiania jest banalnie prosty – ale dwie drobne pułapki potrafią zepsuć nawet najprostszy rachunek. Poznaj je raz na zawsze!

### Pułapka 1: Ukryty znak mnożenia musi wrócić!

W zapisie $4x$ pomiędzy $4$ a $x$ ukrywa się kropka mnożenia: $4 \cdot x$. Gdy podstawiamy $x = 7$, NIE wolno skleić cyfr w liczbę $47$ – trzeba przywrócić mnożenie:

$$
4x = 4 \cdot 7 = 28
$$

### Pułapka 2: Liczby ujemne zawsze wkładaj w nawias!

Wyobraź sobie, że liczba ujemna to gorący kubek – żeby się nie poparzyć znakami, zawsze bierz ją przez „rękawicę ochronną”, czyli **nawias**! Zobacz, jak świetnie to działa w dwóch przykładach:

1. Oblicz wartość wyrażenia $2x + 3$ dla $x = -4$:
   $$2 \cdot (-4) + 3 = -8 + 3 = -5$$
2. Oblicz wartość wyrażenia $10 - a$ dla $a = -3$:
   $$10 - (-3) = 10 + 3 = 13$$

Widzisz? Bez nawiasu łatwo byłoby napisać „$10 - 3 = 7$” i zgubić drugi minus. Nawias chroni znak liczby ujemnej i przypomina, że odjęcie liczby ujemnej to dodanie liczby przeciwnej!

```callout
kind: zapamietaj
title: 'Trzy żelazne zasady podstawiania'
text: |-
  - **Przywróć ukrytą kropkę:** $5x$ dla $x = 2$ to $5 \cdot 2 = 10$ (nie $52$).
  - **Liczbę ujemną zawsze wpisuj w nawias:** w $12 - 3y$ dla $y = -4$ piszemy $12 - 3 \cdot (-4) = 12 - (-12) = 12 + 12 = 24$.
  - **Pilnuj kolejności działań:** najpierw nawiasy i potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.
```

## Ułamki zwykłe, dziesiętne i dwie litery naraz

W miejsce liter możesz wstawiać dowolne liczby wymierne – także ułamki zwykłe i dziesiętne. Często zdarza się, że wyrażenie zawiera więcej niż jedną literę, np. $a$ i $b$. Wtedy każdą literę zamieniamy na przypisaną jej liczbę!

Sprawdź kilka wzorcowych obliczeń w tabeli:

| Wyrażenie | Podstawiane liczby | Zapis z podstawieniem | Wynik |
| :--- | :--- | :--- | ---: |
| $6x - 1{,}5$ | $x = 0{,}5$ | $6 \cdot 0{,}5 - 1{,}5 = 3 - 1{,}5$ | $1{,}5$ |
| $\frac{3}{4}a + 2$ | $a = 8$ | $\frac{3}{4} \cdot 8 + 2 = 6 + 2$ | $8$ |
| $5x - 7$ | $x = -2$ | $5 \cdot (-2) - 7 = -10 - 7$ | $-17$ |
| $\frac{2a + 6}{3}$ | $a = 4{,}5$ | $\frac{2 \cdot 4{,}5 + 6}{3} = \frac{9 + 6}{3} = \frac{15}{3}$ | $5$ |
| $4p - 2q$ | $p = \frac{3}{2},\ q = -1$ | $4 \cdot \frac{3}{2} - 2 \cdot (-1) = 6 - (-2) = 6 + 2$ | $8$ |

```callout
kind: wskazowka
title: 'Długa kreska ułamkowa działa jak nawias'
text: |-
  W wyrażeniu $\frac{2a + 6}{3}$ najpierw obliczamy cały **licznik** ($2a + 6$), a dopiero otrzymany wynik dzielimy przez mianownik $3$.
```

## Wynik to nie tylko liczba – sprawdź, co oznacza w zadaniu!

Obliczenie wartości wzoru nabiera prawdziwego sensu dopiero wtedy, gdy zinterpretujemy otrzymaną liczbę w kontekście świata rzeczywistego. Zobacz dwa przykłady!

### Przykład 1: Temperatura w górach (wynik ujemny ma sens!)

```scene
model: matematyka/wyrazenie-z-literami
title: Temperatura w górach ze wzoru
caption: 'Przesuń suwak wysokości. Każdy kilometr w górę to 6 °C mniej; wynik poniżej zera oznacza mróz.'
height: 460
params: { tryb: maszyna, dzialania: 'T=h|*6 14-', jedn: '°C', podpis: temperatura }
controls:
  - id: dzialania
    label: Temperatura w mieście
    type: choice
    options: [{ value: 'T=h|*6 14-', label: '14 °C' }, { value: 'T=h|*6 10-', label: '10 °C' }]
  - { id: x, label: 'Wysokość h (km)', type: slider, min: 0, max: 3, step: 0.5, value: 0 }
steps:
  - title: Na dole, w mieście
    text: 'Dla $h = 0$: $T = 14 - 6 \cdot 0 = 14$, czyli $14^\circ\text{C}$ – tyle pokazuje termometr w Zakopanem.'
    focus: pudelko
    state: { dzialania: 'T=h|*6 14-', x: 0 }
  - title: Kilometr wyżej
    text: 'Dla $h = 1$ najpierw mnożenie $6 \cdot 1 = 6$, potem odejmowanie: $14 - 6 = 8$, czyli $8^\circ\text{C}$.'
    focus: dzialania
    state: { dzialania: 'T=h|*6 14-', x: 1 }
  - title: Trzy kilometry
    text: 'Dla $h = 3$: $14 - 6 \cdot 3 = 14 - 18 = -4$. Wynik ujemny to mróz $-4^\circ\text{C}$, choć w mieście jest ciepło.'
    focus: wynik
    state: { dzialania: 'T=h|*6 14-', x: 3 }
  - title: Inny dzień
    text: 'W mieście $10^\circ\text{C}$, wysokość $2{,}5\ \text{km}$: $10 - 6 \cdot 2{,}5 = 10 - 15 = -5$, czyli $-5^\circ\text{C}$.'
    focus: zapis
    state: { dzialania: 'T=h|*6 10-', x: 2.5 }
parts:
  - id: pudelko
    name: Wysokość h
    text: 'Pudełko $h$ – o ile kilometrów wznosimy się ponad miasto.'
  - id: dzialania
    name: Łańcuch wzoru
    text: 'Najpierw $6 \cdot h$ (o tyle stopni chłodniej), potem odejmujemy to od temperatury w mieście.'
  - id: wynik
    name: Temperatura T
    text: 'Wynik w stopniach Celsjusza. Liczba ujemna oznacza mróz.'
  - id: zapis
    name: Zapis
    text: 'Wzór, podstawienie wysokości i kolejne rachunki.'
```

W dolnych warstwach atmosfery wraz ze wzrostem wysokości powietrze robi się coraz chłodniejsze – w przybliżeniu o $6^\circ\text{C}$ na każdy kilometr w górę. Temperaturę $T$ (w stopniach Celsjusza) na wysokości $h$ kilometrów ponad miastem można oszacować wzorem:

$$
T = T_0 - 6h
$$

gdzie $T_0$ to temperatura w mieście na dole. Załóżmy, że w Zakopanem termometr pokazuje $T_0 = 14^\circ\text{C}$, a wspinaczka lub lot balonem sięga $h = 3\ \text{km}$ wyżej:

$$
T = 14 - 6 \cdot 3 = 14 - 18 = -4
$$

**Interpretacja wyniku:** Wynik $-4$ oznacza, że na wysokości $3\ \text{km}$ panuje mróz **$-4^\circ\text{C}$** – mimo że w mieście jest przyjemnie ciepło! A dla $h = 2{,}5\ \text{km}$ przy $T_0 = 10^\circ\text{C}$ dostaniemy $T = 10 - 6 \cdot 2{,}5 = 10 - 15 = -5^\circ\text{C}$.

### Przykład 2: Porównywanie dwóch ofert druku zdjęć

Dwa punkty fotograficzne wyceniają odbitki według różnych wzorów, gdzie $n$ to liczba zdjęć:
- Sklep A: $K_A = 1{,}20n + 8$ (tańsze zdjęcie, ale płatna dostawa $8\ \text{zł}$),
- Sklep B: $K_B = 1{,}80n$ (droższe zdjęcie, ale darmowa dostawa).

Sprawdźmy oba wzory dla **$n = 10$** zdjęć i dla **$n = 20$** zdjęć:
- Dla $n = 10$: Sklep A kosztuje $1{,}20 \cdot 10 + 8 = 12 + 8 = 20\ \text{zł}$, a Sklep B tylko $1{,}80 \cdot 10 = 18\ \text{zł}$. Przy małym zamówieniu wygrywa **Sklep B** (taniej o $2\ \text{zł}$).
- Dla $n = 20$: Sklep A kosztuje $1{,}20 \cdot 20 + 8 = 24 + 8 = 32\ \text{zł}$, a Sklep B aż $1{,}80 \cdot 20 = 36\ \text{zł}$. Przy większym zamówieniu wygrywa **Sklep A** (taniej o $4\ \text{zł}$)!

```steps
title: 'Jak mądrze korzystać ze wzoru w zadaniu praktycznym?'
steps:
  - icon: '🏷️'
    title: 'Sprawdź znaczenie każdej litery i jednostki'
    text: 'Upewnij się, czy czas $t$ ma być w godzinach czy minutach, a długość w centymetrach czy metrach. W razie potrzeby najpierw zamień jednostki.'
  - icon: '📥'
    title: 'Podstaw dane liczby w miejsce liter'
    text: 'Pamiętaj o ukrytym znaku mnożenia i o nawiasach przy liczbach ujemnych.'
  - icon: '🧮'
    title: 'Policz uważnie według kolejności działań'
    text: 'Zapisuj kolejne linijki jedna pod drugą – wtedy od razu wyłapiesz ewentualną pomyłkę rachunkową.'
  - icon: '💬'
    title: 'Przeczytaj wynik pełnym zdaniem'
    text: 'Dopisz jednostkę i oceń, czy wynik ma sens w danej sytuacji (np. czy mróz $-4^\circ\text{C}$ w górach jest realistyczny, albo która oferta jest tańsza).'
done: 'Wzór nie ma już przed Tobą żadnych tajemnic!'
```

## Poćwicz w praktyce

```match
title: 'Połącz wyrażenie (z podaną liczbą) z jego wartością liczbową'
pairs:
  - { left: '$4x - 5$ dla $x = 3$', right: '$7$' }
  - { left: '$4x - 5$ dla $x = -2$', right: '$-13$' }
  - { left: '$10 - 2a$ dla $a = -3$', right: '$16$' }
  - { left: '$\frac{1}{2}m + 4$ dla $m = 8$', right: '$8$' }
  - { left: '$3(k + 2)$ dla $k = -5$', right: '$-9$' }
  - { left: '$2{,}5t - 1$ dla $t = 4$', right: '$9$' }
```

```reveal
title: 'Zadanie 1 – trening z ujemnymi i ułamkami'
prompt: 'Oblicz wartość wyrażenia $6a - 4b$ dla: a) $a = 2$, $b = 5$; b) $a = -3$, $b = -2$; c) $a = \frac{1}{3}$, $b = 0{,}5$.'
hint: 'W podpunkcie b wpisz obie liczby ujemne w nawiasy: $6 \cdot (-3) - 4 \cdot (-2)$. W podpunkcie c policz osobno $6 \cdot \frac{1}{3}$ oraz $4 \cdot 0{,}5$.'
answer: |-
  - a) $6 \cdot 2 - 4 \cdot 5 = 12 - 20 = -8$.
  - b) $6 \cdot (-3) - 4 \cdot (-2) = -18 - (-8) = -18 + 8 = -10$.
  - c) $6 \cdot \frac{1}{3} - 4 \cdot 0{,}5 = 2 - 2 = 0$.
```

```reveal
title: 'Zadanie 2 – pole trójkąta ze wzoru'
prompt: 'Pole trójkąta obliczamy ze wzoru $P = \frac{a \cdot h}{2}$, gdzie $a$ to długość podstawy, a $h$ to wysokość opuszczona na tę podstawę. Oblicz pole trójkąta, gdy: a) $a = 7\ \text{cm}$, $h = 4\ \text{cm}$; b) $a = 5{,}4\ \text{cm}$, $h = 5\ \text{cm}$.'
hint: 'Najpierw pomnóż $a \cdot h$, a potem wynik podziel przez $2$ (albo skróć przed mnożeniem parzystą liczbę z dwójką w mianowniku).'
answer: |-
  - a) $P = \frac{7 \cdot 4}{2} = \frac{28}{2} = 14\ \text{cm}^2$.
  - b) $P = \frac{5{,}4 \cdot 5}{2} = \frac{27}{2} = 13{,}5\ \text{cm}^2$ (można też najpierw podzielić $5{,}4 : 2 = 2{,}7$, a potem $2{,}7 \cdot 5 = 13{,}5\ \text{cm}^2$).
```

```reveal
title: 'Zadanie 3 – kieszonkowe i abonament na rolki'
prompt: 'Na krytym torze wrotkarskim można wybrać bilet pojedynczy ($18\ \text{zł}$ za wejście) albo kartę klubową: $30\ \text{zł}$ opłaty miesięcznej plus $12\ \text{zł}$ za każde wejście ($K = 12n + 30$). Sprawdź, która opcja bardziej się opłaca, jeśli w miesiącu planujesz: a) $4$ wizyty, b) $6$ wizyt, c) $5$ wizyt.'
hint: 'Porównaj dla każdego $n$ wartość $18n$ z wartością $12n + 30$.'
answer: |-
  - a) Dla $n = 4$: bilety pojedyncze kosztują $18 \cdot 4 = 72\ \text{zł}$, a z kartą klubową $12 \cdot 4 + 30 = 48 + 30 = 78\ \text{zł}$. **Lepiej wybrać bilety pojedyncze** (taniej o $6\ \text{zł}$).
  - b) Dla $n = 6$: bilety pojedyncze kosztują $18 \cdot 6 = 108\ \text{zł}$, a z kartą klubową $12 \cdot 6 + 30 = 72 + 30 = 102\ \text{zł}$. **Lepiej wybrać kartę klubową** (taniej o $6\ \text{zł}$).
  - c) Dla $n = 5$: bilety pojedyncze to $18 \cdot 5 = 90\ \text{zł}$, a z kartą klubową $12 \cdot 5 + 30 = 60 + 30 = 90\ \text{zł}$. **Obie opcje kosztują dokładnie tyle samo!**
```

## Sprawdź się

```quiz
title: 'Wartości wyrażeń i wzory'
questions:
  - question: 'Jaka jest wartość wyrażenia $3x + 2$ dla $x = 5$?'
    options:
      - text: '$17$'
        correct: true
      - text: '$37$'
        feedback: 'Uwaga na ukryty znak mnożenia! $3x$ oznacza $3 \cdot x$, czyli $3 \cdot 5 = 15$, a nie $35$.'
      - text: '$21$'
        feedback: 'Najpierw mnożymy $3 \cdot 5 = 15$, a dopiero potem dodajemy $2$.'
      - text: '$10$'
        feedback: 'Sprawdź: $3 \cdot 5$ to $15$, a nie $8$.'
    explanation: 'Podstawiamy $x = 5$: $3 \cdot 5 + 2 = 15 + 2 = 17$.'
  - question: 'Ile wynosi wartość wyrażenia $8 - 2a$ dla $a = -3$?'
    options:
      - text: '$14$'
        correct: true
      - text: '$2$'
        feedback: 'Pamiętaj o nawiasie przy liczbie ujemnej: $8 - 2 \cdot (-3) = 8 - (-6) = 8 + 6$, a nie $8 - 6$!'
      - text: '$-18$'
        feedback: 'Zgodnie z kolejnością działań najpierw wykonujemy mnożenie $2 \cdot (-3) = -6$, a dopiero potem odejmowanie od $8$.'
      - text: '$-14$'
        feedback: 'Sprawdź znaki: $8 - (-6)$ daje wynik dodatni.'
    explanation: 'Wstawiamy $a = -3$ w nawiasie: $8 - 2 \cdot (-3) = 8 - (-6) = 8 + 6 = 14$.'
  - question: 'Oblicz wartość wyrażenia $\frac{3}{5}k + 1{,}2$ dla $k = 10$.'
    options:
      - text: '$7{,}2$'
        correct: true
      - text: '$6{,}2$'
        feedback: 'Sprawdź obliczenie: $\frac{3}{5} \cdot 10 = 6$, a $6 + 1{,}2 = 7{,}2$.'
      - text: '$16{,}2$'
        feedback: 'Pamiętaj: $\frac{3}{5} \cdot 10 = \frac{30}{5} = 6$, nie $15$.'
      - text: '$7{,}5$'
        feedback: 'Dodajemy $1{,}2$, więc część dziesiętna wyniku to $2$, nie $5$.'
    explanation: '$\frac{3}{5} \cdot 10 = 6$, a następnie $6 + 1{,}2 = 7{,}2$.'
  - question: 'Wartość wyrażenia $5(m - 4)$ dla $m = 1$ jest równa:'
    options:
      - text: '$-15$'
        correct: true
      - text: '$1$'
        feedback: 'Najpierw policz działanie w nawiasie: $1 - 4 = -3$, a potem pomnóż przez $5$.'
      - text: '$15$'
        feedback: 'Uwaga na znak! $1 - 4 = -3$, a $5 \cdot (-3)$ jest liczbą ujemną.'
      - text: '$-19$'
        feedback: 'Liczba $5$ mnoży cały nawias $(1 - 4)$, nie tylko samą jedynkę.'
    explanation: 'Najpierw obliczamy nawias: $1 - 4 = -3$, a potem mnożymy: $5 \cdot (-3) = -15$.'
  - question: 'Wzór $T = 12 - 6h$ określa temperaturę w stopniach Celsjusza na wysokości $h\ \text{km}$ nad ziemią. Co oznacza wartość otrzymana dla $h = 2{,}5$?'
    options:
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $-3^\circ\text{C}$ (panuje mróz).'
        correct: true
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $+3^\circ\text{C}$.'
        feedback: 'Policz uważnie: $6 \cdot 2{,}5 = 15$, a $12 - 15 = -3$.'
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $15^\circ\text{C}$.'
        feedback: '$15^\circ\text{C}$ to tylko spadek temperatury – trzeba go odjąć od $12^\circ\text{C}$.'
      - text: 'Taki wynik jest niemożliwy, bo temperatura nie może być ujemna.'
        feedback: 'Temperatura w stopniach Celsjusza jak najbardziej może być ujemna – oznacza po prostu mróz poniżej zera!'
    explanation: 'Podstawiamy $h = 2{,}5$: $T = 12 - 6 \cdot 2{,}5 = 12 - 15 = -3^\circ\text{C}$.'
```

## Podsumowanie

- **Wartość liczbowa wyrażenia** to wynik otrzymany po podstawieniu konkretnych liczb w miejsce liter i wykonaniu działań.
- Zawsze przywracaj ukryty znak mnożenia: dla $x = 6$ zapis $4x$ oznacza $4 \cdot 6 = 24$, a nie $46$.
- Liczby ujemne zawsze wstawiaj w **nawiasach**, żeby nie zgubić znaku (np. $10 - (-3) = 13$).
- Przestrzegaj kolejności działań i pamiętaj, że długa kreska ułamkowa grupuje cały licznik i cały mianownik.
- W zadaniach praktycznych zawsze na końcu sprawdź jednostkę i wyjaśnij, co otrzymana liczba oznacza w opisywanej sytuacji.
