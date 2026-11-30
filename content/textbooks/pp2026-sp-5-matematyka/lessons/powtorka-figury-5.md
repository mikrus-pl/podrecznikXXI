---
title: 'Powtórka i sprawdzian: kąty, trójkąty i czworokąty'
kind: powtorka
requirements: ["kl4-6.2.3", "kl4-6.4.4", "kl4-6.4.7", "kl4-6.4.8", "kl4-6.4.11", "kl4-6.4.12"]
minutes: 45
status: szkic
goals:
  - powtórzysz najważniejsze własności kątów, trójkątów, czworokątów i osi symetrii w jednym przejrzystym obrazie,
  - rozwiążesz próbny sprawdzian (część testową oraz zadania otwarte z pełnym uzasadnieniem),
  - sprawdzisz, które zagadnienia masz już w małym palcu, a co warto jeszcze poćwiczyć przed sprawdzianem w szkole.
keywords: [powtórka, sprawdzian, kątomierz, kąty przyległe, kąty wierzchołkowe, nierówność trójkąta, suma kątów, równoległobok, romb, trapez, osie symetrii]
---

## Mapa rozdziału

Za Tobą siedem geometrycznych lekcji – od pierwszego przykładania kątomierza aż po symetrię i pułapkę równoległoboku. Przejrzyj mapę całego rozdziału, żeby zobaczyć, jak wszystkie klocki łączą się ze sobą w jedną logiczną całość!

```steps
title: Siedem kroków przez rozdział o kątach i figurach
steps:
  - icon: '📐'
    title: 1. Kątomierz i stopnie
    text: 'Pełny obrót to $360^\circ$, kąt półpełny to $180^\circ$, a prosty to $90^\circ$. Mierząc kątomierzem, zawsze najpierw oceń, czy kąt jest ostry, czy rozwarty, i czytaj ze skali zaczynającej się od **$0^\circ$**!'
  - icon: '✂️'
    title: 2. Pary kątów przy prostych
    text: '**Kąty przyległe** dają razem $180^\circ$, a **kąty wierzchołkowe** są zawsze równe. Gdy dwie proste **równoległe** przecina trzecia, **kąty odpowiadające** i **naprzemianległe** (litera Z!) są równe.'
  - icon: '🔺'
    title: 3. Rodzaje trójkątów i nierówność trójkąta
    text: 'Trójkąty dzielimy według boków (różnoboczny, równoramienny, równoboczny) i kątów (ostrokątny, prostokątny, rozwartokątny). Trójkąt zbudujesz tylko wtedy, gdy **suma dwóch krótszych boków jest ostro większa od najdłuższego**!'
  - icon: '🧩'
    title: 4. Suma kątów w trójkącie = 180°
    text: 'Oderwane trzy rogi każdego trójkąta składają się w kąt półpełny **$180^\circ$**. W trójkącie równobocznym każdy kąt ma $60^\circ$, a w równoramiennym kąty przy podstawie są równe.'
  - icon: '💎'
    title: 5. Równoległobok i romb
    text: 'W równoległoboku przeciwległe boki i kąty są równe, **kąty przy jednym boku dają $180^\circ$**, a przekątne dzielą się na połowy. W **rombie** wszystkie 4 boki są równe, a przekątne są **prostopadłe**. Kwadrat to jednocześnie prostokąt i romb!'
  - icon: '🔷'
    title: 6. Trapez i suma kątów w czworokącie = 360°
    text: 'Trapez ma co najmniej jedną parę boków równoległych, a kąty przy tym samym **ramieniu** dają $180^\circ$. Jedna przekątna tnie każdy czworokąt na dwa trójkąty, więc suma kątów czworokąta to zawsze **$360^\circ$**!'
  - icon: '🦋'
    title: 7. Osie symetrii figur
    text: 'Po złożeniu wzdłuż osi symetrii połówki idealnie się pokrywają. Uwaga na pułapki: ogólny równoległobok ma **0** osi, prostokąt ma **2** (NIE przekątne!), romb ma **2** (przekątne), kwadrat **4**, a koło – nieskończenie wiele.'
done: Mapa gotowa – czas na fiszki i sprawdzian!
```

Dwie sumy kątów i jedna ramka z pinezkami streszczają większość tego rozdziału – przypomnij je sobie w ruchu.

