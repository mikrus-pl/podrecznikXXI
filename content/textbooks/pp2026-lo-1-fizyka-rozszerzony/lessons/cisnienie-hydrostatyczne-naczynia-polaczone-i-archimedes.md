---
title: 'Ciśnienie hydrostatyczne, naczynia połączone, prawo Archimedesa i warunki pływania'
requirements: ["II.24", "II.25"]
minutes: 50
status: recenzja
goals:
  - wyprowadzisz wzór na ciśnienie hydrostatyczne i odróżnisz je od ciśnienia całkowitego, a także wyjaśnisz paradoks hydrostatyczny,
  - ułożysz równanie równowagi w naczyniach połączonych i U-rurce z dwiema niemieszającymi się cieczami oraz zastosujesz prawo Pascala w prasie hydraulicznej,
  - wyprowadzisz siłę wyporu z różnicy ciśnień hydrostatycznych i wyznaczysz warunki pływania ciał jednorodnych oraz niejednorodnych,
  - rozwiążesz zadania maturalne o U-rurce, pływającej krze z obciążeniem oraz wyznaczaniu gęstości ciała za pomocą siłomierza.
keywords:
  - ciśnienie hydrostatyczne
  - ciśnienie całkowite
  - paradoks hydrostatyczny
  - naczynia połączone
  - U-rurka
  - prawo Pascala
  - prasa hydrauliczna
  - prawo Archimedesa
  - siła wyporu
  - warunki pływania
---

## Dlaczego cienka rurka z wodą rozsadziła dębową beczkę Pascala?

W 1646 roku francuski fizyk i matematyk Blaise Pascal wykonał słynny, z pozoru absurdalny eksperyment. W szczelną, mocną dębową beczkę wypełnioną po brzegi wodą wbił pionowo długą, bardzo wąską rurkę o wysokości ponad $10\ \text{m}$. Następnie wlał do rurki zaledwie kilka szklanek wody – niecałe dwa litry! Chwilę później woda zaczęła tryskać ze szczelin między klepkami, a wzmocniona obręczami beczka pękła.

Jak zaledwie dwa kilogramy wody mogły wytworzyć siłę parcia rozrywającą solidne deski? Odpowiedź leży w samej naturze ciśnienia w cieczy: o nacisku na dno i ścianki decyduje **wysokość słupa cieczy**, a nie jej całkowita objętość ani masa. W tej lekcji wyprowadzimy ilościowe prawa hydrostatyki, pokażemy, jak równoważą się dwie różne ciecze w U-rurce, a następnie wyprowadzimy prawo Archimedesa wprost z różnicy ciśnień hydrostatycznych.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy ciśnienia i wyporu
prompt: Jeśli potrzebujesz odświeżyć definicję ciśnienia, ciśnienie atmosferyczne albo intuicję prawa Archimedesa ze szkoły podstawowej, rozwiń właściwą kartę.
tabs:
  - label: Ciśnienie i jego jednostka
    text: 'Ciśnienie $p$ definiujemy jako iloraz wartości siły nacisku $F_{\perp}$ działającej prostopadle na powierzchnię i pola tej powierzchni $S$: $p = \frac{F_{\perp}}{S}$. Jednostką ciśnienia w układzie SI jest paskal: $1\ \text{Pa} = 1\ \frac{\text{N}}{\text{m}^2}$. Często stosujemy też hektopaskale ($1\ \text{hPa} = 100\ \text{Pa}$) oraz kilopaskale ($1\ \text{kPa} = 1\,000\ \text{Pa}$).'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-3
    linkLabel: Otwórz lekcję o ciśnieniu
  - label: Ciśnienie w przyrodzie i technice
    text: 'Ta sama siła nacisku wywołuje małe ciśnienie na dużej powierzchni (narty, gąsienice koparki) i ogromne ciśnienie na małej powierzchni (ostrze noża, igła). W cieczach i gazach nacisk rozchodzi się we wszystkich kierunkach.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-4
    linkLabel: Otwórz lekcję o ciśnieniu w technice
  - label: Ciśnienie atmosferyczne
    text: 'Powietrze nad powierzchnią Ziemi ma masę i wywiera na wszystko ciśnienie atmosferyczne. Normalne ciśnienie atmosferyczne na poziomie morza wynosi $p_0 \approx 1\,013\ \text{hPa} = 101\,300\ \text{Pa} \approx 1{,}013 \cdot 10^5\ \text{Pa}$.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-5
    linkLabel: Otwórz lekcję o ciśnieniu atmosferycznym
  - label: Prawo Archimedesa – intuicja
    text: 'Na każde ciało zanurzone w cieczy lub gazie działa skierowana pionowo w górę siła wyporu $\vec{F}_w$, której wartość jest równa ciężarowi cieczy lub gazu wypartego przez to ciało.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-1
    linkLabel: Otwórz lekcję o prawie Archimedesa
```

## Ciśnienie hydrostatyczne, ciśnienie całkowite i paradoks hydrostatyczny

Przyjmijmy standardowy model hydrostatyki: rozważamy **ciecz nieściśliwą** (jej gęstość $\rho = \text{const}$ nie zmienia się z głębokością) znajdującą się w **spoczynku** w jednorodnym polu grawitacyjnym o przyspieszeniu $g$.

Zbadajmy nacisk wywierany przez samą ciecz na płaskie, poziome dno prostopadłościennego naczynia o polu powierzchni $S$, napełnionego cieczą o gęstości $\rho$ do wysokości $h$.

```derivation
title: Wyprowadzenie wzoru na ciśnienie hydrostatyczne
intro: 'Dane w modelu: nieściśliwa ciecz o stałej gęstości $\rho$ w spoczynku wypełnia prostopadłościenne lub walcowe naczynie o pionowych ściankach i polu dna $S$ do wysokości $h$ w polu grawitacyjnym o przyspieszeniu $g$.'
task: 'p_h = \rho g h'
idea: 'Wyrażamy siłę parcia cieczy na dno przez ciężar słupa cieczy $Q = mg$, a masę $m$ przez gęstość $\rho$ i objętość słupa $V = S \cdot h$; pole dna $S$ skróci się w ułamku.'
steps:
  - text: 'Wychodzimy z definicji ciśnienia jako stosunku wartości prostopadłej siły parcia $F_{\perp}$ do pola powierzchni dna $S$.'
    eq: 'p_h = \frac{F_{\perp}}{S}'
    op: 'W naczyniu o pionowych ściankach siła parcia samej cieczy na dno jest równa ciężarowi słupa cieczy $Q = mg$'
    why: 'Pionowe ścianki działają na ciecz wyłącznie siłami poziomymi, więc cały ciężar cieczy $mg$ musi równoważyć poziome dno (wartość parcia cieczy na dno równa jest reakcji dna na ciecz z III zasady Newtona).'
  - eq: 'p_h = \frac{m g}{S}'
    op: 'Wyrażamy masę cieczy przez jej gęstość i objętość: $m = \rho V$'
    why: 'Z definicji gęstości $\rho = \frac{m}{V}$ dla jednorodnej cieczy o stałej gęstości $\rho$.'
  - eq: 'p_h = \frac{\rho V g}{S}'
    op: 'Zastępujemy objętość prostopadłościennego słupa cieczy iloczynem pola podstawy i wysokości: $V = S \cdot h$'
    why: 'Objętość każdego graniastosłupa lub walca o polu podstawy $S$ i wysokości $h$ wynosi dokładnie $S \cdot h$.'
  - eq: 'p_h = \frac{\rho S h g}{S}'
    op: 'Skracamy dodatnie pole powierzchni dna $S$ w liczniku i mianowniku'
    why: 'Pole dna znika ze wzoru: ciśnienie na głębokości $h$ zależy wyłącznie od gęstości cieczy $\rho$, przyspieszenia $g$ i głębokości $h$.'
