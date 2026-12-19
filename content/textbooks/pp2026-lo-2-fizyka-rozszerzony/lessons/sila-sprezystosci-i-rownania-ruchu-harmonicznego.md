---
title: 'Siła sprężystości, kinematyka ruchu harmonicznego i przesunięcie fazowe'
requirements: ["V.1", "V.2", "V.3", "V.4"]
minutes: 50
status: recenzja
goals:
  - zapiszesz prawo Hooke'a ze znakiem i uzasadnisz, dlaczego siła zwracająca proporcjonalna do wychylenia prowadzi do ruchu harmonicznego,
  - wyprowadzisz równania x(t), vₓ(t) i aₓ(t) z rzutu ruchu jednostajnego po okręgu oraz powiążesz parametry A, T, f, ω i φ₀,
  - odczytasz z równania lub wykresu amplitudę, okres, częstotliwość, fazę początkową, przesunięcie fazowe oraz wartości maksymalne prędkości i przyspieszenia,
  - porównasz wykresy położenia, prędkości i przyspieszenia w czasie oraz rozróżnisz drgania zgodne w fazie i przeciwne w fazie.
keywords:
  - ruch harmoniczny
  - prawo Hooke'a
  - siła sprężystości
  - siła zwracająca
  - częstość kołowa
  - amplituda
  - faza drgań
  - przesunięcie fazowe
  - koło odniesienia
---

## Dlaczego struna gitary i wózek na sprężynie słuchają tej samej matematyki?

Kiedy szarpiesz strunę gitary, uderzasz w kamerton albo odciągasz i puszczasz ciężarek zawieszony na sprężynie, ciało zaczyna rytmicznie wracać i mijać swoje pierwotne miejsce spoczynku. Z klasy I znasz już najważniejsze wielkości opisujące takie drgania: amplitudę, okres i częstotliwość. Zwróć jednak uwagę na kluczową różnicę wobec ruchu jednostajnie zmiennego: w ruchu drgającym **przyspieszenie nie jest stałe**! W położeniu równowagi przyspieszenie znika, a w położeniach skrajnych osiąga największą wartość, przez co wzory kinematyki ze stałym przyspieszeniem ($x = x_0 + v_{0x} t + \frac{1}{2}a_x t^2$, ważne wyłącznie dla $a_x = \text{const}$) nie mają tu zastosowania.

Jak więc przewidzieć dokładne położenie, prędkość i przyspieszenie drgającego ciała w dowolnej sekundzie $t$? Klucz leży w zaskakującym powiązaniu: cień punktu poruszającego się jednostajnie po okręgu wykonuje na płaskim ekranie dokładnie taki sam ruch jak ciężarek na idealnej sprężynie! W tej lekcji połączymy prawo Hooke'a z geometrią koła odniesienia, zbudujemy kompletne równania $x(t)$, $v_x(t)$ i $a_x(t)$ oraz nauczymy się precyzyjnie posługiwać fazą i przesunięciem fazowym.

```recap
title: Zanim zaczniesz – odśwież drgania, siłę sprężystości i ruch po okręgu
prompt: Jeśli potrzebujesz przypomnieć sobie definicję okresu, prawa Hooke'a, prędkości kątowej albo interpretacji wykresów ruchu, otwórz wybraną kartę.
tabs:
  - label: Amplituda, okres i częstotliwość
    text: 'Amplituda $A$ to maksymalne wychylenie ciała od położenia równowagi (nie całkowita rozpiętość od jednego skraju do drugiego, która wynosi $2A$). Okres $T\ [\text{s}]$ to czas jednego pełnego drgania, a częstotliwość $f = \frac{1}{T}\ [\text{Hz}]$ oznacza liczbę pełnych drgań w jednej sekundzie.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/drgania-okres-czestotliwosc
    linkLabel: Otwórz lekcję o podstawach drgań
  - label: 'Prawo Hooke''a z podstaw'
    text: 'Wartość siły sprężystości rozciąganej lub ściskanej sprężyny jest wprost proporcjonalna do jej odkształcenia $|\Delta x|$ (w granicach sprężystości): $F_s = k|\Delta x|$. Współczynnik sprężystości $k\ [\text{N/m}]$ informuje, jakiej siły potrzeba do wydłużenia sprężyny o $1\ \text{m}$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/sila-sprezystosci-i-okres-drgan
    linkLabel: Otwórz lekcję o sile sprężystości
  - label: Prędkość kątowa i ruch po okręgu
    text: 'W ruchu jednostajnym po okręgu o promieniu $R$ prędkość kątowa wynosi $\omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T} = 2\pi f\ [\text{rad/s}]$. Wartość prędkości liniowej to $v = \omega R$, a wartość przyspieszenia dośrodkowego skierowanego stale ku środkowi okręgu wynosi $a_d = \frac{v^2}{R} = \omega^2 R$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Otwórz lekcję o ruchu po okręgu
  - label: Wykresy położenia i prędkości
    text: 'Składowa prędkości chwilowej $v_x$ to tempo zmiany położenia $x(t)$ (nachylenie stycznej do wykresu $x(t)$): gdy wykres $x(t)$ rośnie, $v_x > 0$; w ekstremum (szczycie lub dolinie) styczna jest pozioma, więc $v_x = 0$; gdy wykres opada, $v_x < 0$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/kinematyka-prostoliniowa-i-wykresy-ruchu
    linkLabel: Otwórz lekcję o kinematyce i wykresach
```

## Siła sprężystości jako siła zwracająca – prawo Hooke'a ze znakiem

Wyobraź sobie klocek o masie $m$ leżący na idealnie gładkim poziomym stole (bez tarcia), przyczepiony jednym końcem do lekkiej sprężyny przymocowanej do ściany. Ustawmy oś $Ox$ wzdłuż kierunku ruchu klocka tak, aby punkt $x = 0$ leżał dokładnie w **położeniu równowagi**, czyli tam, gdzie sprężyna ma swoją naturalną długość i nie wywiera na klocek żadnej siły.

Przesuńmy klocek w prawo, na dodatnią stronę osi ($x > 0$). Sprężyna zostaje rozciągnięta i ciągnie klocek **w lewo**, czyli w stronę ujemną osi $Ox$: składowa siły sprężystości jest ujemna ($F_{sx} < 0$). Teraz przesuńmy klocek w lewo od równowagi ($x < 0$). Sprężyna zostaje ściśnięta i odpycha klocek **w prawo**, czyli w stronę dodatnią osi $Ox$: składowa siły sprężystości jest dodatnia ($F_{sx} > 0$).

W obu przypadkach zwrot wektora siły sprężystości $\vec{F}_s$ jest **przeciwny do zwrotu wektora wychylenia** $\vec{x}$ – siła sprężystości nieustannie stara się zawrócić klocek do punktu $x = 0$. Dlatego nazywamy ją **siłą zwracającą** (lub kierującą). Obie sytuacje ujmuje w jednym zwięzłym równaniu prawo Hooke'a zapisane dla składowych wzdłuż osi $Ox$:

```callout
kind: definicja
title: 'Prawo Hooke''a i warunek dynamiczny ruchu harmonicznego'
text: |
  W granicach odkształceń sprężystych składowa siły sprężystości $F_{sx}$ działającej na ciało wychylone o $x$ od położenia równowagi ($x = 0$) spełnia równanie:

  $$
  F_{sx} = -k x
  $$

  gdzie:
  - $k > 0$ – **współczynnik sprężystości** (sztywność sprężyny), mierzony w $\text{N/m}$,
  - $x$ – **wychylenie** (współrzędna ze znakiem) mierzone od położenia równowagi w metrach,
  - znak minus oznacza, że wektor siły sprężystości $\vec{F}_s$ ma zawsze zwrot **przeciwny** do wektora wychylenia $\vec{x}$ (zawsze celuje ku położeniu równowagi).

  Podstawiając siłę zwracającą $F_{sx} = -kx$ jako jedyną siłę poziomą do drugiej zasady dynamiki Newtona ($m a_x = F_{sx}$), otrzymujemy **równanie dynamiczne ruchu harmonicznego**:

  $$
  a_x = -\frac{k}{m} x
  $$

  Ponieważ iloraz $\frac{k}{m}$ jest stałą dodatnią o jednostce $\frac{\text{N/m}}{\text{kg}} = \frac{1}{\text{s}^2}$, możemy zapisać go jako kwadrat dodatniej stałej $\omega = \sqrt{\frac{k}{m}}$ (za chwilę wykażemy na kole odniesienia, że $\omega$ jest częstością kołową drgań równą $\frac{2\pi}{T}$). Równanie przyjmuje wtedy uniwersalną postać kinematyczną każdego ruchu harmonicznego:

  $$
  a_x = -\omega^2 x
  $$
```

