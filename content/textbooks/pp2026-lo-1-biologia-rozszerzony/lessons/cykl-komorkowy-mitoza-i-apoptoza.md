---
title: Cykl komórkowy, przebieg mitozy i znaczenie apoptozy
requirements: ["IV.3", "IV.4", "IV.5", "IV.6", "IV.8"]
minutes: 50
status: recenzja
goals:
  - 'opiszesz kolejne etapy cyklu komórkowego oraz zmiany zawartości DNA (c) i liczby chromosomów (n),'
  - 'uzasadnisz, dlaczego replikacja DNA w fazie S musi poprzedzać podział komórki,'
  - 'rozpoznasz i opiszesz etapy kariokinezy oraz cytokinezy w mitozie komórki zwierzęcej i roślinnej,'
  - 'wyjaśnisz biologiczne znaczenie mitozy oraz apoptozy w rozwoju i homeostazie organizmów wielokomórkowych.'
keywords: [cykl komórkowy, interfaza, faza S, mitoza, kariokineza, cytokineza, profaza, metafaza, anafaza, telofaza, apoptoza, nekroza]
---

## Dlaczego zadrapanie skóry goi się w kilka dni?

Kiedy skaleczysz skórę dłoni, rana zamyka się w ciągu kilku dni nową warstwą naskórka, a złamana kość zrasta się w kilka tygodni. Nowe komórki nie powstają z niczego – każda z nich jest kopią żywej komórki macierzystej organizmu.

Aby tkanka działała prawidłowo, każda komórka potomna musi otrzymać kompletny zestaw chromosomów, a uszkodzone komórki muszą zostać bezpiecznie usunięte. Zrozumienie tych dwóch procesów wyjaśnia mechanizm wzrostu i regeneracji oraz przyczyny powstawania nowotworów. Ta wiedza przygotuje Cię bezpośrednio do lekcji o mejozie, genetyce i rozwoju organizmów.

```recap
title: Zanim zaczniesz – przypomnij sobie chromatynę, replikację i budowę komórki
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć pojęcia potrzebne w tej lekcji.
tabs:
  - label: Chromosomy i replikacja DNA
    text: 'Przed podziałem komórki każda cząsteczka DNA ulega replikacji semikonserwatywnej. Dzięki temu każdy chromosom metafazowy składa się z dwóch identycznych chromatyd siostrzanych połączonych centromerem.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organizacja-chromatyny-i-mechanizm-replikacji-dna
    linkLabel: 'Wróć do lekcji o chromatynie i replikacji'
  - label: Ściana komórkowa i aparat Golgiego
    text: 'Komórki roślinne otacza sztywna ściana celulozowa, a pęcherzyki aparatu Golgiego dostarczają budulca do tworzenia nowych błon i przegród.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: 'Wróć do lekcji o organellach i porównaniu komórek'
  - label: Komórki różnych organizmów
    text: 'Komórki eukariotyczne zamykają materiał genetyczny w jądrze komórkowym, natomiast różnią się obecnością ściany komórkowej oraz plastydów.'
    link: /lekcja/pp2025-sp-5-biologia/komorki-roznych-organizmow
    linkLabel: 'Wróć do podstaw o budowie komórek'
```

## Cykl komórkowy – znacznie więcej niż sam podział

Życie dzielącej się komórki eukariotycznej od chwili jej powstania do podziału na dwie komórki potomne nazywamy **cyklem komórkowym**. Wbrew pozorom sam podział (faza $M$) zajmuje zwykle zaledwie około 10% czasu trwania cyklu.

Pozostałe 90% czasu przypada na **interfazę**, podczas której komórka rośnie, pełni swoje funkcje metaboliczne i przygotowuje się do podziału. W interfazie wyróżniamy trzy kolejno następujące fazy:

- **Faza $G_1$ (wzrostu przed replikacją):** komórka powiększa swoją objętość, intensywnie syntetyzuje białka i namnaża organelle (np. mitochondria). Chromosomy są jednochromatydowe.
- **Faza $S$ (syntezy DNA):** zachodzi replikacja całego jądrowego DNA oraz synteza białek histonowych. Ilość DNA w jądrze podwaja się, a każdy chromosom zyskuje drugą chromatydę siostrzaną.
- **Faza $G_2$ (przygotowania do podziału):** komórka gromadzi energię w postaci ATP oraz wytwarza białka niezbędne do zbudowania wrzeciona podziałowego (np. tubulinę).

