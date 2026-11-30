---
title: "Wierzchołek, oś symetrii, zbiór wartości i monotoniczność paraboli"
requirements: ["III.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz na podstawie wzoru kanonicznego, dlaczego każda parabola jest idealnie symetryczna względem prostej $x = p$,
  - wyznaczysz ze wzoru i odczytasz z wykresu wierzchołek, oś symetrii, zbiór wartości i przedziały monotoniczności funkcji kwadratowej,
  - wykorzystasz oś symetrii paraboli do szybkiego wyznaczania wierzchołka i porównywania wartości funkcji,
  - bezbłędnie wyznaczysz największą i najmniejszą wartość funkcji kwadratowej w przedziale domkniętym $[\alpha; \beta]$ – zarówno gdy wierzchołek wpada do przedziału, jak i gdy leży poza nim.
keywords: [wierzchołek paraboli, oś symetrii, zbiór wartości, monotoniczność, funkcja rosnąca, funkcja malejąca, przedział domknięty, wartość największa i najmniejsza]
---

## Rzut piłką i zagadka szczytu bez wzoru

Wyobraź sobie, że rzucasz piłkę do kosza. Jej wysokość nad parkietem w funkcji czasu opisuje parabola. Załóżmy, że dokładnie po $1\text{ s}$ piłka jest na wysokości $4\text{ m}$ (w locie w górę), a po $5\text{ s}$ znowu mija wysokość $4\text{ m}$ (już w locie w dół).

Czy bez znajomości wzoru tej paraboli da się dokładnie wskazać sekundę, w której piłka znalazła się w najwyższym punkcie? Tak – dokładnie w połowie między $1$ a $5$, czyli w sekundzie:

$$
t = \frac{1 + 5}{2} = 3\text{ s}
$$

To nie jest przybliżenie ani zgadywanka. W każdej paraboli droga w górę i droga w dół są swoim idealnym odbiciem lustrzanym. Skąd bierze się ta bezwzględna symetria?

## Głębokie dlaczego: dlaczego parabola ma idealną oś symetrii x = p?

```scene
model: matematyka/przesuniecia-wykresu-i-optymalizacja
title: Oś symetrii, wierzchołek i wartości na przedziale
caption: 'Parabola f(x) = a(x − p)² + q to y = ax² przesunięta o wektor [p, q]. Suwak d pokazuje dwa punkty po obu stronach osi symetrii; w dalszych krokach pojawia się przedział domknięty [α; β].'
height: 460
params: { tryb: parabola, a: -0.5, p: 3, q: 6, d: 2 }
controls:
  - id: a
    label: Współczynnik a
    type: choice
    value: -0.5
    options: [{ value: -2, label: "−2" }, { value: -1, label: "−1" }, { value: -0.5, label: "−0,5" }, { value: 0.5, label: "0,5" }, { value: 1, label: "1" }, { value: 2, label: "2" }]
  - { id: p, label: 'p (oś symetrii)', type: slider, min: -4, max: 6, step: 0.5, value: 3 }
  - { id: q, label: 'q (wierzchołek w pionie)', type: slider, min: -6, max: 8, step: 0.5, value: 6 }
  - { id: d, label: 'd – odległość od osi', type: slider, min: 0, max: 4, step: 0.5, value: 2 }
steps:
  - title: Piłka na wysokości 4 m – dwa razy
    text: 'Parabola przechodzi przez $(1, 4)$ i $(5, 4)$. Oba punkty leżą $d = 2$ od osi, więc szczyt wypada dokładnie pośrodku: $t = \frac{1 + 5}{2} = 3$.'
    focus: symetria
    state: { tryb: parabola, a: -0.5, p: 3, q: 6, d: 2, alfa: null, beta: null }
  - title: Kwadrat zjada znak
    text: 'Odsuń się o $d = 3$: $f(3 - 3) = f(3 + 3)$, bo $(-3)^2 = 3^2 = 9$. Przesuwaj suwak $d$ – kropki zawsze są na tej samej wysokości.'
    focus: symetria
    state: { tryb: parabola, a: -0.5, p: 3, q: 6, d: 3, alfa: null, beta: null }
  - title: 'Przykład 1: szczyt'
    text: '$f(x) = -2(x - 2)^2 + 2 = -2x^2 + 8x - 6$. Ramiona w dół, $W(2, 2)$ – najwyższy punkt. Zbiór wartości $(-\infty; 2]$, rośnie do $x = 2$, potem maleje.'
    focus: wierzcholek
    state: { tryb: parabola, a: -2, p: 2, q: 2, d: 0, alfa: null, beta: null }
  - title: 'Dolina: a > 0'
    text: '$f(x) = (x - 2)^2 - 3 = x^2 - 4x + 1$. Ramiona w górę, $q = -3$ to wartość najmniejsza. W zbiorze wartości jest tylko $q$, w monotoniczności tylko $p$.'
    focus: opis
    state: { tryb: parabola, a: 1, p: 2, q: -3, d: 0, alfa: null, beta: null }
  - title: 'Przedział [0; 5] – wierzchołek w środku'
    text: '$p = 2 \in [0; 5]$: kandydaci to $f(0) = 1$, $f(2) = -3$, $f(5) = 6$. Maksimum wypada na krańcu $5$ – dalej od osi niż $0$.'
    focus: ekstrema
    state: { tryb: parabola, a: 1, p: 2, q: -3, d: 0, alfa: 0, beta: 5 }
  - title: 'Przedział [3; 6] – wierzchołek poza nim'
    text: '$p = 2 \notin [3; 6]$: łuk nad przedziałem tylko rośnie. Liczymy same końce: $f(3) = -2$ (minimum) i $f(6) = 13$ (maksimum). Liczby $q$ tu nie bierzemy.'
    focus: przedzial
    state: { tryb: parabola, a: 1, p: 2, q: -3, d: 0, alfa: 3, beta: 6 }
  - title: Twoja kolej
    text: 'Zmień $a$ na ujemne i przesuń $p$: sprawdź, kiedy wierzchołek wchodzi do przedziału $[3; 6]$ i co się wtedy dzieje z maksimum.'
    state: { tryb: parabola, a: -1, p: 1, q: 4, d: 0, alfa: 3, beta: 6 }
parts:
  - id: parabola
    name: Parabola
    text: 'Wykres $f(x) = a(x - p)^2 + q$ – parabola $y = ax^2$ przesunięta o wektor $[p, q]$.'
  - id: wierzcholek
    name: 'Wierzchołek W(p, q)'
    text: 'Dla $a > 0$ najniższy punkt (minimum $q$), dla $a < 0$ najwyższy (maksimum $q$).'
  - id: os-symetrii
    name: Oś symetrii x = p
    text: 'Pionowa prosta przez wierzchołek. Punkty $p - d$ i $p + d$ mają tę samą wartość.'
  - id: symetria
    name: Dwa punkty symetryczne
    text: 'Ta sama odległość $d$ od osi – ta sama wysokość, bo $(-d)^2 = d^2$.'
  - id: przedzial
    name: 'Przedział [α; β]'
    text: 'Łuk wykresu nad przedziałem domkniętym. Najpierw pytamy: czy $p$ do niego należy?'
  - id: ekstrema
    name: Kandydaci i ekstrema
    text: 'Zawsze $f(\alpha)$ i $f(\beta)$, a $f(p)$ tylko wtedy, gdy $p \in [\alpha; \beta]$.'
  - id: opis
    name: Własności
    text: 'Wzór w dwóch postaciach, wierzchołek, zbiór wartości (z $q$) i monotoniczność (z $p$).'
```

Odpowiedź kryje się pod maską postaci kanonicznej $f(x) = a(x - p)^2 + q$. Wybierz dowolną dodatnią odległość $d$ i odsuń się na osi $OX$ od liczby $p$ o tyle samo w prawo (argument $p + d$) oraz o tyle samo w lewo (argument $p - d$).

```derivation
title: 'Dowód symetrii paraboli względem prostej x = p'
intro: 'Porównujemy wartości funkcji $f(x) = a(x - p)^2 + q$ w dwóch punktach leżących w tej samej odległości $d$ po obu stronach liczby $p$.'
steps:
  - label: 'Wartość po prawej stronie osi (argument p + d)'
    eq: 'f(p + d) = a\bigl((p + d) - p\bigr)^2 + q'
    op: 'Redukujemy $p - p$ wewnątrz nawiasu'
    why: 'Składniki $+p$ i $-p$ znoszą się wzajemnie, więc pod kwadratem zostaje samo $+d$.'
  - eq: 'f(p + d) = a \cdot d^2 + q'
  - label: 'Wartość po lewej stronie osi (argument p − d)'
    eq: 'f(p - d) = a\bigl((p - d) - p\bigr)^2 + q'
    op: 'Redukujemy $p - p$ wewnątrz nawiasu'
    why: 'Tym razem pod kwadratem zostaje liczba przeciwna $-d$.'
  - eq: 'f(p - d) = a \cdot (-d)^2 + q'
    op: 'Korzystamy z tego, że $(-d)^2 = d^2$'
    why: 'Druga potęga „zjada” znak minus: iloczyn $(-d) \cdot (-d)$ jest dokładnie równy $d^2$.'
  - eq: 'f(p - d) = a \cdot d^2 + q'
result: 'Wyniki są **dokładnie takie same**: $f(p - d) = f(p + d)$. Niezależnie od tego, czy odejdziesz od $p$ o $3$ jednostki w prawo, czy o $3$ w lewo, pod kwadratem dostaniesz tę samą liczbę $9$, a więc dokładnie tę samą wysokość $y$ na wykresie!'
```

```callout
kind: definicja
title: Oś symetrii paraboli
text: 'Pionowa prosta o równaniu **$x = p$** (przechodząca przez wierzchołek $W(p, q)$) nazywa się **osią symetrii paraboli**. Dla dowolnej liczby $d \in \mathbb{R}$ zachodzi $f(p - d) = f(p + d)$. Stąd wynika ważna własność: jeżeli dla dwóch różnych argumentów $x_A \neq x_B$ zachodzi $f(x_A) = f(x_B)$, to $p = \frac{x_A + x_B}{2}$.'
```

## Dwa światy paraboli: dolina (a > 0) i szczyt (a < 0)

Wszystkie podstawowe własności funkcji kwadratowej $f(x) = a(x - p)^2 + q$ wynikają z dwóch rzeczy: **znaku liczby $a$** oraz **współrzędnych wierzchołka $W(p, q)$**. Zobacz oba przypadki obok siebie:

```text
         a > 0 (ramiona w gore)                     a < 0 (ramiona w dol)
               os x = p                                   os x = p
                  |                                          |
           \      |      /                                 W(p, q)  <-- maksimum (y = q)
            \     |     /                                   /|\
      maleje \    |    / rosnie                      rosnie/ | \maleje
              \   |   /                                   /  |  \
               \  |  /                                   /   |   \
                \ | /                                   /    |    \
                 \|/                                   /     |     \
               W(p, q)  <-- minimum (y = q)           /      |      \
```

Sprawdźmy **dlaczego** zbiór wartości zależy od znaku $a$:
- Dla każdego $x \in \mathbb{R}$ kwadrat $(x - p)^2$ jest nieujemny: $(x - p)^2 \ge 0$, a równy $0$ jest wyłącznie dla $x = p$.
- Jeśli **$a > 0$**, to $a(x - p)^2 \ge 0$, więc po dodaniu $q$ dostajemy $f(x) \ge q$. Wszystkie wartości funkcji leżą od $q$ w górę: $ZW = [q; +\infty)$. Liczba $q$ to **najmniejsza wartość** funkcji (przyjmowana dla $x = p$), a wartości największej nie ma.
- Jeśli **$a < 0$**, to mnożenie przez liczbę ujemną odwraca znak nierówności: $a(x - p)^2 \le 0$, więc $f(x) \le q$. Wszystkie wartości leżą od $q$ w dół: $ZW = (-\infty; q]$. Liczba $q$ to **największa wartość** funkcji (przyjmowana dla $x = p$), a wartości najmniejszej nie ma.

Zestawmy cały „dowód osobisty” funkcji kwadratowej w jednej tabeli:

| Własność | Gdy $a > 0$ (ramiona w górę) | Gdy $a < 0$ (ramiona w dół) | Z której osi czytamy? |
| :--- | :--- | :--- | :--- |
| **Dziedzina** | $D = \mathbb{R}$ | $D = \mathbb{R}$ | oś $OX$ |
| **Wierzchołek** | $W(p, q)$ – najniższy punkt | $W(p, q)$ – najwyższy punkt | $p$ z $OX$, $q$ z $OY$ |
| **Oś symetrii** | prosta $x = p$ | prosta $x = p$ | oś $OX$ |
| **Zbiór wartości** | $ZW = [q; +\infty)$ | $ZW = (-\infty; q]$ | oś $OY$ (używamy $q$!) |
| **Funkcja malejąca** | $x \in (-\infty; p]$ | $x \in [p; +\infty)$ | oś $OX$ (używamy $p$!) |
| **Funkcja rosnąca** | $x \in [p; +\infty)$ | $x \in (-\infty; p]$ | oś $OX$ (używamy $p$!) |
| **Ekstremum w $\mathbb{R}$** | $y_{\min} = q$ dla $x = p$ | $y_{\max} = q$ dla $x = p$ | wartość z $OY$, argument z $OX$ |

```callout
kind: uwaga
title: Nie pomyl p z q!
text: 'To klasyczny błąd w stresie na sprawdzianie: w zbiorze wartości używasz **wyłącznie $q$** (bo to wysokość na osi $OY$), a w przedziałach monotoniczności **wyłącznie $p$** (bo to miejsce zmiany kierunku na osi $OX$). Pamiętaj też, że monotoniczność zawsze czytamy idąc wzdłuż wykresu **od lewej do prawej**! Przedziały domknięte zapisujemy jako $[q; +\infty)$, choć w części podręczników spotkasz też równoważny zapis $\langle q; +\infty)$.'
```

## Największa i najmniejsza wartość w przedziale domkniętym [α; β]

W całej dziedzinie $\mathbb{R}$ parabola ma tylko jedną wartość skrajną (albo minimum, albo maksimum). Gdy jednak wytniemy z wykresu **kawałek** nad przedziałem domkniętym $[\alpha; \beta]$, to funkcja ma na tym fragmencie **zarówno wartość najmniejszą, jak i największą**.

Wyobraź sobie wędrówkę górską wzdłuż paraboli od słupka kilometrowego $\alpha$ do słupka $\beta$. Jak znaleźć najwyższy i najniższy punkt tej trasy? Wszystko zależy od jednego prostego pytania: **czy wierzchołek $p$ leży na Twojej trasie $[\alpha; \beta]$, czy poza nią?**

### Przypadek 1: wierzchołek wpada do środka przedziału (p ∈ [α; β])

Wtedy szczyt albo najgłębsza dolina znajduje się na Twojej trasie! Jedna ze skrajnych wartości wypada na pewno w wierzchołku $q = f(p)$, a druga na tym krańcu przedziału ($\alpha$ albo $\beta$), który jest bardziej oddalony od osi symetrii $p$. Dlaczego? Bo w postaci kanonicznej $a(x - p)^2 + q$ wartość funkcji zależy wyłącznie od kwadratu odległości $d^2 = (x - p)^2$ od wierzchołka – im dalej od $p$ odejdziesz, tym bardziej wykres oddala się od wysokości $q$. Najbezpieczniej policzyć **trzy liczby**: $f(\alpha)$, $f(\beta)$ i $f(p)$, a następnie wskazać największą i najmniejszą z nich.

### Przypadek 2: wierzchołek leży poza przedziałem (p ∉ [α; β])

Wtedy cały wycinek wykresu leży po jednej stronie osi symetrii – na całym przedziale $[\alpha; \beta]$ idziesz wyłącznie w górę albo wyłącznie w dół! Wierzchołek w ogóle nie należy do badanego fragmentu, więc **nie wolno** brać liczby $q$ pod uwagę. Liczysz wyłącznie **dwie liczby** na końcach: $f(\alpha)$ oraz $f(\beta)$ – większa to $y_{\max}$, a mniejsza to $y_{\min}$.

```steps
title: 'Niezawodny algorytm: największa i najmniejsza wartość na [α; β]'
steps:
  - icon: '1'
    title: Oblicz pierwszą współrzędną wierzchołka p
    text: 'Ze wzoru $p = -\frac{b}{2a}$ (albo wprost z postaci kanonicznej) znajdź położenie osi symetrii $p$.'
  - icon: '2'
    title: Sprawdź, czy p należy do przedziału [α; β]
    text: 'Zadaj kluczowe pytanie: czy $\alpha \le p \le \beta$? Ten jeden test rozstrzyga, czy wierzchołek bierze udział w konkursie na minimum i maksimum.'
  - icon: '3'
    title: Policz wartości funkcji u kandydatów
    text: 'Jeśli $p \in [\alpha; \beta]$, oblicz **trzy** wartości: $f(\alpha)$, $f(\beta)$ oraz $f(p)$. Jeśli $p \notin [\alpha; \beta]$, oblicz tylko **dwie** wartości: $f(\alpha)$ oraz $f(\beta)$ – o wierzchołku zapomnij!'
  - icon: '4'
    title: Odczytaj wynik i sprawdź sensowność
    text: 'Największa z policzonych liczb to $y_{\max}$, najmniejsza to $y_{\min}$. Warto podać w odpowiedzi zarówno samą wartość (z osi $OY$), jak i argument $x$, dla którego jest przyjmowana.'
done: Gotowe – oba przypadki opanowane!
```

```callout
kind: zapamietaj
title: Pułapka „zawsze biorę q”
text: 'Najczęstsza strata punktów w zadaniach z przedziałem domkniętym polega na wpisywaniu $q$ jako wartości najmniejszej lub największej bez sprawdzenia, czy $p \in [\alpha; \beta]$. Jeśli parabola ma wierzchołek w $p = 1$, a pytanie dotyczy przedziału $[2; 4]$, to liczba $1$ leży poza tym przedziałem – wartość $f(1)$ w ogóle w nim nie występuje!'
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Pełna analiza funkcji ze wzoru

Dla funkcji kwadratowej $f(x) = -2x^2 + 8x - 6$ wyznacz: kierunek ramion, wierzchołek, oś symetrii, zbiór wartości, przedziały monotoniczności oraz miejsca zerowe.

```derivation
title: 'Przykład 1 – Pełna analiza funkcji f(x) = −2x² + 8x − 6'
intro: 'Odczytujemy współczynniki: $a = -2$, $b = 8$, $c = -6$. Ponieważ $a = -2 < 0$, ramiona paraboli są skierowane **w dół**.'
steps:
  - label: 'Krok 1 – Pierwsza współrzędna wierzchołka p i oś symetrii'
    eq: 'p = -\frac{b}{2a}'
    op: 'Podstawiamy $a = -2$ oraz $b = 8$'
    why: 'Wzór na $p$ wyznacza zarówno pierwszą współrzędną wierzchołka, jak i równanie osi symetrii.'
  - eq: 'p = -\frac{8}{2 \cdot (-2)}'
    op: 'Obliczamy ułamek ($-\frac{8}{-4}$)'
    why: 'Dwa minusy dają plus, więc otrzymujemy $p = 2$.'
  - eq: 'p = 2'
    note: 'Równanie **osi symetrii** to prosta $x = 2$.'
    op: 'Obliczamy drugą współrzędną wierzchołka $q = f(2)$'
    why: 'Podstawienie $p = 2$ bezpośrednio do wzoru $f(x)$ jest szybsze i mniej podatne na błędy niż liczenie $q = -\frac{\Delta}{4a}$.'
  - label: 'Krok 2 – Druga współrzędna wierzchołka q'
    eq: 'q = -2 \cdot 2^2 + 8 \cdot 2 - 6'
    op: 'Obliczamy potęgę i iloczyny'
    why: 'Dostajemy kolejno $-8 + 16 - 6$.'
  - eq: 'q = 2'
    note: 'Wierzchołek paraboli to $W(2, 2)$.'
  - label: 'Krok 3 – Zbiór wartości i monotoniczność'
    eq: 'ZW = (-\infty;\; 2]'
    note: 'Ramiona skierowane w dół ($a < 0$) oznaczają maksimum na wysokości $q = 2$. Funkcja jest **rosnąca** w $(-\infty; 2]$ oraz **malejąca** w $[2; +\infty)$.'
  - label: 'Krok 4 – Miejsca zerowe (wyróżnik i pierwiastki)'
    eq: '\Delta = 8^2 - 4 \cdot (-2) \cdot (-6)'
    op: 'Wykonujemy działania ($64 - 48$)'
    why: 'Trzy minusy w drugim wyrazie dają wynik ujemny $-48$.'
  - eq: '\Delta = 16'
    note: 'Stąd $\sqrt{\Delta} = 4$.'
    op: 'Obliczamy pierwsze miejsce zerowe ze wzoru $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$'
    why: 'Ponieważ $\Delta > 0$, funkcja ma dwa różne miejsca zerowe.'
  - eq: 'x_1 = \frac{-8 - 4}{2 \cdot (-2)} = 3'
    op: 'Obliczamy drugie miejsce zerowe $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$'
    why: 'Tym razem bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-8 + 4}{2 \cdot (-2)} = 1'
result: 'Wierzchołek to $W(2, 2)$, oś symetrii to $x = 2$, $ZW = (-\infty; 2]$, funkcja rośnie w $(-\infty; 2]$ i maleje w $[2; +\infty)$, a jej miejsca zerowe to $1$ i $3$. (Kontrola symetrii: $\frac{1 + 3}{2} = 2$, czyli dokładnie $p$!)'
```

### Przykład 2: Ta sama parabola, dwa różne przedziały domknięte

Wyznacz największą i najmniejszą wartość funkcji $f(x) = x^2 - 4x + 1$ w przedziale:
a) $[0; 5]$,
b) $[3; 6]$.

```derivation
title: 'Przykład 2 – Ekstrema funkcji f(x) = x² − 4x + 1 w przedziałach [0; 5] i [3; 6]'
steps:
  - label: 'Krok 1 – Pierwsza współrzędna wierzchołka p'
    eq: 'p = -\frac{-4}{2 \cdot 1}'
    op: 'Obliczamy wartość $p$'
    why: 'Współczynniki wynoszą $a = 1$ oraz $b = -4$. Znak minus przed ułamkiem i minus w liczniku znoszą się.'
  - eq: 'p = 2'
  - label: 'Podpunkt a) Przedział [0; 5] – wierzchołek wpada do przedziału (2 ∈ [0; 5])'
    text: 'Skoro $p = 2 \in [0; 5]$, obliczamy **trzy** wartości: na obu końcach i w wierzchołku.'
    eq: 'f(0) = 0^2 - 4 \cdot 0 + 1 = 1'
    op: 'Obliczamy wartość w wierzchołku $x = 2$'
    why: 'Dla $a = 1 > 0$ wierzchołek wyznacza najmniejszą możliwą wartość paraboli.'
  - eq: 'f(2) = 2^2 - 4 \cdot 2 + 1 = -3'
    op: 'Obliczamy wartość na prawym krańcu $x = 5$'
    why: 'Liczba $5$ leży dalej od osi symetrii $x = 2$ (odległość $3$) niż $0$ (odległość $2$), więc tam wypadnie maksimum.'
  - eq: 'f(5) = 5^2 - 4 \cdot 5 + 1 = 6'
    note: 'Spośród liczb $\{1, -3, 6\}$ najmniejsza to $-3$, a największa to $6$.'
  - label: 'Podpunkt b) Przedział [3; 6] – wierzchołek poza przedziałem (2 ∉ [3; 6])'
    text: 'Wierzchołek leży poza badanym przedziałem! Na prawo od $x = 2$ funkcja jest wyłącznie rosnąca, więc obliczamy tylko wartości na obu końcach.'
    eq: 'f(3) = 3^2 - 4 \cdot 3 + 1 = -2'
    op: 'Obliczamy wartość na prawym krańcu $x = 6$'
    why: 'Ponieważ funkcja rośnie na całym $[3; 6]$, wartość w $x = 6$ da maksimum.'
  - eq: 'f(6) = 6^2 - 4 \cdot 6 + 1 = 13'
result: '**Odpowiedź a):** $y_{\min} = -3$ (dla $x = 2$) oraz $y_{\max} = 6$ (dla $x = 5$). **Odpowiedź b):** $y_{\min} = -2$ (dla $x = 3$) oraz $y_{\max} = 13$ (dla $x = 6$).'
```

### Przykład 3: Wniosek z samej osi symetrii

O pewnej funkcji kwadratowej $f$ wiadomo tylko tyle, że $f(-1) = 7$, $f(5) = 7$, a największą wartością tej funkcji w $\mathbb{R}$ jest $11$. Wyznacz przedziały monotoniczności funkcji $f$, podaj wartość $f(2)$ oraz porównaj liczby $f(0)$ i $f(4)$.

```derivation
title: 'Przykład 3 – Wnioskowanie o paraboli z samej osi symetrii'
steps:
  - label: 'Krok 1 – Wyznaczenie osi symetrii p'
    text: 'Skoro $f(-1) = f(5) = 7$, argumenty $-1$ i $5$ leżą symetrycznie względem osi symetrii:'
    eq: 'p = \frac{-1 + 5}{2}'
    op: 'Obliczamy średnią arytmetyczną obu argumentów'
    why: 'Oś symetrii zawsze przechodzi dokładnie w połowie między dwoma argumentami o tej samej wartości funkcji.'
  - eq: 'p = 2'
  - label: 'Krok 2 – Kierunek ramion i wartość f(2)'
    text: 'Funkcja przyjmuje w $\mathbb{R}$ wartość **największą** równą $11$, co oznacza ramiona skierowane w dół ($a < 0$) i wierzchołek w $W(2, 11)$:'
    eq: 'f(2) = 11'
    note: 'Dla $a < 0$ i $p = 2$: funkcja jest **rosnąca** w $(-\infty; 2]$ oraz **malejąca** w $[2; +\infty)$.'
  - label: 'Krok 3 – Porównanie f(0) oraz f(4)'
    text: 'Sprawdzamy odległość obu argumentów od osi symetrii $x = 2$:'
    eq: '0 = 2 - 2, \qquad 4 = 2 + 2'
    op: 'Korzystamy z równości $f(p - d) = f(p + d)$ dla $d = 2$'
    why: 'Oba argumenty są oddalone od osi symetrii $x = 2$ dokładnie o $2$ jednostki – po lewej i po prawej stronie.'
  - eq: 'f(0) = f(4)'
result: 'Funkcja rośnie w $(-\infty; 2]$ i maleje w $[2; +\infty)$, zachodzi $f(2) = 11$, a z symetrii paraboli wynika dokładnie $f(0) = f(4)$!'
```

## Czas na samodzielną próbę

```reveal
title: 'Zadanie 1 – Przedział z wierzchołkiem i bez wierzchołka'
prompt: |
  Dla funkcji kwadratowej:

  $$
  f(x) = -x^2 + 6x - 5
  $$

  wyznacz wartość największą i najmniejszą w przedziale: a) $[0; 4]$, b) $[4; 7]$.
