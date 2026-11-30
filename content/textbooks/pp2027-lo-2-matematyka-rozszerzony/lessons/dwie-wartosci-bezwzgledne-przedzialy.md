---
title: 'Równania i nierówności z dwiema wartościami bezwzględnymi: metoda przedziałów krok po kroku'
requirements: ["II.8"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego przy dwóch wartościach bezwzględnych klasyczny rysunek z jednym środkiem i promieniem nie wystarcza,
  - wyznaczysz miejsca zerowe wyrażeń pod modułem i poprawnie podzielisz oś liczbową na rozłączne przedziały,
  - rozwiążesz równania i nierówności z dwiema wartościami bezwzględnymi metodą przedziałów, pilnując części wspólnej z założeniem każdego przedziału oraz sumy wyników końcowych,
  - zastosujesz szybką metodę dla równości dwóch modułów oraz dla zagnieżdżonej wartości bezwzględnej.
keywords: [wartość bezwzględna, dwie wartości bezwzględne, metoda przedziałów, miejsca zerowe, tabela znaków, część wspólna, suma przedziałów, moduł zagnieżdżony]
---

## Gdzie postawić paczkomat między dwoma blokami?

Wyobraź sobie prostą ulicę oznaczoną jak oś liczbowa. Przy współrzędnej $x = -1$ stoi blok A, a przy współrzędnej $x = 3$ stoi blok B. Firma kurierska chce ustawić paczkomat w punkcie o współrzędnej $x$ tak, aby **suma odległości** paczkomatu od bloku A i od bloku B wynosiła dokładnie $6$ jednostek.

Odległość punktu $x$ od punktu $-1$ zapisujemy jako $\lvert x - (-1) \rvert$, czyli $\lvert x + 1 \rvert$. Odległość punktu $x$ od punktu $3$ zapisujemy jako $\lvert x - 3 \rvert$. Warunek z zadania przyjmuje więc postać równania z dwiema wartościami bezwzględnymi:

$$
\lvert x + 1 \rvert + \lvert x - 3 \rvert = 6
$$

```scene
model: matematyka/dwa-moduly-lamana
title: Paczkomat między dwoma blokami
caption: 'Przesuwaj paczkomat $x$ (suwak albo trójkącik pod osią). Słupek nad $x$ składa się z dwóch odległości: od bloku A w $-1$ (niebieska) i od bloku B w $3$ (fioletowa) – jego wierzch rysuje wykres sumy. Zieloną prostą $y = c$ możesz przeciągać za kółko na jej prawym końcu.'
height: 480
params: { typ: suma, a: -1, b: 3, rel: '=', punkt: true, strefy: true, od: -5, do: 7, ymin: -1, ymax: 12 }
controls:
  - { id: x, label: Paczkomat x, type: slider, min: -5, max: 7, step: 0.5, value: 1 }
  - { id: c, label: Suma odległości c, type: slider, min: 0, max: 10, step: 1, value: 6 }
steps:
  - title: Paczkomat w x = 1
    text: 'Od bloku A dzielą go $2$ jednostki, od bloku B też $2$. Słupek ma wysokość $2 + 2 = 4$ – za mało, żeby dosięgnąć prostej $y = 6$.'
    focus: punkt
    state: { x: 1, c: 6, strefy: false }
  - title: Między blokami suma stoi w miejscu
    text: 'Przesuń paczkomat w $x = 2{,}5$: odległości to $3{,}5$ i $0{,}5$, razem znowu $4$. Ile zyskujesz od jednego bloku, tyle tracisz od drugiego – stąd **płaskie dno** wykresu na wysokości $|3 - (-1)| = 4$.'
    focus: dno
    state: { x: 2.5, c: 6, strefy: false }
  - title: Za blokiem B suma rośnie
    text: 'W $x = 4$ obie odległości rosną razem: $5 + 1 = 6$. Wierzch słupka trafia w prostą $y = 6$ – to rozwiązanie.'
    focus: punkt
    state: { x: 4, c: 6, strefy: false }
  - title: Dwa rozwiązania
    text: 'Prosta $y = 6$ przecina łamaną dwa razy: w $x = -2$ i w $x = 4$. Każdy punkt wspólny to jedno położenie paczkomatu.'
    focus: rozwiazanie
    state: { x: -2, c: 6, strefy: false }
  - title: Prosta na wysokości dna
    text: 'Dla $c = 4$ prosta leży na całym dnie: każdy $x \in [-1; 3]$ spełnia równanie – nieskończenie wiele rozwiązań.'
    focus: rozwiazanie
    state: { x: 1, c: 4, strefy: false }
  - title: Poniżej dna
    text: 'Dla $c = 3$ prosta przechodzi pod łamaną i nie ma z nią punktów wspólnych. Suma odległości od $-1$ i od $3$ nigdy nie jest mniejsza niż $4$.'
    state: { x: 1, c: 3, strefy: false }
  - title: Trzy strefy, trzy zwykłe funkcje
    text: 'Miejsca zerowe $-1$ i $3$ dzielą oś na strefy I, II, III. Pod wykresem widać znaki wyrażeń $x + 1$ i $x - 3$, a w każdej strefie łamana to zwykła funkcja liniowa: $-2x + 2$, $4$ i $2x - 2$. Tak działa metoda przedziałów.'
    focus: wzory
    state: { x: 1, c: 6, strefy: true }
parts:
  - id: punkt
    name: Paczkomat i jego słupek
    text: 'Niebieski kawałek to $|x + 1|$ (odległość od $-1$), fioletowy – $|x - 3|$ (odległość od $3$). Razem dają wartość lewej strony.'
  - id: wykres
    name: Łamana y = |x + 1| + |x − 3|
    text: 'Wierzchy wszystkich słupków. Załamania są dokładnie w $-1$ i w $3$ – tam zmienia się znak wyrażeń pod modułami.'
  - id: dno
    name: Płaskie dno
    text: 'Między blokami suma odległości jest stała i równa odległości między blokami, $4$.'
  - id: prosta
    name: Prosta y = c
    text: 'Prawa strona równania. Rozwiązania to punkty, w których łamana leży na tej prostej.'
  - id: rozwiazanie
    name: Rozwiązania
    text: 'Punkty wspólne łamanej i prostej oraz ich rzut na oś $x$ z zapisem zbioru.'
  - id: strefy
    name: Strefy i znaki
    text: 'Przedziały wyznaczone przez miejsca zerowe $-1$ i $3$ oraz znak każdego wyrażenia spod modułu w każdej strefie.'
  - id: wzory
    name: Wzory w strefach
    text: 'Po zdjęciu modułów w każdej strefie zostaje funkcja liniowa.'
```

Zanim wprowadzimy ogólną metodę, sprawdźmy kilka konkretnych położeń paczkomatu na osi liczbowej:

- Jeśli postawimy paczkomat w punkcie $x = 1$ (między blokami), to odległość od bloku A wynosi $\lvert 1 + 1 \rvert = 2$, a odległość od bloku B wynosi $\lvert 1 - 3 \rvert = 2$. Suma odległości jest równa $2 + 2 = 4$. Co ciekawe, dla każdego punktu między $-1$ a $3$ suma odległości od obu bloków zawsze wynosi dokładnie $4$, czyli tyle, ile wynosi odległość między samymi blokami. Żaden punkt między blokami nie da sumy $6$.
- Jeśli przesuniemy paczkomat za blok B, do punktu $x = 4$, to odległość od bloku A wynosi $\lvert 4 + 1 \rvert = 5$, a odległość od bloku B wynosi $\lvert 4 - 3 \rvert = 1$. Suma odległości wynosi $5 + 1 = 6$, więc punkt $x = 4$ spełnia warunek.
- Jeśli przesuniemy paczkomat przed blok A, do punktu $x = -2$, to odległość od bloku A wynosi $\lvert -2 + 1 \rvert = 1$, a odległość od bloku B wynosi $\lvert -2 - 3 \rvert = 5$. Suma odległości wynosi $1 + 5 = 6$, więc punkt $x = -2$ również spełnia warunek.

W tym prostym przykładzie można jeszcze odgadnąć wynik z rysunku. Co jednak zrobić, gdy w nierówności pojawią się różne współczynniki i odejmowanie, na przykład $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$? Metoda geometryczna z jednym środkiem i jednym promieniem działa tylko dla pojedynczej wartości bezwzględnej. Aby bez zgadywania rozwiązać każde równanie i każdą nierówność z dwiema wartościami bezwzględnymi, potrzebujemy uporządkowanego narzędzia algebraicznego – **metody przedziałów**.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz odświeżyć definicję wartości bezwzględnej albo działania na przedziałach, wybierz odpowiednią kartę.
tabs:
  - label: Definicja wartości bezwzględnej
    text: 'Dla dowolnej liczby rzeczywistej $a$ wartość bezwzględna $\lvert a \rvert$ jest równa $a$, gdy $a \ge 0$, oraz równa $-a$, gdy $a < 0$. Liczba $\lvert x - a \rvert$ oznacza odległość liczby $x$ od liczby $a$ na osi liczbowej.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do definicji wartości bezwzględnej
  - label: Jedna wartość bezwzględna
    text: 'Dla dodatniego promienia $r > 0$ równanie $\lvert x - a \rvert = r$ ma dwa rozwiązania: $x = a - r$ lub $x = a + r$. Nierówność $\lvert x - a \rvert \le r$ opisuje przedział $[a - r;\, a + r]$, a nierówność $\lvert x - a \rvert \ge r$ opisuje sumę $(-\infty;\, a - r] \cup [a + r;\, +\infty)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: Wróć do równań i nierówności z jednym modułem
  - label: Część wspólna i suma przedziałów
    text: 'Część wspólna (iloczyn) zbiorów $A \cap B$ zawiera wyłącznie liczby należące jednocześnie do zbioru $A$ oraz do zbioru $B$. Suma zbiorów $A \cup B$ zawiera wszystkie liczby należące do co najmniej jednego ze zbiorów $A$ lub $B$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W metodzie przedziałów najpierw rozbijamy oś liczbową na obszary, w których każde wyrażenie pod wartością bezwzględną ma stały znak. Dzięki definicji algebraicznej zdejmujemy znaki modułu i dostajemy zwykłe równanie lub nierówność liniową. Wynik z każdego przedziału filtrujemy przez **część wspólną ($\cap$)** z założeniem tego przedziału, a na końcu łączymy wszystkie przedziały za pomocą **sumy zbiorów ($\cup$)**.'
```

## Jak działa metoda przedziałów i skąd się bierze podział osi

Kluczem do zdjęcia znaków wartości bezwzględnej jest dokładna definicja algebraiczna. Wartość bezwzględna nie „skreśla minusa” – wartość bezwzględna sprawdza **znak całego wyrażenia w środku**.

```callout
kind: definicja
title: Definicja algebraiczna wartości bezwzględnej wyrażenia
text: |
  Dla dowolnego wyrażenia algebraicznego $W$:

  $$
  \lvert W \rvert = \begin{cases} W, & \text{gdy } W \ge 0 \\ -W, & \text{gdy } W < 0 \end{cases}
  $$

  Jeśli wyrażenie $W$ przyjmuje wartość ujemną, to dopisanie minusa przed nawiasem daje liczbę dodatnią. Przykładowo dla $W = x - 3$ oraz $x = 1$ wyrażenie $x - 3$ jest równe $-2$, więc wyrażenie $-(x - 3)$ jest równe $-(-2) = 2$.
```

Dlaczego nie możemy od razu opuścić obu modułów w równaniu $\lvert x + 1 \rvert + \lvert x - 3 \rvert = 6$? Ponieważ dla jednych liczb $x$ wyrażenie $x + 1$ jest ujemne, a dla innych dodatnie. Dokładnie w miejscu, w którym wyrażenie liniowe przechodzi przez zero, zmienia ono znak z ujemnego na dodatni (lub odwrotnie).

Sprawdźmy miejsca zerowe obu wyrażeń stojących pod wartościami bezwzględnymi:
- Wyrażenie $x + 1$ zeruje się dla $x = -1$. Dla liczb mniejszych od $-1$ wyrażenie $x + 1$ jest ujemne, a dla liczb większych lub równych $-1$ wyrażenie $x + 1$ jest nieujemne.
- Wyrażenie $x - 3$ zeruje się dla $x = 3$. Dla liczb mniejszych od $3$ wyrażenie $x - 3$ jest ujemne, a dla liczb większych lub równych $3$ wyrażenie $x - 3$ jest nieujemne.

Dwa różne miejsca zerowe ($-1$ oraz $3$) dzielą całą oś liczbową $\mathbb{R}$ na dokładnie **trzy przedziały**, w których oba wyrażenia mają już stały, niezmienny znak:

```text
  Os liczbowa:   ===============o=======================o===============>
                               -1                       3
  Przedzialy:    I: (-oo; -1)         II: [-1; 3)          III: [3; +oo)

  Znak (x + 1):        -                   +                    +
  Znak (x - 3):        -                   -                    +
```

Zapiszmy dokładnie, jak opuszczamy znaki wartości bezwzględnej w każdym z tych trzech przedziałów:

| przedział | znak wyrażenia $x + 1$ | postać $\lvert x + 1 \rvert$ | znak wyrażenia $x - 3$ | postać $\lvert x - 3 \rvert$ |
|---|---|---|---|---|
| I: $x \in (-\infty;\, -1)$ | ujemny ($< 0$) | $-(x + 1)$ | ujemny ($< 0$) | $-(x - 3)$ |
| II: $x \in [-1;\, 3)$ | nieujemny ($\ge 0$) | $x + 1$ | ujemny ($< 0$) | $-(x - 3)$ |
| III: $x \in [3;\, +\infty)$ | dodatni ($> 0$) | $x + 1$ | nieujemny ($\ge 0$) | $x - 3$ |

```callout
kind: wskazowka
title: Do którego przedziału włączyć punkt graniczny?
text: 'W punkcie zerowania, na przykład dla $x = -1$, wyrażenie $x + 1$ przyjmuje wartość $0$, a wyrażenie $-(x + 1)$ przyjmuje wartość $-0$, czyli także $0$. Oba wzory dają więc w tym punkcie dokładnie tę samą wartość. Możesz domyślnie domykać **lewe końce** przedziałów, czyli zapisać $(-\infty;\, -1)$, $[-1;\, 3)$ oraz $[3;\, +\infty)$. Najważniejsze jest jedno: każdy punkt graniczny musi należeć do co najmniej jednego przedziału, aby nie zgubić rozwiązania leżącego dokładnie na granicy.'
```

```steps
title: Uniwersalny algorytm metody przedziałów (5 kroków)
steps:
  - icon: 1️⃣
    title: Wyznacz miejsca zerowe wyrażeń pod modułem
    text: 'Przyrównaj każde wyrażenie stojące wewnątrz wartości bezwzględnej do zera i ułóż otrzymane liczby rosnąco na osi liczbowej.'
  - icon: 2️⃣
    title: Podziel oś na przedziały i ustal znaki
    text: 'Dwa różne miejsca zerowe $x_1 < x_2$ dają trzy przedziały: $(-\infty;\, x_1)$, $[x_1;\, x_2)$ oraz $[x_2;\, +\infty)$ (a jeśli oba wyrażenia zerują się w tej samej liczbie $x_0$, dostajesz dwa przedziały: $(-\infty;\, x_0)$ oraz $[x_0;\, +\infty)$). W każdym przedziale sprawdź znak każdego wyrażenia (możesz w myślach podstawić dowolną liczbę testową z wnętrza przedziału).'
  - icon: 3️⃣
    title: Zdejmij wartości bezwzględne i rozwiąż równanie lub nierówność
    text: 'Gdy wyrażenie pod modułem jest nieujemne, przepisujesz to wyrażenie bez zmian w nawiasie. Gdy jest ujemne, przepisujesz to wyrażenie w nawiasie ze znakiem minus przed nawiasem. Otrzymujesz zwykłe równanie lub nierówność liniową.'
  - icon: 4️⃣
    title: Zastosuj filtr przedziału (część wspólna)
    text: 'Sprawdź, które z otrzymanych liczb rzeczywiście należą do rozważanego przedziału. W równaniu odrzucasz kandydatów spoza przedziału, a w nierówności wyznaczasz część wspólną wyniku z przedziałem.'
  - icon: 5️⃣
    title: Połącz wyniki ze wszystkich przedziałów (suma zbiorów)
    text: 'Ostateczny zbiór rozwiązań to suma zbiorów otrzymanych w przedziałach I, II oraz III. Sąsiadujące przedziały stykające się w punkcie należącym do co najmniej jednego z nich (czyli domkniętym po jednej stronie styku, np. $(-4;\, -3)$ oraz $[-3;\, 1)$) sklej w jeden przedział.'
done: Ten sam pięciokrokowy schemat rozwiązuje każde równanie i każdą nierówność z dwiema wartościami bezwzględnymi!
```

## Równania z dwiema wartościami bezwzględnymi krok po kroku

Zastosujmy nasz pięciokrokowy algorytm najpierw do równania o paczkomacie ze wstępu, aby zobaczyć, jak metoda przedziałów odtwarza wynik bez żadnego zgadywania.

```derivation
title: 'Przykład 1: Równanie z sumą dwóch wartości bezwzględnych'
intro: 'Rozwiążemy równanie $\lvert x + 1 \rvert + \lvert x - 3 \rvert = 6$ metodą przedziałów.'
steps:
  - label: Krok 1 – Miejsca zerowe wyrażeń pod modułem
    text: 'Wyznaczamy punkty, w których wyrażenia $x + 1$ oraz $x - 3$ zmieniają znak.'
    eq: 'x + 1 = 0 \implies x = -1 \qquad \text{oraz} \qquad x - 3 = 0 \implies x = 3'
    op: Dzielimy oś liczbową na trzy przedziały
    why: 'Dwa różne miejsca zerowe $-1$ i $3$ dzielą zbiór $\mathbb{R}$ na trzy rozłączne przedziały: I: $(-\infty;\, -1)$, II: $[-1;\, 3)$ oraz III: $[3;\, +\infty)$. Wewnątrz każdego przedziału oba wyrażenia zachowują stały znak.'
  - label: 'Krok 2 – Przypadek I: $x \in (-\infty;\, -1)$'
    text: 'Dla $x < -1$ oba wyrażenia $x + 1$ oraz $x - 3$ są ujemne (np. dla $x = -2$ mamy $-1 < 0$ i $-5 < 0$). Przed każdym z obu wyrażeń stawiamy znak minus.'
    eq: -(x + 1) - (x - 3) = 6
    op: Opuszczamy nawiasy i redukujemy wyrazy podobne
    why: 'Znak minus przed nawiasem zmienia znaki wszystkich składników wewnątrz nawiasu: $-(x + 1) = -x - 1$ oraz $-(x - 3) = -x + 3$.'
  - eq: -2x + 2 = 6
    op: 'Odejmujemy $2$ od obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, aby wyizolować składnik z niewiadomą $x$.'
  - eq: -2x = 4
    op: 'Dzielimy obie strony przez $-2$ i sprawdzamy przynależność do przedziału I'
    why: 'Dzielenie przez współczynnik $-2$ wyznacza kandydata na rozwiązanie. Następnie musimy sprawdzić, czy ten kandydat spełnia warunek przedziału I ($x < -1$).'
  - eq: x = -2
    note: 'Sprawdzenie założenia przedziału I: liczba $-2$ należy do przedziału $(-\infty;\, -1)$, więc $x_1 = -2$ jest rozwiązaniem równania.'
    op: 'Przechodzimy do przedziału II: $x \in [-1;\, 3)$'
    why: 'Zbadaliśmy wszystkie liczby mniejsze od $-1$. Teraz sprawdzamy przedział środkowy $[-1;\, 3)$.'
  - label: 'Krok 3 – Przypadek II: $x \in [-1;\, 3)$'
    text: 'Dla $x \in [-1;\, 3)$ wyrażenie $x + 1$ jest nieujemne, natomiast wyrażenie $x - 3$ pozostaje ujemne (np. dla $x = 0$ mamy $1 \ge 0$ oraz $-3 < 0$).'
    eq: (x + 1) - (x - 3) = 6
    op: Opuszczamy nawiasy i redukujemy wyrazy podobne
    why: 'Wyrazy $x$ oraz $-x$ redukują się nawzajem, pozostawiając porównanie samych liczb.'
  - eq: 4 = 6
    note: 'Otrzymaliśmy równość sprzeczną, co oznacza, że żadna liczba z przedziału $[-1;\, 3)$ nie spełnia równania ($S_{\text{II}} = \emptyset$).'
    op: 'Przechodzimy do przedziału III: $x \in [3;\, +\infty)$'
    why: 'Pozostał ostatni obszar osi liczbowej: liczby większe lub równe $3$.'
  - label: 'Krok 4 – Przypadek III: $x \in [3;\, +\infty)$'
    text: 'Dla $x \ge 3$ oba wyrażenia $x + 1$ oraz $x - 3$ są nieujemne, więc opuszczamy znaki wartości bezwzględnej bez zmiany znaków.'
    eq: (x + 1) + (x - 3) = 6
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy składniki z niewiadomą $x$ oraz wyrazy wolne $1 - 3 = -2$.'
  - eq: 2x - 2 = 6
    op: 'Dodajemy $2$ do obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, aby wyizolować wyraz $2x$.'
  - eq: 2x = 8
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy jedyną wartość $x$ spełniającą równanie liniowe w tym przedziale.'
  - eq: x = 4
    note: 'Sprawdzenie założenia przedziału III: liczba $4$ należy do przedziału $[3;\, +\infty)$, więc $x_2 = 4$ jest drugim rozwiązaniem.'
    op: Sumujemy zbiory rozwiązań z przedziałów I, II oraz III
    why: 'Rozwiązaniem wyjściowego równania jest każda liczba spełniająca równanie w co najmniej jednym z rozłącznych przedziałów: $\{-2\} \cup \emptyset \cup \{4\}$.'
result: 'Równanie $\lvert x + 1 \rvert + \lvert x - 3 \rvert = 6$ ma dokładnie dwa rozwiązania: $x \in \{-2,\, 4\}$.'
```

W pierwszym przykładzie w przedziale środkowym niewiadoma $x$ zniknęła i otrzymaliśmy sprzeczność $4 = 6$. Co jednak się dzieje, gdy niewiadoma $x$ zniknie, ale otrzymamy **równość prawdziwą**, na przykład $6 = 6$? Sprawdźmy to na równaniu z różnicą dwóch modułów.

```scene
model: matematyka/dwa-moduly-lamana
title: Różnica modułów – półki i nierówność
caption: 'Łamana to lewa strona, zielona prosta – prawa. Wybierz znak pod rysunkiem i przeciągaj prostą za kółko na jej końcu: rozwiązania świecą na wykresie i na osi $x$ (kółko pełne – kraniec należy, puste – nie należy).'
height: 480
params: { typ: roznica, a: -2, b: 4, k1: 1, k2: 1, c: 6, rel: '=', od: -6, do: 8 }
controls:
  - id: rel
    label: Znak
    type: choice
    value: '='
    options: [{ value: '=', label: '=' }, { value: '<=', label: '≤' }, { value: '>=', label: '≥' }, { value: '<', label: '<' }, { value: '>', label: '>' }]
  - { id: c, label: Prawa strona c, type: slider, min: -8, max: 10, step: 1, value: 6 }
steps:
  - title: 'Przykład 2: dwie półki'
    text: 'Łamana $|x + 2| - |x - 4|$ ma w strefach wzory $-6$, $2x - 2$ i $6$. W skrajnych strefach jest pozioma – to „półki” na wysokościach $-6$ i $6$.'
    focus: wzory
    state: { typ: roznica, a: -2, b: 4, k1: 1, k2: 1, rel: '=', c: 6, od: -6, do: 8 }
  - title: Prosta leży na półce
    text: 'Prosta $y = 6$ pokrywa się z całą prawą półką: każde $x \ge 4$ spełnia równanie. W strefie III wyszło $6 = 6$, więc rozwiązaniem jest cała strefa – a nie całe $\mathbb{R}$.'
    focus: rozwiazanie
    state: { typ: roznica, a: -2, b: 4, k1: 1, k2: 1, rel: '=', c: 6, od: -6, do: 8 }
  - title: Kandydat na granicy
    text: 'W strefie II wzór $2x - 2 = 6$ daje $x = 4$, ale $4 \notin [-2; 4)$. Nie ginie jednak: punkt $4$ należy do strefy III i tam jest rozwiązaniem.'
    state: { typ: roznica, a: -2, b: 4, k1: 1, k2: 1, rel: '=', c: 6, od: -6, do: 8 }
  - title: 'Przykład 3: |2x − 4| − |x + 1| ≤ 3'
    text: 'Teraz miejsca zerowe to $-1$ i $2$, a we wzorach stoją różne współczynniki: $-x + 5$, $-3x + 3$ i $x - 5$. Nierówność $\le 3$ pyta, gdzie łamana leży **na prostej $y = 3$ albo pod nią**.'
    focus: wzory
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10 }
  - title: 'Zbiór [0; 8]'
    text: 'Łamana schodzi do prostej w $x = 0$ (strefa II) i wraca nad nią w $x = 8$ (strefa III). Kawałki $[0; 2)$ i $[2; 8]$ sklejają się w jeden przedział $[0; 8]$.'
    focus: rozwiazanie
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10 }
  - title: Twoja kolej
    text: 'Zmień znak na $\ge$ albo $<$ i przeciągnij prostą w górę i w dół. Zapis zbioru pod rysunkiem zmienia się razem z rysunkiem – sprawdź, czy umiesz go przewidzieć.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '>=', c: 3, od: -3, do: 10 }
