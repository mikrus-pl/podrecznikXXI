---
title: "Nierówności kwadratowe: dlaczego rysunek paraboli bije na głowę zgadywanie znaków?"
requirements: ["III.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometryczny sens nierówności kwadratowej jako pytania o położenie paraboli nad lub pod osią $OX$,
  - bezbłędnie rozwiążesz każdą nierówność kwadratową za pomocą pewnego czterokrokowego algorytmu,
  - rozróżnisz wszystkie sześć możliwych położeń paraboli względem osi $OX$ ($a > 0$ i $a < 0$ dla $\Delta > 0$, $\Delta = 0$ oraz $\Delta < 0$),
  - unikniesz typowych pułapek w przypadkach szczególnych z rozwiązaniami typu $\mathbb{R}$, $\mathbb{R} \setminus \{x_0\}$, $\{x_0\}$ i $\emptyset$.
keywords: [nierówność kwadratowa, wykres paraboli, wyróżnik delta, znak funkcji kwadratowej, przedziały liczbowe, zbiór pusty, przypadki szczególne]
---

## Kiedy nierówność kwadratowa pojawia się w praktyce?

Gdy rzucasz piłkę w górę, jej wysokość nad ziemią opisuje funkcja kwadratowa. Pytanie „w jakim przedziale czasu piłka znajduje się wyżej niż $5\text{ m}$?” prowadzi właśnie do **nierówności kwadratowej**. Dokładnie takie samo narzędzie pozwala wyznaczyć bezpieczny zakres prędkości przy danej drodze hamowania albo przedział cen biletów, przy którym organizator koncertu osiąga zysk zamiast straty.

**Nierówność kwadratowa** to nierówność, którą po przeniesieniu wszystkich wyrazów na jedną stronę można zapisać jako $ax^2 + bx + c > 0$, $\ge 0$, $< 0$ albo $\le 0$, gdzie $a \neq 0$. Opanowanie jednej prostej metody graficznej pozwoli Ci rozwiązać każdą taką nierówność bez zgadywania i bez gubienia części rozwiązań.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: Rozwiązywanie nierówności kwadratowych łączy szkic paraboli, miejsca zerowe oraz zapis przedziałów liczbowych. Jeśli chcesz odświeżyć te podstawy, otwórz wybraną zakładkę.
tabs:
  - label: Trzy postacie paraboli
    text: 'Wykres funkcji $f(x) = ax^2 + bx + c$ to parabola. Jej ramiona idą w górę dla $a > 0$ oraz w dół dla $a < 0$, a wyróżnik $\Delta = b^2 - 4ac$ określa liczbę miejsc zerowych.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do trzech postaci funkcji kwadratowej
  - label: Równania kwadratowe i nierówności
    text: 'Równanie $ax^2 + bx + c = 0$ rozwiązujemy za pomocą delty lub rozkładu na czynniki. Mnożenie albo dzielenie nierówności przez liczbę ujemną zawsze odwraca jej zwrot.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych i nierówności (klasa I)
  - label: Przedziały liczbowe
    text: 'Rozwiązanie nierówności kwadratowej zapisujemy zwykle jako przedział lub sumę przedziałów ($\cup$). Nawias kwadratowy włącza kraniec do zbioru, a nawias okrągły go wyklucza.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
  - label: Wartość bezwzględna
    text: 'Wartość bezwzględna $\lvert x \rvert$ to odległość liczby $x$ od zera na osi liczbowej. Zawsze jest nieujemna, a pierwiastek z kwadratu spełnia równość $\sqrt{x^2} = \lvert x \rvert$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej
```

### Pułapka, w którą łatwo wpaść bez wykresu

Spójrz na bardzo krótką nierówność:

$$
x^2 > 9
$$

Łatwo ulec pokusie: „wyciągam pierwiastek z obu stron i otrzymuję $x > 3$”. Sprawdźmy jednak liczbę $x = -5$:

$$
(-5)^2 = 25 > 9
$$

Liczba $-5$ spełnia nierówność, podobnie jak $-4$, $-10$ czy $-100$, a wszystkie te liczby zniknęły z odpowiedzi $x > 3$. Błąd wynika stąd, że $\sqrt{x^2} = \lvert x \rvert$ (**wartość bezwzględna**, czyli odległość liczby $x$ od zera), a nie samo $x$. Po spierwiastkowaniu dostajemy więc $\lvert x \rvert > 3$, czyli wszystkie liczby leżące dalej niż $3$ od zera po obu jego stronach.

Podobny błąd powstaje w nierówności $x^2 - 4x < 0$, gdy podzielimy obie strony przez $x$ i zapiszemy $x - 4 < 0$, czyli $x < 4$. Nie wolno dzielić nierówności przez niewiadomą $x$, ponieważ nie znamy jej znaku. Dla dodatniego $x$ **zwrot nierówności** (kierunek znaku $<$ lub $>$) zostaje bez zmian, dla ujemnego musi się odwrócić, a dla $x = 0$ dzielenie jest zakazane. Dla $x = -2$ mamy $(-2)^2 - 4 \cdot (-2) = 12$, co nie jest mniejsze od zera.

Aby nigdy nie zgubić żadnego przedziału i nie zgadywać znaków, wystarczy zamienić nierówność na prosty szkic paraboli.

## Głębokie dlaczego: pytanie o wysokość nad poziomem morza

```scene
model: matematyka/parabola-i-delta
title: Nad osią czy pod osią?
caption: 'Wybierz znak nierówności pod rysunkiem. Część paraboli, która spełnia warunek, świeci, a zbiór rozwiązań rysuje się na osi x: kółko pełne – miejsce zerowe należy, puste – nie należy.'
height: 480
params: { a: 1, b: 0, c: -9, znak: ">", symetria: false }
controls:
  - id: znak
    label: Nierówność
    type: choice
    value: ">"
    options: [{ value: ">", label: "> 0" }, { value: ">=", label: "≥ 0" }, { value: "<", label: "< 0" }, { value: "<=", label: "≤ 0" }]
  - { id: a, label: a, type: slider, min: -3, max: 3, step: 0.5, value: 1 }
  - { id: b, label: b, type: slider, min: -12, max: 12, step: 1, value: 0 }
  - { id: c, label: c, type: slider, min: -12, max: 12, step: 1, value: -9 }
steps:
  - title: 'x² > 9 to pytanie o wysokość'
    text: 'Przenosimy $9$: $x^2 - 9 > 0$. Parabola wisi nad osią na **dwóch** skrzydłach – na lewo od $-3$ i na prawo od $3$. Odpowiedź $x > 3$ gubiła całe lewe skrzydło.'
    focus: rozwiazanie
    state: { a: 1, b: 0, c: -9, znak: ">" }
  - title: Kółka zamalowane
    text: 'Przy $x^2 - 9 \ge 0$ dochodzą same miejsca zerowe: $(-\infty; -3] \cup [3; +\infty)$. Zmienia się tylko rodzaj kółek.'
    focus: miejsca-zerowe
    state: { a: 1, b: 0, c: -9, znak: ">=" }
  - title: 'Przykład 1: fragment pod osią'
    text: '$2x^2 - 5x - 3 \le 0$: ramiona w górę, miejsca zerowe $-\frac{1}{2}$ i $3$. Pod osią lub na niej leży tylko odcinek między nimi: $\left[-\frac{1}{2}; 3\right]$.'
    focus: rozwiazanie
    state: { a: 2, b: -5, c: -3, znak: "<=" }
  - title: 'Przykład 2: ramiona w dół'
    text: '$-x^2 + 4x - 3 > 0$: teraz nad osią leży łuk między $1$ a $3$, kółka puste – otrzymujemy $(1; 3)$.'
    focus: rozwiazanie
    state: { a: -1, b: 4, c: -3, znak: ">" }
  - title: 'Przykład 3: bez dzielenia przez x'
    text: '$3x^2 - 12x \ge 0$, czyli $3x(x - 4) \ge 0$. Miejsca zerowe $0$ i $4$, skrzydła nad osią: $(-\infty; 0] \cup [4; +\infty)$. Dzieląc przez $x$, zgubilibyśmy lewe skrzydło.'
    focus: rozwiazanie
    state: { a: 3, b: -12, c: 0, znak: ">=" }
  - title: 'Δ = 0: parabola tylko dotyka osi'
    text: '$4x^2 - 12x + 9 \le 0$: wierzchołek leży na osi w $x = \frac{3}{2}$, a reszta wisi nad nią. Pod osią lub na niej – jeden punkt.'
    focus: rozwiazanie
    state: { a: 4, b: -12, c: 9, znak: "<=" }
  - title: 'Δ < 0 to nie zawsze brak rozwiązań'
    text: '$-2x^2 + 4x - 7 < 0$: parabola w całości leży pod osią, a pytamy właśnie o „pod osią” – spełnia ją każda liczba, $x \in \mathbb{R}$. Kliknij $> 0$: wtedy $\emptyset$.'
    focus: rozwiazanie
    state: { a: -2, b: 4, c: -7, znak: "<" }
  - title: Twoja kolej
    text: 'Ustaw własną parabolę suwakami i sprawdź wszystkie cztery znaki. Rysunek odpowiada na każdy z nich jednym spojrzeniem.'
    state: { a: 1, b: -2, c: -3, znak: ">=" }
parts:
  - id: parabola
    name: Parabola
    text: 'Wartość $f(x)$ to wysokość punktu wykresu nad osią $x$ (albo pod nią).'
  - id: os-x
    name: Oś x – poziom morza
    text: 'Prawa strona nierówności to zero, czyli sama oś $x$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Tu parabola przecina oś lub jej dotyka. Przy $\ge$ i $\le$ należą do rozwiązania.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Świecąca część paraboli i odpowiadający jej kawałek osi $x$. Zapis z nawiasami w panelu.'
  - id: delta
    name: Wyróżnik i zapis
    text: '$\Delta$ mówi, ile jest miejsc zerowych; pod nim nierówność i zbiór rozwiązań.'
  - id: wierzcholek
    name: Wierzchołek
    text: 'Najniższy (albo najwyższy) punkt paraboli. Przy $\Delta = 0$ leży na osi.'
```

Każdą nierówność kwadratową po przeniesieniu wszystkich wyrazów na lewą stronę można zapisać tak, aby po prawej stało **zero**, na przykład:

$$
ax^2 + bx + c > 0
$$

Po lewej stronie stoi wzór funkcji kwadratowej $f(x) = ax^2 + bx + c$, której wykresem jest parabola. Wartość $f(x)$ to **wysokość** punktu na wykresie (współrzędna $y$), a liczba $0$ po prawej stronie odpowiada poziomej osi $OX$ ($y = 0$). **Miejsca zerowe** funkcji to argumenty $x$, dla których parabola przecina oś $OX$ lub jej dotyka.

Dlatego każda nierówność kwadratowa sprowadza się do prostego pytania geometrycznego:
- **Nierówność ostra** $f(x) > 0$: dla jakich $x$ parabola leży **ściśle nad** osią $OX$? Miejsca zerowe nie należą do rozwiązania, więc zaznaczamy je **kółkiem otwartym**.
- **Nierówność nieostra** $f(x) \ge 0$: dla jakich $x$ parabola leży **nad osią $OX$ albo na niej**? Miejsca zerowe należą do rozwiązania (**kółko zamalowane**).
- **Nierówność ostra** $f(x) < 0$: dla jakich $x$ parabola leży **ściśle pod** osią $OX$? (**Kółko otwarte**.)
- **Nierówność nieostra** $f(x) \le 0$: dla jakich $x$ parabola leży **pod osią $OX$ albo na niej**? (**Kółko zamalowane**.)

Wróćmy z tą wiedzą do naszej zagadki $x^2 > 9$. Przenosimy $9$ na lewą stronę: $x^2 - 9 > 0$. Parabola $y = x^2 - 9$ ma ramiona w górę ($a = 1 > 0$) i przecina oś $OX$ w punktach $-3$ i $3$. Gdzie wisi nad osią $OX$? Na **dwóch** skrajnych skrzydłach: na lewo od $-3$ oraz na prawo od $3$! Od razu widać pełne rozwiązanie: $x \in (-\infty; -3) \cup (3; +\infty)$. Zero zgadywania!

## Czterokrokowy algorytm, który nigdy nie zawodzi

```steps
title: Jak rozwiązać każdą nierówność kwadratową w 4 krokach
steps:
  - icon: '1'
    title: Zrób zero po prawej stronie
    text: 'Przenieś wszystkie wyrazy na lewą stronę i uporządkuj wyrażenie do postaci $ax^2 + bx + c$ (z jednym ze znaków $>$, $\ge$, $<$, $\le$ wobec zera). Jeśli chcesz, przy $a < 0$ możesz pomnożyć nierówność przez $-1$ – wtedy **koniecznie odwróć znak nierówności**!'
  - icon: '2'
    title: Wyznacz miejsca zerowe (rozwiąż równanie f(x) = 0)
    text: 'Oblicz wyróżnik $\Delta = b^2 - 4ac$ albo skorzystaj z szybkiego rozkładu (wyłączenie $x$ przed nawias, wzór skróconego mnożenia). Ustalisz, czy parabola ma dwa miejsca zerowe ($\Delta > 0$), jedno ($\Delta = 0$), czy zero ($\Delta < 0$).'
  - icon: '3'
    title: Naszkicuj parabolę na osi OX
    text: 'Narysuj samą poziomą oś $OX$ (oś $OY$ nie jest w ogóle potrzebna!). Zaznacz miejsca zerowe kółkami otwartymi ($>$, $<$) lub zamalowanymi ($\ge$, $\le$). Poprowadź parabolę z ramionami **w górę** (gdy $a > 0$) albo **w dół** (gdy $a < 0$).'
  - icon: '4'
    title: Odczytaj przedziały z osi OX i sprawdź jedną liczbę
    text: 'Zamaluj część paraboli nad osią ($> 0$, $\ge 0$) lub pod osią ($< 0$, $\le 0$) i odczytaj odpowiadające jej argumenty z osi $OX$. Na koniec podstaw jedną wygodną liczbę (np. $x = 0$) do wyjściowej nierówności – to błyskawiczna kontrola!'
done: Algorytm gotowy do użycia!
```

## Atlas wszystkich sześciu przypadków

Każda parabola na świecie trafia do jednego z **sześciu** schematów, zależnie od znaku współczynnika $a$ oraz znaku wyróżnika $\Delta$:

```text
           Delta > 0                Delta = 0               Delta < 0
         (2 miejsca zerowe)      (1 miejsce zerowe)       (0 miejsc zerowych)

a > 0     \  (+)     (+)  /         \  (+)   (+)  /          \   (+)   /
(w gore) --o-------------o--  OX  ------*-------  OX          \_______/
            \    (-)    /               x0              -------------------- OX
             \_________/                                  (cala NAD osia)
            x1         x2

a < 0         _________                 x0              -------------------- OX
(w dol)      /   (+)   \          ------*-------  OX           _______
         --o-------------o--  OX    /  (-)   (-)  \           /  (-)  \
          / (-)       (-) \        /               \         /         \
            x1         x2                                 (cala POD osia)
```

Nie ucz się poniższej tabeli na pamięć! Traktuj ją jako dowód na to, że jeden mały szkic natychmiast daje odpowiedź na wszystkie 24 warianty (w kolumnach dla $\Delta > 0$ zakładamy $x_1 < x_2$):

| Położenie paraboli | $f(x) > 0$ | $f(x) \ge 0$ | $f(x) < 0$ | $f(x) \le 0$ |
| :--- | :--- | :--- | :--- | :--- |
| $a > 0,\; \Delta > 0$ | $(-\infty; x_1) \cup (x_2; +\infty)$ | $(-\infty; x_1] \cup [x_2; +\infty)$ | $(x_1; x_2)$ | $[x_1; x_2]$ |
| $a > 0,\; \Delta = 0$ | $\mathbb{R} \setminus \{x_0\}$ | $\mathbb{R}$ | $\emptyset$ | $\{x_0\}$ |
| $a > 0,\; \Delta < 0$ | $\mathbb{R}$ | $\mathbb{R}$ | $\emptyset$ | $\emptyset$ |
| $a < 0,\; \Delta > 0$ | $(x_1; x_2)$ | $[x_1; x_2]$ | $(-\infty; x_1) \cup (x_2; +\infty)$ | $(-\infty; x_1] \cup [x_2; +\infty)$ |
| $a < 0,\; \Delta = 0$ | $\emptyset$ | $\{x_0\}$ | $\mathbb{R} \setminus \{x_0\}$ | $\mathbb{R}$ |
| $a < 0,\; \Delta < 0$ | $\emptyset$ | $\emptyset$ | $\mathbb{R}$ | $\mathbb{R}$ |

## Cztery słynne pułapki (przypadki szczególne)

Gdy $\Delta = 0$ albo $\Delta < 0$, łatwo popełnić błąd z pośpiechu. Zobacz cztery najsłynniejsze pułapki z komentarzem, co naprawdę pokazuje wykres:

```callout
kind: uwaga
title: 'Największy mit: „delta ujemna = brak rozwiązań”'
text: 'To prawda dla **równania** kwadratowego ($ax^2 + bx + c = 0$ przy $\Delta < 0$ nie ma rozwiązań), ale **FAŁSZ** dla nierówności! Gdy $\Delta < 0$, parabola nie przecina osi $OX$, więc w całości leży albo nad nią, albo pod nią. Rozwiązaniem nierówności jest wtedy albo **zbiór pusty $\emptyset$**, albo **cały zbiór liczb rzeczywistych $\mathbb{R}$**! Dlatego rysunek jest obowiązkowy nawet przy ujemnej delcie.'
```

1. **$(x - 3)^2 > 0$** – parabola z ramionami w górę dotyka osi $OX$ w jednym punkcie $x_0 = 3$ (to **punkt styczności**, w którym wykres spotyka oś bez jej przecinania). Ponieważ znak jest ostry, dla $x = 3$ mamy fałsz ($0 > 0$). Wszystkie pozostałe liczby spełniają nierówność:
   $$
   x \in \mathbb{R} \setminus \{3\} \quad \text{(czyli } x \in (-\infty; 3) \cup (3; +\infty)\text{)}
   $$
   Dopiero dla nieostrej nierówności $(x - 3)^2 \ge 0$ liczba $3$ również pasuje i otrzymujemy cały zbiór liczb rzeczywistych $x \in \mathbb{R}$.

2. **$(x - 3)^2 \le 0$** – kwadrat nigdy nie jest ujemny (parabola nigdzie nie schodzi pod oś $OX$), ale znak $\le$ dopuszcza **równość z zerem**. Jedynym punktem na osi jest $x = 3$, więc rozwiązaniem jest **zbiór jednoelementowy** (zbiór zawierający dokładnie jedną liczbę):
   $$
   x = 3 \quad \text{(zapisujemy: } x \in \{3\}\text{)}
   $$
   Natomiast ostra nierówność $(x - 3)^2 < 0$ nie ma żadnych rozwiązań – otrzymujemy **zbiór pusty** $x \in \emptyset$ (zbiór bez żadnego elementu).

3. **$x^2 + 5 < 0$** – tutaj $a = 1 > 0$, a wyróżnik wynosi $\Delta = 0^2 - 4 \cdot 1 \cdot 5 = -20$ (czyli $\Delta < 0$). Cała parabola wisi na wysokości co najmniej $5$ nad osią $OX$, więc nigdy nie schodzi poniżej zera:
   $$
   x \in \emptyset \quad \text{(brak rozwiązań)}
   $$

4. **$-x^2 + 2x - 5 < 0$** – tutaj $a = -1 < 0$, a wyróżnik wynosi $\Delta = 4 - 20 = -16$ (ponieważ $2^2 - 4 \cdot (-1) \cdot (-5) = -16 < 0$). Cała parabola leży ściśle **pod** osią $OX$, a pytanie brzmi właśnie „gdzie jest $< 0$?” – wszędzie!
   $$
   x \in \mathbb{R}
   $$

## Przykłady rozwiązane krok po kroku

### Przykład 1: Klasyczna nierówność z ramionami w górę

Rozwiąż nierówność $2x^2 - 5x - 3 \le 0$.

```derivation
title: 'Przykład 1 – ramiona w górę'
task: '2x^2 - 5x - 3 \le 0'
intro: 'Po prawej stronie jest już zero, a współczynniki wynoszą $a = 2 > 0$, $b = -5$, $c = -3$.'
idea: 'Nierówność pyta: dla jakich $x$ parabola $y = 2x^2 - 5x - 3$ leży pod osią $x$ albo na niej? Wystarczy znać miejsca zerowe (tam parabola przecina oś) i kierunek ramion – resztę odczytujemy ze szkicu.'
steps:
  - eq: '\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 + 24 = 49'
    op: 'Delta dodatnia, $\sqrt{\Delta} = 7$ – liczymy miejsca zerowe'
    why: '$\Delta > 0$ oznacza dwa miejsca zerowe – parabola przecina oś $x$ w dwóch punktach. We wzorze $x_{1,2} = \frac{-b \mp \sqrt{\Delta}}{2a}$ stoi $-b$, a $b = -5$, więc w liczniku jest $+5$.'
  - eq: 'x_1 = \frac{5 - 7}{2 \cdot 2} = -\frac{1}{2}'
    op: 'Teraz z plusem przed $\sqrt{\Delta}$'
  - eq: 'x_2 = \frac{5 + 7}{2 \cdot 2} = 3'
    op: 'Szkicujemy parabolę i odczytujemy, gdzie leży pod osią albo na niej'
    why: 'Ramiona idą w górę ($a = 2 > 0$), więc pod osią leży wyłącznie odcinek między miejscami zerowymi. Znak $\le$ dopuszcza też zero – końce przedziału należą do rozwiązania (kółka zamalowane).'
final: 'x \in \left[-\frac{1}{2};\; 3\right]'
result: 'Kontrola: $x = 0$ leży w przedziale, a $2 \cdot 0^2 - 5 \cdot 0 - 3 = -3 \le 0$ – zgadza się.'
```

### Przykład 2: Ramiona w dół i porządkowanie nierówności

Rozwiąż nierówność $-x^2 + 4x > 3$.

```derivation
title: 'Przykład 2 – ramiona w dół'
task: '-x^2 + 4x > 3'
idea: 'Parabolę umiemy porównać tylko z osią $x$, czyli z zerem – dlatego najpierw robimy zero po prawej stronie. Potem jak zawsze: miejsca zerowe, kierunek ramion i odczyt ze szkicu.'
steps:
  - eq: '-x^2 + 4x > 3'
    op: 'Odejmujemy $3$ od obu stron'
    why: 'Odjęcie tej samej liczby od obu stron nie zmienia zwrotu nierówności. Po prawej stronie zostaje zero, więc pytamy, gdzie parabola leży nad osią $x$.'
  - eq: '-x^2 + 4x - 3 > 0'
    note: 'Współczynniki: $a = -1 < 0$, $b = 4$, $c = -3$.'
    op: 'Liczymy deltę'
  - eq: '\Delta = 4^2 - 4 \cdot (-1) \cdot (-3) = 16 - 12 = 4'
    op: '$\sqrt{\Delta} = 2$ – liczymy miejsca zerowe; w mianowniku $2a = -2$'
    why: 'Mianownik jest ujemny, więc każdy ułamek zmieni znak. Dlatego tym razem $x_1$ wyjdzie większe niż $x_2$.'
  - eq: 'x_1 = \frac{-4 - 2}{2 \cdot (-1)} = 3'
    op: 'Teraz z plusem przed $\sqrt{\Delta}$'
  - eq: 'x_2 = \frac{-4 + 2}{2 \cdot (-1)} = 1'
    op: 'Szkicujemy parabolę z ramionami w dół i odczytujemy, gdzie leży nad osią'
    why: 'Przy $a = -1 < 0$ ramiona paraboli idą w dół, więc nad osią leży wyłącznie łuk między $1$ a $3$. Znak $>$ jest ostry – w miejscach zerowych wartość wynosi $0$, więc końce odpadają (kółka puste).'
final: 'x \in (1;\; 3)'
result: 'Kontrola: dla $x = 2$ lewa strona wyjściowej nierówności to $-2^2 + 4 \cdot 2 = 4$, a $4 > 3$ – zgadza się.'
```

*(Wskazówka: jeśli wolisz zawsze rysować ramiona w górę, pomnóż $-x^2 + 4x - 3 > 0$ obustronnie przez $-1$ i odwróć znak nierówności: dostaniesz $x^2 - 4x + 3 < 0$. Szukasz wtedy części pod osią dla ramion w górę i otrzymujesz dokładnie ten sam przedział $(1; 3)$!)*

### Przykład 3: Szybki rozkład bez delty (i zakaz dzielenia przez x!)

Rozwiąż nierówność $3x^2 \ge 12x$.

```derivation
title: 'Przykład 3 – bez delty i bez dzielenia przez x'
task: '3x^2 \ge 12x'
idea: 'Kusi, żeby podzielić obie strony przez $x$ – ale nie wiemy, czy $x$ jest dodatni, ujemny, czy równy zero, a od tego zależy zwrot nierówności (przez zero w ogóle dzielić nie wolno). Zamiast tego przenosimy wszystko na lewo i wyłączamy wspólny czynnik: postać iloczynowa od razu pokazuje miejsca zerowe.'
steps:
  - eq: '3x^2 \ge 12x'
    op: 'Odejmujemy $12x$ od obu stron'
    why: 'Odjęcie tego samego wyrażenia od obu stron nie zmienia zwrotu nierówności. Po prawej zostaje zero.'
  - eq: '3x^2 - 12x \ge 0'
    op: 'Wyłączamy wspólny czynnik $3x$ przed nawias'
    why: 'Oba wyrazy zawierają $3x$: $3x^2 = 3x \cdot x$ oraz $12x = 3x \cdot 4$. To rozdzielność mnożenia czytana od prawej do lewej.'
  - eq: '3x(x - 4) \ge 0'
    op: 'Miejsca zerowe: $3x$ zeruje się dla $x = 0$, a $x - 4$ dla $x = 4$'
    why: 'Iloczyn jest zerem wtedy i tylko wtedy, gdy któryś czynnik jest zerem – mnożenie liczb różnych od zera nigdy nie daje zera.'
  - eq: 'x_1 = 0, \quad x_2 = 4'
    op: 'Szkicujemy parabolę i odczytujemy, gdzie leży nad osią albo na niej'
    why: 'Ramiona idą w górę ($a = 3 > 0$), więc nad osią leżą oba „skrzydła” na zewnątrz miejsc zerowych. Znak $\ge$ dopuszcza zero – końce należą do rozwiązania.'
final: 'x \in (-\infty;\; 0] \cup [4;\; +\infty)'
result: 'Kontrola: dla $x = 5$ mamy $3 \cdot 25 = 75$ i $12 \cdot 5 = 60$, a $75 \ge 60$ – prawda. Dla $x = 1$ spoza zbioru lewa strona to $3$, a prawa $12$ – nierówność nie zachodzi. Gdyby podzielić przez $x$, zostałoby samo $x \ge 4$ i zginęłoby całe skrzydło $(-\infty;\; 0]$.'
```

### Przykład 4: Dwa przypadki szczególne

```derivation
title: 'Przykład 4a – delta równa zero'
task: '4x^2 - 12x + 9 \le 0'
idea: 'Gdy parabola z ramionami w górę tylko dotyka osi $x$, nigdzie pod nią nie schodzi. Nierówność $\le 0$ może więc zajść tylko tam, gdzie wartość jest dokładnie zerem – w punkcie styczności.'
steps:
  - eq: '4x^2 - 12x + 9 \le 0'
    op: 'Zwijamy lewą stronę w kwadrat różnicy $(2x - 3)^2$'
    why: 'Pierwszy wyraz to $(2x)^2$, ostatni to $3^2$, a środkowy to $2 \cdot 2x \cdot 3 = 12x$ – dokładnie jak we wzorze $(a - b)^2 = a^2 - 2ab + b^2$. Ten sam wniosek daje delta: $\Delta = 144 - 144 = 0$.'
  - eq: '(2x - 3)^2 \le 0'
    op: 'Kwadrat nie bywa ujemny, więc zostaje tylko równość z zerem'
    why: 'Kwadrat dowolnej liczby jest $\ge 0$, więc warunek „$\le 0$” spełnia tylko kwadrat równy zero. A kwadrat jest zerem tylko wtedy, gdy sama liczba w nawiasie jest zerem.'
  - eq: '2x - 3 = 0'
    op: 'Dodajemy $3$ do obu stron'
  - eq: '2x = 3'
    op: 'Dzielimy obie strony przez $2$'
final: 'x \in \left\{\frac{3}{2}\right\}'
result: 'Zbiór rozwiązań jest jednoelementowy – parabola dotyka osi $x$ tylko w wierzchołku $\left(\frac{3}{2}, 0\right)$.'
```

```derivation
title: 'Przykład 4b – delta ujemna'
task: '-2x^2 + 4x - 7 < 0'
idea: 'Ujemna delta mówi, że parabola nie ma punktów wspólnych z osią $x$ – leży cała nad nią albo cała pod nią. Który przypadek zachodzi, rozstrzyga kierunek ramion.'
steps:
  - eq: '\Delta = 4^2 - 4 \cdot (-2) \cdot (-7) = 16 - 56 = -40'
    op: 'Delta ujemna i $a = -2 < 0$ – cała parabola leży pod osią'
    why: 'Przy $\Delta < 0$ wzór na miejsca zerowe wymagałby pierwiastka z liczby ujemnej, a takiego nie ma – wykres nie przecina osi. Wierzchołek $(1, -5)$ leży pod osią, a ramiona idą w dół, czyli jeszcze niżej: wartość jest ujemna dla każdego $x$.'
final: 'x \in \mathbb{R}'
result: 'Warunek $< 0$ zachodzi dla każdej liczby rzeczywistej – ujemna delta nie oznacza tu braku rozwiązań.'
```

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Najpierw uporządkuj, potem narysuj
prompt: 'Rozwiąż nierówność kwadratową $x(x - 2) < 8$.'
hint: 'Wymnóż nawias po lewej stronie i przenieś $8$ na lewo, aby po prawej stronie otrzymać zero. Zwróć uwagę na rodzaj kółek przy ostrym znaku $<$.'
idea: 'Parabolę porównujemy z osią $x$, czyli z zerem – więc najpierw wymnażamy nawias i robimy zero po prawej. Potem miejsca zerowe, kierunek ramion i odczyt ze szkicu.'
steps:
  - eq: 'x(x - 2) < 8'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność mnożenia: $x$ mnoży oba wyrazy w nawiasie – $x \cdot x = x^2$ oraz $x \cdot (-2) = -2x$.'
  - eq: 'x^2 - 2x < 8'
    op: 'Odejmujemy $8$ od obu stron'
    why: 'Odjęcie tej samej liczby od obu stron nie zmienia zwrotu nierówności. Po prawej zostaje zero – pytamy, gdzie parabola leży pod osią $x$.'
  - eq: 'x^2 - 2x - 8 < 0'
    note: 'Współczynniki: $a = 1 > 0$, $b = -2$, $c = -8$.'
    op: 'Liczymy deltę'
  - eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-8) = 4 + 32 = 36'
    op: '$\sqrt{\Delta} = 6$ – liczymy miejsca zerowe'
    why: 'We wzorze stoi $-b$, a $b = -2$, więc w liczniku jest $+2$.'
  - eq: 'x_1 = \frac{2 - 6}{2} = -2'
    op: 'Teraz z plusem przed $\sqrt{\Delta}$'
  - eq: 'x_2 = \frac{2 + 6}{2} = 4'
    op: 'Szkicujemy parabolę i odczytujemy, gdzie leży pod osią'
    why: 'Ramiona idą w górę ($a = 1 > 0$), więc pod osią leży wyłącznie fragment między miejscami zerowymi. Znak $<$ jest ostry, więc miejsca zerowe odpadają (kółka puste).'
final: 'x \in (-2;\; 4)'
result: 'Kontrola: dla $x = 0$ lewa strona to $0 \cdot (0 - 2) = 0$, a $0 < 8$ – zgadza się.'
```

```reveal
title: Zadanie 2 – Cztery warianty tej samej pułapki
prompt: 'Dla funkcji $f(x) = -(x + 2)^2$ rozwiąż wszystkie cztery nierówności: a) $-(x + 2)^2 < 0$, b) $-(x + 2)^2 \le 0$, c) $-(x + 2)^2 > 0$, d) $-(x + 2)^2 \ge 0$.'
hint: 'Narysuj jedną wspólną parabolę: ma ramiona w dół ($a = -1 < 0$) i dotyka osi $OX$ w jednym punkcie $x_0 = -2$. Potem dla każdego podpunktu spójrz na ten rysunek!'
idea: 'Jedna parabola na wszystkie cztery pytania. $y = -(x + 2)^2$ ma ramiona w dół i dotyka osi $x$ tylko w wierzchołku $x_0 = -2$. Dla każdego innego $x$ kwadrat $(x + 2)^2$ jest dodatni, a minus przed nim robi z niego liczbę ujemną – wykres leży tam ściśle pod osią.'
parts:
  - label: 'a)'
    task: '-(x + 2)^2 < 0'
    idea: 'Ściśle pod osią leży cały wykres oprócz punktu styczności $x = -2$ – tam wartość wynosi $0$, a zero nie jest ujemne.'
    final: 'x \in \mathbb{R} \setminus \{-2\}'
  - label: 'b)'
    task: '-(x + 2)^2 \le 0'
    idea: 'Teraz zero też pasuje, więc dochodzi punkt styczności $x = -2$.'
    steps:
      - eq: '-(-2 + 2)^2 = -0^2 = 0'
        op: 'Zero spełnia warunek $\le 0$ – do rozwiązania z a) dołączamy $x = -2$'
    final: 'x \in \mathbb{R}'
  - label: 'c)'
    task: '-(x + 2)^2 > 0'
    idea: 'Parabola nigdzie nie wznosi się nad oś $x$ – żaden argument nie daje wartości dodatniej.'
    final: 'x \in \emptyset'
  - label: 'd)'
    task: '-(x + 2)^2 \ge 0'
    idea: 'Wartości dodatnich nie ma, ale nierówność nieostra dopuszcza też zero – a zero funkcja przyjmuje w jednym punkcie.'
    steps:
      - eq: '-(-2 + 2)^2 = 0'
        op: 'Tylko dla $x = -2$ wartość nie jest ujemna'
    final: 'x \in \{-2\}'
```

## Trening na przypadkach szczególnych

```match
title: Połącz nierówność kwadratową z jej zbiorem rozwiązań
pairs:
  - { left: '$(x - 3)^2 > 0$', right: '$x \in \mathbb{R} \setminus \{3\}$' }
  - { left: '$(x - 3)^2 \le 0$', right: '$x \in \{3\}$ (tylko jedna liczba)' }
  - { left: '$x^2 + 5 < 0$', right: '$x \in \emptyset$ (zbiór pusty)' }
  - { left: '$-x^2 - 5 < 0$', right: '$x \in \mathbb{R}$ (wszystkie liczby)' }
  - { left: '$x^2 - 9 \le 0$', right: '$x \in [-3; 3]$' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie rozwiązujesz nierówności kwadratowe
questions:
  - question: 'Dlaczego w nierówności kwadratowej ujemny wyróżnik ($\Delta < 0$) NIE oznacza automatycznie, że nierówność nie ma rozwiązań?'
    options:
      - text: 'Ponieważ przy $\Delta < 0$ parabola ma tylko jedno miejsce zerowe w wierzchołku.'
        feedback: 'Jedno miejsce zerowe występuje dla $\Delta = 0$, a nie dla $\Delta < 0$.'
      - text: 'Ponieważ $\Delta < 0$ mówi tylko, że parabola nie przecina osi $OX$ – cała leży nad nią albo pod nią, więc rozwiązaniem nierówności może być $\emptyset$ albo cały zbiór $\mathbb{R}$.'
        correct: true
      - text: 'Ponieważ dla $\Delta < 0$ każda nierówność kwadratowa ma zawsze rozwiązanie $x \in \mathbb{R}$.'
        feedback: 'Nie każda! Na przykład $x^2 + 5 < 0$ ma $\Delta < 0$, ale jej zbiór rozwiązań jest pusty ($\emptyset$).'
      - text: 'Ponieważ przy $\Delta < 0$ trzeba zmienić znak współczynnika $a$ na przeciwny.'
        feedback: 'Nie wolno samowolnie zmieniać znaku $a$ – wystarczy sprawdzić, czy cała parabola leży nad, czy pod osią $OX$.'
    explanation: 'Ujemna delta oznacza wyłącznie brak miejsc zerowych (brak rozwiązań RÓWNANIA $f(x) = 0$). Jeśli cała parabola leży po tej stronie osi $OX$, o którą pyta nierówność (np. $x^2 + 5 > 0$ albo $-x^2 - 5 < 0$), nierówność spełnia każda liczba rzeczywista.'

  - question: 'Jaki jest zbiór rozwiązań nierówności $x^2 - 6x + 9 > 0$?'
    options:
      - text: '$x \in \mathbb{R}$'
        feedback: 'Sprawdź liczbę $x = 3$: $3^2 - 6 \cdot 3 + 9 = 0$, a nierówność jest ostra ($0 > 0$ to fałsz!). Trójkę trzeba wyrzucić ze zbioru rozwiązań.'
      - text: '$x \in (3; +\infty)$'
        feedback: 'Dla liczb mniejszych od $3$ wyrażenie $(x - 3)^2$ też jest dodatnie! Sprawdź np. $x = 0$: $(0 - 3)^2 = 9 > 0$.'
      - text: '$x \in \emptyset$'
        feedback: 'Parabola $y = (x - 3)^2$ ma ramiona skierowane w górę i prawie w całości leży NAD osią $OX$, więc spełnia warunek $> 0$ niemal wszędzie.'
      - text: '$x \in \mathbb{R} \setminus \{3\}$'
        correct: true
    explanation: 'Zauważamy, że $x^2 - 6x + 9 = (x - 3)^2$. Parabola z ramionami w górę dotyka osi $OX$ w punkcie $x = 3$, a dla każdego innego $x$ leży ściśle nad osią. Zatem $x \in \mathbb{R} \setminus \{3\}$.'

  - question: 'Który przedział jest rozwiązaniem nierówności $-x^2 + 2x + 8 \ge 0$?'
    options:
      - text: '$x \in (-\infty; -2] \cup [4; +\infty)$'
        feedback: 'Uwaga na kierunek ramion! Tutaj $a = -1 < 0$, więc ramiona idą w DÓŁ, a część nad osią $OX$ leży MIĘDZY miejscami zerowymi.'
      - text: '$x \in (-2; 4)$'
        feedback: 'Nierówność ma znak nieostry $\ge$, więc miejsca zerowe $-2$ i $4$ należą do rozwiązania (przedział musi być domknięty).'
      - text: '$x \in [-2; 4]$'
        correct: true
      - text: '$x \in [-4; 2]$'
        feedback: 'Sprawdź znaki pierwiastków: dla $x = 4$ mamy $-16 + 8 + 8 = 0$, a dla $x = -2$ mamy $-4 - 4 + 8 = 0$. Miejsca zerowe to $-2$ i $4$.'
    explanation: |
      Najpierw obliczamy wyróżnik $\Delta$:

      $$
      \Delta = 2^2 - 4 \cdot (-1) \cdot 8 = 36
      $$

      Stąd $\sqrt{\Delta} = 6$, więc wyznaczamy oba miejsca zerowe:

      $$
      x_1 = \frac{-2 - 6}{-2} = 4
      $$

      $$
      x_2 = \frac{-2 + 6}{-2} = -2
      $$

      Ramiona paraboli idą w dół ($a = -1 < 0$), dlatego wartości nieujemne ($\ge 0$) leżą między miejscami zerowymi wraz z nimi:

      $$
      x \in [-2;\; 4]
      $$

  - question: 'Ile liczb całkowitych spełnia nierówność $x^2 - 5x < 0$?'
    options:
      - text: '$6$'
        feedback: 'Znak nierówności jest ostry ($<$), więc miejsca zerowe $0$ i $5$ NIE spełniają nierówności ($0 < 0$ to fałsz!).'
      - text: '$5$'
        feedback: 'Wypisz wszystkie liczby całkowite leżące ściśle między $0$ a $5$: to $1, 2, 3, 4$ – ile ich jest?'
      - text: 'nieskończenie wiele'
        feedback: 'Taki błąd powstaje po nieuprawnionym podzieleniu obu stron przez $x$ (co daje fałszywe $x < 5$). Dla $x = -1$ mamy $(-1)^2 - 5(-1) = 6$, co nie jest mniejsze od $0$!'
      - text: '$4$'
        correct: true
    explanation: 'Wyłączamy $x$ przed nawias: $x(x - 5) < 0$. Miejsca zerowe to $0$ i $5$, ramiona skierowane są w górę ($a = 1 > 0$), więc część pod osią to przedział otwarty $(0; 5)$. Leżą w nim dokładnie cztery liczby całkowite: $1, 2, 3, 4$.'
```

## Podsumowanie

- **Sens geometryczny:** nierówność $ax^2 + bx + c > 0$ pyta, dla jakich $x$ parabola wisi nad osią $OX$, a $ax^2 + bx + c < 0$ – dla jakich $x$ znajduje się pod osią $OX$.
- **Cztery żelazne kroki:** (1) zero po prawej stronie, (2) miejsca zerowe, (3) schematyczny rysunek paraboli na osi $OX$ z właściwym kierunkiem ramion i rodzajem kółek, (4) odczyt przedziałów i szybkie sprawdzenie na jednej liczbie.
- **Zakaz dzielenia przez zmienną i wyciągania pierwiastka bez wykresu:** w nierównościach typu $x^2 > 9$ i $3x^2 \ge 12x$ zawsze przenoś wszystko na jedną stronę.
- **Uwaga na $\Delta = 0$:** punkt styczności z osią $OX$ decyduje o różnicy między $\mathbb{R}$ a $\mathbb{R} \setminus \{x_0\}$ oraz między $\emptyset$ a jednoelementowym zbiorem $\{x_0\}$.
- **Uwaga na $\Delta < 0$:** brak miejsc zerowych wcale nie oznacza braku rozwiązań nierówności – cała parabola leży po jednej stronie osi, więc rozwiązaniem jest albo $\emptyset$, albo całe $\mathbb{R}$.
