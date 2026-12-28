---
title: 'Funkcja logarytmiczna oraz symetrie wykresów y = −f(x) i y = f(−x)'
requirements: ["V.1"]
minutes: 45
status: szkic
goals:
  - naszkicujesz wykres funkcji logarytmicznej dla podstawy większej od jedynki oraz dla podstawy z przedziału od zera do jedynki i odczytasz z niego wszystkie własności funkcji,
  - wykorzystasz monotoniczność i dziedzinę funkcji logarytmicznej do rozwiązywania prostych równań oraz nierówności logarytmicznych,
  - naszkicujesz wykresy funkcji y = −f(x) oraz y = f(−x) na podstawie wykresu y = f(x) i określisz ich wpływ na dziedzinę, zbiór wartości, miejsca zerowe oraz monotoniczność,
  - wykorzystasz kalkulator graficzny do stawiania hipotez o wykresach, ich sprawdzania oraz znajdowania kontrprzykładów.
keywords: [funkcja logarytmiczna, asymptota pionowa, monotoniczność, symetria względem osi OX, symetria względem osi OY, przekształcenia wykresów, hipoteza matematyczna, kontrprzykład]
---

## Od pytania „ile będzie?” do pytania „po jakim czasie?”

Wyobraź sobie hodowlę bakterii, w której liczba komórek podwaja się co godzinę. Jeśli na początku jest $1$ komórka, to po $t$ godzinach populacja wynosi $N = 2^t$. Tę zależność opisuje funkcja wykładnicza: podajesz czas $t$, a wzór zwraca liczebność $N$.

W laboratorium i technice równie często pada pytanie **odwrotne**: pod mikroskopem widzimy $N$ komórek – ile godzin upłynęło od startu? Aby odpowiedzieć, używamy **logarytmu** (wykładnika potęgi, do której trzeba podnieść podstawę, aby otrzymać daną liczbę):

$$
t = \log_2 N
$$

Ta sama zależność opisuje skalę decybeli w akustyce, skalę pH w chemii, skalę siły trzęsień ziemi oraz szybkość algorytmów wyszukiwania w informatyce. Gdy dla każdej dodatniej liczby rzeczywistej $x > 0$ przyporządkujemy jej logarytm przy ustalonej podstawie $a > 0$ ($a \neq 1$), otrzymujemy **funkcję logarytmiczną** $f(x) = \log_a x$ – jest ona **funkcją odwrotną** do funkcji wykładniczej $y = a^x$, czyli zamienia miejscami jej wejście i wyjście.

W tej lekcji poznasz wykres i własności funkcji logarytmicznej oraz dwa przekształcenia lustrzane wykresów: odbicia względem osi $OX$ oraz osi $OY$. Przekonasz się, że wykres malejącej funkcji logarytmicznej o podstawie $\frac{1}{a}$ (dla $a > 1$) jest **dokładnym odbiciem lustrzanym** wykresu rosnącej funkcji o podstawie $a$.

```recap
title: Zanim zaczniesz – przypomnij sobie funkcje i przesunięcia
prompt: Funkcja logarytmiczna i symetrie wykresów opierają się na własnościach funkcji z zakresu podstawowego. Rozwiń potrzebną kartę.
tabs:
  - label: Własności funkcji z wykresu
    text: 'Dziedzinę $D$ odczytujemy jako rzut wykresu na oś $OX$, zbiór wartości $ZW$ jako rzut wykresu na oś $OY$, a miejsca zerowe to pierwsze współrzędne punktów przecięcia wykresu z osią $OX$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu (klasa I)
  - label: Przesuwanie wykresu o wektor
    text: 'Wykres funkcji $y = f(x - p) + q$ powstaje przez przesunięcie wykresu $y = f(x)$ o wektor $\vec{u} = [p, q]$: o $p$ wzdłuż osi $OX$ oraz o $q$ wzdłuż osi $OY$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Wróć do przesuwania wykresów (klasa II)
  - label: Funkcja wykładnicza
    text: 'Funkcja wykładnicza $y = a^x$ (dla $a > 0$, $a \neq 1$) ma dziedzinę $\mathbb{R}$, zbiór wartości $(0, +\infty)$, przechodzi przez punkt $(0, 1)$, rośnie dla $a > 1$ i maleje dla $0 < a < 1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Wróć do funkcji wykładniczej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W funkcji logarytmicznej $y = \log_a x$ zmienne $x$ i $y$ zamieniają się rolami względem funkcji wykładniczej $y = a^x$. Dawna dziedzina $\mathbb{R}$ staje się zbiorem wartości, dawny zbiór wartości $(0, +\infty)$ staje się dziedziną, a punkt $(0, 1)$ przechodzi w punkt $(1, 0)$.'
```

## Funkcja logarytmiczna: od tabeli wartości do wszystkich własności

Zamiast uczyć się własności funkcji logarytmicznej na pamięć, zbudujmy tabelę wartości dla dwóch konkretnych przykładów: $f(x) = \log_2 x$ (podstawa większa od $1$) oraz $g(x) = \log_{\frac{1}{2}} x$ (podstawa z przedziału $(0, 1)$).

| Argument $x$ | $\frac{1}{8}$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $f(x) = \log_2 x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| $g(x) = \log_{\frac{1}{2}} x$ | $3$ | $2$ | $1$ | $0$ | $-1$ | $-2$ | $-3$ |

Z obu wierszy tabeli natychmiast wynikają cztery kluczowe własności:

1. **Tylko dodatnie argumenty:** w tabeli nie ma zera ani liczb ujemnych, ponieważ logarytm istnieje wyłącznie dla $x > 0$. Cały wykres leży po prawej stronie osi $OY$.
2. **Wspólny punkt $(1, 0)$:** dla każdej dozwolonej podstawy $a$ zachodzi $a^0 = 1$, więc $\log_a 1 = 0$. Wykres każdej funkcji $y = \log_a x$ przecina oś $OX$ w punkcie $(1, 0)$.
3. **Asymptota pionowa $x = 0$:** jest to pionowa prosta graniczna, do której wykres zbliża się dowolnie blisko, lecz nigdy jej nie przecina. Gdy $x$ zbliża się do zera ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$), wartości $f(x) = \log_2 x$ spadają bez ograniczenia ($-1, -2, -3, \dots$), a wartości $g(x) = \log_{\frac{1}{2}} x$ rosną bez ograniczenia.
4. **Dwa przeciwne kierunki monotoniczności:** dla $a = 2 > 1$ wartości funkcji stale rosną, a dla $a = \frac{1}{2} \in (0, 1)$ wartości stale maleją. Co więcej, dla każdego $x > 0$ zachodzi $g(x) = -f(x)$.

Sprawdź wszystkie cztery własności na interaktywnym wykresie, przesuwając suwak podstawy $a$.

