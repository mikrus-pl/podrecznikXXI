---
title: "Równania i nierówności typu |x − a| = r, < r oraz ≥ r metodą geometryczną"
requirements: ["I.7"]
minutes: 45
status: szkic
goals:
  - rozwiążesz równania typu |x − a| = r metodą geometryczną, uwzględniając przypadki brzegowe r = 0 i r < 0,
  - rozwiążesz nierówności typu |x − a| < r, ≤ r, > r oraz ≥ r za pomocą jednego rysunku na osi liczbowej,
  - poprawnie wyizolujesz wartość bezwzględną i odczytasz ujemny środek z zapisu |x + c|,
  - zapiszesz dany przedział lub sumę dwóch półprostych za pomocą jednej nierówności z wartością bezwzględną.
keywords: [równanie z wartością bezwzględną, nierówność z wartością bezwzględną, metoda geometryczna, środek przedziału, promień, oś liczbowa, przypadki brzegowe]
---

## Kontrola jakości w fabryce czekolady

W przemyśle, laboratoriach i elektronice żaden pomiar ani żaden produkt nie jest idealny co do tysięcznej części jednostki. Dlatego inżynierowie określają **tolerancję produkcyjną** – czyli największe dopuszczalne odchylenie rzeczywistego wyniku od wartości docelowej. Ten sam zapis opisuje **błąd pomiaru** w fizyce oraz zakres bezpiecznej temperatury pracy urządzeń.

Wyobraź sobie automat, który odlewa tabliczki czekolady o masie docelowej $100\text{ g}$. Masa $x$ poprawnej tabliczki może odbiegać od $100\text{ g}$ co najwyżej o $2\text{ g}$ w górę albo w dół. Zamiast pisać dwa osobne warunki, wystarczy jedno zwięzłe zdanie z **wartością bezwzględną** – czyli odległością między liczbami na osi liczbowej:

$$
\lvert x - 100 \rvert \le 2
$$

Przeczytaj ten zapis na głos w języku odległości: **„odległość masy $x$ od $100$ jest nie większa niż $2$”**. Od razu widzisz na osi liczbowej, że poprawne tabliczki leżą w przedziale $[98; 102]$.

A kiedy linia produkcyjna ma **odrzucić** tabliczkę jako wadliwą? Gdy jej masa odbiega od $100\text{ g}$ o **więcej** niż $2\text{ g}$:

$$
\lvert x - 100 \rvert > 2 \iff x \in (-\infty; 98) \cup (102; +\infty)
$$

Ta lekcja odblokowuje jeden prosty schemat rysunkowy na osi liczbowej. Zamiast uczyć się na pamięć sześciu osobnych wzorów, rozwiążesz każde równanie i każdą nierówność tego typu z jednego obrazu.

```recap
title: Zanim zaczniesz – trzy rzeczy, na których opiera się ta lekcja
tabs:
  - label: Wartość bezwzględna jako odległość
    text: |
      Zapis $\lvert x - a \rvert$ oznacza odległość liczby $x$ od liczby $a$ na osi liczbowej. Odległość jest zawsze nieujemna ($\ge 0$), a zapis $\lvert x + c \rvert = \lvert x - (-c) \rvert$ mierzy odległość od liczby $-c$.
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
  - label: Przedziały otwarte i domknięte
    text: |
      Nawias okrągły $(p; k)$ i puste kółko oznaczają, że końce nie należą do przedziału (znaki ostre $<$ i $>$). Nawias kwadratowy $[p; k]$ i zamalowane kółko oznaczają, że końce należą do przedziału (znaki nieostre $\le$ i $\ge$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
  - label: Suma zbiorów na osi liczbowej
    text: |
      Symbol $\cup$ oznacza sumę zbiorów – bierzemy wszystkie liczby należące do pierwszego lub do drugiego przedziału. Zapis $(-\infty; p) \cup (k; +\infty)$ opisuje dwie rozłączne **półproste**, czyli części osi ciągnące się bez końca w przeciwne strony.
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
```

## Jeden rysunek zamiast sześciu regułek na pamięć

Wiele osób uczy się na pamięć osobnych schematów dla znaków $=$, $<$, $\le$, $>$, $\ge$. W stresie łatwo wtedy pomylić, kiedy rozwiązaniem jest jeden przedział, a kiedy suma dwóch półprostych.

Tymczasem **wszystkie te przypadki wyrastają z jednego rysunku na osi liczbowej** (dla dodatniej prawej strony $r > 0$). Potrzebujesz tylko dwóch liczb z zapisu $\lvert x - a \rvert \;\square\; r$:
- **środka $a$** – punktu startowego na osi liczbowej, od którego mierzymy odległość,
- **promienia $r$** – odległości odmierzanej od środka $a$ w lewo (do granicy $a - r$) oraz w prawo (do granicy $a + r$).

Znak między lewą a prawą stroną od razu mówi, którą część osi wybierasz:
- **Równanie $\lvert x - a \rvert = r$** – szukasz punktów leżących **dokładnie w odległości $r$** od $a$. Są tylko dwa takie punkty: $a - r$ oraz $a + r$.
- **Nierówność $\lvert x - a \rvert < r$ (lub $\le r$)** – **pasmo blisko środka** (jak zakres tolerancji). Szukasz liczb leżących **bliżej** niż $r$ od punktu $a$, czyli wewnątrz odcinka między $a - r$ a $a + r$.
- **Nierówność $\lvert x - a \rvert \ge r$ (lub $> r$)** – **strefa zakazana wokół $a$**. Szukasz liczb leżących **dalej** niż $r$ od środka – na lewo od $a - r$ albo na prawo od $a + r$.

