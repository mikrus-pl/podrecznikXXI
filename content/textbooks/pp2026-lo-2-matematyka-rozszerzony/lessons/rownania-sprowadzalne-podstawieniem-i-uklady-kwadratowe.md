---
title: 'Równania sprowadzalne podstawieniem i układy równań prowadzące do równania kwadratowego'
requirements: ["III.6"]
minutes: 45
status: szkic
goals:
  - rozpoznasz strukturę równania kwadratowego ukrytego w równaniach czwartego stopnia, pierwiastkowych, wymiernych i z wartością bezwzględną,
  - dobierzesz właściwe podstawienie zmiennej pomocniczej t wraz z obowiązkowym warunkiem na znak lub wartość zmiennej t,
  - poprawnie wrócisz od rozwiązań pomocniczych t do rozwiązań równania względem niewiadomej x, odrzucając wartości niezgodne z założeniami,
  - rozwiążesz układy równań prowadzące do równania kwadratowego i zapiszesz wynik w postaci uporządkowanych par (x, y).
keywords: [metoda podstawiania, równanie dwukwadratowe, zmienna pomocnicza, równanie pierwiastkowe, układ równań drugiego stopnia, równanie kwadratowe, pary rozwiązań]
---

## Ukryty trójmian kwadratowy – po co wprowadzamy zmienną pomocniczą?

W inżynierii, geometrii i analizie danych często spotykamy równania wyższych stopni albo układy opisujące przecięcie prostoliniowej trasy z okręgiem czy parabolą. Zamiast uczyć się dziesiątek osobnych wzorów, matematycy sprowadzają je do jednego dobrze znanego narzędzia – równania kwadratowego. Ta umiejętność otwiera też drogę do rozwiązywania równań wykładniczych, logarytmicznych i trygonometrycznych w dalszych klasach.

Spójrz na przykład równania czwartego stopnia:

$$
x^4 - 5x^2 + 4 = 0
$$

Tego typu równanie – zawierające wyłącznie parzyste potęgi $x^4$ i $x^2$ oraz wyraz wolny (bez $x^3$ i $x$) – nazywamy **równaniem dwukwadratowym**. Zauważ jego powtarzającą się budowę: potęga $x^4$ jest równa $(x^2)^2$. Możemy więc wyeksponować powtarzający się blok $x^2$:

$$
(x^2)^2 - 5 \cdot (x^2) + 4 = 0
$$

Jeśli cały blok $x^2$ oznaczymy jedną literą $t$ (zapisujemy $t = x^2$), czyli wprowadzimy **zmienną pomocniczą** (tymczasową literę zastępującą powtarzające się wyrażenie), równanie czwartego stopnia natychmiast zamienia się w zwykłe równanie kwadratowe:

$$
t^2 - 5t + 4 = 0
$$

Sprawdźmy na konkretnych liczbach, jak działa powrót do niewiadomej $x$. Równanie $t^2 - 5t + 4 = 0$ ma dwa rozwiązania: $t = 1$ oraz $t = 4$ (bo $1^2 - 5 \cdot 1 + 4 = 0$ oraz $4^2 - 5 \cdot 4 + 4 = 0$). Skoro litera $t$ oznaczała $x^2$, dostajemy dwa proste równania:
- $x^2 = 1$, co daje $x = -1$ lub $x = 1$;
- $x^2 = 4$, co daje $x = -2$ lub $x = 2$.

Podstawienie na przykład $x = 2$ do wyjściowego równania potwierdza wynik: lewa strona przyjmuje wartość $16 - 20 + 4$, czyli dokładnie $0$.

Na tym właśnie polega **metoda podstawiania**: zastępujemy powtarzający się blok jedną zmienną $t$, rozwiązujemy równanie kwadratowe dla $t$, a potem wracamy do $x$. Ten sam szkielet $a \cdot (\text{blok})^2 + b \cdot (\text{blok}) + c = 0$ ($a \neq 0$) ukrywa się w równaniach z pierwiastkiem $\sqrt{x}$, z wartością bezwzględną $\lvert x \rvert$ i z ułamkami. W drugiej części lekcji zobaczymy też, jak do równania kwadratowego prowadzą układy dwóch równań z dwiema niewiadomymi.

```recap
title: Zanim zaczniesz – przypomnij sobie równania kwadratowe i dziedzinę
prompt: Wybierz kartę, aby odświeżyć narzędzia z poziomu podstawowego potrzebne przy metodzie podstawiania.
tabs:
  - label: Równanie kwadratowe i delta
    text: 'Równanie $at^2 + bt + c = 0$ ($a \neq 0$) rozwiązujemy za pomocą wyróżnika $\Delta = b^2 - 4ac$. Gdy $\Delta > 0$, równanie ma dwa pierwiastki: $t_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $t_2 = \frac{-b + \sqrt{\Delta}}{2a}$. Gdy $\Delta = 0$, istnieje jeden pierwiastek $t_0 = -\frac{b}{2a}$. Gdy $\Delta < 0$, równanie nie ma rozwiązań rzeczywistych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych i układów liniowych
  - label: Pierwiastek arytmetyczny
    text: 'Pierwiastek kwadratowy $\sqrt{x}$ istnieje w zbiorze liczb rzeczywistych tylko dla $x \ge 0$ i jego wartość jest ZAWSZE nieujemna ($\sqrt{x} \ge 0$). Ponadto dla każdego $x \ge 0$ zachodzi równość $(\sqrt{x})^2 = x$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Dziedzina równania wymiernego
    text: 'Jeśli niewiadoma $x$ występuje w mianowniku ułamka, przed jakimkolwiek przekształceniem wyznaczamy dziedzinę równania: każdy mianownik musi być różny od zera.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Podstawienie zmiennej pomocniczej $t$ sprowadza trudne równanie do zwykłego równania kwadratowego, ale niesie ukryty warunek: na przykład $x^2$, $\sqrt{x}$ oraz $\lvert x \rvert$ nigdy nie mogą być ujemne. Dlatego zaraz po zapisaniu podstawienia nakładamy ograniczenie na $t$ (np. $t \ge 0$), a po wyliczeniu $t$ zawsze wracamy do pierwotnej niewiadomej $x$.'
```

## Cztery główne rodziny równań sprowadzalnych podstawieniem

Najważniejszą umiejętnością przy metodzie podstawiania jest zauważenie powtarzającego się bloku oraz natychmiastowe określenie **dziedziny dla niewiadomej $x$** i **warunku dla zmiennej pomocniczej $t$**. Zobacz zestawienie czterech najczęstszych typów równań (zakładamy $a \neq 0$, aby równanie pomocnicze było kwadratowe):

