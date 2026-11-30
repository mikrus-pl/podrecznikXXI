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

```derivation
title: 'Przykład 1 – Rozwiązanie równania |x + 2| = 5'
steps:
  - label: 'Krok 1 – Zapis w postaci odległości'
    eq: '\lvert x + 2 \rvert = 5'
    op: 'Zamieniamy znak plus na podwójny minus'
    why: 'Prawa strona $r = 5 > 0$, więc istnieją dokładnie dwa rozwiązania. Zapis $x - (-2)$ ujawnia ujemny środek $a = -2$.'
  - eq: '\lvert x - (-2) \rvert = 5'
    note: 'Odczytujemy środek $a = -2$ oraz promień $r = 5$.'
    op: 'Odkładamy promień $r = 5$ w lewo od środka $a = -2$'
    why: 'Szukamy pierwszego punktu leżącego dokładnie w odległości $5$ na lewo od $-2$.'
  - label: 'Krok 2 – Wyznaczenie obu rozwiązań na osi'
    eq: 'x_1 = -2 - 5'
    op: 'Obliczamy $x_1$ i odkładamy promień $r = 5$ w prawo od środka'
    why: 'Po lewej otrzymujemy $x_1 = -7$, a następnie wyznaczamy drugi punkt w odległości $5$ na prawo od $-2$.'
  - eq: 'x_1 = -7, \qquad x_2 = -2 + 5'
    op: 'Obliczamy drugą liczbę'
    why: 'Suma $-2 + 5$ daje drugi pierwiastek równania.'
  - eq: 'x_1 = -7, \qquad x_2 = 3'
    note: 'Sprawdzenie: dla $x = -7$ mamy $\lvert -5 \rvert = 5$, a dla $x = 3$ mamy $\lvert 5 \rvert = 5$.'
result: 'Rozwiązaniami równania są $x = -7$ lub $x = 3$, czyli $x \in \{-7,\, 3\}$.'
```

### Przykład 2: Nierówność typu „smycz psa”

```derivation
title: 'Przykład 2 – Rozwiązanie nierówności |x − 3| < 4'
steps:
  - label: 'Krok 1 – Odczytanie środka i promienia'
    eq: '\lvert x - 3 \rvert < 4'
    op: 'Odczytujemy $a = 3$ oraz $r = 4 > 0$'
    why: 'We wzorze stoi już minus, więc środkiem na osi jest $+3$, a promień wynosi $4$.'
  - label: 'Krok 2 – Wyznaczenie granic przedziału'
    eq: 'a - r = 3 - 4, \qquad a + r = 3 + 4'
    op: 'Obliczamy lewą i prawą granicę'
    why: 'Odskakujemy ze środka $3$ o $4$ jednostki w lewo i o $4$ jednostki w prawo.'
  - eq: 'a - r = -1, \qquad a + r = 7'
    op: 'Dobieramy obszar dla znaku ostrego $<$'
    why: 'Znak $<$ oznacza punkty leżące bliżej niż $4$ od środka (wnętrze odcinka – „smycz psa”) z końcami otwartymi.'
  - eq: 'x \in (-1;\, 7)'
result: 'Zbiorem rozwiązań nierówności jest przedział otwarty $x \in (-1;\, 7)$.'
```

### Przykład 3: Nierówność typu „strefa zakazana”

```derivation
title: 'Przykład 3 – Rozwiązanie nierówności |x + 1| ≥ 3'
steps:
  - label: 'Krok 1 – Zapis w postaci z minusem'
    eq: '\lvert x + 1 \rvert \ge 3'
    op: 'Przepisujemy $x + 1$ jako $x - (-1)$'
    why: 'Dzięki temu bezbłędnie odczytujemy ujemny środek $a = -1$ oraz dodatni promień $r = 3$.'
  - eq: '\lvert x - (-1) \rvert \ge 3'
    op: 'Wyznaczamy obie granice strefy: $a - r$ oraz $a + r$'
    why: 'Odkładamy promień $3$ w lewo i w prawo od środka $-1$.'
  - label: 'Krok 2 – Granice i obszar rozwiązań'
    eq: '-1 - 3 = -4, \qquad -1 + 3 = 2'
    op: 'Dobieramy zewnętrze odcinka z końcami domkniętymi'
    why: 'Znak $\ge$ oznacza punkty oddalone od $-1$ o co najmniej $3$ („strefa zakazana”), włącznie z samymi granicami $-4$ i $2$.'
  - eq: 'x \in (-\infty;\, -4] \cup [2;\, +\infty)'
result: 'Rozwiązaniem nierówności jest suma dwóch półprostych: $x \in (-\infty;\, -4] \cup [2;\, +\infty)$.'
```

