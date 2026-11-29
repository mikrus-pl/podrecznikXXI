---
title: "Pitagoras w czworokątach, trójkątach i układzie współrzędnych"
requirements: ["kl7-8.3.4", "kl7-8.3.11"]
minutes: 45
status: szkic
goals:
  - 'odnajdziesz ukryte trójkąty prostokątne w trójkącie równoramiennym, rombie oraz trapezie prostokątnym i równoramiennym,'
  - 'obliczysz brakujące wysokości, boki, obwody i pola figur z wykorzystaniem twierdzenia Pitagorasa,'
  - 'obliczysz długość ukośnego odcinka oraz obwód i pole wielokąta o wierzchołkach w punktach kratowych układu współrzędnych.'
keywords: [trójkąt równoramienny, romb, trapez równoramienny, trapez prostokątny, układ współrzędnych, punkty kratowe, długość odcinka]
---

## Poszukiwanie ukrytego kąta prostego

W podręczniku na pierwszej lekcji o Pitagorasie trójkąt prostokątny jest podany na tacy – od razu widać kwadracik kąta prostego. W życiu i na egzaminie jest inaczej: dostajesz romb jak latawiec, trapez jak przekrój wału przeciwpowodziowego albo trójkąt narysowany ukośnie na kartce w kratkę.

Kluczowa umiejętność w geometrii to **dostrzec ukryty trójkąt prostokątny** wewnątrz większej figury. Najczęściej wystarczy dorysować jedną lub dwie linie pomocnicze: **wysokość** albo **przekątne**!

## Trójkąt równoramienny: wysokość tnie podstawę na pół

```scene
model: matematyka/pitagoras-ukladanka
title: Ukryty trójkąt w trójkącie równoramiennym
caption: 'Ustaw podstawę i ramię. Wysokość opuszczona na podstawę odcina trójkąt prostokątny.'
height: 460
params: { tryb: figura, figura: rownoramienny }
controls:
  - { id: podstawa, label: Podstawa, type: slider, min: 6, max: 14, step: 2, value: 12, unit: cm }
  - { id: ramie, label: Ramię, type: slider, min: 8, max: 13, step: 1, value: 10, unit: cm }
steps:
  - title: Gdzie tu kąt prosty?
    text: 'Trójkąt równoramienny: podstawa $12\ \text{cm}$, ramiona po $10\ \text{cm}$. Kąta prostego nigdzie nie widać.'
    state: { podstawa: 12, ramie: 10, pokaz: 0 }
  - title: Opuszczamy wysokość
    text: 'Wysokość dzieli podstawę na dwie równe części po $6\ \text{cm}$ i jest do niej prostopadła. Pojawia się trójkąt prostokątny: przyprostokątne $6$ i $h$, przeciwprostokątna $10$ (ramię).'
    state: { podstawa: 12, ramie: 10, pokaz: 1 }
  - title: Liczymy wysokość
    text: 'Szukamy przyprostokątnej, więc odejmujemy: $h^2 = 10^2 - 6^2 = 64$, czyli $h = 8\ \text{cm}$. Pole całego trójkąta: $\frac{1}{2} \cdot 12 \cdot 8 = 48\ \text{cm}^2$.'
    state: { podstawa: 12, ramie: 10, pokaz: 2 }
  - title: Twoja kolej
    text: 'Podstawa $10\ \text{cm}$, ramiona po $13\ \text{cm}$. Oblicz wysokość w zeszycie – pamiętaj, że do rachunku bierzesz **połowę** podstawy.'
    state: { podstawa: 10, ramie: 13, pokaz: 1 }
  - title: Sprawdzenie
    text: '$h^2 = 13^2 - 5^2 = 169 - 25 = 144$, więc $h = 12\ \text{cm}$. Teraz zmieniaj suwaki i obserwuj rachunek.'
    state: { podstawa: 10, ramie: 13, pokaz: 2 }
parts:
  - id: figura
    name: Trójkąt równoramienny
    text: 'Oś symetrii przechodzi przez wierzchołek i środek podstawy – wzdłuż niej biegnie wysokość.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

Wyobraź sobie symetryczny dach albo namiot w kształcie trójkąta równoramiennego. Jeśli opuścisz z górnego wierzchołka **wysokość $h$** prostopadle na podstawę $a$, to dzięki osi symetrii podstawa rozpadnie się na **dwie równe połówki** o długości $\frac{a}{2}$.

Powstają dwa przystające trójkąty prostokątne:
- jedna przyprostokątna to **połowa podstawy** ($\frac{a}{2}$),
- druga przyprostokątna to **wysokość** ($h$),
- przeciwprostokątna to **ramię** ($b$).

### Przykład 1 – wysokość i pole trójkąta równoramiennego

Trójkąt równoramienny ma podstawę $12\ \text{cm}$ i ramiona długości po $10\ \text{cm}$. Oblicz jego pole.

1. Połowa podstawy to $12 : 2 = 6\ \text{cm}$.
2. W trójkącie prostokątnym (przyprostokątne $6\ \text{cm}$ i $h$, przeciwprostokątna $10\ \text{cm}$) liczymy wysokość:
   $$h^2 + 6^2 = 10^2 \implies h^2 = 100 - 36 = 64 \implies h = 8\ \text{cm}$$
3. Pole całego trójkąta równoramiennego:
   $$P = \frac{1}{2} \cdot 12 \cdot 8 = 48\ \text{cm}^2$$

## Romb: cztery trójkąty z dwóch przekątnych

```scene
model: matematyka/pitagoras-ukladanka
title: Ukryty trójkąt w rombie
caption: 'Ustaw przekątne rombu. Połówki przekątnych i bok rombu tworzą trójkąt prostokątny.'
height: 460
params: { tryb: figura, figura: romb }
controls:
  - { id: d1, label: Przekątna pozioma, type: slider, min: 8, max: 20, step: 2, value: 16, unit: cm }
  - { id: d2, label: Przekątna pionowa, type: slider, min: 6, max: 16, step: 2, value: 12, unit: cm }
