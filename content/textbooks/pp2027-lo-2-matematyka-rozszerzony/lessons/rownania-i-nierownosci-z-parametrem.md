---
title: "Równania i nierówności z parametrem: wszystkie przypadki bez jednego przeoczenia"
requirements: ["II.4"]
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

W zwykłym równaniu masz jedną literę $x$ – **niewiadomą**, której szukasz. Gdy w równaniu pojawia się druga litera, najczęściej $m$ (albo $k$, $p$), pełni ona zupełnie inną rolę. Litera $m$ jest **parametrem**, czyli pokrętłem sterującym współczynnikami równania. Każde ustawienie pokrętła $m$ na konkretną liczbę rzeczywistą tworzy osobne równanie z niewiadomą $x$.

Przekonaj się o tej zależności na prostym przykładzie:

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
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań liniowych i kwadratowych
  - label: Własności paraboli
    text: 'Kierunek ramion paraboli $y = ax^2 + bx + c$ zależy wyłącznie od znaku współczynnika $a$ (w górę dla $a > 0$, w dół dla $a < 0$), a liczba punktów wspólnych z osią $OX$ zależy od znaku wyróżnika $\Delta$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Przypadki szczególne nierówności
    text: 'Nierówność kwadratowa jest spełniona dla każdego $x \in \mathbb{R}$ tylko wtedy, gdy cała parabola leży po odpowiedniej stronie osi $OX$ – czyli gdy jej ramiona kierują się w tę stronę, a wyróżnik nie pozwala paraboli przebić osi $OX$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Wróć do nierówności kwadratowych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W zadaniach z parametrem współczynniki $a$, $b$, $c$ zależą od $m$. Dlatego musimy systematycznie rozważać wszystkie możliwe warianty położenia prostej i paraboli dla kolejnych przedziałów wartości parametru $m$.'
```

## Równania i nierówności liniowe z parametrem – podział osi parametru

Każde równanie liniowe z parametrem porządkujemy tak, aby wyrazy z niewiadomą $x$ stały po lewej stronie, a wyrazy bez niewiadomej $x$ po prawej stronie:

$$
A(m) \cdot x = B(m)
$$

Rozważamy wtedy dokładnie **dwa główne przypadki** – osobno sprawdzamy, kiedy współczynnik $A(m)$ jest różny od zera, a osobno wszystkie konkretne liczby $m$, dla których $A(m) = 0$:
1. Gdy $A(m) \neq 0$, dzielimy obie strony przez $A(m)$ i dostajemy równanie **oznaczone** (jedno rozwiązanie $x = \frac{B(m)}{A(m)}$).
2. Gdy $A(m) = 0$, podstawiamy każdą taką wartość $m$ bezpośrednio do równania i sprawdzamy prawą stronę $B(m)$:
   - jeśli $B(m) = 0$, otrzymujemy $0 \cdot x = 0$ – równanie **tożsamościowe** ($x \in \mathbb{R}$),
   - jeśli $B(m) \neq 0$, otrzymujemy $0 \cdot x = B(m)$ – równanie **sprzeczne** ($x \in \emptyset$).

W **nierówności liniowej** $A(m) \cdot x > B(m)$ dochodzi jeszcze jeden obowiązkowy podział: ponieważ dzielenie przez liczbę ujemną odwraca znak nierówności, dzielimy oś parametru na **trzy** obszary: $A(m) > 0$ (znak bez zmian), $A(m) < 0$ (znak odwrócony) oraz $A(m) = 0$ (bezpośrednie podstawienie wartości $m$).

```derivation
title: Pełna dyskusja rozwiązań równania liniowego z parametrem
intro: 'Wyznacz liczbę rozwiązań oraz rozwiązania równania $(m^2 - 4)x = m - 2$ w zależności od wartości parametru $m \in \mathbb{R}$.'
steps:
  - label: Krok 1 – Wyznaczenie miejsc zerowych współczynnika przy x
    text: 'Równanie ma postać $A(m) \cdot x = B(m)$, gdzie $A(m) = m^2 - 4$ oraz $B(m) = m - 2$. Sprawdzamy, kiedy $A(m) = 0$.'
    eq: '(m - 2)(m + 2) = 0'
    note: 'Współczynnik przy niewiadomej $x$ zeruje się dla $m = -2$ oraz $m = 2$.'
    op: 'Rozważamy Przypadek 1: $m \in \mathbb{R} \setminus \{-2,\; 2\}$ (wtedy $m^2 - 4 \neq 0$)'
    why: 'Dla każdej wartości parametru różnej od $-2$ i $2$ współczynnik przy $x$ jest niezerowy, więc wolno bezpiecznie podzielić obie strony równania przez $(m^2 - 4)$.'
  - label: Krok 2 – Przypadek 1 (równanie oznaczone)
    eq: 'x = \frac{m - 2}{(m - 2)(m + 2)}'
    op: 'Skracamy licznik i mianownik przez wspólny czynnik $(m - 2)$'
    why: 'W Przypadku 1 obowiązuje założenie $m \neq 2$, więc czynnik $(m - 2)$ jest różny od zera i wolno przez niego skrócić ułamek.'
  - label: Krok 3 – Uproszczone rozwiązanie w Przypadku 1
    eq: 'x = \frac{1}{m + 2}'
    op: 'Sprawdzamy Przypadek 2: podstawiamy $m = 2$ do wyjściowego równania'
    why: 'Dla $m = 2$ współczynnik przy $x$ zeruje się, więc nie wolno korzystać ze wzoru z Przypadku 1 – badamy równanie bezpośrednio.'
  - label: Krok 4 – Przypadek 2 (m = 2)
    text: 'Po podstawieniu $m = 2$ do równania $(m^2 - 4)x = m - 2$ obie strony zerują się jednocześnie.'
    eq: '0 \cdot x = 0'
    note: 'Równanie jest tożsamościowe: jego rozwiązaniem jest każda liczba rzeczywista ($x \in \mathbb{R}$).'
    op: 'Sprawdzamy Przypadek 3: podstawiamy $m = -2$ do wyjściowego równania'
    why: 'Dla $m = -2$ współczynnik przy $x$ także się zeruje, więc ta wartość parametru również wymaga osobnego sprawdzenia.'
  - label: Krok 5 – Przypadek 3 (m = -2)
    text: 'Po podstawieniu $m = -2$ lewa strona daje $0 \cdot x$, a prawa strona wynosi $-2 - 2 = -4$.'
    eq: '0 \cdot x = -4'
    note: 'Równanie jest sprzeczne: nie ma żadnego rozwiązania ($x \in \emptyset$).'
