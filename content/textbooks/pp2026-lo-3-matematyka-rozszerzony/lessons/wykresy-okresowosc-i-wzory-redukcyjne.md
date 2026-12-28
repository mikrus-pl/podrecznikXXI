---
title: 'Wykresy sinusa, cosinusa i tangensa, okresowość i wzory redukcyjne bez kucia'
requirements: ["VII.2", "VII.3", "VII.4"]
minutes: 45
status: szkic
goals:
  - naszkicujesz wykresy funkcji sinus, cosinus i tangens oraz odczytasz z nich dziedzinę, zbiór wartości, okres podstawowy, miejsca zerowe, monotoniczność i parzystość lub nieparzystość,
  - wyjaśnisz geometryczne źródło okresowości oraz zastosujesz uniwersalną metodę wzorów redukcyjnych bez uczenia się kilkudziesięciu wzorów na pamięć,
  - odczytasz z wykresu rozwiązania prostych równań trygonometrycznych w zadanym przedziale i powiążesz je z nieskończoną serią okresową,
  - wykorzystasz kalkulator graficzny do stawiania hipotez o wykresach funkcji trygonometrycznych, ich weryfikacji oraz znajdowania kontrprzykładów.
keywords: [sinusoida, cosinusoida, tangensoida, okresowość, okres podstawowy, funkcja parzysta, funkcja nieparzysta, wzory redukcyjne, równanie trygonometryczne, kontrprzykład]
---

## Jak ruch po okręgu zamienia się w falę na wykresie?

Prąd przemienny w domowym gniazdku, drgania struny gitary, fale dźwiękowe i zmieniająca się w ciągu roku długość dnia mają jedną wspólną cechę: powtarzają się w stałych cyklach. Aby opisać takie zjawiska w fizyce, akustyce i elektronice, przenosimy funkcje trygonometryczne z pojedynczych kątów na oś liczbową jako wykresy fal.

Wyobraź sobie lampkę przyczepioną do obręczy diabelskiego młyna o promieniu $1$, który obraca się przeciwnie do ruchu wskazówek zegara. Kąt obrotu $x$ mierzymy w **radianach** – czyli jako długość łuku na okręgu o promieniu $1$ (pełny obrót $360^\circ$ to $2\pi$, a pół obrotu $180^\circ$ to $\pi$). Gdy zapisujemy pionową wysokość lampki $y = \sin x$ w zależności od kąta $x$, powstaje płynna, powtarzająca się fala zwana **sinusoidą**; zapisywanie wychylenia poziomego daje **cosinusoidę**.

