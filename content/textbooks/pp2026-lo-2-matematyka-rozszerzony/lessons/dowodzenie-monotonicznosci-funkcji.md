---
title: Dowodzenie monotoniczności funkcji zadanej wzorem
requirements: ["V.3"]
minutes: 45
status: szkic
goals:
  - zapiszesz definicję funkcji rosnącej i malejącej w przedziale za pomocą dowolnych argumentów $x_1 < x_2$,
  - przeprowadzisz dowód monotoniczności, badając znak różnicy $f(x_2) - f(x_1)$,
  - wykażesz, że funkcja $f(x) = \frac{x - 1}{x + 2}$ jest monotoniczna w przedziale $(-\infty, -2)$,
  - wyjaśnisz, dlaczego funkcja rosnąca w dwóch przedziałach nie musi być rosnąca w ich sumie.
keywords: [monotoniczność, funkcja rosnąca, funkcja malejąca, dowód z definicji, znak różnicy, funkcja wymierna]
---

## Dlaczego wykres nie wystarcza do badania monotoniczności

W fizyce, inżynierii i ekonomii często chcemy mieć stuprocentową pewność, że jedna wielkość zawsze rośnie lub zawsze maleje wraz z drugą. Taką własność funkcji nazywamy **monotonicznością** – funkcja jest monotoniczna w przedziale, gdy w całym tym przedziale zachowuje jeden stały kierunek zmian (stale rośnie albo stale maleje), bez ukrytych załamań.

Pewność co do monotoniczności gwarantuje na przykład, że krzywa kalibracji czujnika nie daje dwóch różnych wyników dla tej samej wartości pomiaru. W dalszej matematyce pozwala ona dowodzić, że równanie ma co najwyżej jedno rozwiązanie, oraz przygotowuje do analizy funkcji za pomocą pochodnych.

Dlaczego nie wystarczy spojrzeć na wykres? Narysuj w programie wykres funkcji $f(x) = x^3 - 0{,}01x$ dla $x$ od $-2$ do $2$. Na ekranie linia wygląda jak wykres funkcji stale rosnącej. Policz jednak dwie konkretne wartości:

$$
f(-0{,}05) = -0{,}000125 + 0{,}0005 = 0{,}000375, \qquad f(0) = 0
$$

Mamy $-0{,}05 < 0$, a mimo to $f(-0{,}05) > f(0)$. Na krótkim przedziale wokół zera wartości funkcji $f$ maleją – tak nieznacznie, że na rysunku dla $x \in \langle -2, 2 \rangle$ ten spadek jest zupełnie niewidoczny.

Wykres dobrze podpowiada, ale niczego nie dowodzi, ponieważ pokazuje skończenie wiele punktów z ograniczoną dokładnością. Aby mieć pewność, że dla każdej pary argumentów z przedziału większemu argumentowi odpowiada większa wartość funkcji, potrzebujemy **dowodu algebraicznego** dla dowolnych argumentów.

```recap
title: Zanim zaczniesz – odśwież fundamenty do dowodu monotoniczności
prompt: Dowód monotoniczności z definicji łączy pojęcie funkcji rosnącej i malejącej z rachunkiem na ułamkach oraz rozkładem wyrażeń na czynniki. Rozwiń potrzebną kartę, jeśli któryś z tych elementów wymaga przypomnienia.
tabs:
  - label: Monotoniczność z wykresu
    text: 'Funkcja $f$ jest rosnąca w przedziale $A$, gdy wraz ze wzrostem argumentu $x$ wartości $f(x)$ rosną – wykres funkcji wznosi się od lewej do prawej. Funkcja $f$ jest malejąca w przedziale $A$, gdy wraz ze wzrostem argumentu $x$ wartości $f(x)$ maleją – wykres opada. W dowodzie z definicji zastępujesz ocenę wzrokową ścisłym badaniem znaku różnicy $f(x_2) - f(x_1)$ dla dowolnych argumentów $x_1, x_2 \in A$ spełniających warunek $x_1 < x_2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Otwórz lekcję o funkcji i jej wykresie
  - label: Wspólny mianownik i odejmowanie ułamków
    text: 'Aby odjąć dwa wyrażenia wymierne $\frac{A}{B} - \frac{C}{D}$ (przy założeniach $B \neq 0$ oraz $D \neq 0$), sprowadzasz oba ułamki do wspólnego mianownika $B \cdot D$ i zapisujesz różnicę nad jedną kreską ułamkową: $\frac{A \cdot D - C \cdot B}{B \cdot D}$. Zawsze ujmuj iloczyn $C \cdot B$ w nawias, ponieważ minus przed drugim ułamkiem zmienia znak każdego wyrazu w jego liczniku.'
    link: /lekcja/pp2026-lo-2-matematyka-rozszerzony/dzialania-na-wyrazeniach-wymiernych
    linkLabel: Otwórz lekcję o działaniach na wyrażeniach wymiernych
  - label: Wzory skróconego mnożenia i wyłączanie czynnika
    text: 'W dowodach monotoniczności dążysz do wyłączenia czynnika $(x_2 - x_1)$ przed nawias, ponieważ z założenia $x_1 < x_2$ od razu znasz jego dodatni znak. Najczęściej używasz wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$ oraz wyłączania wspólnego czynnika $k \cdot a - k \cdot b = k(a - b)$ po odpowiednim pogrupowaniu wyrazów.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

## Definicja: dowolne dwa argumenty

```callout
kind: definicja
title: Funkcja rosnąca i malejąca w przedziale
text: |
  Niech przedział $A$ będzie zawarty w **dziedzinie** funkcji $f$ (czyli w zbiorze wszystkich argumentów $x$, dla których wzór funkcji ma sens liczbowy).

  Funkcja $f$ jest **rosnąca** w przedziale $A$, gdy dla dowolnych $x_1, x_2 \in A$:

  $$
  x_1 < x_2 \implies f(x_1) < f(x_2)
  $$

  Funkcja $f$ jest **malejąca** w przedziale $A$, gdy dla dowolnych $x_1, x_2 \in A$:

  $$
  x_1 < x_2 \implies f(x_1) > f(x_2)
  $$
