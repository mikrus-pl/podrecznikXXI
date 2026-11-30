---
title: "Układ współrzędnych: cztery ćwiartki i odległości"
requirements: ["kl4-6.4.16", "kl4-6.4.17"]
minutes: 45
status: szkic
goals:
  - 'odczytasz i zaznaczysz dowolny punkt o współrzędnych całkowitych we wszystkich czterech ćwiartkach układu współrzędnych,'
  - 'rozpoznasz ćwiartkę po znakach współrzędnych oraz wskażesz punkty leżące na osiach X i Y,'
  - 'obliczysz długość odcinka poziomego i pionowego w układzie współrzędnych – także wtedy, gdy odcinek przecina zero.'
keywords: [układ współrzędnych, oś X, oś Y, początek układu, ćwiartki, współrzędne punktu, długość odcinka]
---

## Gra w statki, mapa gry i GPS

Na pojedynczej osi liczbowej potrafimy podać adres każdego punktu za pomocą jednej liczby (np. $-3$ albo $+5$), bo poruszamy się tylko w lewo lub w prawo. Ale co zrobić, gdy chcesz przekazać komuś dokładne miejsce skarbu na całej kartce albo pozycję bohatera na mapie gry komputerowej?

Wystarczy skrzyżować **dwie prostopadłe osie liczbowe** w ich wspólnym punkcie zero! Właśnie taki wynalazek nazywamy **prostokątnym układem współrzędnych** – dzięki niemu każdy punkt na płaszczyźnie dostaje swój jedyny, niepowtarzalny dwuliczbowy adres $(x, y)$.

## Budowa układu współrzędnych i zasada windy

```scene
model: matematyka/uklad-wspolrzednych
title: Najpierw klatka, potem winda
caption: Przeciągnij punkt albo przesuń suwaki. Droga z początku układu rysuje się zawsze w tej samej kolejności – najpierw poziomo (x), potem pionowo (y).
height: 460
controls:
  - { id: x, label: 'x (poziomo)', type: slider, min: -7, max: 7, step: 1, value: 4 }
  - { id: y, label: 'y (pionowo)', type: slider, min: -5, max: 6, step: 1, value: 2 }
  - id: tryb
    label: Pokaż
    type: choice
    value: adres
    options: [{ value: adres, label: adres punktu }, { value: zamiana, label: '(x, y) i (y, x)' }]
steps:
  - title: Początek układu
    text: 'Dwie osie liczbowe krzyżują się w punkcie $O = (0, 0)$. Oś $X$ biegnie poziomo, oś $Y$ – pionowo.'
    focus: poczatek
    state: { x: 0, y: 0, tryb: adres }
  - title: Klatka schodowa
    text: 'Punkt $(4, 2)$: najpierw $4$ kroki w prawo wzdłuż osi $X$…'
    focus: korytarz
    state: { x: 4, y: 2, tryb: adres }
  - title: Winda w górę
    text: '…a potem $2$ piętra w górę windą. Pierwsza liczba to $x$, druga to $y$.'
    focus: winda
    state: { x: 4, y: 2, tryb: adres }
  - title: W lewo i do garażu
    text: 'Punkt $(-2, -4)$: minus przy $x$ to kroki w lewo, minus przy $y$ – jazda windą w dół, do podziemnego garażu.'
    state: { x: -2, y: -4, tryb: adres }
  - title: Kolejność ma znaczenie
    text: 'Te same liczby w innej kolejności: $A = (3, -2)$ i $B = (-2, 3)$ to dwa zupełnie różne miejsca.'
    focus: zamieniony
    state: { x: 3, y: -2, tryb: zamiana }
parts:
  - id: os-x
    name: Oś X
    text: Oś pozioma – dodatnie liczby w prawo, ujemne w lewo.
  - id: os-y
    name: Oś Y
    text: Oś pionowa – dodatnie liczby w górę, ujemne w dół.
  - id: poczatek
    name: Początek układu O
    text: Punkt (0, 0) – tu zaczyna się każda droga.
  - id: korytarz
    name: Droga poziomo
    text: Pierwsza współrzędna x – ile kroków w prawo albo w lewo.
  - id: winda
    name: Droga pionowo
    text: Druga współrzędna y – ile pięter w górę albo w dół.
  - id: punkt
    name: Punkt
    text: Przeciągnij go – suwaki przesuną się razem z nim.
```

