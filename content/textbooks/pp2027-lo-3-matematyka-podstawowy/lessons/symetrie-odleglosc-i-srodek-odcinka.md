---
title: "Symetrie w układzie współrzędnych, odległość dwóch punktów i środek odcinka"
requirements: ["IV.7", "IV.8"]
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

Wyobraź sobie, że tworzysz grę komputerową 2D albo aplikację z mapą miasta. Gracz stoi w punkcie $A = (-2, 1)$, cel misji znajduje się w punkcie $B = (4, 9)$, a punkt kontrolny ma stanąć dokładnie w połowie drogi między nimi. Komputer nie ma ani linijki, ani cyrkla – widzi wyłącznie pary liczb $(x, y)$. Jak ma błyskawicznie policzyć dokładną odległość i położenie punktu kontrolnego?

W XVII wieku francuski matematyk i filozof René Descartes (Kartezjusz) wpadł na przełomowy pomysł, od którego pochodzi **geometria analityczna**: każdemu punktowi na płaszczyźnie przypisujemy jego adres $(x, y)$ w układzie współrzędnych, dzięki czemu rysowanie i mierzenie zamienia się w precyzyjne rachunki! Co najlepsze, żaden z trzech fundamentów tej lekcji – symetrie, odległość i środek odcinka – nie wymaga bezmyślnego wkuwania na pamięć. Wszystkie wynikają ze zdrowego rozsądku i rzeczy, które już świetnie znasz!

## Symetrie punktu P(x, y): skąd wiadomo, która współrzędna zmienia znak?

Jedną z najczęstszych pomyłek szkolnych jest mylenie symetrii względem osi $OX$ z symetrią względem osi $OY$. Zamiast zgadywać, wyobraź sobie, że dana oś jest **lustrem**, przez które punkt przeskakuje na drugą stronę!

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

Sprawdź każdy z trzech skoków na chłopski rozum:

- **Symetria względem osi $OX$ (poziome lustro)**: przeskakujesz w pionie nad poziomą osią $OX$ (z góry na dół albo z dołu na górę). Twoje położenie lewo–prawo ($x$) **wcale się nie zmienia**, zmienia się wyłącznie wysokość ($y \to -y$)!
- **Symetria względem osi $OY$ (pionowe lustro)**: przeskakujesz w poziomie przez pionową oś $OY$ (z prawej na lewo albo z lewej na prawo). Twoja wysokość ($y$) **zostaje taka sama**, odwraca się wyłącznie położenie poziome ($x \to -x$)!
- **Symetria względem początku układu $O = (0, 0)$**: przechodzisz prosto przez środek układu na drugą stronę (to tak, jakby obrócić rysunek o $180^\circ$, albo odbić punkt najpierw względem osi $OX$, a potem względem osi $OY$). Zmieniają się **obie** współrzędne naraz!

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

Wróćmy do gracza w punkcie $A = (-2, 1)$ i skarbu w $B = (4, 9)$. Jak daleko jest z $A$ do $B$ w linii prostej?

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

Wyobraź sobie, że najpierw idziesz tylko wzdłuż linii siatki: od $x_A = -2$ w prawo do $x_B = 4$ (pokonujesz w poziomie $\Delta x = 4 - (-2)$, czyli $6$ jednostek), a potem od $y_A = 1$ w górę do $y_B = 9$ (pokonujesz w pionie $\Delta y = 9 - 1$, czyli $8$ jednostek). Ten poziomy krok i pionowy krok są do siebie **prostopadłe** – razem z odcinkiem $AB$ tworzą **trójkąt prostokątny**!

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

W ogólnym przypadku przyprostokątne mają długości $\lvert x_B - x_A \rvert$ oraz $\lvert y_B - y_A \rvert$, a ponieważ podniesienie do kwadratu kasuje znak ($\lvert d \rvert^2 = d^2$), z twierdzenia Pitagorasa dla tego trójkąta prostokątnego otrzymujemy natychmiast:

$$
\lvert AB \rvert^2 = (x_B - x_A)^2 + (y_B - y_A)^2
$$

Ponieważ długość odcinka jest zawsze nieujemna, wyciągamy pierwiastek z obu stron:

$$
\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}
$$

Co więcej, ten sam wzór działa bez zarzutu również wtedy, gdy odcinek jest całkowicie **poziomy** ($y_A = y_B$) lub **pionowy** ($x_A = x_B$) i nie powstaje żaden trójkąt: jedna z różnic wynosi wtedy $0$, a druga daje po prostu $\sqrt{d^2} = \lvert d \rvert$!

```derivation
title: 'Sprawdźmy to na liczbach: odległość gracza od skarbu'
intro: 'Obliczamy odległość między punktami $A = (-2, 1)$ oraz $B = (4, 9)$.'
steps:
  - label: 'Podstawienie współrzędnych do wzoru'
    eq: '\lvert AB \rvert = \sqrt{(4 - (-2))^2 + (9 - 1)^2}'
    op: 'Obliczamy różnice wewnątrz nawiasów'
    why: 'Uwaga na podwójny minus w pierwszym nawiasie: $4 - (-2)$ daje $4 + 2 = 6$, a w drugim nawiasie mamy $9 - 1 = 8$.'
  - eq: '\lvert AB \rvert = \sqrt{6^2 + 8^2}'
    op: 'Podnosimy obie liczby do kwadratu'
    why: 'Potęgowanie wykonujemy przed dodawaniem pod pierwiastkiem.'
  - eq: '\lvert AB \rvert = \sqrt{36 + 64}'
    op: 'Dodajemy liczby pod pierwiastkiem'
    why: 'Nie wolno rozbijać pierwiastka z sumy na sumę pierwiastków – najpierw musimy zsumować $36 + 64$.'
  - eq: '\lvert AB \rvert = \sqrt{100}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Szukamy liczby nieujemnej, której kwadrat wynosi $100$.'
  - eq: '\lvert AB \rvert = 10'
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
intro: 'Startujemy w punkcie $x_A$ i dodajemy dokładnie połowę przesunięcia poziomego $x_B - x_A$.'
steps:
  - eq: 'x_S = x_A + \frac{x_B - x_A}{2}'
    op: 'Sprowadzamy oba składniki do wspólnego mianownika $2$'
    why: 'Zapisujemy $x_A$ jako $\frac{2x_A}{2}$, aby móc dodać liczniki na jednej kresce ułamkowej.'
  - eq: 'x_S = \frac{2x_A + x_B - x_A}{2}'
    op: 'Redukujemy wyrazy podobne w liczniku'
    why: 'Po odjęciu $x_A$ od $2x_A$ zostaje po prostu $x_A + x_B$.'
  - eq: 'x_S = \frac{x_A + x_B}{2}'
    note: 'Dokładnie takie samo przekształcenie daje $y_S = \frac{y_A + y_B}{2}$.'
result: 'Obie współrzędne środka odcinka są średnimi arytmetycznymi odpowiednich współrzędnych jego końców.'
```

```callout
kind: definicja
title: Wzór na współrzędne środka odcinka
text: 'Środkiem odcinka $AB$ o końcach $A = (x_A, y_A)$ oraz $B = (x_B, y_B)$ jest punkt $S = (x_S, y_S)$, którego współrzędne są średnimi arytmetycznymi odpowiednich współrzędnych końców: $S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)$.'
```

