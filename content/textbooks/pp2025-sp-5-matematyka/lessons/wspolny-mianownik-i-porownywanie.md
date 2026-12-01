---
title: Wspólny mianownik i porównywanie ułamków
requirements: ["kl4-6.IV.4", "kl4-6.IV.12"]
minutes: 45
status: szkic
goals:
  - sprowadzisz dwa ułamki do wspólnego (najlepiej najmniejszego) mianownika z użyciem NWW,
  - porównasz dowolne ułamki zwykłe i liczby mieszane oraz uporządkujesz je rosnąco lub malejąco,
  - zastosujesz sprytne metody porównywania (z połową i z jednością) bez długich obliczeń.
keywords: [wspólny mianownik, NWW, porównywanie ułamków, rozszerzanie, porównywanie z połową]
---

## Kto jest bliżej mety – Maja czy Igor?

Podczas szkolnego biegu na długim dystansie Maja przebiegła już $\frac{3}{4}$ całej trasy, a Igor $\frac{5}{6}$ tej samej trasy. Kto z nich jest bliżej mety?

Gdy mianowniki są jednakowe, sprawa jest banalna: $\frac{5}{9} < \frac{7}{9}$, bo 7 takich samych kawałków to więcej niż 5. Gdy jednakowe są liczniki, też nie ma problemu: $\frac{3}{7} > \frac{3}{8}$, bo jeśli dzielisz całość na mniej części, każdy kawałek jest większy!

Ale u Mai i Igora ($\frac{3}{4}$ oraz $\frac{5}{6}$) **ani liczniki, ani mianowniki nie są takie same**. Jak uczciwie porównać czwartą część trasy z szóstą częścią?

Wystarczy pociąć całą trasę na **jednakowe odcinki**, które pasują i do czwórek, i do szóstek! Czyli sprowadzić oba ułamki do **wspólnego mianownika**.