### Przykład 4: Najpierw wyizoluj wartość bezwzględną!

```derivation
title: 'Przykład 4 – Izolowanie wartości bezwzględnej w 2|x − 4| + 1 ≤ 7'
intro: 'Zanim odczytasz środek i promień, po lewej stronie musi zostać **sama** wartość bezwzględna.'
steps:
  - label: 'Krok 1 – Izolowanie wartości bezwzględnej'
    eq: '2\lvert x - 4 \rvert + 1 \le 7'
    op: 'Odejmujemy $1$ od obu stron nierówności'
    why: 'Pozbywamy się wyrazu wolnego $+1$, aby zbliżyć się do wyizolowania modułu.'
  - eq: '2\lvert x - 4 \rvert \le 6'
    op: 'Dzielimy obie strony nierówności przez $2$'
    why: 'Ponieważ dzielimy przez liczbę dodatnią ($2 > 0$), znak nierówności $\le$ pozostaje bez zmian.'
  - eq: '\lvert x - 4 \rvert \le 3'
    note: 'Otrzymujemy środek $a = 4$ oraz promień $r = 3 > 0$.'
    op: 'Wyznaczamy granice $a - r$ oraz $a + r$ na osi liczbowej'
    why: 'Odkładamy promień $3$ w lewo i w prawo od środka $4$.'
  - label: 'Krok 2 – Odczytanie przedziału z osi'
    eq: '4 - 3 = 1, \qquad 4 + 3 = 7'
    op: 'Zapisujemy przedział domknięty dla znaku $\le$'
    why: 'Znak $\le$ wyznacza wnętrze odcinka („smycz psa”) razem z oboma końcami $1$ i $7$.'
  - eq: 'x \in [1;\, 7]'
result: 'Zbiorem rozwiązań nierówności jest przedział domknięty $x \in [1;\, 7]$.'
```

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

- **Promień $r$** – to **połowa długości** całego odcinka (czyli odległość ze środka do dowolnego końca, równa też $k - a$):

$$
r = \frac{k - p}{2}
$$

### Przykład odwrotny 1: Przedział [−2; 8]

```derivation
title: 'Przykład odwrotny 1 – Zapis przedziału [−2; 8] za pomocą wartości bezwzględnej'
intro: 'Końce badanego przedziału to $p = -2$ oraz $k = 8$.'
steps:
  - label: 'Krok 1 – Wyznaczenie środka a'
    eq: 'a = \frac{-2 + 8}{2}'
    op: 'Obliczamy licznik i dzielimy przez $2$'
    why: 'Środek przedziału jest średnią arytmetyczną jego końców: $-2 + 8 = 6$, a $\frac{6}{2} = 3$.'
  - eq: 'a = 3'
  - label: 'Krok 2 – Wyznaczenie promienia r'
    eq: 'r = \frac{8 - (-2)}{2}'
    op: 'Upraszczamy licznik i dzielimy przez $2$'
    why: 'Długość odcinka wynosi $8 - (-2) = 10$, a promień to jego połowa, czyli $5$.'
  - eq: 'r = 5'
    note: 'Szybka kontrola: $3 - 5 = -2$ oraz $3 + 5 = 8$ – oba końce się zgadzają!'
    op: 'Dobieramy znak nierówności dla przedziału domkniętego'
    why: 'Bierzemy wnętrze odcinka wraz z jego końcami, dlatego używamy znaku nieostrego $\le$.'
  - label: 'Krok 3 – Zapis nierówności'
    eq: '\lvert x - 3 \rvert \le 5'
result: 'Przedział $[-2; 8]$ opisuje nierówność $\lvert x - 3 \rvert \le 5$.'
```

### Przykład odwrotny 2: Zbiór (−∞; −7) ∪ (−1; +∞)

