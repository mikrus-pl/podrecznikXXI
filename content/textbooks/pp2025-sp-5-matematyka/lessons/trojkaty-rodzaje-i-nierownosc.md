---
title: 'Trójkąty: rodzaje i kiedy da się zbudować trójkąt'
requirements: ["kl4-6.IX.1", "kl4-6.IX.2"]
minutes: 45
status: szkic
goals:
  - rozpoznasz i nazwiesz trójkąty ze względu na boki (różnoboczny, równoramienny, równoboczny) oraz ze względu na kąty (ostrokątny, prostokątny, rozwartokątny),
  - połączysz obie nazwy i sprawdzisz, które kombinacje istnieją,
  - zastosujesz nierówność trójkąta, aby ocenić, czy z trzech podanych odcinków da się zbudować trójkąt.
keywords: [trójkąt różnoboczny, trójkąt równoramienny, trójkąt równoboczny, trójkąt ostrokątny, trójkąt prostokątny, trójkąt rozwartokątny, nierówność trójkąta]
---

## Słomkowa zagadka Antka i Hani

Antek i Hania budują na lekcji techniki ramkę w kształcie trójkąta ze słomek do napojów. Hania ucięła trzy kawałki o długościach **3 cm, 4 cm i 5 cm** – połączyła ich końce i od razu wyszedł zgrabny trójkąt. Antek uciął słomki **2 cm, 3 cm i 6 cm**, położył najdłuższą na ławce, przyłożył krótsze do jej końców… i kręci głową: „Coś jest nie tak! One w ogóle się nie sięgają!”.

Dlaczego z jednych trzech odcinków powstaje trójkąt, a z innych za nic w świecie nie da się go zamknąć? Zanim poznasz sekret słomek, uporządkujmy cały świat trójkątów!

## Dwa sposoby dzielenia trójkątów

Klocki w pudełku możesz posortować według koloru albo według kształtu. Dokładnie tak samo trójkąty dzielimy na dwa niezależne sposoby: raz patrząc na **długości ich boków**, a drugi raz na **rodzaje ich kątów**.

```callout
kind: definicja
title: Podział trójkątów ze względu na boki
text: '**Trójkąt różnoboczny** ma wszystkie trzy boki różnej długości. **Trójkąt równoramienny** ma co najmniej dwa boki równej długości (nazywamy je **ramionami**, a trzeci bok to **podstawa**). **Trójkąt równoboczny** ma wszystkie trzy boki jednakowej długości – zauważ, że każdy trójkąt równoboczny jest jednocześnie równoramienny!'
```

```callout
kind: definicja
title: Podział trójkątów ze względu na kąty
text: '**Trójkąt ostrokątny** ma wszystkie trzy kąty ostre. **Trójkąt prostokątny** ma jeden kąt prosty ($90^\circ$), a pozostałe dwa kąty ostre – boki tworzące kąt prosty to **przyprostokątne**, a bok naprzeciwko kąta prostego to **przeciwprostokątna** (zawsze najdłuższy bok!). **Trójkąt rozwartokątny** ma jeden kąt rozwarty i dwa kąty ostre.'
```

Zastanów się przez chwilę: **czy trójkąt może mieć dwa kąty proste albo dwa kąty rozwarte?**
Wyobraź sobie, że rysujesz poziomą podstawę, a na obu jej końcach stawiasz boki pod kątem prostym ($90^\circ$). Te dwa boki biegną równolegle w górę jak dwa słupki bramki piłkarskiej – nigdy się nie spotkają, żeby zamknąć trójkąt! A gdyby kąty były rozwarte, boki rozchodziłyby się na zewnątrz jeszcze szerzej! Dlatego każdy trójkąt może mieć **co najwyżej jeden** kąt prosty albo **co najwyżej jeden** kąt rozwarty.

## Dwie nazwy naraz – tabela możliwości

Każdy trójkąt ma zarówno „nazwę bokową”, jak i „nazwę kątową”. Na przykład szkolna duża ekierka z dwoma równymi ramionami to **trójkąt prostokątny równoramienny**! Sprawdź w tabeli, które pary istnieją, a które są niemożliwe:

```scene
model: matematyka/trzy-patyki
title: Dwie nazwy jednego trójkąta
caption: Ustaw trzy boki. Pod rysunkiem zobaczysz nazwę trójkąta ze względu na kąty i ze względu na boki.
height: 430
params: { luki: false, zloz: 100 }
controls:
  - { id: a, label: Bok pierwszy, type: slider, min: 1, max: 10, step: 1, value: 4, unit: cm }
  - { id: b, label: Bok drugi, type: slider, min: 1, max: 10, step: 1, value: 5, unit: cm }
  - { id: c, label: Bok trzeci, type: slider, min: 1, max: 10, step: 1, value: 6, unit: cm }
steps:
  - title: Różnoboczny ostrokątny
    text: 'Boki $4$, $5$ i $6\text{ cm}$ – każdy inny, a wszystkie kąty są ostre.'
    state: { a: 4, b: 5, c: 6, zloz: 100 }
  - title: Różnoboczny prostokątny
    text: 'Boki $3$, $4$ i $5\text{ cm}$. Jeden kąt ma dokładnie $90^\circ$ – leży naprzeciwko najdłuższego boku, czyli przeciwprostokątnej.'
    state: { a: 3, b: 4, c: 5, zloz: 100 }
  - title: Różnoboczny rozwartokątny
    text: 'Boki $4$, $5$ i $8\text{ cm}$. Najdłuższy bok jest tak długi, że kąt naprzeciwko niego musiał się rozewrzeć ponad $90^\circ$.'
    state: { a: 4, b: 5, c: 8, zloz: 100 }
  - title: Równoramienny
    text: 'Boki $5$, $5$ i $4\text{ cm}$ – dwa ramiona równe. Zmień podstawę na $7\text{ cm}$ i $9\text{ cm}$: trójkąt zostaje równoramienny, a z ostrokątnego robi się rozwartokątny.'
    state: { a: 5, b: 5, c: 4, zloz: 100 }
  - title: Równoboczny
    text: 'Trzy boki po $5\text{ cm}$. Wszystkie kąty są równe, więc zawsze ostre – trójkąt równoboczny nie może być prostokątny ani rozwartokątny.'
    state: { a: 5, b: 5, c: 5, zloz: 100 }
parts:
  - id: najdluzszy
    name: Najdłuższy bok
    text: Naprzeciwko niego leży największy kąt trójkąta.
  - id: krotsze
    name: Dwa pozostałe boki
    text: Gdy są równe, trójkąt jest równoramienny.
  - id: rachunek
    name: Nazwa trójkąta
    text: Najpierw nazwa ze względu na kąty, potem ze względu na boki – oraz miary kątów zaokrąglone do całych stopni.
```

| boki / kąty | ostrokątny | prostokątny | rozwartokątny |
|---|---|---|---|
| **różnoboczny** | tak (np. boki 4, 5, 6 cm) | tak (np. boki 3, 4, 5 cm) | tak (np. boki 4, 5, 8 cm) |
| **równoramienny** | tak (np. boki 5, 5, 4 cm) | tak (jak ekierka równoramienna!) | tak (np. boki 4, 4, 7 cm) |
| **równoboczny** | tak (zawsze wszystkie kąty równe!) | **nie** (wszystkie kąty muszą być takie same – nie ma trzech kątów prostych!) | **nie** (nie ma trzech kątów rozwartych!) |

## Sekret słomek Antka: nierówność trójkąta

Wróćmy do słomek Antka o długościach **2 cm, 3 cm i 6 cm**. Dlaczego nie mógł zamknąć trójkąta? Prześledź jego próbę krok po kroku!

