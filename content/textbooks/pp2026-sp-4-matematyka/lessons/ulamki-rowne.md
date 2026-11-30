---
title: Ułamki równe – ta sama część, inny zapis
requirements: ["kl4-6.1.19"]
minutes: 45
status: szkic
goals:
  - rozpoznasz różne ułamki opisujące tę samą część całości,
  - rozszerzysz ułamek przez podaną liczbę naturalną,
  - skrócisz ułamek i doprowadzisz go do postaci nieskracalnej.
keywords: [ułamki równe, rozszerzanie ułamka, skracanie ułamka, ułamek nieskracalny]
---

## Trzy identyczne blachy brownie

Nina, Bartek i Igor upiekli w jednakowych foremkach trzy takie same blachy czekoladowego ciasta.
- Nina przekroiła ciasto na **2** równe części i zjadła **1** kawałek ($\frac{1}{2}$).
- Bartek pokroił ciasto na **4** równe części i zjadł **2** kawałki ($\frac{2}{4}$).
- Igor pokroił ciasto na **6** równych części i zjadł **3** kawałki ($\frac{3}{6}$).

Kto zjadł najwięcej? Nikt! Każdy zjadł dokładnie **połowę** swojej blachy, tylko inaczej pokrojoną.

```scene
model: matematyka/paski-ulamkow
title: Dokładamy cięcia
caption: Suwak „Ile razy drobniej” przecina każdy kawałek dolnego paska na mniejsze. Zamalowana długość zostaje ta sama.
height: 440
params: { tryb: rowne, n: 1, d: 2 }
controls:
  - { id: razy, label: Ile razy drobniej, type: slider, min: 1, max: 6, value: 1 }
  - { id: n, label: Licznik, type: slider, min: 0, max: 6, value: 1 }
  - { id: d, label: Mianownik, type: slider, min: 1, max: 6, value: 2 }
steps:
  - title: Połowa
    text: 'Pasek pocięty na **2** równe części, zamalowana **1**: to $\frac{1}{2}$. Dolny pasek jest na razie taki sam.'
    state: { n: 1, d: 2, razy: 1 }
  - title: Każdy kawałek na dwa
    text: 'Każdą część dolnego paska przecinamy na **2**. Kawałków jest 4, zamalowane 2: $\frac{2}{4}$.'
    state: { n: 1, d: 2, razy: 2 }
    focus: ciecia
  - title: Każdy kawałek na trzy
    text: 'Teraz każdą z 2 części tniemy na **3**: kawałków $2 \cdot 3 = 6$, zamalowanych $1 \cdot 3 = 3$. Mamy $\frac{3}{6}$.'
    state: { n: 1, d: 2, razy: 3 }
  - title: Ta sama długość
    text: 'Przerywana linia się nie przesunęła: $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$. Zmieniły się tylko cięcia.'
    state: { n: 1, d: 2, razy: 3 }
    focus: zapis
  - title: Dwie trzecie w dwunastych
    text: 'Każdą trzecią część tniemy na **4**: $\frac{2}{3} = \frac{2 \cdot 4}{3 \cdot 4} = \frac{8}{12}$.'
    state: { n: 2, d: 3, razy: 4 }
  - title: Twoja kolej
    text: 'Ustaw $\frac{3}{4}$ i znajdź suwakiem ułamek o mianowniku 8. Czytaj od dołu do góry – to **skracanie**: $\frac{6}{8} = \frac{3}{4}$.'
    state: { n: 3, d: 4, razy: 1 }
parts:
  - id: przed
    name: Pasek przed cięciem
    text: 'Ułamek, od którego zaczynamy.'
  - id: po
    name: Pasek po cięciu
    text: 'Ta sama zamalowana długość, ale **więcej i mniejszych** kawałków.'
  - id: ciecia
    name: Nowe cięcia
    text: 'Każdą część przecinamy na tyle samo kawałków – dlatego licznik i mianownik mnożymy przez **tę samą** liczbę.'
  - id: zapis
    name: Rozszerzanie
    text: 'Licznik i mianownik pomnożone przez tę samą liczbę – wartość ułamka się nie zmienia.'
```