Zwróć uwagę na fizyczną głębię tego równania: składowa przyspieszenia $a_x$ jest w każdej chwili **wprost proporcjonalna do wychylenia $x$ i przeciwnie do niego skierowana**. Gdy klocek znajduje się po prawej stronie ($x > 0$), przyspieszenie celuje w lewo ($a_x < 0$): najpierw hamuje klocek uciekający w prawo, a po chwilowym zatrzymaniu w punkcie $x = +A$ rozpędza go z powrotem ku środkowi. Gdy klocek mija punkt $x = 0$, siła sprężystości i przyspieszenie na moment znikają ($F_{sx} = 0$, $a_x = 0$), lecz klocek ma wówczas największą prędkość i dzięki bezwładności przelatuje na stronę ujemną ($x < 0$), gdzie sprężyna zaczyna go hamować w prawo ($a_x > 0$).

```callout
kind: uwaga
title: Granice modelu idealnego oscylatora harmonicznego
text: 'Równanie $F_{sx} = -kx$ obowiązuje wyłącznie w **granicy sprężystości** materiału (zbyt mocno rozciągnięta sprężyna odkształca się trwale i nie wraca do dawnej długości). Ponadto w modelu idealnego oscylatora harmonicznego przyjmujemy, że **masa sprężyny jest pomijalnie mała** w porównaniu z masą ciężarka oraz że **nie występują opory ruchu** (tarcie o podłoże i opór powietrza).'
```

Zobacz najpierw na żywo, jak drgający ciężarek z pisakiem sam kreśli na przesuwającym się papierze swój wykres położenia w czasie $x(t)$ – zwróć uwagę na rolę amplitudy, okresu i twardości sprężyny.

```scene
experiment: 'Zmień amplitudę bez zmiany sprężyny. Porównaj rozstaw kolejnych szczytów, a potem ich wysokość.'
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
    text: Zwiększamy amplitudę. Grzbiety są wyższe, ale leżą tak samo daleko od siebie – okres się nie zmienił. Podobnie zachowuje się wahadło przy małych wychyleniach, co zbadasz w kolejnej lekcji.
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

## Geometria koła odniesienia – skąd biorą się sinus i cosinus w równaniach ruchu?

W powyższej symulacji pisak nakreślił gładką, symetryczną krzywą przypominającą wykres funkcji sinus. Czy krzywa na papierze jest tylko wizualnie podobna do sinusoidy, czy wyraża się ścisłą funkcją trygonometryczną? Aby rozstrzygnąć ten problem bez rachunku różniczkowego, zastosujmy jedno z najbardziej eleganckich narzędzi fizyki: **koło odniesienia**.

Wyobraź sobie punkt pomocniczy $P$, który porusza się ruchem **jednostajnym** po okręgu o promieniu $R = A$ ze stałą prędkością kątową $\omega = \frac{2\pi}{T}$ w kierunku przeciwnym do wskazówek zegara. Oświetlmy ten okrąg równoległą wiązką światła padającą z boku tak, aby punkt $P$ rzucał cień $P'$ na pionową oś $Ox$ przechodzącą przez środek okręgu i skierowaną w górę (tak jak ruch ciężarka w symulacji), czyli rzutujemy wektory położenia, prędkości i przyspieszenia punktu $P$ na pionową oś $Ox$.

```recap
title: Narzędzie matematyczne – miara łukowa kąta i wykresy sinusa oraz cosinusa
prompt: W równaniach drgań argumenty funkcji trygonometrycznych zapisujemy niemal zawsze w radianach. Rozwiń karty, jeśli chcesz przypomnieć przelicznik i kluczowe wartości.
tabs:
  - label: Radiany i kąty kluczowe
    text: 'Kąt pełny $360^\circ$ to $2\pi\ \text{rad}$, kąt półpełny $180^\circ$ to $\pi\ \text{rad}$, kąt prosty $90^\circ$ to $\frac{\pi}{2}\ \text{rad}$, a kąty $60^\circ, 45^\circ, 30^\circ$ to odpowiednio $\frac{\pi}{3}, \frac{\pi}{4}, \frac{\pi}{6}\ \text{rad}$. Wartości: $\sin 0 = 0$, $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{2} = 1$, $\sin\pi = 0$, $\sin\frac{3\pi}{2} = -1$.'
    link: /lekcja/pp2026-lo-3-matematyka-rozszerzony/radiany-i-funkcje-dowolnego-kata
    linkLabel: Otwórz lekcję o radianach
  - label: Okresowość i wzory redukcyjne
    text: 'Funkcje $\sin\varphi$ i $\cos\varphi$ mają okres podstawowy $2\pi$ i przyjmują wartości z przedziału $[-1; 1]$. Zachodzi kluczowa tożsamość wiążąca obie funkcje: $\sin\left(\varphi + \frac{\pi}{2}\right) = \cos\varphi$ oraz $\cos\left(\varphi + \frac{\pi}{2}\right) = -\sin\varphi$.'
    link: /lekcja/pp2026-lo-3-matematyka-rozszerzony/wykresy-okresowosc-i-wzory-redukcyjne
    linkLabel: Otwórz lekcję o wykresach i wzorach redukcyjnych
```

Załóżmy, że w chwili początkowej $t = 0$ promień wodzący punktu $P$ tworzy z dodatnią poziomą półosią odniesienia (skierowaną w prawo) kąt $\varphi_0$. Po upływie czasu $t$ promień obraca się przeciwnie do wskazówek zegara dodatkowo o kąt $\omega t$, więc całkowity kąt obrotu wynosi:

$$
\varphi(t) = \omega t + \varphi_0
$$

Teraz rzutujemy kolejno trzy wektory opisujące ruch punktu $P$ po okręgu na pionową oś $Ox$ skierowaną w górę:

1. **Rzut położenia ($x$):** promień wodzący ma długość $A$ i tworzy z dodatnią półosią poziomą kąt $\varphi(t) = \omega t + \varphi_0$. Jego pionowa składowa (współrzędna cienia $P'$ na osi $Ox$) wynosi w każdej ćwiartce okręgu dokładnie:

$$
x(t) = A \sin(\omega t + \varphi_0)
$$

2. **Rzut prędkości ($v_x$):** punkt $P$ ma wektor prędkości liniowej $\vec{v}_P$ styczny do okręgu o stałej wartości $v_P = \omega A$, zwrócony w stronę obrotu. Ponieważ wektor $\vec{v}_P$ jest obrócony o $90^\circ$ przeciwnie do wskazówek zegara względem promienia wodzącego, jest on obrócony o kąt skierowany $\varphi(t)$ względem dodatniego (górnego) zwrotu osi $Ox$. Rzut wektora $\vec{v}_P$ na pionową oś $Ox$ wyraża się więc w każdej ćwiartce przez cosinus kąta $\varphi(t)$:

$$
v_x(t) = \omega A \cos(\omega t + \varphi_0)
$$

3. **Rzut przyspieszenia ($a_x$):** punkt $P$ ma wyłącznie przyspieszenie dośrodkowe $\vec{a}_d$ o stałej wartości $a_d = \omega^2 A$, skierowane **do środka okręgu** (dokładnie przeciwnie do promienia wodzącego!). Jego rzut na pionową oś $Ox$ ma więc ten sam sinus co położenie, lecz z przeciwnym znakiem:

$$
a_x(t) = -\omega^2 A \sin(\omega t + \varphi_0) = -\omega^2 x(t)
$$

Zatrzymaj się na chwilę i doceń ten wynik! Cień $P'$ poruszający się po średnicy spełnia w każdej chwili równanie $a_x(t) = -\omega^2 x(t)$ – **identyczne** z równaniem dynamicznym klocka na sprężynie ($a_x = -\frac{k}{m}x$)! Zgodność obu równań dowodzi, że rzut ruchu jednostajnego po okręgu o prędkości kątowej $\omega = \sqrt{\frac{k}{m}}$ na średnicę opisuje dokładnie ruch harmoniczny oscylatora sprężynowego, a jego ścisłymi równaniami kinematycznymi są funkcje $\sin$ i $\cos$.

```callout
kind: zapamietaj
title: Kompletny zestaw równań ruchu harmonicznego i wartości maksymalnych
text: |
  Dla oscylatora harmonicznego o amplitudzie $A$, częstości kołowej $\omega = \frac{2\pi}{T} = 2\pi f$ i fazie początkowej $\varphi_0$:

  $$
  \begin{gathered}
  x(t) = A\sin(\omega t + \varphi_0) \\
  v_x(t) = \omega A\cos(\omega t + \varphi_0) \\
  a_x(t) = -\omega^2 A\sin(\omega t + \varphi_0) = -\omega^2 x(t)
  \end{gathered}
  $$

  **Szczególny przypadek startu ze skrajnego położenia ($x(0) = +A$, czyli $\varphi_0 = \frac{\pi}{2}$):** ponieważ $\sin\left(\omega t + \frac{\pi}{2}\right) = \cos(\omega t)$ oraz $\cos\left(\omega t + \frac{\pi}{2}\right) = -\sin(\omega t)$, równania zapisujemy często w równoważnej, krótszej postaci cosinusowej:

  $$
  \begin{gathered}
  x(t) = A\cos(\omega t) \\
  v_x(t) = -\omega A\sin(\omega t) \\
  a_x(t) = -\omega^2 A\cos(\omega t) = -\omega^2 x(t)
  \end{gathered}
  $$

  **Wartości maksymalne prędkości i przyspieszenia (moduły):**

  $$
  v_{\max} = \omega A = \frac{2\pi A}{T} = 2\pi f A \qquad \text{oraz} \qquad a_{\max} = \omega^2 A = \frac{4\pi^2 A}{T^2}
  $$
