---
title: "Skład krwi, krzepnięcie, układ limfatyczny i profilaktyka chorób krążenia"
requirements: ["XI.2.3.o", "XI.2.3.p", "XI.2.3.q", "XI.2.3.r", "XI.2.3.s"]
minutes: 50
status: recenzja
goals:
  - scharakteryzujesz skład osocza i budowę oraz funkcje elementów morfotycznych krwi,
  - wyjaśnisz przebieg kaskady krzepnięcia krwi oraz jej znaczenie dla utrzymania homeostazy,
  - wykażesz związek budowy tętnic, żył i naczyń włosowatych z ciśnieniem krwi oraz przedstawisz funkcje układu limfatycznego i limfy,
  - przeanalizujesz przyczyny chorób układu krążenia (miażdżycy, zawału, nadciśnienia, udaru, żylaków) oraz znaczenie EKG, pomiaru ciśnienia i badań krwi.
keywords: [osocze, erytrocyty, leukocyty, płytki krwi, krzepnięcie krwi, fibryna, tętnice, żyły, naczynia włosowate, układ limfatyczny, limfa, miażdżyca, zawał serca, nadciśnienie, EKG]
---

## Jak organizm jednocześnie utrzymuje krew płynną w naczyniach i błyskawicznie ją ścina w ranie?

Gdy skaleczysz palec, płynna krew zamienia się w miejscu rany w elastyczny skrzep w ciągu kilku minut, choć przez całe życie musi swobodnie krążyć w najcieńszych naczyniach mózgu i serca. Podczas wizyty u lekarza wynik morfologii krwi, powiększone węzły chłonne czy pomiar ciśnienia na ramieniu (np. $120/80\text{ mmHg}$) dostarczają bezpośrednich informacji o pracy tego układu.

Zrozumienie składu krwi, mechanizmu krzepnięcia oraz działania naczyń krwionośnych i limfatycznych wyjaśnia przyczyny miażdżycy, nadciśnienia, zawału serca, udaru i obrzęków. Wiedza ta przygotowuje również do kolejnych lekcji o filtracji osocza w nerkach, hormonalnej regulacji ciśnienia krwi oraz reakcjach odpornościowych.

```recap
title: 'Zanim zaczniesz – przypomnienie obiegu krwi, tkanek, ciśnienia i limfy'
prompt: 'W tej lekcji łączymy skład komórkowy krwi z mechaniką przepływu w naczyniach, układem limfatycznym oraz profilaktyką chorób układu krążenia.'
tabs:
  - label: Serce i obiegi krwi
    text: 'Lewa komora tłoczy krew pod wysokim ciśnieniem do aorty (obieg duży), a prawa komora kieruje ją do płuc (obieg mały).'
    link: /lekcja/pp2026-lo-3-biologia-rozszerzony/uklady-krazenia-zwierzat-serce-i-obiegi-krwi
    linkLabel: Układy krążenia zwierząt, budowa serca i obiegi krwi
  - label: Krew jako tkanka łączna
    text: 'Krew jest płynną tkanką łączną złożoną z substancji międzykomórkowej (osocza) oraz zawieszonych w niej elementów morfotycznych.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/tkanki-zwierzece-i-polaczenia-miedzykomorkowe
    linkLabel: Tkanki zwierzęce i połączenia międzykomórkowe
  - label: Tętno i ciśnienie krwi
    text: 'Prawidłowe ciśnienie skurczowe i rozkurczowe dorosłego wynosi poniżej $120/80\text{ mmHg}$, a powtarzalne wartości $\ge 140/90\text{ mmHg}$ oznaczają nadciśnienie.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/tetno-oddech-i-cisnienie-krwi
    linkLabel: Tętno, oddech i ciśnienie krwi
  - label: Układ limfatyczny i odporność
    text: 'Węzły chłonne oczyszczają limfę z drobnoustrojów i są miejscem aktywacji limfocytów.'
    link: /lekcja/pp2025-sp-7-biologia/uklad-limfatyczny-i-odpornosc
    linkLabel: Układ limfatyczny i odporność
```

