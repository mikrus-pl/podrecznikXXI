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

## Wykres może zmylić

Narysuj w programie wykres funkcji $f(x) = x^3 - 0{,}01x$ dla $x$ od $-2$ do $2$. Wygląda jak wykres funkcji rosnącej. Ale policz dwie wartości:

$$
f(-0{,}05) = -0{,}000125 + 0{,}0005 = 0{,}000375, \qquad f(0) = 0
$$

Mamy $-0{,}05 < 0$, a mimo to $f(-0{,}05) > f(0)$. Na małym kawałku blisko zera funkcja maleje – tak nieznacznie, że na rysunku tego nie widać.

Wykres podpowiada, ale nie dowodzi. Rysunek pokazuje skończenie wiele punktów i ma ograniczoną dokładność. Żeby mieć pewność, że funkcja rośnie w **każdym** miejscu przedziału, potrzebny jest rachunek dla dowolnych argumentów.

```callout
kind: wskazowka
title: Na czym się opieramy
text: 'Odczytywanie monotoniczności z wykresu znasz z lekcji [Funkcja i jej wykres](/lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres). W dowodach odejmujemy wyrażenia wymierne – przypomnisz to sobie w lekcji [Działania na wyrażeniach wymiernych](/lekcja/pp2026-lo-2-matematyka-rozszerzony/dzialania-na-wyrazeniach-wymiernych).'
```

## Definicja: dowolne dwa argumenty

```callout
kind: definicja
title: Funkcja rosnąca i malejąca w przedziale
text: |
  Funkcja $f$ jest **rosnąca** w przedziale $A$, gdy dla dowolnych $x_1, x_2 \in A$:

  $$
  x_1 < x_2 \implies f(x_1) < f(x_2)
  $$

  Funkcja $f$ jest **malejąca** w przedziale $A$, gdy dla dowolnych $x_1, x_2 \in A$:

  $$
  x_1 < x_2 \implies f(x_1) > f(x_2)
  $$
```

Nierówność $f(x_1) < f(x_2)$ znaczy to samo co $f(x_2) - f(x_1) > 0$. Dlatego dowód zwykle sprowadza się do jednego pytania: **jaki znak ma różnica $f(x_2) - f(x_1)$**, gdy $x_1 < x_2$ i oba argumenty leżą w $A$?

```steps
title: Plan dowodu monotoniczności
steps:
  - text: 'Weź **dowolne** $x_1, x_2 \in A$ takie, że $x_1 < x_2$. Nie wolno podstawiać konkretnych liczb – sprawdzenie kilku par niczego nie dowodzi.'
  - text: 'Oblicz różnicę $f(x_2) - f(x_1)$ i przekształć ją do iloczynu albo ilorazu prostych czynników.'
  - text: 'Ustal znak każdego czynnika. Wolno korzystać tylko z tego, że $x_1 < x_2$ i że $x_1, x_2 \in A$.'
  - text: 'Na podstawie reguły znaków ustal znak całej różnicy.'
  - title: Wniosek
    text: 'Różnica zawsze dodatnia – funkcja rosnąca w $A$. Zawsze ujemna – malejąca w $A$.'
done: Rozumiem
```

## Przykład z podstawy programowej

