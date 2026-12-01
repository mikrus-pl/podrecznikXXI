---
title: Długości krawędzi graniastosłupa – ile drutu na szkielet?
requirements: ["kl4-6.X.5"]
minutes: 45
status: szkic
goals:
  - wskażesz, które krawędzie graniastosłupa prostego mają jednakową długość,
  - obliczysz sumę długości wszystkich krawędzi graniastosłupa – także prostopadłościanu i sześcianu,
  - wyznaczysz długość krawędzi, gdy znasz sumę długości krawędzi i zależności między nimi.
keywords: [graniastosłup prosty, krawędź podstawy, krawędź boczna, wysokość graniastosłupa, suma długości krawędzi, szkielet bryły]
---

## Szkielet z drutu

Na zajęciach technicznych Hania i Staś robią z drutu szkielety brył. Szkielet to same krawędzie, bez ścian – jak rama akwarium bez szyb.

Hania ma zrobić szkielet pudełka o wymiarach $8\ \text{cm}$, $5\ \text{cm}$ i $3\ \text{cm}$. Ile drutu potrzebuje?

Staś dostał $54\ \text{cm}$ drutu i ma z niego zrobić szkielet graniastosłupa trójkątnego. Jego podstawą jest trójkąt o bokach $3\ \text{cm}$, $4\ \text{cm}$ i $5\ \text{cm}$. Jak wysoki będzie ten graniastosłup?

Żeby odpowiedzieć na oba pytania, trzeba wiedzieć, które krawędzie są tej samej długości.

## Które krawędzie są równe?

W poprzedniej lekcji krawędzie graniastosłupa liczyliśmy kompletami: $n$ w dolnej podstawie, $n$ w górnej i $n$ krawędzi bocznych. Teraz zobacz, jakie mają długości.

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Trzy komplety krawędzi
caption: Krawędzie podstaw są jasne, krawędzie boczne – limonkowe. Bryłę możesz obracać palcem albo myszą.
height: 440
params: { rodzaj: graniastoslup, licz: krawedzie }
controls:
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 6, step: 1, value: 3 }
steps:
  - title: Dolna podstawa
    text: 'Graniastosłup trójkątny stoi na trójkącie. Trzy krawędzie dolnej podstawy to boki tego trójkąta.'
    state: { n: 3, licz: krawedzie }
    focus: podstawy
  - title: Górna podstawa
    text: 'Górna podstawa to **taki sam** trójkąt. Jej krawędzie mają te same długości co krawędzie dolnej podstawy.'
    state: { n: 3, licz: krawedzie }
  - title: Krawędzie boczne
    text: 'Limonkowe krawędzie boczne łączą podstawy. W graniastosłupie prostym stoją pionowo i wszystkie są **równe** – każda ma długość równą wysokości bryły.'
    state: { n: 3, licz: krawedzie }
    focus: krawedzie
  - title: Inna podstawa
    text: 'Przy sześciokącie w podstawie jest $6 + 6 + 6 = 18$ krawędzi. Zasada się nie zmienia: dwie jednakowe podstawy i $6$ równych krawędzi bocznych.'
    state: { n: 6, licz: krawedzie }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Dwa jednakowe wielokąty. Krawędzie górnej podstawy mają te same długości co krawędzie dolnej.'
  - id: krawedzie
    name: Krawędzie
    text: 'Jasne – krawędzie podstaw ($2 \cdot n$), limonkowe – krawędzie boczne ($n$, wszystkie równe wysokości).'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Prostokąty. Jeden bok prostokąta to krawędź podstawy, drugi – krawędź boczna.'
```

```callout
kind: zapamietaj
title: Krawędzie graniastosłupa prostego
text: |-
  - Obie podstawy są takie same, więc krawędzie górnej podstawy mają te same długości co krawędzie dolnej.
  - Wszystkie krawędzie boczne są równe. Ich długość to **wysokość** graniastosłupa.

  Dlatego suma długości wszystkich krawędzi to:

  $$
  2 \cdot (\text{obwód podstawy}) + n \cdot (\text{krawędź boczna})
  $$

  gdzie $n$ to liczba boków podstawy.