```text
                       |<--- r --->|<--- r --->|
  Os liczbowa:   ------+-----------+-----------+------>
                     a - r         a         a + r

  |x - a| = r    :     *                       *        dwa punkty: {a - r, a + r}

  |x - a| < r    :     o=======================o        wnetrze odcinka: (a - r; a + r)

  |x - a| >= r   : <===*                       *===>    strefa zakazana (zewnetrze):
                                                        (-oo; a - r] U [a + r; +oo)
```

Sprawdź teraz na żywym rysunku, jak zmiana znaku, środka $a$ i promienia $r$ od razu zmienia zbiór rozwiązań.

```scene
model: matematyka/wartosc-bezwzgledna-odleglosc
title: Jeden rysunek dla =, <, ≤, > i ≥
caption: 'Kliknij znak nad osią – zbiór rozwiązań zmienia się od razu. Środek a przeciągniesz po osi, promień r – za groty strzałek (albo suwakami).'
height: 440
params: { tryb: rownanie, od: -10, do: 10 }
controls:
  - { id: a, label: 'Środek a', type: slider, min: -8, max: 8, step: 1, value: 3 }
  - { id: r, label: 'Prawa strona r', type: slider, min: -5, max: 8, step: 1, value: 4 }
steps:
  - title: Środek i promień
    text: 'Stań w $a = 3$ i odmierz $r = 4$ w lewo i w prawo: lądujesz w $-1$ i w $7$. Równanie $\lvert x - 3 \rvert = 4$ ma dokładnie te dwa rozwiązania.'
    focus: promien
    state: { tryb: rownanie, a: 3, r: 4, znak: "=", punkt: false }
  - title: 'Wnętrze odcinka: „<”'
    text: 'Kliknij $<$: liczby **bliżej** niż $4$ od środka $3$ to wnętrze odcinka $(-1; 7)$. Końce są puste, bo odległość $4$ nie jest mniejsza od $4$.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: 3, r: 4, znak: "<", punkt: false }
  - title: Ostry czy nieostry znak
    text: 'Przy $\le$ końce się zamalowują: $[-1; 7]$. Obszar pozostaje ten sam – zmienia się tylko to, czy granice należą.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: 3, r: 4, znak: "<=", punkt: false }
  - title: 'Strefa zakazana: „≥”'
    text: '$\lvert x + 1 \rvert \ge 3$ to $\lvert x - (-1) \rvert \ge 3$: środek $-1$, promień $3$. Co najmniej $3$ od środka – dwie półproste $(-\infty; -4] \cup [2; +\infty)$.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: -1, r: 3, znak: ">=", punkt: false }
  - title: Plus w środku
    text: '$\lvert x + 2 \rvert = 5$: środkiem jest $-2$. Odskok o $5$ w lewo i w prawo daje $x = -7$ lub $x = 3$.'
    focus: srodek
    state: { tryb: rownanie, a: -2, r: 5, znak: "=", punkt: false }
  - title: Sprawdź jedną liczbę
    text: 'Biały punkt to próba. Dla $x = 5$: $\lvert 5 - 3 \rvert = 2 < 4$ – spełnia. Przeciągnij go za $7$ i zobacz, jak zmienia się werdykt.'
    focus: sprawdzenie
    state: { tryb: rownanie, a: 3, r: 4, znak: "<", punkt: true, x: 5 }
  - title: Gdy r = 0
    text: '$\lvert x - 3 \rvert \le 0$: mniejsza od zera odległość być nie może, równa zero – tylko w samym środku. Zbiór $\{3\}$. Kliknij $<$ i $>$, żeby zobaczyć $\emptyset$ i $\mathbb{R} \setminus \{3\}$.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: 3, r: 0, znak: "<=", punkt: false }
  - title: Gdy r < 0
    text: '$\lvert x - 3 \rvert > -4$: każda odległość ($\ge 0$) jest większa od $-4$, więc $x \in \mathbb{R}$. Kliknij $<$ – nie spełnia jej żadna liczba.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: 3, r: -4, znak: ">", punkt: false }
parts:
  - id: zapis
    name: Równanie lub nierówność
    text: 'Zapis $\lvert x - a \rvert$ z odczytanym środkiem i to samo zdanie w języku odległości.'
  - id: znaki
    name: Znak relacji
    text: '$=$ – dwa punkty, $<$ i $\le$ – wnętrze odcinka, $>$ i $\ge$ – dwie zewnętrzne półproste.'
  - id: srodek
    name: Środek a
    text: 'Punkt startowy. Przy $\lvert x + c \rvert$ środkiem jest $-c$.'
  - id: promien
    name: Promień r
    text: 'Odległość odmierzana od środka w obie strony: granice $a - r$ i $a + r$.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Kółko pełne – granica należy (znak $\le$, $\ge$, $=$), puste – nie należy ($<$, $>$).'
  - id: sprawdzenie
    name: Komentarz i próba
    text: 'Opis zbioru albo sprawdzenie wybranej liczby: liczymy jej odległość od środka i porównujemy z $r$.'
```

