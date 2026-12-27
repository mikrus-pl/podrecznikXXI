---
title: "Różnorodność biologiczna, jej zagrożenia, ochrona i zrównoważony rozwój"
requirements: ["XVIII.1", "XVIII.2", "XVIII.3", "XVIII.4", "XVIII.5", "XVIII.6", "XVIII.7"]
minutes: 50
status: recenzja
goals:
  - scharakteryzujesz trzy poziomy różnorodności biologicznej (genetyczną, gatunkową, ekosystemową) oraz czynniki geograficzne kształtujące rozmieszczenie biomów i endemitów,
  - przeanalizujesz wpływ działalności człowieka i gatunków inwazyjnych na tempo zanikania różnorodności biologicznej,
  - odróżnisz restytucję od reintrodukcji, ochronę in situ od ex situ oraz uzasadnisz rolę sieci Natura 2000 i konwencji międzynarodowych (CITES, CBD, Agenda 21),
  - wyjaśnisz istotę zrównoważonego rozwoju i podasz praktyczne przykłady jej realizacji.
keywords: [różnorodność biologiczna, różnorodność genetyczna, różnorodność gatunkowa, różnorodność ekosystemowa, endemit, biomy, antropopresja, gatunki inwazyjne, restytucja, reintrodukcja, ochrona in situ, ochrona ex situ, Natura 2000, CITES, Konwencja o Różnorodności Biologicznej, Agenda 21, zrównoważony rozwój]
---

## Dlaczego zniknięcie jednego niepozornego gatunku lub podmokłej łąki ma znaczenie dla ludzi?

W połowie XIX wieku w Irlandii uprawiano niemal wyłącznie jedną, jednolitą genetycznie odmianę ziemniaka. Gdy pojawił się patogen wywołujący zarazę ziemniaka, zniszczył prawie całe plony i doprowadził do klęski głodu. Podobnie osuszanie rozległych torfowisk pozbawia krajobraz naturalnej gąbki magazynującej wodę deszczową i miliony ton węgla.

**Różnorodność biologiczna (bioróżnorodność)** to bogactwo życia rozpatrywane na trzech poziomach – genetycznym, gatunkowym i ekosystemowym – a nie jedynie katalog rzadkich zwierząt w atlasach. Stanowi fundament bezpieczeństwa żywnościowego, czystej wody i stabilnego klimatu. Ta lekcja spina wiedzę z genetyki, ewolucji i ekologii przed końcową powtórką i próbnym arkuszem maturalnym.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie podstaw ochrony przyrody i metapopulacji'
prompt: 'Ta lekcja rozwija zagadnienia ochrony przyrody poznane wcześniej i łączy je z teorią metapopulacji oraz przepływem genów.'
tabs:
  - label: Trzy poziomy bioróżnorodności
    text: 'Różnorodność biologiczna obejmuje zmienność genów wewnątrz gatunków, bogactwo samych gatunków oraz mozaikę ekosystemów.'
    link: /lekcja/pp2025-sp-8-biologia/poziomy-roznorodnosci-biologicznej
    linkLabel: Poziomy różnorodności biologicznej
  - label: Metapopulacje i korytarze ekologiczne
    text: 'Fragmentacja siedlisk odcina lokalne populacje od siebie, co zwiększa ryzyko dryfu genetycznego i uniemożliwia rekolonizację pustych płatów.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/ekologia-populacji-metapopulacje-i-zaleznosci-miedzygatunkowe
    linkLabel: Ekologia populacji, metapopulacje i zależności międzygatunkowe
  - label: Formy ochrony przyrody w Polsce
    text: 'Polskie prawo chroni przyrodę m.in. w parkach narodowych, rezerwatach, parkach krajobrazowych, na obszarach Natura 2000 i poprzez ochronę gatunkową.'
    link: /lekcja/pp2025-sp-8-biologia/formy-ochrony-przyrody-w-polsce
    linkLabel: Formy ochrony przyrody w Polsce
  - label: Gatunki obce i inwazyjne
    text: 'Gatunki inwazyjne przeniesione poza swój naturalny zasięg często nie mają na nowym terenie naturalnych wrogów i wypierają gatunki rodzime.'
    link: /lekcja/pp2025-sp-8-biologia/gatunki-inwazyjne-i-plastik
    linkLabel: Gatunki inwazyjne i plastik
