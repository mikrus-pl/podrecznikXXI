---
title: Równania i nierówności sprzeczne i tożsamościowe
requirements: ["III.2"]
minutes: 45
status: szkic
goals:
  - rozpoznasz równanie liniowe sprzeczne i tożsamościowe i zapiszesz jego zbiór rozwiązań ($\emptyset$ albo $\mathbb{R}$),
  - zinterpretujesz oba przypadki na wykresie – jako proste równoległe albo pokrywające się,
  - rozpoznasz nierówność liniową sprzeczną i tożsamościową,
  - wyjaśnisz, kiedy równanie z parametrem staje się sprzeczne albo tożsamościowe.
keywords: [równanie sprzeczne, równanie tożsamościowe, tożsamość, nierówność sprzeczna, nierówność tożsamościowa, zbiór pusty, proste równoległe]
---

## Trzy karnety do kina

W finansach, logistyce i programowaniu porównujemy różne oferty lub warunki, szukając punktu, w którym dwie opcje się zrównują. Zobacz taki przykład – kino proponuje trzy karnety miesięczne:

- **A** – opłata $30\ \text{zł}$ i $15\ \text{zł}$ za każdy seans,
- **B** – opłata $45\ \text{zł}$ i $15\ \text{zł}$ za każdy seans,
- **C** – opłata równa cenie dwóch seansów i $15\ \text{zł}$ za każdy seans – razem $15\ \text{zł}$ razy (liczba seansów $+ 2$).

Przy $x$ seansach zapłacisz: za A $30 + 15x$, za B $45 + 15x$, a za C $15(x + 2)$. Kiedy A i B kosztują tyle samo? **Nigdy.** Kiedy A i C? **Zawsze.** Rozpoznanie takich sytuacji w rachunku i na wykresie chroni przed szukaniem nieistniejącego rozwiązania i odblokowuje równania z parametrem.

```recap
title: Zanim zaczniesz – na czym opiera się ta lekcja
prompt: Korzystamy tu z rozwiązywania równań i nierówności liniowych, wykresów prostych oraz zapisu zbiorów. Otwórz kartę, jeśli chcesz odświeżyć te narzędzia.
tabs:
  - label: Równania i nierówności liniowe
    text: 'Równanie i nierówność przekształcamy, wykonując te same działania po obu stronach. Przy mnożeniu lub dzieleniu nierówności przez liczbę ujemną odwracamy jej znak.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań i nierówności
  - label: Wykres funkcji liniowej
    text: 'Wzór $y = ax + b$ przedstawia na układzie współrzędnych prostą. Współczynnik $a$ przy $x$ określa jej nachylenie, a wyraz wolny $b$ (liczba bez $x$) – wysokość przecięcia z osią $y$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Symbole zbiorów i nawiasy
    text: 'Symbol $\emptyset$ oznacza **zbiór pusty** (brak elementów), a $\mathbb{R}$ – **zbiór wszystkich liczb rzeczywistych**. Minus przed nawiasem zmienia znak każdego wyrazu w środku.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
```

## Gdy x znika z równania

Zacznij od porównania karnetów A i B. To **równanie liniowe** – czyli równanie, w którym niewiadoma $x$ występuje najwyżej w pierwszej potędze (bez $x^2$ czy $\frac{1}{x}$). Rozwiąż je jak zwykle i zobacz, co zostanie.

```steps
title: Karnet A kontra karnet B
steps:
  - text: 'Zapisujemy równość cen: $30 + 15x = 45 + 15x$.'
  - text: 'Odejmujemy $15x$ od obu stron. Po lewej zostaje $30$, po prawej $45$.'
  - text: 'Zostało zdanie $30 = 45$. Nie ma w nim już $x$ – więc jego prawdziwość **nie zależy** od liczby seansów.'
  - text: 'To zdanie jest fałszywe. Żadna liczba seansów nie wyrówna cen: karnet B jest zawsze o $15\ \text{zł}$ droższy.'
  - title: Wniosek
    text: 'Równanie **nie ma rozwiązań**. Jego **zbiór rozwiązań** (zestaw liczb spełniających równanie) jest pusty: $\emptyset$.'
done: Rozumiem
```

Teraz karnety A i C. Po wymnożeniu nawiasu mamy $15(x + 2) = 15x + 30$. Równanie $30 + 15x = 15x + 30$ po odjęciu $15x$ daje $30 = 30$. Znów $x$ znika, ale zostaje zdanie **prawdziwe** – dla każdej liczby seansów.

