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

Inaczej jest z ceną biletu: przy zmianie taryfy skacze z $3$ zł od razu na $5$ zł i nigdy nie wynosi $4$ zł. Różnica polega na tym, że temperatura jest funkcją **ciągłą** czasu, a cena biletu – nie. Na tej lekcji zamienisz tę obserwację w twierdzenie, którym da się uzasadnić istnienie rozwiązania równania – nawet takiego, którego nie umiesz rozwiązać.

```callout
kind: wskazowka
title: Na czym się opieramy
text: 'Ciągłość definiujemy za pomocą granicy funkcji w punkcie. Granice, także jednostronne, przypomnisz sobie w lekcji [Granice funkcji i granice jednostronne](/lekcja/pp2026-lo-4-matematyka-rozszerzony/granice-funkcji-i-granice-jednostronne).'
```

## Funkcja ciągła

```callout
kind: definicja
title: Ciągłość
text: |
  Funkcja $f$ jest **ciągła w punkcie** $x_0$ swojej dziedziny, gdy istnieje granica $\lim\limits_{x \to x_0} f(x)$ i jest równa wartości funkcji w tym punkcie:

  $$
  \lim_{x \to x_0} f(x) = f(x_0)
  $$

  Funkcja jest **ciągła na przedziale** $\langle a, b \rangle$, gdy jest ciągła w każdym punkcie przedziału $(a, b)$, a w punktach $a$ i $b$ jej granice jednostronne (prawostronna w $a$, lewostronna w $b$) są równe wartościom $f(a)$ i $f(b)$.
```

Na przedziale ciągłość oznacza, że wykres można narysować bez odrywania ołówka od kartki: nie ma dziur, skoków ani ucieczki do nieskończoności.

Ciągłe w swoich dziedzinach są wielomiany, funkcje wymierne, pierwiastki, funkcje wykładnicze, logarytmiczne i trygonometryczne. Ciągłe są też ich sumy, różnice, iloczyny, ilorazy (tam, gdzie mianownik nie jest zerem) i złożenia. Tych faktów nie dowodzimy – korzystamy z nich w uzasadnieniach.

## Własność Darboux

```callout
kind: definicja
title: Własność Darboux
text: |
  Jeżeli funkcja $f$ jest **ciągła** na przedziale $\langle a, b \rangle$ i wartości na końcach mają **przeciwne znaki**, czyli $f(a) \cdot f(b) < 0$, to istnieje liczba $c \in (a, b)$, dla której

  $$
  f(c) = 0
  $$
```

Ogólniej: funkcja ciągła na przedziale $\langle a, b \rangle$ przyjmuje każdą wartość leżącą między $f(a)$ i $f(b)$. Miejsce zerowe to szczególny przypadek – zero leży między liczbą ujemną a dodatnią.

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

Uzasadnienie ma zawsze trzy części: funkcja, ciągłość, znaki na końcach. Równanie trzeba najpierw sprowadzić do postaci $f(x) = 0$.

```derivation
title: Przykład 1 – równanie x³ + x = 1
intro: 'Uzasadnij, że równanie $x^3 + x = 1$ ma rozwiązanie w przedziale $(0, 1)$.'
task: 'f(x) = x^3 + x - 1'
idea: 'Przenosimy wszystko na lewą stronę. Rozwiązanie równania to miejsce zerowe funkcji $f$. Sprawdzamy założenia własności Darboux na przedziale $\langle 0, 1 \rangle$.'
steps:
  - eq: 'f \ \text{jest wielomianem, więc jest ciągła na} \ \langle 0, 1 \rangle'
    op: 'Liczymy wartości na końcach'
  - eq: 'f(0) = -1 < 0, \qquad f(1) = 1 + 1 - 1 = 1 > 0'
    op: 'Własność Darboux'
  - eq: '\exists\, c \in (0, 1): \ f(c) = 0'
final: 'c^3 + c = 1 \ \text{dla pewnego} \ c \in (0, 1)'
```

