---
title: "Mikroorganizmy w służbie kuchni i przemysłu: fermentacja w żywności, kiszonkach i piekarnictwie"
requirements: ["VIII.1", "VIII.2", "III.3.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz biologiczny sens fermentacji jako sposobu pozyskiwania energii w warunkach bez dostępu tlenu,
  - opiszesz rolę drożdży w piekarnictwie (powstawanie dwutlenku węgla, sieć glutenu i odparowywanie etanolu),
  - wytłumaczysz, dlaczego kiszonki nie gniją i w jaki sposób bakterie mlekowe zamieniają płynne mleko w gęsty jogurt,
  - podasz przykłady wykorzystania fermentacji w przemyśle spożywczym, chemicznym i energetycznym.
keywords: [biotechnologia tradycyjna, fermentacja alkoholowa, fermentacja mlekowa, drożdże, bakterie mlekowe, gluten, kazeina, kiszonki]
---

## Zagadka z kuchennego blatu

Połóż świeżego ogórka na kuchennym blacie i zostaw go tam na dwa tygodnie. Zmięknie, pokryje się śliskim nalotem, zapadnie się i zacznie gnić. Teraz weź takiego samego ogórka, włóż go ciasno do słoika z lekko osoloną wodą, dodaj czosnek i koper, a potem zamknij. Taki ogórek przetrwa całą zimę, pozostanie chrupiący i nabierze przyjemnego, kwaskowatego smaku.

Podobna zagadka kryje się w misce z ciastem na chleb. Mąka i woda tworzą ciężką, zwartą, lepką kulę. Wystarczy jednak dodać szczyptę niepozornych drożdży i odstawić miskę w ciepłe miejsce, by po godzinie ciasto podwoiło objętość, a po upieczeniu zamieniło się w lekki bochenek pełen drobnych dziurek.

Ludzie korzystali z tych procesów na tysiące lat przed wynalezieniem mikroskopu – najstarsze archeologiczne ślady fermentowanych napojów i piwa mają około $9$ tysięcy lat, a chleba na zakwasie ponad $5$ tysięcy lat. Nikt wtedy nie wiedział o istnieniu bakterii i drożdży, ale nasi przodkowie opanowali metodą prób i błędów pierwszą w historii **biotechnologię tradycyjną**.

## Co tu się tak naprawdę dzieje? Głębokie „dlaczego?” fermentacji

Zacznijmy od punktu widzenia samej komórki mikroorganizmu. Drożdże nie spulchniają ciasta dlatego, że chcą upiec dla człowieka smaczną bułkę, a bakterie mlekowe nie kiszą kapusty z myślą o naszej odporności. One po prostu **walczą o energię do życia**.

Każda żywa komórka potrzebuje paliwa w postaci cząsteczek **ATP** (uniwersalnej „waluty energetycznej” komórki). Najlepszym surowcem do jego produkcji jest glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$).

- **Gdy tlenu jest pod dostatkiem**, komórka przeprowadza oddychanie tlenowe: rozkłada glukozę całkowicie aż do dwutlenku węgla ($\text{CO}_2$) i wody ($\text{H}_2\text{O}$), uzyskując z jednej cząsteczki glukozy około **$30\text{–}32$ cząsteczek ATP**.
- **Gdy tlenu brakuje** – na przykład w głębi zbitej kuli ciasta albo na dnie słoika zalanego solanką – komórka nie może dokończyć tlenowego spalania. Zatrzymuje się na pierwszym, beztlenowym etapie rozkładu glukozy (**glikolizie**), w którym cząsteczka glukozy pęka na dwie cząsteczki **pirogronianu**, a zysk netto wynosi zaledwie **$2$ cząsteczki ATP**.

Dlaczego więc mikroorganizm w ogóle produkuje alkohol albo kwas mlekowy? Tu kryje się prawdziwy biochemiczny haczyk! Podczas glikolizy komórka zużywa wolne cząsteczki przenośnika elektronów ($\text{NAD}^+$), zamieniając je w formę obciążoną ($\text{NADH}$). Bez tlenu ten „wózek” nie ma gdzie rozładować elektronów – w ciągu kilku sekund zabrakłoby wolnego $\text{NAD}^+$ i produkcja ATP stanęłaby na dobre. **Fermentacja to sprytny sposób na błyskawiczne rozładowanie przenośnika**, polegający na przerzuceniu nadmiaru elektronów z $\text{NADH}$ z powrotem na pirogronian lub pochodną powstałą z glukozy. W efekcie z komórki wydostają się „odpady” – najczęściej **etanol i dwutlenek węgla** albo **kwas mlekowy**.

