---
title: Teoria Morgana, sprzężenie genów, dziedziczenie płci i rodowody
requirements: ["XIV.1.3", "XIV.1.4", "XIV.1.5", "XIV.1.6", "XIV.1.7", "XIV.1.8"]
minutes: 55
status: recenzja
goals:
  - 'wymienisz główne założenia chromosomowej teorii dziedziczności Thomasa Morgana,'
  - 'obliczysz odległość między sprzężonymi genami w centymorganach i wyznaczysz kolejność genów na mapie chromosomu,'
  - 'wyjaśnisz istotę dziedziczenia pozajądrowego (mitochondrialnego i chloroplastowego) oraz mechanizmy determinacji płci,'
  - 'przeanalizujesz krzyżówki cech sprzężonych z płcią oraz metodycznie ustalisz sposób dziedziczenia cechy na podstawie rodowodu.'
keywords: [teoria Morgana, sprzężenie genów, crossing-over, rekombinanty, centymorgan, mapa genetyczna, dziedziczenie pozajądrowe, determinacja płci, cechy sprzężone z płcią, hemizygota, hemofilia, daltonizm, rodowód]
---

## Jak rodowody i mapy chromosomów pomagają w poradni genetycznej?

W poradni genetycznej lekarz na podstawie rodzinnego rodowodu potrafi oszacować ryzyko urodzenia dziecka z hemofilią lub daltonizmem jeszcze przed zleceniem badań DNA. Z kolei badacze lokalizują na chromosomach geny chorób dziedzicznych, sprawdzając, które cechy przechodzą z pokolenia na pokolenie razem.

Klasyczne II prawo Mendla nie działa, gdy dwa geny leżą na tym samym chromosomie albo na chromosomie płci. Poznanie teorii Morgana, sprzężenia genów oraz analizy rodowodów otwiera drogę do rozpoznawania podłoża chorób genetycznych i oceny wyników badań diagnostycznych.

```recap
title: Zanim zaczniesz – odśwież prawa Mendla, crossing-over i chromosomy płci
prompt: Rozwiń karty, aby przypomnieć sobie krzyżówkę testową, wymianę odcinków chromatyd podczas mejozy oraz podstawy dziedziczenia płci.
tabs:
  - label: II prawo Mendla i krzyżówka testowa
    text: 'Niezależnie segregują wyłącznie geny z różnych par chromosomów. Krzyżówka testowa z homozygotą recesywną ($aabb$) pozwala bezpośrednio odczytać skład gamet heterozygoty.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/prawa-mendla-wielogenowosc-i-wspoldzialanie-alleli
    linkLabel: 'Wróć do lekcji o prawach Mendla'
  - label: Crossing-over w profazie I mejozy
    text: 'Chromosomy homologiczne układają się w pary (biwalenty) i mogą wymienić odpowiadające sobie odcinki chromatyd. Zjawisko to tworzy nowe kombinacje alleli.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/mejoza-crossing-over-i-zmiennosc-genetyczna
    linkLabel: 'Wróć do lekcji o mejozie i crossing-over'
  - label: Podstawy dziedziczenia płci
    text: 'Komórki ciała człowieka zawierają 22 pary autosomów i 1 parę chromosomów płci: XX u kobiet oraz XY u mężczyzn.'
    link: /lekcja/pp2025-sp-8-biologia/dziedziczenie-plci-i-choroby
    linkLabel: 'Wróć do podstaw o dziedziczeniu płci'
```

## Chromosomowa teoria dziedziczności Morgana

Na początku XX wieku Thomas Hunt Morgan krzyżował muszki owocowe (*Drosophila melanogaster*) różniące się barwą ciała i długością skrzydeł. Zamiast mendlowskiego stosunku $1 : 1 : 1 : 1$ w krzyżówce testowej ponad 80% muszek miało układy cech jak u rodziców, a tylko kilkanaście procent stanowiły nowe kombinacje.

Na tej podstawie Morgan sformułował **chromosomową teorię dziedziczności**, opartą na czterech założeniach:

1. **Geny znajdują się w chromosomach**, a każdy gen zajmuje stałe, ściśle określone miejsce zwane **locus**.
2. **Geny na jednym chromosomie są ułożone liniowo** – jeden za drugim wzdłuż ramion chromosomu.
3. **Geny sprzężone** to geny leżące fizycznie na tym samym chromosomie, które zazwyczaj trafiają razem do tej samej gamety. Nie należy ich mylić z genami na różnych chromosomach współdziałającymi w jednym szlaku biochemicznym.
4. **Crossing-over** – czyli uporządkowana wymiana odpowiadających sobie odcinków chromatyd homologicznych w profazie I mejozy, a nie przypadkowe uszkodzenie DNA – może przerwać sprzężenie. Im dalej od siebie leżą dwa geny na chromosomie, tym częściej crossing-over je rozdziela.

## Sprzężenie genów i mapowanie chromosomu w centymorganach

Jeśli dwa geny leżą bardzo blisko siebie na tym samym chromosomie, crossing-over między nimi prawie nigdy nie zachodzi. Mówimy wtedy o **sprzężeniu całkowitym** – podwójna heterozygota ($AB/ab$) wytwarza wyłącznie dwa rodzaje gamet rodzicielskich ($AB$ oraz $ab$).

Zazwyczaj jednak część komórek przechodzi crossing-over między badanymi genami (**sprzężenie niecałkowite**). **Rekombinacja** tworzy nowe układy istniejących alleli (a nie nowe mutacje), a osobniki o tych mniej licznych układach cech ($Ab$ i $aB$) w krzyżówce testowej ($AB/ab \times ab/ab$) nazywamy **rekombinantami**. Ponieważ drugi rodzic wnosi tylko allele recesywne, fenotyp potomka wprost ujawnia skład gamety heterozygoty.

**Mapowanie genetyczne** polega na wyznaczaniu kolejności i względnych odległości genów z odsetka rekombinantów w krzyżówce testowej, a nie na bezpośrednim pomiarze długości nici DNA w nanometrach:

$$
d = \frac{\text{liczba rekombinantów}}{\text{łączna liczba potomstwa}} \cdot 100\%
$$

Przyjmujemy, że **1% rekombinantów odpowiada odległości 1 centymorgana (1 cM)**, nazywanego także **jednostką mapową (1 j.m.)**. Znając odległości dla par genów, możemy odtworzyć ich kolejność wzdłuż chromosomu.

```derivation
title: 'Obliczanie odległości między genami i wyznaczanie kolejności na mapie'
intro: 'Prześledź dwa kluczowe typy zadań maturalnych ze sprzężenia genów: wyznaczanie odległości w cM z wyników krzyżówki testowej oraz ustalanie kolejności trzech genów na chromosomie.'
parts:
  - label: 'a) Odległość między genami A i B z krzyżówki testowej'
    task: 'AB/ab \times ab/ab \to 420\ AB,\; 420\ ab,\; 80\ Ab,\; 80\ aB'
    idea: 'Najliczniejsze klasy potomstwa to typy rodzicielskie ($AB$ i $ab$). Dwie najmniej liczne klasy ($Ab$ i $aB$) to rekombinanty powstałe w wyniku crossing-over.'
    steps:
      - eq: 'N_{\text{wszystkie}} = 420 + 420 + 80 + 80 = 1000'
        op: 'Zsumuj liczbę osobników zrekombinowanych'
        why: 'Rekombinantami są wyłącznie osobniki o nowych, mniej licznych kombinacjach cech ($Ab$ i $aB$).'
      - eq: 'N_{\text{rekombinanty}} = 80 + 80 = 160'
        op: 'Oblicz udział procentowy rekombinantów'
        why: 'Odsetek rekombinantów wyraża odległość genetyczną w centymorganach ($1\% = 1\ \text{cM}$).'
      - eq: 'd(A, B) = \frac{160}{1000} \cdot 100\% = 16\% = 16\ \text{cM}'
        note: 'Geny A i B leżą na tym samym chromosomie w odległości $16\ \text{cM}$ (czyli $16\ \text{j.m.}$).'
    final: 'd(A, B) = 16\ \text{cM}'
  - label: 'b) Kolejność trzech genów A, B, C na mapie chromosomu'
    task: 'd(A, B) = 16\ \text{cM}, \quad d(B, C) = 6\ \text{cM}, \quad d(A, C) = 10\ \text{cM}'
    idea: 'Największa odległość wyznacza parę genów skrajnych, a trzeci gen leży między nimi, jeśli suma mniejszych odcinków daje odcinek najdłuższy.'
    steps:
      - eq: '\text{Największa odległość: } d(A, B) = 16\ \text{cM}'
        op: 'Sprawdź sumę dwóch mniejszych odległości'
        why: 'Geny leżą liniowo na chromosomie jak punkty na odcinku.'
      - eq: 'd(A, C) + d(C, B) = 10\ \text{cM} + 6\ \text{cM} = 16\ \text{cM} = d(A, B)'
        note: 'Gen C leży pomiędzy A i B, bliżej B ($6\ \text{cM}$) niż A ($10\ \text{cM}$).'
    final: '\text{Kolejność: } A \xrightarrow{10\ \text{cM}} C \xrightarrow{6\ \text{cM}} B \quad (\text{lub } B - C - A)'
result: 'Pamiętaj: im większa odległość między dwoma genami na chromosomie, tym wyższa częstość crossing-over między nimi (maksymalnie do $50\%$, gdy geny zachowują się już jak niesprzężone).'
```

