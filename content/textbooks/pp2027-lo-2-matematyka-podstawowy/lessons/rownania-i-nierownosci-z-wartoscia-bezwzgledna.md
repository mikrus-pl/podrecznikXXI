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

Wyobraź sobie automat, który odlewa tabliczki czekolady o masie docelowej $100\text{ g}$. Żadna maszyna na świecie nie waży idealnie do tysięcznej części grama, dlatego inżynierowie ustalają **dopuszczalną tolerancję**: masa $x$ może odbiegać od $100\text{ g}$ co najwyżej o $2\text{ g}$ w górę albo w dół.

Zamiast pisać dwa osobne warunki, wystarczy jedno zwięzłe zdanie matematyczne:

$$
\lvert x - 100 \rvert \le 2
$$

Przeczytaj ten zapis na głos w języku odległości z poprzedniej lekcji: **„odległość masy $x$ od $100$ jest nie większa niż $2$”**. Od razu widzisz na osi liczbowej, że poprawne tabliczki leżą w przedziale $[98; 102]$.

A kiedy taśma produkcyjna ma **odrzucić** tabliczkę jako wadliwą? Gdy jej masa odbiega od $100\text{ g}$ o **więcej** niż $2\text{ g}$:

$$
\lvert x - 100 \rvert > 2 \iff x \in (-\infty; 98) \cup (102; +\infty)
$$

Zauważ, że nie trzeba tu żadnych magicznych wzorów z nawiasami i spójnikami. Wystarczy jedno zdjęcie w głowie!

## Jeden rysunek zamiast sześciu regułek na pamięć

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
  - title: 'Smycz psa: „<”'
    text: 'Kliknij $<$: liczby **bliżej** niż $4$ od budy w $3$ to wnętrze odcinka $(-1; 7)$. Końce są puste, bo odległość $4$ nie jest mniejsza od $4$.'
    focus: rozwiazanie
    state: { tryb: rownanie, a: 3, r: 4, znak: "<", punkt: false }
  - title: Ostry czy nieostry znak
    text: 'Przy $\le$ końce się zamalowują: $[-1; 7]$. Sam obszar jest ten sam – zmienia się tylko to, czy granice należą.'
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

Wiele osób uczy się na pamięć osobnych schematów dla znaków $=$, $<$, $\le$, $>$, $\ge$ – i w stresie na sprawdzianie myli, kiedy ma być jeden przedział, a kiedy suma dwóch półprostych.

Tymczasem **wszystkie te przypadki wyrastają z jednego rysunku na osi liczbowej** (dla dodatniego promienia $r > 0$):
1. **Stajesz w punkcie startowym (środku) $a$.**
2. **Odmierzasz promień $r$** w lewo (lądujesz w punkcie $a - r$) i w prawo (lądujesz w punkcie $a + r$).
3. **Czytasz znak relacji jak konkretny obraz z życia:**
   - **Równanie $\lvert x - a \rvert = r$** – szukasz punktów leżących **dokładnie w odległości $r$** od $a$. Są tylko dwa takie punkty: $a - r$ oraz $a + r$.
   - **Nierówność $\lvert x - a \rvert < r$ (lub $\le r$)** – **„smycz psa przy budzie $a$”**! Pies uwiązany przy budzie $a$ na smyczy długości $r$ może biegać wyłącznie **bliżej** niż $r$ od budy, czyli wewnątrz odcinka między $a - r$ a $a + r$.
   - **Nierówność $\lvert x - a \rvert \ge r$ (lub $> r$)** – **„strefa zakazana wokół $a$”**! Wokół punktu $a$ wyznaczono ogrodzoną strefę o promieniu $r$. Musisz stać **dalej** niż $r$ od środka – po lewej stronie od $a - r$ albo po prawej stronie od $a + r$.

