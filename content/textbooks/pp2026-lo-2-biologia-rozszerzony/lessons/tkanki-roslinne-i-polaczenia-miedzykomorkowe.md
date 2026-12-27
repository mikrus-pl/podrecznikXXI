---
title: "Tkanki roślinne i połączenia międzykomórkowe"
kind: lekcja
requirements: ["IX.2.3", "IX.2.4"]
minutes: 50
status: recenzja
goals:
  - rozróżnisz tkanki twórcze (merystemy pierwotne i wtórne) oraz stałe (okrywające, miękiszowe, wzmacniające i przewodzące) na schematach, preparatach i na podstawie opisu,
  - wykażesz związek między budową komórek danej tkanki (żywotność, grubość i skład ściany, obecność chloroplastów) a jej funkcją,
  - porównasz budowę i funkcjonowanie kolenchymy ze sklerenchymą oraz drewna z łykiem,
  - wyjaśnisz budowę plazmodesm i ich rolę w komunikacji oraz transporcie symplastycznym w ciele rośliny.
keywords: [tkanki roślinne, merystemy, skórka, korek, miękisz, kolenchyma, sklerenchyma, drewno, łyko, plazmodesmy, symplast]
---

## Jak ta sama sztywna ściana komórkowa może raz chronić, raz przewodzić wodę, a innym razem rosnąć?

Z różnymi tkankami roślinnymi stykasz się codziennie w kuchni i w otoczeniu. Elastyczne „nitki” w łodydze selera pozwalają jej zginać się bez pękania, twarde grudki chrupią w miąższu gruszki, a dębowe deski dźwigają ciężar mebli. W każdym z tych miejsc pracują komórki otoczone ścianą komórkową, lecz wyspecjalizowane w odmiennych zadaniach.

Zrozumienie budowy tkanek wyjaśnia, jak nieruchoma roślina może jednocześnie rosnąć w górę, goić rany, pompować wodę na kilkadziesiąt metrów i wymieniać sygnały między komórkami. Ta wiedza jest niezbędnym fundamentem do kolejnych lekcji o budowie korzenia, łodygi i liścia, transporcie wody i cukrów oraz do rozpoznawania tkanek pod mikroskopem.

```recap
title: Zanim zaczniesz – odśwież budowę komórki, mitozę i wyjście na ląd
prompt: Budowa tkanek wynika ze zmian ściany komórkowej, wakuol i podziałów mitotycznych. Jeśli potrzebujesz krótkiego przypomnienia, otwórz wybraną kartę.
tabs:
  - label: Komórka roślinna i organella
    text: 'Komórka roślinna ma celulozową ścianę komórkową, dużą wakuolę utrzymującą turgor oraz plastydy (w tym chloroplasty przeprowadzające fotosyntezę).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: Wróć do budowy komórki roślinnej (LO klasa 1)
  - label: Mitoza i podziały komórek
    text: 'Mitoza tworzy komórki potomne identyczne genetycznie z komórką macierzystą, umożliwiając wzrost wielokomórkowego organizmu i gojenie ran.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/cykl-komorkowy-mitoza-i-apoptoza
    linkLabel: Wróć do mitozy i cyklu komórkowego (LO klasa 1)
  - label: Wyjście roślin na ląd
    text: 'Zasiedlenie lądu wymagało wykształcenia skórki z kutykulą, tkanek wzmacniających oraz wiązek przewodzących wodę i pokarm.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/rosliny-wodne-i-wyjscie-na-lad
    linkLabel: Wróć do poprzedniej lekcji o roślinach lądowych
```

## Tkanki twórcze (merystemy): źródło nieustannego wzrostu roślin

W przeciwieństwie do większości zwierząt rośliny rosną przez całe życie. Umożliwiają to **tkanki twórcze (merystemy)** – skupienia drobnych, ściśle przylegających komórek, które nieustannie dzielą się mitotycznie i dostarczają nowych komórek do wzrostu. Tkanka twórcza nie pełni jeszcze funkcji okrywającej, wzmacniającej ani przewodzącej. Jej komórki mają cienkie ściany, duże jądra, bardzo drobne wakuole oraz proplastydy zamiast dojrzałych chloroplastów.

Ze względu na pochodzenie i rolę w rozwoju rośliny dzielimy merystemy na dwie główne grupy:

- **Merystemy pierwotne** powstają bezpośrednio z komórek zarodka i odpowiadają za wzrost rośliny na długość. Należą do nich **stożki wzrostu** na wierzchołkach pędu i korzenia oraz **merystemy wstawowe** (interkalarne) u nasady międzywęźli traw, dzięki którym skoszona trawa szybko odrasta.
- **Merystemy wtórne** powstają później z komórek tkanek stałych, które odzyskały zdolność podziałów. **Kambium (miazga)** tworzy nowe drewno i łyko, a **fellogen (miazga korkotwórcza)** wytwarza ochronny korek – oba odpowiadają wyłącznie za przyrost organu na grubość, a nie za jego wydłużanie na wierzchołku. Osobny merystem wtórny, **kallus (tkanka przyranna)**, zasklepia mechaniczne uszkodzenia pędu lub korzenia.

## Tkanki stałe: podział pracy w ciele rośliny

Komórki potomne merystemów różnicują się, powiększają i przekształcają w **tkanki stałe** – wyspecjalizowane zespoły komórek, które zazwyczaj tracą zdolność podziałów i przejmują konkretne zadania fizjologiczne. Nazwa „tkanka stała” nie oznacza, że jej komórki są martwe: większość z nich (miękisz, skórka, kolenchyma i rurki sitowe łyka) pozostaje żywa. Zobacz na przekroju liścia, jak różne tkanki stałe współpracują ze sobą na przestrzeni ułamka milimetra.

```scene
model: biologia/fotosynteza-i-oddychanie
title: 'Tkanki stałe w przekroju liścia i w komórce miękiszu'
caption: 'Obejrzyj układ skórki, aparatu szparkowego, miękiszu asymilacyjnego i wiązki przewodzącej na przekroju liścia, a następnie przełącz widok na pojedynczą komórkę.'
height: 490
start: steps
params: { widok: lisc, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
controls:
  - id: widok
    label: Poziom podglądu
    type: choice
    value: lisc
    options:
      - { value: lisc, label: przekrój liścia }
      - { value: komorka, label: komórka miękiszu }
steps:
  - title: 'Skórka (epiderma) – ochrona przed parowaniem'
    text: 'Górna i dolna warstwa ściśle przylegających, zazwyczaj pozbawionych chloroplastów komórek to **skórka**. Jej zewnętrzną powierzchnię pokrywa woskowa kutykula hamująca parowanie.'
    focus: skorka
    state: { widok: lisc }
  - title: 'Aparat szparkowy – regulacja wymiany gazowej'
    text: 'Pomiędzy komórkami skórki leżą pary zielonych komórek szparkowych. Zmieniając turgor, otwierają i zamykają szparkę, regulując wymianę $\text{CO}_2$, $\text{O}_2$ i pary wodnej.'
    focus: szparka
    state: { widok: lisc }
  - title: 'Miękisz asymilacyjny – główne miejsce fotosyntezy'
    text: 'Wnętrze liścia wypełniają cienkościenne komórki **miękiszu asymilacyjnego** bogate w chloroplasty. Pod górną skórką są zwarte (miękisz palisadowy), a niżej luźne z przestworami powietrznymi (miękisz gąbczasty).'
    focus: miekisz
    state: { widok: lisc }
  - title: 'Wiązka przewodząca – transport wody i asymilatów'
    text: 'Wewnątrz nerwu liściowego biegnie **wiązka przewodząca**. Drewno dostarcza wodę i sole mineralne z korzeni, a łyko odprowadza wytworzone cukry do reszty rośliny.'
    focus: wiazka
    state: { widok: lisc }
  - title: 'Ściana komórkowa i wnętrze żywej komórki roślinnej'
    text: 'W pojedynczej komórce miękiszu centralne miejsce zajmuje wakuola dociskająca cienką cytoplazmę z chloroplastami do celulozowej ściany. Przez ściany sąsiednich komórek przechodzą mikroskopijne plazmodesmy.'
    focus: sciana
    state: { widok: komorka }
parts:
  - id: skorka
    name: Skórka (epiderma)
    text: 'Pierwotna tkanka okrywająca pęd. Jest przejrzysta dla światła i pokryta woskową kutykulą.'
  - id: szparka
    name: Aparat szparkowy
    text: 'Wytwór skórki pędu złożony z dwóch komórek szparkowych regulujących wymianę gazową i transpirację.'
  - id: miekisz
    name: Miękisz asymilacyjny
    text: 'Żywa tkanka o cienkich ścianach i licznych chloroplastach, główna tkanka fotosyntetyzująca liścia.'
  - id: wiazka
    name: Wiązka przewodząca
    text: 'Pasmo drewna (transport wody i soli mineralnych) oraz łyka (transport asymilatów).'
  - id: sciana
    name: Ściana komórkowa
    text: 'Celulozowa osłona nadająca komórce kształt. W tkankach wzmacniających i drewnie ulega silnemu zgrubieniu.'
  - id: chloroplast
    name: Chloroplast
    text: 'Plastyd zawierający chlorofil, obecny w miękiszu asymilacyjnym i w komórkach szparkowych.'
  - id: wakuola
    name: Wakuola
    text: 'Zbiornik soku komórkowego odpowiadający za turgor, magazynowanie wody i substancji zapasowych.'
```