parts:
  - id: wykres
    name: Łamana – lewa strona
    text: 'Różnica dwóch modułów. Załamuje się tylko w miejscach zerowych wyrażeń spod modułów.'
  - id: prosta
    name: Prosta y = c
    text: 'Prawa strona. Rozwiązania równania to punkty wspólne, nierówności – kawałki łamanej nad prostą albo pod nią.'
  - id: strefy
    name: Strefy i znaki
    text: 'Przedziały między miejscami zerowymi i znak każdego wyrażenia spod modułu.'
  - id: wzory
    name: Wzory w strefach
    text: 'Funkcja liniowa w każdej strefie – po zdjęciu modułów z właściwymi znakami.'
  - id: dno
    name: Odcinki stałe
    text: 'Strefa, w której wzór nie zawiera $x$. Tam prosta albo leży na łamanej na całej długości, albo jej nie dotyka.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Rzut rozwiązań na oś $x$ i zapis zbioru.'
```

```derivation
title: 'Przykład 2: Równanie z nieskończenie wieloma rozwiązaniami w jednym z przedziałów'
intro: 'Rozwiążemy równanie $\lvert x + 2 \rvert - \lvert x - 4 \rvert = 6$.'
steps:
  - label: Krok 1 – Miejsca zerowe i podział osi
    text: 'Wyrażenie $x + 2$ zeruje się dla $x = -2$, a wyrażenie $x - 4$ zeruje się dla $x = 4$.'
    eq: '\text{I: } (-\infty;\, -2), \qquad \text{II: } [-2;\, 4), \qquad \text{III: } [4;\, +\infty)'
    op: 'Rozpatrujemy przypadek I: $x \in (-\infty;\, -2)$'
    why: 'W przedziale $(-\infty;\, -2)$ oba wyrażenia $x + 2$ oraz $x - 4$ są ujemne. Przy odejmowaniu drugiego modułu uważnie zapisujemy podwójny nawias.'
  - label: 'Krok 2 – Przypadek I: $x \in (-\infty;\, -2)$'
    text: 'Podstawiamy $\lvert x + 2 \rvert = -(x + 2)$ oraz $\lvert x - 4 \rvert = -(x - 4)$.'
    eq: '-(x + 2) - \bigl(-(x - 4)\bigr) = 6'
    op: Zamieniamy podwójny minus na plus i opuszczamy nawiasy
    why: 'Odejmowanie wyrażenia przeciwnego daje dodawanie: $-\bigl(-(x - 4)\bigr) = +(x - 4)$.'
  - eq: -x - 2 + x - 4 = 6
    op: Redukujemy wyrazy podobne
    why: 'Składniki $-x$ oraz $+x$ redukują się do zera, a liczby $-2 - 4$ dają $-6$.'
  - eq: -6 = 6
    note: 'Równość jest sprzeczna, więc w przedziale I nie ma rozwiązań: $S_{\text{I}} = \emptyset$.'
    op: 'Rozpatrujemy przypadek II: $x \in [-2;\, 4)$'
    why: 'W przedziale $[-2;\, 4)$ wyrażenie $x + 2$ jest już nieujemne, a wyrażenie $x - 4$ jest nadal ujemne.'
  - label: 'Krok 3 – Przypadek II: $x \in [-2;\, 4)$'
    text: 'Zapisujemy $\lvert x + 2 \rvert = x + 2$ oraz $\lvert x - 4 \rvert = -(x - 4)$.'
    eq: '(x + 2) - \bigl(-(x - 4)\bigr) = 6'
    op: Zamieniamy podwójny minus na plus i opuszczamy nawiasy
    why: 'Podwójny minus daje plus: $-\bigl(-(x - 4)\bigr) = +(x - 4)$.'
  - eq: x + 2 + x - 4 = 6
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy składniki z niewiadomą ($x + x = 2x$) oraz wyrazy wolne ($2 - 4 = -2$).'
  - eq: 2x - 2 = 6
    op: 'Dodajemy $2$ do obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, aby wyizolować wyraz $2x$.'
  - eq: 2x = 8
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy kandydata na rozwiązanie w przedziale II.'
  - eq: x = 4
    note: 'Uwaga na filtr przedziału: liczba $4$ NIE należy do przedziału $[-2;\, 4)$, ponieważ prawy koniec tego przedziału jest otwarty! Odrzucamy kandydata $x = 4$ w przedziale II ($S_{\text{II}} = \emptyset$).'
    op: 'Rozpatrujemy przypadek III: $x \in [4;\, +\infty)$'
    why: 'Liczba $4$ należy do przedziału III, więc sprawdzimy, czy tam spełni równanie.'
  - label: 'Krok 4 – Przypadek III: $x \in [4;\, +\infty)$'
    text: 'Dla $x \ge 4$ oba wyrażenia $x + 2$ oraz $x - 4$ są nieujemne.'
    eq: (x + 2) - (x - 4) = 6
    op: Opuszczamy nawiasy, pamiętając o zmianie znaków w drugim nawiasie
    why: 'Znak minus przed nawiasem $(x - 4)$ daje $-x + 4$.'
  - eq: x + 2 - x + 4 = 6
    op: Redukujemy wyrazy podobne
    why: 'Składniki $x$ i $-x$ znoszą się, a $2 + 4$ daje $6$.'
  - eq: 6 = 6
    note: 'Otrzymaliśmy równość tożsamościowo prawdziwą! Oznacza to, że KAŻDA liczba z rozważanego przedziału III spełnia równanie, więc $S_{\text{III}} = [4;\, +\infty)$.'
    op: Bierzemy sumę rozwiązań z trzech przedziałów
    why: 'Łączymy zbiory $\emptyset \cup \emptyset \cup [4;\, +\infty)$. Zauważ, że liczba $4$, odrzucona w przedziale II, została automatycznie uwzględniona w przedziale III.'
