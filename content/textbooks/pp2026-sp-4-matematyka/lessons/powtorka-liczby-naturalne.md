---
title: "Powtórka: liczby naturalne"
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie najważniejsze pojęcia rozdziału,
  - sprawdzisz, co już umiesz, a co warto jeszcze poćwiczyć,
  - rozwiążesz zadania, które łączą kilka tematów.
keywords: [powtórka, system dziesiątkowy, porównywanie, oś liczbowa, zaokrąglanie, cyfry rzymskie]
---

## Mapa rozdziału

```steps
title: Co już wiesz o liczbach naturalnych?
steps:
  - icon: 🧱
    text: '**System dziesiątkowy**: 10 jedności = 1 dziesiątka, 10 dziesiątek = 1 setka, 10 setek = 1 tysiąc. Wartość cyfry zależy od jej miejsca.'
  - icon: 🧮
    text: '**Duże liczby** dzielimy na klasy po trzy cyfry i czytamy klasami: 4 052 019 – cztery miliony pięćdziesiąt dwa tysiące dziewiętnaście.'
  - icon: ⚖️
    text: '**Porównujemy** od najwyższego rzędu. Więcej cyfr – większa liczba.'
  - icon: 📏
    text: '**Oś liczbowa**: zero, zwrot, równe działki. Większa liczba leży dalej w prawo.'
  - icon: 🎯
    text: '**Zaokrąglamy**, patrząc na cyfrę na prawo od rzędu: 0–4 w dół, 5–9 w górę.'
  - icon: 🏛️
    text: '**Liczby rzymskie**: I, V, X, L, C, D, M – reguła dodawania i reguła odejmowania.'
done: Do dzieła!
```

## Rozgrzewka z klockami

Zbuduj klockami kolejne liczby i sprawdź rozkład na sumę: **3047**, **3470**, **3407**. Czym różnią się te liczby? Która jest największa?

```scene
model: matematyka/klocki-dziesiatkowe
title: Klocki – rozgrzewka
height: 440
start: explore
controls:
  - { id: tysiace, label: Tysiące, type: slider, min: 0, max: 9, value: 3 }
  - { id: setki, label: Setki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiatki, label: Dziesiątki, type: slider, min: 0, max: 9, value: 4 }
  - { id: jednosci, label: Jedności, type: slider, min: 0, max: 9, value: 7 }
  - { id: licz, label: Dokładaj po jednej kostce, type: toggle }
  - { id: rozklad, label: Rozkład na sumę, type: toggle, value: true }
parts:
  - { id: jednosci, name: Kostka – jedność, text: 'Oznacza **1**.' }
  - { id: dziesiatki, name: Słupek – dziesiątka, text: 'Oznacza **10**.' }
  - { id: setki, name: Płytka – setka, text: 'Oznacza **100**.' }
  - { id: tysiace, name: Sześcian – tysiąc, text: 'Oznacza **1000**.' }
```

```reveal
title: Co zauważasz?
prompt: Porównaj liczby 3047, 3470 i 3407.
answer: 'Wszystkie mają te same cyfry i 3 tysiące. Rozstrzygają setki: w 3047 jest 0 setek, a w pozostałych – 4. Potem dziesiątki: 7 > 0. Kolejność: **3047 < 3407 < 3470**.'
```

## Słowniczek

