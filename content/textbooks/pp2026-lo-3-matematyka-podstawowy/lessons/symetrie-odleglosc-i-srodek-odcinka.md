---
title: "Symetrie w układzie współrzędnych, odległość dwóch punktów i środek odcinka"
requirements: ["IX.3", "IX.5"]
minutes: 45
status: szkic
goals:
  - wyznaczysz współrzędne obrazu punktu w symetrii względem osi OX, osi OY oraz początku układu (0, 0), tłumacząc sens geometryczny zmian znaków,
  - wyprowadzisz wzór na odległość dwóch punktów z twierdzenia Pitagorasa i obliczysz długości odcinków oraz obwody figur,
  - wyznaczysz środek odcinka jako średnią arytmetyczną współrzędnych końców,
  - 'rozwiążesz zadania odwrotne: znajdziesz brakujący koniec odcinka oraz czwarty wierzchołek równoległoboku.'
keywords: [geometria analityczna, układ współrzędnych, symetria osiowa, symetria środkowa, odległość dwóch punktów, twierdzenie Pitagorasa, środek odcinka]
---

## Jak Kartezjusz zamienił cyrkiel i linijkę w liczenie na parach liczb?

Wyobraź sobie, że tworzysz grę komputerową 2D albo aplikację z mapą miasta. Gracz stoi w punkcie $A = (-2, 1)$, cel misji znajduje się w punkcie $B = (4, 9)$, a punkt kontrolny ma stanąć dokładnie w połowie drogi między nimi. Komputer nie ma linijki ani cyrkla – widzi wyłącznie pary liczb $(x, y)$.

W XVII wieku francuski matematyk René Descartes (Kartezjusz) zaproponował **układ współrzędnych** – płaszczyznę z dwiema prostopadłymi osiami (poziomą $OX$ i pionową $OY$), przecinającymi się w punkcie $O = (0, 0)$. Tak powstała **geometria analityczna**, czyli dział matematyki zamieniający rysowanie figur w rachunki na parach liczb. Na tej lekcji opanujesz trzy jej fundamenty: odbicia symetryczne, odległość punktów oraz środek odcinka.

```recap
title: Zanim zaczniesz – przypomnij sobie Pitagorasa, średnią i rachunki ze znakami
prompt: Wybierz kartę, aby odświeżyć podstawy, na których opierają się wszystkie trzy narzędzia tej lekcji.
tabs:
  - label: Twierdzenie Pitagorasa
    text: 'W trójkącie prostokątnym suma kwadratów długości przyprostokątnych jest równa kwadratowi długości przeciwprostokątnej: $a^2 + b^2 = c^2$. To źródło wzoru na odległość punktów.'
    link: /lekcja/pp2026-sp-8-matematyka/pitagoras-skad-ten-wzor
    linkLabel: Wróć do twierdzenia Pitagorasa
  - label: Średnia arytmetyczna
    text: 'Średnia arytmetyczna dwóch liczb to połowa ich sumy: $\frac{a + b}{2}$. Na osi liczbowej wskazuje punkt dokładnie w połowie drogi między nimi.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-11
    linkLabel: Wróć do średniej arytmetycznej
  - label: Nawiasy i znaki
    text: 'Odjęcie liczby ujemnej to dodanie liczby przeciwnej: $4 - (-2) = 4 + 2 = 6$. Kwadrat liczby ujemnej zapisujemy z nawiasem i jest zawsze dodatni: $(-4)^2 = 16$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i znaków
```

## Symetrie punktu P(x, y): skąd wiadomo, która współrzędna zmienia znak?

W układzie współrzędnych spotkasz dwa rodzaje symetrii. **Symetria osiowa** to lustrzane odbicie punktu po drugiej stronie wybranej prostej (osi symetrii), w takiej samej odległości od niej. **Symetria środkowa** względem punktu $O = (0, 0)$ przenosi punkt prosto przez środek na drugą stronę, co odpowiada obrotowi rysunku o $180^\circ$.

Aby nigdy nie mylić symetrii względem osi $OX$ i $OY$, wyobraź sobie wybraną oś jako **lustro**, przez które punkt przeskakuje na drugą stronę:

- **Symetria względem osi $OX$ (poziome lustro)**: punkt przeskakuje w pionie nad poziomą osią $OX$. Położenie lewo–prawo ($x$) zostaje bez zmian, a odwraca się wyłącznie wysokość ($y \to -y$).
- **Symetria względem osi $OY$ (pionowe lustro)**: punkt przeskakuje w poziomie przez pionową oś $OY$. Wysokość ($y$) zostaje taka sama, a odwraca się wyłącznie położenie poziome ($x \to -x$).
- **Symetria względem początku układu $O = (0, 0)$**: punkt przechodzi przez środek układu na przeciwną stronę (jak po obrocie o $180^\circ$). Zmieniają się **obie** współrzędne naraz: $x \to -x$ oraz $y \to -y$.

```text
                       y ^
                         |
         P_OY(-3, 2) *   |   * P(3, 2)
                     :   |   :
                     :   |   :
     ----------------+---+-------------------> x
                     :   |   :
                     :   |   :
         P_O(-3, -2) *   |   * P_OX(3, -2)
                         |
```

