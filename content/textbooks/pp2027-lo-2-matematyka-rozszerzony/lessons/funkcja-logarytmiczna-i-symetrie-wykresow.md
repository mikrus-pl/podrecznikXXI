---
title: 'Funkcja logarytmiczna oraz symetrie wykresów y = −f(x) i y = f(−x)'
requirements: ["III.3", "III.4", "VI.3"]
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

Wyobraź sobie hodowlę bakterii, w której liczba komórek podwaja się co godzinę. Jeśli na początku jest $1$ komórka, to po $t$ godzinach populacja wynosi $N = 2^t$. Tę zależność opisuje znana Ci funkcja wykładnicza: podajesz czas $t$, a wzór zwraca liczebność $N$.

W laboratorium znacznie częściej pada pytanie **odwrotne**: pod mikroskopem widzimy $N$ komórek – ile godzin upłynęło od startu hodowli? Aby odpowiedzieć na to pytanie, trzeba odwrócić potęgowanie, czyli użyć logarytmu:

$$
t = \log_2 N
$$

Gdy na wejście wpuszczamy dowolną dodatnią liczbę rzeczywistą $x > 0$, a na wyjściu otrzymujemy jej logarytm przy ustalonej podstawie $a > 0$ ($a \neq 1$), powstaje **funkcja logarytmiczna** $f(x) = \log_a x$.

W tej lekcji poznasz nie tylko kształt i własności funkcji logarytmicznej, ale także dwa przekształcenia lustrzane wykresów: odbicia względem osi $OX$ oraz osi $OY$. Przekonasz się przy tym o ścisłym połączeniu obu tematów – wykres funkcji logarytmicznej o podstawie $\frac{1}{a}$ (malejącej dla $a > 1$) jest **dokładnym odbiciem lustrzanym** wykresu funkcji o podstawie $a$ (rosnącej).

