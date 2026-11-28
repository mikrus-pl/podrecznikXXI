---
title: 'Sprytne mnożenie: rozdzielność'
requirements: ["kl4-6.1.12"]
minutes: 45
status: szkic
goals:
  - pokażesz rozdzielność mnożenia za pomocą podzielonego prostokąta,
  - pomnożysz liczbę dwucyfrową przez jednocyfrową w pamięci dzięki rozbiciu na sumę lub różnicę,
  - połączysz dwa iloczyny ze wspólnym czynnikiem, żeby szybciej policzyć sumę lub różnicę.
keywords: [rozdzielność mnożenia, prostokąt, rozkład liczby, nawiasy, wspólny czynnik]
---

## Ogródek w dwóch kolorach

Emilka projektuje prostokątną grządkę z kwiatami. Grządka ma **6 rzędów**, a w każdym rzędzie mieści się **14 sadzonek**. Ile sadzonek musi kupić?

Liczenie $6 \cdot 14$ w głowie bywa męczące, więc Franek narysował pionową linię, która podzieliła długość 14 na **10 tulipanów** i **4 żonkile**.

```scene
model: matematyka/prostokat-mnozenia
title: Grządka z linią cięcia
caption: Przeciągnij przerywaną linię (albo przesuń suwak) – prostokąt rozpada się na dwa łatwe prostokąty, a rachunek pod spodem liczy się sam.
height: 440
params: { tryb: ciecie }
controls:
  - { id: rzedy, label: Rzędy, type: slider, min: 1, max: 10, value: 6 }
  - { id: kolumny, label: Sadzonek w rzędzie, type: slider, min: 2, max: 20, value: 14 }
  - { id: ciecie, label: Linia cięcia, type: slider, min: 0, max: 19, value: 10 }
  - { id: odejmij, label: Odetnij prawą część, type: toggle }
steps:
  - title: Cała grządka
    text: 'Grządka ma **6 rzędów po 14** sadzonek. Ile to razem? Liczenie $6 \cdot 14$ od razu jest trudne.'
    state: { rzedy: 6, kolumny: 14, ciecie: 0, odejmij: false }
  - title: Rozcinamy 14 na 10 i 4
    text: 'Pionowa linia dzieli każdy rząd na **10 tulipanów** i **4 żonkile**. Z jednego prostokąta są dwa.'
    state: { rzedy: 6, kolumny: 14, ciecie: 10, odejmij: false }
  - title: Lewy prostokąt
    text: 'Tulipany: 6 rzędów po 10, czyli $6 \cdot 10 = 60$.'
    state: { rzedy: 6, kolumny: 14, ciecie: 10, odejmij: false }
    focus: lewa
  - title: Prawy prostokąt
    text: 'Żonkile: też **6 rzędów**, po 4 w każdym, czyli $6 \cdot 4 = 24$. Razem $60 + 24 = 84$.'
    state: { rzedy: 6, kolumny: 14, ciecie: 10, odejmij: false }
    focus: prawa
  - title: Cięcie gdzie indziej
    text: 'Przeciągnij linię w inne miejsce, np. $14 = 7 + 7$: $42 + 42 = 84$. Gdzie nie przetniesz, razem zawsze wychodzi **84**.'
    state: { rzedy: 6, kolumny: 14, ciecie: 7, odejmij: false }
  - title: Odcinamy pasek
    text: 'A $7 \cdot 19$? Rysujemy prostokąt $7 \cdot 20$ i **odcinamy** pasek $7 \cdot 1$: $140 - 7 = 133$.'
    state: { rzedy: 7, kolumny: 20, ciecie: 19, odejmij: true }
    focus: prawa
parts:
  - id: ciecie
    name: Linia cięcia
    text: 'Dzieli każdy rząd na dwie części. Przeciągnij ją albo przesuń suwak **Linia cięcia**.'
  - id: lewa
    name: Lewy prostokąt
    text: 'Tyle samo rzędów co cała grządka, tylko krótsze rzędy.'
  - id: prawa
    name: Prawy prostokąt
    text: 'Też ma **wszystkie** rzędy grządki. Dlatego mnożymy przez liczbę rzędów obie części, a nie tylko jedną.'
  - id: iloczyn
    name: Rachunek
    text: 'Rozdzielność: $a \cdot (b + c) = a \cdot b + a \cdot c$.'
```