Wykażemy, że funkcja $f(x) = \frac{x - 1}{x + 2}$ jest monotoniczna w przedziale $(-\infty, -2)$. Zanim zaczniesz rachunek, zobacz, jak zachowuje się znak różnicy dla kilku par argumentów.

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
    text: 'W $(-2, +\infty)$ oba czynniki $x_1 + 2$ i $x_2 + 2$ są dodatnie. Różnica też jest dodatnia – funkcja rośnie także tutaj.'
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
intro: 'Niech $x_1, x_2 \in (-\infty, -2)$ i $x_1 < x_2$. Badamy znak różnicy $f(x_2) - f(x_1)$.'
idea: 'Sprowadzamy ułamki do wspólnego mianownika. Licznik upraszcza się do $3(x_2 - x_1)$, a znaki czynników wynikają z założeń $x_1 < x_2 < -2$.'
steps:
  - eq: 'f(x_2) - f(x_1) = \frac{x_2 - 1}{x_2 + 2} - \frac{x_1 - 1}{x_1 + 2}'
    op: 'Sprowadzamy do wspólnego mianownika $(x_1 + 2)(x_2 + 2)$'
  - eq: '= \frac{(x_2 - 1)(x_1 + 2) - (x_1 - 1)(x_2 + 2)}{(x_1 + 2)(x_2 + 2)}'
    op: 'Wymnażamy nawiasy w liczniku'
    why: '$(x_2 - 1)(x_1 + 2) = x_1x_2 + 2x_2 - x_1 - 2$, a $(x_1 - 1)(x_2 + 2) = x_1x_2 + 2x_1 - x_2 - 2$. Iloczyny $x_1x_2$ i liczby $-2$ się znoszą.'
  - eq: '= \frac{2x_2 - x_1 - 2x_1 + x_2}{(x_1 + 2)(x_2 + 2)}'
    op: 'Redukujemy wyrazy podobne'
  - eq: '= \frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}'
    op: 'Ustalamy znaki czynników'
    why: '$x_2 - x_1 > 0$, bo $x_1 < x_2$. Z $x_1 < -2$ i $x_2 < -2$ wynika $x_1 + 2 < 0$ i $x_2 + 2 < 0$, więc mianownik jest dodatni.'
  - eq: 'f(x_2) - f(x_1) > 0'
final: 'f(x_1) < f(x_2) \ \text{dla dowolnych} \ x_1 < x_2 < -2'
result: 'Funkcja $f$ jest **rosnąca** w przedziale $(-\infty, -2)$, a więc monotoniczna. Ten sam rachunek pokazuje, że rośnie też w $(-2, +\infty)$ – tam oba czynniki mianownika są dodatnie.'
```

```callout
kind: uwaga
title: Rosnąca w dwóch przedziałach to nie to samo co rosnąca w ich sumie
text: 'Funkcja $f(x) = \frac{x - 1}{x + 2}$ rośnie w $(-\infty, -2)$ i rośnie w $(-2, +\infty)$, ale **nie** jest rosnąca w zbiorze $(-\infty, -2) \cup (-2, +\infty)$. Kontrprzykład: $-3 < 0$, a $f(-3) = 4 > f(0) = -\frac{1}{2}$. W dowodzie widać to od razu: gdy argumenty leżą po dwóch stronach $-2$, czynniki $x_1 + 2$ i $x_2 + 2$ mają różne znaki.'
```

## Inne funkcje, ta sama metoda

Metoda działa dla każdej funkcji, której różnicę $f(x_2) - f(x_1)$ da się rozłożyć na czynniki. Zwykle jednym z nich jest $x_2 - x_1$ – dla $x_1 = x_2$ różnica jest przecież zerem.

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
    text: 'Sprawdź hiperbolę w przedziale $(-\infty, 0)$. Jaki znak ma $x_1x_2$, gdy oba argumenty są ujemne? Co z tego wynika?'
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

```derivation
title: Przykład 2 – funkcja kwadratowa
intro: 'Wykażemy, że funkcja $f(x) = x^2 - 4x$ jest rosnąca w przedziale $\langle 2, +\infty)$. Niech $2 \le x_1 < x_2$.'
idea: 'Grupujemy kwadraty i wyrazy liniowe osobno – oba kawałki mają czynnik $x_2 - x_1$.'
steps:
  - eq: 'f(x_2) - f(x_1) = x_2^2 - x_1^2 - 4x_2 + 4x_1'
    op: 'Różnica kwadratów i wyłączenie $-4$'
  - eq: '= (x_2 - x_1)(x_2 + x_1) - 4(x_2 - x_1)'
    op: 'Wyłączamy $(x_2 - x_1)$ przed nawias'
  - eq: '= (x_2 - x_1)(x_1 + x_2 - 4)'
    op: 'Ustalamy znaki'
    why: '$x_2 - x_1 > 0$. Z $x_1 \ge 2$ i $x_2 > 2$ dostajemy $x_1 + x_2 > 4$, więc drugi czynnik też jest dodatni.'
  - eq: 'f(x_2) - f(x_1) > 0'
