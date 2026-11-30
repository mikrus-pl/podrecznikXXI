---
title: "Wzory Viète'a: jak znać sumę i iloczyn pierwiastków bez wyliczania samych pierwiastków?"
requirements: ["II.3"]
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

Jego wyróżnik wynosi $\Delta = 17$ (ponieważ $(-5)^2 - 4 \cdot 1 \cdot 2$ daje $25 - 8$). Liczba $17$ nie jest kwadratem liczby całkowitej, więc pierwiastki równania $x^2 - 5x + 2 = 0$ mają niewygodny zapis z pierwiastkiem niewymiernym:

$$
x_1 = \frac{5 - \sqrt{17}}{2}, \qquad x_2 = \frac{5 + \sqrt{17}}{2}
$$

Wyobraź sobie teraz, że w zadaniu trzeba obliczyć sumę kwadratów tych pierwiastków ($x_1^2 + x_2^2$) albo sumę ich odwrotności ($\frac{1}{x_1} + \frac{1}{x_2}$). Bezpośrednie podstawianie ułamków z $\sqrt{17}$ oznacza długie, podatne na błędy rachunki. Sprawdź jednak, co się dzieje, gdy po prostu dodasz i pomnożysz liczby $x_1$ i $x_2$:

$$
\begin{aligned}
x_1 + x_2 &= \frac{5 - \sqrt{17}}{2} + \frac{5 + \sqrt{17}}{2} = \frac{10}{2} = 5 \\
x_1 \cdot x_2 &= \frac{(5 - \sqrt{17})(5 + \sqrt{17})}{4} = \frac{25 - 17}{4} = \frac{8}{4} = 2
\end{aligned}
$$

Przyjrzyj się teraz współczynnikom równania $x^2 - 5x + 2 = 0$: suma pierwiastków ($5$) jest liczbą przeciwną do współczynnika $b = -5$, a iloczyn pierwiastków ($2$) jest dokładnie równy wyrazowi wolnemu $c = 2$ (ponieważ w tym równaniu współczynnik przy $x^2$ wynosi $a = 1$)! Niewymierne pierwiastki $\sqrt{17}$ zniknęły bez śladu, ponieważ współczynniki równania kwadratowego od samego początku przechowują gotową informację o sumie i iloczynie pierwiastków.

```recap
title: Zanim zaczniesz – przypomnij sobie trzy narzędzia z poziomu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć postacie trójmianu kwadratowego lub wzory skróconego mnożenia.
tabs:
  - label: Postać iloczynowa
    text: 'Jeśli równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ oraz $x_2$ (czyli $\Delta \ge 0$), to trójmian kwadratowy można zapisać jako $a(x - x_1)(x - x_2)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do trzech postaci funkcji kwadratowej
  - label: Wyróżnik delta
    text: 'O liczbie rozwiązań rzeczywistych równania $ax^2 + bx + c = 0$ ($a \neq 0$) decyduje znak wyróżnika $\Delta = b^2 - 4ac$: dla $\Delta > 0$ istnieją dwa różne pierwiastki, dla $\Delta = 0$ jeden pierwiastek podwójny, a dla $\Delta < 0$ brak pierwiastków rzeczywistych.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Wzory skróconego mnożenia
    text: 'Kwadrat sumy $(u + v)^2 = u^2 + 2uv + v^2$ oraz kwadrat różnicy $(u - v)^2 = u^2 - 2uv + v^2$ pozwalają zapisać wyrażenia $u^2 + v^2$ oraz $(u - v)^2$ wyłącznie za pomocą sumy $u + v$ oraz iloczynu $uv$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wymnożenie postaci iloczynowej $a(x - x_1)(x - x_2)$ i porównanie jej z postacią ogólną $ax^2 + bx + c$ daje bezpośrednio wzory Viète''a. Dzięki wzorom skróconego mnożenia potrafimy potem obliczać całe wyrażenia z pierwiastków, nigdy nie wyznaczając samych pierwiastków.'
```

## Skąd biorą się wzory Viète'a? Wyprowadzenie krok po kroku

Sprawdźmy, czy odkryta przed chwilą własność działa dla każdego równania kwadratowego $ax^2 + bx + c = 0$ ($a \neq 0$), także wtedy, gdy współczynnik $a$ przy $x^2$ jest różny od jedynki.