```callout
kind: definicja
title: Równanie sprzeczne i równanie tożsamościowe
text: |
  Równanie **sprzeczne** nie ma żadnych rozwiązań. Jego zbiór rozwiązań to zbiór pusty $\emptyset$.

  Równanie **tożsamościowe** (**tożsamość**) spełnia każda liczba rzeczywista – jego zbiór rozwiązań to $\mathbb{R}$. Uwaga: zapis $0 \cdot x = 0$ to tożsamość (pasuje każda liczba), a **nie** równanie o jednym rozwiązaniu $x = 0$!
```

Oba rodzaje rozpoznasz tak samo: po uporządkowaniu $x$ znika z obu stron, bo po lewej i po prawej stał ten sam **współczynnik przy $x$** (ta sama liczba mnożąca $x$). Zostaje zdanie bez niewiadomej – fałszywe (np. $30 = 45$) oznacza równanie sprzeczne, a prawdziwe (np. $30 = 30$) – tożsamościowe.

## Dwie strony równania jako dwie proste

Każdą stronę równania liniowego można narysować jako prostą: lewą stronę $y = L(x)$, prawą $y = R(x)$. Rozwiązać równanie $L(x) = R(x)$ to znaleźć takie $x$, dla którego obie proste są na tej samej wysokości – czyli ich punkt wspólny.

Gdy obie proste mają ten sam współczynnik przy $x$, nachylają się identycznie. Wtedy są albo **równoległe** (biegną w stałej odległości i nigdy się nie przecinają – brak rozwiązań), albo **pokrywają się** (leżą jedna na drugiej – nieskończenie wiele rozwiązań).

```scene
model: matematyka/rownanie-obie-strony
title: Lewa i prawa strona równania
caption: 'Błękitna prosta to lewa strona, fioletowa – prawa. Suwakami zmieniasz prawą stronę. Sonda (uchwyt pod wykresem) podstawia jedną liczbę x do obu stron.'
height: 470
params: { a1: 2, b1: 2, a2: 1, b2: 5, znak: "=", x: 1 }
controls:
  - { id: a2, label: 'Prawa strona: liczba przy x', type: slider, min: -3, max: 3, step: 1, value: 1 }
  - { id: b2, label: 'Prawa strona: wyraz wolny', type: slider, min: -6, max: 8, step: 1, value: 5 }
  - { id: x, label: 'Sonda x', type: slider, min: -5, max: 7, step: 0.5, value: 1 }
steps:
  - title: Zwykłe równanie
    text: 'Równanie $2x + 2 = x + 5$. Proste przecinają się w jednym punkcie, nad $x = 3$. Tam obie strony są równe ($8 = 8$), więc $x = 3$ to jedyne rozwiązanie.'
    focus: punkt-wspolny
    state: { a1: 2, b1: 2, a2: 1, b2: 5, x: 3 }
  - title: Ten sam współczynnik przy x
    text: 'Równanie $2(x + 1) = 2x + 5$, czyli $2x + 2 = 2x + 5$. Obie proste rosną tak samo szybko – są **równoległe**. Nie mają punktu wspólnego, więc równanie jest sprzeczne.'
    focus: prawa
    state: { a1: 2, b1: 2, a2: 2, b2: 5, x: 1 }
  - title: Zawsze ta sama różnica
    text: 'Przesuwaj sondę. W każdym miejscu prawa strona jest o $3$ większa od lewej – to właśnie zdanie $2 = 5$ zapisane inaczej: różnica $5 - 2$ nie zależy od $x$.'
    focus: sonda
    state: { a1: 2, b1: 2, a2: 2, b2: 5, x: -2 }
  - title: Proste się pokrywają
    text: 'Równanie $2(x + 1) = 2x + 2$. Obie strony to ta sama prosta. Każde $x$ jest rozwiązaniem – równanie jest tożsamościowe, a zbiór rozwiązań to $\mathbb{R}$.'
    focus: zbior
    state: { a1: 2, b1: 2, a2: 2, b2: 2, x: 1 }
  - title: Twoja kolej
    text: 'Lewa strona to $2x + 2$. Ustaw suwakami prawą stronę tak, żeby równanie było sprzeczne. Ile jest takich ustawień? A ile takich, żeby było tożsamościowe?'
    state: { a1: 2, b1: 2, a2: 1, b2: 5, x: 1 }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Prosta $y = L(x)$ – wysokość lewej strony równania dla każdego $x$.'
  - id: prawa
    name: Prawa strona
    text: 'Prosta $y = R(x)$. Gdy ma ten sam współczynnik przy $x$ co lewa, jest do niej równoległa (albo się z nią pokrywa).'
  - id: punkt-wspolny
    name: Punkt wspólny
    text: 'Tu obie strony mają tę samą wartość. Jego pierwsza współrzędna to rozwiązanie równania.'
  - id: rachunek
    name: Rachunek
    text: 'Wyrazy z $x$ przeniesione na lewą stronę, liczby na prawą. Gdy współczynnik przy $x$ wynosi $0$, zostaje zdanie bez niewiadomej.'
  - id: zbior
    name: Zbiór rozwiązań
    text: 'Zaznaczony na osi liczbowej: jedna liczba, żadna ($\emptyset$) albo wszystkie ($\mathbb{R}$).'
  - id: sonda
    name: Sonda
    text: 'Podstawia wybrane $x$ do obu stron i mówi, czy otrzymane zdanie jest prawdziwe.'
```