```scene
model: matematyka/wspolny-mianownik
title: Wspólne kratki dla dwóch ułamków
caption: Pierwszy ułamek tniemy pionowo, drugi poziomo. Przełącznik „Cięcia” dokłada cięcia, aż kratki w obu prostokątach są równe.
height: 460
params: { tryb: porownaj, dzialanie: porownaj }
controls:
  - { id: l1, label: Pierwszy – licznik, type: slider, min: 0, max: 8, value: 3 }
  - { id: m1, label: Pierwszy – mianownik, type: slider, min: 1, max: 8, value: 4 }
  - { id: l2, label: Drugi – licznik, type: slider, min: 0, max: 8, value: 5 }
  - { id: m2, label: Drugi – mianownik, type: slider, min: 1, max: 8, value: 6 }
  - id: ciecia
    label: Cięcia
    type: choice
    value: 1
    options: [{ value: 0, label: własne }, { value: 1, label: najmniej kratek }, { value: 2, label: wszystkie }]
steps:
  - title: Różne kawałki
    text: 'Dwa jednakowe prostokąty. Pierwszy pocięto **pionowo** na 3 paski i zamalowano 2 – to $\frac{2}{3}$. Drugi pocięto **poziomo** na 4 pasy i zamalowano 3 – to $\frac{3}{4}$. Trzecie i czwarte mają różną wielkość, więc trudno je porównać.'
    state: { l1: 2, m1: 3, l2: 3, m2: 4, ciecia: 0 }
  - title: Dokładamy cięcia
    text: 'W pierwszym prostokącie tniemy każdy pasek poziomo na 4, w drugim każdy pas pionowo na 3. Oba prostokąty mają teraz $3 \cdot 4 = 12$ kratek.'
    state: { l1: 2, m1: 3, l2: 3, m2: 4, ciecia: 1 }
  - title: Kratki są równe
    text: 'Kratka w lewym prostokącie jest dokładnie taka sama jak kratka w prawym. Każda to $\frac{1}{12}$ całości – **wspólny mianownik**.'
    state: { l1: 2, m1: 3, l2: 3, m2: 4, ciecia: 1 }
    focus: kratka
  - title: Liczymy kratki
    text: 'Teraz wystarczy policzyć: $\frac{2}{3} = \frac{8}{12}$, a $\frac{3}{4} = \frac{9}{12}$. Ponieważ $9 > 8$, więc $\frac{3}{4} > \frac{2}{3}$.'
    state: { l1: 2, m1: 3, l2: 3, m2: 4, ciecia: 1 }
  - title: Maja i Igor
    text: 'Trasa Mai to $\frac{3}{4}$, trasa Igora $\frac{5}{6}$. Najmniej kratek daje $\text{NWW}(4, 6) = 12$: każdą ćwiartkę tniemy na 3, każdą szóstą część na 2. Wychodzi $\frac{9}{12} < \frac{10}{12}$ – bliżej mety jest Igor.'
    state: { l1: 3, m1: 4, l2: 5, m2: 6, ciecia: 1 }
  - title: Wszystkie cięcia też działają
    text: 'Gdy nałożysz na oba prostokąty **wszystkie** cięcia, kratek jest $4 \cdot 6 = 24$: $\frac{18}{24} < \frac{20}{24}$. Wynik ten sam, tylko liczby są większe – dlatego wygodniej brać $\text{NWW}$.'
    state: { l1: 3, m1: 4, l2: 5, m2: 6, ciecia: 2 }
parts:
  - id: pierwszy
    name: Pierwszy ułamek
    text: 'Paski **pionowe**. Ile pasków – taki mianownik, ile zamalowanych – taki licznik.'
  - id: drugi
    name: Drugi ułamek
    text: 'Pasy **poziome** – ten sam prostokąt, tylko pocięty w drugą stronę.'
  - id: kratka
    name: Wspólna kratka
    text: 'Po dołożeniu cięć kratki w obu prostokątach mają to samo pole. Ich liczba w całości to **wspólny mianownik**.'
  - id: znak
    name: Znak porównania
    text: 'Gdy kratki są równe, porównujemy tylko liczbę zamalowanych kratek, czyli liczniki.'
  - id: wynik
    name: Paski kratek
    text: 'Te same kratki ułożone w jednym rzędzie. Od razu widać, gdzie zamalowanych jest więcej.'
```

## Wspólny mianownik – tu błyszczy NWW!

Szukamy liczby, która jest jednocześnie wielokrotnością $4$ i wielokrotnością $6$. Najwygodniej wybrać **najmniejszą** taką liczbę – czyli dokładnie **$\text{NWW}(4, 6)$**, które znasz z pierwszego rozdziału!

```derivation
title: Przykład – porównanie przez wspólny mianownik
task: '\frac{3}{4} \dots \frac{5}{6}'
intro: 'Maja przeszła $\frac{3}{4}$ trasy, a Igor $\frac{5}{6}$. Kto jest bliżej mety?'
idea: 'Ułamki o różnych mianownikach trudno porównać. Sprowadzamy je do najmniejszego wspólnego mianownika – wtedy wystarczy porównać liczniki.'
steps:
  - eq: '\text{NWW}(4, 6) = 12'
    note: 'Wielokrotności $6$ to $6, \mathbf{12}, 18\dots$ – liczba $12$ dzieli się również przez $4$.'
    op: 'Ułamek Mai rozszerzamy przez $3$, bo $12 : 4 = 3$'
  - eq: '\frac{3}{4} = \frac{3 \cdot 3}{4 \cdot 3} = \frac{9}{12}'
    op: 'Ułamek Igora rozszerzamy przez $2$, bo $12 : 6 = 2$'
  - eq: '\frac{5}{6} = \frac{5 \cdot 2}{6 \cdot 2} = \frac{10}{12}'
    op: 'Porównujemy liczniki: $9 < 10$'
    why: 'Gdy mianowniki są równe, kawałki są jednakowe – większy jest ułamek, który ma ich więcej, czyli ma większy licznik.'
  - eq: '\frac{9}{12} < \frac{10}{12}'
final: '\frac{3}{4} < \frac{5}{6}'
result: 'Bliżej mety jest **Igor**!'
```