```derivation
title: Wyprowadzenie wzorów Viète'a z postaci iloczynowej
intro: 'Zakładamy, że równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ oraz $x_2$ (czyli $\Delta \ge 0$; w przypadku $\Delta = 0$ oba pierwiastki są równe $x_0$).'
steps:
  - label: Krok 1 – Zrównanie postaci ogólnej i iloczynowej
    text: 'Ten sam trójmian kwadratowy zapisujemy na dwa sposoby – po lewej w postaci ogólnej, a po prawej w postaci iloczynowej.'
    eq: 'ax^2 + bx + c = a(x - x_1)(x - x_2)'
    op: 'Wymnażamy oba nawiasy $(x - x_1)$ i $(x - x_2)$ po prawej stronie'
    why: 'Chcemy doprowadzić prawą stronę do uporządkowanej postaci wielomianu drugiego stopnia, aby porównać współczynniki przy tych samych potęgach zmiennej $x$.'
  - label: Krok 2 – Rozwinięcie iloczynu nawiasów
    eq: 'ax^2 + bx + c = a\bigl(x^2 - x_2 x - x_1 x + x_1 x_2\bigr)'
    op: 'Wyłączamy czynnik $-x$ z dwóch środkowych składników w nawiasie'
    why: 'Dzięki wyłączeniu $-x$ w nawiasie jawnie pojawia się suma pierwiastków $(x_1 + x_2)$ jako współczynnik przy zmiennej $x$.'
  - label: Krok 3 – Pogrupowanie wyrazów przy zmiennej x
    eq: 'ax^2 + bx + c = a\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\bigr)'
    op: 'Mnożymy każdy składnik w nawiasie przez liczbę $a$'
    why: 'Otrzymujemy po prawej stronie pełny trójmian w postaci ogólnej, gotowy do bezpośredniego porównania z lewą stroną.'
  - label: Krok 4 – Porównanie współczynników obu wielomianów
    eq: 'ax^2 + bx + c = ax^2 - a(x_1 + x_2)x + a x_1 x_2'
    op: 'Przyrównujemy współczynniki przy pierwszej potędze $x$ oraz wyrazy wolne'
    why: 'Dwa wielomiany przyjmują równe wartości dla każdego $x \in \mathbb{R}$ wtedy i tylko wtedy, gdy mają identyczne współczynniki przy odpowiednich potęgach zmiennej $x$.'
  - label: Krok 5 – Związki między współczynnikami a pierwiastkami
    eq: '\begin{aligned} b &= -a(x_1 + x_2) \\ c &= a x_1 x_2 \end{aligned}'
    op: 'Dzielimy pierwsze równanie przez $-a$, a drugie przez $a$'
    why: 'Z założenia równania kwadratowego wiemy, że $a \neq 0$, więc dzielenie przez $a$ oraz przez $-a$ jest zawsze wykonalne.'
  - label: Krok 6 – Gotowe wzory Viète'a
    eq: '\begin{aligned} x_1 + x_2 &= -\frac{b}{a} \\ x_1 \cdot x_2 &= \frac{c}{a} \end{aligned}'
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

Przetestuj te przekształcenia na równaniu ze współczynnikiem wiodącym $a = 2$ (pamiętaj o dzieleniu przez $a$!).

```derivation
title: Obliczanie wyrażeń symetrycznych bez wyznaczania pierwiastków
intro: 'Dane jest równanie $2x^2 - 6x + 3 = 0$ o pierwiastkach $x_1$ i $x_2$. Oblicz wartości wyrażeń $x_1^2 + x_2^2$ oraz $\frac{x_1}{x_2} + \frac{x_2}{x_1}$.'
steps:
  - label: Krok 1 – Sprawdzenie istnienia pierwiastków rzeczywistych
    text: 'Odczytujemy współczynniki: $a = 2$, $b = -6$ oraz $c = 3$. Podstawiamy te współczynniki do wzoru na wyróżnik $\Delta$.'
    eq: '\Delta = (-6)^2 - 4 \cdot 2 \cdot 3'
    op: 'Obliczamy wartość wyróżnika $\Delta$'
    why: 'Znak wyróżnika rozstrzyga, czy równanie ma pierwiastki rzeczywiste i czy wolno zastosować wzory Viète''a.'
  - label: Krok 2 – Suma i iloczyn pierwiastków
    text: 'Otrzymujemy $\Delta = 36 - 24 = 12 > 0$, więc istnieją dwa różne pierwiastki rzeczywiste. Ponadto $c = 3 \neq 0$, więc żaden z pierwiastków nie jest zerem.'
    eq: '\begin{aligned} x_1 + x_2 &= -\frac{-6}{2} = 3 \\ x_1 \cdot x_2 &= \frac{3}{2} \end{aligned}'
    op: 'Zapisujemy sumę kwadratów $x_1^2 + x_2^2$ przez sumę i iloczyn pierwiastków'
    why: 'Tożsamość $(x_1 + x_2)^2 - 2x_1 x_2$ pozwala podstawić znane liczby $3$ i $\frac{3}{2}$ bez wyliczania samych pierwiastków.'
  - label: Krok 3 – Podstawienie do wzoru na sumę kwadratów
    eq: 'x_1^2 + x_2^2 = 3^2 - 2 \cdot \frac{3}{2}'
    op: 'Wykonujemy potęgowanie i mnożenie, dostając $9 - 3$'
    why: 'Dwójka przed ułamkiem skraca się z mianownikiem ułamka $\frac{3}{2}$, co daje prostą różnicę liczb całkowitych.'
  - label: Krok 4 – Wartość sumy kwadratów
    eq: 'x_1^2 + x_2^2 = 6'
    op: 'Sprowadzamy drugie wyrażenie $\frac{x_1}{x_2} + \frac{x_2}{x_1}$ do wspólnego mianownika $x_1 x_2$'
    why: 'Wspólny mianownik pozwala wykorzystać obliczoną przed chwilą sumę kwadratów $x_1^2 + x_2^2 = 6$ oraz iloczyn $x_1 x_2 = \frac{3}{2}$.'
  - label: Krok 5 – Przekształcenie drugiego wyrażenia
    eq: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{x_1^2 + x_2^2}{x_1 x_2}'
    op: 'Podstawiamy obliczoną sumę kwadratów $6$ do licznika oraz iloczyn $\frac{3}{2}$ do mianownika'
    why: 'Dzielenie przez ułamek $\frac{3}{2}$ zastępujemy mnożeniem przez jego odwrotność $\frac{2}{3}$.'
  - label: Krok 6 – Podstawienie wartości do ułamka
    eq: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = 6 \cdot \frac{2}{3}'
    op: 'Skracamy $6$ z mianownikiem $3$ i mnożymy wynik przez $2$'
    why: 'Otrzymujemy ostateczną wartość drugiego wyrażenia symetrycznego.'
  - label: Krok 7 – Wartość drugiego wyrażenia
    eq: '\frac{x_1}{x_2} + \frac{x_2}{x_1} = 4'