```

## Trzy poziomy różnorodności biologicznej

Różnorodność biologiczną rozpatrujemy na trzech wzajemnie powiązanych poziomach organizacji życia:

- **Różnorodność genetyczna (wewnątrzgatunkowa):** zróżnicowanie alleli i kombinacji genów w obrębie jednego gatunku. Im bogatsza pula genowa, tym większa szansa, że część populacji przetrwa nową chorobę lub zmianę klimatu.
- **Różnorodność gatunkowa:** liczba gatunków zamieszkujących określony obszar oraz względna równomierność ich liczebności. Bogatsza sieć powiązań między gatunkami zwiększa stabilność biocenozy.
- **Różnorodność ekosystemowa:** bogactwo różnych typów siedlisk i ekosystemów (lasów, łąk, torfowisk, jezior, rzek, wydm) na danym terytorium. Każdy ekosystem zapewnia warunki życia innej grupie gatunków.

Przełącz wszystkie trzy poziomy w interaktywnej symulacji i sprawdź, dlaczego spadek różnorodności na poziomie genetycznym grozi całkowitym załamaniem populacji podczas epidemii.

```scene
model: biologia/poziomy-roznorodnosci
title: Trzy poziomy różnorodności biologicznej w praktyce
caption: 'Zbadaj pole ziemniaków pod kątem odporności na zarazę (poziom genetyczny), porównaj trawnik z łąką kwietną (poziom gatunkowy) oraz mozaikę krajobrazu (poziom ekosystemowy).'
height: 450
start: steps
params: { poziom: genetyczna, pole: rozne, zaraza: false }
controls:
  - id: poziom
    label: Poziom różnorodności
    type: choice
    value: genetyczna
    options:
      - { value: genetyczna, label: genetyczna }
      - { value: gatunkowa, label: gatunkowa }
      - { value: ekosystemowa, label: ekosystemowa }
  - id: pole
    label: Uprawa ziemniaków
    type: choice
    value: rozne
    options:
      - { value: rozne, label: cztery odmiany (różne allele) }
      - { value: jednakowe, label: jedna odmiana (monokultura) }
  - { id: zaraza, label: Atak zarazy ziemniaka, type: toggle, value: false }
steps:
  - title: Poziom genetyczny – cztery odmiany przetrwają chorobę
    text: 'Gdy pole tworzą rośliny o różnych allelach, po ataku zarazy giną wyłącznie odmiany wrażliwe. Połowa roślin przetrwa dzięki allelom odporności.'
    focus: licznik
    state: { poziom: genetyczna, pole: rozne, zaraza: true }
  - title: Brak różnorodności genetycznej – całkowita strata plonu
    text: 'Na jednolitym polu tej samej wrażliwej odmiany patogen niszczy $100\%$ roślin. Utrata zmienności genetycznej drastycznie zwiększa podatność populacji na wymarcie.'
    focus: zaraza
    state: { poziom: genetyczna, pole: jednakowe, zaraza: true }
  - title: Poziom gatunkowy – trawnik kontra łąka kwietna
    text: 'Na identycznej powierzchni łąka kwietna utrzymuje wielokrotnie więcej gatunków roślin i owadów zapylających niż często koszony, niemal jednogatunkowy trawnik.'
    focus: laka-kwietna
    state: { poziom: gatunkowa }
  - title: Poziom ekosystemowy – mozaika siedlisk w krajobrazie
    text: 'Sąsiedztwo lasu, łąki, rzeki, jeziora i torfowiska tworzy mozaikę mikroklimatów, w której znajdują schronienie organizmy o zupełnie odmiennych niszach.'
    focus: torfowisko
    state: { poziom: ekosystemowa }
parts:
  - id: rosliny
    name: Rośliny jednego gatunku
    text: 'Obrazują zróżnicowanie genetyczne (różne allele barwy i odporności) wewnątrz gatunku.'
  - id: zaraza
    name: Patogen (zaraza ziemniaka)
    text: 'Czynnik selekcyjny testujący odporność puli genowej.'
  - id: licznik
    name: Liczba ocalałych roślin
    text: 'Pokazuje różnicę w przeżywalności populacji zróżnicowanej i jednorodnej.'
  - id: trawnik
    name: Koszony trawnik
    text: 'Przykład ubogiej gatunkowo powierzchni przekształconej przez człowieka.'
  - id: laka-kwietna
    name: Łąka kwietna
    text: 'Bogate gatunkowo zbiorowisko roślin kwitnących.'
  - id: zapylacze
    name: Owady zapylające
    text: 'Zależą bezpośrednio od różnorodności i ciągłości kwitnienia roślin.'
  - id: torfowisko
    name: Torfowisko i siedliska wodno-błotne
    text: 'Kluczowy element różnorodności ekosystemowej retencjonujący wodę i węgiel.'