final: 'p_h = \rho g h'
result: 'Sprawdzenie jednostek: $[\rho g h] = \frac{\text{kg}}{\text{m}^3} \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2} \cdot \frac{1}{\text{m}^2} = \frac{\text{N}}{\text{m}^2} = \text{Pa}$.'
```

Jeżeli naczynie jest otwarte od góry, na powierzchnię cieczy naciska dodatkowo atmosfera o ciśnieniu $p_0 \approx 1\,013\ \text{hPa}$. Zgodnie z prawem Pascala ciśnienie zewnętrzne przenosi się przez całą ciecz bez strat, więc **ciśnienie całkowite (bezwzględne)** na głębokości $h$ jest sumą ciśnienia atmosferycznego i ciśnienia hydrostatycznego:

$$
p = p_0 + p_h = p_0 + \rho g h
$$

```callout
kind: uwaga
title: Nie myl ciśnienia hydrostatycznego z ciśnieniem całkowitym!
text: 'W zadaniach maturalnych uważnie czytaj polecenie. Jeśli zadanie pyta o **ciśnienie hydrostatyczne** (samo ciśnienie słupa wody), liczysz $p_h = \rho g h$. Jeśli zadanie pyta o **ciśnienie całkowite** (lub „jakie ciśnienie panuje na głębokości $h$” albo o zewnętrzną siłę parcia wody i atmosfery na szybę iluminatora), musisz uwzględnić ciśnienie atmosferyczne $p_0$ nad lustrem wody: $p = p_0 + \rho g h$!'
```

Wzór $p_h = \rho g h$ kryje w sobie zjawisko nazywane **paradoksem hydrostatycznym**. Wyobraź sobie trzy różne naczynia o tym samym polu dna $S$: jedno rozszerzające się ku górze (dużo wody), drugie proste, a trzecie zwężające się ku górze (bardzo mało wody – jak beczka Pascala z rurką!). Jeżeli w każdym z nich woda sięga na tę samą wysokość $h$, to:
- **ciśnienie hydrostatyczne na dnie** $p_h = \rho g h$ jest we wszystkich trzech naczyniach **identyczne**,
- **siła parcia wody na dno** $F_{\perp} = p_h \cdot S = \rho g h S$ jest we wszystkich trzech naczyniach **identyczna**, mimo że masa wody w tych naczyniach jest zupełnie różna!

Skąd bierze się ten pozorny paradoks? W naczyniu rozszerzającym się ku górze skośne ścianki podtrzymują część ciężaru wody (ich siła reakcji ma składową skierowaną w górę), więc na dno działa mniejsza siła parcia niż cały ciężar wody. Z kolei w naczyniu zwężającym się ku górze (jak beczka z rurką) skośne ścianki napierają na wodę dodatkowo **w dół**, dokładając brakującą siłę parcia na dno! Natomiast waga postawiona pod całym naczyniem wskaże rzeczywisty łączny ciężar naczynia i znajdującej się w nim wody.

Prześledź na interaktywnym modelu, jak ciśnienie hydrostatyczne rośnie liniowo z głębokością i dlaczego tama musi być najgrubsza przy podstawie.

```scene
model: fizyka/cisnienie
title: Im głębiej, tym większe ciśnienie
caption: 'Zbiornik przy tamie, czujnik zanurzamy do 10 m. Liczymy samo ciśnienie wody (bez powietrza nad nią): $p = \rho \cdot g \cdot h$, gęstość wody 1000 kg/m³, $g = 10\ \text{N/kg}$. Czujnik można przeciągać w górę i w dół.'
height: 460
params: { tryb: glebokosc }
controls:
  - { id: glebokosc, label: Głębokość czujnika, type: slider, min: 0, max: 10, step: 0.5, value: 3, unit: m }
steps:
  - title: Tuż pod powierzchnią
    text: 'Czujnik jest pół metra pod wodą. Nad nim leży cienka warstwa wody, więc ciśnienie jest małe: 5 kPa. Strzałki pokazują, że woda naciska na czujnik **ze wszystkich stron jednakowo**.'
    state: { glebokosc: 0.5 }
  - title: Na dnie głębokiego basenu
    text: 'Na głębokości 3 m nad czujnikiem stoi słup wody o wysokości 3 m (przerywany prostokąt). Jego ciężar daje ciśnienie 30 kPa – to ono wciska błony bębenkowe, gdy nurkujesz.'
    state: { glebokosc: 3 }
  - title: Każdy metr – 10 kPa
    text: 'Wykres po prawej to linia prosta: ciśnienie rośnie **proporcjonalnie do głębokości**, o 10 kPa na każdy metr. Na 6 m jest dwa razy większe niż na 3 m – 60 kPa.'
    state: { glebokosc: 6 }
  - title: 10 metrów wody
    text: 'Na głębokości 10 m woda wywiera ciśnienie 100 kPa – mniej więcej tyle, ile wynosi całe ciśnienie atmosferyczne.'
    state: { glebokosc: 10 }
  - title: Dlaczego tama jest gruba u dołu?
    text: 'Woda naciska też na ścianę tamy. Strzałki przy tamie są coraz dłuższe ku dołowi, bo ciśnienie rośnie z głębokością. Dlatego tama ma kształt trapezu – u podstawy jest najgrubsza.'
    state: { glebokosc: 10 }
    focus: tama
  - title: Twoja kolej
    text: 'Przeciągnij czujnik albo przesuń suwak. Odczytaj z wykresu, jakie ciśnienie panuje na głębokości 2,5 m, a potem sprawdź to wzorem.'
    state: { glebokosc: 3 }
parts:
  - id: woda
    name: Woda w zbiorniku
    text: 'Woda o gęstości 1000 kg/m³, głębokość 10 m. Podziałka z lewej co 1 m.'
  - id: czujnik
    name: Czujnik ciśnienia
    text: 'Mierzy ciśnienie wody w jednym punkcie. Strzałki z ośmiu kierunków mają tę samą długość: w danym punkcie cieczy ciśnienie działa jednakowo we wszystkich kierunkach.'
  - id: slup
    name: Słup wody nad czujnikiem
    text: 'Ciężar tej wody naciska na czujnik. Im głębiej, tym wyższy i cięższy słup – i tym większe ciśnienie.'
  - id: tama
    name: Tama
    text: 'Woda napiera na nią tym mocniej, im głębiej. Dlatego tamy buduje się grubsze u podstawy niż u góry.'
  - id: wykres
    name: Wykres ciśnienia
    text: 'Ciśnienie (poziomo, w kPa) w zależności od głębokości (pionowo, ta sama skala co zbiornik). Prosta linia oznacza proporcjonalność: 10 kPa na każdy metr.'
  - id: rachunek
    name: Rachunek
    text: 'Głębokość czujnika i ciśnienie hydrostatyczne $p = \rho \cdot g \cdot h$ w paskalach i kilopaskalach.'
```

## Naczynia połączone, U-rurka z dwiema cieczami i prawo Pascala

Gdy połączymy kilka otwartych naczyń o różnych kształtach rurką u dołu (na tyle szeroką, aby można było pominąć zjawiska kapilarne) i nalejemy do nich **jednej** jednorodnej cieczy, jej poziom w stanie równowagi ustali się we wszystkich ramionach na tej samej wysokości. Dlaczego? Gdyby w jednym ramieniu słup cieczy był wyższy, panowałoby pod nim większe ciśnienie i ciecz natychmiast przepłynęłaby do niższego ramienia, aż ciśnienia się wyrównają.

```callout
kind: zapamietaj
title: Złota zasada naczyń połączonych i U-rurki
text: |
  Na tym samym poziomie (na jednej poziomej linii) wewnątrz **jednej ciągłej, spoczywającej cieczy** ciśnienie jest zawsze jednakowe.

  Gdy w U-rurce znajdują się **dwie niemieszające się ciecze** (na przykład olej o mniejszej gęstości $\rho_1$ w lewym ramieniu i woda o większej gęstości $\rho_2 > \rho_1$ w dolnej części i prawym ramieniu):
  1. Wybierz poziomą linię odniesienia **dokładnie na granicy styku obu cieczy**. Poniżej tej linii w obu ramionach jest już wyłącznie jedna ciągła ciecz (woda), więc w obu punktach na tej linii panuje to samo ciśnienie!
  2. Porównaj ciśnienia na wybranym poziomie w lewym i prawym ramieniu (dla otwartej U-rurki nad oboma ramionami działa to samo ciśnienie atmosferyczne $p_0$):

  $$
  p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2 \quad \Longleftrightarrow \quad \rho_1 h_1 = \rho_2 h_2 \quad \Longleftrightarrow \quad \frac{h_1}{h_2} = \frac{\rho_2}{\rho_1}
  $$

  Ciecz o mniejszej gęstości $\rho_1$ musi utworzyć **wyższy słupek** ($h_1 > h_2$), aby zrównoważyć ciśnienie wywierane przez ciecz gęstszą. **Nigdy** nie przyrównuj ciśnień powyżej granicy styku – tam w lewym i prawym ramieniu znajdują się różne ciecze!
