---
title: "Drgania: amplituda, okres i częstotliwość"
requirements: ["IV.2"]
minutes: 45
status: szkic
goals:
  - rozpoznasz ruch drgający w codziennych zjawiskach i w technice,
  - precyzyjnie zdefiniujesz położenie równowagi, amplitudę, okres i częstotliwość drgań,
  - zastosujesz w obliczeniach związek między okresem a częstotliwością,
  - zbadasz na modelu 3D, od jakich parametrów zależy okres drgań wahadła.
keywords: [ruch drgający, położenie równowagi, amplituda, okres drgań, częstotliwość, herc, wahadło, oscylator]
---

## Świat, który nieustannie drga

Wyobraź sobie strunę gitary po szarpnięciu, huśtawkę na placu zabaw, wskazówkę metronomu albo gałąź drzewa kołyszącą się na wietrze. Na pierwszy rzut oka to bardzo różne zjawiska, ale wszystkie łączy jedna wspólna cecha: ciało porusza się tam i z powrotem wokół pewnego środkowego punktu.

Taki powtarzalny ruch nazywamy **ruchem drgającym**, a obiekt, który go wykonuje, fizycy nazywają **oscylatorem**. Drgania nie są tylko szkolną ciekawostką. Drgają atomy w każdym ciepłym przedmiocie, drgają kryształy kwarcu odmierzające czas w telefonach i zegarkach, a w silnym wietrze potrafią drgać nawet całe mosty i wieżowce.

## Cztery wielkości, które opisują każde drganie

Zanim przystąpimy do pomiarów, nazwijmy dokładnie cztery pojęcia, bez których nie da się opisać żadnego oscylatora.

Najpierw popatrz na ciężarek na sprężynie, który sam rysuje swój ruch. Wszystkie cztery pojęcia od razu widać na jego wykresie.

```scene
model: fizyka/drgania-wykres
title: Ciężarek rysuje swój ruch
caption: Pisak przy ciężarku kreśli jego położenie na przesuwającym się papierze. Zmieniaj wychylenie i twardość sprężyny, a potem porównaj klamry na wykresie.
height: 460
controls:
  - { id: amplituda, label: Wychylenie (amplituda), type: slider, min: 10, max: 50, step: 5, value: 30, unit: cm }
  - { id: twardosc, label: Twardość sprężyny, type: slider, min: 1, max: 4, step: 1, value: 1, unit: "×" }
steps:
  - title: Ciężarek rysuje wykres
    text: Ciężarek na sprężynie porusza się w górę i w dół. Pisak przy nim rysuje na przesuwającym się papierze, gdzie ciężarek był w każdej chwili. Powstaje **wykres położenia w czasie** – fala na papierze.
    focus: wykres
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: brak, amplituda: 30, twardosc: 1 }
  - title: Położenie równowagi
    text: Przerywana linia to **położenie równowagi** – tu ciężarek wisiałby w spoczynku. Ciężarek drga wokół niej, a wykres wije się nad nią i pod nią.
    focus: rownowaga
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: brak }
  - title: Amplituda
    text: Największe wychylenie od równowagi to **amplituda** A. Na wykresie to wysokość grzbietu nad przerywaną linią – a nie odległość od dołu do góry, która jest dwa razy większa.
    focus: amplituda
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: amplituda }
  - title: Okres
    text: Jedno pełne drganie trwa **okres** T. Na wykresie to odległość między sąsiednimi grzbietami. Papier jedzie o kratkę na pół sekundy, więc cztery kratki to 2 s.
    focus: okres
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: okres }
  - title: Częstotliwość
    text: Twardsza sprężyna drga szybciej. Okres się skraca, grzbiety leżą gęściej, a w każdej sekundzie mieści się więcej drgań. Ta liczba to **częstotliwość** f = 1/T.
    focus: okres
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: obie, twardosc: 4 }
  - title: Większe wychylenie, ten sam okres
    text: Zwiększamy amplitudę. Grzbiety są wyższe, ale leżą tak samo daleko od siebie – okres się nie zmienił. Podobnie zachowuje się wahadło przy małych wychyleniach, co zbadasz niżej.
    focus: wykres
    camera: [0.1, 0.6, 10.2]
    target: [0.2, 0.05, 0]
    state: { klamry: obie, amplituda: 50, twardosc: 1 }
parts:
  - id: ciezarek
    name: Ciężarek
    text: Drgające ciało. Ciągnie je w dół ciężar, a w górę sprężyna – dlatego wraca i mija położenie równowagi.
  - id: sprezyna
    name: Sprężyna
    text: Im twardsza, tym mocniej ciągnie ciężarek z powrotem i tym krótszy okres drgań.
  - id: rownowaga
    name: Położenie równowagi
    text: Miejsce, w którym ciężarek wisiałby w spoczynku. Wychylenia liczymy od niego.
  - id: wykres
    name: Wykres położenia
    text: Każdy punkt to położenie ciężarka w jakiejś chwili. Najnowszy jest przy pisaku, starsze odjeżdżają z papierem w prawo.
  - id: amplituda
    name: Amplituda (A)
    text: Największe wychylenie od położenia równowagi.
  - id: okres
    name: Okres (T)
    text: Czas jednego pełnego drgania – na wykresie odległość między sąsiednimi grzbietami.
```

