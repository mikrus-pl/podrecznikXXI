---
title: "Wielokąty"
requirements: ["kl4-6.4.5"]
minutes: 45
status: szkic
goals:
  - rozpoznasz wielokąt wśród innych figur i nazwiesz go według liczby boków,
  - wskażesz wierzchołki, boki, kąty wewnętrzne i przekątne wielokąta,
  - policzysz, ile przekątnych ma trójkąt, czworokąt, pięciokąt i sześciokąt.
keywords: [wielokąt, wierzchołek, bok, kąt wielokąta, przekątna, trójkąt, czworokąt, pięciokąt, sześciokąt]
---

## Tablica korkowa Oliwii i Dawida

Oliwia i Dawid wbijają w tablicę korkową kilka kolorowych pinezek i naciągają wokół nich sznurek tak, żeby powstało zamknięte ogrodzenie z prostych odcinków, które nigdzie się ze sobą nie krzyżują. Za pierwszym razem wbijają trzy pinezki – powstaje trójkąt. Dokładają czwartą, piątą, szóstą – figury robią się coraz ciekawsze!

Wszystkie takie kształty w matematyce mają jedną wspólną nazwę: **wielokąty**.

## Co jest wielokątem, a co nim nie jest?

Brzeg wielokąta to **łamana zamknięta**, która nie przecina samej siebie. Żeby figura była wielokątem, musi spełnić dokładnie trzy warunki:

1. Jej brzeg składa się wyłącznie z **odcinków** – żadnych zaokrągleń ani łuków! (Dlatego koło, półkole albo chmurka nie są wielokątami).
2. Brzeg jest całkowicie **zamknięty** – jak płot wokół pastwiska bez żadnej dziury.
3. Odcinki brzegu **nie krzyżują się** ze sobą (kształt ósemki albo kokardki z dwóch trójkątów stykających się czubkami nie jest jednym wielokątem).

```callout
kind: definicja
title: Wielokąt i jego elementy
text: '**Wielokąt** to figura ograniczona łamaną zamkniętą, której odcinki się nie przecinają – **razem z jej wnętrzem**. Odcinki brzegu to **boki**, punkty ich spotkania to **wierzchołki**, a kąty wewnątrz figury przy wierzchołkach to **kąty wielokąta**.'
```

Zbuduj własny wielokąt: zmieniaj liczbę wierzchołków i przeciągaj je palcem albo myszą.

```scene
model: matematyka/wielokaty
title: Pinezki i sznurek
caption: Suwak zmienia liczbę pinezek. Przeciągaj wierzchołki – i spróbuj skrzyżować boki, żeby zobaczyć, co się stanie.
height: 440
params: { tryb: wielokat }
controls:
  - { id: n, label: Liczba wierzchołków, type: slider, min: 3, max: 8, step: 1, value: 3 }
  - id: pokaz
    label: Pokaż
    type: choice
    options: [{ value: nic, label: nic }, { value: boki, label: boki }, { value: wierzcholki, label: wierzchołki }, { value: katy, label: kąty }]
steps:
  - title: Trzy pinezki
    text: 'Trzy pinezki i sznurek dookoła – powstał **trójkąt**. Brzeg to zamknięta łamana z trzech odcinków.'
    state: { n: 3, pokaz: nic }
  - title: Boki
    text: 'Odcinki brzegu to **boki**. Trójkąt ma 3 boki.'
    focus: boki
    state: { n: 3, pokaz: boki }
  - title: Pięć pinezek
    text: 'Dokładamy pinezki: teraz jest ich 5. Policz boki – też 5. To **pięciokąt**.'
    state: { n: 5, pokaz: boki }
  - title: Wierzchołki
    text: 'Punkty, w których spotykają się boki, to **wierzchołki**. Pięciokąt ma 5 wierzchołków: $A$, $B$, $C$, $D$, $E$ – po kolei wzdłuż brzegu.'
    focus: wierzcholki
    state: { n: 5, pokaz: wierzcholki }
  - title: Kąty
    text: 'Przy każdym wierzchołku, po stronie wnętrza, jest **kąt wielokąta**. Boków, wierzchołków i kątów jest zawsze tyle samo.'
    focus: katy
    state: { n: 5, pokaz: katy }
  - title: Wgniecenie
    text: 'Przeciągnij jeden wierzchołek do środka figury. Kąt przy nim zrobi się różowy – to **kąt wklęsły**. Figura nadal jest pięciokątem!'
    state: { n: 5, pokaz: katy }
  - title: Ośmiokąt
    text: 'Osiem wierzchołków – **ośmiokąt**, jak znak STOP. Spróbuj przeciągnąć wierzchołek tak, żeby boki się skrzyżowały: wtedy figura przestaje być wielokątem.'
    state: { n: 8, pokaz: nic }
parts:
  - id: boki
    name: Boki
    text: 'Odcinki tworzące brzeg wielokąta. Nie mogą się krzyżować.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Punkty spotkania sąsiednich boków. Czytamy je po kolei wzdłuż brzegu: $ABCDE$, nie $ACBDE$.'
  - id: katy
    name: Kąty wielokąta
    text: 'Kąty przy wierzchołkach, od strony wnętrza. Różowy łuk to kąt wklęsły – „wgniecenie”.'
  - id: wnetrze
    name: Wnętrze
    text: 'Wielokąt to brzeg **razem z wnętrzem**.'
```