```scene
model: matematyka/rogi-trojkata
title: 'Przypomnij sobie w obrazie: sumy kątów i pochylona ramka'
caption: Przejdź przewodnik, a potem odrywaj rogi suwakiem albo pochylaj ramkę. Liczby przy łukach to miary kątów.
height: 440
params: { figura: trojkat, ksztalt: rownoramienny, kat: 56 }
controls:
  - { id: oderwij, label: Oderwij rogi / przetnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: kat, label: 'Trójkąt: kąt między ramionami', type: slider, min: 10, max: 170, step: 1, value: 56, unit: "°" }
  - { id: pochyl, label: 'Ramka: kąt w lewym dolnym rogu', type: slider, min: 30, max: 150, step: 1, value: 90, unit: "°" }
steps:
  - title: Trójkąt równoramienny
    text: 'Kąty przy podstawie są równe – po $62^\circ$. Ile ma kąt między ramionami?'
    state: { figura: trojkat, ksztalt: rownoramienny, kat: 56, oderwij: 0, suma: false }
  - title: Rogi w kąt półpełny
    text: 'Oderwane rogi składają się w $180^\circ$. Kąt między ramionami to $180^\circ - 2 \cdot 62^\circ = 56^\circ$.'
    focus: polpelny
    state: { figura: trojkat, ksztalt: rownoramienny, kat: 56, oderwij: 100, suma: true }
  - title: Czworokąt to dwa trójkąty
    text: 'Przekątna tnie każdy czworokąt na dwa trójkąty: $180^\circ + 180^\circ = 360^\circ$. Brakujący kąt to $360^\circ$ minus suma trzech znanych.'
    state: { figura: czworokat, ksztalt: dowolny, oderwij: 100, suma: true }
  - title: Równoległobok
    text: 'Pochylamy ramkę do $55^\circ$. Przeciwległe kąty są równe, a kąty przy jednym boku dają $180^\circ$: $55^\circ$, $125^\circ$, $55^\circ$, $125^\circ$.'
    state: { figura: ramka, a: 6, b: 4, pochyl: 55, przekatne: false }
  - title: 'Romb: przekątne pod kątem prostym'
    text: 'Gdy wszystkie słomki są równe, ramka jest rombem. Jego przekątne przecinają się pod kątem prostym – i są osiami symetrii.'
    focus: przekatne
    state: { figura: ramka, a: 5, b: 5, pochyl: 55, przekatne: true }
parts:
  - id: kat-alfa
    name: Kąt przy podstawie
    text: 'W trójkącie równoramiennym oba kąty przy podstawie są równe.'
  - id: kat-gamma
    name: Kąt między ramionami
    text: 'Razem z dwoma kątami przy podstawie daje $180^\circ$.'
  - id: polpelny
    name: Kąt półpełny
    text: 'Trzy oderwane rogi trójkąta układają się wzdłuż prostej: $180^\circ$.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Kształt trójkąta się zmienia, a suma kątów zawsze wynosi $180^\circ$.'
```

## Fiszki przed sprawdzianem

Kliknij każdą fiszkę i sprawdź, czy potrafisz odpowiedzieć bez zaglądania na drugą stronę!

```flashcards
title: Najważniejsze zasady i pułapki rozdziału
cards:
  - { front: 'Jak nie pomylić 60° ze 120° na kątomierzu?', back: 'Najpierw oceń na oko, czy kąt jest ostry (< 90°), czy rozwarty (> 90°), i zawsze czytaj ze skali zaczynającej się od 0° przy przyłożonym ramieniu.' }
  - { front: 'Kąty przyległe a kąty wierzchołkowe', back: 'Kąty przyległe stoją obok siebie wzdłuż jednej prostej i dają w sumie 180°. Kąty wierzchołkowe leżą naprzeciwko siebie i są zawsze równe.' }
  - { front: 'Kiedy kąty odpowiadające i naprzemianległe są równe?', back: 'Wyłącznie wtedy, gdy dwie przecięte proste są do siebie równoległe (a ∥ b)!' }
  - { front: 'Nierówność trójkąta – kiedy 3 odcinki tworzą trójkąt?', back: 'Wtedy i tylko wtedy, gdy suma długości dwóch krótszych odcinków jest OSTRO WIĘKSZA od długości najdłuższego (np. 3 + 4 > 6, ale 2 + 4 = 6 już nie!).' }
  - { front: 'Dlaczego suma kątów czworokąta to 360°?', back: 'Jedna przekątna dzieli każdy czworokąt na dwa trójkąty, a każdy trójkąt ma sumę kątów 180°: 2 · 180° = 360°.' }
  - { front: 'Własności przekątnych w równoległoboku, prostokącie, rombie i kwadracie', back: 'We wszystkich dzielą się na połowy. W prostokącie są równe, w rombie prostopadłe, a w kwadracie i równe, i prostopadłe!' }
  - { front: 'Które kąty trapezu dają zawsze 180°?', back: 'Kąty leżące przy tym samym RAMIENIU trapezu (jeden przy dolnej, drugi przy górnej podstawie).' }
  - { front: 'Ile osi symetrii mają równoległobok ogólny, prostokąt, romb i kwadrat?', back: 'Równoległobok ogólny: 0; prostokąt (niekwadratowy): 2 (przez środki boków); romb (niekwadratowy): 2 (przekątne); kwadrat: 4.' }
```

