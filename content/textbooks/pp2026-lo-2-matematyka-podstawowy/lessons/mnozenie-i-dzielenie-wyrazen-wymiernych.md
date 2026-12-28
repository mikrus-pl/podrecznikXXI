---
title: Mnożenie i dzielenie wyrażeń wymiernych
requirements: ["II.4"]
minutes: 45
status: szkic
goals:
  - wyznaczysz dziedzinę wyrażenia wymiernego,
  - skrócisz wyrażenie wymierne, rozkładając licznik i mianownik na czynniki,
  - pomnożysz i podzielisz wyrażenia wymierne i zapiszesz wynik razem z dziedziną,
  - wyjaśnisz, dlaczego przy dzieleniu z dziedziny odpada też miejsce zerowe licznika dzielnika.
keywords: [wyrażenie wymierne, dziedzina, skracanie, rozkład na czynniki, mnożenie wyrażeń wymiernych, dzielenie wyrażeń wymiernych, odwrotność]
---

## Ile razy dłużej?

Ola i Kuba pokonują tę samą trasę o długości $12\ \text{km}$. Ola jedzie rowerem ze średnią prędkością $v\ \text{km/h}$, a Kuba hulajnogą – o $5\ \text{km/h}$ wolniej. Czas jazdy to droga podzielona przez prędkość, więc Ola jedzie $\frac{12}{v}$ godziny, a Kuba $\frac{12}{v - 5}$ godziny.

Aby obliczyć, ile razy dłużej jedzie Kuba, trzeba podzielić jeden czas przez drugi:

$$
\frac{12}{v - 5} : \frac{12}{v}
$$

Podobne ułamki ze zmienną w mianowniku pojawiają się w fizyce i technice przy porównywaniu czasów przejazdu, stężeń roztworów albo oporu w obwodach elektrycznych. Na tej lekcji nauczysz się skracać, mnożyć i dzielić takie wyrażenia – według tych samych zasad co zwykłe ułamki, ale z pełną kontrolą nad zakazem dzielenia przez zero.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: Skracanie i działania na wyrażeniach wymiernych opierają się na rozkładzie wielomianów na czynniki. Jeśli potrzebujesz odświeżyć te techniki, otwórz wybraną zakładkę.
tabs:
  - label: Wzory skróconego mnożenia
    text: 'Najczęściej przydają się różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$ oraz kwadrat sumy i różnicy: $(a \pm b)^2 = a^2 \pm 2ab + b^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
  - label: Wyłączanie przed nawias
    text: 'Gdy wszystkie wyrazy sumy mają wspólny czynnik, można go wyłączyć przed nawias, np. $x^2 + 3x = x(x + 3)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych (klasa I)
  - label: Działania na wielomianach
    text: 'Wielomian to skończona suma jednomianów o wykładnikach naturalnych. Znajomość ich dodawania i mnożenia ułatwia sprawne przekształcanie liczników i mianowników.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do działań na wielomianach
  - label: Równania w postaci iloczynowej
    text: 'Iloczyn czynników jest równy zeru dokładnie wtedy, gdy co najmniej jeden czynnik jest równy zeru. Ta zasada służy do szybkiego wyznaczania liczb wykluczonych z dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań wielomianowych
```

## Najpierw zwykłe ułamki

Policz $\frac{15}{8} \cdot \frac{4}{9}$. Można wymnożyć: $\frac{60}{72}$, a potem skracać. Szybciej jest skrócić **przed** mnożeniem: $15$ i $9$ dzielą się przez $3$, a $4$ i $8$ – przez $4$.

$$
\frac{15}{8} \cdot \frac{4}{9} = \frac{5}{2} \cdot \frac{1}{3} = \frac{5}{6}
$$

Skracanie działa, bo licznik i mianownik dzielimy przez tę samą liczbę różną od zera – wartość ułamka się nie zmienia. Wyrażenia z literami mnożymy w ten sam sposób. Trzeba tylko wiedzieć, co wolno skrócić i kiedy.

## Wyrażenie wymierne i jego dziedzina

```callout
kind: definicja
title: Wyrażenie wymierne
text: |
  **Wyrażenie wymierne** to **iloraz** (wynik dzielenia) dwóch wielomianów $\frac{P(x)}{Q(x)}$, gdzie **licznik** $P(x)$ stoi nad kreską ułamkową, a **mianownik** $Q(x)$ pod kreską i nie jest **wielomianem zerowym** (czyli nie jest stale równy $0$).

  **Dziedzina** wyrażenia wymiernego to zbiór wszystkich liczb rzeczywistych $x$, dla których mianownik jest różny od zera: $Q(x) \neq 0$. Licznik może być równy zeru – zakaz dotyczy wyłącznie mianownika.
