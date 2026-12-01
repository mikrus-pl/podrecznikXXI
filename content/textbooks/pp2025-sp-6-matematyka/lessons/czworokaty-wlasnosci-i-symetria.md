---
title: "Czworokąty, suma ich kątów i osie symetrii"
requirements: ["kl4-6.IX.4", "kl4-6.IX.5", "kl4-6.XI.1"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i porównasz własności boków, kątów i przekątnych wszystkich podstawowych czworokątów,'
  - 'obliczysz brakujące kąty w dowolnym czworokącie, wykorzystując sumę 360° oraz sumę 180° przy ramieniu trapezu,'
  - 'wskażesz wszystkie osie symetrii każdego czworokąta i wyjaśnisz, kiedy równoległobok nie ma żadnej osi symetrii.'
keywords: [czworokąt, trapez, trapez równoramienny, trapez prostokątny, równoległobok, romb, prostokąt, kwadrat, suma kątów, oś symetrii]
---

## Rodzina czworokątów – od trapezu do kwadratu

Wyobraź sobie rodzinę figur o czterech bokach jak drzewo genealogiczne, w którym młodsze pokolenia dziedziczą wszystkie własności rodziców i dokładają do nich nowe „supermoce”!

```scene
model: matematyka/rogi-trojkata
title: Ramka z czterech słomek
caption: Słomki są połączone pinezkami. Suwak „Pochyl” przekrzywia ramkę – długości boków się nie zmieniają, zmieniają się tylko kąty.
height: 440
params: { figura: ramka }
controls:
  - { id: a, label: Dłuższy bok, type: slider, min: 3, max: 8, step: 1, value: 6, unit: cm }
  - { id: b, label: Krótszy bok, type: slider, min: 2, max: 6, step: 1, value: 4, unit: cm }
  - { id: pochyl, label: Pochyl, type: slider, min: 30, max: 150, step: 1, value: 90, unit: "°" }
  - { id: przekatne, label: Przekątne, type: toggle, value: false }
steps:
  - title: Prostokąt
    text: 'Ramka $6\ \text{cm}$ na $4\ \text{cm}$ z czterema kątami prostymi to **prostokąt**. Ma dwie pary boków równoległych.'
    state: { a: 6, b: 4, pochyl: 90, przekatne: false }
  - title: Przekrzywiamy – równoległobok
    text: 'Pochylamy ramkę do $55^\circ$. Boki zostały te same i nadal są parami równoległe – to **równoległobok**. Kąty przy jednym boku dają $55^\circ + 125^\circ = 180^\circ$, a przeciwległe są równe.'
    state: { a: 6, b: 4, pochyl: 55, przekatne: false }
  - title: Przekątne dzielą się na połowy
    text: W każdym równoległoboku przekątne przecinają się w połowie swojej długości.
    state: { a: 6, b: 4, pochyl: 55, przekatne: true }
  - title: Wszystkie boki równe – romb
    text: 'Bierzemy cztery słomki po $5\ \text{cm}$. Pochylona ramka to **romb**. Jego przekątne są do siebie prostopadłe.'
    state: { a: 5, b: 5, pochyl: 55, przekatne: true }
  - title: Romb z kątami prostymi – kwadrat
    text: 'Prostujemy romb do $90^\circ$. Wszystkie boki równe i wszystkie kąty proste – to **kwadrat**, „król czworokątów”.'
    state: { a: 5, b: 5, pochyl: 90, przekatne: true }
  - title: Twoja kolej
    text: Zmieniaj boki i pochylenie. Nazwa nad ramką zmienia się sama – kiedy pojawia się prostokąt, a kiedy romb?
    state: { a: 7, b: 3, pochyl: 120, przekatne: false }
parts:
  - id: nazwa
    name: Nazwa figury
    text: Scena sama rozpoznaje równoległobok, prostokąt, romb i kwadrat.
  - id: boki
    name: Boki ramki
    text: Długości słomek – pochylanie ich nie zmienia.
  - id: kat-alfa
    name: Kąt przy lewym dolnym rogu
    text: Ustawiasz go suwakiem „Pochyl”.
  - id: przekatne
    name: Przekątne
    text: W równoległoboku dzielą się na połowy, w rombie są prostopadłe.
```

1. **Trapez** ma jedną podstawową cechę: **co najmniej jedną parę boków równoległych** (nazywamy je **podstawami**; pozostałe dwa boki to **ramiona**).
   - Jeśli ramiona są równe (jak np. w dachu domku), mówimy o **trapezie równoramiennym**.
   - Jeśli jedno ramię stoi pionowo pod kątem prostym do obu podstaw, dostajemy **trapez prostokątny**.
2. Jeśli dołożymy drugą parę boków równoległych, powstaje **równoległobok** – ma już **dwie pary** boków równoległych!
3. Z równoległoboku wyrastają dwie specjalizacje:
   - gdy wyprostujemy wszystkie kąty do $90^\circ$ $\to$ powstaje **prostokąt**,
   - gdy zrównamy wszystkie cztery boki $\to$ powstaje **romb**.
4. A gdy połączymy obie supermoce naraz (wszystkie kąty proste I wszystkie boki równe), dostajemy „króla czworokątów” – **kwadrat**!

```callout
kind: zapamietaj
title: 'Kto jest kim w rodzinie czworokątów?'
text: |-
  Ponieważ każda kolejna figura zachowuje własności poprzedniej:
  - **każdy kwadrat** jest jednocześnie prostokątem, rombem, równoległobokiem i trapezem,
  - **każdy prostokąt** i **każdy romb** jest równoległobokiem oraz trapezem,
  - **każdy równoległobok** jest trapezem (bo ma co najmniej jedną parę boków równoległych – ma ich nawet dwie!).

  W drugą stronę to nie działa: nie każdy prostokąt jest kwadratem i nie każdy trapez jest równoległobokiem!
```

## Wielka tabela porównawcza czworokątów

Porównaj w jednym miejscu boki, kąty, przekątne i liczbę osi symetrii najbardziej typowych (ogólnych) przedstawicieli każdej grupy:

| Figura | Boki równoległe i równe | Kąty | Przekątne | Osie symetrii |
| :--- | :--- | :--- | :--- | ---: |
| **Trapez (ogólny)** | $1$ para równoległych (podstawy) | przy tym samym ramieniu dają $180^\circ$ | mogą być różne | $0$ |
| **Trapez prostokątny** | $1$ para równoległych, jedno ramię $\perp$ do podstaw | dwa kąty po $90^\circ$, dwa przy drugim ramieniu dają $180^\circ$ | różne | $0$ |
| **Trapez równoramienny** | $1$ para równoległych, równe ramiona | kąty przy każdej podstawie są równe | równej długości | $1$ |
| **Równoległobok (ogólny)** | $2$ pary równoległych, przeciwległe równe | przeciwległe równe; sąsiednie dają $180^\circ$ | dzielą się na połowy | $0$ |
| **Romb (niekwadratowy)** | $2$ pary równoległych, wszystkie $4$ równe | przeciwległe równe; sąsiednie dają $180^\circ$ | dzielą się na połowy i są **prostopadłe** ($\perp$) | $2$ |
| **Prostokąt (niekwadratowy)** | $2$ pary równoległych, przeciwległe równe | wszystkie $4$ po $90^\circ$ | dzielą się na połowy i są **równe** | $2$ |
| **Kwadrat** | $2$ pary równoległych, wszystkie $4$ równe | wszystkie $4$ po $90^\circ$ | dzielą się na połowy, są **równe i prostopadłe** | $4$ |

## Suma kątów w czworokącie (360°) i kąty przy ramieniu trapezu (180°)

```scene
model: matematyka/rogi-trojkata
title: Kąty czworokąta i trapezu
caption: Przeciągaj wierzchołki. Suwak tnie czworokąt przekątną; w trapezie wybierz parę kątów do podświetlenia.
height: 450
params: { figura: czworokat, katy: { trapez: [68, 65], trapez-rownoramienny: [54, 54], trapez-prostokatny: [90, 38] } }
controls:
  - id: ksztalt
    label: Czworokąt
    type: choice
    value: dowolny
    options:
      - { value: dowolny, label: dowolny }
      - { value: trapez, label: trapez }
      - { value: trapez-rownoramienny, label: trapez równoramienny }
      - { value: trapez-prostokatny, label: trapez prostokątny }
  - { id: oderwij, label: Przetnij przekątną, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: para
    label: Podświetl kąty
    type: choice
    value: brak
    options:
      - { value: brak, label: wszystkie }
      - { value: ramie-lewe, label: przy lewym ramieniu }
      - { value: ramie-prawe, label: przy prawym ramieniu }
      - { value: podstawa, label: przy dolnej podstawie }
steps:
  - title: Dowolny czworokąt
    text: Cztery kąty, każdy inny. Ile dają razem?
    state: { ksztalt: dowolny, oderwij: 0, para: brak, suma: false }
  - title: Jedna przekątna
    text: 'Przekątna rozcina czworokąt na **dwa trójkąty**. W każdym kąty dają $180^\circ$, więc razem $180^\circ + 180^\circ = 360^\circ$.'
    state: { ksztalt: dowolny, oderwij: 100, para: brak, suma: true }
  - title: Trapez – ramię jak sieczna
    text: 'Podstawy trapezu są równoległe, a ramię je przecina – jak sieczna z poprzedniej lekcji. Dwa kąty przy jednym ramieniu dają razem $180^\circ$.'
    state: { ksztalt: trapez, oderwij: 0, para: ramie-lewe }
  - title: Przy drugim ramieniu też
    text: 'To samo działa przy drugim ramieniu – w każdym trapezie.'
    state: { ksztalt: trapez, oderwij: 0, para: ramie-prawe }
  - title: Trapez równoramienny
    text: 'Tu równe są kąty przy **tej samej podstawie** – porównaj liczby na rysunku. Kąty przy górnej podstawie dopełniają je do $180^\circ$, bo leżą przy tym samym ramieniu.'
    state: { ksztalt: trapez-rownoramienny, oderwij: 0, para: podstawa }
  - title: Trapez prostokątny
    text: 'Przy prostopadłym ramieniu są dwa kąty proste ($90^\circ + 90^\circ = 180^\circ$), a przy drugim ramieniu kąt ostry i rozwarty dopełniają się do $180^\circ$.'
    state: { ksztalt: trapez-prostokatny, oderwij: 0, para: ramie-prawe }
parts:
  - id: kat-alfa
    name: Kąt α
    text: Pierwszy z czterech kątów.
  - id: kat-beta
    name: Kąt β
    text: Drugi kąt.
  - id: kat-gamma
    name: Kąt γ
    text: Trzeci kąt.
  - id: kat-delta
    name: Kąt δ
    text: Czwarty kąt.
  - id: przekatna
    name: Przekątna
    text: Dzieli czworokąt na dwa trójkąty.
  - id: podstawy
    name: Podstawy trapezu
    text: Para boków równoległych.
```

Narysuj dowolny czworokąt wypukły i połącz dwa jego przeciwległe wierzchołki jedną **przekątną**. Ta przekątna rozcina czworokąt na dokładnie **dwa trójkąty**! Skoro suma kątów w każdym trójkącie wynosi $180^\circ$, to w każdym czworokącie suma wszystkich czterech kątów wynosi dokładnie:

$$
180^\circ + 180^\circ = 360^\circ
$$

W trapezie podstawy są równoległe, a każde ramię pełni rolę **siecznej** z poprzedniej lekcji! Dzięki równości kątów odpowiadających i własności kątów przyległych wynika stąd błyskawiczna reguła:

```callout
kind: definicja
title: 'Kąty przy ramieniu trapezu i boku równoległoboku'
text: |-
  W każdym **trapezie** suma miar dwóch kątów leżących przy tym samym **ramieniu** wynosi dokładnie **$180^\circ$**.

  W **równoległoboku** i **rombie** obie pary boków są równoległe, więc suma dwóch sąsiednich kątów przy **dowolnym jednym boku** wynosi zawsze **$180^\circ$**, a kąty leżące naprzeciwko siebie są **równe**!
```

Sprawdź, jak łatwo liczy się kąty na trzech przykładach – to te same trapezy, które widać na rysunku powyżej:

```derivation
title: 'Przykłady – brakujące kąty w trzech trapezach'
intro: 'Korzystamy z tego, że przy każdym ramieniu trapezu dwa kąty dają razem $180^\circ$.'
idea: 'Ramię trapezu przecina dwie równoległe podstawy jak sieczna, więc dwa kąty przy jednym ramieniu dopełniają się do $180^\circ$. Brakujący kąt przy ramieniu to $180^\circ$ minus kąt, który znamy.'
parts:
  - label: 'Trapez ogólny: $68^\circ$ i $115^\circ$ przy różnych ramionach'
    idea: 'Znane kąty leżą przy różnych ramionach, więc każdy dopełniamy do $180^\circ$ osobno.'
    steps:
      - eq: '180^\circ - 68^\circ = 112^\circ, \qquad 180^\circ - 115^\circ = 65^\circ'
        op: 'Sprawdzamy sumę czterech kątów'
        why: 'Przekątna dzieli czworokąt na dwa trójkąty, a w każdym suma kątów to $180^\circ$ – razem $360^\circ$. Jeśli wyjdzie $360^\circ$, nie ma pomyłki.'
      - eq: '68^\circ + 112^\circ + 115^\circ + 65^\circ = 360^\circ'
    final: '\text{kąty: } 68^\circ,\ 112^\circ,\ 115^\circ,\ 65^\circ'
  - label: 'Trapez równoramienny: kąt ostry $54^\circ$'
    idea: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe, więc drugi kąt dolny też ma $54^\circ$. Kąty przy górnej podstawie dopełniają $54^\circ$ do $180^\circ$.'
    steps:
      - eq: '180^\circ - 54^\circ = 126^\circ'
    final: '\text{kąty: } 54^\circ,\ 54^\circ,\ 126^\circ,\ 126^\circ'
  - label: 'Trapez prostokątny: kąt ostry $38^\circ$'
    idea: 'Przy ramieniu prostopadłym do podstaw leżą dwa kąty proste po $90^\circ$. Przy drugim ramieniu kąt rozwarty dopełnia $38^\circ$ do $180^\circ$.'
    steps:
      - eq: '180^\circ - 38^\circ = 142^\circ'
    final: '\text{kąty: } 90^\circ,\ 90^\circ,\ 38^\circ,\ 142^\circ'
result: 'Znajomość sumy **$180^\circ$ przy każdym ramieniu** pozwala błyskawicznie uzupełnić kąty każdego trapezu!'
```

## Osie symetrii czworokątów – uwaga na dwie słynne pułapki!

```scene
model: matematyka/skladanie-kartki
title: Zginamy papierowe czworokąty
caption: Wybierz figurę i prostą, a potem zegnij kartkę suwakiem. Różowy kolor pokazuje to, co wystaje albo zostało odsłonięte.
height: 460
controls:
  - id: figura
    label: Figura
    type: choice
    value: prostokat
    options:
      - { value: prostokat, label: prostokąt }
      - { value: rownoleglobok, label: równoległobok }
      - { value: romb, label: romb }
      - { value: kwadrat, label: kwadrat }
      - { value: trapez-rownoramienny, label: trapez równoramienny }
  - { id: linia, label: Numer prostej, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: zgiecie, label: Zegnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Prostokąt przez środki boków
    text: Zginamy prostokąt wzdłuż prostej przez środki dwóch przeciwległych boków. Połówki pokrywają się idealnie – to oś symetrii.
    state: { figura: prostokat, linia: 1, zgiecie: 100 }
  - title: 'Pułapka 2: przekątna prostokąta'
    text: Teraz zginamy po przekątnej. Rogi **wystają** – przekątna podłużnego prostokąta nie jest osią symetrii. Prostokąt ma tylko 2 osie.
    state: { figura: prostokat, linia: 3, zgiecie: 100 }
  - title: 'Pułapka 1: równoległobok po przekątnej'
    text: Przekątna dzieli równoległobok na dwa jednakowe trójkąty, ale po zgięciu ostre i rozwarte rogi się mijają. To nie jest oś symetrii.
    state: { figura: rownoleglobok, linia: 3, zgiecie: 100 }
  - title: Równoległobok przez środki boków
    text: Przez środki boków też się nie udaje. Ogólny równoległobok ma **zero** osi symetrii.
    state: { figura: rownoleglobok, linia: 1, zgiecie: 100 }
  - title: Romb po przekątnej
    text: W rombie jest odwrotnie niż w prostokącie – osiami symetrii są właśnie jego **dwie przekątne**.
    state: { figura: romb, linia: 3, zgiecie: 100 }
  - title: Trapez równoramienny
    text: Trapez równoramienny ma jedną oś – prostą przez środki obu podstaw.
    state: { figura: trapez-rownoramienny, linia: 1, zgiecie: 100 }
  - title: Twoja kolej
    text: Wybierz kwadrat i sprawdź po kolei wszystkie cztery proste. Ile z nich to osie symetrii?
    state: { figura: kwadrat, linia: 1, zgiecie: 0 }
parts:
  - id: kartka
    name: Kartka
    text: Papierowa figura leżąca na stole.
  - id: polowa
    name: Zginana połowa
    text: Ta część obraca się wokół prostej zgięcia.
  - id: zgiecie
    name: Prosta zgięcia
    text: Kandydatka na oś symetrii.
  - id: wystaje
    name: Co wystaje
    text: Różowe miejsca pokazują, że połówki się nie pokrywają.
```

Wytnij figurę z kartki papieru i złóż ją wzdłuż linii prostej. Jeśli obie połówki pokrywają się ze sobą idealnie (żaden róg ani brzeg nie wystaje!), linia zgięcia nazywa się **osią symetrii** figury.

Właśnie na osiach symetrii najczęściej łapie się na sprawdzianach – poznaj dwie największe pułapki!

```callout
kind: uwaga
title: 'Pułapka 1: Kiedy równoległobok NIE ma osi symetrii?'
text: |-
  Wiele osób myśli, że przekątna równoległoboku jest jego osią symetrii, bo dzieli go na dwa identyczne trójkąty. **To nieprawda!**

  Równoległobok o różnych bokach i kątach niebędących prostymi (np. boki $6\ \text{cm}$ i $4\ \text{cm}$, kąt $55^\circ$) ma **ZERO osi symetrii**! Gdy zegniesz papierowy równoległobok po przekątnej, ostre i rozwarte rogi zupełnie się miną – dopiero **obrót** jednej połówki o $180^\circ$ nałożyłby ją na drugą, a oś symetrii wymaga zwykłego złożenia jak kartki w książce!

  Równoległobok zyskuje osie symetrii dopiero wtedy, gdy staje się **prostokątem** ($2$ osie), **rombem** ($2$ osie) albo **kwadratem** ($4$ osie).
```

```callout
kind: uwaga
title: 'Pułapka 2: Przekątna podłużnego prostokąta NIE jest osią symetrii!'
text: |-
  Weź zwykłą prostokątną kartkę z zeszytu i spróbuj złożyć ją dokładnie po przekątnej. Zobaczysz od razu, że przeciwległe rogi **wystają** na zewnątrz!
  - **Prostokąt** (niebędący kwadratem) ma dokładnie **$2$ osie symetrii**: dwie proste przechodzące przez **środki przeciwległych boków**.
  - **Romb** (niebędący kwadratem) ma również **$2$ osie symetrii**, ale u niego są to dokładnie jego **dwie przekątne**!
  - **Kwadrat** łączy obie rodziny, więc ma aż **$4$ osie symetrii**: $2$ przez środki boków + $2$ przekątne.
  - **Trapez równoramienny** (niebędący prostokątem) ma **$1$ oś symetrii**: prostą przechodzącą przez środki obu równoległych podstaw.
```

## Poćwicz w praktyce

```flashcards
title: 'Szybkie fiszki – czworokąty i symetria'
cards:
  - { front: 'Ile wynosi suma kątów w każdym czworokącie wypukłym i dlaczego?', back: 'Zawsze $360^\circ$, ponieważ jedna przekątna dzieli czworokąt na dwa trójkąty ($2 \cdot 180^\circ = 360^\circ$).' }
  - { front: 'Czym różnią się przekątne prostokąta od przekątnych rombu?', back: 'W obu dzielą się na połowy, ale w prostokącie są zawsze równej długości, a w rombie zawsze prostopadłe ($\perp$).' }
  - { front: 'Czy każdy kwadrat jest trapezem?', back: 'Tak! Trapez ma co najmniej jedną parę boków równoległych, a kwadrat ma dwie pary.' }
  - { front: 'Ile osi symetrii ma równoległobok o bokach 7 cm i 4 cm oraz kącie 60°?', back: 'Zero ($0$)! Ogólny równoległobok nie ma ani jednej osi symetrii.' }
  - { front: 'Które dwie proste są osiami symetrii prostokąta 8 cm na 3 cm?', back: 'Dwie proste przechodzące przez środki przeciwległych boków (przekątne NIE są osiami symetrii!).' }
  - { front: 'Które kąty w trapezie zawsze dają razem 180°?', back: 'Dwa kąty leżące przy tym samym RAMIENIU trapezu (jeden przy dolnej, drugi przy górnej podstawie).' }
```

```match
title: 'Połącz figurę z właściwą informacją o jej symetrii lub kątach'
pairs:
  - { left: 'równoległobok o bokach $6\ \text{cm}$ i $4\ \text{cm}$ oraz kącie $55^\circ$', right: '$0$ osi symetrii' }
  - { left: 'trapez równoramienny o podstawach $10\ \text{cm}$ i $6\ \text{cm}$', right: '$1$ oś symetrii' }
  - { left: 'prostokąt o bokach $8\ \text{cm}$ i $3\ \text{cm}$', right: '$2$ osie symetrii przez środki boków' }
  - { left: 'romb o boku $5\ \text{cm}$ i kącie $60^\circ$', right: '$2$ osie symetrii wzdłuż przekątnych' }
  - { left: 'kwadrat o boku $7\ \text{cm}$', right: '$4$ osie symetrii' }
  - { left: 'dowolny czworokąt wypukły', right: 'suma kątów wewnętrznych wynosi $360^\circ$' }
```

```reveal
title: 'Zadanie 1 – kąty w czterech różnych czworokątach'
prompt: 'Oblicz wszystkie brakujące kąty: a) w dowolnym czworokącie trzy kąty mają miary $85^\circ$, $110^\circ$ i $72^\circ$; b) w równoległoboku jeden kąt ma $64^\circ$; c) w trapezie równoramiennym kąt rozwarty ma $123^\circ$; d) w trapezie prostokątnym kąt rozwarty ma $137^\circ$.'
hint: 'W a odejmij sumę trzech kątów od $360^\circ$. W b, c i d wykorzystaj sumę $180^\circ$ przy jednym boku lub ramieniu!'
parts:
  - label: 'a) Dowolny czworokąt'
    idea: 'Suma kątów czworokąta to $360^\circ$ – przekątna dzieli go na dwa trójkąty po $180^\circ$. Czwarty kąt to tyle, ile brakuje trzem znanym kątom do $360^\circ$.'
    steps:
      - eq: '85^\circ + 110^\circ + 72^\circ = 267^\circ'
        op: 'Odejmujemy tę sumę od $360^\circ$'
    final: '360^\circ - 267^\circ = 93^\circ'
  - label: 'b) Równoległobok z kątem $64^\circ$'
    idea: 'W równoległoboku kąt naprzeciwko jest równy, więc też ma $64^\circ$. Dwa kąty przy jednym boku dają razem $180^\circ$, więc sąsiedni kąt dopełnia $64^\circ$ do $180^\circ$.'
    steps:
      - eq: '180^\circ - 64^\circ = 116^\circ'
    final: '\text{kąty: } 64^\circ,\ 116^\circ,\ 64^\circ,\ 116^\circ'
  - label: 'c) Trapez równoramienny z kątem $123^\circ$'
    idea: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe – drugi kąt rozwarty też ma $123^\circ$. Kąt ostry przy tym samym ramieniu dopełnia go do $180^\circ$.'
    steps:
      - eq: '180^\circ - 123^\circ = 57^\circ'
    final: '\text{kąty: } 123^\circ,\ 123^\circ,\ 57^\circ,\ 57^\circ'
  - label: 'd) Trapez prostokątny z kątem $137^\circ$'
    idea: 'Przy ramieniu prostopadłym do podstaw leżą dwa kąty proste. Kąt ostry leży przy drugim ramieniu razem z kątem $137^\circ$, więc dopełnia go do $180^\circ$.'
    steps:
      - eq: '180^\circ - 137^\circ = 43^\circ'
    final: '\text{kąty: } 90^\circ,\ 90^\circ,\ 137^\circ,\ 43^\circ'
```

```reveal
title: 'Zadanie 2 – eksperyment domowy z papierowym równoległobokiem'
prompt: 'Wytnij z kartki w kratkę równoległobok, którego dolna podstawa ma $6$ kratek, wysokość $4$ kratki, a górna podstawa jest przesunięta o $2$ kratki w prawo. Spróbuj złożyć go na pół wzdłuż dowolnej prostej tak, by połówki się pokryły. Dlaczego to się nie udaje, ale po przecięciu wzdłuż przekątnej dwie połówki są jednakowe?'
hint: 'Zwróć uwagę na różnicę między złożeniem (odbiciem lustrzanym) a obrotem figury na stole!'
answer: |-
  Gdy przetniesz równoległobok wzdłuż przekątnej, otrzymasz dwa **przystające** (identyczne) trójkąty – ale żeby nałożyć jeden na drugi, trzeba jeden z nich **obrócić o $180^\circ$** na blacie stołu, a NIE odwracać go na drugą stronę jak przy składaniu kartki!

  Ponieważ oś symetrii polega na odbiciu lustrzanym (złożeniu kartki), ten równoległobok ma **$0$ osi symetrii**.
```

```reveal
title: 'Zadanie 3 – równanie w trapezie równoramiennym'
prompt: 'W trapezie równoramiennym kąt rozwarty jest o $50^\circ$ większy od kąta ostrego. Oblicz miary wszystkich czterech kątów tego trapezu.'
hint: 'Kąt ostry i kąt rozwarty leżą przy tym samym ramieniu trapezu, więc ich suma to $180^\circ$. Zapisz równanie $x + (x + 50^\circ) = 180^\circ$.'
idea: 'Oznaczamy kąt ostry przez $x$, a kąt rozwarty przez $x + 50^\circ$. Oba leżą przy jednym ramieniu trapezu, więc razem dają $180^\circ$ – stąd równanie. Rozwiązujemy je jak na wadze szalkowej: to samo działanie po obu stronach.'
steps:
  - eq: 'x + (x + 50^\circ) = 180^\circ'
    op: 'Łączymy oba $x$ po lewej stronie'
    why: 'Przy dodawaniu nawias można opuścić. Jedno $x$ i drugie $x$ to razem dwa $x$, czyli $2x$.'
  - eq: '2x + 50^\circ = 180^\circ'
    op: 'Odejmujemy $50^\circ$ od obu stron'
    why: 'Zdejmujemy po $50^\circ$ z obu szalek – waga zostaje w równowadze, a po lewej zostaje samo $2x$.'
  - eq: '2x = 130^\circ'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa jednakowe kąty mają razem $130^\circ$, więc jeden ma połowę tego.'
  - eq: 'x = 65^\circ'
    op: 'Obliczamy kąt rozwarty'
    why: 'Kąt rozwarty oznaczyliśmy jako $x + 50^\circ$, więc do $65^\circ$ dodajemy $50^\circ$.'
  - eq: '65^\circ + 50^\circ = 115^\circ'
    note: 'Trapez jest równoramienny, więc kąty przy tej samej podstawie są równe: dwa kąty mają po $65^\circ$, a dwa po $115^\circ$. Sprawdzenie: $65^\circ + 65^\circ + 115^\circ + 115^\circ = 360^\circ$ oraz $115^\circ - 65^\circ = 50^\circ$.'
final: '\text{kąty: } 65^\circ,\ 65^\circ,\ 115^\circ,\ 115^\circ'
```

## Sprawdź się

```quiz
title: 'Czworokąty i ich osie symetrii'
questions:
  - question: 'Które z poniższych zdań jest FAŁSZYWE?'
    options:
      - text: 'Każdy równoległobok ma co najmniej dwie osie symetrii.'
        correct: true
      - text: 'Każdy kwadrat jest rombem.'
        feedback: 'To zdanie jest PRAWDZIWE – kwadrat ma wszystkie cztery boki równe, więc jest szczególnym rombem.'
      - text: 'Przekątne rombu przecinają się pod kątem prostym.'
        feedback: 'To zdanie jest PRAWDZIWE – to jedna z najważniejszych własności rombu.'
      - text: 'W każdym trapezie kąty przy tym samym ramieniu dają w sumie $180^\circ$.'
        feedback: 'To zdanie jest PRAWDZIWE, bo podstawy trapezu są równoległe.'
    explanation: 'Ogólny równoległobok (niebędący prostokątem ani rombem) ma $0$ osi symetrii, więc pierwsze zdanie jest fałszywe!'
  - question: 'W trapezie kąty przy jednym ramieniu mają miary $74^\circ$ i $\alpha$, a przy drugim $128^\circ$ i $\beta$. Ile wynoszą $\alpha$ i $\beta$?'
    options:
      - text: '$\alpha = 106^\circ,\ \beta = 52^\circ$'
        correct: true
      - text: '$\alpha = 116^\circ,\ \beta = 62^\circ$'
        feedback: 'Sprawdź odejmowanie od $180^\circ$: $180^\circ - 74^\circ = 106^\circ$ oraz $180^\circ - 128^\circ = 52^\circ$.'
      - text: '$\alpha = 74^\circ,\ \beta = 128^\circ$'
        feedback: 'Kąty przy tym samym ramieniu nie są równe (chyba że oba mają po $90^\circ$) – ich suma to $180^\circ$!'
      - text: '$\alpha = 52^\circ,\ \beta = 106^\circ$'
        feedback: 'Pomylono kolejność: $\alpha$ leży przy tym samym ramieniu co $74^\circ$, więc $\alpha = 180^\circ - 74^\circ = 106^\circ$.'
    explanation: |
      Kąty przy każdym ramieniu trapezu sumują się do $180^\circ$:

      $$
      \alpha = 180^\circ - 74^\circ = 106^\circ
      $$

      $$
      \beta = 180^\circ - 128^\circ = 52^\circ
      $$
  - question: 'Ile osi symetrii ma prostokąt o bokach $10\ \text{cm}$ i $4\ \text{cm}$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$4$'
        feedback: 'Cztery osie symetrii ma tylko KWADRAT! W prostokącie $10 \times 4$ przekątne nie są osiami symetrii.'
      - text: '$1$'
        feedback: 'Prostokąt można złożyć idealnie na pół zarówno w pionie, jak i w poziomie – to dwie osie.'
      - text: '$0$'
        feedback: 'Zero osi ma ogólny równoległobok, ale prostokąt ma dwie osie przez środki boków!'
    explanation: 'Niekwadratowy prostokąt ma dokładnie $2$ osie symetrii – proste przez środki przeciwległych boków.'
  - question: 'W pewnym czworokącie wszystkie boki mają długość $6\ \text{cm}$, a jeden z kątów ma miarę $75^\circ$. Co to za figura i jakie są miary pozostałych kątów?'
    options:
      - text: 'Romb o kątach $75^\circ,\ 105^\circ,\ 75^\circ,\ 105^\circ$'
        correct: true
      - text: 'Kwadrat o kątach $75^\circ,\ 105^\circ,\ 75^\circ,\ 105^\circ$'
        feedback: 'Kwadrat musi mieć wszystkie kąty równe $90^\circ$! Czworokąt o równych bokach i kącie $75^\circ$ to romb.'
      - text: 'Romb o kątach $75^\circ,\ 75^\circ,\ 75^\circ,\ 135^\circ$'
        feedback: 'W rombie przeciwległe kąty są równe, a sąsiednie dają razem $180^\circ$.'
      - text: 'Trapez równoramienny o kątach $75^\circ,\ 75^\circ,\ 105^\circ,\ 105^\circ$'
        feedback: 'W czworokącie o czterech równych bokach boki przeciwległe są równoległe, więc to romb (kąty równe leżą naprzeciwko siebie!).'
    explanation: 'Cztery równe boki wyznaczają romb. Kąt przeciwległy ma $75^\circ$, a dwa sąsiednie po $180^\circ - 75^\circ = 105^\circ$.'
  - question: 'W której z poniższych figur przekątne są ZAWSZE jednocześnie równe i prostopadłe?'
    options:
      - text: 'W kwadracie'
        correct: true
      - text: 'W każdym prostokącie'
        feedback: 'W podłużnym prostokącie przekątne są równe, ale NIE przecinają się pod kątem prostym.'
      - text: 'W każdym rombie'
        feedback: 'W rombie niebędącym kwadratem przekątne są prostopadłe, ale jedna jest dłuższa od drugiej!'
      - text: 'W każdym trapezie równoramiennym'
        feedback: 'W trapezie równoramiennym przekątne są równe, ale zwykle nie są prostopadłe.'
    explanation: 'Kwadrat dziedziczy równe przekątne po prostokącie i prostopadłe przekątne po rombie!'
```

## Podsumowanie

- Rodzina czworokątów układa się w hierarchię: **trapez $\supset$ równoległobok $\supset$ prostokąt i romb $\supset$ kwadrat** (każdy kwadrat ma wszystkie własności pozostałych figur z tej listy).
- Suma kątów każdego czworokąta wypukłego wynosi **$360^\circ$**, a dwa kąty przy tym samym ramieniu trapezu (lub boku równoległoboku) dają zawsze **$180^\circ$**.
- Liczba osi symetrii: **ogólny równoległobok – $0$**, **trapez równoramienny – $1$**, **prostokąt – $2$** (przez środki boków, NIE przekątne!), **romb – $2$** (przekątne), **kwadrat – $4$**.
