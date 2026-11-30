---
title: 'Równanie stycznej, badanie monotoniczności funkcji i ekstrema z użyciem pochodnej'
requirements: ["III.10"]
minutes: 45
status: szkic
goals:
  - wyznaczysz równanie stycznej do wykresu funkcji w zadanym punkcie oraz znajdziesz punkty styczności, w których styczna jest równoległa lub prostopadła do danej prostej,
  - zbadasz monotoniczność funkcji wielomianowej i wymiernej na podstawie znaku jej pochodnej z uwzględnieniem dziedziny,
  - rozróżnisz warunek konieczny od warunku wystarczającego istnienia ekstremum lokalnego i wyznaczysz ekstrema na podstawie zmiany znaku pochodnej,
  - 'unikniesz typowych pułapek maturalnych: łączenia przedziałów monotoniczności znakiem sumy zbiorów oraz mylenia punktu stacjonarnego bez zmiany znaku pochodnej z ekstremum.'
keywords: [równanie stycznej, współczynnik kierunkowy stycznej, monotoniczność funkcji, przedziały monotoniczności, ekstremum lokalne, maksimum lokalne, minimum lokalne, warunek konieczny ekstremum, warunek wystarczający ekstremum, punkt stacjonarny]
---

## Jak rozpoznać kształt krzywej bez rysowania stu punktów?

Wyobraź sobie, że projektujesz profil toru kolejki górskiej opisany wielomianem trzeciego stopnia $f(x) = 2x^3 - 3x^2 - 12x + 5$, gdzie liczba $x$ oznacza położenie poziome, a wartość $f(x)$ opisuje wysokość toru nad poziomem ziemi. Gdy badana funkcja jest funkcją kwadratową, problem znalezienia szczytu albo doliny rozwiązuje pojedynczy wzór na odciętą wierzchołka paraboli $p = -\frac{b}{2a}$. Parabola jest bowiem zawsze idealnie symetryczna i ma dokładnie jeden wierzchołek.

Dla wielomianu trzeciego stopnia $f(x) = 2x^3 - 3x^2 - 12x + 5$ albo funkcji wymiernej $g(x) = \frac{x^2 + 9}{x}$ nie istnieje żaden uniwersalny wzór na „wierzchołek”. Nawet gdyby narysować wykres za pomocą dwudziestu punktów z tabelki, między wybranymi argumentami wciąż mogłoby się ukrywać niewielkie wzniesienie albo głębokie zagłębienie.

To właśnie ograniczenie rozwiązuje **pochodna funkcji**. Zamiast zgadywać kształt wykresu funkcji $f$, badamy jej pochodną $f'(x)$, która w każdym punkcie mierzy **chwilowe nachylenie wykresu** (współczynnik kierunkowy stycznej). Dzięki pochodnej trzy trudne zadania geometryczne – wyznaczenie prostej idealnie przylegającej do krzywej, wskazanie przedziałów wzrostu i spadku oraz znalezienie wszystkich szczytów i dolin – sprowadzają się do czystej algebry: rozwiązywania równań i nierówności dla funkcji $f'(x)$.

```recap
title: Zanim zaczniesz – przypomnij sobie równanie prostej i nierówności kwadratowe
prompt: Otwórz zakładki, aby odświeżyć narzędzia z poziomu podstawowego potrzebne do wyznaczania stycznych oraz badania znaku pochodnej.
tabs:
  - label: Równanie kierunkowe prostej
    text: 'Prosta nierównoległa do osi $Oy$ ma równanie $y = ax + b$, gdzie $a$ to współczynnik kierunkowy decydujący o nachyleniu prostej. Jeżeli prosta ma współczynnik kierunkowy $a$ i przechodzi przez znany punkt $P = (x_0, y_0)$, to jej równanie można zapisać bezpośrednio w postaci $y - y_0 = a(x - x_0)$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Wróć do równania kierunkowego prostej
  - label: Proste równoległe i prostopadłe
    text: 'Dwie proste o równaniach $y = a_1 x + b_1$ oraz $y = a_2 x + b_2$ są **równoległe** wtedy i tylko wtedy, gdy mają równe współczynniki kierunkowe ($a_1 = a_2$). Są **prostopadłe** wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi $-1$ ($a_1 \cdot a_2 = -1$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: Wróć do prostych równoległych i prostopadłych
  - label: Nierówności kwadratowe
    text: 'Znak wyrażenia kwadratowego $ax^2 + bx + c$ odczytujemy z położenia miejsc zerowych $x_1, x_2$ oraz kierunku ramion paraboli (dla $a > 0$ ramiona są skierowane w górę, więc wyrażenie jest ujemne między pierwiastkami i dodatnie poza nimi).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Wróć do nierówności kwadratowych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Współczynnik kierunkowy stycznej w punkcie $x_0$ jest równy wartości pochodnej $f''(x_0)$, więc równanie stycznej to po prostu prosta przez punkt $(x_0, f(x_0))$ o nachyleniu $a = f''(x_0)$. Z kolei badanie monotoniczności funkcji trzeciego stopnia polega na zbadaniu znaku jej pochodnej, czyli na rozwiązaniu nierówności kwadratowej.'
```

## Równanie stycznej do wykresu funkcji w punkcie

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Styczna do paraboli – punkt i nachylenie
caption: 'Parabola f(x) = x² i styczna w punkcie P. Suwak x₀ przesuwa punkt styczności, suwak h ustawia punkt kontrolny Q, w którym porównujemy wykres ze styczną.'
height: 460
markers: false
params: { tryb: sieczna, f: x2, styczna: true, rownanie: true, przyblizenie: true, sieczna: false }
controls:
  - { id: x0, label: 'x₀ – odcięta punktu styczności', type: slider, min: -2, max: 3, step: 0.5, value: 2 }
  - { id: h, label: 'h – odległość punktu kontrolnego od x₀', type: slider, min: -1, max: 1, step: 0.05, value: 0 }
steps:
  - title: Punkt i nachylenie
    text: 'Styczna w punkcie $P = (2, 4)$ przechodzi przez $P$ i ma nachylenie równe pochodnej: $f''(2) = 2 \cdot 2 = 4$.'
    focus: styczna
    state: { x0: 2, h: 0 }
  - title: Równanie prostej
    text: 'Prosta o nachyleniu $4$ przez punkt $(2, 4)$: $y - 4 = 4(x - 2)$, czyli $y = 4x - 4$.'
    state: { x0: 2, h: 0 }
  - title: Tuż obok punktu styczności
    text: 'Dla $x = 2{,}1$ na paraboli jest $4{,}41$, a na stycznej $4{,}40$. Różnica to tylko $0{,}01$ – blisko $P$ styczna prawie nie odstaje od wykresu.'
    state: { x0: 2, h: 0.1 }
  - title: Dalej jest gorzej
    text: 'Dla $x = 3$ parabola daje $9$, styczna $8$. Styczna dobrze przybliża wykres tylko w pobliżu punktu styczności.'
    state: { x0: 2, h: 1 }
  - title: Inny punkt – inna styczna
    text: 'Dla $x_0 = -1$: $f(-1) = 1$ i $f''(-1) = -2$, więc $y = -2(x + 1) + 1 = -2x - 1$. Przesuwaj suwak $x_0$ i sprawdzaj równanie własnym rachunkiem.'
    state: { x0: -1, h: 0 }
parts:
  - id: wykres
    name: 'Parabola $f(x) = x^2$'
    text: 'Jej pochodna to $f''(x) = 2x$.'
  - id: punkt-p
    name: 'Punkt styczności $P$'
    text: 'Leży jednocześnie na wykresie i na stycznej: $P = (x_0, f(x_0))$.'
  - id: styczna
    name: Styczna
    text: 'Prosta przez $P$ o współczynniku kierunkowym $f''(x_0)$.'
  - id: punkt-q
    name: Punkt kontrolny
    text: 'Punkt wykresu w odległości $h$ od $x_0$; mała kropka pod nim albo nad nim leży na stycznej.'
  - id: odczyt
    name: Rachunek
    text: 'Nachylenie, równanie stycznej i porównanie wartości na wykresie i na stycznej.'
