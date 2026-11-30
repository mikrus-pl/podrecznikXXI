---
title: "Wykresy w GeoGebrze i Desmosie oraz demaskowanie matematycznych manipulacji w mediach"
requirements: ["VI.3", "S1.1", "S1.2"]
minutes: 45
status: szkic
goals:
  - wykorzystasz suwaki w GeoGebrze lub Desmosie do samodzielnego badania wpływu parametrów $a, b, c, p, q$ na wykres paraboli,
  - sprawdzisz graficznie rozwiązania równań (w tym równań wymiernych) jako punkty przecięcia dwóch wykresów,
  - wskażesz realne ograniczenia aplikacji matematycznych (zaokrąglenia, dziury w dziedzinie, dobór skali widoku),
  - rozpoznasz i zdemaskujesz najczęstsze manipulacje wykresami i liczbami w mediach (ucięta oś, manipulacja skalą, procenty a punkty procentowe, średnia bez mediany).
keywords: [GeoGebra, Desmos, suwaki parametrów, graficzne rozwiązywanie równań, dziura w dziedzinie, manipulacje na wykresach, punkty procentowe, mediana]
---

## Czy komputer i wykres z wiadomości zawsze mówią prawdę?

W dzisiejszym świecie z wykresami spotykasz się codziennie – nie tylko na matematyce, ale w wiadomościach, mediach społecznościowych, reklamach banków czy raportach sportowych. Z drugiej strony masz w kieszeni darmowe narzędzia o ogromnej mocy – takie jak **GeoGebra** i **Desmos** – które w ułamku sekundy narysują dowolną funkcję i wyznaczą punkty przecięcia.

Tu jednak kryje się ważna lekcja dojrzałości matematycznej: **narzędzie cyfrowe jest znakomitym wsparciem, ale nie zastąpi myślenia**, a **ładny wykres w internecie potrafi legalnie wprowadzić w błąd**. W tej lekcji projektowej połączysz dwa zadania detektywistyczne: najpierw poeksperymentujesz z wykresami w aplikacji, a potem prześwietlisz sztuczki stosowane w mediach.

## Część A – Laboratorium wykresów w GeoGebrze i Desmosie

### Eksperyment 1: Suwaki i „żywa” parabola

Otwórz darmowy kalkulator graficzny **Desmos** (`desmos.com/calculator`) lub **GeoGebra** (`geogebra.org/calculator`). Zamiast rysować pojedyncze, sztywne parabole, wpisz wzory z literami – aplikacja sama zaproponuje dodanie **suwaków** (*sliders*):

1. Wpisz postać kanoniczną: `g(x) = a*(x - p)^2 + q` i dodaj suwaki dla `a`, `p`, `q`.
   - Przesuwaj **suwak $p$**: zauważysz, że parabola sunie sztywno w poziomie, a wierzchołek zawsze ma pierwszą współrzędną równą $p$.
   - Przesuwaj **suwak $q$**: parabola jedzie wyłącznie w górę i w dół.
   - Przesuwaj **suwak $a$**: przy rosnącym $\lvert a \rvert$ ramiona zwężają się do środka; gdy $a$ przechodzi przez zero na liczby ujemne, parabola wywija się do góry nogami. Zatrzymaj suwak dokładnie na **$a = 0$** – co widzisz? Parabola spłaszcza się w poziomą prostą $y = q$, bo wyraz kwadratowy zniknął!
2. Teraz ukryj $g(x)$ i wpisz postać ogólną: `f(x) = a*x^2 + b*x + c` z suwakami `a`, `b`, `c` (ustaw np. `a = 1`, `c = 2`).
   - Zobacz, co robi **suwak $c$**: przesuwa parabolę w pionie, bo punkt $(0, c)$ zawsze leży na osi $OY$.
   - A teraz najciekawsza obserwacja – poruszaj samym **suwakiem $b$** (przy stałych $a$ i $c$)! Wierzchołek wcale nie przesuwa się poziomo – kreśli w powietrzu **łuk odwróconej paraboli**!

Zanim otworzysz aplikację, wypróbuj te same suwaki tutaj.

