---
title: Metale i półprzewodniki. Jak opór zależy od temperatury?
requirements: ["VII.2"]
minutes: 45
status: szkic
goals:
  - rozróżnisz metale i półprzewodniki po tym, ile mają swobodnych nośników ładunku,
  - wyjaśnisz, dlaczego opór metalu ze wzrostem temperatury rośnie, a opór półprzewodnika maleje,
  - odczytasz zależność oporu od temperatury z wykresu i obliczysz opór drutu miedzianego w innej temperaturze,
  - podasz przykłady wykorzystania tej zależności w termometrach i czujnikach.
keywords: [metal, półprzewodnik, krzem, elektrony swobodne, dziura, para elektron–dziura, opór elektryczny, temperatura, termistor, termometr oporowy]
---

```callout
kind: uwaga
title: Wymaganie fakultatywne
text: 'Ta lekcja realizuje wymaganie, o którego omówieniu i zakresie decyduje nauczyciel – zależnie od czasu i zainteresowań klasy.'
```

## Żarówka, która przepala się przy włączaniu

Tradycyjne żarówki z żarnikiem najczęściej przepalają się w chwili włączenia, a nie w trakcie świecenia. Zimny żarnik ma kilkanaście razy mniejszy opór niż rozżarzony. Przez ułamek sekundy po włączeniu płynie więc przez niego dużo większy prąd niż później.

Z kolei w telefonie, w ładowarce i w elektronicznym termometrze pracują elementy, których opór zachowuje się odwrotnie: w cieple **maleje**. Żeby zrozumieć tę różnicę, trzeba zajrzeć do wnętrza metalu i półprzewodnika.

## Metal od środka

Metal to uporządkowana sieć jonów, między którymi poruszają się **elektrony swobodne**. W miedzi na każdy atom przypada mniej więcej jeden taki elektron – to ogromna liczba nośników ładunku. Gdy do drutu przyłożymy napięcie, elektrony zaczynają powoli dryfować w jedną stronę: płynie prąd.

```scene
model: fizyka/opor-a-temperatura
title: Drut miedziany w kąpieli
caption: 'Zwojnica z cienkiego drutu miedzianego w kąpieli olejowej, omomierz i okienko „od środka”. Powiększenie i tempo ruchu w okienku są umowne.'
height: 480
params: { material: metal }
controls:
  - { id: temperatura, label: Temperatura kąpieli, type: slider, min: -20, max: 120, step: 10, value: 20, unit: "°C" }
steps:
  - title: Miedź w temperaturze pokojowej
    text: 'Zwojnica ma w $20\ ^\circ\text{C}$ opór $5{,}00\ \Omega$. W okienku różowe jony drgają wokół swoich miejsc, a niebieskie elektrony swobodne dryfują między nimi i co chwilę się z nimi zderzają.'
    focus: elektrony
    state: { material: metal, temperatura: 20 }
  - title: Ogrzewamy
    text: 'W $120\ ^\circ\text{C}$ omomierz pokazuje $6{,}95\ \Omega$. Jony drgają mocniej i częściej zagradzają drogę elektronom. Elektron rzadziej leci daleko bez zderzenia, więc dryf słabnie, a opór rośnie.'
    focus: jony
    state: { material: metal, temperatura: 120 }
  - title: Tyle samo elektronów
    text: 'Policz elektrony w okienku – jest ich tyle samo co w $20\ ^\circ\text{C}$. W metalu ogrzewanie nie zmienia liczby nośników ładunku, zmienia tylko to, jak często się zderzają.'
    focus: elektrony
    state: { material: metal, temperatura: 120 }
  - title: Wykres prawie prosty
    text: 'Chłodzimy do $-20\ ^\circ\text{C}$: opór spada do $4{,}22\ \Omega$. Wykres oporu od temperatury jest prawie prostą: opór miedzi rośnie o około $0{,}4\%$ na każdy stopień.'
    focus: wykres
    state: { material: metal, temperatura: -20 }
parts:
  - id: probka
    name: Zwojnica z drutu miedzianego
    text: 'Cienki i długi drut – dlatego ma opór kilku omów. Ma tę samą temperaturę co kąpiel.'
  - id: termometr
    name: Termometr
    text: Pokazuje temperaturę kąpieli, a więc i próbki.
  - id: omomierz
    name: Omomierz
    text: 'Przykłada do próbki małe napięcie, mierzy prąd i wyświetla opór $R = \frac{U}{I}$.'
  - id: jony
    name: Jony metalu
    text: 'Dodatnie jony w węzłach sieci. Drgają tym mocniej, im wyższa temperatura.'
  - id: elektrony
    name: Elektrony swobodne
    text: 'Nośniki prądu w metalu. Jest ich bardzo dużo i ich liczba nie zależy od temperatury.'
  - id: wykres
    name: Wykres R(t)
    text: 'Opór zwojnicy w zakresie od $-20\ ^\circ\text{C}$ do $120\ ^\circ\text{C}$. Punkt pokazuje bieżący pomiar.'
```