```callout
kind: zapamietaj
title: Trzy możliwe zakończenia równania liniowego
text: |
  Po uporządkowaniu równania liniowego dostajesz postać $ax = b$.

  - $a \neq 0$ – dokładnie jedno rozwiązanie $x = \frac{b}{a}$; proste przecinają się w jednym punkcie.
  - $a = 0$ i $b \neq 0$ – zdanie $0 = b$ jest fałszywe: równanie **sprzeczne**, $\emptyset$; proste są równoległe.
  - $a = 0$ i $b = 0$ – zdanie $0 = 0$ jest prawdziwe: równanie **tożsamościowe**, $\mathbb{R}$; proste się pokrywają.
```

Ten sam obraz znasz już z układów równań. Układ sprzeczny (bez rozwiązań) to dwie proste równoległe, a **układ nieoznaczony** (o nieskończenie wielu rozwiązaniach) – dwie proste pokrywające się. Pojedyncze równanie $L(x) = R(x)$ działa tak samo jak układ złożony z równań $y = L(x)$ i $y = R(x)$.

### Przykłady z porządkowaniem

```derivation
title: Przykład 1 – nawiasy po obu stronach
task: '3(x - 2) + 4 = 3x - 2'
idea: 'Wymnażamy nawias i porządkujemy obie strony. Jeśli współczynniki przy $x$ wyjdą równe, $x$ zniknie – wtedy rozstrzyga zdanie, które zostanie.'
steps:
  - eq: '3x - 6 + 4 = 3x - 2'
    op: 'Porządkujemy lewą stronę'
  - eq: '3x - 2 = 3x - 2'
    op: 'Odejmujemy $3x$ od obu stron'
    why: 'Obie strony są już identyczne. Odjęcie $3x$ tylko to potwierdza: zostaje zdanie bez $x$.'
  - eq: '-2 = -2'
final: 'x \in \mathbb{R}'
result: 'Zdanie $-2 = -2$ jest prawdziwe dla każdego $x$. Równanie jest **tożsamościowe**.'
```

```derivation
title: Przykład 2 – wzór skróconego mnożenia
task: '(x + 1)^2 - x^2 = 2x + 3'
idea: 'Po lewej stronie jest kwadrat sumy. Po rozwinięciu $x^2$ się redukuje i zostaje równanie liniowe.'
steps:
  - eq: 'x^2 + 2x + 1 - x^2 = 2x + 3'
    op: 'Redukujemy $x^2$'
    why: '$(x + 1)^2 = x^2 + 2x + 1$ – a potem odejmujemy $x^2$, więc kwadraty się znoszą.'
  - eq: '2x + 1 = 2x + 3'
    op: 'Odejmujemy $2x$ od obu stron'
  - eq: '1 = 3'
final: 'x \in \emptyset'
result: 'Zdanie $1 = 3$ jest fałszywe dla każdego $x$. Równanie jest **sprzeczne**.'
```

## Nierówności sprzeczne i tożsamościowe

Z nierównością jest tak samo. Gdy po uporządkowaniu $x$ znika, zostaje zdanie typu $1 < 2$ albo $5 \le 3$. Prawdziwe zdanie oznacza, że nierówność spełnia każda liczba. Fałszywe – że nie spełnia jej żadna.

