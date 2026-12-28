---
title: "Planowanie wieloetapowej syntezy i izolacja produktu"
requirements: ["II.5", "II.11"]
minutes: 45
status: szkic
goals:
  - 'przeanalizujesz wieloetapową procedurę otrzymywania związku jonowego i wyjaśnisz sens każdego etapu,'
  - 'zrozumiesz rolę niewielkiego nadmiaru tańszego odczynnika, sprawdzania kompletności strącenia, przemywania osadu oraz suszenia do stałej masy,'
  - 'dobierzesz właściwą metodę rozdziału mieszaniny poreakcyjnej (dekantację, sączenie albo odparowanie i krystalizację) w zależności od rozpuszczalności produktu,'
  - 'rozpoznasz typowe błędy laboratoryjne prowadzące do strat albo pozornie zawyżonej wydajności powyżej 100%.'
keywords: [synteza chemiczna, procedura laboratoryjna, substrat ograniczający, nadmiar odczynnika, roztwór macierzysty, dekantacja, sączenie, krystalizacja, przemywanie osadu, stała masa]
---

## Przepis z książki kucharskiej a procedura chemiczna

Kiedy pieczesz ciasto w domu, możesz dodać „szczyptę soli” albo „pół szklanki cukru” i deser wciąż wyjdzie smaczny. W laboratorium chemicznym oraz w produkcji leków lub czystych materiałów takie podejście kończy się klęską. Jeśli wsypiesz substraty „na oko”, nie przemyjesz osadu albo zważysz wilgotny produkt, otrzymasz zanieczyszczoną mieszaninę – a rachunek może pokazać absurdalną wydajność $112\%$.

Profesjonalna **procedura syntezy** nie jest listą poleceń do wykucia na pamięć. Każdy jej etap odpowiada na jedno konkretne pytanie: jak doprowadzić reakcję do końca, jak oddzielić pożądany związek od produktów ubocznych i jak upewnić się, że ważysz wyłącznie czysty, suchy produkt.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Planowanie syntezy łączy obliczenia mas i stężeń z przewidywaną rozpuszczalnością produktów. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Stechiometria i masy wzorów'
    text: 'Z zbilansowanego równania reakcji wyliczasz dokładne masy substratów potrzebne do otrzymania założonej masy produktu.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Wróć do lekcji o stechiometrii'
  - label: 'Stężenie procentowe i wydajność'
    text: 'Wydajność reakcji $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$ porównuje masę naprawdę zebranego produktu z wynikiem obliczeń stechiometrycznych.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/stezenie-procentowe-i-wydajnosc
    linkLabel: 'Wróć do lekcji o stężeniu i wydajności'
  - label: 'Reakcje strąceniowe i tabela rozpuszczalności'
    text: 'Tabela rozpuszczalności podpowiada, czy produkt syntezy wytrąci się jako stały osad, czy pozostanie rozpuszczony w wodzie.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/tabela-rozpuszczalnosci-i-stracanie
    linkLabel: 'Wróć do lekcji o tabeli rozpuszczalności'
```

## Siedem etapów wieloetapowej syntezy – po co jest każdy z nich?

Każdą syntezę laboratoryjną można ułożyć w siedem logicznych kroków. Zanim przejdziesz przez animację, poznaj pojęcie **tary** – wyzerowania wagi z pustym naczynkiem, aby zważyć wyłącznie samą substancję. Poniższa ramka wyjaśnia również, czym są **substrat ograniczający** oraz **roztwór macierzysty**.

```callout
kind: definicja
title: 'Substrat ograniczający i roztwór macierzysty'
text: '**Substrat ograniczający (główny)** to reagent użyty w mniejszej ilości stechiometrycznej – wyczerpuje się jako pierwszy i **z jego masy zawsze oblicza się masę teoretyczną produktu**, nigdy z masy odczynnika w nadmiarze. **Roztwór macierzysty** to ciecz pozostająca po wytrąceniu osadu lub wykrystalizowaniu produktu; zawiera rozpuszczalne produkty uboczne (jony widzowie) i ewentualny nadmiar odczynnika.'
```

Prześledź teraz w interaktywnym modelu drogę substancji od kartki z obliczeniami aż po gotowy, zważony produkt, a poniżej sprawdź dokładny opis każdego z siedmiu etapów.

```scene
model: chemia/synteza-i-wydajnosc
title: Siedem etapów syntezy – po co każdy z nich?
caption: 'Przykład: otrzymywanie nierozpuszczalnego CuO (strącanie Cu(OH)₂ i ogrzewanie). Kliknij kółko etapu albo „Dalej”. Długość paska strat jest umowna.'
height: 480
start: steps
params: { widok: linia, przyklad: ogolny, etap: 1, porcje: 3 }
controls:
  - { id: etap, label: Etap syntezy, type: slider, min: 1, max: 7, step: 1, value: 1 }
  - id: porcje
    label: 'Przemywanie (etap 6)'
    type: choice
    value: 3
    options: [{ value: 1, label: '1 × 18 cm³' }, { value: 3, label: '3 × 6 cm³' }]