## Dziedziczenie pozajądrowe (cytoplazmatyczne)

Zdecydowana większość genów eukariontów leży w chromosomach jądrowych, ale część DNA znajduje się również w **mitochondriach (mtDNA)** oraz – u roślin – w **chloroplastach (cpDNA)**. Taki sposób przekazywania cech nazywamy **dziedziczeniem pozajądrowym (cytoplazmatycznym)**.

Podczas zapłodnienia u człowieka i większości zwierząt plemnik przekazuje zygocie prawie wyłącznie jądro komórkowe. Cała cytoplazma zygoty wraz z mitochondriami pochodzi natomiast z **komórki jajowej matki**.

Z tego powodu cechy i choroby mitochondrialne (na przykład dziedziczna neuropatia nerwu wzrokowego Lebera) dziedziczą się wyłącznie **w linii matczynej**:

- chora matka przekazuje zmutowane mtDNA **wszystkim** swoim dzieciom (zarówno córkom, jak i synom),
- chory ojciec **nie przekazuje** tej cechy żadnemu ze swoich dzieci.

## Determinacja płci i rola chromosomów X oraz Y

W garniturze chromosomowym zwierząt rozróżniamy **autosomy** oraz **chromosomy płci**. **Autosomy** (u człowieka 22 pary) są takie same u obu płci i nie determinują płci, w przeciwieństwie do **chromosomów płci** (X i Y). U różnych grup organizmów determinacja płci może być chromosomowa, zależna od ploidalności albo środowiskowa.

- **Układ XX / XY** (człowiek, inne ssaki, muszka owocowa): samica ma dwa chromosomy X, czyli jest płcią **homogametyczną** i wytwarza wyłącznie gamety z X. Samiec ma chromosomy X i Y, czyli jest płcią **heterogametyczną** i tworzy po połowie plemników z X i z Y. To plemnik ojca decyduje o płci dziecka, a prawdopodobieństwo urodzenia dziewczynki lub chłopca w każdej ciąży wynosi $50\%$.
- **Układ ZW / ZZ** (ptaki, motyle, część gadów): odwrotnie niż u ssaków, samica jest płcią heterogametyczną (ZW), a samiec homogametyczną (ZZ).
- **Haplodiploidalność** (pszczoły, mrówki): z jaj zapłodnionych (diploidalnych $2n$) rozwijają się samice, a z jaj niezapłodnionych (haploidalnych $1n$) powstają samce (trutnie).
- **Determinacja środowiskowa:** u wielu żółwi i krokodyli o płci pisklęcia decyduje temperatura inkubacji jaj w gnieździe.