Układ współrzędnych tworzą:
- **oś pozioma** – nazywana **osią $X$** (lub osią odciętych); dodatnie liczby rosną w **prawo**, ujemne w **lewo**,
- **oś pionowa** – nazywana **osią $Y$** (lub osią rzędnych); dodatnie liczby rosną w **górę**, ujemne w **dół**,
- **początek układu współrzędnych** – punkt przecięcia obu osi $O = (0, 0)$.

```callout
kind: zapamietaj
title: 'Złota zasada kolejności (x, y) – najpierw klatka, potem winda!'
text: |-
  Współrzędne punktu zapisujemy w nawiasie jako uporządkowaną parę **$(x, y)$**:
  1. **Pierwsza liczba ($x$)** mówi, ile kroków idziesz po poziomie (w prawo dla $+$, w lewo dla $-$) – jak dojście do właściwej klatki schodowej.
  2. **Druga liczba ($y$)** mówi, ile pięter jedziesz w pionie (w górę dla $+$, w dół dla $-$) – jak jazda windą na piętro lub do podziemnego garażu!

  **Kolejność jest kluczowa!** Punkt $A = (3, -2)$ leży całkiem gdzie indziej niż punkt $B = (-2, 3)$! (Podpowiedź: także w alfabecie litera **$x$** stoi przed literą **$y$**).
```

## Cztery ćwiartki i punkty leżące na osiach

```scene
model: matematyka/uklad-wspolrzednych
title: Cztery ćwiartki
caption: Przeciągnij punkt. Podświetla się ćwiartka, w której leży – albo oś, gdy jedna ze współrzędnych jest zerem.
height: 460
params: { tryb: cwiartki }
controls:
  - { id: x, label: x, type: slider, min: -7, max: 7, step: 1, value: 4 }
  - { id: y, label: y, type: slider, min: -5, max: 6, step: 1, value: 2 }
steps:
  - title: I ćwiartka
    text: 'Punkt $(4, 2)$ – oba znaki plus, prawa górna ćwiartka.'
    focus: cwiartka
    state: { x: 4, y: 2 }
  - title: II ćwiartka
    text: 'Punkt $(-3, 5)$: $x$ ujemne, $y$ dodatnie – lewa górna. Numerujemy przeciwnie do ruchu wskazówek zegara.'
    state: { x: -3, y: 5 }
  - title: III ćwiartka
    text: 'Punkt $(-2, -4)$: oba znaki minus – lewa dolna.'
    state: { x: -2, y: -4 }
  - title: IV ćwiartka
    text: 'Punkt $(5, -1)$: $x$ dodatnie, $y$ ujemne – prawa dolna.'
    state: { x: 5, y: -1 }
  - title: Na osi X
    text: 'Punkt $(4, 0)$ nie pojechał windą – leży na osi $X$ i nie należy do żadnej ćwiartki.'
    state: { x: 4, y: 0 }
  - title: Na osi Y
    text: 'Punkt $(0, -3)$ nie odszedł na boki – leży na osi $Y$, też poza ćwiartkami.'
    state: { x: 0, y: -3 }
parts:
  - id: cwiartka
    name: Ćwiartka
    text: Część płaszczyzny między osiami. Jej numer i znaki współrzędnych pojawiają się pod rysunkiem.
  - id: os-x
    name: Oś X
    text: Punkty z y = 0 – granica między ćwiartkami górnymi a dolnymi.
  - id: os-y
    name: Oś Y
    text: Punkty z x = 0 – granica między ćwiartkami lewymi a prawymi.
  - id: punkt
    name: Punkt
    text: Przeciągaj go po kratkach.
```

Dwie prostopadłe osie dzielą całą płaszczyznę na **cztery ćwiartki**. Numerujemy je rzymskimi cyframi **I, II, III, IV**, zaczynając od prawej górnej ćwiartki i kręcąc się **przeciwnie do ruchu wskazówek zegara**!

| Ćwiartka | Położenie | Znaki $(x, y)$ | Przykładowy punkt |
| :---: | :--- | :---: | :---: |
| **I** | prawa górna | $(+, +)$ | $(4, 2)$ |
| **II** | lewa górna | $(-, +)$ | $(-3, 5)$ |
| **III** | lewa dolna | $(-, -)$ | $(-2, -4)$ |
| **IV** | prawa dolna | $(+, -)$ | $(5, -1)$ |

