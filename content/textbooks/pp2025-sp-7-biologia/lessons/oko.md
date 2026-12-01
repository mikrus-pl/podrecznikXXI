---
title: "Jak powstaje obraz? Oko"
requirements: ["III.9.1", "III.9.2"]
minutes: 45
status: szkic
goals:
  - 'omówisz rolę narządów zmysłów w kontakcie organizmu ze środowiskiem,'
  - 'rozpoznasz elementy aparatu ochronnego oka i główne części gałki ocznej oraz podasz ich funkcje,'
  - 'wyjaśnisz mechanizm akomodacji, rolę czopków i pręcików oraz drogę światła od rogówki do kory wzrokowej,'
  - 'rozróżnisz krótkowzroczność, dalekowzroczność i astygmatyzm oraz wskażesz zasady dbania o wzrok.'
keywords: [narządy zmysłów, oko, aparat ochronny oka, rogówka, tęczówka, źrenica, soczewka, akomodacja, ciało szkliste, siatkówka, czopki, pręciki, plamka żółta, plamka ślepa, nerw wzrokowy, krótkowzroczność, dalekowzroczność, astygmatyzm]
---

## Zmysły – okna mózgu na świat

Zamknij na pięć sekund oczy i zatkaj uszy. Świat wokół nagle cichnie i znika. Mózg zamknięty w ciemnej, szczelnej czaszce sam niczego nie widzi, nie słyszy i nie czuje – wszystkie informacje o otoczeniu dostarczają mu **narządy zmysłów**.

Każdy zmysł jest wyczulony na inny rodzaj bodźca. Razem tworzą system wczesnego ostrzegania i orientacji, który pozwala znajdować jedzenie, unikać zagrożeń, uczyć się i porozumiewać z innymi ludźmi:

| zmysł | główny narząd | odbierany bodziec |
|---|---|---|
| **wzrok** | oko | światło (barwa, kształt, ruch, odległość) |
| **słuch** | ucho (ślimak) | fale dźwiękowe (drgania powietrza) |
| **równowaga** | ucho wewnętrzne (błędnik) | położenie, pochylenie i ruch głowy |
| **węch** | jama nosowa (nabłonek węchowy) | lotne substancje chemiczne w powietrzu |
| **smak** | język (kubki smakowe) | substancje chemiczne rozpuszczone w ślinie |
| **dotyk** | skóra | nacisk, faktura, ból, ciepło, zimno |

Ponad połowa informacji, które docierają do ludzkiego mózgu ze świata zewnętrznego, pochodzi właśnie z **wzroku**. Sprawdźmy, jak zbudowane jest oko – żywy aparat optyczny, który automatycznie ustawia ostrość szybciej niż jakakolwiek kamera.

## Zewnętrzna tarcza: aparat ochronny oka

Gałka oczna jest bardzo delikatna, dlatego otacza ją **aparat ochronny oka**:
- **oczodół** – kostne wgłębienie w czaszce, które osłania oko z tyłu i z boków,
- **powieki** – ruchome fałdy skóry; zamykają się odruchowo przy zagrożeniu, a podczas mrugania (co kilka sekund!) rozprowadzają łzy jak wycieraczki na szybie auta,
- **brwi i rzęsy** – brwi odprowadzają pot spływający z czoła na boki, a rzęsy zatrzymują drobinki kurzu i owady,
- **gruczoł łzowy i łzy** – stale nawilżają powierzchnię oka, wypłukują pyłki i zawierają substancje niszczące bakterie (m.in. enzym lizozym).

## Wnętrze gałki ocznej i droga światła

