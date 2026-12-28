---
title: "Wierzchołek, oś symetrii, zbiór wartości i monotoniczność paraboli"
requirements: ["V.4", "V.7", "V.10"]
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

Parabole pojawiają się w fizyce (tory rzuconych przedmiotów i strumieni wody), w technice (kształt anten satelitarnych i reflektorów) oraz w ekonomii (wykresy zysku i kosztów). Opanowanie własności paraboli pozwala szybko znajdować jej najwyższy lub najniższy punkt, określać przedziały wzrostu i spadku oraz wyznaczać wartości skrajne na dowolnym przedziale bez zgadywania.

Wyobraź sobie, że rzucasz piłkę do kosza. Jej wysokość nad parkietem w funkcji czasu opisuje parabola. Załóżmy, że dokładnie po $1\text{ s}$ piłka jest na wysokości $4\text{ m}$ (w locie w górę), a po $5\text{ s}$ znowu mija wysokość $4\text{ m}$ (w locie w dół).

Czy bez znajomości wzoru tej paraboli da się dokładnie wskazać sekundę, w której piłka znalazła się w najwyższym punkcie? Tak – dokładnie w połowie między $1$ a $5$, czyli w sekundzie:

$$
t = \frac{1 + 5}{2} = 3\text{ s}
$$

To nie jest przybliżenie ani zgadywanka. W każdej paraboli droga w górę i droga w dół są swoim idealnym odbiciem lustrzanym. Skąd bierze się ta bezwzględna symetria?

```recap
title: Zanim zaczniesz – trzy rzeczy, na których opiera się ta lekcja
tabs:
  - label: Postać ogólna i kanoniczna paraboli
    text: |
      Funkcję kwadratową można zapisać w postaci ogólnej $f(x) = ax^2 + bx + c$ albo kanonicznej $f(x) = a(x - p)^2 + q$, gdzie $W(p, q)$ to **wierzchołek paraboli** (jej punkt zwrotny), a $p = -\frac{b}{2a}$.
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
  - label: Przesuwanie wykresu funkcji
    text: |
      Wykres $f(x) = a(x - p)^2 + q$ to parabola $y = ax^2$ przesunięta o wektor $[p, q]$: o $p$ w poziomie i o $q$ w pionie. Przesunięcie przenosi wierzchołek z $(0, 0)$ do punktu $W(p, q)$.
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
  - label: Zbiór wartości, monotoniczność i miejsca zerowe
    text: |
      **Zbiór wartości ($ZW$)** odczytujemy z osi pionowej $OY$. **Monotoniczność** (gdzie funkcja rośnie, a gdzie maleje) oraz **miejsca zerowe** (gdzie $f(x) = 0$) odczytujemy z osi poziomej $OX$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
```

## Głębokie dlaczego: dlaczego parabola ma idealną oś symetrii x = p?

Odpowiedź kryje się w **postaci kanonicznej** funkcji kwadratowej: $f(x) = a(x - p)^2 + q$, gdzie punkt $W(p, q)$ to **wierzchołek paraboli** (jej najniższy albo najwyższy punkt). Pionową prostą $x = p$ przechodzącą przez wierzchołek nazywamy **osią symetrii paraboli** – dzieli ona wykres na dwie lustrzane połowy.

Wybierz dowolną dodatnią odległość $d$ i odsuń się na osi $OX$ od liczby $p$ o tyle samo w prawo (argument $p + d$) oraz o tyle samo w lewo (argument $p - d$).

