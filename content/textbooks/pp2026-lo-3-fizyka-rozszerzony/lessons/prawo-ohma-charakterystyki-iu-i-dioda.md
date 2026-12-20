---
title: 'Prawo Ohma, charakterystyki I(U) elementów nieliniowych oraz dioda półprzewodnikowa'
requirements: ["VIII.5", "VIII.6", "VIII.14", "VIII.15.c", "VIII.15.d"]
minutes: 50
status: recenzja
goals:
  - zastosujesz prawo Ohma i zinterpretujesz nachylenie liniowej charakterystyki I(U) jako odwrotność oporu elektrycznego,
  - poprawnie wyznaczysz opór statyczny elementu nieliniowego (żarówki, termistora, diody) z wykresu I(U) jako iloraz współrzędnych punktu pracy, unikając pułapki stycznej,
  - wyjaśnisz działanie złącza p–n w kierunku przewodzenia i zaporowym oraz zastosowania diody w prostownikach i układach z diodą LED,
  - 'zaplanujesz i przeanalizujesz dwa doświadczenia: wyznaczanie charakterystyki I(U) żarówki oraz badanie własności prostowniczych diody.'
keywords: [prawo Ohma, charakterystyka prądowo-napięciowa, element nieliniowy, żarówka wolframowa, termistor, dioda półprzewodnikowa, złącze p–n, warstwa zaporowa, prostownik, dioda LED]
---

## Czy każdy element w obwodzie naprawdę słucha prawa Ohma?

Gdy uczymy się o prądzie elektrycznym, wzór $I = \frac{U}{R}$ pojawia się niemal w pierwszym zadaniu – tak często, że łatwo ulec złudzeniu, iż jest to bezwarunkowe prawo przyrody działające zawsze i dla każdego elementu. Podłączmy jednak do regulowanego zasilacza zwykłą żarówkę samochodową $6\ \text{V}$ i zwiększmy napięcie sześciokrotnie: z $1\ \text{V}$ do $6\ \text{V}$. Jeśli spodziewasz się sześciokrotnego wzrostu natężenia prądu, czeka Cię zaskoczenie – prąd rośnie mniej niż trzykrotnie!

A jeśli w miejsce żarówki wepniesz diodę półprzewodnikową, wyniki staną się jeszcze bardziej niezwykłe: przy jednym podłączeniu baterii prąd początkowo w ogóle nie płynie, a po przekroczeniu pewnego progu napięcia rośnie błyskawicznie; po zamianie biegunów baterii amperomierz pokazuje uparte zero. W tej lekcji oddzielimy **definicję oporu** (prawdziwą zawsze) od **prawa Ohma** (prawdziwego tylko dla wybranych elementów w stałej temperaturze) i nauczymy się bezbłędnie czytać nieliniowe charakterystyki $I(U)$ oraz analizować obwody z diodami.

```recap
title: Zanim zaczniesz – odśwież podstawy wykresów, pomiarów i półprzewodników
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie zasadę wpinania mierników, znaczenie nachylenia prostej lub mechanizm przewodnictwa półprzewodników.
tabs:
  - label: Dioda z kursu podstawowego
    text: 'Dioda półprzewodnikowa działa jak zawór jednokierunkowy dla prądu: przewodzi prąd przy podłączeniu anody do bieguna dodatniego (kierunek przewodzenia) i blokuje go po odwróceniu biegunów (kierunek zaporowy).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/dioda-polprzewodnikowa
    linkLabel: Otwórz lekcję o diodzie półprzewodnikowej
  - label: Mierniki w obwodzie
    text: 'Amperomierz mierzy natężenie prądu $I$ płynącego przez badany element i zawsze wpinamy go **szeregowo**. Woltomierz mierzy napięcie $U$ między końcami elementu i zawsze wpinamy go **równolegle**.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-1
    linkLabel: Otwórz lekcję o obwodach i miernikach
  - label: Wykresy i nachylenie prostej
    text: 'Gdy wielkość $y$ jest wprost proporcjonalna do $x$ ($y = a x$), jej wykres jest linią prostą przechodzącą przez początek układu $(0, 0)$, a współczynnik proporcjonalności $a = \frac{\Delta y}{\Delta x}$ to nachylenie prostej.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o wykresach i dopasowaniu prostej
  - label: Opór a temperatura
    text: 'W metalach wzrost temperatury wzmacnia drgania jonów sieci, przez co opór $R$ rośnie. W półprzewodnikach ogrzewanie lawinowo uwalnia nowe pary elektron–dziura, przez co opór $R$ maleje.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/przewodnictwo-opor-wlasciwy-i-zaleznosc-od-temperatury
    linkLabel: Otwórz lekcję o przewodnictwie i oporze właściwym
```

## Prawo Ohma i liniowa charakterystyka I(U)

W poprzedniej lekcji zdefiniowaliśmy opór elektryczny elementu w danym stanie pracy jako iloraz napięcia i natężenia prądu: $R = \frac{U}{I}$. Ta definicja pozwala policzyć opór **każdego** elementu (opornika, żarówki, termistora, diody) w wybranym punkcie pracy. Nie mówi jednak jeszcze nic o tym, czy ten iloraz pozostanie stały, gdy zmienimy napięcie!

Dopiero **prawo Ohma** stwierdza fizyczną prawidłowość: dla jednorodnego przewodnika metalicznego w **stałej temperaturze** natężenie prądu $I$ jest wprost proporcjonalne do przyłożonego napięcia $U$ – innymi słowy, jego opór $R$ jest wielkością **stałą**, niezależną od napięcia ani od kierunku przepływu prądu.

```callout
kind: definicja
title: Prawo Ohma i elementy omowe (liniowe)
text: |
  Jeżeli w przewodniku utrzymywana jest **stała temperatura** (oraz nie zmieniają się inne czynniki zewnętrzne, takie jak oświetlenie czy odkształcenie), natężenie prądu $I$ jest wprost proporcjonalne do napięcia $U$ przyłożonego do jego końców:

  $$
  I = \frac{U}{R} \qquad \text{przy}\quad R = \text{const}
  $$

  Wykres zależności natężenia prądu od napięcia, czyli **charakterystyka prądowo-napięciowa $I(U)$**, ma dla elementu spełniającego prawo Ohma postać **prostej przechodzącej przez początek układu współrzędnych $(0, 0)$** o współczynniku kierunkowym (nachyleniu) równym odwrotności oporu:

  $$
  I(U) = \frac{1}{R}\cdot U \qquad \Longrightarrow \qquad a = \frac{\Delta I}{\Delta U} = \frac{1}{R} \qquad \Longleftrightarrow \qquad R = \frac{1}{a}
  $$

  Zwróć uwagę na bardzo ważny wniosek wizualny: na wykresie $I(U)$ **im bardziej stroma jest prosta, tym MNIEJSZY opór $R$ ma opornik** (ponieważ przy tym samym napięciu płynie przez niego większy prąd!).
```

```recap
title: Współczynnik kierunkowy prostej i jego interpretacja na wykresie I(U)
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie, jak oblicza się nachylenie prostej z wykresu i jak dbać o jednostki współczynnika kierunkowego.
tabs:
  - label: Nachylenie na wykresie fizycznym
    text: 'Nachylenie prostej wyznaczamy zawsze z dwóch odległych punktów leżących na dopasowanej prostej jako $a = \frac{y_2 - y_1}{x_2 - x_1}$ wraz z jednostkami obu osi. Na wykresie $I(U)$ jednostką nachylenia jest $\frac{\text{A}}{\text{V}} = \Omega^{-1}$ (simens, $\text{S}$), więc jego odwrotność ma jednostkę $\Omega$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: Otwórz lekcję o nachyleniu prostej w fizyce
  - label: Równanie prostej y = ax + b
    text: 'W równaniu prostej $y = ax + b$ liczba $a$ decyduje o stromości wykresu, a $b$ o punkcie przecięcia z osią pionową. Dla elementu omowego przy $U = 0$ płynie prąd $I = 0$, więc $b = 0$ i $I = a U$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej
```

## Elementy nieliniowe (nieomowe) i żelazna zasada odczytu oporu

W praktyce bardzo wiele elementów **nie spełnia prawa Ohma**, ponieważ przepływający prąd zmienia ich temperaturę lub koncentrację nośników ładunku, wskutek czego ich opór zmienia się razem z napięciem. Porównaj trzy najważniejsze przypadki:

1. **Żarówka z włóknem wolframowym:** wraz ze wzrostem napięcia rośnie wydzielana moc $P = UI$, więc temperatura wolframu rośnie od pokojowej do ponad $2000\ ^\circ\text{C}$. Opór metalu $R$ wyraźnie **rośnie**, dlatego przy kolejnych przyrostach napięcia natężenie prądu rośnie coraz wolniej. Charakterystyka $I(U)$ jest **symetryczna** względem środka układu (żarówka przewodzi tak samo w obie strony), ale **wygina się w dół (w stronę osi $U$)**.
2. **Termistor NTC (półprzewodnikowy):** prąd rozgrzewa półprzewodnik, co lawinowo uwalnia nowe nośniki ładunku i **zmniejsza** opór $R$. Prąd rośnie więc szybciej niż proporcjonalnie do napięcia – krzywa $I(U)$ jest symetryczna, lecz **wygina się w górę (w stronę osi $I$)**.
3. **Dioda półprzewodnikowa:** charakterystyka $I(U)$ jest zarówno **nieliniowa**, jak i **niesymetryczna** – w kierunku przewodzenia krzywa gwałtownie rośnie dopiero po przekroczeniu napięcia progowego $U_p$, a w kierunku zaporowym niemal przylega do osi poziomej ($I \approx 0$).

Przetestuj różnicę między opornikiem omowym a żarówką $6\ \text{V}$ w interaktywnej pracowni pomiarowej. Zwróć uwagę na mikroskopowe okienko drgań jonów w wolframie podczas zwiększania napięcia!

```scene
experiment: 'Porównaj dwa punkty tej samej charakterystyki. Dla którego elementu proste poprowadzone od początku układu mają to samo nachylenie?'
model: fizyka/charakterystyki-iu
title: Opornik i żarówka – wykres I(U) na żywo
caption: 'Przesuwaj suwak napięcia zasilacza: punkt na wykresie jedzie za nim i zostawia ślad. Amperomierz (A) jest wpięty szeregowo, woltomierz (V) równolegle do badanego elementu. Liczby dla żarówki pochodzą z tabeli w tej lekcji; drgania jonów w okienku są pokazane umownie.'
height: 440
params: { element: opornik }
controls:
  - id: element
    label: Element
    type: choice
    value: opornik
    options:
      - { value: opornik, label: opornik 20 Ω }
      - { value: zarowka, label: żarówka 6 V }
  - { id: napiecie, label: Napięcie zasilacza, type: slider, min: 0, max: 6, step: 0.1, value: 0, unit: V }
  - id: kierunek
    label: Bieguny zasilacza
    type: choice
    value: przewodzenie
    options:
      - { value: przewodzenie, label: zwykłe }
      - { value: zaporowo, label: zamienione }
  - { id: ruch, label: Ruch w okienku, type: toggle, value: true }
steps:
  - title: Układ pomiarowy
    text: 'Zasilacz z pokrętłem, opornik $20\ \Omega$, **amperomierz** wpięty szeregowo i **woltomierz** wpięty równolegle do opornika. Pokrętło stoi na zerze: nie ma napięcia, nie ma prądu, a punkt pomiarowy siedzi w początku układu $(0, 0)$.'
    state: { element: opornik, kierunek: przewodzenie, napiecie: 0 }
  - title: 'Pierwszy pomiar: 1 V'
    text: 'Woltomierz pokazuje $1{,}00\ \text{V}$, amperomierz $0{,}05\ \text{A}$. Na wykresie pojawia się punkt $(1\ \text{V};\ 0{,}05\ \text{A})$, a z ilorazu wychodzi opór: $R = \frac{1\ \text{V}}{0{,}05\ \text{A}} = 20\ \Omega$.'
    state: { element: opornik, kierunek: przewodzenie, napiecie: 1 }
  - title: Prosta przez zero
    text: 'Kręcimy do $5\ \text{V}$. Przy każdym pełnym wolcie zostaje kropka: $0{,}10$, $0{,}15$, $0{,}20$, $0{,}25\ \text{A}$. Pięć razy większe napięcie – pięć razy większy prąd. Kropki leżą na **prostej przez $(0, 0)$**, a opór wynosi cały czas $20\ \Omega$. To jest **prawo Ohma**.'
    state: { element: opornik, kierunek: przewodzenie, napiecie: 5 }
  - title: Zamiana biegunów
    text: 'Zamieniamy bieguny zasilacza. Mierniki pokazują minus: $-5{,}00\ \text{V}$ i $-0{,}25\ \text{A}$. Prąd płynie w drugą stronę, ale jest tak samo duży – prosta przedłuża się przez zero w lewą dolną ćwiartkę.'
    state: { element: opornik, kierunek: zaporowo, napiecie: 5, slad: 5 }
  - title: Żarówka przy 1 V
    text: 'W miejsce opornika wpinamy żarówkę $6\ \text{V}$. Przy $1\ \text{V}$ płynie przez nią już $0{,}12\ \text{A}$, więc jej opór to tylko ok. $8{,}3\ \Omega$. Fioletowa linia to opornik z poprzednich kroków.'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 1, porownaj: opornik }
  - title: Krzywa się spłaszcza
    text: 'Dokręcamy do $6\ \text{V}$. Napięcie wzrosło $6$ razy, a prąd – z $0{,}12\ \text{A}$ do $0{,}32\ \text{A}$ – niecałe $3$ razy. Wykres żarówki wygina się w stronę osi napięcia, a opór rośnie z $8{,}3\ \Omega$ do ok. $18{,}8\ \Omega$.'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 6, porownaj: opornik }
  - title: Żarnik od środka
    text: 'Okienko pokazuje wolfram w powiększeniu. Gorący żarnik ma mocno rozkołysane **jony** (różowe), więc **elektrony** (niebieskie) częściej się z nimi zderzają i trudniej im dryfować. Wróć o dwa kroki: przy $1\ \text{V}$ jony drgały słabiej, a opór był mniejszy.'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 6, porownaj: opornik }
    focus: lupa
  - title: Twoja kolej
    text: 'Ustaw żarówkę na $3\ \text{V}$ i odczytaj prąd z amperomierza. Policz $R = \frac{U}{I}$. Czy wynik leży między $11{,}1\ \Omega$ (przy $2\ \text{V}$) a $15{,}4\ \Omega$ (przy $4\ \text{V}$)? Potem zamień bieguny: czy żarówka przewodzi w drugą stronę?'
    state: { element: zarowka, kierunek: przewodzenie, napiecie: 0, porownaj: opornik }
parts:
  - id: zasilacz
    name: Zasilacz regulowany
    text: 'Źródło napięcia z pokrętłem – tu suwak pod sceną, od $0$ do $6\ \text{V}$. Długa kreska symbolu to biegun „+”, krótka – „−”. Przełącznik „Bieguny zasilacza” zamienia je miejscami.'
  - id: amperomierz
    name: Amperomierz
    text: 'Wpięty **szeregowo**: przepływa przez niego cały prąd badanego elementu. Pokazuje natężenie $I$. Minus oznacza, że prąd płynie w drugą stronę.'
  - id: woltomierz
    name: Woltomierz
    text: 'Wpięty **równolegle**: dotyka obu końców badanego elementu i pokazuje napięcie $U$ na nim. To napięcie odkładamy na osi poziomej.'
  - id: element
    name: Badany element
    text: 'Opornik $20\ \Omega$ albo żarówka $6\ \text{V}$ z cienkim drucikiem z wolframu. Żarówka świeci tym jaśniej, im większa jest moc $U \cdot I$.'
  - id: wykres
    name: Charakterystyka I(U)
    text: 'Napięcie w poziomie, natężenie w pionie. Prawa połowa to zwykłe podłączenie, lewa – bieguny zamienione. Kropki to pomiary przy pełnych woltach, jak w tabelach w lekcji.'
  - id: lupa
    name: Metal od środka
    text: 'Kawałek metalu w ogromnym powiększeniu: różowe **jony** drgają w miejscu, niebieskie **elektrony** dryfują między nimi. W oporniku temperatura prawie się nie zmienia, więc drgania są stałe. W żarniku rosną razem z temperaturą. Siła drgań jest pokazana umownie.'
  - id: odczyt
    name: Opór z pomiaru
    text: 'Opór policzony z odczytów obu mierników: $R = \frac{U}{I}$. Dla opornika zawsze $20\ \Omega$, dla żarówki rośnie razem z napięciem.'
```

**Sprawdź na modelu.** Wybierz dwa niezerowe napięcia. Porównaj ilorazy U/I dla opornika, a potem powtórz próbę dla żarówki. Kiedy wystarczy jeden pomiar, by przewidzieć drugi?

