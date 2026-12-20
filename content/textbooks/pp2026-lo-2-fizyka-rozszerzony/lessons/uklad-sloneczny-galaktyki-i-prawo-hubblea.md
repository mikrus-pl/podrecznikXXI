---
title: 'Od Układu Słonecznego po rozszerzający się Wszechświat i prawo Hubble''a'
requirements: ["IV.9", "IV.10"]
minutes: 45
status: recenzja
goals:
  - uporządkujesz hierarchiczną budowę kosmosu od planet i małych ciał Układu Słonecznego po Drogę Mleczną, Grupę Lokalną i gromady galaktyk,
  - zdefiniujesz i przeliczysz jednostki odległości w astronomii (jednostkę astronomiczną, rok świetlny i megaparsek) oraz obliczysz czasy podróży światła i sond kosmicznych,
  - wyjaśnisz fizyczny sens Wielkiego Wybuchu i rozszerzania się przestrzeni oraz uzasadnisz, dlaczego Wszechświat nie ma wyróżnionego środka ekspansji,
  - zastosujesz prawo Hubble'a do wyznaczania odległości i prędkości ucieczki galaktyk, odczytasz stałą Hubble'a z wykresu v(d) oraz oszacujesz wiek Wszechświata.
keywords: [Układ Słoneczny, Droga Mleczna, galaktyki, jednostka astronomiczna, rok świetlny, megaparsek, Wielki Wybuch, rozszerzanie się Wszechświata, prawo Hubble'a, stała Hubble'a, wiek Wszechświata]
---

## Podróż przez piętnaście rzędów wielkości

Gdy na mapie narysujesz Słońce wielkości grejpfruta ($14\ \text{cm}$ średnicy), Ziemia będzie ziarenkiem piasku o średnicy nieco ponad $1\ \text{mm}$ oddalonym o $15\ \text{m}$, a Neptun – drobną kuleczką odległą o prawie pół kilometra! W tej samej skali najbliższa sąsiednia gwiazda, Proxima Centauri, leżałaby już ponad **cztery tysiące kilometrów dalej** – za oceanem!

W kosmosie metry i kilometry natychmiast przestają wystarczać, a codzienna intuicja przestrzeni zawodzi jeszcze mocniej, gdy spoglądamy na odległe galaktyki: niemal wszystkie uciekają od nas, i to tym szybciej, im dalej się znajdują. Czy to znaczy, że nasza Galaktyka stoi w samym środku kosmicznego wybuchu?

W tej lekcji przejdziesz przez wszystkie piętra kosmicznej architektury, opanujesz astronomiczne jednostki odległości, a następnie z prawa Hubble'a wyznaczysz odległości galaktyk i oszacujesz wiek całego Wszechświata.

```recap
title: Zanim zaczniesz – przypomnij sobie obiekty kosmiczne, przedrostki SI, wykresy i kinematykę
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia przed obliczeniami astronomicznymi i kosmologicznymi.
tabs:
  - label: Obiekty kosmiczne – podstawy
    text: 'Układ Słoneczny tworzą Słońce, osiem planet, księżyce, planetoidy, obiekty transneptunowe i komety. W większej skali gwiazdy łączą się w galaktyki, a galaktyki w grupy i gromady.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/obiekty-kosmiczne-i-ewolucja-wszechswiata
    linkLabel: Otwórz lekcję podstawową o obiektach kosmicznych
  - label: Przedrostki SI i notacja naukowa
    text: 'Bardzo duże i bardzo małe liczby zapisujemy w postaci $a \cdot 10^n$ ($1 \le a < 10$); pamiętaj zwłaszcza o przedrostkach kilo ($10^3$), mega ($10^6$), giga ($10^9$) i tera ($10^{12}$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
  - label: Wykresy i nachylenie prostej
    text: 'Dla zależności liniowej $y = a x$ przechodzącej przez początek układu współczynnik kierunkowy (nachylenie) obliczamy jako $a = \frac{\Delta y}{\Delta x}$ dla dwóch odległych punktów leżących na dopasowanej prostej.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
  - label: Ruch jednostajny prostoliniowy
    text: 'Światło w próżni rozchodzi się ze stałą prędkością $c = 3{,}00 \cdot 10^8\ \text{m/s}$, więc droga przebyta przez impuls światła w czasie $t$ wynosi $s = c t$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/kinematyka-prostoliniowa-i-wykresy-ruchu
    linkLabel: Otwórz lekcję o kinematyce prostoliniowej
```

## Hierarchiczna budowa kosmosu: od Układu Słonecznego po gromady galaktyk

Zacznij od czterech kolejnych „odjazdów kamery” w interaktywnej scenie. Zwróć uwagę na linijkę skali u dołu ekranu oraz na przycisk wspólnej skali rozmiarów i odległości – natychmiast zobaczysz, jak pusta jest przestrzeń kosmiczna!

