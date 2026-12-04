---
title: "Stawonogi cz. 2: owady – mistrzowie przystosowań"
requirements: ["II.6.5.a", "II.6.5.c"]
minutes: 45
status: szkic
goals:
  - 'opiszesz budowę ciała owada i odróżnisz go od skorupiaków oraz pajęczaków,'
  - 'wyjaśnisz, w jaki sposób skrzydła, tchawki, oskórek z woskiem, aparaty gębowe, odnóża i przeobrażenie pozwoliły owadom opanować różne środowiska,'
  - 'dopasujesz typ aparatu gębowego i rodzaj odnóży do trybu życia wybranych gatunków owadów,'
  - 'przedstawisz pozytywne i negatywne znaczenie owadów w przyrodzie oraz dla człowieka.'
keywords: [owady, stawonogi, głowa, tułów, odwłok, oczy złożone, skrzydła, przezmianki, tchawki, oskórek chitynowy, aparat gębowy, odnóża, przeobrażenie zupełne, przeobrażenie niezupełne, zapylanie]
---

## Ponad milion gatunków – absolutni rekordziści Ziemi

Wyobraź sobie wielką wystawę, na której stoi po jednym przedstawicielu każdego znanego gatunku zwierzęcia na Ziemi. W jednym kącie gromadzą się wszystkie ssaki, ptaki, gady, płazy i ryby. Obok nich stają ślimaki, małże, ośmiornice, dżdżownice, pająki i kraby. A kto zajmuje **ponad połowę całej hali**? **Owady!**

Biolodzy opisali już **ponad milion gatunków owadów** – to więcej niż wszystkich pozostałych zwierząt razem wziętych. I co roku odkrywane są kolejne tysiące. W poprzedniej lekcji ([Stawonogi cz. 1: skorupiaki i pajęczaki](/lekcja/pp2025-sp-6-biologia/stawonogi-skorupiaki-i-pajeczaki)) udało Ci się już poznać ich bliskich krewnych: skorupiaki rządzące wodami i pajęczaki polujące na lądzie. Owady poszły jeszcze dalej. Opanowały niemal każdy zakątek lądu – od gorących pustyń i tropikalnych dżungli po mroźne góry i nasze miasta – a także wody słodkie (jeziora, stawy, strumienie) i **przestworza**. Jedynie otwarte, słone oceany niemal zupełnie oparły się owadom – wśród tamtejszych stawonogów królują skorupiaki.

Skąd wziął się ten spektakularny sukces ewolucyjny? Tajemnica kryje się w ich niezwykłym planie budowy i zestawie genialnych przystosowań.

## Plan budowy owada – trzy części i zawsze sześć nóg

Jak pamiętasz z lekcji [Bezkręgowce wokół nas](/lekcja/pp2025-sp-6-biologia/bezkregowce-rozpoznawanie), wszystkie stawonogi mają członowane odnóża i zewnętrzny pancerz chitynowy. Ciało owada jest jednak podzielone niezwykle przejrzyście na **trzy wyraźne odcinki**, a każdy z nich ma swoją specjalizację:

```scene
model: biologia/stawonogi-plan-budowy
title: 'Plan budowy owada na przykładzie pszczoły miodnej'
caption: 'Pszczoła widziana z góry, głową w lewo. Kliknij część ciała albo licznik pod rysunkiem – na rysunku zaświeci, a pary odnóży, czułków i skrzydeł dostaną numery. Menu „Zwierzę” pozwala porównać owada z rakiem i pająkiem. Aparat gębowy leży od spodu głowy, więc z góry go nie widać.'
height: 500
start: steps
markers: false
params: { zwierze: owad }
controls:
  - id: zwierze
    label: Zwierzę
    type: choice
    value: owad
    options:
      - { value: owad, label: pszczoła }
      - { value: pajak, label: pająk }
      - { value: rak, label: rak }
  - { id: liczby, label: Pokaż liczby, type: toggle, value: true }
steps:
  - title: 'Trzy części ciała'
    text: 'Ciało pszczoły dzieli się na **trzy części**: **głowę**, **tułów** i **odwłok**. Przerywane linie pokazują granice między nimi.'
    focus: cialo
    state: { zwierze: owad, liczby: true }
  - title: 'Głowa: jedna para czułków'
    text: 'Z głowy wyrasta **1 para czułków**. Owad wyczuwa nimi zapachy, dotyk i drgania powietrza.'
    focus: czulki
    state: { zwierze: owad, liczby: true }
  - title: 'Głowa: oczy złożone'
    text: 'Po bokach głowy leżą duże **oczy złożone**. Każde składa się z wielu maleńkich oczek – **fasetek** – ułożonych jak plaster miodu.'
    focus: oczy
    state: { zwierze: owad, liczby: true }
  - title: 'Tułów: trzy pary odnóży'
    text: 'Wszystkie odnóża wyrastają z **tułowia**: po trzy z każdej strony, czyli **3 pary** – 6 nóg. Na odwłoku dorosłego owada nóg nie ma.'
    focus: odnoza
    state: { zwierze: owad, liczby: true }
  - title: 'Tułów: dwie pary skrzydeł'
    text: 'Z tułowia wyrastają też **2 pary skrzydeł**: większe przednie i mniejsze tylne. Skrzydła i nogi poruszają mięśnie, które wypełniają tułów.'
    focus: skrzydla
    state: { zwierze: owad, liczby: true }
  - title: 'Przetchlinki na bokach ciała'
    text: 'Wzdłuż boków tułowia i odwłoka leży rząd maleńkich otworków – **przetchlinek**. Przez nie powietrze wchodzi do ciała owada.'
    focus: oddychanie
    state: { zwierze: owad, liczby: true }
  - title: 'Twoja kolej'
    text: 'Liczniki są zakryte. Wybierz w menu **pająk**, a potem **rak**. Dla każdego policz części ciała, pary odnóży, czułków i skrzydeł, a potem włącz **Pokaż liczby**. Która cecha od razu odróżnia owada?'
    state: { zwierze: owad, liczby: false }
parts:
  - id: cialo
    name: Głowa, tułów i odwłok
    text: 'Trzy części ciała owada. Głowa to centrum zmysłów i pobierania pokarmu, tułów – ruchu, odwłok mieści większość narządów wewnętrznych.'
  - id: czulki
    name: Czułki
    text: 'Jedna para na głowie. Wyczuwają zapachy, dotyk i drgania powietrza.'
  - id: oczy
    name: Oczy złożone
    text: 'Zbudowane z wielu fasetek. Dają obraz mozaikowy, ale szybko wykrywają ruch.'
  - id: odnoza
    name: Odnóża
    text: 'Trzy pary, wszystkie na tułowiu. Każde ma odcinki połączone stawami. U pszczoły tylna para zbiera pyłek.'
  - id: skrzydla
    name: Skrzydła
    text: 'Dwie pary na tułowiu. U muchówek druga para jest zredukowana do przezmianek, a pchły i wszy nie mają skrzydeł.'
  - id: oddychanie
    name: Przetchlinki
    text: 'Otworki oddechowe na bokach tułowia i odwłoka. Od każdej w głąb ciała biegnie tchawka.'
```


