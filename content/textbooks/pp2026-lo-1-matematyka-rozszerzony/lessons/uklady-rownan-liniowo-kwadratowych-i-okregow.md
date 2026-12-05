---
title: 'Równania dwukwadratowe oraz układy równań liniowo-kwadratowych i okręgów'
requirements: ["III.6"]
minutes: 45
status: recenzja
goals:
  - rozpoznasz równanie dwukwadratowe ax⁴ + bx² + c = 0 i sprowadzisz je podstawieniem t = x² z obowiązkowym warunkiem t ≥ 0 do równania kwadratowego,
  - poprawnie wrócisz od zmiennej pomocniczej t do niewiadomej x, odrzucając ujemne wartości t i pamiętając o obu rozwiązaniach równania x² = k dla k > 0,
  - rozwiążesz układ równania liniowego i równania drugiego stopnia metodą podstawiania oraz zapiszesz odpowiedź w postaci uporządkowanych par (x, y),
  - rozwiążesz układ dwóch równań okręgów przez odjęcie równań stronami i sprowadzenie zadania do układu liniowo-kwadratowego.
keywords:
  - równanie dwukwadratowe
  - metoda podstawiania
  - zmienna pomocnicza
  - układ równań drugiego stopnia
  - układ liniowo-kwadratowy
  - układ dwóch okręgów
  - uporządkowana para
---

## Wspólna idea: sprowadzić trudniejszy problem do jednego równania kwadratowego

Wyobraź sobie dwa pozornie różne zadania z matematyki rozszerzonej. W pierwszym pojawia się równanie stopnia czwartego:

$$
x^4 - 7x^2 - 18 = 0
$$

W szkole nie używa się ogólnego wzoru na wyróżnik równania czwartego stopnia, a mimo to nie trzeba zgadywać pierwiastków. W drugim zadaniu na planie miasta zaznaczono okrągłą ścieżkę rowerową o równaniu $x^2 + y^2 = 25$ oraz prostą alejkę opisaną równaniem $y - x = 1$ i należy wyznaczyć dokładne współrzędne wszystkich skrzyżowań obu tras.

Oba te problemy łączy jedna potężna strategia: **redukcja do zwykłego równania kwadratowego z jedną niewiadomą**. W równaniu czwartego stopnia dokonujemy tego przez podstawienie $t = x^2$, a w układach z okręgami lub parabolami przez wyznaczenie jednej niewiadomej z równania liniowego i podstawienie jej do równania drugiego stopnia. W obu sytuacjach największe niebezpieczeństwo nie kryje się w samym liczeniu wyróżnika $\Delta$, lecz na początku i na końcu rachunku: przy zapisywaniu założeń, przy podnoszeniu wyrażeń do kwadratu oraz przy wracaniu od wyniku pośredniego do pełnej odpowiedzi.

```recap
title: Zanim zaczniesz – odśwież fundamenty z zakresu podstawowego
prompt: Jeśli któryś z poniższych elementów budzi wątpliwości, rozwiń odpowiednią kartę przed przejściem do przykładów.
tabs:
  - label: Równanie kwadratowe i układy liniowe
    text: 'Równanie kwadratowe $ax^2 + bx + c = 0$ ($a \neq 0$) rozwiązujemy za pomocą wyróżnika $\Delta = b^2 - 4ac$. Gdy $\Delta > 0$, istnieją dwa rozwiązania $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$; gdy $\Delta = 0$, jedno rozwiązanie $x_0 = -\frac{b}{2a}$; gdy $\Delta < 0$, brak rozwiązań rzeczywistych. W układzie równań z dwiema niewiadomymi szukamy wszystkich par liczb $(x,\, y)$ spełniających jednocześnie oba równania.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach kwadratowych i układach
  - label: Wzory skróconego mnożenia
    text: 'Podnosząc sumę lub różnicę do kwadratu, zawsze pamiętaj o podwojonym iloczynie: $(a + b)^2 = a^2 + 2ab + b^2$ oraz $(a - b)^2 = a^2 - 2ab + b^2$. W rozkładaniu wyrażeń przydaje się także wzór na różnicę kwadratów: $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Równanie okręgu
    text: 'Okrąg o środku $S = (a,\, b)$ i promieniu $r > 0$ opisuje równanie $(x - a)^2 + (y - b)^2 = r^2$. Po rozwinięciu nawiasów otrzymujemy postać ogólną $x^2 + y^2 - 2ax - 2by = r^2 - a^2 - b^2$, w której przy $x^2$ oraz przy $y^2$ stoją jednakowe współczynniki równe $1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-okregu
    linkLabel: Otwórz lekcję o równaniu okręgu
  - label: Nawiasy w zapisie zbiorów i par
    text: 'W całym podręczniku przedział domknięty zapisujemy jako $[a;\; b]$ (oznacza on dokładnie to samo co zapis $\langle a;\; b \rangle$), a przedział otwarty jako $(a;\; b)$. Zbiór pojedynczych rozwiązań równania ujmujemy w nawiasy klamrowe, na przykład $x \in \{-3,\, 3\}$, natomiast pojedyncze rozwiązanie układu dwóch równań zapisujemy jako uporządkowaną parę $(x,\, y)$, na przykład $(3,\, 4)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Otwórz lekcję o przedziałach liczbowych
```

## Część A: Równania dwukwadratowe i podstawienie t = x²

Przyjrzyj się uważnie budowie równania $x^4 - 7x^2 - 18 = 0$. Występuje w nim wyłącznie czwarta potęga niewiadomej $x$, druga potęga niewiadomej $x$ oraz wyraz wolny. Brakuje wyrazów z $x^3$ oraz z $x$ w pierwszej potędze.

```callout
kind: definicja
title: Równanie dwukwadratowe
text: |
  **Równaniem dwukwadratowym** z niewiadomą $x$ nazywamy każde równanie postaci:

  $$
  ax^4 + bx^2 + c = 0 \qquad (a \neq 0)
  $$

  Ponieważ dla każdej liczby rzeczywistej $x$ zachodzi równość potęgowa $x^4 = (x^2)^2$, wprowadzenie zmiennej pomocniczej $t = x^2$ z obowiązkowym warunkiem $t \ge 0$ sprowadza równanie dwukwadratowe do równania kwadratowego:

  $$
  at^2 + bt + c = 0 \qquad (t \ge 0)
  $$
```