```derivation
title: 'Sprawdźmy to na liczbach: punkt kontrolny w połowie drogi'
intro: 'Wyznaczamy środek $S$ odcinka łączącego $A = (-2, 1)$ oraz $B = (4, 9)$.'
steps:
  - eq: 'S = \left(\frac{-2 + 4}{2},\ \frac{1 + 9}{2}\right)'
    op: 'Obliczamy sumy w obu licznikach'
    why: 'We wzorze na środek odcinka współrzędne końców zawsze dodajemy.'
  - eq: 'S = \left(\frac{2}{2},\ \frac{10}{2}\right)'
    op: 'Dzielimy oba liczniki przez $2$'
    why: 'Wyznaczamy średnie arytmetyczne obu współrzędnych.'
  - eq: 'S = (1, 5)'
result: 'Punkt kontrolny należy ustawić w punkcie **$S = (1, 5)$**.'
```

Zwróć uwagę na bardzo ważną różnicę między dwoma wzorami z dzisiejszej lekcji:
- w **odległości** współrzędne **odejmujesz** (bo mierzysz różnicę położeń: jak daleko jeden punkt jest od drugiego),
- w **środku odcinka** współrzędne **dodajesz i dzielisz przez 2** (bo liczysz średnią arytmetyczną!).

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
steps:
  - label: 'Współrzędna $x_B$ – równanie ze wzoru na środek'
    eq: '\frac{-3 + x_B}{2} = 2'
    op: 'Mnożymy obie strony równania przez $2$'
    why: 'Pozbywamy się mianownika $2$, żeby łatwo wyznaczyć $x_B$.'
  - eq: '-3 + x_B = 4'
    op: 'Dodajemy $3$ do obu stron'
    why: 'Przenosimy $-3$ na prawą stronę równania.'
  - eq: 'x_B = 7'
    op: 'Zapisujemy analogiczne równanie dla drugiej współrzędnej $y_B$'
    why: 'Średnia arytmetyczna rzędnych końców musi wynosić $y_S = -1$.'
  - label: 'Współrzędna $y_B$ – równanie ze wzoru na środek'
    eq: '\frac{4 + y_B}{2} = -1'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Usuwamy mianownik ułamka.'
  - eq: '4 + y_B = -2'
    op: 'Odejmujemy $4$ od obu stron'
    why: 'Wyznaczamy niewiadomą $y_B$.'
  - eq: 'y_B = -6'
    note: 'Sprawdzenie metodą skoku: z $A = (-3, 4)$ do $S = (2, -1)$ idziemy o $+5$ po $x$ i o $-5$ po $y$. Powtarzając skok z $S$, mamy $x_B = 2 + 5 = 7$ oraz $y_B = -1 - 5 = -6$.'
result: 'Drugi koniec odcinka ma współrzędne **$B = (7, -6)$**.'
```

```derivation
title: 'Przykład 2: Sprawdzanie rodzaju trójkąta za pomocą odległości'
intro: 'Wierzchołkami trójkąta są punkty $A = (-1, 1)$, $B = (3, 1)$ oraz $C = (1, 5)$. Oblicz długości boków i określ rodzaj tego trójkąta.'
steps:
  - label: 'Krok 1 – Długość boku $AB$'
    eq: '\lvert AB \rvert = \sqrt{(3 - (-1))^2 + (1 - 1)^2}'
    op: 'Obliczamy wyrażenie pod pierwiastkiem'
    why: 'Ponieważ $y_A = y_B = 1$, różnica rzędnych wynosi $0$, a $3 - (-1) = 4$.'
  - eq: '\lvert AB \rvert = \sqrt{4^2 + 0^2} = \sqrt{16} = 4'
    op: 'Obliczamy długość boku $AC$'
    why: 'Podstawiamy współrzędne $A = (-1, 1)$ oraz $C = (1, 5)$ do wzoru na odległość.'
  - label: 'Krok 2 – Długość boku $AC$'
    eq: '\lvert AC \rvert = \sqrt{(1 - (-1))^2 + (5 - 1)^2}'
    op: 'Obliczamy kwadraty różnic i sumujemy'
    why: 'Dostajemy $2^2 + 4^2 = 4 + 16 = 20$.'
  - eq: '\lvert AC \rvert = \sqrt{20} = 2\sqrt{5}'
    op: 'Obliczamy długość boku $BC$'
    why: 'Podstawiamy współrzędne $B = (3, 1)$ oraz $C = (1, 5)$.'
  - label: 'Krok 3 – Długość boku $BC$'
    eq: '\lvert BC \rvert = \sqrt{(1 - 3)^2 + (5 - 1)^2}'
    op: 'Obliczamy kwadraty różnic i wyciągamy czynnik przed pierwiastek'
    why: 'Mamy $(-2)^2 + 4^2 = 4 + 16 = 20$, a $\sqrt{20} = \sqrt{4 \cdot 5} = 2\sqrt{5}$.'
  - eq: '\lvert BC \rvert = \sqrt{20} = 2\sqrt{5}'