```scene
model: biologia/chromosomy-z-czastek
title: Porównanie pary chromosomów płci XX i XY u człowieka
caption: 'Wizualizacja pary chromosomów płci. Chromosom Y jest niemal trzykrotnie krótszy od chromosomu X i zawiera znacznie mniej genów, dlatego mężczyźni mają tylko po jednej kopii większości genów z chromosomu X.'
height: 420
start: steps
params: { ksztalt: chromosomy-xx }
steps:
  - title: Para XX u kobiety
    text: 'Kobieta ma dwa pełnowymiarowe chromosomy X, czyli po dwa allele każdego genu leżącego na tym chromosomie. Jeden prawidłowy allel dominujący może zamaskować obecność allelu recesywnego.'
    state: { ksztalt: chromosomy-xx }
  - title: Para XY u mężczyzny
    text: 'Chromosom Y jest znacznie mniejszy i nie zawiera odpowiedników większości genów z chromosomu X (w tym genów krzepnięcia krwi czy rozróżniania barw). Dlatego u mężczyzny każdy allel na chromosomie X od razu ujawnia się w fenotypie.'
    state: { ksztalt: chromosomy-xy }
controls:
  - id: ksztalt
    label: Zestaw chromosomów płci
    type: choice
    value: chromosomy-xx
    options:
      - { value: chromosomy-xx, label: 'Kobieta (XX)' }
      - { value: chromosomy-xy, label: 'Mężczyzna (XY)' }
```

## Dziedziczenie cech sprzężonych z płcią

Geny położone na odcinku niehomologicznym chromosomu X (lub Y) warunkują **cechy sprzężone z płcią**. U człowieka do najbardziej znanych chorób recesywnych sprzężonych z chromosomem X należą **hemofilia** (zaburzenie krzepnięcia krwi) oraz **daltonizm** (zaburzenie rozróżniania barwy czerwonej i zielonej).

Ponieważ mężczyzna ma tylko jeden chromosom X, dla genów z tego chromosomu jest **hemizygotą** ($X^H Y$ lub $X^h Y$) – ma pojedynczą kopię genu, więc nie może być zdrowym nosicielem choroby recesywnej sprzężonej z X.

Kobieta ma dwa chromosomy X, więc może być zdrowa ($X^H X^H$), chora ($X^h X^h$) albo zostać zdrową **nosicielką** ($X^H X^h$). **Nosicielka** nie ma objawów choroby recesywnej, lecz nosi jeden wadliwy allel na chromosomie X i może przekazać go swoim dzieciom.

```callout
kind: uwaga
title: Cechy sprzężone z płcią a cechy związane z płcią
text: 'Nie myl tych dwóch pojęć. **Cechy sprzężone z płcią** są kodowane przez geny leżące na chromosomach płci (X lub Y), jak hemofilia i daltonizm. **Cechy związane z płcią** (zależne od płci) są kodowane przez geny na **autosomach**, ale na ich ujawnienie wpływają hormony płciowe (np. łysienie typu męskiego).'
```