```scene
model: matematyka/parabola-i-delta
title: Suwaki a, b, c – przypomnij sobie w obrazie
caption: 'Parabola y = ax² + bx + c z suwakami jak w GeoGebrze. Śledź wierzchołek, gdy ruszasz samym suwakiem b.'
height: 480
params: { a: 1, b: 0, c: 2 }
controls:
  - { id: a, label: a, type: slider, min: -3, max: 3, step: 0.5, value: 1 }
  - { id: b, label: b, type: slider, min: -8, max: 8, step: 1, value: 0 }
  - { id: c, label: c, type: slider, min: -8, max: 8, step: 1, value: 2 }
steps:
  - title: Start – a = 1, b = 0, c = 2
    text: 'Wierzchołek w $(0, 2)$, czyli w punkcie $(0, c)$ na osi $y$.'
    focus: wierzcholek
    state: { a: 1, b: 0, c: 2 }
  - title: Suwak c – w pionie
    text: 'Zmiana $c$ podnosi i opuszcza całą parabolę, bo punkt $(0, c)$ zawsze leży na osi $y$.'
    focus: wyraz-wolny
    state: { a: 1, b: 0, c: -3 }
  - title: Suwak b – wierzchołek w drodze
    text: 'Przy $b = -2$ wierzchołek trafia do $(1, 1)$, a przy $b = -4$ do $(2, -2)$. Nie jedzie poziomo – zakręca w dół.'
    focus: wierzcholek
    state: { a: 1, b: -4, c: 2 }
  - title: Druga strona
    text: 'Dla $b = 4$ wierzchołek jest w $(-2, -2)$. Punkty $(-2, -2)$, $(-1, 1)$, $(0, 2)$, $(1, 1)$, $(2, -2)$ leżą na odwróconej paraboli $y = -x^2 + 2$.'
    focus: wierzcholek
    state: { a: 1, b: 4, c: 2 }
  - title: a = 0 – koniec paraboli
    text: 'Przesuń suwak $a$ na zero: wyraz $ax^2$ znika i zostaje prosta. Dlatego w definicji funkcji kwadratowej $a \ne 0$.'
    focus: delta
    state: { a: 0, b: 1, c: 2 }
parts:
  - id: parabola
    name: Parabola
    text: 'Wykres $y = ax^2 + bx + c$ dla bieżących suwaków.'
  - id: wierzcholek
    name: Wierzchołek
    text: 'Ma współrzędne $p = -\frac{b}{2a}$, $q = f(p)$ – przy stałych $a$ i $c$ wędruje po paraboli $y = -ax^2 + c$.'
  - id: wyraz-wolny
    name: 'Punkt (0, c)'
    text: 'Przecięcie z osią $y$ – zależy tylko od $c$.'
  - id: delta
    name: Panel
    text: 'Wyróżnik i miejsca zerowe; przy $a = 0$ scena mówi, że to już nie jest równanie kwadratowe.'
```

```derivation
title: 'Ciekawostka – po jakim torze jedzie wierzchołek?'
intro: 'Przy ustalonych wartościach $a$ i $c$ wyznaczamy zależność między współrzędnymi wierzchołka $(p, q)$ paraboli $f(x) = ax^2 + bx + c$.'
task: 'p = -\frac{b}{2a}, \quad q = f(p)'
idea: 'Suwak zmienia tylko $b$, a $a$ i $c$ stoją w miejscu. Żeby zobaczyć tor wierzchołka, usuwamy $b$ z rachunku: wyrażamy $b$ przez $p$ i wstawiamy do $q = f(p)$. Zostanie zależność między $q$ i $p$ – równanie toru.'
steps:
  - eq: 'p = -\frac{b}{2a}'
    op: 'Mnożymy obie strony przez $-2a$'
    why: 'Wolno, bo $a \neq 0$. Po prawej $-2a \cdot \left(-\frac{b}{2a}\right) = b$: mianownik się skraca, a dwa minusy dają plus.'
  - eq: 'b = -2ap'
    op: 'Wstawiamy $b = -2ap$ do $q = f(p) = ap^2 + bp + c$'
    why: 'Wierzchołek leży na paraboli, więc $q$ to wartość funkcji w punkcie $p$. Po wstawieniu w miejsce $b$ zostaną tylko $p$ i stałe $a$, $c$.'
  - eq: 'q = ap^2 + (-2ap) \cdot p + c'
    op: 'Mnożymy: $(-2ap) \cdot p = -2ap^2$'
  - eq: 'q = ap^2 - 2ap^2 + c'
    op: 'Redukujemy wyrazy podobne: $ap^2 - 2ap^2 = -ap^2$'
    why: 'Oba wyrazy to wielokrotności tego samego $ap^2$: jedna minus dwie daje minus jedną.'
final: 'q = -ap^2 + c'
result: 'Punkt wierzchołka $(p, q)$ spełnia równanie $y = -ax^2 + c$ – czyli podróżuje po dokładnym odbiciu paraboli $y = ax^2 + c$ względem prostej $y = c$. Wpisz w Desmosie dodatkowo `y = -a*x^2 + c` i obserwuj, jak wierzchołek jedzie idealnie po tym torze!'
```

### Eksperyment 2: Sprawdzanie równań przez przecięcie dwóch wykresów

Masz trudne równanie – na przykład równanie wymierne $\frac{2x + 1}{x - 1} = 3$ – i chcesz błyskawicznie sprawdzić swoje obliczenia? Każde równanie postaci $L(x) = P(x)$ możesz zobaczyć jako **spotkanie dwóch wykresów**: $y = L(x)$ oraz $y = P(x)$.

1. Wpisz w pierwszym wierszu `y = (2x + 1)/(x - 1)`.
2. Wpisz w drugim wierszu `y = 3`.
3. Kliknij szary punkt przecięcia obu wykresów – aplikacja wyświetli $(4, 3)$. Pierwsza współrzędna tego punktu to szukane rozwiązanie: **$x = 4$**!

