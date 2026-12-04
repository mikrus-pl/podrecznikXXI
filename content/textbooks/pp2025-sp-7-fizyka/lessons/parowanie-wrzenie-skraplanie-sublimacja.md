---
title: "Parowanie, wrzenie, skraplanie, sublimacja i resublimacja"
requirements: ["IV.7", "IV.8.a"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie cząsteczek, dlaczego parowanie chłodzi ciecz oraz od czego zależy jego szybkość,'
  - 'porównasz parowanie z wrzeniem i wyjaśnisz, dlaczego podczas wrzenia temperatura wody nie rośnie,'
  - 'opiszesz pokaz doświadczalny wrzenia i skraplania oraz podasz przykłady skraplania z przyrody,'
  - 'rozpoznasz sublimację i resublimację oraz uporządkujesz wszystkie sześć przemian stanów skupienia.'
keywords: [parowanie, wrzenie, skraplanie, sublimacja, resublimacja, temperatura wrzenia, ciśnienie atmosferyczne, przemiany stanów skupienia]
---

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Trzy wcześniejsze lekcje świetnie łączą się z dzisiejszymi przemianami fazowymi.
tabs:
  - label: Topnienie i płaski odcinek
    text: 'Podczas topnienia lodu termometr stoi na $0\ ^\circ\text{C}$, bo całe dostarczane ciepło idzie na zrywanie wiązań między cząsteczkami. Podczas wrzenia dzieje się coś bardzo podobnego!'
    link: /lekcja/pp2025-sp-7-fizyka/topnienie-i-krzepniecie
    linkLabel: Wróć do topnienia i krzepnięcia
  - label: Przyciąganie cząsteczek
    text: 'Cząsteczki w cieczy przyciągają się nawzajem (siły spójności). Aby oderwać cząsteczkę od cieczy i zamienić ją w gaz, trzeba pokonać te siły.'
    link: /lekcja/pp2025-sp-7-fizyka/sily-miedzyczasteczkowe
    linkLabel: Wróć do sił międzycząsteczkowych
  - label: Ciśnienie atmosferyczne
    text: 'Powietrze naciska na powierzchnię każdej cieczy. Im wyżej w górach, tym ciśnienie atmosferyczne jest niższe.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-5
    linkLabel: Wróć do ciśnienia atmosferycznego
```

## Dlaczego po wyjściu z basenu robi się zimno?

Jest ciepły, letni dzień – termometr pokazuje $28\ ^\circ\text{C}$. Woda w basenie była przyjemna, ale w chwili wyjścia na brzeg powiew lekkiego wiatru sprawia, że na skórze od razu pojawia się gęsia skórka. Choć powietrze jest ciepłe, mokre ciało wyraźnie marznie!

A teraz przenieś się w środek mroźnej zimy. Na balkonie przy temperaturze $-5\ ^\circ\text{C}$ wisi mokre pranie. Najpierw zamarza na sztywną deskę, a mimo to po kilku godzinach na wietrze zdejmuje się je zupełnie suche – choć lód wcale nie miał szansy się stopić.

Oba te zjawiska – letni chłód mokrej skóry i zimowe schnięcie prania – można wyjaśnić przemianami stanów skupienia prowadzącymi do gazu i z powrotem. Poznajmy cztery pozostałe przemiany i zamknijmy pełną mapę wszystkich sześciu zmian stanu skupienia.

## Parowanie – ucieczka najszybszych cząsteczek

**Parowanie** to przechodzenie cieczy w gaz (parę), które zachodzi wyłącznie na powierzchni cieczy i w każdej temperaturze, w której substancja jest ciekła. Ale dlaczego parująca woda na skórze albo pot tak skutecznie chłodzą nasze ciało? Zajrzyj w głąb cieczy krok po kroku.

```scene
model: fizyka/parowanie-wrzenie-sublimacja
title: Parowanie w skali cząsteczek
caption: 'Woda w ogromnym powiększeniu. Kółka to cząsteczki, ogonek pokazuje, jak szybko się poruszają (im dłuższy, tym szybciej); najszybsze są pomarańczowe. Termometr pokazuje temperaturę początkową. Cząsteczek jest tylko kilkadziesiąt, dlatego spadek średniej energii jest mocno przesadzony, a liczba odrywających się cząsteczek – umowna. Przebieg trwa kilka sekund; przycisk w scenie zatrzymuje go i uruchamia od nowa.'
height: 480
start: steps
markers: false
params: { temperatura: 20, otoczenie: spokoj }
controls:
  - { id: temperatura, label: Temperatura wody, type: slider, min: 20, max: 90, step: 10, value: 20, unit: "°C" }
  - id: otoczenie
    label: Nad wodą
    type: choice
    value: spokoj
    options: [{ value: spokoj, label: spokojne powietrze }, { value: wiatr, label: wiatr }]
steps:
  - title: Cząsteczki o różnych szybkościach
    text: 'Woda ma $20\ ^\circ\text{C}$. Ogonek każdej cząsteczki pokazuje, jak szybko się porusza. Cząsteczki nie poruszają się jednakowo: większość ma szybkość zbliżoną do średniej, a nieliczne – pomarańczowe – są znacznie szybsze.'
    state: { temperatura: 20, otoczenie: spokoj }
  - title: Odrywają się najszybsze i tylko z powierzchni
    text: 'Cząsteczkę przy powierzchni sąsiedzi przyciągają w głąb wody. Oderwać się może tylko taka, która ma bardzo dużą energię kinetyczną. Szybka cząsteczka z głębi musi najpierw dotrzeć do powierzchni, bo ze wszystkich stron otaczają ją sąsiedzi. To jest **parowanie**.'
    state: { temperatura: 20, otoczenie: spokoj }
  - title: W cieplejszej wodzie paruje więcej
    text: 'W $60\ ^\circ\text{C}$ cząsteczki poruszają się średnio szybciej, więc więcej z nich ma energię wystarczającą do oderwania się. Nad wodą zbiera się para, a część jej cząsteczek trafia z powrotem do wody.'
    state: { temperatura: 60, otoczenie: spokoj }
  - title: Średnia energia pozostałych spada
    text: 'Spójrz na pasek pod zlewką. Kreska to średnia energia kinetyczna cząsteczek na początku. Po oderwaniu się najszybszych średnia energia cząsteczek, które zostały w wodzie, jest mniejsza. Mniejsza średnia energia kinetyczna to niższa temperatura – parowanie ochładza wodę.'
    state: { temperatura: 60, otoczenie: spokoj }
  - title: Wiatr przyspiesza parowanie
    text: 'Wiatr zabiera parę znad powierzchni, więc żadna cząsteczka nie wraca do wody. Pasek średniej energii spada bardziej niż w spokojnym powietrzu. Dlatego na wietrze mokra skóra marznie mocniej.'
    state: { temperatura: 60, otoczenie: wiatr }
  - title: Twoja kolej
    text: 'Ustaw $40\ ^\circ\text{C}$ i porównaj spokojne powietrze z wiatrem. Po zakończeniu przebiegu odczytaj, ile cząsteczek zostało w wodzie. Kiedy jest ich mniej i dlaczego?'
    state: { temperatura: 40, otoczenie: spokoj }
parts:
  - id: woda
    name: Woda w zlewce
    text: 'Ciecz w ogromnym powiększeniu. Cząsteczki są blisko siebie i przyciągają się nawzajem.'
  - id: szybkie
    name: Najszybsze cząsteczki
    text: 'Cząsteczki o największej energii kinetycznej. Tylko one mogą pokonać przyciąganie sąsiadów i oderwać się od cieczy.'
  - id: powierzchnia
    name: Powierzchnia wody
    text: 'Granica wody i powietrza. Parowanie zachodzi wyłącznie tutaj.'
  - id: para
    name: Para wodna
    text: 'Cząsteczki, które oderwały się od cieczy. W spokojnym powietrzu część z nich wraca do wody.'
  - id: srednia
    name: Średnia energia cząsteczek w wodzie
    text: 'Średnia energia kinetyczna cząsteczek, które zostały w cieczy. Kreska pokazuje wartość z początku. Im mniejsza średnia, tym niższa temperatura wody.'
  - id: termometr
    name: Termometr
    text: 'Temperatura wody na początku przebiegu.'
```

```steps
title: Dlaczego parowanie ochładza ciecz?
steps:
  - icon: 🏃
    title: Różne prędkości cząsteczek
    text: 'Cząsteczki cieczy poruszają się chaotycznie, ale **nie wszystkie tak samo szybko**. Część porusza się wolniej, a część znacznie szybciej od średniej. Temperatura zależy od **średniej** energii kinetycznej wszystkich cząsteczek (pamiętasz to z lekcji o energii wewnętrznej).'
  - icon: 🚀
    title: Uciekają najszybsze cząsteczki
    text: 'Aby wyrwać się z cieczy w powietrze, cząsteczka przy samej powierzchni musi pokonać przyciąganie sąsiadów. Uda się to tylko tym cząsteczkom, które mają **największą energię kinetyczną** – czyli poruszają się najszybciej.'
  - icon: 📉
    title: Średnia energia pozostałych spada
    text: 'Gdy z drużyny odchodzą najszybsi biegacze, średnia prędkość pozostałych graczy spada. Dokładnie tak samo dzieje się w cieczy: po ucieczce najszybszych cząsteczek **średnia energia kinetyczna pozostałych maleje**.'
  - icon: ❄️
    title: Spadek temperatury i pobór ciepła
    text: 'Mniejsza średnia energia kinetyczna oznacza **niższą temperaturę cieczy**. Ochłodzona cienka warstwa wody na skórze pobiera teraz ciepło z Twojego ciała – dlatego pot chłodzi organizm podczas upału, a po wyjściu z basenu czujesz chłód.'
done: Teraz to ma pełny sens!
```

Parowanie zawsze wymaga pokonania sił międzycząsteczkowych, dlatego **podczas parowania ciecz pobiera ciepło** (z własnego wnętrza lub z otoczenia). Właśnie ten mechanizm ratuje nas przed przegrzaniem latem – gruczoły potowe zwilżają skórę, a parujący pot odbiera nadmiar ciepła. Z kolei psy nie pocą się całą skórą, dlatego w upał dyszą z wysuniętym, wilgotnym językiem.

### Od czego zależy szybkość parowania?

Cząsteczkowy obraz parowania pozwala od razu przewidzieć, co je przyspiesza, a co spowalnia:

1. **Temperatura cieczy** – im wyższa temperatura, tym więcej cząsteczek ma wystarczająco dużą energię, by wyrwać się z powierzchni. Mokra koszulka wyschnie w pełnym słońcu wielokrotnie szybciej niż w chłodnej piwnicy.
2. **Pole powierzchni cieczy** – parują tylko cząsteczki leżące na samej granicy z powietrzem. Im większa powierzchnia, tym więcej cząsteczek może uciec jednocześnie. Dlatego gorąca zupa szybciej stygnie na szerokim talerzu niż w wysokim kubku, a pranie rozwiesza się rozłożone, nie zwinięte w kulkę.
3. **Ruch powietrza (wiatr, przewiew)** – tuż nad powierzchnią cieczy unosi się chmura cząsteczek pary; część z nich wraca z powrotem do cieczy. Wiatr zdmuchuje parę znad powierzchni i nie pozwala cząsteczkom wracać. Dlatego wietrzny dzień błyskawicznie osusza kałuże i powoduje silniejszy chłód na mokrej skórze.
4. **Rodzaj cieczy** – im słabsze przyciąganie między cząsteczkami cieczy, tym łatwiej jej wyparować. Alkohol (np. w płynie do dezynfekcji rąk) albo perfumy parują znacznie szybciej niż woda i od razu dają wyraźne uczucie chłodu na skórze. Z kolei olej kuchenny paruje niezwykle wolno.

```callout
kind: zapamietaj
title: Najważniejsze cechy parowania
text: 'Parowanie zachodzi **w każdej temperaturze**, w której istnieje ciecz, i wyłącznie **na jej powierzchni**. Ponieważ uciekają najszybsze cząsteczki, parowanie zawsze wiąże się z **pobieraniem ciepła** i prowadzi do ochładzania cieczy lub powierzchni, z której ciecz paruje.'
```

## Parowanie a wrzenie – dwie twarze tej samej przemiany

```scene
model: fizyka/parowanie-wrzenie-sublimacja
title: Parowanie, wrzenie i skraplanie na zimnej płytce
caption: 'Ta sama woda w ogromnym powiększeniu. Płyta pod zlewką grzeje dopiero w $100\ ^\circ\text{C}$ – wtedy w całej objętości wody powstają pęcherzyki pary (ciemne kółka). Liczby cząsteczek i ich szybkości są umowne.'
height: 480
start: steps
markers: false
params: { temperatura: 80, otoczenie: spokoj }
controls:
  - { id: temperatura, label: Temperatura wody, type: slider, min: 20, max: 100, step: 10, value: 80, unit: "°C" }
  - id: otoczenie
    label: Nad wodą
    type: choice
    value: spokoj
    options: [{ value: spokoj, label: spokojne powietrze }, { value: pokrywka, label: zimna płytka }]
steps:
  - title: Gorąca woda paruje z powierzchni
    text: 'Woda ma $80\ ^\circ\text{C}$. Paruje szybciej niż w $20\ ^\circ\text{C}$, ale nadal tylko z powierzchni. W głębi wody nie ma pęcherzyków.'
    state: { temperatura: 80, otoczenie: spokoj }
  - title: W 100 °C woda wrze
    text: 'Płyta grzewcza dostarcza ciepło, a w całej objętości wody powstają pęcherzyki pary. Rosną, unoszą się i pękają na powierzchni. To jest **wrzenie**.'
    state: { temperatura: 100, otoczenie: spokoj }
  - title: Temperatura stoi w miejscu
    text: 'Płyta grzeje bez przerwy, a pasek średniej energii ani nie rośnie, ani nie spada. Termometr pokazuje wciąż $100\ ^\circ\text{C}$. Całe dostarczane ciepło idzie na odrywanie cząsteczek od siebie, a nie na przyspieszanie ich ruchu.'
    state: { temperatura: 100, otoczenie: spokoj }
  - title: Skraplanie na zimnej płytce
    text: 'Nad zlewką trzymamy zimną płytkę. Cząsteczki pary uderzają w nią, oddają jej część energii i zwalniają. Przyciąganie znów łączy je w krople – to **skraplanie**. Pomarańczowe strzałki pokazują ciepło oddawane płytce.'
    state: { temperatura: 100, otoczenie: pokrywka }
  - title: Twoja kolej
    text: 'Ustaw $60\ ^\circ\text{C}$ i zimną płytkę. Czy krople powstają także wtedy, gdy woda nie wrze? Skąd biorą się cząsteczki, które się skraplają?'
    state: { temperatura: 80, otoczenie: spokoj }
parts:
  - id: woda
    name: Woda w zlewce
    text: 'Ciecz w ogromnym powiększeniu. Cząsteczki są blisko siebie i przyciągają się nawzajem.'
  - id: powierzchnia
    name: Powierzchnia wody
    text: 'Parowanie zachodzi tylko tutaj – w każdej temperaturze.'
  - id: pecherzyki
    name: Pęcherzyki pary
    text: 'Powstają w całej objętości wody dopiero w temperaturze wrzenia. W środku są cząsteczki pary.'
  - id: plyta
    name: Płyta grzewcza
    text: 'Dostarcza ciepło. Podczas wrzenia całe to ciepło idzie na odrywanie cząsteczek od siebie, więc temperatura wody nie rośnie.'
  - id: pokrywka
    name: Zimna płytka
    text: 'Szklana płytka nad zlewką. Cząsteczki pary oddają jej energię i ją ogrzewają.'
  - id: krople
    name: Krople
    text: 'Skroplona para. Cząsteczki znów są blisko siebie i przyciągają się jak w cieczy.'
  - id: srednia
    name: Średnia energia cząsteczek w wodzie
    text: 'Podczas wrzenia stoi w miejscu – tak jak temperatura.'
  - id: termometr
    name: Termometr
    text: 'Temperatura wody. Podczas wrzenia pod normalnym ciśnieniem pokazuje $100\ ^\circ\text{C}$.'
```

Gdy stawiasz garnek z wodą na kuchence, woda paruje z powierzchni przez cały czas – najpierw powoli, potem coraz szybciej. Jednak w temperaturze $100\ ^\circ\text{C}$ (pod normalnym ciśnieniem atmosferycznym) zachodzi gwałtowna zmiana: w głębi wody zaczynają masowo powstawać pęcherzyki pary wodnej, które szybko rosną, unoszą się w górę i pękają na powierzchni. To **wrzenie**.

Dlaczego pęcherzyki nie mogły powstawać w środku wody, gdy miała ona tylko $50\ ^\circ\text{C}$? Ponieważ od góry na ciecz naciska powietrze ([ciśnienie atmosferyczne](/lekcja/pp2025-sp-7-fizyka/t-3-p1-5)), które zgniata zbyt słabe pęcherzyki pary. Dopiero w **temperaturze wrzenia** ciśnienie pary wewnątrz pęcherzyków staje się wystarczająco duże, by pokonać ciśnienie zewnętrzne (przede wszystkim ciśnienie atmosferyczne) i wypchnąć wodę na boki.

### Dlaczego podczas wrzenia termometr zatrzymuje się na 100 °C?

Pamiętasz drugi, bardzo długi płaski odcinek na interaktywnym wykresie ogrzewania z lekcji [Topnienie i krzepnięcie](/lekcja/pp2025-sp-7-fizyka/topnienie-i-krzepniecie)? W temperaturze $100\ ^\circ\text{C}$ historia z topnienia powtarza się w jeszcze większej skali!

Kiedy woda wrze, **jej temperatura przestaje rosnąć**, mimo że palnik bez przerwy dostarcza energię. Całe dopływające ciepło zużywa się na **całkowite oderwanie cząsteczek cieczy od siebie** – pokonanie sił przyciągania i rozproszenie cząsteczek w gazie (wzrost energii potencjalnej, zobacz też [Energia wewnętrzna](/lekcja/pp2025-sp-7-fizyka/energia-wewnetrzna-praca-i-cieplo)). Średnia energia kinetyczna cząsteczek cieczy nie wzrasta, więc termometr uparcie pokazuje $100\ ^\circ\text{C}$, dopóki cała woda nie zamieni się w parę.

### Co ma do tego wysokość nad poziomem morza?

Skoro powstawanie pęcherzyków w głębi cieczy zależy od nacisku powietrza nad naczyniem, to **temperatura wrzenia zależy od ciśnienia**:
- **W wysokich górach** ciśnienie atmosferyczne jest wyraźnie niższe niż nad morzem. Pęcherzyki pary łatwiej pokonują nacisk powietrza, więc woda wrze w niższej temperaturze – w wysokich Alpach około $90\ ^\circ\text{C}$, a na szczycie Mount Everestu już w około $70\ ^\circ\text{C}$! W takiej wodzie nie da się porządnie ugotować ziemniaków ani jajka na twardo.
- **W szybkowarze** (szczelnym garnku z zaworem) ciśnienie nad wodą rośnie powyżej ciśnienia atmosferycznego. Woda wrze wtedy w około $120\ ^\circ\text{C}$, dlatego potrawy gotują się w nim dużo szybciej.

Porównaj teraz dokładnie oba zjawiska w jednej tabeli:

| Cecha | Parowanie | Wrzenie |
|---|---|---|
| **Gdzie zachodzi?** | Wyłącznie na **powierzchni** cieczy. | W **całej objętości** cieczy (pęcherzyki pary powstają w środku i unoszą się ku górze). |
| **W jakiej temperaturze?** | W **każdej** temperaturze, w której substancja jest cieczą. | W jednej, stałej **temperaturze wrzenia** (zależnej od rodzaju cieczy i ciśnienia; dla wody pod normalnym ciśnieniem $100\ ^\circ\text{C}$). |
| **Czy temperatura może rosnąć w trakcie podgrzewania?** | Tak – ogrzewana woda paruje i jednocześnie się nagrzewa. | **Nie** – mimo stałego dostarczania ciepła temperatura pozostaje stała aż do wyparowania całej cieczy. |
| **Przebieg i tempo** | Zazwyczaj spokojne, niewidoczne w głębi cieczy. | Gwałtowne, z charakterystycznym bulgotaniem. |
| **Wymiana ciepła** | **Pobiera ciepło**. | **Pobiera ciepło**. |

## Skraplanie – gdy para zamienia się z powrotem w ciecz

Przemianą odwrotną do parowania i wrzenia jest **skraplanie** (kondensacja) – przejście gazu w ciecz. Kiedy cząsteczki pary wodnej trafią w chłodniejsze powietrze albo zetkną się z zimną powierzchnią, oddają część swojej energii i zwalniają. Wtedy siły przyciągania międzycząsteczkowego znów biorą górę i łączą cząsteczki w drobne kropelki cieczy.

Ponieważ cząsteczki odtwarzają wzajemne przyciąganie w cieczy, podczas skraplania substancja **oddaje ciepło** otoczeniu (tyle samo, ile potrzeba do jej wyparowania w tej samej temperaturze!).

```callout
kind: uwaga
title: Dwa częste mity o parze wodnej
text: '1. **Para wodna jest całkowicie przezroczysta i niewidzialna!** Biała chmurka, którą widzisz kilka centymetrów nad dzióbkiem czajnika, to NIE jest gazowa para wodna – to już **skroplone, mikroskopijne kropelki ciekłej wody** (mgiełka). Tuż przy samym dzióbku widać przezroczystą przerwę: dopiero tam znajduje się prawdziwa, niewidzialna para wodna. 2. **Para wodna w $100\ ^\circ\text{C}$ parzy znacznie dotkliwiej niż wrząca woda w $100\ ^\circ\text{C}$.** Gdy para dotyka chłodniejszej skóry, najpierw się na niej **skrapla**, uwalniając ogromną porcję ciepła wprost do skóry, a dopiero potem stygnie jako gorąca woda.'
```

Skraplanie widzisz wokół siebie niemal codziennie:
- **Rosa** – w chłodny poranek para wodna z powietrza skrapla się na wychłodzonych źdźbłach trawy.
- **Mgła i chmury** – to miliardy maleńkich kropelek ciekłej wody powstałych ze skroplenia pary wodnej w ochłodzonym powietrzu (a w bardzo mroźnych chmurach wysoko na niebie także drobnych kryształków lodu).
- **Zaparowane okulary** – po wejściu z zimowego mrozu do ciepłego, wilgotnego pokoju para wodna z powietrza natychmiast skrapla się na lodowatych szkłach.
- **Krople na zimnej butelce** wyjętej z lodówki – woda nie „przecieka” przez szkło; to para wodna z powietrza w pokoju skrapla się na chłodnych ściankach.

## Pokaz doświadczalny: wrzenie i skraplanie wody

Przyjrzyjmy się pokazowi laboratoryjnemu, który pozwala jednocześnie zaobserwować wrzenie w stałej temperaturze i skraplanie pary w kropelki wody.

```callout
kind: uwaga
title: Bezpieczeństwo podczas pokazu z wrzącą wodą
text: 'Wrząca woda i gorąca para wodna powodują bolesne oparzenia! Pokaz z palnikiem i kolbą prowadzi nauczyciel. Uczniowie obserwują doświadczenie z bezpiecznej odległości, a szklaną płytkę lub pokrywkę nad parą należy trzymać wyłącznie przez szczypce lub rękawicę ochronną. Nigdy nie pochylaj twarzy nad naczyniem z wrzącą wodą.'
```

**Pytanie badawcze:** Jak zachowuje się temperatura wody przed wrzeniem i w trakcie wrzenia oraz co dzieje się z parą wodną po zetknięciu z chłodną powierzchnią?

**Przyrządy i materiały:**
- żaroodporna kolba lub zlewka napełniona do połowy zimną wodą,
- statyw z siatką oraz palnik lub płyta grzewcza,
- termometr laboratoryjny o zakresie do co najmniej $110\ ^\circ\text{C}$ (zawieszony w uchwycie tak, by zbiorniczek był zanurzony w wodzie, ale nie dotykał gorącego dna),
- stoper,
- czysta, sucha, chłodna szklana płytka lub metalowa pokrywka trzymana w szczypcach.

**Przebieg:**
1. Włącz ogrzewanie pod kolbą z wodą i co minutę odczytuj temperaturę na termometrze, obserwując wnętrze cieczy.
2. Gdy woda zacznie gwałtownie wrzeć, kontynuuj obserwację termometru jeszcze przez $2$–$3$ minuty bez zmniejszania grzania.
3. Ostrożnie przytrzymaj suchą, chłodną szklaną płytkę kilka centymetrów nad wylotem kolby z wrzącą wodą (pod lekkim skosem) i obserwuj jej dolną powierzchnię.

**Obserwacje:**
1. Na początku temperatura wody systematycznie rośnie. Przy około $60\ ^\circ\text{C}$–$80\ ^\circ\text{C}$ na dnie pojawiają się drobne pęcherzyki (to głównie powietrze rozpuszczone w wodzie, a bliżej $90\ ^\circ\text{C}$ także drobne pęcherzyki pary zapadające się w chłodniejszej wodzie wyżej – stąd cichy szum).
2. Gdy termometr dochodzi do około $100\ ^\circ\text{C}$, w całej objętości wody powstają duże pęcherzyki pary wodnej, które pędzą w górę i pękają na powierzchni. **Wskazanie termometru zatrzymuje się na $100\ ^\circ\text{C}$** i nie rośnie, mimo że palnik nadal mocno grzeje.
3. Tuż nad powierzchnią wrzącej wody widać przezroczystą strefę (niewidzialna para), a nieco wyżej – białą mgiełkę. Na chłodnej szklanej płytce błyskawicznie pojawia się mgiełka, która po chwili łączy się w duże, wyraźne **krople ciekłej wody** spływające w dół. Sama płytka staje się wyraźnie ciepła.

**Wniosek:** wrzenie zachodzi w całej objętości cieczy w stałej temperaturze mimo ciągłego dopływu ciepła. Niewidzialna para wodna w zetknięciu z chłodną powierzchnią **skrapla się** z powrotem w ciekłą wodę, oddając płytce ciepło.

## Bez przystanku na ciecz: sublimacja i resublimacja

W życiu codziennym najczęściej oglądamy drogę dwuetapową: ciało stałe → ciecz → gaz. Okazuje się jednak, że substancja potrafi przeskoczyć stan ciekły i zamienić się **bezpośrednio z ciała stałego w gaz** albo **bezpośrednio z gazu w ciało stałe**!

- **Sublimacja** to bezpośrednie przejście ze stanu stałego w stan gazowy z pominięciem cieczy. Aby cząsteczki mogły oderwać się prosto z kryształu i ulecieć w przestrzeń, muszą pokonać silne wiązania – dlatego **sublimacja pobiera ciepło**.
  - *Schnięcie prania na mrozie:* woda w mokrym ręczniku zamarza w lód, a potem lód powoli sublimuje prosto w parę wodną – szczególnie szybko w słoneczny, wietrzny dzień. Tak samo w mroźne dni powoli znikają zaspy śniegu, choć temperatura nie przekracza $0\ ^\circ\text{C}$.
  - *Suchy lód:* to zestalony dwutlenek węgla ($\text{CO}_2$). Pod normalnym ciśnieniem w ogóle nie topi się w kałużę – w temperaturze około $-78{,}5\ ^\circ\text{C}$ od razu sublimuje w gazowy $\text{CO}_2$. Używa się go do chłodzenia żywności w transporcie, bo niczego nie moczy (stąd nazwa „suchy”). Na scenie tworzy gęstą białą mgłę: zimny gaz $\text{CO}_2$ schładza powietrze i powoduje skraplanie się pary wodnej z otoczenia.
  - *Jod:* ciemnoszare kryształki jodu już po delikatnym podgrzaniu poniżej temperatury topnienia (w laboratorium wyłącznie pod wyciągiem!) od razu zamieniają się w intensywnie fioletowy gaz, a po zetknięciu z chłodną ścianką naczynia resublimują z powrotem w błyszczące kryształki.
- **Resublimacja** to przemiana odwrotna – bezpośrednie przejście ze stanu gazowego w stały z pominięciem cieczy. Cząsteczki gazu łączą się od razu w uporządkowaną sieć kryształu, dlatego **resublimacja oddaje ciepło** otoczeniu.
  - *Szron:* w mroźną noc para wodna z powietrza styka się z bardzo zimną szybą, karoserią auta albo źdźbłami trawy (poniżej $0\ ^\circ\text{C}$) i bez fazy ciekłej tworzy misterne kryształki lodu.
  - *Szadź krystaliczna:* białe, puszyste igiełki lodu narastające z pary wodnej na gałęziach drzew i przewodach w mroźnym powietrzu.
  - *Płatki śniegu:* powstają wysoko w mroźnych chmurach, gdy para wodna resublimuje na drobinkach pyłu w sześcioramienne kryształki.

```callout
kind: definicja
title: Sublimacja i resublimacja
text: '**Sublimacja** to bezpośrednia zmiana stanu stałego w gazowy (z pominięciem cieczy) – substancja **pobiera ciepło**. **Resublimacja** to bezpośrednia zmiana stanu gazowego w stały (z pominięciem cieczy) – substancja **oddaje ciepło**.'
```

## Pełna mapa sześciu przemian stanów skupienia

```scene
model: fizyka/przemiany-stanow-skupienia
title: Sześć przemian między trzema stanami skupienia
caption: 'Trzy okna pokazują tę samą substancję w ogromnym powiększeniu. Strzałki górne prowadzą ku większej swobodzie cząsteczek, dolne – z powrotem ku porządkowi. Przemianę wybierzesz pod rysunkiem albo klikając strzałkę.'
height: 460
start: steps
markers: false
params: { przemiana: "", cieplo: false, nazwy: true }
controls:
  - id: przemiana
    label: Przemiana
    type: choice
    value: ""
    options:
      - { value: topnienie, label: topnienie }
      - { value: krzepniecie, label: krzepnięcie }
      - { value: parowanie, label: parowanie i wrzenie }
      - { value: skraplanie, label: skraplanie }
      - { value: sublimacja, label: sublimacja }
      - { value: resublimacja, label: resublimacja }
  - { id: cieplo, label: 'Pokaż, kiedy substancja pobiera, a kiedy oddaje ciepło', type: toggle, value: false }
steps:
  - title: Trzy stany, sześć dróg
    text: 'W ciele stałym cząsteczki drgają w uporządkowanej sieci, w cieczy są blisko siebie, ale bez porządku, a w gazie są daleko od siebie i szybko lecą. Każda strzałka to jedna przemiana stanu skupienia.'
    state: { przemiana: "", cieplo: false }
  - title: Topnienie
    text: 'Z ciała stałego w ciecz. Cząsteczki opuszczają swoje miejsca w sieci i zaczynają przesuwać się obok siebie. Trzeba przy tym rozerwać wiązania, więc substancja **pobiera ciepło**.'
    state: { przemiana: topnienie, cieplo: true }
  - title: Parowanie i wrzenie
    text: 'Z cieczy w gaz. Cząsteczki pokonują przyciąganie sąsiadów i oddalają się od siebie – substancja **pobiera ciepło**.'
    state: { przemiana: parowanie, cieplo: true }
  - title: Sublimacja
    text: 'Z ciała stałego od razu w gaz, z pominięciem cieczy – tak schnie zamarznięte pranie. Cząsteczki odrywają się wprost z kryształu, więc substancja także **pobiera ciepło**.'
    state: { przemiana: sublimacja, cieplo: true }
  - title: Skraplanie
    text: 'Droga powrotna: z gazu w ciecz. Cząsteczki pary zbliżają się i znów się przyciągają, a substancja **oddaje ciepło** – jak para na zimnej płytce w pokazie.'
    state: { przemiana: skraplanie, cieplo: true }
  - title: Twoja kolej
    text: 'Zostały krzepnięcie i resublimacja. Zanim włączysz barwy ciepła, przewidź: czy te przemiany pobierają ciepło, czy je oddają? Wybierz każdą z nich i sprawdź przełącznikiem.'
    state: { przemiana: "", cieplo: false }
parts:
  - id: stale
    name: Ciało stałe
    text: 'Cząsteczki ułożone w sieć, drgają wokół stałych miejsc.'
  - id: ciecz
    name: Ciecz
    text: 'Cząsteczki blisko siebie, bez porządku – przesuwają się obok siebie.'
  - id: gaz
    name: Gaz
    text: 'Cząsteczki daleko od siebie, szybko lecą i zderzają się.'
  - id: topnienie
    name: Topnienie
    text: 'Ciało stałe → ciecz. Pobiera ciepło.'
  - id: krzepniecie
    name: Krzepnięcie
    text: 'Ciecz → ciało stałe. Oddaje ciepło.'
  - id: parowanie
    name: Parowanie i wrzenie
    text: 'Ciecz → gaz. Pobiera ciepło.'
  - id: skraplanie
    name: Skraplanie
    text: 'Gaz → ciecz. Oddaje ciepło.'
  - id: sublimacja
    name: Sublimacja
    text: 'Ciało stałe → gaz, z pominięciem cieczy. Pobiera ciepło.'
  - id: resublimacja
    name: Resublimacja
    text: 'Gaz → ciało stałe, z pominięciem cieczy. Oddaje ciepło.'
```

Masz już w ręku cały komplet. Zestawmy wszystkie sześć przemian stanów skupienia w jednej przejrzystej tabeli – świetnie nadaje się do powtórki przed sprawdzianem.

| Nazwa przemiany | Kierunek przejścia | Ciepło | Co dzieje się z cząsteczkami? | Przykłady z życia |
|---|---|---|---|---|
| **Topnienie** | ciało stałe → ciecz | pobiera ciepło | Wiązania sieci krystalicznej pękają; cząsteczki mogą się przesuwać. | Topnienie lodu w szklance, topnienie czekolady. |
| **Krzepnięcie** | ciecz → ciało stałe | oddaje ciepło | Cząsteczki zwalniają i ustawiają się w sztywnej sieci. | Zamarzanie jeziora, zastyganie wosku. |
| **Parowanie i wrzenie** | ciecz → gaz | pobiera ciepło | Cząsteczki pokonują przyciąganie sąsiadów i rozlatują się swobodnie. | Schnięcie kałuży, chłodzenie potem, gotowanie wody. |
| **Skraplanie** | gaz → ciecz | oddaje ciepło | Cząsteczki gazu zwalniają i łączą się z powrotem w kropelki cieczy. | Rosa, mgła, zaparowane okulary, krople na pokrywce. |
| **Sublimacja** | ciało stałe → gaz | pobiera ciepło | Cząsteczki odrywają się wprost z kryształu w powietrze (bez cieczy). | Schnięcie prania na mrozie, suchy lód ($\text{CO}_2$), kryształki jodu. |
| **Resublimacja** | gaz → ciało stałe | oddaje ciepło | Z pary od razu powstają uporządkowane kryształy (bez cieczy). | Szron na szybach i trawie, szadź na gałęziach, śnieg w chmurach. |

```callout
kind: wskazowka
title: Prosta reguła, która nigdy nie zawodzi
text: 'Nie trzeba wkuwać na pamięć, które przemiany pobierają, a które oddają ciepło! Zapamiętaj jedną zasadę: **droga ku większej swobodzie cząsteczek** (ciało stałe → ciecz → gaz: topnienie, parowanie, sublimacja) wymaga rozrywania wiązań, więc **zawsze pobiera ciepło**. **Droga powrotna ku porządkowi** (gaz → ciecz → ciało stałe: skraplanie, krzepnięcie, resublimacja) odtwarza wiązania, więc **zawsze oddaje ciepło**.'
```

## Ćwiczenia

```match
title: Rozpoznaj przemianę stanu skupienia
pairs:
  - { left: 'zaparowane okulary po wejściu z mrozu do ciepłego domu', right: 'skraplanie (gaz → ciecz, oddaje ciepło)' }
  - { left: 'schnięcie zamarzniętego prania na balkonie w temperaturze −6 °C', right: 'sublimacja (ciało stałe → gaz, pobiera ciepło)' }
  - { left: 'biały szron na szybie samochodu w mroźny poranek', right: 'resublimacja (gaz → ciało stałe, oddaje ciepło)' }
  - { left: 'chłodzenie skóry przez parujący pot po biegu', right: 'parowanie (ciecz → gaz, pobiera ciepło)' }
  - { left: 'tworzenie się pęcherzyków pary w całej objętości wody przy 100 °C', right: 'wrzenie (ciecz → gaz, pobiera ciepło)' }
  - { left: 'zastyganie ciekłego wosku spływającego po świecy', right: 'krzepnięcie (ciecz → ciało stałe, oddaje ciepło)' }
```

```order
title: Jak parowanie chłodzi mokrą skórę?
task: 'Ułóż w logicznej kolejności kroki wyjaśniające, dlaczego po wyjściu z basenu na wietrze szybko robi się zimno.'
items:
  - 'Po wyjściu z wody na skórze pozostaje cienka warstwa wody, której cząsteczki poruszają się chaotycznie z różnymi prędkościami.'
  - 'Z powierzchni uciekają w powietrze najszybsze cząsteczki, a wiatr zdmuchuje parę znad skóry, nie pozwalając im wracać do wody.'
  - 'Wskutek ucieczki najszybszych cząsteczek spada średnia energia kinetyczna cząsteczek pozostałych w wodzie, więc woda na skórze ochładza się.'
  - 'Ochłodzona warstwa wody intensywnie pobiera ciepło ze skóry, wywołując wyraźne uczucie zimna.'
```

```reveal
title: Zadanie 1 – czy mocniejszy płomień ugotuje ziemniaki szybciej?
prompt: 'Kuba gotuje ziemniaki w otwartym garnku. Woda już gwałtownie wrze, ale Kuba przekręca palnik z małego płomienia na maksymalny, licząc, że woda stanie się gorętsza niż $100\ ^\circ\text{C}$ i ziemniaki ugotują się dużo szybciej. Czy Kuba ma rację? Wyjaśnij na podstawie dzisiejszej lekcji.'
hint: 'Przypomnij sobie, co wskazuje termometr we wrzącej wodzie pod stałym ciśnieniem i na co idzie dodatkowa porcja ciepła z dużego płomienia.'
answer: 'Kuba **nie ma racji**. W otwartym garnku pod normalnym ciśnieniem atmosferycznym wrząca woda ma stałą temperaturę **$100\ ^\circ\text{C}$** – nawet maksymalny płomień nie podniesie jej temperatury ani o jeden stopień. Dodatkowe ciepło zużywa się wyłącznie na szybsze odrywanie cząsteczek od cieczy, czyli na zamienianie większej ilości wody w parę (woda po prostu szybciej wykipi lub wyparuje, a kuchenka zmarnuje energię). Aby utrzymać wrzenie i ugotować ziemniaki równie szybko, wystarczy mały płomień i przykrycie garnka pokrywką.'
```

```reveal
title: Zadanie 2 – dwie zagadki z zimowego poranka
prompt: 'W mroźny poranek Ola zobaczyła na szybie okna delikatne, lodowe kwiaty szronu. Po chwili otworzyła łazienkę po ciepłym prysznicu i zauważyła kropelki wody spływające po zimnym lustrze. Nazwij obie przemiany, podaj ich kierunki (między jakimi stanami skupienia zachodzą) oraz wskaż, czy w tych procesach ciepło jest pobierane, czy oddawane.'
hint: 'Zwróć uwagę, czy na zimnej powierzchni powstała ciekła woda, czy od razu stałe kryształki lodu.'
answer: '1. **Szron na mroźnej szybie** to **resublimacja** – bezpośrednie przejście pary wodnej ze stanu **gazowego w stały** (z pominięciem cieczy). Podczas resublimacji woda **oddaje ciepło** otoczeniu. 2. **Kropelki wody na chłodnym lustrze** to **skraplanie** – przejście pary wodnej ze stanu **gazowego w ciekły**. Podczas skraplania woda również **oddaje ciepło** otoczeniu (i lekko ogrzewa lustro).'
```

## Sprawdź się

```quiz
title: Parowanie, wrzenie, skraplanie, sublimacja i resublimacja
questions:
  - question: 'Dlaczego parujący ze skóry pot skutecznie chłodzi ciało?'
    options:
      - text: 'bo cząsteczki potu są zawsze zimniejsze niż $0\ ^\circ\text{C}$'
        feedback: 'Pot na skórze ma na początku temperaturę zbliżoną do temperatury ciała – ochładza się dopiero w trakcie parowania.'
      - text: 'bo podczas parowania z cieczy uciekają najwolniejsze cząsteczki, a zostają najszybsze'
        feedback: 'Gdyby zostawały najszybsze, ciecz robiłaby się coraz gorętsza! Uciekają właśnie cząsteczki najszybsze.'
      - text: 'bo pot zatyka pory skóry i blokuje dopływ ciepła ze Słońca'
        feedback: 'Pot chłodzi ciało także w cieniu albo na sali gimnastycznej – kluczem jest odbieranie ciepła podczas parowania.'
      - text: 'bo z powierzchni potu uciekają cząsteczki o największej energii kinetycznej, więc średnia energia i temperatura pozostałej cieczy spadają'
        correct: true
    explanation: 'Ucieczka najszybszych cząsteczek obniża średnią energię kinetyczną pozostałych w cieczy, więc pot ochładza się i pobiera ciepło ze skóry.'
  - question: 'Czym różni się wrzenie od zwykłego parowania?'
    options:
      - text: 'parowanie pobiera ciepło, a wrzenie oddaje ciepło'
        feedback: 'Obie przemiany prowadzą z cieczy do gazu i obie wymagają pobierania ciepła.'
      - text: 'parowanie zachodzi wyłącznie na powierzchni cieczy w każdej temperaturze, a wrzenie – w całej objętości cieczy w stałej temperaturze wrzenia'
        correct: true
      - text: 'parowanie zachodzi tylko w $100\ ^\circ\text{C}$, a wrzenie w dowolnej temperaturze'
        feedback: 'Jest dokładnie na odwrót! Kałuża paruje nawet w $10\ ^\circ\text{C}$, a woda pod normalnym ciśnieniem wrze w $100\ ^\circ\text{C}$.'
      - text: 'podczas wrzenia temperatura wody szybko rośnie powyżej $100\ ^\circ\text{C}$, a podczas parowania stoi w miejscu'
        feedback: 'Podczas wrzenia pod stałym ciśnieniem temperatura cieczy **nie rośnie** – cały dopływ ciepła idzie na zmianę cieczy w parę.'
    explanation: 'Parowanie to spokojna ucieczka cząsteczek wyłącznie z powierzchni w każdej temperaturze. Wrzenie odbywa się w całej objętości cieczy (pęcherzyki pary powstają w środku) w stałej temperaturze wrzenia.'
  - question: 'Wyprawa himalaistów gotuje wodę na herbatę w otwartym garnku na wysokości $5000\ \text{m}$ n.p.m., gdzie ciśnienie atmosferyczne jest znacznie niższe niż nad morzem. Co wskaże termometr w chwili wrzenia wody?'
    options:
      - text: 'temperaturę niższą niż $100\ ^\circ\text{C}$'
        correct: true
      - text: 'dokładnie $100\ ^\circ\text{C}$, bo temperatura wrzenia wody nigdy nie zależy od ciśnienia'
        feedback: 'Wartość $100\ ^\circ\text{C}$ obowiązuje tylko pod normalnym ciśnieniem atmosferycznym. Przy niższym ciśnieniu pęcherzyki pary powstają łatwiej.'
      - text: 'temperaturę wyższą niż $100\ ^\circ\text{C}$'
        feedback: 'Wyższa temperatura wrzenia występuje przy wyższym ciśnieniu (np. w zamkniętym szybkowarze), nie wysoko w górach.'
      - text: 'woda w ogóle nie będzie mogła zawrzeć przy niższym ciśnieniu'
        feedback: 'Przeciwnie – obniżenie ciśnienia ułatwia powstawanie pęcherzyków pary i obniża temperaturę wrzenia.'
    explanation: 'Wysoko w górach słabszy nacisk powietrza ułatwia powstawanie pęcherzyków pary w głębi wody, dlatego woda wrze w temperaturze wyraźnie niższej niż $100\ ^\circ\text{C}$ (na $5000\ \text{m}$ n.p.m. już około $83\ ^\circ\text{C}$).'
  - question: 'Który przykład opisuje zjawisko sublimacji?'
    options:
      - text: 'powstawanie porannej rosy na chłodnej trawie'
        feedback: 'Rosa to przejście pary wodnej w kropelki ciekłej wody, czyli skraplanie.'
      - text: 'osadzanie się białego szronu na gałęziach podczas mrozu'
        feedback: 'Szron powstaje z pary wodnej (gaz → ciało stałe) – to resublimacja, przemiana odwrotna do sublimacji.'
      - text: 'znikanie kostek suchego lodu ($\text{CO}_2$) bez pozostawiania kałuży oraz schnięcie prania na mrozie'
        correct: true
      - text: 'powstawanie białej mgiełki nad dzióbkiem czajnika z wrzącą wodą'
        feedback: 'Biała mgiełka nad czajnikiem to skroplone kropelki wody (skraplanie), nie sublimacja.'
    explanation: 'Sublimacja to bezpośrednie przejście ciała stałego w gaz z pominięciem cieczy – widać ją przy suchym lodzie oraz przy wysychaniu zamarzniętego prania na mrozie.'
  - question: 'Która trójka przemian stanów skupienia ZAWSZE wiąże się z oddawaniem ciepła otoczeniu?'
    options:
      - text: 'topnienie, parowanie, sublimacja'
        feedback: 'To dokładnie odwrotna trójka – te trzy przemiany rozrywają wiązania i zawsze **pobierają** ciepło.'
      - text: 'krzepnięcie, skraplanie, resublimacja'
        correct: true
      - text: 'wrzenie, skraplanie, krzepnięcie'
        feedback: 'Skraplanie i krzepnięcie oddają ciepło, ale wrzenie pobiera bardzo dużo ciepła.'
      - text: 'topnienie, resublimacja, parowanie'
        feedback: 'Tylko resublimacja z tej listy oddaje ciepło; topnienie i parowanie pobierają ciepło.'
    explanation: 'Krzepnięcie (ciecz → ciało stałe), skraplanie (gaz → ciecz) i resublimacja (gaz → ciało stałe) prowadzą do większego uporządkowania cząsteczek i tworzenia wiązań, więc zawsze oddają ciepło otoczeniu.'
```

## Podsumowanie

- **Parowanie** zachodzi na powierzchni cieczy w każdej temperaturze i zawsze **pobiera ciepło** (ochładza ciecz), bo z powierzchni uciekają cząsteczki o największej energii kinetycznej. Przyspieszają je: wyższa temperatura, większe pole powierzchni, wiatr i słabsze siły międzycząsteczkowe cieczy.
- **Wrzenie** zachodzi w całej objętości cieczy w stałej **temperaturze wrzenia** (dla wody $100\ ^\circ\text{C}$ pod normalnym ciśnieniem, niżej w wysokich górach). Podczas wrzenia temperatura nie rośnie, bo dostarczane ciepło zużywa się na całkowite oderwanie cząsteczek od siebie.
- **Skraplanie** (gaz → ciecz) jest procesem odwrotnym i **oddaje ciepło** otoczeniu (rosa, mgła, chmury, zaparowane okulary, krople na zimnej płytce nad wrzącą wodą).
- **Sublimacja** (ciało stałe → gaz, pobiera ciepło: pranie na mrozie, suchy lód $\text{CO}_2$, jod) i **resublimacja** (gaz → ciało stałe, oddaje ciepło: szron, szadź krystaliczna) omijają stan ciekły.
- Wszystkie **sześć przemian stanów skupienia** dzieli się prosto na pobierające ciepło (topnienie, parowanie/wrzenie, sublimacja) oraz oddające ciepło (krzepnięcie, skraplanie, resublimacja).
