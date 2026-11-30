---
title: "Ciemna materia, ciemna energia i grawitacja kwantowa: granice naszej wiedzy"
requirements: ["XII.3", "S1.G1.2", "S1.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz na podstawie obserwacji astronomicznych, dlaczego fizycy wnioskują o istnieniu ciemnej materii i ciemnej energii,
  - scharakteryzujesz problem połączenia ogólnej teorii względności z mechaniką kwantową oraz zagadkę asymetrii materia–antymateria,
  - ocenisz krytycznie doniesienia popularnonaukowe w mediach, odróżniając rzetelną naukę od sensacyjnego clickbaitu,
  - sformułujesz i uargumentujesz swoje stanowisko w debacie naukowej o sensie finansowania badań podstawowych.
keywords: [ciemna materia, krzywa rotacji galaktyki, ciemna energia, przyspieszające rozszerzanie Wszechświata, grawitacja kwantowa, antymateria, krytyczna ocena źródeł, recenzja naukowa]
---

## Znamy dopiero 5% Wszechświata – i to jest wspaniała wiadomość

Wyobraź sobie kartografa, który po latach ciężkiej pracy ogłasza: *„Stworzyłem zadziwiająco dokładną mapę 5% powierzchni Ziemi. O pozostałych 95% wiem na razie tyle, że na pewno istnieją, bo widzę, jak sterują prądami morskimi i pogodą”*. Dokładnie w takim punkcie znajduje się dziś fizyka i kosmologia.

Wszystkie znane atomy z układu okresowego – każda gwiazda, planeta, mgławica, oceany, powietrze i ludzkie ciała – stanowią zaledwie około **$5\%$** całkowitego bilansu masy i energii Wszechświata. Około **$27\%$** to niewidzialna **ciemna materia**, a aż **$68\%$** przypada na tajemniczą **ciemną energię**.

```text
  BILANS MASY I ENERGII WSZECHSWIATA
  +-----+------------------+----------------------------------------------+
  |  5% |       27%        |                     68%                      |
  +-----+------------------+----------------------------------------------+
   zwykla     ciemna                           ciemna
   materia    materia                          energia
   (atomowa)  (trzyma galaktyki)               (przyspiesza rozszerzanie)
```

Czy to znaczy, że nauka poniosła porażkę? Wręcz przeciwnie! Największa siła fizyki polega na uczciwości: tam, gdzie pomiary nie zgadzają się z dotychczasową teorią, nie zamiatamy ich pod dywan, lecz traktujemy jak mapę skarbów wskazującą następne wielkie odkrycie. Zobaczmy, skąd fizycy w ogóle wiedzą, że istnieje coś, czego nie widać przez żaden teleskop.

## Zagadka 1: Ciemna materia – galaktyki wirują za szybko!

Przypomnij sobie ruch planet wokół Słońca. Planeta o masie $m$ krąży po orbicie o promieniu $r$ (od ang. *radius*) z prędkością $v$ (od ang. *velocity*), bo siła grawitacji masy $M$ skupionej wewnątrz orbity (ang. *Mass*) pełni rolę siły dośrodkowej (gdzie $G$ to stała grawitacji, ang. *gravitational constant*):

```derivation
title: 'Wyprowadzenie wzoru na prędkość orbitalną'
steps:
  - label: 'Krok 1 – Równowaga siły dośrodkowej i siły grawitacji'
    eq: '\frac{m v^2}{r} = G \frac{M m}{r^2}'
    op: 'Dzielimy obie strony równania przez masę planety $m$'
    why: 'Masa $m$ (od ang. *mass*) jest dodatnia i występuje po obu stronach równania. Jej skrócenie pokazuje, że prędkość orbitalna nie zależy od masy samej planety ani gwiazdy, lecz wyłącznie od masy $M$ wewnątrz orbity.'
  - eq: '\frac{v^2}{r} = \frac{G M}{r^2}'
    op: 'Mnożymy obie strony równania przez promień orbity $r$'
    why: 'Izolujemy kwadrat prędkości $v^2$ (od ang. *velocity*). Po prawej stronie skraca się jedna potęga promienia $r$ (od ang. *radius*): $\frac{r}{r^2} = \frac{1}{r}$.'
  - eq: 'v^2 = \frac{G M}{r}'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Wartość prędkości jest nieujemna ($v > 0$), dlatego wybieramy dodatni pierwiastek.'
  - label: 'Krok 2 – Wzór na prędkość orbitalną'
    eq: 'v = \sqrt{\frac{G M}{r}}'
result: 'Im dalej od środka (większe $r$ przy stałej masie $M$ wewnątrz orbity), tym **wolniej** krąży planeta. Merkury pędzi prawie $48\text{ km/s}$, Ziemia około $30\text{ km/s}$, a odległy Neptun zaledwie $5{,}4\text{ km/s}$.'
```

Przypomnij sobie w obrazie, jak wygląda galaktyka spiralna i gdzie skupia się jej światło.

```scene
model: fizyka/galaktyki-z-czastek
title: 'Galaktyka spiralna: gdzie jest światło, a gdzie masa?'
caption: 'Rysunek z cząstek ma proporcje Drogi Mlecznej; możesz go złapać i obrócić. Jedna kropka to nie jedna gwiazda – w galaktyce są ich setki miliardów. Scena pokazuje tylko to, co świeci.'
height: 440
controls:
  - id: ksztalt
    label: Kształt galaktyki
    type: choice
    value: spiralna
    options:
      - { value: spiralna, label: spiralna }
      - { value: eliptyczna, label: eliptyczna }
      - { value: nieregularna, label: nieregularna }
steps:
  - title: Światło skupia się w środku
    text: 'Najjaśniejsze jest centralne zgrubienie, a ku brzegom dysk rzednie. Jeśli masa leży tam, gdzie światło, to galaktyka przypomina Układ Słoneczny: prawie wszystko, co przyciąga, siedzi blisko środka.'
    state: { ksztalt: spiralna }
  - title: Słońce na orbicie
    text: 'Żółtozielony znacznik to Słońce: ok. $26\,000$ lat świetlnych od centrum. Okrąża je z prędkością ok. $220\text{ km/s}$, a jedno okrążenie trwa ponad $200$ milionów lat. Z tej prędkości i promienia orbity da się obliczyć masę zawartą wewnątrz orbity: $M = \frac{v^2 r}{G}$.'
    state: { ksztalt: spiralna }
  - title: Czego się spodziewano na brzegu?
    text: 'Gwiazdy i obłoki wodoru przy brzegu dysku mają wewnątrz swojej orbity niewiele więcej świecącej materii niż Słońce, a są dużo dalej od środka. Ze wzoru $v = \sqrt{\frac{G M}{r}}$ wynika, że powinny krążyć **wyraźnie wolniej** – jak Neptun w porównaniu z Merkurym.'
    state: { ksztalt: spiralna }
  - title: Czego na rysunku nie ma
    text: 'Obróć galaktykę i spójrz na dysk z boku: jest bardzo cienki. Pomiary prędkości pokazały jednak, że grawitacja nie słabnie tak, jak rzednie światło. Brakującej masy na tym rysunku nie zobaczysz, bo nie świeci – według pomiarów otacza dysk jako rozległe, mniej więcej kuliste halo.'
    state: { ksztalt: spiralna }
```

Astronomowie spodziewali się dokładnie tego samego w galaktykach spiralnych, ponieważ większość jasnych gwiazd i świecącego gazu skupia się w centralnej części galaktyki. Jednak w latach 70. XX wieku amerykańska astronomka **Vera Rubin** (wspólnie z Kentem Fordem) zmierzyła prędkości gwiazd i obłoków wodoru w dziesiątkach galaktyk spiralnych – i zobaczyła coś, co nie miało prawa się wydarzyć.

```text
  predkosc v
     ^
     |         ___________________________________  <-- OBSERWACJE VERY RUBIN
     |       /                                          (plaska krzywa rotacji!)
     |      /
     |     /   \
     |    /      \                                  <-- PRZEWIDYWANIE Z SAMEJ
     |   /         ' - . _                              WIDZIALNEJ MATERII (1/sqrt(r))
     |  /                  ' - . _
     +---------------------------------------------> odleglosc od centrum r
```

W samym centrum galaktyki prędkość początkowo rośnie od zera (bo im większy promień wewnątrz gęstego jądra, tym więcej masy się w nim mieści), ale poza głównym skupiskiem gwiazd powinna spadać wraz z oddalaniem się od środka. Tymczasem gwiazdy na dalekich obrzeżach galaktyk wcale nie zwalniają – pędzą po ponad $200\text{ km/s}$, tak samo szybko jak gwiazdy bliżej środka! Przy takiej prędkości grawitacja wszystkich widzialnych gwiazd i gazu jest kilkukrotnie za słaba: zewnętrzne gwiazdy powinny dawno wylecieć w pusty kosmos, niczym krople wody z rozpędzonej wirówki.

**Głębokie „dlaczego?”**: Skoro galaktyki się nie rozpadają, musi je spajać potężna dodatkowa grawitacja. Najlepiej potwierdzonym wyjaśnieniem jest **ciemna materia** (ang. *dark matter*) – nieznany dotąd rodzaj materii otaczający galaktyki w formie rozległego, niewidzialnego halo. Słowo „ciemna” oznacza tu, że jej cząstki nie oddziałują elektromagnetycznie: nie świecą, nie odbijają ani nie pochłaniają światła. Istnienie ciemnej materii potwierdza niezależnie **soczewkowanie grawitacyjne** (*gravitational lensing*): światło odległych galaktyk ugina się wokół gromad galaktyk znacznie silniej, niż pozwalałaby na to masa samej widzialnej materii.

```callout
kind: ciekawostka
title: Gromada Pocisk (Bullet Cluster) – kosmiczne zderzenie, które rozdzieliło materię
text: 'Jak rozstrzygnąć, czy szybkie wirowanie galaktyk wywołuje niewidzialna materia, czy może drobna modyfikacja samego prawa grawitacji? Potężnej wskazówki dostarczyła **Gromada Pocisk** – dwa ogromne skupiska galaktyk sfotografowane tuż po zderzeniu. Gorący gaz (większość zwykłej materii atomowej!) zderzył się jak dwie chmury i wyhamował pośrodku, świecąc w promieniowaniu rentgenowskim. Tymczasem mapy soczewkowania grawitacyjnego pokazały, że największa masa – źródło grawitacji – przeleciała niemal bez oporu dalej na boki, dokładnie tak, jak powinna zachować się **ciemna materia**, której cząstki nie zderzają się ze sobą elektromagnetycznie!'
```

## Zagadka 2: Ciemna energia – kto wciska kosmiczny pedał gazu?

Od 1929 roku (odkrycie Edwina Hubble’a) wiemy, że Wszechświat się rozszerza – odległe galaktyki oddalają się od siebie wraz z rozciągającą się przestrzenią. Na chłopski rozum: jeśli podrzucisz piłkę do góry, grawitacja Ziemi ją hamuje. Przez dekady kosmolodzy byli pewni, że grawitacja wszystkich galaktyk musi w ten sam sposób **spowalniać** rozszerzanie się Wszechświata.

```scene
model: fizyka/rozszerzanie-wszechswiata
title: 'Rozszerzanie przestrzeni: co właściwie mierzyli astronomowie?'
caption: 'Kratka to rozciągliwa guma balonu – sama przestrzeń, owale to naklejki-galaktyki. Odległości mierzymy po gumie, w centymetrach. Suwak ustawia, ile razy urosły odległości; model nie pokazuje, jak szybko to się działo – a właśnie o to tempo toczy się spór.'
height: 440
controls:
  - { id: skala, label: 'Ile razy urosły odległości', type: slider, min: 0.5, max: 2, step: 0.05, value: 1, unit: '×' }
  - id: obserwator
    label: Obserwator w galaktyce
    type: choice
    value: A
    options: [{ value: A, label: A }, { value: B, label: B }, { value: C, label: C }]
steps:
  - title: Odkrycie Hubble’a w modelu
    text: 'Trzy galaktyki w jednej linii: **B** leży 3 cm od **A**, a **C** – 6 cm od **A**. Patrzymy z galaktyki A. Galaktyki nie biegną przez przestrzeń – rośnie guma między nimi.'
    state: { skala: 1, obserwator: A }
  - title: Dalsze uciekają szybciej
    text: 'Guma rozciągnęła się dwukrotnie. Odległość A–B urosła o 3 cm, a A–C o 6 cm – w tym samym czasie. Dwa razy dalsza galaktyka oddala się **dwa razy szybciej**. Naklejki nie urosły: galaktyki trzyma w całości ich własna grawitacja.'
    focus: przesuniecia
    state: { skala: 2, obserwator: A }
  - title: Nie ma środka
    text: 'Z galaktyki C obraz jest taki sam: wszystkie pozostałe uciekają, dalsze szybciej. Rozszerzanie nie ma środka ani brzegu. Cokolwiek je napędza, musi więc wypełniać **całą przestrzeń równomiernie**.'
    state: { skala: 2, obserwator: C }
  - title: Światło z przeszłości
    text: 'Cofamy film: odległości były o połowę mniejsze. Światło supernowej wysłane w takiej epoce biegnie do nas miliardy lat, a przestrzeń po drodze rośnie. Z rozciągnięcia fali światła odczytujemy, ile razy urosły odległości od chwili wybuchu, a z jasności świecy standardowej – jak daleko jest supernowa.'
    state: { skala: 0.5, obserwator: A }
  - title: 'Pytanie: hamuje czy przyspiesza?'
    text: 'Te dwie liczby – „ile razy urosło” i „jak daleko” – zdradzają historię tempa rozszerzania. Grawitacja wszystkich galaktyk ciągnie je ku sobie, więc tempo powinno maleć. Zanim przeczytasz dalej, zastanów się: jeśli rozszerzanie jednak **przyspiesza**, to supernowe będą bliżej czy dalej, niż przewidywał model z hamowaniem?'
    state: { skala: 1, obserwator: A }
  - title: Twoja kolej
    text: 'Przesuwaj suwak i zmieniaj obserwatora. Sprawdź, że przy każdym ustawieniu przyrost odległości jest proporcjonalny do odległości początkowej – z każdej galaktyki tak samo.'
    state: { skala: 1.5, obserwator: B }
parts:
  - id: siatka
    name: Guma balonu – przestrzeń
    text: 'Rozciąga się sama przestrzeń. Ciemna energia – jeśli to ona przyspiesza rozszerzanie – jest własnością tej „gumy”, a nie galaktyk.'
  - id: galaktyka-a
    name: Galaktyka A
    text: 'Stąd obserwujemy na początku. Możesz przenieść obserwatora do B albo C.'
  - id: galaktyka-b
    name: Galaktyka B
    text: 'Na starcie 3 cm od A i 3 cm od C.'
  - id: galaktyka-c
    name: Galaktyka C
    text: 'Na starcie 6 cm od A – dwa razy dalej niż B, więc oddala się od A dwa razy szybciej.'
  - id: inne-galaktyki
    name: Inne galaktyki
    text: 'Sztywne naklejki: nie rosną, bo galaktykę spaja grawitacja jej gwiazd, gazu i ciemnej materii. Rosną tylko odstępy między galaktykami.'
  - id: odleglosci
    name: Odległości od obserwatora
    text: 'Odległość na starcie, odległość teraz i przyrost. Przyrost jest proporcjonalny do odległości – to prawo Hubble’a.'
  - id: przesuniecia
    name: Przesunięcia galaktyk
    text: 'Kółko to położenie na starcie, strzałka – przesunięcie. Strzałki rozchodzą się od obserwatora i są tym dłuższe, im dalej leży galaktyka.'
```

W 1998 roku dwa niezależne zespoły astronomów (uhonorowane Nagrodą Nobla z fizyki w 2011 roku) postanowiły dokładnie zmierzyć tempo tego hamowania. Użyli odległych wybuchów **supernowych typu Ia** (ang. *Type Ia supernovae*) jako „świec standardowych” (*standard candles*). Dlaczego mają one niemal zawsze taką samą moc promieniowania? Taki wybuch zachodzi wtedy, gdy biały karzeł ściąga materię z pobliskiej gwiazdy towarzyszącej aż do osiągnięcia dokładnie tej samej granicznej masy (ok. $1{,}4\,M_\odot$), po czym wybucha w reakcji termojądrowej – dlatego na podstawie jego pozornej jasności na niebie da się precyzyjnie wyznaczyć odległość.

Wynik wywrócił kosmologię do góry nogami: odległe supernowe były wyraźnie słabsze (czyli leżały dalej), niż przewidywał model spowalniającego kosmosu. Rozszerzanie Wszechświata nie zwalnia – od kilku miliardów lat **przyspiesza** (ang. *accelerating expansion*)! Coś w samej strukturze przestrzeni wywiera efekt podobny do kosmicznego odpychania, silniejszy w wielkich skalach od przyciągania grawitacyjnego. Fizycy nazwali tę nieznaną przyczynę **ciemną energią** (ang. *dark energy*). Jedną z wiodących hipotez jest energia samej próżni kwantowej, ale jej natura pozostaje jedną z największych zagadek XXI wieku.

### Ciemna materia kontra ciemna energia – nie pomyl tych dwóch pojęć!

Ponieważ obie nazwy zaczynają się od słowa „ciemna”, łatwo je pomylić – a w kosmosie działają w zupełnie przeciwny sposób:

| Cecha | **Ciemna materia** (*dark matter*) | **Ciemna energia** (*dark energy*) |
| :--- | :--- | :--- |
| Udział we Wszechświecie | ok. $27\%$ | ok. $68\%$ |
| Gdzie występuje? | Skupia się w rozległych halo wokół galaktyk i gromad galaktyk | Wypełnia równomiernie całą przestrzeń kosmiczną |
| Jak działa na kosmos? | **Przyciąga** grawitacyjnie jak zwykła masa – spaja galaktyki | Działa jak kosmiczne **odpychanie** – przyspiesza rozszerzanie przestrzeni |
| Główny dowód | Płaskie krzywe rotacji galaktyk, soczewkowanie grawitacyjne i Gromada Pocisk | Odległe supernowe typu Ia słabsze, niż przewidywał model hamowania |

## Zagadka 3 i 4: Grawitacja kwantowa oraz zaginiona antymateria

Nawet poza ciemną stroną kosmosu współczesna fizyka stoi przed dwoma fundamentalnymi pytaniami:

- **Grawitacja kwantowa** (ang. *quantum gravity*): mamy dziś dwie najdokładniejsze teorie w dziejach nauki. **Ogólna teoria względności** (*general relativity*) opisuje świat wielkich mas jako gładką, ciągłą, przewidywalną geometrię czasoprzestrzeni. **Mechanika kwantowa** (*quantum mechanics*) opisuje świat atomów i cząstek jako skwantowany (ziarnisty) i rządzony prawdopodobieństwem. Na co dzień obie teorie nie wchodzą sobie w drogę, bo dla dwóch elektronów grawitacja jest ponad $10^{42}$ razy słabsza od sił elektrycznych. Problem wybucha tam, gdzie gigantyczna masa jest ściśnięta do mikroskopijnych rozmiarów – **w centrum czarnej dziury** i **w pierwszych ułamkach sekundy Wielkiego Wybuchu**. Próby prostego połączenia równań obu teorii dają bezsensowne nieskończoności. Teoretycy rozwijają dziś obiecujące podejścia, takie jak teoria strun (*string theory*) czy pętlowa grawitacja kwantowa (*loop quantum gravity*), ale wciąż czekają one na rozstrzygające testy doświadczalne.
- **Asymetria materia–antymateria** (ang. *matter–antimatter asymmetry*): każda cząstka (np. elektron $e^-$) ma swój lustrzany odpowiednik z przeciwnym ładunkiem (pozyton $e^+$). Gdy materia spotka antymaterię, obie zamieniają się w błysk wysokoenergetycznych fotonów gamma (anihilacja). Z obecnych praw fizyki wynika, że w Wielkim Wybuchu materia i antymateria powinny powstać w idealnie równych ilościach i wzajemnie się unicestwić. Tymczasem na każdy miliard cząstek antymaterii powstało miliard **i jedna** cząstek zwykłej materii. Z tej minimalnej nadwyżki zbudowane są wszystkie galaktyki, planety i my – ale fizycy wciąż badają, jaki dokładnie mechanizm przechylił szalę na korzyść materii.

```callout
kind: definicja
title: Czym różni się otwarty problem naukowy od pseudonauki?
text: 'W fizyce **otwarty problem** (np. natura ciemnej materii) opiera się na twardych, powtarzalnych pomiarach, których nie tłumaczy jeszcze żaden pojedynczy model. Proponowane hipotezy muszą być **falsyfikowalne** – muszą podawać konkretne przewidywania liczbowe, które da się sprawdzić i ewentualnie obalić w laboratorium lub obserwatorium.'
```

## Warsztat krytycznego czytelnika: jak nie dać się nabrać na clickbait?

Im bardziej tajemniczy temat (czarne dziury, ciemna energia, mechanika kwantowa), tym łatwiej w internecie o sensacyjne nagłówki w stylu: *„SZOK! Naukowcy obalili Einsteina!”* albo *„Wielki Wybuch to kłamstwo!”*. Zanim udostępnisz taki tekst albo użyjesz go w dyskusji, przepuść go przez pięć filtrów detektywa nauki.

```steps
title: Pięć kroków weryfikacji artykułu popularnonaukowego
steps:
  - icon: 📄
    title: '1. Szukaj źródła pierwotnego i recenzji (peer review)'
    text: 'Rzetelny tekst popularnonaukowy zawsze podaje autorów, instytucję oraz link do oryginalnej publikacji. Sprawdź, czy praca przeszła **recenzję naukową** (ang. *peer review* – krytyczną weryfikację przez niezależnych ekspertów przed drukiem w czasopiśmie takim jak *Nature*, *Science*, *Physical Review Letters* czy *Astronomy & Astrophysics*), czy jest dopiero niezweryfikowanym szkicem (preprintem).'
  - icon: 🚨
    title: '2. Odróżniaj wynik wstępny od rewolucji'
    text: 'Pojedynczy nieoczekiwany pomiar rzadko natychmiast „obala” teorię potwierdzoną tysiącami wcześniejszych doświadczeń. Uczciwi dziennikarze piszą: „nowe obserwacje stawiają pytanie” lub „zespół proponuje hipotezę”, a nie „podręczniki do kosza!”.'
  - icon: 📊
    title: '3. Zwróć uwagę na niepewności i zastrzeżenia'
    text: 'W prawdziwej nauce każdy wynik ma przedział niepewności pomiarowej. Jeśli artykuł w ogóle nie wspomina o ograniczeniach metody ani możliwych błędach systematycznych, zachowaj dużą ostrożność.'
  - icon: 🗣️
    title: '4. Szukaj komentarza niezależnych fizyków'
    text: 'Dobra redakcja prosi o opinię badaczy spoza zespołu autorów. Cytat osoby, która nie uczestniczyła w odkryciu i spokojnie wskazuje, co jeszcze trzeba potwierdzić, to znak wysokiej jakości dziennikarstwa.'
  - icon: 🔍
    title: '5. Porównaj z wiarygodnymi serwisami naukowymi'
    text: 'Jeśli jakaś wiadomość naprawdę wywróciła fizykę do góry nogami, w ciągu kilku godzin opiszą ją oficjalne portale instytucji badawczych (np. NASA, ESA, CERN, Obserwatorium ESO) oraz cenione czasopisma popularnonaukowe.'
done: Potrafię weryfikować doniesienia naukowe w mediach
```

## Scenariusz debaty klasowej: miliardy na teleskopy czy na problemy na Ziemi?

Współczesne obserwatoria (takie jak Kosmiczny Teleskop Jamesa Webba czy podziemne detektory ciemnej materii) kosztują miliardy euro. Czy warto je budować? Przygotujcie krótką, uporządkowaną debatę klasową (15 minut):

- **Teza debaty**: *Państwa powinny dalej zwiększać nakłady na badania podstawowe w fizyce i astronomii (ciemna materia, zderzacze cząstek, teleskopy kosmiczne), nawet jeśli nie przynoszą one natychmiastowego zysku.*
- **Podział ról**: zespół **ZA** (3–4 osoby), zespół **PRZECIW** (3–4 osoby), moderator pilnujący czasu oraz reszta klasy w roli publiczności i sędziów oceniających jakość dowodów (a nie głośność głosu!).
- **Wskazówka merytoryczna**: w argumentacji ZA warto przypomnieć, jak badania czysto poznawcze nieoczekiwanie zmieniły codzienność (np. sieć WWW stworzona przez fizyków w CERN, obrazowanie rezonansem magnetycznym MRI wywodzące się z fizyki jądrowej, GPS korzystający z teorii Einsteina, technologia Wi-Fi wywodząca się z analizy sygnałów w radioastronomii czy ultraczułe matryce cyfrowe udoskonalone na potrzeby teleskopów). W argumentacji PRZECIW można rozważyć koszty alternatywne (finansowanie medycyny, edukacji, transformacji energetycznej) oraz pytanie o priorytety i współpracę międzynarodową.

## Słowniczek fizyka: polski, angielski i kluczowe terminy

| Pojęcie po polsku | Po angielsku | Znaczenie fizyczne / symbol |
| :--- | :--- | :--- |
| Prędkość orbitalna i promień | *Orbital velocity*, *Radius* | $v = \sqrt{\frac{GM}{r}}$ ($v$ – *velocity*, $r$ – *radius*, $G$ – *gravitational constant*, $M$ – *Mass*) |
| Ciemna materia | *Dark matter* | ok. $27\%$ Wszechświata; działa grawitacyjnie, nie oddziałuje ze światłem |
| Krzywa rotacji galaktyki | *Galaxy rotation curve* | wykres prędkości gwiazd $v(r)$ w funkcji odległości od środka galaktyki |
| Ciemna energia | *Dark energy* | ok. $68\%$ Wszechświata; odpowiada za przyspieszające rozszerzanie kosmosu |
| Supernowa typu Ia | *Type Ia supernova* | kosmiczna „świeca standardowa” (*standard candle*) do pomiaru wielkich odległości |
| Grawitacja kwantowa | *Quantum gravity* | poszukiwana teoria łącząca ogólną teorię względności i mechanikę kwantową |
| Antymateria | *Antimatter* | materia z antycząstek o przeciwnych ładunkach (np. pozyton $e^+$) |
| Recenzja naukowa | *Peer review* | niezależna kontrola jakości pracy naukowej przed publikacją |

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Rachunek Very Rubin – ile masy brakuje w galaktyce?'
prompt: 'Gwiazda krąży wokół centrum galaktyki spiralnej w odległości $r_1 = 10\,000$ lat świetlnych z prędkością $v_1 = 220\text{ km/s}$. Gdyby cała masa galaktyki $M_1$ znajdowała się wewnątrz tej orbity (bez żadnej dodatkowej ciemnej materii na zewnątrz), z wzoru $v = \sqrt{\frac{GM}{r}}$ wynikałoby, że prędkość maleje odwrotnie proporcjonalnie do $\sqrt{r}$. Oblicz: (a) jaką prędkość $v_2$ miałaby wtedy gwiazda leżąca cztery razy dalej ($r_2 = 40\,000$ lat świetlnych), (b) ile razy większa musi być rzeczywista masa $M_2$ wewnątrz promienia $r_2$, skoro obserwacje pokazują, że tam również gwiazdy pędzą z prędkością $220\text{ km/s}$?'
hint: 'W podpunkcie (a) zauważ, że zwiększenie $r$ czterokrotnie zwiększa mianownik pod pierwiastkiem $4$ razy, a $\sqrt{4} = 2$. W podpunkcie (b) przekształć wzór do postaci $M = \frac{v^2 r}{G}$.'
steps:
  - label: 'Podpunkt (a) – Przewidywanie bez ciemnej materii'
    text: 'Ponieważ $r_2 = 4 r_1$ i zakładamy stałą masę $M_1$ wewnątrz orbity, podstawiamy $r_2$ do wzoru na prędkość orbitalną:'
    eq: 'v_2 = \sqrt{\frac{G M_1}{4 r_1}}'
    op: 'Wyłączamy czynnik $\frac{1}{4}$ przed znak pierwiastka'
    why: 'Korzystamy z własności $\sqrt{\frac{1}{4} \cdot a} = \frac{1}{2}\sqrt{a}$. Dzięki temu w pierwiastku zostaje dokładnie wzór na prędkość $v_1$ (od ang. *velocity*), więc nie trzeba znać wartości $G$ ani $M_1$.'
  - eq: 'v_2 = \frac{1}{2}\sqrt{\frac{G M_1}{r_1}}'
    op: 'Zastępujemy $\sqrt{\frac{G M_1}{r_1}}$ znaną prędkością $v_1$'
    why: 'Dla pierwszej orbity obowiązuje zależność $v_1 = \sqrt{\frac{G M_1}{r_1}}$.'
  - eq: 'v_2 = \frac{v_1}{2}'
    op: 'Podstawiamy $v_1 = 220\text{ km/s}$'
    why: 'Dzielenie przez bezwymiarową liczbę $2$ zachowuje jednostkę $\text{km/s}$.'
  - eq: 'v_2 = \frac{220\text{ km/s}}{2}'
    op: 'Obliczamy przewidywaną prędkość $v_2$'
    why: 'Sprawdzamy, o ile wolniej powinna poruszać się zewnętrzna gwiazda bez ciemnej materii.'
  - eq: 'v_2 = 110\text{ km/s}'
    note: 'Bez dodatkowej masy gwiazdy na obrzeżach powinny krążyć dwukrotnie wolniej.'
    op: 'W podpunkcie (b) podnosimy wzór $v = \sqrt{\frac{G M}{r}}$ obustronnie do kwadratu'
    why: 'Chcemy wyznaczyć rzeczywistą masę $M$ (ang. *Mass*) zawartą wewnątrz promienia $r$ (ang. *radius*), więc najpierw usuwamy pierwiastek.'
  - label: 'Podpunkt (b) – Masa wynikająca z płaskiej krzywej rotacji'
    eq: 'v^2 = \frac{G M}{r}'
    op: 'Mnożymy obie strony przez $r$ i dzielimy przez stałą grawitacji $G$'
    why: 'Izolujemy szukaną masę $M$ po jednej stronie równania.'
  - eq: 'M = \frac{v^2 r}{G}'
    op: 'Zapisujemy masę $M_2$ dla orbity $r_2 = 4 r_1$ i obserwowanej prędkości $v_2 = v_1$'
    why: 'Z pomiarów Very Rubin wynika, że na czterokrotnie większym promieniu prędkość gwiazd nadal wynosi $220\text{ km/s}$.'
  - eq: 'M_2 = \frac{v_1^2 \cdot (4 r_1)}{G}'
    op: 'Wyłączamy czynnik $4$ przed ułamek'
    why: 'Pozostały ułamek $\frac{v_1^2 r_1}{G}$ jest równy dokładnie masie $M_1$ wewnątrz mniejszej orbity.'
  - eq: 'M_2 = 4 \cdot \frac{v_1^2 r_1}{G}'
    op: 'Podstawiamy $M_1 = \frac{v_1^2 r_1}{G}$'
    why: 'Wyznaczamy stosunek mas bez potrzeby przeliczania lat świetlnych na metry.'
  - eq: 'M_2 = 4 M_1'
result: '(a) Bez ciemnej materii zewnętrzna gwiazda krążyłaby z prędkością **$110\text{ km/s}$** (dwukrotnie wolniej). (b) Aby prędkość utrzymała się na poziomie $220\text{ km/s}$, wewnątrz większej orbity musi kryć się aż **cztery razy więcej masy** ($M_2 = 4 M_1$) niż w całym jasnym centrum – mimo że w teleskopach widać tam tylko nieliczne gwiazdy!'
```

```reveal
title: 'Zadanie 2: Audyt clickbaitowego nagłówka z mediów społecznościowych'
prompt: 'Trafiasz w sieci na popularny wpis o tytule: „SENSACJA! Jedno zdjęcie z teleskopu DOWODZI, że Wielki Wybuch to oszustwo! Fizycy ukrywają prawdę!”. W treści nie ma linku do żadnego artykułu naukowego, autor powołuje się na „anonimowego profesora”, a zamiast danych pokazuje grafikę wygenerowaną przez AI. Wskaż trzy konkretne czerwone flagi i wyjaśnij, jak zweryfikować tę wiadomość.'
hint: 'Sięgnij po pięć kroków detektywa nauki: źródło pierwotne, język emocji kontra ostrożność naukowa, niezależne potwierdzenie.'
answer: |
  **Trzy wyraźne czerwone flagi:**
  1. **Sensacyjny, spiskowy język** („SENSACJA!”, „oszustwo”, „ukrywają prawdę”) zamiast spokojnego opisu hipotezy – w nauce odkrycie błędu w powszechnej teorii przynosi sławę i Nagrodę Nobla, więc fizycy nie mają powodu, by cokolwiek ukrywać.
  2. **Brak źródła pierwotnego i recenzowanej publikacji** – „anonimowy profesor” i brak linku do czasopisma uniemożliwiają sprawdzenie danych oraz metody pomiaru.
  3. **Brak danych i zastąpienie ich grafiką AI** – prawdziwe odkrycia astronomiczne opierają się na publicznie dostępnych katalogach pomiarów i widmach.

  **Jak to zweryfikować:** poszukaj informacji o tym odkryciu na oficjalnych stronach NASA, ESA, ESO albo w recenzowanych czasopismach naukowych (zawsze sprawdzając, czy praca przeszła już *peer review*, a nie jest tylko niezweryfikowanym szkicem) i zobacz, co naprawdę zmierzono oraz jak komentują to niezależni astronomowie.
```

```match
title: Połącz wielką zagadkę współczesnej fizyki z jej główną wskazówką
task: Dopasuj nazwę problemu do odpowiadającej mu obserwacji lub trudności teoretycznej.
pairs:
  - { left: 'Ciemna materia (*dark matter*)', right: 'Gwiazdy na obrzeżach galaktyk krążą znacznie szybciej, niż pozwalałaby na to grawitacja widzialnej materii' }
  - { left: 'Ciemna energia (*dark energy*)', right: 'Obserwacje odległych supernowych typu Ia wykazały, że rozszerzanie Wszechświata przyspiesza' }
  - { left: 'Grawitacja kwantowa (*quantum gravity*)', right: 'Ogólna teoria względności i mechanika kwantowa dają nieskończoności przy próbie opisu wnętrza czarnej dziury' }
  - { left: 'Asymetria materia–antymateria', right: 'W dzisiejszym kosmosie dominuje zwykła materia, mimo że po Wielkim Wybuchu oba rodzaje powinny się wzajemnie unicestwić' }
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o granicach współczesnej fizyki
questions:
  - question: 'Dlaczego pomiary krzywych rotacji galaktyk wykonane przez Verę Rubin stały się jednym z najsilniejszych argumentów za istnieniem ciemnej materii?'
    options:
      - text: 'Ponieważ zewnętrzne gwiazdy w galaktykach krążą znacznie szybciej, niż wynikałoby z przyciągania samej świecącej materii, więc musi je spajać dodatkowa, niewidzialna masa.'
        correct: true
      - text: 'Ponieważ Vera Rubin sfotografowała czarne cząstki ciemnej materii bezpośrednio przez zwykły teleskop optyczny.'
        feedback: 'Ciemna materia nie emituje ani nie pochłania światła – jej istnienie wnioskujemy pośrednio z oddziaływań grawitacyjnych.'
      - text: 'Ponieważ wykazała, że w galaktykach nie działa prawo grawitacji.'
        feedback: 'Wręcz przeciwnie – zakładając, że prawo grawitacji działa, z prędkości gwiazd wylicza się brakującą masę.'
  - question: 'Co zaskakującego ujawniły w 1998 roku obserwacje bardzo odległych supernowych typu Ia?'
    options:
      - text: 'Że rozszerzanie Wszechświata nie zwalnia pod wpływem grawitacji, lecz przyspiesza, co doprowadziło do hipotezy ciemnej energii.'
        correct: true
      - text: 'Że Wszechświat przestał się rozszerzać i zaczął się kurczyć.'
        feedback: 'Obserwacje pokazały dokładnie odwrotny efekt: tempo rozszerzania w ostatnich miliardach lat rośnie.'
      - text: 'Że zwykła materia atomowa stanowi ponad 95% masy Wszechświata.'
        feedback: 'Zwykła materia atomowa stanowi zaledwie około 5% budżetu masy i energii Wszechświata.'
  - question: 'W jakich ekstremalnych warunkach współczesna fizyka potrzebuje jeszcze nieodkrytej teorii grawitacji kwantowej?'
    options:
      - text: 'Tam, gdzie jednocześnie panuje gigantyczna grawitacja i skala mikroskopijna, np. w centrum czarnej dziury lub tuż po Wielkim Wybuchu.'
        correct: true
      - text: 'Przy obliczaniu lotu piłki nożnej i ruchu samochodów na autostradzie.'
        feedback: 'Do zjawisk codziennych z gigantycznym zapasem dokładności wystarcza mechanika klasyczna Newtona.'
      - text: 'Wyłącznie przy obliczaniu oporu elektrycznego w domowej żarówce.'
        feedback: 'Obwody elektryczne opisuje elektromagnetyzm i mechanika kwantowa bez potrzeby kwantowania grawitacji.'
  - question: 'Która z poniższych cech najlepiej świadczy o tym, że artykuł popularnonaukowy w internecie jest wiarygodny?'
    options:
      - text: 'Podaje link do recenzowanej publikacji naukowej, cytuje komentarz niezależnych badaczy i otwarcie informuje o niepewnościach wyników.'
        correct: true
      - text: 'Ma krzykliwy tytuł z wieloma wykrzyknikami oraz obiecuje, że jedno zdjęcie obaliło całą fizykę XX wieku.'
        feedback: 'Krzykliwy, sensacyjny ton bez źródeł to klasyczny sygnał clickbaitu, a nie rzetelnego dziennikarstwa naukowego.'
      - text: 'Został udostępniony tysiąc razy w mediach społecznościowych i zawiera efektowne ilustracje.'
        feedback: 'Popularność w sieci i atrakcyjna grafika nie mają żadnego związku z naukową prawdziwością tezy.'
```

## Podsumowanie

- Zwykła materia atomowa stanowi tylko około **$5\%$** budżetu masy i energii Wszechświata; resztę tworzą **ciemna materia** (ok. $27\%$) i **ciemna energia** (ok. $68\%$).
- O istnieniu **ciemnej materii** (*dark matter*) świadczą płaskie krzywe rotacji galaktyk (odkrycie Very Rubin) oraz silne soczewkowanie grawitacyjne w gromadach galaktyk.
- O istnieniu **ciemnej energii** (*dark energy*) świadczą obserwacje odległych supernowych typu Ia, które pokazały, że rozszerzanie Wszechświata **przyspiesza**.
- Jednym z największych celów fizyki teoretycznej jest **grawitacja kwantowa** (*quantum gravity*), łącząca ogólną teorię względności z mechaniką kwantową, oraz wyjaśnienie nadwyżki materii nad antymaterią.
- Krytyczny odbiorca informacji naukowych zawsze sprawdza źródło pierwotne, status **recenzji naukowej** (*peer review*), skalę niepewności oraz opinie niezależnych specjalistów.
