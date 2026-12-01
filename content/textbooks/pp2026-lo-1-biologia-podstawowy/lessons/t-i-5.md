---
title: "Kryzys klimatyczny a tempo wymierania gatunków"
requirements: ["XI.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego kluczowym zagrożeniem w obecnym kryzysie klimatycznym jest tempo zmian, a nie sam fakt zmiany klimatu,'
  - 'powiążesz czas trwania pokolenia oraz fragmentację siedlisk z ograniczonymi możliwościami adaptacji i migracji gatunków,'
  - 'opiszesz konkretne mechanizmy biologiczne prowadzące do wymierania gatunków (blaknięcie raf, zakwaszenie oceanów, niedopasowanie fenologiczne, kurczenie siedlisk),'
  - 'przedstawisz związek między antropogeniczną zmianą klimatu a obecnym masowym wymieraniem gatunków.'
keywords: [kryzys klimatyczny, efekt cieplarniany, tempo zmian klimatu, wymieranie gatunków, dobór naturalny, czas pokolenia, blaknięcie raf koralowych, zakwaszenie oceanów, niedopasowanie fenologiczne, fragmentacja siedlisk]
---

## „Przecież klimat zmieniał się już wcześniej!” – w czym tkwi pułapka?

W dyskusjach o klimacie bardzo często pojawia się pozornie logiczny argument: „Na Ziemi bywały już epoki lodowcowe i gorące okresy bez czap polarnych, a organizmy przecież ewoluują i potrafią się przystosować. Dlaczego więc dzisiejsze ocieplenie miałoby wywołać masowe wymieranie?”.

Oba spostrzeżenia w tym pytaniu są prawdziwe: klimat Ziemi zmieniał się w przeszłości wielokrotnie, a dobór naturalny rzeczywiście dostosowuje populacje do nowych warunków. W tym rozumowaniu brakuje jednak jednej, decydującej zmiennej – **TEMPA zmian**.

Wyobraź sobie zjazd ze stromej góry. Jeśli ścieżka opada łagodnie przez dziesięć kilometrów, spokojnie zejdziesz na dół bez zadrapania. Jeśli tę samą różnicę wysokości trzeba pokonać na dystansie dwudziestu metrów – to już nie jest zejście, tylko przepaść. Właśnie taka różnica dzieli większość naturalnych zmian klimatu z przeszłości od obecnego, **antropogenicznego kryzysu klimatycznego** (wywołanego głównie spalaniem paliw kopalnych, wylesianiem i intensywnym rolnictwem, które wzmacniają efekt cieplarniany).

## Wyścig, w którym ewolucja zostaje w tyle

Żeby populacja przystosowała się ewolucyjnie do wyższej temperatury, suszy albo nowego składu chemicznego wody, musi zadziałać **dobór naturalny**: w puli genowej muszą istnieć lub pojawić się przez losowe mutacje korzystne warianty genów, a następnie osobniki z tymi cechami muszą przeżyć i przekazać je potomstwu w kolejnych pokoleniach.

Zanim przeczytasz liczby, zobacz ten wyścig na wykresie.

```scene
model: biologia/tempo-zmian-klimatu
title: Wyścig klimatu z pokoleniami
caption: 'Model upraszcza: ocieplenie o 2 °C rośnie równo, a populacja może przesunąć swoją tolerancję na ciepło tylko raz na pokolenie i najwyżej o 0,04 °C (umownie: ok. 50 pokoleń na całe 2 °C). Czasy pokoleń są z lekcji (dla dębu przyjęto 40 lat). Migracji model nie liczy.'
height: 460
start: steps
params: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
controls:
  - id: gatunek
    label: Gatunek
    type: choice
    value: dab
    options:
      - { value: owad, label: owad (2 pokolenia w roku) }
      - { value: bylina, label: bylina górska (12 lat) }
      - { value: dab, label: dąb (ok. 40 lat) }
  - { id: tempo, label: Tempo ocieplenia, type: slider, min: 0.1, max: 2, step: 0.1, value: 0.1, unit: " °C / 100 lat" }
  - { id: postep, label: Upływ czasu, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Powolna zmiana klimatu
    text: 'Żółta linia to klimat: ocieplenie o **2 °C** rozłożone na **2000 lat**. Mniej więcej w takim tempie (ok. 0,1 °C na stulecie) ocieplało się po ostatniej epoce lodowcowej.'
    state: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
  - title: Dąb idzie krok w krok
    text: 'Zielone schody to przystosowanie populacji dębów. Dobór naturalny działa z pokolenia na pokolenie, więc schodek pojawia się raz na ok. 40 lat. W 2000 lat to **50 pokoleń** – wystarczy, żeby nadążyć za klimatem.'
    state: { gatunek: dab, tempo: 0.1, postep: 100, odtwarzaj: false }
  - title: Te same 2 °C w 100 lat
    text: 'Teraz to samo ocieplenie trwa **100 lat** – to tempo ok. 0,2 °C na dekadę, jak w ostatnich dekadach. Patrz, ile schodków zdąży zrobić dąb.'
    state: { gatunek: dab, tempo: 2, postep: 0, odtwarzaj: true }
  - title: Rozbieżność tempa
    text: 'Dąb przeszedł tylko **2–3 pokolenia**. Klimat ocieplił się o 2 °C, a populacja przystosowała się o mniej niż 0,1 °C. Różowy odcinek to **rozbieżność** – groźna jest właśnie ona, a nie sama temperatura.'
    state: { gatunek: dab, tempo: 2, postep: 100, odtwarzaj: false }
  - title: Owad nadąża
    text: 'Owad ma dwa pokolenia w roku. W tych samych 100 latach to **200 pokoleń** – jego schody zlewają się z linią klimatu. Krótkie pokolenie daje doborowi wiele okazji.'
    state: { gatunek: owad, tempo: 2, postep: 100, odtwarzaj: false }
  - title: Bylina górska
    text: 'Bylina, która kwitnie po raz pierwszy po 12 latach, ma w 100 lat nieco ponad **8 pokoleń** i też zostaje w tyle. Ucieczka wyżej jej nie uratuje: na szczycie kończy się góra.'
    state: { gatunek: bylina, tempo: 2, postep: 100, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Przesuwaj suwak tempa. Przy jakim tempie dąb przestaje nadążać, a przy jakim bylina? Sprawdź też, czy owad zostaje w tyle przy jakimkolwiek ustawieniu.'
    state: { gatunek: dab, tempo: 1, postep: 100, odtwarzaj: false }
parts:
  - id: klimat
    name: Klimat
    text: 'Ocieplenie o 2 °C. Suwak tempa zmienia tylko to, w ilu latach się dokona: od 2000 lat (0,1 °C na stulecie) do 100 lat (2 °C na stulecie).'
  - id: populacja
    name: Przystosowanie populacji
    text: 'Do jakiej temperatury populacja jest już przystosowana. Zmienia się skokami, raz na pokolenie – bo dobór naturalny działa przez rozmnażanie osobników, które przeżyły.'
  - id: rozbieznosc
    name: Rozbieżność
    text: 'Różnica między klimatem a przystosowaniem populacji. Im większa, tym więcej osobników żyje w warunkach, do których nie są przystosowane.'
  - id: pokolenia
    name: Licznik pokoleń
    text: 'Ile pokoleń każdego z trzech gatunków zmieściło się w czasie zmiany. Ewolucja liczy czas w pokoleniach, nie w latach.'
```

Kluczowe jest to, że ewolucja liczy czas nie w latach, lecz w **pokoleniach**:

- **Bakterie** potrafią dzielić się co 20–30 minut – w ciągu zaledwie roku przechodzą kilkanaście tysięcy pokoleń. Dlatego w poprzedniej lekcji widać było, że lekooporność powstaje wręcz na naszych oczach.
- **Owady** mają zazwyczaj od jednego do kilku pokoleń w roku.
- **Duże ssaki, ptaki drapieżne i drzewa** dojrzewają powoli: niedźwiedź polarny osiąga dojrzałość po 4–6 latach i rodzi 1–2 młode co kilka lat, a dąb wydaje pierwsze żołędzie dopiero po 30–50 latach. W ciągu stulecia przez populację dębów przechodzą zaledwie 2–3 pokolenia!

Porównaj teraz skalę czasu zmian klimatu w naturze i współcześnie:

- Po zakończeniu ostatniej epoki lodowcowej średnia temperatura na Ziemi wzrosła o ok. $4\text{–}5\ ^\circ\text{C}$, ale trwało to **5000–10 000 lat** (czyli średnio niecałe $0{,}1\ ^\circ\text{C}$ na stulecie). Drzewa i duże zwierzęta miały setki pokoleń na ewolucję lub powolne przesuwanie zasięgu.
- Współczesne antropogeniczne ocieplenie podniosło średnią temperaturę planety już o ponad **$1{,}2\ ^\circ\text{C}$ w nieco ponad 100 lat**, a w ostatnich dekadach rośnie w tempie ok. **$0{,}2\ ^\circ\text{C}$ na dekadę** – kilkadziesiąt razy szybciej niż podczas naturalnego wychodzenia z epoki lodowcowej!

```callout
kind: zapamietaj
title: 'Najważniejsza zależność tej lekcji'
text: 'Organizmom nie zagraża sama wyższa temperatura jako taka – na Ziemi żyją przecież gatunki tropikalne. Zabójcza jest **rozbieżność tempa**: antropogeniczna zmiana klimatu zachodzi w dziesięcioleciach, podczas gdy ewolucyjne dostosowanie puli genowej organizmów o długim czasie pokolenia wymaga tysięcy lat.'
```

```timeline
title: 'Jak przyspieszała zmiana klimatu w epoce przemysłowej'
events:
  - year: 1850
    label: 'Początek pomiarów'
    text: 'Stężenie dwutlenku węgla w atmosferze wynosi ok. 280 ppm (cząsteczek na milion). Ten okres stanowi poziom odniesienia dla dzisiejszego ocieplenia.'
  - year: 1958
    label: 'Krzywa Keelinga'
    text: 'Na wulkanie Mauna Loa na Hawajach ruszają pierwsze ciągłe, precyzyjne pomiary CO₂ w atmosferze – wynik to ok. 315 ppm i rośnie z każdym rokiem.'
  - year: 1998
    label: 'Pierwsze globalne blaknięcie raf'
    text: 'Rekordowo ciepłe wody oceaniczne wywołują pierwsze masowe blaknięcie raf koralowych o zasięgu globalnym, niszcząc znaczne obszary raf na całym świecie.'
  - year: 2015
    label: 'Porozumienie paryskie'
    text: 'Państwa świata przyjmują cel ograniczenia wzrostu średniej temperatury wyraźnie poniżej 2 °C (i dążenia do 1,5 °C), aby ograniczyć nieodwracalne straty w ekosystemach.'
  - year: 2024
    label: 'Próg 1,5 °C w skali roku'
    text: 'Stężenie CO₂ przekracza 420 ppm, a średnia globalna temperatura powietrza w pojedynczym roku kalendarzowym po raz pierwszy sięga ok. 1,5 °C powyżej poziomu z XIX wieku.'
```

## Dlaczego gatunki po prostu się nie przeprowadzą?

Skoro organizm nie nadąża z ewolucją, ma jeszcze jedną strategię przetrwania: **przemieścić swój zasięg** tam, gdzie nadal panuje odpowiedni klimat – na wyższe szerokości geograficzne (bliżej biegunów) albo wyżej w góry. Wiele gatunków rzeczywiście próbuje to robić. Okazuje się jednak, że ta ucieczka napotyka trzy poważne bariery:

1. **Fragmentacja siedlisk przez człowieka.** Kiedyś lasy, stepy czy mokradła tworzyły rozległe, ciągłe korytarze. Dziś krajobraz przecinają autostrady, miasta, zapory wodne i wielkoobszarowe pola uprawne. Dla ptaka przelot nad autostradą nie stanowi problemu, ale dla płaza, bezkręgowca albo rośliny rozsiewającej nasiona na kilka metrów taka bariera jest nie do przebycia.
2. **„Ruchome schody donikąd” (pułapka szczytów i biegunów).** Gatunki wysokogórskie (np. świstak, kozica czy rośliny piętra alpejskiego) mogą przesuwać się coraz wyżej w góry tylko do pewnego momentu – na szczycie kończy się przestrzeń. Podobnie gatunki polarne, takie jak niedźwiedź polarny czy foka obrączkowana, są ściśle uzależnione od lodu morskiego. Gdy lód zanika, nie ma już chłodniejszego miejsca, dokąd można uciec.
3. **Różne tempo wędrówki powiązanych gatunków.** Ekosystem nie przeprowadza się jako jedna paczka. Owady zapylające mogą przenieść się o kilkadziesiąt kilometrów w kilka lat, ale drzewa leśne przesuwają swój zasięg w tempie kilkuset metrów na pokolenie. Roślina i jej zapylacz – albo drapieżnik i jego ofiara – tracą ze sobą kontakt.

## Cztery konkretne mechanizmy biologiczne kryzysu

Zmiana klimatu nie działa na organizmy wyłącznie przez „zbyt gorące lato”. Uruchamia konkretne, dobrze zbadane mechanizmy fizjologiczne i ekologiczne, które uderzają w całe ekosystemy:

| mechanizm | co zmienia się w środowisku | co dzieje się w organizmie lub ekosystemie | przykład skutków dla bioróżnorodności |
|---|---|---|---|
| **blaknięcie raf koralowych** | częste i długotrwałe morskie fale upałów (wzrost temperatury wody o $1\text{–}2\ ^\circ\text{C}$ ponad letnią normę) | pod wpływem stresu termicznego koralowce wyrzucają symbiotyczne glony (zooksantelle), które dostarczają im do 90% energii z fotosyntezy; pozbawiony glonów koralowiec bieleje i głoduje | masowe obumieranie raf (np. Wielkiej Rafy Koralowej), które zajmują mniej niż 1% dna oceanów, ale są domem dla ok. 25% gatunków morskich |
| **zakwaszenie oceanów** | oceany pochłaniają ok. 25–30% nadmiarowego $\text{CO}_2$ z atmosfery; w wodzie powstaje kwas węglowy, spada pH i ubywa jonów węglanowych ($\text{CO}_3^{2-}$) | zwierzęta budujące szkielety i muszle z węglanu wapnia ($\text{CaCO}_3$) mają coraz trudniej z ich tworzeniem, a u delikatnych form skorupki zaczynają się wręcz rozpuszczać | zagrożenie dla koralowców, małży, krabów oraz drobnych ślimaków morskich (skrzydłonogów) stanowiących podstawę pokarmu ryb i wielorybów w chłodnych morzach |
| **niedopasowanie fenologiczne** | wcześniejsze wiosny przesuwają terminy kwitnienia roślin i wylęgu owadów | różne organizmy korzystają z innych „zegarów” (rośliny i owady reagują głównie na temperaturę, a wiele ptaków wędrownych na stałą długość dnia); pory ich aktywności rozjeżdżają się | muchołówki żałobne przylatują z Afryki w stałym terminie, ale szczyt pojawu gąsienic na dębach już minął – rodzice mają za mało pokarmu, by wykarmić pisklęta |
| **kurczenie siedlisk i zjawiska ekstremalne** | topnienie lodu morskiego i lodowców, wieloletnie susze, megapożary, przesuwanie stref klimatycznych | ubywa powierzchni siedlisk kluczowych do rozrodu lub żerowania; gatunki o wąskiej tolerancji giną, a na nowe obszary wkraczają ciepłolubne pasożyty i patogeny | krótszy sezon polowań niedźwiedzi polarnych na lodzie, zamieranie lasów świerkowych osłabionych suszą i masowo atakowanych przez korniki |

```callout
kind: definicja
title: 'Szóste masowe wymieranie'
text: 'W historii życia na Ziemi doszło dotąd do **pięciu wielkich masowych wymierań** (najsłynniejsze – kredowe sprzed ok. 66 mln lat – zakończyło erę nielotnych dinozaurów po uderzeniu planetoidy). W „zwykłych” czasach gatunki również wymierają w powolnym **tempie tła** (szacowanym na ok. 0,1–1 gatunek na milion gatunków rocznie). Współczesne tempo wymierania jest według szacunków biologów **kilkadziesiąt do nawet tysiąca razy wyższe** od naturalnego tempa tła. Dlatego naukowcy mówią o trwającym **szóstym masowym wymieraniu**, napędzanym wspólnie przez niszczenie siedlisk oraz szybki, antropogeniczny kryzys klimatyczny.'
```

```callout
kind: uwaga
title: 'Nie każdy gatunek przegrywa tak samo'
text: 'Szybkie ocieplenie nie wywołuje identycznych skutków dla wszystkich organizmów. Gatunki o krótkim czasie pokolenia, dużej zdolności rozprzestrzeniania się i szerokiej tolerancji (np. część komarów przenoszących choroby, kleszcze czy niektóre chwasty inwazyjne) potrafią wręcz zwiększać swój zasięg. To jednak nie równoważy strat – znikają gatunki wyspecjalizowane, a ekosystemy stają się uboższe i mniej stabilne.'
```

## Prześledź mechanizmy i sprawdź intuicję

```order
title: 'Efekt domina: niedopasowanie fenologiczne'
task: 'Ułóż w prawidłowej kolejności przyczynowo-skutkowej etapy prowadzące do spadku liczebności ptaków wędrownych.'
items:
  - 'Średnie temperatury wiosenne rosną coraz szybciej z powodu antropogenicznej zmiany klimatu.'
  - 'Dęby wypuszczają młode liście o dwa tygodnie wcześniej niż kilkadziesiąt lat temu.'
  - 'Gąsienice żerujące na młodych liściach wylęgają się wcześniej i szybciej zamieniają się w poczwarki.'
  - 'Ptaki wędrowne, kierujące się długością dnia na zimowiskach w Afryce, przylatują w niemal niezmienionym terminie.'
  - 'Kiedy wykluwają się pisklęta, szczyt obfitości gąsienic już minął, więc coraz mniej młodych ptaków przeżywa.'
```

```match
title: 'Połącz zjawisko z jego mechanizmem biologicznym'
pairs:
  - { left: 'blaknięcie raf koralowych', right: 'utrata symbiotycznych glonów (zooksantelli) wskutek stresu termicznego' }
  - { left: 'zakwaszenie oceanów', right: 'rozpuszczanie nadmiaru CO₂ w wodzie morskiej obniżające dostępność jonów węglanowych' }
  - { left: 'niedopasowanie fenologiczne', right: 'rozjechanie się terminów rozwoju roślin, owadów i przylotu ptaków' }
  - { left: 'fragmentacja siedlisk', right: 'przecięcie korytarzy migracyjnych drogami, miastami i polami uprawnymi' }
```

```reveal
title: 'Zadanie analityczne: Który gatunek ma większe szanse przetrwać szybkie ocieplenie?'
prompt: 'Porównaj dwa gatunki żyjące w Europie Środkowej w warunkach ocieplenia o 2 °C w ciągu 60 lat. **Gatunek A** to owad o dwóch pokoleniach w roku, żywiący się kilkunastoma gatunkami roślin łąkowych i sprawnie latający na duże odległości. **Gatunek B** to bylina rosnąca wyłącznie powyżej 1800 m n.p.m., kwitnąca po raz pierwszy po 12 latach życia i zapylana tylko przez jeden gatunek trzmiela górskiego. Wyjaśnij na podstawie co najmniej trzech argumentów biologicznych, dlaczego gatunek B jest znacznie bardziej zagrożony wymarciem.'
hint: 'Zwróć uwagę na: czas pokolenia (tempo ewolucji), możliwość ucieczki w inne miejsce (granice przestrzenne) oraz stopień specjalizacji pokarmowej lub zapylania.'
answer: 'Gatunek B jest skrajnie zagrożony z trzech powiązanych powodów: (1) **Długi czas pokolenia** – w ciągu 60 lat zdąży przejść zaledwie ok. 5 pokoleń (gatunek A przejdzie ok. 120 pokoleń), więc dobór naturalny ma minimalne szanse utrwalić nowe adaptacje w puli genowej. (2) **Brak przestrzeni do migracji** – jako roślina wysokogórska nie ma dokąd uciekać wyżej (efekt „ruchomych schodów donikąd”), a dodatkowo rozsiewa nasiona znacznie wolniej, niż latają owady. (3) **Wąska specjalizacja** – zależność od jednego gatunku zapylacza oznacza, że nawet jeśli sama roślina przetrwa cieplejsze lata, rozjechanie się terminu jej kwitnienia z aktywnością trzmiela (niedopasowanie fenologiczne) odetnie ją od rozmnażania.'
```

```flashcards
title: 'Kluczowe pojęcia lekcji'
cards:
  - { front: 'Dlaczego czas pokolenia ma znaczenie w kryzysie klimatycznym?', back: 'Dobór naturalny działa z pokolenia na pokolenie. Organizmy rozmnażające się co kilkanaście lub kilkadziesiąt lat (np. drzewa, duże ssaki) nie nadążają ewolucyjnie za zmianą klimatu zachodzącą w ciągu dziesięcioleci.' }
  - { front: 'Na czym polega blaknięcie raf koralowych?', back: 'W zbyt ciepłej wodzie koralowce wyrzucają ze swoich tkanek symbiotyczne glony (zooksantelle), przez co tracą barwę oraz główne źródło substancji odżywczych i przy przedłużającym się upale obumierają.' }
  - { front: 'Czym jest niedopasowanie fenologiczne?', back: 'Zaburzeniem zgrania w czasie sezonowych zdarzeń w przyrodzie (np. kwitnienia roślin, wylęgu owadów i rozrodu ptaków), ponieważ różne gatunki reagują na różne sygnały (temperaturę vs długość dnia).' }
  - { front: 'Skąd bierze się zakwaszenie oceanów?', back: 'Z rozpuszczania się w wodzie morskiej części antropogenicznego dwutlenku węgla (CO₂), co obniża pH wody i utrudnia organizmom morskim budowę wapiennych muszli oraz szkieletów.' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: klimat a wymieranie gatunków'
questions:
  - question: 'Dlaczego współczesna zmiana klimatu jest znacznie groźniejsza dla bioróżnorodności niż naturalne ocieplenie po ostatniej epoce lodowcowej?'
    options:
      - text: 'Zachodzi kilkadziesiąt razy szybciej – w skali dziesięcioleci zamiast tysięcy lat – przez co wiele gatunków nie zdąża wyewoluować ani przemieścić swojego zasięgu.'
        correct: true
      - text: 'W historii Ziemi nigdy wcześniej średnia temperatura nie była wyższa niż dziś.'
        feedback: 'W przeszłości (np. w mezozoiku) bywało na Ziemi znacznie cieplej niż dziś. Problemem nie jest sama wartość temperatury w oderwaniu od historii, lecz gwałtowne tempo obecnej zmiany.'
      - text: 'Współczesne organizmy utraciły zdolność do powstawania mutacji w DNA.'
        feedback: 'Mutacje nadal zachodzą losowo jak dawniej – brakuje jedynie wystarczającej liczby pokoleń, by dobór naturalny zdążył je przefiltrować.'
  - question: 'Dlaczego podczas morskich fal upałów koralowce bieleją, a następnie często obumierają?'
    options:
      - text: 'Stres cieplny powoduje wyrzucenie symbiotycznych glonów z tkanek koralowca, przez co zwierzę traci barwę i główne źródło pokarmu.'
        correct: true
      - text: 'Ciepła woda natychmiast rozpuszcza wapienny szkielet koralowca w ciągu kilku godzin.'
        feedback: 'Zubożenie w jony węglanowe (zakwaszenie oceanów) rzeczywiście osłabia budowę szkieletów, ale samo nagłe blaknięcie wynika z zerwania symbiozy z glonami (zooksantellami) pod wpływem wysokiej temperatury.'
      - text: 'Wysoka temperatura sprawia, że koralowce migrują w głąb oceanu, gdzie brakuje światła.'
        feedback: 'Dorosłe polipy rafotwórcze prowadzą osiadły tryb życia – nie potrafią po prostu odpłynąć w głębsze warstwy wody.'
  - question: 'Która para cech czyni dany gatunek NAJBARDZIEJ podatnym na wymarcie w wyniku szybkiego ocieplenia klimatu?'
    options:
      - text: 'Długi czas pokolenia, wąski zasięg wysokogórski i wyspecjalizowana dieta.'
        correct: true
      - text: 'Krótki czas pokolenia, wysoka płodność i zdolność do odżywiania się różnorodnym pokarmem.'
        feedback: 'Taki zestaw cech ułatwia zarówno szybsze działanie doboru naturalnego, jak i przetrwanie zmian w dostępności pokarmu.'
      - text: 'Szeroki zasięg występowania na wielu kontynentach i brak naturalnych wrogów.'
        feedback: 'Szeroki zasięg i duża pula genowa zwykle zwiększają szanse przetrwania populacji.'
  - question: 'Jaką rolę w relacji między zmianą klimatu a wymieraniem odgrywa fragmentacja siedlisk (autostrady, miasta, wielkie pola uprawne)?'
    options:
      - text: 'Utrudnia lub całkowicie blokuje gatunkom migrację w stronę chłodniejszych obszarów, odcinając populacje w małych, izolowanych wyspach siedliskowych.'
        correct: true
      - text: 'Zawsze przyspiesza ewolucję, dzięki czemu wszystkie gatunki błyskawicznie tworzą nowe adaptacje.'
        feedback: 'Małe, odizolowane populacje mają uboższą pulę genową i częściej wymierają wskutek chorób, chowu wsobnego lub zdarzeń losowych, zamiast szybko się przystosować.'
      - text: 'Całkowicie zatrzymuje zjawisko zakwaszenia oceanów.'
        feedback: 'Fragmentacja siedlisk lądowych nie zatrzymuje emisji CO₂ ani jego rozpuszczania się w oceanach.'
  - question: 'Dlaczego nadmiar CO₂ w atmosferze zagraża ślimakom morskim, małżom i koralowcom nawet wtedy, gdy pominie się sam wzrost temperatury wody?'
    options:
      - text: 'Część CO₂ rozpuszcza się w oceanach, obniżając pH wody i zmniejszając dostępność jonów węglanowych potrzebnych do budowy muszli i szkieletów.'
        correct: true
      - text: 'CO₂ wypiera cały tlen z wody morskiej, przez co oceany natychmiast stają się beztlenowe.'
        feedback: 'Rozpuszczanie CO₂ nie usuwa automatycznie całego tlenu z oceanów; jego bezpośredni skutek chemiczny to zakwaszenie wody i spadek stężenia jonów węglanowych.'
      - text: 'Dwutlenek węgla blokuje światło słoneczne na powierzchni oceanu.'
        feedback: 'CO₂ jest bezbarwnym gazem przepuszczającym światło widzialne.'
```

## Podsumowanie

- Kluczową przyczyną zagrożenia bioróżnorodności w obecnym kryzysie klimatycznym jest **bezprecedensowe tempo zmian** (dziesięciolecia zamiast tysięcy lat), wywołane działalnością człowieka.
- **Dobór naturalny** działa w skali pokoleń – gatunki długo żyjące i wolno rozmnażające się (drzewa, duże ssaki) nie nadążają ewolucyjnie za tak szybkim ociepleniem.
- Ucieczkę gatunków w stronę biegunów lub wyżej w góry ograniczają **fragmentacja siedlisk** oraz fizyczne granice przestrzeni (szczyty górskie, zanikający lód polarny).
- Kryzys klimatyczny niszczy ekosystemy przez konkretne mechanizmy: **blaknięcie raf koralowych**, **zakwaszenie oceanów**, **niedopasowanie fenologiczne** i **kurczenie się siedlisk**.
- Połączenie szybkiej zmiany klimatu z niszczeniem siedlisk podnosi tempo wymierania wielokrotnie ponad naturalne tempo tła, prowadząc do **szóstego masowego wymierania**.