Sprawdź teraz wszystkie trzy przekształcenia w interaktywnej scenie poniżej – przełączaj rodzaj symetrii i obserwuj współrzędne obrazu.

```scene
model: matematyka/symetralna-i-dwusieczna
title: Przez które lustro skacze punkt?
caption: 'Wybierz rodzaj symetrii i patrz na współrzędne obrazu pod rysunkiem. Punkt A (róg litery L) można przeciągać po kratkach.'
height: 470
params: { widok: symetria, ax: 3, ay: 2 }
controls:
  - id: rodzaj
    label: Symetria względem
    type: choice
    value: ox
    options: [{ value: ox, label: osi OX }, { value: oy, label: osi OY }, { value: srodek, label: 'punktu (0, 0)' }]
  - { id: postep, label: Przebieg, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
steps:
  - title: Lustro poziome – oś OX
    text: 'Punkt przeskakuje w pionie przez oś $OX$: położenie lewo–prawo zostaje, zmienia się tylko wysokość. $(3, 2) \mapsto (3, -2)$.'
    state: { rodzaj: ox, postep: 100, ax: 3, ay: 2 }
  - title: Lustro pionowe – oś OY
    text: 'Teraz skok w poziomie przez oś $OY$: wysokość zostaje, zmienia się znak $x$. $(3, 2) \mapsto (-3, 2)$.'
    state: { rodzaj: oy, postep: 100, ax: 3, ay: 2 }
  - title: Przez środek układu
    text: 'Symetria względem $(0, 0)$ to obrót o $180^\circ$ – zmieniają się obie współrzędne: $(3, 2) \mapsto (-3, -2)$.'
    state: { rodzaj: srodek, postep: 100, ax: 3, ay: 2 }
  - title: W połowie obrotu
    text: 'Suwak „Przebieg” pokazuje drogę: w połowie obrotu figura leży „na boku”. Dopiero pełne $180^\circ$ daje obraz w symetrii środkowej.'
    state: { rodzaj: srodek, postep: 50, ax: 3, ay: 2 }
parts:
  - id: figura
    name: Figura wyjściowa
    text: 'Litera L nie ma osi ani środka symetrii, więc dobrze widać, co robi z nią każde przekształcenie.'
  - id: punkt
    name: Punkt A
    text: 'Róg litery – przeciągnij go po kratkach, figura pójdzie za nim.'
  - id: obraz
    name: Obraz figury
    text: 'Po odbiciu w osi albo po obrocie o $180^\circ$ wokół $(0, 0)$.'
```

```callout
kind: definicja
title: 'Symetrie punktu $P = (x, y)$ w układzie współrzędnych'
text: 'Obrazem punktu $P = (x, y)$ w symetrii względem: **osi $OX$** jest punkt $P_{OX} = (x, -y)$; **osi $OY$** jest punkt $P_{OY} = (-x, y)$; **początku układu współrzędnych $(0, 0)$** jest punkt $P_O = (-x, -y)$.'
```

Zobacz, jak działają te reguły dla punktu z ujemną współrzędną, np. $P = (-4, 5)$. Pamiętaj, że zapis $-x$ oznacza **liczbę przeciwną** do $x$, a nie „zawsze liczbę ujemną” – dla $x = -4$ liczba przeciwna wynosi $-(-4) = 4$!

| Rodzaj symetrii | Reguła przekształcenia | Obraz punktu $P = (-4, 5)$ | Co się zmienia na rysunku? |
| :--- | :---: | :---: | :--- |
| Względem osi $OX$ | $(x, y) \mapsto (x, -y)$ | $(-4, -5)$ | Skok w pionie – zmienia się $y$ |
| Względem osi $OY$ | $(x, y) \mapsto (-x, y)$ | $(4, 5)$ | Skok w poziomie – zmienia się $x$ |
| Względem początku $(0, 0)$ | $(x, y) \mapsto (-x, -y)$ | $(4, -5)$ | Przejście przez $(0, 0)$ – zmieniają się obie |

(A co, jeśli punkt leży dokładnie na osi symetrii, na przykład $(3, 0)$ przy odbiciu względem osi $OX$? Ponieważ $-0 = 0$, jego obrazem jest dokładnie ten sam punkt – leży na samym „lustrze”, więc w ogóle nie zmienia miejsca!)

## Odległość dwóch punktów – to nie nowy wzór, tylko ukryty Pitagoras!

Wróćmy do gracza w punkcie $A = (-2, 1)$ i celu w $B = (4, 9)$. Jak daleko jest z $A$ do $B$ w linii prostej?

Wyobraź sobie, że najpierw idziesz wyłącznie wzdłuż linii siatki. Od $x_A = -2$ przesuwasz się w prawo do $x_B = 4$, pokonując w poziomie $\Delta x = 4 - (-2) = 6$ jednostek. Potem od $y_A = 1$ idziesz w górę do $y_B = 9$, pokonując w pionie $\Delta y = 9 - 1 = 8$ jednostek. Krok poziomy i krok pionowy są prostopadłe, więc razem z odcinkiem $AB$ tworzą **trójkąt prostokątny**.

```text
                                 B(4, 9)
                                   *|
                                 /  |
                               /    |
                       |AB|  /      | dy = 9 - 1 = 8
                           /        |
                         /          |
                       /            |
             A(-2, 1) *-------------+ C(4, 1)
                        dx = 4 - (-2) = 6
```