```

Zacznijmy od konkretnego, namacalnego przykładu. Rozważ parabolę opisaną wzorem $f(x) = x^2$ i wybierz na niej punkt $P = (2, 4)$. Szukamy prostej stycznej do wykresu funkcji $f$ w punkcie $P$. Z interpretacji geometrycznej pochodnej wiemy już dwie kluczowe informacje o tej prostej:
- styczna przechodzi przez punkt styczności $P = (2, 4)$,
- współczynnik kierunkowy stycznej jest równy pochodnej funkcji $f$ w punkcie $x_0 = 2$; ponieważ $f'(x) = 2x$, otrzymujemy nachylenie $a = f'(2) = 4$.

Każdy punkt $(x, y)$ leżący na tej stycznej (różny od punktu $P$) tworzy z punktem $P = (2, 4)$ iloraz różnicowy równy współczynnikowi kierunkowemu $a = 4$, czyli $\frac{y - 4}{x - 2} = 4$. Po pomnożeniu obu stron przez $(x - 2)$ dostajemy równanie $y - 4 = 4(x - 2)$, a po przeniesieniu liczby $-4$ na prawą stronę otrzymujemy postać kierunkową $y = 4x - 4$.

Sprawdźmy sens liczbowy tego wyniku. W samym punkcie $x = 2$ parabola daje wartość $f(2) = 4$, a styczna daje $y = 4 \cdot 2 - 4 = 4$. A co dzieje się tuż obok, na przykład dla $x = 2{,}1$? Wartość na paraboli wynosi $f(2{,}1) = 2{,}1^2 = 4{,}41$, natomiast wartość na stycznej wynosi $4 \cdot 2{,}1 - 4 = 4{,}40$. Różnica wynosi zaledwie $0{,}01$! Styczna jest więc **najlepszym liniowym przybliżeniem** wykresu funkcji w bezpośrednim otoczeniu punktu styczności.

Rozumowanie dla dowolnej funkcji różniczkowalnej $f$ w punkcie $P = (x_0, f(x_0))$ jest identyczne: zastępujemy punkt $(2, 4)$ punktem $(x_0, f(x_0))$, a nachylenie $4$ wartością pochodnej $f'(x_0)$.

```callout
kind: definicja
title: Równanie stycznej do wykresu funkcji w punkcie
text: |
  Jeżeli funkcja $f$ ma pochodną skończoną w punkcie $x_0$, to równanie **stycznej** do wykresu funkcji $f$ w punkcie styczności $P = (x_0, f(x_0))$ ma postać:

  $$
  y - f(x_0) = f'(x_0)(x - x_0)
  $$

  Po przeniesieniu składnika $f(x_0)$ na prawą stronę otrzymujemy najczęściej używaną postać:

  $$
  y = f'(x_0)(x - x_0) + f(x_0)
  $$

  Liczba $a = f'(x_0)$ jest współczynnikiem kierunkowym tej stycznej i jest równa tangensowi kąta nachylenia stycznej do dodatniej półosi $Ox$: $f'(x_0) = \operatorname{tg}\alpha$.
```

```callout
kind: uwaga
title: Dwa różne scenariusze zadań ze styczną
text: |
  Zawsze dokładnie sprawdź, czy treść zadania podaje **punkt styczności**!
  - **Scenariusz A (znamy $x_0$):** treść mówi wprost „w punkcie o odciętej $x_0$” albo „w punkcie $P = (x_0, y_0)$ należącym do wykresu”. Wtedy kolejno liczysz $f(x_0)$, $f'(x)$ oraz $f'(x_0)$ i podstawiasz te trzy liczby do wzoru na styczną.
  - **Scenariusz B (nie znamy $x_0$):** treść mówi np. „styczna równoległa do prostej $y = 8x - 5$” albo „styczna prostopadła do danej prostej”. Wtedy odcięta $x_0$ jest **niewiadomą** – najpierw rozwiązujesz równanie na współczynnik kierunkowy ($f'(x_0) = a_{\text{prostej}}$ dla równoległości lub $f'(x_0) \cdot a_{\text{prostej}} = -1$ dla prostopadłości), aby wyznaczyć wszystkie możliwe wartości $x_0$.
```

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Dwie styczne o tym samym nachyleniu
caption: 'Funkcja z Przykładu 1. Przerywana prosta to y = 8x − 5. Przesuwaj punkt styczności i szukaj miejsc, w których styczna jest do niej równoległa.'
height: 460
markers: false
params: { tryb: sieczna, f: szescian, styczna: true, rownanie: true, sieczna: false, h: 0, pa: 8, pb: -5 }
controls:
  - { id: x0, label: 'x₀ – odcięta punktu styczności', type: slider, min: -3, max: 3, step: 0.25, value: 2 }
steps:
  - title: Znany punkt styczności
    text: 'W punkcie $x_0 = 2$ nachylenie stycznej to $f''(2) = 3 \cdot 4 - 4 = 8$. Styczna jest równoległa do przerywanej prostej $y = 8x - 5$.'
    state: { x0: 2 }
  - title: W innym miejscu inne nachylenie
    text: 'Dla $x_0 = 0$ nachylenie to $f''(0) = -4$ – styczna opada.'
    state: { x0: 0 }
  - title: Gdzie jeszcze nachylenie wynosi 8?
    text: 'Warunek równoległości to $3x_0^2 - 4 = 8$. Równanie kwadratowe ma dwa rozwiązania – jedno już znamy. Gdzie leży drugie?'
    state: { x0: -1 }
  - title: Drugi punkt styczności
    text: 'Dla $x_0 = -2$ znów $f''(-2) = 8$. Druga styczna równoległa: $y = 8(x + 2) + 1 = 8x + 17$.'
    state: { x0: -2 }
parts:
  - id: wykres
    name: 'Wykres $f(x) = x^3 - 4x + 1$'
    text: 'Pochodna $f''(x) = 3x^2 - 4$ przyjmuje tę samą wartość dla $x_0$ i $-x_0$.'
  - id: punkt-p
    name: Punkt styczności
    text: 'Gdy zadanie go nie podaje, jego odcięta jest niewiadomą.'
  - id: styczna
    name: Styczna
    text: 'Jej nachylenie to $f''(x_0)$. Równoległość oznacza równe współczynniki kierunkowe.'
  - id: odczyt
    name: Rachunek
    text: 'Nachylenie i równanie stycznej w wybranym punkcie.'
```

Prześledźmy oba scenariusze na jednym czytelnym przykładzie dla wielomianu trzeciego stopnia.

```derivation
title: 'Przykład 1: Wyznaczenie stycznej w punkcie oraz drugiej stycznej równoległej'
intro: 'Dana jest funkcja $f(x) = x^3 - 4x + 1$. Wyznaczymy równanie stycznej do wykresu funkcji $f$ w punkcie o odciętej $x_0 = 2$, a następnie znajdziemy równanie drugiej stycznej do tego wykresu, równoległej do prostej $y = 8x - 5$.'
steps:
  - label: 'Krok 1 – Obliczenie rzędnej punktu styczności $f(2)$'
    text: 'Najpierw obliczamy drugą współrzędną punktu styczności $P = (2, f(2))$, podstawiając argument $x_0 = 2$ do wzoru funkcji $f$.'
    eq: 'f(2) = 2^3 - 4 \cdot 2 + 1 = 8 - 8 + 1 = 1'
    op: 'Obliczamy wzór pochodnej $f''(x)$, aby wyznaczyć nachylenie stycznej'
    why: 'Do zapisania równania stycznej oprócz punktu $P = (2, 1)$ potrzebujemy jej współczynnika kierunkowego $a = f''(2)$.'
  - label: 'Krok 2 – Obliczenie pochodnej $f''(x)$ i jej wartości w punkcie $x_0 = 2$'
    text: 'Różniczkujemy wielomian wyraz po wyrazie, korzystając ze wzoru $(x^n)'' = nx^{n-1}$ oraz z faktu, że pochodna stałej wynosi $0$.'
    eq: 'f''(x) = 3x^2 - 4'
    op: 'Podstawiamy $x_0 = 2$ do wzoru pochodnej $f''(x)$'
    why: 'Wartość pochodnej w punkcie $x_0 = 2$ daje dokładny współczynnik kierunkowy stycznej w punkcie $P = (2, 1)$.'
  - eq: 'f''(2) = 3 \cdot 2^2 - 4 = 12 - 4 = 8'
    op: 'Podstawiamy $x_0 = 2$, $f(2) = 1$ oraz $f''(2) = 8$ do wzoru $y = f''(x_0)(x - x_0) + f(x_0)$'
    why: 'Mamy wszystkie trzy liczby potrzebne do wyznaczenia równania pierwszej stycznej.'
  - label: Krok 3 – Zapisanie równania pierwszej stycznej w postaci kierunkowej
    eq: 'y = 8(x - 2) + 1'
    op: 'Wymnażamy nawias i redukujemy wyrazy podobne'
    why: 'Przechodzimy do czytelnej postaci kierunkowej $y = ax + b$.'
  - eq: 'y = 8x - 15'
    op: 'Szukamy pozostałych punktów styczności, w których styczna jest równoległa do prostej $y = 8x - 5$'
    why: 'Proste równoległe mają równe współczynniki kierunkowe, więc szukamy wszystkich argumentów $x_1$, dla których zachodzi równość $f''(x_1) = 8$.'
  - label: Krok 4 – Rozwiązanie warunku równoległości dla nieznanej odciętej
    eq: '3x_1^2 - 4 = 8'
    op: 'Dodajemy $4$ do obu stron równania i dzielimy obie strony przez $3$'
    why: 'Izolujemy kwadrat niewiadomej $x_1^2$, aby odczytać oba pierwiastki.'
  - eq: 'x_1^2 = 4'
    op: 'Wyznaczamy obie liczby, których kwadrat wynosi $4$'
    why: 'Równanie $x_1^2 = 4$ ma dwa rozwiązania: znane już $x_1 = 2$ oraz nowe $x_1 = -2$.'
  - eq: 'x_1 = 2 \quad \text{lub} \quad x_1 = -2'
    op: 'Dla nowego punktu $x_1 = -2$ obliczamy wartość $f(-2)$ i podstawiamy do wzoru na styczną'
    why: 'W punkcie $x_1 = -2$ współczynnik kierunkowy stycznej już znamy (wynosi $8$), brakuje tylko drugiej współrzędnej punktu styczności.'
  - label: 'Krok 5 – Wyznaczenie równania drugiej stycznej (dla $x_1 = -2$)'
    eq: 'f(-2) = (-2)^3 - 4 \cdot (-2) + 1 = -8 + 8 + 1 = 1'
    op: 'Podstawiamy $x_1 = -2$, $f(-2) = 1$ oraz $f''(-2) = 8$ do wzoru na styczną'
    why: 'Zwróć uwagę na zmianę znaku w nawiasie: $x - (-2) = x + 2$.'
  - eq: 'y = 8(x + 2) + 1'
    op: 'Wymnażamy nawias i dodajemy wyrazy wolne ($16 + 1 = 17$)'
    why: 'Otrzymujemy równanie drugiej stycznej w postaci kierunkowej $y = ax + b$.'
  - eq: 'y = 8x + 17'
result: 'Styczna w punkcie $P = (2, 1)$ ma równanie $y = 8x - 15$. Drugą styczną do wykresu funkcji $f$ równoległą do prostej $y = 8x - 5$ jest prosta $y = 8x + 17$ (styczna w punkcie $Q = (-2, 1)$).'
```

