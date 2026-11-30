---
title: "Równanie ogólne prostej Ax + By + C = 0 i odległość punktu od prostej"
requirements: ["IV.6"]
minutes: 45
status: szkic
goals:
  - zapiszesz równanie każdej prostej na płaszczyźnie kartezjańskiej – w tym prostej pionowej – w postaci ogólnej Ax + By + C = 0,
  - rozpoznasz wzajemne położenie dwóch prostych (równoległe rozłączne, pokrywające się, przecinające się, prostopadłe) na podstawie ich równań ogólnych,
  - wyznaczysz równanie prostej równoległej lub prostopadłej do danej prostej przechodzącej przez zadany punkt,
  - wyprowadzisz i zastosujesz wzór na odległość punktu od prostej oraz na odległość między dwiema prostymi równoległymi.
keywords: [równanie ogólne prostej, odległość punktu od prostej, proste równoległe, proste prostopadłe, wzajemne położenie prostych, geometria analityczna]
---

## Prosta pionowa, której nie potrafi zapisać równanie kierunkowe

Na poziomie podstawowym każdą poznaną prostą opisywało równanie kierunkowe $y = ax + b$. Wyobraź sobie jednak, że programujesz tor ruchu drona na mapie kartezjańskiej i chcesz zapisać prostą pionową przechodzącą przez punkty $P = (3;\; 1)$ oraz $Q = (3;\; 5)$. Każdy punkt na tej prostej ma pierwszą współrzędną równą $3$, niezależnie od wartości $y$, więc prostą tę opisuje równanie $x = 3$.

Spróbuj zapisać równanie $x = 3$ w postaci kierunkowej $y = ax + b$. Ze wzoru na współczynnik kierunkowy otrzymujesz ułamek $a = \frac{5 - 1}{3 - 3}$, czyli dzielenie przez zero! Postać kierunkowa $y = ax + b$ **nie istnieje** dla żadnej prostej równoległej do osi $OY$. Co gorsza, znany warunek prostopadłości $a_1 \cdot a_2 = -1$ całkowicie zawodzi przy sprawdzaniu, czy prosta pozioma $y = 2$ (o współczynniku kierunkowym $a_1 = 0$) jest prostopadła do prostej pionowej $x = 3$ (która nie ma żadnego współczynnika kierunkowego $a_2$).

Spójrz teraz, co się dzieje, gdy przeniesiesz wszystkie wyrazy na lewą stronę i dopuścisz współczynnik $0$ przy jednej ze zmiennych:

- prosta pionowa $x = 3$ przyjmuje postać $1 \cdot x + 0 \cdot y - 3 = 0$;
- prosta pozioma $y = 2$ przyjmuje postać $0 \cdot x + 1 \cdot y - 2 = 0$;
- prosta ukośna $y = 2x + 1$ przyjmuje postać $2x - y + 1 = 0$.

Wszystkie trzy przypadki – bez najmniejszego wyjątku – mieszczą się w jednym uniwersalnym schemacie $Ax + By + C = 0$. Co więcej, ta właśnie symetryczna postać pozwoli Ci wyprowadzić natychmiastowy wzór na odległość dowolnego punktu od dowolnej prostej.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia geometrii analitycznej z podstawy
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć postać kierunkową prostej, warunki równoległości lub wzór na odległość punktów.
tabs:
  - label: Równanie kierunkowe prostej
    text: 'Każdą prostą nierównoległą do osi $OY$ można zapisać jako $y = ax + b$. Liczba $a$ to współczynnik kierunkowy (dla dwóch różnych punktów tej prostej $a = \frac{y_2 - y_1}{x_2 - x_1}$, gdzie $x_1 \neq x_2$), a liczba $b$ wskazuje punkt przecięcia prostej z osią $OY$: $(0;\; b)$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Wróć do równania kierunkowego prostej
  - label: Proste równoległe i prostopadłe
    text: 'Dwie proste w postaci kierunkowej $y = a_1 x + b_1$ oraz $y = a_2 x + b_2$ są równoległe dokładnie wtedy, gdy $a_1 = a_2$, a prostopadłe dokładnie wtedy, gdy $a_1 \cdot a_2 = -1$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: Wróć do prostych równoległych i prostopadłych
  - label: Odległość dwóch punktów
    text: 'Odległość między punktami $A = (x_A;\; y_A)$ i $B = (x_B;\; y_B)$ obliczamy z twierdzenia Pitagorasa: $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości punktów
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Przekształcając znane warunki $a_1 = a_2$ oraz $a_1 \cdot a_2 = -1$ na współczynniki równania ogólnego $Ax + By + C = 0$, pozbędziemy się dzielenia przez zero i obejmiemy proste pionowe. Natomiast twierdzenie Pitagorasa w trójkącie przy osiach układu pozwoli nam wyprowadzić wzór na odległość punktu od prostej.'
```

## Równanie ogólne prostej – czym są współczynniki A, B, C i kiedy równanie ma sens?

Aby równanie $Ax + By + C = 0$ opisywało prostą na płaszczyźnie kartezjańskiej, **nie mogą jednocześnie wyzerować się oba współczynniki $A$ i $B$**. Dlaczego? Sprawdź oba przypadki, gdy $A = 0$ oraz $B = 0$:

- jeśli dodatkowo $C \neq 0$ (na przykład $C = 5$), równanie przyjmuje postać $0 \cdot x + 0 \cdot y + 5 = 0$, czyli sprzeczność $5 = 0$, której nie spełnia żaden punkt płaszczyzny (zbiór pusty);
- jeśli dodatkowo $C = 0$, równanie przyjmuje postać $0 \cdot x + 0 \cdot y + 0 = 0$, czyli tożsamość $0 = 0$, którą spełnia **każdy** punkt płaszczyzny (cała płaszczyzna, a nie jedna prosta).

Warunek „co najmniej jedna z liczb rzeczywistych $A$ i $B$ jest różna od zera” zapisujemy zwięźle jako $A^2 + B^2 > 0$ (ponieważ suma dwóch kwadratów liczb rzeczywistych jest zerem wyłącznie wtedy, gdy obie liczby są zerami).

```callout
kind: definicja
title: Równanie ogólne prostej na płaszczyźnie kartezjańskiej
text: |
  **Równaniem ogólnym prostej** nazywamy równanie postaci:

  $$
  Ax + By + C = 0
  $$

  gdzie $A, B, C \in \mathbb{R}$ oraz spełniony jest warunek **$A^2 + B^2 > 0$** (czyli liczby $A$ i $B$ nie są jednocześnie równe zeru).

  Każda prosta ma nieskończenie wiele równań ogólnych – pomnożenie (lub podzielenie) obu stron równania przez dowolną liczbę rzeczywistą różną od zera ($k \neq 0$) daje równoważne równanie **tej samej** prostej. Na przykład równania $x - 2y + 3 = 0$ oraz $-3x + 6y - 9 = 0$ opisują dokładnie tę samą prostą.
