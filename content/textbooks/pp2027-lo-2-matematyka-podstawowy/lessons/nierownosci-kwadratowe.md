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

## Pułapka, w którą wpada prawie każdy na początku

Spójrz na bardzo krótką nierówność:

$$
x^2 > 9
$$

Pokusa jest ogromna: „wyciągam pierwiastek z obu stron i mam $x > 3$!”. Brzmi rozsądnie? Sprawdźmy więc liczbę $x = -5$:

$$
(-5)^2 = 25 > 9
$$

Liczba $-5$ spełnia nierówność, podobnie jak $-4$, $-10$ czy $-100$, a wszystkie te liczby tajemniczo **zniknęły** z odpowiedzi $x > 3$! Skąd wziął się ten błąd? Z faktu, że $\sqrt{x^2} = \lvert x \rvert$, a nie samo $x$ – po spierwiastkowaniu dostajesz nierówność $\lvert x \rvert > 3$, która obejmuje także liczby ujemne leżące dalej niż $3$ od zera.

Podobna katastrofa zdarza się przy nierówności $x^2 - 4x < 0$, gdy ktoś podzieli obie strony przez $x$ i napisze $x - 4 < 0 \implies x < 4$. Nie wolno dzielić nierówności przez niewiadomą $x$, bo nie wiesz, czy $x$ jest dodatnie (znak zostaje), ujemne (znak musi się odwrócić!), czy równe zero (dzielenie zakazane!). Dla $x = -2$ dostajemy $(-2)^2 - 4 \cdot (-2) = 4 + 8 = 12$, co wcale nie jest mniejsze od zera!

Jak rozwiązywać nierówności kwadratowe tak, żeby **nigdy** nie zgubić żadnego przedziału i nie zgadywać znaków? Wystarczy spojrzeć na nie oczami geometrii.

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
  - title: 'Przykład 1: brzuch pod osią'
    text: '$2x^2 - 5x - 3 \le 0$: ramiona w górę, miejsca zerowe $-\frac{1}{2}$ i $3$. Pod osią lub na niej jest tylko odcinek między nimi: $\left[-\frac{1}{2}; 3\right]$.'
    focus: rozwiazanie
    state: { a: 2, b: -5, c: -3, znak: "<=" }
  - title: 'Przykład 2: ramiona w dół'
    text: '$-x^2 + 4x - 3 > 0$: teraz nad osią wystaje „garb” między $1$ a $3$, kółka puste – $(1; 3)$.'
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

Po lewej stronie stoi wzór funkcji kwadratowej $f(x) = ax^2 + bx + c$, której wykresem jest parabola. Wartość $f(x)$ to po prostu **wysokość** punktu na wykresie (współrzędna $y$). Liczba $0$ po prawej stronie to **poziom morza** – pozioma oś $OX$ ($y = 0$).

Dlatego każda nierówność kwadratowa jest w gruncie rzeczy banalnym pytaniem o mapę terenu:
- $f(x) > 0$: dla jakich $x$ parabola wisi **ściśle NAD** osią $OX$? (Miejsca zerowe nie należą do rozwiązania – zaznaczamy je **kółkiem otwartym**.)
- $f(x) \ge 0$: dla jakich $x$ parabola jest **NAD osią $OX$ albo na niej leży**? (Miejsca zerowe należą – **kółko zamalowane**.)
- $f(x) < 0$: dla jakich $x$ parabola zanurza się **ściśle POD** osią $OX$? (**Kółko otwarte**.)
- $f(x) \le 0$: dla jakich $x$ parabola jest **POD osią $OX$ albo na niej leży**? (**Kółko zamalowane**.)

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

1. **$(x - 3)^2 > 0$** – parabola z ramionami w górę dotyka osi $OX$ w $x_0 = 3$ (kółko otwarte). Czy dla $x = 3$ zachodzi $(3 - 3)^2 > 0$? Nie, bo $0 > 0$ to fałsz! Wszystkie pozostałe liczby pasują:
   $$
   x \in \mathbb{R} \setminus \{3\} \quad \text{(czyli } x \in (-\infty; 3) \cup (3; +\infty)\text{)}
   $$
   Dopiero dla nieostrej nierówności $(x - 3)^2 \ge 0$ punkt $3$ też pasuje i wtedy $x \in \mathbb{R}$.

2. **$(x - 3)^2 \le 0$** – kwadrat nigdy nie jest ujemny (parabola nigdzie nie wchodzi pod oś $OX$), ale nierówność pozwala na **równość z zerem**! Jedynym miejscem, gdzie parabola dotyka osi, jest $x = 3$:
   $$
   x = 3 \quad \text{(zbiór jednoelementowy } \{3\}\text{)}
   $$
   Natomiast ostra nierówność $(x - 3)^2 < 0$ nie ma żadnych rozwiązań: $x \in \emptyset$.

