---
title: 'Bakterie i archeowce: budowa ściany, metabolizm i procesy płciowe'
requirements: ["VI.1", "VI.2", "VI.3", "VI.4", "VI.5"]
minutes: 50
status: recenzja
goals:
  - 'porównasz budowę ściany komórkowej bakterii Gram-dodatnich i Gram-ujemnych oraz wyjaśnisz znaczenie barwienia metodą Grama,'
  - 'wskażesz kluczowe różnice między bakteriami a archeowcami oraz omówisz formy morfologiczne i znaczenie obu domen,'
  - 'scharakteryzujesz sposoby odżywiania, oddychania i rozmnażania bakterii,'
  - 'wyjaśnisz rolę koniugacji, transformacji i transdukcji w zmienności genetycznej bakterii oraz omówisz najważniejsze choroby bakteryjne człowieka.'
keywords: [prokarionty, bakterie Gram-dodatnie, bakterie Gram-ujemne, mureina, archeowce, chemosynteza, denitryfikacja, fermentacja, przetrwalnik, koniugacja, transformacja, transdukcja]
---

## Dlaczego w laboratorium najpierw barwi się bakterie na fioletowo i różowo?

Bakterie towarzyszą Ci na każdym kroku: fermentują jogurt i ogórki kiszone, wspierają odporność w Twoich jelitach, a czasem wywołują groźne infekcje. Gdy pacjent trafia do szpitala z zakażeniem, mikrobiolog już po kilkunastu minutach barwi próbkę i widzi fioletowe lub różowe komórki.

Ten prosty test ujawnia kluczową różnicę w budowie osłon bakteryjnych i decyduje o wyborze skutecznego antybiotyku. Poznanie budowy, metabolizmu i wymiany genów u bakterii oraz archeowców wyjaśni Ci narastanie lekooporności i przygotuje Cię do lekcji o obiegu materii w przyrodzie oraz biotechnologii.

```recap
title: Zanim zaczniesz – przypomnij sobie prokarionty, domeny i bakteriofagi
prompt: Rozwiń wybraną kartę, jeśli chcesz przypomnieć sobie wiadomości z wcześniejszych lekcji.
tabs:
  - label: Trzy domeny życia
    text: 'Współczesna systematyka dzieli organizmy komórkowe na trzy domeny: Bakterie, Archeowce oraz Eukarionty. Mimo braku jądra archeowce tworzą osobną linię ewolucyjną.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/kladogramy-grupy-filogenetyczne-i-rangi-taksonomiczne
    linkLabel: 'Wróć do lekcji o kladogramach i domenach'
  - label: Bakteriofagi i cykl lizogeniczny
    text: 'Bakteriofagi to wirusy atakujące bakterie. W cyklu lizogenicznym ich DNA wbudowuje się w genom bakterii, co może prowadzić do przenoszenia genów między komórkami.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/wirusy-budowa-cykle-infekcyjne-retrowirusy-i-profilaktyka
    linkLabel: 'Wróć do lekcji o wirusach'
  - label: Komórka prokariotyczna i lekooporność
    text: 'Bakterie nie mają jądra ani organelli błoniastych, a szybkie podziały i wymiana genów sprzyjają powstawaniu szczepów opornych na antybiotyki.'
    link: /lekcja/pp2026-lo-1-biologia-podstawowy/lekoopornosc-bakterii
    linkLabel: 'Wróć do lekcji o lekooporności bakterii'
```

## Budowa komórki bakterii: Gram-dodatnie kontra Gram-ujemne

Typowa komórka bakterii zawiera kolisty chromosom bakteryjny w **nukleoidzie**, drobne koliste cząsteczki DNA zwane **plazmidami** (często niosące geny oporności na antybiotyki), rybosomy 70S oraz błonę komórkową. Na powierzchni mogą występować otoczka śluzowa (chroniąca przed wysychaniem i fagocytozą), rzęski (ruch) oraz fimbrie i pile (przyczepianie i wymiana DNA).

Kształt i ochronę przed pęknięciem osmotycznym zapewnia bakteriom ściana komórkowa z **mureiny (peptydoglikanu)**. Mureina to złożona, sztywna sieć cukrowo-białkowa – nie jest ona roślinną celulozą ani grzybową chityną i nie występuje u archeowców.

Różnice w grubości mureiny pozwala wykryć **barwienie metodą Grama** – dwuetapowy test laboratoryjny wybarwiający bakterie na fioletowo lub różowo. Nie służy ono do określania kształtu bakterii, lecz do rozróżnienia dwóch typów budowy ich ściany komórkowej:

| cecha ściany komórkowej | bakterie Gram-dodatnie ($\text{G}^+$) | bakterie Gram-ujemne ($\text{G}^-$) |
|---|---|---|
| **warstwa mureiny** | **gruba, wielowarstwowa** (z kwasami tejchojowymi) | **cienka, jednowarstwowa** (w przestrzeni peryplazmatycznej) |
| **błona zewnętrzna** | brak | **obecna** – zawiera lipopolisacharydy (LPS, działające jako endotoksyny) |
| **wynik barwienia metodą Grama** | zatrzymują fiolet krystaliczny – barwią się na **fioletowo** | odbarwiają się alkoholem, wybarwiają safraniną na **różowo-czerwono** |
| **wrażliwość na penicylinę i lizozym** | zazwyczaj **wyższa** (odsłonięta mureina) | zazwyczaj **niższa** (błona zewnętrzna utrudnia dostęp leków) |

```scene
model: biologia/oslony-bakterii
title: Czy dodatkowa błona oznacza grubszą ścianę?
experiment: Porównaj liczbę błon i grubość siatki. Czy obie cechy zmieniają się w tę samą stronę?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Osłona
    value: 0
    options:
      - label: Błona
        value: 0
      - label: Gram +
        value: 1
      - label: Porównaj
        value: 2
steps:
  - title: Od środka
    text: Na dole jest wnętrze bakterii. Niebieski pas z dwoma rzędami kropek to jedna błona. Zacznij od niej i przesuwaj wzrok ku górze.
    state:
      wartosc: 0
  - title: Gruba sieć
    text: U typowej bakterii Gram-dodatniej na zewnątrz błony leży gruba warstwa mureiny. Złota siatka pokazuje ją w powiększeniu. Czy u bakterii z dwiema błonami siatka też będzie grubsza?
    state:
      wartosc: 1
  - title: Dwie błony
    text: Po lewej zachowaliśmy poprzedni układ. Po prawej u bakterii Gram-ujemnej cienka warstwa mureiny leży między dwiema błonami. Policz pasy od dołu do góry.
    state:
      wartosc: 2
```

## Formy morfologiczne bakterii

Kształt komórek bakteryjnych oraz sposób, w jaki łączą się po podziale, stanowią ważną cechę diagnostyczną. Zobacz cztery podstawowe grupy kształtów bakterii.

```scene
model: biologia/bakterie-podzial
title: Formy morfologiczne bakterii
caption: 'Przegląd głównych kształtów komórek bakteryjnych: kulistych ziarniaków (tworzących dwoinki, paciorkowce i gronkowce), wydłużonych pałeczek, wygiętych przecinkowców oraz spiralnych krętków.'
height: 460
start: steps
params: { widok: ksztalty }
steps:
  - title: Ziarniaki – formy kuliste
    text: 'Kuliste komórki mogą występować pojedynczo, w parach (**dwoinki**, np. dwoinka rzeżączki), w łańcuszkach (**paciorkowce**) lub w nieregularnych skupiskach przypominających kiście (**gronkowce**).'
    state: { widok: ksztalty }
    focus: ziarniaki
  - title: Pałeczki i laseczki – formy cylindryczne
    text: 'Wydłużone komórki to **pałeczki** (np. *Salmonella*, *Escherichia coli*) oraz **laseczki** (np. laseczka tężca), które potrafią wytwarzać odporne przetrwalniki.'
    state: { widok: ksztalty }
    focus: paleczki
  - title: Przecinkowce i krętki – formy wygięte i spiralne
    text: 'Lekko wygięte komórki to **przecinkowce** (np. przecinkowiec cholery), a długie, cienkie i silnie skręcone spiralnie to **krętki** (np. krętek blady wywołujący kiłę i *Borrelia* wywołująca boreliozę).'
    state: { widok: ksztalty }
    focus: kretki
parts:
  - id: ziarniaki
    name: Ziarniaki
    text: 'Bakterie o kształcie kulistym: pojedyncze, dwoinki, paciorkowce, gronkowce i pakietowce.'
  - id: paleczki
    name: Pałeczki
    text: 'Bakterie cylindryczne; część z nich posiada wici umożliwiające ruch w środowisku płynnym.'
  - id: przecinkowce
    name: Przecinkowce
    text: 'Krótkie, łukowato wygięte komórki bakteryjne, często ruchliwe dzięki pojedynczej wici.'
  - id: kretki
    name: Krętki
    text: 'Cienkie, elastyczne komórki o kształcie śruby, poruszające się ruchem korkociągowym.'
```

