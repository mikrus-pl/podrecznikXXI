---
title: "Synapsa, układ nagrody i sprzężenie zwrotne hormonów"
requirements: ["V.7.2", "V.6.2", "V.7.11"]
minutes: 45
status: szkic
goals:
  - opiszesz, w jaki sposób komórki nerwowe przekazują sobie sygnały przez synapsę i jak ten proces leży u podstaw uczenia się,
  - wyjaśnisz działanie układu nagrody w motywacji, tworzeniu nawyków oraz rozwoju uzależnień,
  - wytłumaczysz mechanizm sprzężenia zwrotnego ujemnego na przykładzie regulacji hormonów tarczycy i kory nadnerczy.
keywords: [neuron, synapsa, neuroprzekaźnik, plastyczność synaptyczna, układ nagrody, dopamina, uzależnienie, sprzężenie zwrotne ujemne, tarczyca, kortyzol]
---

## Dwa systemy sterowania jednym ciałem

W ludzkim organizmie działa kilkadziesiąt bilionów komórek, które muszą ze sobą nieustannie współpracować. Gdy na przejściu dla pieszych nagle widzisz nadjeżdżający samochód, mięśnie nóg muszą zareagować w ułamku sekundy. Z kolei gdy przez wiele dni trwa stres albo spada temperatura otoczenia, organizm musi spokojnie i na dłużej przestawić tempo przemiany materii.

Do tych dwóch zadań ciało wykorzystuje dwa uzupełniające się systemy łączności:
- **układ nerwowy** przesyła szybkie, precyzyjne sygnały po sieci neuronów,
- **układ hormonalny (dokrewny)** wysyła wolniejsze, ale dłużej działające sygnały chemiczne przez krew.

## Jak rozmawiają neurony? Synapsa i fizyczna podstawa uczenia się

Komórki nerwowe (**neurony**) nie stykają się ze sobą bezpośrednio jak zlutowane przewody. Między zakończeniem aksonu jednego neuronu a kolejną komórką znajduje się mikroskopijna przerwa, zwana **szczeliną synaptyczną**. Całe takie miejsce, w którym sygnał przechodzi z jednej komórki na drugą, to **synapsa**.

