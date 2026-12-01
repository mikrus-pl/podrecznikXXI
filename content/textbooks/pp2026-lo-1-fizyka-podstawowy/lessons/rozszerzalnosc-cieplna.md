---
title: Rozszerzalność cieplna ciał stałych, cieczy i gazów
requirements: ["V.1", "V.6.b"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego ciała po ogrzaniu zwiększają rozmiary,
  - obliczysz wydłużenie pręta ze wzoru na rozszerzalność liniową,
  - porównasz rozszerzalność objętościową cieczy i gazów,
  - przeprowadzisz pokaz rozszerzalności ciał stałych i podasz jej skutki w technice.
keywords: [rozszerzalność cieplna, rozszerzalność liniowa, rozszerzalność objętościowa, współczynnik rozszerzalności liniowej, bimetal, dylatacja, pierścień Gravesande'a]
---

## Szczeliny w moście

Na wjeździe na duży most w jezdni widać metalowy „grzebień” – dwa rzędy stalowych zębów, które zachodzą na siebie. To **dylatacja**, czyli celowo zostawiona przerwa. Latem zęby wchodzą głębiej, zimą się rozsuwają.

Stalowy most o długości $300\ \text{m}$ jest latem dłuższy niż zimą o około $20\ \text{cm}$. Gdyby nie miał gdzie się wydłużyć, w upale wygiąłby się albo naparł z ogromną siłą na przyczółki. Skąd ta zmiana długości?

## Dlaczego ciała rosną w cieple?

Zacznij od metalowego pręta. Jeden koniec jest unieruchomiony, a drugi dotyka czujnika zegarowego – przyrządu, który mierzy przesunięcia z dokładnością do setnej części milimetra.

```scene
model: fizyka/rozszerzalnosc-cieplna
title: Pręt na czujniku zegarowym
caption: 'Pręt ma 50 cm długości w 20 °C. Okienko pokazuje atomy metalu w ogromnym powiększeniu; przyrost odstępu między nimi jest na rysunku przesadzony 25 razy.'
height: 440
params: { tryb: pret }
controls:
  - { id: temperatura, label: Temperatura pręta, type: slider, min: 20, max: 320, step: 20, value: 20, unit: "°C" }
  - id: material
    label: Materiał
    type: choice
    value: stal
    options:
      - { value: stal, label: stal }
      - { value: aluminium, label: aluminium }
      - { value: miedz, label: miedź }
      - { value: inwar, label: inwar }
steps:
  - title: Zimny pręt
    text: 'Stalowy pręt ma $20\ ^\circ\text{C}$. Wskazówka czujnika stoi na zerze. W okienku atomy metalu drgają wokół swoich miejsc – tak jest zawsze, także w zimnym ciele.'
    focus: czujnik
    state: { tryb: pret, material: stal, temperatura: 20, atomy: true }
  - title: Grzejemy pręt
    text: 'Pręt nagrzał się do $320\ ^\circ\text{C}$. Czujnik pokazuje wydłużenie $1{,}80\ \text{mm}$. Gorący pręt wygląda prawie tak samo jak zimny – po kolorze nie poznasz, że parzy.'
    focus: czujnik
    state: { tryb: pret, material: stal, temperatura: 320, atomy: true }
  - title: Atomy drgają mocniej
    text: 'Wyższa temperatura to szybszy ruch drobin. Atomy drgają z większą amplitudą, a ich **średni odstęp** rośnie. Pręt to długi szereg takich odstępów – gdy rośnie każdy z nich, wydłuża się cały pręt.'
    focus: atomy
    state: { tryb: pret, material: stal, temperatura: 320, atomy: true }
  - title: Aluminium wydłuża się bardziej
    text: 'Pręt aluminiowy o tej samej długości i temperaturze wydłużył się o $3{,}45\ \text{mm}$ – prawie dwa razy bardziej niż stalowy. Każdy materiał rozszerza się w innym stopniu.'
    focus: pret
    state: { tryb: pret, material: aluminium, temperatura: 320, atomy: true }
  - title: Inwar prawie wcale
    text: 'Inwar to stop żelaza z niklem. W tych samych warunkach wydłużył się tylko o $0{,}18\ \text{mm}$. Robi się z niego części precyzyjnych przyrządów i wzorce długości.'
    focus: pret
    state: { tryb: pret, material: inwar, temperatura: 320, atomy: true }
  - title: Twoja kolej
    text: 'Sprawdź, jak wydłużenie zależy od przyrostu temperatury: porównaj wydłużenie stali przy $120\ ^\circ\text{C}$ i przy $220\ ^\circ\text{C}$. Ile razy większy jest przyrost temperatury, a ile razy – wydłużenie?'
    state: { tryb: pret, material: stal, temperatura: 20, atomy: true }
parts:
  - id: pret
    name: Pręt
    text: 'Ma $50\ \text{cm}$ długości w $20\ ^\circ\text{C}$. Lewy koniec jest unieruchomiony, więc całe wydłużenie widać przy prawym końcu.'
  - id: palnik
    name: Palnik
    text: 'Dostarcza ciepła. W modelu przyjmujemy, że cały pręt ma tę samą temperaturę.'
  - id: czujnik
    name: Czujnik zegarowy
    text: 'Duża wskazówka robi jeden obrót na każdy milimetr, a jedna działka to $0{,}01\ \text{mm}$.'
  - id: atomy
    name: Atomy w powiększeniu
    text: 'Atomy drgają wokół swoich miejsc. W wyższej temperaturze drgają mocniej, a średni odstęp między nimi jest większy.'
```

Dlaczego mocniejsze drgania odsuwają atomy od siebie? Dwa sąsiednie atomy nie mogą się zbytnio zbliżyć – przy zbliżeniu bardzo szybko rośnie siła odpychania. Oddalić się mogą łatwiej, bo siła przyciągania rośnie przy oddalaniu powoli. Atom drgający z większą amplitudą odchyla się więc dalej w stronę oddalenia niż w stronę zbliżenia, a jego średnie położenie przesuwa się na zewnątrz.

```callout
kind: definicja
title: Rozszerzalność liniowa ciał stałych
text: |
  Pręt o długości $L_0$ ogrzany o $\Delta T$ wydłuża się o:

  $$
  \Delta L = \alpha \cdot L_0 \cdot \Delta T
  $$

  $\alpha$ to **współczynnik rozszerzalności liniowej**. Mówi, o jaką część swojej długości wydłuża się ciało przy ogrzaniu o $1\ \text{K}$; jego jednostka to $\frac{1}{\text{K}}$. Przyrost temperatury w kelwinach jest taki sam jak w stopniach Celsjusza.
```

| materiał | $\alpha$ w $\frac{1}{\text{K}}$ |
| --- | --- |
| aluminium | $23 \cdot 10^{-6}$ |
| miedź | $17 \cdot 10^{-6}$ |
| stal | $12 \cdot 10^{-6}$ |
| beton | ok. $12 \cdot 10^{-6}$ |
| szkło zwykłe | ok. $9 \cdot 10^{-6}$ |
| szkło żaroodporne | ok. $3 \cdot 10^{-6}$ |
| inwar | ok. $1{,}2 \cdot 10^{-6}$ |

Liczby są bardzo małe: stal wydłuża się o $12$ milionowych części długości na każdy kelwin. Przy długich konstrukcjach i dużych zmianach temperatury robią się z tego jednak centymetry.

```derivation
title: Przykład – szyna kolejowa latem i zimą
task: 'L_0 = 25\ \text{m}, \quad \Delta T = 60\ \text{K}, \quad \alpha = 12 \cdot 10^{-6}\ \tfrac{1}{\text{K}}, \quad \Delta L = \ ?'
idea: 'Stalowa szyna ma zimą $-20\ ^\circ\text{C}$, a latem $40\ ^\circ\text{C}$ – różnica to $60\ \text{K}$. Wystarczy pomnożyć współczynnik, długość i przyrost temperatury.'
steps:
  - eq: '\Delta L = 12 \cdot 10^{-6}\ \tfrac{1}{\text{K}} \cdot 25\ \text{m} \cdot 60\ \text{K}'
    op: 'Mnożymy liczby'
    why: 'Kelwiny się skracają, więc wynik wychodzi w metrach – w tej samej jednostce co długość szyny.'
  - eq: '\Delta L = 18\ 000 \cdot 10^{-6}\ \text{m} = 0{,}018\ \text{m}'
final: '\Delta L = 0{,}018\ \text{m} = 18\ \text{mm}'
result: 'Szyna długości $25\ \text{m}$ jest latem dłuższa niż zimą o $18\ \text{mm}$. Dlatego na starszych torach między szynami zostawiano szczeliny – stąd znany stukot kół pociągu.'
```

## Skutki w technice

Rozszerzalność cieplną trzeba uwzględnić w każdej długiej albo mocno nagrzewanej konstrukcji. Można się przed nią bronić albo ją wykorzystać.

```steps
title: Rozszerzalność w technice
steps:
  - icon: 🌉
    title: Dylatacje
    text: 'Mosty, długie budynki i płyty betonowe dzieli się przerwami. Konstrukcja może się w nich wydłużać i skracać, nie pękając.'
  - icon: 🚆
    title: Tory bezstykowe
    text: 'Dziś szyny spawa się w długie odcinki bez szczelin i mocuje w podkładach, które nie pozwalają im się wydłużyć. W szynie powstają wtedy duże naprężenia. W wyjątkowe upały tor może się wygiąć na bok, dlatego kolej zwalnia wtedy pociągi i sprawdza tory.'
  - icon: ⚡
    title: Przewody na słupach
    text: 'Linie energetyczne wiesza się z zapasem. Latem przewody są dłuższe i zwisają niżej, zimą skracają się i napinają.'
  - icon: 🏗️
    title: Żelbet
    text: 'Stal i beton mają prawie taki sam współczynnik rozszerzalności. Pręty stalowe w betonie wydłużają się razem z nim, więc żelbet nie pęka przy zmianach temperatury.'
  - icon: 🍵
    title: Szklanka i wrzątek
    text: 'Gruba szklanka może pęknąć od wrzątku: wewnętrzna warstwa szybko się nagrzewa i rozszerza, a zewnętrzna jest jeszcze zimna. Naczynia żaroodporne mają kilka razy mniejszy współczynnik rozszerzalności.'
done: Rozumiem
```

Rozszerzalność można też wykorzystać. Dwa paski różnych metali zespolone na całej długości tworzą **bimetal**. Po ogrzaniu jeden pasek wydłuża się bardziej niż drugi, a cały bimetal się wygina.

```scene
model: fizyka/rozszerzalnosc-cieplna
title: Bimetal i termostat
caption: 'Pasek ma 100 mm długości i 1 mm grubości: mosiądz u góry, stal u dołu. Grubość paska jest na rysunku powiększona, ugięcie końca – w skali długości.'
height: 440
params: { tryb: bimetal }
controls:
  - { id: temperatura, label: Temperatura paska, type: slider, min: 20, max: 220, step: 10, value: 20, unit: "°C" }
  - { id: termostat, label: Obwód lampki, type: toggle, value: false }
steps:
  - title: Dwa metale
    text: 'Pasek jest prosty w $20\ ^\circ\text{C}$. Górna warstwa to mosiądz, dolna – stal. Mosiądz ma większy współczynnik rozszerzalności niż stal.'
    focus: mosiadz
    state: { tryb: bimetal, temperatura: 20, termostat: false }
  - title: Pasek się wygina
    text: 'Grzejemy do $220\ ^\circ\text{C}$. Mosiądz wydłużyłby się bardziej niż stal, ale warstwy są zespolone. Pasek wygina się w stronę stali, a mosiądz jest po zewnętrznej, dłuższej stronie łuku. Koniec paska opada o $10{,}5\ \text{mm}$.'
    focus: stal
    state: { tryb: bimetal, temperatura: 220, termostat: false }
  - title: Termostat
    text: 'Koniec zimnego paska dotyka styku – lampka świeci. Podgrzewamy powoli. Przy około $77\ ^\circ\text{C}$ pasek odchyla się od styku i lampka gaśnie. Tak działa termostat w żelazku: wyłącza grzałkę, gdy jest za gorąco, i włącza ją po ostygnięciu.'
    focus: styk
    state: { tryb: bimetal, temperatura: 100, termostat: true }
parts:
  - id: bimetal
    name: Uchwyt
    text: 'Lewy koniec paska jest unieruchomiony, więc wygina się tylko prawa część.'
  - id: mosiadz
    name: Mosiądz
    text: 'Współczynnik rozszerzalności $19 \cdot 10^{-6}\ \frac{1}{\text{K}}$ – wydłuża się bardziej niż stal.'
  - id: stal
    name: Stal
    text: 'Współczynnik rozszerzalności $12 \cdot 10^{-6}\ \frac{1}{\text{K}}$. Po ogrzaniu jest po wewnętrznej stronie łuku.'
  - id: styk
    name: Styk
    text: 'Zamyka obwód lampki, dopóki dotyka go koniec paska.'
  - id: lampka
    name: Lampka
    text: 'Świeci, gdy obwód jest zamknięty. Zamiast lampki w żelazku jest grzałka.'
```

## Ciecze i gazy

Ciecze i gazy nie mają własnego kształtu, więc mówimy o ich **rozszerzalności objętościowej**. Ciecz o objętości $V_0$ ogrzana o $\Delta T$ zwiększa objętość o $\Delta V = \beta \cdot V_0 \cdot \Delta T$, gdzie $\beta$ to współczynnik rozszerzalności objętościowej. Ciała stałe rozszerzają się w ten sam sposób we wszystkich trzech kierunkach, a ich $\beta$ jest około trzy razy większe niż $\alpha$.

Porównaj wodę, alkohol i powietrze w jednakowych kolbach. Każda ma $50\ \text{cm}^3$ i wąską rurkę, w której widać nawet mały przyrost objętości.

```scene
model: fizyka/rozszerzalnosc-cieplna
title: Woda, alkohol i powietrze w ciepłej kąpieli
caption: 'Trzy kolby po 50 cm³ (w 20 °C) z rurkami o przekroju 0,2 cm². W rurce z powietrzem przesuwa się kropla-wskaźnik. Rozszerzalność samego szkła pomijamy – jest wielokrotnie mniejsza.'
height: 440
params: { tryb: ciecz-gaz }
controls:
  - { id: temperatura, label: Temperatura kąpieli, type: slider, min: 20, max: 50, step: 5, value: 20, unit: "°C" }
steps:
  - title: Start w 20 °C
    text: 'Trzy kolby stoją w kąpieli o temperaturze $20\ ^\circ\text{C}$. Poziomy w rurkach zaznaczamy jako punkt odniesienia.'
    focus: rurki
    state: { tryb: ciecz-gaz, temperatura: 20 }
  - title: Ogrzewamy o 30 K
    text: 'Kąpiel ma $50\ ^\circ\text{C}$. Woda zwiększyła objętość o $0{,}51\ \text{cm}^3$, a alkohol o $1{,}65\ \text{cm}^3$ – ponad trzy razy więcej. Dlatego w termometrach cieczowych używa się zabarwionego alkoholu.'
    focus: alkohol
    state: { tryb: ciecz-gaz, temperatura: 50 }
  - title: Gaz rozszerza się najbardziej
    text: 'Powietrze w tej samej kąpieli zwiększyło objętość o $5{,}12\ \text{cm}^3$, czyli o około $10\%$. Gazy rozszerzają się wielokrotnie bardziej niż ciecze, a ciecze – bardziej niż ciała stałe.'
    focus: powietrze
    state: { tryb: ciecz-gaz, temperatura: 50 }
parts:
  - id: kapiel
    name: Kąpiel wodna
    text: 'Ogrzewa wszystkie kolby jednakowo. Temperaturę ustawiasz suwakiem.'
  - id: woda
    name: Woda
    text: 'Rozszerza się najmniej z trzech substancji. Jej współczynnik rozszerzalności rośnie z temperaturą.'
  - id: alkohol
    name: Alkohol
    text: 'Denaturat. Jego współczynnik rozszerzalności objętościowej to około $1{,}1 \cdot 10^{-3}\ \frac{1}{\text{K}}$.'
  - id: powietrze
    name: Powietrze
    text: 'Przy stałym ciśnieniu objętość gazu rośnie wprost proporcjonalnie do temperatury w kelwinach.'
  - id: rurki
    name: Rurki
    text: 'Wąskie rurki zamieniają mały przyrost objętości na wyraźny przyrost wysokości słupka: $1\ \text{cm}^3$ to $5\ \text{cm}$ w rurce.'
```

```callout
kind: zapamietaj
title: Kto rozszerza się bardziej?
text: |
  - **Ciała stałe** rozszerzają się najmniej: o kilka–kilkadziesiąt milionowych części objętości na kelwin.
  - **Ciecze** – zwykle od kilku do kilkudziesięciu razy bardziej, np. alkohol o około $1{,}1$ tysięcznej części objętości na kelwin.
  - **Gazy** przy stałym ciśnieniu – najbardziej: o około $\frac{1}{273}$ objętości z $0\ ^\circ\text{C}$ na każdy kelwin, i to prawie jednakowo dla wszystkich gazów.

  Woda zachowuje się nietypowo: między $0\ ^\circ\text{C}$ a $4\ ^\circ\text{C}$ po ogrzaniu się kurczy. Ta anomalia ma ogromne znaczenie dla życia w zbiornikach wodnych.
```

Rozszerzalność cieczy i gazów też widać na co dzień. Butelek z napojami nie napełnia się po brzegi – w ciepłym samochodzie napój zwiększa objętość. Balonik zostawiony na słońcu robi się bardziej napięty, a w mroźny dzień ciśnienie w oponach spada.

## Pokaz: kulka i pierścień

Klasyczny pokaz rozszerzalności ciał stałych to **pierścień Gravesande'a**: metalowa kulka, która w temperaturze pokojowej ledwie mieści się w otworze metalowego pierścienia.

```steps
title: Plan pokazu
steps:
  - icon: ❓
    title: Problem
    text: 'Czy ogrzana kulka nadal przejdzie przez pierścień? A co się stanie, gdy ogrzejemy pierścień?'
  - icon: 💡
    title: Hipoteza
    text: 'Ogrzana kulka zwiększy średnicę i nie przejdzie przez otwór. Ogrzany pierścień zwiększy rozmiary – także otwór – więc kulka przejdzie łatwiej.'
  - icon: 🧰
    title: Potrzebne przyrządy
    text: 'Pierścień Gravesande''a (kulka na pręciku z rączką i pierścień na statywie), palnik spirytusowy albo gazowy, naczynie z zimną wodą, rękawica ochronna, okulary ochronne, podkładka niepalna.'
  - icon: 🦺
    title: Bezpieczeństwo
    text: 'Pokaz z palnikiem prowadzi nauczyciel albo inna dorosła osoba. Załóż okulary, zwiąż długie włosy, palnik postaw na niepalnej podkładce. Gorący metal wygląda tak samo jak zimny – nie dotykaj kulki ani pierścienia, trzymaj tylko rączkę.'
  - icon: ▶️
    title: Przebieg
    text: '1) Przełóż zimną kulkę przez zimny pierścień. 2) Grzej kulkę w płomieniu przez 2–3 minuty i spróbuj ją przełożyć. 3) Ostudź kulkę w wodzie i spróbuj ponownie. 4) Na koniec ogrzej pierścień i przełóż zimną kulkę.'
  - icon: 👀
    title: Obserwacje
    text: 'Zimna kulka przechodzi. Gorąca zatrzymuje się na pierścieniu. Po ostudzeniu znów przechodzi. Przez ogrzany pierścień zimna kulka przechodzi z większym luzem.'
  - icon: ✅
    title: Wniosek
    text: 'Ciała stałe po ogrzaniu zwiększają rozmiary, a po ostudzeniu wracają do dawnych. Otwór w ogrzanym pierścieniu też rośnie – rozszerza się jak materiał wokół niego.'
done: Rozumiem plan
```

Sprawdź przebieg pokazu na modelu. Różnice średnic są tak małe, że w lupie zostały powiększone sto razy.

```scene
model: fizyka/rozszerzalnosc-cieplna
title: Pierścień Gravesande'a
caption: 'Kulka i pierścień ze stali. W 20 °C kulka ma 25,00 mm średnicy, a otwór – 25,05 mm. Przyciski w scenie grzeją i studzą kulkę i pierścień oraz opuszczają kulkę. W lupie różnice średnic są powiększone 100 razy.'
height: 440
params: { tryb: kulka }
steps:
  - title: Zimna kulka przechodzi
    text: 'Obie części mają $20\ ^\circ\text{C}$. Między kulką a krawędzią otworu jest luz $0{,}05\ \text{mm}$ – kulka przechodzi.'
    focus: szczelina
    state: { tryb: kulka, kulka: 20, pierscien: 20, opusc: true }
  - title: Gorąca kulka utyka
    text: 'Kulka ma $420\ ^\circ\text{C}$. Jej średnica wzrosła o $0{,}12\ \text{mm}$ – do $25{,}12\ \text{mm}$. Jest teraz większa od otworu i zatrzymuje się na pierścieniu.'
    focus: kulka
    state: { tryb: kulka, kulka: 420, pierscien: 20, opusc: true }
  - title: Gorący pierścień
    text: 'Kulka jest zimna, a pierścień ma $420\ ^\circ\text{C}$. Otwór urósł do $25{,}17\ \text{mm}$ i luz jest większy niż na początku. Otwór nie „zarasta” – powiększa się razem z całym pierścieniem.'
    focus: pierscien
    state: { tryb: kulka, kulka: 20, pierscien: 420, opusc: true }
  - title: Twoja kolej
    text: 'Ogrzej i kulkę, i pierścień. Przewidź, czy kulka przejdzie, i sprawdź przyciskiem „opuść kulkę”.'
    state: { tryb: kulka, kulka: 20, pierscien: 20, opusc: false }
parts:
  - id: kulka
    name: Kulka
    text: 'Stalowa, średnica $25{,}00\ \text{mm}$ w $20\ ^\circ\text{C}$. Trzymamy ją za rączkę.'
  - id: pierscien
    name: Pierścień
    text: 'Stalowy, otwór $25{,}05\ \text{mm}$ w $20\ ^\circ\text{C}$. Po ogrzaniu otwór się powiększa.'
  - id: szczelina
    name: Lupa
    text: 'Pokazuje obie średnice i różnicę między nimi w milimetrach.'
  - id: palnik
    name: Palnik
    text: 'Źródło ciepła. Pokaz z palnikiem prowadzi osoba dorosła.'
```

```callout
kind: wskazowka
title: Co zrobić, gdy pokaz wyjdzie inaczej?
text: |
  - **Gorąca kulka mimo wszystko przechodzi.** Była grzana za krótko albo ostygła po drodze. Grzej ją dłużej i przenoś od razu nad pierścień.
  - **Kulka leżała chwilę na pierścieniu, a potem sama przeleciała.** To nie błąd, tylko ciekawa obserwacja: ciepło przepłynęło z kulki do pierścienia. Kulka ostygła i się skurczyła, a pierścień ogrzał się i jego otwór się powiększył.
  - **Brak pierścienia Gravesande'a.** Napnij cienki drut między dwoma statywami i zawieś na jego środku mały ciężarek. Gdy ogrzejesz drut palnikiem, ciężarek wyraźnie opadnie – drut się wydłużył. Po ostygnięciu ciężarek wraca do góry.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego ciało stałe po ogrzaniu zwiększa swoje rozmiary?'
    options:
      - text: 'atomy drgają z większą amplitudą i ich średni odstęp rośnie'
        correct: true
        feedback: 'Tak. Przy zbliżeniu odpychanie rośnie bardzo szybko, więc mocniej drgające atomy średnio odsuwają się od siebie.'
      - text: 'atomy same się powiększają'
        feedback: 'Atomy nie rosną. Zmienia się średnia odległość między nimi.'
      - text: 'w ciele przybywa atomów'
        feedback: 'Liczba atomów się nie zmienia – ogrzewanie niczego nie dodaje, tylko przyspiesza ruch drobin.'
  - question: 'Stalowy pręt o długości $2\ \text{m}$ ogrzano o $50\ \text{K}$ ($\alpha = 12 \cdot 10^{-6}\ \frac{1}{\text{K}}$). O ile się wydłużył?'
    options:
      - text: '$1{,}2\ \text{mm}$'
        correct: true
        feedback: 'Tak: $12 \cdot 10^{-6} \cdot 2\ \text{m} \cdot 50 = 0{,}0012\ \text{m}$.'
      - text: '$12\ \text{mm}$'
        feedback: 'Sprawdź potęgę dziesięciu: $1200 \cdot 10^{-6}\ \text{m}$ to $0{,}0012\ \text{m}$, czyli $1{,}2\ \text{mm}$.'
      - text: '$0{,}12\ \text{mm}$'
        feedback: 'Pomnóż jeszcze raz: $12 \cdot 2 \cdot 50 = 1200$ milionowych części metra.'
  - question: 'Bimetal z miedzi (u góry) i stali (u dołu) podgrzano. W którą stronę się wygnie?'
    options:
      - text: 'w dół, w stronę stali'
        correct: true
        feedback: 'Tak. Miedź wydłuża się bardziej, więc znajduje się po zewnętrznej, dłuższej stronie łuku.'
      - text: 'w górę, w stronę miedzi'
        feedback: 'Po zewnętrznej stronie łuku jest metal, który bardziej się wydłuża – tu miedź. Pasek wygina się więc w stronę stali.'
      - text: 'nie wygnie się, tylko wydłuży'
        feedback: 'Warstwy są zespolone, a wydłużają się różnie. Jedynym sposobem pogodzenia różnych długości jest wygięcie paska.'
  - question: 'Co dzieje się z otworem w metalowym pierścieniu, gdy ogrzejemy cały pierścień?'
    options:
      - text: 'otwór się powiększa'
        correct: true
        feedback: 'Tak. Pierścień rozszerza się we wszystkich kierunkach, jak powiększone zdjęcie – otwór rośnie razem z nim.'
      - text: 'otwór się zmniejsza, bo metal rozszerza się do środka'
        feedback: 'To częsty błąd. Gdyby tak było, kulka nie przeszłaby przez ogrzany pierścień – a przechodzi z większym luzem.'
      - text: 'otwór się nie zmienia'
        feedback: 'Każdy wymiar pierścienia rośnie w tym samym stosunku, także średnica otworu.'
  - question: 'Które ciało zwiększy objętość najbardziej po ogrzaniu o $30\ \text{K}$ (przy stałym ciśnieniu)?'
    options:
      - text: '$1\ \text{l}$ powietrza'
        correct: true
        feedback: 'Tak. Gazy rozszerzają się wielokrotnie bardziej niż ciecze i ciała stałe.'
      - text: '$1\ \text{l}$ alkoholu'
        feedback: 'Alkohol rozszerza się mocno jak na ciecz, ale gaz rozszerza się jeszcze kilka razy bardziej.'
      - text: 'stalowy klocek o objętości $1\ \text{l}$'
        feedback: 'Ciała stałe rozszerzają się najmniej.'
```

## Podsumowanie

- Po ogrzaniu drobiny drgają mocniej i średnio odsuwają się od siebie – ciało zwiększa rozmiary. To **rozszerzalność cieplna**.
- **Rozszerzalność liniowa:** $\Delta L = \alpha \cdot L_0 \cdot \Delta T$; współczynnik $\alpha$ zależy od materiału (stal $12 \cdot 10^{-6}\ \frac{1}{\text{K}}$, aluminium $23 \cdot 10^{-6}\ \frac{1}{\text{K}}$).
- Ciecze rozszerzają się bardziej niż ciała stałe, a gazy – najbardziej (**rozszerzalność objętościowa**). Woda między $0\ ^\circ\text{C}$ a $4\ ^\circ\text{C}$ zachowuje się nietypowo.
- W technice stosuje się dylatacje, zapas długości przewodów i materiały o podobnych współczynnikach; rozszerzalność wykorzystują bimetale w termostatach i termometry cieczowe.
- Pokaz z kulką i pierścieniem: ogrzana kulka nie przechodzi przez pierścień, a otwór ogrzanego pierścienia się powiększa.