Nie wszystkie komórki dzielą się przez całe życie. Część komórek po fazie $G_1$ przechodzi w fazę spoczynkową **$G_0$**, w której nie przygotowuje się do podziału, lecz realizuje wyspecjalizowane zadania (przykładem są dojrzałe neurony i komórki mięśnia sercowego).

```callout
kind: uwaga
title: Dlaczego replikacja DNA w fazie S jest konieczna?
text: 'Gdyby komórka diploidalna podzieliła się bez wcześniejszej replikacji DNA, każda z komórek potomnych otrzymałaby tylko połowę potrzebnej informacji genetycznej. Takie komórki nie potrafiłyby wytwarzać wszystkich niezbędnych białek i szybko by obumarły. Replikacja w fazie $S$ gwarantuje zachowanie stałej liczby chromosomów i pełnego zestawu genów w kolejnych pokoleniach komórek.'
```

## Zmiany zawartości DNA ($c$) i liczby chromosomów ($n$) w mitozie

W biologii **ploidalność** oznacza liczbę podstawowych zestawów chromosomów w komórce i zapisujemy ją symbolem **$n$**. Komórka z pojedynczym zestawem jest **haploidalna ($n$)** (u człowieka $n = 23$), a komórka ciała z dwoma zestawami tworzącymi pary jest **diploidalna ($2n$)** (u człowieka $2n = 46$).

Symbolem **$c$** oznaczamy natomiast ilość jądrowego DNA odpowiadającą jednemu zestawowi chromosomów jednochromatydowych. Symbol $c$ nie jest tym samym co $n$: w fazie $G_1$ komórka diploidalna ma $2n$ chromosomów i $2c$ DNA. Po replikacji w fazie $S$ ilość DNA rośnie do $4c$, lecz liczba chromosomów nadal wynosi $2n$, bo siostrzane chromatydy łączy jeden centromer.

```derivation
title: 'Śledzenie zmian $n$ oraz $c$ w cyklu komórkowym z mitozą'
intro: 'Prześledźmy bilans chromosomów i DNA dla diploidalnej komórki człowieka ($2n = 46$) przez cały cykl komórkowy.'
task: 'G_1 \rightarrow S \rightarrow G_2 \rightarrow \text{mitoza} \rightarrow \text{dwie komórki potomne}'
idea: 'Liczbę chromosomów liczymy po liczbie centromerów, a zawartość DNA ($c$) po liczbie cząsteczek DNA (chromatyd).'
steps:
  - label: 'Faza G₁ (przed replikacją)'
    eq: '2n = 46 \text{ chromosomów jednochromatydowych}, \quad 2c \text{ DNA}'
    op: 'Replikacja DNA w fazie S'
    why: 'Każda cząsteczka DNA zostaje skopiowana, lecz obie kopie (chromatydy siostrzane) pozostają złączone wspólnym centromerem.'
  - label: 'Faza G₂, profaza i metafaza'
    eq: '2n = 46 \text{ chromosomów dwuchromatydowych}, \quad 4c \text{ DNA}'
    op: 'Pęknięcie centromerów w anafazie'
    why: 'Chromatydy siostrzane rozłączają się i od tej chwili każda z nich jest samodzielnym chromosomem potomnym, ale nadal znajdują się w jednej komórce.'
  - label: 'Anafaza i wczesna telofaza (w całej komórce przed cytokinezą)'
    eq: '4n = 92 \text{ chromosomy jednochromatydowe (po } 2n = 46 \text{ i } 2c \text{ na biegun)}, \quad 4c \text{ DNA}'
    op: 'Cytokineza (podział cytoplazmy na dwie komórki)'
    why: 'Powstają dwie oddzielne komórki potomne, z których każda przejmuje dokładnie jeden biegun jądrowy.'
  - label: 'Dwie komórki potomne (nowa faza G₁)'
    eq: '2 \times \left(2n = 46 \text{ chromosomów jednochromatydowych}, \quad 2c \text{ DNA}\right)'
    note: 'Każda komórka potomna ma identyczny garnitur chromosomowy i taką samą ilość DNA jak komórka macierzysta na starcie.'
final: '(2n, 2c) \xrightarrow{S} (2n, 4c) \xrightarrow{\text{mitoza}} 2 \times (2n, 2c)'
result: 'Mitoza wiernie zachowuje zarówno ploidalność ($2n \to 2n$), jak i wyjściową ilość DNA ($2c \to 2c$) w każdej komórce potomnej.'
```