```scene
model: biologia/oko-przekroj
title: Przekrój oka – droga światła
caption: 'Żółte linie to promienie światła z czubka i z podstawy strzałki. Rysunek nie zachowuje proporcji: odległości przed okiem są mocno skrócone, a załamanie w rogówce i soczewce – przerysowane.'
height: 480
start: steps
params: { odleglosc: 300, akomodacja: true, jasnosc: 50, wada: zdrowe, okulary: brak, panel: ostrosc, promienie: true }
controls:
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 25, max: 600, step: 5, value: 300, unit: cm }
  - { id: promienie, label: Pokaż promienie, type: toggle, value: true }
steps:
  - title: Przedmiot przed okiem
    text: 'Przed okiem stoi przedmiot – jasnozielona strzałka. Światło odbite od niej wpada do oka. Rysujemy tylko kilka promieni: z czubka strzałki i z jej podstawy.'
    state: { odleglosc: 300, promienie: true }
  - title: Rogówka
    text: 'Najpierw światło przechodzi przez przezroczystą, wypukłą **rogówkę**. Popatrz: promienie zmieniają tu kierunek – rogówka mocno je załamuje.'
    focus: rogowka
  - title: Tęczówka i źrenica
    text: 'Za rogówką leży barwna **tęczówka**. Otwór w jej środku to **źrenica** – tylko przez nią promienie wchodzą w głąb oka.'
    focus: teczowka
  - title: Soczewka
    text: 'Tuż za źrenicą jest elastyczna **soczewka**. Załamuje promienie jeszcze raz – tak, żeby spotkały się dokładnie na dnie oka.'
    focus: soczewka
  - title: Ciało szkliste
    text: 'Dalej promienie biegną przez przezroczyste, galaretowate **ciało szkliste**. Wypełnia ono gałkę i utrzymuje jej kulisty kształt.'
    focus: cialo-szkliste
  - title: Siatkówka – obraz do góry nogami
    text: 'Promienie z czubka strzałki trafiają na dół **siatkówki**, a z podstawy – na górę. Na siatkówce powstaje obraz **pomniejszony i odwrócony**. Porównaj okienka „na siatkówce” i „tak widzisz”.'
  - title: Nerw wzrokowy
    text: 'Czopki i pręciki w siatkówce zamieniają światło w impulsy nerwowe. **Nerw wzrokowy** zanosi je do mózgu. Dopiero kora wzrokowa w płacie potylicznym „odwraca” obraz – i widzisz strzałkę prosto.'
    focus: nerw-wzrokowy
parts:
  - id: przedmiot
    name: Przedmiot
    text: 'To, na co patrzysz. Światło odbite od przedmiotu biegnie do oka.'
  - id: rogowka
    name: Rogówka
    text: 'Przezroczysta, wypukła „szybka” z przodu oka. Chroni oko i najmocniej załamuje promienie światła.'
  - id: teczowka
    name: Tęczówka
    text: 'Barwny pierścień z mięśni – od niej zależy kolor oczu. Zwęża i rozszerza źrenicę.'
  - id: zrenica
    name: Źrenica
    text: 'Otwór w środku tęczówki. Przez źrenicę światło wpada w głąb oka.'
  - id: soczewka
    name: Soczewka
    text: 'Przezroczysta i elastyczna. Zmienia kształt (**akomodacja**), żeby obraz na siatkówce był ostry.'
  - id: miesien-rzeskowy
    name: Mięsień rzęskowy
    text: 'Pierścień drobnych mięśni wokół soczewki. Gdy się napina, soczewka robi się bardziej wypukła.'
  - id: cialo-szkliste
    name: Ciało szkliste
    text: 'Przezroczysta galaretka wypełniająca gałkę oczną. Utrzymuje jej kulisty kształt.'
  - id: siatkowka
    name: Siatkówka
    text: 'Warstwa na dnie oka z milionami fotoreceptorów – **czopków** i **pręcików**. Zamienia światło w impulsy nerwowe.'
  - id: plamka-zolta
    name: Plamka żółta
    text: 'Miejsce najostrzejszego widzenia, naprzeciw źrenicy. Ma najwięcej czopków.'
  - id: plamka-slepa
    name: Plamka ślepa
    text: 'Miejsce, w którym nerw wzrokowy opuszcza oko. Nie ma tu czopków ani pręcików, więc nie odbiera światła.'
  - id: nerw-wzrokowy
    name: Nerw wzrokowy
    text: 'Prowadzi impulsy z siatkówki do kory wzrokowej w płacie potylicznym mózgu.'
  - id: promienie
    name: Promienie światła i obraz
    text: 'Promienie z czubka i z podstawy strzałki krzyżują się w oku, dlatego obraz na siatkówce jest odwrócony.'
  - id: obraz
    name: Obraz na siatkówce
    text: 'Pomniejszony i odwrócony – czubek strzałki jest na dole.'
  - id: mozg
    name: Tak widzisz
    text: 'Mózg odwraca obraz z siatkówki, więc widzisz strzałkę prosto.'
```

Gałka oczna ma kształt kuli o średnicy około 2,4 cm. Światło odbite od oglądanego przedmiotu wnika do jej wnętrza i po drodze mija kolejne elementy, z których każdy pełni ściśle określone zadanie:

```steps
title: Podróż promienia światła – od świata do mózgu
steps:
  - icon: 1️⃣
    title: 'Rogówka – przezroczysta przednia szybka'
    text: 'Światło najpierw przechodzi przez wypukłą, przezroczystą **rogówkę**, która chroni przód oka i mocno załamuje promienie.'
  - icon: 2️⃣
    title: 'Tęczówka i źrenica – regulacja ilości światła'
    text: '**Tęczówka** to barwny pierścień z mięśni (nadaje oczom kolor niebieski, brązowy lub zielony). W jej środku leży otwór zwany **źrenicą** – w ostrym słońcu zwęża się, żeby nie oślepić oka, a w półmroku rozszerza, żeby wpuścić jak najwięcej światła.'
  - icon: 3️⃣
    title: 'Soczewka – automatyczne ustawianie ostrości'
    text: 'Za źrenicą znajduje się przejrzysta, elastyczna **soczewka**. Zmienia ona swój kształt, aby precyzyjnie skupić promienie światła dokładnie na dnie oka.'
  - icon: 4️⃣
    title: 'Ciało szkliste – przezroczyste wypełnienie'
    text: 'Promienie biegną przez galaretowate, krystalicznie przejrzyste **ciało szkliste**, które wypełnia gałkę oczną i utrzymuje jej kulisty kształt.'
  - icon: 5️⃣
    title: 'Siatkówka – żywa matryca światłoczuła'
    text: 'Światło pada na **siatkówkę** z tyłu oka. Znajdują się tam miliony fotoreceptorów (**czopków** i **pręcików**), które zamieniają światło w impulsy nerwowe.'
  - icon: 6️⃣
    title: 'Nerw wzrokowy i płat potyliczny – tu powstaje obraz!'
    text: 'Impulsy biegną **nerwem wzrokowym** do kory wzrokowej w **płacie potylicznym** mózgu. Dopiero tam powstaje świadomy, prosty, kolorowy i trójwymiarowy obraz.'
done: 'Oko zbiera światło, ale to mózg naprawdę „widzi”!'
```

### Akomodacja – jak oko widzi ostro i z bliska, i z daleka?

```scene
model: biologia/oko-przekroj
title: Akomodacja – soczewka zmienia kształt
caption: 'Przesuwaj strzałkę i patrz na soczewkę i mięsień rzęskowy. Odległości przed okiem są narysowane w dużym skrócie, a zmiany kształtu soczewki – przerysowane.'
height: 480
start: steps
params: { odleglosc: 600, akomodacja: true, jasnosc: 50, wada: zdrowe, okulary: brak, panel: ostrosc, promienie: true }
controls:
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 25, max: 600, step: 5, value: 600, unit: cm }
  - { id: akomodacja, label: Akomodacja, type: toggle, value: true }
steps:
  - title: Patrzysz w dal
    text: 'Strzałka stoi 6 m od oka. **Mięsień rzęskowy** jest rozluźniony, a **soczewka** – płaska. Promienie spotykają się dokładnie na siatkówce: obraz jest ostry.'
    state: { odleglosc: 600, akomodacja: true }
  - title: Przedmiot się zbliża
    text: 'Strzałka jest teraz 1 m od oka. Promienie z bliskiego przedmiotu bardziej się rozchodzą, więc trzeba je mocniej załamać. Mięsień lekko się napina, a soczewka robi się bardziej wypukła.'
    state: { odleglosc: 100 }
  - title: Czytanie z bliska
    text: 'Z odległości 25 cm czytasz książkę. Mięsień jest napięty, soczewka – wypukła i mocno załamuje światło. Obraz znów jest ostry. Taka zmiana kształtu soczewki to **akomodacja**.'
    state: { odleglosc: 25 }
    focus: soczewka
  - title: A gdyby soczewka się nie zmieniła?
    text: 'Wyłączamy akomodację: soczewka zostaje płaska. Promienie nie zdążą się spotkać – spotkałyby się dopiero **za siatkówką**. Obraz na siatkówce jest rozmyty.'
    state: { odleglosc: 25, akomodacja: false }
  - title: Twoja kolej
    text: 'Włącz akomodację i powoli przesuwaj suwak od 25 cm do 6 m. Kiedy mięsień rzęskowy pracuje najciężej? Od jakiej odległości soczewka jest już prawie płaska?'
    state: { odleglosc: 50, akomodacja: true }
parts:
  - id: przedmiot
    name: Przedmiot
    text: 'Strzałka, na którą patrzysz. Suwak zmienia jej odległość od oka.'
  - id: soczewka
    name: Soczewka
    text: 'Elastyczna i przezroczysta. Z bliska robi się bardziej wypukła i mocniej załamuje światło, w dal – spłaszcza się.'
  - id: miesien-rzeskowy
    name: Mięsień rzęskowy
    text: 'Otacza soczewkę. Gdy się napina, soczewka uwypukla się (patrzenie z bliska); gdy się rozluźnia – spłaszcza (patrzenie w dal).'
  - id: rogowka
    name: Rogówka
    text: 'Też załamuje światło – nawet mocniej niż soczewka – ale nie zmienia kształtu.'
  - id: promienie
    name: Promienie światła
    text: 'Muszą spotkać się dokładnie na siatkówce. Wtedy obraz jest ostry.'
  - id: siatkowka
    name: Siatkówka
    text: 'Na niej powstaje obraz. Ostry tylko wtedy, gdy promienie z jednego punktu przedmiotu trafiają w jeden punkt siatkówki.'
  - id: obraz
    name: Obraz na siatkówce
    text: 'Odwrócony i pomniejszony. Rozmywa się, gdy promienie spotykają się przed siatkówką albo za nią.'
  - id: mozg
    name: Tak widzisz
    text: 'Mózg odwraca obraz – widzisz strzałkę prosto. Ostro albo nie – zależy od siatkówki.'
```

