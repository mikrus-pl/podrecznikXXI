---
title: Ułamek jako wynik dzielenia
requirements: ["kl4-6.1.18"]
minutes: 45
status: szkic
goals:
  - zobaczysz, że kreska ułamkowa oznacza dzielenie,
  - zapiszesz wynik dzielenia dwóch liczb naturalnych w postaci ułamka,
  - rozwiążesz zadania o sprawiedliwym podziale.
keywords: [dzielenie, iloraz, kreska ułamkowa]
---

## Trzy pizze, cztery osoby

Na urodzinach Zosi zostały **3 pizze**, a przy stole siedzą **4 osoby**. Jak podzielić je sprawiedliwie?

```steps
title: Sprawiedliwy podział
steps:
  - icon: 🍕
    text: 'Są **3** pizze i **4** osoby. Po całej pizzy dla każdego nie wystarczy.'
  - text: 'Kroimy **każdą** pizzę na **4 równe** kawałki – tyle, ile jest osób.'
  - text: 'Z każdej pizzy każda osoba dostaje **1** kawałek, czyli $\frac{1}{4}$ pizzy.'
  - text: 'Pizze są trzy, więc każda osoba dostaje **3** takie kawałki: $\frac{3}{4}$ pizzy.'
  - title: Wniosek
    text: 'Dzieliliśmy 3 pizze na 4 osoby, czyli liczyliśmy $3 : 4$. Wynik to $\frac{3}{4}$.'
done: Rozumiem!
```

## Rozdajemy kawałki

```scene
model: matematyka/podzial-pizzy
title: Podział pizzy
caption: Ustaw liczbę pizz i osób, a potem włącz „Rozdaj kawałki”. Kawałki z każdej pizzy lecą na talerze.
height: 470
controls:
  - { id: pizze, label: Pizze, type: slider, min: 1, max: 5, value: 3 }
  - { id: osoby, label: Osoby, type: slider, min: 2, max: 6, value: 4 }
  - { id: rozdaj, label: Rozdaj kawałki, type: toggle }
steps:
  - title: Trzy pizze, cztery talerze
    text: 'Na stole są **3** pizze, a przy stole siedzą **4** osoby: Ola, Kuba, Zosia i Tymek.'
    focus: pizze
    state: { pizze: 3, osoby: 4, rozdaj: false }
  - title: Kroimy i rozdajemy
    text: 'Każdą pizzę kroimy na **4** kawałki. Z każdej pizzy każda osoba dostaje po jednym kawałku. Patrz, jak lecą!'
    state: { pizze: 3, osoby: 4, rozdaj: true }
  - title: Porcja Oli
    text: 'Na talerzu Oli leżą **3** ćwiartki. Ułożone obok siebie tworzą $\frac{3}{4}$ pizzy. Zatem $3 : 4 = \frac{3}{4}$.'
    focus: porcja
  - title: Dwie pizze, pięć osób
    text: '2 pizze dla 5 osób: każdą pizzę kroimy na 5 kawałków, każdy dostaje 2 takie kawałki. $2 : 5 = \frac{2}{5}$.'
    state: { pizze: 2, osoby: 5, rozdaj: true }
  - title: Więcej niż cała
    text: '5 pizz dla 2 osób: każdy dostaje 5 połówek – więcej niż całą pizzę! $5 : 2 = \frac{5}{2}$.'
    state: { pizze: 5, osoby: 2, rozdaj: true }
parts:
  - id: pizze
    name: Pizze – dzielna
    text: 'Liczba pizz to **dzielna**. W ułamku trafia **nad kreskę** – do licznika.'
  - id: talerze
    name: Talerze – dzielnik
    text: 'Liczba osób to **dzielnik**. Na tyle kawałków kroimy każdą pizzę – w ułamku to **mianownik**.'
  - id: porcja
    name: Porcja jednej osoby
    text: 'Wynik dzielenia: tyle pizzy dostaje każda osoba. Przy 3 pizzach i 4 osobach to $\frac{3}{4}$.'
```

## Liczymy

Zapiszmy to, co widać na talerzach. Z każdej pizzy każda osoba dostaje $\frac{1}{4}$. Z trzech pizz – trzy takie kawałki:

$$
\frac{1}{4} + \frac{1}{4} + \frac{1}{4} = \frac{3}{4}
$$

Każdy dostaje $\frac{3}{4}$ pizzy. A przecież dzieliliśmy $3$ pizze na $4$ osoby, czyli liczyliśmy $3 : 4$. Wyszło:

$$
3 : 4 = \frac{3}{4}
$$

```callout
kind: definicja
title: Kreska ułamkowa to znak dzielenia
text: 'Iloraz dwóch liczb naturalnych możemy zapisać jako ułamek: $a : b = \frac{a}{b}$. Dzielna to licznik, a dzielnik to mianownik.'
```

```callout
kind: uwaga
text: Nie dzielimy przez zero – dlatego **mianownik nigdy nie może być zerem**.
```

## Przykłady

| dzielenie | ułamek | komentarz |
|---|---|---|
| $1 : 2$ | $\frac{1}{2}$ | jedna pizza dla dwóch osób – po połowie |
| $5 : 8$ | $\frac{5}{8}$ | pięć czekolad dla ośmiu osób |
| $7 : 7$ | $\frac{7}{7} = 1$ | siedem jabłek dla siedmiu osób – każdy dostaje całe jabłko |
| $8 : 4$ | $\frac{8}{4} = 2$ | osiem bułek dla czterech osób – każdy dostaje dwie |

