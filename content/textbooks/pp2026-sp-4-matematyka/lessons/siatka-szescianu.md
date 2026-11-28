---
title: "Siatka sześcianu"
requirements: ["kl4-6.4.20"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest siatka sześcianu i ile krawędzi trzeba rozciąć, aby ją otrzymać,
  - rozpoznasz poprawne siatki sześcianu i odrzucisz błędne układy 6 kwadratów,
  - wskażesz na siatce pary ścian przeciwległych, w tym układ oczek na kostce do gry.
keywords: [siatka sześcianu, rozkładanie bryły, ściany przeciwległe, kostka do gry, 11 siatek]
---

## Rozłożone pudełko Antka

Antek chce schować tekturowe pudełko w kształcie sześcianu do płaskiej teczki. Pudełko nie mieści się w całości, więc Antek bierze nożyczki i ostrożnie rozcina je wzdłuż części krawędzi, tak aby wszystkie 6 kwadratowych ścian pozostało połączonych w jednym kawałku.

Gdy rozkłada tekturę płasko na biurku, bryła zamienia się w płaską figurę złożoną z **6 jednakowych kwadratów** połączonych bokami. Właśnie taka figura to **siatka sześcianu**.

```callout
kind: definicja
title: Siatka bryły
text: '**Siatka bryły** to płaska figura, którą otrzymasz po rozcięciu powierzchni bryły wzdłuż niektórych krawędzi i rozłożeniu jej na płasko (bez rozdzielania na osobne kawałki). Po zgięciu siatki wzdłuż wspólnych boków ścian powstaje z powrotem ta sama bryła.'
```

Ciekawe pytanie na rozgrzewkę: **ile krawędzi rozciął Antek nożyczkami?**
Sześcian ma 12 krawędzi. Aby 6 kwadratów trzymało się razem w jednym kawałku (jak 6 wysepek połączonych mostkami bez pętli), musi zostać dokładnie **5 nierozciętych krawędzi** – to będą miejsca zgięć. Wszystkie pozostałe krawędzie trzeba rozciąć: $12 - 5 = 7$. Zawsze rozcinamy dokładnie **7 krawędzi**!

## Jak złożyć siatkę w myślach?

Najbardziej znana siatka sześcianu przypomina kształtem krzyż: cztery kwadraty w jednym pasku i po jednym kwadracie z każdej strony paska.

```text
    [A]
[B] [C] [D] [E]
    [F]
```

Jak sprawdzić w głowie, czy taki rysunek na pewno zamknie się w sześcian? Nie zgaduj – użyj niezawodnej metody „dna i ścianek”! Najpierw zobacz ją na modelu.

```scene
model: matematyka/skladana-siatka
title: Składamy krzyż w sześcian
caption: Przesuwaj suwak, żeby złożyć i rozłożyć siatkę. Kliknij dowolny kwadrat, a zostanie nowym dnem.
height: 440
params: { numer: 1, napisy: litery, podpis: false }
controls:
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: kolory
    label: Kolory ścian
    type: choice
    value: jeden
    options:
      - { value: jeden, label: jeden kolor }
      - { value: pary, label: pary naprzeciwko }
steps:
  - title: Siatka na stole
    text: Sześć kwadratów leży płasko na stole. Zielone linie to **zgięcia** – miejsca, w których kwadraty trzymają się razem. Policz je. Jest ich 5.
    state: { zloz: 0, kolory: jeden }
  - title: Wybierz dno
    text: Kwadrat **C** w zielonej ramce to **dno**. Zostaje na stole i się nie rusza.
    focus: dno
    state: { zloz: 0, kolory: jeden }
  - title: Podnieś sąsiadów
    text: Cztery kwadraty przyczepione do dna stają pionowo. **A** z tyłu, **F** z przodu, **B** z lewej, **D** z prawej. Kwadrat **E** jedzie w górę razem ze ścianą D.
    state: { zloz: 50, kolory: jeden }
  - title: Zamknij wieczko
    text: Kwadrat **E** zagina się nad pudełko i zamyka je jako wieczko. Żadne dwa kwadraty nie nachodzą na siebie i nigdzie nie ma dziury. To poprawna siatka.
    state: { zloz: 100, kolory: jeden }
  - title: Twoja kolej
    text: Rozłóż siatkę suwakiem i kliknij inny kwadrat, na przykład **D**. Teraz on jest dnem. Złóż siatkę jeszcze raz – sześcian powstaje zawsze, zmienia się tylko kolejność podnoszenia ścian.
    state: { zloz: 0, kolory: jeden }
parts:
  - id: dno
    name: Dno
    text: Kwadrat, który zostaje na stole. Możesz wybrać inny – kliknij go w modelu.
  - id: sciany
    name: Pozostałe ściany
    text: Pięć kwadratów, które podnoszą się na zawiasach. Najpierw sąsiedzi dna, potem kwadraty przyczepione do nich.
  - id: zgiecia
    name: Zgięcia
    text: Pięć krawędzi, których nie rozcinamy. Pozostałe 7 krawędzi sześcianu jest rozciętych.
```

```steps
title: Składamy sześcian z siatki w myślach
steps:
  - icon: 1️⃣
    title: Wybierz dno
    text: 'Połóż palec na jednym ze środkowych kwadratów – na przykład na **C**. To będzie **dno** naszego pudełka, które leży nieruchomo na stole.'
  - icon: 2️⃣
    title: Podnieś sąsiadów do pionu
    text: 'Kwadraty przylegające bezpośrednio do dna **C** zegnij w górę pod kątem prostym. Kwadrat **A** stanie z tyłu, **F** z przodu, **B** po lewej stronie, a **D** po prawej stronie.'
  - icon: 3️⃣
    title: Zamknij wieczko
    text: 'Został ostatni kwadrat **E**, przyczepiony do prawej ściany **D**. Gdy ściana **D** stoi już pionowo, kwadrat **E** zagina się poziomo na samą górę – idealnie zamyka pudełko jako **wieczko**!'
  - title: Wniosek
    text: 'Każda z 6 ścian trafiła na swoje miejsce, żadne dwa kwadraty na siebie nie nachodzą i nigdzie nie została dziura. To jest poprawna siatka sześcianu!'
done: Widzę to w głowie!
```

## Dlaczego sześcian ma aż 11 różnych siatek?

To nie przypadek, że Antek może rozciąć pudełko na różne sposoby. Jeśli dwa kształty różnią się tylko obrotem albo odwróceniem na drugą stronę (odbiciem lustrzanym), uznajemy je za tę samą siatkę. Nawet wtedy sześcian ma dokładnie **11 różnych siatek**!

Łatwo je zapamiętać, dzieląc je na **cztery małe grupy** według najdłuższego paska kwadratów:

- **6 siatek typu 1–4–1**: w środku jest pasek z **4 kwadratów** (tworzy cztery ściany boczne dookoła pudełka), a po obu stronach paska doklejony jest po **1 kwadracie** (dno i wieczko). Możesz dowolnie przesuwać dno i wieczko wzdłuż paska – dają 6 różnych kształtów!
- **3 siatki typu 1–3–2**: pasek z **3 kwadratów**, z jednej strony doklejony **1 kwadrat**, a z drugiej „półka” z **2 kwadratów** wystająca o jedno pole za koniec paska.
- **1 siatka typu 2–2–2**: urocze „schodki” złożone z trzech przesuniętych par kwadratów.
- **1 siatka typu 3–3**: dwa paski po **3 kwadraty** połączone jednym bokiem (przesunięte o dwa pola).

Policz razem: $6 + 3 + 1 + 1 = 11$ siatek!

Przejrzyj wszystkie jedenaście i każdą złóż.

```scene
model: matematyka/skladana-siatka
title: Jedenaście siatek sześcianu
caption: Wybierz numer siatki i złóż ją suwakiem. Siatki 1–6 mają typ 1–4–1, siatki 7–9 typ 1–3–2, dziesiąta to schodki, a jedenasta to układ 3–3.
height: 440
controls:
  - { id: numer, label: Siatka nr, type: slider, min: 1, max: 11, step: 1, value: 1 }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Typ 1–4–1
    text: Pasek z 4 kwadratów owinie pudełko dookoła, a dwa pojedyncze kwadraty zostaną dnem i wieczkiem. To znany Ci krzyż.
    state: { numer: 1, zloz: 0 }
  - title: Wieczko w innym miejscu
    text: Pojedyncze kwadraty można przesuwać wzdłuż paska. Ten kształt też się składa – sprawdź suwakiem.
    state: { numer: 4, zloz: 100 }
  - title: Typ 1–3–2
    text: Pasek z 3 kwadratów, z jednej strony 1 kwadrat, z drugiej „półka” z 2 kwadratów.
    state: { numer: 7, zloz: 0 }
  - title: Półka się zawija
    text: Półka zagina się dwa razy i domyka pudełko.
    state: { numer: 7, zloz: 100 }
  - title: Schodki 2–2–2
    text: Trzy przesunięte pary kwadratów. Trudno w to uwierzyć, dopóki się nie zobaczy, jak się składają.
    state: { numer: 10, zloz: 100 }
  - title: Układ 3–3
    text: Dwa paski po 3 kwadraty połączone jednym bokiem. To ostatnia, jedenasta siatka.
    state: { numer: 11, zloz: 100 }
  - title: Sprawdź wszystkie
    text: Ustaw po kolei numery od 1 do 11. Każdą siatkę najpierw złóż w myślach, a dopiero potem suwakiem.
    state: { numer: 2, zloz: 0 }
parts:
  - id: dno
    name: Dno
    text: Kwadrat w zielonej ramce. Scena wybiera na dno kwadrat ze środka siatki – możesz kliknąć inny.
  - id: sciany
    name: Pozostałe ściany
    text: W każdej z 11 siatek pięć kwadratów staje na swoich miejscach bez nakładania się.
  - id: zgiecia
    name: Zgięcia
    text: W każdej siatce jest ich dokładnie 5.
```

```text
Przykład 1-3-2:      Schodki 2-2-2:       Układ 3-3:
  [ ]                [ ][ ]               [ ][ ][ ]
  [ ][ ][ ]             [ ][ ]                  [ ][ ][ ]
        [ ][ ]             [ ][ ]
```

## Dlaczego nie każde 6 kwadratów da się złożyć w sześcian?

Nie każdy rysunek z 6 połączonych kwadratów jest siatką sześcianu. Trzy pułapki pojawiają się najczęściej – zobacz, **dlaczego** nie działają!

```scene
model: matematyka/skladana-siatka
title: Trzy pułapki
caption: Złóż każdy układ do końca. Różowe ściany nachodzą na siebie, a różowa ramka pokazuje miejsce, w którym ściany zabrakło.
height: 440
params: { pulapka: pasek }
controls:
  - id: pulapka
    label: Układ
    type: choice
    value: pasek
    options:
      - { value: pasek, label: pasek 1×6 }
      - { value: blok, label: blok 2×3 }
      - { value: wieczka, label: dwa wieczka z jednej strony }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Pasek 1×6
    text: Sześć kwadratów w jednym rzędzie. Spróbujmy go złożyć.
    state: { pulapka: pasek, zloz: 0 }
  - title: Pasek owija się dwa razy
    text: Cztery kwadraty zamykają pętlę jak opaska. Piąty i szósty nie mają już wolnego miejsca – kładą się na ścianach, które już stoją. Dwie przeciwległe ściany zostają otwarte.
    state: { pulapka: pasek, zloz: 100 }
  - title: Blok 2×3
    text: W środku tego układu cztery kwadraty stykają się jednym rogiem. W sześcianie przy jednym wierzchołku mieszczą się tylko 3 ściany.
    state: { pulapka: blok, zloz: 0 }
  - title: Czwarty kwadrat wpada na pierwszy
    text: Dwa narożne kwadraty lądują dokładnie tam, gdzie stoją już ściany boczne – lewa i prawa. Przód i góra zostają bez ścian.
    state: { pulapka: blok, zloz: 100 }
  - title: Dwa wieczka z jednej strony
    text: Pasek z 4 kwadratów jest w porządku, ale oba dodatkowe kwadraty zaginają się na tę samą stronę. Tam ściana jest podwójna, a naprzeciwko zostaje dziura.
    state: { pulapka: wieczka, zloz: 100 }
parts:
  - id: kolizja
    name: Kolizja i dziura
    text: Na różowo – ściany, które trafiły w to samo miejsce. Różowa ramka to ściana, której zabrakło.
  - id: dno
    name: Dno
    text: Kwadrat, który zostaje na stole. Kliknij inny, żeby sprawdzić, czy zmiana dna coś pomoże. Nie pomoże.
  - id: zgiecia
    name: Zgięcia
    text: Linie, wzdłuż których układ się zgina.
```

```text
Pułapka 1 (1×6):            Pułapka 2 (blok 2×3):      Pułapka 3 (oba wieczka z jednej strony):
[ ][ ][ ][ ][ ][ ]          [ ][ ][ ]                  [ ]   [ ]
                            [ ][ ][ ]                  [ ][ ][ ][ ]
```

1. **Sześć kwadratów w jednym rzędzie (pasek $1 \times 6$)**: pierwsze 4 kwadraty zginają się i owijają pudełko dookoła (przód, prawo, tył, lewo), zamykając pełną pętlę. Piąty i szósty kwadrat nachodzą podwójnie na już istniejące ściany boczne, a dół i góra zostają całkowicie otwarte! (Z tego samego powodu nigdy nie złoży się układ z 5 kwadratami w jednym rzędzie.)
2. **Prostokąt $2 \times 3$ (i każdy układ zawierający kwadrat $2 \times 2$)**: przyjrzyj się miejscu, w którym 4 kwadraty stykają się jednym wspólnym rogiem. W prawdziwym sześcianie w jednym wierzchołku spotykają się tylko **3 ściany** (razem tworzą trzy kąty proste: $3 \cdot 90^\circ = 270^\circ$), a nie 4! Gdy zaczniesz zginać układ $2 \times 2$, czwarty kwadrat wpadnie dokładnie na pierwszy i nie da się ich złożyć w narożnik.
3. **Dwa „wieczka” po tej samej stronie paska z 4 kwadratów**: pasek tworzy cztery ściany boczne, ale oba dodatkowe kwadraty zaginają się na tę samą stronę (na przykład oba na górę). Na górze ściany nałożą się podwójnie, a na dole zostanie pusta dziura!

```callout
kind: zapamietaj
title: Szybki test odrzucania błędnych siatek
text: 'Jeśli układ 6 kwadratów ma **5 albo 6 kwadratów w jednym rzędzie**, zawiera **pełny blok $2 \times 2$** albo ma **dwa kwadraty po tej samej stronie paska z czterech**, na pewno **NIE złoży się** w sześcian!'
```

## Ściany przeciwległe i zagadka kostki do gry

Hania buduje papierową kostkę do gry z siatki krzyża. Na prawdziwej kostce do gry panuje żelazna zasada: **suma oczek na dwóch ścianach leżących naprzeciwko siebie zawsze wynosi 7**.
- naprzeciwko **1** leży **6** ($1 + 6 = 7$),
- naprzeciwko **2** leży **5** ($2 + 5 = 7$),
- naprzeciwko **3** leży **4** ($3 + 4 = 7$).

```scene
model: matematyka/skladana-siatka
title: Kostka Hani
caption: Ściany w tym samym kolorze leżą po złożeniu naprzeciwko siebie. Na kostce do gry ich oczka dają razem 7.
height: 440
params: { numer: 1, napisy: oczka, oczka: "2,3,1,4,6,5", kolory: pary, podpis: false }
controls:
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: kolory
    label: Kolory ścian
    type: choice
    value: pary
    options:
      - { value: jeden, label: jeden kolor }
      - { value: pary, label: pary naprzeciwko }
steps:
  - title: Siatka kostki
    text: 'Hania narysowała oczka na krzyżu. Te same kolory to ściany, które po złożeniu znajdą się naprzeciwko siebie. Sprawdź sumy: 2 + 5, 3 + 4, 1 + 6.'
    state: { numer: 1, napisy: oczka, oczka: "2,3,1,4,6,5", zloz: 0, kolory: pary }
  - title: Co druga w pasku
    text: W środkowym pasku ściany tego samego koloru leżą **co druga** – między nimi zawsze jest jedna ściana innego koloru.
    state: { numer: 1, napisy: oczka, oczka: "2,3,1,4,6,5", zloz: 0, kolory: pary }
  - title: Złożona kostka
    text: Obróć model. Naprzeciwko 1 jest 6, naprzeciwko 2 jest 5, a naprzeciwko 3 jest 4. Zawsze razem 7.
    state: { numer: 1, napisy: oczka, oczka: "2,3,1,4,6,5", zloz: 100, kolory: pary }
  - title: Schodki z liczbami
    text: Teraz schodki 2–2–2 z polami od 1 do 6. Dnem jest pole 3. Zanim przejdziesz dalej, zgadnij, które pole będzie wieczkiem.
    state: { numer: 10, napisy: liczby, oczka: "1,2,3,4,5,6", dno: 2, zloz: 0, kolory: jeden }
  - title: Wieczkiem jest 6
    text: Pole 6 zagina się na samą górę. Kolory pokazują pary – 3 i 6, 2 i 5, 1 i 4.
    state: { numer: 10, napisy: liczby, oczka: "1,2,3,4,5,6", dno: 2, zloz: 100, kolory: pary }
parts:
  - id: dno
    name: Dno
    text: Ściana, która leży na stole. Jej para – ściana w tym samym kolorze – zostanie wieczkiem.
  - id: sciany
    name: Pozostałe ściany
    text: Każda ma dokładnie jedną ścianę naprzeciwko siebie. Razem są 3 pary.
```

Jak szybko znaleźć na siatce pary ścian przeciwległych?
- W prostym pasku kwadratów ściany przeciwległe leżą **co druga** (przeskakujesz jedną ścianę pośrodku!). W naszym pierwszym krzyżu: **B** leży naprzeciwko **D**, **C** naprzeciwko **E**, a **A** naprzeciwko **F**.
- W schodkach `2–2–2` (ponumerowanych kolejno od 1 do 6 wzdłuż zygzaka) po złożeniu `3` jako dna okaże się, że `3` leży naprzeciwko `6`, `2` naprzeciwko `5`, a `1` naprzeciwko `4`.

```callout
kind: ciekawostka
title: Sprawdzian na prawdziwej kostce
text: 'Weź dowolną kostkę do gry z gry planszowej i policz oczka na ścianie górnej i dolnej. Zawsze wyjdzie **7**! Dzięki temu wiesz, ile oczek jest pod spodem, nawet nie podnosząc kostki.'
```

## Twoja kolej

```order
task: Ułóż w kolejności kroki sprawdzania, czy płaski rysunek jest siatką sześcianu.
items:
  - 'Policz, czy figura składa się dokładnie z 6 jednakowych kwadratów połączonych bokami.'
  - 'Sprawdź, czy nie ma pułapki: paska 5–6 kwadratów w rzędzie ani kwadratu 2×2.'
  - 'Wybierz jeden środkowy kwadrat jako nieruchome dno pudełka.'
  - 'Zegnij w myślach sąsiednie kwadraty do pionu i sprawdź, czy ostatnia ściana domyka wieczko bez nakładania się.'
```

```match
title: Połącz układ 6 kwadratów z oceną, czy złoży się w sześcian
pairs:
  - { left: 'krzyż (układ 1–4–1)', right: 'TAK – pasek 4 ścian bocznych plus dno i wieczko' }
  - { left: 'schodki (układ 2–2–2)', right: 'TAK – jedna z 11 poprawnych siatek sześcianu' }
  - { left: 'pasek 6 kwadratów w rzędzie (1×6)', right: 'NIE – ściany owiną się podwójnie, dół i góra będą puste' }
  - { left: 'prostokąt 2×3', right: 'NIE – zawiera blok 2×2, a przy wierzchołku mieszczą się tylko 3 ściany' }
  - { left: 'pasek 4 kwadratów z 2 kwadratami po tej samej stronie', right: 'NIE – oba wieczka zamkną górę, a dół zostanie otwarty' }
```

```reveal
title: Zadanie 1 – oczka na siatce kostki Hani
prompt: 'Na siatce krzyża Hania wpisała trzy liczby: A = 2, B = 3, C = 1 (układ: A nad C, w środkowym rzędzie kolejno B, C, D, E, oraz F pod C). Jakie liczby musi wpisać na polach D, E i F, aby powstała prawdziwa kostka do gry (suma na przeciwległych ścianach równa 7)?'
hint: 'Znajdź najpierw pary przeciwległe w krzyżu: A leży naprzeciwko F, B naprzeciwko D, a C naprzeciwko E.'
answer: 'Skoro A = 2, to przeciwległa ściana **F = 5** ($7 - 2 = 5$). Skoro B = 3, to przeciwległa ściana **D = 4** ($7 - 3 = 4$). Skoro C = 1, to przeciwległa ściana **E = 6** ($7 - 1 = 6$).'
```

```reveal
title: Zadanie 2 – zagadka ze schodkami
prompt: 'Przyjrzyj się siatce-schodkom 2–2–2: w pierwszym rzędzie [1][2], pod dwójką zaczyna się drugi rząd [3][4], a pod czwórką trzeci rząd [5][6]. Która ściana znajdzie się na samej górze (jako wieczko), jeśli na dole położymy ścianę 3?'
hint: 'Zegnij w myślach 2 i 4 do góry. Gdzie trafi 5 przyczepiona do ściany 4, a gdzie zegnie się 6 przyczepiona do 5?'
answer: 'Gdy **3** leży na dnie, ściana **4** staje po prawej, **5** zawija się z przodu (do Ciebie), a **6** zagina się z przedniej ściany na samą górę jako **wieczko**. Naprzeciwko 3 leży więc ściana **6** (ponadto 2 leży naprzeciwko 5, a 1 naprzeciwko 4).'
```

```reveal
title: Zadanie 3 – dwa rozcięcia na próbę
prompt: Antek ma dwa tekturowe sześciany. Pierwszy rozciął wzdłuż 7 krawędzi i otrzymał siatkę. W drugim rozciął aż 8 krawędzi. Co stało się z drugim pudełkiem?
hint: Przypomnij sobie, ile nierozciętych krawędzi (zgięć) potrzebuje 6 ścian, żeby trzymać się w jednym kawałku.
answer: 'Sześcian ma 12 krawędzi. Po rozcięciu 8 krawędzi zostają tylko $12 - 8 = 4$ nierozcięte krawędzie. Cztery połączenia nie wystarczą, aby utrzymać 6 ścian razem – pudełko **rozpadło się na dwa osobne kawałki** (albo więcej)! Do jednej całej siatki potrzeba dokładnie 5 zgięć, czyli 7 rozcięć.'
```

## Sprawdź się

```quiz
title: Pięć pytań o siatkę sześcianu
questions:
  - question: Ile różnych siatek (nie licząc obrotów i odbić lustrzanych) ma sześcian?
    options:
      - text: '11'
        correct: true
      - text: '1'
        feedback: 'Krzyż to tylko najbardziej znana siatka – istnieje ich znacznie więcej.'
      - text: '6'
        feedback: '6 to liczba samych siatek typu 1–4–1. Są jeszcze układy 1–3–2, 2–2–2 i 3–3!'
      - text: '12'
        feedback: '12 to liczba krawędzi sześcianu, a różnych siatek jest 11.'
    explanation: 'Sześcian ma 11 siatek: 6 typu 1–4–1, 3 typu 1–3–2, 1 typu 2–2–2 (schodki) i 1 typu 3–3.'
  - question: Dlaczego z prostokąta 2×3 złożonego z 6 kwadratów NIE da się złożyć sześcianu?
    options:
      - text: 'Zawiera kwadrat 2×2, a przy jednym wierzchołku sześcianu spotykają się tylko 3 ściany, nie 4.'
        correct: true
      - text: 'Ma za mało kwadratów.'
        feedback: 'Prostokąt 2×3 ma dokładnie 6 kwadratów – problemem jest ich ułożenie.'
      - text: 'Ma za długi pasek kwadratów w jednym rzędzie.'
        feedback: 'Najdłuższy pasek ma tu tylko 3 kwadraty, więc to nie długość paska jest problemem.'
      - text: 'Da się go złożyć, jeśli zegniemy w drugą stronę.'
        feedback: 'Zginanie w drugą stronę nic nie zmienia – przy wspólnym rogu 4 kwadratów czwarta ściana zawsze najdzie na pierwszą.'
  - question: Ile krawędzi sześcianu trzeba rozciąć, aby rozłożyć go na jedną płaską siatkę?
    options:
      - text: '7'
        correct: true
      - text: '5'
        feedback: '5 to liczba krawędzi, które ZOSTAJĄ nierozcięte (jako zgięcia).'
      - text: '6'
        feedback: 'Gdy rozetniesz tylko 6 krawędzi, wciąż zostanie pętla i bryła nie rozłoży się na płasko.'
      - text: '12'
        feedback: 'Po rozcięciu wszystkich 12 krawędzi dostaniesz 6 osobnych kwadratów.'
    explanation: 'Z 12 krawędzi 5 zostaje jako zgięcia łączące 6 ścian, więc rozcinamy $12 - 5 = 7$ krawędzi.'
  - question: 'Na siatce typu 1–4–1 środkowy pasek ma pola A, B, C, D (po kolei od lewej). Które pole leży na złożonym sześcianie naprzeciwko pola A?'
    options:
      - text: 'C'
        correct: true
      - text: 'B'
        feedback: 'Pole B sąsiaduje z A wspólną krawędzią, więc po złożeniu będzie prostopadłe do A.'
      - text: 'D'
        feedback: 'Pole D zamknie pasek i zetknie się krawędzią z polem A – więc też jest jego sąsiadem!'
      - text: 'jedno z wieczek poza paskiem'
        feedback: 'Wieczka są prostopadłe do wszystkich 4 ścian paska.'
    explanation: 'W pasku 4 ścian bocznych ściany przeciwległe leżą co druga: A naprzeciwko C, a B naprzeciwko D.'
  - question: Zaznacz WSZYSTKIE układy 6 kwadratów, z których NIE powstanie sześcian.
    multiple: true
    options:
      - text: '6 kwadratów ułożonych w jeden prosty pasek 1×6'
        correct: true
      - text: 'prostokąt 2×3 z 6 kwadratów'
        correct: true
      - text: 'schodki 2–2–2'
        feedback: 'Schodki 2–2–2 to jedna z 11 poprawnych siatek sześcianu!'
      - text: 'pasek 4 kwadratów i 2 kwadraty doklejone po tej samej stronie paska'
        correct: true
    explanation: 'Nie złożą się: pasek 1×6, blok 2×3 (ma kwadrat 2×2) oraz pasek z oboma wieczkami po jednej stronie.'
```

## Podsumowanie

- **Siatka sześcianu** to płaska figura z 6 jednakowych kwadratów połączonych w jednym kawałku (5 krawędzi to zgięcia, a 7 krawędzi rozcinamy).
- Sześcian ma dokładnie **11 różnych siatek** (6 typu 1–4–1, 3 typu 1–3–2, 1 schodki 2–2–2 oraz 1 układ 3–3).
- Z układu 6 kwadratów **nie** powstanie sześcian, gdy jest 5 lub 6 kwadratów w jednym rzędzie, gdy figura zawiera blok $2 \times 2$ (np. $2 \times 3$) albo gdy dwa wieczka leżą po tej samej stronie paska czterech kwadratów.
- Na siatce łatwo wskazać ściany przeciwległe: wybierz jedno pole jako dno i zegnij sąsiadów w myślach do góry (w pasku ściany przeciwległe leżą co druga).
