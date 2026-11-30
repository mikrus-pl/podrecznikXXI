---
title: 'Wykresy sinusa, cosinusa i tangensa, okresowość i wzory redukcyjne bez kucia'
requirements: ["III.6", "VI.3"]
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

Wyobraź sobie małą lampkę przyczepioną do obręczy diabelskiego młyna o promieniu $1$. Koło obraca się ze stałą prędkością przeciwnie do ruchu wskazówek zegara, a za nim przesuwa się jednostajnie w lewo długa taśma papieru światłoczułego. Jeśli na tej taśmie zapisujemy pionową wysokość $y = \sin x$ lampki w zależności od kąta obrotu $x$ (wyrażonego w radianach), na papierze pojawia się płynna, nieskończenie powtarzająca się fala – **sinusoida**. Gdy zamiast wysokości zapisujemy poziome wychylenie lampki od środka koła, otrzymujemy **cosinusoidę**.

Dotychczas funkcje trygonometryczne służyły przede wszystkim do obliczania pojedynczych liczb dla pojedynczych kątów. Przeniesienie miary kąta w radianach na oś liczbową $OX$ otwiera zupełnie nowe możliwości: możemy opisywać zjawiska cykliczne (prąd przemienny, drgania struny, długość dnia w ciągu roku), a przede wszystkim widzimy jednym spojrzeniem **wszystkie** rozwiązania równań typu $\sin x = \frac{1}{2}$ naraz.

```recap
title: Zanim zaczniesz – przypomnij sobie własności funkcji i przesuwanie wykresów
prompt: Wykresy funkcji trygonometrycznych łączą język własności funkcji z geometrią okręgu jednostkowego. Rozwiń potrzebną kartę.
tabs:
  - label: Własności funkcji z wykresu
    text: 'Dziedzinę $D$ odczytujemy jako rzut wykresu na oś $OX$, zbiór wartości $ZW$ jako rzut wykresu na oś $OY$, a miejsca zerowe to argumenty, dla których wykres przecina oś $OX$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu (klasa I)
  - label: Przesuwanie wykresu o wektor
    text: 'Wykres funkcji $y = f(x - p) + q$ powstaje przez przesunięcie wykresu funkcji $y = f(x)$ o wektor $\vec{u} = [p, q]$: o $p$ wzdłuż osi $OX$ oraz o $q$ wzdłuż osi $OY$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Wróć do przesuwania wykresów (klasa II)
  - label: Kąty przyległe z poziomu podstawowego
    text: 'Dla kątów przyległych $\alpha$ oraz $180^\circ - \alpha$ zachodzą pierwsze poznane wzory redukcyjne: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$ oraz $\operatorname{tg}(180^\circ - \alpha) = -\operatorname{tg}\alpha$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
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

Gdy zaznaczymy te punkty w układzie współrzędnych i dołożymy wartości pośrednie dla wielokrotności $\frac{\pi}{6}$ oraz $\frac{\pi}{4}$, otrzymamy charakterystyczne fale sinusa i cosinusa oraz nieskończenie wiele identycznych gałęzi tangensoidy oddzielonych asymptotami pionowymi:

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

Zauważ dwie głębokie regularności wynikające wprost z geometrii okręgu jednostkowego:

1. **Dlaczego funkcje trygonometryczne są okresowe i dlaczego tangens powtarza się dwa razy częściej?** Kiedy zwiększamy kąt $x$ o $2\pi$ (pełny obrót), punkt na okręgu wraca dokładnie w to samo miejsce, dlatego $\sin(x + 2\pi) = \sin x$ oraz $\cos(x + 2\pi) = \cos x$. Żaden mniejszy dodatni obrót $T \in (0, 2\pi)$ nie przywraca punktu $(x_0, y_0)$ w to samo miejsce na okręgu – na przykład po półobrocie $\pi$ punkt $(x_0, y_0)$ przechodzi w punkt przeciwny $(-x_0, -y_0)$. Dla sinusa i cosinusa znak ulega zmianie, ale dla tangensa (gdy $x_0 \neq 0$) dzieje się coś wyjątkowego: iloraz $\frac{-y_0}{-x_0}$ po skróceniu minusów równa się dokładnie $\frac{y_0}{x_0}$! Dlatego tangens powtarza swoje wartości już co pół obrotu: $\operatorname{tg}(x + \pi) = \operatorname{tg} x$.
2. **Parzystość cosinusa i nieparzystość sinusa oraz tangensa:** porównaj kąt $x = \frac{\pi}{6}$ z kątem przeciwnym $-x = -\frac{\pi}{6}$ na okręgu jednostkowym. Punkt dla kąta $-\frac{\pi}{6}$ jest lustrzanym odbiciem punktu dla kąta $\frac{\pi}{6}$ względem osi $OX$, ma więc **taką samą** pierwszą współrzędną ($\frac{\sqrt{3}}{2}$) i **przeciwną** drugą współrzędną ($-\frac{1}{2}$). Ta sama symetria działa dla każdego kąta rzeczywistego $x$:
   - $\cos(-x) = \cos x$ – cosinus jest funkcją **parzystą** (wykres $y = \cos x$ jest symetryczny względem osi $OY$),
   - $\sin(-x) = -\sin x$ – sinus jest funkcją **nieparzystą** (wykres $y = \sin x$ jest symetryczny względem początku układu $(0, 0)$),
   - $\operatorname{tg}(-x) = -\operatorname{tg} x$ – tangens jest funkcją **nieparzystą** (wykres $y = \operatorname{tg} x$ jest symetryczny względem punktu $(0, 0)$).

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
text: 'To klasyczna pułapka maturalna! Funkcja $y = \operatorname{tg} x$ jest rosnąca na **każdym pojedynczym przedziale** $\left(-\frac{\pi}{2} + k\pi,\; \frac{\pi}{2} + k\pi\right)$ z osobna, ale **nie jest rosnąca w całej dziedzinie**. Wystarczy konkretny kontrprzykład: argument $\frac{\pi}{4}$ jest mniejszy od argumentu $\frac{3\pi}{4}$, jednak $\operatorname{tg}\frac{\pi}{4} = 1$, podczas gdy $\operatorname{tg}\frac{3\pi}{4} = -1$. Przeskok przez asymptotę pionową $x = \frac{\pi}{2}$ niszczy monotoniczność na sumie przedziałów.'
```

