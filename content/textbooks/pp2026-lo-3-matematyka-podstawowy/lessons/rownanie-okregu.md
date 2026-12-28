---
title: Równanie okręgu (x − a)² + (y − b)² = r²
requirements: ["IX.4"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz równanie okręgu ze wzoru na odległość punktów (twierdzenia Pitagorasa),
  - odczytasz z równania środek i promień okręgu i zapiszesz równanie okręgu o danym środku i promieniu,
  - sprawdzisz, czy punkt leży na okręgu, wewnątrz koła czy na zewnątrz,
  - wyznaczysz punkty wspólne okręgu z osiami układu i okrąg styczny do osi.
keywords: [równanie okręgu, środek okręgu, promień, odległość punktów, twierdzenie Pitagorasa, okrąg styczny do osi]
---

## Zasięg nadajnika

Stacje bazowe sieci komórkowej, radary lotnicze i systemy kolizji w grach komputerowych ciągle sprawdzają to samo: czy dany obiekt znajduje się w określonej odległości od punktu centralnego. Wyobraź sobie nadajnik radiowy stojący w punkcie $S = (2, -1)$ na mapie z siatką kilometrową, który sięga dokładnie $5\ \text{km}$. Dom Ani stoi w $(5, 3)$, dom Bartka w $(-1, 2)$, a dom Celiny w $(6, 3)$.

Kto ma sygnał na samej granicy zasięgu, kto w środku, a kto poza nim? Granica zasięgu to okrąg o środku $S$ i promieniu $5$. Na tej lekcji opiszesz każdy okrąg jednym krótkim równaniem – i nauczysz się sprawdzać położenie punktów oraz wyznaczać punkty przecięcia z osiami samym rachunkiem, bez cyrkla.

```recap
title: Zanim zaczniesz – przypomnij sobie odległość punktów i Pitagorasa
prompt: Wybierz kartę, aby odświeżyć narzędzia potrzebne do wyprowadzenia równania okręgu.
tabs:
  - label: Odległość dwóch punktów
    text: 'Odległość punktów $A = (x_A, y_A)$ i $B = (x_B, y_B)$ w układzie współrzędnych wynosi $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości punktów
  - label: Twierdzenie Pitagorasa
    text: 'W trójkącie prostokątnym suma kwadratów długości przyprostokątnych jest równa kwadratowi długości przeciwprostokątnej: $a^2 + b^2 = c^2$.'
    link: /lekcja/pp2026-sp-8-matematyka/pitagoras-skad-ten-wzor
    linkLabel: Wróć do twierdzenia Pitagorasa
  - label: Wartość bezwzględna jako odległość
    text: 'Wartość bezwzględna $\lvert x \rvert$ to odległość liczby $x$ od zera na osi liczbowej. Dzięki niej odległość środka okręgu $(a, b)$ od osi układu to zawsze liczba nieujemna: $\lvert b \rvert$ od osi $x$ i $\lvert a \rvert$ od osi $y$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej
```

## Okrąg to punkty w jednej odległości od środka

Uporządkujmy najpierw różnicę między dwoma często mylonymi pojęciami. **Okrąg** o **środku** $S = (a, b)$ i **promieniu** $r > 0$ to sama linia brzegowa – zbiór wszystkich punktów płaszczyzny odległych od $S$ dokładnie o $r$. Natomiast **koło** to okrąg razem z całym jego wnętrzem (czyli punkty odległe od $S$ o najwyżej $r$).

W **układzie współrzędnych** (płaszczyźnie z dwiema prostopadłymi osiami $OX$ i $OY$) odległość między środkiem $S = (a, b)$ a dowolnym punktem $P = (x, y)$ obliczysz z **twierdzenia Pitagorasa**. Poziomy krok $\lvert x - a \rvert$ i pionowy krok $\lvert y - b \rvert$ są przyprostokątnymi trójkąta prostokątnego, a odcinek $SP$ jego przeciwprostokątną. Dlatego kwadrat odległości wynosi:

$$
\lvert SP \rvert^2 = (x - a)^2 + (y - b)^2
$$

Porównując tę sumę z $r^2$, od razu wiemy, gdzie leży punkt $P$: gdy suma jest równa $r^2$, punkt leży **na okręgu**; gdy jest mniejsza, leży **wewnątrz koła**; gdy większa – **na zewnątrz**. Sprawdź tę zasadę dla trzech domów w scenie poniżej.

```scene
model: matematyka/okrag-rownanie
title: Okrąg zasięgu nadajnika
caption: 'Przeciągnij punkt P po kratkach albo użyj suwaków. Błękitny odcinek to krok w poziomie, fioletowy – w pionie. Nad rysunkiem rachunek z twierdzenia Pitagorasa.'
height: 480
params: { a: 2, b: -1, r: 5, px: 5, py: 3, trojkat: true }
controls:
  - { id: px, label: 'P: współrzędna x', type: slider, min: -6, max: 8, step: 1, value: 5 }
  - { id: py, label: 'P: współrzędna y', type: slider, min: -6, max: 6, step: 1, value: 3 }
steps:
  - title: Dom Ani
    text: 'Od $S = (2, -1)$ do $P = (5, 3)$ jest $3$ w prawo i $4$ w górę. Kwadrat odległości: $3^2 + 4^2 = 25 = 5^2$. Dom Ani leży dokładnie na granicy zasięgu.'
    focus: trojkat
    state: { px: 5, py: 3 }
  - title: Dom Bartka
    text: 'Do $P = (-1, 2)$ jest $3$ w lewo i $3$ w górę: $3^2 + 3^2 = 18 < 25$. Odległość jest mniejsza od $5$ – Bartek ma zasięg.'
    focus: rachunek
    state: { px: -1, py: 2 }
  - title: Dom Celiny
    text: 'Do $P = (6, 3)$: $4^2 + 4^2 = 32 > 25$. Celina mieszka poza zasięgiem.'
    focus: rachunek
    state: { px: 6, py: 3 }
  - title: Każdy punkt okręgu
    text: 'Punkt $P = (x, y)$ leży na okręgu, gdy $(x - 2)^2 + (y + 1)^2 = 25$. To jest **równanie okręgu**. Sprawdź punkt $(-2, 2)$: $16 + 9 = 25$.'
    focus: rownanie
    state: { px: -2, py: 2 }
  - title: Twoja kolej
    text: 'Znajdź wszystkie punkty o obu współrzędnych całkowitych, które leżą na tym okręgu. Wskazówka: $25 = 0 + 25 = 9 + 16 = 16 + 9 = 25 + 0$.'
    state: { px: 7, py: -1 }
parts:
  - id: srodek
    name: Środek S
    text: 'Nadajnik. Jego współrzędne to $a$ i $b$ w równaniu okręgu.'
  - id: okrag
    name: Okrąg
    text: 'Wszystkie punkty odległe od $S$ dokładnie o $r$.'
  - id: promien
    name: Promień
    text: 'Odległość od środka do dowolnego punktu okręgu.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go – rachunek nad rysunkiem zmienia się razem z nim.'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Przyprostokątne $|x - a|$ i $|y - b|$, przeciwprostokątna $|SP|$. Stąd $|SP|^2 = (x - a)^2 + (y - b)^2$.'
  - id: rachunek
    name: Rachunek
    text: 'Kwadrat odległości $|SP|^2$ porównany z $r^2$: równe – na okręgu, mniejszy – wewnątrz, większy – na zewnątrz.'
  - id: rownanie
    name: Równanie okręgu
    text: 'Warunek, który spełniają dokładnie punkty okręgu.'
```

```steps
title: Od odległości do równania
steps:
  - text: 'Niech środek to $S = (a, b)$, a promień $r > 0$. Weź dowolny punkt $P = (x, y)$.'
  - text: 'Punkt $P$ leży na okręgu dokładnie wtedy, gdy $|SP| = r$.'
  - text: 'Ze wzoru na odległość: $\sqrt{(x - a)^2 + (y - b)^2} = r$.'
  - text: 'Obie strony są nieujemne, więc wolno je podnieść do kwadratu – nie zmieni to zbioru rozwiązań: $(x - a)^2 + (y - b)^2 = r^2$.'
  - title: Wniosek
    text: 'Każdy punkt okręgu spełnia to równanie, a każdy punkt spoza okręgu – nie. To równanie opisuje okrąg.'
done: Rozumiem
```

```callout
kind: definicja
title: Równanie okręgu
text: |
  Okrąg o środku $S = (a, b)$ i promieniu $r > 0$ ma równanie:

  $$
  (x - a)^2 + (y - b)^2 = r^2
  $$

  Punkt $P = (x_0, y_0)$ leży **na okręgu**, gdy $(x_0 - a)^2 + (y_0 - b)^2 = r^2$; **wewnątrz koła**, gdy ta suma jest mniejsza od $r^2$; **na zewnątrz**, gdy jest większa.
```

## Środek i promień z równania

Z równania odczytujemy środek i promień. Uważaj na dwie pułapki.

**Znak.** W równaniu stoją różnice $x - a$ i $y - b$. Zapis $(x + 3)^2$ to $(x - (-3))^2$, więc pierwsza współrzędna środka to $-3$. Zapis $x^2$ to $(x - 0)^2$ – współrzędna środka to $0$.

**Kwadrat promienia.** Po prawej stronie stoi $r^2$, a nie $r$. Dla prawej strony $16$ promień to $4$, a dla $8$ promień to $\sqrt{8} = 2\sqrt{2}$.

Z równania wyznaczysz też **punkty wspólne okręgu z osiami układu** (na osi $x$ druga współrzędna wynosi $y = 0$, a na osi $y$ pierwsza współrzędna wynosi $x = 0$). Gdy okrąg dotyka osi dokładnie w jednym punkcie i jej nie przecina, nazywamy go **okręgiem stycznym do osi** – wtedy jego promień jest dokładnie równy odległości środka od tej osi. Zobacz te przypadki na wykresie poniżej.

```scene
model: matematyka/okrag-rownanie
title: Równanie a położenie okręgu
caption: 'Suwakami przesuwasz środek i zmieniasz promień – równanie nad rysunkiem zmienia się razem z okręgiem. Przełącznik pokazuje punkty wspólne z osiami.'
height: 460
params: { a: -3, b: 1, r: 4, punkt: false, osie: false }
controls:
  - { id: a, label: 'Środek: a', type: slider, min: -5, max: 6, step: 1, value: -3 }
  - { id: b, label: 'Środek: b', type: slider, min: -4, max: 4, step: 1, value: 1 }
  - { id: r, label: 'Promień r', type: slider, min: 1, max: 6, step: 1, value: 4 }
  - { id: osie, label: 'Punkty wspólne z osiami', type: toggle, value: false }
steps:
  - title: Plus w nawiasie – środek po lewej
    text: 'Równanie $(x + 3)^2 + (y - 1)^2 = 16$. Środek to $S = (-3, 1)$, a promień $r = 4$, bo $4^2 = 16$.'
    focus: rownanie
    state: { a: -3, b: 1, r: 4, osie: false }
  - title: Brak nawiasu przy x
    text: 'Równanie $x^2 + (y + 2)^2 = 9$. Przy $x$ nie ma przesunięcia, więc środek leży na osi $y$: $S = (0, -2)$, $r = 3$.'
    focus: srodek
    state: { a: 0, b: -2, r: 3, osie: false }
  - title: Przecięcie z osią x
    text: 'Na osi $x$ jest $y = 0$. Dla okręgu $(x - 1)^2 + (y - 3)^2 = 25$: $(x - 1)^2 + 9 = 25$, więc $(x - 1)^2 = 16$ i $x = 5$ albo $x = -3$.'
    focus: przeciecia
    state: { a: 1, b: 3, r: 5, osie: true }
  - title: Okrąg styczny do osi
    text: 'Środek $(3, -2)$ i promień $2$ – tyle, ile odległość środka od osi $x$. Okrąg dotyka osi w jednym punkcie $(3, 0)$.'
    focus: przeciecia
    state: { a: 3, b: -2, r: 2, osie: true }
  - title: Twoja kolej
    text: 'Ustaw okrąg o środku $(-2, 2)$ styczny do osi $y$. Jaki musi być promień? Zapisz równanie i porównaj z napisem nad rysunkiem.'
    state: { a: 0, b: 0, r: 3, osie: true }
parts:
  - id: rownanie
    name: Równanie
    text: 'Zapis $(x - a)^2 + (y - b)^2 = r^2$ dla bieżącego środka i promienia.'
  - id: srodek
    name: Środek
    text: 'Jego współrzędne to liczby odejmowane od $x$ i od $y$ w nawiasach.'
  - id: okrag
    name: Okrąg
    text: 'Przesuwanie środka nie zmienia kształtu – zmienia tylko liczby w nawiasach.'
  - id: promien
    name: Promień
    text: 'Pierwiastek z prawej strony równania.'
  - id: przeciecia
    name: Punkty wspólne z osiami
    text: 'Na osi $x$ wstawiamy $y = 0$, na osi $y$ wstawiamy $x = 0$ i rozwiązujemy równanie.'
```

## Przykłady

```derivation
title: Przykład 1 – okrąg przez dany punkt
task: 'S = (-1, 4), \quad A = (2, 0) \in \text{okręgu}'
idea: 'Promień to odległość środka od dowolnego punktu okręgu – tu od punktu $A$. Do równania potrzebny jest jego kwadrat, więc pierwiastka nie trzeba liczyć.'
steps:
  - eq: 'r^2 = |SA|^2 = (2 - (-1))^2 + (0 - 4)^2'
    op: 'Liczymy'
  - eq: 'r^2 = 9 + 16 = 25'
    op: 'Wstawiamy $a = -1$, $b = 4$, $r^2 = 25$'
  - eq: '(x - (-1))^2 + (y - 4)^2 = 25'
final: '(x + 1)^2 + (y - 4)^2 = 25'
```

```derivation
title: Przykład 2 – środek i promień z równania
task: 'x^2 + (y + 3)^2 = 12'
idea: 'Zapisujemy oba nawiasy w postaci różnicy, żeby odczytać $a$ i $b$, a z prawej strony wyciągamy pierwiastek.'
steps:
  - eq: '(x - 0)^2 + (y - (-3))^2 = 12'
    op: 'Odczytujemy środek i liczymy promień'
  - eq: 'r = \sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}'
final: 'S = (0, -3), \quad r = 2\sqrt{3}'
```

```derivation
title: Przykład 3 – punkty wspólne z osią x
task: '(x - 1)^2 + (y - 3)^2 = 25, \quad y = 0'
idea: 'Punkty osi $x$ mają drugą współrzędną $0$. Wstawiamy $y = 0$ i rozwiązujemy równanie z jedną niewiadomą.'
steps:
  - eq: '(x - 1)^2 + 9 = 25'
    op: 'Odejmujemy $9$'
  - eq: '(x - 1)^2 = 16'
    op: 'Liczba w nawiasie to $4$ albo $-4$'
    why: 'Kwadrat równy $16$ mają dwie liczby: $4$ i $-4$.'
  - eq: 'x - 1 = 4 \quad \text{lub} \quad x - 1 = -4'
final: '(5, 0) \ \text{i} \ (-3, 0)'
```

```callout
kind: zapamietaj
title: Okrąg styczny do osi
text: 'Okrąg o środku $S = (a, b)$ jest styczny do osi $x$, gdy jego promień jest równy odległości środka od tej osi: $r = |b|$. Jest styczny do osi $y$, gdy $r = |a|$.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – środek i promień
prompt: 'Podaj środek i promień okręgu: a) $(x - 4)^2 + (y + 1)^2 = 49$, b) $(x + 2)^2 + y^2 = 5$, c) $x^2 + y^2 = 18$.'
hint: 'Zapisz nawiasy jako różnice. Promień to pierwiastek z prawej strony.'
parts:
  - label: 'a)'
    task: '(x - 4)^2 + (y - (-1))^2 = 49'
    steps:
      - eq: 'r = \sqrt{49} = 7'
    final: 'S = (4, -1), \quad r = 7'
  - label: 'b)'
    task: '(x - (-2))^2 + (y - 0)^2 = 5'
    steps:
      - eq: 'r = \sqrt{5}'
    final: 'S = (-2, 0), \quad r = \sqrt{5}'
  - label: 'c)'
    task: '(x - 0)^2 + (y - 0)^2 = 18'
    steps:
      - eq: 'r = \sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}'
    final: 'S = (0, 0), \quad r = 3\sqrt{2}'
```

```reveal
title: Zadanie 2 – okrąg o danej średnicy
prompt: 'Odcinek $AB$, gdzie $A = (-1, 2)$ i $B = (5, 10)$, jest średnicą okręgu. Napisz równanie tego okręgu.'
hint: 'Średnica to odcinek łączący dwa punkty okręgu i przechodzący przez jego środek. Środek okręgu jest więc środkiem średnicy $AB$, a promień stanowi połowę jej długości.'
parts:
  - label: 'Środek'
    task: 'S = \left(\frac{-1 + 5}{2}, \frac{2 + 10}{2}\right)'
    steps:
      - eq: 'S = (2, 6)'
    final: 'S = (2, 6)'
  - label: 'Promień'
    task: '|AB| = \sqrt{(5 - (-1))^2 + (10 - 2)^2}'
    steps:
      - eq: '|AB| = \sqrt{36 + 64} = \sqrt{100} = 10'
        op: 'Promień to połowa średnicy'
      - eq: 'r = 5'
    final: 'r = 5'
result: 'Równanie okręgu: $(x - 2)^2 + (y - 6)^2 = 25$.'
```

```reveal
title: Zadanie 3 – okrąg styczny do osi y
prompt: 'Napisz równanie okręgu o środku $S = (-4, 3)$, stycznego do osi $y$.'
hint: 'Jak daleko jest środek od osi $y$?'
idea: 'Okrąg dotyka osi $y$, więc promień jest równy odległości środka od tej osi: $r = |-4| = 4$.'
steps:
  - eq: '(x - (-4))^2 + (y - 3)^2 = 4^2'
final: '(x + 4)^2 + (y - 3)^2 = 16'
```

```reveal
title: Zadanie 4 – punkt z parametrem
prompt: 'Dla jakich wartości $m$ punkt $P = (m, 1)$ leży na okręgu $(x - 2)^2 + (y + 2)^2 = 25$?'
hint: 'Wstaw współrzędne punktu do równania.'
idea: 'Punkt leży na okręgu, gdy jego współrzędne spełniają równanie okręgu.'
steps:
  - eq: '(m - 2)^2 + (1 + 2)^2 = 25'
    op: 'Odejmujemy $9$'
  - eq: '(m - 2)^2 = 16'
    op: 'Liczba w nawiasie to $4$ albo $-4$'
  - eq: 'm - 2 = 4 \quad \text{lub} \quad m - 2 = -4'
final: 'm = 6 \quad \text{lub} \quad m = -2'
result: 'Są dwa takie punkty: $(6, 1)$ i $(-2, 1)$ – prosta $y = 1$ przecina okrąg w dwóch miejscach.'
```

## Sprawdź się

```quiz
title: Równanie okręgu
questions:
  - question: 'Okrąg $(x + 5)^2 + (y - 2)^2 = 9$ ma środek i promień:'
    options:
      - text: '$S = (-5, 2)$, $r = 3$'
        correct: true
        feedback: '$x + 5 = x - (-5)$, a $r = \sqrt{9}$.'
      - text: '$S = (5, -2)$, $r = 3$'
        feedback: 'W równaniu stoją różnice $x - a$ i $y - b$. Plus w nawiasie oznacza ujemną współrzędną środka.'
      - text: '$S = (-5, 2)$, $r = 9$'
        feedback: 'Po prawej stronie stoi kwadrat promienia.'
  - question: 'Które równanie opisuje okrąg o środku $(0, 0)$ i promieniu $4$?'
    options:
      - text: '$x^2 + y^2 = 16$'
        correct: true
        feedback: 'Dla $a = b = 0$ nawiasy znikają, a $r^2 = 16$.'
      - text: '$x^2 + y^2 = 4$'
        feedback: 'To okrąg o promieniu $2$.'
      - text: '$(x - 4)^2 + (y - 4)^2 = 0$'
        feedback: 'Ten zapis opisuje jeden punkt $(4, 4)$, a nie okrąg.'
  - question: 'Gdzie leży punkt $(1, 1)$ względem okręgu $x^2 + y^2 = 4$?'
    options:
      - text: 'wewnątrz koła'
        correct: true
        feedback: '$1^2 + 1^2 = 2 < 4$.'
      - text: 'na okręgu'
        feedback: 'Na okręgu suma kwadratów musiałaby być równa $4$.'
      - text: 'na zewnątrz'
        feedback: 'Suma kwadratów jest mniejsza od $r^2 = 4$.'
  - question: 'Czy okrąg $(x - 3)^2 + (y - 4)^2 = 25$ przechodzi przez początek układu?'
    options:
      - text: 'tak'
        correct: true
        feedback: 'Dla $(0, 0)$: $9 + 16 = 25$.'
      - text: 'nie'
        feedback: 'Wstaw $x = 0$ i $y = 0$: $(-3)^2 + (-4)^2 = 25$.'
  - question: 'Okrąg o środku $(2, -3)$ jest styczny do osi $x$. Jego promień to:'
    options:
      - text: '$3$'
        correct: true
        feedback: 'Odległość środka od osi $x$ to $|-3| = 3$.'
      - text: '$2$'
        feedback: '$2$ to odległość środka od osi $y$.'
      - text: '$-3$'
        feedback: 'Promień jest długością, więc jest dodatni.'
```

## Podsumowanie

- Okrąg o środku $S = (a, b)$ i promieniu $r$ to zbiór punktów odległych od $S$ o $r$. Jego równanie: $(x - a)^2 + (y - b)^2 = r^2$.
- Równanie wynika z twierdzenia Pitagorasa: przyprostokątne to $|x - a|$ i $|y - b|$, przeciwprostokątna to $r$.
- W nawiasach stoją różnice, więc $(x + 3)^2$ oznacza $a = -3$. Po prawej stronie jest $r^2$, a nie $r$.
- Wstawiając współrzędne punktu, sprawdzisz, czy leży na okręgu ($= r^2$), wewnątrz koła ($< r^2$) czy na zewnątrz ($> r^2$).
- Punkty wspólne z osią $x$ znajdziesz, wstawiając $y = 0$; z osią $y$ – wstawiając $x = 0$.