```steps
title: Uniwersalny schemat 4 kroków (metoda geometryczna)
steps:
  - icon: ⚠️
    title: 'Krok 1: Sprawdź znak liczby $r$ po prawej stronie!'
    text: 'Zanim narysujesz oś, spójrz na prawą stronę. Metoda z odkładaniem promienia $r$ działa dla $r > 0$. Jeśli $r = 0$ albo $r < 0$, włączasz alarm przypadków brzegowych (omawiamy je za chwilę).'
  - icon: 📍
    title: 'Krok 2: Odczytaj środek $a$'
    text: 'We wzorze $\lvert x - a \rvert$ w środku stoi minus. Jeśli w zadaniu masz $\lvert x + c \rvert$, natychmiast przepisz je jako $\lvert x - (-c) \rvert$ – wtedy środkiem jest liczba ujemna $-c$!'
  - icon: ↔️
    title: 'Krok 3: Odskocz o promień $r$ w lewo i w prawo'
    text: 'Zaznacz środek $a$ na osi. Lewa granica to $a - r$, prawa granica to $a + r$.'
  - icon: 🎯
    title: 'Krok 4: Dobierz obszar i rodzaj końców'
    text: 'Dla $=$ zaznaczasz tylko dwa punkty graniczne. Dla $<$ lub $\le$ bierzesz **wnętrze** między granicami (pasmo blisko środka). Dla $>$ lub $\ge$ bierzesz **zewnętrze** (strefę zakazaną). Znak ostry ($<, >$) daje końce otwarte `(` `)`, a nieostry ($\le, \ge$) – końce domknięte `[` `]`.'
done: Jeden schemat załatwia wszystkie równania i nierówności tego typu!
```

| równanie lub nierówność (dla $r > 0$) | znaczenie po polsku | zbiór rozwiązań |
|---|---|---|
| $\lvert x - a \rvert = r$ | odległość od $a$ równa $r$ | $x \in \{a - r,\, a + r\}$ |
| $\lvert x - a \rvert < r$ | odległość od $a$ mniejsza niż $r$ | $x \in (a - r;\, a + r)$ |
| $\lvert x - a \rvert \le r$ | odległość od $a$ nie większa niż $r$ | $x \in [a - r;\, a + r]$ |
| $\lvert x - a \rvert > r$ | odległość od $a$ większa niż $r$ | $x \in (-\infty;\, a - r) \cup (a + r;\, +\infty)$ |
| $\lvert x - a \rvert \ge r$ | odległość od $a$ nie mniejsza niż $r$ | $x \in (-\infty;\, a - r] \cup [a + r;\, +\infty)$ |

## Alarm przypadków brzegowych: co gdy r = 0 albo r < 0?

**Przypadek brzegowy** to szczególna sytuacja na granicy działania zwykłego schematu – tutaj $r = 0$ lub $r < 0$, gdy nie można odmierzyć dodatniego promienia. Nie wolno wtedy bezmyślnie wstawiać ujemnego $r$ do wzoru $(a - r; a + r)$, bo powstałby odwrócony przedział!

Zamiast schematu użyj jednej prostej zasady: **wartość bezwzględna $\lvert x - a \rvert$ to odległość, więc ZAWSZE jest liczbą nieujemną ($\ge 0$).** Pamiętaj też, że symbol $\emptyset$ oznacza **zbiór pusty**, czyli brak jakichkolwiek rozwiązań.

Sprawdź wszystkie przypadki brzegowe na przykładzie środka $a = 3$:

| zapis | pytanie w języku odległości | zbiór rozwiązań |
|---|---|---|
| $\lvert x - 3 \rvert = 0$ | Który punkt leży w odległości $0$ od $3$? | dokładnie jeden: $x = 3$ |
| $\lvert x - 3 \rvert = -5$ | Czy odległość może wynosić $-5$? Nigdy! | brak rozwiązań ($x \in \emptyset$) |
| $\lvert x - 3 \rvert < 0$ | Czy odległość może być mniejsza od $0$? Nigdy! | brak rozwiązań ($x \in \emptyset$) |
| $\lvert x - 3 \rvert \le 0$ | Mniejsza od $0$ być nie może, ale równa $0$ tak! | dokładnie jeden: $x \in \{3\}$ |
| $\lvert x - 3 \rvert > 0$ | Które punkty mają dodatnią odległość od $3$? | wszystkie oprócz $3$: $x \in \mathbb{R} \setminus \{3\}$ |
| $\lvert x - 3 \rvert \ge 0$ | Kiedy odległość jest nieujemna? Zawsze! | każda liczba: $x \in \mathbb{R}$ |
| $\lvert x - 3 \rvert > -4$ (lub $\ge -4$) | Czy liczba nieujemna jest zawsze większa od $-4$? Tak! | każda liczba: $x \in \mathbb{R}$ |
| $\lvert x - 3 \rvert < -4$ (lub $\le -4$) | Czy liczba nieujemna może być mniejsza od $-4$? Nigdy! | brak rozwiązań ($x \in \emptyset$) |