Zobacz oba ułamki na tej samej podziałce dwunastkowej! Najpierw zamaluj na pasku trasę Mai ($\frac{3}{4}$), a potem zaznacz na osi liczbowej wynik Igora ($\frac{5}{6}$).

```fraction
title: Laboratorium – trasa Mai (3/4) na pasku z 12 części
task: 'Rozszerz $\frac{3}{4}$ do mianownika $12$ i zamaluj odpowiednią liczbę części na pasku.'
denominator: 12
shape: bar
lockDenominator: true
target:
  numerator: 3
  denominator: 4
```

```numberline
title: Oś liczbowa – trasa Igora (5/6)
task: 'Jednostkę podzielono na 12 części. Zaznacz na osi liczbę $\frac{5}{6}$ (czyli $\frac{10}{12}$).'
min: 0
max: 1
subdivisions: 12
target: 0.8333
tolerance: 0.01
```

```callout
kind: wskazowka
title: Czy wspólny mianownik musi być zawsze najmniejszy?
text: 'Każda wspólna wielokrotność mianowników zadziała – na przykład ich iloczyn ($4 \cdot 6 = 24$ dałby $\frac{18}{24}$ i $\frac{20}{24}$). Jednak wybierając **NWW**, pracujesz na najmniejszych możliwych liczbach, więc liczysz szybciej i rzadziej popełniasz błędy rachunkowe.'
```

## Sprytne sposoby bez sprowadzania do wspólnego mianownika

Zanim zaczniesz liczyć $\text{NWW}$ i rozszerzać duże liczby, zatrzymaj się na 3 sekundy i przyjrzyj ułamkom! Często odpowiedź widać natychmiast – wystarczy porównać je ze znanym punktem odniesienia: **połową ($\frac{1}{2}$)** albo **jednością ($1$)**.

| strategia | przykład | jak myślimy? | wniosek |
|---|---|---|---|
| **Porównanie z połową** | $\frac{4}{9}$ i $\frac{5}{8}$ | Połowa z $9$ to $4{,}5$, więc $\frac{4}{9} < \frac{1}{2}$. Połowa z $8$ to $4$, więc $\frac{5}{8} > \frac{1}{2}$. | $\frac{4}{9} < \frac{5}{8}$ |
| **Ile brakuje do jedności?** | $\frac{7}{8}$ i $\frac{8}{9}$ | Do całej jedności brakuje odpowiednio $\frac{1}{8}$ oraz $\frac{1}{9}$. Ponieważ $\frac{1}{9} < \frac{1}{8}$, do $1$ mniej brakuje ułamkowi $\frac{8}{9}$. | $\frac{7}{8} < \frac{8}{9}$ |
| **Skrócenie na start** | $\frac{6}{9}$ i $\frac{10}{15}$ | Skracamy oba: $\frac{6}{9} = \frac{2}{3}$ oraz $\frac{10}{15} = \frac{2}{3}$. | $\frac{6}{9} = \frac{10}{15}$ |
| **Liczby mieszane** | $3\frac{1}{5}$ i $2\frac{7}{8}$ | Najpierw porównujemy **całości**: $3 > 2$, więc część ułamkowa nie ma już znaczenia! | $3\frac{1}{5} > 2\frac{7}{8}$ |

```callout
kind: zapamietaj
title: Zestaw narzędzi do porównywania ułamków
text: |-
  1. Przy liczbach mieszanych zacznij od **całości**.  
  2. Sprawdź, czy ułamki mają równy mianownik albo równy licznik.  
  3. Zerknij, czy jeden leży poniżej, a drugi powyżej **$\frac{1}{2}$** (albo porównaj, ile brakuje im do **$1$**).  
  4. Gdy ułamki są blisko siebie, sprowadź je do **najmniejszego wspólnego mianownika** ($\text{NWW}$).
```

## Uporządkuj ułamki