```callout
kind: zapamietaj
title: Żelazna zasada odczytu oporu z nieliniowej charakterystyki I(U)
text: |
  Aby wyznaczyć opór elektryczny elementu nieliniowego (żarówki, termistora, diody) w wybranym punkcie pracy $(U_0, I_0)$ na wykresie $I(U)$, **ZAWSZE obliczaj wprost iloraz współrzędnych tego punktu**:

  $$
  R(U_0) = \frac{U_0}{I_0}
  $$

  **NIGDY nie wyznaczaj oporu statycznego elementu nieliniowego z nachylenia stycznej do krzywej!**
  Geometrycznie $\frac{U_0}{I_0}$ jest odwrotnością nachylenia **siecznej** łączącej początek układu $(0, 0)$ z punktem $(U_0, I_0)$. Odwrotność nachylenia stycznej $\frac{\Delta U}{\Delta I}$ to zupełnie inna wielkość (tzw. opór dynamiczny) i dla krzywej żarówki daje wynik znacznie zawyżony!
```

### Pracownia doświadczalna 1: Charakterystyka I(U) żarówki

```callout
kind: doswiadczenie
title: 'Doświadczenie 1: Wyznaczanie charakterystyki I(U) żarówki wolframowej 6 V'
text: |
  - **Cel:** zbadanie zależności natężenia prądu $I$ od napięcia $U$ dla żarówki z włóknem wolframowym oraz wykazanie, że jej opór rośnie wraz z temperaturą.
  - **Układ pomiarowy:** zasilacz prądu stałego z płynną regulacją napięcia $0\text{–}6\ \text{V}$ (lub bateria $6\ \text{V}$ z potencjometrem suwakowym jako dzielnikiem napięcia), żarówka miniaturowa $6\ \text{V}$, amperomierz cyfrowy (rozdzielczość $0{,}01\ \text{A}$, wpięty **szeregowo** z żarówką), woltomierz cyfrowy (rozdzielczość $0{,}01\ \text{V}$, wpięty **równolegle** do zacisków żarówki), wyłącznik i przewody połączeniowe.
  - **Zmienne:** niezależna – napięcie $U$ na zaciskach żarówki; zależna – natężenie prądu $I$ w obwodzie; kontrolowana – badany egzemplarz żarówki i warunki chłodzenia otoczenia.
  - **Przebieg i BHP:** przed włączeniem zasilania ustaw pokrętło napięcia na $0\ \text{V}$ i sprawdź poprawność wpięcia mierników (nigdy nie wpinaj amperomierza równolegle do źródła – grozi to zwarciem i przepaleniem bezpiecznika!). Zwiększaj napięcie co $1{,}0\ \text{V}$ od $0\ \text{V}$ do $6{,}0\ \text{V}$; po każdej zmianie odczekaj $2\text{–}3\ \text{s}$, aż temperatura żarnika i wskazania mierników się ustabilizują, i zanotuj parę $(U, I)$. Na końcu powtórz 2–3 pomiary po zamianie biegunów zasilacza.
  - **Przykładowa tabela pomiarowa i opracowanie wyników:**

  | $U\ [\text{V}]$ | $0{,}00$ | $1{,}00$ | $2{,}00$ | $3{,}00$ | $4{,}00$ | $5{,}00$ | $6{,}00$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $I\ [\text{A}]$ | $0{,}00$ | $0{,}12$ | $0{,}18$ | $0{,}22$ | $0{,}26$ | $0{,}29$ | $0{,}32$ |
  | $R = U/I\ [\Omega]$ | – | $8{,}3$ | $11{,}1$ | $13{,}6$ | $15{,}4$ | $17{,}2$ | $18{,}8$ |

  - **Wniosek:** punkty pomiarowe na wykresie $I(U)$ nie układają się wzdłuż prostej – krzywa zakrzywia się ku osi napięcia $U$. Opór żarnika rośnie ponad dwukrotnie (z $8{,}3\ \Omega$ do $18{,}8\ \Omega$), ponieważ rosnąca moc $P = UI$ nagrzewa wolfram do coraz wyższej temperatury. Żarówka nie spełnia prawa Ohma.
```

### Przykład 1: Odczyt oporu i mocy żarówki z nieliniowej charakterystyki I(U)

```derivation
prediction:
  question: 'Z którego odcinka na wykresie $I(U)$ odczytasz odwrotność oporu statycznego w punkcie B?'
  choices:
    - label: 'Od początku układu do B'
      correct: true
      feedback: 'Nachylenie tej prostej to $I_B/U_B=1/R_B$. Przy odczycie oporu pamiętaj o odwróceniu stosunku.'
    - label: 'Ze stycznej w B'
      correct: false
      feedback: 'Styczna opisuje małą zmianę prądu po zmianie napięcia. Opór statyczny w B bierze się z pełnych wartości obu współrzędnych.'
title: 'Przykład 1: Opór statyczny i moc żarówki w dwóch punktach krzywej I(U) – uwaga na pułapkę stycznej!'
intro: 'Z tabeli pomiarowej z Doświadczenia 1 odczytujemy dwa punkty pracy żarówki $6\ \text{V}$: punkt A ($U_1 = 2{,}00\ \text{V}$, $I_1 = 0{,}18\ \text{A}$) oraz punkt B ($U_2 = 6{,}00\ \text{V}$, $I_2 = 0{,}32\ \text{A}$). Oblicz opór elektryczny i moc żarówki w obu punktach, a następnie sprawdź, jaki błędny wynik dałoby użycie ilorazu przyrostów $\frac{\Delta U}{\Delta I}$.'
task: '\begin{gathered}A(2{,}00\ \text{V};\; 0{,}18\ \text{A}),\quad B(6{,}00\ \text{V};\; 0{,}32\ \text{A}) \\ \implies R_1,\; P_1,\; R_2,\; P_2 =\;?\end{gathered}'
idea: 'Dla elementu nieliniowego opór w każdym punkcie pracy obliczamy wyłącznie ze wzoru definicyjnego $R = \frac{U}{I}$, a moc ze wzoru $P = U \cdot I$. Na koniec porównamy wynik w punkcie B z odwrotnością nachylenia siecznej AB, aby zobaczyć skalę błędu przy stosowaniu przyrostów.'
steps:
  - label: 'Opór i moc w punkcie A (żarówka ledwo żarzy)'
    eq: 'R_1 = \frac{U_1}{I_1}, \qquad P_1 = U_1 \cdot I_1'
    op: 'Podstawiamy $U_1 = 2{,}00\ \text{V}$ oraz $I_1 = 0{,}18\ \text{A}$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\text{A}} = \Omega$ oraz $\text{V}\cdot\text{A} = \text{W}$.'
  - eq: '\begin{gathered}R_1 = \frac{2{,}00\ \text{V}}{0{,}18\ \text{A}} \approx 11{,}1\ \Omega \\ P_1 = 2{,}00\ \text{V} \cdot 0{,}18\ \text{A} = 0{,}36\ \text{W}\end{gathered}'
    op: 'Powtarzamy te same dwa wzory dla punktu B: $U_2 = 6{,}00\ \text{V}$, $I_2 = 0{,}32\ \text{A}$'
    why: 'Przy wyższym napięciu wydzielana moc jest znacznie większa, więc włókno wolframowe osiąga znacznie wyższą temperaturę.'
  - eq: '\begin{gathered}R_2 = \frac{6{,}00\ \text{V}}{0{,}32\ \text{A}} = 18{,}75\ \Omega \approx 18{,}8\ \Omega \\ P_2 = 6{,}00\ \text{V} \cdot 0{,}32\ \text{A} = 1{,}92\ \text{W}\end{gathered}'
    op: 'Dla przestrogi obliczamy błędny iloraz przyrostów $\frac{\Delta U}{\Delta I} = \frac{U_2 - U_1}{I_2 - I_1}$ między punktami A i B'
    why: 'Sprawdzamy, o ile odwrotność nachylenia odcinka AB różni się od rzeczywistego oporu statycznego żarówki w punkcie B.'
  - eq: '\frac{\Delta U}{\Delta I} = \frac{6{,}00\ \text{V} - 2{,}00\ \text{V}}{0{,}32\ \text{A} - 0{,}18\ \text{A}} = \frac{4{,}00\ \text{V}}{0{,}14\ \text{A}} \approx 28{,}6\ \Omega'
    op: 'Porównujemy $28{,}6\ \Omega$ z rzeczywistym oporem $R_2 = 18{,}8\ \Omega$ i zapisujemy właściwe wyniki'
    why: 'Błąd wynikający z użycia przyrostów przekracza $50\%$! Opór statyczny to ZAWSZE $U/I$, nigdy $\Delta U/\Delta I$.'
final: '\begin{gathered}R_1 \approx 11{,}1\ \Omega,\; P_1 = 0{,}36\ \text{W} \\ R_2 \approx 18{,}8\ \Omega,\; P_2 = 1{,}92\ \text{W}\end{gathered}'
result: 'Między $2{,}00\ \text{V}$ a $6{,}00\ \text{V}$ moc żarówki wzrosła ponad pięciokrotnie (z $0{,}36\ \text{W}$ do $1{,}92\ \text{W}$), a opór jej wolframowego włókna wzrósł z $11{,}1\ \Omega$ do $18{,}8\ \Omega$.'
```

