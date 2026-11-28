---
title: Liczby naturalne na osi liczbowej
requirements: ["kl4-6.1.1", "kl4-6.1.8"]
minutes: 45
status: szkic
goals:
  - poznasz oś liczbową – zero, zwrot i działkę,
  - zaznaczysz i odczytasz liczby naturalne na osi,
  - policzysz, ile liczb naturalnych leży między dwiema liczbami.
keywords: [oś liczbowa, zero, zwrot, działka, punkt, liczby naturalne]
---

## Linijka, która się nie kończy

Weź do ręki linijkę. Kreski są na niej w **równych odstępach**, a przy kreskach stoją liczby: 0, 1, 2, 3… Linijka to kawałek **osi liczbowej**.

```steps
title: Od linijki do osi liczbowej
steps:
  - icon: 📏
    text: 'Na linijce każda liczba ma swoją kreskę. Odstępy między sąsiednimi kreskami są **równe**.'
  - text: 'Wyobraź sobie linijkę, która **nigdy się nie kończy** – ciągnie się w prawo bez końca.'
  - text: 'Na jej początku stoi **0**. Strzałka na końcu pokazuje, w którą stronę liczby **rosną**.'
  - text: 'Każda liczba naturalna ma na osi **swój punkt**. Im dalej w prawo, tym liczba jest większa.'
  - title: Wniosek
    text: 'Oś liczbowa to prosta z zaznaczonym **zerem**, **zwrotem** (strzałką) i **jednostką** – odstępem między 0 a 1.'
```

Przy drodze też spotkasz oś liczbową: słupki z numerami kilometrów stoją co kilometr i rosną w jedną stronę.

```callout
kind: definicja
title: Liczby naturalne
text: 'Liczby 0, 1, 2, 3, 4, … to **liczby naturalne**. Na osi leżą w równych odstępach, od zera w prawo. Nie ma największej liczby naturalnej – do każdej można dodać 1.'
```

## Oś z lupą

Na długiej osi nie zmieścimy wszystkich kresek. Dlatego czasem jedna **działka** (odstęp między podpisanymi kreskami) oznacza 100, a czasem 10 albo 1. Przybliżanie osi działa jak lupa.

```scene
model: matematyka/os-liczbowa
title: Oś liczbowa z przybliżaniem
caption: Przesuwaj liczbę suwakiem, przybliżaj oś przyciskami i włącz skoki od zera.
height: 400
controls:
  - { id: liczba, label: Liczba, type: slider, min: 0, max: 1000, value: 347 }
  - id: zoom
    label: Przybliżenie
    type: choice
    value: 1
    options: [{ value: 1, label: "co 100" }, { value: 10, label: "co 10" }, { value: 100, label: "co 1" }]
  - { id: skoki, label: Skoki od zera, type: toggle }
steps:
  - title: Zero
    text: 'Oś liczb naturalnych zaczyna się od **zera**. Na lewo od zera nie ma już liczb naturalnych.'
    focus: zero
    state: { liczba: 347, zoom: 1, skoki: false }
  - title: Zwrot
    text: '**Strzałka** pokazuje zwrot osi. W prawo liczby są coraz większe.'
    focus: strzalka
  - title: Działka
    text: 'Podpisane kreski stoją co **100**. Jedna działka oznacza tu 100, a małe kreski między nimi – dziesiątki.'
    focus: dzialka
  - title: Gdzie jest 347?
    text: 'Liczba **347** leży między 300 a 400 – trochę bliżej 300.'
    focus: punkt
  - title: Przybliżamy
    text: 'Bierzemy lupę! Teraz widzimy tylko odcinek od 300 do 400, a działka to **10**. Liczba 347 leży między 340 a 350.'
    state: { zoom: 10 }
  - title: Jeszcze bliżej
    text: 'Od 340 do 350, co **1**. Teraz widać dokładne miejsce liczby 347.'
    focus: punkt
    state: { zoom: 100 }
  - title: Skoki od zera
    text: 'Do 347 dojdziesz od zera w skokach: **3** skoki po 100, **4** skoki po 10 i **7** skoków po 1. Tak samo rozkładamy liczbę: 347 = 300 + 40 + 7.'
    state: { zoom: 1, skoki: true }
  - title: Małe skoki z bliska
    text: 'Z daleka skoków po 1 prawie nie widać. Przybliż oś, żeby je zobaczyć.'
    state: { zoom: 100, skoki: true }
parts:
  - id: zero
    name: Zero
    text: Początek osi liczb naturalnych. Od zera odmierzamy wszystkie inne liczby.
  - id: strzalka
    name: Zwrot osi
    text: 'Strzałka pokazuje, w którą stronę liczby **rosną**. Z dwóch liczb większa leży dalej w prawo.'
  - id: dzialka
    name: Działka
    text: 'Odstęp między sąsiednimi podpisanymi kreskami. Wszystkie działki na osi są **równe**.'
  - id: punkt
    name: Punkt
    text: 'Każda liczba ma na osi swój punkt. Żeby go znaleźć, odliczamy działki od zera.'
```