```steps
title: Skąd biorą się ułamki równe?
steps:
  - icon: 🍫
    text: 'Zaczynamy od paska podzielonego na **2** równe części, z których **1** jest zamalowana: to $\frac{1}{2}$.'
  - text: 'Teraz każdą część paska przecinamy dokładnie na **2** mniejsze kawałki. Wszystkich części jest 2 razy więcej ($2 \cdot 2 = 4$), ale zamalowanych też jest 2 razy więcej ($1 \cdot 2 = 2$)! Otrzymujemy $\frac{2}{4}$.'
  - text: 'Gdy każdą z 2 początkowych części potniemy na **3** równe kawałki, liczba wszystkich części wzrośnie 3 razy ($2 \cdot 3 = 6$), a liczba zamalowanych również 3 razy ($1 \cdot 3 = 3$): mamy $\frac{3}{6}$.'
  - title: Wniosek
    text: 'Ilość zamalowanego ciasta się nie zmieniła, zmieniły się tylko cięcia – wszystkie trzy ułamki ($\frac{1}{2}$, $\frac{2}{4}$ i $\frac{3}{6}$) oznaczają dokładnie tę samą połowę.'
done: Rozumiem!
```

## Zobacz ułamki równe w laboratorium

Sprawdź to samodzielnie. Zwróć uwagę na informację pod ułamkiem, która pojawia się w laboratorium po zamalowaniu części!

```fraction
title: Laboratorium – pokaż połowę w szóstych częściach
task: 'Pasek podzielono na 6 równych części. Zamaluj tyle części, aby otrzymać dokładnie $\frac{1}{2}$.'
denominator: 6
shape: bar
lockDenominator: true
target:
  numerator: 1
  denominator: 2
```

A teraz większe wyzwanie – koło podzielone aż na 12 kawałków!

```fraction
title: Laboratorium – dwie trzecie na kole z 12 części
task: 'Zamaluj tyle z 12 kawałków koła, aby razem tworzyły dokładnie $\frac{2}{3}$.'
denominator: 12
shape: circle
lockDenominator: true
target:
  numerator: 2
  denominator: 3
```

Widzisz już, co się stało? Na dwunastu kawałkach $\frac{2}{3}$ to aż **8** kawałków, bo $3 \cdot 4 = 12$ i $2 \cdot 4 = 8$.

## Rozszerzanie i skracanie ułamków

Kiedy dzielimy każdy kawałek na mniejsze równe części, **rozszerzamy ułamek**. Kiedy sklejamy sąsiednie małe kawałki z powrotem w większe, **skracamy ułamek**.

```callout
kind: definicja
title: Rozszerzanie i skracanie ułamka
text: |
  **Rozszerzanie ułamka** polega na pomnożeniu jego licznika i mianownika przez tę samą liczbę naturalną różną od zera:

  $$
  \frac{2}{3} = \frac{2 \cdot 4}{3 \cdot 4}
  $$

  **Skracanie ułamka** polega na podzieleniu licznika i mianownika przez tę samą liczbę naturalną większą od $1$ (ich wspólny dzielnik):

  $$
  \frac{6}{8} = \frac{6 : 2}{8 : 2}
  $$

  Ułamek, którego nie można już skrócić (licznik i mianownik nie mają wspólnego dzielnika większego od $1$), nazywamy **ułamkiem nieskracalnym**.
```

```callout
kind: uwaga
title: Uwaga na pułapkę dodawania!
text: 'Wartość ułamka nie zmienia się, gdy licznik i mianownik **mnożymy** lub **dzielimy** przez tę samą liczbę. **Nie wolno** dodawać ani odejmować tej samej liczby od licznika i mianownika! Sprawdź: gdyby do $\frac{1}{2}$ dodać po $1$ na górze i na dole, wyszłoby $\frac{2}{3}$ – a przecież dwie trzecie to więcej niż połowa!'
```

Zobacz krok po kroku, jak w praktyce rozszerzamy i skracamy ułamki:

```derivation
title: Przykład 1 – rozszerzanie ułamka do zadanego mianownika
intro: 'Rozszerz ułamek $\frac{3}{5}$ tak, aby otrzymać mianownik $20$.'
idea: 'Z $5$ zrobisz $20$, mnożąc przez $4$, bo $5 \cdot 4 = 20$. Licznik mnożymy przez tę samą liczbę, żeby wartość ułamka się nie zmieniła.'
steps:
  - eq: '\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}'
final: '\frac{3}{5} = \frac{12}{20}'
```