## Dioda półprzewodnikowa: złącze p–n, prostownik i LED

Wiemy już z poprzedniej lekcji, że w czystym krysztale krzemu na każdy swobodny elektron przypada dokładnie jedna dodatnia dziura. Prawdziwa rewolucja w elektronice zaczęła się jednak w momencie, gdy fizycy nauczyli się **domieszkować** krzem, tworząc dwa odmienne typy półprzewodników:
- **półprzewodnik typu n (ang. *negative*):** krzem z niewielką domieszką pierwiastka o 5 elektronach walencyjnych (np. fosforu lub arsenu) – piąty elektron łatwo odrywa się od atomu, więc nośnikami większościowymi stają się **swobodne elektrony**,
- **półprzewodnik typu p (ang. *positive*):** krzem z domieszką pierwiastka o 3 elektronach walencyjnych (np. boru lub galu) – w sieci brakuje jednego elektronu na wiązanie, więc nośnikami większościowymi stają się **dziury** (zachowujące się jak dodatnie ładunki).

```recap
title: Nośniki w półprzewodnikach i symbol diody
prompt: Rozwiń kartę, jeśli chcesz szybko przypomnieć sobie, czym jest dziura elektronowa albo jak rozpoznać anodę i katodę na schemacie.
tabs:
  - label: Pary elektron–dziura
    text: 'Dziura elektronowa to wolne miejsce po elektronie w wiązaniu kowalencyjnym kryształu. Przeskakiwanie sąsiednich elektronów w tę lukę daje efekt wędrówki dodatniego ładunku $+e$ zgodnie ze zwrotem pola elektrycznego.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/przewodnictwo-opor-wlasciwy-i-zaleznosc-od-temperatury
    linkLabel: Otwórz lekcję o przewodnictwie półprzewodników
  - label: Anoda, katoda i symbol diody
    text: 'Symbol diody to trójkąt (strzałka) dotykający wierzchołkiem poprzecznej kreski. Podstawa trójkąta to **anoda** (obszar p), a kreska to **katoda** (obszar n). Strzałka wskazuje umowny kierunek przewodzenia prądu (od $+$ do $-$).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/dioda-polprzewodnikowa
    linkLabel: Otwórz lekcję podstawową o diodzie
```

### Jak działa złącze p–n?

Gdy obszary typu p i typu n stykają się ze sobą w jednym krysztale, powstaje **złącze p–n**. Na samej granicy elektrony z obszaru n dyfundują na chwilę w stronę obszaru p i wypełniają dziury (zachodzi rekombinacja). W efekcie po obu stronach granicy powstaje cienki pas pozbawiony swobodnych nośników – **warstwa zaporowa** z wewnętrznym polem elektrycznym, które powstrzymuje dalszą dyfuzję. Teraz podłączamy zewnętrzną baterię na dwa sposoby:

1. **Polaryzacja w kierunku przewodzenia** (anoda p do bieguna „$+$”, katoda n do bieguna „$-$”): pole zewnętrzne baterii popycha dziury z obszaru p oraz elektrony z obszaru n **ku granicy**. Warstwa zaporowa zwęża się, a gdy napięcie przekroczy tzw. **napięcie progowe (przewodzenia) $U_p$**, bariera znika i przez złącze płynie duży prąd!
   - Dla zwykłej diody krzemowej prostowniczej: $U_p \approx 0{,}6\text{–}0{,}7\ \text{V}$.
   - Dla diody elektroluminescencyjnej (**LED**): $U_p \approx 1{,}8\text{–}3{,}2\ \text{V}$ (im krótsza fala emitowanego światła – np. niebieska lub biała zamiast czerwonej – tym większa energia pojedynczego fotonu i tym wyższe napięcie progowe $U_p$!).
2. **Polaryzacja w kierunku zaporowym** (anoda p do bieguna „$-$”, katoda n do bieguna „$+$”): bateria **odciąga** dziury oraz elektrony od granicy ku końcom kryształu. Warstwa zaporowa poszerza się i działa jak izolator – prąd praktycznie nie płynie ($I \approx 0$), a niemal całe napięcie źródła odkłada się na złączu diody (uwaga: po przekroczeniu dopuszczalnego napięcia wstecznego może nastąpić przebicie i zniszczenie diody).

Prześledź ruch nośników i zmianę szerokości warstwy zaporowej w interaktywnym modelu obwodu z diodą LED.

```scene
experiment: 'Wybierz czerwoną diodę. Porównaj wskazanie amperomierza i świecenie diody w kierunku przewodzenia i w kierunku zaporowym. Co zmieniło się po odwróceniu diody, choć bateria jest ta sama?'
model: fizyka/dioda-i-prostownik
title: Dioda w obwodzie
caption: 'Bateria 4,5 V, opornik ochronny 220 Ω, dioda LED i amperomierz. Kliknij diodę, żeby ją odwrócić. Okienko pokazuje złącze p–n w umownym powiększeniu.'
height: 470
params: { tryb: kierunek }
controls:
  - id: kierunek
    label: Kierunek diody
    type: choice
    value: przewodzenie
    options:
      - { value: przewodzenie, label: przewodzenia }
      - { value: zaporowo, label: zaporowy }
  - id: led
    label: Dioda
    type: choice
    value: czerwona
    options:
      - { value: czerwona, label: czerwona }
      - { value: niebieska, label: niebieska }
steps:
  - title: Dioda świeci
    text: 'Anoda diody (dłuższa nóżka) jest od strony bieguna „+” baterii, a katoda – od strony „−”. Dioda świeci, a amperomierz pokazuje $11{,}4\ \text{mA}$. To **kierunek przewodzenia**.'
    focus: dioda
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Spotkania na granicy
    text: 'W okienku dziury z obszaru p i elektrony z obszaru n płyną ku granicy. Tam spotykają się parami: elektron wpada w dziurę i oba nośniki znikają. Na ich miejsce z obwodu dopływają nowe – płynie prąd.'
    focus: zlacze
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Skąd światło?
    text: 'Elektron, który wpada w dziurę, oddaje porcję energii. W diodzie świecącej ta energia wylatuje jako **foton** – stąd błyski przy granicy. Barwa światła zależy od materiału diody.'
    focus: obszar-n
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Odwracamy diodę
    text: 'Teraz anoda łączy się z biegunem „−”. Bateria odciąga dziury i elektrony **od** granicy. Przy złączu zostaje pas bez swobodnych nośników – **warstwa zaporowa**. Prąd nie płynie: $0{,}0\ \text{mA}$, a całe napięcie baterii jest na diodzie.'
    focus: warstwa-zaporowa
    state: { tryb: kierunek, kierunek: zaporowo, led: czerwona, zlacze: true }
  - title: Niebieska dioda
    text: 'Dioda niebieska potrzebuje do świecenia około $3{,}0\ \text{V}$, a czerwona około $2{,}0\ \text{V}$. Niebieskie fotony niosą więcej energii, więc każdy elektron musi jej dostać więcej. Przy tej samej baterii prąd jest mniejszy: $6{,}8\ \text{mA}$.'
    focus: dioda
    state: { tryb: kierunek, kierunek: przewodzenie, led: niebieska, zlacze: true }
  - title: Twoja kolej
    text: 'Odwracaj diodę kliknięciem i obserwuj amperomierz i okienko złącza. W którym kierunku warstwa zaporowa się poszerza?'
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
parts:
  - id: bateria
    name: Bateria
    text: 'Płaska bateria $4{,}5\ \text{V}$. Biegun „+” jest u góry.'
  - id: opornik
    name: Opornik ochronny
    text: 'Ogranicza prąd diody. Bez niego prąd w kierunku przewodzenia rośnie tak szybko, że dioda się przepala.'
  - id: dioda
    name: Dioda LED
    text: 'Dłuższa nóżka to anoda (A), krótsza – katoda (K). Obok symbol diody: trójkąt wskazuje kierunek przewodzenia, kreska oznacza katodę.'
  - id: amperomierz
    name: Amperomierz
    text: 'Pokazuje prąd w miliamperach. W kierunku zaporowym – zero.'
  - id: zlacze
    name: Złącze p–n
    text: 'Granica między obszarem typu p a obszarem typu n. To tu rozstrzyga się, czy prąd popłynie.'
  - id: obszar-p
    name: Obszar typu p
    text: 'Krzem z domieszką, która daje nadmiar dziur. Od tej strony jest anoda.'
  - id: obszar-n
    name: Obszar typu n
    text: 'Krzem z domieszką, która daje nadmiar swobodnych elektronów. Od tej strony jest katoda.'
  - id: warstwa-zaporowa
    name: Warstwa zaporowa
    text: 'Pas przy złączu bez swobodnych nośników. W kierunku zaporowym poszerza się i nie przepuszcza prądu.'
```