```

## Faza, przesunięcie fazowe i porównanie wykresów x(t), vₓ(t) oraz aₓ(t)

W równaniu $x(t) = A\sin(\omega t + \varphi_0)$ całe wyrażenie w nawiasie, czyli $\varphi(t) = \omega t + \varphi_0$, nazywamy **fazą drgań** (wyrażaną w radianach). Faza jednoznacznie określa stan ruchu oscylatora w chwili $t$: nie tylko położenie ciała, lecz także zwrot jego ruchu. Sprawdźmy tę własność na przykładzie: gdy ciało mija położenie równowagi ($x = 0$) idąc w stronę dodatnią ($v_x > 0$), jego faza wynosi $\varphi = 0$ (lub $2\pi, 4\pi, \ldots$). Gdy pół okresu później wraca przez ten sam punkt $x = 0$, ale porusza się w stronę ujemną ($v_x < 0$), jego faza wynosi $\varphi = \pi$ (lub $3\pi, 5\pi, \ldots$).

Liczba $\varphi_0 = \varphi(0)$ to **faza początkowa** – określa stan drgań w chwili włączenia stopera ($t = 0$). Natomiast gdy porównujemy dwa drgania o tej samej częstości kołowej $\omega$, opisane równaniami $x_1(t) = A_1\sin(\omega t + \varphi_{0,1})$ oraz $x_2(t) = A_2\sin(\omega t + \varphi_{0,2})$, różnicę ich faz nazywamy **przesunięciem fazowym** (różnicą faz):

$$
\Delta\varphi = \varphi_2(t) - \varphi_1(t) = (\omega t + \varphi_{0,2}) - (\omega t + \varphi_{0,1}) = \varphi_{0,2} - \varphi_{0,1}
$$

Przesunięcie fazowe decyduje o wzajemnym rytmie dwóch drgań:

| Przypadek | Warunek na przesunięcie fazowe $\Delta\varphi$ ($k \in \mathbb{Z}$) | Co obserwujemy w ruchu? |
|---|---|---|
| **Drgania zgodne w fazie** | $\Delta\varphi = 2k\pi$ (np. $0, 2\pi, 4\pi$) | Oba ciała osiągają jednocześnie dodatnie maksima, jednocześnie mijają równowagę w tę samą stronę i jednocześnie osiągają minima. |
| **Drgania przeciwne w fazie** | $\Delta\varphi = (2k + 1)\pi$ (np. $\pi, 3\pi$) | Gdy pierwsze ciało ma maksymalne dodatnie wychylenie $+A_1$, drugie ma maksymalne ujemne $-A_2$. Przez równowagę przechodzą jednocześnie, lecz w **przeciwnych** kierunkach! |
| **Drgania przesunięte o ćwierć okresu** | $\Delta\varphi = \pm\frac{\pi}{2} + 2k\pi$ | Gdy jedno ciało znajduje się w punkcie zwrotnym ($\pm A$), drugie mija położenie równowagi ($0$) z największą szybkością. |

```recap
title: Narzędzie matematyczne – przesunięcie w poziomie i odbicie wykresu
prompt: Przesunięcie fazowe w równaniu odpowiada przesunięciu wykresu wzdłuż osi czasu, a znak minus przed funkcją – odbiciu względem osi czasu.
tabs:
  - label: Przesunięcie wykresu w poziomie
    text: 'Wykres funkcji $y = f(t + t_0)$ jest przesunięty względem wykresu $y = f(t)$ o $t_0$ w **lewo** (zdarzenia na wykresie zachodzą wcześniej). W ruchu harmonicznym zapis $\sin(\omega t + \varphi_0) = \sin\left[\omega\left(t + \frac{\varphi_0}{\omega}\right)\right]$ oznacza, że dodatnia faza początkowa $\varphi_0 > 0$ przesuwa wykres w lewo o czas $\Delta t = \frac{\varphi_0}{\omega} = \frac{\varphi_0}{2\pi}T$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Otwórz lekcję o przesuwaniu wykresów
  - label: Odbicie względem osi poziomej
    text: 'Wykres funkcji $y = -f(t)$ powstaje przez symetrię wykresu $y = f(t)$ względem osi czasu. Ponieważ $a_x(t) = -\omega^2 x(t)$, wykres przyspieszenia $a_x(t)$ jest zawsze „odwróconym do góry nogami” (przesuniętym w fazie o $\pi$) obrazem wykresu położenia $x(t)$!'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/przeksztalcenia-wykresow-i-zlozenia-funkcji
    linkLabel: Otwórz lekcję o symetriach wykresów
```

Zestawmy teraz w jednej tabeli kluczowe chwile jednego pełnego okresu dla oscylatora startującego z położenia równowagi w stronę dodatnią ($x(t) = A\sin(\omega t)$, czyli $\varphi_0 = 0$). Poniższe zestawienie stanowi czytelną mapę do błyskawicznego rozpoznawania wykresów $x(t)$, $v_x(t)$ i $a_x(t)$:

| Chwila $t$ | Faza $\omega t$ | Wychylenie $x(t)$ | Prędkość $v_x(t)$ | Przyspieszenie $a_x(t)$ | Stan fizyczny oscylatora |
|---|---|---|---|---|---|
| $0$ | $0$ | $0$ | $+v_{\max}$ | $0$ | Mija równowagę z maksymalną szybkością w stronę $+$ |
| $\frac{T}{4}$ | $\frac{\pi}{2}$ | $+A$ | $0$ | $-a_{\max}$ | Skrajne położenie $+A$: chwilowe zatrzymanie, największa siła zwracająca w stronę $-$ |
| $\frac{T}{2}$ | $\pi$ | $0$ | $-v_{\max}$ | $0$ | Mija równowagę z maksymalną szybkością w stronę $-$ |
| $\frac{3T}{4}$ | $\frac{3\pi}{2}$ | $-A$ | $0$ | $+a_{\max}$ | Skrajne położenie $-A$: chwilowe zatrzymanie, największa siła zwracająca w stronę $+$ |
| $T$ | $2\pi$ | $0$ | $+v_{\max}$ | $0$ | Zamyka pełny okres – powrót do stanu z chwili $t = 0$ |

```callout
kind: wskazowka
title: Jak błyskawicznie rozpoznać przesunięcia fazowe między x(t), vₓ(t) i aₓ(t)?
text: |
  - **Prędkość $v_x(t)$ wyprzedza położenie $x(t)$ w fazie o $\frac{\pi}{2}$** (ćwierć okresu), bo $\cos(\varphi) = \sin\left(\varphi + \frac{\pi}{2}\right)$. Gdy położenie jest w ekstremum ($\pm A$), prędkość wynosi zero; gdy położenie wynosi zero, szybkość jest maksymalna!
  - **Przyspieszenie $a_x(t)$ jest w fazie przeciwnej do położenia $x(t)$** (przesunięte o $\pi$, czyli pół okresu), bo $a_x(t) = -\omega^2 x(t)$. Gdy ciało jest w $+A$, przyspieszenie wynosi $-a_{\max}$; w położeniu równowagi oba zerują się jednocześnie!
  - **Uwaga na częsty błąd:** zerowa prędkość w skrajnym położeniu NIE oznacza zerowego przyspieszenia! Właśnie w punkcie zwrotnym ($x = \pm A$, $v_x = 0$) siła sprężystości i przyspieszenie mają **największą wartość** ($|a_x| = a_{\max}$).
```

```scene
experiment: 'Znajdź dwie chwile o takim samym wychyleniu i przeciwnych prędkościach. Porównaj nachylenie stycznej i znak przyspieszenia.'
model: fizyka/faza-drgan
title: 'Trzy wykresy, jedna chwila'
caption: 'Błękitna styczna na wykresie wychylenia pokazuje znak prędkości. Odczytuj trzy krzywe wzdłuż pionowej linii. Każdą wielkość dzielimy przez jej własną wartość maksymalną. Dół pokazuje udziały energii w ruchu bez tłumienia.'
height: 434
start: steps
controls:
  - { id: 'czas', playbackSeconds: 4, label: 'Część okresu', type: 'slider', min: 0, max: 100, step: 2.5, unit: '%', value: 12.5 }
steps:
  - title: 'W drodze do środka'
    text: 'W której części wykresu wychylenie jest dodatnie, a prędkość ujemna? Tutaj obie energie są równe.'
    state: { czas: 12.5 }
  - title: 'Równowaga'
    text: 'Zerowe wychylenie i zerowe przyspieszenie. Sprawdź, w którą stronę porusza się ciężarek i jaka część energii jest kinetyczna.'
    state: { czas: 25 }
  - title: 'Drugi skraj'
    text: 'Wychylenie jest ujemne, przyspieszenie dodatnie. Przesuń suwak jeszcze o ćwierć okresu i porównaj oba przejścia przez środek.'
    state: { czas: 50 }