final: 'f \ \text{jest rosnąca w} \ \langle 2, +\infty)'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – funkcja malejąca
prompt: 'Wykaż, że funkcja $f(x) = \frac{2x + 1}{x - 3}$ jest malejąca w przedziale $(3, +\infty)$.'
hint: 'Sprowadź różnicę do wspólnego mianownika $(x_1 - 3)(x_2 - 3)$. Licznik powinien uprościć się do wielokrotności $x_2 - x_1$.'
idea: 'Niech $3 < x_1 < x_2$. Liczymy różnicę i badamy znaki czynników.'
steps:
  - eq: 'f(x_2) - f(x_1) = \frac{(2x_2 + 1)(x_1 - 3) - (2x_1 + 1)(x_2 - 3)}{(x_1 - 3)(x_2 - 3)}'
    op: 'Wymnażamy i redukujemy licznik'
    why: '$(2x_2 + 1)(x_1 - 3) = 2x_1x_2 - 6x_2 + x_1 - 3$, a $(2x_1 + 1)(x_2 - 3) = 2x_1x_2 - 6x_1 + x_2 - 3$. Po odjęciu zostaje $7x_1 - 7x_2$.'
  - eq: '= \frac{-7(x_2 - x_1)}{(x_1 - 3)(x_2 - 3)}'
    op: 'Ustalamy znaki'
    why: '$x_2 - x_1 > 0$, więc licznik jest ujemny. Z $x_1 > 3$ i $x_2 > 3$ oba czynniki mianownika są dodatnie.'
  - eq: 'f(x_2) - f(x_1) < 0'
final: 'f \ \text{jest malejąca w} \ (3, +\infty)'
```

```reveal
title: Zadanie 2 – funkcja rosnąca w całym zbiorze ℝ
prompt: 'Wykaż, że funkcja $f(x) = x^3 + x$ jest rosnąca w zbiorze $\mathbb{R}$.'
hint: 'Skorzystaj ze wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.'
idea: 'Niech $x_1 < x_2$. Wyłączamy $x_2 - x_1$, a o znaku drugiego czynnika rozstrzyga suma kwadratów.'
steps:
  - eq: 'f(x_2) - f(x_1) = x_2^3 - x_1^3 + x_2 - x_1'
    op: 'Różnica sześcianów i wyłączenie $(x_2 - x_1)$'
  - eq: '= (x_2 - x_1)(x_2^2 + x_1x_2 + x_1^2 + 1)'
    op: 'Badamy drugi czynnik'
    why: 'Uzupełniamy do kwadratu: $x_2^2 + x_1x_2 + x_1^2 = \left(x_2 + \frac{x_1}{2}\right)^2 + \frac{3}{4}x_1^2 \ge 0$. Po dodaniu $1$ czynnik jest dodatni.'
  - eq: 'f(x_2) - f(x_1) > 0'
final: 'f \ \text{jest rosnąca w} \ \mathbb{R}'
```

```reveal
title: Zadanie 3 – pierwiastek
prompt: 'Wykaż, że funkcja $f(x) = \sqrt{x}$ jest rosnąca w przedziale $\langle 0, +\infty)$.'
hint: 'Pomnóż i podziel różnicę $\sqrt{x_2} - \sqrt{x_1}$ przez $\sqrt{x_2} + \sqrt{x_1}$.'
idea: 'Niech $0 \le x_1 < x_2$. Mnożenie przez $\frac{\sqrt{x_2} + \sqrt{x_1}}{\sqrt{x_2} + \sqrt{x_1}}$ zamienia różnicę pierwiastków na różnicę $x_2 - x_1$, której znak znamy.'
steps:
  - eq: '\sqrt{x_2} - \sqrt{x_1} = \frac{(\sqrt{x_2} - \sqrt{x_1})(\sqrt{x_2} + \sqrt{x_1})}{\sqrt{x_2} + \sqrt{x_1}}'
    op: 'W liczniku wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'Mianownik jest dodatni, bo $x_2 > 0$, więc $\sqrt{x_2} > 0$. Wolno przez niego mnożyć i dzielić.'
  - eq: '= \frac{x_2 - x_1}{\sqrt{x_2} + \sqrt{x_1}} > 0'