### Najważniejsze zastosowania diod: prostowniki i diody LED

Jednokierunkowe przewodnictwo diody sprawia, że jest ona niezastąpionym elementem niemal każdego zasilacza i urządzenia elektronicznego:
- **Prostownik jednopołówkowy (1 dioda):** wpięty szeregowo w obwód prądu przemiennego (AC) przepuszcza tylko dodatnie połówki sinusoidy, a ujemne blokuje. Prąd przez odbiornik płynie zawsze w tę samą stronę (jest jednokierunkowy, choć pulsujący z przerwami).
- **Prostownik dwupołówkowy – mostek Graetza (4 diody):** sprytny układ czterech diod w rombie kieruje do odbiornika **obie połówki** prądu przemiennego zawsze w tym samym kierunku! Dodanie kondensatora wygładzającego (filtrującego) równolegle do odbiornika zamienia taki pulsujący prąd w niemal stałe napięcie zasilające ładowarkę smartfona lub komputer.
- **Dioda elektroluminescencyjna (LED):** podczas rekombinacji elektronów z dziurami w złączu energia jest bezpośrednio wypromieniowywana jako światło (elektroluminescencja), bez rozgrzewania drutu do $2500\ ^\circ\text{C}$. Dlatego diody LED zużywają $8\text{–}10$ razy mniej energii elektrycznej niż tradycyjne żarówki o tej samej jasności.

```callout
kind: uwaga
title: Dlaczego diodę LED ZAWSZE łączymy szeregowo z opornikiem ochronnym?
text: |
  Powyżej napięcia progowego $U_{\text{LED}}$ charakterystyka $I(U)$ diody rośnie **niemal pionowo**. Dzięki temu w obliczeniach obwodów z przewodzącą diodą rzeczywistą (dla $U_z > U_p$) stosujemy **model stałego spadku napięcia przewodzenia**: przyjmujemy, że na przewodzącej diodzie odkłada się w przybliżeniu stałe napięcie równe jej napięciu progowemu ($U_D \approx U_p$, np. $0{,}7\ \text{V}$ dla diody krzemowej lub $U_{\text{LED}}$ dla diody świecącej), natomiast poniżej progu oraz w kierunku zaporowym prąd wynosi zero ($I = 0$).

  Z tego samego powodu nawet niewielkie przekroczenie napięcia progowego bez dodatkowego oporu (np. podłączenie czerwonej diody LED o $U_{\text{LED}} = 2{,}0\ \text{V}$ bezpośrednio do baterii $4{,}5\ \text{V}$ lub $9\ \text{V}$) wywołuje ogromny prąd, który w ułamku sekundy niszczy złącze! Opornik ochronny wpięty **szeregowo** z diodą przejmuje nadwyżkę napięcia $U_R = U_z - U_{\text{LED}}$ i bezpiecznie ustala natężenie prądu na wartości znamionowej (zwykle $10\text{–}20\ \text{mA}$):

  $$
  R = \frac{U_z - U_{\text{LED}}}{I}
  $$
```

### Pracownia doświadczalna 2: Badanie diody w obwodzie DC i AC

```callout
kind: doswiadczenie
title: 'Doświadczenie 2: Badanie diody prostowniczej i diody LED w obwodzie prądu stałego i przemiennego'
text: |
  - **Cel:** doświadczalne sprawdzenie jednostronnego przewodnictwa diody, wyznaczenie jej napięcia progowego w kierunku przewodzenia oraz obserwacja działania prostownika jednopołówkowego.
  - **Układ pomiarowy:** zasilacz laboratoryjny DC ($0\text{–}9\ \text{V}$) oraz źródło niskiego napięcia przemiennego AC (np. $6\ \text{V}$, $50\ \text{Hz}$ lub generator niskiej częstotliwości $2\ \text{Hz}$), dioda prostownicza krzemowa (np. 1N4007), dioda LED czerwona i niebieska, opornik ochronny $R = 330\ \Omega$ ($0{,}5\ \text{W}$), miliamperomierz cyfrowy (rozdzielczość $0{,}1\ \text{mA}$, wpięty szeregowo) i woltomierz cyfrowy (rozdzielczość $0{,}01\ \text{V}$, wpięty równolegle do diody), opcjonalnie oscyloskop szkolny.
  - **Zmienne:** niezależne – kierunek włączenia diody (polaryzacja przewodzenia lub zaporowa), napięcie zasilacza oraz rodzaj badanego złącza (krzem, czerwona LED, niebieska LED); zależne – natężenie prądu $I$ w obwodzie oraz spadek napięcia na diodzie $U_D$; kontrolowane – stały opór ochronny $R = 330\ \Omega$ oraz temperatura otoczenia.
  - **Przebieg i BHP:** nigdy nie podłączaj diody LED ani krzemowej bezpośrednio do zasilacza bez opornika ograniczającego prąd! W części DC połącz szeregowo zasilacz, opornik ochronny $330\ \Omega$, badaną diodę i miliamperomierz; woltomierz wepnij równolegle do samej diody. Zwiększaj płynnie napięcie zasilacza od $0\ \text{V}$ i notuj pary $(U_D, I)$ dla każdej z trzech diod. Następnie odwróć diodę (polaryzacja zaporowa) i odczytaj wskazania mierników. W części AC zasil układ napięciem zmiennym $2\ \text{Hz}$ (obserwacja błysków LED), a przy $50\ \text{Hz}$ podłącz sondę oscyloskopu równolegle do opornika ochronnego.
  - **Opracowanie wyników i wniosek:** sporządzamy wykresy $I(U_D)$ dla badanych diod i odczytujemy napięcia progowe $U_p$, powyżej których prąd zaczyna gwałtownie rosnąć (ok. $0{,}6\text{–}0{,}7\ \text{V}$ dla krzemu, ok. $1{,}9\text{–}2{,}0\ \text{V}$ dla czerwonej LED, ok. $3{,}0\ \text{V}$ dla niebieskiej LED). W polaryzacji zaporowej miliamperomierz wskazuje $0{,}0\ \text{mA}$, a woltomierz pełne napięcie zasilacza. Przy zasilaniu AC na oporniku odkładają się wyłącznie dodatnie połówki sinusoidy – dioda działa jak zawór jednokierunkowy i prostownik jednopołówkowy.
```

### Przykład 2: Dobór opornika ochronnego dla diody LED

```derivation
title: 'Przykład 2: Obliczenie opornika ograniczającego prąd dla diody LED zasilanej z baterii 9 V'
intro: 'Dioda LED o napięciu przewodzenia $U_{\text{LED}} = 2{,}2\ \text{V}$ i maksymalnym zalecanym prądzie roboczym $I = 20\ \text{mA}$ ma zostać podłączona do baterii o napięciu $U_z = 9{,}0\ \text{V}$ (opór wewnętrzny baterii pomijamy). Oblicz minimalny opór opornika ochronnego $R$, który należy włączyć szeregowo z diodą, oraz moc $P_R$ wydzielaną na tym oporniku.'
task: 'U_z = 9{,}0\ \text{V},\; U_{\text{LED}} = 2{,}2\ \text{V},\; I = 20\ \text{mA} \implies R,\; P_R =\;?'
idea: 'W połączeniu szeregowym przez diodę i opornik płynie ten sam prąd $I$, a suma napięć na obu elementach równa się napięciu baterii: $U_z = U_{\text{LED}} + U_R$. Wyznaczamy spadek napięcia na oporniku $U_R$, następnie z prawa Ohma obliczamy $R = \frac{U_R}{I}$ oraz moc $P_R = U_R \cdot I$.'
steps:
  - label: 'Napięcie na oporniku ochronnym i wzór na jego opór'
    eq: 'U_R = U_z - U_{\text{LED}}, \qquad R = \frac{U_R}{I} = \frac{U_z - U_{\text{LED}}}{I}'
    op: 'Zamieniamy natężenie prądu na ampery ($I = 20\ \text{mA} = 0{,}020\ \text{A}$) i podstawiamy dane'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\text{A}} = \Omega$. Bez zamiany miliamperów na ampery wynik byłby zaniżony $1000$ razy!'
  - eq: '\begin{gathered}R = \frac{9{,}0\ \text{V} - 2{,}2\ \text{V}}{0{,}020\ \text{A}} \\ = \frac{6{,}8\ \text{V}}{0{,}020\ \text{A}}\end{gathered}'
    op: 'Dzielimy $6{,}8$ przez $0{,}020$ (czyli mnożymy $6{,}8$ przez $50$)'
    why: 'Ponieważ $\frac{1}{0{,}020} = 50$, otrzymujemy $6{,}8 \cdot 50 = 340\ \Omega$.'
  - eq: 'R = 340\ \Omega'
    op: 'Obliczamy moc wydzielaną w postaci ciepła na oporniku ze wzoru $P_R = U_R \cdot I$'
    why: 'Kontrola jednostek: $\text{V}\cdot\text{A} = \text{W}$. Pozwala to sprawdzić, czy standardowy rezystor $0{,}25\ \text{W}$ nie ulegnie przegrzaniu.'
  - eq: 'P_R = 6{,}8\ \text{V} \cdot 0{,}020\ \text{A} = 0{,}136\ \text{W}'
    op: 'Zaokrąglamy moc do dwóch cyfr znaczących i zapisujemy pełną odpowiedź'
    why: 'Otrzymana moc $0{,}14\ \text{W}$ jest bezpiecznie mniejsza od typowej mocy dopuszczalnej rezystora $0{,}25\ \text{W}$.'
final: 'R = 340\ \Omega, \qquad P_R \approx 0{,}14\ \text{W}'
result: 'Należy zastosować opornik co najmniej $340\ \Omega$ (w praktyce wybiera się najbliższą większą wartość z szeregu standardowego, np. $360\ \Omega$ lub $390\ \Omega$) o mocy dopuszczalnej co najmniej $0{,}25\ \text{W}$.'
```