```

Sprawdźmy to na szkielecie Stasia, zanim policzymy jego wysokość. Gdyby graniastosłup miał wysokość $6\ \text{cm}$, drutu poszłoby: $2 \cdot (3 + 4 + 5) + 3 \cdot 6 = 24 + 18 = 42\ \text{cm}$. Staś ma $54\ \text{cm}$, więc jego graniastosłup będzie wyższy.

## Prostopadłościan i sześcian

Prostopadłościan to graniastosłup czworokątny, którego wszystkie ściany są prostokątami. Ma $12$ krawędzi, po $4$ w każdym z trzech kierunków.

```scene
model: matematyka/prostopadloscian-elementy
title: Ile drutu na szkielet pudełka?
caption: 'Suwak „Zdejmij krawędzie” układa 12 krawędzi obok pudełka. Kolor mówi o kierunku: długość – niebieska, szerokość – różowa, wysokość – żółta.'
height: 460
params: { pokaz: krawedzie, grupy: kierunki }
controls:
  - { id: a, label: Długość, type: slider, min: 2, max: 10, step: 1, value: 8, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 2, max: 8, step: 1, value: 5, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 2, max: 8, step: 1, value: 3, unit: cm }
  - { id: rozwin, label: Zdejmij krawędzie, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: czytaj
    label: Licz
    type: choice
    value: kolumny
    options:
      - { value: kolumny, label: czwórkami }
      - { value: rzedy, label: rzędami }
steps:
  - title: Cztery w każdym kierunku
    text: 'Pudełko Hani ma wymiary $8\ \text{cm}$, $5\ \text{cm}$ i $3\ \text{cm}$. W każdym kolorze są $4$ krawędzie.'
    state: { a: 8, b: 5, c: 3, rozwin: 0, czytaj: kolumny }
  - title: Czwórkami
    text: 'Zdejmujemy krawędzie: $4 \cdot 8 + 4 \cdot 5 + 4 \cdot 3 = 32 + 20 + 12 = 64$. Hania potrzebuje $64\ \text{cm}$ drutu.'
    state: { a: 8, b: 5, c: 3, rozwin: 100, czytaj: kolumny }
    focus: tasiemka
  - title: Rzędami
    text: 'W każdym rzędzie leży jedna krawędź każdego koloru: $8 + 5 + 3 = 16$. Rzędów jest $4$: $4 \cdot 16 = 64$.'
    state: { a: 8, b: 5, c: 3, rozwin: 100, czytaj: rzedy }
  - title: Od końca
    text: 'To samo działa w drugą stronę. Jeśli szkielet ma $64\ \text{cm}$, to jeden rząd – długość, szerokość i wysokość razem – ma $64 : 4 = 16\ \text{cm}$.'
    state: { a: 8, b: 5, c: 3, rozwin: 100, czytaj: rzedy }
  - title: Sześcian
    text: 'Gdy wszystkie wymiary są równe, wszystkie $12$ krawędzi mają tę samą długość. Szkielet sześcianu o krawędzi $4\ \text{cm}$ to $12 \cdot 4 = 48\ \text{cm}$.'
    state: { a: 4, b: 4, c: 4, rozwin: 100, czytaj: kolumny }
parts:
  - id: krawedzie
    name: Krawędzie
    text: 'Trzy czwórki jednakowych odcinków. Krawędzie tego samego koloru są równoległe i równe.'
  - id: tasiemka
    name: Zdjęte krawędzie
    text: 'Te same $12$ krawędzi ułożone w $4$ rzędy po $3$. Czwórkami: $4a + 4b + 4c$, rzędami: $4 \cdot (a + b + c)$.'
```

```callout
kind: zapamietaj
title: Suma długości krawędzi
text: |-
  - Prostopadłościan o wymiarach $a$, $b$, $c$: $4 \cdot a + 4 \cdot b + 4 \cdot c = 4 \cdot (a + b + c)$.
  - Sześcian o krawędzi $a$: $12 \cdot a$.
```

## Od sumy krawędzi do jednej krawędzi

Często znamy sumę długości krawędzi, a szukamy długości jednej krawędzi. Wtedy cofamy rachunek: od sumy odejmujemy to, co znamy, a resztę dzielimy na równe kawałki.

```derivation
title: Przykład 1 – szkielet Stasia
task: '2 \cdot (3 + 4 + 5) + 3 \cdot H = 54'
idea: 'Najpierw policz, ile drutu pójdzie na obie podstawy. Reszta drutu to trzy równe krawędzie boczne.'
steps:
  - eq: '2 \cdot 12\ \text{cm} = 24\ \text{cm}'
    op: 'Odejmujemy podstawy od całego drutu'
  - eq: '54\ \text{cm} - 24\ \text{cm} = 30\ \text{cm}'
    op: 'Dzielimy na $3$ krawędzie boczne'
    why: 'Krawędzie boczne są równe, więc każda dostaje tyle samo drutu.'
  - eq: '30\ \text{cm} : 3 = 10\ \text{cm}'
final: 'H = 10\ \text{cm}'
result: 'Graniastosłup Stasia ma wysokość $10\ \text{cm}$. Sprawdzenie: $24 + 3 \cdot 10 = 54$.'
```

Czasem nie znamy żadnej długości, tylko zależność między krawędziami. Wtedy długie krawędzie zamieniamy na kilka krótkich.

```derivation
title: Przykład 2 – krawędź boczna trzy razy dłuższa
task: '\text{podstawa: kwadrat},\ \text{krawędź boczna} = 3 \cdot a,\ \text{suma} = 80\ \text{cm}'
idea: 'Graniastosłup ma $8$ krawędzi podstaw długości $a$ i $4$ krawędzie boczne długości $3a$. Każdą krawędź boczną zamień na trzy krótkie kawałki $a$.'
steps:
  - eq: '8 \cdot a + 4 \cdot 3 \cdot a = 8 \cdot a + 12 \cdot a = 20 \cdot a'
    op: '$20$ jednakowych kawałków ma razem $80\ \text{cm}$'
  - eq: '20 \cdot a = 80\ \text{cm}'
    op: 'Dzielimy przez $20$'
  - eq: 'a = 4\ \text{cm}'
    op: 'Krawędź boczna'
  - eq: '3 \cdot 4\ \text{cm} = 12\ \text{cm}'
final: 'a = 4\ \text{cm},\ H = 12\ \text{cm}'
result: 'Sprawdzenie: $8 \cdot 4 + 4 \cdot 12 = 32 + 48 = 80\ \text{cm}$.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – ile drutu?
prompt: |
  Oblicz sumę długości wszystkich krawędzi:  
  a) sześcianu o krawędzi $7\ \text{cm}$,  
  b) prostopadłościanu o wymiarach $10\ \text{cm}$, $6\ \text{cm}$ i $4\ \text{cm}$,  
  c) graniastosłupa sześciokątnego, którego podstawa ma wszystkie boki po $3\ \text{cm}$, a wysokość wynosi $8\ \text{cm}$.
