---
title: "Pitagoras w czworokątach, trójkątach i układzie współrzędnych"
requirements: ["kl7-8.VIII.7", "kl7-8.IX.2", "kl7-8.X.5"]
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

```derivation
title: 'Przykład 1 – wysokość i pole trójkąta równoramiennego'
intro: 'Trójkąt równoramienny ma podstawę $a = 12\ \text{cm}$ i ramiona długości po $b = 10\ \text{cm}$. Obliczamy jego wysokość i pole.'
parts:
  - label: 'a) wysokość $h$'
    task: 'h^2 + \left(\frac{a}{2}\right)^2 = b^2'
    idea: 'Wysokość opuszczona na podstawę leży na osi symetrii trójkąta: jest do podstawy prostopadła i tnie ją na dwie równe połowy. Powstaje trójkąt prostokątny – przyprostokątne to połowa podstawy i wysokość $h$, a przeciwprostokątna (naprzeciw kąta prostego) to ramię.'
    steps:
      - eq: '\frac{a}{2} = 12 : 2 = 6\ \text{cm}'
        op: 'Wstawiamy $6$ i ramię $10$ do twierdzenia Pitagorasa'
        why: 'Do trójkąta prostokątnego wchodzi tylko **połowa** podstawy – druga połowa należy do bliźniaczego trójkąta po drugiej stronie wysokości.'
      - eq: 'h^2 + 6^2 = 10^2'
        op: 'Liczymy kwadraty: $6^2 = 36$, $10^2 = 100$'
      - eq: 'h^2 + 36 = 100'
        op: 'Odejmujemy $36$ od obu stron'
        why: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej (ramienia) odejmujemy kwadrat drugiej przyprostokątnej – jak na wadze: zdejmujemy po $36$ z obu szalek.'
      - eq: 'h^2 = 100 - 36 = 64'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: 'Szukamy dodatniej liczby, która pomnożona przez siebie da $64$: $8 \cdot 8 = 64$.'
      - eq: 'h = \sqrt{64}'
    final: 'h = 8\ \text{cm}'
  - label: 'b) pole trójkąta'
    task: 'P = \frac{1}{2} \cdot a \cdot h'
    idea: 'Pole trójkąta to połowa iloczynu podstawy i wysokości opuszczonej na tę podstawę. Teraz bierzemy **całą** podstawę $a = 12\ \text{cm}$ – połowa była potrzebna tylko w trójkącie prostokątnym.'
    steps:
      - eq: 'P = \frac{1}{2} \cdot 12 \cdot 8'
        op: 'Połowa z $12$ to $6$'
      - eq: 'P = 6 \cdot 8'
    final: 'P = 48\ \text{cm}^2'
```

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

```derivation
title: 'Przykład 2 – obwód i pole rombu z przekątnych'
intro: 'Przekątne rombu mają długości $d_1 = 16\ \text{cm}$ i $d_2 = 12\ \text{cm}$. Obliczamy obwód i pole tego rombu.'
parts:
  - label: 'a) bok i obwód'
    task: 'a^2 = \left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2'
    idea: 'Przekątne rombu przecinają się pod kątem prostym i dzielą się na połowy, więc tną romb na cztery jednakowe trójkąty prostokątne. Przyprostokątne to połowy przekątnych, a przeciwprostokątna – naprzeciw kąta prostego w środku rombu – to bok $a$.'
    steps:
      - eq: '\frac{d_1}{2} = 16 : 2 = 8\ \text{cm}, \qquad \frac{d_2}{2} = 12 : 2 = 6\ \text{cm}'
        op: 'Wstawiamy połowy przekątnych do twierdzenia Pitagorasa'
        why: 'Trójkąt prostokątny sięga tylko od środka rombu do wierzchołków – dlatego jego przyprostokątne to **połowy** przekątnych, a nie całe przekątne.'
      - eq: 'a^2 = 8^2 + 6^2'
        op: 'Liczymy kwadraty i dodajemy'
        why: 'Szukamy przeciwprostokątnej, więc kwadraty przyprostokątnych dodajemy.'
      - eq: 'a^2 = 64 + 36 = 100'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: '$10 \cdot 10 = 100$, a długość boku jest dodatnia.'
      - eq: 'a = 10\ \text{cm}'
        op: 'Romb ma cztery równe boki'
      - eq: 'Ob = 4 \cdot 10'
    final: 'Ob = 40\ \text{cm}'
  - label: 'b) pole'
    task: 'P = \frac{d_1 \cdot d_2}{2}'
    idea: 'Do pola twierdzenie Pitagorasa nie jest potrzebne. Prostokąt o bokach $d_1$ i $d_2$ opisany na rombie składa się z ośmiu takich trójkątów prostokątnych, a romb – z czterech. Romb to więc połowa tego prostokąta.'
    steps:
      - eq: 'P = \frac{16 \cdot 12}{2} = \frac{192}{2}'
    final: 'P = 96\ \text{cm}^2'
```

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