```derivation
title: 'Dowód symetrii paraboli względem prostej x = p'
intro: 'Dowodzimy, że $f(p - d) = f(p + d)$ dla funkcji $f(x) = a(x - p)^2 + q$: wartości w dwóch punktach odległych o $d$ od liczby $p$ – po jej prawej i po lewej stronie – są równe.'
idea: 'Liczymy wartość funkcji w obu punktach osobno i porównujemy wyniki. Pod kwadratem zostanie raz $d$, raz $-d$ – a liczby przeciwne mają ten sam kwadrat.'
parts:
  - label: 'Na prawo od osi'
    task: 'f(p + d)'
    steps:
      - eq: 'f(p + d) = a\bigl((p + d) - p\bigr)^2 + q'
        op: 'Redukujemy $p - p$ w nawiasie'
        why: 'Podstawiamy $p + d$ w miejsce $x$. Składniki $+p$ i $-p$ znoszą się – pod kwadratem zostaje sama odległość $d$.'
    final: 'f(p + d) = a \cdot d^2 + q'
  - label: 'Na lewo od osi'
    task: 'f(p - d)'
    steps:
      - eq: 'f(p - d) = a\bigl((p - d) - p\bigr)^2 + q'
        op: 'Redukujemy $p - p$ w nawiasie'
        why: 'Tym razem pod kwadratem zostaje liczba przeciwna $-d$.'
      - eq: 'f(p - d) = a \cdot (-d)^2 + q'
        op: 'Korzystamy z tego, że $(-d)^2 = d^2$'
        why: 'Kwadrat to liczba pomnożona przez siebie: $(-d) \cdot (-d) = d \cdot d$, bo minus razy minus daje plus.'
    final: 'f(p - d) = a \cdot d^2 + q'
result: 'Wyniki są **dokładnie takie same**: $f(p - d) = f(p + d)$. Niezależnie od tego, czy odejdziesz od $p$ o $3$ jednostki w prawo, czy o $3$ w lewo, pod kwadratem dostaniesz tę samą liczbę $9$, a więc dokładnie tę samą wysokość $y$ na wykresie!'
```

```callout
kind: definicja
title: Oś symetrii paraboli
text: 'Pionowa prosta o równaniu **$x = p$** (przechodząca przez wierzchołek $W(p, q)$) nazywa się **osią symetrii paraboli**. Dla dowolnej liczby $d \in \mathbb{R}$ zachodzi $f(p - d) = f(p + d)$. Stąd wynika ważna własność: jeżeli dla dwóch różnych argumentów $x_A \neq x_B$ zachodzi $f(x_A) = f(x_B)$, to $p = \frac{x_A + x_B}{2}$.'
```

Przetestuj tę symetrię na interaktywnej paraboli – w kolejnych krokach zobaczysz także wierzchołek, zbiór wartości, monotoniczność i badanie wykresu na przedziale domkniętym.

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

## Dwa światy paraboli: dolina (a > 0) i szczyt (a < 0)

Wszystkie podstawowe własności funkcji kwadratowej $f(x) = a(x - p)^2 + q$ wynikają ze **znaku liczby $a$** oraz **współrzędnych wierzchołka $W(p, q)$**. Zanim obejrzysz rysunek, ustalmy krótko trzy nazwy:
- **zbiór wartości ($ZW$)** – wszystkie wysokości $y$, jakie osiąga wykres (odczytujemy go na osi pionowej $OY$),
- **monotoniczność** – informacja, na których przedziałach osi $OX$ (idąc od lewej do prawej) wartości funkcji rosną (**funkcja rosnąca**), a na których maleją (**funkcja malejąca**),
- **ekstremum ($y_{\min}$ lub $y_{\max}$)** – najmniejsza albo największa wartość funkcji na całym rozważanym zbiorze.

Zobacz oba kształty paraboli obok siebie:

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

Sprawdźmy **dlaczego** zbiór wartości zależy od znaku $a$. Dla każdego $x \in \mathbb{R}$ kwadrat $(x - p)^2$ jest nieujemny: $(x - p)^2 \ge 0$, a równy $0$ jest wyłącznie dla $x = p$.

- Gdy **$a > 0$**, zachodzi $a(x - p)^2 \ge 0$, więc po dodaniu $q$ otrzymujemy $f(x) \ge q$. Wszystkie wartości leżą od $q$ w górę: $ZW = [q; +\infty)$. Liczba $q$ to **wartość najmniejsza** (dla $x = p$), a wartości największej nie ma.
- Gdy **$a < 0$**, mnożenie przez liczbę ujemną odwraca nierówność: $a(x - p)^2 \le 0$, więc $f(x) \le q$. Wszystkie wartości leżą od $q$ w dół: $ZW = (-\infty; q]$. Liczba $q$ to **wartość największa** (dla $x = p$), a wartości najmniejszej nie ma.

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

W całej dziedzinie $\mathbb{R}$ parabola ma tylko jedną wartość skrajną (albo minimum, albo maksimum). Wytnijmy teraz z wykresu fragment nad **przedziałem domkniętym $[\alpha; \beta]$** – zbiorem wszystkich liczb od $\alpha$ do $\beta$ razem z oboma końcami. Na takim fragmencie funkcja ma **zarówno wartość najmniejszą, jak i największą**.

Wyobraź sobie wędrówkę górską wzdłuż paraboli od słupka kilometrowego $\alpha$ do słupka $\beta$. Jak znaleźć najwyższy i najniższy punkt tej trasy? Wszystko zależy od jednego prostego pytania: **czy wierzchołek $p$ leży na Twojej trasie $[\alpha; \beta]$, czy poza nią?**

