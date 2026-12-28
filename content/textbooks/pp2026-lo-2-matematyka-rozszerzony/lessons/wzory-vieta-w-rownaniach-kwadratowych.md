---
title: "Wzory Viète'a: jak znać sumę i iloczyn pierwiastków bez wyliczania samych pierwiastków?"
requirements: ["III.3"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz wzory Viète'a z porównania postaci ogólnej i iloczynowej trójmianu kwadratowego oraz uzasadnisz konieczność warunku istnienia pierwiastków rzeczywistych,
  - obliczysz wartości symetrycznych wyrażeń z pierwiastków równania kwadratowego bez wyznaczania samych liczb $x_1$ i $x_2$,
  - rozstrzygniesz znaki pierwiastków równania kwadratowego na podstawie znaków ich sumy i iloczynu,
  - zbudujesz równanie kwadratowe o zadanych pierwiastkach oraz wyznaczysz drugi pierwiastek równania bez obliczania wyróżnika $\Delta$.
keywords: [wzory Viète'a, równanie kwadratowe, suma pierwiastków, iloczyn pierwiastków, wyrażenia symetryczne, znaki pierwiastków, wyróżnik delta]
---

## Wyzwanie z niewymierną deltą – po co w ogóle wymyślono wzory Viète'a?

Spójrz na niepozorne równanie kwadratowe:

$$
x^2 - 5x + 2 = 0
$$

Jego **wyróżnik $\Delta = b^2 - 4ac$** (liczba rozstrzygająca o liczbie rozwiązań równania kwadratowego) wynosi $\Delta = 17$, bo $(-5)^2 - 4 \cdot 1 \cdot 2 = 17$. Liczba $17$ nie jest kwadratem liczby całkowitej, więc **pierwiastki równania** (jego rozwiązania zerujące lewą stronę – nie myl ich ze znakiem $\sqrt{\phantom{x}}$) mają niewygodny zapis:

$$
x_1 = \frac{5 - \sqrt{17}}{2}, \qquad x_2 = \frac{5 + \sqrt{17}}{2}
$$

Wyobraź sobie, że musisz obliczyć sumę kwadratów tych rozwiązań ($x_1^2 + x_2^2$) albo sumę ich odwrotności ($\frac{1}{x_1} + \frac{1}{x_2}$). Podstawianie ułamków z $\sqrt{17}$ prowadzi do długich, podatnych na błędy rachunków. Sprawdź jednak, co się dzieje, gdy po prostu dodasz i pomnożysz liczby $x_1$ i $x_2$:

$$
\begin{aligned}
x_1 + x_2 &= \frac{5 - \sqrt{17}}{2} + \frac{5 + \sqrt{17}}{2} = \frac{10}{2} = 5 \\
x_1 \cdot x_2 &= \frac{(5 - \sqrt{17})(5 + \sqrt{17})}{4} = \frac{25 - 17}{4} = \frac{8}{4} = 2
\end{aligned}
$$

Przyjrzyj się współczynnikom równania $x^2 - 5x + 2 = 0$: suma pierwiastków ($5$) to liczba przeciwna do $b = -5$, a iloczyn ($2$) to dokładnie wyraz wolny $c = 2$ (przy $a = 1$). Niewymierne liczby $\sqrt{17}$ zniknęły, ponieważ współczynniki równania od początku przechowują gotową informację o sumie i iloczynie pierwiastków.

Właśnie te zależności wiążące sumę i iloczyn pierwiastków bezpośrednio ze współczynnikami nazywamy **wzorami Viète'a**. W fizyce, informatyce i zadaniach z parametrem pozwalają one błyskawicznie sprawdzać znaki, sumy i iloczyny rozwiązań bez żmudnego obliczania przybliżeń.

```recap
title: Zanim zaczniesz – przypomnij sobie trzy narzędzia z poziomu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć postacie trójmianu kwadratowego lub wzory skróconego mnożenia.
tabs:
  - label: Postać iloczynowa
    text: 'Jeśli równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ oraz $x_2$ (czyli $\Delta \ge 0$), to trójmian kwadratowy można zapisać jako $a(x - x_1)(x - x_2)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do trzech postaci funkcji kwadratowej
  - label: Wyróżnik delta
    text: 'O liczbie rozwiązań rzeczywistych równania $ax^2 + bx + c = 0$ ($a \neq 0$) decyduje znak wyróżnika $\Delta = b^2 - 4ac$: dla $\Delta > 0$ istnieją dwa różne pierwiastki, dla $\Delta = 0$ jeden pierwiastek podwójny, a dla $\Delta < 0$ brak pierwiastków rzeczywistych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Wzory skróconego mnożenia
    text: 'Kwadrat sumy $(u + v)^2 = u^2 + 2uv + v^2$ oraz kwadrat różnicy $(u - v)^2 = u^2 - 2uv + v^2$ pozwalają zapisać wyrażenia $u^2 + v^2$ oraz $(u - v)^2$ wyłącznie za pomocą sumy $u + v$ oraz iloczynu $uv$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wymnożenie postaci iloczynowej $a(x - x_1)(x - x_2)$ i porównanie jej z postacią ogólną $ax^2 + bx + c$ daje bezpośrednio wzory Viète''a. Dzięki wzorom skróconego mnożenia potrafimy potem obliczać całe wyrażenia z pierwiastków, nigdy nie wyznaczając samych pierwiastków.'
```

## Skąd biorą się wzory Viète'a? Wyprowadzenie krok po kroku

Sprawdźmy, czy odkryta przed chwilą własność działa dla każdego równania kwadratowego $ax^2 + bx + c = 0$ ($a \neq 0$), także wtedy, gdy współczynnik $a$ przy $x^2$ jest różny od jedynki.

```derivation
title: Wyprowadzenie wzorów Viète'a
intro: 'Założenie: równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ oraz $x_2$ (czyli $\Delta \ge 0$; w przypadku $\Delta = 0$ oba pierwiastki są równe $x_0$).'
task: 'x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}'
idea: 'Skoro pierwiastki istnieją, ten sam trójmian da się zapisać na dwa sposoby: w postaci ogólnej $ax^2 + bx + c$ i w postaci iloczynowej $a(x - x_1)(x - x_2)$. Wymnażamy postać iloczynową i porównujemy ją z ogólną – dwa zapisy tego samego wielomianu muszą mieć te same współczynniki, a w jednym z nich stoją właśnie suma i iloczyn pierwiastków.'
steps:
  - eq: 'ax^2 + bx + c = a(x - x_1)(x - x_2)'
    op: 'Mnożymy nawias przez nawias'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego (rozdzielność mnożenia względem dodawania): $x \cdot x$, $x \cdot (-x_2)$, $(-x_1) \cdot x$ i $(-x_1)(-x_2)$. Iloczyn dwóch liczb ujemnych jest dodatni, stąd $+x_1 x_2$.'
  - eq: 'ax^2 + bx + c = a\bigl(x^2 - x_2 x - x_1 x + x_1 x_2\bigr)'
    op: 'Wyłączamy $-x$ z dwóch środkowych wyrazów'
    why: 'Oba środkowe wyrazy zawierają $x$ ze znakiem minus, więc $-x_2 x - x_1 x = -(x_1 + x_2)x$ – to ta sama rozdzielność, czytana od drugiej strony. Suma pierwiastków staje się współczynnikiem przy $x$.'
  - eq: 'ax^2 + bx + c = a\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\bigr)'
    op: 'Mnożymy każdy wyraz nawiasu przez $a$'
    why: 'Czynnik $a$ przed nawiasem mnoży każdy składnik osobno. Po prawej stronie dostajemy trójmian uporządkowany tak samo jak po lewej: wyraz z $x^2$, wyraz z $x$, wyraz wolny.'
  - eq: 'ax^2 + bx + c = ax^2 - a(x_1 + x_2)x + a x_1 x_2'
    op: 'Porównujemy współczynniki przy $x$ i wyrazy wolne'
    why: 'Obie strony to ten sam trójmian, więc są równe dla każdej liczby $x$. Dwa wielomiany mają równe wartości dla każdego $x$ tylko wtedy, gdy mają te same współczynniki przy tych samych potęgach $x$. Przy $x^2$ po obu stronach stoi $a$ – ta równość nic nowego nie mówi.'
  - eq: '\begin{aligned} b &= -a(x_1 + x_2) \\ c &= a x_1 x_2 \end{aligned}'
    op: 'Dzielimy pierwszą równość przez $-a$, a drugą przez $a$'
    why: 'Wolno, bo $a \neq 0$ – inaczej równanie nie byłoby kwadratowe. Podzielenie obu stron równości przez tę samą liczbę różną od zera nie psuje równości, tak jak zabranie z obu szalek wagi tej samej części.'
final: 'x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}'
result: 'Dla każdego równania kwadratowego $ax^2 + bx + c = 0$ ($a \neq 0$) spełniającego warunek $\Delta \ge 0$ zachodzą wzory $x_1 + x_2 = -\frac{b}{a}$ oraz $x_1 \cdot x_2 = \frac{c}{a}$.'
```

```callout
kind: definicja
title: Wzory Viète'a dla równania kwadratowego
text: |
  Jeżeli równanie kwadratowe $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1, x_2$ (czyli spełnia warunek **$\Delta \ge 0$**), to:

  $$
  x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}
  $$

  Gdy $\Delta = 0$, równanie ma jeden pierwiastek podwójny $x_0$ (traktujemy go jako parę równych pierwiastków). Wzory Viète'a nadal działają: dają $2x_0 = -\frac{b}{a}$ (skąd wynika znany wzór $x_0 = -\frac{b}{2a}$) oraz $x_0^2 = \frac{c}{a}$.
```

```callout
kind: uwaga
title: Najgroźniejsza pułapka – wzory Viète'a NIE działają, gdy delta jest ujemna!
text: |
  Sprawdź, co się stanie, jeśli zapomnisz policzyć wyróżnik $\Delta$ dla równania $x^2 + 2x + 5 = 0$. Mechaniczne podstawienie współczynników dałoby $x_1 + x_2 = -2$ oraz $x_1 \cdot x_2 = 5$, a dalej rzekomą „sumę kwadratów pierwiastków”:

  $$
  x_1^2 + x_2^2 = (-2)^2 - 2 \cdot 5 = 4 - 10 = -6
  $$

  Absurd! Suma kwadratów dwóch liczb rzeczywistych nigdy nie może być ujemna. Skąd wziął się ten sprzeczny wynik? Dla równania $x^2 + 2x + 5 = 0$ wyróżnik wynosi $\Delta = -16$ (czyli $\Delta < 0$) – **pierwiastki rzeczywiste w ogóle nie istnieją**. Dlatego sprawdzanie warunku $\Delta \ge 0$ (lub $\Delta > 0$ dla dwóch różnych pierwiastków) jest zawsze krokiem numer jeden!
```

```callout
kind: ciekawostka
title: Skąd nazwa wzorów?
text: 'François Viète (1540–1603) był francuskim prawnikiem, kryptologiem króla Henryka IV i matematykiem. To właśnie Viète jako pierwszy zaczął konsekwentnie zapisywać literami nie tylko niewiadome, ale także znane współczynniki równań – bez tego pomysłu ogólne wzory z literami $a, b, c$ nie mogłyby powstać.'
```

## Przekształcanie wyrażeń symetrycznych – skrzynka z narzędziami

Wyrażenie zależne od pierwiastków $x_1$ i $x_2$ nazywamy **symetrycznym**, jeśli zamiana miejscami liczby $x_1$ z liczbą $x_2$ nie zmienia wartości tego wyrażenia (na przykład $x_1^2 + x_2^2 = x_2^2 + x_1^2$). Każde takie wyrażenie da się zapisać wyłącznie za pomocą sumy $x_1 + x_2$ oraz iloczynu $x_1 \cdot x_2$.

| Wyrażenie z pierwiastków | Zapis przez sumę i iloczyn | Skąd bierze się to przekształcenie? |
| :--- | :--- | :--- |
| $x_1^2 + x_2^2$ | $(x_1 + x_2)^2 - 2x_1 x_2$ | W kwadracie $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$ pojawia się zbędne $+2x_1 x_2$, więc je odejmujemy. |
| $(x_1 - x_2)^2$ | $(x_1 + x_2)^2 - 4x_1 x_2$ | Aby z $+2x_1 x_2$ w kwadracie sumy zejść do $-2x_1 x_2$ w kwadracie różnicy, trzeba odjąć $4x_1 x_2$. |
| $\frac{1}{x_1} + \frac{1}{x_2}$ | $\frac{x_1 + x_2}{x_1 x_2}$ | Sprowadzamy oba ułamki do wspólnego mianownika $x_1 x_2$ (wymaga $x_1 x_2 \neq 0$, czyli $c \neq 0$). |
| $\frac{x_1}{x_2} + \frac{x_2}{x_1}$ | $\frac{(x_1 + x_2)^2 - 2x_1 x_2}{x_1 x_2}$ | Wspólny mianownik daje $\frac{x_1^2 + x_2^2}{x_1 x_2}$ (wymaga $x_1 x_2 \neq 0$, czyli $c \neq 0$), a licznik zamieniamy z pierwszego wiersza tabeli. |
| $x_1^3 + x_2^3$ | $(x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2)$ | W sześcianie sumy $(x_1 + x_2)^3 = x_1^3 + 3x_1^2 x_2 + 3x_1 x_2^2 + x_2^3$ wyłączamy $3x_1 x_2$ ze środkowych wyrazów i odejmujemy całe wyrażenie $3x_1 x_2(x_1 + x_2)$. |

Przetestuj te przekształcenia na równaniu ze **współczynnikiem wiodącym** $a = 2$ (czyli liczbą stojącą przy najwyższej potędze $x^2$ – pamiętaj o dzieleniu przez $a$!).

```derivation
title: Wyrażenia symetryczne bez wyznaczania pierwiastków
intro: 'Dane jest równanie $2x^2 - 6x + 3 = 0$ o pierwiastkach $x_1$ i $x_2$. Oblicz wartości wyrażeń $x_1^2 + x_2^2$ oraz $\frac{x_1}{x_2} + \frac{x_2}{x_1}$.'
idea: 'Wzory Viète''a dają od razu sumę i iloczyn pierwiastków – ale tylko wtedy, gdy pierwiastki istnieją, więc najpierw sprawdzamy $\Delta$. Potem każde wyrażenie przerabiamy tak, by występowały w nim wyłącznie $x_1 + x_2$ i $x_1 x_2$, i podstawiamy liczby. Uwaga: tu $a = 2$, więc trzeba dzielić przez $a$.'
parts:
  - label: 'Suma i iloczyn pierwiastków'
    task: '2x^2 - 6x + 3 = 0'
    steps:
      - eq: '\Delta = (-6)^2 - 4 \cdot 2 \cdot 3 = 36 - 24 = 12 > 0'
        op: 'Stosujemy wzory Viète''a dla $a = 2$, $b = -6$, $c = 3$'
        why: '$\Delta > 0$, więc równanie ma dwa różne pierwiastki rzeczywiste – suma i iloczyn mówią o prawdziwych liczbach. Przy $\Delta < 0$ wzory dałyby liczby, które niczego nie opisują.'
    final: 'x_1 + x_2 = -\frac{-6}{2} = 3, \qquad x_1 \cdot x_2 = \frac{3}{2}'
  - label: 'a)'
    task: 'x_1^2 + x_2^2'
    steps:
      - eq: 'x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2'
        op: 'Podstawiamy $x_1 + x_2 = 3$ i $x_1 x_2 = \frac{3}{2}$'
        why: 'Kwadrat sumy $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$ zawiera szukane kwadraty i jeszcze $2x_1 x_2$. Gdy to $2x_1 x_2$ odejmiemy, zostanie dokładnie $x_1^2 + x_2^2$.'
      - eq: 'x_1^2 + x_2^2 = 3^2 - 2 \cdot \frac{3}{2}'
        op: 'Liczymy: $3^2 = 9$, a $2 \cdot \frac{3}{2} = 3$'
    final: 'x_1^2 + x_2^2 = 9 - 3 = 6'
  - label: 'b)'
    task: '\frac{x_1}{x_2} + \frac{x_2}{x_1}'
    steps:
      - eq: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{x_1^2 + x_2^2}{x_1 x_2}'
        op: 'Podstawiamy wynik z a) i iloczyn $\frac{3}{2}$'
        why: 'Sprowadzamy ułamki do wspólnego mianownika $x_1 x_2$: pierwszy rozszerzamy przez $x_1$, drugi przez $x_2$. Mianownik nie jest zerem, bo $x_1 x_2 = \frac{3}{2} \neq 0$ – żaden pierwiastek nie jest zerem.'
      - eq: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{6}{\frac{3}{2}}'
        op: 'Dzielenie przez $\frac{3}{2}$ zamieniamy na mnożenie przez $\frac{2}{3}$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność: sprawdzamy, ile razy $\frac{3}{2}$ mieści się w $6$, a to tyle samo co $6 \cdot \frac{2}{3}$.'
    final: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = 6 \cdot \frac{2}{3} = 4'
result: 'Mimo że oba pierwiastki równania $2x^2 - 6x + 3 = 0$ są niewymierne ($x_{1,2} = \frac{3 \pm \sqrt{3}}{2}$), otrzymaliśmy dokładne wartości całkowite: $x_1^2 + x_2^2 = 6$ oraz $\frac{x_1}{x_2} + \frac{x_2}{x_1} = 4$.'
```

## Jak rozpoznać znaki pierwiastków, zanim je w ogóle zobaczysz?

Jednym z najważniejszych zastosowań wzorów Viète'a jest badanie znaków pierwiastków równania kwadratowego – na przykład ustalenie, kiedy oba pierwiastki są dodatnie, oba ujemne albo przeciwnych znaków. Wszystko wynika ze zwykłej arytmetyki znaków:

1. **Iloczyn decyduje, czy znaki obu pierwiastków są takie same, czy różne:**
   - jeśli $x_1 \cdot x_2 > 0$, obie liczby $x_1$ i $x_2$ mają **ten sam znak** (obie dodatnie albo obie ujemne),
   - jeśli $x_1 \cdot x_2 < 0$, jedna liczba jest dodatnia, a druga ujemna – pierwiastki mają **przeciwne znaki**,
   - jeśli $x_1 \cdot x_2 = 0$, co najmniej jeden pierwiastek jest równy zero (zachodzi dokładnie wtedy, gdy $c = 0$).
2. **Suma rozstrzyga, czy ten wspólny znak to plus, czy minus:**
   - gdy $x_1 \cdot x_2 > 0$ i dodatkowo $x_1 + x_2 > 0$, oba pierwiastki są **dodatnie**,
   - gdy $x_1 \cdot x_2 > 0$ i dodatkowo $x_1 + x_2 < 0$, oba pierwiastki są **ujemne**.

Zwróć uwagę na ważną własność przy pierwiastkach przeciwnych znaków: warunek $x_1 \cdot x_2 < 0$ oznacza $\frac{c}{a} < 0$, czyli liczby $a$ i $c$ mają przeciwne znaki ($ac < 0$). Wtedy wyrażenie $-4ac$ jest ściśle dodatnie, więc wyróżnik $\Delta = b^2 - 4ac$ jest **automatycznie dodatni**! Na sprawdzianach warto jednak jawnie dopisać $\Delta > 0$ albo zaznaczyć to uzasadnienie.

| Wymaganie dla równania $ax^2 + bx + c = 0$ ($a \neq 0$) | Pełny układ warunków |
| :--- | :--- |
| Dwa różne pierwiastki dodatnie | $\Delta > 0,\quad x_1 \cdot x_2 > 0,\quad x_1 + x_2 > 0$ |
| Dwa różne pierwiastki ujemne | $\Delta > 0,\quad x_1 \cdot x_2 > 0,\quad x_1 + x_2 < 0$ |
| Dwa pierwiastki przeciwnych znaków | $\Delta > 0,\quad x_1 \cdot x_2 < 0$ |
| Dwa niezerowe pierwiastki przeciwne ($x_2 = -x_1$) | $\Delta > 0,\quad x_1 + x_2 = 0,\quad x_1 \cdot x_2 < 0$ |

Jeżeli w treści zadania napisano „dwa pierwiastki” bez słowa „różne” (czyli dopuszczamy jeden **pierwiastek podwójny** $x_1 = x_2 \neq 0$), warunek na wyróżnik łagodnieje do $\Delta \ge 0$.

Te zasady są szczególnie przydatne w równaniach z **parametrem** $m$ (ustaloną liczbą zmieniającą współczynniki równania). Sprawdź na wykresie, jak zmiana parametru $m$ przesuwa parabolę i jak z osi symetrii oraz wyrazu wolnego od razu widać znaki pierwiastków.

```scene
model: matematyka/parabola-z-parametrem-viete
title: Suma i iloczyn pierwiastków widać na wykresie
caption: 'Przesuwaj parametr $m$ suwakiem albo wprost po osi $m$ pod wykresem. Pierwiastki leżą symetrycznie wokół osi paraboli, a parabola przecina oś $y$ na wysokości $c$ – z tych dwóch faktów odczytasz znaki pierwiastków, zanim je obliczysz.'
height: 480
params: { rownanie: 'x2-(m+2)x+m+5', viete: true, pasek: warunek, warunek: dodatnie, od: -8, do: 8, xmax: 9, ymax: 12 }
controls:
  - { id: m, label: Parametr m, type: slider, min: -8, max: 8, step: 0.5, value: 5 }
steps:
  - title: Suma to dwa razy środek
    text: 'Dla $m = 5$ równanie ma postać $x^2 - 7x + 10 = 0$, a jego pierwiastki to $2$ i $5$. Leżą w tej samej odległości od osi paraboli $x = p = 3{,}5$, więc ich suma to $2p = 7$ – dokładnie $-\frac{b}{a}$.'
    focus: os-symetrii
    state: { m: 5 }
  - title: Iloczyn to wysokość c (gdy a = 1)
    text: 'Przy $a = 1$ trójmian to $(x - x_1)(x - x_2)$. Wstaw $x = 0$: wychodzi $f(0) = x_1 \cdot x_2$. Parabola przecina oś $y$ na wysokości $c = 10 = 2 \cdot 5$.'
    focus: wyraz-wolny
    state: { m: 5 }
  - title: 'Iloczyn ujemny: zero leży między pierwiastkami'
    text: 'Dla $m = -6$: $x^2 + 4x - 1 = 0$. Teraz $f(0) = -1 < 0$ – ramiona idą w górę, a w punkcie $x = 0$ parabola jest pod osią. Zero leży więc w pasie **między** pierwiastkami: jeden jest ujemny, drugi dodatni.'
    state: { m: -6 }
  - title: 'Iloczyn dodatni, suma ujemna'
    text: 'Dla $m = -4{,}5$: $x^2 + 2{,}5x + 0{,}5 = 0$. Iloczyn $0{,}5 > 0$, więc zero leży poza pasem – oba pierwiastki mają ten sam znak. Suma $-2{,}5 < 0$: oś paraboli stoi na lewo od zera, więc oba są ujemne.'
    state: { m: -4.5 }
  - title: Najpierw delta
    text: 'Dla $m = 2$: $x^2 - 4x + 7 = 0$. Ze współczynników wychodzi „suma” $4$ i „iloczyn” $7$, ale $\Delta = -12$ – parabola nie dotyka osi $x$. Pierwiastków nie ma, więc wzory Viète''a nie mają o czym mówić.'
    focus: werdykt
    state: { m: 2 }
  - title: Oś parametru m
    text: 'Pod wykresem świeci zbiór tych $m$, dla których są **dwa różne pierwiastki dodatnie**. Przeprowadź $m$ przez $-5$, $-4$ i $4$ i zobacz, który warunek wtedy się zmienia – zaraz to samo wyliczysz z trzech nierówności.'
    focus: os-parametru
    state: { m: 6 }
parts:
  - id: wykres
    name: Parabola dla wybranego m
    text: 'Wykres $y = x^2 - (m + 2)x + m + 5$. Każda wartość $m$ daje inne równanie kwadratowe.'
  - id: pierwiastki
    name: Pierwiastki
    text: 'Miejsca zerowe $x_1$ i $x_2$, czyli rozwiązania równania.'
  - id: os-symetrii
    name: Oś paraboli
    text: 'Prosta $x = p$. Pierwiastki leżą w równych odległościach od niej, więc $x_1 + x_2 = 2p = -\frac{b}{a}$.'
  - id: wyraz-wolny
    name: Punkt (0, c)
    text: 'Wysokość, na której parabola przecina oś $y$. Ogólnie $c = a \cdot x_1 x_2$, więc dla $a = 1$ to sam iloczyn pierwiastków.'
  - id: delta
    name: Wyróżnik
    text: 'Delta z podstawionymi współczynnikami. Przy $\Delta < 0$ pierwiastków rzeczywistych nie ma.'
  - id: viete
    name: Suma i iloczyn
    text: 'Wartości $-\frac{b}{a}$ i $\frac{c}{a}$. Gdy $\Delta < 0$, są przekreślone – nie opisują żadnych liczb rzeczywistych.'
  - id: werdykt
    name: Znaki pierwiastków
    text: 'Wniosek z iloczynu (ten sam czy przeciwny znak) i z sumy (plus czy minus).'
  - id: os-parametru
    name: Oś parametru m
    text: 'Każdy punkt tej osi to inne równanie. Świecą te $m$, dla których są dwa różne pierwiastki dodatnie.'
```

```derivation
title: Parametr – dwa różne pierwiastki dodatnie
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki dodatnie. Współczynniki: $a = 1$, $b = -(m + 2)$, $c = m + 5$ – równanie jest kwadratowe dla każdego $m$.'
idea: 'Żądanie rozkładamy na trzy warunki, które muszą zajść naraz: $\Delta > 0$ (są dwa różne pierwiastki), $x_1 x_2 > 0$ (oba mają ten sam znak) i $x_1 + x_2 > 0$ (tym znakiem jest plus). Sumę i iloczyn bierzemy ze wzorów Viète''a, każdy warunek rozwiązujemy osobno, a na końcu bierzemy część wspólną.'
parts:
  - label: 'Warunek 1'
    task: '\Delta > 0'
    steps:
      - eq: '\Delta = \bigl(-(m + 2)\bigr)^2 - 4 \cdot 1 \cdot (m + 5)'
        op: 'Podnosimy do kwadratu i wymnażamy nawias'
        why: 'Liczba przeciwna ma ten sam kwadrat co sama liczba, więc $\bigl(-(m + 2)\bigr)^2 = (m + 2)^2 = m^2 + 4m + 4$ (kwadrat sumy). Drugi składnik: $-4(m + 5) = -4m - 20$.'
      - eq: '\Delta = m^2 + 4m + 4 - 4m - 20 = m^2 - 16'
        op: 'Żądamy $\Delta > 0$'
        why: 'Bez tego warunku same znaki sumy i iloczynu nic by nie gwarantowały – wzory Viète''a dałyby liczby także dla równania bez pierwiastków.'
      - eq: 'm^2 - 16 > 0'
        op: 'Rozkładamy na czynniki'
        why: 'To różnica kwadratów: $m^2 - 16 = m^2 - 4^2 = (m - 4)(m + 4)$.'
      - eq: '(m - 4)(m + 4) > 0'
        op: 'Odczytujemy znak z wykresu paraboli'
        why: 'Parabola $y = (m - 4)(m + 4)$ ma ramiona w górę i miejsca zerowe $-4$ oraz $4$. Nad osią leży na zewnątrz przedziału między miejscami zerowymi.'
    final: 'm \in (-\infty;\; -4) \cup (4;\; +\infty)'
  - label: 'Warunek 2'
    task: 'x_1 \cdot x_2 > 0'
    steps:
      - eq: 'x_1 \cdot x_2 = \frac{c}{a} = m + 5'
        op: 'Iloczyn ma być dodatni'
        why: 'Iloczyn dwóch liczb jest dodatni dokładnie wtedy, gdy obie mają ten sam znak („plus razy plus” albo „minus razy minus”).'
      - eq: 'm + 5 > 0'
        op: 'Odejmujemy $5$ od obu stron'
      - eq: 'm > -5'
    final: 'm \in (-5;\; +\infty)'
  - label: 'Warunek 3'
    task: 'x_1 + x_2 > 0'
    steps:
      - eq: 'x_1 + x_2 = -\frac{b}{a} = m + 2'
        op: 'Suma ma być dodatnia'
        why: 'We wzorze stoi minus, a $b = -(m + 2)$: dwa minusy dają plus. Skoro oba pierwiastki mają ten sam znak, dodatnia suma przesądza, że oba są dodatnie – suma dwóch liczb ujemnych byłaby ujemna.'
      - eq: 'm + 2 > 0'
        op: 'Odejmujemy $2$ od obu stron'
      - eq: 'm > -2'
    final: 'm \in (-2;\; +\infty)'
  - label: 'Wszystkie warunki naraz'
    task: '\Delta > 0 \quad \text{oraz} \quad x_1 \cdot x_2 > 0 \quad \text{oraz} \quad x_1 + x_2 > 0'
    steps:
      - eq: '\bigl((-\infty;\; -4) \cup (4;\; +\infty)\bigr) \cap (-5;\; +\infty) \cap (-2;\; +\infty)'
        op: 'Zaznaczamy trzy zbiory na jednej osi i bierzemy część wspólną'
        why: '„Oraz” znaczy, że liczba $m$ musi należeć do każdego z trzech zbiorów. Warunek $m > -2$ odcina cały przedział $(-\infty;\; -4)$, a liczby większe od $4$ spełniają wszystkie trzy warunki.'
    final: 'm \in (4;\; +\infty)'
result: 'Równanie ma dwa różne pierwiastki dodatnie dokładnie wtedy, gdy $m \in (4;\; +\infty)$. Przedział $(-5;\; -4)$ odpadł przez trzeci warunek, ponieważ dla takich wartości $m$ oba pierwiastki są ujemne.'
```

## Budowanie równania z pierwiastków i szybkie szukanie drugiego pierwiastka

Wzory Viète'a działają także w drugą stronę. Jeśli znasz sumę $S = x_1 + x_2$ oraz iloczyn $P = x_1 \cdot x_2$ dwóch liczb, to równanie kwadratowe o współczynniku $a = 1$, którego pierwiastkami są właśnie $x_1$ i $x_2$, ma postać:

$$
x^2 - Sx + P = 0
$$

Pamiętaj o **znaku minus przed sumą $S$**! Pochodzi on z rozwinięcia iloczynu $(x - x_1)(x - x_2) = x^2 - (x_1 + x_2)x + x_1 x_2$.

**Przykład 1 (budowanie równania):** Zbuduj równanie kwadratowe o współczynnikach całkowitych, którego pierwiastkami są liczby $x_1 = 2 - \sqrt{3}$ oraz $x_2 = 2 + \sqrt{3}$. Obliczamy sumę $S$ i iloczyn $P$:

$$
\begin{aligned}
S &= (2 - \sqrt{3}) + (2 + \sqrt{3}) = 4 \\
P &= (2 - \sqrt{3})(2 + \sqrt{3}) = 2^2 - (\sqrt{3})^2 = 1
\end{aligned}
$$

Szukane równanie ma postać $x^2 - 4x + 1 = 0$.

**Przykład 2 (drugi pierwiastek bez delty):** Spójrz na równanie $3x^2 - 11x + 6 = 0$. Jeśli sprawdzisz liczbę $x_1 = 3$, otrzymasz $27 - 33 + 6 = 0$, więc liczba $3$ jest pierwiastkiem tego równania. Nie musisz liczyć wyróżnika $\Delta$: ze wzoru na iloczyn pierwiastków dostajesz $x_1 \cdot x_2 = \frac{6}{3}$ (czyli $2$), skąd z równania $3 \cdot x_2 = 2$ odczytujesz natychmiast drugi pierwiastek $x_2 = \frac{2}{3}$.

```match
title: Połącz wyrażenie symetryczne z jego zapisem przez sumę i iloczyn pierwiastków
pairs:
  - { left: '$x_1^2 + x_2^2$', right: '$(x_1 + x_2)^2 - 2x_1 x_2$' }
  - { left: '$(x_1 - x_2)^2$', right: '$(x_1 + x_2)^2 - 4x_1 x_2$' }
  - { left: '$\frac{1}{x_1} + \frac{1}{x_2}$', right: '$\frac{x_1 + x_2}{x_1 x_2}$' }
  - { left: '$x_1^3 + x_2^3$', right: '$(x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2)$' }
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Kwadrat różnicy i suma sześcianów pierwiastków
prompt: 'Dane jest równanie kwadratowe $x^2 - 4x + 1 = 0$ o pierwiastkach $x_1$ i $x_2$. Bez obliczania pierwiastków wyznacz wartości wyrażeń $(x_1 - x_2)^2$ oraz $x_1^3 + x_2^3$.'
hint: 'Sprawdź najpierw, czy $\Delta \ge 0$, odczytaj $x_1 + x_2$ oraz $x_1 \cdot x_2$, a następnie zastosuj przekształcenia z tabeli wyrażeń symetrycznych.'
idea: 'Najpierw upewniamy się, że pierwiastki istnieją ($\Delta > 0$), i odczytujemy ze wzorów Viète''a ich sumę i iloczyn. Potem każde wyrażenie zapisujemy wyłącznie przez $x_1 + x_2$ i $x_1 x_2$ – pomagają w tym wzory skróconego mnożenia.'
parts:
  - label: 'Suma i iloczyn pierwiastków'
    task: 'x^2 - 4x + 1 = 0'
    steps:
      - eq: '\Delta = (-4)^2 - 4 \cdot 1 \cdot 1 = 16 - 4 = 12 > 0'
        op: 'Stosujemy wzory Viète''a dla $a = 1$, $b = -4$, $c = 1$'
        why: '$\Delta > 0$, więc istnieją dwa różne pierwiastki rzeczywiste i wolno mówić o ich sumie i iloczynie.'
    final: 'x_1 + x_2 = -\frac{-4}{1} = 4, \qquad x_1 \cdot x_2 = \frac{1}{1} = 1'
  - label: 'a)'
    task: '(x_1 - x_2)^2'
    steps:
      - eq: '(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2'
        op: 'Podstawiamy $x_1 + x_2 = 4$ i $x_1 x_2 = 1$'
        why: 'Kwadrat różnicy $x_1^2 - 2x_1 x_2 + x_2^2$ i kwadrat sumy $x_1^2 + 2x_1 x_2 + x_2^2$ różnią się tylko środkowym wyrazem. Żeby z $+2x_1 x_2$ zejść do $-2x_1 x_2$, trzeba odjąć $4x_1 x_2$.'
      - eq: '(x_1 - x_2)^2 = 4^2 - 4 \cdot 1'
    final: '(x_1 - x_2)^2 = 16 - 4 = 12'
  - label: 'b)'
    task: 'x_1^3 + x_2^3'
    steps:
      - eq: 'x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2)'
        op: 'Podstawiamy $x_1 + x_2 = 4$ i $x_1 x_2 = 1$'
        why: 'Sześcian sumy to $x_1^3 + 3x_1^2 x_2 + 3x_1 x_2^2 + x_2^3$. Dwa środkowe wyrazy mają wspólny czynnik $3x_1 x_2$ i razem dają $3x_1 x_2(x_1 + x_2)$. Po ich odjęciu zostają same sześciany.'
      - eq: 'x_1^3 + x_2^3 = 4^3 - 3 \cdot 1 \cdot 4'
    final: 'x_1^3 + x_2^3 = 64 - 12 = 52'
```

```reveal
title: Zadanie 2 – Parametr z warunkiem na sumę kwadratów (uwaga na deltę!)
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - (m + 1)x + m + 4 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1$ i $x_2$ spełniające warunek $x_1^2 + x_2^2 = 9$.'
hint: 'Zacznij od nierówności $\Delta > 0$, aby wyznaczyć zbiór dopuszczalnych wartości parametru $m$. Dopiero potem rozwiąż równanie z warunku $x_1^2 + x_2^2 = 9$ i sprawdź, które wyniki spełniają $\Delta > 0$!'
idea: 'Wzory Viète''a opisują pierwiastki tylko wtedy, gdy pierwiastki istnieją – dlatego najpierw warunek $\Delta > 0$. Potem zapisujemy $x_1^2 + x_2^2$ przez sumę i iloczyn, dostajemy równanie z niewiadomą $m$, a z jego rozwiązań zostawiamy tylko te, które spełniają $\Delta > 0$. Współczynniki: $a = 1$, $b = -(m + 1)$, $c = m + 4$.'
parts:
  - label: 'Warunek 1'
    task: '\Delta > 0'
    steps:
      - eq: '\Delta = \bigl(-(m + 1)\bigr)^2 - 4 \cdot 1 \cdot (m + 4)'
        op: 'Podnosimy do kwadratu i wymnażamy nawias'
        why: 'Liczba przeciwna ma ten sam kwadrat co sama liczba: $\bigl(-(m + 1)\bigr)^2 = (m + 1)^2 = m^2 + 2m + 1$. Drugi składnik: $-4(m + 4) = -4m - 16$.'
      - eq: '\Delta = m^2 + 2m + 1 - 4m - 16 = m^2 - 2m - 15'
        op: 'Żądamy $\Delta > 0$'
        why: 'Zadanie wymaga dwóch różnych pierwiastków rzeczywistych: przy $\Delta = 0$ byłby jeden pierwiastek podwójny, a przy $\Delta < 0$ – żadnego.'
      - eq: 'm^2 - 2m - 15 > 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Szukamy pierwiastków trójmianu, czyli dwóch liczb o sumie $2$ i iloczynie $-15$ (znów wzory Viète''a). To $5$ i $-3$, więc $m^2 - 2m - 15 = (m - 5)(m + 3)$.'
      - eq: '(m - 5)(m + 3) > 0'
        op: 'Odczytujemy znak z wykresu paraboli'
        why: 'Ramiona paraboli idą w górę, miejsca zerowe to $-3$ i $5$ – wartości dodatnie są na zewnątrz przedziału między nimi.'
    final: 'm \in (-\infty;\; -3) \cup (5;\; +\infty)'
  - label: 'Warunek 2'
    task: 'x_1^2 + x_2^2 = 9'
    steps:
      - eq: '(x_1 + x_2)^2 - 2x_1 x_2 = 9'
        op: 'Podstawiamy $x_1 + x_2 = m + 1$ i $x_1 \cdot x_2 = m + 4$'
        why: 'Suma kwadratów to kwadrat sumy bez podwojonego iloczynu, bo $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$. Ze wzorów Viète''a: $x_1 + x_2 = -\frac{b}{a} = m + 1$, $x_1 x_2 = \frac{c}{a} = m + 4$.'
      - eq: '(m + 1)^2 - 2(m + 4) = 9'
        op: 'Rozwijamy kwadrat sumy i wymnażamy nawias'
        why: '$(m + 1)^2 = m^2 + 2m + 1$ ze wzoru na kwadrat sumy. Minus przed $2(m + 4)$ zmienia znaki obu składników: $-2m - 8$.'
      - eq: 'm^2 + 2m + 1 - 2m - 8 = 9'
        op: 'Redukujemy wyrazy podobne: $2m - 2m = 0$, $1 - 8 = -7$'
      - eq: 'm^2 - 7 = 9'
        op: 'Dodajemy $7$ do obu stron'
      - eq: 'm^2 = 16'
        op: 'Szukamy liczb, których kwadrat to $16$'
        why: 'Są dwie takie liczby: $4$ i $-4$, bo $(-4)^2 = 16$ też. Pierwiastkując, nie wolno zgubić rozwiązania ujemnego.'
    final: 'm = -4 \quad \text{lub} \quad m = 4'
  - label: 'Oba warunki naraz'
    task: 'm \in \{-4;\ 4\} \quad \text{oraz} \quad \Delta = m^2 - 2m - 15 > 0'
    steps:
      - eq: 'm = -4 \;\Rightarrow\; \Delta = (-4)^2 - 2 \cdot (-4) - 15 = 16 + 8 - 15 = 9 > 0'
        op: 'Teraz $m = 4$'
        why: 'Dla $m = -4$ równanie wyjściowe ma dwa różne pierwiastki, więc warunek $x_1^2 + x_2^2 = 9$ dotyczy prawdziwych liczb – ten kandydat zostaje.'
      - eq: 'm = 4 \;\Rightarrow\; \Delta = 4^2 - 2 \cdot 4 - 15 = 16 - 8 - 15 = -7 < 0'
        op: 'Odrzucamy $m = 4$'
        why: 'Dla $m = 4$ równanie $x^2 - 5x + 8 = 0$ nie ma żadnych pierwiastków rzeczywistych. Rachunek na współczynnikach dał „sumę kwadratów” $9$, ale nie ma liczb, których by ona dotyczyła.'
    final: 'm = -4'
result: 'Jedyną wartością parametru spełniającą wszystkie warunki zadania jest $m = -4$.'
```

```reveal
title: Zadanie 3 – Dwa różne pierwiastki ujemne
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 + (m - 1)x + m + 2 = 0$ ma dwa różne pierwiastki ujemne.'
hint: 'Zapisz jednocześnie trzy warunki: $\Delta > 0$, $x_1 \cdot x_2 > 0$ (oba pierwiastki tego samego znaku) oraz $x_1 + x_2 < 0$ (oba ujemne), a następnie weź część wspólną otrzymanych przedziałów.'
idea: 'Trzy warunki naraz: $\Delta > 0$ (dwa różne pierwiastki), $x_1 x_2 > 0$ (ten sam znak) i $x_1 + x_2 < 0$ (tym znakiem jest minus). Sumę i iloczyn bierzemy ze wzorów Viète''a dla $a = 1$, $b = m - 1$, $c = m + 2$, każdy warunek rozwiązujemy osobno, a na końcu bierzemy część wspólną.'
parts:
  - label: 'Warunek 1'
    task: '\Delta > 0'
    steps:
      - eq: '\Delta = (m - 1)^2 - 4(m + 2)'
        op: 'Rozwijamy kwadrat różnicy i wymnażamy nawias'
        why: 'Kwadrat różnicy: $(m - 1)^2 = m^2 - 2m + 1$. Minus przed $4(m + 2)$ zmienia znaki obu składników: $-4m - 8$.'
      - eq: '\Delta = m^2 - 2m + 1 - 4m - 8 = m^2 - 6m - 7'
        op: 'Żądamy $\Delta > 0$'
      - eq: 'm^2 - 6m - 7 > 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Szukamy pierwiastków trójmianu – dwóch liczb o sumie $6$ i iloczynie $-7$ (wzory Viète''a). To $7$ i $-1$, więc $m^2 - 6m - 7 = (m - 7)(m + 1)$.'
      - eq: '(m - 7)(m + 1) > 0'
        op: 'Odczytujemy znak z wykresu paraboli'
        why: 'Ramiona paraboli idą w górę, miejsca zerowe to $-1$ i $7$ – wartości dodatnie są na zewnątrz przedziału między nimi.'
    final: 'm \in (-\infty;\; -1) \cup (7;\; +\infty)'
  - label: 'Warunek 2'
    task: 'x_1 \cdot x_2 > 0'
    steps:
      - eq: 'x_1 \cdot x_2 = \frac{c}{a} = m + 2'
        op: 'Iloczyn ma być dodatni'
        why: 'Iloczyn dwóch liczb ujemnych jest dodatni. Odwrotnie: dodatni iloczyn oznacza, że oba pierwiastki mają ten sam znak.'
      - eq: 'm + 2 > 0'
        op: 'Odejmujemy $2$ od obu stron'
      - eq: 'm > -2'
    final: 'm \in (-2;\; +\infty)'
  - label: 'Warunek 3'
    task: 'x_1 + x_2 < 0'
    steps:
      - eq: 'x_1 + x_2 = -\frac{b}{a} = -(m - 1)'
        op: 'Suma ma być ujemna'
        why: 'Suma dwóch liczb ujemnych jest ujemna. Uwaga na minus we wzorze Viète''a: $b = m - 1$, więc suma to $-(m - 1)$, a nie $m - 1$.'
      - eq: '-(m - 1) < 0'
        op: 'Mnożymy obie strony przez $-1$ i zmieniamy zwrot nierówności'
        why: 'Mnożenie przez liczbę ujemną odbija liczby na osi względem zera, więc ich kolejność się odwraca: z $-5 < 0$ robi się $5 > 0$. Dlatego znak $<$ zmienia się na $>$.'
      - eq: 'm - 1 > 0'
        op: 'Dodajemy $1$ do obu stron'
      - eq: 'm > 1'
    final: 'm \in (1;\; +\infty)'
  - label: 'Wszystkie warunki naraz'
    task: '\Delta > 0 \quad \text{oraz} \quad x_1 \cdot x_2 > 0 \quad \text{oraz} \quad x_1 + x_2 < 0'
    steps:
      - eq: '\bigl((-\infty;\; -1) \cup (7;\; +\infty)\bigr) \cap (-2;\; +\infty) \cap (1;\; +\infty)'
        op: 'Zaznaczamy trzy zbiory na jednej osi i bierzemy część wspólną'
        why: 'Wszystkie trzy warunki muszą zachodzić jednocześnie. Warunek $m > 1$ odcina cały przedział $(-\infty;\; -1)$, a liczby większe od $7$ spełniają wszystkie trzy warunki.'
    final: 'm \in (7;\; +\infty)'
result: 'Równanie ma dwa różne pierwiastki ujemne dla każdego $m \in (7;\; +\infty)$.'
```

## Sprawdź się

```quiz
title: Wzory Viète'a – sprawdzian zrozumienia
questions:
  - question: 'Ile wynoszą suma $x_1 + x_2$ oraz iloczyn $x_1 \cdot x_2$ pierwiastków równania $3x^2 + 12x - 6 = 0$?'
    options:
      - text: '$x_1 + x_2 = 4$ oraz $x_1 \cdot x_2 = -2$'
        feedback: 'Zwróć uwagę na minus we wzorze na sumę pierwiastków: $x_1 + x_2 = -\frac{b}{a}$, a tutaj $b = 12 > 0$.'
      - text: '$x_1 + x_2 = -12$ oraz $x_1 \cdot x_2 = -6$'
        feedback: 'Zapomniano podzielić oba współczynniki przez $a = 3$!'
      - text: '$x_1 + x_2 = -4$ oraz $x_1 \cdot x_2 = -2$'
        correct: true
      - text: '$x_1 + x_2 = -4$ oraz $x_1 \cdot x_2 = 2$'
        feedback: 'Wyraz wolny wynosi $c = -6$ (ze znakiem minus), więc iloczyn $\frac{-6}{3}$ jest ujemny.'
    explanation: |
      Sprawdzamy najpierw wyróżnik:

      $$
      \Delta = 12^2 - 4 \cdot 3 \cdot (-6) = 144 + 72 = 216 > 0
      $$

      Pierwiastki rzeczywiste istnieją. Ze wzorów Viète'a otrzymujemy:

      $$
      x_1 + x_2 = -\frac{12}{3} = -4
      $$

      $$
      x_1 \cdot x_2 = \frac{-6}{3} = -2
      $$
  - question: 'Podczas rozwiązywania zadania ktoś zastosował wzory Viète''a do równania $x^2 - 2x + 5 = 0$ i otrzymał wynik $x_1^2 + x_2^2 = -6$. Na czym polega błąd w tym rozumowaniu?'
    options:
      - text: 'Równanie ma wyróżnik $\Delta = -16 < 0$, więc nie ma pierwiastków rzeczywistych i nie wolno stosować do niego wzorów Viète''a.'
        correct: true
      - text: 'We wzorze na $x_1^2 + x_2^2$ należało dodać $2x_1 x_2$ zamiast odejmować.'
        feedback: 'Wzór $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$ jest poprawny – problem leży w samym równaniu.'
      - text: 'Pomylono znak przy obliczaniu sumy $x_1 + x_2$.'
        feedback: 'Nawet gdyby suma wynosiła $-2$ (zamiast $+2$), jej kwadrat nadal wynosiłby $4$, więc wynik wciąż wyszedłby ujemny ($4 - 10 = -6$).'
      - text: 'Wzory Viète''a można stosować wyłącznie wtedy, gdy współczynnik $a$ jest różny od $1$.'
        feedback: 'Wzory Viète''a działają dla każdego $a \neq 0$, w tym bardzo wygodnie dla $a = 1$, o ile tylko $\Delta \ge 0$.'
    explanation: |
      Kwadrat liczby rzeczywistej jest zawsze nieujemny, więc suma $x_1^2 + x_2^2$ nie może być równa $-6$. Ten sprzeczny wynik wynika z pominięcia kontroli wyróżnika:

      $$
      \Delta = (-2)^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16 < 0
      $$

      Równanie nie ma żadnych pierwiastków rzeczywistych.
  - question: 'Który zestaw warunków gwarantuje, że równanie kwadratowe $ax^2 + bx + c = 0$ ($a \neq 0$) ma dwa różne pierwiastki ujemne?'
    options:
      - text: '$\Delta > 0,\; x_1 + x_2 < 0,\; x_1 \cdot x_2 < 0$'
        feedback: 'Iloczyn $x_1 \cdot x_2 < 0$ oznacza pierwiastki przeciwnych znaków, a nie dwa ujemne!'
      - text: '$\Delta \ge 0,\; x_1 + x_2 > 0,\; x_1 \cdot x_2 > 0$'
        feedback: 'Suma większa od zera przy dodatnim iloczynie opisuje dwa pierwiastki dodatnie, a ponadto $\Delta \ge 0$ dopuszcza jeden pierwiastek podwójny.'
      - text: '$x_1 + x_2 < 0,\; x_1 \cdot x_2 > 0$'
        feedback: 'Brakuje warunku $\Delta > 0$! Bez niego równanie może w ogóle nie mieć pierwiastków rzeczywistych (np. $x^2 + 2x + 5 = 0$).'
      - text: '$\Delta > 0,\; x_1 + x_2 < 0,\; x_1 \cdot x_2 > 0$'
        correct: true
    explanation: 'Warunek $\Delta > 0$ zapewnia istnienie dwóch różnych pierwiastków rzeczywistych, warunek $x_1 \cdot x_2 > 0$ wymusza zgodność ich znaków (oba dodatnie albo oba ujemne), a warunek $x_1 + x_2 < 0$ przesądza, że oba pierwiastki są ujemne.'
  - question: 'Pierwiastkami równania $x^2 - 6x + 4 = 0$ są liczby $x_1$ i $x_2$. Ile wynosi suma odwrotności $\frac{1}{x_1} + \frac{1}{x_2}$?'
    options:
      - text: '$\frac{2}{3}$'
        feedback: 'Odwrócono licznik z mianownikiem! Po sprowadzeniu do wspólnego mianownika w liczniku stoi suma $x_1 + x_2$, a w mianowniku iloczyn $x_1 \cdot x_2$.'
      - text: '$\frac{3}{2}$'
        correct: true
      - text: '$-\frac{3}{2}$'
        feedback: 'Sprawdź znak sumy pierwiastków: dla $b = -6$ oraz $a = 1$ suma $x_1 + x_2$ wynosi $6 > 0$.'
      - text: '$24$'
        feedback: 'Mnożenie $6 \cdot 4$ nie odpowiada sumie ułamków – należy podzielić sumę pierwiastków przez ich iloczyn.'
    explanation: |
      Dla równania $x^2 - 6x + 4 = 0$ wyróżnik wynosi $\Delta = (-6)^2 - 4 \cdot 1 \cdot 4 = 36 - 16 = 20 > 0$, więc pierwiastki istnieją. Ze wzorów Viète'a mamy $x_1 + x_2 = 6$ oraz $x_1 \cdot x_2 = 4 \neq 0$.

      $$
      \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 \cdot x_2}
      $$

      $$
      \frac{6}{4} = \frac{3}{2}
      $$
```

## Podsumowanie

- **Wzory Viète'a** wiążą sumę i iloczyn pierwiastków równania $ax^2 + bx + c = 0$ ($a \neq 0$) bezpośrednio z jego współczynnikami: $x_1 + x_2 = -\frac{b}{a}$ oraz $x_1 \cdot x_2 = \frac{c}{a}$.
- **Obowiązkowy warunek wstępny:** wzory Viète'a w zbiorze liczb rzeczywistych stosujemy wyłącznie wtedy, gdy istnieją pierwiastki rzeczywiste ($\Delta \ge 0$, a dla dwóch różnych pierwiastków $\Delta > 0$).
- **Wyrażenia symetryczne** – takie jak $x_1^2 + x_2^2$, $(x_1 - x_2)^2$, $\frac{1}{x_1} + \frac{1}{x_2}$ czy $x_1^3 + x_2^3$ – zawsze da się przekształcić tak, aby występowały w nich wyłącznie suma $x_1 + x_2$ i iloczyn $x_1 \cdot x_2$.
- **Analiza znaków pierwiastków:** znak iloczynu $x_1 \cdot x_2$ pokazuje, czy pierwiastki mają ten sam znak ($> 0$), czy różne ($< 0$). Przy dodatnim iloczynie znak sumy $x_1 + x_2$ rozstrzyga, czy oba są dodatnie, czy ujemne.
- Znając sumę $S$ i iloczyn $P$ dwóch liczb, natychmiast zapisujesz równanie kwadratowe o tych pierwiastkach: $x^2 - Sx + P = 0$.