result: 'Dla $m \in \mathbb{R} \setminus \{-2,\; 2\}$ równanie ma dokładnie jedno rozwiązanie $x = \frac{1}{m + 2}$; dla $m = 2$ ma nieskończenie wiele rozwiązań ($x \in \mathbb{R}$); dla $m = -2$ nie ma rozwiązań ($x \in \emptyset$).'
```

## Najczęstsza pułapka: przypadek liniowy w równaniu stopnia co najwyżej drugiego

Spójrz na równanie:

$$
(m - 1)x^2 + 2x + 1 = 0
$$

Gdyby polecenie brzmiało: „Wyznacz wszystkie wartości parametru $m$, dla których to równanie ma **dokładnie jedno** rozwiązanie”, wielu uczniów policzyłoby od razu wyróżnik $\Delta = 8 - 4m$ (z wyrażenia $2^2 - 4(m - 1)$) i z warunku $\Delta = 0$ podało wyłącznie odpowiedź $m = 2$.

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

Sprawdź jednak, co się dzieje, gdy pokrętło $m$ ustawisz na $m = 1$! Wyrażenie przy $x^2$ znika i zostaje równanie liniowe:

$$
\begin{aligned}
0 \cdot x^2 + 2x + 1 &= 0 \\
2x &= -1 \\
x &= -\frac{1}{2}
\end{aligned}
$$

Dla $m = 1$ równanie **również ma dokładnie jedno rozwiązanie**! Wyróżnik $\Delta$ nie mógł tego wykryć, ponieważ wzory z $\Delta$ dotyczą wyłącznie równań kwadratowych ($a \neq 0$). Dla $m = 1$ równanie przestało być kwadratowe i stało się liniowe.

```callout
kind: uwaga
title: Czytaj jedno słowo w treści zadania – „równanie” czy „równanie kwadratowe”?
text: |
  - Jeśli w poleceniu napisano po prostu **„równanie”** lub **„nierówność”** (albo „równanie stopnia co najwyżej drugiego”), a parametr $m$ stoi przy $x^2$, **ZAWSZE sprawdź przypadek liniowy $a(m) = 0$ jako osobny krok!**
  - Jeśli w poleceniu wyraźnie napisano **„równanie kwadratowe”** (albo pytamy o „dwa różne pierwiastki”), to już z definicji równania kwadratowego nakładamy na starcie warunek **$a(m) \neq 0$**.