```

## Przykłady rozwiązane krok po kroku

Przećwiczmy wszystkie trzy kluczowe typy zadań z kinematyki drgań i prawa Hooke'a: odczyt parametrów z gotowego równania, budowanie równań i różnicy faz z opisu wykresów oraz wyznaczanie siły sprężystości i przyspieszenia maksymalnego dla pionowej sprężyny.

```derivation
prediction:
  question: 'Wykres wychylenia przecina oś czasu od góry. Jaka jest w tej chwili prędkość?'
  choices:
    - label: 'Równa zeru'
      correct: false
      feedback: 'Zero odczytujesz z wysokości punktu. Prędkość odczytasz z nachylenia. Znajdź położenie, w którym styczna jest pozioma.'
    - label: 'Ujemna, o największym module'
      correct: true
      feedback: 'Prędkość to nachylenie stycznej do $x(t)$. Przy przejściu przez równowagę wykres opada najszybciej, zatem $v=-\omega A$.'
title: 'Przykład 1: Odczyt wszystkich parametrów i obliczenie stanu ruchu z równania x(t)'
intro: 'Wychylenie drgającego ciężarka (w metrach) opisuje w zależności od czasu $t$ (w sekundach) równanie $x(t) = 0{,}08\sin\left(5\pi t + \frac{\pi}{2}\right)$. Wyznacz: a) amplitudę $A$, częstość kołową $\omega$, okres $T$, częstotliwość $f$, fazę początkową $\varphi_0$ oraz wartości maksymalne $v_{\max}$ i $a_{\max}$, b) położenie $x$, składową prędkości $v_x$ i składową przyspieszenia $a_x$ w chwili $t_1 = 0{,}10\ \text{s}$.'
idea: 'Porównujemy dane równanie bezpośrednio z postacią ogólną $x(t) = A\sin(\omega t + \varphi_0)$, aby odczytać $A$, $\omega$ i $\varphi_0$, po czym wyliczamy $T$, $f$, $v_{\max}$, $a_{\max}$ oraz zapisujemy równania $v_x(t)$ i $a_x(t)$ i wstawiamy $t_1 = 0{,}10\ \text{s}$.'
parts:
  - label: 'a) Parametry ruchu i wartości maksymalne'
    task: 'A,\ \omega,\ T,\ f,\ \varphi_0,\ v_{\max},\ a_{\max} = \;?'
    steps:
      - text: 'Porównujemy równanie z zadania ze wzorem ogólnym $x(t) = A\sin(\omega t + \varphi_0)$:'
        eq: 'x(t) = 0{,}08\sin\left(5\pi t + \frac{\pi}{2}\right)'
        op: 'Odczytujemy bezpośrednio $A$, $\omega$ oraz $\varphi_0$ wraz z ich jednostkami SI'
        why: 'Współczynnik przed sinusem to amplituda $A$ (w metrach), współczynnik przy czasie $t$ to częstość kołowa $\omega$ (w $\text{rad/s}$), a stały składnik w argumencie to faza początkowa $\varphi_0$ (w radianach).'
      - eq: '\begin{gathered} A = 0{,}08\ \text{m} = 8{,}0\ \text{cm} \\ \omega = 5\pi\ \text{rad/s} \approx 15{,}7\ \text{rad/s}, \quad \varphi_0 = \frac{\pi}{2}\ \text{rad} \end{gathered}'
        op: 'Wyznaczamy okres $T$ ze wzoru $\omega = \frac{2\pi}{T}$ oraz częstotliwość $f = \frac{1}{T}$'
        why: 'Okres jest czasem pełnego obrotu fazy o $2\pi$ radianów.'
      - eq: '\begin{gathered} T = \frac{2\pi}{\omega} = \frac{2\pi\ \text{rad}}{5\pi\ \text{rad/s}} = 0{,}40\ \text{s} \\ f = \frac{1}{T} = \frac{1}{0{,}40\ \text{s}} = 2{,}5\ \text{Hz} \end{gathered}'
        op: 'Obliczamy maksymalną wartość prędkości $v_{\max} = \omega A$ (z kontrolą jednostek)'
        why: 'Jednostka iloczynu $\omega A$ to $\frac{\text{rad}}{\text{s}}\cdot\text{m} = \text{m/s}$, ponieważ radian jest miarą bezwymiarową.'
      - eq: '\begin{gathered} v_{\max} = \omega A = 5\pi\ \text{rad/s} \cdot 0{,}08\ \text{m} \\ = 0{,}40\pi\ \text{m/s} \approx 1{,}26\ \text{m/s} \end{gathered}'
        op: 'Obliczamy maksymalną wartość przyspieszenia $a_{\max} = \omega^2 A$'
        why: 'Jednostka iloczynu $\omega^2 A$ to $\frac{1}{\text{s}^2}\cdot\text{m} = \text{m/s}^2$.'
      - eq: '\begin{gathered} a_{\max} = \omega^2 A = (5\pi\ \text{rad/s})^2 \cdot 0{,}08\ \text{m} \\ = 25\pi^2 \cdot 0{,}08\ \text{m/s}^2 = 2{,}0\pi^2\ \text{m/s}^2 \end{gathered}'
        op: 'Podstawiamy $\pi^2 \approx 9{,}87$ i zbieramy wyznaczone wielkości'
    final: '\begin{gathered} A = 0{,}08\ \text{m}, \quad \omega = 5\pi\ \text{rad/s}, \quad T = 0{,}40\ \text{s}, \quad f = 2{,}5\ \text{Hz}, \\ \varphi_0 = \frac{\pi}{2}\ \text{rad}, \quad v_{\max} \approx 1{,}26\ \text{m/s}, \quad a_{\max} \approx 19{,}7\ \text{m/s}^2 \end{gathered}'
  - label: 'b) Stan ruchu w chwili t₁ = 0,10 s'
    task: 'x(0{,}10\ \text{s}),\ v_x(0{,}10\ \text{s}),\ a_x(0{,}10\ \text{s}) = \;?'
    steps:
      - text: 'Obliczamy najpierw fazę drgań $\varphi(t_1)$ w chwili $t_1 = 0{,}10\ \text{s}$:'
        eq: '\begin{gathered} \varphi(t_1) = 5\pi\ \text{rad/s} \cdot 0{,}10\ \text{s} + \frac{\pi}{2}\ \text{rad} \\ = \frac{\pi}{2} + \frac{\pi}{2} = \pi\ \text{rad} \end{gathered}'
        op: 'Podstawiamy fazę $\varphi(t_1) = \pi$ do wzoru na położenie $x(t) = A\sin\varphi(t)$'
        why: 'Wartość $\sin\pi$ jest dokładnie równa $0$.'
      - eq: 'x(0{,}10\ \text{s}) = 0{,}08\ \text{m} \cdot \sin(\pi) = 0\ \text{m}'
        op: 'Podstawiamy $\varphi(t_1) = \pi$ do wzoru na składową prędkości $v_x(t) = v_{\max}\cos\varphi(t)$'
        why: 'Wartość $\cos\pi$ wynosi $-1$, więc ciało mija położenie równowagi w stronę ujemną osi $Ox$.'
      - eq: '\begin{gathered} v_x(0{,}10\ \text{s}) = 0{,}40\pi\ \text{m/s} \cdot \cos(\pi) \\ = -0{,}40\pi\ \text{m/s} \approx -1{,}26\ \text{m/s} \end{gathered}'
        op: 'Wyznaczamy składową przyspieszenia z zależności $a_x(t) = -\omega^2 x(t)$'
        why: 'W położeniu równowagi ($x = 0$) siła zwracająca jest równa zeru, więc przyspieszenie również musi wynosić zero.'
      - eq: 'a_x(0{,}10\ \text{s}) = -(5\pi\ \text{rad/s})^2 \cdot 0\ \text{m}'
        op: 'Zapisujemy końcowy wynik dla chwili $t_1 = 0{,}10\ \text{s}$'
    final: '\begin{gathered} x = 0\ \text{m}, \quad v_x \approx -1{,}26\ \text{m/s}, \\ a_x = 0\ \text{m/s}^2 \end{gathered}'