```scene
model: matematyka/uklad-paraboli-i-prostej
title: 'Powrót od t do x: ile razy pozioma prosta trafia w wykres t = x²?'
caption: 'Na osi pionowej jest $t = x^2$. Pozioma prosta na wysokości $t$ przecina wykres tyle razy, ile rozwiązań ma równanie $x^2 = t$. Prostą przesuwa suwak albo kółko na jej lewym końcu.'
height: 460
params: { tryb: podstawienie, blok: x2, ta: 1, tb: -7, tc: -18, etap: 0, sonda: false, t: 9 }
controls:
  - { id: t, label: 'Wysokość poziomej prostej t', type: slider, min: -4, max: 10, step: 0.5, value: 9 }
steps:
  - title: Wykres t = x² nie schodzi pod oś
    text: 'Każdą liczbę $x$ podnosimy do kwadratu i wynik $t = x^2$ zaznaczamy nad nią. Powstaje parabola, która nigdzie nie wchodzi w różowy pas $t < 0$ – kwadrat liczby rzeczywistej nie jest ujemny.'
    state: { etap: 0, sonda: false, t: 9 }
  - title: 't = 9: dwa rozwiązania'
    text: 'Pozioma prosta $t = 9$ przecina parabolę dwa razy: nad $x = -3$ i nad $x = 3$. Równanie $x^2 = 9$ ma dwa rozwiązania, bo $(-3)^2 = 3^2 = 9$.'
    state: { etap: 0, sonda: true, t: 9 }
  - title: 't = −2: żadnego rozwiązania'
    text: 'Prosta $t = -2$ leży w pasie $t < 0$ i nie trafia w wykres. Równanie $x^2 = -2$ nie ma rozwiązań – taką wartość $t$ odrzucamy.'
    state: { etap: 0, sonda: true, t: -2 }
  - title: 'Przykład: t² − 7t − 18 = 0'
    text: 'Po podstawieniu $t = x^2$ równanie $x^4 - 7x^2 - 18 = 0$ zmienia się w $t^2 - 7t - 18 = 0$. Jego pierwiastki to $t_1 = -2$ i $t_2 = 9$. Prosta $t = -2$ nie trafia w wykres (✗), prosta $t = 9$ trafia dwa razy (✓).'
    state: { etap: 1, sonda: false, t: 9 }
  - title: Powrót do x
    text: 'Z $t_2 = 9$ dostajemy $x = -3$ lub $x = 3$, a $t_1 = -2$ nie daje nic. Zbiór rozwiązań: $x \in \{-3,\, 3\}$ – dwie liczby, choć równanie jest czwartego stopnia.'
    state: { etap: 2, sonda: false, t: 9 }
  - title: Twoja kolej
    text: 'Przesuwaj poziomą prostą. Dla jakich $t$ równanie $x^2 = t$ ma dwa rozwiązania, dla jakiego jedno, a dla jakich żadnego? Porównaj odpowiedź z tabelą poniżej.'
    state: { etap: 0, sonda: true, t: 6 }
parts:
  - id: wykres-t
    name: 'Wykres t = x²'
    text: 'Każdy punkt to para $(x,\, x^2)$. Wykres leży nad osią poziomą albo na niej.'
  - id: zakazane
    name: 'Pas t < 0'
    text: 'Tu wykres nie sięga: kwadrat żadnej liczby rzeczywistej nie jest ujemny.'
  - id: sonda
    name: Pozioma prosta t
    text: 'Liczba jej punktów wspólnych z wykresem to liczba rozwiązań równania $x^2 = t$.'
  - id: proste-t
    name: 'Proste t = t₁ i t = t₂'
    text: 'Pierwiastki równania pomocniczego. ✓ – prosta trafia w wykres, ✗ – nie trafia.'
  - id: rozwiazania-x
    name: Rozwiązania x
    text: 'Liczby na osi $x$ pod punktami, w których prosta $t = 9$ przecina wykres.'
  - id: rachunek
    name: Zapis
    text: 'Podstawienie z warunkiem, równanie pomocnicze, jego pierwiastki i powrót do $x$.'
```

Skąd bierze się obowiązkowy warunek $t \ge 0$? Zmienna pomocnicza $t$ nie jest dowolną liczbą – reprezentuje kwadrat liczby rzeczywistej $x^2$. Kwadrat liczby dodatniej jest dodatni, kwadrat zera wynosi zero, a kwadrat liczby ujemnej również jest dodatni (iloczyn dwóch liczb ujemnych jest dodatni). Dlatego **dla żadnej liczby rzeczywistej $x$ wartość $x^2$ nie może być ujemna**.

Kiedy już wyznaczysz rozwiązania równania pomocniczego $at^2 + bt + c = 0$, dla każdej znalezionej wartości $t$ musisz wrócić do równania $x^2 = t$. W zależności od znaku liczby $t$ powstają dokładnie trzy sytuacje:

| Znak wartości $t$ | Równanie powrotne $x^2 = t$ | Liczba rozwiązań dla $x$ | Zapis rozwiązań |
|---|---|---|---|
| $t < 0$ | na przykład $x^2 = -2$ | $0$ (sprzeczne w $\mathbb{R}$) | odrzucamy tę wartość $t$ |
| $t = 0$ | $x^2 = 0$ | $1$ | $x = 0$ |
| $t > 0$ | na przykład $x^2 = 9$ | $2$ | $x = -\sqrt{t}$ lub $x = \sqrt{t}$ |

```callout
kind: uwaga
title: Dwie najczęstsze pułapki przy równaniach dwukwadratowych
text: |
  1. **Zatrzymanie się na zmiennej $t$.** Liczba $t = 9$ nie jest rozwiązaniem równania $x^4 - 7x^2 - 18 = 0$ – jest dopiero wartością kwadratu $x^2$. Zawsze musisz wrócić do pierwotnej niewiadomej $x$.
  2. **Gubienie rozwiązania ujemnego.** Z równania $x^2 = 9$ wynikają **dwie** liczby: $x = 3$ oraz $x = -3$, ponieważ $x^2 - 9 = (x - 3)(x + 3) = 0$. Samo $x = 3$ to zaledwie połowa poprawnej odpowiedzi.
```

Prześledźmy pełne rozwiązanie równania ze wstępu – bez pomijania ani jednego przejścia rachunkowego.

```derivation
title: 'Przykład 1: Rozwiązanie równania dwukwadratowego z odrzuceniem ujemnego t'
task: 'x^4 - 7x^2 - 18 = 0'
idea: 'Zapisujemy potęgę $x^4$ jako $(x^2)^2$ i wprowadzamy zmienną pomocniczą $t = x^2$ z warunkiem $t \ge 0$. Po rozwiązaniu równania kwadratowego względem $t$ odrzucamy rozwiązanie ujemne, a dla dodatniego wyznaczamy obie liczby przeciwne spełniające $x^2 = t$.'
steps:
  - eq: 'x^4 - 7x^2 - 18 = 0'
    op: 'Zapisujemy czwartą potęgę $x^4$ jako $(x^2)^2$'
    why: 'Z prawa potęgowania potęgi mamy $x^4 = x^{2 \cdot 2} = (x^2)^2$.'
  - eq: '(x^2)^2 - 7x^2 - 18 = 0'
    op: 'Wprowadzamy podstawienie $t = x^2$ z obowiązkowym warunkiem $t \ge 0$'
    why: 'Kwadrat żadnej liczby rzeczywistej nie jest ujemny, więc dopisanie warunku $t \ge 0$ jest konieczne, aby nie zaakceptować fałszywych pierwiastków.'
  - eq: 't^2 - 7t - 18 = 0 \qquad (t \ge 0)'
    op: 'Odczytujemy współczynniki $a = 1$, $b = -7$, $c = -18$ i liczymy $\Delta$'
    why: 'Równanie pomocnicze jest równaniem kwadratowym z niewiadomą $t$, więc stosujemy wzór $\Delta = b^2 - 4ac$.'
  - eq: '\Delta = (-7)^2 - 4 \cdot 1 \cdot (-18) = 49 + 72 = 121'
    op: 'Obliczamy $\sqrt{\Delta} = \sqrt{121} = 11$ i wyznaczamy $t_1$ oraz $t_2$'
    why: 'Ponieważ $\Delta = 121 > 0$, równanie pomocnicze ma dwa różne pierwiastki dane wzorem $t = \frac{-b \pm \sqrt{\Delta}}{2a}$. Uwaga na znak: $-b = -(-7) = 7$.'
  - eq: '\begin{gathered} t_1 = \frac{7 - 11}{2} = \frac{-4}{2} = -2 \\ t_2 = \frac{7 + 11}{2} = \frac{18}{2} = 9 \end{gathered}'
    op: 'Sprawdzamy warunek $t \ge 0$: odrzucamy $t_1 = -2$, przyjmujemy $t_2 = 9$'
    why: 'Dla $t_1 = -2$ równanie $x^2 = -2$ nie ma rozwiązań w zbiorze liczb rzeczywistych. Wartość $t_2 = 9$ spełnia warunek $t \ge 0$, więc przechodzimy do równania $x^2 = 9$.'
  - eq: 'x^2 = 9'
    op: 'Odejmujemy $9$ od obu stron równania'
    why: 'Zapisanie równania w postaci $x^2 - 9 = 0$ chroni przed zgubieniem rozwiązania ujemnego.'
  - eq: 'x^2 - 9 = 0'
    op: 'Rozkładamy lewą stronę ze wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Liczba $9$ jest kwadratem liczby $3$, więc $x^2 - 3^2 = (x - 3)(x + 3)$.'
  - eq: '(x - 3)(x + 3) = 0'
    op: 'Przyrównujemy każdy czynnik iloczynu do zera'
    why: 'Iloczyn dwóch liczb rzeczywistych wynosi $0$ wtedy i tylko wtedy, gdy $x - 3 = 0$ lub $x + 3 = 0$.'
final: 'x = -3 \qquad \text{lub} \qquad x = 3'
result: 'Sprawdzenie w równaniu wyjściowym: dla $x = -3$ mamy $(-3)^4 - 7 \cdot (-3)^2 - 18 = 81 - 63 - 18 = 0$, a dla $x = 3$ mamy $3^4 - 7 \cdot 3^2 - 18 = 81 - 63 - 18 = 0$. Zbiorem rozwiązań równania jest $x \in \{-3,\, 3\}$.'
```

