---
title: 'Symetrie wykresów y = −f(x) i y = f(−x) oraz złożenia funkcji g(f(x))'
requirements: ["V.1", "V.2"]
minutes: 45
status: recenzja
goals:
  - rozróżnisz symetrię wykresu y = −f(x) względem osi OX od symetrii wykresu y = f(−x) względem osi OY oraz przewidzisz zmianę dziedziny, zbioru wartości i miejsc zerowych,
  - połączysz symetrie osiowe z przesunięciami wykresu bez błędu kolejności, wyłączając minus przed nawias w argumencie,
  - wyznaczysz wzór złożenia funkcji (g ∘ f)(x) = g(f(x)) oraz uzasadnisz na przykładzie, dlaczego kolejność składania funkcji ma znaczenie,
  - poprawnie wyznaczysz dziedzinę złożenia przed jakimkolwiek upraszczaniem wzoru.
keywords:
  - symetria względem osi OX
  - symetria względem osi OY
  - przekształcenia wykresu funkcji
  - kolejność przekształceń
  - złożenie funkcji
  - funkcja złożona
  - dziedzina złożenia
---

## Jeden znak minus i kolejność dwóch operacji – dlaczego detale zmieniają wszystko?

Przyjrzyj się dwóm wzorom zbudowanym na tej samej funkcji bazowej $f(x) = \sqrt{x}$:

$$
g(x) = -\sqrt{x} \qquad \text{oraz} \qquad h(x) = \sqrt{-x}
$$

W obu wzorach dopisano wyłącznie jeden znak minus, ale ich wykresy leżą w zupełnie innych ćwiartkach układu współrzędnych. Pierwsza funkcja przyjmuje argumenty nieujemne ($x \ge 0$) i zwraca wartości niedodatnie ($y \le 0$), natomiast druga przyjmuje wyłącznie argumenty niedodatnie ($x \le 0$) i zwraca wartości nieujemne ($y \ge 0$). O wszystkim decyduje to, czy minus stoi **przed całym wzorem funkcji**, czy **bezpośrednio przy argumencie $x$**.

Podobna wrażliwość na kolejność działań pojawia się wtedy, gdy wynik jednej funkcji przekazujesz natychmiast jako wejście do drugiej. Wyobraź sobie zakupy w sklepie internetowym z produktem za $100\text{ zł}$ i dwiema promocjami: kuponem obniżającym cenę o $20\text{ zł}$ (funkcja $f(x) = x - 20$) oraz rabatem $10\%$ (funkcja $g(x) = 0{,}9x$). Jeśli najpierw odejmiesz $20\text{ zł}$, a potem naliczysz $10\%$ rabatu, zapłacisz $0{,}9 \cdot (100 - 20) = 72\text{ zł}$. Jeśli odwrócisz kolejność – najpierw naliczysz $10\%$ rabatu, a potem odejmiesz $20\text{ zł}$ – zapłacisz $0{,}9 \cdot 100 - 20 = 70\text{ zł}$. Właśnie takie przekazywanie wyniku jednej funkcji do drugiej nazywamy **złożeniem funkcji**.

```recap
title: Zanim zaczniesz – przypomnij sobie wykres funkcji, przesunięcia, symetrie i dziedzinę
prompt: Rozwiń wybraną kartę, jeśli przed analizą symetrii i złożeń potrzebujesz odświeżyć podstawowe pojęcia o funkcjach.
tabs:
  - label: Funkcja, dziedzina i zbiór wartości
    text: 'Dziedzina $D_f$ to zbiór wszystkich argumentów $x$, dla których funkcja $f$ jest określona (można ją odczytać jako rzut wykresu na oś $OX$). Zbiór wartości $ZW_f$ to zbiór wszystkich otrzymywanych liczb $y = f(x)$ (rzut wykresu na oś $OY$). W całym podręczniku przedział domknięty zapisujemy jako $[a;\; b]$, co oznacza dokładnie to samo co $\langle a;\; b \rangle$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Otwórz lekcję o funkcji i jej wykresie
  - label: Przesuwanie wykresu funkcji
    text: 'Wykres funkcji $y = f(x - p) + q$ powstaje przez przesunięcie wykresu funkcji $y = f(x)$ o wektor $[p,\, q]$, czyli o $p$ jednostek wzdłuż osi $OX$ (dla $p > 0$ w prawo, dla $p < 0$ w lewo) oraz o $q$ jednostek wzdłuż osi $OY$ (dla $q > 0$ w górę, dla $q < 0$ w dół).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Otwórz lekcję o przesuwaniu wykresów
  - label: Symetria punktów względem osi
    text: 'Obrazem punktu $P = (x,\, y)$ w symetrii względem osi $OX$ jest punkt $P'' = (x,\, -y)$ (zmienia się wyłącznie druga współrzędna). Obrazem punktu $P = (x,\, y)$ w symetrii względem osi $OY$ jest punkt $P'' = (-x,\, y)$ (zmienia się wyłącznie pierwsza współrzędna).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Otwórz lekcję o symetriach w układzie współrzędnych
  - label: Wyznaczanie dziedziny
    text: 'W zbiorze liczb rzeczywistych trzy główne ograniczenia to: mianownik każdego ułamka musi być różny od zera ($\neq 0$), wyrażenie pod pierwiastkiem parzystego stopnia (na przykład $\sqrt{\dots}$) musi być nieujemne ($\ge 0$), a liczba logarytmowana w $\log_a w$ musi być ściśle dodatnia ($w > 0$).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o dziedzinie wyrażeń wymiernych
```

## Część A: Dwa lustra – symetria y = −f(x) oraz symetria y = f(−x)

Aby nigdy nie mylić dwóch symetrii osiowych wykresu, śledź zawsze **jeden konkretny punkt** $P = (x_0,\, y_0)$ należący do wykresu funkcji $f$, czyli spełniający równość $f(x_0) = y_0$.

- **W funkcji $g(x) = -f(x)$** dla tego samego argumentu $x_0$ obliczamy $g(x_0) = -f(x_0) = -y_0$. Punkt $(x_0,\, y_0)$ przechodzi więc w punkt $(x_0,\, -y_0)$. Pierwsza współrzędna pozostaje bez zmian, a druga zmienia znak na przeciwny – wykres odbija się jak w lustrze ustawionym wzdłuż **osi $OX$** (góra zamienia się z dołem).
- **W funkcji $h(x) = f(-x)$** chcemy, aby w nawiasie funkcji $f$ znalazła się liczba $x_0$. Musimy zatem wstawić w miejsce argumentu liczbę przeciwną $-x_0$, ponieważ $h(-x_0) = f\bigl(-(-x_0)\bigr) = f(x_0) = y_0$. Punkt $(x_0,\, y_0)$ przechodzi więc w punkt $(-x_0,\, y_0)$. Druga współrzędna pozostaje bez zmian, a pierwsza zmienia znak na przeciwny – wykres odbija się jak w lustrze ustawionym wzdłuż **osi $OY$** (lewo zamienia się z prawem).

Zbierzmy wszystkie konsekwencje obu odbić w jednej tabeli:

| Cecha wykresu | Funkcja $g(x) = -f(x)$ | Funkcja $h(x) = f(-x)$ |
|---|---|---|
| Oś symetrii (lustro) | oś pozioma $OX$ | oś pionowa $OY$ |
| Przekształcenie punktu | $(x,\, y) \mapsto (x,\, -y)$ | $(x,\, y) \mapsto (-x,\, y)$ |
| Dziedzina | bez zmian: $D_g = D_f$ | odbita względem zera: $x \in D_h \iff -x \in D_f$ |
| Zbiór wartości | odbity względem zera: $y \in ZW_g \iff -y \in ZW_f$ | bez zmian: $ZW_h = ZW_f$ |
| Miejsca zerowe | bez zmian (bo $-0 = 0$) | zmieniają znak: $x_0 \mapsto -x_0$ |

Sprawdź teraz oba odbicia na żywo na wykresie funkcji $f(x) = \sqrt{x}$ ze wstępu, a potem zwróć szczególną uwagę na kroki 4 i 5 pokazujące **pułapkę kolejności** przy łączeniu symetrii z przesunięciem poziomym.

