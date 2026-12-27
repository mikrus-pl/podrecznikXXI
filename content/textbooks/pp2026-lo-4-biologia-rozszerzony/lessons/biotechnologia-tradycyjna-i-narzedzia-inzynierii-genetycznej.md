---
title: Biotechnologia tradycyjna i enzymatyczne narzędzia inżynierii genetycznej
requirements: ["XV.1", "XV.2", "XV.3", "XV.4"]
minutes: 50
status: recenzja
goals:
  - 'odróżnisz biotechnologię tradycyjną od biotechnologii molekularnej (nowoczesnej),'
  - 'przedstawisz zastosowania biotechnologii tradycyjnej w przemyśle spożywczym, farmaceutycznym, rolnictwie i ochronie środowiska,'
  - 'wyjaśnisz rolę enzymów restrykcyjnych, ligazy DNA, polimeraz, odwrotnej transkryptazy oraz wektorów w inżynierii genetycznej,'
  - 'opiszesz zasadę analizy restrykcyjnej oraz hybrydyzacji DNA z wykorzystaniem sond molekularnych.'
keywords: [biotechnologia tradycyjna, biotechnologia molekularna, bioreaktor, bioremediacja, enzymy restrykcyjne, lepkie końce, ligaza DNA, polimeraza DNA, odwrotna transkryptaza, cDNA, plazmid, wektor, analiza restrykcyjna, hybrydyzacja DNA, sonda molekularna]
---

## Od jogurtu i oczyszczalni ścieków po ludzką insulinę z bioreaktora

Jogurt w lodówce, chleb pieczony na drożdżach i biologiczna oczyszczalnia ścieków wykorzystują naturalny metabolizm drobnoustrojów. Z kolei fiolki ludzkiej insuliny w aptece pochodzą od zmodyfikowanych bakterii hodowanych w bioreaktorach, które otrzymały skopiowany gen człowieka.

Odróżnienie biotechnologii tradycyjnej od molekularnej pokazuje, gdzie kończy się praca naturalnych szczepów, a zaczyna bezpośrednia inżynieria DNA. Poznanie enzymatycznych narzędzi cięcia i łączenia genów otwiera drogę do zrozumienia metody PCR, elektroforezy, sekwencjonowania oraz tworzenia GMO.

```recap
title: Zanim zaczniesz – odśwież bioreaktory, enzymy, replikację i introny
prompt: Rozwiń karty, aby przypomnieć sobie pracę bioreaktorów, wrażliwość enzymów na temperaturę, rolę polimerazy i ligazy oraz obecność intronów w ludzkich genach.
tabs:
  - label: Bioreaktory i bioremediacja
    text: 'Bioreaktor to zbiornik zapewniający drobnoustrojom optymalną temperaturę, pH, mieszanie i dostęp (lub brak) tlenu. Bioremediacja wykorzystuje mikroorganizmy do usuwania zanieczyszczeń ze środowiska.'
    link: /lekcja/pp2026-lo-3-biologia-podstawowy/bioreaktory-bioremediacja-i-biopaliwa
    linkLabel: 'Wróć do lekcji o bioreaktorach'
  - label: Działanie i denaturacja enzymów
    text: 'Enzymy działają swoiście na konkretne substraty i mają optymalną temperaturę pracy. Zbyt wysoka temperatura wywołuje nieodwracalną denaturację ich struktury białkowej.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/enzymy-kataliza-inhibicja-i-czynniki-fizykochemiczne
    linkLabel: 'Wróć do lekcji o enzymach'
  - label: Polimeraza i ligaza DNA w komórce
    text: 'Polimeraza DNA buduje nową nić DNA zgodnie z zasadą komplementarności ($5'' \to 3''$), a ligaza DNA scala przerwy w szkielecie cukrowo-fosforanowym.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organizacja-chromatyny-i-mechanizm-replikacji-dna
    linkLabel: 'Wróć do lekcji o enzymach replikacji'
  - label: Introny w genach eukariotycznych
    text: 'Ludzkie geny zawierają niekodujące introny wycinane w jądrze przez spliceosomy. Bakterie nie mają spliceosomów, dlatego do produkcji ludzkich białek potrzebują genu bez intronów.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/budowa-genu-transkrypcja-i-obrobka-potranskrypcyjna
    linkLabel: 'Wróć do lekcji o budowie genu'
```

## Biotechnologia tradycyjna a biotechnologia molekularna