```

Zobacz pełną analizę liczby rozwiązań równania, w którym wartość zerująca $a(m)$ leży dokładnie w środku przedziału dodatniej delty – pominięcie tego przypadku zepsułoby aż dwie odpowiedzi!

```derivation
title: Liczba rozwiązań równania w zależności od parametru
intro: 'Wyznacz liczbę rozwiązań rzeczywistych równania $(m - 1)x^2 + 2x + m - 1 = 0$ w zależności od wartości parametru $m \in \mathbb{R}$.'
steps:
  - label: Krok 1 – Przypadek liniowy (m = 1)
    text: 'Współczynniki równania wynoszą $a = m - 1$, $b = 2$ oraz $c = m - 1$. Najpierw sprawdzamy $a = 0$, czyli podstawiamy $m = 1$.'
    eq: '2x = 0'
    note: 'Otrzymujemy dokładnie jedno rozwiązanie $x = 0$, więc dla $m = 1$ równanie ma $1$ rozwiązanie.'
    op: 'Przechodzimy do Przypadku 2 (równanie kwadratowe): $m \neq 1$ i zapisujemy wyróżnik $\Delta$'
    why: 'Dla każdego $m \neq 1$ współczynnik przy $x^2$ jest niezerowy, więc o liczbie rozwiązań rozstrzyga znak wyróżnika $\Delta$.'
  - label: Krok 2 – Wyróżnik dla m różnego od 1
    eq: '\Delta = 4 - 4(m - 1)^2'
    op: 'Wyłączamy $4$ przed nawias i stosujemy wzór na różnicę kwadratów do $1 - (m - 1)^2$'
    why: 'Zapis $4\bigl(1 - (m - 1)^2\bigr)$ ze wzorem $A^2 - B^2 = (A - B)(A + B)$ rozkłada wyróżnik bezpośrednio na czynniki liniowe bez ryzyka pomyłki przy wymnażaniu.'
  - label: Krok 3 – Zastosowanie różnicy kwadratów
    eq: '\Delta = 4\bigl(1 - (m - 1)\bigr)\bigl(1 + (m - 1)\bigr)'
    op: 'Opuszczamy wewnętrzne nawiasy i upraszczamy oba czynniki'
    why: 'W pierwszym nawiasie mamy $1 - m + 1 = 2 - m$, a w drugim $1 + m - 1 = m$.'
  - label: Krok 4 – Postać iloczynowa wyróżnika
    eq: '\Delta = 4m(2 - m)'
    op: 'Szkicujemy parabolę funkcji $\Delta(m) = -4m^2 + 8m$ o ramionach skierowanych w dół'
    why: 'Miejscami zerowymi wyróżnika są $m = 0$ oraz $m = 2$, a współczynnik przy $m^2$ jest ujemny ($-4 < 0$). Znak delty odczytamy z jednego szkicu, pamiętając o wyłączeniu $m = 1$ z przypadku kwadratowego.'
  - label: Krok 5 – Podział przypadku kwadratowego (z wyłączeniem m = 1)
    eq: '\begin{aligned} \Delta > 0 &\iff m \in (0;\; 1) \cup (1;\; 2) \quad \text{(dwa rozwiązania)} \\ \Delta = 0 &\iff m = 0 \;\text{ lub }\; m = 2 \quad \text{(jedno rozwiązanie)} \\ \Delta < 0 &\iff m \in (-\infty;\; 0) \cup (2;\; +\infty) \quad \text{(brak rozwiązań)} \end{aligned}'
    op: 'Łączymy (sumujemy) wyniki z Przypadku 1 ($m = 1$) oraz z Przypadku 2 ($m \neq 1$)'
    why: 'Każda liczba rzeczywista $m$ należy do dokładnie jednego z dwóch rozważanych przypadków, więc zbieramy razem wszystkie wartości $m$ dające tę samą liczbę rozwiązań.'