result: 'Oscylator ma $A = 8{,}0\ \text{cm}$, $T = 0{,}40\ \text{s}$, $f = 2{,}5\ \text{Hz}$, $\varphi_0 = \frac{\pi}{2}$, $v_{\max} \approx 1{,}26\ \text{m/s}$ i $a_{\max} \approx 19{,}7\ \text{m/s}^2$. Ponieważ $t_1 = 0{,}10\ \text{s} = \frac{T}{4}$, a ciało wystartowało z $+A$ (bo $\sin\frac{\pi}{2} = 1$), po ćwierci okresu mija równowagę ($x = 0, a_x = 0$) w stronę ujemną z maksymalną szybkością ($v_x \approx -1{,}26\ \text{m/s}$).'
```

```derivation
title: 'Przykład 2: Zapis równania z wykresu i porównanie faz trzech oscylatorów'
intro: 'Trzy oscylatory harmoniczne (I, II oraz III) drgają z jednakową amplitudą $A = 6{,}0\ \text{cm}$ i jednakowym okresem $T = 0{,}80\ \text{s}$. Z wykresów $x(t)$ odczytano warunki początkowe w chwili $t = 0$: oscylator II znajduje się w $x_2(0) = 0$ i porusza się w stronę dodatnią ($v_{2x}(0) > 0$), oscylator I startuje z maksymalnego wychylenia dodatniego $x_1(0) = +6{,}0\ \text{cm}$, a oscylator III z maksymalnego wychylenia ujemnego $x_3(0) = -6{,}0\ \text{cm}$. Zapisz równania $x_1(t)$, $x_2(t)$, $x_3(t)$ w postaci sinusowej oraz wyznacz różnice faz $\Delta\varphi_{12} = \varphi_1 - \varphi_2$ i $\Delta\varphi_{31} = \varphi_3 - \varphi_1$.'
idea: 'Wyznaczamy wspólną częstość kołową $\omega = \frac{2\pi}{T}$, a następnie dla każdego oscylatora dobieramy fazę początkową $\varphi_0 \in [0; 2\pi)$ tak, aby równania $x(0)$ i znak $v_x(0)$ zgadzały się z wykresem.'
parts:
  - label: 'a) Wspólna częstość kołowa i równania trzech oscylatorów'
    task: 'x_1(t),\ x_2(t),\ x_3(t) = \;?'
    steps:
      - text: 'Zamieniamy amplitudę na metry ($A = 0{,}060\ \text{m}$) i obliczamy wspólną częstość kołową $\omega$:'
        eq: '\omega = \frac{2\pi}{T} = \frac{2\pi\ \text{rad}}{0{,}80\ \text{s}} = 2{,}5\pi\ \text{rad/s}'
        op: 'Wyznaczamy fazę początkową oscylatora II z warunków $x_2(0) = 0$ i $v_{2x}(0) > 0$'
        why: 'Równanie $A\sin\varphi_{0,2} = 0$ spełniają kąty $0$ i $\pi$, lecz dodatnia prędkość początkowa $\omega A\cos\varphi_{0,2} > 0$ wymaga $\cos\varphi_{0,2} > 0$, czyli $\varphi_{0,2} = 0$.'
      - eq: 'x_2(t) = 0{,}060\sin(2{,}5\pi t)\ [\text{m}]'
        op: 'Wyznaczamy fazę początkową oscylatora I z warunku $x_1(0) = +A$'
        why: 'Równość $A\sin\varphi_{0,1} = +A$ daje $\sin\varphi_{0,1} = 1$, co w przedziale $[0; 2\pi)$ spełnia wyłącznie $\varphi_{0,1} = \frac{\pi}{2}$ (równoważnie $x_1(t) = 0{,}060\cos(2{,}5\pi t)$).'
      - eq: 'x_1(t) = 0{,}060\sin\left(2{,}5\pi t + \frac{\pi}{2}\right)\ [\text{m}]'
        op: 'Wyznaczamy fazę początkową oscylatora III z warunku $x_3(0) = -A$'
        why: 'Równość $A\sin\varphi_{0,3} = -A$ daje $\sin\varphi_{0,3} = -1$, co w przedziale $[0; 2\pi)$ spełnia wyłącznie $\varphi_{0,3} = \frac{3\pi}{2}$ (równoważnie $-\frac{\pi}{2}$, czyli $-0{,}060\cos(2{,}5\pi t)$).'
      - eq: 'x_3(t) = 0{,}060\sin\left(2{,}5\pi t + \frac{3\pi}{2}\right)\ [\text{m}]'
        op: 'Zbieramy wszystkie trzy równania razem (z czasem $t$ w sekundach)'
    final: '\begin{gathered} x_1(t) = 0{,}060\sin\left(2{,}5\pi t + \frac{\pi}{2}\right)\ [\text{m}] \\ x_2(t) = 0{,}060\sin(2{,}5\pi t)\ [\text{m}] \\ x_3(t) = 0{,}060\sin\left(2{,}5\pi t + \frac{3\pi}{2}\right)\ [\text{m}] \end{gathered}'
  - label: 'b) Przesunięcia fazowe między oscylatorami'
    task: '\Delta\varphi_{12},\ \Delta\varphi_{31} = \;?'
    steps:
      - text: 'Obliczamy różnicę faz między oscylatorem I a II:'
        eq: '\Delta\varphi_{12} = \varphi_1(t) - \varphi_2(t) = \frac{\pi}{2} - 0 = \frac{\pi}{2}\ \text{rad}'
        op: 'Obliczamy różnicę faz między oscylatorem III a I'
        why: 'Składnik $2{,}5\pi t$ skraca się, więc różnica faz dwóch drgań o tej samej częstości jest stała w czasie.'
      - eq: '\Delta\varphi_{31} = \varphi_3(t) - \varphi_1(t) = \frac{3\pi}{2} - \frac{\pi}{2}'
        op: 'Wykonujemy odejmowanie i interpretujemy wynik fizycznie'
    final: '\Delta\varphi_{12} = \frac{\pi}{2}\ \text{rad}, \qquad \Delta\varphi_{31} = \pi\ \text{rad}'
result: 'Oscylator I wyprzedza oscylator II o ćwierć okresu ($\Delta\varphi_{12} = \frac{\pi}{2}$), natomiast oscylatory III i I mają różnicę faz równą $\pi$, czyli drgają dokładnie w **fazie przeciwnej** – ich wykresy są swoimi lustrzanymi odbiciami względem osi czasu.'
```

```derivation
title: 'Przykład 3: Współczynnik sprężystości, przyspieszenie maksymalne i największa siła sprężystości'
intro: 'Ciężarek o masie $m = 0{,}25\ \text{kg}$ zawieszony spokojnie na pionowej lekkiej sprężynie wydłuża ją statycznie o $\Delta l_0 = 5{,}0\ \text{cm}$. Następnie ciężarek odciągnięto z położenia równowagi w dół o $A = 4{,}0\ \text{cm}$ i puszczono bez prędkości początkowej (przyjmujemy $g = 10\ \text{m/s}^2$, brak oporów ruchu). Oblicz: a) współczynnik sprężystości $k$, b) maksymalną wartość siły wypadkowej $F_{\text{wyp},\max}$ i maksymalne przyspieszenie $a_{\max}$, c) maksymalną wartość samej siły sprężystości $F_{s,\max}$ w dolnym punkcie zwrotnym.'
idea: 'W położeniu równowagi siła sprężystości równoważy ciężar ($k\Delta l_0 = mg$), co pozwala wyznaczyć $k$. Podczas drgań wokół tego położenia siła wypadkowa spełnia prawo Hooke''a $F_{\text{wyp},\max} = kA$, lecz całkowite rozciągnięcie sprężyny w najniższym punkcie wynosi $\Delta l_0 + A$!'
parts:
  - label: 'a) Współczynnik sprężystości k'
    task: 'k = \;?'
    steps:
      - text: 'W statycznym położeniu równowagi ciężar skierowany w dół jest równoważony przez siłę sprężystości skierowaną w górę:'
        eq: 'k \Delta l_0 = m g'
        op: 'Dzielimy obie strony przez $\Delta l_0 > 0$'
        why: 'Wyznaczamy wzór symboliczny na współczynnik sprężystości przed podstawieniem danych.'
      - eq: 'k = \frac{m g}{\Delta l_0}'
        op: 'Zamieniamy $\Delta l_0 = 5{,}0\ \text{cm} = 0{,}050\ \text{m}$, kontrolujemy jednostki i podstawiamy dane'
        why: 'Jednostka to $\frac{\text{kg}\cdot\text{m/s}^2}{\text{m}} = \frac{\text{N}}{\text{m}}$ – zgodna z jednostką współczynnika sprężystości.'
      - eq: '\begin{gathered} k = \frac{0{,}25\ \text{kg} \cdot 10\ \text{m/s}^2}{0{,}050\ \text{m}} \\ = \frac{2{,}5\ \text{N}}{0{,}050\ \text{m}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'k = 50\ \text{N/m}'
  - label: 'b) Maksymalna siła wypadkowa i maksymalne przyspieszenie'
    task: 'F_{\text{wyp},\max},\ a_{\max} = \;?'
    steps:
      - text: 'Wokół statycznego położenia równowagi wartość siły wypadkowej (różnicy siły sprężystości i ciężaru) jest wprost proporcjonalna do wychylenia $|x|$, więc osiąga maksimum dla $|x| = A$. Z drugiej zasady dynamiki Newtona zapisujemy wzory ogólne:'
        eq: 'F_{\text{wyp},\max} = k A, \qquad a_{\max} = \frac{F_{\text{wyp},\max}}{m} = \frac{k A}{m}'
        op: 'Kontrolujemy jednostki i podstawiamy $k = 50\ \text{N/m}$, $A = 0{,}040\ \text{m}$ oraz $m = 0{,}25\ \text{kg}$'
        why: 'Jednostka siły to $\frac{\text{N}}{\text{m}}\cdot\text{m} = \text{N}$, a jednostka przyspieszenia to $\frac{\text{N}}{\text{kg}} = \text{m/s}^2$.'
      - eq: '\begin{gathered} F_{\text{wyp},\max} = 50\ \text{N/m} \cdot 0{,}040\ \text{m} = 2{,}0\ \text{N} \\ a_{\max} = \frac{2{,}0\ \text{N}}{0{,}25\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'F_{\text{wyp},\max} = 2{,}0\ \text{N}, \qquad a_{\max} = 8{,}0\ \text{m/s}^2'
  - label: 'c) Największa wartość siły sprężystości'
    task: 'F_{s,\max} = \;?'
    steps:
      - text: 'W dolnym punkcie zwrotnym sprężyna jest rozciągnięta o sumę wydłużenia statycznego $\Delta l_0$ i amplitudy $A$:'
        eq: 'F_{s,\max} = k(\Delta l_0 + A) = mg + kA'
        op: 'Podstawiamy wartości $\Delta l_0 = 0{,}050\ \text{m}$ i $A = 0{,}040\ \text{m}$'
        why: 'Siła sprężystości musi tu jednocześnie równoważyć ciężar $2{,}5\ \text{N}$ i zapewnić skierowaną w górę siłę wypadkową $2{,}0\ \text{N}$.'
      - eq: '\begin{gathered} F_{s,\max} = 50\ \text{N/m} \cdot (0{,}050\ \text{m} + 0{,}040\ \text{m}) \\ = 50 \cdot 0{,}090\ \text{N} \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'F_{s,\max} = 4{,}5\ \text{N}'
