---
title: "Trójkąty: konstrukcja cyrklem, nierówność trójkąta i kąty"
requirements: ["kl4-6.IX.1", "kl4-6.IX.2", "kl4-6.IX.3", "kl4-6.IX.8"]
minutes: 45
status: szkic
goals:
  - 'sklasyfikujesz każdy trójkąt jednocześnie ze względu na boki oraz ze względu na kąty,'
  - 'sprawdzisz za pomocą nierówności trójkąta, czy z trzech podanych odcinków można zbudować trójkąt,'
  - 'skonstruujesz trójkąt o danych długościach trzech boków za pomocą cyrkla i linijki,'
  - 'obliczysz brakujące kąty w dowolnym trójkącie, w szczególności w trójkącie równoramiennym i prostokątnym.'
keywords: [trójkąt, nierówność trójkąta, konstrukcja trójkąta, cyrkiel, suma kątów w trójkącie, trójkąt równoramienny, trójkąt równoboczny]
---

## Dlaczego mosty i dźwigi buduje się z trójkątów?

Przyjrzyj się uważnie kratownicy dźwigu budowlanego, wieży Eiffla albo ramie zwykłego roweru. Zobaczysz mnóstwo połączonych ze sobą **trójkątów**. Dlaczego konstruktorzy nie budują ram z samych prostokątów? Bo prostokąt z czterech listewek można łatwo przekrzywić w równoległobok – natomiast **trójkąt jest sztywny**! Gdy ustalisz długości jego trzech boków, nie da się go już ugiąć ani zmienić jego kątów.

Ale uwaga: czy z każdych trzech patyków w ogóle da się złożyć trójkąt? Sprawdźmy to!

## Podwójny podział trójkątów – boki i kąty

Każdy trójkąt możemy opisać na dwa sposoby naraz: patrząc na długości jego **boków** oraz patrząc na miary jego **kątów**.

| Podział ze względu na BOKI | Cechy | Podział ze względu na KĄTY | Cechy |
| :--- | :--- | :--- | :--- |
| **różnoboczny** | wszystkie $3$ boki mają różne długości | **ostrokątny** | wszystkie $3$ kąty są ostre ($< 90^\circ$) |
| **równoramienny** | co najmniej $2$ boki (ramiona) są równe; trzeci bok to podstawa | **prostokątny** | ma dokładnie jeden kąt prosty ($90^\circ$) i dwa ostre |
| **równoboczny** | wszystkie $3$ boki są równe (to szczególny trójkąt równoramienny!) | **rozwartokątny** | ma dokładnie jeden kąt rozwarty ($> 90^\circ$) i dwa ostre |

```callout
kind: wskazowka
title: 'Jeden trójkąt ma zawsze dwie etykiety!'
text: |-
  Te dwa podziały łączą się ze sobą. Na przykład ekierka o kątach $90^\circ, 45^\circ, 45^\circ$ jest jednocześnie trójkątem **prostokątnym** i **równoramiennym**, a ekierka $90^\circ, 60^\circ, 30^\circ$ – trójkątem **prostokątnym** i **różnobocznym**.

  Wyjątek jest tylko jeden: **trójkąt równoboczny** ma zawsze trzy kąty po $60^\circ$, więc może być wyłącznie **ostrokątny**!
```

## Nierówność trójkąta – kiedy trzy patyki się dosięgną?

Wyobraź sobie, że leżą przed Tobą trzy słomki. Najdłuższa ma $10\ \text{cm}$.
```scene
model: matematyka/trzy-patyki
title: Trzy słomki – czy się dosięgną?
caption: Najdłuższa słomka leży na stole, dwie krótsze stoją na zawiasach przy jej końcach. Suwak „Złóż” kładzie je ku sobie.
height: 430
controls:
  - { id: a, label: Słomka pierwsza, type: slider, min: 1, max: 12, step: 1, value: 4, unit: cm }
  - { id: b, label: Słomka druga, type: slider, min: 1, max: 12, step: 1, value: 5, unit: cm }
  - { id: c, label: Słomka trzecia, type: slider, min: 1, max: 12, step: 1, value: 10, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Słomki 4, 5 i 10
    text: 'Najdłuższa słomka ($10\ \text{cm}$) leży jako podstawa. Krótsze, $4\ \text{cm}$ i $5\ \text{cm}$, stoją przy jej końcach.'
    state: { a: 4, b: 5, c: 10, zloz: 0 }
  - title: Kładziemy je płasko
    text: 'Nawet całkiem położone dają razem $4 + 5 = 9\ \text{cm}$. Do $10\ \text{cm}$ brakuje $1\ \text{cm}$ – końce się nie spotkają.'
    state: { a: 4, b: 5, c: 10, zloz: 100 }
  - title: Słomki 4, 6 i 10
    text: 'Teraz $4 + 6 = 10$. Końce spotykają się, ale dopiero leżąc płasko na podstawie. Zamiast daszka jest odcinek – trójkąt nie powstał.'
    state: { a: 4, b: 6, c: 10, zloz: 100 }
  - title: Słomki 5, 6 i 10
    text: 'Suma krótszych to $5 + 6 = 11$, czyli o $1\ \text{cm}$ więcej niż podstawa. Złóż słomki suwakiem.'
    state: { a: 5, b: 6, c: 10, zloz: 0 }
  - title: Jest wierzchołek!
    text: 'Końce spotykają się **nad** podstawą. Ponieważ $5 + 6 > 10$, powstał trójkąt.'
    state: { a: 5, b: 6, c: 10, zloz: 100 }
  - title: Twoja kolej
    text: 'Ustaw słomki $3$, $7$ i $9\ \text{cm}$. Najpierw dodaj dwie krótsze i porównaj z najdłuższą, potem złóż.'
    state: { a: 3, b: 7, c: 9, zloz: 0 }
parts:
  - id: najdluzszy
    name: Najdłuższa słomka
    text: Zawsze leży na stole jako podstawa – to ją porównujemy z sumą dwóch krótszych.
  - id: krotsze
    name: Dwie krótsze słomki
    text: Stoją na zawiasach i składają się ku sobie.
  - id: zawias
    name: Zawiasy
    text: Krótsze słomki obracają się wokół końców podstawy.
  - id: luka
    name: Luka
    text: Gdy suma krótszych jest za mała, między ich końcami zostaje przerwa.
  - id: rachunek
    name: Rachunek
    text: Suma dwóch krótszych porównana z najdłuższą.
```

