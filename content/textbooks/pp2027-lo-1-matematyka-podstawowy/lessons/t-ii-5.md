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
Rozwiążmy nierówność $5 - 3x \le 17$:
1. Odejmujemy $5$ od obu stron (dodawanie i odejmowanie nigdy nie zmienia znaku nierówności):
   $$-3x \le 12$$
2. Dzielimy obie strony przez **ujemną** liczbę $-3$, więc znak $\le$ odwraca się na $\ge$:
   $$x \ge -4$$
3. Zapisujemy zbiór rozwiązań w postaci przedziału:
   $$x \in \langle -4; +\infty)$$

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
   Przykład: $3x^2 - 12x = 0$.
   Wyłączamy wspólny czynnik $3x$:
   $$
   3x(x - 4) = 0
   $$
   Kiedy iloczyn dwóch liczb jest równy zero? Wtedy i tylko wtedy, gdy **przynajmniej jeden z czynników jest zerem**:
   $$
   3x = 0 \quad \text{lub} \quad x - 4 = 0 \qquad \Longrightarrow \qquad x = 0 \quad \text{lub} \quad x = 4
   $$

```callout
kind: uwaga
title: Nigdy nie dziel równania przez x!
text: 'Jeśli w równaniu $3x^2 - 12x = 0$ podzielisz obie strony przez $x$, otrzymasz $3x - 12 = 0$, czyli samo $x = 4$. Bezpowrotnie zgubisz wtedy drugie rozwiązanie $x = 0$ (bo dzieląc przez $x$, po cichu zakładasz, że $x \neq 0$)! Zamiast dzielić – **wyłączaj przed nawias**.'
```

2. **Brak wyrazu z $x$ ($ax^2 + c = 0$): przenieś liczbę lub użyj wzoru $a^2 - b^2$!**
   - Przykład A: $x^2 - 9 = 0 \iff (x - 3)(x + 3) = 0 \iff x = -3 \text{ lub } x = 3$.
     (Można też zapisać $x^2 = 9$, ale pamiętaj o **obu** rozwiązaniach: $-3$ oraz $3$, bo $(-3)^2 = 9$!)
   - Przykład B: $2x^2 + 8 = 0 \iff 2x^2 = -8 \iff x^2 = -4$. Kwadrat żadnej liczby rzeczywistej nie jest ujemny, więc to równanie **nie ma rozwiązań rzeczywistych** ($x \in \emptyset$).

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

```steps
title: 'Przykład krok po kroku: rozwiąż równanie 2x² − 5x − 3 = 0'
steps:
  - icon: 1️⃣
    title: Wypisz współczynniki wraz ze znakami
    text: 'Upewnij się, że po prawej stronie stoi zero. Odczytujemy: $a = 2$, $b = -5$, $c = -3$. Nie gub minusów przy $b$ i $c$!'
  - icon: 2️⃣
    title: Oblicz wyróżnik Δ = b² − 4ac
    text: 'Podstaw liczby ujemne w nawiasach: $\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 - (-24) = 25 + 24 = 49$. Ponieważ $\Delta > 0$, równanie ma dwa rozwiązania, a $\sqrt{\Delta} = \sqrt{49} = 7$.'
  - icon: 3️⃣
    title: Podstaw do wzorów na x₁ i x₂
    text: 'Uwaga: skoro $b = -5$, to $-b = -(-5) = +5$! Liczymy: $x_1 = \frac{5 - 7}{2 \cdot 2} = \frac{-2}{4} = -\frac{1}{2}$ oraz $x_2 = \frac{5 + 7}{4} = \frac{12}{4} = 3$.'
done: Odpowiedź to x = −½ lub x = 3!
```

## Układy dwóch równań liniowych

Układ dwóch równań z dwiema niewiadomymi $x$ i $y$ to po prostu dwa warunki, które muszą być spełnione **jednocześnie**. Najwygodniej rozwiązywać go jedną z dwóch klasycznych metod:

### 1. Metoda podstawiania
Wybieraj ją wtedy, gdy przy którejś niewiadomej stoi sam współczynnik $1$ albo $-1$ (łatwo ją wyznaczyć bez ułamków!).

Rozwiążmy układ:
$$
\begin{cases}
x + 2y = 7 \\
3x - y = 7
\end{cases}
$$
Z pierwszego równania wyznaczamy $x = 7 - 2y$ i wstawiamy w miejsce $x$ w drugim równaniu:
$$
3(7 - 2y) - y = 7 \implies 21 - 6y - y = 7 \implies -7y = -14 \implies y = 2
$$
Wracamy do wzoru na $x$: $x = 7 - 2 \cdot 2 = 3$. Rozwiązanie to para $(x, y) = (3, 2)$.

### 2. Metoda przeciwnych współczynników
Wybieraj ją wtedy, gdy przy jednej z niewiadomych łatwo uzyskać liczby przeciwne (np. $+2y$ i $-2y$). Po dodaniu równań stronami ta niewiadoma natychmiast znika!

