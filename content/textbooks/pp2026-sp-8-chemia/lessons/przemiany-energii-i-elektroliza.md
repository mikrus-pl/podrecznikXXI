---
title: "Przemiany energii: od elektrowni do elektrolizy wody"
requirements: ["6.11"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i podasz przykłady sześciu form energii: chemicznej, cieplnej, mechanicznej, elektrycznej, jądrowej i świetlnej,'
  - 'zapiszesz i wyjaśnisz łańcuch przemian energii w elektrowni węglowej, elektrowni jądrowej, farmie wiatrowej i farmie fotowoltaicznej,'
  - 'wyjaśnisz, na czym polega elektroliza wody i jaka przemiana energii w niej zachodzi,'
  - 'porównasz różne sposoby wytwarzania prądu pod względem liczby etapów przemian, obecności turbiny oraz wpływu na klimat.'
keywords: [energia, przemiany energii, elektrownia węglowa, elektrownia jądrowa, farma wiatrowa, fotowoltaika, elektroliza wody, turbina, generator]
---

## Skąd bierze się energia w gniazdku?

Podłączasz ładowarkę do gniazdka w ścianie, włączasz lampkę na biurku albo gotujesz wodę w czajniku elektrycznym. Mówimy potocznie, że „zużywamy prąd”. W fizyce i chemii to określenie kryje jednak pewną pułapkę: **energii nie da się ani stworzyć z niczego, ani zniszczyć**.

Energia zachowuje się trochę jak pieniądze wymieniane w kantorach na kolejne waluty – potrafi zmieniać postać, ale jej łączna ilość w układzie nie ginie. Prąd, który właśnie ładuje Twój telefon, kilka sekund wcześniej mógł być ruchem obrotowym wielkiej turbiny, chwilkę wcześniej pędem wiatru albo gorącą parą wodną, a jeszcze wcześniej energią uwięzioną w wiązaniach chemicznych węgla lub w promieniach Słońca. W tej lekcji prześledzimy dokładnie te łańcuchy przemian – a na koniec sprawdzimy, jak za pomocą prądu „zamknąć” energię z powrotem w cząsteczkach chemicznych.

## Sześć twarzy energii

Zanim wejdziemy do elektrowni, uporządkujmy sześć form energii, z którymi spotykamy się w chemii i energetyce.

| Forma energii | Skąd się bierze? (intuicja) | Codzienny lub techniczny przykład |
| --- | --- | --- |
| **energia chemiczna** | Zmagazynowana w wiązaniach między atomami w substancjach; uwalnia się lub pochłania podczas reakcji chemicznych. | węgiel, benzyna, żywność, akumulator, wodór ($\text{H}_2$) |
| **energia cieplna** | Związana z chaotycznym ruchem atomów i cząsteczek – im wyższa temperatura, tym szybszy ruch drobin. | gorąca woda w kotle, rozgrzana para wodna pod ciśnieniem, ognisko |
| **energia mechaniczna** | Energia ruchu (kinetyczna) lub położenia i sprężystości (potencjalna). | podmuch wiatru, płynąca rzeka, obracająca się turbina, jadący rower |
| **energia elektryczna** | Energia przenoszona przez uporządkowany ruch ładunków elektrycznych (prąd elektryczny). | prąd płynący w sieci energetycznej i w domowych urządzeniach |
| **energia jądrowa** | Ogromna energia uwięziona wewnątrz jąder atomowych; uwalnia się np. podczas rozszczepienia jąder uranu. | paliwo w reaktorze elektrowni jądrowej (atomowej) |
| **energia świetlna (promieniowania)** | Energia niesiona przez światło i inne fale elektromagnetyczne. | promieniowanie słoneczne padające na Ziemię |

```callout
kind: zapamietaj
title: Zasada zachowania energii i „straty” cieplne
text: 'Energia nigdy nie znika – zmienia jedynie swoją formę. W praktyce jednak niemal każda przemiana (tarcie w maszynach, opór przewodów, chłodzenie pary) powoduje, że część energii ucieka do otoczenia jako rozproszone **ciepło**. Im więcej pośrednich etapów ma elektrownia, tym większa część energii początkowej zamienia się w nieużyteczne ciepło zamiast w prąd.'
```

## Wspólne serce wielu elektrowni: turbina i generator

Większość elektrowni na świecie – zarówno węglowych i gazowych, jak i jądrowych, wodnych czy wiatrowych – kończy swoją pracę w bardzo podobny sposób. Ma na końcu dwa kluczowe urządzenia:

1. **Turbina** – wielki wiatrak albo bęben z dziesiątkami precyzyjnych łopatek. Gdy uderza w nie pędząca para wodna pod wysokim ciśnieniem, płynąca woda albo wiatr, turbina zaczyna się szybko obracać.
2. **Generator (prądnica)** – urządzenie połączone wspólnym wałem z turbiną. Obracające się wewnątrz magnesy (elektromagnesy) i zwoje przewodów zamieniają **energię mechaniczną ruchu obrotowego** w **energię elektryczną**.

Zastanów się teraz: czym różnią się od siebie poszczególne elektrownie? Głównie tym, **skąd biorą energię, żeby zakręcić turbiną** – a jeden rodzaj elektrowni potrafi obejść się nawet bez turbiny!

## Cztery elektrownie – cztery łańcuchy przemian

### 1. Elektrownia węglowa (cieplna)

W elektrowni węglowej spala się węgiel kamienny lub brunatny w ogromnych kotłach. Podczas spalania uwalnia się energia uwięziona w paliwie. Gorące spaliny ogrzewają wodę w rurach i zamieniają ją w **parę wodną o wysokiej temperaturze i wysokim ciśnieniu**. Para uderza w łopatki turbiny parowej, a ta napędza generator.

$$
\text{energia chemiczna} \to \text{energia cieplna} \to \text{energia mechaniczna} \to \text{energia elektryczna}
$$

Zwróć uwagę na długi łańcuch: aż trzy przejścia! Sprawność typowej elektrowni węglowej wynosi zwykle ok. 35–45% (reszta energii ucieka jako ciepło, które częściowo da się wykorzystać w elektrociepłowni do ogrzewania mieszkań). Dodatkowo spalanie węgla emituje $\text{CO}_2$, $\text{SO}_2$ oraz pyły.

### 2. Elektrownia jądrowa (atomowa)

```scene
model: fizyka/reaktor-jadrowy
title: Elektrownia jądrowa – od jądra do gniazdka
caption: 'Schemat bloku z reaktorem wodnym ciśnieniowym – bez zachowania skali. Liczby dotyczą typowego dużego bloku. W elektrowni węglowej w miejscu reaktora stoi kocioł, w którym spala się węgiel – dalsza droga energii (para, turbina, generator) jest taka sama.'
height: 440
params: { widok: elektrownia, moc: 100 }
controls:
  - { id: moc, label: Moc reaktora, type: slider, min: 0, max: 100, step: 10, value: 100, unit: '%' }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Cały blok na jednym rysunku
    text: 'Po lewej reaktor w grubej obudowie, u góry turbina z generatorem, po prawej chłodnia kominowa. Prześledźmy, jak po drodze zmienia się postać energii.'
    state: { moc: 100 }
  - title: 'Reaktor: energia jądrowa → cieplna'
    text: 'W rdzeniu rozszczepiają się jądra uranu. Uwolniona **energia jądrowa** ogrzewa wodę – staje się **energią cieplną**. Nic się tu nie spala, więc nie powstaje $\text{CO}_2$.'
    focus: reaktor
    state: { moc: 100 }
  - title: Ciepło zamienia wodę w parę
    text: 'Gorąca woda z reaktora oddaje ciepło w wytwornicy pary. Powstaje para wodna pod wysokim ciśnieniem.'
    focus: wytwornica
    state: { moc: 100 }
  - title: 'Turbina: cieplna → mechaniczna'
    text: 'Para uderza w łopatki turbiny i wprawia ją w szybki ruch obrotowy – to już **energia mechaniczna**.'
    focus: turbina
    state: { moc: 100 }
  - title: 'Generator: mechaniczna → elektryczna'
    text: 'Wał turbiny obraca generator, który wytwarza **energię elektryczną**. Z ok. $3400\ \text{MW}$ ciepła powstaje ok. $1100\ \text{MW}$ prądu – mniej więcej jedna trzecia.'
    focus: generator
    state: { moc: 100 }
  - title: Reszta ciepła i biały obłok
    text: 'Pozostałe ciepło odbiera woda chłodząca i oddaje je powietrzu w chłodni kominowej. Biały obłok nad chłodnią to **para wodna**, a nie dym.'
    focus: chlodnia
    state: { moc: 100 }
  - title: Twoja kolej
    text: 'Włącz **Odtwarzaj przepływ** i zmniejsz moc reaktora. Co dzieje się z mocą generatora? Zastanów się też, co trzeba by zmienić na tym rysunku, żeby powstała elektrownia węglowa.'
    state: { moc: 100 }
parts:
  - id: reaktor
    name: Reaktor
    text: 'Stalowy zbiornik z prętami paliwowymi. Tu **energia jądrowa** rozszczepianych jąder uranu zamienia się w **energię cieplną** wody.'
  - id: wytwornica
    name: Wytwornica pary
    text: 'Wymiennik ciepła: gorąca woda z reaktora płynie w rurkach i zamienia w parę wodę drugiego obiegu. Obie wody się nie mieszają.'
  - id: turbina
    name: Turbina parowa
    text: 'Para uderza w łopatki i obraca wał: energia cieplna pary zamienia się w **energię mechaniczną**. Tak samo działa turbina w elektrowni węglowej.'
  - id: generator
    name: Generator
    text: 'Zamienia ruch obrotowy wału w **energię elektryczną**. W prąd przechodzi mniej więcej jedna trzecia ciepła z reaktora.'
  - id: skraplacz
    name: Skraplacz
    text: 'Para, która przeszła przez turbinę, oddaje tu ciepło wodzie chłodzącej i znów staje się wodą.'
  - id: chlodnia
    name: Chłodnia kominowa
    text: 'Ogrzana woda chłodząca oddaje ciepło powietrzu. Z komina unosi się wyłącznie para wodna – nie spaliny.'
```

Elektrownia jądrowa na pierwszy rzut oka przypomina węglową – tu też para wodna kręci turbiną parową podłączoną do generatora. Kluczowa różnica kryje się w źródle ciepła! Zamiast spalać węgiel w kotle, w **reaktorze jądrowym** prowadzi się kontrolowane rozszczepienie jąder atomowych (najczęściej izotopu uranu). To reakcja jądrowa, a nie spalanie chemiczne.

$$
\text{energia jądrowa} \to \text{energia cieplna} \to \text{energia mechaniczna} \to \text{energia elektryczna}
$$

Ponieważ w reaktorze nic się nie spala, elektrownia jądrowa **nie emituje dwutlenku węgla ($\text{CO}_2$), $\text{SO}_2$ ani smogu** podczas swojej pracy. Z niewielkiej ilości paliwa jądrowego uzyskuje się kolosalną ilość energii, a elektrownia pracuje stabilnie niezależnie od pogody. Wyzwaniem pozostają natomiast wysokie koszty budowy oraz bezpieczne składowanie wypalonego paliwa jądrowego.

```callout
kind: ciekawostka
title: Co unosi się nad chłodniami kominowymi elektrowni jądrowej?
text: 'Na zdjęciach elektrowni jądrowych często widać wielkie, białe obłoki wydobywające się z szerokich, zwężających się w środku wież. Wiele osób myśli, że to dym albo radioaktywne spaliny. W rzeczywistości to **chłodnie kominowe**, z których unosi się zwykła, czysta **para wodna** – powstaje podczas schładzania wody krążącej w zewnętrznym obiegu chłodzącym!'
```

### 3. Farma wiatrowa

Wiatrak energetyczny nie potrzebuje żadnego paliwa ani kotła z parą. Poruszające się powietrze (wiatr) niesie już gotową **energię mechaniczną** (energię kinetyczną). Uderza w ogromne łopaty wirnika, wprawiając go w ruch obrotowy, a generator ukryty w gondoli na szczycie wieży zamienia ten ruch w prąd.

$$
\text{energia mechaniczna (wiatru)} \to \text{energia mechaniczna (wirnika)} \to \text{energia elektryczna}
$$

Brak etapu spalania i pary oznacza brak emisji $\text{CO}_2$ i brak zanieczyszczeń powietrza podczas wytwarzania prądu. Ograniczeniem jest zależność od pogody – wiatr nie wieje zawsze z tą samą siłą.

### 4. Farma fotowoltaiczna (panele słoneczne)

Panele fotowoltaiczne to prawdziwa rewolucja w energetyce. Nie ma tu kotła, nie ma pary, nie ma turbiny ani żadnej obracającej się części! Gdy światło słoneczne pada na półprzewodnikowe ogniwa (najczęściej krzemowe), wybija elektrony i wprawia je w uporządkowany ruch – powstaje prąd stały, który falownik zamienia na prąd sieciowy.

$$
\text{energia świetlna (promieniowania)} \to \text{energia elektryczna}
$$

To **najkrótszy, jednoetapowy łańcuch przemiany**! Podobnie jak wiatr, fotowoltaika nie emituje spalin podczas pracy, ale zależy od pory dnia i zachmurzenia – w nocy i w pochmurne zimowe dni produkuje mało lub wcale nie produkuje prądu.

## A gdyby odwrócić kierunek? Elektroliza wody!

```scene
model: fizyka/zrodla-energii
title: Doba w sieci – nadwyżka i luka
caption: 'Biała linia to zapotrzebowanie na prąd, pola pod nią – produkcja: stała moc elektrowni jądrowej, wiatr i słońce. Widok jest jakościowy – kształty krzywych są umowne, a oś mocy nie ma liczb.'
height: 440
params: { widok: doba, magazyn: false }
controls:
  - id: pora
    label: Pora roku
    type: choice
    options: [{ value: lato, label: lato }, { value: zima, label: zima }]
    value: lato
  - { id: wieje, label: Wieje wiatr, type: toggle, value: true }
steps:
  - title: Zapotrzebowanie w ciągu doby
    text: 'Biała linia pokazuje, ile prądu pobierają odbiorcy o każdej godzinie. Pola pod nią mówią, skąd ten prąd pochodzi.'
    focus: zapotrzebowanie
    state: { widok: doba, pora: lato, wieje: true, magazyn: false }
  - title: Słoneczne, wietrzne lato
    text: 'Latem w środku dnia panele i wiatraki dają **więcej prądu, niż potrzeba**. Nadwyżka – zakreskowane pole nad białą linią – na razie się marnuje.'
    focus: nadwyzka
    state: { pora: lato, wieje: true, magazyn: false }
  - title: Bezwietrzna zima
    text: 'Zimą słońce świeci krótko i słabo, a w mroźny wyż wiatr ustaje. Teraz prądu **brakuje** – zakreskowane pole pod białą linią to luka.'
    focus: luka
    state: { pora: zima, wieje: false, magazyn: false }
  - title: Źródło niezależne od pogody
    text: 'Elektrownia jądrowa daje stałą moc w dzień i w nocy. Wiatr i słońce się zmieniają – dlatego tak ważne jest pytanie, jak przechować letnią nadwyżkę na gorsze dni.'
    focus: baza
    state: { pora: zima, wieje: false, magazyn: false }
  - title: Twoja kolej
    text: 'Przełączaj porę roku i wiatr. Kiedy powstaje nadwyżka prądu, a kiedy luka?'
    state: { pora: lato, wieje: true, magazyn: false }
parts:
  - id: zapotrzebowanie
    name: Zapotrzebowanie
    text: 'Ile prądu pobierają w danej chwili wszyscy odbiorcy. W każdej sekundzie produkcja musi mu dorównać.'
  - id: baza
    name: Elektrownia jądrowa
    text: 'Daje stałą moc, niezależnie od pogody i pory dnia.'
  - id: wiatr
    name: Farma wiatrowa
    text: 'Produkuje tylko wtedy, gdy wieje – raz dużo, raz wcale.'
  - id: slonce
    name: Farma fotowoltaiczna
    text: 'Produkuje tylko w dzień; zimą krótko i niewiele.'
  - id: nadwyzka
    name: Nadwyżka
    text: 'Prąd, którego w tej chwili nikt nie potrzebuje. Można by go zmagazynować – na przykład w wodorze.'
  - id: luka
    name: Luka
    text: 'Prądu jest za mało. Musi ją pokryć źródło niezależne od pogody albo zapas zgromadzony wcześniej.'
```

Skoro wiatr i Słońce raz dają bardzo dużo prądu (np. w słoneczne, wietrzne popołudnie w maju), a innym razem znacznie mniej (np. w bezwietrzną zimową noc), pojawia się świetne pytanie: **jak zmagazynować nadwyżkę energii elektrycznej w postaci paliwa chemicznego?**

```scene
model: chemia/elektroliza-i-wodor
title: Elektroliza wody – prąd rozkłada wodę
caption: 'Model aparatu do elektrolizy (aparatu Hofmanna): woda z odrobiną elektrolitu i zasilacz prądu stałego. Kulki w rurkach to umowny model drobin – naprawdę cząsteczek jest niewyobrażalnie wiele.'
height: 460
params: { widok: elektroliza, energia: true }
controls:
  - { id: drobiny, label: Pokaż drobiny, type: toggle, value: true }
steps:
  - title: Woda i dwie elektrody
    text: 'Trzy połączone rurki wypełnia woda z odrobiną elektrolitu. Na dole bocznych rurek są elektrody podłączone do zasilacza **prądu stałego**.'
    state: { etap: start }
  - title: Włącz prąd
    text: 'Kliknij **Włącz prąd**. Na elektrodach pojawiają się pęcherzyki gazu. Gaz zbiera się u góry rurek i wypycha wodę do środkowego zbiornika. Tym samym przyciskiem prąd wyłączysz.'
    state: { etap: start }
  - title: 'Przy katodzie (−) – wodór'
    text: 'Przy elektrodzie połączonej z biegunem ujemnym zbiera się **wodór** ($\text{H}_2$).'
    focus: wodor
    state: { etap: praca }
  - title: 'Przy anodzie (+) – tlen'
    text: 'Przy elektrodzie połączonej z biegunem dodatnim zbiera się **tlen** ($\text{O}_2$). Woda rozłożyła się na dwa gazy.'
    focus: tlen
    state: { etap: praca }
  - title: Prąd zamknięty w cząsteczkach
    text: 'Zasilacz dostarczył **energię elektryczną**. Teraz jest ona zmagazynowana jako **energia chemiczna** wodoru i tlenu – i można ją odzyskać później.'
    state: { etap: koniec }
parts:
  - id: katoda
    name: 'Katoda (−)'
    text: 'Elektroda połączona z ujemnym biegunem zasilacza. Wydziela się przy niej wodór.'
  - id: anoda
    name: 'Anoda (+)'
    text: 'Elektroda połączona z dodatnim biegunem zasilacza. Wydziela się przy niej tlen.'
  - id: wodor
    name: Wodór
    text: 'Bezbarwny gaz zbierający się w lewej rurce. Podziałka pokazuje jego objętość w $\text{cm}^3$.'
  - id: tlen
    name: Tlen
    text: 'Bezbarwny gaz zbierający się w prawej rurce.'
  - id: zasilacz
    name: Zasilacz prądu stałego
    text: 'Źródło **energii elektrycznej**. Bez prądu woda się nie rozkłada.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Pod wpływem prądu z 2 cząsteczek wody powstają 2 cząsteczki wodoru i 1 cząsteczka tlenu.'
```

Odpowiedzią chemii jest **elektroliza wody**. Jeśli do wody (z niewielkim dodatkiem substancji ułatwiającej przewodzenie prądu, np. odrobiny kwasu lub soli) zanurzymy dwie elektrody i podłączymy je do źródła prądu stałego, woda zaczyna się rozkładać na dwa gazy: **wodór** ($\text{H}_2$) i **tlen** ($\text{O}_2$).

$$
\text{energia elektryczna} \to \text{energia chemiczna}
$$

```callout
kind: definicja
title: Elektroliza
text: '**Elektroliza** to rozkład związku chemicznego zachodzący pod wpływem przepływu prądu elektrycznego stałego. Podczas elektrolizy wody **energia elektryczna** zamienia się w **energię chemiczną** zmagazynowaną w cząsteczkach powstałego wodoru ($\text{H}_2$) i tlenu ($\text{O}_2$).'
```

Zauważ, jak pięknie domyka się krąg energii! W elektrowni węglowej energia chemiczna paliwa zamienia się (przez ciepło i ruch) w prąd. Podczas elektrolizy robimy coś dokładnie odwrotnego: **zamieniamy prąd w energię chemiczną** czystego paliwa wodorowego, które możemy przechować i wykorzystać później – w pochmurny lub bezwietrzny dzień.

```steps
title: Jak nadwyżka słońca staje się energią chemiczną?
steps:
  - icon: ☀️
    title: 1. Energia świetlna w panele
    text: 'W słoneczne południe farma fotowoltaiczna zamienia energię świetlną bezpośrednio w energię elektryczną – często w ilości większej, niż w danej chwili zużywa miasto.'
  - icon: ⚡
    title: 2. Zasilenie elektrolizera
    text: 'Nadmiar prądu elektrycznego trafia do urządzenia zwanego **elektrolizerem**, wypełnionego wodą z niewielkim dodatkiem elektrolitu.'
  - icon: 🫧
    title: 3. Rozkład wody na gazy
    text: 'Prąd rozbija cząsteczki wody ($\text{H}_2\text{O}$). Na jednej elektrodzie wydzielają się bąbelki wodoru ($\text{H}_2$), a na drugiej bąbelki tlenu ($\text{O}_2$).'
  - icon: 🔋
    title: 4. Energia zmagazynowana w wiązaniach
    text: 'Energia elektryczna zmieniła postać – teraz jest bezpiecznie zapisana jako **energia chemiczna** w gazowym wodorze, gotowa do użycia, gdy zajdzie Słońce.'
done: Porównaj wszystkie procesy w tabeli
```

## Wielkie porównanie pięciu obiektów i procesów

| Obiekt lub proces | Energia początkowa | Kolejne przemiany energii | Czy używa turbiny? | Emisja CO₂ w trakcie pracy |
| --- | --- | --- | --- | --- |
| **Elektrownia węglowa** | chemiczna (węgiel) | chemiczna $\to$ cieplna $\to$ mechaniczna $\to$ elektryczna | tak (parowa) | bardzo duża |
| **Elektrownia jądrowa** | jądrowa (uran) | jądrowa $\to$ cieplna $\to$ mechaniczna $\to$ elektryczna | tak (parowa) | brak (przy pracy reaktora) |
| **Farma wiatrowa** | mechaniczna (wiatr) | mechaniczna (wiatr) $\to$ mechaniczna (wirnik) $\to$ elektryczna | tak (wiatrowa) | brak |
| **Farma fotowoltaiczna** | świetlna (Słońce) | świetlna $\to$ elektryczna | **nie** | brak |
| **Elektroliza wody** | elektryczna (prąd) | elektryczna $\to$ chemiczna (wodór i tlen) | **nie** | brak (jeśli prąd pochodzi z OZE lub atomu) |

## Poćwicz rozpoznawanie przemian energii

```match
title: Dopasuj obiekt lub proces do właściwego łańcucha przemian energii
pairs:
  - { left: 'elektrownia węglowa', right: 'chemiczna → cieplna → mechaniczna → elektryczna' }
  - { left: 'elektrownia jądrowa', right: 'jądrowa → cieplna → mechaniczna → elektryczna' }
  - { left: 'farma wiatrowa', right: 'mechaniczna (wiatru) → mechaniczna (wirnika) → elektryczna' }
  - { left: 'farma fotowoltaiczna', right: 'świetlna → bezpośrednio elektryczna' }
  - { left: 'elektroliza wody', right: 'elektryczna → chemiczna (w cząsteczkach wodoru i tlenu)' }
```

```order
task: Ułóż etapy przemian energii w elektrowni węglowej we właściwej kolejności – od paliwa do prądu w sieci.
items:
  - Energia chemiczna zmagazynowana w węglu kamiennym
  - Energia cieplna gorących spalin i pary wodnej pod ciśnieniem
  - Energia mechaniczna szybko obracającej się turbiny parowej
  - Energia elektryczna wytworzona w generatorze i wysłana liniami przesyłowymi
```

```reveal
title: Zadanie 1 – elektrownia jądrowa czy farma fotowoltaiczna?
prompt: 'Porównaj elektrownię jądrową i farmę fotowoltaiczną pod trzema względami: a) źródło energii początkowej, b) liczba etapów przemian i obecność turbiny, c) zależność od pogody i emisja $\text{CO}_2$ podczas pracy.'
hint: 'Spójrz na tabelę porównawczą – oba rozwiązania nie spalają węgla, ale różnią się budową i stabilnością dostaw.'
answer: 'a) Elektrownia jądrowa wykorzystuje **energię jądrową** (rozszczepienie jąder atomowych), a farma fotowoltaiczna – **energię świetlną** Słońca. b) W elektrowni jądrowej zachodzą trzy przemiany (jądrowa $\to$ cieplna $\to$ mechaniczna $\to$ elektryczna) i potrzebna jest **turbina parowa oraz generator**; panele fotowoltaiczne zamieniają światło w prąd **bezpośrednio w jednym kroku, bez turbiny**. c) Oba obiekty **nie emitują $\text{CO}_2$** podczas pracy, lecz fotowoltaika zależy od nasłonecznienia i pory doby, a elektrownia jądrowa dostarcza prąd ciągle, niezależnie od pogody.'
```

```reveal
title: Zadanie 2 – czysta woda w elektrolizerze
prompt: 'Podczas szkolnego pokazu elektrolizy wody nauczyciel dodał do wody destylowanej niewielką ilość substancji przewodzącej (elektrolitu) przed włączeniem zasilacza. Wyjaśnij, po co ten dodatek, oraz nazwij przemianę energii zachodzącą po włączeniu prądu.'
hint: 'Przypomnij sobie, czy czysta, pozbawiona jonów woda dobrze przewodzi prąd elektryczny.'
answer: 'Czysta woda destylowana prawie nie zawiera swobodnych jonów, więc niezwykle słabo przewodzi prąd elektryczny – bez dodatku elektrolitu elektroliza praktycznie by nie zachodziła. Po dodaniu odrobiny elektrolitu prąd płynie swobodnie, a w elektrolizerze **energia elektryczna zamienia się w energię chemiczną** (zmagazynowaną w powstającym wodorze i tlenie).'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę: przemiany energii i elektroliza'
questions:
  - question: Który zapis poprawnie przedstawia łańcuch przemian energii w elektrowni węglowej?
    options:
      - text: 'energia chemiczna → energia cieplna → energia mechaniczna → energia elektryczna'
        correct: true
      - text: 'energia cieplna → energia chemiczna → energia elektryczna'
        feedback: Węgiel przed spaleniem magazynuje energię chemiczną, która dopiero w kotle zmienia się w cieplną, potem w mechaniczną turbiny, a na końcu w elektryczną.
      - text: 'energia jądrowa → energia cieplna → energia mechaniczna → energia elektryczna'
        feedback: To łańcuch dla elektrowni jądrowej, a nie węglowej!
      - text: 'energia chemiczna → bezpośrednio energia elektryczna'
        feedback: Elektrownia węglowa nie zamienia węgla bezpośrednio w prąd – po drodze potrzebuje pary (ciepło) i turbiny (ruch).
  - question: Które z wymienionych urządzeń wytwarza energię elektryczną BEZ użycia obracającej się turbiny?
    options:
      - text: Farma fotowoltaiczna (panele słoneczne)
        correct: true
      - text: Elektrownia jądrowa
        feedback: W elektrowni jądrowej ciepło z reaktora wytwarza parę, która napędza turbinę parową.
      - text: Farma wiatrowa
        feedback: Wiatrak energetyczny to właśnie turbina wiatrowa z obracającym się wirnikiem!
      - text: Elektrownia węglowa
        feedback: W elektrowni węglowej gorąca para wodna obraca łopatki turbiny parowej.
    explanation: Panele fotowoltaiczne zamieniają energię świetlną bezpośrednio w energię elektryczną w półprzewodniku – nie ma w nich żadnych ruchomych turbin.
  - question: Jaka przemiana energii zachodzi podczas elektrolizy wody?
    options:
      - text: 'energia elektryczna → energia chemiczna'
        correct: true
      - text: 'energia chemiczna → energia elektryczna'
        feedback: Taki kierunek zachodzi w baterii albo ogniwie paliwowym. W elektrolizie dostarczamy prąd, żeby rozłożyć wodę i zmagazynować energię w wodorze i tlenie.
      - text: 'energia cieplna → energia świetlna'
        feedback: Elektroliza polega na rozkładzie związku chemicznego pod wpływem prądu elektrycznego.
      - text: 'energia mechaniczna → energia jądrowa'
        feedback: W elektrolizie wody nie zachodzą żadne przemiany jądrowe – zmieniają się wyłącznie wiązania chemiczne.
  - question: Czym przede wszystkim różni się elektrownia jądrowa od elektrowni węglowej?
    options:
      - text: Źródłem ciepła jest reakcja rozszczepienia jąder atomowych zamiast spalania węgla, więc reaktor nie emituje dwutlenku węgla.
        correct: true
      - text: Elektrownia jądrowa nie potrzebuje w ogóle pary wodnej ani generatora prądu.
        feedback: Większość elektrowni jądrowych wykorzystuje parę wodną, turbinę parową i generator bardzo podobnie jak elektrownie węglowe.
      - text: Elektrownia jądrowa działa wyłącznie wtedy, gdy świeci Słońce.
        feedback: Praca reaktora jądrowego nie zależy od pogody – to jedna z jej najważniejszych cech.
      - text: Elektrownia jądrowa emituje więcej tlenku siarki(IV) niż elektrownia węglowa.
        feedback: W elektrowni jądrowej nie zachodzi spalanie paliw kopalnych, więc nie powstają spaliny takie jak $\text{CO}_2$ ani $\text{SO}_2$.
  - question: Dlaczego białe obłoki unoszące się nad chłodniami kominowymi elektrowni jądrowej nie zwiększają efektu cieplarnianego tak jak dym z komina elektrowni węglowej?
    options:
      - text: Ponieważ z chłodni kominowej ulatuje zwykła para wodna z obiegu chłodzenia, a nie spaliny zawierające $\text{CO}_2$.
        correct: true
      - text: Ponieważ chłodnia kominowa wypuszcza czysty tlen i azot z powietrza.
        feedback: Widoczny biały obłok to skraplająca się para wodna z systemu chłodzenia elektrowni.
      - text: Ponieważ w elektrowni jądrowej paliwo spala się bez wydzielania jakichkolwiek gazów.
        feedback: W elektrowni jądrowej paliwo w ogóle się nie spala – zachodzi tam reakcja jądrowa, a biały obłok to para wodna z chłodzenia.
      - text: Ponieważ dym z elektrowni jądrowej jest cięższy od powietrza i opada na ziemię.
        feedback: Z chłodni kominowej nie wydobywa się dym ze spalania, tylko para wodna.
```

## Podsumowanie

- Energia nie ginie i nie powstaje z niczego – zmienia jedynie postać między formami: **chemiczną, cieplną, mechaniczną, elektryczną, jądrową i świetlną**.
- W **elektrowni węglowej** energia chemiczna paliwa przechodzi kolejno w cieplną, mechaniczną (turbina) i elektryczną (generator); w **elektrowni jądrowej** pierwszym ogniwem jest energia jądrowa (bez spalania i bez emisji $\text{CO}_2$).
- **Farma wiatrowa** zamienia energię mechaniczną wiatru na ruch wirnika i prąd, a **farma fotowoltaiczna** przekształca energię świetlną **bezpośrednio** w elektryczną – bez żadnych ruchomych turbin.
- **Elektroliza wody** odwraca kierunek przemian: zamienia **energię elektryczną w energię chemiczną**, magazynując ją w cząsteczkach wodoru ($\text{H}_2$) i tlenu ($\text{O}_2$).
