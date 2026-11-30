---
title: 'Skąd się biorą wzory na pola trójkątów i czworokątów?'
requirements: ["kl4-6.4.13", "kl4-6.4.14", "kl4-6.4.15"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest wysokość figury i narysujesz ją także poza trójkątem rozwartokątnym,'
  - 'wyprowadzisz wzory na pole równoległoboku, trójkąta, trapezu i rombu z pola prostokąta,'
  - 'obliczysz pole oraz obwód trójkąta, kwadratu, prostokąta, równoległoboku, rombu i trapezu,'
  - 'odróżnisz wysokość od ukośnego boku i nie pomylisz pola z obwodem.'
keywords: [pole wielokąta, obwód, wysokość, prostokąt, równoległobok, trójkąt, trapez, romb, przekątne]
---

## Jedna kartka, nożyczki i pięć wzorów

Wyobraź sobie kartkę papieru w kształcie prostokąta o bokach $6\ \text{cm}$ i $4\ \text{cm}$. Bez wahania potrafisz policzyć jej pole: mieści się na niej $6 \cdot 4 = 24$ kwadraciki o boku $1\ \text{cm}$, więc pole wynosi $24\ \text{cm}^2$.

W szkole często pojawia się pokusa, żeby kolejne wzory na pola – równoległoboku, trójkąta, rombu i trapezu – wkuć jak wierszyk. A to zupełnie niepotrzebne! Wszystkie te wzory wynikają wprost z jednego prostokąta: wystarczy jedno cięcie nożyczkami albo złożenie dwóch identycznych wycinanek. Jeśli zobaczysz, **skąd** bierze się dany wzór, zapamiętasz go na lata, a w razie wątpliwości odtworzysz go w kilka sekund.

## Wysokość – pomiar na prosto, nigdy po skosie

Kiedy u lekarza sprawdzany jest Twój wzrost, stoisz prosto przy miarce – pod kątem prostym do podłogi. Nikt nie mierzy wzrostu, przykładając linijkę skośnie od stóp do ściany! W geometrii obowiązuje dokładnie ta sama zasada.

```callout
kind: definicja
title: Czym jest wysokość figury?
text: |-
  **Wysokość** (zwykle oznaczana literą $h$) to odcinek poprowadzony **pod kątem prostym** ($90^\circ$) od wierzchołka lub górnej podstawy do prostej zawierającej przeciwległy bok (podstawę).

  - W **trójkącie** mamy trzy boki, więc można narysować aż **trzy wysokości** – po jednej do każdego boku.
  - W **równoległoboku** (i **rombie**) wysokość to odległość między parą równoległych boków. Ponieważ są dwie pary równoległych boków, równoległobok ma dwie wysokości (w rombie są one równe).
  - W **trapezie** wysokość to odległość między dwiema równoległymi podstawami.
```

Jak narysować wysokość ekierką? Przyłóż jedną przyprostokątną ekierki do wybranej podstawy i przesuwaj ekierkę tak długo, aż druga przyprostokątna dotknie przeciwległego wierzchołka. Wtedy rysujesz odcinek i zaznaczasz kąt prosty.

```scene
model: matematyka/laboratorium-pol
title: Gdzie pada wysokość trójkąta?
caption: 'Przeciągnij wierzchołek C po przerywanej prostej równoległej do podstawy (albo przesuń suwak). Podstawa jest niebieska, wysokość – fioletowa.'
height: 440
params: { figura: wysokosc, a: 6, h: 4, cmin: -4, cmax: 10 }
controls:
  - { id: c, label: Położenie wierzchołka C, type: slider, min: -4, max: 10, step: 0.5, value: 2 }
  - { id: wszystkie, label: Wszystkie trzy wysokości, type: toggle, value: false }
steps:
  - title: Trójkąt ostrokątny
    text: 'Podstawa ma $6\ \text{cm}$, a wysokość opuszczona z wierzchołka $C$ – $4\ \text{cm}$. Wysokość pada pod kątem prostym i leży wewnątrz trójkąta.'
    state: { c: 2, wszystkie: false, pole: false }
  - title: Trzy wysokości
    text: W trójkącie ostrokątnym wszystkie trzy wysokości – po jednej do każdego boku – mieszczą się w środku.
    focus: inne-wysokosci
    state: { c: 2, wszystkie: true, pole: false }
  - title: Trójkąt prostokątny
    text: 'Gdy kąt przy wierzchołku $A$ jest prosty, wysokość na podstawę pokrywa się z przyprostokątną. Druga przyprostokątna też jest wysokością.'
    state: { c: 0, wszystkie: true, pole: false }
  - title: Trójkąt rozwartokątny
    text: 'Wierzchołek $C$ wyjechał poza podstawę. Przedłużamy podstawę linią przerywaną – wysokość spada na to przedłużenie, poza trójkątem.'
    focus: przedluzenie
    state: { c: -3, wszystkie: true, pole: false }
  - title: Ten sam trawnik
    text: 'Przesuwaj $C$ po przerywanej prostej. Trójkąt się pochyla, ale podstawa i wysokość się nie zmieniają – pole też nie: $6 \cdot 4 : 2 = 12\ \text{cm}^2$.'
    state: { c: 8, wszystkie: false, pole: true }
parts:
  - id: podstawa
    name: Podstawa a
    text: Bok, na który opuszczamy wysokość.
  - id: wysokosc
    name: Wysokość h
    text: Odcinek prostopadły do podstawy (albo jej przedłużenia), poprowadzony z przeciwległego wierzchołka.
  - id: wierzcholek
    name: Wierzchołek C
    text: Przeciągaj go – jeździ po prostej równoległej do podstawy.
  - id: prosta
    name: Prosta równoległa do podstawy
    text: Wszystkie jej punkty są tak samo wysoko nad podstawą.
  - id: przedluzenie
    name: Przedłużenie podstawy
    text: W trójkącie rozwartokątnym wysokość spada właśnie tutaj.
  - id: inne-wysokosci
    name: Pozostałe wysokości
    text: Wysokości opuszczone na dwa pozostałe boki.
```

Ale uwaga – czasami ekierka „wyjedzie” poza bok trójkąta! Dzieje się tak w **trójkącie rozwartokątnym**:

- w **trójkącie ostrokątnym** wszystkie trzy wysokości mieszczą się **wewnątrz** trójkąta,
- w **trójkącie prostokątnym** dwie wysokości pokrywają się z **przyprostokątnymi** (bo one już tworzą kąt prosty!), a tylko trzecia biegnie wewnątrz do przeciwprostokątnej,
- w **trójkącie rozwartokątnym** dwie wysokości leżą **na zewnątrz** trójkąta – przedłużasz przerywaną linią bok przy kącie rozwartym i opuszczasz wysokość na to przedłużenie.

```callout
kind: uwaga
title: Najczęstsza pułapka przy liczeniu pól
text: |-
  Wysokość **musi** tworzyć kąt prosty z tym bokiem, przez który mnożysz!

  Jeśli równoległobok ma boki $10\ \text{cm}$ i $6\ \text{cm}$, a wysokość opuszczona na bok $10\ \text{cm}$ wynosi $5\ \text{cm}$, to jego pole wynosi $10 \cdot 5 = 50\ \text{cm}^2$. Ukośny bok długości $6\ \text{cm}$ przyda się do obliczenia **obwodu**, ale nie jest wysokością!
```

## Skąd biorą się wszystkie wzory na pola?

Przejdź krok po kroku przez pięć figur i przekonaj się, że każda z nich zamienia się w zwykły prostokąt.

```scene
model: matematyka/laboratorium-pol
title: Nożyczki i kopie – skąd się biorą wzory
caption: 'Wybierz figurę i przesuń suwak „Przekształć”: odcięty kawałek przesuwa się, a kopia obraca o pół obrotu. Jedna kratka to 1 cm.'
height: 460
params: { figura: rownoleglobok, a: 6, h: 4, s: 3 }
controls:
  - id: figura
    label: Figura
    type: choice
    value: rownoleglobok
    options:
      - { value: rownoleglobok, label: równoległobok }
      - { value: trojkat, label: trójkąt }
      - { value: trapez, label: trapez }
      - { value: romb, label: romb }
  - { id: ruch, label: Przekształć, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: 'Równoległobok: tniemy wzdłuż wysokości'
    text: 'Równoległobok o boku $a = 6\ \text{cm}$ i wysokości $h = 4\ \text{cm}$. Ukośny bok ma $5\ \text{cm}$, ale do pola nie jest potrzebny.'
    state: { figura: rownoleglobok, a: 6, h: 4, s: 3, ruch: 0 }
  - title: Przekładamy trójkąt
    text: 'Odcięty trójkąt przesuwa się na drugą stronę. Powstaje prostokąt $a \times h$ – to samo pole: $P = a \cdot h = 24\ \text{cm}^2$.'
    focus: kawalek
    state: { figura: rownoleglobok, a: 6, h: 4, s: 3, ruch: 100 }
  - title: 'Trójkąt i jego kopia'
    text: 'Trójkąt o podstawie $6\ \text{cm}$ i wysokości $4\ \text{cm}$. Na nim leży identyczna kopia.'
    state: { figura: trojkat, a: 6, h: 4, c: 2, ruch: 0 }
  - title: Dwa trójkąty = równoległobok
    text: 'Kopia obraca się o pół obrotu wokół środka boku. Razem tworzą równoległobok $6 \cdot 4 = 24$, więc jeden trójkąt to połowa: $P = \frac{a \cdot h}{2} = 12\ \text{cm}^2$.'
    state: { figura: trojkat, a: 6, h: 4, c: 2, ruch: 100 }
  - title: 'Trapez i jego kopia'
    text: 'Trapez równoramienny z przykładu: podstawy $12\ \text{cm}$ i $6\ \text{cm}$, wysokość $4\ \text{cm}$, ramiona po $5\ \text{cm}$.'
    state: { figura: trapez, a: 12, b: 6, h: 4, d: 3, ruch: 0 }
  - title: Dwa trapezy = równoległobok
    text: 'Odwrócona kopia dokłada się ramieniem. Podstawa równoległoboku to $12 + 6 = 18$, pole $18 \cdot 4 = 72$ – a jeden trapez to połowa: $36\ \text{cm}^2$.'
    state: { figura: trapez, a: 12, b: 6, h: 4, d: 3, ruch: 100 }
  - title: 'Romb w ramce'
    text: 'Romb o przekątnych $e = 6\ \text{cm}$ i $f = 4\ \text{cm}$ otaczamy prostokątem $e \times f$. W narożnikach zostają cztery puste trójkąty.'
    state: { figura: romb, e: 6, f: 4, ruch: 0 }
  - title: Romb to połowa ramki
    text: 'Narożne trójkąty obracają się i przykrywają romb dokładnie. Romb zajmuje połowę ramki: $P = \frac{e \cdot f}{2} = \frac{6 \cdot 4}{2} = 12\ \text{cm}^2$.'
    state: { figura: romb, e: 6, f: 4, ruch: 100 }
parts:
  - id: podstawa
    name: Podstawa
    text: Niebieski bok, przez który mnożymy wysokość.
  - id: wysokosc
    name: Wysokość
    text: Fioletowy odcinek prostopadły do podstawy.
  - id: kawalek
    name: Odcięty trójkąt
    text: Kawałek równoległoboku, który przekładamy na drugą stronę.
  - id: kopia
    name: Kopia figury
    text: Taki sam trójkąt albo trapez obrócony o pół obrotu.
  - id: ramka
    name: Ramka rombu
    text: Prostokąt o bokach równych przekątnym rombu.
  - id: narozniki
    name: Narożniki ramki
    text: Cztery trójkąty, które po obróceniu przykrywają romb.
```

```steps
title: Od jednego prostokąta do wszystkich pól wielokątów
steps:
  - icon: '🟦'
    title: 'Prostokąt i kwadrat – nasz punkt startowy'
    text: 'Prostokąt o bokach $a$ i $b$ dzielimy na paski jednostkowe: $P = a \cdot b$. Kwadrat to prostokąt o równych bokach $a$, więc $P = a \cdot a = a^2$.'
  - icon: '✂️'
    title: 'Równoległobok – odetnij i przełóż trójkąt'
    text: 'Przetnij równoległobok nożyczkami wzdłuż wysokości $h$. Odcięty trójkąt prostokątny z lewej strony przesuń na prawą stronę. Powstanie dokładny prostokąt o bokach $a$ i $h$! Pole nie zmieniło się ani o milimetr kwadratowy, więc $P = a \cdot h$.'
  - icon: '🔺'
    title: 'Trójkąt – dokładnie połowa równoległoboku'
    text: 'Wytnij dwa identyczne trójkąty o podstawie $a$ i wysokości $h$. Obróć drugi o pół obrotu i przyłóż do pierwszego wzdłuż boku. Złożysz równoległobok o polu $a \cdot h$. Jeden trójkąt to dokładnie jego połowa, czyli $P = \frac{a \cdot h}{2}$.'
  - icon: '🧩'
    title: 'Trapez – dwa identyczne trapezy tworzą równoległobok'
    text: 'Weź dwa identyczne trapezy o podstawach $a$ i $b$ oraz wysokości $h$. Odwróć drugi trapez „do góry nogami” i przyłóż ramieniem do pierwszego. Powstaje równoległobok o podstawie długości $a + b$ i wysokości $h$, czyli polu $(a + b) \cdot h$. Jeden trapez to połowa tego równoległoboku: $P = \frac{(a + b) \cdot h}{2}$.'
  - icon: '💎'
    title: 'Romb – równoległobok albo połowa prostokąta z przekątnych'
    text: 'Każdy romb jest równoległobokiem, więc działa wzór $P = a \cdot h$. Ale romb ma też prostopadłe przekątne $e$ i $f$. Jeśli otoczysz go prostokątem o bokach $e$ i $f$, przekątne podzielą romb na $4$ trójkąty prostokątne, a w narożnikach prostokąta zostaną $4$ identyczne puste trójkąty. Romb zajmuje więc dokładnie połowę tego prostokąta: $P = \frac{e \cdot f}{2}$.'
done: Rozumiem pochodzenie każdego z pięciu wzorów!
```

Zestawmy teraz wszystkie wzory w jednej przejrzystej tabeli razem z obwodem, żeby zawsze widzieć różnicę między powierzchnią a brzegiem figury.

| Figura | Potrzebne odcinki | Wzór na pole $P$ | Obwód $Obw$ |
|---|---|---|---|
| Prostokąt | boki $a, b$ | $P = a \cdot b$ | $2a + 2b$ |
| Kwadrat | bok $a$ | $P = a^2$ | $4a$ |
| Równoległobok | bok $a$, wysokość $h$ na bok $a$ | $P = a \cdot h$ | $2a + 2b$ |
| Trójkąt | bok $a$, wysokość $h$ na bok $a$ | $P = \frac{a \cdot h}{2}$ | $a + b + c$ |
| Trapez | podstawy $a, b$, wysokość $h$ | $P = \frac{(a + b) \cdot h}{2}$ | $a + b + c + d$ |
| Romb | bok $a$ i wysokość $h$ lub przekątne $e, f$ | $P = a \cdot h$ lub $P = \frac{e \cdot f}{2}$ | $4a$ |

```callout
kind: zapamietaj
title: Skąd w niektórych wzorach bierze się dzielenie przez 2?
text: |-
  Dzielenie przez $2$ pojawia się zawsze tam, gdzie figura jest **połową** większego prostokąta albo równoległoboku:
  - **trójkąt** to połowa równoległoboku: $P = \frac{a \cdot h}{2}$,
  - **trapez** to połowa równoległoboku o podstawie $a + b$: $P = \frac{(a + b) \cdot h}{2}$,
  - **romb** to połowa prostokąta zbudowanego na jego przekątnych: $P = \frac{e \cdot f}{2}$.
```

## Pole a obwód – trawnik czy płot?

**Obwód** wielokąta to łączna długość wszystkich jego boków – czyli płot, którym trzeba ogrodzić działkę. Mierzymy go w jednostkach długości ($\text{mm}, \text{cm}, \text{dm}, \text{m}, \text{km}$). **Pole** to powierzchnia wewnątrz figury – czyli trawnik, który trzeba zasiać. Mierzymy je w jednostkach kwadratowych ($\text{cm}^2, \text{m}^2$ itd.).

```derivation
title: 'Przykład 1 – Obwód i pole równoległoboku'
intro: 'Równoległobok ma boki $a = 10\ \text{cm}$ i $b = 6\ \text{cm}$, a wysokość opuszczona na dłuższy bok wynosi $h = 5\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Zapisujemy obwód równoległoboku'
    text: 'Dodajemy długości wszystkich czterech boków (dwie pary po $10\ \text{cm}$ i po $6\ \text{cm}$).'
    eq: 'Obw = 2 \cdot 10 + 2 \cdot 6'
    op: 'Wykonujemy oba mnożenia'
    why: 'Zgodnie z kolejnością działań najpierw obliczamy $2 \cdot 10 = 20$ oraz $2 \cdot 6 = 12$.'
  - eq: 'Obw = 20 + 12'
    op: 'Dodajemy otrzymane iloczyny'
    why: 'Suma wszystkich boków daje obwód figury w centymetrach.'
  - eq: 'Obw = 32\ \text{cm}'
    op: 'Przechodzimy do obliczenia pola równoległoboku'
    why: 'Wysokość $h = 5\ \text{cm}$ jest opuszczona na dłuższy bok $a = 10\ \text{cm}$, więc ukośnego boku $6\ \text{cm}$ do pola nie używamy.'
  - label: 'Krok 2 – Podstawiamy dane do wzoru na pole'
    text: 'Korzystamy ze wzoru $P = a \cdot h$ dla $a = 10\ \text{cm}$ i $h = 5\ \text{cm}$.'
    eq: 'P = 10 \cdot 5'
    op: 'Mnożymy bok przez opuszczoną na niego wysokość'
    why: 'Otrzymujemy powierzchnię figury w centymetrach kwadratowych.'
  - eq: 'P = 50\ \text{cm}^2'
result: 'Obwód równoległoboku wynosi **$32\ \text{cm}$**, a jego pole to **$50\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 2 – Obwód i pole trapezu równoramiennego'
intro: 'Trapez równoramienny ma podstawy $a = 12\ \text{cm}$ i $b = 6\ \text{cm}$, dwa równe ramiona po $5\ \text{cm}$ oraz wysokość $h = 4\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Obliczamy obwód trapezu'
    text: 'Dodajemy obie podstawy i oba ramiona (wysokość leży wewnątrz figury, więc nie wchodzi do obwodu).'
    eq: 'Obw = 12 + 6 + 5 + 5'
    op: 'Sumujemy długości wszystkich czterech boków'
    why: 'Mamy $12 + 6 = 18$ oraz $5 + 5 = 10$, co razem daje $28\ \text{cm}$.'
  - eq: 'Obw = 28\ \text{cm}'
    op: 'Przechodzimy do obliczenia pola trapezu'
    why: 'Podstawiamy $a = 12\ \text{cm}$, $b = 6\ \text{cm}$ i $h = 4\ \text{cm}$ do wzoru $P = \frac{(a + b) \cdot h}{2}$.'
  - label: 'Krok 2 – Podstawienie do wzoru na pole trapezu'
    eq: 'P = \frac{(12 + 6) \cdot 4}{2}'
    op: 'Najpierw dodajemy podstawy w nawiasie'
    why: 'Działania w nawiasie wykonujemy przed mnożeniem: $12 + 6 = 18$.'
  - eq: 'P = \frac{18 \cdot 4}{2}'
    op: 'Skracamy $4$ z $2$ w mianowniku'
    why: 'Zamiast mnożyć $18 \cdot 4 = 72$ i potem dzielić przez $2$, szybciej podzielić $4 : 2 = 2$ i pomnożyć mniejsze liczby w głowie!'
  - eq: 'P = 18 \cdot 2'
    op: 'Obliczamy iloczyn'
    why: 'Otrzymujemy pole trapezu w centymetrach kwadratowych.'
  - eq: 'P = 36\ \text{cm}^2'
result: 'Obwód trapezu wynosi **$28\ \text{cm}$**, a jego pole to **$36\ \text{cm}^2$**.'
```

```callout
kind: ciekawostka
title: Ten sam trawnik, różne kształty
text: |-
  Przesuwaj w myślach górny wierzchołek trójkąta po prostej równoległej do jego podstawy. Trójkąt będzie się pochylał coraz bardziej, aż stanie się mocno rozwartokątny – jego obwód wyraźnie wzrośnie, ale podstawa $a$ i wysokość $h$ pozostaną takie same. Oznacza to, że **pole trójkąta w ogóle się nie zmieni**!
```

## Poćwicz w praktyce

```match
title: Połącz figurę z jej obrazowym wyjaśnieniem wzoru na pole
pairs:
  - { left: 'Równoległobok ($P = a \cdot h$)', right: 'Odetnij trójkąt wzdłuż wysokości i przełóż na drugą stronę' }
  - { left: 'Trójkąt ($P = \frac{a \cdot h}{2}$)', right: 'Połowa równoległoboku złożonego z dwóch takich samych kopii' }
  - { left: 'Trapez ($P = \frac{(a + b) \cdot h}{2}$)', right: 'Połowa równoległoboku o podstawie równej sumie podstaw' }
  - { left: 'Romb ($P = \frac{e \cdot f}{2}$)', right: 'Połowa prostokąta o bokach równych jego przekątnym' }
```

```reveal
title: Zadanie 1 – trójkąt rozwartokątny i trójkąt prostokątny
prompt: 'Trójkąt rozwartokątny ma podstawę $a = 9\ \text{cm}$, a wysokość opuszczona na przedłużenie tej podstawy wynosi $h = 4\ \text{cm}$. Porównaj jego pole z polem trójkąta prostokątnego o przyprostokątnych $6\ \text{cm}$ i $6\ \text{cm}$.'
hint: 'W trójkącie rozwartokątnym wysokość leży na zewnątrz, ale wzór jest dokładnie taki sam. W trójkącie prostokątnym jedna przyprostokątna jest podstawą, a druga wysokością.'
steps:
  - label: 'Krok 1 – Pole trójkąta rozwartokątnego'
    text: 'Podstawiamy $a = 9\ \text{cm}$ i $h = 4\ \text{cm}$ do wzoru $P = \frac{a \cdot h}{2}$.'
    eq: 'P_1 = \frac{9 \cdot 4}{2}'
    op: 'Obliczamy iloczyn w liczniku'
    why: 'Najpierw wyznaczamy pole całego równoległoboku ($9 \cdot 4 = 36$), a potem weźmiemy jego połowę.'
  - eq: 'P_1 = \frac{36}{2}'
    op: 'Dzielimy przez $2$'
    why: 'Trójkąt to dokładnie połowa równoległoboku o tej samej podstawie i wysokości.'
  - eq: 'P_1 = 18\ \text{cm}^2'
    op: 'Przechodzimy do pola trójkąta prostokątnego'
    why: 'W trójkącie prostokątnym przyprostokątne tworzą kąt prosty, więc jedna jest podstawą, a druga wysokością.'
  - label: 'Krok 2 – Pole trójkąta prostokątnego'
    text: 'Podstawiamy obie przyprostokątne: $a = 6\ \text{cm}$ i $h = 6\ \text{cm}$.'
    eq: 'P_2 = \frac{6 \cdot 6}{2}'
    op: 'Mnożymy w liczniku'
    why: 'Liczymy $6 \cdot 6 = 36$, żeby następnie podzielić wynik przez $2$.'
  - eq: 'P_2 = \frac{36}{2}'
    op: 'Dzielimy przez $2$'
    why: 'Otrzymujemy pole drugiego trójkąta i możemy porównać oba wyniki.'
  - eq: 'P_2 = 18\ \text{cm}^2'
result: 'Oba trójkąty mają **takie samo pole** ($18\ \text{cm}^2$), mimo że mają zupełnie inne kształty!'
```

```reveal
title: Zadanie 2 – płytka w kształcie rombu
prompt: 'Ozdobna płytka ma kształt rombu o boku $5\ \text{cm}$ oraz przekątnych długości $8\ \text{cm}$ i $6\ \text{cm}$. Oblicz obwód i pole tej płytki.'
hint: 'Do obwodu potrzebujesz boku rombu (wszystkie cztery boki są równe), a do pola użyj wzoru z przekątnymi.'
steps:
  - label: 'Krok 1 – Obwód rombu'
    text: 'Wszystkie cztery boki rombu mają tę samą długość $a = 5\ \text{cm}$.'
    eq: 'Obw = 4 \cdot 5\ \text{cm}'
    op: 'Wykonujemy mnożenie'
    why: 'Obwód rombu to czterokrotność długości jednego boku.'
  - eq: 'Obw = 20\ \text{cm}'
    op: 'Obliczamy pole rombu ze wzoru z przekątnymi'
    why: 'Znamy obie przekątne ($e = 8\ \text{cm}$ i $f = 6\ \text{cm}$), więc korzystamy ze wzoru $P = \frac{e \cdot f}{2}$.'
  - label: 'Krok 2 – Pole rombu'
    eq: 'P = \frac{8 \cdot 6}{2}'
    op: 'Mnożymy długości przekątnych w liczniku'
    why: 'Iloczyn $8 \cdot 6 = 48$ daje pole prostokąta opisanego na przekątnych.'
  - eq: 'P = \frac{48}{2}'
    op: 'Dzielimy przez $2$'
    why: 'Romb stanowi dokładnie połowę prostokąta zbudowanego na jego przekątnych.'
  - eq: 'P = 24\ \text{cm}^2'
result: 'Obwód płytki wynosi **$20\ \text{cm}$**, a jej pole to **$24\ \text{cm}^2$**. (Dla dociekliwych: znając pole $24\ \text{cm}^2$ i bok $5\ \text{cm}$, możemy nawet wyznaczyć wysokość rombu: $h = 24 : 5 = 4{,}8\ \text{cm}$!)'
```

```reveal
title: Zadanie 3 – rabata kwiatowa w kształcie trapezu prostokątnego
prompt: 'Rabata ma kształt trapezu prostokątnego o podstawach $7\ \text{m}$ i $4\ \text{m}$. Ramię prostopadłe do podstaw ma długość $4\ \text{m}$, a drugie (ukośne) ramię ma $5\ \text{m}$. Ile metrów obrzeża potrzeba na otoczenie rabaty i jaką powierzchnię zajmują kwiaty?'
hint: 'W trapezie prostokątnym ramię prostopadłe do podstaw jest jednocześnie jego wysokością!'
steps:
  - label: 'Krok 1 – Długość obrzeża (obwód)'
    text: 'Dodajemy obie podstawy ($7\ \text{m}$ i $4\ \text{m}$) oraz oba ramiona ($4\ \text{m}$ i $5\ \text{m}$).'
    eq: 'Obw = 7 + 4 + 4 + 5'
    op: 'Sumujemy długości wszystkich czterech boków'
    why: 'Obrzeże biegnie wzdłuż całego brzegu rabaty, więc potrzebujemy sumy jej boków.'
  - eq: 'Obw = 20\ \text{m}'
    op: 'Przechodzimy do obliczenia powierzchni rabaty (pola)'
    why: 'W trapezie prostokątnym ramię prostopadłe do podstaw ($4\ \text{m}$) jest jednocześnie wysokością $h$.'
  - label: 'Krok 2 – Podstawienie do wzoru na pole trapezu'
    eq: 'P = \frac{(7 + 4) \cdot 4}{2}'
    op: 'Dodajemy podstawy w nawiasie'
    why: 'Najpierw obliczamy sumę podstaw: $7 + 4 = 11$.'
  - eq: 'P = \frac{11 \cdot 4}{2}'
    op: 'Skracamy $4$ z $2$ w mianowniku'
    why: 'Dzielenie $4 : 2 = 2$ pozwala szybko policzyć wynik bez mnożenia większych liczb.'
  - eq: 'P = 11 \cdot 2'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy powierzchnię rabaty w metrach kwadratowych.'
  - eq: 'P = 22\ \text{m}^2'
result: 'Potrzeba **$20\ \text{m}$** obrzeża, a rabata ma pole **$22\ \text{m}^2$**.'
```

## Sprawdź się

```quiz
title: Wysokości i pola wielokątów
questions:
  - question: 'Równoległobok ma boki długości $9\ \text{cm}$ i $6\ \text{cm}$. Wysokość opuszczona na dłuższy bok wynosi $4\ \text{cm}$. Jakie jest pole tego równoległoboku?'
    options:
      - text: '$36\ \text{cm}^2$'
        correct: true
      - text: '$54\ \text{cm}^2$'
        feedback: 'To iloczyn dwóch boków ($9 \cdot 6$). Pole równoległoboku liczymy jako bok razy odpowiadająca mu wysokość!'
      - text: '$24\ \text{cm}^2$'
        feedback: 'Wysokość $4\ \text{cm}$ jest opuszczona na dłuższy bok ($9\ \text{cm}$), a nie na krótszy ($6\ \text{cm}$).'
      - text: '$18\ \text{cm}^2$'
        feedback: 'W równoległoboku nie dzielimy przez $2$ – dzielenie przez $2$ jest w trójkącie.'
    explanation: 'Mnożymy dłuższy bok przez opuszczoną na niego wysokość: $P = 9 \cdot 4 = 36\ \text{cm}^2$.'
  - question: 'Trójkąt prostokątny ma boki długości $6\ \text{cm}$, $8\ \text{cm}$ i $10\ \text{cm}$. Ile wynosi jego pole?'
    options:
      - text: '$24\ \text{cm}^2$'
        correct: true
      - text: '$48\ \text{cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na pole trójkąta!'
      - text: '$30\ \text{cm}^2$'
        feedback: 'Najdłuższy bok ($10\ \text{cm}$) to przeciwprostokątna, a kąt prosty tworzą przyprostokątne $6\ \text{cm}$ i $8\ \text{cm}$.'
      - text: '$40\ \text{cm}^2$'
        feedback: 'Boki $8\ \text{cm}$ i $10\ \text{cm}$ nie są do siebie prostopadłe.'
    explanation: |
      Przyprostokątne ($6\ \text{cm}$ i $8\ \text{cm}$) są do siebie prostopadłe, więc jedna jest podstawą, a druga wysokością:

      $$
      P = \frac{6 \cdot 8}{2}
      $$

      $$
      P = \frac{48}{2} = 24\ \text{cm}^2
      $$
  - question: 'Jakie jest pole rombu o przekątnych długości $10\ \text{cm}$ i $7\ \text{cm}$?'
    options:
      - text: '$35\ \text{cm}^2$'
        correct: true
      - text: '$70\ \text{cm}^2$'
        feedback: '$10 \cdot 7$ to pole całego prostokąta opisanego na przekątnych. Romb to jego połowa!'
      - text: '$17\ \text{cm}^2$'
        feedback: 'Przekątne mnożymy i dzielimy przez $2$, a nie dodajemy.'
      - text: '$34\ \text{cm}^2$'
    explanation: |
      Korzystamy ze wzoru na pole rombu z przekątnymi:

      $$
      P = \frac{e \cdot f}{2}
      $$

      Podstawiamy $e = 10\ \text{cm}$ i $f = 7\ \text{cm}$:

      $$
      P = \frac{10 \cdot 7}{2}
      $$

      $$
      P = \frac{70}{2} = 35\ \text{cm}^2
      $$
  - question: 'Trapez ma podstawy długości $5\ \text{cm}$ i $11\ \text{cm}$ oraz wysokość $6\ \text{cm}$. Jakie jest jego pole?'
    options:
      - text: '$48\ \text{cm}^2$'
        correct: true
      - text: '$96\ \text{cm}^2$'
        feedback: 'To pole dwóch złożonych trapezów (równoległoboku). Podziel wynik przez $2$!'
      - text: '$33\ \text{cm}^2$'
        feedback: 'Sprawdź kolejność działań: najpierw dodaj podstawy $5 + 11 = 16$, dopiero potem pomnóż przez $6$ i podziel przez $2$.'
      - text: '$22\ \text{cm}^2$'
    explanation: |
      Podstawiamy dane do wzoru na pole trapezu:

      $$
      P = \frac{(5 + 11) \cdot 6}{2}
      $$

      Dodajemy podstawy w nawiasie i skracamy $6$ przez $2$:

      $$
      P = \frac{16 \cdot 6}{2}
      $$

      $$
      P = 16 \cdot 3 = 48\ \text{cm}^2
      $$
  - question: 'Gdzie leżą wysokości w trójkącie rozwartokątnym?'
    options:
      - text: 'Jedna leży wewnątrz trójkąta, a dwie na zewnątrz (padają na przedłużenia boków)'
        correct: true
      - text: 'Wszystkie trzy leżą zawsze wewnątrz trójkąta'
        feedback: 'Tak jest tylko w trójkącie ostrokątnym.'
      - text: 'Wszystkie trzy leżą na zewnątrz trójkąta'
        feedback: 'Wysokość poprowadzona z wierzchołka kąta rozwartego zawsze pada do wnętrza najdłuższego boku.'
      - text: 'Trójkąt rozwartokątny ma tylko jedną wysokość'
        feedback: 'Każdy trójkąt ma trzy wysokości – po jednej do każdego z trzech boków.'
    explanation: 'W trójkącie rozwartokątnym wysokość z wierzchołka kąta rozwartego leży wewnątrz, a dwie pozostałe padają na przedłużenia boków przy kącie rozwartym.'
```

## Podsumowanie

- **Wysokość** jest zawsze prostopadła do wybranej podstawy (lub jej przedłużenia – w trójkącie rozwartokątnym dwie wysokości leżą poza figurą).
- Wszystkie wzory na pola wynikają z pola prostokąta $P = a \cdot b$: równoległobok to $P = a \cdot h$, trójkąt to połowa równoległoboku ($P = \frac{a \cdot h}{2}$), trapez to połowa równoległoboku o podstawie $a + b$ ($P = \frac{(a + b) \cdot h}{2}$), a romb to $P = a \cdot h$ lub połowa prostokąta z przekątnych ($P = \frac{e \cdot f}{2}$).
- **Pole** mierzy powierzchnię wewnątrz figury (w jednostkach kwadratowych), a **obwód** to suma długości wszystkich boków na brzegu figury (w jednostkach długości).
- Zawsze sprawdzaj, czy wysokość jest prostopadła dokładnie do tego boku, którego długość podstawiasz do wzoru.