steps:
  - title: Romb jak latawiec
    text: 'Romb o przekątnych $16\ \text{cm}$ i $12\ \text{cm}$. Jak długi jest jego bok?'
    state: { d1: 16, d2: 12, pokaz: 0 }
  - title: Przekątne tną romb na cztery trójkąty
    text: 'Przekątne przecinają się pod kątem prostym i dzielą się na połowy: $8\ \text{cm}$ i $6\ \text{cm}$. To przyprostokątne. Bok rombu jest przeciwprostokątną.'
    state: { d1: 16, d2: 12, pokaz: 1 }
  - title: Bok rombu
    text: '$a^2 = 8^2 + 6^2 = 100$, więc $a = 10\ \text{cm}$. Obwód: $4 \cdot 10 = 40\ \text{cm}$. Pole: $\frac{16 \cdot 12}{2} = 96\ \text{cm}^2$.'
    state: { d1: 16, d2: 12, pokaz: 2 }
  - title: Twoja kolej
    text: 'Przekątne $8\ \text{cm}$ i $6\ \text{cm}$. Oblicz bok rombu – do trójkąta wchodzą **połowy** przekątnych, nie całe przekątne.'
    state: { d1: 8, d2: 6, pokaz: 1 }
  - title: Sprawdzenie
    text: 'Połowy to $4$ i $3$, więc $a^2 = 16 + 9 = 25$ i $a = 5\ \text{cm}$.'
    state: { d1: 8, d2: 6, pokaz: 2 }
parts:
  - id: figura
    name: Romb
    text: 'Cztery równe boki. Przekątne są prostopadłe i dzielą się na połowy.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

Przypomnij sobie dwie superwłasności przekątnych każdego **rombu**:
1. Przecinają się **pod kątem prostym** ($90^\circ$).
2. **Dzielą się dokładnie na połowy**.

Oznacza to, że dwie przekątne ($d_1$ i $d_2$) tną każdy romb na **cztery jednakowe trójkąty prostokątne**! Przyprostokątnymi takiego trójkąta są połowy przekątnych ($\frac{d_1}{2}$ i $\frac{d_2}{2}$), a przeciwprostokątną jest **bok rombu $a$**.

### Przykład 2 – obwód i pole rombu z przekątnych