| | 10 kolumn (tulipany) | 4 kolumny (żonkile) | Razem w rzędzie |
|---|:---:|:---:|:---:|
| **6 rzędów** | $6 \cdot 10 = 60$ | $6 \cdot 4 = 24$ | $6 \cdot 14 = 84$ |

```steps
title: Dzielimy prostokąt na dwa łatwe prostokąty
steps:
  - icon: 🌷
    text: 'Cały prostokąt ma wymiary $6 \times 14$. Rozcinamy szerokość $14$ na $10 + 4$.'
  - text: 'Po lewej mamy łatwy prostokąt z tulipanami: $6 \cdot 10 = \mathbf{60}$ sadzonek.'
  - icon: 🌼
    text: 'Po prawej mamy mały prostokąt z żonkilami: $6 \cdot 4 = \mathbf{24}$ sadzonki.'
  - text: 'Dodajemy oba prostokąty: $60 + 24 = \mathbf{84}$ sadzonki.'
  - title: Zapis w jednym wierszu
    text: '$6 \cdot 14 = 6 \cdot (10 + 4) = 6 \cdot 10 + 6 \cdot 4 = 60 + 24 = 84$.'
done: Świetny sposób!
```

To właśnie **rozdzielność mnożenia względem dodawania**. Nie zgadujesz – po prostu rozcinasz prostokąt na kawałki, które umiesz pomnożyć w sekundę!

## Odcinać też można!

A jak policzyć w głowie $7 \cdot 19$ albo $6 \cdot 98$? Liczba 19 jest bardzo blisko okrągłej dwudziestki ($19 = 20 - 1$), a 98 leży tuż przy setce ($98 = 100 - 2$).

Wyobraź sobie prostokąt o wymiarach $7 \times 20$, z którego na końcu odcinasz cienki pasek $7 \times 1$:

$$
7 \cdot 19 = 7 \cdot (20 - 1) = 7 \cdot 20 - 7 \cdot 1 = 140 - 7 = 133
$$

A dla $6 \cdot 98$:

$$
6 \cdot 98 = 6 \cdot (100 - 2) = 6 \cdot 100 - 6 \cdot 2 = 600 - 12 = 588
$$

```callout
kind: definicja
title: Rozdzielność mnożenia
text: 'Aby pomnożyć liczbę przez sumę albo różnicę, pomnóż ją przez **każdy składnik** osobno, a wyniki dodaj albo odejmij: $a \cdot (b + c) = a \cdot b + a \cdot c$ oraz $a \cdot (b - c) = a \cdot b - a \cdot c$.'
```

```callout
kind: uwaga
title: Najczęstszy błąd z nawiasem!
text: 'Pamiętaj, żeby pomnożyć **obie** liczby w nawiasie. Zapis $6 \cdot (10 + 4)$ to $6 \cdot 10 + 6 \cdot 4 = 84$, a **NIE** $6 \cdot 10 + 4 = 64$! Żonkile stoją w 6 rzędach, nie w jednym.'
```

## W drugą stronę: sklejamy dwa prostokąty

Dawid musi policzyć sumę:

$$
8 \cdot 17 + 8 \cdot 3
$$

Mógłby liczyć oba mnożenia osobno, ale zauważa coś sprytnego! Oba prostokąty mają **tę samą wysokość 8** – jeden ma szerokość 17, drugi szerokość 3. Dosuwamy je do siebie i sklejamy w **jeden** prostokąt!

