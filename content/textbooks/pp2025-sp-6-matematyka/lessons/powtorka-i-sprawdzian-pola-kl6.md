---
title: 'Powtórka i sprawdzian: pola wielokątów i jednostki pola'
requirements: ["kl4-6.VII.5", "kl4-6.XI.2", "kl4-6.XI.3", "kl4-6.XI.4", "kl4-6.XI.5"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz wszystkie wzory na pola i obwody trójkątów oraz czworokątów,'
  - 'sprawnie przeliczysz jednostki pola od $\text{mm}^2$ aż po $\text{ha}$ i $\text{km}^2$,'
  - 'rozwiążesz zadania na pola figur złożonych oraz zadania odwrotne,'
  - 'sprawdzisz swoją gotowość z całego działu w przekrojowym sprawdzianie.'
keywords: [sprawdzian, powtórka, pola wielokątów, jednostki pola, ary, hektary, zadania odwrotne]
---

## Szybka rozgrzewka przed sprawdzianem

Zanim przejdziesz do sprawdzianu, rzuć okiem na dwie najważniejsze „mapy” tego rozdziału: zestawienie wzorów oraz schodki jednostek pola. Sprawdź, czy potrafisz odtworzyć je z pamięci – a potem rozwiąż trzy krótkie zadania rozgrzewkowe.

| Wielokąt | Wzór na pole | Na co uważać? |
|---|---|---|
| Prostokąt / kwadrat | $P = a \cdot b$ / $P = a^2$ | Obwód kwadratu to $4a$, pole to $a \cdot a$ |
| Równoległobok | $P = a \cdot h$ | Wysokość $h$ musi być prostopadła do boku $a$ |
| Trójkąt | $P = \frac{a \cdot h}{2}$ | W rozwartokątnym dwie wysokości leżą poza figurą |
| Romb | $P = a \cdot h$ lub $P = \frac{e \cdot f}{2}$ | Przekątne są prostopadłe, dzielimy przez $2$ |
| Trapez | $P = \frac{(a + b) \cdot h}{2}$ | Najpierw dodaj podstawy, potem mnóż i dziel przez $2$ |

```callout
kind: zapamietaj
title: Schodki jednostek pola – skok co 100
text: |-
  $$
  \text{mm}^2 \xleftrightarrow{\cdot 100} \text{cm}^2 \xleftrightarrow{\cdot 100} \text{dm}^2 \xleftrightarrow{\cdot 100} \text{m}^2 \xleftrightarrow{\cdot 100} \text{a} \xleftrightarrow{\cdot 100} \text{ha} \xleftrightarrow{\cdot 100} \text{km}^2
  $$

  - $1\ \text{m}^2 = 10\,000\ \text{cm}^2$
  - $1\ \text{a} = 100\ \text{m}^2$
  - $1\ \text{ha} = 100\ \text{a} = 10\,000\ \text{m}^2$
  - $1\ \text{km}^2 = 100\ \text{ha}$
```

```scene
model: matematyka/laboratorium-pol
title: Wzory na pola – przypomnij i sprawdź
caption: 'Przypomnij sobie, skąd biorą się wzory, a potem policz pole samodzielnie. W kroku z pytaniem wynik jest schowany. Jedna kratka to 1 cm.'
height: 460
params: { figura: wysokosc, a: 8, h: 5, c: 3, cmin: -4, cmax: 12 }
controls:
  - { id: c, label: Położenie wierzchołka C, type: slider, min: -4, max: 12, step: 0.5, value: 3 }
  - { id: ruch, label: Obróć kopię, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: 'Przypomnij: trapez to połowa równoległoboku'
    text: 'Dwa jednakowe trapezy składają się w równoległobok o podstawie $a + b$. Stąd dzielenie przez $2$ we wzorze.'
    state: { figura: trapez, a: 9, b: 5, h: 4, d: 2, ruch: 100 }
  - title: 'Przypomnij: wysokość zawsze na prosto'
    text: 'Wysokość trójkąta jest prostopadła do podstawy. Przesuwaj wierzchołek $C$ – pole się nie zmienia, bo podstawa i wysokość zostają te same.'
    state: { figura: wysokosc, a: 8, h: 5, c: 3, pole: true, wszystkie: false }
  - title: 'Sprawdź: trójkąt rozwartokątny'
    text: 'Ten trójkąt ma podstawę $8\ \text{cm}$, a wysokość pada na przedłużenie podstawy i ma $5\ \text{cm}$. Ile wynosi jego pole? Policz, zanim przejdziesz dalej.'
    state: { figura: wysokosc, a: 8, h: 5, c: -2, pole: false, wszystkie: false }
  - title: Odpowiedź
    text: 'Wzór jest ten sam co zawsze: $P = \frac{8 \cdot 5}{2} = 20\ \text{cm}^2$. To, że wysokość leży poza trójkątem, niczego nie zmienia.'
    state: { figura: wysokosc, a: 8, h: 5, c: -2, pole: true, wszystkie: false }
parts:
  - id: podstawa
    name: Podstawa
    text: Niebieski bok figury.
  - id: wysokosc
    name: Wysokość
    text: Fioletowy odcinek prostopadły do podstawy (albo do jej przedłużenia).
  - id: przedluzenie
    name: Przedłużenie podstawy
    text: W trójkącie rozwartokątnym wysokość spada właśnie tutaj.
  - id: kopia
    name: Kopia trapezu
    text: Obrócona o pół obrotu, razem z oryginałem tworzy równoległobok.
```

```flashcards
title: Ostatnie sprawdzenie pamięci przed sprawdzianem
cards:
  - { front: 'Ile $\text{m}^2$ ma $1\ \text{ha}$?', back: '$10\,000\ \text{m}^2$ (kwadrat $100\ \text{m} \times 100\ \text{m}$, czyli $100\ \text{a}$)' }
  - { front: 'Jak znaleźć drugą przekątną rombu, znając $P$ i $e$?', back: 'Z równania $\frac{e \cdot f}{2} = P$, czyli $f = (2 \cdot P) : e$' }
  - { front: 'Czym różni się metoda podziału od dopełniania?', back: 'W podziale tniemy figurę na części i dodajemy pola; w dopełnianiu otaczamy prostokątem i odejmujemy wycięcia.' }
  - { front: 'Które boki są wysokościami w trójkącie prostokątnym?', back: 'Obie przyprostokątne (tworzą ze sobą kąt prosty).' }
```

## Trzy zadania rozgrzewkowe

Spróbuj rozwiązać te trzy zadania samodzielnie na kartce, zanim odsłonisz odpowiedzi.

```reveal
title: Rozgrzewka 1 – pole i obwód trapezu równoramiennego
prompt: 'Trapez równoramienny ma podstawy długości $14\ \text{cm}$ i $8\ \text{cm}$, ramiona po $5\ \text{cm}$ oraz wysokość $4\ \text{cm}$. Oblicz jego obwód i pole.'
hint: 'Do obwodu dodaj wszystkie cztery boki (pamiętaj o dwóch ramionach po $5\ \text{cm}$). Do pola użyj tylko podstaw i wysokości.'
parts:
  - label: 'Obwód'
    idea: 'Obwód to długość całego brzegu figury: dodajemy wszystkie cztery boki – obie podstawy i oba ramiona, które w trapezie równoramiennym są równe.'
    final: 'Obw = 14 + 8 + 5 + 5 = 32\ \text{cm}'
  - label: 'Pole'
    task: 'P = \frac{(a + b) \cdot h}{2}'
    idea: 'Dwa takie same trapezy złożone razem dają równoległobok o podstawie $a + b$ i wysokości $h$ – trapez to połowa tego równoległoboku. Ramiona do pola nie są potrzebne.'
    steps:
      - eq: 'P = \frac{(14 + 8) \cdot 4}{2}'
        op: 'Najpierw nawias: $14 + 8 = 22$'
        why: 'Działanie w nawiasie wykonujemy przed mnożeniem – suma podstaw to jedna liczba, którą dopiero potem mnożymy przez wysokość.'
      - eq: 'P = \frac{22 \cdot 4}{2}'
        op: 'Skracamy $4$ i $2$ przez $2$'
        why: 'Połowę iloczynu możemy wziąć z jednego czynnika: zamiast liczyć $88 : 2$, bierzemy połowę z $4$. Wynik jest ten sam, a rachunek prostszy.'
    final: 'P = 22 \cdot 2 = 44\ \text{cm}^2'
```

```reveal
title: Rozgrzewka 2 – trawnik wokół stawu
prompt: 'Ogród ma kształt kwadratu o boku $30\ \text{m}$. Wewnątrz wykopano prostokątny staw o wymiarach $12\ \text{m}$ na $10\ \text{m}$, a kamienna ścieżka zajmuje $80\ \text{m}^2$. Resztę ogrodu stanowi trawnik. Ile arów zajmuje trawnik?'
hint: 'Od pola całego kwadratu odejmij pole stawu oraz pole ścieżki, a na końcu podziel wynik przez $100$.'
idea: 'Trawnik to cały ogród bez stawu i bez ścieżki, więc od pola kwadratu odejmujemy pola tych dwóch części. Na końcu zamieniamy $\text{m}^2$ na ary: $1\ \text{a}$ to kwadrat $10\ \text{m}$ na $10\ \text{m}$, czyli $100\ \text{m}^2$.'
steps:
  - eq: 'P_{\text{ogrodu}} = 30 \cdot 30 = 900\ \text{m}^2'
    op: 'Teraz staw'
  - eq: 'P_{\text{stawu}} = 12 \cdot 10 = 120\ \text{m}^2'
    op: 'Odejmujemy staw i ścieżkę od całego ogrodu'
    why: 'Trawnik rośnie wszędzie tam, gdzie nie ma stawu ani ścieżki. Staw i ścieżka zajmują razem $120 + 80 = 200\ \text{m}^2$ – tyle zabieramy z całości.'
  - eq: 'P_{\text{trawnika}} = 900 - 120 - 80 = 700\ \text{m}^2'
    op: 'Zamieniamy na ary – dzielimy przez $100$'
    why: 'Jeden ar to $100\ \text{m}^2$, więc liczba arów mówi, ile razy $100\ \text{m}^2$ mieści się w $700\ \text{m}^2$.'
final: 'P_{\text{trawnika}} = (700 : 100)\ \text{a} = 7\ \text{a}'
result: 'Trawnik zajmuje dokładnie **$7$ arów**.'
```

```reveal
title: Rozgrzewka 3 – brakująca przekątna rombu
prompt: 'Pole rombu wynosi $48\ \text{cm}^2$, a jedna z jego przekątnych ma długość $12\ \text{cm}$. Oblicz długość drugiej przekątnej.'
hint: 'Podstaw dane do wzoru $\frac{12 \cdot f}{2} = 48$ i rozwiąż równanie.'
idea: 'Pole rombu to połowa iloczynu przekątnych: $P = \frac{e \cdot f}{2}$. Wstawiamy to, co znamy, i rozwiązujemy równanie z niewiadomą $f$ – jak na wadze: to samo działanie po obu stronach.'
steps:
  - eq: '\frac{12 \cdot f}{2} = 48'
    op: 'Skracamy $12$ i $2$ przez $2$'
    why: 'Połowa iloczynu $12 \cdot f$ to to samo co $6 \cdot f$ – połowę bierzemy z liczby $12$.'
  - eq: '6 \cdot f = 48'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Sześć razy $f$ daje $48$, więc jedno $f$ jest sześć razy mniejsze. Dzieląc obie strony przez tę samą liczbę, zachowujemy równowagę.'
  - eq: 'f = 48 : 6 = 8\ \text{cm}'
    note: 'Sprawdzenie: $\frac{12 \cdot 8}{2} = 48\ \text{cm}^2$.'
final: 'f = 8\ \text{cm}'
```

## Sprawdzian: pola wielokątów i jednostki pola

Przygotuj kartkę i długopis. Odpowiedz na wszystkie $9$ pytań – każde sprawdza inną umiejętność z rozdziału. Nie spiesz się i uważaj na jednostki!

```quiz
title: Sprawdzian z rozdziału 6 – Pola wielokątów
questions:
  - question: 'Równoległobok ma boki długości $8\ \text{cm}$ i $5\ \text{cm}$, a wysokość opuszczona na dłuższy bok wynosi $4\ \text{cm}$. Jakie są pole i obwód tego równoległoboku?'
    options:
      - text: 'Pole $32\ \text{cm}^2$, obwód $26\ \text{cm}$'
        correct: true
      - text: 'Pole $40\ \text{cm}^2$, obwód $26\ \text{cm}$'
        feedback: 'Do pola mnożymy bok $8\ \text{cm}$ przez wysokość $4\ \text{cm}$, a nie przez drugi bok $5\ \text{cm}$!'
      - text: 'Pole $20\ \text{cm}^2$, obwód $26\ \text{cm}$'
        feedback: 'Wysokość $4\ \text{cm}$ pada na bok długości $8\ \text{cm}$, a nie na bok $5\ \text{cm}$.'
      - text: 'Pole $32\ \text{cm}^2$, obwód $24\ \text{cm}$'
        feedback: 'Sprawdź obwód: $2 \cdot 8 + 2 \cdot 5 = 16 + 10 = 26\ \text{cm}$.'
    explanation: |
      Pole obliczamy, mnożąc dłuższy bok przez wysokość opuszczoną na ten bok:

      $$
      P = 8 \cdot 4 = 32\ \text{cm}^2
      $$

      Obwód to suma wszystkich czterech boków:

      $$
      Obw = 2 \cdot 8 + 2 \cdot 5 = 26\ \text{cm}
      $$
  - question: 'Podstawa trójkąta rozwartokątnego ma długość $14\ \text{cm}$, a wysokość opuszczona na przedłużenie tej podstawy wynosi $5\ \text{cm}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$35\ \text{cm}^2$'
        correct: true
      - text: '$70\ \text{cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na pole trójkąta!'
      - text: '$19\ \text{cm}^2$'
      - text: 'Nie da się obliczyć, bo wysokość leży poza trójkątem'
        feedback: 'Wzór $P = \frac{a \cdot h}{2}$ działa identycznie dla każdego trójkąta – nawet gdy wysokość pada na przedłużenie boku.'
    explanation: |
      Wstawiamy podstawę i wysokość do wzoru na pole trójkąta, a potem skracamy $14$ przez $2$:

      $$
      P = \frac{14 \cdot 5}{2}
      $$

      $$
      P = 7 \cdot 5 = 35\ \text{cm}^2
      $$
  - question: 'Przekątne rombu mają długości $6\ \text{dm}$ i $80\ \text{cm}$. Ile wynosi pole tego rombu wyrażone w decymetrach kwadratowych?'
    options:
      - text: '$24\ \text{dm}^2$'
        correct: true
      - text: '$240\ \text{dm}^2$'
        feedback: 'Zamień najpierw $80\ \text{cm}$ na decymetry: $80\ \text{cm} = 8\ \text{dm}$, a nie $80\ \text{dm}$!'
      - text: '$48\ \text{dm}^2$'
        feedback: 'Zapomniano o podzieleniu iloczynu przekątnych przez $2$.'
      - text: '$2{,}4\ \text{dm}^2$'
    explanation: |
      Najpierw ujednolicamy jednostki:

      $$
      80\ \text{cm} = 8\ \text{dm}
      $$

      Teraz obliczamy pole rombu z przekątnych:

      $$
      P = \frac{6 \cdot 8}{2} = 24\ \text{dm}^2
      $$
  - question: 'Trapez ma podstawy $7\ \text{m}$ i $13\ \text{m}$ oraz wysokość $6\ \text{m}$. Jakie jest jego pole?'
    options:
      - text: '$60\ \text{m}^2$'
        correct: true
      - text: '$120\ \text{m}^2$'
        feedback: 'Podziel wynik przez $2$: pole trapezu to połowa pola równoległoboku o podstawie $7 + 13 = 20\ \text{m}$.'
      - text: '$46\ \text{m}^2$'
      - text: '$26\ \text{m}^2$'
    explanation: |
      Dodajemy obie podstawy ($7 + 13 = 20$) i wstawiamy do wzoru na pole trapezu:

      $$
      P = \frac{20 \cdot 6}{2}
      $$

      Skracamy $20$ przez $2$ i mnożymy:

      $$
      P = 10 \cdot 6 = 60\ \text{m}^2
      $$
  - question: 'Który zapis poprawnie wyraża powierzchnię $1{,}8\ \text{ha}$?'
    options:
      - text: '$180\ \text{a} = 18\,000\ \text{m}^2$'
        correct: true
      - text: '$18\ \text{a} = 1800\ \text{m}^2$'
        feedback: 'Jeden hektar to $100\ \text{a}$, więc $1{,}8\ \text{ha} = 1{,}8 \cdot 100 = 180\ \text{a}$.'
      - text: '$180\ \text{a} = 1800\ \text{m}^2$'
        feedback: 'Każdy ar to $100\ \text{m}^2$, więc $180\ \text{a} = 180 \cdot 100 = 18\,000\ \text{m}^2$.'
      - text: '$1800\ \text{a} = 180\,000\ \text{m}^2$'
    explanation: |
      Każdy krok w lewo na schodkach jednostek pola mnoży liczbę przez $100$:

      $$
      1{,}8\ \text{ha} = 180\ \text{a}
      $$

      $$
      180\ \text{a} = 18\,000\ \text{m}^2
      $$
  - question: 'Działka ma kształt litery L: powstała przez wycięcie prostokąta $15\ \text{m}$ na $20\ \text{m}$ z narożnika prostokąta o wymiarach $40\ \text{m}$ na $30\ \text{m}$. Ile arów ma ta działka?'
    options:
      - text: '$9\ \text{a}$'
        correct: true
      - text: '$90\ \text{a}$'
        feedback: 'Pole działki to $900\ \text{m}^2$. Aby zamienić $\text{m}^2$ na ary, dzielimy przez $100$, a nie przez $10$.'
      - text: '$15\ \text{a}$'
        feedback: 'Wycięty narożnik trzeba odjąć od dużego prostokąta, a nie dodać!'
      - text: '$12\ \text{a}$'
        feedback: '$12\ \text{a}$ to pole całego prostokąta przed wycięciem.'
    explanation: |
      Obliczamy pole dużego prostokąta i wyciętego narożnika:

      $$
      40 \cdot 30 = 1200\ \text{m}^2, \qquad 15 \cdot 20 = 300\ \text{m}^2
      $$

      Odejmujemy wycięcie i zamieniamy $\text{m}^2$ na ary:

      $$
      1200 - 300 = 900\ \text{m}^2
      $$

      $$
      900 : 100 = 9\ \text{a}
      $$
  - question: 'Pole trójkąta wynosi $36\ \text{cm}^2$, a jego wysokość ma długość $9\ \text{cm}$. Ile wynosi podstawa tego trójkąta?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: 'Sprawdź: $\frac{4 \cdot 9}{2} = 18\ \text{cm}^2$, a ma być $36\ \text{cm}^2$. Pamiętaj o mnożeniu pola przez $2$!'
      - text: '$16\ \text{cm}$'
      - text: '$27\ \text{cm}$'
    explanation: |
      Wstawiamy dane do wzoru na pole trójkąta:

      $$
      \frac{a \cdot 9}{2} = 36
      $$

      Mnożymy obie strony przez $2$, a potem dzielimy przez $9$:

      $$
      9a = 72
      $$

      $$
      a = 8\ \text{cm}
      $$
  - question: 'Trapez ma pole $55\ \text{cm}^2$, wysokość $5\ \text{cm}$ oraz jedną z podstaw równą $14\ \text{cm}$. Jaką długość ma druga podstawa?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$22\ \text{cm}$'
        feedback: '$22\ \text{cm}$ to suma obu podstaw ($a + b$). Odejmij znaną podstawę $14\ \text{cm}$!'
      - text: '$3\ \text{cm}$'
        feedback: 'Nie podzielono przez $2$ we wzorze na trapez w dobrym miejscu – sprawdź pole dla podstaw $14$ i $3$: $\frac{17 \cdot 5}{2} = 42{,}5 \neq 55$.'
      - text: '$11\ \text{cm}$'
    explanation: |
      Podstawiamy dane do wzoru na pole trapezu i mnożymy obie strony przez $2$:

      $$
      \frac{(14 + b) \cdot 5}{2} = 55
      $$

      $$
      (14 + b) \cdot 5 = 110
      $$

      Dzielimy przez $5$, a potem odejmujemy $14$:

      $$
      14 + b = 22
      $$

      $$
      b = 8\ \text{cm}
      $$
  - question: 'Kwadrat ma obwód $36\ \text{cm}$. Prostokąt o takim samym obwodzie ma jeden bok długości $12\ \text{cm}$. O ile $\text{cm}^2$ pole kwadratu jest większe od pola tego prostokąta?'
    options:
      - text: 'o $9\ \text{cm}^2$'
        correct: true
      - text: 'Oba mają takie samo pole, bo mają równy obwód'
        feedback: 'Równy obwód wcale nie oznacza równego pola! Policz oba pola osobno.'
      - text: 'o $18\ \text{cm}^2$'
        feedback: 'Sprawdź drugi bok prostokąta: $2 \cdot 12 = 24$, zostaje $36 - 24 = 12$, więc drugi bok ma $12 : 2 = 6\ \text{cm}$.'
      - text: 'o $3\ \text{cm}^2$'
    explanation: |
      Bok kwadratu wynosi $36 : 4 = 9\ \text{cm}$, więc jego pole to:

      $$
      P_{\text{kw}} = 9 \cdot 9 = 81\ \text{cm}^2
      $$

      Drugi bok prostokąta ma $(36 - 24) : 2 = 6\ \text{cm}$, więc jego pole to:

      $$
      P_{\text{pr}} = 12 \cdot 6 = 72\ \text{cm}^2
      $$

      Różnica pól wynosi:

      $$
      81 - 72 = 9\ \text{cm}^2
      $$
```

## Podsumowanie i samoocena

- **8–9 poprawnych odpowiedzi:** świetne opanowanie pól wielokątów, jednostek i zadań odwrotnych!
- **6–7 poprawnych odpowiedzi:** solidna podstawa – zwróć uwagę na błędy z quizu (najczęściej chodzi o dwójkę w mianowniku albo przelicznik jednostek).
- **Mniej niż 6 poprawnych odpowiedzi:** wróć na kilkanaście minut do wybranej lekcji z rozdziału 6 i ponownie przećwicz przykłady z kartką i ołówkiem.
- Zapamiętaj na stałe: wszystkie wzory wyrastają z prostokąta, jednostki pola skaczą po $100$, a zadania odwrotne rozwiązujesz, wstawiając dane do tego samego wzoru.