| typ równania | przykład postaci | podstawienie | dziedzina $x$ | warunek dla zmiennej $t$ |
|---|---|---|---|---|
| równanie dwukwadratowe | $ax^4 + bx^2 + c = 0$ | $t = x^2$ | $x \in \mathbb{R}$ | $t \ge 0$ (kwadrat jest nieujemny) |
| równanie z pierwiastkiem | $ax + b\sqrt{x} + c = 0$ | $t = \sqrt{x}$ | $x \ge 0$ | $t \ge 0$ (pierwiastek jest nieujemny) |
| równanie z modułem | $ax^2 + b\lvert x \rvert + c = 0$ | $t = \lvert x \rvert$ | $x \in \mathbb{R}$ | $t \ge 0$ (bo $x^2 = \lvert x \rvert^2$ i $\lvert x \rvert \ge 0$) |
| powtarzający się blok | $a\bigl(W(x)\bigr)^2 + bW(x) + c = 0$ | $t = W(x)$ | zależy od budowy $W(x)$ (np. $x \in \mathbb{R}$ lub mianowniki $\neq 0$) | zależy od zbioru wartości $W(x)$ (często bez warunku $t \ge 0$ lub z $t \neq 0$) |

```callout
kind: zapamietaj
title: Dwie żelazne zasady metody podstawiania
text: |
  1. **Zapisz ograniczenie dla zmiennej $t$ natychmiast przy wprowadzeniu podstawienia.** Jeśli podstawiasz $t = x^2$, $t = \sqrt{x}$ albo $t = \lvert x \rvert$, to każdą ujemną wartość $t$ odrzucasz jeszcze przed powrotem do $x$.
  2. **Wyznaczenie wartości $t$ to dopiero połowa rozwiązania.** Odpowiedzią do zadania są zawsze wartości pierwotnej niewiadomej $x$, a nie zmiennej pomocniczej $t$.
```

Prześledźmy dwa przykłady, w których jedno z rozwiązań równania pomocniczego $t$ trzeba świadomie odrzucić, a następnie zobaczmy geometryczną przyczynę tego odrzucania na wykresie.

```derivation
title: 'Przykład 1: Równanie dwukwadratowe z ujemnym pierwiastkiem pomocniczym'
task: 'x^4 - 7x^2 - 18 = 0'
idea: 'Równanie zawiera tylko $x^4 = (x^2)^2$ i $x^2$, więc oznaczamy $t = x^2$ i dostajemy zwykłe równanie kwadratowe. Kwadrat liczby rzeczywistej nigdy nie jest ujemny – dlatego od razu zapisujemy warunek $t \ge 0$, a ujemne $t$ odrzucamy. Na końcu wracamy od $t$ do $x$.'
steps:
  - eq: 'x^4 - 7x^2 - 18 = 0'
    op: 'Podstawiamy $t = x^2$, gdzie $t \ge 0$'
    why: '$x^4 = x^2 \cdot x^2 = (x^2)^2 = t^2$. Warunek $t \ge 0$ zapisujemy od razu, bo $t$ jest kwadratem liczby rzeczywistej.'
  - eq: 't^2 - 7t - 18 = 0 \qquad (t \ge 0)'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -7$, $c = -18$'
  - eq: '\Delta = (-7)^2 - 4 \cdot 1 \cdot (-18) = 49 + 72 = 121'
    op: 'Liczymy pierwiastki, $\sqrt{\Delta} = 11$'
    why: 'Ze wzoru $t = \frac{-b \pm \sqrt{\Delta}}{2a}$: skoro $\Delta > 0$, są dwa różne pierwiastki – jeden z odjętym, drugi z dodanym $\sqrt{\Delta}$.'
  - eq: 't_1 = \frac{7 - 11}{2} = -2 \qquad \text{oraz} \qquad t_2 = \frac{7 + 11}{2} = 9'
    op: 'Odrzucamy $t_1 = -2$ i wracamy do $x$ przez $x^2 = 9$'
    why: '$t_1 = -2$ nie spełnia warunku $t \ge 0$ – kwadrat żadnej liczby rzeczywistej nie jest równy $-2$. Zostaje $t_2 = 9$.'
  - eq: 'x^2 = 9'
    op: 'Szukamy liczb, których kwadrat wynosi $9$'
    why: 'Są dwie: $3$ i $-3$, bo $(-3)^2 = 3^2 = 9$ – minus razy minus daje plus.'
final: 'x = -3 \qquad \text{lub} \qquad x = 3'
result: 'Sprawdzenie dla $x = -3$: $(-3)^4 - 7 \cdot (-3)^2 - 18 = 81 - 63 - 18 = 0$; dla $x = 3$ rachunek jest identyczny. Równanie ma dwa rozwiązania rzeczywiste: $x \in \{-3,\, 3\}$.'
```

W równaniach z pierwiastkiem warunek $t \ge 0$ jest jeszcze bardziej podstępny, ponieważ pierwiastek kwadratowy $\sqrt{x}$ jest z definicji liczbą nieujemną. Jeśli ktoś zapomni o warunku $t \ge 0$ i podniesie równość $\sqrt{x} = -3$ do kwadratu, otrzyma **fałszywe rozwiązanie** $x = 9$ (liczbę, która po podstawieniu nie spełnia wyjściowego równania). Zobacz w kolejnym przykładzie, jak warunek $t \ge 0$ przed tym chroni.