```scene
experiment: 'Porównaj wielkości w jednej skali. Przy zmianie jednostki odległości co stanie się z liczbą, a co z samą odległością?'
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

Uporządkujmy składniki kosmosu od najbliższych aż po największe znane struktury:

1. **Układ Słoneczny:**
   - **Słońce** – gwiazda skupiająca ponad $99{,}8\%$ całej masy układu; dzięki reakcjom syntezy termojądrowej wodoru w hel w swoim jądrze wypromieniowuje energię podtrzymującą życie na Ziemi.
   - **Cztery planety skaliste (wewnętrzne):** Merkury, Wenus, Ziemia i Mars – stosunkowo małe, o dużej średniej gęstości (ok. $3{,}9$–$5{,}5\ \text{g/cm}^3$) i twardej, skalistej powierzchni.
   - **Pas Główny planetoid** między orbitami Marsa i Jowisza – miliony skalnych i metalicznych ciał (największe z nich, planeta karłowata Ceres, ma średnicę ok. $940\ \text{km}$).
   - **Cztery planety olbrzymy (zewnętrzne):** **gazowe olbrzymy** (Jowisz i Saturn, zbudowane głównie z wodoru i helu) oraz **lodowe olbrzymy** (Uran i Neptun, bogate w zamarznięte pod wysokim ciśnieniem związki wody, amoniaku i metanu). Wszystkie olbrzymy mają systemy pierścieni i liczne księżyce.
   - **Obiekty transneptunowe i komety:** za orbitą Neptuna rozciąga się **Pas Kuipera** (m.in. planety karłowate Pluton, Eris, Makemake), a znacznie dalej sferyczny **Obłok Oorta** – rezerwuar lodowo-pyłowych jąder komet. Gdy kometa zbliży się do Słońca, jej lód sublimuje, tworząc świetlistą głowę (komę) i warkocz skierowany zawsze **od Słońca** pod wpływem wiatru słonecznego i ciśnienia światła.
2. **Droga Mleczna (nasza Galaktyka):** grawitacyjnie związany układ kilkuset miliardów gwiazd ($10^{11}$–$4 \cdot 10^{11}$), obłoków gazu i pyłu oraz niewidocznej bezpośrednio ciemnej materii. Ma kształt spłaszczonego dysku spiralnego z poprzeczką o średnicy około $100\,000$ lat świetlnych. Układ Słoneczny krąży w odległości ok. $26\,000$ lat świetlnych od centrum Galaktyki, wykonując jeden pełny obieg w ciągu około $230\ \text{mln lat}$ (tzw. rok galaktyczny).
3. **Grupa Lokalna, gromady i Wszechświat:** Droga Mleczna wraz z sąsiednią **Galaktyką Andromedy** (M31, odległą o ok. $2{,}5\ \text{mln}$ lat świetlnych), Galaktyką Trójkąta i kilkudziesięcioma mniejszymi galaktykami karłowatymi tworzy **Grupę Lokalną**. Większe skupiska to **gromady galaktyk** (np. Gromada w Pannie, licząca ponad tysiąc galaktyk) oraz **supergromady**, tworzące wielkoskalową kosmiczną sieć włókien i pustek. W całym obserwowalnym Wszechświecie istnieją setki miliardów galaktyk!

## Astronomiczne jednostki odległości

Do opisu tak różnych skal fizycy i astronomowie stosują trzy podstawowe jednostki odległości:

```callout
kind: definicja
title: Trzy podstawowe jednostki odległości w astronomii
text: |
  1. **Jednostka astronomiczna ($1\ \text{j.a.}$, ang. $1\ \text{AU}$):** średnia odległość Ziemi od Słońca, wygodna wewnątrz układów planetarnych:

  $$
  1\ \text{j.a.} \approx 1{,}496 \cdot 10^{11}\ \text{m} \approx 1{,}50 \cdot 10^8\ \text{km}
  $$

  2. **Rok świetlny ($1\ \text{ly}$):** odległość, jaką światło przebywa w próżni z prędkością $c \approx 2{,}998 \cdot 10^8\ \text{m/s}$ (w zadaniach przybliżaną zwykle jako $3{,}00 \cdot 10^8\ \text{m/s}$) w ciągu jednego roku juliańskiego ($1\ \text{rok} = 365{,}25\ \text{doby} = 3{,}15576 \cdot 10^7\ \text{s} \approx 3{,}156 \cdot 10^7\ \text{s}$), wygodna w skali odległości międzygwiazdowych i galaktycznych:

  $$
  1\ \text{ly} = c \cdot 1\ \text{rok} \approx 9{,}46 \cdot 10^{15}\ \text{m} \approx 6{,}32 \cdot 10^4\ \text{j.a.}
  $$

  3. **Parsek ($1\ \text{pc}$) i megaparsek ($1\ \text{Mpc} = 10^6\ \text{pc}$):** podstawowe jednostki w kosmologii i badaniach odległych galaktyk (jeden parsek odpowiada odległości, z której odcinek $1\ \text{j.a.}$ widać pod kątem paralaksy jednej sekundy łukowej, $1''$):

  $$
  1\ \text{pc} \approx 3{,}26\ \text{ly} \approx 3{,}09 \cdot 10^{16}\ \text{m}
  $$

  $$
  1\ \text{Mpc} = 10^6\ \text{pc} \approx 3{,}26 \cdot 10^6\ \text{ly} \approx 3{,}09 \cdot 10^{22}\ \text{m}
  $$
```

```callout
kind: uwaga
title: Rok świetlny to jednostka ODLEGŁOŚCI, a nie czasu!
text: |
  Choć w nazwie pojawia się słowo „rok”, rok świetlny mierzy **długość drogi**. Jednocześnie niesie niezwykłą informację o czasie: ponieważ światło biegnie ze skończoną prędkością $c$, oglądając gwiazdę odległą o $4{,}24\ \text{ly}$, widzimy ją taką, jaka była $4{,}24$ roku temu, a patrząc na Galaktykę Andromedy ($2{,}5\ \text{mln ly}$), widzimy światło wyemitowane $2{,}5$ miliona lat temu. Każdy teleskop działa jak wehikuł czasu pozwalający zaglądać w przeszłość Wszechświata!
```

```recap
title: Działania na potęgach dziesięciu i analiza jednostek
prompt: Rozwiń kartę przed pierwszym przykładem rachunkowym, jeśli chcesz odświeżyć bezpieczne przeliczanie jednostek w notacji naukowej.
tabs:
  - label: Potęgi o podstawie 10
    text: 'W ilorazie $\frac{a \cdot 10^m}{b \cdot 10^n} = \frac{a}{b} \cdot 10^{m-n}$ zawsze osobno dziel liczby dziesiętne i osobno odejmuj wykładniki (np. $\frac{10^{16}}{10^{11}} = 10^{16-11} = 10^5$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Kontrola jednostek i cyfry znaczące
    text: 'Zapisuj jednostki przy każdej liczbie w ułamku – skracające się metry lub kilometry gwarantują, że nie pomylono mnożenia z dzieleniem. Wynik końcowy zaokrąglaj zgodnie z liczbą cyfr znaczących danych.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach i cyfrach znaczących
```

Sprawdźmy w praktyce, jak ogromna jest przepaść dzieląca Układ Słoneczny nawet od najbliższej nam gwiazdy!

```derivation
title: 'Przykład 1 – odległość Proximy Centauri w metrach i j.a. oraz czas podróży sondy kosmicznej'
intro: 'Najbliższa Słońcu gwiazda, czerwony karzeł Proxima Centauri, znajduje się w odległości $d = 4{,}24\ \text{ly}$ od Ziemi. Przyjmujemy $1\ \text{ly} = 9{,}46 \cdot 10^{15}\ \text{m}$, $1\ \text{j.a.} = 1{,}496 \cdot 10^{11}\ \text{m}$ oraz $1\ \text{rok} = 3{,}156 \cdot 10^7\ \text{s}$. a) Wyraź odległość $d$ w metrach oraz w jednostkach astronomicznych. b) Oblicz, ile lat trwałaby podróż bezzałogowej sondy kosmicznej poruszającej się prostoliniowo ze stałą prędkością $v = 17{,}0\ \text{km/s}$ (zbliżoną do prędkości sondy Voyager 1) względem Słońca i Proximy Centauri.'
idea: 'Mnożymy odległość w latach świetlnych przez wartość jednego roku świetlnego w metrach, a następnie dzielimy wynik w metrach przez jedną jednostkę astronomiczną. Czas podróży wyznaczamy ze wzoru $t = \frac{d}{v}$ (po zamianie $v$ na $\text{m/s}$) i przeliczamy sekundy na lata.'
parts:
  - label: 'a) Odległość w metrach i w jednostkach astronomicznych'
    task: 'd\ [\text{m}] = \,?,\qquad d\ [\text{j.a.}] = \,?'
    steps:
      - text: 'Przeliczamy $4{,}24\ \text{ly}$ na metry:'
        eq: '\begin{gathered} d = 4{,}24 \cdot 9{,}46 \cdot 10^{15}\ \text{m} \\ = 40{,}11 \cdot 10^{15}\ \text{m} \approx 4{,}011 \cdot 10^{16}\ \text{m} \end{gathered}'
        op: 'Dzielimy odległość w metrach przez wartość jednej jednostki astronomicznej ($1{,}496 \cdot 10^{11}\ \text{m/j.a.}$)'
        why: 'Zapisujemy jedną cyfrę zapasu ($4{,}011$), aby uniknąć błędu zaokrąglenia w kolejnym dzieleniu.'
      - eq: '\begin{gathered} d = \frac{4{,}011 \cdot 10^{16}\ \text{m}}{1{,}496 \cdot 10^{11}\ \text{m/j.a.}} \\ \approx 2{,}681 \cdot 10^5\ \text{j.a.} \end{gathered}'
        op: 'Zaokrąglamy oba wyniki do trzech cyfr znaczących'
    final: '\begin{gathered} d \approx 4{,}01 \cdot 10^{16}\ \text{m}, \\ d \approx 2{,}68 \cdot 10^5\ \text{j.a.}\ (\text{ok. } 268\,000\ \text{j.a.}) \end{gathered}'
  - label: 'b) Czas podróży sondy kosmicznej'
    task: 't\ [\text{lat}] = \,?'
    steps:
      - text: 'Zamieniamy prędkość sondy na układ SI: $v = 17{,}0\ \text{km/s} = 1{,}70 \cdot 10^4\ \text{m/s}$ i obliczamy czas lotu w sekundach:'
        eq: '\begin{gathered} t = \frac{d}{v} = \frac{4{,}011 \cdot 10^{16}\ \text{m}}{1{,}70 \cdot 10^4\ \text{m/s}} \\ \approx 2{,}359 \cdot 10^{12}\ \text{s} \end{gathered}'
        op: 'Dzielimy otrzymany czas w sekundach przez długość jednego roku ($3{,}156 \cdot 10^7\ \text{s/rok}$)'
        why: 'Sprawdź jednostki: $\frac{\text{s}}{\text{s/rok}} = \text{rok}$.'
      - eq: '\begin{gathered} t = \frac{2{,}359 \cdot 10^{12}\ \text{s}}{3{,}156 \cdot 10^7\ \text{s/rok}} \\ \approx 7{,}475 \cdot 10^4\ \text{lat} \end{gathered}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
    final: 't \approx 7{,}48 \cdot 10^4\ \text{lat}\ (\text{ok. } 75\,000\ \text{lat})'