### Przypadek 1: wierzchołek wpada do środka przedziału (p ∈ [α; β])

Wtedy szczyt albo najgłębsza dolina znajduje się na Twojej trasie! Jedna ze skrajnych wartości wypada więc na pewno w wierzchołku $q = f(p)$, a druga na tym krańcu ($\alpha$ albo $\beta$), który leży dalej od osi symetrii $p$.

Dlaczego? W postaci kanonicznej $a(x - p)^2 + q$ wartość funkcji zależy wyłącznie od kwadratu odległości $(x - p)^2$ od wierzchołka – im dalej od $p$ odejdziesz, tym bardziej wykres oddala się od $q$. Najbezpieczniej policzyć **trzy liczby**: $f(\alpha)$, $f(\beta)$ oraz $f(p)$, a potem wskazać największą i najmniejszą z nich.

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

Dla funkcji kwadratowej $f(x) = -2x^2 + 8x - 6$ wyznacz: kierunek ramion, wierzchołek, oś symetrii, zbiór wartości, przedziały monotoniczności oraz **miejsca zerowe** (czyli argumenty $x$, dla których $f(x) = 0$ – punkty przecięcia wykresu z osią $OX$).

```derivation
title: 'Przykład 1 – Pełna analiza funkcji kwadratowej'
intro: 'Badamy funkcję $f(x) = -2x^2 + 8x - 6$. Współczynniki: $a = -2$, $b = 8$, $c = -6$. Ponieważ $a = -2 < 0$, ramiona paraboli są skierowane **w dół**.'
idea: 'Wszystko kręci się wokół wierzchołka $W(p, q)$: przez $p$ przechodzi oś symetrii, a $q$ to najwyższa wysokość wykresu (ramiona w dół). Miejsca zerowe liczymy z wyróżnika – i sprawdzamy symetrią: muszą leżeć w tej samej odległości od osi.'
parts:
  - label: 'Oś symetrii'
    task: 'p = -\frac{b}{2a}'
    steps:
      - eq: 'p = -\frac{b}{2a}'
        op: 'Podstawiamy $a = -2$ oraz $b = 8$'
        why: 'Skąd ten wzór: po rozwinięciu postaci kanonicznej $a(x - p)^2 + q = ax^2 - 2ap \cdot x + ap^2 + q$ przy $x$ stoi $-2ap$. Zatem $b = -2ap$, czyli $p = -\frac{b}{2a}$.'
      - eq: 'p = -\frac{8}{2 \cdot (-2)} = -\frac{8}{-4}'
        op: 'Ustalamy znak ułamka'
        why: '$\frac{8}{-4} = -2$, a minus przed ułamkiem zmienia znak na przeciwny: $-(-2) = 2$.'
    final: 'p = 2, \quad \text{oś symetrii: } x = 2'
  - label: 'Wierzchołek'
    task: 'q = f(2)'
    steps:
      - eq: 'q = -2 \cdot 2^2 + 8 \cdot 2 - 6 = -8 + 16 - 6'
        op: 'Dodajemy'
        why: 'Wierzchołek leży na wykresie, więc jego wysokość to wartość funkcji w $p$ – podstawienie jest prostsze niż wzór $q = -\frac{\Delta}{4a}$. Kolejność działań: najpierw $2^2 = 4$, dopiero potem mnożenie przez $-2$.'
    final: 'q = 2, \quad W(2, 2)'
  - label: 'Zbiór wartości'
    task: 'ZW'
    steps:
      - eq: 'f(x) = -2(x - 2)^2 + 2'
        op: 'Wierzchołek jest najwyższym punktem'
        why: 'Kwadrat $(x - 2)^2$ jest zawsze $\ge 0$, a mnożenie przez ujemne $-2$ odwraca nierówność: $-2(x - 2)^2 \le 0$. Po dodaniu $2$ wychodzi $f(x) \le 2$ – wykres nigdy nie wznosi się ponad $q = 2$.'
    final: 'ZW = (-\infty;\; 2]'
  - label: 'Monotoniczność'
    steps:
      - eq: 'a = -2 < 0, \quad p = 2'
        op: 'Do wierzchołka pod górę, za nim w dół'
        why: 'Ramiona w dół: idąc od lewej, wykres wznosi się aż do wierzchołka, a za nim opada. Zmiana następuje w $x = p = 2$.'
    final: '\text{rosnąca w } (-\infty;\; 2], \quad \text{malejąca w } [2;\; +\infty)'
  - label: 'Miejsca zerowe'
    task: '-2x^2 + 8x - 6 = 0'
    steps:
      - eq: '-2x^2 + 8x - 6 = 0'
        op: 'Liczymy wyróżnik dla $a = -2$, $b = 8$, $c = -6$'
        why: 'Miejsca zerowe to argumenty, dla których $f(x) = 0$ – tam wykres przecina oś $OX$. Ile ich jest, mówi znak $\Delta = b^2 - 4ac$.'
      - eq: '\Delta = 8^2 - 4 \cdot (-2) \cdot (-6)'
        op: 'Liczymy: $64 - 48$'
        why: '$-4 \cdot (-2) = 8$, a $8 \cdot (-6) = -48$: trzy minusy dają minus.'
      - eq: '\Delta = 16'
        op: 'Pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 4$'
        why: '$\Delta > 0$, więc są dwa różne miejsca zerowe. Mianownik $2a = -4$ jest ujemny – dlatego wersja z minusem daje tu większą liczbę.'
    final: 'x_1 = \frac{-8 - 4}{2 \cdot (-2)} = 3, \quad x_2 = \frac{-8 + 4}{2 \cdot (-2)} = 1'
result: 'Wierzchołek to $W(2, 2)$, oś symetrii to $x = 2$, $ZW = (-\infty; 2]$, funkcja rośnie w $(-\infty; 2]$ i maleje w $[2; +\infty)$, a jej miejsca zerowe to $1$ i $3$. (Kontrola symetrii: $\frac{1 + 3}{2} = 2$, czyli dokładnie $p$!)'
```