```

Poniższa tabela porządkuje wszystkie szczególne przypadki równania ogólnego $Ax + By + C = 0$:

| Warunek na współczynniki | Postać równoważna | Położenie prostej w układzie współrzędnych |
| :--- | :--- | :--- |
| $A \neq 0,\; B \neq 0$ | $y = -\frac{A}{B}x - \frac{C}{B}$ | Prosta ukośna o współczynniku kierunkowym $a = -\frac{A}{B}$. |
| $B = 0,\; A \neq 0$ | $x = -\frac{C}{A}$ | Prosta pionowa, równoległa do osi $OY$ (brak postaci kierunkowej). |
| $A = 0,\; B \neq 0$ | $y = -\frac{C}{B}$ | Prosta pozioma, równoległa do osi $OX$ (współczynnik kierunkowy $a = 0$). |
| $C = 0$ | $Ax + By = 0$ | Prosta przechodzi przez początek układu współrzędnych $(0;\; 0)$. |

## Wzajemne położenie dwóch prostych, równoległość i prostopadłość

Zanim zapiszemy ogólne wzory, przetestuj trzy proste na konkretnych liczbach. Weź prostą $k_1: 3x - 4y + 5 = 0$ (po przekształceniu do postaci kierunkowej daje $y = \frac{3}{4}x + \frac{5}{4}$, więc jej współczynnik kierunkowy wynosi $\frac{3}{4}$):

1. Prosta równoległa $k_2: 6x - 8y - 1 = 0$ ma współczynnik kierunkowy $\frac{6}{8}$ (po skróceniu $\frac{3}{4}$). Zauważ, że dla współczynników $A_1 = 3$ i $B_1 = -4$ oraz $A_2 = 6$ i $B_2 = -8$ wyrażenie $A_1 B_2 - A_2 B_1$ przyjmuje wartość $3 \cdot (-8) - 6 \cdot (-4)$, co po obliczeniu $-24 + 24$ daje dokładnie $0$.
2. Prosta prostopadła $k_3: 4x + 3y - 2 = 0$ ma współczynnik kierunkowy $-\frac{4}{3}$ (iloczyn $\frac{3}{4} \cdot \left(-\frac{4}{3}\right)$ daje $-1$). Zauważ, że dla współczynników $A_1 = 3$ i $B_1 = -4$ oraz $A_2 = 4$ i $B_2 = 3$ wyrażenie $A_1 A_2 + B_1 B_2$ przyjmuje wartość $3 \cdot 4 + (-4) \cdot 3$, co po obliczeniu $12 - 12$ daje dokładnie $0$.
3. Sprawdź teraz prostą pionową $x - 3 = 0$ ($A_1 = 1$ oraz $B_1 = 0$) i prostą poziomą $y - 2 = 0$ ($A_2 = 0$ oraz $B_2 = 1$). Wyrażenie $A_1 A_2 + B_1 B_2$ przyjmuje wartość $1 \cdot 0 + 0 \cdot 1$, czyli dokładnie $0$! Nowy warunek działa bezbłędnie również dla prostych pionowych i poziomych.

Wyprowadźmy oba warunki w pełnej ogólności.

```derivation
title: Wyprowadzenie warunków równoległości i prostopadłości w postaci ogólnej
intro: 'Rozważamy dwie proste $k_1: A_1 x + B_1 y + C_1 = 0$ oraz $k_2: A_2 x + B_2 y + C_2 = 0$. Najpierw przyjmujemy $B_1 \neq 0$ oraz $B_2 \neq 0$, aby móc skorzystać ze współczynników kierunkowych $a_1 = -\frac{A_1}{B_1}$ oraz $a_2 = -\frac{A_2}{B_2}$.'
steps:
  - label: Krok 1 – Warunek równoległości w postaci kierunkowej
    text: 'Dwie proste nierównoległe do osi $OY$ są równoległe dokładnie wtedy, gdy ich współczynniki kierunkowe są równe.'
    eq: '-\frac{A_1}{B_1} = -\frac{A_2}{B_2}'
    op: 'Mnożymy obie strony równości przez $-B_1 B_2$ i przenosimy wszystko na lewą stronę'
    why: 'Z założenia $B_1 \neq 0$ oraz $B_2 \neq 0$, więc mnożenie przez $-B_1 B_2$ jest równoważne i usuwa ułamki.'
  - label: Krok 2 – Warunek równoległości w postaci ogólnej
    eq: 'A_1 B_2 - A_2 B_1 = 0'
    note: 'Sprawdzenie dla prostych pionowych ($B_1 = 0$): wtedy $A_1 \neq 0$, więc $A_1 B_2 = 0$ daje dokładnie $B_2 = 0$, czyli druga prosta też jest pionowa (równoległa do pierwszej)!'
    op: 'Zapisujemy teraz warunek prostopadłości $a_1 \cdot a_2 = -1$ dla prostych ukośnych'
    why: 'Przekształcimy znany warunek iloczynu współczynników kierunkowych do postaci bez dzielenia przez $B_1$ i $B_2$.'
  - label: Krok 3 – Warunek prostopadłości w postaci kierunkowej
    eq: '\left(-\frac{A_1}{B_1}\right) \cdot \left(-\frac{A_2}{B_2}\right) = -1'
    op: 'Mnożymy ułamki po lewej stronie (dwa minusy dają plus), mnożymy obie strony przez $B_1 B_2$ i przenosimy wyraz $-B_1 B_2$ na lewą stronę'
    why: 'Po usunięciu mianownika $B_1 B_2 \neq 0$ otrzymujemy równość $A_1 A_2 = -B_1 B_2$, a po przeniesieniu wyrazu $-B_1 B_2$ na lewą stronę dostajemy warunek bez ułamków.'
  - label: Krok 4 – Warunek prostopadłości w postaci ogólnej
    eq: 'A_1 A_2 + B_1 B_2 = 0'
    note: 'Sprawdzenie dla prostej pionowej ($B_1 = 0, A_1 \neq 0$): równanie $A_1 A_2 + 0 \cdot B_2 = 0$ daje $A_2 = 0$, czyli drugą prostą poziomą – dokładnie prostopadłą do pionowej!'
result: 'Dla dowolnych dwóch prostych na płaszczyźnie (łącznie z pionowymi i poziomymi): proste są równoległe dokładnie wtedy, gdy $A_1 B_2 - A_2 B_1 = 0$, oraz prostopadłe dokładnie wtedy, gdy $A_1 A_2 + B_1 B_2 = 0$.'
```

```callout
kind: zapamietaj
title: Wzajemne położenie dwóch prostych w postaci ogólnej
text: |
  Dane są dwie proste $k_1: A_1 x + B_1 y + C_1 = 0$ oraz $k_2: A_2 x + B_2 y + C_2 = 0$:

  1. **Proste przecinają się w dokładnie jednym punkcie** $\iff A_1 B_2 - A_2 B_1 \neq 0$.
     - W szczególności są **prostopadłe** $\iff A_1 A_2 + B_1 B_2 = 0$.
  2. **Proste są równoległe** $\iff A_1 B_2 - A_2 B_1 = 0$ (czyli istnieje liczba $k \neq 0$ taka, że $A_2 = k A_1$ oraz $B_2 = k B_1$). Wśród prostych równoległych rozróżniamy dwa przypadki:
     - **proste się pokrywają** (nieskończenie wiele punktów wspólnych), gdy ta sama liczba $k$ spełnia również równość $C_2 = k C_1$;
     - **proste są równoległe i rozłączne** ($0$ punktów wspólnych), gdy $C_2 \neq k C_1$.