```text
                       |<--- r --->|<--- r --->|
  Os liczbowa:   ------+-----------+-----------+------>
                     a - r         a         a + r

  |x - a| = r    :     *                       *        dwa punkty: {a - r, a + r}

  |x - a| < r    :     o=======================o        "smycz psa": (a - r; a + r)

  |x - a| >= r   : <===*                       *===>    "strefa zakazana":
                                                        (-oo; a - r] U [a + r; +oo)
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
    text: 'Dla $=$ zaznaczasz tylko dwa punkty graniczne. Dla $<$ lub $\le$ bierzesz **wnętrze** między granicami („smycz psa”). Dla $>$ lub $\ge$ bierzesz **zewnętrze** („strefa zakazana”). Znak ostry ($<, >$) daje końce otwarte `(` `)`, a nieostry ($\le, \ge$) – końce domknięte `[` `]`.'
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

Nie wolno bezmyślnie podstawiać ujemnego $r$ do wzoru $(a - r; a + r)$ – dostałoby się bzdurny odwrócony przedział! Zamiast tego użyj zdrowego rozsądku: **wartość bezwzględna $\lvert x - a \rvert$ to odległość, więc ZAWSZE jest liczbą nieujemną ($\ge 0$).**

Sprawdź wszystkie przypadki brzegowe na przykładzie środka $a = 3$:

| zapis | pytanie na chłopski rozum | zbiór rozwiązań |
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

Rozwiąż równanie $\lvert x + 2 \rvert = 5$.

1. Prawa strona $r = 5 > 0$ – będą dokładnie dwa rozwiązania.
2. Zamieniamy plus na podwójny minus: $\lvert x - (-2) \rvert = 5$. Środek to $a = -2$, promień $r = 5$.
3. Odskakujemy od $-2$ o $5$ w lewo i o $5$ w prawo:
   - $x_1 = -2 - 5 = -7$,
   - $x_2 = -2 + 5 = 3$.
4. Szybkie sprawdzenie: $\lvert -7 + 2 \rvert = \lvert -5 \rvert = 5$ oraz $\lvert 3 + 2 \rvert = \lvert 5 \rvert = 5$.

Odpowiedź: $x = -7$ lub $x = 3$, czyli $x \in \{-7,\, 3\}$.

### Przykład 2: Nierówność typu „smycz psa”

Rozwiąż nierówność $\lvert x - 3 \rvert < 4$.

1. Środek $a = 3$, promień $r = 4 > 0$.
2. Granice: $3 - 4 = -1$ oraz $3 + 4 = 7$.
3. Znak $<$ oznacza „bliżej niż $4$” (wnętrze odcinka) oraz końce otwarte.

Odpowiedź: $x \in (-1;\, 7)$.

### Przykład 3: Nierówność typu „strefa zakazana”

Rozwiąż nierówność $\lvert x + 1 \rvert \ge 3$.

1. Przepisujemy jako $\lvert x - (-1) \rvert \ge 3$. Środek $a = -1$, promień $r = 3 > 0$.
2. Granice: $-1 - 3 = -4$ oraz $-1 + 3 = 2$.
3. Znak $\ge$ oznacza „co najmniej w odległości $3$” (zewnętrze strefy) wraz z końcami domkniętymi.

Odpowiedź: $x \in (-\infty;\, -4] \cup [2;\, +\infty)$.

### Przykład 4: Najpierw wyizoluj wartość bezwzględną!

Rozwiąż nierówność $2\lvert x - 4 \rvert + 1 \le 7$.

Zanim odczytasz środek i promień, po lewej stronie musi zostać **sama** wartość bezwzględna:

$$
\begin{aligned}
2\lvert x - 4 \rvert + 1 &\le 7 \\
2\lvert x - 4 \rvert &\le 6 \qquad \text{(odejmujemy } 1 \text{)} \\
\lvert x - 4 \rvert &\le 3 \qquad \text{(dzielimy przez } 2 \text{)}
\end{aligned}
$$

Teraz mamy środek $a = 4$, promień $r = 3$ i znak $\le$ („smycz psa” z końcami domkniętymi):
- lewa granica: $4 - 3 = 1$,
- prawa granica: $4 + 3 = 7$.

Odpowiedź: $x \in [1;\, 7]$.

```callout
kind: uwaga
title: Uwaga na minus przed wartością bezwzględną przy izolowaniu!
text: 'Jeśli przed wartością bezwzględną stoi **liczba ujemna** – na przykład $-2\lvert x - 4 \rvert \le -6$ – to w momencie dzielenia obu stron nierówności przez $-2$ **odwracasz znak nierówności**: otrzymujesz $\lvert x - 4 \rvert \ge 3$ (a więc dwie zewnętrzne półproste zamiast odcinka!). Podobnie w nierówności $5 - \lvert x - 1 \rvert > 2$ najpierw przenosisz liczbę $5$ ($-\lvert x - 1 \rvert > -3$), a potem mnożysz przez $-1$, zmieniając znak na $\lvert x - 1 \rvert < 3$.'
```

## Zadanie odwrotne: jak zamienić przedział na nierówność z wartością bezwzględną?

Często na sprawdzianach i maturze pojawia się pytanie w drugą stronę: **dany jest gotowy przedział, na przykład $[-2; 8]$, a Twoim zadaniem jest zapisać go za pomocą jednej nierówności z wartością bezwzględną.**

Skoro przedział $[a - r; a + r]$ jest symetryczny względem środka $a$, to wystarczy znaleźć dwie liczby:
- **Środek $a$** – to dokładnie **średnia arytmetyczna** obu końców $p$ i $k$:

$$
a = \frac{p + k}{2}
$$

- **Promień $r$** – to **połowa długości** całego odcinka (czyli odległość ze środka do dowolnego końca):

$$
r = \frac{k - p}{2} = k - a
$$

### Przykład odwrotny 1: Przedział [−2; 8]

1. Końce przedziału to $p = -2$ oraz $k = 8$.
2. Wyznaczamy środek:

$$
a = \frac{-2 + 8}{2} = \frac{6}{2} = 3
$$

3. Wyznaczamy promień:

$$
r = \frac{8 - (-2)}{2} = \frac{10}{2} = 5
$$

(Szybka kontrola: $3 - 5 = -2$ oraz $3 + 5 = 8$ – oba końce się zgadzają!)

4. Bierzemy wnętrze przedziału wraz z końcami domkniętymi, więc używamy znaku $\le$:

$$
\lvert x - 3 \rvert \le 5
$$

### Przykład odwrotny 2: Zbiór (−∞; −7) ∪ (−1; +∞)

Tutaj mamy dwie zewnętrzne półproste („strefa zakazana”), a końce pustej strefy w środku to $p = -7$ i $k = -1$:

1. Środek strefy: $a = \frac{-7 + (-1)}{2} = \frac{-8}{2} = -4$.
2. Promień strefy: $r = \frac{-1 - (-7)}{2} = \frac{6}{2} = 3$ (kontrola: $-4 - 3 = -7$ oraz $-4 + 3 = -1$).
3. Ponieważ bierzemy zewnętrze bez końców, używamy znaku $>$ oraz pamiętamy o podwójnym minusie przy $a = -4$:

$$
\lvert x - (-4) \rvert > 3 \implies \lvert x + 4 \rvert > 3
$$

```callout
kind: wskazowka
title: Błyskawiczna metoda sprawdzenia zadania odwrotnego
text: 'Po napisaniu własnej nierówności (np. $\lvert x + 4 \rvert > 3$) **podstaw oba końce** z treści zadania: $\lvert -7 + 4 \rvert = \lvert -3 \rvert = 3$ oraz $\lvert -1 + 4 \rvert = \lvert 3 \rvert = 3$. Jeśli dla obu końców wychodzi dokładnie promień $r$, to środek i promień masz wyznaczone bezbłędnie!'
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
title: 'Zadanie 1: Nierówność ze znakiem plus i liczby całkowite'
prompt: 'Rozwiąż nierówność $\lvert x + 3 \rvert < 5$ metodą geometryczną, a następnie policz, ile liczb całkowitych ją spełnia.'
hint: 'Przepisz lewą stronę jako $\lvert x - (-3) \rvert < 5$. Uważaj, że końce przedziału są otwarte!'
answer: |
  Przepisujemy nierówność w postaci $\lvert x - (-3) \rvert < 5$. Środek to $a = -3$, promień $r = 5$.

  Granice na osi:
  - lewa granica: $-3 - 5 = -8$,
  - prawa granica: $-3 + 5 = 2$.

  Znak $<$ daje otwarte wnętrze: $x \in (-8;\, 2)$.

  Liczby całkowite w przedziale $(-8;\, 2)$ to: $-7, -6, -5, -4, -3, -2, -1, 0, 1$. Jest ich dokładnie **$9$**.