## Szybkie skojarzenia

```match
title: Połącz pojęcie lub figurę z właściwym faktem
pairs:
  - { left: 'kąt wklęsły dopełniający kąt 70° do pełnego', right: '290° (bo 360° − 70°)' }
  - { left: 'kąty przy podstawie trójkąta równoramiennego o kącie górnym 80°', right: 'po 50° każdy' }
  - { left: 'kąt ostry w trapezie prostokątnym o kącie rozwartym 128°', right: '52° (bo 180° − 128°)' }
  - { left: 'trzy odcinki 5 cm, 5 cm i 10 cm', right: 'nie da się zbudować trójkąta (5 + 5 = 10)' }
  - { left: 'liczba osi symetrii trójkąta równobocznego', right: '3 osie symetrii' }
  - { left: 'każdy kwadrat w rodzinie czworokątów', right: 'jest prostokątem, rombem, równoległobokiem i trapezem' }
```

## Jak korzystać z próbnego sprawdzianu?

Poniżej czeka na Ciebie pełny próbny sprawdzian z całego rozdziału: najpierw **8 pytań testowych**, a potem **3 zadania otwarte**. Przygotuj czystą kartkę, długopis i rozwiąż zadania spokojnie samodzielnie – dokładnie tak jak na lekcji. Dopiero po zapisaniu własnych odpowiedzi sprawdź rozwiązania i zobacz, co jeszcze warto powtórzyć!

## Próbny sprawdzian – część testowa