### 1. Tkanki okrywające: bariera na granicy ze środowiskiem

Tkanki okrywające oddzielają wnętrze rośliny od otoczenia, chronią przed wysychaniem, urazami mechanicznymi i wnikaniem patogenów.

- **Skórka pędu (epiderma)** to pierwotna, zwykle jednowarstwowa tkanka złożona z żywych, ściśle przylegających komórek bez chloroplastów (poza komórkami szparkowymi). Zewnętrzną powierzchnię pokrywa wodoodporna **kutykula** z wosków i kutyny. Epiderma tworzy **aparaty szparkowe** oraz różnorodne **włoski** – kutner chroniący przed przegrzaniem, włoski czepne (chmiel), włoski gruczołowe z olejkami (lawenda) czy parzące (pokrzywa).
- **Skórka korzenia (ryzoderma)** to pierwotna tkanka okrywająca młode korzenie. Ponieważ jej zadaniem jest pobieranie wody i soli mineralnych, **nie ma kutykuli ani aparatów szparkowych**. Jej komórki wytwarzają długie wypustki zwane **włośnikami**, które wielokrotnie zwiększają powierzchnię chłonną korzenia.
- **Korek (korkowica)** to wtórna tkanka okrywająca wieloletnich pędów i korzeni, wytwarzana przez fellogen. Składa się z wielu warstw **martwych komórek** o ścianach wysyconych **suberyną** – tłuszczowo-woskową substancją uszczelniającą ścianę przed wodą i gazami. Wymianę gazową pod warstwą korka umożliwiają drobne, luźno wypełnione otwory zwane **przetchlinkami**.

### 2. Tkanki miękiszowe (parenchyma): metabolizm i magazynowanie

Miękisz to najbardziej uniwersalna, żywa tkanka roślinna. Jego komórki mają cienkie, celulozowe ściany, duże wakuole i często zachowują zdolność odróżnicowania się w merystem wtórny. Wyróżniamy pięć wyspecjalizowanych odmian miękiszu:

| Odmiana miękiszu | Cechy charakterystyczne budowy | Główna funkcja i występowanie |
|---|---|---|
| **Asymilacyjny (chlorenchyma)** | bardzo liczne chloroplasty; w liściach dzielony na zwarty **palisadowy** i luźny **gąbczasty** | przeprowadzanie fotosyntezy (liście, młode zielone łodygi) |
| **Spichrzowy** | brak chloroplastów, liczne leukoplasty (amyloplasty ze skrobią), ziarna aleuronowe lub krople tłuszczu | magazynowanie substancji zapasowych (bulwy ziemniaka, korzeń marchwi, nasiona) |
| **Zasadniczy** | duże, cienkościenne komórki z przestworami międzykomórkowymi | wypełnianie wnętrza organów (kora pierwotna, rdzeń łodygi) |
| **Powietrzny (aerenchyma)** | rozbudowany system ogromnych przestworów międzykomórkowych wypełnionych powietrzem | wymiana gazowa i utrzymywanie wyporności (rośliny wodne i bagienne, np. grzybień) |
| **Wodonośny** | wielkie wakuole ze śluzami silnie wiążącymi wodę | magazynowanie zapasu wody u sukulentów (kaktusy, aloes, agawa) |

### 3. Tkanki wzmacniające: kolenchyma kontra sklerenchyma

Roślina na lądzie musi być jednocześnie wytrzymała i zdolna do wzrostu. Dlatego natura rozdzieliła funkcję wzmacniania między dwie różne tkanki – żywą i martwą.