```

```callout
kind: wskazowka
title: Błyskawiczny przepis na prostą równoległą i prostopadłą
text: |
  Aby nie przechodzić za każdym razem przez postać kierunkową i ułamki, zapamiętaj dwa szablony dla danej prostej $k: Ax + By + C = 0$:

  - każda prosta **równoległa** do prostej $k$ ma postać **$Ax + By + C_1 = 0$** (przepisujesz współczynniki $A$ i $B$ bez zmian, a liczbę $C_1$ wyznaczasz z punktu);
  - każda prosta **prostopadła** do prostej $k$ ma postać **$Bx - Ay + C_2 = 0$** (zamieniasz miejscami współczynniki $A$ i $B$ oraz zmieniasz znak przy jednym z nich – warunek $A \cdot B + B \cdot (-A) = 0$ jest wtedy spełniony automatycznie!).
```

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Prosta równoległa i prostopadła przez punkt P'
caption: 'Prosta k: 3x − 4y + 7 = 0 i punkt P (przeciągnij go po kratkach). Przełączniki dorysowują prostą l ∥ k i m ⟂ k przez P; ich równania liczy scena.'
height: 470
params: { tryb: punkt, A: 3, B: -4, C: 7, xmin: -5, xmax: 7, ymin: -5, ymax: 6 }
controls:
  - { id: px, label: 'P: pierwsza współrzędna', type: slider, min: -5, max: 7, step: 1, value: 2 }
  - { id: py, label: 'P: druga współrzędna', type: slider, min: -5, max: 6, step: 1, value: -1 }
  - { id: rownolegla, label: 'Prosta równoległa l', type: toggle, value: false }
  - { id: prostopadla, label: 'Prosta prostopadła m', type: toggle, value: false }
steps:
  - title: Prosta k i punkt P
    text: 'Niebieska prosta to $k: 3x - 4y + 7 = 0$, a $P = (2, -1)$ leży poza nią. Szukamy prostych przez $P$: równoległej i prostopadłej do $k$.'
    state: { px: 2, py: -1, rownolegla: false, prostopadla: false }
  - title: Równoległa – te same A i B
    text: 'Prosta $l$ ma te same współczynniki $A = 3$, $B = -4$, zmienia się tylko $C$. Punkt $P$ daje $3 \cdot 2 - 4 \cdot (-1) + C = 0$, czyli $C = -10$.'
    focus: rownolegla
    state: { px: 2, py: -1, rownolegla: true, prostopadla: false }
  - title: Prostopadła – zamiana i zmiana znaku
    text: 'Prosta $m$ ma współczynniki $(4, 3)$: zamieniamy $A$ z $B$ i zmieniamy jeden znak. Wtedy $A_1 A_2 + B_1 B_2 = 3 \cdot 4 + (-4) \cdot 3 = 0$. Przez $P$: $m: 4x + 3y - 5 = 0$.'
    focus: prostopadla
    state: { px: 2, py: -1, rownolegla: false, prostopadla: true }
  - title: Twoja kolej
    text: 'Przeciągnij $P$ w inne miejsce. Współczynniki $A$ i $B$ prostych $l$ i $m$ się nie zmieniają – zmienia się tylko wyraz wolny.'
    state: { px: -2, py: 3, rownolegla: true, prostopadla: true }
parts:
  - id: prosta
    name: 'Prosta k: 3x − 4y + 7 = 0'
    text: 'Każda prosta, także pionowa, ma równanie $Ax + By + C = 0$ z $A^2 + B^2 > 0$.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go – równania prostych $l$ i $m$ liczą się na nowo.'
  - id: rownolegla
    name: Prosta równoległa l
    text: 'Te same $A$ i $B$ co w $k$: $A_1 B_2 - A_2 B_1 = 0$.'
  - id: prostopadla
    name: Prosta prostopadła m
    text: 'Współczynniki $(B, -A)$: $A_1 A_2 + B_1 B_2 = 0$. Przecina $k$ w rzucie punktu $P$.'
  - id: odleglosc
    name: Odcinek PP′
    text: 'Leży na prostej prostopadłej $m$ – to najkrótsza droga z $P$ do $k$.'
  - id: rzut
    name: Rzut P′
    text: 'Punkt prostej $k$ najbliższy punktowi $P$.'
```

Przetestuj ten błyskawiczny przepis na konkretnym przykładzie.

```derivation
title: 'Przykład 1: Prosta równoległa i prosta prostopadła przez zadany punkt'
intro: 'Dana jest prosta $k: 3x - 4y + 7 = 0$ oraz punkt $P = (2;\; -1)$. Wyznacz równanie ogólne prostej $l$ równoległej do $k$ oraz prostej $m$ prostopadłej do $k$, jeśli obie przechodzą przez punkt $P$.'
steps:
  - label: Krok 1 – Szablon prostej równoległej l
    text: 'Przepisujemy współczynniki $A = 3$ oraz $B = -4$ bez zmian i wprowadzamy nieznany wyraz wolny $C_1$.'
    eq: 'l:\quad 3x - 4y + C_1 = 0'
    op: 'Podstawiamy współrzędne punktu $P = (2;\; -1)$ w miejsce $x$ oraz $y$'
    why: 'Punkt $P$ należy do prostej $l$ wtedy i tylko wtedy, gdy jego współrzędne spełniają równanie tej prostej.'
  - label: Krok 2 – Wyznaczenie wyrazu wolnego prostej l
    eq: '3 \cdot 2 - 4 \cdot (-1) + C_1 = 0'
    op: 'Obliczamy sumę $6 + 4$ i przenosimy wynik na prawą stronę'
    why: 'Otrzymujemy $10 + C_1 = 0$, skąd natychmiast wyznaczamy $C_1 = -10$.'
  - label: Krok 3 – Gotowe równanie prostej równoległej l
    eq: 'l:\quad 3x - 4y - 10 = 0'
    op: 'Budujemy szablon prostej prostopadłej $m$: zamieniamy miejscami współczynniki $(3, -4)$ i zmieniamy znak przy $-4$, otrzymując $(4, 3)$'
    why: 'Iloczyn $3 \cdot 4$ wynosi $12$, a iloczyn $(-4) \cdot 3$ wynosi $-12$, więc warunek prostopadłości $A_1 A_2 + B_1 B_2 = 0$ jest spełniony dla każdej prostej postaci $4x + 3y + C_2 = 0$.'
  - label: Krok 4 – Szablon prostej prostopadłej m i podstawienie punktu P
    eq: '4 \cdot 2 + 3 \cdot (-1) + C_2 = 0'
    op: 'Obliczamy różnicę $8 - 3$ i przenosimy ją na prawą stronę'
    why: 'Równanie $5 + C_2 = 0$ daje jedyną wartość $C_2 = -5$.'
  - label: Krok 5 – Gotowe równanie prostej prostopadłej m
    eq: 'm:\quad 4x + 3y - 5 = 0'
    note: 'Sprawdzenie dla punktu $P = (2;\; -1)$: w prostej $l$ dostajemy $6 + 4 - 10 = 0$, a w prostej $m$ dostajemy $8 - 3 - 5 = 0$.'
result: 'Szukana prosta równoległa ma równanie $l: 3x - 4y - 10 = 0$, a prosta prostopadła ma równanie $m: 4x + 3y - 5 = 0$.'
```