hint: 'Oblicz najpierw $p = -\frac{b}{2a}$ i sprawdź osobno w każdym podpunkcie, czy liczba $p$ należy do badanego przedziału.'
steps:
  - label: 'Krok 1 – Pierwsza współrzędna wierzchołka p'
    text: 'Odczytujemy współczynniki: $a = -1$, $b = 6$, $c = -5$.'
    eq: 'p = -\frac{6}{2 \cdot (-1)}'
    op: 'Obliczamy wartość $p$'
    why: 'Dwa minusy znoszą się i otrzymujemy $p = 3$.'
  - eq: 'p = 3'
  - label: 'Podpunkt a) Przedział [0; 4] – wierzchołek należy do przedziału (3 ∈ [0; 4])'
    eq: 'f(0) = -0^2 + 6 \cdot 0 - 5 = -5'
    op: 'Obliczamy wartość w wierzchołku $x = 3$'
    why: 'Ponieważ $3 \in [0; 4]$ oraz $a < 0$, wierzchołek daje wartość największą w tym przedziale.'
  - eq: 'f(3) = -3^2 + 6 \cdot 3 - 5 = 4'
    note: 'Po rozwinięciu: $-9 + 18 - 5 = 4$.'
    op: 'Obliczamy wartość na prawym krańcu $x = 4$'
    why: 'Porównujemy oba końce przedziału, aby znaleźć wartość najmniejszą.'
  - eq: 'f(4) = -4^2 + 6 \cdot 4 - 5 = 3'
    note: 'Po rozwinięciu: $-16 + 24 - 5 = 3$. Stąd w $[0; 4]$ mamy $y_{\max} = 4$ (dla $x = 3$) i $y_{\min} = -5$ (dla $x = 0$).'
  - label: 'Podpunkt b) Przedział [4; 7] – wierzchołek poza przedziałem (3 ∉ [4; 7])'
    text: 'Liczba $3$ leży poza przedziałem $[4; 7]$ – funkcja jest na nim wyłącznie malejąca, więc liczymy tylko końce.'
    eq: 'f(4) = 3'
    op: 'Obliczamy wartość na prawym krańcu $x = 7$'
    why: 'Znak minus przed $x^2$ stoi poza potęgą: $-7^2 = -49$.'
  - eq: 'f(7) = -7^2 + 6 \cdot 7 - 5 = -12'
    note: 'Po rozwinięciu: $-49 + 42 - 5 = -12$.'
