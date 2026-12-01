---
title: "Homeostaza i skóra"
requirements: ["III.1.1", "III.1.2", "IV.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest homeostaza i dlaczego organizm musi aktywnie pilnować stałych warunków wewnętrznych,'
  - 'rozpoznasz warstwy skóry człowieka (naskórek, skórę właściwą, tkankę podskórną) i ich najważniejsze elementy,'
  - 'powiążesz budowę skóry z jej pięcioma funkcjami: ochronną, zmysłową, termoregulacyjną, wydzielniczą i wydalniczą.'
keywords: [homeostaza, sprzężenie zwrotne ujemne, skóra, naskórek, melanina, skóra właściwa, tkanka podskórna, gruczoły potowe, gruczoły łojowe, termoregulacja]
---

## Jak ciało trzyma równowagę, gdy świat się zmienia?

Wyobraź sobie dwa zwykłe dni w roku. W styczniu wychodzisz na mróz przy temperaturze $-10\ ^\circ\text{C}$. W lipcu biegniesz po boisku w upale $+33\ ^\circ\text{C}$. Na zewnątrz różnica wynosi ponad czterdzieści stopni – a kiedy mierzysz temperaturę swojego ciała, termometr i zimą, i latem pokazuje niemal tyle samo: około $36{,}6\ ^\circ\text{C}$.

Podobnie jest z innymi warunkami w środku organizmu. Po obfitym obiedzie do krwi trafia mnóstwo glukozy, a po kilku godzinach lekcji komórki sporo jej zużywają – mimo to stężenie cukru we krwi pozostaje w wąskim, bezpiecznym zakresie. Wypijasz dwie szklanki wody albo mocno się pocisz – a skład krwi nadal pozostaje prawie niezmieniony.

Jak to możliwe? Organizm nie stoi w miejscu jak kamień. Działa raczej jak osoba jadąca na rowerze: żeby utrzymać równowagę, trzeba ciągle wykonywać drobne ruchy kierownicą – raz w lewo, raz w prawo. Inne dobre porównanie to termostat w mieszkaniu. Gdy temperatura spada poniżej ustawionego poziomu, ogrzewanie się włącza. Gdy robi się za ciepło, piec gaśnie. Tę niezwykłą sztukę aktywnego pilnowania równowagi nazywamy **homeostazą**.

```callout
kind: definicja
title: Homeostaza
text: '**Homeostaza** to zdolność organizmu do aktywnego utrzymywania względnie stałych warunków środowiska wewnętrznego (np. temperatury ciała, stężenia glukozy we krwi, zawartości wody i soli mineralnych) mimo ciągłych zmian w otoczeniu i zmiennej aktywności ciała.'
```

Zwróć uwagę na słowo **względnie**. Parametry w ciele nie są „przyklejone” do jednej liczby – delikatnie falują w bezpiecznych granicach. Kiedy któryś z nich za bardzo rośnie, organizm uruchamia mechanizm, który go obniża. Kiedy za bardzo spada – włącza się mechanizm, który go podnosi. Taki sposób regulacji nazywamy **sprzężeniem zwrotnym ujemnym**. To najważniejsza zasada działania całego rozdziału, który właśnie zaczynamy!

```callout
kind: zapamietaj
title: Dlaczego komórki potrzebują homeostazy?
text: 'Każda z bilionów komórek ciała jest jak delikatna pracownia chemiczna. Białka przyspieszające reakcje życiowe (enzymy) działają sprawnie tylko w określonej temperaturze i przy odpowiednim stężeniu wody, soli i glukozy. Gdy te warunki za mocno się rozjadą, komórki przestają prawidłowo pracować – i pojawia się zagrożenie dla zdrowia.'
```

## Skóra – największy narząd ciała i mistrz równowagi

Na samej granicy między wnętrzem organizmu a światem zewnętrznym stoi **skóra**. Często myślimy o niej jak o zwykłym opakowaniu, ale to błąd! Skóra jest **największym narządem** człowieka – u dorosłej osoby ma powierzchnię $1{,}5\text{–}2\ \text{m}^2$ i razem z tkanką podskórną waży kilka kilogramów. Jest żywa, aktywna i zbudowana z kilku współpracujących tkanek: nabłonkowej, łącznej (w tym tłuszczowej), nerwowej oraz mięśniowej gładkiej.

Żeby zrozumieć, jak skóra potrafi jednocześnie chronić przed bakteriami, czuć delikatny dotyk piórka, chłodzić ciało w upale i ocieplać je na mrozie, zajrzyjmy w głąb jej **trzech warstw**.

```scene
model: biologia/skora-termostat
title: Przekrój skóry – trzy warstwy i termostat
caption: 'Wycinek skóry oglądany z boku – rysunek schematyczny, nie w skali. Przesuń suwak temperatury i patrz na naczynia, włos, gruczoł potowy i liczbę „ciało”.'
height: 480
params: { tryb: skora }
controls:
  - { id: temperatura, label: Temperatura otoczenia, type: slider, min: -15, max: 38, step: 1, value: 22, unit: "°C" }
steps:
  - title: Wycinek skóry
    text: 'Tak wygląda skóra przecięta i oglądana z boku. Na górze jest powietrze, niżej **trzy warstwy**. W otoczeniu jest $22\ ^\circ\text{C}$ – to komfort, skóra nie musi nic zmieniać.'
    state: { temperatura: 22 }
  - title: Naskórek
    text: 'Cienka warstwa zewnętrzna. Na samym wierzchu leży jaśniejsza **warstwa rogowa** z martwych komórek. Brązowe kropki na dnie naskórka to **melanina**. W naskórku nie ma naczyń krwionośnych.'
    focus: naskorek
    state: { temperatura: 22 }
  - title: Skóra właściwa
    text: 'Gruba warstwa tkanki łącznej. Biegną w niej **naczynia krwionośne** (czerwone i niebieskie), są tu **receptory** (jasnoniebieskie), **gruczoł potowy** (zwinięta rurka), **gruczoł łojowy** i **mieszek włosowy** z włosem i małym mięśniem.'
    focus: skora-wlasciwa
    state: { temperatura: 22 }
  - title: Tkanka podskórna
    text: 'Najgłębiej leżą duże, okrągłe **komórki tłuszczowe**. Ta warstwa amortyzuje uderzenia, chroni przed utratą ciepła i jest magazynem energii.'
    focus: tkanka-podskorna
    state: { temperatura: 22 }
  - title: 'Mróz: −10 °C'
    text: 'Naczynia w skórze **zwężają się** – pod powierzchnią płynie mniej ciepłej krwi, skóra blednie i mniej ciepła ucieka. Mięśnie przy włosach się kurczą i stawiają włosy: to **gęsia skórka**. A wnętrze ciała? Prawie bez zmian.'
    state: { temperatura: -10 }
  - title: 'Upał: +33 °C'
    text: 'Teraz odwrotnie: naczynia **rozszerzają się**, skóra czerwienieje i oddaje więcej ciepła. Gruczoł potowy wydziela **pot**, który paruje i chłodzi skórę.'
    state: { temperatura: 33 }
  - title: To jest homeostaza
    text: 'Na zewnątrz różnica ponad $40\ ^\circ\text{C}$, a wnętrze ciała zmienia się o kilka dziesiątych stopnia i zostaje w normie ($36{,}2\text{–}37{,}0\ ^\circ\text{C}$). Skóra działa jak termostat. **Twoja kolej:** przesuń suwak od mrozu do upału i patrz na liczbę „ciało”.'
parts:
  - id: naskorek
    name: Naskórek
    text: 'Zewnętrzna warstwa skóry z wielowarstwowej tkanki nabłonkowej. Na dole komórki stale się dzielą i przesuwają ku górze. Nie ma w nim naczyń krwionośnych.'
  - id: warstwa-rogowa
    name: Warstwa rogowa
    text: 'Martwe, płaskie komórki wypełnione twardym białkiem – keratyną. Ciągle się złuszczają razem z brudem i drobnoustrojami. To szczelna bariera ochronna.'
  - id: melanina
    name: Melanina
    text: 'Ciemny barwnik wytwarzany na dnie naskórka. Pochłania promieniowanie UV i osłania DNA w jądrach komórek.'
  - id: skora-wlasciwa
    name: Skóra właściwa
    text: 'Sprężysta tkanka łączna pełna włókien białkowych (kolagenu i elastyny). Mieści naczynia krwionośne, receptory, gruczoły i mieszki włosowe.'
  - id: naczynia
    name: Naczynia krwionośne
    text: 'Gęsta sieć naczyń odżywia skórę i steruje oddawaniem ciepła. Rozszerzone – skóra czerwienieje i oddaje ciepło. Zwężone – skóra blednie i zatrzymuje ciepło.'
  - id: receptory
    name: Receptory
    text: 'Odbierają dotyk, ucisk, ból, ciepło i zimno. Na rysunku: ciałko dotykowe w wypukłości skóry właściwej, wolne zakończenia nerwowe sięgające naskórka i ciałko blaszkowate (ucisk) głębiej. Sygnały biegną nerwem do mózgu.'
  - id: gruczol-potowy
    name: Gruczoł potowy
    text: 'Zwinięta rurka w głębi skóry właściwej. Przewodem wydziela **pot** na powierzchnię skóry. Parujący pot chłodzi ciało, a razem z nim organizm usuwa nadmiar wody, soli i trochę mocznika.'
  - id: gruczol-lojowy
    name: Gruczoł łojowy
    text: 'Wydziela łój do mieszka włosowego. Łój natłuszcza skórę i włosy, chroni je przed wysychaniem i pękaniem.'
  - id: wlos
    name: Mieszek włosowy i włos
    text: 'W mieszku włosowym rośnie włos – z cebulki na jego dnie. Włos jest wytworem naskórka i jest zbudowany z keratyny, jak warstwa rogowa.'
  - id: miesien-wlosa
    name: Mięsień przywłosowy
    text: 'Malutki mięsień gładki przy mieszku włosowym. Na zimnie się kurczy i stawia włos – powstaje **gęsia skórka**.'
  - id: tkanka-podskorna
    name: Tkanka podskórna
    text: 'Komórki tłuszczowe: izolacja przed utratą ciepła, amortyzacja uderzeń i zapas energii. Łączy skórę z mięśniami i kośćmi.'
  - id: termometr
    name: Temperatura wnętrza ciała
    text: 'Mimo zmian na zewnątrz zostaje w normie, ok. $36{,}2\text{–}37{,}0\ ^\circ\text{C}$. Aktywne pilnowanie takiej równowagi to **homeostaza**.'
```

```steps
title: Trzy warstwy skóry – od zewnątrz do wnętrza
steps:
  - icon: 🛡️
    title: '1. Naskórek – tarcza i fabryka barwnika'
    text: 'Najbardziej zewnętrzna warstwa, zbudowana z wielowarstwowej tkanki nabłonkowej. Na samym wierzchu leżą płaskie, martwe komórki wypełnione twardym białkiem (keratyną) – to **warstwa rogowa**, która ciągle się złuszcza, usuwając przy okazji brud i drobnoustroje. Głębiej żywe komórki bez przerwy się dzielą i wypychają nowe pokolenia ku górze. Tam też powstaje ciemny barwnik **melanina**, który pochłania szkodliwe promieniowanie UV ze słońca. W naskórku nie ma naczyń krwionośnych.'
  - icon: ⚙️
    title: '2. Skóra właściwa – centrum sterowania i czujników'
    text: 'Gruba, mocna i sprężysta warstwa tkanki łącznej, pełna włókien białkowych (kolagenu i elastyny), dzięki którym skóra rozciąga się i wraca na miejsce. W niej znajdują się: gęsta sieć **naczyń krwionośnych**, liczne **receptory** (dotyku, ucisku, bólu, ciepła i zimna), **gruczoły potowe**, **gruczoły łojowe** oraz **mieszki włosowe** z korzeniami włosów i drobnymi mięśniami prostującymi włosy.'
  - icon: 🧥
    title: '3. Tkanka podskórna – poduszka i kurtka puchowa'
    text: 'Najgłębsza warstwa, zbudowana głównie z **tkanki tłuszczowej**. Łączy skórę z leżącymi niżej mięśniami i kośćmi. Komórki wypełnione kroplami tłuszczu amortyzują uderzenia, stanowią znakomitą warstwę izolującą przed utratą ciepła i są magazynem zapasowej energii.'
done: Znam warstwy skóry!
```

Wytworem naskórka są także **włosy** i **paznokcie** – zbudowane z tego samego odpornego białka (keratyny), które wzmacnia warstwę rogową. Włosy na głowie chronią mózg przed przegrzaniem na słońcu i utratą ciepła na mrozie, rzęsy i brwi zatrzymują pył oraz pot przed wpadnięciem do oczu, a paznokcie usztywniają opuszki palców i ułatwiają chwytanie drobnych przedmiotów.

```callout
kind: ciekawostka
title: 'Nowy naskórek co miesiąc i niepowtarzalne linie papilarne'
text: 'Komórki naskórka odnawiają się bez przerwy – cała zewnętrzna warstwa wymienia się średnio co około cztery tygodnie! Z kolei drobne wzory na opuszkach palców (linie papilarne) powstają dzięki pofałdowaniu granicy między naskórkiem a skórą właściwą jeszcze przed narodzinami. Zwiększają tarcie przy chwytaniu przedmiotów i pozostają takie same przez całe życie.'
```

## Pięć funkcji skóry – jak budowa służy zadaniom?

W biologii budowa nigdy nie jest przypadkowa. Każdy element skóry ma konkretne zadanie, a razem składają się one na **pięć głównych funkcji**, które pomagają utrzymać homeostazę.

| Funkcja skóry | Które elementy budowy za nią odpowiadają? | Jak pomaga utrzymać homeostazę? |
|---|---|---|
| **Ochronna** | warstwa rogowa naskórka, **melanina**, łój, włókna skóry właściwej, tłuszcz tkanki podskórnej | tworzy szczelną barierę przed bakteriami, wirusami, wysychaniem, urazami mechanicznymi i promieniowaniem UV |
| **Zmysłowa** | **receptory** dotyku, ucisku, bólu, ciepła i zimna w skórze właściwej | ostrzega układ nerwowy przed gorącem, mrozem i zranieniem; pozwala rozpoznawać kształt i fakturę przedmiotów |
| **Termoregulacyjna** | naczynia krwionośne skóry właściwej, **gruczoły potowe**, warstwa tłuszczu w tkance podskórnej | pomaga oddawać nadmiar ciepła (rozszerzenie naczyń i parowanie potu) albo zatrzymywać ciepło (zwężenie naczyń i izolacja tłuszczowa) |
| **Wydzielnicza** | **gruczoły łojowe**, gruczoły potowe (pot jako chłodziwo), gruczoły mleczne; komórki naskórka tworzące witaminę D | łój natłuszcza i uelastycznia skórę oraz włosy, hamuje rozwój części bakterii; pod wpływem słońca w skórze powstaje witamina D potrzebna kościom |
| **Wydalnicza** | **gruczoły potowe** w skórze właściwej | wraz z potem usuwają z organizmu nadmiar wody, soli mineralnych oraz niewielkie ilości zbędnych produktów przemiany materii (np. mocznika) |

```callout
kind: uwaga
title: 'Wydzielnicza czy wydalnicza – jaka jest różnica?'
text: 'Te dwa słowa brzmią podobnie, ale oznaczają co innego! **Wydzielanie** to wytwarzanie substancji pożytecznych dla organizmu – np. łoju, który chroni skórę przed pękaniem, albo mleka przez gruczoły sutkowe. **Wydalanie** to usuwanie zbędnych i szkodliwych odpadów przemiany materii – z potem skóra pozbywa się części mocznika oraz nadmiaru wody i soli. Gruczoł potowy bierze więc udział zarówno w chłodzeniu (termoregulacji), jak i w wydalaniu!'
```

## Jak skóra reaguje na słońce i jak ją chronić?

```scene
model: biologia/skora-termostat
title: Melanina – parasol nad jądrem komórki
caption: 'Naskórek w dużym powiększeniu (schemat). Strzałki to przykładowe fotony – ile promieniowania UV dociera do DNA, mówi liczba w prawym górnym rogu.'
height: 460
params: { tryb: uv, zrodlo: slonce }
controls:
  - id: melanina
    label: Skóra
    type: choice
    value: malo
    options: [{ value: malo, label: jasna }, { value: duzo, label: opalona }]
  - id: spf
    label: Krem z filtrem
    type: choice
    value: 0
    options: [{ value: 0, label: brak }, { value: 30, label: SPF 30 }, { value: 50, label: SPF 50 }]
steps:
  - title: Fotony UV
    text: 'Słońce wysyła niewidzialne promieniowanie **UV**. Jego fotony docierają do żywych komórek naskórka i mogą uszkodzić **DNA** w jądrach (różowe znaczki).'
    focus: dna
    state: { melanina: malo, spf: 0 }
  - title: Więcej melaniny
    text: 'Skóra się broni: komórki barwnikowe wytwarzają więcej **melaniny**, która układa się nad jądrami jak ciemny parasol. Tak powstaje opalenizna.'
    focus: melanina
    state: { melanina: duzo, spf: 0 }
  - title: Parasol z dziurami
    text: 'Opalona skóra wciąż przepuszcza ok. $30\%$ promieniowania UV. Sama melanina nie zatrzyma silnego słońca.'
    state: { melanina: duzo, spf: 0 }
  - title: Krem z filtrem
    text: 'Krem z filtrem SPF 30 zatrzymuje większość fotonów, zanim dotrą do skóry. **Twoja kolej:** porównaj skórę jasną i opaloną – z kremem i bez.'
    state: { melanina: malo, spf: 30 }
parts:
  - id: promienie
    name: Fotony UV
    text: 'Niewidzialne porcje promieniowania ze Słońca. Każda niesie tyle energii, że może uszkodzić DNA.'
  - id: dna
    name: Jądra komórek z DNA
    text: 'Żywe komórki naskórka mają w jądrach DNA. Gdy promieniowanie UV uszkodzi DNA (różowy znaczek), a komórka nie zdąży tego naprawić, powstaje trwała zmiana – **mutacja**.'
  - id: melanina
    name: Melanina
    text: 'Ciemny barwnik z komórek barwnikowych. Układa się nad jądrami jak parasol i pochłania część promieniowania UV.'
  - id: warstwa-rogowa
    name: Warstwa rogowa
    text: 'Martwe komórki bez jąder na wierzchu naskórka.'
  - id: krem
    name: Krem z filtrem
    text: 'Zatrzymuje większość fotonów UV na powierzchni skóry – pod warunkiem, że warstwa jest gruba i równa.'
  - id: dawka
    name: UV przy DNA
    text: 'Ile promieniowania UV dociera do jąder – w porównaniu z jasną skórą bez żadnej ochrony (100%).'
```

Kiedy latem przebywasz na słońcu, promieniowanie ultrafioletowe (UV) może uszkadzać DNA w żywych komórkach naskórka. Skóra odpowiada obroną: komórki barwnikowe produkują więcej **melaniny**, która jak ciemna parasolka osłania jądra komórek przed UV. Opalenizna to właśnie znak, że skóra broni się przed promieniowaniem! Zbyt długa ekspozycja bez kremu z filtrem i nakrycia głowy kończy się jednak oparzeniem – zaczerwienieniem, bólem i obumieraniem uszkodzonych komórek, które potem schodzą płatami.

```callout
kind: wskazowka
title: 'Jak wspierać funkcję ochronną skóry na co dzień?'
text: 'W słoneczne dni (zwłaszcza między 11:00 a 15:00) chroń skórę kremem z filtrem UV, czapką i przewiewnym ubraniem – sama melanina nie zablokuje silnego promieniowania. Z kolei zimą i po myciu używaj delikatnego mydła oraz kremu ochronnego, żeby nie zmywać zbyt mocno naturalnego płaszcza tłuszczowego z łoju.'
```

## Ćwiczenia praktyczne

```flashcards
title: 'Fiszki – elementy skóry i ich zadania'
cards:
  - { front: 'homeostaza', back: 'Aktywne utrzymywanie względnie stałych warunków wewnętrznych organizmu mimo zmian w otoczeniu.' }
  - { front: 'warstwa rogowa naskórka', back: 'Zewnętrzna warstwa martwych, płaskich komórek, która ciągle się złuszcza i blokuje dostęp drobnoustrojom.' }
  - { front: 'melanina', back: 'Ciemny barwnik wytwarzany w naskórku; pochłania promieniowanie UV i chroni DNA komórek skóry.' }
  - { front: 'skóra właściwa', back: 'Sprężysta warstwa tkanki łącznej zawierająca naczynia krwionośne, receptory, gruczoły potowe i łojowe oraz mieszki włosowe.' }
  - { front: 'gruczoły łojowe', back: 'Wytwarzają łój, który natłuszcza i uelastycznia skórę oraz włosy, chroniąc przed wysychaniem i pękaniem.' }
  - { front: 'tkanka podskórna', back: 'Najgłębsza warstwa zbudowana głównie z tkanki tłuszczowej; izoluje przed zimnem, amortyzuje urazy i magazynuje energię.' }
```

```match
title: Połącz element budowy skóry z jego zadaniem
pairs:
  - { left: 'melanina w naskórku', right: 'pochłania szkodliwe promieniowanie UV' }
  - { left: 'warstwa rogowa naskórka', right: 'zabezpiecza przed drobnoustrojami i wysychaniem' }
  - { left: 'gruczoły łojowe', right: 'natłuszczają skórę i włosy, chroniąc przed pękaniem' }
  - { left: 'gruczoły potowe', right: 'chłodzą ciało parowaniem potu i usuwają nadmiar soli oraz mocznik' }
  - { left: 'receptory w skórze właściwej', right: 'odbierają bodźce dotyku, temperatury i bólu' }
  - { left: 'tkanka podskórna', right: 'izoluje przed zimnem, amortyzuje uderzenia i magazynuje energię' }
```

```reveal
title: 'Zadanie 1 – dlaczego płytkie zadrapanie nie krwawi?'
prompt: 'Podczas zabawy z kotem albo otarcia o chropowatą ścianę zdarza się, że z wierzchu skóry schodzi cienka skórka, ale nie pojawia się ani jedna kropla krwi. Głębsze skaleczenie nożyczkami od razu krwawi i boli. Wyjaśnij oba przypadki, odwołując się do warstwowej budowy skóry.'
hint: 'Sprawdź w schemacie warstw skóry, gdzie znajdują się naczynia krwionośne i zakończenia nerwowe bólu.'
answer: 'Płytkie otarcie uszkadza wyłącznie **naskórek**, w którym nie ma naczyń krwionośnych (a jego najbardziej zewnętrzna warstwa rogowa składa się z martwych komórek), dlatego rana nie krwawi. Głębsze skaleczenie sięga do **skóry właściwej**, w której przebiega gęsta sieć naczyń krwionośnych oraz znajdują się receptory bólu – stąd krwawienie i wyraźny ból.'
```

```reveal
title: 'Zadanie 2 – dwie twarze skóry w upalny dzień'
prompt: 'Podczas letniego marszu w pełnym słońcu twarz staje się zaczerwieniona, na czole pojawiają się krople potu, a po kilku dniach skóra lekko ciemnieje. Wskaż, które elementy skóry wywołały każdą z tych trzech zmian i jakie funkcje skóry widać w tym przykładzie.'
hint: 'Pomyśl osobno o naczyniach krwionośnych, gruczołach potowych i barwniku w naskórku.'
answer: '1. **Zaczerwienienie** wywołuje rozszerzenie naczyń krwionośnych w skórze właściwej, co zwiększa oddawanie ciepła (funkcja **termoregulacyjna**). 2. **Pot na czole** wytwarzają gruczoły potowe – parujący pot chłodzi ciało (funkcja **termoregulacyjna**), a wraz z nim usuwane są nadmiar wody, sole i odrobina mocznika (funkcja **wydalnicza**). 3. **Ciemnienie skóry** to efekt zwiększonej produkcji **melaniny** w naskórku, która osłania komórki przed promieniowaniem UV (funkcja **ochronna**).'
```

## Sprawdź się

```quiz
title: 'Homeostaza i skóra – pięć pytań'
questions:
  - question: 'Które zdanie najlepiej wyjaśnia, czym jest homeostaza?'
    options:
      - text: 'Aktywne utrzymywanie względnie stałych warunków wewnątrz organizmu mimo zmian w otoczeniu.'
        correct: true
      - text: 'Całkowite odizolowanie organizmu od otoczenia, tak aby żadne substancje nie wnikały do środka.'
        feedback: 'Organizm nie jest szczelną puszką – ciągle wymienia z otoczeniem gazy, wodę, pokarm i ciepło.'
      - text: 'Utrzymywanie dokładnie tej samej temperatury ciała co temperatura powietrza na zewnątrz.'
        feedback: 'Właśnie odwrotnie! Człowiek utrzymuje ok. 36,6 °C niezależnie od tego, czy na zewnątrz jest mróz, czy upał.'
    explanation: 'Homeostaza polega na ciągłym, aktywnym korygowaniu odchyleń, dzięki czemu wnętrze organizmu pozostaje stabilne.'
  - question: 'Która kolejność warstw skóry od zewnątrz do wnętrza jest poprawna?'
    options:
      - text: 'naskórek → skóra właściwa → tkanka podskórna'
        correct: true
      - text: 'skóra właściwa → naskórek → tkanka podskórna'
        feedback: 'Naskórek leży na samej powierzchni – jego nazwa podpowiada, że jest „na skórze właściwej”.'
      - text: 'tkanka podskórna → naskórek → skóra właściwa'
        feedback: 'Tkanka podskórna to najgłębsza warstwa, leżąca pod skórą właściwą.'
  - question: 'W której warstwie skóry znajdują się naczynia krwionośne, gruczoły potowe i większość receptorów dotyku?'
    options:
      - text: 'w skórze właściwej'
        correct: true
      - text: 'w warstwie rogowej naskórka'
        feedback: 'Warstwa rogowa składa się z martwych, zrogowaciałych komórek bez naczyń krwionośnych.'
      - text: 'wyłącznie w tkance podskórnej'
        feedback: 'Tkanka podskórna zawiera głównie komórki tłuszczowe – gruczoły i większość receptorów leżą w skórze właściwej.'
  - question: 'Który przykład najlepiej ilustruje funkcję wydalniczą skóry?'
    options:
      - text: 'Usuwanie wraz z potem nadmiaru soli mineralnych, wody i niewielkich ilości mocznika.'
        correct: true
      - text: 'Wytwarzanie łoju natłuszczającego włosy i powierzchnię naskórka.'
        feedback: 'Łój to pożyteczna wydzielina ochronna – to funkcja wydzielnicza i ochronna, a nie wydalnicza.'
      - text: 'Wykrywanie zimnego wiatru przez receptory temperatury.'
        feedback: 'Odbieranie bodźców ze środowiska to funkcja zmysłowa skóry.'
  - question: 'Zaznacz wszystkie zadania, w których bierze udział tkanka podskórna.'
    multiple: true
    options:
      - { text: 'izolacja termiczna (ochrona przed utratą ciepła)', correct: true }
      - { text: 'amortyzacja urazów mechanicznych', correct: true }
      - { text: 'magazynowanie zapasu energii w postaci tłuszczu', correct: true }
      - { text: 'wytwarzanie melaniny chroniącej przed UV', feedback: 'Melanina powstaje w naskórku, nie w tkance podskórnej.' }
```

## Podsumowanie

- **Homeostaza** to aktywne utrzymywanie względnie stałych warunków wewnątrz organizmu (m.in. temperatury, poziomu glukozy i wody) mimo zmian w otoczeniu.
- **Skóra** składa się z trzech warstw: **naskórka** (z warstwą rogową i melaniną), **skóry właściwej** (z naczyniami krwionośnymi, receptorami, gruczołami potowymi, łojowymi i mieszkami włosowymi) oraz **tkanki podskórnej** (z tkanką tłuszczową).
- Skóra pełni **pięć funkcji**: **ochronną**, **zmysłową**, **termoregulacyjną**, **wydzielniczą** i **wydalniczą**.
- Każdy element budowy skóry ma ściśle określone zadanie – razem sprawiają, że skóra jest jednym z najważniejszych strażników równowagi ciała.