## Część B: Układ równania liniowego i równania drugiego stopnia

Przejdźmy teraz do układów dwóch równań z dwiema niewiadomymi $x$ oraz $y$, w których jedno równanie jest **liniowe** (pierwszego stopnia, na przykład $y - x = 1$), a drugie jest **równaniem drugiego stopnia** (opisuje na przykład okrąg $x^2 + y^2 = 25$, parabolę $y = x^2 - 3x - 2$ albo hiperbolę $xy = 28$).

Geometrycznie takie zadanie polega na wyznaczeniu **punktów wspólnych prostej i krzywej**. Zobacz na interaktywnej scenie, jak przesuwanie prostej zmienia wyróżnik $\Delta$ równania otrzymanego po podstawieniu – a tym samym liczbę par rozwiązań całego układu.

```scene
model: matematyka/uklad-paraboli-i-prostej
title: Ile par (x, y)? Policz punkty wspólne
caption: 'Przesuwaj prostą suwakiem albo za kółko na jej końcu – zostaje równoległa. W panelu obok wykresu (a na węższych ekranach pod nim) widzisz równanie po podstawieniu $y$ z prostej; znak jego $\Delta$ mówi, ile jest punktów wspólnych.'
height: 460
params: { tryb: uklad, krzywa: okrag, r: 5, ma: 1, n: 1, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
controls:
  - { id: n, label: Przesunięcie prostej n, type: slider, min: -10, max: 12, step: 0.5, value: 1 }
steps:
  - title: 'Okrąg i prosta y = x + 1'
    text: 'Prosta przecina okrąg $x^2 + y^2 = 25$ w dwóch punktach: $(-4, -3)$ i $(3, 4)$. To są dwie pary rozwiązań układu.'
    focus: punkty
    state: { krzywa: okrag, r: 5, ma: 1, n: 1, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
  - title: Rachunek kryje się w rysunku
    text: 'Po podstawieniu $y = x + 1$ wychodzi $2x^2 + 2x - 24 = 0$, czyli po skróceniu $x^2 + x - 12 = 0$. $\Delta = 49 > 0$ – dwa pierwiastki $x$, dwa punkty.'
    focus: rachunek
    state: { krzywa: okrag, r: 5, ma: 1, n: 1, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
  - title: Prosta wyżej – punkty się zbliżają
    text: 'Dla $y = x + 7$: $x^2 + 7x + 12 = 0$, $\Delta = 1$. Punkty $(-4, 3)$ i $(-3, 4)$ leżą już blisko siebie.'
    state: { krzywa: okrag, r: 5, ma: 1, n: 7, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
  - title: Styczna – jeden punkt
    text: 'Dla $n = 5\sqrt{2} \approx 7{,}07$ oba punkty zlewają się w jeden: $\Delta = 0$, prosta jest styczna do okręgu. Układ ma jedną parę.'
    focus: punkty
    state: { krzywa: okrag, r: 5, ma: 1, n: 7.0710678118654755, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
  - title: Prosta mija okrąg
    text: 'Dla $y = x + 8$ wychodzi $\Delta < 0$ – równanie po podstawieniu nie ma pierwiastków, a układ nie ma rozwiązań.'
    state: { krzywa: okrag, r: 5, ma: 1, n: 8, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
  - title: 'Układ z iloczynem xy = 28'
    text: 'Układ $x + y = 11$, $xy = 28$ to prosta $y = -x + 11$ i hiperbola $xy = 28$. Po podstawieniu: $x^2 - 11x + 28 = 0$, czyli punkty wspólne $(4, 7)$ i $(7, 4)$.'
    focus: punkty
    state: { krzywa: hiperbola, k: 28, ma: -1, n: 11, xmin: -1, xmax: 13, ymin: -1, ymax: 13 }
  - title: Twoja kolej
    text: 'Wróć do okręgu $x^2 + y^2 = 25$ i przesuwaj prostą $y = x + n$. Dla jakich $n$ prosta przecina okrąg w dwóch punktach, a dla jakich go mija? Sprawdzaj znak $\Delta$ w panelu.'
    state: { krzywa: okrag, r: 5, ma: 1, n: 3, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5 }
parts:
  - id: krzywa
    name: Krzywa z równania drugiego stopnia
    text: 'Okrąg $x^2 + y^2 = 25$ albo hiperbola $xy = 28$ – wszystkie punkty spełniające to równanie.'
  - id: prosta
    name: Prosta z równania liniowego
    text: 'Przesuwana równolegle: zmienia się tylko wyraz wolny $n$.'
  - id: punkty
    name: Punkty wspólne
    text: 'Każdy punkt wspólny to jedna uporządkowana para $(x, y)$ spełniająca oba równania.'
  - id: rachunek
    name: Równanie po podstawieniu
    text: 'Równanie kwadratowe z jedną niewiadomą $x$. Liczba jego pierwiastków to liczba par.'
```

Jak rozwiązać każdy układ liniowo-kwadratowy bez błędów? Zastosuj zawsze pięć tych samych kroków.

```callout
kind: wskazowka
title: Pięć kroków metody podstawiania w układzie liniowo-kwadratowym
text: |
  1. **Wybierz najwygodniejszą niewiadomą w równaniu liniowym.** Szukaj niewiadomej ze współczynnikiem $1$ albo $-1$, aby przy wyznaczaniu nie pojawiły się ułamki.
  2. **Wyznacz wybraną niewiadomą** (na przykład $y$ za pomocą $x$) i podstaw otrzymane wyrażenie **w nawiasie** w każde miejsce jej występowania w równaniu drugiego stopnia.
  3. **Rozwiąż równanie kwadratowe** z jedną niewiadomą, upraszczając je wcześniej przez redukcję wyrazów podobnych i ewentualne podzielenie obu stron przez wspólny dzielnik liczbowy.
  4. **Dobierz drugą współrzędną osobno dla każdego pierwiastka.** Dla $x_1$ policz $y_1$ ze wzoru z kroku 1, a dla $x_2$ policz $y_2$ z tego samego wzoru. Nigdy nie łącz $x_1$ z $y_2$!
  5. **Zapisz odpowiedź w postaci wyraźnych par** $(x_1,\, y_1)$ i $(x_2,\, y_2)$ oraz sprawdź każdą parę w równaniu drugiego stopnia.
```

W kolejnym kroku będziemy podnosić wyrażenie $(x + 1)$ do kwadratu oraz wykonywać działania z nawiasami. Jeśli chcesz upewnić się, że nie ucieknie wyraz środkowy ani znak minus, zajrzyj na chwilę do poniższej zakładki.

```recap
title: Kwadrat sumy i różnicy – uwaga na wyraz środkowy 2ab!
prompt: Rozwiń kartę, jeśli po podstawieniu wyrażenia do równania okręgu miewasz wątpliwości przy podnoszeniu dwumianu do kwadratu.
tabs:
  - label: Kwadrat sumy i różnicy
    text: 'Zawsze rozwijaj wszystkie trzy składniki: $(x + 1)^2 = x^2 + 2 \cdot x \cdot 1 + 1^2 = x^2 + 2x + 1$ oraz $(5 - x)^2 = 5^2 - 2 \cdot 5 \cdot x + x^2 = 25 - 10x + x^2$. Pominięcie wyrazu środkowego $2ab$ zmienia całe równanie kwadratowe i prowadzi do całkowicie błędnych pierwiastków.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Przypomnij wzory skróconego mnożenia
  - label: Nawiasy i znak minus
    text: 'Gdy podstawiasz całe wyrażenie za niewiadomą, na przykład $y = 5 - x$ do składnika $-4y$, zawsze wpisuj je w nawiasie: $-4(5 - x) = -20 + 4x$. Znak minus przed nawiasem zmienia znak każdego wyrazu w środku.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Przypomnij nawiasy i kolejność działań
```