result: '**Podpunkt a):** $y_{\max} = 4$ (dla $x = 3$) oraz $y_{\min} = -5$ (dla $x = 0$). **Podpunkt b):** $y_{\max} = 3$ (dla $x = 4$) oraz $y_{\min} = -12$ (dla $x = 7$).'
```

```reveal
title: 'Zadanie 2 – Własności z postaci kanonicznej'
prompt: |
  Funkcja kwadratowa dana jest wzorem:

  $$
  g(x) = 3(x + 2)^2 - 12
  $$

  Podaj jej oś symetrii, zbiór wartości, przedziały monotoniczności oraz wyznacz jej miejsca zerowe.
hint: 'Zapisz $(x + 2)^2$ jako $(x - (-2))^2$, żeby nie pomylić znaku $p$. Miejsca zerowe najłatwiej policzyć wprost z równania $3(x + 2)^2 - 12 = 0$, bez rozwijania wzoru!'
steps:
  - label: 'Krok 1 – Odczytanie parametrów z postaci kanonicznej'
    eq: 'g(x) = 3\bigl(x - (-2)\bigr)^2 - 12'
    note: 'Mamy $a = 3 > 0$ (ramiona w górę) oraz wierzchołek $W(-2, -12)$. Stąd oś symetrii to $x = -2$, $ZW = [-12; +\infty)$, a funkcja maleje w $(-\infty; -2]$ i rośnie w $[-2; +\infty)$.'
  - label: 'Krok 2 – Wyznaczenie miejsc zerowych'
    eq: '3(x + 2)^2 - 12 = 0'
    op: 'Dodajemy $12$ do obu stron równania'
    why: 'Izolujemy człon z kwadratem bez konieczności rozwijania wzoru skróconego mnożenia.'
  - eq: '3(x + 2)^2 = 12'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Pozbywamy się współczynnika $3$ przed nawiasem.'
  - eq: '(x + 2)^2 = 4'
    op: 'Wyciągamy pierwiastek kwadratowy (dwa przypadki: $+2$ i $-2$)'
    why: 'Dwie liczby mają kwadrat równy $4$: zarówno $2$, jak i $-2$.'
  - eq: 'x + 2 = 2 \quad \text{lub} \quad x + 2 = -2'
    op: 'Odejmujemy $2$ od obu stron w każdym z dwóch równań'
    why: 'Wyznaczamy oba miejsca zerowe funkcji $g$.'
  - eq: 'x_1 = 0 \quad \text{lub} \quad x_2 = -4'
    note: 'Kontrola symetrii: $\frac{-4 + 0}{2} = -2$, czyli dokładnie $p$.'