## Wzory redukcyjne bez kucia na pamięć – metoda trzech kroków

W tablicach matematycznych widnieją często długie tabelki z kilkudziesięcioma **wzorami redukcyjnymi** dla kątów postaci $\frac{\pi}{2} \pm \alpha$, $\pi \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$ oraz $2\pi - \alpha$. Uczenie się ich na pamięć prowadzi do ciągłych pomyłek ze znakami. Tymczasem **każdy** wzór redukcyjny wynika z prostych symetrii i obrotów punktu $P = (\cos\alpha, \sin\alpha)$ na okręgu jednostkowym.

```recap
title: Powiązanie wzorów redukcyjnych z symetriami w układzie współrzędnych
prompt: Odbicia i obroty o wielokrotności kąta prostego zmieniają wyłącznie znaki albo kolejność współrzędnych punktu na okręgu.
tabs:
  - label: Symetrie punktu w układzie
    text: 'Odbicie punktu $P = (x, y)$ względem osi $OX$ daje $(x, -y)$, odbicie względem osi $OY$ daje $(-x, y)$, a odbicie względem punktu $(0, 0)$ daje $(-x, -y)$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do symetrii w układzie współrzędnych
  - label: Jak to się łączy ze wzorami redukcyjnymi?
    text: 'Gdy odbijasz punkt $(\cos\alpha, \sin\alpha)$ względem osi $OX$, $OY$ albo środka $(0, 0)$ (kąty $\pi \pm \alpha$, $2\pi - \alpha$), pierwsza współrzędna nadal pozostaje cosinusem, a druga sinusem – zmieniają się najwyżej znaki. Gdy natomiast obracasz ramię o $90^\circ$ lub $270^\circ$ (kąty $\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$), boki trójkąta prostokątnego zamieniają się miejscami (poziomy z pionowym), więc współrzędna $x$ przechodzi w $y$, czyli **cosinus zamienia się w sinus**, a **sinus w cosinus**.'
```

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

Sprawdź tę zamianę osi na konkretnym przykładzie liczbowym: weź kąt $\alpha = 30^\circ$ ($\frac{\pi}{6}$), któremu na okręgu jednostkowym odpowiada punkt $P = \left(\frac{\sqrt{3}}{2},\; \frac{1}{2}\right)$. Obróć ramię kąta o $90^\circ$ przeciwnie do ruchu wskazówek zegara, otrzymując kąt $90^\circ + 30^\circ = 120^\circ$ ($\frac{\pi}{2} + \frac{\pi}{6}$). W nowym położeniu dłuższy odcinek $\frac{\sqrt{3}}{2}$ stoi pionowo w górę, a krótszy odcinek $\frac{1}{2}$ kieruje się poziomo w lewo: nowy punkt to $P' = \left(-\frac{1}{2},\; \frac{\sqrt{3}}{2}\right)$. Odczytujemy stąd wprost:
- nowa wysokość $y' = \frac{\sqrt{3}}{2}$ równa się starej szerokości $x = \cos 30^\circ$, czyli $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$,
- nowa szerokość $x' = -\frac{1}{2}$ równa się minus starej wysokości $-y = -\sin 30^\circ$, czyli $\cos\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$.

Ten sam mechanizm działa dla wszystkich kątów odkładanych od osi układu i układa się w niezawodny trzyetapowy algorytm.