## Skład krwi: osocze i elementy morfotyczne

Po odwirowaniu próbki krwi z dodatkiem środka zapobiegającego krzepnięciu wyraźnie rozdzielają się dwie frakcje:

1. **Osocze (ok. $55\%$ objętości krwi):** płynna, jasnożółta część krwi złożona w ok. $90\text{–}92\%$ z wody i w ok. $7\text{–}8\%$ z **białek osocza**. Należą do nich **albuminy** (wiążące wodę w naczyniach), **globuliny** (transportowe i odpornościowe) oraz **fibrynogen** – rozpuszczalne białko krzepnięcia, które w nienaruszonym naczyniu nie tworzy skrzepu. Pozostałe $1\text{–}2\%$ tworzą jony, glukoza, aminokwasy, mocznik, hormony i witaminy. **Surowica** to osocze pozbawione fibrynogenu po skrzepnięciu krwi, a nie pełne osocze krwi płynnej.
2. **Elementy morfotyczne (ok. $45\%$ objętości krwi):** erytrocyty, leukocyty i płytki krwi. Procentowy udział samych erytrocytów w całej objętości krwi określa **hematokryt** – nie mierzy on liczby krwinek białych ani samego stężenia hemoglobiny.

```scene
model: biologia/krwinki-z-czastek
title: Elementy morfotyczne krwi w modelu przestrzennym
caption: 'Przełączaj kolejne ujęcia, aby porównać kształt dwuwklęsłego erytrocytu, leukocytu z płatowatym jądrem oraz rzeczywistą skalę rozmiarów wszystkich trzech elementów morfotycznych.'
height: 440
start: steps
params: { ksztalt: krwinka-czerwona }
controls:
  - id: ksztalt
    label: Ujęcie
    type: choice
    value: krwinka-czerwona
    options:
      - { value: krwinka-czerwona, label: krwinka czerwona }
      - { value: krwinka-przekroj, label: przekrój erytrocytu }
      - { value: krwinka-biala, label: krwinka biała }
      - { value: krew-w-skali, label: wszystkie trzy w skali }
steps:
  - title: Erytrocyt – dwuwklęsły krążek bez jądra
    text: 'Dojrzałe erytrocyty ssaków nie mają jądra ani mitochondriów, dzięki czemu niemal całe wnętrze wypełnia hemoglobina. Żyją ok. 120 dni i są rozkładane głównie w śledzionie i wątrobie.'
    state: { ksztalt: krwinka-czerwona }
  - title: Przekrój erytrocytu – przewaga kształtu
    text: 'Dwuwklęsły przekrój przypominający hantlę zwiększa stosunek powierzchni do objętości, skraca drogę dyfuzji tlenu i pozwala krwince odkształcać się w najcieńszych naczyniach włosowatych.'
    state: { ksztalt: krwinka-przekroj }
  - title: Leukocyt – ruchliwa komórka obronna
    text: 'Krwinki białe (na modelu najliczniejszy granulocyt obojętnochłonny) zachowują jądro komórkowe, potrafią pełzać ruchem ameboidalnym i przenikać przez ściany naczyń włosowatych (diapedeza) do tkanek.'
    state: { ksztalt: krwinka-biala }
  - title: Porównanie rozmiarów w skali
    text: 'Największe są leukocyty (ok. 10–15 µm), mniejsze erytrocyty (ok. 7,8 µm), a najmniejsze płytki krwi (ok. 2–3 µm) – bezjądrzaste fragmenty dużych komórek szpiku (megakariocytów).'
    state: { ksztalt: krew-w-skali }
```

## Krzepnięcie krwi – precyzyjna kaskada chroniąca homeostazę

Przerwanie ciągłości naczynia zagraża groźną utratą krwi (spadkiem ciśnienia i niedotlenieniem narządów) oraz wnikaniem drobnoustrojów. **Krzepnięcie krwi** zabezpiecza homeostazę, zamykając ubytek siecią włókien **fibryny** (nierozpuszczalnego białka powstającego z fibrynogenu) i tworząc rusztowanie do gojenia rany. Proces ten przebiega jako **kaskada enzymatyczna**, w której każdy aktywowany czynnik uruchamia kolejny etap, wzmacniając reakcję dokładnie w miejscu uszkodzenia:

```steps
title: Przebieg kaskady krzepnięcia krwi w czterech etapach
steps:
  - icon: 🩹
    title: '1. Skurcz naczynia i czop płytkowy'
    text: 'Uszkodzone naczynie odruchowo się zwęża. **Płytki krwi (trombocyty)** przylegają do odsłoniętego kolagenu ściany, sklejają się w tymczasowy czop i uwalniają czynnik krzepnięcia – **trombokinazę**.'
  - icon: ⚙️
    title: '2. Aktywacja protrombiny w trombinę'
    text: 'Trombokinaza (w obecności **jonów wapnia $\text{Ca}^{2+}$** oraz innych czynników krzepnięcia syntetyzowanych w wątrobie z udziałem **witaminy K**) przekształca nieaktywne białko osocza **protrombinę** w aktywny enzym – **trombinę**.'
  - icon: 🕸️
    title: '3. Przekształcenie fibrynogenu w fibrynę'
    text: 'Trombina tnie rozpuszczalne białko osocza – **fibrynogen** – przekształcając je w nierozpuszczalne włókna **fibryny (włóknika)**.'
  - icon: 🧱
    title: '4. Powstanie skrzepu i naprawa ściany'
    text: 'Gęsta sieć włókien fibryny wyłapuje erytrocyty i płytki krwi, tworząc zwarty **skrzep** (na skórze wysychający w strup). Po zagojeniu naczynia enzym plazmina rozpuszcza zbędny skrzep.'
done: Krwotok zatamowany!
```

Wrodzony brak jednego z czynników krzepnięcia (najczęściej czynnika VIII lub IX) powoduje chorobę genetyczną sprzężoną z płcią – **hemofilię**, w której nawet drobny uraz grozi długotrwałym, niebezpiecznym krwawieniem.

```scene
model: biologia/siatka-fibryny
title: Co utrzymuje czop w miejscu uszkodzenia?
experiment: Zwiększ przepływ. Przełączaj między płytkami a fibryną. Kiedy łatwiej przesunąć płytki? Schemat ilustruje wytrzymałość, bez skali sił.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Etap
    type: choice
    options:
      - value: 0
        label: Przerwa
      - value: 1
        label: Płytki
      - value: 2
        label: Fibryna
    value: 0
  - id: nacisk
    type: toggle
    label: Silniejszy przepływ
    value: false
steps:
  - title: Przerwana ściana
    text: Czerwone krążki to krwinki. Przez uszkodzenie na dole krew może wydostać się poza naczynie. Sprawdź, w którym kierunku działa przepływ.
    state:
      wartosc: 0
  - title: Czop płytkowy
    text: Płytki przylegają do uszkodzonej powierzchni i do siebie. Tworzą wstępne zamknięcie przerwy. Włącz silniejszy przepływ. Porównaj, o ile przesunęły się płytki przy strumieniu krwi i przy brzegu uszkodzenia.
    state:
      wartosc: 1
  - title: Sieć w miejscu uszkodzenia
    text: Z fibrynogenu powstają włókna fibryny. Sieć wzmacnia czop i ogranicza przesuwanie się płytek. Porównaj ten sam przepływ na obu etapach. W organizmie te procesy częściowo się nakładają.
    state:
      wartosc: 2
```

## Związek budowy naczyń krwionośnych z ich funkcją

Krew krąży przez trzy odmienne rodzaje naczyń, których budowa ściśle odpowiada panującemu w nich ciśnieniu i wykonywanej pracy:

| rodzaj naczyń | budowa ściany | ciśnienie i prędkość przepływu | funkcja fizjologiczna |
|---|---|---|---|
| **tętnice** | gruba, sprężysta ściana z licznymi włóknami elastycznymi i grubą warstwą mięśni gładkich; brak zastawek (poza ujściem z serca) | wysokie ciśnienie, szybki i pulsujący przepływ | wyprowadzają krew z serca; sprężyste ściany zamieniają przerywane wyrzuty serca w ciągły przepływ |
| **naczynia włosowate (kapilary)** | najcieńsza ściana – pojedyncza warstwa płaskiego **śródbłonka** na błonie podstawnej | niskie ciśnienie, bardzo powolny przepływ (poniżej $1\text{ mm/s}$) | właściwe miejsce wymiany gazów, glukozy, aminokwasów, wody i metabolitów między krwią a tkankami |
| **żyły** | cieńsza i mniej sprężysta ściana o szerszym świetle niż w tętnicach; w kończynach liczne **zastawki kieszonkowate** | bardzo niskie ciśnienie (bliskie zeru przy sercu), wolny przepływ | doprowadzają krew do serca; powrót krwi z nóg wspomagają zastawki oraz **pompa mięśniowa** (skurcze mięśni szkieletowych) i ruchy oddechowe klatki piersiowej |

Praca serca i sprężystość tętnic kształtują dwie wartości mierzone ciśnieniomierzem. **Ciśnienie skurczowe** (górna wartość, ok. $120\text{ mmHg}$) to najwyższe ciśnienie wywierane na ściany tętnic w chwili skurczu lewej komory. **Ciśnienie rozkurczowe** (dolna wartość, ok. $80\text{ mmHg}$) to najniższe ciśnienie utrzymujące się w tętnicach podczas rozkurczu serca – dzięki sprężystym ścianom tętnic nie spada ono do zera.

## Układ limfatyczny i rola limfy

Na początku naczyń włosowatych wysokie ciśnienie krwi wypycha część wody z rozpuszczonymi substancjami do przestrzeni międzykomórkowych jako **płyn tkankowy**. Większość płynu wraca do krwi na końcu naczyń włosowatych dzięki ciśnieniu onkotycznemu białek osocza, ale codziennie około $2\text{–}3\text{ litrów}$ płynu pozostaje w tkankach.

Zbiera go **układ limfatyczny (chłonny)** – otwarty, jednokierunkowy system ślepo zakończonych włośniczek limfatycznych, większych naczyń z zastawkami oraz narządów limfatycznych. Płyn wpływający do tych naczyń nazywamy **limfą (chłonką)** – nie jest to krew (nie zawiera erytrocytów) i nie krąży w zamkniętej pętli napędzanej przez serce. Ma skład zbliżony do osocza, lecz zawiera mniej białek, liczne limfocyty oraz (po posiłku w naczyniach jelitowych) kropelki tłuszczów.