## Archeowce – odrębna domena prokariontów

Przez długi czas sądzono, że wszystkie komórki bez jądra należą do jednej grupy bakterii. Analizy sekwencji rRNA wykazały jednak, że **archeowce (*Archaea*)** tworzą osobną domenę prokariontów – nie są one „prymitywnymi bakteriami” ani eukariontami, choć pod względem ekspresji genów są bliżej spokrewnione z eukariontami niż z bakteriami.

| cecha porównawcza | bakterie (*Bacteria*) | archeowce (*Archaea*) |
|---|---|---|
| **ściana komórkowa** | zawiera **mureinę** (peptydoglikan) | **brak mureiny** – zbudowana z pseudomureiny lub warstw białkowych |
| **lipidy błony komórkowej** | nierozgałęzione kwasy tłuszczowe połączone z glicerolem wiązaniami **estrowymi** | rozgałęzione łańcuchy izoprenoidowe połączone wiązaniami **eterowymi** (wysoka odporność termiczna; czasem monowarstwa) |
| **DNA i ekspresja genów** | brak histonów; brak intronów; prosta polimeraza RNA | obecne białka podobne do **histonów**; u części występują introny; polimeraza RNA przypomina eukariotyczną |

Wiele archeowców to **ekstremofily** zasiedlające środowiska niedostępne dla innych organizmów: gorące źródła i kominy hydrotermalne (**termofile**), silnie zasolone jeziora (**halofile**) czy beztlenowe bagna oraz przewody pokarmowe przeżuwaczy (**metanogeny**, wytwarzające metan $\text{CH}_4$). Liczne archeowce żyją także w zwykłych glebach i wodach oceanicznych, uczestnicząc w obiegu azotu i węgla. Co ciekawe, dotychczas nie odkryto archeowców wywołujących choroby człowieka.

## Czynności życiowe bakterii: odżywianie, oddychanie i rozmnażanie

Bakterie wykazują największą różnorodność metaboliczną spośród wszystkich organizmów na Ziemi.

### Sposoby odżywiania
- **Fotoautotrofizm:** wykorzystanie energii światła do syntezy związków organicznych. **Sinice** przeprowadzają fotosyntezę tlenową (używają wody i uwalniają $\text{O}_2$, jak rośliny). Bakterie purpurowe i zielone przeprowadzają fotosyntezę beztlenową, wykorzystując zamiast wody np. siarkowodór ($\text{H}_2\text{S}$) i odkładając siarkę.
- **Chemoautotrofizm (chemosynteza):** źródłem energii jest utlenianie prostych związków nieorganicznych, np. amoniaku i azotanów(III) przez **bakterie nitryfikacyjne**, związków żelaza przez bakterie żelazowe czy siarkowodoru przez bakterie siarkowe.
- **Heterotrofizm:** pobieranie gotowych związków organicznych przez **saprobionty** (organizmy rozkładające martwą materię, a nie pasożyty żywych organizmów), **pasożyty** oraz **symbionty** (np. bakterie brodawkowe z rodzaju *Rhizobium* u roślin motylkowatych).

### Oddychanie
- **Oddychanie tlenowe:** zachodzi w cytoplazmie i na wpukleniach błony komórkowej; końcowym akceptorem elektronów jest tlen ($\text{O}_2$).
- **Oddychanie beztlenowe (np. denitryfikacja):** wykorzystuje łańcuch transportu elektronów, ale zamiast tlenu akceptorem są związki nieorganiczne, np. jony azotanowe(V) redukowane do azotu cząsteczkowego ($\text{NO}_3^- \to \text{N}_2$).
- **Fermentacja (np. mlekowa):** beztlenowy rozkład substratu bez udziału łańcucha transportu elektronów, dający znacznie mniej ATP (np. bakterie kwasu mlekowego z rodzaju *Lactobacillus*).

### Rozmnażanie i przetrwalniki

Bakterie rozmnażają się bezpłciowo przez **podział bezpośredni (amitozę)**: kolista cząsteczka DNA ulega replikacji, obie kopie rozsuwają się ku biegunom, a błona i ściana dzielą komórkę na dwie potomne. W niekorzystnych warunkach (susza, wysoka temperatura, brak pokarmu) część bakterii (głównie laseczki) tworzy grubościenny **przetrwalnik (endosporę)**. Przetrwalnik **nie służy do rozmnażania**, ponieważ z jednej komórki powstaje tylko jeden przetrwalnik – jego rolą jest przetrwanie trudnego okresu.