- **Zwarcica (kolenchyma)** składa się z **żywych** komórek o **nierównomiernie** zgrubiałych, niezdrewniałych ścianach celulozowo-pektynowych (zgrubienia w narożach – kolenchyma kątowa, lub wzdłuż ścian stycznych – płatowa). Dzięki temu tkanka jest giętka, elastyczna i rozciąga się razem z rosnącym organem. Występuje w młodych łodygach, ogonkach liściowych (np. charakterystyczne „nitki” w selerze naciowym) i nerwach liści.
- **Twardzica (sklerenchyma)** składa się z **martwych** komórek o bardzo grubych, **równomiernie** zgrubiałych ścianach wysyconych **ligniną** (twardym polimerem usztywniającym ściany komórkowe). Zapewnia ogromną sztywność organom, które zakończyły już wzrost, i w przeciwieństwie do kolenchymy nie potrafi się już rozciągać. Tworzy wydłużone **włókna sklerenchymatyczne** (np. w łodygach lnu i konopi) oraz kuliste lub rozgałęzione **komórki kamienne (sklereidy)** nadające twardość łupinom orzechów, pestkom wiśni i ziarnistość miąższowi gruszki.

### 4. Tkanki przewodzące: drewno (ksylem) i łyko (floem)

U roślin wyższych transport dalekodystansowy zapewniają złożone tkanki przewodzące – **drewno** i **łyko** – które obok właściwych elementów przewodzących zawierają komórki miękiszowe i włókna wzmacniające. W botanice **drewno (ksylem)** to nie tylko masywny pień drzewa, lecz każda tkanka przewodząca wodę z solami mineralnymi, obecna także w miękkich liściach i korzeniach roślin zielnych. Z kolei **łyko (floem)** transportuje roztwór związków organicznych z fotosyntezy, a nie wodę pobieraną bezpośrednio z gleby.

| Cecha | Drewno (ksylem) | Łyko (floem) |
|---|---|---|
| **Główny kierunek i ładunek** | woda i sole mineralne – **jednokierunkowo w górę** (od korzeni do liści) | asymilaty (głównie sacharoza) i hormony – **dwukierunkowo** (z miejsc produkcji/magazynowania do miejsc zużycia) |
| **Elementy przewodzące** | **cewki** (wrzecionowate, ze skośnymi ścianami z jamkami – dominują u paprotników i nagonasiennych) oraz **naczynia** (szerokie rury z martwych członów o zanikłych ścianach poprzecznych – u okrytonasiennych) | **rurki sitowe** (u okrytonasiennych: kolumny żywych członów z porowatymi płytkami sitowymi) lub **komórki sitowe** (u paprotników i nagonasiennych) |
| **Żywotność elementów przewodzących** | **martwe** (brak protoplastu ułatwia swobodny przepływ słupa wody) | **żywe** (dojrzałe człony rurek sitowych nie mają jądra ani tonoplastu, lecz zachowują błonę komórkową i cytoplazmę) |
| **Wzmocnienie i wsparcie** | zdrewniałe ściany ze zgrubieniami (pierścieniowatymi, spiralnymi, siatkowatymi) chronią przed zapadnięciem pod wpływem podciśnienia | metaboliczne wsparcie zapewniają przylegające, jądrzaste **komórki towarzyszące** połączone z rurką gęstą siecią plazmodesm |

```callout
kind: wskazowka
title: Jak błyskawicznie rozpoznać tkankę roślinną na schemacie lub mikrofotografii?
text: |
  1. **Małe, gęsto upakowane komórki z wielkimi jądrami i figurami podziału** – tkanka twórcza (merystem).
  2. **Jedna zwarta warstwa na brzegu bez chloroplastów, z parą zielonych komórek tworzących szczelinę** – skórka (epiderma) z aparatem szparkowym.
  3. **Duże, cienkościenne, luźne komórki z licznymi kropkami (chloroplastami lub ziarnami skrobi)** – miękisz.
  4. **Nierównomierne zgrubienia w kątach żywych komórek pod skórką** – kolenchyma; **grube, czerwono barwione (lignina), równomierne ściany i wąskie martwe światło** – sklerenchyma.
  5. **Szerokie, puste, grubościenne rury** – naczynia drewna; **cieńsze rury z sitowatą ścianą poprzeczną i małą komórką z jądrem z boku** – rurki sitowe łyka z komórkami towarzyszącymi.
```