```scene
model: matematyka/trzy-patyki
title: Trzy słomki na zawiasach
caption: Najdłuższa słomka zawsze leży na stole. Złap koniec krótszej słomki albo przesuń suwak „Złóż”.
height: 430
controls:
  - { id: a, label: Słomka pierwsza, type: slider, min: 1, max: 10, step: 1, value: 2, unit: cm }
  - { id: b, label: Słomka druga, type: slider, min: 1, max: 10, step: 1, value: 3, unit: cm }
  - { id: c, label: Słomka trzecia, type: slider, min: 1, max: 10, step: 1, value: 6, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Słomki Antka
    text: 'Najdłuższa słomka ($6\text{ cm}$) leży na stole. Dwie krótsze – $2\text{ cm}$ i $3\text{ cm}$ – stoją przy jej końcach jak ramiona na zawiasach. Przerywane łuki pokazują, dokąd sięga koniec każdej z nich.'
    state: { a: 2, b: 3, c: 6, zloz: 0 }
  - title: Składamy ku sobie
    text: 'Pochylamy obie słomki, aż położą się płasko. Sięgają razem tylko $2 + 3 = 5\text{ cm}$. Zostaje luka $1\text{ cm}$ – trójkąta nie będzie.'
    state: { a: 2, b: 3, c: 6, zloz: 100 }
  - title: Słomka dłuższa o centymetr
    text: 'Teraz $2 + 4 = 6\text{ cm}$. Końce się dotykają, ale dopiero wtedy, gdy obie słomki **leżą płasko**. To odcinek, a nie trójkąt.'
    state: { a: 2, b: 4, c: 6, zloz: 100 }
  - title: Jest nadwyżka
    text: 'Słomki $3\text{ cm}$ i $4\text{ cm}$ dają razem $7\text{ cm}$ – więcej niż $6\text{ cm}$. Popatrz na łuki: tym razem się **przecinają** nad podstawą.'
    state: { a: 3, b: 4, c: 6, zloz: 0 }
  - title: Trójkąt!
    text: Składamy. Końce spotykają się w górze, dokładnie tam, gdzie przecinają się łuki. Dzięki nadwyżce powstał trójkąt.
    state: { a: 3, b: 4, c: 6, zloz: 100 }
  - title: Słomki Hani
    text: 'Zestaw $3$, $4$ i $5\text{ cm}$ też się zamyka: $3 + 4 = 7 > 5$. Pod rysunkiem widać nazwę trójkąta i jego kąty.'
    state: { a: 3, b: 4, c: 5, zloz: 100 }
  - title: Twoja kolej
    text: Wymyśl trzy długości, z których **nie da się** zbudować trójkąta, i trzy, z których się da. Za każdym razem najpierw przewidź wynik, potem złóż słomki.
    state: { a: 7, b: 3, c: 9, zloz: 0 }
parts:
  - id: najdluzszy
    name: Najdłuższa słomka
    text: Leży na stole jako podstawa. Z nią porównujemy sumę dwóch pozostałych.
  - id: krotsze
    name: Dwie krótsze słomki
    text: Obracają się na zawiasach. Ich końce możesz złapać i pochylić.
  - id: zawias
    name: Zawiasy
    text: Końce najdłuższej słomki. Krótsze słomki są do nich przypięte, więc ich końce poruszają się po łukach.
  - id: luka
    name: Luka albo styk
    text: Gdy suma krótszych słomek jest za mała, zostaje luka. Gdy jest równa najdłuższej, końce stykają się na płasko.
  - id: rachunek
    name: Porównanie
    text: Suma dwóch krótszych słomek obok długości najdłuższej. Trójkąt powstaje tylko przy znaku „większe”.
```

```steps
title: Dlaczego nie z każdych trzech odcinków powstanie trójkąt?
steps:
  - icon: '📏'
    title: Próba 1 – słomki 2 cm, 3 cm i 6 cm
    text: 'Połóż najdłuższą słomkę (**6 cm**) płasko na stole. Przy jej lewym końcu przyłóż słomkę **2 cm**, a przy prawym końcu słomkę **3 cm** – jak dwa ramiona na zawiasach.'
  - icon: '🚫'
    text: 'Próbuj złożyć oba krótsze ramiona ku sobie, żeby ich końce się dotknęły. Nawet gdy położysz je całkiem płasko na długiej słomce, sięgną razem tylko $2 + 3 = 5\text{ cm}$. Między nimi zostaje pusta luka $1\text{ cm}$ – **trójkąt nie powstanie!**'
  - icon: '➖'
    title: Próba 2 – słomki 2 cm, 4 cm i 6 cm
    text: 'Wydłużamy drugą słomkę do $4\text{ cm}$. Teraz $2 + 4 = 6\text{ cm}$ – końce dotkną się, ale dopiero wtedy, gdy obie słomki **leżą całkiem płasko** na najdłuższej! Nie ma żadnego „daszka” w górę, powstał tylko płaski odcinek. To nadal **nie jest trójkąt**!'
  - icon: '🔺'
    title: Próba 3 – słomki 3 cm, 4 cm i 6 cm
    text: 'Teraz suma dwóch krótszych wynosi $3 + 4 = 7\text{ cm}$, czyli jest **większa** niż najdłuższy bok $6\text{ cm}$! Dzięki tej nadwyżce ramiona unoszą się nad podstawą i spotykają w górze – **mamy piękny trójkąt!**'
done: Teraz wszystko widać jak na dłoni!
```

