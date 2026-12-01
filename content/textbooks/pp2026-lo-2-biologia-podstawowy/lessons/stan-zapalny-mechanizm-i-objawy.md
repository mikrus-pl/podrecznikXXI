---
title: "Stan zapalny: dlaczego zranione miejsce puchnie, czerwienieje, boli i jest gorące?"
requirements: ["V.3.1", "V.3.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz biologiczny sens ostrego stanu zapalnego jako celowej, nieswoistej reakcji obronnej i naprawczej organizmu,
  - odtworzysz krok po kroku mechanizm reakcji zapalnej – od uwolnienia histaminy i cytokin po napływ osocza, diapedezę leukocytów i fagocytozę,
  - powiążesz pięć klasycznych objawów stanu zapalnego z konkretnymi zmianami zachodzącymi w naczyniach krwionośnych i tkance,
  - odróżnisz pożyteczny ostry stan zapalny od szkodliwego przewlekłego stanu zapalnego.
keywords: [stan zapalny, histamina, mastocyty, neutrofile, makrofagi, fagocytoza, obrzęk, zapalenie przewlekłe]
---

## Drzazga w palcu – awaria czy akcja ratunkowa?

Podczas prac w ogrodzie albo przesuwania drewnianej ławki wbijasz sobie w palec drobną drzazgę. Nawet jeśli szybko ją wyciągniesz, po kilku godzinach wokół ranki dzieje się coś znajomego: skóra robi się intensywnie czerwona, wyraźnie cieplejsza niż na sąsiednim palcu, lekko spuchnięta i pulsująco bolesna przy każdym dotknięciu. Zginanie palca staje się niewygodne.

W codziennym języku mówimy wtedy z niepokojem: „O nie, wdało się zapalenie!”. Kojarzymy stan zapalny z chorobą, błędem albo słabością organizmu. Tymczasem fizjologia pokazuje coś dokładnie odwrotnego: **ostry stan zapalny nie jest awarią, lecz genialnie zorganizowaną akcją ratunkową!** Bez niego nawet zwykłe otarcie kolana mogłoby skończyć się groźnym zakażeniem całego organizmu.

Każdy z pięciu nieprzyjemnych objawów – zaczerwienienie, ciepło, obrzęk, ból i ograniczenie ruchu – ma precyzyjną przyczynę biologiczną. Zobaczmy, co tak naprawdę dzieje się pod skórą minutę po minucie.

## Co tu się naprawdę dzieje? Alarm i blokada pod mikroskopem

Najpierw obejrzyj całą akcję w przekroju skóry – nazwy komórek i sygnałów poznasz krok po kroku.

```scene
model: biologia/stan-zapalny-i-mikrobiota
title: Drzazga pod skórą – ostry stan zapalny krok po kroku
caption: 'Schematyczny przekrój skóry z naczyniem krwionośnym, bez skali. Liczba komórek i cząsteczek jest umowna, a wydarzenia trwające minuty i godziny scena pokazuje w kilka sekund. Przełącznik „Odtwarzaj” przechodzi przez wszystkie etapy i sam się wyłącza.'
height: 470
start: steps
markers: false
params: { widok: zapalenie, etap: 0, odtwarzaj: false }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 6, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Drzazga i bakterie
    text: 'Drzazga przebiła naskórek i wniosła do tkanki bakterie (różowe pałeczki). W tkance czuwają dwie komórki: **komórka tuczna** z żółtymi ziarnami i **makrofag**. Pod spodem płynie krew w drobnym naczyniu – jego ściana jest szczelna.'
    state: { etap: 0, odtwarzaj: false }
  - title: Alarm chemiczny
    text: 'Komórka tuczna wyrzuca zawartość ziaren – **histaminę**. Żółte kropki rozchodzą się po tkance i docierają do ściany naczynia.'
    focus: histamina
    state: { etap: 1, odtwarzaj: false }
  - title: Naczynie szersze i nieszczelne
    text: 'Pod wpływem histaminy naczynie się **rozszerza** – płynie nim więcej ciepłej krwi, więc skóra czerwienieje i robi się cieplejsza. Komórki ściany **odsuwają się od siebie**. Przez szczeliny do tkanki przechodzi osocze i skóra się uwypukla: to **obrzęk**.'
    state: { etap: 2, odtwarzaj: false }
  - title: Neutrofile wychodzą z naczynia
    text: 'Białe krwinki z płatowatym jądrem to **neutrofile**. Przeciskają się przez szczeliny w ścianie naczynia i idą tam, gdzie sygnałów alarmowych jest najwięcej – w stronę bakterii.'
    focus: neutrofile
    state: { etap: 3, odtwarzaj: false }
  - title: Skąd ból?
    text: 'Płyn, który zebrał się w tkance, uciska **zakończenie nerwowe**, a mediatory zapalne dodatkowo je uwrażliwiają. Nerw wysyła sygnał bólu – dzięki temu oszczędzasz zranione miejsce.'
    focus: nerw
    state: { etap: 4, odtwarzaj: false }
  - title: Fagocytoza
    text: 'Neutrofile i makrofag otaczają bakterie błoną, zamykają je w pęcherzykach i trawią. Policz: wszystkie bakterie są już we wnętrzu komórek żernych.'
    state: { etap: 5, odtwarzaj: false }
  - title: Wygaszenie
    text: 'Bakterii już nie ma, drzazga została usunięta. Histamina znika, naczynie wraca do zwykłej średnicy i szczelności, a płyn odpływa z tkanki. Makrofag sprząta resztki i tkanka może się goić.'
    state: { etap: 6, odtwarzaj: false }
  - title: Cała akcja jeszcze raz
    text: 'Włącz **„Odtwarzaj”**. Przy każdym objawie zatrzymaj się i nazwij jego przyczynę: co zmieniło się w naczyniu albo w tkance?'
    state: { etap: 0, odtwarzaj: false }
parts:
  - id: skora
    name: Naskórek
    text: 'Bariera, którą przerwała drzazga. Przy rozszerzonych naczyniach skóra nad nimi czerwienieje i jest cieplejsza.'
  - id: drzazga
    name: Drzazga
    text: 'Uszkadza komórki i wnosi bakterie z powierzchni drewna i skóry.'
  - id: bakterie
    name: Bakterie
    text: 'Dostały się do tkanki razem z drzazgą. Komórki tkanki rozpoznają typowe składniki ich ścian.'
  - id: komorka-tuczna
    name: Komórka tuczna (mastocyt)
    text: 'Komórka strażnicza tkanki. W ziarnach przechowuje gotową histaminę i uwalnia ją w chwili zagrożenia.'
  - id: histamina
    name: Histamina
    text: 'Mediator zapalny. Rozszerza drobne naczynia i sprawia, że komórki ich ściany odsuwają się od siebie.'
  - id: naczynie
    name: Naczynie krwionośne
    text: 'Jego ścianę tworzą komórki śródbłonka. W stanie zapalnym jest szersze i bardziej przepuszczalne.'
  - id: osocze
    name: Osocze w tkance
    text: 'Płyn, który przeszedł przez szczeliny w ścianie naczynia. Niesie białka krzepnięcia i białka obronne; jego nadmiar to obrzęk.'
  - id: neutrofile
    name: Neutrofile
    text: 'Białe krwinki, które jako pierwsze docierają na miejsce. Przeciskają się przez ścianę naczynia (diapedeza) i pochłaniają bakterie.'
  - id: makrofag
    name: Makrofag
    text: 'Duża komórka żerna tkanki. Pochłania bakterie i resztki komórek, a na końcu pomaga wygasić zapalenie.'
  - id: nerw
    name: Zakończenie nerwowe
    text: 'Receptor bólu. Pobudza go ucisk obrzękniętej tkanki, a prostaglandyny i bradykinina obniżają jego próg pobudzenia.'
```

Gdy drzazga przebija naskórek, niszczy dziesiątki komórek i wprowadza w głąb tkanki tysiące bakterii z powierzchni drewna oraz skóry. Zanim do gry wkroczy wyspecjalizowana odporność swoista (przeciwciała), trzeba natychmiast zatrzymać intruzów na miejscu.

W tkance podskórnej bez przerwy pełnią wartę komórki strażnicze: **makrofagi tkankowe** oraz **komórki tuczne (mastocyty)**. Na swoich błonach mają one receptory rozpoznające zarówno fragmenty rozbitych własnych komórek, jak i typowe wzorce chemiczne ścian bakteryjnych. W chwili zagrożenia strażnicy naciskają chemiczny przycisk alarmowy – uwalniają **mediatory stanu zapalnego**, z których najważniejsze to:

- **histamina** (wyrzucana błyskawicznie z pęcherzyków mastocytów),
- **cytokiny zapalne** (chemiczne komunikaty wzywające posiłki z krwiobiegu),
- **prostaglandyny** (związki lipidowe wzmacniające rozszerzenie naczyń i uwrażliwiające receptory bólowe).

Pod wpływem histaminy w najbliższych naczyniach włosowatych i drobnych tętniczkach zachodzą **dwie kluczowe zmiany**: naczynia **rozszerzają się** (żeby dostarczyć więcej krwi z obrońcami), a komórki budujące ich ścianę – **śródbłonek** – lekko się od siebie odsuwają, zwiększając **przepuszczalność ściany naczynia**.

```text
  ZDROWY STAN (przed urazem):
  ===================================================================
  [komorka srodblonka][komorka srodblonka][komorka srodblonka]  <- szczelna sciana
       --->  (erytrocyt)     (neutrofil)   --->                 <- normalny przeplyw
  [komorka srodblonka][komorka srodblonka][komorka srodblonka]
  ===================================================================

  OSTRY STAN ZAPALNY (po uwolnieniu histaminy i cytokin):
            bakterie * * *   <-- sygnaly chemiczne (chemotaksja)
                 ^     ^
       osocze    |  (neutrofil przeciaga sie przez szczeline = diapedeza)
  ===============|=====|=============================================
  [srodblonek]   |  [srodblonek]     [srodblonek]               <- rozszczelniona sciana
                 ^
       =======>  (wieksza srednica naczynia = wiecej cieplej krwi)  =======>
  [srodblonek]      [srodblonek]     [srodblonek]
  ===================================================================
```

Dlaczego naczynie musi przeciekać? Bo białe krwinki (leukocyty) i białka obronne płyną wewnątrz naczyń, a bitwa toczy się **poza naczyniem – w tkance**. Rozszerzenie tętniczek doprowadzających wpuszcza do sieci naczyń włosowatych większą objętość krwi (stąd zaczerwienienie i ciepło), natomiast w poszerzonych drobnych żyłkach krew wyraźnie zwalnia. Dzięki temu białe krwinki zahaczają się o ściany śródbłonka i przeciskają przez powstałe szczeliny (**diapedeza**). Następnie wędrują w stronę rosnącego stężenia sygnałów alarmowych (**chemotaksja**), niczym strażacy jadący za dymem i syreną.

```steps
title: Przebieg ostrego stanu zapalnego krok po kroku
steps:
  - icon: 🪵
    title: 1. Uszkodzenie tkanki i wtargnięcie patogenów
    text: Drzazga przerywa ciągłość skóry (naturalną barierę fizyczną). Uszkodzone komórki i wnikające bakterie zostają natychmiast wykryte przez obecne w tkance **makrofagi** oraz **komórki tuczne (mastocyty)**.
  - icon: 🚨
    title: 2. Wyrzut mediatorów zapalnych
    text: Mastocyty uwalniają **histaminę**, a komórki uszkodzone i odpornościowe wydzielają **cytokiny** oraz **prostaglandyny**. To chemiczny alarm dla pobliskich naczyń krwionośnych i zakończeń nerwowych.
  - icon: 🩸
    title: 3. Rozszerzenie i rozszczelnienie naczyń
    text: Tętniczki doprowadzające krew rozszerzają się – do okolicy rany napływa znacznie więcej ciepłej krwi (stąd **zaczerwienienie** i **ocieplenie**). Jednocześnie między komórkami śródbłonka otwierają się szczeliny, przez które do tkanki przechodzi **osocze** (z białkami krzepnięcia i czynnikami obronnymi) – powstaje **obrzęk**.
  - icon: 🛡️
    title: '4. Przybycie leukocytów i fagocytoza'
    text: 'Przez szczeliny w ścianie naczyń przeciskają się białe krwinki (**diapedeza**): jako pierwsze docierają szybkie **neutrofile**, a w kolejnych godzinach **monocyty**, które w tkance dojrzewają do żarłocznych **makrofagów**. Komórki te pochłaniają i trawią bakterie oraz resztki martwych komórek (**fagocytoza**).'
  - icon: 🩹
    title: '5. Wygaszenie zapalenia i naprawa tkanki'
    text: 'Gdy intruzi zostaną zniszczeni, makrofagi przełączają się na tryb „sprzątania i odbudowy”: usuwają martwe neutrofile (których nagromadzenie czasem tworzy widoczną **ropę**), uwalniają sygnały wygaszające zapalenie i pobudzają podziały komórek, aby rana mogła się zagoić.'
done: Mechanizm opanowany!
```

```callout
kind: definicja
title: Stan zapalny (zapalenie)
text: '**Stan zapalny** to nieswoista, miejscowa (a przy rozległym urazie lub zakażeniu – także ogólnoustrojowa) reakcja obronna unaczynionej tkanki na czynnik uszkadzający: patogeny, uraz mechaniczny, oparzenie, odmrożenie czy substancje drażniące. Jego celem jest **zneutralizowanie i odizolowanie przyczyny uszkodzenia**, usunięcie zniszczonych komórek oraz uruchomienie procesu gojenia.'
```

## Pięć klasycznych objawów – fizjologia zamiast zgadywania

Już niemal dwa tysiące lat temu rzymski uczony Aulus Korneliusz Celsus opisał cztery zewnętrzne oznaki zapalenia, a w XIX wieku niemiecki lekarz Rudolf Virchow dodał piątą. Dziś nie musisz uczyć się ich na pamięć jako suchej wyliczanki – każdy z tych pięciu objawów wynika bezpośrednio z tego, co przed chwilą działo się w naczyniu krwionośnym!

| polski objaw | nazwa łacińska | co dokładnie go wywołuje? | po co to organizmowi? |
|---|---|---|---|
| **zaczerwienienie** | *rubor* | rozszerzenie drobnych naczyń krwionośnych i większa ilość utlenowanej krwi blisko powierzchni tkanki | szybki transport leukocytów, tlenu i składników odżywczych na miejsce bitwy |
| **ocieplenie** | *calor* | napływ większej objętości ciepłej krwi z wnętrza ciała (ok. $37\text{ }^\circ\text{C}$) do chłodniejszej zazwyczaj skóry (ok. $28\text{–}33\text{ }^\circ\text{C}$) oraz przyspieszony metabolizm aktywnych komórek | wyższa temperatura przyspiesza reakcje biochemiczne naprawy i utrudnia namnażanie części drobnoustrojów |
| **obrzęk** | *tumor* | zwiększona przepuszczalność ścian naczyń i przechodzenie osocza oraz białych krwinek do przestrzeni międzykomórkowej | rozcieńczenie ewentualnych toksyn, dostarczenie białek krzepnięcia (tworzących „siatkę” blokującą rozsiew bakterii) i dopełniacza |
| **ból** | *dolor* | ucisk obrzękniętej tkanki na zakończenia nerwowe (nocyceptory) oraz ich chemiczne uwrażliwienie przez prostaglandyny i bradykininę | sygnał ostrzegawczy, który zmusza do oszczędzania i ochrony zranionego miejsca przed kolejnym urazem |
| **ograniczenie funkcji** | *functio laesa* | ból, mechaniczna sztywność wywołana obrzękiem oraz przejściowe uszkodzenie struktury tkanki | unieruchomienie chorego obszaru (np. skręconego stawu), aby przyspieszyć gojenie |

```callout
kind: ciekawostka
title: Dlaczego tabletka przeciwbólowa zmniejsza obrzęk i ból?
text: 'Popularne niesteroidowe leki przeciwzapalne (np. ibuprofen czy kwas acetylosalicylowy) hamują działanie enzymu zwanego **cyklooksygenazą (COX)**, który odpowiada za produkcję **prostaglandyn**. Kiedy spada stężenie prostaglandyn, receptory bólowe przestają być tak silnie pobudzane, a naczynia słabiej się rozszerzają – ból, obrzęk i gorączka maleją. Pamiętaj jednak, że taki lek **nie zabija bakterii**, a jedynie wycisza objawy reakcji zapalnej.'
```

## Kiedy obrońca zaczyna szkodzić? Zapalenie ostre a przewlekłe

Skoro stan zapalny jest tak użyteczny, dlaczego lekarze ostrzegają przed „przewlekłym stanem zapalnym”? Wyobraź sobie straż pożarną gaszącą ogień w jednym pokoju. Jeśli akcja trwa godzinę, a potem woda zostaje zakręcona, dom udaje się uratować i wyremontować. Jeśli jednak strażacy laliby wodę przez trzy lata bez przerwy, nawet po zgaszeniu ognia, cały budynek zgniłby i zawalił się od wilgoci.

Dokładnie tak różni się **zapalenie ostre** od **zapalenia przewlekłego**:

- W **zapaleniu ostrym** reakcja jest gwałtowna, ale krótka (trwa od kilkudziesięciu minut do kilku dni). Po usunięciu zagrożenia aktywują się sygnały wygaszające i tkanka wraca do normy.
- W **zapaleniu przewlekłym** bodziec uszkadzający nie znika (np. dym tytoniowy w oskrzelach, nieleczone zakażenie, nadmiar trzewnej tkanki tłuszczowej wydzielającej cytokiny prozapalne albo błąd układu odpornościowego w chorobie autoimmunologicznej, takiej jak reumatoidalne zapalenie stawów). Alarm pali się miesiącami lub latami. Enzymy i reaktywne formy tlenu uwalniane przez komórki odpornościowe stopniowo niszczą zdrowe własne tkanki i prowadzą do ich włóknienia, miażdżycy czy uszkodzenia stawów.

| cecha | ostry stan zapalny | przewlekły stan zapalny |
|---|---|---|
| **czas trwania** | krótki (godziny – kilka dni) | długi (tygodnie, miesiące, lata) |
| **główne komórki na miejscu** | najpierw neutrofile, potem makrofagi | głównie makrofagi i limfocyty |
| **wyraźne objawy miejscowe** | zwykle wyraźne (zaczerwienienie, ciepło, obrzęk, ból) | często łagodne lub ukryte („tli się” po cichu), z postępującym niszczeniem tkanki |
| **typowy skutek** | usunięcie patogenu/urazu i wygojenie tkanki | powolne uszkadzanie własnych tkanek, bliznowacenie, choroby przewlekłe |
| **przykłady** | drzazga w palcu, skręcona kostka, ostre zapalenie gardła | przewlekłe zapalenie oskrzeli palacza, reumatoidalne zapalenie stawów, proces miażdżycowy w tętnicach |

```callout
kind: uwaga
title: Kiedy ostry stan zapalny wymaga pilnej pomocy lekarza?
text: 'Choć miejscowy stan zapalny przy drobnym skaleczeniu jest naturalny, **nie zawsze organizm poradzi sobie bez wsparcia**. Pilna konsultacja lekarska jest konieczna, gdy zaczerwienienie i obrzęk szybko się powiększają, pojawia się wysoka gorączka i dreszcze, narasta bolesny ropień, z rany sączy się gęsta ropa o nieprzyjemnym zapachu lub na skórze widać czerwone smugi biegnące w górę kończyny (oznaka zapalenia naczyń chłonnych). Skrajnie rozległa, niekontrolowana odpowiedź zapalna na zakażenie może bowiem prowadzić do groźnej dla życia **sepsy**.'
```

## Poćwicz w praktyce

```order
task: Ułóż etapy ostrego stanu zapalnego po wbiciu drzazgi w prawidłowej kolejności.
items:
  - Drzazga uszkadza komórki skóry i wprowadza bakterie, co wykrywają tkankowe makrofagi i mastocyty.
  - Mastocyty uwalniają histaminę, a komórki wydzielają cytokiny i prostaglandyny.
  - Drobne naczynia krwionośne rozszerzają się, a ich ściany stają się bardziej przepuszczalne dla osocza.
  - Neutrofile i monocyty przeciskają się ze światła naczyń do tkanki (diapedeza) i kierują ku bakteriom.
  - Leukocyty pochłaniają i trawią bakterie (fagocytoza), a następnie uruchamiane jest wygaszenie zapalenia i gojenie.
```

```match
title: Połącz objaw stanu zapalnego z jego bezpośrednią przyczyną fizjologiczną
pairs:
  - { left: 'zaczerwienienie (rubor)', right: 'rozszerzenie drobnych naczyń i napływ większej ilości krwi do okolicy urazu' }
  - { left: 'obrzęk (tumor)', right: 'przenikanie osocza i białych krwinek przez rozszczelniony śródbłonek do tkanki' }
  - { left: 'ból (dolor)', right: 'ucisk obrzęku na zakończenia nerwowe oraz działanie prostaglandyn' }
  - { left: 'ocieplenie (calor)', right: 'wzmożony przepływ ciepłej krwi z wnętrza ciała i nasilony metabolizm komórek' }
  - { left: 'ograniczenie funkcji (functio laesa)', right: 'sztywność spowodowana obrzękiem i ból wymuszający oszczędzanie chorego miejsca' }
```

```reveal
title: 'Zadanie 1: Skręcona kostka i zimny okład'
prompt: 'Podczas meczu koszykówki zawodnik skręcił staw skokowy. Choć skóra nie została przerwana i nie doszło do zakażenia bakteryjnego, po kilkunastu minutach kostka wyraźnie spuchła, zrobiła się ciepła, lekko zaczerwieniona i bardzo bolesna przy próbie stanięcia. Wyjaśnij: (1) dlaczego stan zapalny pojawił się mimo braku bakterii oraz (2) na jakiej zasadzie fizjologicznej działa przyłożenie zimnego okładu (przez ręcznik) tuż po urazie?'
hint: 'Pomyśl, co jeszcze oprócz bakterii może aktywować reakcję zapalną oraz jak niska temperatura wpływa na średnicę naczyń krwionośnych.'
answer: |
  1. Stan zapalny jest reakcją nie tylko na patogeny, lecz na **każde uszkodzenie tkanki** (tu: naciągnięte lub naderwane więzadła i rozbite komórki). Cząsteczki uwolnione z uszkodzonych własnych komórek uruchamiają kaskadę mediatorów zapalnych, aby posprzątać zniszczone struktury i rozpocząć ich odbudowę.
  2. **Zimny okład powoduje zwężenie drobnych naczyń krwionośnych** (wazokonstrykcję) oraz spowalnia przewodzenie impulsów w nerwach bólowych. Mniejszy przepływ krwi i mniejsze przesączanie osocza ograniczają nadmierny obrzęk i łagodzą ból (okład przykłada się przez tkaninę, aby nie odmrozić skóry).
```

```reveal
title: 'Zadanie 2: Dlaczego po ugryzieniu komara pomaga żel przeciwhistaminowy?'
prompt: 'Po ukłuciu komara na skórze szybko pojawia się mały, czerwony, lekko spuchnięty i swędzący bąbel. Wyjaśnij mechanizm działania preparatu przeciwhistaminowego (blokera receptorów histaminowych) zastosowanego na skórę w takiej sytuacji.'
hint: 'Przypomnij sobie, co dokładnie robi histamina w naczyniach włosowatych skóry i na zakończeniach nerwowych.'
answer: 'Białka ze śliny komara pobudzają miejscowe **komórki tuczne (mastocyty)** do uwolnienia **histaminy**. Histamina wiąże się z receptorami w ścianach naczyń włosowatych (wywołując ich rozszerzenie = zaczerwienienie oraz rozszczelnienie = obrzęk/bąbel) oraz drażni zakończenia nerwowe (wywołując świąd). Lek przeciwhistaminowy blokuje te receptory, dzięki czemu histamina nie może przekazać sygnału – zaczerwienienie, obrzęk i swędzenie wyraźnie słabną.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Która zmiana w naczyniach krwionośnych jest bezpośrednią przyczyną powstania obrzęku (tumor) w miejscu stanu zapalnego?'
    options:
      - text: 'Gwałtowne zwężenie naczyń krwionośnych zatrzymujące krew w tkance.'
        feedback: 'W stanie zapalnym naczynia się rozszerzają, a nie zwężają.'
      - text: 'Zwiększenie przepuszczalności ścian naczyń włosowatych, przez co osocze i leukocyty przechodzą do przestrzeni międzykomórkowej.'
        correct: true
      - text: 'Natychmiastowe namnażanie się nowych komórek naskórka w ciągu pierwszej minuty po urazie.'
        feedback: 'Podziały komórek i gojenie trwają dni, natomiast obrzęk pojawia się szybko wskutek przesączania osocza z naczyń.'
    explanation: 'Histamina i inne mediatory rozszczelniają połączenia między komórkami śródbłonka. Płyn z osocza (wysięk) oraz białe krwinki przedostają się do tkanki, co z zewnątrz obserwujemy jako obrzęk.'
  - question: 'Jaką funkcję biologiczną pełni ból (dolor) towarzyszący ostremu stanowi zapalnemu?'
    options:
      - text: 'Bezpośrednio zabija bakterie obecne w ranie.'
        feedback: 'Ból jest sygnałem nerwowym – bakterie zabijają leukocyty i białka obronne, a nie odczucie bólu.'
      - text: 'Pełni rolę sygnału ostrzegawczego, skłaniając do oszczędzania i ochrony uszkodzonego miejsca w trakcie gojenia.'
        correct: true
      - text: 'Nie ma żadnej funkcji – jest wyłącznie przypadkowym skutkiem ubocznym braku tlenu.'
        feedback: 'Ból ma ogromne znaczenie przystosowawcze: osoby z wrodzonym brakiem odczuwania bólu doznają ciągłych, nieleczonych urazów i zakażeń.'
    explanation: 'Obrzęk uciska nocyceptory, a prostaglandyny zwiększają ich wrażliwość. Dzięki bólowi instynktownie chronisz zranioną kończynę, dając tkance czas na naprawę.'
  - question: 'Jak nazywa się proces przeciskania się białych krwinek (np. neutrofili) ze światła naczynia krwionośnego przez szczeliny między komórkami śródbłonka do tkanki objętej zapaleniem?'
    options:
      - text: 'diapedeza'
        correct: true
      - text: 'fagocytoza'
        feedback: 'Fagocytoza to pochłanianie i trawienie patogenów lub martwych komórek, a nie samo przechodzenie leukocytów przez ścianę naczynia.'
      - text: 'wazodylatacja'
        feedback: 'Wazodylatacja oznacza rozszerzanie światła naczyń krwionośnych.'
    explanation: 'Podczas diapedezy leukocyty przyczepiają się do aktywowanego śródbłonka i aktywnie przeciskają między jego komórkami do przestrzeni pozanaczyniowej, gdzie kierują się ku źródłu zapalenia.'
  - question: 'Które stwierdzenie trafnie opisuje różnicę między ostrym a przewlekłym stanem zapalnym?'
    options:
      - text: 'Ostry stan zapalny jest zawsze szkodliwy, a przewlekły chroni przed chorobami serca.'
        feedback: 'Jest dokładnie odwrotnie – krótkie, ostre zapalenie chroni i uruchamia naprawę tkanki, natomiast przewlekłe zapalenie sprzyja miażdżycy i niszczeniu tkanek.'
      - text: 'Ostry stan zapalny to krótkotrwała akcja obronna kończąca się wygojeniem, natomiast przewlekły utrzymuje się długotrwale i stopniowo uszkadza zdrowe tkanki organizmu.'
        correct: true
      - text: 'W ostrym stanie zapalnym nie biorą udziału żadne białe krwinki, a w przewlekłym pojawiają się wyłącznie erytrocyty.'
        feedback: 'W obu typach zapalenia kluczową rolę odgrywają leukocyty (w ostrym początkowo głównie neutrofile, w przewlekłym głównie makrofagi i limfocyty).'
    explanation: 'Ostry stan zapalny po wyeliminowaniu zagrożenia wygasa i prowadzi do regeneracji. Zapalenie przewlekłe trwa mimo braku wygaszenia, przez co enzymy i mediatory komórek odpornościowych niszczą własne tkanki.'
```

## Podsumowanie

- **Ostry stan zapalny** to nie błąd organizmu, lecz szybka, nieswoista akcja obronna i naprawcza uruchamiana przez zakażenie lub uszkodzenie tkanek.
- Sygnał alarmowy wysyłają obecne w tkankach **makrofagi i mastocyty**, uwalniając **histaminę, cytokiny i prostaglandyny**, które rozszerzają i rozszczelniają okoliczne naczynia krwionośne.
- Przez rozszczelnioną ścianę naczyń przenika osocze oraz białe krwinki (**diapedeza**): najpierw **neutrofile**, potem **monocyty/makrofagi**, które usuwają patogeny i martwe resztki w procesie **fagocytozy**.
- Pięć klasycznych objawów stanu zapalnego wynika wprost z tej fizjologii: **zaczerwienienie** (*rubor*) i **ocieplenie** (*calor*) z rozszerzenia naczyń, **obrzęk** (*tumor*) z przesączania osocza, **ból** (*dolor*) z ucisku i działania prostaglandyn, a **ograniczenie funkcji** (*functio laesa*) z bólu i obrzęku.
- W przeciwieństwie do pożytecznego, krótkiego zapalenia ostrego **przewlekły stan zapalny** nie wygasa i długotrwale uszkadza własne tkanki organizmu.