result: 'Mimo że oba pierwiastki równania $2x^2 - 6x + 3 = 0$ są niewymierne ($x_{1,2} = \frac{3 \pm \sqrt{3}}{2}$), otrzymaliśmy dokładne wartości całkowite: $x_1^2 + x_2^2 = 6$ oraz $\frac{x_1}{x_2} + \frac{x_2}{x_1} = 4$.'
```

## Jak rozpoznać znaki pierwiastków, zanim je w ogóle zobaczysz?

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

Jeżeli w treści zadania napisano „dwa pierwiastki” bez słowa „różne” (czyli dopuszczamy jeden pierwiastek podwójny $x_1 = x_2 \neq 0$), warunek na wyróżnik łagodnieje do $\Delta \ge 0$.

```derivation
title: Wyznaczanie parametru z warunku dwóch różnych pierwiastków dodatnich
intro: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki dodatnie.'
steps:
  - label: Krok 1 – Ustalenie układu warunków
    text: 'Współczynnik przy $x^2$ wynosi $a = 1 \neq 0$, więc równanie jest kwadratowe dla każdego $m \in \mathbb{R}$. Pozostałe współczynniki to $b = -(m + 2)$ oraz $c = m + 5$. Zapisujemy trzy wymagane warunki.'
    eq: '\Delta > 0 \quad \text{oraz} \quad x_1 \cdot x_2 > 0 \quad \text{oraz} \quad x_1 + x_2 > 0'
    op: 'Obliczamy wyróżnik $\Delta$ tego równania'
    why: 'Bez warunku $\Delta > 0$ z samych znaków sumy i iloczynu moglibyśmy dopuścić równanie niemające żadnych pierwiastków rzeczywistych.'
  - label: Krok 2 – Podstawienie do wzoru na deltę
    eq: '\Delta = \bigl(-(m + 2)\bigr)^2 - 4 \cdot 1 \cdot (m + 5)'
    op: 'Podnosimy $(m + 2)$ do kwadratu i wymnażamy $-4(m + 5)$'
    why: 'Kwadrat liczby przeciwnej daje $(m + 2)^2 = m^2 + 4m + 4$, a wymnożenie drugiego składnika daje $-4m - 20$.'
  - label: Krok 3 – Rozwinięcie wyróżnika
    eq: '\Delta = m^2 + 4m + 4 - 4m - 20'
    op: 'Redukujemy wyrazy podobne ($+4m - 4m = 0$) i zapisujemy warunek $\Delta > 0$'
    why: 'Po redukcji zostaje różnica kwadratów $m^2 - 16$, której miejsca zerowe odczytamy bez dalszych rachunków.'
  - label: Krok 4 – Rozwiązanie warunku na wyróżnik
    eq: 'm^2 - 16 > 0'
    note: 'Rozkład $(m - 4)(m + 4) > 0$ daje zbiór $m \in (-\infty;\; -4) \cup (4;\; +\infty)$.'
    op: 'Zapisujemy drugi warunek: dodatni iloczyn pierwiastków $\frac{c}{a} > 0$'
    why: 'Dodatni iloczyn pierwiastków wymusza, aby oba pierwiastki miały identyczny znak.'
  - label: Krok 5 – Warunek na iloczyn pierwiastków
    eq: 'm + 5 > 0'
    note: 'Z nierówności dostajemy przedział $m \in (-5;\; +\infty)$.'
    op: 'Zapisujemy trzeci warunek: dodatnia suma pierwiastków $-\frac{b}{a} > 0$'
    why: 'Dodatnia suma pierwiastków rozstrzyga, że wspólnym znakiem obu pierwiastków jest plus.'
  - label: Krok 6 – Warunek na sumę pierwiastków
    eq: 'm + 2 > 0'
    note: 'Z nierówności dostajemy przedział $m \in (-2;\; +\infty)$.'
    op: 'Wyznaczamy część wspólną wszystkich trzech otrzymanych zbiorów'
    why: 'Wszystkie trzy warunki muszą zachodzić jednocześnie (spójnik „oraz”), więc szukamy iloczynu zbiorów na osi liczbowej.'
  - label: Krok 7 – Część wspólna warunków
    eq: '\bigl((-\infty;\; -4) \cup (4;\; +\infty)\bigr) \cap (-5;\; +\infty) \cap (-2;\; +\infty) = (4;\; +\infty)'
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
steps:
  - label: Krok 1 – Kontrola istnienia pierwiastków rzeczywistych
    text: 'Dla równania $x^2 - 4x + 1 = 0$ mamy $a = 1$, $b = -4$ oraz $c = 1$. Obliczamy wyróżnik $\Delta$.'
    eq: '\Delta = (-4)^2 - 4 \cdot 1 \cdot 1'
    op: 'Wyznaczamy wartość wyróżnika oraz sumę i iloczyn pierwiastków'
    why: 'Wyróżnik wynosi $\Delta = 12 > 0$, co potwierdza istnienie dwóch różnych pierwiastków rzeczywistych.'
  - label: Krok 2 – Wartości ze wzorów Viète'a
    eq: '\begin{aligned} x_1 + x_2 &= 4 \\ x_1 \cdot x_2 &= 1 \end{aligned}'
    op: 'Przekształcamy $(x_1 - x_2)^2$ do postaci $(x_1 + x_2)^2 - 4x_1 x_2$ i podstawiamy wartości'
    why: 'Rozwinięcie kwadratu różnicy różni się od rozwinięcia kwadratu sumy dokładnie o $-4x_1 x_2$.'
  - label: Krok 3 – Obliczenie kwadratu różnicy
    eq: '(x_1 - x_2)^2 = 4^2 - 4 \cdot 1'
    note: 'Po wykonaniu odejmowania $16 - 4$ otrzymujemy $(x_1 - x_2)^2 = 12$.'
    op: 'Przekształcamy sumę sześcianów $x_1^3 + x_2^3$ za pomocą wzoru $(x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2)$'
    why: 'Z sześcianu sumy $(x_1 + x_2)^3$ odejmujemy środkowe składniki $3x_1 x_2(x_1 + x_2)$, aby została sama suma sześcianów.'
  - label: Krok 4 – Obliczenie sumy sześcianów
    eq: 'x_1^3 + x_2^3 = 4^3 - 3 \cdot 1 \cdot 4'
    note: 'Po obliczeniu różnicy $64 - 12$ otrzymujemy $x_1^3 + x_2^3 = 52$.'