```

Pokrewnym zjawiskiem w zamkniętym układzie z nieściśliwą cieczą jest **prawo Pascala**: zewnętrzne ciśnienie $\Delta p$ wywarte na powierzchnię zamkniętej cieczy przenosi się jednakowo we wszystkich kierunkach w całej jej objętości. Działanie tego prawa wykorzystuje **prasa hydrauliczna** (oraz samochodowe hamulce hydrauliczne i podnośniki warsztatowe), złożona z dwóch połączonych cylindrów z tłokami o polach powierzchni $S_1$ i $S_2$ (w modelu idealnym pomijamy tarcie tłoków, ciężar samych tłoków oraz różnicę poziomów cieczy):

$$
\Delta p_1 = \Delta p_2 \quad \Longleftrightarrow \quad \frac{F_1}{S_1} = \frac{F_2}{S_2} \quad \Longleftrightarrow \quad F_2 = F_1 \cdot \frac{S_2}{S_1}
$$

Prasa hydrauliczna może zwielokrotnić siłę na przykład $25$ razy ($S_2 = 25 S_1$), ale **nie rozmnaża energii ani pracy**! Ponieważ ciecz jest nieściśliwa, objętość cieczy wypchnięta przez mniejszy tłok ($V_1 = S_1 s_1$) musi równać się objętości napływającej pod większy tłok ($V_2 = S_2 s_2$). Stąd $s_1 = s_2 \cdot \frac{S_2}{S_1}$, a wykonana praca po obu stronach jest identyczna:

$$
W_1 = F_1 s_1 = F_2 s_2 = W_2
$$

Zysk na sile płacimy dokładnie tyle samo razy dłuższą drogą mniejszego tłoka!

### Przykład 1: Równowaga oleju i wody w otwartej U-rurce

```derivation
title: 'Przykład 1 – U-rurka z wodą i olejem: różnica poziomów cieczy'
intro: 'Dane: w otwartej U-rurce znajduje się woda o gęstości $\rho_2 = 1\,000\ \text{kg/m}^3$. Do lewego ramienia dolano olej o gęstości $\rho_1 = 800\ \text{kg/m}^3$, który nie miesza się z wodą i utworzył słupek o wysokości $h_1 = 25\ \text{cm} = 0{,}25\ \text{m}$. Nad oboma ramionami panuje jednakowe ciśnienie atmosferyczne $p_0$, a przyspieszenie ziemskie wynosi $g = 9{,}81\ \text{m/s}^2$. Szukane: a) wysokość słupka wody $h_2$ w prawym ramieniu ponad poziomem granicy styku oleju i wody, b) różnica poziomów $\Delta h = h_1 - h_2$ górnych powierzchni obu cieczy.'
idea: 'Prowadzimy poziomą linię odniesienia dokładnie na granicy styku oleju i wody. Poniżej tej linii znajduje się jedna ciągła woda, więc ciśnienia całkowite na tej linii w obu ramionach muszą być równe.'
parts:
  - label: 'a) Wysokość słupka wody $h_2$ nad granicą styku'
    task: 'h_2 = \;?'
    steps:
      - text: 'W lewym ramieniu na poziomie granicy styku działa ciśnienie atmosferyczne oraz słupek oleju o wysokości $h_1$. W prawym ramieniu na dokładnie tym samym poziomie działa ciśnienie atmosferyczne oraz słupek wody o wysokości $h_2$.'
        eq: 'p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2'
        op: 'Odejmujemy ciśnienie atmosferyczne $p_0$ od obu stron równania'
        why: 'Oba ramiona są otwarte do tej samej atmosfery, więc $p_0$ znosi się identycznie po obu stronach.'
      - eq: '\rho_1 g h_1 = \rho_2 g h_2'
        op: 'Dzielimy obie strony przez dodatnie przyspieszenie $g$ oraz przez gęstość wody $\rho_2$'
        why: 'Przyspieszenie ziemskie $g > 0$ skraca się – wynik jest taki sam na Ziemi i na Księżycu!'
      - eq: 'h_2 = h_1 \cdot \frac{\rho_1}{\rho_2}'
        op: 'Sprawdzamy jednostki i podstawiamy $h_1 = 0{,}25\ \text{m}$, $\rho_1 = 800\ \text{kg/m}^3$, $\rho_2 = 1\,000\ \text{kg/m}^3$'
        why: 'Jednostki gęstości $\text{kg/m}^3$ skracają się w ułamku $\frac{\rho_1}{\rho_2}$, więc wynik zachowuje jednostkę $h_1$ (metr).'
      - eq: '\begin{gathered} h_2 = 0{,}25\ \text{m} \cdot \frac{800\ \text{kg/m}^3}{1\,000\ \text{kg/m}^3} \\ = 0{,}25\ \text{m} \cdot 0{,}80 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'h_2 = 0{,}20\ \text{m} = 20\ \text{cm}'
  - label: 'b) Różnica poziomów górnych powierzchni $\Delta h$'
    task: '\Delta h = h_1 - h_2'
    steps:
      - text: 'Obie wysokości $h_1$ i $h_2$ są mierzone od tej samej linii odniesienia (granicy styku cieczy), więc różnica poziomów górnych powierzchni obu cieczy równa się różnicy $h_1 - h_2$.'
        eq: '\Delta h = 0{,}25\ \text{m} - 0{,}20\ \text{m}'
        op: 'Wykonujemy odejmowanie z dokładnością do setnych części metra (jednego centymetra)'
    final: '\Delta h = 0{,}05\ \text{m} = 5\ \text{cm}'
result: 'Słupek wody nad granicą styku ma wysokość $h_2 = 20\ \text{cm}$, a górna powierzchnia oleju znajduje się o $\Delta h = 5\ \text{cm}$ ($0{,}05\ \text{m}$) wyżej niż powierzchnia wody w drugim ramieniu.'
```

Zanim przejdziemy do prawa Archimedesa i zadań z gęstością ciał, sprawdź sprawność w przeliczaniu jednostek objętości i gęstości – to najczęstsze źródło błędów rachunkowych w hydrostatyce!

```recap
title: Przeliczanie jednostek gęstości i objętości oraz przekształcanie równań
prompt: W zadaniach z wyporu gęstości bywają podane w g/cm³, a objętości w cm³ lub litrach. Rozwiń kartę, aby szybko odświeżyć przeliczniki do układu SI.
tabs:
  - label: Gęstość i objętość w układzie SI
    text: 'Zapamiętaj dwa błyskawiczne przeliczniki: $1\ \text{g/cm}^3 = 1\,000\ \text{kg/m}^3$ (na przykład gęstość wody $1{,}0\ \text{g/cm}^3 = 1\,000\ \text{kg/m}^3$, gęstość lodu $0{,}90\ \text{g/cm}^3 = 900\ \text{kg/m}^3$) oraz dla objętości: $1\ \text{dm}^3 = 1\ \text{l} = 10^{-3}\ \text{m}^3$ i $1\ \text{cm}^3 = 10^{-6}\ \text{m}^3$ (bo $1\ \text{m} = 100\ \text{cm}$, więc $1\ \text{m}^3 = 100^3\ \text{cm}^3 = 10^6\ \text{cm}^3$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i przeliczaniu
  - label: Przekształcanie równań i proporcji
    text: 'Zanim wstawisz liczby do równania równowagi sił (na przykład $\rho_c V_{\text{zan}} g = \rho_{\text{ciała}} V g$), najpierw skróć wspólne dodatnie czynniki ($g$, czasem $V$ lub $S$) i wyznacz szukaną wielkość na literach.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach i układach równań
```

## Prawo Archimedesa – skąd bierze się siła wyporu i kiedy ciało pływa?

W szkole podstawowej prawo Archimedesa pojawiało się jako fakt doświadczalny. Na poziomie rozszerzonym potrafimy **wyprowadzić siłę wyporu wprost z ciśnienia hydrostatycznego**!

Wyobraź sobie jednorodny prostopadłościan o polu podstawy $S$ i wysokości $H$ (czyli o objętości $V = S \cdot H$), całkowicie zanurzony w nieściśliwej cieczy o gęstości $\rho_c$ tak, że jego górna ściana znajduje się na głębokości $h_1$, a dolna ściana na głębokości $h_2 = h_1 + H$.

- Na przeciwległe ścianki boczne ciecz napiera z tą samą siłą na każdej głębokości, więc wszystkie **poziome siły parcia znoszą się wzajemnie**.
- Na górną ściankę ciecz (wraz z atmosferą) naciska **w dół** z siłą $F_1 = (p_0 + \rho_c g h_1) S$.
- Na dolną ściankę ciecz napiera **w górę** z większą siłą $F_2 = (p_0 + \rho_c g h_2) S$, ponieważ dolna ścianka leży głębiej ($h_2 > h_1$).

Wypadkowa tych sił parcia jest skierowana pionowo **w górę** – właśnie tę wypadkową siłę nazywamy **siłą wyporu $\vec{F}_w$**:

```derivation
title: Wyprowadzenie prawa Archimedesa z różnicy ciśnień hydrostatycznych
intro: 'Prostopadłościan o pionowych ścianach bocznych, polu podstawy $S$ i wysokości $H$ jest całkowicie zanurzony w nieściśliwej cieczy o gęstości $\rho_c$: górna podstawa leży na głębokości $h_1$, a dolna na głębokości $h_2 = h_1 + H$.'
task: 'F_w = F_2 - F_1'
idea: 'Odejmujemy wartość skierowanej w dół siły parcia na górną podstawę od wartości skierowanej w górę siły parcia na dolną podstawę; ciśnienie atmosferyczne $p_0$ i głębokość $h_1$ całkowicie się skracają!'
steps:
  - eq: 'F_w = (p_0 + \rho_c g h_2) S - (p_0 + \rho_c g h_1) S'
    op: 'Wymnażamy nawiasy i redukujemy składnik $p_0 S$'
    why: 'Ciśnienie atmosferyczne $p_0$ naciska jednakowo od góry i (przez ciecz) od dołu, więc znosi się z różnicy sił.'
  - eq: 'F_w = \rho_c g h_2 S - \rho_c g h_1 S'
    op: 'Wyłączamy wspólny czynnik $\rho_c g S$ przed nawias'
    why: 'Gęstość cieczy $\rho_c$, przyspieszenie $g$ i pole podstawy $S$ występują w obu wyrazach.'
  - eq: 'F_w = \rho_c g S (h_2 - h_1)'
    op: 'Podstawiamy $h_2 - h_1 = H$, objętość $S \cdot H = V$ oraz masę wypartej cieczy $m_{\text{wyp}} = \rho_c V$'
    why: 'Różnica głębokości dolnej i górnej podstawy to wysokość bryły $H$, iloczyn $S \cdot H$ to objętość wypartej cieczy $V$, a iloczyn $m_{\text{wyp}} g$ stanowi ciężar wypartej cieczy $Q_{\text{wyp}}$.'