final: 'f \ \text{jest rosnąca w} \ \langle 0, +\infty)'
```

## Sprawdź się

```quiz
title: Dowody monotoniczności
questions:
  - question: 'Funkcja $f$ jest rosnąca w przedziale $A$, gdy:'
    options:
      - text: 'dla dowolnych $x_1, x_2 \in A$ z $x_1 < x_2$ zachodzi $f(x_1) < f(x_2)$'
        correct: true
        feedback: 'To definicja – warunek ma zachodzić dla każdej pary.'
      - text: '$f(1) < f(2)$ i $f(2) < f(3)$ dla liczb z przedziału $A$'
        feedback: 'Kilka par to za mało. Między sprawdzonymi punktami funkcja mogłaby maleć.'
      - text: 'jej wykres w przedziale $A$ wygląda na rosnący'
        feedback: 'Wykres podpowiada, ale może zmylić – jak dla $x^3 - 0{,}01x$ blisko zera.'
  - question: 'Wiadomo, że $f(x_2) - f(x_1) = \frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}$. Dla $-2 < x_1 < x_2$ różnica jest:'
    options:
      - text: 'dodatnia, więc $f$ rośnie w $(-2, +\infty)$'
        correct: true
        feedback: 'Wszystkie trzy czynniki są dodatnie.'
      - text: 'ujemna, więc $f$ maleje w $(-2, +\infty)$'
        feedback: 'Dla $x > -2$ jest $x + 2 > 0$ – mianownik jest dodatni.'
      - text: 'raz dodatnia, raz ujemna'
        feedback: 'Znaki czynników wynikają z założeń i są takie same dla każdej pary.'
  - question: 'Czy funkcja $f(x) = \frac{1}{x}$ jest malejąca w zbiorze $\mathbb{R} \setminus \{0\}$?'
    options:
      - text: 'nie, bo $-1 < 1$, a $f(-1) < f(1)$'
        correct: true
        feedback: 'Wystarczy jeden kontrprzykład. Funkcja maleje w każdym z przedziałów osobno, ale nie w ich sumie.'
      - text: 'tak, bo maleje w $(-\infty, 0)$ i w $(0, +\infty)$'
        feedback: 'Monotoniczność w dwóch przedziałach nie przenosi się na ich sumę.'
      - text: 'tak, bo jej wykres opada'
        feedback: 'Porównaj $f(-1) = -1$ i $f(1) = 1$.'
  - question: 'Dla $f(x) = x^2$ mamy $f(x_2) - f(x_1) = (x_2 - x_1)(x_2 + x_1)$. W przedziale $(-\infty, 0\rangle$:'
    options:
      - text: '$x_1 + x_2 < 0$, więc $f$ jest malejąca'
        correct: true
        feedback: 'Dla $x_1 < x_2 \le 0$ suma jest ujemna, a $x_2 - x_1 > 0$.'
      - text: '$x_1 + x_2 > 0$, więc $f$ jest rosnąca'
        feedback: 'Suma dwóch liczb niedodatnich, z których jedna jest ujemna, jest ujemna.'
  - question: 'Który krok **nie** należy do dowodu monotoniczności z definicji?'
    options:
      - text: 'sprawdzenie nierówności dla $x_1 = 1$ i $x_2 = 2$'
        correct: true
        feedback: 'Konkretne liczby mogą posłużyć do kontrprzykładu, ale nie do dowodu.'
      - text: 'rozłożenie różnicy $f(x_2) - f(x_1)$ na czynniki'
        feedback: 'To właśnie pozwala ustalić znak różnicy.'
      - text: 'ustalenie znaku każdego czynnika z założeń $x_1 < x_2$ i $x_1, x_2 \in A$'
        feedback: 'To kluczowy krok dowodu.'
```

## Podsumowanie

- Funkcja jest rosnąca w $A$, gdy dla **dowolnych** $x_1 < x_2$ z $A$ jest $f(x_1) < f(x_2)$; malejąca – gdy $f(x_1) > f(x_2)$.
- Dowód: bierzemy dowolne $x_1 < x_2$ z $A$, rozkładamy $f(x_2) - f(x_1)$ na czynniki i ustalamy znak każdego z nich.
- Dla $f(x) = \frac{x - 1}{x + 2}$ różnica wynosi $\frac{3(x_2 - x_1)}{(x_1 + 2)(x_2 + 2)}$ i jest dodatnia w $(-\infty, -2)$ – funkcja jest tam rosnąca.
- Funkcja monotoniczna w dwóch przedziałach nie musi być monotoniczna w ich sumie – wystarczy jeden kontrprzykład.