Ten sam mechanizm widać w żarówce. Jej żarnik jest z wolframu, czyli z metalu. Im większe napięcie, tym większy prąd, a żarnik nagrzewa się coraz mocniej – i jego opór rośnie.

```scene
model: fizyka/charakterystyki-iu
title: Żarówka – opór rośnie razem z temperaturą żarnika
caption: 'Przesuwaj suwak napięcia zasilacza: punkt na wykresie I(U) przesuwa się za nim i zostawia ślad. Fioletowa linia to opornik o stałym oporze 20 Ω.'
height: 440
params: { element: zarowka }
controls:
  - { id: napiecie, label: Napięcie zasilacza, type: slider, min: 0, max: 6, step: 0.1, value: 0, unit: V }
steps:
  - title: Chłodny żarnik
    text: 'Przy $1\ \text{V}$ żarnik ledwo się żarzy. Płynie $0{,}12\ \text{A}$, więc jego opór to około $8{,}3\ \Omega$.'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 1, porownaj: opornik }
  - title: Gorący żarnik
    text: 'Przy $6\ \text{V}$ płynie $0{,}32\ \text{A}$. Napięcie wzrosło sześć razy, a prąd niecałe trzy razy. Opór rozgrzanego żarnika wynosi około $18{,}8\ \Omega$ – ponad dwa razy więcej niż przy $1\ \text{V}$.'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 6, porownaj: opornik }
  - title: Wykres się wygina
    text: 'Dla opornika o stałej temperaturze wykres $I(U)$ jest prostą. Wykres żarówki wygina się w stronę osi napięcia, bo z każdym woltem żarnik jest gorętszy i ma większy opór.'
    focus: wykres
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 6, porownaj: opornik, slad: 6 }
```

```derivation
title: Przykład – opór drutu miedzianego w gorącej wodzie
task: 'R_{20} = 5{,}00\ \Omega, \quad t = 80\ ^\circ\text{C}, \quad R = \ ?'
idea: 'Opór miedzi rośnie o $0{,}39\%$, czyli o $0{,}0039$ swojej wartości z $20\ ^\circ\text{C}$, na każdy kelwin przyrostu temperatury: $R = R_{20} \cdot (1 + 0{,}0039\ \frac{1}{\text{K}} \cdot \Delta T)$.'
steps:
  - eq: '\Delta T = 80\ ^\circ\text{C} - 20\ ^\circ\text{C} = 60\ \text{K}'
    op: 'Liczymy względny przyrost oporu'
  - eq: '0{,}0039\ \tfrac{1}{\text{K}} \cdot 60\ \text{K} = 0{,}234'
    op: 'Opór rośnie o 23,4%'
    why: 'Liczba $0{,}234$ to część oporu początkowego, o którą opór wzrasta. Mnożymy więc $R_{20}$ przez $1 + 0{,}234$.'
  - eq: 'R = 5{,}00\ \Omega \cdot 1{,}234'
final: 'R \approx 6{,}17\ \Omega'
result: 'W $80\ ^\circ\text{C}$ zwojnica ma opór około $6{,}17\ \Omega$ – o niecałą jedną czwartą większy niż w $20\ ^\circ\text{C}$.'
```

## Półprzewodnik od środka

Najważniejszy półprzewodnik to **krzem**. W krysztale krzemu każdy atom jest połączony z czterema sąsiadami wiązaniami, a w każdym wiązaniu są dwa elektrony. Prawie wszystkie elektrony są w nich „zajęte” – swobodnych nośników jest bardzo mało. Dlatego czysty krzem w temperaturze pokojowej przewodzi prąd około stu miliardów razy gorzej niż miedź.