Taki wykres otwiera zupełnie nowe możliwości: jednym spojrzeniem widzimy największe i najmniejsze wartości funkcji, a także **wszystkie** rozwiązania równań trygonometrycznych naraz. Uruchom poniższą scenę, aby zobaczyć, jak obrót punktu po okręgu rysuje falę na wykresie.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Z okręgu na wykres – sinusoida rysowana obrotem
caption: 'Naciśnij „Odtwarzaj” (ten sam przycisk zatrzymuje ruch) albo przeciągnij punkt P po okręgu. Wykres ma tę samą skalę co okrąg: wysokość punktu na wykresie to wysokość punktu P.'
height: 500
params: { tryb: wykres, od: 0, do: 360 }
controls:
  - id: funkcja
    label: Funkcja
    type: choice
    value: sin
    options: [{ value: sin, label: sinus }, { value: cos, label: cosinus }, { value: obie, label: obie }]
  - { id: alfa, label: Kąt x, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
  - { id: calosc, label: Pokaż cały wykres, type: toggle, value: false }
steps:
  - title: Lampka na obręczy
    text: 'Punkt $P$ to lampka na kole o promieniu $1$. Naciśnij **Odtwarzaj**: koło się obraca, a na wykresie zapisuje się wysokość lampki w zależności od kąta $x$ (w radianach).'
    state: { funkcja: sin, alfa: 0, calosc: false }
  - title: Wysokość to sin x
    text: 'Dla $x = \frac{\pi}{2}$ lampka jest na samej górze: $\sin\frac{\pi}{2} = 1$. Fioletowy odcinek przy okręgu i fioletowy słupek na wykresie mają tę samą długość.'
    focus: sinus
    state: { funkcja: sin, alfa: 90, calosc: false }
  - title: Pod osią
    text: 'Po przekroczeniu $\pi$ lampka schodzi pod poziom środka koła – sinus jest ujemny, a wykres schodzi pod oś $OX$. Najniżej jest dla $\frac{3\pi}{2}$.'
    state: { funkcja: sin, alfa: 270, calosc: false }
  - title: Jeden obrót – jedna fala
    text: 'Po pełnym obrocie $2\pi$ lampka wraca na start, a wykres zamyka jedną pełną falę: od $0$ przez $1$, $0$, $-1$ z powrotem do $0$.'
    state: { funkcja: sin, alfa: 360, calosc: false }
  - title: Cosinus – wychylenie w bok
    text: 'Zamiast wysokości zapisujemy teraz poziome wychylenie lampki, czyli błękitny odcinek o długości $\cos x$. Wykres startuje z $1$, bo lampka zaczyna najdalej w prawo.'
    focus: cosinus
    state: { funkcja: cos, alfa: 60, calosc: true }
  - title: Ta sama fala, przesunięta
    text: 'Obie krzywe mają ten sam kształt: cosinusoida to sinusoida przesunięta o $\frac{\pi}{2}$ w lewo. Przeciągnij punkt i porównaj: gdy jedna funkcja osiąga $\pm 1$, druga ma wartość $0$.'
    state: { funkcja: obie, alfa: 90, calosc: true }
parts:
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Punkt $P = (\cos x, \sin x)$ obiega go raz na $2\pi$.'
  - id: kat
    name: Kąt x
    text: 'Argument funkcji – miara łukowa kąta obrotu. Na wykresie odkładamy go na osi poziomej.'
  - id: sinus
    name: sin x – wysokość
    text: 'Druga współrzędna punktu $P$ i zarazem wysokość punktu na wykresie sinusa.'
  - id: cosinus
    name: cos x – wychylenie w bok
    text: 'Pierwsza współrzędna punktu $P$; na wykresie cosinusa odkładamy ją pionowo.'
  - id: wykres
    name: Wykres
    text: 'Gruba linia to część narysowana do bieżącego kąta $x$. Zbiór wartości sinusa i cosinusa to $[-1, 1]$ – punkt nie może wyjść poza okrąg.'
  - id: lacznik
    name: Ta sama wysokość
    text: 'Na szerokim ekranie (na przykład w trybie pełnoekranowym) okrąg i wykres stoją obok siebie, a przerywana linia łączy punkt $P$ z punktem wykresu sinusa: obie wysokości są równe $\sin x$.'
```

```recap
title: Zanim zaczniesz – przypomnij sobie własności funkcji i przesuwanie wykresów
prompt: Wykresy funkcji trygonometrycznych łączą język własności funkcji z geometrią okręgu jednostkowego. Rozwiń potrzebną kartę.
tabs:
  - label: Własności funkcji z wykresu
    text: 'Dziedzinę $D$ odczytujemy jako rzut wykresu na oś $OX$, zbiór wartości $ZW$ jako rzut wykresu na oś $OY$, a miejsca zerowe to argumenty, dla których wykres przecina oś $OX$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu (klasa I)
  - label: Przesuwanie wykresu o wektor
    text: 'Wykres funkcji $y = f(x - p) + q$ powstaje przez przesunięcie wykresu funkcji $y = f(x)$ o wektor $\vec{u} = [p, q]$: o $p$ wzdłuż osi $OX$ oraz o $q$ wzdłuż osi $OY$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Wróć do przesuwania wykresów (klasa II)
  - label: Kąty przyległe z poziomu podstawowego
    text: 'Dla kątów przyległych $\alpha$ oraz $180^\circ - \alpha$ zachodzą pierwsze poznane wzory redukcyjne: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$ oraz $\operatorname{tg}(180^\circ - \alpha) = -\operatorname{tg}\alpha$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kątów od 0° do 180°
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wykres cosinusa ma dokładnie taki sam kształt jak wykres sinusa – wystarczy przesunąć wykres $y = \cos x$ o $\frac{\pi}{2}$ w prawo, aby otrzymać $y = \sin x$. Natomiast znane wzory dla $180^\circ - \alpha$ są tylko jednym szczególnym przypadkiem ogólnej zasady symetrii na okręgu jednostkowym.'
```

## Wykresy, okresowość i parzystość funkcji sinus, cosinus oraz tangens

Zacznijmy od konkretnej tabeli wartości dla kluczowych kątów osiowych od $-\frac{\pi}{2}$ do $2\pi$, odczytanych bezpośrednio ze współrzędnych punktów $(1, 0)$, $(0, 1)$, $(-1, 0)$ i $(0, -1)$ na okręgu jednostkowym:

| Argument $x$ | $-\frac{\pi}{2}$ | $0$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $y = \sin x$ | $-1$ | $0$ | $1$ | $0$ | $-1$ | $0$ |
| $y = \cos x$ | $0$ | $1$ | $0$ | $-1$ | $0$ | $1$ |
| $y = \operatorname{tg} x$ | nie istnieje | $0$ | nie istnieje | $0$ | nie istnieje | $0$ |

Gdy zaznaczymy te punkty w układzie współrzędnych i dołożymy wartości pośrednie dla wielokrotności $\frac{\pi}{6}$ oraz $\frac{\pi}{4}$, otrzymamy fale sinusa i cosinusa oraz wykres tangensa – **tangensoidę**. Składa się ona z nieskończenie wielu identycznych gałęzi oddzielonych **asymptotami pionowymi** (prostymi pionowymi, do których wykres zbliża się dowolnie blisko, lecz nigdy ich nie przecina, bo w tych punktach $\cos x = 0$ i tangens nie istnieje):

```text
  y = sin x (okres podstawowy T = 2*pi)

   1 |       * (pi/2, 1)
     |     /   \
   0 +---*-------*-------*------> x
     |   0      pi \   / 2pi
  -1 |               * (3pi/2, -1)

  y = tg x (okres podstawowy T = pi; przerywane linie: asymptoty pionowe)

     |   :       / :       / :       /
   1 |   :      *  :      *  :      *
   0 +---:----*----:----*----:----*-----> x
     |   :   / 0   :   / pi  :   / 2pi
  -1 |   : *       : *       : *
       -pi/2     pi/2     3pi/2
```

Zanim przejdziesz do interaktywnego badania wykresów, poznaj dwie kluczowe własności widoczne na rysunku:

1. **Okresowość i okres podstawowy:** **funkcja okresowa** to funkcja, której wykres składa się z jednego fragmentu powtarzanego bez końca w prawo i w lewo. Najmniejsza dodatnia szerokość tego powtarzanego fragmentu to **okres podstawowy** $T$ (dla sinusa okresem jest też $4\pi$, ale okresem podstawowym jest dopiero najmniejsze przesunięcie $2\pi$). Po pełnym obrocie $2\pi$ punkt na okręgu wraca w to samo miejsce, więc dla sinusa i cosinusa $T = 2\pi$. Natomiast po półobrocie $\pi$ punkt $(x_0, y_0)$ przechodzi w $(-x_0, -y_0)$, a iloraz $\frac{-y_0}{-x_0} = \frac{y_0}{x_0}$ nie zmienia się – dlatego dla tangensa okres podstawowy wynosi $T = \pi$.
2. **Parzystość i nieparzystość funkcji:** **funkcja parzysta** daje ten sam wynik dla przeciwnych argumentów ($f(-x) = f(x)$), więc jej wykres jest symetryczny względem osi $OY$. **Funkcja nieparzysta** zmienia znak wyniku ($f(-x) = -f(x)$), więc jej wykres jest symetryczny względem punktu $(0, 0)$. Uwaga: funkcja może nie być ani parzysta, ani nieparzysta – nazwy pochodzą od symetrii potęg $x^2$ i $x^3$, a nie od liczb parzystych. Punkt kąta $-x$ na okręgu jest odbiciem punktu kąta $x$ w osi $OX$, ma więc tę samą współrzędną $x$ i przeciwną współrzędną $y$:
   - $\cos(-x) = \cos x$ – cosinus jest funkcją **parzystą** (symetria względem osi $OY$),
   - $\sin(-x) = -\sin x$ – sinus jest funkcją **nieparzystą** (symetria względem początku układu $(0, 0)$),
   - $\operatorname{tg}(-x) = -\operatorname{tg} x$ – tangens jest funkcją **nieparzystą** (symetria względem punktu $(0, 0)$).

Sprawdź teraz obie własności oraz asymptoty tangensa na połączonym rysunku okręgu i wykresu.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Okresowość i parzystość – co widać na okręgu
caption: 'Wykres w przedziale od −2π do 4π. Przeciągnij punkt na wykresie albo punkt P na okręgu. Wykres tangensa ma inną skalę pionową niż okrąg; różowe przerywane linie to asymptoty.'
height: 500
params: { tryb: wykres, od: -360, do: 720 }
controls:
  - id: funkcja
    label: Funkcja
    type: choice
    value: sin
    options: [{ value: sin, label: sinus }, { value: cos, label: cosinus }, { value: tg, label: tangens }, { value: obie, label: sin i cos }]
  - { id: alfa, label: Kąt x, type: slider, min: -360, max: 720, step: 15, value: 30, unit: '°' }
  - { id: okres, label: 'Pokaż x + kT', type: toggle, value: true }
  - { id: przeciwny, label: 'Pokaż kąt −x', type: toggle, value: false }
steps:
  - title: Po pełnym obrocie – ten sam punkt
    text: 'Dla $x = \frac{\pi}{6}$ punkt $P$ ma wysokość $\frac{1}{2}$. Dodanie $2\pi$ to pełny obrót: punkt wraca w to samo miejsce, więc wysokość się powtarza. Kółka na wykresie to $x - 2\pi$, $x + 2\pi$: $\sin(x + 2\pi) = \sin x$.'
    state: { funkcja: sin, alfa: 30, okres: true, przeciwny: false }
  - title: Krótszy obrót nie wystarczy
    text: 'Przeciągnij punkt o pół obrotu, do $\frac{7\pi}{6}$: $P$ jest po przeciwnej stronie okręgu, więc sinus zmienia znak. Dlatego **okresem podstawowym** sinusa i cosinusa jest dopiero $2\pi$.'
    state: { funkcja: sin, alfa: 210, okres: true, przeciwny: false }
  - title: Tangens powtarza się co π
    text: 'Tangens to iloraz $\frac{y}{x}$. Punkt naprzeciwko ma współrzędne $(-x, -y)$, a $\frac{-y}{-x} = \frac{y}{x}$ – oba punkty leżą na tej samej prostej przez środek. Dlatego $\operatorname{tg}(x + \pi) = \operatorname{tg} x$.'
    focus: okres
    state: { funkcja: tg, alfa: 45, okres: true, przeciwny: false }
  - title: Asymptoty tangensa
    text: 'Gdy $x$ zbliża się do $\frac{\pi}{2}$, punkt $P$ podchodzi pod oś $OY$: błękitny odcinek $x$ maleje do zera, więc iloraz $\frac{y}{x}$ rośnie bez ograniczeń. W samym $\frac{\pi}{2}$ tangens nie istnieje.'
    state: { funkcja: tg, alfa: 75, okres: false, przeciwny: false }
  - title: Rosnący, ale tylko na jednej gałęzi
    text: 'Porównaj $\operatorname{tg}\frac{\pi}{4} = 1$ z $\operatorname{tg}\frac{3\pi}{4} = -1$: argument większy, wartość mniejsza. Po drodze wykres przeskoczył asymptotę – tangens rośnie w każdym przedziale z osobna, a nie w całej dziedzinie.'
    state: { funkcja: tg, alfa: 135, okres: false, przeciwny: false }
  - title: Kąt przeciwny – odbicie w osi OX
    text: 'Punkt dla $-\frac{\pi}{6}$ to lustrzane odbicie punktu dla $\frac{\pi}{6}$ względem osi $OX$: to samo $x = \frac{\sqrt{3}}{2}$, przeciwne $y$. Stąd $\cos(-x) = \cos x$ (funkcja parzysta) i $\sin(-x) = -\sin x$ (nieparzysta).'
    focus: przeciwny
    state: { funkcja: obie, alfa: 30, okres: false, przeciwny: true }
parts:
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Każda własność wykresu ma tu swoją przyczynę: pełny obrót, punkt naprzeciwko, odbicie w osi.'
  - id: kat
    name: Kąt x
    text: 'Argument funkcji. Na wykresie odkładany na osi poziomej.'
  - id: wykres
    name: Wykres
    text: 'Sinus i cosinus mają dziedzinę $\mathbb{R}$ i zbiór wartości $[-1, 1]$; tangens nie istnieje dla $x = \frac{\pi}{2} + k\pi$ i przyjmuje każdą wartość rzeczywistą.'
  - id: okres
    name: Okres T
    text: 'Najmniejsze przesunięcie, po którym wartości się powtarzają: $2\pi$ dla sinusa i cosinusa, $\pi$ dla tangensa.'
  - id: przeciwny
    name: Kąt −x
    text: 'Odbicie punktu $P$ w osi $OX$. Cosinus (współrzędna $x$) zostaje, sinus (współrzędna $y$) zmienia znak.'
  - id: sinus
    name: sin x
    text: 'Wysokość punktu $P$.'
  - id: cosinus
    name: cos x
    text: 'Wychylenie punktu $P$ w bok.'
```

```callout
kind: definicja
title: Funkcja okresowa i okres podstawowy
text: |
  Funkcję $f$ o dziedzinie $D$ nazywamy **funkcją okresową**, jeśli istnieje liczba dodatnia $T > 0$ taka, że dla każdego argumentu $x \in D$ również liczby $x + T$ oraz $x - T$ należą do dziedziny $D$ i zachodzi równość:

  $$
  f(x + T) = f(x)
  $$

  Liczbę $T$ nazywamy **okresem** funkcji $f$, a najmniejszą dodatnią liczbę $T$ o tej własności nazywamy **okresem podstawowym** funkcji $f$.
```

Wszystkie najważniejsze własności trzech funkcji trygonometrycznych zbiera poniższa tabela porównawcza (symbol $k \in \mathbb{Z}$ oznacza dowolną liczbę całkowitą: $\dots, -2, -1, 0, 1, 2, \dots$).

| Własność | $y = \sin x$ | $y = \cos x$ | $y = \operatorname{tg} x$ |
| :--- | :--- | :--- | :--- |
| Dziedzina $D$ | $\mathbb{R}$ | $\mathbb{R}$ | $\mathbb{R} \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\right\}$ |
| Zbiór wartości $ZW$ | $[-1, 1]$ | $[-1, 1]$ | $\mathbb{R}$ |
| Okres podstawowy $T$ | $2\pi$ | $2\pi$ | $\pi$ |
| Miejsca zerowe | $x = k\pi$ ($k \in \mathbb{Z}$) | $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$) | $x = k\pi$ ($k \in \mathbb{Z}$) |
| Parzystość | nieparzysta: $\sin(-x) = -\sin x$ | parzysta: $\cos(-x) = \cos x$ | nieparzysta: $\operatorname{tg}(-x) = -\operatorname{tg} x$ |
| Wartość największa i najmniejsza | $y_{\max} = 1$, $y_{\min} = -1$ | $y_{\max} = 1$, $y_{\min} = -1$ | nie istnieją (funkcja nieograniczona) |
| Przedziały, w których funkcja rośnie ($k \in \mathbb{Z}$) | $\left[-\frac{\pi}{2} + 2k\pi,\; \frac{\pi}{2} + 2k\pi\right]$ | $[-\pi + 2k\pi,\; 2k\pi]$ | $\left(-\frac{\pi}{2} + k\pi,\; \frac{\pi}{2} + k\pi\right)$ |
| Asymptoty pionowe | brak | brak | proste $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$) |