- **Głowa – centrum zmysłów i pobierania pokarmu.** Znajduje się tu **1 para czułków** (wyczuwają zapachy, dotyk, drgania powietrza, a u niektórych owadów także temperaturę), duże **oczy złożone** oraz **aparat gębowy** dopasowany do rodzaju pożywienia. Oczy złożone składają się z setek, a u ważki nawet z kilkudziesięciu tysięcy maleńkich pojedynczych oczek (zwanych **fasetkami**), ułożonych jak plaster miodu. Taki obraz jest mozaikowy, ale za to błyskawicznie wykrywa najmniejszy ruch – właśnie dlatego tak trudno pacnąć muchę!
- **Tułów – silnik napędowy.** Z tułowia zawsze wyrastają **3 pary odnóży** (czyli dokładnie **6 nóg**!) oraz u większości owadów **2 pary skrzydeł**. Natura lubi jednak wyjątki: u muchówek (np. muchy domowej i komara) druga para skrzydeł uległa skróceniu do maleńkich buławek zwanych **przezmiankami**, które działają w locie jak żyroskop i pomagają utrzymać równowagę. Z kolei pasożyty żyjące w sierści lub włosach (jak **pchły** i **wszy**) czy robotnice mrówek w ogóle nie mają skrzydeł, bo przeszkadzałyby im w przeciskaniu się w ciasnych szczelinach.
- **Odwłok – magazyn i fabryka.** Mieści większość układu pokarmowego, narządy wydalnicze oraz rozrodcze. Na odwłoku dorosłych owadów nie ma nóg, a wzdłuż boków tułowia i odwłoka biegnie rząd maleńkich otworków oddechowych zwanych **przetchlinkami**. U części gatunków na końcu odwłoka znajduje się żądło (u samic pszczół i os) albo pokładełko do składania jaj w ziemi czy korze drzew (u pasikonika).

```callout
kind: zapamietaj
title: 'Szybki test na owada'
text: 'Widzisz stawonoga? Policz części ciała i nogi. **3 odcinki** (głowa, tułów, odwłok), **6 nóg** na tułowiu i **1 para czułków** na głowie to pewny znak, że masz przed sobą **owada** – nawet jeśli akurat nie ma skrzydeł (jak mrówka czy pchła).'
```

## Pięć sekretów sukcesu owadów – głębokie „dlaczego?”

Dlaczego to właśnie owady, a nie ślimaki czy dżdżownice, podbiły suche lądy i niebo? Prześledź krok po kroku pięć cech, które działają u nich jak zgrany zespół supermocy.

```steps
title: 'Jak owady opanowały Ziemię – pięć przystosowań krok po kroku'
steps:
  - icon: 🪽
    title: '1. Skrzydła i zdolność aktywnego lotu'
    text: 'Owady to jedyne bezkręgowce, które potrafią aktywnie latać. Lot pozwala im w ułamku sekundy uciec przed drapieżnikiem, pokonywać wielkie odległości w poszukiwaniu pokarmu lub partnera oraz zasiedlać zupełnie nowe tereny, do których pieszo nigdy by nie dotarły.'
  - icon: 🌬️
    title: '2. Tchawki – tlen prosto do mięśni'
    text: 'Owady nie mają płuc ani skrzeli. Zamiast tego ich ciało przenika gęsta sieć cieniutkich, rozgałęzionych rurek zwanych **tchawkami**, przez które tlen z powietrza dociera z przetchlinek **bezpośrednio do komórek mięśni i innych narządów**, bez udziału krwi! Dzięki temu mięśnie skrzydeł dostają błyskawiczną porcję tlenu i mogą poruszać skrzydłami nawet kilkaset razy na sekundę.'
  - icon: 🛡️
    title: '3. Nieprzemakalny oskórek chitynowy z woskiem'
    text: 'Im mniejsze zwierzę, tym szybciej traci wodę przez powierzchnię ciała. U owadów na powierzchni lekkiego pancerza z **chityny** znajduje się dodatkowo cieniutka warstwa **wosku**. Wosk nie przepuszcza pary wodnej, więc owad nie wysycha nawet na rozgrzanej, słonecznej łące ani na pustyni. Ponieważ pancerz nie rośnie, młody owad co pewien czas go zrzuca – **linieje**.'
  - icon: 🔧
    title: '4. Wyspecjalizowane aparaty gębowe i odnóża'
    text: 'Zamiast walczyć o ten sam pokarm, różne grupy owadów przekształciły swoje narządy gębowe i nogi w zupełnie różne narzędzia: od tnących żuwaczek po długą rurkę do nektaru i od wioseł po łopatki do kopania.'
  - icon: 🦋
    title: '5. Przeobrażenie – brak rywalizacji w rodzinie'
    text: 'U większości owadów młoda larwa wygląda zupełnie inaczej niż dorosły osobnik i je zupełnie inny pokarm (np. gąsienica ogryza liście, a motyl pije nektar). Dzięki temu potomstwo nie odbiera jedzenia rodzicom.'
done: 'Pięć tajemnic sukcesu owadów odkryte!'
```