W ogólnym przypadku przyprostokątne mają długości $\lvert x_B - x_A \rvert$ oraz $\lvert y_B - y_A \rvert$. Ponieważ kwadrat kasuje znak ($\lvert d \rvert^2 = d^2$), z **twierdzenia Pitagorasa** (suma kwadratów przyprostokątnych równa się kwadratowi przeciwprostokątnej) otrzymujemy:

$$
\lvert AB \rvert^2 = (x_B - x_A)^2 + (y_B - y_A)^2
$$

Długość odcinka jest zawsze nieujemna, więc po wyciągnięciu pierwiastka dostajemy **wzór na odległość dwóch punktów**:

$$
\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}
$$

Ten sam wzór działa również dla odcinka poziomego ($y_A = y_B$) i pionowego ($x_A = x_B$). Jedna z różnic wynosi wtedy $0$, a druga daje po prostu $\sqrt{d^2} = \lvert d \rvert$. Zobacz tę konstrukcję w interaktywnej scenie poniżej.

```scene
model: matematyka/pitagoras-ukladanka
title: Odległość z kratek – ukryty Pitagoras
caption: 'Punkty A i B możesz przeciągać po kratkach. Najpierw ruch w poziomie, potem w pionie – a odcinek AB jest przeciwprostokątną.'
height: 480
params: { tryb: kratki, ax: -2, ay: 1, bx: 4, by: 9 }
controls:
  - { id: pokaz, label: Odsłoń kolejne etapy, type: slider, min: 0, max: 3, step: 1, value: 3 }
steps:
  - title: Gracz i cel
    text: 'Gracz stoi w $A = (-2, 1)$, cel jest w $B = (4, 9)$. Jak daleko jest w linii prostej?'
    focus: odcinek
    state: { pokaz: 0, ax: -2, ay: 1, bx: 4, by: 9 }
  - title: Najpierw w poziomie
    text: 'Od $x_A = -2$ do $x_B = 4$: $\Delta x = 4 - (-2) = 6$. Odejmowanie liczby ujemnej to dodawanie.'
    focus: poziomo
    state: { pokaz: 1, ax: -2, ay: 1, bx: 4, by: 9 }
  - title: Potem w pionie
    text: 'Od $y_A = 1$ do $y_B = 9$: $\Delta y = 8$. Krok poziomy i pionowy są prostopadłe – razem z odcinkiem $AB$ tworzą trójkąt prostokątny.'
    focus: pionowo
    state: { pokaz: 2, ax: -2, ay: 1, bx: 4, by: 9 }
  - title: Twierdzenie Pitagorasa
    text: '$\lvert AB \rvert = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$. To właśnie wzór $\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ – przeciągnij punkty i sprawdź inne pary.'
    focus: rachunek
    state: { pokaz: 3, ax: -2, ay: 1, bx: 4, by: 9 }
parts:
  - id: punkty
    name: Punkty A i B
    text: 'Przeciągnij je po kratkach – długość policzy się na nowo.'
  - id: poziomo
    name: Ruch w poziomie
    text: 'Pierwsza przyprostokątna: $\lvert x_B - x_A \rvert$.'
  - id: pionowo
    name: Ruch w pionie
    text: 'Druga przyprostokątna: $\lvert y_B - y_A \rvert$.'
  - id: odcinek
    name: Odcinek AB
    text: 'Przeciwprostokątna trójkąta z kroków po kratkach.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane we współrzędnych.'
```

```derivation
title: 'Sprawdźmy to na liczbach: odległość gracza od skarbu'
intro: 'Obliczamy odległość między punktami $A = (-2, 1)$ oraz $B = (4, 9)$.'
task: '\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}'
idea: 'Wzór na odległość to twierdzenie Pitagorasa: różnica pierwszych współrzędnych i różnica drugich współrzędnych są przyprostokątnymi trójkąta prostokątnego, a odcinek $AB$ – jego przeciwprostokątną.'
steps:
  - eq: '\lvert AB \rvert = \sqrt{(4 - (-2))^2 + (9 - 1)^2}'
    op: 'Liczymy różnice w nawiasach'
    why: 'Uwaga na podwójny minus: odjęcie $-2$ to dodanie $2$, więc $4 - (-2) = 6$. W drugim nawiasie $9 - 1 = 8$.'
  - eq: '\lvert AB \rvert = \sqrt{6^2 + 8^2}'
    op: 'Podnosimy obie liczby do kwadratu'
    why: 'Kolejność działań obowiązuje też pod pierwiastkiem: najpierw potęgowanie, potem dodawanie.'
  - eq: '\lvert AB \rvert = \sqrt{36 + 64}'
    op: 'Dodajemy liczby pod pierwiastkiem'
    why: 'Pierwiastka z sumy nie wolno rozbić na sumę pierwiastków: $\sqrt{36} + \sqrt{64} = 6 + 8 = 14$, a to nie jest długość $AB$. Najpierw dodajemy.'
  - eq: '\lvert AB \rvert = \sqrt{100}'
    op: 'Wyciągamy pierwiastek'
    why: '$\sqrt{100}$ to liczba nieujemna, której kwadrat wynosi $100$ – długość nie może być ujemna.'
final: '\lvert AB \rvert = 10'
result: 'Odległość w linii prostej z punktu $A$ do punktu $B$ wynosi dokładnie **$10$ jednostek**.'
```

