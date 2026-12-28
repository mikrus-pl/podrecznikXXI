---
title: "Równania i nierówności z parametrem: wszystkie przypadki bez jednego przeoczenia"
requirements: ["III.3", "III.5"]
minutes: 45
status: szkic
goals:
  - rozróżnisz rolę niewiadomej i parametru oraz przeprowadzisz pełną dyskusję rozwiązań równania i nierówności liniowej z parametrem,
  - sprawdzisz zawsze przypadek liniowy $a(m) = 0$ przed przejściem do analizy równania lub nierówności kwadratowej,
  - wyznaczysz rozwiązania i liczbę rozwiązań równania z parametrem w zależności od wartości parametru,
  - wyznaczysz zbiór wartości parametru, dla których nierówność zachodzi dla każdej liczby rzeczywistej lub dla których rozwiązania spełniają określony warunek algebraiczny.
keywords: [równanie z parametrem, nierówność z parametrem, dyskusja liczby rozwiązań, przypadek liniowy, równanie tożsamościowe, równanie sprzeczne, wyróżnik delta, wzory Viète'a]
---

## Niewiadoma kontra parametr – pokrętło, które zmienia całe równanie

W zwykłym równaniu masz jedną literę $x$ – **niewiadomą**, czyli liczbę, której wartości szukasz. Gdy w równaniu pojawia się druga litera, najczęściej $m$ (albo $k$, $p$), pełni ona zupełnie inną rolę. Litera $m$ jest **parametrem** – ustaloną liczbą sterującą współczynnikami równania (jak pokrętło regulacyjne), a nie drugą niewiadomą do wyznaczenia z jednego równania. Każde ustawienie parametru $m$ tworzy osobne równanie z niewiadomą $x$.

Taki zapis pojawia się codziennie w fizyce, elektronice i ekonomii – gdy pytamy, dla jakich wartości oporu, masy lub ceny modelowany układ ma stabilne rozwiązanie albo w ogóle nie dopuszcza rozwiązania. Przekonaj się o tym na prostym przykładzie:

$$
(m - 2)x = m^2 - 4
$$

Przekręć pokrętło $m$ w trzy różne położenia i zobacz, co dzieje się z liczbą rozwiązań:
- ustawienie $m = 3$: równanie przyjmuje postać $1 \cdot x = 5$, więc ma **dokładnie jedno** rozwiązanie ($x = 5$),
- ustawienie $m = 0$: równanie przyjmuje postać $-2x = -4$, więc znów ma **dokładnie jedno** rozwiązanie ($x = 2$),
- ustawienie $m = 2$: równanie zamienia się w $0 \cdot x = 0$, a taka równość zachodzi dla każdej liczby rzeczywistej – mamy **nieskończenie wiele** rozwiązań ($x \in \mathbb{R}$)!

Gdyby ktoś na samym początku bez namysłu podzielił obie strony przez $(m - 2)$ i zapisał $x = m + 2$, całkowicie przegapiłby fakt, że dla $m = 2$ nie wolno dzielić przez zero i równanie zmienia swoją naturę. Cała sztuka zadań z parametrem polega na tym, aby **zanim wykonasz operację zależną od parametru** (dzielenie, zmianę znaku nierówności, liczenie delty), najpierw zapytać: „dla jakich ustawień pokrętła $m$ ta operacja przestaje działać?”.

```recap
title: Zanim zaczniesz – odśwież kluczowe fakty o równaniach i parabolach
prompt: Wybierz kartę, jeśli chcesz szybko przypomnieć podstawy rozwiązywania równań oraz położenia paraboli względem osi OX.
tabs:
  - label: Równania liniowe i kwadratowe
    text: 'Równanie liniowe $Ax = B$ ma jedno rozwiązanie dla $A \neq 0$, a dla $A = 0$ bywa tożsamościowe ($B = 0$) lub sprzeczne ($B \neq 0$). W równaniu kwadratowym $ax^2 + bx + c = 0$ ($a \neq 0$) liczbę rozwiązań wyznacza znak wyróżnika $\Delta = b^2 - 4ac$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań liniowych i kwadratowych
  - label: Własności paraboli
    text: 'Kierunek ramion paraboli $y = ax^2 + bx + c$ zależy wyłącznie od znaku współczynnika $a$ (w górę dla $a > 0$, w dół dla $a < 0$), a liczba punktów wspólnych z osią $OX$ zależy od znaku wyróżnika $\Delta$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Przypadki szczególne nierówności
    text: 'Nierówność kwadratowa zachodzi dla każdego $x \in \mathbb{R}$ tylko wtedy, gdy cała parabola leży po odpowiedniej stronie osi $OX$. Ramiona muszą kierować się w tę stronę, a wyróżnik nie może pozwalać paraboli przebić osi.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Wróć do nierówności kwadratowych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W zadaniach z parametrem współczynniki $a$, $b$, $c$ zależą od $m$. Dlatego musimy systematycznie rozważać wszystkie możliwe warianty położenia prostej i paraboli dla kolejnych przedziałów wartości parametru $m$.'
```

## Równania i nierówności liniowe z parametrem – podział osi parametru

Systematyczny podział wszystkich możliwych wartości parametru na przypadki wraz z podaniem rozwiązania w każdym z nich nazywamy **pełną dyskusją rozwiązań**. Każde równanie liniowe z parametrem porządkujemy tak, aby wyrazy z niewiadomą $x$ stały po lewej stronie, a wyrazy bez $x$ po prawej stronie:

$$
A(m) \cdot x = B(m)
$$

Rozważamy wtedy dokładnie **dwa główne przypadki** – osobno sprawdzamy, kiedy współczynnik $A(m)$ jest różny od zera, a osobno wszystkie konkretne liczby $m$, dla których $A(m) = 0$:
1. Gdy $A(m) \neq 0$, dzielimy obie strony przez $A(m)$ i dostajemy równanie **oznaczone** (mające dokładnie jedno rozwiązanie $x = \frac{B(m)}{A(m)}$).
2. Gdy $A(m) = 0$, podstawiamy każdą taką wartość $m$ bezpośrednio do równania i sprawdzamy prawą stronę $B(m)$:
   - jeśli $B(m) = 0$, otrzymujemy $0 \cdot x = 0$ – równanie **tożsamościowe** (prawdziwe dla każdej liczby rzeczywistej $x \in \mathbb{R}$),
   - jeśli $B(m) \neq 0$, otrzymujemy $0 \cdot x = B(m)$ – równanie **sprzeczne** (niespełnione przez żadną liczbę, czyli $x \in \emptyset$).

W **nierówności liniowej** $A(m) \cdot x > B(m)$ dochodzi jeszcze jeden obowiązkowy podział, ponieważ dzielenie przez liczbę ujemną odwraca znak nierówności. Dzielimy więc oś parametru na **trzy** obszary: $A(m) > 0$ (znak bez zmian), $A(m) < 0$ (znak odwrócony) oraz $A(m) = 0$ (bezpośrednie podstawienie).

```derivation
title: Pełna dyskusja rozwiązań równania liniowego z parametrem
intro: 'Wyznacz liczbę rozwiązań oraz rozwiązania równania $(m^2 - 4)x = m - 2$ w zależności od wartości parametru $m \in \mathbb{R}$.'
idea: 'Równanie $A(m) \cdot x = B(m)$ rozwiązujemy dzieleniem przez $A(m)$ – ale przez zero dzielić nie wolno. Najpierw szukamy więc $m$, dla których $A(m) = m^2 - 4 = (m - 2)(m + 2)$ jest zerem: to $m = 2$ i $m = -2$. Te dwie wartości sprawdzamy osobno, podstawiając je do równania, a dla pozostałych dzielimy.'
parts:
  - label: 'Przypadek 1: $m \neq \pm 2$'
    task: '(m^2 - 4)x = m - 2'
    steps:
      - eq: '(m^2 - 4)x = m - 2'
        op: 'Dzielimy obie strony przez $m^2 - 4$'
        why: 'Dla $m \neq \pm 2$ współczynnik $m^2 - 4$ nie jest zerem, więc dzielenie obu stron przez niego zachowuje równość.'
      - eq: 'x = \frac{m - 2}{m^2 - 4}'
        op: 'Rozkładamy mianownik: $m^2 - 4 = (m - 2)(m + 2)$'
      - eq: 'x = \frac{m - 2}{(m - 2)(m + 2)}'
        op: 'Skracamy czynnik $(m - 2)$'
        why: 'W tym przypadku $m \neq 2$, więc $(m - 2) \neq 0$ i wolno przez ten czynnik podzielić licznik i mianownik.'
    final: 'x = \frac{1}{m + 2}'
  - label: 'Przypadek 2: $m = 2$'
    task: '(2^2 - 4)x = 2 - 2'
    steps:
      - eq: '(2^2 - 4)x = 2 - 2'
        op: 'Liczymy obie strony'
      - eq: '0 \cdot x = 0'
        op: 'Równość prawdziwa dla każdego $x$'
        why: 'Zero razy dowolna liczba to zero, więc każda liczba rzeczywista spełnia równanie – jest ono tożsamościowe.'
    final: 'x \in \mathbb{R}'
  - label: 'Przypadek 3: $m = -2$'
    task: '((-2)^2 - 4)x = -2 - 2'
    steps:
      - eq: '((-2)^2 - 4)x = -2 - 2'
        op: 'Liczymy obie strony'
      - eq: '0 \cdot x = -4'
        op: 'Równość fałszywa dla każdego $x$'
        why: 'Lewa strona jest zerem dla każdego $x$, a prawa wynosi $-4$. Żadna liczba nie spełnia równania – jest ono sprzeczne.'
    final: 'x \in \emptyset'
result: 'Dla $m \in \mathbb{R} \setminus \{-2,\; 2\}$ równanie ma dokładnie jedno rozwiązanie $x = \frac{1}{m + 2}$; dla $m = 2$ ma nieskończenie wiele rozwiązań ($x \in \mathbb{R}$); dla $m = -2$ nie ma rozwiązań ($x \in \emptyset$).'
```

## Najczęstsza pułapka: przypadek liniowy w równaniu stopnia co najwyżej drugiego

Spójrz na równanie:

$$
(m - 1)x^2 + 2x + 1 = 0
$$

Gdyby polecenie brzmiało: „Wyznacz wszystkie wartości parametru $m$, dla których to równanie ma **dokładnie jedno** rozwiązanie”, wielu uczniów policzyłoby od razu **wyróżnik $\Delta = b^2 - 4ac$** (tutaj $\Delta = 8 - 4m$) i z warunku $\Delta = 0$ podało wyłącznie odpowiedź $m = 2$.

Sprawdź jednak, co się dzieje, gdy pokrętło $m$ ustawisz na $m = 1$! Wyrażenie przy $x^2$ znika i równanie przestaje być kwadratowe – powstaje **przypadek liniowy**:

$$
\begin{aligned}
0 \cdot x^2 + 2x + 1 &= 0 \\
2x &= -1 \\
x &= -\frac{1}{2}
\end{aligned}
$$

Dla $m = 1$ równanie **również ma dokładnie jedno rozwiązanie**! Wyróżnik $\Delta$ nie mógł tego wykryć, ponieważ wzory z $\Delta$ dotyczą wyłącznie równań kwadratowych ($a \neq 0$).

```callout
kind: uwaga
title: Czytaj jedno słowo w treści zadania – „równanie” czy „równanie kwadratowe”?
text: |
  - Jeśli w poleceniu napisano po prostu **„równanie”** lub **„nierówność”** (albo „równanie stopnia co najwyżej drugiego”), a parametr $m$ stoi przy $x^2$, **ZAWSZE sprawdź przypadek liniowy $a(m) = 0$ jako osobny krok!**
  - Jeśli w poleceniu wyraźnie napisano **„równanie kwadratowe”** (albo pytamy o „dwa różne pierwiastki”), to już z definicji równania kwadratowego nakładamy na starcie warunek **$a(m) \neq 0$**.
```

Zobacz na wykresie, jak dla $m = 1$ parabola dosłownie prostuje się w prostą, a po drugiej stronie odwraca kierunek ramion.

```scene
model: matematyka/parabola-z-parametrem-viete
title: Parabola, która prostuje się w prostą
caption: 'Przesuwaj $m$ suwakiem albo po osi $m$ pod wykresem i patrz na współczynnik przy $x^2$. Na osi $m$ kolor mówi, ile rozwiązań ma równanie dla danego $m$; przerywane kółko to $m$, dla którego znika $x^2$.'
height: 480
params: { rownanie: '(m-1)x2+2x+1', pasek: liczba, od: -3, do: 4, krok: 0.25, xmax: 8, ymax: 6 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    value: '(m-1)x2+2x+1'
    options: [{ value: '(m-1)x2+2x+1', label: '(m − 1)x² + 2x + 1 = 0' }, { value: '(m-1)x2+2x+m-1', label: '(m − 1)x² + 2x + m − 1 = 0' }]
  - { id: m, label: Parametr m, type: slider, min: -3, max: 4, step: 0.25, value: 3 }
steps:
  - title: 'm = 3: brak rozwiązań'
    text: 'Równanie $2x^2 + 2x + 1 = 0$ ma $\Delta = 4 - 8 = -4$. Parabola wisi nad osią $x$ i nigdzie jej nie dotyka.'
    state: { rownanie: '(m-1)x2+2x+1', m: 3 }
  - title: 'm = 2: jedno rozwiązanie z delty'
    text: 'Teraz $x^2 + 2x + 1 = (x + 1)^2$ i $\Delta = 0$ – wierzchołek dotyka osi w $x = -1$. To odpowiedź, którą daje warunek $\Delta = 0$.'
    focus: pierwiastki
    state: { rownanie: '(m-1)x2+2x+1', m: 2 }
  - title: 'm bliżej 1: parabola się spłaszcza'
    text: 'Dla $m = 1{,}25$ przy $x^2$ stoi już tylko $0{,}25$. Parabola jest bardzo płaska, a jej lewe ramię ucieka daleko w lewo – drugi pierwiastek to aż około $-7{,}5$.'
    state: { rownanie: '(m-1)x2+2x+1', m: 1.25 }
  - title: 'm = 1: parabola prostuje się w prostą'
    text: 'Współczynnik $m - 1$ jest równy zeru – zostaje prosta $y = 2x + 1$. Przecina oś $x$ dokładnie raz, w $x = -\frac{1}{2}$. Delty tu nie ma, bo to nie jest równanie kwadratowe.'
    focus: wykres
    state: { rownanie: '(m-1)x2+2x+1', m: 1 }
  - title: Po drugiej stronie ramiona się odwracają
    text: 'Dla $m = 0{,}5$ przy $x^2$ stoi $-0{,}5$ – ramiona idą w dół i znów są dwa rozwiązania. Moment $m = 1$ to granica między dwiema rodzinami parabol.'
    state: { rownanie: '(m-1)x2+2x+1', m: 0.5 }
  - title: Oś parametru zbiera wszystko
    text: 'Fioletowe punkty to $m$ z jednym rozwiązaniem: $m = 2$ (z delty) i $m = 1$ (przypadek liniowy). Kto zaczął od delty, zgubił $m = 1$.'
    focus: os-parametru
    state: { rownanie: '(m-1)x2+2x+1', m: 1 }
  - title: Przykład z wyprowadzenia
    text: 'Przełącz na $(m - 1)x^2 + 2x + m - 1 = 0$. Odczytaj z osi $m$: zero rozwiązań na zewnątrz $[0; 2]$, jedno dla $m \in \{0, 1, 2\}$, dwa – w pozostałych miejscach. Sprawdź to rachunkiem poniżej.'
    focus: os-parametru
    state: { rownanie: '(m-1)x2+2x+m-1', m: 0.5 }
parts:
  - id: wykres
    name: Wykres dla wybranego m
    text: 'Parabola, gdy współczynnik przy $x^2$ jest różny od zera, i prosta, gdy jest równy zeru.'
  - id: pierwiastki
    name: Rozwiązania
    text: 'Punkty, w których wykres przecina oś $x$ albo jej dotyka.'
  - id: delta
    name: Wyróżnik
    text: 'Liczony tylko wtedy, gdy przy $x^2$ stoi liczba różna od zera.'
  - id: werdykt
    name: Liczba rozwiązań
    text: 'Dwa, jedno albo zero – także w przypadku liniowym.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Kolor punktu osi to liczba rozwiązań dla tego $m$: zielony – dwa, fioletowy – jedno, różowy – zero.'
```

Zobacz pełną analizę liczby rozwiązań równania, w którym wartość zerująca $a(m)$ leży dokładnie w środku przedziału dodatniej delty – pominięcie tego przypadku zepsułoby aż dwie odpowiedzi!

```derivation
title: Liczba rozwiązań równania w zależności od parametru
intro: 'Wyznacz liczbę rozwiązań rzeczywistych równania $(m - 1)x^2 + 2x + m - 1 = 0$ w zależności od wartości parametru $m \in \mathbb{R}$.'
idea: 'Wzory z $\Delta$ działają tylko dla równania kwadratowego, czyli gdy przy $x^2$ stoi liczba różna od zera. Dlatego osobno sprawdzamy $m = 1$ (wtedy $x^2$ znika), a dla $m \neq 1$ o liczbie rozwiązań decyduje znak $\Delta$: dwa rozwiązania przy $\Delta > 0$, jedno przy $\Delta = 0$, żadnego przy $\Delta < 0$. Na końcu zbieramy razem wartości $m$ z tą samą liczbą rozwiązań.'
parts:
  - label: 'Przypadek liniowy: $m = 1$'
    task: '(1 - 1)x^2 + 2x + 1 - 1 = 0'
    steps:
      - eq: '(1 - 1)x^2 + 2x + 1 - 1 = 0'
        op: 'Wyrazy z $m - 1$ znikają'
      - eq: '2x = 0'
        op: 'Dzielimy obie strony przez $2$'
    final: 'x = 0'
  - label: 'Przypadek kwadratowy: $m \neq 1$'
    task: '\Delta = 2^2 - 4(m - 1)(m - 1)'
    steps:
      - eq: '\Delta = 4 - 4(m - 1)^2'
        op: 'Wyłączamy $4$ przed nawias'
        why: 'Współczynniki to $a = m - 1$, $b = 2$, $c = m - 1$, więc $\Delta = b^2 - 4ac = 4 - 4(m - 1)^2$. Wyłączenie czwórki odsłania różnicę kwadratów $1 - (m - 1)^2$.'
      - eq: '\Delta = 4\bigl(1 - (m - 1)^2\bigr)'
        op: 'Stosujemy wzór $A^2 - B^2 = (A - B)(A + B)$ dla $A = 1$, $B = m - 1$'
        why: 'Tak rozkładamy wyróżnik od razu na czynniki – bez wymnażania nawiasów i szukania miejsc zerowych od nowa.'
      - eq: '\Delta = 4\bigl(1 - (m - 1)\bigr)\bigl(1 + (m - 1)\bigr)'
        op: 'Upraszczamy nawiasy: $1 - m + 1 = 2 - m$ oraz $1 + m - 1 = m$'
      - eq: '\Delta = 4m(2 - m)'
        op: 'Odczytujemy znak $\Delta$ ze szkicu paraboli'
        why: 'Miejsca zerowe to $m = 0$ i $m = 2$. Po wymnożeniu $\Delta = -4m^2 + 8m$ – przy $m^2$ stoi $-4 < 0$, więc ramiona idą w dół: $\Delta$ jest dodatnia między miejscami zerowymi, a ujemna na zewnątrz. Liczbę $m = 1$ wyłączamy, bo należy do przypadku liniowego.'
    final: '\begin{aligned} \Delta > 0 &\iff m \in (0;\; 1) \cup (1;\; 2) \quad \text{(dwa rozwiązania)} \\ \Delta = 0 &\iff m = 0 \;\text{ lub }\; m = 2 \quad \text{(jedno rozwiązanie)} \\ \Delta < 0 &\iff m \in (-\infty;\; 0) \cup (2;\; +\infty) \quad \text{(brak rozwiązań)} \end{aligned}'
result: 'Łączymy oba przypadki ($m = 1$ daje jedno rozwiązanie $x = 0$). Równanie ma $0$ rozwiązań dla $m \in (-\infty;\; 0) \cup (2;\; +\infty)$, dokładnie $1$ rozwiązanie dla $m \in \{0,\; 1,\; 2\}$ oraz $2$ rozwiązania dla $m \in (0;\; 1) \cup (1;\; 2)$.'
```

## Nierówności z parametrem spełnione dla każdego x rzeczywistego

Bardzo częstym zadaniem jest pytanie: „Dla jakich wartości parametru $m$ dana nierówność jest spełniona przez **każdą** liczbę rzeczywistą $x \in \mathbb{R}$?”. Zamiast zgadywać, wyobraź sobie wykres lewej strony nierówności względem osi $OX$.

Jeśli $a(m) \neq 0$, lewa strona opisuje parabolę. Aby wykres tej paraboli w całości znajdował się **ściśle nad** osią $OX$ (dla **nierówności ostrej** $> 0$, wykluczającej wartość zero), muszą zachodzić jednocześnie dwa warunki geometryczne:
1. Ramiona paraboli muszą być skierowane **w górę** ($a(m) > 0$) – parabola z ramionami skierowanymi w dół zawsze spada poniżej osi $OX$.
2. Parabola nie może ani przecinać, ani dotykać osi $OX$, więc nie może mieć miejsc zerowych ($\Delta < 0$).

Gdy w nierówności stoi znak **nieostry** $\ge 0$ (dopuszczający wartość zero), parabola może w jednym punkcie dotknąć osi $OX$ – wtedy warunek łagodnieje do $\Delta \le 0$. Zobacz te wszystkie warianty w tabeli, a następnie przetestuj je na wykresie.

| Nierówność ma zachodzić dla każdego $x \in \mathbb{R}$ | Warunki w przypadku kwadratowym ($a \neq 0$) | Co sprawdzasz osobno dla $a(m) = 0$? |
| :--- | :--- | :--- |
| $ax^2 + bx + c > 0$ | $a > 0 \;\text{ oraz }\; \Delta < 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $4 > 0$)? Jeśli zostaje $bx + c > 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c \ge 0$ | $a > 0 \;\text{ oraz }\; \Delta \le 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $0 \ge 0$)? Jeśli zostaje $bx + c \ge 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c < 0$ | $a < 0 \;\text{ oraz }\; \Delta < 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $-3 < 0$)? Jeśli zostaje $bx + c < 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c \le 0$ | $a < 0 \;\text{ oraz }\; \Delta \le 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $-3 \le 0$)? Jeśli zostaje $bx + c \le 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |

```scene
model: matematyka/parabola-z-parametrem-viete
title: Czy cały wykres leży nad osią?
caption: 'Wykres lewej strony nierówności $mx^2 - 2mx + 4 > 0$. Różowe kawałki to te $x$, dla których nierówność NIE zachodzi. Przesuwaj $m$ – suwakiem albo po osi $m$ pod wykresem.'
height: 480
params: { rownanie: 'mx2-2mx+4', znak: '>', pasek: warunek, warunek: kazde-x, od: -3, do: 7, xmax: 5, ymax: 8 }
controls:
  - { id: m, label: Parametr m, type: slider, min: -3, max: 7, step: 0.5, value: 1 }
steps:
  - title: 'm = 1: parabola wisi nad osią'
    text: 'Nierówność $x^2 - 2x + 4 > 0$. Ramiona w górę, $\Delta = 4 - 16 < 0$ – parabola nigdzie nie schodzi do osi $x$. Nierówność zachodzi dla każdego $x$.'
    focus: wykres
    state: { m: 1 }
  - title: Wierzchołek opada
    text: 'Wierzchołek każdej z tych parabol leży w $x = 1$, na wysokości $4 - m$. Dla $m = 3$ to już tylko $1$ nad osią – ale wciąż nad nią.'
    state: { m: 3 }
  - title: 'm = 4: dotyka – i to wystarczy, żeby przegrać'
    text: 'Dla $m = 4$: $4x^2 - 8x + 4 = 4(x - 1)^2$. W $x = 1$ wartość wynosi $0$, a nierówność jest ostra ($> 0$). Jeden punkt psuje „każde $x$”, więc $\Delta = 0$ odpada.'
    focus: werdykt
    state: { m: 4 }
  - title: 'm = 5: przecina oś'
    text: 'Przy $\Delta > 0$ cały kawałek paraboli między miejscami zerowymi leży pod osią.'
    state: { m: 5 }
  - title: 'm = −1: ramiona w dół'
    text: 'Parabola z ramionami w dół zawsze w końcu spada pod oś – niezależnie od delty. Dlatego potrzebne jest $a > 0$.'
    state: { m: -1 }
  - title: 'm = 0: prosta y = 4'
    text: 'Znika $x^2$ i znika $x$ – zostaje $4 > 0$, prawda dla każdego $x$. Ten przypadek trzeba sprawdzić osobno, bo warunek $a > 0$ go nie obejmuje.'
    focus: wykres
    state: { m: 0 }
  - title: Odpowiedź na osi m
    text: 'Świeci zbiór $[0; 4)$: przypadek liniowy $m = 0$ i przedział $(0; 4)$ z warunków $a > 0$ oraz $\Delta < 0$. Zaraz to samo policzysz krok po kroku.'
    focus: os-parametru
    state: { m: 2 }
parts:
  - id: wykres
    name: Lewa strona nierówności
    text: 'Wykres $y = mx^2 - 2mx + 4$. Nierówność zachodzi dla każdego $x$, gdy cały wykres leży ściśle nad osią $x$ – wtedy świeci na zielono.'
  - id: delta
    name: Wyróżnik
    text: 'Gdy $\Delta < 0$ i ramiona idą w górę, parabola nie dotyka osi.'
  - id: werdykt
    name: Czy dla każdego x?
    text: 'TAK albo NIE – z powodem: kierunek ramion, punkt wspólny z osią albo przypadek liniowy.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Świecą te $m$, dla których nierówność zachodzi dla każdego $x$.'
```