result: 'Równanie ma $0$ rozwiązań dla $m \in (-\infty;\; 0) \cup (2;\; +\infty)$, dokładnie $1$ rozwiązanie dla $m \in \{0,\; 1,\; 2\}$ oraz $2$ rozwiązania dla $m \in (0;\; 1) \cup (1;\; 2)$.'
```

## Nierówności z parametrem spełnione dla każdego x rzeczywistego

Bardzo częstym zadaniem jest pytanie: „Dla jakich wartości parametru $m$ dana nierówność jest spełniona przez **każdą** liczbę rzeczywistą $x \in \mathbb{R}$?”. Zamiast zgadywać, wyobraź sobie wykres lewej strony nierówności względem osi $OX$.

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

Jeśli $a(m) \neq 0$, lewa strona opisuje parabolę. Aby wykres tej paraboli w całości znajdował się **ściśle nad** osią $OX$ (dla nierówności $> 0$), muszą być spełnione jednocześnie dwa warunki geometryczne:
1. Ramiona paraboli muszą być skierowane **w górę** ($a(m) > 0$) – parabola z ramionami skierowanymi w dół zawsze spada poniżej osi $OX$.
2. Parabola nie może ani przecinać, ani dotykać osi $OX$, więc nie może mieć miejsc zerowych ($\Delta < 0$).

Gdy w nierówności stoi znak nieostry $\ge 0$, parabola może w jednym punkcie dotknąć osi $OX$ – wtedy warunek łagodnieje do $\Delta \le 0$.

| Nierówność ma zachodzić dla każdego $x \in \mathbb{R}$ | Warunki w przypadku kwadratowym ($a \neq 0$) | Co sprawdzasz osobno dla $a(m) = 0$? |
| :--- | :--- | :--- |
| $ax^2 + bx + c > 0$ | $a > 0 \;\text{ oraz }\; \Delta < 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $4 > 0$)? Jeśli zostaje $bx + c > 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c \ge 0$ | $a > 0 \;\text{ oraz }\; \Delta \le 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $0 \ge 0$)? Jeśli zostaje $bx + c \ge 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c < 0$ | $a < 0 \;\text{ oraz }\; \Delta < 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $-3 < 0$)? Jeśli zostaje $bx + c < 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |
| $ax^2 + bx + c \le 0$ | $a < 0 \;\text{ oraz }\; \Delta \le 0$ | Czy znika też wyraz z $x$ i zostaje prawdziwa nierówność stała (np. $-3 \le 0$)? Jeśli zostaje $bx + c \le 0$ ($b \neq 0$), to nie zachodzi dla każdego $x \in \mathbb{R}$. |

Zobacz na konkretnym przykładzie, jak przypadek liniowy $a(m) = 0$ domyka przedział odpowiedzi!

```derivation
title: Nierówność z parametrem spełniona dla każdej liczby rzeczywistej
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których nierówność $mx^2 - 2mx + 4 > 0$ jest spełniona dla każdego $x \in \mathbb{R}$.'
steps:
  - label: Krok 1 – Przypadek liniowy (m = 0)
    text: 'Sprawdzamy najpierw wartość parametru zerującą współczynnik przy $x^2$, czyli podstawiamy $m = 0$ do nierówności.'
    eq: '4 > 0'
    note: 'Nierówność $4 > 0$ jest prawdziwa dla każdego $x \in \mathbb{R}$, więc liczba $m = 0$ spełnia warunki zadania!'
    op: 'Rozważamy Przypadek 2 (nierówność kwadratowa): $m \neq 0$'
    why: 'Dla $m \neq 0$ lewa strona jest funkcją kwadratową. Aby jej wykres leżał w całości ściśle nad osią $OX$, ramiona paraboli muszą iść w górę ($a > 0$), a wyróżnik musi być ujemny ($\Delta < 0$).'
  - label: Krok 2 – Warunki w przypadku kwadratowym
    eq: 'm > 0 \quad \text{oraz} \quad \Delta < 0'
    op: 'Obliczamy wyróżnik $\Delta$ dla współczynników $a = m$, $b = -2m$, $c = 4$'
    why: 'Podstawienie do wzoru $\Delta = (-2m)^2 - 4 \cdot m \cdot 4$ pozwala sprowadzić warunek na wyróżnik do nierówności kwadratowej względem $m$.'
  - label: Krok 3 – Wyrażenie na wyróżnik
    eq: '\Delta = 4m^2 - 16m'
    op: 'Wyłączamy $4m$ przed nawias i zapisujemy warunek $\Delta < 0$'
    why: 'Postać iloczynowa ujawnia miejsca zerowe $m = 0$ i $m = 4$.'
  - label: Krok 4 – Rozwiązanie nierówności dla wyróżnika
    eq: '4m(m - 4) < 0'
    note: 'Parabola o ramionach w górę leży pod osią pomiędzy swoimi miejscami zerowymi, więc $m \in (0;\; 4)$.'
    op: 'Bierzemy część wspólną warunków $m > 0$ oraz $m \in (0;\; 4)$, a potem sumujemy z Przypadkiem 1 ($m = 0$)'
    why: 'Warunki wewnątrz Przypadku 2 łączymy częścią wspólną ($\cap$), a Przypadek 1 i Przypadek 2 łączymy sumą ($\cup$).'
  - label: Krok 5 – Ostateczna odpowiedź
    eq: 'm \in \{0\} \cup (0;\; 4) = [0;\; 4)'