```callout
kind: uwaga
title: Czy funkcja y = tg x jest rosnąca w całej swojej dziedzinie?
text: 'To klasyczna pułapka maturalna! Funkcja $y = \operatorname{tg} x$ rośnie na **każdym pojedynczym przedziale** $\left(-\frac{\pi}{2} + k\pi,\; \frac{\pi}{2} + k\pi\right)$ z osobna, ale **nie jest rosnąca w całej dziedzinie**. Wystarczy jeden **kontrprzykład** (czyli konkretny przykład liczbowy obalający ogólne zdanie): $\frac{\pi}{4} < \frac{3\pi}{4}$, lecz $\operatorname{tg}\frac{\pi}{4} = 1$, a $\operatorname{tg}\frac{3\pi}{4} = -1$. Przeskok przez asymptotę $x = \frac{\pi}{2}$ psuje **monotoniczność** (to, czy funkcja stale rośnie lub maleje) na sumie przedziałów.'
```

## Wzory redukcyjne bez kucia na pamięć – metoda trzech kroków

**Wzory redukcyjne** to reguły zamieniające funkcję trygonometryczną dużego albo złożonego kąta (np. $\frac{\pi}{2} \pm \alpha$, $\pi \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$, $2\pi - \alpha$) na funkcję prostszego kąta $\alpha$. W tablicach widnieją ich dziesiątki, ale kucie na pamięć prowadzi do pomyłek ze znakami. Każdy wzór redukcyjny wynika bowiem z prostych odbić i obrotów punktu $P = (\cos\alpha, \sin\alpha)$ na okręgu jednostkowym.

Sprawdź tę zamianę osi na konkretnym przykładzie. Dla kąta $\alpha = 30^\circ$ ($\frac{\pi}{6}$) punkt na okręgu to $P = \left(\frac{\sqrt{3}}{2},\; \frac{1}{2}\right)$. Obróć ramię kąta o $90^\circ$ przeciwnie do ruchu wskazówek zegara do kąta $120^\circ$ ($\frac{\pi}{2} + \frac{\pi}{6}$).

W nowym położeniu dłuższy odcinek $\frac{\sqrt{3}}{2}$ stoi pionowo w górę, a krótszy odcinek $\frac{1}{2}$ leży poziomo w lewo: nowy punkt to $P' = \left(-\frac{1}{2},\; \frac{\sqrt{3}}{2}\right)$. Odczytujemy stąd od razu dwie reguły:
- nowa wysokość $y' = \frac{\sqrt{3}}{2}$ równa się starej szerokości $\cos 30^\circ$, czyli $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$,
- nowa szerokość $x' = -\frac{1}{2}$ równa się minus starej wysokości $-\sin 30^\circ$, czyli $\cos\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$.

Zauważ, że przy obrocie o $90^\circ$ każda funkcja przechodzi w swoją **kofunkcję** – czyli funkcję „do pary” o uzupełniającej nazwie. Dla sinusa kofunkcją jest cosinus, a dla cosinusa sinus (dla tangensa jest nią odwrotność $\frac{1}{\operatorname{tg}\alpha}$, czyli cotangens).

```recap
title: Powiązanie wzorów redukcyjnych z symetriami w układzie współrzędnych
prompt: Odbicia i obroty o wielokrotności kąta prostego zmieniają wyłącznie znaki albo kolejność współrzędnych punktu na okręgu.
tabs:
  - label: Symetrie punktu w układzie
    text: 'Odbicie punktu $P = (x, y)$ względem osi $OX$ daje $(x, -y)$, odbicie względem osi $OY$ daje $(-x, y)$, a odbicie względem punktu $(0, 0)$ daje $(-x, -y)$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do symetrii w układzie współrzędnych
  - label: Jak to się łączy ze wzorami redukcyjnymi?
    text: 'Gdy odbijasz punkt $(\cos\alpha, \sin\alpha)$ względem osi lub środka (kąty $\pi \pm \alpha$, $2\pi - \alpha$), zmieniają się najwyżej znaki współrzędnych – nazwa funkcji zostaje. Gdy obracasz ramię o $90^\circ$ lub $270^\circ$ (kąty $\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$), boki trójkąta zamieniają się miejscami. Wtedy współrzędna $x$ przechodzi w $y$, więc **cosinus zamienia się w sinus**, a **sinus w cosinus**.'
```

Obejrzyj wszystkie odbicia i obroty punktu $P$ w poniższej scenie, aby zobaczyć na żywo, kiedy nazwa funkcji zostaje, a kiedy przechodzi w kofunkcję.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Wzory redukcyjne jako odbicia i obroty punktu P
caption: 'Wybierz kąt i przeciągnij punkt P. Błękit to długość |cos α|, fiolet to długość |sin α| – sprawdź, na której osi lądują w trójkącie punktu P′.'
height: 480
params: { tryb: redukcja }
controls:
  - id: wzor
    label: Kąt
    type: choice
    value: pi-a
    options:
      - { value: pi-a, label: π − α }
      - { value: -a, label: −α }
      - { value: pi+a, label: π + α }
      - { value: 2pi-a, label: 2π − α }
      - { value: pol+a, label: π/2 + α }
      - { value: pol-a, label: π/2 − α }
  - { id: alfa, label: Kąt α, type: slider, min: 0, max: 360, step: 5, value: 30, unit: '°' }
steps:
  - title: Znany wzór – kąt π − α
    text: 'Punkt $P''$ dla kąta $\pi - \alpha$ to odbicie punktu $P$ w osi $OY$. Wysokość zostaje, a współrzędna $x$ zmienia znak: $\sin(\pi - \alpha) = \sin\alpha$, $\cos(\pi - \alpha) = -\cos\alpha$.'
    state: { wzor: pi-a, alfa: 30 }
  - title: Odbicie w osi OX
    text: 'Kąt $-\alpha$ (to samo ramię co $2\pi - \alpha$) daje odbicie w osi $OX$: $x$ zostaje, $y$ zmienia znak. Stąd $\cos(-\alpha) = \cos\alpha$ i $\sin(-\alpha) = -\sin\alpha$.'
    state: { wzor: -a, alfa: 30 }
  - title: Pół obrotu
    text: 'Kąt $\pi + \alpha$ przenosi punkt na drugą stronę środka: obie współrzędne zmieniają znak. Przy osi poziomej nazwa funkcji zawsze zostaje – błękit leży nadal poziomo, fiolet pionowo.'
    state: { wzor: pi+a, alfa: 30 }
  - title: Obrót o 90° – przyprostokątne zamieniają się miejscami
    text: 'Dla $\alpha = 30^\circ$ mamy $P = \left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$. Po obrocie o $90^\circ$ dłuższy, błękitny odcinek stoi **pionowo**, a krótszy, fioletowy leży **poziomo**: $P'' = \left(-\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$.'
    focus: obraz
    state: { wzor: pol+a, alfa: 30 }
  - title: Dlatego zmienia się nazwa funkcji
    text: 'Nowa wysokość to stara szerokość: $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$. Nowa szerokość to stara wysokość, ale po lewej stronie osi $OY$: $\cos\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$. Znak bierze się z ćwiartki, w której leży $P''$.'
    state: { wzor: pol+a, alfa: 30 }
  - title: Kąt dopełniający π/2 − α
    text: 'Odbicie w prostej $y = x$ zamienia współrzędne miejscami bez zmiany znaków: $\sin\left(\frac{\pi}{2} - \alpha\right) = \cos\alpha$ i $\cos\left(\frac{\pi}{2} - \alpha\right) = \sin\alpha$.'
    state: { wzor: pol-a, alfa: 30 }
  - title: Wzór działa dla każdego α
    text: 'Przeciągnij $P$ do innej ćwiartki, na przykład na $200^\circ$. Kąt pomocniczy przestał być ostry, ale równości w ramce nadal się zgadzają – to tożsamości, a kąt ostry służy tylko do ustalenia znaku.'
    state: { wzor: pol+a, alfa: 200 }