Zobacz na konkretnym przykładzie, jak przypadek liniowy $a(m) = 0$ domyka przedział odpowiedzi!

```derivation
title: Nierówność z parametrem spełniona dla każdej liczby rzeczywistej
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których nierówność $mx^2 - 2mx + 4 > 0$ jest spełniona dla każdego $x \in \mathbb{R}$.'
idea: 'Nierówność ma zachodzić dla każdego $x$, czyli cały wykres lewej strony ma leżeć ściśle nad osią $OX$. Dla $m = 0$ znika $x^2$ – ten przypadek sprawdzamy osobno. Dla $m \neq 0$ wykres to parabola, która leży cała nad osią tylko wtedy, gdy ramiona idą w górę ($a > 0$) i nie ma miejsc zerowych ($\Delta < 0$). Warunki w jednym przypadku łączymy częścią wspólną, a przypadki – sumą.'
parts:
  - label: 'Przypadek liniowy: $m = 0$'
    task: '0 \cdot x^2 - 0 \cdot x + 4 > 0'
    steps:
      - eq: '0 \cdot x^2 - 0 \cdot x + 4 > 0'
        op: 'Zostaje sama liczba'
      - eq: '4 > 0'
        op: 'Nierówność prawdziwa dla każdego $x$'
        why: 'Nie zależy od $x$ i jest prawdziwa, więc zachodzi dla każdego $x \in \mathbb{R}$ – wartość $m = 0$ należy do odpowiedzi.'
    final: 'm = 0'
  - label: 'Przypadek kwadratowy: $m \neq 0$'
    task: 'm > 0 \quad \text{oraz} \quad \Delta < 0'
    steps:
      - eq: '\Delta = (-2m)^2 - 4 \cdot m \cdot 4'
        op: 'Liczymy: $(-2m)^2 = 4m^2$'
        why: 'Współczynniki to $a = m$, $b = -2m$, $c = 4$. Kwadrat liczby przeciwnej jest taki sam jak kwadrat samej liczby.'
      - eq: '\Delta = 4m^2 - 16m'
        op: 'Wyłączamy $4m$ przed nawias i zapisujemy warunek $\Delta < 0$'
      - eq: '4m(m - 4) < 0'
        op: 'Odczytujemy znak ze szkicu paraboli'
        why: 'Parabola $y = 4m(m - 4)$ ma ramiona w górę i miejsca zerowe $0$ i $4$, więc jest ujemna między nimi.'
      - eq: 'm \in (0;\; 4)'
        op: 'Bierzemy część wspólną z warunkiem $m > 0$'
        why: 'Oba warunki muszą zachodzić naraz (spójnik „i”): $(0;\; +\infty) \cap (0;\; 4)$.'
    final: 'm \in (0;\; 4)'
result: 'Przypadki łączymy sumą (spójnik „lub”): $m \in \{0\} \cup (0;\; 4) = [0;\; 4)$. Nierówność $mx^2 - 2mx + 4 > 0$ jest prawdziwa dla każdego $x \in \mathbb{R}$ wtedy i tylko wtedy, gdy $m \in [0;\; 4)$.'
```

