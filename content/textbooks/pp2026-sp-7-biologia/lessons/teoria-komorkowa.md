---
title: Wszystko, co żyje, składa się z komórek
requirements: ["2.1", "1.1", "1.p1.2"]
minutes: 45
status: szkic
goals:
  - przedstawisz trzy założenia teorii komórkowej,
  - opowiesz, jak badacze doszli do tej teorii,
  - opiszesz, jak z jednej komórki powstają dwie,
  - wyjaśnisz, czym teoria naukowa różni się od zwykłego przypuszczenia.
keywords: [teoria komórkowa, komórka, Hooke, Leeuwenhoek, Brown, Schleiden, Schwann, Virchow, podział komórki, chromosom, komórki potomne]
---

## Korek pod mikroskopem

W 1665 roku angielski uczony **Robert Hooke** pokroił korek na cieniutkie plasterki i obejrzał je przez mikroskop. Zobaczył mnóstwo maleńkich, pustych „pokoików”, ułożonych jak plaster miodu. Nazwał je po angielsku *cells* – od łacińskiego słowa *cellula*, czyli „komóreczka”, „mały pokoik”. Po polsku mówimy **komórki**.

Hooke nie wiedział, że patrzy na **martwe komórki** rośliny – zostały z nich tylko ściany. Ale nazwa przetrwała do dziś.

Minęło jeszcze prawie 200 lat, zanim badacze zrozumieli, że komórki są we wszystkim, co żyje.

## Dwieście lat odkryć

```timeline
title: Droga do teorii komórkowej
events:
  - { year: 1665, label: Robert Hooke, text: 'Ogląda korek i nazywa jego „pokoiki” **komórkami**.' }
  - { year: 1674, label: Antoni van Leeuwenhoek, text: 'W kropli wody widzi **żywe** jednokomórkowe organizmy.' }
  - { year: 1831, label: Robert Brown, text: 'Opisuje w komórkach roślin wyraźną kulistą strukturę – **jądro komórkowe**.' }
  - { year: 1838, label: Matthias Schleiden, text: 'Stwierdza, że **wszystkie rośliny** są zbudowane z komórek.' }
  - { year: 1839, label: Theodor Schwann, text: 'Pokazuje, że **zwierzęta** również są zbudowane z komórek. Razem ze Schleidenem formułuje teorię komórkową.' }
  - { year: 1855, label: Rudolf Virchow, text: 'Dodaje: **każda komórka pochodzi z komórki** (po łacinie: *omnis cellula e cellula*).' }
```

Żaden z tych badaczy nie odkrył wszystkiego sam. Każdy dołożył kolejny **dowód**. Tak w nauce powstaje **teoria** – wyjaśnienie, które potwierdza wiele niezależnych obserwacji.

## Teoria komórkowa w trzech zdaniach

```steps
title: Założenia teorii komórkowej
steps:
  - icon: 🧩
    title: 1. Wszystko z komórek
    text: Wszystkie organizmy są zbudowane z komórek – z jednej (jak pantofelek czy bakteria) albo z wielu (jak człowiek, dąb, grzyb).
  - icon: 🔬
    title: 2. Komórka – najmniejsza żywa część
    text: Komórka jest podstawową jednostką **budowy** i **funkcjonowania** organizmu. To najmniejsza część, która sama przejawia życie – odżywia się, oddycha, rośnie, reaguje.
  - icon: ➗
    title: 3. Komórka z komórki
    text: Każda komórka powstaje z innej komórki – przez **podział**. Komórki nie biorą się „znikąd”.
  - title: A dziś?
    text: Dziś wiemy więcej, np. że każda komórka zawiera DNA i przekazuje je komórkom potomnym. To wszystko potwierdza teorię komórkową i ją rozwija.
done: Zapamiętane
```

## Jak z jednej komórki powstają dwie?

Trzecie założenie łatwo powiedzieć. Ale jak to wygląda? Obejrzyj podział komórki zwierzęcej krok po kroku.