### Przykład 3: Obwód z idealną diodą przy obu polaryzacjach baterii

W zadaniach maturalnych bardzo często pojawia się tzw. **dioda idealna**: w kierunku przewodzenia jej napięcie progowe i opór wynoszą zero (zachowuje się jak zwarty przewód), a w kierunku zaporowym jej opór jest nieskończony (zachowuje się jak otwarty wyłącznik – przerwa w gałęzi). Przeanalizujmy obwód z taką diodą przy obu sposobach podłączenia źródła.

```derivation
title: 'Przykład 3: Prąd w obwodzie z idealną diodą i dwoma opornikami przy obu polaryzacjach'
intro: 'Dwa oporniki $R_1 = 30\ \Omega$ oraz $R_2 = 60\ \Omega$ połączono równolegle i podłączono do idealnego źródła o napięciu $U = 12\ \text{V}$. W gałęzi opornika $R_2$ wpięto szeregowo **idealną diodę** ($U_p = 0\ \text{V}$). Oblicz natężenie prądu płynącego przez źródło: a) gdy dioda jest spolaryzowana w kierunku przewodzenia, b) po zamianie biegunów źródła (polaryzacja zaporowa diody).'
parts:
  - label: 'a) Polaryzacja w kierunku przewodzenia (dioda przewodzi jak zwarty przewód)'
    task: 'U = 12\ \text{V},\; R_1 = 30\ \Omega,\; R_2 = 60\ \Omega,\; \text{dioda przewodzi} \implies I_{\text{I}} =\;?'
    idea: 'Ponieważ idealna dioda w kierunku przewodzenia nie stawia oporu, obie gałęzie (z $R_1$ oraz z $R_2$) znajdują się pod pełnym napięciem $U = 12\ \text{V}$. Obliczamy prąd w każdej gałęzi z prawa Ohma i dodajemy je.'
    steps:
      - eq: 'I_1 = \frac{U}{R_1}, \qquad I_2 = \frac{U}{R_2}, \qquad I_{\text{I}} = I_1 + I_2'
        op: 'Podstawiamy $U = 12\ \text{V}$, $R_1 = 30\ \Omega$ oraz $R_2 = 60\ \Omega$'
        why: 'W połączeniu równoległym na każdej gałęzi panuje to samo napięcie $U$, a prąd źródła jest sumą prądów gałęziowych.'
      - eq: '\begin{gathered}I_1 = \frac{12\ \text{V}}{30\ \Omega} = 0{,}40\ \text{A} \\ I_2 = \frac{12\ \text{V}}{60\ \Omega} = 0{,}20\ \text{A}\end{gathered}'
        op: 'Dodajemy prądy obu gałęzi: $I_{\text{I}} = 0{,}40\ \text{A} + 0{,}20\ \text{A}$'
        why: 'Kontrola jednostek i rzędu wielkości: prąd całkowity jest większy niż prąd w każdej z gałęzi osobno.'
    final: 'I_{\text{I}} = 0{,}60\ \text{A}'
  - label: 'b) Po zamianie biegunów źródła (dioda spolaryzowana zaporowo)'
    task: 'U = 12\ \text{V},\; R_1 = 30\ \Omega,\; R_2 = 60\ \Omega,\; \text{dioda blokuje} \implies I_{\text{II}} =\;?'
    idea: 'Po odwróceniu biegunów baterii idealna dioda przerywa gałąź z opornikiem $R_2$ ($I_2 = 0$). Cały prąd płynie wyłącznie przez pierwszą gałąź z opornikiem $R_1$ (w stronę przeciwną niż poprzednio).'
    steps:
      - eq: 'I_2 = 0\ \text{A}, \qquad I_{\text{II}} = I_1 = \frac{U}{R_1}'
        op: 'Podstawiamy $U = 12\ \text{V}$ oraz $R_1 = 30\ \Omega$'
        why: 'Gałąź przerwana przez diodę nie pobiera prądu, a napięcie na oporniku $R_1$ nadal wynosi $12\ \text{V}$.'
      - eq: 'I_{\text{II}} = \frac{12\ \text{V}}{30\ \Omega}'
        op: 'Obliczamy iloraz $12 : 30 = 0{,}40$'
        why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$.'
    final: 'I_{\text{II}} = 0{,}40\ \text{A}'
result: 'Gdy dioda przewodzi, źródło oddaje prąd $0{,}60\ \text{A}$, a po zamianie biegunów baterii prąd maleje do $0{,}40\ \text{A}$ i płynie w przeciwnym kierunku. Zauważ, jak prosty test polaryzacji diody natychmiast redukuje schemat obwodu!'
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. Zwracaj szczególną uwagę na jednostki (zwłaszcza miliampery), kierunek polaryzacji diody oraz prawidłowe czytanie nachylenia wykresu $I(U)$.

```reveal
title: 'Zadanie 1: Porównanie oporów z nachylenia charakterystyk I(U)'
prompt: 'Na wspólnym wykresie $I(U)$ narysowano liniowe charakterystyki dwóch oporników omowych A i B przechodzące przez początek układu współrzędnych. Prosta dla opornika A przechodzi przez punkt $(6{,}0\ \text{V};\; 0{,}24\ \text{A})$, a prosta dla opornika B przechodzi przez punkt $(4{,}0\ \text{V};\; 0{,}40\ \text{A})$. Oblicz opory $R_A$ i $R_B$ obu oporników oraz wskaż, który z nich ma bardziej stromą charakterystykę $I(U)$.'
hint: 'Dla elementów omowych $R = \frac{U}{I}$, natomiast nachylenie prostej na wykresie $I(U)$ to $a = \frac{I}{U} = \frac{1}{R}$. Pamiętaj: mniejszy opór oznacza większe nachylenie!'
idea: 'Obliczamy opór każdego opornika z prawa Ohma $R = \frac{U}{I}$ oraz współczynniki kierunkowe obu prostych $a = \frac{1}{R}$, aby bezpośrednio porównać ich stromość.'
steps:
  - eq: 'R_A = \frac{U_A}{I_A}, \qquad R_B = \frac{U_B}{I_B}'
    op: 'Podstawiamy współrzędne obu punktów: $(6{,}0\ \text{V};\; 0{,}24\ \text{A})$ oraz $(4{,}0\ \text{V};\; 0{,}40\ \text{A})$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\text{A}} = \Omega$.'
  - eq: '\begin{gathered}R_A = \frac{6{,}0\ \text{V}}{0{,}24\ \text{A}} = 25\ \Omega \\ R_B = \frac{4{,}0\ \text{V}}{0{,}40\ \text{A}} = 10\ \Omega\end{gathered}'
    op: 'Wyznaczamy nachylenia obu prostych na wykresie $I(U)$ jako $a = \frac{1}{R}$'
    why: 'Większy współczynnik kierunkowy oznacza bardziej stromą prostą.'
  - eq: '\begin{gathered}a_A = \frac{1}{25\ \Omega} = 0{,}040\ \text{A/V} \\ a_B = \frac{1}{10\ \Omega} = 0{,}10\ \text{A/V}\end{gathered}'
    op: 'Porównujemy $a_B > a_A$ (mimo że $R_B < R_A$) i formułujemy odpowiedź'
    why: 'Opornik B o mniejszym oporze przewodzi większy prąd przy tym samym napięciu, więc jego wykres $I(U)$ biegnie znacznie wyżej.'