Rozwiążmy teraz krok po kroku układ z okręgiem $x^2 + y^2 = 25$ i prostą $y - x = 1$, który przed chwilą można było obserwować na rysunku w scenie.

```derivation
title: 'Przykład 2: Układ równania okręgu i równania prostej'
task: '\begin{cases} x^2 + y^2 = 25 \\ y - x = 1 \end{cases}'
idea: 'Z równania liniowego $y - x = 1$ wyznaczamy $y$ (stoi przy nim współczynnik $+1$, więc unikamy ułamków), podstawiamy wyrażenie $(x + 1)$ do równania okręgu, rozwiązujemy równanie kwadratowe względem $x$, a następnie dla każdego $x$ osobno obliczamy jego parę $y$.'
steps:
  - eq: 'y - x = 1'
    op: 'Dodajemy $x$ do obu stron równania liniowego'
    why: 'W ten sposób izolujemy niewiadomą $y$ po lewej stronie bez dzielenia przez żadną liczbę.'
  - eq: 'y = x + 1'
    op: 'Wstawiamy $(x + 1)$ w miejsce $y$ do równania $x^2 + y^2 = 25$'
    why: 'Szukamy par liczb $(x,\, y)$ spełniających oba równania naraz, więc w równaniu okręgu wolno zastąpić $y$ równym mu wyrażeniem $x + 1$.'
  - eq: 'x^2 + (x + 1)^2 = 25'
    op: 'Rozwijamy $(x + 1)^2$ ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Dla $a = x$ i $b = 1$ dostajemy $(x + 1)^2 = x^2 + 2x + 1$. Nie wolno pominąć wyrazu środkowego $2x$.'
  - eq: 'x^2 + x^2 + 2x + 1 = 25'
    op: 'Redukujemy wyrazy podobne $x^2 + x^2 = 2x^2$ i odejmujemy $25$ od obu stron'
    why: 'Przenosimy wszystkie wyrazy na lewą stronę, aby po prawej stronie uzyskać zero potrzebne do zastosowania wzoru na wyróżnik $\Delta$.'
  - eq: '2x^2 + 2x - 24 = 0'
    op: 'Dzielimy obie strony równania przez $2$'
    why: 'Liczba $2$ jest różna od zera, więc dzielenie przez $2$ nie zmienia zbioru rozwiązań równania, a zmniejsza współczynniki i ułatwia dalsze rachunki.'
  - eq: 'x^2 + x - 12 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = 1$, $c = -12$'
    why: 'Stosujemy wzór $\Delta = b^2 - 4ac$, pamiętając o ujemnym znaku wyrazu wolnego $c = -12$.'
  - eq: '\Delta = 1^2 - 4 \cdot 1 \cdot (-12) = 1 + 48 = 49'
    op: 'Obliczamy $\sqrt{\Delta} = 7$ oraz pierwiastki $x_1$ i $x_2$'
    why: 'Ponieważ $\Delta = 49 > 0$, istnieją dwa różne rozwiązania względem $x$.'
  - eq: 'x_1 = \frac{-1 - 7}{2} = -4 \qquad \text{oraz} \qquad x_2 = \frac{-1 + 7}{2} = 3'
    op: 'Dla każdego $x$ osobno obliczamy $y$ ze wzoru $y = x + 1$'
    why: 'Każdemu $x$ odpowiada dokładnie jeden $y$ wyliczony z tego samego wzoru liniowego – nie wolno mieszać współrzędnych z różnych par.'
  - eq: '\begin{cases} x_1 = -4 \\ y_1 = -4 + 1 = -3 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 3 \\ y_2 = 3 + 1 = 4 \end{cases}'
    note: 'Sprawdzenie w równaniu okręgu: $(-4)^2 + (-3)^2 = 16 + 9 = 25$ oraz $3^2 + 4^2 = 9 + 16 = 25$.'
final: '(x,\, y) = (-4,\, -3) \qquad \text{lub} \qquad (x,\, y) = (3,\, 4)'
result: 'Układ ma dokładnie dwa rozwiązania w postaci uporządkowanych par: $(-4,\, -3)$ oraz $(3,\, 4)$. Są to dwa punkty przecięcia prostej $y = x + 1$ z okręgiem $x^2 + y^2 = 25$.'
```

## Część C: Układ dwóch okręgów – odejmowanie równań stronami

Co zrobić, gdy **oba** równania w układzie są równaniami okręgów i nigdzie nie widać gotowego równania liniowego? Spójrz na ogólną postać takiego układu:

$$
\begin{cases}
x^2 + y^2 + ax + by = c \\
x^2 + y^2 + dx + ey = f
\end{cases}
$$

Próba wyznaczenia niewiadomej $y$ bezpośrednio z pierwszego równania skończyłaby się kłopotliwym pierwiastkiem $\pm\sqrt{\dots}$ i rozbijaniem zadania na kilka przypadków. Zamiast tego zwróć uwagę na początek obu równań: w pierwszym równaniu stoi blok $x^2 + y^2$ i w drugim równaniu stoi dokładnie ten sam blok $x^2 + y^2$.

Jeśli **odejmiemy drugie równanie od pierwszego stronami**, to oba składniki drugiego stopnia znoszą się jednocześnie:

$$
(x^2 + y^2 + ax + by) - (x^2 + y^2 + dx + ey) = c - f
$$

Po redukcji $x^2 - x^2 = 0$ oraz $y^2 - y^2 = 0$ zostaje równanie pierwszego stopnia:

$$
(a - d)x + (b - e)y = c - f
$$

Zobacz najpierw, jak wygląda ta prosta na przykładzie, który za chwilę rozwiążemy rachunkiem.

```scene
model: matematyka/uklad-paraboli-i-prostej
title: Dwa okręgi i prosta z odejmowania równań
caption: 'Biały okrąg opisuje równanie (1), fioletowy – równanie (2). Po odjęciu równań stronami zostaje prosta (niebieska). Suwakiem zmienisz promień okręgu (2).'
height: 480
params: { tryb: okregi, a1: 1, b1: 2, r1: 2, a2: 3, b2: 4, r2: 2, etap: 0, xmin: -2, xmax: 8, ymin: -1, ymax: 9 }
controls:
  - { id: r2, label: 'Promień okręgu (2)', type: slider, min: 0.5, max: 6, step: 0.5, value: 2 }
steps:
  - title: Dwa okręgi, dwa równania
    text: 'Równanie (1) opisuje okrąg o środku $(1, 2)$ i promieniu $2$, a równanie (2) – okrąg o środku $(3, 4)$ i promieniu $2$. Oba zaczynają się od tego samego bloku $x^2 + y^2$.'
    state: { etap: 0, a2: 3, b2: 4, r2: 2 }
  - title: Odejmujemy równania stronami
    text: 'Bloki $x^2 + y^2$ się znoszą i zostaje $4x + 4y = 20$, czyli $x + y = 5$ – równanie prostej. Przechodzi ona przez oba punkty przecięcia okręgów: punkt wspólny spełnia oba równania, więc spełnia też ich różnicę.'
    state: { etap: 1, a2: 3, b2: 4, r2: 2 }
  - title: Dalej jak w części B
    text: 'Prostą łączymy z równaniem (1). Po podstawieniu $y = 5 - x$ wychodzi $x^2 - 4x + 3 = 0$ i $\Delta = 4 > 0$. Punkty wspólne okręgów to $(1, 4)$ i $(3, 2)$.'
    state: { etap: 2, a2: 3, b2: 4, r2: 2 }
  - title: Okręgi bez punktów wspólnych
    text: 'Gdy okrąg (2) ma promień $5$, okrąg (1) leży w jego wnętrzu. Odejmowanie nadal daje prostą, $4x + 4y = -1$, ale ta prosta mija okrąg (1): $\Delta < 0$, więc układ nie ma rozwiązań.'
    state: { etap: 2, a2: 3, b2: 4, r2: 5 }
  - title: Wspólny środek
    text: 'Gdy okręgi mają ten sam środek, odejmowanie usuwa także $x$ i $y$. Równanie $x^2 + y^2 - 2x - 4y = 4$ odjęte od (1) daje $0 = -5$ – sprzeczność, brak punktów wspólnych.'
    state: { etap: 1, a2: 1, b2: 2, r2: 3 }
  - title: Twoja kolej
    text: 'Zmieniaj promień okręgu (2). Sprawdź, że punkty przecięcia okręgów zawsze leżą na prostej z odejmowania. Dla jakich promieni punkty wspólne znikają – i co wtedy robi prosta?'
    state: { etap: 2, a2: 3, b2: 4, r2: 2 }
parts:
  - id: okrag-1
    name: Okrąg (1)
    text: '$x^2 + y^2 - 2x - 4y = -1$, czyli $(x - 1)^2 + (y - 2)^2 = 4$: środek $(1, 2)$, promień $2$.'
  - id: okrag-2
    name: Okrąg (2)
    text: '$x^2 + y^2 - 6x - 8y = -21$, czyli $(x - 3)^2 + (y - 4)^2 = 4$: środek $(3, 4)$, promień $2$.'
  - id: prosta
    name: Prosta z odejmowania
    text: 'Równanie (1) − (2) nie ma kwadratów. Każdy punkt wspólny okręgów spełnia oba równania, więc leży też na tej prostej.'
  - id: punkty
    name: Punkty wspólne
    text: 'Rozwiązania układu – każde to uporządkowana para $(x,\, y)$.'
  - id: rachunek
    name: Rachunek
    text: 'Odejmowanie równań, podstawienie prostej do równania (1), wyróżnik $\Delta$ i pary.'
```