```scene
model: matematyka/wykres-funkcji
title: Dwa lustra i przesunięcia – wykres √x punkt po punkcie
caption: 'Biały wykres to $f(x) = \sqrt{x}$ z punktami $(0, 0)$, $(1, 1)$ i $(4, 2)$, wykres w akcencie to jego obraz. Przy przejściu każdy punkt jedzie do swojego obrazu. Niebieski pas na osi $x$ to dziedzina obrazu, fioletowy pas na osi $y$ – jego zbiór wartości.'
height: 480
params: { funkcja: pierwiastek, odbicie: brak, p: 0, q: 0, srodek: 0 }
controls:
  - id: odbicie
    label: Przekształcenie
    type: choice
    value: brak
    options: [{ value: brak, label: 'f(x)' }, { value: ox, label: '−f(x)' }, { value: oy, label: 'f(−x)' }, { value: oba, label: '−f(−x)' }]
  - { id: p, label: 'Przesunięcie poziome p', type: slider, min: -4, max: 4, step: 1, value: 0 }
  - { id: q, label: 'Przesunięcie pionowe q', type: slider, min: -3, max: 3, step: 1, value: 0 }
steps:
  - title: Trzy punkty wykresu √x
    text: 'Śledzimy trzy punkty wykresu $f(x) = \sqrt{x}$: $(0, 0)$, $(1, 1)$ i $(4, 2)$, bo $\sqrt{1} = 1$ i $\sqrt{4} = 2$. Dziedzina i zbiór wartości to $[0;\; +\infty)$.'
    state: { odbicie: brak, p: 0, q: 0 }
  - title: 'y = −√x: lustro OX'
    text: 'Ten sam argument, przeciwna wartość: $(4, 2)$ przechodzi w $(4, -2)$, a $(1, 1)$ w $(1, -1)$. Zmienia się tylko druga współrzędna. Dziedzina zostaje, a zbiór wartości odbija się na $(-\infty;\; 0]$.'
    state: { odbicie: ox, p: 0, q: 0 }
  - title: 'y = √(−x): lustro OY'
    text: 'Żeby pod pierwiastkiem wyszło $4$, trzeba wstawić $x = -4$, więc $(4, 2)$ przechodzi w $(-4, 2)$. Zmienia się tylko pierwsza współrzędna. Dziedzina przeskakuje na $(-\infty;\; 0]$, a zbiór wartości zostaje.'
    state: { odbicie: oy, p: 0, q: 0 }
  - title: 'y = √(−x + 4): najpierw lustro, potem przesunięcie'
    text: 'Zapis $-x + 4 = -(x - 4)$ mówi: wykres $\sqrt{-x}$ (przerywany) przesuń o $4$ w prawo. Punkty $(0, 0)$, $(-1, 1)$, $(-4, 2)$ trafiają do $(4, 0)$, $(3, 1)$, $(0, 2)$, a dziedzina to $(-\infty;\; 4]$.'
    state: { odbicie: oy, p: 4, q: 0, odbicie0: oy, p0: 0, q0: 0 }
  - title: Pułapka kolejności
    text: 'Gdyby najpierw przesunąć $\sqrt{x}$ o $4$ w prawo, a dopiero potem odbić względem $OY$, powstałby wykres $\sqrt{-x - 4}$. Zaczyna się w $x = -4$, a nie w $x = 4$ – to inna funkcja.'
    state: { odbicie: oy, p: -4, q: 0 }
  - title: 'y = −√(−x + 4) + 2'
    text: 'Minus przed pierwiastkiem odbija wykres względem $OX$, a $+2$ podnosi go o $2$. Punkty $(4, 0)$, $(3, 1)$, $(0, 2)$ trafiają do $(4, 2)$, $(3, 1)$, $(0, 0)$. Dziedzina to $(-\infty;\; 4]$, zbiór wartości – $(-\infty;\; 2]$.'
    state: { odbicie: oba, p: 4, q: 2, odbicie0: oy, p0: 4, q0: 0 }
  - title: Twoja kolej
    text: 'Ustaw przyciskami i suwakami wykres $y = \sqrt{-x + 1} - 3$. Najpierw przewidź, dokąd trafią punkty $(0, 0)$, $(1, 1)$ i $(4, 2)$, a potem sprawdź na rysunku.'
    state: { odbicie: brak, p: 0, q: 0 }
parts:
  - id: wykres
    name: Wykres f
    text: '$f(x) = \sqrt{x}$ – punkt wyjścia.'
  - id: obraz
    name: Obraz
    text: 'Wykres po odbiciu i przesunięciach.'
  - id: poprzedni
    name: Poprzedni etap
    text: 'Wykres przed ostatnim przekształceniem – od jego punktów biegną strzałki.'
  - id: punkty
    name: Trzy punkty i ich obrazy
    text: 'Strzałki pokazują, dokąd przechodzą punkty $(0, 0)$, $(1, 1)$ i $(4, 2)$.'
  - id: dziedzina
    name: Dziedzina obrazu
    text: 'Pas na osi $x$: odbicie względem $OY$ przenosi dziedzinę na drugą stronę zera.'
  - id: zbior-wartosci
    name: Zbiór wartości obrazu
    text: 'Pas na osi $y$: odbicie względem $OX$ przenosi zbiór wartości na drugą stronę zera.'
```

```callout
kind: zapamietaj
title: Złota reguła łączenia odbicia względem osi OY z przesunięciem poziomym
text: |
  Gdy wewnątrz funkcji stoi wyrażenie z minusem przy $x$, na przykład $f(-x + 4)$, **zawsze wyłącz najpierw znak minus przed nawias**:

  $$
  -x + 4 = -(x - 4)
  $$

  Dopiero teraz widać bezpieczną kolejność dwóch operacji:
  1. Najpierw wykonaj symetrię względem osi $OY$: zamień $x$ na $-x$, otrzymując $f_1(x) = f(-x)$.
  2. Następnie przesuń wykres $f_1$ o wektor $[4,\, 0]$ (o $4$ jednostki w prawo): zamień $x$ na $(x - 4)$, otrzymując $f_1(x - 4) = f\bigl(-(x - 4)\bigr) = f(-x + 4)$.

  Zawsze sprawdź końcowy wykres na jednym punkcie kontrolnym, podstawiając jego współrzędną $x$ wprost do docelowego wzoru!
```

Przećwiczmy ten pełny schemat na funkcji zawierającej **obie symetrie i oba przesunięcia** naraz.