Wyciągnij przed siebie palec i spójrz najpierw na paznokieć, a po chwili na drzewo lub budynek za oknem. Zauważysz, że ostrość przełącza się w ułamku sekundy! To efekt **akomodacji** – zdolności soczewki do zmiany swojego kształtu dzięki pracy otaczających ją drobnych mięśni (mięśnia rzęskowego):
- gdy patrzysz **na bliski przedmiot** (np. tekst w książce), mięsień napina się, a soczewka staje się bardziej **wypukła (zaokrąglona)** – silniej załamuje światło,
- gdy patrzysz **w dal** (np. na chmury), mięsień rozluźnia się, a soczewka staje się bardziej **płaska** – słabiej załamuje światło.

Dlatego długie patrzenie z bliska w ekran lub zeszyt męczy oczy – mięśnie odpowiedzialne za akomodację muszą wtedy bez przerwy pracować w napięciu!

### Czopki, pręciki, plamka żółta i plamka ślepa

```scene
model: biologia/oko-przekroj
title: Źrenica, czopki i pręciki
caption: 'Suwak zmienia oświetlenie. Na dole: oko z przodu, powiększony fragment siatkówki (różowe czopki, fioletowe pręciki, bursztynowa kropka – receptor wysyła impulsy) i to, co widzisz. Schemat – proporcje umowne.'
height: 480
start: steps
params: { odleglosc: 300, akomodacja: true, jasnosc: 50, wada: zdrowe, okulary: brak, panel: swiatlo, promienie: true }
controls:
  - { id: jasnosc, label: Oświetlenie, type: slider, min: 0, max: 100, step: 1, value: 50 }
steps:
  - title: Jasny pokój
    text: 'W jasnym pokoju źrenica ma ok. 5 mm. Pracują **czopki** (różowe) – rozpoznajesz trzy koszulki: czerwoną, zieloną i niebieską.'
    state: { jasnosc: 50 }
  - title: Ostre słońce
    text: 'W ostrym słońcu mięśnie **tęczówki** zwężają **źrenicę** do ok. 2 mm. Do oka wpada mniej światła, więc nie oślepia. W przekroju u góry wiązka promieni też zrobiła się wąska.'
    state: { jasnosc: 100 }
    focus: zrenica
  - title: Czopki widzą barwy
    text: 'W dobrym świetle pracują **czopki**. Rozróżniają barwy i drobne szczegóły. Pręciki prawie odpoczywają – jest dla nich za jasno.'
    state: { jasnosc: 80 }
    focus: czopki
  - title: Zmierzch
    text: 'Robi się ciemno: źrenica rozszerza się do ok. 6 mm, żeby wpuścić więcej światła. Czopki pracują coraz słabiej, więc barwy koszulek bledną.'
    state: { jasnosc: 35 }
  - title: Prawie ciemno – pracują pręciki
    text: 'Przy bardzo słabym świetle czopki przestają działać. Pracują **pręciki** – są bardzo czułe, ale nie rozróżniają barw. Widzisz kształty koszulek, ale wszystkie są szare.'
    state: { jasnosc: 8 }
    focus: preciki
  - title: Plamka żółta
    text: 'Na osi oka, naprzeciw źrenicy, leży **plamka żółta** (żółta kropka w przekroju). Jest tu najwięcej czopków, więc w tym miejscu widzisz najostrzej.'
    state: { jasnosc: 60 }
    focus: plamka-zolta
  - title: Plamka ślepa
    text: 'Tam, gdzie z oka wychodzi **nerw wzrokowy**, jest **plamka ślepa**. Nie ma w niej ani czopków, ani pręcików, więc światło, które tu pada, nie jest odbierane.'
    focus: plamka-slepa
parts:
  - id: teczowka
    name: Tęczówka
    text: 'Barwny pierścień z mięśni. Zwęża źrenicę w jasnym świetle i rozszerza w ciemności.'
  - id: zrenica
    name: Źrenica
    text: 'Otwór w tęczówce: ok. 2 mm w słońcu, do ok. 8 mm w ciemności.'
  - id: czopki
    name: Czopki
    text: 'Fotoreceptory do widzenia **barw** i szczegółów. Potrzebują dużo światła. Najwięcej jest ich w plamce żółtej.'
  - id: preciki
    name: Pręciki
    text: 'Bardzo czułe fotoreceptory – działają w półmroku, ale **nie rozróżniają barw**.'
  - id: mozg
    name: Tak widzisz
    text: 'Trzy koszulki: czerwona, zielona i niebieska. Barwy widać tylko wtedy, gdy pracują czopki.'
  - id: siatkowka
    name: Siatkówka
    text: 'Warstwa fotoreceptorów na dnie oka. Zamienia światło w impulsy nerwowe.'
  - id: plamka-zolta
    name: Plamka żółta
    text: 'Miejsce najostrzejszego widzenia – największe skupisko czopków.'
  - id: plamka-slepa
    name: Plamka ślepa
    text: 'Miejsce wyjścia nerwu wzrokowego. Brak czopków i pręcików – ten punkt nie odbiera światła.'
  - id: nerw-wzrokowy
    name: Nerw wzrokowy
    text: 'Zanosi impulsy z siatkówki do płata potylicznego mózgu.'
  - id: promienie
    name: Promienie światła
    text: 'Przechodzą przez źrenicę. Im węższa źrenica, tym węższa wiązka światła.'
```