parts:
  - id: punkt
    name: Punkt P
    text: 'Współrzędne $(\cos\alpha, \sin\alpha)$: błękitna przyprostokątna pozioma, fioletowa pionowa.'
  - id: obraz
    name: Punkt P′
    text: 'Punkt kąta po redukcji. Jego trójkąt jest przystający do trójkąta punktu $P$ – kolory pokazują, która długość trafiła na którą oś.'
  - id: przeksztalcenie
    name: Odbicie albo obrót
    text: 'Przy kątach $\pi \pm \alpha$, $2\pi - \alpha$ – odbicie (oś pozioma, nazwa funkcji zostaje). Przy $\frac{\pi}{2} \pm \alpha$ współrzędne zamieniają się miejscami (oś pionowa, funkcja zmienia się na kofunkcję).'
  - id: wzor-sin
    name: Wzór dla sinusa
    text: 'Druga współrzędna punktu $P''$ wyrażona przez funkcje kąta $\alpha$.'
  - id: wzor-cos
    name: Wzór dla cosinusa
    text: 'Pierwsza współrzędna punktu $P''$ wyrażona przez funkcje kąta $\alpha$.'
  - id: kat
    name: Kąty
    text: 'Mały łuk to $\alpha$, większy (szary) to kąt po redukcji.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Odbicia i obroty o wielokrotność $90^\circ$ przeprowadzają go na siebie.'
```

Ten sam mechanizm działa dla wszystkich kątów odkładanych od osi układu i układa się w niezawodny trzyetapowy algorytm.

```callout
kind: zapamietaj
title: Uniwersalny algorytm wzorów redukcyjnych (bez kucia tabelek)
text: |
  Aby uprościć funkcję trygonometryczną kąta postaci $k \cdot \frac{\pi}{2} \pm \alpha$ (albo $k \cdot 90^\circ \pm \alpha$):

  1. **Uprość pełne okresy i minus przed całym kątem:** wykorzystaj okresowość ($\sin$ i $\cos$ co $2\pi$, $\operatorname{tg}$ co $\pi$) oraz parzystość cosinusa lub nieparzystość sinusa i tangensa.
  2. **Ustal znak wyniku z ćwiartki funkcji WYJŚCIOWEJ:** traktuj roboczo $\alpha$ jako kąt ostry ($\alpha \in \left(0, \frac{\pi}{2}\right)$) i znajdź ćwiartkę całego kąta $k \cdot \frac{\pi}{2} \pm \alpha$. Wpisz znak, jaki ma w tej ćwiartce **funkcja po lewej stronie wzoru**.
  3. **Zdecyduj o nazwie funkcji (reguła osi):**
     - jeśli kąt odmierzamy od **osi poziomej $OX$** ($\pi \pm \alpha$, $2\pi - \alpha$, czyli $180^\circ \pm \alpha$, $360^\circ - \alpha$) – **nazwa funkcji pozostaje bez zmian** ($\sin \to \sin$, $\cos \to \cos$, $\operatorname{tg} \to \operatorname{tg}$),
     - jeśli kąt odmierzamy od **osi pionowej $OY$** ($\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$) – **nazwa zmienia się na kofunkcję**: $\sin \leftrightarrow \cos$, a $\operatorname{tg}\alpha$ przechodzi w $\frac{1}{\operatorname{tg}\alpha}$ (gdy $\alpha \neq \frac{k\pi}{2}$ dla $k \in \mathbb{Z}$).

  *Ważne:* choć w kroku 2 roboczo wyobrażamy sobie ostry kąt $\alpha$, gotowy wzór redukcyjny jest **tożsamością** (równością prawdziwą dla każdego dopuszczalnego kąta rzeczywistego $\alpha$, a nie tylko dla wybranych kątów)!
```

```callout
kind: uwaga
title: 'Najczęstszy błąd: znak bierzesz z funkcji WYJŚCIOWEJ, nie wynikowej!'
text: 'Rozważ wyrażenie $\cos\left(\frac{\pi}{2} + \alpha\right)$. Dla pomocniczego kąta ostrego $\alpha$ kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce. W II ćwiartce **funkcja wyjściowa** (cosinus) jest **ujemna**, mimo że funkcja po zamianie (sinus) byłaby dodatnia. Dlatego poprawny wzór ma znak minus: $\cos\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$.'
```

Zobacz ten algorytm w działaniu na dwóch przykładach – liczbowym oraz algebraicznym.

```derivation
title: Przykład 1 – Duże i ujemne kąty
intro: 'Oblicz dokładną wartość wyrażenia $W = \sin\frac{13\pi}{3} + \cos(-750^\circ) - \operatorname{tg}\frac{7\pi}{4}$.'
idea: 'Każdy składnik liczymy osobno algorytmem z ramki: najpierw usuwamy pełne obroty i minus sprzed kąta, potem sprowadzamy kąt do ostrego. Pełny obrót ($2\pi$, czyli $360^\circ$) przenosi ramię kąta z powrotem w to samo miejsce okręgu jednostkowego – dlatego sinus i cosinus się nie zmieniają.'
parts:
  - label: 'a) pierwszy składnik'
    task: '\sin\frac{13\pi}{3}'
    steps:
      - eq: '\sin\frac{13\pi}{3} = \sin\left(\frac{12\pi}{3} + \frac{\pi}{3}\right) = \sin\left(4\pi + \frac{\pi}{3}\right)'
        op: 'Pomijamy dwa pełne obroty $4\pi = 2 \cdot 2\pi$'
        why: 'Z $\frac{13\pi}{3}$ wyłączamy największą wielokrotność $2\pi$, jaka się w nim mieści: $\frac{12\pi}{3} = 4\pi$. Po dwóch pełnych obrotach punkt na okręgu wraca dokładnie na swoje miejsce, więc jego wysokość – sinus – jest taka sama jak dla samego $\frac{\pi}{3}$.'
      - eq: '\sin\frac{13\pi}{3} = \sin\frac{\pi}{3}'
        op: 'Wartość dla kąta $60^\circ$'
    final: '\sin\frac{13\pi}{3} = \frac{\sqrt{3}}{2}'
  - label: 'b) drugi składnik'
    task: '\cos(-750^\circ)'
    steps:
      - eq: '\cos(-750^\circ)'
        op: 'Usuwamy minus sprzed kąta'
        why: 'Kąt ujemny to obrót w drugą stronę – zgodnie z ruchem wskazówek zegara. Jego punkt na okręgu jest odbiciem punktu kąta $750^\circ$ w osi $OX$, a takie odbicie nie zmienia pierwszej współrzędnej, czyli cosinusa. Stąd $\cos(-x) = \cos x$ (cosinus jest parzysty).'
      - eq: '\cos(-750^\circ) = \cos 750^\circ = \cos\left(2 \cdot 360^\circ + 30^\circ\right)'
        op: 'Pomijamy dwa pełne obroty $720^\circ$'
        why: 'Cosinus powtarza się co $360^\circ$: dwa pełne obroty wracają punkt na to samo miejsce okręgu.'
      - eq: '\cos(-750^\circ) = \cos 30^\circ'
        op: 'Wartość dla $30^\circ$'
    final: '\cos(-750^\circ) = \frac{\sqrt{3}}{2}'
  - label: 'c) trzeci składnik'
    task: '\operatorname{tg}\frac{7\pi}{4}'
    steps:
      - eq: '\operatorname{tg}\frac{7\pi}{4} = \operatorname{tg}\left(2\pi - \frac{\pi}{4}\right)'
        op: 'Stosujemy wzór redukcyjny'
        why: 'Kąt $2\pi - \frac{\pi}{4}$ leży w IV ćwiartce: punkt na okręgu ma $x > 0$ i $y < 0$, więc tangens, czyli $\frac{y}{x}$, jest ujemny – stąd minus. Kąt odmierzamy od osi poziomej ($2\pi$), więc nazwa funkcji zostaje.'
      - eq: '\operatorname{tg}\frac{7\pi}{4} = -\operatorname{tg}\frac{\pi}{4}'
        op: 'Wstawiamy $\operatorname{tg}\frac{\pi}{4} = 1$'
        why: 'Dla kąta $45^\circ$ trójkąt prostokątny jest równoramienny – przyprostokątne są równe, więc ich iloraz wynosi $1$.'
    final: '\operatorname{tg}\frac{7\pi}{4} = -1'
  - label: 'd) wartość $W$'
    task: 'W = \sin\frac{13\pi}{3} + \cos(-750^\circ) - \operatorname{tg}\frac{7\pi}{4}'
    steps:
      - eq: 'W = \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} - (-1)'
        op: 'Dodajemy połówki i zamieniamy $-(-1)$ na $+1$'
        why: 'Dwie połowy $\sqrt{3}$ dają cały $\sqrt{3}$. Odjęcie liczby ujemnej to dodanie liczby przeciwnej – łatwo tu zgubić minus.'
    final: 'W = \sqrt{3} + 1'
