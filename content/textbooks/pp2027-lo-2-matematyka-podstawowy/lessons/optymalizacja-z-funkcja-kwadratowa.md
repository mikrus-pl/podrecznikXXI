---
title: "Zadania optymalizacyjne: jak znaleźć największe pole działki albo największy zysk?"
requirements: ["III.3", "VI.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego praktyczne problemy szukania „złotego środka” prowadzą naturalnie do funkcji kwadratowej,
  - 'zbudujesz pełny model matematyczny zadania optymalizacyjnego: dobierzesz zmienną, wyznaczysz dziedzinę praktyczną i zapiszesz funkcję celu,'
  - rozwiążesz klasyczne zadania optymalizacyjne z geometrii, ekonomii i algebry,
  - prawidłowo wyznaczysz rozwiązanie optymalne nawet wtedy, gdy wierzchołek paraboli wypada poza dziedziną praktyczną zadania.
keywords: [optymalizacja, funkcja kwadratowa, dziedzina praktyczna, modelowanie matematyczne, maksimum funkcji, minimum funkcji, wierzchołek paraboli]
---

## Złoty środek między „za mało” a „za dużo”

Wyobraź sobie, że organizujesz szkolny festiwal filmowy i chcesz uzyskać jak największy **przychód** (czyli łączną kwotę ze sprzedaży biletów przed odjęciem kosztów; w odróżnieniu od **zysku**, który jest przychodem pomniejszonym o koszty). Jeśli ustalisz cenę biletu na $0\text{ zł}$, sala zapełni się do ostatniego miejsca, ale przychód wyniesie $0\text{ zł}$. Jeśli ustalisz cenę na $500\text{ zł}$, nikt nie kupi biletu i przychód znów wyniesie $0\text{ zł}$.

Dokładnie tak samo działa ogrodzenie ogródka z rolki siatki o długości $60\text{ m}$. Ogródek o szerokości $1\text{ m}$ jest zbyt wąski i daje małe pole, a ogródek o szerokości $29\text{ m}$ zostawia niemal zerową długość. Szukanie najlepszego możliwego wyniku przy danych ograniczeniach (największego pola, największego przychodu albo najmniejszego kosztu) nazywamy **optymalizacją**. Na tej lekcji nauczysz się wyznaczać taki wynik dokładnie, zamiast zgadywać metodą prób i błędów.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: W zadaniach optymalizacyjnych szukamy największej lub najmniejszej wartości funkcji kwadratowej na wybranym przedziale. Jeśli potrzebujesz odświeżyć wzór na wierzchołek lub monotoniczność paraboli, otwórz wybraną zakładkę.
tabs:
  - label: Wierzchołek paraboli
    text: 'Dla funkcji kwadratowej $f(x) = ax^2 + bx + c$ pierwsza współrzędna wierzchołka wynosi $p = -\frac{b}{2a}$ (lub $p = \frac{x_1 + x_2}{2}$ z miejsc zerowych). Drugą współrzędną obliczysz jako $q = f(p)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do trzech postaci funkcji kwadratowej
  - label: Monotoniczność paraboli
    text: 'Dla $a < 0$ parabola rośnie do wierzchołka $x = p$, a za nim maleje (w $p$ ma maksimum). Dla $a > 0$ maleje do wierzchołka, a za nim rośnie (w $p$ ma minimum).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Przedziały i część wspólna
    text: 'Kilka ograniczeń z treści zadania (np. $x > 0$ oraz $60 - 2x \le 20$) łączymy częścią wspólną przedziałów, aby otrzymać dziedzinę praktyczną zadania.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na przedziałach
```

## Dlaczego w optymalizacji tak często pojawia się parabola?

Funkcja kwadratowa pojawia się naturalnie wszędzie tam, gdzie dwa czynniki działają w przeciwnych kierunkach:

- W **geometrii** pole prostokąta to iloczyn $\text{szerokość} \times \text{długość}$. Przy stałej długości siatki wzrost jednego boku ($x$) wymusza spadek drugiego ($S - kx$). Ich iloczyn $x(S - kx) = -kx^2 + Sx$ ma ujemny współczynnik $a = -k < 0$, więc ramiona paraboli idą w dół i jej wierzchołek wyznacza największe pole.
- W **ekonomii** przychód to iloczyn $\text{cena} \times \text{liczba klientów}$. Podwyżka ceny zwiększa pierwszy czynnik jak $(c_0 + k_1 x)$, lecz jednocześnie zmniejsza liczbę klientów jak $(n_0 - k_2 x)$. Iloczyn daje ujemny wyraz $-k_1 k_2 x^2$ (czyli $a < 0$), więc największy przychód wypada w wierzchołku paraboli.
- W **zadaniach na najmniejszą wartość** (np. najmniejsza suma kwadratów dwóch liczb o stałej sumie) dodajemy dwa kwadraty: $x^2 + (S - x)^2 = 2x^2 - 2Sx + S^2$. Tutaj współczynnik $a = 2 > 0$ kieruje ramiona w górę, więc wierzchołek paraboli wyznacza wartość najmniejszą.

```callout
kind: definicja
title: Model optymalizacyjny z funkcją kwadratową
text: '**Model matematyczny** zadania optymalizacyjnego składa się z trzech elementów: wybranej zmiennej $x$, **funkcji celu** $f(x) = ax^2 + bx + c$ (wzoru opisującego szukaną wielkość) oraz **dziedziny praktycznej $D$** (zbioru wartości $x$ mających sens w realnej sytuacji zadania). Celem jest znalezienie **ekstremum** funkcji $f$ w zbiorze $D$ – czyli jej wartości największej (**maksimum**) lub najmniejszej (**minimum**).'
```

## Pięć żelaznych kroków w każdym zadaniu optymalizacyjnym

```steps
title: Niezawodny schemat rozwiązywania zadań optymalizacyjnych
steps:
  - icon: '1'
    title: Wybierz jedną zmienną x
    text: 'Oznacz przez $x$ jedną wygodną wielkość z treści (np. długość boku prostokąta albo liczbę podwyżek ceny o stałą kwotę). Zapisz wyraźnie, co oznacza $x$ i w jakich jest jednostkach.'
  - icon: '2'
    title: Wyraź drugą wielkość przez x
    text: 'Użyj ograniczenia podanego w zadaniu (np. całkowitej długości siatki lub wpływu podwyżki na liczbę klientów), aby pozbyć się drugiej niewiadomej.'
  - icon: '3'
    title: Wyznacz dziedzinę praktyczną D
    text: 'Zapisz wszystkie warunki z rzeczywistości: długości muszą być dodatnie ($> 0$), liczba klientów nieujemna ($\ge 0$), a wymiary nie mogą przekraczać dostępnego miejsca (np. długości ściany).'
  - icon: '4'
    title: Zbuduj funkcję celu f(x) i sprawdź wierzchołek p
    text: 'Oblicz $p = -\frac{b}{2a}$ i sprawdź dwie rzeczy: czy kierunek ramion daje szukane ekstremum ($a < 0$ dla maksimum, $a > 0$ dla minimum) oraz **czy $p$ należy do dziedziny $D$**. Jeśli $p \notin D$, najlepszy wynik leży na krańcu przedziału $D$ najbliższym wierzchołkowi.'
  - icon: '5'
    title: Przeczytaj ponownie pytanie i napisz pełną odpowiedź
    text: 'Sprawdź, o co dokładnie pyta zadanie: o samą zmienną $x$, o wymiary lub nową cenę, czy o wartość największą lub najmniejszą $f(p)$. Zawsze dopisz jednostki.'
done: Schemat optymalizacji gotowy!
```

## Cztery klasyczne problemy rozwiązane krok po kroku

### Problem 1 (Geometria): Ogrodzenie działki przy ścianie budynku

Masz $60\text{ m}$ siatki i chcesz ogrodzić prostokątny ogródek przylegający jednym bokiem do bardzo długiej ściany budynku (wzdłuż ściany nie stawiasz siatki). Jakie wymiary powinien mieć ogródek, aby jego pole było jak największe, i ile wyniesie to pole?

```text
====================================================  sciana budynku
          |                              |
          | x                            | x
          |                              |
          +------------------------------+
                     y = 60 - 2x
```

```scene
model: matematyka/przesuniecia-wykresu-i-optymalizacja
title: Ogródek przy ścianie – pole jako parabola
caption: 'Przesuń suwak x (albo przeciągnij punkt na wykresie). Ogródek rysuje się w skali, a punkt (x, P(x)) wędruje po paraboli P(x) = x(60 − 2x).'
height: 460
params: { tryb: dzialka, siatka: 60, sciana: 0 }
controls:
  - { id: x, label: 'x – bok prostopadły do ściany', type: slider, min: 0, max: 30, step: 0.5, value: 1, unit: m }
  - id: sciana
    label: Długość ściany
    type: choice
    value: 0
    options: [{ value: 0, label: bardzo długa }, { value: 20, label: "20 m" }]
steps:
  - title: Wąski korytarz
    text: 'Dla $x = 1\text{ m}$ na bok przy ścianie zostaje $60 - 2 = 58\text{ m}$. Długi, ale płytki ogródek: tylko $58\text{ m}^2$.'
    focus: ogrodek
    state: { x: 1, sciana: 0 }
  - title: Głęboki, ale wąski
    text: 'Dla $x = 29\text{ m}$ bok przy ścianie ma już tylko $2\text{ m}$ – znowu $58\text{ m}^2$. Obie skrajności dają mało.'
    focus: ogrodek
    state: { x: 29, sciana: 0 }
  - title: Punkt wędruje po paraboli
    text: 'Każde $x$ to jeden punkt $(x, P(x))$. Dla $x = 10$ i dla $x = 20$ pole jest takie samo – $400\text{ m}^2$. Szczyt musi leżeć pośrodku.'
    focus: punkt-pola
    state: { x: 10, sciana: 0 }
  - title: Wierzchołek
    text: 'Dla $x = 15\text{ m}$: bok przy ścianie $30\text{ m}$, pole $15 \cdot 30 = 450\text{ m}^2$ – najwięcej, ile się da. To wierzchołek $p = \frac{0 + 30}{2} = 15$.'
    focus: wierzcholek-pola
    state: { x: 15, sciana: 0 }
  - title: Ściana ma tylko 20 m
    text: 'Teraz bok przy ścianie nie może przekroczyć $20\text{ m}$, więc $60 - 2x \le 20$, czyli $x \ge 20$. Dla $x = 15$ ogródek się nie mieści – wierzchołek wypadł z dziedziny.'
    focus: dziedzina-praktyczna
    state: { x: 15, sciana: 20 }
  - title: Najlepiej na krańcu dziedziny
    text: 'W $[20; 30)$ parabola tylko maleje, więc największe pole jest na lewym krańcu: $x = 20\text{ m}$, $P = 20 \cdot 20 = 400\text{ m}^2$.'
    focus: rachunek-pola
    state: { x: 20, sciana: 20 }
parts:
  - id: sciana
    name: Ściana
    text: 'Wzdłuż ściany nie stawiamy siatki. Przy krótkiej ścianie bok równoległy nie może być dłuższy od niej.'
  - id: ogrodek
    name: Ogródek
    text: 'Prostokąt w skali: głębokość $x$, długość $60 - 2x$.'
  - id: boki
    name: Siatka
    text: 'Dwa boki $x$ i jeden bok $60 - 2x$ – razem zawsze $60\text{ m}$.'
  - id: wykres-pola
    name: Wykres pola
    text: '$P(x) = x(60 - 2x) = -2x^2 + 60x$ – ramiona w dół, miejsca zerowe $0$ i $30$. Jasna linia to droga, którą punkt już przeszedł.'
  - id: punkt-pola
    name: Punkt (x, P(x))
    text: 'Przeciągnij go w bok – suwak i ogródek pójdą za nim.'
  - id: wierzcholek-pola
    name: Wierzchołek
    text: '$W(15; 450)$ – największe pole, o ile $15$ należy do dziedziny praktycznej.'
  - id: dziedzina-praktyczna
    name: Dziedzina praktyczna
    text: 'Pas na osi $x$: $(0; 30)$, a przy ścianie $20\text{ m}$ – tylko $[20; 30)$.'
  - id: rachunek-pola
    name: Rachunek
    text: 'Długość drugiego boku, pole i komentarz: czy jesteśmy w dziedzinie i gdzie szukać maksimum.'
```

```derivation
title: 'Problem 1 – ogródek przy ścianie'
intro: 'Oznaczmy przez $x$ długość boku prostopadłego do ściany (w metrach). Ponieważ stawiamy dwa takie boki, na bok równoległy do ściany zostaje $y = 60 - 2x$.'
task: 'P = x \cdot y, \quad y = 60 - 2x'
idea: 'Pole prostokąta to iloczyn boków. Gdy $x$ rośnie, bok $y = 60 - 2x$ maleje – ich iloczyn jest funkcją kwadratową z ramionami w dół, więc największa wartość leży w wierzchołku. Trzeba tylko sprawdzić, czy wierzchołek mieści się w dziedzinie praktycznej.'
steps:
  - label: 'Dziedzina'
    text: 'Oba boki ogródka muszą mieć dodatnią długość:'
    eq: 'x > 0 \quad \text{oraz} \quad 60 - 2x > 0'
    op: 'Rozwiązujemy drugą nierówność: dodajemy $2x$ do obu stron'
    why: 'Dodanie tego samego do obu stron nie zmienia zwrotu nierówności. Dzięki temu $x$ stoi po prawej ze znakiem plus.'
  - eq: '60 > 2x'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dzielimy przez liczbę dodatnią, więc zwrot nierówności zostaje.'
  - eq: '30 > x'
    op: 'Łączymy z warunkiem $x > 0$'
    why: '$x$ musi spełniać oba warunki naraz – bierzemy część wspólną.'
  - eq: 'D = (0;\; 30)'
    op: 'Wstawiamy $y = 60 - 2x$ do wzoru na pole'
    why: 'Pole prostokąta to iloczyn sąsiednich boków. Po podstawieniu $y$ pole zależy już tylko od jednej zmiennej $x$.'
  - label: 'Funkcja pola'
    eq: 'P(x) = x(60 - 2x)'
    op: 'Wymnażamy nawias'
    why: 'Postać ogólna pokazuje $a = -2$ i $b = 60$. Ujemne $a$ oznacza ramiona w dół – parabola ma punkt najwyższy, a nie najniższy.'
  - eq: 'P(x) = -2x^2 + 60x'
    op: 'Liczymy pierwszą współrzędną wierzchołka $p = -\frac{b}{2a}$'
    why: 'Parabola z ramionami w dół rośnie aż do wierzchołka, a potem maleje – największa wartość jest właśnie tam.'
  - label: 'Wierzchołek'
    eq: 'p = -\frac{60}{2 \cdot (-2)} = 15'
    note: 'Sprytny skrót: z postaci iloczynowej $x(60 - 2x)$ miejsca zerowe to $0$ i $30$, więc z symetrii od razu $p = \frac{0 + 30}{2} = 15$. Liczba $15$ należy do dziedziny $D = (0; 30)$.'
    op: 'Liczymy drugi bok dla $x = 15$'
    why: 'Pytanie dotyczy wymiarów i pola, a nie samego $x$ – wracamy do treści zadania.'
  - eq: 'y = 60 - 2 \cdot 15 = 30\text{ m}'
    op: 'Mnożymy boki: pole to $P(15) = 15 \cdot 30$'
final: 'P(15) = 15 \cdot 30 = 450\text{ m}^2'
result: 'Optymalne wymiary ogródka to $15\text{ m} \times 30\text{ m}$ (dłuższy bok przylega do ściany), a jego największe pole wynosi $450\text{ m}^2$.'
```

```callout
kind: ciekawostka
title: Zasada pół na pół dla siatki
text: 'Zauważ ciekawą prawidłowość w Problemie 1: spośród $60\text{ m}$ siatki dokładnie **połowa** ($30\text{ m}$) poszła na dwa boki prostopadłe do ściany ($2 \cdot 15\text{ m}$), a druga **połowa** ($30\text{ m}$) na bok równoległy! Przy ogrodzeniu całego prostokąta z czterech stron (bez ściany) połowa siatki również poszłaby na dwa boki pionowe, a połowa na dwa poziome – powstałby kwadrat.'
```

### Problem 2 (Ekonomia): Maksymalizacja przychodu ze sprzedaży biletów

Organizator szkolnego festiwalu sprzedaje bilety po $30\text{ zł}$ i w tej cenie przychodzi $400$ widzów. Z ankiety wynika, że każda podwyżka ceny biletu o $5\text{ zł}$ zmniejsza liczbę widzów o $20$. Jaką cenę biletu należy ustalić, aby przychód był największy, i ile wyniesie maksymalny przychód?

```derivation
title: 'Problem 2 – cena biletu'
intro: 'Niech $x$ oznacza liczbę podwyżek po $5\text{ zł}$. Wtedy nowa cena wynosi $30 + 5x$ (zł), a nowa liczba widzów to $400 - 20x$.'
task: 'R = \text{cena} \cdot \text{liczba widzów}'
idea: 'Przychód to cena razy liczba widzów. Podwyżki podnoszą cenę, ale zmniejszają liczbę widzów – iloczyn dwóch takich nawiasów daje funkcję kwadratową z ramionami w dół, z maksimum w wierzchołku. Na koniec pamiętamy, że pytanie dotyczy ceny, a nie liczby podwyżek $x$.'
steps:
  - label: 'Dziedzina'
    text: 'Rozważamy podwyżki ($x \ge 0$), przy których liczba widzów pozostaje dodatnia:'
    eq: 'x \ge 0 \quad \text{oraz} \quad 400 - 20x > 0'
    op: 'Rozwiązujemy drugą nierówność: dodajemy $20x$ do obu stron'
  - eq: '400 > 20x'
    op: 'Dzielimy obie strony przez $20$'
    why: 'Dzielimy przez liczbę dodatnią, więc zwrot nierówności się nie zmienia. Sens: po $20$ podwyżkach nie przyszedłby już nikt.'
  - eq: '20 > x'
    op: 'Łączymy z warunkiem $x \ge 0$'
  - eq: 'D = [0;\; 20)'
    op: 'Zapisujemy przychód: nowa cena razy nowa liczba widzów'
  - label: 'Funkcja przychodu'
    eq: 'R(x) = (30 + 5x)(400 - 20x)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $30 \cdot 400$, $30 \cdot (-20x)$, $5x \cdot 400$ i $5x \cdot (-20x)$.'
  - eq: 'R(x) = 12\,000 - 600x + 2\,000x - 100x^2'
    op: 'Redukujemy wyrazy podobne: $-600x + 2\,000x = 1\,400x$'
  - eq: 'R(x) = -100x^2 + 1\,400x + 12\,000'
    op: 'Liczymy $p = -\frac{b}{2a}$'
    why: '$a = -100 < 0$ – ramiona w dół, więc największy przychód jest w wierzchołku. Ujemne $a$ wzięło się z iloczynu $5x \cdot (-20x)$: cena rośnie, a widzów ubywa.'
  - label: 'Wierzchołek'
    eq: 'p = -\frac{1\,400}{2 \cdot (-100)} = 7'
    note: 'Liczba $7$ należy do dziedziny $[0; 20)$ i jest liczbą całkowitą. Gdyby $p$ było ułamkowe (np. $7{,}4$), trzeba byłoby porównać wartości dla dwóch sąsiednich liczb całkowitych $7$ i $8$.'
    op: 'Liczymy cenę po $7$ podwyżkach'
    why: 'Pytanie dotyczy ceny, a nie samego $x$ – wstawiamy $x = 7$ do wyrażenia na cenę.'
  - eq: '\text{cena} = 30 + 5 \cdot 7 = 65\text{ zł}'
    op: 'Liczymy widzów przy tej cenie'
  - eq: '\text{widzowie} = 400 - 20 \cdot 7 = 260'
    op: 'Przychód to cena razy liczba widzów'
final: 'R(7) = 65 \cdot 260 = 16\,900\text{ zł}'
result: 'Optymalna cena biletu wynosi $65\text{ zł}$ (przy $260$ widzach), a największy przychód to $16\,900\text{ zł}$ – o $4\,900\text{ zł}$ więcej niż wyjściowe $12\,000\text{ zł}$.'
```

### Problem 3 (Algebra): Najmniejsza suma kwadratów dwóch składników

Przedstaw liczbę $20$ w postaci sumy dwóch liczb rzeczywistych tak, aby suma ich kwadratów była jak najmniejsza.

```derivation
title: 'Problem 3 – najmniejsza suma kwadratów'
intro: 'Niech pierwszą liczbą będzie $x \in \mathbb{R}$, wtedy drugą liczbą jest $20 - x$.'
task: 'S(x) = x^2 + (20 - x)^2'
idea: 'Dwie liczby o sumie $20$ to $x$ i $20 - x$ – dzięki temu suma kwadratów zależy od jednej zmiennej. Po rozwinięciu wychodzi funkcja kwadratowa z ramionami w górę, więc najmniejsza wartość leży w wierzchołku.'
steps:
  - eq: 'S(x) = x^2 + (20 - x)^2'
    op: 'Rozwijamy kwadrat różnicy: $(20 - x)^2 = 400 - 40x + x^2$'
    why: 'Wzór $(a - b)^2 = a^2 - 2ab + b^2$ dla $a = 20$ i $b = x$: środkowy wyraz to $2 \cdot 20 \cdot x = 40x$.'
  - eq: 'S(x) = x^2 + 400 - 40x + x^2'
    op: 'Redukujemy $x^2 + x^2 = 2x^2$ i porządkujemy według potęg $x$'
  - eq: 'S(x) = 2x^2 - 40x + 400'
    op: 'Liczymy $p = -\frac{b}{2a}$'
    why: '$a = 2 > 0$ oznacza ramiona skierowane w górę, więc wierzchołek paraboli jest jej najniższym punktem.'
  - eq: 'p = -\frac{-40}{2 \cdot 2} = 10'
    op: 'Druga liczba to $20 - 10 = 10$; liczymy $S(10)$'
final: 'S(10) = 10^2 + 10^2 = 200'
result: 'Szukane składniki to $10$ oraz $10$, a najmniejsza suma ich kwadratów wynosi $200$.'
```

### Problem 4 (Kluczowa pułapka!): Gdy wierzchołek wypada POZA dziedziną praktyczną

Wróćmy do ogródka z Problemu 1 ($60\text{ m}$ siatki, pole $P(x) = -2x^2 + 60x$), ale dołóżmy jedno realistyczne ograniczenie: **ściana domu ma tylko $20\text{ m}$ długości!** Jakie teraz wymiary dadzą największe pole?

```derivation
title: 'Problem 4 – wierzchołek poza dziedziną'
intro: 'Bok przy ścianie ma długość $y = 60 - 2x$, ale teraz nie może przekroczyć długości ściany, czyli $20\text{ m}$.'
task: 'P(x) = -2x^2 + 60x, \quad 60 - 2x \le 20'
idea: 'Funkcja pola jest ta sama co w Problemie 1, ale krótka ściana zawęża dziedzinę. Jeśli wierzchołek z niej wypada, maksimum szukamy na krańcu dziedziny: za wierzchołkiem parabola z ramionami w dół tylko maleje, więc najlepszy jest kraniec położony najbliżej wierzchołka.'
steps:
  - label: 'Nowa dziedzina'
    eq: '60 - 2x \le 20'
    op: 'Dodajemy $2x$ do obu stron'
    why: 'Dodanie tego samego do obu stron nie zmienia zwrotu nierówności. Dzięki temu $x$ stoi ze znakiem plus.'
  - eq: '60 \le 20 + 2x'
    op: 'Odejmujemy $20$ od obu stron'
  - eq: '40 \le 2x'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dzielimy przez liczbę dodatnią, więc zwrot się nie zmienia. Sens: każdy bok prostopadły musi mieć co najmniej $20\text{ m}$, żeby na bok przy ścianie zostało nie więcej niż $20\text{ m}$.'
  - eq: 'x \ge 20'
    op: 'Łączymy z warunkami z Problemu 1: $x > 0$ i $x < 30$'
    why: '$x$ musi spełniać wszystkie warunki naraz – bierzemy część wspólną.'
  - eq: 'D = [20;\; 30)'
    op: 'Sprawdzamy, czy wierzchołek $p = 15$ należy do $D$'
  - label: 'Wierzchołek'
    eq: 'p = 15 \notin [20;\; 30)'
    note: 'Dla $x = 15\text{ m}$ potrzebowalibyśmy $30\text{ m}$ ściany, a mamy tylko $20\text{ m}$!'
    op: 'Maksimum leży na lewym krańcu dziedziny: $x = 20$'
    why: 'Przy $a = -2 < 0$ parabola na prawo od wierzchołka $15$ tylko maleje. W całym przedziale $[20; 30)$ największa wartość jest więc na jego lewym końcu – najbliżej wierzchołka.'
  - eq: 'y = 60 - 2 \cdot 20 = 20\text{ m}'
    op: 'Liczymy pole – bok przy ścianie zajmuje całą jej długość'
final: 'P(20) = 20 \cdot 20 = 400\text{ m}^2'
result: 'Optymalne wymiary to $20\text{ m} \times 20\text{ m}$, a największe osiągalne pole wynosi $400\text{ m}^2$.'
```

```callout
kind: uwaga
title: Nigdy nie pomijaj sprawdzenia p ∈ D!
text: 'W prawdziwym świecie ograniczenia zasobów (długość ściany, pojemność sali, maksymalna moc fabryki) bardzo często sprawiają, że teoretyczny wierzchołek paraboli leży poza dziedziną praktyczną. Wtedy najlepszy wynik ZAWSZE leży na tym krańcu dziedziny, który znajduje się najbliżej wierzchołka!'
```

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Największy iloczyn dwóch liczb
prompt: 'Liczbę $16$ rozłożono na sumę dwóch liczb rzeczywistych tak, aby ich iloczyn był największy możliwy. Wyznacz te liczby oraz ich maksymalny iloczyn.'
hint: 'Oznacz pierwszą liczbę przez $x$, drugą przez $16 - x$, zapisz funkcję iloczynu $I(x) = x(16 - x)$ i wyznacz współrzędne jej wierzchołka.'
intro: 'Niech pierwszą liczbą będzie $x \in \mathbb{R}$, a drugą $16 - x$.'
idea: 'Liczby o sumie $16$ to $x$ i $16 - x$. Ich iloczyn jest funkcją kwadratową z ramionami w dół – największa wartość leży w wierzchołku.'
steps:
  - eq: 'I(x) = x(16 - x)'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność: $x \cdot 16 = 16x$ oraz $x \cdot (-x) = -x^2$. W postaci ogólnej widać $a = -1$ i $b = 16$.'
  - eq: 'I(x) = -x^2 + 16x'
    op: 'Liczymy $p = -\frac{b}{2a}$'
    why: '$a = -1 < 0$ – ramiona w dół, więc maksimum jest w wierzchołku. Z postaci $x(16 - x)$ widać też miejsca zerowe $0$ i $16$ – wierzchołek leży w połowie między nimi.'
  - eq: 'p = -\frac{16}{2 \cdot (-1)} = 8'
    op: 'Druga liczba to $16 - 8 = 8$; mnożymy obie'
final: 'I(8) = 8 \cdot 8 = 64'
result: 'Szukane liczby to $8$ i $8$, a ich największy możliwy iloczyn wynosi $64$.'
```

```reveal
title: Zadanie 2 – Hotel i optymalna cena noclegu
prompt: 'Mały hotel ma $40$ pokoi. Przy cenie $200\text{ zł}$ za dobę wszystkie $40$ pokoi jest wynajętych. Z doświadczenia właściciela wynika, że każda podwyżka ceny o $10\text{ zł}$ powoduje, że $1$ pokój zostaje wolny. Jaką cenę za dobę powinien ustalić właściciel, aby dzienny przychód był największy, i ile wyniesie ten przychód?'
hint: 'Niech $x$ oznacza liczbę podwyżek o $10\text{ zł}$. Wtedy cena wynosi $200 + 10x$, a liczba wynajętych pokoi to $40 - x$. Zapisz dziedzinę $x \in [0; 40]$ i funkcję przychodu $R(x)$.'
intro: 'Niech $x$ oznacza liczbę podwyżek o $10\text{ zł}$. Cena jednego pokoju wynosi $200 + 10x$ (zł), a liczba wynajętych pokoi to $40 - x$.'
idea: 'Przychód to cena pokoju razy liczba wynajętych pokoi. Podwyżki podnoszą cenę i zmniejszają liczbę gości – iloczyn daje parabolę z ramionami w dół, z maksimum w wierzchołku. Pytanie dotyczy ceny, a nie liczby podwyżek $x$.'
steps:
  - eq: 'x \ge 0 \quad \text{oraz} \quad 40 - x \ge 0'
    note: 'Stąd $D = [0; 40]$ (w praktyce liczby całkowite od $0$ do $40$).'
    op: 'Zapisujemy przychód: cena razy liczba wynajętych pokoi'
  - eq: 'R(x) = (200 + 10x)(40 - x)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $200 \cdot 40$, $200 \cdot (-x)$, $10x \cdot 40$ i $10x \cdot (-x)$.'
  - eq: 'R(x) = 8\,000 - 200x + 400x - 10x^2'
    op: 'Redukujemy wyrazy podobne: $-200x + 400x = 200x$'
  - eq: 'R(x) = -10x^2 + 200x + 8\,000'
    op: 'Liczymy $p = -\frac{b}{2a}$'
    why: '$a = -10 < 0$ – ramiona w dół, więc największy przychód jest w wierzchołku.'
  - eq: 'p = -\frac{200}{2 \cdot (-10)} = 10'
    note: 'Ponieważ $10 \in [0; 40]$ i jest liczbą całkowitą, maksimum jest osiągalne.'
    op: 'Liczymy cenę po $10$ podwyżkach'
    why: 'Pytanie dotyczy ceny noclegu – wstawiamy $x = 10$ do wyrażenia na cenę.'
  - eq: '\text{cena} = 200 + 10 \cdot 10 = 300\text{ zł}'
    note: 'Liczba zajętych pokoi wynosi wtedy $40 - 10 = 30$.'
    op: 'Przychód to cena razy liczba zajętych pokoi'
final: 'R(10) = 300 \cdot 30 = 9\,000\text{ zł}'
result: 'Właściciel powinien ustalić cenę $300\text{ zł}$ za dobę (wynajmie wówczas $30$ pokoi), a największy dzienny przychód wyniesie $9\,000\text{ zł}$.'
```

## Ułóż etapy optymalizacji we właściwej kolejności

```order
task: 'Ułóż pięć etapów rozwiązywania zadania optymalizacyjnego w poprawnej kolejności.'
items:
  - 'Wybierz jedną wygodną zmienną $x$ i zapisz, co dokładnie oznacza.'
  - 'Wyraź pozostałe wielkości z zadania za pomocą zmiennej $x$.'
  - 'Wyznacz dziedzinę praktyczną $D$ wynikającą z ograniczeń zadania.'
  - 'Zapisz funkcję kwadratową $f(x)$, oblicz $p = -\frac{b}{2a}$ i sprawdź, czy $p \in D$.'
  - 'Oblicz wielkość, o którą pyta zadanie, i zapisz pełną odpowiedź z jednostkami.'
```

## Sprawdź się

```quiz
title: Sprawdź swoje umiejętności w zadaniach optymalizacyjnych
questions:
  - question: 'Dlaczego przy poszukiwaniu największego przychodu (cena × liczba klientów przy podwyżce ceny) otrzymujemy parabolę z ramionami skierowanymi w dół ($a < 0$)?'
    options:
      - text: 'Ponieważ w ekonomii każda funkcja przychodu ma z definicji ujemny wyraz wolny $c$.'
        feedback: 'Wyraz wolny $c$ to przychód wyjściowy (dla $x = 0$), więc zwykle jest dodatni, a o kierunku ramion decyduje współczynnik $a$ przy $x^2$.'
      - text: 'Ponieważ funkcja kwadratowa zawsze ma wartość największą w wierzchołku.'
        feedback: 'Funkcja kwadratowa ma wartość największą tylko wtedy, gdy $a < 0$; dla $a > 0$ ma w wierzchołku wartość najmniejszą.'
      - text: 'Ponieważ cena rośnie liniowo ($+k_1 x$), a liczba klientów maleje liniowo ($-k_2 x$), więc przy mnożeniu powstaje ujemny wyraz kwadratowy $-k_1 k_2 x^2$.'
        correct: true
      - text: 'Ponieważ cena biletu nigdy nie może być liczbą ujemną.'
        feedback: 'Dodatniość ceny wyznacza dziedzinę praktyczną, ale za skierowanie ramion w dół odpowiada znak współczynnika przy $x^2$.'
    explanation: 'Iloczyn czynnika rosnącego $(c_0 + k_1 x)$ i czynnika malejącego $(n_0 - k_2 x)$ daje przy $x^2$ współczynnik $-k_1 k_2 < 0$. Ramiona idą w dół, więc między skrajnościami istnieje dokładnie jeden punkt maksymalnego przychodu.'

  - question: 'Prostokąt ma obwód równy $36\text{ cm}$. Jakie jest największe możliwe pole takiego prostokąta?'
    options:
      - text: '$324\text{ cm}^2$'
        feedback: 'Uwaga na obwód! Połowa obwodu to $x + y = 18$, a nie $36$. Jeśli $x = 18$, na drugi bok nic już nie zostaje!'
      - text: '$72\text{ cm}^2$'
        feedback: 'Sprawdź boki dla kwadratu o obwodzie $36\text{ cm}$: bok wynosi $36 : 4 = 9\text{ cm}$, a pole to $9 \cdot 9 = 81\text{ cm}^2$.'
      - text: '$18\text{ cm}^2$'
        feedback: 'Liczba $18\text{ cm}$ to połowa obwodu ($x + y$), a nie pole prostokąta.'
      - text: '$81\text{ cm}^2$'
        correct: true
    explanation: |
      Z warunku na obwód $2x + 2y = 36$ wyrażamy drugi bok przez $x$ (dla $x \in (0; 18)$):

      $$
      y = 18 - x
      $$

      Zapisujemy funkcję pola w postaci ogólnej:

      $$
      P(x) = -x^2 + 18x
      $$

      Wierzchołek paraboli wypada w punkcie $p = 9 \in (0; 18)$, więc drugi bok wynosi $y = 9$, a największe pole to:

      $$
      P(9) = 9 \cdot 9 = 81\text{ cm}^2
      $$

  - question: 'Dzienny zysk małego warsztatu opisuje funkcja $Z(x) = -x^2 + 40x - 100$, gdzie $x$ to liczba wykonanych zleceń. Ze względu na czas pracy warsztat może wykonać najwyżej $15$ zleceń dziennie ($x \in [0; 15]$). Przy jakiej liczbie zleceń zysk będzie największy?'
    options:
      - text: 'Dla $x = 20$ zleceń'
        feedback: 'Pułapka dziedziny! Wierzchołek paraboli rzeczywiście wypada w $p = 20$, ale warsztat może wykonać najwyżej $15$ zleceń ($20 \notin [0; 15]$).'
      - text: 'Dla $x = 15$ zleceń'
        correct: true
      - text: 'Dla $x = 0$ zleceń'
        feedback: 'Dla $x = 0$ zysk wynosi $Z(0) = -100$ (strata!), podczas gdy w przedziale $[0; 15]$ funkcja rośnie aż do $Z(15) = 275$.'
      - text: 'Dla $x = 10$ zleceń'
        feedback: 'Na lewo od wierzchołka $p = 20$ parabola z $a = -1 < 0$ stale rośnie, więc zysk $Z(15) = 275$ jest większy niż $Z(10) = 200$.'
    explanation: |
      Obliczamy pierwszą współrzędną wierzchołka paraboli:

      $$
      p = -\frac{40}{2 \cdot (-1)} = 20
      $$

      Wierzchołek leży poza dziedziną praktyczną $[0; 15]$. Ponieważ $a = -1 < 0$, na lewo od $20$ funkcja jest rosnąca, więc w przedziale $[0; 15]$ osiąga maksimum na prawym krańcu dla $x = 15$.

  - question: 'W zadaniu o sprzedaży biletów wyjściowa cena wynosiła $50\text{ zł}$, a zmienna $x$ oznaczała liczbę podwyżek o $2\text{ zł}$. Z wierzchołka paraboli przychodu obliczono $p = 6$ (i $6$ należy do dziedziny). Jaka jest optymalna cena biletu?'
    options:
      - text: '$62\text{ zł}$'
        correct: true
      - text: '$6\text{ zł}$'
        feedback: 'Liczba $6$ to nie cena biletu, tylko liczba dwuzłotowych podwyżek! Zawsze wracaj do oznaczenia zmiennej z Kroku 1.'
      - text: '$56\text{ zł}$'
        feedback: 'Każda podwyżka wynosiła $2\text{ zł}$, więc $6$ podwyżek podnosi cenę o $6 \cdot 2 = 12\text{ zł}$, a nie o $6\text{ zł}$.'
      - text: '$38\text{ zł}$'
        feedback: 'Podwyżka zwiększa cenę, więc dodajemy $12\text{ zł}$ do ceny wyjściowej $50\text{ zł}$: $50 + 12 = 62\text{ zł}$.'
    explanation: 'Skoro $x = 6$ oznacza $6$ podwyżek po $2\text{ zł}$, to cena wzrasta o $6 \cdot 2 = 12\text{ zł}$. Optymalna cena biletu wynosi $50 + 12 = 62\text{ zł}$.'
```

## Podsumowanie

- **Skąd parabola w praktyce:** iloczyn wielkości rosnącej i malejącej liniowo (np. szerokość $\times$ długość albo cena $\times$ liczba klientów) daje parabolę z $a < 0$ i maksimum w wierzchołku. Suma kwadratów daje parabolę z $a > 0$ i minimum w wierzchołku.
- **Pięć kroków bez pudła:** wybór zmiennej $x$ → wyrażenie pozostałych wielkości przez $x$ → wyznaczenie dziedziny praktycznej $D$ → zbudowanie $f(x)$ i wyznaczenie $p$ → pełna odpowiedź na pytanie z treści.
- **Dziedzina praktyczna jest obowiązkowa:** długości muszą być dodatnie, liczby sztuk nieujemne, a ograniczenia zewnętrzne (np. długość ściany czy limit produkcji) mogą wyciąć wierzchołek z dziedziny.
- **Gdy $p \notin D$:** wierzchołek jest nieosiągalny, a najlepszy wynik wypada na tym krańcu dziedziny $D$, który leży najbliżej wierzchołka.
- **Czytaj pytanie do końca:** zanim podkreślisz wynik, upewnij się, czy masz podać samą zmienną $x$, nową cenę/wymiary, czy maksymalną/minimalną wartość funkcji $f(x)$.