```callout
kind: zapamietaj
title: Uniwersalny algorytm wzorów redukcyjnych (bez kucia tabelek)
text: |
  Aby uprościć funkcję trygonometryczną kąta postaci $k \cdot \frac{\pi}{2} \pm \alpha$ (albo $k \cdot 90^\circ \pm \alpha$):

  1. **Uprość pełne okresy i minus przed całym kątem:** wykorzystaj okresowość ($\sin$ i $\cos$ co $2\pi$, $\operatorname{tg}$ co $\pi$) oraz parzystość cosinusa lub nieparzystość sinusa i tangensa.
  2. **Ustal znak wyniku na podstawie ćwiartki funkcji WYJŚCIOWEJ:** traktuj roboczo kąt $\alpha$ jako kąt ostry ($\alpha \in \left(0, \frac{\pi}{2}\right)$), sprawdź, w której ćwiartce leży cały kąt $k \cdot \frac{\pi}{2} \pm \alpha$, i wpisz przed wynikiem znak, jaki ma w tej ćwiartce **funkcja stojąca po lewej stronie wzoru**.
  3. **Zdecyduj o nazwie funkcji (reguła osi):**
     - jeśli kąt odmierzamy od **osi poziomej $OX$** ($\pi \pm \alpha$, $2\pi - \alpha$, czyli $180^\circ \pm \alpha$, $360^\circ - \alpha$) – **nazwa funkcji pozostaje bez zmian** ($\sin \to \sin$, $\cos \to \cos$, $\operatorname{tg} \to \operatorname{tg}$),
     - jeśli kąt odmierzamy od **osi pionowej $OY$** ($\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$, czyli $90^\circ \pm \alpha$, $270^\circ \pm \alpha$) – **nazwa funkcji zmienia się na kofunkcję**: $\sin \leftrightarrow \cos$, natomiast $\operatorname{tg}\alpha$ przechodzi w odwrotność $\frac{1}{\operatorname{tg}\alpha}$ (dla kątów, dla których $\operatorname{tg}\alpha$ istnieje oraz $\operatorname{tg}\alpha \neq 0$, czyli $\alpha \neq \frac{k\pi}{2}$ przy $k \in \mathbb{Z}$).

  *Ważne:* choć w kroku 2 pomocniczo wyobrażamy sobie ostry kąt $\alpha$, gotowy wzór redukcyjny jest tożsamością prawdziwą dla **każdego** kąta rzeczywistego $\alpha$, dla którego obie strony wzoru są określone!
```

```callout
kind: uwaga
title: 'Najczęstszy błąd: znak bierzesz z funkcji WYJŚCIOWEJ, nie wynikowej!'
text: 'Rozważ wyrażenie $\cos\left(\frac{\pi}{2} + \alpha\right)$. Dla pomocniczego kąta ostrego $\alpha$ kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce. W II ćwiartce **funkcja wyjściowa** (cosinus) jest **ujemna**, mimo że funkcja po zamianie (sinus) byłaby dodatnia. Dlatego poprawny wzór ma znak minus: $\cos\left(\frac{\pi}{2} + \alpha\right) = -\sin\alpha$.'
```

Zobacz ten algorytm w działaniu na dwóch przykładach – liczbowym oraz algebraicznym.