```scene
model: matematyka/prostokat-mnozenia
title: Sklejamy prostokąty
caption: Przełącznik rozsuwa i dosuwa dwa prostokąty o tej samej wysokości.
height: 440
params: { tryb: ciecie, zapis: sklej, rzedy: 8, kolumny: 20, ciecie: 17 }
controls:
  - { id: rozsun, label: Rozsuń części, type: toggle, value: true }
steps:
  - title: Dwa prostokąty
    text: 'Prostokąt $8 \cdot 17$ i prostokąt $8 \cdot 3$. Oba mają po **8 rzędów**.'
    state: { rzedy: 8, kolumny: 20, ciecie: 17, rozsun: true, odejmij: false }
  - title: Dosuwamy
    text: 'Dosuwamy je do siebie. Rzędy się zgadzają, więc powstaje jeden prostokąt: $8 \cdot (17 + 3) = 8 \cdot 20 = 160$.'
    state: { rzedy: 8, kolumny: 20, ciecie: 17, rozsun: false, odejmij: false }
  - title: Z odejmowaniem
    text: 'Od prostokąta $15 \cdot 27$ odcinamy pasek $15 \cdot 7$. Zostaje $15 \cdot (27 - 7) = 15 \cdot 20 = 300$.'
    state: { rzedy: 15, kolumny: 27, ciecie: 20, rozsun: false, odejmij: true }
    focus: prawa
parts:
  - id: lewa
    name: Pierwszy prostokąt
    text: 'Pierwszy iloczyn ze wspólnym czynnikiem – liczbą rzędów.'
  - id: prawa
    name: Drugi prostokąt
    text: 'Drugi iloczyn. Ma tyle samo rzędów, więc da się go dokleić (albo odciąć).'
  - id: iloczyn
    name: Rachunek
    text: 'Wspólny czynnik wyciągamy przed nawias: $a \cdot b + a \cdot c = a \cdot (b + c)$.'
```

```steps
title: Sklejanie prostokątów ze wspólnym czynnikiem
steps:
  - icon: 🧩
    text: 'W wyrażeniu $8 \cdot 17 + 8 \cdot 3$ powtarza się czynnik **8**.'
  - text: 'Oba prostokąty mają po 8 rzędów. Po sklejeniu razem mają $17 + 3 = 20$ kolumn.'
  - text: 'Zapisujemy to z nawiasem: $8 \cdot 17 + 8 \cdot 3 = 8 \cdot (17 + 3) = 8 \cdot 20 = \mathbf{160}$.'
  - title: Działa też z odejmowaniem!
    text: '$15 \cdot 27 - 15 \cdot 7 = 15 \cdot (27 - 7) = 15 \cdot 20 = \mathbf{300}$. O ile szybciej!'
done: Super!
```

Ta zasada jest tajnym silnikiem **mnożenia pisemnego**, które poznasz już w następnej lekcji – tam również mnożymy osobno jedności, dziesiątki i setki, a na końcu dodajemy kawałki!

## Twoja kolej

```match
title: Połącz równe wyrażenia
pairs:
  - { left: '$7 \cdot 23$', right: '$7 \cdot 20 + 7 \cdot 3$' }
  - { left: '$8 \cdot 49$', right: '$8 \cdot 50 - 8 \cdot 1$' }
  - { left: '$9 \cdot 14 + 9 \cdot 6$', right: '$9 \cdot 20$' }
  - { left: '$12 \cdot 35 - 12 \cdot 5$', right: '$12 \cdot 30$' }
```

```reveal
title: Zadanie 1 – mnożenie w pamięci z rozbiciem
prompt: 'Oblicz sprytnie, rozbijając jeden z czynników na sumę albo różnicę: a) $8 \cdot 16$, b) $5 \cdot 43$, c) $9 \cdot 39$, d) $4 \cdot 199$.'
hint: 'W a) i b) rozbij na dziesiątki i jedności. W c) zapisz $39 = 40 - 1$, a w d) $199 = 200 - 1$.'
answer: 'a) $8 \cdot (10 + 6) = 80 + 48 = \mathbf{128}$. b) $5 \cdot (40 + 3) = 200 + 15 = \mathbf{215}$. c) $9 \cdot (40 - 1) = 360 - 9 = \mathbf{351}$. d) $4 \cdot (200 - 1) = 800 - 4 = \mathbf{796}$.'
```

```reveal
title: Zadanie 2 – sklej prostokąty
prompt: 'Oblicz w pamięci, łącząc wyrażenia ze wspólnym czynnikiem: a) $13 \cdot 27 + 13 \cdot 73$, b) $24 \cdot 68 - 24 \cdot 58$, c) $7 \cdot 15 + 7 \cdot 25 + 7 \cdot 10$.'
hint: 'Wypisz powtarzający się czynnik przed nawias, a pozostałe liczby dodaj lub odejmij w nawiasie.'
answer: 'a) $13 \cdot (27 + 73) = 13 \cdot 100 = \mathbf{1300}$. b) $24 \cdot (68 - 58) = 24 \cdot 10 = \mathbf{240}$. c) $7 \cdot (15 + 25 + 10) = 7 \cdot 50 = \mathbf{350}$.'
```