```scene
model: biologia/uklad-limfatyczny
title: Układ limfatyczny człowieka i praca węzła chłonnego
caption: 'Przełącz widok na „węzeł chłonny” i przesuń etap zakażenia (0–3), aby zobaczyć, jak węzeł filtruje bakterie i uruchamia namnażanie limfocytów.'
height: 480
start: steps
params: { widok: cialo, etap: 0, przeplyw: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: cialo
    options:
      - { value: cialo, label: cały układ }
      - { value: wezel, label: węzeł chłonny }
  - { id: etap, label: Etap w węźle (0–3), type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: przeplyw, label: Przepływ limfy, type: toggle, value: false }
steps:
  - title: Jednokierunkowa droga limfy z tkanek do krwi
    text: 'Naczynia limfatyczne zbierają nadmiar płynu tkankowego ze wszystkich tkanek (zapobiegając obrzękom) i uchodzą głównym przewodem piersiowym do dużych żył podobojczykowych w pobliżu serca.'
    focus: ujscie
    state: { widok: cialo, etap: 0, przeplyw: true }
  - title: Narządy limfatyczne i węzły chłonne
    text: 'Na trasie naczyń leżą skupiska węzłów chłonnych (szyjne, pachowe, pachwinowe, brzuszne). Do narządów układu należą też migdałki, grasica oraz śledziona filtrująca krew.'
    focus: sledziona
    state: { widok: cialo, etap: 0, przeplyw: false }
  - title: Węzeł chłonny podczas infekcji
    text: 'Gdy limfa przynosi z rany bakterie, makrofagi w węźle pochłaniają je, a limfocyty rozpoznają antygeny, gwałtownie się mnożą i wytwarzają przeciwciała – stąd wyczuwalne powiększenie węzłów podczas choroby.'
    focus: limfocyty
    state: { widok: wezel, etap: 2, przeplyw: true }
parts:
  - id: migdalki
    name: Migdałki
    text: 'Skupiska tkanki limfatycznej w gardle stanowiące pierwszą linię kontroli wdychanego powietrza i pokarmu.'
  - id: wezly-szyjne
    name: Węzły chłonne szyjne
    text: 'Filtrują limfę spływającą z głowy i szyi; często powiększają się przy infekcjach gardła.'
  - id: ujscie
    name: Ujście przewodu limfatycznego do żyły
    text: 'Miejsce, w którym oczyszczona limfa wraca do krwiobiegu ustrojowego.'
  - id: grasica
    name: Grasica
    text: 'Centralny narząd limfatyczny, w którym dojrzewają limfocyty T.'
  - id: wezly-pachowe
    name: Węzły chłonne pachowe
    text: 'Odbierają limfę z kończyn górnych i ścian klatki piersiowej.'
  - id: sledziona
    name: Śledziona
    text: 'Filtruje krew, niszczy zużyte erytrocyty i stanowi ważne centrum odpornościowe.'
  - id: naczynia-limfatyczne
    name: Naczynia limfatyczne
    text: 'Cienkościenne przewody z zastawkami prowadzące limfę jednokierunkowo w stronę serca.'
  - id: wezly-pachwinowe
    name: Węzły chłonne pachwinowe
    text: 'Filtrują limfę spływającą z kończyn dolnych.'
  - id: naczynia-doprowadzajace
    name: Naczynia doprowadzające
    text: 'Wprowadzają limfę z tkanek (wraz z ewentualnymi patogenami) do wnętrza węzła.'
  - id: limfocyty
    name: Grudki z limfocytami
    text: 'Miejsce rozpoznawania antygenów, szybkiego namnażania limfocytów i syntezy przeciwciał.'
  - id: komorki-zerne
    name: Komórki żerne (makrofagi)
    text: 'Wyłapują i fagocytują drobnoustroje oraz prezentują ich antygeny limfocytom.'
  - id: naczynie-odprowadzajace
    name: Naczynie odprowadzające
    text: 'Odprowadza z wnęki węzła oczyszczoną limfę wzbogaconą w przeciwciała i limfocyty.'
```

Układ limfatyczny pełni w organizmie trzy kluczowe funkcje. Funkcja **drenażowa** polega na odprowadzaniu nadmiaru płynu tkankowego i białek, co zapobiega obrzękom. Funkcja **transportowa** obejmuje przenoszenie tłuszczów i witamin A, D, E i K z jelit, a **odpornościowa** – filtrację patogenów w węzłach i namnażanie limfocytów.

## Choroby układu krążenia, styl życia i diagnostyka

Choroby układu krążenia są najczęstszą przyczyną zgonów w krajach rozwiniętych. W ogromnej większości wynikają ze **stylu życia**: diety bogatej w tłuszcze nasycone, tłuszcze trans i sól, palenia tytoniu, braku ruchu, otyłości oraz przewlekłego stresu.