```scene
model: biologia/licznik-dna
title: Czy podwojenie DNA oznacza dwa razy więcej chromosomów?
experiment: Przejdź od G₁ do fazy po skopiowaniu DNA. Których elementów przybyło? Porównaj liczbę ciemnych środków i kolorowych kresek.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Etap
    value: 0
    options:
      - label: G₁
        value: 0
      - label: Po fazie S
        value: 1
      - label: Po mitozie
        value: 2
steps:
  - title: Jedna para
    text: W tej uproszczonej komórce jest jedna para chromosomów. Ciemny punkt oznacza okolicę centromeru. W tym modelu każdy punkt odpowiada jednemu chromosomowi. Każda kolorowa kreska przedstawia chromatydę z jedną dwuniciową cząsteczką DNA.
    state:
      wartosc: 0
  - title: Po kopiowaniu
    text: DNA się podwoiło. Każde dwie połączone chromatydy siostrzane wciąż tworzą jeden chromosom. Policz najpierw ciemne punkty, potem kolorowe kreski.
    state:
      wartosc: 1
  - title: Podział zakończony
    text: Po rozdzieleniu chromatyd i podziale komórki każda z dwóch komórek ma po jednej kopii obu chromosomów. Spójrz tylko na jedną z nich i porównaj ją z początkiem.
    state:
      wartosc: 2
```

## Przebieg mitozy – cztery etapy kariokinezy i podział cytoplazmy

Podział komórki (faza $M$) obejmuje dwa powiązane, lecz różne procesy. **Kariokineza** to precyzyjny podział jądra komórkowego i rozdzielenie chromosomów do dwóch jąder potomnych – nie rozdziela ona jeszcze samej komórki na dwie części. **Cytokineza** to podział cytoplazmy wraz z organellami, który zamyka podział i tworzy dwie odrębne komórki (sama cytokineza nie dzieli materiału genetycznego).

Aby rozpoznać poszczególne etapy mitozy na rysunku lub preparacie mikroskopowym, zwracaj uwagę na wygląd chromatyny, obecność otoczki jądrowej i położenie chromosomów.

