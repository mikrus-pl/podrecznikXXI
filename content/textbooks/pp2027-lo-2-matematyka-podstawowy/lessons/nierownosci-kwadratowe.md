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

Podobna katastrofa zdarza się przy nierówności $x^2 - 4x < 0$, gdy ktoś podzieli obie strony przez $x$ i napisze $x - 4 < 0$, czyli $x < 4$. Nie wolno dzielić nierówności przez niewiadomą $x$, bo nie wiesz, czy $x$ jest dodatnie (znak zostaje), ujemne (znak musi się odwrócić!), czy równe zero (dzielenie zakazane!). Dla $x = -2$ dostajemy $(-2)^2 - 4 \cdot (-2)$, co daje $4 + 8 = 12$, a ta liczba wcale nie jest mniejsza od zera!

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
title: 'Przykład 1 – Rozwiązanie nierówności 2x² - 5x - 3 ≤ 0'
intro: 'Po prawej stronie jest już zero, a współczynniki wynoszą $a = 2 > 0$, $b = -5$, $c = -3$.'
steps:
  - label: 'Krok 1 – Wyróżnik $\Delta$'
    eq: '\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 + 24 = 49'
    note: 'Ponieważ $\Delta > 0$, mamy dwa miejsca zerowe oraz $\sqrt{\Delta} = 7$.'
    op: 'Obliczamy pierwsze miejsce zerowe $x_1$'
    why: 'Wyznaczamy punkty przecięcia paraboli z osią $OX$ ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$.'
  - label: 'Krok 2 – Miejsca zerowe paraboli'
    eq: 'x_1 = \frac{5 - 7}{2 \cdot 2} = -\frac{1}{2}'
    op: 'Obliczamy drugie miejsce zerowe $x_2$'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{5 + 7}{2 \cdot 2} = 3'
    op: 'Szkicujemy parabolę i odczytujemy przedział z osi $OX$'
    why: 'Ramiona idą w górę ($a = 2 > 0$), a znak $\le$ oznacza kółka zamalowane w miejscach zerowych i wybór części leżącej pod osią lub na osi – między pierwiastkami.'
  - label: 'Krok 3 – Zbiór rozwiązań'
    eq: 'x \in \left[-\frac{1}{2};\; 3\right]'
    note: 'Szybka kontrola dla $x = 0 \in \left[-\frac{1}{2}; 3\right]$: podstawiając $0$, dostajemy $-3 \le 0$ – zgadza się!'
result: 'Rozwiązaniem nierówności jest przedział domknięty $x \in \left[-\frac{1}{2};\; 3\right]$.'
```

### Przykład 2: Ramiona w dół i porządkowanie nierówności

Rozwiąż nierówność $-x^2 + 4x > 3$.

```derivation
title: 'Przykład 2 – Rozwiązanie nierówności -x² + 4x > 3'
steps:
  - label: 'Krok 1 – Zero po prawej stronie'
    eq: '-x^2 + 4x > 3'
    op: 'Przenosimy $3$ na lewą stronę'
    why: 'Aby porównać wykres paraboli z osią $OX$ ($y = 0$), po prawej stronie nierówności musi stać zero.'
  - eq: '-x^2 + 4x - 3 > 0'
    note: 'Odczytujemy współczynniki: $a = -1 < 0$, $b = 4$, $c = -3$.'
    op: 'Obliczamy wyróżnik $\Delta$'
    why: 'Sprawdzamy, w ilu punktach parabola przecina oś $OX$.'
  - label: 'Krok 2 – Wyróżnik $\Delta$'
    eq: '\Delta = 4^2 - 4 \cdot (-1) \cdot (-3) = 16 - 12 = 4'
    note: 'Stąd $\sqrt{\Delta} = 2$.'
    op: 'Obliczamy pierwsze miejsce zerowe $x_1$'
    why: 'Podstawiamy $b = 4$, $\sqrt{\Delta} = 2$ oraz $2a = -2$ do wzoru na pierwiastki.'
  - label: 'Krok 3 – Miejsca zerowe paraboli'
    eq: 'x_1 = \frac{-4 - 2}{2 \cdot (-1)} = 3'
    op: 'Obliczamy drugie miejsce zerowe $x_2$'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-4 + 2}{2 \cdot (-1)} = 1'
    op: 'Szkicujemy parabolę z ramionami w dół i odczytujemy zbiór rozwiązań'
    why: 'Ponieważ $a = -1 < 0$, ramiona idą w dół, a ostry znak $>$ daje kółka otwarte w $1$ i $3$. Wybrzuszenie paraboli wisi nad osią $OX$ dokładnie między $1$ a $3$.'
  - label: 'Krok 4 – Zbiór rozwiązań'
    eq: 'x \in (1;\; 3)'
    note: 'Kontrola dla $x = 2 \in (1; 3)$: lewa strona daje $-2^2 + 4 \cdot 2 = 4$, a $4 > 3$ – zgadza się!'