- **Miażdżyca:** przewlekły proces zapalny w ścianach tętnic. Pod śródbłonkiem odkładają się złogi cholesterolu (z lipoprotein LDL) i komórki zapalne, tworząc **blaszkę miażdżycową**, która zwęża światło naczynia i usztywnia jego ścianę.
- **Choroba wieńcowa i zawał mięśnia sercowego:** gdy blaszki miażdżycowe zwężają tętnice wieńcowe, serce otrzymuje za mało tlenu (choroba wieńcowa). Pęknięcie blaszki uruchamia krzepnięcie – **zakrzep** całkowicie zamyka tętnicę, a pozbawiony tlenu fragment mięśnia sercowego obumiera (**zawał serca**).
- **Udar mózgu:** gwałtowne uszkodzenie tkanki mózgowej wskutek zamknięcia tętnicy mózgowej przez zakrzep lub zator (**udar niedokrwienny** – najczęstszy) albo pęknięcia ściany naczynia (**udar krwotoczny**, częsty w nieleczonym nadciśnieniu).
- **Nadciśnienie tętnicze:** trwale podwyższone ciśnienie krwi ($\ge 140/90\text{ mmHg}$ w powtarzalnych pomiarach spoczynkowych). Niszczy śródbłonek naczyń, przyspiesza miażdżycę, przeciąża lewą komorę serca i uszkadza nerki.
- **Żylaki:** trwałe poszerzenie i poskręcanie powierzchownych żył (najczęściej kończyn dolnych) spowodowane niewydolnością zastawek żylnych i zastojem krwi – sprzyja im długotrwała praca stojąca lub siedząca bez ruchu oraz otyłość.

```scene
model: biologia/pomiar-cisnienia
title: Pomiar ciśnienia tętniczego oraz rozwój miażdżycy i zawału
caption: 'W pierwszym widoku zobacz, jak ciśnieniomierz wyznacza ciśnienie skurczowe i rozkurczowe. Przełącz widok na „tętnica wieńcowa” i przesuń etap (0–3), aby prześledzić pęknięcie blaszki miażdżycowej.'
height: 480
start: steps
params: { widok: pomiar, mankiet: 180, skurczowe: 120, rozkurczowe: 80, tetno: 72, wynik: false, etap: 0 }
controls:
  - id: widok
    label: Widok
    type: choice
    value: pomiar
    options:
      - { value: pomiar, label: pomiar ciśnienia }
      - { value: tetnica, label: tętnica wieńcowa }
  - { id: mankiet, label: Ciśnienie w mankiecie (mmHg), type: slider, min: 0, max: 200, step: 5, value: 180 }
  - { id: etap, label: Etap miażdżycy (0–3), type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Jak działa pomiar ciśnienia tętniczego?
    text: 'Napompowany mankiet całkowicie zamyka tętnicę ramienną. Podczas powolnego spuszczania powietrza pierwsze przeciśnięcie się krwi wyznacza ciśnienie skurczowe (tu 120 mmHg), a powrót płynnego przepływu – rozkurczowe (80 mmHg).'
    focus: wykres
    state: { widok: pomiar, mankiet: 100, wynik: true }
  - title: Blaszka miażdżycowa zwęża tętnicę wieńcową
    text: 'Wieloletnie odkładanie lipidów (cholesterolu) i włóknienie ściany tworzy blaszkę miażdżycową, która ogranicza dopływ tlenu do mięśnia sercowego podczas wysiłku.'
    focus: blaszka
    state: { widok: tetnica, etap: 2 }
  - title: Pęknięcie blaszki i zawał mięśnia sercowego
    text: 'Pęknięcie blaszki uruchamia kaskadę krzepnięcia wewnątrz naczynia. Zakrzep zamyka tętnicę wieńcową, powodując martwicę odciętego fragmentu mięśnia sercowego.'
    focus: zakrzep
    state: { widok: tetnica, etap: 3 }
parts:
  - id: mankiet
    name: Mankiet ciśnieniomierza
    text: 'Wywiera kontrolowany ucisk na tętnicę ramienną na wysokości serca.'
  - id: tetnica-ramienna
    name: Tętnica ramienna
    text: 'Główna tętnica ramienia, na której mierzy się ciśnienie skurczowe i rozkurczowe.'
  - id: aparat
    name: Wyświetlacz ciśnieniomierza
    text: 'Podaje ciśnienie skurczowe, rozkurczowe (w mmHg) oraz tętno.'
  - id: wykres
    name: Wykres pomiaru
    text: 'Zestawia opadające ciśnienie w mankiecie z falą ciśnienia w tętnicy.'
  - id: skurczowe
    name: Ciśnienie skurczowe
    text: 'Najwyższe ciśnienie w tętnicach podczas skurczu lewej komory.'
  - id: rozkurczowe
    name: Ciśnienie rozkurczowe
    text: 'Najniższe ciśnienie utrzymywane w tętnicach podczas rozkurczu serca.'
  - id: sciana
    name: Zdrowa ściana tętnicy
    text: 'Gładki śródbłonek i elastyczna ściana zapewniają swobodny przepływ krwi.'
  - id: zlogi
    name: Złogi cholesterolu
    text: 'Wczesne nagromadzenie lipidów pod śródbłonkiem tętnicy.'
  - id: blaszka
    name: Blaszka miażdżycowa
    text: 'Zwęża światło naczynia i podnosi opór przepływu, prowadząc do niedokrwienia.'
  - id: zakrzep
    name: Zakrzep
    text: 'Skrzep powstały po pęknięciu blaszki całkowicie blokujący przepływ krwi.'
  - id: miesien-sercowy
    name: Mięsień sercowy
    text: 'Tkanka zaopatrywana przez tętnicę wieńcową; bez tlenu obumiera w ciągu kilkudziesięciu minut.'
```