To, co dla mikroorganizmu jest zbędnym produktem ubocznym, w ludzkiej kuchni i fabrykach okazuje się bezcennym narzędziem.

```callout
kind: definicja
title: Biotechnologia tradycyjna i fermentacja
text: '**Biotechnologia tradycyjna** to praktyczne wykorzystywanie organizmów niemodyfikowanych metodami inżynierii genetycznej (głównie naturalnych lub tradycyjnie wyselekcjonowanych mikroorganizmów i ich enzymów) do wytwarzania żywności, napojów i substancji użytkowych. Jej fundamentem jest **fermentacja** – beztlenowy rozkład związków organicznych (najczęściej cukrów), w którym wewnętrznym odbiorcą elektronów jest związek organiczny, a komórka uzyskuje niewielką porcję energii ($2\text{ ATP}$ z jednej cząsteczki glukozy w glikolizie), uwalniając cenne produkty uboczne, takie jak $\text{CO}_2$, etanol czy kwas mlekowy.'
```

Ponieważ fermentacja daje ok. $15\text{–}16$ razy mniej energii z jednej cząsteczki glukozy niż oddychanie tlenowe, mikroorganizmy muszą w warunkach beztlenowych zużywać cukier bardzo łapczywie, aby przeżyć i się dzielić. Z punktu widzenia piekarza czy producenta kiszonek to wspaniała wiadomość: oznacza bowiem szybkie i obfite powstawanie pożądanych produktów!

## Drożdże w piekarni: skąd dziury w chlebie i dokąd znika alkohol?

```scene
model: biologia/eksperyment-drozdze
title: Skąd gaz w cieście?
caption: 'Model 3D – obróć go palcem albo myszą. Obie kolby stoją w ciepłej wodzie (30 °C); tempo fermentacji jest umowne. Przesuwaj czas.'
height: 440
start: steps
params: { czas: 0, temperatura: 30, cukierB: false, etykiety: true }
steps:
  - title: Dwie kolby, jedno pytanie
    text: 'W obu kolbach są drożdże i ciepła woda, ale **cukier** tylko w kolbie A. Na szyjki założono baloniki. Kolba B to próba kontrolna.'
    state: { czas: 0, temperatura: 30 }
  - title: Gaz z fermentacji
    text: 'Bez tlenu drożdże rozkładają glukozę na **etanol i CO₂**. W kolbie A pęcherzyki gazu uchodzą z roztworu i nadmuchują balonik – w cieście ten sam CO₂ rozpycha sieć glutenu.'
    focus: balony
    state: { czas: 20, temperatura: 30 }
  - title: Bez cukru – prawie nic
    text: 'W kolbie B drożdże nie mają czego fermentować i balonik zostaje wiotki. W cieście bez dosypanego cukru paliwo daje skrobia mąki – rozcinają ją amylazy.'
    focus: proba-kontrolna
    state: { czas: 20, temperatura: 30 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak czasu i porównuj pęcherzyki w obu kolbach. Po co w doświadczeniu kolba B, skoro „wiadomo”, że bez cukru nic się nie stanie?'
    state: { czas: 0, temperatura: 30 }
parts:
  - id: proba-badawcza
    name: Kolba A – z cukrem
    text: 'Drożdże, woda i cukier. Tu zachodzi fermentacja alkoholowa.'
  - id: proba-kontrolna
    name: Kolba B – bez cukru
    text: 'Te same drożdże i woda, ale bez cukru – próba kontrolna, z którą porównujemy kolbę A.'
  - id: pecherzyki
    name: Pęcherzyki CO₂
    text: 'Dwutlenek węgla z fermentacji. Im szybciej pracują drożdże, tym więcej pęcherzyków.'
  - id: balony
    name: Baloniki
    text: 'Zbierają gaz – im więcej CO₂, tym bardziej się nadmuchują.'
controls:
  - { id: czas, label: Czas, type: slider, min: 0, max: 30, step: 1, value: 0, unit: min }
```

Głównym bohaterem piekarni są **drożdże piekarskie** (*Saccharomyces cerevisiae*) – jednokomórkowe grzyby. Kiedy trafią do ciepłego, wilgotnego ciasta pozbawionego tlenu, przeprowadzają **fermentację alkoholową**:

$$
\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 + \text{energia } (2\text{ ATP})
$$

Jedna cząsteczka glukozy zamienia się w dwie cząsteczki etanolu ($\text{C}_2\text{H}_5\text{OH}$) i dwie cząsteczki gazowego dwutlenku węgla ($\text{CO}_2$). Z pozoru rodzi to jednak trzy bardzo ciekawe pytania:

1. **Skąd drożdże biorą glukozę, skoro do zwykłego chleba często nie sypie się cukru?** Mąka składa się w ok. $70\%$ ze **skrobi** (długich łańcuchów glukozy). Po dodaniu wody uaktywniają się naturalne enzymy zawarte w ziarnie zbóż (**amylazy**), które tną skrobię na dwucukier maltozę i glukozę, a enzym drożdży (maltaza) rozkłada maltozę na gotową do fermentacji glukozę.
2. **Dlaczego gaz nie ucieka z ciasta tak jak bąbelki ze szklanki wody gazowanej?** Tutaj wkracza **gluten** – elastyczna, trójwymiarowa sieć białek mąki pszennej (gliadyny i gluteniny), która powstaje podczas wyrabiania ciasta z wodą. Działa jak guma z tysięcy mikroskopijnych baloników: pęcherzyki $\text{CO}_2$ rozpychają sieć od środka, ale nie potrafią się przez nią wydostać. Ciasto rośnie jak nadmuchiwana gąbka.
3. **Skoro drożdże produkują alkohol, dlaczego nikt nie upija się po zjedzeniu świeżej bułki?** Etanol wrze już w temperaturze **$78{,}4^\circ\text{C}$**, podczas gdy chleb piecze się w piekarniku rozgrzanym do **$200\text{–}220^\circ\text{C}$**, a samo wilgotne wnętrze bochenka osiąga ok. **$95\text{–}98^\circ\text{C}$**. To z nawiązką wystarcza, by niemal cały etanol odparował – w chlebie zostają jedynie jego śladowe, fizjologicznie nieistotne ilości oraz związki aromatyczne odpowiedzialne za zapach świeżego pieczywa.

```steps
title: Od mąki i wody do puszystego bochenka krok po kroku
steps:
  - icon: 🌾
    title: 1. Wyrabianie ciasta i budowa sieci glutenu
    text: Woda nawilża mąkę, a mechaniczne wyrabianie splata białka mąki pszennej w elastyczną, ciągliwą **sieć glutenu**. Jednocześnie enzymy mąki (amylazy) zaczynają rozkładać skrobię na cukry proste i maltozę.
  - icon: 🧫
    title: 2. Start fermentacji alkoholowej
    text: 'Drożdże (*Saccharomyces cerevisiae*) szybko zużywają resztki tlenu uwięzione w cieście, po czym przełączają się na fermentację alkoholową. Rozkładają glukozę na etanol ($\text{C}_2\text{H}_5\text{OH}$) i dwutlenek węgla ($\text{CO}_2$).'
  - icon: 🫧
    title: 3. Wyrastanie ciasta
    text: 'Pęcherzyki $\text{CO}_2$ nie mogą uciec przez gęstą, elastyczną sieć glutenu. Zamiast tego rozpychają ją równomiernie od środka – objętość ciasta podwaja się, a w jego wnętrzu tworzą się tysiące drobnych komór.'
  - icon: 🔥
    title: 4. Pieczenie i utrwalenie struktury
    text: 'W gorącym piekarniku (ok. $200^\circ\text{C}$) pęcherzyki gazu rozszerzają się (tzw. przyrost piecowy), drożdże giną powyżej $55\text{–}60^\circ\text{C}$, skrobia kleikuje, białka glutenu ścinają się ($70\text{–}80^\circ\text{C}$), a etanol wrze i odparowuje ($78{,}4^\circ\text{C}$), na trwałe utrwalając porowaty miękisz chleba.'
done: Mechanizm piekarnictwa opanowany!
```

## Bakterie mlekowe: dlaczego kiszony ogórek nie gnije, a mleko zamienia się w jogurt?

Druga wielka gałąź biotechnologii kuchennej należy do **bakterii fermentacji mlekowej** – przede wszystkim przedstawicieli rodzajów *Lactobacillus* (w nowoczesnej systematyce obejmujących m.in. *Lactiplantibacillus*), *Leuconostoc*, *Lactococcus* oraz *Streptococcus thermophilus*.

Te bakterie przeprowadzają **fermentację mlekową**, w której produktem jest organiczny **kwas mlekowy** ($\text{C}_3\text{H}_6\text{O}_3$), a gazowy $\text{CO}_2$ w podstawowej (homomlekowej) wersji tego procesu w ogóle nie powstaje:

$$
\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{C}_3\text{H}_6\text{O}_3 + \text{energia } (2\text{ ATP})
$$

### Tajemnica niepsującej się kiszonki