```callout
kind: uwaga
title: Najczęstsza pułapka z liczbą ujemną po prawej stronie
text: 'Gdy uczniowie widzą ujemną liczbę po prawej stronie, jak w $\lvert x + 2 \rvert \ge -1$, z rozpędu piszą „brak rozwiązań”. Zatrzymaj się na sekundę! Lewa strona jest **zawsze nieujemna** ($\ge 0$), więc **zawsze** jest większa od $-1$. Odpowiedź to nie zbiór pusty, lecz całe $x \in \mathbb{R}$!'
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Równanie z plusem w środku

```derivation
title: 'Przykład 1 – plus w środku'
task: '\lvert x + 2 \rvert = 5'
idea: '$\lvert x - a \rvert$ to odległość liczby $x$ od liczby $a$ na osi. Plus w środku przepisujemy jako odjęcie liczby przeciwnej – wtedy widać środek. W odległości dokładnie $5$ od środka leżą dwa punkty: jeden na lewo, drugi na prawo.'
steps:
  - eq: '\lvert x + 2 \rvert = 5'
    op: 'Przepisujemy $x + 2$ jako $x - (-2)$'
    why: 'Dodać $2$ to to samo, co odjąć $-2$. Dopiero zapis z minusem pasuje do wzoru $\lvert x - a \rvert$ i pokazuje środek $a = -2$ (a nie $2$).'
  - eq: '\lvert x - (-2) \rvert = 5'
    op: 'Odmierzamy $5$ w lewo i w prawo od $-2$'
    why: 'Prawa strona $5 > 0$, więc są dokładnie dwa takie punkty. Ten sam wynik daje rachunek: liczba o wartości bezwzględnej $5$ to $5$ albo $-5$, więc $x + 2 = 5$ lub $x + 2 = -5$.'
  - eq: 'x_1 = -2 - 5 = -7, \qquad x_2 = -2 + 5 = 3'
    note: 'Sprawdzenie: dla $x = -7$ mamy $\lvert -5 \rvert = 5$, a dla $x = 3$ mamy $\lvert 5 \rvert = 5$.'
final: 'x \in \{-7,\, 3\}'
```

### Przykład 2: Nierówność opisująca wnętrze odcinka

```derivation
title: 'Przykład 2 – wnętrze odcinka'
task: '\lvert x - 3 \rvert < 4'
idea: '$\lvert x - 3 \rvert$ to odległość liczby $x$ od $3$. Nierówność pyta: które liczby leżą bliżej niż $4$ od punktu $3$? Odmierzamy $4$ w obie strony od środka – rozwiązaniem jest wnętrze tego odcinka.'
steps:
  - eq: '\lvert x - 3 \rvert < 4'
    op: 'Środek $a = 3$, promień $r = 4$ – odmierzamy $4$ w lewo i w prawo'
    why: 'We wzorze $\lvert x - a \rvert$ stoi już minus, więc środkiem jest $+3$. Promień $4$ jest dodatni, więc działa zwykły rysunek.'
  - eq: 'a - r = 3 - 4 = -1, \qquad a + r = 3 + 4 = 7'
    op: 'Bierzemy wnętrze odcinka bez końców'
    why: 'Bliżej niż $4$ od środka leżą punkty między $-1$ a $7$. Same końce są w odległości dokładnie $4$, a $4$ nie jest mniejsze od $4$ – kółka puste.'
final: 'x \in (-1;\, 7)'
```

### Przykład 3: Nierówność typu „strefa zakazana”

```derivation
title: 'Przykład 3 – „strefa zakazana”'
task: '\lvert x + 1 \rvert \ge 3'
idea: 'Zapis $\lvert x + 1 \rvert$ to odległość od $-1$, bo $x + 1 = x - (-1)$. Nierówność pyta o liczby oddalone od $-1$ o co najmniej $3$ – to „strefa zakazana”: rozwiązaniem są dwie półproste na zewnątrz odcinka.'
steps:
  - eq: '\lvert x + 1 \rvert \ge 3'
    op: 'Przepisujemy $x + 1$ jako $x - (-1)$'
    why: 'Dodać $1$ to to samo, co odjąć $-1$. Wzór $\lvert x - a \rvert$ mierzy odległość od $a$, więc dopiero po tej zmianie widać środek $a = -1$.'
  - eq: '\lvert x - (-1) \rvert \ge 3'
    op: 'Odmierzamy promień $3$ w lewo i w prawo od $-1$'
  - eq: '-1 - 3 = -4, \qquad -1 + 3 = 2'
    op: 'Bierzemy zewnętrze odcinka razem z końcami'
    why: 'Co najmniej $3$ od środka leżą punkty na lewo od $-4$ i na prawo od $2$. Same granice są w odległości dokładnie $3$, a to spełnia warunek „$\ge 3$” – kółka zamalowane.'