```callout
kind: uwaga
title: 'Uwaga na pułapkę: punkty na osiach NIE należą do żadnej ćwiartki!'
text: |-
  Co zrobić z punktami, które mają jedno lub dwa zera w swoich współrzędnych?
  - Punkt $(4, 0)$ przesunął się o $4$ w prawo, ale wcale nie pojechał windą ($y = 0$) – leży dokładnie na **osi $X$**!
  - Punkt $(0, -3)$ nie odszedł od środka na boki ($x = 0$), tylko zjechał windą $3$ piętra w dół – leży dokładnie na **osi $Y$**!
  - Punkt $(0, 0)$ leży jednocześnie na obu osiach (początek układu).

  Zapamiętaj: **żaden punkt leżący na osi $X$ ani na osi $Y$ nie należy do żadnej z czterech ćwiartek!**
```

## Długość odcinków poziomych i pionowych (również przez zero!)

```scene
model: matematyka/uklad-wspolrzednych
title: Długość odcinka – przez zero i bez zera
caption: Przeciągaj końce odcinka – drugi koniec porusza się tylko po swojej prostej. Licznik kratek liczy długość.
height: 460
params: { tryb: odleglosc, ymin: -5, ymax: 6 }
controls:
  - id: kierunek
    label: Odcinek
    type: choice
    value: poziomo
    options: [{ value: poziomo, label: poziomy }, { value: pionowo, label: pionowy }]
steps:
  - title: Odcinek poziomy przez zero
    text: 'Punkty $A = (-4, 3)$ i $B = (5, 3)$ mają to samo $y$. Od $-4$ do $0$ są $4$ kratki, od $0$ do $5$ – jeszcze $5$. Razem $9$.'
    focus: odcinek
    state: { kierunek: poziomo, ax: -4, ay: 3, bx: 5, nazwy: AB }
  - title: Odcinek pionowy
    text: 'Punkty $C = (2, 6)$ i $D = (2, -3)$ mają to samo $x$ – jeden szyb windy. Od $-3$ do $6$: $3 + 6 = 9$ pięter.'
    state: { kierunek: pionowo, ax: 2, ay: 6, by: -3, nazwy: CD }
  - title: Oba końce po jednej stronie zera
    text: 'Punkty $E = (-7, 2)$ i $F = (-2, 2)$ leżą po lewej stronie osi $Y$. Od $-7$ do $-2$ jest $5$ kroków: $(-2) - (-7) = 5$.'
    state: { kierunek: poziomo, ax: -7, ay: 2, bx: -2, nazwy: EF }
  - title: Twoja kolej
    text: Przeciągaj końce odcinka. Zanim spojrzysz na licznik, policz długość sposobem „większa minus mniejsza”.
    state: { kierunek: pionowo, ax: -5, ay: -4, by: 1, nazwy: PQ }
parts:
  - id: odcinek
    name: Odcinek
    text: Jego długość to liczba kratek między końcami.
  - id: punkt
    name: Pierwszy koniec
    text: Przeciągaj go po kratkach.
  - id: drugi
    name: Drugi koniec
    text: Porusza się tylko poziomo albo tylko pionowo – po prostej przez pierwszy koniec.
  - id: os-x
    name: Oś X
    text: Pozioma oś liczbowa.
  - id: os-y
    name: Oś Y
    text: Pionowa oś liczbowa.
```

Kiedy dwa punkty leżą dokładnie na tej samej linii poziomej lub pionowej, długość odcinka między nimi można policzyć błyskawicznie – nawet bez rysowania siatki!

### 1. Odcinek poziomy (ta sama druga współrzędna y)

Rozważmy punkty $A = (-4, 3)$ i $B = (5, 3)$. Oba leżą na wysokości $y = 3$ (na trzecim piętrze), więc odcinek $AB$ jest **poziomy**. Jak daleko jest od $-4$ do $+5$?
- Wyobraź sobie drogę przez zero: od $-4$ do $0$ idziemy **$4$ jednostki**, a od $0$ do $5$ jeszcze **$5$ jednostek**, czyli razem $4 + 5 = \mathbf{9}$ **jednostek**!
- Zawsze działa też jeden wspólny wzór: **większa współrzędna minus mniejsza współrzędna**.