```callout
kind: zapamietaj
title: Nierówność trójkąta
text: 'Z trzech odcinków da się zbudować trójkąt **wtedy i tylko wtedy**, gdy suma długości **dwóch krótszych** odcinków jest **większa** (ostro większa – nie równa!) od długości **najdłuższego** odcinka. Inaczej: w każdym trójkącie długość każdego boku jest mniejsza od sumy długości dwóch pozostałych boków.'
```

Ta zasada ma też niezwykle znane znaczenie w życiu codziennym: **najkrótsza droga między dwoma punktami to odcinek prosty!** Jeśli idziesz ze sklepu do domu przez plac zabaw (po dwóch bokach trójkąta), zawsze przejdziesz dłuższą drogę niż idąc prosto wzdłuż trzeciego boku.

## Szybkie skojarzenia

```match
title: Połącz opis figury z jej dokładną nazwą
pairs:
  - { left: 'boki 5 cm, 5 cm i 5 cm', right: 'trójkąt równoboczny (zawsze ostrokątny)' }
  - { left: 'boki 6 cm, 6 cm i 9 cm; jeden kąt rozwarty', right: 'trójkąt rozwartokątny równoramienny' }
  - { left: 'boki 3 cm, 4 cm i 5 cm; jeden kąt 90°', right: 'trójkąt prostokątny różnoboczny' }
  - { left: 'boki 4 cm, 5 cm i 10 cm', right: 'taki trójkąt nie istnieje (4 + 5 < 10)' }
  - { left: 'najdłuższy bok w trójkącie prostokątnym', right: 'przeciwprostokątna' }
```

## Zadania z trójkątami i słomkami

Spróbuj rozwiązać każde zadanie samodzielnie, zanim odsłonisz podpowiedź i wynik!

```reveal
title: Zadanie 1 – które zestawy słomek zadziałają?
prompt: 'Sprawdź, z których zestawów trzech odcinków można zbudować trójkąt: a) 5 cm, 7 cm, 11 cm; b) 4 cm, 5 cm, 9 cm; c) 8 cm, 8 cm, 15 cm; d) 6 cm, 13 cm, 6 cm.'
hint: 'W każdym zestawie znajdź najdłuższy bok i porównaj go z sumą dwóch krótszych.'
answer: '**a) TAK**, bo $5 + 7 = 12 > 11$. **b) NIE**, bo $4 + 5 = 9$ (odcinki złożą się na płasko w jeden odcinek). **c) TAK**, bo $8 + 8 = 16 > 15$ (to trójkąt równoramienny). **d) NIE**, bo $6 + 6 = 12 < 13$.'
```

```reveal
title: Zadanie 2 – pułapka z obwodem trójkąta równoramiennego
prompt: 'Trójkąt równoramienny ma dwa boki o długościach 3 cm i 7 cm. Ile wynosi jego obwód?'
hint: 'Uwaga! Sprawdź oba możliwe warianty długości trzeciego boku (3 cm albo 7 cm) za pomocą nierówności trójkąta!'
answer: 'Gdyby trzeci bok miał 3 cm, otrzymalibyśmy boki 3 cm, 3 cm i 7 cm – ale $3 + 3 = 6 < 7$, więc **taki trójkąt nie istnieje**! Dlatego trzeci bok musi mieć 7 cm (boki: 7 cm, 7 cm i 3 cm; sprawdzamy: $7 + 3 = 10 > 7$ – działa!). Obwód wynosi $7 + 7 + 3 = 17\text{ cm}$.'
```

```reveal
title: Zadanie 3 – jaki może być trzeci bok?
prompt: 'Dwa boki trójkąta mają długości 5 cm i 9 cm. Podaj najmniejszą i największą możliwą całkowitą długość (w centymetrach) trzeciego boku.'
hint: 'Zastanów się nad dwoma skrajnymi przypadkami: gdy trzeci bok jest najkrótszy (wtedy $x + 5 > 9$) oraz gdy trzeci bok jest najdłuższy (wtedy $5 + 9 > x$).'
answer: 'Jeśli trzeci bok $x$ jest najkrótszy, musi spełniać warunek $x + 5 > 9$, czyli $x > 4\text{ cm}$ – najmniejsza liczba całkowita to **5 cm**. Jeśli trzeci bok $x$ jest najdłuższy, musi być krótszy od sumy pozostałych: $x < 5 + 9 = 14\text{ cm}$ – największa liczba całkowita to **13 cm**. Trzeci bok może mieć od **5 cm** do **13 cm**.'
```