```match
title: Rozpoznaj wzajemne położenie każdej pary prostych
pairs:
  - { left: '$2x - 3y + 1 = 0$ oraz $6x - 9y + 3 = 0$', right: 'Proste się pokrywają (drugie równanie to pierwsze pomnożone przez $3$)' }
  - { left: '$2x - 3y + 1 = 0$ oraz $4x - 6y - 5 = 0$', right: 'Proste równoległe i rozłączne ($A_1 B_2 - A_2 B_1 = 0$, inne przesunięcie)' }
  - { left: '$2x - 3y + 1 = 0$ oraz $3x + 2y - 7 = 0$', right: 'Proste prostopadłe ($2 \cdot 3 + (-3) \cdot 2 = 0$)' }
  - { left: '$2x - 3y + 1 = 0$ oraz $2x + 3y + 1 = 0$', right: 'Proste przecinają się pod kątem różnym od prostego' }
```

## Odległość punktu od prostej – skąd bierze się słynny wzór?

Odległością punktu $P = (x_0;\; y_0)$ od prostej $k$ nazywamy długość **najkrótszego** odcinka łączącego punkt $P$ z prostą $k$, czyli długość odcinka $PP'$ prostopadłego do prostej $k$ (gdzie $P'$ jest rzutem prostokątnym punktu $P$ na prostą $k$).

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Odległość punktu od prostej'
caption: 'Odcinek PP′ jest prostopadły do k. Przełącznik „Trójkąt PMN” pokazuje trójkąt z wyprowadzenia: PM poziomo, PN pionowo do prostej k. Punkt P przeciągasz po kratkach.'
height: 480
params: { tryb: punkt, xmin: -5, xmax: 7, ymin: -5, ymax: 6 }
controls:
  - { id: px, label: 'P: pierwsza współrzędna', type: slider, min: -5, max: 7, step: 1, value: 2 }
  - { id: py, label: 'P: druga współrzędna', type: slider, min: -5, max: 6, step: 1, value: -1 }
  - { id: trojkat, label: 'Trójkąt PMN', type: toggle, value: false }
steps:
  - title: Najkrótsza droga do prostej
    text: 'Z $P = (2, -1)$ do prostej $k: 3x - 4y + 7 = 0$ prowadzi wiele odcinków. Najkrótszy jest prostopadły – $PP^{\prime}$. Jego długość to odległość $d(P, k)$.'
    focus: odleglosc
    state: { A: 3, B: -4, C: 7, px: 2, py: -1, trojkat: false }
  - title: Trójkąt z kratki
    text: 'Z $P$ idziemy poziomo do $k$ (punkt $M$) i pionowo do $k$ (punkt $N$). Obie przyprostokątne mają w liczniku tę samą liczbę $L = \lvert 3 \cdot 2 - 4 \cdot (-1) + 7 \rvert = 17$: $\lvert PM \rvert = \frac{17}{3}$, $\lvert PN \rvert = \frac{17}{4}$.'
    focus: trojkat
    state: { A: 3, B: -4, C: 7, px: 2, py: -1, trojkat: true }
  - title: Pole liczone dwa razy
    text: '$\lvert PM \rvert \cdot \lvert PN \rvert = \lvert MN \rvert \cdot d$, a $\lvert MN \rvert = \frac{85}{12}$. Stąd $d = \frac{17}{5}$ – dokładnie $\frac{L}{\sqrt{A^2 + B^2}} = \frac{17}{\sqrt{25}}$.'
    state: { A: 3, B: -4, C: 7, px: 2, py: -1, trojkat: true }
  - title: Punkt na prostej
    text: 'Dla $P = (-1, 1)$ licznik daje $\lvert -3 - 4 + 7 \rvert = 0$, więc $d = 0$ – punkt leży na prostej $k$.'
    state: { A: 3, B: -4, C: 7, px: -1, py: 1, trojkat: false }
  - title: Prosta pionowa
    text: 'Dla $k: x - 3 = 0$ ($A = 1$, $B = 0$) i $P = (-1, 2)$ wzór daje $\frac{\lvert -1 - 3 \rvert}{\sqrt{1}} = 4$ – zwykłą odległość w poziomie. Punktu $N$ tu nie ma, bo pionowa droga z $P$ nigdy nie trafi w $k$.'
    state: { A: 1, B: 0, C: -3, px: -1, py: 2, trojkat: true }
  - title: Twoja kolej
    text: 'Wróć do $k: 3x - 4y + 7 = 0$ i przeciągaj $P$. Policz w pamięci $d$ dla $P = (5, -2)$, zanim go tam postawisz.'
    state: { A: 3, B: -4, C: 7, px: 2, py: -1, trojkat: false }
parts:
  - id: prosta
    name: Prosta k
    text: 'Zapisana w postaci ogólnej $Ax + By + C = 0$ – tylko wtedy wolno użyć wzoru na odległość.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go po kratkach – $d$ liczy się na nowo.'
  - id: odleglosc
    name: Odległość d(P, k)
    text: 'Długość odcinka $PP^{\prime}$ prostopadłego do $k$: $\frac{\lvert A x_0 + B y_0 + C \rvert}{\sqrt{A^2 + B^2}}$.'
  - id: rzut
    name: Rzut P′
    text: 'Punkt prostej $k$ najbliższy $P$ – stopa prostopadłej.'
  - id: trojkat
    name: Trójkąt PMN
    text: 'Przyprostokątne $\frac{L}{\lvert A \rvert}$ i $\frac{L}{\lvert B \rvert}$, przeciwprostokątna $MN$ leży na $k$, a $d$ to wysokość na $MN$.'