result: 'Rozwiązaniem nierówności jest przedział otwarty $x \in (1;\; 3)$.'
```

*(Wskazówka: jeśli wolisz zawsze rysować ramiona w górę, pomnóż $-x^2 + 4x - 3 > 0$ obustronnie przez $-1$ i odwróć znak nierówności: dostaniesz $x^2 - 4x + 3 < 0$. Szukasz wtedy części pod osią dla ramion w górę i otrzymujesz dokładnie ten sam przedział $(1; 3)$!)*

### Przykład 3: Szybki rozkład bez delty (i zakaz dzielenia przez x!)

Rozwiąż nierówność $3x^2 \ge 12x$.

```derivation
title: 'Przykład 3 – Rozwiązanie nierówności 3x² ≥ 12x bez delty'
steps:
  - label: 'Krok 1 – Przeniesienie wszystkich wyrazów na lewą stronę'
    eq: '3x^2 - 12x \ge 0'
    op: 'Wyłączamy wspólny czynnik $3x$ przed nawias'
    why: 'Nie wolno dzielić nierówności przez niewiadomą $x$! Rozkład na czynniki natychmiast odsłania oba miejsca zerowe bez liczenia delty.'
  - label: 'Krok 2 – Postać iloczynowa'
    eq: '3x(x - 4) \ge 0'
    op: 'Przyrównujemy pierwszy czynnik do zera ($3x = 0$)'
    why: 'Iloczyn wynosi zero, gdy co najmniej jeden z jego czynników wynosi zero.'
  - label: 'Krok 3 – Miejsca zerowe paraboli'
    eq: 'x_1 = 0'
    op: 'Przyrównujemy drugi czynnik do zera ($x - 4 = 0$)'
    why: 'Dodając $4$ do obu stron, otrzymujemy drugie miejsce zerowe.'
  - eq: 'x_2 = 4'
    op: 'Szkicujemy parabolę i odczytujemy przedziały'
    why: 'Ramiona idą w górę ($a = 3 > 0$), znak $\ge$ daje kółka zamalowane, a część nad osią lub na osi tworzą dwa zewnętrzne skrzydła.'
  - label: 'Krok 4 – Zbiór rozwiązań'
    eq: 'x \in (-\infty;\; 0] \cup [4;\; +\infty)'
    note: 'Kontrola: dla $x = 5$ mamy $75 \ge 60$ (prawda), a dla $x = 1$ spoza zbioru mamy $3 \ge 12$ (fałsz).'
result: 'Rozwiązaniem nierówności jest suma dwóch przedziałów: $x \in (-\infty;\; 0] \cup [4;\; +\infty)$.'
```

### Przykład 4: Dwa przypadki szczególne

```derivation
title: 'Przykład 4a – Przypadek szczególny Δ = 0: 4x² - 12x + 9 ≤ 0'
steps:
  - label: 'Krok 1 – Rozpoznanie wzoru skróconego mnożenia'
    eq: '4x^2 - 12x + 9 \le 0'
    op: 'Zwijamy lewą stronę w kwadrat różnicy'
    why: 'Mamy $(2x)^2 - 2 \cdot 2x \cdot 3 + 3^2$, więc od razu widzimy kwadrat $(2x - 3)^2$ (alternatywnie: $\Delta = 144 - 144 = 0$ i $x_0 = \frac{12}{8} = \frac{3}{2}$).'
  - label: 'Krok 2 – Postać z kwadratem'
    eq: '(2x - 3)^2 \le 0'
    op: 'Sprawdzamy położenie paraboli na osi $OX$'
    why: 'Parabola ma ramiona w górę ($a = 4 > 0$) i tylko dotyka osi $OX$ w punkcie $x_0 = \frac{3}{2}$. Nigdzie nie schodzi pod oś, więc jedyną szansą na spełnienie warunku $\le 0$ jest sama równość z zerem.'
  - label: 'Krok 3 – Jedyne rozwiązanie'
    eq: '2x - 3 = 0'
    op: 'Wyznaczamy $x$'
    why: 'Dodajemy $3$ i dzielimy przez $2$.'
  - eq: 'x = \frac{3}{2}'
result: 'Zbiór rozwiązań jest jednoelementowy: $x \in \left\{\frac{3}{2}\right\}$.'
```

```derivation
title: 'Przykład 4b – Przypadek szczególny Δ < 0: -2x² + 4x - 7 < 0'
steps:
  - label: 'Krok 1 – Obliczenie wyróżnika $\Delta$'
    eq: '\Delta = 4^2 - 4 \cdot (-2) \cdot (-7) = 16 - 56 = -40'
    op: 'Analizujemy położenie paraboli względem osi $OX$'
    why: 'Ponieważ $\Delta = -40 < 0$, parabola nie ma miejsc zerowych. Współczynnik $a = -2 < 0$ oznacza ramiona w dół, więc cały wykres leży ściśle pod osią $OX$.'
  - label: 'Krok 2 – Odczyt zbioru rozwiązań'
    eq: 'x \in \mathbb{R}'