result: 'Sonda lecąca z prędkością $17\ \text{km/s}$ dotarłaby do najbliższej gwiazdy dopiero po niemal $75$ tysiącach lat! Jednocześnie sygnał radiowy (biegnący z prędkością światła $c$) pokonuje tę samą drogę w dokładnie $4{,}24$ roku.'
```

## Wielki Wybuch, rozszerzanie się przestrzeni i prawo Hubble'a

W 1929 roku amerykański astronom Edwin Hubble dokonał jednego z największych odkryć w dziejach nauki. Porównując odległości odległych galaktyk z przesunięciem ich linii widmowych ku czerwieni (świadczącym o oddalaniu się tych galaktyk), odkrył prostą, zadziwiającą prawidłowość: **niemal wszystkie odległe galaktyki oddalają się od nas, a ich prędkość ucieczki jest wprost proporcjonalna do odległości**!

Jak to możliwe, że wszystkie galaktyki uciekają od Drogi Mlecznej, a mimo to nasza Galaktyka wcale nie znajduje się w żadnym „centrum wybuchu”? Zobacz to bezpośrednio w interaktywnej scenie – zamień obserwatora między galaktykami A, B i C!

```scene
experiment: 'Zmień obserwatora, zachowując tę samą zmianę skali. Które galaktyki oddaliły się najbardziej? Czy widać wyróżniony środek?'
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

**Sprawdź na modelu.** Wybierz inną galaktykę jako miejsce obserwacji. Sprawdź na dwóch parach galaktyk, jak przy tym samym rozszerzeniu zmiana odległości zależy od odległości początkowej.

Trójwymiarowym odpowiednikiem rozciąganej gumy jest słynna **analogia rosnącego ciasta z rodzynkami**: gdy drożdżowe ciasto (przestrzeń) równomiernie pęcznieje w piekarniku, wszystkie rodzynki (gromady galaktyk) oddalają się od siebie nawzajem. Z perspektywy **każdej** rodzynki wszystkie pozostałe uciekają od niej tym szybciej, im dalej leżą – **nie istnieje żaden wyróżniony środek rozszerzania**! Ponadto same rodzynki (galaktyki, gwiazdy, Układ Słoneczny, a tym bardziej atomy) **nie rosną**, ponieważ utrzymują je lokalne, silne oddziaływania grawitacyjne lub elektromagnetyczne. Rozszerza się wyłącznie przestrzeń pomiędzy bardzo odległymi, niezwiązanymi grawitacyjnie grupami i gromadami galaktyk (na przykład bliska nam Galaktyka Andromedy jest z nami związana grawitacyjnie i dlatego zbliża się do Drogi Mlecznej, a nie oddala!).

Cofając w myślach film rozszerzania się Wszechświata, widzimy, że w przeszłości materia była coraz gęściej upakowana i coraz gorętsza. Około **$13{,}8$ miliarda lat temu** doszło do **Wielkiego Wybuchu** – początku ewolucji znanego nam, niezwykle gorącego i gęstego Wszechświata. Nie był to wybuch materii w istniejącej wcześniej pustej przestrzeni, lecz początek gwałtownej ekspansji samej przestrzeni!

```callout
kind: definicja
title: Prawo Hubble'a i czas Hubble'a (szacowanie wieku Wszechświata)
text: |
  Względna prędkość oddalania się (ucieczki) $v$ dalekich, niepowiązanych ze sobą lokalnie grawitacją galaktyk wskutek rozszerzania się przestrzeni (w zakresie prędkości $v \ll c$) jest wprost proporcjonalna do ich wzajemnej odległości $d$:

  $$
  v = H_0 \cdot d
  $$

  Współczynnik proporcjonalności **$H_0$** nazywamy **stałą Hubble'a** (jego współczesna wartość pomiarowa wynosi w przybliżeniu):

  $$
  H_0 \approx 70\ \frac{\text{km}}{\text{s}\cdot\text{Mpc}}
  $$

  Oznacza to, że z każdym kolejnym megaparsekiem odległości prędkość oddalania się galaktyki rośnie o około $70\ \text{km/s}$.

  **Szacowanie wieku Wszechświata (czas Hubble'a $t_H$):** jeśli w pierwszym przybliżeniu założymy, że tempo rozszerzania się przestrzeni było stałe od początku ekspansji, to czas $t_H$ potrzebny na oddalenie się dwóch galaktyk na obecną odległość $d$ wynosi:

  $$
  t_H = \frac{d}{v} = \frac{d}{H_0 \cdot d} = \frac{1}{H_0}
  $$

  Zwróć uwagę na wymiar stałej $H_0$ w jednostkach SI: skoro dzielimy prędkość $[\text{m/s}]$ przez odległość $[\text{m}]$, metry się skracają i dostajemy $[H_0] = \text{s}^{-1}$, zatem odwrotność $\frac{1}{H_0}$ ma dokładnie jednostkę **czasu** ($\text{s}$)!
```

```recap
title: Proporcjonalność prosta i wyznaczanie współczynnika kierunkowego z wykresu
prompt: Otwórz kartę przed dwoma przykładami z prawem Hubble'a i wykresem v(d), jeśli chcesz odświeżyć czytanie nachylenia prostej.
tabs:
  - label: Równanie prostej i współczynnik kierunkowy
    text: 'Prawo Hubble''a $v = H_0 \cdot d$ ma dokładnie postać funkcji liniowej $y = a x$ (z wyrazem wolnym $b = 0$). Współczynnik kierunkowy $a = \frac{v_2 - v_1}{d_2 - d_1}$ tej prostej jest liczbowo i wymiarowo równy stałej Hubble''a $H_0$!'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej i współczynniku kierunkowym
  - label: Dopasowanie prostej do danych pomiarowych
    text: 'Wyznaczając nachylenie z wykresu pomiarowego, nigdy nie bierz pojedynczego punktu pomiarowego odstającego od prostej – wybierz dwa szeroko rozstawione punkty leżące na dopasowanej linii trendu.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o dopasowaniu prostej do pomiarów
```