```

```derivation
title: Przykład 2 – Upraszczanie ilorazu wzorami redukcyjnymi
intro: 'Uprość wyrażenie $U(\alpha)$ przy założeniu $\cos\alpha \neq 0$.'
task: 'U(\alpha) = \frac{\sin(\pi + \alpha) \cdot \cos\left(\frac{3\pi}{2} - \alpha\right)}{\cos(2\pi - \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}'
idea: 'Redukujemy po jednym czynniku algorytmem z ramki: znak bierzemy z ćwiartki, w której leży kąt (dla roboczo ostrego $\alpha$), i patrzymy na znak funkcji **wyjściowej**; nazwa zostaje przy osi poziomej ($\pi$, $2\pi$), a zmienia się przy osi pionowej ($\frac{\pi}{2}$, $\frac{3\pi}{2}$). Na końcu korzystamy z definicji $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
steps:
  - eq: 'U(\alpha) = \frac{\sin(\pi + \alpha) \cdot \cos\left(\frac{3\pi}{2} - \alpha\right)}{\cos(2\pi - \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}'
    op: 'Redukujemy $\sin(\pi + \alpha) = -\sin\alpha$'
    why: 'Kąt $\pi + \alpha$ leży w III ćwiartce, gdzie sinus (wysokość punktu) jest ujemny – stąd minus. Odmierzamy go od osi poziomej, więc nazwa zostaje: pół obrotu tylko zmienia znaki obu współrzędnych punktu.'
  - eq: 'U(\alpha) = \frac{(-\sin\alpha) \cdot \cos\left(\frac{3\pi}{2} - \alpha\right)}{\cos(2\pi - \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}'
    op: 'Redukujemy $\cos\left(\frac{3\pi}{2} - \alpha\right) = -\sin\alpha$'
    why: 'Kąt $\frac{3\pi}{2} - \alpha$ leży w III ćwiartce, gdzie wyjściowy cosinus jest ujemny – stąd minus. Odmierzamy go od osi pionowej: obrót o $90^\circ$ zamienia miejscami przyprostokątne trójkąta, więc cosinus przechodzi w sinus.'
  - eq: 'U(\alpha) = \frac{(-\sin\alpha) \cdot (-\sin\alpha)}{\cos(2\pi - \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}'
    op: 'Redukujemy $\cos(2\pi - \alpha) = \cos\alpha$'
    why: 'Kąt $2\pi - \alpha$ leży w IV ćwiartce, gdzie cosinus jest dodatni; oś pozioma – nazwa zostaje. To ten sam punkt co dla kąta $-\alpha$, a odbicie w osi $OX$ nie zmienia współrzędnej $x$.'
  - eq: 'U(\alpha) = \frac{(-\sin\alpha) \cdot (-\sin\alpha)}{\cos\alpha \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}'
    op: 'Redukujemy $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$'
    why: 'Kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce, gdzie wyjściowy sinus jest dodatni; oś pionowa – sinus przechodzi w cosinus.'
  - eq: 'U(\alpha) = \frac{(-\sin\alpha) \cdot (-\sin\alpha)}{\cos\alpha \cdot \cos\alpha}'
    op: 'Mnożymy w liczniku i w mianowniku'
    why: 'Minus razy minus daje plus, więc w liczniku zostaje $\sin^2\alpha$. Mianownik $\cos^2\alpha$ nie jest zerem dzięki założeniu $\cos\alpha \neq 0$.'
  - eq: 'U(\alpha) = \frac{\sin^2\alpha}{\cos^2\alpha}'
    op: 'Zapisujemy jako kwadrat ilorazu'
    why: 'Iloraz kwadratów to kwadrat ilorazu: $\frac{a \cdot a}{b \cdot b} = \frac{a}{b} \cdot \frac{a}{b}$.'
  - eq: 'U(\alpha) = \left(\frac{\sin\alpha}{\cos\alpha}\right)^2'
    op: 'Iloraz sinusa przez cosinus to tangens'
    why: 'Tak definiujemy tangens: $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ – i właśnie dlatego potrzebne było założenie $\cos\alpha \neq 0$.'
final: 'U(\alpha) = \operatorname{tg}^2\alpha'
result: 'Dla każdego kąta $\alpha$ spełniającego warunek $\cos\alpha \neq 0$ zachodzi tożsamość $U(\alpha) = \operatorname{tg}^2\alpha$.'
```

## Eksploracja cyfrowa wykresów: hipotezy, kontrprzykłady i wstęp do równań

Narzędzia graficzne, takie jak GeoGebra czy Desmos, pozwalają w kilka sekund testować własne przypuszczenia (hipotezy), odkrywać zależności między wykresami oraz znajdować kontrprzykłady obalające fałszywe wzory. Przeprowadź cztery krótkie eksperymenty w kalkulatorze graficznym ustawionym w trybie radianów.

```steps
title: Laboratorium graficzne (GeoGebra lub Desmos) – 4 eksperymenty
steps:
  - icon: '1'
    title: 'Przesunięcie fali: związek między sinusem a cosinusem'
    text: 'Narysuj wykres $f(x) = \sin x$ oraz wykres z parametrem $g(x) = \cos(x - p)$ z suwakiem $p \in [-2\pi, 2\pi]$. Przesuwaj suwak $p$ i obserwuj, kiedy obie krzywe idealnie się pokrywają. Zobaczysz, że dla $p = \frac{\pi}{2}$ wykresy są identyczne, co podsuwa hipotezę $\cos\left(x - \frac{\pi}{2}\right) = \sin x$ – potwierdzoną rachunkiem: z parzystości cosinusa $\cos\left(x - \frac{\pi}{2}\right) = \cos\left(-\left(\frac{\pi}{2} - x\right)\right) = \cos\left(\frac{\pi}{2} - x\right)$, a ze wzoru redukcyjnego $\cos\left(\frac{\pi}{2} - x\right) = \sin x$.'
  - icon: '2'
    title: 'Hipoteza o okresie funkcji z mnożnikiem przy argumencie'
    text: 'Wpisz jednocześnie funkcje $f(x) = \sin x$, $h_1(x) = \sin(2x)$ oraz $h_2(x) = \sin\left(\frac{1}{2}x\right)$. Zmierz na osi $OX$ długość jednego pełnego cyklu każdej fali: kolejno $2\pi$, $\pi$ oraz $4\pi$. Postaw hipotezę ogólną na okres podstawowy funkcji $y = \sin(kx)$ (dla $k \neq 0$): $T = \frac{2\pi}{\lvert k \rvert}$ i sprawdź ją w programie dla $k = 3$ oraz $k = -2$.'
  - icon: '3'
    title: 'Kontrprzykład dla fałszywej hipotezy o dwójce przed sinusem'
    text: 'Częsty błąd w zeszytach to hipoteza: *„Dla każdego $x \in \mathbb{R}$ zachodzi $\sin(2x) = 2\sin x$”*. Narysuj obie krzywe w jednym oknie! Wykres $y = \sin(2x)$ mieści się w pasie $[-1, 1]$, a wykres $y = 2\sin x$ sięga aż do $2$ i $-2$. Z wykresu odczytasz od razu najprostszy kontrprzykład: dla $x = \frac{\pi}{2}$ lewa strona wynosi $\sin\pi = 0$, a prawa strona wynosi $2\sin\frac{\pi}{2} = 2$.'
  - icon: '4'
    title: 'Odczytywanie liczby rozwiązań równania z wykresu'
    text: 'Narysuj wykres $y = \sin x$ na przedziale $[0, 2\pi]$ oraz poziomą prostą $y = m$ z suwakiem $m \in [-2, 2]$. Przesuwaj prostą w górę i w dół, licząc punkty przecięcia. Przekonasz się, że równanie $\sin x = m$ w przedziale $[0, 2\pi]$ ma $0$ rozwiązań dla $\lvert m \rvert > 1$, $1$ rozwiązanie dla $m = 1$ lub $m = -1$, $2$ rozwiązania dla $m \in (-1, 0) \cup (0, 1)$ oraz aż $3$ rozwiązania ($0, \pi, 2\pi$) dla $m = 0$.'