```scene
model: fizyka/opor-a-temperatura
title: Termistor – półprzewodnik w kąpieli
caption: 'Termistor to element z materiału półprzewodnikowego. W okienku kratka atomów krzemu i wiązania między nimi. Liczba kropek jest umowna – w prawdziwym półprzewodniku nośników przybywa znacznie szybciej.'
height: 480
params: { material: polprzewodnik }
controls:
  - { id: temperatura, label: Temperatura kąpieli, type: slider, min: -20, max: 120, step: 10, value: 20, unit: "°C" }
steps:
  - title: Prawie wszystkie elektrony zajęte
    text: 'W $20\ ^\circ\text{C}$ termistor ma opór $12{,}5\ \text{k}\Omega$. Atomy krzemu trzymają elektrony w wiązaniach. Swobodnych nośników jest niewiele.'
    focus: wiazania
    state: { material: polprzewodnik, temperatura: 20 }
  - title: Wiązania pękają
    text: 'Ogrzewamy do $80\ ^\circ\text{C}$. Drgania sieci przekazują elektronom energię i niektóre wiązania się zrywają. Uwolniony elektron może się swobodnie poruszać. Opór spadł do $1{,}27\ \text{k}\Omega$ – prawie dziesięć razy.'
    focus: elektrony
    state: { material: polprzewodnik, temperatura: 80 }
  - title: Dziura
    text: 'W miejscu uwolnionego elektronu zostaje puste miejsce – **dziura**. Elektron z sąsiedniego wiązania może do niej przeskoczyć i zostawić dziurę w swoim wiązaniu. Dziura wędruje więc po krysztale jak ładunek dodatni i też niesie prąd.'
    focus: dziury
    state: { material: polprzewodnik, temperatura: 80 }
  - title: Mróz
    text: 'W $-20\ ^\circ\text{C}$ swobodnych elektronów i dziur prawie nie ma, a opór termistora wzrasta do około $105\ \text{k}\Omega$.'
    focus: omomierz
    state: { material: polprzewodnik, temperatura: -20 }
  - title: Wykres stromo w dół
    text: 'Opór półprzewodnika **maleje** ze wzrostem temperatury, i to bardzo szybko. Odwrotnie niż w metalu – i wielokrotnie silniej.'
    focus: wykres
    state: { material: polprzewodnik, temperatura: 120 }
parts:
  - id: probka
    name: Termistor
    text: 'Mały element z materiału półprzewodnikowego. Jego opór silnie zależy od temperatury.'
  - id: termometr
    name: Termometr
    text: Pokazuje temperaturę kąpieli, a więc i termistora.
  - id: omomierz
    name: Omomierz
    text: 'Opór termistora zmienia się od ok. $105\ \text{k}\Omega$ w mrozie do kilkuset omów w $120\ ^\circ\text{C}$.'
  - id: wiazania
    name: Wiązania
    text: 'Każdy atom krzemu dzieli elektrony z czterema sąsiadami. Elektron w wiązaniu nie może swobodnie płynąć.'
  - id: elektrony
    name: Elektrony swobodne
    text: 'Elektrony uwolnione z wiązań. Jest ich mało, ale z temperaturą szybko przybywa.'
  - id: dziury
    name: Dziury
    text: 'Puste miejsca po elektronach w wiązaniach. Przesuwają się jak ładunki dodatnie.'
  - id: wykres
    name: Wykres R(t)
    text: 'Opór termistora maleje ze wzrostem temperatury – bardzo szybko przy niskich temperaturach, wolniej przy wyższych.'
```

```callout
kind: definicja
title: Półprzewodnik, elektron swobodny i dziura
text: |
  **Półprzewodnik** to substancja, która w niskiej temperaturze prawie nie przewodzi prądu, a po ogrzaniu (albo oświetleniu) przewodzi coraz lepiej. Przykłady: krzem, german.

  Energia drgań sieci może zerwać wiązanie i uwolnić elektron. Powstaje wtedy **para elektron–dziura**: swobodny elektron (ładunek ujemny) i **dziura** – brak elektronu w wiązaniu, który zachowuje się jak ładunek dodatni. Prąd w półprzewodniku niosą jedne i drugie.
```

Porównaj oba materiały:

| | metal (np. miedź) | półprzewodnik (np. krzem) |
| --- | --- | --- |
| nośniki prądu | elektrony swobodne | elektrony swobodne i dziury |
| liczba nośników | ogromna, ok. jeden na atom | mała |
| co robi ogrzanie z liczbą nośników | nic się nie zmienia | szybko jej przybywa |
| co robi ogrzanie ze zderzeniami | częstsze zderzenia z jonami | też częstsze, ale to mniej ważne |
| opór po ogrzaniu | **rośnie** (powoli) | **maleje** (szybko) |

Także w półprzewodniku ogrzanie zwiększa liczbę zderzeń. Przybywa jednak tak wiele nowych nośników, że ten efekt wygrywa – opór spada.

