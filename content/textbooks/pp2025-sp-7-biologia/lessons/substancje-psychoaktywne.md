---
title: "Alkohol, nikotyna, narkotyki – co robią z organizmem"
requirements: ["III.8.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, w jaki sposób substancje psychoaktywne wpływają na układ nerwowy i jak powstaje mechanizm uzależnienia (tolerancja i głód),'
  - 'opiszesz konkretne skutki zdrowotne alkoholu, nikotyny (w papierosach, e-papierosach i woreczkach), narkotyków, dopalaczy oraz nadmiaru kofeiny,'
  - 'obalisz popularne mity (np. o „nieszkodliwej parze wodnej” z e-papierosów czy „dodawaniu energii” przez napoje energetyczne),'
  - 'zastosujesz proste techniki asertywnego odmawiania w sytuacji presji rówieśniczej.'
keywords: [substancje psychoaktywne, synapsa, neuroprzekaźnik, układ nagrody, uzależnienie, tolerancja, alkohol, nikotyna, e-papieros, dopalacze, kofeina, adenozyna, asertywność]
---

## „Przecież to tylko para wodna i trochę energii z puszki!”

Ktoś na boisku otwiera dużą puszkę słodkiego napoju energetycznego, żeby „mieć siłę po nieprzespanej nocy”. Ktoś inny za szkołą sięga po kolorowego e-papierosa o zapachu arbuza i przekonuje, że „to w ogóle nie jest papieros, tylko zwykła para wodna”.

Zamiast straszyć czy wygłaszać kazania, zróbmy to, co potrafi biologia: zajrzyjmy do środka organizmu i sprawdźmy **twarde fakty**. Co te substancje robią z neuronami w mózgu, z naczyniami krwionośnymi, z rzęskami w drogach oddechowych i z wątrobą?

## Jak substancje psychoaktywne „oszukują” mózg?

```scene
model: biologia/synapsa
title: Synapsa i pułapka uzależnienia
caption: 'Model nie zachowuje proporcji: prawdziwa szczelina ma ok. 20 milionowych części milimetra. Liczba receptorów jest umowna. Pasek „pobudzenie” pokazuje, jak mocno pobudzony jest neuron odbierający.'
height: 460
start: steps
params: { impulsy: true, czestotliwosc: 0.8, wychwyt: true, receptory: 14, tempo: 1, etykiety: true }
steps:
  - title: Wiadomość przez szczelinę
    text: 'U góry jest zakończenie neuronu **przekazującego**, na dole neuron **odbierający**. Impuls nie przeskakuje szczeliny między nimi. Neuron wysyła chemiczną wiadomość – **neuroprzekaźnik** (limonkowe cząsteczki), który łączy się z **receptorami**.'
    state: { impulsy: true, wychwyt: true, receptory: 14, czestotliwosc: 0.8, tempo: 0.5 }
  - title: Zwykła nagroda
    text: 'Tak pracuje **układ nagrody**: po dobrym posiłku albo wygranym meczu dopamina pobudza neuron odbierający, a transportery szybko ją sprzątają. Pasek pobudzenia rośnie i opada.'
    state: { wychwyt: true, receptory: 14, tempo: 1 }
  - title: Substancja „włamuje się”
    text: 'Substancja psychoaktywna zaburza ten system – np. sprawia, że neuroprzekaźnika w szczelinie jest nienaturalnie dużo. W modelu wyłączyliśmy sprzątanie: receptory są zajęte prawie bez przerwy, a pobudzenie jest dużo silniejsze niż przy zwykłej nagrodzie.'
    state: { wychwyt: false, receptory: 14, tempo: 1 }
  - title: Mózg się broni – tolerancja
    text: 'Mózg broni swojej równowagi i zmniejsza wrażliwość: w błonie neuronu odbierającego ubywa receptorów. Ta sama dawka działa słabiej, więc potrzeba coraz więcej. To **tolerancja**.'
    state: { wychwyt: false, receptory: 6, tempo: 1 }
  - title: Głód i objawy odstawienia
    text: 'Gdy substancji brak, sprzątanie znów działa, ale receptorów zostało mało. Zwykłe przyjemności ledwo pobudzają neuron, a pojawiają się rozdrażnienie, niepokój i natrętna potrzeba kolejnej porcji – to **głód**.'
    state: { wychwyt: true, receptory: 6, tempo: 1 }
parts:
  - id: zakonczenie
    name: Zakończenie neuronu przekazującego
    text: Kolbka na końcu aksonu. Gdy dociera do niej impuls, wyrzuca do szczeliny neuroprzekaźnik.
  - id: szczelina
    name: Szczelina synaptyczna
    text: Wąska przerwa między neuronami. Sygnał pokonuje ją chemicznie, a nie elektrycznie.
  - id: neuroprzekaznik
    name: Neuroprzekaźnik
    text: 'Cząsteczki niosące wiadomość przez szczelinę. W układzie nagrody jest nim m.in. **dopamina**.'
  - id: receptory
    name: Receptory
    text: Białka w błonie neuronu odbierającego. Neuroprzekaźnik pasuje do nich jak klucz do zamka.
  - id: transportery
    name: Transportery
    text: Białka, które wciągają neuroprzekaźnik z powrotem do neuronu przekazującego – „sprzątają” szczelinę.
  - id: neuron-odbierajacy
    name: Neuron odbierający
    text: Im więcej zajętych receptorów, tym silniej jest pobudzony i tym łatwiej wysyła sygnał dalej.
controls:
  - { id: receptory, label: Receptory, type: slider, min: 4, max: 28, step: 1, value: 14 }
  - { id: wychwyt, label: Sprzątanie szczeliny, type: toggle, value: true }
```

Komórki nerwowe w mózgu porozumiewają się w mikroskopijnych połączeniach zwanych **synapsami**, wysyłając do siebie chemiczne wiadomości – **neuroprzekaźniki**. Część tego systemu tworzy tzw. **układ nagrody** (związany m.in. z neuroprzekaźnikiem – dopaminą). Gdy zjesz dobry posiłek, pośmiejesz się z przyjaciółmi albo wygrasz mecz, układ nagrody wysyła sygnał: *„to było dobre i potrzebne, zapamiętaj to!”*.

```callout
kind: definicja
title: Substancje psychoaktywne
text: 'Związki chemiczne, które po przedostaniu się do organizmu wpływają bezpośrednio na pracę ośrodkowego układu nerwowego – zmieniają nastrój, koncentrację, postrzeganie rzeczywistości, czas reakcji lub zachowanie i mogą prowadzić do **uzależnienia**.'
```

Substancje psychoaktywne „włamują się” do tego delikatnego systemu: wywołują sztuczny, nienaturalnie silny wyrzut neuroprzekaźników albo blokują naturalne receptory w mózgu. Mózg próbuje bronić swojej równowagi (**homeostazy**), więc stopniowo zmniejsza wrażliwość receptorów. Tak uruchamia się pułapka uzależnienia złożona z dwóch ogniw:
1. **Tolerancja** – organizm przyzwyczaja się do substancji, więc dotychczasowa dawka przestaje wystarczać; potrzeba coraz więcej lub coraz częściej.
2. **Głód i objawy odstawienia** – gdy substancji brakuje, pojawiają się rozdrażnienie, niepokój, bóle głowy, trudności ze skupieniem i natrętna potrzeba sięgnięcia po kolejną porcję.

```callout
kind: uwaga
title: Dlaczego mózg nastolatka uzależnia się znacznie szybciej?
text: 'Mózg człowieka intensywnie dojrzewa i przebudowuje połączenia między neuronami aż do około **25. roku życia** – szczególnie kora przedczołowa, która odpowiada za planowanie, koncentrację i hamowanie impulsów. Plastyczny mózg młodej osoby uczy się błyskawicznie: świetnie przyswaja języki i sport, ale równie błyskawicznie utrwala ścieżki **uzależnienia**.'
```

## Cztery substancje pod lupą biologii

```scene
model: biologia/gaz-i-hamulec
title: Substancje pod lupą
caption: 'Po lewej – gdzie działa substancja, w lupie – jak działa. Przełącznik „Substancja działa” porównuje organizm bez niej i z nią. Schemat: proporcje i czasy są umowne.'
height: 480
start: steps
params: { widok: substancje, substancja: alkohol, dziala: false, odtwarzaj: true }
steps:
  - title: Sygnał z oka do ręki
    text: 'Zacznijmy od alkoholu. Wyobraź sobie, że widzisz przeszkodę: oko wysyła sygnał do mózgu, a mózg – do mięśni ręki. Bursztynowa kropka to sygnał biegnący w układzie nerwowym, pasek pod spodem – czas reakcji.'
    state: { widok: substancje, substancja: alkohol, dziala: false, odtwarzaj: true }
  - title: Alkohol spowalnia sygnał
    text: 'Etanol **spowalnia** przekazywanie sygnałów. Przerywane kółko pokazuje, gdzie byłby sygnał bez alkoholu – ten po alkoholu dociera do ręki później, więc **czas reakcji** się wydłuża. Zaburzona jest też praca **móżdżka**: równowaga, mowa i koordynacja.'
    state: { widok: substancje, substancja: alkohol, dziala: true, odtwarzaj: true }
  - title: Wątroba rozkłada toksynę
    text: 'Etanol to toksyna, którą organizm musi zneutralizować. Główny ciężar spada na **wątrobę**, a podczas rozkładu powstaje **aldehyd octowy** – związek jeszcze bardziej toksyczny niż sam etanol.'
    focus: watroba
    state: { widok: substancje, substancja: alkohol, dziala: true, odtwarzaj: false }
  - title: 'Nikotyna: węższe naczynia, szybsze serce'
    text: 'Nikotyna **zwęża naczynia krwionośne** i **przyspiesza pracę serca**. Serce pompuje krew z większym wysiłkiem, ciśnienie rośnie, a mięśnie dostają mniej tlenu (zielone kropki). Wyłącz przełącznik i porównaj.'
    state: { widok: substancje, substancja: nikotyna, dziala: true, odtwarzaj: true }
  - title: Rzęski sprzątają oskrzela
    text: 'W tchawicy i oskrzelach mikroskopijne **rzęski** biją falą i przesuwają śluz z kurzem i drobnoustrojami w stronę gardła. Włącz **Substancja działa** i zobacz, co zmienia dym albo aerozol.'
    state: { widok: substancje, substancja: aerozol, dziala: false, odtwarzaj: true }
  - title: Dym i aerozol paraliżują rzęski
    text: 'Dym papierosowy i aerozol z e-papierosa podrażniają nabłonek i **paraliżują rzęski**. Śluz z pyłem i drobnoustrojami zalega – stąd przewlekły kaszel i częstsze infekcje. Aerozol to nie para wodna, tylko podgrzana mieszanina chemiczna, zwykle z nikotyną.'
    state: { widok: substancje, substancja: aerozol, dziala: true, odtwarzaj: true }
parts:
  - id: impuls
    name: Sygnał nerwowy
    text: 'Droga sygnału: oko → mózg → mięśnie ręki. Alkohol ją spowalnia, więc reakcja przychodzi później.'
  - id: mozdzek
    name: Móżdżek
    text: Część mózgu odpowiedzialna za równowagę i koordynację ruchów. Alkohol zaburza jego pracę – stąd chwiejny krok i niewyraźna mowa.
  - id: watroba
    name: Wątroba
    text: 'Rozkłada etanol. Powstaje przy tym aldehyd octowy – związek jeszcze bardziej toksyczny niż etanol.'
  - id: naczynie
    name: Tętnica
    text: 'W ścianie naczynia są mięśnie. Nikotyna je obkurcza – światło naczynia się zwęża, a ciśnienie krwi rośnie.'
  - id: serce
    name: Serce
    text: Pod wpływem nikotyny bije szybciej i musi pompować krew z większym wysiłkiem.
  - id: tlen
    name: Tlen dla mięśni
    text: 'Przez zwężone naczynia płynie mniej krwi, więc tkanki – także mięśnie podczas sportu – dostają mniej tlenu.'
  - id: rzeski
    name: Rzęski
    text: Mikroskopijne wypustki komórek nabłonka. Biją falą i wymiatają śluz z pyłem i drobnoustrojami w stronę gardła.
  - id: sluz
    name: Śluz
    text: Lepka warstwa, do której przyklejają się kurz i drobnoustroje. Gdy rzęski stają, śluz zalega w oskrzelach.
  - id: aerozol
    name: Dym lub aerozol
    text: 'Dym papierosowy i aerozol z e-papierosa podrażniają nabłonek i paraliżują rzęski. Dym zawiera dodatkowo substancje rakotwórcze i tlenek węgla.'
controls:
  - id: substancja
    label: Substancja
    type: choice
    options: [{ value: alkohol, label: Alkohol }, { value: nikotyna, label: Nikotyna }, { value: aerozol, label: Dym / aerozol }, { value: kofeina, label: Kofeina }]
  - { id: dziala, label: Substancja działa, type: toggle, value: false }
  - { id: odtwarzaj, label: Ruch, type: toggle, value: true }
```

### 1. Alkohol – toksyna hamująca dojrzewający mózg

Alkohol etylowy (etanol) to toksyna, którą organizm musi jak najszybciej zneutralizować. Główny ciężar tej pracy spada na **wątrobę**, w której podczas rozkładu etanolu powstaje jeszcze bardziej toksyczny związek (aldehyd octowy).

W układzie nerwowym alkohol **spowalnia** przekazywanie sygnałów: zaburza pracę móżdżka (problemy z równowagą, mową i koordynacją), wydłuża czas reakcji i osłabia ocenę ryzyka (dlatego łatwo wtedy o groźny wypadek). Bardzo źle wpływa także na pamięć oraz na architekturę głębokiego snu – po alkoholu sen jest płytki i nie regeneruje organizmu. Dla osób w wieku szkolnym **nie istnieje „bezpieczna dawka” alkoholu** – szkodzi nawet rzadkie sięganie po piwo czy słodkie drinki.

### 2. Nikotyna – papierosy, e-papierosy i woreczki nikotynowe

Jeden z najgroźniejszych współczesnych mitów głosi, że e-papieros to „nieszkodliwa para wodna”. W rzeczywistości **e-papieros wytwarza aerozol chemiczny** powstający przez podgrzanie płynu (glikolu propylenowego, gliceryny, aromatów, a często także śladowych ilości metali z rozgrzanej grzałki) oraz bardzo silnie uzależniającej **nikotyny**. W nowoczesnych e-papierosach i **woreczkach nikotynowych** stosuje się tzw. sole nikotynowe, które nie drapią w gardło i wchłaniają się do mózgu w kilka sekund!

Co nikotyna i aerozol lub dym robią w ciele?
- **Błyskawicznie uzależniają** – nikotyna należy do najsilniej uzależniających substancji; regularne używanie zaburza koncentrację, nasila niepokój i utrudnia naukę (mózg domaga się kolejnej dawki nawet podczas lekcji).
- **Zwężają naczynia krwionośne i przyspieszają akcję serca** – serce musi pompować krew z większym wysiłkiem, rośnie ciśnienie tętnicze, a tkanki (w tym mięśnie podczas sportu!) dostają mniej tlenu.
- **Uszkadzają drogi oddechowe i paraliżują rzęski** – w tchawicy i oskrzelach mikroskopijne rzęski nieustannie wymiatają kurz, śluz i drobnoustroje. Dym papierosowy i aerozol z e-papierosów podrażniają nabłonek oraz **paraliżują ruch rzęsek**, ułatwiając przewlekły kaszel i częste infekcje. Dym ze spalania tytoniu zawiera dodatkowo kilkadziesiąt związków rakotwórczych i tlenek węgla (czad), który blokuje transport tlenu we krwi.

### 3. Narkotyki i dopalacze – rosyjska ruletka dla układu nerwowego

Narkotyki (np. amfetamina, kokaina, marihuana, opioidy) głęboko zaburzają równowagę neuroprzekaźników. Mogą powodować trwałe kłopoty z pamięcią i motywacją, gwałtowne skoki tętna i ciśnienia, drgawki, silne stany lękowe, omamy, a nawet ostre **psychozy** (utratę kontaktu z rzeczywistością).

Szczególnie nieprzewidywalne i śmiertelnie groźne są **dopalacze** (nowe substancje psychoaktywne). Produkuje się je w nielegalnych laboratoriach bez żadnej kontroli jakości – nawet dwie saszetki o tej samej nazwie mogą mieć zupełnie inny, skrajnie toksyczny skład! Zdarza się, że już **pierwszy kontakt** z dopalaczem kończy się ciężkim zatruciem, uszkodzeniem wątroby lub nerek, a nawet **zatrzymaniem oddychania lub krążenia**.

### 4. Kofeina i napoje energetyczne – „oszukiwanie” zmęczenia

Kofeina występuje naturalnie m.in. w kawie, herbacie, kakao i napojach typu cola, ale szczególnie duże jej dawki (często w połączeniu z ogromną ilością cukru) kryją się w **napojach energetycznych**.

```scene
model: biologia/gaz-i-hamulec
title: Kofeina jak korek w receptorze
caption: 'Powiększona błona neuronu w mózgu. Liczby cząsteczek są umowne: górny pasek pokazuje, ile adenozyny zebrało się w mózgu, dolny – ile sygnału „odpocznij” dociera do neuronu.'
height: 480
start: steps
params: { widok: substancje, substancja: kofeina, dziala: false, adenozyna: 1 }
steps:
  - title: 'Rano: mało adenozyny'
    text: 'Miseczki to **receptory** w błonie neuronu. Rano, po przespanej nocy, fioletowej **adenozyny** jest mało, więc zajęty jest tylko jeden receptor. Sygnał „odpocznij” jest słaby.'
    state: { widok: substancje, substancja: kofeina, dziala: false, adenozyna: 1 }
  - title: 'Wieczorem: dużo adenozyny'
    text: 'W ciągu dnia adenozyny przybywa. Każda cząsteczka, która usiądzie w receptorze, wysyła do neuronu sygnał „czas na odpoczynek i sen”. Wszystkie receptory zajęte – czujesz zmęczenie.'
    state: { widok: substancje, substancja: kofeina, dziala: false, adenozyna: 5 }
  - title: Kofeina jak korek
    text: 'Cząsteczka **kofeiny** ma bardzo podobny kształt. Wchodzi w te same receptory jak korek i **blokuje dostęp adenozynie**. Dolny pasek gaśnie, choć górny – zmęczenie ciała – wcale nie zmalał.'
    focus: kofeina
    state: { widok: substancje, substancja: kofeina, dziala: true, adenozyna: 5 }
  - title: Gdy kofeina przestaje działać
    text: 'Kofeina utrzymuje się w organizmie przez 6–8 godzin, a adenozyny w tym czasie dalej przybywa. Gdy kofeina odpływa, nagromadzona adenozyna od razu zajmuje receptory – zmęczenie wraca jeszcze silniejsze.'
    state: { widok: substancje, substancja: kofeina, dziala: false, adenozyna: 8 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak **Adenozyna** i włączaj **Kofeina działa**. Kiedy mózg czuje zmęczenie, a kiedy nie czuje go, choć ciało jest zmęczone?'
    state: { widok: substancje, substancja: kofeina, dziala: false, adenozyna: 3 }
parts:
  - id: receptory
    name: Receptory adenozyny
    text: Białka w błonie neuronu. Gdy usiądzie w nich adenozyna, neuron dostaje sygnał „czas na odpoczynek”.
  - id: adenozyna
    name: Adenozyna
    text: 'Naturalna cząsteczka, która gromadzi się w zmęczonym mózgu w ciągu dnia. To sygnał: pora odpocząć i zasnąć.'
  - id: kofeina
    name: Kofeina
    text: 'Ma kształt podobny do adenozyny, więc zajmuje jej receptory, ale nie wysyła sygnału. Maskuje zmęczenie – nie dostarcza energii.'
controls:
  - { id: adenozyna, label: Adenozyna, type: slider, min: 0, max: 8, step: 1, value: 1 }
  - { id: dziala, label: Kofeina działa, type: toggle, value: false }
```

Wbrew nazwie kofeina **nie dostarcza komórkom żadnej prawdziwej energii!** W ciągu dnia w zmęczonym mózgu gromadzi się naturalna cząsteczka zwana **adenozyną**. Gdy adenozyna łączy się ze swoimi receptorami, wysyła jasny sygnał: *„czas na odpoczynek i sen”*. Cząsteczka kofeiny ma bardzo podobny kształt – wchodzi w te same receptory jak korek i **blokuje dostęp adenozynie**. Mózg przestaje czuć zmęczenie, choć ciało nadal jest wyczerpane!

Nadmiar kofeiny – szczególnie u młodzieży (dlatego w Polsce obowiązuje zakaz sprzedaży napojów energetycznych osobom poniżej 18. roku życia) – wywołuje **kołatanie serca**, wzrost ciśnienia krwi, drżenie rąk, bóle głowy, rozdrażnienie i silne problemy z zasypianiem. Ponieważ kofeina utrzymuje się w organizmie przez **6–8 godzin**, energetyk wypity po południu potrafi zniszczyć nocny sen, tworząc błędne koło zmęczenia następnego dnia.

| substancja | główny wpływ na mózg i narządy | popularny mit vs fakt biologiczny |
|---|---|---|
| **Alkohol** | spowalnia układ nerwowy, zaburza koordynację, niszczy sen i pamięć, obciąża wątrobę | *Mit:* „Piwo to nie prawdziwy alkohol”. *Fakt:* Zawiera tę samą toksynę – etanol; dla nastolatka nie ma bezpiecznej dawki. |
| **Nikotyna (papierosy, e-papierosy, woreczki)** | błyskawicznie uzależnia, zwęża naczynia krwionośne, podrażnia drogi oddechowe i paraliżuje rzęski | *Mit:* „E-papieros to nieszkodliwa para wodna”. *Fakt:* To aerozol chemiczny z nikotyną i podgrzanymi rozpuszczalnikami. |
| **Narkotyki i dopalacze** | skrajnie zaburzają neuroprzekaźniki; ryzyko psychoz, ciężkich zatruć i zatrzymania krążenia lub oddechu | *Mit:* „Dopalacz kupiony w sieci jest bezpieczniejszy niż narkotyk”. *Fakt:* Ma nieznany, często wielokrotnie bardziej toksyczny skład. |
| **Kofeina (energetyki)** | blokuje receptory adenozyny (maskuje zmęczenie), podnosi tętno i ciśnienie, zaburza sen | *Mit:* „Energetyk dodaje prawdziwej energii”. *Fakt:* Tylko wycisza sygnał zmęczenia – po jego działaniu zmęczenie wraca jeszcze silniejsze. |

## Asertywność – jak odmówić spokojnie i pewnie?

Wiedza biologiczna to pierwszy filar bezpieczeństwa. Drugim jest **asertywność** – umiejętność powiedzenia „nie” w sposób spokojny, stanowczy i bez obrażania drugiej strony. Nie musisz się tłumaczyć ani wymyślać skomplikowanych wymówek!

```steps
title: Cztery proste techniki asertywnej odmowy
steps:
  - icon: ✋
    title: 1. Krótkie i spokojne „nie”
    text: 'Najczęściej wystarcza jedno zdanie wypowiedziane pewnym głosem: **„Nie, dzięki, nie biorę tego”** albo **„Nie chcę, dbam o kondycję”**.'
  - icon: 🔁
    title: 2. Technika zdartej płyty
    text: 'Jeśli ktoś naciska („No weź, tylko raz!”), spokojnie powtórz swoją decyzję bez wchodzenia w kłótnię: **„Słyszę Cię, ale moja decyzja brzmi nie – nie chcę tego próbować”**.'
  - icon: 🔀
    title: 3. Zmiana tematu lub propozycja alternatywy
    text: 'Przekieruj uwagę grupy na coś innego: **„Nie, dzięki. Chodźcie lepiej porzucać do kosza / zobaczyć ten nowy filmik”**.'
  - icon: 🚶
    title: 4. Wyjście z sytuacji
    text: 'Jeśli ktoś nie szanuje Twojego „nie”, masz pełne prawo odejść. Prawdziwa przyjaźń nie polega na zmuszaniu drugiej osoby do czegoś, co jej szkodzi.'
done: Potrafię odmówić asertywnie!
```

```callout
kind: wskazowka
title: „Wszyscy to robią!” – czy na pewno?
text: 'To klasyczny chwyt presji grupowej. Badania zdrowia młodzieży szkolnej wyraźnie pokazują, że **większość nastolatków nie pali regularnie, nie pije alkoholu i nie sięga po narkotyki**. Po prostu głośna mniejszość bywa bardziej widoczna – nie daj sobie wmówić, że zdrowy wybór jest czymś dziwnym.'
```

## Przećwicz i utrwal

```reveal
title: Zadanie 1 – puszka przed sprawdzianem
prompt: 'Tomek uczył się do późna i spał tylko 5 godzin. Rano przed lekcjami wypił 500 ml napoju energetycznego (160 mg kofeiny i aż 55 g cukru – czyli 11 łyżeczek!). O 10:00 miał kołatanie serca i drżały mu ręce, a o 13:00 był jeszcze bardziej rozbity i senny niż rano. Wyjaśnij biologicznie, dlaczego tak się stało.'
hint: 'Połącz w wyjaśnieniu dwa składniki napoju: działanie kofeiny na receptory adenozyny oraz gwałtowny skok i spadek glukozy we krwi.'
answer: '1) **Kofeina** zablokowała w mózgu Tomka receptory **adenozyny**, więc chwilowo nie czuł senności, ale wysoka dawka pobudziła układ krążenia (stąd kołatanie serca i drżenie rąk). 2) Ogromna dawka cukru wywołała szybki skok glukozy we krwi, a potem gwałtowny wyrzut **insuliny** i nagły spadek energii. 3) Gdy działanie kofeiny zaczęło słabnąć, nagromadzona przez cały ten czas adenozyna od razu trafiła do receptorów – dlatego o 13:00 zmęczenie uderzyło ze zdwojoną siłą. Prawdziwej regeneracji dostarcza tylko **sen**, woda i pełnowartościowy posiłek.'
```

```reveal
title: Zadanie 2 – rzeczowa odpowiedź na mit o e-papierosie
prompt: 'Znajomy proponuje Ci zaciągnięcie się kolorowym e-papierosem i mówi: „To bez nikotyny prawie, pachnie truskawką i w ogóle nie niszczy płuc jak zwykłe papierosy”. Przygotuj krótką odpowiedź złożoną z: a) jednego zdania asertywnej odmowy oraz b) dwóch konkretnych faktów biologicznych o wpływie e-papierosów na organizm.'
hint: 'Skorzystaj z faktów o aerozolu, rzęskach, naczyniach krwionośnych i błyskawicznym uzależnieniu dojrzewającego mózgu.'
answer: 'a) **Asertywna odmowa:** „Nie, dzięki – nie używam e-papierosów i nie chcę tego próbować”. b) **Dwa fakty biologiczne:** 1) E-papieros nie wytwarza zwykłej pary wodnej, lecz podgrzany **aerozol chemiczny**, który podrażnia drogi oddechowe i **paraliżuje rzęski** oczyszczające oskrzela. 2) Nawet słodko pachnące e-papierosy zawierają zwykle wysokie dawki **nikotyny**, która zwęża naczynia krwionośne, przyspiesza pracę serca i błyskawicznie uzależnia dojrzewający mózg nastolatka.'
```

```flashcards
title: Najważniejsze pojęcia lekcji
cards:
  - { front: 'substancja psychoaktywna', back: 'Związek chemiczny wpływający na ośrodkowy układ nerwowy (zmienia nastrój, uwagę, reakcje i może uzależniać).' }
  - { front: 'tolerancja', back: 'Zjawisko przyzwyczajania się organizmu – do uzyskania tego samego efektu potrzebne są coraz większe dawki.' }
  - { front: 'adenozyna', back: 'Naturalna cząsteczka gromadząca się w mózgu i sygnalizująca zmęczenie; jej receptory blokuje kofeina.' }
  - { front: 'rzęski w drogach oddechowych', back: 'Mikroskopijne wypustki nabłonka wymiatające śluz i pyły; dym i aerozol z e-papierosów paraliżują ich ruch.' }
  - { front: 'dopalacze', back: 'Nielegalne, nowe substancje psychoaktywne o nieznanym, skrajnie toksycznym i nieprzewidywalnym składzie.' }
  - { front: 'asertywność', back: 'Spokojne, stanowcze wyrażanie własnego zdania i odmawianie z poszanowaniem siebie oraz innych.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – fakty o substancjach psychoaktywnych
questions:
  - question: Jak biologicznie działa kofeina zawarta w napojach energetycznych?
    options:
      - text: 'Blokuje w mózgu receptory adenozyny, przez co maskuje uczucie zmęczenia, ale nie dostarcza komórkom prawdziwej energii.'
        correct: true
      - text: 'Zastępuje sen i bezpośrednio naprawia zużyte mięśnie oraz neurony.'
        feedback: 'Kofeina w żaden sposób nie zastępuje snu – jedynie chwilowo wycisza naturalny sygnał zmęczenia.'
      - text: 'Spowalnia bicie serca i obniża ciśnienie tętnicze.'
        feedback: 'Jest dokładnie odwrotnie – nadmiar kofeiny przyspiesza tętno i podnosi ciśnienie krwi.'
  - question: Dlaczego popularne twierdzenie „e-papieros to nieszkodliwa para wodna” jest fałszywe?
    options:
      - text: 'Urządzenie wytwarza podgrzany aerozol chemiczny (często z wysokim stężeniem nikotyny), który uzależnia, zwęża naczynia krwionośne i paraliżuje rzęski w drogach oddechowych.'
        correct: true
      - text: 'E-papieros wytwarza wyłącznie czystą parę wodną, ale jest ona zbyt zimna dla płuc.'
        feedback: 'Płyn do e-papierosów składa się z rozpuszczalników chemicznych, aromatów i zwykle nikotyny – to nie jest woda!'
      - text: 'E-papieros szkodzi tylko wtedy, gdy ma smak tytoniowy, a owocowe są bezpieczne.'
        feedback: 'Aromaty owocowe maskują ostry smak i bywają dodatkowo drażniące po podgrzaniu, a nikotyna działa identycznie.'
  - question: Czym jest zjawisko tolerancji w rozwoju uzależnienia?
    options:
      - text: 'Stopniowym przyzwyczajeniem organizmu, przez które do wywołania takiego samego efektu potrzebne są coraz większe dawki substancji.'
        correct: true
      - text: 'Całkowitą odpornością organizmu na szkodliwe działanie danej toksyny.'
        feedback: 'Tolerancja nie chroni narządów przed uszkodzeniem – wręcz zwiększa ryzyko przedawkowania i zatrucia!'
      - text: 'Umiejętnością spokojnego odmawiania rówieśnikom.'
        feedback: 'Spokojne i stanowcze odmawianie nazywamy asertywnością.'
  - question: Dlaczego dopalacze stanowią wyjątkowo podstępne zagrożenie dla życia?
    options:
      - text: 'Mają nieznany, zmienny i skrajnie toksyczny skład – nawet pierwszy kontakt może skończyć się psychozą lub zatrzymaniem krążenia i oddychania.'
        correct: true
      - text: 'Działają dopiero po dziesięciu latach regularnego stosowania.'
        feedback: 'Dopalacze potrafią wywołać ciężkie, zagrażające życiu zatrucie już po pierwszym użyciu!'
      - text: 'Zawierają wyłącznie naturalne zioła i witaminy.'
        feedback: 'To bardzo groźny mit – dopalacze to silne, syntetyczne związki chemiczne o nieprzewidywalnym działaniu.'
  - question: Które narządy i procesy cierpią w wyniku picia alkoholu przez młode osoby? Zaznacz WSZYSTKIE poprawne odpowiedzi.
    multiple: true
    options:
      - text: 'Dojrzewający mózg (pamięć, koncentracja, koordynacja ruchowa i ocena ryzyka).'
        correct: true
      - text: 'Wątroba, która musi rozkładać toksyczny etanol i jego jeszcze bardziej toksyczne produkty pośrednie.'
        correct: true
      - text: 'Jakość snu, ponieważ alkohol niszczy fazę głębokiej regeneracji.'
        correct: true
      - text: 'Alkohol w małych dawkach przyspiesza dojrzewanie kory przedczołowej i poprawia pamięć.'
        feedback: 'Dla rozwijającego się układu nerwowego nastolatka alkohol jest toksyną bez żadnej „bezpiecznej dawki”.'
```

## Podsumowanie

- **Substancje psychoaktywne** zaburzają działanie neuroprzekaźników w synapsach i układzie nagrody, prowadząc do **tolerancji**, głodu i uzależnienia – dojrzewający mózg nastolatka uzależnia się znacznie szybciej niż mózg dorosłego.
- **Alkohol** jest toksyną obciążającą wątrobę, hamującą pracę mózgu i koordynację oraz niszczącą sen i pamięć; w wieku szkolnym nie ma bezpiecznej dawki.
- **Nikotyna** (w papierosach, **e-papierosach** i woreczkach) błyskawicznie uzależnia, zwęża naczynia krwionośne, przyspiesza pracę serca, a dym i aerozol podrażniają drogi oddechowe oraz **paraliżują rzęski**.
- **Narkotyki i dopalacze** (o skrajnie nieprzewidywalnym składzie) grożą uszkodzeniem mózgu, psychozami oraz zatrzymaniem krążenia i oddychania.
- **Kofeina** (zwłaszcza w napojach energetycznych) nie daje prawdziwej energii – jedynie **blokuje receptory adenozyny**, maskując zmęczenie, podnosząc tętno i psując sen; najlepszą ochroną przed presją jest **asertywna odmowa**.