```scene
model: biologia/podzial-komorki
title: Mitoza i cytokineza krok po kroku
caption: 'Model 3D komórki zwierzęcej o 4 chromosomach ($2n = 4$; u człowieka $2n = 46$). Kolory chromosomów są umowne i pozwalają śledzić, że oba bieguny dostają identyczny zestaw chromatyd. Przesuwaj suwak „Postęp podziału” albo włącz odtwarzanie.'
height: 480
start: steps
params: { postep: 0, odtwarzaj: false }
steps:
  - title: Interfaza – przygotowanie do podziału
    text: 'Komórka rośnie i podwaja DNA w fazie $S$. Wewnątrz zachowanej otoczki jądrowej widać luźną **chromatynę** oraz wyraźne jąderko.'
    state: { postep: 8, odtwarzaj: false }
    focus: jadro
  - title: Profaza – kondensacja chromosomów
    text: 'Chromatyna spiralizuje się w widoczne dwuchromatydowe **chromosomy**. Zanika jąderko i rozpada się otoczka jądrowa, a na biegunach formuje się wrzeciono podziałowe.'
    state: { postep: 25, odtwarzaj: false }
    focus: chromosomy
  - title: Metafaza – płytka równikowa
    text: 'Maksymalnie skondensowane chromosomy ustawiają się w płaszczyźnie równikowej komórki. Włókna **wrzeciona podziałowego** przyłączają się do kinetochorów po obu stronach centromerów.'
    state: { postep: 40, odtwarzaj: false }
    focus: wrzeciono
  - title: Anafaza – rozdział chromatyd siostrzanych
    text: 'Centromery pękają, a skracające się włókna wrzeciona ciągną **chromatydy siostrzane** (już jako chromosomy potomne) do przeciwnych biegunów komórki.'
    state: { postep: 56, odtwarzaj: false }
    focus: chromosomy
  - title: Telofaza – odtworzenie dwóch jąder
    text: 'Na obu biegunach chromosomy dekondensują z powrotem do luźnej chromatyny. Wokół obu grup odtwarzają się nowe otoczki jądrowe i jąderka, a wrzeciono zanika.'
    state: { postep: 76, odtwarzaj: false }
    focus: jadro
  - title: Cytokineza – dwie komórki potomne
    text: 'W komórce zwierzęcej **błona komórkowa** wpukla się w płaszczyźnie równikowej, tworząc bruzdę podziałową. Cytoplazma dzieli się i powstają dwie genetycznie identyczne komórki.'
    state: { postep: 98, odtwarzaj: false }
    focus: blona
parts:
  - id: blona
    name: Błona komórkowa
    text: 'Otacza komórkę zwierzęcą; w czasie cytokinezy wpukla się do środka pod wpływem pierścienia kurczliwego z mikrofilamentów aktynowych.'
  - id: cytoplazma
    name: Cytoplazma
    text: 'Wypełnia wnętrze komórki wraz z organellami, które ulegają rozdziałowi między obie komórki potomne.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Zawiera materiał genetyczny. Jego otoczka rozpada się pod koniec profazy i odtwarza w telofazie wokół dwóch nowych jąder.'
  - id: chromosomy
    name: Chromosomy
    text: 'Silnie skondensowana chromatyna. W metafazie są najlepiej widoczne, co wykorzystuje się do badania kariotypu.'
  - id: wrzeciono
    name: Wrzeciono podziałowe
    text: 'Układ mikrotubul odpowiedzialny za precyzyjne ustawienie chromosomów w metafazie i ich rozciągnięcie do biegunów w anafazie.'
controls:
  - { id: postep, label: Postęp podziału, type: slider, min: 0, max: 100, step: 2, value: 0, unit: '%' }
  - { id: odtwarzaj, label: Odtwarzaj w pętli, type: toggle, value: false }
```

### Cytokineza w komórce zwierzęcej i roślinnej

Sposób podziału cytoplazmy zależy od obecności sztywnej ściany komórkowej:

- **Komórka zwierzęca** nie ma ściany komórkowej, więc pod błoną tworzy się **pierścień kurczliwy** zbudowany z białek aktyny i miozyny. Pierścień zaciska się od zewnątrz do środka, pogłębiając **bruzdę podziałową**, aż do rozdzielenia obu komórek.
- **Komórka roślinna** ma sztywną ścianę celulozową, której nie można przewęzić. W środku komórki z pęcherzyków aparatu Golgiego powstaje **przegroda pierwotna** (przy udziale układu mikrotubul zwanego fragmoplastem), która rozrasta się od środka na zewnątrz ku bocznym ścianom.

## Biologiczne znaczenie mitozy i apoptozy

Mitoza zapewnia ciągłość informacji genetycznej między pokoleniami komórek i organizmów. Umożliwia:

- **wzrost i rozwój** organizmów wielokomórkowych – z pojedynczej zygoty powstają biliony komórek somatycznych o tym samym genomie,
- **regenerację i odnowę tkanek** – zastępowanie zużytych komórek naskórka, nabłonka jelit czy krwinek,
- **rozmnażanie bezpłciowe** – np. podział komórek jednokomórkowych protistów lub wegetatywne rozmnażanie roślin z sadzonek,
- **powstawanie gamet u haploidalnych pokoleń roślin** (gametofitów), ponieważ komórki haploidalne nie mogą już zredukować liczby chromosomów.

Zdrowy organizm wielokomórkowy potrzebuje jednak nie tylko podziałów, lecz także kontrolowanego usuwania zbędnych lub uszkodzonych komórek. Ten uporządkowany, zaprogramowany genetycznie proces nazywamy **apoptozą** – nie jest to przypadkowe zniszczenie komórki w wyniku urazu ani zatrucia.