Na siatkówce pracują dwa wyspecjalizowane typy fotoreceptorów:
- **Czopki** – odpowiadają za **widzenie barw** i najdrobniejszych szczegółów, ale potrzebują dość dużo światła. Ich największe skupisko to **plamka żółta** – punkt najostrzejszego widzenia dokładnie naprzeciwko źrenicy. Gdy czytasz słowo, przesuwasz oczy tak, by jego obraz trafiał właśnie w plamkę żółtą.
- **Pręciki** – są znacznie wrażliwsze na słabe światło, ale **nie rozróżniają barw**. To dzięki nim potrafisz w nocy lub o zmierzchu dostrzec zarysy mebli w pokoju – choć wszystko wydaje się wtedy szare („w nocy wszystkie koty są czarne” to czysta biologia!).

Tuż obok plamki żółtej znajduje się **plamka ślepa** – miejsce, w którym wszystkie włókna nerwowe zbierają się w **nerw wzrokowy** i opuszczają gałkę oczną. Nie ma tam ani jednego czopka ani pręcika, więc ten drobny punkt w ogóle nie odbiera światła! Na co dzień go nie zauważamy, bo drugie oko „łata” brakujący fragment, a mózg sprytnie uzupełnia tło.

```callout
kind: ciekawostka
title: 'Świat do góry nogami!'
text: 'Rogówka i soczewka załamują promienie światła tak, że na siatkówce zawsze powstaje obraz **rzeczywisty, pomniejszony i odwrócony (do góry nogami i zamieniony stronami)** – zupełnie jak w camerze obscurze! Nie chodzimy jednak na głowie, ponieważ **płat potyliczny mózgu** od wczesnego niemowlęctwa bezbłędnie odwraca ten obraz i scala lekko różniące się ujęcia z lewego i prawego oka w jeden spójny obraz **trójwymiarowy (3D)**, pozwalający oceniać odległość.'
```

## Najczęstsze wady wzroku i jak dbać o oczy