final: 'F_w = \rho_c V g = m_{\text{wyp}} g = Q_{\text{wyp}}'
result: 'Siła wyporu nie zależy od głębokości zanurzenia $h_1$ (dopóki całe ciało jest pod wodą, a ciecz jest nieściśliwa) ani od gęstości samego ciała – zależy wyłącznie od gęstości cieczy $\rho_c$, objętości zanurzonej części $V_{\text{zan}}$ oraz przyspieszenia $g$!'
```

Identyczny rachunek dla prostopadłościanu zanurzonego tylko częściowo na głębokość $h_{\text{zan}}$ (górna ścianka w powietrzu pod ciśnieniem $p_0$, dolna pod ciśnieniem $p_0 + \rho_c g h_{\text{zan}}$) daje $F_w = \rho_c g h_{\text{zan}} S = \rho_c V_{\text{zan}} g$. Dowolną bryłę o nieregularnym kształcie można w myślach podzielić na bardzo cienkie pionowe słupki, więc wzór $F_w = \rho_c V_{\text{zan}} g$ obowiązuje dla każdego kształtu ciała (o ile ciecz otacza zanurzoną powierzchnię także od spodu).

```callout
kind: definicja
title: Prawo Archimedesa
text: |
  Na każde ciało zanurzone (częściowo lub całkowicie) w cieczy albo gazie o gęstości $\rho_c$ działa skierowana pionowo w górę **siła wyporu** $\vec{F}_w$ o wartości równej ciężarowi wypartego płynu:

  $$
  F_w = \rho_c \cdot V_{\text{zan}} \cdot g
  $$

  gdzie $\rho_c$ oznacza **gęstość cieczy (lub gazu)** – nigdy samego ciała! – a $V_{\text{zan}}$ to objętość **wyłącznie zanurzonej** części ciała.
