---
title: 'Jednostki pola: od mm² do arów, hektarów i km²'
requirements: ["kl4-6.XI.4", "kl4-6.XI.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz na rysunku kwadratu, dlaczego 1 m² = 10 000 cm² i dlaczego między sąsiednimi jednostkami pola skaczemy co 100,
  - poznasz jednostki gruntowe – ar (a) i hektar (ha) – oraz dopasujesz wszystkie jednostki pola do codziennych przykładów,
  - przeliczysz jednostki pola od mm² aż do km² (w tym z prostymi ułamkami dziesiętnymi) i wykorzystasz je w zadaniach z działkami.
keywords: [jednostki pola, ar, hektar, metr kwadratowy, kilometr kwadratowy, zamiana jednostek pola]
---

## Działka dziadków Hani i Stasia

W weekend Hania i Staś pomagają dziadkom w sadzie. Dziadek pokazuje mapę okolicy i mówi: „Nasz sad z ogródkiem ma dokładnie **$12$ arów**, a za lasem rozciąga się pole rzepaku o powierzchni **$3$ hektarów**”.

Z klasy czwartej znasz już $\text{mm}^2$, $\text{cm}^2$, $\text{dm}^2$ oraz $\text{m}^2$. Ale po co ludziom jeszcze **ary** i **hektary**, skoro mamy metry i kilometry kwadratowe? Zaraz zobaczysz, że te dwie jednostki pasują do reszty jak brakujące klocki w idealnej układance!

## Przypomnienie z głębokim sensem: dlaczego 1 m² to 10 000 cm², a nie 100?

W jednostkach **długości** jeden metr to sto centymetrów ($1\text{ m} = 100\text{ cm}$). Dlaczego więc w jednostkach **pola** nie mnożymy przez $100$, tylko przez aż **$10\,000$**? Zobacz to oczami wyobraźni!

```scene
model: matematyka/drabinka-jednostek-pola
title: Od centymetra do metra kwadratowego
caption: Wybieraj kolejne jednostki albo klikaj szczeble drabinki. Poprzedni kwadrat zawsze zostaje jako mała kratka w rogu nowego.
height: 460
controls:
  - id: szczebel
    label: Jednostka
    type: choice
    value: 1
    options:
      - { value: 0, label: mm² }
      - { value: 1, label: cm² }
      - { value: 2, label: dm² }
      - { value: 3, label: m² }
      - { value: 4, label: a }
      - { value: 5, label: ha }
      - { value: 6, label: km² }
  - { id: gesta, label: Kratki o dwa szczeble mniejsze, type: toggle, value: false }
steps:
  - title: 1 cm²
    text: 'Kwadrat o boku $1\text{ cm}$ – mniej więcej paznokieć kciuka. W środku mieści się $10 \cdot 10 = 100$ kwadracików $1\text{ mm}^2$.'
    focus: kwadrat
    state: { szczebel: 1, gesta: false }
  - title: 1 dm²
    text: 'Bok rośnie $10$ razy: $1\text{ dm} = 10\text{ cm}$. Dawny centymetr kwadratowy to teraz mała kratka w rogu, a takich kratek jest $100$.'
    focus: mala-kratka
    state: { szczebel: 2, gesta: false }
  - title: 1 m²
    text: 'Znów bok $10$ razy dłuższy: $1\text{ m} = 10\text{ dm}$. W metrze kwadratowym mieści się $100$ kratek $1\text{ dm}^2$.'
    focus: siatka
    state: { szczebel: 3, gesta: false }
  - title: 10 000 cm²
    text: 'Włączamy kratki centymetrowe: $100$ rzędów po $100$ kwadracików, czyli $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
    focus: rownosc
    state: { szczebel: 3, gesta: true }
parts:
  - id: kwadrat
    name: Kwadrat jednostkowy
    text: 'Kwadrat, którego pole to $1$ wybrana jednostka, np. $1\text{ m}^2$ to kwadrat o boku $1\text{ m}$.'
  - id: mala-kratka
    name: Poprzednia jednostka
    text: 'Kwadrat z poprzedniego szczebla – teraz to jedna mała kratka w rogu.'
  - id: siatka
    name: Siatka 10 × 10
    text: 'Bok jest $10$ razy dłuższy, więc mieści się $10$ rzędów po $10$ kratek – razem $100$.'
  - id: bok
    name: Bok kwadratu
    text: 'Długość boku. Na każdym szczeblu jest $10$ razy dłuższa niż na poprzednim.'
  - id: drabinka
    name: Drabinka jednostek
    text: 'Każdy szczebel w górę to pole $100$ razy większe. Kliknij szczebel, żeby na niego przejść.'
  - id: rownosc
    name: Ile mniejszych kratek?
    text: 'Jeden szczebel w dół: razy $100$. Dwa szczeble w dół: razy $10\,000$.'
  - id: przyklad
    name: Przykład z życia
    text: 'Co mniej więcej ma takie pole – żeby jednostkę sobie wyobrazić.'
```

```steps
title: Ile kwadratów 1 cm² zmieści się w kwadracie 1 m²?
steps:
  - icon: 📏
    text: 'Narysuj na podłodze kwadrat o boku **$1\text{ m}$**. Ponieważ $1\text{ m} = 100\text{ cm}$, ten kwadrat ma $100\text{ cm}$ szerokości i $100\text{ cm}$ wysokości.'
  - icon: ➡️
    text: 'Wzdłuż dolnej krawędzi ułóż jeden rząd małych kwadracików $1\text{ cm} \times 1\text{ cm}$. Zmieści się ich dokładnie **$100$**.'
  - icon: ⬆️
    text: 'Ile takich równych rzędów zmieści się jeden nad drugim aż po górną krawędź? Skoro wysokość też ma $100\text{ cm}$, zmieści się aż **$100$ rzędów**!'
  - icon: ✖️
    text: 'Liczymy wszystkie małe kwadraciki: $100\text{ cm} \cdot 100\text{ cm} = \mathbf{10\,000\text{ cm}^2}$!'
  - title: Złota zasada kwadratów
    text: 'Gdy zamieniasz jednostkę boku kwadratu na $10$ razy mniejszą, liczba małych kwadracików rośnie $10 \cdot 10 = \mathbf{100}$ razy. Gdy bok dzielisz na $100$ części, liczba kwadracików rośnie $100 \cdot 100 = \mathbf{10\,000}$ razy!'
done: Dlatego zera w polu zawsze się podwajają!
```

Sprawdź tę samą zasadę dla kilometra kwadratowego ($1\text{ km} = 1000\text{ m}$):

$$
1\text{ km}^2 = 1000\text{ m} \cdot 1000\text{ m} = 1\,000\,000\text{ m}^2
$$

Cały **milion** metrów kwadratowych! Właśnie dlatego między $1\text{ m}^2$ a $1\text{ km}^2$ przepaść była za duża – i matematycy wstawili pomiędzy nie dokładnie dwa schodki pośrednie: **ar** oraz **hektar**!

## Poznaj ar (a) i hektar (ha)

```scene
model: matematyka/drabinka-jednostek-pola
title: Ar, hektar i kilometr kwadratowy
caption: Wspinaj się po drabince od metra kwadratowego w górę. Każdy szczebel to kwadrat o boku 10 razy dłuższym, czyli o polu 100 razy większym.
height: 460
controls:
  - id: szczebel
    label: Jednostka
    type: choice
    value: 3
    options:
      - { value: 0, label: mm² }
      - { value: 1, label: cm² }
      - { value: 2, label: dm² }
      - { value: 3, label: m² }
      - { value: 4, label: a }
      - { value: 5, label: ha }
      - { value: 6, label: km² }
  - { id: gesta, label: Kratki o dwa szczeble mniejsze, type: toggle, value: false }
steps:
  - title: Zaczynamy od 1 m²
    text: 'Kwadrat o boku $1\text{ m}$ – blat stołu albo mały dywanik.'
    focus: kwadrat
    state: { szczebel: 3, gesta: false }
  - title: 1 ar – bok 10 m
    text: 'Bok $10\text{ m}$, więc $10 \cdot 10 = 100$ kratek po $1\text{ m}^2$: $1\text{ a} = 100\text{ m}^2$. Tyle mają mniej więcej dwie klasy lekcyjne.'
    focus: mala-kratka
    state: { szczebel: 4, gesta: false }
  - title: 1 hektar – bok 100 m
    text: 'Bok $100\text{ m}$: w środku $100$ arów, czyli $10\,000\text{ m}^2$. To boisko piłkarskie razem z bieżnią dookoła.'
    focus: rownosc
    state: { szczebel: 5, gesta: false }
  - title: 1 km² – bok 1000 m
    text: 'Bok $1\text{ km} = 1000\text{ m}$: w środku $100$ hektarów. Tyle ma mała dzielnica miasta.'
    focus: przyklad
    state: { szczebel: 6, gesta: false }
  - title: Twoja kolej
    text: 'Kliknij na drabince szczebel $\text{m}^2$, a potem wróć do $\text{ha}$. Ile szczebli je dzieli i ile razy większy jest hektar?'
    focus: drabinka
    state: { szczebel: 5, gesta: false }
parts:
  - id: kwadrat
    name: Kwadrat jednostkowy
    text: 'Kwadrat, którego pole to $1$ wybrana jednostka, np. $1\text{ m}^2$ to kwadrat o boku $1\text{ m}$.'
  - id: mala-kratka
    name: Poprzednia jednostka
    text: 'Kwadrat z poprzedniego szczebla – teraz to jedna mała kratka w rogu.'
  - id: siatka
    name: Siatka 10 × 10
    text: 'Bok jest $10$ razy dłuższy, więc mieści się $10$ rzędów po $10$ kratek – razem $100$.'
  - id: bok
    name: Bok kwadratu
    text: 'Długość boku. Na każdym szczeblu jest $10$ razy dłuższa niż na poprzednim.'
  - id: drabinka
    name: Drabinka jednostek
    text: 'Każdy szczebel w górę to pole $100$ razy większe. Kliknij szczebel, żeby na niego przejść.'
  - id: rownosc
    name: Ile mniejszych kratek?
    text: 'Jeden szczebel w dół: razy $100$. Dwa szczeble w dół: razy $10\,000$.'
  - id: przyklad
    name: Przykład z życia
    text: 'Co mniej więcej ma takie pole – żeby jednostkę sobie wyobrazić.'
```

**$1\text{ ar}$ ($1\text{ a}$)** to pole kwadratu o boku **$10\text{ m}$**:

$$
1\text{ a} = 10\text{ m} \cdot 10\text{ m} = 100\text{ m}^2
$$

Wyobraź sobie niedużą działkę rekreacyjną albo powierzchnię dużej sali szkolnej z korytarzem (zwykła klasa ma ok. $0{,}5\text{ a}$, a duża sala gimnastyczna ok. $3$–$4\text{ a}$). Sad dziadków Hani i Stasia ($12\text{ a}$) ma zatem dokładnie $12 \cdot 100 = 1200\text{ m}^2$ (np. prostokąt $40\text{ m} \times 30\text{ m}$)!

**$1\text{ hektar}$ ($1\text{ ha}$)** to pole kwadratu o boku **$100\text{ m}$**:

$$
1\text{ ha} = 100\text{ m} \cdot 100\text{ m} = 10\,000\text{ m}^2
$$

Ponieważ $1\text{ a} = 100\text{ m}^2$, w jednym hektarze mieści się dokładnie sto arów:

$$
1\text{ ha} = 100\text{ a}
$$

Przedrostek *hekto-* oznacza po grecku „sto”, więc **hektar to dosłownie sto arów**! Ile to w praktyce? Pełnowymiarowe boisko piłkarskie ($105\text{ m} \times 68\text{ m}$) ma ok. $7140\text{ m}^2$, czyli niecałe trzy czwarte hektara ($0{,}7\text{ ha}$). Jeden hektar to boisko piłkarskie razem z bieżnią i trybunami dookoła!

Ile hektarów mieści się w **$1\text{ km}^2$**? Kwadrat o boku $1000\text{ m}$ mieści $10$ kwadratów $100$-metrowych wzdłuż jednego boku i $10$ wzdłuż drugiego, czyli:

$$
1\text{ km}^2 = 10 \cdot 10\text{ ha} = 100\text{ ha}
$$

## Pełna drabinka jednostek pola – każdy schodek to 100!

Spójrz na poniższą tabelę. To jedna z najbardziej eleganckich tablic w całej matematyce: bok każdego kolejnego kwadratu jest **10 razy dłuższy**, więc pole każdego kolejnego kwadratu jest **dokładnie 100 razy większe**!

| jednostka | nazwa | bok kwadratu | ile mniejszych sąsiednich? | przykład z codziennego życia |
|---|---|---|---|---|
| $1\text{ mm}^2$ | milimetr kwadratowy | $1\text{ mm}$ | – | ziarenko maku, główka szpilki |
| $1\text{ cm}^2$ | centymetr kwadratowy | $1\text{ cm}$ | $100\text{ mm}^2$ | paznokieć kciuka, $4$ kratki w zeszycie |
| $1\text{ dm}^2$ | decymetr kwadratowy | $1\text{ dm} = 10\text{ cm}$ | $100\text{ cm}^2$ | podstawka pod kubek, otwarta dłoń |
| $1\text{ m}^2$ | metr kwadratowy | $1\text{ m} = 10\text{ dm}$ | $100\text{ dm}^2$ (i $10\,000\text{ cm}^2$) | blat stołu, mały dywanik |
| $1\text{ a}$ | ar | $10\text{ m}$ | $100\text{ m}^2$ | mały ogródek działkowy, dwie klasy lekcyjne |
| $1\text{ ha}$ | hektar | $100\text{ m}$ | $100\text{ a}$ (i $10\,000\text{ m}^2$) | boisko z bieżnią, mały park miejski |
| $1\text{ km}^2$ | kilometr kwadratowy | $1\text{ km} = 1000\text{ m}$ | $100\text{ ha}$ (i $1\,000\,000\text{ m}^2$) | mała dzielnica miasta, duże jezioro |

```callout
kind: zapamietaj
title: Schodki jednostek pola – zawsze po dwa miejsca!
text: |
  Ustaw jednostki w kolejności od największej do najmniejszej:

  $$
  \text{km}^2 \longrightarrow \text{ha} \longrightarrow \text{a} \longrightarrow \text{m}^2 \longrightarrow \text{dm}^2 \longrightarrow \text{cm}^2 \longrightarrow \text{mm}^2
  $$

  - Każdy **1 schodek w prawo** (na mniejszą jednostkę): **mnóż przez $100$** (przesuń przecinek o **2 miejsca w prawo**).
  - Każdy **1 schodek w lewo** (na większą jednostkę): **dziel przez $100$** (przesuń przecinek o **2 miejsca w lewo**).
  - **2 schodki naraz** (np. $\text{m}^2 \leftrightarrow \text{cm}^2$ albo $\text{ha} \leftrightarrow \text{m}^2$): mnóż lub dziel przez **$10\,000$** (przesuń przecinek o **4 miejsca**)!
```

```callout
kind: uwaga
title: Przy arach i hektarach NIE piszemy dwójki u góry!
text: |
  Piszemy **$5\text{ a}$** i **$3\text{ ha}$**, a NIE „$5\text{ a}^2$” ani „$3\text{ ha}^2$”! Dlaczego? Bo metr czy centymetr to jednostki długości, więc potrzebują kwadratu ($^2$), żeby stały się jednostkami pola. Natomiast **ar** i **hektar** od urodzenia są jednostkami pola!
```

## Przeliczanie z ułamkami dziesiętnymi – kilka przykładów

Znasz już mnożenie i dzielenie ułamków dziesiętnych przez $100$ i $10\,000$, więc zamiana jednostek idzie błyskawicznie:

```derivation
title: 'Przeliczanie jednostek pola z ułamkami dziesiętnymi'
intro: 'Policz liczbę schodków na drabince i przesuń przecinek o $2$ miejsca za każdy schodek.'
parts:
  - label: '$2{,}5\text{ ha}$ na ary'
    idea: 'Z hektarów na ary to $1$ schodek w prawo – mnożymy przez $100$, czyli przesuwamy przecinek o $2$ miejsca w prawo.'
    steps:
      - eq: '2{,}5\text{ ha} = 2{,}5 \cdot 100\text{ a}'
    final: '2{,}5\text{ ha} = 250\text{ a}'
  - label: '$2{,}5\text{ ha}$ na metry kwadratowe'
    idea: 'Z hektarów na metry kwadratowe to $2$ schodki w prawo – mnożymy przez $10\,000$, czyli przesuwamy przecinek o $4$ miejsca w prawo.'
    steps:
      - eq: '2{,}5\text{ ha} = 2{,}5 \cdot 10\,000\text{ m}^2'
    final: '2{,}5\text{ ha} = 25\,000\text{ m}^2'
  - label: '$450\text{ m}^2$ na ary'
    idea: 'Z metrów kwadratowych na ary to $1$ schodek w lewo – dzielimy przez $100$, czyli przesuwamy przecinek o $2$ miejsca w lewo.'
    steps:
      - eq: '450\text{ m}^2 = (450 : 100)\text{ a}'
    final: '450\text{ m}^2 = 4{,}5\text{ a}'
  - label: '$0{,}3\text{ km}^2$ na hektary'
    idea: 'Z kilometrów kwadratowych na hektary to $1$ schodek w prawo – mnożymy przez $100$.'
    steps:
      - eq: '0{,}3\text{ km}^2 = 0{,}3 \cdot 100\text{ ha}'
    final: '0{,}3\text{ km}^2 = 30\text{ ha}'
  - label: '$3500\text{ cm}^2$ na metry kwadratowe'
    idea: 'Z centymetrów kwadratowych na metry kwadratowe to $2$ schodki w lewo – dzielimy przez $10\,000$, czyli przesuwamy przecinek o $4$ miejsca w lewo.'
    steps:
      - eq: '3500\text{ cm}^2 = (3500 : 10\,000)\text{ m}^2'
    final: '3500\text{ cm}^2 = 0{,}35\text{ m}^2'
```

## Poukładaj i połącz jednostki

```order
title: Od najmniejszej powierzchni do największej
task: Ułóż podane pola od najmniejszego do największego. Najwygodniej zamienić wszystkie na metry kwadratowe albo ary!
items:
  - '$80\,000\text{ cm}^2$'
  - '$95\text{ m}^2$'
  - '$1{,}5\text{ a}$'
  - '$0{,}2\text{ ha}$'
  - '$0{,}01\text{ km}^2$'
```

```match
title: Połącz równe sobie pola
pairs:
  - { left: '$3{,}4\text{ a}$', right: '$340\text{ m}^2$' }
  - { left: '$0{,}5\text{ ha}$', right: '$5000\text{ m}^2$' }
  - { left: '$1{,}2\text{ km}^2$', right: '$120\text{ ha}$' }
  - { left: '$4\text{ m}^2$', right: '$40\,000\text{ cm}^2$' }
  - { left: '$750\text{ mm}^2$', right: '$7{,}5\text{ cm}^2$' }
```

## Poćwicz w praktyce

```reveal
title: Zadanie 1 – seria szybkich zamian
prompt: |
  Zamień na wskazane jednostki:
  a) $6\text{ ha}$ na ary oraz na metry kwadratowe,
  b) $850\text{ m}^2$ na ary,
  c) $4{,}2\text{ dm}^2$ na centymetry kwadratowe,
  d) $25\,000\text{ m}^2$ na hektary,
  e) $0{,}08\text{ km}^2$ na hektary.
hint: 'Korzystaj z drabinki $\text{km}^2 \to \text{ha} \to \text{a} \to \text{m}^2 \to \text{dm}^2 \to \text{cm}^2 \to \text{mm}^2$. Każdy schodek to przesunięcie przecinka o $2$ miejsca!'
parts:
  - label: 'a) $6\text{ ha}$ na ary i na metry kwadratowe'
    idea: 'Z hektarów na ary to $1$ schodek w prawo (razy $100$), a na metry kwadratowe – jeszcze jeden schodek (razem razy $10\,000$).'
    steps:
      - eq: '6 \cdot 100 = 600\text{ a}'
        op: 'Jeszcze jeden schodek w prawo – na metry kwadratowe'
        why: 'Każdy ar ma $100\text{ m}^2$, więc hektar ma $100 \cdot 100\text{ m}^2$, czyli $1\text{ ha} = 10\,000\text{ m}^2$.'
      - eq: '6 \cdot 10\,000 = 60\,000\text{ m}^2'
    final: '6\text{ ha} = 600\text{ a} = 60\,000\text{ m}^2'
  - label: 'b) $850\text{ m}^2$ na ary'
    idea: '$1$ schodek w lewo – dzielimy przez $100$.'
    steps:
      - eq: '850 : 100 = 8{,}5\text{ a}'
    final: '850\text{ m}^2 = 8{,}5\text{ a}'
  - label: 'c) $4{,}2\text{ dm}^2$ na centymetry kwadratowe'
    idea: '$1$ schodek w prawo – mnożymy przez $100$.'
    steps:
      - eq: '4{,}2 \cdot 100 = 420\text{ cm}^2'
    final: '4{,}2\text{ dm}^2 = 420\text{ cm}^2'
  - label: 'd) $25\,000\text{ m}^2$ na hektary'
    idea: '$2$ schodki w lewo (przez ary) – dzielimy przez $10\,000$.'
    steps:
      - eq: '25\,000 : 10\,000 = 2{,}5\text{ ha}'
    final: '25\,000\text{ m}^2 = 2{,}5\text{ ha}'
  - label: 'e) $0{,}08\text{ km}^2$ na hektary'
    idea: '$1$ schodek w prawo – mnożymy przez $100$.'
    steps:
      - eq: '0{,}08 \cdot 100 = 8\text{ ha}'
    final: '0{,}08\text{ km}^2 = 8\text{ ha}'
```

```reveal
title: Zadanie 2 – pole uprawne w kształcie trapezu
prompt: |
  Pole uprawne obok sadu dziadków Hani i Stasia ma kształt trapezu o równoległych podstawach długości $300\text{ m}$ i $200\text{ m}$ oraz wysokości $120\text{ m}$. Jaką powierzchnię ma to pole w arach, a jaką w hektarach?
hint: 'Najpierw policz pole trapezu w metrach kwadratowych ($P = \frac{(a + b) \cdot h}{2}$), a potem podziel wynik przez $100$ (ary) i przez $10\,000$ (hektary).'
idea: 'Najpierw policz pole trapezu w metrach kwadratowych, a potem zamień je na ary i na hektary – każdy schodek w lewo na drabince to dzielenie przez $100$.'
steps:
  - eq: 'P = \frac{(300 + 200) \cdot 120}{2}'
    op: 'Dodajemy podstawy w nawiasie i dzielimy $120$ przez $2$'
    why: 'Suma podstaw daje okrągłe $500$, a połowa ze $120$ to $60$ – zamiast dzielić duży iloczyn, mnożymy wygodne $500 \cdot 60$.'
  - eq: 'P = 500 \cdot 60 = 30\,000\text{ m}^2'
    op: 'Na ary: $1$ schodek w lewo, bo $1\text{ a} = 100\text{ m}^2$'
  - eq: '30\,000 : 100 = 300\text{ a}'
    op: 'Na hektary: jeszcze $1$ schodek w lewo, bo $1\text{ ha} = 100\text{ a}$'
  - eq: '300 : 100 = 3\text{ ha}'
final: 'P = 30\,000\text{ m}^2 = 300\text{ a} = 3\text{ ha}'
result: 'Pole uprawne ma powierzchnię **$300\text{ a}$**, czyli dokładnie **$3\text{ ha}$**.'
```

```reveal
title: Zadanie 3 – ile płytek na podłogę w kuchni?
prompt: |
  Podłoga w kuchni ma kształt prostokąta o wymiarach $4\text{ m}$ na $3\text{ m}$. Tata chce ją wyłożyć kwadratowymi płytkami o boku $20\text{ cm}$. Ile co najmniej takich płytek trzeba kupić?
hint: 'Oblicz pole podłogi w $\text{cm}^2$ (pamiętając, że $1\text{ m}^2 = 10\,000\text{ cm}^2$!) i podziel przez pole jednej płytki ($20 \cdot 20\text{ cm}^2$). Możesz też sprawdzić inaczej: ile płytek zmieści się wzdłuż $4\text{ m}$, a ile wzdłuż $3\text{ m}$!'
parts:
  - label: 'Sposób 1 – porównujemy pola'
    idea: 'Policz pole podłogi w $\text{cm}^2$ (bo płytka ma wymiary w centymetrach) i sprawdź, ile razy zmieści się w nim pole jednej płytki.'
    steps:
      - text: 'Pole podłogi:'
        eq: '4\text{ m} \cdot 3\text{ m} = 12\text{ m}^2'
        op: 'Zamieniamy na $\text{cm}^2$ – mnożymy przez $10\,000$'
      - eq: '12 \cdot 10\,000\text{ cm}^2 = 120\,000\text{ cm}^2'
      - text: 'Pole jednej płytki:'
        eq: '20\text{ cm} \cdot 20\text{ cm} = 400\text{ cm}^2'
        op: 'Dzielimy pole podłogi przez pole płytki'
      - eq: '120\,000 : 400 = 1200 : 4 = 300'
        note: 'Skreślamy po dwa zera w obu liczbach – iloraz się nie zmienia, a łatwiej podzielić $1200$ przez $4$.'
    final: '120\,000\text{ cm}^2 : 400\text{ cm}^2 = 300'
  - label: 'Sposób 2 – rzędy płytek (sprawdzenie)'
    idea: 'Policz, ile płytek zmieści się wzdłuż każdego boku, i pomnóż – płytki ułożą się w prostokątną siatkę.'
    steps:
      - eq: '400 : 20 = 20 \quad \text{oraz} \quad 300 : 20 = 15'
        note: 'Wzdłuż $4\text{ m} = 400\text{ cm}$ wchodzi $20$ płytek, a wzdłuż $3\text{ m} = 300\text{ cm}$ wchodzi $15$ płytek.'
        op: 'Mnożymy liczbę płytek w rzędzie przez liczbę rzędów'
    final: '20 \cdot 15 = 300'
result: 'Trzeba kupić co najmniej **$300$ płytek** – oba sposoby dają dokładnie ten sam wynik!'
```

## Sprawdź się

```quiz
title: Jednostki pola – pięć pytań
questions:
  - question: 'Ile metrów kwadratowych ma działka o powierzchni $15\text{ a}$?'
    options:
      - text: '$1500\text{ m}^2$'
        correct: true
      - text: '$150\text{ m}^2$'
        feedback: 'Jeden ar to kwadrat $10\text{ m} \times 10\text{ m} = 100\text{ m}^2$, więc mnożymy przez $100$, a nie przez $10$!'
      - text: '$15\,000\text{ m}^2$'
        feedback: '$15\,000\text{ m}^2$ to $1{,}5\text{ ha}$ (czyli $150\text{ a}$).'
      - text: '$150\,000\text{ m}^2$'
    explanation: |
      Jeden ar ma $100$ metrów kwadratowych ($1\text{ a} = 100\text{ m}^2$), więc mnożymy przez $100$:

      $$
      15 \cdot 100\text{ m}^2 = 1500\text{ m}^2
      $$
  - question: 'Ile arów mieści się w $1$ hektarze ($1\text{ ha}$)?'
    options:
      - text: '$100\text{ a}$'
        correct: true
      - text: '$10\text{ a}$'
        feedback: 'Przedrostek „hekto” oznacza sto! Hektar to $100$ arów ($100\text{ m} \times 100\text{ m} = 10\,000\text{ m}^2$).'
      - text: '$1000\text{ a}$'
      - text: '$10\,000\text{ a}$'
        feedback: '$10\,000$ to liczba metrów kwadratowych w $1\text{ ha}$, a arów jest $100$.'
  - question: 'Która z podanych wielkości jest RÓWNA $3\text{ m}^2$?'
    options:
      - text: '$30\,000\text{ cm}^2$'
        correct: true
      - text: '$300\text{ cm}^2$'
        feedback: 'Uwaga na pułapkę setki! $1\text{ m}^2 = 100\text{ cm} \cdot 100\text{ cm} = 10\,000\text{ cm}^2$, więc $3\text{ m}^2 = 30\,000\text{ cm}^2$.'
      - text: '$3000\text{ cm}^2$'
      - text: '$30\text{ a}$'
        feedback: 'Ar jest $100$ razy większy niż metr kwadratowy, więc $3\text{ m}^2 = 0{,}03\text{ a}$.'
  - question: 'Park miejski ma kształt prostokąta o wymiarach $400\text{ m}$ na $250\text{ m}$. Ile hektarów wynosi jego powierzchnia?'
    options:
      - text: '$10\text{ ha}$'
        correct: true
      - text: '$100\text{ ha}$'
        feedback: '$400 \cdot 250 = 100\,000\text{ m}^2$. Ponieważ $1\text{ ha} = 10\,000\text{ m}^2$, dzielimy przez $10\,000$ (skreślamy cztery zera)!'
      - text: '$1\text{ ha}$'
      - text: '$1000\text{ ha}$'
    explanation: |
      Najpierw obliczamy pole parku w metrach kwadratowych:

      $$
      400\text{ m} \cdot 250\text{ m} = 100\,000\text{ m}^2
      $$

      Ponieważ $1\text{ ha} = 10\,000\text{ m}^2$, dzielimy wynik przez $10\,000$:

      $$
      100\,000 : 10\,000 = 10\text{ ha}
      $$
  - question: 'Które z poniższych pól jest NAJWIĘKSZE?'
    options:
      - text: '$0{,}05\text{ km}^2$'
        correct: true
      - text: '$4\text{ ha}$'
        feedback: 'Zamień na hektary: $0{,}05\text{ km}^2$ to $0{,}05 \cdot 100 = 5\text{ ha}$, czyli więcej niż $4\text{ ha}$!'
      - text: '$380\text{ a}$'
        feedback: '$380\text{ a} = 3{,}8\text{ ha}$.'
      - text: '$45\,000\text{ m}^2$'
        feedback: '$45\,000\text{ m}^2 = 4{,}5\text{ ha}$.'
    explanation: |
      Zamieniamy wszystkie pola na tę samą jednostkę – hektary:

      $$
      0{,}05\text{ km}^2 = 5\text{ ha}
      $$

      $$
      380\text{ a} = 3{,}8\text{ ha}
      $$

      $$
      45\,000\text{ m}^2 = 4{,}5\text{ ha}
      $$

      Porównujemy otrzymane wartości: $5\text{ ha} > 4{,}5\text{ ha} > 4\text{ ha} > 3{,}8\text{ ha}$, więc największe jest $0{,}05\text{ km}^2$.
```

## Podsumowanie

- Ponieważ przy polu mnożymy **oba wymiary kwadratu**, $1\text{ m}^2 = 100\text{ cm} \cdot 100\text{ cm} = \mathbf{10\,000\text{ cm}^2}$, a $1\text{ km}^2 = 1000\text{ m} \cdot 1000\text{ m} = \mathbf{1\,000\,000\text{ m}^2}$.
- **$1\text{ a}$ (ar)** to kwadrat $10\text{ m} \times 10\text{ m}$ (czyli **$100\text{ m}^2$**), a **$1\text{ ha}$ (hektar)** to kwadrat $100\text{ m} \times 100\text{ m}$ (czyli **$100\text{ a}$** lub **$10\,000\text{ m}^2$**).
- Na pełnej drabince $\text{km}^2 \to \text{ha} \to \text{a} \to \text{m}^2 \to \text{dm}^2 \to \text{cm}^2 \to \text{mm}^2$ każdy jeden schodek w prawo mnoży przez **$100$**, a w lewo dzieli przez **$100$**.
- Przy symbolach arów ($\text{a}$) i hektarów ($\text{ha}$) nie dopisujemy wykładnika $^2$.