Na skórce każdego świeżego ogórka i na liściach kapusty żyją obok siebie dwa wrogie obozy mikroorganizmów: pożyteczne **bakterie fermentacji mlekowej** oraz groźne **bakterie gnilne i pleśnie**. Kiedy robisz kiszonkę, nie zabijasz wszystkiego wrzątkiem – zamiast tego **ustawiasz reguły gry tak, by wygrał właściwy obóz**.

```scene
model: biologia/utrwalanie-zywnosci
title: Ogórek na blacie i w solance
caption: 'Schemat: drobnoustroje pod lupą ogromnie powiększone. Różowe pałeczki to bakterie gnilne, strzępki – pleśń, miętowe pary – bakterie mlekowe, bursztynowe owale – przetrwalniki.'
height: 470
start: steps
params: { metoda: blat }
steps:
  - title: Ogórek na blacie
    text: 'Na skórce ogórka żyją bakterie gnilne i pleśnie. Na blacie mają wodę, ciepło, odczyn bliski obojętnego i tlen – wszystkie cztery nogi stołu są całe, więc ogórek gnije.'
    state: { metoda: blat }
  - title: Ogórek w solance
    text: 'Pod zalewą nie ma tlenu, a bakterie mlekowe (miętowe) zamieniają cukry z soku ogórka w **kwas mlekowy**: pH spada do 3,5–3,8. Dwie nogi podcięte – bakterie gnilne zahamowane.'
    state: { metoda: kiszenie }
  - title: Dlaczego kwas zatrzymuje gnicie?
    text: 'Niezdysocjowany kwas mlekowy przenika do komórek obcych bakterii, zakwasza cytoplazmę i zmienia kształt ich enzymów. Bakterie mlekowe są do kwaśnego środowiska przystosowane – przejmują słoik.'
    focus: ph
    state: { metoda: kiszenie }
  - title: Przetrwalniki zostają, ale śpią
    text: 'Przetrwalniki laseczki jadu kiełbasianego mogą być w słoiku, ale poniżej pH 4,6 nie kiełkują i nie wytwarzają toksyny.'
    focus: przetrwalniki
    state: { metoda: kiszenie }
  - title: Twoja kolej
    text: 'Przełączaj blat i solankę. Które dwie nogi stołu podcina kiszenie, a które dwie zostawia całe?'
    state: { metoda: blat }
parts:
  - id: blat
    name: Rozwój mikroorganizmów
    text: 'Stoi na czterech warunkach: woda, temperatura, pH i tlen. Podcięcie jednej nogi zatrzymuje rozwój.'
  - id: ph
    name: pH
    text: 'Kwas mlekowy obniża pH zalewy poniżej 4,0 (zwykle 3,5–3,8).'
  - id: tlen
    name: Tlen
    text: 'Ciasne ubicie pod powierzchnią zalewy odcina tlen pleśniom i bakteriom tlenowym.'
  - id: bakterie
    name: Bakterie gnilne
    text: 'Rozkładają białka na cuchnące związki. W kwaśnej, beztlenowej zalewie nie mogą się dzielić.'
  - id: bakterie-mlekowe
    name: Bakterie mlekowe
    text: 'Leuconostoc, Lactobacillus i inne – przeprowadzają fermentację mlekową i same dobrze znoszą niskie pH.'
  - id: przetrwalniki
    name: Przetrwalniki
    text: 'Odporne formy bakterii. W kiszonce przeżywają, ale w niskim pH nie kiełkują.'
controls:
  - id: metoda
    label: Ogórek
    type: choice
    value: blat
    options: [{ value: blat, label: na blacie }, { value: kiszenie, label: w solance (kiszenie) }]
```

```text
  SWIEZE WARZYWA (ogorki / poszatkowana kapusta)
        |
        +---> [1] Dodatek 2-3% soli (solanka)
        |         hamuje wrazliwe na sol bakterie gnilne;
        |         wyciaga sok z cukrami z komorek roslin (osmoza)
        |
        +---> [2] Ciasne ubicie pod powierzchnia zalewy
        |         odcina doplyw tlenu -> plesnie i bakterie tlenowe
        |         nie moga sie rozwijac
        |
        v
  WYGRYWAJA BAKTERIE MLEKOWE (Leuconostoc, Lactobacillus)
        |
        |  zuzywaja cukry z soku warzyw -> produkuja KWAS MLEKOWY
        v
  SPADEK pH ZALEWY PONIZEJ 4,0 (zwykle pH 3,5 - 3,8)
        |
        v
  BARIERA OCHRONNA: w tak kwasnym srodowisku enzymy bakterii
  gnilnych i chorobotworczych przestaja dzialac -> KISZONKA NIE GNIJE!
```