steps:
  - title: Obliczenia i tara
    text: 'Masy z równania, do tego niewielki nadmiar tańszego odczynnika – żeby substrat główny przereagował cały. Na wadze najpierw **TARE**: zerujemy masę naczynka.'
    state: { etap: 1 }
  - title: Woda destylowana
    text: 'W roztworze jony mogą się swobodnie zderzać. Woda destylowana nie wnosi obcych jonów, które dałyby niepożądane osady.'
    state: { etap: 2 }
  - title: Reakcja
    text: 'Roztwory łączymy powoli, mieszając bagietką – reakcja biegnie w całej objętości zlewki.'
    state: { etap: 3 }
  - title: Czy strącanie się skończyło?
    text: 'Kropla odczynnika do klarownej cieczy nad osadem: brak zmętnienia – cały substrat główny przereagował.'
    focus: aparatura
    state: { etap: 4 }
  - title: Izolacja produktu
    text: 'Ciężki osad: najpierw dekantacja, potem sączenie przez zważony sączek. Tu pojawiają się straty – kreskowana część paska.'
    state: { etap: 5 }
  - title: Jedna duża porcja wody…
    text: 'Osad trzyma $2\ \text{cm}^3$ roztworu macierzystego ze $100\ \text{mg}$ soli ubocznej. Jedna porcja $18\ \text{cm}^3$ rozcieńcza go $10$ razy – zostaje $10\ \text{mg}$.'
    focus: aparatura
    state: { etap: 6, porcje: 1 }
  - title: …czy trzy małe?
    text: 'Te same $18\ \text{cm}^3$ w trzech porcjach po $6\ \text{cm}^3$: każda rozcieńcza $4$ razy, więc zostaje $100 / 64 \approx 1{,}6\ \text{mg}$ – ponad sześć razy czyściej.'
    focus: aparatura
    state: { etap: 6, porcje: 3 }
  - title: Stała masa
    text: 'Suszenie, studzenie, ważenie – i jeszcze raz. Dopiero dwa jednakowe wyniki dają masę rzeczywistą do wzoru na wydajność.'
    focus: wydajnosc
    state: { etap: 7 }
parts:
  - id: etapy
    name: Etapy syntezy
    text: 'Kolejność etapów nie jest przypadkowa – każdy odpowiada na konkretne pytanie: czy reakcja doszła do końca, jak oddzielić produkt, czy jest suchy i czysty.'
  - id: aparatura
    name: Stanowisko
    text: 'Sprzęt na danym etapie; na etapie 6 – rachunek przemywania małymi porcjami.'
  - id: dane
    name: Cel etapu
    text: 'Po co wykonujemy dany etap; na różowo – miejsca, w których tracimy produkt.'
  - id: masa
    name: Pasek masy
    text: 'Cały pasek to masa teoretyczna produktu; kreskowana część – straty po drodze.'
  - id: wydajnosc
    name: Wydajność
    text: 'Liczona z masy suchego produktu: $W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%$.'