final: 'R_A = 25\ \Omega,\quad R_B = 10\ \Omega;\quad \text{bardziej stromy jest wykres B}'
result: 'Opornik A ma opór $25\ \Omega$, a opornik B ma opór $10\ \Omega$. Bardziej stromą charakterystykę $I(U)$ ma opornik B, ponieważ jego opór jest mniejszy.'
```

```reveal
title: 'Zadanie 2: Dwie zielone diody LED połączone szeregowo z zasilaczem 12 V'
prompt: 'Dwie jednakowe zielone diody LED (każda o napięciu przewodzenia $U_{\text{LED}} = 2{,}4\ \text{V}$ i znamionowym prądzie $I = 15\ \text{mA}$) połączono szeregowo ze sobą oraz z opornikiem ochronnym $R$, a cały układ zasilono ze stabilizowanego zasilacza o napięciu $U_z = 12{,}0\ \text{V}$. Oblicz wymagany opór $R$ opornika ochronnego oraz moc $P_R$ wydzielaną na tym oporniku.'
hint: 'W połączeniu szeregowym spadki napięć się dodają: na dwóch diodach odłoży się łącznie $2 \cdot U_{\text{LED}} = 4{,}8\ \text{V}$. Pozostałe napięcie musi przejąć opornik ochronny!'
idea: 'Z warunku sumy napięć w obwodzie szeregowym wyznaczamy napięcie na oporniku $U_R = U_z - 2 U_{\text{LED}}$, a następnie obliczamy $R = \frac{U_R}{I}$ i moc $P_R = U_R I$.'
steps:
  - eq: 'U_R = U_z - 2\,U_{\text{LED}}, \qquad R = \frac{U_R}{I}'
    op: 'Podstawiamy $U_z = 12{,}0\ \text{V}$ i $U_{\text{LED}} = 2{,}4\ \text{V}$, aby obliczyć napięcie $U_R$'
    why: 'Każda z dwóch identycznych diod włączonych w kierunku przewodzenia wymaga spadku napięcia $2{,}4\ \text{V}$.'
  - eq: 'U_R = 12{,}0\ \text{V} - 2 \cdot 2{,}4\ \text{V} = 12{,}0\ \text{V} - 4{,}8\ \text{V} = 7{,}2\ \text{V}'
    op: 'Zamieniamy prąd na ampery ($I = 15\ \text{mA} = 0{,}015\ \text{A}$) i obliczamy $R = \frac{U_R}{I}$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\text{A}} = \Omega$.'
  - eq: 'R = \frac{7{,}2\ \text{V}}{0{,}015\ \text{A}} = \frac{7200}{15}\ \Omega = 480\ \Omega'
    op: 'Obliczamy moc wydzielaną na oporniku ze wzoru $P_R = U_R \cdot I$'
    why: 'Kontrola jednostek: $\text{V}\cdot\text{A} = \text{W}$.'
  - eq: 'P_R = 7{,}2\ \text{V} \cdot 0{,}015\ \text{A} = 0{,}108\ \text{W}'
    op: 'Zapisujemy odpowiedź z zaokrągleniem mocy do $0{,}11\ \text{W}$'
    why: 'Taka moc jest bezpiecznie poniżej dopuszczalnego limitu $0{,}25\ \text{W}$ zwykłego rezystora.'
final: 'R = 480\ \Omega, \qquad P_R \approx 0{,}11\ \text{W}'
result: 'Opornik ochronny powinien mieć opór $480\ \Omega$ (standardowo dobiera się $470\ \Omega$ lub $510\ \Omega$), a wydzielana na nim moc wynosi około $0{,}11\ \text{W}$.'
```

```reveal
title: 'Zadanie 3: Rzeczywista dioda krzemowa z opornikiem w obu kierunkach polaryzacji'
prompt: 'Rzeczywistą diodę krzemową (przyjmij model stałego napięcia przewodzenia $U_p = 0{,}7\ \text{V}$ powyżej progu oraz zerowy prąd wsteczny) połączono szeregowo z opornikiem $R = 220\ \Omega$ oraz idealną baterią o napięciu $U = 5{,}1\ \text{V}$. Oblicz: a) natężenie prądu $I$ w obwodzie oraz opór statyczny samej diody $R_D$ w tym punkcie pracy, gdy dioda jest włączona w kierunku przewodzenia; b) napięcie na oporniku $U_R$ oraz napięcie na diodzie $U_D$ po odwróceniu biegunów baterii.'
hint: 'W podpunkcie a) odejmij napięcie progowe diody od napięcia baterii, aby znaleźć napięcie na oporniku, a potem użyj definicji $R_D = \frac{U_p}{I}$. W podpunkcie b) prąd nie płynie ($I = 0$), więc na oporniku spadek napięcia wynosi $U_R = I R = 0$!'
parts:
  - label: 'a) Kierunek przewodzenia: natężenie prądu i opór statyczny diody'
    task: 'U = 5{,}1\ \text{V},\; U_p = 0{,}7\ \text{V},\; R = 220\ \Omega \implies I,\; R_D =\;?'
    idea: 'Ponieważ $U > U_p$, w kierunku przewodzenia na diodzie odkłada się $U_p = 0{,}7\ \text{V}$, a pozostała część napięcia $U_R = U - U_p$ na oporniku $R$. Obliczamy prąd $I = \frac{U_R}{R}$, a następnie opór statyczny diody z definicji $R_D = \frac{U_p}{I}$.'
    steps:
      - eq: 'U_R = U - U_p, \qquad I = \frac{U_R}{R} = \frac{U - U_p}{R}'
        op: 'Podstawiamy $U = 5{,}1\ \text{V}$, $U_p = 0{,}7\ \text{V}$ oraz $R = 220\ \Omega$'
        why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$.'
      - eq: '\begin{gathered}U_R = 5{,}1\ \text{V} - 0{,}7\ \text{V} = 4{,}4\ \text{V} \\ I = \frac{4{,}4\ \text{V}}{220\ \Omega} = 0{,}020\ \text{A} = 20\ \text{mA}\end{gathered}'
        op: 'Obliczamy opór statyczny diody w wyznaczonym punkcie pracy ze wzoru $R_D = \frac{U_p}{I} = \frac{0{,}7\ \text{V}}{0{,}020\ \text{A}}$'
        why: 'W tym punkcie pracy na diodzie panuje napięcie $0{,}7\ \text{V}$ i płynie przez nią prąd $0{,}020\ \text{A}$.'
    final: 'I = 20\ \text{mA}, \qquad R_D = 35\ \Omega'
  - label: 'b) Kierunek zaporowy: rozkład napięć po odwróceniu baterii'
    task: 'U = 5{,}1\ \text{V},\; R = 220\ \Omega,\; I = 0\ \text{A} \implies U_R,\; U_D =\;?'
    idea: 'W polaryzacji zaporowej prąd nie płynie ($I = 0\ \text{A}$), więc spadek napięcia na oporniku wynosi zero, a całe napięcie baterii odkłada się na warstwie zaporowej diody.'
    steps:
      - eq: 'I = 0\ \text{A} \implies U_R = I \cdot R, \qquad U_D = U - U_R'
        op: 'Podstawiamy $I = 0\ \text{A}$, $R = 220\ \Omega$ oraz $U = 5{,}1\ \text{V}$'
        why: 'Skoro przez opornik nie płynie żaden prąd, jego oba końce mają ten sam potencjał ($U_R = 0\ \text{V}$).'
    final: 'U_R = 0\ \text{V}, \qquad U_D = 5{,}1\ \text{V}'