## Warunki narzucone na rozwiązania – logika spójników „i” oraz „lub”

W rozbudowanych zadaniach z parametrem łączymy warunek na liczbę pierwiastków ($\Delta > 0$) z dodatkowym warunkiem algebraicznym na te pierwiastki (na przykład na ich znaki, sumę kwadratów albo sumę odwrotności). Kluczem do bezbłędnego finału jest odróżnianie dwóch operacji na zbiorach.

```recap
title: Zanim połączysz kilka warunków – przypomnij sobie działania na przedziałach
prompt: Wielowarunkowe zadania z parametrem kończą się zawsze rysunkiem przedziałów na osi liczbowej.
tabs:
  - label: Część wspólna i suma
    text: 'Część wspólna $A \cap B$ oznacza spójnik „i” (oba warunki muszą zachodzić naraz). Suma $A \cup B$ oznacza spójnik „lub” (wystarczy spełnienie co najmniej jednego z osobnych przypadków).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
  - label: Jak to się łączy z zadaniami z parametrem?
    text: 'Wewnątrz jednego przypadku (np. $a > 0$ oraz $\Delta < 0$ albo $\Delta > 0$ oraz warunek ze wzorów Viète''a) bierzemy część wspólną $\cap$. Osobne przypadki (np. przypadek liniowy i przypadek kwadratowy) łączymy na końcu sumą $\cup$.'
```