result: 'Współczynnik sprężystości wynosi $k = 50\ \text{N/m}$, maksymalna siła wypadkowa to $2{,}0\ \text{N}$ (dająca $a_{\max} = 8{,}0\ \text{m/s}^2$), natomiast w dolnym punkcie sprężyna działa na ciężarek aż siłą $4{,}5\ \text{N}$ – odróżnianie siły wypadkowej od całkowitej siły sprężystości na pionowej sprężynie chroni przed częstym błędem egzaminacyjnym!'
```

## Zadania do samodzielnej próby

Rozwiąż najpierw każde zadanie samodzielnie na kartce, a dopiero potem odsłoń wskazówkę i pełny tok obliczeń.

```reveal
title: 'Zadanie 1: Analiza równania cosinusowego x(t)'
prompt: 'Położenie drgającego punktu materialnego (w metrach) dane jest w funkcji czasu $t$ (w sekundach) równaniem $x(t) = 0{,}12\cos(4\pi t)$. Oblicz: a) amplitudę $A$, okres $T$, częstotliwość $f$ oraz wartości maksymalne $v_{\max}$ i $a_{\max}$, b) położenie $x$, składową prędkości $v_x$ i składową przyspieszenia $a_x$ w chwili $t = 0{,}125\ \text{s}$.'
hint: 'Dla równania $x(t) = A\cos(\omega t)$ prędkość wyraża się wzorem $v_x(t) = -\omega A\sin(\omega t)$, a przyspieszenie wzorem $a_x(t) = -\omega^2 x(t)$. Sprawdź, jaką częścią okresu $T$ jest chwila $t = 0{,}125\ \text{s}$!'
idea: 'Odczytujemy $A = 0{,}12\ \text{m}$ i $\omega = 4\pi\ \text{rad/s}$, obliczamy $T$, $f$, $v_{\max}$ i $a_{\max}$, a następnie zauważamy, że w chwili $t = 0{,}125\ \text{s}$ faza wynosi $\frac{\pi}{2}$ (dokładnie ćwierć okresu).'
parts:
  - label: 'a) Parametry ruchu i wartości maksymalne'
    task: 'A,\ T,\ f,\ v_{\max},\ a_{\max} = \;?'
    steps:
      - text: 'Porównujemy $x(t) = 0{,}12\cos(4\pi t)$ ze wzorem ogólnym $x(t) = A\cos(\omega t)$:'
        eq: 'A = 0{,}12\ \text{m} = 12\ \text{cm}, \qquad \omega = 4\pi\ \text{rad/s}'
        op: 'Zapisujemy wzory na okres $T$, częstotliwość $f$ oraz wartości maksymalne $v_{\max}$ i $a_{\max}$'
        why: 'Częstość kołowa $\omega$ wiąże się z okresem wzorem $\omega = \frac{2\pi}{T}$, a amplitudy prędkości i przyspieszenia wynoszą odpowiednio $\omega A$ oraz $\omega^2 A$.'
      - eq: 'T = \frac{2\pi}{\omega}, \quad f = \frac{1}{T}, \quad v_{\max} = \omega A, \quad a_{\max} = \omega^2 A'
        op: 'Kontrolujemy jednostki SI i podstawiamy $A = 0{,}12\ \text{m}$ oraz $\omega = 4\pi\ \text{rad/s}$'
        why: 'Jednostki wyników to kolejno $\text{s}$, $\text{Hz}$, $\text{m/s}$ oraz $\text{m/s}^2$.'
      - eq: '\begin{gathered} T = \frac{2\pi}{4\pi\ \text{rad/s}} = 0{,}50\ \text{s}, \qquad f = \frac{1}{0{,}50\ \text{s}} = 2{,}0\ \text{Hz} \\ v_{\max} = 4\pi\ \text{rad/s} \cdot 0{,}12\ \text{m} = 0{,}48\pi\ \text{m/s} \\ a_{\max} = (4\pi\ \text{rad/s})^2 \cdot 0{,}12\ \text{m} = 1{,}92\pi^2\ \text{m/s}^2 \end{gathered}'
        op: 'Podstawiamy $\pi \approx 3{,}1416$ ($\pi^2 \approx 9{,}8696$) i zaokrąglamy wyniki do trzech cyfr znaczących'
    final: '\begin{gathered} A = 0{,}12\ \text{m}, \quad T = 0{,}50\ \text{s}, \quad f = 2{,}0\ \text{Hz}, \\ v_{\max} \approx 1{,}51\ \text{m/s}, \quad a_{\max} \approx 18{,}9\ \text{m/s}^2 \end{gathered}'
  - label: 'b) Stan ruchu w chwili t = 0,125 s'
    task: 'x,\ v_x,\ a_x \text{ dla } t = 0{,}125\ \text{s}'
    steps:
      - text: 'Obliczamy argument funkcji trygonometrycznych w chwili $t = 0{,}125\ \text{s} = \frac{1}{8}\ \text{s}$:'
        eq: '\omega t = 4\pi\ \text{rad/s} \cdot \frac{1}{8}\ \text{s} = \frac{\pi}{2}\ \text{rad}'
        op: 'Podstawiamy $\omega t = \frac{\pi}{2}$ do wzorów na $x(t)$, $v_x(t)$ i $a_x(t)$'
        why: 'Mamy $\cos\frac{\pi}{2} = 0$ oraz $\sin\frac{\pi}{2} = 1$.'
      - eq: '\begin{gathered} x(0{,}125\ \text{s}) = 0{,}12\ \text{m} \cdot \cos\frac{\pi}{2} = 0\ \text{m} \\ v_x(0{,}125\ \text{s}) = -0{,}48\pi\ \text{m/s} \cdot \sin\frac{\pi}{2} = -0{,}48\pi\ \text{m/s} \end{gathered}'
        op: 'Obliczamy $a_x = -\omega^2 x$ i zapisujemy wartości przybliżone'
    final: 'x = 0\ \text{m}, \quad v_x \approx -1{,}51\ \text{m/s}, \quad a_x = 0\ \text{m/s}^2'