```callout
kind: definicja
title: Apoptoza – programowana śmierć komórki
text: '**Apoptoza** to genetycznie zaprogramowana, kontrolowana śmierć komórki. Komórka obkurcza się, tnie własne DNA na fragmenty i rozpada się na otoczone błoną **ciałka apoptotyczne**, które pochłaniają komórki żerne (fagocyty). W przeciwieństwie do martwicy apoptoza nie wywołuje w tkance stanu zapalnego.'
```

Apoptozę należy ściśle odróżnić od **nekrozy (martwicy)**, czyli gwałtownej, niekontrolowanej śmierci wywołanej urazem, oparzeniem, niedotlenieniem lub toksyną. W nekrozie komórka pęcznieje i pęka, wylewając enzymy do otoczenia i wywołując bolesny stan zapalny.

```steps
title: Gdzie apoptoza warunkuje prawidłowe działanie organizmu?
steps:
  - icon: 🖐️
    title: 1. Kształtowanie narządów w rozwoju zarodkowym
    text: 'U ludzkiego zarodka palce dłoni i stóp są początkowo połączone błoną skórną. Apoptoza usuwa komórki tych błon, rozdzielając palce. Podobnie zanika ogon u przeobrażającej się kijanki.'
  - icon: 🛡️
    title: 2. Eliminacja komórek uszkodzonych i zakażonych
    text: 'Gdy DNA komórki dozna poważnych, nienaprawialnych uszkodzeń albo komórka zostanie zakażona wirusem, uruchomienie apoptozy chroni organizm przed rozwojem nowotworu lub rozprzestrzenianiem infekcji.'
  - icon: ⚖️
    title: 3. Selekcja komórek układu odpornościowego
    text: 'W grasicy apoptoza usuwa niedojrzałe limfocyty T, które atakowałyby własne tkanki organizmu. Zapobiega to rozwojowi chorób autoimmunologicznych.'
done: Rola apoptozy jest jasna
```

```reveal
title: 'Zadanie problemowe: skutki zablokowania punktów kontrolnych i apoptozy'
prompt: 'Komórka nabłonka skóry doznała pod wpływem promieniowania UV licznych mutacji w genach regulujących cykl komórkowy. W prawidłowej komórce w takiej sytuacji zatrzymuje się faza $G_1$ lub uruchamia apoptoza. Wyjaśnij, do jakich konsekwencji dla organizmu może doprowadzić zablokowanie apoptozy w takiej komórce.'
hint: 'Zastanów się, co stanie się z nienaprawionymi mutacjami podczas kolejnych podziałów mitotycznych.'
answer: 'Jeśli apoptoza zostanie zablokowana, uszkodzona komórka nie ulegnie eliminacji i przejdzie do fazy $S$ oraz kolejnych podziałów mitotycznych. Przekaże swoje mutacje wszystkim komórkom potomnym, a w kolejnych cyklach będą gromadzić się następne błędy w DNA. Może to doprowadzić do utraty kontroli nad podziałami komórkowymi i rozwoju **nowotworu**.'
```

## Sprawdź się