```callout
kind: zapamietaj
title: Żelazna reguła łączenia zbiorów w zadaniach z parametrem
text: |
  - **Wewnątrz jednego przypadku** (wszystkie warunki muszą zachodzić jednocześnie – spójnik **„i”**): wyznaczasz **część wspólną ($\cap$)**.
  - **Między osobnymi przypadkami** (wystarczy, że działa jeden z rozłącznych wariantów – spójnik **„lub”**): wyznaczasz **sumę ($\cup$)**.
```

Prześledź przykład, w którym spotykają się wszystkie umiejętności z całego działu: wyróżnik, dziedzina, wzory Viète'a oraz **nierówność wymierna** (nierówność z parametrem $m$ w mianowniku ułamka).

```derivation
title: Parametr z warunkiem na sumę odwrotności pierwiastków
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - 2mx + m + 2 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1$ i $x_2$ (różne od zera) spełniające nierówność $\frac{1}{x_1} + \frac{1}{x_2} < 1$.'
idea: 'Przy $x^2$ stoi $1 \neq 0$, więc równanie jest kwadratowe dla każdego $m$. Wymagamy trzech rzeczy naraz: dwóch różnych pierwiastków ($\Delta > 0$), pierwiastków różnych od zera (stoją w mianownikach) i nierówności z treści. Każdy warunek zamieniamy na warunek dla $m$ – dwa ostatnie za pomocą wzorów Viète''a – a na końcu bierzemy część wspólną (spójnik „i”).'
parts:
  - label: 'Warunek $\Delta > 0$'
    task: '(-2m)^2 - 4(m + 2) > 0'
    steps:
      - eq: '(-2m)^2 - 4(m + 2) > 0'
        op: 'Liczymy $(-2m)^2 = 4m^2$ i wymnażamy nawias'
        why: 'Dwa różne pierwiastki rzeczywiste istnieją tylko przy dodatnim wyróżniku: $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -2m$, $c = m + 2$.'
      - eq: '4m^2 - 4m - 8 > 0'
        op: 'Wyłączamy $4$ i rozkładamy trójmian $m^2 - m - 2$'
        why: 'Dla $m^2 - m - 2$ wyróżnik to $1 + 8 = 9$, a pierwiastki to $\frac{1 - 3}{2} = -1$ i $\frac{1 + 3}{2} = 2$, więc $m^2 - m - 2 = (m - 2)(m + 1)$.'
      - eq: '4(m - 2)(m + 1) > 0'
        op: 'Odczytujemy znak ze szkicu paraboli'
        why: 'Parabola o ramionach w górę jest dodatnia na zewnątrz przedziału między miejscami zerowymi $-1$ i $2$.'
    final: 'm \in (-\infty;\; -1) \cup (2;\; +\infty)'
  - label: 'Warunek $x_1 x_2 \neq 0$'
    task: 'x_1 \cdot x_2 \neq 0'
    steps:
      - eq: 'x_1 \cdot x_2 = m + 2'
        op: 'Iloczyn ma być różny od zera'
        why: 'Ze wzorów Viète''a $x_1 x_2 = \frac{c}{a} = m + 2$. Pierwiastki stoją w mianownikach ułamków $\frac{1}{x_1}$ i $\frac{1}{x_2}$, więc żaden nie może być zerem – a iloczyn jest zerem dokładnie wtedy, gdy któryś czynnik jest zerem.'
    final: 'm \neq -2'
  - label: 'Warunek z odwrotnościami'
    task: '\frac{1}{x_1} + \frac{1}{x_2} < 1'
    steps:
      - eq: '\frac{1}{x_1} + \frac{1}{x_2} < 1'
        op: 'Sprowadzamy ułamki do wspólnego mianownika'
        why: '$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_2 + x_1}{x_1 x_2}$ – tak pojawiają się suma i iloczyn pierwiastków, które znamy ze wzorów Viète''a.'
      - eq: '\frac{x_1 + x_2}{x_1 \cdot x_2} < 1'
        op: 'Podstawiamy $x_1 + x_2 = 2m$ oraz $x_1 \cdot x_2 = m + 2$'
        why: 'Wzory Viète''a: $x_1 + x_2 = -\frac{b}{a} = 2m$ oraz $x_1 x_2 = \frac{c}{a} = m + 2$.'
      - eq: '\frac{2m}{m + 2} < 1'
        op: 'Przenosimy $1$ na lewą stronę – nie mnożymy przez $m + 2$'
        why: 'Znak $m + 2$ zależy od $m$. Mnożąc przez liczbę ujemną, musielibyśmy odwrócić zwrot, a nie wiemy, czy ją mamy. Odejmowanie jest bezpieczne – nie zmienia zwrotu nigdy.'
      - eq: '\frac{2m}{m + 2} - 1 < 0'
        op: 'Zapisujemy $1 = \frac{m + 2}{m + 2}$ i odejmujemy ułamki'
      - eq: '\frac{2m - (m + 2)}{m + 2} < 0'
        op: 'Upraszczamy licznik: $2m - m - 2 = m - 2$'
      - eq: '\frac{m - 2}{m + 2} < 0'
        op: 'Mnożymy obie strony przez $(m + 2)^2$'
        why: 'Kwadrat $(m + 2)^2$ jest dodatni dla $m \neq -2$, więc zwrot się nie zmienia. Iloraz $\frac{m - 2}{m + 2}$ i iloczyn $(m - 2)(m + 2)$ mają zawsze ten sam znak.'
      - eq: '(m - 2)(m + 2) < 0'
        op: 'Odczytujemy znak ze szkicu paraboli'
        why: 'Parabola o ramionach w górę jest ujemna między miejscami zerowymi $-2$ i $2$.'
    final: 'm \in (-2;\; 2)'
result: 'Wszystkie trzy warunki muszą zachodzić naraz, więc bierzemy część wspólną: $\bigl((-\infty;\; -1) \cup (2;\; +\infty)\bigr) \cap (\mathbb{R} \setminus \{-2\}) \cap (-2;\; 2) = (-2;\; -1)$. Warunki zadania są spełnione dokładnie wtedy, gdy $m \in (-2;\; -1)$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Nierówność liniowa z parametrem (wszystkie trzy przypadki)
prompt: 'Rozwiąż nierówność $(m - 3)x \ge m^2 - 9$ w zależności od wartości parametru $m \in \mathbb{R}$.'
hint: 'Rozłóż prawą stronę jako $(m - 3)(m + 3)$ i podziel oś parametru $m$ na trzy rozłączne przypadki: $m > 3$, $m < 3$ (pamiętaj o zmianie znaku nierówności!) oraz $m = 3$.'
idea: 'Prawą stronę rozkładamy: $m^2 - 9 = (m - 3)(m + 3)$. Dzielimy przez współczynnik $m - 3$, a o zwrocie decyduje jego znak: dzielenie przez liczbę dodatnią zachowuje zwrot, przez ujemną – odwraca, a przez zero dzielić nie wolno. Stąd trzy przypadki.'
parts:
  - label: 'Przypadek $m > 3$'
    task: '(m - 3)x \ge (m - 3)(m + 3)'
    steps:
      - eq: '(m - 3)x \ge (m - 3)(m + 3)'
        op: 'Dzielimy obie strony przez $m - 3 > 0$'
        why: 'Dzielenie przez liczbę dodatnią zachowuje kolejność liczb, więc zwrot $\ge$ zostaje.'
    final: 'x \ge m + 3'
  - label: 'Przypadek $m < 3$'
    task: '(m - 3)x \ge (m - 3)(m + 3)'
    steps:
      - eq: '(m - 3)x \ge (m - 3)(m + 3)'
        op: 'Dzielimy obie strony przez $m - 3 < 0$ i odwracamy zwrot'
        why: 'Dzielenie przez liczbę ujemną zamienia liczby na przeciwne, a to odwraca ich kolejność na osi – dlatego $\ge$ zmienia się w $\le$.'
    final: 'x \le m + 3'
  - label: 'Przypadek $m = 3$'
    task: '(3 - 3)x \ge 3^2 - 9'
    steps:
      - eq: '(3 - 3)x \ge 3^2 - 9'
        op: 'Liczymy obie strony'
      - eq: '0 \cdot x \ge 0'
        op: 'Nierówność prawdziwa dla każdego $x$'
        why: 'Zero razy dowolna liczba to $0$, a $0 \ge 0$ jest prawdą.'
    final: 'x \in \mathbb{R}'
result: 'Dla $m > 3$ rozwiązaniem jest $x \in [m + 3;\; +\infty)$; dla $m < 3$ rozwiązaniem jest $x \in (-\infty;\; m + 3]$; dla $m = 3$ rozwiązaniem jest każda liczba rzeczywista ($x \in \mathbb{R}$).'
```