Jak tlen dociera tchawkami do mięśni, zobaczysz na pszczole.

```scene
model: biologia/owad-tchawki
title: 'Tchawki pszczoły – tlen prosto do mięśni'
caption: 'Pszczoła widziana z góry jak na prześwietleniu. Białe kropki to tlen – umowny znak, bo cząsteczek nie widać. Kliknij „Wpuść powietrze” albo przesuń suwak. Prawdziwych rozgałęzień tchawek jest wielokrotnie więcej, a liczba przetchlinek jest uproszczona.'
height: 480
start: steps
markers: false
controls:
  - { id: postep, label: Droga tlenu, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
steps:
  - title: 'Przetchlinki'
    text: 'Na bokach tułowia i odwłoka leżą **przetchlinki** – maleńkie otworki, przez które powietrze wchodzi do ciała.'
    focus: przetchlinki
    state: { postep: 0 }
  - title: 'Sieć tchawek'
    text: 'Od każdej przetchlinki w głąb ciała biegnie **tchawka**. Rozgałęzia się na coraz cieńsze rurki, które docierają do wszystkich narządów.'
    focus: tchawki
    state: { postep: 0 }
  - title: 'Tlen wędruje rurkami'
    text: 'Tlen z powietrza wchodzi przetchlinkami i przesuwa się w powietrzu wypełniającym tchawki – coraz głębiej, aż do najcieńszych końców rurek.'
    state: { postep: 0.45 }
  - title: 'Najwięcej rurek przy mięśniach skrzydeł'
    text: 'W tułowiu leżą duże **mięśnie skrzydeł**. Dochodzi do nich najwięcej tchawek, bo zużywają najwięcej tlenu – poruszają skrzydłami setki razy na sekundę.'
    focus: miesnie
    state: { postep: 1 }
  - title: 'Bez udziału krwi'
    text: 'Lupa pokazuje koniec najcieńszej tchawki. Dotyka on **komórek mięśnia**, więc tlen przechodzi z rurki prosto do komórek. Krew nie musi go przenosić.'
    focus: komorki
    state: { postep: 1 }
  - title: 'Twoja kolej'
    text: 'Kliknij **Wpuść powietrze** i śledź jedną białą kropkę od przetchlinki do komórki mięśnia. Ile naczyń krwionośnych mija po drodze?'
    state: { postep: 0 }
parts:
  - id: przetchlinki
    name: Przetchlinki
    text: 'Otworki oddechowe w rzędzie na bokach tułowia i odwłoka. Owad może je zamykać, co ogranicza utratę wody.'
  - id: tchawki
    name: Tchawki
    text: 'Rozgałęzione rurki wypełnione powietrzem. Doprowadzają tlen do wszystkich narządów.'
  - id: miesnie
    name: Mięśnie skrzydeł
    text: 'Wypełniają tułów. Pracują najciężej, dlatego oplata je najgęstsza sieć tchawek.'
  - id: komorki
    name: Komórki mięśnia
    text: 'Najcieńsze końce tchawek dotykają komórek. Tlen przechodzi do nich wprost, bez udziału krwi.'
```


```callout
kind: ciekawostka
title: 'Dlaczego nie istnieją chrząszcze wielkości psa?'
text: 'Ten sam układ tchawek, który daje małym owadom niesamowitą szybkość lotu, wyznacza im górną granicę wzrostu. Tlen wnika w głąb tchawek głównie dzięki **dyfuzji** – samoczynnemu rozprzestrzenianiu się cząsteczek gazu. Na odcinku kilku milimetrów działa to błyskawicznie, ale gdyby owad miał metr szerokości, ten bierny transport nie zdążyłby dostarczyć tlenu do głębokich narządów! Dodatkowo odpowiednio gruby pancerz zewnętrzny byłby tak ciężki, że zwierzę nie uniosłoby własnego ciała.'
```

## „Sztućce” i „buty” na miarę – aparaty gębowe i odnóża

Na jednej łące obok siebie żyją chrząszcze, motyle, komary, muchy i pszczoły. Wszystkie są owadami, ale każda grupa korzysta z innego „stołu”, ponieważ ich aparaty gębowe działają jak inne narzędzia.