```derivation
title: 'Przykład odwrotny 2 – Zapis zbioru (−∞; −7) ∪ (−1; +∞)'
intro: 'Mamy dwie zewnętrzne półproste („strefa zakazana”), a końce pustej strefy w środku to $p = -7$ oraz $k = -1$.'
steps:
  - label: 'Krok 1 – Środek pustej strefy'
    eq: 'a = \frac{-7 + (-1)}{2}'
    op: 'Obliczamy średnią arytmetyczną końców'
    why: 'Suma $-7 + (-1)$ wynosi $-8$, a podzielona przez $2$ daje środek $a = -4$.'
  - eq: 'a = -4'
  - label: 'Krok 2 – Promień strefy'
    eq: 'r = \frac{-1 - (-7)}{2}'
    op: 'Obliczamy połowę odległości między $-7$ a $-1$'
    why: 'Mamy $-1 - (-7) = 6$, więc połowa długości strefy wynosi $3$ (kontrola: $-4 - 3 = -7$ oraz $-4 + 3 = -1$).'
  - eq: 'r = 3'
    op: 'Wstawiamy $a = -4$ i $r = 3$ do wzoru ze znakiem $>$'
    why: 'Bierzemy zewnętrze strefy bez jej końców, więc używamy znaku ostrego $>$.'
  - label: 'Krok 3 – Zapis i uproszczenie znaku w środku'
    eq: '\lvert x - (-4) \rvert > 3'
    op: 'Zamieniamy podwójny minus na znak plus'
    why: 'Odejmowanie liczby $-4$ jest równoważne dodawaniu $4$.'
  - eq: '\lvert x + 4 \rvert > 3'
result: 'Zbiór $(-\infty;\, -7) \cup (-1;\, +\infty)$ opisuje nierówność $\lvert x + 4 \rvert > 3$.'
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
steps:
  - label: 'Krok 1 – Odczytanie środka i promienia'
    eq: '\lvert x + 3 \rvert < 5'
    op: 'Zapisujemy plus jako podwójny minus'
    why: 'Dopasowanie do wzorca $\lvert x - a \rvert < r$ pozwala bezbłędnie odczytać środek $a = -3$ oraz promień $r = 5$.'
  - eq: '\lvert x - (-3) \rvert < 5'
    op: 'Odkładamy promień $r = 5$ w lewo i w prawo od środka $-3$'
    why: 'Wyznaczamy obie granice przedziału na osi liczbowej.'
  - label: 'Krok 2 – Granice i zbiór rozwiązań'
    eq: '-3 - 5 = -8, \qquad -3 + 5 = 2'
    op: 'Zapisujemy przedział otwarty dla znaku $<$'
    why: 'Znak ostry $<$ oznacza wnętrze odcinka bez punktów granicznych $-8$ i $2$.'
  - eq: 'x \in (-8;\, 2)'
  - label: 'Krok 3 – Zliczenie liczb całkowitych'
    text: 'Wypisujemy wszystkie liczby całkowite leżące ściśle pomiędzy $-8$ a $2$ (bez końców):'
    eq: '\{-7,\; -6,\; -5,\; -4,\; -3,\; -2,\; -1,\; 0,\; 1\}'
result: 'Zbiór rozwiązań to $x \in (-8;\, 2)$. Nierówność spełnia dokładnie **$9$** liczb całkowitych.'
```