```derivation
title: 'Przykład 1: Od wykresu f(x) = √x do wykresu h(x) = −√(−x + 4) + 2'
task: 'h(x) = -\sqrt{-x + 4} + 2'
idea: 'Najpierw porządkujemy wyrażenie pod pierwiastkiem, wyłączając minus przed nawias: $-x + 4 = -(x - 4)$. Następnie budujemy wykres funkcji $h$ w czterech czytelnych etapach, śledząc na każdym etapie dziedzinę, zbiór wartości i trzy punkty charakterystyczne: $(0,\, 0)$, $(1,\, 1)$ oraz $(4,\, 2)$.'
steps:
  - text: 'Najpierw porządkujemy wyrażenie pod pierwiastkiem, wyłączając minus przed nawias, a następnie wybieramy funkcję bazową $f(x) = \sqrt{x}$.'
    eq: 'h(x) = -\sqrt{-x + 4} + 2 = -\sqrt{-(x - 4)} + 2'
    op: 'Zapisujemy własności wyjściowej funkcji $f(x) = \sqrt{x}$'
    why: 'Wyłączenie minusa przed nawias pozwala wykonać najpierw czyste odbicie względem osi $OY$, a dopiero potem przesunięcie poziome bez pomyłki w kierunku.'
  - text: 'Wykres funkcji $f(x) = \sqrt{x}$ przechodzi przez punkty $(0,\, 0)$, $(1,\, 1)$ oraz $(4,\, 2)$.'
    eq: '\begin{gathered} f(x) = \sqrt{x} \\ D_f = [0;\; +\infty), \qquad ZW_f = [0;\; +\infty) \end{gathered}'
    op: 'Etap 1: symetria względem osi $OY$ (zamiana $x$ na $-x$)'
    why: 'Odbicie względem osi $OY$ zmienia znak pierwszej współrzędnej każdego punktu wykresu według reguły $(x,\, y) \mapsto (-x,\, y)$.'
  - text: 'Punkty przechodzą według reguły $(x,\, y) \mapsto (-x,\, y)$: $(0,\, 0) \mapsto (0,\, 0)$, $(1,\, 1) \mapsto (-1,\, 1)$, $(4,\, 2) \mapsto (-4,\, 2)$.'
    eq: '\begin{gathered} f_1(x) = f(-x) = \sqrt{-x} \\ D_{f_1} = (-\infty;\; 0], \qquad ZW_{f_1} = [0;\; +\infty) \end{gathered}'
    op: 'Etap 2: przesunięcie o wektor $[4,\, 0]$ (o $4$ jednostki w prawo: zamiana $x$ na $x - 4$)'
    why: 'Zastępując $x$ przez $(x - 4)$ we wzorze $f_1(x) = \sqrt{-x}$, dostajemy $\sqrt{-(x - 4)} = \sqrt{-x + 4}$. Do każdej pierwszej współrzędnej dodajemy $4$.'
  - text: 'Nowe położenie punktów: $(0,\, 0) \mapsto (4,\, 0)$, $(-1,\, 1) \mapsto (3,\, 1)$, $(-4,\, 2) \mapsto (0,\, 2)$.'
    eq: '\begin{gathered} f_2(x) = f_1(x - 4) = \sqrt{-(x - 4)} = \sqrt{-x + 4} \\ D_{f_2} = (-\infty;\; 4], \qquad ZW_{f_2} = [0;\; +\infty) \end{gathered}'
    op: 'Etap 3: symetria względem osi $OX$ (dopisanie minusa przed całym wzorem)'
    why: 'Znak minus stoi przed pierwiastkiem, więc zmienia znak wyłącznie drugiej współrzędnej: $(x,\, y) \mapsto (x,\, -y)$. Dziedzina się nie zmienia, a zbiór wartości odbija się pod oś $OX$.'
  - text: 'Nowe położenie punktów: $(4,\, 0) \mapsto (4,\, 0)$, $(3,\, 1) \mapsto (3,\, -1)$, $(0,\, 2) \mapsto (0,\, -2)$.'
    eq: '\begin{gathered} f_3(x) = -f_2(x) = -\sqrt{-x + 4} \\ D_{f_3} = (-\infty;\; 4], \qquad ZW_{f_3} = (-\infty;\; 0] \end{gathered}'
    op: 'Etap 4: przesunięcie o wektor $[0,\, 2]$ (o $2$ jednostki w górę: dodanie $2$ do wartości)'
    why: 'Wykonujemy przesunięcie pionowe po odbiciu względem osi $OX$, ponieważ we wzorze $h(x) = -\sqrt{-x + 4} + 2$ znak minus dotyczy samego pierwiastka, a nie liczby $+2$.'
  - text: 'Końcowe punkty wykresu: $(4,\, 0) \mapsto (4,\, 2)$, $(3,\, -1) \mapsto (3,\, 1)$, $(0,\, -2) \mapsto (0,\, 0)$.'
    eq: 'h(x) = f_3(x) + 2 = -\sqrt{-x + 4} + 2'
    op: 'Sprawdzamy dziedzinę i zbiór wartości bezpośrednio ze wzoru funkcji $h$'
    why: 'Pod pierwiastkiem musi stać liczba nieujemna: $-x + 4 \ge 0 \iff -x \ge -4 \iff x \le 4$ (po podzieleniu przez $-1$ odwracamy znak nierówności!). Ponadto $\sqrt{-x + 4} \ge 0 \implies -\sqrt{-x + 4} \le 0 \implies -\sqrt{-x + 4} + 2 \le 2$.'
final: 'D_h = (-\infty;\; 4], \qquad ZW_h = (-\infty;\; 2]'
result: 'Kontrola algebraiczna: $h(4) = -\sqrt{0} + 2 = 2$, $h(3) = -\sqrt{1} + 2 = 1$ oraz $h(0) = -\sqrt{4} + 2 = -2 + 2 = 0$. Wszystkie trzy punkty oraz dziedzina i zbiór wartości zgadzają się w stu procentach.'
```

## Część B: Złożenie funkcji (g ∘ f)(x) = g(f(x)) i jego dziedzina

Zanim połączymy dwie funkcje w jedną „taśmę produkcyjną”, upewnij się, że podstawianie całego wyrażenia w miejsce argumentu funkcji nie sprawia żadnych trudności.

```recap
title: Zapis f(x) i podstawianie całego wyrażenia w miejsce argumentu
prompt: Rozwiń kartę, jeśli zapis w rodzaju g(x + 3) albo g(2x − 4) bywa mylący przy podstawianiu do wzoru.
tabs:
  - label: Litera x jako puste okienko we wzorze
    text: 'We wzorze funkcji, na przykład $g(x) = x^2 - 5x$, litera $x$ jest tylko miejscem na dowolny argument wejściowy: $g(\square) = (\square)^2 - 5 \cdot (\square)$. Gdy podstawiasz w to miejsce wyrażenie złożone, na przykład $x + 3$, zawsze wstawiasz je w nawiasie w każde okienko: $g(x + 3) = (x + 3)^2 - 5(x + 3)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków i wzorów
  - label: Kwadrat sumy i różnicy po podstawieniu
    text: 'Gdy podstawione wyrażenie trafia pod kwadrat, pamiętaj o pełnym wzorze skróconego mnożenia: $(x + 3)^2 = x^2 + 6x + 9$, a nie $x^2 + 9$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

Wyobraź sobie dwie maszyny ustawione jedna za drugą na taśmie produkcyjnej. Do **pierwszej maszyny** (funkcji $f$) wpada liczba $x$. Jeśli maszyna $f$ potrafi tę liczbę przetworzyć (czyli $x \in D_f$), wypuszcza wynik pośredni $f(x)$. Ten wynik trafia natychmiast na wejście **drugiej maszyny** (funkcji $g$). Jeśli maszyna $g$ akceptuje liczbę $f(x)$ (czyli $f(x) \in D_g$), otrzymujemy wynik końcowy $g\bigl(f(x)\bigr)$:

$$
x \;\xrightarrow{\;\text{najpierw } f\;}\; f(x) \;\xrightarrow{\;\text{potem } g\;}\; g\bigl(f(x)\bigr)
$$

```scene
model: matematyka/zlozenie-funkcji-maszyny
title: Dwie maszyny jedna za drugą
caption: 'Liczba $x$ wpada do pierwszej maszyny, a jej wynik od razu do drugiej. Na każdej maszynie widać, jakie liczby przyjmuje. Liczbę $x$ wybierasz suwakiem albo kliknięciem na osi pod maszynami, a kolejność maszyn – przyciskami.'
height: 480
params: { przyklad: kwadrat, kolejnosc: gf, x: 2, skrot: false, os: true }
controls:
  - id: kolejnosc
    label: Kolejność
    type: choice
    value: gf
    options: [{ value: gf, label: 'g(f(x))' }, { value: fg, label: 'f(g(x))' }]
  - { id: x, label: 'Liczba x na wejściu', type: slider, min: -3, max: 8, step: 0.5, value: 2 }