```recap
title: Zanim zaczniesz – przypomnij sobie funkcje i przesunięcia
prompt: Funkcja logarytmiczna i symetrie wykresów opierają się na własnościach funkcji z zakresu podstawowego. Rozwiń potrzebną kartę.
tabs:
  - label: Własności funkcji z wykresu
    text: 'Dziedzinę $D$ odczytujemy jako rzut wykresu na oś $OX$, zbiór wartości $ZW$ jako rzut wykresu na oś $OY$, a miejsca zerowe to pierwsze współrzędne punktów przecięcia wykresu z osią $OX$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu (klasa I)
  - label: Przesuwanie wykresu o wektor
    text: 'Wykres funkcji $y = f(x - p) + q$ powstaje przez przesunięcie wykresu $y = f(x)$ o wektor $\vec{u} = [p, q]$: o $p$ wzdłuż osi $OX$ oraz o $q$ wzdłuż osi $OY$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: Wróć do przesuwania wykresów (klasa II)
  - label: Funkcja wykładnicza
    text: 'Funkcja wykładnicza $y = a^x$ (dla $a > 0$, $a \neq 1$) ma dziedzinę $\mathbb{R}$, zbiór wartości $(0, +\infty)$, przechodzi przez punkt $(0, 1)$, rośnie dla $a > 1$ i maleje dla $0 < a < 1$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/funkcja-wykladnicza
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

Z obu wierszy tabeli natychmiast wynikają cztery kluczowe własności:

1. **Tylko dodatnie argumenty:** w tabeli nie ma zera ani liczb ujemnych, ponieważ logarytm istnieje wyłącznie dla $x > 0$. Cały wykres leży po prawej stronie osi $OY$.
2. **Wspólny punkt $(1, 0)$:** dla każdej dozwolonej podstawy $a$ zachodzi $a^0 = 1$, więc $\log_a 1 = 0$. Wykres każdej funkcji $y = \log_a x$ przecina oś $OX$ w punkcie $(1, 0)$.
3. **Asymptota pionowa $x = 0$:** gdy $x$ zbliża się do zera od prawej strony ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{1024}, \dots$), wartości funkcji $f(x) = \log_2 x$ spadają bez ograniczenia ($-1, -2, -3, -10, \dots$), a wartości $g(x) = \log_{\frac{1}{2}} x$ rosną bez ograniczenia. Krzywa zbliża się dowolnie blisko do osi $OY$, ale nigdy jej nie przecina.
4. **Dwa przeciwne kierunki monotoniczności:** dla $a = 2 > 1$ wartości funkcji stale rosną, a dla $a = \frac{1}{2} \in (0, 1)$ wartości stale maleją. Co więcej, dla każdego $x > 0$ zachodzi $g(x) = -f(x)$.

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
title: Rozwiązywanie nierówności logarytmicznej z wykorzystaniem monotoniczności
intro: 'Rozwiązujemy nierówność $\log_{\frac{1}{3}}(2x - 5) > -2$.'
steps:
  - label: Krok 1 – Warunek dziedziny nierówności
    text: 'Liczba logarytmowana $2x - 5$ musi być ściśle dodatnia:'
    eq: '2x - 5 > 0'
    op: 'Przenosimy $-5$ na prawą stronę i dzielimy obie strony przez $2$'
    why: 'Wyznaczamy zbiór wszystkich argumentów $x$, dla których lewa strona nierówności ma w ogóle sens liczbowy.'
  - label: Krok 2 – Dziedzina nierówności
    eq: 'x > \frac{5}{2}'
    note: 'Dziedziną nierówności jest przedział $D = \left(\frac{5}{2},\; +\infty\right)$.'
    op: 'Zapisujemy prawą stronę $-2$ w postaci logarytmu o tej samej podstawie $\frac{1}{3}$'
    why: 'Ponieważ $\left(\frac{1}{3}\right)^{-2} = 9$, liczba $-2$ jest równa $\log_{\frac{1}{3}} 9$. Taka zamiana pozwoli porównać dwa logarytmy o tej samej podstawie $\frac{1}{3}$.'
  - label: Krok 3 – Porównanie dwóch logarytmów o podstawie 1/3
    eq: '\log_{\frac{1}{3}}(2x - 5) > \log_{\frac{1}{3}} 9'
    op: 'Opuszczamy znaki logarytmu i ZMIENIAMY zwrot nierówności z $>$ na $<$'
    why: 'Podstawa $a = \frac{1}{3}$ leży w przedziale $(0, 1)$, więc funkcja $t \mapsto \log_{\frac{1}{3}} t$ jest ściśle malejąca. Większa wartość funkcji odpowiada zatem mniejszemu argumentowi.'
  - label: Krok 4 – Nierówność liniowa po opuszczeniu logarytmów
    eq: '2x - 5 < 9'
    op: 'Dodajemy $5$ do obu stron, a następnie dzielimy obie strony przez $2$'
    why: 'Wyznaczamy ograniczenie górne na zmienną $x$.'
  - label: Krok 5 – Rozwiązanie nierówności liniowej
    eq: 'x < 7'
    op: 'Wyznaczamy część wspólną warunku $x < 7$ oraz dziedziny $x > \frac{5}{2}$'
    why: 'Rozwiązaniem nierówności mogą być wyłącznie liczby należące do dziedziny. Bez części wspólnej przyjęto by np. $x = 0$, dla którego wyrażenie $\log_{\frac{1}{3}}(-5)$ nie istnieje.'
  - label: Krok 6 – Część wspólna z dziedziną
    eq: 'x \in \left(\frac{5}{2},\; 7\right)'
result: 'Zbiorem rozwiązań nierówności $\log_{\frac{1}{3}}(2x - 5) > -2$ jest przedział otwarty $\left(\frac{5}{2},\; 7\right)$.'
```

## Symetrie wykresów względem osi OX i osi OY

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

Aby nigdy nie pomylić wzorów $y = -f(x)$ oraz $y = f(-x)$, prześledź los **jednego konkretnego punktu** $P = (4, 2)$ leżącego na wykresie funkcji $f(x) = \log_2 x$ (ponieważ $f(4) = 2$):