## Jak nazywamy wielokąty?

Zauważ niezwykłą prawidłowość: w każdym wielokącie **liczba boków, liczba wierzchołków i liczba kątów są zawsze sobie równe**! Od tej liczby pochodzi nazwa figury:

- 3 boki – **trójkąt** (to najmniejszy możliwy wielokąt – z dwóch odcinków nie da się zamknąć żadnego ogrodzenia!),
- 4 boki – **czworokąt**,
- 5 boków – **pięciokąt**,
- 6 boków – **sześciokąt**,
- 7 boków – **siedmiokąt**,
- 8 boków – **ośmiokąt** (np. znak drogowy STOP!),
- 10 boków – **dziesięciokąt** i tak dalej – liczba boków może być dowolnie duża.

Gdy oznaczamy wielokąt literami wierzchołków, czytamy je **po kolei wzdłuż brzegu** – w jedną albo w drugą stronę. Czworokąt $ABCD$ możesz więc zapisać też jako $BCDA$ albo $ADCB$, ale **nie** jako $ACBD$ (bo wtedy przeskoczysz na skos przez środek zamiast iść po płocie!).

```callout
kind: uwaga
title: Wielokąt nie musi być „równy”!
text: 'Pięciokąt nie musi wyglądać jak zgrabny domek ani gwiazdka o równych bokach. Może mieć krzywe, różnej długości boki, a nawet „wgniecenie” do środka (czyli kąt wklęsły – jak strzałka w prawo albo grot!). Dopóki brzeg składa się z 5 prostych odcinków bez przecięć, to jest to pełnoprawny **pięciokąt**.'
```

## Przekątne – skróty przez podwórko

Wyobraź sobie, że wielokąt to ogrodzony plac zabaw, a każdy wierzchołek to furtka w płocie. Gdy idziesz od jednej furtki do sąsiedniej furtki wzdłuż ogrodzenia, przechodzisz po **boku**.

Ale co, jeśli chcesz pobiec **na skróty** przez środek placu do furtki, która NIE sąsiaduje z Twoją? Taki prosty skrót to właśnie **przekątna**!

```callout
kind: definicja
title: Przekątna wielokąta
text: '**Przekątna wielokąta** to odcinek łączący dwa **niesąsiednie** wierzchołki tego wielokąta.'
```

Sprawdźmy razem, ile przekątnych mają pierwsze cztery wielokąty! Odsłaniaj kolejne kroki, a odkryjesz sprytny wzór ukryty w liczbach.