```callout
kind: zapamietaj
text: 'Z dwóch liczb na osi **większa leży bardziej na prawo**. Odległości między sąsiednimi kreskami są zawsze równe.'
```

## Twoja kolej

Kliknij albo przeciągnij punkt na osi.

```numberline
title: Oś – zadanie 1
task: Zaznacz na osi liczbę 13.
min: 0
max: 20
subdivisions: 1
target: 13
tolerance: 0.01
```

```reveal
title: Zadanie 2
prompt: Na osi podpisano tylko 0 i 100, a odcinek między nimi podzielono na 10 równych działek. Punkt A leży na siódmej kresce za zerem. Jaką liczbę oznacza?
hint: Ile wynosi jedna działka, jeśli 10 działek to 100?
answer: 'Jedna działka to 100 : 10 = 10. Siedem działek to 7 · 10 = 70. Punkt A oznacza **70**.'
```

## Ile liczb mieści się pomiędzy?

Między 20 a 30 leży na osi **9** liczb naturalnych: 21, 22, 23, 24, 25, 26, 27, 28, 29. Łatwo to sprawdzić na osi: odliczamy kreski między dwoma punktami.

```callout
kind: uwaga
title: Uważaj na końce
text: 'Liczby **od 20 do 30** to 11 liczb (z 20 i z 30), a liczby **między 20 a 30** to 9 liczb (bez 20 i bez 30). Zawsze sprawdź, czy końce się liczą.'
```

## Sprawdź się

```quiz
title: Oś liczbowa
questions:
  - question: Na osi jedna działka oznacza 10. Punkt A leży 3 działki na prawo od 50. Jaką liczbę oznacza punkt A?
    options:
      - text: '80'
        correct: true
      - text: '53'
        feedback: Działka to 10, a nie 1.
      - text: '20'
        feedback: Na prawo liczby rosną.
      - text: '30'
  - question: Która z liczb leży na osi bliżej liczby 400?
    options:
      - text: '380'
        correct: true
      - text: '430'
        feedback: 'Od 400 do 430 jest 30, a od 380 do 400 – tylko 20.'
    explanation: 'Od 380 do 400 jest 20 jednostek, a od 400 do 430 – 30. Bliżej jest 380.'
  - question: Ile liczb naturalnych leży między 15 a 21?
    options:
      - text: '5'
        correct: true
      - text: '6'
        feedback: Pytamy o liczby „między” – bez 15 i bez 21.
      - text: '7'
        feedback: Tyle jest liczb od 15 do 21, razem z końcami.
      - text: '4'
    explanation: To liczby 16, 17, 18, 19, 20.
  - question: Zaznacz zdania prawdziwe.
    multiple: true
    options:
      - text: Im dalej w prawo, tym większa liczba.
        correct: true
      - text: Odstępy między sąsiednimi kreskami są równe.
        correct: true
      - text: Liczba 0 leży na prawo od liczby 1.
        feedback: Zero to początek osi – leży na lewo od wszystkich innych liczb naturalnych.
      - text: Istnieje największa liczba naturalna.
        feedback: Do każdej liczby można dodać 1 i dostać większą.
```

## Podsumowanie

- Oś liczbowa ma **zero**, **zwrot** (strzałkę) i **równe działki**.
- Każda liczba naturalna ma na osi swój punkt. Większa liczba leży bardziej na prawo.
- Jedna działka może oznaczać 1, 10 albo 100 – zawsze sprawdź, ile oznacza.
- Między dwiema liczbami naturalnymi liczymy liczby, pamiętając, czy końce się liczą.