hint: 'Policz osobno krawędzie podstaw i krawędzie boczne.'
parts:
  - label: 'a)'
    task: '12 \cdot 7\ \text{cm}'
    steps:
      - eq: '12 \cdot 7\ \text{cm} = 84\ \text{cm}'
    final: '\text{suma} = 84\ \text{cm}'
  - label: 'b)'
    task: '4 \cdot (10 + 6 + 4)'
    idea: 'Jeden rząd to długość, szerokość i wysokość razem. Takich rzędów jest $4$.'
    steps:
      - eq: '10 + 6 + 4 = 20'
        op: 'Mnożymy przez $4$'
      - eq: '4 \cdot 20\ \text{cm} = 80\ \text{cm}'
    final: '\text{suma} = 80\ \text{cm}'
  - label: 'c)'
    task: '2 \cdot 6 \cdot 3 + 6 \cdot 8'
    idea: 'Dwie podstawy mają razem $12$ krawędzi po $3\ \text{cm}$. Krawędzi bocznych jest $6$, każda po $8\ \text{cm}$.'
    steps:
      - eq: '12 \cdot 3\ \text{cm} = 36\ \text{cm}'
        op: 'Dodajemy krawędzie boczne'
      - eq: '36\ \text{cm} + 6 \cdot 8\ \text{cm} = 36\ \text{cm} + 48\ \text{cm} = 84\ \text{cm}'
    final: '\text{suma} = 84\ \text{cm}'