result: 'Zbiorem rozwiązań równania $\lvert x + 2 \rvert - \lvert x - 4 \rvert = 6$ jest cały przedział $x \in [4;\, +\infty)$.'
```

```callout
kind: uwaga
title: Co zrobić, gdy w jednym z przedziałów zniknie niewiadoma x?
text: 'Jeśli po redukcji otrzymasz **równość prawdziwą** (np. $6 = 6$ albo $0 = 0$) lub **prawdziwą nierówność** (np. $4 < 6$), to rozwiązaniem w tym przypadku NIE jest całe $\mathbb{R}$, lecz **wyłącznie rozważany przedział** (bo tylko w tym przedziale wolno było tak opuścić moduły!). Jeśli otrzymasz **sprzeczność** (np. $-6 = 6$ albo $4 > 6$), to w tym przedziale rozwiązaniem jest zbiór pusty $\emptyset$.'
```

## Nierówności z dwiema wartościami bezwzględnymi

Rozwiązywanie nierówności z dwiema wartościami bezwzględnymi przebiega według dokładnie tego samego pięciokrokowego schematu co rozwiązywanie równań. Musisz jednak pilnować dwóch dodatkowych reguł typowych dla nierówności:

1. Gdy dzielisz lub mnożysz obie strony nierówności liniowej przez **liczbę ujemną**, natychmiast **odwracasz zwrot znaku nierówności** (na przykład z $\le$ na $\ge$).
2. W każdym przedziale rozwiązanie nierówności liniowej jest przedziałem (półprostą), dlatego filtr przedziału polega na wyznaczeniu **części wspólnej ($\cap$)** otrzymanej półprostej z założeniem danego przedziału. Na końcu bierzesz **sumę ($\cup$)** wszystkich trzech częściowych wyników.

Prześledźmy pełne rozwiązanie nierówności, w której pojawiają się jednocześnie współczynnik przy $x$, odejmowanie modułów, dzielenie przez liczbę ujemną oraz sklejanie sąsiednich przedziałów.

```derivation
title: 'Przykład 3: Nierówność z różnicą dwóch wartości bezwzględnych'
intro: 'Rozwiążemy nierówność $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$.'
steps:
  - label: Krok 1 – Miejsca zerowe i przedziały
    text: 'Wyznaczamy miejsca zerowe wyrażeń $2x - 4$ oraz $x + 1$.'
    eq: '2x - 4 = 0 \implies x = 2 \qquad \text{oraz} \qquad x + 1 = 0 \implies x = -1'
    op: Porządkujemy miejsca zerowe rosnąco i dzielimy oś
    why: 'Ponieważ $-1 < 2$, oś liczbową dzielimy na przedziały: I: $(-\infty;\, -1)$, II: $[-1;\, 2)$ oraz III: $[2;\, +\infty)$.'
  - label: 'Krok 2 – Przypadek I: $x \in (-\infty;\, -1)$'
    text: 'Dla $x < -1$ wyrażenie $2x - 4$ jest ujemne oraz wyrażenie $x + 1$ jest ujemne (dla $x = -2$ mamy $-8 < 0$ i $-1 < 0$).'
    eq: '-(2x - 4) - \bigl(-(x + 1)\bigr) \le 3'
    op: Opuszczamy nawiasy, uważając na podwójny minus przy drugim składniku
    why: 'Pierwszy składnik daje $-2x + 4$, a podwójny minus w $-\bigl(-(x + 1)\bigr)$ zamienia się w $+x + 1$.'
  - eq: '-2x + 4 + x + 1 \le 3'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączymy składniki z niewiadomą ($-2x + x = -x$) oraz wyrazy wolne ($4 + 1 = 5$).'
  - eq: '-x + 5 \le 3'
    op: 'Odejmujemy $5$ od obu stron nierówności'
    why: 'Przenosimy wyraz wolny na prawą stronę, dostając $3 - 5 = -2$.'
  - eq: '-x \le -2'
    op: 'Mnożymy obie strony nierówności przez $-1$ i odwracamy znak nierówności'
    why: 'Mnożenie nierówności przez liczbę ujemną odwraca jej zwrot z $\le$ na $\ge$.'
  - eq: 'x \ge 2'
    note: 'Część wspólna z założeniem przedziału I: $[2;\, +\infty) \cap (-\infty;\, -1) = \emptyset$. Żadna liczba nie jest jednocześnie mniejsza od $-1$ i co najmniej równa $2$.'
    op: 'Przechodzimy do przedziału II: $x \in [-1;\, 2)$'
    why: 'W przedziale $[-1;\, 2)$ wyrażenie $2x - 4$ jest nadal ujemne, lecz wyrażenie $x + 1$ jest już nieujemne (dla $x = 0$ mamy $-4 < 0$ oraz $1 \ge 0$).'
  - label: 'Krok 3 – Przypadek II: $x \in [-1;\, 2)$'
    text: 'Zapisujemy $\lvert 2x - 4 \rvert = -(2x - 4)$ oraz $\lvert x + 1 \rvert = x + 1$.'
    eq: '-(2x - 4) - (x + 1) \le 3'
    op: Opuszczamy oba nawiasy, pamiętając o zmianie wszystkich znaków
    why: 'Znak minus stoi przed oboma nawiasami: otrzymujemy $-2x + 4$ oraz $-x - 1$.'
  - eq: '-2x + 4 - x - 1 \le 3'
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy $-2x - x = -3x$ oraz $4 - 1 = 3$.'
  - eq: '-3x + 3 \le 3'
    op: 'Odejmujemy $3$ od obu stron nierówności'
    why: 'Po obu stronach stoi liczba $3$, więc po odjęciu $3$ prawa strona zeruje się.'
  - eq: '-3x \le 0'
    op: 'Dzielimy obie strony przez $-3$ i odwracamy znak nierówności'
    why: 'Dzielenie przez ujemną liczbę $-3$ zmienia znak z $\le$ na $\ge$, a $0$ podzielone przez $-3$ nadal daje $0$.'
  - eq: 'x \ge 0'
    note: 'Część wspólna z założeniem przedziału II: $[0;\, +\infty) \cap [-1;\, 2) = [0;\, 2)$.'
    op: 'Przechodzimy do przedziału III: $x \in [2;\, +\infty)$'
    why: 'Dla $x \ge 2$ oba wyrażenia $2x - 4$ oraz $x + 1$ są nieujemne.'
  - label: 'Krok 4 – Przypadek III: $x \in [2;\, +\infty)$'
    text: 'Opuszczamy znaki wartości bezwzględnej bez zmiany znaków samych wyrażeń.'
    eq: '(2x - 4) - (x + 1) \le 3'
    op: Opuszczamy nawiasy, pamiętając o minusie przed drugim nawiasem
    why: 'Pierwszy nawias przepisujemy bez zmian, a w drugim zmieniamy znaki obu składników na przeciwne: $-(x + 1) = -x - 1$.'
  - eq: '2x - 4 - x - 1 \le 3'
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy $2x - x = x$ oraz $-4 - 1 = -5$.'
  - eq: 'x - 5 \le 3'
    op: 'Dodajemy $5$ do obu stron nierówności'
    why: 'Wyznaczamy warunek dla $x$ w przedziale III bez dzielenia przez liczbę ujemną.'
  - eq: 'x \le 8'
    note: 'Część wspólna z założeniem przedziału III: $(-\infty;\, 8] \cap [2;\, +\infty) = [2;\, 8]$.'
    op: Wyznaczamy sumę zbiorów rozwiązań z trzech przedziałów
    why: 'Łączymy $\emptyset \cup [0;\, 2) \cup [2;\, 8]$. Ponieważ przedział $[0;\, 2)$ kończy się otwarcie w punkcie $2$, a przedział $[2;\, 8]$ zaczyna się domknięcie dokładnie w punkcie $2$, oba przedziały sklejają się bez przerwy w jeden przedział $[0;\, 8]$.'