Przekątne rombu mają długości $d_1 = 16\ \text{cm}$ i $d_2 = 12\ \text{cm}$. Oblicz obwód i pole tego rombu.

1. Połowy przekątnych to $8\ \text{cm}$ i $6\ \text{cm}$.
2. Bok rombu jest przeciwprostokątną w jednym z czterech trójkątów:
   $$a^2 = 8^2 + 6^2 = 64 + 36 = 100 \implies a = 10\ \text{cm}$$
3. Obwód rombu: $Ob = 4 \cdot 10 = 40\ \text{cm}$.
4. Pole rombu: $P = \frac{d_1 \cdot d_2}{2} = \frac{16 \cdot 12}{2} = 96\ \text{cm}^2$.

## Trapez prostokątny i trapez równoramienny

```scene
model: matematyka/pitagoras-ukladanka
title: Ukryty trójkąt w trapezie równoramiennym
caption: 'Ustaw podstawy i ramię. Dwie wysokości odcinają z boków dwa jednakowe trójkąty prostokątne.'
height: 460
params: { tryb: figura, figura: trapez }
controls:
  - { id: a, label: Dłuższa podstawa a, type: slider, min: 14, max: 24, step: 2, value: 20, unit: cm }
  - { id: b, label: Krótsza podstawa b, type: slider, min: 6, max: 12, step: 2, value: 10, unit: cm }
  - { id: c, label: Ramię c, type: slider, min: 8, max: 15, step: 1, value: 13, unit: cm }
steps:
  - title: Trapez równoramienny
    text: 'Podstawy $20\ \text{cm}$ i $10\ \text{cm}$, ramiona po $13\ \text{cm}$. Do pola potrzebna jest wysokość, a jej nie znamy.'
    state: { a: 20, b: 10, c: 13, pokaz: 0 }
  - title: Dwie wysokości
    text: 'Opuszczamy wysokości z obu końców krótszej podstawy. W środku zostaje prostokąt szerokości $10\ \text{cm}$, a różnica $20 - 10 = 10\ \text{cm}$ dzieli się na **dwa** boki: po $5\ \text{cm}$.'
    state: { a: 20, b: 10, c: 13, pokaz: 1 }
  - title: Wysokość i pole
    text: '$h^2 = 13^2 - 5^2 = 144$, więc $h = 12\ \text{cm}$. Pole: $\frac{20 + 10}{2} \cdot 12 = 180\ \text{cm}^2$.'
    state: { a: 20, b: 10, c: 13, pokaz: 2 }
  - title: Twoja kolej
    text: 'Podstawy $22\ \text{cm}$ i $6\ \text{cm}$, ramię $10\ \text{cm}$. Ile ma dolna przyprostokątna bocznego trójkąta? A wysokość?'
    state: { a: 22, b: 6, c: 10, pokaz: 1 }
  - title: Sprawdzenie
    text: '$(22 - 6) : 2 = 8$, więc $h^2 = 10^2 - 8^2 = 36$ i $h = 6\ \text{cm}$. Kto zapomni podzielić przez $2$, dostanie przyprostokątną $16$ – dłuższą od ramienia.'
    state: { a: 22, b: 6, c: 10, pokaz: 2 }
parts:
  - id: figura
    name: Trapez równoramienny
    text: 'Dwie podstawy równoległe i dwa równe ramiona. Wysokości z końców krótszej podstawy odcinają dwa przystające trójkąty.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Kąt prosty jest tam, gdzie spotykają się kierunek poziomy i pionowy albo wysokość z podstawą.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta: wzór, liczby, wynik.'
```

W trapezie kąt prosty tworzy się wtedy, gdy opuścisz **wysokość** z wierzchołka krótszej podstawy na dłuższą podstawę – „odcinasz” wtedy ze środka zwykły prostokąt, a z boku zostaje trójkąt prostokątny!

- W **trapezie prostokątnym** wystarczy **jedna** wysokość. Dolna przyprostokątna odciętego trójkąta to po prostu różnica podstaw: **$a - b$**.
- W **trapezie równoramiennym** opuszczamy **dwie** wysokości – z obu końców krótszej podstawy. W środku powstaje prostokąt o szerokości $b$, a pozostała część $a - b$ dzieli się po równo na lewą i prawą stronę: każdy z dwóch symetrycznych trójkątów ma dolną przyprostokątną równą **$\frac{a - b}{2}$**!