```derivation
title: 'Przykład 3 – wysokość i pole trapezu równoramiennego'
intro: 'Trapez równoramienny ma podstawy $a = 20\ \text{cm}$ i $b = 10\ \text{cm}$ oraz ramię długości $c = 13\ \text{cm}$. Obliczamy wysokość i pole tego trapezu.'
parts:
  - label: 'a) wysokość $h$'
    task: 'h^2 + \left(\frac{a - b}{2}\right)^2 = c^2'
    idea: 'Opuszczamy dwie wysokości z końców krótszej podstawy. W środku zostaje prostokąt o szerokości $b$, a po bokach – dwa jednakowe trójkąty prostokątne. Ich przyprostokątne to wysokość $h$ i kawałek dłuższej podstawy, a przeciwprostokątna (naprzeciw kąta prostego) to ramię $c$.'
    steps:
      - eq: '\frac{20 - 10}{2} = \frac{10}{2} = 5\ \text{cm}'
        op: 'Wstawiamy $5$ i ramię $13$ do twierdzenia Pitagorasa'
        why: 'Prostokąt w środku zabiera z dłuższej podstawy $10\ \text{cm}$. Zostaje $20 - 10 = 10\ \text{cm}$, ale ta reszta dzieli się po równo na **dwa** boczne trójkąty – stąd dzielenie przez $2$.'
      - eq: 'h^2 + 5^2 = 13^2'
        op: 'Liczymy kwadraty: $5^2 = 25$, $13^2 = 169$'
      - eq: 'h^2 + 25 = 169'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej (ramienia) odejmujemy kwadrat drugiej przyprostokątnej.'
      - eq: 'h^2 = 169 - 25 = 144'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: '$12 \cdot 12 = 144$, a wysokość jest dodatnia.'
      - eq: 'h = \sqrt{144}'
    final: 'h = 12\ \text{cm}'
  - label: 'b) pole trapezu'
    task: 'P = \frac{a + b}{2} \cdot h'
    idea: 'Dwa jednakowe trapezy, z których jeden obrócimy, składają się w równoległobok o podstawie $a + b$ i wysokości $h$. Trapez to połowa tego równoległoboku – stąd połowa sumy podstaw razy wysokość.'
    steps:
      - eq: 'P = \frac{20 + 10}{2} \cdot 12'
        op: 'Najpierw połowa sumy podstaw: $\frac{30}{2} = 15$'
      - eq: 'P = 15 \cdot 12'
    final: 'P = 180\ \text{cm}^2'
```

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
    text: |
      Ruch poziomy i pionowy tworzą kąt prosty, a odcinek $AB$ jest przeciwprostokątną tego kratkowego trójkąta:

      $$
      \lvert AB \rvert^2 = 6^2 + 8^2
      $$

      $$
      \lvert AB \rvert^2 = 36 + 64 = 100
      $$

      Po wyciągnięciu pierwiastka otrzymujemy $\lvert AB \rvert = 10$.
