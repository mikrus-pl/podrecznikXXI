---
title: "Płazińce i nicienie: spłaszczone i obłe ciała bez odnóży"
requirements: ["II.6.2.a", "II.6.2.b", "II.6.3.a", "II.6.3.b"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym różnią się płazińce od nicieni pod względem kształtu ciała, pokrycia i budowy przewodu pokarmowego,'
  - 'wytłumaczysz, dlaczego płazińce mają silnie spłaszczone ciało, a nicienie – sprężysty i odporny oskórek,'
  - 'wskażesz środowiska i tryb życia przedstawicieli wolno żyjących i pasożytniczych z obu tych typów bezkręgowców,'
  - 'rozpoznasz i podasz przykłady płazińców (wypławek, motylica wątrobowa, tasiemiec) oraz nicieni (węgorek octowy, mątwik buraczany, owsik, glista, włosień).'
keywords: [płazińce, nicienie, wypławek biały, motylica wątrobowa, tasiemiec, symetria dwuboczna, regeneracja, węgorek octowy, mątwik buraczany, owsik ludzki, glista ludzka, włosień kręty, oskórek, przewód pokarmowy]
---

## „Robak” to słowo z podwórka, nie z biologii

Kiedy Ola przekopuje grządkę i widzi coś długiego, miękkiego i pozbawionego nóg, woła krótko: „O, jakiś robak!”. W codziennej mowie tym jednym słowem nazywamy niemal każde podłużne zwierzę bez odnóży – od dżdżownicy po drobną larwę owada w owocu lub w ziemi.

W biologii nie ma jednak żadnej grupy zwierząt o nazwie „robaki”. Podłużne bezkręgowce bez nóg i bez szkieletu należą do kilku zupełnie różnych typów zwierząt. Dziś poznasz dwa z nich: **płazińce** oraz **nicienie**. Na pierwszy rzut oka wydają się podobne, ale gdy zajrzysz bliżej – a zwłaszcza gdy spojrzysz na ich przekrój i wnętrze – odkryjesz dwa zupełnie inne projekty ewolucji!

```recap
title: 'Pamiętasz, czym są bezkręgowce?'
prompt: 'Jeśli chcesz szybko odświeżyć podział świata zwierząt i inne grupy bezkręgowców, otwórz poniższą kartę.'
tabs:
  - label: 'Bezkręgowce wokół nas'
    text: '**Bezkręgowce** to wszystkie zwierzęta pozbawione kręgosłupa – stanowią ponad 95% znanych gatunków zwierząt. Płazińce i nicienie, podobnie jak pierścienice, nie mają odnóży, ale nie są podzielone na typowe pierścienie jak dżdżownica.'
    link: /lekcja/pp2025-sp-6-biologia/bezkregowce-rozpoznawanie
    linkLabel: 'Wróć do lekcji: Bezkręgowce wokół nas'
```

## Płazińce – zwierzęta płaskie jak wstążka lub listek

Sama nazwa **płazińce** zdradza ich największy sekret: to zwierzęta o ciele **silnie spłaszczonym grzbietobrzusznie** – wyglądają jak delikatny listek, cienka taśma albo długa wstążka.

```scene
model: biologia/plazince-i-nicienie-budowa
title: 'Wypławek biały z góry i w przekroju'
caption: 'Wypławek widziany z góry, a pod nim przekrój poprzeczny ciała w miejscu przerywanej kreski. Pokarm – żółte kropki, niestrawione resztki – szare. Rysunek schematyczny, wypławek ma 1–2 cm długości; tempo karmienia umowne.'
height: 500
markers: false
start: steps
params: { zwierze: wyplawek }
controls:
  - { id: symetria, label: Oś symetrii, type: toggle, value: false }
steps:
  - title: 'Płaski jak listek'
    text: 'Tak wygląda **wypławek biały** z góry: płaskie, lekko prześwitujące ciało. Pod spodem widać **przekrój poprzeczny** – ciało przecięte w poprzek w miejscu przerywanej kreski. Jest cienkie jak kartka.'
    state: { symetria: false, koniec: false }
    focus: cialo-plazinca
  - title: 'Przód z plamkami ocznymi'
    text: 'Z przodu ciała leżą dwie ciemne **plamki oczne**. Wypławek ma wyraźny przód i tył, stronę grzbietową i brzuszną.'
    state: { symetria: false, koniec: false }
    focus: plamki-oczne
  - title: 'Symetria dwuboczna'
    text: 'Kreska wzdłuż ciała dzieli wypławka na dwie lustrzane połowy – prawą i lewą. To **symetria dwuboczna**.'
    state: { symetria: true, koniec: false }
  - title: 'Rzęski na spodzie'
    text: 'Przekrój pokazuje, że spód ciała pokrywają drobne **rzęski**. Razem z mięśniami i warstwą śluzu pozwalają wypławkowi płynnie się ślizgać.'
    state: { symetria: false, koniec: false }
    focus: rzeski
  - title: 'Rozgałęzione jelito'
    text: '**Jelito** rozgałęzia się po całym ciele: jedna odnoga biegnie do przodu, dwie do tyłu, a od nich odchodzą liczne odgałęzienia. W przekroju widać je jako rząd owalnych otworów pod powierzchnią ciała.'
    state: { symetria: false, koniec: false }
    focus: jelito-plazinca
  - title: 'Jeden otwór'
    text: 'Przewód pokarmowy ma tylko **jeden otwór** – gębowy. U wypławka leży on na spodzie ciała, mniej więcej w połowie długości.'
    state: { symetria: false, koniec: false }
    focus: otwor-plazinca
  - title: 'Nakarm wypławka'
    text: 'Naciśnij **Nakarm**. Pokarm wchodzi jedynym otworem, a jelito rozprowadza go do odgałęzień. Niestrawione resztki wracają tą samą drogą, więc następna porcja musi czekać.'
    state: { symetria: false, koniec: false }
  - title: 'Twoja kolej'
    text: 'Znajdź odgałęzienie jelita, które leży najdalej od otworu gębowego. Którędy muszą przejść resztki pokarmu z tego miejsca, zanim opuszczą ciało?'
    state: { symetria: false, koniec: false }
parts:
  - id: cialo-plazinca
    name: Płaskie ciało
    text: 'Silnie spłaszczone grzbietobrzusznie. W przekroju jest bardzo cienkie, więc każda komórka leży blisko powierzchni ciała.'
  - id: plamki-oczne
    name: Plamki oczne
    text: 'Dwie ciemne plamki z przodu ciała. Odróżniają światło od cienia.'
  - id: jelito-plazinca
    name: Rozgałęzione jelito
    text: 'Odnogi i odgałęzienia jelita docierają w pobliże każdej komórki i dostarczają jej strawiony pokarm – bez pośrednictwa krwi.'
  - id: otwor-plazinca
    name: Jedyny otwór
    text: 'Otwór gębowy na spodzie ciała. Tędy wchodzi pokarm i tędy wychodzą niestrawione resztki – wypławek nie ma odbytu.'
  - id: rzeski
    name: Rzęski
    text: 'Mikroskopijne wypustki na spodzie ciała. Ich ruch pomaga wypławkowi ślizgać się po warstwie śluzu.'
```

### Gdzie żyją i jak zdobywają pokarm?

Płazińce podzieliły się na dwie bardzo różne „drużyny”:

- **Gatunki wolno żyjące** – zamieszkują **wody słodkie** (czyste strumienie, stawy, jeziora), **wody słone** (w rafach koralowych żyją niezwykle barwne, falujące jak jedwab morskie wirki) oraz **wilgotną glebę** w lasach tropikalnych. Najbardziej znanym polskim przedstawicielem jest drapieżny **wypławek biały** (*Dendrocoelum lacteum*), który ma ok. 1–2 cm długości, białe, lekko prześwitujące ciało i dwie ciemne plamki oczne z przodu ciała. Wypławek kryje się pod kamieniami na dnie rzek i poluje na drobne skorupiaki oraz larwy owadów.
- **Pasożyty wewnętrzne** – zasiedlają wnętrze ciał kręgowców i ludzi, pobierając pokarm kosztem swojego żywiciela. Należą tu m.in. **motylica wątrobowa** (ma kształt małego, płaskiego listka i żyje w przewodach żółciowych wątroby m.in. owiec i bydła) oraz wielometrowe **tasiemiec uzbrojony** i **tasiemiec nieuzbrojony** (wstążkowate pasożyty jelita cienkiego człowieka).

### Cechy wspólne płazińców – i głębokie „dlaczego?”

```scene
model: biologia/tlen-a-grubosc-ciala
title: 'Tlen a grubość ciała'
caption: 'Model: przekrój ciała zbudowanego zawsze z 90 komórek. Tlen wnika tylko przez powierzchnię ciała i dociera na niewielką głębokość. Zasięg tlenu i wielkość komórek są umowne.'
height: 480
start: steps
controls:
  - { id: grubosc, label: Grubość ciała, type: slider, min: 1, max: 10, step: 1, value: 1 }
steps:
  - title: 'Przekrój płaskiego ciała'
    text: 'Tak wygląda przekrój ciała płaskiego jak u wypławka. Każde kółko to komórka – jest ich 90. Płaziniec nie ma krwi ani skrzeli, więc tlen z wody wnika tylko przez **powierzchnię ciała**.'
    state: { grubosc: 1 }
    focus: powierzchnia
  - title: 'Zasięg tlenu'
    text: 'Tlen przenika z komórki do komórki powoli i dociera tylko na niewielką głębokość – pokazuje ją strzałka **zasięg tlenu**. W płaskim ciele żadna komórka nie leży głębiej, więc tlen mają wszystkie.'
    state: { grubosc: 1 }
    focus: zasieg
  - title: 'Grubsze ciało'
    text: 'Komórek jest tyle samo, ale ciało jest grubsze. Środek leży teraz dalej od powierzchni, niż sięga tlen: szare komórki w środku zostały bez tlenu.'
    state: { grubosc: 6 }
  - title: 'Ciało obłe jak wałek'
    text: 'W obłym ciele bez tlenu zostaje 31 z 90 komórek. Zwierzę bez układu krwionośnego i narządów oddechowych nie mogłoby mieć takiego ciała.'
    state: { grubosc: 10 }
    focus: licznik
  - title: 'Twoja kolej'
    text: 'Przesuwaj suwak **Grubość ciała** od 1 w górę. Przy jakiej najmniejszej grubości pojawia się pierwsza komórka bez tlenu?'
    state: { grubosc: 1 }
parts:
  - id: powierzchnia
    name: Powierzchnia ciała
    text: 'Cienki, wilgotny nabłonek. Tylko tędy tlen z wody wnika do ciała płazińca.'
  - id: zasieg
    name: Zasięg tlenu
    text: 'Głębokość, na jaką tlen dociera od powierzchni ciała. W modelu jest stała – nie zależy od kształtu ciała.'
  - id: komorki
    name: Komórki ciała
    text: 'Niebieskie mają tlen, szare – nie. Liczba komórek się nie zmienia, zmienia się tylko kształt ciała.'
  - id: licznik
    name: Wynik
    text: 'Ile z 90 komórek dostaje tlen przy wybranej grubości ciała.'
```

Wszystkie płazińce łączy kilka kluczowych cech budowy:

1. **Silnie spłaszczone grzbietobrzusznie ciało.** Dlaczego przyroda „rozwałkowała” je jak naleśnik? Powód tkwi w oddychaniu i transporcie! Płazińce **nie mają układu krwionośnego** (ani serca, ani naczyń z krwią), nie mają też płuc ani skrzeli. U gatunków wolno żyjących tlen z wody musi przenikać przez delikatną powierzchnię ciała (nabłonek) prosto do komórek – gdyby taki płaziniec był gruby jak parówka, komórki w środku udusiłyby się z braku tlenu. Cienki, płaski kształt sprawia, że każda komórka leży bardzo blisko powierzchni, więc tlen dociera wszędzie (a u pasożytów jelitowych, które oddychają beztlenowo, płaskie ciało ułatwia wchłanianie pokarmu całą powierzchnią).
2. **Symetria dwuboczna.** Ciało płazińca można podzielić wzdłuż na dwie lustrzane połówki – prawą i lewą. Zwierzę ma wyraźny przód (z narządami zmysłów, np. plamkami ocznymi u wypławka), tył, stronę grzbietową i brzuszną. Dzięki temu może sprawnie poruszać się w wybranym kierunku – prosto ku zdobyczy albo z dala od zagrożenia.
3. **Brak odnóży i brak szkieletu.** Miękkie ciało porusza się dzięki warstwom mięśni pod nabłonkiem (u wolno żyjących wypławków dodatkowo pomagają mikroskopijne **rzęski** na spodzie ciała i warstwa śluzu, po której zwierzę płynnie się ślizga).
4. **Ślepo zakończony przewód pokarmowy (brak odbytu) – lub całkowity jego brak.** U wypławka i motylicy istnieje tylko **jeden otwór** (gębowy): tędy pokarm trafia do silnie rozgałęzionego jelita, a niestrawione resztki są usuwane tą samą drogą. Dlaczego jelito wypławka rozgałęzia się niczym korona drzewa po całym ciele? Z tego samego powodu, dla którego ciało jest płaskie: bez krwi samo jelito musi doprowadzić strawione składniki tuż pod „drzwi” każdej komórki! Z kolei **tasiemce** poszły o krok dalej – żyją w jelicie cienkim pełnym gotowego, strawionego pokarmu, więc całkowicie straciły przewód pokarmowy i wchłaniają substancje odżywcze całą powierzchnią płaskiego ciała.

```steps
title: 'Dlaczego płaziniec musi być płaski jak kartka?'
steps:
  - icon: '🚫'
    title: 'Brak krwi i brak skrzeli'
    text: 'Płazińce nie mają układu krwionośnego, który rozwoziłby tlen po całym ciele, ani narządów oddechowych takich jak skrzela czy płuca.'
  - icon: '💨'
    title: 'Tlen wnika tylko przez powierzchnię ciała'
    text: 'U gatunków wolno żyjących cząsteczki tlenu z otoczenia przenikają powoli przez wilgotny nabłonek i docierają jedynie do pobliskich komórek.'
  - icon: '📄'
    title: 'Płaski kształt skraca drogę'
    text: 'Silne spłaszczenie grzbietobrzuszne sprawia, że ciało ma dużą powierzchnię, a jego wnętrze jest bardzo cienkie – każda komórka leży tuż pod nabłonkiem.'
  - icon: '🌳'
    title: 'Rozgałęzione jelito wyręcza krew'
    text: 'U wolno żyjącego wypławka gęste odnogi jelita docierają niemal w każdy zakamarek ciała, dostarczając komórkom pokarm bez pośrednictwa naczyń krwionośnych.'
done: 'Teraz kształt płazińca ma pełny sens!'
```

```callout
kind: ciekawostka
title: 'Wypławek – mistrz regeneracji, który nie boi się nożyczek'
text: 'Jeśli wypławek biały zostanie w naturze rozdzielony na pół przez drapieżnika (albo w laboratorium delikatnie przecięty na kilka kawałków), nie ginie! Z kawałka z głową odrasta nowy ogon, a z samego ogona odrasta zupełnie nowa głowa z plamkami ocznymi. Jak to możliwe? W całym ciele wypławka rozsiane są niezwykle liczne **komórki macierzyste**, które potrafią podzielić się i zamienić w dowolną brakującą tkankę. Biolodzy badają wypławki, bo marzą o wykorzystaniu podobnych mechanizmów w medycynie regeneracyjnej!'
```

## Nicienie – niewidzialna potęga o obłym ciele

Jeśli wydaje Ci się, że najliczniejszymi zwierzętami na Ziemi są mrówki albo ptaki, pora na zaskoczenie: **nicienie** należą do najliczniejszych zwierząt naszej planety! Szacuje się, że na jednego człowieka przypada na Ziemi kilkadziesiąt miliardów nicieni. W jednej garści żyznej gleby ogrodowej żyją ich tysiące – większość jest tak mała (ułamki milimetra), że widać je dopiero pod mikroskopem.

### Gdzie żyją i jak zdobywają pokarm?

Nicienie podbiły niemal każde środowisko na Ziemi – od lodów Antarktydy i gorących źródeł po dna oceanów, gleby, korzenie roślin i wnętrza zwierząt:

- **Gatunki wolno żyjące** – niezliczone mikroskopijne **nicienie glebowe** oraz gatunki z wód słodkich i morskich żywią się bakteriami, grzybami i rozkładającymi się szczątkami organicznymi, pomagając w obiegu materii w przyrodzie. Ciekawym przedstawicielem jest **węgorek octowy** – drobny (ok. 1–2 mm), przezroczysty, nieszkodliwy dla człowieka nicień, który potrafi żyć w niepasteryzowanym occie, zjadając obecne tam bakterie i drożdże!
- **Pasożyty roślin** – wiele drobnych nicieni wnika do korzeni i łodyg roślin uprawnych, nakłuwając komórki mikroskopijnym sztylecikiem i wysysając soki. Przykładem jest **mątwik buraczany**, groźny szkodnik upraw buraka cukrowego.
- **Pasożyty zwierząt i ludzi** – żyją w przewodzie pokarmowym, a czasem także w mięśniach kręgowców. Najbardziej znane to **owsik ludzki** (drobny, biały, ok. 1 cm długości), **glista ludzka** (duża, dorastająca do 15–35 cm) oraz **włosień kręty** (jego larwy zwijają się spiralnie i otorbiają w mięśniach np. świń i dzików – właśnie dlatego mięso przed sprzedażą przechodzi badanie weterynaryjne).

### Cechy wspólne nicieni – i głębokie „dlaczego?”

```scene
model: biologia/plazince-i-nicienie-budowa
title: 'Płaziniec i nicień – dwa plany budowy'
caption: 'U góry wypławek biały, u dołu glista ludzka, obok każdego przekrój poprzeczny w miejscu przerywanej kreski. Zwierzęta nie w skali: glista ma 15–35 cm i na rysunku jest skrócona. Tempo karmienia umowne.'
height: 500
markers: false
start: steps
controls:
  - id: zwierze
    label: Widok
    type: choice
    value: oba
    options:
      - { value: oba, label: oba zwierzęta }
      - { value: wyplawek, label: wypławek }
      - { value: glista, label: glista }
steps:
  - title: 'Wstążka i nitka'
    text: 'U góry **wypławek** (płaziniec), u dołu **glista ludzka** (nicień). Obok każdego zwierzęcia jest jego przekrój poprzeczny: u wypławka płaski, u glisty **okrągły**.'
    state: { zwierze: oba, koniec: false }
  - title: 'Gładkie, obłe ciało'
    text: 'Ciało glisty jest wydłużone, zwężone na obu końcach i **nieczłonowane** – gładkie, bez pierścieni.'
    state: { zwierze: glista, koniec: false }
    focus: cialo-nicienia
  - title: 'Oskórek'
    text: 'Całe ciało okrywa sprężysty **oskórek**. Chroni przed wysychaniem i otarciami, a u pasożytów także przed sokami trawiennymi żywiciela.'
    state: { zwierze: glista, koniec: false }
    focus: oskorek
  - title: 'Płyn i mięśnie podłużne'
    text: 'Pod oskórkiem leżą wyłącznie **mięśnie podłużne**. Wnętrze wypełnia **płyn** pod wysokim ciśnieniem, który rozpiera oskórek od środka – to szkielet hydrauliczny. Ciemne pasma w przekroju to miejsca bez mięśni.'
    state: { zwierze: glista, koniec: false }
  - title: 'Dwa otwory'
    text: 'Przewód pokarmowy to prosta rurka od **otworu gębowego** z przodu do **odbytu** tuż przed końcem ciała. To **drożny przewód pokarmowy**.'
    state: { zwierze: glista, koniec: false }
    focus: jelito-nicienia
  - title: 'Porównaj karmienie'
    text: 'Naciśnij **Nakarm** i śledź oba zwierzęta. U wypławka porcja wchodzi i wraca tym samym otworem, a dopiero potem może wejść następna. U glisty porcje idą jedna za drugą w jedną stronę.'
    state: { zwierze: oba, koniec: false }
  - title: 'Twoja kolej'
    text: 'Po zakończonym karmieniu porównaj liczniki porcji. Dlaczego glista przyjęła w tym samym czasie więcej porcji niż wypławek? Wyjaśnij to budową przewodu pokarmowego.'
    state: { zwierze: oba, koniec: false }
parts:
  - id: cialo-plazinca
    name: Ciało płazińca
    text: 'Płaskie jak listek, w przekroju cienkie i owalne.'
  - id: jelito-plazinca
    name: Jelito płazińca
    text: 'Rozgałęzione, ślepo zakończone – bez odbytu.'
  - id: otwor-plazinca
    name: Otwór gębowy płazińca
    text: 'Jedyny otwór przewodu pokarmowego: wejście dla pokarmu i wyjście dla resztek.'
  - id: cialo-nicienia
    name: Ciało nicienia
    text: 'Obłe, wydłużone, zwężone na obu końcach i nieczłonowane.'
  - id: oskorek
    name: Oskórek
    text: 'Sprężysta, nieożywiona warstwa okrywająca całe ciało nicienia. Chroni przed wysychaniem, otarciami i sokami trawiennymi żywiciela.'
  - id: miesnie-podluzne
    name: Mięśnie podłużne
    text: 'Jedyne mięśnie pod oskórkiem nicienia. Kurczą się na zmianę po obu bokach ciała i wyginają je w kształt litery S.'
  - id: plyn
    name: Płyn
    text: 'Wypełnia wnętrze ciała pod wysokim ciśnieniem i rozpiera oskórek – działa jak szkielet hydrauliczny.'
  - id: jelito-nicienia
    name: Przewód pokarmowy nicienia
    text: 'Prosta rurka biegnąca przez całe ciało – drożny przewód pokarmowy.'
  - id: otwor-gebowy
    name: Otwór gębowy
    text: 'Na przednim końcu ciała. Tędy pokarm wchodzi do przewodu pokarmowego.'
  - id: odbyt
    name: Odbyt
    text: 'Tuż przed tylnym końcem ciała. Tędy niestrawione resztki opuszczają ciało.'
```

Choć nicień i płaziniec nie mają nóg, w budowie różnią się jak nitka od wstążki:

1. **Ciało obłe, wydłużone i zwężone na obu końcach.** Gdyby przekroić nicienia w poprzek, jego przekrój jest **okrągły** (walcowaty), jak kawałek gładkiego drutu, nitki lub zaostrzonej z obu stron igły. Ciało nicieni jest całkowicie **nieczłonowane** – gładkie, bez żadnych pierścieni ani członów (tym łatwo odróżnisz dużą glistę od dżdżownicy!).
2. **Elastyczny, niezwykle odporny oskórek.** Całe ciało nicienia okrywa sprężysta, nieożywiona warstwa ochronna – **oskórek**. Dlaczego to tak genialny wynalazek? W glebie chroni drobnego nicienia przed wysychaniem i otarciami o ostre ziarenka piasku. U pasożytów jelitowych działa zaś jak chemiczna tarcza: **zabezpiecza ciało przed kwasem żołądkowym i sokami trawiennymi żywiciela**, dzięki czemu pasożyt nie zostaje strawiony! Dodatkowo wnętrze nicienia wypełnia płyn pod wysokim ciśnieniem, który rozpiera oskórek od środka niczym wąż ogrodowy napompowany wodą – to **szkielet hydrauliczny**. Ponieważ nicienie mają pod oskórkiem wyłącznie mięśnie podłużne (nie mają mięśni okrężnych), naprzemienne skurcze po obu bokach ciała wyginają je w szybkie, wijące ruchy w kształt litery „S”.
3. **Brak odnóży** – podobnie jak płazińce, nicienie nie mają żadnych nóg, czułków ani skrzydeł.
4. **Drożny przewód pokarmowy.** To ogromna różnica w porównaniu z płazińcami! Przewód pokarmowy nicienia ma kształt prostej rurki biegnącej przez całą długość ciała: zaczyna się **otworem gębowym** z przodu, a kończy **otworem odbytowym** z tyłu. Dlaczego drożny przewód działa sprawniej niż ślepy worek? Ponieważ pokarm porusza się cały czas w jednym kierunku – jak na taśmie produkcyjnej! Nowy posiłek nie miesza się z niestrawionymi resztkami, więc zwierzę może jeść niemal bez przerwy i wydajniej pobierać składniki odżywcze.

```callout
kind: definicja
title: 'Drożny przewód pokarmowy'
text: 'To przewód pokarmowy wyposażony w **dwa osobne otwory**: **otwór gębowy** (którym pokarm wchodzi do ciała) oraz **otwór odbytowy** (którym niestrawione resztki opuszczają ciało). Występuje u **nicieni**, a także u pierścienic, stawonogów, mięczaków i kręgowców, natomiast **nie występuje u płazińców**.'
```

```callout
kind: wskazowka
title: 'Chcesz poznać bliżej pasożyty i sposoby ochrony przed nimi?'
text: 'Szczegółową budowę tasiemca, pełne cykle życiowe tasiemca nieuzbrojonego, owsika i glisty ludzkiej oraz pięć prostych zasad codziennej profilaktyki znajdziesz w kolejnej lekcji: [Pasożyty bez tajemnic: tasiemiec, owsik i glista ludzka](/lekcja/pp2025-sp-6-biologia/pasozyty-wewnetrzne-i-profilaktyka).'
```

## Płazińce kontra nicienie – porównanie w pigułce

Zestawienie obu typów obok siebie od razu pokazuje, jak łatwo je rozróżnić!

| cecha | płazińce | nicienie |
|---|---|---|
| **kształt ciała** | silnie **spłaszczone grzbietobrzusznie** (jak listek lub wstążka) | **obłe**, wydłużone, nitkowate, zwężone na obu końcach |
| **przekrój poprzeczny** | płaski (owalny, bardzo cienki) | **okrągły** (koło) |
| **członowanie** | brak u wypławka i motylicy; tasiemce podzielone na płaskie człony | **zawsze nieczłonowane**, gładkie |
| **pokrycie ciała** | miękki nabłonek (u wolno żyjących pokryty rzęskami; u pasożytów odporny na trawienie) | gruby, elastyczny i bardzo odporny **oskórek** |
| **przewód pokarmowy** | **ślepo zakończony** (tylko otwór gębowy, brak odbytu) lub całkowity brak (tasiemce) | **drożny** – ma zarówno otwór gębowy, jak i otwór odbytowy |
| **symetria i odnóża** | symetria dwuboczna, brak odnóży | symetria dwuboczna, brak odnóży |
| **przykłady wolno żyjące** | **wypławek biały**, morskie wirki | **węgorek octowy**, miliardy mikroskopijnych nicieni glebowych |
| **przykłady pasożytnicze** | **motylica wątrobowa**, **tasiemiec uzbrojony i nieuzbrojony** | **mątwik buraczany** (pasożyt roślin), **owsik ludzki**, **glista ludzka**, **włosień kręty** |

## Poćwicz rozpoznawanie płazińców i nicieni

```match
title: 'Połącz cechę lub gatunek z właściwym opisem'
pairs:
  - { left: 'wypławek biały', right: 'wolno żyjący, drapieżny płaziniec z czystych wód, mistrz regeneracji' }
  - { left: 'płaskie ciało płazińca', right: 'ułatwia docieranie tlenu przez powierzchnię ciała do wszystkich komórek bez udziału krwi' }
  - { left: 'motylica wątrobowa', right: 'płaziniec o kształcie listka pasożytujący w wątrobie m.in. owiec i bydła' }
  - { left: 'odporny oskórek nicieni', right: 'chroni przed wysychaniem w glebie i przed sokami trawiennymi żywiciela' }
  - { left: 'drożny przewód pokarmowy', right: 'rurka z otworem gębowym i odbytowym występująca u nicieni' }
  - { left: 'mątwik buraczany', right: 'drobny nicień pasożytujący w korzeniach roślin uprawnych' }
```

```flashcards
title: 'Słowniczek i atlas gatunków – sprawdź swoją pamięć'
cards:
  - { front: 'Wypławek biały', back: 'Wolno żyjący, drapieżny płaziniec słodkowodny o spłaszczonym ciele z plamkami ocznymi. Słynie z niezwykłej zdolności regeneracji z małych fragmentów ciała.' }
  - { front: 'Węgorek octowy', back: 'Drobny, wolno żyjący nicień o obłym, nitkowatym ciele, spotykany w niepasteryzowanym occie, gdzie żywi się bakteriami i drożdżami.' }
  - { front: 'Włosień kręty', back: 'Pasożytniczy nicień zwierząt (m.in. świń i dzików) i ludzi, którego larwy otorbiają się w tkance mięśniowej.' }
  - { front: 'Oskórek nicieni', back: 'Elastyczna, bardzo odporna warstwa okrywająca ciało nicienia – zabezpiecza przed wysychaniem, otarciami i enzymami trawiennymi żywiciela.' }
  - { front: 'Ślepo zakończony przewód pokarmowy', back: 'Przewód pokarmowy typowy dla większości płazińców (np. wypławka): ma tylko jeden otwór gębowy i nie ma odbytu.' }
  - { front: 'Symetria dwuboczna', back: 'Taki plan budowy ciała, w którym da się je podzielić na prawą i lewą lustrzaną połowę, z wyraźnym przodem i tyłem – ułatwia celowy ruch do przodu.' }
```

```reveal
title: 'Zagadka biologiczna – dwa okazy pod lupą'
prompt: 'Kuba ogląda pod mikroskopem dwa nieznane, wydłużone bezkręgowce bez nóg znalezione w próbce ze stawu. Okaz A ma kształt płaskiego listka, porusza się płynnie ślizgiem po szkiełku, a w środku widać ciemne, silnie rozgałęzione jelito bez odbytu. Okaz B przypomina krótką, prześwitującą igłę o okrągłym przekroju, wije się gwałtownie w kształt litery „S” i ma prosty przewód pokarmowy biegnący od jednego końca ciała do drugiego. Który okaz to płaziniec, a który to nicień? Podaj po dwa argumenty dla każdego.'
hint: 'Zwróć uwagę na kształt przekroju poprzecznego oraz budowę przewodu pokarmowego obu okazów.'
answer: '**Okaz A to płaziniec** (prawdopodobnie wirek, np. wypławek) – świadczy o tym silnie spłaszczone, listkowate ciało oraz rozgałęziony, ślepo zakończony przewód pokarmowy bez odbytu. **Okaz B to nicień** – świadczy o tym obłe, igłowate ciało o okrągłym przekroju oraz drożny, prosty przewód pokarmowy (z otworem gębowym i odbytowym), a także charakterystyczne sprężyste ruchy wijące.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o płazińce i nicienie'
questions:
  - question: 'Dlaczego wolno żyjące płazińce, takie jak wypławek biały, mają ciało bardzo cienkie i silnie spłaszczone grzbietobrzusznie?'
    options:
      - text: 'Aby mogły szybciej zakopywać się głęboko w suchej ziemi pustynnej.'
        feedback: 'Płazińce wymagają wilgoci lub wody – nie żyją na suchych pustyniach.'
      - text: 'Ponieważ nie mają układu krwionośnego ani skrzeli, a płaski kształt sprawia, że każda komórka leży blisko powierzchni ciała i tlen przenika do niej przez nabłonek.'
        correct: true
      - text: 'Ponieważ ich twardy, wapienny pancerz nie pozwala ciału urosnąć wzwyż.'
        feedback: 'Płazińce nie mają twardego pancerza – to cecha skorupiaków i mięczaków.'
      - text: 'Aby łatwiej wytwarzały w jelicie krew potrzebną do pływania.'
        feedback: 'Płazińce w ogóle nie mają układu krwionośnego ani krwi.'
    explanation: 'Brak układu krwionośnego i narządów oddechowych oznacza, że tlen musi przenikać przez całą powierzchnię ciała – przy płaskim kształcie droga tlenu do najgłębszych komórek jest bardzo krótka.'
  - question: 'Która cecha odróżnia **wszystkie nicienie** od płazińców?'
    options:
      - text: 'Obecność trzech par członowanych odnóży.'
        feedback: 'Ani płazińce, ani nicienie nie mają żadnych odnóży; 3 pary nóg mają owady.'
      - text: 'Ciało podzielone na dziesiątki pierścieni ze szczecinkami.'
        feedback: 'Pierścienie i szczecinki to cecha pierścienic (np. dżdżownicy), a nicienie mają ciało gładkie i nieczłonowane.'
      - text: 'Obłe, nieczłonowane ciało pokryte odpornym oskórkiem oraz drożny przewód pokarmowy z otworem gębowym i odbytowym.'
        correct: true
      - text: 'Całkowity brak przewodu pokarmowego i wchłanianie pokarmu całą powierzchnią ciała.'
        feedback: 'To przystosowanie tasiemców (płazińców), a nie nicieni.'
    explanation: 'Nicienie mają okrągły przekrój ciała, elastyczny oskórek oraz drożny przewód pokarmowy biegnący od otworu gębowego aż do odbytu.'
  - question: 'Który zestaw zawiera **wyłącznie** nazwy **płazińców**?'
    options:
      - text: 'Wypławek biały, motylica wątrobowa, tasiemiec uzbrojony.'
        correct: true
      - text: 'Wypławek biały, glista ludzka, owsik ludzki.'
        feedback: 'Glista ludzka i owsik ludzki to nicienie, nie płazińce.'
      - text: 'Tasiemiec nieuzbrojony, węgorek octowy, mątwik buraczany.'
        feedback: 'Węgorek octowy i mątwik buraczany należą do nicieni.'
      - text: 'Motylica wątrobowa, włosień kręty, dżdżownica ziemna.'
        feedback: 'Włosień kręty to nicień, a dżdżownica ziemna to pierścienica.'
    explanation: 'Wypławek biały (wolno żyjący), motylica wątrobowa i tasiemce (pasożyty) to przedstawiciele typu płazińców.'
  - question: 'Jaką główną rolę pełni **elastyczny, odporny oskórek** pokrywający ciało nicieni?'
    options:
      - text: 'Pozwala nicieniom na aktywne latanie na duże odległości.'
        feedback: 'Nicienie nie latają i nie mają skrzydeł.'
      - text: 'Służy do wyłapywania światła słonecznego i przeprowadzania fotosyntezy.'
        feedback: 'Nicienie są zwierzętami – nie przeprowadzają fotosyntezy.'
      - text: 'Zastępuje zęby podczas rozgryzania twardych muszli ślimaków.'
        feedback: 'Oskórek okrywa z zewnątrz całe ciało, nie pełni roli zębów.'
      - text: 'Chroni przed wysychaniem i urazami w glebie, a u pasożytów zabezpiecza przed strawieniem przez soki trawienne żywiciela.'
        correct: true
    explanation: 'Wytrzymały oskórek działa jak ochronny kombinezon i pozwala nicieniom przetrwać zarówno w surowym środowisku gleby, jak i w pełnym enzymów jelicie żywiciela.'
  - question: 'Zaznacz **wszystkie** prawdziwe zdania o płazińcach i nicieniach.'
    multiple: true
    options:
      - text: 'Wypławek biały potrafi odtworzyć brakującą głowę lub ogon z kawałka ciała dzięki licznym komórkom macierzystym.'
        correct: true
      - text: 'Wszystkie nicienie na Ziemi są groźnymi pasożytami człowieka.'
        feedback: 'To mit! Ogromna większość nicieni to nieszkodliwe, wolno żyjące zwierzęta glebowe i wodne (np. węgorek octowy).'
      - text: 'U większości płazińców nie ma odbytu, a u tasiemców zanikł cały przewód pokarmowy.'
        correct: true
      - text: 'Wśród nicieni są zarówno gatunki wolno żyjące, jak i pasożyty roślin (np. mątwik buraczany) oraz zwierząt i ludzi (np. owsik, glista, włosień).'
        correct: true
    explanation: 'Zarówno wśród płazińców, jak i nicieni występują gatunki wolno żyjące oraz pasożytnicze; płazińce nie mają odbytu, a wypławek słynie ze zdolności regeneracji.'
```

## Podsumowanie

- **Płazińce** i **nicienie** to dwa odrębne typy bezkręgowców o wydłużonym ciele bez odnóży i bez szkieletu, które tylko potocznie wrzuca się do jednego worka jako „robaki”.
- **Płazińce** (np. wolno żyjący **wypławek biały** oraz pasożytnicze **motylica wątrobowa** i **tasiemce**) mają ciało silnie **spłaszczone grzbietobrzusznie**, dwubocznie symetryczne i pozbawione odbytu (u tasiemców brak nawet przewodu pokarmowego). Płaski kształt u gatunków wodnych umożliwia docieranie tlenu przez całą powierzchnię ciała mimo braku układu krwionośnego.
- **Nicienie** (np. wolno żyjący **węgorek octowy** i nicienie glebowe, pasożyt roślin **mątwik buraczany** oraz pasożyty ludzi i zwierząt: **owsik ludzki**, **glista ludzka**, **włosień kręty**) to jedne z najliczniejszych zwierząt na Ziemi.
- Ciało nicieni jest **obłe** (okrągłe w przekroju), **nieczłonowane**, zwężone na końcach, pokryte odpornym **oskórkiem** (chroniącym przed wysychaniem i sokami trawiennymi) oraz zaopatrzone w **drożny przewód pokarmowy** (z otworem gębowym i odbytowym).
- Szczegóły budowy pasożytów wewnętrznych i zasady ochrony przed zakażeniami poznasz w lekcji [Pasożyty bez tajemnic: tasiemiec, owsik i glista ludzka](/lekcja/pp2025-sp-6-biologia/pasozyty-wewnetrzne-i-profilaktyka).