### 2. Odcinek pionowy (ta sama pierwsza współrzędna x)

Rozważmy punkty $C = (2, 6)$ i $D = (2, -3)$. Oba mają $x = 2$ (ten sam pionowy szyb windy!), więc odcinek $CD$ jest **pionowy**. Od $-3$ do $0$ są $3$ piętra, a od $0$ do $6$ jest $6$ pięter – razem $3 + 6 = \mathbf{9}$ **jednostek**.

### 3. Gdy oba końce leżą po tej samej stronie zera!

A jaka jest odległość między $E = (-7, 2)$ i $F = (-2, 2)$? Tu nie przechodzimy przez zero – oba punkty leżą po lewej stronie osi $Y$! Od $-7$ do $-2$ idziemy dokładnie **$5$ kroków** w prawo.

Zobacz, jak w każdym z tych trzech przypadków działa jeden uniwersalny wzór **większa współrzędna minus mniejsza współrzędna**:

```derivation
title: 'Obliczanie długości odcinków wzorem: większa minus mniejsza'
idea: 'Długość odcinka poziomego albo pionowego to odległość między dwiema liczbami na osi: od większej współrzędnej odejmujemy mniejszą. Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej – dlatego pilnujemy nawiasu i zamieniamy $-(-4)$ na $+4$.'
parts:
  - label: '1. Odcinek poziomy $AB$: $A = (-4, 3)$ i $B = (5, 3)$'
    idea: 'Zmienia się pierwsza współrzędna: od $-4$ do $5$. Większa to $5$, mniejsza to $-4$.'
    steps:
      - eq: '|AB| = 5 - (-4)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Odjąć $-4$ to tak samo jak dodać $4$. Na osi widać to wprost: od $-4$ do zera są $4$ jednostki, od zera do $5$ – jeszcze $5$, i te odległości się dodają.'
      - eq: '|AB| = 5 + 4 = 9'
    final: '|AB| = 9'
  - label: '2. Odcinek pionowy $CD$: $C = (2, 6)$ i $D = (2, -3)$'
    idea: 'Zmienia się druga współrzędna: od $-3$ do $6$. Większa to $6$, mniejsza to $-3$.'
    steps:
      - eq: '|CD| = 6 - (-3)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Odległość od $-3$ do $0$ (czyli $3$) i od $0$ do $6$ (czyli $6$) łączą się w jedną sumę.'
      - eq: '|CD| = 6 + 3 = 9'
    final: '|CD| = 9'
  - label: '3. Odcinek $EF$ po jednej stronie zera: $E = (-7, 2)$ i $F = (-2, 2)$'
    idea: 'Większą liczbą jest $-2$, a mniejszą $-7$ – bo $-2$ leży bliżej zera, czyli bardziej na prawo na osi.'
    steps:
      - eq: '|EF| = (-2) - (-7)'
        op: 'Zamieniamy odjęcie $-7$ na dodanie $7$'
        why: 'W zapisie $-(-7)$ podwójny minus zmienia się w plus.'
      - eq: '|EF| = -2 + 7'
        op: 'Liczymy $7 - 2$'
        why: 'Składniki możemy zamienić miejscami: $-2 + 7 = 7 + (-2)$, a dodać $-2$ to tak samo jak odjąć $2$. Liczba dodatnia $7$ jest większa od $2$, więc wynik jest dodatni.'
      - eq: '|EF| = 7 - 2 = 5'
    final: '|EF| = 5'
result: 'Jeden prosty wzór – **większa współrzędna minus mniejsza** – daje długość każdego odcinka poziomego i pionowego, także gdy oba końce leżą po tej samej stronie zera.'
```

```callout
kind: wskazowka
title: 'Dlaczego długość odcinka nigdy nie jest ujemna?'
text: |-
  Gdy odejmujesz współrzędne, zawsze odejmuj **mniejszą od większej** (pamiętaj, że $-2$ jest większe od $-7$!). Jeśli omyłkowo odjęto w odwrotnej kolejności i wyszło $-5$, oznacza to, że odległość wynosi po prostu **$5$ jednostek** – długość odcinka jest zawsze dodatnia!
```