```

```reveal
title: 'Zadanie 2: Izolowanie wartości bezwzględnej oraz przypadek brzegowy'
prompt: 'Rozwiąż równanie $3\lvert x - 2 \rvert - 4 = 11$ oraz nierówność $\lvert x - 5 \rvert \ge -2$.'
hint: 'W równaniu najpierw dodaj $4$ i podziel przez $3$. W nierówności nie rysuj promienia ujemnego – zastanów się nad znakiem lewej strony!'
answer: |
  **Część 1:**
  Dodajemy $4$ do obu stron: $3\lvert x - 2 \rvert = 15$. Dzielimy przez $3$: $\lvert x - 2 \rvert = 5$.
  Środek $a = 2$, promień $r = 5$, więc $x_1 = 2 - 5 = -3$ oraz $x_2 = 2 + 5 = 7$.
  Sprawdzenie: $3\lvert -3 - 2 \rvert - 4 = 3 \cdot 5 - 4 = 11$ oraz $3\lvert 7 - 2 \rvert - 4 = 3 \cdot 5 - 4 = 11$. Odpowiedź: $x \in \{-3,\, 7\}$.

  **Część 2:**
  W nierówności $\lvert x - 5 \rvert \ge -2$ lewa strona jest zawsze nieujemna ($\ge 0$), więc dla każdej liczby rzeczywistej jest większa od $-2$. Odpowiedź: $x \in \mathbb{R}$.