```

Na przykład w wyrażeniu $\frac{x + 3}{x^2 - 9}$ mianownik rozkładamy na iloczyn: $x^2 - 9 = (x - 3)(x + 3)$. Mianownik zeruje się dla $x = 3$ oraz $x = -3$, więc dziedzina to $D = \mathbb{R} \setminus \{-3, 3\}$. Dla tych dwóch liczb wyrażenie nie ma wartości, ponieważ nie wolno dzielić przez zero.

Dziedzinę wyznaczamy **zawsze z wyrażenia wyjściowego**, przed jakimkolwiek skracaniem. Za chwilę zobaczysz dlaczego.

## Skracamy tylko czynniki

W algebrze kluczowe jest rozróżnienie dwóch pojęć: **składniki** to elementy połączone dodawaniem lub odejmowaniem (np. $x$ i $3$ w sumie $x + 3$), natomiast **czynniki** to elementy połączone mnożeniem (np. $(x - 2)$ i $(x + 2)$ w iloczynie $(x - 2)(x + 2)$). **Rozkład na czynniki** polega na zamianie sumy lub różnicy na iloczyn prostszych wyrażeń.

```steps
title: Co wolno skrócić?
steps:
  - text: 'Czy w $\frac{x + 3}{x + 5}$ można skreślić $x$ i dostać $\frac{3}{5}$? Sprawdź dla $x = 1$: wyrażenie ma wartość $\frac{4}{6} = \frac{2}{3}$, a nie $\frac{3}{5}$.'
  - text: 'Skracać wolno tylko wtedy, gdy licznik i mianownik są **iloczynami** ze wspólnym czynnikiem: $\frac{A \cdot C}{B \cdot C} = \frac{A}{B}$ dla $C \neq 0$.'
  - text: 'W sumie $x + 3$ litera $x$ jest **składnikiem**, a nie czynnikiem. Takiego $x$ skrócić nie można.'
  - text: 'Dlatego najpierw rozkładamy licznik i mianownik na czynniki: $\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2}$. Teraz $(x - 2)$ jest wspólnym czynnikiem w liczniku i w mianowniku.'
  - title: Wniosek
    text: 'Po skróceniu zostaje $x + 2$ – ale tylko dla $x \neq 2$. Dla $x = 2$ wyrażenie wyjściowe nie istnieje, ponieważ jego mianownik wynosi zero.'