## Sprawdź się

```quiz
title: Rozdzielność mnożenia
questions:
  - question: 'Który zapis poprawnie rozpisuje iloczyn $5 \cdot 28$?'
    options:
      - text: '$5 \cdot 20 + 5 \cdot 8$'
        correct: true
      - text: '$5 \cdot 20 + 8$'
        feedback: 'Zapomniano pomnożyć 8 przez 5!'
      - text: '$5 \cdot 2 + 5 \cdot 8$'
        feedback: 'Dwójka w liczbie 28 oznacza 20, a nie 2.'
      - text: '$5 \cdot 30 + 5 \cdot 2$'
        feedback: '30 + 2 to 32, a nie 28 – przy 30 trzeba odjąć: $5 \cdot 30 - 5 \cdot 2$.'
  - question: 'Jak najwygodniej policzyć $6 \cdot 99$?'
    options:
      - text: '$6 \cdot 100 - 6 \cdot 1 = 594$'
        correct: true
      - text: '$6 \cdot 100 - 1 = 599$'
        feedback: 'Odejmujesz sześć jedynek ($6 \cdot 1$), a nie jedną.'
      - text: '$6 \cdot 100 + 6 \cdot 1 = 606$'
        feedback: '99 jest mniejsze od 100, więc trzeba odjąć, nie dodać.'
      - text: '$6 \cdot 90 + 9 = 549$'
        feedback: 'Dziewiątkę też trzeba pomnożyć przez 6: $540 + 54 = 594$.'
  - question: 'Ile wynosi $14 \cdot 36 + 14 \cdot 64$?'
    options:
      - text: '1400'
        correct: true
      - text: '140'
        feedback: 'Sprawdź sumę w nawiasie: $36 + 64 = 100$, nie $10$.'
      - text: '2800'
        feedback: 'Wspólny czynnik 14 bierzemy raz, nie dwa razy!'
      - text: '1000'
    explanation: '$14 \cdot (36 + 64) = 14 \cdot 100 = 1400$.'
  - question: 'Które wyrażenia są równe $4 \cdot 18$?'
    multiple: true
    options:
      - text: '$4 \cdot 10 + 4 \cdot 8$'
        correct: true
      - text: '$4 \cdot 20 - 4 \cdot 2$'
        correct: true
      - text: '$4 \cdot 9 + 4 \cdot 9$'
        correct: true
      - text: '$4 \cdot 10 + 8$'
        feedback: 'Ósemkę też trzeba pomnożyć przez 4.'
  - question: 'Emilka kupiła 7 zeszytów po 6 zł i 7 długopisów po 4 zł. Ile zapłaciła razem?'
    options:
      - text: '70 zł'
        correct: true
      - text: '46 zł'
        feedback: 'Długopisów też było 7, a nie 1.'
      - text: '60 zł'
      - text: '74 zł'
    explanation: 'Każdy komplet (zeszyt + długopis) kosztuje $6 + 4 = 10$ zł. Siedem kompletów to $7 \cdot 10 = 70$ zł.'
```

## Podsumowanie

- **Rozdzielność mnożenia** pozwala rozciąć trudny prostokąt na dwa łatwe: $a \cdot (b + c) = a \cdot b + a \cdot c$ oraz $a \cdot (b - c) = a \cdot b - a \cdot c$.
- Zawsze mnożymy przez liczbę stojącą przed nawiasem **każdy** składnik w środku.
- Gdy liczbę blisko pełnej dziesiątki lub setki (np. 19, 49, 98) zapiszemy jako różnicę, mnożenie w pamięci staje się błyskawiczne.
- Rozdzielność działa też w drugą stronę – dwa iloczyny ze **wspólnym czynnikiem** można skleić: $13 \cdot 27 + 13 \cdot 73 = 13 \cdot (27 + 73) = 1300$.