```scene
model: matematyka/wykres-funkcji
title: Wykres funkcji logarytmicznej
caption: 'Biały wykres to $f(x) = \log_a x$. Zmieniaj podstawę $a$ suwakiem i patrz, co zostaje bez zmian: punkt $(1, 0)$, asymptota $x = 0$ i punkt $(a, 1)$.'
height: 480
params: { funkcja: logarytm, podstawa: 2, odbicie: brak, p: 0, px: 0, porownaj: 0, srodek: 3 }
controls:
  - { id: podstawa, label: 'Podstawa a', type: slider, min: 0.1, max: 5, step: 0.1, value: 2 }
  - id: porownaj
    label: 'Druga funkcja'
    type: choice
    value: 0
    options: [{ value: 0, label: 'brak' }, { value: 10, label: 'log₁₀ x' }]
steps:
  - title: Punkty z tabeli
    text: 'Wykres $\log_2 x$ przechodzi przez punkty z tabeli: $(\frac{1}{2}, -1)$, $(1, 0)$, $(2, 1)$, $(4, 2)$, $(8, 3)$. Leży w całości na prawo od osi $OY$.'
    focus: wykres
    state: { podstawa: 2, porownaj: 0 }
  - title: Asymptota x = 0
    text: 'Dla $x = \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$ wartości spadają bez końca. Krzywa przywiera do osi $OY$, ale jej nie przecina.'
    focus: asymptota
    state: { podstawa: 2, porownaj: 0 }
  - title: Podstawa 1/2
    text: 'Dla $a = \frac{1}{2}$ wykres maleje. Nadal przechodzi przez $(1, 0)$, a punkt $(a, 1)$ to teraz $(\frac{1}{2}, 1)$.'
    focus: punkt-a-1
    state: { podstawa: 0.5, porownaj: 0 }
  - title: Wspólny punkt (1, 0)
    text: 'Przesuwaj suwak podstawy. Każda krzywa przechodzi przez $(1, 0)$, bo $a^0 = 1$. Dla $a = 1$ wykres znika – logarytm o podstawie $1$ nie istnieje.'
    focus: punkt-1-0
    state: { podstawa: 3, porownaj: 0 }
  - title: Większa podstawa – niżej?
    text: 'Fioletowy wykres to $\log_{10} x$. Dla $x > 1$ leży niżej niż $\log_2 x$, ale dla $x < 1$ – wyżej: $\log_{10} 0{,}5 \approx -0{,}30 > -1 = \log_2 0{,}5$. Krzywe zamieniają się miejscami w $(1, 0)$.'
    focus: drugi
    state: { podstawa: 2, porownaj: 10 }
parts:
  - id: wykres
    name: Wykres f(x) = logₐ x
    text: 'Zbiór punktów $(x, \log_a x)$ dla $x > 0$.'
  - id: asymptota
    name: Asymptota x = 0
    text: 'Oś $OY$ – wykres zbliża się do niej dowolnie blisko, ale jej nie przecina.'
  - id: punkt-1-0
    name: Punkt (1, 0)
    text: 'Wspólny punkt wszystkich wykresów $\log_a x$, bo $\log_a 1 = 0$.'
  - id: punkt-a-1
    name: Punkt (a, 1)
    text: 'Bo $\log_a a = 1$ – zdradza podstawę.'
  - id: drugi
    name: Druga funkcja
    text: 'Wykres o innej podstawie do porównania.'
  - id: os-x
    name: Oś x
    text: 'Dziedzina: tylko $x > 0$.'
  - id: os-y
    name: Oś y
    text: 'Zbiór wartości: wszystkie liczby rzeczywiste.'
```

```text
    y
    ^
  3 | * g(1/8)=3                                            * f(8)=3
  2 |  * g(1/4)=2                          * f(4)=2
  1 |   * g(1/2)=1        * f(2)=1
----+-----*---------------+----------------+----------------+---> x
  0 |     (1, 0)          2                4                8
 -1 |   * f(1/2)=-1       * g(2)=-1
 -2 |  * f(1/4)=-2                         * g(4)=-2
 -3 | * f(1/8)=-3                                           * g(8)=-3
    |
    asymptota pionowa: prosta x = 0 (oś OY)
```

Geometrycznie wykres funkcji $y = \log_a x$ jest odbiciem wykresu funkcji wykładniczej $y = a^x$ względem prostej $y = x$, ponieważ zamiana równania $y = a^x$ na $x = a^y$ (równoważne $y = \log_a x$) zamienia miejscami współrzędne każdego punktu wykresu: $(p, q) \mapsto (q, p)$.

```callout
kind: definicja
title: Funkcja logarytmiczna i jej własności
text: |
  **Funkcją logarytmiczną** o podstawie $a$ (gdzie $a > 0$ oraz $a \neq 1$) nazywamy funkcję określoną wzorem:

  $$
  f(x) = \log_a x \qquad \text{dla każdego } x \in (0, +\infty)
  $$

  Jej najważniejsze własności:
  - **Dziedzina:** $D = (0, +\infty)$.
  - **Zbiór wartości:** $ZW = \mathbb{R}$.
  - **Miejsce zerowe:** jedyne miejsce zerowe to $x_0 = 1$ (wykres przechodzi przez $(1, 0)$ oraz $(a, 1)$).
  - **Asymptota pionowa:** prosta $x = 0$ (oś $OY$).
  - **Monotoniczność:** dla $a > 1$ funkcja jest **rosnąca**, a dla $0 < a < 1$ funkcja jest **malejąca** w całej dziedzinie.
  - **Różnowartościowość:** każdą wartość rzeczywistą funkcja przyjmuje dokładnie raz.
```

Monotoniczność pozwala rozwiązywać nierówności logarytmiczne bez zgadywania:

- Dla $a > 1$ (funkcja rosnąca) przy opuszczaniu logarytmów **zwrot nierówności pozostaje bez zmian**.
- Dla $0 < a < 1$ (funkcja malejąca) przy opuszczaniu logarytmów **zwrot nierówności odwraca się na przeciwny**.

Prześledź tę zasadę krok po kroku dla podstawy ułamkowej $\frac{1}{3}$.