result: 'Nierówność $mx^2 - 2mx + 4 > 0$ jest prawdziwa dla każdego $x \in \mathbb{R}$ wtedy i tylko wtedy, gdy $m \in [0;\; 4)$.'
```

## Warunki narzucone na rozwiązania – logika spójników „i” oraz „lub”

W rozbudowanych zadaniach z parametrem łączymy warunek na liczbę pierwiastków ($\Delta > 0$) z dodatkowym warunkiem algebraicznym na te pierwiastki (na przykład na ich znaki, sumę kwadratów albo sumę odwrotności). Kluczem do bezbłędnego finału jest odróżnianie dwóch operacji na zbiorach.

```recap
title: Zanim połączysz kilka warunków – przypomnij sobie działania na przedziałach
prompt: Wielowarunkowe zadania z parametrem kończą się zawsze rysunkiem przedziałów na osi liczbowej.
tabs:
  - label: Część wspólna i suma
    text: 'Część wspólna $A \cap B$ oznacza spójnik „i” (oba warunki muszą zachodzić naraz). Suma $A \cup B$ oznacza spójnik „lub” (wystarczy spełnienie co najmniej jednego z osobnych przypadków).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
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

Prześledź przykład, w którym spotykają się wszystkie umiejętności z całego działu: wyróżnik, dziedzina, wzory Viète'a oraz nierówność wymierna względem parametru $m$.