```derivation
title: 'Przykład 2: Równanie z pierwiastkiem i ochrona przed fałszywym rozwiązaniem'
task: 'x - 2\sqrt{x} - 15 = 0'
idea: 'Pierwiastek istnieje tylko dla $x \ge 0$, a wtedy $x = (\sqrt{x})^2$. Oznaczamy $t = \sqrt{x}$ i dostajemy równanie kwadratowe. Pierwiastek kwadratowy nigdy nie jest ujemny, więc obowiązuje $t \ge 0$ – ujemne $t$ odrzucamy, zanim wrócimy do $x$.'
steps:
  - text: 'Dziedzina: $x \ge 0$, czyli $D = [0;\, +\infty)$.'
    eq: 'x - 2\sqrt{x} - 15 = 0'
    op: 'Podstawiamy $t = \sqrt{x}$, gdzie $t \ge 0$, oraz $x = t^2$'
    why: '$\sqrt{x}$ to liczba nieujemna, której kwadrat daje $x$ – stąd $x = (\sqrt{x})^2 = t^2$.'
  - eq: 't^2 - 2t - 15 = 0 \qquad (t \ge 0)'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -2$, $c = -15$'
  - eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-15) = 4 + 60 = 64'
    op: 'Liczymy pierwiastki, $\sqrt{\Delta} = 8$'
  - eq: 't_1 = \frac{2 - 8}{2} = -3 \qquad \text{oraz} \qquad t_2 = \frac{2 + 8}{2} = 5'
    op: 'Odrzucamy $t_1 = -3$ i wracamy do $x$ przez $\sqrt{x} = 5$'
    why: 'Równość $\sqrt{x} = -3$ jest niemożliwa, bo pierwiastek nie bywa ujemny. Gdyby ją podnieść do kwadratu, wyszłoby fałszywe $x = 9$, które NIE spełnia równania: $9 - 2\sqrt{9} - 15 = 9 - 6 - 15 = -12 \neq 0$.'
  - eq: '\sqrt{x} = 5'
    op: 'Podnosimy obie strony do kwadratu'
    why: 'Obie strony są nieujemne, a dla liczb nieujemnych $a = b$ wtedy i tylko wtedy, gdy $a^2 = b^2$. Fałszywe rozwiązania pojawiają się dopiero wtedy, gdy jedna strona może być ujemna – bo $(-3)^2 = 3^2$.'
final: 'x = 25'
result: 'Liczba $25$ należy do dziedziny $D = [0;\, +\infty)$. Sprawdzenie: $25 - 2\sqrt{25} - 15 = 25 - 10 - 15 = 0$. Jedynym rozwiązaniem równania jest $x = 25$.'
```

```scene
model: matematyka/uklad-paraboli-i-prostej
title: Powrót od t do x – ile razy prosta trafia w wykres?
caption: 'Oś pozioma to $x$, pionowa to $t$ – wartość bloku. Poziome proste to pierwiastki równania pomocniczego: każda trafia w wykres bloku tyle razy, ile rozwiązań ma równanie „blok $= t$”. Różowy pas to wartości $t$, których blok nigdy nie przyjmuje.'
height: 460
params: { tryb: podstawienie, blok: x2, ta: 1, tb: -5, tc: 4, etap: 2, sonda: true, t: 4 }
controls:
  - { id: etap, label: 'Etap: równanie → proste t → rozwiązania x', type: slider, min: 0, max: 2, step: 1, value: 0 }
  - { id: t, label: Prosta próbna t, type: slider, min: -4, max: 12, step: 0.5, value: 4 }
steps:
  - title: Blok x² jako wykres
    text: 'Równanie $x^4 - 5x^2 + 4 = 0$, podstawienie $t = x^2$. Na osi pionowej odkładamy $t$, więc wykres $t = x^2$ to zwykła parabola. Leży w całości nad osią $x$ (albo na niej) – kwadrat nigdy nie jest ujemny.'
    focus: wykres-t
    state: { blok: x2, ta: 1, tb: -5, tc: 4, etap: 0, sonda: false }
  - title: Ile x daje jedno t?
    text: 'Prosta próbna $t = 4$ trafia w parabolę dwa razy: w $x = -2$ i w $x = 2$. Przeciągnij ją za kółko: nad osią zawsze dwa punkty, na osi jeden, w różowym pasie – żadnego.'
    focus: sonda
    state: { blok: x2, ta: 1, tb: -5, tc: 4, etap: 0, sonda: true, t: 4 }
  - title: Dwa t, cztery x
    text: '$t^2 - 5t + 4 = 0$ daje $t_1 = 1$ i $t_2 = 4$. Obie proste leżą nad osią i każda trafia w parabolę dwa razy, więc $x \in \{-2, -1, 1, 2\}$.'
    focus: rozwiazania-x
    state: { blok: x2, ta: 1, tb: -5, tc: 4, etap: 2, sonda: false }
  - title: 'Przykład 1: t₁ = −2 leży w różowym pasie'
    text: 'Dla $x^4 - 7x^2 - 18 = 0$ wychodzi $t_1 = -2$ i $t_2 = 9$. Prosta $t = -2$ biegnie przez pas, do którego parabola nie sięga – nie trafia w nic, dlatego ją odrzucamy. Zostaje $x^2 = 9$, czyli $x = -3$ lub $x = 3$.'
    focus: proste-t
    state: { blok: x2, ta: 1, tb: -7, tc: -18, etap: 2, sonda: false }
  - title: 'Przykład 2: blok √x'
    text: 'Dla $x - 2\sqrt{x} - 15 = 0$ blokiem jest $t = \sqrt{x}$ – wykres zaczyna się w $(0, 0)$ i też nie schodzi pod oś. Prosta $t = -3$ nie trafia w nic, a $t = 5$ trafia raz, w $x = 25$.'
    focus: proste-t
    state: { blok: pierwiastek, ta: 1, tb: -2, tc: -15, etap: 2, sonda: false }
parts:
  - id: wykres-t
    name: Wykres bloku
    text: 'Wszystkie wartości, jakie może przyjąć blok ($x^2$ albo $\sqrt{x}$).'
  - id: zakazane
    name: Różowy pas
    text: 'Wartości $t$, których blok nie przyjmuje dla żadnego $x$. Stąd warunek $t \ge 0$.'
  - id: proste-t
    name: Proste t = t₁ i t = t₂
    text: 'Pierwiastki równania pomocniczego. Zielona trafia w wykres, różowa przerywana – nie.'
  - id: rozwiazania-x
    name: Rozwiązania x
    text: 'Punkty wspólne prostych z wykresem rzutowane na oś $x$.'
  - id: sonda
    name: Prosta próbna
    text: 'Dowolne $t$ i liczba odpowiadających mu $x$.'
  - id: rachunek
    name: Rachunek
    text: 'Podstawienie z warunkiem, równanie pomocnicze, wartości $t$ i powrót do $x$.'
```

## Podwójne równanie kwadratowe: powtarzający się blok algebraiczny

Czasami powtarzającym się elementem nie jest samo $x^2$, lecz całe wyrażenie kwadratowe, na przykład $x^2 - 3x$. Spójrz na równanie:

$$
(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0
$$

Gdyby spróbować najpierw podnieść nawias $(x^2 - 3x)^2$ do kwadratu, powstałoby równanie czwartego stopnia $x^4 - 6x^3 + 7x^2 + 6x - 8 = 0$ z wyrazami trzeciego i pierwszego stopnia, którego nie da się rozwiązać podstawieniem $t = x^2$. Zamiast rozbijać gotową strukturę, oznaczamy cały powtarzający się nawias jedną literą $t = x^2 - 3x$.

```callout
kind: uwaga
title: Czy przy podstawieniu t = x² − 3x obowiązuje warunek t ≥ 0?
text: 'Nie! Wyrażenie $x^2 - 3x$ może przyjmować także wartości ujemne (na przykład dla $x = 1$ otrzymujemy $1^2 - 3 \cdot 1 = -2$; najmniejsza wartość tego wyrażenia wynosi $-\frac{9}{4}$). Dlatego przy podstawieniu $t = x^2 - 3x$ **nie nakładamy warunku $t \ge 0$** – każdą otrzymaną wartość $t \in \mathbb{R}$ podstawiamy z powrotem do równania $x^2 - 3x = t$ i sprawdzamy, czy ma ono rozwiązania rzeczywiste.'
```

```derivation
title: 'Przykład 3: Równanie z powtarzającym się wyrażeniem kwadratowym'
intro: 'Rozwiązujemy równanie $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$.'
idea: 'Cały nawias $x^2 - 3x$ powtarza się, więc oznaczamy go jedną literą: $t = x^2 - 3x$. Tym razem bez warunku $t \ge 0$ – to wyrażenie bywa ujemne (np. $-2$ dla $x = 1$). Najpierw rozwiązujemy równanie dla $t$, potem każdą wartość $t$ zamieniamy w osobne równanie $x^2 - 3x = t$.'
parts:
  - label: 'Równanie dla $t$'
    task: 't^2 - 2t - 8 = 0'
    steps:
      - eq: 't^2 - 2t - 8 = 0'
        op: 'Liczymy wyróżnik dla $a = 1$, $b = -2$, $c = -8$'
      - eq: '\Delta_t = (-2)^2 - 4 \cdot 1 \cdot (-8) = 4 + 32 = 36'
        op: 'Liczymy pierwiastki, $\sqrt{\Delta_t} = 6$'
    final: 't_1 = \frac{2 - 6}{2} = -2 \qquad \text{oraz} \qquad t_2 = \frac{2 + 6}{2} = 4'
  - label: 'Gałąź $t = -2$'
    task: 'x^2 - 3x = -2'
    steps:
      - eq: 'x^2 - 3x = -2'
        op: 'Dodajemy $2$ do obu stron'
      - eq: 'x^2 - 3x + 2 = 0'
        op: 'Liczymy $\Delta_1 = (-3)^2 - 4 \cdot 1 \cdot 2 = 1$, więc $\sqrt{\Delta_1} = 1$'
        why: 'Gałąź mogłaby nie dać rozwiązań: gdyby $\Delta_1 < 0$, wyrażenie $x^2 - 3x$ nigdy nie przyjmowałoby wartości $-2$. Tu $\Delta_1 > 0$, więc są dwa pierwiastki.'
    final: 'x_1 = \frac{3 - 1}{2} = 1 \qquad \text{oraz} \qquad x_2 = \frac{3 + 1}{2} = 2'
  - label: 'Gałąź $t = 4$'
    task: 'x^2 - 3x = 4'
    steps:
      - eq: 'x^2 - 3x = 4'
        op: 'Odejmujemy $4$ od obu stron'
      - eq: 'x^2 - 3x - 4 = 0'
        op: 'Liczymy $\Delta_2 = (-3)^2 - 4 \cdot 1 \cdot (-4) = 25$, więc $\sqrt{\Delta_2} = 5$'
    final: 'x_3 = \frac{3 - 5}{2} = -1 \qquad \text{oraz} \qquad x_4 = \frac{3 + 5}{2} = 4'
result: 'Sprawdzenie dla $x = -1$: $\bigl((-1)^2 - 3(-1)\bigr)^2 - 2\bigl((-1)^2 - 3(-1)\bigr) - 8 = 4^2 - 2 \cdot 4 - 8 = 0$; pozostałe trzy liczby także zerują lewą stronę. Równanie $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ ma cztery rozwiązania: $x \in \{-1,\, 1,\, 2,\, 4\}$.'
```

Zobacz na wykresie, dlaczego dla tego bloku ujemna wartość $t_1 = -2$ była całkowicie dopuszczalna – parabola $t = x^2 - 3x$ schodzi aż do $-\frac{9}{4}$.

```scene
model: matematyka/uklad-paraboli-i-prostej
title: Blok x² − 3x schodzi pod oś
caption: 'Wykres $t = x^2 - 3x$ i prosta próbna $t$ (suwak albo kółko na lewym końcu). Różowy pas zaczyna się dopiero poniżej najniższego punktu paraboli.'
height: 460
params: { tryb: podstawienie, blok: 'x2-3x', ta: 1, tb: -2, tc: -8, etap: 2, sonda: true, t: -2 }
controls:
  - { id: t, label: Prosta próbna t, type: slider, min: -4, max: 8, step: 0.25, value: -2 }
  - { id: etap, label: 'Etap: równanie → proste t → rozwiązania x', type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Ten blok bywa ujemny
    text: 'Parabola $t = x^2 - 3x$ ma wierzchołek w $x = \frac{3}{2}$, na wysokości $-\frac{9}{4}$. Między $0$ a $3$ leży pod osią $x$ – tu warunek $t \ge 0$ byłby błędem.'
    focus: wykres-t
    state: { t: -2, etap: 0, sonda: false }
  - title: 't = −2 trafia dwa razy'
    text: 'Prosta $t = -2$ przecina parabolę w $x = 1$ i $x = 2$: rzeczywiście $1 - 3 = -2$ oraz $4 - 6 = -2$.'
    focus: sonda
    state: { t: -2, etap: 0, sonda: true }
  - title: 'Najniżej: t = −9/4'
    text: 'Opuść prostą do $t = -\frac{9}{4}$ – dotyka wierzchołka, jest jedno $x = \frac{3}{2}$. Niżej prosta już nic nie trafia: to jest prawdziwa granica dla $t$.'
    focus: zakazane
    state: { t: -2.25, etap: 0, sonda: true }
  - title: Obie wartości t są dobre
    text: '$t^2 - 2t - 8 = 0$ daje $t_1 = -2$ i $t_2 = 4$. Obie proste trafiają w parabolę po dwa razy: $x \in \{-1, 1, 2, 4\}$.'
    focus: rozwiazania-x
    state: { t: -2, etap: 2, sonda: false }
parts:
  - id: wykres-t
    name: Wykres t = x² − 3x
    text: 'Parabola z wierzchołkiem $\left(\frac{3}{2}, -\frac{9}{4}\right)$.'
  - id: zakazane
    name: Różowy pas
    text: 'Wartości $t < -\frac{9}{4}$, których blok nie przyjmuje.'
  - id: sonda
    name: Prosta próbna
    text: 'Dla każdego $t$ widać, ile $x$ spełnia równanie $x^2 - 3x = t$.'
  - id: proste-t
    name: Proste t = t₁ i t = t₂
    text: 'Pierwiastki równania $t^2 - 2t - 8 = 0$.'
  - id: rozwiazania-x
    name: Rozwiązania x
    text: 'Cztery punkty wspólne rzutowane na oś $x$.'
  - id: rachunek
    name: Rachunek
    text: 'Podstawienie, równanie pomocnicze i powrót do $x$.'
```

## Układy równań prowadzące do równania kwadratowego

Wyobraź sobie prostokątny ogród, na którego ogrodzenie zużyto $22\text{ m}$ siatki, a pole tego ogrodu wynosi $28\text{ m}^2$. Jeśli boki ogrodu oznaczymy literami $x$ i $y$, otrzymamy układ dwóch równań:

$$
\begin{cases}
2x + 2y = 22 \\
xy = 28
\end{cases}
$$

Pierwsze równanie jest **liniowe** (po podzieleniu przez $2$ daje $x + y = 11$), natomiast drugie ma **stopień drugi** (zawiera iloczyn $xy$). W klasie pierwszej układ dwóch równań liniowych odpowiadał przecięciu dwóch prostych i dawał zazwyczaj jedną parę liczb $(x,\, y)$. Tutaj jedno z równań opisuje krzywą (parabolę, okrąg lub hiperbolę). Prosta może ją przeciąć w **dwóch punktach**, być do niej **styczna** (mieć dokładnie jeden punkt wspólny) lub w ogóle jej nie dotykać.

```recap
title: Układy równań a wykresy – powiązanie z geometrią
prompt: Sprawdź, co z punktu widzenia wykresów oznaczają rozwiązania układu z równaniem drugiego stopnia.
tabs:
  - label: Metoda podstawiania w układach
    text: 'Z jednego równania wyznaczamy jedną niewiadomą (np. $y$ jako wyrażenie z $x$) i podstawiamy otrzymane wyrażenie do drugiego równania. W ten sposób eliminujemy jedną niewiadomą i dostajemy równanie z jedną zmienną.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do układów równań liniowych
  - label: Parabola i prosta
    text: 'Wykres funkcji kwadratowej $y = ax^2 + bx + c$ to parabola. Rozwiązanie układu złożonego z równania paraboli i równania prostej wyznacza dokładne współrzędne $(x,\, y)$ ich punktów wspólnych.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do wykresu funkcji kwadratowej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Gdy z prostszego równania układu wyznaczysz jedną zmienną i wstawisz ją do równania drugiego stopnia, otrzymasz równanie kwadratowe z jedną niewiadomą. Znak jego wyróżnika $\Delta$ od razu informuje, ile par rozwiązań $(x,\, y)$ ma cały układ: dwie pary ($\Delta > 0$), jedną parę ($\Delta = 0$) albo zero par ($\Delta < 0$).'
```

Jak wybrać najlepszą drogę w układzie równań prowadzącym do równania kwadratowego?
- **Zasada wygody rachunkowej:** z równania liniowego wyznaczaj zawsze tę niewiadomą, przy której stoi współczynnik $1$ lub $-1$. Unikniesz w ten sposób ułamków przy podstawianiu do potęgi drugiej.
- **Zasada parowania wyników:** dla każdego otrzymanego $x_1$ i $x_2$ osobno oblicz przypisaną mu wartość $y_1$ i $y_2$ ze wzoru z pierwszego kroku.

Zobaczmy pełne rozwiązanie układu opisującego przecięcie prostej z okręgiem o promieniu $5$, a potem zobaczmy geometryczną interpretację na wykresie.

```derivation
title: 'Przykład 4: Układ równania liniowego i równania drugiego stopnia'
intro: 'Rozwiązujemy układ równań $\begin{cases} y - x = 1 \\ x^2 + y^2 = 25 \end{cases}$.'
idea: 'Metoda podstawiania: z równania liniowego wyznaczamy $y$ (stoi przy nim $1$, więc bez ułamków) i wstawiamy do drugiego równania – zostaje równanie kwadratowe z samym $x$. Każde jego rozwiązanie to punkt wspólny prostej i okręgu; drugą współrzędną liczymy ze wzoru na $y$, osobno dla każdego $x$.'
steps:
  - label: 'Podstawienie'
    eq: 'y - x = 1'
    op: 'Dodajemy $x$ do obu stron'
  - eq: 'y = x + 1'
    op: 'Wstawiamy $x + 1$ w miejsce $y$ do równania $x^2 + y^2 = 25$'
    why: 'Oba równania układu mówią o tych samych liczbach $x$ i $y$, więc $y$ możemy zastąpić równym mu wyrażeniem. Znika druga niewiadoma.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 + (x + 1)^2 = 25'
    op: 'Rozwijamy $(x + 1)^2 = x^2 + 2x + 1$'
    why: 'Kwadrat sumy ma środkowy wyraz: $(x + 1)(x + 1) = x^2 + x + x + 1$. Częsty błąd to zapisanie samego $x^2 + 1$.'
  - eq: 'x^2 + x^2 + 2x + 1 = 25'
    op: 'Łączymy wyrazy podobne i odejmujemy $25$ od obu stron'
    why: 'Wzór na pierwiastki stosujemy do postaci $ax^2 + bx + c = 0$ – z zerem po prawej stronie.'
  - eq: '2x^2 + 2x - 24 = 0'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wszystkie współczynniki są parzyste. Podzielenie obu stron przez $2$ nie zmienia rozwiązań, a zmniejsza liczby w rachunku wyróżnika.'
  - eq: 'x^2 + x - 12 = 0'
    op: 'Liczymy $\Delta = 1^2 - 4 \cdot 1 \cdot (-12) = 49$, więc $\sqrt{\Delta} = 7$'
  - eq: 'x_1 = \frac{-1 - 7}{2} = -4 \qquad \text{oraz} \qquad x_2 = \frac{-1 + 7}{2} = 3'
    op: 'Każdemu $x$ dobieramy $y$ ze wzoru $y = x + 1$'
    why: 'Rozwiązaniem układu jest para $(x, y)$ – punkt wspólny prostej i okręgu. Drugą współrzędną liczymy osobno dla każdego $x$, żeby nie pomieszać par.'
  - label: 'Pary rozwiązań'
    eq: '\begin{cases} x_1 = -4 \\ y_1 = -4 + 1 = -3 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 3 \\ y_2 = 3 + 1 = 4 \end{cases}'
    note: 'Sprawdzenie obu par w równaniu $x^2 + y^2 = 25$: dla $(-4,\, -3)$ mamy $(-4)^2 + (-3)^2 = 16 + 9 = 25$; dla $(3,\, 4)$ mamy $3^2 + 4^2 = 9 + 16 = 25$.'
final: '(x,\, y) = (-4,\, -3) \quad \text{lub} \quad (x,\, y) = (3,\, 4)'
```

```callout
kind: uwaga
title: Nie mieszaj współrzędnych z różnych par!
text: 'Rozwiązaniem układu z dwiema niewiadomymi są **uporządkowane pary** $(x_1,\, y_1)$ oraz $(x_2,\, y_2)$ (o ustalonej kolejności: najpierw $x$, potem $y$), a nie dowolne kombinacje wyliczonych liczb. W przykładzie 4 para $(-4,\, 4)$ NIE jest rozwiązaniem układu, ponieważ dla $x = -4$ i $y = 4$ pierwsze równanie daje $4 - (-4) = 8 \neq 1$.'
```

```scene
model: matematyka/uklad-paraboli-i-prostej
title: Ile par (x, y)? Policz punkty wspólne
caption: 'Przesuwaj prostą suwakiem albo za kółko na jej końcu – zostaje równoległa. Pod rysunkiem równanie po podstawieniu $y$ z prostej; znak jego $\Delta$ mówi, ile jest punktów wspólnych.'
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
  - title: Ogród ze wstępu
    text: 'Układ $x + y = 11$, $xy = 28$ to prosta $y = -x + 11$ i hiperbola $xy = 28$. Po podstawieniu: $x^2 - 11x + 28 = 0$, czyli punkty $(4, 7)$ i $(7, 4)$ – ogród ma boki $4$ m i $7$ m.'
    focus: punkty
    state: { krzywa: hiperbola, k: 28, ma: -1, n: 11, xmin: -1, xmax: 13, ymin: -1, ymax: 13 }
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

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Równanie z wartością bezwzględną sprowadzalne podstawieniem'
prompt: 'Rozwiąż równanie $x^2 - 2\lvert x \rvert - 8 = 0$.'
hint: 'Wykorzystaj własność $x^2 = \lvert x \rvert^2$, prawdziwą dla każdej liczby rzeczywistej $x$. Wprowadź zmienną pomocniczą $t = \lvert x \rvert$ z warunkiem $t \ge 0$.'
idea: 'Dla każdej liczby $x^2 = \lvert x \rvert^2$, więc równanie zawiera tylko $\lvert x \rvert$ i jego kwadrat. Podstawiamy $t = \lvert x \rvert$ z warunkiem $t \ge 0$, bo moduł – odległość od zera – nie bywa ujemny. Na końcu wracamy od $t$ do $x$.'
steps:
  - eq: 'x^2 - 2\lvert x \rvert - 8 = 0'
    op: 'Zapisujemy $x^2$ jako $\lvert x \rvert^2$'
    why: 'Liczba i jej moduł różnią się co najwyżej znakiem, a podniesienie do kwadratu znak usuwa: np. $(-4)^2 = 16 = \lvert -4 \rvert^2$.'
  - eq: '\lvert x \rvert^2 - 2\lvert x \rvert - 8 = 0'
    op: 'Podstawiamy $t = \lvert x \rvert$, gdzie $t \ge 0$'
  - eq: 't^2 - 2t - 8 = 0 \qquad (t \ge 0)'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -2$, $c = -8$'
  - eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-8) = 4 + 32 = 36'
    op: 'Liczymy pierwiastki, $\sqrt{\Delta} = 6$'
  - eq: 't_1 = \frac{2 - 6}{2} = -2 \qquad \text{oraz} \qquad t_2 = \frac{2 + 6}{2} = 4'
    op: 'Odrzucamy $t_1 = -2$ i wracamy do $x$ przez $\lvert x \rvert = 4$'
    why: '$t_1 = -2$ nie spełnia warunku $t \ge 0$ – odległość od zera nie może być ujemna.'
  - eq: '\lvert x \rvert = 4'
    op: 'Odczytujemy obie liczby leżące w odległości $4$ od zera'
    why: 'Moduł to odległość od zera na osi, a w odległości $4$ od zera leżą dwie liczby: $-4$ i $4$.'
final: 'x = -4 \qquad \text{lub} \qquad x = 4'
result: 'Sprawdzenie dla $x = -4$: $(-4)^2 - 2\lvert -4 \rvert - 8 = 16 - 8 - 8 = 0$; dla $x = 4$ wynik też wynosi $0$. Równanie ma dwa rozwiązania: $x \in \{-4,\, 4\}$.'
```

```reveal
title: 'Zadanie 2: Równanie wymierne sprowadzalne podstawieniem'
prompt: 'Rozwiąż równanie $\frac{1}{x^2} - \frac{5}{x} + 6 = 0$.'
hint: 'Zacznij od dziedziny równania ($x \neq 0$). Zauważ, że $\frac{1}{x^2} = \left(\frac{1}{x}\right)^2$, i wprowadź podstawienie $t = \frac{1}{x}$.'
idea: 'Niewiadoma stoi w mianowniku, więc $x \neq 0$, czyli $D = \mathbb{R} \setminus \{0\}$. Skoro $\frac{1}{x^2} = \left(\frac{1}{x}\right)^2$, podstawiamy $t = \frac{1}{x}$ – wtedy $t \neq 0$, bo ułamek z licznikiem $1$ nigdy nie jest zerem. Po znalezieniu $t$ wracamy do $x$ przez odwrotność.'
steps:
  - eq: '\frac{1}{x^2} - \frac{5}{x} + 6 = 0'
    op: 'Zapisujemy $\frac{1}{x^2} = \left(\frac{1}{x}\right)^2$ oraz $\frac{5}{x} = 5 \cdot \frac{1}{x}$'
    why: 'Kwadrat ułamka to kwadrat licznika przez kwadrat mianownika: $\left(\frac{1}{x}\right)^2 = \frac{1^2}{x^2} = \frac{1}{x^2}$.'
  - eq: '\left(\frac{1}{x}\right)^2 - 5 \cdot \frac{1}{x} + 6 = 0'
    op: 'Podstawiamy $t = \frac{1}{x}$, gdzie $t \neq 0$'
  - eq: 't^2 - 5t + 6 = 0 \qquad (t \neq 0)'
    op: 'Liczymy $\Delta = (-5)^2 - 4 \cdot 1 \cdot 6 = 1$, więc $\sqrt{\Delta} = 1$'
  - eq: 't_1 = \frac{5 - 1}{2} = 2 \qquad \text{oraz} \qquad t_2 = \frac{5 + 1}{2} = 3'
    op: 'Obie wartości są różne od zera – wracamy do $x$'
  - eq: '\frac{1}{x} = 2 \quad \text{lub} \quad \frac{1}{x} = 3'
    op: 'Odwracamy obie strony'
    why: 'Dla $x \neq 0$ i $t \neq 0$ równość $\frac{1}{x} = t$ oznacza $x = \frac{1}{t}$ – liczby wzajemnie odwrotne dają w iloczynie $1$.'
final: 'x = \frac{1}{2} \qquad \text{lub} \qquad x = \frac{1}{3}'
result: 'Obie liczby należą do dziedziny. Sprawdzenie dla $x = \frac{1}{3}$: $\frac{1}{1/9} - \frac{5}{1/3} + 6 = 9 - 15 + 6 = 0$. Równanie ma dwa rozwiązania: $x \in \left\{\frac{1}{3},\, \frac{1}{2}\right\}$.'
```

```reveal
title: 'Zadanie 3: Układ równania liniowego z równaniem iloczynowym'
prompt: 'Rozwiąż układ równań $\begin{cases} 2x + y = 7 \\ xy = 6 \end{cases}$.'
hint: 'Z pierwszego równania wyznacz niewiadomą $y$ (ma współczynnik $1$, więc unikniesz ułamków) i podstaw otrzymane wyrażenie do równania $xy = 6$. Pamiętaj o wyznaczeniu obu par $(x,\, y)$.'
idea: 'Z równania liniowego wyznaczamy $y$ (stoi przy nim $1$, więc bez ułamków) i wstawiamy do $xy = 6$ – zostaje równanie kwadratowe z samym $x$. Dla każdego $x$ osobno liczymy $y$, żeby nie pomieszać par.'
steps:
  - eq: '2x + y = 7'
    op: 'Odejmujemy $2x$ od obu stron'
  - eq: 'y = 7 - 2x'
    op: 'Wstawiamy $7 - 2x$ w miejsce $y$ do równania $xy = 6$'
    why: 'Oba równania dotyczą tych samych liczb $x$ i $y$, więc $y$ zastępujemy równym mu wyrażeniem – znika druga niewiadoma.'
  - eq: 'x(7 - 2x) = 6'
    op: 'Wymnażamy nawias'
  - eq: '7x - 2x^2 = 6'
    op: 'Przenosimy wszystkie wyrazy na prawą stronę'
    why: 'Odejmujemy $7x$ i dodajemy $2x^2$ po obu stronach. Przy $x^2$ wychodzi wtedy dodatni współczynnik, co ułatwia rachunki.'
  - eq: '2x^2 - 7x + 6 = 0'
    op: 'Liczymy wyróżnik dla $a = 2$, $b = -7$, $c = 6$'
  - eq: '\Delta = (-7)^2 - 4 \cdot 2 \cdot 6 = 49 - 48 = 1'
    op: 'Liczymy pierwiastki, $\sqrt{\Delta} = 1$'
    why: 'We wzorze $\frac{-b \pm \sqrt{\Delta}}{2a}$ mianownik to $2a = 4$, a nie $2$.'
  - eq: 'x_1 = \frac{7 - 1}{4} = \frac{3}{2} \qquad \text{oraz} \qquad x_2 = \frac{7 + 1}{4} = 2'
    op: 'Każdemu $x$ dobieramy $y$ ze wzoru $y = 7 - 2x$'
  - eq: '\begin{cases} x_1 = \frac{3}{2} \\ y_1 = 7 - 2 \cdot \frac{3}{2} = 4 \end{cases} \qquad \text{lub} \qquad \begin{cases} x_2 = 2 \\ y_2 = 7 - 2 \cdot 2 = 3 \end{cases}'
    note: 'Sprawdzenie obu par: $2 \cdot \frac{3}{2} + 4 = 7$ oraz $\frac{3}{2} \cdot 4 = 6$; dla drugiej pary $2 \cdot 2 + 3 = 7$ oraz $2 \cdot 3 = 6$.'
final: '(x,\, y) = \left(\frac{3}{2},\, 4\right) \quad \text{lub} \quad (x,\, y) = (2,\, 3)'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W równaniu dwukwadratowym $x^4 + 3x^2 - 4 = 0$ po podstawieniu $t = x^2$ ($t \ge 0$) otrzymano dwa rozwiązania równania pomocniczego: $t_1 = -4$ oraz $t_2 = 1$. Ile rozwiązań rzeczywistych ma wyjściowe równanie $x^4 + 3x^2 - 4 = 0$?'
    options:
      - text: 'Cztery rozwiązania, ponieważ równanie jest stopnia czwartego.'
        feedback: 'Równanie stopnia czwartego ma co najwyżej cztery rozwiązania rzeczywiste, ale może mieć ich mniej. Z równania $x^2 = -4$ nie otrzymujemy żadnej liczby rzeczywistej.'
      - text: 'Dwa rozwiązania: $x = -1$ oraz $x = 1$.'
        correct: true
      - text: 'Jedno rozwiązanie: $x = 1$.'
        feedback: 'Z równania $x^2 = 1$ wynikają dwie liczby rzeczywiste: nie tylko $x = 1$, lecz także $x = -1$.'
      - text: 'Trzy rozwiązania: $x = -2$, $x = -1$ oraz $x = 1$.'
        feedback: 'Sprawdź $x = -2$: $(-2)^2 = 4$, a nie $-4$. Równanie $x^2 = -4$ nie ma rozwiązań w zbiorze liczb rzeczywistych.'
    explanation: |
      Z warunku $t \ge 0$ odrzucamy wartość $t_1 = -4$, ponieważ kwadrat liczby rzeczywistej nie może być ujemny. Dla $t_2 = 1$ rozwiązujemy równanie:

      $$
      x^2 = 1
      $$

      Otrzymujemy dokładnie dwa rozwiązania rzeczywiste: $x = -1$ oraz $x = 1$.
  - question: 'Który zestaw założeń i przekształceń poprawnie rozwiązuje równanie $x + 3\sqrt{x} - 10 = 0$?'
    options:
      - text: 'Podstawienie $t = \sqrt{x}$ bez ograniczeń daje $t_1 = -5$ i $t_2 = 2$, więc $x = 25$ oraz $x = 4$.'
        feedback: 'Sprawdź $x = 25$: $25 + 3\sqrt{25} - 10 = 25 + 15 - 10 = 30 \neq 0$. Wartość $t_1 = -5$ należało odrzucić, ponieważ $\sqrt{x} \ge 0$.'
      - text: 'Podstawienie $t = \sqrt{x}$ daje $t_1 = -5$ i $t_2 = 2$, więc jedynym rozwiązaniem jest $x = 2$.'
        feedback: 'Liczba $2$ to wartość zmiennej pomocniczej $t = \sqrt{x}$, a nie niewiadomej $x$! Z równości $\sqrt{x} = 2$ wynika $x = 4$.'
      - text: 'Równanie nie ma żadnych rozwiązań, ponieważ nie da się pozbyć pierwiastka bez potęgowania.'
        feedback: 'W dziedzinie $x \ge 0$ zachodzi $x = (\sqrt{x})^2$, więc podstawienie $t = \sqrt{x}$ sprowadza równanie wprost do równania kwadratowego.'
      - text: 'Dziedzina $x \ge 0$ i podstawienie $t = \sqrt{x} \ge 0$ dają $t^2 + 3t - 10 = 0$; po odrzuceniu $t_1 = -5$ zostaje $t_2 = 2$, czyli $x = 4$.'
        correct: true
    explanation: |
      W dziedzinie $x \ge 0$ przyjmujemy $t = \sqrt{x}$ z warunkiem $t \ge 0$, skąd otrzymujemy równanie:

      $$
      t^2 + 3t - 10 = 0
      $$

      Jego pierwiastki to $t_1 = -5$ (odrzucamy, bo $t \ge 0$) oraz $t_2 = 2$. Wracamy do niewiadomej $x$:

      $$
      \sqrt{x} = 2
      $$

      Podnosimy obie nieujemne strony do kwadratu:

      $$
      x = 4
      $$
  - question: 'Jakie są wszystkie pary rozwiązań układu równań $\begin{cases} y = x^2 - 4 \\ y = 2x - 1 \end{cases}$?'
    options:
      - text: '$(-1,\, -3)$ oraz $(3,\, 5)$'
        correct: true
      - text: '$(-1,\, 5)$ oraz $(3,\, -3)$'
        feedback: 'Pomieszano drugie współrzędne par! Dla $x = -1$ wzór $y = 2x - 1$ daje $y = -3$, a dla $x = 3$ daje $y = 5$.'
      - text: '$(1,\, -3)$ oraz $(-3,\, 5)$'
        feedback: 'Sprawdź znaki pierwiastków równania $x^2 - 2x - 3 = 0$: po rozłożeniu $(x - 3)(x + 1) = 0$ dostajemy $x = 3$ lub $x = -1$.'
      - text: 'Układ ma tylko jedno rozwiązanie: $(3,\, 5)$.'
        feedback: 'Równanie $x^2 - 2x - 3 = 0$ ma wyróżnik $\Delta = 16 > 0$, więc parabola i prosta przecinają się w dwóch punktach.'
    explanation: |
      Przyrównujemy prawe strony obu równań:

      $$
      x^2 - 4 = 2x - 1
      $$

      $$
      x^2 - 2x - 3 = 0
      $$

      Obliczamy wyróżnik $\Delta$:

      $$
      \Delta = (-2)^2 - 4 \cdot 1 \cdot (-3) = 16
      $$

      Otrzymujemy $x_1 = -1$ oraz $x_2 = 3$. Ze wzoru $y = 2x - 1$ obliczamy pary: dla $x_1 = -1$ otrzymujemy $y_1 = -3$, a dla $x_2 = 3$ otrzymujemy $y_2 = 5$.
  - question: 'Rozwiązując układ $\begin{cases} x - y = 2 \\ x^2 - y = 8 \end{cases}$, wyznaczono $y = x - 2$, a po podstawieniu do drugiego równania otrzymano $x_1 = -2$ oraz $x_2 = 3$. Który zestaw par stanowi poprawne rozwiązanie tego układu?'
    options:
      - text: '$(-2,\, 0)$ oraz $(3,\, 5)$'
        feedback: 'Do obliczenia $y$ użyto błędnego wzoru $y = x + 2$ zamiast $y = x - 2$. Sprawdź: dla $x = 3$ i $y = 5$ różnica $x - y = -2 \neq 2$.'
      - text: '$(-2,\, 1)$ oraz $(3,\, -4)$'
        feedback: 'Współrzędne $y$ zostały zamienione między parami! Dla $x = -2$ dostajemy $y = -2 - 2 = -4$, a nie $1$.'
      - text: '$(-2,\, -4)$ oraz $(3,\, 1)$'
        correct: true
      - text: '$(-4,\, -2)$ oraz $(1,\, 3)$'
        feedback: 'Zamieniono kolejność współrzędnych $x$ oraz $y$ w zapisie pary $(x,\, y)$.'
    explanation: |
      Z pierwszego równania $x - y = 2$ wyznaczamy $y = x - 2$. Po podstawieniu do $x^2 - y = 8$ dostajemy:

      $$
      x^2 - (x - 2) = 8
      $$

      $$
      x^2 - x - 6 = 0
      $$

      Stąd $x_1 = -2$ oraz $x_2 = 3$. Podstawiając do wzoru $y = x - 2$, dla $x_1 = -2$ otrzymujemy $y_1 = -4$, a dla $x_2 = 3$ otrzymujemy $y_2 = 1$. Poprawne pary to $(-2,\, -4)$ oraz $(3,\, 1)$.
```

## Podsumowanie

- Jeśli w równaniu powtarza się wyrażenie $W(x)$ w pierwszej i drugiej potędze, wprowadzamy zmienną pomocniczą $t = W(x)$ i sprowadzamy problem do równania kwadratowego $at^2 + bt + c = 0$.
- Przy podstawieniach $t = x^2$, $t = \sqrt{x}$ oraz $t = \lvert x \rvert$ zawsze dopisujemy warunek $t \ge 0$, aby od razu odrzucić ujemne pierwiastki pomocnicze i uniknąć fałszywych rozwiązań.
- Wyznaczenie wartości zmiennej pomocniczej $t$ nie kończy zadania – zawsze wracamy do równania z pierwotną niewiadomą $x$ i sprawdzamy przynależność wyników do dziedziny.
- W układach równań z jednym równaniem liniowym i jednym równaniem drugiego stopnia wyznaczamy z równania liniowego zmienną o współczynniku $1$ lub $-1$, a po podstawieniu rozwiązujemy otrzymane równanie kwadratowe.
- Rozwiązania układu równań zapisujemy zawsze jako uporządkowane pary $(x_1,\, y_1)$ i $(x_2,\, y_2)$, obliczając drugą współrzędną osobno dla każdego wyznaczonego pierwiastka.