```

```steps
title: Anatomia wieloetapowej syntezy związku jonowego
steps:
  - icon: 🧮
    title: '1. Obliczenia stechiometryczne i zaplanowanie lekkiego nadmiaru'
    text: 'Z uzgodnionego równania reakcji wyliczasz dokładne masy substratów potrzebne do otrzymania założonej masy produktu. Następnie planujesz **niewielki nadmiar** (zwykle 10–20%) tańszego, dobrze rozpuszczalnego i łatwego do wypłukania odczynnika. Dzięki temu masz pewność, że droższy **substrat główny (ograniczający)** przereaguje w $100\%$, a w roztworze nie zostaną jego niewykorzystane jony.'
  - icon: 💧
    title: '2. Przygotowanie roztworów w wodzie destylowanej'
    text: 'Związki jonowe w stanie stałym reagują ze sobą bardzo powoli, ponieważ jony są uwięzione w sieci krystalicznej. Rozpuszczenie substratów w **wodzie destylowanej** uwalnia ruchliwe, uwodnione jony gotowe do natychmiastowych zderzeń. Zawsze używa się wody destylowanej, a nie kranowej – woda z kranu zawiera jony $\text{Ca}^{2+}$, $\text{Mg}^{2+}$, $\text{HCO}_3^-$ i $\text{Cl}^-$, które mogłyby wytrącić niepożądane osady.'
  - icon: 🧪
    title: '3. Przeprowadzenie reakcji (strącanie lub zobojętnianie)'
    text: 'Łączysz roztwory powoli, mieszając szklaną bagietką, aby reakcja biegła równomiernie w całej objętości zlewki. Czasem zawiesinę dodatkowo się ogrzewa – wyższa temperatura przyspiesza łączenie się drobnych ziaren osadu w większe skupiska (łatwiejsze do odsączenia) albo wywołuje zaplanowany rozkład termiczny, jak przejście niebieskiego $\text{Cu(OH)}_2$ w czarny $\text{CuO}$.'
  - icon: 🔍
    title: '4. Sprawdzenie kompletności strącenia'
    text: 'Skąd wiesz, że reakcja naprawdę dobiegła końca? Odczekujesz chwilę, aż osad opadnie (lub przesączasz kilka kropel cieczy), i do **klarownego roztworu nad osadem** wkraplasz 1–2 krople odczynnika strącającego. Brak zmętnienia oznacza, że cały substrat główny już przereagował. Pojawienie się chmurki osadu to sygnał, że trzeba dodać kolejną porcję odczynnika i ponowić próbę.'
  - icon: ⏳
    title: '5. Izolacja produktu z mieszaniny poreakcyjnej'
    text: 'Oddzielasz pożądany związek od reszty mieszaniny. Jeśli produkt jest nierozpuszczalnym osadem, stosujesz **dekantację** lub **sączenie**. Jeśli produkt pozostaje rozpuszczony w wodzie (np. sól po reakcji zobojętniania), zatężasz roztwór przez **odparowanie** i wydzielasz kryształy w procesie **krystalizacji**.'
  - icon: 🚿
    title: '6. Przemywanie osadu małymi porcjami wody destylowanej'
    text: 'Świeżo odsączony osad działa jak gąbka nasączona **roztworem macierzystym**, pełnym rozpuszczalnych produktów ubocznych i nadmiaru odczynnika – czyli tzw. **jonów widzów** (np. $\text{Na}^+$, $\text{SO}_4^{2-}$, $\text{Cl}^-$). Przemywanie kilkoma małymi porcjami wody destylowanej z tryskawki wypłukuje te sole znacznie skuteczniej niż jednorazowe zalanie dużą objętością wody, a jednocześnie ogranicza ryzyko rozpuszczenia samego produktu.'
  - icon: ⚖️
    title: '7. Suszenie (lub prażenie) i ważenie do stałej masy'
    text: 'Mokry osad trzeba całkowicie pozbawić wody w suszarce laboratoryjnej (lub na powietrzu), a niektóre osady poddać **prażeniu** (silnemu ogrzewaniu w wysokiej temperaturze w tyglu). Po ostudzeniu ważysz produkt, dosuszasz przez 10–15 minut i ważysz ponownie. Dwa identyczne wyniki oznaczają **stałą masę** – produkt jest całkowicie suchy.'