steps:
  - title: Najpierw f, potem g
    text: 'Liczba $2$ wpada do maszyny $f(x) = x + 3$ i wychodzi z niej $5$. Ta piątka trafia do maszyny $g(x) = x^2$, która oddaje $25$. Zapis $g\bigl(f(2)\bigr)$ czytamy od środka: najpierw $f$, potem $g$.'
    state: { przyklad: kwadrat, kolejnosc: gf, x: 2, skrot: false }
  - title: Zamiana kolejności
    text: 'Te same maszyny w odwrotnej kolejności: $2 \to 4 \to 7$. Inny wynik i inny wzór: $(x + 3)^2$ zamiast $x^2 + 3$. Złożenie nie jest przemienne.'
    state: { przyklad: kwadrat, kolejnosc: fg, x: 2, skrot: false }
  - title: Druga maszyna nie przyjmuje liczby
    text: 'Teraz $f(x) = 2x - 4$ i $g(x) = \sqrt{x}$. Maszyna $f$ przyjmuje każdą liczbę: $f(1) = -2$. Ale $g$ nie przyjmuje liczb ujemnych, więc $1$ zatrzymuje się na drugiej maszynie.'
    state: { przyklad: pierwiastek, kolejnosc: gf, x: 1, skrot: false }
  - title: Dziedzina złożenia na osi
    text: 'Na osi zaznaczono liczby, które przechodzą przez obie maszyny: $2x - 4 \ge 0$, czyli $x \ge 2$. To dziedzina złożenia, $[2;\; +\infty)$. Kliknij kilka liczb na osi i obserwuj maszyny.'
    state: { przyklad: pierwiastek, kolejnosc: gf, x: 4, skrot: false }
  - title: Odwrotna kolejność – inna dziedzina
    text: 'Gdy pierwsza działa $g(x) = \sqrt{x}$, liczby ujemne odpadają już na wejściu. Liczba $1$ przechodzi: $\sqrt{1} = 1$, a $f(1) = -2$. Dziedzina złożenia $f\bigl(g(x)\bigr)$ to $[0;\; +\infty)$.'
    state: { przyklad: pierwiastek, kolejnosc: fg, x: 1, skrot: false }
  - title: Pułapka uproszczonego wzoru
    text: 'Dla $f(x) = \frac{1}{x - 2}$ i $g(x) = \frac{1}{x}$ wzór $g\bigl(f(x)\bigr)$ upraszcza się do $x - 2$, który przyjmuje także liczbę $2$. Złożenie jej nie przyjmuje: $2$ zatrzymuje się już na pierwszej maszynie, bo $f(2) = \frac{1}{0}$.'
    state: { przyklad: ulamki, kolejnosc: gf, x: 2, skrot: true }
  - title: Twoja kolej
    text: 'Wybieraj liczby na osi i przełączaj kolejność maszyn. Zanim spojrzysz na wynik, przewidź, czy liczba przejdzie przez obie maszyny, a jeśli nie – na której się zatrzyma.'
    state: { przyklad: pierwiastek, kolejnosc: gf, x: 0, skrot: false }
parts:
  - id: wejscie
    name: Liczba na wejściu
    text: 'Liczba $x$, którą wrzucamy do pierwszej maszyny.'
  - id: maszyna-f
    name: Maszyna f
    text: 'Funkcja $f$ i liczby, które przyjmuje (jej dziedzina).'
  - id: maszyna-g
    name: Maszyna g
    text: 'Funkcja $g$ i liczby, które przyjmuje (jej dziedzina).'
  - id: posredni
    name: Wynik pośredni
    text: 'Wynik pierwszej maszyny – od razu trafia do drugiej.'
  - id: wynik
    name: Wynik złożenia
    text: 'Wartość złożenia albo „brak wyniku”, gdy liczba się zatrzymała.'
  - id: rachunek
    name: Rachunek
    text: 'Zapis od środka na zewnątrz albo powód, dla którego liczba nie przeszła.'
  - id: skrot
    name: Uproszczony wzór
    text: 'Ten sam wzór po uproszczeniu – przyjmuje liczby, których złożenie nie przyjmuje.'
  - id: dziedzina
    name: Dziedzina złożenia
    text: 'Liczby, które przechodzą przez obie maszyny. Różowe – te, które się zatrzymują.'
```

```callout
kind: definicja
title: Złożenie funkcji i dziedzina złożenia
text: |
  **Złożeniem funkcji $g$ z funkcją $f$** nazywamy funkcję oznaczaną symbolem $g \circ f$ (czytamy: „$g$ złożone z $f$” lub „$g$ od $f$”), określoną wzorem:

  $$
  (g \circ f)(x) = g\bigl(f(x)\bigr)
  $$

  Funkcję $f$ nazywamy **funkcją wewnętrzną** (działa jako pierwsza), a funkcję $g$ nazywamy **funkcją zewnętrzną** (działa jako druga).

  **Dziedzina złożenia $g \circ f$** składa się ze wszystkich liczb $x$, które spełniają **jednocześnie dwa warunki**:
  1. $x \in D_f$ (pierwsza maszyna potrafi policzyć $f(x)$), oraz
  2. $f(x) \in D_g$ (wynik pierwszej maszyny jest dozwolonym argumentem dla drugiej maszyny).

  Zapisujemy to zwięźle jako:

  $$
  D_{g \circ f} = \{x \in \mathbb{R} : x \in D_f \;\text{ oraz }\; f(x) \in D_g\}
  $$
```

### Dlaczego kolejność składania funkcji zmienia wynik?

Złożenie funkcji **nie jest przemienne**: w ogólności $(g \circ f)(x) \neq (f \circ g)(x)$. Zobacz to na najprostszym przykładzie dla dwóch funkcji określonych na całej osi rzeczywistej: $f(x) = x + 3$ (dodaje $3$) oraz $g(x) = x^2$ (podnosi do kwadratu).

- W złożeniu $(g \circ f)(x) = g\bigl(f(x)\bigr)$ najpierw dodajemy $3$, a potem podnosimy otrzymaną sumę do kwadratu:

$$
(g \circ f)(x) = g(x + 3) = (x + 3)^2 = x^2 + 6x + 9
$$

- W złożeniu $(f \circ g)(x) = f\bigl(g(x)\bigr)$ najpierw podnosimy liczbę $x$ do kwadratu, a dopiero potem dodajemy $3$:

$$
(f \circ g)(x) = f(x^2) = x^2 + 3
$$

Porównaj oba wyniki dla konkretnej liczby $x = 2$: otrzymujesz $(g \circ f)(2) = (2 + 3)^2 = 25$, natomiast $(f \circ g)(2) = 2^2 + 3 = 7$. Zawsze czytaj zapis $g\bigl(f(x)\bigr)$ **od środka na zewnątrz** (a zapis $g \circ f$ od prawej do lewej).

### Wyznaczanie dziedziny złożenia bez wpadania w pułapkę uproszczenia

Gdy w funkcjach $f$ lub $g$ pojawiają się pierwiastki albo ułamki z niewiadomą w mianowniku, warunek $f(x) \in D_g$ często zamienia się w nierówność liniową, wielomianową albo wymierną. Jeśli potrzebujesz szybkiego przypomnienia zasad wyznaczania dziedziny i rozwiązywania nierówności z ułamkami, rozwiń poniższą zakładkę.

```recap
title: Dziedzina pierwiastka i nierówności wymierne w dziedzinie złożenia
prompt: Rozwiń kartę, gdy warunek f(x) ∈ D_g prowadzi do nierówności z pierwiastkiem lub ułamkiem.
tabs:
  - label: Dziedzina pierwiastka i ułamka
    text: 'Dla funkcji $g(x) = \sqrt{x}$ dziedzina to $D_g = [0;\; +\infty)$, więc warunek $f(x) \in D_g$ oznacza nierówność $f(x) \ge 0$. Dla funkcji $g(x) = \frac{1}{x - a}$ dziedzina to $D_g = \mathbb{R} \setminus \{a\}$, więc warunek $f(x) \in D_g$ oznacza $f(x) \neq a$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Przypomnij dziedzinę wyrażeń wymiernych
  - label: Nierówność wymierna z warunku f(x) ≥ 0
    text: 'Jeśli warunek $f(x) \ge 0$ ma postać ułamka, na przykład $\frac{x + 1}{x - 3} \ge 0$, nigdy nie mnóż obu stron przez mianownik $x - 3$ (bo nie znasz jego znaku!). Wyznacz najpierw $x \neq 3$, a następnie zamień znak ilorazu na znak iloczynu $(x + 1)(x - 3) \ge 0$ i na końcu odrzuć $x = 3$.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wymierne-i-pulapka-mianownika
    linkLabel: Otwórz lekcję o nierównościach wymiernych
