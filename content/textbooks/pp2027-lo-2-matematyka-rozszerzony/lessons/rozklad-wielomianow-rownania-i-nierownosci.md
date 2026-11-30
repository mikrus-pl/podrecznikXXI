---
title: "Pierwiastki całkowite, rozkład wielomianów oraz równania i nierówności wielomianowe i wymierne"
requirements: ["II.5", "II.7"]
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

Dla równania kwadratowego wystarczyłby wyróżnik $\Delta$, ale tutaj pojawia się trzecia potęga $x^3$, a w bardziej złożonych modelach nawet czwarta potęga $x^4$. Gdyby jednak udało się zapisać wielomian $W(x)$ jako iloczyn czynników liniowych:

$$
W(x) = (x - 1)(x + 2)(x - 3)
$$

to oba pytania stają się natychmiast przejrzyste. Z postaci iloczynowej odczytujesz wszystkie miejsca zerowe wielomianu $W(x)$ ($x = 1$, $x = -2$, $x = 3$) i dokładnie określasz, na których przedziałach cały iloczyn jest dodatni, a na których ujemny. Dzisiejsza lekcja pokazuje, jak samodzielnie rozłożyć wielomian do czwartego stopnia na czynniki i jak wykorzystać ten rozkład w równaniach oraz nierównościach wielomianowych i wymiernych.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty z zakresu podstawowego
prompt: Wybierz kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia, na których dziś budujemy.
tabs:
  - label: Zerowy iloczyn
    text: 'Iloczyn czynników rzeczywistych jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników jest równy zero. Zasada ta działa wyłącznie wtedy, gdy po jednej stronie równania stoi czysty iloczyn, a po drugiej zero.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Wyłączanie przed nawias
    text: 'Wspólny czynnik liczbowy lub potęgę niewiadomej $x$ wyłączamy przed nawias, korzystając z rozdzielności mnożenia względem dodawania: $ab + ac = a(b + c)$. Dzięki temu suma zamienia się w iloczyn.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Dziedzina ułamka
    text: 'W wyrażeniu wymiernym $\frac{P(x)}{Q(x)}$ mianownik $Q(x)$ nie może być równy zero. Dlatego przed przekształcaniem równania lub nierówności wymiernej wyznaczamy dziedzinę $D$, rozwiązując warunek $Q(x) \neq 0$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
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
title: Wyznaczanie pierwiastków całkowitych i rozkład wielomianu trzeciego stopnia
intro: 'Rozłóż wielomian $W(x) = x^3 - 2x^2 - 5x + 6$ na czynniki liniowe i wyznacz wszystkie jego pierwiastki.'
steps:
  - label: Krok 1 – Lista kandydatów na pierwiastki całkowite
    text: 'Wszystkie współczynniki wielomianu $W(x)$ są całkowite, a wyraz wolny wynosi $a_0 = 6$. Wypisujemy wszystkie całkowite dzielniki liczby $6$.'
    eq: 'D_6 = \{-6,\; -3,\; -2,\; -1,\; 1,\; 2,\; 3,\; 6\}'
    op: 'Sprawdzamy wartość wielomianu dla najprostszego kandydata $x = 1$'
    why: 'Zaczynamy od $x = 1$ oraz $x = -1$, ponieważ dla tych liczb potęgi oblicza się najszybciej – dla $x = 1$ wystarczy zsumować same współczynniki wielomianu.'
  - label: Krok 2 – Podstawienie pierwszego kandydata
    eq: 'W(1) = 1^3 - 2 \cdot 1^2 - 5 \cdot 1 + 6'
    op: 'Obliczamy sumę liczb po prawej stronie'
    why: 'Sprawdzamy, czy wartość $W(1)$ jest równa zero, co potwierdziłoby, że liczba $1$ jest pierwiastkiem.'
  - label: Krok 3 – Potwierdzenie pierwiastka
    eq: 'W(1) = 0'
    op: 'Dzielimy wielomian $W(x)$ przez dwumian $(x - 1)$'
    why: 'Na mocy twierdzenia Bézouta równość $W(1) = 0$ oznacza, że wielomian $W(x)$ jest podzielny bez reszty przez dwumian $(x - 1)$. Dzielenie obniży stopień pozostałego czynnika z trzeciego do drugiego.'
  - label: Krok 4 – Zapis po dzieleniu przez dwumian
    text: 'Ze schematu Hornera dla $a = 1$ i współczynników $1, -2, -5, 6$ otrzymujemy współczynniki ilorazu $1, -1, -6$ oraz resztę $0$.'
    eq: 'W(x) = (x - 1)(x^2 - x - 6)'
    note: 'Poprawność dzielenia potwierdza wymnożenie czynników $(x - 1)$ i $(x^2 - x - 6)$.'
    op: 'Obliczamy wyróżnik $\Delta$ trójmianu kwadratowego $x^2 - x - 6$'
    why: 'Czynnik $x^2 - x - 6$ ma stopień drugi, więc rozłożymy go na czynniki liniowe za pomocą wyróżnika $\Delta$.'
  - label: Krok 5 – Pierwiastki trójmianu kwadratowego
    text: 'Dla trójmianu $x^2 - x - 6$ otrzymujemy $\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$ (czyli $\sqrt{\Delta} = 5$), skąd wyznaczamy pierwiastki $x_2 = \frac{1 - 5}{2} = -2$ oraz $x_3 = \frac{1 + 5}{2} = 3$.'
    eq: 'W(x) = (x - 1)(x + 2)(x - 3)'