done: Rozumiem cel wszystkich siedmiu etapów syntezy!
```

```callout
kind: uwaga
title: 'Pułapka wydajności powyżej 100%'
text: 'Jeśli po syntezie z obliczeń wychodzi wydajność np. $W = 108\%$, nie oznacza to, że udało się stworzyć materię z niczego! Taka liczba jest dla chemika natychmiastowym alarmem. Najczęściej wskazuje na **dwa błędy**: (1) **niedosuszenie produktu** (na wadze nadal znajduje się uwięziona woda) albo (2) **niedokładne przemycie osadu** (po odparowaniu wody z roztworu macierzystego na powierzchni produktu wykrystalizowały sole uboczne, tzw. jony widzowie).'
```

## Dlaczego lepiej przemywać małymi porcjami?

Zastanów się nad prostą matematyką płukania. Wyobraź sobie osad zatrzymujący $2\ \text{cm}^3$ roztworu macierzystego, w którym rozpuszczono $100\ \text{mg}$ niepożądanej soli ubocznej.

- Jeśli jednorazowo wlejesz **$18\ \text{cm}^3$ wody**, rozcieńczysz roztwór $10$-krotnie – po odsączeniu na wilgotnym osadzie pozostanie wciąż $10\ \text{mg}$ zanieczyszczenia.
- Jeśli tę samą objętość wody podzielisz na **trzy porcje po $6\ \text{cm}^3$** (każdorazowo pozwalając cieczy ściec), każde płukanie rozcieńczy zanieczyszczenie $4$-krotnie. Po trzech porcjach zostanie zaledwie $\frac{100\ \text{mg}}{4 \cdot 4 \cdot 4} \approx 1{,}6\ \text{mg}$ soli – ponad **sześć razy czyściej** przy tej samej ilości wody!

Skąd chemik wie, że przemywanie można już zakończyć? Sprawdza kilka kropel ostatniego **przesączu** (cieczy ściekającej z lejka). Na przykład, jeśli w reakcji użyto nadmiaru zasady ($\text{NaOH}$), można dotknąć kroplą przesączu uniwersalnego papierka wskaźnikowego: gdy odczyn spadnie z zasadowego do obojętnego ($\text{pH} \approx 7$), nadmiar $\text{NaOH}$ został wypłukany.

## Świadomy dobór metody rozdziału mieszaniny poreakcyjnej

Gdy reakcja w zlewce już zaszła, musisz zadać jedno kluczowe pytanie: **czy pożądany produkt jest stałym osadem, czy nadal pływa rozpuszczony w wodzie**? Od tej odpowiedzi – i od wielkości ziaren osadu – zależy wybór jednej z trzech metod rozdziału:

- **Dekantacja** to ostrożne zlanie klarownej cieczy znad ciężkiego osadu, który zdążył opaść na dno (proces ten nazywamy **sedymentacją**).
- **Sączenie (filtracja)** polega na przelaniu mieszaniny przez lejek z bibułą – osad zostaje na sączku, a klarowna ciecz (**przesącz**) spływa niżej.
- **Odparowanie i krystalizacja** służą do wydzielania soli rozpuszczalnych: odparowujemy część wody aż do **roztworu nasyconego** (takiego, w którym więcej substancji już się nie rozpuści), a potem podczas studzenia z roztworu wyrastają kryształy.

Porównaj teraz wszystkie trzy techniki w interaktywnym schemacie oraz w tabeli poniżej.

```scene
model: chemia/synteza-i-wydajnosc
title: Którą metodą oddzielić produkt?
caption: 'Kliknij kolumnę albo wybierz metodę pod rysunkiem. Rozstrzyga postać produktu: ciężki osad, drobny lub galaretowaty osad albo substancja rozpuszczona.'
height: 470
start: steps
params: { widok: rozdzial, metoda: dekantacja }
controls:
  - id: metoda
    label: Metoda
    type: choice
    options: [{ value: dekantacja, label: dekantacja }, { value: saczenie, label: sączenie }, { value: krystalizacja, label: odparowanie i krystalizacja }]
steps:
  - title: Najpierw jedno pytanie
    text: 'Czy pożądany produkt jest ciałem stałym (osadem), czy nadal pływa rozpuszczony w wodzie? A jeśli to osad – czy szybko opada?'
    state: { metoda: dekantacja }
  - title: Dekantacja
    text: 'Ciężki, gruboziarnisty osad (np. odstany $\text{BaSO}_4$) opada na dno. Klarowną ciecz zlewamy po bagietce, osad zostaje w zlewce. Szybko – ale zwykle trzeba jeszcze sączyć.'
    state: { metoda: dekantacja }
  - title: Sączenie
    text: 'Drobny albo galaretowaty osad (np. $\text{Cu(OH)}_2$) zatrzymuje zważony sączek z bibuły, a klarowny przesącz spływa do zlewki.'
    state: { metoda: saczenie }
  - title: Odparowanie i krystalizacja
    text: 'Produkt rozpuszczony (np. $\text{NaCl}$) przeszedłby przez sączek. Odparowujemy część wody, studzimy – wydzielają się kryształy.'
    state: { metoda: krystalizacja }