```reveal
title: Zadanie 2 – Kiedy równanie ma dokładnie jedno rozwiązanie?
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $(m - 2)x^2 + 2x - 1 = 0$ ma dokładnie jedno rozwiązanie rzeczywiste.'
hint: 'W poleceniu nie ma słowa „kwadratowe”! Zbadaj osobno przypadek liniowy $m = 2$, a dopiero potem przypadek kwadratowy $m \neq 2$ z warunkiem $\Delta = 0$.'
idea: 'W treści nie ma słowa „kwadratowe”, więc osobno sprawdzamy $m = 2$ – wtedy $x^2$ znika i zostaje równanie liniowe. Dla $m \neq 2$ równanie kwadratowe ma dokładnie jedno rozwiązanie, gdy $\Delta = 0$: oba pierwiastki $\frac{-b \pm \sqrt{\Delta}}{2a}$ zlewają się wtedy w jeden. Przypadki łączymy sumą.'
parts:
  - label: 'Przypadek liniowy: $m = 2$'
    task: '(2 - 2)x^2 + 2x - 1 = 0'
    steps:
      - eq: '2x - 1 = 0'
        op: 'Dodajemy $1$ do obu stron'
      - eq: '2x = 1'
        op: 'Dzielimy obie strony przez $2$'
    final: 'x = \frac{1}{2}'
  - label: 'Przypadek kwadratowy: $m \neq 2$'
    task: '\Delta = 0'
    steps:
      - eq: '\Delta = 2^2 - 4(m - 2)(-1)'
        op: 'Liczymy: $-4(m - 2)(-1) = 4(m - 2)$'
        why: 'Współczynniki to $a = m - 2$, $b = 2$, $c = -1$. Minus razy minus daje plus.'
      - eq: '\Delta = 4 + 4(m - 2)'
        op: 'Wymnażamy: $4(m - 2) = 4m - 8$'
      - eq: '\Delta = 4 + 4m - 8'
        op: 'Łączymy liczby: $4 - 8 = -4$'
      - eq: '\Delta = 4m - 4'
        op: 'Przyrównujemy wyróżnik do zera'
      - eq: '4m - 4 = 0'
        op: 'Dodajemy $4$ do obu stron'
      - eq: '4m = 4'
        op: 'Dzielimy obie strony przez $4$'
    final: 'm = 1'
result: 'Przypadek liniowy daje jedno rozwiązanie $x = \frac{1}{2}$, więc $m = 2$ należy do odpowiedzi. Wartość $m = 1$ spełnia założenie przypadku kwadratowego ($1 \neq 2$). Przypadki łączymy sumą: $m \in \{1,\; 2\}$ – równanie $(m - 2)x^2 + 2x - 1 = 0$ ma dokładnie jedno rozwiązanie dla $m = 1$ lub $m = 2$.'
```

