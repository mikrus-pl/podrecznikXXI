---
title: "Równoległobok i romb"
requirements: ["kl4-6.4.11", "kl4-6.4.15"]
minutes: 45
status: szkic
goals:
  - rozpoznasz równoległobok i romb oraz wymienisz ich własności (boki, kąty, przekątne),
  - obliczysz brakujące kąty i obwody równoległoboków oraz rombów, korzystając z tego, że kąty przy jednym boku dają razem 180°,
  - wyjaśnisz zależności w rodzinie czworokątów – dlaczego każdy prostokąt i każdy romb jest równoległobokiem, a każdy kwadrat jest rombem.
keywords: [równoległobok, romb, boki równoległe, przekątne, kąty przy jednym boku, rodzina czworokątów, kwadrat]
---

## Pochylona ramka ze słomek

Staś i Pola połączyli cztery słomki w rogach małymi pinezkami, budując ramkę w kształcie prostokąta. Gdy Staś postawił ramkę na ławce i lekko popchnął górny bok w prawo, ramka pochyliła się jak wiatrak na wietrze!

Boki ramki w ogóle się nie skróciły ani nie wydłużyły. Górny bok nadal pozostał równoległy do dolnego, a lewy do prawego. Tylko kąty w rogach przestały być proste: dwa zrobiły się ostre, a dwa rozwarte. Tak właśnie z prostokąta powstał **równoległobok**!

```scene
model: matematyka/rogi-trojkata
title: Ramka ze słomek
caption: Złap górny bok i pochyl ramkę. Suwaki zmieniają długości słomek.
height: 440
params: { figura: ramka }
controls:
  - { id: pochyl, label: Kąt w lewym dolnym rogu, type: slider, min: 30, max: 150, step: 1, value: 90, unit: "°" }
  - { id: a, label: Słomki poziome, type: slider, min: 3, max: 8, step: 1, value: 6, unit: cm }
  - { id: b, label: Słomki boczne, type: slider, min: 2, max: 6, step: 1, value: 4, unit: cm }
  - { id: przekatne, label: Przekątne, type: toggle, value: false }
steps:
  - title: Ramka Stasia
    text: Cztery słomki spięte pinezkami tworzą prostokąt. Wszystkie kąty są proste.
    state: { a: 6, b: 4, pochyl: 90, przekatne: false }
  - title: Popychamy górny bok
    text: 'Ramka się pochyla. Słomki mają te same długości i dalej są parami równoległe, ale kąty się zmieniły – dwa ostre po $60^\circ$ i dwa rozwarte po $120^\circ$. To **równoległobok**.'
    state: { a: 6, b: 4, pochyl: 60, przekatne: false }
  - title: Kąty przy jednym boku
    text: 'Kąt ostry i rozwarty przy tym samym boku dają razem $180^\circ$. Kąty naprzeciwko siebie są równe. Pochylaj ramkę dalej i sprawdzaj.'
    state: { a: 6, b: 4, pochyl: 50, przekatne: false }
  - title: Przekątne
    text: Jedna przekątna jest dłuższa, druga krótsza. Punkt przecięcia dzieli jednak **każdą** z nich dokładnie na pół – pokazują to kreski.
    state: { a: 6, b: 4, pochyl: 60, przekatne: true }
  - title: Romb
    text: 'Cztery jednakowe słomki po $5\text{ cm}$. Pochylony kwadrat to **romb** – jego przekątne przecinają się pod kątem prostym.'
    state: { a: 5, b: 5, pochyl: 60, przekatne: true }
  - title: Kwadrat
    text: Prostujemy ramkę. Przekątne są teraz prostopadłe **i** równej długości – kwadrat ma własności rombu i prostokąta naraz.
    state: { a: 5, b: 5, pochyl: 90, przekatne: true }
  - title: Twoja kolej
    text: Zrób z ramki prostokąt, który nie jest kwadratem, i sprawdź jego przekątne. Kiedy są równe? Kiedy prostopadłe?
    state: { a: 7, b: 3, pochyl: 90, przekatne: true }
parts:
  - id: boki
    name: Słomki
    text: Boki ramki. Pochylanie nie zmienia ich długości – boki naprzeciwko siebie zawsze są równe i równoległe.
  - id: kat-alfa
    name: Kąt w lewym dolnym rogu
    text: Zmieniasz go, pochylając ramkę.
  - id: kat-beta
    name: Kąt w prawym dolnym rogu
    text: Leży przy tym samym boku co poprzedni – razem dają 180°.
  - id: kat-gamma
    name: Kąt w prawym górnym rogu
    text: Leży naprzeciwko lewego dolnego i ma tę samą miarę.
  - id: kat-delta
    name: Kąt w lewym górnym rogu
    text: Leży naprzeciwko prawego dolnego i ma tę samą miarę.
  - id: przekatne
    name: Przekątne
    text: Łączą przeciwległe wierzchołki. Dzielą się na połowy w każdym równoległoboku, w rombie są też prostopadłe, a w prostokącie – równe.
  - id: nazwa
    name: Nazwa figury
    text: Zmienia się razem z ramką – równoległobok, prostokąt, romb albo kwadrat.
```