- Jeśli dwie krótsze mają **$4\ \text{cm}$ i $5\ \text{cm}$**, to nawet gdy rozłożysz je całkiem na płasko, razem dadzą $4 + 5 = 9\ \text{cm}$ – zabraknie $1\ \text{cm}$, żeby ich końce się spotkały! Trójkąt nie powstanie.
- Jeśli dwie krótsze mają **$4\ \text{cm}$ i $6\ \text{cm}$**, to $4 + 6 = 10\ \text{cm}$ – spotkają się dopiero wtedy, gdy położą się całkiem płasko na najdłuższej słomce. Nie powstanie żaden „daszek”, tylko prosty odcinek! Trójkąt nadal nie powstanie.
- Dopiero gdy dwie krótsze mają np. **$5\ \text{cm}$ i $6\ \text{cm}$** ($5 + 6 = 11 > 10$), ich końce unoszą się w górę i tworzą wierzchołek trójkąta!

```callout
kind: definicja
title: 'Nierówność trójkąta'
text: |-
  W każdym trójkącie o bokach $a, b, c$ suma długości każdych dwóch boków jest **ostro większa** od długości trzeciego boku:

  $$
  a + b > c, \qquad a + c > b, \qquad b + c > a
  $$

  **Sprytny skrót:** Aby sprawdzić, czy z trzech podanych odcinków można zbudować trójkąt, wystarczy dodać **dwa najkrótsze** i sprawdzić, czy ich suma jest ostro większa od **najdłuższego**!
```

## Konstrukcja trójkąta o podanych bokach cyrklem i linijką

Jak narysować trójkąt o bokach dokładnie **$6\ \text{cm}$, $5\ \text{cm}$ i $4\ \text{cm}$**? Samą linijką jest to bardzo trudne – trzeba by wielokrotnie próbować trafić końcami dwóch boków w jeden punkt. Z pomocą przychodzi **cyrkiel**, który zamienia zgadywanie w 100% precyzji!

```scene
model: matematyka/trzy-patyki
title: Łuki cyrkla wyznaczają wierzchołek C
caption: Przerywane łuki pokazują, dokąd sięga koniec każdego boku – dokładnie takie łuki kreśli cyrkiel. Suwak „Złóż” prowadzi boki do punktu przecięcia łuków.
height: 430
params: { luki: true }
controls:
  - { id: a, label: Bok z punktu A, type: slider, min: 1, max: 12, step: 1, value: 5, unit: cm }
  - { id: b, label: Bok z punktu B, type: slider, min: 1, max: 12, step: 1, value: 4, unit: cm }
  - { id: c, label: Podstawa AB, type: slider, min: 1, max: 12, step: 1, value: 6, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Podstawa 6 cm
    text: 'Najdłuższy bok, $6\ \text{cm}$, kładziemy jako podstawę $AB$. Nierówność trójkąta zachodzi: $4 + 5 = 9 > 6$.'
    state: { a: 5, b: 4, c: 6, zloz: 0 }
  - title: Dwa łuki
    text: 'Łuk przy lewym końcu ma promień $5\ \text{cm}$ – każdy jego punkt leży $5\ \text{cm}$ od $A$. Łuk przy prawym końcu ma promień $4\ \text{cm}$ – jego punkty leżą $4\ \text{cm}$ od $B$.'
    state: { a: 5, b: 4, c: 6, zloz: 0 }
  - title: Punkt przecięcia to C
    text: 'Boki składają się dokładnie do punktu, w którym łuki się przecinają. Ten punkt leży $5\ \text{cm}$ od $A$ i $4\ \text{cm}$ od $B$ naraz – to wierzchołek $C$.'
    state: { a: 5, b: 4, c: 6, zloz: 100 }
  - title: Gdy łuki się mijają
    text: 'Boki $6$, $2$ i $3\ \text{cm}$: łuki w ogóle się nie przetną, zostaje przerwa $1\ \text{cm}$, bo $2 + 3 = 5 < 6$.'
    state: { a: 2, b: 3, c: 6, zloz: 100 }
  - title: Twoja kolej
    text: 'Ustaw boki $5$, $5$ i $6\ \text{cm}$ i złóż. Gdzie przecinają się łuki, gdy oba mają ten sam promień?'
    state: { a: 5, b: 5, c: 6, zloz: 0 }
parts:
  - id: najdluzszy
    name: Podstawa AB
    text: Najdłuższy bok, narysowany linijką.
  - id: krotsze
    name: Dwa pozostałe boki
    text: Ich końce wędrują po łukach – jak rysik cyrkla.
  - id: luka
    name: Przerwa
    text: Gdy nierówność trójkąta nie zachodzi, łuki się nie przecinają.
  - id: rachunek
    name: Rachunek
    text: Sprawdzenie nierówności trójkąta.
```