```quiz
title: Próbny sprawdzian (8 pytań)
questions:
  - question: 'Jaką miarę ma mniejszy kąt między wskazówkami zegara o godzinie 7:00?'
    options:
      - text: '$150^\circ$'
        correct: true
      - text: '$210^\circ$'
        feedback: '$210^\circ$ to większy (wklęsły) kąt po lewej stronie wskazówek – szukamy mniejszego kąta!'
      - text: '$120^\circ$'
        feedback: 'Od godziny 7 do 12 krótszą drogą (przez 8, 9, 10, 11) jest 5 godzinnych odstępów po $30^\circ$.'
      - text: '$140^\circ$'
    explanation: 'Krótsza droga od 7 do 12 to 5 odstępów po $30^\circ$: $5 \cdot 30^\circ = 150^\circ$.'
  - question: 'Dwie proste przecięły się tak, że jeden z powstałych kątów ma miarę $114^\circ$. Jaką miarę ma każdy z dwóch kątów do niego przyległych?'
    options:
      - text: '$66^\circ$'
        correct: true
      - text: '$114^\circ$'
        feedback: '$114^\circ$ ma kąt wierzchołkowy (leżący naprzeciwko), a nie przyległy.'
      - text: '$76^\circ$'
        feedback: 'Sprawdź odejmowanie: $180 - 114 = 66$.'
      - text: '$24^\circ$'
    explanation: 'Suma kątów przyległych wynosi $180^\circ$, więc $180^\circ - 114^\circ = 66^\circ$.'
  - question: 'Z której trójki odcinków MOŻNA zbudować trójkąt?'
    options:
      - text: '6 cm, 7 cm, 12 cm'
        correct: true
      - text: '3 cm, 5 cm, 8 cm'
        feedback: '$3 + 5 = 8$ – krótsze boki położą się płasko na najdłuższym.'
      - text: '4 cm, 4 cm, 9 cm'
        feedback: '$4 + 4 = 8 < 9$ – ramiona się nie sięgną.'
      - text: '2 cm, 10 cm, 7 cm'
        feedback: 'Najdłuższy bok to 10 cm, a suma dwóch krótszych to $2 + 7 = 9 < 10$.'
    explanation: 'Sprawdzamy sumę dwóch krótszych boków: $6 + 7 = 13 > 12$, więc trójkąt istnieje!'
  - question: 'W trójkącie równoramiennym kąt przy podstawie ma $62^\circ$. Jaką miarę ma kąt między ramionami tego trójkąta?'
    options:
      - text: '$56^\circ$'
        correct: true
      - text: '$118^\circ$'
        feedback: 'Pamiętaj, że przy podstawie są DWA równe kąty po $62^\circ$!'
      - text: '$62^\circ$'
        feedback: 'Gdyby trzeci kąt też miał $62^\circ$, suma wyniosłaby $186^\circ$.'
      - text: '$59^\circ$'
        feedback: '$59^\circ$ wyszłoby, gdyby $62^\circ$ było kątem między ramionami – przeczytaj uważnie treść!'
    explanation: |
      Oba kąty przy podstawie mają po $62^\circ$, więc ich suma wynosi:

      $$
      62^\circ + 62^\circ = 124^\circ
      $$

      Odejmujemy tę sumę od sumy kątów w trójkącie ($180^\circ$):

      $$
      180^\circ - 124^\circ = 56^\circ
      $$
  - question: 'Jeden z kątów równoległoboku ma $55^\circ$. Jakie miary mają trzy pozostałe kąty tego równoległoboku?'
    options:
      - text: '$55^\circ, 125^\circ, 125^\circ$'
        correct: true
      - text: '$55^\circ, 55^\circ, 195^\circ$'
        feedback: 'Kąty przy jednym boku równoległoboku sumują się do $180^\circ$, a przeciwległe są równe.'
      - text: '$35^\circ, 125^\circ, 145^\circ$'
      - text: '$55^\circ, 135^\circ, 135^\circ$'
        feedback: 'Sprawdź rachunek: $180 - 55 = 125$, nie $135$.'
    explanation: 'Przeciwległy kąt ma $55^\circ$, a oba sąsiednie po $180^\circ - 55^\circ = 125^\circ$.'
  - question: 'W czworokącie trzy kąty mają miary $92^\circ$, $108^\circ$ i $75^\circ$. Jaką miarę ma czwarty kąt?'
    options:
      - text: '$85^\circ$'
        correct: true
      - text: '$95^\circ$'
        feedback: 'Policz jeszcze raz: $92 + 108 = 200$, $200 + 75 = 275$, a $360 - 275 = 85$.'
      - text: '$75^\circ$'
      - text: '$105^\circ$'
    explanation: |
      Najpierw dodajemy trzy znane kąty czworokąta:

      $$
      92^\circ + 108^\circ + 75^\circ = 275^\circ
      $$

      Odejmujemy tę sumę od sumy wszystkich kątów czworokąta ($360^\circ$):

      $$
      360^\circ - 275^\circ = 85^\circ
      $$
  - question: 'Która z poniższych figur ma DOKŁADNIE JEDNĄ oś symetrii?'
    options:
      - text: 'trapez równoramienny (niebędący prostokątem)'
        correct: true
      - text: 'równoległobok o bokach 4 cm i 6 cm oraz kącie $70^\circ$'
        feedback: 'Taki równoległobok ma ZERO osi symetrii!'
      - text: 'romb o kącie ostrym $60^\circ$'
        feedback: 'Romb ma DWIE osie symetrii (obie przekątne).'
      - text: 'trójkąt równoboczny'
        feedback: 'Trójkąt równoboczny ma aż TRZY osie symetrii.'
    explanation: 'Trapez równoramienny (niebędący prostokątem) ma dokładnie 1 oś symetrii przechodzącą przez środki obu podstaw.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy kwadrat jest jednocześnie rombem i prostokątem.'
        correct: true
      - text: 'Każdy równoległobok jest trapezem.'
        correct: true
      - text: 'Przekątne każdego rombu są prostopadłe i dzielą się na połowy.'
        correct: true
      - text: 'Przekątna każdego równoległoboku jest jego osią symetrii.'
        feedback: 'To fałsz! Przekątna jest osią symetrii w rombie i kwadracie, ale NIE w zwykłym równoległoboku ani zwykłym prostokącie!'
```

## Próbny sprawdzian – zadania otwarte z rozumowaniem

Rozwiąż każde z trzech zadań w zeszycie z pełnymi obliczeniami, a potem porównaj z wzorcowym rozwiązaniem!