Na wykresie nierówność $L(x) < R(x)$ pyta, gdzie błękitna prosta leży **niżej** od fioletowej. Jeśli proste są równoległe, jedna z nich leży wyżej na całej długości – więc odpowiedź brzmi „wszędzie” albo „nigdzie”.

```scene
model: matematyka/rownanie-obie-strony
title: Która prosta leży niżej?
caption: 'Wybierz znak nierówności. Pas w tle wykresu i gruba kreska na osi to zbiór rozwiązań. Sonda sprawdza jedną liczbę.'
height: 470
params: { a1: 2, b1: 1, a2: 2, b2: 2, znak: "<", x: 1 }
controls:
  - id: znak
    label: Znak
    type: choice
    value: "<"
    options: [{ value: "<", label: "<" }, { value: "≤", label: "≤" }, { value: ">", label: ">" }, { value: "≥", label: "≥" }, { value: "=", label: "=" }]
  - { id: b2, label: 'Prawa strona: wyraz wolny', type: slider, min: -6, max: 8, step: 1, value: 2 }
  - { id: x, label: 'Sonda x', type: slider, min: -5, max: 7, step: 0.5, value: 1 }
steps:
  - title: Zawsze niżej
    text: 'Nierówność $2x + 1 < 2(x + 1)$, czyli $2x + 1 < 2x + 2$. Proste są równoległe, a błękitna leży cała pod fioletową. Po uporządkowaniu: $1 < 2$ – prawda. Każda liczba spełnia nierówność.'
    focus: zbior
    state: { a1: 2, b1: 1, a2: 2, b2: 2, znak: "<", x: 1 }
  - title: Nigdy wyżej
    text: 'Nierówność $x - 3 > x + 1$. Błękitna prosta jest zawsze o $4$ niżej, więc nigdy nie będzie wyżej. Zostaje $-3 > 1$ – fałsz. Nierówność jest sprzeczna.'
    focus: lewa
    state: { a1: 1, b1: -3, a2: 1, b2: 1, znak: ">", x: 2 }
  - title: Ta sama prosta, znak ≥
    text: 'Nierówność $2(x + 1) \ge 2x + 2$. Obie strony są zawsze równe, a „większe **lub równe**” dopuszcza równość: $2 \ge 2$ – prawda. Zbiór rozwiązań to $\mathbb{R}$.'
    state: { a1: 2, b1: 2, a2: 2, b2: 2, znak: "≥", x: 1 }
  - title: Ta sama prosta, znak >
    text: 'Te same strony, ale znak $>$. Teraz lewa strona musiałaby być większa od prawej, a strony są równe: $2 > 2$ – fałsz. Nierówność jest sprzeczna.'
    focus: rachunek
    state: { a1: 2, b1: 2, a2: 2, b2: 2, znak: ">", x: 1 }
  - title: Dla porównania – zwykła nierówność
    text: 'Nierówność $3x - 1 < x + 3$. Proste się przecinają, więc znak różnicy zmienia się w punkcie wspólnym. Rozwiązania tworzą półprostą: $x < 2$.'
    focus: punkt-wspolny
    state: { a1: 3, b1: -1, a2: 1, b2: 3, znak: "<", x: 0 }
  - title: Twoja kolej
    text: 'Lewa strona $2x + 1$, prawa $2x + b$. Dobierz suwakiem $b$ i znak tak, żeby nierówność była sprzeczna. Potem tak, żeby była tożsamościowa.'
    state: { a1: 2, b1: 1, a2: 2, b2: 2, znak: "<", x: 1 }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Prosta $y = L(x)$.'
  - id: prawa
    name: Prawa strona
    text: 'Prosta $y = R(x)$.'
  - id: rachunek
    name: Rachunek
    text: 'Nierówność po przeniesieniu wyrazów z $x$ na lewą stronę. Przy współczynniku $0$ zostaje zdanie bez $x$.'
  - id: zbior
    name: Zbiór rozwiązań
    text: 'Pełna kropka – liczba należy do zbioru, pusta – nie należy. Kreska przez całą oś to $\mathbb{R}$.'
  - id: punkt-wspolny
    name: Punkt wspólny
    text: 'Istnieje tylko wtedy, gdy proste się przecinają. Po jednej jego stronie nierówność jest prawdziwa, po drugiej – fałszywa.'
  - id: sonda
    name: Sonda
    text: 'Podstawia jedną liczbę do obu stron.'
```