final: 'x \in (-\infty;\, -4] \cup [2;\, +\infty)'
```

### Przykład 4: Najpierw wyizoluj wartość bezwzględną!

**Wyizolowanie wartości bezwzględnej** oznacza takie przekształcenie równania lub nierówności, aby po jednej stronie została sama wartość bezwzględna – bez liczb pomnożonych przed nią ani dodanych obok niej.

```derivation
title: 'Przykład 4 – najpierw izolujemy wartość bezwzględną'
intro: 'Zanim odczytasz środek i promień, po lewej stronie musi zostać **sama** wartość bezwzględna.'
task: '2\lvert x - 4 \rvert + 1 \le 7'
idea: 'Rysunek z odległością działa tylko dla samej wartości bezwzględnej. Izolujemy ją tak jak niewiadomą w równaniu – najpierw odejmujemy, potem dzielimy – a dopiero potem odczytujemy środek i promień.'
steps:
  - eq: '2\lvert x - 4 \rvert + 1 \le 7'
    op: 'Odejmujemy $1$ od obu stron'
    why: 'Odjęcie tej samej liczby od obu stron nie zmienia zwrotu nierówności.'
  - eq: '2\lvert x - 4 \rvert \le 6'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dzielimy przez liczbę dodatnią, więc znak $\le$ zostaje: połowa mniejszej liczby jest nadal mniejsza od połowy większej. Dzielenie przez liczbę ujemną odwróciłoby zwrot – np. $2 < 3$, ale $-2 > -3$.'
  - eq: '\lvert x - 4 \rvert \le 3'
    note: 'Środek $a = 4$, promień $r = 3 > 0$.'
    op: 'Odmierzamy $3$ w lewo i w prawo od $4$'
  - eq: '4 - 3 = 1, \qquad 4 + 3 = 7'
    op: 'Bierzemy wnętrze odcinka razem z końcami'
    why: 'Odległość od $4$ nie większa niż $3$ mają liczby od $1$ do $7$ – łącznie z końcami, bo znak $\le$ dopuszcza równość.'
final: 'x \in [1;\, 7]'
```

```callout
kind: uwaga
title: Uwaga na minus przed wartością bezwzględną przy izolowaniu!
text: 'Jeśli przed wartością bezwzględną stoi **liczba ujemna** – na przykład $-2\lvert x - 4 \rvert \le -6$ – to w momencie dzielenia obu stron nierówności przez $-2$ **odwracasz znak nierówności**: otrzymujesz $\lvert x - 4 \rvert \ge 3$ (a więc dwie zewnętrzne półproste zamiast odcinka!). Podobnie w nierówności $5 - \lvert x - 1 \rvert > 2$ najpierw przenosisz liczbę $5$ ($-\lvert x - 1 \rvert > -3$), a potem mnożysz przez $-1$, zmieniając znak na $\lvert x - 1 \rvert < 3$.'
```

## Zadanie odwrotne: jak zamienić przedział na nierówność z wartością bezwzględną?

Często na sprawdzianach i maturze pojawia się pytanie w drugą stronę: **dany jest gotowy przedział, na przykład $[-2; 8]$, a Twoim zadaniem jest zapisać go za pomocą jednej nierówności z wartością bezwzględną.**

Skoro przedział $[a - r; a + r]$ jest symetryczny względem środka $a$, wystarczy wyznaczyć dwie liczby:
- **Środek $a$** – to **średnia arytmetyczna** obu końców $p$ i $k$, czyli ich suma podzielona przez $2$ (punkt leżący dokładnie w połowie między końcami):

$$
a = \frac{p + k}{2}
$$

- **Promień $r$** – to **połowa długości** całego odcinka (czyli odległość ze środka do dowolnego końca, równa też $k - a$):

$$
r = \frac{k - p}{2}
$$

### Przykład odwrotny 1: Przedział [−2; 8]

```derivation
title: 'Przykład odwrotny 1 – przedział domknięty'
intro: 'Końce badanego przedziału to $p = -2$ oraz $k = 8$.'
task: '[-2;\, 8]'
idea: 'Przedział to wszystkie liczby oddalone od jego środka o co najwyżej połowę jego długości. Środek $a$ to średnia końców, promień $r$ – połowa długości. Końce należą do przedziału, więc znak będzie nieostry: $\le$.'
steps:
  - eq: 'a = \frac{-2 + 8}{2} = \frac{6}{2} = 3'
    op: 'Teraz promień – połowa długości odcinka'
    why: 'Środek dzieli odcinek na dwie równe połowy, więc odległość od środka do każdego z końców to połowa długości całego odcinka.'
  - eq: 'r = \frac{8 - (-2)}{2} = \frac{10}{2} = 5'
    note: 'Szybka kontrola: $3 - 5 = -2$ oraz $3 + 5 = 8$ – oba końce się zgadzają!'
    op: 'Przedział domknięty – znak nieostry $\le$'
    why: 'Końce $-2$ i $8$ leżą w odległości dokładnie $5$ od środka i należą do przedziału, więc dopuszczamy równość.'