**Biotechnologia** to dziedzina wykorzystująca żywe organizmy, ich komórki lub wytwarzane przez nie enzymy do wytwarzania użytecznych produktów i prowadzenia procesów przemysłowych. Dzielimy ją na dwa nurty.

- **Biotechnologia tradycyjna** korzysta z **naturalnych, niemodyfikowanych genetycznie** organizmów (bakterii, grzybów, roślin, zwierząt) lub ich enzymów. Zwierzęta i rośliny ulepsza się w niej wyłącznie przez selekcję i krzyżowanie osobników.
- **Biotechnologia molekularna (nowoczesna)** wykorzystuje techniki **inżynierii genetycznej**, czyli świadomej i bezpośredniej ingerencji w sekwencję DNA (wycinanie, łączenie, przenoszenie lub edycję genów między organizmami).

| Kryterium porównania | Biotechnologia tradycyjna | Biotechnologia molekularna |
| --- | --- | --- |
| Ingerencja w DNA | brak bezpośredniej manipulacji DNA | bezpośrednie cięcie, łączenie i modyfikacja DNA |
| Materiał biologiczny | naturalne szczepy mikroorganizmów, klasyczne odmiany | organizmy modyfikowane genetycznie (GMO), rekombinowany DNA |
| Tempo zmian cech | powolne (wielopokoleniowa selekcja i krzyżowanie) | szybkie i ukierunkowane na konkretny gen |
| Przykłady produktów | chleb, jogurt, sery, penicylina, kompost, biogaz | ludzka insulina z bakterii, szczepionki rekombinowane, testy PCR |

## Współczesne zastosowania biotechnologii tradycyjnej

Biotechnologia tradycyjna pozostaje dziś filarem gospodarki w czterech dużych obszarach:

- **Przemysł spożywczy:** fermentacja mleczanowa (bakterie mlekowe w produkcji jogurtów, kefirów, serów i kiszonek), fermentacja alkoholowa (drożdże *Saccharomyces cerevisiae* w piekarnictwie, piwowarstwie i winiarstwie), produkcja octu oraz kwasu cytrynowego (grzyby *Aspergillus niger*).
- **Przemysł farmaceutyczny:** produkcja naturalnych antybiotyków (na przykład penicyliny z pleśni *Penicillium* czy streptomycyny z promieniowców), witamin, enzymów trawiennych oraz klasycznych szczepionek.
- **Rolnictwo:** przygotowywanie kiszonek paszowych, produkcja kompostu, naturalne biopestycydy, szczepionki glebowe z bakteriami brodawkowymi (*Rhizobium*) oraz wegetatywne mikrorozmnażanie roślin z kultur tkankowych.
- **Ochrona środowiska (biodegradacja i oczyszczanie ścieków):** w biologicznych oczyszczalniach bakterie osadu czynnego rozkładają ścieki, a w **biogazowniach** fermentacja metanowa wytwarza metan ($\text{CH}_4$). W ramach **bioremediacji** tlenowe bakterie (na przykład *Alcanivorax*) oczyszczają gleby i wody ze związków ropopochodnych.