```derivation
title: Przykład 2 – równanie cos x = x
intro: 'Uzasadnij, że równanie $\cos x = x$ ma rozwiązanie w przedziale $\left(0, \frac{\pi}{2}\right)$.'
task: 'f(x) = \cos x - x'
idea: 'Różnica funkcji ciągłych jest ciągła. Na końcach przedziału sprawdzamy znaki.'
steps:
  - eq: 'f(0) = \cos 0 - 0 = 1 > 0'
    op: 'Drugi koniec'
  - eq: 'f\left(\tfrac{\pi}{2}\right) = \cos\tfrac{\pi}{2} - \tfrac{\pi}{2} = -\tfrac{\pi}{2} < 0'
    op: 'Funkcja ciągła, znaki przeciwne – własność Darboux'
  - eq: '\exists\, c \in \left(0, \tfrac{\pi}{2}\right): \ \cos c = c'
final: '\cos c = c \ \text{dla pewnego} \ c \in \left(0, \tfrac{\pi}{2}\right)'
result: 'Tego równania nie da się rozwiązać algebraicznie, a mimo to wiemy, że rozwiązanie istnieje. Połowienie daje $c \approx 0{,}739$.'
```

## Bez ciągłości twierdzenie nie działa

Oba założenia są potrzebne. Zobacz funkcje, które zmieniają znak, a zera nie mają – i funkcję, która ma zera, choć znak na końcach jest ten sam.

```scene
model: matematyka/darboux-miejsce-zerowe
title: Kiedy własność Darboux nic nie mówi
caption: 'Wybierz funkcję. Przerywana różowa kreska to miejsce nieciągłości. Połowienie możesz uruchomić także tutaj.'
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

## Metoda połowienia

Własność Darboux pozwala też szukać miejsca zerowego. Dzielimy przedział na pół i zostawiamy tę połowę, na której końcach znaki są różne. Po $n$ krokach przedział ma długość $\frac{b - a}{2^n}$.

```derivation
title: Przykład 3 – cztery kroki dla x³ + x − 1
intro: 'Zaczynamy od $\langle 0, 1 \rangle$, gdzie $f(0) < 0$ i $f(1) > 0$. W każdym kroku liczymy wartość w środku przedziału.'
steps:
  - eq: 'f(0{,}5) = -0{,}375 < 0 \ \Rightarrow \ \langle 0{,}5;\ 1 \rangle'
    op: 'Środek nowego przedziału'
  - eq: 'f(0{,}75) \approx 0{,}172 > 0 \ \Rightarrow \ \langle 0{,}5;\ 0{,}75 \rangle'
    op: 'Środek nowego przedziału'
  - eq: 'f(0{,}625) \approx -0{,}131 < 0 \ \Rightarrow \ \langle 0{,}625;\ 0{,}75 \rangle'
    op: 'Środek nowego przedziału'
  - eq: 'f(0{,}6875) \approx 0{,}012 > 0 \ \Rightarrow \ \langle 0{,}625;\ 0{,}6875 \rangle'
final: 'c \in (0{,}625;\ 0{,}6875)'
result: 'Po czterech krokach przedział ma długość $\frac{1}{16} = 0{,}0625$. Na podobnej zasadzie działają programy, które „rozwiązują” równania w przybliżeniu.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – równanie wykładnicze
prompt: 'Uzasadnij, że równanie $2^x = 3x$ ma rozwiązanie w przedziale $(0, 1)$.'
hint: 'Rozważ funkcję $f(x) = 2^x - 3x$.'
idea: '$f$ jest różnicą funkcji ciągłych, więc jest ciągła na $\langle 0, 1 \rangle$. Sprawdzamy znaki na końcach.'
steps:
  - eq: 'f(0) = 1 - 0 = 1 > 0'
    op: 'Drugi koniec'
  - eq: 'f(1) = 2 - 3 = -1 < 0'
    op: 'Własność Darboux'
  - eq: '\exists\, c \in (0, 1): \ 2^c = 3c'