```steps
title: Jak opisać ruch drgający?
steps:
  - icon: ⚖️
    title: Położenie równowagi
    text: To miejsce, w którym ciało pozostaje w spoczynku, gdy nic go nie porusza. Dla wahadła jest to pionowe zwisanie dokładnie w dół, a dla struny gitary jest to linia prosta przed jej szarpnięciem.
  - icon: 📏
    title: 'Amplituda ($A$)'
    text: 'To największe wychylenie ciała od położenia równowagi. Jeśli huśtawka wychyla się raz na $1{,}5\text{ m}$ w przód, a raz na $1{,}5\text{ m}$ w tył, to jej amplituda wynosi właśnie $1{,}5\text{ m}$, a nie $3\text{ m}$.'
  - icon: ⏱️
    title: 'Okres drgań ($T$)'
    text: 'To czas trwania **jednego pełnego drgania**, czyli powrotu ciała do tego samego położenia i w tym samym kierunku ruchu. Jeśli ciężarek wahadła startuje ze skrajnego prawego punktu, to jedno pełne drganie kończy się dopiero wtedy, gdy poleci w lewo i wróci z powrotem w prawo.'
  - icon: 🔁
    title: 'Częstotliwość ($f$)'
    text: 'To liczba pełnych drgań wykonanych w ciągu jednej sekundy. Jednostką częstotliwości jest **herc** ($\text{Hz}$): częstotliwość $1\text{ Hz}$ oznacza jedno pełne drganie na sekundę, a $440\text{ Hz}$ (dźwięk „a” z kamertonu) oznacza 440 drgań w każdej sekundzie.'
done: Rozumiem wszystkie cztery pojęcia
```

```callout
kind: definicja
title: Związek okresu i częstotliwości
text: |
  Okres $T$ i częstotliwość $f$ są swoimi odwrotnościami:

  $$
  f = \frac{1}{T} \qquad \text{oraz} \qquad T = \frac{1}{f}
  $$

  Im krócej trwa jedno drganie, tym więcej drgań mieści się w jednej sekundzie.
```

```derivation
title: 'Przykład – częstotliwość bicia serca'
intro: 'Dane: serce bije z okresem $T = 0{,}8\ \text{s}$ (jedno uderzenie trwa $0{,}8\ \text{s}$), minuta to $t = 60\ \text{s}$. Szukane: częstotliwość $f$ w hercach i liczba uderzeń na minutę $N$.'
idea: 'Okres mówi, ile trwa **jedno** uderzenie, a częstotliwość – ile uderzeń mieści się w **jednej sekundzie**. To ta sama informacja z dwóch stron: sekundę dzielimy na odcinki długości $T$, więc $f = \frac{1}{T}$. Uderzenia na minutę to uderzenia na sekundę razy $60$.'
parts:
  - label: 'a) częstotliwość w hercach'
    task: 'f = \frac{1}{T}'
    steps:
      - eq: 'f = \frac{1}{0{,}8\ \text{s}}'
        op: 'Dzielimy $1$ przez $0{,}8$'
        why: 'Pytamy, ile odcinków po $0{,}8\ \text{s}$ mieści się w jednej sekundzie: jeden cały i jeszcze ćwierć ($0{,}2\ \text{s}$ to ćwierć z $0{,}8\ \text{s}$), czyli $1{,}25$. Jednostka $\frac{1}{\text{s}}$ to herc: $1\ \text{Hz}$ – jedno uderzenie na sekundę.'
    final: 'f = 1{,}25\ \text{Hz}'
  - label: 'b) uderzenia w ciągu minuty'
    task: 'N = f \cdot t'
    steps:
      - eq: 'N = 1{,}25\ \text{s}^{-1} \cdot 60\ \text{s}'
        op: 'Mnożymy i skracamy sekundy'
        why: 'W każdej sekundzie serce uderza średnio $1{,}25$ raza, a minuta to $60$ takich sekund – uderzeń jest więc $60$ razy więcej. Jednostki się skracają ($\text{s}^{-1} \cdot \text{s} = 1$), bo liczba uderzeń nie ma jednostki.'
    final: 'N = 75'
result: 'Częstotliwość bicia serca wynosi $f = 1{,}25\ \text{Hz}$, co oznacza średnio $1{,}25$ uderzenia w ciągu jednej sekundy, czyli $75$ uderzeń na minutę.'
```