result: 'Wielomian $W(x)$ ma trzy pierwiastki całkowite: $-2$, $1$ oraz $3$. Wszystkie trzy należą do zbioru dzielników wyrazu wolnego $6$.'
```

## Wyłączanie wspólnego czynnika i grupowanie wyrazów w wielomianach do czwartego stopnia

Testowanie dzielników wyrazu wolnego jest niezawodne, lecz przy dużym wyrazie wolnym bywa czasochłonne. Zanim zaczniesz podstawiać kolejne dzielniki, sprawdź, czy kolejne pary wyrazów nie skrywają tego samego dwumianu!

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
title: Rozwiązanie równania czwartego stopnia przez wyłączanie czynnika i grupowanie
intro: 'Rozwiąż równanie wielomianowe $x^4 - 2x^3 - 9x^2 + 18x = 0$.'
steps:
  - label: Krok 1 – Równanie wyjściowe
    eq: 'x^4 - 2x^3 - 9x^2 + 18x = 0'
    op: 'Wyłączamy wspólny jednomian $x$ przed nawias'
    why: 'Każdy składnik lewej strony dzieli się przez $x$. Wyłączenie zmiennej $x$ zamiast dzielenia równania przez $x$ chroni nas przed zgubieniem pierwiastka $x = 0$ i obniża stopień wyrażenia w nawiasie do trzeciego.'
  - label: Krok 2 – Wyłączenie jednomianu
    eq: 'x(x^3 - 2x^2 - 9x + 18) = 0'
    op: 'Grupujemy wyrazy w nawiasie parami: z pierwszej pary wyłączamy $x^2$, a z drugiej $-9$'
    why: 'W obu parach drugi współczynnik jest równy pierwszemu pomnożonemu przez $-2$. Wyłączenie liczby $-9$ (ze znakiem minus) sprawi, że w drugim nawiasie również powstanie dwumian $(x - 2)$.'
  - label: Krok 3 – Wyłonienie wspólnego dwumianu
    eq: 'x\bigl(x^2(x - 2) - 9(x - 2)\bigr) = 0'
    op: 'Wyłączamy wspólny dwumian $(x - 2)$ przed nawias'
    why: 'Dwumian $(x - 2)$ mnoży oba składniki w dużym nawiasie, dzięki czemu różnica przekształca się w czysty iloczyn.'
  - label: Krok 4 – Iloczyn z czynnikiem kwadratowym
    eq: 'x(x - 2)(x^2 - 9) = 0'
    op: 'Rozkładamy czynnik $x^2 - 9$ ze wzoru na różnicę kwadratów'
    why: 'Zapisanie $x^2 - 3^2$ jako $(x - 3)(x + 3)$ daje pełną postać iloczynową z samymi czynnikami liniowymi.'
  - label: Krok 5 – Pełna postać iloczynowa
    eq: 'x(x - 2)(x - 3)(x + 3) = 0'
    op: 'Stosujemy własność zerowego iloczynu do każdego z czterech czynników'
    why: 'Iloczyn czterech czynników jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z tych czynników jest równy zero.'
  - label: Krok 6 – Zbiór rozwiązań równania
    eq: 'x \in \{-3,\; 0,\; 2,\; 3\}'
result: 'Równanie czwartego stopnia ma cztery rozwiązania rzeczywiste: $-3$, $0$, $2$ oraz $3$.'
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
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Wróć do nierówności kwadratowych
  - label: Przedziały na osi
    text: 'Nierówności ostre ($<$, $>$) wykluczają miejsca zerowe (kółko otwarte, nawias okrągły), a nierówności nieostre ($\le$, $\ge$) włączają miejsca zerowe (kółko zamalowane, nawias kwadratowy).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Dla wielomianów trzeciego i czwartego stopnia zamiast paraboli szkicujemy uproszczony wykres znaków (tzw. metodę wężyka). O tym, czy linia przechodzi na drugą stronę osi $OX$, czy się od niej odbija, decyduje krotność pierwiastka.'
```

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