done: Jasne
```

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Skrócone wyrażenie pamięta dziedzinę
caption: 'Wykres wyrażenia po skróceniu. Liczby spoza dziedziny wyrażenia wyjściowego zostają na wykresie jako puste kółka. Przełącznik dorysowuje wykres skróconego wzoru bez dziurek.'
height: 460
params: { tryb: wymierne, przyklad: dziurka, porownaj: false }
controls:
  - { id: porownaj, label: 'Pokaż wzór skrócony bez dziurek', type: toggle, value: false }
steps:
  - title: Prosta z dziurką
    text: 'Po skróceniu $\frac{x^2 - 4}{x - 2}$ zostaje $x + 2$, więc wykres to prosta. Dla $x = 2$ wyrażenie wyjściowe daje $\frac{0}{0}$ – w punkcie $(2, 4)$ jest dziurka.'
    focus: dziurki
    state: { porownaj: false }
  - title: To nie jest ta sama funkcja
    text: 'Fioletowa linia w tle to prosta $y = x + 2$ bez dziurki. Równość $\frac{x^2 - 4}{x - 2} = x + 2$ zachodzi tylko dla $x \neq 2$.'
    focus: porownanie
    state: { porownaj: true }
  - title: Dziedzina pod wykresem
    text: 'Dziedzina wyrażenia wyjściowego: $D = \mathbb{R} \setminus \{2\}$. Zapisujemy ją razem z wynikiem skracania.'
    focus: dziedzina
    state: { porownaj: false }
parts:
  - id: wzor
    name: Wyrażenie i wynik skracania
    text: 'U góry wyrażenie wyjściowe, obok – po skróceniu.'
  - id: wykres
    name: Wykres
    text: 'Wykres skróconego wyrażenia z wyciętymi liczbami spoza dziedziny.'
  - id: dziurki
    name: Dziurki
    text: 'Skrócony czynnik zerował się w mianowniku – tej liczby nie ma w dziedzinie.'
  - id: dziedzina
    name: Dziedzina
    text: 'Liczby wykluczone z wyrażenia wyjściowego.'
  - id: porownanie
    name: Wzór skrócony bez dziurek
    text: 'Ten sam wzór, ale bez dziurek – inna funkcja.'
  - id: os
    name: Układ współrzędnych
    text: 'Te same jednostki na obu osiach.'
```

## Mnożenie wyrażeń wymiernych

Mnożymy licznik przez licznik i mianownik przez mianownik:

$$
\frac{A}{B} \cdot \frac{C}{D} = \frac{A \cdot C}{B \cdot D}
$$

Nie wymnażaj jednak nawiasów od razu. Najpierw rozłóż wszystkie liczniki i mianowniki na czynniki, skróć wspólne czynniki, a dopiero na końcu pomnóż to, co zostało.

```derivation
title: Przykład 1 – mnożenie
task: '\frac{x^2 - 1}{3x} \cdot \frac{6x^2}{x + 1}'
idea: 'Dziedzina: oba mianowniki różne od zera. Potem rozkładamy $x^2 - 1$ ze wzoru na różnicę kwadratów i skracamy wspólne czynniki.'
parts:
  - label: 'Dziedzina'
    task: '3x \neq 0, \quad x + 1 \neq 0'
    steps:
      - eq: 'x \neq 0, \quad x \neq -1'
    final: 'D = \mathbb{R} \setminus \{-1, 0\}'
  - label: 'Działanie'
    task: '\frac{x^2 - 1}{3x} \cdot \frac{6x^2}{x + 1}'
    steps:
      - eq: '\frac{x^2 - 1}{3x} \cdot \frac{6x^2}{x + 1}'
        op: 'Rozkładamy $x^2 - 1$ na czynniki'
        why: 'To różnica kwadratów: $x^2 - 1 = x^2 - 1^2 = (x - 1)(x + 1)$.'
      - eq: '\frac{(x - 1)(x + 1)}{3x} \cdot \frac{6x^2}{x + 1}'
        op: 'Skracamy $(x + 1)$ oraz $3x$ z $6x^2$'
        why: 'W dziedzinie $x + 1 \neq 0$ i $x \neq 0$, więc dzielimy przez liczby różne od zera. Zostaje $6x^2 : 3x = 2x$.'
      - eq: '(x - 1) \cdot 2x'
        op: 'Porządkujemy'
      - eq: '2x(x - 1)'
    final: '\frac{x^2 - 1}{3x} \cdot \frac{6x^2}{x + 1} = 2x(x - 1) \quad \text{dla } x \in \mathbb{R} \setminus \{-1, 0\}'
result: 'Sprawdzenie dla $x = 2$: wyjściowo $\frac{3}{6} \cdot \frac{24}{3} = 4$, a $2 \cdot 2 \cdot 1 = 4$.'
```

Wynik $2x(x - 1)$ przyjmuje wartość zero dla $x = 0$ oraz $x = 1$ (taką liczbę nazywamy **miejscem zerowym**). Jednak $0$ nie należy do dziedziny – dla $x = 0$ wyrażenie wyjściowe nie istnieje. W scenie poniżej zobaczysz, że w punkcie $(0, 0)$ wykres ma pojedynczy brakujący punkt („dziurkę”), a nie miejsce zerowe.