```reveal
title: Zadanie otwarte 1 – proste równoległe i trójkąt równoramienny
prompt: 'Dwie proste równoległe $a \parallel b$ przecięto dwiema innymi prostymi tak, że między nimi powstał trójkąt równoramienny $ABC$ o podstawie $AB$ leżącej na prostej $b$ i wierzchołku $C$ na prostej $a$. Jeden z kątów utworzonych przez bok $AC$ z prostą $a$ (naprzemianległy do kąta $\angle CAB$) ma miarę $68^\circ$. Oblicz wszystkie trzy kąty wewnętrzne trójkąta $ABC$.'
hint: 'Najpierw przenieś kąt $68^\circ$ literą Z do wnętrza trójkąta jako kąt przy podstawie $AB$, a potem wykorzystaj własność trójkąta równoramiennego i sumę $180^\circ$!'
steps:
  - label: 'Krok 1 – Kąty przy podstawie $AB$'
    text: 'Ponieważ proste $a$ i $b$ są równoległe, kąt naprzemianległy $\angle CAB$ ma tę samą miarę co podany kąt u góry ($68^\circ$). Trójkąt $ABC$ jest równoramienny o podstawie $AB$, więc drugi kąt przy podstawie jest mu równy.'
    eq: '\angle CAB = 68^\circ \quad \text{oraz} \quad \angle CBA = 68^\circ'
    op: 'Dodajemy oba kąty przy podstawie'
    why: 'Znając sumę dwóch kątów trójkąta, łatwo obliczymy trzeci kąt z sumy $180^\circ$.'
  - label: 'Krok 2 – Suma obu kątów przy podstawie'
    eq: '68^\circ + 68^\circ = 136^\circ'
    op: 'Odejmujemy tę sumę od $180^\circ$'
    why: 'Suma wszystkich trzech kątów wewnętrznych w każdym trójkącie wynosi zawsze $180^\circ$.'
  - label: 'Krok 3 – Kąt przy wierzchołku $C$'
    eq: '\angle ACB = 180^\circ - 136^\circ = 44^\circ'
result: 'Kąty trójkąta $ABC$ mają miary **$68^\circ, 68^\circ, 44^\circ$**.'
```

```reveal
title: Zadanie otwarte 2 – zagadka z obwodem i nierównością trójkąta
prompt: 'Trójkąt równoramienny ma obwód równy 26 cm, a jeden z jego boków ma długość 6 cm. Podaj długości wszystkich trzech boków tego trójkąta. Sprawdź, czy istnieją dwa rozwiązania, czy tylko jedno!'
hint: 'Rozważ dwa przypadki: raz załóż, że 6 cm to podstawa, a drugi raz – że 6 cm to długość każdego z dwóch równych ramion. W obu przypadkach koniecznie sprawdź nierówność trójkąta!'
steps:
  - label: 'Przypadek 1 – Zakładamy, że podstawa ma $6\text{ cm}$'
    text: 'Odejmujemy podstawę od całego obwodu, żeby policzyć łączną długość obu ramion.'
    eq: '26\text{ cm} - 6\text{ cm} = 20\text{ cm}'
    op: 'Dzielimy przez $2$, aby poznać długość każdego ramienia'
    why: 'Oba ramiona trójkąta równoramiennego są jednakowej długości.'
  - label: 'Przypadek 1 – Długość każdego ramienia'
    eq: '20\text{ cm} : 2 = 10\text{ cm}'
    op: 'Sprawdzamy nierówność trójkąta dla boków $6\text{ cm}, 10\text{ cm}, 10\text{ cm}$'
    why: 'Trójkąt istnieje tylko wtedy, gdy suma dwóch krótszych boków jest ostro większa od najdłuższego.'
  - label: 'Przypadek 1 – Test nierówności trójkąta'
    eq: '6 + 10 = 16 > 10'
    note: 'Warunek jest spełniony – trójkąt o bokach **$6\text{ cm}, 10\text{ cm}, 10\text{ cm}$** istnieje!'
    op: 'Sprawdzamy drugi przypadek: każde ramię ma $6\text{ cm}$'
    why: 'Bok $6\text{ cm}$ mógłby też być ramieniem, więc musimy sprawdzić również tę możliwość.'
  - label: 'Przypadek 2 – Długość podstawy przy ramionach $6\text{ cm}$'
    text: 'Odejmujemy oba ramiona od obwodu $26\text{ cm}$.'
    eq: '26\text{ cm} - 6\text{ cm} - 6\text{ cm} = 14\text{ cm}'
    op: 'Sprawdzamy nierówność trójkąta dla boków $6\text{ cm}, 6\text{ cm}, 14\text{ cm}$'
    why: 'Porównujemy sumę dwóch krótszych boków z najdłuższym bokiem ($14\text{ cm}$).'
  - label: 'Przypadek 2 – Test nierówności trójkąta'
    eq: '6 + 6 = 12 < 14'
    note: 'Suma dwóch krótszych boków jest mniejsza od trzeciego – taki trójkąt **NIE istnieje**!'
result: 'Istnieje tylko **jedno** rozwiązanie: boki mają długości **$10\text{ cm}, 10\text{ cm}$ i $6\text{ cm}$**.'
```