### Dlaczego przy parzystej krotności znak się NIE zmienia?

Porównaj dwa czynniki w pobliżu ich miejsca zerowego $x = 2$: czynnik $(x - 2)^1$ (krotność nieparzysta, równa $1$) oraz czynnik $(x - 2)^2$ (krotność parzysta, równa $2$). Podstawmy dwie liczby leżące po przeciwnych stronach dwójki – najpierw $x = 2{,}1$, a potem $x = 1{,}9$:

- dla czynnika $(x - 2)^1$: przy $x = 2{,}1$ otrzymujemy $+0{,}1 > 0$, a przy $x = 1{,}9$ otrzymujemy $-0{,}1 < 0$ – **znak zmienia się na przeciwny**,
- dla czynnika $(x - 2)^2$: przy $x = 2{,}1$ otrzymujemy $(+0{,}1)^2 = +0{,}01 > 0$, a przy $x = 1{,}9$ otrzymujemy $(-0{,}1)^2 = +0{,}01 > 0$ – **znak pozostaje dodatni** po obu stronach dwójki!

Ponieważ parzysta potęga zamienia minus w plus, przejście zmiennej $x$ przez pierwiastek parzystokrotny nie zmienia znaku całego iloczynu – krzywa dotyka osi $OX$ i **odbija się** z powrotem na tę samą stronę. Z kolei potęga nieparzysta zachowuje znak ujemny, więc w pierwiastku nieparzystokrotnym krzywa **przebija** oś $OX$.

### Dlaczego wykres znaków zaczynamy zawsze z prawej strony?

Dla bardzo dużej liczby dodatniej (na przykład $x = 1000$), większej od wszystkich pierwiastków wielomianu rozłożonego na czynniki liniowe $W(x) = a_n (x - r_1)^{k_1} \dots (x - r_m)^{k_m}$, każda różnica $(x - r_i)$ jest dodatnia. O znaku całego wielomianu $W(x)$ na prawo od największego pierwiastka decyduje więc wyłącznie znak współczynnika wiodącego $a_n$: startujemy **nad osią $OX$**, gdy $a_n > 0$, oraz **pod osią $OX$**, gdy $a_n < 0$.

