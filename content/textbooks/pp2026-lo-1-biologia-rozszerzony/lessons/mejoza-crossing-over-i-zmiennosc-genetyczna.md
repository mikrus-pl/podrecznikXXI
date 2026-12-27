---
title: Mejoza, crossing-over i źródła zmienności genetycznej
requirements: ["IV.3", "IV.4", "IV.5", "IV.6", "IV.7"]
minutes: 50
status: recenzja
goals:
  - 'wyjaśnisz, dlaczego rozmnażanie płciowe wymaga redukcji liczby chromosomów z $2n$ do $n$,'
  - 'opiszesz i rozpoznasz etapy mejozy I oraz mejozy II, śledząc zmiany liczby chromosomów ($n$) i ilości DNA ($c$),'
  - 'porównasz przebieg oraz skutki mitozy i mejozy,'
  - 'wyjaśnisz znaczenie crossing-over i niezależnej segregacji chromosomów dla zmienności rekombinacyjnej i różnorodności biologicznej.'
keywords: [mejoza, podział redukcyjny, biwalent, tetrada, crossing-over, chiazma, niezależna segregacja chromosomów, zmienność rekombinacyjna, gamety, ploidalność]
---

## Dlaczego dzieci tych samych rodziców nie są identyczne?

Rodzeństwo wychowane w jednym domu ma tych samych rodziców, a mimo to różni się kolorem oczu, wzrostem, grupą krwi czy odpornością na infekcje. Podobną różnorodność obserwujesz w przyrodzie u zwierząt i roślin rozmnażających się płciowo.

Gdyby ludzkie gamety powstawały jak zwykłe komórki ciała przez mitozę, po zapłodnieniu liczba chromosomów podwajałaby się w każdym pokoleniu, a dzieci byłyby pozbawione nowych kombinacji genów. Zrozumienie **mejozy** wyjaśnia oba te zjawiska i stanowi bezpośredni punkt wyjścia do genetyki, zrozumienia chorób genetycznych oraz ewolucji gatunków.

```recap
title: Zanim zaczniesz – przypomnij sobie mitozę, replikację i pary homologiczne
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie kluczowe pojęcia z poprzednich lekcji.
tabs:
  - label: Mitoza, ploidalność i chromosomy homologiczne
    text: 'W komórce diploidalnej ($2n$) chromosomy tworzą pary **chromosomów homologicznych** – jeden pochodzi od matki, a drugi od ojca i niosą geny tych samych cech. Mitoza zachowuje ploidalność ($2n \to 2n$).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/cykl-komorkowy-mitoza-i-apoptoza
    linkLabel: 'Wróć do lekcji o cyklu komórkowym i mitozie'
  - label: Replikacja DNA i chromatydy siostrzane
    text: 'W fazie $S$ interfazy przed mejozą DNA ulega replikacji dokładnie tak jak przed mitozą. Ilość DNA rośnie z $2c$ do $4c$, a każdy chromosom zyskuje dwie identyczne chromatydy siostrzane.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organizacja-chromatyny-i-mechanizm-replikacji-dna
    linkLabel: 'Wróć do lekcji o chromatynie i replikacji DNA'
```

## Dwa podziały, jedna replikacja – istota mejozy

**Mejoza** to dwuetapowy podział redukcyjny zachodzący wyłącznie w komórkach macierzystych gamet (u zwierząt) lub zarodników (u roślin i grzybów). W przeciwieństwie do mitozy mejoza nie służy do wzrostu ciała ani gojenia ran, lecz zmniejsza liczbę zestawów chromosomów o połowę ($2n \to n$).

Do opisu zmian materiału genetycznego używamy dwóch odrębnych symboli: **$n$** liczy całe chromosomy w pojedynczym zestawie (po centromerach), a **$c$** oznacza ilość jądrowego DNA odpowiadającą jednemu zestawowi chromosomów jednochromatydowych. Po mejozie I komórka ma już zredukowaną ploidalność ($n$, więc nie jest już diploidalna), lecz nadal zawiera $2c$ DNA, ponieważ jej chromosomy są dwuchromatydowe.

