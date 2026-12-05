---
title: "Nierówności kwadratowe z parametrem, wyróżnik i wzory Viète'a w badaniu znaków pierwiastków"
requirements: ["III.3", "III.5"]
minutes: 50
status: recenzja
goals:
  - wyznaczysz wszystkie wartości parametru, dla których nierówność stopnia co najwyżej drugiego zachodzi dla każdej liczby rzeczywistej, zawsze sprawdzając najpierw przypadek liniowy,
  - wyprowadzisz wzory Viète'a z porównania postaci ogólnej i iloczynowej trójmianu kwadratowego oraz uzasadnisz konieczność warunku nieujemności wyróżnika,
  - przełożysz warunki na znaki pierwiastków równania kwadratowego na układ nierówności względem parametru i wyznaczysz ich część wspólną,
  - przekształcisz symetryczne wyrażenia z pierwiastków na sumę i iloczyn pierwiastków, aby rozwiązać nierówność z parametrem bez wyznaczania samych pierwiastków.
keywords: [nierówność kwadratowa z parametrem, przypadek liniowy, wyróżnik delta, wzory Viète'a, znaki pierwiastków, wyrażenia symetryczne, część wspólna przedziałów]
---

## Dwa najczęstsze pytania z parametrem przy trójmianie kwadratowym

Gdy parametr $m$ wchodzi do współczynników trójmianu $a(m)x^2 + b(m)x + c(m)$, każda zmiana liczby $m$ przesuwa i rozciąga parabolę, a czasem wręcz ją „prostuje” w linię prostą. Na sprawdzianach i maturze rozszerzonej niemal każde zadanie z tej rodziny sprowadza się do jednego z dwóch pytań:

1. **Pytanie o stały znak:** *Dla jakich wartości parametru $m$ nierówność $mx^2 - 2mx + 4 > 0$ jest spełniona przez **każdą** liczbę rzeczywistą $x \in \mathbb{R}$?*
2. **Pytanie o znaki i własności pierwiastków:** *Dla jakich wartości parametru $m$ równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki **dodatnie**?*

Już w pierwszym pytaniu czai się pułapka, na której większość osób popełnia błąd przy pierwszym podejściu. Podstaw do nierówności $mx^2 - 2mx + 4 > 0$ liczbę $m = 0$: znikają oba wyrazy ze zmienną $x$ i zostaje $4 > 0$. Nierówność $4 > 0$ jest prawdziwa dla **każdego** $x \in \mathbb{R}$, chociaż przy $m = 0$ wykres lewej strony w ogóle nie jest parabolą, tylko poziomą prostą $y = 4$! W tej lekcji opanujesz bezbłędną procedurę dla obu typów zadań.

```recap
title: Zanim zaczniesz – odśwież fundamenty paraboli i zadań z parametrem
prompt: Rozwiń wybraną kartę, jeśli chcesz przypomnieć związek położenia paraboli z deltą, postacie funkcji kwadratowej albo zasady pracy z parametrem.
tabs:
  - label: Nierówności kwadratowe i przedziały
    text: 'Znak trójmianu kwadratowego odczytujesz ze szkicu paraboli: kierunek ramion wyznacza współczynnik $a$, a liczbę punktów wspólnych z osią $OX$ określa znak wyróżnika $\Delta = b^2 - 4ac$. W całej lekcji używamy zapisu $[a;\; b]$ jako równoważnego z $\langle a;\; b \rangle$ (przedział domknięty) oraz $(a;\; b)$ (przedział otwarty).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Otwórz lekcję o nierównościach kwadratowych
  - label: Ramiona i wierzchołek paraboli
    text: 'Gdy $a > 0$, parabola ma ramiona skierowane w górę i osiąga wartość najmniejszą w wierzchołku. Gdy $a < 0$, ramiona idą w dół i parabola osiąga wartość największą w wierzchołku.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Otwórz lekcję o własnościach paraboli
  - label: Trzy postacie trójmianu
    text: 'Trójmian $ax^2 + bx + c$ ($a \neq 0$) mający pierwiastki rzeczywiste $x_1, x_2$ ($\Delta \ge 0$) można zapisać w postaci iloczynowej $a(x - x_1)(x - x_2)$. Postać iloczynowa jest bezpośrednim punktem wyjścia do wyprowadzenia wzorów Viète''a.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Otwórz lekcję o trzech postaciach paraboli
  - label: Zasada pracy z parametrem
    text: 'Zanim użyjesz wzoru wymagającego niezerowego współczynnika (np. dzielenia albo wyróżnika $\Delta$), najpierw wyodrębnij i sprawdź osobno wartości parametru zerujące współczynnik wiodący.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-i-rownania-liniowe-z-parametrem
    linkLabel: Otwórz lekcję o nierównościach liniowych z parametrem
```

## Część A – Kiedy nierówność z parametrem przy x² zachodzi dla każdego x ∈ ℝ?

Zanim w ogóle napiszesz wzór na wyróżnik $\Delta$, zastosuj **pierwszą, żelazną zasadę** zadań z parametrem przy $x^2$:

```callout
kind: uwaga
title: Zawsze zaczynaj od sprawdzenia przypadku liniowego a(m) = 0!
text: |
  Uważnie czytaj polecenie zadania:
  - Jeśli w treści napisano po prostu **„nierówność $a(m)x^2 + b(m)x + c(m) > 0$”** (bez słowa „kwadratowa”), to przypadek **$a(m) = 0$ jest dopuszczalny** i **musisz go sprawdzić osobno** przez bezpośrednie podstawienie do nierówności! Jeśli po podstawieniu zniknie także wyraz z $x$ ($b(m) = 0$), oceniasz prawdziwość otrzymanego zdania liczbowego (np. $4 > 0$ jest prawdą dla każdego $x \in \mathbb{R}$); jeśli wyraz z $x$ pozostanie ($b(m) \neq 0$), otrzymana funkcja liniowa ma niezerowe nachylenie i zawsze przecina oś $OX$, więc nie spełnia nierówności dla każdego $x \in \mathbb{R}$. Dopiero w drugim przypadku zakładasz $a(m) \neq 0$ i stosujesz warunki dla paraboli. Na końcu bierzesz **sumę ($\cup$)** wyników obu rozłącznych przypadków.
  - Jeśli w treści wyraźnie napisano **„nierówność kwadratowa”**, to z definicji musi zachodzić **$a(m) \neq 0$** – przypadek liniowy jest wtedy wykluczony przez samo polecenie.
```

Gdy już rozważasz **przypadek kwadratowy** ($a(m) \neq 0$), pytanie *„czy nierówność zachodzi dla każdego $x \in \mathbb{R}$?”* ma bardzo przejrzyste tłumaczenie geometryczne: cała parabola $y = a(m)x^2 + b(m)x + c(m)$ musi leżeć po właściwej stronie osi $OX$! Zestaw wszystkich czterech wariantów wygląda następująco:

| Nierówność (dla $a \neq 0$) ma zachodzić dla każdego $x \in \mathbb{R}$ | Położenie paraboli względem osi $OX$ | Równoważny układ warunków (spójnik „i”, czyli $\cap$) |
| :--- | :--- | :--- |
| $ax^2 + bx + c > 0$ | cała parabola **ściśle nad** osią $OX$ (brak punktów wspólnych) | $a > 0 \;\text{ oraz }\; \Delta < 0$ |
| $ax^2 + bx + c \ge 0$ | cała parabola nad osią $OX$, może jej **dotknąć** w wierzchołku | $a > 0 \;\text{ oraz }\; \Delta \le 0$ |
| $ax^2 + bx + c < 0$ | cała parabola **ściśle pod** osią $OX$ (brak punktów wspólnych) | $a < 0 \;\text{ oraz }\; \Delta < 0$ |
| $ax^2 + bx + c \le 0$ | cała parabola pod osią $OX$, może jej **dotknąć** w wierzchołku | $a < 0 \;\text{ oraz }\; \Delta \le 0$ |

Sprawdź na żywo w scenie interaktywnej, jak przesuwanie pokrętła $m$ w nierówności $mx^2 - 2mx + 4 > 0$ obniża wierzchołek paraboli, aż dla $m = 4$ dotknie osi $OX$, a dla $m = 0$ zamieni całą parabolę w poziomą prostą $y = 4$.

```scene
model: matematyka/parabola-z-parametrem-viete
title: Czy cały wykres leży nad osią?
caption: 'Wykres lewej strony nierówności $mx^2 - 2mx + 4 > 0$. Różowe kawałki to te $x$, dla których nierówność NIE zachodzi. Przesuwaj $m$ – suwakiem albo po osi $m$ pod wykresem.'
height: 480
params: { rownanie: 'mx2-2mx+4', znak: '>', pasek: warunek, warunek: kazde-x, od: -3, do: 7, xmax: 5, ymax: 8 }
controls:
  - { id: m, label: Parametr m, type: slider, min: -3, max: 7, step: 0.5, value: 1 }
steps:
  - title: 'm = 1: parabola wisi nad osią'
    text: 'Nierówność $x^2 - 2x + 4 > 0$. Ramiona w górę, $\Delta = 4 - 16 < 0$ – parabola nigdzie nie schodzi do osi $x$. Nierówność zachodzi dla każdego $x$.'
    focus: wykres
    state: { m: 1 }
  - title: Wierzchołek opada
    text: 'Wierzchołek każdej z tych parabol leży w $x = 1$, na wysokości $4 - m$. Dla $m = 3$ to już tylko $1$ nad osią – ale wciąż nad nią.'
    state: { m: 3 }
  - title: 'm = 4: dotyka – i to wystarczy, żeby przegrać'
    text: 'Dla $m = 4$: $4x^2 - 8x + 4 = 4(x - 1)^2$. W $x = 1$ wartość wynosi $0$, a nierówność jest ostra ($> 0$). Jeden punkt psuje „każde $x$”, więc $\Delta = 0$ odpada.'
    focus: werdykt
    state: { m: 4 }
  - title: 'm = 5: przecina oś'
    text: 'Przy $\Delta > 0$ cały kawałek paraboli między miejscami zerowymi leży pod osią.'
    state: { m: 5 }
  - title: 'm = −1: ramiona w dół'
    text: 'Parabola z ramionami w dół zawsze w końcu spada pod oś – niezależnie od delty. Dlatego potrzebne jest $a > 0$.'
    state: { m: -1 }
  - title: 'm = 0: prosta y = 4'
    text: 'Znika $x^2$ i znika $x$ – zostaje $4 > 0$, prawda dla każdego $x$. Ten przypadek trzeba sprawdzić osobno, bo warunek $a > 0$ go nie obejmuje.'
    focus: wykres
    state: { m: 0 }
  - title: Odpowiedź na osi m
    text: 'Świeci zbiór $[0; 4)$: przypadek liniowy $m = 0$ i przedział $(0; 4)$ z warunków $a > 0$ oraz $\Delta < 0$. Zaraz to samo policzysz krok po kroku.'
    focus: os-parametru
    state: { m: 2 }
parts:
  - id: wykres
    name: Lewa strona nierówności
    text: 'Wykres $y = mx^2 - 2mx + 4$. Nierówność zachodzi dla każdego $x$, gdy cały wykres leży ściśle nad osią $x$ – wtedy świeci na zielono.'
  - id: delta
    name: Wyróżnik
    text: 'Gdy $\Delta < 0$ i ramiona idą w górę, parabola nie dotyka osi.'
  - id: werdykt
    name: Czy dla każdego x?
    text: 'TAK albo NIE – z powodem: kierunek ramion, punkt wspólny z osią albo przypadek liniowy.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Świecą te $m$, dla których nierówność zachodzi dla każdego $x$.'
```

Zapiszmy teraz dokładny, kompletny rachunek dla właśnie obejrzanej nierówności $mx^2 - 2mx + 4 > 0$. Zwróć uwagę na operacje na zbiorach: wewnątrz Przypadku 2 oba warunki muszą zachodzić **jednocześnie** (część wspólna $\cap$), a na końcu łączymy Przypadek 1 i Przypadek 2 spójnikiem **lub** (suma $\cup$).

```derivation
title: 'Przykład 1 – nierówność z parametrem spełniona dla każdego x ∈ ℝ'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których nierówność $mx^2 - 2mx + 4 > 0$ jest prawdziwa dla każdej liczby rzeczywistej $x \in \mathbb{R}$.'
idea: 'W poleceniu nie ma słowa „kwadratowa”, więc dzielimy rozwiązanie na dwa rozłączne przypadki: liniowy ($m = 0$) oraz kwadratowy ($m \neq 0$, gdzie wymagamy jednocześnie $a > 0$ i $\Delta < 0$). Na końcu sumujemy zbiory parametrów z obu przypadków.'
parts:
  - label: 'Przypadek 1: przypadek liniowy (m = 0)'
    task: '0 \cdot x^2 - 2 \cdot 0 \cdot x + 4 > 0'
    steps:
      - eq: '0 \cdot x^2 - 2 \cdot 0 \cdot x + 4 > 0'
        op: 'Upraszczamy lewą stronę nierówności po podstawieniu $m = 0$'
        why: 'Oba wyrazy zawierające zmienną $x$ są pomnożone przez $0$, więc znikają niezależnie od wartości $x$.'
      - eq: '4 > 0'
        op: 'Oceniamy prawdziwość otrzymanego zdania liczbowego'
        why: 'Nierówność $4 > 0$ nie zależy od $x$ i jest prawdziwa dla każdej liczby rzeczywistej $x \in \mathbb{R}$. Zatem $m = 0$ spełnia warunki zadania.'
    final: 'm \in \{0\}'
  - label: 'Przypadek 2: przypadek kwadratowy (m ≠ 0)'
    task: 'a = m > 0 \quad \text{oraz} \quad \Delta < 0'
    steps:
      - eq: 'a = m, \qquad b = -2m, \qquad c = 4'
        op: 'Zapisujemy pierwszy warunek: ramiona paraboli skierowane w górę ($a > 0$)'
        why: 'Gdyby ramiona szły w dół ($m < 0$), wartości trójmianu zawsze spadłyby poniżej osi $OX$ dla dużych $|x|$.'
      - eq: 'm > 0 \iff m \in (0;\; +\infty)'
        op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$ dla tych współczynników'
        why: 'Nierówność jest ostra ($> 0$), więc parabola nie może nawet dotknąć osi $OX$ – w punkcie styczności lewa strona wynosiłaby $0$, a $0 > 0$ to fałsz.'
      - eq: '\Delta = (-2m)^2 - 4 \cdot m \cdot 4 = 4m^2 - 16m'
        op: 'Podstawiamy wyrażenie $\Delta = 4m^2 - 16m$ do warunku $\Delta < 0$'
      - eq: '4m^2 - 16m < 0'
        op: 'Wyłączamy $4m$ przed nawias'
        why: 'Rozkład $4m(m - 4)$ natychmiast odsłania pierwiastki $m = 0$ oraz $m = 4$.'
      - eq: '4m(m - 4) < 0'
        op: 'Dzielimy obie strony przez dodatnią liczbę $4$ (znak $<$ bez zmian)'
      - eq: 'm(m - 4) < 0'
        op: 'Odczytujemy rozwiązanie ze szkicu paraboli o ramionach w górę i pierwiastkach $0$ oraz $4$'
        why: 'Iloczyn $m(m - 4)$ jest ujemny między pierwiastkami.'
      - eq: 'm \in (0;\; 4)'
        op: 'Wyznaczamy część wspólną warunków $a > 0$ oraz $\Delta < 0$'
        why: 'Oba warunki muszą zachodzić jednocześnie: $(0;\; +\infty) \cap (0;\; 4) = (0;\; 4)$.'
    final: 'm \in (0;\; 4)'
  - label: 'Połączenie Przypadku 1 i Przypadku 2 (suma zbiorów)'
    task: '\{0\} \cup (0;\; 4)'
    steps:
      - eq: 'm \in \{0\} \cup (0;\; 4)'
        op: 'Domykamy lewy kraniec przedziału liczbą $0$ z Przypadku 1'
        why: 'Przypadek $m = 0$ i przypadek $m \neq 0$ wzajemnie się wykluczają, więc łączymy ich wyniki sumą zbiorów ($\cup$).'
    final: 'm \in [0;\; 4)'
result: 'Nierówność $mx^2 - 2mx + 4 > 0$ zachodzi dla każdego $x \in \mathbb{R}$ wtedy i tylko wtedy, gdy $m \in [0;\; 4)$ – dokładnie tak, jak świeciła oś parametru w scenie interaktywnej.'
```

## Część B – Wzory Viète'a i badanie znaków pierwiastków

Przejdźmy teraz do drugiego wielkiego zastosowania parametru: badania, jakie znaki mają pierwiastki równania kwadratowego $ax^2 + bx + c = 0$ albo jakie nierówności spełniają wyrażenia typu $x_1^2 + x_2^2$. Obliczanie samych pierwiastków $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$ i $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$ prowadzi przy parametrze do uciążliwych nierówności z pierwiastkami kwadratowymi. Istnieje o wiele czystsza droga – **wzory Viète'a**.

```recap
title: Potrzebujesz odświeżyć postać iloczynową i kwadrat sumy?
prompt: Wyprowadzenie wzorów Viète'a opiera się na postaci iloczynowej trójmianu, a zadania ze znakami i sumą kwadratów pierwiastków wykorzystują wzory skróconego mnożenia.
tabs:
  - label: Postać iloczynowa trójmianu
    text: 'Jeśli równanie $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ i $x_2$ (co gwarantuje warunek $\Delta \ge 0$), to trójmian daje się zapisać jako $ax^2 + bx + c = a(x - x_1)(x - x_2)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Otwórz lekcję o trzech postaciach paraboli
  - label: Kwadrat sumy (x₁ + x₂)²
    text: 'Ze wzoru $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$ po odjęciu $2x_1 x_2$ od obu stron otrzymujemy niezwykle przydatną tożsamość $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

Wyprowadźmy wzory Viète'a od zera, bez jednego pominiętego przejścia rachunkowego.

```derivation
title: 'Wyprowadzenie wzorów Viète''a z postaci iloczynowej'
intro: 'Założenie: równanie kwadratowe $ax^2 + bx + c = 0$ ($a \neq 0$) ma pierwiastki rzeczywiste $x_1$ oraz $x_2$ (czyli $\Delta \ge 0$; przy $\Delta = 0$ przyjmujemy $x_1 = x_2 = x_0$).'
task: 'x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}'
idea: 'Ten sam trójmian kwadratowy zapisujemy równocześnie w postaci ogólnej i iloczynowej, wymnażamy postać iloczynową i porównujemy współczynniki przy odpowiednich potęgach zmiennej $x$.'
steps:
  - eq: 'ax^2 + bx + c = a(x - x_1)(x - x_2)'
    op: 'Wymnażamy nawias $(x - x_1)$ przez nawias $(x - x_2)$'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $x \cdot x = x^2$, $x \cdot (-x_2) = -x_2 x$, $(-x_1) \cdot x = -x_1 x$ oraz $(-x_1)(-x_2) = +x_1 x_2$.'
  - eq: 'ax^2 + bx + c = a\bigl(x^2 - x_2 x - x_1 x + x_1 x_2\bigr)'
    op: 'Wyłączamy $-x$ ze środkowych wyrazów $-x_2 x - x_1 x$'
    why: 'Z rozdzielności mnożenia względem dodawania mamy $-x_1 x - x_2 x = -(x_1 + x_2)x$. W nawiasie pojawia się szukana suma pierwiastków!'
  - eq: 'ax^2 + bx + c = a\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\bigr)'
    op: 'Mnożymy każdy składnik w nawiasie przez współczynnik $a$'
  - eq: 'ax^2 + bx + c = ax^2 - a(x_1 + x_2)x + a x_1 x_2'
    op: 'Porównujemy współczynniki przy $x$ oraz wyrazy wolne po obu stronach tożsamości'
    why: 'Dwa wielomiany przyjmują równe wartości dla każdej liczby $x \in \mathbb{R}$ wtedy i tylko wtedy, gdy mają identyczne współczynniki przy tych samych potęgach zmiennej $x$.'
  - eq: '\begin{aligned} b &= -a(x_1 + x_2) \\ c &= a x_1 x_2 \end{aligned}'
    op: 'Dzielimy pierwszą równość przez $-a$, a drugą przez $a$'
    why: 'Dzielenie jest dozwolone, ponieważ z założenia równanie jest kwadratowe, czyli $a \neq 0$ (a więc również $-a \neq 0$).'
final: 'x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}'
result: 'Dla każdego równania kwadratowego $ax^2 + bx + c = 0$ ($a \neq 0$) spełniającego warunek $\Delta \ge 0$ suma pierwiastków wynosi $-\frac{b}{a}$, a ich iloczyn wynosi $\frac{c}{a}$.'
```

```callout
kind: uwaga
title: Kontrprzykład – dlaczego bez warunku Δ ≥ 0 wzory Viète'a kłamią!
text: |
  Rozważ równanie kwadratowe:

  $$
  x^2 + x + 5 = 0
  $$

  Jego współczynniki to $a = 1$, $b = 1$, $c = 5$. Ilorazy $-\frac{b}{a} = -1$ oraz $\frac{c}{a} = 5$ istnieją jako liczby – więc gdyby ktoś bez sprawdzania delty uznał, że $x_1 + x_2 = -1$ i $x_1 x_2 = 5$, to po policzeniu sumy kwadratów pierwiastków otrzymałby absurd:

  $$
  x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (-1)^2 - 2 \cdot 5 = 1 - 10 = -9
  $$

  Suma kwadratów dwóch liczb rzeczywistych nigdy nie może być ujemna! Dlaczego doszło do sprzeczności? Ponieważ dla równania $x^2 + x + 5 = 0$ wyróżnik wynosi $\Delta = 1^2 - 4 \cdot 1 \cdot 5 = -19 < 0$ – **pierwiastki rzeczywiste w ogóle nie istnieją**! Dlatego warunek istnienia pierwiastków ($\Delta \ge 0$ lub $\Delta > 0$ dla dwóch różnych pierwiastków) jest absolutnie obowiązkowy.
```

Zanim zapiszemy warunki na znaki pierwiastków, zobacz, skąd się biorą – na równaniu z przykładu 2.

```scene
model: matematyka/parabola-z-parametrem-viete
title: Znaki pierwiastków widać na wykresie
caption: 'Parabola $y = x^2 - (m + 2)x + m + 5$. Pierwiastki leżą symetrycznie wokół osi paraboli, a parabola przecina oś $y$ na wysokości $c$ – z tych dwóch faktów odczytasz znaki pierwiastków, zanim je obliczysz. Parametr $m$ zmieniasz suwakiem albo przeciągając po osi $m$ pod wykresem.'
height: 480
params: { rownanie: 'x2-(m+2)x+m+5', viete: true, pasek: warunek, warunek: dodatnie, od: -8, do: 8, xmax: 9, ymax: 12 }
controls:
  - { id: m, label: Parametr m, type: slider, min: -8, max: 8, step: 0.5, value: 5 }
steps:
  - title: 'm = 5: dwa pierwiastki'
    text: 'Dla $m = 5$ równanie ma postać $x^2 - 7x + 10 = 0$, a jego pierwiastki to $2$ i $5$. Wyróżnik jest dodatni, więc parabola przecina oś $x$ w dwóch punktach.'
    focus: pierwiastki
    state: { m: 5 }
  - title: Iloczyn to wysokość w x = 0
    text: 'Przy $a = 1$ trójmian to $(x - x_1)(x - x_2)$, więc w $x = 0$ wychodzi $x_1 \cdot x_2 = 10$. Dodatnia wartość w zerze znaczy, że $0$ leży poza pasem między pierwiastkami – oba mają ten sam znak.'
    focus: wyraz-wolny
    state: { m: 5 }
  - title: Suma to dwa razy oś
    text: 'Pierwiastki leżą w tej samej odległości od osi paraboli $x = 3{,}5$, więc $x_1 + x_2 = 2 \cdot 3{,}5 = 7$. Oś stoi na prawo od zera, więc oba pierwiastki są dodatnie.'
    focus: os-symetrii
    state: { m: 5 }
  - title: 'm = −6: iloczyn ujemny'
    text: 'Teraz $x^2 + 4x - 1 = 0$ i w zerze parabola jest pod osią: $x_1 \cdot x_2 = -1$. Zero leży w pasie między pierwiastkami – jeden jest ujemny, drugi dodatni. Suma nic tu nie zmienia.'
    state: { m: -6 }
  - title: 'm = 4: tylko jeden pierwiastek'
    text: 'Dla $m = 4$ równanie to $(x - 3)^2 = 0$: wierzchołek dotyka osi, $\Delta = 0$. Pierwiastek jest dodatni, ale nie ma dwóch różnych – dlatego warunek to $\Delta > 0$, a nie $\Delta \ge 0$.'
    focus: werdykt
    state: { m: 4 }
  - title: Trzy warunki naraz
    text: 'Na osi $m$ świecą te wartości, dla których zachodzą jednocześnie $\Delta > 0$, $x_1 x_2 > 0$ i $x_1 + x_2 > 0$. Przeciągnij $m$ przez $-5$, $-4$ i $4$ i zobacz, który warunek zmienia się w każdym z tych miejsc.'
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

Gdy pierwiastki $x_1$ i $x_2$ istnieją ($\Delta > 0$ dla dwóch **różnych** pierwiastków, albo $\Delta \ge 0$, gdy dopuszczamy pierwiastek podwójny), ich znaki możemy jednoznacznie rozstrzygnąć wyłącznie ze znaków ich iloczynu i sumy:

| Wymaganie dla dwóch **różnych** pierwiastków $x_1, x_2$ | Układ warunków (wszystkie naraz – część wspólna $\cap$) | Dlaczego te warunki są dokładne i wystarczające? |
| :--- | :--- | :--- |
| **Oba dodatnie** ($x_1 > 0$ i $x_2 > 0$) | $a \neq 0,\quad \Delta > 0,\quad x_1 x_2 > 0,\quad x_1 + x_2 > 0$ | Iloczyn dodatni gwarantuje **ten sam znak** obu liczb (obie $+$ albo obie $-$); dodatnia suma wyklucza parę liczb ujemnych. |
| **Oba ujemne** ($x_1 < 0$ i $x_2 < 0$) | $a \neq 0,\quad \Delta > 0,\quad x_1 x_2 > 0,\quad x_1 + x_2 < 0$ | Iloczyn dodatni gwarantuje **ten sam znak** obu liczb; ujemna suma wyklucza parę liczb dodatnich. |
| **Różnych znaków** ($x_1 < 0 < x_2$) | $a \neq 0,\quad \Delta > 0,\quad x_1 x_2 < 0$ | Iloczyn ujemny zachodzi wtedy i tylko wtedy, gdy dokładnie jedna liczba jest dodatnia, a druga ujemna. Znak sumy $x_1 + x_2$ może być wtedy dowolny! |

```callout
kind: ciekawostka
title: Dlaczego przy pierwiastkach różnych znaków nie stawiamy warunku na sumę – i co dzieje się z deltą?
text: |
  1. **Dlaczego suma $x_1 + x_2$ może mieć dowolny znak?** Porównaj dwie pary pierwiastków różnych znaków: dla $x_1 = -5, x_2 = 2$ suma wynosi $-3 < 0$, dla $x_1 = -2, x_2 = 5$ suma wynosi $+3 > 0$, zaś dla $x_1 = -3, x_2 = 3$ suma wynosi $0$. W każdym z tych trzech przypadków pierwiastki mają przeciwne znaki!
  2. **Dlaczego samo $x_1 x_2 < 0$ wymusza $\Delta > 0$?** Ponieważ $x_1 x_2 = \frac{c}{a} < 0$ oznacza, że liczby $a$ i $c$ mają przeciwne znaki, czyli $a \cdot c < 0$. Wtedy $-4ac > 0$, a ponieważ $b^2 \ge 0$, otrzymujemy automatycznie $\Delta = b^2 - 4ac > 0$! Zapisanie $\Delta > 0$ w układzie warunków nadal jest świetnym nawykiem, bo chroni przed przeoczeniem w pozostałych przypadkach (np. gdy w treści mowa o „dwóch pierwiastkach dodatnich” bez słowa „różne”, wtedy warunek na wyróżnik ma postać $\Delta \ge 0$).
```

Prześledź teraz dwa pełne przykłady maturalne ze wzorami Viète'a. W pierwszym wyznaczymy parametr dla dwóch różnych pierwiastków dodatnich, a w drugim połączymy wzory Viète'a z nierównością $x_1^2 + x_2^2 > 10$.

```derivation
title: 'Przykład 2 – kiedy równanie ma dwa różne pierwiastki dodatnie?'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki dodatnie.'
idea: 'Współczynnik przy $x^2$ wynosi $a = 1 \neq 0$, więc równanie jest zawsze kwadratowe. Zapisujemy układ trzech jednoczesnych warunków: $\Delta > 0$, $x_1 \cdot x_2 > 0$ oraz $x_1 + x_2 > 0$, rozwiązujemy każdą nierówność osobno i bierzemy część wspólną trzech otrzymanych zbiorów.'
parts:
  - label: 'Warunek 1: dwa różne pierwiastki rzeczywiste (Δ > 0)'
    task: '\Delta = \bigl(-(m + 2)\bigr)^2 - 4 \cdot 1 \cdot (m + 5) > 0'
    steps:
      - eq: '\bigl(-(m + 2)\bigr)^2 - 4 \cdot 1 \cdot (m + 5) > 0'
        op: 'Opuszczamy znak minus pod kwadratem i zbędne mnożenie przez $1$'
        why: 'Kwadrat liczby przeciwnej daje ten sam wynik: $[-(m + 2)]^2 = (m + 2)^2$.'
      - eq: '(m + 2)^2 - 4(m + 5) > 0'
        op: 'Rozwijamy kwadrat sumy $(m + 2)^2 = m^2 + 4m + 4$ i wymnażamy $-4(m + 5) = -4m - 20$'
        why: 'Pamiętamy o podwojonym iloczynie $2 \cdot m \cdot 2 = 4m$ oraz o pomnożeniu przez $-4$ obu wyrazów w nawiasie $(m + 5)$.'
      - eq: 'm^2 + 4m + 4 - 4m - 20 > 0'
        op: 'Redukujemy wyrazy podobne ($4m - 4m = 0$ oraz $4 - 20 = -16$)'
      - eq: 'm^2 - 16 > 0'
        op: 'Rozkładamy lewą stronę ze wzoru na różnicę kwadratów'
      - eq: '(m - 4)(m + 4) > 0'
        op: 'Odczytujemy wynik z paraboli o ramionach w górę i pierwiastkach $-4$ oraz $4$'
    final: 'm \in (-\infty;\; -4) \cup (4;\; +\infty)'
  - label: 'Warunek 2: ten sam znak obu pierwiastków (x₁ · x₂ > 0)'
    task: 'x_1 \cdot x_2 = \frac{c}{a} = \frac{m + 5}{1} > 0'
    steps:
      - eq: 'm + 5 > 0'
        op: 'Odejmujemy $5$ od obu stron nierówności'
      - eq: 'm > -5'
        op: 'Zapisujemy zbiór rozwiązań w postaci przedziału'
    final: 'm \in (-5;\; +\infty)'
  - label: 'Warunek 3: oba pierwiastki dodatnie (x₁ + x₂ > 0)'
    task: 'x_1 + x_2 = -\frac{b}{a} = -\frac{-(m + 2)}{1} > 0'
    steps:
      - eq: '-\frac{-(m + 2)}{1} > 0'
        op: 'Upraszczamy podwójny minus ($-[-(m + 2)] = m + 2$)'
        why: 'Zwróć uwagę na dwa minusy: jeden pochodzi ze wzoru Viète''a ($-\frac{b}{a}$), a drugi ze współczynnika $b = -(m + 2)$.'
      - eq: 'm + 2 > 0'
        op: 'Odejmujemy $2$ od obu stron nierówności'
      - eq: 'm > -2'
        op: 'Zapisujemy zbiór rozwiązań w postaci przedziału'
    final: 'm \in (-2;\; +\infty)'
  - label: 'Część wspólna wszystkich trzech warunków'
    task: '\begin{gathered} \bigl((-\infty;\; -4) \cup (4;\; +\infty)\bigr) \\ \cap (-5;\; +\infty) \cap (-2;\; +\infty) \end{gathered}'
    steps:
      - eq: '(-5;\; +\infty) \cap (-2;\; +\infty) = (-2;\; +\infty)'
        op: 'Najpierw znajdujemy część wspólną dwóch półprostych (warunki 2 i 3)'
        why: 'Liczba większa od $-2$ jest automatycznie większa od $-5$, więc częścią wspólną jest bardziej wymagający warunek $m > -2$.'
      - eq: '\bigl((-\infty;\; -4) \cup (4;\; +\infty)\bigr) \cap (-2;\; +\infty)'
        op: 'Przecinamy otrzymaną półprostą $(-2;\; +\infty)$ ze zbiorem z Warunku 1'
        why: 'Przedział $(-\infty;\; -4)$ leży w całości na lewo od $-2$, więc nie ma żadnego punktu wspólnego z $(-2;\; +\infty)$. Cały przedział $(4;\; +\infty)$ leży na prawo od $-2$, więc w całości wpada do części wspólnej.'
    final: 'm \in (4;\; +\infty)'
result: 'Szybkie sprawdzenie dla $m = 5 \in (4;\; +\infty)$: równanie $x^2 - 7x + 10 = 0$ ma postać $(x - 2)(x - 5) = 0$, czyli dwa różne pierwiastki dodatnie $2$ i $5$. Dla $m = 4$ dostajemy $(x - 3)^2 = 0$ (tylko jeden pierwiastek podwójny), więc $4$ słusznie wypada ze zbioru.'
```

W kolejnym przykładzie oba warunki dadzą sumy półprostych na osi parametru $m$, a jedna z par krańców będzie liczbą niewymierną z pierwiastkiem. Jeśli chcesz upewnić się, jak bezbłędnie wyznaczać część wspólną przedziałów na osi liczbowej, zajrzyj do krótkiego przypomnienia poniżej.

```recap
title: Przypomnienie – część wspólna przedziałów na osi liczbowej
prompt: W zadaniach z parametrem warunki łączone spójnikiem „i” zawsze kończą się wyznaczeniem części wspólnej przedziałów.
tabs:
  - label: Część wspólna (iloczyn zbiorów)
    text: 'Do części wspólnej $A \cap B$ należą wyłącznie te liczby, które leżą **jednocześnie** w zbiorze $A$ i w zbiorze $B$. Gdy krańce zawierają pierwiastki (np. $\sqrt{57}$), oszacuj wartość pierwiastka między kolejnymi liczbami całkowitymi ($7 < \sqrt{57} < 8$), aby bezbłędnie ustawić wszystkie krańce w kolejności na osi.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Otwórz lekcję o działaniach na przedziałach
  - label: Przedziały otwarte i domknięte
    text: 'Kraniec należy do części wspólnej $A \cap B$ tylko wtedy, gdy należy do **obu** zbiorów naraz. Jeśli w jednym przedziale kraniec jest otwarty (nawias okrągły), w części wspólnej też pozostaje otwarty.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Otwórz lekcję o przedziałach na osi liczbowej
```

```derivation
title: 'Przykład 3 – wyrażenie symetryczne x₁² + x₂² > 10 z parametrem'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 - 2mx + m + 2 = 0$ ma dwa różne pierwiastki rzeczywiste spełniające warunek $x_1^2 + x_2^2 > 10$.'
idea: 'Współczynnik wiodący wynosi $a = 1 \neq 0$. Stawiamy dwa jednoczesne warunki: $\Delta > 0$ (istnienie dwóch różnych pierwiastków rzeczywistych) oraz $(x_1 + x_2)^2 - 2x_1 x_2 > 10$ (ze wzorów Viète''a). Na końcu wyznaczamy część wspólną obu zbiorów, dokładnie porównując krańce na osi $m$.'
parts:
  - label: 'Warunek 1: dwa różne pierwiastki rzeczywiste (Δ > 0)'
    task: '\Delta = (-2m)^2 - 4 \cdot 1 \cdot (m + 2) > 0'
    steps:
      - eq: '(-2m)^2 - 4 \cdot 1 \cdot (m + 2) > 0'
        op: 'Podnosimy $(-2m)$ do kwadratu ($4m^2$) i wymnażamy $-4(m + 2) = -4m - 8$'
        why: 'Pamiętamy o znaku przy drugim wyrazie nawiasu: $-4 \cdot 2 = -8$.'
      - eq: '4m^2 - 4m - 8 > 0'
        op: 'Dzielimy obie strony przez dodatnią liczbę $4$ (znak $>$ bez zmian)'
        why: 'Upraszczamy współczynniki do najprostszej postaci całkowitej.'
      - eq: 'm^2 - m - 2 > 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Wyróżnik trójmianu zmiennej $m$ wynosi $\Delta_m = (-1)^2 - 4 \cdot 1 \cdot (-2) = 1 + 8 = 9$, więc pierwiastki to $m_1 = \frac{1 - 3}{2} = -1$ oraz $m_2 = \frac{1 + 3}{2} = 2$.'
      - eq: '(m + 1)(m - 2) > 0'
        op: 'Odczytujemy zbiór z paraboli o ramionach w górę'
    final: 'm \in (-\infty;\; -1) \cup (2;\; +\infty)'
  - label: 'Warunek 2: nierówność x₁² + x₂² > 10 ze wzorów Viète''a'
    task: '(x_1 + x_2)^2 - 2x_1 x_2 > 10'
    steps:
      - eq: 'x_1 + x_2 = -\frac{-2m}{1} = 2m, \qquad x_1 \cdot x_2 = \frac{m + 2}{1} = m + 2'
        op: 'Podstawiamy sumę i iloczyn pierwiastków do tożsamości $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$'
        why: 'To przekształcenie jest równoważne, ponieważ $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$, więc odjęcie $2x_1 x_2$ zostawia dokładnie $x_1^2 + x_2^2$.'
      - eq: '(2m)^2 - 2(m + 2) > 10'
        op: 'Podnosimy $2m$ do kwadratu ($4m^2$) i wymnażamy $-2(m + 2) = -2m - 4$'
      - eq: '4m^2 - 2m - 4 > 10'
        op: 'Odejmujemy $10$ od obu stron, aby otrzymać zero po prawej stronie'
      - eq: '4m^2 - 2m - 14 > 0'
        op: 'Dzielimy obie strony przez dodatnią liczbę $2$ (znak $>$ bez zmian)'
      - eq: '2m^2 - m - 7 > 0'
        op: 'Obliczamy wyróżnik $\Delta_m$ i pierwiastki trójmianu $2m^2 - m - 7$'
        why: 'Mamy $\Delta_m = (-1)^2 - 4 \cdot 2 \cdot (-7) = 1 + 56 = 57 > 0$, więc $m_1 = \frac{1 - \sqrt{57}}{4}$ oraz $m_2 = \frac{1 + \sqrt{57}}{4}$.'
      - eq: 'm_1 = \frac{1 - \sqrt{57}}{4}, \qquad m_2 = \frac{1 + \sqrt{57}}{4}'
        op: 'Odczytujemy rozwiązanie nierówności z paraboli o ramionach w górę ($a_m = 2 > 0$)'
    final: '\begin{gathered} m \in \left(-\infty;\; \frac{1 - \sqrt{57}}{4}\right) \\ \cup \left(\frac{1 + \sqrt{57}}{4};\; +\infty\right) \end{gathered}'
  - label: 'Porównanie krańców i część wspólna obu warunków'
    task: '\begin{gathered} \bigl((-\infty;\; -1) \cup (2;\; +\infty)\bigr) \\ \cap \left(\left(-\infty;\; \frac{1 - \sqrt{57}}{4}\right) \cup \left(\frac{1 + \sqrt{57}}{4};\; +\infty\right)\right) \end{gathered}'
    steps:
      - eq: '49 < 57 < 64 \implies 7 < \sqrt{57} < 8'
        op: 'Mnożymy przez $-1$ (odwracamy znaki), dodajemy $1$ i dzielimy przez $4$, aby oszacować lewy kraniec'
        why: 'Z nierówności $7 < \sqrt{57} < 8$ po pomnożeniu przez $-1$ dostajemy $-8 < -\sqrt{57} < -7$, co pozwala porównać $\frac{1 - \sqrt{57}}{4}$ z liczbą $-1$.'
      - eq: '\begin{gathered} -8 < -\sqrt{57} < -7 \implies -7 < 1 - \sqrt{57} < -6 \\ \implies -1{,}75 < \frac{1 - \sqrt{57}}{4} < -1{,}5 < -1 \end{gathered}'
        op: 'Dodajemy $1$ do $7 < \sqrt{57} < 8$ i dzielimy przez $4$, aby oszacować prawy kraniec'
        why: 'Skoro $\frac{1 - \sqrt{57}}{4} < -1$, to cała półprosta $\left(-\infty;\; \frac{1 - \sqrt{57}}{4}\right)$ mieści się wewnątrz $(-\infty;\; -1)$.'
      - eq: '\begin{gathered} 8 < 1 + \sqrt{57} < 9 \\ \implies 2 < \frac{1 + \sqrt{57}}{4} < 2{,}25 \end{gathered}'
        op: 'Wyznaczamy część wspólną obu zbiorów na osi parametru $m$'
        why: 'Skoro $\frac{1 + \sqrt{57}}{4} > 2$, to cała półprosta $\left(\frac{1 + \sqrt{57}}{4};\; +\infty\right)$ mieści się wewnątrz $(2;\; +\infty)$. Węższe półproste wyznaczają część wspólną.'
    final: '\begin{gathered} m \in \left(-\infty;\; \frac{1 - \sqrt{57}}{4}\right) \\ \cup \left(\frac{1 + \sqrt{57}}{4};\; +\infty\right) \end{gathered}'
result: 'Sprawdź liczbę testową z wnętrza przedziału $(2;\; m_2)$, np. $m = 2{,}1$: równanie ma wtedy $\Delta > 0$, ale $x_1^2 + x_2^2 = (4{,}2)^2 - 2(4{,}1) = 17{,}64 - 8{,}2 = 9{,}44 < 10$ (odpada). Dla $m = 2{,}5 > m_2$ mamy $\Delta = 7 > 0$ oraz $x_1^2 + x_2^2 = 25 - 9 = 16 > 10$ (spełnia oba warunki).'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce – pierwsze utrwala nierówność nieostrą dla każdego $x \in \mathbb{R}$ z przypadkiem liniowym, drugie utrwala dwa różne pierwiastki ujemne, a trzecie łączy wzory Viète'a z [nierównością wymierną](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wymierne-i-pulapka-mianownika) z wcześniejszej lekcji!

```reveal
title: 'Zadanie 1 – nierówność nieostra dla każdego x ∈ ℝ'
prompt: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których nierówność $(m - 2)x^2 - 2(m - 2)x + 3 \ge 0$ jest spełniona dla każdego $x \in \mathbb{R}$.'
hint: 'Najpierw sprawdź przypadek liniowy $m - 2 = 0$, czyli $m = 2$! W przypadku kwadratowym ($m \neq 2$) zwróć uwagę na nieostry znak $\ge 0$: parabola może dotknąć osi $OX$, więc wymagasz $a > 0$ oraz $\Delta \le 0$.'
idea: 'Rozbijamy zadanie na przypadek liniowy $m = 2$ oraz kwadratowy $m \neq 2$ z układem warunków $m - 2 > 0$ i $\Delta \le 0$, a na końcu sumujemy wyniki obu przypadków.'
parts:
  - label: 'Przypadek 1: przypadek liniowy (m − 2 = 0, czyli m = 2)'
    task: '0 \cdot x^2 - 2 \cdot 0 \cdot x + 3 \ge 0'
    steps:
      - eq: '0 \cdot x^2 - 2 \cdot 0 \cdot x + 3 \ge 0'
        op: 'Upraszczamy lewą stronę nierówności'
      - eq: '3 \ge 0'
        op: 'Oceniamy prawdziwość zdania liczbowego dla $x \in \mathbb{R}$'
        why: 'Liczba $3$ jest większa od zera niezależnie od $x$, więc $m = 2$ spełnia warunki zadania – zapisujemy tę wartość, aby nie zgubić jej przy sumowaniu przypadków.'
    final: 'm \in \{2\}'
  - label: 'Przypadek 2: przypadek kwadratowy (m ≠ 2)'
    task: 'a = m - 2 > 0 \quad \text{oraz} \quad \Delta \le 0'
    steps:
      - eq: 'm - 2 > 0 \iff m > 2 \iff m \in (2;\; +\infty)'
        op: 'Obliczamy wyróżnik $\Delta$ dla $a = m - 2$, $b = -2(m - 2)$, $c = 3$'
      - eq: '\Delta = \bigl(-2(m - 2)\bigr)^2 - 4(m - 2) \cdot 3'
        op: 'Podnosimy $-2(m - 2)$ do kwadratu i wykonujemy mnożenie $4 \cdot 3$'
      - eq: '\Delta = 4(m - 2)^2 - 12(m - 2)'
        op: 'Wyłączamy wspólny czynnik $4(m - 2)$ przed nawias'
        why: 'Zamiast rozwijać wszystko i potem znów liczyć wyróżnik zmiennej $m$, wyłączenie $4(m - 2)$ przed nawias od razu daje postać iloczynową.'
      - eq: '\Delta = 4(m - 2)\bigl[(m - 2) - 3\bigr] = 4(m - 2)(m - 5)'
        op: 'Podstawiamy wyrażenie $\Delta$ do warunku $\Delta \le 0$ i dzielimy przez dodatnią liczbę $4$'
      - eq: '(m - 2)(m - 5) \le 0'
        op: 'Odczytujemy rozwiązanie ze szkicu paraboli o ramionach w górę'
      - eq: 'm \in [2;\; 5]'
        op: 'Wyznaczamy część wspólną warunków $m \in (2;\; +\infty)$ oraz $m \in [2;\; 5]$'
        why: 'Oba warunki muszą zachodzić jednocześnie, a w Przypadku 2 obowiązuje $m > 2$, więc lewy kraniec $2$ zostaje otwarty: $(2;\; 5]$.'
    final: 'm \in (2;\; 5]'
  - label: 'Suma obu przypadków'
    task: '\{2\} \cup (2;\; 5]'
    steps:
      - eq: 'm \in \{2\} \cup (2;\; 5]'
        op: 'Dołączamy $m = 2$ z Przypadku 1'
    final: 'm \in [2;\; 5]'
result: 'Sprawdzenie krańca $m = 5$: dostajemy $3x^2 - 6x + 3 = 3(x - 1)^2 \ge 0$, co jest prawdą dla każdego $x \in \mathbb{R}$. Dla $m = 2$ zostaje $3 \ge 0$.'
```

```reveal
title: 'Zadanie 2 – dwa różne pierwiastki ujemne'
prompt: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 + (m - 1)x + m + 2 = 0$ ma dwa różne pierwiastki ujemne.'
hint: 'Współczynnik $a = 1 \neq 0$, więc równanie jest zawsze kwadratowe. Zapisz trzy jednoczesne warunki: $\Delta > 0$, $x_1 \cdot x_2 > 0$ (ten sam znak) oraz $x_1 + x_2 < 0$ (oba ujemne) i weź część wspólną.'
idea: 'Rozwiązujemy kolejno trzy nierówności z układu warunków na dwa różne pierwiastki ujemne i wyznaczamy część wspólną trzech otrzymanych zbiorów na osi parametru $m$.'
parts:
  - label: 'Warunek 1: Δ > 0'
    task: '(m - 1)^2 - 4 \cdot 1 \cdot (m + 2) > 0'
    steps:
      - eq: '(m - 1)^2 - 4(m + 2) > 0'
        op: 'Rozwijamy kwadrat różnicy i wymnażamy $-4(m + 2)$'
      - eq: 'm^2 - 2m + 1 - 4m - 8 > 0'
        op: 'Redukujemy wyrazy podobne ($-2m - 4m = -6m$ oraz $1 - 8 = -7$)'
      - eq: 'm^2 - 6m - 7 > 0'
        op: 'Rozkładamy trójmian na czynniki: pierwiastki to $-1$ oraz $7$'
        why: 'Sprawdź: $(m - 7)(m + 1) = m^2 + m - 7m - 7 = m^2 - 6m - 7$.'
      - eq: '(m - 7)(m + 1) > 0'
        op: 'Odczytujemy rozwiązanie z paraboli o ramionach w górę'
    final: 'm \in (-\infty;\; -1) \cup (7;\; +\infty)'
  - label: 'Warunek 2: x₁ · x₂ > 0'
    task: '\frac{m + 2}{1} > 0'
    steps:
      - eq: 'm + 2 > 0'
        op: 'Odejmujemy $2$ od obu stron nierówności'
      - eq: 'm > -2'
        op: 'Zapisujemy zbiór rozwiązań w postaci przedziału'
    final: 'm \in (-2;\; +\infty)'
  - label: 'Warunek 3: x₁ + x₂ < 0'
    task: '-\frac{m - 1}{1} < 0'
    steps:
      - eq: '-(m - 1) < 0'
        op: 'Opuszczamy nawias ze zmianą znaków (lub mnożymy obie strony przez $-1$)'
        why: 'Znak minus przed nawiasem zmienia znaki obu wyrazów: $-(m - 1) = -m + 1$.'
      - eq: '-m + 1 < 0'
        op: 'Dodajemy $m$ do obu stron nierówności'
      - eq: '1 < m \iff m > 1'
        op: 'Zapisujemy zbiór rozwiązań w postaci przedziału'
    final: 'm \in (1;\; +\infty)'
  - label: 'Część wspólna wszystkich trzech warunków'
    task: '\bigl((-\infty;\; -1) \cup (7;\; +\infty)\bigr) \cap (-2;\; +\infty) \cap (1;\; +\infty)'
    steps:
      - eq: '(-2;\; +\infty) \cap (1;\; +\infty) = (1;\; +\infty)'
        op: 'Przecinamy półprostą $(1;\; +\infty)$ ze zbiorem z Warunku 1'
        why: 'Każda liczba większa od $1$ jest automatycznie większa od $-2$.'
      - eq: '\bigl((-\infty;\; -1) \cup (7;\; +\infty)\bigr) \cap (1;\; +\infty)'
        op: 'Odrzucamy przedział $(-\infty;\; -1)$, ponieważ nie ma punktów wspólnych z $(1;\; +\infty)$'
    final: 'm \in (7;\; +\infty)'
result: 'Sprawdzenie dla $m = 8 \in (7;\; +\infty)$: równanie $x^2 + 7x + 10 = (x + 2)(x + 5) = 0$ ma dwa różne pierwiastki ujemne $-5$ oraz $-2$. Dla $m = 7$ dostajemy $(x + 3)^2 = 0$ (jeden pierwiastek podwójny), więc $7$ słusznie wypada ze zbioru.'
```

```reveal
title: 'Zadanie 3 – pierwiastki różnych znaków i suma odwrotności'
prompt: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 - (m + 1)x + m - 2 = 0$ ma dwa pierwiastki rzeczywiste różnych znaków spełniające warunek $\frac{1}{x_1} + \frac{1}{x_2} > -1$.'
hint: 'Zacznij od warunków na pierwiastki różnych znaków ($\Delta > 0$ i $x_1 x_2 < 0$ – to od razu gwarantuje też $x_1 \neq 0$ i $x_2 \neq 0$, więc ułamki $\frac{1}{x_1}$ i $\frac{1}{x_2}$ istnieją!). Potem zamień $\frac{1}{x_1} + \frac{1}{x_2}$ na $\frac{x_1 + x_2}{x_1 x_2}$ i rozwiąż nierówność wymierną bez mnożenia przez mianownik o nieznanym znaku!'
idea: 'Zapisujemy warunki na pierwiastki przeciwnych znaków, sprowadzamy sumę odwrotności do wspólnego mianownika $x_1 x_2$, rozwiązujemy powstałą nierówność wymierną i bierzemy część wspólną wszystkich warunków.'
parts:
  - label: 'Warunki 1 i 2: istnienie pierwiastków różnych znaków'
    task: '\Delta > 0 \quad \text{oraz} \quad x_1 \cdot x_2 < 0'
    steps:
      - eq: '\Delta = (m + 1)^2 - 4(m - 2) = m^2 + 2m + 1 - 4m + 8'
        op: 'Redukujemy wyrazy podobne i zwijamy trójmian do postaci kanonicznej'
        why: 'Po redukcji $2m - 4m = -2m$ oraz $1 + 8 = 9$ otrzymujemy $m^2 - 2m + 9$.'
      - eq: '\Delta = m^2 - 2m + 9 = (m - 1)^2 + 8 \ge 8 > 0'
        op: 'Skoro $\Delta > 0$ zachodzi dla każdego $m \in \mathbb{R}$, przechodzimy do warunku $x_1 \cdot x_2 < 0$'
        why: 'Kwadrat liczby rzeczywistej $(m - 1)^2$ jest zawsze nieujemny, więc po dodaniu $8$ wynik jest zawsze co najmniej równy $8 > 0$.'
      - eq: 'x_1 \cdot x_2 = m - 2 < 0 \iff m < 2'
        op: 'Bierzemy część wspólną warunków $\Delta > 0$ oraz $m < 2$'
        why: 'Ponieważ $x_1 \cdot x_2 < 0$, żaden z pierwiastków nie jest zerem, więc odwrotności $\frac{1}{x_1}$ i $\frac{1}{x_2}$ są zawsze poprawnie określone.'
    final: 'm \in (-\infty;\; 2)'
  - label: 'Warunek 3: nierówność wymierna dla sumy odwrotności'
    task: '\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} > -1'
    steps:
      - eq: 'x_1 + x_2 = -\frac{-(m + 1)}{1} = m + 1, \qquad x_1 \cdot x_2 = m - 2'
        op: 'Podstawiamy sumę i iloczyn pierwiastków ze wzorów Viète''a do nierówności'
      - eq: '\frac{m + 1}{m - 2} > -1'
        op: 'Przenosimy $-1$ na lewą stronę (dodajemy $1$ do obu stron)'
        why: 'Stosujemy bezpieczną metodę z lekcji o nierównościach wymiernych (z poprzedniego kroku mamy $m < 2$, więc w szczególności $m \neq 2$).'
      - eq: '\frac{m + 1}{m - 2} + 1 > 0'
        op: 'Sprowadzamy lewą stronę do wspólnego mianownika $(m - 2)$'
      - eq: '\frac{(m + 1) + (m - 2)}{m - 2} > 0'
        op: 'Redukujemy wyrazy podobne w liczniku ($m + m = 2m$, $1 - 2 = -1$)'
      - eq: '\frac{2m - 1}{m - 2} > 0'
        op: 'Zamieniamy znak ilorazu na znak iloczynu ($m \neq 2$)'
        why: 'Dla $m \neq 2$ zachodzi $(m - 2)^2 > 0$, więc pomnożenie obu stron przez $(m - 2)^2$ nie zmienia zwrotu nierówności.'
      - eq: '(2m - 1)(m - 2) > 0'
        op: 'Odczytujemy rozwiązanie z paraboli o ramionach w górę ($a_m = 2 > 0$) i pierwiastkach $\frac{1}{2}$ oraz $2$'
        why: 'Miejsca zerowe czynników wynoszą $m = \frac{1}{2}$ (z $2m - 1 = 0$) oraz $m = 2$ (z $m - 2 = 0$), więc iloczyn jest dodatni na zewnątrz przedziału $\left[\frac{1}{2};\; 2\right]$.'
    final: 'm \in \left(-\infty;\; \frac{1}{2}\right) \cup (2;\; +\infty)'
  - label: 'Część wspólna wszystkich warunków'
    task: '\begin{gathered} (-\infty;\; 2) \cap \\ \left(\left(-\infty;\; \frac{1}{2}\right) \cup (2;\; +\infty)\right) \end{gathered}'
    steps:
      - eq: '\begin{gathered} (-\infty;\; 2) \cap \\ \left(\left(-\infty;\; \frac{1}{2}\right) \cup (2;\; +\infty)\right) \end{gathered}'
        op: 'Odrzucamy przedział $(2;\; +\infty)$ i zachowujemy część wspólną węższej półprostej'
        why: 'Dla $m > 2$ oba pierwiastki miałyby ten sam znak ($x_1 x_2 = m - 2 > 0$), więc przedział $(2;\; +\infty)$ nie ma punktów wspólnych z $(-\infty;\; 2)$.'
    final: 'm \in \left(-\infty;\; \frac{1}{2}\right)'
result: 'Sprawdzenie dla $m = 0 \in \left(-\infty;\; \frac{1}{2}\right)$: równanie $x^2 - x - 2 = (x - 2)(x + 1) = 0$ ma pierwiastki $x_1 = -1$ i $x_2 = 2$ (przeciwnych znaków), a suma odwrotności wynosi $\frac{1}{-1} + \frac{1}{2} = -\frac{1}{2} > -1$.'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – nierówności kwadratowe z parametrem i wzory Viète''a'
questions:
  - question: 'Uczeń szuka wszystkich wartości parametru $m \in \mathbb{R}$, dla których nierówność $mx^2 + 4mx + 5 > 0$ zachodzi dla każdego $x \in \mathbb{R}$. Zapisał wyłącznie układ warunków $m > 0$ oraz $\Delta < 0$. Jakiego istotnego kroku brakuje w tym rozwiązaniu?'
    options:
      - text: 'Warunku $\Delta \le 0$ zamiast $\Delta < 0$, ponieważ wierzchołek może dotykać osi $OX$.'
        feedback: 'Nierówność jest ostra ($> 0$), więc punkt dotyku z osią $OX$ daje wartość $0$, która nie spełnia $0 > 0$. Warunek $\Delta < 0$ jest w przypadku kwadratowym poprawny!'
      - text: 'Dodatkowego warunku $m < 0$, ponieważ parabola z ramionami w dół też może leżeć nad osią $OX$.'
        feedback: 'Parabola z ramionami skierowanymi w dół zawsze schodzi do $-\infty$, więc nigdy nie leży w całości nad osią $OX$.'
      - text: 'Warunku na znak sumy pierwiastków ze wzorów Viète''a.'
        feedback: 'Przy $\Delta < 0$ pierwiastki rzeczywiste w ogóle nie istnieją, więc wzory Viète''a nie mają tu zastosowania.'
      - text: 'Osobnego sprawdzenia przypadku liniowego $m = 0$, który daje prawdziwą nierówność $5 > 0$ i musi zostać dołączony do odpowiedzi.'
        correct: true
    explanation: 'W poleceniu mowa o „nierówności” (nie „nierówności kwadratowej”), więc $m = 0$ jest dozwolone. Po podstawieniu $m = 0$ dostajemy $5 > 0$ (prawda dla każdego $x \in \mathbb{R}$), dlatego $m = 0$ musi wejść do ostatecznego zbioru rozwiązań.'
  - question: 'Który zestaw warunków jest konieczny i wystarczający, aby nierówność kwadratowa $ax^2 + bx + c \le 0$ ($a \neq 0$) była spełniona dla każdego $x \in \mathbb{R}$?'
    options:
      - text: '$a < 0$ oraz $\Delta < 0$'
        feedback: 'Taki warunek odrzuca przypadek $\Delta = 0$, w którym wierzchołek paraboli leży na osi $OX$ (wartość $0$). Tymczasem nierówność $\le 0$ jest nieostra, więc $0 \le 0$ jest prawdą!'
      - text: '$a < 0$ oraz $\Delta \le 0$'
        correct: true
      - text: '$a > 0$ oraz $\Delta \le 0$'
        feedback: 'Gdy $a > 0$ i $\Delta \le 0$, cała parabola leży na osi $OX$ lub nad nią – wartości są wtedy nieujemne ($\ge 0$), a nie niedodatnie ($\le 0$).'
      - text: '$a < 0$ oraz $\Delta \ge 0$'
        feedback: 'Przy $\Delta > 0$ wierzchołek paraboli z ramionami w dół wystaje ponad oś $OX$, więc między pierwiastkami wartości trójmianu są dodatnie.'
    explanation: 'Aby cały wykres paraboli leżał na osi $OX$ lub pod nią, ramiona muszą być skierowane w dół ($a < 0$), a równanie $ax^2 + bx + c = 0$ nie może mieć dwóch różnych pierwiastków ($\Delta \le 0$).'
  - question: 'Dlaczego w równaniu $x^2 - 3x + 7 = 0$ nie wolno wyciągnąć ze wzorów Viète''a wniosku, że suma jego pierwiastków rzeczywistych wynosi $3$?'
    options:
      - text: 'Ponieważ wyróżnik wynosi $\Delta = (-3)^2 - 4 \cdot 1 \cdot 7 = -19 < 0$, więc to równanie w ogóle nie ma pierwiastków rzeczywistych.'
        correct: true
      - text: 'Ponieważ we wzorze Viète''a na sumę pierwiastków nie ma znaku minus, więc suma powinna wynosić $-3$.'
        feedback: 'Wzór na sumę to $x_1 + x_2 = -\frac{b}{a}$, co dla $b = -3$ dałoby $+3$, ale dopiero po sprawdzeniu, że pierwiastki rzeczywiste istnieją!'
      - text: 'Ponieważ wzory Viète''a działają wyłącznie wtedy, gdy wyraz wolny $c$ jest liczbą ujemną.'
        feedback: 'Wyraz wolny $c$ może być dodatni – np. w równaniu $x^2 - 5x + 6 = 0$ mamy $c = 6 > 0$, $\Delta = 1 > 0$, a pierwiastki to $2$ i $3$ (ich suma to rzeczywiście $5$).'
      - text: 'Ponieważ współczynnik przy $x^2$ wynosi $1$, a wzory Viète''a wymagają $a > 1$.'
        feedback: 'Wzory Viète''a działają dla każdego $a \neq 0$, o ile tylko $\Delta \ge 0$.'
    explanation: 'Wzory Viète''a opisują sumę i iloczyn istniejących pierwiastków rzeczywistych. Gdy $\Delta < 0$, zbiór pierwiastków rzeczywistych jest pusty, więc nie istnieje żadna para liczb rzeczywistych $x_1, x_2$, o której mówiłyby te wzory.'
  - question: 'Który zestaw warunków gwarantuje, że równanie kwadratowe $ax^2 + bx + c = 0$ ($a \neq 0$) ma dwa różne pierwiastki ujemne?'
    options:
      - text: '$\Delta > 0$, $x_1 \cdot x_2 < 0$ oraz $x_1 + x_2 < 0$'
        feedback: 'Warunek $x_1 \cdot x_2 < 0$ wymusza przeciwne znaki pierwiastków (jeden dodatni, jeden ujemny), a nie dwa pierwiastki ujemne!'
      - text: '$\Delta \ge 0$, $x_1 \cdot x_2 > 0$ oraz $x_1 + x_2 < 0$'
        feedback: 'Zwróć uwagę na słowo „różne” w pytaniu! Przy $\Delta = 0$ równanie ma tylko jeden pierwiastek podwójny, a nie dwa różne pierwiastki.'
      - text: '$\Delta > 0$, $x_1 \cdot x_2 > 0$ oraz $x_1 + x_2 < 0$'
        correct: true
      - text: '$\Delta > 0$ oraz $x_1 + x_2 < 0$'
        feedback: 'Sama ujemna suma nie wystarcza – na przykład pierwiastki $-5$ i $+2$ mają ujemną sumę $-3$, ale nie są oba ujemne! Konieczny jest jeszcze dodatni iloczyn $x_1 \cdot x_2 > 0$.'
    explanation: 'Warunek $\Delta > 0$ daje dwa różne pierwiastki rzeczywiste, $x_1 \cdot x_2 > 0$ wymusza zgodność ich znaków (oba $+$ albo oba $-$), a $x_1 + x_2 < 0$ przesądza, że oba są ujemne.'
  - question: 'Dane jest równanie kwadratowe $2x^2 - 8x + 3 = 0$ o pierwiastkach rzeczywistych $x_1$ i $x_2$ ($\Delta = 40 > 0$). Ile wynosi wartość wyrażenia $x_1^2 + x_2^2$?'
    options:
      - text: '$16$'
        feedback: 'To wartość samego kwadratu sumy $(x_1 + x_2)^2 = 4^2 = 16$. Brakuje odjęcia $2x_1 x_2$!'
      - text: '$19$'
        feedback: 'Sprawdź znak we wzorze: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$, a nie $+ 2x_1 x_2$.'
      - text: '$58$'
        feedback: 'Zapomniano podzielić współczynniki $b = -8$ oraz $c = 3$ przez współczynnik wiodący $a = 2$ we wzorach Viète''a!'
      - text: '$13$'
        correct: true
    explanation: 'Ze wzorów Viète''a dla $a = 2$, $b = -8$, $c = 3$ mamy $x_1 + x_2 = -\frac{-8}{2} = 4$ oraz $x_1 \cdot x_2 = \frac{3}{2}$. Stąd $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 4^2 - 2 \cdot \frac{3}{2} = 16 - 3 = 13$.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Zawsze najpierw sprawdź przypadek liniowy $a(m) = 0$**, gdy polecenie mówi o „nierówności” (a nie wyraźnie o „nierówności kwadratowej”), zanim sięgniesz po wyróżnik $\Delta$.
  - **Stały znak paraboli dla każdego $x \in \mathbb{R}$ ($a \neq 0$):** znak $> 0$ wymaga $a > 0$ i $\Delta < 0$; znak $\ge 0$ wymaga $a > 0$ i $\Delta \le 0$; znak $< 0$ wymaga $a < 0$ i $\Delta < 0$; znak $\le 0$ wymaga $a < 0$ i $\Delta \le 0$.
  - **Wzory Viète'a** ($x_1 + x_2 = -\frac{b}{a}$ oraz $x_1 x_2 = \frac{c}{a}$) mają sens w liczbach rzeczywistych **wyłącznie przy $a \neq 0$ oraz $\Delta \ge 0$** (lub $\Delta > 0$ dla dwóch różnych pierwiastków).
  - **Znaki dwóch różnych pierwiastków:** oba dodatnie ($\Delta > 0,\; x_1 x_2 > 0,\; x_1 + x_2 > 0$); oba ujemne ($\Delta > 0,\; x_1 x_2 > 0,\; x_1 + x_2 < 0$); różnych znaków ($\Delta > 0,\; x_1 x_2 < 0$).
  - **Logika zbiorów na osi parametru $m$:** warunki stawiane jednocześnie wewnątrz jednego przypadku łączymy **częścią wspólną ($\cap$)**, a wyniki rozłącznych przypadków (np. liniowego i kwadratowego) łączymy **sumą ($\cup$)**.
```