final: '\text{równanie ma rozwiązanie w} \ (0, 1)'
```

```reveal
title: Zadanie 2 – dwa pierwiastki
prompt: 'Wykaż, że wielomian $W(x) = x^4 - 5x + 1$ ma co najmniej dwa pierwiastki rzeczywiste.'
hint: 'Znajdź trzy liczby całkowite, w których wartości mają znaki $+$, $-$, $+$.'
idea: 'Wielomian jest ciągły. Wystarczą dwa rozłączne przedziały, na których końcach wartości mają przeciwne znaki.'
steps:
  - eq: 'W(0) = 1 > 0, \quad W(1) = -3 < 0, \quad W(2) = 7 > 0'
    op: 'Własność Darboux na $\langle 0, 1 \rangle$ i na $\langle 1, 2 \rangle$'
  - eq: '\exists\, c_1 \in (0, 1), \ c_2 \in (1, 2): \ W(c_1) = W(c_2) = 0'
final: 'c_1 \neq c_2 \ \text{– co najmniej dwa pierwiastki}'
```

```reveal
title: Zadanie 3 – dokładnie trzy pierwiastki
prompt: 'Wykaż, że równanie $x^3 - 6x + 2 = 0$ ma dokładnie trzy rozwiązania rzeczywiste.'
hint: 'Wielomian stopnia trzeciego ma najwyżej trzy pierwiastki. Wystarczy znaleźć trzy zmiany znaku.'
idea: 'Szukamy czterech punktów, w których znaki wartości $f(x) = x^3 - 6x + 2$ się przeplatają.'
steps:
  - eq: 'f(-3) = -7, \quad f(0) = 2, \quad f(1) = -3, \quad f(3) = 11'
    op: 'Trzy zmiany znaku – trzy przedziały'
    why: 'Na każdym z przedziałów $\langle -3, 0 \rangle$, $\langle 0, 1 \rangle$, $\langle 1, 3 \rangle$ wartości na końcach mają przeciwne znaki, a $f$ jest ciągła.'
  - eq: '\text{po jednym pierwiastku w} \ (-3, 0), \ (0, 1), \ (1, 3)'
final: '\text{dokładnie trzy rozwiązania}'
result: 'Przedziały są rozłączne, więc pierwiastki są różne – co najmniej trzy. Wielomian stopnia $3$ nie ma ich więcej niż trzy.'
```

```reveal
title: Zadanie 4 – gdzie jest błąd?
prompt: 'Ola pisze: „Dla $f(x) = \frac{1}{x - 2}$ mamy $f(1) = -1 < 0$ i $f(3) = 1 > 0$, więc z własności Darboux funkcja ma miejsce zerowe w $(1, 3)$”. Gdzie jest błąd?'
idea: 'Sprawdzamy założenie o ciągłości na całym przedziale $\langle 1, 3 \rangle$.'
steps:
  - eq: 'x - 2 = 0 \iff x = 2 \in \langle 1, 3 \rangle'
    op: 'W $x = 2$ funkcja nie jest określona'
  - eq: 'f \ \text{nie jest ciągła na} \ \langle 1, 3 \rangle'
