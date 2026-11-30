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

Wyobraź sobie, że organizujesz szkolny festiwal filmowy. Jeśli ustalisz cenę biletu na $0\text{ zł}$, sala pęknie w szwach, ale przychód wyniesie $0\text{ zł}$. Jeśli ustalisz cenę na $500\text{ zł}$, nikt nie kupi biletu – przychód znowu wyniesie $0\text{ zł}$! Gdzieś pomiędzy darmowym wejściem a absurdalnie drogim biletem kryje się cena, przy której przychód osiąga swój szczyt.

Dokładnie tak samo działa ogrodzenie ogródka z ustalonej rolki siatki o długości $60\text{ m}$. Jeśli zrobisz ogródek o szerokości $1\text{ m}$, będzie przypominał wąski korytarz i da znikome pole. Jeśli zrobisz szerokość $29\text{ m}$, nie zostanie prawie nic na długość – pole znowu będzie mikroskopijne. Gdzieś pośrodku leży kształt, który z tej samej siatki wyciska największą powierzchnię.

Szukanie najlepszego możliwego wyniku przy danych ograniczeniach (największego pola, największego przychodu, najmniejszego kosztu, najmniejszej sumy kwadratów) nazywamy **optymalizacją**.

## Głębokie dlaczego: skąd w optymalizacji ciągle bierze się parabola?

Dlaczego akurat funkcja kwadratowa jest najprostszym i najskuteczniejszym narzędziem inżyniera oraz ekonomisty? Spójrz pod maskę zjawiska „przeciągania liny” między dwoma czynnikami:

- W **geometrii** pole prostokąta to iloczyn: $\text{szerokość} \times \text{długość}$. Przy ograniczonej długości siatki, gdy jeden wymiar rośnie jak $x$, drugi musi maleć jak $(S - k \cdot x)$. Ich iloczyn to $x(S - kx) = -kx^2 + Sx$ – funkcja kwadratowa z $a = -k < 0$ (ramiona w dół!), więc ma wyraźny **szczyt w wierzchołku**!
- W **ekonomii** przychód to iloczyn: $\text{cena} \times \text{liczba klientów}$. Gdy podnosisz cenę o $x$ progów, cena rośnie liniowo $(c_0 + k_1 x)$, ale liczba klientów spada liniowo $(n_0 - k_2 x)$ (i odwrotnie: gdy obniżasz cenę o $(c_0 - k_1 x)$, liczba klientów rośnie o $(n_0 + k_2 x)$). W obu przypadkach iloczyn daje ujemny wyraz $-k_1 k_2 x^2$ – znowu $a < 0$, znowu parabola z **maksymalnym przychodem dokładnie w wierzchołku**!
- W **problemach minimalizacji** (np. najmniejsza suma kwadratów dwóch liczb o stałej sumie) dodajemy kwadraty dwóch wielkości: $x^2 + (S - x)^2 = 2x^2 - 2Sx + S^2$. Tutaj $a = 2 > 0$ (ramiona w górę!), więc parabola ma najniższą dolinę – **minimum w wierzchołku**!