Sprawdźmy ten odczyt algebraicznie:

```derivation
title: 'Sprawdzenie algebraiczne równania wymiernego'
task: '\frac{2x + 1}{x - 1} = 3'
idea: 'Ułamka pozbywamy się, mnożąc obie strony przez mianownik – ale tylko tam, gdzie mianownik nie jest zerem. Dlatego najpierw dziedzina, potem zwykłe równanie liniowe, a na końcu sprawdzenie, czy wynik należy do dziedziny.'
steps:
  - text: 'Mianownik nie może być zerem: $x - 1 \neq 0$, czyli $D = \mathbb{R} \setminus \{1\}$.'
    eq: '\frac{2x + 1}{x - 1} = 3'
    op: 'Mnożymy obie strony przez $(x - 1)$'
    why: 'Dla $x \neq 1$ mnożymy obie strony przez tę samą niezerową liczbę, więc równość zostaje – a po lewej mianownik się skraca.'
  - eq: '2x + 1 = 3(x - 1)'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność mnożenia: $3$ mnoży oba wyrazy w nawiasie – wychodzi $3x$ i $-3$.'
  - eq: '2x + 1 = 3x - 3'
    op: 'Odejmujemy $2x$ od obu stron'
    why: 'Jak na wadze: zdejmujemy to samo z obu szalek. Wyrazy z $x$ zbieramy po stronie, gdzie jest ich więcej – unikamy minusa przy $x$.'
  - eq: '1 = x - 3'
    op: 'Dodajemy $3$ do obu stron'
  - eq: '4 = x'
    note: 'Sprawdzamy dziedzinę: $4 \neq 1$, więc $4 \in D$.'
final: 'x = 4'
result: 'Rozwiązaniem jest $x = 4$ – zgadza się co do joty z punktem przecięcia $(4, 3)$ na ekranie!'
```

### Głębokie dlaczego: gdzie kalkulator graficzny może Cię oszukać?

Mimo swojej szybkości komputer nie „rozumie” matematyki – wykonuje tylko obliczenia na skończonej siatce pikseli i z ograniczoną liczbą cyfr. Zawsze uważaj na **trzy pułapki narzędzi cyfrowych**:

| Ograniczenie narzędzia | Konkretny przykład | Jak się obronić? |
| :--- | :--- | :--- |
| **Zaokrąglenia zamiast dokładnych liczb** | Dla $x^2 - 2 = 0$ wykres pokazuje $x \approx 1{,}414$, choć dokładna liczba to $\sqrt{2}$ (kwadrat $1{,}414^2 = 1{,}999396$, a nie $2$). | Traktuj wykres jako sprawdzenie przybliżenia; dokładny wynik (ułamek, pierwiastek) wyznaczaj algebraicznie. |
| **Niewidzialne dziury w dziedzinie** | Wpisz `h(x) = (x^2 - 4)/(x - 2)`. Ekran rysuje ciągłą prostą $y = x + 2$ – brakujący punkt dla $x = 2$ ma szerokość $0$ pikseli, więc go nie widać! | **Zawsze** ręcznie wyznaczaj dziedzinę przed patrzeniem na wykres (mianownik $\neq 0$). |
| **Złe okno widoku (zoom)** | Miejsca zerowe paraboli leżą np. w $x = 80$ i $x = 82$, a na domyślnym ekranie $[-10; 10]$ wykres w ogóle się nie pojawia. | Policz orientacyjnie wierzchołek $p = -\frac{b}{2a}$ i dopasuj skalę obu osi. |

## Część B – Demaskowanie matematycznych manipulacji w mediach

Dlaczego nasz mózg tak łatwo daje się zwieść nagłówkom i kolorowym grafikom? Ponieważ układ wzrokowy w ułamku sekundy ocenia **wysokość słupków** i **stromość wykresu**, zanim świadomie przeczytasz liczby na osiach. Zobacz cztery najczęstsze chwyty, które codziennie przewijają się przez media i internet.

### Chwyt 1: Ucięta oś pionowa (sztuczne powiększenie różnicy)

Wyobraź sobie, że zdawalność egzaminu w pewnym mieście wzrosła z $96\%$ do $98\%$. Zmiana jest niewielka (o $2$ punkty procentowe). Zobacz jednak, jak kompletnie inaczej wygląda ta sama para liczb, gdy autor grafiki utnie oś pionową na poziomie $95\%$:

```text
  WYKRES ZMANIPULOWANY (os od 95%)          WYKRES UCZCIWY (os od 0%)
  98% |            #####                    100% |  #####     #####
  97% |            #####                     75% |  #####     #####
  96% |   #####    #####                     50% |  #####     #####
  95% +--------------------                  25% |  #####     #####
          2025     2026                       0% +--------------------
      (slupek 3x wyzszy!)                           2025      2026
                                                 (prawie identyczne!)
```