result: 'Ponieważ $\lvert AC \rvert = \lvert BC \rvert = 2\sqrt{5} \neq \lvert AB \rvert$, trójkąt $ABC$ jest **równoramienny**, a jego obwód wynosi **$4 + 4\sqrt{5}$**.'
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
steps:
  - label: 'Krok 1 – Odbicie $A = (-3, 2)$ względem osi $OX$'
    text: 'Zmieniamy znak wyłącznie drugiej współrzędnej ($y \to -y$):'
    eq: 'B = (-3, -2)'
    op: 'Odbijamy punkt $B$ względem osi $OY$'
    why: 'W symetrii względem pionowej osi $OY$ zmieniamy znak wyłącznie pierwszej współrzędnej ($x \to -x$).'
  - label: 'Krok 2 – Odbicie $B = (-3, -2)$ względem osi $OY$'
    eq: 'C = (3, -2)'
    note: 'Złożenie odbić względem osi $OX$ i $OY$ dało obraz punktu $A$ w symetrii względem początku układu $(0, 0)$.'
    op: 'Podstawiamy $A = (-3, 2)$ i $C = (3, -2)$ do wzoru na odległość'
    why: 'Obliczamy długość odcinka $AC$ ze wzoru $\sqrt{(x_C - x_A)^2 + (y_C - y_A)^2}$.'
  - label: 'Krok 3 – Obliczenie długości odcinka $AC$'
    eq: '\lvert AC \rvert = \sqrt{(3 - (-3))^2 + (-2 - 2)^2}'
    op: 'Obliczamy różnice w nawiasach'
    why: 'Mamy $3 - (-3) = 6$ oraz $-2 - 2 = -4$.'
  - eq: '\lvert AC \rvert = \sqrt{6^2 + (-4)^2}'
    op: 'Podnosimy do kwadratu i dodajemy pod pierwiastkiem'
    why: 'Kwadrat liczby ujemnej jest dodatni: $(-4)^2 = 16$, a $36 + 16 = 52$.'
  - eq: '\lvert AC \rvert = \sqrt{52}'
    op: 'Wyłączamy czynnik przed pierwiastek'
    why: 'Rozkładamy $52 = 4 \cdot 13$ i korzystamy z tego, że $\sqrt{4} = 2$.'
  - eq: '\lvert AC \rvert = 2\sqrt{13}'