```derivation
title: Parametr z warunkiem na sumę odwrotności pierwiastków
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - 2mx + m + 2 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1$ i $x_2$ (różne od zera) spełniające nierówność $\frac{1}{x_1} + \frac{1}{x_2} < 1$.'
steps:
  - label: Krok 1 – Wypisanie kompletu warunków
    text: 'Współczynnik przy $x^2$ wynosi $a = 1 \neq 0$, więc równanie jest zawsze kwadratowe. Pozostałe współczynniki to $b = -2m$ i $c = m + 2$. Wymagamy trzech warunków naraz.'
    eq: '\Delta > 0 \quad \text{oraz} \quad x_1 \cdot x_2 \neq 0 \quad \text{oraz} \quad \frac{1}{x_1} + \frac{1}{x_2} < 1'
    op: 'Obliczamy wyróżnik $\Delta = (-2m)^2 - 4(m + 2)$ i zapisujemy warunek $\Delta > 0$'
    why: 'Wyróżnik musi być ściśle dodatni, aby istniały dwa różne pierwiastki rzeczywiste.'
  - label: Krok 2 – Rozwinięcie warunku na wyróżnik delta
    eq: '4m^2 - 4m - 8 > 0'
    op: 'Wyłączamy $4$ przed nawias i rozkładamy trójmian $m^2 - m - 2$ na czynniki liniowe'
    why: 'Dla trójmianu $m^2 - m - 2$ wyróżnik wynosi $1 + 8 = 9$, więc pierwiastkami są $-1$ oraz $2$.'
  - label: Krok 3 – Postać iloczynowa warunku na wyróżnik
    eq: '4(m - 2)(m + 1) > 0'
    note: 'Z wykresu paraboli o ramionach skierowanych w górę otrzymujemy pierwszy warunek: $m \in (-\infty;\; -1) \cup (2;\; +\infty)$.'
    op: 'Sprawdzamy drugi warunek: żaden z pierwiastków nie może być zerem ($x_1 \cdot x_2 \neq 0$)'
    why: 'Liczby $x_1$ i $x_2$ stoją w mianownikach ułamków $\frac{1}{x_1}$ oraz $\frac{1}{x_2}$, więc ich iloczyn $x_1 \cdot x_2 = m + 2$ musi być niezerowy.'
  - label: Krok 4 – Dziedzina warunku z odwrotnościami
    eq: 'm \neq -2'
    op: 'Sprowadzamy trzeci warunek do wspólnego mianownika i podstawiamy wzory Viète''a ($x_1 + x_2 = 2m$, $x_1 \cdot x_2 = m + 2$)'
    why: 'Dzięki temu nierówność $\frac{x_1 + x_2}{x_1 \cdot x_2} < 1$ zależy wyłącznie od parametru $m$.'
  - label: Krok 5 – Nierówność wymierna względem parametru m
    eq: '\frac{2m}{m + 2} < 1'
    op: 'Przenosimy $1$ na lewą stronę i sprowadzamy do wspólnego mianownika $m + 2$'
    why: 'Nie wolno mnożyć obu stron przez $m + 2$, bo znak wyrażenia $m + 2$ zależy od parametru $m$.'
  - label: Krok 6 – Jeden ułamek po lewej stronie
    eq: '\frac{m - 2}{m + 2} < 0'
    note: 'Licznik powstał z uproszczenia różnicy $2m - (m + 2)$.'
    op: 'Zamieniamy nierówność wymierną na równoważną nierówność wielomianową (dla $m \neq -2$)'
    why: 'Mnożymy obie strony przez $(m + 2)^2 > 0$, ponieważ znak ilorazu jest identyczny ze znakiem iloczynu.'
  - label: Krok 7 – Równoważna nierówność iloczynowa
    eq: '(m - 2)(m + 2) < 0'
    note: 'Parabola o ramionach w górę leży pod osią pomiędzy miejscami zerowymi $-2$ oraz $2$, więc trzeci warunek daje przedział $m \in (-2;\; 2)$.'
    op: 'Wyznaczamy część wspólną wszystkich trzech warunków'
    why: 'Wszystkie trzy warunki muszą być spełnione jednocześnie (spójnik „oraz”).'
  - label: Krok 8 – Część wspólna wszystkich trzech warunków
    eq: '\bigl((-\infty;\; -1) \cup (2;\; +\infty)\bigr) \cap (\mathbb{R} \setminus \{-2\}) \cap (-2;\; 2) = (-2;\; -1)'
result: 'Wszystkie warunki zadania są spełnione dokładnie wtedy, gdy $m \in (-2;\; -1)$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Nierówność liniowa z parametrem (wszystkie trzy przypadki)
prompt: 'Rozwiąż nierówność $(m - 3)x \ge m^2 - 9$ w zależności od wartości parametru $m \in \mathbb{R}$.'
hint: 'Rozłóż prawą stronę jako $(m - 3)(m + 3)$ i podziel oś parametru $m$ na trzy rozłączne przypadki: $m > 3$, $m < 3$ (pamiętaj o zmianie znaku nierówności!) oraz $m = 3$.'
steps:
  - label: Krok 1 – Rozkład prawej strony
    eq: '(m - 3)x \ge (m - 3)(m + 3)'
    op: 'Rozważamy Przypadek 1: współczynnik przy $x$ jest dodatni ($m - 3 > 0$, czyli $m > 3$)'
    why: 'Dzielenie nierówności przez liczbę dodatnią $(m - 3)$ nie zmienia zwrotu nierówności i pozwala skrócić czynnik $(m - 3)$ po prawej stronie.'
  - label: Krok 2 – Przypadek 1 (m > 3)
    eq: 'x \ge m + 3'
    note: 'Zbiór rozwiązań w Przypadku 1 to $x \in [m + 3;\; +\infty)$.'
    op: 'Rozważamy Przypadek 2: współczynnik przy $x$ jest ujemny ($m - 3 < 0$, czyli $m < 3$)'
    why: 'Dzielenie nierówności przez liczbę ujemną $(m - 3)$ wymaga odwrócenia znaku $\ge$ na $\le$.'
  - label: Krok 3 – Przypadek 2 (m < 3)
    eq: 'x \le m + 3'
    note: 'Zbiór rozwiązań w Przypadku 2 to $x \in (-\infty;\; m + 3]$.'
    op: 'Rozważamy Przypadek 3: współczynnik przy $x$ jest równy zero ($m = 3$)'
    why: 'Dla $m = 3$ nie wolno dzielić przez $(m - 3)$, więc podstawiamy $m = 3$ bezpośrednio do nierówności.'
  - label: Krok 4 – Przypadek 3 (m = 3)
    eq: '0 \cdot x \ge 0'
    note: 'Nierówność jest prawdziwa dla każdej liczby rzeczywistej, więc $x \in \mathbb{R}$.'
result: 'Dla $m > 3$ rozwiązaniem jest $x \in [m + 3;\; +\infty)$; dla $m < 3$ rozwiązaniem jest $x \in (-\infty;\; m + 3]$; dla $m = 3$ rozwiązaniem jest każda liczba rzeczywista ($x \in \mathbb{R}$).'
```