```

```reveal
title: Zadanie 2 – szukamy krawędzi
prompt: |
  a) Suma długości krawędzi sześcianu wynosi $60\ \text{cm}$. Jaką długość ma krawędź?  
  b) Prostopadłościan ma długość $9\ \text{cm}$ i szerokość $5\ \text{cm}$, a suma długości jego krawędzi to $72\ \text{cm}$. Jaka jest jego wysokość?  
  c) Podstawą graniastosłupa jest sześciokąt o równych bokach. Krawędź boczna jest $2$ razy dłuższa od krawędzi podstawy, a suma długości wszystkich krawędzi wynosi $72\ \text{cm}$. Oblicz długość krawędzi podstawy i krawędzi bocznej.
hint: 'W b) najpierw podziel $72$ przez $4$. W c) zamień każdą krawędź boczną na dwa krótkie kawałki.'
parts:
  - label: 'a)'
    task: '12 \cdot a = 60\ \text{cm}'
    steps:
      - eq: 'a = 60\ \text{cm} : 12 = 5\ \text{cm}'
    final: 'a = 5\ \text{cm}'
  - label: 'b)'
    task: '4 \cdot (9 + 5 + c) = 72'
    idea: 'Jeden rząd krawędzi – długość, szerokość i wysokość razem – to czwarta część sumy.'
    steps:
      - eq: '72 : 4 = 18'
        op: 'Odejmujemy znane wymiary'
      - eq: 'c = 18 - 9 - 5 = 4'
    final: 'c = 4\ \text{cm}'
  - label: 'c)'
    task: '12 \cdot a + 6 \cdot 2 \cdot a = 72\ \text{cm}'
    idea: 'Krawędzi podstaw jest $12$, a $6$ krawędzi bocznych to razem $12$ krótkich kawałków $a$. Razem $24$ kawałki.'
    steps:
      - eq: '12 \cdot a + 12 \cdot a = 24 \cdot a = 72\ \text{cm}'
        op: 'Dzielimy przez $24$'
      - eq: 'a = 3\ \text{cm}'
        op: 'Krawędź boczna jest dwa razy dłuższa'
      - eq: '2 \cdot 3\ \text{cm} = 6\ \text{cm}'
    final: 'a = 3\ \text{cm},\ H = 6\ \text{cm}'