```derivation
title: Przykład 1 – Obliczanie wartości wyrażenia z dużymi i ujemnymi kątami
intro: 'Oblicz dokładną wartość wyrażenia $W = \sin\frac{13\pi}{3} + \cos(-750^\circ) - \operatorname{tg}\frac{7\pi}{4}$.'
steps:
  - label: Krok 1 – Wyłączenie pełnych okresów dla sin(13π/3)
    text: 'Wyłączamy z ułamka $\frac{13\pi}{3}$ największą parzystą wielokrotność liczby $\pi$ (czyli $4\pi = \frac{12\pi}{3}$):'
    eq: '\sin\frac{13\pi}{3} = \sin\left(4\pi + \frac{\pi}{3}\right)'
    op: 'Pomijamy dwa pełne okresy $4\pi = 2 \cdot 2\pi$'
    why: 'Funkcja sinus ma okres podstawowy $2\pi$, więc dodanie $4\pi$ nie zmienia jej wartości.'
  - label: Krok 2 – Redukcja do kąta ostrego
    eq: '\sin\frac{13\pi}{3} = \sin\frac{\pi}{3}'
    op: 'Odczytujemy dokładną wartość $\sin\frac{\pi}{3}$'
    why: 'Kąt $\frac{\pi}{3}$ odpowiada kątowi $60^\circ$, którego sinus wynosi $\frac{\sqrt{3}}{2}$.'
  - label: Krok 3 – Wartość pierwszego składnika
    eq: '\sin\frac{13\pi}{3} = \frac{\sqrt{3}}{2}'
    op: 'Przechodzimy do drugiego składnika $\cos(-750^\circ)$ i korzystamy z parzystości cosinusa'
    why: 'Ponieważ cosinus jest funkcją parzystą ($\cos(-x) = \cos x$), znak minus przed argumentem znika.'
  - label: Krok 4 – Usunięcie znaku minus z argumentu cosinusa
    text: 'Obliczamy teraz drugi składnik $\cos(-750^\circ)$:'
    eq: '\cos(-750^\circ) = \cos 750^\circ'
    op: 'Wyłączamy z kąta $750^\circ$ dwa pełne obroty $2 \cdot 360^\circ = 720^\circ$'
    why: 'Zapis $750^\circ = 2 \cdot 360^\circ + 30^\circ$ pozwala bezpośrednio usunąć pełne okresy cosinusa.'
  - label: Krok 5 – Rozbicie kąta 750° na pełne obroty i kąt ostry
    eq: '\cos(-750^\circ) = \cos\left(2 \cdot 360^\circ + 30^\circ\right)'
    op: 'Pomijamy dwa pełne obroty $720^\circ$'
    why: 'Funkcja cosinus ma okres $360^\circ$, więc $\cos(2 \cdot 360^\circ + 30^\circ) = \cos 30^\circ$.'
  - label: Krok 6 – Redukcja cosinusa do kąta ostrego
    eq: '\cos(-750^\circ) = \cos 30^\circ'
    op: 'Odczytujemy dokładną wartość $\cos 30^\circ$'
    why: 'W I ćwiartce $\cos 30^\circ$ wynosi dokładnie $\frac{\sqrt{3}}{2}$.'
  - label: Krok 7 – Wartość drugiego składnika
    eq: '\cos(-750^\circ) = \frac{\sqrt{3}}{2}'
    op: 'Przechodzimy do trzeciego składnika $\operatorname{tg}\frac{7\pi}{4}$ i zapisujemy kąt względem osi poziomej $2\pi$'
    why: 'Zapis $2\pi - \frac{\pi}{4}$ wykorzystuje oś poziomą $OX$, więc nazwa funkcji tangens nie ulegnie zmianie.'
  - label: Krok 8 – Zapisanie kąta 7π/4 względem osi poziomej
    text: 'Obliczamy trzeci składnik $\operatorname{tg}\frac{7\pi}{4}$:'
    eq: '\operatorname{tg}\frac{7\pi}{4} = \operatorname{tg}\left(2\pi - \frac{\pi}{4}\right)'
    op: 'Stosujemy regułę znaków i osi dla IV ćwiartki'
    why: 'Kąt $2\pi - \frac{\pi}{4}$ leży w IV ćwiartce, gdzie tangens jest ujemny, a oś $OX$ zachowuje nazwę funkcji.'
  - label: Krok 9 – Redukcja tangensa do kąta ostrego
    eq: '\operatorname{tg}\frac{7\pi}{4} = -\operatorname{tg}\frac{\pi}{4}'
    op: 'Podstawiamy wartość $\operatorname{tg}\frac{\pi}{4} = 1$'
    why: 'Otrzymujemy dokładną ujemną wartość trzeciego składnika.'
  - label: Krok 10 – Wartość trzeciego składnika
    eq: '\operatorname{tg}\frac{7\pi}{4} = -1'
    op: 'Podstawiamy wszystkie trzy obliczone wartości do wyrażenia $W$'
    why: 'Zwracamy szczególną uwagę na podwójny minus w wyrazie $-\operatorname{tg}\frac{7\pi}{4} = -(-1)$.'
  - label: Krok 11 – Obliczenie wyrażenia W
    eq: 'W = \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} - (-1)'
    op: 'Dodajemy dwie połówki pierwiastka z trzech i zamieniamy $-(-1)$ na $+1$'
    why: 'Suma $\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2}$ wynosi dokładnie $\sqrt{3}$.'
  - label: Krok 12 – Wynik końcowy
    eq: 'W = \sqrt{3} + 1'
result: 'Dokładna wartość wyrażenia wynosi $W = \sqrt{3} + 1$.'
```