```scene
model: biologia/oko-przekroj
title: Wady wzroku i okulary
caption: 'Wybierz wadę wzroku i okulary, przesuwaj strzałkę. Odległości i kształty są przerysowane; promienie i miejsca ostrości liczy model.'
height: 480
start: steps
params: { odleglosc: 600, akomodacja: true, jasnosc: 50, wada: zdrowe, okulary: brak, panel: ostrosc, promienie: true }
controls:
  - id: wada
    label: Oko
    type: choice
    value: zdrowe
    options: [{ value: zdrowe, label: zdrowe }, { value: krotkowzrocznosc, label: krótkowzroczne }, { value: dalekowzrocznosc, label: dalekowzroczne }, { value: astygmatyzm, label: astygmatyzm }]
  - id: okulary
    label: Okulary
    type: choice
    value: brak
    options: [{ value: brak, label: bez okularów }, { value: rozpraszajace, label: rozpraszające }, { value: skupiajace, label: skupiające }, { value: cylindryczne, label: cylindryczne }]
  - { id: odleglosc, label: Odległość przedmiotu, type: slider, min: 25, max: 600, step: 5, value: 600, unit: cm }
steps:
  - title: Zdrowe oko
    text: 'W zdrowym oku promienie z dalekiej strzałki spotykają się **dokładnie na siatkówce**. Obraz jest ostry.'
    state: { wada: zdrowe, okulary: brak, odleglosc: 600 }
  - title: Krótkowzroczność – daleko jest rozmyte
    text: 'Gałka oczna jest **za długa**. Promienie z dalekiej strzałki spotykają się **przed siatkówką** (różowe kropki), a na siatkówce rysują rozmytą plamę.'
    state: { wada: krotkowzrocznosc, okulary: brak, odleglosc: 600 }
  - title: Z bliska widać dobrze
    text: 'Przysuń strzałkę na 40 cm. Promienie z bliska bardziej się rozchodzą, więc soczewka ustawia je na siatkówce. Dlatego osoba z krótkowzrocznością dobrze widzi z bliska.'
    state: { wada: krotkowzrocznosc, okulary: brak, odleglosc: 40 }
  - title: Okulary rozpraszające
    text: 'Soczewka **rozpraszająca** (wklęsła, „minus”) lekko rozchyla promienie, zanim wpadną do oka. Teraz spotykają się na siatkówce – także z daleka.'
    state: { wada: krotkowzrocznosc, okulary: rozpraszajace, odleglosc: 600 }
    focus: okulary
  - title: Dalekowzroczność – z bliska jest rozmyte
    text: 'Gałka jest **za krótka**. Przy książce soczewka uwypukla się najmocniej, jak może, a promienie i tak spotkałyby się dopiero **za siatkówką** (przerywane linie).'
    state: { wada: dalekowzrocznosc, okulary: brak, odleglosc: 25 }
  - title: Okulary skupiające
    text: 'Soczewka **skupiająca** (wypukła, „plus”) zaczyna zbierać promienie jeszcze przed okiem. Obraz wraca na siatkówkę.'
    state: { wada: dalekowzrocznosc, okulary: skupiajace, odleglosc: 25 }
    focus: okulary
  - title: Astygmatyzm i okulary cylindryczne
    text: 'Rogówka jest bardziej wypukła w pionie niż w poziomie. Pionowo ostrość wypada przed siatkówką, poziomo – na niej, więc część kresek tarczy jest rozmyta. Wybierz okulary **cylindryczne** – poprawiają tylko jeden kierunek.'
    state: { wada: astygmatyzm, okulary: brak, odleglosc: 300 }
  - title: Twoja kolej
    text: 'Załóż oku krótkowzrocznemu okulary skupiające. Co się stało z obrazem? Potem sprawdź, które okulary pasują do każdej wady.'
    state: { wada: krotkowzrocznosc, okulary: skupiajace, odleglosc: 300 }
parts:
  - id: siatkowka
    name: Siatkówka
    text: 'Obraz jest ostry tylko wtedy, gdy promienie spotykają się dokładnie na niej.'
  - id: soczewka
    name: Soczewka
    text: 'Dopasowuje ostrość (akomodacja), ale tylko w pewnym zakresie – nie naprawi za długiej ani za krótkiej gałki.'
  - id: rogowka
    name: Rogówka
    text: 'Przy astygmatyzmie ma nierówną krzywiznę – w jednym kierunku jest bardziej wypukła niż w drugim.'
  - id: okulary
    name: Okulary
    text: 'Rozpraszające (wklęsłe) przy krótkowzroczności, skupiające (wypukłe) przy dalekowzroczności, cylindryczne przy astygmatyzmie.'
  - id: promienie
    name: Promienie i miejsce ostrości
    text: 'Kropki pokazują, gdzie spotykają się promienie: zielone – na siatkówce, różowe – przed nią albo za nią.'
  - id: przedmiot
    name: Przedmiot
    text: 'Strzałka, na którą patrzysz. Przesuń ją bliżej albo dalej.'
  - id: obraz
    name: Obraz na siatkówce
    text: 'Rozmyty, gdy ostrość wypada przed siatkówką albo za nią.'
  - id: mozg
    name: Tak widzisz
    text: 'Przy astygmatyzmie pojawia się tarcza z kresek: kreski w jednym kierunku są ostre, w innym – rozmyte.'
```

Aby obraz był idealnie ostry, promienie światła muszą skupić się **dokładnie na siatkówce**. Jeśli gałka oczna jest trochę za długa, za krótka albo jej rogówka ma nierówną krzywiznę, obraz staje się rozmyty. Na szczęście nowoczesne okulary i soczewki kontaktowe potrafią skorygować te wady:

| wada wzroku | co się dzieje w oku? | jak widzi osoba z tą wadą? | jakie soczewki korygują wadę? |
|---|---|---|---|
| **krótkowzroczność** | gałka oczna jest zbyt długa (lub soczewka za mocno załamuje światło); obraz powstaje **przed siatkówką** | dobrze widać z bliska, ale daleko (np. napisy na tablicy) obraz jest rozmyty | **soczewki rozpraszające (wklęsłe, „minusy”)** |
| **dalekowzroczność (nadwzroczność)** | gałka oczna jest zbyt krótka (lub soczewka za słabo załamuje światło); obraz powstawałby **za siatkówką** | trudno czytać z bliska, oczy szybko męczą się przy książce | **soczewki skupiające (wypukłe, „plusy”)** |
| **astygmatyzm** | powierzchnia rogówki lub soczewki ma nierówną krzywiznę (nie jest idealnie kulista) | obraz jest lekko rozmazany lub zniekształcony w pewnych kierunkach z bliska i z daleka | **soczewki cylindryczne** |