```scene
model: biologia/synapsa
title: Synapsa w zwolnionym tempie
caption: Model nie zachowuje proporcji. Prawdziwa szczelina ma ok. 20 milionowych części milimetra, a przekazanie sygnału trwa około tysięcznej części sekundy.
height: 500
start: steps
params: { impulsy: true, czestotliwosc: 0.6, wychwyt: true, receptory: 14, tempo: 1 }
steps:
  - title: Dwa neurony, które się nie stykają
    text: U góry jest zakończenie aksonu **neuronu przekazującego**, na dole fragment **neuronu odbierającego**. Między nimi leży wąska **szczelina synaptyczna**. Impuls elektryczny nie potrafi jej przeskoczyć.
    state: { tempo: 0.35, impulsy: true, wychwyt: true, receptory: 14, czestotliwosc: 0.6 }
  - title: Impuls dochodzi do końca aksonu
    text: Bursztynowy pierścień to **impuls nerwowy**, czyli zmiana napięcia na błonie, która biegnie wzdłuż aksonu. Dociera do jego zakończenia.
    camera: [1.6, 3.2, 6.2]
    target: [0, 2.3, 0]
    state: { tempo: 0.35 }
  - title: Pęcherzyki wyrzucają neuroprzekaźnik
    text: W zakończeniu czekają **pęcherzyki** wypełnione **neuroprzekaźnikiem**. Gdy dociera impuls, kilka z nich zlewa się z błoną i wysypuje cząsteczki do szczeliny.
    camera: [1.3, 1.2, 4.6]
    target: [0, 0.45, 0]
    state: { tempo: 0.35 }
  - title: Klucz pasuje do zamka
    text: Cząsteczki błądzą po szczelinie. Gdy trafią na **receptor** w błonie neuronu odbierającego, łączą się z nim jak klucz z zamkiem. Zajęty receptor zmienia barwę na limonkową.
    camera: [1.1, 0.5, 4.4]
    target: [0, -0.15, 0]
    state: { tempo: 0.5 }
  - title: Sygnał biegnie dalej
    text: Im więcej zajętych receptorów, tym silniej pobudzony jest neuron odbierający. Gdy pobudzenie wystarcza, nowy impuls biegnie dalej jego dendrytem.
    camera: [1.8, -0.6, 7.2]
    target: [0, -1.4, 0]
    state: { tempo: 1 }
  - title: Sprzątanie szczeliny
    text: '**Transportery** w błonie neuronu przekazującego wciągają neuroprzekaźnik z powrotem (**wychwyt zwrotny**), a część cząsteczek zostaje rozłożona. Szczelina jest gotowa na kolejną wiadomość.'
    camera: [1.6, 1.0, 4.6]
    target: [0, 0.3, 0]
    state: { tempo: 0.5 }
  - title: Tak wygląda uczenie się
    text: 'Gdy dwa neurony często pracują razem, w błonie odbierającej przybywa receptorów. Ten sam impuls pobudza wtedy neuron odbierający silniej. To **plastyczność synaptyczna**. Porównaj pasek pobudzenia przy 14 i przy 26 receptorach.'
    state: { tempo: 1, receptory: 26 }
parts:
  - id: akson
    name: Akson neuronu przekazującego
    text: Długa wypustka neuronu. Impuls nerwowy biegnie nią od ciała komórki do zakończenia.
  - id: zakonczenie
    name: Zakończenie aksonu
    text: Kolbka na końcu aksonu. Jej dolna błona tworzy jedną stronę synapsy.
  - id: pecherzyki
    name: Pęcherzyki synaptyczne
    text: Drobne pęcherzyki wypełnione neuroprzekaźnikiem. Po dotarciu impulsu zlewają się z błoną i wyrzucają zawartość do szczeliny.
  - id: szczelina
    name: Szczelina synaptyczna
    text: Wąska przerwa między neuronami. Sygnał pokonuje ją chemicznie, a nie elektrycznie.
  - id: neuroprzekaznik
    name: Neuroprzekaźnik
    text: Cząsteczki, które przenoszą sygnał przez szczelinę, np. acetylocholina, glutaminian albo dopamina.
  - id: receptory
    name: Receptory
    text: Białka w błonie neuronu odbierającego. Neuroprzekaźnik pasuje do nich jak klucz do zamka. Zajęty receptor zmienia barwę.
  - id: transportery
    name: Transportery
    text: 'Białka w błonie neuronu przekazującego. Wciągają neuroprzekaźnik z powrotem do zakończenia aksonu – to **wychwyt zwrotny**.'
  - id: neuron-odbierajacy
    name: Neuron odbierający
    text: Kolec dendrytu i dendryt kolejnego neuronu. Gdy zajętych receptorów jest dużo, powstaje w nim nowy impuls.
controls:
  - { id: impulsy, label: Impulsy, type: toggle, value: true }
  - { id: czestotliwosc, label: Impulsy na sekundę, type: slider, min: 0.2, max: 3, step: 0.1, value: 0.6 }
  - { id: receptory, label: Receptory, type: slider, min: 4, max: 28, step: 1, value: 14 }
  - { id: wychwyt, label: Wychwyt zwrotny, type: toggle, value: true }
```