## Dzielenie wyrażeń wymiernych

W ilorazie dwóch ułamków pierwszy z nich to **dzielna**, a drugi to **dzielnik**. Dzielenie przez ułamek zastępujemy mnożeniem przez jego **odwrotność** (czyli ułamek powstały po zamianie licznika z mianownikiem), tak jak w $\frac{1}{2} : \frac{3}{4} = \frac{1}{2} \cdot \frac{4}{3}$:

$$
\frac{A}{B} : \frac{C}{D} = \frac{A}{B} \cdot \frac{D}{C}
$$

Tu kryje się ważna pułapka. Po odwróceniu dzielnika jego licznik $C$ trafia do mianownika, więc w dziedzinie muszą być spełnione **trzy** warunki: $B \neq 0$, $D \neq 0$ oraz $C \neq 0$. Trzeci warunek wynika także ze zwykłego zakazu dzielenia przez zero: gdy $C = 0$, cały dzielnik $\frac{C}{D}$ wynosi zero.

Zwróć uwagę na dwa różne zachowania wykresu w liczbach wykluczonych z dziedziny. Gdy czynnik zerujący mianownik skrócił się z licznikiem, na wykresie powstaje pojedyncza **dziurka** (brakujący punkt). Gdy jednak czynnik zostaje w mianowniku również po skróceniu (jak $x$ w wyniku $\frac{x + 2}{x}$), powstaje **asymptota pionowa**. Jest to pionowa prosta, do której wykres zbliża się dowolnie blisko, lecz nigdy jej nie przecina, ponieważ wartości wyrażenia rosną bez ograniczenia.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Skąd biorą się wykluczone liczby
caption: 'Wykres wyniku po skróceniu. Pod wykresem dziedzina i źródło każdej wykluczonej liczby; na różowo – licznik dzielnika.'
height: 480
params: { tryb: wymierne, przyklad: dzielenie-p, porownaj: false }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: dzielenie-p
    options: [{ value: mnozenie-p, label: 'przykład 1 (mnożenie)' }, { value: dzielenie-p, label: 'przykład 2 (dzielenie)' }]
steps:
  - title: Trzy źródła wykluczeń
    text: 'W ilorazie $\frac{x^2 - 4}{x^2 + 3x} : \frac{x - 2}{x + 3}$ mianowniki wykluczają $0$ i $-3$. Licznik dzielnika $x - 2$ wyklucza jeszcze $2$.'
    focus: dziedzina
    state: { przyklad: dzielenie-p }
  - title: Dziurka w x = 2
    text: 'Po skróceniu wynik $\frac{x + 2}{x}$ ma w $x = 2$ wartość $2$. Wyrażenie wyjściowe tam nie istnieje, bo dzielilibyśmy przez zero – na wykresie jest dziurka.'
    focus: dziurki
    state: { przyklad: dzielenie-p }
  - title: Asymptota w x = 0
    text: 'Czynnik $x$ został w mianowniku wyniku. W pobliżu zera wartości rosną bez ograniczenia – wykres ucieka w górę i w dół.'
    focus: asymptota
    state: { przyklad: dzielenie-p }
  - title: Przykład 1 – fałszywe miejsce zerowe
    text: 'Wynik mnożenia $2x(x - 1)$ to parabola. Przechodzi przez $(0, 0)$, ale $0$ nie należy do dziedziny – tam też jest dziurka.'
    focus: dziurki
    state: { przyklad: mnozenie-p }
parts:
  - id: wzor
    name: Wyrażenie i wynik
    text: 'U góry działanie, obok – wynik po skróceniu.'
  - id: dziedzina
    name: Dziedzina i jej źródła
    text: 'Każda wykluczona liczba z informacją, skąd pochodzi.'
  - id: dziurki
    name: Dziurki
    text: 'Wykluczone liczby, dla których skrócony wzór ma wartość.'
  - id: asymptota
    name: Asymptota
    text: 'Miejsce zerowe mianownika wyniku.'
  - id: wykres
    name: Wykres
    text: 'Wykres wyniku po skróceniu.'