```derivation
title: Nierówność logarytmiczna z podstawą mniejszą od 1
intro: 'Rozwiązujemy nierówność $\log_{\frac{1}{3}}(2x - 5) > -2$.'
idea: 'Logarytm istnieje tylko dla liczby dodatniej – stąd dziedzina. Potem obie strony zapisujemy jako logarytmy o tej samej podstawie i porównujemy liczby pod logarytmami. Podstawa $\frac{1}{3}$ jest mniejsza od $1$, więc funkcja $\log_{\frac{1}{3}}$ maleje: większy logarytm ma **mniejsza** liczba, czyli przy opuszczaniu logarytmów zwrot nierówności się odwraca.'
parts:
  - label: 'Dziedzina'
    task: '2x - 5 > 0'
    steps:
      - eq: '2x - 5 > 0'
        op: 'Dodajemy $5$ do obu stron'
        why: 'Liczba logarytmowana musi być dodatnia: logarytm pyta, do jakiej potęgi podnieść $\frac{1}{3}$, a potęga liczby dodatniej nigdy nie jest zerem ani liczbą ujemną.'
      - eq: '2x > 5'
        op: 'Dzielimy obie strony przez $2$'
    final: 'x > \frac{5}{2}'
  - label: 'Nierówność'
    task: '\log_{\frac{1}{3}}(2x - 5) > -2'
    steps:
      - eq: '\log_{\frac{1}{3}}(2x - 5) > -2'
        op: 'Zapisujemy $-2$ jako logarytm o podstawie $\frac{1}{3}$'
        why: '$\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$, więc $-2 = \log_{\frac{1}{3}} 9$. Dopiero dwa logarytmy o tej samej podstawie można porównać przez liczby pod nimi.'
      - eq: '\log_{\frac{1}{3}}(2x - 5) > \log_{\frac{1}{3}} 9'
        op: 'Opuszczamy logarytmy i odwracamy zwrot: $>$ zmienia się w $<$'
        why: 'Funkcja $t \mapsto \log_{\frac{1}{3}} t$ jest malejąca: im większa liczba, tym mniejszy jej logarytm (np. $\log_{\frac{1}{3}} 3 = -1$, a $\log_{\frac{1}{3}} 9 = -2$). Większy logarytm ma więc mniejsza liczba pod nim.'
      - eq: '2x - 5 < 9'
        op: 'Dodajemy $5$ do obu stron'
      - eq: '2x < 14'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'x < 7'
        op: 'Bierzemy część wspólną z dziedziną $x > \frac{5}{2}$'
        why: 'Rozwiązaniem może być tylko liczba, dla której logarytm istnieje. Bez dziedziny przyjęlibyśmy np. $x = 0$, a $\log_{\frac{1}{3}}(-5)$ nie istnieje.'
    final: 'x \in \left(\frac{5}{2},\; 7\right)'
result: 'Zbiorem rozwiązań nierówności $\log_{\frac{1}{3}}(2x - 5) > -2$ jest przedział otwarty $\left(\frac{5}{2},\; 7\right)$.'
```

## Symetrie wykresów względem osi OX i osi OY

**Symetria osiowa** względem wybranej prostej to dokładne odbicie lustrzane wykresu po drugiej stronie tej prostej. W przeciwieństwie do **symetrii środkowej** względem początku układu $(0, 0)$ (która zmienia znaki obu współrzędnych naraz), odbicie względem jednej osi zmienia znak tylko jednej współrzędnej.

Aby nigdy nie pomylić wzorów $y = -f(x)$ oraz $y = f(-x)$, prześledź los **jednego konkretnego punktu** $P = (4, 2)$ leżącego na wykresie funkcji $f(x) = \log_2 x$ (ponieważ $f(4) = 2$):

1. **Funkcja $g(x) = -f(x)$:** dla tego samego argumentu $x = 4$ funkcja oblicza $f(4) = 2$, a potem zmienia znak wyniku na $-2$. Punkt $(4, 2)$ przenosi się na punkt $(4, -2)$ – pierwsza współrzędna pozostaje bez zmian, a druga zmienia znak. To jest **symetria osiowa względem osi $OX$**.
2. **Funkcja $h(x) = f(-x)$:** pytamy, jaki argument $x$ trzeba wstawić do $f(-x)$, aby w nawiasie znowu pojawiła się liczba $4$? Musimy podstawić $x = -4$, ponieważ $-(-4) = 4$. Wtedy $h(-4)$ daje $f(4)$, czyli $2$. Punkt $(4, 2)$ przenosi się na punkt $(-4, 2)$ – druga współrzędna pozostaje bez zmian, a pierwsza zmienia znak. To jest **symetria osiowa względem osi $OY$**.

```recap
title: Powiązanie z symetriami punktów w geometrii analitycznej
prompt: Przekształcenia wykresów y = −f(x) i y = f(−x) to dokładnie te same symetrie punktów, które znasz z układu współrzędnych.
tabs:
  - label: Symetrie punktu w układzie
    text: 'Odbicie punktu $P = (x_0, y_0)$ względem osi $OX$ daje punkt $P'' = (x_0, -y_0)$. Odbicie tego samego punktu względem osi $OY$ daje punkt $P'''' = (-x_0, y_0)$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do symetrii w układzie współrzędnych
  - label: Jak to się łączy z wykresami funkcji?
    text: 'Wykres funkcji to zbiór wszystkich punktów $(x, f(x))$. Odbicie każdego punktu względem osi $OX$ daje punkty $(x, -f(x))$, czyli wykres $y = -f(x)$. Odbicie każdego punktu względem osi $OY$ daje punkty $(-x, f(x))$, czyli wykres $y = f(-x)$.'
```

```callout
kind: definicja
title: Symetrie wykresu funkcji y = f(x) względem osi układu
text: |
  - Wykres funkcji $g(x) = -f(x)$ powstaje przez przekształcenie wykresu funkcji $y = f(x)$ w **symetrii osiowej względem osi $OX$**. Każdy punkt $(x_0, y_0)$ przechodzi w punkt $(x_0, -y_0)$.
  - Wykres funkcji $h(x) = f(-x)$ powstaje przez przekształcenie wykresu funkcji $y = f(x)$ w **symetrii osiowej względem osi $OY$**. Każdy punkt $(x_0, y_0)$ przechodzi w punkt $(-x_0, y_0)$.
```

Sprawdź w tabeli, jak oba odbicia lustrzane zmieniają własności dowolnej funkcji $f$:

| Własność funkcji $f$ | Funkcja $g(x) = -f(x)$ (symetria względem osi $OX$) | Funkcja $h(x) = f(-x)$ (symetria względem osi $OY$) |
| :--- | :--- | :--- |
| Obraz punktu $(x_0, y_0)$ | $(x_0,\; -y_0)$ | $(-x_0,\; y_0)$ |
| Dziedzina $D$ | **Bez zmian** ($D_g = D_f$) | **Odbita względem $0$:** $x \in D_h \iff -x \in D_f$ |
| Zbiór wartości $ZW$ | **Odbity względem $0$:** $y \in ZW_g \iff -y \in ZW_f$ | **Bez zmian** ($ZW_h = ZW_f$) |
| Miejsca zerowe | **Bez zmian** (punkty na osi $OX$ są stałe) | **Przeciwne znaki:** $x_0 \mapsto -x_0$ |
| Przecięcie z osią $OY$ (jeśli $0 \in D_f$) | Przeciwna druga współrzędna ($y$): $(0, y_0) \mapsto (0, -y_0)$ | **Bez zmian** (punkty na osi $OY$ są stałe) |
| Monotoniczność | **Odwraca się** (rosnąca $\leftrightarrow$ malejąca) | **Odwraca się** na odbitym przedziale (rosnąca $\leftrightarrow$ malejąca) |

Wzór na wykładnik w podstawie z poprzedniej lekcji wyjaśnia natychmiast, dlaczego wykresy $y = \log_2 x$ oraz $y = \log_{\frac{1}{2}} x$ są względem siebie symetryczne:

```derivation
title: Dlaczego wykres y = log₁/₂(x) jest odbiciem y = log₂(x) względem osi OX?
task: '\log_{\frac{1}{2}} x = -\log_2 x'
idea: 'Podstawę $\frac{1}{2}$ zapisujemy jako potęgę dwójki: $\frac{1}{2} = 2^{-1}$. Z poprzedniej lekcji $\log_{a^k} x = \frac{1}{k}\log_a x$ – gdy podstawę podnosimy do potęgi $k$, do tej samej liczby dochodzimy $k$ razy mniejszym wykładnikiem. Wyjdzie wzór $-f(x)$ dla $f(x) = \log_2 x$, a to odbicie wykresu względem osi $OX$.'
steps:
  - eq: '\log_{\frac{1}{2}} x = \log_{2^{-1}} x'
    op: 'Stosujemy $\log_{a^k} x = \frac{1}{k}\log_a x$ dla $a = 2$ i $k = -1$'
    why: 'Jeśli $(2^{-1})^y = x$, to $2^{-y} = x$ – wykładnik przy samej dwójce to $-y$. Logarytm o podstawie $2^{-1}$ jest więc liczbą przeciwną do logarytmu o podstawie $2$; to właśnie czynnik $\frac{1}{-1}$.'
  - eq: '\log_{2^{-1}} x = \frac{1}{-1}\log_2 x'
    op: 'Upraszczamy $\frac{1}{-1} = -1$'
final: '\log_{\frac{1}{2}} x = -\log_2 x'
result: 'Dla każdego $x > 0$ zachodzi $\log_{\frac{1}{2}} x = -\log_2 x$. Wykres funkcji $y = \log_{\frac{1}{2}} x$ powstaje zatem dokładnie przez odbicie wykresu $y = \log_2 x$ względem osi $OX$.'
```

Zwróć uwagę na funkcję $y = \log_2(-x)$. Zapis ten jest całkowicie poprawny: minus nie oznacza liczby ujemnej, lecz **liczbę przeciwną do $x$**. Warunek dziedziny brzmi $-x > 0$, czyli $x < 0$. Na przykład dla argumentu $x = -4$ liczba $-x$ wynosi $4$, więc wartość logarytmu wynosi $\log_2 4$, czyli $2$. Wykres $y = \log_2(-x)$ leży w całości po **lewej** stronie osi $OY$ jako odbicie wykresu $y = \log_2 x$ względem osi $OY$.

Szczególną ostrożność zachowaj przy łączeniu symetrii względem osi $OY$ z przesunięciem poziomym. Prześledź taki przykład krok po kroku, a potem sprawdź oba lustra i przesunięcie w interaktywnej scenie.

```derivation
title: Kolejność przekształceń dla funkcji g(x) = log₂(−x + 3)
intro: 'Wyznaczamy dziedzinę, asymptotę pionową, miejsce zerowe oraz kolejność przekształceń od wykresu $f(x) = \log_2 x$ do wykresu $g(x) = \log_2(-x + 3)$.'
idea: 'Dziedzinę daje warunek „liczba logarytmowana dodatnia”. Kolejność przekształceń odczytamy, wyłączając minus przed nawias: $-x + 3 = -(x - 3)$ – wtedy widać odbicie względem osi $OY$ i przesunięcie. Na koniec sprawdzamy jeden punkt przez podstawienie.'
parts:
  - label: 'Dziedzina i asymptota'
    task: '-x + 3 > 0'
    steps:
      - eq: '-x + 3 > 0'
        op: 'Dodajemy $x$ do obu stron'
        why: 'Liczba logarytmowana musi być dodatnia. Dodając $x$, unikamy dzielenia przez $-1$ i odwracania znaku.'
      - eq: '3 > x'
        op: 'Brzeg dziedziny wyznacza asymptotę pionową'
        why: 'Gdy $x$ zbliża się do $3$, liczba $-x + 3$ zbliża się do $0$, a jej logarytm spada do $-\infty$ – wykres przylega do prostej $x = 3$.'
    final: 'D_g = (-\infty,\; 3), \quad \text{asymptota: } x = 3'
  - label: 'Przekształcenia'
    task: 'g(x) = \log_2(-x + 3)'
    steps:
      - eq: 'g(x) = \log_2(-x + 3)'
        op: 'Wyłączamy minus przed nawias w argumencie'
        why: 'Zamiana $x$ na $-x$ to odbicie względem osi $OY$, a zamiana $x$ na $x - 3$ – przesunięcie o $3$ w prawo. Postać $-(x - 3)$ pokazuje, w jakiej kolejności je wykonać.'
      - eq: 'g(x) = \log_2\bigl(-(x - 3)\bigr)'
        op: 'Odczytujemy dwa przekształcenia wykresu $y = \log_2 x$'
        why: 'Najpierw odbicie względem osi $OY$ daje $y = \log_2(-x)$. Potem w miejsce $x$ wstawiamy $x - 3$ i dostajemy $\log_2\bigl(-(x - 3)\bigr)$ – to przesunięcie o $3$ w prawo. Punkt $(-1, 0)$ przechodzi w $(2, 0)$, a asymptota $x = 0$ w $x = 3$.'
    final: '\log_2 x \ \xrightarrow{\ OY\ }\ \log_2(-x) \ \xrightarrow{\ [3,\, 0]\ }\ \log_2\bigl(-(x - 3)\bigr)'
  - label: 'Sprawdzenie miejsca zerowego'
    task: 'g(2)'
    steps:
      - eq: 'g(2) = \log_2(-2 + 3) = \log_2 1'
        op: '$\log_2 1 = 0$, bo $2^0 = 1$'
        why: 'Wyszło zero – punkt $(2, 0)$ rzeczywiście leży na wykresie, więc kierunek przesunięcia jest dobry.'
    final: 'g(2) = 0'
result: 'Funkcja $g(x) = \log_2(-x + 3)$ ma dziedzinę $(-\infty, 3)$, zbiór wartości $\mathbb{R}$, asymptotę pionową $x = 3$ oraz miejsce zerowe $x_0 = 2$. Jej wykres powstaje z wykresu $y = \log_2 x$ przez odbicie względem osi $OY$, a następnie przesunięcie o $3$ jednostki w prawo.'
```

```callout
kind: uwaga
title: Pułapka kolejności w zapisie f(−x + 3)
text: 'Jeśli najpierw przesuniesz wykres $y = \log_2 x$ o $3$ jednostki w prawo (dostając $\log_2(x - 3)$), a dopiero potem odbijesz go względem osi $OY$ (zamieniając $x$ na $-x$), otrzymasz $\log_2(-x - 3)$ – czyli **zupełnie inną funkcję**. Niezawodna kontrola: wyłącz minus przed nawias, $-x + 3 = -(x - 3)$, i sprawdź jeden wybrany punkt przez bezpośrednie podstawienie do wzoru docelowego.'
```