```steps
title: 'Konstrukcja trójkąta o bokach 6 cm, 5 cm i 4 cm'
steps:
  - icon: '✅'
    title: 'Krok 0: Sprawdź nierówność trójkąta'
    text: 'Dwa najkrótsze boki to $4\ \text{cm}$ i $5\ \text{cm}$. Ponieważ $4 + 5 = 9 > 6$, taki trójkąt istnieje i można zaczynać konstrukcję.'
  - icon: '📏'
    title: 'Krok 1: Narysuj podstawę AB'
    text: 'Za pomocą linijki narysuj odcinek $AB$ o długości najdłuższego boku, czyli **$6\ \text{cm}$**.'
  - icon: '🧭'
    title: 'Krok 2: Zakreśl pierwszy łuk ze środka A'
    text: 'Rozstaw nóżki cyrkla dokładnie na **$5\ \text{cm}$** (przykładając do linijki). Wbij igłę cyrkla w punkt $A$ i zakreśl wyraźny łuk nad odcinkiem $AB$. Każdy punkt tego łuku leży dokładnie $5\ \text{cm}$ od $A$!'
  - icon: '🧭'
    title: 'Krok 3: Zakreśl drugi łuk ze środka B'
    text: 'Teraz rozstaw cyrkiel na **$4\ \text{cm}$**. Wbij igłę w punkt $B$ i zakreśl drugi łuk tak, aby przeciął pierwszy łuk. Punkt ich przecięcia podpisz literą **$C$**.'
  - icon: '🔺'
    title: 'Krok 4: Połącz wierzchołki linijką'
    text: 'Połącz linijką punkt $C$ z punktem $A$ oraz punkt $C$ z punktem $B$. Ponieważ punkt $C$ leży na obu łukach jednocześnie, odcinek $AC$ ma dokładnie $5\ \text{cm}$, a odcinek $BC$ dokładnie $4\ \text{cm}$!'
done: 'Trójkąt skonstruowany bez zgadywania!'
```

```callout
kind: ciekawostka
title: 'Co pokaże cyrkiel, gdy nierówność trójkąta nie zachodzi?'
text: |-
  Gdy spróbujesz tą samą metodą zbudować trójkąt z boków $6\ \text{cm}$, $2\ \text{cm}$ i $3\ \text{cm}$, dwa łuki zakreślone z końców odcinka $6\ \text{cm}$ **w ogóle się nie przetną** – zostanie między nimi pusta przerwa o szerokości $1\ \text{cm}$!
```

## Suma kątów w trójkącie i sekrety trójkąta równoramiennego