## Od czego zależy okres drgań wahadła?

Każdy oscylator ma swój naturalny rytm. Sprawdźmy doświadczalnie, od czego zależy okres drgań prostego wahadła: od długości nici, od masy ciężarka czy od amplitudy (wychylenia początkowego)? Pamiętaj o podstawowej zasadzie dobrego doświadczenia: zmieniaj zawsze tylko jedną wielkość naraz i porównuj wynik z wahadłem wzorcowym.

```scene
model: fizyka/wahadlo
title: Laboratorium wahadła
caption: Zmieniaj kolejno długość nici, masę ciężarka i wychylenie początkowe. Obserwuj stoper oraz wahadło wzorcowe w tle.
height: 480
controls:
  - { id: dlugosc, label: Długość nici, type: slider, min: 25, max: 140, step: 5, value: 100, unit: cm }
  - { id: masa, label: Masa ciężarka, type: slider, min: 20, max: 250, step: 10, value: 100, unit: g }
  - { id: wychylenie, label: Wychylenie (amplituda), type: slider, min: 5, max: 45, step: 5, value: 10, unit: "°" }
  - { id: wzorzec, label: Wahadło wzorcowe, type: toggle, value: true }
  - { id: tempo, label: Tempo, type: slider, min: 0.25, max: 2, step: 0.25, value: 1, unit: "×" }
steps:
  - title: Dwa identyczne wahadła
    text: 'Przed Tobą wisi badane wahadło o długości $100\text{ cm}$, a za nim półprzezroczyste **wahadło wzorcowe** o dokładnie takich samych parametrach. Oba poruszają się w idealnym rytmie, a okres każdego z nich wynosi około $2{,}01\text{ s}$.'
    state: { dlugosc: 100, masa: 100, wychylenie: 10, wzorzec: true, tempo: 1 }
  - title: Zmieniamy tylko masę
    text: 'Zwiększamy masę ciężarka ponad dwukrotnie, ze $100\text{ g}$ do $250\text{ g}$. Popatrz na oba wahadła: mimo dużo większej masy idą łeb w łeb. Okres wahadła **nie zależy od masy** ciężarka.'
    focus: ciezarek
    state: { dlugosc: 100, masa: 250, wychylenie: 10, wzorzec: true }
  - title: Skracamy nić czterokrotnie
    text: 'Wracamy do masy $100\text{ g}$, ale skracamy nić czterokrotnie, ze $100\text{ cm}$ do $25\text{ cm}$. Wahadło przyspiesza wyraźnie, a jego okres spada z około $2{,}01\text{ s}$ do około $1{,}00\text{ s}$, czyli dokładnie dwukrotnie.'
    focus: nic
    state: { dlugosc: 25, masa: 100, wychylenie: 10, wzorzec: true }
  - title: Małe i duże wychylenie
    text: 'Wracamy do długości $100\text{ cm}$ i zwiększamy wychylenie początkowe z $10^\circ$ do $45^\circ$. Przy małych kątach (poniżej $15^\circ$) okres praktycznie nie zależy od amplitudy, ale przy dużym kącie $45^\circ$ widać już, że badane wahadło zaczyna powoli zostawać w tyle za wzorcem.'
    focus: katomierz
    state: { dlugosc: 100, masa: 100, wychylenie: 45, wzorzec: true }
parts:
  - id: statyw
    name: Statyw
    text: Sztywna podstawa, na której zawieszone jest wahadło.
  - id: nic
    name: Nić
    text: Długość nici (od punktu zawieszenia do środka ciężarka) jest głównym czynnikiem decydującym o okresie drgań wahadła.
  - id: ciezarek
    name: Ciężarek
    text: Choć większa masa oznacza większą siłę grawitacji, jednocześnie trudniej ją rozpędzić (ma większą bezwładność). Oba efekty znoszą się nawzajem, więc okres nie zależy od masy.
  - id: katomierz
    name: Kątomierz
    text: Pokazuje kąt wychylenia od pionu. Największe wychylenie to amplituda drgań.
  - id: stoper
    name: Stoper
    text: Mierzy czas ruchu oraz wylicza średni okres na podstawie pełnych wahnięć.
  - id: wzorzec
    name: Wahadło wzorcowe
    text: Wahadło o stałych parametrach ($100\text{ cm}$, $100\text{ g}$, $10^\circ$). Ułatwia natychmiastowe zauważenie każdej zmiany okresu.
```