done: Bez kucia wzoru – wystarczą kratki!
```

```callout
kind: definicja
title: Długość odcinka w układzie współrzędnych
text: 'Jeśli przesunięcie poziome między punktami $A = (x_A, y_A)$ i $B = (x_B, y_B)$ wynosi $\Delta x = x_B - x_A$, a przesunięcie pionowe wynosi $\Delta y = y_B - y_A$, to długość odcinka $AB$ jest równa $\lvert AB \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$. Ponieważ podnosimy liczby do kwadratu, kolejność odejmowania nie ma znaczenia: $(-6)^2 = 6^2 = 36$.'
```

```derivation
title: 'Przykład 4 – obwód i pole trójkąta w punktach kratowych'
intro: 'W układzie współrzędnych narysowano trójkąt o wierzchołkach $A = (1, 1)$, $B = (5, 1)$ i $C = (4, 5)$. Obliczamy jego obwód i pole.'
parts:
  - label: 'a) obwód'
    task: 'Ob = \lvert AB \rvert + \lvert AC \rvert + \lvert BC \rvert'
    idea: 'Bok poziomy mierzymy, licząc kratki. Przy boku ukośnym idziemy po kratkach najpierw poziomo, potem pionowo. Linie kratek są prostopadłe, więc powstaje trójkąt prostokątny, a ukośny bok jest jego przeciwprostokątną.'
    steps:
      - text: 'Punkty $A$ i $B$ mają tę samą drugą współrzędną ($y = 1$), więc bok $AB$ leży poziomo – wystarczy policzyć kratki.'
        eq: '\lvert AB \rvert = 5 - 1 = 4'
        op: 'Bok $AC$: z $A$ do $C$ idziemy $4 - 1 = 3$ w prawo i $5 - 1 = 4$ w górę'
        why: 'Ruch poziomy i pionowy tworzą kąt prosty, a odcinek $AC$ leży naprzeciw niego – jest przeciwprostokątną. Kwadraty przesunięć dodajemy.'
      - eq: '\lvert AC \rvert^2 = 3^2 + 4^2 = 9 + 16 = 25'
        op: 'Wyciągamy pierwiastek'
      - eq: '\lvert AC \rvert = \sqrt{25} = 5'
        op: 'Bok $BC$: z $B$ do $C$ idziemy $1$ w lewo i $4$ w górę'
        why: 'Kierunek ruchu nie ma znaczenia, bo przesunięcie i tak podnosimy do kwadratu: $(-1)^2 = 1^2 = 1$.'
      - eq: '\lvert BC \rvert^2 = 1^2 + 4^2 = 1 + 16 = 17'
        op: 'Wyciągamy pierwiastek'
        why: '$17$ nie jest kwadratem liczby całkowitej ani nie ma czynnika będącego kwadratem, więc dokładna długość to $\sqrt{17}$.'
      - eq: '\lvert BC \rvert = \sqrt{17}'
        op: 'Dodajemy długości trzech boków'
        why: 'Liczby $4$ i $5$ dodajemy, ale $\sqrt{17}$ zostaje osobno – podobnie jak w wyrażeniu $9 + x$ nie łączymy wyrazów niepodobnych. $9 + \sqrt{17}$ to najprostszy dokładny zapis.'
      - eq: 'Ob = 4 + 5 + \sqrt{17}'
    final: 'Ob = 9 + \sqrt{17}'
  - label: 'b) pole'
    task: 'P = \frac{1}{2} \cdot a \cdot h'
    idea: 'Za podstawę bierzemy poziomy bok $AB = 4$. Wysokość z $C$ jest do niego prostopadła, czyli biegnie pionowo wzdłuż linii kratek – jej długość też odczytamy z kratek.'
    steps:
      - text: 'Podstawa $AB$ leży na prostej $y = 1$, a punkt $C$ ma drugą współrzędną $5$:'
        eq: 'h = 5 - 1 = 4'
        op: 'Wstawiamy $a = 4$ i $h = 4$ do wzoru na pole'
      - eq: 'P = \frac{1}{2} \cdot 4 \cdot 4'
    final: 'P = 8'