```

Nierówność $f(x_1) < f(x_2)$ znaczy to samo co $f(x_2) - f(x_1) > 0$, a nierówność $f(x_1) > f(x_2)$ jest równoważna nierówności $f(x_2) - f(x_1) < 0$. Dlatego dowód monotoniczności zwykle sprowadza się do jednego pytania: **jaki znak ma różnica $f(x_2) - f(x_1)$**, gdy $x_1 < x_2$ oraz oba argumenty leżą w przedziale $A$?

```steps
title: Plan dowodu monotoniczności
steps:
  - text: 'Weź **dowolne** argumenty $x_1, x_2 \in A$ spełniające warunek $x_1 < x_2$. Nie wolno podstawiać konkretnych liczb – sprawdzenie kilku par niczego nie dowodzi.'
  - text: 'Oblicz różnicę $f(x_2) - f(x_1)$ i przekształć ją do iloczynu albo ilorazu prostych czynników.'
  - text: 'Ustal znak każdego czynnika. Wolno korzystać wyłącznie z założeń $x_1 < x_2$ oraz $x_1, x_2 \in A$.'
  - text: 'Na podstawie reguły znaków ustal znak całej różnicy $f(x_2) - f(x_1)$.'
  - title: Wniosek
    text: 'Jeśli różnica $f(x_2) - f(x_1)$ jest dodatnia dla każdej pary $x_1 < x_2$ z przedziału $A$, to funkcja $f$ jest rosnąca w $A$. Jeśli jest ujemna – funkcja $f$ jest malejąca w $A$.'
done: Rozumiem
```

## Dowód dla funkcji wymiernej

**Funkcja wymierna** to funkcja zapisana jako iloraz dwóch wielomianów, czyli ułamek ze zmienną $x$ w mianowniku. Z jej dziedziny zawsze wykluczamy liczby zerujące mianownik.

Wykażemy, że funkcja $f(x) = \frac{x - 1}{x + 2}$ (o dziedzinie $D = \mathbb{R} \setminus \{-2\}$) jest monotoniczna w przedziale $(-\infty, -2)$. Liczba $-2$ rozcina jej wykres na dwie osobne gałęzie – pionowa prosta $x = -2$ to **asymptota pionowa**, czyli graniczna linia, do której wykres zbliża się dowolnie blisko, lecz nigdy jej nie przecina. Zanim przejdziesz do rachunku, sprawdź na wykresie, jak zachowuje się znak różnicy dla kilku par argumentów.

```scene
model: matematyka/monotonicznosc-z-definicji
title: Znak różnicy f(x₂) − f(x₁)
caption: 'Przeciągnij uchwyty x₁ i x₂ na osi albo użyj suwaków. Pod wykresem różnica zapisana tak jak w dowodzie i znak każdego czynnika.'
height: 500
params: { funkcja: wymierna, przedzial: lewy, x1: -5, x2: -3 }
controls:
  - { id: x1, label: 'x₁', type: slider, min: -9, max: 5, step: 0.5, value: -5 }
  - { id: x2, label: 'x₂', type: slider, min: -9, max: 5, step: 0.5, value: -3 }
  - id: przedzial
    label: Przedział A
    type: choice
    value: lewy
    options: [{ value: lewy, label: '(−∞, −2)' }, { value: prawy, label: '(−2, +∞)' }]