```reveal
title: Zadanie 2 – Kiedy równanie ma dokładnie jedno rozwiązanie?
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $(m - 2)x^2 + 2x - 1 = 0$ ma dokładnie jedno rozwiązanie rzeczywiste.'
hint: 'W poleceniu nie ma słowa „kwadratowe”! Zbadaj osobno przypadek liniowy $m = 2$, a dopiero potem przypadek kwadratowy $m \neq 2$ z warunkiem $\Delta = 0$.'
steps:
  - label: Krok 1 – Przypadek liniowy (m = 2)
    text: 'Podstawiamy wartość $m = 2$, która zeruje współczynnik przy $x^2$.'
    eq: '2x - 1 = 0'
    note: 'Równanie liniowe daje dokładnie jedno rozwiązanie $x = \frac{1}{2}$, więc $m = 2$ należy do odpowiedzi.'
    op: 'Rozważamy Przypadek 2 (równanie kwadratowe): $m \neq 2$ i obliczamy wyróżnik $\Delta$'
    why: 'Równanie kwadratowe ma dokładnie jedno rozwiązanie rzeczywiste wtedy i tylko wtedy, gdy jego wyróżnik wynosi zero.'
  - label: Krok 2 – Wyróżnik dla m różnego od 2
    eq: '\Delta = 4 + 4(m - 2)'
    op: 'Wymnażamy $4(m - 2) = 4m - 8$ i upraszczamy wyrazy liczbowe'
    why: 'Po wykonaniu działania $4 + 4m - 8$ otrzymujemy prostą funkcję liniową parametru $m$.'
  - label: Krok 3 – Uproszczony wzór na wyróżnik
    eq: '\Delta = 4m - 4'
    op: 'Przyrównujemy wyróżnik do zera'
    why: 'Szukamy wartości parametru dającej pierwiastek podwójny w przypadku kwadratowym.'
  - label: Krok 4 – Warunek delta równe zero
    eq: '4m - 4 = 0'
    op: 'Dodajemy $4$ do obu stron i dzielimy przez $4$'
    why: 'Wyznaczamy wartość $m$ spełniającą warunek $\Delta = 0$ w Przypadku 2.'
  - label: Krok 5 – Rozwiązanie w przypadku kwadratowym
    eq: 'm = 1'
    note: 'Liczba $m = 1$ spełnia założenie przypadku kwadratowego ($1 \neq 2$).'
    op: 'Łączymy wynik z Przypadku 1 ($m = 2$) oraz z Przypadku 2 ($m = 1$)'
    why: 'Oba rozłączne przypadki łączymy sumą zbiorów.'
  - label: Krok 6 – Zbiór wszystkich szukanych wartości parametru
    eq: 'm \in \{1,\; 2\}'
result: 'Równanie $(m - 2)x^2 + 2x - 1 = 0$ ma dokładnie jedno rozwiązanie dla $m = 1$ lub $m = 2$.'
```