result: 'Zbiorem rozwiązań nierówności $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$ jest przedział $x \in [0;\, 8]$.'
```

```callout
kind: wskazowka
title: Błyskawiczny test końcowy na trzech liczbach
text: |
  Po wyznaczeniu końcowego przedziału, na przykład $[0;\, 8]$, warto w 10 sekund sprawdzić **oba końce** i **jeden punkt spoza przedziału**:
  - dla $x = 0$: lewa strona wynosi $\lvert -4 \rvert - \lvert 1 \rvert$, czyli $4 - 1 = 3$, więc warunek $3 \le 3$ zachodzi na lewym brzegu;
  - dla $x = 8$: lewa strona wynosi $\lvert 12 \rvert - \lvert 9 \rvert$, czyli $12 - 9 = 3$, więc warunek $3 \le 3$ zachodzi na prawym brzegu;
  - dla $x = 9$: lewa strona wynosi $\lvert 14 \rvert - \lvert 10 \rvert$, czyli $4$, co nie spełnia nierówności $4 \le 3$ – za ósemką nierówność rzeczywiście przestaje zachodzić.
```

## Dwa przypadki specjalne, w których nie trzeba trzech przedziałów

Zanim rutynowo zaczniesz rysować oś i dzielić ją na trzy przedziały, zawsze przez trzy sekundy przyjrzyj się **strukturze** równania. W dwóch ważnych sytuacjach z dwiema wartościami bezwzględnymi możesz dojść do wyniku znacznie szybciej i prościej.

### Przypadek A: Równość dwóch wartości bezwzględnych

Kiedy dwie liczby $A$ i $B$ mają dokładnie taką samą wartość bezwzględną, czyli $\lvert A \rvert = \lvert B \rvert$? Odległość liczby $A$ od zera jest równa odległości liczby $B$ od zera wtedy i tylko wtedy, gdy liczby $A$ i $B$ są **równe** albo są **liczbami przeciwnymi**:

$$
\lvert A \rvert = \lvert B \rvert \iff A = B \quad \text{lub} \quad A = -B
$$

Przykładowo równanie $\lvert 2x - 1 \rvert = \lvert x + 5 \rvert$ rozbija się natychmiast na dwa proste równania liniowe:
- pierwsze równanie $2x - 1 = x + 5$ daje wynik $x = 6$;
- drugie równanie $2x - 1 = -(x + 5)$ po opuszczeniu nawiasu ma postać $2x - 1 = -x - 5$, co prowadzi do $3x = -4$, czyli $x = -\frac{4}{3}$.

Nie trzeba wyznaczać przedziałów ani odrzucać żadnych kandydatów, ponieważ przejście od równości $\lvert A \rvert = \lvert B \rvert$ do alternatywy $A = B$ lub $A = -B$ jest równoważne dla wszystkich liczb rzeczywistych.

### Przypadek B: Wartość bezwzględna wewnątrz drugiej wartości bezwzględnej

Czasami jedna wartość bezwzględna jest schowana w środku drugiej, na przykład w równaniu $\lvert \lvert x - 2 \rvert - 3 \rvert = 1$. Takie równanie rozwiązujemy jak obieranie cebuli – **zdejmujemy wartości bezwzględne od zewnętrznej do wewnętrznej**.

```scene
model: matematyka/dwa-moduly-lamana
title: Moduł w module – wykres w kształcie litery W
caption: 'Przerywana linia to wnętrze $|x - 2| - 3$, biała – cały lewy bok $\lvert |x - 2| - 3 \rvert$. Przeciągaj zieloną prostą $y = c$ za kółko albo suwakiem; przerywana zielona to $y = -c$.'
height: 460
params: { typ: zagniezdzony, a: 2, d: 3, c: 1, rel: '=', od: -6, do: 10 }
markers: false
controls:
  - { id: c, label: Prawa strona c, type: slider, min: 0, max: 5, step: 0.5, value: 1 }