```scene
model: biologia/podzial-komorki
title: Podział komórki
caption: Model ma 4 chromosomy (komórka człowieka ma ich 46). Kolory chromosomów są umowne – pokazują, że każda komórka potomna dostaje taki sam komplet.
height: 480
controls:
  - { id: postep, label: Przebieg podziału, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: odtwarzaj, label: Odtwarzaj w pętli, type: toggle }
steps:
  - title: Komórka przed podziałem
    text: Oto komórka, która się podzieli. W jądrze jest **DNA** – rozproszone, cienkie nici. Pod mikroskopem jądro wygląda wtedy jak jednolita plamka.
    state: { postep: 0, odtwarzaj: false }
  - title: Najpierw kopia
    text: Komórka rośnie i **podwaja swoje DNA**. To tak, jakby skopiować całą instrukcję, zanim rozda się ją dwóm osobom.
    state: { postep: 13 }
    focus: jadro
  - title: Chromosomy
    text: DNA zwija się w zwarte **chromosomy**. Teraz widać je pod mikroskopem. Każdy chromosom ma dwie jednakowe połówki – oryginał i kopię.
    state: { postep: 30 }
    focus: chromosomy
  - title: Ustawianie w środku
    text: Znika otoczka jądra. Pojawiają się nitki **wrzeciona podziałowego**. Ustawiają chromosomy w jednym rzędzie, w środku komórki.
    state: { postep: 42 }
    focus: wrzeciono
  - title: Rozdzielenie
    text: Nici wrzeciona rozciągają połówki każdego chromosomu do **przeciwnych biegunów**. Każdy biegun dostaje po jednej połówce każdego chromosomu – pełny komplet.
    state: { postep: 60 }
    focus: chromosomy
  - title: Dwa nowe jądra
    text: Wokół obu kompletów chromosomów powstają **dwa nowe jądra**. Chromosomy znów rozluźniają się w cienkie nici.
    state: { postep: 76 }
    focus: jadro
  - title: Dwie komórki
    text: Na koniec cytoplazma **przewęża się** w środku i rozdziela. Powstają dwie **komórki potomne** – mniejsze od komórki wyjściowej, ale z takim samym DNA. Teraz każda z nich może urosnąć.
    state: { postep: 100 }
    focus: blona
  - title: Jeszcze raz, w całości
    text: Obejrzyj cały podział jeszcze raz. W Twoim ciele takie podziały zachodzą w każdej sekundzie.
    state: { odtwarzaj: true }
parts:
  - id: blona
    name: Błona komórkowa
    text: Pod koniec podziału przewęża się w środku komórki i rozdziela cytoplazmę na dwie części.
  - id: cytoplazma
    name: Cytoplazma
    text: Dzieli się między dwie komórki potomne – razem z organellami, np. mitochondriami.
  - id: jadro
    name: Jądro komórkowe
    text: Przed podziałem jest jedno. Pod koniec podziału powstają **dwa nowe jądra** – po jednym w każdej komórce potomnej.
  - id: chromosomy
    name: Chromosomy
    text: Zwinięte nici **DNA**. Przed podziałem każdy chromosom ma dwie jednakowe połówki. W czasie podziału połówki rozchodzą się do dwóch nowych komórek.
  - id: wrzeciono
    name: Wrzeciono podziałowe
    text: Układ cienkich nici, który ustawia chromosomy w środku komórki, a potem rozciąga ich połówki do przeciwnych biegunów.
```

```callout
kind: zapamietaj
title: Po co komórki się dzielą?
text: Dzięki podziałom komórek **rośniesz**, a rany się **goją**. Podziały **zastępują** też komórki, które się zużyły – np. komórki naskórka i jelita. W ciele człowieka codziennie powstają miliardy nowych komórek.
```

## Czy teoria to „tylko przypuszczenie”?