```derivation
title: Przykład 2 – Upraszczanie ilorazu za pomocą wzorów redukcyjnych
intro: 'Uprość wyrażenie $U(\alpha) = \frac{\sin(\pi + \alpha) \cdot \cos\left(\frac{3\pi}{2} - \alpha\right)}{\cos(2\pi - \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right)}$ przy założeniu $\cos\alpha \neq 0$.'
steps:
  - label: Krok 1 – Redukcja pierwszego czynnika w liczniku
    text: 'Kąt $\pi + \alpha$ leży w III ćwiartce (sinus ujemny) i jest odkładany od osi poziomej $OX$ (nazwa zostaje):'
    eq: '\sin(\pi + \alpha) = -\sin\alpha'
    op: 'Redukujemy drugi czynnik licznika: $\cos\left(\frac{3\pi}{2} - \alpha\right)$'
    why: 'Kąt $\frac{3\pi}{2} - \alpha$ leży w III ćwiartce (wyjściowy cosinus jest ujemny) i jest odkładany od osi pionowej $OY$ (nazwa zmienia się na sinus).'
  - label: Krok 2 – Redukcja drugiego czynnika w liczniku
    eq: '\cos\left(\frac{3\pi}{2} - \alpha\right) = -\sin\alpha'
    op: 'Redukujemy pierwszy czynnik mianownika: $\cos(2\pi - \alpha)$'
    why: 'Kąt $2\pi - \alpha$ leży w IV ćwiartce (cosinus jest dodatni) i jest odkładany od osi poziomej $OX$ (nazwa zostaje).'
  - label: Krok 3 – Redukcja pierwszego czynnika w mianowniku
    eq: '\cos(2\pi - \alpha) = \cos\alpha'
    op: 'Redukujemy drugi czynnik mianownika: $\sin\left(\frac{\pi}{2} + \alpha\right)$'
    why: 'Kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce (wyjściowy sinus jest dodatni) i jest odkładany od osi pionowej $OY$ (nazwa zmienia się na cosinus).'
  - label: Krok 4 – Redukcja drugiego czynnika w mianowniku
    eq: '\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha'
    op: 'Podstawiamy wszystkie cztery uproszczone czynniki do ułamka $U(\alpha)$'
    why: 'Każdy czynnik został sprowadzony do pojedynczej funkcji kąta $\alpha$.'
  - label: Krok 5 – Podstawienie do wyrażenia U(α)
    eq: 'U(\alpha) = \frac{(-\sin\alpha) \cdot (-\sin\alpha)}{\cos\alpha \cdot \cos\alpha}'
    op: 'Mnożymy czynniki w liczniku i mianowniku (iloczyn dwóch wyrażeń z minusem jest dodatni)'
    why: 'Otrzymujemy iloraz kwadratów funkcji sinus i cosinus.'
  - label: Krok 6 – Uproszczenie licznika i mianownika
    eq: 'U(\alpha) = \frac{\sin^2\alpha}{\cos^2\alpha}'
    op: 'Zastępujemy iloraz $\frac{\sin\alpha}{\cos\alpha}$ tangensem (przy założeniu $\cos\alpha \neq 0$)'
    why: 'Ponieważ $\cos\alpha \neq 0$, otrzymujemy kwadrat tangensa kąta $\alpha$.'
  - label: Krok 7 – Zapis końcowy
    eq: 'U(\alpha) = \operatorname{tg}^2\alpha'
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
title: Przykład 3 – Rozwiązywanie równania cos x = −√2/2 z pomocą wykresu i okresowości
intro: 'Wyznacz wszystkie rozwiązania równania $\cos x = -\frac{\sqrt{2}}{2}$ w przedziale $[0, 2\pi]$, a następnie zapisz wszystkie rozwiązania w zbiorze $\mathbb{R}$.'
steps:
  - label: Krok 1 – Ustalenie przedziałów, w których cosinus jest ujemny
    text: 'Z wykresu funkcji $y = \cos x$ na przedziale $[0, 2\pi]$ widzimy, że prosta pozioma $y = -\frac{\sqrt{2}}{2}$ przecina cosinusoidę w dwóch punktach – w przedziale $\left(\frac{\pi}{2}, \pi\right)$ (II ćwiartka) oraz w przedziale $\left(\pi, \frac{3\pi}{2}\right)$ (III ćwiartka). Najpierw odczytujemy kąt ostry $\alpha_0$ o tym samym module cosinusa:'
    eq: '\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}'
    op: 'Wyznaczamy dwa rozwiązania bazowe $x_1$ (w II ćwiartce) i $x_2$ (w III ćwiartce) za pomocą wzorów redukcyjnych $\cos(\pi \mp \alpha_0) = -\cos\alpha_0$'
    why: 'W II ćwiartce kąt jest mniejszy od $\pi$ o kąt pomocniczy $\frac{\pi}{4}$, a w III ćwiartce jest większy od $\pi$ o $\frac{\pi}{4}$; dla obu kątów cosinus ma znak przeciwny do $\cos\frac{\pi}{4}$.'
  - label: Krok 2 – Rozwiązania w II i III ćwiartce
    eq: 'x_1 = \pi - \frac{\pi}{4} \qquad \text{lub} \qquad x_2 = \pi + \frac{\pi}{4}'
    op: 'Zapisujemy $\pi$ jako $\frac{4\pi}{4}$ i wykonujemy odejmowanie oraz dodawanie ułamków'
    why: 'Otrzymujemy oba dokładne rozwiązania należące do przedziału $[0, 2\pi]$.'
  - label: Krok 3 – Rozwiązania w przedziale od 0 do 2π
    eq: 'x_1 = \frac{3\pi}{4} \qquad \text{lub} \qquad x_2 = \frac{5\pi}{4}'
    op: 'Dodajemy dowolną całkowitą wielokrotność okresu podstawowego $2\pi$ do każdego z dwóch rozwiązań bazowych'
    why: 'Ponieważ funkcja cosinus powtarza swoje wartości dokładnie co $2\pi$, przesunięcie każdego punktu przecięcia o $2k\pi$ ($k \in \mathbb{Z}$) daje nieskończoną serię wszystkich rozwiązań rzeczywistych.'
  - label: Krok 4 – Wszystkie rozwiązania w zbiorze liczb rzeczywistych
    eq: 'x = \frac{3\pi}{4} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{4} + 2k\pi \qquad (k \in \mathbb{Z})'
result: 'W przedziale $[0, 2\pi]$ równanie ma dwa rozwiązania: $x = \frac{3\pi}{4}$ oraz $x = \frac{5\pi}{4}$. W całym zbiorze $\mathbb{R}$ rozwiązaniami są liczby postaci $x = \frac{3\pi}{4} + 2k\pi$ oraz $x = \frac{5\pi}{4} + 2k\pi$, gdzie $k \in \mathbb{Z}$.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż zadania na kartce, zanim porównasz swoje kroki ze wskazówkami i rozwiązaniami.

```reveal
title: Zadanie 1 – Obliczanie wartości wyrażenia za pomocą parzystości i wzorów redukcyjnych
prompt: 'Oblicz dokładną wartość wyrażenia $A = \cos\frac{11\pi}{6} - \sin\left(-\frac{7\pi}{6}\right) + \operatorname{tg}\frac{5\pi}{4}$.'
hint: 'Kąt $\frac{11\pi}{6}$ zapisz jako $2\pi - \frac{\pi}{6}$, przy sinusie kąta ujemnego wyciągnij znak minus przed sinus (nieparzystość), a kąt $\frac{5\pi}{4}$ rozbij jako $\pi + \frac{\pi}{4}$.'
steps:
  - label: Krok 1 – Redukcja pierwszego składnika cos(11π/6)
    text: 'Kąt $\frac{11\pi}{6} = 2\pi - \frac{\pi}{6}$ leży w IV ćwiartce, gdzie cosinus jest dodatni, a odniesienie do osi $OX$ zachowuje nazwę funkcji:'
    eq: '\cos\frac{11\pi}{6} = \cos\frac{\pi}{6}'
    op: 'Odczytujemy dokładną wartość cosinusa kąta $\frac{\pi}{6}$'
    why: 'Kąt $\frac{\pi}{6}$ to $30^\circ$, a $\cos 30^\circ = \frac{\sqrt{3}}{2}$.'
  - label: Krok 2 – Wartość pierwszego składnika
    eq: '\cos\frac{11\pi}{6} = \frac{\sqrt{3}}{2}'
    op: 'Przechodzimy do drugiego składnika $-\sin\left(-\frac{7\pi}{6}\right)$ i stosujemy nieparzystość sinusa'
    why: 'Z nieparzystości sinusa zachodzi $\sin\left(-\frac{7\pi}{6}\right) = -\sin\frac{7\pi}{6}$, więc dwa minusy przed sinusem znoszą się.'
  - label: Krok 3 – Wyciągnięcie minusa przed sinus
    text: 'Obliczamy teraz drugi składnik $-\sin\left(-\frac{7\pi}{6}\right)$:'
    eq: '-\sin\left(-\frac{7\pi}{6}\right) = \sin\frac{7\pi}{6}'
    op: 'Zapisujemy kąt $\frac{7\pi}{6}$ jako $\pi + \frac{\pi}{6}$ względem osi poziomej'
    why: 'Odniesienie do osi poziomej $\pi$ zachowa nazwę funkcji sinus.'
  - label: Krok 4 – Rozbicie kąta 7π/6
    eq: '-\sin\left(-\frac{7\pi}{6}\right) = \sin\left(\pi + \frac{\pi}{6}\right)'
    op: 'Stosujemy wzór redukcyjny dla III ćwiartki'
    why: 'Kąt $\pi + \frac{\pi}{6}$ leży w III ćwiartce, gdzie sinus jest ujemny, a oś pozioma zachowuje nazwę funkcji.'
  - label: Krok 5 – Redukcja drugiego składnika do kąta ostrego
    eq: '-\sin\left(-\frac{7\pi}{6}\right) = -\sin\frac{\pi}{6}'
    op: 'Wstawiamy dokładną wartość $\sin\frac{\pi}{6} = \frac{1}{2}$'
    why: 'Otrzymujemy dokładną wartość drugiego składnika.'
  - label: Krok 6 – Wartość drugiego składnika
    eq: '-\sin\left(-\frac{7\pi}{6}\right) = -\frac{1}{2}'
    op: 'Przechodzimy do trzeciego składnika $\operatorname{tg}\frac{5\pi}{4}$ i zapisujemy $\frac{5\pi}{4}$ jako $\pi + \frac{\pi}{4}$'
    why: 'Okres podstawowy funkcji tangens wynosi dokładnie $\pi$, więc dodanie $\pi$ nie zmienia wartości funkcji.'
  - label: Krok 7 – Wykorzystanie okresowości tangensa
    text: 'Obliczamy trzeci składnik $\operatorname{tg}\frac{5\pi}{4}$:'
    eq: '\operatorname{tg}\frac{5\pi}{4} = \operatorname{tg}\left(\pi + \frac{\pi}{4}\right)'
    op: 'Pomijamy okres $\pi$'
    why: 'Funkcja tangens jest okresowa z okresem podstawowym $\pi$.'
  - label: Krok 8 – Redukcja trzeciego składnika do kąta ostrego
    eq: '\operatorname{tg}\frac{5\pi}{4} = \operatorname{tg}\frac{\pi}{4}'
    op: 'Odczytujemy wartość $\operatorname{tg}\frac{\pi}{4}$'
    why: 'Tangens kąta $45^\circ$ wynosi $1$.'
  - label: Krok 9 – Wartość trzeciego składnika
    eq: '\operatorname{tg}\frac{5\pi}{4} = 1'
    op: 'Podstawiamy wszystkie trzy wartości do wyrażenia $A$'
    why: 'Łączymy otrzymane liczby dokładne w jeden ułamek.'
  - label: Krok 10 – Obliczenie sumy
    eq: 'A = \frac{\sqrt{3}}{2} - \frac{1}{2} + 1'
    op: 'Dodajemy $-\frac{1}{2} + 1 = +\frac{1}{2}$ i zapisujemy wynik na wspólnej kresce ułamkowej'
    why: 'Oba składniki mają wspólny mianownik $2$, co daje zwięzłą postać końcową.'
  - label: Krok 11 – Wynik końcowy
    eq: 'A = \frac{\sqrt{3} + 1}{2}'