## Sprawdź się

```quiz
title: Sprawiedliwy podział
questions:
  - question: Dwie tabliczki czekolady dzielimy po równo między 5 osób. Ile czekolady dostanie każda osoba?
    options:
      - text: '$\frac{2}{5}$ tabliczki'
        correct: true
      - text: '$\frac{5}{2}$ tabliczki'
        feedback: Wtedy każda osoba dostałaby więcej niż dwie tabliczki – a są tylko dwie!
      - text: '$\frac{1}{5}$ tabliczki'
        feedback: Tyle przypada na osobę z jednej tabliczki, a tabliczki są dwie.
      - text: '$\frac{3}{5}$ tabliczki'
  - question: 'Który ułamek jest równy wynikowi dzielenia $9 : 3$?'
    options:
      - text: '$\frac{9}{3}$'
        correct: true
      - text: '$\frac{3}{9}$'
        feedback: Odwrotnie – dzielna idzie do licznika.
      - text: '$\frac{1}{3}$'
      - text: '$\frac{9}{12}$'
    explanation: |
      Zapisujemy dzielenie w postaci ułamka (dzielna trafia do licznika, a dzielnik do mianownika):

      $$
      9 : 3 = \frac{9}{3}
      $$

      Po wykonaniu dzielenia dostajemy liczbę naturalną:

      $$
      \frac{9}{3} = 3
      $$
```

```reveal
title: Zadanie 1
prompt: 'Zapisz w postaci ułamka: $4 : 9$, $11 : 3$, $10 : 10$.'
steps:
  - label: 'Pierwszy iloraz: $4 : 9$'
    eq: '4 : 9 = \frac{4}{9}'
    op: 'Przechodzimy do drugiego ilorazu: $11 : 3$'
    why: 'Dzielna ($4$) trafia nad kreskę ułamkową (do licznika), a dzielnik ($9$) pod kreskę (do mianownika).'
  - label: 'Drugi iloraz: $11 : 3$'
    eq: '11 : 3 = \frac{11}{3}'
    op: 'Przechodzimy do trzeciego ilorazu: $10 : 10$'
    why: 'Zasada działa tak samo, nawet gdy dzielna jest większa od dzielnika – liczba $11$ idzie do licznika, a $3$ do mianownika.'
  - label: 'Trzeci iloraz: $10 : 10$'
    eq: '10 : 10 = \frac{10}{10}'
    op: 'Upraszczamy ułamek o równym liczniku i mianowniku'
    why: 'Gdy dzielimy $10$ na $10$ równych części, każda część ma dokładnie wartość $1$ całości.'
  - eq: '\frac{10}{10} = 1'
result: 'Otrzymane ułamki to kolejno: $\frac{4}{9}$, $\frac{11}{3}$ oraz $\frac{10}{10}$ (czyli $1$).'
```

```reveal
title: Zadanie 2 – wyzwanie
prompt: Pięć metrów wstążki trzeba pociąć na 6 równych kawałków. Jak długi będzie każdy kawałek? Czy będzie dłuższy, czy krótszy niż metr?
hint: 'Zapisz dzielenie $5 : 6$ w postaci ułamka.'
steps:
  - label: 'Krok 1 – Zapisanie dzielenia w postaci ułamka'
    text: 'Dzielimy $5\text{ m}$ wstążki na $6$ równych kawałków.'
    eq: '5 : 6 = \frac{5}{6}'
    op: 'Porównujemy długość kawałka z jednym metrem ($1 = \frac{6}{6}$)'
    why: 'Sprawdzamy, czy $\frac{5}{6}$ metra to mniej, czy więcej niż całość.'
  - label: 'Krok 2 – Porównanie z jednym metrem'
    eq: '\frac{5}{6} < \frac{6}{6}'
    note: 'Licznik $5$ jest mniejszy od mianownika $6$, więc ułamek jest mniejszy od $1$.'
result: 'Każdy kawałek będzie miał **$\frac{5}{6}$ metra** i będzie **krótszy** niż metr.'
```

```match
title: Połącz dzielenie z ułamkiem
pairs:
  - { left: '$2 : 5$', right: '$\frac{2}{5}$' }
  - { left: '$5 : 2$', right: '$\frac{5}{2}$' }
  - { left: '$1 : 8$', right: '$\frac{1}{8}$' }
  - { left: '$6 : 6$', right: '$1$' }
```

```flashcards
title: Dzielenie ↔ ułamek
cards:
  - front: '$3 : 4$'
    back: '$\frac{3}{4}$'
  - front: '$\frac{7}{10}$'
    back: '$7 : 10$'
  - front: '$12 : 12$'
    back: '$\frac{12}{12} = 1$'
  - front: '$\frac{6}{2}$'
    back: '$6 : 2 = 3$'
```

## Podsumowanie

- Kreska ułamkowa zastępuje znak dzielenia: $a : b = \frac{a}{b}$.
- Ułamek pomaga zapisać wynik dzielenia, które „nie wychodzi” w liczbach naturalnych, np. $3 : 4 = \frac{3}{4}$.
- Mianownik nigdy nie jest zerem.