```

```derivation
title: Przykład 2 – dzielenie
task: '\frac{x^2 - 4}{x^2 + 3x} : \frac{x - 2}{x + 3}'
idea: 'Dziedzina: oba mianowniki **i licznik dzielnika** różne od zera. Potem zamieniamy dzielenie na mnożenie przez odwrotność, rozkładamy na czynniki i skracamy.'
parts:
  - label: 'Dziedzina'
    task: 'x^2 + 3x \neq 0, \quad x + 3 \neq 0, \quad x - 2 \neq 0'
    steps:
      - eq: 'x(x + 3) \neq 0, \quad x + 3 \neq 0, \quad x - 2 \neq 0'
        op: 'Wykluczamy miejsca zerowe wszystkich czynników'
        why: 'Iloczyn jest zerem, gdy któryś czynnik jest zerem. Z pierwszego warunku odpadają $0$ i $-3$, z drugiego $-3$, z trzeciego $2$.'
    final: 'D = \mathbb{R} \setminus \{-3, 0, 2\}'
  - label: 'Działanie'
    task: '\frac{x^2 - 4}{x^2 + 3x} : \frac{x - 2}{x + 3}'
    steps:
      - eq: '\frac{x^2 - 4}{x^2 + 3x} \cdot \frac{x + 3}{x - 2}'
        op: 'Rozkładamy na czynniki'
        why: '$x^2 - 4 = (x - 2)(x + 2)$ – różnica kwadratów; $x^2 + 3x = x(x + 3)$ – wyłączamy $x$ przed nawias.'
      - eq: '\frac{(x - 2)(x + 2)}{x(x + 3)} \cdot \frac{x + 3}{x - 2}'
        op: 'Skracamy $(x - 2)$ i $(x + 3)$'
      - eq: '\frac{x + 2}{x}'
    final: '\frac{x^2 - 4}{x^2 + 3x} : \frac{x - 2}{x + 3} = \frac{x + 2}{x} \quad \text{dla } x \in \mathbb{R} \setminus \{-3, 0, 2\}'
result: 'Sprawdzenie dla $x = 1$: wyjściowo $\frac{-3}{4} : \frac{-1}{4} = 3$, a $\frac{1 + 2}{1} = 3$.'
```

```callout
kind: zapamietaj
title: Mnożenie i dzielenie wyrażeń wymiernych krok po kroku
text: |
  1. Wyznacz dziedzinę z wyrażenia wyjściowego. Przy dzieleniu dołącz warunek: licznik dzielnika $\neq 0$.
  2. Przy dzieleniu zamień je na mnożenie przez odwrotność dzielnika.
  3. Rozłóż wszystkie liczniki i mianowniki na czynniki.
  4. Skróć wspólne czynniki i pomnóż to, co zostało.
  5. Zapisz wynik razem z dziedziną.
```

## Wracamy do Oli i Kuby

```derivation
title: Ile razy dłużej jedzie Kuba?
task: '\frac{12}{v - 5} : \frac{12}{v}'
idea: 'Dzielimy przez ułamek, więc mnożymy przez jego odwrotność. Dziedzina: $v \neq 5$, $v \neq 0$, a licznik dzielnika $12$ nigdy nie jest zerem.'
steps:
  - eq: '\frac{12}{v - 5} \cdot \frac{v}{12}'
    op: 'Skracamy $12$'
  - eq: '\frac{v}{v - 5}'