### Przykład 3 – wysokość i pole trapezu równoramiennego

Trapez równoramienny ma podstawy $a = 20\ \text{cm}$ i $b = 10\ \text{cm}$ oraz ramię długości $c = 13\ \text{cm}$. Oblicz pole tego trapezu.

1. Po opuszczeniu dwóch wysokości na dłuższą podstawę w środku zostaje odcinek $10\ \text{cm}$, a na boki przypada łącznie $20 - 10 = 10\ \text{cm}$, czyli po **$5\ \text{cm}$** z każdej strony.
2. W bocznym trójkącie prostokątnym (przyprostokątne $5\ \text{cm}$ i $h$, przeciwprostokątna $13\ \text{cm}$):
   $$h^2 + 5^2 = 13^2 \implies h^2 = 169 - 25 = 144 \implies h = 12\ \text{cm}$$
3. Pole trapezu:
   $$P = \frac{a + b}{2} \cdot h = \frac{20 + 10}{2} \cdot 12 = 15 \cdot 12 = 180\ \text{cm}^2$$

| Figura | Co dorysować? | Przyprostokątne | Przeciwprostokątna |
| --- | --- | --- | --- |
| Trójkąt równoramienny | wysokość na podstawę $a$ | $\frac{a}{2}$ oraz $h$ | ramię $b$ |
| Romb | obie przekątne $d_1, d_2$ | $\frac{d_1}{2}$ oraz $\frac{d_2}{2}$ | bok rombu $a$ |
| Trapez prostokątny | wysokość z końca krótszej podstawy | $a - b$ oraz $h$ | skośne ramię $c$ |
| Trapez równoramienny | dwie wysokości z końców krótszej podstawy | $\frac{a - b}{2}$ oraz $h$ | ramię $c$ |

```callout
kind: uwaga
title: Najczęstsza pomyłka w trapezie równoramiennym
text: 'W trapezie równoramiennym **pamiętaj o podzieleniu różnicy podstaw przez 2**! Odcinek $a - b$ rozkłada się na **dwa** trójkąty – jeden po lewej, drugi po prawej stronie. Jeśli zapomnisz podzielić przez $2$, dostaniesz za długą przyprostokątną (a czasem nawet dłuższą od ramienia!).'
```

## Pitagoras na kartce w kratkę i w układzie współrzędnych

Odcinek leżący poziomo lub pionowo w układzie współrzędnych zmierzysz błyskawicznie – wystarczy policzyć kratki. Ale jak wyznaczyć długość **ukośnego** odcinka, na przykład od punktu $A = (-2, 1)$ do $B = (4, 9)$?

W ogóle nie musisz kuć żadnego skomplikowanego wzoru! Wyobraź sobie, że idziesz z $A$ do $B$ tylko po liniach kratek – najpierw w poziomie, potem w pionie:

```scene
model: matematyka/pitagoras-ukladanka
title: Długość ukośnego odcinka z kratek
caption: 'Punkty A i B możesz przeciągać po kratkach. Najpierw ruch w poziomie, potem w pionie – a odcinek jest przeciwprostokątną.'
height: 480
params: { tryb: kratki }
controls:
  - { id: pokaz, label: Odsłoń kolejne etapy, type: slider, min: 0, max: 3, step: 1, value: 3 }
steps:
  - title: Ukośny odcinek
    text: 'Punkty $A = (-2, 1)$ i $B = (4, 9)$. Odcinek $AB$ biegnie na ukos, więc nie da się go zmierzyć samym liczeniem kratek.'
    state: { ax: -2, ay: 1, bx: 4, by: 9, nazwy: AB, wielokat: '', pokaz: 0 }
  - title: Najpierw w poziomie
    text: 'Idziemy z $A$ w prawo, aż znajdziemy się dokładnie pod punktem $B$: od $-2$ do $4$ to $\Delta x = 4 - (-2) = 6$ kratek.'
    state: { ax: -2, ay: 1, bx: 4, by: 9, nazwy: AB, wielokat: '', pokaz: 1 }
  - title: Potem w pionie
    text: 'Teraz w górę do $B$: od $1$ do $9$ to $\Delta y = 9 - 1 = 8$ kratek. Linie kratek są prostopadłe, więc powstał kąt prosty.'
    state: { ax: -2, ay: 1, bx: 4, by: 9, nazwy: AB, wielokat: '', pokaz: 2 }
  - title: Odcinek jest przeciwprostokątną
    text: '$\lvert AB \rvert^2 = 6^2 + 8^2 = 100$, więc $\lvert AB \rvert = 10$.'
    state: { ax: -2, ay: 1, bx: 4, by: 9, nazwy: AB, wielokat: '', pokaz: 3 }
  - title: Bok AC trójkąta z przykładu 4
    text: 'Trójkąt o wierzchołkach $A = (1, 1)$, $B = (5, 1)$, $C = (4, 5)$. Bok $AC$: w poziomie $3$, w pionie $4$, długość $5$.'
    state: { ax: 1, ay: 1, bx: 4, by: 5, nazwy: AC, wielokat: '1,1;5,1;4,5', pokaz: 3 }
  - title: Bok BC
    text: 'Z $B$ do $C$ idziemy o $1$ w lewo i o $4$ w górę. Znak przesunięcia nie ma znaczenia, bo $(-1)^2 = 1$. Długość to $\sqrt{17}$ – nie każda wychodzi całkowita.'
    state: { ax: 5, ay: 1, bx: 4, by: 5, nazwy: BC, wielokat: '1,1;5,1;4,5', pokaz: 3 }
  - title: Twoja kolej
    text: 'Przeciągnij punkty w inne miejsca kraty. Ustaw odcinek poziomy albo pionowy – co wtedy zostaje z trójkąta?'
    state: { ax: -1, ay: 2, bx: 5, by: 4, nazwy: AB, wielokat: '', pokaz: 3 }
parts:
  - id: osie
    name: Kratki i osie
    text: 'Jedna kratka to jedna jednostka. Linie poziome i pionowe są do siebie prostopadłe.'
  - id: punkty
    name: Końce odcinka
    text: 'Dwa punkty kratowe. Możesz je przeciągać.'
  - id: poziomo
    name: Ruch w poziomie
    text: 'Różnica pierwszych współrzędnych, czyli $\Delta x$ – pierwsza przyprostokątna.'
  - id: pionowo
    name: Ruch w pionie
    text: 'Różnica drugich współrzędnych, czyli $\Delta y$ – druga przyprostokątna.'
  - id: odcinek
    name: Ukośny odcinek
    text: 'Przeciwprostokątna trójkąta zbudowanego na kratkach.'
  - id: rachunek
    name: Rachunek
    text: 'Kwadrat długości odcinka to suma kwadratów obu przesunięć.'
```

```steps
title: Długość ukośnego odcinka w układzie współrzędnych – w 3 krokach
steps:
  - icon: '➡️'
    title: 'Krok 1: policz ruch w poziomie (Δx)'
    text: 'Sprawdź, o ile jednostek zmienia się pierwsza współrzędna (oś $x$): od $-2$ do $4$ idziesz o $\Delta x = 4 - (-2) = 6$ jednostek w prawo.'
  - icon: '⬆️'
    title: 'Krok 2: policz ruch w pionie (Δy)'
    text: 'Sprawdź, o ile jednostek zmienia się druga współrzędna (oś $y$): od $1$ do $9$ idziesz o $\Delta y = 9 - 1 = 8$ jednostek w górę.'
  - icon: '📐'
    title: 'Krok 3: połącz końce twierdzeniem Pitagorasa'
    text: 'Ruch poziomy i pionowy tworzą kąt prosty, a odcinek $AB$ jest przeciwprostokątną tego klatkowego trójkąta: $\lvert AB \rvert = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.'
done: Bez kucia wzoru – wystarczą kratki!
```

```callout
kind: definicja
title: Długość odcinka w układzie współrzędnych
text: 'Jeśli przesunięcie poziome między punktami $A = (x_A, y_A)$ i $B = (x_B, y_B)$ wynosi $\Delta x = x_B - x_A$, a przesunięcie pionowe wynosi $\Delta y = y_B - y_A$, to długość odcinka $AB$ jest równa $\lvert AB \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$. Ponieważ podnosimy liczby do kwadratu, kolejność odejmowania nie ma znaczenia: $(-6)^2 = 6^2 = 36$.'
```