```scene
model: matematyka/rogi-trojkata
title: Trzy rogi zawsze dają 180°
caption: Przeciągaj wierzchołki trójkąta. Suwak odrywa rogi i zsuwa je w jedno miejsce; drugi sposób korzysta z prostej równoległej.
height: 450
params: { figura: trojkat }
controls:
  - id: ksztalt
    label: Trójkąt
    type: choice
    value: ostrokatny
    options:
      - { value: ostrokatny, label: ostrokątny }
      - { value: prostokatny, label: prostokątny }
      - { value: rozwartokatny, label: rozwartokątny }
  - { id: oderwij, label: Oderwij rogi, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: pokaz
    label: Sposób
    type: choice
    value: rogi
    options:
      - { value: rogi, label: odrywanie rogów }
      - { value: rownolegla, label: prosta równoległa }
steps:
  - title: Trzy kolorowe rogi
    text: Zamalowaliśmy trzy rogi trójkąta trzema kolorami. Ile dadzą razem?
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rogi, suma: false }
  - title: Rogi przy linijce
    text: 'Oderwane rogi przykładamy wierzchołkami do siebie. Złożyły się w kąt półpełny – $180^\circ$.'
    state: { ksztalt: ostrokatny, oderwij: 100, pokaz: rogi, suma: true }
  - title: Inny trójkąt, ta sama suma
    text: Trójkąt rozwartokątny – długi i wąski. Rogi znowu tworzą linię prostą.
    state: { ksztalt: rozwartokatny, oderwij: 100, pokaz: rogi, suma: true }
  - title: Prosta równoległa do podstawy
    text: 'Przez górny wierzchołek prowadzimy prostą równoległą do podstawy. Boki trójkąta są teraz siecznymi.'
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rownolegla, suma: true }
  - title: Kąty naprzemianległe
    text: 'Kąty przy podstawie „przenoszą się” na górę jako kąty naprzemianległe (litera Z) i stają obok trzeciego kąta – razem dokładnie $180^\circ$.'
    state: { ksztalt: ostrokatny, oderwij: 100, pokaz: rownolegla, suma: true }
parts:
  - id: kat-alfa
    name: Kąt α
    text: Róg przy pierwszym wierzchołku podstawy.
  - id: kat-beta
    name: Kąt β
    text: Róg przy drugim wierzchołku podstawy.
  - id: kat-gamma
    name: Kąt γ
    text: Róg przy górnym wierzchołku.
  - id: wierzcholki
    name: Wierzchołki
    text: Przeciągaj je – suma kątów się nie zmienia.
  - id: polpelny
    name: Kąt półpełny
    text: Trzy rogi złożone razem – $180^\circ$.
  - id: rownolegla
    name: Prosta równoległa
    text: Prosta przez górny wierzchołek, równoległa do podstawy.
```

Wytnij z kartki dowolny trójkąt, zamaluj jego trzy rogi kolorami, oderwij je i przyłóż wierzchołkami do siebie wzdłuż brzegu linijki. Niezależnie od tego, czy trójkąt był wąski i długi, czy prostokątny – jego trzy rogi **zawsze** złożą się idealnie w kąt półpełny **$180^\circ$**!

Dlaczego tak się dzieje? Jeśli przez górny wierzchołek trójkąta poprowadzimy prostą równoległą do podstawy, to dzięki równym **kątom naprzemianległym** (litera Z!) oba kąty przy podstawie „przenoszą się” obok trzeciego kąta i razem tworzą linię prostą – dokładnie $180^\circ$!

```callout
kind: zapamietaj
title: 'Suma kątów w trójkącie i ważne konsekwencje'
text: |-
  W każdym trójkącie suma miar wszystkich trzech kątów wewnętrznych wynosi **$180^\circ$**:

  $$
  \alpha + \beta + \gamma = 180^\circ
  $$

  Stąd od razu wynikają trzy cenne fakty:
  1. W **trójkącie równobocznym** wszystkie kąty są równe i każdy ma $180^\circ : 3 = \mathbf{60^\circ}$.
  2. W **trójkącie prostokątnym** dwa kąty ostre dają razem dokładnie **$90^\circ$** (bo $180^\circ - 90^\circ = 90^\circ$).
  3. W **trójkącie równoramiennym** **kąty przy podstawie są równe**!
```

### Dwa przypadki w trójkącie równoramiennym

```scene
model: matematyka/rogi-trojkata
title: Trójkąt równoramienny – który kąt znamy?
caption: Suwak zmienia kąt między ramionami. Oba kąty przy podstawie zmieniają się razem i zawsze są równe.
height: 440
params: { figura: trojkat, ksztalt: rownoramienny }
controls:
  - { id: kat, label: Kąt między ramionami, type: slider, min: 10, max: 170, step: 1, value: 40, unit: "°" }
steps:
  - title: 'Przypadek 1: kąt między ramionami'
    text: 'Kąt między ramionami ma $40^\circ$. Na dwa równe kąty przy podstawie zostaje $140^\circ$, czyli po $70^\circ$.'
    state: { kat: 40 }
  - title: 'Przypadek 2: kąt przy podstawie'
    text: 'Kąty przy podstawie mają po $65^\circ$. Między ramionami zostaje $180^\circ - 130^\circ = 50^\circ$.'
    state: { kat: 50 }
  - title: 'Pułapka: 70° może być w dwóch miejscach'
    text: 'Gdy $70^\circ$ leży między ramionami, kąty przy podstawie mają po $55^\circ$. A gdy $70^\circ$ leży przy podstawie – wróć do pierwszego kroku: tam były $70^\circ, 70^\circ, 40^\circ$.'
    state: { kat: 70 }
  - title: Kąt rozwarty – jedno miejsce
    text: 'Kąt $100^\circ$ może leżeć tylko między ramionami: zostaje $80^\circ$, po $40^\circ$ przy podstawie. Dwa kąty po $100^\circ$ dałyby już $200^\circ$.'
    state: { kat: 100 }
  - title: Trójkąt równoboczny
    text: 'Przy $60^\circ$ między ramionami kąty przy podstawie też mają po $60^\circ$ – wszystkie trzy są równe.'
    state: { kat: 60 }
parts:
  - id: kat-gamma
    name: Kąt między ramionami
    text: Ten kąt ustawiasz suwakiem.
  - id: kat-alfa
    name: Kąt przy podstawie (lewy)
    text: Zawsze równy prawemu kątowi przy podstawie.
  - id: kat-beta
    name: Kąt przy podstawie (prawy)
    text: Zawsze równy lewemu kątowi przy podstawie.
```