```scene
model: biologia/bakterie-podzial
title: Podział komórki bakteryjnej i wzrost wykładniczy kolonii
caption: 'U góry widzisz przebieg jednego podziału komórki (ok. 20 minut w optymalnych warunkach), a u dołu narastanie liczby komórek w kolonii. Przesuń suwak czasu od 0 do 120 minut.'
height: 480
start: steps
params: { widok: podzial, minuty: 0 }
steps:
  - title: Replikacja kolistego DNA i wzrost komórki
    text: 'Komórka wydłuża się i replikuje swój pojedynczy kolisty chromosom. Ponieważ nie ma jądra, podział zachodzi szybko, bez formowania wrzeciona mitotycznego.'
    state: { widok: podzial, minuty: 8 }
    focus: dna
  - title: Przewężenie i podział na dwie komórki
    text: 'Po rozsunieciu kopii DNA ściana i błona wpuklają się w środku komórki, rozdzielając ją na dwie genetycznie identyczne komórki potomne.'
    state: { widok: podzial, minuty: 16 }
    focus: przewezenie
  - title: Potęga wzrostu wykładniczego
    text: 'Po 120 minutach (6 kolejnych podziałach) z jednej komórki powstają $2^6 = 64$ bakterie. Szybkie tempo podziałów sprzyja ekspresowemu namnażaniu się mutacji.'
    state: { widok: podzial, minuty: 120 }
    focus: licznik
parts:
  - id: komorka
    name: Komórka bakteryjna
    text: 'Powiększa objętość przed podziałem i rozdziela się przez przewężenie.'
  - id: dna
    name: Kolisty chromosom DNA
    text: 'Podwaja się przed każdym podziałem, aby każda komórka potomna otrzymała pełną kopię.'
  - id: przewezenie
    name: Strefa podziału
    text: 'Miejsce wpuklenia błony i odkładania nowej ściany komórkowej.'
  - id: licznik
    name: Liczebność kolonii
    text: 'Liczba bakterii podwaja się co jedno pokolenie według wzoru $N = N_0 \cdot 2^k$.'
controls:
  - { id: minuty, label: Czas hodowli, type: slider, min: 0, max: 120, step: 2, value: 0, unit: ' min' }
```

```derivation
title: 'Obliczanie liczby bakterii po określonym czasie hodowli'
intro: 'W optymalnych warunkach jedna komórka *Escherichia coli* dzieli się co $20\text{ minut}$. Ile komórek powstanie po $3\text{ godzinach}$?'
task: 'N_0 = 1, \quad T = 20\text{ min}, \quad t = 3\text{ h}'
idea: 'Najpierw przeliczamy całkowity czas na minuty, wyznaczamy liczbę podziałów $k = \frac{t}{T}$, a następnie stosujemy wzór $N = N_0 \cdot 2^k$.'
steps:
  - label: 'Przeliczenie czasu na minuty i liczba podziałów'
    eq: 't = 3 \cdot 60\text{ min} = 180\text{ min}, \qquad k = \frac{180}{20} = 9 \text{ podziałów}'
    op: 'Podstawienie do wzoru na wzrost wykładniczy'
    why: 'W każdym pokoleniu liczba komórek zwiększa się dwukrotnie, więc po $k$ podziałach mnożymy stan wyjściowy przez $2^k$.'
  - label: 'Obliczenie końcowej liczby bakterii'
    eq: 'N = 1 \cdot 2^9 = 512 \text{ komórek}'
    note: 'Gdyby w hodowli na starcie było $N_0 = 10$ bakterii, po 3 godzinach byłoby ich $10 \cdot 512 = 5120$.'
final: 'N = 512 \text{ komórek}'
result: 'Szybkie podziały wykładnicze sprawiają, że w korzystnych warunkach bakterie potrafią skolonizować środowisko w ciągu zaledwie kilku godzin.'
```

## Procesy płciowe bakterii – źródło zmienności genetycznej

Bakterie rozmnażają się bezpłciowo, więc w wyniku samego podziału powstają klony. Mimo to populacje bakterii są bardzo zmienne genetycznie. Oprócz losowych mutacji zapewniają im to **procesy płciowe** (horyzontalny transfer genów), które **nie zwiększają liczby osobników**, lecz pozwalają wymieniać odcinki DNA między komórkami.