```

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
parts:
  - label: 'a) druga przekątna'
    task: 'x^2 + \left(\frac{d_1}{2}\right)^2 = a^2'
    idea: 'Przekątne rombu przecinają się pod kątem prostym i dzielą na połowy. Trójkąt prostokątny ma więc przyprostokątne: połowę znanej przekątnej i połowę szukanej (oznaczmy ją $x$), a przeciwprostokątną – bok rombu $a = 13\ \text{cm}$.'
    steps:
      - eq: '\frac{d_1}{2} = 10 : 2 = 5\ \text{cm}'
        op: 'Wstawiamy $5$ i bok $13$ do twierdzenia Pitagorasa'
      - eq: 'x^2 + 5^2 = 13^2'
        op: 'Liczymy kwadraty: $5^2 = 25$, $13^2 = 169$'
      - eq: 'x^2 + 25 = 169'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej (boku rombu) odejmujemy kwadrat drugiej przyprostokątnej.'
      - eq: 'x^2 = 169 - 25 = 144'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: '$12 \cdot 12 = 144$, a długość jest dodatnia.'
      - eq: 'x = 12\ \text{cm}'
        op: 'Podwajamy'
        why: '$x$ to dopiero **połowa** drugiej przekątnej – trójkąt prostokątny sięga tylko od środka rombu do wierzchołka.'
      - eq: 'd_2 = 2 \cdot 12'
    final: 'd_2 = 24\ \text{cm}'
  - label: 'b) pole rombu'
    task: 'P = \frac{d_1 \cdot d_2}{2}'
    idea: 'Mamy już obie przekątne: $d_1 = 10\ \text{cm}$ i $d_2 = 24\ \text{cm}$. Pole rombu to połowa iloczynu przekątnych, bo romb zajmuje połowę prostokąta $d_1 \times d_2$ opisanego na nim.'
    steps:
      - eq: 'P = \frac{10 \cdot 24}{2} = \frac{240}{2}'
    final: 'P = 120\ \text{cm}^2'
```

```reveal
title: Zadanie 2 – obwód trapezu równoramiennego
prompt: 'Trapez równoramienny ma podstawy długości $18\ \text{cm}$ i $6\ \text{cm}$ oraz wysokość $8\ \text{cm}$. Oblicz obwód tego trapezu.'
hint: 'Opuść dwie wysokości z końców krótszej podstawy. Ile wynosi każdy z dwóch równych odcinków wystających na dole?'
idea: 'Do obwodu brakuje ramienia. Opuszczamy dwie wysokości z końców krótszej podstawy: w środku zostaje prostokąt, a po bokach dwa jednakowe trójkąty prostokątne. Ramię leży w nich naprzeciw kąta prostego, więc jest przeciwprostokątną – liczymy je z twierdzenia Pitagorasa.'
steps:
  - eq: '\frac{18 - 6}{2} = \frac{12}{2} = 6\ \text{cm}'
    op: 'Wstawiamy przyprostokątne $6$ i $8$ do twierdzenia Pitagorasa'
    why: 'Prostokąt w środku zabiera z dłuższej podstawy $6\ \text{cm}$. Zostaje $18 - 6 = 12\ \text{cm}$, które dzieli się po równo na **dwa** boczne trójkąty. Drugą przyprostokątną jest wysokość $8\ \text{cm}$.'
  - eq: 'c^2 = 6^2 + 8^2'
    op: 'Liczymy kwadraty i dodajemy'
    why: 'Szukamy przeciwprostokątnej, więc kwadraty przyprostokątnych dodajemy.'
  - eq: 'c^2 = 36 + 64 = 100'
    op: 'Wyciągamy pierwiastek kwadratowy'
  - eq: 'c = \sqrt{100} = 10\ \text{cm}'
    op: 'Dodajemy wszystkie cztery boki'
    why: 'Obwód to długość całego brzegu figury: dwie podstawy i **dwa** równe ramiona.'
  - eq: 'Ob = 18 + 6 + 10 + 10'
final: 'Ob = 44\ \text{cm}'
```