W zadaniach z trójkątem równoramiennym zawsze sprawdź, **który** kąt podano w treści:

```derivation
title: 'Przykłady – Obliczanie kątów w trójkącie równoramiennym'
idea: 'Suma kątów w każdym trójkącie to $180^\circ$. W trójkącie równoramiennym oba kąty przy podstawie są równe – dlatego wystarczy znać jeden kąt, żeby obliczyć dwa pozostałe.'
parts:
  - label: 'a) Znamy kąt między ramionami: $40^\circ$'
    idea: 'Od $180^\circ$ odejmujemy znany kąt – zostaje suma dwóch równych kątów przy podstawie. Dzielimy ją na pół.'
    steps:
      - eq: '180^\circ - 40^\circ = 140^\circ'
        op: 'Dzielimy przez $2$'
        why: 'Te $140^\circ$ to razem oba kąty przy podstawie, a one są równe – każdy dostaje połowę.'
      - eq: '140^\circ : 2 = 70^\circ'
        note: 'Sprawdzenie: $40^\circ + 70^\circ + 70^\circ = 180^\circ$.'
    final: '\text{kąty: } 40^\circ,\ 70^\circ,\ 70^\circ'
  - label: 'b) Znamy kąt przy podstawie: $65^\circ$'
    idea: 'Drugi kąt przy podstawie też ma $65^\circ$. Liczymy sumę obu i odejmujemy ją od $180^\circ$.'
    steps:
      - eq: '2 \cdot 65^\circ = 130^\circ'
        op: 'Odejmujemy tę sumę od $180^\circ$'
        why: 'Z całych $180^\circ$ zabieramy oba kąty przy podstawie – zostaje dokładnie trzeci kąt, ten między ramionami.'
      - eq: '180^\circ - 130^\circ = 50^\circ'
    final: '\text{kąty: } 65^\circ,\ 65^\circ,\ 50^\circ'
```

```callout
kind: uwaga
title: 'Pułapka dwóch rozwiązań!'
text: |-
  Co zrobić, gdy w zadaniu napisano jedynie: „Jeden z kątów trójkąta równoramiennego ma **$70^\circ$**. Oblicz pozostałe kąty”?
  Ponieważ nie podano, gdzie leży ten kąt, musimy rozpatrzeć **oba przypadki**:
  - jeśli $70^\circ$ to kąt przy podstawie $\to$ kąty wynoszą **$70^\circ, 70^\circ, 40^\circ$**,
  - jeśli $70^\circ$ to kąt między ramionami $\to$ kąty wynoszą **$70^\circ, 55^\circ, 55^\circ$**.

  Uwaga: gdyby podany kąt był rozwarty albo prosty, np. **$100^\circ$**, rozwiązanie jest już tylko **jedno** ($100^\circ, 40^\circ, 40^\circ$), bo dwa kąty po $100^\circ$ dałyby $200^\circ > 180^\circ$!
```

## Poćwicz w praktyce

```order
task: 'Ułóż w prawidłowej kolejności kroki konstrukcji trójkąta o bokach 7 cm, 5 cm i 4 cm.'
items:
  - 'Sprawdzamy nierówność trójkąta: $4 + 5 = 9 > 7$, więc konstrukcja jest możliwa.'
  - 'Rysujemy linijką odcinek $AB$ o długości $7\ \text{cm}$.'
  - 'Rozstawiamy cyrkiel na $5\ \text{cm}$, wbijamy igłę w $A$ i kreślimy łuk.'
  - 'Rozstawiamy cyrkiel na $4\ \text{cm}$, wbijamy igłę w $B$ i przecinamy pierwszy łuk w punkcie $C$.'
  - 'Łączymy linijką punkt $C$ z punktami $A$ i $B$, otrzymując trójkąt $ABC$.'
```

```match
title: 'Połącz dane z właściwym opisem trójkąta'
pairs:
  - { left: 'kąty $60^\circ,\ 60^\circ,\ 60^\circ$', right: 'trójkąt równoboczny i ostrokątny' }
  - { left: 'kąty $90^\circ,\ 45^\circ,\ 45^\circ$', right: 'trójkąt równoramienny i prostokątny' }
  - { left: 'kąty $110^\circ,\ 35^\circ,\ 35^\circ$', right: 'trójkąt równoramienny i rozwartokątny' }
  - { left: 'kąty $90^\circ,\ 60^\circ,\ 30^\circ$', right: 'trójkąt różnoboczny i prostokątny' }
  - { left: 'odcinki $4\ \text{cm},\ 5\ \text{cm},\ 9\ \text{cm}$', right: 'nie tworzą trójkąta ($4 + 5 = 9$)' }
  - { left: 'odcinki $5\ \text{cm},\ 6\ \text{cm},\ 8\ \text{cm}$', right: 'tworzą trójkąt różnoboczny ($5 + 6 > 8$)' }
```