```reveal
title: Zadanie 3 – Nierówność nieostra z ujemnymi ramionami dla każdego x
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których nierówność $(m - 1)x^2 + 2(m - 1)x - 3 \le 0$ jest spełniona dla każdej liczby rzeczywistej $x$.'
hint: 'Zbadaj osobno przypadek $m = 1$. Następnie dla $m \neq 1$ zapisz warunki zapewniające, że parabola leży w całości na osi $OX$ lub pod osią $OX$: ramiona w dół ($a < 0$) oraz $\Delta \le 0$.'
idea: 'Nierówność ma zachodzić dla każdego $x$, czyli wykres lewej strony nie może wystawać ponad oś $OX$. Dla $m = 1$ znika $x^2$ – sprawdzamy to osobno. Dla $m \neq 1$ parabola leży cała na osi lub pod nią tylko wtedy, gdy ramiona idą w dół ($a < 0$) i ma z osią co najwyżej jeden punkt wspólny ($\Delta \le 0$ – znak $\le$ pozwala osi dotknąć).'
parts:
  - label: 'Przypadek liniowy: $m = 1$'
    task: '0 \cdot x^2 + 0 \cdot x - 3 \le 0'
    steps:
      - eq: '-3 \le 0'
        op: 'Nierówność prawdziwa dla każdego $x$'
        why: 'Nie zależy od $x$ i jest prawdziwa, więc wartość $m = 1$ spełnia warunki zadania.'
    final: 'm = 1'
  - label: 'Przypadek kwadratowy: $m \neq 1$'
    task: 'm - 1 < 0 \quad \text{oraz} \quad \Delta \le 0'
    steps:
      - eq: '\Delta = \bigl(2(m - 1)\bigr)^2 - 4(m - 1)(-3)'
        op: 'Liczymy: $\bigl(2(m - 1)\bigr)^2 = 4(m - 1)^2$ oraz $-4(m - 1)(-3) = 12(m - 1)$'
      - eq: '\Delta = 4(m - 1)^2 + 12(m - 1)'
        op: 'Wyłączamy $4(m - 1)$ przed nawias'
        why: 'W nawiasie zostaje $(m - 1) + 3 = m + 2$ – od razu mamy postać iloczynową, bez wymnażania i szukania miejsc zerowych.'
      - eq: '\Delta = 4(m - 1)(m + 2)'
        op: 'Rozwiązujemy $\Delta \le 0$'
        why: 'Względem $m$ to parabola o ramionach w górę i miejscach zerowych $-2$ oraz $1$, więc jest niedodatnia na przedziale $[-2;\; 1]$.'
      - eq: 'm \in [-2;\; 1]'
        op: 'Bierzemy część wspólną z warunkiem $m - 1 < 0$, czyli $m < 1$'
        why: 'Oba warunki muszą zachodzić naraz (spójnik „i”).'
    final: 'm \in (-\infty;\; 1) \cap [-2;\; 1] = [-2;\; 1)'
result: 'Przypadki łączymy sumą: $m \in \{1\} \cup [-2;\; 1) = [-2;\; 1]$. Nierówność jest spełniona dla każdego $x \in \mathbb{R}$ dokładnie wtedy, gdy $m \in [-2;\; 1]$.'
```

## Sprawdź się