```callout
kind: uwaga
title: Znak ostry czy nieostry?
text: '**Nierówność ostra** ($<$ lub $>$) wyklucza równość obu stron, a **nieostra** ($\le$ lub $\ge$) ją dopuszcza. Dlatego $2x + 2 \ge 2x + 2$ jest tożsamościowe ($2 \ge 2$ to prawda), a $2x + 2 > 2x + 2$ – sprzeczne ($2 > 2$ to fałsz).'
```

```derivation
title: Przykład 3 – nierówność z nawiasem
task: '2(1 - x) + 3x \le x - 1'
idea: 'Porządkujemy lewą stronę – wyjdzie w niej $1 \cdot x$, tak samo jak po prawej. Po przeniesieniu $x$ zniknie.'
steps:
  - eq: '2 - 2x + 3x \le x - 1'
    op: 'Redukujemy wyrazy podobne'
  - eq: '2 + x \le x - 1'
    op: 'Odejmujemy $x$ od obu stron'
  - eq: '2 \le -1'
final: 'x \in \emptyset'
result: 'Zdanie $2 \le -1$ jest fałszywe. Nierówność jest **sprzeczna** – nie spełnia jej żadna liczba.'
```

## Parametr: kiedy równanie zmienia charakter?

W zadaniach często pojawia się litera, która nie jest niewiadomą, tylko **parametrem** – liczbą, którą można dobierać. Od jej wartości zależy, czy równanie ma jedno rozwiązanie, nie ma żadnego, czy ma ich nieskończenie wiele.

Przykład: $2x + m = 2(x + 3)$. Po wymnożeniu: $2x + m = 2x + 6$, a po odjęciu $2x$ zostaje $m = 6$. Dla $m = 6$ to zdanie jest prawdziwe – równanie jest tożsamościowe. Dla każdej innej wartości $m$ jest fałszywe – równanie jest sprzeczne. Jednego rozwiązania nie ma nigdy, bo współczynniki przy $x$ są równe niezależnie od $m$.

```reveal
title: Zadanie 1 – rozpoznaj
prompt: 'Rozwiąż i określ, czy równanie (nierówność) jest sprzeczne, tożsamościowe, czy ma inny zbiór rozwiązań: a) $5x - 2(x + 1) = 3x - 2$, b) $(x - 2)^2 = x^2 - 4x$, c) $\frac{x + 1}{3} \le \frac{x}{3}$, d) $3 - (x - 4) > 6 - x$.'
hint: 'Uporządkuj obie strony. Sprawdź, czy współczynniki przy $x$ są równe.'
parts:
  - label: 'a)'
    task: '5x - 2(x + 1) = 3x - 2'
    steps:
      - eq: '5x - 2x - 2 = 3x - 2'
        op: 'Porządkujemy lewą stronę'
      - eq: '3x - 2 = 3x - 2'
        op: 'Odejmujemy $3x$ od obu stron'
      - eq: '-2 = -2'
    final: 'x \in \mathbb{R} \ \ \text{(tożsamość)}'
  - label: 'b)'
    task: '(x - 2)^2 = x^2 - 4x'
    steps:
      - eq: '(x - 2)^2 = x^2 - 4x'
        op: 'Rozwijamy kwadrat różnicy'
      - eq: 'x^2 - 4x + 4 = x^2 - 4x'
        op: 'Odejmujemy $x^2 - 4x$ od obu stron'
        why: 'Wyrazy z $x$ są po obu stronach takie same, więc po odjęciu zostanie sama liczba.'
      - eq: '4 = 0'
    final: 'x \in \emptyset \ \ \text{(równanie sprzeczne)}'
  - label: 'c)'
    task: '\frac{x + 1}{3} \le \frac{x}{3}'
    steps:
      - eq: '\frac{x + 1}{3} \le \frac{x}{3}'
        op: 'Mnożymy obie strony przez $3$'
        why: '$3$ jest liczbą dodatnią, więc znak nierówności się nie zmienia.'
      - eq: 'x + 1 \le x'
        op: 'Odejmujemy $x$ od obu stron'
      - eq: '1 \le 0'
    final: 'x \in \emptyset \ \ \text{(nierówność sprzeczna)}'
  - label: 'd)'
    task: '3 - (x - 4) > 6 - x'
    steps:
      - eq: '3 - (x - 4) > 6 - x'
        op: 'Opuszczamy nawias'
        why: 'Minus przed nawiasem zmienia znaki obu wyrazów w nawiasie: $-(x - 4) = -x + 4$.'
      - eq: '7 - x > 6 - x'
        op: 'Dodajemy $x$ do obu stron'
      - eq: '7 > 6'
    final: 'x \in \mathbb{R} \ \ \text{(nierówność tożsamościowa)}'
result: 'Równania a) i b) oraz nierówności c) i d) to same przypadki szczególne: po uporządkowaniu $x$ znika i zostaje zdanie bez niewiadomej.'
```

