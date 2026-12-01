---
title: Kąty wierzchołkowe są równe – twierdzenie i jego dowód
requirements: ["kl7-8.VIII.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego kąty wierzchołkowe są równe, korzystając z kątów przyległych,
  - odróżnisz w twierdzeniu założenie od tezy i zapiszesz krótki dowód,
  - obliczysz kąty przy przecinających się prostych, także za pomocą równania.
keywords: [kąty przyległe, kąty wierzchołkowe, twierdzenie, założenie, teza, dowód, proste przecinające się]
---

## Czy to zawsze prawda?

W klasie VI mierzyliśmy kąty przy dwóch przecinających się prostych. Kąty leżące naprzeciwko siebie – **wierzchołkowe** – zawsze wychodziły równe. Ale pomiar kątomierzem sprawdza tylko jeden rysunek. Skąd pewność, że tak będzie przy **każdych** dwóch przecinających się prostych?

W matematyce taką pewność daje **dowód**: rozumowanie, które z faktów już znanych wyprowadza nowy fakt. Dziś przeprowadzisz swój pierwszy dowód w geometrii.

```recap
title: Zanim zaczniesz – dwa rodzaje kątów
prompt: Przypomnij sobie nazwy z klasy VI.
tabs:
  - label: Kąty przyległe
    text: 'Mają wspólne ramię, a dwa pozostałe ramiona tworzą jedną prostą. Razem dają kąt półpełny: $180^\circ$.'
    link: /lekcja/pp2025-sp-6-matematyka/katy-przylegle-wierzcholkowe-i-rownolegle
    linkLabel: Wróć do lekcji z klasy VI
  - label: Kąty wierzchołkowe
    text: 'Mają wspólny wierzchołek, a ramiona jednego są przedłużeniami ramion drugiego – jak kąt między ostrzami i kąt między uchwytami nożyczek.'
```

## Od kątów przyległych do wierzchołkowych

Dwie proste przecinają się i tworzą cztery kąty: $\alpha$, $\beta$, $\gamma$ i $\delta$. Przejdź przewodnik i obserwuj, co wiemy o każdej parze.

```scene
model: matematyka/katy-przy-rownoleglych
title: Cztery kąty przy jednym punkcie
caption: 'Obracaj prostą c za kropkę albo suwakiem. Wybór „Podświetl” pokazuje parę kątów, klik w kąt wybiera inny.'
height: 430
params: { skrzyzowania: 1 }
controls:
  - { id: kat, label: Kąt α, type: slider, min: 30, max: 150, step: 1, value: 50, unit: "°" }
  - id: para
    label: Podświetl
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie kąty }
      - { value: przylegle, label: kąty przyległe }
      - { value: wierzcholkowe, label: kąty wierzchołkowe }
steps:
  - title: Cztery kąty
    text: 'Proste $a$ i $c$ przecinają się w jednym punkcie. Powstały cztery kąty. Kąt $\alpha$ ma $50^\circ$.'
    state: { kat: 50, para: wszystkie, wybrany: 1 }
  - title: α i β są przyległe
    text: 'Kąty $\alpha$ i $\beta$ mają wspólne ramię, a ich pozostałe ramiona leżą na prostej $a$. Dlatego $\alpha + \beta = 180^\circ$. Tak samo przyległe są $\alpha$ i $\delta$.'
    state: { kat: 50, para: przylegle, wybrany: 1 }
  - title: β i γ też są przyległe
    text: 'Kąt $\beta$ ma dwóch sąsiadów: $\alpha$ i $\gamma$. Z kątem $\gamma$ też tworzy kąt półpełny, tym razem wzdłuż prostej $c$: $\beta + \gamma = 180^\circ$.'
    state: { kat: 50, para: przylegle, wybrany: 2 }
  - title: Wniosek
    text: 'Kąty $\alpha$ i $\gamma$ uzupełniają **ten sam** kąt $\beta$ do $180^\circ$. Muszą więc być równe: $\alpha = \gamma = 180^\circ - \beta$.'
    state: { kat: 50, para: wierzcholkowe, wybrany: 1 }
  - title: Dla każdego położenia
    text: 'Obróć prostą $c$. Liczby się zmieniają, ale rozumowanie z poprzednich kroków nie zależy od tego, ile wynosi $\alpha$. Dlatego wniosek jest prawdziwy zawsze.'
    state: { kat: 115, para: wierzcholkowe, wybrany: 1 }
parts:
  - id: prosta-a
    name: Prosta a
    text: Pierwsza prosta. Leży nieruchomo.
  - id: sieczna
    name: Prosta c
    text: 'Druga prosta. Obracaj ją za kropkę na końcu.'
  - id: katy
    name: Cztery kąty
    text: 'Kąty $\alpha$, $\beta$, $\gamma$, $\delta$. Kliknięty kąt staje się wybranym.'
  - id: odczyt
    name: Rachunek
    text: 'Suma albo porównanie podświetlonych kątów.'
```

## Twierdzenie i dowód

Zdanie, które udowodniliśmy, ma swoją nazwę: to **twierdzenie o kątach wierzchołkowych**.

```callout
kind: definicja
title: Twierdzenie, założenie, teza
text: |-
  **Twierdzenie** to zdanie, którego prawdziwość wykazujemy rozumowaniem – **dowodem**.

  - **Założenie** – to, co wiemy na początku (np. „$\alpha$ i $\gamma$ to kąty wierzchołkowe”).
  - **Teza** – to, co chcemy wykazać (np. „$\alpha = \gamma$”).
```

```derivation
title: Dowód – kąty wierzchołkowe są równe
intro: '**Założenie:** $\alpha$ i $\gamma$ to kąty wierzchołkowe, $\beta$ to kąt przyległy do każdego z nich. **Teza:** $\alpha = \gamma$.'
steps:
  - eq: '\alpha + \beta = 180^\circ'
    op: 'Tak samo dla pary $\gamma$ i $\beta$'
    why: '$\alpha$ i $\beta$ to kąty przyległe, a suma kątów przyległych wynosi $180^\circ$.'
  - eq: '\gamma + \beta = 180^\circ'
    op: 'Obie sumy są równe $180^\circ$, więc są równe sobie'
  - eq: '\alpha + \beta = \gamma + \beta'
    op: 'Odejmujemy $\beta$ od obu stron'
  - eq: '\alpha = \gamma'
result: 'Kąty wierzchołkowe są równe. Rozumowanie nie korzystało z żadnej konkretnej miary kąta, więc działa dla każdych dwóch przecinających się prostych.'
```

```callout
kind: ciekawostka
title: Drugie spojrzenie – pół obrotu
text: 'Obróć cały rysunek o $180^\circ$ wokół punktu przecięcia. Każda z prostych przejdzie sama na siebie, a kąt $\alpha$ trafi dokładnie w miejsce kąta $\gamma$. Obrót nie zmienia miar kątów, więc $\alpha = \gamma$. To też jest dowód – oparty na symetrii środkowej, którą poznasz w tym rozdziale.'
```

## Obliczamy kąty

Twierdzenie o kątach wierzchołkowych i suma kątów przyległych wystarczą, żeby z jednego kąta obliczyć wszystkie cztery. Gdy kąty opisano wyrażeniami z literą, z tych samych własności powstaje równanie.

```derivation
title: Przykład 1 – kąty opisane wyrażeniami
task: '\text{kąty wierzchołkowe: } 3x + 10^\circ \text{ i } 5x - 30^\circ'
idea: 'Kąty wierzchołkowe są równe, więc oba wyrażenia mają tę samą wartość. Z tego powstaje równanie.'
steps:
  - eq: '3x + 10^\circ = 5x - 30^\circ'
    op: 'Wyrazy z $x$ na prawo, liczby na lewo'
  - eq: '40^\circ = 2x'
    op: 'Dzielimy przez $2$'
  - eq: 'x = 20^\circ'
    op: 'Obliczamy kąt'
  - eq: '3 \cdot 20^\circ + 10^\circ = 70^\circ'
    op: 'Kąt przyległy'
  - eq: '180^\circ - 70^\circ = 110^\circ'
final: '\text{kąty: } 70^\circ,\ 110^\circ,\ 70^\circ,\ 110^\circ'
result: 'Sprawdzenie: $5 \cdot 20^\circ - 30^\circ = 70^\circ$ – drugi kąt wierzchołkowy też ma $70^\circ$.'
```

```derivation
title: Przykład 2 – trzy proste przez jeden punkt
task: '\text{trzy proste, kąty obok siebie: } 50^\circ,\ 70^\circ,\ ?'
idea: 'Trzy kąty leżące obok siebie po jednej stronie prostej tworzą razem kąt półpełny. Pozostałe trzy kąty są do nich wierzchołkowe.'
steps:
  - eq: '180^\circ - 50^\circ - 70^\circ = 60^\circ'
    op: 'Każdy z trzech kątów ma kąt wierzchołkowy po drugiej stronie'
    why: 'Wokół punktu jest sześć kątów. Każdy leży naprzeciwko innego – i ma tę samą miarę.'
  - eq: '50^\circ + 70^\circ + 60^\circ + 50^\circ + 70^\circ + 60^\circ = 360^\circ'
final: '\text{kąty: } 50^\circ,\ 70^\circ,\ 60^\circ,\ 50^\circ,\ 70^\circ,\ 60^\circ'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – kąty z warunków
prompt: |
  Dwie proste przecinają się. Oblicz miary wszystkich czterech kątów, jeśli:  
  a) jeden kąt jest $4$ razy większy od kąta do niego przyległego,  
  b) suma dwóch kątów wierzchołkowych wynosi $96^\circ$,  
  c) kąty przyległe mają się do siebie jak $2 : 7$.
hint: 'Ustal, czy chodzi o kąty przyległe (razem $180^\circ$), czy o wierzchołkowe (równe).'
parts:
  - label: 'a)'
    task: 'x + 4x = 180^\circ'
    idea: 'Kąty przyległe dają razem $180^\circ$. Mniejszy oznaczamy $x$, większy to $4x$.'
    steps:
      - eq: '5x = 180^\circ'
        op: 'Dzielimy przez $5$'
      - eq: 'x = 36^\circ,\quad 4x = 144^\circ'
    final: '36^\circ,\ 144^\circ,\ 36^\circ,\ 144^\circ'
  - label: 'b)'
    task: '\alpha + \gamma = 96^\circ'
    idea: 'Kąty wierzchołkowe są równe, więc każdy to połowa sumy.'
    steps:
      - eq: '\alpha = \gamma = 96^\circ : 2 = 48^\circ'
        op: 'Kąt przyległy'
      - eq: '180^\circ - 48^\circ = 132^\circ'
    final: '48^\circ,\ 132^\circ,\ 48^\circ,\ 132^\circ'
  - label: 'c)'
    task: '2k + 7k = 180^\circ'
    idea: 'Stosunek $2 : 7$ znaczy, że kąty to $2$ i $7$ jednakowych części. Razem $9$ części, czyli $180^\circ$.'
    steps:
      - eq: '9k = 180^\circ,\quad k = 20^\circ'
        op: 'Kąty'
      - eq: '2 \cdot 20^\circ = 40^\circ,\quad 7 \cdot 20^\circ = 140^\circ'
    final: '40^\circ,\ 140^\circ,\ 40^\circ,\ 140^\circ'
```

```reveal
title: Zadanie 2 – znajdź błąd w rozumowaniu
prompt: 'Maja pisze: „Kąty $\alpha = 2x + 20^\circ$ i $\beta = 4x - 10^\circ$ są wierzchołkowe, więc $2x + 20^\circ + 4x - 10^\circ = 180^\circ$”. Co jest nie tak? Popraw rozwiązanie.'
hint: 'Która własność dotyczy sumy $180^\circ$ – kątów przyległych czy wierzchołkowych?'
idea: 'Suma $180^\circ$ dotyczy kątów przyległych. Kąty wierzchołkowe są **równe**, więc wyrażenia trzeba przyrównać do siebie.'
steps:
  - eq: '2x + 20^\circ = 4x - 10^\circ'
    op: 'Wyrazy z $x$ na prawo, liczby na lewo'
  - eq: '30^\circ = 2x,\quad x = 15^\circ'
    op: 'Obliczamy kąt'
  - eq: '\alpha = 2 \cdot 15^\circ + 20^\circ = 50^\circ'
final: '\alpha = \beta = 50^\circ'
result: 'Sprawdzenie: $\beta = 4 \cdot 15^\circ - 10^\circ = 50^\circ$.'
```

## Sprawdź się

```quiz
title: Kąty wierzchołkowe i przyległe
questions:
  - question: 'Dwie proste przecinają się. Jeden z kątów ma $63^\circ$. Jakie miary mają pozostałe kąty?'
    options:
      - text: '$63^\circ$, $117^\circ$, $117^\circ$'
        correct: true
      - text: '$27^\circ$, $63^\circ$, $27^\circ$'
        feedback: 'Kąty przyległe dają razem $180^\circ$, a nie $90^\circ$.'
      - text: '$117^\circ$, $117^\circ$, $117^\circ$'
        feedback: 'Kąt leżący naprzeciwko kąta $63^\circ$ jest mu równy.'
      - text: '$63^\circ$, $63^\circ$, $63^\circ$'
        feedback: 'Wszystkie cztery kąty są równe tylko przy prostych prostopadłych – wtedy każdy ma $90^\circ$.'
    explanation: 'Kąt wierzchołkowy: $63^\circ$. Dwa kąty przyległe: $180^\circ - 63^\circ = 117^\circ$.'
  - question: 'W twierdzeniu „Jeśli $\alpha$ i $\gamma$ są kątami wierzchołkowymi, to $\alpha = \gamma$” teza to:'
    options:
      - text: '$\alpha = \gamma$'
        correct: true
      - text: '$\alpha$ i $\gamma$ są kątami wierzchołkowymi'
        feedback: 'To założenie – to, co wiemy na początku.'
      - text: '$\alpha + \gamma = 180^\circ$'
        feedback: 'Tego twierdzenie nie mówi. Taka równość dotyczy kątów przyległych.'
      - text: 'cały rysunek'
        feedback: 'Teza to zdanie, które wykazujemy, a nie rysunek.'
  - question: 'Na czym opiera się dowód twierdzenia o kątach wierzchołkowych?'
    options:
      - text: 'Na tym, że oba kąty są przyległe do tego samego kąta, a suma kątów przyległych to $180^\circ$.'
        correct: true
      - text: 'Na zmierzeniu kątów kątomierzem.'
        feedback: 'Pomiar sprawdza jeden rysunek. Dowód musi działać dla wszystkich.'
      - text: 'Na tym, że wszystkie cztery kąty są równe.'
        feedback: 'Cztery kąty są równe tylko wtedy, gdy proste są prostopadłe.'
      - text: 'Na sumie kątów w trójkącie.'
        feedback: 'W tym dowodzie nie ma trójkąta – wystarczą kąty przyległe.'
  - question: 'Kąty wierzchołkowe mają miary $6x - 15^\circ$ i $4x + 25^\circ$. Ile wynosi $x$?'
    options:
      - text: '$20^\circ$'
        correct: true
      - text: '$17^\circ$'
        feedback: 'Tak wyjdzie, gdy oba kąty dodamy do $180^\circ$. Kąty wierzchołkowe są równe – przyrównaj je.'
      - text: '$5^\circ$'
        feedback: 'Sprawdź: dla $x = 5^\circ$ kąty mają $15^\circ$ i $45^\circ$ – nie są równe.'
      - text: '$10^\circ$'
        feedback: 'Sprawdź: dla $x = 10^\circ$ kąty mają $45^\circ$ i $65^\circ$ – nie są równe.'
    explanation: '$6x - 15^\circ = 4x + 25^\circ$, więc $2x = 40^\circ$ i $x = 20^\circ$. Oba kąty mają $105^\circ$.'
  - question: 'Trzy proste przechodzą przez jeden punkt. Dwa kąty leżące obok siebie mają $35^\circ$ i $85^\circ$, a trzeci kąt obok nich dopełnia je do kąta półpełnego. Ile ma ten trzeci kąt?'
    options:
      - text: '$60^\circ$'
        correct: true
      - text: '$240^\circ$'
        feedback: 'Trzy kąty po jednej stronie prostej tworzą razem $180^\circ$, a nie $360^\circ$.'
      - text: '$120^\circ$'
        feedback: '$120^\circ$ to suma dwóch znanych kątów.'
      - text: '$95^\circ$'
        feedback: 'Sprawdź: $35^\circ + 85^\circ + 95^\circ = 215^\circ$, a nie $180^\circ$.'
    explanation: '$180^\circ - 35^\circ - 85^\circ = 60^\circ$.'
```

## Podsumowanie

- **Kąty przyległe** dają razem $180^\circ$. **Kąty wierzchołkowe** są równe.
- Równość kątów wierzchołkowych to **twierdzenie** – wynika z sumy kątów przyległych: oba kąty uzupełniają ten sam kąt do $180^\circ$.
- W twierdzeniu odróżniamy **założenie** (co wiemy) od **tezy** (co wykazujemy), a **dowód** prowadzi od założenia do tezy.
- Gdy kąty opisano wyrażeniami, z równości kątów wierzchołkowych albo z sumy kątów przyległych układamy równanie.