Warto wspomnieć również o **tkankach wydzielniczych**, które wytwarzają substancje działające na zewnątrz lub wewnątrz rośliny. Należą do nich miodniki (nektarniki) w kwiatach przyciągające zapylacze, przewody żywiczne u sosny zasklepiające rany oraz rurki mleczne mniszka zawierające odstraszający roślinożerców sok mleczny.

## Połączenia międzykomórkowe: plazmodesmy i jedność symplastu

Ściana komórkowa daje roślinie wytrzymałość, ale stanowi fizyczną przegrodę między sąsiednimi protoplastami. Gdyby każda komórka była szczelnie odizolowana, tkanki nie mogłyby wymieniać pokarmu, wody ani sygnałów regulujących wzrost. Ten problem rozwiązują **plazmodesmy** – mikroskopijne kanały cytoplazmatyczne o średnicy około $30\text{–}60\ \text{nm}$ przebijające ściany komórkowe i łączące wnętrza sąsiednich komórek.

Plazmodesmy nie są pustymi dziurami w ścianie ani wolnymi przestworami między komórkami. Przez ich światło przechodzi ciągła błona komórkowa obu sąsiednich komórek, cienki pas cytoplazmy oraz ściśnięta rurka siateczki śródplazmatycznej zwana **desmotubulą**. Dzięki nim żywa cytoplazma sąsiednich komórek tworzy jedną połączoną sieć zwaną **symplastem** (w przeciwieństwie do nieożywionej sieci ścian komórkowych). W miejscach o grubych ścianach wtórnych plazmodesmy skupiają się w niepogrubionych zagłębieniach zwanych **jamkami**.

```steps
title: 'Cztery kluczowe funkcje plazmodesm w organizmie roślinnym'
steps:
  - icon: 🔗
    title: '1. Tworzenie ciągłego symplastu'
    text: 'Plazmodesmy łączą cytoplazmę sąsiednich komórek w jedną wspólną przestrzeń żywą zwaną **symplastem**. Dzięki temu tkanka roślinna działa jak zintegrowana sieć, a nie zbiór odizolowanych pudełek.'
  - icon: 💧
    title: '2. Transport wody, jonów i asymilatów'
    text: 'Przez plazmodesmy swobodnie przemieszczają się woda, jony mineralne, cukry (np. sacharoza w drodze do łyka) i aminokwasy bez konieczności każdorazowego pokonywania błony komórkowej.'
  - icon: 📡
    title: '3. Przekazywanie sygnałów i koordynacja tkanek'
    text: 'Kanały te przepuszczają fitohormony, białka sygnałowe i cząsteczki RNA. Pozwala to komórkom towarzyszącym utrzymywać przy życiu bezjądrowe rurki sitowe oraz koordynować reakcje obronne.'
  - icon: 🦠
    title: '4. Słaby punkt wykorzystywany przez wirusy'
    text: 'Wirusy roślinne nie potrafią przebić celulozowej ściany. Kodują więc specjalne białka transportowe, które poszerzają światło plazmodesm i umożliwiają infekcję sąsiednich komórek.'
done: 'Plazmodesmy są roślinnym odpowiednikiem połączeń szczelinowych u zwierząt.'
```

```scene
model: biologia/mostek-rosliny
title: Czy każda drobina przejdzie między komórkami?
experiment: Zostaw suwak na końcu. Zmień tylko wielkość drobiny. Gdzie zatrzymuje się większa?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Droga
    type: slider
    min: 0
    max: 100
    step: 5
    value: 0
    unit: "%"
  - id: duza
    label: Większa drobina
    type: toggle
    value: false
steps:
  - title: Od komórki A do B
    text: Szara ściana oddziela dwie komórki. Przecina ją kanał zwany plazmodesmą. Niebieska linia to błona. Prześledź ją wzdłuż ściany i przez kanał.
    state:
      wartosc: 0
  - title: Wąskie gardło
    text: Mała drobina mieści się w kanale. Większa nie zawsze przejdzie. Pokazujemy wyłącznie ograniczenie rozmiaru przy ustalonej szerokości przejścia.
    state:
      wartosc: 50
  - title: Jedna ciągła droga
    text: Mała drobina dociera do B, cały czas pozostając w cytoplazmie. Nie przekracza błony. Taki układ połączonych wnętrz nazywamy symplastem.
    state:
      wartosc: 100
```