steps:
  - title: Najpierw wnętrze
    text: 'Wykres $y = |x - 2| - 3$ to „V” z wierzchołkiem w $(2, -3)$. Między $-1$ a $5$ leży pod osią $x$.'
    focus: wnetrze
    state: { c: 1 }
  - title: Zewnętrzny moduł odbija w górę
    text: 'Wartość bezwzględna zostawia to, co nad osią, a to, co pod nią, odbija w górę. Z litery V powstaje litera W.'
    focus: wykres
    state: { c: 1 }
  - title: Jedna prosta, dwie prawe strony
    text: '$|u| = 1$ znaczy $u = 1$ lub $u = -1$. Prosta $y = 1$ tnie W w czterech punktach – w tych samych $x$, w których wnętrze trafia w $y = 1$ i w $y = -1$: $-2$, $0$, $4$, $6$.'
    focus: rozwiazanie
    state: { c: 1 }
  - title: 'c = 3: środek W na prostej'
    text: 'Dla $c = 3$ gałąź $|x - 2| = 0$ daje tylko $x = 2$ – razem trzy rozwiązania: $-4$, $2$, $8$.'
    state: { c: 3 }
  - title: Twoja kolej
    text: 'Przesuń prostą wyżej niż $3$ i niżej niż $3$. Kiedy rozwiązania są cztery, kiedy trzy, a kiedy dwa?'
    state: { c: 4 }