```scene
model: biologia/owad-przystosowania
title: 'Pięć aparatów gębowych'
caption: 'Każdy aparat gębowy jest pokazany na owadzie z lekcji, przy pokarmie, który ten owad pobiera. Aparat świeci limonką. Wybierz typ w menu i kliknij „Pokaż pobieranie pokarmu”. Głowy owadów są ogromnie powiększone względem kwiatów i skóry; u komara pominięto pochewkę, która osłania kłujkę.'
height: 500
start: steps
markers: false
controls:
  - id: aparat
    label: Aparat gębowy
    type: choice
    value: gryzacy
    options:
      - { value: gryzacy, label: gryzący }
      - { value: ssacy, label: ssący }
      - { value: klujaco-ssacy, label: kłująco-ssący }
      - { value: lizacy, label: liżący }
      - { value: gryzaco-lizacy, label: gryząco-liżący }
steps:
  - title: 'Gryzący: żuwaczki jak obcęgi'
    text: 'Głowa konika polnego od przodu. Pod wargą górną leżą dwie twarde **żuwaczki** z ząbkami. Zamykają się ku sobie jak szczęki obcęgów i odcinają kawałek liścia. Kliknij **Pokaż pobieranie pokarmu**.'
    state: { aparat: gryzacy, koniec: false, postep: 0 }
  - title: 'Ssący: zwijana trąbka'
    text: 'Bielinek kapustnik ma **trąbkę** – długą, elastyczną rurkę. W spoczynku jest zwinięta w spiralę pod głową. Przy kwiecie rozwija się, sięga do nektaru na dnie kwiatu i wysysa go jak słomka.'
    state: { aparat: ssacy, koniec: false, postep: 0 }
  - title: 'Kłująco-ssący: kłujka'
    text: 'Samica komara przebija skórę cienką, ostrą **kłujką** aż do naczynia z krwią. Kanalikiem we wnętrzu kłujki wysysa krew.'
    state: { aparat: klujaco-ssacy, koniec: true, postep: 0 }
  - title: 'Liżący: poduszeczka'
    text: 'Mucha domowa nie ma żuwaczek, więc nie odgryzie kawałka cukru. Opuszcza na niego **poduszeczkę** i zwilża go śliną (niebieskie kropki). Cukier rozpuszcza się w ślinie, a mucha zlizuje powstały płyn.'
    state: { aparat: lizacy, koniec: false, postep: 0.5 }
  - title: 'Gryząco-liżący: dwa narzędzia'
    text: 'Pszczoła miodna ma oba narzędzia. **Żuwaczkami** formuje wosk, a **języczek** wysuwa się z pochewki i zlizuje nektar z dna kwiatu.'
    state: { aparat: gryzaco-lizacy, koniec: true, postep: 0 }
  - title: 'Twoja kolej'
    text: 'Wybieraj w menu kolejne aparaty i uruchamiaj pobieranie pokarmu. Które owady pobierają pokarm stały, a które płynny? Dlaczego motyl nie zje liścia?'
    state: { aparat: gryzacy, koniec: false, postep: 0 }
parts:
  - id: gryzacy
    name: Aparat gryzący
    text: 'Mocne żuwaczki odcinają i rozdrabniają stały pokarm. Mają go chrząszcze, konik polny, pasikonik, mrówka i ważka.'
  - id: ssacy
    name: Aparat ssący
    text: 'Zwijana trąbka do picia nektaru. Mają go motyle, np. bielinek kapustnik i paź królowej.'
  - id: klujaco-ssacy
    name: Aparat kłująco-ssący
    text: 'Kłujka przebija skórę albo tkankę rośliny i wysysa krew lub soki. Mają go samica komara, mszyca i pluskwa.'
  - id: lizacy
    name: Aparat liżący
    text: 'Gąbczasta poduszeczka zwilża pokarm śliną i zlizuje powstały płyn. Ma go mucha domowa.'
  - id: gryzaco-lizacy
    name: Aparat gryząco-liżący
    text: 'Żuwaczki do wosku i języczek do nektaru. Ma go pszczoła miodna i trzmiel.'
```


| typ aparatu gębowego | budowa i sposób działania | przykłady owadów |
|---|---|---|
| **gryzący** | mocne, twarde żuwaczki działające jak obcęgi odcinają i rozdrabniają stały pokarm (liście, drewno, ciała upolowanych ofiar) | chrząszcz (np. biegacz, chrabąszcz), konik polny, pasikonik, mrówka, ważka |
| **ssący** | wydłużona, elastyczna rurka (trąbka), która w spoczynku zwija się w spiralę pod głową; rozwija się jak słomka i wysysa nektar z głębi kwiatu | motyle (np. paź królowej, bielinek kapustnik, rusałka pawik) |
| **kłująco-ssący** | cienkie, ostre szczecinki (kłujka) przebijają skórę zwierząt lub tkankę rośliny, a kanalik w środku wysysa płynną krew lub soki roślinne | komar (samica), mszyca, pluskwa |
| **liżący** | miękka, rozwidlona poduszeczka działa jak gąbka – owad zwilża stały pokarm (np. okruszek cukru) śliną z enzymami, a potem zlizuje powstały płyn | mucha domowa |
| **gryząco-liżący** | łączy dwie funkcje: żuwaczki służą do formowania plastrów wosku i obróbki pokarmu, a wydłużony języczek zlizuje nektar z kwiatów | pszczoła miodna, trzmiel |

Podobnie różnorodne są **odnóża** owadów. Zawsze jest ich 6, ale kształt nóg natychmiast zdradza, jak i gdzie porusza się ich właściciel:

| typ odnóży | jak są zbudowane i do czego służą? | przykłady owadów |
|---|---|---|
| **bieżne** | długie, smukłe i wytrzymałe – pozwalają błyskawicznie biegać po ziemi w pościgu za ofiarą lub podczas ucieczki | biegacz (chrząszcz), karaczan |
| **skoczne** | tylna para jest znacznie dłuższa od pozostałych i ma grube, potężnie umięśnione uda, które wyrzucają ciało w powietrze jak sprężyna | pasikonik, konik polny, pchła |
| **pływne** | tylna para jest spłaszczona i gęsto pokryta długimi włoskami – rozkładają się przy zamachu i działają jak szerokie wiosła | pływak żółtobrzeżek, pluskolec |
| **grzebne** | przednia para jest krótka, szeroka i zakończona twardymi ząbkami jak łopatki koparki – służy do drążenia podziemnych tuneli | turkuć podjadek |
| **chwytne** | przednia para składa się jak scyzoryk i ma ostre kolce, którymi drapieżnik w ułamku sekundy unieruchamia zdobycz | modliszka |
| **zbierające pyłek** | na tylnych odnóżach znajdują się gęste szczoteczki z włosków do zgarniania pyłku oraz gładkie zagłębienie („koszyczek”), w którym owad transportuje pyłek do ula | pszczoła miodna, trzmiel |

## Od jaja do dorosłego – dwa rodzaje przeobrażenia

Gdy z jaja wykluwa się młoda jaszczurka, wygląda jak miniatura swoich rodziców. U owadów często bywa inaczej – młode osobniki przechodzą **przeobrażenie**, czyli głęboką zmianę wyglądu w trakcie dorastania. Wyróżniamy jego dwa główne typy:

```scene
model: biologia/owad-przeobrazenie
title: 'Przeobrażenie zupełne i niezupełne'
caption: 'U góry rozwój bielinka kapustnika, u dołu – pasikonika; etapy obu owadów stoją obok siebie w kolumnach. Kliknij „Odtwórz rozwój”, żeby zobaczyć etapy po kolei. Jaja i młode larwy są powiększone, a długość etapów nie jest w skali.'
height: 500
start: steps
markers: false
controls:
  - id: rzad
    label: Pokaż
    type: choice
    value: oba
    options:
      - { value: oba, label: oba rodzaje }
      - { value: zupelne, label: zupełne }
      - { value: niezupelne, label: niezupełne }
steps:
  - title: 'Jajo'
    text: 'Oba owady zaczynają życie jako **jajo**. Bielinek składa jaja na liściu kapusty, a pasikonik – pokładełkiem w ziemi.'
    state: { rzad: oba, etap: 0 }
  - title: 'Larwa'
    text: 'Z jaja wykluwa się **larwa**. Gąsienica bielinka wcale nie przypomina motyla: nie ma skrzydeł i gryzie liście. Młody pasikonik wygląda jak mały dorosły, tylko bez skrzydeł.'
    state: { rzad: oba, etap: 1 }
  - title: 'Poczwarka albo kolejne linienia'
    text: 'Gąsienica zamienia się w nieruchomą **poczwarkę**. W jej wnętrzu narządy larwy są rozkładane, a z powstałych składników powstają skrzydła, odnóża i trąbka motyla. Larwa pasikonika tego etapu nie ma: rośnie, linieje i po każdym linieniu ma większe zawiązki skrzydeł.'
    state: { rzad: oba, etap: 2 }
  - title: 'Owad dorosły'
    text: 'Z poczwarki wychodzi **dorosły motyl** ze skrzydłami i ssącą trąbką. Pasikonik po ostatnim linieniu ma pełne skrzydła i może się rozmnażać.'
    state: { rzad: oba, etap: 3 }
  - title: 'Najważniejsza różnica: poczwarka'
    text: 'Przeobrażenie zupełne ma **4 etapy**: jajo, larwa, poczwarka, owad dorosły. Niezupełne ma **3 etapy** – w kolumnie poczwarki jest puste pole.'
    focus: poczwarka
    state: { rzad: oba, etap: -1 }
  - title: 'Twoja kolej'
    text: 'Kliknij **Odtwórz rozwój** i obserwuj znacznik na osiach czasu. Larwą chrabąszcza jest biały pędrak, a w rozwoju chrabąszcza występuje poczwarka. Który rząd pasuje do jego rozwoju?'
    state: { rzad: oba, etap: -1 }
parts:
  - id: jajo
    name: Jajo
    text: 'Pierwszy etap obu rodzajów przeobrażenia. Bielinek składa jaja na liściach kapusty, pasikonik – w ziemi.'
  - id: larwa
    name: Larwa
    text: 'Je i rośnie, linieje. Gąsienica nie przypomina motyla, a larwa pasikonika wygląda jak dorosły bez skrzydeł.'
  - id: poczwarka
    name: Poczwarka
    text: 'Nieruchomy etap przeobrażenia zupełnego, w którym ciało larwy jest przebudowywane. W przeobrażeniu niezupełnym go nie ma.'
  - id: dorosly
    name: Owad dorosły
    text: 'Ma w pełni rozwinięte skrzydła i może się rozmnażać.'
```


1. **Przeobrażenie zupełne** (występuje m.in. u **motyli, chrząszczy, pszczół, mrówek i much**).
   Przebiega w czterech wyraźnych etapach: **jajo → larwa → poczwarka → owad dorosły**.
   Larwa (np. gąsienica motyla albo biały pędrak chrabąszcza) w ogóle nie przypomina dorosłego owada – nie ma skrzydeł, ma inne oczy i inny aparat gębowy, a jej głównym zadaniem jest intensywne jedzenie i rośnięcie. Kiedy zgromadzi wystarczająco dużo zapasów, zamienia się w nieruchomą **poczwarkę** (często ukrytą w oprzędzie – kokonie). W środku poczwarki zachodzi prawdziwa biologiczna przebudowa: dawne narządy larwy zostają rozłożone, a z powstałych składników budowane są skrzydła, długie odnóża, oczy złożone i nowy aparat gębowy dorosłego owada!