## Równoległobok i jego własności

Nazwa mówi właściwie wszystko: **równo-legło-bok** to czworokąt o równoległych parach boków.

```callout
kind: definicja
title: Równoległobok i romb
text: '**Równoległobok** to czworokąt, który ma **dwie pary boków równoległych**. **Romb** to równoległobok, który ma **wszystkie cztery boki równej długości** (czyli pochylony kwadrat!).'
```

Sprawdźmy, co dzieje się z kątami i przekątnymi, kiedy pochylasz prostokątną ramkę Stasia!

```steps
title: Cztery najważniejsze tajemnice równoległoboku
steps:
  - icon: '📏'
    title: 1. Przeciwległe boki są równe
    text: 'Gdy pochylasz ramkę o bokach $a$ i $b$, przeciwległe boki nadal mają dokładnie te same długości: $a$ naprzeciwko $a$, $b$ naprzeciwko $b$. Obwód równoległoboku liczymy więc tak samo jak prostokąta: $Obw = 2 \cdot a + 2 \cdot b$.'
  - icon: '🔄'
    title: 2. Kąty przy jednym boku dają 180°
    text: 'Przedłuż górną i dolną podstawę (to proste równoległe!), a lewy bok potraktuj jak trzecią prostą, która je przecina. Z lekcji o prostych równoległych dolny kąt ostry $\alpha$ przeskakuje jako **odpowiadający** tuż nad górny kąt rozwarty $\beta$ i tworzy z nim **kąt przyległy**! Dlatego **$\alpha + \beta = 180^\circ$**.'
  - icon: '🪞'
    title: 3. Przeciwległe kąty są równe
    text: 'Skoro każdy z dwóch kątów rozwartych dopełnia ten sam kąt ostry $\alpha$ do $180^\circ$, to oba kąty rozwarte są sobie równe! Tak samo oba kąty ostre są równe. Wystarczy więc znać **jeden** kąt równoległoboku, żeby od razu wyliczyć pozostałe trzy!'
  - icon: '✖️'
    title: 4. Przekątne dzielą się na połowy
    text: 'Połącz przeciwległe wierzchołki dwiema przekątnymi. W ogólnym równoległoboku jedna przekątna jest dłuższa, a druga krótsza – ale punkt, w którym się przecinają, dzieli **każdą z nich dokładnie na pół**!'
done: Kąty i przekątne rozpracowane!
```

## Romb – pochylony kwadrat o wyjątkowych przekątnych

Wyobraź sobie teraz, że ramka Poli ma cztery jednakowe słomki (kwadrat), a Pola lekko ją pochyla. Powstaje **romb** – kształt dobrze znany z latawców, znaków drogowych „droga z pierwszeństwem” (obrócony kwadrat też jest rombem!) czy kolorowych kafelków na podłodze.