```scene
model: matematyka/uklad-wspolrzednych
title: Brakujący wierzchołek prostokąta
caption: Trzy wierzchołki są dane. Scena pokazuje, skąd wziąć współrzędne czwartego, a potem liczy boki, obwód i pole.
height: 460
params: { tryb: prostokat, x1: -3, y1: -2, x2: 4, y2: 3, nazwy: ABCD }
controls:
  - { id: czwarty, label: Pokaż wierzchołek D, type: toggle, value: false }
  - { id: pole, label: Pokaż kratki pola, type: toggle, value: false }
steps:
  - title: Trzy wierzchołki
    text: 'Dane są $A = (-3, -2)$, $B = (4, -2)$ i $C = (4, 3)$. Prostokąt rozpina się przez wszystkie cztery ćwiartki.'
    state: { czwarty: false, pole: false }
  - title: Wierzchołek D
    text: '$D$ leży nad $A$ (więc $x = -3$) i na tym samym piętrze co $C$ (więc $y = 3$): $D = (-3, 3)$.'
    focus: prostokat
    state: { czwarty: true, pole: false }
  - title: Boki i obwód
    text: 'Bok poziomy: $4 - (-3) = 7$. Bok pionowy: $3 - (-2) = 5$. Obwód: $2 \cdot (7 + 5) = 24$.'
    state: { czwarty: true, pole: false }
  - title: Pole
    text: 'W środku mieści się $7 \cdot 5 = 35$ kratek – tyle wynosi pole.'
    state: { czwarty: true, pole: true }
parts:
  - id: prostokat
    name: Prostokąt ABCD
    text: Boki są równoległe do osi, więc długości liczymy jak odcinki poziome i pionowe.
  - id: os-x
    name: Oś X
    text: Pozioma oś liczbowa.
  - id: os-y
    name: Oś Y
    text: Pionowa oś liczbowa.
```

```steps
title: 'Jak znaleźć czwarty wierzchołek i obwód prostokąta w układzie współrzędnych?'
steps:
  - icon: '📍'
    title: '1. Przyjrzyj się trzem danym wierzchołkom'
    text: 'Mamy dane trzy wierzchołki prostokąta o bokach równoległych do osi: $A = (-3, -2)$, $B = (4, -2)$ oraz $C = (4, 3)$.'
  - icon: '🧩'
    title: '2. Dobierz brakującą parę współrzędnych dla D'
    text: 'Zauważ, że $A$ i $B$ mają to samo $y = -2$, a $B$ i $C$ mają to samo $x = 4$. Brakujący wierzchołek $D$ musi leżeć nad $A$ (więc ma $x = -3$) i na tym samym piętrze co $C$ (więc ma $y = 3$). Stąd **$D = (-3, 3)$**!'
  - icon: '📏'
    title: '3. Oblicz długość boku poziomego i pionowego'
    text: 'Bok poziomy $AB$ biegnie od $x = -3$ do $x = 4$, więc ma długość $4 - (-3) = \mathbf{7}$ jednostek. Bok pionowy $BC$ biegnie od $y = -2$ do $y = 3$, więc ma długość $3 - (-2) = \mathbf{5}$ jednostek.'
  - icon: '✅'
    title: '4. Oblicz obwód (i pole)'
    text: 'Suma dwóch boków to $7 + 5 = 12$, więc obwód prostokąta wynosi $2 \cdot 12 = \mathbf{24}$ jednostki (a pole $7 \cdot 5 = 35$ jednostek kwadratowych).'
done: 'Prostokąt rozpięty przez wszystkie cztery ćwiartki pokonany!'
```

## Poćwicz w praktyce

```match
title: 'Przyporządkuj każdy punkt do właściwej ćwiartki lub osi'
pairs:
  - { left: '$A = (4, 3)$', right: 'I ćwiartka $(+, +)$' }
  - { left: '$B = (-5, 2)$', right: 'II ćwiartka $(-, +)$' }
  - { left: '$C = (-3, -6)$', right: 'III ćwiartka $(-, -)$' }
  - { left: '$D = (7, -1)$', right: 'IV ćwiartka $(+, -)$' }
  - { left: '$E = (-4, 0)$', right: 'oś $X$ (nie należy do żadnej ćwiartki)' }
  - { left: '$F = (0, 5)$', right: 'oś $Y$ (nie należy do żadnej ćwiartki)' }
```