1. **Funkcja $g(x) = -f(x)$:** dla tego samego argumentu $x = 4$ funkcja oblicza $f(4) = 2$, a potem zmienia znak wyniku na $-2$. Punkt $(4, 2)$ przenosi się na punkt $(4, -2)$ – pierwsza współrzędna pozostaje bez zmian, a druga zmienia znak. To jest **symetria osiowa względem osi $OX$**.
2. **Funkcja $h(x) = f(-x)$:** pytamy, jaki argument $x$ trzeba wstawić do $f(-x)$, aby w nawiasie znowu pojawiła się liczba $4$? Musimy podstawić $x = -4$, ponieważ $-(-4) = 4$. Wtedy $h(-4)$ daje $f(4)$, czyli $2$. Punkt $(4, 2)$ przenosi się na punkt $(-4, 2)$ – druga współrzędna pozostaje bez zmian, a pierwsza zmienia znak. To jest **symetria osiowa względem osi $OY$**.

```recap
title: Powiązanie z symetriami punktów w geometrii analitycznej
prompt: Przekształcenia wykresów y = −f(x) i y = f(−x) to dokładnie te same symetrie punktów, które znasz z układu współrzędnych.
tabs:
  - label: Symetrie punktu w układzie
    text: 'Odbicie punktu $P = (x_0, y_0)$ względem osi $OX$ daje punkt $P'' = (x_0, -y_0)$. Odbicie tego samego punktu względem osi $OY$ daje punkt $P'''' = (-x_0, y_0)$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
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
| Przecięcie z osią $OY$ (jeśli $0 \in D_f$) | Przeciwna rzędna: $(0, y_0) \mapsto (0, -y_0)$ | **Bez zmian** (punkty na osi $OY$ są stałe) |
| Monotoniczność | **Odwraca się** (rosnąca $\leftrightarrow$ malejąca) | **Odwraca się** na odbitym przedziale (rosnąca $\leftrightarrow$ malejąca) |

Wzór na wykładnik w podstawie z poprzedniej lekcji wyjaśnia natychmiast, dlaczego wykresy $y = \log_2 x$ oraz $y = \log_{\frac{1}{2}} x$ są względem siebie symetryczne:

```derivation
title: Dlaczego wykres y = log₁/₂(x) jest odbiciem y = log₂(x) względem osi OX?
intro: 'Łączymy wzór $\log_{a^k} x = \frac{1}{k}\log_a x$ z symetrią wykresów względem osi $OX$.'
steps:
  - label: Krok 1 – Zapisanie podstawy 1/2 jako potęgi dwójki
    eq: '\log_{\frac{1}{2}} x = \log_{2^{-1}} x'
    op: 'Wyciągamy wykładnik $-1$ z podstawy do mianownika ułamka przed logarytmem'
    why: 'Stosujemy wniosek $\log_{a^k} x = \frac{1}{k}\log_a x$ dla $a = 2$ i $k = -1$.'
  - label: Krok 2 – Wyłączenie współczynnika −1 przed logarytm
    eq: '\log_{2^{-1}} x = \frac{1}{-1}\log_2 x'
    op: 'Upraszczamy ułamek $\frac{1}{-1} = -1$'
    why: 'Otrzymujemy wprost postać $-f(x)$ dla funkcji bazowej $f(x) = \log_2 x$.'
  - label: Krok 3 – Postać końcowa
    eq: '\log_{\frac{1}{2}} x = -\log_2 x'