```scene
model: biologia/farma-wertykalna-i-bioreaktor
title: Bioreaktor – serce biotechnologii tradycyjnej i bioremediacji
caption: 'Sprawdź, jak warunki w bioreaktorze (tlen, mieszanie, temperatura, biogeny N i P) sterują pracą mikroorganizmów. Porównaj kompostowanie tlenowe, beztlenową produkcję biogazu oraz bioremediację ropy naftowej.'
height: 500
start: steps
params: { tryb: bioreaktor, wsad: odpady, tlen: true, mieszanie: true, temperatura: optimum, biogeny: true }
steps:
  - title: Bioreaktor tlenowy – kompostowanie odpadów
    text: 'Przy włączonym napowietrzaniu, mieszaniu i optymalnej temperaturze bakterie oraz grzyby tlenowe sprawnie utleniają odpady do $\text{CO}_2$, wody i kompostu. Płaszcz chłodzący odbiera nadmiar ciepła.'
    state: { tryb: bioreaktor, wsad: odpady, tlen: true, mieszanie: true, temperatura: optimum, biogeny: true }
    focus: napowietrzanie
  - title: Biogazownia – fermentacja bez tlenu
    text: 'Odcięcie powietrza uruchamia bakterie i archeowce metanogenne. Z tych samych odpadów powstaje cenny **biogaz** (55–70% metanu $\text{CH}_4$), który napędza generatory prądu i ciepła.'
    state: { tryb: bioreaktor, wsad: odpady, tlen: false, mieszanie: true, temperatura: optimum, biogeny: true }
    focus: gaz
  - title: Bioremediacja ropy naftowej i rola biogenów
    text: 'Bakterie *Alcanivorax* rozkładają węglowodory ropy wyłącznie w obecności tlenu. Dodatek związków azotu i fosforu (**biostymulacja**) przyspiesza ich podziały i oczyszczanie wody.'
    state: { tryb: bioreaktor, wsad: ropa, tlen: true, mieszanie: true, temperatura: optimum, biogeny: true }
    focus: biogeny
  - title: Skutek przegrzania bioreaktora
    text: 'Zbyt wysoka temperatura powoduje nieodwracalną denaturację białek enzymatycznych drobnoustrojów. Proces całkowicie zamiera, dlatego płaszcz termiczny jest niezbędny.'
    state: { tryb: bioreaktor, wsad: odpady, tlen: true, mieszanie: true, temperatura: goraco, biogeny: true }
    focus: plaszcz
parts:
  - id: zbiornik
    name: Zbiornik bioreaktora
    text: 'Stalowe naczynie izolujące hodowlę mikroorganizmów od niepożądanych zakażeń z zewnątrz.'
  - id: plaszcz
    name: Płaszcz grzewczo-chłodzący
    text: 'Utrzymuje stałą, optymalną temperaturę pracy enzymów drobnoustrojów.'
  - id: mieszadlo
    name: Mieszadło
    text: 'Równomiernie rozprowadza substraty, tlen i ciepło w całej objętości cieczy.'
  - id: napowietrzanie
    name: Układ napowietrzania
    text: 'Dostarcza tlen dla procesów tlenowych lub zostaje zamknięty dla fermentacji beztlenowej.'
  - id: mikroorganizmy
    name: Hodowla mikroorganizmów
    text: 'Bakterie, grzyby lub archeowce przekształcające wsad w oczekiwany produkt.'
  - id: wsad
    name: Substrat (wsad)
    text: 'Odpady organiczne albo woda skażona ropą naftową poddawane rozkładowi.'
  - id: gaz
    name: Odprowadzenie gazu
    text: 'Odbiera powstający $\text{CO}_2$ albo łatwopalny biogaz bogaty w metan.'
  - id: tempo
    name: Wskaźnik tempa procesu
    text: 'Pokazuje, jak szybko drobnoustroje przetwarzają substrat w zadanych warunkach.'
controls:
  - id: wsad
    label: Rodzaj wsadu
    type: choice
    value: odpady
    options:
      - { value: odpady, label: 'Odpady organiczne' }
      - { value: ropa, label: 'Woda z ropą (bioremediacja)' }
  - id: tlen
    label: Napowietrzanie (tlen)
    type: toggle
    value: true
  - id: mieszanie
    label: Mieszanie
    type: toggle
    value: true
  - id: temperatura
    label: Temperatura
    type: choice
    value: optimum
    options:
      - { value: zimno, label: 'Za zimno' }
      - { value: optimum, label: 'Optimum' }
      - { value: goraco, label: 'Za gorąco (denaturacja)' }
  - id: biogeny
    label: Dodatek N i P (dla ropy)
    type: toggle
    value: true
```

```scene
model: biologia/obieg-materii
title: Czy oczyszczanie wody oznacza zniknięcie materii?
experiment: Doprowadź do takiego podziału, żeby w biomasie było dwa razy więcej węgla niż w CO₂. Czy suma uległa zmianie?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: W biomasie
    type: slider
    min: 0
    max: 12
    step: 1
    value: 0
steps:
  - title: Gdzie podział się węgiel?
    text: Liczymy dwanaście porcji węgla z materii organicznej. Zacznijmy od skrajnego przypadku rachunkowego. Cały węgiel przeszedł do CO₂. Co zmieni się, jeśli część zostanie w komórkach?
    state:
      wartosc: 0
  - title: Dwie drogi
    text: Podczas oddychania mikroorganizmy uwalniają CO₂, a podczas wzrostu wbudowują węgiel w biomasę. Załóżmy, że w biomasie zostały cztery porcje. Gdzie trafiło pozostałe osiem?
    state:
      wartosc: 4
  - title: Sprawdź bilans
    text: W obu miejscach jest teraz tyle samo węgla. Biomasa może zostać usunięta z osadem. Model śledzi tylko dwie drogi węgla i pokazuje przykładowe podziały.
    state:
      wartosc: 6
```