```reveal
title: Zadanie 2 – karnety
prompt: 'Wróć do karnetów ze wstępu: A kosztuje $30 + 15x$, B – $45 + 15x$, C – $15(x + 2)$ złotych przy $x$ seansach. a) Czy B może być tańszy od A? b) Przy jakiej liczbie seansów C jest tańszy od A?'
parts:
  - label: 'a) Czy B może być tańszy od A?'
    task: '45 + 15x < 30 + 15x'
    steps:
      - eq: '45 + 15x < 30 + 15x'
        op: 'Odejmujemy $15x$ od obu stron'
      - eq: '45 < 30'
    final: 'x \in \emptyset'
  - label: 'b) Kiedy C jest tańszy od A?'
    task: '15(x + 2) < 30 + 15x'
    steps:
      - eq: '15x + 30 < 30 + 15x'
        op: 'Odejmujemy $15x$ od obu stron'
      - eq: '30 < 30'
    final: 'x \in \emptyset'
result: 'a) Nierówność jest sprzeczna – karnet B nigdy nie jest tańszy od A. b) Też nigdy: A i C kosztują zawsze tyle samo, więc nierówność ostra jest sprzeczna.'
```

```reveal
title: Zadanie 3 – parametr
prompt: 'Dane jest równanie $(m - 1)x = m^2 - 1$ z parametrem $m$. a) Rozwiąż je dla $m = 1$. b) Rozwiąż je dla $m = 3$. c) Czy istnieje taka wartość $m$, dla której równanie jest sprzeczne?'
hint: 'Równanie $ax = b$ jest sprzeczne tylko wtedy, gdy $a = 0$ i jednocześnie $b \neq 0$.'
parts:
  - label: 'a)'
    task: 'm = 1'
    steps:
      - eq: '(1 - 1)x = 1^2 - 1'
        op: 'Liczymy obie strony'
      - eq: '0 \cdot x = 0'
    final: 'x \in \mathbb{R} \ \ \text{(tożsamość)}'
  - label: 'b)'
    task: 'm = 3'
    steps:
      - eq: '(3 - 1)x = 3^2 - 1'
        op: 'Liczymy obie strony'
      - eq: '2x = 8'
        op: 'Dzielimy przez $2$'
      - eq: 'x = 4'
    final: 'x = 4'
  - label: 'c)'
    task: 'm - 1 = 0 \ \text{i} \ m^2 - 1 \neq 0'
    idea: 'Współczynnik przy $x$ musi być zerem, a prawa strona – nie.'
    steps:
      - eq: 'm - 1 = 0 \iff m = 1'
        op: 'Sprawdzamy prawą stronę dla $m = 1$'
        why: 'Jedyna kandydatka to $m = 1$. Jeśli dla niej prawa strona też jest zerem, dostaniemy tożsamość, a nie sprzeczność.'
      - eq: 'm^2 - 1 = 1^2 - 1 = 0'
    final: '\text{nie istnieje takie } m'
result: 'Równanie nigdy nie jest sprzeczne. Dla $m = 1$ jest tożsamościowe, a dla $m \neq 1$ ma jedno rozwiązanie $x = m + 1$, bo $m^2 - 1 = (m - 1)(m + 1)$.'
```

## Sprawdź się