result: 'Okres wynosi $0{,}50\ \text{s}$, więc po $0{,}125\ \text{s}$ (ćwierci okresu) punkt startujący z $+12\ \text{cm}$ mija położenie równowagi w stronę ujemną z maksymalną szybkością $1{,}51\ \text{m/s}$ przy zerowym przyspieszeniu.'
```

```reveal
title: 'Zadanie 2: Wyznaczenie okresu i amplitudy ze związku a = −ω²x'
prompt: 'Punkt materialny wykonuje drgania harmoniczne wzdłuż osi $Ox$. W pewnej chwili przy wychyleniu $x_1 = +5{,}0\ \text{cm}$ składowa jego przyspieszenia wynosi $a_{1x} = -5{,}0\ \text{m/s}^2$. Wiedząc dodatkowo, że maksymalna wartość prędkości oscylatora wynosi $v_{\max} = 0{,}80\ \text{m/s}$, oblicz: a) częstość kołową $\omega$ oraz okres drgań $T$, b) amplitudę $A$ tych drgań.'
hint: 'Skorzystaj najpierw z podstawowego równania ruchu harmonicznego $a_x = -\omega^2 x$ (pamiętaj o zamianie centymetrów na metry!), a gdy znajdziesz $\omega$, użyj wzoru $v_{\max} = \omega A$.'
idea: 'Z jednego pomiaru pary $(x_1, a_{1x})$ wyznaczamy jednoznacznie $\omega^2$, a znajomość $\omega$ i $v_{\max}$ daje od razu amplitudę $A$.'
parts:
  - label: 'a) Częstość kołowa i okres drgań'
    task: '\omega,\ T = \;?'
    steps:
      - text: 'Zapisujemy równanie kinematyczne ruchu harmonicznego dla podanej chwili:'
        eq: 'a_{1x} = -\omega^2 x_1'
        op: 'Dzielimy obie strony przez $-x_1 \neq 0$, aby wyznaczyć $\omega^2$'
        why: 'Znak minus w $a_{1x}$ i znak minus we wzorze znoszą się, dając dodatnią wartość $\omega^2$.'
      - eq: '\omega^2 = -\frac{a_{1x}}{x_1}'
        op: 'Zamieniamy $x_1 = 5{,}0\ \text{cm} = 0{,}050\ \text{m}$ i podstawiamy dane'
        why: 'Jednostka $\omega^2$ to $\frac{\text{m/s}^2}{\text{m}} = \frac{1}{\text{s}^2}$, więc po spierwiastkowaniu otrzymamy $\text{rad/s}$.'
      - eq: '\omega^2 = -\frac{-5{,}0\ \text{m/s}^2}{0{,}050\ \text{m}} = 100\ \text{rad}^2/\text{s}^2'
        op: 'Wyciągamy dodatni pierwiastek kwadratowy i wyznaczamy okres $T = \frac{2\pi}{\omega}$'
        why: 'Częstość kołowa jest z definicji dodatnia ($\omega > 0$).'
      - eq: '\omega = 10\ \text{rad/s}, \qquad T = \frac{2\pi}{10\ \text{rad/s}} = \frac{\pi}{5}\ \text{s}'
        op: 'Przybliżamy $\pi \approx 3{,}14$'
    final: '\omega = 10\ \text{rad/s}, \qquad T \approx 0{,}63\ \text{s}'
  - label: 'b) Amplituda drgań'
    task: 'A = \;?'
    steps:
      - text: 'Korzystamy ze wzoru na maksymalną wartość prędkości:'
        eq: 'v_{\max} = \omega A'
        op: 'Dzielimy obie strony przez $\omega > 0$'
        why: 'Wyznaczamy amplitudę na literach przed podstawieniem liczb.'
      - eq: 'A = \frac{v_{\max}}{\omega}'
        op: 'Podstawiamy $v_{\max} = 0{,}80\ \text{m/s}$ oraz $\omega = 10\ \text{rad/s}$ i sprawdzamy jednostkę'
        why: 'Jednostka to $\frac{\text{m/s}}{1/\text{s}} = \text{m}$.'
      - eq: 'A = \frac{0{,}80\ \text{m/s}}{10\ \text{rad/s}}'
        op: 'Wykonujemy dzielenie i sprawdzamy warunek fizyczny $|x_1| \le A$'
    final: 'A = 0{,}080\ \text{m} = 8{,}0\ \text{cm}'
result: 'Oscylator drga z częstością kołową $\omega = 10\ \text{rad/s}$ ($T \approx 0{,}63\ \text{s}$) i amplitudą $A = 8{,}0\ \text{cm}$. Ponieważ $5{,}0\ \text{cm} < 8{,}0\ \text{cm}$, wynik jest w pełni spójny fizycznie.'
```

```reveal
title: 'Zadanie 3: Dwa oscylatory przesunięte w fazie o π/3'
prompt: 'Dwa oscylatory harmoniczne P i Q drgają z jednakową amplitudą $A = 10\ \text{cm}$ i jednakowym okresem $T = 1{,}2\ \text{s}$. Ruch oscylatora P opisuje równanie $x_P(t) = 0{,}10\sin\left(\frac{5\pi}{3}t\right)$ (w metrach i sekundach), a oscylator Q wyprzedza oscylator P w fazie o $\Delta\varphi = \frac{\pi}{3}\ \text{rad}$. Zapisz równanie $x_Q(t)$ oraz oblicz wychylenia obu oscylatorów w chwili $t = 0{,}10\ \text{s}$.'
hint: 'Skoro oscylator Q wyprzedza w fazie oscylator P o $\frac{\pi}{3}$, to jego faza w każdej chwili spełnia $\varphi_Q(t) = \varphi_P(t) + \frac{\pi}{3}$. Po podstawieniu $t = 0{,}10\ \text{s}$ otrzymasz znane kąty tablicowe $\frac{\pi}{6}$ oraz $\frac{\pi}{2}$!'
idea: 'Dopisujemy stałe przesunięcie $+\frac{\pi}{3}$ do fazy oscylatora P, a następnie podstawiamy $t = 0{,}10\ \text{s}$ i obliczamy dokładne wartości sinusa.'
steps:
  - text: 'Sprawdzamy zgodność częstości kołowej z okresem $T = 1{,}2\ \text{s}$: $\omega = \frac{2\pi}{1{,}2\ \text{s}} = \frac{5\pi}{3}\ \text{rad/s}$. Dodajemy przesunięcie fazowe $\Delta\varphi = +\frac{\pi}{3}$ do argumentu sinusa:'
    eq: 'x_Q(t) = 0{,}10\sin\left(\frac{5\pi}{3}t + \frac{\pi}{3}\right)\ [\text{m}]'
    op: 'Obliczamy fazę oscylatora P w chwili $t = 0{,}10\ \text{s}$'
    why: 'Wstawiamy $t = 0{,}10\ \text{s} = \frac{1}{10}\ \text{s}$ do wyrażenia $\frac{5\pi}{3}t$.'
  - eq: '\varphi_P(0{,}10\ \text{s}) = \frac{5\pi}{3} \cdot \frac{1}{10} = \frac{\pi}{6}\ \text{rad}'
    op: 'Wyznaczamy wychylenie oscylatora P, korzystając z $\sin\frac{\pi}{6} = \frac{1}{2}$'
    why: 'Kąt $\frac{\pi}{6}\ \text{rad}$ odpowiada dokładnie $30^\circ$.'
  - eq: '\begin{gathered} x_P(0{,}10\ \text{s}) = 0{,}10\ \text{m} \cdot \sin\frac{\pi}{6} \\ = 0{,}10\ \text{m} \cdot 0{,}5 = 0{,}050\ \text{m} = 5{,}0\ \text{cm} \end{gathered}'
    op: 'Obliczamy fazę oscylatora Q w tej samej chwili $t = 0{,}10\ \text{s}$'
    why: 'Sprowadzamy ułamki $\frac{\pi}{6}$ i $\frac{\pi}{3} = \frac{2\pi}{6}$ do wspólnego mianownika.'
  - eq: '\varphi_Q(0{,}10\ \text{s}) = \frac{\pi}{6} + \frac{\pi}{3} = \frac{3\pi}{6} = \frac{\pi}{2}\ \text{rad}'
    op: 'Wyznaczamy wychylenie oscylatora Q, korzystając z $\sin\frac{\pi}{2} = 1$'
    why: 'W tej chwili oscylator Q dociera dokładnie do swojego maksymalnego wychylenia.'
  - eq: 'x_Q(0{,}10\ \text{s}) = 0{,}10\ \text{m} \cdot \sin\frac{\pi}{2} = 0{,}10\ \text{m}'
    op: 'Zestawiamy oba wyniki końcowe'