## Enzymatyczne narzędzia inżynierii genetycznej i wektory

Aby wyciąć wybrany gen, skopiować go i wkleić do innego genomu, inżynieria genetyczna wykorzystuje wyspecjalizowane enzymy oraz nośniki DNA zapożyczone z bakterii i wirusów. Zanim prześledzisz ich współpracę w krokach, sprawdź precyzyjny podział ról:

- **Enzymy restrykcyjne (restryktazy)** to bakteryjne białka przecinające podwójną helisę DNA wyłącznie w konkretnej sekwencji palindromowej, a nie tnące DNA w przypadkowych miejscach.
- **Ligaza DNA** to enzym odtwarzający wiązania fosfodiestrowe między sąsiednimi odcinkami DNA, a nie polimeraza budująca nową nić z pojedynczych nukleotydów.
- **DNA rekombinowane** to cząsteczka powstała w laboratorium przez połączenie fragmentów DNA różnego pochodzenia (np. genu człowieka i plazmidu), a nie produkt losowej mutacji.
- **cDNA (komplementarny DNA)** to kopia DNA zsyntetyzowana przez **odwrotną transkryptazę** na matrycy dojrzałego mRNA – jest całkowicie pozbawiona intronów, w przeciwieństwie do genu wyciętego z ludzkiego chromosomu.
- **Wektor plazmidowy (plazmid)** to mała, kolista, samodzielnie powielająca się cząsteczka DNA przenosząca obcy gen do komórki gospodarza, a nie fragment głównego chromosomu bakterii.

```steps
title: Podstawowy zestaw narzędzi inżynierii genetycznej
steps:
  - icon: ✂️
    title: 1. Enzymy restrykcyjne (restryktazy) – selektywne cięcie DNA
    text: 'W naturze chronią bakterie przed wirusami. Każda restryktaza rozpoznaje krótką, **palindromową sekwencję DNA** (czytaną tak samo od $5''$ do $3''$ na obu niciach) i tnie obie nici, tworząc jednoniciowe **lepkie końce** albo równe **tępe końce**.'
  - icon: 🔗
    title: 2. Ligaza DNA – łączenie fragmentów DNA
    text: 'Kiedy dwa fragmenty DNA przecięte tą samą restryktazą zbliżą się dzięki komplementarnym lepkim końcom, **ligaza DNA** odtwarza wiązania fosfodiestrowe. W ten sposób powstaje ciągła cząsteczka **rekombinowanego DNA**.'
  - icon: 🏗️
    title: 3. Polimerazy DNA i odwrotna transkryptaza – synteza DNA
    text: '**Polimeraza DNA** powiela wybrane odcinki (np. termostabilna polimeraza *Taq* w metodzie PCR). **Odwrotna transkryptaza** przepisuje dojrzały mRNA z powrotem na komplementarny DNA (**cDNA**) pozbawiony intronów.'
  - icon: 🚚
    title: 4. Wektory genetyczne – nośniki obcego genu
    text: 'Aby wprowadzić gen do komórki gospodarza, wkleja się go w nośnik zwany **wektorem** – najczęściej kolisty **plazmid bakteryjny** (z genem oporności na antybiotyk ułatwiającym selekcję) albo zmodyfikowanego **wirusa**.'
done: Narzędzia inżynierii genetycznej są jasne
```

```callout
kind: definicja
title: Czym są lepkie końce?
text: 'Jeśli enzym restrykcyjny (na przykład *EcoRI*) tnie dwie nici DNA schodkowo, w miejscu cięcia zostają krótkie, jednoniciowe, komplementarne wypustki zwane **lepkimi końcami**. Ułatwiają one precyzyjne połączenie wstawianego genu z otwartym plazmidem przed zadziałaniem ligazy DNA.'
```

## Analiza restrykcyjna i hybrydyzacja DNA

Enzymy restrykcyjne oraz reguła komplementarności zasad służą nie tylko do przenoszenia genów, lecz także do wyszukiwania konkretnych sekwencji i wykrywania mutacji.