```scene
model: matematyka/uczciwa-os
title: Ucięta oś – przypomnij sobie w obrazie
caption: 'Te same liczby, inny początek osi pionowej. Nad wykresem: ile razy naprawdę, a ile razy na rysunku.'
height: 450
params: { dane: wydatki, start: 0, porownaj: '4,1' }
controls:
  - { id: start, label: Oś zaczyna się od, type: slider, min: 0, max: 30, step: 5, value: 0, unit: zł }
steps:
  - title: Oś od zera
    text: 'Maj ($50\ \text{zł}$) i luty ($20\ \text{zł}$): $50 : 20 = 2{,}5$. Na uczciwej osi słupek maja jest dokładnie $2{,}5$ raza wyższy.'
    focus: porownanie
    state: { start: 0, wybor: '', porownaj: '4,1' }
  - title: Oś od 15
    text: 'Teraz słupki mają wysokości $50 - 15 = 35$ i $20 - 15 = 5$ – na rysunku aż $7$ razy. Ten sam rachunek co przy zdawalności: $98 - 95 = 3$ wobec $96 - 95 = 1$.'
    focus: porownanie
    state: { start: 15, wybor: '', porownaj: '4,1' }
  - title: Najpierw spójrz na dół osi
    text: 'Pierwsza liczba na osi to $15$, a nie $0$ – to sygnał, że wykres słupkowy wyolbrzymia różnice.'
    focus: os
    state: { start: 15, wybor: '', porownaj: '4,1' }
parts:
  - id: os
    name: Oś pionowa
    text: 'Uczciwy wykres słupkowy zaczyna się od $0$.'
  - id: slupek
    name: Słupki
    text: 'Wysokość słupka odpowiada wartości. Kliknij słupek, żeby odczytać liczbę.'
  - id: porownanie
    name: Naprawdę i na rysunku
    text: 'Górna linijka: stosunek prawdziwych liczb. Dolna: stosunek wysokości słupków na rysunku.'
```

Po lewej stronie słupek dla 2026 roku ma wysokość $98 - 95 = 3$ działki, a dla 2025 roku $96 - 95 = 1$ działkę – wygląda więc jak **trzykrotny skok**! Na uczciwej osi zaczynającej się od $0\%$ widać od razu, że oba słupki są niemal równe.

```callout
kind: uwaga
title: Złota zasada audytu wykresów słupkowych
text: 'Na **wykresie słupkowym** oś wartości MUSI zaczynać się od zera! Tylko wtedy stosunek wysokości słupków odpowiada stosunkowi prawdziwych wartości. Jeśli na wykresie słupkowym na dole osi widzisz np. $95\%$ albo $1\,000\text{ zł}$ zamiast $0$, wykres optycznie wyolbrzymia różnicę.'
```

### Chwyt 2: Manipulacja skalą osi i wycinanie wygodnego okresu

Nawet jeśli oś pionowa zaczyna się od zera, można zniekształcić wrażenie na dwa sposoby:
- **Nierówne odstępy na osi czasu:** postawienie obok siebie w równych odległościach lat `2015`, `2020`, `2023`, `2024` sprawia, że pięcioletni odstęp wygląda tak samo jak roczny – sztucznie spłaszcza stare trendy i wyostrza najnowsze!
- **Wycinanie wygodnego fragmentu (*cherry-picking*):** pokazanie wzrostu cen albo temperatur z trzech najgorętszych dni w roku, gdy w skali dwunastu miesięcy trend jest zupełnie inny.

### Chwyt 3: Mylenie punktów procentowych (p.p.) z procentami (%)

To najczęstszy błąd i jednocześnie ulubiona sztuczka nagłówków klikbajtowych. Załóżmy, że oprocentowanie lokaty wzrosło z **$4\%$** do **$6\%$**. Porównajmy dwa sposoby opisu tej samej zmiany:

```derivation
title: 'Przykład – punkty procentowe a procenty'
idea: 'Oprocentowanie samo jest wyrażone w procentach, więc jego zmianę można opisać na dwa sposoby. Można odjąć jedną wartość od drugiej – wynik w punktach procentowych. Można też zapytać, jaką częścią wartości początkowej jest przyrost – wynik w procentach.'
parts:
  - label: 'a) w punktach procentowych'
    task: '6\% - 4\%'
    idea: 'Zwykła różnica dwóch wartości wyrażonych w procentach – jej jednostką są punkty procentowe.'
    final: '6\% - 4\% = 2\text{ p.p.}'
  - label: 'b) w procentach (wzrost względny)'
    task: '\frac{6 - 4}{4} \cdot 100\%'
    idea: 'Wzrost względny to przyrost podzielony przez wartość początkową: jaką częścią dawnych $4\%$ jest przyrost?'
    steps:
      - eq: '\frac{6 - 4}{4} \cdot 100\% = \frac{2}{4} \cdot 100\%'
        op: 'Skracamy: $\frac{2}{4} = 0{,}5$'
        why: 'Przyrost $2$ to dokładnie połowa wartości początkowej $4$.'
    final: '0{,}5 \cdot 100\% = 50\%'
result: 'Wzrost z $4\%$ do $6\%$ to **$2$ punkty procentowe**, ale jednocześnie wzrost względny o **$50\%$**.'
```