Komórka przystępująca do mejozy przechodzi replikację w fazie $S$ tylko **raz**, a potem dzieli się **dwukrotnie** (mejoza I oraz mejoza II). Między obydwoma podziałami następuje krótka przerwa zwana **interkinezą** – nie jest to zwykła interfaza, ponieważ w interkinezie **nie zachodzi replikacja DNA**. W efekcie z jednej diploidalnej komórki ($2n, 2c$) powstają **cztery genetycznie różne komórki haploidalne ($n, 1c$)**.

```steps
title: Przebieg mejozy I (podziału redukcyjnego)
steps:
  - icon: 🔗
    title: 1. Profaza I – koniugacja chromosomów i crossing-over
    text: 'Chromosomy homologiczne łączą się w pary (**koniugacja chromosomów** – to inne zjawisko niż koniugacja bakterii), tworząc **biwalenty** (złożone z czterech chromatyd, czyli **tetrady**). Między chromatydami niesiostrzanymi zachodzi wymiana odcinków – **crossing-over**.'
  - icon: ⚖️
    title: 2. Metafaza I – biwalenty w płaszczyźnie równikowej
    text: 'Pary chromosomów homologicznych (biwalenty) ustawiają się w płaszczyźnie równikowej komórki. Ułożenie chromosomu ojcowskiego i matczynego w każdej parze jest całkowicie losowe.'
  - icon: ↔️
    title: 3. Anafaza I – rozchodzą się całe chromosomy homologiczne
    text: 'Włókna wrzeciona odciągają całe **dwuchromatydowe chromosomy homologiczne** do przeciwnych biegunów. Centromery **nie pękają** – chromatydy siostrzane nadal pozostają ze sobą złączone.'
  - icon: 🧫
    title: 4. Telofaza I i cytokineza I – redukcja ploidalności
    text: 'Powstają dwie komórki potomne. Każda ma już zredukowaną, haploidalną liczbę chromosomów ($n$), ale każdy chromosom wciąż składa się z dwóch chromatyd ($2c$ DNA).'
done: Mejoza I zredukowała liczbę chromosomów
```

Po krótkiej interkinezie (bez replikacji DNA) każda z dwóch komórek przechodzi **mejozę II**, czyli podział wyrównawczy. Jej przebieg przypomina zwykłą mitozę, z tą różnicą, że dzielą się komórki haploidalne ($n$).

```steps
title: Przebieg mejozy II (podziału wyrównawczego)
steps:
  - icon: 🌀
    title: 1. Profaza II
    text: 'W obu komórkach haploidalnych chromatyna ponownie kondensuje w chromosomy dwuchromatydowe, otoczki jądrowe zanikają i powstają nowe wrzeciona podziałowe.'
  - icon: ➖
    title: 2. Metafaza II
    text: 'Pojedyncze chromosomy (już bez par homologicznych) ustawiają się w jednym rzędzie w płaszczyźnie równikowej każdej z dwóch komórek.'
  - icon: ✂️
    title: 3. Anafaza II – rozdział chromatyd siostrzanych
    text: 'Teraz centromery pękają. **Chromatydy siostrzane** oddzielają się od siebie i jako jednochromatydowe chromosomy potomne wędrują do przeciwnych biegunów.'
  - icon: 🧬
    title: 4. Telofaza II i cytokineza II
    text: 'Odtwarzają się cztery jądra potomne i dzielą się cytoplazmy. Powstają **cztery genetycznie różne komórki haploidalne ($n, 1c$)**.'
done: Mejoza II zakończona
```