Przećwiczmy teraz stosowanie prawa Hubble'a w dwóch klasycznych przykładach: najpierw wyznaczymy odległość odległej galaktyki z jej prędkości ucieczki, a następnie wyznaczymy stałą $H_0$ z wykresu $v(d)$ i krok po kroku policzymy wiek Wszechświata w miliardach lat!

```derivation
title: 'Przykład 2 – odległość galaktyki z prawa Hubble''a i czas podróży jej światła'
intro: 'Analiza widma odległej galaktyki wykazała, że oddala się ona od nas z prędkością $v = 1{,}05 \cdot 10^4\ \text{km/s}$ ($10\,500\ \text{km/s}$). Przyjmujemy stałą Hubble''a $H_0 = 70\ \text{km/(s}\cdot\text{Mpc)}$ oraz $1\ \text{Mpc} = 3{,}26 \cdot 10^6\ \text{ly}$. Oblicz: a) odległość $d$ tej galaktyki w megaparsekach oraz w latach świetlnych, b) ile milionów lat temu zostało wyemitowane światło, które dociera dziś z tej galaktyki do ziemskich teleskopów.'
idea: 'Z prawa Hubble''a $v = H_0 d$ wyznaczamy $d = \frac{v}{H_0}$ – jednostki $\text{km/s}$ skracają się bezpośrednio i wynik otrzymujemy od razu w megaparsekach! Następnie przeliczamy megaparseki na lata świetlne.'
parts:
  - label: 'a) Odległość galaktyki w megaparsekach i latach świetlnych'
    task: 'd\ [\text{Mpc}] = \,?,\qquad d\ [\text{ly}] = \,?'
    steps:
      - text: 'Przekształcamy prawo Hubble''a $v = H_0 \cdot d$ względem odległości $d$:'
        eq: 'd = \frac{v}{H_0}'
        op: 'Podstawiamy $v = 10\,500\ \text{km/s}$ oraz $H_0 = 70\ \frac{\text{km}}{\text{s}\cdot\text{Mpc}}$ i kontrolujemy skracanie jednostek'
        why: 'Dzielenie $\text{km/s}$ przez $\frac{\text{km/s}}{\text{Mpc}}$ daje czystą jednostkę $\text{Mpc}$.'
      - eq: '\begin{gathered} d = \frac{10\,500\ \text{km/s}}{70\ \text{km/(s}\cdot\text{Mpc)}} \\ = 150\ \text{Mpc} \end{gathered}'
        op: 'Przeliczamy $150\ \text{Mpc}$ na lata świetlne ($1\ \text{Mpc} = 3{,}26 \cdot 10^6\ \text{ly}$)'
        why: 'Mnożymy $150 \cdot 3{,}26 = 489$, a potęga $10^6$ oznacza miliony lat świetlnych.'
      - eq: '\begin{gathered} d = 150 \cdot 3{,}26 \cdot 10^6\ \text{ly} \\ = 489 \cdot 10^6\ \text{ly} = 4{,}89 \cdot 10^8\ \text{ly} \end{gathered}'
        op: 'Zestawiamy wynik w megaparsekach i latach świetlnych'
    final: 'd = 150\ \text{Mpc} = 4{,}89 \cdot 10^8\ \text{ly}\ (489\ \text{mln ly})'
  - label: 'b) Czas podróży światła od galaktyki do Ziemi'
    task: 't_{\text{emisji}} = \,?'
    steps:
      - text: 'Ponieważ w ciągu jednego roku światło pokonuje odległość $1\ \text{ly}$, światło biegnące z odległości ok. $489\ \text{mln ly}$ podróżowało w przybliżeniu:'
        eq: 't_{\text{emisji}} \approx \frac{d}{c} = \frac{489 \cdot 10^6\ \text{ly}}{1\ \text{ly/rok}} = 489\ \text{mln lat}'
        op: 'Zapisujemy wniosek astronomiczny'
        why: 'Ponieważ prędkość ucieczki galaktyki stanowi zaledwie $3{,}5\%$ prędkości światła ($v \ll c$), przyrost odległości w trakcie biegu światła jest niewielki i stosujemy przybliżenie $t \approx \frac{d}{c}$.'
    final: 't_{\text{emisji}} \approx 489\ \text{mln lat temu}'
result: 'Światło podróżowało do nas około pół miliarda lat. Dla porównania, 489 mln lat temu na Ziemi dobiegał końca kambr. To przybliżenie czasu podróży światła jest zbyt zgrubne, by ustalić dokładny okres geologiczny w chwili emisji.'
```