Spójrz, jak łatwo tu o manipulację: napisanie „oprocentowanie wzrosło o $2\%$” jest **błędem matematycznym** (bo $4\%$ powiększone o $2\%$ z siebie daje $4{,}08\%$, a nie $6\%$!). Z kolei krzykliwy nagłówek „Oprocentowanie SKOCZYŁO O 50%!” bez podania bazy wyjściowej ($4\%$) może wywołać panikę, choć zmiana to zaledwie $2$ punkty procentowe.

### Chwyt 4: „Średnia” bez mediany (pułapka wartości odstających)

Wyobraź sobie 10-osobową firmę: $9$ pracowników zarabia po $4\,000\text{ zł}$, a właściciel zarabia $44\,000\text{ zł}$. Porównajmy średnią arytmetyczną z medianą:

```derivation
title: 'Przykład – średnia a mediana pensji'
idea: 'Średnia dzieli sumę wszystkich pensji równo na wszystkich – jedna bardzo duża pensja podnosi ją każdemu. Mediana to wartość środkowa po uporządkowaniu – zależy tylko od tego, co stoi w środku listy.'
parts:
  - label: 'a) średnia arytmetyczna'
    task: '\bar{x} = \frac{\text{suma pensji}}{10}'
    steps:
      - eq: '9 \cdot 4\,000 + 44\,000 = 36\,000 + 44\,000 = 80\,000'
        op: 'Dzielimy sumę przez liczbę osób, czyli $10$'
        why: 'Średnia to suma podzielona równo na wszystkich – tak, jakby każdy dostał tyle samo.'
    final: '\bar{x} = \frac{80\,000}{10} = 8\,000\text{ zł}'
  - label: 'b) mediana'
    task: 'Me = \frac{x_5 + x_6}{2}'
    idea: 'Dla $10$ uporządkowanych pensji mediana to średnia z 5. i 6. wartości. Aż $9$ osób zarabia $4\,000\text{ zł}$, więc obie środkowe pensje to $4\,000\text{ zł}$ – pensja właściciela stoi na samym końcu listy i środka nie rusza.'
    final: 'Me = \frac{4\,000 + 4\,000}{2} = 4\,000\text{ zł}'
result: 'Średnia pensja wynosi $8\,000\text{ zł}$, ale mediana to zaledwie $4\,000\text{ zł}$ – dokładnie tyle, ile zarabia $90\%$ załogi.'
```

Reklama „U nas średnia pensja to aż $8\,000\text{ zł}$!” jest formalnie prawdziwa, ale $90\%$ pracowników dostaje dokładnie połowę tej kwoty! Jedna skrajna liczba (**wartość odstająca**) potrafi drastycznie zawyżyć średnią, ale prawie nie rusza mediany. Dlatego przy zarobkach, cenach mieszkań czy czasach oczekiwania zawsze pytaj o **medianę**.

## Twój projekt: schemat mini-audytu medialnego

Ten 5-etapowy plan możesz zrealizować indywidualnie albo w dwu- lub trzyosobowym zespole i zaprezentować klasie (np. na 3–4 slajdach lub krótkiej karcie raportu):

```steps
title: Jak przeprowadzić rzetelny mini-audyt wykresu lub artykułu z sieci
steps:
  - icon: '1'
    title: Zdobądź materiał źródłowy
    text: 'Znajdź w portalu informacyjnym, reklamie lub mediach społecznościowych wykres albo nagłówek z danymi liczbowymi (np. o cenach, sporcie, klimacie, wynikach egzaminów). Zrób zrzut ekranu i zanotuj datę oraz źródło.'
  - icon: '2'
    title: Sprawdź geometrię wykresu
    text: 'Zweryfikuj trzy punkty: czy oś pionowa w wykresie słupkowym zaczyna się od $0$? Czy odstępy na osi czasu są równe? Czy wykres nie ucina szerszego okresu?'
  - icon: '3'
    title: Przelicz liczby i jednostki
    text: 'Sprawdź, czy autor nie myli procentów z punktami procentowymi. Jeśli artykuł podaje średnią, sprawdź, czy ujawniono medianę oraz wielkość próby (ile osób lub przypadków zbadano).'
  - icon: '4'
    title: Odtwórz uczciwą wersję w aplikacji cyfrowej
    text: 'Wpisz surowe dane do arkusza kalkulacyjnego, GeoGebry lub Desmosa i wygeneruj poprawny wykres z uczciwą skalą (od zera i z równą osią czasu). Zestaw obok siebie wersję medialną i poprawioną.'
  - icon: '5'
    title: Zapisz krótką refleksję o narzędziu
    text: 'Dodaj 3–4 zdania podsumowania: w czym aplikacja cyfrowa przyspieszyła analizę, a czego program NIE sprawdził automatycznie (np. wiarygodności źródła, sensu dziedziny, ukrytych zaokrągleń).'
done: Mini-audyt gotowy do prezentacji!
```