Zauważ jeszcze jedną świetną własność: **kolejność punktów $A$ i $B$ nie ma żadnego znaczenia!** Jeśli w nawiasach odejmiesz współrzędne na odwrót ($x_A - x_B$ zamiast $x_B - x_A$), dostaniesz liczbę przeciwną ($-6$ zamiast $6$), ale podniesienie do kwadratu i tak daje dokładnie $36$!

```callout
kind: uwaga
title: Najczęstsza pułapka rachunkowa – odejmowanie liczby ujemnej!
text: 'We wzorze na odległość między współrzędnymi stoi **znak minus**: $(x_B - x_A)^2$. Gdy $x_A = -2$ i $x_B = 4$, różnica $4 - (-2)$ daje $4 + 2$, czyli $6$, a NIE $4 - 2 = 2$! Dwa minusy obok siebie zawsze dają plus. Jeśli chcesz uniknąć pomyłki, pomyśl o osi liczbowej: jak daleko jest od $-2$ do $+4$? Dwa kroki do zera i cztery dalej, razem $6$!'
```

## Środek odcinka – po prostu średnia arytmetyczna końców

A gdzie ustawić punkt kontrolny dokładnie w połowie drogi między $A = (-2, 1)$ a $B = (4, 9)$?

Pomyśl najpierw o zwykłej osi liczbowej: jaka liczba leży dokładnie w połowie między $1$ a $9$? Liczba $5$ – czyli ich **średnia arytmetyczna**: $\frac{1 + 9}{2} = 5$. A dlaczego na płaszczyźnie robimy to samo osobno dla $x$ i dla $y$? Ponieważ droga z $A$ do $S$ to dokładnie **połowa** poziomego kroku i **połowa** pionowego kroku z $A$ do $B$:

```derivation
title: 'Wyprowadzenie wzoru na współrzędne środka odcinka'
task: 'x_S = \frac{x_A + x_B}{2}'
idea: 'Środek leży w połowie drogi: startujemy w $x_A$ i przechodzimy dokładnie połowę przesunięcia poziomego $x_B - x_A$. Potem upraszczamy ten zapis – wychodzi średnia arytmetyczna.'
steps:
  - eq: 'x_S = x_A + \frac{x_B - x_A}{2}'
    op: 'Zapisujemy $x_A$ jako $\frac{2x_A}{2}$'
    why: 'Ułamki dodajemy, gdy mają wspólny mianownik. $\frac{2x_A}{2}$ to wciąż $x_A$ – tylko zapisane w połówkach.'
  - eq: 'x_S = \frac{2x_A}{2} + \frac{x_B - x_A}{2}'
    op: 'Dodajemy liczniki na jednej kresce ułamkowej'
  - eq: 'x_S = \frac{2x_A + x_B - x_A}{2}'
    op: 'Redukujemy wyrazy podobne w liczniku'
    why: 'Dwa $x_A$ minus jedno $x_A$ to jedno $x_A$.'
final: 'x_S = \frac{x_A + x_B}{2}'
result: 'Dokładnie takie samo przekształcenie daje $y_S = \frac{y_A + y_B}{2}$. Obie współrzędne środka odcinka są średnimi arytmetycznymi odpowiednich współrzędnych jego końców.'
```

```callout
kind: definicja
title: Wzór na współrzędne środka odcinka
text: 'Środkiem odcinka $AB$ o końcach $A = (x_A, y_A)$ oraz $B = (x_B, y_B)$ jest punkt $S = (x_S, y_S)$, którego współrzędne są średnimi arytmetycznymi odpowiednich współrzędnych końców: $S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$.'
```

```derivation
title: 'Sprawdźmy to na liczbach: punkt kontrolny w połowie drogi'
intro: 'Wyznaczamy środek $S$ odcinka łączącego $A = (-2, 1)$ oraz $B = (4, 9)$.'
idea: 'Współrzędne środka to średnie arytmetyczne współrzędnych końców: $S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$.'
steps:
  - eq: 'S = \left(\frac{-2 + 4}{2},\ \frac{1 + 9}{2}\right)'
    op: 'Dodajemy w licznikach'
    why: 'Średnia to suma podzielona przez liczbę składników – dlatego współrzędne końców dodajemy, a nie odejmujemy jak we wzorze na odległość.'
  - eq: 'S = \left(\frac{2}{2},\ \frac{10}{2}\right)'
    op: 'Dzielimy oba liczniki przez $2$'
final: 'S = (1, 5)'
result: 'Punkt kontrolny należy ustawić w punkcie **$S = (1, 5)$**.'
```

Zwróć uwagę na bardzo ważną różnicę między dwoma wzorami z tej lekcji:

- w **odległości** współrzędne **odejmujesz**, bo mierzysz różnicę położeń między punktami,
- w **środku odcinka** współrzędne **dodajesz i dzielisz przez 2**, bo obliczasz średnią arytmetyczną.

## Zadania odwrotne i przykłady rozwiązane krok po kroku