## Sprawdź się w zadaniach

```reveal
title: 'Zadanie 1: Dlaczego naczynia drewna są martwe, a rurki sitowe łyka muszą pozostać żywe?'
prompt: 'Obie tkanki przewodzące transportują roztwory na odległość kilkudziesięciu metrów w wysokich drzewach. Wyjaśnij, dlaczego brak protoplastu usprawnia działanie naczyń drewna, natomiast w rurkach sitowych łyka obecność żywej błony komórkowej jest niezbędna.'
hint: 'Porównaj fizyczny mechanizm ruchu wody w drewnie (podciśnienie i opór przepływu) z aktywnym załadunkiem cukrów i utrzymywaniem wysokiego ciśnienia osmotycznego w łyku.'
answer: 'W naczyniach drewna woda jest biernie zasysana w górę pod wpływem podciśnienia wywołanego transpiracją. Brak cytoplazmy i ścian poprzecznych usuwa opór hydrauliczny, tworząc drożną, sztywną kapilarę. W rurkach sitowych łyka transport sacharozy wymaga aktywnego wytworzenia i utrzymania wysokiego stężenia cukrów oraz wysokiego ciśnienia turgorowego. Bez selektywnie przepuszczalnej, żywej błony komórkowej sacharoza natychmiast wyciekłaby na zewnątrz i mechanizm przepływu masowego by ustał.'
```

```reveal
title: 'Zadanie 2: Porównanie kolenchymy i sklerenchymy w pędzie rośliny'
prompt: 'W młodym, intensywnie wydłużającym się ogonku liściowym pod skórką występuje kolenchyma, a nie sklerenchyma. Uzasadnij tę lokalizację, odwołując się do budowy obu tkanek.'
hint: 'Zastanów się, czy zdrewniała, martwa ściana może się rozciągać podczas wzrostu organu.'
answer: 'Kolenchyma składa się z żywych komórek o niezdrewniałych, elastycznych ścianach celulozowo-pektynowych. Dzięki temu potrafi się rozciągać i nadążać za szybkim wzrostem wydłużeniowym młodego ogonka, zapewniając mu jednocześnie sprężyste podparcie. Martwa sklerenchyma o sztywnych, zdrewniałych ścianach całkowicie zablokowałaby dalszy wzrost organu.'
```

## Quiz podsumowujący

