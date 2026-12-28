---
title: "Równania kwadratowe, nierówności liniowe i układy równań"
requirements: ["III.3", "III.4", "IV.1", "IV.2"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz nierówności liniowe z jedną niewiadomą, pamiętając o odwracaniu znaku przy dzieleniu przez liczbę ujemną, i zapiszesz wynik jako przedział,'
  - 'rozwiążesz niepełne równania kwadratowe szybkimi metodami bez liczenia delty oraz pełne równania kwadratowe z użyciem wyróżnika Δ,'
  - 'rozwiążesz układ dwóch równań liniowych metodą podstawiania lub przeciwnych współczynników oraz odróżnisz układ oznaczony, nieoznaczony i sprzeczny.'
keywords: [nierówność liniowa, równanie kwadratowe, wyróżnik delta, układ równań, metoda podstawiania, metoda przeciwnych współczynników]
---

## Trzy codzienne zagadki, trzy narzędzia algebry

Spójrz na trzy zupełnie zwyczajne sytuacje z życia, budżetu i projektowania:
1. Masz w portfelu $80\ \text{zł}$. Chcesz kupić bilet na koncert za $32\ \text{zł}$ oraz kilka paczek przekąsek po $6\ \text{zł}$. Ile maksymalnie paczek możesz kupić? To prowadzi do **nierówności liniowej**: $32 + 6x \le 80$.
2. Chcesz ogrodzić prostokątną rabatę o powierzchni $24\ \text{m}^2$, przy czym jeden jej bok ma być o $2\ \text{m}$ dłuższy od drugiego. To prowadzi do **równania kwadratowego**: $x(x + 2) = 24$.
3. Kupujesz w kinie $2$ bilety normalne i $3$ ulgowe za $104\ \text{zł}$, a tydzień później $1$ normalny i $2$ ulgowe za $60\ \text{zł}$. Ile kosztuje każdy rodzaj biletu? To prowadzi do **układu dwóch równań liniowych**.

Te trzy narzędzia są fundamentem obliczeń w ekonomii, fizyce, budownictwie i informatyce. W tej lekcji uporządkujesz je krok po kroku – tak, aby w każdym zadaniu od razu rozpoznać najszybszą metodę rozwiązania.

```recap
title: Zanim zaczniesz – trzy umiejętności, na których opiera się ta lekcja
tabs:
  - label: Przedziały liczbowe na osi
    text: |
      Zbiór rozwiązań nierówności liniowej zapisujemy jako przedział: przy $<$ i $>$ stawiamy nawias okrągły, przy $\le$ i $\ge$ nawias ostry $\langle \ \rangle$, a przy $\pm\infty$ zawsze okrągły.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
  - label: Wyłączanie czynnika i różnica kwadratów
    text: |
      Niepełne równania kwadratowe rozwiązujesz w kilka sekund przez wyłączenie $x$ przed nawias albo ze wzoru $a^2 - b^2 = (a - b)(a + b)$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
  - label: Nawiasy, ułamki i pierwiastki
    text: |
      W równaniach i układach przydaje się sprawne wymnażanie nawiasów, skracanie ułamków oraz liczenie pierwiastków kwadratowych (np. $\sqrt{\Delta}$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
```

## Nierówności liniowe i zasada odwróconego znaku

**Nierówność liniowa** to nierówność, w której niewiadoma $x$ występuje najwyżej w pierwszej potędze (nie ma $x^2$, pierwiastka z $x$ ani $x$ w mianowniku). Rozwiązujemy ją niemal identycznie jak równanie: przenosimy wyrazy z $x$ na jedną stronę, liczby na drugą, a na końcu dzielimy przez **współczynnik** (liczbę stojącą przy niewiadomej $x$).

Jest jednak **jedna kluczowa różnica**: gdy mnożysz lub dzielisz obie strony nierówności przez **liczbę ujemną**, znak nierówności **odwraca się w przeciwną stronę**! Dlaczego? Sprawdź na najprostszym przykładzie liczbowym:

$$
2 < 5
$$

Pomnóż obie strony przez $-1$. Po lewej dostajesz $-2$, po prawej $-5$. Która z tych liczb leży bardziej na prawo na osi liczbowej? Oczywiście $-2$! Zatem:

$$
-2 > -5
$$

Mnożenie przez liczbę ujemną działa jak lustrzane odbicie całej osi liczbowej wokół zera – to, co było bardziej na lewo, ląduje bardziej na prawo. Zobacz to działanie na interaktywnej osi.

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

### Przykład z zapisem odpowiedzi jako przedziału

```derivation
title: 'Przykład – nierówność z dzieleniem przez liczbę ujemną'
task: '5 - 3x \le 17'
idea: 'Nierówność rozwiązujemy jak równanie – tymi samymi ruchami po obu stronach – z jednym wyjątkiem: mnożenie albo dzielenie przez liczbę ujemną odwraca znak nierówności.'
steps:
  - eq: '5 - 3x \le 17'
    op: 'Odejmujemy $5$ od obu stron'
    why: 'Gdy od obu stron odejmiemy tę samą liczbę, obie przesuwają się po osi o tyle samo w lewo – która była mniejsza, ta nadal jest mniejsza. Dodawanie i odejmowanie nie zmienia znaku nierówności.'
  - eq: '-3x \le 12'
    op: 'Dzielimy obie strony przez $-3$ i odwracamy znak: $\le$ na $\ge$'
    why: 'Dzielenie przez $-3$ to dzielenie przez $3$ (kolejność zostaje) i zmiana znaku. A zmiana znaku odbija liczby w zerze jak w lustrze: $2 < 3$, ale $-2 > -3$ – to, co było mniejsze, staje się większe.'
  - eq: 'x \ge -4'
    op: 'Zapisujemy zbiór rozwiązań jako przedział'
    why: 'Znak $\ge$ oznacza, że $-4$ należy do zbioru – nawias ostry $\langle$. Liczby większe od $-4$ ciągną się bez końca w prawo, a przy $+\infty$ nawias jest zawsze okrągły.'
final: 'x \in \langle -4; +\infty)'
```

```callout
kind: uwaga
title: Nie odwracaj znaku przy dzieleniu przez liczbę dodatnią!
text: 'Jeśli dostajesz nierówność $3x \le -12$, to dzielisz przez **dodatnią** trójkę (to, że po prawej stronie stoi $-12$, nic nie zmienia!). Znak zostaje ten sam: $x \le -4$. O odwróceniu znaku decyduje wyłącznie znak liczby, przez którą **mnożysz lub dzielisz**.'
```

## Równania kwadratowe: najpierw sprytne skróty, potem wyróżnik Δ

**Równanie kwadratowe** to równanie, w którym najwyższą potęgą niewiadomej jest kwadrat ($x^2$). Zapis uporządkowany z zerem po prawej stronie nazywamy **postacią ogólną**:

$$
ax^2 + bx + c = 0 \qquad (\text{gdzie } a \neq 0)
$$

Dlaczego wymagamy $a \neq 0$? Ponieważ dla $a = 0$ wyraz $ax^2$ znika i zostaje zwykłe równanie liniowe. Liczby $a, b$ to współczynniki przy $x^2$ i $x$, a liczba $c$ bez żadnej litery to **wyraz wolny**.

Zanim zaczniesz liczyć deltę, spójrz przez dwie sekundy na równanie. Jeśli brakuje w nim wyrazu wolnego ($c = 0$) albo wyrazu z $x$ ($b = 0$), masz do czynienia z **równaniem niepełnym**, które rozwiązuje się w 5 sekund bez żadnych wzorów! (Gdy brakuje rozwiązań rzeczywistych, zapisujemy $x \in \emptyset$, gdzie $\emptyset$ oznacza **zbiór pusty**, czyli brak jakichkolwiek rozwiązań.)

### Dwa sprytne skróty dla równań niepełnych

1. **Brak liczby wolnej ($ax^2 + bx = 0$): wyłącz $x$ przed nawias!**

```derivation
title: 'Przykład – niepełne równanie kwadratowe bez wyrazu wolnego'
task: '3x^2 - 12x = 0'
idea: 'Gdy brakuje wyrazu wolnego, wyłączamy $x$ przed nawias i korzystamy z zasady: iloczyn jest równy zero, gdy któryś czynnik jest zerem. Nie dzielimy obu stron przez $x$ – zgubilibyśmy rozwiązanie $x = 0$.'
steps:
  - eq: '3x^2 - 12x = 0'
    op: 'Wyłączamy wspólny czynnik $3x$'
    why: '$3x^2 = 3x \cdot x$ oraz $12x = 3x \cdot 4$, więc z rozdzielności $3x^2 - 12x = 3x(x - 4)$. Zamieniamy sumę na iloczyn, bo o iloczynie równym zero wiemy dużo więcej niż o sumie.'
  - eq: '3x(x - 4) = 0'
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn jest zerem wtedy i tylko wtedy, gdy przynajmniej jeden czynnik jest zerem – iloczyn liczb różnych od zera nigdy nie daje zera.'
  - eq: '3x = 0 \quad \text{lub} \quad x - 4 = 0'
    op: 'Pierwsze równanie dzielimy przez $3$, do drugiego dodajemy $4$'
final: 'x = 0 \quad \text{lub} \quad x = 4'
```

```callout
kind: uwaga
title: Nigdy nie dziel równania przez x!
text: 'Jeśli w równaniu $3x^2 - 12x = 0$ podzielisz obie strony przez $x$, otrzymasz $3x - 12 = 0$, czyli samo $x = 4$. Bezpowrotnie zgubisz wtedy drugie rozwiązanie $x = 0$ (bo dzieląc przez $x$, po cichu zakładasz, że $x \neq 0$)! Zamiast dzielić – **wyłączaj przed nawias**.'
```

2. **Brak wyrazu z $x$ ($ax^2 + c = 0$): przenieś liczbę lub użyj wzoru $a^2 - b^2$!**

```derivation
title: 'Przykład A – równanie z różnicą kwadratów'
task: 'x^2 - 9 = 0'
idea: 'Lewą stronę rozkładamy na iloczyn wzorem na różnicę kwadratów, a potem korzystamy z tego, że iloczyn jest zerem tylko wtedy, gdy któryś czynnik jest zerem.'
steps:
  - eq: 'x^2 - 9 = 0'
    op: 'Różnica kwadratów: $x^2 - 3^2 = (x - 3)(x + 3)$'
    why: '$9 = 3^2$, a $a^2 - b^2 = (a - b)(a + b)$ – po wymnożeniu nawiasów iloczyny mieszane $-3x$ i $+3x$ się znoszą.'
  - eq: '(x - 3)(x + 3) = 0'
    op: 'Przyrównujemy każdy nawias do zera'
    why: 'Iloczyn jest zerem, gdy którykolwiek czynnik jest zerem.'
  - eq: 'x - 3 = 0 \quad \text{lub} \quad x + 3 = 0'
    op: 'Wyznaczamy $x$ z obu równań'
    why: 'To samo widać z $x^2 = 9$: kwadrat równy $9$ mają dwie liczby, bo $3^2 = 9$ i $(-3)^2 = 9$. Rozkład na czynniki pilnuje, żeby nie zgubić tej ujemnej.'
final: 'x = 3 \quad \text{lub} \quad x = -3'
```

```derivation
title: 'Przykład B – równanie bez rozwiązań'
task: '2x^2 + 8 = 0'
idea: 'Wyznaczamy $x^2$ tak jak niewiadomą w równaniu liniowym, a potem sprawdzamy, czy jakaś liczba może mieć taki kwadrat.'
steps:
  - eq: '2x^2 + 8 = 0'
    op: 'Odejmujemy $8$ od obu stron'
    why: 'Ta sama liczba odjęta po obu stronach zachowuje równość – po lewej zostaje samo $2x^2$.'
  - eq: '2x^2 = -8'
    op: 'Dzielimy obie strony przez $2$'
  - eq: 'x^2 = -4'
    op: 'Sprawdzamy znak prawej strony'
    why: 'Kwadrat to liczba razy ona sama: plus razy plus i minus razy minus dają plus, a $0 \cdot 0 = 0$. Kwadrat liczby rzeczywistej nigdy nie jest ujemny, więc nie może być równy $-4$.'
final: 'x \in \emptyset'
result: 'Równanie $2x^2 + 8 = 0$ **nie ma rozwiązań rzeczywistych**.'
```

### Pełne równanie kwadratowe i wyróżnik Δ

Gdy wszystkie trzy współczynniki $a, b, c$ są różne od zera, obliczamy **wyróżnik równania kwadratowego**, oznaczany grecką literą **delta** ($\Delta$):

$$
\Delta = b^2 - 4ac
$$

Uwaga: sama $\Delta$ **nie jest rozwiązaniem $x$**! To liczba pomocnicza, która „wyróżnia” trzy przypadki i od razu mówi, ile rozwiązań (nazywanych też **pierwiastkami równania** – nie mylić z pierwiastkiem kwadratowym $\sqrt{\ }$) ma nasze równanie.

Dlaczego $\Delta$ decyduje o liczbie rozwiązań? Ponieważ we wzorze na $x$ pojawia się **$\sqrt{\Delta}$**:
- gdy $\Delta > 0$, pierwiastek istnieje i jest dodatni – dostajemy dwa różne rozwiązania (z minusem i z plusem przed $\sqrt{\Delta}$),
- gdy $\Delta = 0$, mamy $\sqrt{0} = 0$, więc oba wzory dają tę samą jedną liczbę (nazywaną **rozwiązaniem podwójnym**),
- gdy $\Delta < 0$, pierwiastek kwadratowy z liczby ujemnej nie istnieje w liczbach rzeczywistych – brak rozwiązań ($x \in \emptyset$).

| wartość wyróżnika Δ | liczba rozwiązań w R | wzory na rozwiązania |
|---|---|---|
| $\Delta > 0$ | dwa różne rozwiązania | $x_1 = \frac{-b - \sqrt{\Delta}}{2a}, \quad x_2 = \frac{-b + \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | jedno rozwiązanie (podwójne) | $x_0 = \frac{-b}{2a}$ |
| $\Delta < 0$ | brak rozwiązań rzeczywistych | $x \in \emptyset$ |

To samo widać na rysunku! Wykres wyrażenia $y = ax^2 + bx + c$ ma kształt łuku zwanego **parabolą**. Punkty, w których parabola przecina poziomą oś $x$ (czyli tam, gdzie $y = 0$), nazywamy **miejscami zerowymi** – to dokładnie rozwiązania równania $ax^2 + bx + c = 0$. Zobacz w interaktywnej scenie, jak zmiana $a, b, c$ zmienia $\Delta$ i przesuwa parabolę względem osi $x$.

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

```derivation
title: 'Przykład – równanie kwadratowe z wyróżnikiem $\Delta$'
intro: 'Rozwiązujemy równanie $2x^2 - 5x - 3 = 0$. Po prawej stronie stoi zero, więc odczytujemy współczynniki: $a = 2$, $b = -5$, $c = -3$.'
idea: 'Najpierw wyróżnik $\Delta = b^2 - 4ac$ – jego znak mówi, ile jest rozwiązań. Gdy $\Delta > 0$, są dwa: $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$ – jedno z minusem, drugie z plusem przed pierwiastkiem.'
parts:
  - label: 'Wyróżnik'
    task: '\Delta = b^2 - 4ac'
    steps:
      - eq: '\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3)'
        op: 'Potęga: $(-5)^2 = 25$; iloczyn: $4 \cdot 2 \cdot (-3) = -24$'
        why: 'Liczby ujemne wstawiamy w nawiasach. Kwadrat liczby ujemnej jest dodatni, a odjąć iloczyn ujemny $-24$ to dodać $24$.'
      - eq: '\Delta = 25 + 24'
    final: '\Delta = 49, \quad \sqrt{\Delta} = 7'
  - label: '$x_1$ – minus przed pierwiastkiem'
    task: 'x_1 = \frac{-b - \sqrt{\Delta}}{2a}'
    steps:
      - eq: 'x_1 = \frac{-(-5) - 7}{2 \cdot 2}'
        op: 'Liczymy: $-(-5) = 5$, $2 \cdot 2 = 4$'
        why: 'Liczba przeciwna do ujemnej jest dodatnia: skoro $b = -5$, to $-b = 5$.'
      - eq: 'x_1 = \frac{5 - 7}{4}'
        op: 'Licznik $5 - 7 = -2$; skracamy $\frac{-2}{4}$ przez $2$'
    final: 'x_1 = -\frac{1}{2}'
  - label: '$x_2$ – plus przed pierwiastkiem'
    task: 'x_2 = \frac{-b + \sqrt{\Delta}}{2a}'
    steps:
      - eq: 'x_2 = \frac{-(-5) + 7}{2 \cdot 2}'
        op: 'Tak samo: $-(-5) = 5$, $2 \cdot 2 = 4$'
      - eq: 'x_2 = \frac{5 + 7}{4}'
    final: 'x_2 = 3'
```

## Układy dwóch równań liniowych

**Układ dwóch równań liniowych** z dwiema niewiadomymi $x$ i $y$ to dwa warunki połączone klamrą, które muszą być prawdziwe **jednocześnie** dla jednej pary liczb $(x, y)$. Najwygodniej rozwiązywać go jedną z dwóch metod:

### 1. Metoda podstawiania
Polega na wyznaczeniu jednej niewiadomej z jednego równania i wstawieniu otrzymanego wyrażenia do drugiego równania. Wybieraj ją wtedy, gdy przy którejś niewiadomej stoi współczynnik $1$ albo $-1$ (unikniesz wtedy ułamków!).

```derivation
title: 'Przykład – układ równań metodą podstawiania'
intro: |
  Rozwiążmy układ:

  $$
  \begin{cases}
  x + 2y = 7 \\
  3x - y = 7
  \end{cases}
  $$
idea: 'Z jednego równania wyznaczamy jedną niewiadomą i wstawiamy ją do drugiego – zostaje równanie z jedną niewiadomą. Wyznaczamy $x$ z pierwszego równania, bo stoi przy nim współczynnik $1$ i nie powstaną ułamki.'
steps:
  - eq: 'x + 2y = 7'
    op: 'Odejmujemy $2y$ od obu stron'
    why: 'Chcemy mieć samo $x$ po lewej. Odjęcie tego samego po obu stronach zachowuje równość.'
  - eq: 'x = 7 - 2y'
    op: 'Wstawiamy $7 - 2y$ w miejsce $x$ w drugim równaniu'
    why: 'Oba równania mówią o tych samych liczbach $x$ i $y$, więc wszędzie, gdzie stoi $x$, wolno napisać równe mu wyrażenie $7 - 2y$. Nawias jest konieczny – trójka mnoży całe $x$.'
  - eq: '3(7 - 2y) - y = 7'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność: $3 \cdot 7 = 21$ oraz $3 \cdot (-2y) = -6y$.'
  - eq: '21 - 6y - y = 7'
    op: 'Łączymy wyrazy z $y$: $-6y - y = -7y$'
  - eq: '21 - 7y = 7'
    op: 'Odejmujemy $21$ od obu stron'
    why: 'Liczby zbieramy po prawej stronie: $7 - 21 = -14$.'
  - eq: '-7y = -14'
    op: 'Dzielimy obie strony przez $-7$'
    why: 'Minus przez minus daje plus: $-14 : (-7) = 2$. W równaniu – inaczej niż w nierówności – dzielenie przez liczbę ujemną niczego nie odwraca, bo równość działa w obie strony.'
  - eq: 'y = 2'
    op: 'Wracamy do $x = 7 - 2y$ i wstawiamy $y = 2$'
    why: 'Rozwiązaniem układu jest para liczb, więc trzeba jeszcze obliczyć $x$.'
  - eq: 'x = 7 - 2 \cdot 2'
final: '(x, y) = (3, 2)'
```

### 2. Metoda przeciwnych współczynników
Polega na uzyskaniu liczb przeciwnych przy jednej z niewiadomych (np. $+3y$ i $-3y$), a następnie **dodaniu równań stronami** (dodajemy do siebie obie lewe strony i osobno obie prawe strony). Ta niewiadoma natychmiast się znosi i zostaje równanie z jedną literą!

```derivation
title: 'Przykład – układ równań metodą przeciwnych współczynników'
intro: |
  Rozwiążmy układ:

  $$
  \begin{cases}
  2x + 3y = 13 \\
  5x - 3y = 8
  \end{cases}
  $$
idea: 'Przy $y$ stoją przeciwne współczynniki $+3$ i $-3$. Dodajemy równania stronami – $y$ znika i zostaje równanie z samym $x$.'
steps:
  - eq: '(2x + 3y) + (5x - 3y) = 13 + 8'
    op: 'Grupujemy: $x$ z $x$, $y$ z $y$'
    why: 'Dodajemy równe do równych: lewa strona pierwszego równania jest równa $13$, lewa drugiego – $8$, więc suma lewych stron jest równa $13 + 8$. Jak dwie wagi w równowadze postawione obok siebie.'
  - eq: '(2x + 5x) + (3y - 3y) = 13 + 8'
    op: 'Wyrazy $+3y$ i $-3y$ się znoszą; $13 + 8 = 21$'
  - eq: '7x = 21'
    op: 'Dzielimy obie strony przez $7$'
  - eq: 'x = 3'
    op: 'Wstawiamy $x = 3$ do pierwszego równania'
    why: 'Para $(x, y)$ ma spełniać oba równania, więc w każdym z nich wolno zamiast $x$ wpisać $3$.'
  - eq: '2 \cdot 3 + 3y = 13'
    op: 'Odejmujemy $6$ od obu stron: $13 - 6 = 7$'
  - eq: '3y = 7'
    op: 'Dzielimy obie strony przez $3$'
    why: '$7$ nie dzieli się przez $3$ bez reszty, więc wynik zostawiamy jako ułamek zwykły – dokładny, bez zaokrąglania.'
final: '(x, y) = \left(3,\ \frac{7}{3}\right)'
```

Gdyby przeciwne współczynniki nie były gotowe od razu, wystarczy pomnożyć jedno (lub oba) równania przez odpowiednią liczbę różną od zera.

### Trzy możliwe zakończenia układu równań

W **układzie współrzędnych** (na płaszczyźnie z dwiema prostopadłymi osiami $x$ i $y$) każde równanie liniowe z dwiema niewiadomymi opisuje **prostą**. Rozwiązaniem układu są punkty wspólne obu prostych, więc możliwe są dokładnie trzy sytuacje:

| rodzaj układu | co wychodzi w rachunkach? | liczba rozwiązań | obraz geometryczny dwóch prostych |
|---|---|---|---|
| **oznaczony** | konkretna para liczb, np. $x = 3, y = 2$ | dokładnie **jedna** para $(x, y)$ | proste przecinają się w jednym punkcie |
| **nieoznaczony** | **tożsamość** (równość zawsze prawdziwa), np. $0 = 0$ | **nieskończenie wiele** par | obie proste całkowicie się pokrywają |
| **sprzeczny** | równość fałszywa (sprzeczność), np. $0 = 5$ | **brak** rozwiązań ($\emptyset$) | proste są równoległe i **rozłączne** (bez punktów wspólnych) |

Zobacz te trzy układy dwóch prostych na interaktywnym wykresie.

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
idea: 'Nierówność rozwiązujemy jak równanie: nawias, potem wyrazy z $x$ na jedną stronę, liczby na drugą. Wyjątek jest jeden – dzielenie przez liczbę ujemną odwraca znak nierówności.'
steps:
  - eq: '2(x - 3) \ge 5x + 3'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność: dwójka mnoży każdy składnik w nawiasie, $2 \cdot x = 2x$ i $2 \cdot (-3) = -6$.'
  - eq: '2x - 6 \ge 5x + 3'
    op: 'Odejmujemy $5x$ od obu stron'
    why: 'Odjęcie tego samego wyrażenia po obu stronach przesuwa obie strony o tyle samo, więc znak nierówności zostaje. Tak „przenosimy” $5x$ na lewą stronę ze zmienionym znakiem.'
  - eq: '2x - 5x - 6 \ge 3'
    op: 'Dodajemy $6$ do obu stron'
  - eq: '2x - 5x \ge 3 + 6'
    op: 'Redukujemy: $2x - 5x = -3x$ i $3 + 6 = 9$'
  - eq: '-3x \ge 9'
    op: 'Dzielimy przez $-3$ i odwracamy znak: $\ge$ na $\le$'
    why: 'Dzielenie przez liczbę ujemną zmienia znak liczb, a zmiana znaku odbija oś w zerze jak w lustrze: $3 > 2$, ale $-3 < -2$. To, co było większe, staje się mniejsze.'
  - eq: 'x \le -3'
    op: 'Zapisujemy jako przedział'
    why: 'Znak $\le$ obejmuje samą liczbę $-3$ – nawias ostry $\rangle$ – oraz wszystkie liczby mniejsze, bez końca w lewo.'
final: 'x \in (-\infty; -3\rangle'
```

```reveal
title: 'Zadanie 2: Równanie kwadratowe o wymiarach rabaty ze wstępu'
prompt: 'Rozwiąż równanie z zagadki ze wstępu: $x(x + 2) = 24$, pamiętając, że $x$ oznacza długość boku prostokąta w metrach.'
hint: 'Wymnóż nawias, przenieś $24$ na lewą stronę, policz $\Delta$ i na końcu sprawdź, które z rozwiązań ma sens geometryczny!'
idea: 'Sprowadzamy równanie do postaci $ax^2 + bx + c = 0$, liczymy wyróżnik i oba pierwiastki, a na końcu sprawdzamy, który ma sens: $x$ to długość boku w metrach.'
parts:
  - label: 'Postać ogólna i $\Delta$'
    task: 'x(x + 2) = 24'
    steps:
      - eq: 'x(x + 2) = 24'
        op: 'Wymnażamy nawias'
        why: 'Rozdzielność: $x \cdot x = x^2$ i $x \cdot 2 = 2x$.'
      - eq: 'x^2 + 2x = 24'
        op: 'Odejmujemy $24$ od obu stron'
        why: 'Wzory z wyróżnikiem dotyczą postaci $ax^2 + bx + c = 0$ – po prawej stronie musi stać zero.'
      - eq: 'x^2 + 2x - 24 = 0'
        note: 'Współczynniki: $a = 1$, $b = 2$, $c = -24$.'
        op: 'Wyróżnik $\Delta = b^2 - 4ac$'
        why: 'Wyróżnik rozstrzyga, ile jest rozwiązań, i daje $\sqrt{\Delta}$ potrzebny we wzorach na $x_1$ i $x_2$.'
      - eq: '\Delta = 2^2 - 4 \cdot 1 \cdot (-24)'
        op: 'Odjąć iloczyn ujemny $-96$ to dodać $96$'
      - eq: '\Delta = 4 + 96'
    final: '\Delta = 100, \quad \sqrt{\Delta} = 10'
  - label: '$x_1$'
    task: 'x_1 = \frac{-b - \sqrt{\Delta}}{2a}'
    steps:
      - eq: 'x_1 = \frac{-2 - 10}{2 \cdot 1}'
        op: 'Licznik $-2 - 10 = -12$, mianownik $2$'
      - eq: 'x_1 = \frac{-12}{2}'
    final: 'x_1 = -6'
  - label: '$x_2$'
    task: 'x_2 = \frac{-b + \sqrt{\Delta}}{2a}'
    steps:
      - eq: 'x_2 = \frac{-2 + 10}{2 \cdot 1}'
        op: 'Licznik $-2 + 10 = 8$, mianownik $2$'
      - eq: 'x_2 = \frac{8}{2}'
    final: 'x_2 = 4'
  - label: 'Wymiary rabaty'
    steps:
      - eq: 'x_1 = -6 < 0'
        op: 'Odrzucamy $x_1$'
        why: '$x$ to długość boku rabaty – długość nie może być ujemna. Liczba $-6$ spełnia równanie, ale nie pasuje do sytuacji.'
      - eq: 'x = 4'
        op: 'Drugi bok jest o $2\ \text{m}$ dłuższy: $4 + 2 = 6$'
    final: 'x = 4\ \text{m}, \quad x + 2 = 6\ \text{m}'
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
idea: 'Metoda podstawiania: z drugiego równania wyznaczamy $x$ – stoi przy nim współczynnik $1$, więc obejdzie się bez ułamków – wstawiamy do pierwszego i dostajemy równanie z samym $y$.'
steps:
  - eq: '\begin{cases} 2x + 3y = 104 \\ x + 2y = 60 \end{cases}'
    op: 'Z drugiego równania wyznaczamy $x$: odejmujemy $2y$ od obu stron'
    why: 'Odjęcie tego samego po obu stronach zachowuje równość, a po lewej zostaje samo $x$.'
  - eq: 'x = 60 - 2y'
    op: 'Wstawiamy $60 - 2y$ w miejsce $x$ w pierwszym równaniu'
    why: 'Oba równania mówią o tych samych cenach, więc zamiast $x$ wolno wpisać równe mu wyrażenie – w nawiasie, bo dwójka mnoży całe $x$.'
  - eq: '2(60 - 2y) + 3y = 104'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność: $2 \cdot 60 = 120$ i $2 \cdot (-2y) = -4y$.'
  - eq: '120 - 4y + 3y = 104'
    op: 'Łączymy wyrazy z $y$: $-4y + 3y = -y$'
  - eq: '120 - y = 104'
    op: 'Odejmujemy $120$ od obu stron: $104 - 120 = -16$'
  - eq: '-y = -16'
    op: 'Mnożymy obie strony przez $-1$'
    why: 'Zmiana znaku po obu stronach zachowuje równość: jeśli $-y$ to $-16$, to $y$ to $16$.'
  - eq: 'y = 16'
    op: 'Wstawiamy $y = 16$ do wzoru $x = 60 - 2y$'
    why: 'Wzór na $x$ już mamy – wystarczy wstawić znaną cenę biletu ulgowego.'
  - eq: 'x = 60 - 2 \cdot 16 = 60 - 32'
    note: 'Sprawdzenie: dwa bilety normalne kosztują $56\ \text{zł}$, a trzy ulgowe $48\ \text{zł}$, czyli razem $56 + 48 = 104\ \text{zł}$ – zgadza się.'
final: 'x = 28\ \text{zł}, \quad y = 16\ \text{zł}'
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