```derivation
title: Nierówność wielomianowa czwartego stopnia z pierwiastkiem podwójnym
intro: 'Rozwiąż nierówność $x^4 - 3x^2 + 2x \le 0$.'
steps:
  - label: Krok 1 – Wyłączenie wspólnego czynnika
    eq: 'x^4 - 3x^2 + 2x \le 0'
    op: 'Wyłączamy zmienną $x$ przed nawias'
    why: 'Każdy składnik lewej strony zawiera czynnik $x$. Po prawej stronie jest już zero, więc od razu budujemy postać iloczynową.'
  - label: Krok 2 – Poszukiwanie pierwiastka całkowitego
    eq: 'x(x^3 - 3x + 2) \le 0'
    op: 'Szukamy pierwiastka całkowitego wielomianu $P(x) = x^3 - 3x + 2$ wśród dzielników liczby $2$'
    why: 'Dzielnikami wyrazu wolnego $2$ są liczby $-2, -1, 1, 2$. Podstawiając $x = 1$, sprawdzamy, że $1^3 - 3 \cdot 1 + 2$ daje dokładnie $0$, więc $(x - 1)$ dzieli wielomian $P(x)$ bez reszty.'
  - label: Krok 3 – Rozkład czynnika sześciennego
    eq: 'x(x - 1)(x^2 + x - 2) \le 0'
    note: 'Iloraz $x^2 + x - 2$ pochodzi z dzielenia wielomianu $x^3 - 3x + 2$ przez dwumian $(x - 1)$ (ze schematu Hornera dla $a = 1$ i współczynników $1, 0, -3, 2$ dostajemy $1, 1, -2$ oraz resztę $0$).'
    op: 'Rozkładamy trójmian kwadratowy $x^2 + x - 2$ na czynniki liniowe'
    why: 'Wyróżnik trójmianu $x^2 + x - 2$ wynosi $\Delta = 1^2 - 4 \cdot 1 \cdot (-2) = 9$ (czyli $\sqrt{\Delta} = 3$), więc jego pierwiastkami są $x = \frac{-1 - 3}{2} = -2$ oraz $x = \frac{-1 + 3}{2} = 1$. Po rozłożeniu trójmianu $x^2 + x - 2$ na $(x - 1)(x + 2)$ czynnik $(x - 1)$ pojawia się dwukrotnie.'
  - label: Krok 4 – Pełna postać iloczynowa z krotnościami
    eq: 'x(x - 1)^2(x + 2) \le 0'
    op: 'Szkicujemy wykres znaków od prawej strony nad osią $OX$'
    why: 'Współczynnik wiodący wynosi $a_4 = 1 > 0$. Pierwiastek $x = 1$ ma krotność parzystą $2$ (odbicie od osi $OX$), a pierwiastki $x = 0$ i $x = -2$ mają krotność nieparzystą $1$ (przebicie osi $OX$).'
  - label: Krok 5 – Odczytanie zbioru rozwiązań
    text: 'Krzywa leży pod osią $OX$ na przedziale $(-2;\; 0)$ oraz dotyka osi w punktach $-2$, $0$ i $1$. Ponieważ znak nierówności jest nieostry ($\le 0$), wszystkie trzy punkty zerowe należą do odpowiedzi.'
    eq: 'x \in [-2;\; 0] \cup \{1\}'
result: 'Rozwiązaniem nierówności $x^4 - 3x^2 + 2x \le 0$ jest zbiór $x \in [-2;\; 0] \cup \{1\}$.'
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
text: 'Na powyższym rysunku po obu stronach liczby $x = 1$ wielomian przyjmuje wartości dodatnie, lecz w samym punkcie $x = 1$ jego wartość wynosi dokładnie $0$. W nierówności nieostrej ($\le 0$) punkt $x = 1$ spełnia warunek $0 \le 0$ i musi znaleźć się w odpowiedzi jako $\{1\}$. W nierówności ostrej ($< 0$) punkt $x = 1$ nie spełnia warunku $0 < 0$ i zostaje wyłącznie przedział $(-2;\; 0)$.'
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
title: Rozwiązanie nierówności wymiernej z przeniesieniem liczby na lewą stronę
intro: 'Rozwiąż nierówność wymierną $\frac{x^2 + 4x}{x + 1} \ge 4$.'
steps:
  - label: Krok 1 – Wyznaczenie dziedziny
    text: 'Mianownik ułamka musi być różny od zera, więc stawiamy warunek $x + 1 \neq 0$.'
    eq: 'D = \mathbb{R} \setminus \{-1\}'
    op: 'Przenosimy liczbę $4$ na lewą stronę nierówności'
    why: 'Nie wolno mnożyć obu stron przez $x + 1$, ponieważ znak wyrażenia $x + 1$ zależy od niewiadomej $x$. Najpierw musimy uzyskać zero po prawej stronie.'
  - label: Krok 2 – Wyzerowanie prawej strony
    eq: '\frac{x^2 + 4x}{x + 1} - 4 \ge 0'
    op: 'Sprowadzamy oba składniki do wspólnego mianownika $x + 1$'
    why: 'Zamiana ilorazu na iloczyn wymaga jednego ułamka po lewej stronie i zera po prawej stronie.'
  - label: Krok 3 – Wspólny mianownik
    eq: '\frac{x^2 + 4x - 4(x + 1)}{x + 1} \ge 0'
    op: 'Wymnażamy nawias w liczniku i redukujemy wyrazy podobne'
    why: 'Wyrazy $+4x$ oraz $-4x$ znoszą się wzajemnie, upraszczając licznik do różnicy kwadratów.'
  - label: Krok 4 – Uproszczenie licznika
    eq: '\frac{x^2 - 4}{x + 1} \ge 0'
    op: 'Rozkładamy licznik $x^2 - 4$ na czynniki liniowe'
    why: 'Ze wzoru na różnicę kwadratów dostajemy gotowe miejsca zerowe licznika: $-2$ oraz $2$.'
  - label: Krok 5 – Postać iloczynowa licznika
    eq: '\frac{(x - 2)(x + 2)}{x + 1} \ge 0'
    op: 'Zamieniamy nierówność wymierną na równoważną nierówność wielomianową na dziedzinie $D$'
    why: 'Mnożymy obie strony przez $(x + 1)^2 > 0$, zachowując zwrot nierówności i pamiętając o wykluczeniu $x = -1$ z dziedziny.'
  - label: Krok 6 – Równoważna nierówność wielomianowa
    eq: '(x - 2)(x + 2)(x + 1) \ge 0 \quad \text{oraz} \quad x \neq -1'
    op: 'Szkicujemy wykres znaków od prawej strony nad osią $OX$ dla pierwiastków $-2$, $-1$ oraz $2$'
    why: 'Współczynnik wiodący wynosi $1 > 0$, a wszystkie trzy pierwiastki są jednokrotne. Punkty $-2$ i $2$ zerują licznik (nawias domknięty), ale punkt $-1$ zeruje mianownik (nawias otwarty!).'
  - label: Krok 7 – Zbiór rozwiązań
    eq: 'x \in [-2;\; -1) \cup [2;\; +\infty)'
result: 'Rozwiązaniem nierówności $\frac{x^2 + 4x}{x + 1} \ge 4$ jest zbiór $x \in [-2;\; -1) \cup [2;\; +\infty)$.'
```