Ułóż pięć ułamków od najmniejszego do największego. Podpowiedź: wszystkie pięć bardzo ładnie mieszczą się na wspólnym mianowniku $12$!

```order
title: Od najmniejszego do największego
task: 'Przesuń ułamki tak, aby stały w kolejności rosnącej (od najmniejszego na górze do największego na dole).'
items:
  - '$\frac{1}{3}$'
  - '$\frac{1}{2}$'
  - '$\frac{2}{3}$'
  - '$\frac{3}{4}$'
  - '$\frac{5}{6}$'
```

## Sprawdź się

```quiz
title: Wspólny mianownik i porównywanie
questions:
  - question: 'Jaki jest najmniejszy wspólny mianownik ułamków $\frac{5}{6}$ i $\frac{7}{9}$?'
    options:
      - text: '$18$'
        correct: true
      - text: '$54$'
        feedback: '$54$ jest wspólnym mianownikiem, ale nie najmniejszym! Poszukaj $\text{NWW}(6, 9)$.'
      - text: '$15$'
        feedback: '$15$ nie dzieli się ani przez $6$, ani przez $9$ – mianowników nie dodajemy.'
      - text: '$3$'
        feedback: '$3$ to $\text{NWD}(6, 9)$, a do wspólnego mianownika potrzebujemy $\text{NWW}$!'
    explanation: 'Wielokrotności $9$ to $9, 18, 27\dots$ Pierwsza z nich podzielna przez $6$ to $18$, więc $\text{NWW}(6, 9) = 18$.'
  - question: 'Który ułamek jest większy: $\frac{3}{4}$ czy $\frac{7}{10}$?'
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{7}{10}$'
        feedback: 'Sprowadź oba ułamki do mianownika $20$: $\frac{3}{4} = \frac{15}{20}$, a $\frac{7}{10} = \frac{14}{20}$.'
      - text: 'Są sobie równe.'
    explanation: |
      Wyznaczamy najmniejszy wspólny mianownik: $\text{NWW}(4, 10) = 20$. Rozszerzamy oba ułamki:

      $$
      \frac{3}{4} = \frac{15}{20}
      $$

      $$
      \frac{7}{10} = \frac{14}{20}
      $$

      Ponieważ $\frac{15}{20} > \frac{14}{20}$, większy jest ułamek $\frac{3}{4}$.
  - question: 'Który z poniższych ułamków jest większy od $\frac{1}{2}$?'
    options:
      - text: '$\frac{5}{9}$'
        correct: true
      - text: '$\frac{3}{7}$'
        feedback: 'Połowa z $7$ to $3{,}5$, więc $\frac{3}{7} < \frac{1}{2}$.'
      - text: '$\frac{4}{9}$'
        feedback: 'Połowa z $9$ to $4{,}5$, więc $\frac{4}{9} < \frac{1}{2}$.'
      - text: '$\frac{5}{12}$'
        feedback: 'Połowa z $12$ to $6$, więc $\frac{5}{12} < \frac{6}{12} = \frac{1}{2}$.'
    explanation: 'Połowa z $9$ to $4{,}5$, a $5 > 4{,}5$, dlatego $\frac{5}{9} > \frac{1}{2}$.'
  - question: 'Porównaj bez dużych rachunków ułamki $\frac{9}{10}$ oraz $\frac{11}{12}$. Który jest większy?'
    options:
      - text: '$\frac{11}{12}$'
        correct: true
      - text: '$\frac{9}{10}$'
        feedback: 'Sprawdź, ile każdemu brakuje do jedności: $\frac{1}{10}$ czy $\frac{1}{12}$ jest mniejsze?'
      - text: 'Są równe, bo obu brakuje po jednym kawałku do jedności.'
        feedback: 'Brakuje im po jednym kawałku, ale $\frac{1}{12}$ to mniejszy brakujący kawałek niż $\frac{1}{10}$!'
    explanation: 'Do $1$ brakuje odpowiednio $\frac{1}{10}$ i $\frac{1}{12}$. Ponieważ $\frac{1}{12} < \frac{1}{10}$, ułamek $\frac{11}{12}$ jest bliżej jedności, czyli jest większy.'
  - question: 'Pola wypiła podczas treningu $\frac{5}{8}$ swojego bidonu, a Maja $\frac{2}{3}$ identycznego bidonu. Która z nich wypiła więcej wody?'
    options:
      - text: 'Maja'
        correct: true
      - text: 'Pola'
        feedback: 'Sprowadź oba ułamki do mianownika $24$: $\frac{5}{8} = \frac{15}{24}$, a $\frac{2}{3} = \frac{16}{24}$.'
      - text: 'Wypiły dokładnie tyle samo.'
    explanation: |
      Wspólny mianownik dla $8$ i $3$ to $\text{NWW}(8, 3) = 24$. Rozszerzamy oba ułamki:

      $$
      \frac{5}{8} = \frac{15}{24}
      $$

      $$
      \frac{2}{3} = \frac{16}{24}
      $$

      Maja wypiła o $\frac{1}{24}$ bidonu więcej niż Pola.
```