```quiz
title: 'Sprawdź się – tkanki roślinne i plazmodesmy'
questions:
  - question: 'Która z wymienionych tkanek składa się z martwych komórek o ścianach wysyconych suberyną i umożliwia wymianę gazową przez przetchlinki?'
    options:
      - text: 'Korek (korkowica).'
        correct: true
      - text: 'Skórka pędu (epiderma).'
        feedback: 'Epiderma jest żywą tkanką pierwotną pokrytą kutykulą, a wymianę gazową reguluje przez aparaty szparkowe.'
      - text: 'Sklerenchyma (twardzica).'
        feedback: 'Ściany sklerenchymy są wysycone ligniną, a nie suberyną, i pełnią funkcję wzmacniającą, nie okrywającą.'
      - text: 'Ryzoderma (skórka korzenia).'
        feedback: 'Ryzoderma składa się z żywych, cienkościennych komórek bez kutykuli i suberyny, aby swobodnie pobierać wodę.'
    explanation: 'Korek jest wtórną tkanką okrywającą złożoną z martwych, skorkowaciałych (suberyna) komórek, w których rolę dróg wymiany gazowej przejmują przetchlinki.'
  - question: 'Podczas obserwacji mikroskopowej uczeń zauważył komórki z bardzo licznymi chloroplastami oraz dużymi, nieregularnymi przestworami międzykomórkowymi. Jaką tkankę obserwował?'
    options:
      - text: 'Miękisz asymilacyjny gąbczasty.'
        correct: true
      - text: 'Miękisz asymilacyjny palisadowy.'
        feedback: 'Komórki miękiszu palisadowego są wydłużone i ściśle ułożone jedna obok drugiej, z minimalnymi przestworami.'
      - text: 'Miękisz spichrzowy.'
        feedback: 'Miękisz spichrzowy zawiera bezbarwne leukoplasty ze skrobią, a nie liczne chloroplasty.'
      - text: 'Kolenchymę kątową.'
        feedback: 'Kolenchyma jest tkanką wzmacniającą o wyraźnie zgrubiałych kątach ścian i ścisłym układzie komórek.'
    explanation: 'Obecność licznych chloroplastów wskazuje na miękisz asymilacyjny, a duże przestwory międzykomórkowe ułatwiające dyfuzję gazów są cechą miękiszu gąbczastego.'
  - question: 'Dlaczego w łyku roślin okrytonasiennych przy każdym członie rurki sitowej znajduje się komórka towarzysząca?'
    options:
      - text: 'Dojrzały człon rurki sitowej nie ma jądra ani rybosomów, więc komórka towarzysząca dostarcza mu białek i ATP przez plazmodesmy oraz wspomaga załadunek sacharozy.'
        correct: true
      - text: 'Komórka towarzysząca ma zdrewniałe ściany z ligniną i chroni rurkę sitową przed zapadnięciem pod wpływem podciśnienia.'
        feedback: 'W rurkach sitowych panuje nadciśnienie (turgor), a komórki towarzyszące są cienkościennymi, bardzo aktywnymi metabolicznie komórkami.'
      - text: 'Komórka towarzysząca transportuje wodę w górę rośliny w miejsce nieobecnych naczyń.'
        feedback: 'Wodę w górę transportują martwe naczynia i cewki drewna.'
      - text: 'Komórka towarzysząca przeprowadza fotosyntezę i wytwarza całą sacharozę płynącą w łyku.'
        feedback: 'Sacharozę wytwarzają komórki miękiszu asymilacyjnego liści, a nie ukryte w głębi wiązki komórki towarzyszące.'
    explanation: 'Utrata jądra i większości organelli udrażnia rurkę sitową, ale uzależnia jej przeżycie od metabolicznego wsparcia sąsiedniej komórki towarzyszącej.'
  - question: 'Czym są plazmodesmy i jaką strukturę tworzą w tkance roślinnej?'
    options:
      - text: 'Pasma cytoplazmy z desmotubulą przechodzące przez ściany komórkowe, łączące sąsiednie protoplasty w ciągły symplast.'
        correct: true
      - text: 'Białkowe pompy w błonie wakuoli regulujące napływ jonów potasu do komórek szparkowych.'
        feedback: 'To opis białek transportowych tonoplastu, a nie połączeń między sąsiednimi komórkami.'
      - text: 'Zdrewniałe zgrubienia ścian naczyń zapobiegające ich zgnieceniu.'
        feedback: 'Zgrubienia ścian naczyń to elementy wzmacniające drewno, a nie kanały międzykomórkowe.'
      - text: 'Przestwory wypełnione powietrzem między luźnymi komórkami miękiszu.'
        feedback: 'Przestwory międzykomórkowe należą do przestrzeni pozakomórkowej (apoplastu), podczas gdy plazmodesmy łączą żywą cytoplazmę.'
    explanation: 'Plazmodesmy tworzą ciągłość cytoplazmatyczną (symplast), umożliwiając transport drobnocząsteczkowy i komunikację sygnałową przez sztywne ściany komórkowe.'
```

## Podsumowanie

- **Tkanki twórcze (merystemy)** zapewniają roślinom wzrost przez całe życie: merystemy pierwotne (stożki wzrostu, merystemy wstawowe) odpowiadają za wzrost na długość, a wtórne (kambium, fellogen) za przyrost na grubość.
- **Tkanki okrywające** (żywa epiderma z kutykulą i szparkami, chłonna ryzoderma z włośnikami, martwy korek z suberyną i przetchlinkami) oraz **miękiszowe** (asymilacyjny, spichrzowy, zasadniczy, powietrzny, wodonośny) dostosowują budowę komórki do konkretnej funkcji.
- **Kolenchyma** (żywa, elastyczna) wzmacnia rosnące organy, natomiast **sklerenchyma** (martwa, zdrewniała) usztywnia organy wyrośnięte; **drewno** (martwe cewki i naczynia) przewodzi wodę w górę, a **łyko** (żywe rurki sitowe z komórkami towarzyszącymi) transportuje asymilaty dwukierunkowo.
- **Plazmodesmy** to mikroskopijne kanały cytoplazmatyczne w ścianach komórkowych, które łączą komórki w funkcjonalny **symplast**, umożliwiając transport substancji i komunikację międzykomórkową.