**Analiza restrykcyjna** polega na pocięciu badanej próbki DNA wybranym enzymem restrykcyjnym w celu porównania liczby i długości uzyskanych odcinków, a nie na odczycie pojedynczych liter sekwencji. Jeśli punktowa mutacja zniszczy lub utworzy miejsce restrykcyjne, zmienia się zestaw fragmentów widocznych później w elektroforezie.

**Hybrydyzacja DNA** to metoda wyszukiwania jednego konkretnego odcinka w dużej próbce DNA bez cięcia i kopiowania genu. Badany dwuniciowy DNA najpierw rozdziela się na pojedyncze nici przez ogrzanie (denaturację), a następnie dodaje się **sondę molekularną**.

**Sonda molekularna** to krótki, jednoniciowy odcinek DNA (lub RNA) o znanej sekwencji, znakowany barwnikiem fluorescencyjnym lub izotopem promieniotwórczym, a nie enzym ani białko. Sonda łączy się wiązaniami wodorowymi (hybrydyzuje) **wyłącznie** z komplementarnym fragmentem szukanego genu lub DNA wirusa.

```scene
model: biologia/bioinformatyka
title: Rozpoznawanie wzorców sekwencji i wykrywanie mutacji w DNA
caption: 'Komputer porównuje sekwencje DNA litera po literze, podobnie jak sondy molekularne i enzymy restrykcyjne rozpoznają ściśle określone motywy. Przetestuj przykład pacjenta (1 różnica = mutacja) oraz wody z rzeki (identyfikacja gatunku).'
height: 490
start: steps
params: { widok: sekwencje, przyklad: pacjent, porownaj: false }
steps:
  - title: Wzorzec genu a próbka DNA pacjenta
    text: 'Przed porównaniem obie nici wyglądają niemal identycznie. Zarówno enzym restrykcyjny, jak i sonda molekularna są niezwykle wrażliwe na zmianę choćby jednej zasady.'
    state: { widok: sekwencje, przyklad: pacjent, porownaj: false }
    focus: wzorzec
  - title: Wykrycie pojedynczej mutacji
    text: 'Po uruchomieniu porównania widać jedną zmienioną zasadę (zaznaczoną na różowo). Jeśli ta zmiana wypadnie w miejscu cięcia restryktazy, enzym przestanie ciąć ten odcinek DNA.'
    state: { widok: sekwencje, przyklad: pacjent, porownaj: true }
    focus: roznice
  - title: Dopasowanie DNA do bazy wzorców (eDNA)
    text: 'Identyczna zasada komplementarności i dopasowania sekwencji pozwala z próbki wody zidentyfikować DNA konkretnego gatunku bez konieczności łowienia zwierząt.'
    state: { widok: sekwencje, przyklad: edna, porownaj: true }
    focus: wynik
parts:
  - id: wzorzec
    name: Sekwencja wzorcowa
    text: 'Prawidłowa sekwencja odniesienia albo DNA pobrane z badanej próbki.'
  - id: porownywane
    name: Porównywana sekwencja
    text: 'Badany fragment DNA sprawdzany pozycja po pozycji względem wzorca.'
  - id: roznice
    name: Liczba różnic (mutacji)
    text: 'Zestawienie pozycji, na których sekwencja badana odbiega od wzorca.'
  - id: wynik
    name: Werdykt analizy
    text: 'Podsumowanie wykrytej mutacji lub zgodności z bazą gatunków.'
controls:
  - id: przyklad
    label: Badany przypadek
    type: choice
    value: pacjent
    options:
      - { value: pacjent, label: 'Gen pacjenta vs wzorzec' }
      - { value: wirus, label: 'Warianty wirusa w czasie' }
      - { value: edna, label: 'DNA z wody rzecznej' }
  - id: porownaj
    label: Porównaj sekwencje
    type: toggle
    value: false
```