result: 'Otrzymujemy **$B = (-3, -2)$**, **$C = (3, -2)$** oraz dokładną długość **$\lvert AC \rvert = 2\sqrt{13}$**.'
```

```reveal
title: 'Zadanie 2: Długość środkowej trójkąta'
prompt: 'Dane są wierzchołki trójkąta: $A = (-2, -1)$, $B = (6, 3)$ oraz $C = (0, 7)$. Wyznacz współrzędne środka $M$ boku $AB$, a następnie oblicz długość środkowej $CM$.'
hint: 'Środkowa $CM$ to odcinek łączący wierzchołek $C$ ze środkiem $M$ przeciwległego boku $AB$. Najpierw oblicz współrzędne $M$ ze wzoru na środek odcinka, a potem długość $\lvert CM \rvert$.'
steps:
  - label: 'Krok 1 – Środek $M$ boku $AB$'
    eq: 'M = \left(\frac{-2 + 6}{2},\ \frac{-1 + 3}{2}\right)'
    op: 'Obliczamy sumy w licznikach i dzielimy przez $2$'
    why: 'Współrzędne środka odcinka to średnie arytmetyczne współrzędnych końców $A$ i $B$.'
  - eq: 'M = \left(\frac{4}{2},\ \frac{2}{2}\right) = (2, 1)'
    op: 'Podstawiamy $C = (0, 7)$ oraz $M = (2, 1)$ do wzoru na odległość'
    why: 'Środkowa $CM$ łączy wierzchołek $C$ ze środkiem $M$ przeciwległego boku.'
  - label: 'Krok 2 – Długość środkowej $CM$'
    eq: '\lvert CM \rvert = \sqrt{(2 - 0)^2 + (1 - 7)^2}'
    op: 'Obliczamy różnice w nawiasach'
    why: 'Dostajemy $2 - 0 = 2$ oraz $1 - 7 = -6$.'
  - eq: '\lvert CM \rvert = \sqrt{2^2 + (-6)^2}'
    op: 'Podnosimy do kwadratu i dodajemy'
    why: 'Mamy $4 + 36 = 40$.'
  - eq: '\lvert CM \rvert = \sqrt{40}'
    op: 'Wyłączamy czynnik przed znak pierwiastka'
    why: 'Rozkładamy $40 = 4 \cdot 10$ i wyciągamy $\sqrt{4} = 2$.'
  - eq: '\lvert CM \rvert = 2\sqrt{10}'
result: 'Środek boku $AB$ to **$M = (2, 1)$**, a długość środkowej wynosi **$\lvert CM \rvert = 2\sqrt{10}$**.'
```

```reveal
title: 'Zadanie 3: Czwarty wierzchołek równoległoboku'
prompt: 'Punkty $A = (1, 2)$, $B = (5, 0)$ i $C = (6, 4)$ są trzema kolejnymi wierzchołkami równoległoboku $ABCD$. Wyznacz współrzędne czwartego wierzchołka $D$.'
hint: 'Skorzystaj z kluczowej własności równoległoboku: jego przekątne $AC$ i $BD$ przecinają się dokładnie w połowie! Wyznacz środek $S$ przekątnej $AC$, a potem użyj tego samego punktu $S$ jako środka przekątnej $BD$.'
steps:
  - label: 'Krok 1 – Środek $S$ przekątnej $AC$'
    eq: 'S = \left(\frac{1 + 6}{2},\ \frac{2 + 4}{2}\right) = (3{,}5;\ 3)'
    op: 'Zapisujemy równanie dla pierwszej współrzędnej wierzchołka $D$'
    why: 'W równoległoboku przekątne dzielą się na połowy, więc ten sam punkt $S$ jest środkiem przekątnej $BD$ (gdzie $B = (5, 0)$).'
  - label: 'Krok 2 – Wyznaczenie $x_D$'
    eq: '\frac{5 + x_D}{2} = 3{,}5'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Usuwamy mianownik, otrzymując równanie bez ułamków.'
  - eq: '5 + x_D = 7'
    op: 'Odejmujemy $5$ od obu stron'
    why: 'Wyznaczamy pierwszą współrzędną wierzchołka $D$.'
  - eq: 'x_D = 2'
    op: 'Zapisujemy analogiczne równanie dla $y_D$'
    why: 'Średnia arytmetyczna rzędnych punktów $B$ i $D$ musi wynosić $y_S = 3$.'
  - label: 'Krok 3 – Wyznaczenie $y_D$'
    eq: '\frac{0 + y_D}{2} = 3'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Wyznaczamy drugą współrzędną wierzchołka $D$.'
  - eq: 'y_D = 6'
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
