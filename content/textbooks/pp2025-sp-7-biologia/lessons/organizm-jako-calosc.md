---
title: "Organizm – współpraca wszystkich układów"
requirements: ["I.1", "IV.1"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz pięć poziomów organizacji ciała człowieka na różnych przykładach narządów i układów,'
  - 'wyjaśnisz, dlaczego na każdym wyższym poziomie organizacji pojawiają się nowe możliwości,'
  - 'prześledzisz jednoczesną współpracę wielu układów narządów podczas codziennych czynności (np. biegu i jedzenia posiłku),'
  - 'uzasadnisz na przykładach efektu domina, że organizm człowieka tworzy jedną funkcjonalną całość.'
keywords: [poziomy organizacji, komórka, tkanka, narząd, układ narządów, organizm, funkcjonalna całość, współpraca układów, homeostaza]
---

## Dziesięć maszyn w garażu czy jeden autobus?

Wyobraź sobie, że ktoś rozkłada szkolny autobus na części: w jednym rogu garażu stawia silnik, w drugim kierownicę, dalej koła, hamulce i zbiornik pełen paliwa. Wszystkie części są sprawne – ale czy taki autobus ruszy z miejsca? Oczywiście, że nie! Autobus zaczyna działać dopiero wtedy, gdy wszystkie układy zostaną połączone i zaczną ze sobą współpracować w jednym rytmie.

W podręcznikach biologii dla porządku uczymy się o układzie pokarmowym, oddechowym, krwionośnym czy nerwowym w osobnych rozdziałach. Łatwo wtedy odnieść mylne wrażenie, że ciało człowieka to zbiór dziesięciu oddzielnych urządzeń wrzuconych pod jedną skórę. Tymczasem w prawdziwym ciele **żaden układ nie potrafi działać w pojedynkę**. Sprawdźmy, dlaczego organizm człowieka jest jedną niepodzielną całością.

## Pięć pięter budowy – hierarchia, która daje nowe możliwości

Znasz już drabinę budowy organizmu człowieka: od mikroskopijnej cegiełki aż po cały organizm.

$$
\text{komórka} \longrightarrow \text{tkanka} \longrightarrow \text{narząd} \longrightarrow \text{układ narządów} \longrightarrow \text{organizm}
$$

Warto zauważyć jedną fascynującą regułę: **każde wyższe piętro potrafi coś, czego nie umieją jego pojedyncze części osobno**. Jedna komórka mięśniowa potrafi się tylko lekko skrócić. Dopiero **tkanka** wytwarza siłę, dopiero **serce** (narząd) pompuje krew w jednym kierunku, a dopiero **układ krwionośny** dostarcza tlen do bilionów komórek w całym ciele!

Zobacz, jak ta sama drabina wygląda w trzech zupełnie różnych układach człowieka:

| Poziom organizacji | Przykład 1: trawienie | Przykład 2: sterowanie | Przykład 3: wydalanie |
|---|---|---|---|
| **Komórka** | komórka mięśniowa gładka | komórka nerwowa (neuron) | komórka nabłonkowa nerki |
| **Tkanka** | tkanka mięśniowa gładka | tkanka nerwowa | tkanka nabłonkowa |
| **Narząd** | żołądek | mózg (lub rdzeń kręgowy) | nerka |
| **Układ narządów** | układ pokarmowy (m.in. żołądek, wątroba, trzustka) | układ nerwowy (mózg, rdzeń kręgowy, nerwy) | układ wydalniczy (nerki, pęcherz moczowy) |
| **Organizm** | człowiek | człowiek | człowiek |

### Zespół układów w jednym ciele

Wszystkie poznane narządy pracują w wyspecjalizowanych układach:

- **Układ pokarmowy** (m.in. żołądek, wątroba, trzustka, jelita) – rozkłada pokarm i wchłania składniki odżywcze oraz wodę.
- **Układ oddechowy** (drogi oddechowe i płuca) – pobiera tlen i usuwa dwutlenek węgla.
- **Układ krwionośny** (serce i naczynia krwionośne z krwią) – rozwozi tlen, pokarm, hormony i ciepło, odbiera zbędne produkty przemiany materii.
- **Układ ruchu** (kości i mięśnie szkieletowe) – umożliwia poruszanie się, utrzymuje postawę i chroni narządy (np. czaszka chroni mózg, żebra – płuca i serce).
- **Układ nerwowy** (mózg, rdzeń kręgowy, nerwy) – błyskawicznie odbiera bodźce, analizuje je i koordynuje pracę całego ciała.
- **Układ hormonalny** (gruczoły dokrewne, m.in. trzustka, tarczyca, nadnercza, jądra, jajniki) – steruje procesami w ciele za pomocą chemicznych posłańców – hormonów – wysyłanych przez krew.
- **Układ wydalniczy** (nerki, moczowody, pęcherz moczowy, cewka moczowa) – filtruje krew ze szkodliwych odpadów i reguluje ilość wody.
- **Układ powłokowy** (skóra i jej wytwory) – osłania wnętrze ciała przed urazami i drobnoustrojami, odbiera bodźce i pomaga regulować temperaturę (m.in. przez pocenie się).
- **Układ odpornościowy** (m.in. krwinki białe, szpik kostny, węzły chłonne) – broni organizm przed wirusami i bakteriami.
- **Układ rozrodczy** (jądra u mężczyzn; jajniki i macica u kobiet) – umożliwia powstanie nowego pokolenia.

## Jedno zdarzenie, cały zespół w akcji: sprint na autobus!

Zobaczmy, co dzieje się w ciągu kilkudziesięciu sekund, gdy widzisz na przystanku odjeżdżający autobus i rzucasz się biegiem. Choć myślisz tylko o nogach, w tym samym momencie współpracuje **osiem układów narządów**!

```scene
model: biologia/mapa-narzadow
title: Sprint na autobus – suwak wysiłku
caption: 'Przesuń suwak wysiłku i patrz, jak zmienia się praca kilku układów naraz. Strzałka ↑ albo ↓ pokazuje kierunek zmiany. Kolor = układ narządów; to schemat, proporcje są umowne.'
height: 480
params: { tryb: wysilek }
controls:
  - { id: wysilek, label: Wysiłek, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: odtwarzaj, label: Rytm serca i oddechu na żywo, type: toggle }
  - id: uklad
    label: Podświetl układ
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie }
      - { value: nerwowy, label: nerwowy }
      - { value: hormonalny, label: hormonalny }
      - { value: ruchu, label: ruchu }
      - { value: oddechowy, label: oddechowy }
      - { value: krwionosny, label: krwionośny }
      - { value: pokarmowy, label: pokarmowy }
      - { value: powlokowy, label: powłokowy }
      - { value: wydalniczy, label: wydalniczy }
steps:
  - title: Spoczynek na przystanku
    text: 'Stoisz spokojnie. Serce bije ok. 70 razy na minutę, oddech jest spokojny, mięśnie odpoczywają, a układ pokarmowy trawi śniadanie. Po prawej widzisz odczyty pracy kilku układów.'
    state: { wysilek: 0, uklad: wszystkie }
  - title: Start – rozkaz z mózgu
    text: 'Widzisz odjeżdżający autobus. **Mózg** podejmuje decyzję, a przez **rdzeń kręgowy** i nerwy wysyła impulsy do mięśni. Układ nerwowy przyspiesza też oddech i pracę serca.'
    state: { wysilek: 25, uklad: nerwowy }
  - title: Adrenalina z nadnerczy
    text: '**Nadnercza** (na szczytach nerek) wydzielają do krwi adrenalinę. Przyspiesza ona serce, rozszerza drogi oddechowe i uruchamia uwalnianie glukozy z **wątroby**.'
    state: { wysilek: 40, uklad: wszystkie, wyroznij: 'nadnercza,watroba', warstwa: 60 }
  - title: Mięśnie, płuca i serce – razem
    text: 'Mięśnie nóg i ramion pracują mocno i potrzebują więcej tlenu i glukozy. Dlatego **jednocześnie** pogłębia się i przyspiesza oddech, a serce bije szybciej. Naczynia w mięśniach rozszerzają się.'
    state: { wysilek: 60, uklad: wszystkie, wyroznij: 'miesnie,pluca,serce,naczynia' }
  - title: Sprint – serce nawet 150 razy na minutę
    text: 'Przy pełnym wysiłku serce przyspiesza z ok. 70 do nawet 150 uderzeń na minutę. Włącz „Rytm serca i oddechu na żywo” i porównaj z rytmem w spoczynku.'
    state: { wysilek: 100, uklad: wszystkie, wyroznij: 'serce,naczynia' }
  - title: Skóra chłodzi, trawienie czeka
    text: 'Pracujące mięśnie wytwarzają dużo ciepła. Naczynia w **skórze** rozszerzają się (twarz czerwienieje), pojawia się pot, który parując chłodzi ciało. **Trawienie** na chwilę zwalnia, żeby więcej krwi płynęło do mięśni.'
    state: { wysilek: 100, uklad: wszystkie, wyroznij: 'skora,zoladek' }
  - title: Nerki oszczędzają wodę
    text: 'Z potem ciało traci wodę. **Nerki** na czas wysiłku ją oszczędzają, żeby krew nie zgęstniała, a po biegu oczyszczają krew z produktów pracy komórek.'
    state: { wysilek: 100, uklad: wydalniczy }
  - title: Twoja kolej
    text: 'Przesuwaj suwak od spoczynku do sprintu i obserwuj, że **wszystkie odczyty zmieniają się naraz** – układy pracują jak jeden zespół. Wybierz układ w „Podświetl układ”, żeby zobaczyć jego narządy.'
    state: { wysilek: 50, uklad: wszystkie }
parts:
  - id: mozg
    name: Mózg
    text: 'Podejmuje decyzję o biegu i koordynuje ruchy. Razem z rdzeniem przyspiesza oddech i pracę serca. Układ nerwowy.'
  - id: rdzen
    name: Rdzeń kręgowy
    text: 'Przekazuje impulsy z mózgu do mięśni nóg i ramion. Układ nerwowy.'
  - id: nadnercza
    name: Nadnercza
    text: 'Gruczoły na szczytach nerek. Wydzielają do krwi adrenalinę – hormon gotowości, który przyspiesza serce i uwalnia glukozę z wątroby. Układ hormonalny.'
  - id: miesnie
    name: Mięśnie szkieletowe
    text: 'Kurczą się szybko i mocno, ciągnąc za kości. Zużywają dużo glukozy i tlenu, a przy tym wytwarzają ciepło. Układ ruchu.'
  - id: pluca
    name: Płuca
    text: 'Przy wysiłku oddech jest głęboki i szybki: do krwi trafia więcej tlenu, a na zewnątrz – więcej dwutlenku węgla. Układ oddechowy.'
  - id: serce
    name: Serce
    text: 'Przyspiesza z ok. 70 do nawet 150 uderzeń na minutę, żeby szybciej rozwozić tlen i glukozę. Układ krwionośny.'
  - id: naczynia
    name: Naczynia krwionośne
    text: 'W pracujących mięśniach i w skórze rozszerzają się – płynie przez nie więcej krwi. Układ krwionośny.'
  - id: watroba
    name: Wątroba
    text: 'Magazyn glukozy ze strawionego wcześniej śniadania. Pod wpływem adrenaliny szybko uwalnia glukozę do krwi. Układ pokarmowy.'
  - id: zoladek
    name: Żołądek
    text: 'Podczas sprintu trawienie na chwilę zwalnia, żeby więcej krwi mogło płynąć do mięśni. Układ pokarmowy.'
  - id: skora
    name: Skóra
    text: 'Chłodnica ciała: naczynia w skórze się rozszerzają (twarz czerwienieje), a pot, parując, chłodzi ciało. Układ powłokowy.'
  - id: nerki
    name: Nerki
    text: 'Na czas wysiłku oszczędzają wodę, żeby krew nie zgęstniała przez pocenie się. Po biegu oczyszczają krew. Układ wydalniczy.'
  - id: odczyty
    name: Odczyty pracy układów
    text: 'Paski pokazują kierunek zmian: oddech, tętno, praca mięśni i pocenie rosną, a trawienie zwalnia. Jedyne liczby to tętno z lekcji – ok. 70 i nawet 150 uderzeń na minutę.'
```

```steps
title: Sprint do autobusu – orkiestra układów
steps:
  - icon: 🧠
    title: Układ nerwowy – start i koordynacja
    text: 'Oczy rejestrują autobus, a **mózg** błyskawicznie podejmuje decyzję o biegu. Przez **rdzeń kręgowy** i nerwy wysyła impulsy do mięśni oraz przyspiesza oddech i pracę serca.'
  - icon: 📨
    title: Układ hormonalny – turbodoładowanie
    text: 'Nadnercza wydzielają do krwi adrenalinę – hormon gotowości. Dodatkowo przyspiesza ona bicie serca, rozszerza drogi oddechowe i uruchamia szybkie uwalnianie zapasów cukru (glukozy) z **wątroby**.'
  - icon: 🦵
    title: Układ ruchu – napęd
    text: 'Mięśnie szkieletowe nóg i ramion kurczą się szybko i mocno, ciągnąc za kości. Ich mitochondria potrzebują naraz ogromnych ilości glukozy i tlenu do oddychania komórkowego.'
  - icon: 🫁
    title: Układ oddechowy – dostawa tlenu
    text: 'Oddech staje się głęboki i szybki. **Płuca** przekazują do krwi znacznie więcej tlenu i równie szybko wyrzucają na zewnątrz rosnące ilości dwutlenku węgla.'
  - icon: ❤️
    title: Układ krwionośny – ekspresowy transport
    text: '**Serce** przyspiesza z ok. 70 do nawet 150 uderzeń na minutę, a **naczynia krwionośne** w mięśniach rozszerzają się, żeby krew mogła szybciej dowieźć paliwo i tlen.'
  - icon: 🍽️
    title: Układ pokarmowy – dostawca paliwa (w rezerwie)
    text: 'Glukoza napędzająca bieg pochodzi ze śniadania strawionego wcześniej przez przewód pokarmowy i zmagazynowanego m.in. w **wątrobie**. Podczas samego sprintu trawienie na chwilę zwalnia, by więcej krwi mogło płynąć do mięśni.'
  - icon: 💧
    title: Układ powłokowy (skóra) – chłodnica
    text: 'Pracujące mięśnie wydzielają mnóstwo ciepła. Naczynia w skórze rozszerzają się (twarz czerwienieje), a gruczoły potowe wydzielają pot – parując, chłodzi on ciało i chroni je przed przegrzaniem.'
  - icon: 🫘
    title: Układ wydalniczy – strażnik wody i czystości
    text: '**Nerki** na czas wysiłku oszczędzają wodę, aby krew nie zgęstniała przez pocenie się, a po biegu oczyszczają krew ze zbędnych produktów wzmożonej pracy komórek.'
done: Widzę, jak układy współpracują
```

### A co przy czymś spokojnym – na przykład podczas jedzenia obiadu?

Nawet gdy siedzisz spokojnie przy stole i jesz kanapkę, pracujesz wszystkimi układami:
- **Układ nerwowy** czuje zapach i smak, kieruje gryzieniem oraz połykaniem, a po posiłku daje sygnał sytości.
- **Układ pokarmowy** (żołądek, wątroba, trzustka, jelita) rozkłada pokarm na proste cząsteczki, w tym glukozę.
- **Układ krwionośny** odbiera te cząsteczki z jelit i rozwozi je do wszystkich komórek ciała.
- **Układ hormonalny** (trzustka wydzielająca insulinę) pilnuje, by poziom glukozy we krwi nie wzrósł za wysoko – nadmiar trafia do magazynu w wątrobie i mięśniach.
- **Układ oddechowy** stale dostarcza tlen, bo bez niego komórki nie uwolnią energii ze zjedzonej glukozy.
- **Układ wydalniczy** usuwa z krwi zbędne produkty przemiany białek (mocznik).

Wspólny cel tej nieustannej współpracy nazywamy **homeostazą** – to utrzymywanie względnie stałych, bezpiecznych warunków wewnątrz organizmu (np. stałej temperatury ok. 36,6 °C, odpowiedniej ilości wody i cukru we krwi), mimo że otoczenie i nasza aktywność ciągle się zmieniają.

## Efekt domina – co się dzieje, gdy zawodzi jedno ogniwo?

Najbardziej przekonującym dowodem na to, że człowiek jest **funkcjonalną całością**, są sytuacje, w których jeden element zaczyna działać słabiej. Problem nigdy nie zatrzymuje się w jednym miejscu – uruchamia efekt domina:

| Awaria w jednym układzie | Bezpośredni skutek | Wpływ na inne układy |
|---|---|---|
| **Układ oddechowy** – zwężenie oskrzeli (np. napad astmy) | do krwi trafia mniej tlenu | **serce** bije znacznie szybciej, próbując nadrobić braki; **mięśnie** szybko słabną, a **mózg** odczuwa zawroty głowy |
| **Układ hormonalny** – **trzustka** nie wytwarza insuliny (cukrzyca) | glukoza zalega we krwi zamiast trafiać do komórek | **komórki** nie mają paliwa i pojawia się silne zmęczenie; **nerki** muszą intensywnie usuwać nadmiar cukru z moczem, co powoduje pragnienie; cierpią **naczynia krwionośne** |
| **Niedobór wody** (silne odwodnienie w upale) | zmniejsza się objętość krwi, krew staje się gęstsza | **serce** musi ciężej pompować; **skóra** przestaje sprawnie chłodzić ciało przez pot; **nerki** produkują bardzo mało zagęszczonego moczu; **mózg** reaguje bólem głowy i spadkiem koncentracji |
| **Układ krwionośny** – zbyt mało krwinek czerwonych (anemia) | krew przenosi mniej tlenu | **płuca** oddychają szybciej (zadyszka nawet na schodach), **serce** przyspiesza, **mięśnie** szybko się męczą |

```callout
kind: zapamietaj
title: Organizm jako funkcjonalna całość
text: 'Człowiek jest **funkcjonalną całością**, ponieważ wszystkie poziomy jego budowy – od komórek po układy narządów – są ze sobą ściśle powiązane. Układy stale wymieniają informacje i substancje, nawzajem się wspierają, a zaburzenie pracy jednego z nich odbija się na działaniu pozostałych.'
```

## Ćwiczenia ze współpracy układów

```order
task: Ułóż w poprawnej kolejności drogę energii – od zjedzenia kanapki do skurczu mięśnia podczas biegu.
items:
  - 'układ pokarmowy (żołądek, trzustka, jelita) trawi pokarm do prostej glukozy'
  - 'glukoza wchłania się ze ściany jelita do naczyń krwionośnych'
  - 'układ krwionośny rozwozi glukozę oraz tlen pobrany w płucach do mięśni nóg'
  - 'w mitochondriach komórek mięśniowych zachodzi oddychanie komórkowe i uwalnia się energia'
  - 'komórki mięśniowe wykorzystują energię do skurczu i wprawiają ciało w ruch'
```

```match
title: Jaka jest rola danego układu podczas intensywnego biegu?
pairs:
  - { left: 'układ nerwowy', right: 'koordynuje ruchy nóg oraz przyspiesza oddech i pracę serca' }
  - { left: 'układ oddechowy', right: 'dostarcza więcej tlenu i usuwa nadmiar dwutlenku węgla' }
  - { left: 'układ krwionośny', right: 'szybciej transportuje tlen, glukozę i ciepło po ciele' }
  - { left: 'układ hormonalny', right: 'wydziela adrenalinę, mobilizując serce i zapasy cukru' }
  - { left: 'układ powłokowy (skóra)', right: 'chłodzi rozgrzane ciało dzięki parowaniu potu' }
  - { left: 'układ wydalniczy', right: 'oszczędza wodę i usuwa zbędne produkty przemiany materii' }
```

```reveal
title: Zadanie 1 – mroźny poranek bez czapki
prompt: 'Ktoś wychodzi zimą na przystanek w zbyt cienkiej kurtce. Po kilku minutach skóra staje się blada, a ciało zaczyna mimowolnie drżeć z zimna (dreszcze). Wskaż co najmniej **cztery układy narządów**, które współpracują w tej reakcji, i wyjaśnij rolę każdego z nich.'
hint: 'Kto wykrywa zimno? Kto podejmuje decyzję o dreszczach? Które tkanki wytwarzają ciepło podczas drżenia? Co robią naczynia krwionośne w skórze?'
answer: |
  1. **Układ powłokowy (skóra):** receptory zimna w skórze wykrywają spadek temperatury, a zmniejszenie przepływu krwi przy powierzchni ogranicza ucieczkę ciepła (stąd bladość).
  2. **Układ nerwowy:** odbiera sygnały z receptorów skóry i wysyła polecenia uruchamiające obronę przed wychłodzeniem.
  3. **Układ krwionośny:** zwęża drobne naczynia krwionośne w skórze, aby zatrzymać ciepłą krew bliżej ważnych narządów wewnętrznych (serca, płuc, mózgu).
  4. **Układ ruchu (mięśnie szkieletowe):** szybkie, drobne skurcze mięśni (dreszcze) uwalniają dodatkową energię w postaci ciepła.
  (Współpracuje też **układ oddechowy** i **pokarmowy**, dostarczając tlenu i glukozy do wytwarzania ciepła w komórkach!)
```

```reveal
title: Zadanie 2 – dlaczego zmęczenie to zagadka dla całego ciała?
prompt: 'Piłkarz zauważa, że od miesiąca błyskawicznie traci siły na boisku i łapie zadyszkę już po kilku minutach gry. Dlaczego lekarz nie bada wyłącznie mięśni nóg, lecz zleca też badanie krwi oraz osłuchuje serce i płuca?'
hint: 'Pomyśl, czego mięśnie potrzebują, żeby pracować, i które układy im to dostarczają.'
answer: 'Mięśnie do skurczu potrzebują energii uwalnianej w oddychaniu komórkowym z glukozy i tlenu. Nawet zupełnie zdrowe mięśnie nie będą miały siły, jeśli **płuca** pobierają za mało tlenu, **krew** ma zbyt mało krwinek czerwonych do jego przenoszenia (anemia) albo **serce** nie pompuje krwi wystarczająco sprawnie. Ponieważ organizm jest funkcjonalną całością, przyczyna słabości mięśni często leży w innym układzie.'
```

## Sprawdź się

```quiz
title: Pięć pytań o współpracę układów
questions:
  - question: 'Który szereg poprawnie pokazuje poziomy budowy organizmu od najmniejszego do największego dla układu oddechowego?'
    options:
      - text: 'komórka nabłonkowa → tkanka nabłonkowa → płuco → układ oddechowy → organizm'
        correct: true
      - text: 'tkanka nabłonkowa → komórka nabłonkowa → płuco → układ oddechowy → organizm'
        feedback: 'Najniższym poziomem jest pojedyncza komórka, dopiero z wielu komórek powstaje tkanka.'
      - text: 'komórka nabłonkowa → płuco → tkanka nabłonkowa → układ oddechowy → organizm'
        feedback: 'Płuco to narząd zbudowany z tkanek, więc stoi o poziom wyżej od tkanki.'
  - question: 'Co oznacza stwierdzenie, że na każdym wyższym poziomie organizacji pojawiają się nowe właściwości?'
    options:
      - text: 'Wyższy poziom potrafi wykonywać zadania, których żadna z jego części nie wykona w pojedynkę (np. serce pompuje krew, choć pojedyncza komórka tylko się kurczy).'
        correct: true
      - text: 'Komórki na wyższych poziomach zamieniają się w zupełnie inne pierwiastki chemiczne.'
        feedback: 'Skład chemiczny komórek nie znika – nowe możliwości wynikają ze współpracy i uporządkowania wielu części.'
      - text: 'Układy narządów mogą funkcjonować osobno po wyjęciu ich z organizmu.'
        feedback: 'Jest dokładnie odwrotnie – żaden układ nie przeżyje bez współpracy pozostałych.'
  - question: 'Dlaczego podczas intensywnego biegu przyspieszają JEDNOCZEŚNIE oddech i bicie serca?'
    options:
      - text: 'Pracujące mięśnie zużywają więcej tlenu i wytwarzają więcej dwutlenku węgla, więc płuca muszą szybciej wymieniać gazy, a serce szybciej je rozwozić.'
        correct: true
      - text: 'Serce przyspiesza tylko po to, żeby szybciej strawić zjedzony obiad.'
        feedback: 'Podczas biegu trawienie wręcz zwalnia, by więcej krwi dotarło do pracujących mięśni.'
      - text: 'Oddech przyspiesza wyłącznie dlatego, że wiatr wieje w twarz biegacza.'
        feedback: 'Główną przyczyną jest rosnące zapotrzebowanie pracujących mięśni na tlen oraz konieczność usuwania dwutlenku węgla.'
  - question: 'Gdy podczas upału organizm traci dużo wody z potem i nie uzupełnia płynów, cierpią jednocześnie układ krwionośny, wydalniczy i nerwowy. O czym świadczy to zjawisko?'
    options:
      - text: 'O tym, że organizm człowieka tworzy funkcjonalną całość i zaburzenie w jednym miejscu wpływa na inne układy.'
        correct: true
      - text: 'O tym, że skóra nie należy do żadnego układu narządów.'
        feedback: 'Skóra tworzy układ powłokowy i bierze czynny udział w regulacji temperatury oraz równowagi wodnej.'
      - text: 'O tym, że nerki i mózg są zbudowane z tej samej tkanki.'
        feedback: 'Mają zupełnie różne tkanki dominujące, ale łączy je wspólne środowisko wewnętrzne (m.in. krew).'
  - question: 'Zaznacz wszystkie układy narządów, które uczestniczą w wykorzystaniu energii ze zjedzonego jabłka podczas jazdy na rowerze.'
    multiple: true
    options:
      - { text: 'układ pokarmowy (trawi jabłko i wchłania glukozę)', correct: true }
      - { text: 'układ krwionośny (transportuje glukozę i tlen do mięśni)', correct: true }
      - { text: 'układ oddechowy (dostarcza tlen do oddychania komórkowego)', correct: true }
      - { text: 'układ ruchu (wykorzystuje energię do skurczu mięśni)', correct: true }
      - { text: 'żaden – energia z jabłka trafia bezpośrednio z żołądka do nóg bez pośredników', feedback: 'Bez wchłonięcia do krwi, transportu naczyniami i dostawy tlenu z płuc mięśnie nie wykorzystają pokarmu!' }
```

## Podsumowanie

- Budowa człowieka ma pięć uporządkowanych poziomów: **komórka → tkanka → narząd → układ narządów → organizm**.
- Każdy wyższy poziom organizacji zyskuje nowe możliwości wynikające ze współpracy mniejszych części.
- W codziennych sytuacjach – takich jak bieg, jedzenie posiłku czy obrona przed zimnem – jednocześnie i w ścisłym porozumieniu pracuje wiele układów narządów (m.in. nerwowy, hormonalny, krwionośny, oddechowy, pokarmowy, ruchu, wydalniczy i powłokowy).
- Współpraca układów utrzymuje stałe warunki wewnętrzne ciała (**homeostazę**).
- Ponieważ organizm jest **funkcjonalną całością**, osłabienie lub choroba jednego narządu czy układu wywołuje efekt domina i zaburza pracę pozostałych.