```steps
title: Przekazywanie sygnału przez synapsę chemiczną
steps:
  - icon: ⚡
    title: 1. Impuls elektryczny dociera do końca aksonu
    text: Wzdłuż aksonu pierwszego neuronu biegnie impuls nerwowy (szybka zmiana napięcia na błonie komórkowej). Kiedy dociera do zakończenia aksonu, nie może jednak po prostu „przeskoczyć” przez pustą szczelinę.
  - icon: 🧪
    title: 2. Uwolnienie neuroprzekaźników
    text: Impuls otwiera kanały w błonie i uruchamia wyrzut cząsteczek chemicznych, nazywanych **neuroprzekaźnikami** (na przykład acetylocholiny, glutaminianu czy dopaminy), z pęcherzyków prosto do szczeliny synaptycznej.
  - icon: 🔑
    title: 3. Dopasowanie do receptorów jak klucz do zamka
    text: Cząsteczki neuroprzekaźnika dyfundują przez szczelinę i łączą się ze specjalnymi białkami (receptorami) na błonie kolejnego neuronu.
  - icon: 🔁
    title: 4. Powstaje nowy impuls i szczelina zostaje oczyszczona
    text: Połączenie z receptorami pobudza (lub hamuje) kolejny neuron, więc sygnał biegnie dalej. Zaraz potem neuroprzekaźniki zostają rozłożone albo wchłonięte z powrotem, żeby synapsa była gotowa na następną wiadomość.
done: Zobaczmy, co to ma wspólnego z uczeniem się!
```

Na czym fizycznie polega **uczenie się** w mózgu? Nie polega na tym, że przybywa nam nagle milionów nowych neuronów. Polega na **plastyczności synaptycznej**: gdy dwa neurony często pobudzają się razem (bo ćwiczysz grę na gitarze, rozwiązujesz zadania albo powtarzasz słówka), połączenia synaptyczne między nimi **wzmacniają się** (powstaje więcej receptorów i nowych rozgałęzień), dzięki czemu następnym razem sygnał przechodzi szybciej i sprawniej. Rzadko używane połączenia stopniowo słabną.

## Układ nagrody: napęd motywacji i pułapka uzależnień

W głębi mózgu działa sieć neuronów nazywana **układem nagrody**. Kiedy robisz coś korzystnego dla przetrwania albo osiągasz ważny cel (zjesz pożywny posiłek po wysiłku, rozwiążesz trudny problem, spotkasz bliskie osoby), w tym układzie wydziela się neuroprzekaźnik **dopamina**.

Warto dobrze zrozumieć rolę dopaminy: nie jest ona wyłącznie „cząsteczką przyjemności”, lecz przede wszystkim **sygnałem uczenia i motywacji** mówiącym mózgowi: „To było ważne, zapamiętaj tę ścieżkę i zrób to ponownie!”. Dzięki temu kształtujemy **nawyki** – czynności, które z czasem wykonujemy niemal automatycznie.

Ten sam model synapsy pokazuje, co dzieje się w układzie nagrody, gdy sygnał dopaminy staje się nienaturalnie silny.