```derivation
title: 'Cięcie enzymem restrykcyjnym EcoRI oraz liczba fragmentów plazmidu'
intro: 'Prześledź schodkowe cięcie sekwencji palindromowej oraz różnicę w liczbie fragmentów powstających z liniowego i kolistego DNA.'
parts:
  - label: 'a) Powstawanie lepkich końców pod wpływem EcoRI'
    task: '5''\text{-GAATTC-}3'' \quad / \quad 3''\text{-CTTAAG-}5'''
    idea: 'Enzym EcoRI przecina każdą nić dokładnie między G i A (zapisujemy to jako $5''\text{-G}|\text{AATTC-}3''$).'
    steps:
      - eq: '\text{Przed cięciem: } \begin{array}{l} 5''\text{-G }|\text{ A A T T C-}3'' \\ 3''\text{-C T T A A }|\text{ G-}5'' \end{array}'
        op: 'Rozdziel fragmenty w miejscu cięcia'
        why: 'Pękają dwa wiązania fosfodiestrowe oraz krótkie wiązania wodorowe między środkowymi parami A–T.'
      - eq: '\text{Po cięciu: } \begin{array}{l} 5''\text{-G} \\ 3''\text{-CTTAA} \end{array} \quad \text{oraz} \quad \begin{array}{l} \text{AATTC-}3'' \\ \text{G-}5'' \end{array}'
        note: 'Jednoniciowe odcinki $5''\text{-AATT}$ są względem siebie komplementarne – to lepkie końce.'
    final: '\text{Dwa fragmenty z komplementarnymi lepkimi końcami } 5''\text{-AATT}'
  - label: 'b) Liczba fragmentów po cięciu DNA liniowego i kolistego (plazmidu)'
    task: 'k = 3 \text{ miejsca cięcia dla danej restryktazy}'
    idea: 'Przecięcie sznurka (DNA liniowy) w $k$ miejscach daje $k + 1$ kawałków, natomiast przecięcie zamkniętej pętli (plazmid) w $k$ miejscach daje dokładnie $k$ kawałków.'
    steps:
      - eq: '\text{DNA liniowy (np. chromosom jądrowy): } N = k + 1 = 3 + 1 = 4 \text{ fragmenty}'
        op: 'Porównaj z kolistym plazmidem'
        why: 'Pierwsze cięcie w kolistym plazmidzie dopiero otwiera pętlę do jednego odcinka liniowego.'
      - eq: '\text{Plazmid kolisty: } N = k = 3 \text{ fragmenty}'
        note: 'To częsta pułapka w zadaniach z analizy restrykcyjnej!'
    final: '\text{Liniowy: } 4 \text{ fragmenty}, \quad \text{kolisty plazmid: } 3 \text{ fragmenty}'
result: 'Pamiętaj o geometrii cząsteczki: $k$ cięć w DNA liniowym daje $k+1$ fragmentów, a $k$ cięć w kolistym plazmidzie daje dokładnie $k$ fragmentów.'
```

```reveal
title: 'Zadanie maturalne: wspólna restryktaza i rola cDNA przy produkcji ludzkiego białka w bakteriach'
prompt: 'Aby uzyskać bakterie wytwarzające ludzką insulinę, naukowcy: (1) wykorzystują odwrotną transkryptazę zamiast wycinać gen prosto z ludzkiego chromosomu, oraz (2) przecinają wstawiany gen i plazmid bakteryjny **tym samym enzymem restrykcyjnym**. Wyjaśnij sens obu tych kroków.'
hint: 'W punkcie (1) przypomnij sobie o intronach w genach ludzkich; w punkcie (2) pomyśl o lepkich końcach.'
answer: '1. **Odwrotna transkryptaza** pozwala zsyntetyzować **cDNA** na matrycy dojrzałego ludzkiego mRNA, czyli wersję genu całkowicie pozbawioną intronów (bakterie nie mają spliceosomów i nie potrafiłyby wyciąć intronów z ludzkiego DNA jądrowego). 2. Przecięcie genu i plazmidu **tym samym enzymem restrykcyjnym** tworzy wzajemnie **komplementarne lepkie końce**, które samorzutnie łączą się wiązaniami wodorowymi, umożliwiając ligazie DNA trwałe wklejenie genu do plazmidu.'
```

## Sprawdź się