Ponieważ każdy romb jest równoległobokiem, dziedziczy **wszystkie** jego własności (dwie pary boków równoległych, przeciwległe kąty równe, kąty przy jednym boku równe $180^\circ$, przekątne dzielące się na połowy). Ale dzięki czterem równym bokom romb zyskuje dwie dodatkowe supermoce:
- wszystkie cztery boki mają jednakową długość $a$, więc jego obwód to po prostu $Obw = 4 \cdot a$,
- **przekątne rombu przecinają się pod kątem prostym ($\perp$)**! Co więcej, dzielą romb na cztery jednakowe trójkąty prostokątne i każda przekątna dzieli kąty wierzchołkowe rombu na dwie równe połowy!

## Rodzina czworokątów – kto należy do kogo?

W matematyce definicje nie wykluczają „bardziej wyjątkowych” figur – przeciwnie, włączają je do wspólnej rodziny! Sprawdź to na przykładzie:
- Czy **prostokąt** ma dwie pary boków równoległych? **Tak!** Zatem każdy prostokąt jest równoległobokiem (takim, który ma dodatkowo kąty proste).
- Czy **romb** ma dwie pary boków równoległych? **Tak!** Zatem każdy romb jest równoległobokiem (takim, który ma dodatkowo wszystkie boki równe).
- Czy **kwadrat** ma cztery równe boki? **Tak!** Zatem każdy kwadrat jest **rombem** (a także **prostokątem** i **równoległobokiem**!).

```callout
kind: zapamietaj
title: Kwadrat to superbohater rodziny równoległoboków
text: 'Każdy **prostokąt** jest równoległobokiem. Każdy **romb** jest równoległobokiem. A **kwadrat** jest jednocześnie **prostokątem**, **rombem** i **równoległobokiem** – ma wszystkie własności tych figur naraz!'
```

Porównaj wszystkie cztery figury w jednej tabeli:

| własność figury | równoległobok (ogólny) | prostokąt | romb | kwadrat |
|---|---|---|---|---|
| dwie pary boków równoległych | tak | tak | tak | tak |
| wszystkie cztery boki równe | nie musi | nie musi | **tak** | **tak** |
| wszystkie cztery kąty proste | nie musi | **tak** | nie musi | **tak** |
| kąty przy jednym boku dają $180^\circ$ | tak | tak ($90^\circ + 90^\circ$) | tak | tak ($90^\circ + 90^\circ$) |
| przekątne dzielą się na połowy | tak | tak | tak | tak |
| przekątne są równej długości | nie musi | **tak** | nie musi | **tak** |
| przekątne są prostopadłe ($\perp$) | nie musi | nie musi | **tak** | **tak** |

## Dopasuj własność do figury

```match
title: Połącz własność z dokładną figurą
pairs:
  - { left: 'równoległobok o czterech równych bokach', right: 'romb (w tym także kwadrat)' }
  - { left: 'równoległobok o czterech kątach prostych', right: 'prostokąt (w tym także kwadrat)' }
  - { left: 'przekątne są równe i przecinają się pod kątem prostym', right: 'kwadrat' }
  - { left: 'przekątne przecinają się pod kątem prostym, ale mogą mieć różne długości', right: 'romb' }
  - { left: 'suma dwóch sąsiednich kątów przy jednym boku równoległoboku', right: 'zawsze 180°' }
```

## Zadania z równoległobokiem i rombem

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim odsłonisz rozwiązanie!

```reveal
title: Zadanie 1 – jeden kąt zdradza pozostałe trzy
prompt: 'Jeden z kątów równoległoboku ma miarę $64^\circ$. Oblicz miary pozostałych trzech kątów tego równoległoboku.'
hint: 'Kąt naprzeciwko jest równy podanemu, a dwa kąty sąsiednie (przy jednym boku) dopełniają go do $180^\circ$.'
steps:
  - label: 'Krok 1 – Kąt przeciwległy'
    text: 'W równoległoboku kąty leżące naprzeciwko siebie mają równe miary:'
    eq: '\gamma = 64^\circ'
    op: 'Obliczamy kąt sąsiedni (przy tym samym boku)'
    why: 'Dwa sąsiednie kąty równoległoboku zawsze dają razem $180^\circ$.'
  - label: 'Krok 2 – Kąt sąsiedni'
    eq: '\beta = 180^\circ - 64^\circ = 116^\circ'
    op: 'Wyznaczamy czwarty kąt (naprzeciwko kąta $\beta$)'
    why: 'Kąt przeciwległy do kąta rozwartego $116^\circ$ również ma $116^\circ$.'
  - label: 'Krok 3 – Drugi kąt rozwarty'
    eq: '\delta = 116^\circ'
result: '**Odpowiedź:** Cztery kąty tego równoległoboku mają miary **$64^\circ, 116^\circ, 64^\circ, 116^\circ$**.'
```