result: 'Dla każdego $x > 0$ zachodzi $\log_{\frac{1}{2}} x = -\log_2 x$. Wykres funkcji $y = \log_{\frac{1}{2}} x$ powstaje zatem dokładnie przez odbicie wykresu $y = \log_2 x$ względem osi $OX$.'
```

Zwróć uwagę na funkcję $y = \log_2(-x)$. Zapis ten jest całkowicie poprawny: minus nie oznacza liczby ujemnej, lecz **liczbę przeciwną do $x$**. Warunek dziedziny brzmi $-x > 0$, czyli $x < 0$. Na przykład dla argumentu $x = -4$ liczba $-x$ wynosi $4$, więc wartość logarytmu wynosi $\log_2 4$, czyli $2$. Wykres $y = \log_2(-x)$ leży w całości po **lewej** stronie osi $OY$ jako odbicie wykresu $y = \log_2 x$ względem osi $OY$.

Szczególną ostrożność zachowaj przy łączeniu symetrii względem osi $OY$ z przesunięciem poziomym. Prześledź taki przykład krok po kroku.

```derivation
title: Kolejność przekształceń dla funkcji g(x) = log₂(−x + 3)
intro: 'Wyznaczamy dziedzinę, asymptotę pionową, miejsce zerowe oraz kolejność przekształceń od wykresu $f(x) = \log_2 x$ do wykresu $g(x) = \log_2(-x + 3)$.'
steps:
  - label: Krok 1 – Warunek dziedziny ze wzoru
    text: 'Liczba logarytmowana $-x + 3$ musi być dodatnia:'
    eq: '-x + 3 > 0'
    op: 'Przenosimy $-x$ na prawą stronę nierówności'
    why: 'Otrzymujemy jawny warunek na argumenty należące do dziedziny oraz równanie asymptoty pionowej.'
  - label: Krok 2 – Dziedzina i asymptota pionowa
    eq: 'x < 3'
    note: 'Dziedziną funkcji $g$ jest przedział $(-\infty, 3)$, a jej asymptotą pionową jest prosta $x = 3$.'
    op: 'Wyłączamy minus przed nawias wewnątrz argumentu logarytmu'
    why: 'Zapisanie $-x + 3$ jako $-(x - 3)$ ujawnia kierunek przesunięcia poziomego po wykonaniu symetrii względem osi $OY$.'
  - label: Krok 3 – Wyłączenie minusa przed nawias w argumencie
    eq: 'g(x) = \log_2\bigl(-(x - 3)\bigr)'
    note: 'Zapis $g(x) = \log_2\bigl(-(x - 3)\bigr)$ pokazuje dwa przekształcenia wykresu $y = \log_2 x$: najpierw odbicie względem osi $OY$ daje $y = \log_2(-x)$, a następnie zastąpienie $x$ wyrażeniem $(x - 3)$ przesuwa wykres o $3$ jednostki w prawo (punkt $(-1, 0)$ przechodzi w $(2, 0)$, a asymptota $x = 0$ w $x = 3$).'
    op: 'Sprawdzamy nowy punkt przecięcia z osią $OX$, podstawiając $x = 2$ do wzoru funkcji $g$'
    why: 'Bezpośrednie podstawienie kontrolne $x = 2$ do wzoru $g(x) = \log_2(-x + 3)$ potwierdza, czy kierunek przesunięcia poziomego został wyznaczony poprawnie.'
  - label: Krok 4 – Weryfikacja punktu przecięcia z osią OX
    eq: 'g(2) = \log_2(-2 + 3)'
    op: 'Obliczamy $\log_2 1 = 0$'
    why: 'Bezpośrednie podstawienie kontrolne $x = 2$ potwierdza, że kierunek przesunięcia został wyznaczony bezbłędnie.'
  - label: Krok 5 – Potwierdzenie miejsca zerowego
    eq: 'g(2) = 0'