```quiz
title: Cykl komórkowy, mitoza i apoptoza
questions:
  - question: 'Komórka diploidalna psa ma w fazie G₁ cyklu komórkowego $2n = 78$ chromosomów i zawartość DNA równą $2c$. Jakie wartości $n$ i $c$ opisują tę samą komórkę w metafazie mitozy?'
    options:
      - text: '$2n = 78$ chromosomów (dwuchromatydowych) oraz $4c$ DNA'
        correct: true
      - text: '$4n = 156$ chromosomów oraz $4c$ DNA'
        feedback: 'W fazie S podwaja się ilość DNA, ale siostrzane chromatydy pozostają złączone wspólnym centromerem, więc liczba chromosomów w metafazie wciąż wynosi 78.'
      - text: '$2n = 78$ chromosomów oraz $2c$ DNA'
        feedback: 'Przed wejściem w mitozę komórka przeszła fazę S, podczas której zawartość DNA podwoiła się z 2c do 4c.'
    explanation: 'Replikacja w fazie S podwaja ilość DNA ($2c \to 4c$), zamieniając chromosomy jednochromatydowe w dwuchromatydowe bez zwiększania liczby centromerów.'
  - question: 'Pod mikroskopem widać komórkę roślinną, w której brak otoczki jądrowej, a dwuchromatydowe chromosomy leżą w jednym rzędzie w płaszczyźnie równikowej. Która to faza mitozy?'
    options:
      - text: 'metafaza'
        correct: true
      - text: 'profaza'
        feedback: 'W profazie chromosomy są jeszcze rozproszone w obrębie rozpadającego się jądra i nie tworzą płytki równikowej.'
      - text: 'anafaza'
        feedback: 'W anafazie chromatydy siostrzane są już rozdzielone i przemieszczają się ku przeciwnym biegunom.'
    explanation: 'Ułożenie maksymalnie skondensowanych chromosomów w płaszczyźnie równikowej (płytka metafazowa) jest najbardziej charakterystyczną cechą metafazy.'
  - question: 'Dlaczego w komórce roślinnej cytokineza nie przebiega przez utworzenie bruzdy podziałowej, lecz przegrody pierwotnej?'
    options:
      - text: 'Ponieważ komórkę roślinną otacza sztywna ściana komórkowa, której pierścień kurczliwy nie mógłby przewęzić.'
        correct: true
      - text: 'Ponieważ komórki roślinne nie posiadają błony komórkowej ani aparatu Golgiego.'
        feedback: 'Komórki roślinne mają błonę komórkową i aparat Golgiego – to właśnie pęcherzyki aparatu Golgiego budują przegrodę pierwotną.'
      - text: 'Ponieważ w komórkach roślinnych w ogóle nie zachodzi kariokineza.'
        feedback: 'Kariokineza w komórkach roślinnych zachodzi standardowo przez profazę, metafazę, anafazę i telofazę.'
    explanation: 'Obecność sztywnej ściany celulozowej wymusza budowę nowej przegrody od środka komórki na zewnątrz z materiału dostarczanego przez pęcherzyki aparatu Golgiego.'
  - question: 'Czym apoptoza różni się od nekrozy (martwicy)?'
    options:
      - text: 'Apoptoza jest procesem genetycznie zaprogramowanym, w którym komórka rozpada się na ciałka apoptotyczne bez wywoływania stanu zapalnego.'
        correct: true
      - text: 'Apoptoza zachodzi wyłącznie po oparzeniu lub mechanicznym zmiażdżeniu tkanki.'
        feedback: 'Nagłe uszkodzenia mechaniczne lub termiczne wywołują nekrozę, a nie kontrolowaną apoptozę.'
      - text: 'W apoptozie komórka pęka, a jej enzymy trawią sąsiednie zdrowe komórki.'
        feedback: 'Pękanie błony i wylewanie zawartości to cechy nekrozy; w apoptozie błona pozostaje szczelna w postaci ciałek apoptotycznych.'
    explanation: 'Apoptoza jest czystym, regulowanym mechanizmem usuwania komórek, który nie uszkadza sąsiednich tkanek i nie uruchamia reakcji zapalnej.'
```

## Podsumowanie

- **Cykl komórkowy** składa się z interfazy ($G_1$, $S$, $G_2$) oraz fazy podziału $M$ (kariokineza i cytokineza); komórki niedzielące się przechodzą w fazę $G_0$.
- Replikacja DNA w fazie $S$ podwaja zawartość DNA ($2c \to 4c$), co jest warunkiem koniecznym do przekazania obu komórkom potomnym pełnego zestawu genów ($2n, 2c$).
- Kariokineza mitotyczna przebiega przez **profazę** (kondensacja chromatyny), **metafazę** (płytka równikowa), **anafazę** (rozdział chromatyd siostrzanych) i **telofazę** (odtworzenie dwóch jąder).
- **Mitoza** umożliwia wzrost, regenerację tkanek i rozmnażanie bezpłciowe przy zachowaniu identycznego materiału genetycznego.
- **Apoptoza** (programowana śmierć komórki bez stanu zapalnego) modeluje narządy w rozwoju zarodkowym oraz usuwa komórki uszkodzone, zakażone i autoreaktywne.