Często na sprawdzianach spotkasz zadanie odwrócone: znasz jeden koniec odcinka $A$ oraz jego środek $S$, a trzeba wyznaczyć drugi koniec $B$. Zobacz dwie równie pewne drogi do celu!

```steps
title: 'Zadanie odwrotne: znasz koniec A i środek S – jak wyznaczyć drugi koniec B?'
steps:
  - icon: 🧮
    title: 'Metoda 1 (równania ze wzoru na środek)'
    text: 'Wstawiasz znane współrzędne $A = (x_A, y_A)$ i $S = (x_S, y_S)$ bezpośrednio do dwóch równań: $\frac{x_A + x_B}{2} = x_S$ oraz $\frac{y_A + y_B}{2} = y_S$. Mnożysz obie strony przez $2$ i wyliczasz $x_B$ oraz $y_B$.'
  - icon: 🦘
    title: 'Metoda 2 (intuicyjna – „podwójny skok”)'
    text: 'Ponieważ $S$ leży dokładnie w połowie drogi między $A$ a $B$, krok z $S$ do $B$ musi być **identyczny** jak krok z $A$ do $S$! Policz, o ile przesuwasz się po $x$ i po $y$, idąc z $A$ do $S$, a potem zrób dokładnie ten sam skok z punktu $S$!'
  - icon: 🔍
    title: 'Kontrola wyniku'
    text: 'Na koniec uśrednij współrzędne $A$ i otrzymanego $B$: jeśli średnia wyjdzie równa $S$, masz stuprocentową pewność, że rachunek jest bezbłędny!'
done: Dwie metody, ten sam wynik – świetny sposób na samokontrolę!
```

```derivation
title: 'Przykład 1: Wyznaczenie drugiego końca odcinka'
intro: 'Punkt $S = (2, -1)$ jest środkiem odcinka $AB$, gdzie $A = (-3, 4)$. Wyznacz współrzędne punktu $B$.'
idea: 'Wzór na środek działa też „od tyłu”: znamy środek i jeden koniec, a współrzędne drugiego końca są niewiadomymi. Każda współrzędna daje osobne równanie: średnia z $x_A$ i $x_B$ równa się $x_S$, tak samo dla $y$.'
parts:
  - label: 'Współrzędna $x_B$'
    task: '\frac{-3 + x_B}{2} = 2'
    steps:
      - eq: '\frac{-3 + x_B}{2} = 2'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Skoro średnia dwóch liczb wynosi $2$, ich suma jest dwa razy większa: $2 \cdot 2 = 4$. Mnożenie obu stron przez $2$ usuwa mianownik.'
      - eq: '-3 + x_B = 4'
        op: 'Dodajemy $3$ do obu stron'
    final: 'x_B = 7'
  - label: 'Współrzędna $y_B$'
    task: '\frac{4 + y_B}{2} = -1'
    steps:
      - eq: '\frac{4 + y_B}{2} = -1'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Suma dwóch drugich współrzędnych to dwa razy ich średnia: $2 \cdot (-1) = -2$.'
      - eq: '4 + y_B = -2'
        op: 'Odejmujemy $4$ od obu stron'
    final: 'y_B = -6'
result: 'Drugi koniec odcinka ma współrzędne **$B = (7, -6)$**. Sprawdzenie metodą skoku: z $A = (-3, 4)$ do $S = (2, -1)$ idziemy o $+5$ po $x$ i o $-5$ po $y$. Powtarzając skok z $S$, mamy $x_B = 2 + 5 = 7$ oraz $y_B = -1 - 5 = -6$.'
```

```derivation
title: 'Przykład 2: Rodzaj trójkąta z długości boków'
intro: 'Wierzchołkami trójkąta są punkty $A = (-1, 1)$, $B = (3, 1)$ oraz $C = (1, 5)$. Oblicz długości boków i określ rodzaj tego trójkąta.'
idea: 'Rodzaj trójkąta rozpoznajemy po długościach boków: dwa równe – równoramienny, trzy równe – równoboczny. Każdy bok liczymy wzorem na odległość, czyli twierdzeniem Pitagorasa na siatce.'
parts:
  - label: 'Bok $AB$'
    task: '\lvert AB \rvert = \sqrt{(3 - (-1))^2 + (1 - 1)^2}'
    idea: 'Punkty $A$ i $B$ mają tę samą drugą współrzędną $1$ – bok jest poziomy, więc druga różnica wynosi $0$. Pierwsza: $3 - (-1) = 3 + 1 = 4$.'
    steps:
      - eq: '\lvert AB \rvert = \sqrt{4^2 + 0^2} = \sqrt{16}'
    final: '\lvert AB \rvert = 4'
  - label: 'Bok $AC$'
    task: '\lvert AC \rvert = \sqrt{(1 - (-1))^2 + (5 - 1)^2}'
    steps:
      - eq: '\lvert AC \rvert = \sqrt{2^2 + 4^2} = \sqrt{4 + 16} = \sqrt{20}'
        op: 'Wyłączamy czynnik przed pierwiastek'
        why: 'Rozkładamy $20 = 4 \cdot 5$ tak, żeby jeden czynnik był kwadratem liczby całkowitej. Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{4 \cdot 5} = \sqrt{4} \cdot \sqrt{5} = 2\sqrt{5}$.'
    final: '\lvert AC \rvert = \sqrt{20} = 2\sqrt{5}'
  - label: 'Bok $BC$'
    task: '\lvert BC \rvert = \sqrt{(1 - 3)^2 + (5 - 1)^2}'
    steps:
      - eq: '\lvert BC \rvert = \sqrt{(-2)^2 + 4^2} = \sqrt{4 + 16} = \sqrt{20}'
        op: 'Tak jak przy $AC$: $\sqrt{20} = 2\sqrt{5}$'
        why: 'Kwadrat liczby ujemnej jest dodatni: $(-2)^2 = 4$. Krok „w lewo” nie skraca odcinka – liczy się tylko jego długość.'
    final: '\lvert BC \rvert = 2\sqrt{5}'
result: 'Ponieważ $\lvert AC \rvert = \lvert BC \rvert = 2\sqrt{5} \neq \lvert AB \rvert$, trójkąt $ABC$ jest **równoramienny**, a jego obwód wynosi $4 + 2\sqrt{5} + 2\sqrt{5} =$ **$4 + 4\sqrt{5}$**.'
```