## Znak pochodnej a monotoniczność funkcji

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Kierunek stycznej a wzrost i spadek funkcji
caption: 'Przesuwaj punkt po wykresie. Kawałek stycznej jest limonkowy, gdy pochodna jest dodatnia, i różowy, gdy ujemna. Pasek pod wykresem zbiera znak pochodnej.'
height: 460
markers: false
params: { tryb: znak, f: parabola-h }
controls:
  - { id: x, label: 'x – położenie punktu', type: slider, min: -4, max: 7, step: 0.05, value: 0 }
  - id: f
    label: Funkcja
    type: choice
    value: parabola-h
    options: [{ value: parabola-h, label: 'x² − 6x + 5' }, { value: odwrotnosc, label: '1/x' }]
steps:
  - title: Styczna pochylona w dół
    text: 'Idziesz po wykresie od lewej do prawej. W punkcie $x = 0$ styczna opada: $h''(0) = -6 < 0$. Funkcja maleje.'
    state: { f: parabola-h, x: 0, pasek: false }
  - title: Spadek łagodnieje
    text: 'Bliżej wierzchołka $h''(2) = -2$. Wciąż liczba ujemna – wciąż w dół, tylko wolniej.'
    state: { f: parabola-h, x: 2, pasek: false }
  - title: Styczna pozioma
    text: 'W wierzchołku $h''(3) = 0$. Trasa na chwilę się wypłaszcza.'
    state: { f: parabola-h, x: 3, pasek: false }
  - title: Styczna pochylona w górę
    text: 'Za wierzchołkiem $h''(5) = 4 > 0$. Funkcja rośnie.'
    state: { f: parabola-h, x: 5, pasek: false }
  - title: Pasek znaku pochodnej
    text: 'Pasek pod wykresem zbiera to w całość: na lewo od $3$ pochodna jest ujemna, na prawo dodatnia. Z samego paska odczytasz, gdzie funkcja maleje, a gdzie rośnie.'
    focus: pasek-znaku
    state: { f: parabola-h, x: 5, pasek: true }
  - title: Dwie gałęzie, obie w dół
    text: 'Funkcja $k(x) = \frac{1}{x}$ ma pochodną $-\frac{1}{x^2}$, ujemną po obu stronach zera. Każda gałąź z osobna opada. W punkcie $x = -1$ wartość to $-1$.'
    state: { f: odwrotnosc, x: -1, pasek: true }
  - title: Dlaczego nie łączymy przedziałów
    text: 'Przeskocz na drugą gałąź: w punkcie $x = 1$ wartość to $1$, czyli więcej niż $-1$. Argument wzrósł i wartość wzrosła – na sumie obu przedziałów funkcja nie jest malejąca.'
    state: { f: odwrotnosc, x: 1, pasek: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Profil trasy, po której idziesz od lewej do prawej.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Można go przeciągać. Kolor mówi, czy w tym miejscu funkcja rośnie, czy maleje.'
  - id: styczna
    name: Kawałek stycznej
    text: 'Pokazuje chwilowy kierunek wykresu. Jego nachylenie to wartość pochodnej.'
  - id: pasek-znaku
    name: Pasek znaku pochodnej
    text: 'Plus – funkcja rośnie, minus – maleje. Różowa przerywana kreska oznacza punkt spoza dziedziny.'
  - id: punkty-stacjonarne
    name: Miejsca zerowe pochodnej
    text: 'Punkty, w których styczna jest pozioma.'
  - id: odczyt
    name: Odczyt
    text: 'Argument, wartość funkcji i wartość pochodnej ze znakiem.'
```

Pomyśl o wykresie funkcji $f$ jak o profilu trasy górskiej, po której idziesz zawsze od lewej do prawej (wraz ze wzrostem argumentu $x$). W każdym punkcie wykresu styczna wskazuje chwilowy kierunek trasy:
- gdy styczna jest pochylona **w górę**, jej współczynnik kierunkowy $f'(x)$ jest **dodatni** – trasa wspina się pod górę, czyli funkcja $f$ rośnie,
- gdy styczna jest pochylona **w dół**, jej współczynnik kierunkowy $f'(x)$ jest **ujemny** – trasa opada w dół, czyli funkcja $f$ maleje,
- gdy styczna jest **pozioma**, jej współczynnik kierunkowy wynosi $f'(x) = 0$ – trasa w tym punkcie chwilowo się wypłaszcza.

Sprawdźmy tę zależność na dobrze znanej funkcji kwadratowej $h(x) = x^2 - 6x + 5$. Z podstawy wiemy, że wykres funkcji $h$ to parabola z ramionami skierowanymi w górę i wierzchołkiem w punkcie $p = \frac{6}{2} = 3$, więc funkcja $h$ jest malejąca w przedziale $(-\infty, 3\rangle$ i rosnąca w przedziale $\langle 3, +\infty)$. Obliczmy teraz jej pochodną: $h'(x) = 2x - 6 = 2(x - 3)$.
- Dla każdego $x < 3$ czynnik $(x - 3)$ jest ujemny, więc $h'(x) < 0$ – dokładnie tam parabola maleje.
- Dla każdego $x > 3$ czynnik $(x - 3)$ jest dodatni, więc $h'(x) > 0$ – dokładnie tam parabola rośnie.
- W samym wierzchołku $x = 3$ mamy $h'(3) = 0$ – styczna w wierzchołku paraboli jest pozioma!

Ta obserwacja obowiązuje dla wszystkich funkcji różniczkowalnych na przedziale.

```callout
kind: definicja
title: Związek znaku pochodnej z monotonicznością funkcji
text: |
  Niech funkcja $f$ będzie różniczkowalna w przedziale otwartym $(a, b)$. Wówczas:
  - jeżeli $f'(x) > 0$ dla każdego $x \in (a, b)$, to funkcja $f$ jest **rosnąca** w przedziale $(a, b)$,
  - jeżeli $f'(x) < 0$ dla każdego $x \in (a, b)$, to funkcja $f$ jest **malejąca** w przedziale $(a, b)$,
  - jeżeli $f'(x) = 0$ dla każdego $x \in (a, b)$, to funkcja $f$ jest **stała** w przedziale $(a, b)$.

  Jeżeli dodatkowo funkcja $f$ jest ciągła na końcach $a$ lub $b$ (np. każdy wielomian jest ciągły w całej swojej dziedzinie $\mathbb{R}$), to odpowiednie skończone końce przedziału można dołączyć, zapisując przedział domknięty lub półdomknięty, np. $\langle a, b \rangle$.
```

```callout
kind: uwaga
title: Nie łącz osobnych przedziałów monotoniczności znakiem sumy zbiorów
text: |
  To jeden z najczęstszych błędów na maturze rozszerzonej! Rozważ funkcję $k(x) = \frac{1}{x}$ w dziedzinie $\mathbb{R} \setminus \{0\}$. Jej pochodna wynosi $k'(x) = -\frac{1}{x^2}$ i jest ujemna dla każdego $x \neq 0$.

  Czy wolno napisać, że funkcja $k$ jest malejąca w zbiorze $(-\infty, 0) \cup (0, +\infty)$? **NIE!** Sprawdź parę argumentów $x_1 = -1$ oraz $x_2 = 1$: zachodzi nierówność $-1 < 1$, a mimo to $k(-1) = -1 < k(1) = 1$ – wartość funkcji **wzrosła**, zamiast zmaleć! Twierdzenie o monotoniczności działa wyłącznie na **pojedynczych przedziałach**. Zawsze pisz słownie: „funkcja jest malejąca w przedziale $(-\infty, 0)$ oraz malejąca w przedziale $(0, +\infty)$” – nigdy nie używaj symbolu $\cup$.
```

## Ekstrema lokalne: warunek konieczny i warunek wystarczający

Wyobraź sobie pasmo górskie. Szczyt Kasprowego Wierchu jest najwyższym punktem w swoim najbliższym otoczeniu – z każdej strony wokół wierzchołka teren opada – mimo że nieco dalej stoją wyższe Rysy. Dokładnie taki sens ma przymiotnik **lokalne** w matematyce:
- funkcja $f$ ma w punkcie $x_0$ **maksimum lokalne**, gdy dla wszystkich argumentów $x$ z pewnego małego otoczenia punktu $x_0$ zachodzi nierówność $f(x) \le f(x_0)$,
- funkcja $f$ ma w punkcie $x_0$ **minimum lokalne**, gdy dla wszystkich argumentów $x$ z pewnego małego otoczenia punktu $x_0$ zachodzi nierówność $f(x) \ge f(x_0)$.

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Szczyt, dolina i półka na stoku
caption: 'Tor kolejki górskiej ze wstępu i funkcja p(x) = x³. Przesuwaj punkt i sprawdzaj, co dzieje się ze znakiem pochodnej po obu stronach miejsc, w których styczna jest pozioma.'
height: 460
markers: false
params: { tryb: znak, f: kolejka }
controls:
  - { id: x, label: 'x – położenie punktu', type: slider, min: -3, max: 4, step: 0.05, value: -2 }
  - id: f
    label: Funkcja
    type: choice
    value: kolejka
    options: [{ value: kolejka, label: tor kolejki }, { value: x3, label: 'x³' }]
  - { id: ekstrema, label: Podpisz ekstrema, type: toggle, value: false }
steps:
  - title: Na podjeździe nie ma szczytu
    text: 'Tor $f(x) = 2x^3 - 3x^2 - 12x + 5$. W punkcie $x = -2$ styczna się wznosi, więc tuż obok po prawej jest wyżej. To nie może być szczyt.'
    state: { f: kolejka, x: -2, ekstrema: false, pasek: false }
  - title: Na szczycie styczna jest pozioma
    text: 'W punkcie $x = -1$ pochodna jest równa zeru. Z lewej tor się wznosi, z prawej opada.'
    state: { f: kolejka, x: -1, ekstrema: false, pasek: false }
  - title: Zjazd
    text: 'Między $-1$ a $2$ pochodna jest ujemna, na przykład $f''(0{,}5) = -13{,}5$.'
    state: { f: kolejka, x: 0.5, ekstrema: false, pasek: false }
  - title: Zmiana znaku rozstrzyga
    text: 'W dolinie znów $f''(2) = 0$. Pasek znaku: plus, minus, plus. Zmiana z plusa na minus daje maksimum lokalne $12$, z minusa na plus – minimum lokalne $-15$.'
    state: { f: kolejka, x: 2, ekstrema: true, pasek: true }
  - title: Pozioma styczna bez szczytu?
    text: 'Funkcja $p(x) = x^3$ też ma w zerze poziomą styczną: $p''(0) = 0$. Czy to szczyt albo dolina? Sprawdź suwakiem znak pochodnej po obu stronach zera.'
    state: { f: x3, x: 0, ekstrema: false, pasek: false }
  - title: Półka na stoku
    text: 'Z lewej plus i z prawej plus – znak się nie zmienia. Wykres wypłaszcza się i wspina dalej, więc ekstremum nie ma. Samo $p''(x_0) = 0$ nie wystarcza.'
    state: { f: x3, x: 0, ekstrema: true, pasek: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Szczyty i doliny to ekstrema lokalne.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Przeciągnij go przez miejsce, w którym styczna jest pozioma, i obserwuj kolor.'
  - id: styczna
    name: Kawałek stycznej
    text: 'Limonkowy – funkcja rośnie, różowy – maleje, biały – styczna pozioma.'
  - id: pasek-znaku
    name: Pasek znaku pochodnej
    text: 'Ekstremum jest tam, gdzie sąsiednie odcinki paska mają różne znaki.'
  - id: punkty-stacjonarne
    name: Punkty stacjonarne
    text: 'Miejsca zerowe pochodnej – kandydaci na ekstrema. O tym, czy kandydat jest ekstremum, decyduje zmiana znaku.'
  - id: odczyt
    name: Odczyt
    text: 'Wartość pochodnej w punkcie, a po włączeniu podpisów – rodzaj każdego punktu stacjonarnego.'
```

Kiedy w gładkim punkcie $x_0$ (w którym istnieje pochodna $f'(x_0)$) może wystąpić ekstremum lokalne? Gdyby pochodna $f'(x_0)$ była dodatnia, wykres tuż na prawo od $x_0$ poszedłby wyżej, a tuż na lewo niżej – punkt $x_0$ nie byłby więc ani szczytem, ani doliną. Analogicznie dla $f'(x_0) < 0$ wykres tuż na lewo od $x_0$ znajdowałby się wyżej, a tuż na prawo niżej, więc punkt $x_0$ również nie byłby ekstremum. Stąd wynika słynny **warunek konieczny** (twierdzenie Fermata): jeśli funkcja różniczkowalna $f$ ma w punkcie $x_0$ ekstremum lokalne, to w tym punkcie styczna musi być pozioma, czyli $f'(x_0) = 0$.

Uwaga na kluczową różnicę logiczną! Czy z równości $f'(x_0) = 0$ automatycznie wynika, że w punkcie $x_0$ istnieje ekstremum lokalne? Sprawdźmy kontrprzykład: funkcję $p(x) = x^3$.
- Pochodna wynosi $p'(x) = 3x^2$, więc w punkcie $x_0 = 0$ zachodzi równość $p'(0) = 0$.
- Jednak dla każdego $x < 0$ liczba $3x^2$ jest **dodatnia** ($p'(x) > 0$), i dla każdego $x > 0$ liczba $3x^2$ również jest **dodatnia** ($p'(x) > 0$).
- Porównaj konkretne wartości obok zera: dla $x = -0{,}1$ otrzymujemy $p(-0{,}1) = -0{,}001$, w zerze mamy $p(0) = 0$, a dla $x = 0{,}1$ dostajemy $p(0{,}1) = 0{,}001$. Wykres funkcji $p(x) = x^3$ wspina się przed zerem, w punkcie $(0, 0)$ na ułamek sekundy wypłaszcza się jak półka na stoku, po czym wspina się dalej! W punkcie $x_0 = 0$ **nie ma** żadnego ekstremum lokalnego.

Dlatego punkty spełniające równanie $f'(x_0) = 0$ (nazywane **punktami stacjonarnymi**) to wyłącznie **kandydaci** na ekstrema. O tym, czy kandydat rzeczywiście jest ekstremum lokalnym, rozstrzyga dopiero **zmiana znaku pochodnej**.

```callout
kind: definicja
title: Warunek konieczny i warunek wystarczający istnienia ekstremum lokalnego
text: |
  1. **Warunek konieczny (twierdzenie Fermata):** Jeżeli funkcja $f$ ma w punkcie $x_0$ ekstremum lokalne i ma w punkcie $x_0$ pochodną, to $f'(x_0) = 0$.
  2. **Warunek wystarczający (kryterium zmiany znaku pochodnej):** Jeżeli funkcja $f$ jest ciągła w punkcie $x_0$, spełnia $f'(x_0) = 0$ oraz w pewnym otoczeniu punktu $x_0$ pochodna $f'(x)$ **zmienia znak** przy przejściu przez $x_0$, to funkcja $f$ ma w punkcie $x_0$ ekstremum lokalne:
     - zmiana znaku $f'(x)$ z **plusa na minus** ($f$ najpierw rośnie, potem maleje) $\to$ **maksimum lokalne** w punkcie $x_0$ o wartości $f_{\text{max}} = f(x_0)$,
     - zmiana znaku $f'(x)$ z **minusa na plus** ($f$ najpierw maleje, potem rośnie) $\to$ **minimum lokalne** w punkcie $x_0$ o wartości $f_{\text{min}} = f(x_0)$.
  3. **Brak zmiany znaku** ($+$ na $+$ albo $-$ na $-$) oznacza, że w punkcie $x_0$ **nie ma** ekstremum lokalnego.
```

Uporządkujmy całą procedurę badania funkcji w pięć powtarzalnych etapów, które sprawdzają się w każdym zadaniu maturalnym.

```steps
title: Algorytm badania monotoniczności i ekstremów funkcji
done: Procedura opanowana
steps:
  - title: Wyznacz dziedzinę funkcji
    text: 'Zanim policzysz pochodną, zapisz dziedzinę $D_f$. Każda liczba wykluczona z dziedziny (np. zerująca mianownik) rozcina oś liczbową na osobne przedziały monotoniczności.'
  - title: Oblicz pochodną i przedstaw ją w postaci iloczynowej
    text: 'Wyznacz $f''(x)$ i rozłóż licznik (a w wielomianie całe wyrażenie) na czynniki możliwie najniższego stopnia. Postać iloczynowa natychmiast ujawnia miejsca zerowe i znak pochodnej.'
  - title: Znajdź punkty stacjonarne w dziedzinie
    text: 'Rozwiąż równanie $f''(x) = 0$ i zachowaj wyłącznie rozwiązania należące do dziedziny $D_f$. Dla funkcji różniczkowalnych w całej dziedzinie (takich jak wielomiany i funkcje wymierne) to pełna lista kandydatów na ekstrema lokalne.'
  - title: Zbadaj znak pochodnej na przedziałach
    text: 'Nanieś na oś liczbową (lub wpisz do tabeli) wszystkie punkty stacjonarne oraz punkty wykluczone z dziedziny. Ustal znak $f''(x)$ w każdym przedziale między nimi.'
  - title: Odczytaj monotoniczność i oblicz wartości ekstremów
    text: 'Wypisz osobno przedziały, w których $f$ rośnie ($f''(x) > 0$) i maleje ($f''(x) < 0$), bez znaku $\cup$. Dla każdego punktu zmiany znaku oblicz wartość ekstremum $f(x_0)$.'
```

Zastosujmy ten pięcioetapowy schemat do wielomianu z naszego wstępu o kolejce górskiej.

```derivation
title: 'Przykład 2: Monotoniczność i ekstrema lokalne wielomianu trzeciego stopnia'
intro: 'Wyznaczymy przedziały monotoniczności oraz wszystkie ekstrema lokalne funkcji $f(x) = 2x^3 - 3x^2 - 12x + 5$.'
steps:
  - label: Krok 1 – Ustalenie dziedziny i obliczenie pochodnej
    text: 'Funkcja $f$ jest wielomianem, więc jej dziedziną jest cały zbiór liczb rzeczywistych: $D_f = \mathbb{R}$. Różniczkujemy każdy składnik wielomianu.'
    eq: 'f''(x) = 6x^2 - 6x - 12'
    op: 'Wyłączamy wspólny czynnik $6$ przed nawias'
    why: 'Wyłączenie dodatniej stałej $6$ upraszcza współczynniki trójmianu kwadratowego i nie zmienia znaku pochodnej.'
  - label: Krok 2 – Rozkład pochodnej na czynniki i wyznaczenie punktów stacjonarnych
    eq: 'f''(x) = 6(x^2 - x - 2)'
    op: 'Rozkładamy trójmian $x^2 - x - 2$ na postać iloczynową (pierwiastkami są $-1$ i $2$, bo $(-1) + 2 = 1$ oraz $(-1) \cdot 2 = -2$)'
    why: 'Postać iloczynowa pozwala od razu odczytać zarówno miejsca zerowe, jak i znak pochodnej w każdym przedziale.'
  - eq: 'f''(x) = 6(x + 1)(x - 2)'
    op: 'Przyrównujemy pochodną $f''(x)$ do zera, aby wyznaczyć kandydatów na ekstrema'
    why: 'Na mocy warunku koniecznego ekstrema lokalne wielomianu mogą wystąpić wyłącznie w miejscach zerowych pochodnej.'
  - eq: '6(x + 1)(x - 2) = 0 \iff x = -1 \quad \text{lub} \quad x = 2'
    op: 'Badamy znak funkcji kwadratowej $f''(x) = 6(x + 1)(x - 2)$ na całej osi liczbowej'
    why: 'Wykres pochodnej $f''$ to parabola z ramionami skierowanymi w górę ($a = 6 > 0$) o miejscach zerowych $-1$ i $2$, więc jest dodatnia na zewnątrz pierwiastków i ujemna między nimi.'
  - label: Krok 3 – Określenie znaku pochodnej i przedziałów monotoniczności
    eq: 'f''(x) > 0 \iff x \in (-\infty, -1) \cup (2, +\infty), \qquad f''(x) < 0 \iff x \in (-1, 2)'
    op: 'Odczytujemy przedziały monotoniczności (bez łączenia ich znakiem sumy zbiorów) oraz sprawdzamy zmiany znaku pochodnej w punktach $-1$ i $2$'
    why: 'W punkcie $x = -1$ znak pochodnej zmienia się z $+$ na $-$ (maksimum lokalne), a w punkcie $x = 2$ zmienia się z $-$ na $+$ (minimum lokalne).'
  - label: Krok 4 – Obliczenie wartości ekstremów lokalnych w punktach stacjonarnych
    text: 'Pamiętaj, że wartość ekstremum obliczamy ze wzoru badanej funkcji $f$, a nie z pochodnej $f''$!'
    eq: 'f(-1) = 2 \cdot (-1)^3 - 3 \cdot (-1)^2 - 12 \cdot (-1) + 5 = -2 - 3 + 12 + 5 = 12'
    op: 'Obliczamy wartość funkcji $f$ w drugim punkcie stacjonarnym $x = 2$'
    why: 'Wyznaczamy rzędną minimum lokalnego funkcji $f$.'
  - eq: 'f(2) = 2 \cdot 2^3 - 3 \cdot 2^2 - 12 \cdot 2 + 5 = 16 - 12 - 24 + 5 = -15'
result: 'Funkcja $f$ jest rosnąca w przedziale $(-\infty, -1\rangle$ oraz rosnąca w przedziale $\langle 2, +\infty)$, a malejąca w przedziale $\langle -1, 2 \rangle$. W punkcie $x = -1$ osiąga maksimum lokalne równe $12$, a w punkcie $x = 2$ osiąga minimum lokalne równe $-15$.'
```

## Badanie funkcji wymiernej – rola dziedziny i tabeli znaku

W zadaniach z funkcji wymiernych pojawia się nowy, niezwykle ważny element: **punkt wykluczony z dziedziny**. Wzór na pochodną ilorazu $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ zawsze wprowadza do mianownika kwadrat $v^2$. Dla każdego argumentu z dziedziny ten kwadrat jest **ściśle dodatni**, więc o znaku całej pochodnej decyduje wyłącznie licznik. Nie wolno jednak zapomnieć o punktach spoza dziedziny – one zawsze rozdzielają oś liczbową na osobne gałęzie wykresu.

```recap
title: Przypomnienie – dziedzina wyrażeń wymiernych i krotność pierwiastków
prompt: Sprawdź dwa pojęcia z algebry, które chronią przed błędami przy badaniu znaku pochodnej funkcji wymiernych i wielomianów wyższych stopni.
tabs:
  - label: Dziedzina wyrażeń wymiernych
    text: 'W wyrażeniu ułamkowym $\frac{P(x)}{Q(x)}$ mianownik musi być różny od zera ($Q(x) \neq 0$). Każde miejsce zerowe mianownika wykluczamy z dziedziny na samym początku zadania i zaznaczamy w tabeli znaku jako punkt nienależący do dziedziny.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do dziedziny wyrażeń wymiernych
  - label: Postać iloczynowa i krotność pierwiastka
    text: 'Jeśli czynnik $(x - r)^k$ występuje w rozkładzie wielomianu w **nieparzystej** potędze $k$ (np. $k = 1$), to przy przejściu przez $x = r$ znak wyrażenia **zmienia się**. Jeśli potęga $k$ jest **parzysta** (np. $k = 2$), to czynnik $(x - r)^2 \ge 0$ nigdy nie jest ujemny i znak wyrażenia **nie zmienia się**.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Kwadrat mianownika w pochodnej funkcji wymiernej jest zawsze dodatni w dziedzinie, więc nie zmienia znaku pochodnej – o znaku decyduje licznik. Z kolei parzysta potęga czynnika $(x - r)^2$ w pochodnej od razu ostrzega, że w punkcie $r$ pochodna nie zmieni znaku i nie powstanie tam ekstremum lokalne.'
```

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Funkcja wymierna – dwie gałęzie i punkt spoza dziedziny
caption: 'Funkcja z Przykładu 3. Różowa przerywana prosta to x = 0 – punkt spoza dziedziny. Przesuwaj punkt po obu gałęziach.'
height: 460
markers: false
params: { tryb: znak, f: wymierna-g }
controls:
  - { id: x, label: 'x – położenie punktu', type: slider, min: -9, max: 9, step: 0.05, value: -5 }
  - { id: ekstrema, label: Podpisz ekstrema, type: toggle, value: false }
steps:
  - title: Lewa gałąź się wznosi
    text: 'Funkcja $g(x) = \frac{x^2 + 9}{x}$ nie istnieje dla $x = 0$, więc wykres ma dwie osobne gałęzie. W punkcie $x = -5$ styczna się wznosi: $g''(-5) = 0{,}64$.'
    state: { x: -5, ekstrema: false, pasek: false }
  - title: Najwyższy punkt lewej gałęzi
    text: 'W punkcie $x = -3$ styczna jest pozioma, a wartość wynosi $-6$.'
    state: { x: -3, ekstrema: false, pasek: false }
  - title: W stronę zera – w dół
    text: 'Dalej gałąź opada coraz stromiej: $g''(-1) = -8$.'
    state: { x: -1, ekstrema: false, pasek: false }
  - title: Po drugiej stronie zera
    text: 'Tu też $g''(1) = -8$. Ale to osobna gałąź: między $-1$ a $1$ leży punkt spoza dziedziny, więc tych dwóch przedziałów nie łączymy.'
    state: { x: 1, ekstrema: false, pasek: false }
  - title: Pasek z przerwą
    text: 'Pasek znaku ma cztery odcinki: plus, minus, przerwa w zerze, minus, plus. W punkcie $x = 3$ styczna znów jest pozioma, a wartość wynosi $6$.'
    focus: pasek-znaku
    state: { x: 3, ekstrema: false, pasek: true }
  - title: Maksimum mniejsze od minimum
    text: 'Maksimum lokalne $-6$ jest mniejsze od minimum lokalnego $6$. To nie sprzeczność: każde ekstremum opisuje tylko swoje najbliższe otoczenie, a te dwa leżą na różnych gałęziach.'
    state: { x: 3, ekstrema: true, pasek: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Dwie gałęzie: lewa leży pod osią $Ox$, prawa nad nią.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Przeciągany punkt z kawałkiem stycznej.'
  - id: pasek-znaku
    name: Pasek znaku pochodnej
    text: 'O znaku decyduje licznik $(x + 3)(x - 3)$, bo mianownik $x^2$ jest dodatni. Zero nie należy do dziedziny.'
  - id: punkty-stacjonarne
    name: Punkty stacjonarne
    text: 'Miejsca zerowe pochodnej: $-3$ i $3$.'
  - id: odczyt
    name: Odczyt
    text: 'Wartość funkcji i pochodnej w wybranym punkcie.'
```

Przeanalizujmy teraz pełne badanie funkcji wymiernej $g(x) = \frac{x^2 + 9}{x}$, które dodatkowo odsłania zaskakującą własność ekstremów lokalnych.

```derivation
title: 'Przykład 3: Monotoniczność i ekstrema lokalne funkcji wymiernej'
intro: 'Wyznaczymy przedziały monotoniczności oraz wszystkie ekstrema lokalne funkcji $g(x) = \frac{x^2 + 9}{x}$.'
steps:
  - label: Krok 1 – Ustalenie dziedziny funkcji wymiernej
    text: 'Mianownik ułamka musi być różny od zera, więc wykluczamy argument $x = 0$.'
    eq: 'D_g = \mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, +\infty)'
    op: 'Obliczamy pochodną funkcji $g$, stosując regułę pochodnej ilorazu $\left(\frac{u}{v}\right)'' = \frac{u''v - uv''}{v^2}$'
    why: 'Przyjmujemy $u(x) = x^2 + 9$ (skąd $u''(x) = 2x$) oraz $v(x) = x$ (skąd $v''(x) = 1$).'
  - label: 'Krok 2 – Obliczenie pochodnej $g''(x)$ i rozkład licznika'
    eq: 'g''(x) = \frac{2x \cdot x - (x^2 + 9) \cdot 1}{x^2}'
    op: 'Wymnażamy składniki w liczniku i opuszczamy nawias ze zmianą znaków'
    why: 'Upraszczamy licznik do najprostszej postaci, aby następnie rozłożyć go na czynniki.'
  - eq: 'g''(x) = \frac{2x^2 - x^2 - 9}{x^2} = \frac{x^2 - 9}{x^2}'
    op: 'Rozkładamy licznik $x^2 - 9$ ze wzoru na różnicę kwadratów'
    why: 'Postać iloczynowa licznika natychmiast ujawnia miejsca zerowe i znak pochodnej.'
  - eq: 'g''(x) = \frac{(x + 3)(x - 3)}{x^2}'
    op: 'Rozwiązujemy równanie $g''(x) = 0$ w dziedzinie $D_g = \mathbb{R} \setminus \{0\}$'
    why: 'Ułamek jest równy zeru wtedy i tylko wtedy, gdy licznik jest równy zeru przy niezerowym mianowniku.'
  - label: Krok 3 – Wyznaczenie punktów stacjonarnych i badanie znaku pochodnej
    eq: '(x + 3)(x - 3) = 0 \iff x = -3 \quad \text{lub} \quad x = 3'
    op: 'Ustalamy znak wyrażenia $g''(x) = \frac{(x + 3)(x - 3)}{x^2}$ na czterech przedziałach wyznaczonych przez liczby $-3$, $0$ oraz $3$'
    why: 'Dla każdego $x \neq 0$ mianownik $x^2$ jest ściśle dodatni ($x^2 > 0$), więc znak $g''(x)$ jest identyczny ze znakiem licznika $(x + 3)(x - 3)$.'
  - eq: 'g''(x) > 0 \text{ dla } x \in (-\infty, -3) \text{ i } x \in (3, +\infty), \qquad g''(x) < 0 \text{ dla } x \in (-3, 0) \text{ i } x \in (0, 3)'
    op: 'Obliczamy wartości funkcji $g$ w punktach zmiany znaku pochodnej: $x = -3$ oraz $x = 3$'
    why: 'W punkcie $x = -3$ pochodna zmienia znak z $+$ na $-$ (maksimum lokalne), a w punkcie $x = 3$ zmienia znak z $-$ na $+$ (minimum lokalne). Funkcja $g$ jest ciągła w $x = -3$ i $x = 3$ (więc końce te dołączamy do przedziałów monotoniczności), natomiast punkt $x = 0$ nie należy do dziedziny, więc przy zerze przedziały pozostają otwarte i nie może tam być ekstremum.'
  - label: Krok 4 – Obliczenie wartości ekstremów lokalnych
    eq: 'g(-3) = \frac{(-3)^2 + 9}{-3} = -6'
    op: 'Obliczamy wartość funkcji $g$ w drugim punkcie zmiany znaku $x = 3$'
    why: 'W punkcie $x = 3$ pochodna zmienia znak z $-$ na $+$, więc wartość $g(3)$ jest minimum lokalnym.'
  - eq: 'g(3) = \frac{3^2 + 9}{3} = 6'
result: 'Funkcja $g$ jest rosnąca w przedziale $(-\infty, -3\rangle$ oraz w przedziale $\langle 3, +\infty)$, a malejąca w przedziale $\langle -3, 0)$ oraz w przedziale $(0, 3\rangle$. W punkcie $x = -3$ ma maksimum lokalne równe $-6$, a w punkcie $x = 3$ ma minimum lokalne równe $6$.'
```

Zbierzmy wyniki z Przykładu 3 w przejrzystej tabeli zmienności funkcji – to najlepszy sposób uporządkowania obserwacji przed zapisaniem odpowiedzi końcowej:

| Argument $x$ | $(-\infty, -3)$ | $-3$ | $(-3, 0)$ | $0$ | $(0, 3)$ | $3$ | $(3, +\infty)$ |
|---|---|---|---|---|---|---|---|
| Znak $g'(x)$ | $+$ | $0$ | $-$ | nie istnieje | $-$ | $0$ | $+$ |
| Funkcja $g(x)$ | rośnie $\nearrow$ | max $= -6$ | maleje $\searrow$ | poza dziedziną | maleje $\searrow$ | min $= 6$ | rośnie $\nearrow$ |

```callout
kind: ciekawostka
title: Jak maksimum lokalne może być mniejsze od minimum lokalnego?
text: |
  Spójrz na wynik z Przykładu 3: maksimum lokalne wynosi $-6$, a minimum lokalne wynosi $+6$ – maksimum jest aż o $12$ mniejsze od minimum! Nie ma tu żadnej sprzeczności. Gałąź wykresu po lewej stronie zera ($x < 0$) leży w całości poniżej osi $Ox$ i w punkcie $x = -3$ osiąga swój najwyższy punkt $-6$. Gałąź wykresu po prawej stronie zera ($x > 0$) leży w całości powyżej osi $Ox$ i w punkcie $x = 3$ schodzi najniżej do wartości $+6$. Ekstremum lokalne opisuje wyłącznie zachowanie funkcji w bezpośrednim sąsiedztwie danego punktu, a nie na całej osi liczbowej.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Styczna do hiperboli i drugi punkt o równoległej stycznej'
prompt: 'Dana jest funkcja $f(x) = \frac{x + 5}{x - 1}$ dla $x \neq 1$. Wyznacz równanie stycznej do wykresu funkcji $f$ w punkcie o odciętej $x_0 = 3$, a następnie wyznacz współrzędne drugiego punktu na wykresie tej funkcji, w którym styczna jest równoległa do wyznaczonej prostej.'
hint: 'Oblicz $f(3)$, a potem wyznacz pochodną ze wzoru na pochodną ilorazu. Aby znaleźć drugi punkt o równoległej stycznej, rozwiąż równanie $f''(x_1) = f''(3)$.'
steps:
  - label: 'Krok 1 – Obliczenie punktu styczności dla $x_0 = 3$'
    text: 'Argument $x_0 = 3$ należy do dziedziny $D_f = \mathbb{R} \setminus \{1\}$. Podstawiamy $x_0 = 3$ do wzoru funkcji $f$.'
    eq: 'f(3) = \frac{3 + 5}{3 - 1} = \frac{8}{2} = 4'
    op: 'Obliczamy pochodną $f''(x)$ ze wzoru na pochodną ilorazu'
    why: 'Przyjmujemy licznik $u(x) = x + 5$ ($u''(x) = 1$) oraz mianownik $v(x) = x - 1$ ($v''(x) = 1$).'
  - label: 'Krok 2 – Obliczenie pochodnej $f''(x)$ i współczynnika kierunkowego $f''(3)$'
    eq: 'f''(x) = \frac{1 \cdot (x - 1) - (x + 5) \cdot 1}{(x - 1)^2}'
    op: 'Opuszczamy nawiasy w liczniku, pamiętając o zmianie znaków za minusem'
    why: 'Znak minus stoi przed całym wyrażeniem $(x + 5)$, więc zmienia znaki obu składników na $-x - 5$.'
  - eq: 'f''(x) = \frac{x - 1 - x - 5}{(x - 1)^2}'
    op: 'Redukujemy wyrazy podobne w liczniku ($x - x = 0$ oraz $-1 - 5 = -6$)'
    why: 'Składniki z niewiadomą $x$ znoszą się, co daje bardzo prosty wzór pochodnej.'
  - eq: 'f''(x) = \frac{-6}{(x - 1)^2}'
    op: 'Podstawiamy $x_0 = 3$ do wzoru pochodnej $f''(x)$'
    why: 'Wyznaczamy współczynnik kierunkowy stycznej w punkcie $P = (3, 4)$.'
  - eq: 'f''(3) = \frac{-6}{(3 - 1)^2} = \frac{-6}{4} = -\frac{3}{2}'
    op: 'Podstawiamy $x_0 = 3$, $f(3) = 4$ oraz $f''(3) = -\frac{3}{2}$ do równania stycznej'
    why: 'Zapisujemy równanie stycznej w punkcie $P = (3, 4)$.'
  - label: Krok 3 – Wyznaczenie równania stycznej w punkcie o odciętej 3
    eq: 'y = -\frac{3}{2}(x - 3) + 4'
    op: 'Wymnażamy nawias przez $-\frac{3}{2}$ (pamiętając o iloczynie dwóch minusów)'
    why: 'Wyrażenie $-\frac{3}{2} \cdot (-3)$ daje dodatni ułamek $\frac{9}{2}$.'
  - eq: 'y = -\frac{3}{2}x + \frac{9}{2} + 4'
    op: 'Sprowadzamy wyrazy wolne do wspólnego mianownika ($\frac{9}{2} + \frac{8}{2}$) i dodajemy je'
    why: 'Otrzymujemy równanie stycznej w postaci kierunkowej $y = ax + b$.'
  - eq: 'y = -\frac{3}{2}x + \frac{17}{2}'
    op: 'Zapisujemy warunek równoległości stycznej w nieznanym punkcie $x_1$: $f''(x_1) = -\frac{3}{2}$'
    why: 'Styczne równoległe mają taki sam współczynnik kierunkowy równy $-\frac{3}{2}$.'
  - label: Krok 4 – Wyznaczenie drugiego punktu styczności
    eq: '\frac{-6}{(x_1 - 1)^2} = -\frac{3}{2}'
    op: 'Mnożymy na krzyż (lub mnożymy obie strony przez $-\frac{2}{3}(x_1 - 1)^2$ dla $x_1 \neq 1$)'
    why: 'Wyznaczamy kwadrat wyrażenia $(x_1 - 1)^2$.'
  - eq: '(x_1 - 1)^2 = 4'
    op: 'Rozwiązujemy równanie kwadratowe względem wyrażenia $x_1 - 1$'
    why: 'Wyrażenie $(x_1 - 1)$ może być równe $2$ albo $-2$.'
  - eq: 'x_1 - 1 = 2 \quad \text{lub} \quad x_1 - 1 = -2'
    op: 'Dodajemy $1$ do obu stron każdego z dwóch równań'
    why: 'Otrzymujemy dwie odcięte, dla których styczna ma współczynnik kierunkowy $-\frac{3}{2}$: znaną już $x_1 = 3$ oraz nową $x_1 = -1$.'
  - eq: 'x_1 = 3 \quad \text{lub} \quad x_1 = -1'
    op: 'Dla nowego argumentu $x_1 = -1 \in D_f$ obliczamy rzędną $f(-1)$'
    why: 'Zadanie prosi o współrzędne drugiego punktu styczności na wykresie funkcji $f$.'
  - eq: 'f(-1) = \frac{-1 + 5}{-1 - 1} = -2'
result: 'Styczna w punkcie $P = (3, 4)$ ma równanie $y = -\frac{3}{2}x + \frac{17}{2}$. Drugim punktem wykresu o stycznej równoległej do tej prostej jest punkt $Q = (-1, -2)$.'
```

```reveal
title: 'Zadanie 2: Wielomian czwartego stopnia i pułapka pierwiastka podwójnego pochodnej'
prompt: 'Wyznacz przedziały monotoniczności oraz wszystkie ekstrema lokalne funkcji $f(x) = x^4 - 4x^3 + 2$.'
hint: 'Po obliczeniu pochodnej wyłącz przed nawias czynnik $4x^2$. Zwróć szczególną uwagę na to, czy pochodna zmienia znak przy przejściu przez punkt $x = 0$!'
steps:
  - label: Krok 1 – Dziedzina, pochodna i postać iloczynowa
    text: 'Dziedziną wielomianu jest $D_f = \mathbb{R}$. Różniczkujemy wielomian i wyłączamy największy wspólny czynnik.'
    eq: 'f''(x) = 4x^3 - 12x^2 = 4x^2(x - 3)'
    op: 'Rozwiązujemy równanie $f''(x) = 0$, aby znaleźć punkty stacjonarne'
    why: 'Iloczyn jest równy zeru, gdy co najmniej jeden z czynników jest równy zeru.'
  - label: Krok 2 – Wyznaczenie punktów stacjonarnych i analiza znaku pochodnej
    eq: '4x^2(x - 3) = 0 \iff x = 0 \quad \text{lub} \quad x = 3'
    op: 'Badamy znak każdego z dwóch czynników pochodnej: $4x^2$ oraz $(x - 3)$'
    why: 'Dla każdego $x \neq 0$ czynnik $4x^2$ jest ściśle dodatni ($4x^2 > 0$), więc o znaku pochodnej $f''(x)$ decyduje wyłącznie znak czynnika $(x - 3)$!'
  - eq: 'f''(x) < 0 \text{ dla } x \in (-\infty, 0) \text{ oraz } x \in (0, 3), \qquad f''(x) > 0 \text{ dla } x \in (3, +\infty)'
    op: 'Sprawdzamy zachowanie funkcji w punktach $x = 0$ oraz $x = 3$'
    why: 'Funkcja $f$ jest ciągła w punkcie $0$, maleje w przedziale $(-\infty, 0\rangle$ oraz maleje w przedziale $\langle 0, 3\rangle$, więc oba przedziały sklejają się w jeden przedział $(-\infty, 3\rangle$ (w punkcie $x = 0$ pochodna nie zmienia znaku i nie ma tam ekstremum). W punkcie $x = 3$ znak pochodnej zmienia się z $-$ na $+$, więc jest tam minimum lokalne.'
  - label: 'Krok 3 – Obliczenie wartości minimum lokalnego dla $x = 3$'
    eq: 'f(3) = 3^4 - 4 \cdot 3^3 + 2 = 81 - 108 + 2 = -25'
result: 'Funkcja $f$ jest malejąca w przedziale $(-\infty, 3\rangle$ i rosnąca w przedziale $\langle 3, +\infty)$. W punkcie $x = 0$ nie ma ekstremum lokalnego, mimo że $f''(0) = 0$. W punkcie $x = 3$ funkcja osiąga minimum lokalne równe $-25$.'
```

```reveal
title: 'Zadanie 3: Styczna prostopadła do prostej podanej w postaci ogólnej'
prompt: 'Wyznacz równanie stycznej do wykresu funkcji $h(x) = x^2 - 4x + 7$, która jest prostopadła do prostej o równaniu $x + 2y - 5 = 0$.'
hint: 'Przekształć równanie danej prostej do postaci kierunkowej $y = a_1 x + b_1$, wyznacz współczynnik kierunkowy prostej prostopadłej z warunku $a_1 \cdot a_2 = -1$, a następnie rozwiąż równanie $h''(x_0) = a_2$.'
steps:
  - label: Krok 1 – Wyznaczenie współczynnika kierunkowego danej prostej
    text: 'Przekształcamy równanie prostej $x + 2y - 5 = 0$ do postaci kierunkowej.'
    eq: '2y = -x + 5'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Chcemy odczytać współczynnik kierunkowy $a_1$ stojący przy zmiennej $x$.'
  - eq: 'y = -\frac{1}{2}x + \frac{5}{2}'
    op: 'Korzystamy z warunku prostopadłości prostych $a_1 \cdot a_2 = -1$, aby wyznaczyć współczynnik kierunkowy $a_2$ szukanej stycznej'
    why: 'Współczynnik kierunkowy danej prostej wynosi $a_1 = -\frac{1}{2}$, więc prosta do niej prostopadła ma współczynnik $a_2 = -\frac{1}{a_1}$.'
  - label: Krok 2 – Wyznaczenie współczynnika kierunkowego stycznej i odciętej punktu styczności
    eq: '-\frac{1}{2} \cdot a_2 = -1 \implies a_2 = 2'
    op: 'Obliczamy pochodną $h''(x)$ i przyrównujemy ją do $a_2 = 2$'
    why: 'Współczynnik kierunkowy stycznej w nieznanym punkcie $x_0$ jest równy $h''(x_0)$.'
  - eq: 'h''(x) = 2x - 4'
    op: 'Rozwiązujemy równanie $h''(x_0) = 2$'
    why: 'Wyznaczamy jedyną odciętą $x_0$, w której wykres funkcji $h$ ma nachylenie równe $2$.'
  - eq: '2x_0 - 4 = 2'
    op: 'Dodajemy $4$ do obu stron równania i dzielimy wynik przez $2$'
    why: 'Izolujemy niewiadomą odciętą $x_0$ punktu styczności.'
  - eq: 'x_0 = 3'
    op: 'Obliczamy drugą współrzędną punktu styczności $h(3)$'
    why: 'Potrzebujemy współrzędnych punktu styczności $P = (3, h(3))$, przez który przechodzi styczna.'
  - label: Krok 3 – Wyznaczenie równania stycznej
    eq: 'h(3) = 3^2 - 4 \cdot 3 + 7 = 9 - 12 + 7 = 4'
    op: 'Podstawiamy $x_0 = 3$, $h(3) = 4$ oraz $h''(3) = 2$ do wzoru $y = h''(x_0)(x - x_0) + h(x_0)$'
    why: 'Otrzymujemy równanie szukanej stycznej.'
  - eq: 'y = 2(x - 3) + 4'
    op: 'Wymnażamy nawias i redukujemy wyrazy wolne ($-6 + 4 = -2$)'
    why: 'Zapisujemy równanie stycznej w czytelnej postaci kierunkowej $y = ax + b$.'
  - eq: 'y = 2x - 2'
result: 'Szukana styczna (styczna do paraboli w punkcie $P = (3, 4)$) ma równanie $y = 2x - 2$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Wyznacz równanie stycznej do wykresu funkcji $f(x) = x^2 + 3x - 2$ w punkcie o odciętej $x_0 = 1$.'
    options:
      - text: '$y = 5x + 2$'
        feedback: 'Liczba $2$ to wartość $f(1)$, a nie wyraz wolny $b$ prostej! Pamiętaj o podstawieniu do pełnego wzoru $y = f''(1)(x - 1) + f(1)$.'
      - text: '$y = 5x - 3$'
        correct: true
      - text: '$y = 2x + 3$'
        feedback: 'Wyrażenie $2x + 3$ to wzór pochodnej $f''(x)$, a nie równanie stycznej! Styczna jest prostą o stałym nachyleniu $f''(1) = 5$.'
      - text: '$y = 5x - 7$'
        feedback: 'Sprawdź znak przy $f(1)$: we wzorze dodajemy $f(1) = 2$, więc otrzymujemy $5(x - 1) + 2 = 5x - 5 + 2$, a nie $5x - 5 - 2$.'
    explanation: |
      Obliczamy rzędną punktu styczności dla $x_0 = 1$:

      $$
      f(1) = 1^2 + 3 \cdot 1 - 2 = 2
      $$

      Wyznaczamy pochodną funkcji $f$ oraz jej wartość w punkcie $x_0 = 1$:

      $$
      f'(x) = 2x + 3, \qquad f'(1) = 2 \cdot 1 + 3 = 5
      $$

      Podstawiamy obie liczby do równania stycznej:

      $$
      y = 5(x - 1) + 2 = 5x - 5 + 2 = 5x - 3
      $$
  - question: 'Funkcja $f$ jest różniczkowalna w zbiorze $\mathbb{R}$ i spełnia warunek $f''(2) = 0$. Które zdanie jest ZAWSZE prawdziwe?'
    options:
      - text: 'Funkcja $f$ ma w punkcie $x = 2$ ekstremum lokalne.'
        feedback: 'Równość $f''(2) = 0$ jest tylko warunkiem koniecznym! Przykładowo dla $f(x) = (x - 2)^3$ mamy $f''(2) = 0$, ale w punkcie $x = 2$ nie ma ekstremum.'
      - text: 'Funkcja $f$ jest stała w pewnym otoczeniu punktu $x = 2$.'
        feedback: 'Zerowanie się pochodnej w jednym punkcie (jak w wierzchołku paraboli $f(x) = (x - 2)^2$) nie oznacza, że funkcja jest stała obok tego punktu.'
      - text: 'Wykres funkcji $f$ przechodzi przez punkt $(2, 0)$.'
        feedback: 'Warunek $f''(2) = 0$ dotyczy nachylenia stycznej, a nie wartości samej funkcji $f(2)$ – wykres może znajdować się na dowolnej wysokości.'
      - text: 'Styczna do wykresu funkcji $f$ w punkcie $(2, f(2))$ jest równoległa do osi $Ox$.'
        correct: true
    explanation: |
      Współczynnik kierunkowy stycznej w punkcie $x_0 = 2$ jest równy $a = f'(2) = 0$. Równanie stycznej przyjmuje więc postać:

      $$
      y = 0 \cdot (x - 2) + f(2)
      $$

      Po uproszczeniu dostajemy równanie prostej poziomej:

      $$
      y = f(2)
      $$

      Każda prosta pozioma jest równoległa do osi $Ox$ (lub się z nią pokrywa).
  - question: 'Pochodna funkcji $f$ określonej w zbiorze $\mathbb{R}$ wyraża się wzorem $f''(x) = (x - 1)^2(x - 4)$. Która odpowiedź poprawnie opisuje ekstrema lokalne funkcji $f$?'
    options:
      - text: 'Funkcja $f$ ma tylko jedno ekstremum lokalne – minimum lokalne w punkcie $x = 4$.'
        correct: true
      - text: 'Funkcja $f$ ma maksimum lokalne w punkcie $x = 1$ oraz minimum lokalne w punkcie $x = 4$.'
        feedback: 'Czynnik $(x - 1)^2$ jest podniesiony do parzystej potęgi, więc przy przejściu przez $x = 1$ pochodna $f''(x)$ nie zmienia znaku (po obu stronach jest ujemna).'
      - text: 'Funkcja $f$ ma minimum lokalne w punkcie $x = 1$ oraz maksimum lokalne w punkcie $x = 4$.'
        feedback: 'Sprawdź znak pochodnej dla $x > 4$ (np. $x = 5$): $f''(5) = 4^2 \cdot 1 = 16 > 0$. Znak zmienia się w $x = 4$ z minusa na plus, co daje minimum, a nie maksimum.'
      - text: 'Funkcja $f$ ma tylko jedno ekstremum lokalne – maksimum lokalne w punkcie $x = 4$.'
        feedback: 'Dla $x < 4$ ($x \neq 1$) pochodna jest ujemna, a dla $x > 4$ jest dodatnia. Przejście z funkcji malejącej w rosnącą oznacza minimum, a nie maksimum.'
    explanation: |
      Miejscami zerowymi pochodnej $f'(x) = (x - 1)^2(x - 4)$ są $x = 1$ oraz $x = 4$. Ponieważ dla każdego $x \neq 1$ zachodzi $(x - 1)^2 > 0$, znak pochodnej zależy wyłącznie od czynnika $(x - 4)$:

      $$
      f'(x) < 0 \text{ dla } x \in (-\infty, 1) \text{ oraz } x \in (1, 4)
      $$

      $$
      f'(x) > 0 \text{ dla } x \in (4, +\infty)
      $$

      W punkcie $x = 1$ pochodna nie zmienia znaku (brak ekstremum). W punkcie $x = 4$ pochodna zmienia znak z minusa na plus, więc funkcja $f$ ma tam minimum lokalne.
  - question: 'W którym przedziale funkcja $f(x) = x^3 - 12x + 1$ jest malejąca?'
    options:
      - text: '$(-\infty, -2\rangle$'
        feedback: 'Sprawdź znak pochodnej $f''(x) = 3x^2 - 12$ dla $x = -3$: otrzymujesz $f''(-3) = 27 - 12 = 15 > 0$, więc na tym przedziale funkcja rośnie.'
      - text: '$\langle 2, +\infty)$'
        feedback: 'Dla $x = 3$ mamy $f''(3) = 27 - 12 = 15 > 0$, więc dla $x > 2$ funkcja jest rosnąca.'
      - text: '$\langle -2, 2 \rangle$'
        correct: true
      - text: '$(-\infty, -2\rangle \cup \langle 2, +\infty)$'
        feedback: 'Na tych dwóch przedziałach pochodna jest dodatnia (funkcja rośnie), a ponadto przedziałów monotoniczności nigdy nie łączymy znakiem sumy zbiorów $\cup$.'
    explanation: |
      Obliczamy pochodną funkcji $f$ i rozkładamy ją na czynniki:

      $$
      f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x + 2)(x - 2)
      $$

      Rozwiązujemy nierówność $f'(x) < 0$:

      $$
      3(x + 2)(x - 2) < 0 \iff x \in (-2, 2)
      $$

      Ponieważ wielomian $f$ jest ciągły na końcach przedziału, funkcja $f$ jest malejąca w przedziale domkniętym $\langle -2, 2 \rangle$.
```

## Podsumowanie

- **Równanie stycznej:** styczna do wykresu funkcji różniczkowalnej $f$ w punkcie $P = (x_0, f(x_0))$ ma równanie $y = f'(x_0)(x - x_0) + f(x_0)$. Gdy punkt styczności nie jest podany, wyznaczasz jego odciętą $x_0$ z warunku na współczynnik kierunkowy (np. równoległości lub prostopadłości do danej prostej).
- **Znak pochodnej a monotoniczność:** w przedziale, w którym $f'(x) > 0$, funkcja $f$ rośnie; w przedziale, w którym $f'(x) < 0$, funkcja $f$ maleje. Nigdy nie łącz osobnych przedziałów monotoniczności symbolem sumy zbiorów $\cup$.
- **Warunek konieczny i wystarczający ekstremum:** równość $f'(x_0) = 0$ wskazuje jedynie kandydatów (punkty stacjonarne). Ekstremum lokalne istnieje dopiero wtedy, gdy pochodna $f'(x)$ **zmienia znak** przy przejściu przez punkt $x_0$ (z $+$ na $-$ daje maksimum lokalne, z $-$ na $+$ daje minimum lokalne; brak zmiany znaku, jak dla $x^3$ w $0$, oznacza brak ekstremum).
- **Rola dziedziny w funkcjach wymiernych:** każde badanie funkcji zaczynasz od wyznaczenia dziedziny $D_f$; punkty wykluczone z dziedziny dzielą oś na osobne przedziały i nigdy nie są ekstremami lokalnymi.
- **Lokalny charakter ekstremum:** wartość maksimum lokalnego obliczasz zawsze ze wzoru samej funkcji $f(x_0)$ (nie z pochodnej!), a w funkcji złożonej z kilku gałęzi maksimum lokalne na jednej gałęzi może być mniejsze niż minimum lokalne na drugiej gałęzi.
