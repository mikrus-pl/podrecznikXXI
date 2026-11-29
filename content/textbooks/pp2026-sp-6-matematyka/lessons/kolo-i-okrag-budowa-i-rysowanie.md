---
title: "Koło i okrąg: promień, średnica i cięciwa"
requirements: ["kl4-6.4.6"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz okrąg (sam brzeg) od koła (brzeg razem z wnętrzem) i ocenisz położenie punktów względem obu figur,'
  - 'wskażesz i nazwiesz środek, promień, średnicę oraz cięciwę okręgu i zastosujesz wzór d = 2r,'
  - 'narysujesz precyzyjnie okrąg o zadanym promieniu lub średnicy za pomocą cyrkla i rozwiążesz zadania ze stykającymi się okręgami.'
keywords: [okrąg, koło, środek, promień, średnica, cięciwa, cyrkiel, osie symetrii koła]
---

## Hula-hop czy naleśnik? Okrąg to NIE to samo co koło!

W codziennej rozmowie słowem „koło” nazywamy prawie wszystko, co jest okrągłe: monetę, zegar, oponę i obręcz hula-hop. W matematyce rozróżniamy jednak dwie całkiem konkretne figury!

- Spójrz na **hula-hop** albo cienki **pierścionek**: w środku jest pusto, liczy się tylko sama obwódka. To jest właśnie **okrąg**!
- A teraz spójrz na **naleśnik**, **monetę** albo **pizzę**: jest tam zarówno brzeg, jak i całe wypełnione wnętrze. To jest właśnie **koło**!

```callout
kind: definicja
title: 'Okrąg a koło'
text: |-
  Niech dany będzie punkt $S$ (**środek**) oraz dodatnia długość $r$ (**promień**).
  - **Okrąg** o środku $S$ i promieniu $r$ to zbiór wszystkich punktów płaszczyzny leżących w odległości **dokładnie równej $r$** od punktu $S$ (sam brzeg!).
  - **Koło** o środku $S$ i promieniu $r$ to okrąg **razem ze swoim wnętrzem** – czyli zbiór wszystkich punktów leżących w odległości **mniejszej lub równej $r$** od punktu $S$.
```

Sprawdź w tabeli, jak błyskawicznie rozstrzygnąć, czy dany punkt $P$ należy do okręgu, czy do koła o środku $S$ i promieniu $r$:

| Odległość punktu $P$ od środka $S$ | Położenie punktu $P$ | Czy należy do okręgu? | Czy należy do koła? |
| :--- | :--- | :---: | :---: |
| $\lvert SP \rvert < r$ (np. $3\ \text{cm}$ przy $r = 5\ \text{cm}$) | wewnątrz koła | NIE | TAK |
| $\lvert SP \rvert = r$ (np. $5\ \text{cm}$ przy $r = 5\ \text{cm}$) | dokładnie na brzegu | TAK | TAK |
| $\lvert SP \rvert > r$ (np. $6\ \text{cm}$ przy $r = 5\ \text{cm}$) | na zewnątrz figury | NIE | NIE |

```callout
kind: uwaga
title: 'Czy środek S należy do okręgu?'
text: |-
  **NIE!** Środek $S$ leży w odległości $0$ od samego siebie (a $0 < r$), więc należy wyłącznie do **koła**, a NIE należy do **okręgu**! Natomiast każdy punkt okręgu (brzegu) należy jednocześnie i do okręgu, i do koła.
```

## Anatomia okręgu: środek, promień, cięciwa i średnica

Przyjrzyj się czterem podstawowym elementom okręgu (i koła):

1. **Środek ($S$ lub $O$)** – punkt dokładnie pośrodku, w który wbijamy stalową igłę cyrkla.
2. **Promień ($r$)** – odcinek łączący środek okręgu z dowolnym punktem na okręgu (literą $r$ oznaczamy też jego długość). Wszystkie promienie jednego okręgu mają dokładnie taką samą długość – dlatego koło roweru toczy się gładko bez podskakiwania!
3. **Cięciwa** – odcinek łączący **dwa dowolne punkty** leżące na okręgu. Skojarz ją z napiętą cięciwą drewnianego łuku!
4. **Średnica ($d$)** – szczególna cięciwa, która **przechodzi dokładnie przez środek** okręgu. Średnica składa się z dwóch promieni ustawionych w jednej linii, więc jest **najdłuższą możliwą cięciwą** okręgu!

```callout
kind: zapamietaj
title: 'Związek między promieniem a średnicą'
text: |-
  Średnica $d$ jest zawsze **dwa razy dłuższa** od promienia $r$:
  $$d = 2r \qquad \text{oraz} \qquad r = \frac{d}{2}$$

  **Ważny wniosek o cięciwie:** Żadna cięciwa nie może być dłuższa od średnicy! Jeśli okrąg ma promień $r = 4\ \text{cm}$, to jego średnica wynosi $d = 8\ \text{cm}$ – w tym okręgu narysujesz cięciwę o długości $5\ \text{cm}$ albo $8\ \text{cm}$, ale **nigdy** nie zmieści się cięciwa o długości $9\ \text{cm}$!
```

```callout
kind: ciekawostka
title: 'Rekordzista osi symetrii!'
text: |-
  Pamiętasz z poprzedniej lekcji, że kwadrat ma $4$ osie symetrii? Koło i okrąg biją wszystkie wielokąty na głowę! Każda prosta przechodząca przez środek $S$ (czyli zawierająca dowolną średnicę) dzieli okrąg i koło na dwie lustrzane połówki – dlatego koło i okrąg mają **nieskończenie wiele osi symetrii**!
```

## Jak narysować idealny okrąg cyrklem?

Nawet świetny cyrkiel potrafi się „rozjechać”, jeśli chwyci się go za ramiona. Oto pięć prostych zasad idealnego okręgu:

```steps
title: 'Instrukcja precyzyjnego rysowania okręgu cyrklem'
steps:
  - icon: '✏️'
    title: '1. Sprawdź ustawienie igły i rysika'
    text: 'Złóż nóżki cyrkla razem i upewnij się, że czubek igły i zaostrzony czubek rysika są na niemal tej samej wysokości.'
  - icon: '📏'
    title: '2. Odmierz na linijce PROMIEŃ r (uwaga na średnicę!)'
    text: 'Przyłóż igłę do zera na linijce, a rysik do liczby oznaczającej **promień $r$**. Jeśli w zadaniu podano **średnicę $d$** (np. $d = 10\ \text{cm}$), to najpierw podziel ją przez $2$ – cyrkiel rozstaw na $r = 5\ \text{cm}$!'
  - icon: '✖️'
    title: '3. Zaznacz środek S małym krzyżykiem'
    text: 'Dzięki małemu krzyżykowi bez trudu trafisz igłą z powrotem w ten sam środek, gdy zechcesz dorysować drugi okrąg współśrodkowy.'
  - icon: '🔄'
    title: '4. Trzymaj cyrkiel wyłącznie za górny uchwyt'
    text: 'Wbij pewnie igłę w środek $S$, lekko pochyl cyrkiel w kierunku ruchu i wykonaj płynny obrót kciukiem oraz palcem wskazującym za samą górną główkę – nigdy nie ściskaj nóżek!'
  - icon: '✅'
    title: '5. Podpisz środek i dorysuj promień lub średnicę'
    text: 'Jeśli zadanie wymaga zaznaczenia promienia, średnicy lub cięciwy, dorysuj je ostrożnie przy linijce i podpisz końce odcinków.'
done: 'Okrąg jest równy, czysty i dokładnie wymierzony!'
```

### Dwa okręgi obok siebie – odległość między środkami

Gdy dwa okręgi o promieniach $r_1$ i $r_2$ **stykają się zewnętrznie** (jak dwie stykające się monety leżące płasko na stole), odcinek łączący ich środki składa się dokładnie z jednego promienia pierwszego okręgu i jednego promienia drugiego okręgu. Dlatego odległość ich środków wynosi:

$$\lvert S_1 S_2 \rvert = r_1 + r_2$$

Na przykład jeśli stykają się dwa okręgi o promieniach $3{,}5\ \text{cm}$ i $4{,}5\ \text{cm}$, to odległość między ich środkami wynosi $3{,}5 + 4{,}5 = \mathbf{8\ \text{cm}}$.

## Poćwicz w praktyce

```flashcards
title: 'Pojęcia związane z kołem i okręgiem'
cards:
  - { front: 'Czym różni się okrąg od koła?', back: 'Okrąg to sam brzeg (punkty w odległości równej $r$ od środka), a koło to brzeg razem z całym wnętrzem (odległość mniejsza lub równa $r$).' }
  - { front: 'Co to jest cięciwa okręgu?', back: 'Odcinek łączący dwa dowolne punkty leżące na okręgu.' }
  - { front: 'Co to jest średnica okręgu?', back: 'Najdłuższa cięciwa – czyli cięciwa przechodząca przez środek okręgu ($d = 2r$).' }
  - { front: 'Na ile rozstawić cyrkiel, aby narysować okrąg o średnicy $9\ \text{cm}$?', back: 'Na długość promienia, czyli $r = 9 : 2 = 4{,}5\ \text{cm}$.' }
  - { front: 'Czy środek koła należy do jego okręgu?', back: 'Nie! Środek należy do koła, ale nie leży na okręgu (brzegu).' }
  - { front: 'Ile osi symetrii ma koło i czym one są?', back: 'Nieskończenie wiele – każda prosta przechodząca przez środek koła jest jego osią symetrii.' }
```

```match
title: 'Połącz opis z właściwym wnioskiem'
pairs:
  - { left: 'promień okręgu $r = 3{,}5\ \text{cm}$', right: 'średnica $d = 7\ \text{cm}$' }
  - { left: 'średnica okręgu $d = 15\ \text{cm}$', right: 'rozstaw cyrkla $r = 7{,}5\ \text{cm}$' }
  - { left: 'punkt oddalony o $2\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'należy tylko do koła' }
  - { left: 'punkt oddalony o $5\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'należy i do okręgu, i do koła' }
  - { left: 'punkt oddalony o $6\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'leży na zewnątrz koła i okręgu' }
  - { left: 'najdłuższa cięciwa okręgu', right: 'przechodzi przez środek (jest średnicą)' }
```

```reveal
title: 'Zadanie 1 – tarcza i cztery punkty'
prompt: 'Narysowano koło i okrąg o wspólnym środku $S$ oraz średnicy $d = 12\ \text{cm}$. Punkty $A, B, C, D$ leżą w następujących odległościach od środka $S$: $\lvert SA \rvert = 4\ \text{cm}$, $\lvert SB \rvert = 6\ \text{cm}$, $\lvert SC \rvert = 6{,}5\ \text{cm}$, $\lvert SD \rvert = 0\ \text{cm}$. Które z tych punktów należą do okręgu, a które do koła?'
hint: 'Uwaga: w treści podano ŚREDNICĘ $d = 12\ \text{cm}$! Najpierw policz promień $r = d : 2$.'
answer: |-
  Promień wynosi $r = 12\ \text{cm} : 2 = 6\ \text{cm}$.
  - Punkt $A$ ($4\ \text{cm} < 6\ \text{cm}$): należy **tylko do koła** (leży wewnątrz).
  - Punkt $B$ ($6\ \text{cm} = 6\ \text{cm}$): należy **do okręgu i do koła** (leży na brzegu).
  - Punkt $C$ ($6{,}5\ \text{cm} > 6\ \text{cm}$): **nie należy ani do okręgu, ani do koła** (leży na zewnątrz).
  - Punkt $D$ ($0\ \text{cm} < 6\ \text{cm}$, czyli sam środek $S$!): należy **tylko do koła**, nie należy do okręgu.
```

```reveal
title: 'Zadanie 2 – koło wpisane w kwadrat'
prompt: 'W kwadratową serwetkę o boku $10\ \text{cm}$ wpisano największe możliwe koło (stykające się ze wszystkimi czterema bokami kwadratu). a) Ile wynosi średnica i promień tego koła? b) Jaka jest długość najdłuższej cięciwy tego koła? c) Czy na brzegu tego koła można wybrać dwa punkty oddalone od siebie o $11\ \text{cm}$?'
hint: 'Zrób mały szkic kwadratu z kołem w środku – zobaczysz od razu, że szerokość koła (średnica) jest równa bokowi kwadratu!'
answer: |-
  - a) Średnica koła jest równa bokowi kwadratu: **$d = 10\ \text{cm}$**, więc promień wynosi $r = 10 : 2 = \mathbf{5\ \text{cm}}$.
  - b) Najdłuższa cięciwa to średnica, czyli **$10\ \text{cm}$**.
  - c) **Nie**, ponieważ odcinek łączący dwa punkty okręgu jest cięciwą, a żadna cięciwa nie może być dłuższa od średnicy ($10\ \text{cm} < 11\ \text{cm}$).
```

```reveal
title: 'Zadanie 3 – trzy stykające się monety w rzędzie'
prompt: 'Na stole ułożono ciasno w jednym rzędzie trzy stykające się monety: dwie mniejsze o promieniu $1{,}2\ \text{cm}$ każda oraz pomiędzy nimi jedną większą o średnicy $3{,}6\ \text{cm}$. Środki wszystkich trzech monet leżą na jednej prostej. a) Jaka jest odległość od lewej krawędzi pierwszej monety do prawej krawędzi trzeciej? b) Jaka jest odległość między środkiem pierwszej a środkiem trzeciej monety?'
hint: 'Zrób prosty rysunek! Mniejsze monety mają $r_1 = 1{,}2\ \text{cm}$ ($d_1 = 2{,}4\ \text{cm}$), a środkowa ma $d_2 = 3{,}6\ \text{cm}$ ($r_2 = 1{,}8\ \text{cm}$).'
answer: |-
  Mamy $r_1 = 1{,}2\ \text{cm}$ ($d_1 = 2{,}4\ \text{cm}$) oraz $d_2 = 3{,}6\ \text{cm}$.
  - a) Od lewego brzegu pierwszej do prawego brzegu trzeciej monety mieszczą się wszystkie trzy średnice:
    $$2{,}4 + 3{,}6 + 2{,}4 = \mathbf{8{,}4\ \text{cm}}$$
  - b) Między środkiem pierwszej a środkiem trzeciej monety leżą: jeden promień pierwszej ($1{,}2\ \text{cm}$), cała średnica środkowej ($3{,}6\ \text{cm}$) i jeden promień trzeciej ($1{,}2\ \text{cm}$):
    $$1{,}2 + 3{,}6 + 1{,}2 = \mathbf{6\ \text{cm}}$$
```

## Sprawdź się

```quiz
title: 'Koło i okrąg – sprawdź wiedzę'
questions:
  - question: 'Aby narysować cyrklem okrąg o średnicy $6{,}4\ \text{cm}$, na jaką szerokość należy rozstawić nóżki cyrkla?'
    options:
      - text: '$3{,}2\ \text{cm}$'
        correct: true
      - text: '$6{,}4\ \text{cm}$'
        feedback: 'Rozstaw cyrkla to PROMIEŃ, a nie średnica! Rozstawienie na $6{,}4\ \text{cm}$ dałoby okrąg o średnicy aż $12{,}8\ \text{cm}$.'
      - text: '$12{,}8\ \text{cm}$'
        feedback: 'Średnicę dzielimy przez $2$, żeby dostać promień – nie mnożymy!'
      - text: '$3{,}4\ \text{cm}$'
        feedback: 'Sprawdź dzielenie: $6{,}4 : 2 = 3{,}2$.'
    explanation: 'Rozstaw cyrkla jest równy promieniowi $r = \frac{d}{2} = \frac{6{,}4}{2} = 3{,}2\ \text{cm}$.'
  - question: 'Który z poniższych odcinków NIE może być cięciwą okręgu o promieniu $4{,}5\ \text{cm}$?'
    options:
      - text: 'Odcinek długości $10\ \text{cm}$'
        correct: true
      - text: 'Odcinek długości $9\ \text{cm}$'
        feedback: 'Średnica tego okręgu wynosi $2 \cdot 4{,}5 = 9\ \text{cm}$, więc cięciwa o długości $9\ \text{cm}$ jak najbardziej istnieje – jest średnicą!'
      - text: 'Odcinek długości $4{,}5\ \text{cm}$'
        feedback: 'Cięciwa może być krótsza niż średnica – odcinek $4{,}5\ \text{cm}$ spokojnie zmieści się w tym okręgu.'
      - text: 'Odcinek długości $1\ \text{cm}$'
        feedback: 'Można połączyć dwa bardzo bliskie punkty okręgu cięciwą o długości $1\ \text{cm}$.'
    explanation: 'Średnica okręgu to $d = 2 \cdot 4{,}5\ \text{cm} = 9\ \text{cm}$. Żadna cięciwa nie może być dłuższa od średnicy, więc $10\ \text{cm}$ jest niemożliwe.'
  - question: 'Które zdanie o kole i okręgu o tym samym środku $S$ i promieniu $r$ jest PRAWDZIWE?'
    options:
      - text: 'Każdy punkt okręgu należy do koła, ale nie każdy punkt koła należy do okręgu.'
        correct: true
      - text: 'Każdy punkt koła należy do okręgu.'
        feedback: 'Punkty z wnętrza koła (w tym sam środek $S$) należą do koła, ale NIE należą do okręgu!'
      - text: 'Środek $S$ należy do okręgu, ale nie należy do koła.'
        feedback: 'Dokładnie odwrotnie: środek $S$ leży wewnątrz koła, a nie na jego brzegu (okręgu).'
      - text: 'Okrąg i koło nie mają żadnych punktów wspólnych.'
        feedback: 'Cały okrąg (brzeg) jest częścią koła – to ich wspólne punkty!'
    explanation: 'Koło to okrąg wraz z jego wnętrzem, więc okrąg zawiera się w kole, ale wnętrze należy już tylko do koła.'
  - question: 'Dwa okręgi o promieniach $3\ \text{cm}$ i $5\ \text{cm}$ stykają się zewnętrznie (w jednym punkcie). Jaka jest odległość między ich środkami?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$2\ \text{cm}$'
        feedback: 'Różnica promieni ($5 - 3 = 2\ \text{cm}$) zachodzi wtedy, gdy mniejszy okrąg leży WEWNĄTRZ większego i dotyka go od środka.'
      - text: '$16\ \text{cm}$'
        feedback: 'Od środka do punktu styku jest jeden promień (nie średnica!), więc dodajemy $3 + 5 = 8\ \text{cm}$.'
      - text: '$4\ \text{cm}$'
        feedback: 'Nie liczymy średniej promieni, tylko ich sumę!'
    explanation: 'Odcinek łączący środki stykających się zewnętrznie okręgów składa się z obu promieni: $3\ \text{cm} + 5\ \text{cm} = 8\ \text{cm}$.'
  - question: 'Jaką nazwę nosi odcinek łączący dwa punkty na okręgu, który NIE przechodzi przez środek okręgu?'
    options:
      - text: 'Cięciwa (niebędąca średnicą)'
        correct: true
      - text: 'Promień'
        feedback: 'Promień zawsze łączy ŚRODEK okręgu z jednym punktem na okręgu.'
      - text: 'Średnica'
        feedback: 'Średnica musi przechodzić dokładnie przez środek okręgu!'
      - text: 'Oś symetrii'
        feedback: 'Oś symetrii koła to prosta przechodząca przez środek koła.'
    explanation: 'Każdy odcinek o obu końcach na okręgu jest cięciwą; tylko ta cięciwa, która przechodzi przez środek, nazywa się średnicą.'
```

## Podsumowanie

- **Okrąg** to sam brzeg (punkty w odległości równej $r$ od środka $S$); **koło** to okrąg wraz z całym wnętrzem (punkty w odległości $\le r$).
- **Promień ($r$)** łączy środek z punktem okręgu, **cięciwa** łączy dwa dowolne punkty okręgu, a **średnica ($d$)** to najdłuższa cięciwa przechodząca przez środek.
- Zawsze zachodzi zależność **$d = 2r$** oraz **$r = \frac{d}{2}$** – rysując cyrklem, zawsze rozstawiaj nóżki na **promień**!
- Koło i okrąg mają **nieskończenie wiele osi symetrii** – jest nią każda prosta przechodząca przez środek.