```flashcards
title: Pojęcia z rozdziału
cards:
  - front: cyfra
    back: Jeden z dziesięciu znaków 0–9, z których składamy zapis liczby.
  - front: rząd
    back: Miejsce cyfry w liczbie, np. jedności, dziesiątki, setki, tysiące.
  - front: klasa
    back: Trzy kolejne rzędy, np. klasa tysięcy (tysiące, dziesiątki tysięcy, setki tysięcy). Między klasami robimy odstęp.
  - front: oś liczbowa
    back: Prosta z zaznaczonym zerem, zwrotem i jednostką. Każda liczba ma na niej swój punkt.
  - front: 'znak ≈'
    back: Czytamy „w przybliżeniu równa się”, np. 149 ≈ 150.
  - front: XL
    back: '40 – X stoi przed L, więc odejmujemy: 50 − 10.'
  - front: milion
    back: Tysiąc tysięcy, czyli 1 000 000.
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań
questions:
  - question: Ile jest warta cyfra 6 w liczbie 46 205?
    options:
      - text: '6000'
        correct: true
      - text: '600'
      - text: '60 000'
        feedback: W rzędzie dziesiątek tysięcy stoi 4.
      - text: '6'
  - question: Jak zapisać cyframi „trzysta tysięcy czterdzieści”?
    options:
      - text: '300 040'
        correct: true
      - text: '340 000'
      - text: '300 400'
      - text: '30 040'
  - question: Która nierówność jest prawdziwa?
    options:
      - text: '80 099 < 80 909'
        correct: true
      - text: '7777 > 70 000'
        feedback: 7777 ma tylko cztery cyfry.
      - text: '5050 > 5500'
  - question: Liczba 6451 zaokrąglona do setek to…
    options:
      - text: '6500'
        correct: true
      - text: '6400'
        feedback: Cyfra dziesiątek to 5 – zaokrąglamy w górę.
      - text: '6000'
        feedback: To zaokrąglenie do tysięcy.
      - text: '6450'
  - question: Na osi jedna działka to 100. Ile działek dzieli 0 i 1200?
    options:
      - text: '12'
        correct: true
      - text: '120'
      - text: '1200'
      - text: '2'
  - question: Ile to jest XCIV?
    options:
      - text: '94'
        correct: true
      - text: '96'
        feedback: IV to 4, a nie 6.
      - text: '114'
        feedback: XC to 90, a nie 110.
      - text: '104'
  - question: Ile liczb naturalnych leży między 1998 a 2003?
    options:
      - text: '4'
        correct: true
      - text: '5'
        feedback: Nie liczymy 1998 i 2003.
      - text: '6'
    explanation: 'To 1999, 2000, 2001 i 2002.'
  - question: Zaznacz liczby, które po zaokrągleniu do tysięcy dają 10 000.
    multiple: true
    options:
      - text: '9500'
        correct: true
      - text: '10 499'
        correct: true
      - text: '9499'
        feedback: Cyfra setek to 4 – w dół, do 9000.
      - text: '10 500'
        feedback: Cyfra setek to 5 – w górę, do 11 000.
```

```reveal
title: Zadanie z rozumowaniem 1
prompt: Ania mówi, że liczba 999 jest większa od 1000, bo ma „większe cyfry”. Wyjaśnij, gdzie jest błąd.
hint: Ile cyfr ma każda z liczb? Pomyśl o klockach.
answer: '999 ma trzy cyfry, a 1000 – cztery. Liczba z większą liczbą cyfr jest większa. Na klockach: 999 to 9 płytek, 9 słupków i 9 kostek, a po dołożeniu jeszcze jednej kostki wszystko zamienia się w jeden sześcian-tysiąc. Zatem **999 < 1000**.'
```

```reveal
title: Zadanie z rozumowaniem 2
prompt: Jaka jest największa liczba naturalna, która po zaokrągleniu do setek daje 800? A jaka najmniejsza?
hint: Pomyśl o kulce, która stacza się do dolinki 800 – gdzie są szczyty po obu stronach?
answer: 'Najmniejsza to **750** (szczyt – umowa: w górę), największa to **849** (850 zaokrąglamy już do 900).'
```

## Podsumowanie

- Zapis dziesiątkowy: miejsce cyfry decyduje o jej wartości, a zero pilnuje pustych rzędów.
- Duże liczby czytamy klasami po trzy cyfry.
- Porównujemy od najwyższego rzędu; na osi większa liczba leży dalej w prawo.
- Zaokrąglając, patrzymy na jedną cyfrę na prawo od rzędu zaokrąglenia.
- Liczby rzymskie zapisujemy cyfra po cyfrze, pamiętając o parach IV, IX, XL, XC, CD, CM.