```callout
kind: definicja
title: Model optymalizacyjny z funkcją kwadratową
text: 'Rozwiązanie zadania optymalizacyjnego polega na zapisaniu szukanej wielkości jako funkcji jednej zmiennej $f(x) = ax^2 + bx + c$, określeniu **dziedziny praktycznej $D$** wynikającej z warunków rzeczywistych zadania oraz znalezieniu największej (gdy $a < 0$) lub najmniejszej (gdy $a > 0$) wartości funkcji $f$ w zbiorze $D$.'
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
    text: 'Zapisz wszystkie warunki z rzeczywistości: długości muszą być dodatnie ($> 0$), liczba klientów nieujemna ($\ge 0$), wymiary nie mogą przekraczać dostępnego miejsca (np. długości ściany).'
  - icon: '4'
    title: Zbuduj funkcję celu f(x) i sprawdź wierzchołek p
    text: 'Oblicz $p = -\frac{b}{2a}$ i sprawdź dwie rzeczy: czy kierunek ramion daje szukane ekstremum ($a < 0$ dla maksimum, $a > 0$ dla minimum) oraz **czy $p$ należy do dziedziny $D$**! Jeśli $p \notin D$, ekstremum szukasz na krańcu przedziału $D$.'
  - icon: '5'
    title: Przeczytaj ponownie pytanie i napisz pełną odpowiedź
    text: 'Sprawdź, o co dokładnie pytają w zadaniu: o samą zmienną $x$, o wymiary lub nową cenę, czy o wartość największą/najmniejszą $f(p)$? Nie zapomnij o jednostkach!'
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

**Rozwiązanie:**

1. **Zmienna:** niech $x$ oznacza długość boku prostopadłego do ściany (w metrach). Ponieważ są dwa takie boki, na bok równoległy do ściany zostaje $y = 60 - 2x$.
2. **Dziedzina praktyczna:** oba boki muszą być dodatnie:
   $$
   x > 0 \quad \text{oraz} \quad 60 - 2x > 0 \iff x < 30 \implies D = (0;\; 30)
   $$
3. **Funkcja pola:**
   $$
   P(x) = x(60 - 2x) = -2x^2 + 60x
   $$
4. **Wierzchołek i sprawdzenie dziedziny:** mamy $a = -2 < 0$ (ramiona w dół → maksimum w wierzchołku):
   $$
   p = -\frac{60}{2 \cdot (-2)} = 15
   $$
   *(Sprytny skrót: z postaci iloczynowej $x(60 - 2x)$ miejsca zerowe to $0$ i $30$, więc z symetrii paraboli od razu $p = \frac{0 + 30}{2} = 15$!)*
   Liczba $15$ należy do dziedziny $D = (0; 30)$.
5. **Pełna odpowiedź:**
   - pierwszy bok: $x = 15\text{ m}$,
   - drugi bok (przy ścianie): $y = 60 - 2 \cdot 15 = 30\text{ m}$,
   - największe pole: $P(15) = 15 \cdot 30 = 450\text{ m}^2$.

```callout
kind: ciekawostka
title: Zasada pół na pół dla siatki
text: 'Zauważ ciekawą prawidłowość w Problemie 1: spośród $60\text{ m}$ siatki dokładnie **połowa** ($30\text{ m}$) poszła na dwa boki prostopadłe do ściany ($2 \cdot 15\text{ m}$), a druga **połowa** ($30\text{ m}$) na bok równoległy! Przy ogrodzeniu całego prostokąta z czterech stron (bez ściany) połowa siatki również poszłaby na dwa boki pionowe, a połowa na dwa poziome – powstałby kwadrat.'
```

### Problem 2 (Ekonomia): Maksymalizacja przychodu ze sprzedaży biletów

Organizator szkolnego festiwalu sprzedaje bilety po $30\text{ zł}$ i w tej cenie przychodzi $400$ widzów. Z ankiety wynika, że każda podwyżka ceny biletu o $5\text{ zł}$ zmniejsza liczbę widzów o $20$. Jaką cenę biletu należy ustalić, aby przychód był największy, i ile wyniesie maksymalny przychód?

**Rozwiązanie:**

1. **Zmienna:** niech $x$ oznacza **liczbę podwyżek po $5\text{ zł}$**.
2. **Wyrażenie ceny i liczby widzów przez $x$:**
   - nowa cena biletu: $30 + 5x$ (zł),
   - nowa liczba widzów: $400 - 20x$.
3. **Dziedzina praktyczna:** przy rozważaniu podwyżek ($x \ge 0$) liczba widzów musi pozostać dodatnia:
   $$
   x \ge 0 \quad \text{oraz} \quad 400 - 20x > 0 \iff x < 20 \implies D = [0;\; 20)
   $$
4. **Funkcja przychodu $R(x) = \text{cena} \times \text{liczba widzów}$:**
   $$
   R(x) = (30 + 5x)(400 - 20x) = 12\,000 - 600x + 2\,000x - 100x^2 = -100x^2 + 1\,400x + 12\,000
   $$
5. **Wierzchołek i sprawdzenie dziedziny:** mamy $a = -100 < 0$ (ramiona w dół → maksimum):
   $$
   p = -\frac{1\,400}{2 \cdot (-100)} = \frac{1\,400}{200} = 7
   $$
   Liczba $7$ należy do dziedziny $[0; 20)$ i jest liczbą całkowitą (w zadaniach o liczbie podwyżek lub liczbie sztuk szukamy liczby całkowitej: gdyby $p$ wyszło ułamkowe, np. $7{,}4$, trzeba byłoby porównać wartości dla dwóch sąsiednich liczb całkowitych $7$ i $8$).
6. **Pełna odpowiedź (uwaga – pytanie dotyczy CENY, a nie samej liczby $x = 7$!):**
   - optymalna cena biletu: $30 + 5 \cdot 7 = 65\text{ zł}$,
   - liczba widzów przy tej cenie: $400 - 20 \cdot 7 = 260$ osób,
   - maksymalny przychód: $R(7) = 65 \cdot 260 = 16\,900\text{ zł}$ (to aż o $4\,900\text{ zł}$ więcej niż przy wyjściowej cenie $30\text{ zł}$, która dawała $12\,000\text{ zł}$!).

### Problem 3 (Algebra): Najmniejsza suma kwadratów dwóch składników

Przedstaw liczbę $20$ w postaci sumy dwóch liczb rzeczywistych tak, aby suma ich kwadratów była jak najmniejsza.

**Rozwiązanie:**

1. Niech pierwszą liczbą będzie $x$, wtedy drugą liczbą jest $20 - x$. Dziedzina to $x \in \mathbb{R}$.
2. Funkcja sumy kwadratów:
   $$
   S(x) = x^2 + (20 - x)^2 = x^2 + 400 - 40x + x^2 = 2x^2 - 40x + 400
   $$
3. Współczynnik $a = 2 > 0$ (ramiona w górę), więc funkcja osiąga **minimum** w wierzchołku:
   $$
   p = -\frac{-40}{2 \cdot 2} = \frac{40}{4} = 10
   $$
4. Druga liczba to $20 - 10 = 10$. Najmniejsza suma kwadratów wynosi $S(10) = 10^2 + 10^2 = 200$.
   **Odpowiedź:** szukane składniki to $10$ oraz $10$, a najmniejsza suma ich kwadratów wynosi $200$.

### Problem 4 (Kluczowa pułapka!): Gdy wierzchołek wypada POZA dziedziną praktyczną

Wróćmy do ogródka z Problemu 1 ($60\text{ m}$ siatki, pole $P(x) = -2x^2 + 60x$), ale dołóżmy jedno realistyczne ograniczenie: **ściana domu ma tylko $20\text{ m}$ długości!** Jakie teraz wymiary dadzą największe pole?

**Rozwiązanie:**

1. Bok przy ścianie ma długość $y = 60 - 2x$, ale tym razem **nie może przekroczyć długości ściany**, czyli $20\text{ m}$!
2. Wyznaczamy nową **dziedzinę praktyczną**:
   - $x > 0$,
   - $60 - 2x > 0 \iff x < 30$,
   - $60 - 2x \le 20 \iff 40 \le 2x \iff x \ge 20$.
   Po połączeniu wszystkich trzech warunków dziedzina kurczy się do:
   $$
   D = [20;\; 30)
   $$
3. Sprawdzamy wierzchołek naszej paraboli $P(x) = -2x^2 + 60x$:
   $$
   p = 15 \notin [20;\; 30)
   $$
   Wierzchołek wypadł **POZA dziedzinę praktyczną**! Gdybyśmy spróbowali ustawić $x = 15\text{ m}$, potrzebowalibyśmy $30\text{ m}$ ściany, a mamy tylko $20\text{ m}$.
4. Jak zachowuje się funkcja $P(x)$ w przedziale $[20; 30)$? Ponieważ $a = -2 < 0$, parabola ma szczyt w $x = 15$, a dla każdego $x \ge 15$ jest już wyłącznie **malejąca**! Skoro w przedziale $[20; 30)$ funkcja cały czas maleje, swoją największą wartość osiąga na jego **lewym krańcu**, czyli dla $x = 20\text{ m}$!
5. **Odpowiedź:** optymalne wymiary to $x = 20\text{ m}$ oraz $y = 60 - 2 \cdot 20 = 20\text{ m}$ (wykorzystujemy całą ścianę!), a największe osiągalne pole wynosi $P(20) = 20 \cdot 20 = 400\text{ m}^2$.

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
answer: |
  Niech pierwszą liczbą będzie $x$, a drugą $16 - x$ ($x \in \mathbb{R}$).
  Funkcja iloczynu:
  $I(x) = x(16 - x) = -x^2 + 16x$.

  Współczynnik $a = -1 < 0$ (ramiona w dół), więc maksimum wypada w wierzchołku:
  $p = -\frac{16}{2 \cdot (-1)} = 8$.

  Druga liczba to $16 - 8 = 8$, a największy możliwy iloczyn wynosi $I(8) = 8 \cdot 8 = 64$.
  **Odpowiedź:** szukane liczby to $8$ i $8$, a ich największy iloczyn wynosi $64$.
```