```quiz
title: Biotechnologia tradycyjna i narzędzia inżynierii genetycznej
questions:
  - question: 'Który proces należy do biotechnologii tradycyjnej, a nie molekularnej?'
    options:
      - text: 'Wykorzystanie naturalnych bakterii tlenowych w oczyszczalni ścieków i drożdży w piekarnictwie.'
        correct: true
      - text: 'Wstawienie ludzkiego genu hormonu wzrostu do plazmidu bakterii *E. coli*.'
        feedback: 'Tworzenie rekombinowanego DNA i przenoszenie genów między gatunkami to biotechnologia molekularna.'
      - text: 'Wykrywanie mutacji w genie pacjenta za pomocą znakowanej fluorescencyjnie sondy DNA.'
        feedback: 'Hybrydyzacja sond DNA to technika inżynierii genetycznej (biotechnologii molekularnej).'
    explanation: 'Biotechnologia tradycyjna opiera się na naturalnych, niemodyfikowanych genetycznie mikroorganizmach i ich naturalnych procesach metabolicznych.'
  - question: 'Jaką funkcję pełni ligaza DNA podczas tworzenia rekombinowanego plazmidu?'
    options:
      - text: 'Tworzy wiązania fosfodiestrowe, trwale scalając obcy gen z przeciętym plazmidem.'
        correct: true
      - text: 'Rozpoznaje sekwencje palindromowe i przecina podwójną helisę DNA.'
        feedback: 'Za cięcie DNA w miejscach palindromowych odpowiadają enzymy restrykcyjne (restryktazy), nie ligaza.'
      - text: 'Przepisuje cząsteczkę mRNA na jednoniciowy cDNA.'
        feedback: 'Syntezę DNA na matrycy RNA prowadzi odwrotna transkryptaza.'
    explanation: 'Ligaza DNA pełni funkcję molekularnego kleju – zamyka przerwy w szkielecie cukrowo-fosforanowym między wstawianym genem a wektorem.'
  - question: 'Kolisty plazmid bakteryjny o długości 5000 par zasad posiada dokładnie 2 miejsca rozpoznawane przez enzym restrykcyjny *BamHI*. Ile fragmentów DNA powstanie po całkowitym strawieniu tego plazmidu enzymem *BamHI*?'
    options:
      - text: '2 fragmenty'
        correct: true
      - text: '3 fragmenty'
        feedback: 'Trzy fragmenty powstałyby z DNA liniowego. Pierwsze cięcie w kolistym plazmidzie jedynie otwiera pierścień w jedną linię, a drugie dzieli ją na dwa odcinki.'
      - text: '1 fragment'
        feedback: 'Jeden fragment liniowy powstałby wtedy, gdyby plazmid miał tylko 1 miejsce cięcia.'
    explanation: 'Liczba fragmentów powstałych z kolistej cząsteczki DNA jest zawsze równa liczbie miejsc cięcia ($k = 2 \implies 2$ fragmenty).'
  - question: 'Na jakim zjawisku molekularnym opiera się wykrywanie konkretnego genu za pomocą sondy molekularnej (hybrydyzacja DNA)?'
    options:
      - text: 'Na tworzeniu wiązań wodorowych między jednoniciową sondą a komplementarnym odcinkiem zdenaturowanego badanego DNA.'
        correct: true
      - text: 'Na cięciu podwójnej helisy w losowych miejscach przez polimerazę RNA.'
        feedback: 'Hybrydyzacja nie tnie DNA i nie wykorzystuje polimerazy RNA.'
      - text: 'Na łączeniu cząsteczek białka z rybosomem w cytoplazmie.'
        feedback: 'Hybrydyzacja DNA zachodzi między komplementarnymi nićmi kwasów nukleinowych.'
    explanation: 'Jednoniciowa, wyznakowana sonda łączy się wybiórczo z komplementarnym odcinkiem badanego kwasu nukleinowego zgodnie z regułą parowania zasad A–T i G–C.'
```

## Podsumowanie

- **Biotechnologia tradycyjna vs molekularna:** tradycyjna wykorzystuje naturalne mikroorganizmy i ich metabolizm (fermentacja, antybiotyki, oczyszczanie ścieków, biogaz, bioremediacja), a molekularna bezpośrednio modyfikuje DNA.
- **Narzędzia inżynierii genetycznej:** **enzymy restrykcyjne** tną DNA w miejscach palindromowych (często z lepkimi końcami), **ligaza DNA** scala fragmenty, **polimerazy** i **odwrotna transkryptaza** kopiują DNA/cDNA, a **wektory** (np. plazmidy) przenoszą geny do komórek.
- **Analiza restrykcyjna:** wzór długości odcinków po cięciu restryktazą pozwala porównywać cząsteczki DNA i wykrywać mutacje w miejscach cięcia ($k$ cięć daje $k+1$ fragmentów dla DNA liniowego oraz $k$ dla plazmidu).
- **Hybrydyzacja DNA:** wyznakowane jednoniciowe **sondy molekularne** łączą się z komplementarnymi sekwencjami badanego DNA, umożliwiając wykrycie konkretnego genu lub patogenu.