```callout
kind: wskazowka
title: 'Zasada 20–20–20 i światło dzienne – prosty przepis na zdrowe oczy'
text: |
  Liczba osób z krótkowzrocznością wśród dzieci i młodzieży rośnie na całym świecie – głównie przez długie godziny spędzane z nosem w ekranach i zbyt mało czasu na dworze. Oto cztery proste nawyki, które realnie chronią wzrok:
  1. **Zasada 20–20–20:** co **20 minut** pracy z ekranem lub książką popatrz przez **20 sekund** na obiekt oddalony o co najmniej **20 stóp (ok. 6 metrów)** – np. za okno. Mięśnie akomodacji natychmiast się wtedy rozluźniają!
  2. **Światło dzienne na zewnątrz:** badania naukowe pokazują, że 1–2 godziny dziennie spędzone na dworze w naturalnym świetle wyraźnie zmniejszają ryzyko rozwoju krótkowzroczności.
  3. **Dobre oświetlenie biurka:** nigdy nie czytaj i nie korzystaj z telefonu w całkowitej ciemności; lampka powinna stać po stronie przeciwnej do ręki piszącej, żeby dłoń nie rzucała cienia.
  4. **Regularne badania i ochrona przed słońcem:** warto badać wzrok raz w roku i nosić latem okulary przeciwsłoneczne z prawdziwym filtrem UV.
```

## Poćwicz i sprawdź w praktyce

```order
task: Ułóż elementy oka we właściwej kolejności – zgodnie z drogą światła aż do mózgu.
items:
  - Rogówka
  - Źrenica (otwór w tęczówce)
  - Soczewka
  - Ciało szkliste
  - Siatkówka (czopki i pręciki)
  - Nerw wzrokowy prowadzący do płata potylicznego
```

```match
title: Połącz element oka z jego zadaniem
pairs:
  - { left: 'tęczówka ze źrenicą', right: 'reguluje ilość światła wpadającego do oka' }
  - { left: 'soczewka', right: 'zmienia kształt (akomodacja), aby ustawić ostrość' }
  - { left: 'czopki', right: 'fotoreceptory umożliwiające widzenie barw w dobrym świetle' }
  - { left: 'pręciki', right: 'fotoreceptory umożliwiające widzenie w półmroku bez barw' }
  - { left: 'plamka żółta', right: 'miejsce najostrzejszego widzenia na siatkówce' }
  - { left: 'łzy', right: 'nawilżają oko, wypłukują kurz i niszczą bakterie' }
```

```reveal
title: 'Domowe doświadczenie – znajdź własną plamkę ślepą!'
prompt: 'Na białej kartce narysuj mały krzyżyk (+) po lewej stronie, a w odległości ok. 12 cm na prawo od niego – czarną kropkę (●). Zasłoń lewe oko, a prawym patrz uważnie wyłącznie na krzyżyk. Powoli zbliżaj i oddalaj kartkę od twarzy (w odległości ok. 25–35 cm). Co się wydarzy z kropką i dlaczego?'
hint: 'Przypomnij sobie miejsce na siatkówce, w którym nerw wzrokowy opuszcza gałkę oczną.'
answer: 'Przy pewnej odległości czarna kropka **zupełnie zniknie** – zobaczysz w jej miejscu samą białą kartkę! Dzieje się tak wtedy, gdy światło z kropki pada dokładnie na **plamkę ślepą** prawego oka, w której nie ma ani czopków, ani pręcików. Mózg „domalowuje” w tym miejscu białe tło z otoczenia.'
```

```reveal
title: 'Zadanie – dlaczego przy ognisku wieczorem trudniej rozróżnić kolory koszulek?'
prompt: 'W słoneczne popołudnie bez problemu rozróżniasz czerwoną, zieloną i niebieską koszulkę znajomych. Gdy jednak zapada głęboki zmierzch i wokół robi się niemal ciemno, wszystkie koszulki wyglądają na różne odcienie szarości, choć wciąż widzisz sylwetki ludzi. Wyjaśnij to zjawisko, odwołując się do budowy siatkówki.'
hint: 'Porównaj wrażliwość na światło dwóch rodzajów fotoreceptorów w siatkówce.'
answer: 'Za widzenie barw odpowiadają **czopki**, które do działania potrzebują silnego oświetlenia – w półmroku przestają wysyłać wyraźne sygnały. W słabym świetle pracują głównie znacznie czulsze **pręciki**, które pozwalają dostrzegać kształty i ruch w ciemności, ale nie rozróżniają barw.'
```

## Sprawdź się