```derivation
prediction:
  question: 'Na osi poziomej odkładasz odległość, na pionowej prędkość oddalania. Jak z prostej odczytać stałą Hubble’a?'
  choices:
    - label: '$\Delta v/\Delta d$'
      spoken: 'Zmiana prędkości przez zmianę odległości'
      correct: true
      feedback: 'W równaniu $v=H_0d$ współczynnik przy $d$ to nachylenie. Wybierz dwa odległe punkty prostej, aby zmniejszyć względny wpływ błędu odczytu.'
    - label: '$\Delta d/\Delta v$'
      spoken: 'Zmiana odległości przez zmianę prędkości'
      correct: false
      feedback: 'Sprawdź jednostkę. Odległość podzielona przez prędkość daje czas, czyli odwrotność szukanej wielkości.'
title: 'Przykład 3 – wyznaczenie stałej Hubble''a z wykresu v(d) i oszacowanie wieku Wszechświata'
intro: 'Astronomowie zmierzyli odległości $d$ i prędkości ucieczki $v$ grupy odległych galaktyk, a następnie dopasowali do punktów pomiarowych na wykresie $v(d)$ prostą przechodzącą przez początek układu współrzędnych. Dwa odległe punkty leżące na tej prostej mają współrzędne $(d_1, v_1) = (50\ \text{Mpc},\ 3500\ \text{km/s})$ oraz $(d_2, v_2) = (250\ \text{Mpc},\ 17\,500\ \text{km/s})$. Przyjmij $1\ \text{Mpc} = 3{,}09 \cdot 10^{22}\ \text{m}$ oraz $1\ \text{rok} = 3{,}156 \cdot 10^7\ \text{s}$. a) Wyznacz z nachylenia prostej stałą Hubble''a $H_0$ w $\text{km/(s}\cdot\text{Mpc)}$ oraz przelicz ją na jednostkę SI ($\text{s}^{-1}$). b) Oszacuj wiek Wszechświata jako czas Hubble''a $t_H = \frac{1}{H_0}$ w sekundach i w miliardach lat.'
idea: 'Nachylenie prostej na wykresie $v(d)$ daje od razu $H_0 = \frac{v_2 - v_1}{d_2 - d_1}$. Aby policzyć czas Hubble''a $t_H = \frac{1}{H_0}$ w sekundach, musimy zamienić zarówno kilometry w liczniku, jak i megaparseki w mianowniku na wspólną jednostkę długości – metry – tak aby metry się skróciły!'
parts:
  - label: 'a) Stała Hubble''a z nachylenia prostej i zamiana na jednostkę SI'
    task: 'H_0\ \left[\frac{\text{km}}{\text{s}\cdot\text{Mpc}}\right] = \,?,\qquad H_0\ [\text{s}^{-1}] = \,?'
    steps:
      - text: 'Zapisujemy wzór na współczynnik kierunkowy (nachylenie) prostej dopasowanej do danych na wykresie $v(d)$:'
        eq: 'H_0 = \frac{\Delta v}{\Delta d} = \frac{v_2 - v_1}{d_2 - d_1}'
        op: 'Podstawiamy współrzędne obu punktów odczytanych z dopasowanej prostej'
        why: 'Prosta przechodzi przez początek układu $(0, 0)$, a wybór dwóch szeroko rozstawionych punktów na prostej zmniejsza wpływ błędów odczytu.'
      - eq: '\begin{gathered} H_0 = \frac{17\,500\ \text{km/s} - 3500\ \text{km/s}}{250\ \text{Mpc} - 50\ \text{Mpc}} \\ = \frac{14\,000\ \text{km/s}}{200\ \text{Mpc}} = 70{,}0\ \frac{\text{km}}{\text{s}\cdot\text{Mpc}} \end{gathered}'
        op: 'Zamieniamy w liczniku kilometry na metry ($70{,}0\ \text{km} = 7{,}00 \cdot 10^4\ \text{m}$) i w mianowniku $1\ \text{Mpc}$ na metry ($3{,}09 \cdot 10^{22}\ \text{m}$)'
        why: 'Dopiero po wyrażeniu obu długości w metrach możemy skrócić jednostkę długości i otrzymać czystą odwrotność sekundy ($\text{s}^{-1}$).'
      - eq: '\begin{gathered} H_0 = \frac{7{,}00 \cdot 10^4\ \text{m/s}}{3{,}09 \cdot 10^{22}\ \text{m}} \\ \approx 2{,}265 \cdot 10^{-18}\ \text{s}^{-1} \end{gathered}'
        op: 'Zestawiamy obie postaci stałej Hubble''a (z trzema cyframi znaczącymi)'
    final: '\begin{gathered} H_0 = 70{,}0\ \frac{\text{km}}{\text{s}\cdot\text{Mpc}} \\ \approx 2{,}27 \cdot 10^{-18}\ \text{s}^{-1} \end{gathered}'
  - label: 'b) Czas Hubble''a (szacowany wiek Wszechświata)'
    task: 't_H\ [\text{s}] = \,?,\qquad t_H\ [\text{mld lat}] = \,?'
    steps:
      - text: 'Obliczamy czas Hubble''a $t_H = \frac{1}{H_0}$, korzystając z niezaokrąglonej wartości $H_0 \approx 2{,}265 \cdot 10^{-18}\ \text{s}^{-1}$:'
        eq: '\begin{gathered} t_H = \frac{1}{H_0} = \frac{1}{2{,}265 \cdot 10^{-18}\ \text{s}^{-1}} \\ \approx 4{,}415 \cdot 10^{17}\ \text{s} \end{gathered}'
        op: 'Dzielimy otrzymany czas w sekundach przez liczbę sekund w jednym roku ($3{,}156 \cdot 10^7\ \text{s/rok}$)'
        why: 'Miliard lat to $10^9\ \text{lat}$, więc wynik rzędu $10^{10}\ \text{lat}$ wyrażamy wygodnie jako kilkanaście miliardów lat.'
      - eq: '\begin{gathered} t_H = \frac{4{,}415 \cdot 10^{17}\ \text{s}}{3{,}156 \cdot 10^7\ \text{s/rok}} \\ \approx 1{,}399 \cdot 10^{10}\ \text{lat} \approx 14{,}0\ \text{mld lat} \end{gathered}'
        op: 'Zaokrąglamy oba wyniki do trzech cyfr znaczących'
    final: 't_H \approx 4{,}42 \cdot 10^{17}\ \text{s} \approx 14{,}0\ \text{mld lat}'
result: 'Proste oszacowanie $t_H = \frac{1}{H_0} \approx 14{,}0\ \text{mld lat}$ (dla modelu o stałym tempie ekspansji) jest uderzająco bliskie najdokładniejszemu wynikowi współczesnej kosmologii ($13{,}8\ \text{mld lat}$), w którym uwzględnia się zarówno wczesne hamowanie ekspansji przez grawitację, jak i późniejsze przyspieszanie przypisywane ciemnej energii!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zwracając szczególną uwagę na jednostki i potęgi dziesięciu, a potem sprawdź rozwiązania krok po kroku.

```reveal
title: 'Zadanie 1 – sygnał radiowy z Neptuna i porównanie skali galaktyk'
prompt: 'Przyjmij $1\ \text{j.a.} = 1{,}496 \cdot 10^{11}\ \text{m}$ oraz prędkość światła i fal radiowych w próżni $c = 3{,}00 \cdot 10^8\ \text{m/s}$. a) Gdy Ziemia i Neptun znajdują się po tej samej stronie Słońca, dzieli je odległość $d = 29{,}0\ \text{j.a.}$ Oblicz w minutach i godzinach, ile czasu potrzebuje sygnał radiowy z sondy przy Neptunie, aby dotrzeć na Ziemię. b) Średnica Drogi Mlecznej wynosi około $D = 1{,}0 \cdot 10^5\ \text{ly}$, a odległość do Galaktyki Andromedy $L = 2{,}5 \cdot 10^6\ \text{ly}$. Ile średnic Drogi Mlecznej mieści się między naszą Galaktyką a Galaktyką Andromedy?'
hint: 'W podpunkcie a) przelicz najpierw $29{,}0\ \text{j.a.}$ na metry, a potem policz $t = \frac{d}{c}$ w sekundach i podziel przez $60$ (minuty) oraz przez $3600$ (godziny). W podpunkcie b) obie długości są już w latach świetlnych – po prostu je podziel!'
idea: 'W Układzie Słonecznym opóźnienie sygnałów radiowych mierzymy w minutach i godzinach; w skali galaktycznej okazuje się, że duże galaktyki są względem swoich własnych rozmiarów zadziwiająco blisko siebie.'
parts:
  - label: 'a) Czas dotarcia sygnału radiowego z Neptuna'
    task: 't = \,?'
    steps:
      - text: 'Przeliczamy odległość $d = 29{,}0\ \text{j.a.}$ na metry:'
        eq: '\begin{gathered} d = 29{,}0 \cdot 1{,}496 \cdot 10^{11}\ \text{m} \\ \approx 4{,}338 \cdot 10^{12}\ \text{m} \end{gathered}'
        op: 'Obliczamy czas biegu fali radiowej ze wzoru $t = \frac{d}{c}$'
        why: 'Fale radiowe są falami elektromagnetycznymi, więc w próżni biegną dokładnie z prędkością światła $c = 3{,}00 \cdot 10^8\ \text{m/s}$.'
      - eq: '\begin{gathered} t = \frac{d}{c} = \frac{4{,}338 \cdot 10^{12}\ \text{m}}{3{,}00 \cdot 10^8\ \text{m/s}} \\ \approx 1{,}446 \cdot 10^4\ \text{s} = 14\,460\ \text{s} \end{gathered}'
        op: 'Zamieniamy sekundy na minuty (dzieląc przez $60$) oraz na godziny (dzieląc przez $3600$)'
        why: 'Ponieważ $1\ \text{min} = 60\ \text{s}$ oraz $1\ \text{h} = 60\ \text{min}$, dzielimy czas kolejno przez $60$.'
      - eq: '\begin{gathered} t = \frac{14\,460}{60}\ \text{min} = 241\ \text{min} \\ = \frac{241}{60}\ \text{h} \approx 4{,}02\ \text{h} \end{gathered}'
        op: 'Zestawiamy wynik z trzema cyframi znaczącymi'
    final: 't \approx 241\ \text{min} \approx 4{,}02\ \text{h}\ (\text{ok. } 4\ \text{h}\ 1\ \text{min})'
  - label: 'b) Liczba średnic Drogi Mlecznej dzieląca ją od Andromedy'
    task: 'N = \frac{L}{D} = \,?'
    steps:
      - text: 'Dzielimy odległość między galaktykami $L$ przez średnicę Drogi Mlecznej $D$ (lata świetlne skracają się):'
        eq: '\begin{gathered} N = \frac{2{,}5 \cdot 10^6\ \text{ly}}{1{,}0 \cdot 10^5\ \text{ly}} \\ = 2{,}5 \cdot 10^{6-5} = 25 \end{gathered}'
        op: 'Zapisujemy wynik'
    final: 'N = 25\ \text{średnic Drogi Mlecznej}'