```reveal
title: Zadanie 1 – sprowadź do wspólnego mianownika i porównaj
prompt: |-
  Wstaw w miejsce kropki odpowiedni znak ($<$, $>$ lub $=$):
  a) $\frac{2}{3} \dots \frac{5}{8}$
  b) $\frac{5}{6} \dots \frac{7}{8}$
  c) $\frac{6}{9} \dots \frac{10}{15}$
  d) $1\frac{4}{5} \dots 1\frac{7}{9}$
hint: 'W podpunkcie c) najpierw spróbuj skrócić oba ułamki! W podpunkcie d) całości są równe, więc porównaj tylko części ułamkowe.'
parts:
  - label: 'a)'
    task: '\frac{2}{3} \dots \frac{5}{8}'
    idea: 'Sprowadzamy oba ułamki do wspólnego mianownika $\text{NWW}(3, 8) = 24$ i porównujemy liczniki.'
    steps:
      - eq: '\frac{2}{3} = \frac{16}{24} \qquad \text{oraz} \qquad \frac{5}{8} = \frac{15}{24}'
        op: 'Porównujemy liczniki: $16 > 15$'
    final: '\frac{2}{3} > \frac{5}{8}'
  - label: 'b)'
    task: '\frac{5}{6} \dots \frac{7}{8}'
    idea: 'Sprowadzamy oba ułamki do wspólnego mianownika $\text{NWW}(6, 8) = 24$ i porównujemy liczniki.'
    steps:
      - eq: '\frac{5}{6} = \frac{20}{24} \qquad \text{oraz} \qquad \frac{7}{8} = \frac{21}{24}'
        op: 'Porównujemy liczniki: $20 < 21$'
    final: '\frac{5}{6} < \frac{7}{8}'
  - label: 'c)'
    task: '\frac{6}{9} \dots \frac{10}{15}'
    idea: 'Zamiast szukać wspólnego mianownika, najpierw skracamy oba ułamki: pierwszy przez $3$, a drugi przez $5$.'
    steps:
      - eq: '\frac{6}{9} = \frac{2}{3} \qquad \text{oraz} \qquad \frac{10}{15} = \frac{2}{3}'
        op: 'Oba ułamki są równe $\frac{2}{3}$'
    final: '\frac{6}{9} = \frac{10}{15}'
  - label: 'd)'
    task: '1\frac{4}{5} \dots 1\frac{7}{9}'
    idea: 'Całości są równe ($1 = 1$), więc porównujemy tylko części ułamkowe – przy wspólnym mianowniku $\text{NWW}(5, 9) = 45$.'
    steps:
      - eq: '\frac{4}{5} = \frac{36}{45} \qquad \text{oraz} \qquad \frac{7}{9} = \frac{35}{45}'
        op: 'Porównujemy liczniki: $36 > 35$'
        why: 'Przy równych całościach większa jest ta liczba mieszana, która ma większą część ułamkową.'
    final: '1\frac{4}{5} > 1\frac{7}{9}'
```

