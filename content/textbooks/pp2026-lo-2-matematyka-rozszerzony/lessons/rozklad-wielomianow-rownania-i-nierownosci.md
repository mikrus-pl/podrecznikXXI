---
title: "Pierwiastki całkowite, rozkład wielomianów oraz równania i nierówności wielomianowe i wymierne"
requirements: ["II.2", "II.3", "III.1", "III.2", "III.7"]
minutes: 45
status: szkic
goals:
  - wyznaczysz kandydatów na pierwiastki całkowite wielomianu o współczynnikach całkowitych i uzasadnisz, dlaczego dzielą one wyraz wolny,
  - rozłożysz wielomian stopnia co najwyżej czwartego na czynniki metodą wyłączania wspólnego czynnika, grupowania wyrazów oraz twierdzenia o pierwiastkach całkowitych,
  - rozwiążesz równania i nierówności wielomianowe, uwzględniając parzystą i nieparzystą krotność pierwiastków na wykresie znaków,
  - rozwiążesz równania i nierówności wymierne z pełną kontrolą dziedziny, zamieniając iloraz na iloczyn bez mnożenia przez mianownik.
keywords: [pierwiastek całkowity, rozkład wielomianu na czynniki, grupowanie wyrazów, nierówność wielomianowa, krotność pierwiastka, wykres znaków, równanie wymierne, nierówność wymierna, dziedzina]
---

## Gdy wyróżnik przestaje wystarczać – dlaczego rozkładamy wielomiany?

Wyobraź sobie firmę produkującą opakowania, której wynik finansowy (w tysiącach złotych) po wyprodukowaniu $x$ tysięcy sztuk opisuje wielomian trzeciego stopnia:

$$
W(x) = x^3 - 2x^2 - 5x + 6
$$

Chcemy odpowiedzieć na dwa pytania: dla jakiej produkcji firma wychodzi dokładnie na zero ($W(x) = 0$) oraz dla jakich wielkości produkcji osiąga dodatni zysk ($W(x) > 0$)?

Dla równania kwadratowego wystarczyłby wyróżnik $\Delta$, ale tutaj pojawia się trzecia potęga $x^3$, a w bardziej złożonych modelach nawet $x^4$. Gdyby jednak zapisać wielomian $W(x)$ w **postaci iloczynowej** (czyli jako iloczyn prostych czynników liniowych):

$$
W(x) = (x - 1)(x + 2)(x - 3)
$$

oba pytania stają się natychmiast przejrzyste. Z postaci iloczynowej odczytujesz od razu **miejsca zerowe** (pierwiastki) wielomianu ($x = 1$, $x = -2$, $x = 3$) i dokładnie określasz przedziały, na których cały iloczyn jest dodatni lub ujemny.

Ten sam schemat badania znaków wielomianów i ułamków algebraicznych służy w ekonomii do wyznaczania progów rentowności, w fizyce do analizy równowagi i stabilności, a w dalszej matematyce do badania pochodnych funkcji. W tej lekcji nauczysz się rozkładać wielomiany do czwartego stopnia na czynniki oraz rozwiązywać równania i nierówności wielomianowe i wymierne.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty z zakresu podstawowego
prompt: Wybierz kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia, na których dziś budujemy.
tabs:
  - label: Zerowy iloczyn
    text: 'Iloczyn czynników rzeczywistych jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników jest równy zero. Zasada ta działa wyłącznie wtedy, gdy po jednej stronie równania stoi czysty iloczyn, a po drugiej zero.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Wyłączanie przed nawias
    text: 'Wspólny czynnik liczbowy lub potęgę niewiadomej $x$ wyłączamy przed nawias, korzystając z rozdzielności mnożenia względem dodawania: $ab + ac = a(b + c)$. Dzięki temu suma zamienia się w iloczyn.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Dziedzina ułamka
    text: 'W wyrażeniu wymiernym $\frac{P(x)}{Q(x)}$ mianownik $Q(x)$ nie może być równy zero. Dlatego przed przekształcaniem równania lub nierówności wymiernej wyznaczamy dziedzinę $D$, rozwiązując warunek $Q(x) \neq 0$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Na poziomie podstawowym równania wielomianowe były już zapisane w postaci iloczynowej albo wymagały wyłączenia jednego jednomianu. Dziś nauczysz się samodzielnie rozkładać wielomiany do czwartego stopnia na czynniki oraz badać znak całego iloczynu i ilorazu w nierównościach.'