```scene
model: matematyka/wielokaty
title: Skróty przez podwórko
caption: Wybierz „przekątne z A”, żeby zobaczyć skróty z jednej furtki, albo „wszystkie przekątne”. Zmieniaj liczbę wierzchołków.
height: 440
params: { tryb: wielokat }
controls:
  - { id: n, label: Liczba wierzchołków, type: slider, min: 3, max: 8, step: 1, value: 4 }
  - id: pokaz
    label: Pokaż
    type: choice
    options: [{ value: z-jednego, label: przekątne z A }, { value: przekatne, label: wszystkie przekątne }]
steps:
  - title: Trójkąt
    text: 'Z wierzchołka $A$ prowadzą tylko boki – do sąsiadów $B$ i $C$. Skrótu nie ma: **0 przekątnych**.'
    state: { n: 3, pokaz: z-jednego }
  - title: Czworokąt – z jednej furtki
    text: 'Z $A$ pomijamy samo $A$ i dwóch sąsiadów (niebieskie boki). Zostaje **1 przekątna**: $AC$.'
    focus: przekatne
    state: { n: 4, pokaz: z-jednego }
  - title: Czworokąt – wszystkie
    text: 'Druga przekątna łączy $B$ i $D$. Razem **2 przekątne**.'
    state: { n: 4, pokaz: przekatne }
  - title: Pięciokąt
    text: 'Z każdego wierzchołka wychodzą $5 - 3 = 2$ przekątne. Razem $5 \cdot 2 : 2 = 5$ – w środku powstaje gwiazda.'
    state: { n: 5, pokaz: przekatne }
  - title: Sześciokąt
    text: 'Z jednego wierzchołka: $6 - 3 = 3$ przekątne.'
    state: { n: 6, pokaz: z-jednego }
  - title: Wszystkie w sześciokącie
    text: 'Każdą przekątną liczymy z obu końców, więc dzielimy przez 2: $6 \cdot 3 : 2 = 9$.'
    state: { n: 6, pokaz: przekatne }
parts:
  - id: przekatne
    name: Przekątne
    text: 'Odcinki łączące **niesąsiednie** wierzchołki – skróty przez środek.'
  - id: boki
    name: Boki
    text: 'Łączą sąsiednie wierzchołki. Niebieskie boki prowadzą od $A$ do jego sąsiadów – tam przekątnych nie ma.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Przeciągnij je – liczba przekątnych się nie zmienia, dopóki figura jest wielokątem.'
```

```steps
title: Liczymy przekątne krok po kroku
steps:
  - icon: 🔺
    text: '**Trójkąt (3 wierzchołki)**: stoisz przy jednym wierzchołku. Oba pozostałe są Twoimi sąsiadami – prowadzą do nich boki. Nie ma dokąd pójść na skróty! Trójkąt ma **0 przekątnych**.'
  - icon: ▱
    text: '**Czworokąt (4 wierzchołki)**: z wierzchołka $A$ pomijasz sam punkt $A$ i dwóch sąsiadów ($B$ i $D$), więc idzie **1 przekątna** ($AC$). Druga łączy $B$ i $D$. Razem **2 przekątne**.'
  - icon: ⬠
    text: '**Pięciokąt (5 wierzchołków)**: z każdego z 5 wierzchołków wychodzą $5 - 3 = 2$ przekątne. Gdyby policzyć $5 \cdot 2 = 10$, każdą przekątną policzylibyśmy **dwa razy** (raz z $A$ do $C$, raz z $C$ do $A$)! Dzielimy na pół: $10 : 2 = \mathbf{5}$ przekątnych (tworzą w środku pięcioramienną gwiazdę!).'
  - icon: ⬡
    text: '**Sześciokąt (6 wierzchołków)**: z każdego z 6 wierzchołków wychodzą $6 - 3 = 3$ przekątne. Liczymy: $6 \cdot 3 = 18$, a ponieważ każdą liczyliśmy z obu końców, dzielimy przez 2: $18 : 2 = \mathbf{9}$ przekątnych.'
  - title: Ciekawy wniosek ze świata inżynierów!
    text: 'Ponieważ trójkąt nie ma przekątnych, nie da się go „zgnieść” na bok bez złamania patyczków. Właśnie dlatego z trójkątów buduje się sztywne ramy rowerów, mosty i wieże dźwigów!'
done: Wzór odkryty!
```