```callout
kind: ciekawostka
title: Półprzewodniki w elektronice
text: 'Czysty krzem przewodzi słabo. Wystarczy jednak dodać do niego śladowe ilości innych pierwiastków (domieszki), żeby zwiększyć liczbę nośników nawet miliony razy. Krzem z domieszkami to materiał diod, tranzystorów i procesorów. Jak działa dioda, zobaczysz w lekcji [Dioda półprzewodnikowa](/lekcja/pp2026-lo-1-fizyka-podstawowy/dioda-polprzewodnikowa).'
```

## Do czego to się przydaje?

```steps
title: Opór i temperatura w technice
steps:
  - icon: 🌡️
    title: Termometr oporowy
    text: 'Opór platyny rośnie z temperaturą bardzo przewidywalnie. Czujnik Pt100 ma $100\ \Omega$ w $0\ ^\circ\text{C}$ i około $138{,}5\ \Omega$ w $100\ ^\circ\text{C}$. Takie termometry mierzą temperaturę w fabrykach i laboratoriach.'
  - icon: 🔋
    title: Termistor w telefonie
    text: 'Przy akumulatorze telefonu jest termistor. Gdy akumulator za bardzo się nagrzewa, opór termistora spada, a układ ładowania to wykrywa i zwalnia albo przerywa ładowanie.'
  - icon: 🤒
    title: Termometr elektroniczny
    text: 'W elektronicznym termometrze lekarskim też pracuje termistor. Duża zmiana oporu przy małej zmianie temperatury pozwala mierzyć z dokładnością do $0{,}1\ ^\circ\text{C}$.'
  - icon: 💡
    title: Żarówka
    text: 'Zimny żarnik ma mały opór, więc w chwili włączenia płynie przez niego duży prąd. Dlatego żarówki najczęściej przepalają się przy włączaniu.'
done: Rozumiem
```

```callout
kind: ciekawostka
title: Opór równy zeru
text: 'W 1911 roku Heike Kamerlingh Onnes schłodził rtęć ciekłym helem. Poniżej około $4{,}2\ \text{K}$ (czyli $-269\ ^\circ\text{C}$) jej opór spadł do zera. To **nadprzewodnictwo**. Dziś nadprzewodzące zwojnice chłodzone ciekłym helem wytwarzają silne pole magnetyczne w tomografach rezonansu magnetycznego.'
```

## Pomiar w domu albo w pracowni

Zależność oporu od temperatury łatwo zbadać w domu albo w pracowni. Potrzebujesz miernika uniwersalnego (zakres $\Omega$), termistora NTC (tani element elektroniczny, np. $10\ \text{k}\Omega$), termometru i dwóch kubków – z zimną i z ciepłą wodą.

Nóżki termistora z przylutowanymi przewodami zabezpiecz cienkim woreczkiem foliowym albo koszulką termokurczliwą. Zanurz termistor w zimnej wodzie, odczekaj chwilę i zapisz temperaturę i opór. Powtórz w ciepłej wodzie. Pracuj tylko z miernikiem na baterię – nigdy nie podłączaj obwodu z wodą do gniazdka.

Przykładowy wynik: w $25\ ^\circ\text{C}$ termistor ma $10{,}0\ \text{k}\Omega$, a w $50\ ^\circ\text{C}$ – około $3{,}6\ \text{k}\Omega$. Gdy zamiast termistora zmierzysz zwój cienkiego drutu miedzianego, zmiana będzie dużo mniejsza: kilka procent na kilkanaście stopni. Żeby ją zauważyć, potrzebny jest miernik o dokładności $0{,}01\ \Omega$.

## Zadanie z rozwiązaniem