result: 'Funkcja $g(x) = \log_2(-x + 3)$ ma dziedzinę $(-\infty, 3)$, zbiór wartości $\mathbb{R}$, asymptotę pionową $x = 3$ oraz miejsce zerowe $x_0 = 2$. Jej wykres powstaje z wykresu $y = \log_2 x$ przez odbicie względem osi $OY$, a następnie przesunięcie o $3$ jednostki w prawo.'
```

```callout
kind: uwaga
title: Pułapka kolejności w zapisie f(−x + 3)
text: 'Jeśli najpierw przesuniesz wykres $y = \log_2 x$ o $3$ jednostki w prawo (dostając $\log_2(x - 3)$), a dopiero potem odbijesz go względem osi $OY$ (zamieniając $x$ na $-x$), otrzymasz $\log_2(-x - 3)$ – czyli **zupełnie inną funkcję**. Niezawodna kontrola: wyłącz minus przed nawias, $-x + 3 = -(x - 3)$, i sprawdź jeden wybrany punkt przez bezpośrednie podstawienie do wzoru docelowego.'
```

## Eksploracja w narzędziu cyfrowym: hipotezy i kontrprzykłady

Darmowy kalkulator graficzny (taki jak GeoGebra lub Desmos) pozwala w kilka sekund przetestować dziesiątki wykresów, odkryć nieoczywiste prawidłowości, postawić **hipotezę matematyczną** albo obalić fałszywe przypuszczenie jednym **kontrprzykładem**. Wykonaj poniższy czterostopniowy eksperyment.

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
    text: 'Sprawdź przypuszczenie: *„Dla każdej funkcji $f$ odbicie względem osi $OX$ daje taki sam wykres jak odbicie względem osi $OY$, czyli $-f(x) = f(-x)$”*. Narysuj $y = -\log_2 x$ oraz $y = \log_2(-x)$ – wykresy leżą w zupełnie rozłącznych półpłaszczyznach! A dla jakich funkcji oba odbicia faktycznie się pokrywają? Sprawdź w programie $f(x) = x^3$ oraz $f(x) = 2x$ (to cecha funkcji nieparzystych).'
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
steps:
  - label: Krok 1 – Dziedzina i asymptota pionowa
    text: 'Liczba logarytmowana $x + 2$ musi być dodatnia:'
    eq: 'x + 2 > 0'
    op: 'Odejmujemy $2$ od obu stron nierówności'
    why: 'Otrzymujemy dziedzinę $D_g = (-2, +\infty)$ oraz równanie asymptoty pionowej $x = -2$. Zbiór wartości pozostaje równy $\mathbb{R}$, ponieważ symetria i przesunięcie pionowe przekształcają całą prostą $\mathbb{R}$ na $\mathbb{R}$.'
  - label: Krok 2 – Dziedzina i zbiór wartości
    eq: 'D_g = (-2, +\infty) \qquad \text{oraz} \qquad ZW_g = \mathbb{R}'
    op: 'Układamy równanie na miejsce zerowe $g(x) = 0$'
    why: 'Miejsce zerowe to argument $x \in D_g$, dla którego wartość funkcji wynosi $0$.'
  - label: Krok 3 – Równanie na miejsce zerowe
    eq: '-\log_3(x + 2) + 1 = 0'
    op: 'Dodajemy $\log_3(x + 2)$ do obu stron równania'
    why: 'Izolujemy pojedynczy logarytm po jednej stronie równania, aby użyć definicji logarytmu.'
  - label: Krok 4 – Izolacja logarytmu
    eq: '\log_3(x + 2) = 1'
    op: 'Przechodzimy z logarytmu do postaci potęgowej ($3^1 = 3$)'
    why: 'Z definicji logarytmu równość $\log_3(x + 2) = 1$ oznacza $x + 2 = 3$.'
  - label: Krok 5 – Przejście na postać wykładniczą
    eq: 'x + 2 = 3'
    op: 'Odejmujemy $2$ od obu stron równania'
    why: 'Wyznaczamy wartość niewiadomej $x$, a następnie sprawdzimy, czy należy ona do dziedziny $(-2, +\infty)$.'
  - label: Krok 6 – Wyznaczenie i weryfikacja miejsca zerowego
    eq: 'x = 1'
    note: 'Liczba $1$ należy do dziedziny $(-2, +\infty)$, więc jest jedynym miejscem zerowym funkcji $g$.'
    op: 'Określamy kolejność przekształceń prowadzących od wykresu $y = \log_3 x$ do wykresu $g$'
    why: 'Czytamy wzór $g(x) = -\log_3(x + 2) + 1$ od wnętrza argumentu na zewnątrz: najpierw przesunięcie poziome, potem odbicie względem osi $OX$, a na końcu przesunięcie pionowe.'
  - label: Krok 7 – Kolejność przekształceń z y = log₃(x)
    text: 'Z wykresu $y = \log_3 x$ przechodzimy kolejno: przesunięcie o wektor $[-2, 0]$ daje $\log_3(x + 2)$, odbicie względem osi $OX$ daje $-\log_3(x + 2)$, a przesunięcie o wektor $[0, 1]$ daje wzór końcowy:'
    eq: 'g(x) = -\log_3(x + 2) + 1'
result: 'Funkcja $g$ ma dziedzinę $(-2, +\infty)$, zbiór wartości $\mathbb{R}$, asymptotę pionową $x = -2$ oraz jedyne miejsce zerowe $x_0 = 1$. Jej wykres powstaje z wykresu $y = \log_3 x$ przez przesunięcie o $2$ jednostki w lewo, odbicie względem osi $OX$ i przesunięcie o $1$ jednostkę w górę.'
```