steps:
  - title: Jedna para
    text: 'Dla $x_1 = -5$ i $x_2 = -3$: $f(-5) = 2$, $f(-3) = 4$. Większy argument, większa wartość. Ale to tylko jedna para.'
    focus: punkty
    state: { przedzial: lewy, x1: -5, x2: -3 }
  - title: Różnica jako ułamek
    text: 'Za chwilę policzymy, że $f(x_2) - f(x_1) = \frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}$. Znak różnicy zależy tylko od znaków trzech czynników.'
    focus: roznica
    state: { przedzial: lewy, x1: -5, x2: -3 }
  - title: Znaki czynników
    text: 'W przedziale $(-\infty, -2)$ każde $x$ jest mniejsze od $-2$, więc $x_1 + 2 < 0$ i $x_2 + 2 < 0$. Iloczyn dwóch liczb ujemnych jest dodatni, a $x_2 - x_1 > 0$. Różnica jest dodatnia – dla **każdej** pary.'
    focus: znaki
    state: { przedzial: lewy, x1: -8, x2: -2.5 }
  - title: Drugi przedział
    text: 'W $(-2, +\infty)$ oba czynniki $x_1 + 2$ i $x_2 + 2$ są dodatnie. Różnica też jest dodatnia – funkcja rośnie także w przedziale $(-2, +\infty)$.'
    focus: znaki
    state: { przedzial: prawy, x1: 0, x2: 3 }
  - title: Pułapka – dwie strony asymptoty
    text: 'Dla $x_1 = -3$ i $x_2 = 0$ mamy $f(-3) = 4$ i $f(0) = -\frac{1}{2}$. Jeden czynnik mianownika jest ujemny, drugi dodatni – różnica wychodzi ujemna.'
    focus: wniosek
    state: { przedzial: lewy, x1: -3, x2: 0 }
parts:
  - id: wykres
    name: Wykres
    text: 'Hiperbola o asymptotach $x = -2$ i $y = 1$, bo $f(x) = 1 - \frac{3}{x + 2}$.'
  - id: przedzial
    name: Przedział A
    text: 'Przedział, w którym badamy monotoniczność. Liczba $-2$ do niego nie należy.'
  - id: punkty
    name: Punkty wykresu
    text: 'Wartości funkcji dla wybranych $x_1$ i $x_2$.'
  - id: przyrosty
    name: Przyrosty
    text: 'Krok w prawo $x_2 - x_1$ (błękit) i zmiana wartości $f(x_2) - f(x_1)$ – zielona w górę, różowa w dół.'
  - id: roznica
    name: Różnica
    text: 'Wzór z dowodu – ułamek złożony z prostych czynników.'
  - id: znaki
    name: Znaki czynników
    text: 'Wartość i znak każdego czynnika dla bieżących $x_1$, $x_2$.'
  - id: wniosek
    name: Wniosek
    text: 'Znak różnicy i porównanie $f(x_1)$ z $f(x_2)$.'
```

```derivation
title: Dowód – funkcja rosnąca w (−∞, −2)
intro: 'Dziedzina funkcji to $D = \mathbb{R} \setminus \{-2\}$, więc dla $x_1, x_2 \in (-\infty, -2)$ oba mianowniki $x_1 + 2$ i $x_2 + 2$ są różne od zera. Niech $x_1 < x_2 < -2$.'
idea: 'Sprowadzamy ułamki do wspólnego mianownika. Licznik upraszcza się do $3(x_2 - x_1)$, a znaki czynników wynikają z założeń $x_1 < x_2 < -2$.'
steps:
  - eq: 'f(x_2) - f(x_1) = \frac{x_2 - 1}{x_2 + 2} - \frac{x_1 - 1}{x_1 + 2}'
    op: 'Sprowadzamy ułamki do wspólnego mianownika $(x_1 + 2)(x_2 + 2)$'
  - eq: '= \frac{(x_2 - 1)(x_1 + 2) - (x_1 - 1)(x_2 + 2)}{(x_1 + 2)(x_2 + 2)}'
    op: 'Wymnażamy nawiasy w liczniku'
  - eq: '= \frac{(x_1x_2 + 2x_2 - x_1 - 2) - (x_1x_2 + 2x_1 - x_2 - 2)}{(x_1 + 2)(x_2 + 2)}'
    op: 'Opuszczamy nawiasy w liczniku'
    why: 'Znak minus przed drugim nawiasem zmienia znak każdego jego wyrazu: $-(x_1x_2 + 2x_1 - x_2 - 2) = -x_1x_2 - 2x_1 + x_2 + 2$.'
  - eq: '= \frac{x_1x_2 + 2x_2 - x_1 - 2 - x_1x_2 - 2x_1 + x_2 + 2}{(x_1 + 2)(x_2 + 2)}'
    op: 'Redukujemy wyrazy podobne i wyłączamy $3$ przed nawias'
    why: 'Wyrazy $x_1x_2$ oraz $-2$ znoszą się z $-x_1x_2$ oraz $+2$; pozostaje $3x_2 - 3x_1 = 3(x_2 - x_1)$.'
  - eq: '= \frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}'
    op: 'Ustalamy znaki licznika i mianownika'
    why: 'Z $x_1 < x_2$ mamy $x_2 - x_1 > 0$, więc licznik $3(x_2 - x_1)$ jest dodatni. Z $x_1 < -2$ i $x_2 < -2$ wynikają nierówności $x_1 + 2 < 0$ i $x_2 + 2 < 0$, więc ich iloczyn w mianowniku jest dodatni.'
  - eq: 'f(x_2) - f(x_1) > 0'
    op: 'Przenosimy $f(x_1)$ na prawą stronę nierówności'