2. **Przeobrażenie niezupełne** (występuje m.in. u **pasikoników, koników polnych, ważek, modliszek i karaczanów**).
   Przebiega w trzech etapach: **jajo → larwa → owad dorosły** – **bez stadium poczwarki!**
   Larwa (np. u pasikonika czy modliszki) od początku przypomina miniaturowego dorosłego: ma podobny kształt głowy i odnóży, a brakuje jej tylko rozwiniętych skrzydeł oraz zdolności do rozmnażania (u wodnej larwy ważki widać też narządy do życia pod wodą, lecz ona również przekształca się w dorosłego owada bez stadium poczwarki). Rośnie stopniowo, zrzucając zbyt ciasny oskórek (liniejąc), aż po ostatnim linieniu zyskuje pełne skrzydła.

```callout
kind: definicja
title: 'Jak odróżnić przeobrażenie zupełne od niezupełnego?'
text: 'Kluczowe jest jedno stadium: **poczwarka**. Jeśli w rozwoju owada występuje nieruchoma poczwarka, w której larwa całkowicie przebudowuje ciało (jak gąsienica w motyla) – to **przeobrażenie zupełne**. Jeśli poczwarki **nie ma**, a larwa z każdym linieniem coraz bardziej przypomina dorosłego (jak u pasikonika czy ważki) – to **przeobrażenie niezupełne**.'
```

## Znaczenie owadów w przyrodzie i dla człowieka

Gdyby pewnego dnia wszystkie owady zniknęły z powierzchni Ziemi, przyroda i rolnictwo załamałyby się w bardzo krótkim czasie. Rola owadów ma dwie strony – ogromną pozytywną oraz mniejszą, ale odczuwalną stronę negatywną.

### Dlaczego przyroda i człowiek nie mogą bez nich żyć?

- **Zapylanie roślin kwiatowych i uprawnych.** To najważniejsza przysługa, jaką oddają nam owady. **Pszczoły miodne, dzikie pszczoły (np. murarki), trzmiele, motyle i bzygi (muchówki przypominające z wyglądu osy)**, szukając nektaru i pyłku, przenoszą pyłek z kwiatu na kwiat. Bez nich zniknęłaby ogromna część owoców, warzyw i nasion – od jabłek, gruszek, czereśni i truskawek po ogórki, dynie, słonecznik i rzepak!
- **Produkcja miodu, wosku i jedwabiu.** Pszczoły miodne dostarczają nam miodu, wosku pszczelego (używanego w kosmetykach i świecach) oraz propolisu. Z kolei gąsienice **jedwabnika morwowego** przędą kokony ze szlachetnej, wytrzymałej nici, z której człowiek wytwarza naturalny **jedwab**.
- **Rozkład martwych szczątków i użyźnianie gleby.** **Żuki gnojowe**, **grabarze** oraz larwy wielu chrząszczy i muchówek działają jak ekipa sprzątająca: rozkładają odchody, opadłe liście i martwe ciała zwierząt, zwracając cenne sole mineralne z powrotem do gleby.
- **Naturalni sprzymierzeńcy w walce ze szkodnikami.** Drapieżne owady pomagają ograniczać liczebność szkodników roślin bez użycia chemii. Jedna **biedronka** (a zwłaszcza jej drapieżna larwa!) potrafi zjeść kilkadziesiąt **mszyc** dziennie! Podobną pracę wykonują larwy złotooków i ważki polujące na komary.
- **Kluczowe ogniwo łańcuchów pokarmowych.** Owady są podstawowym źródłem białka dla niezliczonych ptaków (jaskółek, jerzyków, sikorek), płazów (żab, ropuch), gadów (jaszczurek), ryb słodkowodnych oraz nietoperzy.

### Kiedy owady sprawiają człowiekowi kłopoty?

- **Szkodniki upraw, lasów i zapasów domowych.** Kiedy na jednym wielkim polu rośnie wyłącznie jeden gatunek rośliny, żywiące się nim owady potrafią rozmnożyć się masowo. **Stonka ziemniaczana** (dorosłe i larwy) obgryza liście ziemniaków, **mszyce** wysysają soki z pędów roślin uprawnych i ozdobnych, a **kornik drukarz** drąży korytarze pod korą osłabionych świerków, przyczyniając się do zamierania drzew. W domach szkodnikami zapasów bywają mole spożywcze i wołki zbożowe.
- **Przenoszenie chorób i pasożytnictwo.** W strefie tropikalnej samice komarów widliszków przenoszą pierwotniaki wywołujące groźną **malarię**. W naszym klimacie **muchy** siadające na odchodach i odpadkach mogą przenosić na swoich odnóżach bakterie wywołujące zatrucia pokarmowe. Z kolei **pchły** i **wszy** są uciążliwymi pasożytami zewnętrznymi żywiącymi się krwią.

```callout
kind: uwaga
title: 'Mały gest dla zapylaczy robi wielką różnicę'
text: 'Liczba dzikich owadów zapylających na świecie spada z powodu stosowania chemicznych oprysków w czasie kwitnienia roślin i zamieniania kolorowych łąk w krótko koszone trawniki. Jak można im pomóc? Warto wysiewać rośliny miododajne (np. lawendę, macierzankę, facelię), zostawiać fragment nieskoszonej łąki i wystawiać w upalne dni płytkie poidełko z wodą i kamykami, na których pszczoły mogą bezpiecznie usiąść.'
```

## Poćwicz przystosowania i rozwój owadów