```scene
model: biologia/krzyzowka-mendla
title: Krzyżówka dla hemofilii – dziedziczenie recesywne sprzężone z chromosomem X
caption: 'Zbadaj krzyżówkę dla hemofilii (allel $X^H$ – prawidłowe krzepnięcie, allel $X^h$ – hemofilia). Przetestuj przypadek matki nosicielki ze zdrowym ojcem oraz zdrowej matki z chorym ojcem.'
height: 490
start: steps
params: { tryb: hemo, matka: Hh, ojciec: HY, pokaz: 3 }
steps:
  - title: Matka nosicielka ($X^H X^h$) i zdrowy ojciec ($X^H Y$)
    text: 'Wszystkie córki otrzymują od ojca prawidłowy chromosom $X^H$, więc żadna nie choruje (połowa jest nosicielkami). Połowa synów otrzymuje od matki chromosom $X^h$ i choruje na hemofilię.'
    state: { tryb: hemo, matka: Hh, ojciec: HY, pokaz: 3 }
    focus: licznik
  - title: Zdrowa matka ($X^H X^H$) i chory ojciec ($X^h Y$)
    text: 'Chory ojciec przekazuje synom wyłącznie chromosom Y, więc **żaden syn nie odziedziczy po nim hemofilii**. Natomiast wszystkie córki otrzymają od niego $X^h$ i zostaną zdrowymi nosicielkami.'
    state: { tryb: hemo, matka: HH, ojciec: hY, pokaz: 3 }
    focus: szachownica
  - title: Kiedy choruje córka?
    text: 'Aby urodziła się chora dziewczynka ($X^h X^h$), ojciec musi być chory ($X^h Y$), a matka musi być co najmniej nosicielką ($X^H X^h$ lub $X^h X^h$).'
    state: { tryb: hemo, matka: Hh, ojciec: hY, pokaz: 3 }
    focus: licznik
parts:
  - id: rodzice
    name: Rodzice
    text: 'Genotypy matki (dwa chromosomy X) i ojca (jeden chromosom X oraz chromosom Y).'
  - id: gamety
    name: Gamety
    text: 'Komórki jajowe (zawsze z X) oraz plemniki (z X albo z Y).'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Możliwe kombinacje chromosomów płci i alleli u córek oraz synów.'
  - id: licznik
    name: Ryzyko dla córek i synów
    text: 'Osobne wyliczenie prawdopodobieństwa choroby i nosicielstwa dla obu płci.'
controls:
  - id: matka
    label: Genotyp matki
    type: choice
    value: Hh
    options:
      - { value: HH, label: 'XᴴXᴴ (zdrowa)' }
      - { value: Hh, label: 'XᴴXʰ (nosicielka)' }
      - { value: hh, label: 'XʰXʰ (chora)' }
  - id: ojciec
    label: Genotyp ojca
    type: choice
    value: HY
    options:
      - { value: HY, label: 'XᴴY (zdrowy)' }
      - { value: hY, label: 'XʰY (chory)' }
  - id: pokaz
    label: Etap
    type: choice
    value: 3
    options:
      - { value: 1, label: 'Gamety' }
      - { value: 2, label: 'Szachownica' }
      - { value: 3, label: 'Pełny wynik' }
```

```scene
model: biologia/droga-chromosomu-x
title: Komu ojciec przekazuje swój chromosom X?
experiment: Śledź złoty X. Dlaczego syn nie może dostać od ojca wariantu genu leżącego wyłącznie na X?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Widok
    value: 0
    options:
      - label: Rodzice
        value: 0
      - label: Córka
        value: 1
      - label: Syn
        value: 2
steps:
  - title: Dwie pary
    text: W typowym układzie XX i XY każdy rodzic przekazuje jeden chromosom płci. Złotym kolorem zaznaczamy ojcowski X.
    state:
      wartosc: 0
  - title: Córka
    text: Przy układzie XX jeden X pochodzi od matki, drugi od ojca. Sprawdź drogę złotego chromosomu.
    state:
      wartosc: 1
  - title: Syn
    text: Przy układzie XY od ojca pochodzi Y. Jedyny X jest od matki. Rozważamy geny poza obszarami wspólnymi X i Y.
    state:
      wartosc: 2
```

## Metodyczna analiza rodowodów

**Rodowód genetyczny** to ustandaryzowany schemat pokazujący ujawnianie się wybranej cechy w kolejnych pokoleniach rodziny – służy do metodycznego wykluczania typów dziedziczenia, a nie tylko do zapisu imion przodków. **Kwadrat** oznacza na nim mężczyznę, **koło** kobietę, a **zamalowany symbol** osobę z badaną cechą. Zamiast zgadywać sposób dziedziczenia na oko, sprawdzaj kolejno cztery testy eliminacyjne.