final: 'f(x_1) < f(x_2) \ \text{dla dowolnych} \ x_1 < x_2 < -2'
result: 'Funkcja $f$ jest **rosnąca** w przedziale $(-\infty, -2)$, a więc jest w nim monotoniczna. Ten sam rachunek pokazuje, że rośnie też w $(-2, +\infty)$ – tam oba czynniki mianownika są dodatnie.'
```

```callout
kind: uwaga
title: Rosnąca w dwóch przedziałach to nie to samo co rosnąca w ich sumie
text: 'Funkcja $f(x) = \frac{x - 1}{x + 2}$ rośnie w $(-\infty, -2)$ i rośnie w $(-2, +\infty)$, ale **nie** jest rosnąca w zbiorze $(-\infty, -2) \cup (-2, +\infty)$. Do obalenia tego przypuszczenia wystarczy jeden **kontrprzykład** (konkretna para liczb przecząca regule): $-3 < 0$, a $f(-3) = 4 > f(0) = -\frac{1}{2}$. Przyczynę widać we wzorze z dowodu: gdy $x_1$ i $x_2$ leżą po przeciwnych stronach asymptoty $x = -2$, czynniki $x_1 + 2$ i $x_2 + 2$ mają przeciwne znaki, więc mianownik jest ujemny.'
```

## Inne funkcje, ta sama metoda

Tę samą metodę zastosujesz do wielomianów, funkcji wymiernych oraz funkcji pierwiastkowych (zawierających pierwiastek ze zmiennej, np. $\sqrt{x}$). Działa ona wszędzie tam, gdzie różnicę $f(x_2) - f(x_1)$ da się zapisać jako iloczyn lub iloraz czynników o stałych znakach. Zwykle jednym z tych czynników jest $(x_2 - x_1)$, ponieważ dla $x_1 = x_2$ różnica $f(x_2) - f(x_1)$ wynosi zero.

Poniżej porównasz dwie znane krzywe: parabolę (wykres funkcji kwadratowej $f(x) = x^2 - 4x$) oraz **hiperbolę** (dwugałęziowy wykres funkcji $f(x) = \frac{2}{x}$, rozdzielony asymptotą w zerze).

```scene
model: matematyka/monotonicznosc-z-definicji
title: Funkcja kwadratowa i hiperbola
caption: 'Wybierz funkcję i przedział. Sprawdź, czy znak różnicy jest taki sam dla każdej pary x₁ < x₂ z przedziału.'
height: 500
params: { funkcja: kwadratowa, przedzial: prawy, x1: 3, x2: 5 }
controls:
  - id: funkcja
    label: Funkcja
    type: choice
    value: kwadratowa
    options: [{ value: kwadratowa, label: 'x² − 4x' }, { value: hiperbola, label: '2/x' }]
  - id: przedzial
    label: Przedział
    type: choice
    value: prawy
    options: [{ value: lewy, label: lewy }, { value: prawy, label: prawy }]
  - { id: x1, label: 'x₁', type: slider, min: -6, max: 7, step: 0.5, value: 3 }
  - { id: x2, label: 'x₂', type: slider, min: -6, max: 7, step: 0.5, value: 5 }