```reveal
title: Zadanie 2 – Wpływ symetrii y = −f(x) i y = f(−x) na własności funkcji
prompt: 'Funkcja $f$ ma dziedzinę $D_f = \langle -2,\; 6 \rangle$, zbiór wartości $ZW_f = \langle -1,\; 4 \rangle$ oraz jedyne miejsce zerowe $x_0 = 3$. Wyznacz dziedzinę, zbiór wartości i miejsce zerowe funkcji $g(x) = -f(x)$ oraz funkcji $h(x) = f(-x)$.'
hint: 'W funkcji $g(x) = -f(x)$ (odbicie względem osi $OX$) zmieniają się wyłącznie drugie współrzędne punktów. W funkcji $h(x) = f(-x)$ (odbicie względem osi $OY$) zmieniają się wyłącznie pierwsze współrzędne punktów.'
steps:
  - label: Krok 1 – Dziedzina i miejsce zerowe funkcji g(x) = −f(x)
    text: 'Odbicie względem osi $OX$ nie zmienia argumentów punktów wykresu ani punktów leżących na osi $OX$:'
    eq: 'D_g = \langle -2,\; 6 \rangle \qquad \text{oraz} \qquad x_0 = 3'
    op: 'Wyznaczamy zbiór wartości funkcji $g(x) = -f(x)$, mnożąc nierówność $-1 \le f(x) \le 4$ przez $-1$'
    why: 'Mnożenie nierówności przez liczbę ujemną $-1$ odwraca jej zwroty: otrzymujemy $-4 \le -f(x) \le 1$.'
  - label: Krok 2 – Zbiór wartości funkcji g(x) = −f(x)
    eq: 'ZW_g = \langle -4,\; 1 \rangle'
    op: 'Przechodzimy do funkcji $h(x) = f(-x)$ i zapisujemy warunek na jej dziedzinę $-x \in D_f$'
    why: 'Aby wyrażenie $f(-x)$ istniało, argument stojący w nawiasie (czyli $-x$) musi należeć do przedziału $\langle -2,\; 6 \rangle$.'
  - label: Krok 3 – Warunek na dziedzinę funkcji h(x) = f(−x)
    eq: '-2 \le -x \le 6'
    op: 'Mnożymy podwójną nierówność przez $-1$, zmieniając zwroty obu znaków $\le$ na $\ge$'
    why: 'Uwalniamy samą zmienną $x$ w środku nierówności, dostając $-6 \le x \le 2$.'
  - label: Krok 4 – Dziedzina funkcji h(x) = f(−x)
    eq: 'D_h = \langle -6,\; 2 \rangle'
    op: 'Odczytujemy zbiór wartości oraz miejsce zerowe funkcji $h(x) = f(-x)$'
    why: 'Odbicie względem osi $OY$ zachowuje drugie współrzędne (więc $ZW_h = ZW_f$) oraz zmienia znak miejsca zerowego (z warunku $-x = 3$ wynika $x = -3$).'
  - label: Krok 5 – Zbiór wartości i miejsce zerowe funkcji h(x) = f(−x)
    eq: 'ZW_h = \langle -1,\; 4 \rangle \qquad \text{oraz} \qquad x_0 = -3'
result: 'Dla $g(x) = -f(x)$: $D_g = \langle -2,\; 6 \rangle$, $ZW_g = \langle -4,\; 1 \rangle$, $x_0 = 3$. Dla $h(x) = f(-x)$: $D_h = \langle -6,\; 2 \rangle$, $ZW_h = \langle -1,\; 4 \rangle$, $x_0 = -3$.'
```