```derivation
title: Przykład 2 – skracanie ułamka krok po kroku
intro: 'Skróć ułamek $\frac{12}{18}$ do postaci nieskracalnej.'
idea: 'Skracaj małymi krokami: obie liczby są parzyste, więc najpierw podziel je przez $2$. Potem sprawdź, czy da się skrócić jeszcze raz.'
steps:
  - eq: '\frac{12}{18} = \frac{12 : 2}{18 : 2} = \frac{6}{9}'
    op: 'Skracamy jeszcze raz – przez $3$'
    why: 'Ułamek $\frac{6}{9}$ da się jeszcze skrócić: $6$ i $9$ dzielą się przez $3$.'
  - eq: '\frac{6}{9} = \frac{6 : 3}{9 : 3} = \frac{2}{3}'
    note: 'Liczby $2$ i $3$ nie mają już wspólnego dzielnika większego od $1$ – to postać nieskracalna.'
final: '\frac{12}{18} = \frac{2}{3}'
result: 'Można też od razu skrócić przez $6$: $12 : 6 = 2$ i $18 : 6 = 3$.'
```

Zestawienie kilku przykładów w skrócie:

| zadanie | jak myślimy | wynik |
|---|---|---|
| rozszerz $\frac{3}{5}$ do mianownika $20$ | aby z $5$ dostać $20$, mnożymy przez $4$ | $\frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}$ |
| rozszerz $\frac{4}{7}$ przez $3$ | mnożymy licznik i mianownik przez $3$ | $\frac{4 \cdot 3}{7 \cdot 3} = \frac{12}{21}$ |
| skróć $\frac{9}{12}$ | obie liczby dzielą się przez $3$ | $\frac{9 : 3}{12 : 3} = \frac{3}{4}$ |
| skróć $\frac{12}{18}$ do nieskracalnego | najpierw przez $2$ (do $\frac{6}{9}$), potem przez $3$ – lub od razu przez $6$ | $\frac{12 : 6}{18 : 6} = \frac{2}{3}$ |

## Ten sam adres na osi liczbowej

Ułamki równe oznaczają tę samą liczbę, więc na osi liczbowej mieszkają dokładnie w **tym samym punkcie**! Na przykład $\frac{6}{8}$ i $\frac{3}{4}$ to ten sam punkt – sprawdź to poniżej.

```numberline
title: Oś liczbowa – znajdź adres ułamka 6/8
task: 'Oś podzielono tylko na ćwiartki. Skróć ułamek $\frac{6}{8}$ i zaznacz go we właściwym miejscu!'
min: 0
max: 1
subdivisions: 4
target: 0.75
tolerance: 0.01
```

## Połącz równe pary

Dopasuj każdy ułamek do jego postaci nieskracalnej.

```match
title: Znajdź ułamki równe
pairs:
  - { left: '$\frac{2}{6}$', right: '$\frac{1}{3}$' }
  - { left: '$\frac{6}{8}$', right: '$\frac{3}{4}$' }
  - { left: '$\frac{4}{10}$', right: '$\frac{2}{5}$' }
  - { left: '$\frac{6}{9}$', right: '$\frac{2}{3}$' }
  - { left: '$\frac{5}{10}$', right: '$\frac{1}{2}$' }
```

## Sprawdź się