```

Bez osobnego wzoru wyznaczenie odległości punktu $P$ od prostej $k$ wymagałoby trzech żmudnych etapów: wyznaczenia równania prostej prostopadłej przechodzącej przez $P$, rozwiązania układu dwóch równań w celu znalezienia punktu $P'$, a wreszcie obliczenia długości odcinka $\lvert PP' \rvert$. Zobacz, jak elegancko możemy skrócić te trzy etapy do jednego wzoru, wykorzystując zwykły trójkąt prostokątny o przyprostokątnych równoległych do osi układu współrzędnych!

```derivation
title: Wyprowadzenie wzoru na odległość punktu od prostej (metoda pola trójkąta)
intro: 'Dany jest punkt $P = (x_0;\; y_0)$ nieleżący na prostej ukośnej $k: Ax + By + C = 0$ (zakładamy najpierw $A \neq 0$ oraz $B \neq 0$). Przez punkt $P$ prowadzimy prostą poziomą $y = y_0$ przecinającą $k$ w punkcie $M = (x_M;\; y_0)$ oraz prostą pionową $x = x_0$ przecinającą $k$ w punkcie $N = (x_0;\; y_N)$. Trójkąt $\triangle PMN$ jest prostokątny przy wierzchołku $P$, a szukana odległość $d = d(P, k)$ jest wysokością tego trójkąta opuszczoną na przeciwprostokątną $MN$.'
steps:
  - label: Krok 1 – Wyznaczenie długości przyprostokątnej poziomej PM
    text: 'Punkt $M = (x_M;\; y_0)$ leży na prostej $k$, więc $A x_M + B y_0 + C = 0$, skąd $x_M = -\frac{B y_0 + C}{A}$. Podstawiamy tę wartość do długości $\lvert PM \rvert = \lvert x_0 - x_M \rvert$ i sprowadzamy wyrażenie $x_0 + \frac{B y_0 + C}{A}$ do wspólnego mianownika $A$.'
    eq: '\lvert PM \rvert = \frac{\lvert A x_0 + B y_0 + C \rvert}{\lvert A \rvert}'
    op: 'Analogicznie wyznaczamy długość przyprostokątnej pionowej $\lvert PN \rvert = \lvert y_0 - y_N \rvert$'
    why: 'Punkt $N = (x_0;\; y_N)$ leży na prostej $k$, więc $A x_0 + B y_N + C = 0$, czyli $y_N = -\frac{A x_0 + C}{B}$. Po sprowadzeniu do wspólnego mianownika $B$ w liczniku pojawia się dokładnie ta sama liczba $L = \lvert A x_0 + B y_0 + C \rvert$!'
  - label: Krok 2 – Długość przyprostokątnej pionowej PN
    text: 'Ponieważ punkt $P$ nie leży na prostej $k$, liczba $L = \lvert A x_0 + B y_0 + C \rvert$ jest ściśle dodatnia ($L > 0$, więc w dalszych krokach możemy przez nią dzielić). Wtedy $\lvert PM \rvert = \frac{L}{\lvert A \rvert}$, a druga przyprostokątna ma długość:'
    eq: '\lvert PN \rvert = \frac{L}{\lvert B \rvert}'
    op: 'Obliczamy długość przeciwprostokątnej $\lvert MN \rvert$ z twierdzenia Pitagorasa dla trójkąta $\triangle PMN$'
    why: 'Aby wyznaczyć wysokość $d$ opuszczoną na przeciwprostokątną $MN$, musimy znać długości obu przyprostokątnych oraz samej przeciwprostokątnej.'
  - label: Krok 3 – Długość przeciwprostokątnej MN
    eq: '\lvert MN \rvert = \sqrt{\frac{L^2}{A^2} + \frac{L^2}{B^2}}'
    op: 'Sprowadzamy ułamki pod pierwiastkiem do wspólnego mianownika $A^2 B^2$ i wyłączamy dodatni czynnik $\frac{L}{\lvert A \rvert \cdot \lvert B \rvert}$ przed pierwiastek'
    why: 'Wyrażenie $L^2$ występuje w obu składnikach, a pierwiastki $\sqrt{L^2} = L$ oraz $\sqrt{A^2 B^2} = \lvert A \rvert \cdot \lvert B \rvert$ upraszczają zapis.'
  - label: Krok 4 – Uproszczona postać przeciwprostokątnej
    eq: '\lvert MN \rvert = \frac{L \sqrt{A^2 + B^2}}{\lvert A \rvert \cdot \lvert B \rvert}'
    op: 'Porównujemy dwa sposoby obliczenia podwojonego pola trójkąta prostokątnego $\triangle PMN$: $\lvert MN \rvert \cdot d = \lvert PM \rvert \cdot \lvert PN \rvert$'
    why: 'Pole trójkąta prostokątnego można policzyć jako połowę iloczynu przyprostokątnych albo jako połowę iloczynu przeciwprostokątnej i opuszczonej na nią wysokości $d$.'
  - label: Krok 5 – Wyznaczenie wysokości d ze wzoru na pole
    eq: 'd = \frac{\frac{L}{\lvert A \rvert} \cdot \frac{L}{\lvert B \rvert}}{\frac{L \sqrt{A^2 + B^2}}{\lvert A \rvert \cdot \lvert B \rvert}}'
    op: 'Skracamy wspólne dodatnie czynniki $L$ oraz $\frac{1}{\lvert A \rvert \cdot \lvert B \rvert}$ w liczniku i mianowniku, a potem wracamy do zapisu $L = \lvert A x_0 + B y_0 + C \rvert$'
    why: 'Zarówno $\lvert A \rvert \cdot \lvert B \rvert$, jak i jedno $L$ skracają się całkowicie, pozostawiając niezwykle zwięzły wzór końcowy.'
  - label: Krok 6 – Gotowy wzór na odległość punktu od prostej
    eq: 'd(P, k) = \frac{\lvert A x_0 + B y_0 + C \rvert}{\sqrt{A^2 + B^2}}'
    note: 'Gdy $P \in k$, licznik daje $0$, więc $d = 0$. Dla prostej pionowej ($B = 0$) wzór redukuje się do $\lvert x_0 - (-\frac{C}{A}) \rvert$, a dla poziomej ($A = 0$) do $\lvert y_0 - (-\frac{C}{B}) \rvert$ – wzór działa więc w absolutnie każdym przypadku!'
result: 'Odległość dowolnego punktu $P = (x_0;\; y_0)$ od dowolnej prostej $k: Ax + By + C = 0$ wyraża się wzorem $d(P, k) = \frac{\lvert A x_0 + B y_0 + C \rvert}{\sqrt{A^2 + B^2}}$.'
```

```callout
kind: definicja
title: Odległość punktu od prostej oraz odległość dwóch prostych równoległych
text: |
  Odległość punktu $P = (x_0;\; y_0)$ od prostej $k: Ax + By + C = 0$ wynosi:

  $$
  d(P, k) = \frac{\lvert A x_0 + B y_0 + C \rvert}{\sqrt{A^2 + B^2}}
  $$

  **Wniosek dla dwóch prostych równoległych:** jeżeli dwie proste równoległe zapisano z **takimi samymi** współczynnikami $A$ oraz $B$:

  $$
  \begin{gathered}
  k_1:\; Ax + By + C_1 = 0 \\
  k_2:\; Ax + By + C_2 = 0
  \end{gathered}
  $$

  to dla dowolnego punktu $P = (x_0;\; y_0) \in k_1$ zachodzi $A x_0 + B y_0 = -C_1$. Podstawiając tę równość do wzoru na odległość punktu $P$ od prostej $k_2$, otrzymujemy wzór na odległość między prostymi równoległymi:

  $$
  d(k_1, k_2) = \frac{\lvert C_2 - C_1 \rvert}{\sqrt{A^2 + B^2}}
  $$