```scene
model: matematyka/wykres-funkcji
title: Dwa lustra – odbicie względem OX i względem OY
caption: 'Biały wykres to $f(x) = \log_2 x$, wykres w akcencie to jego obraz $g$. Przy przejściu każdy punkt jedzie do swojego obrazu – widać, która współrzędna zmienia znak. Punkt $P$ możesz przeciągać po wykresie.'
height: 480
params: { funkcja: logarytm, podstawa: 2, odbicie: brak, p: 0, px: 4, porownaj: 0, srodek: 0.5 }
controls:
  - id: odbicie
    label: Przekształcenie
    type: choice
    value: brak
    options: [{ value: brak, label: 'f(x)' }, { value: ox, label: '−f(x)' }, { value: oy, label: 'f(−x)' }]
  - { id: p, label: 'Przesunięcie poziome p', type: slider, min: -4, max: 4, step: 1, value: 0 }
  - { id: px, label: 'Punkt P: x', type: slider, min: 0.25, max: 8, step: 0.25, value: 4 }
steps:
  - title: Jeden punkt
    text: 'Śledzimy punkt $P = (4, 2)$ na wykresie $f(x) = \log_2 x$, bo $f(4) = 2$.'
    focus: punkt
    state: { odbicie: brak, p: 0, px: 4 }
  - title: 'y = −f(x): lustro OX'
    text: 'Ten sam argument, przeciwna wartość: $P = (4, 2)$ przechodzi w $(4, -2)$. Zmienia się tylko druga współrzędna – to symetria względem osi $OX$. Przy okazji: $-\log_2 x = \log_{\frac{1}{2}} x$.'
    state: { odbicie: ox, p: 0, px: 4 }
  - title: 'y = f(−x): lustro OY'
    text: 'Żeby w nawiasie wyszło $4$, trzeba wstawić $x = -4$. $P$ przechodzi w $(-4, 2)$ – zmienia się tylko pierwsza współrzędna. Dziedzina przeskakuje na $x < 0$.'
    state: { odbicie: oy, p: 0, px: 4 }
  - title: 'log₂(−x + 3): najpierw lustro, potem przesunięcie'
    text: 'Zapis $-x + 3 = -(x - 3)$ mówi: odbij względem $OY$, a potem przesuń o $3$ w prawo. Asymptota $x = 3$, miejsce zerowe $2$, a $P$ ląduje w $(-1, 2)$.'
    focus: obraz
    state: { odbicie: oy, p: 3, px: 4 }
  - title: Pułapka kolejności
    text: 'Gdyby najpierw przesunąć o $3$ w prawo, a dopiero potem odbić, powstałby wykres $\log_2(-x - 3)$: asymptota $x = -3$, a nie $x = 3$.'
    focus: asymptota
    state: { odbicie: oy, p: -3, px: 4 }
  - title: Twoja kolej
    text: 'Wybierz przekształcenie i przesunięcie, przeciągnij punkt $P$. Przewidź współrzędne $P''$, zanim pojawią się na rysunku.'
    state: { odbicie: ox, p: 0, px: 2 }
parts:
  - id: wykres
    name: Wykres f
    text: '$f(x) = \log_2 x$ – punkt wyjścia.'
  - id: obraz
    name: Obraz g
    text: 'Wykres po odbiciu (i ewentualnym przesunięciu).'
  - id: punkt
    name: Punkt P i jego obraz P′
    text: 'Strzałka pokazuje, dokąd przechodzi jeden punkt wykresu.'
  - id: asymptota
    name: Asymptoty
    text: '$x = 0$ dla $f$ i $x = p$ dla obrazu.'
  - id: dziedzina
    name: Dziedzina obrazu
    text: 'Pas na osi $x$: odbicie względem $OY$ przenosi dziedzinę na drugą stronę.'
  - id: punkt-1-0
    name: Miejsce zerowe
    text: 'Punkt $(1, 0)$ i jego obraz.'
```

## Eksploracja w narzędziu cyfrowym: hipotezy i kontrprzykłady

**Hipoteza matematyczna** to ogólne przypuszczenie wymagające dowodu, natomiast **kontrprzykład** to jeden konkretny przypadek, który to przypuszczenie obala. Darmowy kalkulator graficzny (taki jak GeoGebra lub Desmos) pozwala w kilka sekund przetestować dziesiątki wykresów, odkryć nieoczywiste prawidłowości albo błyskawicznie znaleźć kontrprzykład. Wykonaj poniższy czterostopniowy eksperyment.

```steps
title: Laboratorium graficzne w GeoGebrze lub Desmosie (4 eksperymenty)
steps:
  - icon: '1'
    title: 'Suwak podstawy a dla krzywej y = log_a(x)'
    text: 'Wpisz w GeoGebrze wzór `f(x) = log(a, x)` (albo w Desmosie `f(x) = log_a(x)`) i utwórz suwak dla parametru $a$ w zakresie od $0{,}1$ do $5$. Przesuwaj suwak i sprawdź dwa niezmienniki: czy krzywa kiedykolwiek odrywa się od punktu $(1, 0)$ oraz czy kiedykolwiek przecina oś $OY$? Obserwuj, co dzieje się z wykresem w momencie przekroczenia wartości $a = 1$.'
  - icon: '2'
    title: 'Weryfikacja hipotezy o odbiciu podstaw odwrotnych'
    text: 'Dopisz w kolejnych liniach dwie funkcje: `g(x) = log(1/a, x)` oraz `h(x) = -log(a, x)` (w Desmosie odpowiednio `log_{1/a}(x)` oraz `-log_a(x)`). Przesuwaj suwak $a$ – zobaczysz, że oba wykresy pokrywają się idealnie dla każdej dozwolonej podstawy $a$. Obraz podsuwa hipotezę, a przeprowadzony wcześniej dowód $\log_{\frac{1}{a}} x = -\log_a x$ daje pełną pewność matematyczną.'
  - icon: '3'
    title: 'Obalenie fałszywej intuicji o większej podstawie'
    text: 'Narysuj jednocześnie wykresy $y = \log_2 x$ oraz $y = \log_{10} x$. Wielu uczniów stawia hipotezę: *„Ponieważ $10 > 2$, wykres $\log_{10} x$ leży zawsze niżej niż wykres $\log_2 x$”*. Przybliż przedział $(0, 1)$! Odkryjesz kontrprzykład: dla $x = 0{,}5$ zachodzi $\log_{10} 0{,}5 \approx -0{,}30 > -1$, czyli $\log_{10} 0{,}5 > \log_2 0{,}5$. Krzywe przecinają się w punkcie $(1, 0)$ i zamieniają kolejnością wysokości.'
  - icon: '4'
    title: 'Kontrprzykład dla fałszywej hipotezy o dwóch symetriach'
    text: 'Sprawdź przypuszczenie: *„Dla każdej funkcji $f$ odbicie względem osi $OX$ daje taki sam wykres jak odbicie względem osi $OY$, czyli $-f(x) = f(-x)$”*. Narysuj $y = -\log_2 x$ oraz $y = \log_2(-x)$ – wykresy leżą w zupełnie rozłącznych półpłaszczyznach! A dla jakich funkcji oba odbicia faktycznie się pokrywają? Sprawdź w programie $f(x) = x^3$ oraz $f(x) = 2x$ – to cecha funkcji nieparzystych (takich, dla których $f(-x) = -f(x)$).'
done: Eksperyment zakończony – wykres podsuwa hipotezy i kontrprzykłady, a dowód algebraiczny daje pewność!
```