```reveal
title: Zadanie 3 – Dwie nierówności o wzajemnie odwrotnych podstawach
prompt: 'Rozwiąż obie nierówności logarytmiczne i porównaj ich zbiory rozwiązań: (a) $\log_2(3x - 6) \le 3$ oraz (b) $\log_{\frac{1}{2}}(3x - 6) \le 3$.'
hint: 'Obie nierówności mają tę samą dziedzinę $3x - 6 > 0$. W podpunkcie (a) podstawa wynosi $2 > 1$ (funkcja rosnąca), a w podpunkcie (b) podstawa wynosi $\frac{1}{2} \in (0, 1)$ (funkcja malejąca).'
steps:
  - label: Krok 1 – Wspólna dziedzina obu nierówności
    eq: '3x - 6 > 0 \iff x > 2'
    note: 'Dziedziną obu nierówności jest przedział $D = (2, +\infty)$.'
    op: 'Rozwiązujemy podpunkt (a), zastępując liczbę $3$ logarytmem $\log_2 8$'
    why: 'Ponieważ $2^3 = 8$, zapisanie prawej strony jako $\log_2 8$ pozwoli porównać dwa logarytmy o tej samej podstawie $2$.'
  - label: 'Krok 2 – Podpunkt (a): porównanie logarytmów o podstawie 2'
    eq: '\log_2(3x - 6) \le \log_2 8'
    op: 'Opuszczamy znaki logarytmu, zachowując zwrot nierówności $\le$'
    why: 'Podstawa $2$ jest większa od $1$, więc funkcja $t \mapsto \log_2 t$ jest ściśle rosnąca i zachowuje kierunek nierówności.'
  - label: 'Krok 3 – Podpunkt (a): nierówność liniowa'
    eq: '3x - 6 \le 8'
    op: 'Dodajemy $6$ do obu stron, dzielimy przez $3$ i wyznaczamy część wspólną z dziedziną $x > 2$'
    why: 'Dostajemy $3x \le 14$, czyli $x \le \frac{14}{3}$, co w połączeniu z warunkiem dziedziny $x > 2$ daje przedział $\left(2,\; \frac{14}{3}\right\rangle$.'
  - label: 'Krok 4 – Podpunkt (a): wynik końcowy'
    eq: 'x \in \left(2,\; \frac{14}{3}\right\rangle'
    op: 'Przechodzimy do podpunktu (b) i zapisujemy $3$ jako $\log_{\frac{1}{2}} \frac{1}{8}$'
    why: 'Ponieważ $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$, możemy porównać logarytmy o wspólnej podstawie $\frac{1}{2}$.'
  - label: 'Krok 5 – Podpunkt (b): porównanie logarytmów o podstawie 1/2'
    eq: '\log_{\frac{1}{2}}(3x - 6) \le \log_{\frac{1}{2}} \frac{1}{8}'
    op: 'Opuszczamy logarytmy i ZMIENIAMY zwrot nierówności z $\le$ na $\ge$'
    why: 'Podstawa $\frac{1}{2}$ należy do przedziału $(0, 1)$, więc funkcja logarytmiczna jest malejąca i odwraca zwrot nierówności.'
  - label: 'Krok 6 – Podpunkt (b): nierówność liniowa'
    eq: '3x - 6 \ge \frac{1}{8}'
    op: 'Dodajemy $6 = \frac{48}{8}$ do obu stron, a następnie dzielimy obie strony przez $3$'
    why: 'Otrzymujemy $3x \ge \frac{49}{8}$, skąd $x \ge \frac{49}{24}$. Ponieważ $\frac{49}{24} = 2\frac{1}{24} > 2$, cały otrzymany przedział mieści się w dziedzinie $(2, +\infty)$.'
  - label: 'Krok 7 – Podpunkt (b): wynik końcowy'
    eq: 'x \in \left\langle \frac{49}{24},\; +\infty \right)'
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
- **Dwie symetrie wykresów:** wzór $y = -f(x)$ odbija wykres względem osi $OX$ (zmienia znak $y$, zachowuje dziedzinę i miejsca zerowe), natomiast wzór $y = f(-x)$ odbija wykres względem osi $OY$ (zmienia znak $x$, zachowuje zbiór wartości i punkt przecięcia z osią $OY$).
- **Most między tematami:** wykres malejącej funkcji logarytmicznej $y = \log_{\frac{1}{a}} x$ jest dokładnym odbiciem wykresu $y = \log_a x$ względem osi $OX$, ponieważ $\log_{\frac{1}{a}} x = -\log_a x$.
- **Narzędzia cyfrowe i kontrprzykłady:** kalkulator graficzny pozwala badać zachowanie krzywych w zależności od parametru, stawiać hipotezy oraz wykrywać kontrprzykłady obalające fałszywe przypuszczenia.
