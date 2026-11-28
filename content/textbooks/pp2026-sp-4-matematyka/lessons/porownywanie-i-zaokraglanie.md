---
title: Porównywanie liczb naturalnych
requirements: ["kl4-6.1.1", "kl4-6.6.2.b"]
minutes: 45
status: szkic
goals:
  - porównasz dwie liczby naturalne, zaczynając od najwyższego rzędu,
  - zapiszesz wynik porównania znakiem <, > albo =,
  - uporządkujesz kilka liczb od najmniejszej do największej i uzasadnisz kolejność.
keywords: [porównywanie, mniejsza, większa, równa, znak nierówności, rząd]
---

## Który szczyt jest wyższy?

Znane szczyty polskich gór mają różne wysokości. Rysy mają **2499 m**, a Kasprowy Wierch – **1987 m**. Babia Góra ma **1725 m**, a Śnieżka – **1603 m**. Jak szybko stwierdzić, który szczyt jest wyższy?

```steps
title: Porównujemy wysokości
steps:
  - icon: ⛰️
    text: 'Rysy (2499 m) i Kasprowy Wierch (1987 m). Patrzymy najpierw na **tysiące**: 2 tysiące to więcej niż 1 tysiąc. Rysy są wyższe – dalszych cyfr nie trzeba czytać.'
  - icon: 🏔️
    text: 'Śnieżka (1603 m) i Babia Góra (1725 m). Tysiące są takie same: po 1. Remis – patrzymy na **setki**.'
  - text: 'Setki: 6 < 7. Babia Góra jest wyższa od Śnieżki.'
  - title: Wniosek
    text: 'Liczby porównujemy **od lewej**, czyli od najwyższego rzędu. Rozstrzyga pierwsze miejsce, w którym cyfry się różnią.'
```

## Znaki porównania

```callout
kind: definicja
title: Większa, mniejsza, równa
text: '**<** czytamy „jest mniejsza od”, **>** czytamy „jest większa od”, **=** czytamy „jest równa”. Na przykład 1603 < 1725, a 2499 > 1987.'
```

```callout
kind: wskazowka
title: Jak zapamiętać znak?
text: 'Znak < i > jest jak dziób ptaka. Ostrym końcem wskazuje liczbę **mniejszą**, a szeroko otwartą stroną zwraca się do **większej**.'
```

## Wieże z klocków

Każdą liczbę zbudujemy z trzech wież: z płytek-setek, słupków-dziesiątek i kostek-jedności. Wysokość wieży to cyfra danego rzędu. Porównujemy wieże parami – od setek.

```scene
model: matematyka/wieze-klockow
title: Porównywanie wież
caption: Przejdź przewodnik, a potem ustaw suwakami własne liczby i włącz „Porównaj krok po kroku”.
height: 470
controls:
  - { id: a, label: Pierwsza liczba, type: slider, min: 0, max: 999, value: 347 }
  - { id: b, label: Druga liczba, type: slider, min: 0, max: 999, value: 352 }
  - { id: porownaj, label: Porównaj krok po kroku, type: toggle }
steps:
  - title: Dwie liczby, sześć wież
    text: 'Po lewej liczba **347**, po prawej **352**. Każda ma wieżę setek (płytki), wieżę dziesiątek (słupki) i wieżę jedności (kostki).'
    state: { a: 347, b: 352, porownaj: false }
  - title: Najpierw setki
    text: 'Porównujemy od **najwyższego rzędu**. Wieże setek są równe: po 3 płytki. Remis – przechodzimy do dziesiątek. Tam 4 < 5 i już wiadomo, która liczba jest mniejsza.'
    focus: setki
    state: { porownaj: true }
  - title: Wynik
    text: 'Rozstrzygnęły dziesiątki: **347 < 352**. Wież jedności nie trzeba już porównywać – choć 7 > 2, to nic nie zmienia.'
    focus: znak
  - title: Mniej cyfr
    text: 'Liczba 98 ma **0 setek**, a 102 ma 1 setkę. Dlatego 98 < 102, choć cyfry 9 i 8 wyglądają na „duże”. Liczba z większą liczbą cyfr jest większa.'
    state: { a: 98, b: 102, porownaj: true }
  - title: Te same cyfry
    text: '560 i 506 mają te same cyfry, ale w innej kolejności. Setki są równe, a w dziesiątkach 6 > 0. Zatem **560 > 506**.'
    state: { a: 560, b: 506, porownaj: true }
  - title: Równe liczby
    text: 'Gdy wszystkie wieże są parami równe, liczby są **równe**: 222 = 222.'
    state: { a: 222, b: 222, porownaj: true }
parts:
  - id: setki
    name: Wieże setek
    text: 'Stosy płytek. Wysokość wieży to cyfra setek. Je porównujemy **najpierw**.'
  - id: dziesiatki
    name: Wieże dziesiątek
    text: Stosy słupków. Porównujemy je, gdy setki są równe.
  - id: jednosci
    name: Wieże jedności
    text: Stosy kostek. Porównujemy je tylko wtedy, gdy setki i dziesiątki są równe.
  - id: znak
    name: Znak porównania
    text: 'Otwartą stroną zwraca się do większej liczby, ostrym końcem – do mniejszej.'
```