3. **$x^2 + 5 < 0$** – tutaj $\Delta = 0^2 - 4 \cdot 1 \cdot 5 = -20 < 0$ i $a = 1 > 0$. Cała parabola wisi na wysokości co najmniej $5$ nad osią $OX$, więc nigdy nie schodzi poniżej zera:
   $$
   x \in \emptyset \quad \text{(brak rozwiązań)}
   $$

4. **$-x^2 + 2x - 5 < 0$** – tutaj $\Delta = 2^2 - 4 \cdot (-1) \cdot (-5) = 4 - 20 = -16 < 0$ i $a = -1 < 0$. Cała parabola leży ściśle **pod** osią $OX$, a pytanie brzmi właśnie „gdzie jest $< 0$?” – wszędzie!
   $$
   x \in \mathbb{R}
   $$

## Przykłady rozwiązane krok po kroku

### Przykład 1: Klasyczna nierówność z ramionami w górę

Rozwiąż nierówność $2x^2 - 5x - 3 \le 0$.

**Rozwiązanie:**

1. Po prawej stronie jest już zero. Mamy $a = 2 > 0$, $b = -5$, $c = -3$.
2. Wyznaczamy miejsca zerowe:
   $$
   \Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 + 24 = 49, \qquad \sqrt{\Delta} = 7
   $$
   $$
   x_1 = \frac{5 - 7}{2 \cdot 2} = \frac{-2}{4} = -\frac{1}{2}, \qquad x_2 = \frac{5 + 7}{2 \cdot 2} = \frac{12}{4} = 3
   $$
3. Szkic: ramiona w górę ($a = 2 > 0$), miejsca zerowe $-\frac{1}{2}$ i $3$ z **kółkami zamalowanymi** (bo znak $\le$). Szukamy fragmentu POD osią lub na osi – to „brzuch” paraboli między pierwiastkami.
4. Odczytujemy rozwiązanie:
   $$
   x \in \left[-\frac{1}{2};\; 3\right]
   $$
   Szybka kontrola dla $x = 0 \in \left[-\frac{1}{2}; 3\right]$: $2 \cdot 0^2 - 5 \cdot 0 - 3 = -3 \le 0$ – zgadza się!

### Przykład 2: Ramiona w dół i porządkowanie nierówności

Rozwiąż nierówność $-x^2 + 4x > 3$.

**Rozwiązanie:**

1. Przerzucamy $3$ na lewą stronę:
   $$
   -x^2 + 4x - 3 > 0
   $$
2. Mamy $a = -1 < 0$, $b = 4$, $c = -3$. Liczymy miejsca zerowe:
   $$
   \Delta = 4^2 - 4 \cdot (-1) \cdot (-3) = 16 - 12 = 4, \qquad \sqrt{\Delta} = 2
   $$
   $$
   x_1 = \frac{-4 - 2}{2 \cdot (-1)} = \frac{-6}{-2} = 3, \qquad x_2 = \frac{-4 + 2}{2 \cdot (-1)} = \frac{-2}{-2} = 1
   $$
3. Szkic: ramiona skierowane **w dół** ($a = -1 < 0$), kółka **otwarte** (bo ostry znak $>$) w punktach $1$ i $3$. Wybrzuszenie paraboli wisi NAD osią $OX$ między $1$ a $3$:
   $$
   x \in (1;\; 3)
   $$
   Kontrola dla $x = 2 \in (1; 3)$: $-2^2 + 4 \cdot 2 = -4 + 8 = 4 > 3$ – zgadza się!
   *(Wskazówka: jeśli wolisz zawsze rysować ramiona w górę, pomnóż $-x^2 + 4x - 3 > 0$ obustronnie przez $-1$ i odwróć znak: $x^2 - 4x + 3 < 0$. Szukasz wtedy części POD osią dla ramion w górę i dostajesz ten sam przedział $(1; 3)$!)*

### Przykład 3: Szybki rozkład bez delty (i zakaz dzielenia przez x!)

Rozwiąż nierówność $3x^2 \ge 12x$.

**Rozwiązanie:**

Nie dzielimy przez $x$! Przenosimy $12x$ na lewą stronę i wyłączamy wspólny czynnik przed nawias:

$$
3x^2 - 12x \ge 0 \iff 3x(x - 4) \ge 0
$$

Miejsca zerowe odczytujemy natychmiast: $3x = 0 \implies x_1 = 0$ oraz $x - 4 = 0 \implies x_2 = 4$.
Ramiona idą w górę ($a = 3 > 0$), kółka są zamalowane ($\ge$), a my szukamy części NAD osią lub na osi (zewnętrzne skrzydła):

$$
x \in (-\infty;\; 0] \cup [4;\; +\infty)
$$