Wczesne wykrycie zagrożeń zapewniają trzy podstawowe, łatwo dostępne badania profilaktyczne:

- **Pomiar ciśnienia tętniczego:** wykrywa bezobjawowe nadciśnienie, zanim uszkodzi serce, mózg i nerki.
- **Badania krwi (morfologia i lipidogram):** morfologia ujawnia niedokrwistość (anemię), stany zapalne i zaburzenia liczby płytek; lipidogram określa stężenie cholesterolu całkowitego, frakcji **LDL** (sprzyjającej miażdżycy), ochronnej frakcji **HDL** oraz trójglicerydów.
- **EKG (elektrokardiografia):** nieinwazyjny zapis aktywności elektrycznej układu bodźcoprzewodzącego i mięśnia sercowego. Wykrywa zaburzenia rytmu (arytmie), niedokrwienie oraz świeży lub przebyty zawał serca.

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Która sekwencja poprawnie opisuje kluczowe reakcje końcowe kaskady krzepnięcia krwi?'
    options:
      - text: 'Fibryna przekształca trombinę w rozpuszczalny fibrynogen przy udziale jonów sodu.'
        feedback: 'Kolejność jest odwrotna: to aktywna trombina przekształca rozpuszczalny fibrynogen w nierozpuszczalną fibrynę.'
      - text: 'Trombokinaza (w obecności jonów $\text{Ca}^{2+}$) aktywuje protrombinę do trombiny, a trombina przekształca rozpuszczalny fibrynogen w nierozpuszczalne włókna fibryny.'
        correct: true
      - text: 'Hemoglobina łączy się z albuminami, tworząc stałą błonę zamykającą ranę.'
        feedback: 'Hemoglobina transportuje tlen, a albuminy regulują ciśnienie osmotyczne – sieć skrzepu buduje fibryna.'
    explanation: 'Kaskada krzepnięcia prowadzi do powstania aktywnej trombiny (wymaga m.in. $\text{Ca}^{2+}$ i czynników zależnych od witaminy K), która zamienia fibrynogen w nierozpuszczalną sieć fibryny.'
  - question: 'Dlaczego ściany żył w kończynach dolnych są cieńsze niż ściany tętnic i zawierają zastawki kieszonkowate?'
    options:
      - text: 'Ponieważ krew płynie w żyłach pod niskim ciśnieniem wbrew grawitacji, więc cienkie ściany wystarczają, a zastawki i skurcze mięśni zapobiegają jej cofaniu się.'
        correct: true
      - text: 'Ponieważ w żyłach panuje znacznie wyższe ciśnienie krwi niż w aorcie.'
        feedback: 'Najwyższe ciśnienie panuje w aorcie i dużych tętnicach, a najniższe w żyłach.'
      - text: 'Ponieważ żyły są głównym miejscem wymiany gazowej i muszą przepuszczać tlen przez swoją ścianę.'
        feedback: 'Wymiana gazów i substancji z tkankami zachodzi w naczyniach włosowatych (kapilarach), a nie w żyłach.'
    explanation: 'Niskie ciśnienie żylne nie wymaga grubej, sprężystej ściany, ale wymaga mechanizmu zapobiegającego cofaniu się krwi w dół – tę funkcję pełnią zastawki współpracujące z pompą mięśniową.'
  - question: 'Jakim bezpośrednim skutkiem w tkankach objawia się zablokowanie dużego naczynia limfatycznego (np. po operacji lub zakażeniu)?'
    options:
      - text: 'Nagłym wzrostem liczby erytrocytów w jamie ustnej.'
        feedback: 'Limfa nie zawiera erytrocytów, a niedrożność naczyń limfatycznych nie zwiększa ich produkcji.'
      - text: 'Gromadzeniem się nadmiaru płynu tkankowego i powstaniem wyraźnego obrzęku limfatycznego w tej części ciała.'
        correct: true
      - text: 'Całkowitym zatrzymaniem skurczów lewej komory serca.'
        feedback: 'Pracę serca napędza układ bodźcoprzewodzący; zamknięcie lokalnego naczynia limfatycznego powoduje miejscowy zastój płynu.'
    explanation: 'Jedną z podstawowych funkcji układu limfatycznego jest odprowadzanie nadmiaru płynu tkankowego i białek z powrotem do krwiobiegu. Zablokowanie odpływu natychmiast powoduje obrzęk.'
  - question: 'W jaki sposób pęknięcie blaszki miażdżycowej w tętnicy wieńcowej prowadzi do zawału mięśnia sercowego?'
    options:
      - text: 'Na pękniętej blaszce tworzy się zakrzep, który całkowicie zamyka światło tętnicy i odcina dopływ tlenu do zaopatrywanego fragmentu mięśnia sercowego.'
        correct: true
      - text: 'Pęknięta blaszka przekształca krew utlenowaną w limfę i niszczy węzeł zatokowo-przedsionkowy.'
        feedback: 'Krew nie zamienia się w limfę – bezpośrednią przyczyną zawału jest ostre niedokrwienie i martwica kardiomiocytów.'
      - text: 'Pęknięcie blaszki otwiera zastawkę mitralną na stałe i obniża poziom cholesterolu do zera.'
        feedback: 'Pęknięcie blaszki w tętnicy wieńcowej wyzwala wykrzepianie w jej świetle i blokuje przepływ krwi.'
    explanation: 'Odsłonięcie wnętrza pękniętej blaszki miażdżycowej aktywuje płytki krwi i kaskadę krzepnięcia. Powstały zakrzep blokuje tętnicę wieńcową, wywołując martwicę niedokrwionego obszaru serca.'
