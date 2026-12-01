---
title: "Od komet po gromady galaktyk: budowa, badanie i ewolucja Wszechświata"
requirements: ["III.4", "III.5"]
minutes: 45
status: szkic
goals:
  - odróżnisz główne typy obiektów astronomicznych – od komet i planetoid aż po gwiazdy i galaktyki – i wyjaśnisz ich najważniejsze cechy,
  - wytłumaczysz, dlaczego warkocz komety zawsze jest skierowany od Słońca oraz dlaczego Pluton zaliczany jest do planet karłowatych,
  - wyjaśnisz główne dowody na rozszerzanie się i ewolucję Wszechświata od Wielkiego Wybuchu (prawo Hubble'a, przesunięcie ku czerwieni, mikrofalowe promieniowanie tła),
  - wskażesz, jakie informacje o kosmosie zdobywamy za pomocą teleskopów w różnych pasmach widma, sond kosmicznych i detektorów fal grawitacyjnych.
keywords: [obiekty astronomiczne, kometa, planeta karłowata, gwiazda, galaktyka, Wielki Wybuch, przesunięcie ku czerwieni, promieniowanie tła, fale grawitacyjne]
---

## Każdy teleskop to wehikuł czasu

Kiedy spoglądasz w bezchmurną noc na gwiazdę oddaloną od Ziemi o tysiąc lat świetlnych, nie widzisz jej takiej, jaka jest dzisiaj – widzisz jej obraz sprzed tysiąca lat, z czasów pierwszych królów Polski! Nawet Słońce oglądamy zawsze z ponad ośmiominutowym opóźnieniem.

Dzieje się tak dlatego, że światło biegnie przez próżnię ze skończoną prędkością $c \approx 300\,000\text{ km/s}$ (symbol $c$ pochodzi od łacińskiego słowa *celeritas* – szybkość). Im głębiej zaglądamy w przestrzeń, tym dawniejsze epoki Wszechświata widzimy na własne oczy. Zanim jednak cofniemy się w czasie niemal o $13{,}8\text{ miliarda lat}$, uporządkujmy nasz „kosmiczny adres” – od najmniejszych lodowych okruchów aż po gigantyczną sieć galaktyk.

## Kosmiczna hierarchia: mapa obiektów astronomicznych

Zanim przeczytasz tabelę, przejdź tę drabinę skal na rysunku – od rozmiarów planet po sąsiednią galaktykę.

```scene
model: fizyka/skala-kosmosu
title: Od planet do sąsiedniej galaktyki
caption: 'Najpierw rozmiary Słońca i planet w jednej skali, potem coraz dalsze „odjazdy kamery”. Linijka na dole podaje długość w skali rysunku. Umowność: planety stoją na jednej linii, a Drogę Mleczną rysujemy „z góry” – to model, nikt jej tak nie sfotografował.'
height: 440
controls:
  - id: widok
    label: Widok
    type: choice
    options: [{ value: rozmiary, label: rozmiary }, { value: uklad, label: Układ Słoneczny }, { value: galaktyka, label: Droga Mleczna }, { value: andromeda, label: Andromeda }]
    value: rozmiary
  - { id: wspolna, label: Jedna skala dla wszystkiego, type: toggle, value: false }
steps:
  - title: Gwiazda i planety w jednej skali
    text: 'Tu wszystkie ciała mają **prawdziwe proporcje rozmiarów**. Średnica Słońca to 109 średnic Ziemi, więc mieści się tylko jego brzeg. Jowisz ma średnicę ok. 11 Ziem, a i tak jest przy Słońcu drobiazgiem.'
    state: { widok: rozmiary, wspolna: false }
  - title: Dwie rodziny planet
    text: 'Cztery małe planety **skaliste** i cztery **olbrzymy**: gazowe (Jowisz, Saturn) oraz lodowe (Uran, Neptun). Księżyce, planetoidy i jądra komet są jeszcze mniejsze – w tej skali nie byłoby ich widać.'
    focus: olbrzymy
    state: { widok: rozmiary, wspolna: false }
  - title: Odległości w Układzie Słonecznym
    text: 'Teraz w skali są **odległości** (kropki planet są powiększone). Planety skaliste tłoczą się do $1{,}5\ \text{j.a.}$ od Słońca, Jowisz krąży $5{,}2\ \text{j.a.}$, Neptun aż $30\ \text{j.a.}$ od niego. Między Marsem a Jowiszem leży Pas Główny planetoid, a za Neptunem – Pas Kuipera z Plutonem; na rysunku ich nie ma.'
    state: { widok: uklad, wspolna: false }
  - title: Galaktyka – miliardy gwiazd
    text: 'Odjeżdżamy setki milionów razy dalej. Słońce jest jedną z setek miliardów gwiazd **Drogi Mlecznej** – spłaszczonego dysku z ramionami spiralnymi o średnicy ok. $100\,000$ lat świetlnych. Cały Układ Słoneczny jest tu o wiele mniejszy niż jedna kropka.'
    focus: galaktyka
    state: { widok: galaktyka, wspolna: false }
  - title: Tu jesteśmy
    text: 'Słońce nie leży w środku Galaktyki, tylko ok. $26\,000$ lat świetlnych od niego. Grawitacja całej Galaktyki trzyma je na orbicie wokół centrum – tak jak grawitacja Słońca trzyma planety.'
    focus: tu-jestesmy
    state: { widok: galaktyka, wspolna: false }
  - title: Sąsiednia galaktyka
    text: 'Galaktyka Andromedy leży ok. $2{,}5$ mln lat świetlnych od nas. Jej światło, które dziś wpada do teleskopu, wyruszyło $2{,}5$ mln lat temu – patrzysz w przeszłość. Obie galaktyki należą do tej samej grupy; większe skupiska to **gromady galaktyk**.'
    focus: andromeda
    state: { widok: andromeda, wspolna: false }
  - title: Twoja kolej
    text: 'Wróć do widoku rozmiarów i włącz **jedną skalę dla wszystkiego**. Sprawdź, ile szerokości rysunku dalej leżałaby Ziemia, a ile Neptun. Dlatego rozmiarów i odległości nie da się pokazać razem na jednym ekranie.'
    state: { widok: rozmiary, wspolna: true }
parts:
  - id: slonce
    name: Słońce
    text: 'Gwiazda: kula plazmy świecąca dzięki reakcjom termojądrowym w jądrze. Średnica ok. $1{,}39$ mln km, czyli 109 średnic Ziemi.'
  - id: planety-skaliste
    name: Planety skaliste
    text: 'Merkury, Wenus, Ziemia i Mars – małe planety o twardej powierzchni, krążące najbliżej Słońca (do ok. $1{,}5\ \text{j.a.}$).'
  - id: olbrzymy
    name: Olbrzymy
    text: 'Gazowe olbrzymy Jowisz i Saturn oraz lodowe olbrzymy Uran i Neptun. Krążą daleko od Słońca – od $5{,}2$ do $30\ \text{j.a.}$'
  - id: galaktyka
    name: Droga Mleczna
    text: 'Nasza Galaktyka: grawitacyjnie związany układ setek miliardów gwiazd, gazu, pyłu i ciemnej materii. Galaktyka spiralna o średnicy ok. $100\,000$ lat świetlnych.'
  - id: tu-jestesmy
    name: Tu jesteśmy
    text: 'Słońce z całym Układem Słonecznym, ok. $26\,000$ lat świetlnych od środka Galaktyki. Kółko znacznika jest ogromnie powiększone.'
  - id: andromeda
    name: Galaktyka Andromedy
    text: 'Najbliższa duża galaktyka spiralna, ok. $2{,}5$ mln lat świetlnych od nas. Widzimy ją z ukosa, dlatego wygląda jak spłaszczona elipsa.'
  - id: linijka
    name: Linijka
    text: 'Okrągła długość w skali bieżącego widoku – w kilometrach, jednostkach astronomicznych albo latach świetlnych – i czas, w jakim przebiega ją światło.'
```

Przestrzeń kosmiczna nie jest chaotycznym zbiorem losowych skał i światełek – układa się w wyraźną hierarchię obiektów (*astronomical objects*) powiązanych grawitacją. Oto przegląd siedmiu podstawowych klas obiektów od najmniejszych do największych:

| obiekt (PL / EN) | czym jest w istocie? | najważniejsze cechy i znane przykłady |
|---|---|---|
| **księżyce** (*moons / natural satellites*) | naturalne satelity krążące wokół planet lub planet karłowatych | bardzo zróżnicowane: skalisty i suchy Księżyc Ziemi, aktywny wulkanicznie Io, pokryta lodowym oceanem Europa (Jowisz), spowity gęstą atmosferą Tytan (Saturn) |
| **planetoidy / asteroidy** (*asteroids*) | skaliste lub metaliczne okruchy pozostałe z narodzin Układu Słonecznego | najczęściej nieregularne bryły bez atmosfery; większość krąży w Pasie Głównym między Marsem a Jowiszem (np. Westa, Bennu) |
| **komety** (*comets*) | „brudne kule śnieżne” z lodu wodnego, zamarzniętych gazów ($\text{CO}_2$, $\text{CH}_4$) i pyłu | poruszają się po silnie wydłużonych orbitach; blisko Słońca rozwijają świecącą otoczkę (komę) i spektakularny warkocz (np. Kometa Halleya) |
| **planety karłowate** (*dwarf planets*) | kuliste ciała krążące wokół Słońca, które **nie oczyściły** swojej orbity | za duże na zwykłe planetoidy, ale dzielą swoją ścieżkę z mnóstwem sąsiadów: Pluton i Eris (Pas Kuipera), Ceres (Pas Główny) |
| **planety** (*planets*) | duże, kuliste ciała krążące wokół gwiazdy, które oczyściły sąsiedztwo orbity i nie świecą własnym światłem termojądrowym | w Układzie Słonecznym dzielą się na: **skaliste** (*terrestrial*: Merkury, Wenus, Ziemia, Mars), **gazowe olbrzymy** (*gas giants*: Jowisz, Saturn) oraz **lodowe olbrzymy** (*ice giants*: Uran, Neptun); wokół innych gwiazd znamy już tysiące **egzoplanet** (*exoplanets*) |
| **gwiazdy** (*stars*) | potężne, rozżarzone kule plazmy świecące dzięki **reakcjom termojądrowym** w jądrze | równowaga między ściskającą grawitacją a ciśnieniem z syntezy wodoru w hel (np. Słońce, biała gwiazda ciągu głównego Syriusz, błękitny nadolbrzym Rigel, czerwony karzeł Proxima Centauri) |
| **galaktyki** (*galaxies*) | grawitacyjnie związane układy miliardów gwiazd, gazu, pyłu i ciemnej materii | spiralne (nasza **Droga Mleczna** – *Milky Way*, Galaktyka Andromedy), eliptyczne i nieregularne; łączą się w **grupy i gromady galaktyk** (*galaxy clusters*) oraz wielkoskalową **kosmiczną sieć** (*cosmic web*) |

### Dwie zagadki z Układu Słonecznego: warkocz komety i sprawa Plutona

**1. Głębokie „dlaczego?”: w którą stronę skierowany jest warkocz komety?**
Gdy widzisz zdjęcie komety z długim świetlistym warkoczem, instynkt podpowiada, że ciągnie się on za nią jak dym za pędzącą lokomotywą. To nieprawda! W próżni kosmicznej nie ma żadnego „wiatru powietrza”, który zwiewałby ogon do tyłu.

Kiedy kometa zbliża się do Słońca, ciepło sprawia, że zamarznięte gazy i lód na powierzchni jej jądra sublimują (przechodzą bezpośrednio w gaz), uwalniając chmurę gazu i pyłu. Wtedy do akcji wkraczają dwie potężne siły pochodzące ze Słońca: **wiatr słoneczny** (*solar wind* – pędzący strumień naładowanych cząstek wyrzucanych przez Słońce) oraz **ciśnienie promieniowania świetlnego** (*radiation pressure*). Oba te strumienie zdmuchują gaz i pył **zawsze promieniście OD Słońca**! Skutek bywa zaskakujący: kiedy kometa mija peryhelium i zaczyna oddalać się od Słońca, jej warkocz leci... **przed nią**!

```text
Kierunek warkocza komety w roznych punktach orbity:

                   <-- ruch   *//// warkocz (za kometa)
                          .-'   .'
                        .'     /
   warkocz   <==== (*)        (S)  Slonce (wiatr sloneczny i swiatlo
  (od Slonca)       |  \       \   dmuchaja promieniscie WE WSZYSTKIE STRONY)
                    v   '.      \
                  ruch    '-.    \
                             *\\\\ warkocz (leci PRZED kometa!)
                            ruch -->
```

**2. Dlaczego Pluton w 2006 roku zmienił kategorię na planetę karłowatą?**
Przez 76 lat Pluton uchodził za dziewiątą planetę Układu Słonecznego. Pod koniec XX i na początku XXI wieku teleskopy zaczęły jednak odkrywać w odległym **Pasie Kuipera** za Neptunem dziesiątki innych dużych lodowych obiektów – w tym Eris, obiekt niemal tak samo wielki i jeszcze masywniejszy niż Pluton! Astronomowie stanęli przed wyborem: albo za chwilę w szkolnych podręcznikach będzie 50 planet, albo trzeba stworzyć jasną definicję.

W 2006 roku Międzynarodowa Unia Astronomiczna (IAU) ustaliła trzy warunki, jakie musi spełniać planeta w Układzie Słonecznym: (1) krąży wokół Słońca, (2) ma wystarczającą masę, by własna grawitacja ukształtowała ją w niemal idealną kulę, (3) **oczyściła sąsiedztwo swojej orbity** z innych porównywalnych ciał (wchłonęła je albo wyrzuciła grawitacyjnie). Pluton spełnia warunki 1 i 2, ale krąży w gęstym roju podobnych obiektów Pasa Kuipera – nie „posprzątał” swojej ścieżki! Dlatego razem z Eris i Ceres trafił do nowej kategorii **planet karłowatych** (*dwarf planets*).

```callout
kind: ciekawostka
title: Skąd w Twoim ciele wzięły się atomy węgla, tlenu i żelaza?
text: 'Po narodzinach Wszechświata istniały niemal wyłącznie najlżejsze pierwiastki: wodór i hel. Dopiero we wnętrzach **gwiazd** w reakcjach termojądrowych oraz podczas gwałtownych wybuchów masywnych gwiazd jako **supernowe** (*supernovae*) powstały węgiel, tlen, wapń i żelazo. Kiedy gwiazdy kończyły życie (mniejsze jako białe karły, a najmasywniejsze jako gwiazdy neutronowe lub czarne dziury), rozsiewały te pierwiastki po galaktyce – z takich gwiezdnych popiołów powstała Ziemia i wszystkie żywe organizmy!'
```

## Jak ewoluował Wszechświat? Wielki Wybuch bez „środka wybuchu”

Przez stulecia nawet najwybitniejsi fizycy zakładali, że Wszechświat jako całość jest wieczny i niezmienny. Wszystko zmieniło się w XX wieku dzięki odkryciom, które pokazały, że kosmos ma swoją burzliwą historię i nieustannie się rozszerza!

Najpierw zobacz samo rozszerzanie na modelu: galaktyki jako naklejki na rozciąganej gumie.

```scene
model: fizyka/rozszerzanie-wszechswiata
title: Rozszerza się przestrzeń, nie galaktyki
caption: 'Kratka to rozciągliwa guma – sama przestrzeń, owale to naklejki-galaktyki. Odległości mierzymy po gumie, w centymetrach. Rysunek pokazuje widok z wybranej galaktyki: ona stoi w miejscu, a pozostałe się od niej oddalają. Guma ciągnie się poza kadr we wszystkie strony – model nie ma brzegu ani środka.'
height: 440
controls:
  - { id: skala, label: 'Czas: ile razy urosły odległości', type: slider, min: 0.5, max: 2, step: 0.05, value: 1, unit: '×' }
  - id: obserwator
    label: Obserwator w galaktyce
    type: choice
    options: [{ value: A, label: A }, { value: B, label: B }, { value: C, label: C }]
steps:
  - title: Trzy galaktyki na gumie
    text: 'Trzy naklejki w jednej linii: **B** leży 3 cm od **A**, a **C** – 6 cm od **A**. Patrzymy z galaktyki A. Kratka to guma, czyli sama przestrzeń.'
    state: { skala: 1, obserwator: A }
  - title: Guma rozciąga się dwa razy
    text: 'Każdy centymetr gumy stał się dwoma. Odległość A–B urosła z 3 do **6 cm** (przybyły 3 cm), a A–C z 6 do **12 cm** (przybyło 6 cm). Naklejki się nie powiększyły: galaktykę trzyma w całości jej własna grawitacja, rośnie tylko przestrzeń pomiędzy.'
    state: { skala: 2, obserwator: A }
  - title: 'Dalej – szybciej: prawo Hubble''a'
    text: 'Kółka to położenia na starcie, strzałki – przesunięcia. Między A i C jest dwa razy więcej gumy niż między A i B, więc w tym samym czasie przybywa tam dwa razy więcej centymetrów. C oddala się **dwa razy szybciej** niż B – prędkość ucieczki jest proporcjonalna do odległości: $v = H_0 \cdot d$.'
    focus: przesuniecia
    state: { skala: 2, obserwator: A }
  - title: Zamieszkaj w galaktyce B
    text: 'Teraz patrzymy z B. Obie sąsiadki, A i C, oddaliły się od niej z 3 do **6 cm**. Strzałki rozchodzą się od B tak samo, jak przed chwilą od A.'
    state: { skala: 2, obserwator: B }
  - title: Gdzie jest środek?
    text: 'Z galaktyki C obraz jest taki sam jak z A: bliższa B odsunęła się o 3 cm, dalsza A o 6 cm. Z **każdej** galaktyki widać ucieczkę pozostałych, więc żadna nie jest środkiem. Tak działa rozciąganie całej gumy naraz – inaczej niż wybuch w jednym punkcie.'
    state: { skala: 2, obserwator: C }
  - title: Cofamy film
    text: 'Przesuwamy czas wstecz: odległości maleją do **połowy** wartości ze startu (A–B 1,5 cm, A–C 3 cm), a kratki gęstnieją. Dawniej galaktyki były ciaśniej upakowane – Wszechświat był gęstszy i gorętszy. Cofając film o ok. $13{,}8$ mld lat, dochodzimy do **Wielkiego Wybuchu**.'
    state: { skala: 0.5, obserwator: A }
  - title: Twoja kolej
    text: 'Ustaw suwak na 1,5 i zmieniaj obserwatora. Sprawdź w podpisach odległości, że do dwa razy dalszej sąsiadki zawsze przybywa dwa razy więcej centymetrów. Niżej znajdziesz ten sam rachunek dla ciasta z rodzynkami.'
    state: { skala: 1.5, obserwator: B }
parts:
  - id: siatka
    name: Guma – przestrzeń
    text: 'Kratka rozciąga się wraz z czasem. To sama przestrzeń rośnie i rozsuwa galaktyki; one nie biegną przez nią jak samochody po drodze. Razem z gumą rozciąga się też fala światła biegnąca między galaktykami – stąd przesunięcie ku czerwieni.'
  - id: galaktyka-a
    name: Galaktyka A
    text: 'Gdy obserwator jest w A, wszystkie pozostałe galaktyki oddalają się od niej.'
  - id: galaktyka-b
    name: Galaktyka B
    text: 'Na starcie 3 cm od A i 3 cm od C. Z B widać dokładnie to samo prawo co z A.'
  - id: galaktyka-c
    name: Galaktyka C
    text: 'Na starcie 6 cm od A – dwa razy dalej niż B. Dlatego oddala się od A dwa razy szybciej.'
  - id: inne-galaktyki
    name: Inne galaktyki
    text: 'Też są sztywnymi naklejkami: nie rosną, tylko oddalają się od siebie razem z rozciąganą gumą.'
  - id: odleglosci
    name: Odległości od obserwatora
    text: 'Odległość na starcie, odległość teraz i w nawiasie – o ile się zmieniła. Przyrost jest proporcjonalny do odległości.'
  - id: przesuniecia
    name: Przesunięcia galaktyk
    text: 'Kółko – miejsce galaktyki na starcie, strzałka – jej przesunięcie. Strzałki zawsze rozchodzą się od obserwatora i są tym dłuższe, im dalej leży galaktyka.'
```

```steps
title: Trzy filary teorii Wielkiego Wybuchu (*Big Bang*)
steps:
  - icon: 🔴
    title: '1. Prawo Hubble''a i przesunięcie ku czerwieni (*redshift*)'
    text: 'W 1929 roku Edwin Hubble odkrył, że niemal wszystkie odległe galaktyki oddalają się od nas – i **im dalej się znajdują, tym szybciej uciekają** ($v = H_0 \cdot d$, gdzie $d$ to odległość galaktyki – ang. *distance*). Wiemy to z widma ich światła: gdy przestrzeń się rozciąga, rozciąga też biegnącą przez nią falę światła! Rośnie jej długość fali $\lambda$ (*wavelength*), czyli widmo przesuwa się w stronę barwy czerwonej (**przesunięcie ku czerwieni**, *redshift*).'
  - icon: 🍞
    title: '2. Analogia rosnącego ciasta z rodzynkami – gdzie był środek wybuchu?'
    text: 'Jeśli wyobrazisz sobie, że Wielki Wybuch ok. $13{,}8\text{ mld lat}$ temu był eksplozją granatu w jednym punkcie pustej przestrzeni, to wpadniesz w najczęstszą pułapkę! Pomyśl raczej o **cieście drożdżowym z rodzynkami** rosnącym w piekarniku. Rodzynki (galaktyki) nie biegną przez ciasto – to **samo ciasto (przestrzeń) puchnie** między nimi! Na którejkolwiek rodzynce usiądziesz, zobaczysz, że wszystkie inne się od Ciebie oddalają, i to tym szybciej, im są dalej. Wielki Wybuch zaszedł **wszędzie naraz** – nie ma jednego „środka” w przestrzeni!'
  - icon: 📡
    title: '3. Mikrofalowe promieniowanie tła (*Cosmic Microwave Background*, CMB)'
    text: 'W 1964 roku Arno Penzias i Robert Wilson przypadkowo wykryli za pomocą anteny radiowej słaby, równomierny szum płynący z każdego kierunku nieba. To **echo świetlne** z chwili, gdy Wszechświat miał zaledwie ok. $380\,000\text{ lat}$ i ostygł na tyle, że jądra połączyły się z elektronami w neutralne atomy, a kosmos stał się przezroczysty. Rozszerzanie przestrzeni rozciągnęło tamto gorące światło aż do zimnych mikrofal o temperaturze zaledwie $2{,}7\text{ K}$ ($-270{,}45^\circ\text{C}$).'
  - icon: ⚛️
    title: '4. Skład pierwotnej materii i zagadkowa ciemna strona kosmosu'
    text: 'Model gorącego początku dokładnie przewidział proporcje najlżejszych pierwiastków w pierwotnym kosmosie (ok. $75\%$ wodoru i $25\%$ helu pod względem masy). Co najbardziej intrygujące, dzisiejsze obserwacje pokazują, że cała zwykła materia (gwiazdy, planety, my) to zaledwie ok. **$5\%$** budżetu energetycznego Wszechświata! Około **$27\%$** stanowi niewidoczna **ciemna materia** (*dark matter*, spajająca galaktyki grawitacyjnie), a ok. **$68\%$** tajemnicza **ciemna energia** (*dark energy*), która wręcz przyspiesza rozszerzanie się kosmosu.'
done: Rozumiem dowody na ewolucję Wszechświata!
```

```callout
kind: definicja
title: Wielki Wybuch (*Big Bang*) i rozszerzanie się Wszechświata
text: 'Teoria **Wielkiego Wybuchu** opisuje ewolucję Wszechświata od stanu niewyobrażalnie wysokiej gęstości i temperatury około **$13{,}8\text{ miliarda lat}$ temu** poprzez gwałtowne rozszerzanie się i stygnięcie samej przestrzeni. Nie była to eksplozja „w przestrzeni”, lecz narodziny i rozciąganie się samej czasoprzestrzeni, dzięki czemu powstały najpierw cząstki elementarne, potem atomy wodoru i helu, a następnie pierwsze gwiazdy i galaktyki.'
```

Zobacz, jak w jednym rzucie oka wygląda analogia ciasta z rodzynkami oraz główne kamienie milowe historii naszego Wszechświata:

```text
Analogia rosnacego ciasta (rozszerza sie sama przestrzen, nie ma "srodka"):

  Przed wyrosnieciem:      (A)---(B)---(C)           odleglosc A-B = 2 cm, A-C = 4 cm
  Po wyrosnieciu (x2):     (A)------(B)------(C)     odleglosc A-B = 4 cm, A-C = 8 cm
                           B odsunelo sie od A o 2 cm, a dalsze C az o 4 cm!

Krotka os dziejow Wszechswiata:
  0 s           380 tys. lat     ok. 200 mln lat     ok. 9,2 mld lat        13,8 mld lat
  |------------------|------------------|-------------------|--------------------|
  Wielki Wybuch    pierwsze atomy     pierwsze gwiazdy    narodziny Slonca     DZISIAJ
  (goracy stan)    (emisja CMB)       i galaktyki         i Ziemi (4,6 mld     (przyspieszajaca
                                                          lat temu)             ekspansja)
```

Zestawmy też najważniejsze symbole i skróty, które spotkasz w fizyce kosmosu i astronomii – wraz z ich angielskimi i łacińskimi źródłami:

| pojęcie po polsku | po angielsku | symbol / skrót | skąd pochodzi symbol? |
|---|---|---|---|
| prędkość światła w próżni | *speed of light* | $c \approx 300\,000\text{ km/s}$ | z łac. *celeritas* (szybkość) |
| długość fali świetlnej | *wavelength* | $\lambda$ | grecka litera lambda; rośnie przy *redshift* |
| rok świetlny | *light-year* | $\text{ly}$ | skrót od *light-year* (jednostka odległości!) |
| stała Hubble'a | *Hubble constant* | $H_0$ | na cześć Edwina Hubble'a; wiąże prędkość ucieczki $v$ z odległością $d$ ($v = H_0 d$) |
| mikrofalowe promieniowanie tła | *Cosmic Microwave Background* | $\text{CMB}$ | pierwsze litery angielskiej nazwy |
| przesunięcie ku czerwieni | *redshift* | $z$ | miara względnego wydłużenia fali światła odległych galaktyk |

## Nowe oczy i uszy ludzkości: współczesne metody badania Wszechświata

Przez niemal 400 lat od czasów Galileusza astronomowie korzystali wyłącznie ze **światła widzialnego** – maleńkiego wycinka całego widma fal elektromagnetycznych. Co gorsza, nasza ziemska atmosfera działa jak filtr i falujące szkło: rozmazuje obrazy gwiazd i całkowicie blokuje promieniowanie rentgenowskie, gamma, ultrafiolet oraz znaczną część podczerwieni.

Współczesna astronomia otworzyła przed nami zupełnie nowe okna na kosmos – to tzw. **astronomia wielozakresowa i wieloaspektowa**:

| narzędzie badawcze | angielska nazwa | co rejestruje i gdzie pracuje? | co pozwala odkryć? |
|---|---|---|---|
| **teleskopy optyczne** | *optical telescopes* | światło widzialne; wielkie obserwatoria górskie (np. VLT w Chile) oraz kosmos (Teleskop Hubble'a) | dokładne obrazy galaktyk, gwiazd i mgławic; w kosmosie brak rozmycia przez atmosferę |
| **teleskopy podczerwone** | *infrared telescopes* | promieniowanie podczerwone (cieplne); głównie w kosmosie (np. Kosmiczny Teleskop Jamesa Webba – **JWST**, $1{,}5\text{ mln km}$ od Ziemi) | zaglądają przez gęste obłoki pyłu (narodziny gwiazd i planet), badają atmosfery egzoplanet oraz najstarsze galaktyki o ogromnym przesunięciu ku czerwieni |
| **radioteleskopy** | *radio telescopes* | fale radiowe i mikrofale (przenikają atmosferę i chmury!); pojedyncze czasze lub całe sieci (ALMA, Teleskop Horyzontu Zdarzeń – **EHT**) | zimny gaz międzygwiazdowy, pulsary, promieniowanie tła CMB, a w 2019 r. pierwszy obraz „cienia” supermasywnej czarnej dziury! |
| **teleskopy rentgenowskie i gamma** | *X-ray and gamma-ray observatories* | promieniowanie o najwyższej energii; **wyłącznie w kosmosie** (np. Chandra, Fermi), bo atmosfera je pochłania | najbardziej ekstremalne zjawiska: rozgrzana materia wpadająca do czarnych dziur, pozostałości po supernowych i rozbłyski gamma |
| **sondy kosmiczne i łaziki** | *space probes and rovers* | badania bezpośrednie „na miejscu” (np. Voyager 1 i 2, Parker Solar Probe, Perseverance na Marsie, Rosetta przy komecie) | analiza składu chemicznego gleby, atmosfer, pól magnetycznych i lodu w Układzie Słonecznym z bliska |
| **detektory fal grawitacyjnych** | *gravitational-wave detectors* | potężne interferometry laserowe na Ziemi (**LIGO** w USA, **Virgo** we Włoszech, **KAGRA** w Japonii) | od 2015 r. rejestrują mikroskopijne „zmarszczki” samej czasoprzestrzeni wywołane zderzeniami czarnych dziur i gwiazd neutronowych! |

```callout
kind: wskazowka
title: Dlaczego fale grawitacyjne to rewolucja na miarę lunety Galileusza?
text: 'Wszystkie teleskopy – od radiowych po rentgenowskie – odbierają fale elektromagnetyczne (światło). Tymczasem zderzające się czarne dziury nie emitują żadnego światła! Detektory **LIGO** i **Virgo** mierzą za pomocą wiązek lasera w kilkukilometrowych tunelach próżniowych zmiany odległości ok. 10 000 razy mniejsze niż średnica protonu! Dzięki temu po raz pierwszy w historii nie tylko „patrzymy” na Wszechświat, ale możemy też „usłyszeć” drgania samej czasoprzestrzeni.'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Ile kilometrów ma jeden rok świetlny?'
prompt: 'Rok świetlny (*light-year*, $\text{ly}$) brzmi jak jednostka czasu, ale w astronomii jest jednostką **odległości** – to droga, jaką światło w próżni ($c \approx 300\,000\text{ km/s}$) pokonuje w ciągu jednego roku ($1\text{ rok} \approx 3{,}156 \cdot 10^7\text{ s}$). Oblicz, ile kilometrów wynosi $1\text{ ly}$, a także ile minut leci światło ze Słońca na Ziemię ($d \approx 1{,}5 \cdot 10^8\text{ km}$).'
hint: 'Skorzystaj ze wzoru na drogę w ruchu jednostajnym $s = c \cdot t$, a dla czasu lotu ze Słońca ze wzoru $t = \frac{d}{c}$.'
intro: 'Dane: prędkość światła $c \approx 3{,}0 \cdot 10^5\text{ km/s}$, rok $t \approx 3{,}156 \cdot 10^7\text{ s}$, odległość Ziemia–Słońce $d \approx 1{,}5 \cdot 10^8\text{ km}$. Szukane: długość roku świetlnego w kilometrach i czas lotu światła ze Słońca na Ziemię.'
idea: 'Światło w próżni biegnie ze stałą prędkością, więc stosujemy wzór ruchu jednostajnego ze szkoły podstawowej: droga = prędkość · czas. Rok świetlny to droga przebyta w ciągu roku, a czas lotu ze Słońca – droga podzielona przez prędkość.'
parts:
  - label: 'a) jeden rok świetlny w kilometrach'
    task: 's = c \cdot t'
    steps:
      - eq: 's = 3{,}0 \cdot 10^5\text{ km/s} \cdot 3{,}156 \cdot 10^7\text{ s}'
        op: 'Mnożymy osobno liczby, osobno potęgi dziesiątki'
        why: 'Kolejność mnożenia nie ma znaczenia, więc grupujemy: $3{,}0 \cdot 3{,}156 \approx 9{,}47$ i $10^5 \cdot 10^7 = 10^{12}$ (wykładniki dodajemy). Sekundy się skracają i zostają kilometry – rok świetlny jest więc jednostką odległości, nie czasu.'
    final: '1\text{ ly} \approx 9{,}47 \cdot 10^{12}\text{ km}'
  - label: 'b) czas lotu światła ze Słońca na Ziemię'
    steps:
      - eq: 'd = c \cdot t'
        op: 'Dzielimy obie strony przez $c$'
        why: 'Szukany czas jest pomnożony przez prędkość; dzielenie obu stron przez $c$ zostawia samo $t$. Sens: ile sekund trzeba, żeby przy $300\,000\text{ km}$ na sekundę pokonać całą odległość.'
      - eq: 't = \frac{d}{c}'
        op: 'Podstawiamy dane'
      - eq: 't = \frac{1{,}5 \cdot 10^8\text{ km}}{3{,}0 \cdot 10^5\text{ km/s}}'
        op: 'Dzielimy osobno liczby, osobno potęgi'
        why: '$1{,}5 : 3{,}0 = 0{,}5$, a $10^8 : 10^5 = 10^3$ (wykładniki odejmujemy). Kilometry się skracają, a sekunda z mianownika mianownika przechodzi do licznika: $\frac{\text{km}}{\text{km/s}} = \text{s}$.'
      - eq: 't = 0{,}5 \cdot 10^3\text{ s} = 500\text{ s}'
        op: 'Zamieniamy na minuty i sekundy'
        why: 'Minuta ma $60\text{ s}$: $8$ pełnych minut to $480\text{ s}$, a reszta to $20\text{ s}$.'
    final: 't = 500\text{ s} = 8\text{ min } 20\text{ s}'
result: 'Jeden rok świetlny wynosi około $9{,}47 \cdot 10^{12}\text{ km}$ (niemal **9,5 biliona kilometrów**), a światło ze Słońca leci na Ziemię przez $500\text{ s}$, czyli **$8\text{ min } 20\text{ s}$**. Gdyby Słońce nagle zgasło, na Ziemi dowiedzielibyśmy się o tym dopiero po ponad ośmiu minutach!'
```

```reveal
title: 'Zadanie 2: Dlaczego Teleskop Jamesa Webba (JWST) ma gigantyczną osłonę przeciwsłoneczną?'
prompt: 'Kosmiczny Teleskop Jamesa Webba (JWST) obserwuje Wszechświat głównie w **podczerwieni** i wyposażony jest w pięciowarstwową osłonę termiczną wielkości kortu tenisowego, która chłodzi jego zwierciadło do temperatury poniżej $-220^\circ\text{C}$. Podaj dwa powody, dla których do badania najstarszych galaktyk wybrano właśnie podczerwień, oraz wyjaśnij rolę chłodzenia.'
hint: 'Pomyśl o przesunięciu ku czerwieni (redshift), pyle kosmicznym oraz o tym, jakie promieniowanie wysyła każdy ciepły przedmiot.'
answer: 'Po pierwsze, światło wyemitowane przez najstarsze, najdalsze galaktyki uległo na skutek rozszerzania się przestrzeni ogromnemu **przesunięciu ku czerwieni** – ze światła widzialnego i ultrafioletu rozciągnęło się aż do **podczerwieni**. Po drugie, fale podczerwone znacznie lepiej niż światło widzialne przenikają przez gęste obłoki pyłu, w których rodzą się gwiazdy i planety. Osłona i głębokie chłodzenie są niezbędne, ponieważ każdy ciepły obiekt sam emituje promieniowanie podczerwone – ciepły teleskop „oślepiłby” własne detektory!'
```

## Ułóż według skali i utrwal słowniczek

```order
task: 'Ułóż obiekty astronomiczne od NAJMNIEJSZEJ do NAJWIĘKSZEJ skali przestrzennej.'
items:
  - 'Jądro komety (kilka do kilkudziesięciu kilometrów średnicy)'
  - 'Księżyc Ziemi (średnica ok. $3474\text{ km}$)'
  - 'Planeta skalista – Ziemia (średnica ok. $12\,742\text{ km}$)'
  - 'Gazowy olbrzym – Jowisz (średnica ok. $140\,000\text{ km}$)'
  - 'Gwiazda – Słońce (średnica ok. $1{,}39\text{ mln km}$)'
  - 'Galaktyka – Droga Mleczna (średnica ok. $100\,000\text{ lat świetlnych}$)'
  - 'Gromada galaktyk (rozmiary rzędu milionów lat świetlnych)'
```

```flashcards
title: Słowniczek polsko-angielski – kosmos i kosmologia
cards:
  - { front: 'Planetoida i kometa', back: '*Asteroid* (skalista/metaliczna) oraz *comet* (lodowo-pyłowa z warkoczem skierowanym od Słońca)' }
  - { front: 'Planeta karłowata', back: '*Dwarf planet* – kulisty obiekt krążący wokół Słońca, który nie oczyścił swojej orbity (np. Pluton, Ceres, Eris)' }
  - { front: 'Przesunięcie ku czerwieni', back: '*Redshift* – wydłużenie fali świetlnej ($\lambda$) odległych galaktyk na skutek rozszerzania się przestrzeni' }
  - { front: 'Mikrofalowe promieniowanie tła (CMB)', back: '*Cosmic Microwave Background* – równomierna mikrofalowa poświata ($2{,}7\text{ K}$) z wczesnego Wszechświata' }
  - { front: 'Rok świetlny ($\text{ly}$)', back: '*Light-year* – jednostka **odległości** ($1\text{ ly} \approx 9{,}47 \cdot 10^{12}\text{ km}$), a nie czasu!' }
  - { front: 'Fale grawitacyjne', back: '*Gravitational waves* – rozchodzące się zaburzenia czasoprzestrzeni (wykrywane przez LIGO i Virgo)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Kometa minęła właśnie Słońce i oddala się od niego z ogromną prędkością. W którą stronę skierowany jest jej warkocz?'
    options:
      - text: 'W stronę przeciwną do Słońca – czyli w tym momencie leci przed kometą.'
        correct: true
      - text: 'Zawsze za kometą, przeciwnie do kierunku jej ruchu po orbicie.'
        feedback: 'W próżni nie ma powietrza, które zwiewałoby warkocz do tyłu! Warkocz zdmuchuje promieniście od Słońca wiatr słoneczny oraz ciśnienie światła.'
      - text: 'Prosto w stronę Słońca, ponieważ przyciąga go grawitacja Słońca.'
        feedback: 'Na lekkie cząsteczki gazu i drobny pył silniej od grawitacji działają odpychający wiatr słoneczny i ciśnienie promieniowania.'
  - question: 'Dlaczego w 2006 roku Pluton został zaklasyfikowany jako planeta karłowata, a nie pełnoprawna planeta?'
    options:
      - text: 'Nie oczyścił sąsiedztwa swojej orbity z innych podobnych obiektów Pasa Kuipera.'
        correct: true
      - text: 'Nie krąży wokół Słońca, tylko wokół Neptuna.'
        feedback: 'Pluton krąży bezpośrednio wokół Słońca (jego okres obiegu to ok. $248\text{ lat}$), nie jest księżycem Neptuna.'
      - text: 'Jest zbyt mały, by własna grawitacja nadała mu kulisty kształt.'
        feedback: 'Pluton jest niemal idealnie kulisty – spełnia warunek kształtu, ale nie spełnia trzeciego warunku definicji planety (oczyszczenia orbity).'
  - question: 'Co najlepiej oddaje sens rozszerzania się Wszechświata w teorii Wielkiego Wybuchu?'
    options:
      - text: 'Rozszerza się sama przestrzeń między gromadami galaktyk (jak rosnące ciasto z rodzynkami), więc nie istnieje jeden „środek wybuchu” w przestrzeni.'
        correct: true
      - text: 'Galaktyki zostały wyrzucone z jednego konkretnego punktu w istniejącej wcześniej pustej przestrzeni i lecą od niego we wszystkie strony.'
        feedback: 'To częste nieporozumienie! Gdyby tak było, istniałby uprzywilejowany środek i pusta granica. W rzeczywistości rozciąga się sama przestrzeń wszędzie naraz.'
      - text: 'Wraz z rozszerzaniem się Wszechświata proporcjonalnie rosną rozmiary Ziemi, Słońca i pojedynczych atomów.'
        feedback: 'W skali atomów, planet i pojedynczych galaktyk siły elektromagnetyczne i lokalna grawitacja utrzymują stałe rozmiary – rozszerzają się wielkie przestrzenie między gromadami galaktyk!'
  - question: 'Dlaczego teleskopy rentgenowskie (takie jak Chandra) muszą pracować na orbicie w kosmosie, a nie na szczytach wysokich gór na Ziemi?'
    options:
      - text: 'Ponieważ ziemska atmosfera niemal całkowicie pochłania promieniowanie rentgenowskie, zanim dotrze ono do powierzchni Ziemi.'
        correct: true
      - text: 'Ponieważ promieniowanie rentgenowskie nie rozchodzi się w obecności ziemskiej grawitacji.'
        feedback: 'Grawitacja nie zatrzymuje promieniowania rentgenowskiego – blokują je cząsteczki gazów w naszej atmosferze (co zresztą chroni życie na Ziemi!).'
      - text: 'Ponieważ na Ziemi nie można budować detektorów promieniowania rentgenowskiego.'
        feedback: 'Detektory rentgenowskie działają bez problemu na Ziemi (np. w szpitalnych aparatach RTG), ale kosmiczne promieniowanie rentgenowskie nie przebija się przez atmosferę.'
```

## Podsumowanie

- **Kosmiczna hierarchia** obejmuje: księżyce, skaliste planetoidy, lodowo-pyłowe **komety** (z warkoczem skierowanym zawsze **od Słońca** przez wiatr słoneczny i ciśnienie światła), **planety karłowate** (jak Pluton – kuliste, ale z nieoczyszczoną orbitą), **planety** (skaliste, gazowe i lodowe olbrzymy), świecące syntezą termojądrową **gwiazdy** oraz **galaktyki** tworzące gromady i kosmiczną sieć.
- **Rok świetlny ($\text{ly}$)** to jednostka **odległości** ($1\text{ ly} \approx 9{,}47 \cdot 10^{12}\text{ km}$); ponieważ światło biegnie ze skończoną prędkością $c$, obserwacja odległego kosmosu jest patrzeniem w przeszłość.
- Wszechświat ewoluuje od **Wielkiego Wybuchu** sprzed około **$13{,}8\text{ mld lat}$**: rozszerza się sama przestrzeń (analogia rosnącego ciasta z rodzynkami), bez jednego „środka wybuchu”.
- Kluczowe dowody tej ewolucji to **prawo Hubble'a i przesunięcie ku czerwieni** (*redshift*), **mikrofalowe promieniowanie tła (CMB)** o temperaturze $2{,}7\text{ K}$ oraz obfitość pierwotnego wodoru i helu.
- Współczesna astronomia łączy obserwacje w całym widmie fal elektromagnetycznych (radioteleskopy, teleskopy optyczne, podczerwony **JWST**, kosmiczne obserwatoria rentgenowskie) z bezpośrednimi misjami **sond kosmicznych** oraz rejestracją **fal grawitacyjnych** (**LIGO/Virgo**).