result: 'Dokładna wartość wyrażenia wynosi $A = \frac{\sqrt{3} + 1}{2}$.'
```

```reveal
title: Zadanie 2 – Dowód tożsamości z użyciem wzorów redukcyjnych
prompt: 'Wykaż, że dla każdej liczby rzeczywistej $\alpha$ zachodzi równość $\sin(\pi - \alpha) \cdot \cos\left(\frac{3\pi}{2} + \alpha\right) - \cos(\pi + \alpha) \cdot \sin\left(\frac{\pi}{2} + \alpha\right) = 1$.'
hint: 'Zredukuj kolejno każdy z czterech czynników lewej strony metodą trzech kroków. Zwróć szczególną uwagę na zmianę nazwy funkcji w wyrazach z $\frac{3\pi}{2}$ i $\frac{\pi}{2}$ oraz na znak funkcji wyjściowej!'
steps:
  - label: Krok 1 – Redukcja czynników pierwszego iloczynu
    text: 'Kąt $\pi - \alpha$ leży w II ćwiartce (sinus dodatni, oś $OX$), natomiast kąt $\frac{3\pi}{2} + \alpha$ leży w IV ćwiartce (wyjściowy cosinus dodatni, oś $OY$ zmienia nazwę na sinus):'
    eq: '\sin(\pi - \alpha) = \sin\alpha'
    op: 'Zapisujemy drugi czynnik pierwszego iloczynu po redukcji'
    why: 'W IV ćwiartce cosinus jest dodatni, a kąt $\frac{3\pi}{2}$ leży na osi pionowej $OY$, więc cosinus przechodzi w $+\sin\alpha$.'
  - label: Krok 2 – Redukcja drugiego czynnika pierwszego iloczynu
    eq: '\cos\left(\frac{3\pi}{2} + \alpha\right) = \sin\alpha'
    op: 'Redukujemy czynniki drugiego iloczynu: $\cos(\pi + \alpha)$ oraz $\sin\left(\frac{\pi}{2} + \alpha\right)$'
    why: 'Kąt $\pi + \alpha$ leży w III ćwiartce (cosinus ujemny, oś $OX$ zachowuje nazwę), a kąt $\frac{\pi}{2} + \alpha$ leży w II ćwiartce (wyjściowy sinus dodatni, oś $OY$ zmienia nazwę na cosinus).'
  - label: Krok 3 – Redukcja trzeciego czynnika
    eq: '\cos(\pi + \alpha) = -\cos\alpha'
    op: 'Zapisujemy czwarty czynnik po redukcji'
    why: 'Zgodnie z analizą dla II ćwiartki i osi pionowej dostajemy $+\cos\alpha$.'
  - label: Krok 4 – Redukcja czwartego czynnika
    eq: '\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha'
    op: 'Oznaczamy lewą stronę dowodzonej równości przez $L$ i podstawiamy wszystkie cztery zredukowane czynniki'
    why: 'Sprowadzamy całą lewą stronę do wyrażenia zależnego wyłącznie od $\sin\alpha$ i $\cos\alpha$.'
  - label: Krok 5 – Podstawienie do lewej strony
    text: 'Oznaczmy lewą stronę równości przez $L$ i podstawmy obliczone wyrażenia:'
    eq: 'L = \sin\alpha \cdot \sin\alpha - (-\cos\alpha) \cdot \cos\alpha'
    op: 'Wykonujemy mnożenia i zmieniamy znak odjęcia wyrażenia ujemnego na dodawanie'
    why: 'Otrzymujemy dokładnie sumę kwadratów sinusa i cosinusa tego samego kąta $\alpha$.'
  - label: Krok 6 – Zastosowanie jedynki trygonometrycznej
    eq: 'L = \sin^2\alpha + \cos^2\alpha'
    op: 'Korzystamy z jedynki trygonometrycznej prawdziwej dla każdego $\alpha \in \mathbb{R}$'
    why: 'Jedynka trygonometryczna daje bezpośrednio wartość $1$, czyli prawą stronę równości.'
  - label: Krok 7 – Zakończenie dowodu
    eq: 'L = 1'