Jeśli oba okręgi mają różne środki (czyli nie zachodzi jednocześnie $a = d$ oraz $b = e$), to otrzymane równanie opisuje **prostą** (przechodzącą przez ewentualne punkty przecięcia obu okręgów). Wystarczy połączyć to nowe równanie liniowe z **jednym** z wyjściowych równań okręgów – dostajemy układ równoważny wyjściowemu, który rozwiązujemy dokładnie metodą z części B!

```callout
kind: uwaga
title: Co jeśli po odjęciu znikną również x oraz y?
text: |
  Gdy $a = d$ oraz $b = e$, oba okręgi mają ten sam środek (są współśrodkowe). Po odjęciu równań stronami po lewej stronie zostaje samo zero: $0 = c - f$.
  - Jeśli $c \neq f$, dostajemy równość sprzeczną – okręgi współśrodkowe o różnych promieniach nigdy się nie przecinają, więc układ nie ma rozwiązań.
  - Jeśli $c = f$, dostajemy równość tożsamościową $0 = 0$ – oba równania opisują ten sam okrąg, więc rozwiązaniem układu jest każdy punkt należący do tego okręgu.
```

Przed wykonaniem przykładu z dwoma okręgami przypomnij sobie regułę bezpiecznego odejmowania całego wiersza z liczbami ujemnymi.

```recap
title: Odejmowanie równań stronami – jak nie zgubić żadnego znaku?
prompt: Rozwiń kartę, jeśli przy odejmowaniu równań z liczbami ujemnymi zdarza się pomylić znak przy x, y albo wyrazie wolnym.
tabs:
  - label: Odejmowanie całego wyrażenia w nawiasie
    text: 'Gdy odejmujesz drugie równanie od pierwszego stronami, ujmij całą lewą stronę drugiego równania i całą jego prawą stronę w nawiasy: $(L_1) - (L_2) = (P_1) - (P_2)$. Znak minus przed nawiasem zmienia znak każdego wyrazu w środku, na przykład $-(-6x) = +6x$ oraz $-(-21) = +21$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Przypomnij odejmowanie z nawiasami
  - label: Postać ogólna okręgu
    text: 'Jeśli przed $x^2$ i $y^2$ w jednym z równań stoi liczba różna od $1$, na przykład $2x^2 + 2y^2 - 4x = 10$, najpierw podziel obie strony tego równania przez $2$. Dopiero gdy w obu równaniach stoi jednakowe $x^2 + y^2$, odejmowanie stronami usuwa wszystkie kwadraty.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-okregu
    linkLabel: Przypomnij równanie okręgu
```

Rozwiążmy teraz kompletny układ dwóch okręgów krok po kroku.

```derivation
title: 'Przykład 3: Układ dwóch równań okręgów'
task: '\begin{cases} x^2 + y^2 - 2x - 4y = -1 \\ x^2 + y^2 - 6x - 8y = -21 \end{cases}'
idea: 'W obu równaniach stoi identyczny blok $x^2 + y^2$. Odejmujemy drugie równanie od pierwszego stronami, aby wyeliminować wszystkie kwadraty i otrzymać równanie prostej. Następnie łączymy tę prostą z pierwszym równaniem okręgu i rozwiązujemy układ metodą podstawiania.'
steps:
  - eq: '\begin{gathered} (x^2 + y^2 - 2x - 4y) - (x^2 + y^2 - 6x - 8y) \\ = -1 - (-21) \end{gathered}'
    op: 'Opuszczamy drugi nawias ze zmianą wszystkich znaków i upraszczamy prawą stronę'
    why: 'Znak minus przed nawiasem zmienia $-6x$ na $+6x$, $-8y$ na $+8y$ oraz $-(-21)$ na $+21$. Zapisanie nawiasów eliminuje pomyłki znakowe.'
  - eq: 'x^2 + y^2 - 2x - 4y - x^2 - y^2 + 6x + 8y = -1 + 21'
    op: 'Redukujemy wyrazy podobne ($x^2 - x^2 = 0$, $y^2 - y^2 = 0$)'
    why: 'Sumujemy współczynniki przy tych samych zmiennych: $-2x + 6x = 4x$, $-4y + 8y = 4y$ oraz $-1 + 21 = 20$.'
  - eq: '4x + 4y = 20'
    op: 'Dzielimy obie strony równania liniowego przez $4$'
    why: 'Liczba $4$ jest różna od zera i dzieli wszystkie trzy współczynniki, dzięki czemu dostajemy najprostszą możliwą postać równania prostej.'
  - eq: 'x + y = 5'
    op: 'Odejmujemy $x$ od obu stron, aby wyznaczyć $y$'
    why: 'Wyrażenie $y = 5 - x$ podstawimy do pierwszego równania okręgu, tworząc układ równoważny wyjściowemu.'
  - eq: 'y = 5 - x'
    op: 'Podstawiamy wyrażenie $(5 - x)$ w miejsce $y$ do pierwszego równania okręgu $x^2 + y^2 - 2x - 4y = -1$'
    why: 'Każde wystąpienie niewiadomej $y$ zastępujemy wyrażeniem $(5 - x)$ w nawiasie.'
  - eq: 'x^2 + (5 - x)^2 - 2x - 4(5 - x) = -1'
    op: 'Rozwijamy $(5 - x)^2 = 25 - 10x + x^2$ oraz wymnażamy $-4(5 - x) = -20 + 4x$'
    why: 'Stosujemy wzór na kwadrat różnicy i rozdzielność mnożenia, pamiętając że $(-4) \cdot (-x) = +4x$.'
  - eq: 'x^2 + 25 - 10x + x^2 - 2x - 20 + 4x = -1'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Grupujemy osobno kwadraty ($x^2 + x^2 = 2x^2$), wyrazy z $x$ ($-10x - 2x + 4x = -8x$) oraz liczby ($25 - 20 = 5$).'
  - eq: '2x^2 - 8x + 5 = -1'
    op: 'Dodajemy $1$ do obu stron, aby przenieść wszystkie wyrazy na lewą stronę'
    why: 'Równanie kwadratowe rozwiązujemy po doprowadzeniu prawej strony do zera.'
  - eq: '2x^2 - 8x + 6 = 0'
    op: 'Dzielimy obie strony równania przez $2$'
    why: 'Ponieważ $2 \neq 0$, dzielenie nie zmienia zbioru rozwiązań i upraszcza współczynniki do $a = 1$, $b = -4$, $c = 3$.'
  - eq: 'x^2 - 4x + 3 = 0'
    op: 'Liczymy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -4$, $c = 3$'
    why: 'Znak wyróżnika rozstrzyga o liczbie rozwiązań równania, a tym samym o liczbie punktów wspólnych obu okręgów.'
  - eq: '\Delta = (-4)^2 - 4 \cdot 1 \cdot 3 = 16 - 12 = 4'
    op: 'Obliczamy $\sqrt{\Delta} = 2$ i wyznaczamy pierwiastki $x_1$ oraz $x_2$'
    why: 'Skoro $\Delta = 4 > 0$, równanie ma dwa różne pierwiastki.'
  - eq: 'x_1 = \frac{4 - 2}{2} = 1 \qquad \text{oraz} \qquad x_2 = \frac{4 + 2}{2} = 3'
    op: 'Dla każdego $x$ osobno obliczamy $y$ ze wzoru $y = 5 - x$'
    why: 'Podstawienie do prostego wzoru liniowego gwarantuje, że każda para spełni oba równania okręgów.'
  - eq: '\begin{cases} x_1 = 1 \\ y_1 = 5 - 1 = 4 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 3 \\ y_2 = 5 - 3 = 2 \end{cases}'
    note: 'Sprawdzenie w drugim równaniu $x^2 + y^2 - 6x - 8y = -21$: dla $(1,\, 4)$ mamy $1 + 16 - 6 - 32 = -21$, a dla $(3,\, 2)$ mamy $9 + 4 - 18 - 16 = -21$.'
final: '(x,\, y) = (1,\, 4) \qquad \text{lub} \qquad (x,\, y) = (3,\, 2)'
result: 'Oba okręgi przecinają się w dwóch punktach: $(1,\, 4)$ oraz $(3,\, 2)$. Weryfikacja w pierwszym równaniu ($1 + 16 - 2 - 16 = -1$ oraz $9 + 4 - 6 - 8 = -1$) potwierdza poprawność obu par.'
```