Dlaczego dokładnie spadek pH poniżej $4{,}0$ zatrzymuje psucie? (W pierwszej fazie kiszenia bakterie heteromlekowe, np. *Leuconostoc*, uwalniają oprócz kwasu mlekowego także nieco $\text{CO}_2$ – dlatego świeża kapusta lub ogórki lekko bąbelkują i wypychają resztki tlenu ze słoika). Kwas mlekowy w wodzie uwalnia jony wodorowe ($\text{H}^+$), a w formie niezdysocjowanej przenika przez błonę komórkową obcych bakterii. Wewnątrz ich komórek zakwasza cytoplazmę i zmienia strukturę przestrzenną białek enzymatycznych. Bakterie gnilne tracą zdolność dzielenia się, a przetrwalniki szczególnie groźnej beztlenowej laseczki jadu kiełbasianego (*Clostridium botulinum*) nie kiełkują i bakteria nie produkuje toksyny już poniżej $\text{pH } 4{,}6$. Jednocześnie same bakterie mlekowe są ewolucyjnie przystosowane do życia w kwaśnym środowisku – więc przejmują cały słoik.

```callout
kind: uwaga
title: Kiszony (kwaszony) a konserwowy – czytaj etykiety!
text: 'Prawdziwe **ogórki kiszone** lub **kapusta kiszona** (w wielu regionach Polski tradycyjnie nazywane także **kwaszonymi**) powstają wyłącznie dzięki fermentacji mlekowej – zawierają naturalny kwas mlekowy i żywe kultury pożytecznych bakterii (działające korzystnie na mikrobiotę jelitową), o ile produkt nie został poddany pasteryzacji. Natomiast **ogórki konserwowe** nie przechodzą fermentacji: warzywa zalewa się gorącą marynatą z octu (kwasu octowego), cukru i przypraw. Uwaga na etykiety: nieuczciwi lub oszczędni producenci sprzedają czasem ogórki zakwaszane sztucznie octem lub kwasem cytrynowym jako „kwaszone” – jedynym pewnym testem jest skład: w prawdziwej kiszonce powinny być tylko warzywa, woda, sól i przyprawy, **bez octu i kwasu cytrynowego**.'
```

### Jak z płynnego mleka powstaje gęsty jogurt?

W mleku głównym cukrem nie jest wolna glukoza, lecz dwucukier **laktoza**. Bakterie jogurtowe (*Lactobacillus delbrueckii* subsp. *bulgaricus* i *Streptococcus thermophilus*) rozkładają ją za pomocą enzymu **laktazy** na glukozę i galaktozę, po czym zamieniają w kwas mlekowy (dlatego osoby z łagodną nietolerancją laktozy często lepiej tolerują jogurt niż słodkie mleko!).

A dlaczego mleko nagle gęstnieje? W świeżym mleku ($\text{pH ok. } 6{,}6$) główne białko – **kazeina** – pływa w postaci mikroskopijnych kuleczek (miceli) o ujemnym ładunku powierzchniowym. Ponieważ ładunki jednoimienne się odpychają, kuleczki kazeiny trzymają się od siebie z daleka i mleko jest całkowicie płynne.

Kiedy bakterie wyprodukują tyle kwasu mlekowego, że pH mleka spadnie do około **$4{,}5\text{–}4{,}6$**, jony $\text{H}^+$ zobojętniają ujemny ładunek kazeiny. Kuleczki białka przestają się odpychać, zaczynają się ze sobą łączyć w delikatną, trójwymiarową sieć (żel) i więżą w jej oczkach wodę. Płynne mleko zamienia się w aksamitny, gęsty jogurt!

A czym różni się **kefir** od jogurtu? Do jego wytwarzania używa się tzw. **ziaren kefirowych** – symbiotycznego zespołu bakterii mlekowych oraz drożdży. Bakterie zakwaszają i zagęszczają mleko kwasem mlekowym, a drożdże dokładają niewielką dawkę fermentacji alkoholowej: wytwarzają dwutlenek węgla (dlatego kefir przyjemnie musuje na języku) i śladowe ilości etanolu (zwykle poniżej $0{,}5\%$).

## Fermentacja na skalę przemysłową: nie tylko kuchnia

Współczesny przemysł zamienił gliniane dzbany i drewniane beczki na wielkie, lśniące stalowe kadzie, w których temperatura, pH i dostęp tlenu są sterowane komputerowo. Zobacz, jak szeroko działa dziś fermentacja:

| dziedzina i produkt | główne mikroorganizmy | co dzieje się w procesie | dlaczego to ważne dla człowieka |
|---|---|---|---|
| **piekarnictwo** (chleb, bułki, pizza) | drożdże *Saccharomyces cerevisiae*; w chlebie na zakwasie dodatkowo bakterie mlekowe | fermentacja alkoholowa ($\text{CO}_2$ rozpycha sieć glutenu); na zakwasie także kwas mlekowy i octowy | puszysta struktura, bogaty aromat, a w chlebie na zakwasie dłuższa świeżość (niskie pH hamuje pleśnienie) |
| **mleczarstwo** (jogurt, kefir, sery dojrzewające) | bakterie mlekowe (*Lactobacillus*, *Lactococcus*), w kefirze też drożdże; w serach pleśniowych m.in. *Penicillium roqueforti* | zamiana laktozy w kwas mlekowy (ścinanie kazeiny), a przy dojrzewaniu serów rozkład białek i tłuszczów na związki aromatyczne | większa trwałość mleka, mniejsza zawartość laktozy, ogromna różnorodność smaków i konsystencji |
| **kiszonki i sos sojowy** | bakterie mlekowe (kiszonki); w sosie sojowym najpierw pleśń *Aspergillus oryzae*, potem bakterie mlekowe i drożdże | zakwaszanie warzyw (kiszonki); enzymatyczny rozkład białek soi i skrobi pszenicy na aminokwasy (w tym glutaminian – smak umami) i aromaty | naturalna konserwacja bez konserwantów chemicznych, intensywny smak i wartość odżywcza |
| **przemysł chemiczny** (kwas cytrynowy, kwas mlekowy, witamina $\text{B}_{12}$) | grzyb pleśniowy *Aspergillus niger* (kwas cytrynowy), bakterie mlekowe i propionowe | kontrolowana hodowla w pożywkach z melasy lub syropu glukozowego z masowym wydzielaniem pożądanego związku | niemal cały przemysłowy kwas cytrynowy (regulator kwasowości w żywności i kosmetykach) powstaje mikrobiologicznie, a nie z wyciskania cytryn |
| **energetyka** (bioetanol) | drożdże *Saccharomyces cerevisiae* (oraz modyfikowane szczepy rozkładające celulozę) | fermentacja alkoholowa cukrów z buraków cukrowych, trzciny cukrowej, kukurydzy lub odpadów roślinnych, a następnie destylacja | dodatek do benzyny (np. paliwo E10 zawiera do $10\%$ bioetanolu), częściowo zastępujący ropę naftową |
| **energetyka i odpady** (biogaz) | wielogatunkowe konsorcja bakterii beztlenowych i archeonów metanogennych | fermentacja metanowa resztek roślinnych, obornika i osadów ściekowych w szczelnych komorach bez tlenu | powstaje **biogaz** (głównie metan $\text{CH}_4$ i $\text{CO}_2$) spalany do produkcji prądu i ciepła, a pozostałość służy jako nawóz |

```callout
kind: ciekawostka
title: Kwas cytrynowy w Twojej kuchni prawdopodobnie nigdy nie widział cytryny
text: 'Jeszcze sto lat temu kwas cytrynowy (powszechny naturalny zakwaszacz oznaczany na etykietach jako E330) otrzymywano głównie przez pracochłonne wyciskanie owoców cytrusowych. Dziś ponad $95\%$ światowej produkcji – grubo ponad $2$ miliony ton rocznie – wytwarza mikroskopijny grzyb *Aspergillus niger* w wielkich zbiornikach fermentacyjnych. Z cukru buraczanego lub kukurydzianego produkuje ten sam chemicznie związek taniej, szybciej i bez zajmowania milionów hektarów sadów.'
```

## Zastosuj wiedzę w praktyce

Rozwiąż poniższe problemy, opierając się na mechanizmach biochemicznych z tej lekcji. Najpierw sformułuj własną odpowiedź, a potem odsłoń wyjaśnienie.

```reveal
title: 'Problem 1: Dwie kuchenne wpadki z ciastem'
prompt: 'Podczas pieczenia zdarzyły się dwie sytuacje: (A) Do wyrobienia ciasta drożdżowego użyto wyłącznie mąki ryżowej (naturalnie bezglutenowej) zamiast pszennej – ciasto prawie nie urosło i wyszedł płaski, zbity placek, mimo że drożdże były świeże. (B) Innym razem użyto mąki pszennej, ale drożdże zalano bardzo gorącym mlekiem ($75^\circ\text{C}$) – ciasto również w ogóle nie wyrosło. Wyjaśnij biologiczną przyczynę każdej z tych wpadek.'
hint: 'W sytuacji (A) pomyśl, co zatrzymuje pęcherzyki gazu w cieście. W sytuacji (B) zastanów się, co wysoka temperatura robi z żywymi komórkami i ich białkami.'
answer: '(A) Mąka ryżowa nie zawiera białek tworzących sieć glutenu. Drożdże normalnie prowadziły fermentację i wytwarzały $\text{CO}_2$, ale gaz nie miał żadnej elastycznej sieci, która mogłaby go uwięzić, więc po prostu uciekł z ciasta do powietrza (dlatego w piekarnictwie bezglutenowym stosuje się roślinne zagęstniki, np. łuskę babki jajowatej lub gumę ksantanową). (B) W temperaturze $75^\circ\text{C}$ enzymy drożdży ulegają nieodwracalnej denaturacji (ścinają się jak białko jajka na patelni), a same komórki drożdży giną – nie było więc komu przeprowadzać fermentacji.'
```