```reveal
title: 'Zadanie 1 – długości odcinków w różnych miejscach układu'
prompt: 'Oblicz długości odcinków (bez rysowania, ale sprawdź w wyobraźni położenie względem zera): a) $AB$ dla $A = (-6, 4)$, $B = (3, 4)$; b) $CD$ dla $C = (-2, -8)$, $D = (-2, -1)$; c) $EF$ dla $E = (0, 5)$, $F = (0, -7)$.'
hint: 'W każdym punkcie znajdź współrzędną, która się zmienia, i odejmij mniejszą liczbę od większej (np. w a zmienia się $x$: od $-6$ do $3$).'
idea: 'W każdym odcinku szukamy współrzędnej, która się zmienia, i od większej odejmujemy mniejszą. Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej.'
parts:
  - label: 'a) Odcinek poziomy $AB$ ($y = 4$)'
    idea: 'Odcinek przechodzi przez zero: $x$ zmienia się od $-6$ do $3$.'
    steps:
      - eq: '|AB| = 3 - (-6)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Odległość do zera ($6$) i za zerem ($3$) dodajemy do siebie.'
      - eq: '|AB| = 3 + 6 = 9'
    final: '|AB| = 9\text{ jednostek}'
  - label: 'b) Odcinek pionowy $CD$ ($x = -2$)'
    idea: 'Oba końce są poniżej zera; większa współrzędna to $-1$, mniejsza to $-8$.'
    steps:
      - eq: '|CD| = (-1) - (-8)'
        op: 'Zamieniamy podwójny minus na plus'
        why: 'Odjęcie $-8$ to dodanie $8$. Na osi widać, że to się zgadza: od $-8$ do $-1$ idziemy w górę o $7$ pięter.'
      - eq: '|CD| = -1 + 8 = 7'
    final: '|CD| = 7\text{ jednostek}'
  - label: 'c) Odcinek pionowy $EF$ na osi $Y$ ($x = 0$)'
    idea: 'Odcinek przechodzi przez zero: $y$ zmienia się od $-7$ do $5$.'
    steps:
      - eq: '|EF| = 5 - (-7)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: '$7$ pięter poniżej zera i $5$ pięter powyżej zera – razem $5 + 7$.'
      - eq: '|EF| = 5 + 7 = 12'
    final: '|EF| = 12\text{ jednostek}'
```

```reveal
title: 'Zadanie 2 – ukryty kwadrat'
prompt: 'Punkty $P = (-2, -1)$ i $Q = (4, -1)$ są dwoma sąsiednimi wierzchołkami kwadratu $PQRS$ leżącego nad odcinkiem $PQ$ (czyli dwa pozostałe wierzchołki $R$ i $S$ leżą wyżej niż $P$ i $Q$). a) Oblicz długość boku tego kwadratu. b) Podaj współrzędne wierzchołków $R$ i $S$. c) Oblicz obwód kwadratu.'
hint: 'Najpierw oblicz długość poziomego boku $PQ$, a potem dodaj tę długość do drugich współrzędnych ($y = -1$), aby „pojechać windą w górę” do punktów $R$ i $S$.'
idea: 'Kwadrat ma cztery równe boki, a sąsiednie boki są prostopadłe. Bok $PQ$ jest poziomy, więc boki wychodzące z $P$ i $Q$ są pionowe – prowadzą „windą w górę” o tyle, ile ma bok.'
parts:
  - label: 'a) Długość boku $PQ$'
    idea: 'Oba punkty leżą na wysokości $y = -1$, więc odejmujemy współrzędne $x$: większą minus mniejszą.'
    steps:
      - eq: '|PQ| = 4 - (-2)'
        op: 'Zamieniamy odjęcie $-2$ na dodanie $2$'
        why: 'Odcinek przechodzi przez oś $Y$, więc zliczamy $2$ kroki do zera i $4$ kroki za zerem.'
      - eq: '|PQ| = 4 + 2 = 6'
    final: '|PQ| = 6\text{ jednostek}'
  - label: 'b) Wierzchołki $R$ i $S$'
    idea: 'Kwadrat leży **nad** odcinkiem $PQ$, więc z $Q$ i z $P$ jedziemy windą o $6$ pięter w górę: pierwsza współrzędna zostaje, a do drugiej dodajemy $6$.'
    steps:
      - eq: 'y = -1 + 6'
        op: 'Liczymy nowe piętro'
        why: 'Z piętra $-1$ jedziemy $6$ pięter w górę: $1$ piętro do zera i jeszcze $5$ nad zerem.'
      - eq: 'y = 5'
        note: 'Punkt $R$ leży nad $Q$ (ma $x = 4$), a punkt $S$ nad $P$ (ma $x = -2$).'
    final: 'R = (4, 5),\ S = (-2, 5)'
  - label: 'c) Obwód kwadratu'
    idea: 'Kwadrat ma cztery boki równej długości $6$, więc obwód to cztery razy długość boku.'
    steps:
      - eq: '4 \cdot 6 = 24'
    final: '\text{obwód} = 24\text{ jednostki}'
```