## Zadania do samodzielnej próby

Rozwiąż najpierw poniższe trzy zadania na kartce. Dopiero potem odkryj kroki i porównaj każde przejście oraz zapis odpowiedzi.

```reveal
title: 'Zadanie 1: Równanie dwukwadratowe z czterema rozwiązaniami'
prompt: 'Rozwiąż równanie $x^4 - 13x^2 + 36 = 0$.'
hint: 'Wprowadź podstawienie $t = x^2$ z warunkiem $t \ge 0$. Po wyznaczeniu $t_1$ i $t_2$ sprawdź, ile liczb rzeczywistych spełnia każde z równań powrotnych $x^2 = t_1$ oraz $x^2 = t_2$.'
idea: 'Równanie zawiera wyłącznie $x^4 = (x^2)^2$ oraz $x^2$, więc podstawienie $t = x^2$ ($t \ge 0$) zamienia je w równanie kwadratowe. Obie dodatnie wartości $t$ dadzą po dwa przeciwne rozwiązania względem $x$.'
steps:
  - eq: 'x^4 - 13x^2 + 36 = 0'
    op: 'Zapisujemy czwartą potęgę $x^4$ jako $(x^2)^2$'
    why: 'Z prawa potęgowania potęgi mamy $x^4 = (x^2)^2$.'
  - eq: '(x^2)^2 - 13x^2 + 36 = 0'
    op: 'Podstawiamy $t = x^2$ z założeniem $t \ge 0$'
    why: 'Kwadrat liczby rzeczywistej jest zawsze nieujemny, więc szukamy wyłącznie rozwiązań spełniających $t \ge 0$.'
  - eq: 't^2 - 13t + 36 = 0 \qquad (t \ge 0)'
    op: 'Obliczamy wyróżnik dla $a = 1$, $b = -13$, $c = 36$'
    why: 'Stosujemy wzór $\Delta = b^2 - 4ac$.'
  - eq: '\Delta = (-13)^2 - 4 \cdot 1 \cdot 36 = 169 - 144 = 25'
    op: 'Liczymy $\sqrt{\Delta} = 5$ i wyznaczamy pierwiastki $t_1$ oraz $t_2$'
    why: 'Ponieważ $\Delta > 0$, równanie pomocnicze ma dwa różne pierwiastki.'
  - eq: 't_1 = \frac{13 - 5}{2} = 4 \qquad \text{oraz} \qquad t_2 = \frac{13 + 5}{2} = 9'
    op: 'Obie wartości spełniają warunek $t \ge 0$ – wracamy do niewiadomej $x$'
    why: 'Zarówno $4$, jak i $9$ są liczbami dodatnimi, więc żadnej z nich nie odrzucamy.'
  - eq: 'x^2 = 4 \qquad \text{lub} \qquad x^2 = 9'
    op: 'Przenosimy liczby na lewą stronę i rozkładamy różnice kwadratów'
    why: 'Równanie $x^2 - 4 = (x - 2)(x + 2) = 0$ daje dwie liczby, podobnie równanie $x^2 - 9 = (x - 3)(x + 3) = 0$.'
  - eq: '(x - 2)(x + 2) = 0 \qquad \text{lub} \qquad (x - 3)(x + 3) = 0'
    op: 'Odczytujemy wszystkie cztery pierwiastki'
    why: 'Każdy nawias zeruje się dla innej liczby rzeczywistej.'
final: 'x \in \{-3,\; -2,\; 2,\; 3\}'
result: 'Sprawdzenie: dla $x = \pm 2$ mamy $16 - 52 + 36 = 0$, a dla $x = \pm 3$ mamy $81 - 117 + 36 = 0$. Równanie ma dokładnie cztery rozwiązania rzeczywiste.'
```

```reveal
title: 'Zadanie 2: Układ paraboli i prostej'
prompt: 'Rozwiąż układ równań $\begin{cases} y = x^2 - x - 5 \\ 2x - y = 1 \end{cases}$.'
hint: 'Z drugiego równania wyznacz $y$ (dodaj $y$ i odejmij $1$ po obu stronach), a następnie podstaw otrzymane wyrażenie w miejsce $y$ do pierwszego równania.'
idea: 'Równanie liniowe $2x - y = 1$ pozwala wyznaczyć $y$ bez żadnych ułamków. Po podstawieniu do równania paraboli powstaje jedno równanie kwadratowe z niewiadomą $x$, z którego dla każdego pierwiastka osobno obliczamy odpowiadający mu $y$.'
steps:
  - eq: '2x - y = 1'
    op: 'Dodajemy $y$ do obu stron i odejmujemy $1$ od obu stron'
    why: 'Współczynnik przy $y$ wynosi $-1$, więc przeniesienie $y$ na prawą stronę natychmiast daje $+y$ bez konieczności dzielenia.'
  - eq: 'y = 2x - 1'
    op: 'Podstawiamy wyrażenie $2x - 1$ w miejsce $y$ do równania $y = x^2 - x - 5$'
    why: 'Ponieważ obie strony są równe $y$, możemy je do siebie przyrównać.'
  - eq: '2x - 1 = x^2 - x - 5'
    op: 'Odejmujemy $2x$ i dodajemy $1$ po obu stronach równania'
    why: 'Przenosimy wszystkie wyrazy na stronę z dodatnim $+x^2$, aby nie pracować z ujemnym współczynnikiem wiodącym.'
  - eq: 'x^2 - 3x - 4 = 0'
    op: 'Obliczamy wyróżnik dla $a = 1$, $b = -3$, $c = -4$'
    why: 'Wyróżnik rozstrzyga o liczbie punktów przecięcia prostej z parabolą.'
  - eq: '\Delta = (-3)^2 - 4 \cdot 1 \cdot (-4) = 9 + 16 = 25'
    op: 'Liczymy $\sqrt{\Delta} = 5$ oraz pierwiastki $x_1$ i $x_2$'
    why: 'Ponieważ $\Delta = 25 > 0$, prosta przecina parabolę w dwóch punktach.'
  - eq: 'x_1 = \frac{3 - 5}{2} = -1 \qquad \text{oraz} \qquad x_2 = \frac{3 + 5}{2} = 4'
    op: 'Do każdego wyznaczonego $x$ dobieramy $y$ ze wzoru $y = 2x - 1$'
    why: 'Każdą parę wyliczamy osobno, aby zachować poprawne przyporządkowanie współrzędnych.'
  - eq: '\begin{cases} x_1 = -1 \\ y_1 = 2 \cdot (-1) - 1 = -3 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 4 \\ y_2 = 2 \cdot 4 - 1 = 7 \end{cases}'
    note: 'Sprawdzenie w paraboli: $(-1)^2 - (-1) - 5 = 1 + 1 - 5 = -3$ oraz $4^2 - 4 - 5 = 16 - 9 = 7$.'
final: '(x,\, y) = (-1,\, -3) \qquad \text{lub} \qquad (x,\, y) = (4,\, 7)'
result: 'Układ ma dwie pary rozwiązań: $(-1,\, -3)$ oraz $(4,\, 7)$. Obie pary spełniają zarówno równanie paraboli, jak i równanie prostej.'
```