```reveal
title: 'Zadanie 1 – jakiego trzeciego boku brakuje?'
prompt: 'Dwa boki trójkąta mają długości $5\ \text{cm}$ i $9\ \text{cm}$. a) Czy trzeci bok może mieć długość $4\ \text{cm}$? b) Czy trzeci bok może mieć długość $13\ \text{cm}$? c) Podaj najmniejszą i największą możliwą całkowitą długość trzeciego boku (w centymetrach).'
hint: 'Pamiętaj o nierówności trójkąta z obu stron: trzeci bok musi być krótszy niż suma $5 + 9$, ale dłuższy niż różnica $9 - 5$!'
idea: 'Nierówność trójkąta: dwa krótsze boki razem muszą być **dłuższe** od najdłuższego. Gdy ich suma jest tylko równa najdłuższemu, końce spotkają się dopiero na leżąco – zamiast trójkąta wyjdzie odcinek.'
parts:
  - label: 'a) Boki $4\text{ cm}$, $5\text{ cm}$, $9\text{ cm}$'
    idea: 'Dodajemy dwa krótsze odcinki i porównujemy sumę z najdłuższym, $9\text{ cm}$.'
    steps:
      - eq: '4 + 5 = 9'
        note: '**Nie!** Suma dwóch krótszych odcinków jest równa najdłuższemu (a musi być **ostro większa**).'
    final: '4 + 5 = 9 \Rightarrow \text{trójkąta nie ma}'
  - label: 'b) Boki $5\text{ cm}$, $9\text{ cm}$, $13\text{ cm}$'
    idea: 'Dodajemy dwa krótsze boki, $5\text{ cm}$ i $9\text{ cm}$, i porównujemy z najdłuższym, $13\text{ cm}$.'
    steps:
      - eq: '5 + 9 = 14 > 13'
        note: '**Tak!** Suma dwóch krótszych jest większa od najdłuższego, więc trójkąt istnieje. Pozostałych nierówności nie trzeba sprawdzać: najdłuższy bok dodany do dowolnego innego i tak przekracza trzeci.'
    final: '5 + 9 = 14 > 13 \Rightarrow \text{trójkąt istnieje}'
  - label: 'c) Najmniejsza całkowita długość trzeciego boku $c$'
    idea: 'Gdy $c$ jest krótsze od $9\text{ cm}$, najdłuższym bokiem jest $9\text{ cm}$ – więc $c$ razem z $5\text{ cm}$ musi przekroczyć $9\text{ cm}$.'
    steps:
      - eq: 'c + 5 > 9'
        op: 'Odejmujemy $5$ od obu stron nierówności'
        why: 'Jak na wadze: gdy z obu szalek zdejmiemy po tyle samo, cięższa strona dalej jest cięższa – znak $>$ się nie zmienia.'
      - eq: 'c > 4'
        note: 'Najmniejsza liczba całkowita większa od $4$ to **$5$**.'
    final: 'c_{\min} = 5\text{ cm}'
  - label: 'c) Największa całkowita długość trzeciego boku $c$'
    idea: 'Gdy $c$ jest najdłuższym bokiem, musi być krótsze od sumy dwóch pozostałych boków.'
    steps:
      - eq: 'c < 5 + 9'
        op: 'Dodajemy $5 + 9$'
      - eq: 'c < 14'
        note: 'Największa liczba całkowita mniejsza od $14$ to **$13$**.'
    final: 'c_{\max} = 13\text{ cm}'
```