final: '\lvert x - 3 \rvert \le 5'
```

### Przykład odwrotny 2: Zbiór (−∞; −7) ∪ (−1; +∞)

```derivation
title: 'Przykład odwrotny 2 – dwie półproste'
intro: 'Mamy dwie zewnętrzne półproste („strefa zakazana”), a końce pustej strefy w środku to $p = -7$ oraz $k = -1$.'
task: '(-\infty;\, -7) \cup (-1;\, +\infty)'
idea: 'Dwie zewnętrzne półproste to „strefa zakazana” – nierówność $\lvert x - a \rvert > r$. Środek $a$ i promień $r$ liczymy z końców pustej strefy, $-7$ i $-1$, tak jak dla zwykłego odcinka.'
steps:
  - eq: 'a = \frac{-7 + (-1)}{2} = \frac{-8}{2} = -4'
    op: 'Teraz promień – połowa odległości między $-7$ a $-1$'
  - eq: 'r = \frac{-1 - (-7)}{2} = \frac{6}{2} = 3'
    note: 'Kontrola: $-4 - 3 = -7$ oraz $-4 + 3 = -1$.'
    op: 'Zewnętrze bez końców – znak ostry $>$'
    why: 'Rozwiązania leżą dalej niż $3$ od $-4$. Same końce $-7$ i $-1$ są w odległości dokładnie $3$ i do zbioru nie należą.'
  - eq: '\lvert x - (-4) \rvert > 3'
    op: 'Upraszczamy: $x - (-4) = x + 4$'
    why: 'Odjęcie liczby ujemnej to dodanie liczby przeciwnej.'
final: '\lvert x + 4 \rvert > 3'
```

```callout
kind: wskazowka
title: Błyskawiczna metoda sprawdzenia zadania odwrotnego
text: 'Po napisaniu własnej nierówności (np. $\lvert x + 4 \rvert > 3$) **podstaw oba końce** z treści zadania: dla $x = -7$ dostajesz $\lvert -3 \rvert$, czyli $3$, a dla $x = -1$ dostajesz $\lvert 3 \rvert$, czyli również $3$. Jeśli dla obu końców wychodzi dokładnie promień $r$, to środek i promień masz wyznaczone bezbłędnie!'
```

## Poćwicz samodzielnie

Na początek krótka rozgrzewka na osi liczbowej: znajdź środek przedziału, który wyznacza liczbę $a$ w nierówności.

```numberline
task: 'Zaznacz na osi liczbowej środek a przedziału [-5; 3], który posłuży do zapisania go za pomocą wartości bezwzględnej.'
min: -6
max: 4
subdivisions: 2
target: -1
tolerance: 0.05
```

```reveal
title: 'Zadanie 1 – Nierówność ze znakiem plus i liczby całkowite'
prompt: |
  Rozwiąż nierówność metodą geometryczną, a następnie policz, ile liczb całkowitych ją spełnia:

  $$
  \lvert x + 3 \rvert < 5
  $$
hint: 'Przepisz lewą stronę jako $\lvert x - (-3) \rvert < 5$. Uważaj, że końce przedziału są otwarte!'
idea: '$\lvert x + 3 \rvert = \lvert x - (-3) \rvert$ to odległość od $-3$. Nierówność $< 5$ pyta o liczby leżące bliżej niż $5$ od $-3$ – to wnętrze odcinka bez końców.'
parts:
  - label: 'a) zbiór rozwiązań'
    task: '\lvert x + 3 \rvert < 5'
    steps:
      - eq: '\lvert x + 3 \rvert < 5'
        op: 'Zapisujemy plus jako odjęcie liczby przeciwnej'
        why: '$x + 3 = x - (-3)$. Wzór $\lvert x - a \rvert$ mierzy odległość od $a$, więc środkiem jest $-3$, a nie $3$.'
      - eq: '\lvert x - (-3) \rvert < 5'
        op: 'Odmierzamy $5$ w lewo i w prawo od $-3$'
      - eq: '-3 - 5 = -8, \qquad -3 + 5 = 2'
        op: 'Bierzemy wnętrze odcinka bez końców'
        why: 'Znak $<$ jest ostry: końce $-8$ i $2$ leżą w odległości dokładnie $5$, a nie mniejszej.'
    final: 'x \in (-8;\, 2)'
  - label: 'b) ile liczb całkowitych?'
    task: 'x \in (-8;\, 2)'
    idea: 'Wypisujemy liczby całkowite leżące ściśle między $-8$ a $2$ – bez samych końców.'
    steps:
      - eq: '\{-7,\; -6,\; -5,\; -4,\; -3,\; -2,\; -1,\; 0,\; 1\}'
        op: 'Liczymy elementy'
        why: 'Szybciej: od $-7$ do $1$ jest $1 - (-7) + 1 = 9$ liczb – różnica końców plus jeden, bo liczymy oba końce.'
    final: '9\ \text{liczb całkowitych}'
```

```reveal
title: 'Zadanie 2 – Izolowanie wartości bezwzględnej oraz przypadek brzegowy'
prompt: |
  Rozwiąż równanie oraz nierówność:

  $$
  3\lvert x - 2 \rvert - 4 = 11 \qquad \text{oraz} \qquad \lvert x - 5 \rvert \ge -2
  $$