result: 'Lewa strona redukuje się do $\sin^2\alpha + \cos^2\alpha = 1$, co kończy dowód równości dla każdej liczby rzeczywistej $\alpha$.'
```

```reveal
title: Zadanie 3 – Zbiór wartości przekształconego sinusa oraz równanie w przedziale od 0 do 2π
prompt: '(a) Wyznacz zbiór wartości funkcji $g(x) = 2\sin x - 3$. (b) Wykorzystując wykres funkcji $y = \sin x$ oraz wzory redukcyjne, znajdź wszystkie rozwiązania równania $\sin x = -\frac{1}{2}$ należące do przedziału $[0, 2\pi]$.'
hint: 'W podpunkcie (a) zacznij od podwójnej nierówności $-1 \le \sin x \le 1$ i wykonaj po kolei mnożenie przez $2$ oraz odejmowanie $3$. W podpunkcie (b) sprawdź, w których dwóch ćwiartkach sinus jest ujemny.'
steps:
  - label: 'Podpunkt (a) – Zbiór wartości bazowej funkcji sinus'
    text: 'Zaczynamy od znanego zbioru wartości funkcji $y = \sin x$:'
    eq: '-1 \le \sin x \le 1'
    op: 'Mnożymy wszystkie trzy części podwójnej nierówności przez dodatnią liczbę $2$'
    why: 'Mnożenie przez liczbę dodatnią zachowuje zwroty nierówności i daje zakres wartości wyrażenia $2\sin x$.'
  - label: 'Podpunkt (a) – Przeskalowanie wartości przez 2'
    eq: '-2 \le 2\sin x \le 2'
    op: 'Odejmujemy liczbę $3$ od wszystkich trzech części nierówności'
    why: 'Przesunięcie wykresu o $3$ jednostki w dół przesuwa zbiór wartości o $-3$.'
  - label: 'Podpunkt (a) – Zbiór wartości funkcji g'
    eq: '-5 \le 2\sin x - 3 \le -1'
    note: 'Ponieważ funkcja $\sin x$ przyjmuje wszystkie wartości z przedziału $[-1, 1]$, a przekształcenie $y \mapsto 2y - 3$ jest ciągłe i rosnące, funkcja $g$ osiąga każdą liczbę z przedziału $[-5, -1]$. Zatem $ZW_g = [-5, -1]$.'
    op: 'Przechodzimy do podpunktu (b) i szukamy kąta ostrego pomocniczego $\alpha_0$, dla którego $\sin\alpha_0 = \frac{1}{2}$'
    why: 'Znamy wartość $\sin\frac{\pi}{6} = \frac{1}{2}$; teraz przeniesiemy ją do ćwiartek, w których sinus jest ujemny (III i IV).'
  - label: 'Podpunkt (b) – Wyznaczenie obu rozwiązań z III i IV ćwiartki'
    text: 'W przedziale $[0, 2\pi]$ sinus jest ujemny w III ćwiartce ($\sin(\pi + \alpha_0) = -\sin\alpha_0$) oraz w IV ćwiartce ($\sin(2\pi - \alpha_0) = -\sin\alpha_0$):'
    eq: 'x_1 = \pi + \frac{\pi}{6} \qquad \text{lub} \qquad x_2 = 2\pi - \frac{\pi}{6}'
    op: 'Sprowadzamy oba wyrażenia do wspólnego mianownika $6$'
    why: 'Zapisujemy $\pi = \frac{6\pi}{6}$ oraz $2\pi = \frac{12\pi}{6}$, aby wyznaczyć oba rozwiązania z przedziału $[0, 2\pi]$.'
  - label: 'Podpunkt (b) – Zestawienie rozwiązań'
    eq: 'x_1 = \frac{7\pi}{6} \qquad \text{lub} \qquad x_2 = \frac{11\pi}{6}'