result: 'Szukane wartości wynoszą $(x_1 - x_2)^2 = 12$ oraz $x_1^3 + x_2^3 = 52$.'
```

```reveal
title: Zadanie 2 – Parametr z warunkiem na sumę kwadratów (uwaga na deltę!)
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - (m + 1)x + m + 4 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1$ i $x_2$ spełniające warunek $x_1^2 + x_2^2 = 9$.'
hint: 'Zacznij od nierówności $\Delta > 0$, aby wyznaczyć zbiór dopuszczalnych wartości parametru $m$. Dopiero potem rozwiąż równanie z warunku $x_1^2 + x_2^2 = 9$ i sprawdź, które wyniki spełniają $\Delta > 0$!'
steps:
  - label: Krok 1 – Obliczenie wyróżnika delta
    text: 'Współczynniki równania wynoszą $a = 1$, $b = -(m + 1)$ oraz $c = m + 4$.'
    eq: '\Delta = \bigl(-(m + 1)\bigr)^2 - 4 \cdot 1 \cdot (m + 4)'
    op: 'Rozwijamy kwadrat $(m + 1)^2$ i wymnażamy $-4(m + 4)$'
    why: 'Otrzymujemy wyrażenie $m^2 + 2m + 1 - 4m - 16$, w którym następnie zredukujemy wyrazy podobne.'
  - label: Krok 2 – Rozwinięcie wyróżnika
    eq: '\Delta = m^2 + 2m + 1 - 4m - 16'
    op: 'Redukujemy wyrazy podobne i stawiamy warunek $\Delta > 0$'
    why: 'Zadanie wymaga istnienia dwóch różnych pierwiastków rzeczywistych, więc wyróżnik musi być ściśle dodatni.'
  - label: Krok 3 – Warunek na dopuszczalne wartości parametru
    eq: 'm^2 - 2m - 15 > 0'
    note: 'Rozkład $(m - 5)(m + 3) > 0$ daje dopuszczalny zbiór $m \in (-\infty;\; -3) \cup (5;\; +\infty)$.'
    op: 'Wyrażamy warunek $x_1^2 + x_2^2 = 9$ przez wzory Viète''a: $x_1 + x_2 = m + 1$ oraz $x_1 \cdot x_2 = m + 4$'
    why: 'Zastępujemy sumę kwadratów tożsamością $(x_1 + x_2)^2 - 2x_1 x_2 = 9$.'
  - label: Krok 4 – Równanie wynikające z warunku na sumę kwadratów
    eq: '(m + 1)^2 - 2(m + 4) = 9'
    op: 'Wymnażamy nawiasy, redukujemy wyrazy podobne ($+2m - 2m = 0$) i przenosimy $-7$ na prawą stronę'
    why: 'Z równania $m^2 + 2m + 1 - 2m - 8 = 9$ zostaje $m^2 - 7 = 9$, czyli równanie z samym kwadratem parametru $m$.'
  - label: Krok 5 – Równanie z kwadratem parametru m
    eq: 'm^2 = 16'
    op: 'Wyciągamy pierwiastek kwadratowy, pamiętając o dwóch rozwiązaniach ($-4$ oraz $4$)'
    why: 'Równanie $m^2 = 16$ spełniają dwie liczby przeciwne: zarówno $m = -4$, jak i $m = 4$.'
  - label: Krok 6 – Kandydaci na wartość parametru m
    eq: 'm = -4 \quad \text{lub} \quad m = 4'
    op: 'Konfrontujemy obu kandydatów z warunkiem $\Delta > 0$'
    why: 'Rozwiązania równania na sumę kwadratów mają sens tylko wtedy, gdy dla danego $m$ równanie wyjściowe w ogóle posiada dwa różne pierwiastki rzeczywiste.'
  - label: Krok 7 – Weryfikacja warunku delta większe od zera
    text: 'Liczba $m = -4$ należy do zbioru $(-\infty;\; -3)$ (daje $\Delta = 9 > 0$). Liczba $m = 4$ odpada, ponieważ dla $m = 4$ wyróżnik wynosi $\Delta = -7 < 0$ i równanie $x^2 - 5x + 8 = 0$ nie ma żadnych pierwiastków rzeczywistych.'
    eq: 'm = -4'