### Przykład 4 – obwód i pole trójkąta w punktach kratowych

W układzie współrzędnych narysowano trójkąt o wierzchołkach $A = (1, 1)$, $B = (5, 1)$ i $C = (4, 5)$. Oblicz jego obwód i pole.

- Bok $AB$ jest poziomy (oba punkty mają $y = 1$): $\lvert AB \rvert = 5 - 1 = 4$.
- Bok $AC$: w poziomie $4 - 1 = 3$, w pionie $5 - 1 = 4$, więc $\lvert AC \rvert = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
- Bok $BC$: w poziomie $5 - 4 = 1$, w pionie $5 - 1 = 4$, więc $\lvert BC \rvert = \sqrt{1^2 + 4^2} = \sqrt{17}$.
- **Obwód**: $4 + 5 + \sqrt{17} = 9 + \sqrt{17}$.
- **Pole**: podstawa $AB = 4$, a wysokość opuszczona z $C = (4, 5)$ na prostą $y = 1$ wynosi $h = 5 - 1 = 4$. Zatem $P = \frac{1}{2} \cdot 4 \cdot 4 = 8$.

```callout
kind: wskazowka
title: Metoda ramki prostokątnej dla figur całkiem ukośnych
text: 'Co zrobić, gdy żaden bok wielokąta na kratce nie leży poziomo ani pionowo? Otocz całą figurę najmniejszym możliwym **prostokątem** wzdłuż linii kratek! Pole prostokąta policzysz od razu, a potem wystarczy odjąć pola małych **trójkątów prostokątnych** w narożnikach ramki – ich przyprostokątne leżą dokładnie na liniach kratek!'
```

## Zadania do samodzielnego treningu

```match
title: Gdzie ukrywa się trójkąt prostokątny? Dopasuj figurę do długości przyprostokątnych
pairs:
  - { left: 'trójkąt równoramienny o podstawie 14 cm i wysokości 24 cm', right: '7 cm i 24 cm (ramię = 25 cm)' }
  - { left: 'romb o przekątnych 10 cm i 24 cm', right: '5 cm i 12 cm (bok = 13 cm)' }
  - { left: 'trapez prostokątny: podstawy 15 cm i 7 cm, wysokość 6 cm', right: '8 cm i 6 cm (skośne ramię = 10 cm)' }
  - { left: 'trapez równoramienny: podstawy 18 cm i 6 cm, wysokość 8 cm', right: '6 cm i 8 cm (ramię = 10 cm)' }
  - { left: 'odcinek od A = (0, 2) do B = (3, 6)', right: '3 i 4 (długość odcinka = 5)' }
```

```reveal
title: Zadanie 1 – druga przekątna rombu
prompt: 'Romb ma bok długości $13\ \text{cm}$ oraz jedną z przekątnych o długości $10\ \text{cm}$. Oblicz długość drugiej przekątnej oraz pole tego rombu.'
hint: 'Połowa znanej przekątnej to $5\ \text{cm}$, a bok rombu ($13\ \text{cm}$) jest przeciwprostokątną! Pamiętaj, że po obliczeniu drugiej przyprostokątnej dostajesz dopiero POŁOWĘ szukanej przekątnej.'
answer: 'Połowa znanej przekątnej wynosi $10 : 2 = 5\ \text{cm}$. Oznaczmy połowę drugiej przekątnej przez $x$. Z twierdzenia Pitagorasa: $x^2 + 5^2 = 13^2 \implies x^2 = 169 - 25 = 144 \implies x = 12\ \text{cm}$. Cała druga przekątna ma więc długość $2 \cdot 12 = 24\ \text{cm}$. Pole rombu: $P = \frac{10 \cdot 24}{2} = 120\ \text{cm}^2$.'
```