result: '(a) Zbiorem wartości funkcji $g(x) = 2\sin x - 3$ jest przedział $[-5, -1]$. (b) Równanie $\sin x = -\frac{1}{2}$ w przedziale $[0, 2\pi]$ ma dokładnie dwa rozwiązania: $x = \frac{7\pi}{6}$ oraz $x = \frac{11\pi}{6}$.'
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
    explanation: 'Wykres cosinusa jest symetryczny względem osi $OY$ ($\cos(-x) = \cos x$), powtarza się co pełny obrót $2\pi$ i przecina oś $OX$ w punktach, w których ramię końcowe leży na osi $OY$, czyli dla $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).'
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

- **Wykresy i kluczowe własności:** funkcje $\sin x$ i $\cos x$ mają dziedzinę $\mathbb{R}$, zbiór wartości $[-1, 1]$ i okres podstawowy $2\pi$; funkcja $\operatorname{tg} x$ ma dziedzinę $\mathbb{R} \setminus \left\{\frac{\pi}{2} + k\pi : k \in \mathbb{Z}\right\}$, zbiór wartości $\mathbb{R}$, asymptoty pionowe w punktach wyłączonych i okres podstawowy $\pi$.
- **Parzystość i symetria wykresów:** $\cos(-x) = \cos x$ (funkcja parzysta, symetria względem osi $OY$), natomiast $\sin(-x) = -\sin x$ oraz $\operatorname{tg}(-x) = -\operatorname{tg} x$ (funkcje nieparzyste, symetria względem punktu $(0, 0)$).
- **Wzory redukcyjne bez kucia:** usuń pełne okresy, wyznacz znak **funkcji wyjściowej** w ćwiartce kąta (traktując pomocniczo $\alpha$ jako kąt ostry), a następnie zachowaj nazwę przy osi poziomej $OX$ ($\pi \pm \alpha$, $2\pi - \alpha$) lub zamień ją na kofunkcję przy osi pionowej $OY$ ($\frac{\pi}{2} \pm \alpha$, $\frac{3\pi}{2} \pm \alpha$).
- **Wykres jako mapa rozwiązań:** znalezienie wszystkich rozwiązań równania typu $\cos x = a$ w jednym okresie $[0, 2\pi]$ oraz dopisanie wielokrotności okresu $+ 2k\pi$ ($k \in \mathbb{Z}$) opisuje wszystkie rozwiązania w całym zbiorze $\mathbb{R}$.
- **Eksploracja cyfrowa:** kalkulator graficzny pozwala błyskawicznie dostrzec przesunięcia między krzywymi, sformułować hipotezę o okresie $y = \sin(kx)$ i wskazać konkretny kontrprzykład obalający fałszywy wzór.