```reveal
title: 'Problem 2: Biały nalot na wystającym ogórku'
prompt: 'Po miesiącu otwarto słoik z doskonałymi ogórkami kiszonymi, wyjęto kilka sztuk i odstawiono słoik z powrotem. Jeden ogórek wystawał jednak ponad powierzchnię solanki. Po kilku dniach właśnie na tej wystającej końcówce pojawił się puszysty kożuch pleśni, podczas gdy ogórki zanurzone pod zalewą pozostały czyste. Dlaczego tak się stało?'
hint: 'Jakich dwóch czynników ochronnych zabrakło na końcówce wystającej nad płyn?'
answer: 'Końcówka wystająca ponad zalewę miała bezpośredni dostęp do **tlenu z powietrza** oraz nie była otoczona kwaśną solanką o niskim pH ($< 4{,}0$). Grzyby pleśniowe są organizmami tlenowymi (i często bardziej odpornymi na lekkie zakwaszenie niż bakterie gnilne), więc w obecności tlenu ich zarodniki skiełkowały na odsłoniętym fragmencie warzywa. Pod powierzchnią solanki brak tlenu i wysokie stężenie kwasu mlekowego skutecznie blokowały ich rozwój.'
```

## Połącz proces z jego mechanizmem

```match
title: Dopasuj zjawisko z kuchni lub przemysłu do jego biologicznej przyczyny
pairs:
  - { left: 'Wyrastanie ciasta chlebowego', right: 'Pęcherzyki $\text{CO}_2$ z fermentacji alkoholowej drożdży uwięzione w sieci glutenu' }
  - { left: 'Gęstnienie mleka podczas produkcji jogurtu', right: 'Spadek pH wywołany kwasem mlekowym powoduje ścinanie się białka kazeiny w żel' }
  - { left: 'Brak gnicia w słoiku z kiszoną kapustą', right: 'Kwas mlekowy obniża pH poniżej $4{,}0$, blokując enzymy bakterii gnilnych' }
  - { left: 'Brak alkoholu w upieczonym bochenku chleba', right: 'Etanol wrze w $78{,}4^\circ\text{C}$ i odparowuje w gorącym piekarniku' }
  - { left: 'Lekkie musowanie kefiru', right: 'Współpraca bakterii mlekowych z drożdżami wytwarzającymi niewielkie ilości $\text{CO}_2$' }
  - { left: 'Przemysłowa produkcja kwasu cytrynowego', right: 'Hodowla grzyba *Aspergillus niger* na pożywce bogatej w cukry' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego mikroorganizmy w ogóle przeprowadzają fermentację, skoro daje ona tylko $2\text{ ATP}$ z cząsteczki glukozy zamiast ok. $30\text{–}32\text{ ATP}$?'
    options:
      - text: Ponieważ w środowisku bez tlenu jest to sposób na utrzymanie glikolizy (odtwarzanie przenośnika elektronów) i dalsze wytwarzanie energii niezbędnej do przeżycia.
        correct: true
      - text: Ponieważ alkohol etylowy i kwas mlekowy są głównym pokarmem, z którego bakterie i drożdże budują swoje błony komórkowe.
        feedback: Etanol i kwas mlekowy to dla tych mikroorganizmów produkty uboczne wydalane na zewnątrz, a nie materiał budulcowy.
      - text: Ponieważ w obecności tlenu drożdże natychmiast giną i nie potrafią oddychać tlenowo.
        feedback: Drożdże piekarskie są względnymi beztlenowcami – gdy mają tlen, prowadzą wydajne oddychanie tlenowe, a dopiero przy jego braku lub nadmiarze cukru przestawiają się na fermentację.
    explanation: Fermentacja pozwala komórkom pozyskiwać energię (ATP) w warunkach beztlenowych dzięki regeneracji przenośników elektronów potrzebnych w glikolizie.
  - question: 'Co bezpośrednio sprawia, że podczas przygotowywania jogurtu płynne mleko zamienia się w gęsty żel?'
    options:
      - text: 'Kwas mlekowy obniża pH mleka (do ok. $4{,}5$), przez co kuleczki białka kazeiny tracą odpychający ładunek i łączą się w trójwymiarową sieć zatrzymującą wodę.'
        correct: true
      - text: 'Bakterie mlekowe wytwarzają ogromne ilości pęcherzyków $\text{CO}_2$, które pompują mleko jak ciasto chlebowe.'
        feedback: Typowe bakterie jogurtowe prowadzą fermentację homomlekową bez wydzielania gazu – jogurt nie jest spulchniony pęcherzykami.
      - text: 'Bakterie zamieniają wodę zawartą w mleku w cząsteczki tłuszczu, przez co płyn twardnieje.'
        feedback: Bakterie nie zamieniają wody w tłuszcz; przerabiają dwucukier laktozę na kwas mlekowy.
  - question: 'Który zestaw warunków najdokładniej tłumaczy, dlaczego prawidłowo ukiszone ogórki nie psują się przez wiele miesięcy?'
    options:
      - text: 'Niewielki dodatek soli hamuje część bakterii gnilnych, zalanie solanką odcina tlen pleśniom, a bakterie mlekowe obniżają pH poniżej $4{,}0$.'
        correct: true
      - text: 'Gotowanie ogórków w $100^\circ\text{C}$ przez godzinę zabija wszystkie mikroorganizmy w słoiku, a kwas mlekowy dodaje się z butelki.'
        feedback: Gotowanie zabiłoby także bakterie mlekowe – prawdziwe kiszenie opiera się na żywych bakteriach wytwarzających kwas mlekowy na miejscu.
      - text: 'Drożdże wytwarzają w słoiku stężony etanol ($40\%$), który odkaża zalewę i niszczy bakterie.'
        feedback: W kiszonkach dominują bakterie mlekowe, a nie drożdże, i nie powstaje w nich wysokie stężenie alkoholu.
  - question: 'Zaznacz wszystkie prawdziwe stwierdzenia dotyczące zastosowań fermentacji w przemyśle.'
    multiple: true
    options:
      - { text: 'Fermentację alkoholową wykorzystuje się nie tylko w piekarnictwie, lecz także do wytwarzania bioetanolu dodawanego do paliw.', correct: true }
      - { text: 'Beztlenowa fermentacja odpadów organicznych pozwala produkować biogaz zawierający palny metan.', correct: true }
      - { text: 'Kiszenie i dodanie octu w zalewie konserwowej to biologicznie identyczne procesy z udziałem tych samych żywych bakterii.' }
      - { text: 'W przemysłowej produkcji sosu sojowego oraz serów dojrzewających enzymy mikroorganizmów rozkładają białka i tłuszcze, tworząc bogaty aromat.', correct: true }
    explanation: Zalewa octowa zakwasza warzywa chemicznie bez fermentacji. Pozostałe trzy stwierdzenia pokazują realną skalę biotechnologii fermentacyjnej – od żywności po energetykę.
```