```scene
model: biologia/podzial-komorki
title: Porównanie rozdziału chromatyd (mejoza II a mejoza I)
caption: 'Model 3D przedstawia podział wyrównawczy (rozdział chromatyd siostrzanych po pęknięciu centromerów – taki jak w mitozie oraz w mejozie II). Wykorzystaj kroki przewodnika, aby zestawić ten obraz z kluczową odmiennością mejozy I.'
height: 460
start: steps
params: { postep: 38, odtwarzaj: false }
steps:
  - title: Metafaza II – pojedynczy rząd chromosomów
    text: 'Gdy pojedyncze chromosomy dwuchromatydowe ustawiają się w jednym rzędzie w środku komórki, obserwujesz układ typowy dla mitozy albo **metafazy II** mejozy. W metafazie I w środku stoją obok siebie całe pary homologów (biwalenty).'
    state: { postep: 40, odtwarzaj: false }
    focus: chromosomy
  - title: Anafaza II – pękają centromery
    text: 'W **anafazie II** (jak na modelu) wrzeciono rozrywa centromery i ciągnie ku biegunom pojedyncze chromatydy. W **anafazie I** centromery zostają całe, a do biegunów wędrują kompletne chromosomy dwuchromatydowe.'
    state: { postep: 56, odtwarzaj: false }
    focus: wrzeciono
  - title: Zakończenie podziału i rozdział cytoplazmy
    text: 'Po telofazie II i cytokinezie II z dwóch komórek po pierwszym podziale powstają łącznie cztery komórki haploidalne o zawartości $1c$ DNA.'
    state: { postep: 96, odtwarzaj: false }
    focus: jadro
parts:
  - id: blona
    name: Błona komórkowa
    text: 'Dzieli cytoplazmę w trakcie cytokinezy I oraz cytokinezy II.'
  - id: cytoplazma
    name: Cytoplazma
    text: 'U zwierząt w oogenezie cytokineza jest nierówna (powstaje duża komórka jajowa i ciałka kierunkowe), a w spermatogenezie równa.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Po mejozie II każde z czterech jąder potomnych jest haploidalne ($n$) i zawiera $1c$ DNA.'
  - id: chromosomy
    name: Chromosomy
    text: 'W anafazie I rozdzielają się chromosomy homologiczne, a w anafazie II – chromatydy siostrzane.'
  - id: wrzeciono
    name: Wrzeciono podziałowe
    text: 'Kieruje precyzyjnym rozdziałem biwalentów w mejozie I oraz chromatyd w mejozie II.'
controls:
  - { id: postep, label: Postęp podziału, type: slider, min: 0, max: 100, step: 2, value: 38, unit: '%' }
  - { id: odtwarzaj, label: Odtwarzaj w pętli, type: toggle, value: false }
```

## Zmiany liczby chromosomów ($n$) i ilości DNA ($c$) w mejozie

Śledzenie wartości $n$ i $c$ w kolejnych fazach mejozy to jedno z najczęstszych zadań na sprawdzianach i maturze. Zobacz, w którym dokładnie momencie spada liczba chromosomów, a w których dwóch momentach spada ilość DNA w pojedynczej komórce.

```derivation
title: 'Bilans chromosomów ($n$) i zawartości DNA ($c$) w mejozie człowieka'
intro: 'Startujemy od diploidalnej komórki macierzystej gamet człowieka ($2n = 46$) w fazie $G_1$.'
task: '(2n, 2c) \xrightarrow{S} (2n, 4c) \xrightarrow{\text{mejoza I}} 2 \times (n, 2c) \xrightarrow{\text{mejoza II}} 4 \times (n, 1c)'
idea: 'Mejoza I zmniejsza o połowę zarówno liczbę chromosomów ($2n \to n$), jak i ilość DNA ($4c \to 2c$). Mejoza II utrzymuje liczbę chromosomów ($n \to n$), lecz zmniejsza o połowę ilość DNA ($2c \to 1c$).'
steps:
  - label: 'Faza G₁ przed mejozą'
    eq: '2n = 46 \text{ chromosomów jednochromatydowych}, \quad 2c \text{ DNA}'
    op: 'Replikacja DNA w fazie S'
    why: 'DNA podwaja się raz na cały proces mejozy; powstają chromosomy dwuchromatydowe.'
  - label: 'Profaza I i metafaza I'
    eq: '2n = 46 \text{ chromosomów dwuchromatydowych (23 biwalenty)}, \quad 4c \text{ DNA}'
    op: 'Mejoza I (rozejście homologów w anafazie I i cytokineza I)'
    why: 'Każda z dwóch komórek dostaje po jednym dwuchromatydowym chromosomie z każdej pary homologicznej.'
  - label: 'Po mejozie I (interkineza, profaza II, metafaza II)'
    eq: '2 \times \left(n = 23 \text{ chromosomy dwuchromatydowe}, \quad 2c \text{ DNA}\right)'
    op: 'Mejoza II (rozejście chromatyd w anafazie II i cytokineza II)'
    why: 'Centromery pękają i każda komórka dzieli chromatydy siostrzane między dwie komórki potomne.'
  - label: 'Koniec mejozy II'
    eq: '4 \times \left(n = 23 \text{ chromosomy jednochromatydowe}, \quad 1c \text{ DNA}\right)'
    note: 'Cztery haploidalne komórki gotowe (po dojrzewaniu) do roli gamet.'
final: '(2n, 2c) \xrightarrow{S} (2n, 4c) \xrightarrow{\text{I}} 2 \times (n, 2c) \xrightarrow{\text{II}} 4 \times (n, 1c)'
result: 'Dzięki redukcji $2n \to n$ połączenie dwóch gamet podczas zapłodnienia ($n + n = 2n$) odtwarza stałą dla gatunku liczbę chromosomów.'
```