```match
title: 'Połącz owada z jego aparatem gębowym lub typem odnóży i zadaniem'
pairs:
  - { left: 'motyl (np. paź królowej)', right: 'aparat ssący – długa, zwijana rurka do picia nektaru' }
  - { left: 'komar (samica)', right: 'aparat kłująco-ssący – przebija skórę i wysysa krew' }
  - { left: 'mucha domowa', right: 'aparat liżący – gąbczasta poduszeczka zwilżająca i zlizująca pokarm' }
  - { left: 'pływak żółtobrzeżek', right: 'odnóża pływne – spłaszczone i owłosione, działają jak wiosła' }
  - { left: 'turkuć podjadek', right: 'odnóża grzebne – szerokie, zębate łopatki do kopania w ziemi' }
  - { left: 'modliszka', right: 'odnóża chwytne – składane z kolcami do błyskawicznego łapania ofiar' }
```

```order
task: 'Ułóż we właściwej kolejności etapy przeobrażenia zupełnego motyla – od początku rozwoju do dorosłego owada.'
items:
  - 'jajo złożone przez samicę na liściu rośliny żywicielskiej'
  - 'larwa (gąsienica) intensywnie ogryzająca liście i kilkakrotnie liniejąca'
  - 'nieruchoma poczwarka, w której wnętrzu ciało przechodzi gruntowną przebudowę'
  - 'owad dorosły (motyl) ze skrzydłami i ssącym aparatem gębowym'
```

```reveal
title: 'Zagadka biologiczna 1 – dlaczego gąsienica i motyl nie walczą o obiad?'
prompt: 'Na jednym krzaku kapusty żerują dziesiątki gąsienic bielinka kapustnika, a tuż nad nimi latają dorosłe motyle tego samego gatunku. Wyjaśnij, w jaki sposób budowa aparatu gębowego i przeobrażenie zupełne sprawiają, że dorosłe motyle i ich larwy nie konkurują ze sobą o pokarm.'
hint: 'Porównaj rodzaj pokarmu oraz typ aparatu gębowego u gąsienicy i u dorosłego motyla.'
answer: 'Gąsienica ma **aparat gębowy gryzący** i żywi się stałym pokarmem – liśćmi kapusty. Podczas stadium **poczwarki** jej ciało ulega przebudowie, więc dorosły motyl ma już **aparat gębowy ssący** (zwijaną trąbkę) i pije wyłącznie płynny nektar z kwiatów. Dzięki temu młode pokolenie i dorosłe owady korzystają z zupełnie innych źródeł pokarmu i nie odbierają sobie jedzenia.'
```