```reveal
title: 'Zadanie 3 – odbicia lustrzane w osiach układu'
prompt: 'Wyobraź sobie, że oś $X$ i oś $Y$ to dwa lustra! Punkt $M = (3, 4)$ leży w I ćwiartce. a) Jakie współrzędne ma punkt $M_1$, który jest symetryczny do $M$ względem osi $X$? b) Jakie współrzędne ma punkt $M_2$, symetryczny do $M$ względem osi $Y$? c) Jaka jest odległość między punktami $M$ i $M_1$?'
hint: 'Odbicie względem osi $X$ przenosi punkt na dół (zmienia się znak piętra $y$), a odbicie względem osi $Y$ przenosi punkt na lewo (zmienia się znak $x$).'
idea: 'Odbicie w osi działa jak w lustrze: punkt przechodzi na drugą stronę osi i jest od niej tak samo daleko jak przedtem. Współrzędna „wzdłuż lustra” się nie zmienia, a druga zmienia znak.'
parts:
  - label: 'a) Odbicie względem osi $X$'
    idea: 'Zostajemy w tej samej kolumnie ($x = 3$), ale zjeżdżamy $4$ piętra poniżej zera – do IV ćwiartki.'
    final: 'M_1 = (3, -4)'
  - label: 'b) Odbicie względem osi $Y$'
    idea: 'Zostajemy na tym samym piętrze ($y = 4$), ale przechodzimy $3$ kroki na lewo od zera – do II ćwiartki.'
    final: 'M_2 = (-3, 4)'
  - label: 'c) Odległość między $M = (3, 4)$ a $M_1 = (3, -4)$'
    idea: 'Oba punkty mają $x = 3$, więc odcinek $MM_1$ jest pionowy: od większej drugiej współrzędnej odejmujemy mniejszą.'
    steps:
      - eq: '|MM_1| = 4 - (-4)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Od punktu $M$ do lustra (osi $X$) są $4$ jednostki i tyle samo po drugiej stronie lustra.'
      - eq: '|MM_1| = 4 + 4 = 8'
    final: '|MM_1| = 8\text{ jednostek}'
```

## Sprawdź się