```quiz
title: 'Oko i wzrok – pięć pytań'
questions:
  - question: 'Na czym polega akomodacja oka podczas przenoszenia wzroku z dalekiego drzewa na tekst w zeszycie?'
    options:
      - text: 'Soczewka staje się bardziej wypukła, dzięki czemu silniej załamuje światło i skupia obraz bliskiego tekstu na siatkówce.'
        correct: true
      - text: 'Soczewka staje się całkowicie płaska i przesuwa się ku tyłowi oka.'
        feedback: 'Soczewka spłaszcza się przy patrzeniu w dal; do patrzenia z bliska musi stać się bardziej wypukła.'
      - text: 'Źrenica zmienia barwę, aby przepuścić inne kolory.'
        feedback: 'Źrenica reguluje ilość światła (zwęża się lub rozszerza), a nie ustawia ostrości.'
    explanation: 'Akomodacja to elastyczna zmiana kształtu soczewki: bardziej wypukła dla bliskich przedmiotów, bardziej płaska dla dalekich.'
  - question: 'Jaki obraz powstaje na siatkówce zdrowego oka?'
    options:
      - text: 'rzeczywisty, pomniejszony i odwrócony'
        correct: true
      - text: 'pozorny, prosty i powiększony'
        feedback: 'Światło skupione przez rogówkę i soczewkę tworzy na siatkówce obraz rzeczywisty, pomniejszony i odwrócony.'
      - text: 'rzeczywisty, prosty i tej samej wielkości co przedmiot'
        feedback: 'Przedmiot (np. drzewo) musi zmieścić się na maleńkiej siatkówce, a promienie krzyżują się, odwracając obraz.'
    explanation: 'Obraz na siatkówce jest rzeczywisty, pomniejszony i odwrócony; dopiero mózg w płacie potylicznym „odwraca” go w naszej świadomości.'
  - question: 'Gdzie powstaje obraz u osoby z krótkowzrocznością (bez okularów) i jakie soczewki korygują tę wadę?'
    options:
      - text: 'Przed siatkówką – koryguje się ją soczewkami rozpraszającymi (wklęsłymi).'
        correct: true
      - text: 'Za siatkówką – koryguje się ją soczewkami skupiającymi (wypukłymi).'
        feedback: 'Obraz za siatkówką i soczewki skupiające dotyczą dalekowzroczności, a nie krótkowzroczności.'
      - text: 'Dokładnie na plamce ślepej – koryguje się ją soczewkami cylindrycznymi.'
        feedback: 'Soczewki cylindryczne stosuje się przy astygmatyzmie.'
    explanation: 'W krótkowzroczności promienie skupiają się za wcześnie (przed siatkówką), więc trzeba je lekko rozproszyć soczewką wklęsłą.'
  - question: 'Który obszar mózgu przekształca impulsy z nerwu wzrokowego w świadomy obraz?'
    options:
      - text: 'płat potyliczny'
        correct: true
      - text: 'płat skroniowy'
        feedback: 'Płat skroniowy odpowiada za słuch i pamięć, a nie za wzrok.'
      - text: 'móżdżek'
        feedback: 'Móżdżek koordynuje równowagę i ruchy.'
      - text: 'pień mózgu'
        feedback: 'Pień mózgu kieruje oddychaniem, biciem serca i m.in. odruchem źrenicznym, ale nie tworzy świadomego obrazu.'
    explanation: 'Kora wzrokowa znajduje się z tyłu mózgu – w płacie potylicznym.'
  - question: 'Zaznacz WSZYSTKIE zdania prawdziwe na temat siatkówki oka.'
    multiple: true
    options:
      - { text: 'Zawiera dwa rodzaje fotoreceptorów: czopki i pręciki.', correct: true }
      - { text: 'Plamka żółta jest miejscem najostrzejszego widzenia i ma największe zagęszczenie czopków.', correct: true }
      - { text: 'W plamce ślepej nie ma ani czopków, ani pręcików.', correct: true }
      - { text: 'Pręciki pozwalają widzieć żywe kolory w pełnym słońcu.', feedback: 'Kolory rozróżniają czopki; pręciki odpowiadają za widzenie o zmierzchu w odcieniach szarości.' }
```

## Podsumowanie

- **Narządy zmysłów** (wzrok, słuch, równowaga, węch, smak, dotyk) odbierają bodźce i wysyłają impulsy do mózgu.
- Oko chroni **aparat ochronny**: oczodół, powieki, rzęsy, brwi oraz gruczoł łzowy z łzami.
- Droga światła w oku: **rogówka → źrenica (w tęczówce) → soczewka → ciało szkliste → siatkówka → nerw wzrokowy → płat potyliczny**.
- **Soczewka** zapewnia ostrość dzięki **akomodacji**, a w **siatkówce** pracują **czopki** (barwy, najwięcej w plamce żółtej) i **pręciki** (widzenie w półmroku); w **plamce ślepej** brak fotoreceptorów.
- Na siatkówce powstaje obraz **pomniejszony i odwrócony**, który mózg składa w prosty obraz 3D.
- Główne wady wzroku to **krótkowzroczność** (soczewki rozpraszające), **dalekowzroczność** (skupiające) i **astygmatyzm** (cylindryczne); oczy chroni zasada **20–20–20** i czas w świetle dziennym.