result: 'Zauważ niezwykły kontrast: najbliższa gwiazda leży w odległości ponad $28$ milionów średnic Słońca od nas, natomiast najbliższa duża galaktyka (Andromeda) leży w odległości zaledwie $25$ średnic naszej Galaktyki – dlatego zderzenia galaktyk są w kosmosie powszechne, choć same gwiazdy w nich niemal nigdy się nie zderzają!'
```

```reveal
title: 'Zadanie 2 – rosnące ciasto z rodzynkami jako model prawa Hubble''a'
prompt: 'W surowym cieście drożdżowym leżą w jednej linii trzy rodzynki A, B i C: odległość początkowa A–B wynosi $d_{0B} = 4{,}0\ \text{cm}$, a odległość początkowa A–C wynosi $d_{0C} = 10{,}0\ \text{cm}$. W ciągu $\Delta t = 30\ \text{min}$ ciasto rośnie równomiernie tak, że wszystkie odległości w cieście zwiększają się o $50\%$ (mnożą się przez $1{,}5$). a) Oblicz przyrosty odległości $\Delta d_B$, $\Delta d_C$ oraz średnie prędkości oddalania się $v_B$ i $v_C$ rodzynek B i C względem rodzynki A. b) Sprawdź, że iloraz prędkości oddalania się przez odległość początkową ($\frac{v}{d_0}$) ma identyczną wartość dla obu rodzynek – tak jak stała Hubble''a $H_0$!'
hint: 'Wzrost o $50\%$ oznacza $\Delta d = 0{,}50 \cdot d_0$. Średnią prędkość oddalania się oblicz jako $v = \frac{\Delta d}{\Delta t}$ w $\text{cm/min}$, a następnie policz $H_B = \frac{v_B}{d_{0B}}$ i $H_C = \frac{v_C}{d_{0C}}$.'
idea: 'Równomierne skalowanie całej przestrzeni sprawia, że przyrost odległości jest proporcjonalny do samej odległości, co automatycznie generuje liniowe prawo Hubble''a $v = H \cdot d_0$.'
parts:
  - label: 'a) Przyrosty odległości i średnie prędkości oddalania się'
    task: 'v_B = \,?,\qquad v_C = \,?'
    steps:
      - text: 'Obliczamy przyrosty odległości obu rodzynek od rodzynki A ($\Delta d = 0{,}50\,d_0$ dla wzrostu o $50\%$):'
        eq: '\begin{gathered} \Delta d_B = 0{,}50\,d_{0B} = 0{,}50 \cdot 4{,}0\ \text{cm} = 2{,}0\ \text{cm} \\ \Delta d_C = 0{,}50\,d_{0C} = 0{,}50 \cdot 10{,}0\ \text{cm} = 5{,}0\ \text{cm} \end{gathered}'
        op: 'Dzielimy oba przyrosty przez czas wyrastania ciasta $\Delta t = 30\ \text{min}$ zgodnie ze wzorem $v = \frac{\Delta d}{\Delta t}$'
        why: 'Rodzynka C leży $2{,}5$ razy dalej od A niż rodzynka B, więc w tym samym czasie odsuwa się $2{,}5$ razy dalej i ma $2{,}5$ razy większą prędkość.'
      - eq: '\begin{gathered} v_B = \frac{2{,}0\ \text{cm}}{30\ \text{min}} = \frac{1}{15}\ \frac{\text{cm}}{\text{min}} \approx 0{,}067\ \frac{\text{cm}}{\text{min}} \\ v_C = \frac{5{,}0\ \text{cm}}{30\ \text{min}} = \frac{1}{6}\ \frac{\text{cm}}{\text{min}} \approx 0{,}167\ \frac{\text{cm}}{\text{min}} \end{gathered}'
        op: 'Zestawiamy obie prędkości'
    final: '\begin{gathered} v_B = \frac{1}{15}\ \text{cm/min} \approx 0{,}067\ \text{cm/min}, \\ v_C = \frac{1}{6}\ \text{cm/min} \approx 0{,}167\ \text{cm/min} \end{gathered}'
  - label: 'b) Sprawdzenie stałej „Hubble''a” dla ciasta'
    task: 'H_B = \frac{v_B}{d_{0B}} = \,?,\qquad H_C = \frac{v_C}{d_{0C}} = \,?'
    steps:
      - text: 'Dzielimy prędkość oddalania się każdej rodzynki przez jej odległość początkową (centymetry się skracają):'
        eq: '\begin{gathered} H_B = \frac{\frac{1}{15}\ \text{cm/min}}{4{,}0\ \text{cm}} = \frac{1}{60}\ \text{min}^{-1} \\ H_C = \frac{\frac{1}{6}\ \text{cm/min}}{10{,}0\ \text{cm}} = \frac{1}{60}\ \text{min}^{-1} \end{gathered}'
        op: 'Porównujemy oba wyniki i zauważamy sens fizyczny odwrotności $\frac{1}{H}$'
        why: 'Odwrotność $\frac{1}{H} = 60\ \text{min}$ to czas, po jakim przy takim samym tempie wzrostu odległości wzrosłyby o $100\%$ (podwoiłyby się)!'
    final: 'H_B = H_C = \frac{1}{60}\ \text{min}^{-1} \approx 0{,}0167\ \text{min}^{-1}'