hint: 'W równaniu najpierw dodaj $4$ i podziel przez $3$. W nierówności nie rysuj promienia ujemnego – zastanów się nad znakiem lewej strony!'
idea: 'To dwa osobne zadania. W równaniu najpierw izolujemy wartość bezwzględną, a potem odmierzamy promień. W nierówności z ujemną prawą stroną nic nie odmierzamy – wystarczy pamiętać, że odległość nigdy nie jest ujemna.'
parts:
  - label: 'a) równanie'
    task: '3\lvert x - 2 \rvert - 4 = 11'
    steps:
      - eq: '3\lvert x - 2 \rvert - 4 = 11'
        op: 'Dodajemy $4$ do obu stron'
        why: 'Jak na wadze: to samo po obu stronach zachowuje równość. Chcemy zostawić po lewej samą wartość bezwzględną – tylko ją umiemy czytać jako odległość.'
      - eq: '3\lvert x - 2 \rvert = 15'
        op: 'Dzielimy obie strony przez $3$'
      - eq: '\lvert x - 2 \rvert = 5'
        note: 'Środek $a = 2$, promień $r = 5 > 0$.'
        op: 'Odmierzamy $5$ w lewo i w prawo od $2$'
        why: 'W odległości dokładnie $5$ od $2$ leżą tylko dwa punkty – po jednym z każdej strony.'
      - eq: 'x_1 = 2 - 5 = -3, \qquad x_2 = 2 + 5 = 7'
        note: 'Sprawdzenie: dla obu liczb $\lvert x - 2 \rvert = 5$, a $3 \cdot 5 - 4 = 11$.'
    final: 'x \in \{-3,\, 7\}'
  - label: 'b) nierówność z ujemną prawą stroną'
    task: '\lvert x - 5 \rvert \ge -2'
    idea: 'Wartość bezwzględna to odległość, a odległość nigdy nie jest ujemna. Liczba nieujemna jest zawsze większa od $-2$ – więc nierówność zachodzi dla każdego $x$.'
    steps:
      - eq: '\lvert x - 5 \rvert \ge 0 > -2'
        op: 'Lewa strona jest zawsze co najmniej zerem, a zero jest większe od $-2$'
    final: 'x \in \mathbb{R}'
```

```reveal
title: 'Zadanie 3 – Zapisz przedział jako nierówność z wartością bezwzględną'
prompt: 'Zapisz przedział otwarty $(-6;\, 4)$ za pomocą jednej nierówności z wartością bezwzględną.'
hint: 'Oblicz środek $a = \frac{-6 + 4}{2}$ oraz promień $r = \frac{4 - (-6)}{2}$. Pamiętaj o znaku plus przy ujemnym środku.'
idea: 'Przedział otwarty wokół środka $a$ to liczby leżące bliżej niż $r$ od $a$, czyli $\lvert x - a \rvert < r$. Środek to średnia końców, promień – połowa długości odcinka.'
steps:
  - eq: 'a = \frac{-6 + 4}{2} = \frac{-2}{2} = -1'
    op: 'Teraz promień – połowa długości odcinka'
    why: 'Środek dzieli odcinek na dwie równe połowy, więc odległość od środka do każdego z końców to połowa długości całego odcinka.'
  - eq: 'r = \frac{4 - (-6)}{2} = \frac{10}{2} = 5'
    note: 'Kontrola: $-1 - 5 = -6$ oraz $-1 + 5 = 4$.'
    op: 'Przedział otwarty – znak ostry $<$'
    why: 'Liczby z wnętrza leżą ściśle bliżej niż $5$ od $-1$. Końce, w odległości dokładnie $5$, nie należą do przedziału.'
  - eq: '\lvert x - (-1) \rvert < 5'
    op: 'Upraszczamy: $x - (-1) = x + 1$'
    why: 'Odjęcie liczby ujemnej to dodanie liczby przeciwnej.'