```quiz
title: Ułamki równe, rozszerzanie i skracanie
questions:
  - question: 'Który ułamek jest równy ułamkowi $\frac{3}{4}$?'
    options:
      - text: '$\frac{9}{12}$'
        correct: true
      - text: '$\frac{6}{9}$'
        feedback: '$3 \cdot 2 = 6$, ale $4 \cdot 2 = 8$, a nie 9.'
      - text: '$\frac{4}{5}$'
        feedback: Pamiętaj – nie wolno dodawać jedynki do licznika i mianownika!
      - text: '$\frac{12}{15}$'
    explanation: |
      Rozszerzamy ułamek $\frac{3}{4}$ przez $3$ (mnożymy licznik i mianownik przez $3$):

      $$
      \frac{3 \cdot 3}{4 \cdot 3} = \frac{9}{12}
      $$
  - question: 'Jaką liczbę trzeba wpisać zamiast znaku zapytania, aby równość $\frac{2}{5} = \frac{?}{25}$ była prawdziwa?'
    options:
      - text: '10'
        correct: true
      - text: '5'
        feedback: 'Mianownik pomnożono przez 5 ($5 \cdot 5 = 25$), więc licznik też mnożymy przez 5: $2 \cdot 5 = 10$.'
      - text: '22'
        feedback: Nie dodajemy 20 do licznika i mianownika, tylko mnożymy przez 5.
      - text: '7'
  - question: 'Skróć ułamek $\frac{10}{15}$ do postaci nieskracalnej.'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{5}{10}$'
        feedback: Odjęcie 5 nie skraca ułamka – trzeba podzielić licznik i mianownik przez 5.
      - text: '$\frac{1}{5}$'
      - text: '$\frac{4}{6}$'
        feedback: '$\frac{4}{6}$ jest równe $\frac{10}{15}$, ale można je jeszcze skrócić przez 2.'
    explanation: |
      Dzielimy licznik i mianownik przez ich wspólny dzielnik $5$:

      $$
      \frac{10 : 5}{15 : 5} = \frac{2}{3}
      $$

      Liczby $2$ i $3$ nie mają już wspólnego dzielnika większego od $1$, więc ułamek jest nieskracalny.
  - question: Który z tych ułamków jest już nieskracalny?
    options:
      - text: '$\frac{7}{9}$'
        correct: true
      - text: '$\frac{6}{9}$'
        feedback: 6 i 9 dzielą się przez 3.
      - text: '$\frac{8}{12}$'
        feedback: 8 i 12 dzielą się przez 4 (i przez 2).
      - text: '$\frac{10}{14}$'
        feedback: Obie liczby są parzyste, więc dzielą się przez 2.
  - question: 'Zaznacz wszystkie ułamki równe ułamkowi $\frac{1}{3}$.'
    multiple: true
    options:
      - text: '$\frac{2}{6}$'
        correct: true
      - text: '$\frac{4}{12}$'
        correct: true
      - text: '$\frac{3}{6}$'
        feedback: '$\frac{3}{6} = \frac{1}{2}$, a nie $\frac{1}{3}$.'
      - text: '$\frac{5}{15}$'
        correct: true
      - text: '$\frac{3}{10}$'
```

```reveal
title: Zadanie 1 – rozszerz i skróć
prompt: |
  a) Rozszerz ułamki do mianownika 24: $\frac{1}{2}$, $\frac{3}{4}$, $\frac{5}{6}$, $\frac{3}{8}$.  
  b) Skróć do postaci nieskracalnej: $\frac{8}{10}$, $\frac{12}{16}$, $\frac{15}{25}$, $\frac{14}{21}$.
hint: 'W punkcie b szukaj największej liczby, przez którą dzielą się jednocześnie licznik i mianownik (możesz też skracać w dwóch mniejszych krokach).'
parts:
  - label: 'a)'
    task: '\frac{1}{2}'
    idea: '$2 \cdot 12 = 24$, więc licznik i mianownik mnożymy przez $12$.'
    final: '\frac{1}{2} = \frac{1 \cdot 12}{2 \cdot 12} = \frac{12}{24}'
  - label: 'a)'
    task: '\frac{3}{4}'
    idea: '$4 \cdot 6 = 24$, więc licznik i mianownik mnożymy przez $6$.'
    final: '\frac{3}{4} = \frac{3 \cdot 6}{4 \cdot 6} = \frac{18}{24}'
  - label: 'a)'
    task: '\frac{5}{6}'
    idea: '$6 \cdot 4 = 24$, więc licznik i mianownik mnożymy przez $4$.'
    final: '\frac{5}{6} = \frac{5 \cdot 4}{6 \cdot 4} = \frac{20}{24}'
  - label: 'a)'
    task: '\frac{3}{8}'
    idea: '$8 \cdot 3 = 24$, więc licznik i mianownik mnożymy przez $3$.'
    final: '\frac{3}{8} = \frac{3 \cdot 3}{8 \cdot 3} = \frac{9}{24}'
  - label: 'b)'
    task: '\frac{8}{10}'
    idea: 'Obie liczby są parzyste – dzielimy je przez $2$.'
    final: '\frac{8}{10} = \frac{8 : 2}{10 : 2} = \frac{4}{5}'
  - label: 'b)'
    task: '\frac{12}{16}'
    idea: 'Liczby $12$ i $16$ dzielą się przez $4$ (możesz też skrócić dwa razy przez $2$).'
    final: '\frac{12}{16} = \frac{12 : 4}{16 : 4} = \frac{3}{4}'
  - label: 'b)'
    task: '\frac{15}{25}'
    idea: 'Obie liczby kończą się piątką, więc dzielą się przez $5$.'
    final: '\frac{15}{25} = \frac{15 : 5}{25 : 5} = \frac{3}{5}'
  - label: 'b)'
    task: '\frac{14}{21}'
    idea: 'Z tabliczki mnożenia: $14 = 2 \cdot 7$ i $21 = 3 \cdot 7$ – dzielimy przez $7$.'
    final: '\frac{14}{21} = \frac{14 : 7}{21 : 7} = \frac{2}{3}'
```

