---
title: Replikacja DNA – jak komórka kopiuje instrukcję
requirements: ["V.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega komplementarność nici DNA,'
  - 'opiszesz przebieg replikacji DNA krok po kroku,'
  - 'wskażesz, dlaczego budowa podwójnej helisy umożliwia dokładne kopiowanie DNA,'
  - 'podasz znaczenie replikacji DNA dla komórki i organizmu.'
keywords: [replikacja DNA, podwójna helisa, nić DNA, nukleotyd, komplementarność, pary zasad, matryca, podział komórki, mutacja]
---

## Jedna instrukcja, miliardy kopii

Twoje życie zaczęło się od jednej komórki – zygoty. Dziś Twoje ciało liczy około 30 bilionów komórek. Prawie w każdej z nich jest kompletne DNA, takie samo jak w zygocie.

Każda z tych komórek powstała z podziału innej komórki. Przed każdym podziałem komórka musiała więc skopiować swoje DNA – ponad 6 miliardów par liter – i to prawie bez pomyłek. Jak to możliwe?

```recap
title: Zanim zaczniesz – przypomnij sobie budowę DNA
prompt: Wybierz kartę, jeśli chcesz odświeżyć któreś pojęcie.
tabs:
  - label: Dwie nici
    text: 'DNA to dwie długie nici połączone szczeblami, skręcone w **podwójną helisę**.'
    link: /lekcja/pp2025-sp-8-biologia/dna-instrukcja-zycia
    linkLabel: 'Wróć do lekcji „DNA i mutacje”'
  - label: Cztery litery
    text: 'Każdy szczebel to dwie cegiełki – **nukleotydy**. Są cztery ich rodzaje, oznaczane literami A, T, G i C.'
  - label: Pary liter
    text: 'Naprzeciw **A** zawsze stoi **T**, a naprzeciw **G** zawsze **C**.'
```

## Komplementarność – jedna nić wyznacza drugą

Zacznij od zagadki. Górna nić fragmentu DNA ma litery: **A T G C C A**. Jakie litery stoją naprzeciw nich na dolnej nici?

Wystarczy zastosować regułę par: A z T, G z C. Dolna nić musi mieć litery **T A C G G T**. Innej możliwości nie ma.

Tę cechę DNA nazywamy **komplementarnością**. Nici pasują do siebie jak dwie połówki rozerwanego biletu. Gdy masz jedną połówkę, wiesz dokładnie, jak wygląda druga.

```callout
kind: definicja
title: Komplementarność nici DNA
text: '**Komplementarność** to dopasowanie nukleotydów w parach: **A łączy się zawsze z T**, a **G zawsze z C**. Dzięki temu kolejność liter na jednej nici jednoznacznie wyznacza kolejność liter na drugiej.'
```

Litery różnią się kształtem i liczbą miejsc, którymi mogą się łączyć. A i T łączą się dwoma słabymi wiązaniami, a G i C – trzema. Para A–G albo T–C po prostu do siebie nie pasuje.

## Replikacja krok po kroku

Kopiowanie DNA nazywamy **replikacją**. Zobacz, jak przebiega na krótkim fragmencie.

```scene
model: biologia/replikacja-dna
title: Replikacja DNA
caption: 'Model uproszczony: helisę rozprostowano, pominięto enzymy, pokazano 10 par liter zamiast milionów. Biała nić jest stara, limonkowa – nowa. Suwak „Postęp” albo przycisk „Kopiuj DNA” prowadzą przez całe kopiowanie.'
height: 480
start: steps
params: { postep: 0, blad: false }
steps:
  - title: Przed kopiowaniem
    text: 'Fragment DNA: dwie **stare nici** połączone parami liter. Komórka zaraz się podzieli, więc musi mieć dwie takie cząsteczki.'
    state: { postep: 0, blad: false }
    focus: stara-nic
  - title: Nici się rozchodzą
    text: 'Specjalne białka rozrywają słabe wiązania między literami w parach. Nici rozchodzą się jak zamek błyskawiczny. Miejsce, w którym to się dzieje, przesuwa się wzdłuż cząsteczki.'
    state: { postep: 35, blad: false }
    focus: widelki
  - title: Wolne nukleotydy czekają
    text: 'W jądrze komórki pływa wiele wolnych **nukleotydów** – cegiełek z literami A, T, G i C. Komórka wytworzyła je z substancji z pożywienia.'
    state: { postep: 35, blad: false }
    focus: nukleotydy
  - title: Dobudowa według pary
    text: 'Do każdej odsłoniętej litery starej nici przyłącza się pasujący nukleotyd: do A – T, do G – C. Kolejne nukleotydy łączą się ze sobą w **nową nić**.'
    state: { postep: 70, blad: false }
    focus: nowa-nic
  - title: Dwie jednakowe cząsteczki
    text: 'Powstały dwie cząsteczki DNA o identycznej kolejności liter. Każda ma **jedną nić starą i jedną nową**.'
    state: { postep: 100, blad: false }
    focus: kopie
  - title: Twoja kolej
    text: 'Ustaw suwak na 0 i naciśnij **Kopiuj DNA**. Porównaj litery górnej kopii z literami dolnej. Czy kolejność par jest w obu taka sama?'
    state: { postep: 0, blad: false }
parts:
  - id: stara-nic
    name: Stara nić
    text: 'Nić z cząsteczki, która istniała przed kopiowaniem. Służy jako wzór (matryca) – według jej liter powstaje nowa nić.'
  - id: widelki
    name: Miejsce rozplatania
    text: 'Tu pękają wiązania między literami w parach i nici się rozchodzą. W komórce rozplatanie i dobudowa zachodzą w wielu miejscach cząsteczki jednocześnie.'
  - id: nukleotydy
    name: Wolne nukleotydy
    text: 'Cegiełki DNA z literami A, T, G i C. Przyłącza się tylko ten nukleotyd, który pasuje do litery na starej nici.'
  - id: nowa-nic
    name: Nowa nić
    text: 'Powstaje z wolnych nukleotydów dobranych według reguły par. Kolejność jej liter wyznacza stara nić.'
  - id: pary
    name: Pary liter
    text: 'A zawsze z T, G zawsze z C. Ta reguła sprawia, że nowa nić jest dokładnym dopełnieniem starej.'
  - id: kopie
    name: Dwie kopie
    text: 'Dwie cząsteczki DNA o tej samej kolejności liter. Każda ma jedną nić starą i jedną nową.'
controls:
  - { id: postep, label: Postęp kopiowania, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
```

```callout
kind: definicja
title: Replikacja DNA
text: '**Replikacja DNA** to kopiowanie cząsteczki DNA. Nici rozchodzą się, a do każdej z nich przyłączają się pasujące nukleotydy. Z jednej cząsteczki powstają dwie identyczne. Każda zawiera jedną nić starą i jedną nową.'
```

## Dlaczego właśnie podwójna helisa?

Budowa DNA jest jak gotowa instrukcja kopiowania. Działają tu trzy cechy naraz.

```steps
title: Jak budowa DNA umożliwia replikację?
steps:
  - icon: 2️⃣
    title: Dwie nici – dwa wzory
    text: 'Każda z dwóch nici może posłużyć jako wzór do zbudowania nowej. Dlatego z jednej cząsteczki powstają od razu dwie.'
  - icon: 🧩
    title: Komplementarność – bez zgadywania
    text: 'Do litery na starej nici pasuje tylko jeden rodzaj nukleotydu. Kolejność liter w nowej nici jest więc z góry wyznaczona, a kopia – dokładna.'
  - icon: 🤐
    title: Słabe wiązania w parach, mocne wzdłuż nici
    text: 'Litery w parach łączą słabe wiązania, więc nici łatwo rozdzielić jak zamek błyskawiczny. Nukleotydy wzdłuż nici łączą mocne wiązania, więc przy rozplataniu nić się nie rozpada, a kolejność liter zostaje zachowana.'
done: Rozumiem
```

```callout
kind: ciekawostka
title: Odkrycie podwójnej helisy
text: 'Budowę DNA opisali w 1953 roku James Watson i Francis Crick, korzystając m.in. ze zdjęć rentgenowskich wykonanych przez Rosalind Franklin. W swoim krótkim artykule zauważyli, że dopasowanie liter w parach od razu podsuwa sposób, w jaki DNA może być kopiowane.'
```

## Po co komórka kopiuje DNA?

Replikacja zachodzi zawsze **przed podziałem komórki**. Gdy komórka dzieli się na dwie, każda komórka potomna dostaje jedną z dwóch kopii. Dzięki temu obie mają kompletną i taką samą informację genetyczną.

To ma znaczenie w wielu sytuacjach:

- **wzrost** – z jednej zygoty powstają biliony komórek o tym samym DNA,
- **odnawianie tkanek** – naskórek, wyściółka jelita i krwinki są stale zastępowane nowymi komórkami,
- **gojenie ran** – nowe komórki zamykają ranę i mają takie samo DNA jak sąsiednie,
- **rozmnażanie** – przed powstaniem komórek rozrodczych DNA też jest kopiowane, a połowa informacji trafia do potomstwa.

Bez replikacji każdy podział zostawiałby komórki potomne z połową instrukcji albo bez niej. Takie komórki nie mogłyby działać.

## Gdy kopia ma błąd

Komórka kopiuje miliardy liter w ciągu kilku godzin. Czasem do nici przyłącza się niewłaściwy nukleotyd. Zobacz, co się wtedy dzieje.

```scene
model: biologia/replikacja-dna
title: Błąd kopiowania
caption: 'Ten sam fragment DNA. Przełącznik „Błąd kopiowania” wstawia w jednym miejscu niewłaściwy nukleotyd (różowa obwódka).'
height: 460
start: steps
params: { postep: 100, blad: true }
steps:
  - title: Zła para
    text: 'W dolnej kopii naprzeciw litery **C** przyłączyło się **A** zamiast **G**. Ta para do siebie nie pasuje.'
    state: { postep: 100, blad: true }
    focus: blad
  - title: Komórka sprawdza kopię
    text: 'Białka kopiujące DNA sprawdzają nowe pary i wymieniają większość źle dobranych nukleotydów. Po takiej kontroli zostaje mniej więcej jeden błąd na miliard liter.'
    state: { postep: 100, blad: true }
  - title: Błąd, który zostaje, to mutacja
    text: 'Gdy błąd nie zostanie naprawiony, przy kolejnej replikacji naprzeciw A stanie już T. Zmiana utrwali się w DNA – to **mutacja**. Komórki potomne odziedziczą ją po komórce macierzystej.'
    state: { postep: 100, blad: true }
    focus: kopie
  - title: Porównaj
    text: 'Przełączaj **Błąd kopiowania** i porównaj obie kopie. Którą literę trzeba by wymienić, żeby kopie znów były jednakowe?'
    state: { postep: 100, blad: false }
parts:
  - id: blad
    name: Błąd kopiowania
    text: 'Niewłaściwy nukleotyd w nowej nici – tu A naprzeciw C. Większość takich błędów komórka wykrywa i naprawia.'
  - id: kopie
    name: Dwie kopie
    text: 'Bez błędu są identyczne. Z błędem różnią się jedną parą liter.'
controls:
  - { id: blad, label: Błąd kopiowania, type: toggle, value: true }
  - { id: postep, label: Postęp kopiowania, type: slider, min: 0, max: 100, step: 5, value: 100, unit: '%' }
```

Mutacje mogą też wywoływać czynniki z otoczenia, np. promieniowanie UV czy niektóre substancje z dymu tytoniowego. Jakie mogą mieć skutki, przypomnisz sobie w lekcji [DNA i mutacje](/lekcja/pp2025-sp-8-biologia/dna-instrukcja-zycia).

## Poćwicz

```reveal
title: Zadanie 1 – dopisz drugą nić
prompt: 'Jedna nić fragmentu DNA ma kolejność liter: **G A T T C A G C**. Zapisz kolejność liter na nici komplementarnej.'
hint: 'Pod każdą literą wpisz jej parę: A–T, T–A, G–C, C–G.'
answer: 'Nić komplementarna: **C T A A G T C G**. Każdą literę zastępujemy jej parą: G→C, A→T, T→A, T→A, C→G, A→T, G→C, C→G.'
```

```reveal
title: Zadanie 2 – ile starych nici?
prompt: 'Komórka skopiowała cząsteczkę DNA, a potem jeszcze raz skopiowała obie powstałe cząsteczki. Ile jest teraz cząsteczek DNA? W ilu z nich jest nić ze starej, pierwszej cząsteczki?'
hint: 'Narysuj każdą cząsteczkę jako dwie kreski. Starą nić zaznacz jednym kolorem, nowe – drugim.'
answer: 'Po pierwszej replikacji są **2** cząsteczki, po drugiej – **4**. Pierwsza cząsteczka miała tylko 2 stare nici, a stara nić się nie rozpada, tylko staje się wzorem. Dlatego stare nici są w **2** z 4 cząsteczek – w każdej po jednej. Pozostałe 2 cząsteczki są zbudowane w całości z nowych nici.'
```

## Sprawdź się

```quiz
title: Replikacja DNA
questions:
  - question: 'Jedna nić DNA ma fragment A C G T. Jaki fragment ma nić komplementarna?'
    options:
      - { text: 'T G C A', correct: true }
      - { text: 'A C G T', feedback: 'To ta sama nić. Naprzeciw A stoi T, naprzeciw C – G.' }
      - { text: 'G T A C', feedback: 'Sprawdź pary: A łączy się z T, a nie z G.' }
  - question: Kiedy komórka przeprowadza replikację DNA?
    options:
      - { text: 'przed podziałem komórki', correct: true }
      - { text: 'zaraz po śmierci komórki', feedback: 'Martwa komórka nie kopiuje DNA. Replikacja przygotowuje komórkę do podziału.' }
      - { text: 'tylko raz w życiu organizmu', feedback: 'Replikacja zachodzi przed każdym podziałem komórki – w organizmie człowieka miliony razy w każdej sekundzie.' }
  - question: Z czego składa się każda cząsteczka DNA po replikacji?
    options:
      - { text: 'z jednej nici starej i jednej nowej', correct: true }
      - { text: 'z dwóch nici starych albo z dwóch nowych', feedback: 'Stare nici rozchodzą się i każda trafia do innej cząsteczki jako wzór.' }
      - { text: 'z jednej nici', feedback: 'DNA po replikacji nadal ma dwie nici – starą i nową.' }
  - question: Dlaczego nowa nić ma dokładnie wyznaczoną kolejność liter?
    options:
      - { text: 'Do każdej litery starej nici pasuje tylko jeden rodzaj nukleotydu.', correct: true }
      - { text: 'Nukleotydy przyłączają się w kolejności alfabetycznej.', feedback: 'Kolejność wyznacza stara nić, według reguły par A–T i G–C.' }
      - { text: 'Komórka kopiuje DNA z pożywienia.', feedback: 'Z pożywienia komórka bierze tylko substancje do budowy nukleotydów. Kolejność liter wyznacza stara nić.' }
  - question: Jakie znaczenie ma replikacja DNA?
    options:
      - { text: 'Dzięki niej każda komórka potomna dostaje kompletną i taką samą informację genetyczną.', correct: true }
      - { text: 'Dzięki niej komórka wytwarza energię.', feedback: 'Energię komórka uzyskuje w oddychaniu komórkowym. Replikacja kopiuje informację genetyczną.' }
      - { text: 'Dzięki niej w każdej komórce DNA jest inne.', feedback: 'Jest odwrotnie – replikacja sprawia, że komórki potomne mają takie samo DNA.' }
```

## Podsumowanie

- **Komplementarność**: A łączy się zawsze z T, a G zawsze z C. Kolejność liter na jednej nici wyznacza kolejność na drugiej.
- **Replikacja DNA** to kopiowanie DNA: nici się rozchodzą, a do każdej przyłączają się pasujące nukleotydy. Powstają dwie identyczne cząsteczki, każda z jedną nicią starą i jedną nową.
- Podwójna helisa umożliwia replikację: dwie nici to dwa wzory, komplementarność zapewnia dokładność, a słabe wiązania w parach pozwalają rozdzielić nici.
- Replikacja zachodzi przed każdym podziałem komórki. Dzięki niej komórki potomne mają kompletną informację genetyczną – to podstawa wzrostu, odnawiania tkanek, gojenia ran i rozmnażania.
- Rzadkie, nienaprawione błędy kopiowania utrwalają się jako mutacje.