done: Eksperyment zakończony – wykres pokazuje strukturę problemu, a wzory redukcyjne i okresowość pozwalają wyznaczyć dokładne rozwiązania!
```

Rozwiązanie równania trygonometrycznego postaci $\cos x = c$ oznacza znalezienie wszystkich argumentów $x$, w których fala cosinusa przecina poziomą prostą $y = c$. Ponieważ wykres powtarza się co $2\pi$, każde rozwiązanie z jednego pełnego okresu $[0, 2\pi]$ generuje nieskończoną serię rozwiązań przesuniętych o $2k\pi$ ($k \in \mathbb{Z}$). Zobacz tę podwójną perspektywę (na okręgu i na wykresie) poniżej.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: 'Równanie cos x = −√2/2: prosta, okrąg i wykres'
caption: 'Cosinus to współrzędna x punktu na okręgu, więc szukamy punktów okręgu leżących na pionowej prostej x = c. Suwak k przesuwa wyróżnione rozwiązania o pełne okresy.'
height: 500
params: { tryb: rownanie, funkcja: cos }
controls:
  - { id: c, label: Prawa strona c, type: slider, min: -1.5, max: 1.5, step: 0.05, value: -0.7071 }
  - { id: k, label: Liczba k, type: slider, min: -1, max: 1, step: 1, value: 0 }
steps:
  - title: Pierwszy punkt
    text: 'Prosta $x = -\frac{\sqrt{2}}{2}$ przecina okrąg w II ćwiartce w punkcie kąta $\pi - \frac{\pi}{4} = \frac{3\pi}{4}$.'
    state: { c: -0.7071, pokaz: 1, k: 0 }
  - title: Drugi punkt – odbicie w osi OX
    text: 'Prosta pionowa przecina okrąg jeszcze raz, symetrycznie pod osią $OX$: w punkcie kąta $-\frac{3\pi}{4}$. To samo miejsce wskazuje kąt $\frac{5\pi}{4}$ (III ćwiartka).'
    focus: seria-2
    state: { c: -0.7071, pokaz: 2, k: 0 }
  - title: Te same punkty na wykresie
    text: 'Na wykresie cosinusa prosta $y = -\frac{\sqrt{2}}{2}$ przecina falę w nieskończenie wielu miejscach. Zielone punkty to obroty pierwszego rozwiązania o $2\pi$, różowe – drugiego.'
    state: { c: -0.7071, pokaz: 3, k: 0 }
  - title: Rozwiązania z przedziału od 0 do 2π
    text: 'Dla $k = 1$ druga seria daje $-\frac{3\pi}{4} + 2\pi = \frac{5\pi}{4}$. W przedziale $[0, 2\pi]$ leżą więc dokładnie dwa rozwiązania: $\frac{3\pi}{4}$ i $\frac{5\pi}{4}$.'
    state: { c: -0.7071, pokaz: 3, k: 1 }
  - title: Kiedy rozwiązań nie ma
    text: 'Przesuń suwak $c$ poza $1$ albo $-1$: prosta mija okrąg, bo żaden jego punkt nie ma współrzędnej większej od $1$. Równanie jest sprzeczne.'
    state: { c: 1.2, pokaz: 3, k: 0 }
parts:
  - id: prosta
    name: Prosta x = c
    text: 'Wszystkie punkty o pierwszej współrzędnej $c$. Na wykresie odpowiada jej pozioma prosta $y = c$.'
  - id: seria-1
    name: Pierwsza seria
    text: 'Punkt przecięcia nad osią $OX$ i wszystkie jego obroty o $2k\pi$.'
  - id: seria-2
    name: Druga seria
    text: 'Punkt symetryczny względem osi $OX$ – łatwo o nim zapomnieć.'
  - id: okres
    name: Okres 2π
    text: 'Pełny obrót wraca do tego samego punktu okręgu, więc do każdego rozwiązania wolno dodać $2k\pi$.'
  - id: wykres
    name: Wykres cosinusa
    text: 'Każde przecięcie z prostą $y = c$ to jedno rozwiązanie równania.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Punkt kąta $x$ ma współrzędne $(\cos x, \sin x)$.'
```

Połączmy teraz obraz graficzny z dokładnym rachunkiem w prostym równaniu trygonometrycznym – to bezpośredni pomost do pełnych metod rozwiązywania równań w jednej z najbliższych lekcji.

```derivation
title: Przykład 3 – Równanie z cosinusem z wykresu i okresowości
intro: 'Wyznacz wszystkie rozwiązania równania $\cos x = -\frac{\sqrt{2}}{2}$ w przedziale $[0, 2\pi]$, a następnie zapisz wszystkie rozwiązania w zbiorze $\mathbb{R}$.'
idea: 'Cosinus to pierwsza współrzędna punktu na okręgu jednostkowym. Wartość $\frac{\sqrt{2}}{2}$ ma kąt ostry $\frac{\pi}{4}$, a minus mówi, że punkt leży na lewo od osi $OY$ – w II albo III ćwiartce. Na wykresie widać to samo: prosta $y = -\frac{\sqrt{2}}{2}$ przecina cosinusoidę na $[0, 2\pi]$ dwa razy. Okresowość dopisuje potem wszystkie pełne obroty.'
parts:
  - label: 'a) w przedziale $[0, 2\pi]$'
    task: '\cos x = -\frac{\sqrt{2}}{2}, \quad x \in [0, 2\pi]'
    steps:
      - text: 'Kąt pomocniczy – ostry kąt o tej samej wartości bez znaku:'
        eq: '\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}'
        op: 'Odkładamy $\frac{\pi}{4}$ od $\pi$ w obie strony'
        why: 'Cosinus jest ujemny w II i III ćwiartce. Kąty $\pi - \frac{\pi}{4}$ i $\pi + \frac{\pi}{4}$ odmierzamy od osi poziomej, więc nazwa zostaje, a wzór redukcyjny daje $\cos\left(\pi \mp \frac{\pi}{4}\right) = -\cos\frac{\pi}{4}$ – dokładnie potrzebny minus. Na okręgu to dwa punkty symetryczne względem osi $OX$.'
      - eq: 'x_1 = \pi - \frac{\pi}{4} \qquad \text{lub} \qquad x_2 = \pi + \frac{\pi}{4}'
        op: 'Zapisujemy $\pi = \frac{4\pi}{4}$ i liczymy'
    final: 'x_1 = \frac{3\pi}{4} \qquad \text{lub} \qquad x_2 = \frac{5\pi}{4}'
  - label: 'b) w zbiorze $\mathbb{R}$'
    task: '\cos x = -\frac{\sqrt{2}}{2}, \quad x \in \mathbb{R}'
    steps:
      - eq: 'x_1 = \frac{3\pi}{4} \qquad \text{lub} \qquad x_2 = \frac{5\pi}{4}'
        op: 'Dodajemy do każdego rozwiązania dowolną liczbę pełnych obrotów $2k\pi$'
        why: 'Po pełnym obrocie ramię kąta wraca w to samo miejsce okręgu, więc cosinus się powtarza: każde rozwiązanie przesunięte o $2k\pi$ ($k$ całkowite, także ujemne) jest znowu rozwiązaniem. Innych nie ma, bo w jednym okresie są tylko te dwa.'
    final: 'x = \frac{3\pi}{4} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{4} + 2k\pi, \quad k \in \mathbb{Z}'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż zadania na kartce, zanim porównasz swoje kroki ze wskazówkami i rozwiązaniami.

```reveal
title: Zadanie 1 – Wartość wyrażenia z wzorów redukcyjnych
prompt: 'Oblicz dokładną wartość wyrażenia $A = \cos\frac{11\pi}{6} - \sin\left(-\frac{7\pi}{6}\right) + \operatorname{tg}\frac{5\pi}{4}$.'
hint: 'Kąt $\frac{11\pi}{6}$ zapisz jako $2\pi - \frac{\pi}{6}$, przy sinusie kąta ujemnego wyciągnij znak minus przed sinus (nieparzystość), a kąt $\frac{5\pi}{4}$ rozbij jako $\pi + \frac{\pi}{4}$.'
idea: 'Każdy składnik liczymy osobno: kąt zapisujemy jako oś układu ($\pi$, $2\pi$) plus albo minus kąt ostry i stosujemy algorytm z ramki – znak z ćwiartki, przy osi poziomej nazwa zostaje. Minus sprzed kąta usuwamy z nieparzystości sinusa, a tangens skracamy o jego okres $\pi$.'
parts:
  - label: 'a) pierwszy składnik'
    task: '\cos\frac{11\pi}{6}'
    steps:
      - eq: '\cos\frac{11\pi}{6} = \cos\left(2\pi - \frac{\pi}{6}\right)'
        op: 'Stosujemy wzór redukcyjny'
        why: 'Kąt $2\pi - \frac{\pi}{6}$ leży w IV ćwiartce, gdzie cosinus (współrzędna $x$ punktu) jest dodatni. Odmierzamy go od osi poziomej, więc nazwa zostaje.'
      - eq: '\cos\frac{11\pi}{6} = \cos\frac{\pi}{6}'
        op: 'Wartość dla kąta $30^\circ$'
    final: '\cos\frac{11\pi}{6} = \frac{\sqrt{3}}{2}'
  - label: 'b) drugi składnik'
    task: '-\sin\left(-\frac{7\pi}{6}\right)'
    steps:
      - eq: '-\sin\left(-\frac{7\pi}{6}\right)'
        op: 'Wyciągamy minus sprzed kąta'
        why: 'Kąt ujemny to obrót w drugą stronę – punkt odbija się w osi $OX$, więc jego wysokość zmienia znak: $\sin(-x) = -\sin x$ (sinus jest nieparzysty).'
      - eq: '-\sin\left(-\frac{7\pi}{6}\right) = -\left(-\sin\frac{7\pi}{6}\right) = \sin\frac{7\pi}{6}'
        op: 'Rozkładamy kąt: $\frac{7\pi}{6} = \pi + \frac{\pi}{6}$'
        why: 'Dwa minusy się znoszą. Teraz kąt zapisujemy względem osi poziomej $\pi$.'
      - eq: '-\sin\left(-\frac{7\pi}{6}\right) = \sin\left(\pi + \frac{\pi}{6}\right)'
        op: 'Stosujemy wzór redukcyjny dla III ćwiartki'
        why: 'Kąt $\pi + \frac{\pi}{6}$ leży w III ćwiartce, gdzie sinus (wysokość punktu) jest ujemny; oś pozioma – nazwa zostaje.'
      - eq: '-\sin\left(-\frac{7\pi}{6}\right) = -\sin\frac{\pi}{6}'
        op: 'Wstawiamy $\sin\frac{\pi}{6} = \frac{1}{2}$'
    final: '-\sin\left(-\frac{7\pi}{6}\right) = -\frac{1}{2}'
  - label: 'c) trzeci składnik'
    task: '\operatorname{tg}\frac{5\pi}{4}'
    steps:
      - eq: '\operatorname{tg}\frac{5\pi}{4} = \operatorname{tg}\left(\pi + \frac{\pi}{4}\right)'
        op: 'Pomijamy okres $\pi$'
        why: 'Tangens powtarza się już co $\pi$, a nie co $2\pi$: pół obrotu zmienia znak obu współrzędnych punktu, a ich iloraz $\frac{y}{x}$ zostaje taki sam.'
      - eq: '\operatorname{tg}\frac{5\pi}{4} = \operatorname{tg}\frac{\pi}{4}'
        op: 'Wartość dla $45^\circ$'
    final: '\operatorname{tg}\frac{5\pi}{4} = 1'
  - label: 'd) wartość $A$'
    task: 'A = \cos\frac{11\pi}{6} - \sin\left(-\frac{7\pi}{6}\right) + \operatorname{tg}\frac{5\pi}{4}'
    steps:
      - eq: 'A = \frac{\sqrt{3}}{2} - \frac{1}{2} + 1'
        op: 'Liczymy $-\frac{1}{2} + 1 = \frac{1}{2}$'
      - eq: 'A = \frac{\sqrt{3}}{2} + \frac{1}{2}'
        op: 'Zapisujemy na wspólnej kresce ułamkowej'
        why: 'Ułamki o tym samym mianowniku dodajemy, dodając liczniki.'
    final: 'A = \frac{\sqrt{3} + 1}{2}'