```

Zobaczmy teraz w dwóch przykładach, jak wyznacza się jednocześnie wzór i dziedzinę złożenia – oraz dlaczego **nigdy nie wolno wyznaczać dziedziny dopiero z uproszczonego wzoru**!

```derivation
title: 'Przykład 2: Wzory i dziedziny obu złożeń (g ∘ f) oraz (f ∘ g)'
intro: 'Dane są funkcje $f(x) = 2x - 4$ oraz $g(x) = \sqrt{x}$. Wyznacz dziedziny i wzory złożeń $(g \circ f)(x)$ oraz $(f \circ g)(x)$.'
idea: 'Najpierw zapisujemy dziedziny obu funkcji bazowych: $D_f = \mathbb{R}$ oraz $D_g = [0;\; +\infty)$. Następnie dla każdej kolejności składania sprawdzamy osobno dwa warunki: przynależność $x$ do dziedziny funkcji wewnętrznej oraz przynależność jej wyniku do dziedziny funkcji zewnętrznej.'
parts:
  - label: 'Złożenie $g \circ f$'
    task: '(g \circ f)(x) = g\bigl(f(x)\bigr)'
    steps:
      - eq: 'x \in D_f \;\text{ oraz }\; f(x) \in D_g'
        op: 'Podstawiamy $D_f = \mathbb{R}$, $f(x) = 2x - 4$ oraz $D_g = [0;\; +\infty)$'
        why: 'Funkcja wewnętrzna $f$ przyjmuje każdą liczbę rzeczywistą, ale funkcja zewnętrzna $g(t) = \sqrt{t}$ wymaga, aby jej argument był nieujemny.'
      - eq: 'x \in \mathbb{R} \;\text{ oraz }\; 2x - 4 \ge 0'
        op: 'Dodajemy $4$ do obu stron nierówności'
        why: 'Przenosimy wyraz wolny na prawą stronę – dodanie liczby nie zmienia znaku nierówności.'
      - eq: '2x \ge 4'
        op: 'Dzielimy obie strony nierówności przez $2$'
        why: 'Liczba $2$ jest dodatnia, więc znak nierówności $\ge$ pozostaje bez zmian. Otrzymujemy dziedzinę $D_{g \circ f} = [2;\; +\infty)$.'
      - eq: 'x \ge 2 \implies D_{g \circ f} = [2;\; +\infty)'
        op: 'Zapisujemy złożenie $g\bigl(f(x)\bigr)$'
        why: 'W dziedzinie $x \ge 2$ wyrażenie $2x - 4$ jest nieujemne, więc pierwiastek $\sqrt{2x - 4}$ jest poprawnie określony.'
      - eq: '(g \circ f)(x) = g(2x - 4)'
        op: 'Wstawiamy $2x - 4$ w miejsce $x$ we wzorze $g(x) = \sqrt{x}$'
    final: '(g \circ f)(x) = \sqrt{2x - 4} \quad \text{dla } x \in [2;\; +\infty)'
  - label: 'Złożenie $f \circ g$'
    task: '(f \circ g)(x) = f\bigl(g(x)\bigr)'
    steps:
      - eq: 'x \in D_g \;\text{ oraz }\; g(x) \in D_f'
        op: 'Podstawiamy $D_g = [0;\; +\infty)$ oraz $D_f = \mathbb{R}$'
        why: 'Teraz pierwsza działa funkcja $g(x) = \sqrt{x}$, która wymaga $x \ge 0$. Jej wynik $\sqrt{x}$ jest liczbą rzeczywistą, więc zawsze należy do $D_f = \mathbb{R}$.'
      - eq: 'x \ge 0 \;\text{ oraz }\; \sqrt{x} \in \mathbb{R}'
        op: 'Część wspólna obu warunków daje dziedzinę $D_{f \circ g} = [0;\; +\infty)$'
        why: 'Drugi warunek jest spełniony dla każdego $x \ge 0$, więc jedynym ograniczeniem pozostaje $x \ge 0$.'
      - eq: '(f \circ g)(x) = f(\sqrt{x})'
        op: 'Wstawiamy $\sqrt{x}$ w miejsce $x$ we wzorze $f(x) = 2x - 4$'
        why: 'Zgodnie z przepisem funkcji $f$ mnożymy argument wejściowy przez $2$, a następnie odejmujemy $4$.'
    final: '(f \circ g)(x) = 2\sqrt{x} - 4 \quad \text{dla } x \in [0;\; +\infty)'
result: 'Oba złożenia różnią się nie tylko wzorem, lecz także dziedziną: dla $x = 1$ można obliczyć $(f \circ g)(1) = 2\sqrt{1} - 4 = -2$, natomiast $(g \circ f)(1)$ w ogóle nie istnieje (pod pierwiastkiem wyszłaby liczba ujemna $-2$).'
```

A teraz najważniejsza pułapka sprawdzianowa z całego działu – przypadek, w którym uproszczenie wzoru **ukrywa** wykluczony punkt z dziedziny!

```derivation
title: 'Przykład 3: Pułapka uproszczenia wzoru przed wyznaczeniem dziedziny'
intro: 'Dane są funkcje $f(x) = \frac{1}{x - 2}$ oraz $g(x) = \frac{1}{x}$. Wyznacz dziedzinę oraz możliwie najprostszy wzór złożenia $(g \circ f)(x)$.'
task: '(g \circ f)(x) = g\bigl(f(x)\bigr)'
idea: 'Zawsze najpierw wyznaczamy pełną dziedzinę złożenia z warunków $x \in D_f$ oraz $f(x) \in D_g$. Dopiero dla $x$ należących do tej dziedziny upraszczamy piętrowy ułamek we wzorze.'
steps:
  - text: 'Wyznaczamy dziedziny funkcji wyjściowych: w $f(x) = \frac{1}{x - 2}$ mianownik $x - 2 \neq 0$, a w $g(x) = \frac{1}{x}$ mianownik $x \neq 0$.'
    eq: 'D_f = \mathbb{R} \setminus \{2\}, \qquad D_g = \mathbb{R} \setminus \{0\}'
    op: 'Zapisujemy oba warunki dziedziny złożenia $D_{g \circ f}$'
    why: 'Liczba $x$ musi najpierw przejść przez maszynę $f$, a jej wynik $f(x)$ musi zostać zaakceptowany przez maszynę $g$.'
  - eq: 'x \in \mathbb{R} \setminus \{2\} \qquad \text{oraz} \qquad \frac{1}{x - 2} \neq 0'
    op: 'Sprawdzamy drugi warunek: czy ułamek $\frac{1}{x - 2}$ może być równy zeru?'
    why: 'Ułamek jest równy zeru wyłącznie wtedy, gdy jego licznik wynosi $0$. Tutaj licznik to $1 \neq 0$, więc dla każdego $x \neq 2$ ułamek $\frac{1}{x - 2}$ jest różny od zera.'
  - eq: 'D_{g \circ f} = \mathbb{R} \setminus \{2\}'
    op: 'Dopiero teraz dla $x \neq 2$ zapisujemy wzór złożenia $g\bigl(f(x)\bigr)$'
    why: 'Wstawiamy $f(x) = \frac{1}{x - 2}$ w miejsce argumentu $x$ we wzorze $g(x) = \frac{1}{x}$.'
  - eq: '(g \circ f)(x) = g\!\left(\frac{1}{x - 2}\right) = \frac{1}{\frac{1}{x - 2}}'
    op: 'Dzielenie przez niezerowy ułamek zamieniamy na mnożenie przez jego odwrotność'
    why: 'Dla $x \neq 2$ mianownik $x - 2 \neq 0$, więc ułamek $\frac{1}{x - 2}$ istnieje i jest różny od zera – jego odwrotność to $\frac{x - 2}{1} = x - 2$.'
  - eq: '(g \circ f)(x) = 1 \cdot \frac{x - 2}{1} = x - 2 \qquad (x \neq 2)'
    op: 'Zapisujemy odpowiedź końcową razem z dziedziną'
    why: 'Sam wzór $x - 2$ wygląda jak funkcja liniowa określona na całym $\mathbb{R}$, ale w złożeniu $g \circ f$ liczba $x = 2$ pozostaje wykluczona.'