```reveal
title: Zadanie 2 – obwód trapezu równoramiennego
prompt: 'Trapez równoramienny ma podstawy długości $18\ \text{cm}$ i $6\ \text{cm}$ oraz wysokość $8\ \text{cm}$. Oblicz obwód tego trapezu.'
hint: 'Opuść dwie wysokości z końców krótszej podstawy. Ile wynosi każdy z dwóch równych odcinków wystających na dole?'
answer: 'Różnica podstaw wynosi $18 - 6 = 12\ \text{cm}$, więc po każdej stronie wystaje odcinek długości $12 : 2 = 6\ \text{cm}$. W trójkącie prostokątnym o przyprostokątnych $6\ \text{cm}$ i $8\ \text{cm}$ ramię wynosi: $c = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\ \text{cm}$. Obwód trapezu: $18 + 6 + 10 + 10 = 44\ \text{cm}$.'
```

```reveal
title: Zadanie 3 – trójkąt w układzie współrzędnych
prompt: 'W układzie współrzędnych zaznaczono punkty $P = (-1, 2)$, $Q = (3, -1)$ oraz $R = (3, 5)$. Oblicz obwód i pole trójkąta $PQR$.'
hint: 'Zauważ, że punkty $Q$ i $R$ mają tę samą pierwszą współrzędną ($x = 3$) – odcinek $QR$ leży idealnie pionowo!'
answer: 'Bok $QR$ leży pionowo na prostej $x = 3$: $\lvert QR \rvert = 5 - (-1) = 6$. Dla boku $PQ$: $\Delta x = 3 - (-1) = 4$, $\Delta y = -1 - 2 = -3$, stąd $\lvert PQ \rvert = \sqrt{4^2 + (-3)^2} = \sqrt{25} = 5$. Dla boku $PR$: $\Delta x = 4$, $\Delta y = 5 - 2 = 3$, stąd $\lvert PR \rvert = \sqrt{4^2 + 3^2} = 5$. **Obwód** wynosi $6 + 5 + 5 = 16$. Wysokość opuszczona z $P(-1, 2)$ prostopadle na prostą $x = 3$ ma długość $3 - (-1) = 4$, więc **pole** to $P = \frac{1}{2} \cdot 6 \cdot 4 = 12$.'
```

## Sprawdź się