```

```reveal
title: Zadanie 2 – Dowód tożsamości wzorami redukcyjnymi
prompt: 'Wykaż, że dla każdej liczby rzeczywistej $\alpha$ zachodzi równość $\sin(\pi - \alpha) \cdot \cos\left(\frac{3\pi}{2} + \alpha\right) - \cos(\pi + \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right) = 1$.'
hint: 'Zredukuj kolejno każdy z czterech czynników lewej strony metodą trzech kroków. Zwróć szczególną uwagę na zmianę nazwy funkcji w wyrazach z $\frac{3\pi}{2}$ i $\frac{\pi}{2}$ oraz na znak funkcji wyjściowej!'
idea: 'Przekształcamy tylko lewą stronę $L$, aż dostaniemy $1$. Każdy z czterech czynników sprowadzamy algorytmem z ramki do $\sin\alpha$ albo $\cos\alpha$ – znak z ćwiartki funkcji wyjściowej, nazwa z osi – a na końcu korzystamy z jedynki trygonometrycznej.'
steps:
  - eq: 'L = \sin(\pi - \alpha) \cdot \cos\left(\frac{3\pi}{2} + \alpha\right) - \cos(\pi + \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)'
    op: 'Redukujemy $\sin(\pi - \alpha) = \sin\alpha$'
    why: 'Kąt $\pi - \alpha$ leży w II ćwiartce, gdzie sinus jest dodatni; oś pozioma – nazwa zostaje. Na okręgu punkt kąta $\pi - \alpha$ to odbicie punktu kąta $\alpha$ w osi $OY$ – wysokość się nie zmienia.'
  - eq: 'L = \sin\alpha \cdot \cos\left(\frac{3\pi}{2} + \alpha\right) - \cos(\pi + \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)'
    op: 'Redukujemy $\cos\left(\frac{3\pi}{2} + \alpha\right) = \sin\alpha$'
    why: 'Kąt $\frac{3\pi}{2} + \alpha$ leży w IV ćwiartce, gdzie wyjściowy cosinus jest dodatni. Odmierzamy go od osi pionowej, więc cosinus przechodzi w sinus.'
  - eq: 'L = \sin\alpha \cdot \sin\alpha - \cos(\pi + \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)'
    op: 'Redukujemy $\cos(\pi + \alpha) = -\cos\alpha$'
    why: 'Kąt $\pi + \alpha$ leży w III ćwiartce, gdzie cosinus jest ujemny; oś pozioma – nazwa zostaje.'
  - eq: 'L = \sin\alpha \cdot \sin\alpha - (-\cos\alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)'
    op: 'Redukujemy $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$'
    why: 'Kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce, gdzie wyjściowy sinus jest dodatni; oś pionowa – sinus przechodzi w cosinus.'
  - eq: 'L = \sin\alpha \cdot \sin\alpha - (-\cos\alpha) \cdot \cos\alpha'
    op: 'Mnożymy i zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Odjąć $(-\cos^2\alpha)$ to dodać $\cos^2\alpha$ – minus razy minus daje plus.'
  - eq: 'L = \sin^2\alpha + \cos^2\alpha'
    op: 'Stosujemy jedynkę trygonometryczną'
    why: 'Punkt $(\cos\alpha, \sin\alpha)$ leży na okręgu o promieniu $1$, więc z twierdzenia Pitagorasa $\cos^2\alpha + \sin^2\alpha = 1^2$ – dla każdego kąta $\alpha$.'
final: 'L = 1 = P'
result: 'Lewa strona redukuje się do $\sin^2\alpha + \cos^2\alpha = 1$, co kończy dowód równości dla każdej liczby rzeczywistej $\alpha$.'
```

```reveal
title: Zadanie 3 – Zbiór wartości i równanie z sinusem
prompt: '(a) Wyznacz zbiór wartości funkcji $g(x) = 2\sin x - 3$. (b) Wykorzystując wykres funkcji $y = \sin x$ oraz wzory redukcyjne, znajdź wszystkie rozwiązania równania $\sin x = -\frac{1}{2}$ należące do przedziału $[0, 2\pi]$.'
hint: 'W podpunkcie (a) zacznij od podwójnej nierówności $-1 \le \sin x \le 1$ i wykonaj po kolei mnożenie przez $2$ oraz odejmowanie $3$. W podpunkcie (b) sprawdź, w których dwóch ćwiartkach sinus jest ujemny.'
parts:
  - label: '(a) zbiór wartości $g$'
    task: 'g(x) = 2\sin x - 3'
    idea: 'Wykres sinusa mieści się w pasie od $-1$ do $1$. Mnożenie przez $2$ rozciąga ten pas dwa razy w pionie, a odjęcie $3$ przesuwa go o $3$ w dół – tak samo przekształcamy podwójną nierówność.'
    steps:
      - eq: '-1 \le \sin x \le 1'
        op: 'Mnożymy wszystkie trzy części przez $2$'
        why: 'Mnożenie przez liczbę dodatnią zachowuje kierunek nierówności – co było większe, dalej jest większe. Przy liczbie ujemnej znaki trzeba by odwrócić.'
      - eq: '-2 \le 2\sin x \le 2'
        op: 'Odejmujemy $3$ od wszystkich trzech części'
        why: 'Odjęcie tej samej liczby wszędzie przesuwa cały pas wartości w dół i nie zmienia nierówności.'
      - eq: '-5 \le 2\sin x - 3 \le -1'
        op: 'Sprawdzamy, że każda z tych wartości jest osiągana'
        why: 'Sinus przyjmuje **każdą** wartość z $[-1, 1]$, a przekształcenie $y \mapsto 2y - 3$ jest rosnące i ciągłe – przeprowadza $[-1, 1]$ dokładnie na $[-5, -1]$. Funkcja $g$ nie tylko mieści się w tym przedziale, ale go całkowicie wypełnia.'
    final: 'ZW_g = [-5, -1]'
  - label: '(b) równanie $\sin x = -\frac{1}{2}$'
    task: '\sin x = -\frac{1}{2}, \quad x \in [0, 2\pi]'
    idea: 'Kąt ostry o sinusie $\frac{1}{2}$ to $\frac{\pi}{6}$, a minus mówi, że punkt na okręgu leży pod osią $OX$ – w III albo IV ćwiartce.'
    steps:
      - text: 'Kąt pomocniczy:'
        eq: '\sin\frac{\pi}{6} = \frac{1}{2}'
        op: 'Odkładamy $\frac{\pi}{6}$ za $\pi$ i przed $2\pi$'
        why: 'Sinus (wysokość punktu) jest ujemny w III i IV ćwiartce. Wzory redukcyjne $\sin(\pi + \alpha) = -\sin\alpha$ i $\sin(2\pi - \alpha) = -\sin\alpha$ (oś pozioma – nazwa zostaje) dają dokładnie $-\frac{1}{2}$.'
      - eq: 'x_1 = \pi + \frac{\pi}{6} \qquad \text{lub} \qquad x_2 = 2\pi - \frac{\pi}{6}'
        op: 'Wspólny mianownik: $\pi = \frac{6\pi}{6}$, $2\pi = \frac{12\pi}{6}$'
    final: 'x_1 = \frac{7\pi}{6} \qquad \text{lub} \qquad x_2 = \frac{11\pi}{6}'