result: 'Warunek $< 0$ zachodzi dla każdej liczby rzeczywistej: $x \in \mathbb{R}$.'
```

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Najpierw uporządkuj, potem narysuj
prompt: 'Rozwiąż nierówność kwadratową $x(x - 2) < 8$.'
hint: 'Wymnóż nawias po lewej stronie i przenieś $8$ na lewo, aby po prawej stronie otrzymać zero. Zwróć uwagę na rodzaj kółek przy ostrym znaku $<$.'
steps:
  - label: 'Krok 1 – Wymnożenie nawiasu'
    eq: 'x^2 - 2x < 8'
    op: 'Przenosimy $8$ na lewą stronę nierówności'
    why: 'Aby odczytać znak trójmianu z wykresu paraboli, po prawej stronie musi stać zero.'
  - label: 'Krok 2 – Postać uporządkowana'
    eq: 'x^2 - 2x - 8 < 0'
    note: 'Współczynniki wynoszą $a = 1 > 0$, $b = -2$, $c = -8$.'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Wyznaczamy miejsca zerowe trójmianu $f(x) = x^2 - 2x - 8$.'
  - label: 'Krok 3 – Wyróżnik $\Delta$'
    eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-8) = 4 + 32 = 36'
    note: 'Stąd $\sqrt{\Delta} = 6$.'
    op: 'Obliczamy pierwsze miejsce zerowe $x_1$'
    why: 'Stosujemy wzór na pierwiastki dla $b = -2$, $\sqrt{\Delta} = 6$ i $2a = 2$.'
  - label: 'Krok 4 – Miejsca zerowe paraboli'
    eq: 'x_1 = \frac{2 - 6}{2} = -2'
    op: 'Obliczamy drugie miejsce zerowe $x_2$'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{2 + 6}{2} = 4'
    op: 'Szkicujemy parabolę i odczytujemy przedział pod osią $OX$'
    why: 'Ramiona idą w górę ($a = 1 > 0$), a ostry znak $<$ wymaga kółek otwartych i wyboru części leżącej ściśle pod osią – pomiędzy pierwiastkami.'
  - label: 'Krok 5 – Zbiór rozwiązań'
    eq: 'x \in (-2;\; 4)'
result: 'Rozwiązaniem nierówności jest przedział otwarty $x \in (-2;\; 4)$.'
```

```reveal
title: Zadanie 2 – Cztery warianty tej samej pułapki
prompt: 'Dla funkcji $f(x) = -(x + 2)^2$ rozwiąż wszystkie cztery nierówności: a) $-(x + 2)^2 < 0$, b) $-(x + 2)^2 \le 0$, c) $-(x + 2)^2 > 0$, d) $-(x + 2)^2 \ge 0$.'
hint: 'Narysuj jedną wspólną parabolę: ma ramiona w dół ($a = -1 < 0$) i dotyka osi $OX$ w jednym punkcie $x_0 = -2$. Potem dla każdego podpunktu spójrz na ten rysunek!'
steps:
  - label: 'Analiza wspólnego wykresu'
    text: 'Parabola $y = -(x + 2)^2$ ma ramiona skierowane w dół ($a = -1 < 0$) i jedno miejsce zerowe (punkt styczności z osią $OX$):'
    eq: 'x_0 = -2'
    note: 'Wszędzie poza punktem $x = -2$ wykres leży ściśle pod osią $OX$.'
    op: 'Podpunkt a): szukamy wartości ściśle ujemnych ($< 0$)'
    why: 'Ściśle pod osią leżą wszystkie punkty paraboli z wyjątkiem samego wierzchołka stycznego do osi ($x = -2$).'
  - label: 'Podpunkt a) $-(x + 2)^2 < 0$'
    eq: 'x \in \mathbb{R} \setminus \{-2\}'
    op: 'Podpunkt b): dopuszczamy także zero ($\le 0$)'
    why: 'Skoro punkt styczności $x = -2$ również spełnia warunek $\le 0$, do rozwiązania trafia już każda liczba rzeczywista.'
  - label: 'Podpunkt b) $-(x + 2)^2 \le 0$'
    eq: 'x \in \mathbb{R}'
    op: 'Podpunkt c): szukamy wartości ściśle dodatnich ($> 0$)'
    why: 'Parabola nigdzie nie wznosi się nad oś $OX$, więc żaden argument nie daje wartości dodatniej.'
  - label: 'Podpunkt c) $-(x + 2)^2 > 0$'
    eq: 'x \in \emptyset'
    op: 'Podpunkt d): dopuszczamy zero przy warunku $\ge 0$'
    why: 'Wartości dodatnich nie ma, ale dokładnie dla $x = -2$ wartość funkcji wynosi $0$, co spełnia nierówność nieostrą $\ge 0$.'
  - label: 'Podpunkt d) $-(x + 2)^2 \ge 0$'
    eq: 'x \in \{-2\}'
result: 'Odpowiedzi: a) $x \in \mathbb{R} \setminus \{-2\}$, b) $x \in \mathbb{R}$, c) $x \in \emptyset$, d) $x \in \{-2\}$.'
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