result: 'Jedyną wartością parametru spełniającą wszystkie warunki zadania jest $m = -4$.'
```

```reveal
title: Zadanie 3 – Dwa różne pierwiastki ujemne
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 + (m - 1)x + m + 2 = 0$ ma dwa różne pierwiastki ujemne.'
hint: 'Zapisz jednocześnie trzy warunki: $\Delta > 0$, $x_1 \cdot x_2 > 0$ (oba pierwiastki tego samego znaku) oraz $x_1 + x_2 < 0$ (oba ujemne), a następnie weź część wspólną otrzymanych przedziałów.'
steps:
  - label: Krok 1 – Obliczenie wyróżnika delta
    text: 'Współczynniki równania wynoszą $a = 1$, $b = m - 1$ oraz $c = m + 2$.'
    eq: '\Delta = (m - 1)^2 - 4(m + 2)'
    op: 'Rozwijamy $(m - 1)^2 = m^2 - 2m + 1$ oraz $-4(m + 2) = -4m - 8$ i redukujemy wyrazy podobne'
    why: 'Po redukcji wyrazów podobnych dostajemy trójmian kwadratowy $m^2 - 6m - 7$.'
  - label: Krok 2 – Uproszczony wzór na deltę
    eq: '\Delta = m^2 - 6m - 7'
    op: 'Rozkładamy trójmian $m^2 - 6m - 7$ na czynniki liniowe i zapisujemy nierówność $\Delta > 0$'
    why: 'Dla trójmianu $m^2 - 6m - 7$ szukamy dwóch liczb o sumie $6$ i iloczynie $-7$, czyli $7$ oraz $-1$, skąd otrzymujemy postać $(m - 7)(m + 1)$.'
  - label: Krok 3 – Wynik z warunku na deltę
    eq: '(m - 7)(m + 1) > 0'
    note: 'Z wykresu paraboli o ramionach skierowanych w górę odczytujemy $m \in (-\infty;\; -1) \cup (7;\; +\infty)$.'
    op: 'Zapisujemy warunek na dodatni iloczyn pierwiastków ($x_1 \cdot x_2 > 0$)'
    why: 'Iloczyn dwóch liczb ujemnych jest zawsze dodatni.'
  - label: Krok 4 – Warunek na iloczyn pierwiastków
    eq: 'm + 2 > 0'
    note: 'Otrzymujemy przedział $m \in (-2;\; +\infty)$.'
    op: 'Zapisujemy warunek na ujemną sumę pierwiastków ($x_1 + x_2 < 0$)'
    why: 'Pamiętamy o znaku minus we wzorze na sumę: $x_1 + x_2 = -(m - 1)$.'
  - label: Krok 5 – Warunek na sumę pierwiastków
    eq: '-(m - 1) < 0'
    op: 'Mnożymy obie strony nierówności przez $(-1)$ (ze zmianą znaku) i dodajemy $1$'
    why: 'Po zmianie znaku dostajemy $m - 1 > 0$, czyli warunek $m > 1$ (przedział $m \in (1;\; +\infty)$).'
  - label: Krok 6 – Rozwiązanie warunku na sumę
    eq: 'm > 1'
    op: 'Wyznaczamy część wspólną wszystkich trzech przedziałów'
    why: 'Wszystkie trzy warunki muszą zachodzić jednocześnie, aby istniały dwa różne pierwiastki i oba były ujemne.'
  - label: Krok 7 – Część wspólna warunków
    eq: '\bigl((-\infty;\; -1) \cup (7;\; +\infty)\bigr) \cap (-2;\; +\infty) \cap (1;\; +\infty) = (7;\; +\infty)'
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
- **Analiza znaków pierwiastków** opiera się na prostej zasadzie: znak iloczynu $x_1 \cdot x_2$ mówi, czy pierwiastki mają ten sam znak ($> 0$), czy różne znaki ($< 0$), a przy dodatnim iloczynie znak sumy $x_1 + x_2$ wskazuje, czy oba pierwiastki są dodatnie, czy ujemne.
- Znając sumę $S$ i iloczyn $P$ dwóch liczb, natychmiast zapisujesz równanie kwadratowe o tych pierwiastkach: $x^2 - Sx + P = 0$.