```

```reveal
title: 'Zadanie 3 – obliczenia z prawa Hubble''a dla danych satelity Planck'
prompt: 'Pomiary mikrofalowego promieniowania tła wykonane przez obserwatorium kosmiczne Planck dały wartość stałej Hubble''a $H_0 = 67{,}4\ \text{km/(s}\cdot\text{Mpc)}$. Przyjmij $1\ \text{Mpc} = 3{,}26 \cdot 10^6\ \text{ly} = 3{,}09 \cdot 10^{22}\ \text{m}$ oraz $1\ \text{rok} = 3{,}156 \cdot 10^7\ \text{s}$. a) Odległa galaktyka leży w odległości $d = 3{,}26 \cdot 10^8\ \text{ly}$ od Ziemi. Oblicz tę odległość w megaparsekach oraz prędkość ucieczki $v$ tej galaktyki (w $\text{km/s}$ i jako procent prędkości światła $c = 3{,}00 \cdot 10^5\ \text{km/s}$). b) Oblicz czas Hubble''a $t_H = \frac{1}{H_0}$ w miliardach lat odpowiadający tej wartości stałej $H_0$.'
hint: 'W podpunkcie a) najpierw podziel $3{,}26 \cdot 10^8\ \text{ly}$ przez $3{,}26 \cdot 10^6\ \text{ly/Mpc}$, a potem podstaw wynik do $v = H_0 d$. W podpunkcie b) przelicz $H_0$ na $\text{s}^{-1}$, policz $\frac{1}{H_0}$ i zamień sekundy na lata.'
idea: 'Przeliczenie na megaparseki upraszcza rachunek do mnożenia przez $100$, a porównanie czasu Hubble''a dla $H_0 = 67{,}4$ i $H_0 = 70$ pokazuje, że mniejsza stała Hubble''a (wolniejsza ekspansja) oznacza większy szacowany wiek Wszechświata.'
parts:
  - label: 'a) Odległość w megaparsekach i prędkość ucieczki galaktyki'
    task: 'd\ [\text{Mpc}] = \,?,\qquad v = \,?'
    steps:
      - text: 'Przeliczamy odległość $d$ z lat świetlnych na megaparseki:'
        eq: 'd = \frac{3{,}26 \cdot 10^8\ \text{ly}}{3{,}26 \cdot 10^6\ \text{ly/Mpc}} = 100\ \text{Mpc}'
        op: 'Stosujemy prawo Hubble''a $v = H_0 \cdot d$'
        why: 'Megaparseki w liczniku i mianowniku skracają się, zostawiając prędkość w $\text{km/s}$.'
      - eq: '\begin{gathered} v = 67{,}4\ \frac{\text{km}}{\text{s}\cdot\text{Mpc}} \cdot 100\ \text{Mpc} \\ = 6740\ \text{km/s} \end{gathered}'
        op: 'Obliczamy udział tej prędkości w prędkości światła $c = 3{,}00 \cdot 10^5\ \text{km/s}$'
        why: 'Sprawdzenie stosunku $\frac{v}{c}$ potwierdza, że $v \ll c$, więc wolno stosować klasyczną, nierelatywistyczną postać prawa Hubble''a.'
      - eq: '\begin{gathered} \frac{v}{c} \cdot 100\% = \frac{6740\ \text{km/s}}{3{,}00 \cdot 10^5\ \text{km/s}} \cdot 100\% \\ \approx 2{,}25\% \end{gathered}'
        op: 'Zestawiamy wyniki końcowe'
    final: '\begin{gathered} d = 100\ \text{Mpc}, \\ v = 6740\ \text{km/s}\ (\text{ok. } 2{,}25\%\,c) \end{gathered}'
  - label: 'b) Czas Hubble''a dla wartości z misji Planck'
    task: 't_H = \,?'
    steps:
      - text: 'Zamieniamy $H_0 = 67{,}4\ \text{km/(s}\cdot\text{Mpc)}$ na jednostkę SI ($\text{s}^{-1}$):'
        eq: '\begin{gathered} H_0 = \frac{6{,}74 \cdot 10^4\ \text{m/s}}{3{,}09 \cdot 10^{22}\ \text{m}} \\ \approx 2{,}181 \cdot 10^{-18}\ \text{s}^{-1} \end{gathered}'
        op: 'Obliczamy czas Hubble''a w sekundach jako odwrotność $t_H = \frac{1}{H_0}$'
        why: 'Odwrotność jednostki $\text{s}^{-1}$ daje podstawową jednostkę czasu w układzie SI – sekundę.'
      - eq: 't_H = \frac{1}{2{,}181 \cdot 10^{-18}\ \text{s}^{-1}} \approx 4{,}585 \cdot 10^{17}\ \text{s}'
        op: 'Przeliczamy sekundy na lata, dzieląc przez $3{,}156 \cdot 10^7\ \text{s/rok}$'
        why: 'Im mniejsza wartość $H_0$, tym wolniej rosły odległości i tym więcej czasu zajęło Wszechświatowi osiągnięcie dzisiejszych rozmiarów.'
      - eq: 't_H = \frac{4{,}585 \cdot 10^{17}\ \text{s}}{3{,}156 \cdot 10^7\ \text{s/rok}} \approx 1{,}453 \cdot 10^{10}\ \text{lat}'
        op: 'Zapisujemy wynik w miliardach lat ($1\ \text{mld lat} = 10^9\ \text{lat}$) z trzema cyframi znaczącymi'
    final: 't_H \approx 14{,}5\ \text{mld lat}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – Układ Słoneczny, galaktyki i prawo Hubble''a'