```

## Podsumowanie

- **Krew** składa się z **osocza** (ok. $55\%$: woda, albuminy, globuliny, fibrynogen, jony i metabolity) oraz **elementów morfotycznych** (ok. $45\%$: bezjądrzaste dwuwklęsłe **erytrocyty**, ruchliwe **leukocyty** i płytki krwi – **trombocyty**).
- **Krzepnięcie krwi** chroni homeostazę przed wykrwawieniem poprzez kaskadę enzymatyczną: płytki i trombokinaza (z $\text{Ca}^{2+}$ i witaminą K) aktywują protrombinę w **trombinę**, która przekształca fibrynogen w sieć włókien **fibryny**.
- **Tętnice** mają grube, sprężyste ściany znoszące wysokie ciśnienie, **naczynia włosowate** jednowarstwowy śródbłonek do wymiany substancji, a **żyły** cieńsze ściany z zastawkami wspomagającymi powrót krwi do serca.
- **Układ limfatyczny** odprowadza nadmiar płynu tkankowego (zapobiegając obrzękom), transportuje wchłonięte w jelitach tłuszcze oraz uczestniczy w odporności (filtracja limfy w węzłach chłonnych, śledziona, grasica, migdałki).
- Profilaktyka **miażdżycy, choroby wieńcowej, zawału serca, udaru, nadciśnienia i żylaków** wymaga zdrowego stylu życia oraz regularnych badań diagnostycznych: **pomiaru ciśnienia tętniczego, EKG i badań krwi** (morfologii oraz lipidogramu).