result: 'Oś symetrii: $x = -2$; zbiór wartości: $ZW = [-12; +\infty)$; malejąca w $(-\infty; -2]$ i rosnąca w $[-2; +\infty)$; miejsca zerowe: $x_1 = 0$ oraz $x_2 = -4$.'
```

## Połącz własność z opisem

```match
title: Dopasuj informację o funkcji kwadratowej do poprawnego wniosku
pairs:
  - { left: '$a > 0$ i wierzchołek $W(3, -5)$', right: '$ZW = [-5; +\infty)$, rosnąca w $[3; +\infty)$' }
  - { left: '$a < 0$ i wierzchołek $W(3, -5)$', right: '$ZW = (-\infty; -5]$, rosnąca w $(-\infty; 3]$' }
  - { left: '$f(-2) = 9$ oraz $f(6) = 9$', right: 'oś symetrii paraboli to prosta $x = 2$' }
  - { left: '$p \in [\alpha; \beta]$ w przedziale domkniętym', right: 'sprawdź $f(\alpha)$, $f(\beta)$ oraz $f(p)$' }
  - { left: '$p \notin [\alpha; \beta]$ w przedziale domkniętym', right: 'sprawdź wyłącznie końce $f(\alpha)$ i $f(\beta)$' }
```

## Sprawdź się

```quiz
title: Sprawdź swoje opanowanie własności paraboli
questions:
  - question: 'Dlaczego wykres każdej funkcji kwadratowej $f(x) = a(x - p)^2 + q$ jest symetryczny względem prostej $x = p$?'
    options:
      - text: 'Ponieważ każda parabola przecina oś $OX$ w dwóch punktach.'
        feedback: 'Parabola bez miejsc zerowych (np. $f(x) = (x - 2)^2 + 5$) również jest idealnie symetryczna względem prostej $x = 2$.'
      - text: 'Ponieważ współczynnik $a$ jest zawsze dodatni.'
        feedback: 'Dla $a < 0$ parabola jest równie symetryczna – tylko ramiona ma skierowane w dół.'
      - text: 'Ponieważ wartość $q$ zawsze wynosi zero.'
        feedback: 'Liczba $q$ przesuwa jedynie wykres w pionie i nie ma żadnego wpływu na symetrię względem prostej $x = p$.'
      - text: 'Ponieważ dla każdej odległości $d$ mamy $(p + d - p)^2 = d^2$ oraz $(p - d - p)^2 = (-d)^2 = d^2$, więc $f(p + d) = f(p - d)$.'
        correct: true
    explanation: 'Kwadrat liczby przeciwnej daje ten sam wynik: $(-d)^2 = d^2$. Dlatego argumenty leżące w tej samej odległości $d$ po lewej i po prawej od $p$ zawsze dają dokładnie tę samą wartość funkcji.'

  - question: 'Dana jest funkcja $f(x) = -4(x - 5)^2 + 3$. Jaki jest jej zbiór wartości oraz w jakim przedziale jest rosnąca?'
    options:
      - text: '$ZW = [3; +\infty)$, rosnąca w $[5; +\infty)$'
        feedback: 'Zwróć uwagę na współczynnik $a = -4 < 0$: ramiona idą w DÓŁ, więc $3$ to wartość największa, a funkcja rośnie na lewo od wierzchołka.'
      - text: '$ZW = (-\infty; 3]$, rosnąca w $(-\infty; 5]$'
        correct: true
      - text: '$ZW = (-\infty; 5]$, rosnąca w $(-\infty; 3]$'
        feedback: 'Pomylono współrzędne $p$ i $q$: zbiór wartości bierzemy z osi $OY$ (używamy $q = 3$), a przedział monotoniczności z osi $OX$ (używamy $p = 5$).'
      - text: '$ZW = (-\infty; 3]$, rosnąca w $[5; +\infty)$'
        feedback: 'Zbiór wartości jest poprawny, ale dla ramion skierowanych w dół na prawo od wierzchołka $x = 5$ wykres opada, więc funkcja tam maleje.'
    explanation: 'Odczytujemy $a = -4 < 0$, $p = 5$, $q = 3$. Ramiona w dół oznaczają szczyt na wysokości $3$, więc $ZW = (-\infty; 3]$. Idąc od lewej do prawej, wspinamy się do $x = 5$ (rosnąca w $(-\infty; 5]$), a potem schodzimy (malejąca w $[5; +\infty)$).'

  - question: 'Ile wynosi najmniejsza wartość funkcji $f(x) = (x - 1)^2 - 5$ w przedziale domkniętym $[2; 4]$?'
    options:
      - text: '$-4$'
        correct: true
      - text: '$-5$'
        feedback: 'Pułapka! Wierzchołek tej paraboli wypada dla $p = 1$, a liczba $1$ NIE należy do przedziału $[2; 4]$. Nie wolno brać wartości $f(1) = -5$!'
      - text: '$4$'
        feedback: 'Wartość $f(4) = 4$ (bo $3^2 - 5 = 4$) jest wartością NAJWIĘKSZĄ w przedziale $[2; 4]$, a pytanie dotyczy najmniejszej.'
      - text: '$-1$'
        feedback: 'Sprawdź obliczenie dla $x = 2$: w nawiasie dostajemy $2 - 1 = 1$, a $1^2 - 5 = -4$.'
    explanation: |
      Pierwsza współrzędna wierzchołka to $p = 1$, a $1 \notin [2; 4]$.

      W przedziale $[2; 4]$ funkcja jest wyłącznie rosnąca (bo $a = 1 > 0$ i jesteśmy na prawo od wierzchołka), więc najmniejszą wartość przyjmuje na lewym krańcu:

      $$
      f(2) = (2 - 1)^2 - 5
      $$

      $$
      f(2) = 1 - 5 = -4
      $$

  - question: 'Wykres pewnej funkcji kwadratowej $f$ przechodzi przez punkty $A(-3, 5)$ oraz $B(7, 5)$, a jej zbiór wartości to $[-4; +\infty)$. Jakie współrzędne ma wierzchołek tej paraboli?'
    options:
      - text: '$W(5, -4)$'
        feedback: 'Liczba $5$ to połowa różnicy ($7 - (-3) = 10$, połowa to $5$), a środek odcinka to połowa SUMY: $\frac{-3 + 7}{2} = 2$.'
      - text: '$W(2, 5)$'
        feedback: 'Liczba $5$ to wartość w punktach $A$ i $B$, natomiast najmniejsza wartość funkcji ze zbioru wartości $[-4; +\infty)$ wynosi $q = -4$.'
      - text: '$W(2, -4)$'
        correct: true
      - text: '$W(-2, -4)$'
        feedback: 'Sprawdź znak sumy: $-3 + 7 = +4$, a podzielone przez $2$ daje $+2$, nie $-2$.'
    explanation: |
      Ponieważ $f(-3) = f(7) = 5$, oś symetrii leży dokładnie w połowie między $-3$ a $7$:

      $$
      p = \frac{-3 + 7}{2} = 2
      $$

      Ze zbioru wartości $[-4; +\infty)$ odczytujemy najmniejszą wartość $q = -4$. Wierzchołek to $W(2, -4)$.