```callout
kind: ciekawostka
title: Dlaczego okres zależy od pierwiastka z długości?
text: |
  Dla małych wychyleń okres wahadła opisuje wzór:

  $$
  T = 2\pi\sqrt{\frac{l}{g}}
  $$

  gdzie $l$ to długość nici, a $g \approx 9{,}81\ \text{m/s}^2$ to przyspieszenie ziemskie. Zauważ, że we wzorze w ogóle nie ma masy $m$. Żeby okres wzrósł dwukrotnie, długość nici trzeba zwiększyć aż **czterokrotnie**, bo $\sqrt{4} = 2$.
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Wahadło w zegarze'
prompt: 'Wahadło starego zegara ściennego wykonuje 30 pełnych drgań w ciągu dokładnie jednej minuty. Oblicz okres i częstotliwość tych drgań.'
hint: 'Najpierw zamień minutę na sekundy. Okres to czas podzielony przez liczbę pełnych drgań.'
intro: 'Dane: $n = 30$ pełnych drgań w czasie $t = 1\ \text{min} = 60\ \text{s}$. Szukane: okres $T$ i częstotliwość $f$.'
idea: 'Okres to czas **jednego** drgania: cały czas dzielimy na tyle równych części, ile było drgań. Częstotliwość mówi odwrotnie – ile drgań mieści się w **jednej sekundzie** – więc $f = \frac{1}{T}$.'
parts:
  - label: 'a) okres'
    task: 'T = \frac{t}{n}'
    steps:
      - eq: 'T = \frac{60\ \text{s}}{30}'
        op: 'Dzielimy czas przez liczbę drgań'
        why: 'Czas wpisujemy w sekundach, żeby okres wyszedł od razu w jednostce układu SI. Liczba drgań nie ma jednostki, więc w wyniku zostają sekundy.'
    final: 'T = 2\ \text{s}'
  - label: 'b) częstotliwość'
    task: 'f = \frac{1}{T}'
    steps:
      - eq: 'f = \frac{1}{2\ \text{s}}'
        op: 'Dzielimy $1$ przez $2$'
        why: 'Jedno drganie trwa $2\ \text{s}$, więc w ciągu jednej sekundy mieści się tylko połowa drgania. Jednostka $\frac{1}{\text{s}}$ to herc: $1\ \text{Hz}$ to jedno drganie na sekundę.'
    final: 'f = 0{,}5\ \text{Hz}'
result: 'Okres drgań wahadła wynosi $T = 2\ \text{s}$, a częstotliwość $f = 0{,}5\ \text{Hz}$. Wahadło wykonuje pół pełnego drgania na sekundę (czyli jedno tyknięcie w jedną stronę trwa dokładnie sekundę).'
```