final: '(g \circ f)(x) = x - 2 \quad \text{dla } x \in \mathbb{R} \setminus \{2\}'
result: 'Wykresem złożenia $g \circ f$ jest prosta $y = x - 2$ z **wykłutym punktem** $(2,\, 0)$. Gdyby wyznaczać dziedzinę dopiero z uproszczonego wzoru $x - 2$, wyszłoby błędne $\mathbb{R}$, ponieważ dla $x = 2$ pierwsza maszyna $f(2) = \frac{1}{2 - 2}$ zacina się przez dzielenie przez zero!'
```

```callout
kind: uwaga
title: Nigdy nie wyznaczaj dziedziny złożenia z uproszczonego wzoru!
text: |
  Upraszczanie wzoru (na przykład skracanie ułamków piętrowych albo zamiana $(\sqrt{x})^2$ na $x$) usuwa ślady ograniczeń pochodzących z funkcji wewnętrznej $f$. Dlatego **dziedzinę złożenia $D_{g \circ f}$ wyznaczaj zawsze w kroku 1** – zanim wykonasz jakiekolwiek skracanie czy potęgowanie.
```

## Zadania do samodzielnej próby

Rozwiąż najpierw poniższe zadania samodzielnie, a następnie otwórz rozwiązania krok po kroku i porównaj tok rozumowania.

```reveal
title: 'Zadanie 1: Jak symetrie zmieniają dziedzinę, zbiór wartości i miejsce zerowe?'
prompt: 'Funkcja $f$ ma dziedzinę $D_f = [-2;\; 6]$, zbiór wartości $ZW_f = [-3;\; 5]$ oraz jedyne miejsce zerowe $x_0 = 4$. Wyznacz dziedzinę, zbiór wartości oraz miejsce zerowe funkcji: a) $g(x) = -f(x)$, b) $h(x) = f(-x)$.'
hint: 'W podpunkcie a) zmieniają się wyłącznie wartości $y$ (mnożenie nierówności $-3 \le y \le 5$ przez $-1$ odwraca znaki nierówności!). W podpunkcie b) zmieniają się wyłącznie argumenty $x$ (warunek $-2 \le -x \le 6$ również mnożymy przez $-1$).'
idea: 'Każde odbicie osiowe modyfikuje dokładnie jedną współrzędną każdego punktu wykresu: w $g(x) = -f(x)$ drugą, a w $h(x) = f(-x)$ pierwszą. Rozpisujemy odpowiednie podwójne nierówności, pamiętając o odwróceniu znaków przy mnożeniu przez $-1$.'
parts:
  - label: 'a) $g(x) = -f(x)$'
    task: 'g(x) = -f(x)'
    steps:
      - text: 'Wykres funkcji $g$ powstaje przez odbicie wykresu funkcji $f$ względem osi $OX$: $(x,\, y) \mapsto (x,\, -y)$.'
        eq: 'D_g = D_f = [-2;\; 6]'
        op: 'Wyznaczamy zbiór wartości $ZW_g$ z warunku $-3 \le f(x) \le 5$'
        why: 'Pierwsza współrzędna nie ulega zmianie, więc dziedzina pozostaje identyczna. Wartości funkcji $g$ są liczbami przeciwnymi do wartości $f(x)$.'
      - eq: '-3 \le f(x) \le 5'
        op: 'Mnożymy wszystkie strony podwójnej nierówności przez $-1$ i odwracamy znaki $\le$ na $\ge$'
        why: 'Mnożenie nierówności przez liczbę ujemną $-1$ zawsze odwraca jej zwrot.'
      - eq: '3 \ge -f(x) \ge -5 \iff -5 \le g(x) \le 3'
        op: 'Szukamy miejsca zerowego z równania $g(x) = 0$'
        why: 'Zbiór wartości $ZW_g$ to przedział $[-5;\; 3]$. Teraz sprawdzamy, kiedy $-f(x) = 0$.'
      - eq: '-f(x) = 0 \iff f(x) = 0 \iff x = 4'
        op: 'Zestawiamy wynik dla funkcji $g$'
        why: 'Podzielenie równania $-f(x) = 0$ przez $-1$ pokazuje, że miejsca zerowe funkcji $g$ i funkcji $f$ są identyczne.'
    final: 'D_g = [-2;\; 6], \quad ZW_g = [-5;\; 3], \quad x_0 = 4'
  - label: 'b) $h(x) = f(-x)$'
    task: 'h(x) = f(-x)'
    steps:
      - text: 'Wykres funkcji $h$ powstaje przez odbicie wykresu funkcji $f$ względem osi $OY$: $(x,\, y) \mapsto (-x,\, y)$.'
        eq: '-x \in D_f \iff -2 \le -x \le 6'
        op: 'Mnożymy podwójną nierówność przez $-1$ i odwracamy oba znaki $\le$ na $\ge$'
        why: 'Aby wyrażenie $f(-x)$ miało sens, argument $-x$ musi należeć do dziedziny $D_f = [-2;\; 6]$. Mnożenie przez $-1$ odwraca znaki nierówności.'
      - eq: '2 \ge x \ge -6 \iff -6 \le x \le 2'
        op: 'Odczytujemy zbiór wartości $ZW_h$ i wyznaczamy miejsce zerowe z równania $h(x) = 0$'
        why: 'Druga współrzędna punktów się nie zmienia w symetrii względem osi $OY$, więc zbiór wartości pozostaje taki sam jak dla funkcji $f$.'
      - eq: 'ZW_h = ZW_f = [-3;\; 5], \qquad f(-x) = 0 \iff -x = 4 \iff x = -4'
        op: 'Zestawiamy wynik dla funkcji $h$'
        why: 'Funkcja $f$ zeruje się wyłącznie dla argumentu $4$, więc wyrażenie wewnątrz nawiasu $-x$ musi być równe $4$, stąd $x = -4$.'
    final: 'D_h = [-6;\; 2], \quad ZW_h = [-3;\; 5], \quad x_0 = -4'
result: 'Symetria względem osi $OX$ odbija wyłącznie zbiór wartości, zachowując dziedzinę i miejsce zerowe; symetria względem osi $OY$ odbija dziedzinę i miejsce zerowe, zachowując zbiór wartości.'
```

```reveal
title: 'Zadanie 2: Ciąg przekształceń z pułapką kolejności dla hiperboli'
prompt: 'Zapisz poprawny ciąg przekształceń prowadzący od wykresu funkcji $f(x) = \frac{1}{x}$ do wykresu funkcji $g(x) = \frac{1}{-x + 3} - 1$. Podaj dziedzinę funkcji $g$ oraz równania jej obu asymptot.'
hint: 'Zacznij od wyłączenia minusa przed nawias w mianowniku: $-x + 3 = -(x - 3)$. Dopiero wtedy zdecyduj o kolejności symetrii względem osi $OY$ i przesunięcia poziomego.'
idea: 'Zapisujemy mianownik jako $-(x - 3)$, aby wykonać najpierw symetrię względem osi $OY$, potem przesunięcie o $3$ jednostki w prawo, a na końcu przesunięcie o $1$ jednostkę w dół. Na koniec kontrolujemy wynik na jednym konkretnym punkcie wykresu.'
steps:
  - eq: 'g(x) = \frac{1}{-x + 3} - 1 = \frac{1}{-(x - 3)} - 1'
    op: 'Etap 1: symetria wykresu $f(x) = \frac{1}{x}$ względem osi $OY$'
    why: 'Wyłączenie minusa przed nawias odsłania prawdziwy kierunek przesunięcia poziomego: w nawiasie stoi $(x - 3)$, czyli przesunięcie o $3$ w prawo (a nie w lewo!).'
  - eq: 'f_1(x) = f(-x) = \frac{1}{-x}'
    op: 'Etap 2: przesunięcie wykresu $f_1$ o wektor $[3,\, 0]$ (o $3$ jednostki w prawo)'
    why: 'Zamieniamy $x$ na $(x - 3)$ we wzorze $f_1$. Asymptota pionowa $x = 0$ przesuwa się na prostą $x = 3$, a asymptota pozioma $y = 0$ pozostaje bez zmian.'
  - eq: 'f_2(x) = f_1(x - 3) = \frac{1}{-(x - 3)} = \frac{1}{-x + 3}'
    op: 'Etap 3: przesunięcie wykresu $f_2$ o wektor $[0,\, -1]$ (o $1$ jednostkę w dół)'
    why: 'Odejmujemy $1$ od wartości funkcji $f_2$. Asymptota pozioma $y = 0$ obniża się na prostą $y = -1$, a asymptota pionowa $x = 3$ pozostaje bez zmian.'
  - eq: 'g(x) = f_2(x) - 1 = \frac{1}{-x + 3} - 1'
    op: 'Sprawdzamy dziedzinę bezpośrednio z mianownika $-x + 3 \neq 0$'
    why: 'Mianownik ułamka musi być różny od zera.'
  - eq: '-x + 3 \neq 0 \iff x \neq 3'
    op: 'Zestawiamy dziedzinę i oba równania asymptot funkcji $g$'
    why: 'Miejsce wykluczone z dziedziny ($x = 3$) potwierdza równanie asymptoty pionowej $x = 3$, a przesunięcie o $[0,\, -1]$ ustala asymptotę poziomą $y = -1$.'