## Czas na samodzielną próbę

```reveal
title: Zadanie 1 – Niewidzialna dziura w Desmosie
prompt: 'Po wpisaniu do Desmosa funkcji $f(x) = \frac{x^2 - 9}{x - 3}$ oraz stałej $y = 6$ oba wykresy wyglądają na ekranie tak, jakby przecinały się w punkcie $(3, 6)$. Rozstrzygnij algebraicznie, ile rozwiązań ma równanie $\frac{x^2 - 9}{x - 3} = 6$, i wyjaśnij, skąd wzięło się złudzenie na ekranie.'
hint: 'Zacznij od wyznaczenia dziedziny wyrażenia po lewej stronie! Czy wolno podstawić $x = 3$?'
idea: 'Ekran rysuje wykres z pikseli i nie pokazuje pojedynczych brakujących punktów. Algebra zaczyna od dziedziny – mianownik nie może być zerem. Potem upraszczamy ułamek i sprawdzamy, czy kandydat na rozwiązanie należy do dziedziny.'
steps:
  - text: 'Mianownik nie może być zerem: $x - 3 \neq 0$, czyli $D = \mathbb{R} \setminus \{3\}$.'
    eq: '\frac{x^2 - 9}{x - 3} = 6'
    op: 'Rozkładamy licznik: $x^2 - 9 = (x - 3)(x + 3)$'
    why: 'Wzór na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$ dla $a = x$ i $b = 3$.'
  - eq: '\frac{(x - 3)(x + 3)}{x - 3} = 6'
    op: 'Skracamy przez $(x - 3)$'
    why: 'Wolno tylko dlatego, że w dziedzinie $x - 3 \neq 0$: skracanie to dzielenie licznika i mianownika przez tę samą niezerową liczbę.'
  - eq: 'x + 3 = 6'
    op: 'Odejmujemy $3$ od obu stron'
  - eq: 'x = 3'
    op: 'Sprawdzamy dziedzinę: $3 \notin D$ – odrzucamy'
    why: 'Skracając, założyliśmy $x \neq 3$, a jedyny kandydat łamie to założenie. Dla $x = 3$ lewa strona to $\frac{0}{0}$ – wyrażenie bez wartości.'
final: 'x \in \emptyset'
result: 'Równanie **nie ma żadnego rozwiązania** ($x \in \emptyset$). Na wykresie w punkcie $(3, 6)$ znajduje się pojedyncza „dziura” o zerowej szerokości, której ekran nie potrafi domyślnie narysować jako przerwy w linii – dopiero algebraiczna kontrola dziedziny ratuje przed błędem.'
```

```reveal
title: Zadanie 2 – Mini-audyt reklamy kursu
prompt: 'Reklama kursu głosi: „Zdawalność naszych kursantów wzrosła z $80\%$ do $84\%$ – to wzrost aż o $4\%$!”. Do tekstu dołączono wykres słupkowy z osią pionową zaczynającą się od $78\%$. Wskaż błąd rachunkowy w tekście, oblicz rzeczywisty wzrost procentowy (względny) oraz ustal, ile razy wyższy wydaje się nowy słupek na zmanipulowanym wykresie.'
hint: 'Rozróżnij różnicę w punktach procentowych od wzrostu względnego $\frac{\text{zmiana}}{\text{wartość początkowa}} \cdot 100\%$. Dla słupków oblicz ich wysokości ponad uciętą podstawę $78\%$.'
idea: 'Trzy pytania, trzy różne rachunki: różnica dwóch wartości procentowych to punkty procentowe, wzrost względny to przyrost podzielony przez wartość początkową, a wysokość słupka na uciętej osi liczy się od jej dolnej krawędzi, nie od zera.'
parts:
  - label: 'a) błąd w tekście'
    task: '84\% - 80\%'
    idea: 'Różnica dwóch wartości procentowych to punkty procentowe. Reklama nazywa ją „procentami” – i to jest błąd: wzrost wynosi $4\text{ p.p.}$, a nie $4\%$.'
    final: '84\% - 80\% = 4\text{ p.p.}'
  - label: 'b) rzeczywisty wzrost względny'
    task: '\frac{84 - 80}{80} \cdot 100\%'
    idea: 'Wzrost względny odnosimy do wartości początkowej: jaką częścią dawnych $80\%$ jest przyrost $4$?'
    steps:
      - eq: '\frac{84 - 80}{80} \cdot 100\% = \frac{4}{80} \cdot 100\%'
        op: 'Skracamy: $\frac{4}{80} = \frac{1}{20} = 0{,}05$'
        why: 'Licznik i mianownik dzielimy przez $4$ – wartość ułamka się nie zmienia.'
    final: '0{,}05 \cdot 100\% = 5\%'
  - label: 'c) zniekształcenie na wykresie'
    task: '\frac{h_2}{h_1}'
    idea: 'Oko porównuje wysokości słupków, a na uciętej osi liczą się one od dolnej krawędzi $78\%$, a nie od $0\%$. Od obu wyników odejmujemy więc $78$.'
    steps:
      - eq: 'h_1 = 80 - 78 = 2'
        op: 'Tak samo drugi słupek'
      - eq: 'h_2 = 84 - 78 = 6'
        op: 'Porównujemy wysokości ilorazem'
        why: 'Pytanie brzmi „ile razy wyższy”, więc dzielimy, a nie odejmujemy.'
    final: '\frac{h_2}{h_1} = \frac{6}{2} = 3'
result: 'Błąd w reklamie polega na pomyleniu punktów procentowych ($4\text{ p.p.}$) z procentami. Rzeczywisty wzrost względny wynosi **$5\%$**, natomiast na wykresie uciętym na $78\%$ nowy słupek wydaje się aż **$3$ razy wyższy**.'
```

