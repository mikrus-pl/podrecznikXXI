---
title: "Pierścienice: skąposzczety i pijawki w glebie i wodzie"
requirements: ["II.6.4.a", "II.6.4.c"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega wspólny plan budowy pierścienic (segmentacja, hydrauliczny szkielet, zamknięty układ krwionośny i oddychanie skórą),'
  - 'opiszesz przystosowania dżdżownicy ziemnej do drążenia gleby oraz pijawki lekarskiej do życia w wodzie i pasożytnictwa zewnętrznego,'
  - 'porównasz budowę i tryb życia skąposzczetów oraz pijawek,'
  - 'uzasadnisz ogromne znaczenie dżdżownic i pijawek w przyrodzie oraz dla człowieka.'
keywords: [pierścienice, segmenty, szkielet hydrauliczny, zamknięty układ krwionośny, skąposzczety, dżdżownica ziemna, śluz, szczecinki, siodełko, pijawki, pijawka lekarska, pijawka końska, przyssawki, hirudyna, hirudoterapia, próchnica, wermikompost]
---

## Zagadka deszczowego poranka

Idziesz rano do szkoły po nocnej ulewie i co chwilę musisz uważnie patrzeć pod nogi – chodnik i asfalt są pełne różowobrązowych dżdżownic. Zdarzyło Ci się kiedyś zastanawiać, dlaczego po dużym deszczu te podziemne zwierzęta masowo opuszczają bezpieczne korytarze?

Odpowiedź kryje się w sposobie oddychania! Dżdżownica nie ma ani płuc, ani skrzeli – oddycha **całą powierzchnią wilgotnej skóry**. Na co dzień powietrze wypełnia maleńkie szczeliny między grudkami ziemi, a tlen z tego powietrza rozpuszcza się w cienkiej warstwie wilgoci na skórze dżdżownicy i przenika prosto do krwi. Kiedy jednak ulewny deszcz całkowicie zalewa korytarze w glebie, woda wypiera powietrze. W stojącej wodzie szybko zaczyna brakować tlenu i dżdżownice muszą wyjść na powierzchnię, żeby się nie udusić (a mokra nawierzchnia ułatwia im też wędrówkę na nowe tereny).

Tu jednak kryje się śmiertelna pułapka: gdy zza chmur wyjdzie słońce, beton błyskawicznie wysycha. Wyschnięta skóra dżdżownicy przestaje przepuszczać tlen – i zwierzę w ciągu kilkunastu minut ginie z uduszenia. Dlatego jeśli widzisz żywą dżdżownicę na wysychającym chodniku, warto delikatnie przenieść ją na wilgotną trawę!

## Wspólny plan budowy pierścienic – żywa hydraulika

Dżdżownica ziemna oraz wodna pijawka lekarska należą do jednego typu bezkręgowców – **pierścienic**. Z zewnątrz wyglądają różnie, ale łączy je genialny, wspólny plan budowy.

```recap
title: 'Przypomnienie: jak rozpoznać pierścienicę w terenie?'
prompt: 'Pamiętasz różnicę między dżdżownicą a ślimakiem nagim albo nicieniem? Rozwiń kartę, aby szybko odświeżyć cechy rozpoznawcze.'
tabs:
  - label: 'Ciało z pierścieni bez nóg'
    text: '**Pierścienice** nie mają żadnych stawowych odnóży ani muszli, ale ich ciało składa się z dziesiątków wyraźnych **pierścieni (segmentów)**. Tym odróżnisz je od gładkich nicieni i niesegmentowanych ślimaków nagich.'
    link: /lekcja/pp2025-sp-6-biologia/bezkregowce-rozpoznawanie
    linkLabel: 'Wróć do lekcji: Bezkręgowce wokół nas'
```

Co mają wspólnego wszystkie pierścienice, które dziś poznasz?

- **Ciało podzielone na liczne, podobne pierścienie (segmenty).** Te pierścienie wyraźnie widać z zewnątrz jak fałdy miękkiej harmonijki. U skąposzczetów (takich jak dżdżownica) także wnętrze ciała jest podzielone cienkimi poprzecznymi przegrodami na kilkadziesiąt komór wypełnionych płynem!
- **Hydrauliczny szkielet.** Pierścienice nie mają kości ani twardego pancerza. Skąd więc biorą siłę, żeby przepychać się przez zbitą ziemię lub zwinnie pływać? Wnętrze ciała (u dżdżownicy – każda komora w segmencie) wypełnia nieściśliwy płyn lub sprężyste tkanki, otoczone dwiema warstwami mięśni: **okrężnymi** i **podłużnymi**. Gdy mięśnie okrężne ściskają segment, płyn ucieka wzdłuż i pierścień staje się **cienki oraz długi**. Gdy kurczą się mięśnie podłużne, pierścień robi się **gruby i krótki**! Dzięki segmentacji dżdżownica może jednocześnie wydłużać przód ciała i pogrubiać tył – jak świetnie zsynchronizowana maszyna hydrauliczna!
- **Zamknięty układ krwionośny.** W przeciwieństwie do płazińców i nicieni, pierścienice mają **krew** płynącą bez przerwy w zamkniętej sieci naczyń krwionośnych (napędzają ją tętniące, grubsze naczynia w przedniej części ciała). Dlaczego to taki przełom? Bo krew odbiera tlen spod wilgotnej skóry i błyskawicznie rozwozi go do wszystkich, nawet najgłębszych mięśni – dlatego pierścienice mogą mieć grube, umięśnione ciało!
- **Oddychanie całą powierzchnią wilgotnej skóry.** Pod cieniutkim nabłonkiem biegnie gęsta sieć drobnych naczyń włosowatych – gaz przenika tu z wilgotnej powierzchni prosto do krwi.

```scene
model: biologia/pierscienice-budowa-i-ruch
title: 'Jak pełza dżdżownica?'
caption: 'Dżdżownica ziemna z boku w tunelu w glebie, przód po lewej. Wysunięte szczecinki zaznaczono jasną zielenią. Naprawdę ciało ma ok. 150 pierścieni, na rysunku jest ich 32; tempo ruchu umowne.'
height: 500
markers: false
start: steps
params: { zwierze: dzdzownica }
controls:
  - { id: chwila, label: Chwila fali skurczów, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
steps:
  - title: 'Ciało z pierścieni'
    text: '**Dżdżownica ziemna** w tunelu w glebie, przód po lewej. Ciało składa się z wielu podobnych **pierścieni (segmentów)**.'
    state: { chwila: 0, koniec: false }
    focus: segmenty
  - title: 'Zaostrzony przód i siodełko'
    text: 'Przód ciała jest zwężony i zaostrzony – działa jak klin, który rozpycha grudki gleby. Jaśniejsze, gładkie zgrubienie nieco dalej to **siodełko**.'
    state: { chwila: 0, koniec: false }
    focus: siodelko
  - title: 'Dwie warstwy mięśni'
    text: 'Pod rysunkiem są zbliżenia jednego segmentu. Gdy kurczą się **mięśnie okrężne**, płyn w segmencie przesuwa się wzdłuż ciała i segment staje się cienki i długi. Gdy kurczą się **mięśnie podłużne**, segment robi się gruby i krótki.'
    state: { chwila: 0, koniec: false }
  - title: 'Zakotwiczenie tyłu'
    text: 'Tylne segmenty są grube i krótkie: wypełniają tunel, a ich **szczecinki** wbijają się w ściankę. Przednie segmenty są cienkie i długie, więc przód wsuwa się dalej w tunel.'
    state: { chwila: 0, koniec: false }
    focus: szczecinki
  - title: 'Zakotwiczenie przodu'
    text: 'Teraz grube i krótkie są przednie segmenty – ich szczecinki trzymają ściankę tunelu. Za nimi kolejne segmenty skracają się i podciągają tył ciała do przodu.'
    state: { chwila: 0.5, koniec: false }
  - title: 'Fala skurczów'
    text: 'Naciśnij **Pełzaj**. Fala skurczów biegnie od przodu ku tyłowi ciała. Porównaj położenie przodu z kreską „start” i z kamykami w glebie.'
    state: { chwila: 0, koniec: false }
  - title: 'Twoja kolej'
    text: 'Zatrzymaj ruch przyciskiem w dowolnej chwili albo przesuń suwak **Chwila fali skurczów**. Wskaż segmenty, które trzymają się tunelu. Są cienkie czy grube?'
    state: { chwila: 0.25, koniec: false }
parts:
  - id: segmenty
    name: Pierścienie (segmenty)
    text: 'Liczne, podobne pierścienie. Każdy ma własną komorę z płynem i własne mięśnie, więc może być w tej samej chwili cienki albo gruby niezależnie od sąsiadów.'
  - id: przod
    name: Zaostrzony przód
    text: 'Zwężony przedni koniec działa jak klin i rozpycha grudki gleby. Na spodzie pierwszego segmentu leży otwór gębowy.'
  - id: siodelko
    name: Siodełko
    text: 'Jaśniejsze, gładkie zgrubienie obejmujące kilka segmentów. Wydziela śluzową mufkę, z której powstaje kokon na jaja.'
  - id: szczecinki
    name: Szczecinki
    text: 'Po kilka krótkich, sztywnych szczecinek na prawie każdym segmencie. Wysunięte z grubego segmentu wbijają się w ściankę tunelu i nie pozwalają ciału się cofnąć.'
  - id: miesnie-okrezne
    name: Mięśnie okrężne
    text: 'Opasują segment. Gdy się kurczą, ściskają płyn w segmencie – segment staje się cienki i długi.'
  - id: miesnie-podluzne
    name: Mięśnie podłużne
    text: 'Biegną wzdłuż ciała. Gdy się kurczą, segment staje się gruby i krótki i wypełnia tunel.'
```

```steps
title: 'Jak dżdżownica pełza bez ani jednej nogi?'
steps:
  - icon: '⚓'
    title: 'Zakotwiczenie tyłu'
    text: 'Tylne segmenty ciała pęcznieją, a drobne, sztywne **szczecinki** wbijają się w ścianki ziemnego tunelu – ciało nie może się cofnąć.'
  - icon: '➡️'
    title: 'Wydłużenie przodu'
    text: 'W przednich segmentach kurczą się mięśnie okrężne – naciskają na płyn wewnątrz komór, więc zaostrzony przód ciała staje się cienki, długi i wsuwa się do przodu.'
  - icon: '📌'
    title: 'Zakotwiczenie przodu'
    text: 'Teraz przednie segmenty grubieją i wbijają swoje szczecinki w glebę, mocno trzymając zdobytą pozycję.'
  - icon: '🐛'
    title: 'Podciągnięcie tyłu'
    text: 'Kurczą się mięśnie podłużne i jak harmonijka podciągają resztę ciała do przodu. Fala takich skurczów przesuwa dżdżownicę płynnie metr po metrze!'
done: 'Hydraulika w akcji – zero kości, maksimum siły!'
```

Wróć jeszcze do zamkniętego układu krwionośnego i sprawdź, dlaczego pozwala pierścienicom mieć grube ciało.

```scene
model: biologia/tlen-a-grubosc-ciala
title: 'Krew rozwozi tlen w głąb ciała'
caption: 'Model: przekrój ciała zbudowanego zawsze z 90 komórek. Tlen wnika przez powierzchnię ciała i dociera na niewielką głębokość; naczynia krwionośne niosą go dalej. Zasięg tlenu, wielkość komórek i układ naczyń są umowne.'
height: 480
start: steps
controls:
  - { id: grubosc, label: Grubość ciała, type: slider, min: 1, max: 10, step: 1, value: 10 }
  - { id: krew, label: Układ krwionośny, type: toggle, value: false }
steps:
  - title: 'Grube ciało bez krwi'
    text: 'Przekrój obłego, grubego ciała – takiego jak u dżdżownicy. Bez krwi tlen z powierzchni ciała nie sięga do środka: 31 z 90 komórek zostaje bez tlenu.'
    state: { grubosc: 10, krew: false }
  - title: 'Naczynia krwionośne'
    text: 'Teraz w ciele płynie krew w zamkniętych **naczyniach krwionośnych**. Krew odbiera tlen tuż pod skórą i rozwozi go w głąb ciała, do komórek leżących przy naczyniach.'
    state: { grubosc: 10, krew: true }
    focus: naczynia
  - title: 'Tlen w całym ciele'
    text: 'Z krwią tlen dostają wszystkie 90 komórek. Dlatego pierścienice mogą mieć grube, umięśnione ciało, a płazińce bez krwi muszą być płaskie.'
    state: { grubosc: 10, krew: true }
    focus: licznik
  - title: 'Twoja kolej'
    text: 'Włączaj i wyłączaj **Układ krwionośny** przy różnych grubościach ciała. Przy których grubościach krew nie zmienia wyniku?'
    state: { grubosc: 10, krew: false }
parts:
  - id: powierzchnia
    name: Powierzchnia ciała
    text: 'Wilgotna skóra. Tlen z otoczenia rozpuszcza się w warstwie wilgoci i przenika do ciała.'
  - id: zasieg
    name: Zasięg tlenu
    text: 'Głębokość, na jaką tlen dociera od powierzchni ciała bez pomocy krwi.'
  - id: komorki
    name: Komórki ciała
    text: 'Niebieskie mają tlen, szare – nie. Liczba komórek jest zawsze ta sama.'
  - id: naczynia
    name: Naczynia krwionośne
    text: 'Zamknięta sieć naczyń. Krew odbiera tlen pod skórą i rozwozi go do komórek w głębi ciała. Widać je po włączeniu układu krwionośnego.'
  - id: licznik
    name: Wynik
    text: 'Ile z 90 komórek dostaje tlen przy wybranej grubości ciała.'
```

## Skąposzczety – podziemni inżynierowie na przykładzie dżdżownicy ziemnej

**Skąposzczety** to gromada pierścienic, której najbardziej znanym przedstawicielem jest **dżdżownica ziemna** (*Lumbricus terrestris*). Żyje w wilgotnej, żyznej glebie – na łąkach, w ogrodach, parkach i lasach liściastych. Odżywia się martwymi, rozkładającymi się szczątkami roślinnymi (opadłymi liśćmi, kawałkami korzeni), które wciąga nocą do swoich norek i połyka wraz z grudkami ziemi.

Każdy detal w budowie dżdżownicy odpowiada precyzyjnie jej podziemnemu trybowi życia:

- **Wydłużone, obłe ciało zaostrzone z przodu.** Zwężony przedni koniec działa jak gładki klin – ułatwia rozpychanie grudek gleby i przeciskanie się przez wąskie szczeliny. A gdy ziemia jest zbyt twarda, dżdżownica po prostu zjada ją przed sobą i przepuszcza przez przewód pokarmowy!
- **Obfity śluz na skórze.** Komórki gruczołowe w skórze bez przerwy wydzielają śliski śluz. Pełni on **dwie funkcje naraz**: działa jak naturalny smar zmniejszający tarcie o ostre ziarenka piasku w tunelu (oraz skleja ściany korytarza, żeby się nie zawaliły!) i **utrzymuje skórę wilgotną**, bez czego dżdżownica nie mogłaby oddychać!
- **Drobne szczecinki na niemal każdym segmencie.** Na spodniej i bocznej stronie prawie każdego pierścienia wyrasta po kilka krótkich, sztywnych, chitynowych włosków – **szczecinek**. Jest ich niewiele na jednym segmencie, dlatego całą grupę nazwano właśnie *skąposzczetami*! Nie zobaczysz ich dobrze gołym okiem, ale gdyby delikatnie przesunąć palcem po dżdżownicy od tyłu ku przodowi, wyczujesz lekką szorstkość. Dlaczego tam są? Działają jak **raki wspinaczkowe** – podczas pełzania blokują cofanie się ciała i nie pozwalają ptakowi łatwo wyciągnąć dżdżownicy z norki!
- **Siodełko.** W przedniej części ciała dorosłej dżdżownicy znajduje się wyraźne, jaśniejsze, gładkie zgrubienie obejmujące kilka segmentów – **siodełko**. Choć dżdżownice są obojnakami (każdy osobnik ma narządy męskie i żeńskie), do rozmnażania łączą się w pary, wymieniając komórki rozrodcze. Później siodełko wydziela ochronną mufkę ze śluzu, która zsuwa się przez przód ciała, zabiera zapłodnione jaja i zamyka się w mocny **kokon** chroniący młode przed wysychaniem i drapieżnikami!

## Pijawki – mistrzowie pływania i cierpliwego głodowania

Drugą ważną grupą pierścienic są **pijawki**. Zamieszkują głównie **wody słodkie** – zarośnięte stawy, jeziora, starorzecza i wolno płynące rzeki (w wilgotnych lasach tropikalnych spotyka się także pijawki lądowe).

Wiele gatunków, z najsłynniejszą **pijawką lekarską** (*Hirudo medicinalis*) na czele, to **pasożyty zewnętrzne** żywiące się krwią kręgowców – ryb, płazów, ptaków wodnych, a także ssaków i ludzi. Warto jednak obalić popularny mit: nie wszystkie pijawki piją krew! W polskich stawach bardzo pospolita jest duża, ciemna **pijawka końska**, która mimo budzącej respekt nazwy jest **drapieżnikiem** – nie atakuje koni ani ludzi, lecz poluje na ślimaki, kijanki, larwy owadów i mniejsze pierścienice!

```scene
model: biologia/pierscienice-budowa-i-ruch
title: 'Pijawka lekarska: przyssawki i kroczenie'
caption: 'U góry pijawka widziana z góry (przednia przyssawka leży na spodzie ciała, dlatego narysowano ją przerywaną linią), u dołu – z boku na dnie zbiornika. Przyssawkę przyczepioną do dna zaznaczono jasną zielenią. Tempo ruchu umowne.'
height: 500
markers: false
start: steps
controls:
  - id: zwierze
    label: Zwierzę
    type: choice
    value: pijawka
    options:
      - { value: pijawka, label: pijawka lekarska }
      - { value: dzdzownica, label: dżdżownica ziemna }
steps:
  - title: 'Spłaszczone ciało'
    text: 'U góry **pijawka lekarska** widziana z góry: wydłużone, **spłaszczone** ciało z wielu drobnych pierścieni, z rdzawymi pasami na grzbiecie.'
    state: { zwierze: pijawka, koniec: false }
    focus: cialo-pijawki
  - title: 'Bez szczecinek'
    text: 'Na ciele pijawki nie ma **szczecinek**. W wodzie stawiałyby opór, a przy przyczepianiu do gładkiej skóry ofiary by przeszkadzały. Porównaj z dżdżownicą w menu **Zwierzę**.'
    state: { zwierze: pijawka, koniec: false }
  - title: 'Dwie przyssawki'
    text: 'Na końcach ciała są dwie **przyssawki**. **Tylna** jest większa – nią pijawka mocno się kotwiczy. W głębi mniejszej, **przedniej** leży otwór gębowy z trzema szczękami.'
    state: { zwierze: pijawka, koniec: false }
  - title: 'Krok: przód do przodu'
    text: 'Naciśnij **Krocz** i obserwuj widok z boku. Tylna przyssawka trzyma dno, a ciało wyciąga się do przodu.'
    state: { zwierze: pijawka, koniec: false }
  - title: 'Krok: tył do przodu'
    text: 'Przednia przyssawka przysysa się do dna, a tylna się odrywa. Ciało kurczy się w pętlę i tylna przyssawka staje tuż za przednią. Przyssawki trzymają na zmianę.'
    state: { zwierze: pijawka, koniec: true }
  - title: 'Twoja kolej'
    text: 'Naciśnij **Krocz** i zatrzymaj ruch, gdy ciało jest wygięte w pętlę. Która przyssawka trzyma wtedy dno? Co trzyma podłoże u pełzającej dżdżownicy?'
    state: { zwierze: pijawka, koniec: false }
parts:
  - id: cialo-pijawki
    name: Spłaszczone ciało
    text: 'Wydłużone, spłaszczone grzbietobrzusznie, z wielu drobnych pierścieni, bez szczecinek. Giętkie jak wstęga – ułatwia faliste pływanie i przyleganie do skóry żywiciela.'
  - id: przyssawka-przednia
    name: Przednia przyssawka
    text: 'Mniejsza, na przednim końcu ciała. W jej głębi leży otwór gębowy z trzema drobnymi szczękami do nacinania skóry.'
  - id: przyssawka-tylna
    name: Tylna przyssawka
    text: 'Większa, na tylnym końcu ciała. Służy do mocnego przyczepienia się do rośliny, dna albo ciała żywiciela.'
```

Przyjrzyj się genialnym przystosowaniom **pijawki lekarskiej** do życia w wodzie i pasożytnictwa zewnętrznego:

- **Ciało spłaszczone grzbietobrzusznie.** W przeciwieństwie do walcowatej dżdżownicy, pijawka jest wyraźnie spłaszczona (w przekroju owalna). Dlaczego? Taki kształt zamienia całe ciało w giętką wstęgę, dzięki której pijawka sprawnie i szybko pływa falistym ruchem w wodzie. Po przyczepieniu ściśle przylega też do skóry żywiciela, więc prąd wody ani ruch zwierzęcia nie zdołają jej łatwo strząsnąć!
- **Całkowity brak szczecinek.** Szczecinki przydają się do zapierania o ziemię, ale w wodzie stawiałyby opór podczas pływania i przeszkadzały w przywieraniu do gładkiej skóry ofiary. Pijawki całkowicie je utraciły.
- **Dwie mocne przyssawki (przednia i tylna).** Na obu końcach ciała znajdują się silnie umięśnione przyssawki. **Tylna przyssawka** jest większa i służy do pewnego zakotwiczenia na roślinie wodnej lub na ciele żywiciela; w połączeniu z przednią pozwala pijawce „kroczyć” po dnie jak gąsienica (przyssawka przednia → podciągnięcie ciała → przyssawka tylna!). W głębi **przedniej przyssawki** leży otwór gębowy wyposażony w trzy drobne szczęki z mikroskopijnymi ząbkami – pijawka nacina nimi skórę jak miniaturową piłką, wpuszczając jednocześnie substancje znieczulające, więc ukłucie bywa niemal bezbolesne!
- **Produkcja hirudyny.** Gruczoły ślinowe pijawki lekarskiej wytwarzają **hirudynę** – niezwykłą substancję **zapobiegającą krzepnięciu krwi**. Dlaczego hirudyna jest dla pijawki sprawą życia i śmierci? Normalnie po skaleczeniu krew kręgowca krzepnie w ciągu kilku minut, tworząc korek (skrzep) zamykający ranę. Bez hirudyny rana zamknęłaby się, zanim pijawka zdążyłaby się najeść, a wypita krew zamieniłaby się w jej przewodzie pokarmowym w twardy, niestrawny czop! Dzięki hirudynie krew pozostaje płynna, więc pijawka potrafi wypić jednorazowo kilka razy więcej krwi, niż sama waży. Zapas magazynuje w rozciągliwych bocznych kieszeniach jelita – dzięki temu potrafi **obywać się bez kolejnego posiłku nawet przez pół roku lub dłużej**!

```callout
kind: definicja
title: 'Hirudyna'
text: 'Substancja wytwarzana przez gruczoły ślinowe pijawek żywiących się krwią (np. pijawki lekarskiej), która **hamuje krzepnięcie krwi**. Pozwala pijawce sprawnie pobierać płynną krew i przechowywać ją na zapas w przewodzie pokarmowym przez wiele miesięcy.'
```

```callout
kind: ciekawostka
title: 'Pijawka końska nie boi się koni… bo ich w ogóle nie gryzie!'
text: 'W płytkich jeziorach i stawach w Polsce często można spotkać dużą, czarną lub ciemnooliwkową **pijawkę końską** (dorasta nawet do 10–15 cm!). Jej ząbki są jednak tępe i zbyt słabe, żeby przebić skórę człowieka czy konia. Jest drapieżnikiem polującym na drobne bezkręgowce wodne i nie stanowi żadnego zagrożenia dla kąpiących się osób.'
```

## Dżdżownica ziemna kontra pijawka lekarska

Choć obie są pierścienicami, zupełnie różne środowiska życia wyrzeźbiły ich ciała na dwa odmienne sposoby:

| cecha | dżdżownica ziemna (skąposzczet) | pijawka lekarska (pijawka) |
|---|---|---|
| **środowisko życia** | wilgotna gleba (ogrody, łąki, lasy) | wody słodkie (stawy, jeziora, wolne rzeki) |
| **tryb życia i pokarm** | wolno żyjąca – zjada rozkładające się szczątki roślinne (wraz z ziemią) | pasożyt zewnętrzny – wysysa krew kręgowców (inne pijawki, np. końska, są drapieżne) |
| **kształt ciała** | wydłużone, **obłe** (walcowate), zaostrzone z przodu | wydłużone, **spłaszczone grzbietobrzusznie** |
| **szczecinki** | **obecne** (po kilka drobnych na niemal każdym segmencie) | **brak** |
| **przyssawki** | **brak** | **dwie** (przednia z otworem gębowym i ząbkami oraz duża tylna) |
| **sposób poruszania się** | pełzanie falami skurczów z pomocą szczecinek i śluzu | faliste pływanie w wodzie oraz „kroczenie” po podłożu dzięki przyssawkom |
| **szczególne przystosowanie** | obfity **śluz** (tarcie + oddychanie) i **siodełko** (kokon na jaja) | produkcja **hirudyny** (zapobiega krzepnięciu krwi) i pojemne uchyłki jelita |

## Dlaczego pierścienice są bezcenne dla przyrody i ludzi?

Gdyby jutro zniknęły wszystkie dżdżownice, rolnictwo i lasy w ciągu kilku lat stanęłyby w obliczu kryzysu! Znaczenie pierścienic w przyrodzie i dla człowieka jest ogromne:

### Dżdżownice – „podziemni rolnicy”

1. **Spulchniają i napowietrzają glebę.** Miliony korytarzy drążonych każdego dnia działają jak podziemna klimatyzacja i system drenażu: korzenie roślin otrzymują tlen niezbędny do oddychania, a deszczówka wsiąka głęboko w ziemię zamiast spływać bezużytecznie po powierzchni.
2. **Tworzą żyzną próchnicę.** Dżdżownice wciągają opadłe liście w głąb gleby, rozdrabniają je, mieszają z ziemią i wydalają w postaci drobnych grudek bogatych w związki mineralne. Dzięki temu martwa materia roślinna szybko zamienia się w niezwykle urodzajną **próchnicę**. Ludzie wykorzystują tę umiejętność w domowych i ogrodowych **wermikompostownikach**, gdzie dżdżownice (np. dżdżownica kalifornijska) przerabiają kuchenne resztki roślinne na pierwszorzędny, naturalny nawóz – **wermikompost**!
3. **Karmią mieszkańców łąk i lasów.** Są niezwykle pożywnym, łatwo dostępnym pokarmem dla wielu zwierząt: ptaków (kosów, szpaków, drozdów, bocianów), ssaków (kretów, jeży, ryjówek, borsuków) oraz płazów (żab i ropuch).

### Pijawki – ogniwo wód słodkich i pomocnice chirurgów

1. **Ważna rola w ekosystemach wodnych.** Pijawki drapieżne ograniczają liczebność drobnych ślimaków i larw owadów, a same stanowią cenny pokarm dla ryb, ptaków wodnych (kaczek, czapli) i płazów.
2. **Zastosowanie w medycynie (hirudoterapia).** **Pijawka lekarska** wraca dziś na nowoczesne oddziały chirurgii! Po skomplikowanych operacjach mikrochirurgicznych – np. przyszyciu odciętego palca lub przeszczepie skóry – w drobnych naczyniach łatwo tworzą się zastoje krwi i zakrzepy, które mogą zniszczyć przyszytą tkankę. Przystawione przez lekarza pijawki delikatnie usuwają nadmiar zastanej krwi, a wprowadzana przez nie **hirudyna** i inne związki ze śliny rozszerzają naczynia i nie dopuszczają do zakrzepów, ratując krążenie! Z hirudyny wytwarza się również nowoczesne preparaty przeciwzakrzepowe (np. maści na krwiaki i obrzęki).

```callout
kind: uwaga
title: 'Pijawka lekarska pod ochroną!'
text: 'Nadmierne wyłapywanie w dawnych wiekach i niszczenie czystych stawów sprawiły, że dzika **pijawka lekarska** stała się w Polsce rzadka i jest objęta **ścisłą ochroną gatunkową**! Dlatego do zabiegów hirudoterapii wolno używać wyłącznie pijawek pochodzących ze sterylnych, certyfikowanych hodowli laboratoryjnych (każda pijawka służy tylko jednemu pacjentowi, aby wykluczyć przenoszenie zakażeń).'
```

## Poćwicz rozpoznawanie przystosowań pierścienic

```match
title: 'Połącz element budowy lub substancję pierścienic z ich rolą'
pairs:
  - { left: 'śluz na skórze dżdżownicy', right: 'zmniejsza tarcie w glebie i utrzymuje wilgoć potrzebną do oddychania skórą' }
  - { left: 'szczecinki u skąposzczetów', right: 'działają jak raki wspinaczkowe – zakotwiczają segmenty w tunelu podczas pełzania' }
  - { left: 'siodełko u dżdżownicy', right: 'wytwarza kokon chroniący zapłodnione jaja w glebie' }
  - { left: 'hirudyna w ślinie pijawki', right: 'zapobiega krzepnięciu krwi, umożliwiając długie ssanie i magazynowanie pokarmu' }
  - { left: 'dwie przyssawki pijawki', right: 'pozwalają na mocne przyczepienie do żywiciela i „kroczenie” po podłożu' }
  - { left: 'korytarze drążone przez dżdżownice', right: 'napowietrzają i spulchniają glebę oraz ułatwiają wsiąkanie wody deszczowej' }
```

```reveal
title: 'Zagadka 1 – dwie dżdżownice na chodniku'
prompt: 'Po ulewnym deszczu Kuba zauważa na chodniku przed szkołą dwie dżdżownice. Jedna leży w cieniu na mokrym poboczu, a druga została na środku nagrzanego słońcem asfaltu i powoli przestaje się ruszać. Wyjaśnij w dwóch–trzech zdaniach, dlaczego dżdżownice w ogóle wyszły z ziemi po ulewie oraz dlaczego ta na suchym, słonecznym asfalcie jest w śmiertelnym niebezpieczeństwie.'
hint: 'Pomyśl, jakim narządem oddycha dżdżownica i czego ten narząd potrzebuje, aby tlen mógł przenikać do krwi.'
answer: 'Dżdżownica oddycha **całą powierzchnią wilgotnej skóry**, pobierając tlen z powietrza obecnego między grudkami ziemi. Gdy ulewny deszcz zalewa jej podziemne korytarze, brakuje w nich powietrza, więc musi wyjść na powierzchnię, aby się nie udusić. Na słonecznym, suchym asfalcie jej skóra szybko wysycha – a przez suchą skórę tlen nie może rozpuścić się i przeniknąć do krwi, przez co dżdżownica ginie.'
```

```reveal
title: 'Zagadka 2 – dlaczego pijawka „zrezygnowała” ze szczecinek?'
prompt: 'Zarówno dżdżownica, jak i pijawka są pierścienicami. Wyjaśnij, dlaczego w toku ewolucji pijawka lekarska nie ma szczecinek i ma spłaszczone ciało, podczas gdy dżdżownica ma ciało obłe i drobne szczecinki na segmentach.'
hint: 'Porównaj środowisko i sposób poruszania się obu zwierząt: drążenie ciasnych tuneli w glebie kontra pływanie w wodzie i przyleganie do skóry żywiciela.'
answer: 'Dżdżownica drąży ciasne korytarze w glebie – obłe, zaostrzone ciało łatwo rozpycha ziemię jak klin, a szczecinki wbijają się w ściany tunelu jak raki wspinaczkowe, umożliwiając pełzanie. Pijawka lekarska żyje w wodzie i przywiera do skóry kręgowców – spłaszczone ciało ułatwia faliste pływanie i ścisłe przyleganie do ofiary. Szczecinki stawiałyby opór w wodzie i przeszkadzały w przyczepianiu, dlatego zanikły, a ich rolę przejęły dwie mocne przyssawki.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o pierścienice'
questions:
  - question: 'Dlaczego dżdżownice po ulewnym deszczu masowo wychodzą z gleby na powierzchnię?'
    options:
      - text: 'Bo lubią wygrzewać się na rozgrzanym słońcem chodniku.'
        feedback: 'Wręcz przeciwnie – słońce wysusza ich skórę i jest dla nich śmiertelnie groźne.'
      - text: 'Bo deszcz wypłukuje wszystkie liście z ziemi i szukają pożywienia na asfalcie.'
        feedback: 'Na asfalcie nie ma liści ani próchnicy – powód wyjścia na powierzchnię dotyczy oddychania.'
      - text: 'Ponieważ oddychają wilgotną skórą, a woda zalewająca korytarze wypiera powietrze z gleby, przez co pod ziemią grozi im uduszenie.'
        correct: true
      - text: 'Ponieważ ich szczecinki rozpuszczają się w mokrej glebie.'
        feedback: 'Szczecinki zbudowane są z chityny i w ogóle nie rozpuszczają się w wodzie.'
    explanation: 'Dżdżownica potrzebuje jednocześnie wilgoci na skórze i dostępu do tlenu. Zalane wodą norki szybko stają się ubogie w tlen, więc zwierzęta uciekają na powierzchnię.'
  - question: 'Który zestaw cech opisuje **wspólny plan budowy** zarówno dżdżownicy, jak i pijawki?'
    options:
      - text: 'Ciało podzielone na pierścienie (segmenty), hydrauliczny szkielet, zamknięty układ krwionośny i oddychanie wilgotną skórą.'
        correct: true
      - text: 'Obecność chitynowego pancerza, 5 par nóg krocznych i dwóch par czułków.'
        feedback: 'To cechy skorupiaków (stawonogów), nie pierścienic.'
      - text: 'Ślepo zakończony przewód pokarmowy bez odbytu i całkowity brak krwi.'
        feedback: 'Brak krwi i odbytu to cechy płazińców, a nie pierścienic.'
      - text: 'Dwuczęściowa muszla wapienna oraz brak głowy i segmentów.'
        feedback: 'To cechy małży (mięczaków).'
    explanation: 'Wszystkie pierścienice mają segmentowane ciało ze szkieletem hydraulicznym, zamknięty układ krwionośny i u form poznanych na lekcji oddychają całą wilgotną skórą.'
  - question: 'Jaką rolę pełni **siodełko** widoczne w przedniej części ciała dorosłej dżdżownicy ziemnej?'
    options:
      - text: 'Służy do rozgryzania twardych korzeni i kamyków w glebie.'
        feedback: 'Dżdżownica nie ma szczęk ani zębów w siodełku – otwór gębowy leży na samym przodzie ciała.'
      - text: 'Zastępuje płuca, gdy dżdżownica wychodzi na suchy chodnik.'
        feedback: 'Dżdżownica oddycha całą wilgotną powierzchnią skóry, a nie samym siodełkiem.'
      - text: 'Wytwarza hirudynę chroniącą przed drapieżnymi ptakami.'
        feedback: 'Hirudynę wytwarzają pasożytnicze pijawki, a nie dżdżownice.'
      - text: 'Wytwarza ochronny kokon, w którym bezpiecznie rozwijają się zapłodnione jaja.'
        correct: true
    explanation: 'Podczas rozmnażania siodełko wydziela śluzową mufkę, która zsuwa się przez przód ciała i zamyka jako wytrzymały kokon z jajami.'
  - question: 'Dlaczego **hirudyna** w ślinie pijawki lekarskiej ma tak duże znaczenie dla samej pijawki oraz dla współczesnej medycyny?'
    options:
      - text: 'Rozpuszcza twarde muszle ślimaków i przyspiesza zrastanie złamanych kości.'
        feedback: 'Hirudyna nie rozpuszcza muszli i nie działa na kości – wpływa na krew.'
      - text: 'Zapobiega krzepnięciu krwi, dzięki czemu pijawka może najeść się na zapas, a lekarze wykorzystują ją do poprawy krążenia i zapobiegania zakrzepom.'
        correct: true
      - text: 'Sprawia, że pijawka świeci w ciemnej wodzie i odstrasza drapieżne ryby.'
        feedback: 'Hirudyna nie świeci – jest bezbarwną substancją przeciwzakrzepową.'
      - text: 'Umożliwia pijawce trawienie opadłych liści i wytwarzanie wermikompostu.'
        feedback: 'Przerabianiem liści na próchnicę i wermikompost zajmują się dżdżownice, nie pijawki.'
    explanation: 'Hirudyna blokuje krzepnięcie krwi – pijawce pozwala zmagazynować płynną krew na wiele miesięcy, a w medycynie (hirudoterapii) chroni przed groźnymi zakrzepami po zabiegach mikrochirurgicznych.'
  - question: 'Zaznacz **wszystkie** prawdziwe zdania o znaczeniu i różnorodności pierścienic.'
    multiple: true
    options:
      - text: 'Wszystkie gatunki pijawek żyjące w Polsce żywią się wyłącznie ludzką krwią.'
        feedback: 'To nieprawda! W Polsce żyją także pijawki drapieżne (np. pijawka końska), które polują na drobne bezkręgowce i nie gryzą ludzi.'
      - text: 'Dżdżownice spulchniają i napowietrzają glebę oraz przyspieszają powstawanie żyznej próchnicy (także w wermikompostownikach).'
        correct: true
      - text: 'Dżdżownice stanowią ważne źródło pokarmu dla ptaków (np. kosów i szpaków), kretów, jeży oraz płazów.'
        correct: true
      - text: 'Dzika pijawka lekarska jest w Polsce objęta ochroną gatunkową, a do celów medycznych hoduje się ją w sterylnych warunkach.'
        correct: true
    explanation: 'Dżdżownice użyźniają glebę i karmią wiele zwierząt, pijawki obejmują zarówno pasożyty, jak i drapieżniki (pijawka końska), a pijawka lekarska podlega w Polsce ochronie.'
```

## Podsumowanie

- **Pierścienice** mają ciało podzielone na liczne podobne **pierścienie (segmenty)** wypełnione płynem (**szkielet hydrauliczny**), **zamknięty układ krwionośny** i oddychają całą powierzchnią **wilgotnej skóry**.
- **Skąposzczety** (np. **dżdżownica ziemna**) żyją w wilgotnej glebie i żywią się szczątkami roślinnymi. Mają obłe, zaostrzone z przodu ciało, **śluz** (zmniejsza tarcie i utrzymuje wilgoć do oddychania), **szczecinki** (zakotwiczają ciało w tunelu podczas pełzania) oraz **siodełko** (tworzy kokon na jaja).
- **Pijawki** (np. pasożytnicza **pijawka lekarska**, ale też drapieżna **pijawka końska**) żyją głównie w wodach słodkich. Pijawka lekarska ma **spłaszczone ciało**, **nie ma szczecinek**, posiada **dwie przyssawki** (przednią z ząbkami do nacinania skóry i tylną do przyczepiania) oraz wytwarza **hirudynę** hamującą krzepnięcie krwi.
- **Dżdżownice** są „podziemnymi rolnikami” – napowietrzają i spulchniają glebę, przyspieszają powstawanie żyznej **próchnicy** (wermikompost) i są ważnym pokarmem ptaków, kretów, jeży i płazów.
- **Pijawki** stanowią pokarm ryb i ptaków wodnych, a objęta ochroną **pijawka lekarska** (z hodowli laboratoryjnych) pomaga w medycynie (**hirudoterapia**, źródło hirudyny) w poprawie krążenia po zabiegach mikrochirurgicznych.