## Ćwiczenia do samodzielnego rozwiązania

```match
title: Połącz pojęcie z odpowiednim wzorem lub regułą
pairs:
  - { left: 'Symetria punktu $P(x, y)$ względem osi $OX$', right: '$(x, -y)$' }
  - { left: 'Symetria punktu $P(x, y)$ względem osi $OY$', right: '$(-x, y)$' }
  - { left: 'Symetria punktu $P(x, y)$ względem punktu $(0, 0)$', right: '$(-x, -y)$' }
  - { left: 'Odległość punktów $A$ i $B$', right: '$\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$' }
  - { left: 'Środek odcinka $AB$', right: '$\left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$' }
```

```reveal
title: 'Zadanie 1: Podwójne odbicie i odległość'
prompt: 'Punkt $A = (-3, 2)$ odbito symetrycznie względem osi $OX$, otrzymując punkt $B$. Następnie punkt $B$ odbito symetrycznie względem osi $OY$, otrzymując punkt $C$. Podaj współrzędne punktów $B$ i $C$ oraz oblicz dokładną długość odcinka $AC$.'
hint: 'Odbicie względem osi $OX$ zmienia znak drugiej współrzędnej, a odbicie względem osi $OY$ – pierwszej. Zauważ, jak punkt $C$ ma się do punktu $A$! Na koniec zastosuj wzór na odległość.'
parts:
  - label: 'a) Punkt $B$ – odbicie $A$ względem osi $OX$'
    idea: 'Oś $OX$ to poziome lustro: punkt zostaje nad tym samym $x$, a jego odległość od osi przechodzi na drugą stronę. Zmienia się tylko znak drugiej współrzędnej: $(x, y) \to (x, -y)$.'
    steps:
      - eq: '(-3, 2) \to (-3, -2)'
    final: 'B = (-3, -2)'
  - label: 'b) Punkt $C$ – odbicie $B$ względem osi $OY$'
    idea: 'Oś $OY$ to pionowe lustro: zmienia się tylko znak pierwszej współrzędnej: $(x, y) \to (-x, y)$.'
    steps:
      - eq: '(-3, -2) \to (3, -2)'
        note: 'Złożenie odbić względem osi $OX$ i $OY$ dało obraz punktu $A$ w symetrii względem początku układu $(0, 0)$ – oba znaki się zmieniły.'
    final: 'C = (3, -2)'
  - label: 'c) Długość odcinka $AC$'
    task: '\lvert AC \rvert = \sqrt{(x_C - x_A)^2 + (y_C - y_A)^2}'
    idea: 'Wzór na odległość (twierdzenie Pitagorasa na siatce) dla $A = (-3, 2)$ i $C = (3, -2)$. Na końcu upraszczamy pierwiastek.'
    steps:
      - eq: '\lvert AC \rvert = \sqrt{(3 - (-3))^2 + (-2 - 2)^2}'
        op: 'Liczymy różnice w nawiasach'
        why: 'Odjęcie liczby ujemnej to dodawanie: $3 - (-3) = 6$. Druga różnica: z $2$ schodzimy do $-2$, czyli o $4$ w dół: $-2 - 2 = -4$.'
      - eq: '\lvert AC \rvert = \sqrt{6^2 + (-4)^2}'
        op: 'Podnosimy do kwadratu i dodajemy'
        why: 'Kwadrat liczby ujemnej jest dodatni: $(-4)^2 = (-4) \cdot (-4) = 16$.'
      - eq: '\lvert AC \rvert = \sqrt{36 + 16} = \sqrt{52}'
        op: 'Wyłączamy czynnik przed pierwiastek'
        why: 'Rozkładamy $52 = 4 \cdot 13$, bo $4$ jest kwadratem: $\sqrt{4 \cdot 13} = \sqrt{4} \cdot \sqrt{13} = 2\sqrt{13}$.'
    final: '\lvert AC \rvert = 2\sqrt{13}'
result: 'Otrzymujemy **$B = (-3, -2)$**, **$C = (3, -2)$** oraz dokładną długość **$\lvert AC \rvert = 2\sqrt{13}$**.'
```