parts:
  - id: wnetrze
    name: Wnętrze |x − 2| − 3
    text: 'Wewnętrzny moduł przesunięty o $3$ w dół. Jego punkty wspólne z prostymi $y = c$ i $y = -c$ to rozwiązania.'
  - id: wykres
    name: Cały lewy bok
    text: 'Wnętrze z częścią spod osi odbitą w górę.'
  - id: prosta
    name: Prosta y = c
    text: 'Prawa strona równania.'
  - id: rozwiazanie
    name: Rozwiązania
    text: 'Punkty wspólne i ich rzut na oś $x$.'
```

```derivation
title: 'Przykład 4: Równanie z zagnieżdżoną wartością bezwzględną'
intro: 'Rozwiążemy równanie $\lvert \lvert x - 2 \rvert - 3 \rvert = 1$ metodą zdejmowania warstw od zewnątrz.'
steps:
  - label: Krok 1 – Zdjęcie zewnętrznej wartości bezwzględnej
    text: 'Zewnętrzna wartość bezwzględna z wyrażenia $\lvert x - 2 \rvert - 3$ wynosi $1$. Liczba $1$ jest dodatnia, więc wnętrze zewnętrznego modułu może być równe $1$ albo $-1$.'
    eq: '\lvert x - 2 \rvert - 3 = 1 \qquad \text{lub} \qquad \lvert x - 2 \rvert - 3 = -1'
    op: 'Przenosimy liczbę $-3$ na prawą stronę w obu równaniach'
    why: 'Chcemy wyizolować wewnętrzną wartość bezwzględną $\lvert x - 2 \rvert$, zanim zdejmiemy drugą warstwę.'
  - label: Krok 2 – Izolacja wewnętrznego modułu
    eq: '\lvert x - 2 \rvert = 4 \qquad \text{lub} \qquad \lvert x - 2 \rvert = 2'
    op: Sprawdzamy znaki prawych stron i zdejmujemy wewnętrzną wartość bezwzględną
    why: 'Obie liczby po prawej stronie ($4$ oraz $2$) są dodatnie, więc każde z tych dwóch równań ma dokładnie dwa rozwiązania (gdyby któreś równanie dało liczbę ujemną, odrzucilibyśmy tę gałąź, a gdyby dało $0$, miałoby jedno rozwiązanie).'
  - label: Krok 3 – Wyznaczenie wszystkich czterech rozwiązań
    eq: 'x - 2 = -4 \quad \text{lub} \quad x - 2 = 4 \quad \text{lub} \quad x - 2 = -2 \quad \text{lub} \quad x - 2 = 2'
    op: 'Dodajemy $2$ do obu stron każdego z czterech równań'
    why: 'Wyznaczamy ostateczne wartości niewiadomej $x$ ze wszystkich gałęzi.'
  - eq: 'x = -2 \quad \text{lub} \quad x = 6 \quad \text{lub} \quad x = 0 \quad \text{lub} \quad x = 4'
    note: 'Szybka kontrola dla $x = 0$: najpierw $\lvert 0 - 2 \rvert = 2$, a następnie $\lvert 2 - 3 \rvert = \lvert -1 \rvert = 1$. Wszystkie cztery liczby spełniają równanie.'
result: 'Równanie $\lvert \lvert x - 2 \rvert - 3 \rvert = 1$ ma cztery rozwiązania: $x \in \{-2,\, 0,\, 4,\, 6\}$.'
```

```match
title: Dobierz najskuteczniejszą strategię do budowy równania
pairs:
  - { left: '$\lvert x - 4 \rvert \le 7$', right: 'Metoda geometryczna na osi (jeden środek i jeden promień)' }
  - { left: '$\lvert 3x + 1 \rvert = \lvert x - 5 \rvert$', right: 'Równość dwóch modułów: $A = B$ lub $A = -B$' }
  - { left: '$\lvert 2x - 4 \rvert + \lvert x + 3 \rvert \ge 9$', right: 'Metoda przedziałów z podziałem osi w miejscach zerowych' }
  - { left: '$\lvert \lvert x + 1 \rvert - 5 \rvert = 2$', right: 'Zdejmowanie modułów warstwami od zewnątrz do środka' }
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Równanie z odrzuceniem kandydata spoza przedziału'
prompt: 'Rozwiąż równanie $\lvert x - 1 \rvert + \lvert 2x + 4 \rvert = 9$.'
hint: 'Wyznacz miejsca zerowe wyrażeń $x - 1$ oraz $2x + 4$, podziel oś na trzy przedziały i w każdym przedziale dokładnie sprawdź, czy otrzymany kandydat należy do rozważanego przedziału.'
steps:
  - label: Krok 1 – Miejsca zerowe i podział osi
    text: 'Przyrównujemy oba wyrażenia pod wartościami bezwzględnymi do zera.'
    eq: 'x - 1 = 0 \implies x = 1 \qquad \text{oraz} \qquad 2x + 4 = 0 \implies x = -2'
    op: Dzielimy oś na trzy przedziały
    why: 'Ponieważ $-2 < 1$, otrzymujemy przedziały: I: $(-\infty;\, -2)$, II: $[-2;\, 1)$ oraz III: $[1;\, +\infty)$.'
  - label: 'Krok 2 – Przypadek I: $x \in (-\infty;\, -2)$'
    text: 'W przedziale $(-\infty;\, -2)$ wyrażenie $x - 1$ jest ujemne i wyrażenie $2x + 4$ jest ujemne.'
    eq: -(x - 1) - (2x + 4) = 9
    op: Opuszczamy nawiasy, pamiętając o minusie przed każdym z nich
    why: 'Znak minus zmienia znaki wszystkich wyrazów wewnątrz obu nawiasów: $-x + 1$ oraz $-2x - 4$.'
  - eq: -x + 1 - 2x - 4 = 9
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy $-x - 2x = -3x$ oraz $1 - 4 = -3$.'
  - eq: -3x - 3 = 9
    op: 'Dodajemy $3$ do obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, otrzymując $9 + 3 = 12$.'
  - eq: -3x = 12
    op: 'Dzielimy obie strony przez $-3$ i sprawdzamy warunek przedziału I'
    why: 'Dzielenie przez $-3$ wyznacza kandydata na rozwiązanie; następnie weryfikujemy, czy należy on do $(-\infty;\, -2)$.'
  - eq: x = -4
    note: 'Liczba $-4$ należy do przedziału $(-\infty;\, -2)$, więc $x_1 = -4$ jest rozwiązaniem.'
    op: 'Przechodzimy do przedziału II: $x \in [-2;\, 1)$'
    why: 'W przedziale $[-2;\, 1)$ wyrażenie $x - 1$ pozostaje ujemne, ale wyrażenie $2x + 4$ jest już nieujemne.'
  - label: 'Krok 3 – Przypadek II: $x \in [-2;\, 1)$'
    eq: -(x - 1) + (2x + 4) = 9
    op: Opuszczamy nawiasy, uważając na minus przed pierwszym nawiasem
    why: 'Pierwszy nawias daje $-x + 1$, a drugi przepisujemy bez zmian jako $+2x + 4$.'
  - eq: -x + 1 + 2x + 4 = 9
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy $-x + 2x = x$ oraz $1 + 4 = 5$.'
  - eq: x + 5 = 9
    op: 'Odejmujemy $5$ od obu stron równania'
    why: 'Otrzymujemy kandydata $x = 4$, którego musimy porównać z przedziałem $[-2;\, 1)$.'
  - eq: x = 4
    note: 'Liczba $4$ NIE należy do przedziału $[-2;\, 1)$, dlatego w przedziale II odrzucamy kandydata $x = 4$ ($S_{\text{II}} = \emptyset$).'
    op: 'Przechodzimy do przedziału III: $x \in [1;\, +\infty)$'
    why: 'Dla $x \ge 1$ oba wyrażenia pod wartościami bezwzględnymi są nieujemne.'
  - label: 'Krok 4 – Przypadek III: $x \in [1;\, +\infty)$'
    eq: (x - 1) + (2x + 4) = 9
    op: Redukujemy wyrazy podobne
    why: 'Łączymy $x + 2x = 3x$ oraz $-1 + 4 = 3$.'
  - eq: 3x + 3 = 9
    op: 'Odejmujemy $3$ od obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, otrzymując $9 - 3 = 6$.'
  - eq: 3x = 6
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy kandydata w przedziale III i sprawdzamy jego przynależność do $[1;\, +\infty)$.'
  - eq: x = 2
    note: 'Liczba $2$ należy do przedziału $[1;\, +\infty)$, więc $x_2 = 2$ jest drugim rozwiązaniem.'
    op: Łączymy wyniki ze wszystkich trzech przedziałów
    why: 'Suma zbiorów $\{-4\} \cup \emptyset \cup \{2\}$ daje pełny zbiór rozwiązań równania.'