```steps
title: Trzy mechanizmy procesów płciowych u bakterii
steps:
  - icon: 🔗
    title: 1. Koniugacja
    text: 'Dwie żywe bakterie łączą się rurkowatym **pilusem płciowym**, a dawca przekazuje biorcy kopię **plazmidu** lub fragment chromosomu. Koniugacja bakterii nie polega na łączeniu gamet ani na parowaniu chromosomów z mejozy.'
  - icon: 🧲
    title: 2. Transformacja
    text: 'Żywa bakteria pobiera bezpośrednio z otoczenia wolne fragmenty DNA uwolnione z martwych, rozpadłych komórek i wbudowuje je w swój genom. Transformacja nie wymaga kontaktu dwóch żywych bakterii ani udziału wirusa.'
  - icon: 🦠
    title: 3. Transdukcja
    text: 'Fragment DNA jednej bakterii zostaje przypadkowo zapakowany do kapsydu **bakteriofaga**, a potem wstrzyknięty do kolejnej bakterii podczas następnej infekcji. Przenoszenie genów zachodzi tu za pośrednictwem wirusa, a nie bezpośrednio między bakteriami.'
done: Mechanizmy wymiany DNA są jasne
```

```callout
kind: uwaga
title: Proces płciowy to NIE rozmnażanie płciowe!
text: 'Podczas koniugacji, transformacji i transdukcji nie powstają gamety ani nowe osobniki – liczba bakterii pozostaje taka sama. Zmienia się natomiast ich zestaw genów, co umożliwia szybkie nabywanie nowych cech, na przykład oporności na kolejne antybiotyki.'
```

## Znaczenie bakterii w przyrodzie i choroby bakteryjne człowieka

Bez bakterii życie na Ziemi szybko by ustało. Bakterie saprobiontyczne pełnią rolę **destruentów**, rozkładając martwą materię organiczną do prostych związków mineralnych dostępnych dla roślin. Bakterie glebowe i symbiotyczne (np. *Rhizobium*, sinice) wiążą azot atmosferyczny ($\text{N}_2$) w przyswajalne jony amonowe, a bakterie nitryfikacyjne przekształcają je w azotany.

Dla człowieka bakterie są nieocenione w mikrobiocie jelitowej (wspierają odporność i syntetyzują witaminę K oraz witaminy z grupy B), w przemyśle spożywczym (jogurty, kiszonki), oczyszczaniu ścieków oraz biotechnologii (produkcja ludzkiej insuliny).

Część gatunków to jednak groźne patogeny. W leczeniu zakażeń bakteryjnych stosuje się antybiotyki, ale fundamentem zdrowia pozostaje profilaktyka:

| choroba bakteryjna | czynnik chorobotwórczy i droga zakażenia | profilaktyka i ważna cecha |
|---|---|---|
| **gruźlica** | prątek gruźlicy; droga kropelkowa (kaszel chorego) | obowiązkowe szczepienie BCG, wietrzenie pomieszczeń, szybka diagnostyka |
| **tężec** | laseczka tężca (beztlenowiec tworzący przetrwalniki w glebie); zabrudzone rany | szczepienie ochronne i dawki przypominające, dokładne oczyszczanie ran |
| **borelioza** | krętek *Borrelia*; ukłucie zakażonego kleszcza | odzież osłaniająca ciało, repelenty, kontrola skóry i szybkie usunięcie kleszcza |
| **salmonelloza** | pałeczki *Salmonella*; droga pokarmowa (surowe jaja, drób, skażona żywność) | obróbka termiczna potraw, mycie rąk i desek kuchennych, chłodzenie żywności |
| **kiła** i **rzeżączka** | krętek blady (kiła) i dwoinka rzeżączki (rzeżączka); droga płciowa | bezpieczne kontakty seksualne (prezerwatywy), badania diagnostyczne i leczenie partnerów |

## Sprawdź się