## Jak rozpoznać etap podziału na schemacie?

Podczas analizy mikrofotografii lub schematu komórki o małej liczbie chromosomów (np. $2n = 4$) łatwo odróżnisz mitozę, mejozę I i mejozę II za pomocą trzech cech:

| cecha widoczna na schemacie | mitoza | mejoza I | mejoza II |
|---|---|---|---|
| **ustawienie w metafazie** | wszystkie $2n$ chromosomów w jednym rzędzie | pary chromosomów (biwalenty) w dwóch rzędach | tylko $n$ chromosomów w jednym rzędzie |
| **co rozchodzi się w anafazie** | chromatydy siostrzane (pojedyncze ramiona) | całe chromosomy dwuchromatydowe (kształt X) | chromatydy siostrzane (pojedyncze ramiona) |
| **komórki potomne** | 2 identyczne komórki $2n, 2c$ | 2 różne komórki $n, 2c$ | 4 różne komórki $n, 1c$ |

## Crossing-over i niezależna segregacja – silnik zmienności rekombinacyjnej

Mejoza nie tylko redukuje liczbę chromosomów. Tworzy ona również ogromną **zmienność rekombinacyjną**, czyli zupełnie nowe zestawy istniejących już alleli w gametach. Odpowiadają za to dwa niezależne mechanizmy.

1. **Crossing-over (w profazie I):** wzajemna wymiana odpowiadających sobie odcinków DNA między chromatydami niesiostrzanymi (jedną od matki, drugą od ojca) w miejscach skrzyżowania zwanych **chiazmami**. Crossing-over nie jest losową mutacją ani wymianą między obcymi chromosomami, lecz uporządkowanym przetasowaniem istniejących alleli w obrębie jednej pary homologicznej.
2. **Niezależna segregacja chromosomów homologicznych (w metafazie I i anafazie I):** każdy biwalent ustawia się w płaszczyźnie równikowej losowo, niezależnie od pozostałych par. To, czy do danego bieguna trafi chromosom ojcowski, czy matczyny z pary 1, nie wpływa na los pary 2 ani żadnej kolejnej.

```callout
kind: definicja
title: Skala zmienności z samej niezależnej segregacji
text: 'Jeśli organizm diploidalny posiada $n$ par chromosomów homologicznych, to sama niezależna segregacja (nawet bez uwzględniania crossing-over) generuje $2^n$ różnych kombinacji chromosomów w gametach. U człowieka ($n = 23$) daje to $2^{23} = 8\,388\,608$ możliwych kombinacji w jednym organizmie!'
```

W niemal każdym biwalencie dochodzi ponadto do wielokrotnego crossing-over. Podczas zapłodnienia jedna z milionów możliwych komórek jajowych łączy się losowo z jednym z milionów możliwych plemników. Dzięki temu prawdopodobieństwo powstania dwojga genetycznie identycznych dzieci tych samych rodziców (poza bliźniętami jednojajowymi) jest praktycznie zerowe.

Ta olbrzymia zmienność rekombinacyjna stanowi paliwo dla **różnorodności biologicznej** i adaptacji gatunków. W zmieniającym się środowisku (nowe patogeny, zmiana klimatu) populacja zróżnicowana genetycznie ma znacznie większą szansę, że część osobników posiada korzystne kombinacje alleli i przetrwa.