```quiz
title: Równania i nierówności z parametrem – test zrozumienia
questions:
  - question: 'Dla jakiej wartości parametru $m$ równanie liniowe $(m - 5)x = m + 1$ NIE ma żadnego rozwiązania?'
    options:
      - text: '$m = -1$'
        feedback: 'Dla $m = -1$ otrzymujemy równanie $-6x = 0$, które ma jedno rozwiązanie $x = 0$.'
      - text: '$m \in \mathbb{R} \setminus \{5\}$'
        feedback: 'Dla każdego $m \neq 5$ możemy podzielić obie strony przez $(m - 5)$ i dostajemy dokładnie jedno rozwiązanie $x = \frac{m + 1}{m - 5}$.'
      - text: 'Dla żadnej wartości parametru $m$.'
        feedback: 'Sprawdź, co dzieje się ze współczynnikiem przy $x$, gdy podstawisz $m = 5$.'
      - text: '$m = 5$'
        correct: true
    explanation: |
      Podstawiamy $m = 5$ (wartość zerującą współczynnik przy zmiennej $x$):

      $$
      (5 - 5)x = 5 + 1
      $$

      $$
      0 \cdot x = 6
      $$

      Otrzymane równanie jest sprzeczne, więc nie ma żadnego rozwiązania.
  - question: 'Dla jakich wartości parametru $m$ równanie $mx^2 + 4x + 2 = 0$ ma dokładnie jedno rozwiązanie rzeczywiste?'
    options:
      - text: 'Tylko dla $m = 2$.'
        feedback: 'Zgubiono przypadek liniowy! Sprawdź, jakie równanie powstaje po podstawieniu $m = 0$.'
      - text: 'Dla $m = 0$ lub $m = 2$.'
        correct: true
      - text: 'Tylko dla $m = 0$.'
        feedback: 'Dla $m \neq 0$ równanie jest kwadratowe i ma jeszcze jedno rozwiązanie podwójne wtedy, gdy $\Delta = 0$.'
      - text: 'Dla każdego $m \in (-\infty;\; 2]$.'
        feedback: 'Dla $m < 2$ (poza $m = 0$) wyróżnik $16 - 8m$ jest dodatni, więc równanie ma dwa różne rozwiązania, a nie jedno.'
    explanation: |
      Sprawdzamy dwa rozłączne przypadki.

      Przypadek 1 ($m = 0$, równanie liniowe):

      $$
      4x + 2 = 0
      $$

      $$
      4x = -2
      $$

      $$
      x = -\frac{1}{2}
      $$

      Równanie ma dokładnie jedno rozwiązanie.

      Przypadek 2 ($m \neq 0$, równanie kwadratowe): wymagamy $\Delta = 0$.

      $$
      \Delta = 16 - 8m
      $$

      $$
      16 - 8m = 0
      $$

      $$
      8m = 16
      $$

      $$
      m = 2
      $$

      Po połączeniu obu przypadków dostajemy $m \in \{0,\; 2\}$.
  - question: 'Który zestaw warunków jest konieczny i wystarczający, aby nierówność kwadratowa $ax^2 + bx + c < 0$ ($a \neq 0$) była spełniona dla każdego $x \in \mathbb{R}$?'
    options:
      - text: '$a > 0$ oraz $\Delta < 0$'
        feedback: 'Gdy $a > 0$ i $\Delta < 0$, cała parabola leży nad osią $OX$, więc wartości są zawsze dodatnie, a nie ujemne.'
      - text: '$a < 0$ oraz $\Delta > 0$'
        feedback: 'Przy $\Delta > 0$ parabola przecina oś $OX$ w dwóch punktach, więc jej wierzchołek wystaje nad oś $OX$ (tam wartości są dodatnie).'
      - text: '$a < 0$ oraz $\Delta < 0$'
        correct: true
      - text: '$a < 0$ oraz $\Delta \le 0$'
        feedback: 'Przy $\Delta = 0$ parabola dotyka osi $OX$ w jednym punkcie $x_0$, gdzie zachodzi $f(x_0) = 0$, a ostra nierówność $0 < 0$ jest fałszywa!'
    explanation: 'Aby wykres paraboli leżał w całości ściśle pod osią $OX$, jej ramiona muszą być skierowane w dół ($a < 0$), a równanie $ax^2 + bx + c = 0$ nie może mieć żadnych rozwiązań rzeczywistych ($\Delta < 0$).'
  - question: 'Rozwiązując zadanie z parametrem, podzielono analizę na Przypadek 1 ($a(m) = 0$) oraz Przypadek 2 ($a(m) \neq 0$, w którym jednocześnie muszą zachodzić dwa warunki: $a(m) > 0$ oraz $\Delta < 0$). Jakich operacji na zbiorach należy użyć?'
    options:
      - text: 'Części wspólnej ($\cap$) wewnątrz Przypadku 2 oraz sumy ($\cup$) przy łączeniu wyników Przypadku 1 i Przypadku 2.'
        correct: true
      - text: 'Sumy ($\cup$) wewnątrz Przypadku 2 oraz części wspólnej ($\cap$) przy łączeniu obu przypadków.'
        feedback: 'Część wspólna rozłącznych przypadków ($a = 0$ oraz $a \neq 0$) byłaby zawsze zbiorem pustym!'
      - text: 'Wyłącznie części wspólnej ($\cap$) wszystkich otrzymanych przedziałów.'
        feedback: 'Przypadek 1 ($a = 0$) i Przypadek 2 ($a \neq 0$) wzajemnie się wykluczają – ich część wspólna jest zawsze pusta.'
      - text: 'Wyłącznie sumy ($\cup$) wszystkich otrzymanych przedziałów.'
        feedback: 'Wewnątrz Przypadku 2 warunki $a(m) > 0$ i $\Delta < 0$ muszą być spełnione naraz, więc nie wolno ich sumować.'
    explanation: 'Warunki stawiane jednocześnie wewnątrz jednego przypadku łączymy spójnikiem „i”, czyli bierzemy ich część wspólną ($\cap$). Natomiast osobne, wzajemnie wykluczające się przypadki łączymy spójnikiem „lub”, czyli bierzemy ich sumę ($\cup$).'
```

## Podsumowanie

- **Parametr $m$** steruje współczynnikami równania lub nierówności: każda konkretna wartość $m$ generuje osobne równanie z niewiadomą $x$.
- W **równaniu liniowym** $A(m)x = B(m)$ zawsze rozdzielaj przypadek $A(m) \neq 0$ (jedno rozwiązanie) od miejsc zerowych $A(m) = 0$ (równanie tożsamościowe lub sprzeczne), a w **nierówności liniowej** rozdzielaj dodatkowo znaki $A(m) > 0$ i $A(m) < 0$.
- W równaniu i nierówności **stopnia co najwyżej drugiego**, gdy parametr występuje przy $x^2$, **zawsze zaczynaj od przypadku liniowego $a(m) = 0$**, zanim sięgniesz po wyróżnik $\Delta$.
- Nierówność kwadratowa zachodzi dla **każdego $x \in \mathbb{R}$**, gdy ramiona paraboli kierują się w odpowiednią stronę ($a > 0$ dla $> 0, \ge 0$; $a < 0$ dla $< 0, \le 0$), a wyróżnik spełnia $\Delta < 0$ (nierówność ostra) lub $\Delta \le 0$ (nierówność nieostra). Pamiętaj też o osobnym sprawdzeniu przypadku $a(m) = 0$.
- Zapamiętaj logikę zbiorów: **część wspólna ($\cap$)** dla warunków spełnianych jednocześnie wewnątrz jednego przypadku, **suma ($\cup$)** przy łączeniu wyników osobnych przypadków.