```

## Pierwiastki całkowite wielomianu – dlaczego dzielą wyraz wolny?

Wróćmy do wielomianu $W(x) = x^3 - 2x^2 - 5x + 6$. Czy wśród nieskończenie wielu liczb całkowitych musimy zgadywać na ślepo, która liczba wyzeruje wielomian $W(x)$? Nie – sama budowa wielomianu zawęża poszukiwania do kilku kandydatów.

Załóżmy, że pewna liczba całkowita $k \in \mathbb{Z}$ jest pierwiastkiem wielomianu $W(x)$, czyli spełnia równość $W(k) = 0$:

$$
k^3 - 2k^2 - 5k + 6 = 0
$$

Przenieśmy wyraz wolny $6$ na prawą stronę równania, a po lewej stronie wyłączmy liczbę $k$ przed nawias:

$$
k(k^2 - 2k - 5) = -6
$$

Przyjrzyj się obu czynnikom po lewej stronie. Skoro liczba $k$ jest całkowita, to wyrażenie w nawiasie $(k^2 - 2k - 5)$ również jest **liczbą całkowitą**. Zatem iloczyn dwóch liczb całkowitych – mianowicie liczby $k$ oraz liczby $(k^2 - 2k - 5)$ – daje dokładnie $-6$. Z definicji podzielności wynika stąd, że liczba $k$ **musi być dzielnikiem liczby $-6$** (czyli jednocześnie dzielnikiem wyrazu wolnego $6$).

To samo rozumowanie działa dla każdego wielomianu o współczynnikach całkowitych.

```callout
kind: definicja
title: Twierdzenie o pierwiastkach całkowitych wielomianu
text: |
  Jeżeli wielomian $W(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ ma **wszystkie współczynniki całkowite** oraz niezerowy wyraz wolny $a_0 \neq 0$, to każdy pierwiastek całkowity $k \in \mathbb{Z}$ wielomianu $W(x)$ jest **dzielnikiem wyrazu wolnego $a_0$** (dodatnim albo ujemnym).

  Gdy wyraz wolny wynosi $a_0 = 0$, liczba $x = 0$ jest natychmiast pierwiastkiem wielomianu $W(x)$. Najpierw wyłączamy wtedy największą wspólną potęgę zmiennej $x$ przed nawias, a twierdzenie stosujemy do wielomianu pozostałego w nawiasie.
```

```callout
kind: uwaga
title: Dzielniki wyrazu wolnego to wyłącznie kandydaci
text: |
  Twierdzenie o pierwiastkach całkowitych gwarantuje tylko jedno: jeśli pierwiastek całkowity istnieje, to należy do zbioru dzielników wyrazu wolnego $a_0$. Nie gwarantuje jednak, że taki pierwiastek w ogóle istnieje!

  Dla wielomianu $P(x) = x^2 - 2$ dzielnikami wyrazu wolnego $-2$ są liczby $-2, -1, 1, 2$, ale żadna z tych liczb nie zeruje wielomianu $P(x)$: mamy $P(1) = -1$, $P(-1) = -1$, $P(2) = 2$ oraz $P(-2) = 2$. Wielomian $P(x)$ ma wyłącznie pierwiastki niewymierne: $-\sqrt{2}$ oraz $\sqrt{2}$.
```

Zobacz, jak w praktyce łączymy twierdzenie o pierwiastkach całkowitych z twierdzeniem Bézouta, aby rozłożyć wielomian $W(x) = x^3 - 2x^2 - 5x + 6$.

```derivation
title: Pierwiastki całkowite i rozkład wielomianu trzeciego stopnia
intro: 'Rozłóż wielomian na czynniki liniowe i wyznacz wszystkie jego pierwiastki.'
task: 'W(x) = x^3 - 2x^2 - 5x + 6'
idea: 'Pierwiastka całkowitego szukamy tylko wśród dzielników wyrazu wolnego $6$ (twierdzenie o pierwiastkach całkowitych). Gdy znajdziemy liczbę $r$, dla której $W(r) = 0$, twierdzenie Bézouta mówi, że $W(x)$ dzieli się przez $(x - r)$. Po podzieleniu zostaje trójmian kwadratowy, który rozkładamy za pomocą delty.'
steps:
  - eq: 'D_6 = \{-6,\; -3,\; -2,\; -1,\; 1,\; 2,\; 3,\; 6\}'
    op: 'Sprawdzamy najprostszego kandydata $x = 1$'
    why: 'Współczynniki są całkowite, więc każdy pierwiastek całkowity dzieli wyraz wolny $6$ – szansę ma tylko tych osiem liczb. Zaczynamy od $1$, bo każda potęga jedynki to $1$: $W(1)$ to po prostu suma współczynników.'
  - eq: 'W(1) = 1^3 - 2 \cdot 1^2 - 5 \cdot 1 + 6 = 1 - 2 - 5 + 6 = 0'
    op: 'Dzielimy $W(x)$ przez dwumian $(x - 1)$'
    why: 'Twierdzenie Bézouta: reszta z dzielenia $W(x)$ przez $(x - r)$ jest równa $W(r)$. Skoro $W(1) = 0$, reszta jest zerowa, więc $W(x) = (x - 1) \cdot Q(x)$, a iloraz $Q(x)$ ma stopień o jeden niższy.'
  - eq: 'W(x) = (x - 1)(x^2 - x - 6)'
    note: 'Ze schematu Hornera dla $x = 1$ i współczynników $1, -2, -5, 6$ otrzymujemy współczynniki ilorazu $1, -1, -6$ oraz resztę $0$.'
    op: 'Liczymy pierwiastki trójmianu $x^2 - x - 6$'
    why: 'Czynnik kwadratowy rozłożymy, gdy znajdziemy jego pierwiastki – wzorem z deltą.'
  - eq: '\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 1 + 24 = 25, \quad \sqrt{\Delta} = 5'
    op: 'Podstawiamy do wzorów na pierwiastki'
  - eq: 'x_2 = \frac{1 - 5}{2} = -2, \qquad x_3 = \frac{1 + 5}{2} = 3'
    op: 'Zapisujemy trójmian w postaci iloczynowej'
    why: 'Trójmian o współczynniku $a = 1$ i pierwiastkach $x_2$, $x_3$ to $(x - x_2)(x - x_3)$, czyli tu $(x + 2)(x - 3)$.'
final: 'W(x) = (x - 1)(x + 2)(x - 3)'
result: 'Wielomian $W(x)$ ma trzy pierwiastki całkowite: $-2$, $1$ oraz $3$. Wszystkie trzy należą do zbioru dzielników wyrazu wolnego $6$.'
```

## Wyłączanie wspólnego czynnika i grupowanie wyrazów w wielomianach do czwartego stopnia

Testowanie **dzielników wyrazu wolnego** (czyli liczb całkowitych dzielących bez reszty składnik bez zmiennej $x$) jest niezawodne, lecz przy dużym wyrazie wolnym bywa czasochłonne. Zanim zaczniesz podstawiać kolejne dzielniki, sprawdź **grupowanie wyrazów** – łączenie składników w pary i wyłączanie wspólnego czynnika z każdej pary tak, aby w obu nawiasach pojawił się ten sam dwumian.

Spójrz na wielomian $P(x) = x^3 + 3x^2 - 4x - 12$. W pierwszej parze wyrazów ($x^3 + 3x^2$) drugi współczynnik jest trzy razy większy od pierwszego. W drugiej parze wyrazów ($-4x - 12$) liczba $-12$ również jest trzy razy większa od $-4$! Po wyłączeniu $x^2$ z pierwszej pary i $-4$ z drugiej pary z obu nawiasów wyłania się ten sam dwumian $(x + 3)$:

$$
\begin{aligned}
x^3 + 3x^2 - 4x - 12 &= x^2(x + 3) - 4(x + 3) \\
&= (x + 3)(x^2 - 4) \\
&= (x + 3)(x - 2)(x + 2)
\end{aligned}
$$

Połączenie wyłączania wspólnego jednomianu z grupowaniem wyrazów pozwala sprawnie rozwiązywać równania czwartego stopnia.

```derivation
title: Równanie czwartego stopnia – wyłączanie czynnika i grupowanie
task: 'x^4 - 2x^3 - 9x^2 + 18x = 0'
idea: 'Iloczyn jest równy zero tylko wtedy, gdy któryś z czynników jest zerem – dlatego lewą stronę zamieniamy na iloczyn. Najpierw wyłączamy $x$, potem grupujemy wyrazy w nawiasie parami tak, żeby z obu par wyszedł ten sam dwumian.'
steps:
  - eq: 'x^4 - 2x^3 - 9x^2 + 18x = 0'
    op: 'Wyłączamy wspólny czynnik $x$ przed nawias'
    why: 'Każdy wyraz zawiera $x$. Wyłączamy go zamiast dzielić równanie przez $x$: dzielenie przez $x$ jest niedozwolone, gdy $x = 0$, i zgubiłoby pierwiastek $0$.'
  - eq: 'x(x^3 - 2x^2 - 9x + 18) = 0'
    op: 'W nawiasie z pierwszej pary wyłączamy $x^2$, a z drugiej $-9$'
    why: 'W obu parach drugi współczynnik to pierwszy razy $-2$: $x^3 - 2x^2 = x^2(x - 2)$ i $-9x + 18 = -9(x - 2)$. Wyłączamy $-9$ razem z minusem, żeby w obu nawiasach stał ten sam dwumian $(x - 2)$.'
  - eq: 'x\bigl(x^2(x - 2) - 9(x - 2)\bigr) = 0'
    op: 'Wyłączamy wspólny dwumian $(x - 2)$ przed nawias'
    why: 'Dwumian $(x - 2)$ jest czynnikiem obu składników, więc wyłączamy go jak zwykłą liczbę: $x^2 \cdot B - 9 \cdot B = (x^2 - 9) \cdot B$ (rozdzielność mnożenia).'
  - eq: 'x(x - 2)(x^2 - 9) = 0'
    op: 'Rozkładamy $x^2 - 9$ ze wzoru na różnicę kwadratów'
    why: '$x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$ – zostają same czynniki liniowe.'
  - eq: 'x(x - 2)(x - 3)(x + 3) = 0'
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn liczb jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden czynnik jest zerem – liczby różne od zera pomnożone przez siebie nigdy nie dadzą zera.'
  - eq: 'x = 0 \quad \text{lub} \quad x = 2 \quad \text{lub} \quad x = 3 \quad \text{lub} \quad x = -3'
final: 'x \in \{-3,\; 0,\; 2,\; 3\}'
```

```callout
kind: wskazowka
title: Kolejność strategii przy rozkładaniu wielomianu na czynniki
text: |
  1. **Wyłącz wspólny czynnik** (liczbę oraz największą wspólną potęgę zmiennej $x$) poza nawias.
  2. **Sprawdź grupowanie wyrazów i wzory skróconego mnożenia** (różnica kwadratów $a^2 - b^2$, suma i różnica sześcianów $a^3 \pm b^3$).
  3. **Jeśli grupowanie nie działa**, wyznacz pierwiastek całkowity wśród dzielników wyrazu wolnego i podziel wielomian przez dwumian $(x - a)$.
```

## Nierówności wielomianowe – krotność pierwiastka i wykres znaków

Gdy w zadaniu pojawia się nierówność (na przykład $W(x) \le 0$), musimy ustalić nie tylko miejsca zerowe wielomianu $W(x)$, lecz także znak wielomianu $W(x)$ na każdym przedziale pomiędzy tymi miejscami zerowymi.

```recap
title: Zanim rozwiążesz nierówność wyższego stopnia – odśwież przedziały i parabole
prompt: Nierówność wielomianowa jest naturalnym uogólnieniem nierówności kwadratowej.
tabs:
  - label: Nierówności kwadratowe
    text: 'Aby rozwiązać nierówność kwadratową $ax^2 + bx + c \le 0$, wyznaczamy miejsca zerowe trójmianu, szkicujemy parabolę zgodnie ze znakiem współczynnika $a$ i odczytujemy przedziały nad osią $OX$ lub pod osią $OX$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Wróć do nierówności kwadratowych
  - label: Przedziały na osi
    text: 'Nierówności ostre ($<$, $>$) wykluczają miejsca zerowe (kółko otwarte, nawias okrągły), a nierówności nieostre ($\le$, $\ge$) włączają miejsca zerowe (kółko zamalowane, nawias kwadratowy).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Dla wielomianów trzeciego i czwartego stopnia zamiast paraboli szkicujemy uproszczony wykres znaków (tzw. metodę wężyka). O tym, czy linia przechodzi na drugą stronę osi $OX$, czy się od niej odbija, decyduje krotność pierwiastka.'
```

### Dlaczego przy parzystej krotności znak się NIE zmienia?

**Krotność pierwiastka** to wykładnik potęgi, z jaką odpowiadający mu czynnik $(x - r)$ występuje w pełnym rozkładzie wielomianu na czynniki – na przykład w zapisie $(x - 2)^2$ pierwiastek $x = 2$ ma krotność $2$ (jest pierwiastkiem podwójnym). Porównaj dwa czynniki w pobliżu ich miejsca zerowego $x = 2$: czynnik $(x - 2)^1$ (krotność nieparzysta, równa $1$) oraz czynnik $(x - 2)^2$ (krotność parzysta, równa $2$). Podstawmy dwie liczby leżące po przeciwnych stronach dwójki – najpierw $x = 2{,}1$, a potem $x = 1{,}9$:

- dla czynnika $(x - 2)^1$: przy $x = 2{,}1$ otrzymujemy $+0{,}1 > 0$, a przy $x = 1{,}9$ otrzymujemy $-0{,}1 < 0$ – **znak zmienia się na przeciwny**,
- dla czynnika $(x - 2)^2$: przy $x = 2{,}1$ otrzymujemy $(+0{,}1)^2 = +0{,}01 > 0$, a przy $x = 1{,}9$ otrzymujemy $(-0{,}1)^2 = +0{,}01 > 0$ – **znak pozostaje dodatni** po obu stronach dwójki!

Ponieważ parzysta potęga zamienia minus w plus, przejście zmiennej $x$ przez pierwiastek parzystokrotny nie zmienia znaku całego iloczynu – krzywa dotyka osi $OX$ i **odbija się** z powrotem na tę samą stronę. Z kolei potęga nieparzysta zachowuje znak ujemny, więc w pierwiastku nieparzystokrotnym krzywa **przebija** oś $OX$.

### Dlaczego wykres znaków zaczynamy zawsze z prawej strony?

**Wykres znaków** (zwany potocznie **wężykiem wielomianowym**) to uproszczony szkic krzywej, który zachowuje dokładne miejsca zerowe i znaki wielomianu, ale pomija skalę wysokości łuków. Dla bardzo dużej liczby dodatniej (na przykład $x = 1000$), większej od wszystkich pierwiastków wielomianu $W(x) = a_n (x - r_1)^{k_1} \dots (x - r_m)^{k_m}$, każda różnica $(x - r_i)$ jest dodatnia. O znaku wielomianu na prawo od największego pierwiastka decyduje więc wyłącznie **współczynnik wiodący** $a_n$ (liczba stojąca przy najwyższej potędze zmiennej $x$): startujemy **nad osią $OX$**, gdy $a_n > 0$, oraz **pod osią $OX$**, gdy $a_n < 0$.

Przetestuj zmianę krotności pierwiastków oraz znaku współczynnika wiodącego na interaktywnym wykresie znaków.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Wężyk znaków i krotność pierwiastka
caption: 'Wężyk ma te same miejsca zerowe i znaki co wielomian – tylko wysokości łuków nie są w skali. Przycisk „Rysuj wężyk” rysuje go od prawej strony. Suwakami zmienisz krotności kolejnych czynników.'
height: 460
params: { tryb: znaki, przyklad: zysk, nierownosc: brak, znak: '+', k1: 1, k2: 1, k3: 1 }
controls:
  - { id: k1, label: 'Krotność 1. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: k2, label: 'Krotność 2. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: k3, label: 'Krotność 3. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: znak
    label: Współczynnik wiodący
    type: choice
    value: '+'
    options: [{ value: '+', label: 'dodatni' }, { value: '−', label: 'ujemny' }]
  - id: nierownosc
    label: Nierówność
    type: choice
    value: brak
    options: [{ value: brak, label: 'brak' }, { value: '>', label: '> 0' }, { value: '≥', label: '≥ 0' }, { value: '<', label: '< 0' }, { value: '≤', label: '≤ 0' }]
steps:
  - title: Trzy pierwiastki jednokrotne
    text: '$W(x) = (x - 1)(x + 2)(x - 3)$. Dla bardzo dużych $x$ wszystkie nawiasy są dodatnie, więc wężyk startuje z prawej **nad** osią i przy każdym pierwiastku przebija oś.'
    focus: wykres
    state: { przyklad: zysk, nierownosc: brak, znak: '+', k1: 1, k2: 1, k3: 1 }
  - title: Gdzie W(x) > 0
    text: 'Tam, gdzie wężyk jest nad osią: $W(x) > 0$ dla $x \in (-2;\; 1) \cup (3;\; +\infty)$.'
    focus: rozwiazanie
    state: { przyklad: zysk, nierownosc: '>', znak: '+', k1: 1, k2: 1, k3: 1 }
  - title: Pierwiastek podwójny
    text: 'W $x(x - 1)^2(x + 2)$ czynnik $(x - 1)$ występuje dwa razy. Kwadrat nie zmienia znaku, więc przy $x = 1$ wężyk dotyka osi i **odbija się**. Naciśnij „Rysuj wężyk”.'
    focus: pierwiastki
    state: { przyklad: krotnosc, nierownosc: brak, znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: 'x(x − 1)²(x + 2) ≤ 0'
    text: 'Pod osią tylko $(-2;\; 0)$, a na osi trzy punkty zerowe. Nierówność nieostra zabiera je wszystkie: $[-2;\; 0] \cup \{1\}$.'
    focus: rozwiazanie
    state: { przyklad: krotnosc, nierownosc: '≤', znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: Nierówność ostra gubi punkt
    text: 'Dla $< 0$ punkty zerowe odpadają – razem z izolowanym punktem $1$. Zostaje $(-2;\; 0)$.'
    focus: rozwiazanie
    state: { przyklad: krotnosc, nierownosc: '<', znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: Twoja kolej
    text: 'Zmieniaj krotności i znak współczynnika wiodącego. Krotność nieparzysta – przebicie, parzysta – odbicie. Ujemny współczynnik – start z prawej pod osią.'
    state: { przyklad: krotnosc, nierownosc: brak, znak: '−', k1: 3, k2: 2, k3: 1 }
parts:
  - id: wzor
    name: Postać iloczynowa
    text: 'Wielomian rozłożony na czynniki liniowe z krotnościami.'
  - id: wykres
    name: Wężyk
    text: 'Schematyczny wykres: te same miejsca zerowe, znaki i krotności, wysokości łuków nie w skali.'
  - id: pierwiastki
    name: Pierwiastki i krotności
    text: 'Pod każdym pierwiastkiem jego krotność $k$. Pełne kółko – punkt należy do rozwiązania.'
  - id: znaki
    name: Znaki przedziałów
    text: 'Znak wielomianu między kolejnymi pierwiastkami.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Grube odcinki na osi i zapis zbioru.'
  - id: rysuj
    name: Rysuj wężyk
    text: 'Rysuje wężyk od prawej strony; w trakcie można go zatrzymać.'
  - id: os
    name: Oś liczbowa
    text: 'Oś $x$ – na niej czytamy rozwiązanie.'
```

```derivation
title: Nierówność wielomianowa z pierwiastkiem podwójnym
task: 'x^4 - 3x^2 + 2x \le 0'
idea: 'Znak iloczynu łatwo odczytać, gdy znamy wszystkie czynniki. Dlatego lewą stronę rozkładamy na czynniki liniowe (wyłączenie $x$, pierwiastek całkowity i dzielenie, delta), a potem rysujemy wykres znaków: w pierwiastku krotności nieparzystej znak się zmienia, w pierwiastku krotności parzystej – nie.'
steps:
  - eq: 'x^4 - 3x^2 + 2x \le 0'
    op: 'Wyłączamy $x$ przed nawias'
    why: 'Każdy wyraz lewej strony zawiera $x$, a po prawej stronie jest już zero – zostaje zamienić lewą stronę na iloczyn.'
  - eq: 'x(x^3 - 3x + 2) \le 0'
    op: 'Dzielimy $P(x) = x^3 - 3x + 2$ przez $(x - 1)$'
    why: 'Pierwiastka całkowitego szukamy wśród dzielników wyrazu wolnego $2$: $-2, -1, 1, 2$. Już $P(1) = 1^3 - 3 \cdot 1 + 2 = 0$, więc z twierdzenia Bézouta $P(x)$ dzieli się bez reszty przez $(x - 1)$.'
  - eq: 'x(x - 1)(x^2 + x - 2) \le 0'
    note: 'Iloraz $x^2 + x - 2$ pochodzi z dzielenia wielomianu $x^3 - 3x + 2$ przez dwumian $(x - 1)$ (ze schematu Hornera dla $x = 1$ i współczynników $1, 0, -3, 2$ dostajemy $1, 1, -2$ oraz resztę $0$).'
    op: 'Rozkładamy trójmian $x^2 + x - 2$ na czynniki'
    why: 'Trójmian o współczynniku $a = 1$ i pierwiastkach $x_1$, $x_2$ to $(x - x_1)(x - x_2)$. Tu $\Delta = 1^2 - 4 \cdot 1 \cdot (-2) = 9$, $\sqrt{\Delta} = 3$, więc pierwiastki to $\frac{-1 - 3}{2} = -2$ i $\frac{-1 + 3}{2} = 1$.'
  - eq: 'x(x - 1)(x - 1)(x + 2) \le 0'
    op: 'Dwa jednakowe czynniki zapisujemy jako kwadrat'
    why: 'Czynnik $(x - 1)$ występuje dwa razy, więc $x = 1$ jest pierwiastkiem dwukrotnym. Ta krotność zdecyduje o wykresie znaków w punkcie $1$.'
  - eq: 'x(x - 1)^2(x + 2) \le 0'
    op: 'Rysujemy wykres znaków od prawej strony, zaczynając nad osią $OX$'
    why: 'Daleko na prawo każdy czynnik jest dodatni, więc o znaku decyduje współczynnik przy $x^4$, czyli $1 > 0$. W $x = 0$ i $x = -2$ (krotność $1$) wykres przecina oś, a w $x = 1$ (krotność $2$) tylko jej dotyka i odbija – kwadrat po obu stronach jedynki jest dodatni.'
  - eq: 'x(x - 1)^2(x + 2) < 0 \iff x \in (-2;\; 0)'
    op: 'Dołączamy miejsca zerowe $-2$, $0$ i $1$'
    why: 'Nierówność jest nieostra ($\le 0$), więc liczby, dla których iloczyn jest równy $0$, też ją spełniają – także odosobniony punkt $x = 1$, choć po obu jego stronach wykres jest nad osią.'
final: 'x \in [-2;\; 0] \cup \{1\}'
```

```text
     (+)                     (+)       (+)
  \                       /       \   /
---*---------------------*---------*--------> OX
  -2         (-)         0         1 (odbicie!)
    \___________________/
```

```callout
kind: uwaga
title: Nie zgub izolowanego punktu w nierówności nieostrej!
text: 'Na powyższym rysunku po obu stronach liczby $x = 1$ wielomian przyjmuje wartości dodatnie, lecz w samym punkcie $x = 1$ jego wartość wynosi $0$. W nierówności nieostrej ($\le 0$) taki **punkt izolowany** (pojedyncza liczba otoczona liczbami niespełniającymi nierówności) nadal spełnia warunek $0 \le 0$ i trafia do odpowiedzi jako $\{1\}$. W nierówności ostrej ($< 0$) warunek $0 < 0$ nie zachodzi, więc zostaje wyłącznie przedział $(-2;\; 0)$.'
```

## Równania i nierówności wymierne – dlaczego iloraz zamieniamy na iloczyn?

Zobacz na konkretnym przykładzie, dlaczego w **nierówności wymiernej** nie wolno mnożyć obu stron przez mianownik. Rozważ nierówność:

$$
\frac{x - 3}{x + 1} > 0
$$

Gdyby ktoś pomnożył obie strony przez $(x + 1)$ i napisał $x - 3 > 0$, otrzymałby wyłącznie $x > 3$. Podstawmy jednak liczbę $x = -2$ do nierówności wyjściowej:

$$
\frac{-2 - 3}{-2 + 1} = \frac{-5}{-1} = 5 > 0
$$

Liczba $-2$ spełnia nierówność wyjściową, a zniknęła z odpowiedzi! Dlaczego? Ponieważ dla $x = -2$ mianownik $x + 1$ jest **ujemny** (wynosi $-1$), a mnożenie nierówności przez liczbę ujemną odwraca znak nierówności z $>$ na $<$. Skoro przed rozwiązaniem nierówności nie znamy znaku mianownika $x + 1$, mnożenie przez mianownik prowadzi do błędnego wyniku.

### Bezpieczna zamiana: mnożenie przez kwadrat mianownika

Dla każdego $x$ należącego do dziedziny ($Q(x) \neq 0$) kwadrat mianownika $[Q(x)]^2$ jest liczbą **ściśle dodatnią**. Mnożenie obu stron nierówności $\frac{P(x)}{Q(x)} > 0$ przez liczbę ściśle dodatnią $[Q(x)]^2$ nigdy nie zmienia zwrotu nierówności i przekształca ułamek w wielomian:

$$
\frac{P(x)}{Q(x)} > 0 \iff P(x) \cdot Q(x) > 0 \qquad (\text{dla } Q(x) \neq 0)
$$

Znak ilorazu dwóch niezerowych liczb jest zawsze identyczny ze znakiem ich iloczynu.

```callout
kind: zapamietaj
title: Cztery kroki bezbłędnego rozwiązywania nierówności wymiernej
text: |
  1. **Wyznacz dziedzinę $D$** – wyklucz wszystkie liczby zerujące mianowniki.
  2. **Wyzeruj prawą stronę** – przenieś wszystkie wyrazy na lewą stronę i sprowadź wyrażenie do jednego ułamka $\frac{P(x)}{Q(x)}$.
  3. **Zamień iloraz na iloczyn** – zapisz odpowiednią nierówność wielomianową $P(x) \cdot Q(x) > 0$ (lub odpowiednio $< 0$, $\ge 0$, $\le 0$), rozłóż wielomiany $P(x)$ i $Q(x)$ na czynniki i rozwiąż otrzymaną nierówność metodą wykresu znaków.
  4. **Uwzględnij dziedzinę** – miejsca zerowe mianownika zawsze wykluczasz (kółko otwarte), nawet w nierówności nieostrej ($\le$ lub $\ge$)!
```

```derivation
title: Nierówność wymierna – najpierw zero po prawej stronie
task: '\frac{x^2 + 4x}{x + 1} \ge 4'
idea: 'Nie mnożymy przez mianownik $x + 1$ – nie znamy jego znaku, a mnożenie przez liczbę ujemną odwraca nierówność. Zamiast tego przenosimy $4$ na lewą stronę, sprowadzamy wszystko do jednego ułamka i badamy jego znak: iloraz ma zawsze ten sam znak co iloczyn licznika i mianownika.'
steps:
  - label: Dziedzina
    eq: 'x + 1 \neq 0 \quad \Rightarrow \quad D = \mathbb{R} \setminus \{-1\}'
    op: 'Odejmujemy $4$ od obu stron nierówności'
    why: 'Mnożyć przez $x + 1$ nie wolno: dla $x > -1$ mianownik jest dodatni, dla $x < -1$ ujemny. Odejmowanie od obu stron tej samej liczby nigdy nie zmienia zwrotu, a daje zero po prawej stronie.'
  - label: Jeden ułamek
    eq: '\frac{x^2 + 4x}{x + 1} - 4 \ge 0'
    op: 'Sprowadzamy do wspólnego mianownika $x + 1$'
    why: 'Liczbę $4$ zapisujemy jako $\frac{4(x + 1)}{x + 1}$ (wolno, bo na dziedzinie $x + 1 \neq 0$). Ułamki o równych mianownikach odejmujemy, odejmując liczniki.'
  - eq: '\frac{x^2 + 4x - 4(x + 1)}{x + 1} \ge 0'
    op: 'Wymnażamy: $-4(x + 1) = -4x - 4$; wyrazy $4x$ i $-4x$ się znoszą'
  - eq: '\frac{x^2 - 4}{x + 1} \ge 0'
    op: 'Rozkładamy licznik ze wzoru na różnicę kwadratów'
    why: '$x^2 - 4 = x^2 - 2^2 = (x - 2)(x + 2)$ – od razu widać miejsca zerowe licznika: $2$ i $-2$.'
  - label: Znak ilorazu
    eq: '\frac{(x - 2)(x + 2)}{x + 1} \ge 0'
    op: 'Mnożymy obie strony przez $(x + 1)^2$'
    why: 'Na dziedzinie $(x + 1)^2 > 0$, a mnożenie przez liczbę dodatnią nie zmienia zwrotu nierówności. Jeden czynnik $(x + 1)$ skraca się z mianownikiem, drugi zostaje – ułamek zamienia się w iloczyn.'
  - eq: '(x - 2)(x + 2)(x + 1) \ge 0 \quad \text{oraz} \quad x \neq -1'
    op: 'Rysujemy wykres znaków od prawej strony, zaczynając nad osią $OX$'
    why: 'Współczynnik przy najwyższej potędze to $1 > 0$, więc na prawo od wszystkich pierwiastków iloczyn jest dodatni. Pierwiastki $-2$, $-1$ i $2$ są jednokrotne – w każdym z nich znak się zmienia.'
  - label: Odpowiedź
    eq: '(x - 2)(x + 2)(x + 1) > 0 \iff x \in (-2;\; -1) \cup (2;\; +\infty)'
    op: 'Dołączamy $-2$ i $2$, ale nie $-1$'
    why: 'Nierówność jest nieostra, więc liczby zerujące licznik (ułamek równy $0$) ją spełniają – nawias domknięty. Liczba $-1$ zeruje mianownik i leży poza dziedziną – nawias otwarty.'
final: 'x \in [-2;\; -1) \cup [2;\; +\infty)'
```

Porównaj teraz na wykresie znaków obie nierówności wymierne – prostą $\frac{x - 3}{x + 1} > 0$ oraz przekształconą z powyższego przykładu $\frac{(x - 2)(x + 2)}{x + 1} \ge 0$.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Wężyk ilorazu
caption: 'Iloraz zmienia znak w zerach licznika i w zerach mianownika – tak samo jak iloczyn $P(x) \cdot Q(x)$. Zera mianownika (przerywane linie) zawsze mają puste kółko.'
height: 460
params: { tryb: znaki, przyklad: mianownik, nierownosc: '>', znak: '+' }
controls:
  - id: przyklad
    label: Nierówność
    type: choice
    value: mianownik
    options: [{ value: mianownik, label: '(x − 3)/(x + 1)' }, { value: wymierna, label: '(x − 2)(x + 2)/(x + 1)' }]
  - id: nierownosc
    label: Znak
    type: choice
    value: '>'
    options: [{ value: '>', label: '> 0' }, { value: '≥', label: '≥ 0' }, { value: '<', label: '< 0' }, { value: '≤', label: '≤ 0' }]
steps:
  - title: Znak zmienia się także w −1
    text: 'Dla $\frac{x - 3}{x + 1}$ wężyk przechodzi na drugą stronę osi w $3$ (zero licznika) i w $-1$ (zero mianownika).'
    focus: wykres
    state: { przyklad: mianownik, nierownosc: brak }
  - title: Zgubiona liczba −2 wraca
    text: 'Rozwiązanie $\frac{x - 3}{x + 1} > 0$ to $(-\infty;\; -1) \cup (3;\; +\infty)$ – razem z liczbą $-2$, którą gubi mnożenie przez mianownik.'
    focus: rozwiazanie
    state: { przyklad: mianownik, nierownosc: '>' }
  - title: Licznik domyka, mianownik nigdy
    text: 'W $\frac{(x - 2)(x + 2)}{x + 1} \ge 0$ zera licznika $-2$ i $2$ należą do rozwiązania, a $-1$ – nie, bo tam ułamek nie istnieje: $[-2;\; -1) \cup [2;\; +\infty)$.'
    focus: pierwiastki
    state: { przyklad: wymierna, nierownosc: '≥' }
  - title: Twoja kolej
    text: 'Zmień znak nierówności i sprawdź, które kółka się wypełniają. Przy $-1$ kółko zostaje puste zawsze.'
    state: { przyklad: wymierna, nierownosc: '<' }
parts:
  - id: wzor
    name: Nierówność wymierna
    text: 'Licznik i mianownik w postaci iloczynowej.'
  - id: wykres
    name: Wężyk ilorazu
    text: 'Schematyczny wykres: znaki i miejsca zerowe jak w ilorazie.'
  - id: asymptota
    name: Zero mianownika
    text: 'Tu iloraz nie istnieje – przerywana linia i puste kółko.'
  - id: pierwiastki
    name: Punkty krytyczne
    text: 'Zera licznika i mianownika z krotnościami.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Odcinki na osi i zapis zbioru.'
```

W **równaniu wymiernym** postaci $\frac{P(x)}{Q(x)} = 0$ zasada dziedziny jest taka sama: najpierw zapisujesz warunek $Q(x) \neq 0$, potem przyrównujesz licznik do zera ($P(x) = 0$), a na końcu odrzucasz każdy pierwiastek licznika, który wypadł poza dziedzinę.

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Pierwiastki całkowite i pełny rozkład wielomianu
prompt: 'Wyznacz wszystkie pierwiastki wielomianu $W(x) = x^3 + 2x^2 - 5x - 6$ oraz zapisz ten wielomian w postaci iloczynowej.'
hint: 'Wypisz dzielniki wyrazu wolnego $-6$, sprawdź wartości wielomianu dla $x = 1$ oraz $x = -1$, a po znalezieniu pierwszego pierwiastka podziel $W(x)$ przez odpowiedni dwumian liniowy.'
idea: 'Pierwiastka całkowitego szukamy wśród dzielników wyrazu wolnego $-6$. Po znalezieniu pierwiastka $r$ dzielimy $W(x)$ przez $(x - r)$ – pozwala na to twierdzenie Bézouta – a pozostały trójmian kwadratowy rozkładamy za pomocą delty.'
steps:
  - eq: 'D_{-6} = \{-6,\; -3,\; -2,\; -1,\; 1,\; 2,\; 3,\; 6\}'
    op: 'Sprawdzamy $x = 1$'
    why: 'Współczynniki są całkowite, więc pierwiastek całkowity musi dzielić wyraz wolny $-6$. Zaczynamy od $1$ i $-1$, bo ich potęgi liczy się najłatwiej.'
  - eq: 'W(1) = 1 + 2 - 5 - 6 = -8 \neq 0'
    op: 'Liczba $1$ nie jest pierwiastkiem – sprawdzamy $x = -1$'
  - eq: 'W(-1) = (-1)^3 + 2 \cdot (-1)^2 - 5 \cdot (-1) - 6'
    op: 'Liczymy potęgi liczby $-1$'
    why: 'Nieparzysta potęga $-1$ daje $-1$, parzysta daje $1$: $(-1)^3 = -1$, $(-1)^2 = 1$. Do tego $-5 \cdot (-1) = 5$.'
  - eq: 'W(-1) = -1 + 2 + 5 - 6 = 0'
    op: 'Dzielimy $W(x)$ przez dwumian $(x + 1)$'
    why: 'Twierdzenie Bézouta: skoro $W(-1) = 0$, to $W(x)$ dzieli się bez reszty przez $x - (-1)$, czyli przez $(x + 1)$.'
  - eq: 'W(x) = (x + 1)(x^2 + x - 6)'
    note: 'Ze schematu Hornera dla $x = -1$ i współczynników $1, 2, -5, -6$ otrzymujemy współczynniki ilorazu $1, 1, -6$ oraz resztę $0$.'
    op: 'Liczymy pierwiastki trójmianu $x^2 + x - 6$'
  - eq: '\Delta = 1^2 - 4 \cdot 1 \cdot (-6) = 25, \quad x_2 = \frac{-1 - 5}{2} = -3, \quad x_3 = \frac{-1 + 5}{2} = 2'
    op: 'Zapisujemy trójmian w postaci iloczynowej'
    why: 'Trójmian o współczynniku $a = 1$ i pierwiastkach $-3$ oraz $2$ to $(x + 3)(x - 2)$.'
final: 'W(x) = (x + 1)(x + 3)(x - 2)'
result: 'Pierwiastkami wielomianu $W(x)$ są liczby $-3$, $-1$ oraz $2$.'
```

```reveal
title: Zadanie 2 – Równanie wymierne z grupowaniem wyrazów i kontrolą dziedziny
prompt: 'Rozwiąż równanie wymierne $\frac{x^3 - 3x^2 - 4x + 12}{x^2 - 4} = 0$.'
hint: 'Zacznij od wyznaczenia dziedziny z warunku $x^2 - 4 \neq 0$. Następnie przyrównaj licznik do zera i pogrupuj jego wyrazy parami.'
idea: 'Ułamek jest równy zero dokładnie wtedy, gdy jego licznik jest zerem, a mianownik nie. Wyznaczamy więc dziedzinę, rozkładamy licznik na czynniki przez grupowanie wyrazów i z jego pierwiastków zostawiamy tylko te, które należą do dziedziny.'
steps:
  - label: Dziedzina
    eq: 'x^2 - 4 = (x - 2)(x + 2) \neq 0 \quad \Rightarrow \quad D = \mathbb{R} \setminus \{-2,\; 2\}'
    op: 'Przyrównujemy licznik do zera'
    why: 'Zero podzielone przez liczbę różną od zera daje zero, a niezerowy licznik daje niezerowy wynik. Dlatego na dziedzinie ułamek jest zerem dokładnie wtedy, gdy licznik jest zerem.'
  - eq: 'x^3 - 3x^2 - 4x + 12 = 0'
    op: 'Z pierwszej pary wyłączamy $x^2$, a z drugiej $-4$'
    why: 'W obu parach drugi współczynnik to pierwszy razy $-3$: $x^3 - 3x^2 = x^2(x - 3)$ i $-4x + 12 = -4(x - 3)$. W obu nawiasach stoi ten sam dwumian.'
  - eq: 'x^2(x - 3) - 4(x - 3) = 0'
    op: 'Wyłączamy wspólny dwumian $(x - 3)$ przed nawias'
    why: 'Rozdzielność mnożenia: $x^2 \cdot B - 4 \cdot B = (x^2 - 4) \cdot B$.'
  - eq: '(x - 3)(x^2 - 4) = 0'
    op: 'Rozkładamy $x^2 - 4$ ze wzoru na różnicę kwadratów'
  - eq: '(x - 3)(x - 2)(x + 2) = 0'
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden czynnik jest zerem.'
  - eq: 'x = 3 \quad \text{lub} \quad x = 2 \quad \text{lub} \quad x = -2'
    op: 'Sprawdzamy, które liczby należą do dziedziny $D$'
    why: 'Liczby $2$ i $-2$ zerują mianownik – dla nich ułamek w ogóle nie istnieje, więc nie mogą być rozwiązaniami.'
final: 'x = 3'
```

```reveal
title: Zadanie 3 – Nierówność czwartego stopnia ze zmianą znaku i punktem izolowanym
prompt: 'Rozwiąż nierówność $-x^4 + 5x^3 - 4x^2 \ge 0$.'
hint: 'Pomnóż całą nierówność przez $-1$ (odwracając znak nierówności!), wyłącz $x^2$ przed nawias i zwróć szczególną uwagę na krotność pierwiastka $x = 0$.'
idea: 'Najpierw mnożymy przez $-1$, żeby współczynnik przy $x^4$ był dodatni – to zmienia zwrot nierówności. Potem rozkładamy lewą stronę na czynniki i rysujemy wykres znaków z uwzględnieniem krotności pierwiastków, zwłaszcza $x = 0$.'
steps:
  - eq: '-x^4 + 5x^3 - 4x^2 \ge 0'
    op: 'Mnożymy obie strony przez $-1$ i zmieniamy zwrot nierówności'
    why: 'Mnożenie przez liczbę ujemną odwraca porządek liczb (np. $2 > 1$, ale $-2 < -1$), więc $\ge$ zmienia się w $\le$. Dodatni współczynnik przy $x^4$ pozwala zacząć wykres znaków nad osią $OX$.'
  - eq: 'x^4 - 5x^3 + 4x^2 \le 0'
    op: 'Wyłączamy $x^2$ przed nawias'
    why: 'Każdy wyraz zawiera co najmniej $x^2$. Po wyłączeniu największej wspólnej potęgi w nawiasie zostaje trójmian kwadratowy.'
  - eq: 'x^2(x^2 - 5x + 4) \le 0'
    op: 'Liczymy pierwiastki trójmianu $x^2 - 5x + 4$'
  - eq: '\Delta = (-5)^2 - 4 \cdot 1 \cdot 4 = 9, \quad x_1 = \frac{5 - 3}{2} = 1, \quad x_2 = \frac{5 + 3}{2} = 4'
    op: 'Zapisujemy trójmian w postaci iloczynowej'
    why: 'Trójmian o współczynniku $a = 1$ i pierwiastkach $1$ oraz $4$ to $(x - 1)(x - 4)$.'
  - eq: 'x^2(x - 1)(x - 4) \le 0'
    op: 'Rysujemy wykres znaków od prawej strony, zaczynając nad osią $OX$'
    why: 'W $x = 4$ i $x = 1$ (krotność $1$) wykres przecina oś. W $x = 0$ (krotność $2$) tylko dotyka osi i odbija, bo $x^2$ jest dodatnie po obu stronach zera.'
  - eq: 'x^2(x - 1)(x - 4) < 0 \iff x \in (1;\; 4)'
    op: 'Dołączamy miejsca zerowe $0$, $1$ i $4$'
    why: 'Nierówność jest nieostra ($\le 0$), więc liczby, dla których iloczyn jest równy $0$, też ją spełniają. Punkt $x = 0$ trzeba dopisać osobno – po obu jego stronach wykres jest nad osią.'
final: 'x \in \{0\} \cup [1;\; 4]'
```

## Sprawdź się

```quiz
title: Wielomiany i nierówności wymierne – test zrozumienia
questions:
  - question: 'Dany jest wielomian $W(x) = 2x^3 - 5x^2 + x - 4$. Która z poniższych liczb na pewno NIE może być pierwiastkiem całkowitym tego wielomianu?'
    options:
      - text: '$-2$'
        feedback: 'Liczba $-2$ jest dzielnikiem wyrazu wolnego $-4$, więc należy do zbioru dopuszczalnych kandydatów.'
      - text: '$3$'
        correct: true
      - text: '$4$'
        feedback: 'Liczba $4$ dzieli wyraz wolny $-4$, więc według twierdzenia o pierwiastkach całkowitych jest kandydatem.'
      - text: '$-1$'
        feedback: 'Liczba $-1$ jest dzielnikiem każdej liczby całkowitej, w tym wyrazu wolnego $-4$.'
    explanation: |
      Zgodnie z twierdzeniem o pierwiastkach całkowitych każdy całkowity pierwiastek wielomianu o współczynnikach całkowitych musi dzielić wyraz wolny $a_0 = -4$. Dzielnikami liczby $-4$ są:

      $$
      -4,\; -2,\; -1,\; 1,\; 2,\; 4
      $$

      Liczba $3$ nie dzieli $-4$, więc na pewno nie jest pierwiastkiem wielomianu $W(x)$.
  - question: 'Który zbiór jest zbiorem wszystkich rozwiązań nierówności wielomianowej $(x + 2)(x - 1)^2(x - 3) < 0$?'
    options:
      - text: '$(-2;\; 3)$'
        feedback: 'Sprawdź wartość wielomianu dla $x = 1$: czynnik $(1 - 1)^2$ daje zero, a ostra nierówność $0 < 0$ jest fałszywa!'
      - text: '$(-\infty;\; -2) \cup (3;\; +\infty)$'
        feedback: 'Na tych przedziałach wielomian przyjmuje wartości dodatnie, a pytamy o wartości ujemne ($< 0$).'
      - text: '$(-2;\; 1) \cup (3;\; +\infty)$'
        feedback: 'W punkcie $x = 1$ pierwiastek ma krotność parzystą $2$, więc wykres odbija się od osi $OX$ i pozostaje pod osią.'
      - text: '$(-2;\; 1) \cup (1;\; 3)$'
        correct: true
    explanation: |
      Współczynnik wiodący wynosi $1 > 0$, więc wykres znaków zaczynamy z prawej strony nad osią $OX$.

      W punkcie $x = 3$ (krotność $1$) wykres schodzi pod oś $OX$, w punkcie $x = 1$ (krotność $2$) dotyka osi i odbija się z powrotem pod oś, a w punkcie $x = -2$ (krotność $1$) wraca nad oś. Ponieważ nierówność jest ostra ($< 0$), punkt $x = 1$ wykluczamy:

      $$
      x \in (-2;\; 1) \cup (1;\; 3)
      $$
  - question: 'Dlaczego rozwiązując nierówność wymierną $\frac{x - 5}{x + 2} < 0$, NIE wolno pomnożyć obu jej stron przez $(x + 2)$, aby otrzymać $x - 5 < 0$?'
    options:
      - text: 'Ponieważ znak wyrażenia $x + 2$ zależy od zmiennej $x$ – dla $x < -2$ mianownik jest ujemny i mnożenie odwraca znak nierówności.'
        correct: true
      - text: 'Ponieważ w nierównościach ułamkowych nigdy nie wolno pozbywać się mianownika.'
        feedback: 'Można pozbyć się mianownika przez pomnożenie obu stron przez jego kwadrat $(x + 2)^2$, który na dziedzinie jest zawsze dodatni.'
      - text: 'Ponieważ dla $x = 5$ ułamek jest równy zero.'
        feedback: 'Wartość licznika w punkcie $x = 5$ nie ma wpływu na poprawność mnożenia przez mianownik.'
      - text: 'Ponieważ w nierówności występuje znak ostry $<$.'
        feedback: 'Ten sam zakaz dotyczy wszystkich nierówności wymiernych – zarówno ostrych, jak i nieostrych.'
    explanation: 'Mnożenie nierówności przez wyrażenie o zmiennym znaku niszczy równoważność, bo dla $x < -2$ wyrażenie $x + 2$ jest ujemne i wymagałoby zmiany znaku $<$ na $>$. Bezpieczną metodą jest zastąpienie ilorazu iloczynem $(x - 5)(x + 2) < 0$ przy zachowaniu dziedziny $x \neq -2$.'
  - question: 'Który zbiór jest rozwiązaniem nierówności wymiernej $\frac{x - 3}{x + 2} \ge 0$?'
    options:
      - text: '$(-\infty;\; -2] \cup [3;\; +\infty)$'
        feedback: 'Liczba $-2$ zeruje mianownik! Zawsze musi być wykluczona z dziedziny, nawet w nierówności z symbolem $\ge$.'
      - text: '$(-2;\; 3]$'
        feedback: 'Sprawdź $x = 0 \in (-2;\; 3]$: otrzymujemy $\frac{-3}{2} < 0$, co nie spełnia nierówności.'
      - text: '$(-\infty;\; -2) \cup [3;\; +\infty)$'
        correct: true
      - text: '$[3;\; +\infty)$'
        feedback: 'Zgubiono liczby mniejsze od $-2$! Na przykład dla $x = -3$ dostajemy ułamek $\frac{-6}{-1}$, który jest równy $6 \ge 0$.'
    explanation: |
      Najpierw wyznaczamy dziedzinę: $x + 2 \neq 0$, czyli $x \neq -2$. Następnie zamieniamy iloraz na iloczyn:

      $$
      (x - 3)(x + 2) \ge 0
      $$

      Parabola o ramionach skierowanych w górę ma miejsca zerowe $-2$ oraz $3$, więc przyjmuje wartości nieujemne na przedziałach $(-\infty;\; -2]$ oraz $[3;\; +\infty)$. Po wyrzuceniu punktu $x = -2$ spoza dziedziny dostajemy:

      $$
      x \in (-\infty;\; -2) \cup [3;\; +\infty)
      $$
```

## Podsumowanie

- **Twierdzenie o pierwiastkach całkowitych** zawęża poszukiwanie całkowitych pierwiastków wielomianu o współczynnikach całkowitych wyłącznie do dzielników (dodatnich i ujemnych) jego niezerowego wyrazu wolnego $a_0$.
- **Rozkład wielomianów do czwartego stopnia** zawsze rozpoczynaj od wyłączenia największego wspólnego czynnika przed nawias, a następnie sprawdzaj grupowanie wyrazów, wzory skróconego mnożenia i dzielniki wyrazu wolnego.
- **Wykres znaków (metoda wężyka)** startuje z prawej strony nad osią $OX$ dla dodatniego współczynnika wiodącego (lub pod osią dla ujemnego). Krzywa przebija oś w pierwiastkach nieparzystokrotnych i odbija się w parzystokrotnych.
- W **nierównościach nieostrych** ($\le 0$ lub $\ge 0$) sprawdzaj, czy punkt odbicia nie tworzy punktu izolowanego w wyniku. W **nierównościach ostrych** ($< 0$ lub $> 0$) punkt odbicia wykluczasz z odpowiedzi.
- W **nierównościach wymiernych** nigdy nie mnożysz przez mianownik o nieznanym znaku: wyznaczasz dziedzinę, zerujesz prawą stronę, sprowadzasz lewą stronę do jednego ułamka $\frac{P(x)}{Q(x)}$, przechodzisz na iloczyn $P(x) \cdot Q(x)$ i zawsze wykluczasz z odpowiedzi miejsca zerowe mianownika.
