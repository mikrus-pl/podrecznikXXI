---
title: 'Ciągłość funkcji i własność Darboux: dlaczego miejsce zerowe musi istnieć'
requirements: ["XIII.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, co znaczy, że funkcja jest ciągła w punkcie i na przedziale,
  - sformułujesz własność Darboux i sprawdzisz jej założenia,
  - uzasadnisz istnienie miejsca zerowego funkcji (rozwiązania równania) w danym przedziale,
  - przybliżysz miejsce zerowe metodą połowienia przedziału.
keywords: [ciągłość funkcji, funkcja ciągła, własność Darboux, miejsce zerowe, zmiana znaku, metoda połowienia, bisekcja]
---

## Od mrozu do odwilży

O siódmej rano termometr pokazywał $-3\ ^\circ\text{C}$, a w południe $+5\ ^\circ\text{C}$. Czy był moment, w którym było dokładnie $0\ ^\circ\text{C}$? Na pewno tak, choć nikt go nie zauważył. Temperatura zmienia się płynnie – żeby z wartości ujemnej dojść do dodatniej, musi przejść przez zero.

Inaczej zachowuje się cena biletu: przy zmianie strefy skacze z $3$ zł od razu na $5$ zł i nigdy nie wynosi $4$ zł. Temperatura jest funkcją **ciągłą** czasu (zmienia się płynnie, bez przeskoków), a cena biletu zmienia się skokowo.

Ta prosta różnica ma ogromne znaczenie w fizyce, informatyce i na maturze rozszerzonej. Pozwala udowodnić, że równanie ma rozwiązanie w danym przedziale, nawet gdy nie da się go wyznaczyć żadnym wzorem. Odblokowuje też komputerową metodę przybliżania takich rozwiązań krok po kroku.

```recap
title: Zanim zaczniesz – odśwież granice, przedziały i dziedzinę
prompt: Ciągłość funkcji i własność Darboux opierają się na granicach jednostronnych, poprawnym rozróżnianiu końców przedziału oraz wyznaczaniu dziedziny. Rozwiń potrzebną kartę, jeśli chcesz szybko odświeżyć te pojęcia.
tabs:
  - label: Granice funkcji i granice jednostronne
    text: 'Dla punktu $x_0$ leżącego wewnątrz przedziału dziedziny granica funkcji $\lim_{x \to x_0} f(x) = g$ istnieje wtedy i tylko wtedy, gdy istnieją i są sobie równe obie granice jednostronne: lewostronna $\lim_{x \to x_0^-} f(x)$ oraz prawostronna $\lim_{x \to x_0^+} f(x)$. W definicji ciągłości funkcji $f$ w takim punkcie $x_0$ sprawdzasz dodatkowo, czy ta wspólna granica jest równa wartości funkcji $f(x_0)$.'
    link: /lekcja/pp2026-lo-4-matematyka-rozszerzony/granice-funkcji-i-granice-jednostronne
    linkLabel: Otwórz lekcję o granicach funkcji i granicach jednostronnych
  - label: Przedziały domknięte i otwarte
    text: 'Przedział domknięty $\langle a, b \rangle$ (zapisywany równoważnie jako $[a, b]$) zawiera oba końce $a$ oraz $b$, czyli zbiór liczb spełniających warunek $a \le x \le b$. Przedział otwarty $(a, b)$ zawiera wyłącznie liczby ściśle między końcami: $a < x < b$. Własność Darboux wymaga ciągłości funkcji na przedziale domkniętym $\langle a, b \rangle$, a gwarantuje istnienie miejsca zerowego wewnątrz przedziału otwartego $(a, b)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Otwórz lekcję o przedziałach liczbowych
  - label: Dziedzina i miejsca zerowe funkcji
    text: 'Dziedzina $D$ funkcji $f$ to zbiór wszystkich argumentów $x$, dla których wzór funkcji ma sens liczbowy (na przykład mianownik ułamka musi być różny od zera). Miejscem zerowym funkcji $f$ nazywamy każdy argument $c \in D$, dla którego zachodzi równość $f(c) = 0$ – na wykresie odpowiada on punktowi przecięcia krzywej z osią $OX$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Otwórz lekcję o funkcji i jej wykresie
```

## Funkcja ciągła

Na przedziale **ciągłość funkcji** oznacza prostą rzecz: jej wykres można narysować jednym ruchem, bez odrywania ołówka od kartki. Krzywa nie ma wtedy dziur, nagłych skoków ani ucieczki do nieskończoności.

Zanim zapiszemy ścisłą definicję, doprecyzujmy dwa pojęcia z osi liczbowej. **Przedział domknięty** $\langle a, b \rangle$ zawiera oba swoje końce $a$ i $b$, a **przedział otwarty** $(a, b)$ obejmuje wyłącznie liczby leżące ściśle między nimi. **Punkt wewnętrzny** przedziału $\langle a, b \rangle$ to każdy punkt leżący w $(a, b)$ – czyli otoczony punktami dziedziny zarówno z lewej, jak i z prawej strony.

```callout
kind: definicja
title: Ciągłość
text: |
  Funkcja $f$ jest **ciągła w punkcie wewnętrznym** $x_0$ swojej dziedziny, gdy istnieje granica $\lim\limits_{x \to x_0} f(x)$ i jest równa wartości funkcji w tym punkcie:

  $$
  \lim_{x \to x_0} f(x) = f(x_0)
  $$

  Funkcja jest **ciągła na przedziale domkniętym** $\langle a, b \rangle$ (zawartym w jej dziedzinie), gdy jest ciągła w każdym punkcie przedziału $(a, b)$, a w końcach $a$ i $b$ jej granice jednostronne spełniają równości $\lim\limits_{x \to a^+} f(x) = f(a)$ oraz $\lim\limits_{x \to b^-} f(x) = f(b)$.
```

W praktyce nie musimy sprawdzać granic przy każdym prostym wzorze. Ciągłe w całych swoich dziedzinach są wszystkie **funkcje elementarne**, czyli podstawowe funkcje znane ze szkoły: wielomiany, funkcje wymierne, pierwiastkowe (np. $\sqrt{x}$), wykładnicze, logarytmiczne i trygonometryczne.

Ciągłe są też ich sumy, różnice, iloczyny oraz ilorazy (w punktach, gdzie mianownik jest różny od zera). Ciągłe pozostają również **złożenia** takich funkcji, czyli wstawienie jednej funkcji jako argumentu drugiej (np. $\sqrt{x^2 + 1}$), w dziedzinie tego złożenia. W uzasadnieniach maturalnych powołujemy się na te własności bezpośrednio, bez ich dowodzenia.

## Własność Darboux

Wróćmy do intuicji z termometrem. Jeśli wykres funkcji ciągłej zaczyna się poniżej osi $Ox$ (wartość ujemna), a kończy powyżej osi $Ox$ (wartość dodatnia), to bez oderwania ołówka musi przeciąć tę oś. Punkt przecięcia z osią $Ox$ to **miejsce zerowe** funkcji.

Tę zasadę ujął w ścisłe twierdzenie XIX-wieczny francuski matematyk Jean-Gaston Darboux – stąd nazwa **własność Darboux**.

```callout
kind: definicja
title: Własność Darboux
text: |
  Jeżeli funkcja $f$ jest **ciągła** na przedziale domkniętym $\langle a, b \rangle$ (gdzie $a < b$) i wartości na końcach przedziału mają **przeciwne znaki**, czyli $f(a) \cdot f(b) < 0$, to istnieje liczba $c \in (a, b)$, dla której:

  $$
  f(c) = 0
  $$
```

Wersja ogólniejsza nosi nazwę **własności pośredniej**: jeśli funkcja ciągła ma na końcach przedziału różne wartości $f(a) \neq f(b)$, to przyjmuje każdą wartość leżącą między nimi. Miejsce zerowe jest szczególnym przypadkiem tej zasady, ponieważ liczba $0$ leży między każdą liczbą ujemną a dodatnią.

Na poniższej scenie możesz też od razu zobaczyć **połowienie przedziału** (zwane **metodą bisekcji**). Polega ono na dzieleniu przedziału $\langle a, b \rangle$ na dwie równe części i zachowywaniu tej połowy, na której końcach funkcja nadal ma przeciwne znaki – dzięki czemu zamykamy miejsce zerowe w coraz węższym odcinku.

```scene
model: matematyka/darboux-miejsce-zerowe
title: Zmiana znaku na końcach przedziału
caption: 'Suwakami ustawiasz końce przedziału ⟨a, b⟩ i liczbę kroków połowienia. Przełącznik pokazuje miejsca zerowe policzone przez komputer.'
height: 480
params: { funkcja: wielomian, a: 0, b: 1, krok: 0, zera: false }
controls:
  - { id: a, label: 'Koniec a', type: slider, min: -0.5, max: 1.5, step: 0.125, value: 0 }
  - { id: b, label: 'Koniec b', type: slider, min: -0.5, max: 1.5, step: 0.125, value: 1 }
  - { id: krok, label: 'Kroki połowienia', type: slider, min: 0, max: 8, step: 1, value: 0 }
  - { id: zera, label: 'Pokaż miejsca zerowe', type: toggle, value: false }
steps:
  - title: Znaki na końcach
    text: 'Funkcja $f(x) = x^3 + x - 1$ jest wielomianem, więc jest ciągła. $f(0) = -1 < 0$, a $f(1) = 1 > 0$. Wykres musi przeciąć oś $x$ gdzieś między $0$ a $1$.'
    focus: konce
    state: { a: 0, b: 1, krok: 0, zera: false }
  - title: Pierwsze połowienie
    text: 'Środek przedziału to $0{,}5$, a $f(0{,}5) = -0{,}375 < 0$. Znaki różne są teraz na końcach przedziału $\langle 0{,}5;\ 1 \rangle$ – tam szukamy dalej.'
    focus: polowienie
    state: { a: 0, b: 1, krok: 1, zera: false }
  - title: Trzy połowienia
    text: 'Po trzech krokach miejsce zerowe jest w przedziale $\langle 0{,}625;\ 0{,}75 \rangle$ o długości $\frac{1}{8}$. Każdy krok skraca przedział o połowę.'
    focus: polowienie
    state: { a: 0, b: 1, krok: 3, zera: false }
  - title: Coraz dokładniej
    text: 'Po ośmiu krokach przedział ma długość $\frac{1}{256} < 0{,}004$. Miejsce zerowe to około $0{,}682$.'
    focus: zero
    state: { a: 0, b: 1, krok: 8, zera: true }
  - title: Ten sam znak – brak wniosku
    text: 'Na przedziale $\langle 0{,}75;\ 1{,}5 \rangle$ wartości na obu końcach są dodatnie. Własność Darboux niczego tu nie gwarantuje – i rzeczywiście zera tu nie ma.'
    focus: warunek
    state: { a: 0.75, b: 1.5, krok: 0, zera: true }
parts:
  - id: wykres
    name: Wykres
    text: 'Wielomian jest ciągły – jego wykres nie ma przerw.'
  - id: konce
    name: Wartości na końcach
    text: 'Wartości $f(a)$ i $f(b)$. Dodatnią i ujemną zaznaczono różnymi kolorami.'
  - id: warunek
    name: Założenia i wniosek
    text: 'Czy funkcja jest ciągła na $\langle a, b \rangle$ i czy znaki na końcach są różne.'
  - id: polowienie
    name: Połowienie
    text: 'Kreski na osi to kolejne środki przedziału. Gruba kreska – przedział, w którym na pewno jest zero.'
  - id: zero
    name: Miejsce zerowe
    text: 'Liczba $c$, której istnienie gwarantuje własność Darboux.'
```

## Uzasadnianie istnienia rozwiązania

Uzasadnienie istnienia rozwiązania równania ma zawsze trzy etapy: zapisanie równania w postaci $f(x) = 0$, sprawdzenie ciągłości funkcji $f$ na przedziale domkniętym oraz sprawdzenie przeciwnych znaków wartości funkcji $f$ na końcach tego przedziału.

```recap
title: 'Przypomnienie przed dowodem: dziedzina i warunek f(a) · f(b) < 0'
prompt: 'Zanim zastosujesz własność Darboux do równania, sprawdź jednocześnie dwa warunki: czy cały przedział domknięty $\langle a, b \rangle$ należy do dziedziny funkcji oraz czy iloczyn wartości na końcach jest ujemny.'
tabs:
  - label: Dziedzina i punkty wykluczone z przedziału
    text: 'Wyrażenie wymierne jest określone i ciągłe wyłącznie dla argumentów, które nie zerują żadnego mianownika. Jeśli liczba wykluczona z dziedziny (na przykład pierwiastek mianownika) leży wewnątrz przedziału $\langle a, b \rangle$ albo na jego końcu, funkcja nie jest ciągła na przedziale $\langle a, b \rangle$ i nie wolno na tym przedziale stosować własności Darboux.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych i dziedzinie
  - label: 'Znak iloczynu $f(a) \cdot f(b) < 0$'
    text: 'Iloczyn dwóch liczb rzeczywistych $f(a) \cdot f(b)$ jest ujemny wtedy i tylko wtedy, gdy jedna z wartości jest ściśle dodatnia, a druga ściśle ujemna (czyli $f(a) > 0$ i $f(b) < 0$ albo $f(a) < 0$ i $f(b) > 0$). Gdy $f(a) \cdot f(b) > 0$, obie wartości mają ten sam znak i własność Darboux nie rozstrzyga, czy w przedziale $(a, b)$ istnieje miejsce zerowe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o znakach i kolejności działań
```

```derivation
title: Przykład 1 – równanie x³ + x = 1
intro: 'Uzasadnij, że równanie $x^3 + x = 1$ ma rozwiązanie w przedziale $(0, 1)$.'
task: 'x^3 + x = 1 \iff x^3 + x - 1 = 0'
idea: 'Przenosimy wszystkie wyrazy na lewą stronę i definiujemy funkcję $f(x) = x^3 + x - 1$. Rozwiązanie równania jest jej miejscem zerowym. Sprawdzamy założenia własności Darboux na przedziale $\langle 0, 1 \rangle$.'
steps:
  - eq: '\begin{gathered} f(x) = x^3 + x - 1 \\ \text{jest wielomianem, więc jest ciągła na } \langle 0, 1 \rangle \end{gathered}'
    op: 'Obliczamy wartości funkcji $f$ na końcach przedziału'
  - eq: 'f(0) = 0^3 + 0 - 1 = -1 < 0, \qquad f(1) = 1^3 + 1 - 1 = 1 > 0'
    op: 'Sprawdzamy znaki i stosujemy własność Darboux'
    why: 'Iloczyn $f(0) \cdot f(1) = -1 \cdot 1 = -1 < 0$, więc wartości na końcach przedziału $\langle 0, 1 \rangle$ mają przeciwne znaki.'
  - eq: '\exists\, c \in (0, 1): \ f(c) = 0'
    op: 'Przenosimy $-1$ na prawą stronę równania $c^3 + c - 1 = 0$'
final: 'c^3 + c = 1 \ \text{dla pewnego} \ c \in (0, 1)'
```

```derivation
title: Przykład 2 – równanie cos x = x
intro: 'Uzasadnij, że równanie $\cos x = x$ ma rozwiązanie w przedziale $\left(0, \frac{\pi}{2}\right)$.'
task: '\cos x = x \iff \cos x - x = 0'
idea: 'Definiujemy $f(x) = \cos x - x$. Różnica dwóch funkcji ciągłych na $\mathbb{R}$ jest ciągła na $\left\langle 0, \frac{\pi}{2} \right\rangle$. Sprawdzamy znaki na końcach.'
steps:
  - eq: 'f(x) = \cos x - x \ \text{jest ciągła na} \ \left\langle 0, \frac{\pi}{2} \right\rangle'
    op: 'Obliczamy wartość funkcji $f$ w lewym końcu przedziału'
    why: 'Zarówno funkcja $\cos x$, jak i funkcja liniowa $x$ są ciągłe w całym zbiorze $\mathbb{R}$, więc ich różnica jest ciągła na przedziale domkniętym $\left\langle 0, \frac{\pi}{2} \right\rangle$.'
  - eq: 'f(0) = \cos 0 - 0 = 1 - 0 = 1 > 0'
    op: 'Obliczamy wartość funkcji $f$ w prawym końcu przedziału'
  - eq: 'f\left(\tfrac{\pi}{2}\right) = \cos\tfrac{\pi}{2} - \tfrac{\pi}{2} = 0 - \tfrac{\pi}{2} = -\tfrac{\pi}{2} < 0'
    op: 'Wartości $f(0)$ i $f\left(\tfrac{\pi}{2}\right)$ mają przeciwne znaki – własność Darboux'
    why: 'Iloczyn $f(0) \cdot f\left(\tfrac{\pi}{2}\right) = -\tfrac{\pi}{2} < 0$, a funkcja $f$ jest ciągła na przedziale domkniętym $\left\langle 0, \tfrac{\pi}{2} \right\rangle$.'
  - eq: '\exists\, c \in \left(0, \tfrac{\pi}{2}\right): \ f(c) = 0'
    op: 'Podstawiamy $f(c) = \cos c - c = 0$'
final: '\cos c = c \ \text{dla pewnego} \ c \in \left(0, \tfrac{\pi}{2}\right)'
result: 'Tego równania nie da się rozwiązać metodami algebraicznymi, a mimo to mamy dowód istnienia rozwiązania. Połowienie daje przybliżenie $c \approx 0{,}739$.'
```

## Bez ciągłości twierdzenie nie działa

Oba założenia własności Darboux są konieczne. Gdy funkcja ma **nieciągłość** – czyli przerwę w wykresie (nagły skok wartości albo punkt wykluczony z dziedziny) – potrafi zmienić znak bez przecinania osi $Ox$. Zobacz poniżej także sytuację odwrotną: funkcję, która ma miejsca zerowe, choć znak na obu końcach przedziału jest jednakowy.

```scene
model: matematyka/darboux-miejsce-zerowe
title: Kiedy własność Darboux nic nie mówi
caption: 'Wybierz funkcję. Przerywana różowa kreska to miejsce nieciągłości. Połowienie możesz uruchomić również dla funkcji nieciągłych.'
height: 480
params: { funkcja: skok, a: 0, b: 2, krok: 0, zera: true }
controls:
  - id: funkcja
    label: Funkcja
    type: choice
    value: skok
    options: [{ value: skok, label: 'ze skokiem' }, { value: hiperbola, label: '1/x' }, { value: trzy, label: 'x³ − 3x + 1' }]
  - { id: krok, label: 'Kroki połowienia', type: slider, min: 0, max: 8, step: 1, value: 0 }
steps:
  - title: Skok przez zero
    text: 'Funkcja ma $f(0) = -2$ i $f(2) = 2$, ale w $x = 1$ skacze z $-1$ na $1$. Przeskakuje zero – i nigdzie się nie zeruje. Nie jest ciągła na $\langle 0, 2 \rangle$.'
    focus: przerwa
    state: { funkcja: skok, a: 0, b: 2, krok: 0 }
  - title: Połowienie trafia w skok
    text: 'Połowienie nadal działa mechanicznie, ale przedziały zbiegają do punktu skoku $x = 1$, a nie do miejsca zerowego.'
    focus: polowienie
    state: { funkcja: skok, a: 0, b: 2, krok: 6 }
  - title: Funkcja 1/x
    text: '$f(-1) = -1$, $f(1) = 1$, a $\frac{1}{x}$ nigdy nie jest zerem. W $x = 0$ funkcja nie jest określona, więc nie jest ciągła na $\langle -1, 1 \rangle$.'
    focus: przerwa
    state: { funkcja: hiperbola, a: -1, b: 1, krok: 0 }
  - title: Ten sam znak, a zera są
    text: 'Dla $x^3 - 3x + 1$ na $\langle -0{,}5;\ 1{,}8 \rangle$ obie wartości na końcach są dodatnie, a w środku są dwa miejsca zerowe. Ten sam znak nie oznacza braku zer.'
    focus: zero
    state: { funkcja: trzy, a: -0.5, b: 1.8, krok: 0 }
  - title: Co najmniej jedno
    text: 'Na $\langle -2, 2 \rangle$ znaki są różne: $f(-2) = -1$, $f(2) = 3$. Własność Darboux gwarantuje co najmniej jedno zero – a są aż trzy.'
    focus: warunek
    state: { funkcja: trzy, a: -2, b: 2, krok: 0 }
parts:
  - id: przerwa
    name: Nieciągłość
    text: 'Skok albo punkt spoza dziedziny – w tym miejscu wykres się urywa.'
  - id: wykres
    name: Wykres
    text: 'Wykres wybranej funkcji.'
  - id: konce
    name: Wartości na końcach
    text: 'Znaki $f(a)$ i $f(b)$.'
  - id: warunek
    name: Założenia i wniosek
    text: 'Ciągłość na $\langle a, b \rangle$ i znaki na końcach.'
  - id: zero
    name: Miejsca zerowe
    text: 'Wszystkie miejsca zerowe w przedziale $(a, b)$.'
  - id: polowienie
    name: Połowienie
    text: 'Kolejne środki przedziału i bieżący przedział.'
```

```callout
kind: uwaga
title: Co własność Darboux mówi, a czego nie
text: |
  - Gwarantuje **istnienie** co najmniej jednego miejsca zerowego – nie mówi, ile ich jest ani gdzie dokładnie leżą.
  - Gdy znaki na końcach są takie same, **nic nie wynika**: zer może nie być, może też być kilka.
  - Bez ciągłości wniosek może być fałszywy – funkcja może „przeskoczyć” zero.
```

## Metoda połowienia (bisekcji)

Własność Darboux nie tylko dowodzi istnienia miejsca zerowego, lecz pozwala je także przybliżyć z dowolną dokładnością. Tę procedurę nazywamy **metodą połowienia** lub **metodą bisekcji** (od łacińskiego dzielenia na dwie równe części).

W każdym kroku wyznaczamy środek przedziału $m = \frac{a + b}{2}$ i sprawdzamy znak wartości $f(m)$. Zostawiamy tę połowę, na której końcach wartości funkcji nadal mają przeciwne znaki, a drugą odrzucamy. Po $n$ krokach długość przedziału z rozwiązaniem kurczy się do $\frac{b - a}{2^n}$, co wykorzystują kalkulatory i programy inżynierskie.

```derivation
title: Przykład 3 – cztery kroki dla x³ + x − 1
intro: 'Zaczynamy od przedziału $\langle 0, 1 \rangle$, na którego końcach $f(0) = -1 < 0$ oraz $f(1) = 1 > 0$. W każdym kroku wyznaczamy środek $m = \frac{a + b}{2}$ i obliczamy $f(m)$.'
steps:
  - eq: 'm_1 = \frac{0 + 1}{2} = 0{,}5, \qquad f(0{,}5) = -0{,}375 < 0'
    op: 'Wybieramy prawą połowę $\langle 0{,}5;\ 1 \rangle$'
    why: 'Ponieważ $f(0{,}5) < 0$ oraz $f(1) > 0$, przeciwne znaki występują na końcach przedziału $\langle 0{,}5;\ 1 \rangle$.'
  - eq: 'm_2 = \frac{0{,}5 + 1}{2} = 0{,}75, \qquad f(0{,}75) \approx 0{,}172 > 0'
    op: 'Wybieramy lewą połowę $\langle 0{,}5;\ 0{,}75 \rangle$'
    why: 'Ponieważ $f(0{,}5) < 0$ oraz $f(0{,}75) > 0$, zmiana znaku zachodzi na lewej połowie $\langle 0{,}5;\ 0{,}75 \rangle$.'
  - eq: 'm_3 = \frac{0{,}5 + 0{,}75}{2} = 0{,}625, \qquad f(0{,}625) \approx -0{,}131 < 0'
    op: 'Wybieramy prawą połowę $\langle 0{,}625;\ 0{,}75 \rangle$'
    why: 'Ponieważ $f(0{,}625) < 0$ oraz $f(0{,}75) > 0$, miejsce zerowe musi leżeć między $0{,}625$ a $0{,}75$.'
  - eq: 'm_4 = \frac{0{,}625 + 0{,}75}{2} = 0{,}6875, \qquad f(0{,}6875) \approx 0{,}012 > 0'
    op: 'Zostaje przedział $\langle 0{,}625;\ 0{,}6875 \rangle$'
    why: 'Wartości na końcach mają przeciwne znaki ($f(0{,}625) < 0$ oraz $f(0{,}6875) > 0$), więc z własności Darboux $c$ leży w przedziale otwartym $(0{,}625;\ 0{,}6875)$.'
final: 'c \in (0{,}625;\ 0{,}6875)'
result: 'Po czterech krokach przedział ma długość $\frac{1}{16} = 0{,}0625$. Na tej samej zasadzie działają programy komputerowe wyznaczające przybliżone rozwiązania równań.'
```

## Ćwiczenia

```recap
title: 'Przypomnienie przed ćwiczeniami: liczba pierwiastków wielomianu'
prompt: 'W zadaniach na uzasadnianie liczby rozwiązań łączysz własność Darboux ze znajomością dziedziny oraz maksymalnej liczby pierwiastków wielomianu. Rozwiń kartę, jeśli chcesz to przypomnieć.'
tabs:
  - label: Liczba pierwiastków wielomianu stopnia n
    text: 'Wielomian stopnia $n$ ($n \ge 1$) może mieć w zbiorze liczb rzeczywistych **co najwyżej $n$** różnych pierwiastków. Jeśli więc za pomocą własności Darboux wskażesz $n$ rozłącznych przedziałów otwartych, z których każdy zawiera co najmniej jeden pierwiastek wielomianu stopnia $n$, to udowodnisz, że wielomian ma **dokładnie $n$** pierwiastków rzeczywistych.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Otwórz lekcję o równaniach wielomianowych
  - label: Ciągłość funkcji wykładniczej i wymiernej
    text: 'Funkcja wykładnicza $a^x$ ($a > 0$) jest ciągła na całym zbiorze $\mathbb{R}$, więc jej suma lub różnica z wielomianem też jest ciągła na $\mathbb{R}$. Funkcja wymierna jest ciągła w każdym przedziale zawartym w jej dziedzinie, lecz nie jest określona (i nie jest ciągła) w punktach zerujących mianownik.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych i dziedzinie
```

```reveal
title: Zadanie 1 – równanie wykładnicze
prompt: 'Uzasadnij, że równanie $2^x = 3x$ ma rozwiązanie w przedziale $(0, 1)$.'
hint: 'Rozważ funkcję $f(x) = 2^x - 3x$.'
idea: 'Przekształcamy równanie do postaci $2^x - 3x = 0$. Funkcja $f(x) = 2^x - 3x$ jest różnicą funkcji wykładniczej i liniowej, więc jest ciągła na $\langle 0, 1 \rangle$. Sprawdzamy znaki na końcach.'
steps:
  - eq: 'f(x) = 2^x - 3x \ \text{jest ciągła na} \ \langle 0, 1 \rangle'
    op: 'Obliczamy wartość funkcji $f$ dla $x = 0$'
  - eq: 'f(0) = 2^0 - 3 \cdot 0 = 1 - 0 = 1 > 0'
    op: 'Obliczamy wartość funkcji $f$ dla $x = 1$'
  - eq: 'f(1) = 2^1 - 3 \cdot 1 = 2 - 3 = -1 < 0'
    op: 'Iloczyn $f(0) \cdot f(1) = -1 < 0$ – stosujemy własność Darboux'
  - eq: '\exists\, c \in (0, 1): \ f(c) = 0'
    op: 'Przenosimy $3c$ na prawą stronę równości $2^c - 3c = 0$'
final: '2^c = 3c \ \text{dla pewnego} \ c \in (0, 1)'
```

```reveal
title: Zadanie 2 – dwa pierwiastki
prompt: 'Wykaż, że wielomian $W(x) = x^4 - 5x + 1$ ma co najmniej dwa pierwiastki rzeczywiste.'
hint: 'Znajdź trzy liczby całkowite, w których wartości wielomianu mają znaki $+$, $-$, $+$.'
idea: 'Wielomian jest ciągły w $\mathbb{R}$. Wystarczy wskazać dwa rozłączne przedziały otwarte, na których końcach wartości $W$ mają przeciwne znaki.'
steps:
  - eq: 'W \ \text{jest wielomianem, więc jest ciągły na} \ \mathbb{R}'
    op: 'Obliczamy wartości $W$ dla $x = 0$, $x = 1$ i $x = 2$'
  - eq: 'W(0) = 1 > 0, \qquad W(1) = -3 < 0, \qquad W(2) = 7 > 0'
    op: 'Stosujemy własność Darboux na $\langle 0, 1 \rangle$ oraz na $\langle 1, 2 \rangle$'
    why: 'Wartości na końcach mają przeciwne znaki na obu przedziałach: $W(0) \cdot W(1) = -3 < 0$ oraz $W(1) \cdot W(2) = -21 < 0$.'
  - eq: '\exists\, c_1 \in (0, 1) \ \text{oraz} \ \exists\, c_2 \in (1, 2): \ W(c_1) = W(c_2) = 0'
    op: 'Sprawdzamy, że $c_1 \neq c_2$'
    why: 'Ponieważ $c_1 < 1 < c_2$, przedziały $(0, 1)$ i $(1, 2)$ są rozłączne, więc znalezione pierwiastki $c_1$ i $c_2$ są różne.'
final: 'c_1 \neq c_2 \ \text{– co najmniej dwa pierwiastki}'
```

```reveal
title: Zadanie 3 – dokładnie trzy pierwiastki
prompt: 'Wykaż, że równanie $x^3 - 6x + 2 = 0$ ma dokładnie trzy rozwiązania rzeczywiste.'
hint: 'Wielomian stopnia trzeciego ma najwyżej trzy pierwiastki. Wystarczy znaleźć trzy zmiany znaku.'
idea: 'Szukamy czterech argumentów, w których znaki wartości wielomianu $f(x) = x^3 - 6x + 2$ się przeplatają.'
steps:
  - eq: '\begin{gathered} f(x) = x^3 - 6x + 2 \\ \text{jest wielomianem stopnia } 3 \text{ (ciągłym na } \mathbb{R}\text{)} \end{gathered}'
    op: 'Obliczamy wartości $f$ dla $x \in \{-3, 0, 1, 3\}$'
  - eq: '\begin{gathered} f(-3) = -27 + 18 + 2 = -7 < 0, \qquad f(0) = 2 > 0 \\ f(1) = 1 - 6 + 2 = -3 < 0, \qquad f(3) = 27 - 18 + 2 = 11 > 0 \end{gathered}'
    op: 'Stosujemy własność Darboux w trzech rozłącznych przedziałach'
    why: 'Na przedziałach $\langle -3, 0 \rangle$, $\langle 0, 1 \rangle$ i $\langle 1, 3 \rangle$ wartości na końcach mają przeciwne znaki, a $f$ jest ciągła.'
  - eq: '\exists\, c_1 \in (-3, 0), \ \ c_2 \in (0, 1), \ \ c_3 \in (1, 3): \ f(c_i) = 0'
    op: 'Łączymy istnienie trzech pierwiastków z maksymalną liczbą pierwiastków'
    why: 'Ponieważ $c_1 < 0 < c_2 < 1 < c_3$, mamy co najmniej trzy różne rozwiązania. Wielomian stopnia $3$ ma co najwyżej trzy pierwiastki rzeczywiste.'
final: '\text{równanie ma dokładnie trzy rozwiązania rzeczywiste}'
```

```reveal
title: Zadanie 4 – gdzie jest błąd?
prompt: 'Ola pisze: „Dla $f(x) = \frac{1}{x - 2}$ mamy $f(1) = -1 < 0$ i $f(3) = 1 > 0$, więc z własności Darboux funkcja ma miejsce zerowe w $(1, 3)$”. Gdzie jest błąd?'
idea: 'Sprawdzamy dziedzinę funkcji $f$ i założenie o ciągłości na całym przedziale domkniętym $\langle 1, 3 \rangle$.'
steps:
  - eq: 'x - 2 = 0 \iff x = 2 \in \langle 1, 3 \rangle'
    op: 'W punkcie $x = 2$ mianownik się zeruje ($2 \notin D_f$)'
  - eq: 'f \ \text{nie jest ciągła na przedziale} \ \langle 1, 3 \rangle'
    op: 'Nie wolno stosować własności Darboux'
final: '\text{założenie ciągłości nie jest spełnione}'
result: 'Założenie o ciągłości na $\langle 1, 3 \rangle$ nie jest spełnione, więc własności Darboux nie wolno stosować. Funkcja rzeczywiście nie ma miejsca zerowego – dla każdego $x \neq 2$ ułamek $\frac{1}{x - 2}$ ma licznik $1 \neq 0$, więc nigdy nie wynosi zero.'
```

## Sprawdź się

```quiz
title: Ciągłość i własność Darboux
questions:
  - question: 'Jakie założenia ma własność Darboux (w wersji o miejscu zerowym)?'
    options:
      - text: 'tylko $f(a) \cdot f(b) < 0$'
        feedback: 'Bez ciągłości funkcja może przeskoczyć zero – tak jak funkcja ze skokiem lub $1/x$.'
      - text: '$f$ ciągła na przedziale domkniętym $\langle a, b \rangle$ i $f(a) \cdot f(b) < 0$'
        correct: true
        feedback: 'Oba założenia są konieczne: ciągłość na całym przedziale domkniętym i przeciwne znaki na końcach.'
      - text: '$f$ ciągła na $\langle a, b \rangle$ i $f(a) = f(b)$'
        feedback: 'Równe wartości na końcach nie gwarantują miejsca zerowego.'
  - question: 'Funkcja $f(x) = x^2 - 2$ na przedziale $\langle 1, 2 \rangle$:'
    options:
      - text: 'nie ma miejsca zerowego w $(1, 2)$'
        feedback: 'Sprawdź znaki na końcach: $f(1) = -1 < 0$ oraz $f(2) = 2 > 0$.'
      - text: 'nie spełnia założeń własności Darboux'
        feedback: 'Wielomian jest ciągły na $\langle 1, 2 \rangle$, a znaki na końcach są przeciwne – oba założenia są spełnione.'
      - text: 'ma miejsce zerowe w $(1, 2)$'
        correct: true
        feedback: 'Wielomian $f$ jest ciągły, $f(1) = -1 < 0$ i $f(2) = 2 > 0$. Miejscem zerowym w $(1, 2)$ jest $\sqrt{2}$.'
  - question: 'Funkcja $f$ jest ciągła na $\langle 1, 3 \rangle$, $f(1) = 2$ i $f(3) = 5$. Co wiadomo o miejscach zerowych w $(1, 3)$?'
    options:
      - text: 'mogą być, ale nie muszą'
        correct: true
        feedback: 'Wartości na końcach mają ten sam znak, więc własność Darboux nie rozstrzyga o istnieniu miejsc zerowych.'
      - text: 'na pewno ich nie ma'
        feedback: 'Wykres funkcji ciągłej może zejść poniżej osi $OX$ i wrócić nad oś – tak jak $x^3 - 3x + 1$ na $\langle -0{,}5;\ 1{,}8 \rangle$.'
      - text: 'na pewno jest co najmniej jedno'
        feedback: 'Istnienie miejsca zerowego wynika z przeciwnych znaków na końcach, a w tym przedziale oba końce mają wartości dodatnie.'
  - question: 'Funkcja $f(x) = \frac{1}{x}$ ma $f(-1) < 0$ i $f(1) > 0$, a nie ma miejsca zerowego. Dlaczego to nie przeczy własności Darboux?'
    options:
      - text: 'bo $f(-1) \cdot f(1) > 0$'
        feedback: 'Iloczyn $f(-1) \cdot f(1) = (-1) \cdot 1 = -1 < 0$, więc warunek różnych znaków jest spełniony.'
      - text: 'bo nie jest ciągła na $\langle -1, 1 \rangle$'
        correct: true
        feedback: 'Punkt $x = 0 \in \langle -1, 1 \rangle$ nie należy do dziedziny funkcji, więc założenie o ciągłości na $\langle -1, 1 \rangle$ nie jest spełnione.'
      - text: 'bo własność Darboux dotyczy tylko wielomianów'
        feedback: 'Własność Darboux dotyczy każdej funkcji ciągłej na przedziale domkniętym.'
  - question: 'Zaczynasz połowienie od przedziału $\langle 0, 1 \rangle$. Jaką długość ma przedział po $3$ krokach?'
    options:
      - text: '$\frac{1}{3}$'
        feedback: 'W metodzie połowienia przedział dzielimy na dwie równe części w każdym kroku, a nie na trzy części.'
      - text: '$\frac{1}{6}$'
        feedback: 'Długość dzieli się przez $2$ trzy razy z rzędu: $2 \cdot 2 \cdot 2 = 2^3 = 8$, a nie $2 \cdot 3$.'
      - text: '$\frac{1}{8}$'
        correct: true
        feedback: 'Każdy krok dzieli długość przedziału przez $2$, więc po $3$ krokach długość wynosi $\frac{1}{2^3} = \frac{1}{8}$.'
```

## Podsumowanie

- Funkcja jest ciągła w punkcie wewnętrznym $x_0$ dziedziny, gdy $\lim\limits_{x \to x_0} f(x) = f(x_0)$ (a na końcach przedziału domkniętego odpowiednie granice jednostronne są równe wartościom funkcji). Na przedziale wykres funkcji ciągłej nie ma dziur ani skoków.
- Własność Darboux: jeśli $f$ jest ciągła na przedziale domkniętym $\langle a, b \rangle$ ($a < b$) i $f(a) \cdot f(b) < 0$, to istnieje $c \in (a, b)$ takie, że $f(c) = 0$.
- W uzasadnieniu istnienia rozwiązania równania: sprowadź równanie do postaci $f(x) = 0$, uzasadnij ciągłość $f$ na całym $\langle a, b \rangle$ i sprawdź przeciwne znaki na końcach.
- Twierdzenie gwarantuje istnienie co najmniej jednego miejsca zerowego, a nie ich dokładną liczbę. Bez ciągłości albo przy jednakowych znakach na końcach twierdzenie nie daje rozstrzygnięcia.
- W każdym kroku metoda połowienia skraca długość przedziału zawierającego miejsce zerowe o połowę (po $n$ krokach długość wynosi $\frac{b - a}{2^n}$).