```reveal
title: Zadanie otwarte 3 – trapez równoramienny, jego kąty i symetria
prompt: 'W trapezie równoramiennym kąt rozwarty jest dokładnie 3 razy większy od kąta ostrego. a) Oblicz miary wszystkich czterech kątów tego trapezu. b) Ile osi symetrii ma ten trapez i którędy ona przechodzi?'
hint: 'a) Kąt ostry i kąt rozwarty przy tym samym ramieniu trapezu dają razem $180^\circ$. Skoro rozwarty jest 3 razy większy od ostrego, razem składają się z $1 + 3 = 4$ równych części!'
steps:
  - label: 'Podpunkt a) – Suma kątów przy jednym ramieniu trapezu'
    text: 'Kąt ostry ($\alpha$) i kąt rozwarty ($3\alpha$) leżą przy tym samym ramieniu trapezu, więc razem dają $180^\circ$ i tworzą $1 + 3 = 4$ jednakowe części.'
    eq: '\alpha + 3\alpha = 180^\circ'
    op: 'Dzielimy $180^\circ$ przez $4$'
    why: 'Skoro cztery równe części tworzą $180^\circ$, podzielenie przez $4$ daje miarę jednej części, czyli kąta ostrego $\alpha$.'
  - label: 'Podpunkt a) – Miara kąta ostrego'
    eq: '\alpha = 180^\circ : 4 = 45^\circ'
    op: 'Mnożymy kąt ostry przez $3$'
    why: 'Z treści zadania wiemy, że kąt rozwarty jest dokładnie $3$ razy większy od kąta ostrego.'
  - label: 'Podpunkt a) – Miara kąta rozwartego'
    eq: '3 \cdot 45^\circ = 135^\circ'
    note: 'Sprawdzenie sumy kątów czworokąta: $45^\circ + 45^\circ + 135^\circ + 135^\circ = 360^\circ$.'
    op: 'Ustalamy liczbę osi symetrii tego trapezu (podpunkt b)'
    why: 'Liczba osi symetrii trapezu równoramiennego zależy od tego, czy ma on kąty proste (prostokąt ma $2$ osie), czy nie.'
  - label: 'Podpunkt b) – Oś symetrii'
    text: 'Ponieważ kąty ($45^\circ$ i $135^\circ$) nie są proste, ten trapez nie jest prostokątem – ma więc dokładnie **$1$ oś symetrii**, prostopadłą do obu podstaw i przechodzącą dokładnie przez ich środki.'
result: 'a) Kąty trapezu to **$45^\circ, 45^\circ, 135^\circ, 135^\circ$**. b) Trapez ma dokładnie **$1$ oś symetrii** (prostopadłą do obu podstaw, przechodzącą przez ich środki).'
```

## Co warto powtórzyć?

Po sprawdzeniu swoich wyników oceń, nad czym warto jeszcze spędzić 10 minut przed sprawdzianem w klasie:

- Jeśli zdarzyło się pomylić $60^\circ$ ze $120^\circ$ albo kąty przy prostych równoległych – wróć do **lekcji 1 i 2** i przećwicz zasadę zera na kątomierzu oraz szukanie litery Z.
- Jeśli w zadaniach z trójkątem równoramiennym umknął drugi przypadek albo test nierówności trójkąta – przypomnij sobie **lekcje 3 i 4** (zawsze sprawdzaj, czy suma dwóch krótszych boków jest ostro większa od najdłuższego!).
- Jeśli mieszają się własności przekątnych albo relacje typu „czy kwadrat jest rombem” – zajrzyj do tabeli porównawczej z **lekcji 5** i schematu czworokątów z **lekcji 6**.
- Jeśli w pytaniu o osie symetrii przekątna równoległoboku lub prostokąta wydała się osią – wytnij prostokąt i równoległobok z kartki i zrób test składania z **lekcji 7**!