W codziennej mowie „to tylko teoria” znaczy „ktoś tak sobie myśli”. W nauce jest odwrotnie. **Teoria naukowa** to wyjaśnienie, które sprawdzono na tysiące sposobów i które dobrze tłumaczy wiele faktów.

Teoria komórkowa ma prawie 200 lat. Od tego czasu biolodzy obejrzeli pod mikroskopami komórki niezliczonych gatunków. Nie znaleźli organizmu, który nie byłby zbudowany z komórek.

```callout
kind: ciekawostka
title: A wirusy?
text: Wirusy nie są zbudowane z komórek. Nie odżywiają się, nie oddychają i nie rozmnażają się same – mogą się namnażać tylko wewnątrz cudzej komórki. Dlatego biolodzy nie zaliczają ich do organizmów.
```

## Sprawdź się

```order
task: Ułóż odkrycia w kolejności – od najwcześniejszego.
items:
  - Robert Hooke nazywa „pokoiki” w korku komórkami
  - Antoni van Leeuwenhoek widzi żywe jednokomórkowe organizmy
  - Robert Brown opisuje jądro komórkowe
  - Schleiden i Schwann formułują teorię komórkową
  - Rudolf Virchow – każda komórka pochodzi z komórki
```

```quiz
title: Pięć pytań
questions:
  - question: Które zdanie jest założeniem teorii komórkowej?
    options:
      - text: Każda komórka powstaje z innej komórki.
        correct: true
      - text: Wszystkie komórki mają ścianę komórkową.
        feedback: Komórki zwierzęce nie mają ściany.
      - text: Komórki są widoczne gołym okiem.
    explanation: Trzy założenia – wszystko z komórek, komórka to podstawowa jednostka życia, komórka powstaje z komórki.
  - question: Co zobaczył Robert Hooke w korku?
    options:
      - text: Ściany martwych komórek roślinnych.
        correct: true
      - text: Żywe bakterie.
        feedback: Bakterie opisał Leeuwenhoek.
      - text: Jądra komórkowe.
  - question: Co dzieje się z DNA, zanim komórka się podzieli?
    options:
      - text: Podwaja się – powstaje kopia.
        correct: true
      - text: Znika.
      - text: Przechodzi w całości do jednej komórki potomnej.
        feedback: Wtedy druga komórka nie miałaby DNA.
    explanation: Dzięki kopiowaniu każda komórka potomna dostaje pełny komplet DNA.
  - question: Zaznacz wszystkie powody, dla których komórki w ciele człowieka się dzielą.
    multiple: true
    options:
      - { text: wzrost organizmu, correct: true }
      - { text: gojenie się ran, correct: true }
      - { text: zastępowanie zużytych komórek, correct: true }
      - { text: żeby komórki stały się większe, feedback: Po podziale komórki potomne są mniejsze – rosną dopiero potem. }
  - question: Dlaczego wirusów nie zalicza się do organizmów?
    options:
      - text: Nie są zbudowane z komórek i nie namnażają się samodzielnie.
        correct: true
      - text: Bo są za małe.
        feedback: Wielkość nie decyduje – bakterie też są bardzo małe, a są organizmami.
      - text: Bo wywołują choroby.
        feedback: Niektóre bakterie też wywołują choroby, a są organizmami.
```

## Podsumowanie

- **Teoria komórkowa**: wszystkie organizmy są zbudowane z komórek; komórka to podstawowa jednostka budowy i funkcjonowania; każda komórka powstaje z innej komórki.
- Do teorii doprowadziły odkrycia wielu badaczy: Hooke'a, Leeuwenhoeka, Browna, Schleidena, Schwanna i Virchowa.
- Przed podziałem komórka **podwaja DNA**; w czasie podziału chromosomy rozchodzą się do dwóch nowych jąder, a cytoplazma dzieli się na dwie **komórki potomne**.
- Dzięki podziałom rośniemy, goją się rany i odnawiają tkanki.
- **Teoria naukowa** to dobrze sprawdzone wyjaśnienie wielu faktów, a nie luźne przypuszczenie.