```scene
model: biologia/synapsa
title: Synapsa dopaminowa i pułapka uzależnienia
caption: Ten sam model synapsy, tym razem neuroprzekaźnikiem jest dopamina. Liczby są umowne.
height: 480
start: steps
params: { impulsy: true, czestotliwosc: 0.8, wychwyt: true, receptory: 14, tempo: 1, etykiety: false }
steps:
  - title: Zwykła nagroda
    text: Coś się udało i neurony układu nagrody wysyłają impulsy. Dopamina pobudza neuron odbierający, a transportery szybko ją sprzątają. Pasek pobudzenia rośnie i opada.
    state: { wychwyt: true, receptory: 14, czestotliwosc: 0.8, impulsy: true }
  - title: Substancja blokuje wychwyt
    text: Niektóre substancje, np. kokaina, blokują transportery. Dopamina zostaje w szczelinie, a receptory są zajęte prawie bez przerwy. Pobudzenie jest dużo silniejsze niż przy zwykłej nagrodzie.
    camera: [1.6, 1.0, 5]
    target: [0, 0.1, 0]
    state: { wychwyt: false, receptory: 14 }
  - title: Mózg się broni
    text: 'Przy częstym nadmiarze dopaminy w błonie odbierającej ubywa receptorów. Ta sama dawka działa słabiej. To **tolerancja**.'
    camera: [1.1, 0.4, 5]
    target: [0, -0.3, 0]
    state: { wychwyt: false, receptory: 6 }
  - title: Codzienność bez smaku
    text: Gdy substancji brak, transportery znów działają, ale receptorów zostało mało. Zwykła nagroda ledwo pobudza neuron odbierający, więc codzienne sprawy przestają cieszyć.
    state: { wychwyt: true, receptory: 6 }
parts:
  - id: akson
    name: Akson neuronu przekazującego
    text: Długa wypustka neuronu. Impuls nerwowy biegnie nią od ciała komórki do zakończenia.
  - id: zakonczenie
    name: Zakończenie aksonu
    text: Kolbka na końcu aksonu. Jej dolna błona tworzy jedną stronę synapsy.
  - id: pecherzyki
    name: Pęcherzyki synaptyczne
    text: Drobne pęcherzyki wypełnione neuroprzekaźnikiem. Po dotarciu impulsu zlewają się z błoną i wyrzucają zawartość do szczeliny.
  - id: szczelina
    name: Szczelina synaptyczna
    text: Wąska przerwa między neuronami. Sygnał pokonuje ją chemicznie, a nie elektrycznie.
  - id: neuroprzekaznik
    name: Neuroprzekaźnik
    text: Cząsteczki, które przenoszą sygnał przez szczelinę, np. acetylocholina, glutaminian albo dopamina.
  - id: receptory
    name: Receptory
    text: Białka w błonie neuronu odbierającego. Neuroprzekaźnik pasuje do nich jak klucz do zamka. Zajęty receptor zmienia barwę.
  - id: transportery
    name: Transportery
    text: 'Białka w błonie neuronu przekazującego. Wciągają neuroprzekaźnik z powrotem do zakończenia aksonu – to **wychwyt zwrotny**.'
  - id: neuron-odbierajacy
    name: Neuron odbierający
    text: Kolec dendrytu i dendryt kolejnego neuronu. Gdy zajętych receptorów jest dużo, powstaje w nim nowy impuls.
controls:
  - { id: impulsy, label: Impulsy, type: toggle, value: true }
  - { id: czestotliwosc, label: Impulsy na sekundę, type: slider, min: 0.2, max: 3, step: 0.1, value: 0.8 }
  - { id: receptory, label: Receptory, type: slider, min: 4, max: 28, step: 1, value: 14 }
  - { id: wychwyt, label: Wychwyt zwrotny, type: toggle, value: true }
```

```callout
kind: uwaga
title: Jak działa pułapka uzależnień?
text: 'Substancje psychoaktywne (np. nikotyna, alkohol, narkotyki) oraz niektóre bardzo silnie stymulujące zachowania (np. hazard czy kompulsywne przewijanie krótkich filmów) potrafią wywołać **nienaturalnie gwałtowny wyrzut dopaminy**, wielokrotnie silniejszy niż codzienne nagrody. Mózg próbuje się przed tym nadmiarem bronić, zmniejszając liczbę receptorów dopaminy. Skutek jest podstępny: rośnie **tolerancja** (do odczucia tego samego efektu potrzeba coraz większej dawki), a zwykłe, codzienne sprawy przestają cieszyć i motywować. Tak rozwija się uzależnienie.'
```

## Sprzężenie zwrotne ujemne: biologiczny termostat

Przejdźmy teraz do układu hormonalnego. Skąd tarczyca albo nadnercza wiedzą, ile dokładnie hormonu powinny wyprodukować, żeby w organizmie nie było go ani za mało, ani za dużo?

Działa tu jeden z najmądrzejszych mechanizmów inżynierii i biologii: **sprzężenie zwrotne ujemne**. Działa ono dokładnie tak samo jak termostat w ogrzewaniu mieszkania:
- gdy temperatura w pokoju spada poniżej $21^\circ\text{C}$, termostat **włącza** ogrzewanie,
- gdy temperatura osiąga $21^\circ\text{C}$, samo ciepło **wyłącza** piec, żeby mieszkanie się nie przegrzało.

Dokładnie tak samo oś **podwzgórze – przysadka mózgowa – gruczoł dokrewny** reguluje poziom hormonów tarczycy (tyroksyny) oraz hormonu stresu z kory nadnerczy (kortyzolu).