```

```reveal
title: 'Zadanie 3: Zapisz przedział jako nierówność z wartością bezwzględną'
prompt: 'Zapisz przedział otwarty $(-6;\, 4)$ za pomocą jednej nierówności z wartością bezwzględną.'
hint: 'Oblicz środek $a = \frac{-6 + 4}{2}$ oraz promień $r = \frac{4 - (-6)}{2}$. Pamiętaj o znaku plus przy ujemnym środku.'
answer: |
  1. Środek przedziału: $a = \frac{-6 + 4}{2} = \frac{-2}{2} = -1$.
  2. Promień przedziału: $r = \frac{4 - (-6)}{2} = \frac{10}{2} = 5$.
  3. Kontrola końców: $-1 - 5 = -6$ oraz $-1 + 5 = 4$.
  4. Przedział otwarty (wnętrze bez końców) daje znak $<$: $\lvert x - (-1) \rvert < 5$, czyli **$\lvert x + 1 \rvert < 5$**.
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
        feedback: 'Sprawdź $x = -10$: $\lvert -10 - 4 \rvert = 14 \ge 3$ – liczby ujemne jak najbardziej spełniają tę nierówność.'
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
    explanation: 'Środek strefy to $a = \frac{1 + 9}{2} = 5$, a promień $r = \frac{9 - 1}{2} = 4$. Zewnętrze bez końców zapisujemy jako $\lvert x - 5 \rvert > 4$.'
```

## Podsumowanie

- Każde równanie i każdą nierówność postaci $\lvert x - a \rvert \;\square\; r$ (dla $r > 0$) rozwiązujesz **jednym rysunkiem**: stajesz w środku $a$ i odmierzasz promień $r$ w lewo ($a - r$) i w prawo ($a + r$).
- Znak $=$ daje dwa punkty graniczne $\{a - r,\, a + r\}$; znaki $<$ i $\le$ dają **wnętrze odcinka** („smycz psa”); znaki $>$ i $\ge$ dają **dwie zewnętrzne półproste** („strefa zakazana”).
- Zawsze pilnuj znaku w środku ($\lvert x + c \rvert = \lvert x - (-c) \rvert$ ma środek $-c$) oraz wyizoluj wartość bezwzględną, zanim zaczniesz rysować.
- W przypadkach brzegowych ($r = 0$ lub $r < 0$) nie używaj wzoru na promień, lecz korzystaj z faktu, że $\lvert x - a \rvert \ge 0$ (np. $\lvert x - 3 \rvert \le 0 \iff x = 3$, zaś $\lvert x - 3 \rvert > -4 \iff x \in \mathbb{R}$).
- Aby zamienić przedział o końcach $p$ i $k$ na nierówność z wartością bezwzględną, wyznacz jego środek $a = \frac{p + k}{2}$ oraz promień $r = \frac{k - p}{2}$.