```

## Podsumowanie

- **Źródło symetrii:** każda parabola jest symetryczna względem pionowej prostej $x = p$, ponieważ w postaci kanonicznej $a(x - p)^2 + q$ kwadrat znosi znak różnicy: $(-d)^2 = d^2$.
- **Wniosek z dwóch równych wartości:** jeśli $f(x_A) = f(x_B)$ dla $x_A \neq x_B$, to oś symetrii zawsze wypada dokładnie pośrodku: $p = \frac{x_A + x_B}{2}$.
- **Zbiór wartości zależy od $a$ i $q$:** dla $a > 0$ mamy $ZW = [q; +\infty)$ (minimum w $W$), a dla $a < 0$ mamy $ZW = (-\infty; q]$ (maksimum w $W$).
- **Monotoniczność zależy od $a$ i $p$:** dla $a > 0$ parabola maleje w $(-\infty; p]$ i rośnie w $[p; +\infty)$; dla $a < 0$ rośnie w $(-\infty; p]$ i maleje w $[p; +\infty)$.
- **Ekstrema w przedziale domkniętym $[\alpha; \beta]$:** zawsze zacznij od sprawdzenia, czy $p \in [\alpha; \beta]$! Jeśli tak – wybierasz spośród $f(\alpha)$, $f(\beta)$ i $f(p)$; jeśli nie – wyłącznie spośród $f(\alpha)$ i $f(\beta)$.