```steps
title: Algorytm ustalania sposobu dziedziczenia z rodowodu
steps:
  - icon: 🔍
    title: 1. Test na recesywność (zdrowi rodzice → chore dziecko)
    text: 'Szukaj pary **dwojga zdrowych rodziców**, którzy mają **chore dziecko**. Jeśli taka para istnieje, cecha musi być **recesywna** (rodzice są nosicielami), co od razu wyklucza dziedziczenie dominujące.'
  - icon: 🔎
    title: 2. Test na dominację (chorzy rodzice → zdrowe dziecko)
    text: 'Jeśli **dwoje chorych rodziców** ma **zdrowe dziecko**, cecha musi być **dominująca** (oboje rodzice są heterozygotami $Aa$, a zdrowe dziecko ma genotyp $aa$). W cechach dominujących chory osobnik ma co najmniej jednego chorego rodzica.'
  - icon: 🧬
    title: 3. Test wykluczający sprzężenie z X (dla cechy recesywnej)
    text: 'Jeśli **chora matka** ma **zdrowego syna** lub **zdrowy ojciec** ma **chorą córkę**, cecha NIE może być recesywna sprzężona z X – jest więc **autosomalna recesywna**.'
  - icon: ⚡
    title: 4. Test wykluczający sprzężenie z X (dla cechy dominującej)
    text: 'Jeśli **chory ojciec** ma **zdrową córkę** albo (przy **zdrowej matce**) ma **chorego syna**, cecha NIE może być dominująca sprzężona z X – jest więc **autosomalna dominująca**. W dziedziczeniu mitochondrialnym cecha przechodzi wyłącznie z matki na wszystkie dzieci.'
done: Algorytm analizy rodowodów jest jasny
```

```reveal
title: 'Zadanie maturalne: dedukcja sposobu dziedziczenia na podstawie opisu rodowodu'
prompt: 'W pewnej rodzinie dwoje zdrowych rodziców ma dwoje dzieci: zdrowego syna oraz **chorą córkę**. Wyjaśnij krok po kroku, jaki jest sposób dziedziczenia tej choroby (recesywny czy dominujący; autosomalny czy sprzężony z chromosomem X) oraz podaj genotypy rodziców.'
hint: 'Zastosuj kolejno krok 1 (czy zdrowi rodzice mogą mieć chore dziecko?) oraz krok 3 (czy zdrowy ojciec może mieć chorą córkę w chorobie sprzężonej z X?).'
answer: '1. **Cecha jest recesywna:** dwoje zdrowych rodziców ma chore dziecko, więc oboje rodzice muszą nosić ukryty allel choroby (gdyby cecha była dominująca, co najmniej jeden z rodziców byłby chory). 2. **Cecha jest autosomalna (nie jest sprzężona z X):** gdyby była recesywna sprzężona z chromosomem X, chora córka ($X^a X^a$) musiałaby dostać jeden chromosom $X^a$ od ojca, więc ojciec musiałby być chory ($X^a Y$). Skoro ojciec jest zdrowy, gen leży na autosomie. 3. **Genotypy rodziców:** oboje rodzice są heterozygotami ($Aa \times Aa$), a chora córka jest homozygotą recesywną ($aa$).'
```

## Sprawdź się