```quiz
title: Ukryte trójkąty prostokątne i układ współrzędnych
questions:
  - question: 'Trójkąt równoramienny ma podstawę $16\ \text{cm}$ i ramiona długości po $17\ \text{cm}$. Jaką długość ma wysokość opuszczona na podstawę?'
    options:
      - text: '$15\ \text{cm}$'
        correct: true
      - text: '$\sqrt{33}\ \text{cm}$'
        feedback: 'Zauważ, że wysokość dzieli podstawę na połowy (po $8\ \text{cm}$), a licząc $h$ podnosimy długości do kwadratu: $17^2 - 8^2$.'
      - text: '$\sqrt{545}\ \text{cm}$'
        feedback: 'Ramię ($17\ \text{cm}$) jest przeciwprostokątną, a połowa podstawy to $8\ \text{cm}$ – tutaj odejmujesz $17^2 - 8^2$.'
      - text: '$12\ \text{cm}$'
        feedback: 'Sprawdź: $12^2 + 8^2 = 144 + 64 = 208 \neq 289 = 17^2$.'
    explanation: 'Połowa podstawy to $8\ \text{cm}$. Z twierdzenia Pitagorasa: $h^2 = 17^2 - 8^2 = 289 - 64 = 225$, więc $h = 15\ \text{cm}$.'
  - question: 'Przekątne rombu mają długości $10\ \text{cm}$ i $24\ \text{cm}$. Ile wynosi obwód tego rombu?'
    options:
      - text: '$52\ \text{cm}$'
        correct: true
      - text: '$13\ \text{cm}$'
        feedback: '$13\ \text{cm}$ to długość jednego boku rombu – obwód to cztery takie boki!'
      - text: '$104\ \text{cm}$'
        feedback: 'W trójkącie prostokątnym wewnątrz rombu bierzemy POŁOWY przekątnych ($5$ i $12$), a nie całe przekątne.'
      - text: '$68\ \text{cm}$'
        feedback: 'Obwodu rombu nie liczy się z sumy przekątnych – najpierw znajdź bok z trójkąta o przyprostokątnych $5$ i $12$.'
    explanation: 'Połowy przekątnych to $5\ \text{cm}$ i $12\ \text{cm}$, więc bok rombu ma $\sqrt{5^2 + 12^2} = 13\ \text{cm}$. Obwód: $4 \cdot 13 = 52\ \text{cm}$.'
  - question: 'Trapez równoramienny ma podstawy $15\ \text{cm}$ i $7\ \text{cm}$ oraz wysokość $3\ \text{cm}$. Jaką długość ma jego ramię?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$\sqrt{73}\ \text{cm}$'
        feedback: 'W trapezie równoramiennym różnicę podstaw ($15 - 7 = 8$) dzielimy na DWIE strony – po $4\ \text{cm}$!'
      - text: '$7\ \text{cm}$'
        feedback: 'Sprawdź obliczenie: przyprostokątne to $4\ \text{cm}$ i $3\ \text{cm}$.'
      - text: '$4\ \text{cm}$'
        feedback: '$4\ \text{cm}$ to długość odciętego odcinka na podstawie, a szukamy skośnego ramienia.'
    explanation: 'Po obu stronach na dole zostaje po $(15 - 7) : 2 = 4\ \text{cm}$. Ramię to $\sqrt{4^2 + 3^2} = 5\ \text{cm}$.'
  - question: 'Jaka jest długość odcinka o końcach $A = (-3, 2)$ oraz $B = (2, 14)$ w układzie współrzędnych?'
    options:
      - text: '$13$'
        correct: true
      - text: '$17$'
        feedback: '$5 + 12 = 17$ to droga po kratkach (dwoma przyprostokątnymi), a nie długość ukośnego odcinka!'
      - text: '$\sqrt{145}$'
        feedback: 'Sprawdź przesunięcie w poziomie od $-3$ do $2$: to $2 - (-3) = 5$, nie $1$!'
      - text: '$\sqrt{119}$'
        feedback: 'Odcinek $AB$ jest przeciwprostokątną, więc kwadraty $\Delta x$ i $\Delta y$ dodajemy.'
    explanation: 'Przesunięcie w poziomie: $\Delta x = 2 - (-3) = 5$. W pionie: $\Delta y = 14 - 2 = 12$. Stąd $\lvert AB \rvert = \sqrt{5^2 + 12^2} = 13$.'
  - question: 'W którym z poniższych czworokątów przekątne ZAWSZE dzielą go na cztery przystające trójkąty prostokątne?'
    options:
      - text: 'W rombie (a więc także w kwadracie).'
        correct: true
      - text: 'W każdym prostokącie.'
        feedback: 'W prostokącie niebędącym kwadratem przekątne nie przecinają się pod kątem prostym.'
      - text: 'W każdym równoległoboku.'
        feedback: 'W ogólnym równoległoboku przekątne dzielą się na połowy, ale nie są prostopadłe.'
      - text: 'W trapezie równoramiennym.'
        feedback: 'W trapezie równoramiennym przekątne nie dzielą się na połowy i na ogół nie są prostopadłe.'
    explanation: 'Tylko w rombie (i jego szczególnym przypadku – kwadracie) przekątne jednocześnie dzielą się na połowy i są prostopadłe.'
```

## Podsumowanie

- W **trójkącie równoramiennym** wysokość opuszczona na podstawę tworzy dwa przystające trójkąty prostokątne o przyprostokątnych $\frac{a}{2}$ i $h$.
- W **rombie** prostopadłe przekątne dzielą figurę na cztery jednakowe trójkąty prostokątne o przyprostokątnych $\frac{d_1}{2}$ i $\frac{d_2}{2}$ oraz przeciwprostokątnej równej bokowi $a$.
- W **trapezie** wysokość odcina trójkąt prostokątny: dolna przyprostokątna to $a - b$ (trapez prostokątny) albo $\frac{a - b}{2}$ (trapez równoramienny).
- Długość ukośnego odcinka w **układzie współrzędnych** obliczasz z kratek: $\lvert AB \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$.
- Pole ukośnego wielokąta na kratce najłatwiej policzyć, otaczając go prostokątną ramką wzdłuż linii kratek i odejmując pola narożnych trójkątów prostokątnych.