```scene
model: biologia/sprzezenie-zwrotne
title: Hormonalny termostat
caption: Kropki płynące strzałkami to hormony – im gęściej, tym więcej hormonu. Pionowa kreska na paskach oznacza normę. Możesz też osłabić gruczoł i sprawdzić, co zrobią pozostałe narządy.
height: 560
start: steps
params: { os: tarczyca, bodziec: false, hamowanie: true, sprawnosc: 100 }
steps:
  - title: Równowaga
    text: 'Podwzgórze wydziela **TRH**, przysadka – **TSH**, tarczyca – **tyroksynę**. Wszystkie paski stoją przy normie, a linia na wykresie biegnie w jasnozielonym pasie.'
    state: { os: tarczyca, bodziec: false, hamowanie: true, sprawnosc: 100 }
  - title: Robi się zimno
    text: Zimno silniej pobudza podwzgórze. Rośnie TRH, za nim TSH i tyroksyna, która przyspiesza przemianę materii i ogrzewa ciało. Obserwuj wykres – tyroksyna nie rośnie bez końca.
    state: { bodziec: true, hamowanie: true }
  - title: Hamowanie zatrzymuje wzrost
    text: Tyroksyna we krwi **hamuje** podwzgórze i przysadkę (różowe linie). Im jej więcej, tym słabiej one pracują. Dlatego jej poziom zatrzymuje się tylko trochę powyżej normy.
    focus: hamowanie
    state: { bodziec: true, hamowanie: true }
  - title: Termostat wyłączony
    text: Wyobraź sobie, że hamowanie przestaje działać. Podwzgórze i przysadka pracują pełną parą, a tyroksyny jest coraz więcej – jak w mieszkaniu, w którym piec grzeje bez termostatu.
    state: { bodziec: false, hamowanie: false }
  - title: Kortyzol – ten sam schemat
    text: 'Teraz nadnercza: **CRH**, **ACTH** i **kortyzol** tworzą taką samą oś. Stres pobudza podwzgórze, a kortyzol je hamuje. Przy długim stresie poziom kortyzolu utrzymuje się powyżej normy.'
    state: { os: nadnercza, bodziec: true, hamowanie: true, sprawnosc: 100 }
parts:
  - id: podwzgorze
    name: Podwzgórze
    text: Część mózgu, która „mierzy” poziom hormonów we krwi i wydziela hormon uwalniający (TRH albo CRH).
  - id: przysadka
    name: Przysadka mózgowa
    text: Mały gruczoł pod mózgiem. Pobudzona przez podwzgórze wydziela hormon, który pobudza gruczoł docelowy (TSH albo ACTH).
  - id: gruczol
    name: Gruczoł docelowy
    text: Tarczyca albo kora nadnerczy. Wydziela hormon końcowy – tyroksynę albo kortyzol.
  - id: krew
    name: Krew i komórki ciała
    text: Hormon końcowy krąży z krwią i działa na komórki całego ciała. Jego poziom we krwi wyczuwają podwzgórze i przysadka.
  - id: hamowanie
    name: Hamowanie zwrotne
    text: 'Hormon końcowy hamuje podwzgórze i przysadkę. To **sprzężenie zwrotne ujemne**: skutek osłabia własną przyczynę.'
  - id: wykres
    name: Wykres w czasie
    text: Linia ciągła to hormon końcowy, przerywana – hormon przysadki. Jasnozielony pas oznacza normę.
controls:
  - id: os
    label: Oś
    type: choice
    value: tarczyca
    options: [{ value: tarczyca, label: tarczyca }, { value: nadnercza, label: nadnercza }]
  - { id: bodziec, label: Zimno lub stres, type: toggle, value: false }
  - { id: hamowanie, label: Hamowanie zwrotne, type: toggle, value: true }
  - { id: sprawnosc, label: Sprawność gruczołu, type: slider, min: 20, max: 100, step: 5, value: 100, unit: "%" }
```