parts:
  - id: dekantacja
    name: Dekantacja
    text: 'Zlewanie cieczy znad osadu, który szybko i zwarcie opadł na dno; często etap wstępny przed sączeniem.'
  - id: saczenie
    name: Sączenie
    text: 'Lejek z sączkiem z bibuły: osad zostaje na sączku, przesącz spływa niżej. Galaretowate osady sączą się wolno.'
  - id: krystalizacja
    name: Odparowanie i krystalizacja
    text: 'Dla produktu dobrze rozpuszczalnego w wodzie: zatężenie roztworu, potem powolne chłodzenie i odsączenie kryształów.'
```

| Metoda rozdziału | Kiedy ją wybierasz? | Na czym polega przebieg? | Mocne strony i ograniczenia |
| --- | --- | --- | --- |
| **Dekantacja** | Gdy produkt jest **ciężkim, gruboziarnistym osadem**, który szybko i zwarcie opada na dno zlewki (np. czarny $\text{CuO}$ po ogrzaniu lub odstany $\text{BaSO}_4$). | Czekasz na opadnięcie osadu (sedymentację), a następnie ostrożnie zlewasz klarowną ciecz znad osadu po szklanej bagietce, nie wzruszając warstwy na dnie. | Bardzo szybka; idealna do wstępnego przemywania osadu jeszcze w zlewce. Sama nie usuwa całej cieczy – w syntezach ilościowych zwykle łączy się ją z sączeniem. |
| **Sączenie (filtracja)** | Gdy produkt jest **osadem drobnokrystalicznym, lekkim lub galaretowatym** (np. $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$, $\text{AgCl}$, $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$). | Mieszaninę przelewasz przez lejek szklany wyłożony zważonym sączkiem z bibuły filtracyjnej. Osad zatrzymuje się na sączku, a klarowny **przesącz** spływa do zlewki. | Pozwala dokładnie oddzielić nawet drobne osady i łatwo je przemyć na sączku. Wymaga wcześniejszego zważenia suchego sączka; osady galaretowate sączą się wolno i mogą zatykać pory bibuły. |
| **Odparowanie i krystalizacja** | Gdy pożądany produkt jest **dobrze rozpuszczalny w wodzie** i nie tworzy osadu (np. $\text{NaCl}$ albo cytrynian sodu otrzymany przez zobojętnienie). | W parownicy ogrzewasz klarowny roztwór, aż odparuje część wody i pojawi się roztwór nasycony (błonka pierwszych kryształków). Następnie studzisz roztwór – wytrącają się kryształy, które odsączasz i suszysz. | Jedyna metoda wydzielenia soli rozpuszczalnej bez zmiany jej składu. Powolna krystalizacja daje czystsze kryształy niż odparowanie do sucha, ponieważ drobne zanieczyszczenia zostają w roztworze macierzystym. |

```callout
kind: wskazowka
title: 'Technika sączenia bez strat – trzy złote nawyki'
text: '1) **Zważ suchy sączek przed złożeniem** i zapisz jego masę ołówkiem w notatniku (długopis może się rozmazać). 2) Po włożeniu złożonego stożka bibuły do lejka **zwilż go lekko wodą destylowaną** i delikatnie dociśnij do ścianek – bibuła przylgnie do szkła i sączenie pójdzie znacznie szybciej. 3) Zawsze **przelewaj ciecz po szklanej bagietce** i nie napełniaj lejka powyżej $3/4$ wysokości sączka, aby drobinki osadu nie przelały się górą za bibułę!'
```

```callout
kind: ciekawostka
title: 'Sączenie pod zmniejszonym ciśnieniem w prawdziwym laboratorium'
text: 'Gdy w laboratorium naukowym lub w przemyśle farmaceutycznym trzeba szybko odsączyć gęsty osad, chemicy sięgają po **lejek Büchnera** (porcelanowy lejek z sitkiem) osadzony na grubościennej **kolbie ssawkowej** podłączonej do pompki wodnej lub próżniowej. Różnica ciśnień „zasysa” ciecz przez bibułę kilkadziesiąt razy szybciej niż sama grawitacja, a osad na sączku zostaje od razu wstępnie podsuszony.'
```

## Trening analitycznego myślenia w pracowni

Sprawdź, jak łączysz teorię z praktyką laboratoryjną. Najpierw uporządkuj etapy syntezy i dopasuj czynności do ich sensu, a następnie przeanalizuj dwa autentyczne przypadki z pracowni.

```order
task: 'Ułóż etapy wieloetapowej syntezy nierozpuszczalnego związku jonowego w prawidłowej kolejności chronologicznej.'
items:
  - 'Wykonanie obliczeń stechiometrycznych i zaplanowanie niewielkiego nadmiaru tańszego odczynnika'
  - 'Odważenie substratów i sporządzenie ich roztworów w wodzie destylowanej'
  - 'Zmieszanie roztworów w celu przeprowadzenia reakcji strąceniowej'
  - 'Sprawdzenie kompletności strącenia kroplą odczynnika w klarownej cieczy nad osadem'
  - 'Oddzielenie osadu od roztworu macierzystego przez dekantację i sączenie na zważonym sączku'
  - 'Przemycie osadu kilkoma małymi porcjami wody destylowanej'
  - 'Wysuszenie osadu do stałej masy, zważenie produktu i obliczenie wydajności procesu'