```reveal
title: 'Zadanie 2 – dwa przypadki w trójkącie równoramiennym'
prompt: 'Jeden z kątów trójkąta równoramiennego ma miarę: a) $50^\circ$, b) $114^\circ$. W każdym podpunkcie wyznacz wszystkie możliwe zestawy miar trzech kątów tego trójkąta.'
hint: 'W podpunkcie a sprawdź oba położenia kąta $50^\circ$. W podpunkcie b zastanów się, czy dwa kąty w trójkącie mogą mieć po $114^\circ$.'
idea: 'Suma kątów trójkąta to $180^\circ$, a w trójkącie równoramiennym kąty przy podstawie są równe. Podany kąt może leżeć przy podstawie albo między ramionami – sprawdzamy oba położenia.'
parts:
  - label: 'a) $50^\circ$ to kąt przy podstawie'
    idea: 'Drugi kąt przy podstawie też ma $50^\circ$ – liczymy ich sumę.'
    steps:
      - eq: '2 \cdot 50^\circ = 100^\circ'
        op: 'Odejmujemy tę sumę od $180^\circ$'
        why: 'Z $180^\circ$ zabieramy oba kąty przy podstawie – zostaje kąt między ramionami.'
      - eq: '180^\circ - 100^\circ = 80^\circ'
    final: '\text{kąty: } 50^\circ,\ 50^\circ,\ 80^\circ'
  - label: 'a) $50^\circ$ to kąt między ramionami'
    idea: 'Od $180^\circ$ odejmujemy kąt między ramionami – zostaje suma dwóch równych kątów przy podstawie.'
    steps:
      - eq: '180^\circ - 50^\circ = 130^\circ'
        op: 'Dzielimy wynik przez $2$'
        why: 'Oba kąty przy podstawie są jednakowe, więc każdy to połowa z $130^\circ$.'
      - eq: '130^\circ : 2 = 65^\circ'
    final: '\text{kąty: } 50^\circ,\ 65^\circ,\ 65^\circ'
  - label: 'b) Kąt $114^\circ$'
    idea: 'Kąt $114^\circ$ nie może leżeć przy podstawie: dwa takie kąty dałyby $114^\circ + 114^\circ = 228^\circ > 180^\circ$ – to niemożliwe! Musi więc leżeć między ramionami.'
    steps:
      - eq: '180^\circ - 114^\circ = 66^\circ'
        op: 'Dzielimy pozostałe $66^\circ$ po równo na dwa kąty przy podstawie'
        why: 'Kąty przy podstawie trójkąta równoramiennego mają równe miary.'
      - eq: '66^\circ : 2 = 33^\circ'
    final: '\text{kąty: } 114^\circ,\ 33^\circ,\ 33^\circ'
result: 'W podpunkcie a) są **dwa** możliwe zestawy kątów, a w b) – tylko **jeden**, bo kąt $114^\circ$ mieści się wyłącznie między ramionami.'
```

```reveal
title: 'Zadanie 3 – równanie w trójkącie prostokątnym'
prompt: 'W trójkącie prostokątnym jeden z kątów ostrych jest $2$ razy większy od drugiego kąta ostrego. Oblicz miary wszystkich kątów tego trójkąta.'
hint: 'Dwa kąty ostre w trójkącie prostokątnym dają razem $90^\circ$. Zapisz równanie $x + 2x = 90^\circ$.'
idea: 'Kąt prosty zabiera $90^\circ$ ze $180^\circ$, więc oba kąty ostre dają razem $90^\circ$. Mniejszy kąt ostry oznaczamy przez $x$, większy to $2x$ – stąd równanie.'
steps:
  - eq: 'x + 2x = 90^\circ'
    op: 'Dodajemy wyrazy podobne po lewej stronie'
    why: 'Jeden kąt $x$ i dwa kąty $x$ to razem trzy jednakowe kąty, czyli $3x$.'
  - eq: '3x = 90^\circ'
    op: 'Dzielimy obie strony równania przez $3$'
    why: 'Trzy jednakowe kąty mają razem $90^\circ$, więc jeden z nich to trzecia część tej miary – jak na wadze dzielimy obie szalki na $3$ równe części.'
  - eq: 'x = 30^\circ'
    op: 'Liczymy większy kąt ostry, $2x$'
  - eq: '2 \cdot 30^\circ = 60^\circ'
    note: 'Sprawdzenie sumy wszystkich trzech kątów: $90^\circ + 30^\circ + 60^\circ = 180^\circ$.'
final: '\text{kąty: } 90^\circ,\ 60^\circ,\ 30^\circ'
```

## Sprawdź się