final: '\begin{gathered} x_Q(t) = 0{,}10\sin\left(\frac{5\pi}{3}t + \frac{\pi}{3}\right)\ [\text{m}], \\ x_P(0{,}10\ \text{s}) = 5{,}0\ \text{cm}, \quad x_Q(0{,}10\ \text{s}) = 10\ \text{cm} \end{gathered}'
result: 'W chwili $t = 0{,}10\ \text{s}$ oscylator Q osiąga już pełną amplitudę $10\ \text{cm}$, podczas gdy opóźniony o $\frac{\pi}{3}$ oscylator P jest dopiero w połowie drogi ($5{,}0\ \text{cm}$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: prawo Hooke''a, kinematyka drgań i przesunięcie fazowe'
questions:
  - question: 'Dlaczego we wzorze na siłę sprężystości w ruchu harmonicznym $F_{sx} = -kx$ występuje znak minus?'
    options:
      - text: 'Ponieważ współczynnik sprężystości $k$ przyjmuje zawsze wartości ujemne.'
        feedback: 'Współczynnik sprężystości $k$ jest zawsze dodatni ($k > 0$), gdyż określa sztywność sprężyny.'
      - text: 'Ponieważ siła sprężystości hamuje ciało w każdej chwili ruchu, więc zawsze zmniejsza jego szybkość.'
        feedback: 'Gdy ciało wraca od punktu zwrotnego ku położeniu równowagi, siła sprężystości ma zwrot zgodny z prędkością i rozpędza ciało!'
      - text: 'Ponieważ wektor siły sprężystości ma zawsze zwrot przeciwny do wektora wychylenia od położenia równowagi – stale zwraca ciało ku $x = 0$.'
        correct: true
      - text: 'Ponieważ siła sprężystości działa wyłącznie wtedy, gdy wychylenie $x$ jest ujemne.'
        feedback: 'Siła sprężystości działa zarówno przy $x > 0$ (wtedy $F_{sx} < 0$), jak i przy $x < 0$ (wtedy $F_{sx} > 0$).'
    explanation: |
      Znak minus w prawie Hooke'a $F_{sx} = -kx$ zapisuje kluczową cechę siły zwracającej: dla $x > 0$ siła działa w stronę ujemną ($F_{sx} < 0$), a dla $x < 0$ w stronę dodatnią ($F_{sx} > 0$), zawsze celując ku położeniu równowagi $x = 0$.
  - question: 'Które zdanie **prawdziwie** opisuje składowe prędkości $v_x$ i przyspieszenia $a_x$ drgającego harmonicznie klocka w chwili, gdy znajduje się on w skrajnym dodatnim położeniu $x = +A$?'
    options:
      - text: '$v_x = 0$ oraz $a_x = -a_{\max}$ (przyspieszenie ma największą wartość i jest skierowane ku położeniu równowagi).'
        correct: true
      - text: '$v_x = 0$ oraz $a_x = 0$ (skoro klocek na chwilę stoi, jego przyspieszenie też musi być zerowe).'
        feedback: 'Klasyczna pułapka! Chwilowa prędkość wynosi zero, ale sprężyna jest najbardziej rozciągnięta, więc działa maksymalną siłą zwracającą i nadaje maksymalne przyspieszenie $a_x = -\omega^2 A$.'
      - text: '$v_x = +v_{\max}$ oraz $a_x = +a_{\max}$.'
        feedback: 'Maksymalną szybkość ciało ma w położeniu równowagi ($x = 0$), a nie w punkcie zwrotnym. Ponadto dla $x = +A$ przyspieszenie jest ujemne.'
      - text: '$v_x = -v_{\max}$ oraz $a_x = 0$.'
        feedback: 'Takie wartości występują przy mijaniu położenia równowagi ($x = 0$) w stronę ujemną, a nie w punkcie $x = +A$.'
    explanation: |
      W skrajnym położeniu $x = +A$ ciało zmienia zwrot ruchu, więc jego chwilowa prędkość wynosi $v_x = 0$. Jednocześnie z równania $a_x = -\omega^2 x$ otrzymujemy $a_x = -\omega^2 A = -a_{\max}$.
  - question: 'Oscylator harmoniczny drga zgodnie z równaniem $x(t) = 0{,}05\sin(10\pi t)\ [\text{m}]$. Ile wynoszą maksymalna wartość jego prędkości $v_{\max}$ oraz okres drgań $T$?'
    options:
      - text: '$v_{\max} = 0{,}05\ \text{m/s}$, $T = 10\ \text{s}$.'
        feedback: '$0{,}05\ \text{m}$ to amplituda $A$, a $10\pi\ \text{rad/s}$ to częstość kołowa $\omega$, nie okres!'
      - text: '$v_{\max} = 5\pi\ \text{m/s}$, $T = 0{,}50\ \text{s}$.'
        feedback: 'Sprawdź mnożenie: $10\pi \cdot 0{,}05 = 0{,}50\pi$, nie $5\pi$. Również $T = \frac{2\pi}{10\pi} = 0{,}20\ \text{s}$.'
      - text: '$v_{\max} = 0{,}50\ \text{m/s}$, $T = 0{,}20\ \text{s}$.'
        feedback: 'Zgubiono czynnik $\pi$ przy mnożeniu $\omega \cdot A = 10\pi \cdot 0{,}05 = 0{,}50\pi\ \text{m/s} \approx 1{,}57\ \text{m/s}$!'
      - text: '$v_{\max} = 0{,}50\pi\ \text{m/s} \approx 1{,}57\ \text{m/s}$, $T = 0{,}20\ \text{s}$.'
        correct: true
    explanation: |
      Z równania odczytujemy $A = 0{,}05\ \text{m}$ oraz $\omega = 10\pi\ \text{rad/s}$. Stąd:

      $$
      T = \frac{2\pi}{\omega} = \frac{2\pi}{10\pi\ \text{rad/s}} = 0{,}20\ \text{s}, \qquad v_{\max} = \omega A = 10\pi \cdot 0{,}05\ \text{m/s} = 0{,}50\pi\ \text{m/s} \approx 1{,}57\ \text{m/s}
      $$
  - question: 'Dwa oscylatory o tej samej amplitudzie i okresie drgają **w fazie przeciwnej**. Co dzieje się w chwili, gdy pierwszy oscylator mija położenie równowagi ($x_1 = 0$), poruszając się w stronę dodatnią ($v_{1x} = +v_{\max}$)?'
    options:
      - text: 'Drugi oscylator znajduje się w maksymalnym wychyleniu ujemnym $x_2 = -A$ i ma prędkość równą zeru.'
        feedback: 'Taka sytuacja odpowiada przesunięciu fazowemu o ćwierć okresu ($\frac{\pi}{2}$), a nie drganiom przeciwnym w fazie ($\pi$).'
      - text: 'Drugi oscylator również mija położenie równowagi ($x_2 = 0$), lecz porusza się w stronę ujemną ($v_{2x} = -v_{\max}$).'
        correct: true
      - text: 'Drugi oscylator mija położenie równowagi ze składową prędkości $v_{2x} = +v_{\max}$, dokładnie tak samo jak pierwszy.'
        feedback: 'Taki stan ruchu odpowiadałby drganiom zgodnym w fazie ($\Delta\varphi = 2k\pi$).'
      - text: 'Drugi oscylator znajduje się w maksymalnym wychyleniu dodatnim $x_2 = +A$.'
        feedback: 'Gdy pierwszy oscylator jest w równowadze, przesunięcie o $\pi$ przenosi fazę z $0$ na $\pi$, gdzie $\sin\pi = 0$ i $\cos\pi = -1$.'
    explanation: |
      Drgania przeciwne w fazie różnią się o $\Delta\varphi = \pi$, więc w każdej chwili $x_2(t) = -x_1(t)$ oraz $v_{2x}(t) = -v_{1x}(t)$. Gdy $x_1 = 0$ i $v_{1x} = +v_{\max}$, mamy $x_2 = 0$ i $v_{2x} = -v_{\max}$.
  - question: 'Jak zmieni się maksymalna wartość przyspieszenia $a_{\max}$ oscylatora harmonicznego, jeśli przy niezmienionej amplitudzie $A$ skrócimy okres drgań $T$ dwukrotnie?'
    options:
      - text: 'Wzrośnie dwukrotnie.'
        feedback: 'Dwukrotnie wzrośnie częstość kołowa $\omega = \frac{2\pi}{T}$ oraz maksymalna prędkość $v_{\max} = \omega A$, ale w $a_{\max} = \omega^2 A$ częstość występuje w kwadracie!'
      - text: 'Zmaleje dwukrotnie.'
        feedback: 'Krótszy okres oznacza szybsze drgania, więc przyspieszenie musi wzrosnąć, nie zmaleć.'
      - text: 'Wzrośnie czterokrotnie.'
        correct: true
      - text: 'Pozostanie bez zmian, ponieważ amplituda $A$ nie uległa zmianie.'
        feedback: 'Przyspieszenie maksymalne zależy zarówno od amplitudy $A$, jak i od kwadratu częstości kołowej: $a_{\max} = \frac{4\pi^2 A}{T^2}$.'
    explanation: |
      Ponieważ $a_{\max} = \omega^2 A = \frac{4\pi^2 A}{T^2}$, dwukrotne skrócenie okresu ($T' = \frac{T}{2}$) powoduje dwukrotny wzrost $\omega$ i czterokrotny wzrost maksymalnego przyspieszenia:

      $$
      a'_{\max} = \frac{4\pi^2 A}{(T/2)^2} = 4 \cdot \frac{4\pi^2 A}{T^2} = 4 a_{\max}
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Prawo Hooke'a i warunek ruchu harmonicznego:** siła zwracająca $F_{sx} = -kx$ nadaje ciału przyspieszenie $a_x = -\omega^2 x$, zawsze skierowane ku położeniu równowagi ($x = 0$) i proporcjonalne do wychylenia.
  - **Koło odniesienia:** ruch harmoniczny jest dokładnym rzutem ruchu jednostajnego po okręgu o promieniu $A$ i prędkości kątowej $\omega = \frac{2\pi}{T} = 2\pi f$ na jego średnicę.
  - **Równania kinematyczne:** $x(t) = A\sin(\omega t + \varphi_0)$, $v_x(t) = \omega A\cos(\omega t + \varphi_0)$, $a_x(t) = -\omega^2 A\sin(\omega t + \varphi_0) = -\omega^2 x(t)$, z wartościami maksymalnymi $v_{\max} = \omega A$ i $a_{\max} = \omega^2 A$.
  - **Relacje fazowe:** prędkość wyprzedza położenie o $\frac{\pi}{2}$ (ćwierć okresu), a przyspieszenie jest w fazie przeciwnej do położenia (przesunięte o $\pi$). W punktach zwrotnych $v_x = 0$, lecz $|a_x| = a_{\max}$; w równowadze $a_x = 0$, lecz $|v_x| = v_{\max}$.
  - **Przesunięcie fazowe:** $\Delta\varphi = 2k\pi$ oznacza drgania zgodne w fazie, a $\Delta\varphi = (2k+1)\pi$ drgania przeciwne w fazie.
```