```reveal
title: Zadanie 2 – Hotel i optymalna cena noclegu
prompt: 'Mały hotel ma $40$ pokoi. Przy cenie $200\text{ zł}$ za dobę wszystkie $40$ pokoi jest wynajętych. Z doświadczenia właściciela wynika, że każda podwyżka ceny o $10\text{ zł}$ powoduje, że $1$ pokój zostaje wolny. Jaką cenę za dobę powinien ustalić właściciel, aby dzienny przychód był największy, i ile wyniesie ten przychód?'
hint: 'Niech $x$ oznacza liczbę podwyżek o $10\text{ zł}$. Wtedy cena wynosi $200 + 10x$, a liczba wynajętych pokoi to $40 - x$. Zapisz dziedzinę $x \in [0; 40]$ i funkcję przychodu $R(x)$.'
answer: |
  Niech $x$ oznacza liczbę podwyżek o $10\text{ zł}$.
  - Cena jednego pokoju: $200 + 10x$ (zł).
  - Liczba wynajętych pokoi: $40 - x$.
  - Dziedzina praktyczna: $x \ge 0$ oraz $40 - x \ge 0 \implies D = [0; 40]$ (w praktyce liczby całkowite od $0$ do $40$).

  Funkcja przychodu:
  $R(x) = (200 + 10x)(40 - x) = 8\,000 - 200x + 400x - 10x^2 = -10x^2 + 200x + 8\,000$.

  Mamy $a = -10 < 0$ (maksimum w wierzchołku):
  $p = -\frac{200}{2 \cdot (-10)} = 10$.

  Ponieważ $10 \in [0; 40]$ i jest liczbą całkowitą, maksimum jest osiągalne:
  - optymalna cena: $200 + 10 \cdot 10 = 300\text{ zł}$,
  - liczba zajętych pokoi: $40 - 10 = 30$,
  - największy dzienny przychód: $R(10) = 300 \cdot 30 = 9\,000\text{ zł}$.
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
    explanation: 'Z warunku $2x + 2y = 36$ mamy $y = 18 - x$ dla $x \in (0; 18)$. Pole wynosi $P(x) = x(18 - x) = -x^2 + 18x$. Wierzchołek wypada dla $p = 9 \in (0; 18)$, drugi bok to $y = 9$, a największe pole to $9 \cdot 9 = 81\text{ cm}^2$.'

  - question: 'Dzienny zysk małego warsztatu opisuje funkcja $Z(x) = -x^2 + 40x - 100$, gdzie $x$ to liczba wykonanych zleceń. Ze względu na czas pracy warsztat może wykonać najwyżej $15$ zleceń dziennie ($x \in [0; 15]$). Przy jakiej liczbie zleceń zysk będzie największy?'
    options:
      - text: 'Dla $x = 20$ zleceń'
        feedback: 'Pułapka dziedziny! Wierzchołek paraboli rzeczywiście wypada w $p = 20$, ale warsztat może wykonać najwyżej $15$ zleceń ($20 \notin [0; 15]$).'
      - text: 'Dla $x = 15$ zleceń'
        correct: true
      - text: 'Dla $x = 0$ zleceń'
        feedback: 'Dla $x = 0$ zysk wynosi $Z(0) = -100$ (strata!), podczas gdy w przedziale $[0; 15]$ funkcja rośnie aż do $Z(15) = 275$.'
      - text: 'Dla $x = 10$ zleceń'
        feedback: 'Na lewo od wierzchołka $p = 20$ parabola z $a = -1 < 0$ stale rośnie, więc $Z(15) = 275 > Z(10) = 200$.'
    explanation: 'Wierzchołek paraboli wypada w $p = -\frac{40}{2 \cdot (-1)} = 20$, czyli poza dziedziną $[0; 15]$. Ponieważ $a = -1 < 0$, na lewo od $20$ funkcja jest rosnąca, więc w przedziale $[0; 15]$ maksimum osiąga na prawym krańcu dla $x = 15$.'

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

- **Skąd parabola w praktyce:** iloczyn wielkości rosnącej i malejącej liniowo (np. szerokość $\times$ długość albo cena $\times$ liczba klientów) daje parabolę z $a < 0$ i maksimum w wierzchołku; suma kwadratów daje parabolę z $a > 0$ i minimum w wierzchołku.
- **Pięć kroków bez pudła:** wybór zmiennej $x$ → wyrażenie pozostałych wielkości przez $x$ → wyznaczenie dziedziny praktycznej $D$ → zbudowanie $f(x)$ i wyznaczenie $p$ → pełna odpowiedź na pytanie z treści.
- **Dziedzina praktyczna jest obowiązkowa:** długości muszą być dodatnie, liczby sztuk nieujemne, a ograniczenia zewnętrzne (np. długość ściany czy limit produkcji) mogą wyciąć wierzchołek z dziedziny.
- **Gdy $p \notin D$:** wierzchołek jest nieosiągalny, a najlepszy wynik wypada na tym krańcu dziedziny $D$, który leży najbliżej wierzchołka.
- **Czytaj pytanie do końca:** zanim podkreślisz wynik, upewnij się, czy masz podać samą zmienną $x$, nową cenę/wymiary, czy maksymalną/minimalną wartość funkcji $f(x)$.