```quiz
title: 'Układ współrzędnych – cztery ćwiartki i odległości'
questions:
  - question: 'W której ćwiartce układu współrzędnych leży punkt $K = (-4, -7)$?'
    options:
      - text: 'W III ćwiartce'
        correct: true
      - text: 'W II ćwiartce'
        feedback: 'W II ćwiartce $x$ jest ujemne, ale $y$ jest dodatnie $(-, +)$. Tu obie współrzędne są ujemne!'
      - text: 'W IV ćwiartce'
        feedback: 'W IV ćwiartce $x$ jest dodatnie, a $y$ ujemne $(+, -)$.'
      - text: 'W I ćwiartce'
        feedback: 'W I ćwiartce obie współrzędne są dodatnie $(+, +)$.'
    explanation: 'Obie współrzędne są ujemne $(-, -)$ – to lewa dolna, czyli III ćwiartka.'
  - question: 'Gdzie leży punkt $P = (0, -6)$?'
    options:
      - text: 'Na osi $Y$ (nie należy do żadnej ćwiartki)'
        correct: true
      - text: 'Na osi $X$'
        feedback: 'Punkty na osi $X$ mają drugą współrzędną równą zero ($y = 0$). Tu pierwsza współrzędna to $0$ ($x = 0$), a punkt zjechał $6$ jednostek w dół po osi $Y$!'
      - text: 'W III ćwiartce'
        feedback: 'Punkty leżące na osiach nie należą do żadnej z czterech ćwiartek.'
      - text: 'W IV ćwiartce'
        feedback: 'Ponieważ $x = 0$, punkt leży dokładnie na granicy (na osi $Y$), a nie wewnątrz IV ćwiartki.'
    explanation: 'Gdy $x = 0$, punkt leży na pionowej osi $Y$ i nie należy do żadnej ćwiartki.'
  - question: 'Jaka jest długość odcinka o końcach $A = (-5, 2)$ i $B = (4, 2)$?'
    options:
      - text: '$9$'
        correct: true
      - text: '$1$'
        feedback: 'Uwaga na minus! Od $-5$ do $0$ jest $5$ jednostek, a od $0$ do $4$ jeszcze $4$: $4 - (-5) = 9$, a nie $5 - 4$!'
      - text: '$-9$'
        feedback: 'Długość odcinka jest zawsze liczbą dodatnią!'
      - text: '$7$'
        feedback: 'Sprawdź dodawanie: $5 + 4 = 9$.'
    explanation: |
      Odcinek jest poziomy ($y = 2$) i przecina zero. Odejmujemy mniejszą współrzędną od większej:

      $$
      4 - (-5) = 4 + 5
      $$

      $$
      4 + 5 = 9
      $$
  - question: 'Jaka jest długość pionowego odcinka o końcach $C = (3, -2)$ i $D = (3, -9)$?'
    options:
      - text: '$7$'
        correct: true
      - text: '$11$'
        feedback: 'Oba punkty leżą PONIŻEJ zera! Odcinek nie przechodzi przez zero – od $-9$ do $-2$ idziemy $7$ kroków, nie $11$!'
      - text: '$-7$'
        feedback: 'Długość odcinka nie może być ujemna.'
      - text: '$5$'
        feedback: 'Pamiętaj, że odjęcie $-9$ to dodanie $+9$: oblicz $-2 + 9$.'
    explanation: |
      Oba punkty mają $x = 3$ i leżą poniżej osi $X$. Większa współrzędna minus mniejsza:

      $$
      (-2) - (-9) = -2 + 9
      $$

      $$
      -2 + 9 = 7
      $$
  - question: 'Punkty $A = (-2, 1)$, $B = (3, 1)$ i $C = (3, -4)$ są trzema wierzchołkami prostokąta $ABCD$. Jakie współrzędne ma wierzchołek $D$?'
    options:
      - text: '$(-2, -4)$'
        correct: true
      - text: '$(-4, -2)$'
        feedback: 'Pamiętaj o kolejności $(x, y)$! Punkt $D$ leży pod punktem $A$ (więc $x = -2$) i na poziomie punktu $C$ (więc $y = -4$).'
      - text: '$(3, -2)$'
        feedback: 'Wtedy trzy wierzchołki ($B, C, D$) leżałyby na jednej pionowej linii $x = 3$!'
      - text: '$(2, -4)$'
        feedback: 'Sprawdź znak pierwszej współrzędnej punktu $A$: to $-2$, nie $+2$.'
    explanation: 'Punkt $D$ musi mieć taką pierwszą współrzędną jak $A$ ($x = -2$) i taką drugą jak $C$ ($y = -4$), więc $D = (-2, -4)$.'
```

## Podsumowanie

- Położenie punktu podajemy jako parę **$(x, y)$**: najpierw poziomo wzdłuż **osi $X$**, potem pionowo wzdłuż **osi $Y$**.
- Ćwiartki numerujemy **I, II, III, IV** przeciwnie do ruchu wskazówek zegara, a ich znaki to kolejno **$(+, +)$**, **$(-, +)$**, **$(-, -)$** i **$(+, -)$**.
- Punkty z zerem we współrzędnych leżą na osiach: $(a, 0)$ na osi $X$, $(0, b)$ na osi $Y$, $(0, 0)$ w początku układu – i **nie należą do żadnej ćwiartki**.
- Długość odcinka poziomego (równe $y$) lub pionowego (równe $x$) obliczamy zawsze jako **większa współrzędna minus mniejsza** – pamiętając, że gdy odcinek przechodzi przez zero, odległości po obu stronach zera się dodają!