final: '\frac{12}{v - 5} : \frac{12}{v} = \frac{v}{v - 5}'
result: 'Dla $v = 15\ \text{km/h}$ wynik to $\frac{15}{10} = 1{,}5$ – Kuba jedzie półtora raza dłużej. W tym zadaniu ma sens tylko $v > 5$, bo prędkość Kuby $v - 5$ musi być dodatnia.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – skracanie
prompt: 'Wyznacz dziedzinę i skróć: a) $\frac{x^2 - 6x + 9}{x^2 - 9}$, b) $\frac{2x^2 + 4x}{x^2 - 4}$.'
hint: 'Rozpoznaj wzory skróconego mnożenia: kwadrat różnicy i różnicę kwadratów.'
parts:
  - label: 'a)'
    task: '\frac{x^2 - 6x + 9}{x^2 - 9}'
    idea: 'Licznik to kwadrat różnicy, mianownik – różnica kwadratów.'
    steps:
      - eq: '\frac{(x - 3)^2}{(x - 3)(x + 3)}'
        op: 'Dziedzina: $x \neq 3$ i $x \neq -3$. Skracamy $(x - 3)$'
      - eq: '\frac{x - 3}{x + 3}'
    final: '\frac{x^2 - 6x + 9}{x^2 - 9} = \frac{x - 3}{x + 3}, \quad D = \mathbb{R} \setminus \{-3, 3\}'
  - label: 'b)'
    task: '\frac{2x^2 + 4x}{x^2 - 4}'
    idea: 'W liczniku wyłączamy $2x$ przed nawias, mianownik to różnica kwadratów.'
    steps:
      - eq: '\frac{2x(x + 2)}{(x - 2)(x + 2)}'
        op: 'Dziedzina: $x \neq 2$ i $x \neq -2$. Skracamy $(x + 2)$'
      - eq: '\frac{2x}{x - 2}'
    final: '\frac{2x^2 + 4x}{x^2 - 4} = \frac{2x}{x - 2}, \quad D = \mathbb{R} \setminus \{-2, 2\}'
```

```reveal
title: Zadanie 2 – mnożenie
prompt: 'Wykonaj mnożenie i podaj dziedzinę: $\frac{x^2 + 2x}{x - 5} \cdot \frac{x^2 - 25}{x^2 - 4}$.'
hint: 'Rozłóż wszystkie cztery wielomiany na czynniki, zanim cokolwiek pomnożysz.'
idea: 'Dziedzina z obu mianowników: $x - 5 \neq 0$ i $(x - 2)(x + 2) \neq 0$. Potem rozkład na czynniki i skracanie.'
steps:
  - eq: '\frac{x(x + 2)}{x - 5} \cdot \frac{(x - 5)(x + 5)}{(x - 2)(x + 2)}'
    op: 'Skracamy $(x + 2)$ i $(x - 5)$'
  - eq: '\frac{x(x + 5)}{x - 2}'
final: '\frac{x^2 + 2x}{x - 5} \cdot \frac{x^2 - 25}{x^2 - 4} = \frac{x(x + 5)}{x - 2}, \quad D = \mathbb{R} \setminus \{-2, 2, 5\}'
```

```reveal
title: Zadanie 3 – dzielenie
prompt: 'Wykonaj dzielenie i podaj dziedzinę: $\frac{x^2 - 1}{x^2} : \frac{x + 1}{2x}$.'
hint: 'Nie zapomnij o liczniku dzielnika.'
idea: 'Warunki dziedziny: $x^2 \neq 0$, $2x \neq 0$ i $x + 1 \neq 0$. Potem mnożymy przez odwrotność dzielnika.'
steps:
  - eq: '\frac{(x - 1)(x + 1)}{x^2} \cdot \frac{2x}{x + 1}'
    op: 'Skracamy $(x + 1)$ i jeden czynnik $x$'
    why: '$x^2 = x \cdot x$, więc z mianownika znika jeden czynnik $x$, a z licznika – czynnik $x$ z $2x$.'
  - eq: '\frac{2(x - 1)}{x}'