result: 'Równanie $\lvert x - 1 \rvert + \lvert 2x + 4 \rvert = 9$ ma dwa rozwiązania: $x \in \{-4,\, 2\}$.'
```

```reveal
title: 'Zadanie 2: Nierówność z tożsamością w środkowym przedziale'
prompt: 'Rozwiąż nierówność $\lvert x + 3 \rvert + \lvert x - 1 \rvert < 6$.'
hint: 'Miejscami zerowymi są $-3$ oraz $1$. Zwróć uwagę na przedział środkowy $[-3;\, 1)$, w którym niewiadoma $x$ zniknie, oraz na sklejanie sąsiednich przedziałów w kroku końcowym.'
steps:
  - label: Krok 1 – Podział osi liczbowej
    text: 'Miejsca zerowe wyrażeń $x + 3$ oraz $x - 1$ wynoszą odpowiednio $-3$ oraz $1$.'
    eq: '\text{I: } (-\infty;\, -3), \qquad \text{II: } [-3;\, 1), \qquad \text{III: } [1;\, +\infty)'
    op: 'Rozwiązujemy nierówność w przedziale I: $x \in (-\infty;\, -3)$'
    why: 'W przedziale $(-\infty;\, -3)$ oba wyrażenia $x + 3$ oraz $x - 1$ są ujemne.'
  - label: 'Krok 2 – Przypadek I: $x \in (-\infty;\, -3)$'
    eq: -(x + 3) - (x - 1) < 6
    op: Opuszczamy nawiasy, pamiętając o minusie przed każdym z nich
    why: 'Znak minus przed pierwszym nawiasem daje $-x - 3$, a przed drugim daje $-x + 1$.'
  - eq: -x - 3 - x + 1 < 6
    op: Redukujemy wyrazy podobne po lewej stronie
    why: 'Łączymy $-x - x = -2x$ oraz $-3 + 1 = -2$.'
  - eq: -2x - 2 < 6
    op: 'Dodajemy $2$ do obu stron nierówności'
    why: 'Przenosimy wyraz wolny na prawą stronę, dostając $6 + 2 = 8$.'
  - eq: -2x < 8
    op: 'Dzielimy obie strony przez $-2$ i odwracamy znak nierówności'
    why: 'Dzielenie nierówności przez ujemną liczbę $-2$ zmienia znak z $<$ na $>$.'
  - eq: x > -4
    note: 'Część wspólna z założeniem przedziału I: $(-4;\, +\infty) \cap (-\infty;\, -3) = (-4;\, -3)$.'
    op: 'Rozwiązujemy nierówność w przedziale II: $x \in [-3;\, 1)$'
    why: 'Dla $x \in [-3;\, 1)$ wyrażenie $x + 3$ jest nieujemne, a wyrażenie $x - 1$ jest ujemne.'
  - label: 'Krok 3 – Przypadek II: $x \in [-3;\, 1)$'
    eq: (x + 3) - (x - 1) < 6
    op: Opuszczamy nawiasy, zmieniając znaki w drugim nawiasie
    why: 'Znak minus przed nawiasem $(x - 1)$ daje $-x + 1$.'
  - eq: x + 3 - x + 1 < 6
    op: Redukujemy wyrazy podobne
    why: 'Wyrazy $x$ i $-x$ znoszą się wzajemnie, a $3 + 1 = 4$.'
  - eq: 4 < 6
    note: 'Nierówność $4 < 6$ jest zawsze prawdziwa, więc cały przedział II należy do zbioru rozwiązań: $S_{\text{II}} = [-3;\, 1)$.'
    op: 'Rozwiązujemy nierówność w przedziale III: $x \in [1;\, +\infty)$'
    why: 'Dla $x \ge 1$ oba wyrażenia pod wartościami bezwzględnymi są nieujemne.'
  - label: 'Krok 4 – Przypadek III: $x \in [1;\, +\infty)$'
    eq: (x + 3) + (x - 1) < 6
    op: Opuszczamy nawiasy i redukujemy wyrazy podobne
    why: 'Łączymy $x + x = 2x$ oraz $3 - 1 = 2$.'
  - eq: 2x + 2 < 6
    op: 'Odejmujemy $2$ od obu stron nierówności'
    why: 'Przenosimy wyraz wolny na prawą stronę, otrzymując $6 - 2 = 4$.'
  - eq: 2x < 4
    op: 'Dzielimy obie strony przez dodatnią liczbę $2$'
    why: 'Dzielenie przez liczbę dodatnią zachowuje zwrot znaku nierówności $<$.'
  - eq: x < 2
    note: 'Część wspólna z założeniem przedziału III: $(-\infty;\, 2) \cap [1;\, +\infty) = [1;\, 2)$.'
    op: Wyznaczamy sumę zbiorów rozwiązań ze wszystkich trzech przedziałów
    why: 'Przedziały $(-4;\, -3)$, $[-3;\, 1)$ oraz $[1;\, 2)$ stykają się dokładnie w punktach $-3$ oraz $1$ (oba punkty są domknięte po prawej stronie styku), więc sklejają się w jeden otwarty przedział.'
result: 'Zbiorem rozwiązań nierówności $\lvert x + 3 \rvert + \lvert x - 1 \rvert < 6$ jest przedział $x \in (-4;\, 2)$.'
```

```reveal
title: 'Zadanie 3: Równanie z zagnieżdżoną wartością bezwzględną'
prompt: 'Rozwiąż równanie $\lvert \lvert x + 1 \rvert - 4 \rvert = 2$.'
hint: 'Zdejmij najpierw zewnętrzną wartość bezwzględną: wyrażenie $\lvert x + 1 \rvert - 4$ musi być równe $2$ albo $-2$. Następnie wyizoluj $\lvert x + 1 \rvert$ w obu gałęziach.'
steps:
  - label: Krok 1 – Zdjęcie zewnętrznej wartości bezwzględnej
    eq: '\lvert x + 1 \rvert - 4 = 2 \qquad \text{lub} \qquad \lvert x + 1 \rvert - 4 = -2'
    op: 'Dodajemy $4$ do obu stron w każdym z dwóch równań'
    why: 'Izolujemy wewnętrzną wartość bezwzględną $\lvert x + 1 \rvert$, aby móc zastosować definicję po raz drugi.'
  - label: Krok 2 – Izolacja wewnętrznej wartości bezwzględnej
    eq: '\lvert x + 1 \rvert = 6 \qquad \text{lub} \qquad \lvert x + 1 \rvert = 2'
    op: Zdejmujemy wewnętrzną wartość bezwzględną w obu gałęziach
    why: 'Ponieważ obie liczby po prawej stronie ($6$ oraz $2$) są dodatnie, każde równanie rozgałęzia się na dwie możliwości.'
  - label: Krok 3 – Cztery równania liniowe
    eq: 'x + 1 = -6 \quad \text{lub} \quad x + 1 = 6 \quad \text{lub} \quad x + 1 = -2 \quad \text{lub} \quad x + 1 = 2'
    op: 'Odejmujemy $1$ od obu stron w każdym z czterech równań'
    why: 'Wyznaczamy wszystkie cztery wartości niewiadomej $x$.'
  - eq: 'x = -7 \quad \text{lub} \quad x = 5 \quad \text{lub} \quad x = -3 \quad \text{lub} \quad x = 1'
    note: 'Sprawdzenie dla $x = -3$: najpierw $\lvert -3 + 1 \rvert = 2$, a następnie $\lvert 2 - 4 \rvert = 2$. Pozostałe trzy wartości również dają $2$.'