```

```callout
kind: uwaga
title: Dwie najczęstsze pułapki we wzorze na odległość
text: |
  1. **Najpierw przenieś wszystkie wyrazy na jedną stronę równania!** Jeśli prosta jest podana jako $y = 2x + 3$, przed użyciem wzoru zapisz ją z zerem po jednej stronie: $2x - y + 3 = 0$ (wtedy $A = 2$, $B = -1$, $C = 3$). Bez przeniesienia łatwo pomylić znak współczynnika $B$.
  2. **Wyrównaj współczynniki $A$ i $B$ dla dwóch prostych równoległych!** Jeśli masz proste $3x - 4y + 5 = 0$ oraz $6x - 8y - 2 = 0$, NIE wolno od razu odejmować liczb $5$ i $-2$. Najpierw podziel drugie równanie przez $2$, otrzymując $3x - 4y - 1 = 0$, i dopiero wtedy licz $\frac{\lvert 5 - (-1) \rvert}{\sqrt{3^2 + (-4)^2}}$.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Wysokość i pole trójkąta w układzie współrzędnych
prompt: 'Dane są wierzchołki trójkąta: $A = (-1;\; 2)$, $B = (3;\; 5)$ oraz $C = (5;\; 0)$. Wyznacz równanie ogólne prostej $AB$, oblicz długość wysokości trójkąta $\triangle ABC$ opuszczonej z wierzchołka $C$, a następnie oblicz pole tego trójkąta.'
hint: 'Najpierw znajdź współczynnik kierunkowy prostej $AB$ i przekształć jej równanie do postaci $Ax + By + C = 0$ bez ułamków. Wysokość $h_C$ to dokładnie odległość punktu $C$ od prostej $AB$.'
steps:
  - label: Krok 1 – Wyznaczenie równania ogólnego prostej AB
    text: 'Obliczamy współczynnik kierunkowy prostej przechodzącej przez $A = (-1;\; 2)$ oraz $B = (3;\; 5)$: iloraz $\frac{5 - 2}{3 - (-1)}$ daje $a = \frac{3}{4}$. Zapisujemy równanie prostej przechodzącej przez punkt $A$.'
    eq: 'y - 2 = \frac{3}{4}(x + 1)'
    op: 'Mnożymy obie strony przez $4$ i przenosimy wszystkie wyrazy na prawą stronę'
    why: 'Pozbywamy się ułamka i doprowadzamy równanie do postaci ogólnej $Ax + By + C = 0$, wymaganej przez wzór na odległość.'
  - label: Krok 2 – Postać ogólna prostej AB
    eq: '3x - 4y + 11 = 0'
    note: 'Sprawdzenie: dla $A = (-1;\; 2)$ mamy $-3 - 8 + 11 = 0$, a dla $B = (3;\; 5)$ mamy $9 - 20 + 11 = 0$.'
    op: 'Obliczamy wysokość $h_C$ jako odległość punktu $C = (5;\; 0)$ od prostej $3x - 4y + 11 = 0$'
    why: 'Wysokość trójkąta opuszczona z wierzchołka $C$ na prostą $AB$ jest najkrótszym odcinkiem łączącym punkt $C$ z prostą $AB$.'
  - label: Krok 3 – Obliczenie wysokości h_C
    eq: 'h_C = \frac{\lvert 3 \cdot 5 - 4 \cdot 0 + 11 \rvert}{\sqrt{3^2 + (-4)^2}}'
    op: 'Obliczamy wartość w liczniku ($\lvert 26 \rvert = 26$) i pierwiastek w mianowniku ($\sqrt{9 + 16} = 5$)'
    why: 'Otrzymujemy dokładną długość wysokości opuszczonej na bok $AB$.'
  - label: Krok 4 – Długość wysokości i długość podstawy AB
    text: 'Wysokość wynosi $h_C = \frac{26}{5}$. Obliczamy teraz długość podstawy $\lvert AB \rvert$ ze wzoru na odległość dwóch punktów.'
    eq: '\lvert AB \rvert = \sqrt{\bigl(3 - (-1)\bigr)^2 + (5 - 2)^2}'
    note: 'Pod pierwiastkiem otrzymujemy $16 + 9$, czyli $\sqrt{25}$, skąd $\lvert AB \rvert = 5$.'
    op: 'Podstawiamy długość podstawy $\lvert AB \rvert = 5$ oraz wysokość $h_C = \frac{26}{5}$ do wzoru na pole trójkąta'
    why: 'Czynnik $5$ skróci się od razu z mianownikiem wysokości.'
  - label: Krok 5 – Obliczenie pola trójkąta
    eq: 'P_{\triangle ABC} = \frac{1}{2} \cdot 5 \cdot \frac{26}{5}'
    note: 'Po skróceniu piątek i podzieleniu $26$ przez $2$ otrzymujemy $P_{\triangle ABC} = 13$.'