```quiz
title: Teoria Morgana, sprzężenie, płeć i rodowody
questions:
  - question: 'W krzyżówce testowej muszek owocowych ($AB/ab \times ab/ab$) uzyskano 450 osobników $AB$, 450 osobników $ab$, 50 osobników $Ab$ oraz 50 osobników $aB$. Jaka jest odległość między genami A i B?'
    options:
      - text: '$10\ \text{cM}$ ($10\ \text{j.m.}$)'
        correct: true
      - text: '$5\ \text{cM}$ ($5\ \text{j.m.}$)'
        feedback: 'Rekombinantów jest łącznie $50 + 50 = 100$ na 1000 osobników, nie 50 na 1000.'
      - text: '$90\ \text{cM}$ ($90\ \text{j.m.}$)'
        feedback: '450 i 450 to klasy rodzicielskie, a do odległości mapowej bierzemy wyłącznie mniej liczne klasy rekombinantów.'
    explanation: 'Łącznie przebadano 1000 osobników, w tym $50 + 50 = 100$ rekombinantów. Udział rekombinantów wynosi $\frac{100}{1000} \cdot 100\% = 10\%$, czyli $10\ \text{cM}$.'
  - question: 'Dla trzech sprzężonych genów X, Y i Z wyznaczono odległości: $d(X, Y) = 14\ \text{cM}$, $d(Y, Z) = 22\ \text{cM}$ oraz $d(X, Z) = 8\ \text{cM}$. Jaka jest kolejność tych genów na chromosomie?'
    options:
      - text: '$Y - X - Z$ (lub odwrotnie $Z - X - Y$)'
        correct: true
      - text: '$X - Y - Z$'
        feedback: 'Gdyby Y leżał w środku, najdłuższa byłaby odległość $d(X, Z)$, a tutaj wynosi ona tylko $8\ \text{cM}$.'
      - text: '$X - Z - Y$'
        feedback: 'Gdyby Z leżał w środku, suma $d(X, Z) + d(Z, Y)$ musiałaby równać się $d(X, Y)$, a $8 + 22 \neq 14$.'
    explanation: 'Największa odległość $d(Y, Z) = 22\ \text{cM}$ wyznacza geny skrajne. Ponieważ $d(Y, X) + d(X, Z) = 14 + 8 = 22\ \text{cM}$, gen X leży między Y a Z.'
  - question: 'Który wzór dziedziczenia w rodowodzie jest charakterystyczny dla chorób uwarunkowanych mutacjami w DNA mitochondrialnym (mtDNA)?'
    options:
      - text: 'Chora matka przekazuje chorobę wszystkim dzieciom (córkom i synom), a chory ojciec nie przekazuje jej żadnemu dziecku.'
        correct: true
      - text: 'Chory ojciec przekazuje chorobę wyłącznie wszystkim swoim synom.'
        feedback: 'Przekazywanie wyłącznie z ojca na synów dotyczy cech sprzężonych z chromosomem Y, a nie mtDNA.'
      - text: 'Choroba omija pokolenia i ujawnia się wyłącznie u mężczyzn.'
        feedback: 'To typowy obraz chorób recesywnych sprzężonych z chromosomem X, a nie dziedziczenia mitochondrialnego.'
    explanation: 'Mitochondria zygoty pochodzą niemal wyłącznie z komórki jajowej, dlatego mutacje w mtDNA dziedziczą się w linii matczynej na całe potomstwo chorej kobiety.'
  - question: 'Zdrowa kobieta, której ojciec chorował na daltonizm (cecha recesywna sprzężona z chromosomem X), ma dziecko ze zdrowym mężczyzną. Jakie jest prawdopodobieństwo, że ich syn będzie daltonistą?'
    options:
      - text: '$50\%$'
        correct: true
      - text: '$25\%$'
        feedback: 'Pytanie dotyczy już narodzonego lub konkretnego **syna** (warunkowo wśród synów), a nie prawdopodobieństwa „urodzenia chorego syna” wśród wszystkich ciąż.'
      - text: '$0\%$'
        feedback: 'Kobieta odziedziczyła po chorym ojcu chromosom $X^d$, więc jest nosicielką ($X^D X^d$) i może przekazać $X^d$ synowi.'
    explanation: 'Córka daltonisty otrzymała od ojca allel $X^d$, więc ma genotyp $X^D X^d$. Jej syn dostaje od ojca chromosom Y, a od matki z równą szansą ($50\%$) prawidłowy $X^D$ albo wadliwy $X^d$.'
```

## Podsumowanie

- **Chromosomowa teoria Morgana:** geny leżą liniowo na chromosomach, tworzą grupy sprzężenia i mogą być rozdzielane przez **crossing-over** z częstością rosnącą wraz z odległością ($1\%\ \text{rekombinantów} = 1\ \text{cM}$).
- **Dziedziczenie pozajądrowe:** geny w mitochondriach i chloroplastach dziedziczą się u większości organizmów w **linii matczynej**, wraz z cytoplazmą komórki jajowej.
- **Płeć i cechy sprzężone z płcią:** w układzie XX/XY mężczyźni są hemizygotami dla genów z chromosomu X, dlatego znacznie częściej chorują na recesywne choroby sprzężone z X (hemofilia, daltonizm).
- **Analiza rodowodów:** zdrowi rodzice z chorym dzieckiem dowodzą recesywności, chorzy rodzice ze zdrowym dzieckiem dowodzą dominacji, a zdrowy ojciec z chorą córką wyklucza recesywne sprzężenie z chromosomem X.