```

```match
title: 'Połącz czynność laboratoryjną z jej celem fizykochemicznym'
pairs:
  - { left: 'Dodanie 15% nadmiaru tańszego odczynnika', right: 'Zapewnienie całkowitego przereagowania substratu głównego (ograniczającego)' }
  - { left: 'Użycie wody destylowanej zamiast kranowej', right: 'Uniknięcie wprowadzenia obcych jonów (Ca²⁺, Mg²⁺, Cl⁻) z wodociągu' }
  - { left: 'Wkroplenie odczynnika do klarownej cieczy nad osadem', right: 'Sprawdzenie kompletności strącenia (czy reakcja dobiegła końca)' }
  - { left: 'Przemywanie osadu małymi porcjami wody na sączku', right: 'Usunięcie jonów widzów z roztworu macierzystego przy minimalnych stratach' }
  - { left: 'Powtórne suszenie i ważenie aż do jednakowego wyniku', right: 'Osiągnięcie stałej masy, czyli pewność całkowitego usunięcia wody' }
  - { left: 'Częściowe odparowanie wody i powolne chłodzenie roztworu', right: 'Krystalizacja czystego produktu dobrze rozpuszczalnego w wodzie' }
```

```reveal
title: 'Zadanie 1 – Zagadka „wydajności” 109,6%'
prompt: 'Zespół otrzymał w obliczeniach stechiometrycznych masę teoretyczną białego osadu $\text{BaSO}_4$ równą $2{,}50\ \text{g}$. Po przeprowadzeniu reakcji $\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \to \text{BaSO}_4\downarrow + 2\text{NaCl}$, odsączeniu i krótkim suszeniu waga pokazała masę samego produktu równą $2{,}74\ \text{g}$, z czego zespół wyliczył wydajność $W = 109{,}6\%$. Wskaż dwie najbardziej prawdopodobne przyczyny tak zawyżonego wyniku i opisz, jak je wyeliminować w kolejnej próbie.'
hint: 'Pomyśl, jakie dwie substancje poza czystym $\text{BaSO}_4$ mogły pozostać na sączku po zakończeniu niepełnej procedury.'
answer: 'Wynik $W > 100\%$ dowodzi obecności zanieczyszczeń w zważonej próbce. Dwie najbardziej prawdopodobne przyczyny to: (1) **niedosuszenie osadu** – w porach drobnokrystalicznego $\text{BaSO}_4$ i w bibule wciąż pozostała woda (rozwiązanie: suszyć i ważyć próbkę wielokrotnie aż do uzyskania **stałej masy**); (2) **niedokładne przemycie osadu** – na osadzie pozostał roztwór macierzysty zawierający rozpuszczalny chlorek sodu $\text{NaCl}$ oraz nadmiar $\text{Na}_2\text{SO}_4$; po wysuszeniu te sole wykrystalizowały razem z produktem (rozwiązanie: przemyć osad na sączku kilkoma małymi porcjami wody destylowanej, aż przesącz przestanie zawierać jony uboczne).'
```

```reveal
title: 'Zadanie 2 – Dobierz metodę rozdziału dla trzech mieszanin'
prompt: 'Zaproponuj najlepszą metodę (lub kombinację metod) wyizolowania podkreślonego, pożądanego produktu z każdej mieszaniny poreakcyjnej i krótko uzasadnij wybór: a) biały, drobnokrystaliczny osad **$\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$** w roztworze $\text{NaCl}$; b) wodny roztwór dobrze rozpuszczalnego **cytrynianu sodu** po dokładnym zobojętnieniu kwasu cytrynowego roztworem $\text{NaOH}$; c) ciężki, czarny osad **$\text{CuO}$** w gorącym roztworze $\text{Na}_2\text{SO}_4$ z lekkim nadmiarem $\text{NaOH}$.'
hint: 'W każdym przypadku sprawdź najpierw rozpuszczalność produktu w wodzie, a potem jego postać fizyczną.'
answer: 'a) **Sączenie przez zważony sączek bibułowy** (w połączeniu z ostrożnym przemyciem bardzo małymi porcjami zimnej wody destylowanej) – drobnokrystaliczny osad gipsu wymaga zatrzymania na bibule, a przemycie usuwa $\text{NaCl}$. b) **Odparowanie części wody i krystalizacja** (a następnie odsączenie kryształów) – cytrynian sodu jest dobrze rozpuszczalny w wodzie, więc po samej reakcji nie tworzy osadu i przeszedłby całkowicie przez sączek. c) **Dekantacja połączona ze wstępnym przemywaniem w zlewce, a następnie sączenie na zważonym sączku i dalsze przemywanie** – ciężki $\text{CuO}$ szybko opada na dno, więc dekantacja błyskawicznie usuwa większość gorącego roztworu macierzystego z $\text{Na}_2\text{SO}_4$ i $\text{NaOH}$, a sączenie domyka rozdział bez strat drobnych ziaren.'
```

## Sprawdź się

```quiz
title: 'Planowanie syntezy i metody izolacji produktu'
questions:
  - question: 'Dlaczego w procedurze strącania osadu z dwóch roztworów często dodaje się ok. 15% nadmiaru tańszego i dobrze rozpuszczalnego odczynnika?'
    options:
      - text: 'Aby zwiększyć teoretyczną masę produktu ponad wartość wynikającą z masy substratu głównego.'
        feedback: 'Nadmiar jednego odczynnika nie zwiększa masy produktu ponad ilość wyznaczoną przez substrat ograniczający.'
      - text: 'Aby zagwarantować całkowite przereagowanie substratu ograniczającego, przy czym nadmiar łatwego do wypłukania odczynnika można usunąć podczas przemywania.'
        correct: true
      - text: 'Aby woda z kranu nie reagowała z substratem głównym.'
        feedback: 'Wpływ jonów z wody wodociągowej eliminuje się przez użycie wody destylowanej, a nie przez nadmiar odczynnika.'
      - text: 'Aby nie trzeba było ważyć substratu głównego na wadze laboratoryjnej.'
        feedback: 'Masa substratu ograniczającego musi być zważona najdokładniej, bo to z niej wylicza się masę teoretyczną produktu.'
    explanation: 'Niewielki nadmiar tańszego, dobrze rozpuszczalnego odczynnika przesuwa reakcję w stronę pełnego wyczerpania substratu ograniczającego, a jego resztki łatwo wypłukać z osadu.'
  - question: 'Jak w praktyce laboratoryjnej sprawdza się kompletność strącenia osadu?'
    options:
      - text: 'Mierzy się temperaturę roztworu termometrem.'
        feedback: 'Temperatura nie informuje o tym, czy w roztworze zostały jeszcze jony substratu głównego.'
      - text: 'Wkrapla się 1–2 krople odczynnika strącającego do klarownej cieczy nad osadem i obserwuje, czy pojawia się nowe zmętnienie.'
        correct: true
      - text: 'Od razu odparowuje się całą mieszaninę do sucha.'
        feedback: 'Odparowanie do sucha zmieszałoby osad ze wszystkimi rozpuszczalnymi produktami ubocznymi.'
      - text: 'Waży się pustą zlewkę przed reakcją.'
        feedback: 'Zważenie zlewki nie mówi nic o tym, czy wszystkie jony substratu przereagowały.'
    explanation: 'Jeśli kropla odczynnika strącającego dodana do klarownej cieczy nad osadem nie wywołuje zmętnienia, oznacza to, że substrat główny przereagował w całości.'
  - question: 'Po zmieszaniu roztworów kwasu cytrynowego i wodorotlenku sodu (w ilościach ściśle stechiometrycznych) otrzymano klarowny roztwór dobrze rozpuszczalnego cytrynianu sodu. Którą metodę należy wybrać, aby wyizolować stałą sól?'
    options:
      - text: 'Dekantację.'
        feedback: 'Dekantacja służy do zlewania cieczy znad ciężkiego osadu – tutaj nie ma żadnego osadu.'
      - text: 'Natychmiastowe sączenie przez bibułę.'
        feedback: 'Rozpuszczony związek jonowy w postaci uwodnionych jonów bez przeszkód przechodzi przez pory bibuły.'
      - text: 'Częściowe odparowanie rozpuszczalnika i krystalizację podczas chłodzenia.'
        correct: true
      - text: 'Przemywanie roztworu wodą destylowaną na lejku.'
        feedback: 'Dolanie wody jeszcze bardziej rozcieńczy roztwór zamiast wydzielić z niego kryształy.'
    explanation: 'Gdy pożądany produkt jest dobrze rozpuszczalny w wodzie, wydziela się go przez zatężenie roztworu (odparowanie części wody) i krystalizację.'
  - question: 'Co oznacza laboratoryjne określenie „suszenie produktu do stałej masy”?'
    options:
      - text: 'Suszenie próbki dokładnie przez 10 minut niezależnie od jej wilgotności.'
        feedback: 'Sam czas nie gwarantuje wysuszenia – grubsza warstwa osadu może wymagać dłuższego suszenia.'
      - text: 'Powtarzanie cyklu suszenia, studzenia i ważenia aż do momentu, gdy dwa kolejne pomiary masy dają ten sam wynik.'
        correct: true
      - text: 'Dolewanie wody tak długo, aż masa próbki przestanie się zmniejszać.'
        feedback: 'Dolewanie wody zwiększa wilgotność zamiast ją usuwać.'
      - text: 'Suszenie próbki aż jej masa będzie równa masie teoretycznej.'
        feedback: 'Ze względu na nieuniknione straty mechaniczne rzeczywista masa czystego produktu jest zwykle mniejsza od teoretycznej.'
    explanation: 'Gdy dwa kolejne ważenia po dodatkowym suszeniu i ostudzeniu dają identyczny wynik (w granicach dokładności wagi), cała woda odparowała.'
  - question: 'W procedurze strącania $\text{AgCl}$ z roztworów $\text{AgNO}_3$ i $\text{NaCl}$ zapomniano przemyć osad wodą destylowaną na sączku. Jaki będzie najbardziej prawdopodobny skutek tego przeoczenia?'
    options:
      - text: 'Osad rozpuści się całkowicie podczas suszenia.'
        feedback: 'Chlorek srebra(I) nie rozpuszcza się ani nie znika w trakcie łagodnego suszenia.'
      - text: 'Na wysuszonym osadzie pozostaną kryształy rozpuszczalnych soli ($\text{NaNO}_3$ i ewentualnego nadmiaru $\text{NaCl}$), co zanieczyści produkt i sztucznie zawyży zmierzoną masę.'
        correct: true
      - text: 'Wydajność procesu na pewno spadnie poniżej 50%.'
        feedback: 'Brak przemywania nie zmniejsza, lecz sztucznie zawyża masę zważonej próbki, ponieważ na sączku zostają sole uboczne.'
      - text: 'Z roztworu macierzystego wytrąci się dodatkowa porcja czystego srebra.'
        feedback: 'Odparowanie roztworu macierzystego pozostawia obecne w nim sole (jony widzowie), a nie metaliczne srebro.'
    explanation: 'Nieprzemyty osad jest nasączony roztworem macierzystym z jonami widzami ($\text{Na}^+$, $\text{NO}_3^-$). Po wysuszeniu stają się one stałym zanieczyszczeniem zawyżającym wynik ważenia.'
```

## Podsumowanie

- **Każdy etap syntezy ma sens fizykochemiczny**: obliczenia i lekki nadmiar tańszego odczynnika zapewniają pełne zużycie substratu ograniczającego, woda destylowana chroni przed obcymi jonami, a test kroplą w klarownej cieczy nad osadem potwierdza koniec strącania.
- **Przemywanie małymi porcjami wody destylowanej** wypłukuje z osadu roztwór macierzysty (jony widzowie) znacznie skuteczniej niż jednorazowe przelanie dużą ilością wody.
- **Suszenie do stałej masy** gwarantuje, że ważysz sam suchy produkt, a nie wodę – chroni to przed błędem pozornie zawyżonej wydajności ($W > 100\%$).
- **Dobór metody rozdziału zależy od właściwości produktu**: ciężki, szybko opadający osad pozwala zacząć od **dekantacji**, a drobny lub galaretowaty wymaga **sączenia** przez zważony sączek. Produkt dobrze rozpuszczalny w wodzie wydziela się przez **odparowanie i krystalizację**.
- **Masę teoretyczną produktu** zawsze wylicza się z masy **substratu ograniczającego**, nigdy z masy odczynnika dodanego w nadmiarze.