W **równaniu wymiernym** postaci $\frac{P(x)}{Q(x)} = 0$ zasada dziedziny jest taka sama: najpierw zapisujesz warunek $Q(x) \neq 0$, potem przyrównujesz licznik do zera ($P(x) = 0$), a na końcu odrzucasz każdy pierwiastek licznika, który wypadł poza dziedzinę.

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Pierwiastki całkowite i pełny rozkład wielomianu
prompt: 'Wyznacz wszystkie pierwiastki wielomianu $W(x) = x^3 + 2x^2 - 5x - 6$ oraz zapisz ten wielomian w postaci iloczynowej.'
hint: 'Wypisz dzielniki wyrazu wolnego $-6$, sprawdź wartości wielomianu dla $x = 1$ oraz $x = -1$, a po znalezieniu pierwszego pierwiastka podziel $W(x)$ przez odpowiedni dwumian liniowy.'
steps:
  - label: Krok 1 – Kandydaci na pierwiastki całkowite
    text: 'Wyraz wolny wielomianu $W(x)$ wynosi $-6$, więc szukamy pierwiastków całkowitych wśród dzielników liczby $6$.'
    eq: 'D_{-6} = \{-6,\; -3,\; -2,\; -1,\; 1,\; 2,\; 3,\; 6\}'
    op: 'Sprawdzamy wartość wielomianu dla $x = 1$, a potem dla $x = -1$'
    why: 'Dla $x = 1$ suma współczynników daje $W(1) = -8 \neq 0$, więc przechodzimy do kolejnego najprostszego dzielnika $x = -1$.'
  - label: Krok 2 – Podstawienie liczby minus jeden
    eq: 'W(-1) = (-1)^3 + 2 \cdot (-1)^2 - 5 \cdot (-1) - 6'
    op: 'Obliczamy wartość wyrażenia po prawej stronie'
    why: 'Otrzymujemy kolejno składniki $-1$, $+2$, $+5$ oraz $-6$, których suma daje dokładnie zero.'
  - label: Krok 3 – Potwierdzenie pierwiastka
    eq: 'W(-1) = 0'
    op: 'Dzielimy wielomian $W(x)$ przez dwumian $(x + 1)$'
    why: 'Z twierdzenia Bézouta równość $W(-1) = 0$ gwarantuje podzielność wielomianu $W(x)$ przez dwumian $x - (-1)$, czyli $(x + 1)$.'
  - label: Krok 4 – Wyłączenie dwumianu
    text: 'Ze schematu Hornera dla $a = -1$ i współczynników $1, 2, -5, -6$ otrzymujemy współczynniki ilorazu $1, 1, -6$ oraz resztę $0$.'
    eq: 'W(x) = (x + 1)(x^2 + x - 6)'
    op: 'Rozkładamy trójmian kwadratowy $x^2 + x - 6$ na czynniki liniowe'
    why: 'Dla trójmianu $x^2 + x - 6$ wyróżnik wynosi $\Delta = 1^2 - 4 \cdot 1 \cdot (-6) = 25$ (czyli $\sqrt{\Delta} = 5$), skąd wyznaczamy pozostałe pierwiastki: $x_2 = \frac{-1 - 5}{2} = -3$ oraz $x_3 = \frac{-1 + 5}{2} = 2$.'
  - label: Krok 5 – Postać iloczynowa
    eq: 'W(x) = (x + 1)(x + 3)(x - 2)'