```

## Sprawdź się

```quiz
title: Krawędzie graniastosłupa
questions:
  - question: 'Graniastosłup prosty ma w podstawie pięciokąt. Co wiesz o jego krawędziach bocznych?'
    options:
      - text: 'Jest ich $5$ i wszystkie mają długość równą wysokości bryły.'
        correct: true
      - text: 'Jest ich $10$, bo są przy obu podstawach.'
        feedback: 'Każda krawędź boczna łączy obie podstawy – liczymy ją raz. Jest ich tyle, ile boków ma podstawa.'
      - text: 'Jest ich $5$, ale każda może mieć inną długość.'
        feedback: 'W graniastosłupie prostym krawędzie boczne stoją pionowo między dwiema podstawami – wszystkie są równe.'
      - text: 'Jest ich $15$.'
        feedback: '$15$ to liczba wszystkich krawędzi: $5 + 5 + 5$.'
  - question: 'Suma długości krawędzi sześcianu to $48\ \text{cm}$. Jaką długość ma jego krawędź?'
    options:
      - text: '$4\ \text{cm}$'
        correct: true
      - text: '$8\ \text{cm}$'
        feedback: 'Sześcian ma $12$ krawędzi, nie $6$.'
      - text: '$12\ \text{cm}$'
        feedback: 'Tak byłoby, gdyby sześcian miał tylko $4$ krawędzie.'
      - text: '$6\ \text{cm}$'
        feedback: 'Tak byłoby przy $8$ krawędziach. Sześcian ma ich $12$.'
    explanation: '$48 : 12 = 4$, więc krawędź ma $4\ \text{cm}$.'
  - question: 'Ile centymetrów drutu potrzeba na szkielet prostopadłościanu o wymiarach $6\ \text{cm}$, $4\ \text{cm}$ i $2\ \text{cm}$?'
    options:
      - text: '$48\ \text{cm}$'
        correct: true
      - text: '$12\ \text{cm}$'
        feedback: 'To suma trzech wymiarów, czyli jeden rząd krawędzi. Rzędów jest $4$.'
      - text: '$24\ \text{cm}$'
        feedback: 'Każdy wymiar występuje $4$ razy, a nie $2$ razy.'
      - text: '$48\ \text{cm}^2$'
        feedback: 'Długość drutu mierzymy w centymetrach, nie w centymetrach kwadratowych.'
    explanation: '$4 \cdot (6 + 4 + 2) = 4 \cdot 12 = 48\ \text{cm}$.'
  - question: 'Podstawą graniastosłupa jest trójkąt równoboczny o boku $5\ \text{cm}$, a wysokość graniastosłupa to $8\ \text{cm}$. Jaka jest suma długości wszystkich krawędzi?'
    options:
      - text: '$54\ \text{cm}$'
        correct: true
      - text: '$39\ \text{cm}$'
        feedback: 'Policzono tylko jedną podstawę. Graniastosłup ma dwie.'
      - text: '$30\ \text{cm}$'
        feedback: 'To tylko krawędzie obu podstaw. Trzeba dodać jeszcze krawędzie boczne.'
      - text: '$78\ \text{cm}$'
        feedback: 'Krawędzi bocznych jest $3$, a nie $6$ – po jednej przy każdym wierzchołku podstawy.'
    explanation: 'Podstawy: $2 \cdot 3 \cdot 5 = 30\ \text{cm}$. Krawędzie boczne: $3 \cdot 8 = 24\ \text{cm}$. Razem $54\ \text{cm}$.'
  - question: 'Suma długości krawędzi prostopadłościanu wynosi $100\ \text{cm}$. Długość to $10\ \text{cm}$, a szerokość $8\ \text{cm}$. Jaka jest wysokość?'
    options:
      - text: '$7\ \text{cm}$'
        correct: true
      - text: '$82\ \text{cm}$'
        feedback: 'Od $100$ odjęto tylko po jednej krawędzi długości i szerokości. Każdy wymiar występuje $4$ razy.'
      - text: '$25\ \text{cm}$'
        feedback: '$25\ \text{cm}$ to suma trzech wymiarów. Trzeba jeszcze odjąć długość i szerokość.'
      - text: '$16\ \text{cm}$'
        feedback: 'Sprawdź: $4 \cdot (10 + 8 + 16) = 136$, a nie $100$.'
    explanation: 'Jeden rząd: $100 : 4 = 25\ \text{cm}$. Wysokość: $25 - 10 - 8 = 7\ \text{cm}$.'
```

## Podsumowanie

- W graniastosłupie prostym obie podstawy są takie same, a wszystkie krawędzie boczne są równe wysokości bryły.
- Suma długości krawędzi to dwa obwody podstawy i $n$ krawędzi bocznych.
- Prostopadłościan: $4 \cdot (a + b + c)$, sześcian: $12 \cdot a$.
- Gdy znasz sumę długości krawędzi, cofnij rachunek: odejmij to, co znasz, a resztę podziel na równe krawędzie. Gdy jedna krawędź jest kilka razy dłuższa od drugiej, zamień ją na jednakowe krótkie kawałki.