result: 'Prosta $AB$ ma równanie ogólne $3x - 4y + 11 = 0$, wysokość opuszczona z wierzchołka $C$ wynosi $h_C = \frac{26}{5}$ (czyli $5{,}2$), a pole trójkąta $\triangle ABC$ wynosi $13$.'
```

```reveal
title: Zadanie 2 – Wzajemne położenie prostych z parametrem
prompt: 'Dane są dwie proste o równaniach ogólnych $k: (m - 1)x + 2y - 4 = 0$ oraz $l: 3x + (m + 4)y + 2 = 0$. Wyznacz wszystkie wartości parametru $m$, dla których proste $k$ i $l$ są: a) prostopadłe, b) równoległe (rozstrzygnij w każdym przypadku, czy proste są rozłączne, czy się pokrywają).'
hint: 'Odczytaj $A_1 = m - 1$, $B_1 = 2$, $A_2 = 3$, $B_2 = m + 4$. W podpunkcie a) rozwiąż $A_1 A_2 + B_1 B_2 = 0$, a w podpunkcie b) rozwiąż $A_1 B_2 - A_2 B_1 = 0$ i podstaw każde znalezione $m$ z powrotem do obu równań.'
steps:
  - label: Krok 1 – Kontrola poprawności równań i warunek prostopadłości
    text: 'W prostej $k$ współczynnik przy $y$ wynosi $2 \neq 0$, a w prostej $l$ współczynnik przy $x$ wynosi $3 \neq 0$, więc dla każdego $m \in \mathbb{R}$ oba równania opisują poprawne proste. Zapisujemy warunek prostopadłości $A_1 A_2 + B_1 B_2 = 0$.'
    eq: '(m - 1) \cdot 3 + 2 \cdot (m + 4) = 0'
    op: 'Wymnażamy nawiasy, redukujemy wyrazy podobne i wyznaczamy $m$'
    why: 'Otrzymujemy równanie liniowe $3m - 3 + 2m + 8 = 0$, czyli $5m + 5 = 0$.'
  - label: Krok 2 – Rozwiązanie podpunktu a)
    eq: 'm = -1'
    note: 'Dla $m = -1$ mamy $k: -2x + 2y - 4 = 0$ (współczynnik kierunkowy $1$) oraz $l: 3x + 3y + 2 = 0$ (współczynnik kierunkowy $-1$): proste są prostopadłe.'
    op: 'Przechodzimy do podpunktu b) i zapisujemy warunek równoległości $A_1 B_2 - A_2 B_1 = 0$'
    why: 'Równość $A_1 B_2 - A_2 B_1 = 0$ wyłapuje wszystkie wartości parametru $m$, dla których proste są równoległe (zarówno rozłączne, jak i pokrywające się).'
  - label: Krok 3 – Warunek równoległości
    eq: '(m - 1)(m + 4) - 3 \cdot 2 = 0'
    op: 'Wymnażamy nawiasy i redukujemy wyrazy wolne'
    why: 'Otrzymujemy równanie kwadratowe $m^2 + 3m - 4 - 6 = 0$, które łatwo rozłożymy na czynniki.'
  - label: Krok 4 – Rozkład trójmianu kwadratowego
    eq: '(m + 5)(m - 2) = 0'
    note: 'Dostajemy dwa rozwiązania: $m = -5$ oraz $m = 2$.'
    op: 'Podstawiamy kolejno $m = -5$ oraz $m = 2$ do obu równań, aby odróżnić proste pokrywające się od rozłącznych'
    why: 'Sam warunek $A_1 B_2 - A_2 B_1 = 0$ nie używa wyrazów wolnych $C_1$ i $C_2$, więc dopiero porównanie pełnych równań rozstrzyga o liczbie punktów wspólnych.'
  - label: Krok 5 – Weryfikacja dla m = -5 oraz m = 2
    text: 'Dla $m = -5$: prosta $k$ ma równanie $-6x + 2y - 4 = 0$ (po podzieleniu przez $-2$ daje $3x - y + 2 = 0$), a prosta $l$ ma identyczne równanie $3x - y + 2 = 0$ – proste się **pokrywają**. Dla $m = 2$: prosta $k$ ma równanie $x + 2y - 4 = 0$ (po pomnożeniu przez $3$ daje $3x + 6y - 12 = 0$), natomiast prosta $l$ ma równanie $3x + 6y + 2 = 0$ – wyrazy wolne się różnią ($-12 \neq 2$), więc proste są **równoległe i rozłączne**.'
    eq: '\begin{gathered} m = -5 \text{ (proste się pokrywają)} \\ m = 2 \text{ (proste są równoległe i rozłączne)} \end{gathered}'
result: 'Proste $k$ i $l$ są prostopadłe dla $m = -1$, pokrywają się dla $m = -5$, a są równoległe i rozłączne dla $m = 2$.'
```

```reveal
title: Zadanie 3 – Odległość między prostymi równoległymi i szukanie prostej w zadanej odległości
prompt: 'Dane są dwie proste równoległe $k_1: 5x - 12y + 7 = 0$ oraz $k_2: 10x - 24y - 12 = 0$. Oblicz odległość między prostymi $k_1$ i $k_2$, a następnie wyznacz równania obu prostych równoległych do prostej $k_1$ i oddalonych od niej o $2$.'
hint: 'Zanim użyjesz wzoru na odległość dwóch prostych równoległych, podziel równanie prostej $k_2$ przez $2$, aby współczynniki przy $x$ i $y$ w obu prostych były identyczne. W drugiej części pamiętaj, że równanie z wartością bezwzględną $\lvert C - 7 \rvert = 26$ daje dwa rozwiązania (po jednej prostej z każdej strony prostej $k_1$).'
steps:
  - label: Krok 1 – Wyrównanie współczynników A i B obu prostych
    text: 'Dzielimy obie strony równania prostej $k_2: 10x - 24y - 12 = 0$ przez $2$, aby uzyskać te same współczynniki $A = 5$ i $B = -12$, co w prostej $k_1$.'
    eq: 'k_2:\quad 5x - 12y - 6 = 0'
    op: 'Podstawiamy $A = 5$, $B = -12$, $C_1 = 7$ oraz $C_2 = -6$ do wzoru na odległość dwóch prostych równoległych'
    why: 'Dopiero po wyrównaniu pary $(A, B)$ różnica wyrazów wolnych $\lvert C_1 - C_2 \rvert$ odpowiada rzeczywistej odległości przeskalowanej przez $\sqrt{A^2 + B^2}$.'
  - label: Krok 2 – Obliczenie odległości między prostymi
    eq: 'd(k_1, k_2) = \frac{\lvert 7 - (-6) \rvert}{\sqrt{5^2 + (-12)^2}}'
    op: 'Obliczamy licznik ($\lvert 13 \rvert = 13$) oraz mianownik ($\sqrt{25 + 144}$, czyli $\sqrt{169}$, co daje $13$)'
    why: 'Trójka pitagorejska $(5, 12, 13)$ daje natychmiast dokładną wartość całkowitą $d(k_1, k_2) = 1$.'
  - label: Krok 3 – Ułożenie warunku na proste oddalone od k_1 o 2
    text: 'Odległość między prostymi $k_1$ i $k_2$ wynosi $1$. Każda prosta $m$ równoległa do $k_1$ ma postać $5x - 12y + C = 0$. Z warunku $d(m, k_1) = 2$ zapisujemy równanie z wartością bezwzględną.'
    eq: '\frac{\lvert C - 7 \rvert}{13} = 2'
    op: 'Mnożymy obie strony równania przez $13$'
    why: 'Izolujemy wyrażenie pod wartością bezwzględną po lewej stronie.'
  - label: Krok 4 – Rozwiązanie równania z wartością bezwzględną
    eq: '\lvert C - 7 \rvert = 26'
    op: 'Rozbijamy równanie na dwa przypadki: $C - 7 = 26$ oraz $C - 7 = -26$'
    why: 'Na płaszczyźnie istnieją dokładnie dwie proste równoległe do $k_1$ i leżące w odległości $2$ – po jednej z każdej strony prostej $k_1$.'
  - label: Krok 5 – Wyznaczenie obu wartości C
    eq: 'C = 33 \qquad \text{lub} \qquad C = -19'