questions:
  - question: 'Który szereg porządkuje obiekty astronomiczne poprawnie od najmniejszych skal (lub układów składowych) do największych struktur we Wszechświecie?'
    options:
      - text: 'Droga Mleczna $\to$ Układ Słoneczny $\to$ Grupa Lokalna $\to$ gromada galaktyk.'
        feedback: 'Układ Słoneczny jest maleńką częścią Drogi Mlecznej, a nie strukturą większą od niej!'
      - text: 'Układ Słoneczny $\to$ gromada galaktyk $\to$ Grupa Lokalna $\to$ Droga Mleczna.'
        feedback: 'Kolejność dużych struktur została odwrócona: Droga Mleczna należy do Grupy Lokalnej, a gromady galaktyk są większe od grup.'
      - text: 'Planeta skalista $\to$ Grupa Lokalna $\to$ Układ Słoneczny $\to$ Droga Mleczna.'
        feedback: 'Grupa Lokalna składa się z całych galaktyk (w tym Drogi Mlecznej i Andromedy), więc jest znacznie większa od Układu Słonecznego.'
      - text: 'Planeta skalista $\to$ Układ Słoneczny $\to$ Droga Mleczna $\to$ Grupa Lokalna $\to$ gromada galaktyk.'
        correct: true
    explanation: 'Planety tworzą Układ Słoneczny, setki miliardów gwiazd tworzą galaktykę (Drogę Mleczną), galaktyki łączą się w grupy (Grupa Lokalna), a większe skupiska tworzą gromady i supergromady galaktyk.'
  - question: 'Które stwierdzenie o roku świetlnym ($1\ \text{ly}$) jest prawdziwe?'
    options:
      - text: 'Rok świetlny to jednostka czasu równa czasowi obiegu Słońca wokół centrum Drogi Mlecznej.'
        feedback: 'Rok świetlny nie jest jednostką czasu, lecz odległości – a pełny obieg Słońca wokół centrum Galaktyki trwa ok. $230\ \text{mln lat}$.'
      - text: 'Rok świetlny to jednostka odległości równa drodze przebytej przez światło w próżni w ciągu jednego roku (ok. $9{,}46 \cdot 10^{15}\ \text{m}$).'
        correct: true
      - text: 'Rok świetlny to średnia odległość Ziemi od Słońca (ok. $1{,}50 \cdot 10^{11}\ \text{m}$).'
        feedback: 'Średnia odległość Ziemi od Słońca to jedna jednostka astronomiczna ($1\ \text{j.a.}$), która jest około $63\,200$ razy mniejsza niż rok świetlny!'
      - text: 'Rok świetlny jest większy od megaparseka ($1\ \text{Mpc}$).'
        feedback: 'Megaparsek jest ponad trzy miliony razy większy od roku świetlnego ($1\ \text{Mpc} \approx 3{,}26 \cdot 10^6\ \text{ly}$).'
    explanation: 'Rok świetlny ($1\ \text{ly} = c \cdot 1\ \text{rok} \approx 9{,}46 \cdot 10^{15}\ \text{m}$) mierzy długość drogi przebytej przez światło w próżni w ciągu roku juliańskiego.'
  - question: 'Dlaczego obserwacja, że wszystkie bardzo odległe galaktyki oddalają się od Drogi Mlecznej, NIE oznacza, że nasza Galaktyka leży w środku Wszechświata?'
    options:
      - text: 'Ponieważ tylko galaktyki widoczne z półkuli północnej się oddalają, a pozostałe się zbliżają.'
        feedback: 'Oddalanie się odległych galaktyk obserwujemy jednakowo we wszystkich kierunkach na niebie.'
      - text: 'Ponieważ to w rzeczywistości Droga Mleczna pędzi w jednym kierunku przez nieruchomą przestrzeń.'
        feedback: 'Gdyby jedna galaktyka biegła w jedną stronę, galaktyki przed nią zbliżałyby się do niej, a oddalały tylko te za nią – obserwacje pokazują ucieczkę we wszystkich kierunkach.'
      - text: 'Ponieważ rozszerza się równomiernie sama przestrzeń (jak rosnące ciasto z rodzynkami), więc obserwator w dowolnej galaktyce widzi identyczną ucieczkę wszystkich pozostałych.'
        correct: true
      - text: 'Ponieważ odległe galaktyki wcale się nie oddalają, a jedynie zmieniają swoją barwę pod wpływem pyłu międzygwiazdowego.'
        feedback: 'Kosmologiczne przesunięcie linii widmowych ku czerwieni jest proporcjonalne do odległości i wynika z rozciągania fal światła w rozszerzającej się przestrzeni, a nie z pochłaniania przez pył.'
    explanation: 'Równomierna ekspansja całej przestrzeni nie ma wyróżnionego środka ani brzegu: z każdej galaktyki odległości do wszystkich pozostałych niezwiązanych grawitacyjnie galaktyk rosną zgodnie z prawem Hubble''a.'
  - question: 'Galaktyka G2 leży trzy razy dalej od Ziemi niż galaktyka G1 ($d_2 = 3\,d_1$). Obie są wystarczająco daleko, by stosować prawo Hubble''a. Jak prędkość ucieczki galaktyki G2 ($v_2$) ma się do prędkości ucieczki galaktyki G1 ($v_1$)?'
    options:
      - text: '$v_2 = 3\,v_1$.'
        correct: true
      - text: '$v_2 = 9\,v_1$, bo odległość występuje w kwadracie.'
        feedback: 'Prawo Hubble''a $v = H_0 \cdot d$ jest zależnością wprost proporcjonalną (liniową) w pierwszej potędze odległości, a nie kwadratową.'
      - text: '$v_2 = \frac{1}{3}\,v_1$, bo dalsze galaktyki poruszają się wolniej.'
        feedback: 'To na orbitach Keplera dalsze planety są wolniejsze! W rozszerzającej się przestrzeni im dalej leży galaktyka, tym SZYBCIEJ się od nas oddala.'
      - text: '$v_2 = v_1$, bo stała Hubble''a jest taka sama dla obu galaktyk.'
        feedback: 'Stały jest iloraz $\frac{v}{d} = H_0$, więc przy $3$ razy większym $d$ prędkość $v$ musi być $3$ razy większa.'
    explanation: 'Z prawa Hubble''a $v = H_0 \cdot d$ wynika wprost proporcjonalność prędkości ucieczki do odległości: $\frac{v_2}{v_1} = \frac{d_2}{d_1} = 3$.'
  - question: 'Jaką jednostkę w podstawowym układzie SI ma stała Hubble''a $H_0$, a jaką jej odwrotność $\frac{1}{H_0}$?'
    options:
      - text: '$[H_0] = \text{m/s}$, a $\left[\frac{1}{H_0}\right] = \text{s/m}$.'
        feedback: 'Sprawdź definicję $H_0 = \frac{v}{d}$: dzielimy prędkość ($\text{m/s}$) przez odległość ($\text{m}$), więc metry się skracają!'
      - text: '$[H_0] = \text{m/s}^2$, a $\left[\frac{1}{H_0}\right] = \text{s}^2/\text{m}$.'
        feedback: 'W mianowniku $H_0 = \frac{v}{d}$ stoi odległość $d$, a nie czas $t$ – dlatego nie jest to przyspieszenie.'
      - text: '$[H_0] = \text{s}$, a $\left[\frac{1}{H_0}\right] = \text{s}^{-1}$.'
        feedback: 'Odwrotnie! Skoro $H_0 = \frac{\text{m/s}}{\text{m}} = \text{s}^{-1}$, to dopiero jej odwrotność $\frac{1}{H_0}$ ma jednostkę sekundy ($\text{s}$).'
      - text: '$[H_0] = \text{s}^{-1}$, a $\left[\frac{1}{H_0}\right] = \text{s}$ (jednostka czasu, stąd szacowanie wieku Wszechświata).'
        correct: true
    explanation: 'Z przekształcenia $H_0 = \frac{v}{d}$ otrzymujemy $[H_0] = \frac{\text{m/s}}{\text{m}} = \text{s}^{-1}$. Dlatego odwrotność $t_H = \frac{1}{H_0}$ wyraża się w sekundach i wyznacza skalę czasową wieku Wszechświata (ok. $14\ \text{mld lat}$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Architektura kosmosu:** Układ Słoneczny tworzą Słońce, cztery planety skaliste (Merkury, Wenus, Ziemia, Mars), Pas Główny planetoid, cztery olbrzymy (gazowe: Jowisz, Saturn; lodowe: Uran, Neptun), obiekty transneptunowe (Pas Kuipera) oraz komety. Słońce jest jedną z kilkuset miliardów gwiazd **Drogi Mlecznej**, która wraz z Galaktyką Andromedy należy do Grupy Lokalnej – jednej z miliardów struktur w obserwowalnym Wszechświecie.
  - **Jednostki odległości w astronomii:** jednostka astronomiczna $1\ \text{j.a.} \approx 1{,}496 \cdot 10^{11}\ \text{m}$ (skala Układu Słonecznego), rok świetlny $1\ \text{ly} = c \cdot 1\ \text{rok} \approx 9{,}46 \cdot 10^{15}\ \text{m}$ (odległości gwiazd i galaktyk; jest jednostką odległości, nie czasu!) oraz megaparsek $1\ \text{Mpc} \approx 3{,}26 \cdot 10^6\ \text{ly} \approx 3{,}09 \cdot 10^{22}\ \text{m}$ (skala kosmologiczna).
  - **Wielki Wybuch i ekspansja przestrzeni:** Wszechświat rozszerza się od ok. $13{,}8\ \text{mld lat}$. Rozszerza się równomiernie sama przestrzeń między odległymi gromadami galaktyk (analogia rosnącego ciasta z rodzynkami), więc nie istnieje wyróżniony środek ekspansji, a pojedyncze galaktyki i układy planetarne nie powiększają swoich rozmiarów.
  - **Prawo Hubble'a i wiek Wszechświata:** $v = H_0 \cdot d$ ($H_0 \approx 70\ \text{km/(s}\cdot\text{Mpc)} \approx 2{,}27 \cdot 10^{-18}\ \text{s}^{-1}$). Nachylenie prostej $v(d)$ wyznacza stałą $H_0$, a jej odwrotność (czas Hubble'a $t_H = \frac{1}{H_0} \approx 14{,}0\ \text{mld lat}$) pozwala oszacować wiek Wszechświata w modelu stałego tempa ekspansji.
```