## Rozpoznaj pułapkę cyfrową lub medialną

```match
title: Połącz opisaną sytuację z właściwą nazwą błędu lub ograniczenia
pairs:
  - { left: 'Wykres słupkowy zarobków zaczyna oś pionową od $4\,500\text{ zł}$ zamiast od $0\text{ zł}$', right: 'ucięta oś pionowa – optyczne powiększenie różnicy' }
  - { left: 'Dla $f(x) = \frac{x^2 - 1}{x - 1}$ aplikacja rysuje gładką prostą bez przerwy w $x = 1$', right: 'niewidzialna dziura w dziedzinie wykresu' }
  - { left: 'Nagłówek: „Podatek wzrósł z $5\%$ do $7\%$, czyli o $2\%$”', right: 'mylenie punktów procentowych z procentami' }
  - { left: 'Dziewięć mieszkań za $400\text{ tys. zł}$ i jeden pałac za $10\text{ mln zł}$ dają średnią $1{,}36\text{ mln zł}$', right: 'średnia zniekształcona przez wartość odstającą (brak mediany)' }
  - { left: 'Kalkulator graficzny podaje dodatni pierwiastek równania $x^2 = 3$ jako $1{,}732$', right: 'zaokrąglenie zamiast dokładnej liczby niewymiernej' }
```

## Sprawdź się