Kontrola: dla $x = 5$ mamy $3 \cdot 25 = 75 \ge 60$ (zgadza się), a dla $x = 1$ spoza zbioru $3 \cdot 1 = 3 \not\ge 12$ (również zgodnie z oczekiwaniami).

### Przykład 4: Dwa przypadki szczególne

a) Rozwiąż $4x^2 - 12x + 9 \le 0$.
Rozpoznajemy wzór skróconego mnożenia $(2x - 3)^2 \le 0$ (lub liczymy $\Delta = (-12)^2 - 4 \cdot 4 \cdot 9 = 144 - 144 = 0$, $x_0 = \frac{12}{8} = \frac{3}{2}$). Parabola ma ramiona w górę i dotyka osi $OX$ tylko w punkcie $\frac{3}{2}$, nigdzie nie schodzi pod oś. Stąd jedynym rozwiązaniem jest:

$$
x = \frac{3}{2} \quad \left(\text{zbiór rozwiązań: } \left\{\frac{3}{2}\right\}\right)
$$

b) Rozwiąż $-2x^2 + 4x - 7 < 0$.
Liczymy wyróżnik: $\Delta = 4^2 - 4 \cdot (-2) \cdot (-7) = 16 - 56 = -40 < 0$. Brak miejsc zerowych, a ponieważ $a = -2 < 0$, cała parabola leży ściśle pod osią $OX$. Warunek $< 0$ zachodzi dla każdego $x$:

$$
x \in \mathbb{R}
$$

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Najpierw uporządkuj, potem narysuj
prompt: 'Rozwiąż nierówność kwadratową $x(x - 2) < 8$.'
hint: 'Wymnóż nawias po lewej stronie i przenieś $8$ na lewo, aby po prawej stronie otrzymać zero. Zwróć uwagę na rodzaj kółek przy ostrym znaku $<$.'
answer: |
  Przekształcamy nierówność do postaci z zerem po prawej stronie:
  $x^2 - 2x < 8 \iff x^2 - 2x - 8 < 0$.

  Wyznaczamy miejsca zerowe trójmianu $f(x) = x^2 - 2x - 8$:
  - $\Delta = (-2)^2 - 4 \cdot 1 \cdot (-8) = 4 + 32 = 36$, więc $\sqrt{\Delta} = 6$,
  - $x_1 = \frac{2 - 6}{2} = -2$, $x_2 = \frac{2 + 6}{2} = 4$.

  Ramiona paraboli skierowane są w górę ($a = 1 > 0$), a znak nierówności to $<$ (szukamy części ściśle POD osią, kółka otwarte).
  **Odpowiedź:** $x \in (-2; 4)$.
```

```reveal
title: Zadanie 2 – Cztery warianty tej samej pułapki
prompt: 'Dla funkcji $f(x) = -(x + 2)^2$ rozwiąż wszystkie cztery nierówności: a) $-(x + 2)^2 < 0$, b) $-(x + 2)^2 \le 0$, c) $-(x + 2)^2 > 0$, d) $-(x + 2)^2 \ge 0$.'
hint: 'Narysuj jedną wspólną parabolę: ma ramiona w dół ($a = -1 < 0$) i dotyka osi $OX$ w jednym punkcie $x_0 = -2$. Potem dla każdego podpunktu spójrz na ten rysunek!'
answer: |
  Parabola $y = -(x + 2)^2$ ma ramiona skierowane **w dół** ($a = -1 < 0$) i jedno miejsce zerowe (punkt styczności z osią $OX$) w $x_0 = -2$. Wszędzie poza punktem $x = -2$ wykres leży pod osią $OX$.

  - **a) $-(x + 2)^2 < 0$:** ściśle pod osią – wszystkie liczby z wyjątkiem punktu styczności, czyli $x \in \mathbb{R} \setminus \{-2\}$.
  - **b) $-(x + 2)^2 \le 0$:** pod osią lub na osi – każda liczba rzeczywista, czyli $x \in \mathbb{R}$.
  - **c) $-(x + 2)^2 > 0$:** ściśle nad osią – parabola nigdzie nie wchodzi nad oś, czyli $x \in \emptyset$ (brak rozwiązań).
  - **d) $-(x + 2)^2 \ge 0$:** nad osią lub na osi – jedyny punkt leżący na osi to $x = -2$, czyli $x \in \{-2\}$.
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
    explanation: 'Liczymy $\Delta = 2^2 - 4(-1)(8) = 36$, $\sqrt{\Delta} = 6$, skąd $x_1 = \frac{-2 - 6}{-2} = 4$ oraz $x_2 = \frac{-2 + 6}{-2} = -2$. Ramiona idą w dół ($a = -1 < 0$), więc wartości nieujemne ($\ge 0$) leżą między miejscami zerowymi wraz z nimi: $x \in [-2; 4]$.'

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