```steps
title: Jak działa oś podwzgórze – przysadka – tarczyca?
steps:
  - icon: 🧠
    title: 1. Podwzgórze wykrywa niski poziom hormonów tarczycy
    text: Podwzgórze (część mózgu pełniąca rolę „termostatu”) sprawdza stężenie hormonów tarczycy we krwi. Gdy jest ich za mało, wysyła sygnał chemiczny (hormon uwalniający TRH) do sąsiedniej **przysadki mózgowej**.
  - icon: 📡
    title: 2. Przysadka wysyła polecenie do tarczycy
    text: Przysadka mózgowa uwalnia do krwi hormon **TSH** (tyreotropinę), który dociera z krwią do tarczycy i pobudza ją do intensywnej pracy.
  - icon: 🦋
    title: 3. Tarczyca zwiększa produkcję swoich hormonów
    text: Tarczyca uwalnia do krwi swoje hormony (głównie tyroksynę), które regulują tempo metabolizmu w komórkach całego ciała. Ich stężenie we krwi rośnie.
  - icon: 🛑
    title: 4. Nadmiar sam hamuje źródło sygnału
    text: Kiedy stężenie hormonów tarczycy osiągnie właściwy poziom, same te hormony docierają z krwią do podwzgórza i przysadki, **hamując** wydzielanie TRH oraz TSH. Tarczyca zwalnia pracę i poziom hormonów pozostaje stabilny.
done: Termostat w praktyce!
```

Dokładnie taki sam schemat rządzi wydzielaniem **kortyzolu** z kory nadnerczy (podwzgórze pobudza przysadkę, przysadka wydziela hormon ACTH, kora nadnerczy produkuje kortyzol, a wysoki poziom kortyzolu zwrotnie hamuje podwzgórze i przysadkę). Gdy stężenie kortyzolu pozostaje jednak przewlekle podwyższone z powodu długotrwałego stresu, ta delikatna równowaga ulega rozregulowaniu, co osłabia odporność, sen i koncentrację.

## Uporządkuj, dopasuj i sprawdź się

```order
task: Ułóż etapy przekazywania sygnału przez synapsę chemiczną we właściwej kolejności.
items:
  - Impuls elektryczny dociera do zakończenia aksonu pierwszego neuronu.
  - Z pęcherzyków synaptycznych uwalniane są neuroprzekaźniki do szczeliny synaptycznej.
  - Cząsteczki neuroprzekaźnika łączą się ze swoistymi receptorami na błonie kolejnego neuronu.
  - W kolejnym neuronie powstaje nowy impuls nerwowy (albo sygnał zostaje wyhamowany).
  - Neuroprzekaźnik zostaje rozłożony lub wchłonięty z powrotem, oczyszczając szczelinę.
```

```match
title: Połącz pojęcie z jego rolą w organizmie
pairs:
  - { left: 'neuroprzekaźnik', right: 'cząsteczka chemiczna przenosząca sygnał przez szczelinę synaptyczną' }
  - { left: 'plastyczność synaptyczna', right: 'wzmacnianie często używanych połączeń między neuronami podczas uczenia się' }
  - { left: 'dopamina w układzie nagrody', right: 'sygnał motywacji i uczenia się nawyków, rozregulowywany w uzależnieniach' }
  - { left: 'sprzężenie zwrotne ujemne', right: 'mechanizm, w którym wysoki poziom końcowego hormonu hamuje dalsze pobudzanie gruczołu' }
```