```reveal
title: 'Zadanie 2: Długość środkowej trójkąta'
prompt: 'Dane są wierzchołki trójkąta: $A = (-2, -1)$, $B = (6, 3)$ oraz $C = (0, 7)$. Wyznacz współrzędne środka $M$ boku $AB$, a następnie oblicz długość środkowej $CM$.'
hint: 'Środkowa $CM$ to odcinek łączący wierzchołek $C$ ze środkiem $M$ przeciwległego boku $AB$. Najpierw oblicz współrzędne $M$ ze wzoru na środek odcinka, a potem długość $\lvert CM \rvert$.'
parts:
  - label: 'a) Środek $M$ boku $AB$'
    idea: 'Współrzędne środka odcinka to średnie arytmetyczne współrzędnych jego końców.'
    steps:
      - eq: 'M = \left(\frac{-2 + 6}{2},\ \frac{-1 + 3}{2}\right)'
        op: 'Dodajemy w licznikach i dzielimy przez $2$'
      - eq: 'M = \left(\frac{4}{2},\ \frac{2}{2}\right)'
    final: 'M = (2, 1)'
  - label: 'b) Długość środkowej $CM$'
    task: '\lvert CM \rvert = \sqrt{(x_M - x_C)^2 + (y_M - y_C)^2}'
    idea: 'Środkowa łączy wierzchołek $C = (0, 7)$ ze środkiem $M = (2, 1)$ przeciwległego boku – jej długość to odległość tych dwóch punktów.'
    steps:
      - eq: '\lvert CM \rvert = \sqrt{(2 - 0)^2 + (1 - 7)^2}'
        op: 'Liczymy różnice w nawiasach'
      - eq: '\lvert CM \rvert = \sqrt{2^2 + (-6)^2}'
        op: 'Podnosimy do kwadratu i dodajemy'
        why: 'Kwadrat liczby ujemnej jest dodatni: $(-6)^2 = 36$, więc pod pierwiastkiem $4 + 36$.'
      - eq: '\lvert CM \rvert = \sqrt{4 + 36} = \sqrt{40}'
        op: 'Wyłączamy czynnik przed pierwiastek'
        why: 'Rozkładamy $40 = 4 \cdot 10$, bo $4$ jest kwadratem: $\sqrt{4 \cdot 10} = \sqrt{4} \cdot \sqrt{10} = 2\sqrt{10}$.'
    final: '\lvert CM \rvert = 2\sqrt{10}'
result: 'Środek boku $AB$ to **$M = (2, 1)$**, a długość środkowej wynosi **$\lvert CM \rvert = 2\sqrt{10}$**.'
```