Zobacz zestawienie dla pierwszych pięciu wielokątów:

| wielokąt | liczba boków i wierzchołków | przekątnych z jednego wierzchołka | wszystkich przekątnych |
|---|---|---|---|
| trójkąt | 3 | 0 | **0** |
| czworokąt | 4 | 1 | **2** |
| pięciokąt | 5 | 2 | **5** |
| sześciokąt | 6 | 3 | **9** |
| siedmiokąt | 7 | 4 | **14** |

## Poćwicz i utrwal pojęcia

```match
title: Połącz wielokąt z jego własnością
pairs:
  - { left: 'trójkąt', right: 'jedyny wielokąt, który nie ma żadnej przekątnej' }
  - { left: 'czworokąt', right: 'ma 4 boki i dokładnie 2 przekątne' }
  - { left: 'pięciokąt', right: 'ma tyle samo boków co wszystkich przekątnych (po 5)' }
  - { left: 'sześciokąt', right: 'z jednego wierzchołka można w nim poprowadzić 3 przekątne' }
  - { left: 'ośmiokąt', right: 'ma 8 wierzchołków i 8 boków (kształt znaku STOP)' }
```

```flashcards
title: Słowniczek wielokątów
cards:
  - { front: 'wielokąt', back: 'Figura ograniczona łamaną zamkniętą, której odcinki się nie przecinają – wraz z jej wnętrzem.' }
  - { front: 'boki wielokąta', back: 'Odcinki tworzące brzeg wielokąta.' }
  - { front: 'wierzchołki wielokąta', back: 'Punkty, w których stykają się sąsiednie boki wielokąta.' }
  - { front: 'przekątna wielokąta', back: 'Odcinek łączący dwa niesąsiednie wierzchołki wielokąta.' }
  - { front: 'Ile przekątnych ma trójkąt?', back: 'Zero! Wszystkie wierzchołki trójkąta są ze sobą sąsiednie.' }
  - { front: 'Jak zapisujemy nazwę wielokąta literami?', back: 'Czytamy kolejne wierzchołki po kolei wzdłuż brzegu (np. $ABCD$ albo $ADCB$, ale nie $ACBD$).' }
```

## Zadania z rozumowaniem

```reveal
title: Zadanie 1 – detektyw wielokątów
prompt: 'Oliwia narysowała kształt litery D: jeden pionowy odcinek połączony z półokręgiem. Czy ta figura jest wielokątem? Wyjaśnij krótko dlaczego.'
hint: 'Sprawdź pierwszy warunek definicji wielokąta.'
answer: '**Nie jest wielokątem**, ponieważ jej brzeg zawiera zaokrąglony łuk (półokrąg). Brzeg wielokąta musi składać się wyłącznie z prostych **odcinków**.'
```

```reveal
title: Zadanie 2 – boki i przekątne w pięciokącie
prompt: 'Dany jest pięciokąt $ABCDE$. Wypisz oba boki sąsiednie z bokiem $BC$ oraz wszystkie przekątne wychodzące z wierzchołka $A$.'
hint: 'Wierzchołki leżą po kolei wzdłuż brzegu: $A \to B \to C \to D \to E \to A$. Sąsiedzi wierzchołka $A$ to $B$ i $E$.'
answer: 'Boki sąsiednie z bokiem $BC$ stykają się z nim w punktach $B$ i $C$ – to boki **$AB$** oraz **$CD$**. Z wierzchołka $A$ nie prowadzimy przekątnych do sąsiadów $B$ i $E$, więc przekątne z punktu $A$ to **$AC$** oraz **$AD$**.'
```