```quiz
title: Bakterie i archeowce
questions:
  - question: 'Czym różni się ściana komórkowa bakterii Gram-ujemnych od ściany bakterii Gram-dodatnich?'
    options:
      - text: 'Bakterie Gram-ujemne mają cienką warstwę mureiny oraz dodatkową błonę zewnętrzną zawierającą lipopolisacharydy.'
        correct: true
      - text: 'Bakterie Gram-ujemne mają wielowarstwową, bardzo grubą ścianę z mureiny bez błony zewnętrznej.'
        feedback: 'Gruba warstwa mureiny bez błony zewnętrznej jest charakterystyczna dla bakterii Gram-dodatnich.'
      - text: 'Bakterie Gram-ujemne zamiast mureiny budują ścianę z celulozy i chityny.'
        feedback: 'Celuloza występuje w ścianach roślin, a chityna u grzybów; bakterie Gram-ujemne mają cienką warstwę mureiny.'
    explanation: 'Dodatkowa błona zewnętrzna z LPS u bakterii Gram-ujemnych utrudnia wnikanie niektórych antybiotyków i odpowiada za brak zatrzymywania fioletu krystalicznego.'
  - question: 'Który zestaw cech prawidłowo odróżnia archeowce od bakterii?'
    options:
      - text: 'Brak mureiny w ścianie komórkowej oraz wiązania eterowe w lipidach błony komórkowej.'
        correct: true
      - text: 'Obecność jądra komórkowego otoczonego podwójną błoną oraz mitochondriów.'
        feedback: 'Archeowce są prokariontami – podobnie jak bakterie nie mają jądra komórkowego ani mitochondriów.'
      - text: 'Wywoływanie gruźlicy, tężca i boreliozy u człowieka.'
        feedback: 'Te choroby wywołują bakterie; nie są znane archeowce chorobotwórcze dla człowieka.'
    explanation: 'Lipidy eterowe i brak mureiny, a także obecność białek histonopodobnych to kluczowe cechy odróżniające domenę Archaea od domeny Bacteria.'
  - question: 'W badaniu laboratoryjnym szczep bakterii wrażliwy na antybiotyk zmieszano z zabitymi wysoką temperaturą komórkami szczepu opornego (bez udziału wirusów). Część żywych bakterii uzyskała oporność. Jaki proces płciowy zaszedł?'
    options:
      - text: 'transformacja'
        correct: true
      - text: 'koniugacja'
        feedback: 'Koniugacja wymaga bezpośredniego kontaktu dwóch żywych komórek za pomocą pilusa płciowego.'
      - text: 'transdukcja'
        feedback: 'Transdukcja zachodzi za pośrednictwem bakteriofagów, których w tym doświadczeniu nie było.'
    explanation: 'Pobranie wolnego DNA uwolnionego z martwych komórek bezpośrednio ze środowiska to transformacja.'
  - question: 'Dlaczego powstawanie przetrwalników (endospor) u laseczek nie jest formą rozmnażania?'
    options:
      - text: 'Ponieważ z jednej komórki bakteryjnej powstaje tylko jeden przetrwalnik, więc liczba osobników nie wzrasta.'
        correct: true
      - text: 'Ponieważ przetrwalnik nie zawiera materiału genetycznego DNA.'
        feedback: 'Przetrwalnik zawiera kompletną kopię DNA bakterii, dzięki czemu w dobrych warunkach wyrasta z niego żywa komórka.'
      - text: 'Ponieważ przetrwalniki powstają wyłącznie na drodze mejozy.'
        feedback: 'Bakterie w ogóle nie przeprowadzają mejozy.'
    explanation: 'Rozmnażanie prowadzi do zwiększenia liczby osobników, natomiast utworzenie jednej endospory z jednej komórki pozwala jedynie przetrwać niekorzystne warunki.'
```

## Podsumowanie

- **Bakterie Gram-dodatnie** mają grubą warstwę mureiny bez błony zewnętrznej (barwią się na fioletowo), a **Gram-ujemne** – cienką warstwę mureiny i dodatkową błonę zewnętrzną z LPS (barwią się na różowo).
- **Archeowce** to odrębna domena prokariontów pozbawiona mureiny, o lipidach błonowych z wiązaniami eterowymi i mechanizmach genetycznych zbliżonych do eukariontów; wiele z nich to ekstremofily (termofile, halofile, metanogeny).
- Bakterie wykazują różnorodny metabolizm (foto- i chemoautotrofizm, heterotrofizm; oddychanie tlenowe, beztlenowe jak denitryfikacja oraz fermentacja) i rozmnażają się szybko przez podział bezpośredni (amitozę).
- **Koniugacja**, **transformacja** i **transdukcja** to procesy płciowe zwiększające zmienność genetyczną bakterii (bez zwiększania liczby osobników).
- Bakterie są kluczowymi destruentami i symbiontami (obieg azotu i węgla, mikrobiota), lecz wywołują też groźne choroby (gruźlica, tężec, borelioza, salmonelloza, kiła, rzeżączka).