result: 'Odległość między prostymi $k_1$ i $k_2$ wynosi $1$. Proste równoległe do $k_1$ w odległości $2$ mają równania $5x - 12y + 33 = 0$ oraz $5x - 12y - 19 = 0$.'
```

## Sprawdź się

```quiz
title: Równanie ogólne prostej i odległość – sprawdzian zrozumienia
questions:
  - question: 'Która z poniższych prostych jest prostopadła do prostej $k: 2x - 5y + 1 = 0$?'
    options:
      - text: '$2x + 5y - 3 = 0$'
        feedback: 'Sprawdź warunek prostopadłości $A_1 A_2 + B_1 B_2 = 0$: tutaj $2 \cdot 2 + (-5) \cdot 5 = -21 \neq 0$.'
      - text: '$5x - 2y + 4 = 0$'
        feedback: 'Zamieniono liczby $2$ i $5$ miejscami, ale zapomniano zmienić znak przy jednej z nich: $2 \cdot 5 + (-5) \cdot (-2) = 20 \neq 0$.'
      - text: '$5x + 2y - 9 = 0$'
        correct: true
      - text: '$4x - 10y + 7 = 0$'
        feedback: 'Ta prosta ma współczynniki proporcjonalne do $k$, więc jest do niej równoległa, a nie prostopadła.'
    explanation: |
      Dla prostej $k$ mamy $A_1 = 2$ oraz $B_1 = -5$. Sprawdzamy warunek prostopadłości $A_1 A_2 + B_1 B_2 = 0$ dla prostej $5x + 2y - 9 = 0$:

      $$
      2 \cdot 5 + (-5) \cdot 2 = 10 - 10
      $$

      $$
      10 - 10 = 0
      $$

      Warunek prostopadłości jest spełniony.
  - question: 'Ile wynosi odległość punktu $P = (1;\; -2)$ od prostej $k: 3x + 4y - 5 = 0$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$-2$'
        feedback: 'Odległość jest zawsze liczbą nieujemną – w liczniku wzoru stoi wartość bezwzględna $\lvert -10 \rvert = 10$.'
      - text: '$\frac{2}{5}$'
        feedback: 'Zapomniano o pierwiastku w mianowniku wzoru: mianownik wynosi $\sqrt{3^2 + 4^2} = 5$, a nie $3^2 + 4^2 = 25$ (stąd wzięło się błędne $\frac{10}{25} = \frac{2}{5}$).'
      - text: '$10$'
        feedback: 'Zapomniano podzielić wynik przez mianownik $\sqrt{3^2 + 4^2} = 5$.'
    explanation: |
      Podstawiamy współrzędne punktu $P = (1;\; -2)$ oraz współczynniki $A = 3$, $B = 4$, $C = -5$ do wzoru na odległość punktu od prostej:

      $$
      d(P, k) = \frac{\lvert 3 \cdot 1 + 4 \cdot (-2) - 5 \rvert}{\sqrt{3^2 + 4^2}}
      $$

      $$
      d(P, k) = \frac{\lvert -10 \rvert}{5}
      $$

      $$
      d(P, k) = 2
      $$
  - question: 'Jakie jest wzajemne położenie prostych $k_1: 2x - 3y + 4 = 0$ oraz $k_2: -4x + 6y - 8 = 0$?'
    options:
      - text: 'Są prostopadłe.'
        feedback: 'Wyrażenie $A_1 A_2 + B_1 B_2$ daje tutaj $2 \cdot (-4) + (-3) \cdot 6$, czyli $-26 \neq 0$, więc proste nie są prostopadłe.'
      - text: 'Przecinają się w jednym punkcie pod kątem ostrym.'
        feedback: 'Wyrażenie $A_1 B_2 - A_2 B_1$ daje tutaj $2 \cdot 6 - (-4) \cdot (-3)$, czyli $0$, więc proste nie przecinają się w jednym punkcie.'
      - text: 'Są równoległe i rozłączne.'
        feedback: 'Porównaj również wyrazy wolne po pomnożeniu pierwszego równania przez $-2$: dostajesz dokładnie $-8$!'
      - text: 'Pokrywają się (mają nieskończenie wiele punktów wspólnych).'
        correct: true
    explanation: |
      Mnożymy obie strony równania prostej $k_1$ przez $-2$:

      $$
      -2 \cdot (2x - 3y + 4) = 0
      $$

      $$
      -4x + 6y - 8 = 0
      $$

      Otrzymujemy równanie identyczne z równaniem prostej $k_2$, co oznacza, że obie proste pokrywają się.
  - question: 'Ile wynosi odległość między prostymi równoległymi $k_1: x - y + 2 = 0$ oraz $k_2: 2x - 2y - 8 = 0$?'
    options:
      - text: '$5\sqrt{2}$'
        feedback: 'Przed odjęciem wyrazów wolnych trzeba wyrównać współczynniki przy $x$ i $y$ w obu równaniach (podzielić drugie równanie przez $2$).'
      - text: '$3\sqrt{2}$'
        correct: true
      - text: '$\sqrt{2}$'
        feedback: 'Uważaj na znak wyrazu wolnego w równaniu $x - y - 4 = 0$: różnica $\lvert 2 - (-4) \rvert$ wynosi $6$, a nie $2$.'
      - text: '$6$'
        feedback: 'Zapomniano podzielić różnicę wyrazów wolnych przez $\sqrt{1^2 + (-1)^2} = \sqrt{2}$.'
    explanation: |
      Dzielimy równanie prostej $k_2$ przez $2$, aby wyrównać współczynniki $A = 1$ oraz $B = -1$:

      $$
      k_2:\; x - y - 4 = 0
      $$

      Stosujemy wzór na odległość między prostymi równoległymi:

      $$
      d(k_1, k_2) = \frac{\lvert 2 - (-4) \rvert}{\sqrt{1^2 + (-1)^2}}
      $$

      $$
      d(k_1, k_2) = \frac{6}{\sqrt{2}}
      $$

      Po usunięciu niewymierności z mianownika (mnożąc licznik i mianownik przez $\sqrt{2}$) otrzymujemy:

      $$
      d(k_1, k_2) = 3\sqrt{2}
      $$
```

## Podsumowanie

- **Równanie ogólne prostej** $Ax + By + C = 0$ (z warunkiem $A^2 + B^2 > 0$) opisuje każdą prostą na płaszczyźnie kartezjańskiej, w tym proste pionowe ($B = 0$), dla których nie istnieje równanie kierunkowe.
- **Wzajemne położenie prostych** $A_1 x + B_1 y + C_1 = 0$ oraz $A_2 x + B_2 y + C_2 = 0$ rozstrzygają dwa proste wyrażenia bez dzielenia przez zero: równoległość zachodzi dla $A_1 B_2 - A_2 B_1 = 0$, a prostopadłość dla $A_1 A_2 + B_1 B_2 = 0$.
- **Szybkie szablony:** prosta równoległa do $Ax + By + C = 0$ ma postać $Ax + By + C_1 = 0$, natomiast prosta prostopadła ma postać $Bx - Ay + C_2 = 0$.
- **Odległość punktu $P = (x_0;\; y_0)$ od prostej** $Ax + By + C = 0$ obliczamy ze wzoru $d(P, k) = \frac{\lvert A x_0 + B y_0 + C \rvert}{\sqrt{A^2 + B^2}}$, który przed podstawieniem wymaga zapisania prostej w postaci ogólnej $Ax + By + C = 0$ (ze wszystkimi wyrazami po jednej stronie znaku równości).
- **Odległość dwóch prostych równoległych** $Ax + By + C_1 = 0$ i $Ax + By + C_2 = 0$ wynosi $d(k_1, k_2) = \frac{\lvert C_2 - C_1 \rvert}{\sqrt{A^2 + B^2}}$ – pod warunkiem, że wcześniej wyrównasz współczynniki $A$ i $B$ w obu równaniach.