```reveal
title: 'Zadanie rachunkowe: liczba kombinacji i ilość DNA w mejozie'
prompt: 'Komórka diploidalna muszki owocowej (*Drosophila melanogaster*) ma $2n = 8$ chromosomów, a ilość DNA w fazie $G_1$ wynosi $0{,}36\text{ pg}$. Oblicz: (a) ile różnych kombinacji chromosomów w gametach może powstać wyłącznie dzięki niezależnej segregacji (bez crossing-over), (b) ile wynosi masa DNA i liczba chromosomów w jednej komórce w metafazie II.'
hint: 'Wyznacz najpierw liczbę par chromosomów $n$, a potem skorzystaj ze wzoru $2^n$ oraz schematu zmian $(2n, 2c) \to (2n, 4c) \to (n, 2c)$.'
steps:
  - label: 'Wyznaczenie liczby par chromosomów (n)'
    eq: '2n = 8 \implies n = 4'
    op: 'Obliczenie liczby kombinacji z niezależnej segregacji'
    why: 'Dla każdej z 4 par chromosomów do danej gamety może trafić chromosom ojcowski albo matczyny (2 możliwości na parę).'
  - label: 'Podpunkt (a) – liczba kombinacji'
    eq: '2^n = 2^4 = 16 \text{ kombinacji}'
    op: 'Przejście z fazy G₁ do metafazy II'
    why: 'W fazie S masa DNA podwaja się do $4c$, a po mejozie I dzieli się na pół do $2c$, czyli wraca do wartości z fazy G₁, przy jednoczesnej redukcji liczby chromosomów do $n$.'
  - label: 'Podpunkt (b) – stan w metafazie II'
    eq: 'n = 4 \text{ chromosomy dwuchromatydowe}, \quad m_{\text{DNA}} = 2c = 0{,}36\text{ pg}'
    note: 'Po zakończeniu mejozy II każda z czterech gamet będzie miała $n = 4$ chromosomy i $1c = 0{,}18\text{ pg}$ DNA.'
final: '(a)\; 16 \text{ kombinacji}, \qquad (b)\; 4 \text{ chromosomy i } 0{,}36\text{ pg DNA}'
result: 'W metafazie II komórka jest już haploidalna ($n = 4$), ale jej masa DNA nadal odpowiada wyjściowej wartości $2c$, ponieważ chromosomy są dwuchromatydowe.'
```

```scene
model: biologia/wymiana-odcinkow
title: Czy każda wymiana rozdzieli A i B?
experiment: Przesuń kreskę z lewej strony A na prawą stronę B. Kiedy w środkowych rzędach widzisz Ab oraz aB?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Miejsce wymiany
    min: 1
    max: 9
    step: 1
    value: 1
steps:
  - title: Przed oboma genami
    text: Pokazujemy dwie pary chromatyd siostrzanych. Przed wymianą niebieskie mają AB, różowe ab. Dwie środkowe chromatydy wymieniły wszystko na prawo od białej kreski. Czy A i B nadal są razem?
    state:
      wartosc: 1
  - title: Pomiędzy genami
    text: Pierwszy gen zostaje na swoim miejscu, drugi przechodzi na drugą chromatydę. Porównaj litery obu środkowych rzędów z zewnętrznymi. Których zestawów tu wcześniej nie było?
    state:
      wartosc: 5
  - title: Za oboma genami
    text: Końcówki mają różne kolory, ale litery pozostały w wyjściowych parach AB i ab. Pojedyncza wymiana zmienia układ tych dwóch genów tylko wtedy, gdy wypada między nimi.
    state:
      wartosc: 9
```

## Sprawdź się