result: 'W kierunku przewodzenia płynie prąd $20\ \text{mA}$ (opór statyczny diody w tym punkcie pracy wynosi $35\ \Omega$). Po odwróceniu baterii prąd spada do zera, napięcie na oporniku wynosi $0\ \text{V}$, a woltomierz przyłożony do diody wskaże pełne $5{,}1\ \text{V}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie opanowujesz prawo Ohma, charakterystyki I(U) i diodę
questions:
  - question: 'Na wykresie $I(U)$ przedstawiono krzywą charakterystykę żarówki wolframowej. W punkcie pracy $P$ o współrzędnych $U = 4{,}0\ \text{V}$ oraz $I = 0{,}25\ \text{A}$ poprowadzono styczną do krzywej, której nachylenie wynosi $0{,}030\ \text{A/V}$. Ile wynosi opór elektryczny żarówki w punkcie $P$?'
    options:
      - text: '$33{,}3\ \Omega$'
        feedback: 'To odwrotność nachylenia stycznej ($\frac{1}{0{,}030\ \text{A/V}}$)! Dla elementu nieliniowego nie wolno liczyć oporu statycznego z nachylenia stycznej.'
      - text: '$0{,}0625\ \Omega$'
        feedback: 'Odwrócono definicję oporu i podzielono natężenie $I$ przez napięcie $U$ zamiast $R = \frac{U}{I}$.'
      - text: '$1{,}0\ \Omega$'
        feedback: 'Pomnożono $U \cdot I = 1{,}0\ \text{W}$ – to jest moc elektryczna żarówki, a nie jej opór!'
      - text: '$16\ \Omega$'
        correct: true
    explanation: 'Opór statyczny w punkcie pracy $(U, I)$ to zawsze iloraz współrzędnych punktu: $R = \frac{U}{I} = \frac{4{,}0\ \text{V}}{0{,}25\ \text{A}} = 16\ \Omega$. Nachylenie stycznej jest zbędną informacją (pułapką).'
  - question: 'Który z poniższych elementów ma symetryczną względem punktu $(0, 0)$ charakterystykę $I(U)$, która wraz ze wzrostem napięcia zakrzywia się w górę (w stronę osi natężenia $I$)?'
    options:
      - text: 'Termistor półprzewodnikowy NTC'
        correct: true
      - text: 'Żarówka z włóknem wolframowym'
        feedback: 'Opór gorącego wolframu rośnie, więc krzywa $I(U)$ żarówki zakrzywia się w dół (w stronę osi napięcia $U$), a nie w górę.'
      - text: 'Dioda półprzewodnikowa krzemowa'
        feedback: 'Charakterystyka diody zakrzywia się w górę w kierunku przewodzenia, ale NIE jest symetryczna względem $(0, 0)$, ponieważ w kierunku zaporowym dioda blokuje prąd.'
      - text: 'Opornik wzorcowy z konstantanu w stałej temperaturze'
        feedback: 'Opornik w stałej temperaturze spełnia prawo Ohma, więc jego charakterystyka $I(U)$ jest linią prostą, bez żadnego zakrzywienia.'
    explanation: 'W termistorze NTC przepływ prądu ogrzewa półprzewodnik, przez co lawinowo przybywa nośników i opór maleje (krzywa zagina się w stronę osi $I$). Termistor przewodzi jednakowo w obie strony, więc wykres jest symetryczny względem $(0, 0)$.'
  - question: 'Co dzieje się z szerokością warstwy zaporowej w złączu p–n, gdy połączymy anodę diody (obszar p) z biegunem ujemnym baterii, a katodę (obszar n) z biegunem dodatnim?'
    options:
      - text: 'Warstwa zaporowa zwęża się do zera i przez diodę płynie duży prąd'
        feedback: 'Taki efekt zachodzi przy polaryzacji w kierunku przewodzenia (anoda do „$+$”, katoda do „$-$”), a w pytaniu opisano podłączenie odwrotne.'
      - text: 'Szerokość warstwy zaporowej nie zależy od napięcia baterii'
        feedback: 'Zewnętrzne pole elektryczne przesuwa swobodne dziury i elektrony, wyraźnie zmieniając szerokość warstwy zaporowej.'
      - text: 'Warstwa zaporowa poszerza się, ponieważ bateria odciąga dziury i elektrony od granicy złącza, a prąd praktycznie nie płynie'
        correct: true
      - text: 'Obszar p zamienia się w obszar n i dioda zaczyna świecić'
        feedback: 'Rodzaj domieszkowania kryształu jest trwały i nie zmienia się po podłączeniu baterii.'
    explanation: 'Podłączenie obszaru p do bieguna „$-$” i obszaru n do bieguna „$+$” to polaryzacja zaporowa: pole zewnętrzne odciąga nośniki większościowe od granicy, poszerza warstwę zaporową i blokuje przepływ prądu.'
  - question: 'Dlaczego mostek prostowniczy złożony z czterech diod (mostek Graetza) jest powszechniej stosowany w zasilaczach niż prostownik jednopołówkowy z jedną diodą?'
    options:
      - text: 'Ponieważ cztery diody zwiększają czterokrotnie napięcie sieciowe'
        feedback: 'Prostownik diodowy nie podwyższa napięcia (od tego jest transformator) – zmienia jedynie prąd przemienny w jednokierunkowy.'
      - text: 'Ponieważ kieruje przez odbiornik w tę samą stronę obie połówki przebiegu prądu przemiennego zamiast blokować połowę okresu'
        correct: true
      - text: 'Ponieważ jedna dioda nie działa w obwodzie prądu przemiennego $50\ \text{Hz}$'
        feedback: 'Jedna dioda działa poprawnie przy $50\ \text{Hz}$ jako prostownik jednopołówkowy, ale marnuje co drugą połówkę okresu i daje trudniejszy do wygładzenia prąd z przerwami.'
      - text: 'Ponieważ mostek Graetza nie wymaga żadnych oporników ani kondensatorów i daje idealnie stałe napięcie bez tętnień'
        feedback: 'Za samym mostkiem napięcie nadal pulsuje w rytmie obu połówek sinusoidy, więc do wygładzenia tętnień dodaje się kondensator filtrujący.'
    explanation: 'W mostku czterodiodowym w dodatniej połówce okresu przewodzi jedna para diod, a w ujemnej druga para – dzięki temu odbiornik jest zasilany w obu półokresach prądem tego samego kierunku, zamiast tracić co drugą połówkę przebiegu.'
  - question: 'Diodę LED o napięciu przewodzenia $U_{\text{LED}} = 3{,}0\ \text{V}$ włączono szeregowo z opornikiem $R = 300\ \Omega$ do baterii $U = 9{,}0\ \text{V}$ w kierunku przewodzenia. Jakie natężenie prądu płynie przez diodę?'
    options:
      - text: '$30\ \text{mA}$'
        feedback: 'Podzielono pełne napięcie baterii $9{,}0\ \text{V}$ przez $300\ \Omega$, zapominając odjąć spadek napięcia $3{,}0\ \text{V}$ na samej diodzie LED!'
      - text: '$10\ \text{mA}$'
        feedback: 'Podzielono napięcie diody $3{,}0\ \text{V}$ przez $300\ \Omega$ zamiast napięcia odkładającego się na oporniku ($6{,}0\ \text{V}$).'
      - text: '$0\ \text{mA}$'
        feedback: 'Napięcie baterii $9{,}0\ \text{V}$ przekracza napięcie progowe $3{,}0\ \text{V}$, a diodę włączono w kierunku przewodzenia, więc prąd płynie.'
      - text: '$20\ \text{mA}$'
        correct: true
    explanation: 'Na oporniku ochronnym odkłada się napięcie $U_R = U - U_{\text{LED}} = 9{,}0\ \text{V} - 3{,}0\ \text{V} = 6{,}0\ \text{V}$. Z prawa Ohma natężenie prądu wynosi $I = \frac{U_R}{R} = \frac{6{,}0\ \text{V}}{300\ \Omega} = 0{,}020\ \text{A} = 20\ \text{mA}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – prawo Ohma, charakterystyki I(U) i dioda półprzewodnikowa
text: |
  - **Prawo Ohma ($I = \frac{U}{R}$, $R = \text{const}$):** obowiązuje dla przewodników metalicznych w stałej temperaturze. Charakterystyka $I(U)$ elementu omowego to prosta przez $(0, 0)$ o nachyleniu $a = \frac{1}{R}$ (im bardziej stroma prosta, tym mniejszy opór!).
  - **Elementy nieliniowe:** żarówka wolframowa ma krzywą $I(U)$ zakrzywioną ku osi $U$ (opór rośnie z temperaturą), a termistor NTC – ku osi $I$ (opór maleje z temperaturą).
  - **Odczyt oporu z krzywej $I(U)$:** opór statyczny w punkcie pracy $(U_0, I_0)$ to **zawsze** $R = \frac{U_0}{I_0}$, nigdy odwrotność nachylenia stycznej!
  - **Dioda półprzewodnikowa (złącze p–n):** w kierunku przewodzenia (anoda do $+$, katoda do $-$) przewodzi powyżej napięcia progowego $U_p$ ($\approx 0{,}7\ \text{V}$ dla krzemu, $1{,}8\text{–}3{,}2\ \text{V}$ dla LED); w kierunku zaporowym warstwa zaporowa poszerza się i prąd praktycznie nie płynie ($I \approx 0$).
  - **Zastosowania i bezpieczeństwo:** diody tworzą prostowniki jednopołówkowe i dwupołówkowe (mostek Graetza) oraz wydajne źródła światła LED, które zawsze wymagają szeregowego opornika ograniczającego prąd ($R = \frac{U_z - U_{\text{LED}}}{I}$).
```