steps:
  - title: Parabola w ⟨2, +∞)
    text: 'Dla $f(x) = x^2 - 4x$ różnica to $(x_2 - x_1)(x_1 + x_2 - 4)$. Gdy $2 \le x_1 < x_2$, suma $x_1 + x_2$ jest większa od $4$ – oba czynniki dodatnie.'
    focus: znaki
    state: { funkcja: kwadratowa, przedzial: prawy, x1: 3, x2: 5 }
  - title: Parabola w (−∞, 2⟩
    text: 'Gdy $x_1 < x_2 \le 2$, suma $x_1 + x_2$ jest mniejsza od $4$. Drugi czynnik jest ujemny, różnica ujemna – funkcja maleje.'
    focus: znaki
    state: { funkcja: kwadratowa, przedzial: lewy, x1: -1, x2: 1 }
  - title: Hiperbola w (0, +∞)
    text: 'Dla $f(x) = \frac{2}{x}$ różnica to $\frac{-2(x_2 - x_1)}{x_1x_2}$. Dla dodatnich $x_1, x_2$ mianownik jest dodatni, a licznik ujemny – funkcja maleje.'
    focus: roznica
    state: { funkcja: hiperbola, przedzial: prawy, x1: 1, x2: 4 }
  - title: Twoja kolej
    text: 'Sprawdź hiperbolę w przedziale $(-\infty, 0)$. Jaki znak ma iloczyn $x_1x_2$, gdy oba argumenty są ujemne, i jaki znak ma wtedy cała różnica $f(x_2) - f(x_1)$?'
    state: { funkcja: hiperbola, przedzial: lewy, x1: -4, x2: -1 }
parts:
  - id: wykres
    name: Wykres
    text: 'Wykres wybranej funkcji.'
  - id: przedzial
    name: Przedział
    text: 'Przedział, w którym badamy monotoniczność.'
  - id: roznica
    name: Różnica
    text: 'Różnica $f(x_2) - f(x_1)$ rozłożona na czynniki.'
  - id: znaki
    name: Znaki czynników
    text: 'Znak każdego czynnika dla bieżących argumentów.'
  - id: wniosek
    name: Wniosek
    text: 'Porównanie $f(x_1)$ z $f(x_2)$.'
```

```recap
title: 'Przypomnienie w trakcie dowodu: minus przed nawiasem i nierówności'
prompt: 'W dowodzie monotoniczności funkcji kwadratowej odejmujesz całe wyrażenie $f(x_1)$ i wnioskujesz o znakach czynników z założenia $x_1 < x_2$. Rozwiń kartę, jeśli chcesz szybko odświeżyć te reguły.'
tabs:
  - label: Minus przed nawiasem przy liczeniu różnicy
    text: 'Gdy obliczasz różnicę $f(x_2) - f(x_1)$ dla funkcji $f(x) = x^2 - 4x$, całe wyrażenie $f(x_1)$ musisz wziąć w nawias: $(x_2^2 - 4x_2) - (x_1^2 - 4x_1)$. Znak minus przed nawiasem zmienia znak każdego składnika wewnątrz nawiasu, więc otrzymujesz $x_2^2 - 4x_2 - x_1^2 + 4x_1$, a nie $-4x_1$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i kolejności działań
  - label: 'Nierówność $x_1 < x_2$ i dodawanie nierówności stronami'
    text: 'Przeniesienie wyrazu $x_1$ na prawą stronę w nierówności $x_1 < x_2$ daje równoważną nierówność $x_2 - x_1 > 0$, która rozstrzyga o dodatnim znaku czynnika $(x_2 - x_1)$. Gdy ponadto wiesz, że $x_1 \ge 2$ oraz $x_2 > 2$, możesz dodać obie nierówności tego samego zwrotu stronami i otrzymać $x_1 + x_2 > 4$, czyli $x_1 + x_2 - 4 > 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach i równaniach kwadratowych
```

```derivation
title: Przykład 2 – funkcja kwadratowa
intro: 'Wykażemy, że funkcja $f(x) = x^2 - 4x$ jest rosnąca w przedziale $\langle 2, +\infty)$. Niech $x_1, x_2 \in \langle 2, +\infty)$ oraz $x_1 < x_2$.'
idea: 'Zapisujemy różnicę z nawiasami, grupujemy kwadraty i wyrazy liniowe osobno – oba fragmenty mają wspólny czynnik $(x_2 - x_1)$.'
steps:
  - eq: 'f(x_2) - f(x_1) = (x_2^2 - 4x_2) - (x_1^2 - 4x_1)'
    op: 'Opuszczamy nawiasy i grupujemy wyrazy'
    why: 'Minus przed drugim nawiasem zmienia znak obu składników: $-(x_1^2 - 4x_1) = -x_1^2 + 4x_1$.'
  - eq: '= (x_2^2 - x_1^2) - (4x_2 - 4x_1)'
    op: 'Rozkładamy różnicę kwadratów i wyłączamy $4$'
  - eq: '= (x_2 - x_1)(x_2 + x_1) - 4(x_2 - x_1)'
    op: 'Wyłączamy czynnik $(x_2 - x_1)$ przed nawias'
  - eq: '= (x_2 - x_1)(x_1 + x_2 - 4)'
    op: 'Ustalamy znak każdego czynnika'
    why: 'Z założenia $x_1 < x_2$ mamy $x_2 - x_1 > 0$. Z $x_1 \ge 2$ oraz $x_2 > x_1$ wynika $x_2 > 2$; po dodaniu obu nierówności stronami dostajemy $x_1 + x_2 > 4$, więc $x_1 + x_2 - 4 > 0$.'
  - eq: 'f(x_2) - f(x_1) > 0'
    op: 'Przenosimy $f(x_1)$ na prawą stronę nierówności'
final: 'f(x_1) < f(x_2), \ \text{czyli} \ f \ \text{jest rosnąca w} \ \langle 2, +\infty)'
```

## Ćwiczenia

```recap
title: 'Przypomnienie przed ćwiczeniami: różnica sześcianów i pierwiastki'
prompt: 'W zadaniach poniżej skorzystasz ze wzoru na różnicę sześcianów oraz z usuwania pierwiastków z licznika. Rozwiń kartę, jeśli potrzebujesz krótkiej powtórki.'
tabs:
  - label: Różnica sześcianów a³ − b³
    text: 'Dla dowolnych liczb rzeczywistych $a, b$ zachodzi wzór $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Przy badaniu monotoniczności wielomianów trzeciego stopnia pozwala on wyłączyć czynnik $(x_2 - x_1)$ z wyrażenia $x_2^3 - x_1^3$.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/wzory-skroconego-mnozenia-wyzszych-stopni
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia wyższych stopni
  - label: Dziedzina pierwiastka i mnożenie przez sumę pierwiastków
    text: 'Pierwiastek kwadratowy $\sqrt{x}$ jest określony dla $x \ge 0$, przy czym $\sqrt{x} \ge 0$ (a dla $x > 0$ zachodzi $\sqrt{x} > 0$). Ponieważ $(\sqrt{x_2} - \sqrt{x_1})(\sqrt{x_2} + \sqrt{x_1}) = x_2 - x_1$, pomnożenie i podzielenie różnicy pierwiastków przez ich dodatnią sumę $\sqrt{x_2} + \sqrt{x_1}$ uwalnia czynnik $(x_2 - x_1)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

```reveal
title: Zadanie 1 – funkcja malejąca
prompt: 'Wykaż, że funkcja $f(x) = \frac{2x + 1}{x - 3}$ jest malejąca w przedziale $(3, +\infty)$.'
hint: 'Sprowadź różnicę do wspólnego mianownika $(x_1 - 3)(x_2 - 3)$. Licznik powinien uprościć się do wielokrotności $x_2 - x_1$.'
idea: 'Niech $x_1, x_2 \in (3, +\infty)$ i $3 < x_1 < x_2$ (oba argumenty należą do dziedziny $D = \mathbb{R} \setminus \{3\}$). Liczymy różnicę i badamy znaki czynników.'
steps:
  - eq: 'f(x_2) - f(x_1) = \frac{2x_2 + 1}{x_2 - 3} - \frac{2x_1 + 1}{x_1 - 3}'
    op: 'Sprowadzamy ułamki do wspólnego mianownika $(x_1 - 3)(x_2 - 3)$'
  - eq: '= \frac{(2x_2 + 1)(x_1 - 3) - (2x_1 + 1)(x_2 - 3)}{(x_1 - 3)(x_2 - 3)}'
    op: 'Wymnażamy nawiasy w liczniku'
  - eq: '= \frac{(2x_1x_2 - 6x_2 + x_1 - 3) - (2x_1x_2 - 6x_1 + x_2 - 3)}{(x_1 - 3)(x_2 - 3)}'
    op: 'Opuszczamy nawiasy i redukujemy wyrazy podobne'
    why: 'Minus zmienia znaki w drugim nawiasie; wyrazy $2x_1x_2$ oraz $-3$ się znoszą, a z $-6x_2 + x_1 + 6x_1 - x_2$ zostaje $7x_1 - 7x_2$.'
  - eq: '= \frac{7x_1 - 7x_2}{(x_1 - 3)(x_2 - 3)}'
    op: 'Wyłączamy $-7$ przed nawias w liczniku'
  - eq: '= \frac{-7(x_2 - x_1)}{(x_1 - 3)(x_2 - 3)}'
    op: 'Ustalamy znaki licznika i mianownika'
    why: 'Ponieważ $x_1 < x_2$, mamy $x_2 - x_1 > 0$, więc licznik $-7(x_2 - x_1)$ jest ujemny. Ponieważ $x_1 > 3$ i $x_2 > 3$, oba czynniki mianownika $x_1 - 3$ oraz $x_2 - 3$ są dodatnie.'
  - eq: 'f(x_2) - f(x_1) < 0'
    op: 'Przenosimy $f(x_1)$ na prawą stronę nierówności'
final: 'f(x_1) > f(x_2), \ \text{czyli} \ f \ \text{jest malejąca w} \ (3, +\infty)'
```

```reveal
title: Zadanie 2 – funkcja rosnąca w całym zbiorze ℝ
prompt: 'Wykaż, że funkcja $f(x) = x^3 + x$ jest rosnąca w zbiorze $\mathbb{R}$.'
hint: 'Skorzystaj ze wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.'
idea: 'Niech $x_1, x_2 \in \mathbb{R}$ i $x_1 < x_2$. Wyłączamy $x_2 - x_1$, a o znaku drugiego czynnika rozstrzyga uzupełnienie do kwadratu.'
steps:
  - eq: '\begin{gathered} f(x_2) - f(x_1) = (x_2^3 + x_2) - (x_1^3 + x_1) \\ = (x_2^3 - x_1^3) + (x_2 - x_1) \end{gathered}'
    op: 'Rozkładamy różnicę sześcianów $x_2^3 - x_1^3$'
  - eq: '= (x_2 - x_1)(x_2^2 + x_1x_2 + x_1^2) + (x_2 - x_1)'
    op: 'Wyłączamy $(x_2 - x_1)$ przed nawias'
    why: 'Drugi składnik to $1 \cdot (x_2 - x_1)$, więc po wyłączeniu $(x_2 - x_1)$ w drugim nawiasie pojawia się składnik $+1$.'
  - eq: '= (x_2 - x_1)(x_2^2 + x_1x_2 + x_1^2 + 1)'
    op: 'Uzupełniamy drugi czynnik do kwadratu'
    why: 'Zapisujemy $x_2^2 + x_1x_2 + x_1^2 = \left(x_2 + \frac{x_1}{2}\right)^2 + \frac{3}{4}x_1^2 \ge 0$ jako sumę dwóch liczb nieujemnych. Po dodaniu $1$ drugi czynnik jest co najmniej równy $1$, więc jest dodatni.'
  - eq: '= (x_2 - x_1)\left[\left(x_2 + \frac{x_1}{2}\right)^2 + \frac{3}{4}x_1^2 + 1\right]'
    op: 'Ustalamy znak iloczynu'
    why: 'Pierwszy czynnik $(x_2 - x_1)$ jest dodatni z założenia $x_1 < x_2$, a drugi czynnik jest sumą liczb nieujemnych i liczby $1$, więc również jest dodatni.'
  - eq: 'f(x_2) - f(x_1) > 0'
    op: 'Przenosimy $f(x_1)$ na prawą stronę nierówności'
final: 'f(x_1) < f(x_2), \ \text{czyli} \ f \ \text{jest rosnąca w} \ \mathbb{R}'
```

```reveal
title: Zadanie 3 – pierwiastek
prompt: 'Wykaż, że funkcja $f(x) = \sqrt{x}$ jest rosnąca w przedziale $\langle 0, +\infty)$.'
hint: 'Pomnóż i podziel różnicę $\sqrt{x_2} - \sqrt{x_1}$ przez $\sqrt{x_2} + \sqrt{x_1}$.'
idea: 'Niech $0 \le x_1 < x_2$. Mnożenie licznika i mianownika przez $\sqrt{x_2} + \sqrt{x_1}$ zamienia różnicę pierwiastków na różnicę $x_2 - x_1$, której znak znamy.'
steps:
  - eq: 'f(x_2) - f(x_1) = \sqrt{x_2} - \sqrt{x_1}'
    op: 'Mnożymy i dzielimy przez sumę $\sqrt{x_2} + \sqrt{x_1}$'
    why: 'Z nierówności $0 \le x_1 < x_2$ wynika $x_2 > 0$, więc $\sqrt{x_2} > 0$ i $\sqrt{x_1} \ge 0$. Suma $\sqrt{x_2} + \sqrt{x_1}$ jest ściśle dodatnia nawet dla $x_1 = 0$, dlatego wolno przez nią rozszerzyć ułamek.'
  - eq: '= \frac{(\sqrt{x_2} - \sqrt{x_1})(\sqrt{x_2} + \sqrt{x_1})}{\sqrt{x_2} + \sqrt{x_1}}'
    op: 'Stosujemy w liczniku wzór $(a - b)(a + b) = a^2 - b^2$'
  - eq: '= \frac{x_2 - x_1}{\sqrt{x_2} + \sqrt{x_1}}'
    op: 'Ustalamy znaki licznika i mianownika'
    why: 'Licznik $x_2 - x_1$ jest dodatni z założenia $x_1 < x_2$, a mianownik $\sqrt{x_2} + \sqrt{x_1}$ jest dodatni, ponieważ $\sqrt{x_2} > 0$ i $\sqrt{x_1} \ge 0$.'
  - eq: 'f(x_2) - f(x_1) > 0'
    op: 'Przenosimy $f(x_1)$ na prawą stronę nierówności'
final: 'f(x_1) < f(x_2), \ \text{czyli} \ f \ \text{jest rosnąca w} \ \langle 0, +\infty)'
```

## Sprawdź się

```quiz
title: Dowody monotoniczności
questions:
  - question: 'Funkcja $f$ jest rosnąca w przedziale $A$, gdy:'
    options:
      - text: '$f(1) < f(2)$ i $f(2) < f(3)$ dla liczb z przedziału $A$'
        feedback: 'Sprawdzenie kilku par to za mało – między wybranymi punktami funkcja mogłaby maleć.'
      - text: 'dla dowolnych $x_1, x_2 \in A$ z $x_1 < x_2$ zachodzi $f(x_1) < f(x_2)$'
        correct: true
        feedback: 'To definicja – warunek musi zachodzić dla każdej pary argumentów z przedziału $A$.'
      - text: 'jej wykres w przedziale $A$ wygląda na rosnący'
        feedback: 'Wykres ma ograniczoną dokładność i może zmylić – jak dla funkcji $x^3 - 0{,}01x$ blisko zera.'
  - question: 'Wiadomo, że $f(x_2) - f(x_1) = \frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}$. Dla $-2 < x_1 < x_2$ różnica jest:'
    options:
      - text: 'ujemna, więc $f$ maleje w $(-2, +\infty)$'
        feedback: 'Dla $x > -2$ zachodzi $x + 2 > 0$, więc oba czynniki w mianowniku oraz licznik $3(x_2 - x_1)$ są dodatnie.'
      - text: 'raz dodatnia, raz ujemna'
        feedback: 'Znaki czynników wynikają z założeń $-2 < x_1 < x_2$ i są jednakowe dla każdej takiej pary.'
      - text: 'dodatnia, więc $f$ rośnie w $(-2, +\infty)$'
        correct: true
        feedback: 'Wszystkie trzy czynniki: $x_2 - x_1$, $x_1 + 2$ oraz $x_2 + 2$ są dodatnie, więc cała różnica jest dodatnia.'
  - question: 'Czy funkcja $f(x) = \frac{1}{x}$ jest malejąca w zbiorze $\mathbb{R} \setminus \{0\}$?'
    options:
      - text: 'tak, bo maleje w $(-\infty, 0)$ i w $(0, +\infty)$'
        feedback: 'Monotoniczność w dwóch rozłącznych przedziałach nie przenosi się na ich sumę.'
      - text: 'nie, bo $-1 < 1$, a $f(-1) < f(1)$'
        correct: true
        feedback: 'Wystarczy jeden kontrprzykład po obu stronach asymptoty: $f(-1) = -1 < 1 = f(1)$.'
      - text: 'tak, bo jej wykres na obu gałęziach opada'
        feedback: 'Każda gałąź opada osobno, ale między $x = -1$ a $x = 1$ wartość funkcji rośnie z $-1$ do $1$.'
  - question: 'Dla $f(x) = x^2$ mamy $f(x_2) - f(x_1) = (x_2 - x_1)(x_2 + x_1)$. W przedziale $(-\infty, 0\rangle$:'
    options:
      - text: '$x_1 + x_2 < 0$, więc $f$ jest malejąca'
        correct: true
        feedback: 'Dla $x_1 < x_2 \le 0$ jest $x_1 < 0$ i $x_2 \le 0$, więc suma $x_1 + x_2$ jest ujemna, a czynnik $x_2 - x_1$ jest dodatni.'
      - text: '$x_1 + x_2 > 0$, więc $f$ jest rosnąca'
        feedback: 'Suma dwóch liczb niedodatnich, z których jedna jest ujemna, musi być ujemna.'
      - text: 'znak sumy $x_1 + x_2$ zależy od wyboru $x_1$ i $x_2$'
        feedback: 'Ponieważ $x_1 < 0$ oraz $x_2 \le 0$, suma $x_1 + x_2$ jest zawsze ujemna dla dowolnej pary z $(-\infty, 0\rangle$.'
  - question: 'Który krok **nie** należy do dowodu monotoniczności z definicji?'
    options:
      - text: 'rozłożenie różnicy $f(x_2) - f(x_1)$ na czynniki'
        feedback: 'Rozkład na czynniki pozwala ustalić znak różnicy za pomocą reguły znaków.'
      - text: 'ustalenie znaku każdego czynnika z założeń $x_1 < x_2$ i $x_1, x_2 \in A$'
        feedback: 'To kluczowy krok dowodu, który przesądza o znaku całej różnicy.'
      - text: 'sprawdzenie nierówności dla $x_1 = 1$ i $x_2 = 2$'
        correct: true
        feedback: 'Konkretne liczby mogą posłużyć do kontrprzykładu, ale nigdy nie dowodzą własności dla całego przedziału.'
```

## Podsumowanie

- Funkcja jest rosnąca w przedziale $A$ zawartym w jej dziedzinie, gdy dla **dowolnych** $x_1 < x_2$ z $A$ zachodzi $f(x_1) < f(x_2)$; malejąca – gdy zachodzi $f(x_1) > f(x_2)$.
- Plan dowodu: bierzemy dowolne $x_1 < x_2$ z przedziału $A$, rozkładamy różnicę $f(x_2) - f(x_1)$ na czynniki i ustalamy znak każdego czynnika.
- Dla $f(x) = \frac{x - 1}{x + 2}$ różnica wynosi $\frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}$ i jest dodatnia w $(-\infty, -2)$ – funkcja jest tam rosnąca.
- Funkcja rosnąca (lub malejąca) w dwóch przedziałach nie musi być monotoniczna w ich sumie – do obalenia monotoniczności w sumie przedziałów wystarczy jeden kontrprzykład.