### Przykład 2: Ta sama parabola, dwa różne przedziały domknięte

Wyznacz największą i najmniejszą wartość funkcji $f(x) = x^2 - 4x + 1$ w przedziale:
a) $[0; 5]$,
b) $[3; 6]$.

```derivation
title: 'Przykład 2 – Ta sama parabola, dwa przedziały'
intro: 'Szukamy wartości najmniejszej i największej funkcji $f(x) = x^2 - 4x + 1$ w przedziałach $[0; 5]$ i $[3; 6]$.'
idea: 'Ramiona w górę ($a = 1 > 0$), a wartość funkcji zależy od odległości od osi $x = p$: im dalej od $p$, tym wyżej. Gdy $p$ leży w przedziale, liczymy trzy wartości – na końcach i w wierzchołku; gdy leży poza nim, tylko na końcach.'
parts:
  - label: 'Oś symetrii'
    task: 'p = -\frac{b}{2a}'
    steps:
      - eq: 'p = -\frac{-4}{2 \cdot 1} = \frac{4}{2}'
        op: 'Dzielimy'
        why: 'Współczynniki: $a = 1$, $b = -4$. Minus przed ułamkiem zmienia znak $-4$ na $4$ – to liczba przeciwna do liczby przeciwnej.'
    final: 'p = 2'
  - label: 'a) przedział $[0; 5]$'
    steps:
      - text: 'Wierzchołek $p = 2$ leży w przedziale, więc liczymy **trzy** wartości: na obu końcach i w wierzchołku.'
        eq: 'f(0) = 0^2 - 4 \cdot 0 + 1 = 1'
      - eq: 'f(2) = 2^2 - 4 \cdot 2 + 1 = -3'
      - eq: 'f(5) = 5^2 - 4 \cdot 5 + 1 = 6'
        op: 'Wybieramy najmniejszą i największą z liczb $1$, $-3$, $6$'
        why: 'Ramiona w górę, więc najniżej jest wierzchołek. Najwyżej jest ten koniec, który leży dalej od osi $x = 2$: liczba $5$ jest od niej o $3$, a $0$ tylko o $2$.'
    final: 'y_{\min} = f(2) = -3, \quad y_{\max} = f(5) = 6'
  - label: 'b) przedział $[3; 6]$'
    steps:
      - text: 'Wierzchołek $p = 2$ leży poza przedziałem – liczymy tylko wartości na końcach.'
        eq: 'f(3) = 3^2 - 4 \cdot 3 + 1 = -2'
      - eq: 'f(6) = 6^2 - 4 \cdot 6 + 1 = 13'
        op: 'Wybieramy mniejszą i większą'
        why: 'Na prawo od osi $x = 2$ parabola o ramionach w górę tylko się wznosi, więc na całym $[3; 6]$ funkcja rośnie: najmniejsza wartość na lewym końcu, największa na prawym. Wartość $f(2) = -3$ do tego kawałka wykresu nie należy.'
    final: 'y_{\min} = f(3) = -2, \quad y_{\max} = f(6) = 13'
```