result: 'Równanie $\lvert \lvert x + 1 \rvert - 4 \rvert = 2$ ma cztery rozwiązania: $x \in \{-7,\, -3,\, 1,\, 5\}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Na jakie trzy przedziały należy podzielić oś liczbową, aby rozwiązać równanie $\lvert 2x - 6 \rvert + \lvert x + 5 \rvert = 10$ metodą przedziałów?'
    options:
      - text: '$(-\infty;\, -6)$, $[-6;\, 5)$ oraz $[5;\, +\infty)$'
        feedback: 'Sprawdź oba miejsca zerowe: z równania $2x - 6 = 0$ wynika $x = 3$ (a nie $-6$), natomiast z równania $x + 5 = 0$ wynika $x = -5$ (a nie $5$).'
      - text: '$(-\infty;\, -5)$, $[-5;\, 6)$ oraz $[6;\, +\infty)$'
        feedback: 'Z równania $2x - 6 = 0$ po podzieleniu przez $2$ otrzymujesz $x = 3$, a nie $x = 6$.'
      - text: '$(-\infty;\, -5)$, $[-5;\, 3)$ oraz $[3;\, +\infty)$'
        correct: true
      - text: '$(-\infty;\, 3)$, $[3;\, 5)$ oraz $[5;\, +\infty)$'
        feedback: 'Wyrażenie $x + 5$ zeruje się dla liczby ujemnej $x = -5$, a nie dla $x = 5$.'
    explanation: |
      Wyznaczamy miejsca zerowe obu wyrażeń pod wartościami bezwzględnymi. Z pierwszego równania $2x - 6 = 0$ dodajemy $6$ do obu stron ($2x = 6$), a następnie dzielimy przez $2$ i otrzymujemy:

      $$
      x = 3
      $$

      Z drugiego równania $x + 5 = 0$ odejmujemy $5$ od obu stron i otrzymujemy:

      $$
      x = -5
      $$

      Ustawiamy miejsca zerowe rosnąco ($-5 < 3$) i otrzymujemy przedziały $(-\infty;\, -5)$, $[-5;\, 3)$ oraz $[3;\, +\infty)$.
  - question: 'Podczas rozwiązywania nierówności $\lvert x - 2 \rvert + \lvert x + 1 \rvert \le 5$ w przedziale $[-1;\, 2)$ otrzymano prawdziwą nierówność liczbową $3 \le 5$. Jaki jest poprawny wniosek dla tego przypadku?'
    options:
      - text: 'Każda liczba z rozważanego przedziału $[-1;\, 2)$ spełnia nierówność, więc rozwiązaniem w tym przypadku jest cały przedział $[-1;\, 2)$.'
        correct: true
      - text: 'Rozwiązaniem całej nierówności jest zbiór wszystkich liczb rzeczywistych $\mathbb{R}$.'
        feedback: 'Wzór bez modułów obowiązywał wyłącznie przy założeniu $x \in [-1;\, 2)$! Poza tym przedziałem wyrażenia mają inne znaki – na przykład dla $x = 10$ mamy $\lvert 8 \rvert + \lvert 11 \rvert = 19$, co nie jest mniejsze ani równe $5$.'
      - text: 'W przedziale $[-1;\, 2)$ nie ma żadnego rozwiązania, ponieważ niewiadoma $x$ zniknęła.'
        feedback: 'Zniknięcie niewiadomej daje brak rozwiązań tylko przy sprzeczności (np. $7 \le 5$). Nierówność $3 \le 5$ jest prawdziwa dla każdego $x$ z przedziału $[-1;\, 2)$.'
      - text: 'Rozwiązaniem w tym przedziale jest pojedyncza liczba $x = 3$.'
        feedback: 'Liczba $3$ po lewej stronie to stała wartość sumy modułów na całym przedziale $[-1;\, 2)$, a nie wartość niewiadomej $x$.'
    explanation: 'Ponieważ nierówność $3 \le 5$ jest prawdziwa dla każdego $x$, bierzemy część wspólną zbioru $\mathbb{R}$ z założeniem przedziału $[-1;\, 2)$. Wynikiem w tym przypadku jest dokładnie przedział $[-1;\, 2)$.'
  - question: 'Jaką uproszczoną postać przyjmuje wyrażenie $\lvert x - 5 \rvert - \lvert x + 2 \rvert$ dla liczb $x$ z przedziału $(-\infty;\, -2)$?'
    options:
      - text: '$-2x + 3$'
        feedback: 'Prawdopodobnie drugi moduł opuszczono ze znakiem plus zamiast minus. Dla $x < -2$ wyrażenie $x + 2$ jest ujemne, więc $\lvert x + 2 \rvert = -(x + 2)$.'
      - text: '$-7$'
        feedback: 'Sprawdź dla liczby testowej $x = -10$: $\lvert -10 - 5 \rvert - \lvert -10 + 2 \rvert = 15 - 8 = 7$, a nie $-7$. Znak podwójnego minusa zmienia $-(-x - 2)$ w $+x + 2$.'
      - text: '$2x - 7$'
        feedback: 'W przedziale $(-\infty;\, -2)$ wyrażenie $x - 5$ jest ujemne, więc $\lvert x - 5 \rvert = -(x - 5) = -x + 5$.'
      - text: '$7$'
        correct: true
    explanation: |
      Dla $x \in (-\infty;\, -2)$ oba wyrażenia $x - 5$ oraz $x + 2$ są ujemne, dlatego przed każdym z nich stawiamy minus w nawiasie:

      $$
      \lvert x - 5 \rvert - \lvert x + 2 \rvert = -(x - 5) - \bigl(-(x + 2)\bigr)
      $$

      Zamieniamy podwójny minus na plus i opuszczamy oba nawiasy:

      $$
      -(x - 5) + (x + 2) = -x + 5 + x + 2
      $$

      Składniki $-x$ oraz $+x$ znoszą się wzajemnie, więc po dodaniu liczb $5 + 2$ otrzymujemy:

      $$
      \lvert x - 5 \rvert - \lvert x + 2 \rvert = 7
      $$
  - question: 'Jakie są wszystkie rozwiązania równania $\lvert 3x - 2 \rvert = \lvert x + 6 \rvert$?'
    options:
      - text: '$x = 4$ (tylko jedno rozwiązanie)'
        feedback: 'Równanie $\lvert A \rvert = \lvert B \rvert$ ma dwie gałęzie: oprócz $A = B$ musisz także rozwiązać przypadek $A = -B$.'
      - text: '$x \in \{-1,\, 4\}$'
        correct: true
      - text: '$x \in \{1,\, 4\}$'
        feedback: 'Sprawdź liczbę $x = 1$: po lewej stronie mamy $\lvert 3 \cdot 1 - 2 \rvert = 1$, a po prawej $\lvert 1 + 6 \rvert = 7$. W drugim przypadku równanie $3x - 2 = -x - 6$ daje $4x = -4$, czyli $x = -1$.'
      - text: '$x \in \{-4,\, 1\}$'
        feedback: 'Pomylono znaki obu rozwiązań. Podstaw $x = 4$: po obu stronach otrzymasz $10$, natomiast dla $x = -1$ po obu stronach otrzymasz $5$.'
    explanation: |
      Równość dwóch wartości bezwzględnych $\lvert A \rvert = \lvert B \rvert$ rozbijamy na dwa przypadki: $A = B$ lub $A = -B$.

      Przypadek pierwszy ($3x - 2 = x + 6$):

      $$
      2x = 8
      $$

      $$
      x = 4
      $$

      Przypadek drugi:

      $$
      3x - 2 = -(x + 6)
      $$

      Opuszczamy nawias po prawej stronie:

      $$
      3x - 2 = -x - 6
      $$

      Dodajemy $x$ oraz $2$ do obu stron równania:

      $$
      4x = -4
      $$

      Dzielimy obie strony przez $4$:

      $$
      x = -1
      $$

      Zbiorem rozwiązań równania jest zbiór $\{-1,\, 4\}$.
```

## Podsumowanie

- Metoda przedziałów pozwala zamienić równanie lub nierówność z dwiema wartościami bezwzględnymi na trzy proste równania lub nierówności liniowe dzięki podziałowi osi w miejscach zerowych wyrażeń pod modułem.
- Przy opuszczaniu wartości bezwzględnej zawsze wstawiaj nawiasy (szczególnie przy odejmowaniu modułów: $-\lvert W \rvert$ dla $W < 0$ zamienia się w $-\bigl(-W\bigr) = +W$).
- W każdym przedziale wynik z równania lub nierówności liniowej musisz przeciąć (część wspólna $\cap$) z założeniem tego przedziału – kandydatów spoza przedziału odrzucasz, a prawdziwa równość lub nierówność bez niewiadomej $x$ daje cały rozważany przedział (nie całe $\mathbb{R}$).
- Ostateczny zbiór rozwiązań to suma ($\cup$) zbiorów otrzymanych ze wszystkich przedziałów; sąsiadujące przedziały stykające się w punkcie należącym do co najmniej jednego z nich (czyli domkniętym po jednej stronie styku) sklejamy w jeden przedział.
- Równanie postaci $\lvert A \rvert = \lvert B \rvert$ rozwiązujesz bez przedziałów z warunku $A = B$ lub $A = -B$, a równanie z zagnieżdżonym modułem rozwiązujesz przez zdejmowanie kolejnych warstw od zewnątrz do środka.