```reveal
title: 'Zadanie diagnostyczne: Co pokazuje wynik badania krwi?'
prompt: 'U pacjenta badania krwi wykazały bardzo **wysoki** poziom hormonu przysadki (TSH) oraz jednocześnie bardzo **niski** poziom hormonów tarczycy. Który narząd prawdopodobnie przestał prawidłowo pracować: przysadka mózgowa czy sama tarczyca? Uzasadnij odpowiedź, odwołując się do sprzężenia zwrotnego ujemnego.'
hint: 'Zastanów się, dlaczego przysadka wysyła coraz silniejszy sygnał pobudzający (wysokie TSH), skoro we krwi brakuje hormonów tarczycy.'
answer: 'Problem leży najprawdopodobniej w samej **tarczycy** (jest to typowy obraz jej niedoczynności). Przysadka mózgowa działa prawidłowo: widzi, że we krwi brakuje hormonów tarczycy, więc nie dostaje sygnału hamującego i wysyła coraz więcej TSH, próbując „pogonić” tarczycę do pracy. Mimo tego silnego sygnału uszkodzona lub osłabiona tarczyca nie potrafi wyprodukować wystarczającej ilości własnych hormonów.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Jaką rolę odgrywają neuroprzekaźniki w synapsie chemicznej?
    options:
      - text: Przenoszą sygnał przez szczelinę synaptyczną i łączą się z receptorami na błonie kolejnej komórki.
        correct: true
      - text: Stanowią trwałe rusztowanie, które na stałe skleja ze sobą dwa sąsiednie neurony.
        feedback: Między neuronami w synapsie chemicznej pozostaje szczelina, a neuroprzekaźniki są po przekazaniu sygnału szybko usuwane.
      - text: Są transportowane z krwią z mózgu do tarczycy.
        feedback: Sygnały przenoszone przez krew do odległych narządów to hormony, a nie neuroprzekaźniki w synapsie.
  - question: Dlaczego w uzależnieniu organizm z czasem wymaga coraz silniejszych bodźców lub większych dawek substancji, aby uzyskać ten sam efekt?
    options:
      - text: Ponieważ w reakcji na gwałtowne, powtarzające się wyrzuty dopaminy mózg zmniejsza wrażliwość układu nagrody (m.in. ogranicza liczbę receptorów).
        correct: true
      - text: Ponieważ mózg przestaje w ogóle produkować jakiekolwiek neurony.
      - text: Ponieważ układ nagrody działa na zasadzie sprzężenia zwrotnego z tarczycą.
  - question: Na czym polega sprzężenie zwrotne ujemne w regulacji poziomu kortyzolu?
    options:
      - text: Wysokie stężenie kortyzolu we krwi hamuje podwzgórze i przysadkę, co ogranicza dalsze pobudzanie kory nadnerczy.
        correct: true
      - text: Im więcej kortyzolu jest we krwi, tym silniej przysadka pobudza nadnercza do produkcji jeszcze większej jego ilości.
        feedback: Takie napędzanie samego siebie to sprzężenie dodatnie, które prowadzi do gwałtownego wzrostu, a nie stabilizacji.
      - text: Kora nadnerczy produkuje kortyzol ze stałą szybkością, niezależnie od sygnałów z mózgu.
  - question: Na czym fizycznie polega utrwalanie nowej umiejętności (np. gry na instrumencie lub rozwiązywania zadań) na poziomie neuronów?
    options:
      - text: Na wzmacnianiu i przebudowie połączeń synaptycznych pomiędzy często współpracującymi neuronami.
        correct: true
      - text: Na całkowitym zaniku szczelin synaptycznych w korze mózgowej.
      - text: Na zamianie neuroprzekaźników na hormony tarczycy.
```

## Podsumowanie

- W **synapsie chemicznej** impuls elektryczny uruchamia wyrzut **neuroprzekaźników**, które po przejściu przez szczelinę łączą się z receptorami kolejnej komórki.
- **Uczenie się** opiera się na plastyczności synaptycznej: regularnie powtarzane ścieżki aktywności wzmacniają połączenia między neuronami.
- **Układ nagrody** (z kluczową rolą dopaminy) wspiera motywację i budowanie nawyków, ale nienaturalnie silne bodźce potrafią go rozregulować, prowadząc do wzrostu tolerancji i uzależnienia.
- **Sprzężenie zwrotne ujemne** działa jak biologiczny termostat: wysoki poziom hormonów tarczycy lub kortyzolu hamuje podwzgórze i przysadkę mózgową, utrzymując stężenie hormonów we właściwych granicach.