```callout
kind: wskazowka
title: Rola kontrprzykładu w rozumowaniu matematycznym
text: 'Aby **udowodnić** zdanie ogólne („dla każdego $x$ zachodzi…”), potrzebujesz ogólnego rozumowania algebraicznego – tysiąc sprawdzonych przykładów na wykresie nie zastępuje dowodu. Ale aby **obalić** fałszywą hipotezę, w zupełności wystarczy wskazać **jeden konkretny kontrprzykład** (jedną liczbę lub jedną funkcję, dla której zdanie nie zachodzi).'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce, a następnie porównaj swoje kroki z rozwiązaniami.

```reveal
title: Zadanie 1 – Analiza własności przekształconej funkcji logarytmicznej
prompt: 'Dana jest funkcja $g(x) = -\log_3(x + 2) + 1$. Wyznacz jej dziedzinę, zbiór wartości, równanie asymptoty pionowej i miejsce zerowe oraz opisz kolejność przekształceń prowadzących od wykresu $f(x) = \log_3 x$ do wykresu $g$.'
hint: 'Dziedzinę odczytasz z warunku $x + 2 > 0$. Aby znaleźć miejsce zerowe, rozwiąż równanie $-\log_3(x + 2) + 1 = 0$ i sprawdź, czy otrzymana liczba należy do dziedziny.'
idea: 'Dziedzinę i asymptotę daje warunek $x + 2 > 0$. Zbiór wartości: logarytm przyjmuje każdą wartość rzeczywistą, a odbicie i przesunięcie w pionie przekształcają całą prostą $\mathbb{R}$ na nią samą. Miejsce zerowe to rozwiązanie równania $g(x) = 0$. Kolejność przekształceń czytamy od wnętrza argumentu na zewnątrz.'
parts:
  - label: 'Dziedzina i zbiór wartości'
    task: 'x + 2 > 0'
    steps:
      - eq: 'x + 2 > 0'
        op: 'Odejmujemy $2$ od obu stron'
        why: 'Liczba logarytmowana musi być dodatnia.'
      - eq: 'x > -2'
        op: 'Brzeg dziedziny to asymptota pionowa $x = -2$'
        why: 'Gdy $x$ zbliża się do $-2$, liczba $x + 2$ zbliża się do zera, a $\log_3(x + 2)$ ucieka do $-\infty$ – wykres przylega do prostej $x = -2$.'
    final: 'D_g = (-2, +\infty), \quad ZW_g = \mathbb{R}'
  - label: 'Miejsce zerowe'
    task: '-\log_3(x + 2) + 1 = 0'
    steps:
      - eq: '-\log_3(x + 2) + 1 = 0'
        op: 'Dodajemy $\log_3(x + 2)$ do obu stron'
        why: 'Chcemy mieć sam logarytm po jednej stronie – wtedy da się użyć definicji logarytmu.'
      - eq: '\log_3(x + 2) = 1'
        op: 'Z definicji logarytmu przechodzimy do potęgi'
        why: '$\log_3 b = 1$ znaczy: $3$ do potęgi $1$ daje $b$. Zatem $x + 2 = 3^1 = 3$.'
      - eq: 'x + 2 = 3'
        op: 'Odejmujemy $2$ od obu stron'
      - eq: 'x = 1'
        op: 'Sprawdzamy dziedzinę: $1 > -2$'
        why: 'Liczba $1$ należy do dziedziny $(-2, +\infty)$, więc jest jedynym miejscem zerowym funkcji $g$.'
    final: 'x_0 = 1'
  - label: 'Przekształcenia'
    steps:
      - eq: 'y = \log_3 x'
        op: 'Przesuwamy o wektor $[-2, 0]$'
        why: 'Wstawienie $x + 2$ w miejsce $x$ przesuwa wykres o $2$ w lewo: wartość, którą $\log_3$ miał w punkcie $x$, nowa funkcja przyjmuje o $2$ wcześniej.'
      - eq: 'y = \log_3(x + 2)'
        op: 'Odbijamy względem osi $OX$'
        why: 'Minus przed całym wzorem zmienia znak każdej wartości: punkt $(x, y)$ przechodzi w $(x, -y)$.'
      - eq: 'y = -\log_3(x + 2)'
        op: 'Przesuwamy o wektor $[0, 1]$'
        why: 'Dodanie $1$ do każdej wartości podnosi każdy punkt wykresu o $1$ w górę.'
    final: 'g(x) = -\log_3(x + 2) + 1'
result: 'Funkcja $g$ ma dziedzinę $(-2, +\infty)$, zbiór wartości $\mathbb{R}$, asymptotę pionową $x = -2$ oraz jedyne miejsce zerowe $x_0 = 1$. Jej wykres powstaje z wykresu $y = \log_3 x$ przez przesunięcie o $2$ jednostki w lewo, odbicie względem osi $OX$ i przesunięcie o $1$ jednostkę w górę.'
```

```reveal
title: Zadanie 2 – Wpływ symetrii y = −f(x) i y = f(−x) na własności funkcji
prompt: 'Funkcja $f$ ma dziedzinę $D_f = \langle -2,\; 6 \rangle$, zbiór wartości $ZW_f = \langle -1,\; 4 \rangle$ oraz jedyne miejsce zerowe $x_0 = 3$. Wyznacz dziedzinę, zbiór wartości i miejsce zerowe funkcji $g(x) = -f(x)$ oraz funkcji $h(x) = f(-x)$.'
hint: 'W funkcji $g(x) = -f(x)$ (odbicie względem osi $OX$) zmieniają się wyłącznie drugie współrzędne punktów. W funkcji $h(x) = f(-x)$ (odbicie względem osi $OY$) zmieniają się wyłącznie pierwsze współrzędne punktów.'
idea: 'Odbicie względem osi $OX$ (funkcja $g$) zmienia tylko drugie współrzędne punktów wykresu: $(x_0, y_0) \mapsto (x_0, -y_0)$. Odbicie względem osi $OY$ (funkcja $h$) zmienia tylko pierwsze: $(x_0, y_0) \mapsto (-x_0, y_0)$. Wystarczy zastosować te reguły do przedziałów i do miejsca zerowego.'
parts:
  - label: '$g(x) = -f(x)$'
    idea: 'Argumenty się nie zmieniają, więc $D_g = D_f = \langle -2,\; 6 \rangle$. Punkt $(3, 0)$ leży na osi $OX$ i odbija się sam na siebie – miejsce zerowe zostaje: $x_0 = 3$. Zmienia się tylko zbiór wartości.'
    steps:
      - eq: '-1 \le f(x) \le 4'
        op: 'Mnożymy przez $-1$ i odwracamy oba znaki'
        why: 'Mnożenie przez liczbę ujemną odwraca kolejność liczb (np. $-1 < 4$, ale $1 > -4$), więc oba zwroty się zmieniają.'
      - eq: '1 \ge -f(x) \ge -4'
        op: 'Zapisujemy od najmniejszej liczby'
    final: 'ZW_g = \langle -4,\; 1 \rangle'
  - label: '$h(x) = f(-x)$'
    idea: 'Wartości się nie zmieniają, więc $ZW_h = ZW_f = \langle -1,\; 4 \rangle$. Miejsce zerowe zmienia znak: $f(-x) = 0$ tylko dla $-x = 3$, czyli $x_0 = -3$. Dziedzinę wyznaczamy z warunku, że argument w nawiasie, $-x$, należy do $D_f$.'
    steps:
      - eq: '-2 \le -x \le 6'
        op: 'Mnożymy przez $-1$ i odwracamy oba znaki'
        why: 'Tak jak przy $g$: mnożenie przez liczbę ujemną odwraca kierunek nierówności.'
      - eq: '2 \ge x \ge -6'
        op: 'Zapisujemy od najmniejszej liczby'
    final: 'D_h = \langle -6,\; 2 \rangle'