```quiz
title: Sprzeczne czy tożsamościowe?
questions:
  - question: 'Które równanie jest sprzeczne?'
    options:
      - text: '$3(x - 1) = 3x + 1$'
        correct: true
        feedback: 'Po wymnożeniu: $3x - 3 = 3x + 1$, czyli $-3 = 1$ – fałsz.'
      - text: '$3(x - 1) = 3x - 3$'
        feedback: 'Obie strony są takie same – to tożsamość.'
      - text: '$3x - 1 = x + 3$'
        feedback: 'Współczynniki przy $x$ są różne, więc jest jedno rozwiązanie: $x = 2$.'
      - text: '$0 \cdot x = 0$'
        feedback: 'Zdanie $0 = 0$ jest prawdziwe dla każdego $x$ – to tożsamość.'
  - question: 'Zbiór rozwiązań nierówności $4x - 2(2x - 1) > 0$ to:'
    options:
      - text: '$\mathbb{R}$'
        correct: true
        feedback: 'Po uporządkowaniu: $4x - 4x + 2 > 0$, czyli $2 > 0$ – prawda dla każdego $x$.'
      - text: '$\emptyset$'
        feedback: 'Sprawdź znak przed nawiasem: $-2(2x - 1) = -4x + 2$.'
      - text: '$(0; +\infty)$'
        feedback: 'Po uporządkowaniu $x$ znika, więc rozwiązanie nie może być półprostą.'
      - text: '$\{0\}$'
        feedback: 'Nierówność nie ma pojedynczych rozwiązań. Sprawdź, co zostaje po uporządkowaniu.'
  - question: 'Proste $y = 2x - 1$ i $y = 2x + 4$ są równoległe. Co to mówi o równaniu $2x - 1 = 2x + 4$?'
    options:
      - text: 'Równanie jest sprzeczne.'
        correct: true
        feedback: 'Proste równoległe nie mają punktu wspólnego, więc żadne $x$ nie wyrównuje obu stron.'
      - text: 'Równanie jest tożsamościowe.'
        feedback: 'Tożsamość to proste, które się pokrywają. Te są przesunięte o $5$.'
      - text: 'Równanie ma jedno rozwiązanie.'
        feedback: 'Jedno rozwiązanie byłoby tylko dla prostych, które się przecinają.'
  - question: 'Dla jakiej wartości $m$ równanie $2x + m = 2(x + 3)$ jest tożsamościowe?'
    options:
      - text: '$m = 6$'
        correct: true
        feedback: 'Wtedy obie strony to $2x + 6$.'
      - text: '$m = 3$'
        feedback: 'Nawias trzeba wymnożyć w całości: $2(x + 3) = 2x + 6$.'
      - text: '$m = 0$'
        feedback: 'Dla $m = 0$ zostaje $0 = 6$ – równanie sprzeczne.'
      - text: 'dla żadnej'
        feedback: 'Współczynniki przy $x$ są równe, więc wystarczy wyrównać wyrazy wolne.'
  - question: 'Zbiór rozwiązań nierówności $x + 5 < x + 5$ to:'
    options:
      - text: '$\emptyset$'
        correct: true
        feedback: 'Zostaje $5 < 5$ – fałsz. Liczba nie może być mniejsza od siebie samej.'
      - text: '$\mathbb{R}$'
        feedback: 'Tak byłoby dla znaku $\le$. Przy znaku $<$ równość nie wystarcza.'
      - text: '$\{5\}$'
        feedback: 'Po uporządkowaniu $x$ znika – nie ma wyróżnionej liczby.'
  - question: 'Równanie $(m - 2)x = 4$ jest sprzeczne dla:'
    options:
      - text: '$m = 2$'
        correct: true
        feedback: 'Wtedy $0 \cdot x = 4$, czyli $0 = 4$ – fałsz.'
      - text: '$m = -2$'
        feedback: 'Dla $m = -2$ mamy $-4x = 4$, czyli $x = -1$ – jedno rozwiązanie.'
      - text: '$m = 4$'
        feedback: 'Dla $m = 4$ mamy $2x = 4$, czyli $x = 2$.'
      - text: 'żadnego $m$'
        feedback: 'Sprawdź, kiedy współczynnik przy $x$ jest zerem.'
```

## Podsumowanie

- Gdy po uporządkowaniu równania lub nierówności liniowej $x$ znika, zostaje zdanie bez niewiadomej – o wyniku decyduje jego prawdziwość.
- Zdanie fałszywe oznacza przypadek **sprzeczny** ($\emptyset$), a prawdziwe – **tożsamościowy** ($\mathbb{R}$).

- Na wykresie obie strony to dwie proste: sprzeczne równanie daje proste równoległe, a tożsamościowe – proste pokrywające się.
- Przy nierówności pilnuj różnicy między znakiem nieostrym ($2 \ge 2$ – prawda) a ostrym ($2 > 2$ – fałsz).
- Równanie $ax = b$ jest sprzeczne dla $a = 0$ i $b \neq 0$, a tożsamościowe dla $a = 0$ i $b = 0$.