```reveal
title: 'Zadanie 2 – Izolowanie wartości bezwzględnej oraz przypadek brzegowy'
prompt: |
  Rozwiąż równanie oraz nierówność:

  $$
  3\lvert x - 2 \rvert - 4 = 11 \qquad \text{oraz} \qquad \lvert x - 5 \rvert \ge -2
  $$
hint: 'W równaniu najpierw dodaj $4$ i podziel przez $3$. W nierówności nie rysuj promienia ujemnego – zastanów się nad znakiem lewej strony!'
steps:
  - label: 'Część 1 – Równanie'
    eq: '3\lvert x - 2 \rvert - 4 = 11'
    op: 'Dodajemy $4$ do obu stron równania'
    why: 'Aby użyć interpretacji geometrycznej, musimy najpierw wyizolować samą wartość bezwzględną po lewej stronie.'
  - eq: '3\lvert x - 2 \rvert = 15'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Usuwamy czynnik $3$ stojący przed wartością bezwzględną.'
  - eq: '\lvert x - 2 \rvert = 5'
    note: 'Odczytujemy środek $a = 2$ oraz promień $r = 5 > 0$.'
    op: 'Odkładamy promień $5$ w lewo i w prawo od punktu $2$'
    why: 'Punkty leżące dokładnie w odległości $5$ od dwójki wyznaczają oba rozwiązania równania.'
  - eq: 'x_1 = 2 - 5, \qquad x_2 = 2 + 5'
    op: 'Obliczamy oba pierwiastki'
    why: 'Dostajemy dwie liczby spełniające równanie (sprawdzenie: dla obu $\lvert x - 2 \rvert = 5$, więc $3 \cdot 5 - 4 = 11$).'
  - eq: 'x_1 = -3, \qquad x_2 = 7'
  - label: 'Część 2 – Nierówność z ujemną prawą stroną'
    eq: '\lvert x - 5 \rvert \ge -2'
    op: 'Porównujemy znak lewej strony z liczbą $-2$'
    why: 'Wartość bezwzględna nigdy nie jest ujemna ($\lvert x - 5 \rvert \ge 0$), więc dla każdego $x \in \mathbb{R}$ jest większa niż $-2$.'
  - eq: 'x \in \mathbb{R}'
result: 'Równanie ma rozwiązania $x \in \{-3,\, 7\}$, natomiast nierówność spełnia każda liczba rzeczywista ($x \in \mathbb{R}$).'
```

```reveal
title: 'Zadanie 3 – Zapisz przedział jako nierówność z wartością bezwzględną'
prompt: 'Zapisz przedział otwarty $(-6;\, 4)$ za pomocą jednej nierówności z wartością bezwzględną.'
hint: 'Oblicz środek $a = \frac{-6 + 4}{2}$ oraz promień $r = \frac{4 - (-6)}{2}$. Pamiętaj o znaku plus przy ujemnym środku.'
steps:
  - label: 'Krok 1 – Obliczenie środka przedziału'
    eq: 'a = \frac{-6 + 4}{2}'
    op: 'Obliczamy średnią arytmetyczną końców $-6$ i $4$'
    why: 'W liczniku otrzymujemy $-2$, a po podzieleniu przez $2$ dostajemy środek $a = -1$.'
  - eq: 'a = -1'
  - label: 'Krok 2 – Obliczenie promienia'
    eq: 'r = \frac{4 - (-6)}{2}'
    op: 'Obliczamy połowę długości odcinka'
    why: 'Odległość między $-6$ a $4$ wynosi $10$, więc promień to $5$ (kontrola: $-1 - 5 = -6$ oraz $-1 + 5 = 4$).'
  - eq: 'r = 5'
    op: 'Zapisujemy nierówność dla wnętrza bez końców (znak $<$)'
    why: 'Przedział otwarty oznacza punkty położone ściśle bliżej niż $5$ od środka $-1$.'
  - label: 'Krok 3 – Zapis nierówności'
    eq: '\lvert x - (-1) \rvert < 5'
    op: 'Upraszczamy podwójny minus wewnątrz modułu'
    why: 'Wyrażenie $x - (-1)$ zapisujemy krócej jako $x + 1$.'
  - eq: '\lvert x + 1 \rvert < 5'
result: 'Przedział otwarty $(-6;\, 4)$ opisuje nierówność $\lvert x + 1 \rvert < 5$.'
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
- Znak $=$ daje dwa punkty graniczne $\{a - r,\, a + r\}$; znaki $<$ i $\le$ dają **wnętrze odcinka** („smycz psa”); znaki $>$ i $\ge$ dają **dwie zewnętrzne półproste** („strefa zakazana”).
- Zawsze pilnuj znaku w środku ($\lvert x + c \rvert = \lvert x - (-c) \rvert$ ma środek $-c$) oraz wyizoluj wartość bezwzględną, zanim zaczniesz rysować.
- W przypadkach brzegowych ($r = 0$ lub $r < 0$) nie używaj wzoru na promień, lecz korzystaj z faktu, że $\lvert x - a \rvert \ge 0$ (np. $\lvert x - 3 \rvert \le 0 \iff x = 3$, zaś $\lvert x - 3 \rvert > -4 \iff x \in \mathbb{R}$).
- Aby zamienić przedział o końcach $p$ i $k$ na nierówność z wartością bezwzględną, wyznacz jego środek $a = \frac{p + k}{2}$ oraz promień $r = \frac{k - p}{2}$.