```reveal
title: 'Zadanie 3: Czwarty wierzchołek równoległoboku'
prompt: 'Punkty $A = (1, 2)$, $B = (5, 0)$ i $C = (6, 4)$ są trzema kolejnymi wierzchołkami równoległoboku $ABCD$. Wyznacz współrzędne czwartego wierzchołka $D$.'
hint: 'Skorzystaj z kluczowej własności równoległoboku: jego przekątne $AC$ i $BD$ przecinają się dokładnie w połowie! Wyznacz środek $S$ przekątnej $AC$, a potem użyj tego samego punktu $S$ jako środka przekątnej $BD$.'
idea: 'W równoległoboku przekątne dzielą się na połowy, więc obie mają ten sam środek $S$. Liczymy $S$ jako środek $AC$, a potem traktujemy go jako środek $BD$ – każda współrzędna daje równanie z jedną niewiadomą.'
parts:
  - label: 'Środek $S$ przekątnej $AC$'
    steps:
      - eq: 'S = \left(\frac{1 + 6}{2},\ \frac{2 + 4}{2}\right)'
    final: 'S = (3{,}5;\ 3)'
  - label: 'Współrzędna $x_D$'
    task: '\frac{5 + x_D}{2} = 3{,}5'
    steps:
      - eq: '\frac{5 + x_D}{2} = 3{,}5'
        op: 'Mnożymy obie strony przez $2$'
        why: '$S$ jest też środkiem $BD$, gdzie $B = (5, 0)$: średnia z $5$ i $x_D$ to $3{,}5$, więc ich suma jest dwa razy większa – $7$.'
      - eq: '5 + x_D = 7'
        op: 'Odejmujemy $5$ od obu stron'
    final: 'x_D = 2'
  - label: 'Współrzędna $y_D$'
    task: '\frac{0 + y_D}{2} = 3'
    steps:
      - eq: '\frac{0 + y_D}{2} = 3'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Średnia z $0$ i $y_D$ wynosi $3$, więc ich suma to $2 \cdot 3 = 6$.'
    final: 'y_D = 6'
result: 'Czwarty wierzchołek równoległoboku $ABCD$ ma współrzędne **$D = (2, 6)$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jakie współrzędne ma obraz punktu $P = (-5, -3)$ w symetrii względem osi $OY$?'
    options:
      - text: '$(5, -3)$'
        correct: true
      - text: '$(-5, 3)$'
        feedback: 'Zmiana znaku $y$ to symetria względem osi $OX$. W symetrii względem pionowej osi $OY$ punkt przeskakuje poziomo, więc zmienia się $x$: $-(-5) = 5$.'
      - text: '$(5, 3)$'
        feedback: 'Zmiana znaków obu współrzędnych to symetria względem początku układu $(0, 0)$, a nie względem osi $OY$.'
    explanation: 'W symetrii względem osi $OY$ zachodzi $(x, y) \mapsto (-x, y)$. Dla $x = -5$ mamy $-x = 5$, a $y = -3$ pozostaje bez zmian.'
  - question: 'Ile wynosi odległość między punktami $A = (-1, 4)$ i $B = (2, 0)$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$\sqrt{17}$'
        feedback: 'Uwaga na znak przy odejmowaniu! Różnica $x_B - x_A$ to $2 - (-1)$, czyli $3$ (a nie $1$). Z Pitagorasa dla $3$ i $-4$ otrzymujemy $\sqrt{25} = 5$.'
      - text: '$7$'
        feedback: '$3 + 4 = 7$ to suma długości przyprostokątnych (droga „po kratkach”), a nie długość odcinka w linii prostej. Z Pitagorasa mamy $\sqrt{3^2 + 4^2} = 5$.'
    explanation: |
      Podstawiamy współrzędne punktów do wzoru na odległość:

      $$
      \lvert AB \rvert = \sqrt{(2 - (-1))^2 + (0 - 4)^2}
      $$

      Obliczamy różnice i podnosimy je do kwadratu:

      $$
      \lvert AB \rvert = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16}
      $$

      $$
      \lvert AB \rvert = \sqrt{25} = 5
      $$
  - question: 'Punkt $S = (1, 3)$ jest środkiem odcinka $AB$, a $A = (4, -2)$. Jakie są współrzędne punktu $B$?'
    options:
      - text: '$(-2, 8)$'
        correct: true
      - text: '$(2{,}5;\ 0{,}5)$'
        feedback: '$(2{,}5;\ 0{,}5)$ to środek odcinka $AS$, a my szukamy drugiego końca $B$, dla którego $S$ leży w środku między $A$ i $B$!'
      - text: '$(-2, 4)$'
        feedback: 'Sprawdź drugą współrzędną: z $-2$ do $3$ robisz krok $+5$, więc z $3$ dalej o $+5$ daje $y_B = 8$ (także z równania $\frac{-2 + y_B}{2} = 3$).'
    explanation: |
      Korzystamy ze wzoru na środek odcinka osobno dla obu współrzędnych:

      $$
      \frac{4 + x_B}{2} = 1
      $$

      Po pomnożeniu przez $2$ mamy $4 + x_B = 2$, czyli $x_B = -2$. Analogicznie dla drugiej współrzędnej:

      $$
      \frac{-2 + y_B}{2} = 3
      $$

      Stąd $-2 + y_B = 6$, więc $y_B = 8$. Otrzymujemy $B = (-2, 8)$.
  - question: 'Dlaczego we wzorze na odległość $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ zamiana kolejności odejmowania na $(x_A - x_B)^2 + (y_A - y_B)^2$ zawsze daje ten sam wynik?'
    options:
      - text: 'Ponieważ liczby $(x_B - x_A)$ i $(x_A - x_B)$ są przeciwne, a podniesienie liczb przeciwnych do kwadratu daje tę samą liczbę nieujemną.'
        correct: true
      - text: 'Ponieważ odejmowanie liczb rzeczywistych jest przemienne.'
        feedback: 'Odejmowanie NIE jest przemienne ($5 - 2 = 3$, ale $2 - 5 = -3$). Równość pojawia się dopiero po podniesieniu obu różnic do kwadratu: obie dają $9$.'
      - text: 'Tylko wtedy, gdy oba punkty leżą w I ćwiartce układu współrzędnych.'
        feedback: 'Zależność $(-d)^2 = d^2$ zachodzi dla wszystkich liczb rzeczywistych – niezależnie od ćwiartek, w których leżą punkty $A$ i $B$.'
    explanation: |
      Odległość od $A$ do $B$ jest równa odległości od $B$ do $A$. Algebraicznie zapewnia to parzysta potęga kwadratu:

      $$
      (x_A - x_B)^2 = \bigl(-(x_B - x_A)\bigr)^2
      $$

      $$
      \bigl(-(x_B - x_A)\bigr)^2 = (x_B - x_A)^2
      $$
```

## Podsumowanie

- **Symetrie punktu $P(x, y)$** najłatwiej zapamiętać przez kierunek skoku przez lustro: względem osi $OX \mapsto (x, -y)$, względem osi $OY \mapsto (-x, y)$, względem początku układu $(0, 0) \mapsto (-x, -y)$.
- **Wzór na odległość** $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ jest bezpośrednim zapisem **twierdzenia Pitagorasa** dla przyprostokątnych $\lvert x_B - x_A \rvert$ i $\lvert y_B - y_A \rvert$.
- **Środek odcinka** $S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$ to po prostu średnia arytmetyczna współrzędnych końców.
- W zadaniach odwrotnych (znany koniec $A$ i środek $S$) możesz użyć równań ze wzoru na środek albo intuicyjnej metody „podwójnego skoku” z $A$ do $S$ i dalej z $S$ do $B$.
- Przy odejmowaniu ujemnych współrzędnych zawsze pilnuj nawiasów: $x_B - (-k) = x_B + k$.