result: 'Dla $g(x) = -f(x)$: $D_g = \langle -2,\; 6 \rangle$, $ZW_g = \langle -4,\; 1 \rangle$, $x_0 = 3$. Dla $h(x) = f(-x)$: $D_h = \langle -6,\; 2 \rangle$, $ZW_h = \langle -1,\; 4 \rangle$, $x_0 = -3$.'
```

```reveal
title: Zadanie 3 – Dwie nierówności o wzajemnie odwrotnych podstawach
prompt: 'Rozwiąż obie nierówności logarytmiczne i porównaj ich zbiory rozwiązań: (a) $\log_2(3x - 6) \le 3$ oraz (b) $\log_{\frac{1}{2}}(3x - 6) \le 3$.'
hint: 'Obie nierówności mają tę samą dziedzinę $3x - 6 > 0$. W podpunkcie (a) podstawa wynosi $2 > 1$ (funkcja rosnąca), a w podpunkcie (b) podstawa wynosi $\frac{1}{2} \in (0, 1)$ (funkcja malejąca).'
idea: 'Obie nierówności mają tę samą dziedzinę – liczba logarytmowana $3x - 6$ musi być dodatnia. Prawą stronę $3$ zapisujemy jako logarytm o tej samej podstawie i porównujemy liczby pod logarytmami. Różnica jest w podstawie: $\log_2$ rośnie (zwrot zostaje), a $\log_{\frac{1}{2}}$ maleje (zwrot się odwraca).'
parts:
  - label: 'Dziedzina'
    task: '3x - 6 > 0'
    steps:
      - eq: '3x - 6 > 0'
        op: 'Dodajemy $6$ do obu stron'
      - eq: '3x > 6'
        op: 'Dzielimy obie strony przez $3$'
    final: 'x > 2'
  - label: '(a)'
    task: '\log_2(3x - 6) \le 3'
    steps:
      - eq: '\log_2(3x - 6) \le 3'
        op: 'Zapisujemy $3$ jako $\log_2 8$'
        why: '$2^3 = 8$, więc $\log_2 8 = 3$ – teraz porównujemy dwa logarytmy o tej samej podstawie.'
      - eq: '\log_2(3x - 6) \le \log_2 8'
        op: 'Opuszczamy logarytmy – zwrot zostaje'
        why: 'Podstawa $2$ jest większa od $1$, więc $\log_2$ rośnie: mniejszy logarytm ma mniejsza liczba.'
      - eq: '3x - 6 \le 8'
        op: 'Dodajemy $6$ do obu stron'
      - eq: '3x \le 14'
        op: 'Dzielimy obie strony przez $3$'
      - eq: 'x \le \frac{14}{3}'
        op: 'Bierzemy część wspólną z dziedziną $x > 2$'
    final: 'x \in \left(2,\; \frac{14}{3}\right\rangle'
  - label: '(b)'
    task: '\log_{\frac{1}{2}}(3x - 6) \le 3'
    steps:
      - eq: '\log_{\frac{1}{2}}(3x - 6) \le 3'
        op: 'Zapisujemy $3$ jako $\log_{\frac{1}{2}} \frac{1}{8}$'
        why: '$\left(\frac{1}{2}\right)^3 = \frac{1}{8}$, więc $\log_{\frac{1}{2}} \frac{1}{8} = 3$.'
      - eq: '\log_{\frac{1}{2}}(3x - 6) \le \log_{\frac{1}{2}} \frac{1}{8}'
        op: 'Opuszczamy logarytmy i odwracamy zwrot: $\le$ zmienia się w $\ge$'
        why: 'Podstawa $\frac{1}{2}$ leży w przedziale $(0, 1)$, więc $\log_{\frac{1}{2}}$ maleje: mniejszy logarytm ma większa liczba (np. $\log_{\frac{1}{2}} 8 = -3$ jest mniejsze od $\log_{\frac{1}{2}} 2 = -1$, choć $8 > 2$).'
      - eq: '3x - 6 \ge \frac{1}{8}'
        op: 'Dodajemy $6 = \frac{48}{8}$ do obu stron'
      - eq: '3x \ge \frac{49}{8}'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Podzielić ułamek przez $3$ to pomnożyć jego mianownik przez $3$: $\frac{49}{8 \cdot 3} = \frac{49}{24}$.'
      - eq: 'x \ge \frac{49}{24}'
        op: 'Bierzemy część wspólną z dziedziną $x > 2$'
        why: '$\frac{49}{24} = 2\frac{1}{24} > 2$, więc cały przedział $\left\langle \frac{49}{24},\; +\infty \right)$ leży w dziedzinie.'
    final: 'x \in \left\langle \frac{49}{24},\; +\infty \right)'