```reveal
title: Zadanie 2 – kto rozwiązał większą część testu?
prompt: 'Maja rozwiązała 9 z 12 zadań na karcie pracy, a Bartek rozwiązał 6 z 8 zadań na innej karcie. Kto wykonał większą część swojej karty pracy?'
hint: 'Zapisz oba wyniki jako ułamki i skróć je do postaci nieskracalnej.'
intro: 'Zapisujemy oba wyniki jako ułamki i skracamy je – po skróceniu łatwo je porównać.'
parts:
  - label: 'Maja: $9$ z $12$ zadań'
    task: '\frac{9}{12}'
    idea: 'Liczby $9$ i $12$ dzielą się przez $3$ – skracamy.'
    final: '\frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4}'
  - label: 'Bartek: $6$ z $8$ zadań'
    task: '\frac{6}{8}'
    idea: 'Obie liczby są parzyste – skracamy przez $2$.'
    final: '\frac{6}{8} = \frac{6 : 2}{8 : 2} = \frac{3}{4}'
result: 'Oba ułamki są równe $\frac{3}{4}$ – **Maja i Bartek wykonali dokładnie taką samą część** swojej karty pracy!'
```

```reveal
title: Zadanie 3 – skracanie liczby mieszanej
prompt: 'Nina zapisała wynik obliczeń jako $2\frac{4}{6}$. Czy można skrócić ułamek w liczbie mieszanej? Jeśli tak, jak zapiszesz tę liczbę najprościej?'
hint: 'Całość (2) zostaw w spokoju – skracamy tylko część ułamkową $\frac{4}{6}$!'
idea: 'Całe $2$ zostają bez zmian – skracamy tylko część ułamkową $\frac{4}{6}$. Liczby $4$ i $6$ są parzyste, więc dzielimy je przez $2$.'
steps:
  - eq: '\frac{4}{6} = \frac{4 : 2}{6 : 2} = \frac{2}{3}'
    op: 'Dopisujemy z powrotem $2$ całości'
final: '2\frac{4}{6} = 2\frac{2}{3}'
result: 'Tak, można skrócić część ułamkową. Najprostszy zapis to **$2\frac{2}{3}$**.'
```

## Podsumowanie

- Ten sam kawałek całości można zapisać na nieskończenie wiele sposobów – na przykład ułamki $\frac{1}{2}$, $\frac{2}{4}$, $\frac{3}{6}$ i $\frac{5}{10}$ oznaczają dokładnie tę samą połowę.
- **Rozszerzanie ułamka** to pomnożenie licznika i mianownika przez tę samą liczbę naturalną różną od zera.
- **Skracanie ułamka** to podzielenie licznika i mianownika przez ich wspólny dzielnik większy od $1$.
- **Ułamek nieskracalny** nie da się już dalej skrócić.
- Ułamki równe leżą w dokładnie tym samym punkcie na osi liczbowej.