```reveal
title: Zadanie 2 – porównaj sprytnie, bez wspólnego mianownika!
prompt: |-
  Wyjaśnij w jednym zdaniu, który ułamek jest większy – bez sprowadzania do wspólnego mianownika:
  a) $\frac{5}{11}$ i $\frac{7}{12}$
  b) $\frac{14}{15}$ i $\frac{19}{20}$
hint: 'W podpunkcie a) porównaj oba ułamki z $\frac{1}{2}$. W podpunkcie b) sprawdź, ile każdemu brakuje do $1$.'
parts:
  - label: 'a)'
    task: '\frac{5}{11} \dots \frac{7}{12}'
    idea: 'Porównujemy oba ułamki z połową. Połowa z $11$ to $5{,}5$, a $5 < 5{,}5$. Połowa z $12$ to $6$, a $7 > 6$.'
    steps:
      - eq: '\frac{5}{11} < \frac{1}{2} \qquad \text{oraz} \qquad \frac{7}{12} > \frac{1}{2}'
        op: 'Łączymy oba porównania'
        why: 'Ułamek mniejszy od połowy jest zawsze mniejszy od ułamka większego od połowy.'
    final: '\frac{5}{11} < \frac{7}{12}'
  - label: 'b)'
    task: '\frac{14}{15} \dots \frac{19}{20}'
    idea: 'Sprawdzamy, ile każdemu ułamkowi brakuje do $1$: do $\frac{14}{15}$ brakuje $\frac{1}{15}$, a do $\frac{19}{20}$ brakuje $\frac{1}{20}$.'
    steps:
      - eq: '\frac{1}{20} < \frac{1}{15}'
        op: 'Większy jest ułamek, któremu brakuje mniej'
        why: 'Do $\frac{19}{20}$ brakuje mniejszego kawałka do pełnej jedności, więc ten ułamek leży bliżej $1$.'
    final: '\frac{14}{15} < \frac{19}{20}'
```

```reveal
title: Zadanie 3 – ułamki pomiędzy dwoma ułamkami
prompt: 'Znajdź dwa różne ułamki zwykłe, które są większe od $\frac{2}{5}$ i jednocześnie mniejsze od $\frac{3}{5}$.'
hint: 'Między $2$ i $3$ nie ma liczby naturalnej, ale rozszerz oba ułamki np. przez $3$ albo przez $4$!'
idea: 'Między licznikami $2$ i $3$ nie ma miejsca, więc rozszerzamy oba ułamki przez $3$. Wtedy między licznikami $6$ i $9$ zmieszczą się $7$ i $8$.'
steps:
  - eq: '\frac{2}{5} = \frac{6}{15} \qquad \text{oraz} \qquad \frac{3}{5} = \frac{9}{15}'
    op: 'Wstawiamy ułamki z licznikami $7$ i $8$'
  - eq: '\frac{6}{15} < \frac{7}{15} < \frac{8}{15} < \frac{9}{15}'
    note: 'Poprawne są też inne odpowiedzi, np. po rozszerzeniu przez $4$: $\frac{9}{20}$, $\frac{10}{20} = \frac{1}{2}$ albo $\frac{11}{20}$.'
final: '\frac{2}{5} < \frac{7}{15} < \frac{8}{15} < \frac{3}{5}'
```

## Podsumowanie

- Aby porównać ułamki o różnych licznikach i mianownikach, sprowadzamy je do **wspólnego mianownika** przez rozszerzanie.
- Najmniejszy wspólny mianownik to **$\text{NWW}$** mianowników – daje najmniejsze liczby do obliczeń.
- Zanim zaczniesz rozszerzać, sprawdź sprytne skróty: porównanie z **$\frac{1}{2}$**, sprawdzenie ile brakuje do **$1$** oraz porównanie **całości** w liczbach mieszanych.
- Rozszerzając dwa sąsiednie ułamki, zawsze znajdziesz między nimi nowe ułamki – na osi liczbowej ułamki leżą nieskończenie gęsto!
