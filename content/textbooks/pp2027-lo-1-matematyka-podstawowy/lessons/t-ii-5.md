---
title: "Równania kwadratowe, nierówności liniowe i układy równań"
requirements: ["II.5", "II.6"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz nierówności liniowe z jedną niewiadomą, pamiętając o odwracaniu znaku przy dzieleniu przez liczbę ujemną, i zapiszesz wynik jako przedział,'
  - 'rozwiążesz niepełne równania kwadratowe szybkimi metodami bez liczenia delty oraz pełne równania kwadratowe z użyciem wyróżnika Δ,'
  - 'rozwiążesz układ dwóch równań liniowych metodą podstawiania lub przeciwnych współczynników oraz odróżnisz układ oznaczony, nieoznaczony i sprzeczny.'
keywords: [nierówność liniowa, równanie kwadratowe, wyróżnik delta, układ równań, metoda podstawiania, metoda przeciwnych współczynników]
---

## Trzy codzienne zagadki, trzy narzędzia algebry

Spójrz na trzy zupełnie zwyczajne sytuacje z życia:
1. Masz w portfelu $80\ \text{zł}$. Chcesz kupić bilet na koncert za $32\ \text{zł}$ oraz kilka paczek przekąsek po $6\ \text{zł}$. Ile maksymalnie paczek możesz kupić? To prowadzi do **nierówności liniowej**: $32 + 6x \le 80$.
2. Chcesz ogrodzić prostokątną rabatę o powierzchni $24\ \text{m}^2$, przy czym jeden jej bok ma być o $2\ \text{m}$ dłuższy od drugiego. To prowadzi do **równania kwadratowego**: $x(x + 2) = 24$.
3. Kupujesz w kinie $2$ bilety normalne i $3$ ulgowe za $104\ \text{zł}$, a tydzień później $1$ normalny i $2$ ulgowe za $60\ \text{zł}$. Ile kosztuje każdy rodzaj biletu? To prowadzi do **układu dwóch równań liniowych**.

W tej lekcji opanujesz wszystkie trzy narzędzia w przejrzysty, uporządkowany sposób – tak, żeby w zadaniach natychmiast widzieć, po którą metodę sięgnąć.

```callout
kind: wskazowka
title: Potrzebujesz szybkiej rozgrzewki z nawiasami, ułamkami albo pierwiastkami?
text: 'Rozwiązywanie równań i układów często wymaga sprawnego mnożenia nawiasów, skracania ułamków i liczenia pierwiastków z delty. W razie potrzeby zajrzyj najpierw na minutę do lekcji [Nawiasy, kolejność działań i ułamki bez paniki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc) lub [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).'
```

## Nierówności liniowe i zasada odwróconego znaku

Nierówność liniową (taką, w której niewiadoma $x$ występuje najwyżej w pierwszej potędze) rozwiązujemy niemal identycznie jak równanie: przenosimy wyrazy z $x$ na jedną stronę, liczby na drugą, a na końcu dzielimy przez współczynnik przy $x$.

Jest jednak **jedna kluczowa różnica**: gdy mnożysz lub dzielisz obie strony nierówności przez **liczbę ujemną**, znak nierówności **odwraca się w przeciwną stronę**!

```scene
model: matematyka/dwie-proste
title: Dlaczego znak się odwraca?
caption: 'Najpierw zobacz, co mnożenie przez −1 robi z osią liczbową, potem rozwiąż nierówność. Punkt próbny przeciągasz po osi (albo suwakiem x).'
height: 460
params: { tryb: nierownosc }
controls:
  - id: tryb
    label: Widok
    type: choice
    value: nierownosc
    options:
      - { value: lustro, label: 'mnożenie przez −1' }
      - { value: nierownosc, label: nierówność }
  - id: przyklad
    label: Nierówność
    type: choice
    value: '5-3x<=17'
    options:
      - { value: '5-3x<=17', label: '5 − 3x ≤ 17' }
      - { value: '3x<=-12', label: '3x ≤ −12' }
      - { value: '2(x-3)>=5x+3', label: '2(x − 3) ≥ 5x + 3' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 2 }
  - { id: x, label: 'Punkt próbny x', type: slider, min: -7, max: 7, step: 0.5, value: 1 }
steps:
  - title: Większa leży na prawo
    text: 'Na osi $2 < 5$: dwójka leży na lewo od piątki.'
    state: { tryb: lustro, etap: 0 }
  - title: Mnożymy przez −1
    text: 'Każda liczba przechodzi na drugą stronę zera. Teraz $-2$ leży **na prawo** od $-5$, więc $-2 > -5$. Kolejność się zamieniła – dlatego zamienia się znak nierówności.'
    state: { tryb: lustro, etap: 1 }
  - title: Najpierw próbujemy
    text: 'Nierówność $5 - 3x \le 17$. Dla $x = 1$ lewa strona to $5 - 3 = 2$, a $2 \le 17$ – prawda. Przesuń punkt daleko w lewo: od pewnego miejsca robi się fałsz.'
    state: { tryb: nierownosc, przyklad: '5-3x<=17', etap: 0, x: 1 }
  - title: Odejmujemy 5
    text: 'Po odjęciu $5$ od obu stron: $-3x \le 12$. Odejmowanie nie zmienia znaku.'
    state: { tryb: nierownosc, przyklad: '5-3x<=17', etap: 1, x: 1 }
  - title: Dzielimy przez −3
    text: 'Dzielimy przez liczbę **ujemną**, więc $\le$ zmienia się w $\ge$: $x \ge -4$. Rozwiązania to półprosta od $-4$ w prawo; pełna kropka, bo $-4$ też spełnia nierówność.'
    state: { tryb: nierownosc, przyklad: '5-3x<=17', etap: 2, x: 1 }
  - title: Dzielenie przez dodatnią
    text: 'W $3x \le -12$ dzielimy przez **dodatnią** trójkę – znak zostaje: $x \le -4$. Minus po prawej stronie nic nie zmienia.'
    state: { tryb: nierownosc, przyklad: '3x<=-12', etap: 2, x: -5 }
  - title: Twoja kolej
    text: 'Nierówność z zadania 1: $2(x - 3) \ge 5x + 3$. Przesuwaj punkt i znajdź granicę zbioru rozwiązań, a potem suwakiem „Etap” sprawdź rachunek.'
    state: { tryb: nierownosc, przyklad: '2(x-3)>=5x+3', etap: 0, x: 0 }
parts:
  - id: nierownosc
    name: Zapis nierówności
    text: 'Kolejne kroki rozwiązania. Odejmowanie i dodawanie nie zmienia znaku, dzielenie przez liczbę ujemną – odwraca go.'
  - id: punkt-probny
    name: Punkt próbny
    text: 'Podstawia swoje $x$ do wyjściowej nierówności. Zielony – nierówność prawdziwa, różowy – fałszywa.'
  - id: polprosta
    name: Zbiór rozwiązań
    text: 'Półprosta: wszystkie liczby, dla których nierówność jest prawdziwa. Pod spodem zapis w postaci przedziału.'
  - id: kraniec
    name: Kraniec
    text: 'Pełna kropka i nawias $\langle\ \rangle$ – kraniec należy do zbioru ($\le$, $\ge$). Pusta kropka i nawias $(\ )$ – nie należy ($<$, $>$).'
```

Dlaczego tak się dzieje? Sprawdź to na najprostszym przykładzie liczbowym:
$$
2 < 5
$$
Pomnóż teraz obie strony przez $-1$. Po lewej dostajesz $-2$, po prawej $-5$. Która z tych liczb leży bardziej na prawo na osi liczbowej? Oczywiście $-2$! Zatem:
$$
-2 > -5
$$
Mnożenie przez liczbę ujemną działa jak lustrzane odbicie całej osi liczbowej wokół zera – to, co było bardziej na lewo, ląduje bardziej na prawo!

### Przykład z zapisem odpowiedzi jako przedziału

```derivation
title: 'Przykład – Rozwiązywanie nierówności 5 − 3x ≤ 17'
steps:
  - eq: '5 - 3x \le 17'
    op: 'Odejmujemy $5$ od obu stron nierówności'
    why: 'Przenosimy wyraz wolny na prawą stronę, aby po lewej zostało samo wyrażenie z niewiadomą $x$. Dodawanie i odejmowanie nigdy nie zmienia znaku nierówności.'
  - eq: '-3x \le 12'
    op: 'Dzielimy obie strony przez liczbę ujemną $-3$'
    why: 'Dzielenie przez liczbę ujemną działa jak lustrzane odbicie osi liczbowej – znak $\le$ musi się odwrócić na $\ge$.'
  - eq: 'x \ge -4'
    op: 'Zapisujemy zbiór rozwiązań jako przedział liczbowy'
    why: 'Znak $\ge$ oznacza, że kraniec $-4$ należy do zbioru (nawias ostry $\langle$), a zbiór biegnie bez końca w prawo.'
  - eq: 'x \in \langle -4; +\infty)'
result: 'Zbiorem rozwiązań nierówności $5 - 3x \le 17$ jest przedział **$\langle -4; +\infty)$**.'
```

```callout
kind: uwaga
title: Nie odwracaj znaku przy dzieleniu przez liczbę dodatnią!
text: 'Jeśli dostajesz nierówność $3x \le -12$, to dzielisz przez **dodatnią** trójkę (to, że po prawej stronie stoi $-12$, nic nie zmienia!). Znak zostaje ten sam: $x \le -4$. O odwróceniu znaku decyduje wyłącznie znak liczby, przez którą **mnożysz lub dzielisz**.'
```

## Równania kwadratowe: najpierw sprytne skróty, potem wyróżnik Δ

Równanie kwadratowe w postaci ogólnej wygląda tak:

$$
ax^2 + bx + c = 0 \qquad (\text{gdzie } a \neq 0)
$$

Zanim bez zastanowienia zaczniesz liczyć deltę, spójrz przez dwie sekundy na równanie. Jeśli brakuje w nim wyrazu wolnego ($c = 0$) albo wyrazu z $x$ ($b = 0$), masz do czynienia z **równaniem niepełnym**, które rozwiązuje się w 5 sekund bez żadnych wzorów!

### Dwa sprytne skróty dla równań niepełnych

1. **Brak liczby wolnej ($ax^2 + bx = 0$): wyłącz $x$ przed nawias!**

```derivation
title: 'Przykład – Niepełne równanie kwadratowe 3x² − 12x = 0'
steps:
  - eq: '3x^2 - 12x = 0'
    op: 'Wyłączamy wspólny czynnik $3x$ poza nawias'
    why: 'Zamiana sumy na iloczyn pozwala natychmiast wyznaczyć wszystkie pierwiastki bez liczenia wyróżnika $\Delta$ i bez ryzyka zgubienia $x = 0$.'
  - eq: '3x(x - 4) = 0'
    op: 'Przyrównujemy każdy czynnik iloczynu do zera'
    why: 'Iloczyn dwóch liczb jest równy zero wtedy i tylko wtedy, gdy przynajmniej jeden z czynników wynosi zero.'
  - eq: '3x = 0 \quad \text{lub} \quad x - 4 = 0'
    op: 'Rozwiązujemy oba proste równania liniowe'
    why: 'Pierwsze dzielimy przez $3$, a w drugim dodajemy $4$ do obu stron.'
  - eq: 'x = 0 \quad \text{lub} \quad x = 4'
result: 'Równanie ma dwa rozwiązania: **$x = 0$** oraz **$x = 4$**.'
```

```callout
kind: uwaga
title: Nigdy nie dziel równania przez x!
text: 'Jeśli w równaniu $3x^2 - 12x = 0$ podzielisz obie strony przez $x$, otrzymasz $3x - 12 = 0$, czyli samo $x = 4$. Bezpowrotnie zgubisz wtedy drugie rozwiązanie $x = 0$ (bo dzieląc przez $x$, po cichu zakładasz, że $x \neq 0$)! Zamiast dzielić – **wyłączaj przed nawias**.'
```

2. **Brak wyrazu z $x$ ($ax^2 + c = 0$): przenieś liczbę lub użyj wzoru $a^2 - b^2$!**

```derivation
title: 'Przykład A – Równanie x² − 9 = 0 (różnica kwadratów)'
steps:
  - eq: 'x^2 - 9 = 0'
    op: 'Rozkładamy lewą stronę ze wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Rozkład na czynniki od razu pokazuje oba rozwiązania i chroni przed zapomnieniem o pierwiastku ujemnym.'
  - eq: '(x - 3)(x + 3) = 0'
    op: 'Przyrównujemy każdy nawias do zera'
    why: 'Iloczyn równa się zero, gdy którykolwiek z czynników jest zerem.'
  - eq: 'x - 3 = 0 \quad \text{lub} \quad x + 3 = 0'
    op: 'Wyznaczamy $x$ z obu równań'
    why: 'Można też zapisać $x^2 = 9$, pamiętając o obu rozwiązaniach, ponieważ $(-3)^2 = 9$ oraz $3^2 = 9$.'
  - eq: 'x = 3 \quad \text{lub} \quad x = -3'
result: 'Rozwiązaniami równania są liczby **$x = -3$** oraz **$x = 3$**.'
```

```derivation
title: 'Przykład B – Równanie 2x² + 8 = 0 (brak rozwiązań)'
steps:
  - eq: '2x^2 + 8 = 0'
    op: 'Odejmujemy $8$ od obu stron równania'
    why: 'Przenosimy wyraz wolny na prawą stronę, aby wyznaczyć $x^2$.'
  - eq: '2x^2 = -8'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Chcemy otrzymać samo $x^2$ po lewej stronie.'
  - eq: 'x^2 = -4'
    op: 'Sprawdzamy znak prawej strony'
    why: 'Kwadrat każdej liczby rzeczywistej jest nieujemny ($x^2 \ge 0$), więc nie może być równy liczbie ujemnej $-4$.'
  - eq: 'x \in \emptyset'
result: 'Równanie $2x^2 + 8 = 0$ **nie ma rozwiązań rzeczywistych**.'
```

### Pełne równanie kwadratowe i wyróżnik Δ

Gdy wszystkie trzy współczynniki $a, b, c$ są różne od zera, na scenę wchodzi **wyróżnik równania kwadratowego** oznaczany grecką literą **delta** ($\Delta$):

$$
\Delta = b^2 - 4ac
$$

```scene
model: matematyka/parabola-i-delta
title: Parabola i wyróżnik Δ
caption: 'Miejsca zerowe paraboli y = ax² + bx + c to rozwiązania równania ax² + bx + c = 0. Zmieniaj a, b i c i patrz, jak Δ decyduje o ich liczbie.'
height: 470
controls:
  - { id: a, label: a, type: slider, min: -3, max: 3, step: 0.5, value: 1 }
  - { id: b, label: b, type: slider, min: -8, max: 8, step: 1, value: -2 }
  - { id: c, label: c, type: slider, min: -25, max: 25, step: 1, value: -3 }
  - { id: symetria, label: 'Oś symetrii', type: toggle, value: true }
steps:
  - title: Równanie to wykres
    text: 'Wykres $y = x^2 - 2x - 3$ przecina oś $x$ w dwóch punktach: $x = -1$ i $x = 3$. To dokładnie rozwiązania równania $x^2 - 2x - 3 = 0$.'
    focus: miejsca-zerowe
    state: { a: 1, b: -2, c: -3 }
  - title: Δ > 0 – dwa rozwiązania
    text: 'Przykład z przewodnika: $2x^2 - 5x - 3 = 0$. $\Delta = 25 + 24 = 49$, $\sqrt{\Delta} = 7$, więc $x_1 = -\frac{1}{2}$, $x_2 = 3$.'
    state: { a: 2, b: -5, c: -3 }
  - title: Δ = 0 – jedno rozwiązanie
    text: 'Dla $x^2 - 4x + 4 = 0$ jest $\Delta = 16 - 16 = 0$. Parabola tylko **dotyka** osi $x$ w wierzchołku: $x_0 = 2$ (to przecież $(x - 2)^2 = 0$).'
    state: { a: 1, b: -4, c: 4 }
  - title: Δ < 0 – brak rozwiązań
    text: 'Dla $2x^2 + 8 = 0$: $\Delta = 0 - 4 \cdot 2 \cdot 8 = -64$. Cała parabola leży nad osią $x$ – żaden $x$ nie daje zera.'
    state: { a: 2, b: 0, c: 8 }
  - title: Skąd √Δ we wzorze?
    text: 'Rabata ze wstępu: $x^2 + 2x - 24 = 0$, $\Delta = 100$. Rozwiązania $-6$ i $4$ leżą symetrycznie wokół osi $x = -1$, każde w odległości $\frac{\sqrt{\Delta}}{2a} = 5$. Im mniejsza Δ, tym bliżej siebie.'
    focus: os-symetrii
    state: { a: 1, b: 2, c: -24 }
  - title: Twoja kolej
    text: 'Wróć do $x^2 - 2x - 3$ i zwiększaj $c$ suwakiem. Parabola idzie w górę, a $\Delta$ maleje. Przy jakim $c$ wychodzi $\Delta = 0$? Co dzieje się dalej?'
    state: { a: 1, b: -2, c: -3 }
parts:
  - id: parabola
    name: Parabola
    text: 'Wykres $y = ax^2 + bx + c$. Dla $a > 0$ ramiona idą w górę, dla $a < 0$ – w dół.'
  - id: delta
    name: Wyróżnik Δ
    text: '$\Delta = b^2 - 4ac$ z podstawionymi liczbami. Kolor i podświetlone pole mówią, ile rozwiązań ma równanie.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Punkty przecięcia z osią $x$ – rozwiązania równania $ax^2 + bx + c = 0$.'
  - id: os-symetrii
    name: Oś symetrii
    text: 'Prosta $x = -\frac{b}{2a}$. Miejsca zerowe leżą po obu jej stronach w odległości $\frac{\sqrt{\Delta}}{2|a|}$.'
  - id: wierzcholek
    name: Wierzchołek
    text: 'Najniższy (dla $a > 0$) albo najwyższy punkt paraboli. Leży na osi symetrii.'
  - id: wyraz-wolny
    name: Wyraz wolny c
    text: 'Dla $x = 0$ wartość to $c$ – w tym punkcie parabola przecina oś $y$.'
  - id: os-x
    name: Oś x
    text: 'Na niej czytamy rozwiązania: tam, gdzie wykres ma wartość $0$.'
```

Dlaczego $\Delta$ decyduje o liczbie rozwiązań? Ponieważ we wzorze na $x$ pojawia się **$\sqrt{\Delta}$**:
- gdy $\Delta > 0$, pierwiastek istnieje i jest dodatni – dostajemy dwa różne rozwiązania (z plusem i z minusem przed $\sqrt{\Delta}$),
- gdy $\Delta = 0$, mamy $\sqrt{0} = 0$, więc plus i minus dają ten sam wynik – jedno rozwiązanie,
- gdy $\Delta < 0$, pierwiastek kwadratowy z liczby ujemnej nie istnieje w liczbach rzeczywistych – brak rozwiązań!

| wartość wyróżnika Δ | liczba rozwiązań w R | wzory na rozwiązania |
|---|---|---|
| $\Delta > 0$ | dwa różne rozwiązania | $x_1 = \frac{-b - \sqrt{\Delta}}{2a}, \quad x_2 = \frac{-b + \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | jedno rozwiązanie (podwójne) | $x_0 = \frac{-b}{2a}$ |
| $\Delta < 0$ | brak rozwiązań rzeczywistych | $x \in \emptyset$ |

```derivation
title: 'Przykład – Rozwiązywanie równania 2x² − 5x − 3 = 0 z wyróżnikiem Δ'
steps:
  - label: 'Krok 1 – Odczytanie współczynników'
    eq: '2x^2 - 5x - 3 = 0'
    note: 'Po prawej stronie stoi zero, więc odczytujemy: $a = 2$, $b = -5$ oraz $c = -3$.'
    op: 'Podstawiamy współczynniki do wzoru na wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Warto wstawić liczby ujemne w nawiasach, aby nie pomylić znaków przy $b^2$ i $-4ac$.'
  - label: 'Krok 2 – Obliczenie wyróżnika $\Delta$'
    eq: '\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3)'
    op: 'Obliczamy potęgę $(-5)^2 = 25$ oraz iloczyn $-4 \cdot 2 \cdot (-3) = +24$'
    why: 'Dwa minusy w iloczynie $-4 \cdot 2 \cdot (-3)$ dają znak plus.'
  - eq: '\Delta = 25 + 24 = 49'
    note: 'Ponieważ $\Delta > 0$, równanie ma dwa rozwiązania, a $\sqrt{\Delta} = 7$.'
    op: 'Podstawiamy dane do wzorów na pierwiastki $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$'
    why: 'Skoro $b = -5$, to liczba przeciwna wynosi $-b = 5$, natomiast w mianowniku mamy $2a = 4$.'
  - label: 'Krok 3 – Wyznaczenie obu pierwiastków'
    eq: 'x_1 = \frac{5 - 7}{4} = -\frac{1}{2}'
    op: 'Obliczamy drugi pierwiastek z plusem przed $\sqrt{\Delta}$'
    why: 'Drugi wzór różni się jedynie znakiem przed pierwiastkiem z delty.'
  - eq: 'x_2 = \frac{5 + 7}{4} = 3'
result: 'Rozwiązaniami równania $2x^2 - 5x - 3 = 0$ są liczby **$x_1 = -\frac{1}{2}$** oraz **$x_2 = 3$**.'
```

## Układy dwóch równań liniowych

Układ dwóch równań z dwiema niewiadomymi $x$ i $y$ to po prostu dwa warunki, które muszą być spełnione **jednocześnie**. Najwygodniej rozwiązywać go jedną z dwóch klasycznych metod:

### 1. Metoda podstawiania
Wybieraj ją wtedy, gdy przy którejś niewiadomej stoi sam współczynnik $1$ albo $-1$ (łatwo ją wyznaczyć bez ułamków!).

```derivation
title: 'Przykład – Układ równań metodą podstawiania'
intro: |
  Rozwiążmy układ:

  $$
  \begin{cases}
  x + 2y = 7 \\
  3x - y = 7
  \end{cases}
  $$
steps:
  - label: 'Krok 1 – Wyznaczenie jednej niewiadomej'
    text: 'Z pierwszego równania wyznaczamy $x$, bo stoi przy nim współczynnik $1$:'
    eq: 'x = 7 - 2y'
    op: 'Podstawiamy wyrażenie $7 - 2y$ w miejsce $x$ w drugim równaniu'
    why: 'W ten sposób eliminujemy zmienną $x$ i dostajemy jedno równanie tylko z niewiadomą $y$.'
  - label: 'Krok 2 – Rozwiązanie równania z jedną niewiadomą'
    eq: '3(7 - 2y) - y = 7'
    op: 'Wymnażamy nawias po lewej stronie'
    why: 'Mnożymy $3$ przez każdy składnik w nawiasie: $3 \cdot 7 = 21$ oraz $3 \cdot (-2y) = -6y$.'
  - eq: '21 - 6y - y = 7'
    op: 'Redukujemy wyrazy z $y$ i przenosimy $21$ na prawą stronę'
    why: 'Grupujemy niewiadome po lewej stronie ($-6y - y = -7y$), a liczby po prawej ($7 - 21 = -14$).'
  - eq: '-7y = -14'
    op: 'Dzielimy obie strony przez $-7$'
    why: 'Wyznaczamy wartość niewiadomej $y$.'
  - eq: 'y = 2'
    op: 'Wracamy do wzoru $x = 7 - 2y$ i podstawiamy $y = 2$'
    why: 'Rozwiązaniem układu jest para liczb $(x, y)$, więc musimy jeszcze obliczyć $x$.'
  - label: 'Krok 3 – Wyznaczenie drugiej niewiadomej'
    eq: 'x = 7 - 2 \cdot 2 = 3'
result: 'Rozwiązaniem układu jest para liczb **$(x, y) = (3, 2)$**.'
```

### 2. Metoda przeciwnych współczynników
Wybieraj ją wtedy, gdy przy jednej z niewiadomych łatwo uzyskać liczby przeciwne (np. $+2y$ i $-2y$). Po dodaniu równań stronami ta niewiadoma natychmiast znika!

```derivation
title: 'Przykład – Układ równań metodą przeciwnych współczynników'
intro: |
  Rozwiążmy układ:

  $$
  \begin{cases}
  2x + 3y = 13 \\
  5x - 3y = 8
  \end{cases}
  $$
steps:
  - label: 'Krok 1 – Dodanie równań stronami'
    text: 'Przy niewiadomej $y$ mamy już przeciwne współczynniki $+3$ oraz $-3$, więc dodajemy oba równania stronami:'
    eq: '(2x + 5x) + (3y - 3y) = 13 + 8'
    op: 'Redukujemy wyrazy podobne'
    why: 'Składniki $+3y$ i $-3y$ znoszą się do zera, dzięki czemu zostaje równanie z jedną niewiadomą $x$.'
  - eq: '7x = 21'
    op: 'Dzielimy obie strony przez $7$'
    why: 'Wyznaczamy dokładną wartość niewiadomej $x$.'
  - eq: 'x = 3'
    op: 'Podstawiamy $x = 3$ do pierwszego równania $2x + 3y = 13$'
    why: 'Znając jedną niewiadomą, bez trudu wyznaczamy drugą z dowolnego równania układu.'
  - label: 'Krok 2 – Wyznaczenie drugiej niewiadomej'
    eq: '2 \cdot 3 + 3y = 13'
    op: 'Odejmujemy $6$ od obu stron równania'
    why: 'Po lewej zostawiamy samo $3y$, a po prawej obliczamy $13 - 6 = 7$.'
  - eq: '3y = 7'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Otrzymujemy dokładny wynik w postaci ułamka zwykłego.'
  - eq: 'y = \frac{7}{3}'
result: 'Rozwiązaniem układu jest para liczb **$(x, y) = \left(3,\ \frac{7}{3}\right)$**.'
```

Gdyby przeciwne współczynniki nie były gotowe od razu, wystarczy pomnożyć jedno (lub oba) równania przez odpowiednią liczbę różną od zera.

### Trzy możliwe zakończenia układu równań

Każde równanie liniowe z dwiema niewiadomymi opisuje **prostą** w układzie współrzędnych. Dlatego dla układu dwóch takich równań możliwe są dokładnie trzy sytuacje:

```scene
model: matematyka/dwie-proste
title: Dwie proste, trzy zakończenia
caption: 'Prosta I (niebieska) stoi w miejscu. Suwakami zmieniasz współczynniki prostej II (fioletowej) w równaniu a₂x + b₂y = c₂ i patrzysz, ile punktów wspólnych mają proste.'
height: 470
params: { tryb: uklad, a1: 1, b1: 2, c1: 7 }
controls:
  - { id: a2, label: 'a₂ (przy x)', type: slider, min: -4, max: 4, step: 1, value: 3 }
  - { id: b2, label: 'b₂ (przy y)', type: slider, min: -4, max: 4, step: 1, value: -1 }
  - { id: c2, label: 'c₂ (prawa strona)', type: slider, min: -10, max: 16, step: 1, value: 7 }
steps:
  - title: Jedno równanie – jedna prosta
    text: 'Wszystkie pary $(x, y)$ spełniające $x + 2y = 7$ leżą na niebieskiej prostej, a pary spełniające $3x - y = 7$ – na fioletowej.'
    state: { a1: 1, b1: 2, c1: 7, a2: 3, b2: -1, c2: 7 }
  - title: Oznaczony – jeden punkt
    text: 'Obie proste przechodzą przez $(3; 2)$ – to rozwiązanie z metody podstawiania. Para spełnia **oba** równania naraz.'
    focus: punkt-wspolny
    state: { a1: 1, b1: 2, c1: 7, a2: 3, b2: -1, c2: 7 }
  - title: Drugi przykład z lekcji
    text: 'Układ $2x + 3y = 13$, $5x - 3y = 8$: proste przecinają się w $\left(3; \frac{7}{3}\right)$ – tak samo jak w metodzie przeciwnych współczynników.'
    state: { a1: 2, b1: 3, c1: 13, a2: 5, b2: -3, c2: 8 }
  - title: Sprzeczny – równoległe
    text: 'Weź $x + 2y = 7$ i $2x + 4y = 4$. Lewa strona drugiego to podwojona lewa pierwszego, ale prawa nie: odejmując $2 \cdot$ I, dostajemy $0 = -10$. Proste są równoległe i się nie spotykają.'
    state: { a1: 1, b1: 2, c1: 7, a2: 2, b2: 4, c2: 4 }
  - title: Nieoznaczony – ta sama prosta
    text: 'Dla $2x + 4y = 14$ rachunek daje $0 = 0$. To to samo równanie pomnożone przez $2$ – proste się pokrywają, a rozwiązań jest nieskończenie wiele.'
    state: { a1: 1, b1: 2, c1: 7, a2: 2, b2: 4, c2: 14 }
  - title: Twoja kolej
    text: 'Przy $a_2 = 2$, $b_2 = 4$ przesuwaj suwak $c_2$: prosta przesuwa się równolegle. Kiedy proste się pokryją? A potem zmień $a_2$ – co się stanie z układem?'
    state: { a1: 1, b1: 2, c1: 7, a2: 2, b2: 4, c2: 8 }
parts:
  - id: prosta-1
    name: Prosta I
    text: 'Wykres pierwszego równania. Każdy jej punkt to para $(x, y)$, która je spełnia.'
  - id: prosta-2
    name: Prosta II
    text: 'Wykres drugiego równania. Gdy pokrywa się z prostą I, rysujemy ją przerywaną linią.'
  - id: punkt-wspolny
    name: Punkt wspólny
    text: 'Leży na obu prostych, więc spełnia oba równania – to rozwiązanie układu.'
  - id: rachunek
    name: Rodzaj układu
    text: 'Gdy proste są równoległe, eliminacja daje $0 = $ liczba: fałsz (sprzeczny) albo $0 = 0$ (nieoznaczony).'
  - id: osie
    name: Układ współrzędnych
    text: 'Te same jednostki na obu osiach – nachylenia prostych są prawdziwe.'
```

| rodzaj układu | co wychodzi w rachunkach? | liczba rozwiązań | obraz geometryczny dwóch prostych |
|---|---|---|---|
| **oznaczony** | konkretna para liczb, np. $x = 3, y = 2$ | dokładnie **jedna** para $(x, y)$ | proste przecinają się w jednym punkcie |
| **nieoznaczony** | równość zawsze prawdziwa (tożsamość), np. $0 = 0$ | **nieskończenie wiele** par | obie proste całkowicie się pokrywają |
| **sprzeczny** | równość fałszywa, np. $0 = 5$ | **brak** rozwiązań ($\emptyset$) | proste są równoległe i rozłączne |

## Ćwiczenia praktyczne

```match
title: Dobierz najszybszą metodę do równania lub układu
pairs:
  - { left: '$5x^2 - 15x = 0$', right: 'Wyłączenie 5x przed nawias (bez delty)' }
  - { left: '$4x^2 - 25 = 0$', right: 'Wzór na różnicę kwadratów (2x − 5)(2x + 5) = 0' }
  - { left: '$x^2 - 3x - 10 = 0$', right: 'Obliczenie wyróżnika Δ = b² − 4ac' }
  - { left: '$x + 4y = 9$ oraz $3x - 2y = 5$', right: 'Metoda podstawiania (wyznacz x z pierwszego równania)' }
  - { left: '$4x + 5y = 11$ oraz $2x - 5y = 1$', right: 'Metoda przeciwnych współczynników (dodaj stronami)' }
```

```reveal
title: 'Zadanie 1: Nierówność liniowa z nawiasem'
prompt: 'Rozwiąż nierówność $2(x - 3) \ge 5x + 3$ i zapisz zbiór rozwiązań w postaci przedziału.'
hint: 'Najpierw wymnóż nawias po lewej stronie, potem zbierz $x$ po lewej, a liczby po prawej. Uważaj na znak liczby, przez którą dzielisz na końcu!'
steps:
  - label: 'Krok 1 – Usunięcie nawiasu'
    eq: '2(x - 3) \ge 5x + 3'
    op: 'Wymnażamy nawias po lewej stronie'
    why: 'Z prawa rozdzielności mnożymy $2$ przez $x$ i przez $-3$, aby móc przenieść wyrazy na właściwe strony.'
  - eq: '2x - 6 \ge 5x + 3'
    op: 'Przenosimy $5x$ na lewą stronę i $-6$ na prawą stronę'
    why: 'Porządkujemy nierówność tak, aby wszystkie wyrazy z niewiadomą stały po lewej, a liczby po prawej (zmieniając znaki przenoszonych wyrazów).'
  - label: 'Krok 2 – Redukcja i dzielenie przez liczbę ujemną'
    eq: '2x - 5x \ge 3 + 6'
    op: 'Redukujemy wyrazy podobne po obu stronach'
    why: 'Upraszczamy wyrażenia: $2x - 5x = -3x$ oraz $3 + 6 = 9$.'
  - eq: '-3x \ge 9'
    op: 'Dzielimy obie strony przez liczbę ujemną $-3$'
    why: 'Dzielenie nierówności przez liczbę ujemną zawsze odwraca znak nierówności z $\ge$ na $\le$.'
  - eq: 'x \le -3'
    op: 'Zapisujemy odpowiedź w postaci przedziału'
    why: 'Znak $\le$ oznacza wszystkie liczby mniejsze od $-3$ oraz samą liczbę $-3$ (nawias domknięty $\rangle$).'
  - label: 'Krok 3 – Zapis przedziałowy'
    eq: 'x \in (-\infty; -3\rangle'
result: 'Zbiorem rozwiązań nierówności jest przedział **$x \in (-\infty; -3\rangle$**.'
```

```reveal
title: 'Zadanie 2: Równanie kwadratowe o wymiarach rabaty ze wstępu'
prompt: 'Rozwiąż równanie z zagadki ze wstępu: $x(x + 2) = 24$, pamiętając, że $x$ oznacza długość boku prostokąta w metrach.'
hint: 'Wymnóż nawias, przenieś $24$ na lewą stronę, policz $\Delta$ i na końcu sprawdź, które z rozwiązań ma sens geometryczny!'
steps:
  - label: 'Krok 1 – Sprowadzenie do postaci ogólnej'
    eq: 'x(x + 2) = 24'
    op: 'Wymnażamy nawias i przenosimy $24$ na lewą stronę'
    why: 'Aby zastosować wzór na wyróżnik $\Delta$, po prawej stronie równania kwadratowego musi stać zero.'
  - eq: 'x^2 + 2x - 24 = 0'
    note: 'Współczynniki wynoszą $a = 1$, $b = 2$ oraz $c = -24$.'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Wyróżnik rozstrzyga o liczbie pierwiastków i daje wartość $\sqrt{\Delta}$ potrzebną we wzorach na $x_1, x_2$.'
  - label: 'Krok 2 – Wyróżnik i pierwiastki'
    eq: '\Delta = 2^2 - 4 \cdot 1 \cdot (-24) = 4 + 96 = 100'
    note: 'Ponieważ $\Delta > 0$, równanie ma dwa rozwiązania, a $\sqrt{\Delta} = 10$.'
    op: 'Podstawiamy do wzorów $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$'
    why: 'Obliczamy oba pierwiastki algebraiczne, a dopiero potem sprawdzamy warunek geometryczny.'
  - eq: 'x_1 = \frac{-2 - 10}{2} = -6'
    op: 'Obliczamy drugi pierwiastek'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-2 + 10}{2} = 4'
    op: 'Sprawdzamy sens geometryczny wyników ($x > 0$)'
    why: 'Długość boku rabaty musi być dodatnia, więc odrzucamy $x_1 = -6$. Drugi bok ma długość $4 + 2 = 6\ \text{m}$.'
result: 'Rabata ma wymiary **$4\ \text{m}$ na $6\ \text{m}$** (sprawdzenie: $4 \cdot 6 = 24\ \text{m}^2$).'
```

```reveal
title: 'Zadanie 3: Ceny biletów w kinie (układ równań)'
prompt: 'Rozwiąż zagadkę kinową ze wstępu: za $2$ bilety normalne ($x$) i $3$ ulgowe ($y$) zapłacono $104\ \text{zł}$, a za $1$ normalny i $2$ ulgowe $60\ \text{zł}$. Oblicz cenę każdego biletu.'
hint: |
  Zapisz układ:

  $$
  \begin{cases}
  2x + 3y = 104 \\
  x + 2y = 60
  \end{cases}
  $$

  i użyj metody podstawiania (wyznacz $x$ z drugiego równania) albo pomnóż drugie równanie przez $-2$.
steps:
  - label: 'Krok 1 – Zapisanie układu równań'
    eq: '\begin{cases} 2x + 3y = 104 \\ x + 2y = 60 \end{cases}'
    op: 'Z drugiego równania wyznaczamy $x$'
    why: 'Przy niewiadomej $x$ w drugim równaniu stoi współczynnik $1$, więc wyznaczymy ją bez żadnych ułamków.'
  - eq: 'x = 60 - 2y'
    op: 'Podstawiamy $x = 60 - 2y$ do pierwszego równania'
    why: 'Wyeliminujemy $x$ i otrzymamy pojedyncze równanie z niewiadomą $y$.'
  - label: 'Krok 2 – Wyznaczenie ceny biletu ulgowego ($y$)'
    eq: '2(60 - 2y) + 3y = 104'
    op: 'Wymnażamy nawias po lewej stronie'
    why: 'Mnożymy $2$ przez $60$ i przez $-2y$.'
  - eq: '120 - 4y + 3y = 104'
    op: 'Redukujemy wyrazy z $y$ i odejmujemy $120$ od obu stron'
    why: 'Po lewej dostajemy $-y$, a po prawej $104 - 120 = -16$.'
  - eq: '-y = -16'
    op: 'Mnożymy obie strony przez $-1$'
    why: 'Zmieniamy znak po obu stronach, aby odczytać dodatnią wartość $y$.'
  - eq: 'y = 16'
    op: 'Obliczamy $x$ ze wzoru $x = 60 - 2y$'
    why: 'Mając cenę biletu ulgowego, wracamy do wyznaczonego wcześniej wzoru na cenę biletu normalnego.'
  - label: 'Krok 3 – Wyznaczenie ceny biletu normalnego ($x$)'
    eq: 'x = 60 - 2 \cdot 16 = 28'
    note: 'Szybkie sprawdzenie: dwa bilety normalne kosztują $56\ \text{zł}$, a trzy ulgowe $48\ \text{zł}$, czyli razem $56 + 48 = 104\ \text{zł}$ – zgadza się.'
result: 'Bilet normalny kosztuje **$28\ \text{zł}$**, a bilet ulgowy **$16\ \text{zł}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się – równania, nierówności i układy
questions:
  - question: 'Jakim przedziałem jest zbiór rozwiązań nierówności $4 - 2x < 10$?'
    options:
      - text: '$(-3; +\infty)$'
        correct: true
      - text: '$(-\infty; -3)$'
        feedback: 'Z $-2x < 6$ po podzieleniu przez ujemną liczbę $-2$ znak nierówności się odwraca: $x > -3$, czyli $(-3; +\infty)$.'
      - text: '$\langle -3; +\infty)$'
        feedback: 'W nierówności stoi ostry znak $<$, więc kraniec $-3$ musi mieć nawias okrągły.'
      - text: '$(3; +\infty)$'
        feedback: 'Sprawdź przenoszenie czwórki: $10 - 4 = 6$, a $6 : (-2) = -3$.'
  - question: 'Jakie rozwiązania ma równanie $2x^2 - 10x = 0$?'
    options:
      - text: '$x = 0$ lub $x = 5$'
        correct: true
      - text: 'Tylko $x = 5$'
        feedback: 'Nie dziel równania przez $x$! Po wyłączeniu $2x(x - 5) = 0$ widać też rozwiązanie $x = 0$.'
      - text: '$x = -5$ lub $x = 5$'
        feedback: 'Dla $x = -5$ lewa strona daje $50 + 50 = 100$, a nie $0$.'
      - text: 'Brak rozwiązań.'
        feedback: 'Równanie $ax^2 + bx = 0$ zawsze ma co najmniej jedno rozwiązanie równe $0$.'
  - question: 'Ile rozwiązań rzeczywistych ma równanie $x^2 - 4x + 5 = 0$?'
    options:
      - text: 'Zero (brak rozwiązań rzeczywistych).'
        correct: true
      - text: 'Jedno rozwiązanie.'
        feedback: 'Wyróżnik wynosi $\Delta = 16 - 20$, czyli $-4$. Ponieważ $\Delta < 0$, równanie nie ma rozwiązań w $\mathbb{R}$.'
      - text: 'Dwa rozwiązania.'
        feedback: 'Zwróć uwagę na znak plus przy piątce: otrzymujemy $\Delta = -4$, więc wyróżnik jest ujemny i nie można z niego wyciągnąć pierwiastka.'
  - question: 'Ile wynosi wyróżnik $\Delta$ równania $3x^2 - 2x - 1 = 0$?'
    options:
      - text: '$16$'
        correct: true
      - text: '$-8$'
        feedback: 'Uważaj na minus przy $c = -1$: mamy $(-2)^2 = 4$ oraz $-4 \cdot 3 \cdot (-1) = +12$, więc razem $\Delta = 16$.'
      - text: '$-16$'
        feedback: 'Kwadrat liczby $-2$ to $+4$, a $-4 \cdot 3 \cdot (-1) = +12$. Suma to $16$.'
  - question: 'Podczas rozwiązywania układu dwóch równań liniowych wszystkie niewiadome się skróciły i otrzymano równość $0 = 9$. Co to oznacza?'
    options:
      - text: 'Układ jest sprzeczny i nie ma żadnych rozwiązań.'
        correct: true
      - text: 'Układ jest nieoznaczony i ma nieskończenie wiele rozwiązań.'
        feedback: 'Układ nieoznaczony daje równość prawdziwą ($0 = 0$). Tutaj mamy fałsz ($0 = 9$), więc układ jest sprzeczny.'
      - text: 'Jednym z rozwiązań jest $x = 0, y = 9$.'
        feedback: 'Fałszywa równość oznacza, że żadna para liczb nie spełnia obu równań jednocześnie.'
```

## Podsumowanie

- W **nierówności liniowej** mnożenie lub dzielenie obu stron przez **liczbę ujemną zawsze odwraca znak nierówności**, a wynik najczęściej zapisujemy w postaci przedziału liczbowego.
- Niepełne równania kwadratowe rozwiązuj bez delty: w $ax^2 + bx = 0$ wyłącz $x$ przed nawias (nigdy nie dziel przez $x$!), a w $ax^2 - c = 0$ użyj wzoru na różnicę kwadratów.
- W pełnym równaniu $ax^2 + bx + c = 0$ oblicz wyróżnik $\Delta = b^2 - 4ac$: dla $\Delta > 0$ są dwa rozwiązania, dla $\Delta = 0$ jedno, a dla $\Delta < 0$ brak rozwiązań w $\mathbb{R}$.
- Układy dwóch równań liniowych rozwiązujemy metodą **podstawiania** (wygodna przy współczynniku $1$ lub $-1$) albo **przeciwnych współczynników** (dodawanie równań stronami).
- Układ może być **oznaczony** (jedno rozwiązanie), **nieoznaczony** ($0 = 0$, nieskończenie wiele rozwiązań) lub **sprzeczny** (fałsz typu $0 = 5$, brak rozwiązań).