```

## Czynniki geograficzne, biomy i endemity

Różnorodność gatunkowa nie jest równomiernie rozłożona na kuli ziemskiej. Kształtują ją dwa główne czynniki geograficzne:

1. **Klimat (temperatura i opady):** bogactwo gatunkowe wyraźnie **rośnie od biegunów w stronę równika**. Ciepły i wilgotny klimat przez cały rok zapewnia wysoką produkcję pierwotną oraz stabilne warunki do specjalizacji nisz ekologicznych.
2. **Ukształtowanie powierzchni i izolacja geograficzna:** pasma górskie tworzą piętrowość klimatyczno-roślinną (wiele stref na małej powierzchni), a długotrwała izolacja wysp i odciętych kontynentów sprzyja specjacji allopatrycznej.

Średnia roczna temperatura i suma opadów wyznaczają na kuli ziemskiej układ wielkich formacji przyrodniczych zwanych **biomami**. W chłodnych strefach rozciągają się uboga **tundra** i borealna **tajga**, a w strefie umiarkowanej **lasy liściaste** i **stepy**. Strefy gorące zajmują skrajnie suche **pustynie**, sezonowe **sawanny** oraz najbogatsze na Ziemi **wilgotne lasy równikowe**.

Regiony o wyjątkowo wysokim bogactwie gatunkowym i dużym zagrożeniu nazywamy **gorącymi punktami bioróżnorodności** (m.in. Amazonia, Madagaskar, wyspy Azji Południowo-Wschodniej, basen Morza Śródziemnego oraz rafy koralowe).

W odizolowanych miejscach występują **endemity** – gatunki unikatowe spotykane naturalnie wyłącznie na jednym ograniczonym obszarze, których nie należy mylić z gatunkami kosmopolitycznymi ani obcymi. Światowymi przykładami endemitów są lemury na Madagaskarze, koala i dziobak w Australii czy kiwi w Nowej Zelandii, a w Polsce **warzucha polska**, **mniszek pieniński** i **brzoza ojcowska**.

## Wpływ człowieka i gatunków inwazyjnych na bioróżnorodność

Współczesne tempo wymierania gatunków jest kilkadziesiąt do kilkuset razy wyższe od naturalnego tempa tła geologicznego. Główne źródła presji człowieka (**antropopresji**, czyli ogółu przekształceń środowiska wywołanych działalnością ludzi) to:

- **Intensyfikacja rolnictwa:** wielkopowierzchniowe monokultury, likwidacja miedz i zadrzewień, osuszanie mokradeł oraz pestycydy szkodzące zapylaczom. Spływ nawozów azotowo-fosforowych wywołuje **eutrofizację** – szkodliwe przeżyźnienie wód prowadzące do zakwitów glonów i deficytu tlenu (nie jest to więc „zdrowe dokarmianie” jeziora).
- **Urbanizacja i rozwój komunikacji:** trwałe niszczenie siedlisk przez zabudowę oraz ich **fragmentacja** siecią dróg i autostrad przerywających korytarze ekologiczne i zwiększających śmiertelność zwierząt.
- **Industrializacja i zmiany klimatu:** emisja gazów cieplarnianych ($\text{CO}_2$, $\text{CH}_4$), zanieczyszczenia pyłowe, zakwaszanie gleb i wód, metale ciężkie oraz masowe zaśmiecanie środowiska plastikiem.
- **Masowa turystyka i nadmierna eksploatacja:** zadeptywanie wrażliwych wydm i muraw górskich, płoszenie zwierząt w okresie lęgowym, przełowienie oceanów i kłusownictwo.
- **Introdukcja gatunków obcych i inwazyjnych:** **gatunek obcy** to organizm sprowadzony poza jego naturalny zasięg (nie każdy szkodzi przyrodzie), natomiast **gatunek inwazyjny** to taki gatunek obcy, który bez naturalnych wrogów masowo wypiera gatunki rodzime (np. nawłoć kanadyjska, barszcz Sosnowskiego, rak pręgowany, norka amerykańska).

Zobacz w symulacji, jak gatunki inwazyjne wypierają rodzimą przyrodę w porównaniu z gatunkiem obcym, który nie jest inwazyjny (kasztanowiec).

```scene
model: biologia/gatunki-inwazyjne
title: Ekspansja gatunków inwazyjnych w ekosystemie rodzimym
caption: 'Porównaj tempo wypierania gatunków rodzimych przez nawłoć kanadyjską, barszcz Sosnowskiego i raka pręgowanego z nieinwazyjnym kasztanowcem.'
height: 450
start: steps
params: { widok: inwazja, gatunek: nawloc, lata: 0, odtwarzaj: false }
controls:
  - id: gatunek
    label: Gatunek obcy
    type: choice
    value: nawloc
    options:
      - { value: nawloc, label: nawłoć kanadyjska (inwazyjna) }
      - { value: barszcz, label: barszcz Sosnowskiego (inwazyjny) }
      - { value: rak, label: rak pręgowany (inwazyjny) }
      - { value: kasztanowiec, label: kasztanowiec (obcy, nieinwazyjny) }
  - { id: lata, label: Lata od pojawienia się, type: slider, min: 0, max: 20, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Wejście gatunku obcego na brzeg ekosystemu
    text: 'Nawłoć kanadyjska trafia na łąkę z pobliskich ogrodów lub poboczy. W Europie brakuje wyspecjalizowanych roślinożerców ograniczających jej wzrost.'
    focus: wejscie
    state: { widok: inwazja, gatunek: nawloc, lata: 2, odtwarzaj: false }
  - title: Po 18 latach – monokultura gatunku inwazyjnego
    text: 'Nawłoć szybko rozrasta się kłączami i produkuje tysiące nasion. Zacienia i wypiera rodzime rośliny łąkowe, co obniża bogactwo lokalnych owadów.'
    focus: wykres
    state: { widok: inwazja, gatunek: nawloc, lata: 18, odtwarzaj: false }
  - title: Rak pręgowany – dodatkowa broń w postaci patogenu
    text: 'Północnoamerykański rak pręgowany sam jest odporny na grzybopodobnego patogena (dżumę raczą), lecz roznosi go w rzekach, zabijając rodzimego raka szlachetnego.'
    focus: obcy
    state: { widok: inwazja, gatunek: rak, lata: 14, odtwarzaj: false }
  - title: Kasztanowiec – nie każdy gatunek obcy jest inwazyjny
    text: 'Kasztanowiec pochodzi z Bałkanów, lecz w Polsce nie rozprzestrzenia się masowo poza parki i aleje. Nie zagraża rodzimym ekosystemom.'
    focus: rodzime
    state: { widok: inwazja, gatunek: kasztanowiec, lata: 18, odtwarzaj: false }
parts:
  - id: rodzime
    name: Gatunki rodzime
    text: 'Naturalne składniki lokalnego ekosystemu wypierane podczas inwazji.'
  - id: obcy
    name: Gatunek obcy
    text: 'Organizm sprowadzony poza swój naturalny obszar występowania.'
  - id: wejscie
    name: Miejsce wniknięcia
    text: 'Droga przedostania się gatunku do ekosystemu (ogrody, szlaki wodne, transport).'
  - id: wykres
    name: Wykres udziału powierzchniowego
    text: 'Pokazuje spadek udziału gatunków rodzimych w kolejnych latach ekspansji.'
```

## Ochrona przyrody: restytucja, reintrodukcja, Natura 2000 i konwencje międzynarodowe

Skuteczna ochrona przyrody rozróżnia dwa miejsca działania. **Ochrona in situ** chroni gatunki w ich naturalnym siedlisku (parki narodowe, rezerwaty, Natura 2000). **Ochrona ex situ** zabezpiecza natomiast osobniki lub nasiona poza siedliskiem (ogrody zoologiczne i botaniczne, banki genów) jako wsparcie, a nie pełny zamiennik ochrony ekosystemów.

Osobny podział dotyczy stopnia ingerencji człowieka. **Ochrona bierna** oznacza rezygnację z zabiegów gospodarczych i pozostawienie przyrody naturalnym procesom sukcesji (np. w rezerwatach ścisłych). **Ochrona czynna** wymaga natomiast celowych zabiegów – takich jak koszenie łąk storczykowych, budowa przepławek dla ryb czy usuwanie gatunków inwazyjnych – bo bez nich cenne siedlisko uległoby zniszczeniu lub zarośnięciu.

W ochronie gatunków skrajnie zagrożonych kluczowe są dwa pojęcia, których nie wolno mylić ze zwykłą **introdukcją** (wprowadzeniem obcego gatunku tam, gdzie nigdy nie żył):

- **Restytucja gatunku:** proces **odtworzenia i uratowania populacji gatunku zagrożonego wyginięciem lub wymarłego w stanie dzikim** (często z udziałem hodowli ex situ i ścisłej ochrony prawnej). Sztandarowym polskim sukcesem restytucji jest **żubr europejski** (odtworzony z zaledwie kilku osobników zachowanych w ogrodach zoologicznych), a także **bóbr europejski**, **sokół wędrowny** i motyl **niepylak apollo**.
- **Reintrodukcja gatunku:** **ponowne wprowadzenie osobników danego gatunku na obszar, na którym kiedyś naturalnie występował, ale wyginął** (np. wsiedlenie żubrów do Puszczy Białowieskiej albo rysi do lasów północno-zachodniej Polski).

### Formy ochrony w Polsce i sieć Natura 2000

Polska ustawa o ochronie przyrody łączy różne poziomy reżimu ochronnego. Najwyższą ochronę zapewniają **parki narodowe** (powierzchnia powyżej $1000\text{ ha}$) i **rezerwaty przyrody**, a łagodniejszą **parki krajobrazowe** i **obszary chronionego krajobrazu**. Uzupełniają je formy punktowe (**pomniki przyrody**, **użytki ekologiczne**, **stanowiska dokumentacyjne**, **zespoły przyrodniczo-krajobrazowe**) oraz **ochrona gatunkowa**.

Szczególną rolę pełni ogólnoeuropejska sieć **Natura 2000**, obejmująca **Obszary Specjalnej Ochrony Ptaków (OSO)** oraz **Specjalne Obszary Ochrony Siedlisk (SOO)**. W odróżnieniu od parków narodowych Natura 2000 nie wyklucza działalności gospodarczej człowieka, lecz wymaga, aby każda inwestycja lub gospodarka rolna i leśna nie pogarszała stanu chronionych siedlisk i gatunków.

### Dlaczego konieczna jest współpraca międzynarodowa?

Ptaki wędrowne pokonują tysiące kilometrów nad granicami państw, rzeki niosą zanieczyszczenia między krajami, a nielegalny handel rzadkimi zwierzętami działa w skali globalnej. Dlatego państwa podpisują wiążące umowy międzynarodowe:

- **Konwencja Waszyngtońska (CITES):** ściśle reguluje lub zakazuje międzynarodowego handlu zagrożonymi gatunkami roślin i zwierząt oraz wyrobami z nich (np. kością słoniową, skórami gadów, koralowcami, rzadkimi storczykami i papugami).
- **Konwencja o Różnorodności Biologicznej (CBD, Rio de Janeiro 1992):** zobowiązuje państwa do ochrony bioróżnorodności na wszystkich trzech poziomach, zrównoważonego użytkowania zasobów oraz sprawiedliwego podziału korzyści z zasobów genetycznych.
- **Agenda 21:** globalny plan działań na rzecz ochrony środowiska i zrównoważonego rozwoju gospodarczo-społecznego przyjęty na Szczycie Ziemi w Rio de Janeiro w 1992 roku.

```scene
model: biologia/ochrona-powrot
title: Czy odbudowa populacji i jej powrót to to samo?
experiment: Umieść połowę osobników w dawnym lesie. Co zmienia reintrodukcja, a co udało się już wcześniej dzięki hodowli?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: W dawnym lesie
    type: slider
    min: 0
    max: 12
    step: 1
    value: 0
steps:
  - title: Odbudowa bez powrotu
    text: Po zaniku dzikiej populacji w ośrodku zostały dwa osobniki. Dzięki hodowli jest ich teraz dwanaście. Odbudowa gatunku, czyli restytucja, już trwa, choć w lesie nie ma ani jednego.
    state:
      wartosc: 0
  - title: Pierwszy powrót
    text: Przenosimy dwa osobniki do odpowiednio przygotowanego siedliska, w którym ten gatunek dawniej występował. To reintrodukcja. Co stało się z łączną liczebnością?
    state:
      wartosc: 2
  - title: Policz w obu miejscach
    text: Zwiększyła się liczba zwierząt na wolności. W skali obu grup nic nie przybyło. Widzisz chwilę przeniesienia, zanim pojawi się potomstwo.
    state:
      wartosc: 6
```

## Zrównoważony rozwój – trzy filary odpowiedzialnego gospodarowania

**Zrównoważony rozwój** to model rozwoju społeczno-gospodarczego, który **zaspokaja potrzeby obecnego pokolenia bez odbierania szans przyszłym pokoleniom** – nie oznacza więc zatrzymania gospodarki, lecz mądre korzystanie z zasobów. Opiera się na równowadze trzech wzajemnie zależnych filarów: **ekologicznego** (ochrona zasobów i klimatu), **gospodarczego** (efektywne, oszczędne gospodarowanie) oraz **społecznego** (jakość życia i sprawiedliwość międzypokoleniowa).

W praktyce realizacja zrównoważonego rozwoju oznacza przechodzenie na odnawialne źródła energii oraz gospodarkę o obiegu zamkniętym (redukcję odpadów i recykling). Obejmuje również racjonalne zarządzanie wodą i małą retencję, rolnictwo ograniczające nawozy i pestycydy oraz ochronę lasów i mokradeł.

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Restytucja żubra europejskiego i ryzyko niskiej różnorodności genetycznej'
prompt: 'Po I wojnie światowej żubr europejski wyginął całkowicie w stanie dzikim. Współczesna populacja linii białowieskiej (licząca dziś kilka tysięcy osobników w Polsce i Europie) wywodzi się z zaledwie $7$ założycieli pochodzących z ogrodów zoologicznych. Nazwij działania, dzięki którym żubr wrócił do Puszczy Białowieskiej (rozróżnij dwa terminy), oraz wyjaśnij, dlaczego mimo wysokiej liczebności gatunek nadal wymaga intensywnego monitoringu genetycznego.'
hint: 'Zastanów się, które pojęcie opisuje odbudowę gatunku jako całości, a które ponowne wprowadzenie go do dawnej puszczy, oraz jaki efekt ewolucyjny wywołało przejście przez zaledwie 7 osobników.'
steps:
  - label: 'Rozróżnienie restytucji i reintrodukcji'
    eq: '\text{Odbudowa zagrożonego gatunku} = \text{restytucja}; \quad \text{wsiedlenie na dawny obszar} = \text{reintrodukcja}'
    op: 'Precyzyjne użycie obu terminów ochrony przyrody'
    why: 'Ocalenie i odtworzenie populacji żubra w hodowlach ex situ to **restytucja**, natomiast wypuszczenie odtworzonych stad z powrotem do Puszczy Białowieskiej to **reintrodukcja**.'
  - label: 'Skutek genetyczny efektu wąskiego gardła'
    eq: 'N_{\text{założycieli}} = 7 \implies \downarrow\text{różnorodność genetyczna} + \uparrow\text{chów wsobny}'
    op: 'Ocena stanu puli genowej współczesnych stad'
    why: 'Pochodzenie od zaledwie kilku osobników oznacza skrajnie ubogą pulę genową (efekt wąskiego gardła). Wysokie pokrewieństwo zwiększa ryzyko ujawniania wad recesywnych oraz podatność całych stad na nowe epidemie.'
final: '\text{Restytucja + reintrodukcja; zagrożenie: bardzo niska różnorodność genetyczna}'
result: 'Działania te to **restytucja** (odtworzenie gatunku z hodowli) połączona z **reintrodukcją** (ponownym wprowadzeniem do puszczy). Ze względu na przejście przez wąskie gardło ($7$ założycieli) żubry mają bardzo niską różnorodność genetyczną i są szczególnie wrażliwe na choroby zakaźne.'
```

## Sprawdź się

```quiz
title: Sprawdź się – różnorodność biologiczna, zagrożenia i ochrona przyrody
questions:
  - question: 'Które z poniższych opisów dotyczy endemitu?'
    options:
      - text: 'Gatunek występujący w warunkach naturalnych wyłącznie na jednym, ściśle ograniczonym obszarze geograficznym (np. mniszek pieniński w Pieninach lub lemur katta na Madagaskarze).'
        correct: true
      - text: 'Gatunek sprowadzony z innego kontynentu, który masowo wypiera rodzime rośliny łąkowe.'
        feedback: 'To definicja gatunku obcego inwazyjnego, nie endemitu.'
      - text: 'Gatunek o bardzo szerokim zasięgu geograficznym, występujący na wszystkich kontynentach oprócz Antarktydy.'
        feedback: 'Taki gatunek nazywamy gatunkiem kosmopolitycznym, a nie endemitem.'
    explanation: 'Endemizm powstaje najczęściej w wyniku długotrwałej izolacji geograficznej wysp, pasm górskich lub odciętych dolin.'
  - question: 'Która umowa międzynarodowa ma na celu bezpośrednio zwalczanie nielegalnego handlu zagrożonymi gatunkami zwierząt i roślin oraz wyrobami z nich (np. kością słoniową)?'
    options:
      - text: 'Konwencja Waszyngtońska (CITES).'
        correct: true
      - text: 'Sieć obszarów Natura 2000.'
        feedback: 'Natura 2000 to europejska sieć ochrony cennych siedlisk i gatunków ptaków, a nie globalna konwencja regulująca handel.'
      - text: 'Agenda 21.'
        feedback: 'Agenda 21 to szeroki program działań na rzecz zrównoważonego rozwoju, a nie szczegółowy traktat o handlu dzikimi gatunkami.'
    explanation: 'CITES reguluje, monitoruje i zakazuje międzynarodowego obrotu okazami i produktami pochodzącymi z zagrożonych gatunków.'
  - question: 'Czym różni się reintrodukcja od restytucji gatunku?'
    options:
      - text: 'Restytucja oznacza odtworzenie populacji gatunku zagrożonego wyginięciem, a reintrodukcja polega na ponownym wprowadzeniu gatunku na obszar, z którego wcześniej ustąpił.'
        correct: true
      - text: 'Restytucja dotyczy wyłącznie roślin, a reintrodukcja wyłącznie zwierząt.'
        feedback: 'Oba pojęcia stosuje się zarówno wobec roślin, jak i zwierząt.'
      - text: 'Reintrodukcja polega na wprowadzeniu na nowy kontynent gatunku, który nigdy wcześniej tam nie występował.'
        feedback: 'Wprowadzenie gatunku na obszar, gdzie nigdy go nie było, to introdukcja, a nie reintrodukcja.'
    explanation: 'Przedrostek re- w reintrodukcji oznacza powrót na dawne, naturalne siedlisko gatunku.'
  - question: 'W jaki sposób budowa ogrodzonej autostrady przecinającej zwarty kompleks leśny zagraża różnorodności biologicznej?'
    options:
      - text: 'Powoduje fragmentację siedlisk i przerywa korytarze ekologiczne, co izoluje subpopulacje i ogranicza przepływ genów.'
        correct: true
      - text: 'Zwiększa różnorodność genetyczną małych grup zwierząt przez natychmiastowe przyspieszenie migracji.'
        feedback: 'Ogrodzona autostrada bez przejść dla zwierząt blokuje migrację i zmniejsza różnorodność genetyczną.'
      - text: 'Eliminuje wszystkie czynniki abiotyczne w pobliskim lesie.'
        feedback: 'Czynniki abiotyczne (temperatura, światło, wiatr) nadal działają, a nawet ulegają zaburzeniu na skraju drogi.'
    explanation: 'Fragmentacja siedlisk rozbija duże populacje na małe, izolowane grupy narażone na dryf genetyczny i lokalne wymieranie.'
```

## Podsumowanie

- **Różnorodność biologiczna** obejmuje trzy poziomy: **genetyczną**, **gatunkową** i **ekosystemową**.
- Bogactwo gatunkowe rośnie ku równikowi wraz ze wzrostem temperatury i opadów; układ klimatu wyznacza **biomy**, a izolacja geograficzna sprzyja powstawaniu **endemitów**.
- Główne zagrożenia ze strony człowieka to intensyfikacja rolnictwa, urbanizacja i fragmentacja siedlisk, industrializacja, nadmierna eksploatacja, zmiany klimatu oraz **gatunki inwazyjne**.
- Ochrona przyrody łączy działania in situ i ex situ, **restytucję** i **reintrodukcję**, formy krajowe oraz europejską sieć **Natura 2000**, a także porozumienia międzynarodowe (**CITES**, **CBD**, **Agenda 21**).
- **Zrównoważony rozwój** równoważy potrzeby gospodarcze, społeczne i ekologiczne tak, aby zachować zasoby przyrody dla przyszłych pokoleń.