```reveal
title: 'Zadanie 3: Układ dwóch okręgów'
prompt: 'Rozwiąż układ równań $\begin{cases} x^2 + y^2 + 2y = 9 \\ x^2 + y^2 - 4x - 2y = 5 \end{cases}$.'
hint: 'Odejmij drugie równanie od pierwszego stronami, pamiętając o zmianie znaków w drugim równaniu. Z otrzymanego równania liniowego wyznacz $y$ i podstaw do pierwszego równania (jest krótsze).'
idea: 'Odejmowanie równań stronami usuwa jednocześnie $x^2$ oraz $y^2$ i daje proste równanie liniowe. Podstawiamy wyznaczoną zmienną do pierwszego, krótszego równania okręgu, rozwiązujemy równanie kwadratowe i wyliczamy pełne pary $(x,\, y)$.'
steps:
  - eq: '(x^2 + y^2 + 2y) - (x^2 + y^2 - 4x - 2y) = 9 - 5'
    op: 'Opuszczamy drugi nawias ze zmianą wszystkich znaków'
    why: 'Znak minus przed nawiasem zamienia $-4x$ na $+4x$ oraz $-2y$ na $+2y$.'
  - eq: 'x^2 + y^2 + 2y - x^2 - y^2 + 4x + 2y = 4'
    op: 'Redukujemy wyrazy podobne ($x^2 - x^2 = 0$, $y^2 - y^2 = 0$, $2y + 2y = 4y$)'
    why: 'Wszystkie wyrazy drugiego stopnia znikają, zostawiając równanie prostej.'
  - eq: '4x + 4y = 4'
    op: 'Dzielimy obie strony równania przez $4$ ($4 \neq 0$)'
    why: 'Liczba $4$ dzieli wszystkie trzy współczynniki, co daje najprostsze równanie $x + y = 1$.'
  - eq: 'x + y = 1'
    op: 'Odejmujemy $x$ od obu stron, aby wyznaczyć $y$'
  - eq: 'y = 1 - x'
    op: 'Podstawiamy wyrażenie $(1 - x)$ w miejsce $y$ do pierwszego równania $x^2 + y^2 + 2y = 9$'
    why: 'Wybieramy pierwsze równanie, ponieważ ma mniej składników, więc rachunki są krótsze i mniej podatne na błąd.'
  - eq: 'x^2 + (1 - x)^2 + 2(1 - x) = 9'
    op: 'Rozwijamy $(1 - x)^2 = 1 - 2x + x^2$ oraz wymnażamy $2(1 - x) = 2 - 2x$'
    why: 'Stosujemy wzór na kwadrat różnicy, pilnując wyrazu środkowego $-2x$.'
  - eq: 'x^2 + 1 - 2x + x^2 + 2 - 2x = 9'
    op: 'Redukujemy wyrazy podobne i odejmujemy $9$ od obu stron'
    why: 'Mamy $x^2 + x^2 = 2x^2$, $-2x - 2x = -4x$ oraz $1 + 2 - 9 = -6$.'
  - eq: '2x^2 - 4x - 6 = 0'
    op: 'Dzielimy obie strony równania przez $2$'
    why: 'Liczba $2 \neq 0$, więc zbiór rozwiązań pozostaje taki sam, a współczynniki stają się mniejsze.'
  - eq: 'x^2 - 2x - 3 = 0'
    op: 'Liczymy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -2$, $c = -3$'
    why: 'Wyróżnik rozstrzyga o liczbie punktów wspólnych obu okręgów.'
  - eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-3) = 4 + 12 = 16'
    op: 'Obliczamy $\sqrt{\Delta} = 4$ i wyznaczamy pierwiastki $x_1$ oraz $x_2$'
    why: 'Skoro $\Delta = 16 > 0$, równanie ma dwa różne rozwiązania względem $x$.'
  - eq: 'x_1 = \frac{2 - 4}{2} = -1 \qquad \text{oraz} \qquad x_2 = \frac{2 + 4}{2} = 3'
    op: 'Dla każdego $x$ osobno liczymy $y$ ze wzoru $y = 1 - x$'
    why: 'Uwaga na odejmowanie liczby ujemnej: $1 - (-1) = 1 + 1 = 2$.'
  - eq: '\begin{cases} x_1 = -1 \\ y_1 = 1 - (-1) = 2 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 3 \\ y_2 = 1 - 3 = -2 \end{cases}'
    note: 'Sprawdzenie w drugim równaniu $x^2 + y^2 - 4x - 2y = 5$: dla $(-1,\, 2)$ dostajemy $1 + 4 + 4 - 4 = 5$, a dla $(3,\, -2)$ dostajemy $9 + 4 - 12 + 4 = 5$.'
final: '(x,\, y) = (-1,\, 2) \qquad \text{lub} \qquad (x,\, y) = (3,\, -2)'
result: 'Oba okręgi przecinają się w dwóch punktach: $(-1,\, 2)$ oraz $(3,\, -2)$. Obie pary spełniają oba równania wyjściowego układu.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile rozwiązań rzeczywistych ma równanie dwukwadratowe $x^4 + 2x^2 - 8 = 0$?'
    options:
      - text: 'Cztery rozwiązania rzeczywiste, ponieważ równanie jest czwartego stopnia.'
        feedback: 'Równanie czwartego stopnia ma co najwyżej cztery rozwiązania rzeczywiste. Po podstawieniu $t = x^2$ jedna wartość $t$ okazuje się ujemna i nie daje żadnych rozwiązań rzeczywistych.'
      - text: 'Dwa rozwiązania rzeczywiste: $x = -\sqrt{2}$ oraz $x = \sqrt{2}$.'
        correct: true
      - text: 'Jedno rozwiązanie rzeczywiste: $x = \sqrt{2}$.'
        feedback: 'Równanie $x^2 = 2$ spełniają dwie liczby przeciwne: nie tylko $\sqrt{2}$, lecz także $-\sqrt{2}$.'
      - text: 'Dwa rozwiązania rzeczywiste: $x = -4$ oraz $x = 2$.'
        feedback: 'Liczby $-4$ i $2$ to wartości zmiennej pomocniczej $t = x^2$, a nie rozwiązania względem $x$! Ponadto $t_1 = -4$ należy odrzucić z warunku $t \ge 0$.'
    explanation: |
      Podstawiamy $t = x^2$ przy warunku $t \ge 0$ i otrzymujemy równanie kwadratowe:

      $$
      t^2 + 2t - 8 = 0
      $$

      Jego wyróżnik wynosi $\Delta = 2^2 - 4 \cdot 1 \cdot (-8) = 36$, więc $\sqrt{\Delta} = 6$, a pierwiastki to $t_1 = \frac{-2 - 6}{2} = -4$ oraz $t_2 = \frac{-2 + 6}{2} = 2$. Wartość $t_1 = -4$ odrzucamy, bo nie spełnia warunku $t \ge 0$. Z równania $x^2 = 2$ dostajemy dokładnie dwa rozwiązania: $x = -\sqrt{2}$ oraz $x = \sqrt{2}$.
  - question: 'Ile dokładnie rozwiązań rzeczywistych ma równanie dwukwadratowe $x^4 - 5x^2 = 0$?'
    options:
      - text: 'Cztery rozwiązania, ponieważ każdy pierwiastek pomocniczy $t$ daje dwie liczby $x$.'
        feedback: 'Dla $t = 0$ równanie $x^2 = 0$ ma tylko jedno rozwiązanie ($x = 0$), a nie dwa różne.'
      - text: 'Dwa rozwiązania: $x = 0$ oraz $x = \sqrt{5}$.'
        feedback: 'Pominięto ujemne rozwiązanie równania $x^2 = 5$, czyli liczbę $x = -\sqrt{5}$.'
      - text: 'Dwa rozwiązania: $x = -\sqrt{5}$ oraz $x = \sqrt{5}$.'
        feedback: 'W przypadku $x^4 - 5x^2 = 0$ nie wolno dzielić stronami przez $x^2$ bez sprawdzenia $x = 0$, ponieważ liczba $x = 0$ również spełnia to równanie.'
      - text: 'Trzy rozwiązania: $x = -\sqrt{5}$, $x = 0$ oraz $x = \sqrt{5}$.'
        correct: true
    explanation: |
      Wyłączamy czynnik $x^2$ przed nawias (albo podstawiamy $t = x^2 \ge 0$, otrzymując $t(t - 5) = 0$, skąd $t_1 = 0$ lub $t_2 = 5$):

      $$
      x^2(x^2 - 5) = 0
      $$

      Z równania $x^2 = 0$ dostajemy jedno rozwiązanie $x = 0$, a z równania $x^2 = 5$ dwa rozwiązania $x = -\sqrt{5}$ oraz $x = \sqrt{5}$. Łącznie równanie ma dokładnie trzy rozwiązania rzeczywiste.
  - question: 'Jakie są wszystkie pary rozwiązań układu równań $\begin{cases} x^2 + y^2 = 10 \\ y - x = 2 \end{cases}$?'
    options:
      - text: '$(-3,\, -1)$ oraz $(1,\, 3)$'
        correct: true
      - text: '$(-3,\, 3)$ oraz $(1,\, -1)$'
        feedback: 'Pomieszano drugie współrzędne par! Dla $x = -3$ ze wzoru $y = x + 2$ wychodzi $y = -1$, a dla $x = 1$ wychodzi $y = 3$.'
      - text: '$(-1,\, -3)$ oraz $(3,\, 1)$'
        feedback: 'Zamieniono miejscami współrzędną $x$ ze współrzędną $y$. Sprawdź warunek $y - x = 2$: dla $(-1,\, -3)$ różnica wynosi $-3 - (-1) = -2 \neq 2$.'
      - text: '$(-3,\, -1)$ – tylko jedna para, bo ujemne rozwiązania w układzie odrzucamy.'
        feedback: 'W układzie okręgu i prostej nie ma ograniczenia na znak współrzędnych $(x,\, y)$ – obie pary $(-3,\, -1)$ i $(1,\, 3)$ leżą na okręgu i na prostej.'
    explanation: |
      Z drugiego równania wyznaczamy $y = x + 2$ i podstawiamy do równania okręgu:

      $$
      x^2 + (x + 2)^2 = 10
      $$

      Po rozwinięciu kwadratu sumy i redukcji wyrazów podobnych otrzymujemy:

      $$
      2x^2 + 4x - 6 = 0
      $$

      Dzielimy obie strony przez $2$:

      $$
      x^2 + 2x - 3 = 0
      $$

      Stąd $x_1 = -3$ oraz $x_2 = 1$. Ze wzoru $y = x + 2$ obliczamy osobno każdą parę: dla $x_1 = -3$ mamy $y_1 = -1$, a dla $x_2 = 1$ mamy $y_2 = 3$.
  - question: 'Które równanie liniowe powstaje natychmiast po odjęciu drugiego równania od pierwszego stronami w układzie dwóch okręgów $\begin{cases} x^2 + y^2 - 4x + 2y = 5 \\ x^2 + y^2 + 2x - 6y = -3 \end{cases}$?'
    options:
      - text: '$-6x - 4y = 2$'
        feedback: 'Przy odejmowaniu drugiego równania nie zmieniono znaków przy $-6y$ oraz przy $-3$. Pamiętaj: $2y - (-6y) = 8y$ oraz $5 - (-3) = 8$.'
      - text: '$-2x + 8y = 8$'
        feedback: 'Sprawdź współczynnik przy $x$: od $-4x$ odejmujemy $+2x$, czyli $-4x - 2x = -6x$, a nie $-2x$.'
      - text: '$-6x + 8y = 8$'
        correct: true
      - text: '$-6x + 8y = 2$'
        feedback: 'Po prawej stronie odejmujemy liczbę ujemną: $5 - (-3) = 5 + 3 = 8$, a nie $5 - 3 = 2$.'
    explanation: |
      Odejmujemy drugie równanie od pierwszego stronami, ujmując oba wyrażenia w nawiasy:

      $$
      (x^2 + y^2 - 4x + 2y) - (x^2 + y^2 + 2x - 6y) = 5 - (-3)
      $$

      Po opuszczeniu nawiasu ze zmianą wszystkich znaków oraz redukcji $x^2 - x^2 = 0$ i $y^2 - y^2 = 0$ zostaje:

      $$
      (-4x - 2x) + (2y + 6y) = 5 + 3
      $$

      $$
      -6x + 8y = 8
      $$
  - question: 'Po podstawieniu równania prostej $y = x + n$ do równania okręgu $x^2 + y^2 = 25$ otrzymujemy równanie kwadratowe z jedną niewiadomą $x$. Co w geometrii oznacza sytuacja, w której wyróżnik tego równania kwadratowego spełnia warunek $\Delta = 0$?'
    options:
      - text: 'Prosta nie ma z okręgiem żadnych punktów wspólnych.'
        feedback: 'Brak punktów wspólnych odpowiada sytuacji $\Delta < 0$, gdy równanie kwadratowe nie ma żadnych pierwiastków rzeczywistych.'
      - text: 'Prosta jest styczna do okręgu i układ równań ma dokładnie jedną parę rozwiązań $(x,\, y)$.'
        correct: true
      - text: 'Prosta przechodzi przez środek okręgu i przecina go w dwóch punktach.'
        feedback: 'Dwa punkty przecięcia prostej z okręgiem odpowiadają dodatniemu wyróżnikowi $\Delta > 0$.'
      - text: 'Układ ma nieskończenie wiele rozwiązań.'
        feedback: 'Prosta i okrąg mogą mieć co najwyżej dwa punkty wspólne, nigdy nieskończenie wiele.'
    explanation: |
      Liczba pierwiastków rzeczywistych równania kwadratowego otrzymanego po podstawieniu $y = x + n$ do równania okręgu jest dokładnie równa liczbie punktów wspólnych prostej i okręgu. Gdy $\Delta = 0$, równanie ma jedno rozwiązanie $x_0$, któremu odpowiada jedno $y_0 = x_0 + n$, więc prosta dotyka okręgu w jednym punkcie (jest do niego styczna).
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Równanie dwukwadratowe** $ax^4 + bx^2 + c = 0$ sprowadzamy podstawieniem $t = x^2$ z obowiązkowym warunkiem $t \ge 0$ do równania kwadratowego $at^2 + bt + c = 0$. Ujemne $t$ odrzucamy, $t = 0$ daje $x = 0$, a każde $t > 0$ daje dwa rozwiązania: $x = -\sqrt{t}$ oraz $x = \sqrt{t}$.
  - **Układ liniowo-kwadratowy** rozwiązujemy metodą podstawiania: z równania liniowego wyznaczamy zmienną o współczynniku $1$ lub $-1$, podstawiamy ją w nawiasie do równania drugiego stopnia i dla każdego znalezionego pierwiastka wyliczamy osobno jego parę.
  - **Układ dwóch okręgów** z jednakowym blokiem $x^2 + y^2$ upraszczamy, odejmując równania stronami – znika wtedy stopień drugi i powstaje równanie prostej, które łączymy z jednym z równań okręgów.
```