result: 'Pierwiastkami wielomianu $W(x)$ są liczby $-3$, $-1$ oraz $2$, a jego postać iloczynowa to $W(x) = (x + 1)(x + 3)(x - 2)$.'
```

```reveal
title: Zadanie 2 – Równanie wymierne z grupowaniem wyrazów i kontrolą dziedziny
prompt: 'Rozwiąż równanie wymierne $\frac{x^3 - 3x^2 - 4x + 12}{x^2 - 4} = 0$.'
hint: 'Zacznij od wyznaczenia dziedziny z warunku $x^2 - 4 \neq 0$. Następnie przyrównaj licznik do zera i pogrupuj jego wyrazy parami.'
steps:
  - label: Krok 1 – Wyznaczenie dziedziny
    text: 'Mianownik nie może być równy zero, więc rozwiązujemy warunek $(x - 2)(x + 2) \neq 0$.'
    eq: 'D = \mathbb{R} \setminus \{-2,\; 2\}'
    op: 'Przyrównujemy licznik ułamka do zera'
    why: 'Na dziedzinie $D$ ułamek jest równy zero wtedy i tylko wtedy, gdy jego licznik jest równy zero.'
  - label: Krok 2 – Równanie z licznika
    eq: 'x^3 - 3x^2 - 4x + 12 = 0'
    op: 'Grupujemy wyrazy parami: wyłączamy $x^2$ z pierwszej pary oraz $-4$ z drugiej pary'
    why: 'W obu parach drugi współczynnik jest równy pierwszemu pomnożonemu przez $-3$, więc z obu par wyłoni się wspólny dwumian $(x - 3)$.'
  - label: Krok 3 – Wyłączenie wspólnego dwumianu
    eq: 'x^2(x - 3) - 4(x - 3) = 0'
    op: 'Wyłączamy dwumian $(x - 3)$ przed nawias, a następnie rozkładamy różnicę kwadratów $x^2 - 4$'
    why: 'Otrzymamy pełną postać iloczynową licznika, z której od razu odczytamy wszystkie pierwiastki.'
  - label: Krok 4 – Pełna postać iloczynowa licznika
    eq: '(x - 3)(x - 2)(x + 2) = 0'
    op: 'Stosujemy własność zerowego iloczynu i wyznaczamy pierwiastki licznika'
    why: 'Iloczyn trzech czynników jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z tych czynników jest równy zero.'
  - label: Krok 5 – Pierwiastki licznika
    eq: 'x = 3 \quad \text{lub} \quad x = 2 \quad \text{lub} \quad x = -2'
    op: 'Sprawdzamy przynależność otrzymanych liczb do dziedziny $D = \mathbb{R} \setminus \{-2,\; 2\}$'
    why: 'Liczby $-2$ oraz $2$ zerują mianownik i wypadają poza dziedzinę $D$, więc pozostaje tylko jedno rozwiązanie.'
  - label: Krok 6 – Konfrontacja z dziedziną
    eq: 'x = 3'
