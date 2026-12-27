---
title: "Prawo Hardy'ego–Weinberga, specjacja, radiacja i konwergencja"
requirements: ["XVI.8", "XVI.9", "XVI.10", "XVI.11", "XVI.12", "XVI.13"]
minutes: 55
status: recenzja
goals:
  - wymienisz założenia prawa Hardy'ego–Weinberga i wyjaśnisz jego znaczenie jako modelu odniesienia w genetyce populacji,
  - obliczysz krok po kroku częstość alleli, genotypów i fenotypów w populacji za pomocą równań $p + q = 1$ oraz $p^2 + 2pq + q^2 = 1$,
  - przedstawisz gatunek jako izolowaną pulę genową i porównasz mechanizm specjacji allopatrycznej oraz sympatrycznej,
  - opiszesz warunki radiacji adaptacyjnej i rozróżnisz konwergencję od dywergencji na przykładach organizmów.
keywords: [prawo Hardy'ego-Weinberga, równowaga genetyczna, częstość alleli, częstość genotypów, nosiciel, izolacja rozrodcza, pula genowa, specjacja allopatryczna, specjacja sympatryczna, radiacja adaptacyjna, konwergencja, dywergencja, narządy analogiczne]
---

## Skąd badacz wie, że populacja właśnie ewoluuje?

W poradniach genetycznych lekarze szacują, jak wiele zdrowych osób nosi ukryty allel mukowiscydozy lub fenyloketonurii. Z kolei ekolodzy monitorujący wilki czy dzikie rośliny sprawdzają, czy w małym stadzie działa już dryf genetyczny albo selekcja. W obu sytuacjach potrzebujemy precyzyjnego punktu odniesienia.

W 1908 roku matematyk Godfrey Hardy i lekarz Wilhelm Weinberg udowodnili, że samo rozmnażanie płciowe **nie zmienia** częstości alleli w populacji. Ich matematyczny model pozwala wykrywać działanie czynników ewolucyjnych i obliczać odsetek nosicieli chorób recesywnych. Ta wiedza przygotowuje do analizy antropogenezy, genetyki metapopulacji oraz obliczeniowych zadań maturalnych.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie genotypów i mechanizmów ewolucji'
prompt: 'Obliczenia populacyjne wymagają pewnego rozróżniania homozygot i heterozygot oraz znajomości czynników zmieniających pulę genową.'
tabs:
  - label: Allele, homozygoty i heterozygoty
    text: 'Dla genu z dwoma allelami ($A$ dominujący, $a$ recesywny) osobniki mają genotyp $AA$ (homozygota dominująca), $Aa$ (heterozygota) lub $aa$ (homozygota recesywna).'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/prawa-mendla-wielogenowosc-i-wspoldzialanie-alleli
    linkLabel: Prawa Mendla, wielogenowość i współdziałanie alleli
  - label: Dobór naturalny i dryf genetyczny
    text: 'Dobór naturalny, dryf genetyczny, mutacje, migracje i nielosowe kojarzenie to pięć czynników zmieniających częstości alleli w populacji.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/dowody-ewolucji-dobor-naturalny-i-dryf-genetyczny
    linkLabel: Dowody ewolucji, dobór naturalny i dryf genetyczny
  - label: Ewolucja zbieżna i rozbieżna
    text: 'Wspólny przodek może dać początek różnym formom (dywergencja), a niespokrewnione gatunki w podobnym środowisku mogą upodobnić się zewnętrznie (konwergencja).'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/ewolucja-zbiezna-rozbiezna-i-rownolegla
    linkLabel: Ewolucja zbieżna, rozbieżna i równoległa
```

## Założenia prawa Hardy'ego–Weinberga

**Prawo Hardy'ego–Weinberga** opisuje **równowagę genetyczną**, czyli stan stałych częstości alleli i genotypów z pokolenia na pokolenie w idealnej populacji. Nie jest to obraz prawdziwej populacji zatrzymanej w rozwoju, lecz matematyczny punkt odniesienia obowiązujący przy spełnieniu pięciu założeń jednocześnie:

1. **Bardzo duża liczebność populacji** – wyklucza losowe wahania częstości alleli, czyli **brak dryfu genetycznego**.
2. **Losowe kojarzenie osobników (panmiksja)** – wybór partnera nie zależy od jego genotypu ani fenotypu.
3. **Brak mutacji** – żaden allel nie przekształca się w inny.
4. **Brak migracji (izolacja populacji)** – nie ma przepływu genów przez imigrację ani emigrację.
5. **Brak doboru naturalnego** – wszystkie genotypy mają jednakową przeżywalność i jednakowy sukces rozrodczy.

Żadna naturalna populacja nie spełnia wszystkich pięciu założeń bez wyjątku przez długi czas. Mimo to prawo służy jako bezcenny **model zerowy**. Jeśli obserwowane w terenie częstości genotypów odbiegają od wartości wyliczonych z równania, biolog zyskuje dowód, że na dany gen działa konkretny czynnik ewolucyjny.

## Równania Hardy'ego–Weinberga krok po kroku

Rozważmy pojedynczy gen autosomalny występujący w populacji w postaci dwóch alleli: dominującego $A$ o częstości $p$ oraz recesywnego $a$ o częstości $q$. Pamiętaj, że **częstość allelu** ($p$ lub $q$) oznacza udział danego wariantu genu w puli wszystkich gamet, a nie odsetek osobników z daną cechą. Ponieważ w puli genowej nie ma innych alleli tego genu, suma ich częstości wynosi $1$:

$$
p + q = 1
$$

Przy losowym łączeniu gamet prawdopodobieństwo utworzenia poszczególnych genotypów wyraża kwadrat sumy $(p + q)^2 = 1$:

$$
p^2 + 2pq + q^2 = 1
$$

W tym równaniu każdy składnik ma ścisły sens biologiczny:

- $p^2$ – częstość **homozygot dominujących ($AA$)**,
- $2pq$ – częstość **heterozygot ($Aa$)** (przy dominacji pełnej to zdrowi nosiciele allelu recesywnego),
- $q^2$ – częstość **homozygot recesywnych ($aa$)**, czyli częstość fenotypu recesywnego.

```derivation
title: "Algorytm obliczeń w prawie Hardy'ego–Weinberga (przykład z mukowiscydozą)"
intro: 'W pewnej dużej populacji pozostającej w równowadze genetycznej choroba autosomalna recesywna (np. mukowiscydoza, genotyp $aa$) występuje u $1$ na $2500$ noworodków. Oblicz częstość allelu recesywnego $q$, allelu dominującego $p$ oraz odsetek zdrowych nosicieli ($Aa$).'
idea: 'Zawsze zaczynaj obliczenia od fenotypu recesywnego ($q^2$), ponieważ tylko ten fenotyp jednoznacznie odpowiada jednemu genotypowi ($aa$).'
steps:
  - eq: 'q^2 = \frac{1}{2500} = 0{,}0004'
    op: 'Krok 1: zapisanie częstości homozygot recesywnych ($aa$)'
    why: 'Osoby chore mają wyłącznie genotyp $aa$, więc ich udział w populacji to bezpośrednio wartość $q^2$.'
  - eq: 'q = \sqrt{0{,}0004} = 0{,}02'
    op: 'Krok 2: spierwiastkowanie $q^2$, aby wyznaczyć częstość allelu recesywnego $a$'
    why: 'Skoro $q^2$ oznacza prawdopodobieństwo spotkania dwóch alleli $a$, pierwiastek kwadratowy daje częstość pojedynczego allelu $q$.'
  - eq: 'p = 1 - q = 1 - 0{,}02 = 0{,}98'
    op: 'Krok 3: wyznaczenie częstości allelu dominującego $A$ z równania $p + q = 1$'
    why: 'Suma częstości obu alleli w puli genowej zawsze wynosi $1$, czyli $100\%$.'
  - eq: '2pq = 2 \cdot 0{,}98 \cdot 0{,}02 = 0{,}0392 = 3{,}92\%'
    op: 'Krok 4: obliczenie częstości heterozygotycznych nosicieli ($Aa$)'
    why: 'Heterozygota może powstać na dwa sposoby ($A$ od matki i $a$ od ojca albo odwrotnie), stąd czynnik $2$ we wzorze $2pq$.'
  - eq: 'p^2 = (0{,}98)^2 = 0{,}9604 = 96{,}04\%'
    op: 'Krok 5: kontrolne sprawdzenie sumy genotypów'
    why: 'Sumujemy: $0{,}9604 + 0{,}0392 + 0{,}0004 = 1{,}0000$, co potwierdza brak błędu rachunkowego.'
final: 'q = 0{,}02, \quad p = 0{,}98, \quad 2pq = 3{,}92\%'
result: 'Mimo że choruje zaledwie $0{,}04\%$ populacji ($1$ na $2500$ osób), zdrowym nosicielem allelu recesywnego jest aż $3{,}92\%$ populacji – czyli niemal co $25.$ osoba.'
```

```callout
kind: uwaga
title: 'Najczęstszy błąd obliczeniowy: pierwiastkowanie fenotypu dominującego'
text: 'Jeśli zadanie podaje, że $84\%$ roślin w populacji ma cechę dominującą (np. fioletowe kwiaty), NIE wolno zapisać $p^2 = 0{,}84$. Fenotyp dominujący tworzą wspólnie homozygoty dominujące i heterozygoty, czyli $p^2 + 2pq = 0{,}84$. Najpierw odejmij ten wynik od $1$, aby otrzymać $q^2 = 1 - 0{,}84 = 0{,}16$, a dopiero potem wyciągnij pierwiastek $q = 0{,}4$.'
```

```scene
model: biologia/pola-alleli
title: Dlaczego we wzorze pojawia się 2pq?
experiment: Zamień 20% na 80%. Co stało się z łącznym polem obu żółtych prostokątów?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Allel a
    min: 0
    max: 100
    step: 1
    unit: "%"
    value: 20
steps:
  - title: Dwa niezależne losowania
    text: Częstość a to q, pozostała część to p. Na obu bokach kwadratu odkładamy te same proporcje. Pole odpowiada prawdopodobieństwu przy losowym łączeniu gamet.
    state:
      wartosc: 20
  - title: Dwa sposoby
    text: Przy równych częstościach każde pole to jedna czwarta. Heterozygota może powstać na dwa sposoby. Każdy żółty prostokąt ma pole pq.
    state:
      wartosc: 50
  - title: Zamiana częstości
    text: Teraz a jest częstsze. Kwadraty AA i aa zamieniły się rozmiarami. Suma obu pól heterozygot jest taka sama jak dla 20%.
    state:
      wartosc: 80
```

## Gatunek jako izolowana pula genowa i mechanizmy specjacji

Według biologicznej koncepcji **gatunek** to zbiór populacji naturalnych, których osobniki mogą się krzyżować i wydawać **płodne potomstwo**, pozostając rozrodczo odizolowane od innych grup. O przynależności do gatunku decyduje zatem **wspólna, izolowana pula genowa**, a nie wyłącznie podobny wygląd zewnętrzny (np. różne rasy psów należą do jednego gatunku).

Odrębność puli genowej podtrzymują **bariery izolacji rozrodczej**, które dzielimy według momentu działania:

- **Izolacja prezygotyczna** (zapobiega powstaniu zygoty): rozdzielenie siedliskowe, różne pory rozrodu (izolacja czasowa), odmienne sygnały godowe (behawioralna), niedopasowanie narządów rozrodczych (mechaniczna) lub niezgodność gamet (gametyczna).
- **Izolacja postzygotyczna** (działa dopiero po zapłodnieniu): obumieranie zarodków mieszańców albo ich niepłodność, jak u muła będącego mieszańcem klaczy konia i ogiera osła.

**Specjacja** to proces powstawania nowych gatunków z jednego gatunku wyjściowego, a nie zwykłe pojawienie się nowej odmiany w obrębie jednej puli genowej. Zależnie od obecności fizycznej bariery geograficznej wyróżniamy jej dwa główne przebiegi:

- **Specjacja allopatryczna:** populację macierzystą rozdziela fizyczna **bariera geograficzna** (np. rzeka, pasmo górskie, cieśnina lub pustynia), całkowicie wstrzymując przepływ genów. W obu izolowanych grupach zachodzą niezależne mutacje, dryf i dobór w odmiennych warunkach. Z czasem różnice narastają tak bardzo, że po ewentualnym ponownym spotkaniu osobniki nie wydają już płodnego potomstwa.
- **Specjacja sympatryczna:** nowe gatunki wyodrębniają się **na tym samym obszarze**, bez fizycznej bariery geograficznej. U roślin często następuje skokowo wskutek **poliploidyzacji** (zwielokrotnienia liczby chromosomów, które od razu odcina nowe osobniki rozrodczo od rodziców). U zwierząt może wynikać z podziału nisz pokarmowych (np. przejście części owadów na inną roślinę żywicielską) albo silnej selekcji płciowej.

Sprawdź w symulacji, jak pojawienie się bariery geograficznej (rzeki) oddzielającej dwa różne siedliska zatrzymuje przepływ genów i inicjuje rozbieżną ewolucję dwóch subpopulacji.

```scene
model: biologia/dobor-naturalny
title: Bariera geograficzna a rozbieżność dwóch pul genowych
caption: 'Porównaj populację na mozaikowym podłożu bez bariery oraz z rzeką zatrzymującą przepływ genów. Obserwuj, jak w dwóch izolowanych częściach utrwalają się przeciwstawne zestawy alleli.'
height: 450
start: steps
params: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 0, odtwarzaj: false }
controls:
  - { id: rzeka, label: Rzeka (bariera geograficzna), type: toggle, value: true }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Stan początkowy – rozdzielenie jednej populacji przez rzekę
    text: 'Rzeka przecina teren na jasny zachodni brzeg i ciemny wschodni brzeg. Ślimaki nie przekraczają wody, więc przepływ genów między brzegami zostaje przerwany.'
    focus: podloze
    state: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 0, odtwarzaj: false }
  - title: Pokolenie 30 z barierą – dwie odrębne formy
    text: 'Brak krzyżowania między brzegami sprawia, że nie powstają już szare mieszańce. Na lewym brzegu dominują wyłącznie osobniki jasne, a na prawym wyłącznie ciemne – tak zaczyna się specjacja allopatryczna.'
    focus: histogram
    state: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 30, odtwarzaj: false }
  - title: Pokolenie 30 bez bariery – ciągły przepływ genów
    text: 'Gdy usuniemy rzekę, ślimaki z pogranicza stale się krzyżują. Przepływ genów wciąż odtwarza formy pośrednie (szare), co hamuje pełne rozdzielenie obu pul genowych.'
    focus: slimaki
    state: { podloze: dwa, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże i bariera geograficzna
    text: 'Dwa odmienne siedliska rozdzielone rzeką wstrzymującą migrację osobników.'
  - id: slimaki
    name: Subpopulacje po obu brzegach
    text: 'Każdy brzeg ewoluuje niezależnie w stronę innego zestawu przystosowań.'
  - id: histogram
    name: Rozkład alleli w populacji
    text: 'Przy obecności bariery powstają dwa całkowicie oddzielone szczyty rozkładu.'
```

## Radiacja adaptacyjna, dywergencja i konwergencja

Gdy przedstawiciele jednego gatunku trafią do środowiska z wieloma wolnymi niszami ekologicznymi (np. na nowy archipelag wulkaniczny albo po masowym wymieraniu dotychczasowych dominantów), zachodzi **radiacja adaptacyjna**. To stosunkowo szybkie powstanie wielu nowych gatunków od jednego przodka specjalizujących się w różnych niszach, a nie upodabnianie się niespokrewnionych grup.

Klasycznymi przykładami radiacji adaptacyjnej są **zięby Darwina** na wyspach Galapagos (różne kształty dziobów przystosowane do nasion, owadów lub nektaru) oraz **gwałtowny rozwój ssaków łożyskowych** w kenozoiku po wyginięciu nieptasich dinozaurów.

W analizie wzorców ewolucyjnych musisz pewnie rozróżniać dwa przeciwstawne procesy:

- **Dywergencja (ewolucja rozbieżna):** z jednego przodka wywodzą się gatunki stopniowo różniące się budową, ponieważ zasiedliły odmienne środowiska. Prowadzi do powstawania **narządów homologicznych** o wspólnym planie budowy i różnych funkcjach (np. kończyny przednie różnych ssaków albo dzioby zięb Darwina).
- **Konwergencja (ewolucja zbieżna):** niespokrewnione ze sobą organizmy zasiedlają podobne środowiska, więc podobna presja doboru faworyzuje zbliżone rozwiązania funkcjonalne, mimo braku bliskiego pokrewieństwa. Prowadzi to do powstawania **narządów analogicznych** o podobnej funkcji, lecz różnym pochodzeniu – na przykład opływowego ciała rekina i delfina, skrzydeł owada i ptaka albo sukulentowego pokroju kaktusów i wilczomleczy.

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Obliczenia równowagi genetycznej w populacji roślin'
prompt: "W populacji $1000$ roślin groszku pozostającej w równowadze Hardy'ego–Weinberga $910$ osobników ma kwiaty fioletowe (cecha dominująca, allel $A$ – pełna dominacja), a $90$ osobników ma kwiaty białe (cecha recesywna, genotyp $aa$). Oblicz częstość alleli $A$ i $a$ oraz przybliżoną liczbę heterozygot ($Aa$) w tej populacji."
hint: 'Nie zaczynaj od liczby $910$! Zacznij od roślin o białych kwiatach ($90$ na $1000$), bo tylko one mają jednoznaczny genotyp $aa$.'
steps:
  - label: 'Obliczenie częstości homozygot recesywnych'
    eq: 'q^2 = \frac{90}{1000} = 0{,}09'
    op: 'Udział roślin o białych kwiatach ($aa$) w całej populacji'
    why: 'Z $1000$ roślin dokładnie $90$ ma fenotyp recesywny, więc $q^2 = 0{,}09$.'
  - label: 'Wyznaczenie częstości allelu recesywnego i dominującego'
    eq: 'q = \sqrt{0{,}09} = 0{,}3 \implies p = 1 - 0{,}3 = 0{,}7'
    op: 'Pierwiastek z $q^2$ daje $q$, a następnie $p = 1 - q$'
    why: 'Częstość allelu $a$ wynosi $0{,}3$ ($30\%$), a allelu $A$ wynosi $0{,}7$ ($70\%$).'
  - label: 'Obliczenie częstości heterozygot'
    eq: '2pq = 2 \cdot 0{,}7 \cdot 0{,}3 = 0{,}42'
    op: 'Podstawienie $p$ i $q$ do składnika $2pq$'
    why: 'Heterozygoty $Aa$ stanowią $42\%$ wszystkich roślin w tej populacji.'
  - label: 'Przeliczenie częstości na liczbę osobników'
    eq: 'N_{Aa} = 0{,}42 \cdot 1000 = 420'
    op: 'Pomnożenie częstości $2pq$ przez całkowitą liczebność populacji'
    why: 'Dla kontroli: homozygot $AA$ jest $p^2 \cdot 1000 = 0{,}49 \cdot 1000 = 490$; razem z $420$ heterozygotami daje to $910$ roślin o fioletowych kwiatach.'
final: 'p = 0{,}7, \quad q = 0{,}3, \quad N_{Aa} = 420'
result: 'Częstość allelu $A$ wynosi $0{,}7$, allelu $a$ wynosi $0{,}3$, a w populacji znajduje się **$420$ heterozygot**.'
```

## Sprawdź się

```quiz
title: "Sprawdź się – prawo Hardy'ego–Weinberga, specjacja i konwergencja"
questions:
  - question: "Który warunek NIE należy do założeń prawa Hardy'ego–Weinberga?"
    options:
      - text: 'Intensywny przepływ genów między sąsiednimi populacjami.'
        correct: true
      - text: 'Losowe kojarzenie się osobników w populacji (panmiksja).'
        feedback: 'Panmiksja jest jednym z pięciu wymaganych założeń równowagi genetycznej.'
      - text: 'Brak działania doboru naturalnego na analizowany gen.'
        feedback: 'Równa przeżywalność i płodność wszystkich genotypów jest koniecznym założeniem modelu.'
    explanation: "Równowaga Hardy'ego–Weinberga wymaga braku migracji; przepływ genów zmienia częstości alleli w puli genowej."
  - question: 'W dużej populacji w równowadze genetycznej częstość allelu dominującego $A$ wynosi $0{,}6$. Jaki procent populacji stanowią osobniki o fenotypie recesywnym ($aa$)?'
    options:
      - text: '16%'
        correct: true
      - text: '40%'
        feedback: 'Wartość 0,4 (40%) to częstość pojedynczego allelu recesywnego q, a nie częstość homozygot recesywnych q².'
      - text: '36%'
        feedback: 'Wartość 0,36 (36%) odpowiada częstości homozygot dominujących p².'
    explanation: 'Skoro p = 0,6, to q = 1 − 0,6 = 0,4. Częstość homozygot recesywnych wynosi q² = 0,4² = 0,16, czyli 16%.'
  - question: 'U pewnego gatunku rośliny łąkowej doszło do spontanicznego podwojenia liczby chromosomów (poliploidyzacji). Powstałe tetraploidy rosły na tej samej łące co populacja wyjściowa, ale mogły krzyżować się wyłącznie między sobą. Jaki to typ specjacji?'
    options:
      - text: 'Specjacja sympatryczna.'
        correct: true
      - text: 'Specjacja allopatryczna.'
        feedback: 'Specjacja allopatryczna wymaga rozdzielenia populacji barierą geograficzną, której tutaj nie było.'
      - text: 'Ewolucja zbieżna (konwergencja).'
        feedback: 'Konwergencja dotyczy upodabniania się niespokrewnionych gatunków, a nie powstawania nowego gatunku z jednej populacji.'
    explanation: 'Powstanie izolacji rozrodczej bez bariery geograficznej, na wspólnym terytorium, to specjacja sympatryczna.'
  - question: 'Opływowy kształt ciała oraz płetwy u rekina (ryba chrzęstnoszkieletowa) i delfina (ssak) są przykładem:'
    options:
      - text: 'konwergencji i narządów analogicznych.'
        correct: true
      - text: 'dywergencji i narządów homologicznych.'
        feedback: 'Rekin i delfin nie odziedziczyły opływowego ciała bezpośrednio po wspólnym przodku żyjącym w toni wodnej; przodkowie delfinów byli ssakami lądowymi.'
      - text: 'radiacji adaptacyjnej z jednej populacji ryb.'
        feedback: 'Delfiny należą do ssaków, a nie do ryb.'
    explanation: 'Podobne wymagania ruchu w gęstym ośrodku wodnym wywołały u niespokrewnionych linii niezależne wykształcenie podobnego kształtu ciała (konwergencja).'
```

## Podsumowanie

- **Prawo Hardy'ego–Weinberga** ($p + q = 1$, $p^2 + 2pq + q^2 = 1$) opisuje równowagę genetyczną w bardzo dużej, izolowanej populacji z losowym kojarzeniem, bez mutacji i bez doboru naturalnego.
- W obliczeniach populacyjnych zawsze zaczynamy od częstości homozygot recesywnych $q^2$, obliczamy $q = \sqrt{q^2}$, potem $p = 1 - q$, a następnie częstości $2pq$ oraz $p^2$.
- **Gatunek** stanowi izolowaną rozrodczo pulę genową. **Specjacja allopatryczna** zachodzi przy udziale bariery geograficznej, a **sympatryczna** na wspólnym obszarze (np. przez poliploidyzację lub specjalizację ekologiczną).
- **Radiacja adaptacyjna** tworzy wiele gatunków w wolnych niszach z jednego przodka; **dywergencja** prowadzi do narządów homologicznych, a **konwergencja** do narządów analogicznych u niespokrewnionych linii.