```reveal
title: 'Zadanie: prąd w chwili włączenia żarówki'
prompt: 'Żarnik żarówki zasilanej napięciem $230\ \text{V}$ ma po rozgrzaniu opór około $880\ \Omega$, a na zimno – około $70\ \Omega$. a) Jaki prąd płynie przez rozgrzaną żarówkę? b) Jaki prąd płynie w pierwszej chwili po włączeniu? c) Ile razy większy jest ten prąd?'
hint: 'Skorzystaj z prawa Ohma $I = \frac{U}{R}$ – raz dla gorącego, raz dla zimnego żarnika.'
parts:
  - label: 'a) żarnik rozgrzany'
    task: 'I = \frac{230\ \text{V}}{880\ \Omega}'
    steps:
      - eq: 'I \approx 0{,}26\ \text{A}'
    final: 'I_{gor} \approx 0{,}26\ \text{A}'
  - label: 'b) żarnik zimny'
    task: 'I = \frac{230\ \text{V}}{70\ \Omega}'
    steps:
      - eq: 'I \approx 3{,}3\ \text{A}'
    final: 'I_{zim} \approx 3{,}3\ \text{A}'
  - label: 'c) porównanie'
    task: '\frac{I_{zim}}{I_{gor}} = \frac{880\ \Omega}{70\ \Omega}'
    idea: 'Napięcie jest takie samo, więc prądy są w odwrotnym stosunku do oporów.'
    steps:
      - eq: '\frac{880}{70} \approx 12{,}6'
    final: '\frac{I_{zim}}{I_{gor}} \approx 13'
result: 'W chwili włączenia przez zimny żarnik płynie prąd około 13 razy większy niż podczas świecenia. Po ułamku sekundy żarnik się rozgrzewa, jego opór rośnie, a prąd spada do około $0{,}26\ \text{A}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co dzieje się z oporem drutu miedzianego, gdy go ogrzewamy?'
    options:
      - text: 'rośnie, bo jony drgają mocniej i elektrony częściej się z nimi zderzają'
        correct: true
        feedback: 'Tak. Liczba elektronów swobodnych się nie zmienia, ale ich ruch jest bardziej utrudniony.'
      - text: 'maleje, bo przybywa elektronów swobodnych'
        feedback: 'Tak zachowuje się półprzewodnik. W metalu liczba elektronów swobodnych nie zależy od temperatury.'
      - text: 'nie zmienia się'
        feedback: 'Zmienia się – o około $0{,}4\%$ na każdy stopień. Dla żarnika żarówki to wzrost kilkunastokrotny.'
  - question: 'Dlaczego opór półprzewodnika maleje po ogrzaniu?'
    options:
      - text: 'zrywa się więcej wiązań i przybywa par elektron–dziura, które niosą prąd'
        correct: true
        feedback: 'Tak. Ten efekt jest dużo silniejszy niż wzrost liczby zderzeń.'
      - text: 'jony przestają drgać'
        feedback: 'Po ogrzaniu drgania sieci są silniejsze, nie słabsze.'
      - text: 'półprzewodnik topi się i staje się metalem'
        feedback: 'Krzem topi się dopiero w ok. $1400\ ^\circ\text{C}$. Opór termistora spada już przy kilkudziesięciu stopniach.'
  - question: 'Czym jest dziura w półprzewodniku?'
    options:
      - text: 'brakiem elektronu w wiązaniu, który przesuwa się jak ładunek dodatni'
        correct: true
        feedback: 'Tak. Gdy elektron z sąsiedniego wiązania przeskakuje do dziury, dziura przenosi się w jego dawne miejsce.'
      - text: 'pustym miejscem po atomie usuniętym z kryształu'
        feedback: 'Atomy zostają na swoich miejscach. Brakuje tylko jednego elektronu w wiązaniu.'
      - text: 'dodatnim jonem, który wypadł z sieci'
        feedback: 'Jony nie wędrują przez kryształ. Przemieszcza się puste miejsce w wiązaniach.'
  - question: 'Na wykresie oporu od temperatury jedna linia stromo opada, a druga łagodnie rośnie. Która linia opisuje metal?'
    options:
      - text: 'łagodnie rosnąca'
        correct: true
        feedback: 'Tak. Opór metalu rośnie powoli, prawie liniowo.'
      - text: 'stromo opadająca'
        feedback: 'Stromo opada opór półprzewodnika – przybywa w nim nośników.'
  - question: 'Termistor NTC wsunięto do lodówki. Jak zmieni się jego opór?'
    options:
      - text: 'wzrośnie'
        correct: true
        feedback: 'Tak. W niższej temperaturze jest mniej par elektron–dziura, więc opór półprzewodnika rośnie.'
      - text: 'zmaleje'
        feedback: 'Tak zachowałby się drut metalowy. Opór półprzewodnika w zimnie rośnie.'
      - text: 'nie zmieni się'
        feedback: 'Opór termistora silnie zależy od temperatury – właśnie dlatego używa się go jako czujnika.'
```

## Podsumowanie

- W **metalu** jest bardzo dużo elektronów swobodnych i ich liczba nie zależy od temperatury. Po ogrzaniu jony drgają mocniej, elektrony częściej się z nimi zderzają i **opór rośnie** – w miedzi o około $0{,}4\%$ na kelwin.
- W **półprzewodniku** (krzem, german) prawie wszystkie elektrony tkwią w wiązaniach. Po ogrzaniu wiązania pękają, przybywa par **elektron–dziura** i **opór szybko maleje**.
- Dziura to brak elektronu w wiązaniu; porusza się w krysztale jak ładunek dodatni.
- Zależność oporu od temperatury wykorzystują termometry oporowe (platyna) i termistory (czujniki w telefonach, termometrach, samochodach).