```quiz
title: 'Trójkąty: własności, nierówność i kąty'
questions:
  - question: 'Z którego zestawu trzech odcinków NIE można zbudować trójkąta?'
    options:
      - text: '$3\ \text{cm},\ 6\ \text{cm},\ 10\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm},\ 5\ \text{cm},\ 8\ \text{cm}$'
        feedback: 'Tu $4 + 5 = 9 > 8$, więc taki trójkąt istnieje!'
      - text: '$7\ \text{cm},\ 7\ \text{cm},\ 12\ \text{cm}$'
        feedback: 'Tu $7 + 7 = 14 > 12$, więc można zbudować trójkąt równoramienny.'
      - text: '$5\ \text{cm},\ 5\ \text{cm},\ 5\ \text{cm}$'
        feedback: 'Tu $5 + 5 = 10 > 5$, to trójkąt równoboczny.'
    explanation: 'Dla odcinków $3, 6, 10$ suma dwóch krótszych wynosi $3 + 6 = 9 < 10$, więc nierówność trójkąta nie jest spełniona.'
  - question: 'W trójkącie dwa kąty mają miary $48^\circ$ i $67^\circ$. Jaką miarę ma trzeci kąt i jaki to rodzaj trójkąta ze względu na kąty?'
    options:
      - text: '$65^\circ$, trójkąt ostrokątny'
        correct: true
      - text: '$75^\circ$, trójkąt ostrokątny'
        feedback: 'Sprawdź dodawanie: $48^\circ + 67^\circ = 115^\circ$, a $180^\circ - 115^\circ = 65^\circ$, nie $75^\circ$.'
      - text: '$65^\circ$, trójkąt rozwartokątny'
        feedback: 'Wszystkie trzy kąty ($48^\circ$, $67^\circ$, $65^\circ$) są mniejsze od $90^\circ$, więc trójkąt jest ostrokątny!'
      - text: '$115^\circ$, trójkąt rozwartokątny'
        feedback: '$115^\circ$ to suma dwóch podanych kątów – trzeba ją odjąć od $180^\circ$.'
    explanation: |
      Najpierw obliczamy sumę dwóch znanych kątów:

      $$
      48^\circ + 67^\circ = 115^\circ
      $$

      Odejmujemy wynik od $180^\circ$:

      $$
      180^\circ - 115^\circ = 65^\circ
      $$

      Wszystkie trzy kąty ($48^\circ, 67^\circ, 65^\circ$) są mniejsze od $90^\circ$, więc trójkąt jest **ostrokątny**.
  - question: 'W trójkącie równoramiennym kąt między ramionami ma miarę $36^\circ$. Jaką miarę ma każdy z kątów przy podstawie?'
    options:
      - text: '$72^\circ$'
        correct: true
      - text: '$108^\circ$'
        feedback: 'Gdyby kąty przy podstawie miały po $108^\circ$, sama ich suma dałaby $216^\circ > 180^\circ$!'
      - text: '$144^\circ$'
        feedback: '$144^\circ$ to suma OBU kątów przy podstawie – trzeba ją podzielić przez $2$!'
      - text: '$36^\circ$'
        feedback: 'Kąty przy podstawie są równe sobie, a nie kątowi między ramionami.'
    explanation: |
      Oba kąty przy podstawie mają razem:

      $$
      180^\circ - 36^\circ = 144^\circ
      $$

      Ponieważ są równe, dzielimy sumę przez $2$:

      $$
      144^\circ : 2 = 72^\circ
      $$
  - question: 'Dlaczego w konstrukcji trójkąta o danych bokach $a, b, c$ punkt przecięcia dwóch łuków cyrkla wyznacza szukany trzeci wierzchołek?'
    options:
      - text: 'Bo leży jednocześnie w zadanej odległości od punktu $A$ oraz w zadanej odległości od punktu $B$.'
        correct: true
      - text: 'Bo cyrkiel zawsze odmierza kąty równe $60^\circ$.'
        feedback: 'Kąt $60^\circ$ powstaje tylko wtedy, gdy wszystkie trzy boki są równe (trójkąt równoboczny).'
      - text: 'Bo łuki zawsze przecinają się dokładnie nad środkiem odcinka $AB$.'
        feedback: 'Nad środkiem odcinka $AB$ łuki przecinają się tylko wtedy, gdy oba promienie są równe (trójkąt równoramienny).'
      - text: 'Bo cyrkiel gwarantuje powstanie kąta prostego.'
        feedback: 'Kąt prosty powstaje tylko dla szczególnych trójek długości (np. $3, 4, 5$).'
    explanation: 'Pierwszy łuk to zbiór punktów oddalonych od $A$ o $b$, a drugi to zbiór punktów oddalonych od $B$ o $c$ – ich punkt wspólny spełnia oba warunki naraz.'
  - question: 'Czy istnieje trójkąt, który ma jednocześnie dwa kąty rozwarte?'
    options:
      - text: 'Nie, ponieważ już suma dwóch kątów rozwartych przekracza $180^\circ$.'
        correct: true
      - text: 'Tak, o ile boki są bardzo długie.'
        feedback: 'Długość boków nie zmienia sumy kątów – w każdym trójkącie suma kątów wynosi dokładnie $180^\circ$.'
      - text: 'Tak, jeśli trójkąt jest równoramienny.'
        feedback: 'Każdy kąt rozwarty ma ponad $90^\circ$, więc dwa takie kąty dałyby ponad $180^\circ$, a na trzeci nic by nie zostało!'
      - text: 'Tak, ale tylko wtedy, gdy trzeci kąt jest prosty.'
        feedback: 'Wtedy suma przekroczyłaby aż $270^\circ$!'
    explanation: 'Skoro każdy kąt rozwarty ma więcej niż $90^\circ$, suma dwóch kątów rozwartych jest większa od $180^\circ$, co jest niemożliwe w trójkącie.'
```

## Podsumowanie

- Każdy trójkąt klasyfikujemy podwójnie: ze względu na **boki** (różnoboczny, równoramienny, równoboczny) oraz na **kąty** (ostrokątny, prostokątny, rozwartokątny).
- **Nierówność trójkąta:** trójkąt zbudujesz tylko wtedy, gdy suma dwóch krótszych boków jest **ostro większa** od najdłuższego ($a + b > c$).
- Konstrukcję trójkąta o danych bokach wykonujemy linijką (podstawa) i **cyrklem** (dwa łuki o promieniach równych pozostałym bokom wyznaczają trzeci wierzchołek).
- Suma kątów w każdym trójkącie to **$180^\circ$**; w równobocznym każdy kąt ma $60^\circ$, a w równoramiennym **kąty przy podstawie są równe**.