```quiz
title: Mejoza i zmienność rekombinacyjna
questions:
  - question: 'Co dokładnie rozchodzi się do przeciwnych biegunów komórki podczas anafazy I mejozy?'
    options:
      - text: 'Całe dwuchromatydowe chromosomy homologiczne (centromery nie pękają).'
        correct: true
      - text: 'Pojedyncze chromatydy siostrzane po pęknięciu centromerów.'
        feedback: 'Rozdział chromatyd siostrzanych zachodzi w anafazie mitozy oraz w anafazie II mejozy, a nie w anafazie I.'
      - text: 'Nierozdzielone biwalenty złożone z czterech chromatyd.'
        feedback: 'Biwalenty właśnie w anafazie I ulegają rozdzieleniu na dwa chromosomy homologiczne.'
    explanation: 'Anafaza I jest kluczowym momentem redukcji ploidalności: pary homologów rozdzielają się, dzięki czemu każdy biegun otrzymuje po jednym chromosomie z pary.'
  - question: 'Które z poniższych zdarzeń zachodzi podczas profazy I mejozy i tworzy nowe kombinacje alleli w obrębie jednego chromosomu?'
    options:
      - text: 'crossing-over między chromatydami niesiostrzanymi chromosomów homologicznych'
        correct: true
      - text: 'replikacja DNA katalizowana przez polimerazę DNA'
        feedback: 'Replikacja DNA zachodzi wcześniej, w fazie S interfazy, i wiernie kopiuje istniejące sekwencje zamiast je rekombinować.'
      - text: 'cytokineza dzieląca cytoplazmę na cztery komórki'
        feedback: 'Cytokineza kończy podziały, ale nie zmienia układu alleli na chromosomach.'
    explanation: 'Podczas crossing-over w profazie I chromatydy niesiostrzane wymieniają odcinki DNA, tworząc zrekombinowane chromosomy o nowych układach alleli.'
  - question: 'W komórce organizmu diploidalnego o $2n = 12$ chromosomach zakończyła się właśnie mejoza I (wraz z cytokinezą I). Ile chromosomów i ile cząsteczek DNA (chromatyd) znajduje się w jednej z dwóch powstałych komórek?'
    options:
      - text: '6 chromosomów i 12 cząsteczek DNA'
        correct: true
      - text: '6 chromosomów i 6 cząsteczek DNA'
        feedback: 'Taki stan ($n, 1c$) powstanie dopiero po zakończeniu mejozy II. Po mejozie I każdy z 6 chromosomów wciąż ma dwie chromatydy.'
      - text: '12 chromosomów i 12 cząsteczek DNA'
        feedback: 'Liczba chromosomów uległa już redukcji z 12 do 6 podczas mejozy I.'
    explanation: 'Po mejozie I komórka ma $n = 6$ chromosomów, a ponieważ każdy chromosom jest dwuchromatydowy, zawiera $6 \cdot 2 = 12$ cząsteczek DNA ($2c$).'
  - question: 'Dlaczego mejoza ma fundamentalne znaczenie dla zachowania ciągłości gatunków rozmnażających się płciowo?'
    options:
      - text: 'Redukuje liczbę chromosomów w gametach z $2n$ do $n$, co utrzymuje stałą liczbę chromosomów po zapłodnieniu, oraz zwiększa zmienność genetyczną populacji.'
        correct: true
      - text: 'Powoduje szybki wzrost masy ciała i gojenie ran u organizmów dorosłych.'
        feedback: 'Za wzrost ciała i gojenie ran odpowiada mitoza komórek somatycznych, a nie mejoza.'
      - text: 'Zapobiega powstawaniu jakichkolwiek różnic genetycznych między rodzicami a potomstwem.'
        feedback: 'Jest odwrotnie – mejoza aktywnie generuje nowe kombinacje alleli poprzez crossing-over i niezależną segregację chromosomów.'
    explanation: 'Bez redukcji $2n \to n$ liczba chromosomów podwajałaby się w każdym pokoleniu, a brak rekombinacji ograniczyłby zdolności adaptacyjne gatunku.'
```

## Podsumowanie

- **Mejoza** składa się z jednej replikacji DNA i dwóch kolejnych podziałów (mejoza I i mejoza II), w wyniku których z jednej komórki diploidalnej ($2n, 2c$) powstają **cztery genetycznie różne komórki haploidalne ($n, 1c$)**.
- W **anafazie I** rozdzielają się całe dwuchromatydowe chromosomy homologiczne (redukcja $2n \to n$), natomiast w **anafazie II** pękają centromery i rozdzielają się chromatydy siostrzane ($2c \to 1c$).
- **Crossing-over** (wymiana odcinków między chromatydami niesiostrzanymi w profazie I) oraz **niezależna segregacja chromosomów homologicznych** (w metafazie i anafazie I, dająca $2^n$ kombinacji) są głównymi źródłami **zmienności rekombinacyjnej**.
- Mejoza warunkuje ciągłość życia przy rozmnażaniu płciowym, utrzymując stałą liczbę chromosomów gatunku i budując różnorodność biologiczną ułatwiającą przetrwanie w zmiennym środowisku.