## Sprawdź się

```quiz
title: Rodzaje trójkątów i nierówność trójkąta
questions:
  - question: 'Z którego zestawu odcinków NIE da się zbudować trójkąta?'
    options:
      - text: '4 cm, 6 cm, 10 cm'
        correct: true
      - text: '4 cm, 6 cm, 9 cm'
        feedback: '$4 + 6 = 10 > 9$, więc trójkąt powstanie.'
      - text: '7 cm, 7 cm, 7 cm'
        feedback: '$7 + 7 = 14 > 7$, to trójkąt równoboczny.'
      - text: '5 cm, 8 cm, 12 cm'
        feedback: '$5 + 8 = 13 > 12$, więc trójkąt powstanie.'
    explanation: 'Dla odcinków 4 cm, 6 cm i 10 cm mamy $4 + 6 = 10$, więc krótsze boki położą się płasko na najdłuższym.'
  - question: 'Jak nazywamy najdłuższy bok w trójkącie prostokątnym?'
    options:
      - text: 'przeciwprostokątna'
        correct: true
      - text: 'przyprostokątna'
        feedback: 'Przyprostokątne to dwa krótsze boki tworzące kąt prosty.'
      - text: 'podstawa'
        feedback: 'Podstawa to nazwa boku w trójkącie równoramiennym (albo dowolnego wybranego boku).'
      - text: 'ramię'
    explanation: 'Bok leżący naprzeciwko kąta prostego nazywamy przeciwprostokątną i jest on zawsze najdłuższy.'
  - question: 'Czy istnieje trójkąt równoboczny prostokątny?'
    options:
      - text: 'Nie, każdy trójkąt równoboczny jest ostrokątny.'
        correct: true
      - text: 'Tak, ma wtedy trzy kąty proste.'
        feedback: 'Żaden trójkąt nie może mieć nawet dwóch kątów prostych!'
      - text: 'Tak, ma jeden kąt prosty i trzy równe boki.'
        feedback: 'W trójkącie prostokątnym przeciwprostokątna jest zawsze dłuższa od przyprostokątnych, więc boki nie mogą być równe.'
      - text: 'Tak, jeśli boki mają po 90 cm.'
    explanation: 'Każdy trójkąt równoboczny ma wszystkie kąty równe i ostre (po $60^\circ$ – przekonasz się o tym w następnej lekcji!).'
  - question: 'Trójkąt równoramienny ma boki długości 4 cm i 9 cm. Jaka jest długość trzeciego boku?'
    options:
      - text: '9 cm'
        correct: true
      - text: '4 cm'
        feedback: 'Sprawdź nierówność trójkąta dla 4 cm, 4 cm i 9 cm: $4 + 4 = 8 < 9$ – to niemożliwe!'
      - text: '5 cm'
        feedback: 'Wtedy wszystkie boki byłyby różne (4, 5, 9), a trójkąt miał być równoramienny.'
      - text: 'Zarówno 4 cm, jak i 9 cm są poprawne.'
    explanation: 'Boki 4, 4, 9 nie spełniają nierówności trójkąta ($4 + 4 < 9$), więc jedyną możliwością są ramiona po 9 cm i podstawa 4 cm.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy trójkąt równoboczny jest jednocześnie trójkątem równoramiennym.'
        correct: true
      - text: 'Istnieje trójkąt prostokątny równoramienny.'
        correct: true
      - text: 'W każdym trójkącie suma dwóch krótszych boków jest większa od najdłuższego boku.'
        correct: true
      - text: 'Trójkąt może mieć dwa kąty rozwarte.'
        feedback: 'Boki przy dwóch kątach rozwartych rozchodziłyby się na zewnątrz i nigdy nie utworzyłyby trójkąta.'
```

## Podsumowanie

- Trójkąty dzielimy ze względu na **boki** (różnoboczny, równoramienny, równoboczny) oraz ze względu na **kąty** (ostrokątny, prostokątny, rozwartokątny).
- Każdy trójkąt równoboczny jest równoramienny i ostrokątny. W trójkącie prostokątnym boki przy kącie prostym to **przyprostokątne**, a najdłuższy bok naprzeciwko to **przeciwprostokątna**.
- **Nierówność trójkąta**: z trzech odcinków zbudujesz trójkąt wtedy i tylko wtedy, gdy suma dwóch krótszych odcinków jest **ostro większa** od najdłuższego odcinka.