```reveal
title: Zadanie 2 – obwód równoległoboku i rombu
prompt: 'Obwód równoległoboku wynosi 36 cm, a jeden z jego boków ma 11 cm. Oblicz długość sąsiedniego boku. Następnie sprawdź, jaką długość boku miałby romb o takim samym obwodzie 36 cm.'
hint: 'W równoległoboku dwa sąsiednie boki dają dokładnie połowę obwodu! A w rombie wszystkie cztery boki są równe.'
steps:
  - label: 'Równoległobok – Połowa obwodu (suma dwóch sąsiednich boków)'
    eq: 'a + b = 36\text{ cm} : 2 = 18\text{ cm}'
    op: 'Odejmujemy znany bok $11\text{ cm}$ od połowy obwodu'
    why: 'W równoległoboku są dwie pary równych boków, więc suma dwóch sąsiednich boków to dokładnie pół obwodu.'
  - label: 'Równoległobok – Długość drugiego boku'
    eq: 'b = 18\text{ cm} - 11\text{ cm} = 7\text{ cm}'
  - label: 'Romb – Długość jednego boku'
    text: 'Wszystkie cztery boki rombu są jednakowej długości, więc dzielimy obwód przez $4$:'
    eq: 'a_{\text{rombu}} = 36\text{ cm} : 4 = 9\text{ cm}'
result: '**Odpowiedź:** Sąsiedni bok równoległoboku ma **$7\text{ cm}$**, a bok rombu o tym samym obwodzie ma **$9\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – kąt między przekątną a bokiem rombu
prompt: 'W rombie $ABCD$ kąt ostry przy wierzchołku $A$ wynosi $70^\circ$. Przekątne $AC$ i $BD$ przecinają się w punkcie $S$. Jakie miary mają kąty jednego z czterech małych trójkątów (np. trójkąta $ABS$)?'
hint: 'Pamiętaj o dwóch supermocach przekątnych rombu: przecinają się pod kątem prostym ($90^\circ$) i dzielą kąty rombu na połowy!'
steps:
  - label: 'Krok 1 – Kąt przy punkcie przecięcia przekątnych ($S$)'
    text: 'Przekątne rombu przecinają się pod kątem prostym:'
    eq: '\angle ASB = 90^\circ'
    op: 'Dzielimy kąt rombu przy wierzchołku $A$ na połowy'
    why: 'Przekątna $AC$ dzieli kąt wewnętrzny rombu ($70^\circ$) na dwie równe części.'
  - label: 'Krok 2 – Kąt $\angle BAS$'
    eq: '\angle BAS = 70^\circ : 2 = 35^\circ'
    op: 'Obliczamy drugi kąt ostry trójkąta prostokątnego $ABS$'
    why: 'W trójkącie prostokątnym dwa kąty ostre zawsze sumują się do $90^\circ$.'
  - label: 'Krok 3 – Kąt $\angle ABS$'
    eq: '\angle ABS = 90^\circ - 35^\circ = 55^\circ'
    note: 'Inny sposób sprawdzenia: cały kąt rozwarty przy $B$ ma $180^\circ - 70^\circ = 110^\circ$, a jego połowa to również $55^\circ$!'
result: '**Odpowiedź:** Kąty trójkąta $ABS$ mają miary **$90^\circ, 35^\circ, 55^\circ$**.'
```

## Sprawdź się