```quiz
title: Sprawdź swoją odporność na błędy cyfrowe i manipulacje medialne
questions:
  - question: 'Co zobaczysz w GeoGebrze lub Desmosie dla funkcji $f(x) = a(x - p)^2 + q$, jeśli ustawisz suwak $a$ dokładnie na $a = 0$ (przy np. $p = 2$, $q = 5$)?'
    options:
      - text: 'Pionową prostą $x = 2$, ponieważ oś symetrii przejmuje cały wykres.'
        feedback: 'Po podstawieniu $a = 0$ cały składnik kwadratowy znika i dla każdego $x$ zostaje stała wartość $f(x) = 5$, czyli pozioma prosta.'
      - text: 'Bardzo wąską parabolę skierowaną w górę.'
        feedback: 'Im mniejsze $\lvert a \rvert$, tym parabola staje się SZERSZA, aż dla $a = 0$ całkowicie się rozprostowuje w poziomą prostą.'
      - text: 'Pusty układ współrzędnych, bo dla $a = 0$ dziedzina jest pusta.'
        feedback: 'Dla $a = 0$ wzór daje $f(x) = 5$, co jest zupełnie poprawną funkcją stałą określoną dla każdego $x \in \mathbb{R}$.'
      - text: 'Poziomą prostą $y = 5$, ponieważ wyraz $a(x - p)^2$ znika i funkcja przestaje być kwadratowa.'
        correct: true
    explanation: 'Podstawienie $a = 0$ do $a(x - p)^2 + q$ zeruje cały czynnik kwadratowy i pozostawia funkcję stałą $f(x) = q$. To najlepszy wizualny dowód, dlaczego w definicji funkcji kwadratowej wymagamy $a \neq 0$.'

  - question: 'Dlaczego nie wolno bezkrytycznie ufać punktowi przecięcia wykresów $y = \frac{x^2 - 16}{x - 4}$ i $y = 8$ odczytanemu z ekranu aplikacji graficznej?'
    options:
      - text: 'Ponieważ aplikacje graficzne nie potrafią rysować prostych poziomych typu $y = 8$.'
        feedback: 'Proste poziome aplikacje rysują bez najmniejszego problemu – kłopot leży w punkcie $x = 4$ wykluczonym z dziedziny ułamka.'
      - text: 'Ponieważ aplikacja może nie pokazać jednopunktowej dziury w dziedzinie przy $x = 4$, przez co $x = 4$ wygląda na rozwiązanie, choć jest poza dziedziną.'
        correct: true
      - text: 'Ponieważ wyrażenie $\frac{x^2 - 16}{x - 4}$ nie istnieje dla żadnej liczby dodatniej.'
        feedback: 'Wyrażenie istnieje dla wszystkich liczb rzeczywistych z wyjątkiem jednej: $x = 4$.'
      - text: 'Ponieważ licznik $x^2 - 16$ nie dzieli się przez $x - 4$.'
        feedback: 'Licznik rozkłada się ze wzoru na różnicę kwadratów jako $(x - 4)(x + 4)$, jednak skrócenie przez $(x - 4)$ wolno wykonać wyłącznie dla $x \neq 4$.'
    explanation: 'Dla $x = 4$ mianownik wynosi zero, więc $4 \notin D$. Pojedynczy brakujący punkt nie zajmuje żadnej szerokości na ekranie, dlatego wykres wygląda jak ciągła linia – tylko analiza dziedziny wykrywa pułapkę.'

  - question: 'Stopa zwrotu z pewnej inwestycji spadła z $10\%$ do $8\%$. Który opis tej zmiany jest matematycznie poprawny?'
    options:
      - text: 'Spadła o $2\%$, co oznacza spadek o $20$ punktów procentowych.'
        feedback: 'Odwrotnie! Zwykła różnica $10 - 8 = 2$ to punkty procentowe (p.p.), a zmiana względna $\frac{2}{10} \cdot 100\% = 20\%$ to procenty.'
      - text: 'Spadła o $2$ punkty procentowe, czyli również o $2\%$.'
        feedback: 'Spadek o $2\%$ z $10\%$ dałby $10\% - 0{,}2\% = 9{,}8\%$, a nie $8\%$. Zmiana względna to $\frac{10 - 8}{10} \cdot 100\% = 20\%$.'
      - text: 'Spadła o $2$ punkty procentowe, co oznacza spadek względny o $20\%$.'
        correct: true
      - text: 'Spadła o $25\%$, ponieważ $2$ stanowi czwartą część liczby $8$.'
        feedback: 'Wzrost lub spadek procentowy zawsze odnosimy do wartości POCZĄTKOWEJ ($10\%$), a nie końcowej ($8\%$): $\frac{2}{10} = 20\%$.'
    explanation: 'Różnica między $10\%$ a $8\%$ to $2$ punkty procentowe. Względem wartości początkowej $10\%$ jest to spadek o $\frac{10 - 8}{10} \cdot 100\% = 20\%$.'

  - question: 'Na wykresie słupkowym z osią pionową uciętą na poziomie $50\%$ pokazano wyniki dwóch klas: klasa A ma $52\%$, a klasa B ma $58\%$. Ile razy wyższy jest słupek klasy B od słupka klasy A na tym zmanipulowanym rysunku?'
    options:
      - text: '$3$ razy wyższy'
        feedback: 'Policz wysokości ponad linią bazową $50\%$: klasa A ma $52 - 50 = 2$ jednostki, a klasa B ma $58 - 50 = 8$ jednostek. Ile to $8 : 2$?'
      - text: 'Około $1{,}12$ razy wyższy'
        feedback: 'Stosunek $\frac{58}{52} \approx 1{,}12$ to PRAWDZIWY stosunek wyników (taki byłby na uczciwym wykresie od zera), a pytanie dotyczy zmanipulowanego rysunku od $50\%$!'
      - text: '$4$ razy wyższy'
        correct: true
      - text: '$6$ razy wyższy'
        feedback: 'Liczba $6$ to różnica wyników ($58 - 52 = 6\text{ p.p.}$), a nie iloraz wysokości słupków ponad poziomem $50\%$.'
    explanation: 'Ponad uciętą podstawą $50\%$ słupek klasy A ma wysokość $52 - 50 = 2$ jednostki, a słupek klasy B ma wysokość $58 - 50 = 8$ jednostek. Słupek B jest $\frac{8}{2} = 4$ razy wyższy, choć prawdziwa przewaga to zaledwie $6\text{ p.p.}$'
```

## Podsumowanie

- **Suwaki w GeoGebrze i Desmosie** pozwalają błyskawicznie zobaczyć wpływ parametrów: $a$ steruje ramionami (dla $a = 0$ parabola staje się prostą), $p$ i $q$ przesuwają wykres sztywno w poziomie i pionie, a $b$ przesuwa wierzchołek po odwróconej paraboli.
- **Graficzne sprawdzanie równań:** rozwiązanie równania $L(x) = P(x)$ to pierwsza współrzędna ($x$) punktu przecięcia wykresów $y = L(x)$ i $y = P(x)$.
- **Krytycyzm wobec ekranu:** aplikacje zaokrąglają liczby niewymierne, zależą od skali widoku i często nie pokazują jednopunktowych dziur w dziedzinie – dlatego algebraiczna kontrola dziedziny jest zawsze obowiązkowa.
- **BHP czytania wykresów w mediach:** na wykresie słupkowym sprawdzaj, czy oś zaczyna się od zera, a na osi czasu – czy odstępy między datami są równe.
- **BHP czytania liczb w nagłówkach:** odróżniaj punkty procentowe (różnica) od procentów (zmiana względna do wartości początkowej) oraz pamiętaj, że pojedyncza wartość odstająca potrafi mocno zniekształcić średnią – pytaj o medianę!