final: 'D_g = \mathbb{R} \setminus \{3\}, \quad \text{asymptoty: } x = 3,\; y = -1'
result: 'Kontrola na punkcie: punkt $(1,\, 1)$ z wykresu $f(x) = \frac{1}{x}$ przechodzi kolejno na $(-1,\, 1)$ po symetrii względem $OY$, na $(2,\, 1)$ po przesunięciu o $[3,\, 0]$ i na $(2,\, 0)$ po przesunięciu o $[0,\, -1]$. Podstawienie do docelowego wzoru potwierdza wynik: $g(2) = \frac{1}{-2 + 3} - 1 = 1 - 1 = 0$.'
```

```reveal
title: 'Zadanie 3: Dziedzina i uproszczony wzór złożenia dwóch funkcji wymiernych'
prompt: 'Dane są funkcje $f(x) = \frac{1}{x + 1}$ oraz $g(x) = \frac{2}{x - 3}$. Wyznacz dziedzinę oraz możliwie najprostszy wzór złożenia $(g \circ f)(x)$.'
hint: 'Wyznacz najpierw $D_f$ oraz $D_g$. Następnie zapisz dwa warunki dziedziny złożenia: $x \in D_f$ oraz $f(x) \in D_g$ (czyli $\frac{1}{x + 1} \neq 3$). Dopiero potem uprość ułamek piętrowy.'
idea: 'Najpierw rozwiązujemy oba warunki na dziedzinę złożenia $D_{g \circ f}$, aby nie zgubić punktu wykluczonego przez funkcję wewnętrzną $f$. Następnie sprowadzamy mianownik piętrowego ułamka do wspólnego mianownika i zamieniamy dzielenie na mnożenie przez odwrotność.'
steps:
  - text: 'Wyznaczamy dziedziny funkcji $f$ oraz $g$: mianownik $x + 1 \neq 0$ oraz mianownik $x - 3 \neq 0$.'
    eq: 'D_f = \mathbb{R} \setminus \{-1\}, \qquad D_g = \mathbb{R} \setminus \{3\}'
    op: 'Zapisujemy oba warunki na dziedzinę złożenia $D_{g \circ f}$'
    why: 'Liczba $x$ musi należeć do $D_f$, a wynik $f(x)$ musi należeć do $D_g$ (czyli być różny od $3$).'
  - eq: 'x \neq -1 \qquad \text{oraz} \qquad \frac{1}{x + 1} \neq 3'
    op: 'W drugim warunku mnożymy obie strony przez niezerowe wyrażenie $(x + 1)$'
    why: 'Wiemy już z pierwszego warunku, że $x \neq -1$, więc $x + 1 \neq 0$. W warunku z relacją $\neq$ (podobnie jak w równaniu) wolno pomnożyć obie strony przez liczbę różną od zera.'
  - eq: '1 \neq 3(x + 1) \iff 1 \neq 3x + 3'
    op: 'Odejmujemy $3$ od obu stron i dzielimy przez $3$'
  - eq: '-2 \neq 3x \iff x \neq -\frac{2}{3}'
    op: 'Łączymy oba wykluczenia w dziedzinę złożenia $D_{g \circ f}$'
    why: 'Z dziedziny złożenia wypadają dokładnie dwie liczby: $-1$ (z funkcji $f$) oraz $-\frac{2}{3}$ (bo $f(-\frac{2}{3}) = 3 \notin D_g$).'
  - eq: 'D_{g \circ f} = \mathbb{R} \setminus \left\{-1,\; -\frac{2}{3}\right\}'
    op: 'Wstawiamy $f(x) = \frac{1}{x + 1}$ w miejsce $x$ we wzorze $g(x) = \frac{2}{x - 3}$'
    why: 'Teraz budujemy wzór złożenia, pamiętając że pracujemy już wyłącznie dla $x \in D_{g \circ f}$.'
  - eq: '(g \circ f)(x) = \frac{2}{\frac{1}{x + 1} - 3}'
    op: 'Sprowadzamy mianownik ułamka piętrowego do wspólnego mianownika $(x + 1)$'
    why: 'Zapisujemy liczbę $3$ jako $\frac{3(x + 1)}{x + 1}$, aby odjąć oba składniki mianownika.'
  - eq: '\begin{gathered} (g \circ f)(x) = \frac{2}{\frac{1}{x + 1} - \frac{3(x + 1)}{x + 1}} \\ = \frac{2}{\frac{1 - 3x - 3}{x + 1}} = \frac{2}{\frac{-3x - 2}{x + 1}} \end{gathered}'
    op: 'Dzielenie liczby $2$ przez ułamek zamieniamy na mnożenie przez jego odwrotność'
    why: 'Dla $x \in D_{g \circ f}$ zarówno $x + 1 \neq 0$, jak i $-3x - 2 \neq 0$, więc odwrotność ułamka istnieje.'
  - eq: '\begin{gathered} (g \circ f)(x) = 2 \cdot \frac{x + 1}{-3x - 2} \\ = \frac{2x + 2}{-(3x + 2)} = -\frac{2x + 2}{3x + 2} \end{gathered}'
    note: 'Zauważ, że z uproszczonego wzoru $-\frac{2x + 2}{3x + 2}$ nie widać już warunku $x \neq -1$ – zniknął przy przekształcaniu ułamka piętrowego!'