```

## Sprawdź się

```quiz
title: Sprawdź, jak dobrze znasz wykresy, okresowość i wzory redukcyjne
questions:
  - question: 'Który zestaw własności poprawnie opisuje funkcję $f(x) = \operatorname{tg} x$?'
    options:
      - text: 'Dziedzina $\mathbb{R}$, zbiór wartości $[-1, 1]$, okres podstawowy $2\pi$.'
        feedback: 'To są własności funkcji sinus i cosinus, a nie funkcji tangens.'
      - text: 'Okres podstawowy $2\pi$, zbiór wartości $\mathbb{R}$, funkcja parzysta.'
        feedback: 'Tangens powtarza się już co pół obrotu ($T = \pi$) i jest funkcją nieparzystą.'
      - text: 'Okres podstawowy $\pi$, zbiór wartości $\mathbb{R}$, funkcja nieparzysta, asymptoty pionowe $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).'
        correct: true
      - text: 'Okres podstawowy $\pi$, miejsca zerowe $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$), funkcja rosnąca w całej dziedzinie.'
        feedback: 'W punktach $x = \frac{\pi}{2} + k\pi$ tangens nie istnieje (ma tam asymptoty), a nie przyjmuje wartość zero.'
    explanation: 'Funkcja $y = \operatorname{tg} x$ ma dziedzinę $\mathbb{R} \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\right\}$, zbiór wartości $\mathbb{R}$, okres podstawowy $T = \pi$, jest nieparzysta ($\operatorname{tg}(-x) = -\operatorname{tg} x$) i ma asymptoty pionowe w punktach wyłączonych z dziedziny.'
  - question: 'Któremu wyrażeniu jest równe $\cos\left(\frac{3\pi}{2} - \alpha\right)$ dla każdej liczby rzeczywistej $\alpha$?'
    options:
      - text: '$-\sin\alpha$'
        correct: true
      - text: '$\sin\alpha$'
        feedback: 'Uwaga na znak! Dla pomocniczego kąta ostrego $\alpha$ kąt $\frac{3\pi}{2} - \alpha$ leży w III ćwiartce, gdzie wyjściowy cosinus jest ujemny.'
      - text: '$-\cos\alpha$'
        feedback: 'Kąt $\frac{3\pi}{2}$ leży na osi pionowej $OY$, więc nazwa funkcji musi zmienić się z cosinusa na sinus.'
      - text: '$\cos\alpha$'
        feedback: 'Pominięto zarówno ujemny znak cosinusa w III ćwiartce, jak i zamianę nazwy funkcji przy osi pionowej.'
    explanation: |
      Stosujemy metodę trzech kroków dla kąta $\frac{3\pi}{2} - \alpha$:

      1. Dla pomocniczego kąta ostrego $\alpha$ kąt $\frac{3\pi}{2} - \alpha$ leży w III ćwiartce, gdzie wyjściowa funkcja (cosinus) jest **ujemna** – stawiamy znak minus.
      2. Kąt odmierzamy od $\frac{3\pi}{2}$ (oś pionowa $OY$), więc **cosinus zamienia się w sinus**.

      Otrzymujemy:

      $$
      \cos\left(\frac{3\pi}{2} - \alpha\right) = -\sin\alpha
      $$
  - question: 'Które zdanie o funkcji $y = \cos x$ jest **prawdziwe**?'
    options:
      - text: 'Wykres funkcji $y = \cos x$ jest symetryczny względem początku układu współrzędnych.'
        feedback: 'Symetrię względem punktu $(0, 0)$ mają funkcje nieparzyste ($\sin x$ i $\operatorname{tg} x$), natomiast cosinus jest funkcją parzystą.'
      - text: 'Miejscami zerowymi funkcji $y = \cos x$ są wszystkie liczby postaci $x = k\pi$ ($k \in \mathbb{Z}$).'
        feedback: 'Liczby $k\pi$ to miejsca zerowe sinusa i tangensa; cosinus w punktach $k\pi$ przyjmuje wartości $1$ lub $-1$.'
      - text: 'Okresem podstawowym funkcji $y = \cos x$ jest liczba $\pi$.'
        feedback: 'Po dodaniu $\pi$ wartość cosinusa zmienia znak ($\cos(x + \pi) = -\cos x$), więc okresem podstawowym jest $2\pi$.'
      - text: 'Funkcja $y = \cos x$ jest parzysta, ma okres podstawowy $2\pi$, a jej miejscami zerowymi są liczby $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).'
        correct: true
    explanation: 'Wykres cosinusa jest symetryczny względem osi $OY$ ($\cos(-x) = \cos x$) i powtarza się co pełny obrót $2\pi$. Przecina oś $OX$, gdy ramię końcowe leży na osi $OY$, czyli dla $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).'
  - question: 'Dla jakich wartości parametru $m$ równanie $\sin x = m - 2$ ma co najmniej jedno rozwiązanie rzeczywiste?'
    options:
      - text: '$m \in [-1, 1]$'
        feedback: 'To warunek dla równania $\sin x = m$, a nie $\sin x = m - 2$. Do obu końców przedziału trzeba dodać $2$.'
      - text: '$m \in [1, 3]$'
        correct: true
      - text: '$m \in [-3, -1]$'
        feedback: 'Przenosząc $-2$ na drugą stronę podwójnej nierówności $-1 \le m - 2 \le 1$, dodajemy $2$, a nie odejmujemy $2$.'
      - text: '$m \in \mathbb{R}$'
        feedback: 'Zbiór wartości funkcji sinus jest ograniczony do przedziału $[-1, 1]$, więc dla na przykład $m = 5$ równanie $\sin x = 3$ nie ma rozwiązań.'
    explanation: |
      Równanie $\sin x = m - 2$ ma rozwiązanie dokładnie wtedy, gdy prawa strona należy do zbioru wartości funkcji sinus, czyli do przedziału $[-1, 1]$:

      $$
      -1 \le m - 2 \le 1
      $$

      Dodajemy liczbę $2$ do wszystkich trzech części podwójnej nierówności:

      $$
      1 \le m \le 3
      $$

      Zatem szukany zbiór wartości parametru to przedział domknięty $m \in [1, 3]$.
```

## Podsumowanie

- **Wykresy i kluczowe własności:** funkcje $\sin x$ i $\cos x$ mają dziedzinę $\mathbb{R}$, zbiór wartości $[-1, 1]$ i okres podstawowy $2\pi$. Funkcja $\operatorname{tg} x$ ma dziedzinę $\mathbb{R} \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\right\}$, zbiór wartości $\mathbb{R}$, asymptoty pionowe i okres podstawowy $\pi$.
- **Parzystość i symetria wykresów:** $\cos(-x) = \cos x$ (funkcja parzysta, symetria względem osi $OY$), natomiast $\sin(-x) = -\sin x$ oraz $\operatorname{tg}(-x) = -\operatorname{tg} x$ (funkcje nieparzyste, symetria względem punktu $(0, 0)$).
- **Wzory redukcyjne bez kucia:** usuń pełne okresy i wyznacz znak **funkcji wyjściowej** w ćwiartce kąta (traktując pomocniczo $\alpha$ jako kąt ostry). Następnie zachowaj nazwę przy osi poziomej $OX$ ($\pi \pm \alpha$, $2\pi - \alpha$) albo zamień ją na kofunkcję przy osi pionowej $OY$ ($\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$).
- **Wykres jako mapa rozwiązań:** znalezienie wszystkich rozwiązań równania typu $\cos x = a$ w jednym okresie $[0, 2\pi]$ oraz dopisanie wielokrotności okresu $+ 2k\pi$ ($k \in \mathbb{Z}$) opisuje wszystkie rozwiązania w całym zbiorze $\mathbb{R}$.
- **Eksploracja cyfrowa:** kalkulator graficzny pozwala błyskawicznie dostrzec przesunięcia między krzywymi, sformułować hipotezę o okresie $y = \sin(kx)$ i wskazać konkretny kontrprzykład obalający fałszywy wzór.