```reveal
title: 'Zadanie 2: Drgania struny i droga punktu'
prompt: 'Środek napiętej struny gitarowej drga z amplitudą $A = 2\text{ mm}$ i częstotliwością $f = 250\text{ Hz}$. Jaką całkowitą drogę przebywa ten punkt w czasie jednego pełnego drgania, a ile trwa to jedno drganie?'
hint: 'W czasie jednego pełnego drgania punkt wychyla się ze środka w jedną stronę (droga $A$), wraca do środka (druga droga $A$), wychyla się w drugą stronę (trzecia droga $A$) i wraca do środka (czwarta droga $A$).'
intro: 'Dane: amplituda $A = 2\ \text{mm}$, częstotliwość $f = 250\ \text{Hz}$. Szukane: droga $s$ w czasie jednego pełnego drgania i czas tego drgania, czyli okres $T$.'
idea: 'Amplituda to największe wychylenie od położenia równowagi – odległość od środka do skraju, a nie od skraju do skraju. Czas jednego drgania to okres, czyli odwrotność częstotliwości.'
parts:
  - label: 'a) droga w czasie jednego drgania'
    task: 's = 4 \cdot A'
    idea: 'W jednym pełnym drganiu punkt pokonuje cztery odcinki długości $A$: ze środka do jednego skraju, z powrotem do środka, do drugiego skraju i znów do środka.'
    steps:
      - eq: 's = 4 \cdot 2\ \text{mm}'
        op: 'Mnożymy'
        why: 'Częsta pułapka to $s = 2A$ – od skraju do skraju. To jednak tylko połowa drgania: punkt musi jeszcze wrócić tą samą drogą.'
    final: 's = 8\ \text{mm}'
  - label: 'b) czas jednego drgania'
    task: 'T = \frac{1}{f}'
    steps:
      - eq: 'T = \frac{1}{250\ \text{Hz}}'
        op: 'Herc zamieniamy na odwrotność sekundy'
        why: '$1\ \text{Hz}$ to jedno drganie na sekundę, czyli $1\ \text{Hz} = \frac{1}{\text{s}}$. Odwrotność herca to więc sekunda. Struna drga $250$ razy na sekundę, więc jedno drganie trwa $250$ razy krócej niż sekunda.'
      - eq: 'T = \frac{1}{250}\ \text{s} = 0{,}004\ \text{s}'
        op: 'Zamieniamy na milisekundy'
        why: '$\frac{1}{250} = \frac{4}{1000}$ (licznik i mianownik razy $4$), czyli $4$ tysięczne sekundy. A tysięczna część sekundy to milisekunda: $1\ \text{s} = 1000\ \text{ms}$.'
    final: 'T = 0{,}004\ \text{s} = 4\ \text{ms}'
result: 'W czasie jednego pełnego drgania punkt pokonuje drogę $s = 8\ \text{mm}$, a jedno drganie trwa $T = 0{,}004\ \text{s}$, czyli $4\ \text{ms}$ (cztery tysięczne sekundy).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ciężarek na sprężynie wykonuje 20 pełnych drgań w czasie $4\text{ s}$. Ile wynosi częstotliwość tych drgań?'
    options:
      - text: '$5\text{ Hz}$'
        correct: true
      - text: '$0{,}2\text{ Hz}$'
        feedback: '$0{,}2\text{ s}$ to okres jednego drgania, a nie częstotliwość. Częstotliwość to liczba drgań na sekundę: $\frac{20}{4\text{ s}} = 5\text{ Hz}$.'
      - text: '$80\text{ Hz}$'
  - question: 'Zegar wahadłowy spieszy się, czyli jego wahadło wykonuje drgania zbyt szybko (ma za krótki okres). Co trzeba zrobić, żeby spowolnić zegar?'
    options:
      - text: wydłużyć wahadło (przesunąć ciężarek niżej)
        correct: true
      - text: założyć cięższy ciężarek na tej samej wysokości
        feedback: Okres wahadła nie zależy od masy ciężarka.
      - text: skrócić wahadło
        feedback: Krótsze wahadło drga jeszcze szybciej, więc zegar spieszyłby się bardziej.
  - question: 'Huśtawka wychyla się maksymalnie o $1{,}2\text{ m}$ w przód i o $1{,}2\text{ m}$ w tył względem pionu. Ile wynosi jej amplituda?'
    options:
      - text: '$1{,}2\text{ m}$'
        correct: true
      - text: '$2{,}4\text{ m}$'
        feedback: '$2{,}4\text{ m}$ to pełna rozpiętość ruchu między skrajnymi punktami. Amplituda to maksymalne wychylenie mierzone od położenia równowagi.'
      - text: '$0{,}6\text{ m}$'
  - question: 'Jeśli okres drgań pewnego oscylatora wynosi $T = 0{,}02\text{ s}$, to jego częstotliwość wynosi:'
    options:
      - text: '$50\text{ Hz}$'
        correct: true
      - text: '$20\text{ Hz}$'
        feedback: 'Częstotliwość to odwrotność okresu: dzielenie $1$ przez $0{,}02\ \text{s}$ daje $50\ \text{Hz}$.'
      - text: '$0{,}5\text{ Hz}$'
```

## Podsumowanie

- **Ruch drgający** to powtarzalny ruch ciała wokół **położenia równowagi**.
- **Amplituda ($A$)** to największe wychylenie od położenia równowagi (a nie odległość między dwoma skrajnymi punktami).
- **Okres ($T$)** to czas jednego pełnego drgania, a **częstotliwość ($f$)** to liczba pełnych drgań w ciągu jednej sekundy; łączy je wzór $f = \frac{1}{T}$.
- Okres wahadła matematycznego przy małych kątach zależy przede wszystkim od **długości nici** i nie zależy od **masy** ciężarka.