```quiz
title: Równoległobok i romb
questions:
  - question: 'Jeden z kątów rombu ma miarę $132^\circ$. Jaką miarę ma kąt ostry tego rombu?'
    options:
      - text: '$48^\circ$'
        correct: true
      - text: '$132^\circ$'
        feedback: '$132^\circ$ to drugi kąt rozwarty (przeciwległy), a pytamy o kąt ostry.'
      - text: '$58^\circ$'
        feedback: 'Sprawdź odejmowanie: $180 - 132 = 48$.'
      - text: '$66^\circ$'
    explanation: 'Kąty przy jednym boku rombu (jak w każdym równoległoboku) sumują się do $180^\circ$, więc $180^\circ - 132^\circ = 48^\circ$.'
  - question: 'Przekątne rombu mają długości 10 cm i 16 cm. W jakiej odległości od punktu przecięcia przekątnych leżą wierzchołki rombu?'
    options:
      - text: 'Dwa wierzchołki w odległości 5 cm i dwa w odległości 8 cm.'
        correct: true
      - text: 'Wszystkie w odległości 10 cm.'
        feedback: 'Przekątne rombu nie muszą być równe, ale dzielą się na połowy!'
      - text: 'Dwa w odległości 10 cm i dwa w odległości 16 cm.'
        feedback: '10 cm i 16 cm to długości całych przekątnych – do środka jest połowa każdej z nich.'
      - text: 'Wszystkie w odległości 13 cm.'
    explanation: |
      Przekątne rombu dzielą się dokładnie na połowy, więc dzielimy obie długości przez $2$:

      $$
      10\text{ cm} : 2 = 5\text{ cm}
      $$

      $$
      16\text{ cm} : 2 = 8\text{ cm}
      $$
  - question: 'Która z poniższych własności jest prawdziwa dla KAŻDEGO rombu, ale NIE musi zachodzić w dowolnym prostokącie?'
    options:
      - text: 'Przekątne przecinają się pod kątem prostym.'
        correct: true
      - text: 'Przekątne dzielą się na połowy.'
        feedback: 'To zachodzi w każdym równoległoboku, więc także w każdym prostokącie.'
      - text: 'Przekątne mają równą długość.'
        feedback: 'Odwrotnie! Równe przekątne ma każdy prostokąt, a w rombie mogą mieć różne długości.'
      - text: 'Ma dwie pary boków równoległych.'
    explanation: 'Przekątne rombu są zawsze prostopadłe. W prostokącie są prostopadłe tylko wtedy, gdy prostokąt jest kwadratem.'
  - question: 'Czy zdanie „Każdy kwadrat jest rombem” jest prawdziwe?'
    options:
      - text: 'Tak, ponieważ kwadrat ma dwie pary boków równoległych i wszystkie cztery boki równej długości.'
        correct: true
      - text: 'Nie, ponieważ kwadrat ma kąty proste, a romb nie może mieć kątów prostych.'
        feedback: 'Definicja rombu wcale nie zabrania kątów prostych! Romb o kątach prostych to właśnie kwadrat.'
      - text: 'Nie, to romb jest kwadratem.'
        feedback: 'Nie każdy romb ma kąty proste, więc nie każdy romb jest kwadratem.'
      - text: 'Zależy od długości boku kwadratu.'
    explanation: 'Kwadrat spełnia wszystkie warunki definicji rombu, więc należy do rodziny rombów.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy romb jest równoległobokiem.'
        correct: true
      - text: 'Każdy prostokąt jest równoległobokiem.'
        correct: true
      - text: 'W równoległoboku suma kątów przy tym samym boku wynosi $180^\circ$.'
        correct: true
      - text: 'W każdym równoległoboku przekątne są równej długości.'
        feedback: 'Gdy mocno pochylisz prostokąt, jedna przekątna bardzo się wydłuży, a druga skróci!'
```

## Podsumowanie

- **Równoległobok** ma dwie pary boków równoległych. Jego przeciwległe boki są równe, przeciwległe kąty są równe, **kąty przy tym samym boku dają razem $180^\circ$**, a przekątne dzielą się na połowy.
- **Romb** to równoległobok o wszystkich czterech bokach równej długości. Jego przekątne nie tylko dzielą się na połowy, lecz także **przecinają się pod kątem prostym** i dzielą kąty rombu na pół.
- Każdy prostokąt i każdy romb są równoległobokami, a **kwadrat** jest jednocześnie prostokątem, rombem i równoległobokiem!