```callout
kind: wskazowka
title: Przepis na porównywanie
text: "1. Policz cyfry. Liczba, która ma **więcej cyfr**, jest większa.  \n2. Gdy cyfr jest tyle samo, porównuj je **od lewej**, aż trafisz na różne.  \n3. Większa cyfra na tym miejscu oznacza większą liczbę."
```

Ten sam przepis działa dla dużych liczb: **45 870 > 45 780**, bo dziesiątki tysięcy i tysiące są równe (45 i 45), a w setkach 8 > 7.

## Porządkujemy

```order
title: Od najniższego szczytu
task: Ułóż szczyty od najniższego do najwyższego.
items:
  - Śnieżka – 1603 m
  - Babia Góra – 1725 m
  - Kasprowy Wierch – 1987 m
  - Rysy – 2499 m
```

```order
title: Od najmniejszej liczby
task: Ułóż liczby od najmniejszej do największej. Uważaj na zera!
items:
  - '4099'
  - '4909'
  - '4990'
  - '9004'
  - '9040'
```

## Sprawdź się

```quiz
title: Porównywanie
questions:
  - question: 'Jaki znak wstawisz w okienko: 5307 ☐ 5370?'
    options:
      - text: '<'
        correct: true
      - text: '>'
        feedback: Tysiące i setki są równe. Porównaj dziesiątki – 0 i 7.
      - text: '='
    explanation: 'Tysiące (5) i setki (3) są równe, a w dziesiątkach 0 < 7, więc 5307 < 5370.'
  - question: Która liczba jest największa?
    options:
      - text: '98 999'
        correct: true
      - text: '89 999'
        feedback: Porównaj pierwsze cyfry – dziesiątki tysięcy.
      - text: '98 989'
        feedback: Prawie! Spójrz na dziesiątki.
      - text: '9899'
        feedback: Ta liczba ma tylko cztery cyfry.
  - question: Ile liczb naturalnych jest większych od 95 i jednocześnie mniejszych od 100?
    options:
      - text: '4'
        correct: true
      - text: '5'
        feedback: Liczby 95 i 100 nie spełniają warunku – nie są „większe od 95” ani „mniejsze od 100”.
      - text: '6'
      - text: '3'
    explanation: To liczby 96, 97, 98 i 99.
  - question: Zaznacz prawdziwe nierówności.
    multiple: true
    options:
      - text: '1001 > 999'
        correct: true
      - text: '4500 < 4050'
        feedback: Setki – 5 i 0. Która cyfra jest większa?
      - text: '70 707 > 70 077'
        correct: true
      - text: '12 345 > 12 354'
        feedback: Rozstrzygają dziesiątki – 4 i 5.
```

```reveal
title: Zadanie z rozumowaniem
prompt: 'Jaką cyfrę można wpisać w okienko, żeby nierówność 3☐5 > 375 była prawdziwa? Podaj wszystkie możliwości i uzasadnij.'
hint: Setki są równe. Co rozstrzyga o wyniku? Sprawdź też, co się stanie, gdy w okienku będzie 7.
answer: 'Setki są równe (3), więc rozstrzygają dziesiątki: cyfra w okienku musi być większa od 7. Pasują **8 i 9** (385 > 375 oraz 395 > 375). Dla 7 wychodzi 375 = 375 – liczby są równe, a nie większe.'
```

## Podsumowanie

- Liczby porównujemy **od najwyższego rzędu** (od lewej). Rozstrzyga pierwsze miejsce, w którym cyfry się różnią.
- Liczba, która ma więcej cyfr, jest większa.
- Znaki: **<** – mniejsza od, **>** – większa od, **=** – równa. Ostry koniec znaku wskazuje liczbę mniejszą.
- Kolejność uzasadniamy, mówiąc, który rząd rozstrzygnął porównanie.