## Podsumowanie

- **Biotechnologia tradycyjna** od tysięcy lat wykorzystuje naturalne mikroorganizmy (drożdże, bakterie, grzyby pleśniowe) do przetwarzania i utrwalania żywności oraz produkcji użytecznych związków.
- **Fermentacja** jest beztlenowym sposobem pozyskiwania energii z cukrów (zysk to $2\text{ ATP}$ na cząsteczkę glukozy). Pozwala mikroorganizmom przetrwać bez tlenu, uwalniając cenne dla człowieka produkty uboczne.
- W **piekarnictwie** drożdże (*Saccharomyces cerevisiae*) prowadzą fermentację alkoholową: dwutlenek węgla ($\text{CO}_2$) zostaje uwięziony w elastycznej sieci **glutenu** i spulchnia ciasto, a etanol odparowuje w gorącym piekarniku ($78{,}4^\circ\text{C}$).
- W **kiszonkach i nabiale** bakterie mlekowe (*Lactobacillus*, *Leuconostoc*) zamieniają cukry w **kwas mlekowy**: w kiszonkach spadek pH poniżej $4{,}0$ i brak tlenu blokują rozwój bakterii gnilnych oraz pleśni, a w mleku zakwaszenie powoduje ścinanie **kazeiny** w gęsty żel jogurtowy.
- Poza kuchnią fermentacja napędza wielkie gałęzie przemysłu: od dojrzewania serów i produkcji sosu sojowego oraz kwasu cytrynowego (*Aspergillus niger*), aż po wytwarzanie **bioetanolu** i **biogazu**.