### Przykład 3: Wniosek z samej osi symetrii

O pewnej funkcji kwadratowej $f$ wiadomo tylko tyle, że $f(-1) = 7$, $f(5) = 7$, a największą wartością tej funkcji w $\mathbb{R}$ jest $11$. Wyznacz przedziały monotoniczności funkcji $f$, podaj wartość $f(2)$ oraz porównaj liczby $f(0)$ i $f(4)$.

```derivation
title: 'Przykład 3 – Wnioski z samej osi symetrii'
intro: 'Wiemy tylko, że $f(-1) = f(5) = 7$, a największa wartość funkcji w $\mathbb{R}$ to $11$.'
idea: 'Dwa argumenty o tej samej wartości leżą symetrycznie względem osi paraboli – oś jest więc dokładnie w połowie między nimi. Wartość największa mówi, że ramiona są skierowane w dół, a wierzchołek leży na tej osi na wysokości $11$.'
parts:
  - label: 'Oś symetrii'
    steps:
      - text: 'Skoro $f(-1) = f(5) = 7$, argumenty $-1$ i $5$ leżą symetrycznie względem osi:'
        eq: 'p = \frac{-1 + 5}{2}'
        op: 'Liczymy średnią obu argumentów'
        why: 'Punkty o tej samej wartości funkcji leżą w tej samej odległości od osi, po jej dwóch stronach. Oś przechodzi więc przez środek odcinka między nimi, a środek odcinka na osi liczbowej to średnia jego końców.'
    final: 'p = 2'
  - label: 'Wartość w wierzchołku'
    task: 'f(2)'
    steps:
      - eq: 'y_{\max} = 11'
        op: 'Największa wartość jest w wierzchołku'
        why: 'Funkcja ma wartość największą, więc ramiona są skierowane w dół ($a < 0$), a najwyższym punktem paraboli jest wierzchołek $W(p, q)$. Stąd $q = 11$ i wierzchołek to $W(2, 11)$.'
    final: 'f(2) = 11'
  - label: 'Monotoniczność'
    steps:
      - eq: 'a < 0, \quad p = 2'
        op: 'Do wierzchołka pod górę, za nim w dół'
        why: 'Ramiona w dół: idąc od lewej, wykres wznosi się aż do wierzchołka, a za nim opada.'
    final: '\text{rosnąca w } (-\infty;\; 2], \quad \text{malejąca w } [2;\; +\infty)'
  - label: 'Porównanie'
    task: 'f(0) \ \text{i} \ f(4)'
    steps:
      - text: 'Sprawdzamy odległość obu argumentów od osi symetrii $x = 2$:'
        eq: '0 = 2 - 2, \qquad 4 = 2 + 2'
        op: 'Korzystamy z równości $f(p - d) = f(p + d)$ dla $d = 2$'
        why: 'Oba argumenty są oddalone od osi o $2$ – jeden w lewo, drugi w prawo. Z dowodu symetrii: pod kwadratem w postaci kanonicznej wychodzi wtedy ta sama liczba $d^2 = 4$, więc i ta sama wartość funkcji.'
    final: 'f(0) = f(4)'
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
idea: 'Ramiona w dół ($a = -1 < 0$): wierzchołek jest najwyżej, a im dalej od osi $x = p$, tym niżej. Gdy $p$ leży w przedziale, liczymy trzy wartości – na końcach i w wierzchołku; gdy poza nim, tylko na końcach.'
parts:
  - label: 'Oś symetrii'
    task: 'p = -\frac{b}{2a}'
    steps:
      - text: 'Współczynniki: $a = -1$, $b = 6$, $c = -5$.'
        eq: 'p = -\frac{6}{2 \cdot (-1)} = -\frac{6}{-2}'
        op: 'Ustalamy znak ułamka'
        why: '$\frac{6}{-2} = -3$, a minus przed ułamkiem zmienia znak na przeciwny: $-(-3) = 3$.'
    final: 'p = 3'
  - label: 'a) przedział $[0; 4]$'
    steps:
      - text: 'Wierzchołek $p = 3$ leży w przedziale – liczymy trzy wartości.'
        eq: 'f(0) = -0^2 + 6 \cdot 0 - 5 = -5'
      - eq: 'f(3) = -3^2 + 6 \cdot 3 - 5 = -9 + 18 - 5 = 4'
        note: 'Minus stoi przed potęgą, nie w niej: $-3^2 = -(3 \cdot 3) = -9$.'
      - eq: 'f(4) = -4^2 + 6 \cdot 4 - 5 = -16 + 24 - 5 = 3'
        op: 'Wybieramy największą i najmniejszą z liczb $-5$, $4$, $3$'
        why: 'Ramiona w dół, więc najwyżej jest wierzchołek. Najniżej jest koniec leżący dalej od osi $x = 3$: liczba $0$ jest od niej o $3$, a $4$ tylko o $1$.'
    final: 'y_{\max} = f(3) = 4, \quad y_{\min} = f(0) = -5'
  - label: 'b) przedział $[4; 7]$'
    steps:
      - text: 'Wierzchołek $p = 3$ leży poza przedziałem – liczymy tylko końce. Wartość $f(4) = 3$ znamy z podpunktu a).'
        eq: 'f(7) = -7^2 + 6 \cdot 7 - 5 = -49 + 42 - 5 = -12'
        op: 'Porównujemy z $f(4) = 3$'
        why: 'Na prawo od osi $x = 3$ parabola o ramionach w dół tylko opada, więc na całym $[4; 7]$ funkcja maleje: największa wartość na lewym końcu, najmniejsza na prawym.'
    final: 'y_{\max} = f(4) = 3, \quad y_{\min} = f(7) = -12'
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
idea: 'Z postaci kanonicznej $a(x - p)^2 + q$ od razu odczytujemy wierzchołek $W(p, q)$ i kierunek ramion – a z nich oś, zbiór wartości i monotoniczność. Miejsca zerowe liczymy bez rozwijania nawiasu: działania „odwijamy” od zewnątrz.'
parts:
  - label: 'Parametry'
    steps:
      - eq: 'g(x) = 3\bigl(x - (-2)\bigr)^2 - 12'
        op: 'Porównujemy z $a(x - p)^2 + q$'
        why: 'We wzorze kanonicznym w nawiasie stoi minus. Ponieważ $x + 2 = x - (-2)$, mamy $p = -2$, a nie $2$.'
    final: 'a = 3, \quad p = -2, \quad q = -12'
  - label: 'Oś i zbiór wartości'
    steps:
      - eq: 'a = 3 > 0, \quad W(-2, -12)'
        op: 'Ramiona w górę – wierzchołek jest najniższym punktem'
        why: 'Kwadrat $(x + 2)^2$ jest zawsze $\ge 0$, a mnożenie przez dodatnie $3$ tego nie zmienia, więc $g(x) \ge -12$. Oś symetrii przechodzi przez wierzchołek.'
    final: '\text{oś: } x = -2, \quad ZW = [-12;\; +\infty)'
  - label: 'Monotoniczność'
    steps:
      - eq: 'a = 3 > 0, \quad p = -2'
        op: 'Do wierzchołka w dół, za nim pod górę'
        why: 'Ramiona w górę: idąc od lewej, wykres opada aż do wierzchołka, a za nim się wznosi.'
    final: '\text{malejąca w } (-\infty;\; -2], \quad \text{rosnąca w } [-2;\; +\infty)'
  - label: 'Miejsca zerowe'
    task: '3(x + 2)^2 - 12 = 0'
    steps:
      - eq: '3(x + 2)^2 - 12 = 0'
        op: 'Dodajemy $12$ do obu stron'
        why: 'Nie rozwijamy nawiasu – zdejmujemy działania od zewnątrz: najpierw odejmowanie $12$, potem mnożenie przez $3$.'
      - eq: '3(x + 2)^2 = 12'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Trzy razy kwadrat daje $12$, więc sam kwadrat to $12 : 3 = 4$.'
      - eq: '(x + 2)^2 = 4'
        op: 'Szukamy liczb, których kwadrat to $4$'
        why: 'Kwadrat równy $4$ mają dwie liczby: $2$ i $-2$, bo minus razy minus daje plus. Wyrażenie $x + 2$ może być każdą z nich – stąd dwa przypadki.'
      - eq: 'x + 2 = 2 \quad \text{lub} \quad x + 2 = -2'
        op: 'Odejmujemy $2$ od obu stron w każdym z równań'
    final: 'x_1 = 0 \quad \text{lub} \quad x_2 = -4'
result: 'Kontrola symetrii: $\frac{-4 + 0}{2} = -2$ – miejsca zerowe leżą symetrycznie względem osi $x = -2$, tak jak powinny.'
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