final: '\frac{1}{x - 2} \neq 0 \ \text{dla każdego} \ x'
result: 'Założenie o ciągłości nie jest spełnione, więc twierdzenia nie wolno stosować. Funkcja rzeczywiście nie ma miejsca zerowego – ułamek o liczniku $1$ nigdy nie jest zerem.'
```

## Sprawdź się

```quiz
title: Ciągłość i własność Darboux
questions:
  - question: 'Jakie założenia ma własność Darboux (w wersji o miejscu zerowym)?'
    options:
      - text: '$f$ ciągła na $\langle a, b \rangle$ i $f(a) \cdot f(b) < 0$'
        correct: true
        feedback: 'Oba założenia są potrzebne.'
      - text: 'tylko $f(a) \cdot f(b) < 0$'
        feedback: 'Bez ciągłości funkcja może przeskoczyć zero – jak funkcja ze skokiem.'
      - text: '$f$ ciągła na $\langle a, b \rangle$ i $f(a) = f(b)$'
        feedback: 'Równe wartości na końcach nie mówią nic o miejscu zerowym.'
  - question: 'Funkcja $f(x) = x^2 - 2$ na przedziale $\langle 1, 2 \rangle$:'
    options:
      - text: 'ma miejsce zerowe w $(1, 2)$'
        correct: true
        feedback: '$f(1) = -1 < 0$, $f(2) = 2 > 0$, a $f$ jest ciągła. To miejsce zerowe to $\sqrt{2}$.'
      - text: 'nie ma miejsca zerowego w $(1, 2)$'
        feedback: 'Sprawdź znaki $f(1)$ i $f(2)$.'
      - text: 'nie spełnia założeń własności Darboux'
        feedback: 'Wielomian jest ciągły, a znaki na końcach są różne – założenia są spełnione.'
  - question: 'Funkcja $f$ jest ciągła na $\langle 1, 3 \rangle$, $f(1) = 2$ i $f(3) = 5$. Co wiadomo o miejscach zerowych w $(1, 3)$?'
    options:
      - text: 'mogą być, ale nie muszą'
        correct: true
        feedback: 'Znaki są takie same – własność Darboux nic nie mówi.'
      - text: 'na pewno ich nie ma'
        feedback: 'Wykres może zejść pod oś i wrócić – jak $x^3 - 3x + 1$ na $\langle -0{,}5;\ 1{,}8 \rangle$.'
      - text: 'na pewno jest co najmniej jedno'
        feedback: 'To wynikałoby tylko z przeciwnych znaków na końcach.'
  - question: 'Funkcja $f(x) = \frac{1}{x}$ ma $f(-1) < 0$ i $f(1) > 0$, a nie ma miejsca zerowego. Dlaczego to nie przeczy własności Darboux?'
    options:
      - text: 'bo nie jest ciągła na $\langle -1, 1 \rangle$'
        correct: true
        feedback: 'W $x = 0$ nie jest określona – założenie o ciągłości nie jest spełnione.'
      - text: 'bo $f(-1) \cdot f(1) > 0$'
        feedback: '$f(-1) \cdot f(1) = -1 \cdot 1 = -1 < 0$.'
      - text: 'bo własność Darboux dotyczy tylko wielomianów'
        feedback: 'Dotyczy każdej funkcji ciągłej na przedziale domkniętym.'
  - question: 'Zaczynasz połowienie od przedziału $\langle 0, 1 \rangle$. Jaką długość ma przedział po $3$ krokach?'
    options:
      - text: '$\frac{1}{8}$'
        correct: true
        feedback: 'Każdy krok dzieli długość przez $2$: $\frac{1}{2^3}$.'
      - text: '$\frac{1}{3}$'
        feedback: 'Przedział dzielimy na połowy, a nie na trzy części.'
      - text: '$\frac{1}{6}$'
        feedback: 'Długości się nie odejmuje – za każdym razem bierzemy połowę.'
```

## Podsumowanie

- Funkcja jest ciągła w $x_0$, gdy $\lim\limits_{x \to x_0} f(x) = f(x_0)$. Na przedziale jej wykres nie ma dziur ani skoków.
- Własność Darboux: jeśli $f$ jest ciągła na $\langle a, b \rangle$ i $f(a) \cdot f(b) < 0$, to istnieje $c \in (a, b)$ takie, że $f(c) = 0$.
- W uzasadnieniu: sprowadź równanie do postaci $f(x) = 0$, uzasadnij ciągłość $f$, policz znaki na końcach.
- Twierdzenie gwarantuje istnienie, a nie liczbę zer. Bez ciągłości albo przy tym samym znaku na końcach nic nie wynika.
- Metoda połowienia zawęża przedział z miejscem zerowym dwukrotnie w każdym kroku.