```reveal
title: Zadanie 3 – trójkąt w układzie współrzędnych
prompt: 'W układzie współrzędnych zaznaczono punkty $P = (-1, 2)$, $Q = (3, -1)$ oraz $R = (3, 5)$. Oblicz obwód i pole trójkąta $PQR$.'
hint: 'Zauważ, że punkty $Q$ i $R$ mają tę samą pierwszą współrzędną ($x = 3$) – odcinek $QR$ leży idealnie pionowo!'
parts:
  - label: 'a) obwód'
    task: 'Ob = \lvert QR \rvert + \lvert PQ \rvert + \lvert PR \rvert'
    idea: 'Bok pionowy mierzymy, licząc kratki. Przy bokach ukośnych idziemy po kratkach poziomo i pionowo – te dwa ruchy tworzą kąt prosty, a ukośny bok jest przeciwprostokątną.'
    steps:
      - text: 'Punkty $Q = (3, -1)$ i $R = (3, 5)$ mają tę samą pierwszą współrzędną, więc bok $QR$ leży pionowo – od $-1$ do $5$:'
        eq: '\lvert QR \rvert = 5 - (-1) = 6'
        op: 'Bok $PQ$: z $P = (-1, 2)$ do $Q = (3, -1)$ jest $\Delta x = 3 - (-1) = 4$ i $\Delta y = -1 - 2 = -3$'
        why: 'Odcinek $PQ$ jest przeciwprostokątną, więc kwadraty przesunięć dodajemy. Minus przy $\Delta y$ mówi tylko, że idziemy w dół – po podniesieniu do kwadratu znika: $(-3)^2 = (-3) \cdot (-3) = 9$.'
      - eq: '\lvert PQ \rvert^2 = 4^2 + (-3)^2 = 16 + 9 = 25'
        op: 'Wyciągamy pierwiastek'
      - eq: '\lvert PQ \rvert = \sqrt{25} = 5'
        op: 'Bok $PR$: z $P = (-1, 2)$ do $R = (3, 5)$ jest $\Delta x = 4$ i $\Delta y = 5 - 2 = 3$'
      - eq: '\lvert PR \rvert^2 = 4^2 + 3^2 = 16 + 9 = 25'
        op: 'Wyciągamy pierwiastek'
      - eq: '\lvert PR \rvert = \sqrt{25} = 5'
        op: 'Dodajemy długości trzech boków'
      - eq: 'Ob = 6 + 5 + 5'
    final: 'Ob = 16'
  - label: 'b) pole'
    task: 'P = \frac{1}{2} \cdot a \cdot h'
    idea: 'Za podstawę bierzemy pionowy bok $QR = 6$. Wysokość z $P$ jest do niego prostopadła, czyli biegnie poziomo – jej długość to odległość punktu $P$ od prostej $x = 3$, liczona kratkami.'
    steps:
      - text: 'Punkt $P$ ma pierwszą współrzędną $-1$, a prosta $QR$ to $x = 3$:'
        eq: 'h = 3 - (-1) = 4'
        op: 'Wstawiamy $a = 6$ i $h = 4$ do wzoru na pole'
      - eq: 'P = \frac{1}{2} \cdot 6 \cdot 4'
    final: 'P = 12'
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
        feedback: 'Sprawdź: $12^2 + 8^2 = 208$, podczas gdy $17^2 = 289$.'
    explanation: |
      Połowa podstawy wynosi $16 : 2 = 8\ \text{cm}$. Z twierdzenia Pitagorasa obliczamy wysokość $h$:

      $$
      h^2 = 17^2 - 8^2
      $$

      $$
      h^2 = 289 - 64 = 225
      $$

      Wyciągamy pierwiastek kwadratowy:

      $$
      h = \sqrt{225} = 15\ \text{cm}
      $$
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
    explanation: |
      Połowy przekątnych to $5\ \text{cm}$ i $12\ \text{cm}$. Z twierdzenia Pitagorasa obliczamy bok rombu $a$:

      $$
      a^2 = 5^2 + 12^2
      $$

      $$
      a^2 = 25 + 144 = 169
      $$

      $$
      a = 13\ \text{cm}
      $$

      Obwód rombu to cztery równe boki:

      $$
      Ob = 4 \cdot 13 = 52\ \text{cm}
      $$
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
    explanation: |
      Po obu stronach dłuższej podstawy zostaje odcinek o długości:

      $$
      \frac{15 - 7}{2} = 4\ \text{cm}
      $$

      Ramię $c$ jest przeciwprostokątną w trójkącie o przyprostokątnych $4\ \text{cm}$ i $3\ \text{cm}$:

      $$
      c^2 = 4^2 + 3^2
      $$

      $$
      c^2 = 16 + 9 = 25
      $$

      $$
      c = 5\ \text{cm}
      $$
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
    explanation: |
      Liczymy przesunięcia w poziomie i w pionie:

      $$
      \Delta x = 2 - (-3) = 5, \qquad \Delta y = 14 - 2 = 12
      $$

      Z twierdzenia Pitagorasa obliczamy długość odcinka $AB$:

      $$
      \lvert AB \rvert^2 = 5^2 + 12^2
      $$

      $$
      \lvert AB \rvert^2 = 25 + 144 = 169
      $$

      $$
      \lvert AB \rvert = 13
      $$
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