Rozwiążmy układ:
$$
\begin{cases}
2x + 3y = 13 \\
5x - 3y = 8
\end{cases}
$$
Przy $y$ mamy już $+3y$ oraz $-3y$! Dodajemy oba równania stronami:
$$
(2x + 5x) + (3y - 3y) = 13 + 8 \implies 7x = 21 \implies x = 3
$$
Podstawiamy $x = 3$ do pierwszego równania: $2 \cdot 3 + 3y = 13 \implies 3y = 7 \implies y = \frac{7}{3}$. Gdyby przeciwne współczynniki nie były gotowe od razu, wystarczy pomnożyć jedno (lub oba) równania przez odpowiednią liczbę różną od zera.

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
answer: 'Mnożymy nawias: $2x - 6 \ge 5x + 3$. Przenosimy $5x$ na lewo i $-6$ na prawo: $2x - 5x \ge 3 + 6$, czyli $-3x \ge 9$. Dzielimy obie strony przez ujemną liczbę $-3$, odwracając znak nierówności: $x \le -3$. W postaci przedziału: **$x \in (-\infty; -3\rangle$**.'
```

```reveal
title: 'Zadanie 2: Równanie kwadratowe o wymiarach rabaty ze wstępu'
prompt: 'Rozwiąż równanie z zagadki ze wstępu: $x(x + 2) = 24$, pamiętając, że $x$ oznacza długość boku prostokąta w metrach.'
hint: 'Wymnóż nawias, przenieś $24$ na lewą stronę, policz $\Delta$ i na końcu sprawdź, które z rozwiązań ma sens geometryczny!'
answer: 'Otrzymujemy $x^2 + 2x - 24 = 0$, więc $a = 1, b = 2, c = -24$. Wyróżnik: $\Delta = 2^2 - 4 \cdot 1 \cdot (-24) = 4 + 96 = 100$, stąd $\sqrt{\Delta} = 10$. Liczymy pierwiastki: $x_1 = \frac{-2 - 10}{2} = -6$ oraz $x_2 = \frac{-2 + 10}{2} = 4$. Ponieważ długość boku musi być dodatnia ($x > 0$), odrzucamy $-6$. Rabata ma wymiary **$4\ \text{m}$ na $6\ \text{m}$** ($4 \cdot 6 = 24\ \text{m}^2$).'
```

```reveal
title: 'Zadanie 3: Ceny biletów w kinie (układ równań)'
prompt: 'Rozwiąż zagadkę kinową ze wstępu: za $2$ bilety normalne ($x$) i $3$ ulgowe ($y$) zapłacono $104\ \text{zł}$, a za $1$ normalny i $2$ ulgowe $60\ \text{zł}$. Oblicz cenę każdego biletu.'
hint: 'Zapisz układ $\begin{cases} 2x + 3y = 104 \\ x + 2y = 60 \end{cases}$ i użyj metody podstawiania (wyznacz $x$ z drugiego równania) albo pomnóż drugie równanie przez $-2$.'
answer: 'Z drugiego równania mamy $x = 60 - 2y$. Wstawiamy do pierwszego: $2(60 - 2y) + 3y = 104 \implies 120 - 4y + 3y = 104 \implies -y = -16 \implies y = 16$. Wówczas $x = 60 - 2 \cdot 16 = 28$. Bilet normalny kosztuje **$28\ \text{zł}$**, a bilet ulgowy **$16\ \text{zł}$**. Szybkie sprawdzenie: $2 \cdot 28 + 3 \cdot 16 = 56 + 48 = 104\ \text{zł}$ – zgadza się!'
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
        feedback: 'Dla $x = -5$ mamy $2 \cdot 25 - 10 \cdot (-5) = 50 + 50 = 100 \neq 0$.'
      - text: 'Brak rozwiązań.'
        feedback: 'Równanie $ax^2 + bx = 0$ zawsze ma co najmniej jedno rozwiązanie równe $0$.'
  - question: 'Ile rozwiązań rzeczywistych ma równanie $x^2 - 4x + 5 = 0$?'
    options:
      - text: 'Zero (brak rozwiązań rzeczywistych).'
        correct: true
      - text: 'Jedno rozwiązanie.'
        feedback: 'Policz wyróżnik: $\Delta = (-4)^2 - 4 \cdot 1 \cdot 5 = 16 - 20 = -4 < 0$. Ujemna delta oznacza brak rozwiązań w $\mathbb{R}$.'
      - text: 'Dwa rozwiązania.'
        feedback: 'Zwróć uwagę na znak plus przy piątce: $\Delta = 16 - 20 = -4 < 0$, więc nie można wyciągnąć pierwiastka.'
  - question: 'Ile wynosi wyróżnik $\Delta$ równania $3x^2 - 2x - 1 = 0$?'
    options:
      - text: '$16$'
        correct: true
      - text: '$-8$'
        feedback: 'Uważaj na minus przy $c = -1$: $\Delta = (-2)^2 - 4 \cdot 3 \cdot (-1) = 4 - (-12) = 4 + 12 = 16$.'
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