```

Przetestuj prawo Archimedesa w wirtualnym doświadczeniu z naczyniem przelewowym, siłomierzem i dwiema cieczami o różnej gęstości.

```scene
model: fizyka/archimedes
title: Naczynie przelewowe – ile waży wyparta woda?
caption: 'Kamień o ciężarze 5 N i objętości 200 cm³ wisi na siłomierzu. Opuszczaj go suwakiem i porównuj, o ile zmalało wskazanie siłomierza i ile waży woda, która przelała się do zlewki ($g = 10\ \text{N/kg}$; waga wyzerowana razem z pustą zlewką).'
height: 460
params: { tryb: lab, ciezar: 5, objetosc: 200 }
controls:
  - { id: zanurzenie, label: Opuść kamień, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: ciecz
    label: Ciecz w naczyniu
    type: choice
    options: [{ value: woda, label: woda słodka }, { value: morze-martwe, label: Morze Martwe }]
  - { id: sily, label: Pokaż siły, type: toggle, value: false }
steps:
  - title: Ważenie w powietrzu
    text: 'Kamień wisi nad naczyniem. Siłomierz pokazuje jego ciężar: **5 N**. Naczynie jest pełne wody dokładnie do dzióbka, a zlewka pod dzióbkiem stoi pusta na wadze.'
    state: { zanurzenie: 0, ciecz: woda, sily: false }
  - title: Kamień robi sobie miejsce
    text: 'Opuszczamy siłomierz. Część kamienia, która weszła pod wodę, wypycha wodę z jej miejsca – woda przelewa się dzióbkiem do zlewki. Jednocześnie wskazanie siłomierza **maleje**.'
    state: { zanurzenie: 50, ciecz: woda, sily: false }
  - title: Cały pod wodą
    text: 'Kamień jest cały pod wodą i nie dotyka dna. Siłomierz pokazuje już tylko **3 N**. Brakujące **2 N** to **siła wyporu** $F_w$ – tyle woda pcha kamień w górę.'
    state: { zanurzenie: 100, ciecz: woda, sily: false }
  - title: Ile waży wylana woda?
    text: 'W zlewce jest 200 g wody – tyle, ile zmieściłoby się w objętości kamienia (200 cm³). Jej ciężar to $0{,}2\ \text{kg} \cdot 10\ \text{N/kg} = 2\ \text{N}$, czyli **dokładnie tyle, ile ubyło ze wskazania siłomierza**.'
    state: { zanurzenie: 100, ciecz: woda, sily: false }
  - title: Trzy siły na kamieniu
    text: 'W dół działa siła ciężkości $F_g = 5\ \text{N}$. W górę – nić siłomierza (3 N) i siła wyporu (2 N): razem 5 N, więc kamień wisi spokojnie. Woda przejmuje część ciężaru i siłomierz trzyma mniej.'
    state: { zanurzenie: 100, ciecz: woda, sily: true }
  - title: Gęstsza ciecz – większy wypór
    text: '200 cm³ wody z Morza Martwego (gęstość 1240 kg/m³) ma masę 248 g i ciężar 2,48 N. Tyle wynosi teraz siła wyporu, a siłomierz pokazuje 2,52 N. Teraz Ty: podnieś kamień do połowy i zobacz, co dzieje się z wodą w naczyniu.'
    state: { zanurzenie: 100, ciecz: morze-martwe, sily: true }
parts:
  - id: silomierz
    name: Siłomierz
    text: 'Sprężyna w środku wydłuża się tym bardziej, im mocniej ciągnie haczyk. Wskazanie (limonkowa kreska i okienko obok) to siła, z jaką siłomierz trzyma kamień.'
  - id: cialo
    name: Kamień
    text: 'Ciężar 5 N (masa 0,5 kg), objętość 200 cm³. Pod wodą wypiera tyle wody, ile wynosi objętość jego zanurzonej części.'
  - id: naczynie
    name: Naczynie przelewowe
    text: 'Dzbanek z bocznym dzióbkiem, napełniony wodą równo z dzióbkiem. Cała woda wyparta przez kamień wylewa się dzióbkiem – nic nie ginie po drodze.'
  - id: zlewka
    name: Zlewka
    text: 'Zbiera wodę wypartą przez kamień. Kreski na ściance co 100 ml.'
  - id: waga
    name: Waga
    text: 'Wyzerowana razem z pustą zlewką, więc pokazuje masę samej wylanej wody. Ciężar liczymy ze wzoru $F = m \cdot g$: 100 g to 1 N.'
  - id: odczyty
    name: Odczyty
    text: 'Wskazanie siłomierza w powietrzu i teraz, ich różnica (ubytek) i ciężar wody w zlewce. Gdy oba ostatnie są równe, pojawia się znaczek ✓.'
```

### Warunki pływania ciał jednorodnych i stopień zanurzenia

```recap
title: Równowaga sił i III zasada Newtona w hydrostatyce
prompt: Zanim przejdziesz do warunków pływania i pomiarów siłomierzem, odróżnij siły równoważące się na jednym ciele od par sił z III zasady Newtona.
tabs:
  - label: Równowaga sił czy III zasada Newtona?
    text: 'Ciężar $\vec{Q}$ i siła wyporu $\vec{F}_w$ (albo reakcja dna $\vec{N}$) działają na **to samo ciało**, więc mogą się równoważyć (I zasada Newtona). Natomiast siła, z jaką woda pcha kamień w górę ($\vec{F}_w$), i siła, z jaką kamień naciska na wodę w dół, tworzą parę akcji i reakcji z III zasady Newtona – działają na **dwa różne ciała** i nigdy nie znoszą się w jednym bilansie sił.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/pierwsza-i-trzecia-zasada-newtona
    linkLabel: Otwórz lekcję o I i III zasadzie Newtona
  - label: Przekształcanie wzorów z gęstością
    text: 'Gdy zapisujesz warunek równowagi dla bryły o znanych wymiarach i gęstości, najpierw wyraź masy przez $m = \rho V$, a dopiero na końcu wstaw dane liczbowe w jednostkach SI.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz lekcję o literach i przekształcaniu wzorów
```

Porównajmy ciężar jednorodnego, pełnego w środku ciała $Q = \rho_{\text{ciała}} V g$ z maksymalną siłą wyporu możliwą przy całkowitym zanurzeniu $F_{w,\max} = \rho_c V g$:

| Warunek gęstości | Zależność sił przy całkowitym zanurzeniu | Zachowanie ciała w cieczy |
|---|---|---|
| $\rho_{\text{ciała}} > \rho_c$ | $Q > F_{w,\max}$ (wypadkowa w dół) | Ciało **tonie** i opada na dno; na dnie równowagę zapewnia dodatkowa siła reakcji dna $N = Q - F_{w,\max}$. |
| $\rho_{\text{ciała}} = \rho_c$ | $Q = F_{w,\max}$ (wypadkowa równa zero) | Ciało **pływa całkowicie zanurzone** na dowolnej głębokości w równowadze obojętnej. |
| $\rho_{\text{ciała}} < \rho_c$ | $Q < F_{w,\max}$ (wypadkowa w górę) | Ciało **wypływa** na powierzchnię i pływa **częściowo zanurzone** tak, aby nowa, mniejsza siła wyporu zrównoważyła ciężar ($F_w = Q$). |

W trzecim przypadku (swobodne pływanie na powierzchni cieczy) warunek równowagi sił $F_w = Q$ daje natychmiast niezwykle przydatny wzór na **ułamek objętości zanurzonej**:

$$
\rho_c V_{\text{zan}} g = \rho_{\text{ciała}} V g \quad \Longleftrightarrow \quad \frac{V_{\text{zan}}}{V} = \frac{\rho_{\text{ciała}}}{\rho_c}
$$

Sprawdźmy ten wzór na słynnym przykładzie **góry lodowej** w oceanie: gęstość lodu wynosi około $\rho_{\text{lodu}} \approx 917\ \text{kg/m}^3$, a słonej wody morskiej około $\rho_{\text{wody}} \approx 1\,025\ \text{kg/m}^3$. Stąd:

$$
\frac{V_{\text{zan}}}{V} = \frac{917\ \text{kg/m}^3}{1\,025\ \text{kg/m}^3} \approx 0{,}895 \approx 89{,}5\%
$$

Prawie $90\%$ całej objętości góry lodowej kryje się pod powierzchnią wody, a ponad fale wystaje jedynie około $10{,}5\%$!

```callout
kind: uwaga
title: Dlaczego stalowy statek pływa, skoro gęstość stali jest prawie osiem razy większa od gęstości wody?
text: 'Tabela powyżej dotyczy ciał **jednorodnych i pełnych**. Statek zbudowany ze stali ($\rho_{\text{stali}} \approx 7\,800\ \text{kg/m}^3$) ma kadłub wypełniony w ogromnej części powietrzem, dzięki czemu jego **średnia gęstość** $\rho_{\text{śr}} = \frac{m_{\text{całk}}}{V_{\text{zewn}}}$ jest mniejsza od gęstości wody ($\rho_{\text{śr}} < \rho_w$). Gdy jednak woda zaleje przedziały kadłuba i wyprze powietrze, średnia gęstość statku przekracza $\rho_w$ i statek tonie.'
```

### Przykład 2: Pływająca kra lodowa i maksymalna masa niedźwiedzia polarnego

```derivation
title: 'Przykład 2 – Maksymalna masa niedźwiedzia polarnego na pływającej krze'
intro: 'Dane: płaska kra lodowa o polu powierzchni $S = 6{,}0\ \text{m}^2$, grubości $d = 0{,}40\ \text{m}$ i gęstości $\rho_l = 900\ \text{kg/m}^3$ pływa w słodkiej wodzie o gęstości $\rho_w = 1\,000\ \text{kg/m}^3$. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Szukane: maksymalna masa $m_{\max}$ niedźwiedzia polarnego, który może wejść na krę, zanim jej górna powierzchnia zrówna się z lustrem wody (bez całkowitego zatopienia).'
task: 'm_{\max} = \;?'
idea: 'W sytuacji granicznej kra jest zanurzona dokładnie w całej swojej objętości ($V_{\text{zan}} = V_{\text{kry}}$), więc osiąga maksymalną siłę wyporu $F_{w,\max} = \rho_w V_{\text{kry}} g$, która musi zrównoważyć sumę ciężaru kry i ciężaru niedźwiedzia.'
steps:
  - text: 'Obliczamy całkowitą objętość kry lodowej $V_{\text{kry}}$ (traktowanej jako płyta o polu podstawy $S$ i wysokości $d$).'
    eq: '\begin{gathered} V_{\text{kry}} = S \cdot d \\ = 6{,}0\ \text{m}^2 \cdot 0{,}40\ \text{m} = 2{,}4\ \text{m}^3 \end{gathered}'
    op: 'Zapisujemy warunek równowagi sił pionowych w momencie granicznego, całkowitego zanurzenia samej kry'
    why: 'W dół działa ciężar kry $Q_{\text{kry}} = \rho_l V_{\text{kry}} g$ oraz ciężar niedźwiedzia $Q_{\text{dod}} = m_{\max} g$. W górę działa maksymalna siła wyporu samej kry $F_{w,\max} = \rho_w V_{\text{kry}} g$ (łapy niedźwiedzia pozostają jeszcze ponad wodą).'
  - eq: '\rho_w V_{\text{kry}} g = \rho_l V_{\text{kry}} g + m_{\max} g'
    op: 'Dzielimy obie strony równania przez przyspieszenie $g > 0$'
    why: 'Przyspieszenie ziemskie $g$ skraca się całkowicie: masa wypartej wody musi zrównoważyć łączną masę kry i niedźwiedzia.'
  - eq: '\rho_w V_{\text{kry}} = \rho_l V_{\text{kry}} + m_{\max}'
    op: 'Odejmujemy $\rho_l V_{\text{kry}}$ od obu stron i wyłączamy $V_{\text{kry}}$ przed nawias'
    why: 'Otrzymujemy wzór symboliczny $m_{\max} = (\rho_w - \rho_l) V_{\text{kry}}$, który jasno pokazuje, że nośność kry zależy od różnicy gęstości wody i lodu.'
  - eq: 'm_{\max} = (\rho_w - \rho_l) \cdot V_{\text{kry}}'
    op: 'Sprawdzamy jednostki i podstawiamy $\rho_w = 1\,000\ \text{kg/m}^3$, $\rho_l = 900\ \text{kg/m}^3$, $V_{\text{kry}} = 2{,}4\ \text{m}^3$'
    why: 'Jednostki: $\frac{\text{kg}}{\text{m}^3} \cdot \text{m}^3 = \text{kg}$.'
  - eq: '\begin{gathered} m_{\max} = (1\,000 - 900)\ \text{kg/m}^3 \cdot 2{,}4\ \text{m}^3 \\ = 100\ \text{kg/m}^3 \cdot 2{,}4\ \text{m}^3 \end{gathered}'
    op: 'Wykonujemy mnożenie'
final: 'm_{\max} = 240\ \text{kg}'
result: 'Kra o podanych wymiarach utrzyma nad lustrem wody niedźwiedzia o masie co najwyżej $m_{\max} = 240\ \text{kg}$. Gdyby niedźwiedź był cięższy, górna powierzchnia kry zanurzyłaby się pod wodę.'
```

### Przykład 3: Wyznaczanie gęstości metalu z ważenia w powietrzu i w wodzie

```derivation
title: 'Przykład 3 – Wyznaczanie gęstości metalowej bryły za pomocą siłomierza'
intro: 'Dane: metalowy odważnik zawieszony na siłomierzu w powietrzu daje wskazanie $F_1 = 5{,}40\ \text{N}$ (zaniedbujemy znikomy wypór powietrza). Po całkowitym zanurzeniu odważnika w wodzie o gęstości $\rho_w = 1\,000\ \text{kg/m}^3$ (bez dotykania ścianek ani dna naczynia) wskazanie siłomierza spada do $F_2 = 3{,}40\ \text{N}$. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Szukane: a) wartość siły wyporu $F_w$, b) gęstość metalu $\rho_{\text{met}}$ i jego identyfikacja.'
idea: 'Ubytek wskazania siłomierza po zanurzeniu jest dokładnie równy sile wyporu $F_w = F_1 - F_2$. Dzieląc ciężar w powietrzu $F_1 = \rho_{\text{met}} V g$ przez siłę wyporu $F_w = \rho_w V g$, skracamy nieznaną objętość $V$ oraz $g$!'
parts:
  - label: 'a) Wartość siły wyporu $F_w$'
    task: 'F_w = F_1 - F_2'
    steps:
      - text: 'Wskazanie siłomierza jest z III zasady Newtona równe wartości siły, z jaką nić ciągnie odważnik w górę. W powietrzu nić równoważy cały ciężar odważnika ($Q = F_1$). Pod wodą w górę działają dwie siły – naciąg nici $F_2$ i siła wyporu $F_w$ – które razem równoważą ciężar $Q$.'
        eq: 'F_2 + F_w = Q = F_1'
        op: 'Odejmujemy $F_2$ od obu stron i podstawiamy $F_1 = 5{,}40\ \text{N}$, $F_2 = 3{,}40\ \text{N}$'
        why: 'Woda przejmuje część ciężaru równą $F_w$, dlatego wskazanie siłomierza maleje dokładnie o wartość siły wyporu.'
      - eq: 'F_w = 5{,}40\ \text{N} - 3{,}40\ \text{N}'
        op: 'Wykonujemy odejmowanie'
    final: 'F_w = 2{,}00\ \text{N}'
  - label: 'b) Gęstość metalu $\rho_{\text{met}}$'
    task: '\rho_{\text{met}} = \;?'
    steps:
      - text: 'Zapisujemy ciężar odważnika i siłę wyporu (przy całkowitym zanurzeniu $V_{\text{zan}} = V$) przez gęstość i objętość:'
        eq: 'F_1 = \rho_{\text{met}} V g, \qquad F_w = \rho_w V g'
        op: 'Dzielimy pierwsze równanie stronami przez drugie równanie'
        why: 'W obu równaniach stoi ten sam dodatni iloczyn $V g$, więc po podzieleniu znika zarówno nieznana objętość bryły $V$, jak i przyspieszenie ziemskie $g$.'
      - eq: '\begin{gathered} \frac{F_1}{F_w} = \frac{\rho_{\text{met}} V g}{\rho_w V g} \\ = \frac{\rho_{\text{met}}}{\rho_w} \end{gathered}'
        op: 'Mnożymy obie strony przez $\rho_w$ i zastępujemy $F_w = F_1 - F_2$'
        why: 'Otrzymujemy klasyczny wzór hydrostatyczny na gęstość ciała wyznaczaną metodą Archimedesa.'
      - eq: '\rho_{\text{met}} = \rho_w \cdot \frac{F_1}{F_1 - F_2}'
        op: 'Sprawdzamy jednostki i podstawiamy $\rho_w = 1\,000\ \text{kg/m}^3$, $F_1 = 5{,}40\ \text{N}$, $F_1 - F_2 = 2{,}00\ \text{N}$'
        why: 'Niutony w liczniku i mianowniku skracają się, więc wynik ma jednostkę gęstości wody ($\text{kg/m}^3$).'
      - eq: '\begin{gathered} \rho_{\text{met}} = 1\,000\ \text{kg/m}^3 \cdot \frac{5{,}40\ \text{N}}{2{,}00\ \text{N}} \\ = 1\,000\ \text{kg/m}^3 \cdot 2{,}70 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: '\rho_{\text{met}} = 2\,700\ \text{kg/m}^3'
result: 'Siła wyporu wynosi $F_w = 2{,}00\ \text{N}$, a wyznaczona gęstość metalu to $\rho_{\text{met}} = 2\,700\ \text{kg/m}^3$ ($2{,}70\ \text{g/cm}^3$), co odpowiada gęstości aluminium.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania samodzielnie, zanim odsłonisz pełne rozwiązanie krok po kroku. Pamiętaj o przeliczeniu wszystkich wielkości na jednostki układu SI i sprawdzaniu, czy w zadaniu występuje ciśnienie atmosferyczne $p_0$.

```reveal
title: 'Zadanie 1: Ciśnienie całkowite w jeziorze i siła parcia na iluminator batyskafu'
prompt: 'Na głębokości $h = 20\ \text{m}$ pod powierzchnią jeziora słodkowodnego ($\rho_w = 1\,000\ \text{kg/m}^3$, ciśnienie atmosferyczne nad jeziorem $p_0 = 1\,013\ \text{hPa} = 101\,300\ \text{Pa}$, przyjmujemy $g = 9{,}81\ \text{m/s}^2$) unosi się batyskaf badawczy z płaskim iluminatorem o polu powierzchni $S = 0{,}15\ \text{m}^2$. Oblicz: a) ciśnienie hydrostatyczne $p_h$ oraz ciśnienie całkowite $p$ na tej głębokości, b) wartość zewnętrznej siły parcia $F_{\text{zewn}}$ wody i atmosfery na szybę iluminatora.'
hint: 'Najpierw policz samo ciśnienie hydrostatyczne $p_h = \rho_w g h$, a potem dodaj $p_0 = 101\,300\ \text{Pa}$. Zewnętrzną siłę parcia na szybę wyznaczysz ze wzoru $F_{\text{zewn}} = p \cdot S$.'
idea: 'Rozdzielamy ciśnienie hydrostatyczne od całkowitego (pamiętając o $p_0$), a następnie z definicji ciśnienia $p = \frac{F_{\perp}}{S}$ wyznaczamy wartość siły parcia.'
parts:
  - label: 'a) Ciśnienie hydrostatyczne i ciśnienie całkowite'
    task: 'p_h = \;?, \quad p = \;?'
    steps:
      - eq: '\begin{gathered} p_h = \rho_w g h \\ = 1\,000\ \text{kg/m}^3 \cdot 9{,}81\ \text{m/s}^2 \cdot 20\ \text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie, aby uzyskać ciśnienie hydrostatyczne w paskalach'
        why: 'Jednostki: $\frac{\text{kg}}{\text{m}^3} \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m} = \text{Pa}$.'
      - eq: 'p_h = 196\,200\ \text{Pa} = 196{,}2\ \text{kPa}'
        op: 'Dodajemy ciśnienie atmosferyczne $p_0 = 101\,300\ \text{Pa}$, aby otrzymać ciśnienie całkowite $p$'
        why: 'Atmosfera naciska na powierzchnię jeziora i jej ciśnienie przenosi się w głąb wody bez strat zgodnie z prawem Pascala.'
      - eq: 'p = p_0 + p_h = 101\,300\ \text{Pa} + 196\,200\ \text{Pa}'
        op: 'Wykonujemy dodawanie (dokładną wartość $297{,}5\ \text{kPa}$ zachowujemy do podpunktu b)'
    final: 'p_h = 196{,}2\ \text{kPa}, \quad p = 297{,}5\ \text{kPa}'
  - label: 'b) Zewnętrzna siła parcia na iluminator'
    task: 'F_{\text{zewn}} = p \cdot S'
    steps:
      - text: 'Przekształcamy definicję ciśnienia $p = \frac{F_{\text{zewn}}}{S}$ na siłę parcia (wstawiając ciśnienie w paskalach i pole w metrach kwadratowych):'
        eq: '\begin{gathered} F_{\text{zewn}} = p \cdot S \\ = 297\,500\ \text{Pa} \cdot 0{,}15\ \text{m}^2 \end{gathered}'
        op: 'Wykonujemy mnożenie, sprawdzamy jednostkę ($\text{Pa}\cdot\text{m}^2 = \text{N}$) i zaokrąglamy do dwóch cyfr znaczących (zgodnie z $S = 0{,}15\ \text{m}^2$ i $h = 20\ \text{m}$)'
        why: 'Mamy $297\,500 \cdot 0{,}1 = 29\,750$ oraz $297\,500 \cdot 0{,}05 = 14\,875$, a ich suma to $44\,625\ \text{N}$. Przy danych o dwóch cyfrach znaczących zaokrąglamy wynik do $45\ \text{kN}$.'
    final: 'F_{\text{zewn}} = 44\,625\ \text{N} \approx 45\ \text{kN}'
result: 'Na głębokości $20\ \text{m}$ dokładne wartości wynoszą $p_h = 196{,}2\ \text{kPa}$ i $p = 297{,}5\ \text{kPa}$ (niemal $3$ atmosfery), a zewnętrzna siła parcia na niewielki iluminator sięga $F_{\text{zewn}} \approx 45\ \text{kN}$ (dokładnie z rachunku $44{,}6\ \text{kN}$) – tyle, ile ciężar samochodu o masie około $4{,}5\ \text{tony}$!'
```

```reveal
title: 'Zadanie 2: Prasa hydrauliczna – zysk na sile i koszt w drodze tłoka'
prompt: 'W podnośniku hydraulicznym mniejszy tłok ma pole powierzchni $S_1 = 20\ \text{cm}^2$, a większy tłok ma pole $S_2 = 500\ \text{cm}^2$ (ciecz jest nieściśliwa, pomijamy tarcie i ciężar samych tłoków oraz różnicę poziomów cieczy). Na większym tłoku spoczywa samochód o masie $m = 1\,500\ \text{kg}$ (przyjmujemy $g = 10\ \text{m/s}^2$). Oblicz: a) minimalną wartość siły $F_1$, którą należy naciskać na mniejszy tłok, aby zrównoważyć ciężar samochodu, b) drogę $s_1$, o jaką trzeba wcisnąć mniejszy tłok, aby unieść samochód na wysokość $s_2 = 0{,}12\ \text{m}$.'
hint: 'Z prawa Pascala $\frac{F_1}{S_1} = \frac{F_2}{S_2}$, gdzie $F_2 = mg$. Ponieważ stosunek $\frac{S_1}{S_2}$ jest bezwymiarowy, oba pola mogą pozostać w $\text{cm}^2$! Drogę $s_1$ wyznacz z zachowania objętości cieczy $S_1 s_1 = S_2 s_2$.'
idea: 'Stosujemy prawo Pascala do wyznaczenia siły $F_1$ oraz warunek nieściśliwości cieczy $V_1 = V_2$ do znalezienia drogi $s_1$, a na koniec weryfikujemy równość wykonanych prac $W_1 = W_2$.'
parts:
  - label: 'a) Siła nacisku na mniejszy tłok $F_1$'
    task: 'F_1 = \;?'
    steps:
      - text: 'Obliczamy ciężar samochodu spoczywającego na większym tłoku:'
        eq: 'F_2 = m g = 1\,500\ \text{kg} \cdot 10\ \text{m/s}^2 = 15\,000\ \text{N}'
        op: 'Zapisujemy równość przyrostów ciśnienia pod oboma tłokami z prawa Pascala'
        why: 'W zamkniętej cieczy zewnętrzny nacisk przenosi się jednakowo pod oba tłoki, więc $\Delta p_1 = \Delta p_2$.'
      - eq: '\frac{F_1}{S_1} = \frac{F_2}{S_2}'
        op: 'Mnożymy obie strony przez $S_1 > 0$, aby wyznaczyć $F_1$'
        why: 'Izolujemy szukaną siłę $F_1$ przed podstawieniem liczb.'
      - eq: 'F_1 = F_2 \cdot \frac{S_1}{S_2}'
        op: 'Podstawiamy $F_2 = 15\,000\ \text{N}$, $S_1 = 20\ \text{cm}^2$, $S_2 = 500\ \text{cm}^2$'
        why: 'Jednostki $\text{cm}^2$ skracają się w ułamku $\frac{20}{500} = \frac{1}{25}$, więc nie trzeba nawet zamieniać ich na $\text{m}^2$.'
      - eq: '\begin{gathered} F_1 = 15\,000\ \text{N} \cdot \frac{20\ \text{cm}^2}{500\ \text{cm}^2} \\ = \frac{15\,000\ \text{N}}{25} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'F_1 = 600\ \text{N}'
  - label: 'b) Droga mniejszego tłoka $s_1$'
    task: 's_1 = \;?'
    steps:
      - text: 'Nieściśliwa ciecz zachowuje swoją objętość: objętość wypchnięta przez mniejszy tłok równa się objętości napływającej pod większy tłok.'
        eq: 'S_1 s_1 = S_2 s_2'
        op: 'Dzielimy obie strony przez $S_1 > 0$ i podstawiamy $s_2 = 0{,}12\ \text{m}$, $S_1 = 20\ \text{cm}^2$, $S_2 = 500\ \text{cm}^2$'
        why: 'Wyznaczamy najpierw wzór symboliczny na drogę $s_1$; w stosunku $\frac{S_2}{S_1}$ jednostki $\text{cm}^2$ znów się skracają.'
      - eq: '\begin{gathered} s_1 = s_2 \cdot \frac{S_2}{S_1} \\ = 0{,}12\ \text{m} \cdot \frac{500\ \text{cm}^2}{20\ \text{cm}^2} \\ = 0{,}12\ \text{m} \cdot 25 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 's_1 = 3{,}0\ \text{m}'
result: 'Wystarczy siła $F_1 = 600\ \text{N}$ ($25$ razy mniejsza od ciężaru samochodu!), ale mniejszy tłok musi pokonać aż $s_1 = 3{,}0\ \text{m}$ drogi ($25$ razy więcej niż $0{,}12\ \text{m}$ – w praktyce wykonuje się wiele krótkich ruchów pompą). Kontrola pracy: $W_1 = 600\ \text{N} \cdot 3{,}0\ \text{m} = 1\,800\ \text{J} = 15\,000\ \text{N} \cdot 0{,}12\ \text{m} = W_2$.'
```

```reveal
title: 'Zadanie 3: Pływający drewniany sześcian i siła potrzebna do jego zanurzenia'
prompt: 'Jednorodny drewniany sześcian o krawędzi $a = 10\ \text{cm} = 0{,}10\ \text{m}$ i gęstości $\rho_d = 650\ \text{kg/m}^3$ pływa swobodnie w wodzie o gęstości $\rho_w = 1\,000\ \text{kg/m}^3$ (przyjmujemy $g = 10\ \text{m/s}^2$). Oblicz: a) głębokość zanurzenia $h_{\text{zan}}$ sześcianu (przy założeniu pionowego położenia ścianek bocznych), b) pionową siłę $F_{\text{doc}}$, jaką należy przyłożyć od góry do sześcianu, aby całkowicie go zanurzyć pod powierzchnią wody.'
hint: 'W podpunkcie a) skorzystaj z warunku pływania $\frac{V_{\text{zan}}}{V} = \frac{\rho_d}{\rho_w}$ oraz faktu, że dla sześcianu $V_{\text{zan}} = a^2 h_{\text{zan}}$ i $V = a^3$. W podpunkcie b) przy całkowitym zanurzeniu siła wyporu $F_{w,\max} = \rho_w a^3 g$ równoważy sumę ciężaru $Q$ i docisku $F_{\text{doc}}$.'
idea: 'Najpierw z równowagi $F_w = Q$ wyznaczamy głębokość swobodnego zanurzenia $h_{\text{zan}}$, a następnie przy pełnym zanurzeniu znajdujemy brakującą siłę docisku $F_{\text{doc}} = F_{w,\max} - Q$.'
parts:
  - label: 'a) Głębokość zanurzenia $h_{\text{zan}}$'
    task: 'h_{\text{zan}} = \;?'
    steps:
      - text: 'W stanie swobodnego pływania wartość siły wyporu równa się ciężarowi sześcianu: $\rho_w V_{\text{zan}} g = \rho_d V g$. Dla sześcianu mamy $V_{\text{zan}} = a^2 h_{\text{zan}}$ oraz $V = a^3$.'
        eq: '\rho_w a^2 h_{\text{zan}} g = \rho_d a^3 g'
        op: 'Dzielimy obie strony przez dodatnie wyrażenie $\rho_w a^2 g$'
        why: 'Skracają się przyspieszenie $g$ oraz pole podstawy $a^2$ – głębokość zanurzenia stanowi dokładnie ułamek $\frac{\rho_d}{\rho_w}$ wysokości klocka.'
      - eq: 'h_{\text{zan}} = a \cdot \frac{\rho_d}{\rho_w}'
        op: 'Podstawiamy $a = 0{,}10\ \text{m}$, $\rho_d = 650\ \text{kg/m}^3$, $\rho_w = 1\,000\ \text{kg/m}^3$'
        why: 'Jednostki gęstości skracają się w ułamku, zostaje metr.'
      - eq: '\begin{gathered} h_{\text{zan}} = 0{,}10\ \text{m} \cdot \frac{650}{1\,000} \\ = 0{,}10\ \text{m} \cdot 0{,}65 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'h_{\text{zan}} = 0{,}065\ \text{m} = 6{,}5\ \text{cm}'
  - label: 'b) Pionowa siła docisku $F_{\text{doc}}$ do pełnego zanurzenia'
    task: 'F_{\text{doc}} = \;?'
    steps:
      - text: 'Obliczamy całkowitą objętość sześcianu: $V = a^3 = (0{,}10\ \text{m})^3 = 10^{-3}\ \text{m}^3$. Przy całkowitym zanurzeniu w górę działa maksymalna siła wyporu $F_{w,\max} = \rho_w V g$, a w dół ciężar $Q = \rho_d V g$ oraz siła docisku $F_{\text{doc}}$.'
        eq: 'F_{w,\max} = Q + F_{\text{doc}}'
        op: 'Odejmujemy $Q$ od obu stron i podstawiamy wzory na $F_{w,\max}$ oraz $Q$'
        why: 'Aby utrzymać sześcian całkowicie pod wodą, musimy zrównoważyć nadwyżkę maksymalnej siły wyporu nad ciężarem drewna.'
      - eq: '\begin{gathered} F_{\text{doc}} = F_{w,\max} - Q \\ = \rho_w V g - \rho_d V g = (\rho_w - \rho_d) V g \end{gathered}'
        op: 'Sprawdzamy jednostki i podstawiamy dane w układzie SI'
        why: 'Jednostki: $\frac{\text{kg}}{\text{m}^3} \cdot \text{m}^3 \cdot \frac{\text{m}}{\text{s}^2} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2} = \text{N}$.'
      - eq: '\begin{gathered} F_{\text{doc}} = (1\,000 - 650)\ \text{kg/m}^3 \cdot 10^{-3}\ \text{m}^3 \\ \cdot 10\ \text{m/s}^2 = 350 \cdot 10^{-2}\ \text{N} \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'F_{\text{doc}} = 3{,}5\ \text{N}'
result: 'Sześcian pływa zanurzony na głębokość $6{,}5\ \text{cm}$ ($65\%$ swojej wysokości), a do jego całkowitego wciśnięcia pod wodę trzeba przyłożyć od góry siłę $F_{\text{doc}} = 3{,}5\ \text{N}$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: hydrostatyka, U-rurka i prawo Archimedesa'
questions:
  - question: 'Do trzech naczyń o identycznym polu dna $S$ – cylindrycznego, rozszerzającego się ku górze oraz zwężającego się ku górze – wlano wodę dokładnie do tej samej wysokości $h$. Które zdanie o ciśnieniu hydrostatycznym na dnie $p_h$ i sile parcia wody na dno $F_{\perp}$ jest **prawdziwe**?'
    options:
      - text: 'Największe ciśnienie i największa siła parcia występują w naczyniu rozszerzającym się ku górze, bo zawiera ono największą masę wody.'
        feedback: 'Taka odpowiedź to klasyczna pułapka paradoksu hydrostatycznego! Skośne ścianki podtrzymują część ciężaru tej dodatkowej wody, więc ciśnienie na dnie zależy wyłącznie od $\rho, g, h$.'
      - text: 'Ciśnienie na dnie jest jednakowe we wszystkich trzech naczyniach, ale siła parcia na dno jest różna, bo w naczyniach są różne masy wody.'
        feedback: 'Skoro ciśnienie $p_h$ jest jednakowe ORAZ pole dna $S$ jest jednakowe we wszystkich trzech naczyniach, to iloczyn $F_{\perp} = p_h \cdot S$ również musi być jednakowy!'
      - text: 'Zarówno ciśnienie hydrostatyczne na dnie $p_h = \rho g h$, jak i siła parcia wody na dno $F_{\perp} = p_h S$ są identyczne we wszystkich trzech naczyniach.'
        correct: true
      - text: 'Największe ciśnienie panuje w naczyniu zwężającym się ku górze, ponieważ woda jest tam ściśnięta przez wąskie ścianki.'
        feedback: 'Nieściśliwa woda o tej samej wysokości słupa $h$ wywiera na dno dokładnie takie samo ciśnienie $p_h = \rho g h$, niezależnie od kształtu ścianek.'
    explanation: |
      Zgodnie ze wzorem $p_h = \rho g h$ ciśnienie hydrostatyczne na dnie zależy wyłącznie od gęstości cieczy, przyspieszenia grawitacyjnego i wysokości słupa cieczy. Skoro wszystkie trzy naczynia mają to samo pole dna $S$, siła parcia wody na dno $F_{\perp} = p_h \cdot S$ jest w nich identyczna (paradoks hydrostatyczny).
  - question: 'W otwartej U-rurce z dwiema niemieszającymi się cieczami (lżejsza ciecz o gęstości $\rho_1 = 750\ \text{kg/m}^3$ po lewej, woda o gęstości $\rho_2 = 1\,000\ \text{kg/m}^3$ u dołu i po prawej) słupek wody ponad poziomem granicy styku ma wysokość $h_2 = 12\ \text{cm}$. Jaka jest wysokość słupka lżejszej cieczy $h_1$?'
    options:
      - text: '$16\ \text{cm}$'
        correct: true
      - text: '$9\ \text{cm}$'
        feedback: 'Odwrócono proporcję! Lżejsza ciecz (o mniejszej gęstości $\rho_1 < \rho_2$) musi utworzyć **wyższy** słupek ($h_1 > h_2$), a nie niższy.'
      - text: '$12\ \text{cm}$'
        feedback: 'Równe wysokości słupków ($h_1 = h_2$) występują tylko wtedy, gdy w obu ramionach znajduje się ciecz o tej samej gęstości.'
      - text: '$20\ \text{cm}$'
        feedback: 'Sprawdź równanie równowagi $\rho_1 h_1 = \rho_2 h_2$: iloczyn $750 \cdot 20 = 15\,000$ nie równa się $1\,000 \cdot 12 = 12\,000$.'
    explanation: |
      Na poziomie granicy styku obu cieczy ciśnienia w obu ramionach są równe: $\rho_1 h_1 = \rho_2 h_2$, skąd:

      $$
      h_1 = h_2 \cdot \frac{\rho_2}{\rho_1} = 12\ \text{cm} \cdot \frac{1\,000\ \text{kg/m}^3}{750\ \text{kg/m}^3} = 12\ \text{cm} \cdot \frac{4}{3} = 16\ \text{cm}
      $$
  - question: 'Niespłaszczalny (nieściśliwy) kamień jest już całkowicie zanurzony w głębokim jeziorze ze słodką wodą o stałej gęstości. Nurkujący badacz przenosi ten kamień z głębokości $2\ \text{m}$ na głębokość $10\ \text{m}$. Jak zmienia się przy tym wartość siły wyporu $F_w$ działającej na kamień?'
    options:
      - text: 'Rośnie pięciokrotnie, ponieważ pięciokrotnie wzrosło ciśnienie hydrostatyczne wody.'
        feedback: 'Ciśnienie rośnie jednakowo na górnej i na dolnej ściance kamienia – ich **różnica** (a więc siła wyporu) w ogóle się nie zmienia!'
      - text: 'Maleje, ponieważ coraz cięższy słup wody naciska na kamień z góry.'
        feedback: 'Równie mocno wzrósł nacisk wody od dołu! Różnica ciśnień między dołem a górą kamienia zależy tylko od jego wysokości $H$, a nie od głębokości $h_1$.'
      - text: 'Rośnie, ale mniej niż pięciokrotnie, ponieważ trzeba doliczyć stałe ciśnienie atmosferyczne $p_0$.'
        feedback: 'Zarówno $p_0$, jak i głębokość zanurzenia $h_1$ skracają się całkowicie przy odejmowaniu sił na dolnej i górnej powierzchni.'
      - text: 'Pozostaje dokładnie taka sama, ponieważ nie zmieniły się ani gęstość wody $\rho_w$, ani objętość kamienia $V$.'
        correct: true
    explanation: |
      Dla całkowicie zanurzonego nieściśliwego ciała w nieściśliwej cieczy siła wyporu wynosi $F_w = \rho_w V g$. Z głębszym zanurzeniem ciśnienie rośnie o taką samą wartość $\rho_w g \Delta h$ zarówno nad kamieniem, jak i pod nim, więc wypadkowa siła parcia (siła wyporu) pozostaje stała.
  - question: 'Statek towarowy o niezmiennej masie przepływa ze słodkiej wody rzecznej ($\rho_1 = 1\,000\ \text{kg/m}^3$) do bardziej słonej wody morskiej ($\rho_2 = 1\,025\ \text{kg/m}^3$). Jak zmieniają się podczas tego przejścia: wartość siły wyporu $F_w$ działającej na statek oraz objętość zanurzonej części kadłuba $V_{\text{zan}}$?'
    options:
      - text: 'Siła wyporu $F_w$ rośnie, a objętość zanurzona $V_{\text{zan}}$ pozostaje bez zmian.'
        feedback: 'Gdyby $F_w$ wzrosła ponad ciężar statku $Q$, statek przyspieszałby w górę! W stanie pływania po ustaleniu równowagi zawsze zachodzi $F_w = Q$.'
      - text: 'Siła wyporu $F_w$ pozostaje taka sama (nadal równa ciężarowi statku), a objętość zanurzona $V_{\text{zan}}$ maleje (statek wynurza się wyżej).'
        correct: true
      - text: 'Zarówno siła wyporu $F_w$, jak i objętość zanurzona $V_{\text{zan}}$ maleją.'
        feedback: 'Ciężar statku $Q = mg$ nie uległ zmianie, więc aby statek nadal pływał w równowadze, siła wyporu musi pozostać dokładnie równa $Q$.'
      - text: 'Siła wyporu $F_w$ pozostaje taka sama, a objętość zanurzona $V_{\text{zan}}$ rośnie.'
        feedback: 'Ze wzoru $V_{\text{zan}} = \frac{Q}{\rho_c g}$ widać, że większa gęstość cieczy w mianowniku daje **mniejszą** objętość zanurzoną.'
    explanation: |
      Statek pływa swobodnie zarówno w rzece, jak i w morzu, więc w obu miejscach siła wyporu równoważy jego niezmienny ciężar: $F_w = Q = \text{const}$. Ponieważ $F_w = \rho_c V_{\text{zan}} g$, po wpłynięciu do gęstszej wody morskiej ($\rho_2 > \rho_1$) potrzebna objętość wypartej wody $V_{\text{zan}} = \frac{Q}{\rho_c g}$ jest mniejsza – statek podnosi się nieco wyżej nad lustro wody.
  - question: 'Jednorodny klocek z tworzywa o gęstości $\rho = 800\ \text{kg/m}^3$ pływa swobodnie w wodzie o gęstości $\rho_w = 1\,000\ \text{kg/m}^3$. Jaki procent całkowitej objętości klocka **wystaje ponad powierzchnię wody**?'
    options:
      - text: '$80\%$'
        feedback: '$80\%$ to część **zanurzona** pod wodą ($\frac{\rho}{\rho_w} = \frac{800}{1\,000} = 80\%$). Przeczytaj dokładnie pytanie: pytano o część **wystającą ponad** wodę!'
      - text: '$25\%$'
        feedback: 'Policzono $\frac{1\,000 - 800}{800} = 25\%$, dzieląc przez gęstość klocka zamiast przez gęstość wody $\rho_w$.'
      - text: '$20\%$'
        correct: true
      - text: '$10\%$'
        feedback: 'Sprawdź różnicę $100\% - \frac{800}{1\,000} \cdot 100\%$: to $20\%$, a nie $10\%$ (około $10\%$ wystaje nad wodę w przypadku lodu o gęstości $900\ \text{kg/m}^3$).'
    explanation: |
      Z warunku pływania ułamek objętości zanurzonej wynosi $\frac{V_{\text{zan}}}{V} = \frac{\rho}{\rho_w} = \frac{800}{1\,000} = 0{,}80 = 80\%$. Ponad powierzchnię wody wystaje więc pozostała część:

      $$
      \frac{V_{\text{nad}}}{V} = 100\% - 80\% = 20\%
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z hydrostatyki
text: |
  - **Ciśnienie hydrostatyczne i całkowite:** $p_h = \rho g h$ (zależy wyłącznie od $\rho, g, h$, a nie od kształtu naczynia – paradoks hydrostatyczny), natomiast ciśnienie całkowite w otwartym zbiorniku wynosi $p = p_0 + \rho g h$.
  - **Naczynia połączone i U-rurka:** na jednym poziomie wewnątrz **jednej ciągłej cieczy** ciśnienie jest jednakowe; przy dwóch niemieszających się cieczach w otwartej U-rurce prowadzimy linię odniesienia na granicy styku i dostajemy $\rho_1 h_1 = \rho_2 h_2$.
  - **Prawo Pascala i prasa hydrauliczna:** $\frac{F_1}{S_1} = \frac{F_2}{S_2}$, ale objętość i praca pozostają zachowane ($S_1 s_1 = S_2 s_2$ oraz $F_1 s_1 = F_2 s_2$).
  - **Prawo Archimedesa:** siła wyporu wynika z różnicy ciśnień na dolną i górną ściankę ciała i wynosi $F_w = \rho_c V_{\text{zan}} g$ (gęstość **cieczy**, objętość **zanurzonej** części).
  - **Warunki pływania:** ciało jednorodne pływa częściowo zanurzone, gdy $\rho_{\text{ciała}} < \rho_c$, z ułamkiem zanurzenia $\frac{V_{\text{zan}}}{V} = \frac{\rho_{\text{ciała}}}{\rho_c}$; przy przejściu do gęstszej cieczy siła wyporu pływającego ciała pozostaje równa $Q$, a zanurzenie maleje.
```
