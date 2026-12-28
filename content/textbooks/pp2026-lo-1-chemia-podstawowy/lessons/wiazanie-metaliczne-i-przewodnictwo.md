---
title: "Wiązanie metaliczne i tajemnica przewodnictwa metali"
requirements: ["III.1", "III.5", "X.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę wewnętrzną metali za pomocą modelu kationów metalu i „morza” swobodnych, zdelokalizowanych elektronów,'
  - 'zdefiniujesz wiązanie metaliczne jako oddziaływanie elektrostatyczne swobodnych elektronów z kationami metalu,'
  - 'wytłumaczysz przewodnictwo elektryczne, przewodnictwo cieplne, kowalność, ciągliwość oraz połysk metali na podstawie ich budowy mikroskopowej,'
  - 'porównasz budowę i właściwości substancji z wiązaniem kowalencyjnym, jonowym i metalicznym.'
keywords: [wiązanie metaliczne, elektrony swobodne, elektrony zdelokalizowane, kationy metalu, przewodnictwo elektryczne, przewodnictwo cieplne, kowalność, ciągliwość, połysk metaliczny]
---

## Dlaczego sól pęka pod młotkiem, a aluminium daje się rozwalcować w folię?

Wykonaj proste doświadczenie myślowe. Na kowadle leżą dwa błyszczące kawałki materii: kryształ soli kuchennej ($\text{NaCl}$) oraz pręcik z czystego aluminium ($\text{Al}$). Jedno uderzenie młotkiem wystarcza, aby kryształ soli rozpadł się na drobny proszek. Tymczasem aluminium nie pęka – spłaszcza się i rozciąga, a w fabrykach da się je rozwalcować na kuchenną folię o grubości kilkunastu mikrometrów!

To nie koniec zagadek. Jeśli zostawisz metalową łyżeczkę w gorącej herbacie, po minucie jej uchwyt parzy palce, podczas gdy drewniana lub plastikowa łyżka pozostaje chłodna. Miedziany drut przewodzi prąd do każdej żarówki w domu, a wypolerowane srebro odbija światło jak lustro.

Co takiego kryje się we wnętrzu metali, że **jeden model budowy** tłumaczy naraz przewodnictwo elektryczne, przewodnictwo cieplne, kowalność i metaliczny połysk? Zrozumienie tej struktury pozwala świadomie dobierać materiały w elektrotechnice, budownictwie i przemyśle, a także porównywać wszystkie trzy główne typy wiązań chemicznych poznawane w klasie pierwszej.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja dopełnia obraz trzech głównych typów wiązań chemicznych. Otwórz wybraną kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Metale i ich elektroujemność'
    text: 'Atomy metali mają zazwyczaj $1$, $2$ lub $3$ elektrony walencyjne i niską elektroujemność, dlatego łatwo oddają zewnętrzne elektrony.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: 'Wróć do lekcji o metalach i trendach'
  - label: 'Wiązanie jonowe i sieć krystaliczna'
    text: 'W krysztale jonowym naprzemiennie ułożone kationy i aniony są unieruchomione, przez co stała sól jest krucha i nie przewodzi prądu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o wiązaniu jonowym'
  - label: 'Wiązanie kowalencyjne'
    text: 'Atomy niemetali tworzą wiązania kowalencyjne przez uwspólnianie par elektronowych między dwoma sąsiednimi atomami.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
```

## Morze swobodnych elektronów – czym jest wiązanie metaliczne?

Atomy metali (np. sodu $\text{Na}$, magnezu $\text{Mg}$ czy miedzi $\text{Cu}$) mają mało elektronów walencyjnych (zwykle $1$–$3$) i niską elektroujemność, więc słabo trzymają zewnętrzne elektrony. Gdy miliardy takich atomów tworzą kryształ, nie ma obok żadnego niemetalu, który przejąłby te elektrony na wyłączność.

W rezultacie **elektrony walencyjne odrywają się od macierzystych atomów i stają się wspólną własnością całego kryształu**. Takie uwolnienie elektronów z przypisania do konkretnego atomu nazywamy **delokalizacją**. Powstaje ruchliwa **chmura elektronowa** (zwana obrazowo **„morzem” swobodnych elektronów**), w której elektrony mogą przemieszczać się między wszystkimi atomami.

W stałych miejscach (węzłach) sieci krystalicznej pozostają natomiast uporządkowane, dodatnio naładowane **kationy metalu** (zwane też **zrębami atomowymi**, np. $\text{Na}^+$, $\text{Mg}^{2+}$, $\text{Al}^{3+}$). Ujemna chmura swobodnych elektronów opływa je ze wszystkich stron i działa jak elastyczne przyciąganie elektrostatyczne, które równoważy odpychanie dodatnich kationów.

```callout
kind: definicja
title: Wiązanie metaliczne
text: '**Wiązanie metaliczne** to silne, bezkierunkowe oddziaływanie elektrostatyczne pomiędzy dodatnimi kationami metalu (tworzącymi sieć krystaliczną) a zdelokalizowanymi, swobodnymi elektronami walencyjnymi wspólnymi dla całego kryształu.'
```

```callout
kind: uwaga
title: Czy kawałek metalu ma ładunek elektryczny?
text: 'Mimo obecności dodatnich kationów w węzłach sieci cały kawałek metalu jest **elektrycznie obojętny**. Dokładnie tyle elektronów, ile opuściło atomy metalu, krąży wewnątrz kryształu jako morze swobodnych elektronów – suma ładunków dodatnich i ujemnych zawsze wynosi zero.'
```

Obejrzyj tę budowę w powiększeniu i sprawdź, co dzieje się ze swobodnymi elektronami po przyłożeniu napięcia:

```scene
model: fizyka/przewodnik-od-srodka
title: Metal od środka – kationy i morze elektronów
caption: 'Kawałek miedzianego drutu w ogromnym powiększeniu (model 3D – możesz go obracać). Proporcje są umowne.'
height: 480
controls:
  - { id: napiecie, label: Napięcie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: sledz, label: Śledź jeden elektron, type: toggle, value: false }
steps:
  - title: Sieć kationów
    text: 'Atomy metalu stoją w równych rzędach. Każdy oddał elektrony walencyjne, więc w węzłach sieci zostały dodatnie **kationy**. Nie wędrują – tylko drgają w miejscu.'
    state: { elektrony: false, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
    focus: jony
  - title: Morze elektronów
    text: 'Oddane elektrony nie należą już do żadnego atomu – są **zdelokalizowane**, wspólne dla całego kryształu. Opływają kationy ze wszystkich stron i spajają je: to **wiązanie metaliczne**.'
    state: { elektrony: true, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
    focus: elektrony
  - title: Chaos bez prądu
    text: 'Śledzony elektron pędzi, zderza się, zmienia kierunek. Bez napięcia tyle samo elektronów leci w lewo, co w prawo – przepływu netto nie ma.'
    state: { elektrony: true, obrecz: true, napiecie: 0, sledz: true, zmienny: false }
  - title: Przykładamy napięcie
    text: 'Pole elektryczne (żółte strzałki) nadaje elektronom wspólny kierunek. Do bezładnej bieganiny dochodzi uporządkowany dryf całej chmury – to **prąd elektryczny w metalu**.'
    state: { elektrony: true, obrecz: true, napiecie: 100, sledz: true, zmienny: false }
  - title: Twoja kolej
    text: 'Zmieniaj napięcie i obserwuj limonkową obręcz – średnie położenie elektronów. Kationy przez cały czas zostają na miejscu.'
    state: { elektrony: true, obrecz: true, napiecie: 50, sledz: false, zmienny: false }
parts:
  - id: przewod
    name: Wycinek drutu
    text: 'Odcinek miedzianego przewodu w ogromnym powiększeniu. Cały kawałek metalu jest elektrycznie obojętny: ładunek kationów równoważy ładunek elektronów.'
  - id: jony
    name: Kationy metalu
    text: 'Dodatnie zręby atomowe w węzłach sieci krystalicznej. Tworzą uporządkowaną sieć i tylko drgają.'
  - id: elektrony
    name: Swobodne elektrony
    text: 'Zdelokalizowane elektrony walencyjne – „morze” wspólne dla całego kryształu. Przyciągają je wszystkie kationy naraz.'
  - id: sledzony
    name: Śledzony elektron
    text: 'Zwykły elektron z morza. Włącz „Śledź jeden elektron”, żeby zobaczyć jego drogę.'
  - id: pole
    name: Pole elektryczne
    text: 'Pojawia się w drucie po przyłożeniu napięcia. Popycha elektrony w stronę **przeciwną** do strzałek, bo elektron ma ładunek ujemny.'
  - id: srednia
    name: Średnie położenie elektronów
    text: 'Bez napięcia stoi w miejscu. Pod napięciem pełznie razem z całą chmurą elektronów.'
```

## Jeden model, cztery makroskopowe zagadki rozwiązane

Zobacz, jak z jednego obrazu – kationów zanurzonych w ruchliwym morzu elektronów – natychmiast wynikają wszystkie charakterystyczne własności metali.

```steps
title: Jak budowa mikroskopowa tłumaczy cechy metali?
steps:
  - icon: ⚡
    title: '1. Świetne przewodnictwo elektryczne'
    text: 'Gdy drut miedziany nie jest podłączony do baterii, swobodne elektrony pędzą w nim chaotycznie we wszystkich kierunkach – ruchy w przeciwne strony znoszą się, więc nie ma żadnego **przepływu netto** (wypadkowego przesunięcia ładunków). Po przyłożeniu napięcia pole elektryczne nadaje elektronom wspólny kierunek od bieguna ujemnego do dodatniego, co stanowi **prąd elektryczny w metalach**.'
  - icon: 🔥
    title: '2. Wysokie przewodnictwo cieplne'
    text: 'Gdy zanurzasz koniec stalowej łyżeczki w gorącej wodzie, kationy w tym miejscu zaczynają gwałtowniej drgać. Swobodne elektrony zderzają się z nimi, przejmują część energii kinetycznej i błyskawicznie przenoszą ją w głąb uchwytu, gdzie w kolejnych zderzeniach wprawiają w silniejsze drgania chłodniejsze kationy. W materiałach bez swobodnych elektronów (drewno, tworzywa) ciepło wędruje tylko powolnymi drganiami cząsteczek.'
  - icon: 🔨
    title: '3. Kowalność i ciągliwość'
    text: 'Uderzenie młotkiem lub przeciąganie przez otwór (ciągnienie drutu) przesuwa całe warstwy kationów względem siebie. Ponieważ morze elektronów jest ruchliwe i bezkierunkowe, natychmiast dostosowuje się do nowego ułożenia i dalej spaja sąsiednie warstwy. Kształt metalu się zmienia, ale wiązanie nie zostaje zerwane! Dlatego metale można klepać na blachy (**kowalność**) i wyciągać w cienkie druty (**ciągliwość**).'
  - icon: ✨
    title: '4. Metaliczny połysk i nieprzezroczystość'
    text: 'Swobodne elektrony na powierzchni metalu łatwo drgają pod wpływem fali świetlnej – pochłaniają światło widzialne niemal wszystkich długości fal i natychmiast je odpromieniowują. W efekcie gładka powierzchnia metalu odbija prawie całe padające światło, dając charakterystyczny srebrzysty połysk. Miedź i złoto pochłaniają część światła niebieskiego, dlatego odbijają ciepłą barwę czerwonawą lub żółtą.'
done: Rozumiem źródło wszystkich czterech właściwości metali
```

### Dlaczego kryształ soli jest kruchy, a metal kowalny?

```scene
model: chemia/wiazanie-metaliczne
title: Uderzenie młotkiem – metal i kryształ soli
caption: 'Wycinki dwóch kryształów w przekroju. Szczelina w krysztale jonowym jest umowna – pokazuje, że odpychanie rozrywa sieć.'
height: 480
controls:
  - { id: przesuniecie, label: Przesuń górną warstwę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - id: widok
    label: Pokaż
    type: choice
    value: oba
    options: [{ value: oba, label: oba kryształy }, { value: metal, label: metal }, { value: jonowy, label: kryształ jonowy }]
steps:
  - title: Kryształ metalu
    text: 'Kationy metalu ułożone w warstwach, a między nimi ruchliwe elektrony. Morze elektronów nie jest przypisane do żadnej pary sąsiadów – spaja wszystko **bezkierunkowo**.'
    state: { widok: metal, przesuniecie: 0 }
  - title: Uderzenie przesuwa warstwę
    text: 'Górna warstwa kationów przesuwa się o jedną pozycję. Elektrony natychmiast dopasowują się do nowego ułożenia i dalej spajają warstwy. Zmienił się kształt, wiązanie zostało: metal jest **kowalny**.'
    state: { widok: metal, przesuniecie: 100 }
  - title: Kryształ jonowy
    text: 'W soli kuchennej kationy i aniony stoją na przemian. Każdy jon ma tuż obok jony przeciwnego znaku – to przyciąganie trzyma sieć.'
    state: { widok: jonowy, przesuniecie: 0 }
  - title: To samo uderzenie
    text: 'Po przesunięciu warstwy o jedną pozycję nad każdym kationem staje kation, a nad anionem anion. Przyciąganie zamienia się w **odpychanie** i kryształ pęka: sól jest **krucha**.'
    state: { widok: jonowy, przesuniecie: 100 }
  - title: 'Twoja kolej: porównaj'
    text: 'Przesuwaj suwak powoli i obserwuj oba kryształy naraz. W którym momencie kryształ jonowy zaczyna pękać? Co w tym czasie robią elektrony w metalu?'
    state: { widok: oba, przesuniecie: 0 }
parts:
  - id: kationy-metalu
    name: Kationy metalu
    text: 'Dodatnie zręby atomowe w węzłach sieci. Wszystkie mają ten sam znak – trzyma je razem dopiero morze elektronów.'
  - id: morze-elektronow
    name: Morze elektronów
    text: 'Zdelokalizowane elektrony walencyjne, wspólne dla całego kryształu. Działają jak elastyczny klej, który dopasowuje się do każdego ułożenia warstw.'
  - id: warstwa
    name: Przesuwana warstwa
    text: 'Górna warstwa kationów. Uderzenie młotkiem albo walcowanie przesuwa całe warstwy względem siebie.'
  - id: krysztal-jonowy
    name: Kryształ jonowy
    text: 'Sieć naprzemiennych kationów $\text{Na}^+$ i anionów $\text{Cl}^-$. Wiązanie wymaga, żeby obok siebie stały jony przeciwnych znaków.'
  - id: odpychanie
    name: Odpychanie jonów jednoimiennych
    text: 'Po poślizgu warstwy naprzeciw siebie stają jony o tym samym znaku. Odpychają się gwałtownie i kryształ pęka wzdłuż tej płaszczyzny.'
```

Zestawmy na chwilę przesunięcie warstw w krysztale jonowym ($\text{NaCl}$) oraz w krysztale metalu (np. $\text{Cu}$):

```text
KRYSZTAL METALU (np. Cu) - kowalny:         KRYSZTAL JONOWY (np. NaCl) - kruchy:

  (+) e- (+) e- (+)   uderzenie ->             (+)  (-)  (+)  (-)   uderzenie ->
  e- (+) e- (+) e-                             (-)  (+)  (-)  (+)
  (+) e- (+) e- (+)                            (+)  (-)  (+)  (-)

Po przesunieciu gornej warstwy:             Po przesunieciu o jedna pozycje:

     (+) e- (+) e- (+)                              (+)  (-)  (+)  (-)
  e- (+) e- (+) e-                             (-)  (+)  (-)  (+)
  (+) e- (+) e- (+)                                  ^    ^    ^
  Morze elektronow dalej spaja warstwy!        Jony jednoimienne (+ na +, - na -)
                                               gwaltownie sie odpychaja -> pekniecie!
```

Ten jeden schemat pokazuje całą różnicę między wiązaniem metalicznym a jonowym: w krysztale jonowym wiązanie wymaga sztywnego naprzemiennego ustawienia kationów i anionów, więc najmniejszy poślizg zamienia przyciąganie w gwałtowne odpychanie. W metalu ruchliwe elektrony działają jak amortyzująca „poduszka”, która utrzymuje spójność przy każdym poślizgu warstw!

```callout
kind: ciekawostka
title: Dlaczego ogrzanie metalu POGARSZA jego przewodnictwo elektryczne?
text: 'Może się wydawać, że w wyższej temperaturze wszystko rusza się szybciej, więc prąd popłynie łatwiej. W metalach jest dokładnie odwrotnie! Wzrost temperatury zwiększa amplitudę drgań kationów w sieci krystalicznej. Drgające kationy zajmują „więcej miejsca” na drodze pędzących elektronów, przez co elektrony częściej się z nimi zderzają i opór elektryczny metalu rośnie. Z kolei po schłodzeniu niektórych metali do skrajnie niskich temperatur drgania niemal ustają, a część z nich wchodzi w stan **nadprzewodnictwa** (zerowy opór elektryczny!).'
```

## Trzy wiązania pierwszej klasy liceum – wielkie porównanie

Znasz już wszystkie trzy główne typy wiązań chemicznych omawiane w klasie I: **kowalencyjne** (z rozdziału o powietrzu), **jonowe** (z rozdziału o solach i strącaniu osadów) oraz **metaliczne**. Zbierzmy je obok siebie, aby wyraźnie zobaczyć, jak różne reguły rządzą każdym z nich.

| Cecha | Wiązanie kowalencyjne | Wiązanie jonowe | Wiązanie metaliczne |
| :--- | :--- | :--- | :--- |
| Typowe pierwiastki | niemetal + niemetal | aktywny metal + aktywny niemetal | metal + metal (ten sam pierwiastek lub stop metali) |
| Mechanizm powstawania | uwspólnianie par elektronowych między dwoma atomami | przekazanie elektronów i przyciąganie elektrostatyczne kationów oraz anionów | delokalizacja elektronów walencyjnych – przyciąganie kationów przez „morze elektronów” |
| Budowa w skali mikro | oddzielne cząsteczki (rzadziej sieci atomowe, np. diament) | sieć krystaliczna naprzemiennych kationów i anionów | sieć krystaliczna kationów zanurzonych w morzu swobodnych elektronów |
| Przewodnictwo elektryczne w stanie stałym | nie przewodzą (wyjątek: grafit) | nie przewodzą (jony są unieruchomione w sieci) | bardzo dobrze przewodzą (ruch swobodnych elektronów) |
| Przewodnictwo po stopieniu lub w roztworze | nie przewodzą (chyba że reagują z wodą, np. kwasy) | przewodzą bardzo dobrze (swobodnie poruszają się jony) | w stanie ciekłym nadal świetnie przewodzą; nie rozpuszczają się w wodzie jak sole |
| Właściwości mechaniczne ciał stałych | zwykle miękkie lub kruche (wyjątek: bardzo twarde sieci jak diament) | twarde, lecz kruche (pękają pod uderzeniem) | kowalne i ciągłe (dają się kuć, walcować i wyciągać w druty) |
| Przykłady substancji | $\text{H}_2, \text{O}_2, \text{H}_2\text{O}, \text{CO}_2, \text{CH}_4$ | $\text{NaCl}, \text{MgO}, \text{CaCl}_2, \text{CuSO}_4$ | $\text{Cu}, \text{Al}, \text{Fe}, \text{Na}, \text{Zn}$, mosiądz, stal |

```callout
kind: wskazowka
title: Dlaczego twardość i temperatura topnienia metali tak bardzo się różnią?
text: 'Sód ($\text{Na}$) da się pokroić nożem jak masło i topi się już w $98\ ^\circ\text{C}$, natomiast magnez ($\text{Mg}$) jest znacznie twardszy i topi się dopiero w $650\ ^\circ\text{C}$, a glin ($\text{Al}$) w $660\ ^\circ\text{C}$. Dzieje się tak, ponieważ sód oddaje do morza tylko **1 elektron** (tworząc kation $\text{Na}^+$), podczas gdy magnez oddaje **2 elektrony** ($\text{Mg}^{2+}$), a glin **3 elektrony** ($\text{Al}^{3+}$). Większy ładunek kationu, mniejszy promień jonu i gęstsze morze elektronów oznaczają znacznie silniejsze wiązanie metaliczne!'
```

## Ćwiczenia i zadania

```match
title: Połącz cechę metalu z jej mikroskopowym wyjaśnieniem
task: Dopasuj obserwowaną właściwość metalu do odpowiedniego mechanizmu na poziomie atomów i elektronów.
pairs:
  - { left: 'Drut miedziany zasila lampkę po włączeniu przełącznika', right: 'Uporządkowany dryf swobodnych elektronów pod wpływem napięcia' }
  - { left: 'Z bloku złota można rozklepać listek cieńszy od włosa', right: 'Warstwy kationów przesuwają się w bezkierunkowym morzu elektronów bez zrywania wiązania' }
  - { left: 'Stalowy garnek szybko nagrzewa się od palnika', right: 'Drgania kationów i szybkie zderzenia swobodnych elektronów przenoszą energię kinetyczną' }
  - { left: 'Wypolerowana taca srebrna działa jak lustro', right: 'Swobodne elektrony pochłaniają i niemal w całości odpromieniowują światło widzialne' }
  - { left: 'Kryształ $\text{NaCl}$ kruszy się po uderzeniu młotkiem', right: 'Przesunięcie warstw ustawia naprzeciwko siebie jony o tym samym znaku, które się odpychają' }
```

```reveal
title: 'Zadanie 1: Przewodnictwo w stanie stałym i stopionym'
prompt: 'Na stole laboratoryjnym stoją dwie nieoznakowane, błyszczące lub krystaliczne próbki ciał stałych A i B. Próbka A przewodzi prąd zarówno w temperaturze pokojowej, jak i po stopieniu, a pod uderzeniem młotkiem ulega spłaszczeniu. Próbka B w stanie stałym nie przewodzi prądu i kruszy się pod młotkiem, ale po rozpuszczeniu w wodzie otrzymany roztwór świetnie przewodzi prąd. Określ rodzaj wiązania chemicznego w substancji A oraz w substancji B i krótko uzasadnij odpowiedź.'
hint: 'Porównaj nośniki prądu w stanie stałym i ciekłym z tabeli trzech wiązań.'
answer: 'Substancja **A** ma **wiązanie metaliczne** – przewodnictwo już w stanie stałym zapewniają swobodne, zdelokalizowane elektrony, a spłaszczenie pod młotkiem świadczy o kowalności typowej dla metali. Substancja **B** ma **wiązanie jonowe** – w stanie stałym jony są sztywno uwięzione w sieci (brak przewodnictwa) i przy uderzeniu przesuwają się naprzeciw jednoimiennych jonów (kruchość), natomiast po dysocjacji w wodzie jony stają się ruchliwe i przewodzą prąd elektryczny.'
```

```reveal
title: 'Zadanie 2: Porównanie sodu i glinu'
prompt: 'Korzystając z modelu wiązania metalicznego, wyjaśnij, dlaczego glin ($\text{Al}$, temperatura topnienia $660\ ^\circ\text{C}$) ma dużo wyższą temperaturę topnienia i znacznie większą wytrzymałość niż sód ($\text{Na}$, temperatura topnienia $98\ ^\circ\text{C}$), choć oba metale leżą w tym samym 3. okresie układu okresowego.'
hint: 'Porównaj liczbę elektronów walencyjnych oddawanych do wspólnego „morza”, ładunek powstających kationów oraz promienie atomowe $\text{Na}$ i $\text{Al}$.'
answer: 'Każdy atom sodu oddaje do „morza” tylko **1 elektron walencyjny**, tworząc kation $\text{Na}^+$ o dużym promieniu. Każdy atom glinu oddaje aż **3 elektrony walencyjne**, tworząc mniejszy kation $\text{Al}^{3+}$ o trzykrotnie większym ładunku dodatnim. Ponieważ w glinie na każdy kation przypada gęstsza chmura elektronowa, a kationy mają wyższy ładunek i leżą bliżej siebie, oddziaływanie elektrostatyczne (wiązanie metaliczne) jest znacznie silniejsze niż w sodzie – stąd wyższa temperatura topnienia i większa twardość.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: wiązanie metaliczne'
questions:
  - question: 'Z jakich elementów składa się sieć krystaliczna metalu według modelu wiązania metalicznego?'
    options:
      - text: 'Z dodatnich kationów metalu oraz zdelokalizowanych, swobodnych elektronów wspólnych dla całego kryształu.'
        correct: true
      - text: 'Z naprzemiennie ułożonych kationów metalu i anionów metalu.'
        feedback: 'Metale w kryształach nie tworzą anionów – ujemny ładunek równoważący kationy pochodzi od swobodnych elektronów.'
      - text: 'Z obojętnych cząsteczek dwuatomowych połączonych wiązaniem kowalencyjnym.'
        feedback: 'Taka budowa jest charakterystyczna dla wielu gazowych niemetali (np. $\text{O}_2, \text{N}_2$), a nie dla metali.'
      - text: 'Z pojedynczych protonów pływających w roztworze elektronów.'
        feedback: 'W węzłach sieci leżą całe kationy metalu (jądra wraz z wewnętrznymi powłokami elektronowymi), nie same protony.'
  - question: 'Co jest bezpośrednim nośnikiem prądu elektrycznego w miedzianym przewodzie?'
    options:
      - text: 'Swobodne (zdelokalizowane) elektrony walencyjne.'
        correct: true
      - text: 'Kationy $\text{Cu}^{2+}$ wędrujące wzdłuż przewodu.'
        feedback: 'Kationy metalu wykonują tylko drgania wokół położeń równowagi w sieci krystalicznej – nie przemieszczają się wzdłuż drutu.'
      - text: 'Obojętne atomy miedzi.'
        feedback: 'Obojętne cząstki nie przenoszą ładunku elektrycznego.'
  - question: 'Dlaczego metale są kowalne, a kryształy jonowe (np. $\text{NaCl}$) są kruche?'
    options:
      - text: 'W metalu bezkierunkowe morze elektronów utrzymuje warstwy kationów nawet po ich przesunięciu, a w krysztale jonowym przesunięcie ustawia obok siebie jednoimienne jony, które się odpychają.'
        correct: true
      - text: 'Wiązanie metaliczne jest zawsze słabsze od wiązania jonowego.'
        feedback: 'Wiele metali (np. wolfram, żelazo) ma ogromnie silne wiązania i bardzo wysokie temperatury topnienia, a mimo to zachowuje plastyczność.'
      - text: 'Kryształy jonowe nie zawierają żadnych ładunków elektrycznych.'
        feedback: 'Przeciwnie – kryształy jonowe składają się wyłącznie z dodatnich kationów i ujemnych anionów.'
  - question: 'Która z poniższych substancji przewodzi prąd elektryczny w stanie stałym?'
    options:
      - text: 'Cynk ($\text{Zn}$)'
        correct: true
      - text: 'Chlorek sodu ($\text{NaCl}$)'
        feedback: 'Stały $\text{NaCl}$ nie przewodzi prądu – zaczyna przewodzić dopiero po stopieniu lub rozpuszczeniu w wodzie.'
      - text: 'Siarka ($\text{S}_8$)'
        feedback: 'Siarka jest niemetalem o budowie kowalencyjnej i stanowi dobry izolator.'
      - text: 'Cukier (sacharoza)'
        feedback: 'Sacharoza składa się z obojętnych cząsteczek kowalencyjnych i nie przewodzi prądu ani w stanie stałym, ani w roztworze.'
  - question: 'Jak zmienia się opór elektryczny większości metali, gdy mocno je podgrzejemy?'
    options:
      - text: 'Rośnie, ponieważ silniej drgające kationy sieci częściej zderzają się ze swobodnymi elektronami.'
        correct: true
      - text: 'Maleje, ponieważ ciepło zawsze przyspiesza przepływ prądu.'
        feedback: 'Wzrost przewodnictwa przy ogrzewaniu jest typowy dla półprzewodników (metaloidów), a nie dla metali.'
      - text: 'Nie zmienia się w ogóle.'
        feedback: 'Temperatura wyraźnie wpływa na intensywność drgań sieci krystalicznej, a więc na opór metalu.'
```

## Podsumowanie

- **Wiązanie metaliczne** to bezkierunkowe oddziaływanie elektrostatyczne między dodatnimi **kationami metalu** w sieci krystalicznej a **„morzem” zdelokalizowanych, swobodnych elektronów**.
- Cały kawałek metalu pozostaje elektrycznie obojętny, ponieważ ładunek swobodnych elektronów dokładnie równoważy ładunek kationów.
- Model swobodnych elektronów wyjaśnia **przewodnictwo elektryczne** (uporządkowany dryf elektronów) oraz **przewodnictwo cieplne** (szybki transport energii kinetycznej).
- Ten sam model tłumaczy **kowalność i ciągliwość** (poślizg warstw kationów bez rozrywania wiązania) oraz **metaliczny połysk** (odbijanie światła przez swobodne elektrony).
- W przeciwieństwie do kruchych kryształów jonowych i izolatorów kowalencyjnych, metale przewodzą prąd już w stanie stałym i dają się plastycznie kształtować.