```reveal
title: 'Zagadka biologiczna 2 – świat bez owadów'
prompt: 'Wyobraź sobie, że z pobliskiego sadu jabłoniowego i łąki na jedno lato znikają wszystkie owady. Podaj **dwa konkretne skutki** tej sytuacji – jeden dla roślin i ludzi, a drugi dla innych zwierząt żyjących w okolicy.'
hint: 'Pomyśl o tym, co dzieje się z kwiatami jabłoni wiosną oraz czym karmią pisklęta ptaki śpiewające.'
answer: '1. **Skutek dla roślin i ludzi:** brak owadów zapylających (pszczół, trzmieli, bzygów) sprawiłby, że większość kwiatów jabłoni i roślin łąkowych nie zostałaby zapylona – w sadzie prawie nie wyrosłyby owoce, a rośliny nie wytworzyłyby nasion. 2. **Skutek dla innych zwierząt:** ptaki owadożerne (np. sikorki, jaskółki), żaby, jaszczurki i nietoperze straciłyby główne źródło pokarmu, co doprowadziłoby do ich głodu i gwałtownego spadku liczebności. (Dodatkowo na łące wolniej rozkładałyby się martwe szczątki i odchody.)'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o owady – mistrzów przystosowań'
questions:
  - question: 'Który zestaw cech występuje u **typowego owada** i pozwala odróżnić go od pajęczaków oraz skorupiaków?'
    options:
      - text: 'Głowotułów i odwłok, 4 pary odnóży oraz brak czułków.'
        feedback: 'To opis pajęczaka (np. pająka lub kleszcza), nie owada.'
      - text: 'Głowa, tułów i odwłok, 3 pary odnóży na tułowiu oraz 1 para czułków na głowie.'
        correct: true
      - text: 'Głowotułów i odwłok, 5 par odnóży krocznych oraz 2 pary czułków.'
        feedback: 'Taki plan budowy mają duże skorupiaki, takie jak rak czy krab.'
      - text: 'Ciało złożone z kilkudziesięciu pierścieni i całkowity brak odnóży.'
        feedback: 'To opis pierścienicy, np. dżdżownicy.'
    explanation: 'Każdy owad ma 3 wyraźne części ciała (głowę, tułów i odwłok), 6 nóg wyrastających z tułowia oraz 1 parę czułków na głowie.'
  - question: 'Dlaczego układ oddechowy zbudowany z **tchawek** jest ogromną zaletą dla latających owadów?'
    options:
      - text: 'Pozwala owadom oddychać wyłącznie pod wodą bez wypływania na powierzchnię.'
        feedback: 'Tchawki są przystosowaniem do pobierania tlenu z powietrza atmosferycznego; wodne owady (jak pływak) muszą nabierać powietrze przy powierzchni.'
      - text: 'Sprawia, że owady mogą osiągać rozmiary większe niż kręgowce lądowe.'
        feedback: 'Jest dokładnie odwrotnie – dyfuzja tlenu przez tchawki działa sprawnie tylko na małych odległościach, co ogranicza maksymalny rozmiar owadów.'
      - text: 'Doprowadza tlen z powietrza bezpośrednio do komórek mięśni bez pośrednictwa krwi, umożliwiając błyskawiczną pracę skrzydeł.'
        correct: true
      - text: 'Chroni owada przed wysychaniem dzięki grubej warstwie wosku na skórze.'
        feedback: 'Przed utratą wody chroni oskórek chitynowy z warstwą wosku, nie tchawki.'
    explanation: 'Rozgałęzione tchawki dostarczają tlen wprost do pracujących komórek mięśniowych, więc mięśnie skrzydeł mogą kurczyć się nawet setki razy na sekundę.'
  - question: 'Które dopasowanie owada, typu narządu i jego funkcji jest **poprawne**?'
    options:
      - text: 'Pszczoła miodna – aparat gryząco-liżący (ugniatanie wosku i zlizywanie nektaru) oraz tylne odnóża zbierające pyłek.'
        correct: true
      - text: 'Motyl – aparat gryzący do odcinania liści oraz odnóża grzebne do kopania tuneli.'
        feedback: 'Aparat gryzący ma gąsienica, ale dorosły motyl ma aparat ssący (trąbkę) i nie kopie tuneli w ziemi.'
      - text: 'Pasikonik – aparat kłująco-ssący do picia krwi oraz odnóża pływne.'
        feedback: 'Pasikonik ma aparat gryzący (je rośliny lub drobne owady) i tylne odnóża skoczne.'
      - text: 'Chrząszcz biegacz – aparat liżący i całkowity brak odnóży krocznych.'
        feedback: 'Biegacz ma mocny aparat gryzący i 6 szybkich odnóży bieżnych.'
    explanation: 'Pszczoła miodna używa żuwaczek do formowania plastrów wosku, języczka do picia nektaru, a szczoteczek i koszyczków na tylnych odnóżach do przenoszenia pyłku.'
  - question: 'Czym różni się **przeobrażenie zupełne** (np. u motyla i chrząszcza) od **przeobrażenia niezupełnego** (np. u pasikonika i ważki)?'
    options:
      - text: 'W przeobrażeniu zupełnym owad w ogóle nie przechodzi stadium larwy.'
        feedback: 'W obu rodzajach przeobrażenia występuje stadium larwy – u motyla to gąsienica.'
      - text: 'W przeobrażeniu niezupełnym dorosły owad nigdy nie ma skrzydeł ani czułków.'
        feedback: 'Dorosłe pasikoniki i ważki mają świetnie rozwinięte skrzydła i parę czułków.'
      - text: 'Przeobrażenie zupełne zachodzi wyłącznie w wodzie, a niezupełne wyłącznie na lądzie.'
        feedback: 'To nieprawda: np. ważka rozwija się z przeobrażeniem niezupełnym w wodzie, a motyl z przeobrażeniem zupełnym na lądzie.'
      - text: 'W przeobrażeniu zupełnym występuje nieruchome stadium poczwarki, w którym ciało larwy ulega przebudowie, a w niezupełnym poczwarki nie ma.'
        correct: true
    explanation: 'Przeobrażenie zupełne to cykl jajo → larwa → poczwarka → dorosły; w niezupełnym nie ma poczwarki (jajo → larwa → dorosły).'
  - question: 'Zaznacz **wszystkie** prawdziwe zdania o znaczeniu owadów w przyrodzie i dla człowieka.'
    multiple: true
    options:
      - text: 'Pszczoły, trzmiele i motyle zapylają większość roślin kwiatowych i uprawnych, umożliwiając powstawanie owoców i nasion.'
        correct: true
      - text: 'Wszystkie owady występujące w ogrodzie są szkodnikami, dlatego należy je całkowicie zwalczać opryskami.'
        feedback: 'Większość owadów w ogrodzie jest pożyteczna – zapyla rośliny (pszczoły, trzmiele), zjada mszyce (biedronki) lub rozkłada szczątki.'
      - text: 'Biedronki i ich larwy pomagają rolnikom oraz ogrodnikom, ponieważ zjadają szkodliwe mszyce.'
        correct: true
      - text: 'Niektóre gatunki owadów wyrządzają szkody (np. stonka ziemniaczana i kornik drukarz) albo przenoszą choroby (np. tropikalne komary przenoszące malarię).'
        correct: true
    explanation: 'Owady odgrywają kluczową, pozytywną rolę jako zapylacze, reducenci, sprzymierzeńcy w zwalczaniu szkodników i producenci miodu czy jedwabiu, choć część gatunków to szkodniki lub przenosiciele chorób.'
```

## Podsumowanie

- **Owady** to najliczniejsza grupa zwierząt na Ziemi (ponad milion gatunków) – opanowały lądy, wody słodkie i powietrze.
- Ciało owada składa się z **3 części (głowy, tułowia i odwłoka)**; na głowie znajduje się **1 para czułków**, oczy złożone i wyspecjalizowany aparat gębowy, a na tułowiu **3 pary odnóży (6 nóg)** i najczęściej **2 pary skrzydeł**.
- Swój sukces owady zawdzięczają **skrzydłom**, sieci **tchawek** dostarczających tlen prosto do mięśni, wodoszczelnemu **oskórkowi chitynowemu z warstwą wosku** oraz ogromnej różnorodności **aparatów gębowych i odnóży**.
- Owady rozwijają się przez **przeobrażenie zupełne** (z udziałem poczwarki – larwa i dorosły nie konkurują o pokarm) albo **niezupełne** (bez stadium poczwarki).
- Są niezastąpione jako **zapylacze roślin**, producenci miodu, wosku i jedwabiu, „ekipa sprzątająca” rozkładająca szczątki oraz drapieżniki zjadające szkodniki, choć część gatunków niszczy uprawy i lasy lub przenosi choroby.