result: 'Jedynym rozwiązaniem równania jest $x = 3$.'
```

```reveal
title: Zadanie 3 – Nierówność czwartego stopnia ze zmianą znaku i punktem izolowanym
prompt: 'Rozwiąż nierówność $-x^4 + 5x^3 - 4x^2 \ge 0$.'
hint: 'Pomnóż całą nierówność przez $-1$ (odwracając znak nierówności!), wyłącz $x^2$ przed nawias i zwróć szczególną uwagę na krotność pierwiastka $x = 0$.'
steps:
  - label: Krok 1 – Uporządkowanie znaku przy najwyższej potędze
    eq: '-x^4 + 5x^3 - 4x^2 \ge 0'
    op: 'Mnożymy obie strony nierówności przez $-1$ i odwracamy znak nierówności'
    why: 'Dodatni współczynnik wiodący ułatwia rozkład trójmianu i pozwala zawsze zaczynać wykres znaków nad osią $OX$.'
  - label: Krok 2 – Nierówność po zmianie znaków
    eq: 'x^4 - 5x^3 + 4x^2 \le 0'
    op: 'Wyłączamy największą wspólną potęgę $x^2$ przed nawias'
    why: 'Każdy składnik dzieli się przez $x^2$, dzięki czemu wielomian czwartego stopnia zamienia się w iloczyn $x^2$ i trójmianu kwadratowego.'
  - label: Krok 3 – Wyłączenie jednomianu
    eq: 'x^2(x^2 - 5x + 4) \le 0'
    op: 'Rozkładamy trójmian $x^2 - 5x + 4$ na czynniki liniowe'
    why: 'Wyróżnik trójmianu $x^2 - 5x + 4$ wynosi $\Delta = (-5)^2 - 4 \cdot 1 \cdot 4 = 9$ (czyli $\sqrt{\Delta} = 3$), więc jego pierwiastkami są $x_1 = \frac{5 - 3}{2} = 1$ oraz $x_2 = \frac{5 + 3}{2} = 4$.'
  - label: Krok 4 – Pełna postać iloczynowa
    eq: 'x^2(x - 1)(x - 4) \le 0'
    op: 'Rysujemy wykres znaków od prawej strony nad osią $OX$ z uwzględnieniem krotności pierwiastków'
    why: 'Pierwiastki $x = 4$ oraz $x = 1$ mają krotność nieparzystą $1$ (przebicie osi), a pierwiastek $x = 0$ ma krotność parzystą $2$ (odbicie od osi po stronie dodatniej). Znak $\le 0$ każe włączyć punkt $x = 0$ do odpowiedzi.'
  - label: Krok 5 – Zbiór rozwiązań
    eq: 'x \in \{0\} \cup [1;\; 4]'
result: 'Rozwiązaniem nierówności $-x^4 + 5x^3 - 4x^2 \ge 0$ jest zbiór $x \in \{0\} \cup [1;\; 4]$.'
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
- **Wykres znaków (metoda wężyka)** startuje z prawej strony nad osią $OX$ dla dodatniego współczynnika wiodącego (lub pod osią dla ujemnego): krzywa przebija oś $OX$ w pierwiastkach o krotności nieparzystej i odbija się od osi w pierwiastkach o krotności parzystej.
- W **nierównościach nieostrych** ($\le 0$ lub $\ge 0$) sprawdzaj, czy punkt odbicia krzywej nie powinien zostać dopisany do wyniku jako punkt izolowany, a w **nierównościach ostrych** ($< 0$ lub $> 0$) – czy punktu odbicia nie trzeba z wyniku wykluczyć.
- W **nierównościach wymiernych** nigdy nie mnożysz przez mianownik o nieznanym znaku: wyznaczasz dziedzinę, zerujesz prawą stronę, sprowadzasz lewą stronę do jednego ułamka $\frac{P(x)}{Q(x)}$, przechodzisz na iloczyn $P(x) \cdot Q(x)$ i zawsze wykluczasz z odpowiedzi miejsca zerowe mianownika.