result: 'Rozwiązaniem nierówności (a) jest przedział $\left(2,\; \frac{14}{3}\right\rangle$, natomiast rozwiązaniem nierówności (b) jest przedział $\left\langle \frac{49}{24},\; +\infty \right)$. Zamiana podstawy z $2$ na $\frac{1}{2}$ odwróciła kierunek nierówności i całkowicie zmieniła postać zbioru rozwiązań.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak dobrze znasz funkcję logarytmiczną i symetrie wykresów
questions:
  - question: 'Punkt $A = (4, -3)$ należy do wykresu funkcji $y = f(x)$. Który punkt na pewno należy do wykresu funkcji $y = f(-x)$?'
    options:
      - text: '$(4, 3)$'
        feedback: 'To jest obraz punktu $A$ w symetrii względem osi $OX$, czyli punkt na wykresie $y = -f(x)$, a nie $y = f(-x)$.'
      - text: '$(-4, 3)$'
        feedback: 'Zmieniono znaki obu współrzędnych (to symetria środkowa względem początku układu $y = -f(-x)$).'
      - text: '$(-3, 4)$'
        feedback: 'Symetria względem osi $OY$ nie zamienia miejscami współrzędnych $x$ i $y$, lecz zmienia znak pierwszej współrzędnej.'
      - text: '$(-4, -3)$'
        correct: true
    explanation: |
      Wykres funkcji $y = f(-x)$ powstaje przez symetrię względem osi $OY$, która każdemu punktowi $(x_0, y_0)$ przyporządkowuje punkt $(-x_0, y_0)$.

      Sprawdzenie bezpośrednie: skoro $f(4) = -3$, to dla argumentu $x = -4$ wyrażenie $-x$ wynosi $4$, więc wartość funkcji $f(-x)$ jest równa $f(4)$, czyli $-3$. Zatem na wykresie $y = f(-x)$ leży punkt $(-4, -3)$.
  - question: 'Jaka jest dziedzina i jakie jest równanie asymptoty pionowej funkcji $g(x) = \log_5(4 - x)$?'
    options:
      - text: 'Dziedzina $(4, +\infty)$ oraz asymptota $x = 4$.'
        feedback: 'Dla $x = 5 \in (4, +\infty)$ wyrażenie $4 - 5$ daje $-1 < 0$, więc logarytm nie istnieje.'
      - text: 'Dziedzina $(-\infty, 4)$ oraz asymptota $x = 4$.'
        correct: true
      - text: 'Dziedzina $(-4, +\infty)$ oraz asymptota $x = -4$.'
        feedback: 'W nierówności $4 - x > 0$ po przeniesieniu $-x$ na prawą stronę dostajemy $4 > x$, czyli $x < 4$.'
      - text: 'Dziedzina $(-\infty, -4)$ oraz asymptota $x = -4$.'
        feedback: 'Wyrażenie $4 - x$ zeruje się dla $x = 4$, a nie dla $x = -4$.'
    explanation: |
      Wyznaczamy dziedzinę z warunku dodatniości liczby logarytmowanej:

      $$
      4 - x > 0
      $$

      $$
      x < 4
      $$

      Zatem dziedziną jest przedział $(-\infty, 4)$, a graniczną prostą (asymptotą pionową), do której zbliża się wykres, jest prosta $x = 4$.
  - question: 'Która z poniższych funkcji jest **malejąca** w całej swojej dziedzinie $(0, +\infty)$?'
    options:
      - text: '$y = \log_{\frac{3}{2}} x$'
        feedback: 'Podstawa wynosi $\frac{3}{2} = 1{,}5 > 1$, więc ta funkcja jest rosnąca.'
      - text: '$y = \log_{\sqrt{2}} x$'
        feedback: 'Podstawa wynosi $\sqrt{2} \approx 1{,}41 > 1$, więc ta funkcja jest rosnąca.'
      - text: '$y = \log_{\frac{2}{3}} x$'
        correct: true
      - text: '$y = -\log_{\frac{1}{2}} x$'
        feedback: 'Uważaj na podwójne odwrócenie! Ponieważ $\log_{\frac{1}{2}} x = -\log_2 x$, dwa minusy znoszą się i otrzymujemy rosnącą funkcję $\log_2 x$.'
    explanation: |
      Funkcja logarytmiczna $y = \log_a x$ jest malejąca dokładnie wtedy, gdy jej podstawa spełnia warunek $0 < a < 1$.

      Spośród podanych funkcji jedyną podstawą z przedziału $(0, 1)$ bez dodatkowego minusa przed logarytmem jest $a = \frac{2}{3}$, więc malejąca jest funkcja $y = \log_{\frac{2}{3}} x$. Natomiast funkcja $-\log_{\frac{1}{2}} x$ jest równa $\log_2 x$, więc jest rosnąca.
  - question: 'Wykres funkcji $f(x) = \log_2 x$ przekształcono w symetrii względem osi $OX$, a następnie przesunięto o $3$ jednostki w górę. Który wzór opisuje otrzymaną funkcję $g$?'
    options:
      - text: '$g(x) = -\log_2 x + 3$'
        correct: true
      - text: '$g(x) = \log_2(-x) + 3$'
        feedback: 'Zapis $\log_2(-x)$ oznacza symetrię względem osi $OY$, a nie względem osi $OX$.'
      - text: '$g(x) = -\log_2(x + 3)$'
        feedback: 'Dodanie $3$ wewnątrz nawiasu przesuwa wykres w lewo, a nie w górę.'
      - text: '$g(x) = -\log_2(x - 3)$'
        feedback: 'Odjęcie $3$ wewnątrz nawiasu przesuwa wykres w prawo, a nie w górę.'
    explanation: |
      Śledzimy oba przekształcenia po kolei:

      1. Symetria wykresu $y = \log_2 x$ względem osi $OX$ zmienia znak całej wartości funkcji:

      $$
      y = -\log_2 x
      $$

      2. Przesunięcie otrzymanego wykresu o $3$ jednostki w górę dodaje liczbę $3$ poza logarytmem:

      $$
      g(x) = -\log_2 x + 3
      $$
```

## Podsumowanie

- **Własności funkcji logarytmicznej:** funkcja $f(x) = \log_a x$ ($a > 0$, $a \neq 1$) ma dziedzinę $(0, +\infty)$, zbiór wartości $\mathbb{R}$, jedyne miejsce zerowe $x_0 = 1$ i asymptotę pionową $x = 0$. Dla $a > 1$ jest rosnąca, a dla $0 < a < 1$ jest malejąca.
- **Nierówności logarytmiczne:** zawsze zaczynaj od wyznaczenia dziedziny; przy opuszczaniu logarytmów o podstawie $a > 1$ zachowujesz zwrot nierówności, a przy podstawie $0 < a < 1$ zmieniasz zwrot na przeciwny.
- **Dwie symetrie wykresów:** wzór $y = -f(x)$ odbija wykres względem osi $OX$ (zmienia znak $y$, zachowuje dziedzinę i miejsca zerowe). Wzór $y = f(-x)$ odbija wykres względem osi $OY$ (zmienia znak $x$, zachowuje zbiór wartości i punkt na osi $OY$).
- **Most między tematami:** wykres malejącej funkcji logarytmicznej $y = \log_{\frac{1}{a}} x$ jest dokładnym odbiciem wykresu $y = \log_a x$ względem osi $OX$, ponieważ $\log_{\frac{1}{a}} x = -\log_a x$.
- **Narzędzia cyfrowe i kontrprzykłady:** kalkulator graficzny pozwala badać zachowanie krzywych w zależności od parametru, stawiać hipotezy oraz wykrywać kontrprzykłady obalające fałszywe przypuszczenia.