final: '(g \circ f)(x) = -\frac{2x + 2}{3x + 2} \quad \text{dla } x \in \mathbb{R} \setminus \left\{-1,\; -\frac{2}{3}\right\}'
result: 'Sprawdzenie dla $x = 0$: przez dwie maszyny dostajemy $f(0) = 1$, a następnie $g(1) = \frac{2}{1 - 3} = -1$. Uproszczony wzór daje $-\frac{2 \cdot 0 + 2}{3 \cdot 0 + 2} = -\frac{2}{2} = -1$ – pełna zgodność!'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Punkt $P = (3,\, -5)$ należy do wykresu funkcji $f$. Jakie współrzędne ma jego obraz na wykresie funkcji $g(x) = f(-x)$?'
    options:
      - text: '$(3,\, 5)$'
        feedback: 'Punkt $(3,\, 5)$ to obraz w symetrii względem osi $OX$, czyli dla funkcji $y = -f(x)$, a nie dla $y = f(-x)$.'
      - text: '$(-3,\, 5)$'
        feedback: 'Zmiana obu znaków odpowiada symetrii środkowej $y = -f(-x)$ względem początku układu współrzędnych. W $f(-x)$ zmienia się tylko pierwsza współrzędna.'
      - text: '$(-3,\, -5)$'
        correct: true
      - text: '$(-5,\, 3)$'
        feedback: 'Symetria względem osi $OY$ zmienia znak pierwszej współrzędnej, a nie zamienia współrzędnych miejscami.'
    explanation: |
      Funkcja $g(x) = f(-x)$ powstaje przez symetrię wykresu funkcji $f$ względem osi $OY$: punkt $(x,\, y)$ przechodzi w $(-x,\, y)$. Dla $P = (3,\, -5)$ sprawdzamy bezpośrednio:

      $$
      g(-3) = f\bigl(-(-3)\bigr) = f(3) = -5
      $$

      Zatem obrazem punktu $P$ jest punkt $(-3,\, -5)$.
  - question: 'Funkcja $f(x) = \log_2 x$ ma asymptotę pionową $x = 0$. Jakie jest równanie asymptoty pionowej funkcji $h(x) = \log_2(-x + 5)$?'
    options:
      - text: '$x = 5$'
        correct: true
      - text: '$x = -5$'
        feedback: 'Wyłącz minus przed nawias: $-x + 5 = -(x - 5)$. Wykres po odbiciu względem osi $OY$ przesuwamy o $5$ w prawo, a nie w lewo! Sprawdź dziedzinę: $-x + 5 > 0 \iff x < 5$.'
      - text: '$x = 0$'
        feedback: 'Asymptota pionowa pozostaje w $x = 0$ po samym odbiciu $\log_2(-x)$, ale dodanie $+5$ wewnątrz nawiasu przesuwa dziedzinę i asymptotę.'
      - text: '$y = 5$'
        feedback: 'Funkcja logarytmiczna ma asymptotę pionową o równaniu $x = \text{stała}$, a nie poziomą $y = 5$.'
    explanation: |
      Wyłączamy znak minus przed nawias:

      $$
      -x + 5 = -(x - 5)
      $$

      Wykres funkcji $h$ powstaje więc przez odbicie wykresu $\log_2 x$ względem osi $OY$, a następnie przesunięcie o $5$ jednostek w prawo. Asymptota pionowa $x = 0$ przechodzi na prostą $x = 5$, co potwierdza dziedzina $-x + 5 > 0 \iff x < 5$.
  - question: 'Dane są funkcje $f(x) = 3x - 1$ oraz $g(x) = x^2 + 2$. Ile wynosi wartość złożenia $(g \circ f)(2)$?'
    options:
      - text: '$17$'
        feedback: 'Liczba $17$ to wartość $(f \circ g)(2) = f(g(2)) = f(6) = 17$, czyli złożenia w odwrotnej kolejności! W zapisie $(g \circ f)(2)$ najpierw działa funkcja $f$.'
      - text: '$12$'
        feedback: 'Po obliczeniu $f(2) = 5$ wynik podstawiamy do $g(t) = t^2 + 2$: podnosimy $5$ do kwadratu ($25$) i dodajemy $2$, zamiast mnożyć $5$ przez $2$ ($5 \cdot 2 + 2 = 12$).'
      - text: '$38$'
        feedback: 'Sprawdź obliczenie $f(2) = 3 \cdot 2 - 1 = 5$, a nie $6$ ($6^2 + 2 = 38$).'
      - text: '$27$'
        correct: true
    explanation: |
      Zapis $(g \circ f)(2)$ oznacza $g\bigl(f(2)\bigr)$, więc najpierw obliczamy wartość funkcji wewnętrznej $f$ dla argumentu $2$:

      $$
      f(2) = 3 \cdot 2 - 1 = 5
      $$

      Następnie wstawiamy otrzymany wynik $5$ do funkcji zewnętrznej $g$:

      $$
      g(5) = 5^2 + 2 = 25 + 2 = 27
      $$
  - question: 'Jaka jest dziedzina złożenia $(g \circ f)(x)$ dla funkcji $f(x) = x - 5$ oraz $g(x) = \sqrt{x}$?'
    options:
      - text: '$D_{g \circ f} = [0;\; +\infty)$'
        feedback: 'Przedział $[0;\; +\infty)$ to dziedzina złożenia $(f \circ g)(x) = \sqrt{x} - 5$. W złożeniu $g(f(x)) = \sqrt{x - 5}$ pod pierwiastkiem stoi wyrażenie $x - 5$, które musi być nieujemne.'
      - text: '$D_{g \circ f} = [5;\; +\infty)$'
        correct: true
      - text: '$D_{g \circ f} = (5;\; +\infty)$'
        feedback: 'Pierwiastek z zera istnieje i wynosi $\sqrt{0} = 0$, więc liczba $x = 5$ należy do dziedziny.'
      - text: '$D_{g \circ f} = [-5;\; +\infty)$'
        feedback: 'Sprawdź dla $x = 0 \in [-5;\; +\infty)$: wtedy $f(0) = -5$, a pierwiastek $\sqrt{-5}$ nie istnieje w zbiorze liczb rzeczywistych.'
    explanation: |
      Funkcja wewnętrzna $f(x) = x - 5$ ma dziedzinę $D_f = \mathbb{R}$, a funkcja zewnętrzna $g(x) = \sqrt{x}$ ma dziedzinę $D_g = [0;\; +\infty)$. Wymagamy więc $f(x) \in D_g$:

      $$
      x - 5 \ge 0 \iff x \ge 5
      $$

      Zatem $D_{g \circ f} = [5;\; +\infty)$.
  - question: 'Dla funkcji $f(x) = \sqrt{x}$ oraz $g(x) = x^2$ złożenie $(g \circ f)(x) = (\sqrt{x})^2$ upraszcza się do wzoru $x$. Jaka jest dziedzina tego złożenia?'
    options:
      - text: '$D_{g \circ f} = \mathbb{R}$, ponieważ uproszczony wzór to funkcja liniowa $y = x$.'
        feedback: 'To klasyczna pułapka! Nie wolno wyznaczać dziedziny złożenia z uproszczonego wzoru – dla $x = -4$ funkcja wewnętrzna $f(-4) = \sqrt{-4}$ w ogóle nie istnieje.'
      - text: '$D_{g \circ f} = (0;\; +\infty)$'
        feedback: 'Liczba $x = 0$ należy do dziedziny $f(x) = \sqrt{x}$, bo $\sqrt{0} = 0$, a następnie $g(0) = 0^2 = 0$.'
      - text: '$D_{g \circ f} = [0;\; +\infty)$'
        correct: true
      - text: '$D_{g \circ f} = \mathbb{R} \setminus \{0\}$'
        feedback: 'W żadnej z obu funkcji nie występuje dzielenie przez zero – jedynym ograniczeniem jest nieujemność liczby pod pierwiastkiem.'
    explanation: |
      Wyznaczamy dziedzinę złożenia PRZED upraszczaniem wzoru:
      1. $x \in D_f \iff x \ge 0$ (ponieważ pierwsza działa funkcja $f(x) = \sqrt{x}$).
      2. $f(x) \in D_g \iff \sqrt{x} \in \mathbb{R}$, co jest spełnione dla każdego $x \ge 0$.

      Część wspólna obu warunków daje $D_{g \circ f} = [0;\; +\infty)$.
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Symetrie osiowe wykresu:** $y = -f(x)$ odbija wykres względem osi $OX$ ($(x,\, y) \mapsto (x,\, -y)$, zmienia się zbiór wartości), a $y = f(-x)$ odbija wykres względem osi $OY$ ($(x,\, y) \mapsto (-x,\, y)$, zmienia się dziedzina i znaki miejsc zerowych).
  - **Bezpieczna kolejność przekształceń:** przy wyrażeniach typu $f(-x + p)$ najpierw wyłącz minus przed nawias: $f\bigl(-(x - p)\bigr)$ – dzięki temu widzisz od razu, że najpierw odbijasz wykres względem osi $OY$, a potem przesuwasz go o $p$ jednostek w prawo.
  - **Złożenie funkcji $(g \circ f)(x) = g\bigl(f(x)\bigr)$:** zawsze najpierw działa funkcja wewnętrzna $f$, a potem zewnętrzna $g$; kolejność ma znaczenie.
  - **Dziedzina złożenia:** wyznaczasz ją zawsze **przed** uproszczeniem wzoru, jako część wspólną dwóch warunków: $x \in D_f$ oraz $f(x) \in D_g$.
```