final: '\lvert x + 1 \rvert < 5'
```

```match
title: 'Ta sama lewa strona |x − 2|, pięć zupełnie innych wyników!'
pairs:
  - { left: '$\lvert x - 2 \rvert = 5$', right: '$x \in \{-3,\, 7\}$' }
  - { left: '$\lvert x - 2 \rvert < 5$', right: '$x \in (-3;\, 7)$' }
  - { left: '$\lvert x - 2 \rvert \ge 5$', right: '$x \in (-\infty;\, -3] \cup [7;\, +\infty)$' }
  - { left: '$\lvert x - 2 \rvert \le 0$', right: '$x \in \{2\}$' }
  - { left: '$\lvert x - 2 \rvert < -5$', right: '$x \in \emptyset$' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego zbiór rozwiązań nierówności $\lvert x - 4 \rvert \ge 3$ składa się z dwóch oddzielnych półprostych, a nie z jednego przedziału?'
    options:
      - text: 'Ponieważ każda nierówność z wartością bezwzględną ma zawsze dwa przedziały w rozwiązaniu.'
        feedback: 'Nierówności ze znakiem $<$ lub $\le$ (dla $r > 0$) dają dokładnie jeden spójny przedział – wnętrze odcinka!'
      - text: 'Ponieważ szukamy liczb leżących w odległości co najmniej $3$ od czwórki, czyli po obu zewnętrznych stronach odcinka $(1;\, 7)$.'
        correct: true
      - text: 'Ponieważ liczba $4$ jest dodatnia.'
        feedback: 'Znak środka $a$ decyduje tylko o tym, gdzie stoimy na osi – o tym, czy bierzemy wnętrze, czy zewnętrze, decyduje kierunek znaku nierówności ($\ge$ kontra $\le$).'
      - text: 'Ponieważ znak $\ge$ zawsze wyklucza liczby ujemne.'
        feedback: 'Dla $x = -10$ lewa strona wynosi $\lvert -14 \rvert$, czyli $14$, a warunek $14 \ge 3$ jest prawdziwy – liczby ujemne również spełniają tę nierówność.'
    explanation: 'Nierówność $\lvert x - 4 \rvert \ge 3$ wyznacza punkty oddalone od $4$ o co najmniej $3$, czyli $(-\infty;\, 1] \cup [7;\, +\infty)$.'
  - question: 'Rozwiązaniem nierówności $\lvert x + 5 \rvert \le 2$ jest zbiór:'
    options:
      - text: '$[3;\, 7]$'
        feedback: 'Pułapka plusa! $\lvert x + 5 \rvert = \lvert x - (-5) \rvert$, więc środkiem jest $-5$, a nie $+5$.'
      - text: '$(-\infty;\, -7] \cup [-3;\, +\infty)$'
        feedback: 'Znak $\le$ oznacza „nie dalej niż $2$”, czyli wnętrze odcinka, a nie jego zewnętrze.'
      - text: '$[-7;\, -3]$'
        correct: true
      - text: '$(-7;\, -3)$'
        feedback: 'Znak nierówności jest nieostry ($\le$), więc oba końce muszą być domknięte.'
    explanation: 'Środek to $a = -5$, promień $r = 2$. Odkładamy $2$ w lewo ($-7$) i w prawo ($-3$), biorąc wnętrze z końcami domkniętymi: $[-7;\, -3]$.'
  - question: 'Która z poniższych nierówności jest spełniona przez **każdą** liczbę rzeczywistą ($x \in \mathbb{R}$)?'
    options:
      - text: '$\lvert x - 6 \rvert > 0$'
        feedback: 'Prawie wszystkie liczby ją spełniają, ale nie każda! Dla $x = 6$ otrzymujemy $0 > 0$, co jest fałszem.'
      - text: '$\lvert x - 6 \rvert < -1$'
        feedback: 'Wartość bezwzględna nigdy nie jest ujemna – ta nierówność nie ma żadnych rozwiązań ($x \in \emptyset$).'
      - text: '$\lvert x - 6 \rvert \le 0$'
        feedback: 'Tę nierówność spełnia tylko jedna liczba: $x = 6$.'
      - text: '$\lvert x - 6 \rvert > -1$'
        correct: true
    explanation: 'Dla każdego $x \in \mathbb{R}$ zachodzi $\lvert x - 6 \rvert \ge 0$, a każda liczba nieujemna jest ostro większa od $-1$.'
  - question: 'Zbiór $(-\infty;\, 1) \cup (9;\, +\infty)$ można zapisać za pomocą nierówności:'
    options:
      - text: '$\lvert x - 5 \rvert > 4$'
        correct: true
      - text: '$\lvert x - 5 \rvert < 4$'
        feedback: 'Ta nierówność opisuje przedział otwarty $(1;\, 9)$, a nie dwie zewnętrzne półproste.'
      - text: '$\lvert x + 5 \rvert > 4$'
        feedback: 'Środek między $1$ a $9$ wynosi $+5$, więc w nawiasie musi stać minus: $\lvert x - 5 \rvert$.'
      - text: '$\lvert x - 4 \rvert > 5$'
        feedback: 'Sprawdź końce: $4 - 5 = -1$ oraz $4 + 5 = 9$. Środek $a$ to $\frac{1+9}{2} = 5$, a promień $r = \frac{9-1}{2} = 4$.'
    explanation: |
      Wyznaczamy środek pustej strefy między $1$ a $9$:

      $$
      a = \frac{1 + 9}{2} = 5
      $$

      Obliczamy promień tej strefy:

      $$
      r = \frac{9 - 1}{2} = 4
      $$

      Zewnętrze odcinka bez punktów granicznych zapisujemy ze znakiem $>$:

      $$
      \lvert x - 5 \rvert > 4
      $$
```

## Podsumowanie

- Każde równanie i każdą nierówność postaci $\lvert x - a \rvert \;\square\; r$ (dla $r > 0$) rozwiązujesz **jednym rysunkiem**: stajesz w środku $a$ i odmierzasz promień $r$ w lewo ($a - r$) i w prawo ($a + r$).
- Znak $=$ daje dwa punkty graniczne $\{a - r,\, a + r\}$. Znaki $<$ i $\le$ dają **wnętrze odcinka** (pasmo blisko środka), a znaki $>$ i $\ge$ – **dwie zewnętrzne półproste** (strefę zakazaną).
- Zawsze pilnuj znaku w środku ($\lvert x + c \rvert = \lvert x - (-c) \rvert$ ma środek $-c$) oraz wyizoluj wartość bezwzględną, zanim zaczniesz rysować.
- W przypadkach brzegowych ($r = 0$ lub $r < 0$) nie używaj wzoru na promień, lecz korzystaj z faktu, że $\lvert x - a \rvert \ge 0$ (np. $\lvert x - 3 \rvert \le 0 \iff x = 3$, zaś $\lvert x - 3 \rvert > -4 \iff x \in \mathbb{R}$).
- Aby zamienić przedział o końcach $p$ i $k$ na nierówność z wartością bezwzględną, wyznacz jego środek $a = \frac{p + k}{2}$ oraz promień $r = \frac{k - p}{2}$.