```reveal
title: Zadanie 3 – zgadnij, jaki to wielokąt!
prompt: 'Dawid wybrał jeden wierzchołek pewnego wielokąta i poprowadził z niego wszystkie możliwe przekątne. Okazało się, że wyszły dokładnie 4 przekątne. Jaki to wielokąt?'
hint: 'Do których wierzchołków NIE da się poprowadzić przekątnej z wybranego wierzchołka?'
answer: 'Z wybranego wierzchołka nie poprowadzimy przekątnej do niego samego ani do jego 2 sąsiadów (czyli odpadają 3 wierzchołki). Skoro zostały 4 wierzchołki na przekątne, to wszystkich wierzchołków jest $4 + 3 = 7$. To **siedmiokąt**!'
```

## Sprawdź się

```quiz
title: Wielokąty
questions:
  - question: 'Która z podanych figur NIE jest wielokątem?'
    options:
      - text: 'koło'
        correct: true
      - text: 'trójkąt'
        feedback: 'Trójkąt to wielokąt o trzech bokach.'
      - text: 'pięciokąt z jednym kątem wklęsłym'
        feedback: 'Wielokąt może mieć kąt wklęsły, o ile jego brzeg składa się z samych odcinków.'
      - text: 'kwadrat'
        feedback: 'Kwadrat jest czworokątem, czyli wielokątem o czterech bokach.'
    explanation: 'Brzeg koła jest krzywą (okręgiem), a nie łamaną złożoną z odcinków.'
  - question: 'Ile przekątnych ma każdy trójkąt?'
    options:
      - text: '0'
        correct: true
      - text: '1'
        feedback: 'W trójkącie każdy wierzchołek sąsiaduje z obydwoma pozostałymi.'
      - text: '3'
        feedback: 'Trójkąt ma 3 boki, ale nie ma żadnych przekątnych.'
      - text: '2'
  - question: 'Ile wszystkich przekątnych ma pięciokąt?'
    options:
      - text: '5'
        correct: true
      - text: '2'
        feedback: '2 przekątne wychodzą z jednego wierzchołka, a my pytamy o wszystkie przekątne pięciokąta.'
      - text: '10'
        feedback: 'W ten sposób każda przekątna zostałaby policzona dwa razy (z obu końców) – trzeba podzielić przez 2!'
      - text: '3'
    explanation: 'Z każdego z 5 wierzchołków wychodzą po 2 przekątne, a każdą łączymy z obu stron: 5 · 2 : 2 = 5.'
  - question: 'Wierzchołki czworokąta leżą na jego brzegu w kolejności $K, L, M, N$. Które odcinki są jego przekątnymi?'
    options:
      - text: '$KM$ oraz $LN$'
        correct: true
      - text: '$KL$ oraz $MN$'
        feedback: 'To są dwa boki czworokąta, nie przekątne.'
      - text: '$KN$ oraz $LM$'
        feedback: 'To również są boki czworokąta.'
      - text: '$KL, LM, MN, NK$'
        feedback: 'Wymieniono wszystkie cztery boki, ani jednej przekątnej.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy sześciokąt ma dokładnie 6 boków, 6 wierzchołków i 6 kątów.'
        correct: true
      - text: 'Przekątna łączy dwa niesąsiednie wierzchołki wielokąta.'
        correct: true
      - text: 'Istnieje wielokąt o dwóch bokach.'
        feedback: 'Z dwóch odcinków nie można utworzyć zamkniętego brzegu – najmniej boków ma trójkąt (3).'
      - text: 'W czworokącie $ABCD$ odcinki $AC$ i $BD$ są przekątnymi.'
        correct: true
```

## Podsumowanie

- **Wielokąt** to figura ograniczona łamaną zamkniętą bez samoprzecięć (samymi odcinkami) wraz z jej wnętrzem.
- W każdym wielokącie liczba **boków**, **wierzchołków** i **kątów** jest taka sama – i od niej pochodzi nazwa (trójkąt, czworokąt, pięciokąt, sześciokąt…).
- Nazwę wielokąta czytamy literami wierzchołków **po kolei wzdłuż brzegu**.
- **Przekątna** łączy dwa niesąsiednie wierzchołki. Trójkąt ma **0** przekątnych, czworokąt **2**, pięciokąt **5**, a sześciokąt **9**.