```reveal
title: Zadanie 3 – Nierówność nieostra z ujemnymi ramionami dla każdego x
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których nierówność $(m - 1)x^2 + 2(m - 1)x - 3 \le 0$ jest spełniona dla każdej liczby rzeczywistej $x$.'
hint: 'Zbadaj osobno przypadek $m = 1$. Następnie dla $m \neq 1$ zapisz warunki zapewniające, że parabola leży w całości na osi $OX$ lub pod osią $OX$: ramiona w dół ($a < 0$) oraz $\Delta \le 0$.'
steps:
  - label: Krok 1 – Przypadek liniowy (m = 1)
    text: 'Podstawiamy $m = 1$ (miejsce zerowe współczynnika $a = m - 1$) do wyjściowej nierówności.'
    eq: '-3 \le 0'
    note: 'Nierówność $-3 \le 0$ jest prawdziwa dla każdego $x \in \mathbb{R}$, zatem $m = 1$ spełnia warunki zadania.'
    op: 'Przechodzimy do Przypadku 2 (nierówność kwadratowa): $m \neq 1$'
    why: 'Aby parabola nie wystawała ponad oś $OX$, jej ramiona muszą być skierowane w dół ($a < 0$), a wyróżnik musi być niedodatni ($\Delta \le 0$, bo znak $\le$ pozwala na dotknięcie osi $OX$).'
  - label: Krok 2 – Warunek na kierunek ramion
    eq: 'm - 1 < 0'
    note: 'Otrzymujemy warunek $m < 1$.'
    op: 'Obliczamy wyróżnik $\Delta$ dla $a = m - 1$, $b = 2(m - 1)$ oraz $c = -3$'
    why: 'Podstawiamy współczynniki do wzoru $\Delta = \bigl(2(m - 1)\bigr)^2 - 4(m - 1)(-3)$.'
  - label: Krok 3 – Zapis wyróżnika
    eq: '\Delta = 4(m - 1)^2 + 12(m - 1)'
    op: 'Wyłączamy wspólny czynnik $4(m - 1)$ przed nawias'
    why: 'W drugim nawiasie zostaje $(m - 1) + 3$, czyli $m + 2$, dzięki czemu nie trzeba rozwijać nawiasów i ponownie szukać miejsc zerowych.'
  - label: Krok 4 – Wyróżnik w postaci iloczynowej
    eq: '\Delta = 4(m - 1)(m + 2)'
    op: 'Rozwiązujemy nierówność $\Delta \le 0$, czyli $4(m - 1)(m + 2) \le 0$'
    why: 'Parabola względem zmiennej $m$ ma ramiona skierowane w górę i miejsca zerowe $-2$ oraz $1$, więc wartości niedodatnie przyjmuje na przedziale $[-2;\; 1]$.'
  - label: Krok 5 – Część wspólna w Przypadku 2
    eq: 'm \in (-\infty;\; 1) \cap [-2;\; 1] = [-2;\; 1)'
    op: 'Sumujemy wynik z Przypadku 1 ($m = 1$) oraz z Przypadku 2 ($m \in [-2;\; 1)$)'
    why: 'Osobne przypadki łączymy operacją sumy zbiorów.'
  - label: Krok 6 – Ostateczny zbiór wartości parametru
    eq: 'm \in \{1\} \cup [-2;\; 1) = [-2;\; 1]'
result: 'Nierówność jest spełniona dla każdego $x \in \mathbb{R}$ dokładnie wtedy, gdy $m \in [-2;\; 1]$.'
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
- Nierówność kwadratowa zachodzi dla **każdego $x \in \mathbb{R}$** wtedy i tylko wtedy, gdy ramiona paraboli kierują się w odpowiednią stronę ($a > 0$ dla $> 0, \ge 0$ lub $a < 0$ dla $< 0, \le 0$), a wyróżnik spełnia $\Delta < 0$ (dla nierówności ostrej) lub $\Delta \le 0$ (dla nierówności nieostrej) – plus osobne sprawdzenie wartości parametru zerujących współczynnik przy $x^2$, czyli $a(m) = 0$.
- Zapamiętaj logikę zbiorów: **część wspólna ($\cap$)** dla warunków spełnianych jednocześnie wewnątrz jednego przypadku, **suma ($\cup$)** przy łączeniu wyników osobnych przypadków.