final: '\frac{x^2 - 1}{x^2} : \frac{x + 1}{2x} = \frac{2(x - 1)}{x}, \quad D = \mathbb{R} \setminus \{-1, 0\}'
```

## Sprawdź się

```quiz
title: Wyrażenia wymierne
questions:
  - question: 'Dziedzina wyrażenia $\frac{x + 1}{x^2 - 4x}$ to:'
    options:
      - text: '$\mathbb{R} \setminus \{0, 4\}$'
        correct: true
        feedback: '$x^2 - 4x = x(x - 4)$ zeruje się dla $0$ i $4$.'
      - text: '$\mathbb{R} \setminus \{-1\}$'
        feedback: 'Dziedzinę wyznacza mianownik, a nie licznik.'
      - text: '$\mathbb{R} \setminus \{4\}$'
        feedback: 'Mianownik $x(x - 4)$ zeruje się też dla $x = 0$.'
      - text: '$\mathbb{R} \setminus \{-2, 2\}$'
        feedback: 'To byłoby dla $x^2 - 4$. Tu jest $x^2 - 4x$.'
  - question: 'Które skrócenie jest poprawne (w dziedzinie wyrażenia)?'
    options:
      - text: '$\frac{x^2 - 9}{x - 3} = x + 3$'
        correct: true
        feedback: '$x^2 - 9 = (x - 3)(x + 3)$, a czynnik $(x - 3)$ się skraca.'
      - text: '$\frac{x + 6}{x + 2} = 3$'
        feedback: 'W sumach nie ma wspólnego czynnika. Dla $x = 0$ wyrażenie ma wartość $3$, ale dla $x = 1$ już $\frac{7}{3}$.'
      - text: '$\frac{x^2 + 4}{x + 2} = x + 2$'
        feedback: '$x^2 + 4$ nie rozkłada się na $(x + 2)^2$ – brakuje wyrazu $4x$.'
      - text: '$\frac{2x + 1}{2x} = 1$'
        feedback: 'Skracać można tylko czynniki. Tu $2x$ jest składnikiem sumy.'
  - question: 'Iloczyn $\frac{x}{x + 1} \cdot \frac{x + 1}{x^2}$ (dla $x \neq -1$ i $x \neq 0$) jest równy:'
    options:
      - text: '$\frac{1}{x}$'
        correct: true
        feedback: 'Skracamy $(x + 1)$ i jeden czynnik $x$.'
      - text: '$x$'
        feedback: 'W mianowniku zostaje $x$, a w liczniku – $1$.'
      - text: '$1$'
        feedback: 'W mianowniku jest $x^2$, a w liczniku tylko jedno $x$.'
  - question: 'Dziedzina ilorazu $\frac{3}{x} : \frac{x - 2}{x + 1}$ to:'
    options:
      - text: '$\mathbb{R} \setminus \{-1, 0, 2\}$'
        correct: true
        feedback: 'Mianowniki wykluczają $0$ i $-1$, a licznik dzielnika – $2$.'
      - text: '$\mathbb{R} \setminus \{-1, 0\}$'
        feedback: 'Zapomniany licznik dzielnika. Dla $x = 2$ dzielnik jest zerem.'
      - text: '$\mathbb{R} \setminus \{0, 2\}$'
        feedback: 'Mianownik dzielnika $x + 1$ też nie może być zerem.'
  - question: 'Iloraz $\frac{4x^2}{x^2 - 1} : \frac{2x}{x - 1}$ (w dziedzinie) jest równy:'
    options:
      - text: '$\frac{2x}{x + 1}$'
        correct: true
        feedback: '$\frac{4x^2}{(x - 1)(x + 1)} \cdot \frac{x - 1}{2x} = \frac{2x}{x + 1}$.'
      - text: '$\frac{8x^3}{(x - 1)^2(x + 1)}$'
        feedback: 'To wynik mnożenia przez dzielnik, a nie przez jego odwrotność.'
      - text: '$2x(x + 1)$'
        feedback: 'Czynnik $(x + 1)$ zostaje w mianowniku.'
```

## Podsumowanie

- Wyrażenie wymierne to iloraz wielomianów. Jego dziedzinę tworzą liczby, dla których mianownik jest różny od zera.
- Skracać można tylko wspólne **czynniki**, dlatego licznik i mianownik najpierw rozkładamy na czynniki.
- Mnożymy licznik przez licznik i mianownik przez mianownik, ale najpierw skracamy.
- Dzielimy, mnożąc przez odwrotność dzielnika. Do warunków dziedziny dochodzi wtedy: licznik dzielnika $\neq 0$.
- Dziedzinę wyznaczamy z wyrażenia wyjściowego i zapisujemy ją razem z wynikiem – po skróceniu wykluczone liczby zostają wykluczone.
